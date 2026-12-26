import { useState } from 'react';
import { Copy, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import type { GroceryItem, MealPlanSlot, Recipe } from '../types';

interface MealPlanViewProps {
  recipes: Recipe[];
  mealPlan: MealPlanSlot[];
  groceries: GroceryItem[];
  onAssignDay: (day: string, recipeId: string | null) => void;
  onGenerateList: () => void;
  onAddCustomGrocery: (text: string) => void;
  onToggleGrocery: (id: string) => void;
  onClearCheckedGroceries: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export function MealPlanView({
  recipes,
  mealPlan,
  groceries,
  onAssignDay,
  onGenerateList,
  onAddCustomGrocery,
  onToggleGrocery,
  onClearCheckedGroceries,
  onSelectRecipe,
}: MealPlanViewProps) {
  const [newItem, setNewItem] = useState('');
  const [copied, setCopied] = useState(false);

  const plannedCount = mealPlan.filter((s) => s.recipeId !== null).length;

  const copyList = async () => {
    const text = groceries.map((g) => `${g.checked ? '[x]' : '[ ]'} ${g.text}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Weekly Meal Plan &amp; Grocery List</h2>
            <p className="section-desc">
              Assign dishes across your week and push every required ingredient straight into a persistent
              checklist stored locally in your browser.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onGenerateList}
            disabled={plannedCount === 0}
          >
            <ShoppingCart size={16} aria-hidden="true" />
            Sync {plannedCount} Planned Dish{plannedCount === 1 ? '' : 'es'}
          </button>
        </div>

        <div className="planner-layout">
          <div>
            {mealPlan.map((slot) => {
              const assigned = recipes.find((r) => r.id === slot.recipeId) ?? null;
              return (
                <div key={slot.day} className="day-row">
                  <span className="day-label">{slot.day}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <label htmlFor={`plan-${slot.day}`} className="sr-only">
                      Choose recipe for {slot.day}
                    </label>
                    <select
                      id={`plan-${slot.day}`}
                      className="select"
                      value={slot.recipeId ?? ''}
                      onChange={(e) => onAssignDay(slot.day, e.target.value || null)}
                    >
                      <option value="">Empty slot</option>
                      {recipes.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} ({r.difficulty})
                        </option>
                      ))}
                    </select>
                  </div>
                  {assigned && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onSelectRecipe(assigned)}
                    >
                      View
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="panel-card" style={{ alignSelf: 'start' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 8 }}>
              <h3 style={{ fontSize: '1.3rem' }}>Grocery List ({groceries.length})</h3>
              <div style={{ display: 'flex', gap: 6 }}>
                {groceries.length > 0 && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={copyList}>
                    <Copy size={14} aria-hidden="true" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
                {groceries.some((g) => g.checked) && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onClearCheckedGroceries}>
                    <Trash2 size={14} aria-hidden="true" />
                    Clear Done
                  </button>
                )}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = newItem.trim();
                if (!trimmed) return;
                onAddCustomGrocery(trimmed);
                setNewItem('');
              }}
              style={{ display: 'flex', gap: 8, marginBottom: 16 }}
            >
              <label htmlFor="add-grocery-input" className="sr-only">
                Add grocery item
              </label>
              <input
                id="add-grocery-input"
                type="text"
                className="input"
                placeholder="Add custom item (e.g. flaky sea salt)..."
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Plus size={16} aria-hidden="true" />
                Add
              </button>
            </form>

            {groceries.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                Your list is empty. Plan a few meals on the left and click Sync, or add items above.
              </div>
            ) : (
              <ul className="ing-list" style={{ marginBottom: 0 }}>
                {groceries.map((item) => (
                  <li key={item.id} className={`ing-item ${item.checked ? 'checked' : ''}`}>
                    <label>
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => onToggleGrocery(item.id)}
                      />
                      <span>
                        {item.text}
                        {item.fromRecipe && (
                          <span style={{ display: 'block', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                            from {item.fromRecipe}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
