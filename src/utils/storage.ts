import { ExamAttempt } from '../types/exam';

const STORAGE_KEY = 'tns_korat_mock_exam_attempts_v1';
const COOKIE_PREFIX = 'tns_exam_ck_';
const COOKIE_COUNT_KEY = 'tns_exam_ck_count';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365 * 10; // 10 years
const COOKIE_CHUNK_SIZE = 3400;
const MAX_COOKIE_CHUNKS = 12;

interface CompactAttempt {
  i: string;
  ts: number;
  p: ExamAttempt['programId'];
  s: string;
  sc: string;
  sn: string;
  m: ExamAttempt['mode'];
  ti?: string;
  tt?: string;
  q: string[];
  co?: Record<string, string>;
  a: Record<string, number>;
  f: string[];
  r: number;
  t: number;
  d: number;
}

function encodeChoiceOrders(
  orders?: Record<string, [number, number, number, number]>
): Record<string, string> | undefined {
  if (!orders) return undefined;
  const result: Record<string, string> = {};
  let count = 0;
  for (const [qid, tuple] of Object.entries(orders)) {
    if (Array.isArray(tuple) && tuple.length === 4) {
      result[qid] = tuple.join('');
      count += 1;
    }
  }
  return count > 0 ? result : undefined;
}

function decodeChoiceOrders(
  raw?: Record<string, string>
): Record<string, [number, number, number, number]> | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const result: Record<string, [number, number, number, number]> = {};
  let count = 0;
  for (const [qid, str] of Object.entries(raw)) {
    if (typeof str === 'string' && str.length === 4) {
      const nums = str.split('').map(Number);
      const sorted = [...nums].sort().join('');
      if (sorted === '0123') {
        result[qid] = [nums[0], nums[1], nums[2], nums[3]];
        count += 1;
      }
    }
  }
  return count > 0 ? result : undefined;
}

function toCompact(attempt: ExamAttempt): CompactAttempt {
  const co = encodeChoiceOrders(attempt.choiceOrders);
  return {
    i: attempt.id,
    ts: attempt.timestamp,
    p: attempt.programId,
    s: attempt.subjectId,
    sc: attempt.subjectCode,
    sn: attempt.subjectName,
    m: attempt.mode,
    ...(attempt.topicId ? { ti: attempt.topicId } : {}),
    ...(attempt.topicTitle ? { tt: attempt.topicTitle } : {}),
    q: attempt.questionIds,
    ...(co ? { co } : {}),
    a: attempt.answers,
    f: attempt.flaggedIds,
    r: attempt.score,
    t: attempt.total,
    d: attempt.durationSeconds,
  };
}

function fromCompact(c: CompactAttempt): ExamAttempt {
  const choiceOrders = decodeChoiceOrders(c.co);
  return {
    id: c.i,
    timestamp: c.ts,
    programId: c.p,
    subjectId: c.s,
    subjectCode: c.sc,
    subjectName: c.sn,
    mode: c.m,
    ...(c.ti ? { topicId: c.ti } : {}),
    ...(c.tt ? { topicTitle: c.tt } : {}),
    questionIds: Array.isArray(c.q) ? c.q : [],
    ...(choiceOrders ? { choiceOrders } : {}),
    answers: c.a && typeof c.a === 'object' ? c.a : {},
    flaggedIds: Array.isArray(c.f) ? c.f : [],
    score: Number(c.r) || 0,
    total: Number(c.t) || 0,
    durationSeconds: Number(c.d) || 0,
  };
}

function getCookieMap(): Record<string, string> {
  const map: Record<string, string> = {};
  if (typeof document === 'undefined' || !document.cookie) return map;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();
    if (key) {
      map[key] = val;
    }
  }
  return map;
}

function setCookie(name: string, value: string, maxAgeSeconds = COOKIE_MAX_AGE_SECONDS): void {
  if (typeof document === 'undefined') return;
  const secureFlag =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax${secureFlag}`;
}

function removeCookie(name: string): void {
  if (typeof document === 'undefined') return;
  const secureFlag =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax${secureFlag}`;
}

