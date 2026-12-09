export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type ExamFamily = 'bright' | 'delf' | 'dalf' | 'tcf' | 'tef' | 'drill';

export type ExamMode = 'exam' | 'study';

export type SkillCategory =
  | 'listening'
  | 'reading'
  | 'structure'
  | 'writing'
  | 'speaking';

export interface DialogueTurn {
  speaker: 'A' | 'B' | 'C';
  speakerName?: string;
  text: string;
}

export interface AudioDocument {
  id: string;
  title: string;
  context: string;
  script: string;
  turns?: DialogueTurn[];
  maxPlaysExam: number;
  pauseBetweenPlaysSec?: number;
  estimatedDurationSec: number;
}

export interface ReadingDocument {
  id: string;
  label: string;
  source?: string;
  title: string;
  paragraphs: string[];
}

export interface MCQQuestion {
  id: string;
  type: 'mcq';
  level: CEFRLevel;
  skill: 'listening' | 'reading' | 'structure';
  topicTag: string;
  prompt: string;
  contextText?: string;
  readingDocId?: string;
  audioDocId?: string;
  inlineAudio?: AudioDocument;
  options: string[];
  correctIndex: number;
  points: number;
  explanation: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  description: string;
  maxPoints: number;
}

export interface WritingTask {
  id: string;
  type: 'writing';
  level: CEFRLevel;
  skill: 'writing';
  title: string;
  taskType: string;
  prompt: string;
  readingDocIds?: string[];
  minWords: number;
  maxWords?: number;
  points: number;
  rubric: RubricCriterion[];
  modelAnswer: string;
  keyTips: string[];
}

export interface SpeakingTask {
  id: string;
  type: 'speaking';
  level: CEFRLevel;
  skill: 'speaking';
  title: string;
  partLabel: string;
  prepMinutes: number;
  speakMinutes: number;
  prompt: string;
  triggerDocument?: ReadingDocument;
  triggerAudio?: AudioDocument;
  guidedQuestions: string[];
  points: number;
  rubric: RubricCriterion[];
  modelOutline: string;
}

export type ExamItem = MCQQuestion | WritingTask | SpeakingTask;

export interface ExamSection {
  id: string;
  title: string;
  shortTitle: string;
  skill: SkillCategory;
  durationMinutes: number;
  pointsTotal: number;
  instructions: string;
  allowBacktrackInExamMode: boolean;
  readingDocs?: ReadingDocument[];
  audioDocs?: AudioDocument[];
  items: ExamItem[];
}

export interface ExamDefinition {
  id: string;
  code: string;
  family: ExamFamily;
  title: string;
  subtitle: string;
  badge?: string;
  levels: CEFRLevel[];
  primaryLevel?: CEFRLevel;
  totalDurationMinutes: number;
  scoringSystem: 'bright_5' | 'delf_100' | 'tcf_699' | 'tef_699' | 'percent';
  passingNote: string;
  description: string;
  officialFormatSummary: string[];
  sections: ExamSection[];
}

export interface ActiveExamSession {
  examId: string;
  mode: ExamMode;
  startedAt: number;
  lastSavedAt: number;
  currentSectionIndex: number;
  currentItemIndex: number;
  remainingSeconds: number;
  elapsedSeconds: number;
  isPaused: boolean;
  mcqAnswers: Record<string, number>;
  writingDrafts: Record<string, string>;
  rubricScores: Record<string, Record<string, number>>;
  flaggedItems: Record<string, boolean>;
  audioPlaysUsed: Record<string, number>;
}

export interface TopicStat {
  topicTag: string;
  total: number;
  errors: number;
}

export interface SectionResult {
  sectionId: string;
  title: string;
  skill: SkillCategory;
  earnedPoints: number;
  maxPoints: number;
  correctCount?: number;
  totalMcq?: number;
  percentage: number;
  eliminatoryWarning?: boolean;
}

export interface CompletedAttempt {
  id: string;
  examId: string;
  examTitle: string;
  family: ExamFamily;
  mode: ExamMode;
  completedAt: number;
  durationSeconds: number;
  cefrAchieved: CEFRLevel;
  displayScore: string;
  numericNormalizedScore: number;
  universityThresholdMet: boolean;
  sectionResults: SectionResult[];
  topicStats: TopicStat[];
  mcqAnswers: Record<string, number>;
  writingDrafts: Record<string, string>;
  rubricScores: Record<string, Record<string, number>>;
}
