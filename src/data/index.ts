import { ExamDefinition } from '../types/exam';
import { brightExam1 } from './brightExam1';
import { brightDrills, brightExam2 } from './brightExam2AndDrills';
import { delfA1Exam, delfA2Exam } from './delfA1A2';
import { delfB1Exam, delfB2Exam } from './delfB1B2';
import { dalfC1Exam, dalfC2Exam } from './dalfC1C2';
import { tcfDapExam, tefEtudesExam } from './tcfTefExams';

export const CORE_EXAMS: ExamDefinition[] = [
  brightExam1,
  brightExam2,
  delfA1Exam,
  delfA2Exam,
  delfB1Exam,
  delfB2Exam,
  dalfC1Exam,
  dalfC2Exam,
  tcfDapExam,
  tefEtudesExam,
];

export const TARGETED_DRILLS: ExamDefinition[] = brightDrills;

export const ALL_EXAMS: ExamDefinition[] = [...CORE_EXAMS, ...TARGETED_DRILLS];

export function getExamById(id: string): ExamDefinition | undefined {
  return ALL_EXAMS.find((e) => e.id === id);
}

export function getTotalCurriculumMinutes(): number {
  return ALL_EXAMS.reduce((acc, e) => acc + e.totalDurationMinutes, 0);
}
