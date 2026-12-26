import { useMemo, useState } from 'react';
import { Bookmark, Clock, RotateCcw, Search, SlidersHorizontal, Utensils } from 'lucide-react';
import { formatDuration } from '../data/reference';
import type { Difficulty, Recipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface RecipeExplorerProps {
  recipes: Recipe[];
  savedIds: string[];
  showSavedOnly: boolean;
  onClearSavedOnly: () => void;
  onToggleSave: (id: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onJumpToPantry: () => void;
  onJumpToLibrary: () => void;
}

const LADDER: Array<{ key: 'All' | Difficulty; label: string; desc: string }> = [
  { key: 'All', label: 'All Levels', desc: 'Complete featured index' },
  { key: 'Beginner', label: 'Beginner', desc: 'Few steps, core habits' },
  { key: 'Intermediate', label: 'Intermediate', desc: 'Emulsions & yeast doughs' },
  { key: 'Advanced', label: 'Advanced', desc: 'Cold ferments & shaping' },
  { key: 'Master', label: 'Master', desc: 'Live fire & laminated pastry' },
];

export function RecipeExplorer({
  recipes,
  savedIds,
  showSavedOnly,
  onClearSavedOnly,
  onToggleSave,
  onSelectRecipe,
  onJumpToPantry,
  onJumpToLibrary,
}: RecipeExplorerProps) {
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [cuisine, setCuisine] = useState('All');
  const [dietary, setDietary] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'quickest' | 'easiest' | 'hardest'>('featured');
  const [query, setQuery] = useState('');

  const cuisines = useMemo(() => ['All', ...Array.from(new Set(recipes.map((r) => r.cuisine))).sort()], [recipes]);
  const dietOptions = useMemo(() => ['All', ...Array.from(new Set(recipes.flatMap((r) => r.dietary))).sort()], [recipes]);

  const diffRank: Record<Difficulty, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Master: 4 };

  const heroRecipe = recipes.find((r) => r.id === 'rosemary-focaccia') ?? recipes[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = recipes.filter((r) => {
      if (showSavedOnly && !savedIds.includes(r.id)) return false;
      if (difficulty !== 'All' && r.difficulty !== difficulty) return false;
      if (cuisine !== 'All' && r.cuisine !== cuisine) return false;
      if (dietary !== 'All' && !r.dietary.includes(dietary)) return false;
      if (q) {
        const hit =
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.sourceBook.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q)) ||
          r.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'quickest') return [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    if (sortBy === 'easiest') return [...list].sort((a, b) => diffRank[a.difficulty] - diffRank[b.difficulty]);
    if (sortBy === 'hardest') return [...list].sort((a, b) => diffRank[b.difficulty] - diffRank[a.difficulty]);
    return list;
  }, [recipes, savedIds, showSavedOnly, difficulty, cuisine, dietary, query, sortBy]);

  const hasFilters =
    difficulty !== 'All' || cuisine !== 'All' || dietary !== 'All' || query.trim() !== '' || showSavedOnly;

  const resetAll = () => {
    setDifficulty('All');
    setCuisine('All');
    setDietary('All');
    setSortBy('featured');
    setQuery('');
    onClearSavedOnly();
  };

  return (
    <>
      {!showSavedOnly && (
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Cook by difficulty, heat, and honest ratios.</h1>
              <p className="hero-lead">
                A practical kitchen index drawn from classic culinary references. Scale ingredients live,
                switch between US and metric weights, launch step timers, and diagnose mistakes before they
                ruin dinner.
              </p>
              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={onJumpToLibrary}>
                  Explore All 6,000 Recipes
                </button>
                <a href="#recipe-index" className="btn btn-secondary">
                  Browse Featured
                </a>
                <button type="button" className="btn btn-ghost" onClick={onJumpToPantry}>
                  Match My Pantry
                </button>
              </div>
              <div className="hero-meta-strip">
                <div>
                  <div className="hero-meta-label">Skill Ladder</div>
                  <div className="hero-meta-val">Beginner to Master</div>
                </div>
                <div>
                  <div className="hero-meta-label">Global Collection</div>
                  <div className="hero-meta-val">6,000 Dishes, Sauces &amp; Sides</div>
                </div>
                <div>
                  <div className="hero-meta-label">Humane Studio</div>
                  <div className="hero-meta-val">4 Themes, Macros &amp; Timers</div>
                </div>
              </div>
            </div>

            <div className="hero-media-card">
              <img
                src={heroRecipe.image}
                alt={heroRecipe.imageAlt}
                width={1200}
                height={900}
                fetchPriority="high"
              />
              <div className="hero-caption">
                <div>
                  <div className="hero-caption-title">{heroRecipe.title}</div>
                  <div className="hero-caption-sub">
                    {heroRecipe.cuisine} &middot; {heroRecipe.difficulty} &middot; 80% hydration
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelectRecipe(heroRecipe)}
                >
                  Open Recipe
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="recipe-index" className="explorer-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2>{showSavedOnly ? 'Saved Recipes' : 'Recipe Index by Difficulty'}</h2>
              <p className="section-desc">
                {showSavedOnly
                  ? `Showing ${filtered.length} bookmarked recipe${filtered.length === 1 ? '' : 's'} stored locally in your browser.`
                  : 'Choose your comfort level to focus on foundational skills or push into cold ferments, fresh pasta, and live fire.'}
              </p>
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
              Showing <span className="tabular">{filtered.length}</span> of{' '}
              <span className="tabular">{recipes.length}</span> dishes
            </div>
          </div>

          <div className="difficulty-ladder" role="group" aria-label="Filter recipes by difficulty level">
            {LADDER.map((tier) => {
              const count =
                tier.key === 'All' ? recipes.length : recipes.filter((r) => r.difficulty === tier.key).length;
              return (
                <button
                  key={tier.key}
                  type="button"
                  className={`ladder-btn ${difficulty === tier.key ? 'active' : ''}`}
                  aria-pressed={difficulty === tier.key}
                  onClick={() => setDifficulty(tier.key)}
                >
                  <span className="ladder-title">
                    <span>{tier.label}</span>
                    <span className="tabular" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {count}
                    </span>
                  </span>
                  <span className="ladder-sub">{tier.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="filter-toolbar" aria-label="Search and filter controls">
            <div className="search-field">
              <Search size={17} aria-hidden="true" />
              <label htmlFor="recipe-search" className="sr-only">
                Search recipes
              </label>
              <input
                id="recipe-search"
                type="text"
                className="input"
                placeholder="Search title, ingredient, or tag..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="filter-cuisine" className="filter-label">
                Cuisine
              </label>
              <select
                id="filter-cuisine"
                className="select"
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
              >
                {cuisines.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-diet" className="filter-label">
                Diet
              </label>
              <select
                id="filter-diet"
                className="select"
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
              >
                {dietOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <SlidersHorizontal size={15} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
              <label htmlFor="filter-sort" className="sr-only">
                Sort recipes
              </label>
              <select
                id="filter-sort"
                className="select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="featured">Featured order</option>
                <option value="quickest">Quickest first</option>
                <option value="easiest">Easiest first</option>
                <option value="hardest">Hardest first</option>
              </select>
            </div>

            {hasFilters && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetAll}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>{showSavedOnly ? 'No saved recipes yet' : 'No matching recipes found'}</h3>
              <p>
                {showSavedOnly
                  ? 'Bookmark any dish while browsing to build your personal cooking queue.'
                  : 'Try loosening one of your filters or clearing the search term.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={resetAll}>
                Show All Recipes
              </button>
            </div>
          ) : (
            <div className="recipe-grid">
              {filtered.map((recipe, idx) => {
                const isSaved = savedIds.includes(recipe.id);
                const spanWide = !hasFilters && idx === 0 && recipe.featured;
                return (
                  <article
                    key={recipe.id}
                    className={`recipe-card ${spanWide ? 'featured-span' : ''}`}
                  >
                    <div className="recipe-card-img-wrap">
                      <img
                        src={recipe.image}
                        alt={recipe.imageAlt}
                        width={800}
                        height={600}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                      />
                      <button
                        type="button"
                        className={`save-card-btn ${isSaved ? 'saved' : ''}`}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
                        onClick={() => onToggleSave(recipe.id)}
                      >
                        <Bookmark size={16} aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="recipe-card-body">
                      <div className="card-top-meta">
                        <DifficultyBadge level={recipe.difficulty} />
                        <span className="card-source">{recipe.cuisine}</span>
                      </div>

                      <h3>
                        <button
                          type="button"
                          className="card-title-btn"
                          onClick={() => onSelectRecipe(recipe)}
                        >
                          {recipe.title}
                        </button>
                      </h3>

                      <p className="card-summary">{recipe.summary}</p>

                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {recipe.tags.slice(0, 3).join(' · ')}
                      </div>

                      <div className="card-footer">
                        <div className="card-stats">
                          <span className="card-stat-item tabular">
                            <Clock size={14} aria-hidden="true" />
                            {formatDuration(recipe.totalMinutes)}
                          </span>
                          <span className="card-stat-item tabular">
                            <Utensils size={14} aria-hidden="true" />
                            {recipe.servings} srv
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onSelectRecipe(recipe)}
                        >
                          Cook
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
