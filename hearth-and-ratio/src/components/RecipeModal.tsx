import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  Maximize2,
  Printer,
  ShoppingCart,
  Timer,
  Utensils,
  X,
} from 'lucide-react';
import { DAYS_OF_WEEK, formatAmount, formatDuration } from '../data/reference';
import type { Recipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface RecipeModalProps {
  recipe: Recipe;
  isSaved: boolean;
  note: string;
  onSaveNote: (recipeId: string, text: string) => void;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onStartTimer: (label: string, seconds: number) => void;
  onAddGroceries: (items: string[], fromRecipe: string) => void;
  onAssignMealDay: (day: string, recipeId: string) => void;
}

type ModalTab = 'method' | 'troubleshoot' | 'science' | 'equipment';

export function RecipeModal({
  recipe,
  isSaved,
  note,
  onSaveNote,
  onToggleSave,
  onClose,
  onStartTimer,
  onAddGroceries,
  onAssignMealDay,
}: RecipeModalProps) {
  const [scale, setScale] = useState(1);
  const [unitMode, setUnitMode] = useState<'us' | 'metric'>('metric');
  const [checkedIngs, setCheckedIngs] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<ModalTab>('method');
  const [cookModeStep, setCookModeStep] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState('Friday');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (cookModeStep !== null) {
          setCookModeStep(null);
        } else {
          onClose();
        }
      } else if (cookModeStep !== null) {
        if (e.key === 'ArrowRight' && cookModeStep < recipe.steps.length - 1) {
          setCookModeStep(cookModeStep + 1);
        } else if (e.key === 'ArrowLeft' && cookModeStep > 0) {
          setCookModeStep(cookModeStep - 1);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, cookModeStep, recipe.steps.length]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 2600);
  };

  const toggleIng = (idx: number) => {
    setCheckedIngs((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const formatIngLine = (i: Recipe['ingredients'][number]) => {
    const qty = unitMode === 'metric' ? formatAmount(i.metricAmount * scale) : formatAmount(i.amount * scale);
    const unit = unitMode === 'metric' ? i.metricUnit : i.unit;
    return `${qty} ${unit} ${i.name}`;
  };

  const sendMissingToGrocery = () => {
    const missing = recipe.ingredients
      .filter((_, idx) => !checkedIngs.includes(idx))
      .map((i) => formatIngLine(i));
    if (missing.length === 0) {
      showToast('All ingredients are checked off.');
      return;
    }
    onAddGroceries(missing, recipe.title);
    showToast(`Added ${missing.length} items to your grocery list.`);
  };

  if (cookModeStep !== null) {
    const step = recipe.steps[cookModeStep];
    const progressPct = ((cookModeStep + 1) / recipe.steps.length) * 100;
    return (
      <div className="cook-mode-overlay" role="dialog" aria-modal="true" aria-label={`Cook mode: ${recipe.title}`}>
        <div className="cook-mode-top">
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{recipe.title}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              Focus Cook Mode &middot; Step {cookModeStep + 1} of {recipe.steps.length}
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCookModeStep(null)}>
            <X size={16} aria-hidden="true" />
            Exit Cook Mode
          </button>
        </div>

        <div className="cook-progress-track">
          <div className="cook-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="cook-mode-main">
          <div className="cook-step-label">
            Step {cookModeStep + 1}: {step.title}
          </div>
          <p className="cook-step-heading">{step.instruction}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            {step.tempHint && (
              <span className="diff-badge diff-intermediate" style={{ fontSize: '0.88rem', padding: '7px 12px' }}>
                Target: {step.tempHint}
              </span>
            )}
            {step.timerSeconds && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onStartTimer(step.timerLabel ?? step.title, step.timerSeconds!);
                  showToast(`Timer started: ${formatDuration(Math.round(step.timerSeconds! / 60))}`);
                }}
              >
                <Timer size={18} aria-hidden="true" />
                Start {formatDuration(Math.round(step.timerSeconds / 60))} Timer
              </button>
            )}
          </div>
          {feedback && (
            <p role="status" style={{ marginTop: 14, color: 'var(--sage)', fontWeight: 600 }}>
              {feedback}
            </p>
          )}
        </div>

        <div className="cook-mode-bottom">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={cookModeStep === 0}
            onClick={() => setCookModeStep((s) => (s !== null ? Math.max(0, s - 1) : 0))}
          >
            <ChevronLeft size={18} aria-hidden="true" />
            Previous Step
          </button>

          <span style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            Use Left / Right arrows or Escape
          </span>

          {cookModeStep < recipe.steps.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setCookModeStep((s) => (s !== null ? Math.min(recipe.steps.length - 1, s + 1) : 0))}
            >
              Next Step
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setCookModeStep(null)}>
              Finish Cooking
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-close-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <DifficultyBadge level={recipe.difficulty} />
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {recipe.cuisine} &middot; {formatDuration(recipe.totalMinutes)}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
              aria-pressed={isSaved}
              onClick={() => onToggleSave(recipe.id)}
            >
              <Bookmark size={15} aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close recipe dialog">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="modal-scroll-body">
          <div className="modal-hero-grid">
          <img
            src={recipe.image}
            alt={recipe.imageAlt}
            width={800}
            height={600}
            className="modal-hero-img"
          />

          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {recipe.cuisine}
            </div>
            <h2 id="recipe-modal-title" className="modal-title">
              {recipe.title}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>{recipe.summary}</p>

            <div className="modal-meta-row tabular">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Clock size={15} aria-hidden="true" />
                Prep {formatDuration(recipe.prepMinutes)}
              </span>
              <span>Cook {formatDuration(recipe.cookMinutes)}</span>
              <span>Total {formatDuration(recipe.totalMinutes)}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Utensils size={15} aria-hidden="true" />
                {Math.round(recipe.servings * scale * 10) / 10} servings
              </span>
            </div>

            {recipe.targetTemp && (
              <div style={{ fontSize: '0.85rem', marginBottom: 10 }}>
                <strong>Target Heat:</strong> {recipe.targetTemp}
              </div>
            )}

            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)' }}>
              Salt / Fat / Acid / Heat Profile
            </div>
            <div className="balance-grid">
              {(['salt', 'fat', 'acid', 'heat'] as const).map((el) => (
                <div key={el} className="balance-item">
                  <div className="balance-label-row">
                    <span style={{ textTransform: 'capitalize' }}>{el}</span>
                    <span className="tabular">{recipe.balance[el]}%</span>
                  </div>
                  <div className="balance-track">
                    <div
                      className="balance-fill"
                      style={{
                        width: `${recipe.balance[el]}%`,
                        background:
                          el === 'acid' ? 'var(--amber)' : el === 'salt' ? 'var(--sage)' : 'var(--accent)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18, alignItems: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => setCookModeStep(0)}>
                <Maximize2 size={16} aria-hidden="true" />
                Enter Cook Mode
              </button>

              <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <label htmlFor="meal-day-select" className="sr-only">
                  Select day for meal plan
                </label>
                <select
                  id="meal-day-select"
                  className="select"
                  style={{ width: 'auto', minHeight: 44 }}
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    onAssignMealDay(selectedDay, recipe.id);
                    showToast(`Planned for ${selectedDay}.`);
                  }}
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  Plan
                </button>
              </div>
            </div>

            {feedback && (
              <p role="status" style={{ marginTop: 10, fontSize: '0.88rem', fontWeight: 600, color: 'var(--sage)' }}>
                {feedback}
              </p>
            )}
          </div>
        </div>

        <div className="modal-body-grid">
          <aside className="ing-panel" aria-label="Ingredients checklist">
            <h3 style={{ fontSize: '1.2rem' }}>Ingredients</h3>

            <div className="scale-controls">
              <div className="seg-group" role="group" aria-label="Scale servings">
                {[0.5, 1, 2, 3].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`seg-btn tabular ${scale === s ? 'active' : ''}`}
                    aria-pressed={scale === s}
                    onClick={() => setScale(s)}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              <div className="seg-group" role="group" aria-label="Unit system">
                <button
                  type="button"
                  className={`seg-btn ${unitMode === 'metric' ? 'active' : ''}`}
                  aria-pressed={unitMode === 'metric'}
                  onClick={() => setUnitMode('metric')}
                >
                  g / ml
                </button>
                <button
                  type="button"
                  className={`seg-btn ${unitMode === 'us' ? 'active' : ''}`}
                  aria-pressed={unitMode === 'us'}
                  onClick={() => setUnitMode('us')}
                >
                  US
                </button>
              </div>
            </div>

            <ul className="ing-list">
              {recipe.ingredients.map((ing, idx) => {
                const isChecked = checkedIngs.includes(idx);
                return (
                  <li key={`${ing.name}-${idx}`} className={`ing-item ${isChecked ? 'checked' : ''}`}>
                    <label>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleIng(idx)}
                      />
                      <span>
                        <strong className="tabular">
                          {unitMode === 'metric'
                            ? `${formatAmount(ing.metricAmount * scale)} ${ing.metricUnit}`
                            : `${formatAmount(ing.amount * scale)} ${ing.unit}`}
                        </strong>{' '}
                        {ing.name}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={sendMissingToGrocery}
            >
              <ShoppingCart size={16} aria-hidden="true" />
              Add Unchecked to List
            </button>
          </aside>

          <div>
            <div className="tabs-bar" role="tablist" aria-label="Recipe detail sections">
              {(
                [
                  { id: 'method', label: `Method (${recipe.steps.length})` },
                  { id: 'troubleshoot', label: `Troubleshooting (${recipe.troubleshooting.length})` },
                  { id: 'science', label: 'Science & Pairing' },
                  { id: 'equipment', label: 'Equipment & Notes' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'method' && (
              <div role="tabpanel">
                {recipe.steps.map((step, idx) => (
                  <div key={step.title} className="step-card">
                    <div className="step-header">
                      <span className="step-num">
                        {idx + 1}. {step.title}
                      </span>
                      {step.timerSeconds && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm tabular"
                          onClick={() => onStartTimer(step.timerLabel ?? step.title, step.timerSeconds!)}
                        >
                          <Timer size={14} aria-hidden="true" />
                          {formatDuration(Math.round(step.timerSeconds / 60))}
                        </button>
                      )}
                    </div>
                    <p className="step-text">{step.instruction}</p>
                    {step.tempHint && (
                      <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                        Heat cue: {step.tempHint}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'troubleshoot' && (
              <div role="tabpanel">
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginBottom: 16 }}>
                  Common mistakes and practical kitchen fixes to keep every batch on track.
                </p>
                {recipe.troubleshooting.map((item) => (
                  <div key={item.issue} className="trouble-card">
                    <div className="trouble-q" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <AlertTriangle size={15} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      {item.issue}
                    </div>
                    <p className="trouble-a">{item.fix}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'science' && (
              <div role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="panel-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8 }}>
                    <FlaskConical size={16} aria-hidden="true" style={{ color: 'var(--accent)' }} />
                    Why This Technique Works
                  </div>
                  <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.6 }}>{recipe.scienceNote}</p>
                </div>
                <div className="panel-card">
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Table Pairing</div>
                  <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.6 }}>{recipe.pairingSuggestion}</p>
                </div>
                <div className="panel-card">
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Dietary &amp; Tags</div>
                  <div className="chip-wrap">
                    {[...recipe.dietary, ...recipe.tags].map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '5px 10px',
                          borderRadius: 4,
                          background: 'var(--surface-alt)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'equipment' && (
              <div role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="panel-card">
                  <h4 style={{ fontSize: '1.1rem', marginBottom: 10 }}>Recommended Equipment</h4>
                  <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>
                    {recipe.equipment.map((eq) => (
                      <li key={eq}>{eq}</li>
                    ))}
                  </ul>
                </div>

                <div className="panel-card">
                  <label htmlFor="cook-notes-area" style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>
                    Your Personal Cook Notes (saved locally)
                  </label>
                  <textarea
                    id="cook-notes-area"
                    rows={4}
                    className="input"
                    placeholder="Record oven tweaks, hydration adjustments, or salt preferences for next time..."
                    value={note}
                    onChange={(e) => onSaveNote(recipe.id, e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
