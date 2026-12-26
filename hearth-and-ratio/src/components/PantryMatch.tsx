import { useMemo, useState } from 'react';
import { Check, RotateCcw, ShoppingCart } from 'lucide-react';
import { ALL_PANTRY_ITEMS, PANTRY_PRESETS } from '../data/reference';
import type { Recipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface PantryMatchProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onAddGroceries: (items: string[], fromRecipe: string) => void;
}

export function PantryMatch({ recipes, onSelectRecipe, onAddGroceries }: PantryMatchProps) {
  const [selected, setSelected] = useState<string[]>(['flour', 'water', 'salt', 'butter', 'tomatoes', 'onion']);
  const [toast, setToast] = useState('');

  const toggleItem = (key: string) => {
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const results = useMemo(() => {
    return recipes
      .map((recipe) => {
        const neededKeys = Array.from(new Set(recipe.ingredients.map((i) => i.pantryKey)));
        const have = neededKeys.filter((k) => selected.includes(k));
        const missing = recipe.ingredients.filter((i) => !selected.includes(i.pantryKey));
        const pct = neededKeys.length > 0 ? Math.round((have.length / neededKeys.length) * 100) : 0;
        return { recipe, have, missing, pct };
      })
      .sort((a, b) => b.pct - a.pct || a.missing.length - b.missing.length);
  }, [recipes, selected]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2500);
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Pantry Matchmaker</h2>
            <p className="section-desc">
              Check what is already in your kitchen. Recipes rank automatically by match percentage so you
              can decide whether to cook now or send only the missing items to your shopping list.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setSelected([])}
            disabled={selected.length === 0}
          >
            <RotateCcw size={14} aria-hidden="true" />
            Clear Selection ({selected.length})
          </button>
        </div>

        <div className="panel-card" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16, alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)' }}>
              Quick presets:
            </span>
            {Object.entries(PANTRY_PRESETS).map(([name, keys]) => (
              <button
                key={name}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelected(keys)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="chip-wrap" role="group" aria-label="Pantry ingredients">
            {ALL_PANTRY_ITEMS.map((item) => {
              const isOn = selected.includes(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`chip-btn ${isOn ? 'selected' : ''}`}
                  aria-pressed={isOn}
                  onClick={() => toggleItem(item.key)}
                >
                  {isOn && <Check size={14} aria-hidden="true" />}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {toast && (
          <p role="status" style={{ marginBottom: 16, fontWeight: 600, color: 'var(--sage)' }}>
            {toast}
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {results.map(({ recipe, have, missing, pct }) => (
            <article key={recipe.id} className="panel-card glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <img
                src={recipe.image}
                alt={recipe.imageAlt}
                width={600}
                height={340}
                loading="lazy"
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <h3 style={{ fontSize: '1.22rem', marginBottom: 6 }}>{recipe.title}</h3>
                  <DifficultyBadge level={recipe.difficulty} />
                </div>
                <div
                  className="tabular"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: pct >= 75 ? 'var(--sage)' : pct >= 45 ? 'var(--amber)' : 'var(--ink-muted)',
                  }}
                >
                  {pct}%
                </div>
              </div>

              <div className="balance-track">
                <div
                  className="balance-fill"
                  style={{
                    width: `${pct}%`,
                    background: pct >= 75 ? 'var(--sage)' : pct >= 45 ? 'var(--amber)' : 'var(--accent)',
                  }}
                />
              </div>

              <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                <strong>Matched:</strong> {have.length} of {have.length + missing.length} key ingredients
                {missing.length > 0 && (
                  <div style={{ marginTop: 4 }}>
                    <strong>Missing:</strong> {missing.map((m) => m.name).join(', ')}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSelectRecipe(recipe)}
                >
                  Open Recipe
                </button>
                {missing.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      onAddGroceries(
                        missing.map((m) => `${m.metricAmount} ${m.metricUnit} ${m.name}`),
                        recipe.title
                      );
                      notify(`Added ${missing.length} missing items from ${recipe.title}.`);
                    }}
                  >
                    <ShoppingCart size={14} aria-hidden="true" />
                    Add {missing.length} Missing
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
