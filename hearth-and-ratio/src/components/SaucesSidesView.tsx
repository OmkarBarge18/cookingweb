import { useEffect, useMemo, useState } from 'react';
import { Activity, Clock, RotateCcw, Salad, Search, ShoppingCart, SlidersHorizontal, Soup } from 'lucide-react';
import { formatDuration } from '../data/reference';
import type { Difficulty, LibraryRecipe, LoggedMeal } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface DedicatedSectionProps {
  kind: 'sauces' | 'sides';
  onAddGroceries: (items: string[], fromRecipe: string) => void;
  onLogMeal: (meal: Omit<LoggedMeal, 'id' | 'time'>) => void;
}

const SAUCE_BASES = [
  { key: 'All', label: 'All Bases' },
  { key: 'tomato', label: 'Tomato' },
  { key: 'butter', label: 'Butter & Cream' },
  { key: 'oil', label: 'Olive Oil & Herb' },
  { key: 'soy', label: 'Soy & Chili' },
  { key: 'broth', label: 'Wine & Reduction' },
  { key: 'citrus', label: 'Citrus & Vinegar' },
];

const SIDE_STYLES = [
  { key: 'All', label: 'All Sides' },
  { key: 'salad', label: 'Fresh Salads' },
  { key: 'bread', label: 'Bread & Flatbread' },
  { key: 'potato', label: 'Potatoes & Starches' },
  { key: 'veg', label: 'Roasted Veg' },
  { key: 'pickle', label: 'Slaws & Pickles' },
  { key: 'snack', label: 'Street Bites' },
];

const DIFF_RANK: Record<Difficulty, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Master: 4 };

