import React, { useEffect, useRef, useState } from 'react';
import { ExamMode, SpeakingTask } from '../types/exam';
import { formatClock } from '../utils/scoring';
import { TTSAudioPlayer } from './TTSAudioPlayer';

interface SpeakingStudioProps {
  task: SpeakingTask;
  mode: ExamMode;
  rubricScores: Record<string, number>;
  onChangeRubric: (criterionId: string, score: number) => void;
  audioPlaysUsed: Record<string, number>;
  onIncrementPlay: (docId: string) => void;
  ttsRate: number;
}

export const SpeakingStudio: React.FC<SpeakingStudioProps> = ({
  task,
  mode,
  rubricScores,
  onChangeRubric,
  audioPlaysUsed,
  onIncrementPlay,
  ttsRate,
}) => {
  const [phase, setPhase] = useState<'prep' | 'speak'>('prep');
  const [timerSec, setTimerSec] = useState<number>(task.prepMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Purely local browser microphone self-recording
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [showOutline, setShowOutline] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    setPhase('prep');
    setTimerSec(task.prepMinutes * 60);
    setTimerRunning(false);
    setShowOutline(false);
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, [task.id, task.prepMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const switchPhase = (next: 'prep' | 'speak') => {
    setPhase(next);
    setTimerRunning(false);
    setTimerSec((next === 'prep' ? task.prepMinutes : task.speakMinutes) * 60);
  };

  const toggleRecording = async () => {
    setMicError(null);
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('L’enregistrement micro n’est pas disponible sur ce navigateur.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setRecording(true);
    } catch {
      setMicError('Accès au microphone refusé ou indisponible. Vous pouvez vous entraîner à voix haute avec le minuteur.');
    }
  };

  const rubricTotal = task.rubric.reduce(
    (acc, c) => acc + (rubricScores[c.id] ?? 0),
    0
  );

  return (
    <div>
      <div className="surface-card" style={{ marginBottom: 16 }}>
        <div className="question-meta-row" style={{ marginBottom: 10 }}>
          <div className="question-meta-left">
            <span className="tag tag-cobalt">{task.partLabel}</span>
            <span className="level-chip">{task.level}</span>
            <span className="question-meta-caption tabular">Barème : {task.points} pts</span>
          </div>
        </div>
        <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 600 }}>{task.title}</h2>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
          {task.prompt}
        </p>

        {task.guidedQuestions.length > 0 && (
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: 6 }}>
              Questions types du jury / relances
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--ink-primary)' }}>
              {task.guidedQuestions.map((gq, i) => (
                <li key={i} style={{ marginBottom: 5 }}>
                  {gq}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {task.triggerAudio && (
        <TTSAudioPlayer
          doc={task.triggerAudio}
          mode={mode}
          playsUsed={audioPlaysUsed[task.triggerAudio.id] ?? 0}
          onIncrementPlay={onIncrementPlay}
          defaultRate={ttsRate}
        />
      )}

      {/* Dual Phase Preparation / Speaking Timer */}
      <div className="speaking-timer-grid">
        <div className="speaking-timer-card">
          <div style={{ fontSize: 11.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)' }}>
            Phase active : {phase === 'prep' ? 'Préparation' : 'Passation orale'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <span className="tabular" style={{ fontSize: 24, fontWeight: 700 }}>
              {formatClock(timerSec)}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setTimerRunning((r) => !r)}
              >
                {timerRunning ? 'Pause' : 'Démarrer'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => switchPhase(phase)}
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        <div className="speaking-timer-card">
          <div style={{ fontSize: 11.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)' }}>
            Changer de chronomètre
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button
              type="button"
              className={`btn btn-sm ${phase === 'prep' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => switchPhase('prep')}
            >
              Préparation ({task.prepMinutes} min)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${phase === 'speak' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => switchPhase('speak')}
            >
              Passation ({task.speakMinutes} min)
            </button>
          </div>
        </div>
      </div>

      {/* Local Browser Microphone Recording & Self-Playback */}
      <div className="recorder-bar">
        <button
          type="button"
          className={`btn btn-sm ${recording ? 'btn-primary' : 'btn-secondary'}`}
          onClick={toggleRecording}
        >
          {recording ? (
            <>
              <span className="rec-dot" style={{ background: '#FFFFFF' }} /> Arrêter l’enregistrement
            </>
          ) : (
            'Enregistrer ma prestation (local)'
          )}
        </button>

        {recordedUrl && (
          <audio controls src={recordedUrl} style={{ height: 34, maxWidth: '100%' }} />
        )}

        {!recordedUrl && !micError && (
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
            Audio conservé uniquement en mémoire locale pour vous réécouter avant auto-évaluation.
          </span>
        )}
        {micError && (
          <span style={{ fontSize: 12.5, color: 'var(--status-warn-ink)' }}>{micError}</span>
        )}
      </div>

      {/* Official FEI Oral Self-Evaluation Rubric */}
      <div className="rubric-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
          <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>
            Grille officielle d’évaluation orale (FEI)
          </h3>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="tabular" style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-cobalt)' }}>
              {rubricTotal.toFixed(1).replace('.0', '')} / {task.points} pts
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowOutline((v) => !v)}
            >
              {showOutline ? 'Masquer le plan modèle' : 'Plan modèle'}
            </button>
          </div>
        </div>

        {task.rubric.map((criterion) => {
          const val = rubricScores[criterion.id] ?? 0;
          return (
            <div key={criterion.id} className="rubric-item">
              <div className="rubric-item-head">
                <strong style={{ fontSize: 13.5 }}>{criterion.label}</strong>
                <span className="tabular" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                  {val} / {criterion.maxPoints}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                {criterion.description}
              </p>
              <input
                type="range"
                className="rubric-slider"
                min={0}
                max={criterion.maxPoints}
                step={0.5}
                value={val}
                onChange={(e) => onChangeRubric(criterion.id, Number(e.target.value))}
              />
            </div>
          );
        })}

        {showOutline && (
          <div
            style={{
              marginTop: 14,
              padding: 14,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-serif)',
              fontSize: 15,
              lineHeight: 1.65,
              whiteSpace: 'pre-line',
            }}
          >
            {task.modelOutline}
          </div>
        )}
      </div>
    </div>
  );
};
