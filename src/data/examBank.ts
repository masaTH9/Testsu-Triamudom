import { PROGRAMS } from './programs';
import { ILEC_SOCIAL_60 } from './bank/ilecSocial60';
import { ILEC_THAI_60 } from './bank/ilecThai60';
import { ILEC_ENGLISH_60 } from './bank/ilecEnglish60';
import { ILEC_CHINESE_40 } from './bank/ilecChinese40';
import { ISMT_SCIENCE_60 } from './bank/ismtScience60';
import { ISMT_MATH_40 } from './bank/ismtMath40';
import { ISMT_ENGLISH_50 } from './bank/ismtEnglish50';
import { IDGT_TECH_50 } from './bank/idgtTech50';
import { IDGT_MATH_40 } from './bank/idgtMath40';
import { IDGT_SCIENCE_40 } from './bank/idgtScience40';
import { IDGT_ENGLISH_40 } from './bank/idgtEnglish40';
import { ExamMode, ProgramConfig, ProgramId, Question, SubjectConfig } from '../types/exam';

function withDefaultSourceTag(questions: Question[], fallbackTag: string): Question[] {
  return questions.map((q) => (q.sourceTag ? q : { ...q, sourceTag: fallbackTag }));
}

export const ALL_QUESTIONS: Question[] = [
  ...withDefaultSourceTag(ISMT_SCIENCE_60, 'แนวข้อสอบคัดเลือก ม.4 / สสวท.–O-NET (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ISMT_MATH_40, 'แนวข้อสอบแข่งขัน ม.4 / เตรียมอุดมฯ (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ISMT_ENGLISH_50, 'แนวข้อสอบคัดเลือก ม.4 / O-NET ม.3 (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ILEC_SOCIAL_60, 'แนวข้อสอบคัดเลือก ม.4 / สังคมฯ ม.ต้น (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ILEC_THAI_60, 'แนวข้อสอบคัดเลือก ม.4 / ภาษาไทย ม.ต้น (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ILEC_ENGLISH_60, 'แนวข้อสอบคัดเลือก ม.4 / Pre-Test ภาษาอังกฤษ (Test Blueprint 2569)'),
  ...withDefaultSourceTag(ILEC_CHINESE_40, 'แนวข้อสอบมาตรฐาน HSK 1–2 (Test Blueprint 2569)'),
  ...withDefaultSourceTag(IDGT_TECH_50, 'แนวข้อสอบวิทยาการคำนวณ ม.ต้น / สอวน. (Test Blueprint 2569)'),
  ...withDefaultSourceTag(IDGT_MATH_40, 'แนวข้อสอบคัดเลือก ม.4 / คณิตศาสตร์เชิงตรรกะ (Test Blueprint 2569)'),
  ...withDefaultSourceTag(IDGT_SCIENCE_40, 'แนวข้อสอบคัดเลือก ม.4 / วิทย์–ไฟฟ้า ม.ต้น (Test Blueprint 2569)'),
  ...withDefaultSourceTag(IDGT_ENGLISH_40, 'แนวข้อสอบคัดเลือก ม.4 / ภาษาอังกฤษเทคโนโลยี (Test Blueprint 2569)'),
];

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

export function getQuestionsByTopic(subjectId: string, topicId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId && q.topicId === topicId);
}

export function getQuestionsBySubject(subjectId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsByIds(ids: string[]): Question[] {
  const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
}

export function getTopicQuestionCount(subjectId: string, topicId: string): number {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId && q.topicId === topicId).length;
}

export function getSubjectQuestionCount(subjectId: string): number {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId).length;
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

function prioritizeRealPastExams(questions: readonly Question[]): Question[] {
  const verified = shuffleArray(questions.filter(isVerifiedPastExam));
  const supplemental = shuffleArray(questions.filter((q) => !isVerifiedPastExam(q)));
  return [...verified, ...supplemental];
}

export function selectQuestionsForSession(
  subjectId: string,
  mode: ExamMode,
  topicId?: string,
  countOption: 'full' | '15' = 'full'
): Question[] {
  if (mode === 'drill' && topicId) {
    return shuffleArray(getQuestionsByTopic(subjectId, topicId));
  }

  const allSubjectQuestions = getQuestionsBySubject(subjectId);
  const subject = getSubjectById(subjectId);
  const targetCount =
    countOption === '15'
      ? Math.min(15, allSubjectQuestions.length)
      : Math.min(subject?.officialQuestions ?? allSubjectQuestions.length, allSubjectQuestions.length);

  if (!subject || subject.topics.length === 0) {
    return shuffleArray(prioritizeRealPastExams(allSubjectQuestions).slice(0, targetCount));
  }

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  const topicBuckets = subject.topics.map((t) => ({
    topic: t,
    pool: prioritizeRealPastExams(allSubjectQuestions.filter((q) => q.topicId === t.id)),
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
      const remainingPool = prioritizeRealPastExams(
        allSubjectQuestions.filter((q) => !usedIds.has(q.id))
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
