import {
  GLOBAL_ORDERED_QUESTION_IDS,
  GLOBAL_QUESTION_INDEX_MAP,
  SUBJECT_MANIFEST,
} from '../data/subjectManifest';
import { ExamAttempt } from '../types/exam';

const SEEN_STORAGE_KEY = 'tns_korat_seen_questions_v1';
const SEEN_COOKIE_KEY = 'tns_seen_bm';
const RECENT_SESSION_PREFIX = 'tns_korat_recent_';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365 * 10; // 10 years

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(encoded: string): Uint8Array | null {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function readCookieValue(name: string): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex).trim();
    if (key === name) {
      return part.slice(eqIndex + 1).trim();
    }
  }
  return null;
}

function writeCookieValue(name: string, value: string, maxAgeSeconds = COOKIE_MAX_AGE_SECONDS): void {
  if (typeof document === 'undefined') return;
  const secureFlag =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax${secureFlag}`;
}

function deleteCookieValue(name: string): void {
  if (typeof document === 'undefined') return;
  const secureFlag =
    typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax${secureFlag}`;
}

function encodeSeenBitmask(seenIds: ReadonlySet<string>): string {
  const totalBits = GLOBAL_ORDERED_QUESTION_IDS.length;
  const byteLength = Math.ceil(totalBits / 8);
  const bytes = new Uint8Array(byteLength);

  for (const qid of seenIds) {
    const idx = GLOBAL_QUESTION_INDEX_MAP.get(qid);
    if (idx !== undefined) {
      bytes[idx >> 3] |= 1 << (idx & 7);
    }
  }

  return `v1.${toBase64Url(bytes)}`;
}

function decodeSeenBitmask(raw: string | null): Set<string> {
  const result = new Set<string>();
  if (!raw || !raw.startsWith('v1.')) return result;
  const bytes = fromBase64Url(raw.slice(3));
  if (!bytes) return result;

  const totalQuestions = GLOBAL_ORDERED_QUESTION_IDS.length;
  for (let byteIdx = 0; byteIdx < bytes.length; byteIdx += 1) {
    const byteVal = bytes[byteIdx];
    if (byteVal === 0) continue;
    for (let bit = 0; bit < 8; bit += 1) {
      if ((byteVal & (1 << bit)) !== 0) {
        const globalIdx = (byteIdx << 3) + bit;
        if (globalIdx < totalQuestions) {
          result.add(GLOBAL_ORDERED_QUESTION_IDS[globalIdx]);
        }
      }
    }
  }
  return result;
}

function persistSeenIds(seenIds: ReadonlySet<string>): void {
  const validOnly = Array.from(seenIds).filter((id) => GLOBAL_QUESTION_INDEX_MAP.has(id));

  try {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(validOnly));
  } catch {
    // Ignore storage quota issues
  }

  try {
    if (validOnly.length === 0) {
      deleteCookieValue(SEEN_COOKIE_KEY);
    } else {
      const bitmask = encodeSeenBitmask(new Set(validOnly));
      writeCookieValue(SEEN_COOKIE_KEY, bitmask);
    }
  } catch {
    // Ignore cookie write errors
  }
}

export function loadSeenQuestionIds(attempts: readonly ExamAttempt[] = []): Set<string> {
  const merged = new Set<string>();

  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const id of parsed) {
          if (typeof id === 'string' && GLOBAL_QUESTION_INDEX_MAP.has(id)) {
            merged.add(id);
          }
        }
      }
    }
  } catch {
    // Fall back gracefully
  }

  const fromCookie = decodeSeenBitmask(readCookieValue(SEEN_COOKIE_KEY));
  for (const id of fromCookie) {
    merged.add(id);
  }

  let backfilledFromAttempts = false;
  for (const attempt of attempts) {
    for (const qid of attempt.questionIds) {
      if (GLOBAL_QUESTION_INDEX_MAP.has(qid) && !merged.has(qid)) {
        merged.add(qid);
        backfilledFromAttempts = true;
      }
    }
  }

  // Keep cookie and localStorage synchronized
  if (backfilledFromAttempts || (merged.size > 0 && fromCookie.size !== merged.size)) {
    persistSeenIds(merged);
  }

  return merged;
}

export function markQuestionsSeen(questionIds: readonly string[]): Set<string> {
  const current = loadSeenQuestionIds();
  let changed = false;
  for (const id of questionIds) {
    if (GLOBAL_QUESTION_INDEX_MAP.has(id) && !current.has(id)) {
      current.add(id);
      changed = true;
    }
  }
  if (changed) {
    persistSeenIds(current);
  }
  return current;
}

export function clearSeenHistory(): Set<string> {
  try {
    localStorage.removeItem(SEEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  deleteCookieValue(SEEN_COOKIE_KEY);

  try {
    for (const subjectId of Object.keys(SUBJECT_MANIFEST)) {
      sessionStorage.removeItem(`${RECENT_SESSION_PREFIX}${subjectId}`);
    }
  } catch {
    // Ignore sessionStorage errors
  }

  return new Set<string>();
}

export function clearSubjectSeenHistory(subjectId: string): Set<string> {
  const current = loadSeenQuestionIds();
  const manifest = SUBJECT_MANIFEST[subjectId];
  if (!manifest) return current;

  const subjectSet = new Set(manifest.orderedQuestionIds);
  const next = new Set<string>();
  for (const id of current) {
    if (!subjectSet.has(id)) {
      next.add(id);
    }
  }
  persistSeenIds(next);

  try {
    sessionStorage.removeItem(`${RECENT_SESSION_PREFIX}${subjectId}`);
  } catch {
    // Ignore sessionStorage errors
  }

  return next;
}

export function getSubjectSeenStats(
  subjectId: string,
  seenIds: ReadonlySet<string>
): { total: number; seen: number; unseen: number } {
  const manifest = SUBJECT_MANIFEST[subjectId];
  if (!manifest) return { total: 0, seen: 0, unseen: 0 };

  let seen = 0;
  for (const id of manifest.orderedQuestionIds) {
    if (seenIds.has(id)) seen += 1;
  }
  return {
    total: manifest.totalCount,
    seen,
    unseen: Math.max(0, manifest.totalCount - seen),
  };
}

export function getRecentDrawnIds(subjectId: string): Set<string> {
  try {
    const raw = sessionStorage.getItem(`${RECENT_SESSION_PREFIX}${subjectId}`);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function recordRecentDrawnIds(subjectId: string, ids: readonly string[]): void {
  try {
    sessionStorage.setItem(`${RECENT_SESSION_PREFIX}${subjectId}`, JSON.stringify(ids));
  } catch {
    // Ignore sessionStorage errors
  }
}
