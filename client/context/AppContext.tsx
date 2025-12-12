import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Ingredient,
  Recipe,
  ShoppingItem,
  SavedRecipe,
  UserSettings,
  defaultSettings,
  countryCurrencies,
} from "@/lib/types";
import { setLanguage } from "@/lib/i18n";

interface AppState {
  settings: UserSettings;
  ingredients: Ingredient[];
  currentRecipes: Recipe[];
  shoppingList: ShoppingItem[];
  savedRecipes: SavedRecipe[];
  isLoading: boolean;
  hasLoadedFromStorage: boolean;
}

type AppAction =
  | { type: "SET_SETTINGS"; payload: Partial<UserSettings> }
  | { type: "SET_INGREDIENTS"; payload: Ingredient[] }
  | { type: "ADD_INGREDIENT"; payload: Ingredient }
  | { type: "UPDATE_INGREDIENT"; payload: { id: string; updates: Partial<Ingredient> } }
  | { type: "REMOVE_INGREDIENT"; payload: string }
  | { type: "CLEAR_INGREDIENTS" }
  | { type: "SET_CURRENT_RECIPES"; payload: Recipe[] }
  | { type: "ADD_SHOPPING_ITEM"; payload: ShoppingItem }
  | { type: "UPDATE_SHOPPING_ITEM"; payload: { id: string; updates: Partial<ShoppingItem> } }
  | { type: "REMOVE_SHOPPING_ITEM"; payload: string }
  | { type: "CLEAR_SHOPPING_LIST" }
  | { type: "SET_SHOPPING_LIST"; payload: ShoppingItem[] }
  | { type: "SAVE_RECIPE"; payload: SavedRecipe }
  | { type: "REMOVE_SAVED_RECIPE"; payload: string }
  | { type: "SET_SAVED_RECIPES"; payload: SavedRecipe[] }
  | { type: "CLEAR_ALL_DATA" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "LOAD_FROM_STORAGE"; payload: Partial<AppState> };

