export type ProgramId = 'ISMT' | 'ILEC' | 'IDGT';

export type ExamMode = 'drill' | 'mock';

export type DifficultyLevel = 'พื้นฐาน' | 'วิเคราะห์' | 'ประยุกต์';

export interface BlueprintTopic {
  id: string;
  title: string;
  standards: string;
  officialCount: number;
  description: string;
  subpoints: string[];
}

export interface SubjectConfig {
  id: string;
  programId: ProgramId;
  code: string;
  name: string;
  shortName: string;
  weightPercent: number;
  officialQuestions: number;
  officialMinutes: number;
  mockMinutes: number;
  summary: string;
  formatNotes: string[];
  topics: BlueprintTopic[];
}

export interface ProgramConfig {
  id: ProgramId;
  codeName: string;
  thaiName: string;
  englishName: string;
  writtenPercent: number;
  interviewPercent: number;
  overview: string;
  highlights: string[];
  interviewTopics: string[];
  subjects: SubjectConfig[];
}

export interface Question {
  id: string;
  programId: ProgramId;
  subjectId: string;
  topicId: string;
  passageTitle?: string;
  passage?: string;
  codeSnippet?: string;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: DifficultyLevel;
  sourceTag?: string;
  examYear?: string;
}

export interface SubjectManifestEntry {
  subjectId: string;
  totalCount: number;
  verifiedCount: number;
  yearRangeLabel: string;
  topicCounts: Record<string, number>;
  orderedQuestionIds: string[];
}

export interface ExamAttempt {
  id: string;
  timestamp: number;
  programId: ProgramId;
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  mode: ExamMode;
  topicId?: string;
  topicTitle?: string;
  questionIds: string[];
  choiceOrders?: Record<string, [number, number, number, number]>;
  answers: Record<string, number>;
  flaggedIds: string[];
  score: number;
  total: number;
  durationSeconds: number;
}

export type AppView = 'home' | 'bank' | 'blueprint' | 'history' | 'exam' | 'result';
