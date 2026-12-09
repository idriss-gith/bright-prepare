import React, { useRef, useState } from 'react';
import { ExamMode, WritingTask } from '../types/exam';
import { countFrenchWords } from '../utils/scoring';

interface WritingStudioProps {
  task: WritingTask;
  mode: ExamMode;
  draft: string;
  onChangeDraft: (text: string) => void;
  rubricScores: Record<string, number>;
  onChangeRubric: (criterionId: string, score: number) => void;
}

const FRENCH_CHARS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'œ', '«', '»'];

export const WritingStudio: React.FC<WritingStudioProps> = ({
  task,
  mode,
  draft,
  onChangeDraft,
  rubricScores,
  onChangeRubric,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [showRubric, setShowRubric] = useState(false);
  const [showModel, setShowModel] = useState(false);

  const wordCount = countFrenchWords(draft);
  const meetsMin = wordCount >= task.minWords;
  const exceedsMax = task.maxWords !== undefined && wordCount > task.maxWords;

  const insertChar = (ch: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChangeDraft(draft + ch);
      return;
    }
    const start = el.selectionStart ?? draft.length;
    const end = el.selectionEnd ?? draft.length;
    const next = draft.slice(0, start) + ch + draft.slice(end);
    onChangeDraft(next);
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + ch.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const rubricTotal = task.rubric.reduce(
    (acc, c) => acc + (rubricScores[c.id] ?? 0),
    0
  );

  const wordStatusLabel = task.maxWords
    ? meetsMin && !exceedsMax
      ? 'Fourchette officielle respectée'
      : exceedsMax
      ? `Dépassement (${task.maxWords} mots max.)`
      : `Encore ${task.minWords - wordCount} mots`
    : meetsMin
    ? 'Objectif minimum atteint'
    : `Encore ${task.minWords - wordCount} mots minimum`;

  const wordTagClass =
    meetsMin && !exceedsMax
      ? 'tag tag-pass'
      : exceedsMax
      ? 'tag tag-error'
      : 'tag';

  return (
    <div>
      <div className="surface-card" style={{ marginBottom: 16 }}>
        <div className="question-meta-row" style={{ marginBottom: 10 }}>
          <div className="question-meta-left">
            <span className="tag tag-cobalt">{task.taskType}</span>
            <span className="level-chip">{task.level}</span>
            <span className="question-meta-caption tabular">Barème : {task.points} pts</span>
          </div>
          <span className={wordTagClass}>{wordStatusLabel}</span>
        </div>

        <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 600 }}>{task.title}</h2>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
          {task.prompt}
        </p>

        {task.keyTips.length > 0 && (
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid var(--border-hairline)',
              fontSize: 13,
              color: 'var(--ink-secondary)',
            }}
          >
            <strong style={{ color: 'var(--ink-primary)' }}>Points méthodologiques :</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              {task.keyTips.map((tip, i) => (
                <li key={i} style={{ marginBottom: 4 }}>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* French Diacritic Insertion Bar */}
      <div className="accent-toolbar" role="toolbar" aria-label="Caractères spéciaux français">
        {FRENCH_CHARS.map((ch) => (
          <button
            key={ch}
            type="button"
            className="accent-key"
            onClick={() => insertChar(ch)}
            title={`Insérer « ${ch} »`}
          >
            {ch}
          </button>
        ))}
      </div>

      <textarea
        ref={textareaRef}
        className="writing-textarea"
        value={draft}
        onChange={(e) => onChangeDraft(e.target.value)}
        placeholder="Rédigez votre réponse en français ici. Votre brouillon est enregistré automatiquement dans le navigateur..."
        spellCheck={mode === 'study'}
      />

      <div className="word-counter-bar">
        <div>
          <strong className="tabular" style={{ color: 'var(--ink-primary)' }}>
            {wordCount}
          </strong>{' '}
          <span style={{ color: 'var(--ink-secondary)' }}>
            {task.maxWords
              ? `/ ${task.minWords}–${task.maxWords} mots exigés`
              : `/ ${task.minWords} mots minimum`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Enregistré localement</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowRubric((v) => !v)}
          >
            {showRubric ? 'Masquer la grille FEI' : `Grille FEI (${rubricTotal}/${task.points})`}
          </button>
          {mode === 'study' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowModel((v) => !v)}
            >
              {showModel ? 'Masquer le modèle' : 'Corrigé modèle'}
            </button>
          )}
        </div>
      </div>

      {showRubric && (
        <div className="rubric-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>
              Auto-évaluation selon la grille officielle FEI
            </h3>
            <span className="tabular" style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-cobalt)' }}>
              {rubricTotal.toFixed(1).replace('.0', '')} / {task.points} pts
            </span>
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
        </div>
      )}

      {mode === 'study' && showModel && (
        <div className="rubric-panel" style={{ marginTop: 14 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 14.5, fontWeight: 600 }}>
            Exemple de production réussie ({countFrenchWords(task.modelAnswer)} mots)
          </h3>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15.5,
              lineHeight: 1.7,
              whiteSpace: 'pre-line',
              color: 'var(--ink-primary)',
            }}
          >
            {task.modelAnswer}
          </div>
        </div>
      )}
    </div>
  );
};
