import { useEffect, useMemo, useState } from 'react';
import { Carrot, Check, Plus, Search, X } from 'lucide-react';
import type { LibraryRecipe } from '../types';
import { DifficultyBadge } from './DifficultyBadge';

interface IngredientsDirectoryProps {
  onAddGrocery: (item: string) => void;
  onJumpToRecipes: () => void;
}

interface IngredientStat {
  name: string;
  count: number;
  category: string;
  sampleRecipes: LibraryRecipe[];
}

function normalizeIngredient(raw: string): string {
  let s = raw.toLowerCase();
  // Remove leading numbers, fractions, and parentheticals
  s = s.replace(/\([^)]*\)/g, ' ');
  s = s.replace(/^[\d\s/.,¼½¾⅓⅔⅛-]+/, '');
  // Remove common measurements
  s = s.replace(/\b(?:cups?|tbsp|tsp|tablespoons?|teaspoons?|oz|ounces?|lb|lbs|pounds?|grams?|g|kg|ml|l|pinch(?:es)?|cloves?|slices?|pieces?|sprigs?|cans?|bunches?|heads?|large|medium|small|fresh|dried|ground|minced|chopped|diced|sliced|grated|to taste|for serving|plus more|optional|finely|coarsely|boneless|skinless)\b/g, ' ');
  s = s.split(',')[0].split(' or ')[0].split(' and ')[0];
  s = s.replace(/[^a-z\s'-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length < 3 || s.length > 32) return '';
  return s.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function classifyIngredient(name: string): string {
  const l = name.toLowerCase();
  if (/(chicken|beef|pork|steak|lamb|shrimp|salmon|fish|tuna|bacon|sausage|turkey|duck|tofu|egg|cod|prawn|octopus|anchovy|clam|squid|crab)/.test(l)) return 'Proteins';
  if (/(butter|milk|cream|cheese|parmesan|parmigiano|pecorino|mozzarella|feta|ricotta|yogurt|buttermilk|ghee|gruy|cheddar|paneer)/.test(l)) return 'Dairy & Eggs';
  if (/(flour|rice|pasta|spaghetti|noodle|bread|cornmeal|oat|panko|tortilla|pita|bagel|gnocchi|ravioli|rigatoni|tagliatelle|dough|quinoa|lentil|chickpea|bean)/.test(l)) return 'Grains & Legumes';
  if (/(oil|vinegar|soy sauce|miso|gochujang|tahini|pesto|mustard|honey|maple|syrup|stock|broth|dashi|wine|sake|mirin|mayo|ketchup|sauce|paste|doubanjiang)/.test(l)) return 'Sauces & Oils';
  if (/(salt|pepper|cumin|paprika|turmeric|cinnamon|nutmeg|oregano|thyme|rosemary|basil|parsley|cilantro|mint|sage|dill|ginger|garlic|chili|chile|gochugaru|sichuan|allspice|cardamom|coriander|fennel|clove|bay leaf|vanilla|yeast|sugar|baking)/.test(l)) return 'Spices, Herbs & Baking';
  if (/(tomato|onion|scallion|carrot|celery|potato|cabbage|pepper|spinach|broccoli|mushroom|eggplant|zucchini|cucumber|lemon|lime|orange|apple|squash|corn|pea|avocado|lettuce|arugula|radish|leek|shallot|pineapple|banana)/.test(l)) return 'Produce';
  return 'Other Pantry';
}

const CATEGORIES = ['All', 'Produce', 'Proteins', 'Dairy & Eggs', 'Grains & Legumes', 'Spices, Herbs & Baking', 'Sauces & Oils', 'Other Pantry'];

function describeIngredient(name: string, category: string): string {
  const l = name.toLowerCase();
  if (l.includes('garlic')) return 'Pungent aromatic bulb that softens sweet when roasted or blooms golden in warm oil.';
  if (l.includes('onion') || l.includes('shallot') || l.includes('scallion')) return 'Foundational allium adding sweet body when sautéed or sharp crunch served raw.';
  if (l.includes('butter')) return 'Rich dairy fat for browning nutty, laminating pastry, and finishing sauces glossy.';
  if (l.includes('olive oil')) return 'Fruity cold-pressed fat ideal for emulsions, roasting, dressings, and finishing drizzles.';
  if (l.includes('tomato')) return 'Bright sweet-acidic fruit packed with natural umami that deepens when simmered slow.';
  if (l.includes('salt')) return 'Essential seasoning that amplifies aroma, balances bitterness, and tenderizes proteins.';
  if (l.includes('black pepper') || l.includes('peppercorn')) return 'Warm woody spice with bright bite; toast gently in oil or crack fresh off the heat.';
  if (l.includes('sichuan')) return 'Floral citrusy peppercorn creating the signature tingling numbing sensation called ma.';
  if (l.includes('flour')) return 'Structured grain base providing gluten strength for crisp breads, pasta, and tender cakes.';
  if (l.includes('egg')) return 'Versatile binder, leavener, and rich emulsifier for doughs, custards, and poaching.';
  if (l.includes('chicken')) return 'Mild adaptable protein suited for crisp frying, high-heat searing, roasting, and stews.';
  if (l.includes('beef') || l.includes('steak') || l.includes('ribeye')) return 'Deep savory red meat with marbling that turns rich over dry embers or slow braises.';
  if (l.includes('pork')) return 'Savory fat-marbled cut ideal for crispy rendering, sweet-spicy glazes, and slow simmers.';
  if (l.includes('tofu')) return 'Silky plant protein absorbing bold sauces, chili oils, and aromatic broths easily.';
  if (l.includes('soy sauce')) return 'Fermented liquid seasoning delivering deep savory saltiness and dark caramel color.';
  if (l.includes('miso') || l.includes('doenjang')) return 'Aged soybean paste rich in savory glutamates for broths, marinades, and compound butters.';
  if (l.includes('gochujang')) return 'Thick fermented chili paste blending gentle sweetness, smoky heat, and fermented depth.';
  if (l.includes('ginger')) return 'Zesty warming rhizome that lifts stir-fries, broths, marinades, and crisp glazes.';
  if (l.includes('lemon') || l.includes('lime') || l.includes('vinegar')) return 'Crisp acidic brightness that cuts rich fats and wakes up finished dishes right before serving.';
  if (l.includes('parmesan') || l.includes('parmigiano') || l.includes('pecorino')) return 'Aged crystalline cheese adding sharp nutty umami and silky starch-bound pasta emulsions.';
  if (l.includes('rosemary') || l.includes('thyme') || l.includes('sage')) return 'Hardy woody herb releasing aromatic piney oils when infused early in warm fat.';
  if (l.includes('basil') || l.includes('cilantro') || l.includes('parsley') || l.includes('mint')) return 'Tender leafy herb folded in off heat to add vibrant green aroma and fresh lift.';
  if (l.includes('chili') || l.includes('chile') || l.includes('cayenne')) return 'Warming capsicum bringing layered fruitiness, smokiness, and crisp heat control.';
  if (l.includes('honey') || l.includes('sugar') || l.includes('maple')) return 'Sweetener balancing sharp acids, aiding golden caramelization, and building tender crusts.';
  if (l.includes('chocolate') || l.includes('cocoa')) return 'Roasted bittersweet depth amplified cleanly by flaky salt and warm dairy fat.';
  if (l.includes('milk') || l.includes('cream') || l.includes('buttermilk')) return 'Creamy dairy liquid adding tenderness to doughs, tang to marinades, and silk to sauces.';
  if (l.includes('cheese') || l.includes('mozzarella') || l.includes('feta')) return 'Savory dairy centerpiece offering stretchy melt, tangy crumble, or golden broiled blister.';
  if (l.includes('pasta') || l.includes('noodle') || l.includes('spaghetti')) return 'Starchy foundation whose cooking water emulsifies fats and cheese into smooth sauces.';
  if (l.includes('rice')) return 'Clean neutral grain soaking up bold stews, wok sauces, and crisp fried-rice caramelization.';
  if (l.includes('mushroom')) return 'Earthy umami-rich fungus developing meaty golden crust when seared uncrowded.';
  if (l.includes('potato')) return 'Fluffy starchy root that crisps golden outside while staying tender and creamy within.';
  if (l.includes('yeast')) return 'Living fermentation culture producing gas lift, open crumb structure, and complex aroma.';
  if (category === 'Proteins') return 'Savory core protein bringing structure, golden Maillard browning, and satisfying fullness.';
  if (category === 'Produce') return 'Fresh seasonal produce adding natural sweetness, bright texture, color, and fiber.';
  if (category === 'Dairy & Eggs') return 'Rich kitchen staple contributing smooth texture, gentle sweetness, and emulsifying body.';
  if (category === 'Grains & Legumes') return 'Hearty pantry foundation delivering structure, warm comfort, and lasting energy.';
  if (category === 'Sauces & Oils') return 'Concentrated flavor carrier used for glazing, emulsifying, dressing, or finishing dishes.';
  if (category === 'Spices, Herbs & Baking') return 'Aromatic pantry accent defining regional character, warmth, aroma, or lift.';
  return 'Versatile culinary pantry staple used across everyday cooking and classic preparations.';
}

function matchItemPhoto(name: string, category: string, fallback?: string): string {
  const l = name.toLowerCase();
  if (l.includes('miso') || l.includes('doenjang')) return '/images/dishes/miso.jpg';
  if (l.includes('gochujang')) return '/images/dishes/gochujang.jpg';
  if (l.includes('soy sauce')) return '/images/dishes/soy-sauce.jpg';
  if (l.includes('chili oil') || l.includes('chile oil')) return '/images/dishes/chili-oil.jpg';
  if (l.includes('oyster sauce')) return '/images/dishes/oyster-sauce.jpg';
  if (l.includes('hoisin')) return '/images/dishes/hoisin.jpg';
  if (l.includes('sriracha')) return '/images/dishes/sriracha.jpg';
  if (l.includes('ponzu')) return '/images/dishes/ponzu.jpg';
  if (l.includes('fish sauce')) return '/images/dishes/fish-sauce.jpg';
  if (l.includes('tahini')) return '/images/dishes/tahini.jpg';
  if (l.includes('mustard')) return '/images/dishes/mustard.jpg';
  if (l.includes('ketchup')) return '/images/dishes/ketchup.jpg';
  if (l.includes('horseradish')) return '/images/dishes/horseradish-sauce.jpg';
  if (l.includes('kimchi')) return '/images/dishes/kimchi.jpg';
  if (l.includes('edamame')) return '/images/dishes/edamame.jpg';
  if (l.includes('eggplant')) return '/images/dishes/eggplant.jpg';
  if (l.includes('cauliflower')) return '/images/dishes/cauliflower.jpg';
  if (l.includes('zucchini')) return '/images/dishes/zucchini.jpg';
  if (l.includes('sweet potato')) return '/images/dishes/sweet-potato.jpg';
  if (l.includes('bok choy')) return '/images/dishes/bok-choy.jpg';
  if (l.includes('broccoli')) return '/images/dishes/roasted-broccoli.jpg';
  if (l.includes('brussels')) return '/images/dishes/brussels-sprouts.jpg';
  if (l.includes('asparagus')) return '/images/dishes/green-beans.jpg';
  if (l.includes('green bean')) return '/images/dishes/green-beans.jpg';
  if (l.includes('mushroom')) return '/images/dishes/sauteed-mushrooms.jpg';
  if (l.includes('kale')) return '/images/dishes/kale-salad.jpg';
  if (l.includes('arugula')) return '/images/dishes/arugula-salad.jpg';
  if (l.includes('beet')) return '/images/dishes/beet-salad.jpg';
  if (l.includes('plantain')) return '/images/dishes/plantain.jpg';
  if (l.includes('peanut')) return '/images/dishes/peanut-sauce.jpg';
  if (l.includes('salmon')) return '/images/dishes/grilled-salmon.jpg';
  if (l.includes('shrimp') || l.includes('prawn')) return '/images/dishes/grilled-shrimp.jpg';
  if (l.includes('chicken')) return '/images/dishes/roast-chicken.jpg';
  if (l.includes('pork')) return '/images/dishes/pork-chops.jpg';
  if (l.includes('lamb')) return '/images/dishes/grilled-steak.jpg';
  if (l.includes('beef') || l.includes('steak') || l.includes('ribeye') || l.includes('brisket')) return '/images/dishes/grilled-steak.jpg';
  if (l.includes('tofu')) return '/images/dishes/tofu-dish.jpg';
  if (l.includes('egg')) return '/images/dishes/fried-egg.jpg';
  if (l.includes('bread') || l.includes('loaf')) return '/images/dishes/bread-loaf.jpg';
  if (l.includes('naan') || l.includes('flatbread') || l.includes('pita')) return '/images/dishes/naan.jpg';
  if (l.includes('pasta') || l.includes('rigatoni') || l.includes('penne')) return '/images/dishes/rigatoni.jpg';
  if (l.includes('spaghetti')) return '/images/dishes/spaghetti.jpg';
  if (l.includes('basil') || l.includes('pesto')) return '/images/dishes/pesto.jpg';
  if (l.includes('avocado') || l.includes('guacamole')) return '/images/dishes/guacamole.jpg';
  if (l.includes('lemon') || l.includes('lime')) return '/images/dishes/lemon-vinaigrette.jpg';
  if (l.includes('balsamic')) return '/images/dishes/balsamic-vinaigrette.jpg';
  if (l.includes('mayo')) return '/images/dishes/mayonnaise.jpg';
  if (l.includes('tamarind')) return '/images/dishes/tamarind-chutney.jpg';
  if (l.includes('coconut')) return '/images/dishes/coconut-chutney.jpg';
  if (l.includes('tomato')) return '/images/dishes/marinara.jpg';
  if (l.includes('caramel')) return '/images/dishes/salted-caramel.jpg';
  if (l.includes('chocolate') || l.includes('cocoa')) return '/images/babka.jpg';
  if (l.includes('flour') || l.includes('yeast') || l.includes('rosemary')) return '/images/focaccia.jpg';
  if (l.includes('butter') || l.includes('sage')) return '/images/ravioli.jpg';
  if (l.includes('potato') || l.includes('gnocchi')) return '/images/dishes/roasted-potatoes.jpg';
  if (l.includes('corn')) return '/images/cornbread.jpg';
  if (l.includes('cheese') || l.includes('parmesan') || l.includes('pecorino')) return '/images/cacio-e-pepe.jpg';
  if (category === 'Produce') return '/images/dishes/salad.jpg';
  if (category === 'Proteins') return '/images/dishes/grilled-steak.jpg';
  if (category === 'Dairy & Eggs') return '/images/brioche.jpg';
  if (category === 'Grains & Legumes') return '/images/dishes/bread-loaf.jpg';
  if (category === 'Sauces & Oils') return '/images/dishes/vinaigrette.jpg';
  return fallback || '/images/dishes/salsa.jpg';
}

export function IngredientsDirectory({ onAddGrocery, onJumpToRecipes }: IngredientsDirectoryProps) {
  const [recipes, setRecipes] = useState<LibraryRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'count' | 'az' | 'fewest'>('count');
  const [commonOnly, setCommonOnly] = useState(false);
  const [selected, setSelected] = useState<IngredientStat | null>(null);
  const [addedKey, setAddedKey] = useState('');

  useEffect(() => {
    fetch('/data/library-recipes.json')
      .then((res) => res.json() as Promise<LibraryRecipe[]>)
      .then((data) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const allIngredients = useMemo<IngredientStat[]>(() => {
    const map = new Map<string, { count: number; sample: LibraryRecipe[] }>();
    for (const r of recipes) {
      const seenInRecipe = new Set<string>();
      for (const rawIng of r.ingredients) {
        const clean = normalizeIngredient(rawIng);
        if (!clean || seenInRecipe.has(clean)) continue;
        seenInRecipe.add(clean);
        const existing = map.get(clean);
        if (existing) {
          existing.count += 1;
          if (existing.sample.length < 6) existing.sample.push(r);
        } else {
          map.set(clean, { count: 1, sample: [r] });
        }
      }
    }
    return Array.from(map.entries())
      .filter(([, v]) => v.count >= 2)
      .map(([name, v]) => ({
        name,
        count: v.count,
        category: classifyIngredient(name),
        sampleRecipes: v.sample,
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allIngredients.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (commonOnly && item.count < 25) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortBy === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'fewest') return [...list].sort((a, b) => a.count - b.count);
    return list;
  }, [allIngredients, category, commonOnly, sortBy, query]);

  const handleAdd = (name: string) => {
    onAddGrocery(name);
    setAddedKey(name);
    window.setTimeout(() => setAddedKey(''), 1800);
  };

  return (
    <section className="page-section view-enter">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2>Ingredients Index</h2>
            <p className="section-desc">
              Every ingredient across all 6,000 recipes, organized by pantry category. Tap any
              ingredient to add it to your grocery list or preview dishes that use it.
            </p>
          </div>
          {!loading && (
            <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--accent)' }} className="tabular">
              {filtered.length} of {allIngredients.length} ingredients
            </div>
          )}
        </div>

        <div className="chip-wrap" style={{ marginBottom: 16 }} role="group" aria-label="Ingredient categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-btn ${category === cat ? 'selected' : ''}`}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-toolbar glass-panel" style={{ marginBottom: 24 }}>
          <div className="search-field">
            <Search size={17} aria-hidden="true" />
            <label htmlFor="ing-dir-search" className="sr-only">
              Search ingredients
            </label>
            <input
              id="ing-dir-search"
              type="text"
              className="input"
              placeholder="Search ingredients (e.g. garlic, miso, paneer, saffron)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label htmlFor="ing-sort" className="filter-label">Sort</label>
            <select id="ing-sort" className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
              <option value="count">Most Used</option>
              <option value="az">Name A-Z</option>
              <option value="fewest">Rare First</option>
            </select>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${commonOnly ? 'btn-primary' : 'btn-secondary'}`}
            aria-pressed={commonOnly}
            onClick={() => setCommonOnly((p) => !p)}
          >
            Pantry Staples (25+)
          </button>
          {query && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQuery('')}>
              <X size={14} aria-hidden="true" />
              Clear
            </button>
          )}
        </div>

        {loading ? (
          <div className="panel-card" style={{ padding: 48, textAlign: 'center' }} role="status">
            <Carrot size={28} aria-hidden="true" style={{ color: 'var(--accent)', marginBottom: 10 }} />
            <h3 style={{ fontSize: '1.3rem' }}>Indexing ingredients across 6,000 recipes...</h3>
          </div>
        ) : (
          <div className={selected ? 'ingredients-split' : undefined}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 12 }}>
              {filtered.slice(0, 180).map((item) => {
                const isSelected = selected?.name === item.name;
                const justAdded = addedKey === item.name;
                return (
                  <div
                    key={item.name}
                    className="panel-card"
                    style={{
                      padding: 14,
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                      background: isSelected ? 'var(--surface-elevated)' : 'var(--surface)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}
                    >
                      <img
                        src={matchItemPhoto(item.name, item.category, item.sampleRecipes[0]?.image ?? undefined)}
                        alt={item.name}
                        width={400}
                        height={240}
                        loading="lazy"
                        style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 12 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{item.name}</div>
                        <div style={{ fontSize: '0.73rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--accent)', marginBottom: 6 }}>
                          {item.category}
                        </div>
                        <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                          {describeIngredient(item.name, item.category)}
                        </p>
                      </div>
                    </button>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '4px 10px', minHeight: 32, fontSize: '0.78rem' }}
                        onClick={() => handleAdd(item.name)}
                      >
                        {justAdded ? <Check size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
                        {justAdded ? 'Added' : 'List'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 8px', minHeight: 32, fontSize: '0.78rem' }}
                        onClick={() => setSelected(item)}
                      >
                        Dishes
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {selected && (
              <aside className="panel-card" style={{ position: 'sticky', top: 86 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)' }}>
                      {selected.category}
                    </div>
                    <h3 style={{ fontSize: '1.35rem' }}>{selected.name}</h3>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      Found in <strong className="tabular">{selected.count}</strong> recipes
                    </div>
                  </div>
                  <button type="button" className="icon-btn" onClick={() => setSelected(null)} aria-label="Close ingredient panel">
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%', marginBottom: 16 }}
                  onClick={() => handleAdd(selected.name)}
                >
                  <Plus size={15} aria-hidden="true" />
                  Add &ldquo;{selected.name}&rdquo; to Grocery List
                </button>

                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Sample Dishes Using {selected.name}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                  {selected.sampleRecipes.map((sr) => (
                    <div key={sr.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 8, borderRadius: 'var(--radius-sm)', background: 'var(--surface-alt)' }}>
                      <img src={sr.image ?? '/images/focaccia.jpg'} alt="" width={48} height={48} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.84rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {sr.title}
                        </div>
                        <DifficultyBadge level={sr.difficulty} />
                      </div>
                    </div>
                  ))}
                </div>
                <button type="button" className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={onJumpToRecipes}>
                  Explore All Recipes
                </button>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
