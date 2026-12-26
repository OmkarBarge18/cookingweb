import { useEffect, useMemo, useState } from 'react';
import { Activity, Flame, Plus, RotateCcw, Trash2, Wrench } from 'lucide-react';
import type { LibraryRecipe, LoggedMeal } from '../types';
import { DifficultyBadge } from './DifficultyBadge';
import { KitchenTools } from './KitchenTools';
import { NumberStepper } from './NumberStepper';

interface FitnessHubProps {
  loggedMeals: LoggedMeal[];
  onLogMeal: (meal: Omit<LoggedMeal, 'id' | 'time'>) => void;
  onRemoveMeal: (id: string) => void;
  onClearDay: () => void;
  onJumpToLibrary: () => void;
  onStartTimer: (label: string, seconds: number) => void;
}

type FitnessGoal = 'cut' | 'recomp' | 'maintain' | 'bulk';

const GOAL_META: Record<FitnessGoal, { label: string; calMult: number; proteinPerKg: number; desc: string }> = {
  cut: { label: 'Fat Loss', calMult: 26, proteinPerKg: 2.0, desc: 'Moderate deficit, high protein to spare lean mass' },
  recomp: { label: 'Body Recomp', calMult: 30, proteinPerKg: 1.9, desc: 'Maintenance energy with elevated protein' },
  maintain: { label: 'Maintenance', calMult: 32, proteinPerKg: 1.6, desc: 'Balanced daily energy for steady training' },
  bulk: { label: 'Lean Build', calMult: 36, proteinPerKg: 1.8, desc: 'Controlled surplus for strength and recovery' },
};

const QUICK_CUSTOM: Array<{ title: string; calories: number; protein: number; carbs: number; fat: number; fiber: number }> = [
  { title: 'Greek Yogurt + Berries Bowl', calories: 260, protein: 22, carbs: 28, fat: 6, fiber: 4 },
  { title: 'Whey Shake + Banana', calories: 240, protein: 28, carbs: 28, fat: 2, fiber: 3 },
  { title: '3 Boiled Eggs + Toast', calories: 340, protein: 21, carbs: 24, fat: 17, fiber: 3 },
];

