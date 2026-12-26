import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Maximize2,
  RotateCcw,
  Search,
  ShoppingCart,
  Shuffle,
  SlidersHorizontal,
  Star,
  Timer,
  Utensils,
  X,
} from 'lucide-react';
import { formatDuration } from '../data/reference';
import type { Difficulty, LibraryRecipe, LoggedMeal } from '../types';
import { DifficultyBadge } from './DifficultyBadge';
import { NumberStepper } from './NumberStepper';

interface LibraryExplorerProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onStartTimer: (label: string, seconds: number) => void;
  onAddGroceries: (items: string[], fromRecipe: string) => void;
  onLogMeal: (meal: Omit<LoggedMeal, 'id' | 'time'>) => void;
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
}

const PAGE_SIZE = 24;
const MEAL_TYPES = ['All', 'Dinner & Main', 'Breakfast', 'Lunch & Light', 'Sides & Salads', 'Sauces & Basics', 'Dessert & Baking'];
const DIFF_RANK: Record<Difficulty, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Master: 4 };

function extractStepMinutes(text: string): number | null {
  const m = text.match(/\b(\d{1,3})\s*(?:minutes?|mins?)\b/i);
  if (!m) return null;
  const val = Number.parseInt(m[1], 10);
  return val >= 1 && val <= 180 ? val : null;
}

