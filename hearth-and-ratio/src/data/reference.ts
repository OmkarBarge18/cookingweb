import type { FlavorEntry } from '../types';

export const FLAVOR_ENTRIES: FlavorEntry[] = [
  {
    id: 'tomatoes',
    ingredient: 'Tomatoes',
    category: 'Produce & Base',
    profile: 'Bright, sweet-acidic, rich in natural glutamates',
    essential: ['Salt', 'Olive oil', 'Basil', 'Garlic', 'Onion'],
    classic: ['Butter', 'Parmigiano-Reggiano', 'Red pepper flakes', 'Feta'],
    bold: ['Honey', 'Miso', 'Cinnamon', 'Cardamom', 'Smoked paprika'],
    acidBoost: 'Sherry vinegar or balsamic right off the heat',
    fatPartner: 'Cold unsalted butter or fruity extra-virgin olive oil',
    sourceNote: 'Marcella Hazan proves fat plus gentle evaporation unlocks sweetness without needing sugar.',
    relatedRecipeIds: ['tomato-onion-butter', 'spicy-honey-shakshuka', 'neapolitan-pizza'],
  },
  {
    id: 'beef',
    ingredient: 'Beef (Ribeye & Ground)',
    category: 'Protein',
    profile: 'Deep savory iron, rendered richness, smoky Maillard potential',
    essential: ['Coarse kosher salt', 'Black pepper', 'Hardwood smoke', 'Garlic'],
    classic: ['Thyme', 'Rosemary', 'Red wine', 'Butter', 'Mushrooms'],
    bold: ['Pixian doubanjiang', 'Sichuan pepper', 'Nutmeg', 'Coffee rub'],
    acidBoost: 'Splash of Chinkiang vinegar or squeeze of charred lemon',
    fatPartner: 'Browned foaming butter or beef tallow',
    sourceNote: 'Franklin Barbecue targets 275°F for steady bark formation and full intramuscular fat rendering.',
    relatedRecipeIds: ['ember-ribeye'],
  },
  {
    id: 'butter',
    ingredient: 'Butter & Brown Butter',
    category: 'Fat & Dairy',
    profile: 'Rounded milk sweetness, toasted hazelnut aroma when browned',
    essential: ['Salt', 'Fresh herbs', 'Flour', 'Black pepper'],
    classic: ['Sage', 'Butternut squash', 'Garlic', 'Lemon zest', 'Chives'],
    bold: ['Miso', 'Star anise', 'Dark chocolate', 'Soy sauce'],
    acidBoost: 'Fresh lemon juice cuts toasted butter heaviness',
    fatPartner: 'Self-sufficient base; emulsify with starchy pasta water',
    sourceNote: 'Samin Nosrat highlights butter’s unique dual role as flavor enhancer and tenderizer.',
    relatedRecipeIds: ['squash-ravioli', 'herb-garlic-brioche', 'tomato-onion-butter'],
  },
  {
    id: 'rosemary',
    ingredient: 'Rosemary',
    category: 'Aromatics & Herbs',
    profile: 'Resinous, piney, woody citrus backbone',
    essential: ['Olive oil', 'Flaky sea salt', 'Garlic', 'Bread dough'],
    classic: ['Potatoes', 'Lemon', 'Roast chicken', 'White beans'],
    bold: ['Dark honey', 'Apricot', 'Grapefruit', 'Sea-salt caramel'],
    acidBoost: 'Lemon peel or white wine vinegar',
    fatPartner: 'Infuse gently in warm olive oil or melted butter',
    sourceNote: 'Add hardy needles early so fat extracts volatile pine oils across the whole dish.',
    relatedRecipeIds: ['rosemary-focaccia', 'ember-ribeye'],
  },
  {
    id: 'parmesan',
    ingredient: 'Parmigiano & Pecorino',
    category: 'Fat & Dairy',
    profile: 'Crystalline umami, sharp nutty salinity',
    essential: ['Black pepper', 'Starchy pasta water', 'Olive oil'],
    classic: ['Tomato sauce', 'Butternut squash', 'Butter', 'Fresh pasta'],
    bold: ['Aged balsamic', 'Pear', 'Honey', 'Chili crisp'],
    acidBoost: 'Lemon zest balances dense aged proteins',
    fatPartner: 'Starchy boiling water forms silky emulsion off heat',
    sourceNote: 'Off-heat mixing stops casein proteins from seizing into clumps.',
    relatedRecipeIds: ['cacio-e-pepe', 'squash-ravioli', 'tomato-onion-butter'],
  },
  {
    id: 'chocolate',
    ingredient: 'Bittersweet Chocolate',
    category: 'Sweet & Baking',
    profile: 'Roasted cocoa bitterness, deep fruit & vanilla notes',
    essential: ['Flaky salt', 'Butter', 'Sugar', 'Vanilla'],
    classic: ['Espresso', 'Cinnamon', 'Hazelnut', 'Orange zest'],
    bold: ['Black pepper', 'Chili flake', 'Tahini', 'Cardamom'],
    acidBoost: 'Pinch of espresso or sour cream brightens cocoa',
    fatPartner: 'Room-temp butter carries cocoa aroma smoothly',
    sourceNote: 'Salt amplifies perceived chocolate depth more effectively than extra sugar.',
    relatedRecipeIds: ['babka-trio'],
  },
  {
    id: 'black-pepper',
    ingredient: 'Black & Sichuan Pepper',
    category: 'Spices',
    profile: 'Warm woody heat (black pepper) or citrusy numbing ma (Sichuan)',
    essential: ['Salt', 'Oil or butter', 'Fresh crack at finish'],
    classic: ['Pecorino Romano', 'Ribeye', 'Pasta', 'Scallions'],
    bold: ['Strawberries', 'Dark chocolate', 'Chinkiang vinegar', 'Honey'],
    acidBoost: 'Rice vinegar or bright citrus wakes numbing aromatics',
    fatPartner: 'Bloom gently in warm oil or foaming butter',
    sourceNote: 'Fuchsia Dunlop explains how Sichuan pepper numbs lips to invite layered chili heat.',
    relatedRecipeIds: ['cacio-e-pepe', 'ember-ribeye'],
  },
];

