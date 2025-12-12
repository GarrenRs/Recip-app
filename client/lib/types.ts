export interface Ingredient {
  id: string;
  nameEn: string;
  nameAr: string;
  confidence: number;
  quantity: string;
  category: IngredientCategory;
}

export type IngredientCategory =
  | "vegetable"
  | "protein"
  | "dairy"
  | "grain"
  | "spice"
  | "condiment"
  | "fruit"
  | "other";

export interface Recipe {
  id: string;
  titleEn: string;
  titleAr: string;
  cuisineTag: string;
  countryCode: string;
  matchScore: number;
  estimatedCost: {
    value: number;
    currency: string;
  };
  prepTimeMinutes: number;
  difficulty: "easy" | "medium" | "hard";
  ingredients: RecipeIngredient[];
  instructions: RecipeInstruction[];
  nutritionPerServing: {
    calories: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  servings: number;
  shoppingSuggestions: ShoppingSuggestion[];
  substitutions: Substitution[];
  imageUrl?: string;
}

export interface RecipeIngredient {
  nameEn: string;
  nameAr: string;
  quantity: string;
  baseQuantity: number;
  unit: string;
  available: boolean;
}

export interface RecipeInstruction {
  step: number;
  textEn: string;
  textAr: string;
}

export interface ShoppingSuggestion {
  nameEn: string;
  nameAr: string;
  estimatedPrice: number;
  currency: string;
}

export interface Substitution {
  original: string;
  substitute: string;
  originalAr: string;
  substituteAr: string;
}

export interface ShoppingItem {
  id: string;
  nameEn: string;
  nameAr: string;
  quantity: string;
  estimatedPrice: number;
  currency: string;
  purchased: boolean;
  recipeId?: string;
}

export interface SavedRecipe {
  recipe: Recipe;
  savedAt: string;
  usedIngredients: Ingredient[];
}

export interface UserSettings {
  country: string;
  currency: string;
  language: "ar" | "en";
  defaultServings: number;
  dietaryPreferences: DietaryPreference[];
  allergies: string[];
  budget: "low" | "medium" | "high";
  geminiEnabled: boolean;
  saveHistory: boolean;
  hasSeenOnboarding: boolean;
}

export type DietaryPreference =
  | "halal"
  | "vegan"
  | "vegetarian"
  | "glutenFree"
  | "dairyFree";

export interface AnalysisResult {
  ingredients: Ingredient[];
  rawText?: string;
  processingTime?: number;
}

export const defaultSettings: UserSettings = {
  country: "DZ",
  currency: "DZD",
  language: "ar",
  defaultServings: 4,
  dietaryPreferences: ["halal"],
  allergies: [],
  budget: "medium",
  geminiEnabled: false,
  saveHistory: true,
  hasSeenOnboarding: false,
};

export const currencySymbols: Record<string, string> = {
  DZD: "د.ج",
  EGP: "ج.م",
  SAR: "ر.س",
  MAD: "د.م",
  TND: "د.ت",
  LBP: "ل.ل",
  SYP: "ل.س",
  JOD: "د.أ",
  IQD: "د.ع",
  AED: "د.إ",
  USD: "$",
  EUR: "€",
};

export const countryCurrencies: Record<string, string> = {
  DZ: "DZD",
  EG: "EGP",
  SA: "SAR",
  MA: "MAD",
  TN: "TND",
  LB: "LBP",
  SY: "SYP",
  JO: "JOD",
  IQ: "IQD",
  AE: "AED",
};