function clearAttemptCookies(): void {
  try {
    removeCookie(COOKIE_COUNT_KEY);
    for (let idx = 0; idx < MAX_COOKIE_CHUNKS; idx += 1) {
      removeCookie(`${COOKIE_PREFIX}${idx}`);
    }
  } catch {
    // Ignore cookie errors in restricted contexts
  }
}

function writeAttemptsToCookies(attempts: ExamAttempt[]): void {
  if (typeof document === 'undefined') return;
  try {
    if (attempts.length === 0) {
      clearAttemptCookies();
      return;
    }

    // Fit as many most-recent attempts as safely fit within browser cookie chunks
    let subset = attempts.map(toCompact);
    let encoded = encodeURIComponent(JSON.stringify(subset));
    const maxTotalLength = COOKIE_CHUNK_SIZE * MAX_COOKIE_CHUNKS;

    while (encoded.length > maxTotalLength && subset.length > 1) {
      subset = subset.slice(0, subset.length - 1);
      encoded = encodeURIComponent(JSON.stringify(subset));
    }

    if (encoded.length > maxTotalLength) {
      return;
    }

    const totalChunks = Math.ceil(encoded.length / COOKIE_CHUNK_SIZE);
    for (let idx = 0; idx < totalChunks; idx += 1) {
      const slice = encoded.slice(idx * COOKIE_CHUNK_SIZE, (idx + 1) * COOKIE_CHUNK_SIZE);
      setCookie(`${COOKIE_PREFIX}${idx}`, slice);
    }
    for (let idx = totalChunks; idx < MAX_COOKIE_CHUNKS; idx += 1) {
      removeCookie(`${COOKIE_PREFIX}${idx}`);
    }
    setCookie(COOKIE_COUNT_KEY, String(totalChunks));
  } catch {
    // Ignore cookie write errors gracefully
  }
}

function readAttemptsFromCookies(): ExamAttempt[] {
  try {
    const cookies = getCookieMap();
    const countRaw = cookies[COOKIE_COUNT_KEY];
    const count = Number(countRaw);
    if (!Number.isInteger(count) || count <= 0 || count > MAX_COOKIE_CHUNKS) {
      return [];
    }

    let joined = '';
    for (let idx = 0; idx < count; idx += 1) {
      const chunk = cookies[`${COOKIE_PREFIX}${idx}`];
      if (typeof chunk !== 'string') return [];
      joined += chunk;
    }

    const decoded = decodeURIComponent(joined);
    const parsed = JSON.parse(decoded);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => fromCompact(item as CompactAttempt));
  } catch {
    return [];
  }
}

export function loadAttempts(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const attempts = parsed as ExamAttempt[];
        // Ensure cookie mirror stays populated when localStorage has data
        if (attempts.length > 0 && readAttemptsFromCookies().length === 0) {
          writeAttemptsToCookies(attempts);
        }
        return attempts;
      }
    }
  } catch {
    // Fall back to cookies if localStorage is unavailable
  }

  // Fallback recovery from persistent browser cookies
  const fromCookies = readAttemptsFromCookies();
  if (fromCookies.length > 0) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fromCookies));
    } catch {
      // Ignore storage quota errors
    }
  }
  return fromCookies;
}

export function getAttemptById(attemptId: string): ExamAttempt | undefined {
  return loadAttempts().find((a) => a.id === attemptId);
}

export function saveAttempt(attempt: ExamAttempt): ExamAttempt[] {
  const existing = loadAttempts();
  const updated = [attempt, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  writeAttemptsToCookies(updated);
  return updated;
}

export function deleteAttempt(attemptId: string): ExamAttempt[] {
  const existing = loadAttempts();
  const updated = existing.filter((a) => a.id !== attemptId);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  writeAttemptsToCookies(updated);
  return updated;
}

export function clearAllAttempts(): ExamAttempt[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  clearAttemptCookies();
  return [];
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatThaiDate(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleString();
  }
}