export const TEMP_GUIDE = [
  { item: 'Beef / Steak (Rare)', f: 125, c: 52, note: 'Cool red center, pull at 120°F for carryover' },
  { item: 'Beef / Steak (Medium-Rare)', f: 130, c: 54, note: 'Franklin Steak sweet spot for marbled ribeye' },
  { item: 'Beef / Steak (Medium)', f: 140, c: 60, note: 'Warm pink center with rendered fat' },
  { item: 'Pork Chops & Roasts', f: 145, c: 63, note: 'Juicy and safe after a 3-minute rest' },
  { item: 'Chicken Breast', f: 155, c: 68, note: 'Tender; carryover reaches 160°F during rest' },
  { item: 'Chicken Thighs & Legs', f: 175, c: 79, note: 'Collagen melts smoothly for silkier texture' },
  { item: 'Enriched Bread (Brioche / Babka)', f: 190, c: 88, note: 'Fully set custard-rich crumb without doughiness' },
  { item: 'Lean Bread (Focaccia / Bagels)', f: 205, c: 96, note: 'Crisp hollow crust when tapped underneath' },
  { item: 'Smoker Sweet Spot (Brisket & Ribs)', f: 275, c: 135, note: 'Franklin default for clean bark and fat render' },
];

export const DENSITY_TABLE = [
  { name: 'All-Purpose Flour', gramsPerCup: 125 },
  { name: 'Bread Flour', gramsPerCup: 127 },
  { name: 'Whole-Wheat Flour', gramsPerCup: 120 },
  { name: 'Granulated Sugar', gramsPerCup: 200 },
  { name: 'Yellow Cornmeal', gramsPerCup: 140 },
  { name: 'Unsalted Butter', gramsPerCup: 227 },
  { name: 'Water / Milk / Buttermilk', gramsPerCup: 240 },
  { name: 'Olive Oil', gramsPerCup: 216 },
  { name: 'Kosher Salt (Diamond)', gramsPerCup: 140 },
  { name: 'Honey / Barley Malt', gramsPerCup: 340 },
];

export const CORE_RATIOS = [
  { name: 'Classic Vinaigrette', ratio: '3 : 1', detail: '3 parts olive oil to 1 part acid (vinegar/citrus), salted to taste' },
  { name: 'Lean Bread Dough', ratio: '5 : 3', detail: '5 parts flour to 3 parts water (60% hydration) + 2% salt, 1% yeast' },
  { name: 'High-Hydration Focaccia', ratio: '5 : 4', detail: '5 parts bread flour to 4 parts water (80% hydration) for open crumb' },
  { name: 'Fresh Egg Pasta', ratio: '3 : 2', detail: '3 parts flour to 2 parts whole egg by weight (approx. 100g per egg)' },
  { name: 'NY Bagel Dough', ratio: '2 : 1', detail: '2 parts high-protein flour to 1 part water (50% hydration) for chew' },
  { name: 'Dashi Foundation', ratio: '100 : 2 : 2', detail: '100 parts water to 2 parts dried konbu and 2 parts bonito flakes' },
];

