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

export function selectQuestionsForSession(
  subjectId: string,
  mode: ExamMode,
  topicId?: string,
  countOption: 'full' | '15' = 'full'
): Question[] {
  if (mode === 'drill' && topicId) {
    return getQuestionsByTopic(subjectId, topicId);
  }

  const allSubjectQuestions = getQuestionsBySubject(subjectId);
  if (countOption === 'full' || allSubjectQuestions.length <= 15) {
    return allSubjectQuestions;
  }

  // Round-robin balanced sampling across blueprint topics for 15-item quick mock
  const subject = getSubjectById(subjectId);
  if (!subject || subject.topics.length === 0) {
    return allSubjectQuestions.slice(0, 15);
  }

  const buckets = subject.topics.map((t) =>
    allSubjectQuestions.filter((q) => q.topicId === t.id)
  );
  const selected: Question[] = [];
  let cursor = 0;

  while (selected.length < 15) {
    let addedInRound = false;
    for (const bucket of buckets) {
      if (cursor < bucket.length && selected.length < 15) {
        selected.push(bucket[cursor]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    cursor += 1;
  }

  return selected;
}
