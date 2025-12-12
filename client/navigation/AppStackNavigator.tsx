import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";
import { Recipe, Ingredient } from "@/lib/types";

import HomeScreen from "@/screens/HomeScreen";
import CameraScanScreen from "@/screens/CameraScanScreen";
import IngredientEditorScreen from "@/screens/IngredientEditorScreen";
import RecipeResultsScreen from "@/screens/RecipeResultsScreen";
import RecipeDetailScreen from "@/screens/RecipeDetailScreen";
import ShoppingListScreen from "@/screens/ShoppingListScreen";
import HistoryScreen from "@/screens/HistoryScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import OnboardingScreen from "@/screens/OnboardingScreen";

export type AppStackParamList = {
  Home: undefined;
  CameraScan: undefined;
  IngredientEditor: { fromCamera?: boolean };
  RecipeResults: undefined;
  RecipeDetail: { recipe: Recipe };
  ShoppingList: undefined;
  History: undefined;
  Settings: undefined;
  Onboarding: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppStackNavigator() {
  const screenOptions = useScreenOptions();
  const { state } = useApp();

  if (state.isLoading) {
    return null;
  }

  return (
    <Stack.Navigator 
      screenOptions={screenOptions}
      initialRouteName={state.settings.hasSeenOnboarding ? "Home" : "Onboarding"}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CameraScan"
        component={CameraScanScreen}
        options={{ 
          headerShown: false,
          presentation: "fullScreenModal",
        }}
      />
      <Stack.Screen
        name="IngredientEditor"
        component={IngredientEditorScreen}
        options={{
          headerTitle: t("ingredients.title"),
        }}
      />
      <Stack.Screen
        name="RecipeResults"
        component={RecipeResultsScreen}
        options={{
          headerTitle: t("recipes.results"),
        }}
      />
      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{
          headerTitle: t("recipes.title"),
        }}
      />
      <Stack.Screen
        name="ShoppingList"
        component={ShoppingListScreen}
        options={{
          headerTitle: t("shopping.title"),
        }}
      />
      <Stack.Screen
        name="History"
        component={HistoryScreen}
        options={{
          headerTitle: t("history.title"),
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerTitle: t("settings.title"),
          presentation: "modal",
        }}
      />
    </Stack.Navigator>
  );
}
