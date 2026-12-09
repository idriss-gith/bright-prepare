import React, { useMemo, useState } from 'react';
import {
  ActiveExamSession,
  CEFRLevel,
  CompletedAttempt,
  ExamDefinition,
  ExamMode,
} from '../types/exam';
import { CEFR_ORDER, formatClock, formatDurationMinutes } from '../utils/scoring';
import { exportProgressJSON } from '../utils/storage';

export type HubTab = 'exams' | 'levels' | 'drills' | 'history';

interface ExamHubViewProps {
  activeTab: HubTab;
  exams: ExamDefinition[];
  drills: ExamDefinition[];
  history: CompletedAttempt[];
  activeSession: ActiveExamSession | null;
  defaultMode: ExamMode;
  onChangeDefaultMode: (mode: ExamMode) => void;
  onSelectExam: (examId: string) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenAttempt: (attempt: CompletedAttempt) => void;
  onResetAll: () => void;
}

const LEVEL_DESCRIPTIONS: Record<CEFRLevel, { label: string; detail: string }> = {
  A1: {
    label: 'Introductif (Débutant)',
    detail: 'Fondamentaux du quotidien, messages simples, horaires et présentations.',
  },
  A2: {
    label: 'Élémentaire avancé',
    detail: 'Situations pratiques, annonces publiques, récits brefs et échanges usuels.',
  },
  B1: {
    label: 'Seuil (Intermédiaire)',
    detail: 'Autonomie courante, articles d’intérêt général, argumentation structurée (160 mots).',
  },
  B2: {
    label: 'Avancé — Seuil d’admission universitaire',
    detail: 'Standard exigé pour les universités francophones (Bright 3,5+ / DELF B2 / TCF ≥ 400).',
  },
  C1: {
    label: 'Autonome — Masters & Filières sélectives',
    detail: 'Textes d’idées complexes, synthèse 200–240 mots, essai nuancé et implicite oral.',
  },
  C2: {
    label: 'Maîtrise supérieure',
    detail: 'Dossiers académiques longs, nuances philosophiques, rédaction critique (700 mots+).',
  },
};