export const REFERENCE_LIBRARY = [
  { title: 'Basics with Babish', author: 'Andrew Rea', focus: 'Troubleshooting & core formulas' },
  { title: 'Essentials of Classic Italian Cooking', author: 'Marcella Hazan', focus: 'Tomato sauces, ragù & pasta craft' },
  { title: 'Salt, Fat, Acid, Heat', author: 'Samin Nosrat', focus: 'Four-element flavor balance' },
  { title: 'The Food Lab', author: 'J. Kenji López-Alt', focus: 'Precision temps, mass & science' },
  { title: 'The Food of Sichuan', author: 'Fuchsia Dunlop', focus: 'Mala spice, aromatics & wok heat' },
  { title: 'Japanese Cooking: A Simple Art', author: 'Shizuo Tsuji', focus: 'Dashi, seasonality & restraint' },
  { title: 'The Franklin Barbecue Collection', author: 'Aaron Franklin & Jordan Mackay', focus: 'Live fire, 275°F smoking & steaks' },
  { title: 'The Professional Pastry Chef', author: 'Gordon Rock', focus: 'Biscuits, Danish lamination & doughs' },
  { title: 'The Flavor Bible', author: 'Karen Page & Andrew Dornenburg', focus: 'Ingredient affinity pairings' },
  { title: "Maangchi's Big Book of Korean Cooking", author: 'Maangchi', focus: 'Everyday Korean fermentation & stews' },
];

export const PANTRY_PRESETS: Record<string, string[]> = {
  'Weeknight Pasta': ['pasta', 'butter', 'tomatoes', 'onion', 'salt', 'parmesan', 'black pepper'],
  'Weekend Baking': ['flour', 'water', 'yeast', 'salt', 'olive oil', 'rosemary', 'butter'],
  'Brunch & Cast Iron': ['eggs', 'tomatoes', 'onion', 'pepper', 'garlic', 'cheese', 'cornmeal', 'buttermilk'],
  'Live Fire & Herbs': ['beef', 'salt', 'black pepper', 'rosemary', 'butter', 'garlic', 'herbs'],
};

export const ALL_PANTRY_ITEMS = [
  { key: 'flour', label: 'Flour' },
  { key: 'water', label: 'Water' },
  { key: 'yeast', label: 'Yeast' },
  { key: 'salt', label: 'Salt' },
  { key: 'olive oil', label: 'Olive Oil' },
  { key: 'butter', label: 'Butter' },
  { key: 'eggs', label: 'Eggs' },
  { key: 'milk', label: 'Milk' },
  { key: 'buttermilk', label: 'Buttermilk' },
  { key: 'cream', label: 'Heavy Cream' },
  { key: 'tomatoes', label: 'Tomatoes' },
  { key: 'onion', label: 'Onion' },
  { key: 'garlic', label: 'Garlic' },
  { key: 'pepper', label: 'Bell Pepper' },
  { key: 'pasta', label: 'Pasta' },
  { key: 'parmesan', label: 'Parmesan / Pecorino' },
  { key: 'cheese', label: 'Feta / Mozz / Blue' },
  { key: 'black pepper', label: 'Black Pepper' },
  { key: 'rosemary', label: 'Rosemary' },
  { key: 'basil', label: 'Fresh Basil' },
  { key: 'herbs', label: 'Parsley / Sage / Chives' },
  { key: 'cornmeal', label: 'Cornmeal' },
  { key: 'potato', label: 'Gnocchi / Potato' },
  { key: 'squash', label: 'Butternut Squash' },
  { key: 'beef', label: 'Beef / Ribeye' },
  { key: 'chocolate', label: 'Dark Chocolate' },
  { key: 'sugar', label: 'Sugar' },
  { key: 'honey', label: 'Honey / Malt Syrup' },
  { key: 'cinnamon', label: 'Cocoa / Cinnamon' },
  { key: 'nutmeg', label: 'Nutmeg' },
  { key: 'baking powder', label: 'Baking Powder' },
  { key: 'baking soda', label: 'Baking Soda' },
];

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function formatAmount(val: number): string {
  if (!Number.isFinite(val)) return '';
  if (val >= 10) return Math.round(val).toString();
  const whole = Math.floor(val);
  const rem = val - whole;
  const fracs: Array<[number, string]> = [
    [0.125, '1/8'],
    [0.25, '1/4'],
    [0.333, '1/3'],
    [0.5, '1/2'],
    [0.666, '2/3'],
    [0.75, '3/4'],
    [0.875, '7/8'],
  ];
  for (const [target, sym] of fracs) {
    if (Math.abs(rem - target) < 0.06) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(1).replace(/\.0$/, '');
}

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes < 60) return `${totalMinutes} min`;
  if (totalMinutes >= 1440) {
    const days = Math.round(totalMinutes / 1440);
    return `${days}d ferment`;
  }
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}
