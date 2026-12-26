import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CommandSearch } from './components/CommandSearch';
import { FitnessHub } from './components/FitnessHub';
import { FlavorMatrix } from './components/FlavorMatrix';
import { FloatingTimers } from './components/FloatingTimers';
import { IngredientsDirectory } from './components/IngredientsDirectory';
import { KitchenTools } from './components/KitchenTools';
import { LibraryExplorer } from './components/LibraryExplorer';
import { MealPlanView } from './components/MealPlanView';
import { Navbar } from './components/Navbar';
import { PantryMatch } from './components/PantryMatch';
import { RecipeExplorer } from './components/RecipeExplorer';
import { RecipeModal } from './components/RecipeModal';
import { SaucesSidesView } from './components/SaucesSidesView';
import { RECIPES } from './data/recipes';
import { DAYS_OF_WEEK } from './data/reference';
import type { ActiveTimer, GroceryItem, LoggedMeal, MealPlanSlot, Recipe, ThemeId, ViewId } from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Audio playback may be blocked prior to user interaction.
  }
}

const DEFAULT_MEAL_PLAN: MealPlanSlot[] = DAYS_OF_WEEK.map((day) => ({ day, recipeId: null }));

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = readStorage<string>('hr_theme', 'terracotta');
    const valid: ThemeId[] = [
      'terracotta',
      'sage',
      'ocean',
      'saffron',
      'plum',
      'ios-light',
      'oneui-light',
      'dark',
      'midnight',
      'espresso',
      'ios-dark',
      'oneui-dark',
      'obsidian',
    ];
    return valid.includes(saved as ThemeId) ? (saved as ThemeId) : 'terracotta';
  });
  const [activeView, setActiveView] = useState<ViewId>('recipes');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => readStorage('hr_saved', ['rosemary-focaccia', 'cacio-e-pepe']));
  const [notes, setNotes] = useState<Record<string, string>>(() => readStorage('hr_notes', {}));
  const [mealPlan, setMealPlan] = useState<MealPlanSlot[]>(() => readStorage('hr_meal_plan', DEFAULT_MEAL_PLAN));
  const [groceries, setGroceries] = useState<GroceryItem[]>(() => readStorage('hr_groceries', []));
  const [loggedMeals, setLoggedMeals] = useState<LoggedMeal[]>(() => readStorage('hr_logged_meals', []));
  const [timers, setTimers] = useState<ActiveTimer[]>([]);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
      setShowTopBtn(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('hr_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('hr_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    window.localStorage.setItem('hr_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    window.localStorage.setItem('hr_meal_plan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  useEffect(() => {
    window.localStorage.setItem('hr_groceries', JSON.stringify(groceries));
  }, [groceries]);

  useEffect(() => {
    window.localStorage.setItem('hr_logged_meals', JSON.stringify(loggedMeals));
  }, [loggedMeals]);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimers((prev) => {
        if (prev.length === 0) return prev;
        let finishedAny = false;
        const next = prev.map((t) => {
          if (t.paused || t.done) return t;
          if (t.remainingSeconds <= 1) {
            finishedAny = true;
            return { ...t, remainingSeconds: 0, done: true };
          }
          return { ...t, remainingSeconds: t.remainingSeconds - 1 };
        });
        if (finishedAny) playChime();
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const saveNote = (recipeId: string, text: string) => {
    setNotes((prev) => ({ ...prev, [recipeId]: text }));
  };

  const startTimer = (label: string, seconds: number) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setTimers((prev) => [
      ...prev.slice(-3),
      { id, label, remainingSeconds: seconds, totalSeconds: seconds, paused: false, done: false },
    ]);
  };

  const addGroceries = (items: string[], fromRecipe?: string) => {
    const entries: GroceryItem[] = items.map((text, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
      text,
      checked: false,
      fromRecipe,
    }));
    setGroceries((prev) => [...entries, ...prev]);
  };

  const assignMealDay = (day: string, recipeId: string | null) => {
    setMealPlan((prev) => prev.map((slot) => (slot.day === day ? { ...slot, recipeId } : slot)));
  };

  const syncMealPlanGroceries = () => {
    const collected: GroceryItem[] = [];
    mealPlan.forEach((slot) => {
      if (!slot.recipeId) return;
      const recipe = RECIPES.find((r) => r.id === slot.recipeId);
      if (!recipe) return;
      recipe.ingredients.forEach((ing, idx) => {
        collected.push({
          id: `mp-${slot.day}-${recipe.id}-${idx}-${Date.now()}`,
          text: `${ing.metricAmount} ${ing.metricUnit} ${ing.name}`,
          checked: false,
          fromRecipe: `${recipe.title} (${slot.day})`,
        });
      });
    });
    if (collected.length > 0) {
      setGroceries((prev) => [...collected, ...prev]);
    }
  };

  const logMeal = (meal: Omit<LoggedMeal, 'id' | 'time'>) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLoggedMeals((prev) => [
      { ...meal, id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, time },
      ...prev,
    ]);
  };

  const selectView = (view: ViewId) => {
    setActiveView(view);
    setShowSavedOnly(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div>
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeView={activeView}
        onSelectView={selectView}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedView={() => {
          setActiveView('recipes');
          setShowSavedOnly((prev) => !prev);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onSelectTheme={setTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content">
        {activeView === 'recipes' && (
          <RecipeExplorer
            recipes={RECIPES}
            savedIds={savedIds}
            showSavedOnly={showSavedOnly}
            onClearSavedOnly={() => setShowSavedOnly(false)}
            onToggleSave={toggleSave}
            onSelectRecipe={setSelectedRecipe}
            onJumpToPantry={() => selectView('pantry')}
            onJumpToLibrary={() => selectView('library')}
          />
        )}

        {activeView === 'library' && (
          <LibraryExplorer
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onStartTimer={startTimer}
            onAddGroceries={(items, fromRecipe) => addGroceries(items, fromRecipe)}
            onLogMeal={logMeal}
            notes={notes}
            onSaveNote={saveNote}
          />
        )}

        {activeView === 'ingredients' && (
          <IngredientsDirectory
            onAddGrocery={(item) => addGroceries([item])}
            onJumpToRecipes={() => selectView('library')}
          />
        )}

        {activeView === 'sauces' && (
          <SaucesSidesView
            kind="sauces"
            onAddGroceries={(items, fromRecipe) => addGroceries(items, fromRecipe)}
            onLogMeal={logMeal}
          />
        )}

        {activeView === 'sides' && (
          <SaucesSidesView
            kind="sides"
            onAddGroceries={(items, fromRecipe) => addGroceries(items, fromRecipe)}
            onLogMeal={logMeal}
          />
        )}

        {activeView === 'fitness' && (
          <FitnessHub
            loggedMeals={loggedMeals}
            onLogMeal={logMeal}
            onRemoveMeal={(id) => setLoggedMeals((prev) => prev.filter((m) => m.id !== id))}
            onClearDay={() => setLoggedMeals([])}
            onJumpToLibrary={() => selectView('library')}
            onStartTimer={startTimer}
          />
        )}

        {activeView === 'flavor' && (
          <FlavorMatrix recipes={RECIPES} onSelectRecipe={setSelectedRecipe} />
        )}

        {activeView === 'pantry' && (
          <PantryMatch
            recipes={RECIPES}
            onSelectRecipe={setSelectedRecipe}
            onAddGroceries={(items, fromRecipe) => addGroceries(items, fromRecipe)}
          />
        )}

        {activeView === 'tools' && <KitchenTools onStartTimer={startTimer} />}

        {activeView === 'planner' && (
          <MealPlanView
            recipes={RECIPES}
            mealPlan={mealPlan}
            groceries={groceries}
            onAssignDay={assignMealDay}
            onGenerateList={syncMealPlanGroceries}
            onAddCustomGrocery={(text) => addGroceries([text])}
            onToggleGrocery={(id) =>
              setGroceries((prev) => prev.map((g) => (g.id === id ? { ...g, checked: !g.checked } : g)))
            }
            onClearCheckedGroceries={() => setGroceries((prev) => prev.filter((g) => !g.checked))}
            onSelectRecipe={setSelectedRecipe}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand-mark" style={{ fontSize: '1.45rem', marginBottom: 10 }}>
              Hearth &amp; Ratio
            </div>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', maxWidth: '42ch' }}>
              A working kitchen studio organized by difficulty, cuisine, cooking time, and nutrition
              macros. Saved recipes, notes, meal plans, logged meals, and grocery lists remain private
              inside your browser.
            </p>
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-muted)', marginBottom: 10 }}>
              Explore Kitchen Tools
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {(
                [
                  ['recipes', 'Home'],
                  ['library', 'All Recipes'],
                  ['ingredients', 'Ingredients'],
                  ['sauces', 'Sauces & Basics'],
                  ['sides', 'Side Dishes'],
                  ['fitness', 'Fitness & Tools'],
                  ['flavor', 'Flavor Matrix'],
                  ['pantry', 'Pantry Match'],
                  ['planner', 'Meal Plan'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => selectView(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isSaved={savedIds.includes(selectedRecipe.id)}
          note={notes[selectedRecipe.id] ?? ''}
          onSaveNote={saveNote}
          onToggleSave={toggleSave}
          onClose={() => setSelectedRecipe(null)}
          onStartTimer={startTimer}
          onAddGroceries={(items, fromRecipe) => addGroceries(items, fromRecipe)}
          onAssignMealDay={assignMealDay}
        />
      )}

      <CommandSearch
        open={searchOpen}
        recipes={RECIPES}
        onClose={() => setSearchOpen(false)}
        onSelectRecipe={setSelectedRecipe}
      />

      <FloatingTimers
        timers={timers}
        onTogglePause={(id) =>
          setTimers((prev) => prev.map((t) => (t.id === id ? { ...t, paused: !t.paused } : t)))
        }
        onReset={(id) =>
          setTimers((prev) =>
            prev.map((t) => (t.id === id ? { ...t, remainingSeconds: t.totalSeconds, paused: false, done: false } : t))
          )
        }
        onDismiss={(id) => setTimers((prev) => prev.filter((t) => t.id !== id))}
      />

      {showTopBtn && (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={16} aria-hidden="true" />
          Top
        </button>
      )}
    </div>
  );
}