export const ExamHubView: React.FC<ExamHubViewProps> = ({
  activeTab,
  exams,
  drills,
  history,
  activeSession,
  defaultMode,
  onChangeDefaultMode,
  onSelectExam,
  onResumeSession,
  onDiscardSession,
  onOpenAttempt,
  onResetAll,
}) => {
  const [selectedCefr, setSelectedCefr] = useState<'ALL' | CEFRLevel>('ALL');
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({
    bright: false,
    delf: false,
    dalf: false,
    tcf: false,
  });

  const allCatalog = useMemo(() => [...exams, ...drills], [exams, drills]);

  const latestByExam = useMemo(() => {
    const map = new Map<string, CompletedAttempt>();
    for (const att of history) {
      const existing = map.get(att.examId);
      if (!existing || att.completedAt > existing.completedAt) {
        map.set(att.examId, att);
      }
    }
    return map;
  }, [history]);

  // Compute dynamic readiness estimate from real completed exams
  const readiness = useMemo(() => {
    if (history.length === 0) {
      return { levelLabel: 'Démarrez votre 1re simulation', pct: 8 };
    }
    const recent = history.slice(0, 5);
    const avgNorm =
      recent.reduce((acc, h) => acc + h.numericNormalizedScore, 0) / recent.length;
    const brightEst = Math.round((avgNorm / 100) * 5 * 10) / 10;
    const bestLevel = recent.reduce((best, cur) => {
      return CEFR_ORDER.indexOf(cur.cefrAchieved) > CEFR_ORDER.indexOf(best)
        ? cur.cefrAchieved
        : best;
    }, 'A1' as CEFRLevel);
    return {
      levelLabel: `${bestLevel} (${brightEst.toFixed(1).replace('.', ',')})`,
      pct: Math.min(100, Math.max(12, Math.round((brightEst / 3.5) * 100))),
    };
  }, [history]);

  const tracks = useMemo(() => {
    const brightExams = exams.filter((e) => e.family === 'bright');
    const delfExams = exams.filter((e) => e.family === 'delf');
    const dalfExams = exams.filter((e) => e.family === 'dalf');
    const tcfTefExams = exams.filter((e) => e.family === 'tcf' || e.family === 'tef');

    return [
      {
        id: 'bright',
        priority: true,
        badge: 'PRIORITAIRE',
        title: 'Bright Language — Français',
        subtitle:
          '2 simulations complètes (240 questions : écrit + audio TTS) + 4 séries pièges · Barème officiel 0 à 5',
        levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CEFRLevel[],
        exams: [...brightExams, ...drills],
        primaryExamId: brightExams[0]?.id,
      },
      {
        id: 'delf',
        priority: false,
        title: 'DELF — Niveaux A1, A2, B1, B2',
        subtitle:
          'Format réforme 2020 (France Éducation International) · Compréhension orale, écrite, production écrite & orale',
        levels: ['A1', 'A2', 'B1', 'B2'] as CEFRLevel[],
        exams: delfExams,
        primaryExamId: delfExams.find((e) => e.id === 'delf-b2')?.id ?? delfExams[0]?.id,
      },
      {
        id: 'dalf',
        priority: false,
        title: 'DALF — Niveaux C1 & C2',
        subtitle:
          'Textes d’idées approfondis, synthèse stricte 200–240 mots, essai argumenté et dossiers universitaires',
        levels: ['C1', 'C2'] as CEFRLevel[],
        exams: dalfExams,
        primaryExamId: dalfExams[0]?.id,
      },
      {
        id: 'tcf',
        priority: false,
        title: 'TCF Tout Public / DAP & TEF Études',
        subtitle:
          '76 QCM progressifs A1–C2 + rédaction DAP (2 tâches) et simulation TEF Études CCI Paris · Écoute unique stricte',
        levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CEFRLevel[],
        exams: tcfTefExams,
        primaryExamId: tcfTefExams[0]?.id,
      },
    ];
  }, [exams, drills]);

  const filteredTracks = useMemo(() => {
    if (selectedCefr === 'ALL') return tracks;
    return tracks
      .map((t) => ({
        ...t,
        exams: t.exams.filter((e) => e.levels.includes(selectedCefr)),
      }))
      .filter((t) => t.exams.length > 0);
  }, [tracks, selectedCefr]);

  const toggleTrack = (id: string) => {
    setExpandedTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resumableExam = activeSession
    ? allCatalog.find((e) => e.id === activeSession.examId)
    : null;

  const handleDownloadBackup = () => {
    const json = exportProgressJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bright-prepare-progression-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (activeTab === 'levels') {
    return (
      <div className="page-container">
        <div className="editorial-header">
          <div>
            <p className="eyebrow">PARCOURS PROGRESSIF PAR NIVEAU CECRL</p>
            <h1 className="page-title">Préparation structurée de A1 à C2</h1>
            <p className="page-subtitle">
              Validez chaque palier dans l’ordre jusqu’au niveau B2 (admission universitaire) puis consolidez vers C1–C2.
            </p>
          </div>
        </div>

        <div className="exam-stack">
          {CEFR_ORDER.map((lvl) => {
            const matching = allCatalog.filter(
              (e) => e.primaryLevel === lvl || (e.levels.includes(lvl) && e.levels.length <= 2)
            );
            const placementMatches = exams.filter(
              (e) => e.family === 'bright' || e.family === 'tcf' || e.family === 'tef'
            );
            const list = matching.length > 0 ? matching : placementMatches;
            const totalMin = list.reduce((a, e) => a + e.totalDurationMinutes, 0);

            return (
              <div key={lvl} className={`exam-row-card ${lvl === 'B2' ? 'priority' : ''}`}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <div className="exam-row-meta">
                        <span className={`tag ${lvl === 'B2' ? 'tag-cobalt' : ''}`}>Niveau {lvl}</span>
                        {lvl === 'B2' && <span className="tag tag-pass">Standard Université</span>}
                      </div>
                      <h2 className="exam-row-title">{LEVEL_DESCRIPTIONS[lvl].label}</h2>
                      <p className="exam-row-sub">{LEVEL_DESCRIPTIONS[lvl].detail}</p>
                    </div>
                    <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-secondary)' }}>
                      {formatDurationMinutes(totalMin)} de préparation dédiée
                    </span>
                  </div>

                  <div className="track-sublist">
                    {list.map((ex) => {
                      const last = latestByExam.get(ex.id);
                      const qCount = ex.sections.reduce((a, s) => a + s.items.length, 0);
                      return (
                        <div key={ex.id} className="track-subitem">
                          <div className="track-subitem-info">
                            <div className="track-subitem-title">{ex.title}</div>
                            <div className="track-subitem-meta">
                              {qCount} items · {formatDurationMinutes(ex.totalDurationMinutes)} · {ex.passingNote}
                            </div>
                          </div>
                          <div className="track-subitem-actions">
                            {last && (
                              <span className={last.universityThresholdMet ? 'tag tag-pass' : 'tag'}>
                                {last.displayScore} ({last.cefrAchieved})
                              </span>
                            )}
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => onSelectExam(ex.id)}
                            >
                              {last ? 'Refaire' : 'Commencer'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (activeTab === 'drills') {
    return (
      <div className="page-container">
        <div className="editorial-header">
          <div>
            <p className="eyebrow">ENTRAÎNEMENT RAPIDE · POINTS PIÈGES D’EXAMEN</p>
            <h1 className="page-title">Exercices ciblés (Bright & TCF)</h1>
            <p className="page-subtitle">
              Séries intensives de 10 à 15 minutes centrées sur les pièges grammaticaux et audio les plus fréquents aux examens officiels.
            </p>
          </div>
        </div>

        <div className="exam-stack">
          {drills.map((d) => {
            const last = latestByExam.get(d.id);
            const qCount = d.sections.reduce((a, s) => a + s.items.length, 0);
            return (
              <div key={d.id} className="exam-row-card">
                <div>
                  <div className="exam-row-meta">
                    <span className="tag">{d.code}</span>
                    {d.levels.map((lvl) => (
                      <span key={lvl} className="level-chip">
                        {lvl}
                      </span>
                    ))}
                  </div>
                  <h2 className="exam-row-title">{d.title}</h2>
                  <p className="exam-row-sub">{d.subtitle}</p>
                </div>

                <div className="exam-row-right">
                  <div className="exam-row-stat">
                    <div className="exam-row-stat-main tabular">
                      {qCount} questions · {d.totalDurationMinutes} min
                    </div>
                    <div className="exam-row-stat-sub">
                      {last ? `Dernier score : ${last.displayScore}` : 'Non commencé'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectExam(d.id)}
                  >
                    Commencer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (activeTab === 'history') {
    return (
      <div className="page-container">
        <div className="editorial-header">
          <div>
            <p className="eyebrow">HISTORIQUE LOCAL · AUCUN COMPTE REQUIS</p>
            <h1 className="page-title">Vos attestations et examens passés</h1>
            <p className="page-subtitle">
              Toutes vos sessions sont enregistrées localement dans ce navigateur. Vous pouvez exporter une sauvegarde JSON à tout moment.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={handleDownloadBackup}>
              Exporter (JSON)
            </button>
            <button type="button" className="btn btn-secondary" onClick={onResetAll}>
              Tout effacer
            </button>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="surface-card">
            <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
              Aucun examen terminé pour le moment. Lancez une première simulation depuis l’onglet Examens pour générer votre premier rapport CECRL.
            </p>
          </div>
        ) : (
          <div className="surface-card" style={{ padding: 0, overflowX: 'auto' }}>
            <table className="academic-table">
              <thead>
                <tr>
                  <th>Examen</th>
                  <th>Date</th>
                  <th>Mode</th>
                  <th>Durée</th>
                  <th>Score</th>
                  <th>CECRL</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {history.map((att) => (
                  <tr key={att.id}>
                    <td>
                      <strong>{att.examTitle}</strong>
                    </td>
                    <td>
                      {new Date(att.completedAt).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td>{att.mode === 'exam' ? 'Examen' : 'Entraînement'}</td>
                    <td className="tabular">{formatClock(att.durationSeconds)}</td>
                    <td className="tabular">
                      <strong>{att.displayScore}</strong>
                    </td>
                    <td>
                      <span className={att.universityThresholdMet ? 'tag tag-pass' : 'tag'}>
                        {att.cefrAchieved}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onOpenAttempt(att)}
                      >
                        Voir le rapport
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // DEFAULT TAB: EXAM LIBRARY HUB (Matches Desktop 01 & Mobile 01 Storyboards)
  return (
    <div className="page-container">
      <div className="editorial-header">
        <div>
          <p className="eyebrow">PRÉPARATION AUX TESTS DE FRANÇAIS UNIVERSITAIRES</p>
          <h1 className="page-title">Choisissez un examen ou un niveau</h1>
        </div>

        <div className="readiness-card">
          <div className="readiness-card-label">OBJECTIF UNIVERSITÉ</div>
          <div className="readiness-card-value">Niveau B2 · Bright 3,5+</div>
          <div className="progress-row">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${readiness.pct}%` }} />
            </div>
            <span className="progress-meta tabular">{readiness.levelLabel}</span>
          </div>
        </div>
      </div>

      {/* Mid-Exam Local Resume Banner */}
      {resumableExam && activeSession && (
        <div className="resume-banner">
          <div className="resume-banner-text">
            <strong>Session en cours : {resumableExam.title}</strong>
            <span>
              Temps restant : {formatClock(activeSession.remainingSeconds)} ·{' '}
              {activeSession.mode === 'exam' ? 'Mode Examen' : 'Mode Entraînement'}
            </span>
          </div>
          <div className="resume-banner-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={onDiscardSession}>
              Abandonner
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onResumeSession}>
              Reprendre
            </button>
          </div>
        </div>
      )}

      {/* Filter Strip: CEFR Pills + Global Mode Switch */}
      <div className="filter-strip">
        <div className="cefr-pills" role="tablist" aria-label="Filtrer par niveau CECRL">
          <button
            type="button"
            className={`cefr-pill ${selectedCefr === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCefr('ALL')}
          >
            Tous
          </button>
          {CEFR_ORDER.map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`cefr-pill ${selectedCefr === lvl ? 'active' : ''}`}
              onClick={() => setSelectedCefr(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="mode-switch" role="group" aria-label="Mode par défaut">
          <button
            type="button"
            className={`mode-switch-btn ${defaultMode === 'exam' ? 'active' : ''}`}
            onClick={() => onChangeDefaultMode('exam')}
          >
            Mode Examen
          </button>
          <button
            type="button"
            className={`mode-switch-btn ${defaultMode === 'study' ? 'active' : ''}`}
            onClick={() => onChangeDefaultMode('study')}
          >
            Mode Entraînement
          </button>
        </div>
      </div>

      {/* 4 Structured Official Exam Tracks */}
      <div className="exam-stack">
        {filteredTracks.map((track) => {
          const totalDuration = track.exams.reduce((acc, e) => acc + e.totalDurationMinutes, 0);
          const completedInTrack = track.exams.filter((e) => latestByExam.has(e.id)).length;
          const latestTrackAttempt = track.exams
            .map((e) => latestByExam.get(e.id))
            .filter((x): x is CompletedAttempt => Boolean(x))
            .sort((a, b) => b.completedAt - a.completedAt)[0];

          const isExpanded = Boolean(expandedTracks[track.id]) || selectedCefr !== 'ALL';

          return (
            <article
              key={track.id}
              className={`exam-row-card ${track.priority ? 'priority' : ''}`}
            >
              <div>
                {track.badge && (
                  <div className="exam-row-meta">
                    <span className="tag tag-cobalt">{track.badge}</span>
                  </div>
                )}
                <h2 className="exam-row-title">{track.title}</h2>
                <p className="exam-row-sub">{track.subtitle}</p>
                <div className="exam-row-levels">
                  {track.levels.map((lvl) => (
                    <span key={lvl} className="level-chip">
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="exam-row-right">
                <div className="exam-row-stat">
                  <div className="exam-row-stat-main tabular">
                    {formatDurationMinutes(totalDuration)}
                  </div>
                  <div className="exam-row-stat-sub">
                    {latestTrackAttempt
                      ? `Dernier score : ${latestTrackAttempt.displayScore} (${latestTrackAttempt.cefrAchieved})`
                      : completedInTrack > 0
                      ? `${completedInTrack} / ${track.exams.length} complétés`
                      : `${track.exams.length} modules · Non commencé`}
                  </div>
                </div>

                {track.priority ? (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => toggleTrack(track.id)}
                    >
                      {isExpanded ? 'Masquer' : `Voir (${track.exams.length})`}
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => track.primaryExamId && onSelectExam(track.primaryExamId)}
                    >
                      Commencer
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => toggleTrack(track.id)}
                  >
                    {isExpanded ? 'Fermer' : 'Ouvrir'}
                  </button>
                )}
              </div>

              {isExpanded && (
                <div className="track-sublist">
                  {track.exams.map((ex) => {
                    const last = latestByExam.get(ex.id);
                    const qCount = ex.sections.reduce((a, s) => a + s.items.length, 0);
                    return (
                      <div key={ex.id} className="track-subitem">
                        <div className="track-subitem-info">
                          <div className="track-subitem-title">
                            {ex.title}{' '}
                            {ex.badge && (
                              <span
                                className="tag tag-cobalt"
                                style={{ marginLeft: 6, verticalAlign: 'middle' }}
                              >
                                {ex.badge}
                              </span>
                            )}
                          </div>
                          <div className="track-subitem-meta">
                            {qCount} items · {formatDurationMinutes(ex.totalDurationMinutes)} ·{' '}
                            {ex.sections.map((s) => s.shortTitle).join(' · ')}
                          </div>
                        </div>
                        <div className="track-subitem-actions">
                          {last && (
                            <span className={last.universityThresholdMet ? 'tag tag-pass' : 'tag'}>
                              {last.displayScore} ({last.cefrAchieved})
                            </span>
                          )}
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => onSelectExam(ex.id)}
                          >
                            {last ? 'Refaire' : 'Ouvrir'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
