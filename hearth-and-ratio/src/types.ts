export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';

export type ThemeId =
  | 'terracotta'
  | 'sage'
  | 'ocean'
  | 'saffron'
  | 'plum'
  | 'ios-light'
  | 'oneui-light'
  | 'dark'
  | 'midnight'
  | 'espresso'
  | 'ios-dark'
  | 'oneui-dark'
  | 'obsidian';

export type ViewId = 'recipes' | 'library' | 'ingredients' | 'sauces' | 'sides' | 'fitness' | 'flavor' | 'pantry' | 'tools' | 'planner';

export interface MacroProfile {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servings?: number;
  tags: string[];
}

export interface LoggedMeal {
  id: string;
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  time: string;
}

export interface LibraryRecipe {
  id: string;
  title: string;
  cuisine: string;
  difficulty: Difficulty;
  sourceBook: string;
  author: string;
  summary: string;
  yieldText: string;
  totalMinutes: number;
  image: string | null;
  ingredients: string[];
  steps: string[];
  troubleshooting: TroubleshootingItem[];
  macros?: MacroProfile;
  mealType?: string;
  isVegetarian?: boolean;
  isDairyFree?: boolean;
  isGlutenFree?: boolean;
}

export interface IngredientItem {
  name: string;
  amount: number;
  unit: string;
  metricAmount: number;
  metricUnit: string;
  pantryKey: string;
  note?: string;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  timerSeconds?: number;
  timerLabel?: string;
  tempHint?: string;
}

export interface TroubleshootingItem {
  issue: string;
  fix: string;
}

export interface ElementBalance {
  salt: number;
  fat: number;
  acid: number;
  heat: number;
}

export interface Recipe {
  id: string;
  title: string;
  cuisine: string;
  difficulty: Difficulty;
  sourceBook: string;
  author: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  servings: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
  dietary: string[];
  tags: string[];
  equipment: string[];
  targetTemp?: string;
  balance: ElementBalance;
  ingredients: IngredientItem[];
  steps: RecipeStep[];
  troubleshooting: TroubleshootingItem[];
  scienceNote: string;
  pairingSuggestion: string;
}

export interface FlavorEntry {
  id: string;
  ingredient: string;
  category: string;
  profile: string;
  essential: string[];
  classic: string[];
  bold: string[];
  acidBoost: string;
  fatPartner: string;
  sourceNote: string;
  relatedRecipeIds: string[];
}

export interface ActiveTimer {
  id: string;
  label: string;
  remainingSeconds: number;
  totalSeconds: number;
  paused: boolean;
  done: boolean;
}

export interface GroceryItem {
  id: string;
  text: string;
  checked: boolean;
  fromRecipe?: string;
}

export interface MealPlanSlot {
  day: string;
  recipeId: string | null;
}
