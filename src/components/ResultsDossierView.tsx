import React, { useMemo, useState } from 'react';
import {
  CompletedAttempt,
  ExamDefinition,
  MCQQuestion,
  WritingTask,
} from '../types/exam';
import { CEFR_ORDER, countFrenchWords, formatClock, mapTopicToDrillId } from '../utils/scoring';
import { TTSAudioPlayer } from './TTSAudioPlayer';

interface ResultsDossierViewProps {
  attempt: CompletedAttempt;
  exam: ExamDefinition;
  ttsRate: number;
  onRetake: () => void;
  onBackToHub: () => void;
  onLaunchDrill: (drillId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ResultsDossierView: React.FC<ResultsDossierViewProps> = ({
  attempt,
  exam,
  ttsRate,
  onRetake,
  onBackToHub,
  onLaunchDrill,
}) => {
  const [reviewFilter, setReviewFilter] = useState<'errors' | 'all' | 'writing'>('errors');
  const [reviewPlays, setReviewPlays] = useState<Record<string, number>>({});

  const allMcqs = useMemo(() => {
    const list: { q: MCQQuestion; number: number; audioDoc?: any }[] = [];
    let num = 1;
    for (const sec of exam.sections) {
      for (const item of sec.items) {
        if (item.type === 'mcq') {
          const audioDoc =
            item.inlineAudio ??
            (item.audioDocId ? sec.audioDocs?.find((a) => a.id === item.audioDocId) : undefined);
          list.push({ q: item, number: num, audioDoc });
          num += 1;
        }
      }
    }
    return list;
  }, [exam]);

  const allWritings = useMemo(() => {
    const list: WritingTask[] = [];
    for (const sec of exam.sections) {
      for (const item of sec.items) {
        if (item.type === 'writing') list.push(item);
      }
    }
    return list;
  }, [exam]);

  const errorItems = useMemo(
    () => allMcqs.filter(({ q }) => attempt.mcqAnswers[q.id] !== q.correctIndex),
    [allMcqs, attempt.mcqAnswers]
  );

  const displayedMcqs = reviewFilter === 'errors' ? errorItems : allMcqs;
  const cefrIdx = CEFR_ORDER.indexOf(attempt.cefrAchieved);

  const totalMcqCorrect = attempt.sectionResults.reduce((a, s) => a + (s.correctCount ?? 0), 0);
  const totalMcqCount = attempt.sectionResults.reduce((a, s) => a + (s.totalMcq ?? 0), 0);

  const weakTopics = attempt.topicStats.filter((t) => t.errors > 0).slice(0, 5);

  const formattedDate = new Date(attempt.completedAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="page-container">
      {/* Top Action Breadcrumb Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ paddingLeft: 0 }}
            onClick={onBackToHub}
          >
            Examens
          </button>
          {' / '}
          <span>{exam.title}</span>
          {' / '}
          <strong style={{ color: 'var(--ink-primary)' }}>Rapport de résultats</strong>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={onRetake}>
            Refaire le test
          </button>
          <button type="button" className="btn btn-primary" onClick={onBackToHub}>
            Retour aux examens
          </button>
        </div>
      </div>

      {/* Official Score Summary Card */}
      <section className="score-hero-card">
        <p className="eyebrow">
          ATTESTATION D’ENTRAÎNEMENT · {exam.code} · {attempt.mode === 'exam' ? 'MODE EXAMEN RÉEL' : 'MODE ENTRAÎNEMENT'}
        </p>

        <div className="score-headline-row">
          <div className="score-big-number">{attempt.displayScore}</div>
          <span className={attempt.universityThresholdMet ? 'tag tag-pass' : 'tag tag-warn'}>
            Niveau {attempt.cefrAchieved} —{' '}
            {attempt.universityThresholdMet
              ? 'Seuil Université atteint'
              : 'En dessous du seuil Université (B2)'}
          </span>
        </div>

        <div className="score-meta-line">
          Temps utilisé : <strong className="tabular">{formatClock(attempt.durationSeconds)}</strong>
          {totalMcqCount > 0 && (
            <>
              {'  ·  '}Bonnes réponses QCM :{' '}
              <strong className="tabular">
                {totalMcqCorrect} / {totalMcqCount} ({Math.round((totalMcqCorrect / totalMcqCount) * 100)}%)
              </strong>
            </>
          )}
          {'  ·  '}Date : {formattedDate}
        </div>

        {/* 6-Band Official CEFR Scale Ruler */}
        <div className="cefr-ruler" aria-label={`Échelle CECRL : niveau obtenu ${attempt.cefrAchieved}`}>
          <div className="cefr-threshold-marker">Seuil Université (B2)</div>
          <div className="cefr-ruler-track">
            {CEFR_ORDER.map((lvl, idx) => (
              <div key={lvl} className="cefr-ruler-seg">
                <div className={`cefr-ruler-bar ${idx <= cefrIdx ? 'filled' : ''}`} />
                <span className={`cefr-ruler-label ${idx === cefrIdx ? 'current' : ''}`}>
                  {lvl}
                  {idx === cefrIdx ? ' · Vous' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Breakdown & Detailed Review */}
      <div className="results-grid">
        {/* LEFT COLUMN: Per-Skill Table & Weak Points */}
        <div>
          <h2 className="section-heading">Analyse par compétence</h2>
          <div className="surface-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
            <table className="academic-table">
              <thead>
                <tr>
                  <th>Épreuve</th>
                  <th>Score</th>
                  <th>Précision</th>
                  <th className="desktop-only" style={{ width: 120 }}>
                    Niveau
                  </th>
                </tr>
              </thead>
              <tbody>
                {attempt.sectionResults.map((sr) => (
                  <tr key={sr.sectionId}>
                    <td>
                      <strong>{sr.title}</strong>
                      {sr.eliminatoryWarning && (
                        <div style={{ marginTop: 4 }}>
                          <span className="tag tag-error">Note éliminatoire (&lt; seuil minimal)</span>
                        </div>
                      )}
                    </td>
                    <td className="tabular">
                      {sr.totalMcq !== undefined
                        ? `${sr.correctCount} / ${sr.totalMcq}`
                        : `${sr.earnedPoints} / ${sr.maxPoints}`}
                    </td>
                    <td className="tabular">{sr.percentage}%</td>
                    <td className="desktop-only">
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${sr.percentage}%` }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-heading">Points à renforcer</h2>
          <div className="surface-card">
            {weakTopics.length === 0 ? (
              <p style={{ margin: 0, fontSize: 14, color: 'var(--status-pass-ink)' }}>
                Aucune faiblesse détectée sur les questions QCM de cette épreuve. Excellent travail.
              </p>
            ) : (
              weakTopics.map((wt) => (
                <div key={wt.topicTag} className="weak-point-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{wt.topicTag}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {wt.total - wt.errors} / {wt.total} réussies
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      className="tabular"
                      style={{ fontSize: 13, fontWeight: 600, color: 'var(--status-error-ink)' }}
                    >
                      {wt.errors} erreur{wt.errors > 1 ? 's' : ''}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onLaunchDrill(mapTopicToDrillId(wt.topicTag))}
                    >
                      S’entraîner
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Detailed Question-by-Question & Model Writing Review */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              Correction détaillée
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              {allMcqs.length > 0 && (
                <>
                  <button
                    type="button"
                    className={`cefr-pill ${reviewFilter === 'errors' ? 'active' : ''}`}
                    style={{ padding: '5px 11px', fontSize: 12.5 }}
                    onClick={() => setReviewFilter('errors')}
                  >
                    Erreurs ({errorItems.length})
                  </button>
                  <button
                    type="button"
                    className={`cefr-pill ${reviewFilter === 'all' ? 'active' : ''}`}
                    style={{ padding: '5px 11px', fontSize: 12.5 }}
                    onClick={() => setReviewFilter('all')}
                  >
                    Toutes ({allMcqs.length})
                  </button>
                </>
              )}
              {allWritings.length > 0 && (
                <button
                  type="button"
                  className={`cefr-pill ${reviewFilter === 'writing' ? 'active' : ''}`}
                  style={{ padding: '5px 11px', fontSize: 12.5 }}
                  onClick={() => setReviewFilter('writing')}
                >
                  Rédactions ({allWritings.length})
                </button>
              )}
            </div>
          </div>

          {reviewFilter === 'writing' ? (
            allWritings.map((wt) => {
              const userText = attempt.writingDrafts[wt.id] ?? '';
              return (
                <div key={wt.id} className="review-item-card">
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 4 }}>
                    {wt.taskType} · {countFrenchWords(userText)} mots rédigés (min. {wt.minWords})
                  </div>
                  <strong style={{ display: 'block', marginBottom: 10 }}>{wt.title}</strong>
                  <div className="review-rule-box" style={{ marginBottom: 12, whiteSpace: 'pre-line', color: 'var(--ink-primary)' }}>
                    <strong>Votre copie :</strong>
                    <br />
                    {userText.trim() || 'Aucun texte saisi pour cette épreuve.'}
                  </div>
                  <div
                    className="review-rule-box"
                    style={{
                      background: 'var(--status-pass-bg)',
                      borderColor: 'var(--status-pass-border)',
                      color: 'var(--ink-primary)',
                      fontFamily: 'var(--font-serif)',
                      fontSize: 14.5,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    <strong style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--status-pass-ink)' }}>
                      CORRIGÉ MODÈLE ({countFrenchWords(wt.modelAnswer)} mots)
                    </strong>
                    <br />
                    {wt.modelAnswer}
                  </div>
                </div>
              );
            })
          ) : displayedMcqs.length === 0 ? (
            <div className="surface-card">
              <p style={{ margin: 0, fontSize: 14, color: 'var(--status-pass-ink)' }}>
                Aucune erreur sur les QCM. Sélectionnez « Toutes » pour relire l’ensemble des questions et explications.
              </p>
            </div>
          ) : (
            displayedMcqs.map(({ q, number, audioDoc }) => {
              const chosen = attempt.mcqAnswers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div key={q.id} className="review-item-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="tabular" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      Question {number} · {q.level} · {q.topicTag}
                    </span>
                    <span className={isCorrect ? 'tag tag-pass' : 'tag tag-error'}>
                      {isCorrect ? 'Correct' : 'Erreur'}
                    </span>
                  </div>

                  {audioDoc && (
                    <div style={{ margin: '10px 0' }}>
                      <TTSAudioPlayer
                        doc={audioDoc}
                        mode="study"
                        playsUsed={reviewPlays[audioDoc.id] ?? 0}
                        onIncrementPlay={(id) =>
                          setReviewPlays((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 }))
                        }
                        defaultRate={ttsRate}
                        allowTranscriptOverride
                      />
                    </div>
                  )}

                  {q.contextText && (
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 14,
                        color: 'var(--ink-secondary)',
                        marginBottom: 8,
                        paddingLeft: 10,
                        borderLeft: '2px solid var(--border-hairline)',
                      }}
                    >
                      {q.contextText}
                    </div>
                  )}

                  <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--ink-primary)' }}>
                    {q.prompt}
                  </div>

                  {!isCorrect && (
                    <div className="review-answer-box wrong">
                      Votre réponse :{' '}
                      {chosen !== undefined
                        ? `${OPTION_LETTERS[chosen]}) ${q.options[chosen]}`
                        : 'Aucune réponse sélectionnée'}
                    </div>
                  )}

                  <div className="review-answer-box correct">
                    Bonne réponse : {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                  </div>

                  <div className="review-rule-box">
                    <strong>Explication :</strong> {q.explanation}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