export function SaucesSidesView({ kind, onAddGroceries, onLogMeal }: DedicatedSectionProps) {
  const [recipes, setRecipes] = useState<LibraryRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [diff, setDiff] = useState<'All' | Difficulty>('All');
  const [cuisine, setCuisine] = useState('All');
  const [subFilter, setSubFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'quickest' | 'calories' | 'easiest' | 'az'>('default');
  const [vegOnly, setVegOnly] = useState(false);
  const [dfOnly, setDfOnly] = useState(false);
  const [gfOnly, setGfOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    setDiff('All');
    setCuisine('All');
    setSubFilter('All');
    setTimeFilter('All');
    setSortBy('default');
    setVegOnly(false);
    setDfOnly(false);
    setGfOnly(false);
    setQuery('');
  }, [kind]);

  useEffect(() => {
    fetch('/data/library-recipes.json')
      .then((res) => res.json() as Promise<LibraryRecipe[]>)
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const pool = useMemo(() => {
    if (kind === 'sauces') {
      const includeSauce = /\b(sauce|pesto|salsa|vinaigrette|dressing|aioli|aïoli|mayonnaise|mayo|béchamel|bechamel|béarnaise|bearnaise|hollandaise|ragù|ragu|marinara|chutney|gravy|harissa|muhammara|chimichurri|tzatziki|toum|charmoula|salmoriglio|tartar|rouille|romesco|relish|tapenade|gremolata|mole|guacamole|pico de gallo|raita|zhug|baba ghanoush)\b/i;
      const excludeMains = /\b(pasta|spaghetti|penne|rigatoni|tagliatelle|fettuccine|linguine|lasagn|lasagna|trenette|gnocchi|ravioli|tortellini|noodle|noodles|udon|soba|ramen|pizza|burger|sandwich|sando|wrap|pita|taco|tacos|burrito|quesataco|toast|bread|focaccia|roti|biscuit|cornbread|muffin|cake|pie|tart|cookie|soup|stew|jjigae|broth|stock|dashi|salad|slaw|steak|ribeye|brisket|chicken|pork|beef|lamb|fish|tilefish|shellfish|salmon|shrimp|prawn|duck|turkey|lobster|crab|clam|squid|cutlet|chop|roast|wings|skewer|fries|potato|bowl|rice|falafel|artichoke|artichokes|wonton|wontons|dumpling|dumplings|grilled|gratinéed|gratineed|bean|beans|spinach|eggplant|tofu|cabbage|mushroom|broccoli|carrot|squash|asparagus|cauliflower|green soy|eggs|egg)\b/i;
      const prepEntreePattern = /\b(in|over|topped with|tossed with|smothered)\b/i;
      return recipes.filter((r) => {
        const title = r.title.trim();
        if (r.id.startsWith('gen-')) return false;
        if (!includeSauce.test(title)) return false;
        if (excludeMains.test(title)) return false;
        if (prepEntreePattern.test(title)) return false;
        return true;
      });
    }
    const excludeFromSides = /\b(red-braised pork|stewed pork|fish stew|split pea soup|chicken soup|chongqing|soup noodle|noodles with shredded pork|small-fried chicken|poke bowl|tonkatsu)\b/i;
    return recipes.filter((r) => r.mealType === 'Sides & Salads' && !excludeFromSides.test(r.title));
  }, [recipes, kind]);

  const cuisines = useMemo(() => ['All', ...Array.from(new Set(pool.map((r) => r.cuisine))).sort()], [pool]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = pool.filter((r) => {
      if (diff !== 'All' && r.difficulty !== diff) return false;
      if (cuisine !== 'All' && r.cuisine !== cuisine) return false;
      if (timeFilter === 'under20' && r.totalMinutes > 20) return false;
      if (timeFilter === 'under45' && r.totalMinutes > 45) return false;
      if (timeFilter === 'slow' && r.totalMinutes <= 45) return false;
      if (vegOnly && !r.isVegetarian) return false;
      if (dfOnly && !r.isDairyFree) return false;
      if (gfOnly && !r.isGlutenFree) return false;

      if (subFilter !== 'All') {
        const hay = (r.title + ' ' + r.ingredients.join(' ')).toLowerCase();
        if (kind === 'sauces') {
          if (subFilter === 'tomato' && !/(tomato|marinara|passata|salsa)/.test(hay)) return false;
          if (subFilter === 'butter' && !/(butter|cream|cheese|béchamel|mayo)/.test(hay)) return false;
          if (subFilter === 'oil' && !/(olive oil|basil|pesto|herb|parsley|rosemary)/.test(hay)) return false;
          if (subFilter === 'soy' && !/(soy|chili|chile|gochujang|miso|doubanjiang|sesame)/.test(hay)) return false;
          if (subFilter === 'broth' && !/(broth|stock|dashi|bouillon)/.test(hay)) return false;
          if (subFilter === 'citrus' && !/(lemon|lime|vinegar|citrus|orange)/.test(hay)) return false;
        } else {
          if (subFilter === 'salad' && !/(salad|greens|arugula|lettuce|cucumber)/.test(hay)) return false;
          if (subFilter === 'bread' && !/(bread|focaccia|roti|pita|flatbread|cornbread|biscuit|roll|toast)/.test(hay)) return false;
          if (subFilter === 'potato' && !/(potato|fries|poutine|gnocchi|polenta|rice|corn)/.test(hay)) return false;
          if (subFilter === 'veg' && !/(roast|broccoli|carrot|mushroom|eggplant|squash|zucchini|asparagus)/.test(hay)) return false;
          if (subFilter === 'pickle' && !/(slaw|pickle|kimchi|cabbage|radish)/.test(hay)) return false;
          if (subFilter === 'snack' && !/(bite|skewer|wing|dumpling|roll|dog|takoyaki|suppl|empanada|karaage)/.test(hay)) return false;
        }
      }

      if (q) {
        const hit =
          r.title.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'quickest') return [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    if (sortBy === 'calories') return [...list].sort((a, b) => (a.macros?.calories ?? 999) - (b.macros?.calories ?? 999));
    if (sortBy === 'easiest') return [...list].sort((a, b) => DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty]);
    if (sortBy === 'az') return [...list].sort((a, b) => a.title.localeCompare(b.title));

    // Default sort: show unique distinct images first so adjacent cards don't repeat
    const seen = new Set<string>();
    const firstPass: LibraryRecipe[] = [];
    const overflow: LibraryRecipe[] = [];
    for (const item of list) {
      const img = item.image ?? '';
      if (img && !seen.has(img)) {
        seen.add(img);
        firstPass.push(item);
      } else {
        overflow.push(item);
      }
    }
    return [...firstPass, ...overflow];
  }, [pool, kind, diff, cuisine, subFilter, timeFilter, vegOnly, dfOnly, gfOnly, query, sortBy]);

  const hasFilters =
    diff !== 'All' || cuisine !== 'All' || subFilter !== 'All' || timeFilter !== 'All' || vegOnly || dfOnly || gfOnly || query !== '' || sortBy !== 'default';

  const resetAll = () => {
    setDiff('All');
    setCuisine('All');
    setSubFilter('All');
    setTimeFilter('All');
    setSortBy('default');
    setVegOnly(false);
    setDfOnly(false);
    setGfOnly(false);
    setQuery('');
  };

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2200);
  };

  const subChips = kind === 'sauces' ? SAUCE_BASES : SIDE_STYLES;

  return (
    <section className="page-section view-enter">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {kind === 'sauces' ? (
                <Soup size={28} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              ) : (
                <Salad size={28} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              )}
              {kind === 'sauces' ? 'Sauces' : 'Side Dishes & Salads'}
            </h2>
            <p className="section-desc">
              {kind === 'sauces'
                ? 'Dedicated sauces only: tomato sauces, pan sauces, pestos, salsas, emulsions, vinaigrettes, chutneys, glazes, and dips.'
                : 'Crisp salads, skillet breads, roasted vegetables, street bites, slaws, and bright accompaniments.'}
            </p>
          </div>
          {!loading && (
            <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--accent)' }} className="tabular">
              {filtered.length} of {pool.length} {kind === 'sauces' ? 'sauces' : 'sides'}
            </div>
          )}
        </div>

        <div className="chip-wrap" style={{ marginBottom: 14 }} role="group" aria-label={kind === 'sauces' ? 'Filter sauces by base' : 'Filter sides by style'}>
          {subChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              className={`chip-btn ${subFilter === chip.key ? 'selected' : ''}`}
              aria-pressed={subFilter === chip.key}
              onClick={() => setSubFilter(chip.key)}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="filter-toolbar glass-panel" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div className="search-field">
              <Search size={17} aria-hidden="true" />
              <label htmlFor={`${kind}-search`} className="sr-only">
                Search {kind}
              </label>
              <input
                id={`${kind}-search`}
                type="text"
                className="input"
                placeholder={kind === 'sauces' ? 'Search pesto, salsa, glaze, broth, rub...' : 'Search salad, bread, fries, kimchi, slaw...'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor={`${kind}-diff`} className="filter-label">Level</label>
              <select id={`${kind}-diff`} className="select" value={diff} onChange={(e) => setDiff(e.target.value as 'All' | Difficulty)}>
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Master">Master</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor={`${kind}-cuisine`} className="filter-label">Cuisine</label>
              <select id={`${kind}-cuisine`} className="select" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                {cuisines.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor={`${kind}-time`} className="filter-label">Time</label>
              <select id={`${kind}-time`} className="select" value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
                <option value="All">Any Time</option>
                <option value="under20">Under 20 min</option>
                <option value="under45">Under 45 min</option>
                <option value="slow">Slow / Project</option>
              </select>
            </div>

            <div className="filter-group">
              <SlidersHorizontal size={15} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
              <label htmlFor={`${kind}-sort`} className="sr-only">Sort {kind}</label>
              <select id={`${kind}-sort`} className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
                <option value="default">Featured</option>
                <option value="quickest">Quickest First</option>
                <option value="calories">Lowest Calories</option>
                <option value="easiest">Easiest First</option>
                <option value="az">Name A-Z</option>
              </select>
            </div>
          </div>

          <div className="chip-wrap" style={{ alignItems: 'center' }}>
            <button type="button" className={`btn btn-sm ${vegOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={vegOnly} onClick={() => setVegOnly((p) => !p)}>
              Vegetarian
            </button>
            <button type="button" className={`btn btn-sm ${dfOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={dfOnly} onClick={() => setDfOnly((p) => !p)}>
              Dairy-Free
            </button>
            <button type="button" className={`btn btn-sm ${gfOnly ? 'btn-primary' : 'btn-secondary'}`} aria-pressed={gfOnly} onClick={() => setGfOnly((p) => !p)}>
              Gluten-Free
            </button>
            {hasFilters && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetAll}>
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {toast && (
          <p role="status" style={{ marginBottom: 14, fontWeight: 600, color: 'var(--sage)' }}>
            {toast}
          </p>
        )}

        {loading ? (
          <div className="panel-card" style={{ padding: 48, textAlign: 'center' }} role="status">
            Loading {kind === 'sauces' ? 'sauces and basics' : 'side dishes'}...
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No matching {kind}</h3>
            <p>Try loosening one filter or clearing the search term.</p>
            <button type="button" className="btn btn-primary" onClick={resetAll}>
              Show All {kind === 'sauces' ? 'Sauces' : 'Sides'}
            </button>
          </div>
        ) : (
          <div className="recipe-grid">
            {filtered.slice(0, 60).map((r) => (
              <article key={r.id} className="recipe-card card-tilt glass-card">
                <div className="recipe-card-img-wrap">
                  <img
                    src={r.image ?? '/images/focaccia.jpg'}
                    alt={r.title}
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="recipe-card-body">
                  <div className="card-top-meta">
                    <DifficultyBadge level={r.difficulty} />
                    <span className="card-source">{r.cuisine}</span>
                  </div>
                  <h3 style={{ fontSize: '1.16rem' }}>{r.title}</h3>
                  <p className="card-summary">{r.summary}</p>
                  {r.macros && (
                    <div
                      className="tabular"
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: '0.78rem',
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
                  <div className="card-footer" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <span className="card-stat-item tabular">
                      <Clock size={14} aria-hidden="true" />
                      {formatDuration(r.totalMinutes)}
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          onAddGroceries(r.ingredients, r.title);
                          notify(`Added ${r.ingredients.length} items from ${r.title}.`);
                        }}
                      >
                        <ShoppingCart size={13} aria-hidden="true" />
                        List
                      </button>
                      {r.macros && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            onLogMeal({
                              title: r.title,
                              calories: r.macros!.calories,
                              protein: r.macros!.protein,
                              carbs: r.macros!.carbs,
                              fat: r.macros!.fat,
                              fiber: r.macros!.fiber,
                            });
                            notify(`Logged ${r.title} (${r.macros!.calories} kcal).`);
                          }}
                        >
                          <Activity size={13} aria-hidden="true" />
                          Log
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
