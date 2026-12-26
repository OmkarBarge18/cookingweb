import { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Search, X } from 'lucide-react';
import { formatDuration } from '../data/reference';
import type { Recipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface CommandSearchProps {
  open: boolean;
  recipes: Recipe[];
  onClose: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export function CommandSearch({ open, recipes, onClose, onSelectRecipe }: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return recipes.slice(0, 8);
    return recipes.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.difficulty.toLowerCase().includes(q) ||
        r.sourceBook.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        r.ingredients.some((i) => i.name.toLowerCase().includes(q))
    );
  }, [query, recipes]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search recipes"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: 640, marginTop: 40 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface)',
          }}
        >
          <Search size={18} aria-hidden="true" style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
          <label htmlFor="cmd-search-input" className="sr-only">
            Search recipes, ingredients, books, or difficulty
          </label>
          <input
            id="cmd-search-input"
            ref={inputRef}
            type="text"
            className="input"
            style={{ border: 'none', background: 'transparent', padding: '4px 0', minHeight: 36 }}
            placeholder="Search recipes, ingredients, books, or difficulty..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div style={{ padding: 12, maxHeight: '60vh', overflowY: 'auto' }}>
          {matches.length === 0 ? (
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--ink-secondary)' }}>
              No recipes matched &ldquo;{query}&rdquo;. Try searching by ingredient like butter, tomato, or flour.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {matches.map((recipe) => (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => {
                    onSelectRecipe(recipe);
                    onClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 10,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid transparent',
                    background: 'transparent',
                    textAlign: 'left',
                    width: '100%',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--surface-alt)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  <img
                    src={recipe.image}
                    alt=""
                    width={56}
                    height={42}
                    style={{ width: 56, height: 42, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{recipe.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                      {recipe.cuisine} &middot; {recipe.difficulty}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Clock size={12} aria-hidden="true" />
                      {formatDuration(recipe.totalMinutes)}
                    </span>
                    <DifficultyBadge level={recipe.difficulty} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