const initialState: AppState = {
  settings: defaultSettings,
  ingredients: [],
  currentRecipes: [],
  shoppingList: [],
  savedRecipes: [],
  isLoading: true,
  hasLoadedFromStorage: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_SETTINGS":
      const newSettings = { ...state.settings, ...action.payload };
      if (action.payload.country && !action.payload.currency) {
        newSettings.currency = countryCurrencies[action.payload.country] || state.settings.currency;
      }
      return { ...state, settings: newSettings };
    
    case "SET_INGREDIENTS":
      return { ...state, ingredients: action.payload };
    
    case "ADD_INGREDIENT":
      return { ...state, ingredients: [...state.ingredients, action.payload] };
    
    case "UPDATE_INGREDIENT":
      return {
        ...state,
        ingredients: state.ingredients.map((ing) =>
          ing.id === action.payload.id ? { ...ing, ...action.payload.updates } : ing
        ),
      };
    
    case "REMOVE_INGREDIENT":
      return {
        ...state,
        ingredients: state.ingredients.filter((ing) => ing.id !== action.payload),
      };
    
    case "CLEAR_INGREDIENTS":
      return { ...state, ingredients: [] };
    
    case "SET_CURRENT_RECIPES":
      return { ...state, currentRecipes: action.payload };
    
    case "ADD_SHOPPING_ITEM":
      const existingItem = state.shoppingList.find(
        (item) => item.nameEn.toLowerCase() === action.payload.nameEn.toLowerCase()
      );
      if (existingItem) {
        return state;
      }
      return { ...state, shoppingList: [...state.shoppingList, action.payload] };
    
    case "UPDATE_SHOPPING_ITEM":
      return {
        ...state,
        shoppingList: state.shoppingList.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        ),
      };
    
    case "REMOVE_SHOPPING_ITEM":
      return {
        ...state,
        shoppingList: state.shoppingList.filter((item) => item.id !== action.payload),
      };
    
    case "CLEAR_SHOPPING_LIST":
      return { ...state, shoppingList: [] };
    
    case "SET_SHOPPING_LIST":
      return { ...state, shoppingList: action.payload };
    
    case "SAVE_RECIPE":
      const exists = state.savedRecipes.some((sr) => sr.recipe.id === action.payload.recipe.id);
      if (exists) {
        return state;
      }
      return { ...state, savedRecipes: [action.payload, ...state.savedRecipes] };
    
    case "REMOVE_SAVED_RECIPE":
      return {
        ...state,
        savedRecipes: state.savedRecipes.filter((sr) => sr.recipe.id !== action.payload),
      };
    
    case "SET_SAVED_RECIPES":
      return { ...state, savedRecipes: action.payload };
    
    case "CLEAR_ALL_DATA":
      return {
        ...initialState,
        settings: { ...defaultSettings, hasSeenOnboarding: true },
        isLoading: false,
        hasLoadedFromStorage: true,
      };
    
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    
    case "LOAD_FROM_STORAGE":
      return {
        ...state,
        ...action.payload,
        isLoading: false,
        hasLoadedFromStorage: true,
      };
    
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  updateSettings: (settings: Partial<UserSettings>) => void;
  addIngredient: (ingredient: Ingredient) => void;
  removeIngredient: (id: string) => void;
  updateIngredient: (id: string, updates: Partial<Ingredient>) => void;
  clearIngredients: () => void;
  setCurrentRecipes: (recipes: Recipe[]) => void;
  addToShoppingList: (item: ShoppingItem) => void;
  toggleShoppingItem: (id: string) => void;
  removeFromShoppingList: (id: string) => void;
  clearShoppingList: () => void;
  saveRecipe: (recipe: Recipe, ingredients: Ingredient[]) => void;
  removeSavedRecipe: (recipeId: string) => void;
  clearAllData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  SETTINGS: "@ai_ingredients_settings",
  SHOPPING_LIST: "@ai_ingredients_shopping",
  SAVED_RECIPES: "@ai_ingredients_recipes",
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadFromStorage();
  }, []);

  useEffect(() => {
    if (state.hasLoadedFromStorage) {
      saveToStorage();
    }
  }, [state.settings, state.shoppingList, state.savedRecipes, state.hasLoadedFromStorage]);

  useEffect(() => {
    setLanguage(state.settings.language);
  }, [state.settings.language]);

  async function loadFromStorage() {
    try {
      const [settingsJson, shoppingJson, recipesJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
        AsyncStorage.getItem(STORAGE_KEYS.SHOPPING_LIST),
        AsyncStorage.getItem(STORAGE_KEYS.SAVED_RECIPES),
      ]);

      const settings = settingsJson ? JSON.parse(settingsJson) : defaultSettings;
      const shoppingList = shoppingJson ? JSON.parse(shoppingJson) : [];
      const savedRecipes = recipesJson ? JSON.parse(recipesJson) : [];

      dispatch({
        type: "LOAD_FROM_STORAGE",
        payload: {
          settings: { ...defaultSettings, ...settings },
          shoppingList,
          savedRecipes,
        },
      });
    } catch (error) {
      console.error("Failed to load from storage:", error);
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function saveToStorage() {
    try {
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings)),
        AsyncStorage.setItem(STORAGE_KEYS.SHOPPING_LIST, JSON.stringify(state.shoppingList)),
        AsyncStorage.setItem(STORAGE_KEYS.SAVED_RECIPES, JSON.stringify(state.savedRecipes)),
      ]);
    } catch (error) {
      console.error("Failed to save to storage:", error);
    }
  }

  function updateSettings(settings: Partial<UserSettings>) {
    dispatch({ type: "SET_SETTINGS", payload: settings });
  }

  function addIngredient(ingredient: Ingredient) {
    dispatch({ type: "ADD_INGREDIENT", payload: ingredient });
  }

  function removeIngredient(id: string) {
    dispatch({ type: "REMOVE_INGREDIENT", payload: id });
  }

  function updateIngredient(id: string, updates: Partial<Ingredient>) {
    dispatch({ type: "UPDATE_INGREDIENT", payload: { id, updates } });
  }

  function clearIngredients() {
    dispatch({ type: "CLEAR_INGREDIENTS" });
  }

  function setCurrentRecipes(recipes: Recipe[]) {
    dispatch({ type: "SET_CURRENT_RECIPES", payload: recipes });
  }

  function addToShoppingList(item: ShoppingItem) {
    dispatch({ type: "ADD_SHOPPING_ITEM", payload: item });
  }

  function toggleShoppingItem(id: string) {
    const item = state.shoppingList.find((i) => i.id === id);
    if (item) {
      dispatch({
        type: "UPDATE_SHOPPING_ITEM",
        payload: { id, updates: { purchased: !item.purchased } },
      });
    }
  }

  function removeFromShoppingList(id: string) {
    dispatch({ type: "REMOVE_SHOPPING_ITEM", payload: id });
  }

  function clearShoppingList() {
    dispatch({ type: "CLEAR_SHOPPING_LIST" });
  }

  function saveRecipe(recipe: Recipe, ingredients: Ingredient[]) {
    const savedRecipe: SavedRecipe = {
      recipe,
      savedAt: new Date().toISOString(),
      usedIngredients: ingredients,
    };
    dispatch({ type: "SAVE_RECIPE", payload: savedRecipe });
  }

  function removeSavedRecipe(recipeId: string) {
    dispatch({ type: "REMOVE_SAVED_RECIPE", payload: recipeId });
  }

  function clearAllData() {
    dispatch({ type: "CLEAR_ALL_DATA" });
    AsyncStorage.multiRemove([
      STORAGE_KEYS.SETTINGS,
      STORAGE_KEYS.SHOPPING_LIST,
      STORAGE_KEYS.SAVED_RECIPES,
    ]).catch(console.error);
  }

  const value: AppContextValue = {
    state,
    dispatch,
    updateSettings,
    addIngredient,
    removeIngredient,
    updateIngredient,
    clearIngredients,
    setCurrentRecipes,
    addToShoppingList,
    toggleShoppingItem,
    removeFromShoppingList,
    clearShoppingList,
    saveRecipe,
    removeSavedRecipe,
    clearAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
