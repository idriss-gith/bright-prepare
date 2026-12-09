import React, { useEffect, useMemo, useState } from 'react';
import {
  ActiveExamSession,
  AudioDocument,
  ExamDefinition,
  MCQQuestion,
  ReadingDocument,
  SpeakingTask,
  WritingTask,
} from '../types/exam';
import { formatClock } from '../utils/scoring';
import { ttsEngine } from '../utils/ttsEngine';
import { ArrowLeftIcon, ArrowRightIcon, CheckSmallIcon } from './MinimalIcons';
import { TTSAudioPlayer } from './TTSAudioPlayer';
import { WritingStudio } from './WritingStudio';
import { SpeakingStudio } from './SpeakingStudio';

interface ActiveExamViewProps {
  exam: ExamDefinition;
  session: ActiveExamSession;
  ttsRate: number;
  readingFontSize: number;
  onChangeReadingFontSize: (size: number) => void;
  onUpdateSession: (updater: (prev: ActiveExamSession) => ActiveExamSession) => void;
  onSubmitExam: () => void;
  onExitExam: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ActiveExamView: React.FC<ActiveExamViewProps> = ({
  exam,
  session,
  ttsRate,
  readingFontSize,
  onChangeReadingFontSize,
  onUpdateSession,
  onSubmitExam,
  onExitExam,
}) => {
  const [mobilePane, setMobilePane] = useState<'document' | 'question'>('question');
  const [activeDocIdOverride, setActiveDocIdOverride] = useState<string | null>(null);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [studyRevealMap, setStudyRevealMap] = useState<Record<string, boolean>>({});

  const section = exam.sections[session.currentSectionIndex] ?? exam.sections[0];
  const item = section.items[session.currentItemIndex] ?? section.items[0];

  // Global flattened item index for top progress bar
  const { globalIndex, totalItems } = useMemo(() => {
    let idx = 0;
    let total = 0;
    exam.sections.forEach((s, sIdx) => {
      if (sIdx < session.currentSectionIndex) {
        idx += s.items.length;
      } else if (sIdx === session.currentSectionIndex) {
        idx += session.currentItemIndex + 1;
      }
      total += s.items.length;
    });
    return { globalIndex: idx, totalItems: total };
  }, [exam.sections, session.currentSectionIndex, session.currentItemIndex]);

  // Countdown timer
  useEffect(() => {
    if (session.isPaused) return;
    const interval = window.setInterval(() => {
      onUpdateSession((prev) => {
        if (prev.isPaused) return prev;
        const nextRem = Math.max(0, prev.remainingSeconds - 1);
        return {
          ...prev,
          remainingSeconds: nextRem,
          elapsedSeconds: prev.elapsedSeconds + 1,
          lastSavedAt: Date.now(),
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [session.isPaused, onUpdateSession]);

  // Resolve reading documents & audio documents for current item
  const availableReadingDocs: ReadingDocument[] = useMemo(() => {
    const docs: ReadingDocument[] = [];
    if (section.readingDocs) {
      if (item.type === 'mcq' && item.readingDocId) {
        const match = section.readingDocs.find((d) => d.id === item.readingDocId);
        if (match) docs.push(match);
      } else if (item.type === 'writing' && item.readingDocIds && item.readingDocIds.length > 0) {
        item.readingDocIds.forEach((id) => {
          const found = section.readingDocs?.find((d) => d.id === id);
          if (found) docs.push(found);
        });
      }
    }
    if (item.type === 'speaking' && item.triggerDocument) {
      docs.push(item.triggerDocument);
    }
    return docs;
  }, [section.readingDocs, item]);

  const activeReadingDoc: ReadingDocument | null = useMemo(() => {
    if (availableReadingDocs.length === 0) return null;
    if (activeDocIdOverride) {
      const found = availableReadingDocs.find((d) => d.id === activeDocIdOverride);
      if (found) return found;
    }
    return availableReadingDocs[0];
  }, [availableReadingDocs, activeDocIdOverride]);

  const activeAudioDoc: AudioDocument | null = useMemo(() => {
    if (item.type === 'mcq') {
      if (item.inlineAudio) return item.inlineAudio;
      if (item.audioDocId && section.audioDocs) {
        return section.audioDocs.find((a) => a.id === item.audioDocId) ?? null;
      }
    }
    return null;
  }, [item, section.audioDocs]);

  // Reset mobile pane default cleanly when switching items with reading documents
  useEffect(() => {
    setActiveDocIdOverride(null);
    if (availableReadingDocs.length > 0 && session.currentItemIndex === 0) {
      setMobilePane('document');
    } else if (availableReadingDocs.length === 0) {
      setMobilePane('question');
    }
  }, [section.id, availableReadingDocs.length, session.currentItemIndex]);

  const canBacktrack = session.mode === 'study' || section.allowBacktrackInExamMode;
  const isFirstInExam = session.currentSectionIndex === 0 && session.currentItemIndex === 0;
  const isLastInSection = session.currentItemIndex >= section.items.length - 1;
  const isLastInExam =
    session.currentSectionIndex >= exam.sections.length - 1 && isLastInSection;

  const handleSelectMcq = (optionIdx: number) => {
    if (item.type !== 'mcq') return;
    onUpdateSession((prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [item.id]: optionIdx },
      lastSavedAt: Date.now(),
    }));
  };

  const handleNext = () => {
    ttsEngine.stop();
    if (!isLastInSection) {
      onUpdateSession((prev) => ({
        ...prev,
        currentItemIndex: prev.currentItemIndex + 1,
      }));
    } else if (session.currentSectionIndex < exam.sections.length - 1) {
      onUpdateSession((prev) => ({
        ...prev,
        currentSectionIndex: prev.currentSectionIndex + 1,
        currentItemIndex: 0,
      }));
    } else {
      setConfirmFinishOpen(true);
    }
  };

  const handlePrev = () => {
    if (!canBacktrack || isFirstInExam) return;
    ttsEngine.stop();
    if (session.currentItemIndex > 0) {
      onUpdateSession((prev) => ({
        ...prev,
        currentItemIndex: prev.currentItemIndex - 1,
      }));
    } else if (session.currentSectionIndex > 0) {
      const prevSecIdx = session.currentSectionIndex - 1;
      const prevSec = exam.sections[prevSecIdx];
      onUpdateSession((prev) => ({
        ...prev,
        currentSectionIndex: prevSecIdx,
        currentItemIndex: Math.max(0, prevSec.items.length - 1),
      }));
    }
  };

  const handleJumpItem = (idx: number) => {
    if (!canBacktrack && idx < session.currentItemIndex) return;
    ttsEngine.stop();
    onUpdateSession((prev) => ({
      ...prev,
      currentItemIndex: idx,
    }));
  };

  const handleJumpSection = (sIdx: number) => {
    if (session.mode === 'exam' && sIdx < session.currentSectionIndex && !section.allowBacktrackInExamMode) {
      return;
    }
    ttsEngine.stop();
    onUpdateSession((prev) => ({
      ...prev,
      currentSectionIndex: sIdx,
      currentItemIndex: 0,
    }));
  };

  const handleToggleFlag = () => {
    onUpdateSession((prev) => ({
      ...prev,
      flaggedItems: {
        ...prev.flaggedItems,
        [item.id]: !prev.flaggedItems[item.id],
      },
    }));
  };

  const handleIncrementPlay = (docId: string) => {
    onUpdateSession((prev) => ({
      ...prev,
      audioPlaysUsed: {
        ...prev.audioPlaysUsed,
        [docId]: (prev.audioPlaysUsed[docId] ?? 0) + 1,
      },
    }));
  };

  // Desktop keyboard shortcuts (1-4 select option, Enter next) when not focused inside textarea/input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (session.isPaused || confirmFinishOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;

      if (item.type === 'mcq') {
        const num = Number(e.key);
        if (num >= 1 && num <= item.options.length) {
          e.preventDefault();
          handleSelectMcq(num - 1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const isSplitMode = availableReadingDocs.length > 0;
  const answeredCount = Object.keys(session.mcqAnswers).length;
  const totalMcqCount = exam.sections.reduce(
    (acc, s) => acc + s.items.filter((i) => i.type === 'mcq').length,
    0
  );

  const renderMcqCard = (q: MCQQuestion) => {
    const selectedIdx = session.mcqAnswers[q.id];
    const isRevealedInStudy = session.mode === 'study' && Boolean(studyRevealMap[q.id]);

    return (
      <div>
        <div className="question-meta-row">
          <div className="question-meta-left">
            <span className="tag">Niveau {q.level}</span>
            <span className="question-meta-caption">
              {q.skill === 'listening'
                ? `Audio synthétisé (Voix française) · ${session.mode === 'exam' ? 'Mode Examen strict' : 'Mode Entraînement'}`
                : q.topicTag}
            </span>
          </div>
          <span className="question-meta-caption tabular">
            Question {session.currentItemIndex + 1} sur {section.items.length} · {q.points} pt{q.points > 1 ? 's' : ''}
          </span>
        </div>

        {/* Question Jump Strip when navigation is allowed */}
        {canBacktrack && section.items.length > 1 && section.items.length <= 32 && (
          <div className="question-jump-strip" style={{ marginBottom: 18 }}>
            {section.items.map((it, idx) => {
              const isAns =
                it.type === 'mcq'
                  ? session.mcqAnswers[it.id] !== undefined
                  : it.type === 'writing'
                  ? (session.writingDrafts[it.id]?.trim().length ?? 0) > 10
                  : Object.keys(session.rubricScores[it.id] ?? {}).length > 0;
              const isFlag = Boolean(session.flaggedItems[it.id]);
              return (
                <button
                  key={it.id}
                  type="button"
                  className={`jump-btn tabular ${idx === session.currentItemIndex ? 'active' : isFlag ? 'flagged' : isAns ? 'answered' : ''}`}
                  onClick={() => handleJumpItem(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}

        {activeAudioDoc && (
          <TTSAudioPlayer
            doc={activeAudioDoc}
            mode={session.mode}
            playsUsed={session.audioPlaysUsed[activeAudioDoc.id] ?? 0}
            onIncrementPlay={handleIncrementPlay}
            defaultRate={ttsRate}
          />
        )}

        {q.contextText && <div className="context-excerpt-card">{q.contextText}</div>}

        <h2 className="question-prompt">{q.prompt}</h2>

        <div className="options-list" role="radiogroup" aria-label="Choix de réponses">
          {q.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            let stateClass = isSelected ? 'selected' : '';
            if (isRevealedInStudy) {
              if (idx === q.correctIndex) stateClass = 'correct-reveal';
              else if (isSelected && idx !== q.correctIndex) stateClass = 'wrong-reveal';
            }
            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`option-row ${stateClass}`}
                onClick={() => handleSelectMcq(idx)}
              >
                <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Immediate Check & Explanation in Study Mode */}
        {session.mode === 'study' && (
          <div style={{ marginTop: 14 }}>
            {!isRevealedInStudy ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={selectedIdx === undefined}
                onClick={() => setStudyRevealMap((m) => ({ ...m, [q.id]: true }))}
              >
                Vérifier cette réponse
              </button>
            ) : (
              <div className="study-explanation-card">
                <div style={{ marginBottom: 6 }}>
                  <span className={selectedIdx === q.correctIndex ? 'tag tag-pass' : 'tag tag-error'}>
                    {selectedIdx === q.correctIndex
                      ? 'Bonne réponse'
                      : `Réponse attendue : ${OPTION_LETTERS[q.correctIndex]}`}
                  </span>
                </div>
                <strong>Explication :</strong> {q.explanation}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderActiveItem = () => {
    if (item.type === 'mcq') return renderMcqCard(item as MCQQuestion);
    if (item.type === 'writing') {
      const wt = item as WritingTask;
      return (
        <WritingStudio
          task={wt}
          mode={session.mode}
          draft={session.writingDrafts[wt.id] ?? ''}
          onChangeDraft={(text) =>
            onUpdateSession((prev) => ({
              ...prev,
              writingDrafts: { ...prev.writingDrafts, [wt.id]: text },
              lastSavedAt: Date.now(),
            }))
          }
          rubricScores={session.rubricScores[wt.id] ?? {}}
          onChangeRubric={(cId, score) =>
            onUpdateSession((prev) => ({
              ...prev,
              rubricScores: {
                ...prev.rubricScores,
                [wt.id]: { ...(prev.rubricScores[wt.id] ?? {}), [cId]: score },
              },
              lastSavedAt: Date.now(),
            }))
          }
        />
      );
    }
    const st = item as SpeakingTask;
    return (
      <SpeakingStudio
        task={st}
        mode={session.mode}
        rubricScores={session.rubricScores[st.id] ?? {}}
        onChangeRubric={(cId, score) =>
          onUpdateSession((prev) => ({
            ...prev,
            rubricScores: {
              ...prev.rubricScores,
              [st.id]: { ...(prev.rubricScores[st.id] ?? {}), [cId]: score },
            },
            lastSavedAt: Date.now(),
          }))
        }
        audioPlaysUsed={session.audioPlaysUsed}
        onIncrementPlay={handleIncrementPlay}
        ttsRate={ttsRate}
      />
    );
  };

  const isLowTime = session.remainingSeconds > 0 && session.remainingSeconds < 300;
  const pctProgress = totalItems > 0 ? Math.round((globalIndex / totalItems) * 100) : 0;

  return (
    <div className="exam-shell">
      {/* Minimal Distraction-Free Top Exam Header */}
      <header className="exam-topbar">
        <div className="exam-topbar-inner">
          <div className="exam-topbar-left">
            <span className="exam-topbar-title">{exam.title}</span>
            <span className="exam-topbar-sep">·</span>
            <span className="exam-topbar-section">{section.title}</span>
          </div>

          {exam.sections.length > 2 ? (
            <nav className="exam-section-tabs desktop-only" aria-label="Sections de l’examen">
              {exam.sections.map((sec, sIdx) => {
                const isDone = sIdx < session.currentSectionIndex;
                const isActive = sIdx === session.currentSectionIndex;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    className={`exam-section-tab ${isActive ? 'active' : ''}`}
                    onClick={() => handleJumpSection(sIdx)}
                  >
                    {isDone && <CheckSmallIcon size={12} />}
                    {sec.shortTitle}
                  </button>
                );
              })}
            </nav>
          ) : (
            <div className="exam-topbar-center-progress">
              <div className="exam-progress-bar">
                <div className="exam-progress-bar-fill" style={{ width: `${pctProgress}%` }} />
              </div>
              <span className="exam-progress-label tabular">
                Question {globalIndex} / {totalItems}
              </span>
            </div>
          )}

          <div className="exam-topbar-right">
            <span className={`timer-pill ${isLowTime ? 'warning' : ''}`}>
              {formatClock(session.remainingSeconds)}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                ttsEngine.stop();
                onUpdateSession((prev) => ({ ...prev, isPaused: true }));
              }}
            >
              Pause
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                ttsEngine.stop();
                onExitExam();
              }}
            >
              Quitter
            </button>
          </div>
        </div>
        {/* Thin full-width progress line */}
        <div style={{ height: 2, background: 'var(--bg-frost)' }}>
          <div
            style={{
              height: '100%',
              width: `${pctProgress}%`,
              background: 'var(--accent-cobalt)',
              transition: 'width 0.2s ease',
            }}
          />
        </div>

        {/* Mobile scrollable section switcher for multi-section exams */}
        {exam.sections.length > 1 && (
          <nav className="mobile-section-strip" aria-label="Sections de l’examen">
            {exam.sections.map((sec, sIdx) => {
              const isDone = sIdx < session.currentSectionIndex;
              const isActive = sIdx === session.currentSectionIndex;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`mobile-section-pill ${isActive ? 'active' : ''}`}
                  onClick={() => handleJumpSection(sIdx)}
                >
                  {isDone && <CheckSmallIcon size={11} />}
                  {sec.shortTitle}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Mobile Segmented Switcher for Reading/Writing Documents */}
      {isSplitMode && (
        <div className="mobile-split-tabs">
          <div className="mobile-split-rail">
            <button
              type="button"
              className={`mobile-split-btn ${mobilePane === 'document' ? 'active' : ''}`}
              onClick={() => setMobilePane('document')}
            >
              Document{availableReadingDocs.length > 1 ? `s (${availableReadingDocs.length})` : ''}
            </button>
            <button
              type="button"
              className={`mobile-split-btn ${mobilePane === 'question' ? 'active' : ''}`}
              onClick={() => setMobilePane('question')}
            >
              {item.type === 'writing'
                ? 'Rédaction'
                : item.type === 'speaking'
                ? 'Oral'
                : `Questions (${session.currentItemIndex + 1}/${section.items.length})`}
            </button>
          </div>
        </div>
      )}

      {/* Main Exam Surface: Split-Pane (Reading/Writing) OR Centered Focus Sheet (Listening/Grammar) */}
      {isSplitMode && activeReadingDoc ? (
        <div className="split-workspace">
          <aside className={`reading-pane ${mobilePane !== 'document' ? 'pane-hidden-mobile' : ''}`}>
            {availableReadingDocs.length > 1 && (
              <div className="doc-switcher-tabs">
                {availableReadingDocs.map((doc, dIdx) => (
                  <button
                    key={doc.id}
                    type="button"
                    className={`doc-switch-btn ${activeReadingDoc.id === doc.id ? 'active' : ''}`}
                    onClick={() => setActiveDocIdOverride(doc.id)}
                  >
                    Document {dIdx + 1}
                  </button>
                ))}
              </div>
            )}

            <div className="reading-pane-header">
              <span className="eyebrow" style={{ margin: 0 }}>
                {activeReadingDoc.label}
                {activeReadingDoc.source ? ` · ${activeReadingDoc.source}` : ''}
              </span>
              <div className="font-size-controls" aria-label="Taille du texte">
                <button
                  type="button"
                  className="font-size-btn"
                  onClick={() => onChangeReadingFontSize(Math.max(14, readingFontSize - 1))}
                >
                  A-
                </button>
                <button
                  type="button"
                  className="font-size-btn"
                  onClick={() => onChangeReadingFontSize(Math.min(20, readingFontSize + 1))}
                >
                  A+
                </button>
              </div>
            </div>

            <h1 className="reading-doc-title">{activeReadingDoc.title}</h1>

            <div style={{ fontSize: readingFontSize }}>
              {activeReadingDoc.paragraphs.map((para, pIdx) => (
                <div key={pIdx} className="reading-paragraph">
                  <span className="paragraph-index">[{pIdx + 1}]</span>
                  <span>{para}</span>
                </div>
              ))}
            </div>
          </aside>

          <section className={`questions-pane ${mobilePane !== 'question' ? 'pane-hidden-mobile' : ''}`}>
            {renderActiveItem()}
          </section>
        </div>
      ) : (
        <main className="focus-sheet">{renderActiveItem()}</main>
      )}

      {/* Sticky Bottom Exam Navigation Bar */}
      <footer className="exam-bottom-bar">
        <div className="exam-bottom-inner">
          <div className="shortcut-hint">
            {item.type === 'mcq'
              ? 'Raccourcis : touches 1–4 pour choisir · Entrée pour valider'
              : 'Brouillon sauvegardé automatiquement dans ce navigateur'}
          </div>

          <div className="exam-bottom-actions">
            {isSplitMode && mobilePane === 'document' && (
              <button
                type="button"
                className="btn btn-primary btn-full mobile-only-action"
                onClick={() => setMobilePane('question')}
              >
                Passer aux questions ({session.currentItemIndex + 1}/{section.items.length}) <ArrowRightIcon />
              </button>
            )}

            <div className={`exam-nav-buttons ${isSplitMode && mobilePane === 'document' ? 'hide-on-mobile-doc' : ''}`}>
              {canBacktrack && !isFirstInExam && (
                <button type="button" className="btn btn-secondary" onClick={handlePrev}>
                  <ArrowLeftIcon /> Précédent
                </button>
              )}

              {item.type === 'mcq' && canBacktrack && (
                <button
                  type="button"
                  className="btn btn-secondary desktop-only"
                  onClick={handleToggleFlag}
                >
                  {session.flaggedItems[item.id] ? 'Retirer le repère' : 'Signaler pour révision'}
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm desktop-only"
                onClick={() => setConfirmFinishOpen(true)}
              >
                Terminer l’examen
              </button>

              <button type="button" className="btn btn-primary" onClick={handleNext}>
                {isLastInExam
                  ? 'Terminer et corriger'
                  : isLastInSection
                  ? 'Section suivante'
                  : 'Valider et continuer'}{' '}
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Pause Modal */}
      {session.isPaused && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Examen en pause">
          <div className="modal-sheet">
            <p className="eyebrow">SESSION EN PAUSE</p>
            <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>{exam.title}</h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
              Le chronomètre est arrêté à <strong className="tabular">{formatClock(session.remainingSeconds)}</strong>. Votre progression est enregistrée localement.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={onExitExam}>
                Sauvegarder et quitter
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onUpdateSession((prev) => ({ ...prev, isPaused: false }))}
              >
                Reprendre l’examen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmFinishOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Valider et corriger l’examen">
          <div className="modal-sheet">
            <p className="eyebrow">CLÔTURE DE L’ÉPREUVE</p>
            <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Soumettre et afficher le rapport ?</h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
              {totalMcqCount > 0 && (
                <>
                  Questions QCM répondues : <strong className="tabular">{answeredCount} / {totalMcqCount}</strong>.{' '}
                </>
              )}
              Vous accéderez immédiatement à votre score CECRL officiel, à vos points faibles et à toutes les corrections détaillées.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmFinishOpen(false)}
              >
                Continuer l’épreuve
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setConfirmFinishOpen(false);
                  ttsEngine.stop();
                  onSubmitExam();
                }}
              >
                Corriger maintenant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
