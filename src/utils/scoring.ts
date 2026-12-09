import {
  CEFRLevel,
  CompletedAttempt,
  ExamDefinition,
  ExamMode,
  MCQQuestion,
  SectionResult,
  SpeakingTask,
  TopicStat,
  WritingTask,
} from '../types/exam';

export const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function countFrenchWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  // Standard academic French word count: split on whitespace and apostrophes/elisions separated nicely
  return trimmed
    .replace(/[«»""()[\].,;:!?…—–]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length > 0 && tok !== '-').length;
}

export function formatDurationMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h 00`;
  return `${h}h ${String(m).padStart(2, '0')}`;
}

export function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function brightScoreToCEFR(score: number): CEFRLevel {
  if (score >= 4.8) return 'C2';
  if (score >= 4.0) return 'C1';
  if (score >= 3.1) return 'B2';
  if (score >= 2.3) return 'B1';
  if (score >= 1.5) return 'A2';
  return 'A1';
}

export function tcfScoreToCEFR(score: number): CEFRLevel {
  if (score >= 600) return 'C2';
  if (score >= 500) return 'C1';
  if (score >= 400) return 'B2';
  if (score >= 300) return 'B1';
  if (score >= 200) return 'A2';
  return 'A1';
}

export function formatFrenchDecimal(n: number): string {
  return n.toFixed(1).replace('.', ',');
}

export function evaluateExamAttempt(
  exam: ExamDefinition,
  mode: ExamMode,
  durationSeconds: number,
  mcqAnswers: Record<string, number>,
  writingDrafts: Record<string, string>,
  rubricScores: Record<string, Record<string, number>>
): CompletedAttempt {
  const sectionResults: SectionResult[] = [];
  const topicMap = new Map<string, { total: number; errors: number }>();

  let totalEarned = 0;
  let totalMax = 0;

  // Separate MCQ points for TCF/TEF scaled core vs DAP EE
  let mcqEarned = 0;
  let mcqMax = 0;

  for (const section of exam.sections) {
    let secEarned = 0;
    let secMax = 0;
    let correctCount = 0;
    let totalMcq = 0;

    for (const item of section.items) {
      if (item.type === 'mcq') {
        const q = item as MCQQuestion;
        totalMcq += 1;
        secMax += q.points;
        mcqMax += q.points;

        const chosen = mcqAnswers[q.id];
        const isCorrect = chosen !== undefined && chosen === q.correctIndex;
        if (isCorrect) {
          secEarned += q.points;
          mcqEarned += q.points;
          correctCount += 1;
        }

        const prev = topicMap.get(q.topicTag) ?? { total: 0, errors: 0 };
        prev.total += 1;
        if (!isCorrect) prev.errors += 1;
        topicMap.set(q.topicTag, prev);
      } else if (item.type === 'writing') {
        const wt = item as WritingTask;
        secMax += wt.points;
        const taskRubric = rubricScores[wt.id] ?? {};
        const hasManualRubric = Object.keys(taskRubric).length > 0;
        if (hasManualRubric) {
          const sum = wt.rubric.reduce(
            (acc, c) => acc + Math.min(c.maxPoints, taskRubric[c.id] ?? 0),
            0
          );
          secEarned += sum;
        } else {
          // Conservative automatic baseline from word count compliance if user skipped self-rubric
          const words = countFrenchWords(writingDrafts[wt.id] ?? '');
          if (words >= wt.minWords && (!wt.maxWords || words <= wt.maxWords + 15)) {
            secEarned += Math.round(wt.points * 0.65 * 2) / 2;
          } else if (words >= Math.round(wt.minWords * 0.6)) {
            secEarned += Math.round(wt.points * 0.4 * 2) / 2;
          }
        }
      } else if (item.type === 'speaking') {
        const st = item as SpeakingTask;
        secMax += st.points;
        const taskRubric = rubricScores[st.id] ?? {};
        const sum = st.rubric.reduce(
          (acc, c) => acc + Math.min(c.maxPoints, taskRubric[c.id] ?? 0),
          0
        );
        secEarned += sum;
      }
    }

    totalEarned += secEarned;
    totalMax += secMax;

    const pct = secMax > 0 ? Math.round((secEarned / secMax) * 100) : 0;
    const isDalfC2 = exam.id === 'dalf-c2';
    const elimThreshold = isDalfC2 ? 10 : 5;
    const eliminatoryWarning =
      exam.scoringSystem === 'delf_100' && secMax >= 20 && secEarned < elimThreshold;

    sectionResults.push({
      sectionId: section.id,
      title: section.title,
      skill: section.skill,
      earnedPoints: Math.round(secEarned * 10) / 10,
      maxPoints: Math.round(secMax * 10) / 10,
      correctCount: totalMcq > 0 ? correctCount : undefined,
      totalMcq: totalMcq > 0 ? totalMcq : undefined,
      percentage: pct,
      eliminatoryWarning,
    });
  }

  const ratio = totalMax > 0 ? totalEarned / totalMax : 0;
  const mcqRatio = mcqMax > 0 ? mcqEarned / mcqMax : ratio;

  let displayScore = `${Math.round(ratio * 100)}%`;
  let cefrAchieved: CEFRLevel = 'B1';
  let universityThresholdMet = false;

  if (exam.scoringSystem === 'bright_5') {
    // Official Bright scale 0.0 - 5.0
    const bright = Math.round(Math.min(5, Math.max(0, ratio * 5)) * 10) / 10;
    displayScore = `${formatFrenchDecimal(bright)} / 5`;
    cefrAchieved = brightScoreToCEFR(bright);
    universityThresholdMet = bright >= 3.5;
  } else if (exam.scoringSystem === 'delf_100') {
    const score100 = Math.round(ratio * 100);
    const hasElim = sectionResults.some((s) => s.eliminatoryWarning);
    const passed = score100 >= 50 && !hasElim;
    displayScore = `${score100} / 100`;
    const targetLevel = exam.primaryLevel ?? 'B2';
    const targetIdx = CEFR_ORDER.indexOf(targetLevel);
    cefrAchieved = passed
      ? targetLevel
      : CEFR_ORDER[Math.max(0, targetIdx - 1)];
    universityThresholdMet =
      passed && CEFR_ORDER.indexOf(targetLevel) >= CEFR_ORDER.indexOf('B2');
  } else if (exam.scoringSystem === 'tcf_699' || exam.scoringSystem === 'tef_699') {
    const scaled = Math.round(100 + mcqRatio * 599);
    displayScore = `${scaled} / 699`;
    cefrAchieved = tcfScoreToCEFR(scaled);
    universityThresholdMet = scaled >= 400;
  } else {
    const pct = Math.round(ratio * 100);
    displayScore = `${pct}%`;
    cefrAchieved = brightScoreToCEFR(ratio * 5);
    universityThresholdMet = pct >= 70;
  }

  const topicStats: TopicStat[] = Array.from(topicMap.entries())
    .map(([topicTag, st]) => ({ topicTag, total: st.total, errors: st.errors }))
    .sort((a, b) => b.errors - a.errors);

  return {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examId: exam.id,
    examTitle: exam.title,
    family: exam.family,
    mode,
    completedAt: Date.now(),
    durationSeconds,
    cefrAchieved,
    displayScore,
    numericNormalizedScore: Math.round(ratio * 100),
    universityThresholdMet,
    sectionResults,
    topicStats,
    mcqAnswers: { ...mcqAnswers },
    writingDrafts: { ...writingDrafts },
    rubricScores: { ...rubricScores },
  };
}

export function mapTopicToDrillId(topicTag: string): string {
  const lower = topicTag.toLowerCase();
  if (lower.includes('participe')) return 'drill-participe-passe';
  if (lower.includes('subjonctif') || lower.includes('concordance') || lower.includes('temps') || lower.includes('conditionnel')) {
    return 'drill-subjonctif';
  }
  if (lower.includes('pronom') || lower.includes('préposition') || lower.includes('preposition')) {
    return 'drill-pronoms-prepositions';
  }
  return 'drill-lexique-implicite-oral';
}
