import React, { useEffect, useMemo, useState } from 'react';
import { AudioDocument, ExamMode } from '../types/exam';
import { ttsEngine } from '../utils/ttsEngine';
import { formatClock } from '../utils/scoring';
import { PauseIcon, PlayIcon } from './MinimalIcons';

interface TTSAudioPlayerProps {
  doc: AudioDocument;
  mode: ExamMode;
  playsUsed: number;
  onIncrementPlay: (docId: string) => void;
  defaultRate: number;
  allowTranscriptOverride?: boolean;
}

const WAVE_BAR_COUNT = 38;

export const TTSAudioPlayer: React.FC<TTSAudioPlayerProps> = ({
  doc,
  mode,
  playsUsed,
  onIncrementPlay,
  defaultRate,
  allowTranscriptOverride = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTurnIdx, setActiveTurnIdx] = useState(0);
  const [rate, setRate] = useState<number>(mode === 'exam' ? 1.0 : defaultRate);
  const [showTranscript, setShowTranscript] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);

  // Deterministic clean acoustic bar heights seeded by doc id
  const barHeights = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < doc.id.length; i++) {
      seed = (seed * 31 + doc.id.charCodeAt(i)) % 997;
    }
    return Array.from({ length: WAVE_BAR_COUNT }, (_, idx) => {
      const v = Math.abs(Math.sin(seed + idx * 0.72) * 0.65 + Math.cos(idx * 1.35 + seed) * 0.35);
      return Math.round(28 + v * 72); // percentage height
    });
  }, [doc.id]);

  // Stop audio when switching documents
  useEffect(() => {
    ttsEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setActiveTurnIdx(0);
    setShowTranscript(false);
    return () => {
      ttsEngine.stop();
    };
  }, [doc.id]);

  const maxPlays = doc.maxPlaysExam || 2;
  const reachedExamLimit = mode === 'exam' && playsUsed >= maxPlays && !isPlaying;
  const canViewTranscript = allowTranscriptOverride || mode === 'study' || fallbackMode;

  const handleTogglePlay = () => {
    if (isPlaying && !isPaused) {
      if (mode === 'exam') return; // Authentic exam playback cannot be manually paused mid-clip
      ttsEngine.pause();
      setIsPaused(true);
      return;
    }

    if (isPlaying && isPaused) {
      ttsEngine.resume();
      setIsPaused(false);
      return;
    }

    if (reachedExamLimit) return;

    onIncrementPlay(doc.id);
    setProgress(0);
    setActiveTurnIdx(0);

    ttsEngine.playDocument(doc, mode === 'exam' ? 1.0 : rate, {
      onStart: () => {
        setIsPlaying(true);
        setIsPaused(false);
      },
      onProgress: (ratio, turnIdx) => {
        setProgress(ratio);
        setActiveTurnIdx(turnIdx);
      },
      onEnd: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setProgress(1);
      },
      onFallbackActive: (active) => {
        setFallbackMode(active);
      },
    });
  };

  const cycleRate = () => {
    if (mode === 'exam') return;
    const next = rate === 1.0 ? 0.85 : rate === 0.85 ? 1.15 : 1.0;
    setRate(next);
  };

  const elapsedSec = Math.round(progress * doc.estimatedDurationSec);
  const playedBars = Math.round(progress * WAVE_BAR_COUNT);

  const turns = doc.turns && doc.turns.length > 0 ? doc.turns : null;

  return (
    <div className="audio-card" role="region" aria-label={`Lecteur audio : ${doc.title}`}>
      {doc.context && (
        <div className="audio-context-header">
          <span className="audio-context-title">{doc.title}</span>
          <span className="audio-context-desc">{doc.context}</span>
        </div>
      )}

      <div className="audio-controls-row">
        <button
          type="button"
          className="audio-play-btn"
          onClick={handleTogglePlay}
          disabled={reachedExamLimit || (mode === 'exam' && isPlaying)}
          aria-label={isPlaying && !isPaused ? 'Lecture en cours' : 'Écouter le document audio'}
          title={
            reachedExamLimit
              ? 'Nombre maximal d’écoutes atteint'
              : mode === 'exam' && isPlaying
              ? 'Lecture continue en mode examen'
              : 'Lire l’audio français (TTS)'
          }
        >
          {isPlaying && !isPaused ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </button>

        <div className="audio-wave-wrap">
          <div className="audio-wave-bars" aria-hidden="true">
            {barHeights.map((h, i) => (
              <span
                key={i}
                className={`audio-bar ${i < playedBars ? 'played' : ''}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="audio-time-row">
            <span className="tabular" style={{ whiteSpace: 'nowrap' }}>
              {formatClock(elapsedSec)} / {formatClock(doc.estimatedDurationSec)}
            </span>
            <span className="audio-meta-inline">
              {isPlaying ? 'Lecture audio en cours...' : 'Prêt pour écoute'}
            </span>
          </div>
        </div>

        <div className="audio-right-controls">
          <span className="listen-badge tabular">
            {mode === 'exam'
              ? maxPlays === 1
                ? `Écoute ${Math.min(playsUsed, 1)} / 1`
                : `Écoute ${Math.min(playsUsed, maxPlays)} / ${maxPlays}`
              : `Écoutes : ${playsUsed}`}
          </span>

          {mode === 'study' ? (
            <button
              type="button"
              className="speed-btn tabular"
              onClick={cycleRate}
              title="Changer la vitesse de lecture"
            >
              {rate.toFixed(rate === 1 ? 1 : 2)}x
            </button>
          ) : (
            <span className="tabular" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              1.0x
            </span>
          )}
        </div>
      </div>

      {/* Live spoken subtitle fallback ONLY if OS lacks French SpeechSynthesis voices */}
      {fallbackMode && isPlaying && (
        <div className="transcript-box" style={{ marginTop: 14 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 6 }}>
            Aucune voix française système détectée — diffusion synchronisée du script audio :
          </div>
          {turns ? (
            <p className="transcript-turn">
              <span className="transcript-speaker">
                {turns[activeTurnIdx]?.speakerName || `Locuteur ${turns[activeTurnIdx]?.speaker}`} :
              </span>
              {turns[activeTurnIdx]?.text}
            </p>
          ) : (
            <p className="transcript-turn">{doc.script}</p>
          )}
        </div>
      )}

      <div className="audio-footer">
        <span>
          {mode === 'exam' && !allowTranscriptOverride
            ? reachedExamLimit
              ? 'Nombre d’écoutes officielles épuisé. Sélectionnez votre réponse.'
              : 'En mode examen, la transcription est verrouillée jusqu’à la correction finale.'
            : 'Synthèse vocale locale française (0 jeton API).'}
        </span>

        {canViewTranscript && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowTranscript((v) => !v)}
          >
            {showTranscript ? 'Masquer la transcription' : 'Afficher la transcription'}
          </button>
        )}
      </div>

      {canViewTranscript && showTranscript && (
        <div className="transcript-box">
          {turns ? (
            turns.map((t, idx) => (
              <p key={idx} className="transcript-turn">
                <span className="transcript-speaker">
                  {t.speakerName || `Locuteur ${t.speaker}`} :
                </span>
                {t.text}
              </p>
            ))
          ) : (
            <p className="transcript-turn">{doc.script}</p>
          )}
        </div>
      )}
    </div>
  );
};