export function LibraryExplorer({
  savedIds,
  onToggleSave,
  onStartTimer,
  onAddGroceries,
  onLogMeal,
  notes,
  onSaveNote,
}: LibraryExplorerProps) {
  const [recipes, setRecipes] = useState<LibraryRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [mealFilter, setMealFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState<'All' | Difficulty>('All');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');
  const [fitnessFilter, setFitnessFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'quickest' | 'protein' | 'calories' | 'easiest' | 'hardest' | 'az'>('default');
  const [vegOnly, setVegOnly] = useState(false);
  const [dfOnly, setDfOnly] = useState(false);
  const [gfOnly, setGfOnly] = useState(false);
  const [tipsOnly, setTipsOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('hr_recent_recipes');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [active, setActive] = useState<LibraryRecipe | null>(null);
  const [checkedIngs, setCheckedIngs] = useState<number[]>([]);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'method' | 'troubleshoot' | 'notes'>('method');
  const [cookStep, setCookStep] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [scale, setScale] = useState(1);

  const [ratings, setRatings] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem('hr_ratings');
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [madeCounts, setMadeCounts] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem('hr_made_counts');
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('hr_ratings', JSON.stringify(ratings));
    } catch {
      // ignore storage errors
    }
  }, [ratings]);

  useEffect(() => {
    try {
      window.localStorage.setItem('hr_made_counts', JSON.stringify(madeCounts));
    } catch {
      // ignore storage errors
    }
  }, [madeCounts]);

  const loadData = () => {
    setLoading(true);
    setError('');
    fetch('/data/library-recipes.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<LibraryRecipe[]>;
      })
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(`Could not load recipes (${err instanceof Error ? err.message : 'network error'}).`);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('hr_recent_recipes', JSON.stringify(recentIds));
    } catch {
      // ignore storage errors
    }
  }, [recentIds]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (cookStep !== null) setCookStep(null);
        else setActive(null);
      } else if (cookStep !== null) {
        if (e.key === 'ArrowRight' && cookStep < active.steps.length - 1) setCookStep(cookStep + 1);
        if (e.key === 'ArrowLeft' && cookStep > 0) setCookStep(cookStep - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, cookStep]);

  const cuisines = useMemo(
    () => ['All', ...Array.from(new Set(recipes.map((r) => r.cuisine))).sort()],
    [recipes]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = recipes.filter((r) => {
      if (mealFilter !== 'All' && r.mealType !== mealFilter) return false;
      if (diffFilter !== 'All' && r.difficulty !== diffFilter) return false;
      if (cuisineFilter !== 'All' && r.cuisine !== cuisineFilter) return false;
      if (timeFilter === 'under30' && r.totalMinutes > 30) return false;
      if (timeFilter === '30to60' && (r.totalMinutes <= 30 || r.totalMinutes > 60)) return false;
      if (timeFilter === '1to3h' && (r.totalMinutes <= 60 || r.totalMinutes > 180)) return false;
      if (timeFilter === 'project' && r.totalMinutes <= 180) return false;
      if (fitnessFilter !== 'All' && (!r.macros || !r.macros.tags.includes(fitnessFilter))) return false;
      if (vegOnly && !r.isVegetarian) return false;
      if (dfOnly && !r.isDairyFree) return false;
      if (gfOnly && !r.isGlutenFree) return false;
      if (tipsOnly && r.troubleshooting.length === 0) return false;
      if (savedOnly && !savedIds.includes(r.id)) return false;
      if (q) {
        const hit =
          r.title.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          (r.mealType ?? '').toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'quickest') return [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    if (sortBy === 'protein') return [...list].sort((a, b) => (b.macros?.protein ?? 0) - (a.macros?.protein ?? 0));
    if (sortBy === 'calories') return [...list].sort((a, b) => (a.macros?.calories ?? 999) - (b.macros?.calories ?? 999));
    if (sortBy === 'easiest') return [...list].sort((a, b) => DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty]);
    if (sortBy === 'hardest') return [...list].sort((a, b) => DIFF_RANK[b.difficulty] - DIFF_RANK[a.difficulty]);
    if (sortBy === 'az') return [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [recipes, mealFilter, diffFilter, cuisineFilter, timeFilter, fitnessFilter, vegOnly, dfOnly, gfOnly, tipsOnly, savedOnly, savedIds, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const recentRecipes = useMemo(
    () => recentIds.map((id) => recipes.find((r) => r.id === id)).filter((x): x is LibraryRecipe => Boolean(x)).slice(0, 4),
    [recentIds, recipes]
  );

  const openRecipe = (r: LibraryRecipe) => {
    setActive(r);
    setCheckedIngs([]);
    setDoneSteps([]);
    setActiveTab('method');
    setCookStep(null);
    setScale(1);
    setFeedback('');
    setRecentIds((prev) => [r.id, ...prev.filter((id) => id !== r.id)].slice(0, 6));
  };

  const pickSurprise = () => {
    const pool = filtered.length > 0 ? filtered : recipes;
    if (pool.length === 0) return;
    const choice = pool[Math.floor(Math.random() * pool.length)];
    openRecipe(choice);
  };

  const hasFilters =
    mealFilter !== 'All' ||
    diffFilter !== 'All' ||
    cuisineFilter !== 'All' ||
    timeFilter !== 'All' ||
    fitnessFilter !== 'All' ||
    sortBy !== 'default' ||
    vegOnly ||
    dfOnly ||
    gfOnly ||
    tipsOnly ||
    savedOnly ||
    query.trim() !== '';

  const resetFilters = () => {
    setMealFilter('All');
    setDiffFilter('All');
    setCuisineFilter('All');
    setTimeFilter('All');
    setFitnessFilter('All');
    setSortBy('default');
    setVegOnly(false);
    setDfOnly(false);
    setGfOnly(false);
    setTipsOnly(false);
    setSavedOnly(false);
    setQuery('');
    setPage(1);
  };

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 2600);
  };

  return (
    <>
      <section className="page-section view-enter">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>All Recipes</h2>
            <p className="section-desc">
              Explore every dish by meal type, skill difficulty, prep time, cuisine, dietary preference,
              and nutrition macros.
            </p>
          </div>
          {!loading && !error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--accent)' }} className="tabular">
                {filtered.length} of {recipes.length} recipes
              </span>
              <button type="button" className="btn btn-primary btn-sm" onClick={pickSurprise}>
                <Shuffle size={15} aria-hidden="true" />
                Surprise Me
              </button>
            </div>
          )}
        </div>

        {loading && (
          <div className="panel-card" style={{ padding: 48, textAlign: 'center' }} role="status">
            <Utensils size={28} aria-hidden="true" style={{ color: 'var(--accent)', marginBottom: 10 }} />
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Loading recipes...</h3>
            <p style={{ color: 'var(--ink-secondary)' }}>Preparing ingredients, nutrition estimates, and photos.</p>
          </div>
        )}

        {error && !loading && (
          <div className="empty-state" role="alert">
            <h3>Recipes could not load</h3>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={loadData}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {recentRecipes.length > 0 && !hasFilters && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Recently Viewed
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  {recentRecipes.map((rr) => (
                    <button
                      key={rr.id}
                      type="button"
                      className="recent-card-btn"
                      onClick={() => openRecipe(rr)}
                    >
                      <img src={rr.image ?? '/images/focaccia.jpg'} alt="" width={54} height={54} style={{ width: 54, height: 54, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                      <div style={{ minWidth: 0, textAlign: 'left' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {rr.title}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {rr.difficulty} &middot; {formatDuration(rr.totalMinutes)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="chip-wrap" style={{ marginBottom: 14, alignItems: 'center' }} role="group" aria-label="Quick mood shortcuts">
              <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)' }}>
                Quick pick:
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setTimeFilter('under30'); setSortBy('quickest'); }}>
                Under 30 min
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setFitnessFilter('High-Protein'); setSortBy('protein'); }}>
                High-Protein
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setFitnessFilter('Light (<400 kcal)'); setSortBy('calories'); }}>
                Fresh &amp; Light
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setVegOnly(true); }}>
                Meat-Free
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { resetFilters(); setDiffFilter('Beginner'); }}>
                Easy Beginner
              </button>
            </div>

            <div className="chip-wrap" style={{ marginBottom: 16 }} role="group" aria-label="Filter by meal type">
              {MEAL_TYPES.map((mt) => {
                const count = mt === 'All' ? recipes.length : recipes.filter((r) => r.mealType === mt).length;
                return (
                  <button
                    key={mt}
                    type="button"
                    className={`chip-btn ${mealFilter === mt ? 'selected' : ''}`}
                    aria-pressed={mealFilter === mt}
                    onClick={() => {
                      setMealFilter(mt);
                      setPage(1);
                    }}
                  >
                    <span>{mt}</span>
                    <span className="tabular" style={{ fontSize: '0.75rem', opacity: 0.8 }}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="filter-toolbar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 14 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <div className="search-field">
                  <Search size={17} aria-hidden="true" />
                  <label htmlFor="all-recipes-search" className="sr-only">
                    Search recipes
                  </label>
                  <input
                    id="all-recipes-search"
                    type="text"
                    className="input"
                    placeholder="Search title, cuisine, or ingredient (e.g. tofu, garlic, salmon)..."
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                  />
                </div>

                <div className="filter-group">
                  <label htmlFor="all-diff" className="filter-label">Level</label>
                  <select id="all-diff" className="select" value={diffFilter} onChange={(e) => { setDiffFilter(e.target.value as 'All' | Difficulty); setPage(1); }}>
                    <option value="All">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Master">Master</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="all-cuisine" className="filter-label">Cuisine</label>
                  <select id="all-cuisine" className="select" value={cuisineFilter} onChange={(e) => { setCuisineFilter(e.target.value); setPage(1); }}>
                    {cuisines.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="all-time" className="filter-label">Time</label>
                  <select id="all-time" className="select" value={timeFilter} onChange={(e) => { setTimeFilter(e.target.value); setPage(1); }}>
                    <option value="All">Any Time</option>
                    <option value="under30">Under 30 min</option>
                    <option value="30to60">30 to 60 min</option>
                    <option value="1to3h">1 to 3 hours</option>
                    <option value="project">Project / Ferment</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="all-fitness" className="filter-label">Goal</label>
                  <select id="all-fitness" className="select" value={fitnessFilter} onChange={(e) => { setFitnessFilter(e.target.value); setPage(1); }}>
                    <option value="All">All Macros</option>
                    <option value="High-Protein">High-Protein</option>
                    <option value="Low-Carb">Low-Carb</option>
                    <option value="Light (<400 kcal)">Light (&lt;400 kcal)</option>
                    <option value="Post-Workout">Post-Workout</option>
                    <option value="High-Fiber">High-Fiber</option>
                    <option value="Plant-Forward">Plant-Forward</option>
                  </select>
                </div>

                <div className="filter-group">
                  <SlidersHorizontal size={15} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
                  <label htmlFor="all-sort" className="sr-only">Sort recipes</label>
                  <select id="all-sort" className="select" value={sortBy} onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setPage(1); }}>
                    <option value="default">Sort: Featured</option>
                    <option value="quickest">Quickest First</option>
                    <option value="protein">Highest Protein</option>
                    <option value="calories">Lowest Calories</option>
                    <option value="easiest">Easiest First</option>
                    <option value="hardest">Hardest First</option>
                    <option value="az">Name A-Z</option>
                  </select>
                </div>
              </div>

              <div className="chip-wrap" style={{ alignItems: 'center' }}>
                <button type="button" className={`btn btn-sm ${vegOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={vegOnly} onClick={() => { setVegOnly((p) => !p); setPage(1); }}>
                  Vegetarian
                </button>
                <button type="button" className={`btn btn-sm ${dfOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={dfOnly} onClick={() => { setDfOnly((p) => !p); setPage(1); }}>
                  Dairy-Free
                </button>
                <button type="button" className={`btn btn-sm ${gfOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={gfOnly} onClick={() => { setGfOnly((p) => !p); setPage(1); }}>
                  Gluten-Free
                </button>
                <button type="button" className={`btn btn-sm ${tipsOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={tipsOnly} onClick={() => { setTipsOnly((p) => !p); setPage(1); }}>
                  Troubleshooting Tips
                </button>
                <button type="button" className={`btn btn-sm ${savedOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={savedOnly} onClick={() => { setSavedOnly((p) => !p); setPage(1); }}>
                  <Bookmark size={14} aria-hidden="true" />
                  Saved Only
                </button>
                {hasFilters && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
                    <RotateCcw size={14} aria-hidden="true" />
                    Reset All Filters
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <h3>No matching recipes</h3>
                <p>Try loosening one filter or clearing your search query.</p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>
                  Show All Recipes
                </button>
              </div>
            ) : (
              <>
                <div className="recipe-grid">
                  {pageItems.map((r, i) => {
                    const isSaved = savedIds.includes(r.id);
                    return (
                      <article
                        key={r.id}
                        className="recipe-card card-tilt"
                        style={{ animationDelay: `${Math.min(i, 11) * 28}ms` }}
                      >
                        <div className="recipe-card-img-wrap">
                          <img
                            src={r.image ?? '/images/focaccia.jpg'}
                            alt={r.title}
                            width={800}
                            height={600}
                            loading={i < 6 ? 'eager' : 'lazy'}
                          />
                          <button
                            type="button"
                            className={`save-card-btn ${isSaved ? 'saved' : ''}`}
                            aria-pressed={isSaved}
                            aria-label={isSaved ? `Unsave ${r.title}` : `Save ${r.title}`}
                            onClick={() => onToggleSave(r.id)}
                          >
                            <Bookmark size={16} aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                        </div>

                        <div className="recipe-card-body">
                          <div className="card-top-meta">
                            <DifficultyBadge level={r.difficulty} />
                            <span className="card-source">{r.cuisine}</span>
                          </div>

                          <h3>
                            <button type="button" className="card-title-btn" onClick={() => openRecipe(r)}>
                              {r.title}
                            </button>
                          </h3>

                          <p className="card-summary">{r.summary}</p>

                          {r.macros && (
                            <div
                              className="tabular"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                                fontSize: '0.78rem',
                                color: 'var(--ink-secondary)',
                                padding: '6px 10px',
                                background: 'var(--surface-alt)',
                                borderRadius: 6,
                              }}
                            >
                              <span><strong>{r.macros.calories}</strong> kcal</span>
                              <span style={{ color: 'var(--sage)', fontWeight: 700 }}>{r.macros.protein}g P</span>
                              <span>{r.macros.carbs}g C</span>
                              <span>{r.macros.fat}g F</span>
                            </div>
                          )}

                          <div className="card-footer">
                            <span className="card-stat-item tabular">
                              <Clock size={14} aria-hidden="true" />
                              {formatDuration(r.totalMinutes)}
                            </span>
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => openRecipe(r)}>
                              Cook
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 32 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={page === 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                      Previous
                    </button>
                    <span className="tabular" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      Page {page} of {totalPages}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={page === totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                    >
                      Next
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
      </section>

      {active && cookStep !== null && (
        <div className="cook-mode-overlay" role="dialog" aria-modal="true" aria-label={`Cook mode: ${active.title}`}>
          <div className="cook-mode-top">
            <div>
              <div style={{ fontWeight: 700 }}>{active.title}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                Step {cookStep + 1} of {active.steps.length}
              </div>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCookStep(null)}>
              <X size={16} aria-hidden="true" />
              Exit Cook Mode
            </button>
          </div>
          <div className="cook-progress-track">
            <div className="cook-progress-fill" style={{ width: `${((cookStep + 1) / active.steps.length) * 100}%` }} />
          </div>
          <div className="cook-mode-main">
            <div className="cook-step-label">Step {cookStep + 1}</div>
            <p className="cook-step-heading">{active.steps[cookStep]}</p>
            {extractStepMinutes(active.steps[cookStep]) && (
              <div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const mins = extractStepMinutes(active.steps[cookStep])!;
                    onStartTimer(`${active.title} (step ${cookStep + 1})`, mins * 60);
                  }}
                >
                  <Timer size={17} aria-hidden="true" />
                  Start {extractStepMinutes(active.steps[cookStep])}m Timer
                </button>
              </div>
            )}
          </div>
          <div className="cook-mode-bottom">
            <button type="button" className="btn btn-secondary" disabled={cookStep === 0} onClick={() => setCookStep((s) => (s !== null ? Math.max(0, s - 1) : 0))}>
              <ChevronLeft size={17} aria-hidden="true" />
              Previous
            </button>
            <button type="button" className="btn btn-primary" onClick={() => (cookStep < active.steps.length - 1 ? setCookStep(cookStep + 1) : setCookStep(null))}>
              {cookStep < active.steps.length - 1 ? 'Next Step' : 'Finish'}
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {active && cookStep === null && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-close-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <DifficultyBadge level={active.difficulty} />
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {active.cuisine} &middot; {active.mealType}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className={`btn btn-sm ${savedIds.includes(active.id) ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onToggleSave(active.id)}>
                  <Bookmark size={14} aria-hidden="true" fill={savedIds.includes(active.id) ? 'currentColor' : 'none'} />
                  {savedIds.includes(active.id) ? 'Saved' : 'Save'}
                </button>
                <button type="button" className="icon-btn" onClick={() => setActive(null)} aria-label="Close recipe">
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="modal-scroll-body">
              <div style={{ padding: 24, borderBottom: '1px solid var(--border)', background: 'var(--surface-elevated)' }}>
              <img
                src={active.image ?? '/images/focaccia.jpg'}
                alt={active.title}
                width={800}
                height={500}
                style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: 18 }}
              />
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {active.cuisine} &middot; {active.yieldText}
              </div>
              <h2 id="recipe-detail-title" className="modal-title">{active.title}</h2>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: 16 }}>{active.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                <button type="button" className="btn btn-primary" onClick={() => setCookStep(0)}>
                  <Maximize2 size={16} aria-hidden="true" />
                  Enter Cook Mode
                </button>
                {active.macros && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      const scaledCal = Math.round(active.macros!.calories * scale);
                      const scaledP = Math.round(active.macros!.protein * scale);
                      onLogMeal({
                        title: scale === 1 ? active.title : `${active.title} (${scale}x)`,
                        calories: scaledCal,
                        protein: scaledP,
                        carbs: Math.round(active.macros!.carbs * scale),
                        fat: Math.round(active.macros!.fat * scale),
                        fiber: Math.round(active.macros!.fiber * scale),
                      });
                      showToast(`Logged ${scaledCal} kcal (${scaledP}g protein) to Today.`);
                    }}
                  >
                    <Activity size={16} aria-hidden="true" />
                    Log Today ({Math.round(active.macros.calories * scale)} kcal &middot; {Math.round(active.macros.protein * scale)}g P)
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    const next = (madeCounts[active.id] ?? 0) + 1;
                    setMadeCounts((prev) => ({ ...prev, [active.id]: next }));
                    showToast(`Marked as made (${next}x). Nice work!`);
                  }}
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Made It{madeCounts[active.id] ? ` (${madeCounts[active.id]})` : ''}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(active.ingredients.join('\n'));
                      showToast('Copied ingredients to clipboard.');
                    } catch {
                      showToast('Clipboard unavailable.');
                    }
                  }}
                >
                  <Copy size={14} aria-hidden="true" />
                  Copy Ingredients
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
                <div style={{ width: 175 }}>
                  <NumberStepper
                    id="recipe-scale-stepper"
                    label="Scale"
                    value={scale}
                    min={0.5}
                    max={6}
                    step={0.5}
                    unit="x"
                    onChange={(n) => setScale(n)}
                  />
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }} role="group" aria-label="Rate this recipe">
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)', marginRight: 4 }}>Rate:</span>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = (ratings[active.id] ?? 0) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} star${star === 1 ? '' : 's'}`}
                        aria-pressed={ratings[active.id] === star}
                        onClick={() => setRatings((prev) => ({ ...prev, [active.id]: star }))}
                        style={{ background: 'none', border: 'none', padding: 4, color: filled ? 'var(--amber)' : 'var(--border-strong)' }}
                      >
                        <Star size={18} aria-hidden="true" fill={filled ? 'currentColor' : 'none'} />
                      </button>
                    );
                  })}
                </div>
              </div>
              {feedback && (
                <p role="status" style={{ marginTop: 10, fontWeight: 600, color: 'var(--sage)' }}>
                  {feedback}
                </p>
              )}
            </div>

            <div className="modal-body-grid">
              <aside className="ing-panel">
                <h3 style={{ fontSize: '1.18rem', marginBottom: 12 }}>Ingredients ({active.ingredients.length})</h3>
                <ul className="ing-list">
                  {active.ingredients.map((line, idx) => {
                    const checked = checkedIngs.includes(idx);
                    return (
                      <li key={`${line}-${idx}`} className={`ing-item ${checked ? 'checked' : ''}`}>
                        <label>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => setCheckedIngs((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]))}
                          />
                          <span>{line}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    const missing = active.ingredients.filter((_, idx) => !checkedIngs.includes(idx));
                    if (missing.length === 0) {
                      showToast('All ingredients checked off.');
                      return;
                    }
                    onAddGroceries(missing, active.title);
                    showToast(`Added ${missing.length} items to Grocery List.`);
                  }}
                >
                  <ShoppingCart size={16} aria-hidden="true" />
                  Add Unchecked to List
                </button>
              </aside>

              <div>
                <div className="tabs-bar" role="tablist">
                  <button type="button" role="tab" aria-selected={activeTab === 'method'} className={`tab-btn ${activeTab === 'method' ? 'active' : ''}`} onClick={() => setActiveTab('method')}>
                    Method ({active.steps.length})
                  </button>
                  {active.troubleshooting.length > 0 && (
                    <button type="button" role="tab" aria-selected={activeTab === 'troubleshoot'} className={`tab-btn ${activeTab === 'troubleshoot' ? 'active' : ''}`} onClick={() => setActiveTab('troubleshoot')}>
                      Tips &amp; Fixes ({active.troubleshooting.length})
                    </button>
                  )}
                  <button type="button" role="tab" aria-selected={activeTab === 'notes'} className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveTab('notes')}>
                    Notes
                  </button>
                </div>

                {activeTab === 'method' && (
                  <div>
                    {active.steps.map((step, idx) => {
                      const mins = extractStepMinutes(step);
                      const isDone = doneSteps.includes(idx);
                      return (
                        <div key={idx} className="step-card" style={{ opacity: isDone ? 0.65 : 1 }}>
                          <div className="step-header">
                            <button
                              type="button"
                              onClick={() => setDoneSteps((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]))}
                              style={{ background: 'none', border: 'none', padding: 0, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                              aria-pressed={isDone}
                            >
                              <CheckCircle2 size={18} aria-hidden="true" style={{ color: isDone ? 'var(--sage)' : 'var(--border-strong)' }} />
                              <span className="step-num" style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
                                Step {idx + 1}
                              </span>
                            </button>
                            {mins && (
                              <button type="button" className="btn btn-secondary btn-sm tabular" onClick={() => onStartTimer(`${active.title} (step ${idx + 1})`, mins * 60)}>
                                <Timer size={14} aria-hidden="true" />
                                {mins}m
                              </button>
                            )}
                          </div>
                          <p className="step-text">{step}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'troubleshoot' && (
                  <div>
                    {active.troubleshooting.map((item) => (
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

                {activeTab === 'notes' && (
                  <div className="panel-card">
                    <label htmlFor="all-cook-notes" style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>
                      Personal Cook Notes (saved locally)
                    </label>
                    <textarea
                      id="all-cook-notes"
                      rows={5}
                      className="input"
                      placeholder="Write adjustments, substitutions, or timing notes..."
                      value={notes[active.id] ?? ''}
                      onChange={(e) => onSaveNote(active.id, e.target.value)}
                    />
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
