import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActiveExamSession,
  CompletedAttempt,
  ExamMode,
} from './types/exam';
import {
  ALL_EXAMS,
  CORE_EXAMS,
  TARGETED_DRILLS,
  getExamById,
  getTotalCurriculumMinutes,
} from './data';
import { evaluateExamAttempt, formatDurationMinutes } from './utils/scoring';
import {
  clearAllLocalData,
  loadActiveSession,
  loadHistory,
  loadPrefs,
  saveActiveSession,
  saveHistory,
  savePrefs,
  UserPrefs,
} from './utils/storage';
import { ttsEngine } from './utils/ttsEngine';
import { ExamHubView, HubTab } from './components/ExamHubView';
import { ExamBriefingView } from './components/ExamBriefingView';
import { ActiveExamView } from './components/ActiveExamView';
import { ResultsDossierView } from './components/ResultsDossierView';

type AppRoute =
  | { view: 'hub'; tab: HubTab }
  | { view: 'briefing'; examId: string }
  | { view: 'active' }
  | { view: 'results'; attemptId: string };

export const App: React.FC = () => {
  const [prefs, setPrefs] = useState<UserPrefs>(() => loadPrefs());
  const [history, setHistory] = useState<CompletedAttempt[]>(() => loadHistory());
  const [activeSession, setActiveSession] = useState<ActiveExamSession | null>(() =>
    loadActiveSession()
  );
  const [route, setRoute] = useState<AppRoute>({ view: 'hub', tab: 'exams' });
  const [briefingMode, setBriefingMode] = useState<ExamMode>(() => loadPrefs().defaultMode);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  // Sync TTS voice preference
  useEffect(() => {
    ttsEngine.setPreferredVoice(prefs.preferredVoiceURI);
  }, [prefs.preferredVoiceURI]);

  // Persist prefs, history, active session cleanly
  useEffect(() => {
    savePrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  const totalCurriculumMinutes = useMemo(() => getTotalCurriculumMinutes(), []);

  const completedMinutes = useMemo(() => {
    const completedIds = new Set(history.map((h) => h.examId));
    let mins = 0;
    for (const ex of ALL_EXAMS) {
      if (completedIds.has(ex.id)) mins += ex.totalDurationMinutes;
    }
    return mins;
  }, [history]);

  const handleOpenBriefing = useCallback(
    (examId: string) => {
      ttsEngine.stop();
      setBriefingMode(prefs.defaultMode);
      setRoute({ view: 'briefing', examId });
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [prefs.defaultMode]
  );

  const handleStartFresh = useCallback(
    (examId: string, mode: ExamMode) => {
      const exam = getExamById(examId);
      if (!exam) return;
      ttsEngine.stop();
      const newSession: ActiveExamSession = {
        examId: exam.id,
        mode,
        startedAt: Date.now(),
        lastSavedAt: Date.now(),
        currentSectionIndex: 0,
        currentItemIndex: 0,
        remainingSeconds: exam.totalDurationMinutes * 60,
        elapsedSeconds: 0,
        isPaused: false,
        mcqAnswers: {},
        writingDrafts: {},
        rubricScores: {},
        flaggedItems: {},
        audioPlaysUsed: {},
      };
      setActiveSession(newSession);
      setRoute({ view: 'active' });
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  const handleResumeSession = useCallback(() => {
    if (!activeSession) return;
    setActiveSession((prev) => (prev ? { ...prev, isPaused: false } : null));
    setRoute({ view: 'active' });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeSession]);

  const handleUpdateSession = useCallback(
    (updater: (prev: ActiveExamSession) => ActiveExamSession) => {
      setActiveSession((prev) => (prev ? updater(prev) : null));
    },
    []
  );

  const handleSubmitExam = useCallback(() => {
    if (!activeSession) return;
    const exam = getExamById(activeSession.examId);
    if (!exam) return;

    const attempt = evaluateExamAttempt(
      exam,
      activeSession.mode,
      Math.max(1, activeSession.elapsedSeconds),
      activeSession.mcqAnswers,
      activeSession.writingDrafts,
      activeSession.rubricScores
    );

    setHistory((prev) => [attempt, ...prev]);
    setActiveSession(null);
    setRoute({ view: 'results', attemptId: attempt.id });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeSession]);

  const handleConfirmReset = () => {
    ttsEngine.stop();
    clearAllLocalData();
    setHistory([]);
    setActiveSession(null);
    setPrefs(loadPrefs());
    setResetModalOpen(false);
    setRoute({ view: 'hub', tab: 'exams' });
  };

  // ACTIVE EXAM FOCUS VIEW (no global chrome)
  if (route.view === 'active' && activeSession) {
    const activeExam = getExamById(activeSession.examId);
    if (activeExam) {
      return (
        <ActiveExamView
          exam={activeExam}
          session={activeSession}
          ttsRate={prefs.ttsRate}
          readingFontSize={prefs.readingFontSize}
          onChangeReadingFontSize={(sz) =>
            setPrefs((p) => ({ ...p, readingFontSize: sz }))
          }
          onUpdateSession={handleUpdateSession}
          onSubmitExam={handleSubmitExam}
          onExitExam={() => {
            setActiveSession((prev) => (prev ? { ...prev, isPaused: true } : null));
            setRoute({ view: 'hub', tab: 'exams' });
          }}
        />
      );
    }
  }

  const currentTab: HubTab = route.view === 'hub' ? route.tab : 'exams';

  return (
    <div className="app-shell">
      {/* Persistent Ice-White Top Bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <button
              type="button"
              className="brand-wordmark"
              onClick={() => {
                ttsEngine.stop();
                setRoute({ view: 'hub', tab: 'exams' });
              }}
            >
              Bright Prepare
            </button>

            <nav className="desktop-nav" aria-label="Navigation principale">
              {(
                [
                  ['exams', 'Examens'],
                  ['levels', 'Par niveau CECRL'],
                  ['drills', 'Exercices ciblés'],
                  ['history', 'Historique'],
                ] as [HubTab, string][]
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  className={`nav-link ${route.view === 'hub' && currentTab === tabKey ? 'active' : ''}`}
                  onClick={() => {
                    ttsEngine.stop();
                    setRoute({ view: 'hub', tab: tabKey });
                  }}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="topbar-right">
            <span className="progress-caption tabular">
              <span className="desktop-only">Progression locale : </span>
              {formatDurationMinutes(completedMinutes)} / {formatDurationMinutes(totalCurriculumMinutes)}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm desktop-only"
              onClick={() => setResetModalOpen(true)}
            >
              Réinitialiser
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      {route.view === 'hub' && (
        <ExamHubView
          activeTab={route.tab}
          exams={CORE_EXAMS}
          drills={TARGETED_DRILLS}
          history={history}
          activeSession={activeSession}
          defaultMode={prefs.defaultMode}
          onChangeDefaultMode={(mode) => setPrefs((p) => ({ ...p, defaultMode: mode }))}
          onSelectExam={handleOpenBriefing}
          onResumeSession={handleResumeSession}
          onDiscardSession={() => setActiveSession(null)}
          onOpenAttempt={(att) => {
            setRoute({ view: 'results', attemptId: att.id });
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
          onResetAll={() => setResetModalOpen(true)}
        />
      )}

      {route.view === 'briefing' && (() => {
        const exam = getExamById(route.examId);
        if (!exam) return null;
        return (
          <ExamBriefingView
            exam={exam}
            selectedMode={briefingMode}
            onChangeMode={setBriefingMode}
            preferredVoiceURI={prefs.preferredVoiceURI}
            onChangeVoice={(uri) => setPrefs((p) => ({ ...p, preferredVoiceURI: uri }))}
            ttsRate={prefs.ttsRate}
            onChangeRate={(rate) => setPrefs((p) => ({ ...p, ttsRate: rate }))}
            existingSession={activeSession}
            onStartFresh={() => handleStartFresh(exam.id, briefingMode)}
            onResume={handleResumeSession}
            onBack={() => setRoute({ view: 'hub', tab: 'exams' })}
          />
        );
      })()}

      {route.view === 'results' && (() => {
        const attempt = history.find((h) => h.id === route.attemptId);
        const exam = attempt ? getExamById(attempt.examId) : undefined;
        if (!attempt || !exam) return null;
        return (
          <ResultsDossierView
            attempt={attempt}
            exam={exam}
            ttsRate={prefs.ttsRate}
            onRetake={() => handleOpenBriefing(exam.id)}
            onBackToHub={() => setRoute({ view: 'hub', tab: 'exams' })}
            onLaunchDrill={(drillId) => handleOpenBriefing(drillId)}
          />
        );
      })()}

      {/* Mobile Bottom Tab Navigation (Text-first, zero icon bloat) */}
      <nav className="mobile-bottom-nav" aria-label="Navigation mobile">
        {(
          [
            ['exams', 'Examens'],
            ['levels', 'Niveaux'],
            ['drills', 'Pièges'],
            ['history', 'Historique'],
          ] as [HubTab, string][]
        ).map(([tabKey, label]) => (
          <button
            key={tabKey}
            type="button"
            className={`mobile-tab-btn ${route.view === 'hub' && currentTab === tabKey ? 'active' : ''}`}
            onClick={() => {
              ttsEngine.stop();
              setRoute({ view: 'hub', tab: tabKey });
            }}
          >
            <span className="mobile-tab-dot" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Reset Local Data Confirmation Modal */}
      {resetModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Réinitialiser la progression locale">
          <div className="modal-sheet">
            <p className="eyebrow">DONNÉES LOCALES</p>
            <h2 style={{ margin: '0 0 8px', fontSize: 19 }}>Réinitialiser toute votre progression ?</h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
              Cette action supprime l’historique de vos examens et les sessions enregistrées dans ce navigateur.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setResetModalOpen(false)}
              >
                Annuler
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleConfirmReset}
              >
                Confirmer la réinitialisation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
