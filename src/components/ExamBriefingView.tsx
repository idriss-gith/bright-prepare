import React, { useEffect, useState } from 'react';
import { ActiveExamSession, ExamDefinition, ExamMode } from '../types/exam';
import { formatDurationMinutes } from '../utils/scoring';
import { ttsEngine, VoiceOption } from '../utils/ttsEngine';
import { ArrowLeftIcon, PlayIcon } from './MinimalIcons';

interface ExamBriefingViewProps {
  exam: ExamDefinition;
  selectedMode: ExamMode;
  onChangeMode: (mode: ExamMode) => void;
  preferredVoiceURI: string | null;
  onChangeVoice: (uri: string | null) => void;
  ttsRate: number;
  onChangeRate: (rate: number) => void;
  existingSession: ActiveExamSession | null;
  onStartFresh: () => void;
  onResume: () => void;
  onBack: () => void;
}

export const ExamBriefingView: React.FC<ExamBriefingViewProps> = ({
  exam,
  selectedMode,
  onChangeMode,
  preferredVoiceURI,
  onChangeVoice,
  ttsRate,
  onChangeRate,
  existingSession,
  onStartFresh,
  onResume,
  onBack,
}) => {
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [testingAudio, setTestingAudio] = useState(false);

  useEffect(() => {
    const refresh = () => setVoices(ttsEngine.getFrenchVoices());
    refresh();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
    return () => {
      ttsEngine.stop();
    };
  }, []);

  const totalItems = exam.sections.reduce((acc, s) => acc + s.items.length, 0);
  const hasAudio = exam.sections.some(
    (s) =>
      (s.audioDocs && s.audioDocs.length > 0) ||
      s.items.some((i) => i.type === 'mcq' && Boolean(i.inlineAudio))
  );

  const audioRuleLabel = exam.sections.some(
    (s) =>
      s.audioDocs?.some((a) => a.maxPlaysExam === 1) ||
      s.items.some((i) => i.type === 'mcq' && i.inlineAudio?.maxPlaysExam === 1)
  )
    ? '1 écoute stricte (TCF/TEF)'
    : hasAudio
    ? '2 écoutes max (TTS)'
    : 'Sans audio';

  const handleTestVoice = () => {
    if (testingAudio) {
      ttsEngine.stop();
      setTestingAudio(false);
      return;
    }
    ttsEngine.setPreferredVoice(preferredVoiceURI);
    setTestingAudio(true);
    ttsEngine.speakSample(ttsRate, () => setTestingAudio(false));
  };

  const hasResumableForThisExam = existingSession && existingSession.examId === exam.id;

  return (
    <div className="briefing-container">
      <button type="button" className="back-link" onClick={onBack}>
        <ArrowLeftIcon /> Retour aux examens
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        <span className="tag tag-cobalt">{exam.code}</span>
        {exam.levels.map((lvl) => (
          <span key={lvl} className="level-chip">
            {lvl}
          </span>
        ))}
      </div>

      <h1 className="page-title" style={{ marginBottom: 6 }}>
        {exam.title}
      </h1>
      <p className="page-subtitle" style={{ marginBottom: 0 }}>
        {exam.description}
      </p>

      {/* Official 4-Cell Spec Grid */}
      <div className="metric-grid-4">
        <div className="metric-cell">
          <div className="metric-cell-label">Contenu</div>
          <div className="metric-cell-val tabular">{totalItems} items</div>
        </div>
        <div className="metric-cell">
          <div className="metric-cell-label">Durée officielle</div>
          <div className="metric-cell-val tabular">{formatDurationMinutes(exam.totalDurationMinutes)}</div>
        </div>
        <div className="metric-cell">
          <div className="metric-cell-label">Audio (TTS)</div>
          <div className="metric-cell-val">{audioRuleLabel}</div>
        </div>
        <div className="metric-cell">
          <div className="metric-cell-label">Validation</div>
          <div className="metric-cell-val" style={{ fontSize: 13.5 }}>
            {exam.scoringSystem === 'bright_5'
              ? 'Seuil B2 : 3,5 / 5'
              : exam.scoringSystem === 'delf_100'
              ? 'Admis : ≥ 50 / 100'
              : exam.scoringSystem === 'tcf_699' || exam.scoringSystem === 'tef_699'
              ? 'Seuil B2 : ≥ 400 / 699'
              : 'Maîtrise : ≥ 70%'}
          </div>
        </div>
      </div>

      {/* Section Structure Table */}
      <div className="surface-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 22 }}>
        <table className="academic-table">
          <thead>
            <tr>
              <th>Épreuve / Section</th>
              <th>Items</th>
              <th>Durée</th>
              <th>Barème</th>
            </tr>
          </thead>
          <tbody>
            {exam.sections.map((sec) => (
              <tr key={sec.id}>
                <td>
                  <strong>{sec.title}</strong>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                    {sec.instructions}
                  </div>
                </td>
                <td className="tabular">{sec.items.length}</td>
                <td className="tabular">{sec.durationMinutes} min</td>
                <td className="tabular">{sec.pointsTotal} pts</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mode Selector */}
      <h2 className="section-heading">Choisir le mode de passation</h2>
      <div className="mode-radio-grid">
        <button
          type="button"
          className={`mode-radio-card ${selectedMode === 'exam' ? 'selected' : ''}`}
          onClick={() => onChangeMode('exam')}
        >
          <div className="mode-radio-title">
            <span className="radio-dot" />
            Mode Examen Réel
          </div>
          <p className="mode-radio-desc">
            Chronomètre officiel actif, nombre d’écoutes limité, transcriptions verrouillées et correction complète uniquement à la fin.
          </p>
        </button>

        <button
          type="button"
          className={`mode-radio-card ${selectedMode === 'study' ? 'selected' : ''}`}
          onClick={() => onChangeMode('study')}
        >
          <div className="mode-radio-title">
            <span className="radio-dot" />
            Mode Entraînement Guidé
          </div>
          <p className="mode-radio-desc">
            Navigation libre, écoutes illimitées avec réglage de vitesse, transcription affichable et explication grammaticale immédiate.
          </p>
        </button>
      </div>

      {/* TTS Audio Verification Bar */}
      {hasAudio && (
        <div className="tts-check-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <strong style={{ fontSize: 14 }}>Vérification audio — Synthèse vocale française (TTS)</strong>
            <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              {voices.length > 0
                ? `${voices.length} voix française${voices.length > 1 ? 's' : ''} détectée${voices.length > 1 ? 's' : ''}`
                : 'Mode script synchronisé actif (aucune voix système fr-FR)'}
            </span>
          </div>

          <div className="tts-check-row">
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleTestVoice}>
              <PlayIcon size={13} />
              {testingAudio ? 'Arrêter le test' : 'Tester la voix française (fr-FR)'}
            </button>

            {voices.length > 0 && (
              <select
                className="select-input"
                aria-label="Sélectionner une voix française"
                value={preferredVoiceURI ?? voices[0]?.voiceURI ?? ''}
                onChange={(e) => {
                  const uri = e.target.value || null;
                  onChangeVoice(uri);
                  ttsEngine.setPreferredVoice(uri);
                }}
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            )}

            <div className="mode-switch" role="group" aria-label="Vitesse de lecture entraînement">
              {[0.85, 1.0, 1.15].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`mode-switch-btn tabular ${ttsRate === r ? 'active' : ''}`}
                  onClick={() => onChangeRate(r)}
                >
                  {r === 1 ? '1.0x' : `${r}x`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Official Passing Note */}
      <div
        style={{
          fontSize: 13,
          color: 'var(--ink-secondary)',
          marginBottom: 20,
          padding: '10px 14px',
          background: 'var(--bg-frost)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-hairline)',
        }}
      >
        <strong>Barème de référence :</strong> {exam.passingNote}
      </div>

      {/* Primary Action Buttons */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {hasResumableForThisExam ? (
          <>
            <button type="button" className="btn btn-primary btn-lg" onClick={onResume}>
              Reprendre la session en cours
            </button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={onStartFresh}>
              Recommencer depuis le début
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-primary btn-lg btn-full" onClick={onStartFresh}>
            {selectedMode === 'exam' ? 'Lancer la simulation officielle' : 'Commencer l’entraînement'}
          </button>
        )}
      </div>
    </div>
  );
};
