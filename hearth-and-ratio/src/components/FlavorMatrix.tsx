import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { FLAVOR_ENTRIES } from '../data/reference';
import type { Recipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface FlavorMatrixProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
}

export function FlavorMatrix({ recipes, onSelectRecipe }: FlavorMatrixProps) {
  const [selectedId, setSelectedId] = useState(FLAVOR_ENTRIES[0].id);
  const current = FLAVOR_ENTRIES.find((f) => f.id === selectedId) ?? FLAVOR_ENTRIES[0];
  const linked = recipes.filter((r) => current.relatedRecipeIds.includes(r.id));

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Flavor Pairing Matrix</h2>
            <p className="section-desc">
              Pick a core ingredient to inspect essential, classic, and bold companions alongside its
              balancing acid and fat partners.
            </p>
          </div>
        </div>

        <div className="matrix-layout">
          <div className="matrix-list" role="tablist" aria-label="Primary flavor ingredients">
            {FLAVOR_ENTRIES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={entry.id === current.id}
                className={`matrix-item-btn ${entry.id === current.id ? 'active' : ''}`}
                onClick={() => setSelectedId(entry.id)}
              >
                <span>{entry.ingredient}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="panel-card" role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)' }}>
                {current.category}
              </div>
              <h3 style={{ fontSize: '1.9rem', marginTop: 4 }}>{current.ingredient}</h3>
              <p style={{ color: 'var(--ink-secondary)', marginTop: 6 }}>{current.profile}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
              <div style={{ padding: 14, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--sage)', marginBottom: 8 }}>
                  Essential Affinities
                </div>
                <div className="chip-wrap">
                  {current.essential.map((x) => (
                    <span key={x} style={{ fontWeight: 600, fontSize: '0.88rem' }}>{x}</span>
                  ))}
                </div>
              </div>

              <div style={{ padding: 14, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--amber)', marginBottom: 8 }}>
                  Classic Companions
                </div>
                <div className="chip-wrap">
                  {current.classic.map((x) => (
                    <span key={x} style={{ fontWeight: 600, fontSize: '0.88rem' }}>{x}</span>
                  ))}
                </div>
              </div>

              <div style={{ padding: 14, background: 'var(--surface-alt)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)', marginBottom: 8 }}>
                  Bold Contrasts
                </div>
                <div className="chip-wrap">
                  {current.bold.map((x) => (
                    <span key={x} style={{ fontWeight: 600, fontSize: '0.88rem' }}>{x}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, borderTop: '1px solid var(--border)', paddingTop: 18 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>Acid Lift</div>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>{current.acidBoost}</p>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>Fat Carrier</div>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>{current.fatPartner}</p>
              </div>
            </div>

            <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', fontStyle: 'italic' }}>
              Reference note: {current.sourceNote}
            </div>

            {linked.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 18 }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Cook It Now</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  {linked.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onSelectRecipe(r)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 10,
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg)',
                        textAlign: 'left',
                      }}
                    >
                      <img
                        src={r.image}
                        alt=""
                        width={60}
                        height={45}
                        style={{ width: 60, height: 45, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{r.title}</div>
                        <DifficultyBadge level={r.difficulty} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