export function FitnessHub({
  loggedMeals,
  onLogMeal,
  onRemoveMeal,
  onClearDay,
  onJumpToLibrary,
  onStartTimer,
}: FitnessHubProps) {
  const [subView, setSubView] = useState<'macros' | 'tools'>('macros');
  const [weightKg, setWeightKg] = useState('72');
  const [goal, setGoal] = useState<FitnessGoal>('recomp');
  const [tagFilter, setTagFilter] = useState<'High-Protein' | 'Low-Carb' | 'Light (<400 kcal)' | 'Post-Workout' | 'Plant-Forward'>('High-Protein');
  const [archive, setArchive] = useState<LibraryRecipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/library-recipes.json')
      .then((res) => res.json() as Promise<LibraryRecipe[]>)
      .then((data) => {
        setArchive(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const w = Math.max(35, Math.min(200, Number.parseFloat(weightKg) || 72));
  const gMeta = GOAL_META[goal];
  const targetCalories = Math.round((w * gMeta.calMult) / 10) * 10;
  const targetProtein = Math.round(w * gMeta.proteinPerKg);
  const targetFat = Math.round((targetCalories * 0.27) / 9);
  const targetCarbs = Math.max(50, Math.round((targetCalories - targetProtein * 4 - targetFat * 9) / 4));

  const totals = useMemo(() => {
    return loggedMeals.reduce(
      (acc, m) => ({
        calories: acc.calories + m.calories,
        protein: acc.protein + m.protein,
        carbs: acc.carbs + m.carbs,
        fat: acc.fat + m.fat,
        fiber: acc.fiber + m.fiber,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
  }, [loggedMeals]);

  const goalRecipes = useMemo(() => {
    return archive
      .filter((r) => r.macros && r.macros.tags.includes(tagFilter))
      .slice(0, 9);
  }, [archive, tagFilter]);

  const pct = (val: number, max: number) => Math.min(100, Math.round((val / Math.max(1, max)) * 100));

  return (
    <section className="page-section view-enter">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Fitness, Macros &amp; Kitchen Tools</h2>
            <p className="section-desc">
              Estimate daily nutrition targets, log dishes from All Recipes, and use precision
              converters, dough scalers, temperature charts, and custom timers.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div className="seg-group" role="group" aria-label="Switch fitness section">
              <button
                type="button"
                className={`seg-btn ${subView === 'macros' ? 'active' : ''}`}
                aria-pressed={subView === 'macros'}
                onClick={() => setSubView('macros')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px' }}
              >
                <Activity size={14} aria-hidden="true" />
                Macros &amp; Log
              </button>
              <button
                type="button"
                className={`seg-btn ${subView === 'tools' ? 'active' : ''}`}
                aria-pressed={subView === 'tools'}
                onClick={() => setSubView('tools')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px' }}
              >
                <Wrench size={14} aria-hidden="true" />
                Kitchen Tools
              </button>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onJumpToLibrary}>
              Browse All 6,000 Recipes
            </button>
          </div>
        </div>

        {subView === 'tools' ? (
          <KitchenTools onStartTimer={onStartTimer} />
        ) : (
        <>

        <div className="tools-grid" style={{ marginBottom: 28 }}>
          <div className="panel-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Activity size={18} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              <h3 style={{ fontSize: '1.3rem' }}>Daily Target Calculator</h3>
            </div>

            <div style={{ marginBottom: 14 }}>
              <NumberStepper
                id="body-weight"
                label="Body Weight"
                value={Number.parseFloat(weightKg) || 72}
                min={35}
                max={200}
                step={1}
                unit="kg"
                onChange={(n) => setWeightKg(String(n))}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 14 }}>
              {(Object.keys(GOAL_META) as FitnessGoal[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`ladder-btn ${goal === k ? 'active' : ''}`}
                  style={{ padding: '10px 12px' }}
                  aria-pressed={goal === k}
                  onClick={() => setGoal(k)}
                >
                  <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{GOAL_META[k].label}</span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
                    {GOAL_META[k].proteinPerKg}g/kg protein
                  </span>
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{gMeta.desc}</p>
          </div>

          <div className="panel-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Flame size={18} aria-hidden="true" style={{ color: 'var(--accent)' }} />
                <h3 style={{ fontSize: '1.3rem' }}>Today&rsquo;s Progress</h3>
              </div>
              {loggedMeals.length > 0 && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={onClearDay}>
                  <RotateCcw size={14} aria-hidden="true" />
                  Clear Day
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Calories', val: totals.calories, max: targetCalories, unit: 'kcal', color: 'var(--accent)' },
                { label: 'Protein', val: totals.protein, max: targetProtein, unit: 'g', color: 'var(--sage)' },
                { label: 'Carbs', val: totals.carbs, max: targetCarbs, unit: 'g', color: 'var(--amber)' },
                { label: 'Fat', val: totals.fat, max: targetFat, unit: 'g', color: 'var(--ink)' },
              ].map((row) => (
                <div key={row.label} className="balance-item">
                  <div className="balance-label-row">
                    <span>{row.label}</span>
                    <span className="tabular">
                      <strong>{row.val}</strong> / {row.max} {row.unit} ({pct(row.val, row.max)}%)
                    </span>
                  </div>
                  <div className="balance-track" style={{ height: 9 }}>
                    <div
                      className="balance-fill animated-fill"
                      style={{ width: `${pct(row.val, row.max)}%`, background: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: 8 }}>
                Quick Add Snack / Meal
              </div>
              <div className="chip-wrap">
                {QUICK_CUSTOM.map((q) => (
                  <button
                    key={q.title}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onLogMeal(q)}
                  >
                    <Plus size={13} aria-hidden="true" />
                    {q.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {loggedMeals.length > 0 && (
          <div className="panel-card" style={{ marginBottom: 28 }}>
            <h3 style={{ fontSize: '1.22rem', marginBottom: 12 }}>Logged Meals ({loggedMeals.length})</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dish</th>
                    <th>Time</th>
                    <th>Calories</th>
                    <th>Protein</th>
                    <th>Carbs</th>
                    <th>Fat</th>
                    <th><span className="sr-only">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  {loggedMeals.map((m) => (
                    <tr key={m.id}>
                      <td style={{ fontWeight: 600 }}>{m.title}</td>
                      <td style={{ color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>{m.time}</td>
                      <td className="tabular">{m.calories} kcal</td>
                      <td className="tabular" style={{ color: 'var(--sage)', fontWeight: 600 }}>{m.protein}g</td>
                      <td className="tabular">{m.carbs}g</td>
                      <td className="tabular">{m.fat}g</td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          aria-label={`Remove ${m.title}`}
                          onClick={() => onRemoveMeal(m.id)}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="section-header-row" style={{ marginBottom: 14 }}>
          <h3 style={{ fontSize: '1.45rem' }}>Goal-Matched Recipes</h3>
          <div className="chip-wrap" role="group" aria-label="Filter by fitness tag">
            {(['High-Protein', 'Low-Carb', 'Light (<400 kcal)', 'Post-Workout', 'Plant-Forward'] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={`chip-btn ${tagFilter === t ? 'selected' : ''}`}
                aria-pressed={tagFilter === t}
                onClick={() => setTagFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="panel-card" style={{ padding: 32, textAlign: 'center' }} role="status">
            Loading macro-tagged recipes...
          </div>
        ) : (
          <div className="recipe-grid">
            {goalRecipes.map((r) => (
              <article key={r.id} className="recipe-card card-animate">
                <div className="recipe-card-body">
                  <div className="card-top-meta">
                    <DifficultyBadge level={r.difficulty} />
                    <span className="card-source">{r.cuisine}</span>
                  </div>
                  {r.image && (
                    <img
                      src={r.image}
                      alt={r.title}
                      width={400}
                      height={220}
                      loading="lazy"
                      style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 6 }}
                    />
                  )}
                  <h4 style={{ fontSize: '1.15rem' }}>{r.title}</h4>
                  <p className="card-summary" style={{ fontSize: '0.86rem' }}>{r.summary}</p>
                  {r.macros && (
                    <div
                      className="tabular"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 6,
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: 'var(--surface-alt)',
                        fontSize: '0.78rem',
                        textAlign: 'center',
                      }}
                    >
                      <div><strong>{r.macros.calories}</strong><br />kcal</div>
                      <div><strong style={{ color: 'var(--sage)' }}>{r.macros.protein}g</strong><br />prot</div>
                      <div><strong>{r.macros.carbs}g</strong><br />carb</div>
                      <div><strong>{r.macros.fat}g</strong><br />fat</div>
                    </div>
                  )}
                  <div className="card-footer" style={{ marginTop: 'auto' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Est. per serving</span>
                    {r.macros && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          onLogMeal({
                            title: r.title,
                            calories: r.macros!.calories,
                            protein: r.macros!.protein,
                            carbs: r.macros!.carbs,
                            fat: r.macros!.fat,
                            fiber: r.macros!.fiber,
                          })
                        }
                      >
                        <Plus size={14} aria-hidden="true" />
                        Log Today
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        </>
        )}
      </div>
    </section>
  );
}
