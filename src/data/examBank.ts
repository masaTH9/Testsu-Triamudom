import { PROGRAMS } from './programs';
import { SUBJECT_MANIFEST } from './subjectManifest';
import {
  ExamMode,
  ProgramConfig,
  ProgramId,
  Question,
  SubjectConfig,
  SubjectManifestEntry,
} from '../types/exam';

const SUBJECT_CACHE = new Map<string, Question[]>();
const IN_FLIGHT_LOADS = new Map<string, Promise<Question[]>>();

function withDefaultSourceTag(questions: Question[], fallbackTag: string): Question[] {
  return questions.map((q) => (q.sourceTag ? q : { ...q, sourceTag: fallbackTag }));
}

async function importSubjectBank(subjectId: string): Promise<Question[]> {
  switch (subjectId) {
    case 'ismt-scitech': {
      const [{ ISMT_SCIENCE_60 }, { ISMT_SCIENCE_ARCHIVE }] = await Promise.all([
        import('./bank/ismtScience60'),
        import('./bank/archives/ismtScienceArchive'),
      ]);
      return withDefaultSourceTag(
        [...ISMT_SCIENCE_60, ...ISMT_SCIENCE_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / สสวท.–O-NET (Test Blueprint 2569)'
      );
    }
    case 'ismt-math': {
      const [{ ISMT_MATH_40 }, { ISMT_MATH_ARCHIVE }] = await Promise.all([
        import('./bank/ismtMath40'),
        import('./bank/archives/ismtMathArchive'),
      ]);
      return withDefaultSourceTag(
        [...ISMT_MATH_40, ...ISMT_MATH_ARCHIVE],
        'แนวข้อสอบแข่งขัน ม.4 / เตรียมอุดมฯ (Test Blueprint 2569)'
      );
    }
    case 'ismt-english': {
      const [{ ISMT_ENGLISH_50 }, { ISMT_ENGLISH_ARCHIVE }] = await Promise.all([
        import('./bank/ismtEnglish50'),
        import('./bank/archives/ismtEnglishArchive'),
      ]);
      return withDefaultSourceTag(
        [...ISMT_ENGLISH_50, ...ISMT_ENGLISH_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / O-NET ม.3 (Test Blueprint 2569)'
      );
    }
    case 'ilec-english': {
      const [{ ILEC_ENGLISH_60 }, { ILEC_ENGLISH_ARCHIVE }] = await Promise.all([
        import('./bank/ilecEnglish60'),
        import('./bank/archives/ilecEnglishArchive'),
      ]);
      return withDefaultSourceTag(
        [...ILEC_ENGLISH_60, ...ILEC_ENGLISH_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / Pre-Test ภาษาอังกฤษ (Test Blueprint 2569)'
      );
    }
    case 'ilec-thai': {
      const [{ ILEC_THAI_60 }, { ILEC_THAI_ARCHIVE }] = await Promise.all([
        import('./bank/ilecThai60'),
        import('./bank/archives/ilecThaiArchive'),
      ]);
      return withDefaultSourceTag(
        [...ILEC_THAI_60, ...ILEC_THAI_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / ภาษาไทย ม.ต้น (Test Blueprint 2569)'
      );
    }
    case 'ilec-social': {
      const [{ ILEC_SOCIAL_60 }, { ILEC_SOCIAL_ARCHIVE }] = await Promise.all([
        import('./bank/ilecSocial60'),
        import('./bank/archives/ilecSocialArchive'),
      ]);
      return withDefaultSourceTag(
        [...ILEC_SOCIAL_60, ...ILEC_SOCIAL_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / สังคมฯ ม.ต้น (Test Blueprint 2569)'
      );
    }
    case 'ilec-chinese': {
      const [{ ILEC_CHINESE_40 }, { ILEC_CHINESE_ARCHIVE }] = await Promise.all([
        import('./bank/ilecChinese40'),
        import('./bank/archives/ilecChineseArchive'),
      ]);
      return withDefaultSourceTag(
        [...ILEC_CHINESE_40, ...ILEC_CHINESE_ARCHIVE],
        'แนวข้อสอบมาตรฐาน HSK 1–2 (Test Blueprint 2569)'
      );
    }
    case 'idgt-tech': {
      const [{ IDGT_TECH_50 }, { IDGT_TECH_ARCHIVE }] = await Promise.all([
        import('./bank/idgtTech50'),
        import('./bank/archives/idgtTechArchive'),
      ]);
      return withDefaultSourceTag(
        [...IDGT_TECH_50, ...IDGT_TECH_ARCHIVE],
        'แนวข้อสอบวิทยาการคำนวณ ม.ต้น / สอวน. (Test Blueprint 2569)'
      );
    }
    case 'idgt-math': {
      const [{ IDGT_MATH_40 }, { IDGT_MATH_ARCHIVE }] = await Promise.all([
        import('./bank/idgtMath40'),
        import('./bank/archives/idgtMathArchive'),
      ]);
      return withDefaultSourceTag(
        [...IDGT_MATH_40, ...IDGT_MATH_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / คณิตศาสตร์เชิงตรรกะ (Test Blueprint 2569)'
      );
    }
    case 'idgt-science': {
      const [{ IDGT_SCIENCE_40 }, { IDGT_SCIENCE_ARCHIVE }] = await Promise.all([
        import('./bank/idgtScience40'),
        import('./bank/archives/idgtScienceArchive'),
      ]);
      return withDefaultSourceTag(
        [...IDGT_SCIENCE_40, ...IDGT_SCIENCE_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / วิทย์–ไฟฟ้า ม.ต้น (Test Blueprint 2569)'
      );
    }
    case 'idgt-english': {
      const [{ IDGT_ENGLISH_40 }, { IDGT_ENGLISH_ARCHIVE }] = await Promise.all([
        import('./bank/idgtEnglish40'),
        import('./bank/archives/idgtEnglishArchive'),
      ]);
      return withDefaultSourceTag(
        [...IDGT_ENGLISH_40, ...IDGT_ENGLISH_ARCHIVE],
        'แนวข้อสอบคัดเลือก ม.4 / ภาษาอังกฤษเทคโนโลยี (Test Blueprint 2569)'
      );
    }
    default:
      return [];
  }
}

export async function loadSubjectBank(subjectId: string): Promise<Question[]> {
  const cached = SUBJECT_CACHE.get(subjectId);
  if (cached) return cached;

  const existingPromise = IN_FLIGHT_LOADS.get(subjectId);
  if (existingPromise) return existingPromise;

  const promise = importSubjectBank(subjectId)
    .then((questions) => {
      SUBJECT_CACHE.set(subjectId, questions);
      IN_FLIGHT_LOADS.delete(subjectId);
      return questions;
    })
    .catch((err) => {
      IN_FLIGHT_LOADS.delete(subjectId);
      throw err;
    });

  IN_FLIGHT_LOADS.set(subjectId, promise);
  return promise;
}

export function getProgramById(programId: ProgramId): ProgramConfig {
  return PROGRAMS.find((p) => p.id === programId) ?? PROGRAMS[0];
}

export function getSubjectById(subjectId: string): SubjectConfig | undefined {
  for (const program of PROGRAMS) {
    const found = program.subjects.find((s) => s.id === subjectId);
    if (found) return found;
  }
  return undefined;
}

export function getSubjectManifest(subjectId: string): SubjectManifestEntry | undefined {
  return SUBJECT_MANIFEST[subjectId];
}

export function getTotalQuestionCount(): number {
  return Object.values(SUBJECT_MANIFEST).reduce((sum, entry) => sum + entry.totalCount, 0);
}

export function getTotalVerifiedCount(): number {
  return Object.values(SUBJECT_MANIFEST).reduce((sum, entry) => sum + entry.verifiedCount, 0);
}

export function getTopicQuestionCount(subjectId: string, topicId: string): number {
  return SUBJECT_MANIFEST[subjectId]?.topicCounts[topicId] ?? 0;
}

export function getSubjectQuestionCount(subjectId: string): number {
  return SUBJECT_MANIFEST[subjectId]?.totalCount ?? 0;
}

export function mapQuestionsByIds(
  subjectQuestions: readonly Question[],
  ids: readonly string[]
): Question[] {
  const map = new Map(subjectQuestions.map((q) => [q.id, q]));
  return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
}

export function isVerifiedPastExam(q: Question): boolean {
  return Boolean(q.sourceTag && !q.sourceTag.includes('Test Blueprint 2569'));
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildShuffledChoiceOrders(
  questions: readonly Question[]
): Record<string, [number, number, number, number]> {
  const orders: Record<string, [number, number, number, number]> = {};
  for (const q of questions) {
    const shuffled = shuffleArray([0, 1, 2, 3]);
    orders[q.id] = [shuffled[0], shuffled[1], shuffled[2], shuffled[3]];
  }
  return orders;
}

/**
 * Weighted Soft Anti-Repeat Prioritization:
 * 1. Unseen + Verified Past Exam (TU78–TU88 / O-NET / POSN / IPST / HSK)
 * 2. Unseen + Blueprint Supplemental
 * 3. Seen (older) + Verified Past Exam
 * 4. Seen (older) + Blueprint Supplemental
 * 5. Just-drawn in immediately preceding round (recentIds) pushed last
 */
function prioritizeUnseenAndPastExams(
  questions: readonly Question[],
  seenIds: ReadonlySet<string>,
  recentIds: ReadonlySet<string>
): Question[] {
  const tier1UnseenVerified: Question[] = [];
  const tier2UnseenSupp: Question[] = [];
  const tier3OlderSeenVerified: Question[] = [];
  const tier4OlderSeenSupp: Question[] = [];
  const tier5Recent: Question[] = [];

  for (const q of questions) {
    const isRecent = recentIds.has(q.id);
    const isSeen = seenIds.has(q.id);
    const isReal = isVerifiedPastExam(q);

    if (isRecent) {
      tier5Recent.push(q);
    } else if (!isSeen && isReal) {
      tier1UnseenVerified.push(q);
    } else if (!isSeen) {
      tier2UnseenSupp.push(q);
    } else if (isReal) {
      tier3OlderSeenVerified.push(q);
    } else {
      tier4OlderSeenSupp.push(q);
    }
  }

  return [
    ...shuffleArray(tier1UnseenVerified),
    ...shuffleArray(tier2UnseenSupp),
    ...shuffleArray(tier3OlderSeenVerified),
    ...shuffleArray(tier4OlderSeenSupp),
    ...shuffleArray(tier5Recent),
  ];
}

export function selectQuestionsForSessionFromBank(
  allSubjectQuestions: readonly Question[],
  subjectId: string,
  mode: ExamMode,
  topicId?: string,
  countOption: 'full' | '15' = 'full',
  seenIds: ReadonlySet<string> = new Set(),
  recentIds: ReadonlySet<string> = new Set()
): Question[] {
  if (mode === 'drill' && topicId) {
    const topicQuestions = allSubjectQuestions.filter((q) => q.topicId === topicId);
    // Prioritize unseen questions at the front while keeping all topic drills accessible
    return prioritizeUnseenAndPastExams(topicQuestions, seenIds, recentIds);
  }

  const subject = getSubjectById(subjectId);
  const targetCount =
    countOption === '15'
      ? Math.min(15, allSubjectQuestions.length)
      : Math.min(subject?.officialQuestions ?? allSubjectQuestions.length, allSubjectQuestions.length);

  if (!subject || subject.topics.length === 0) {
    return shuffleArray(
      prioritizeUnseenAndPastExams(allSubjectQuestions, seenIds, recentIds).slice(0, targetCount)
    );
  }

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  const topicBuckets = subject.topics.map((t) => ({
    topic: t,
    pool: prioritizeUnseenAndPastExams(
      allSubjectQuestions.filter((q) => q.topicId === t.id),
      seenIds,
      recentIds
    ),
  }));

  if (countOption === '15') {
    let cursor = 0;
    while (selected.length < targetCount) {
      let addedInRound = false;
      for (const bucket of topicBuckets) {
        if (cursor < bucket.pool.length && selected.length < targetCount) {
          const candidate = bucket.pool[cursor];
          if (!usedIds.has(candidate.id)) {
            selected.push(candidate);
            usedIds.add(candidate.id);
            addedInRound = true;
          }
        }
      }
      if (!addedInRound) break;
      cursor += 1;
    }
  } else {
    for (const bucket of topicBuckets) {
      const quota = bucket.topic.officialCount;
      let picked = 0;
      for (const candidate of bucket.pool) {
        if (picked >= quota || selected.length >= targetCount) break;
        if (!usedIds.has(candidate.id)) {
          selected.push(candidate);
          usedIds.add(candidate.id);
          picked += 1;
        }
      }
    }

    if (selected.length < targetCount) {
      const remainingPool = prioritizeUnseenAndPastExams(
        allSubjectQuestions.filter((q) => !usedIds.has(q.id)),
        seenIds,
        recentIds
      );
      for (const candidate of remainingPool) {
        if (selected.length >= targetCount) break;
        selected.push(candidate);
        usedIds.add(candidate.id);
      }
    }
  }

  return shuffleArray(selected);
}
