import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";
import { Recipe } from "@/lib/types";
import { findMatchingRecipes } from "@/lib/recipes";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
}

function RecipeCard({ recipe, onPress }: RecipeCardProps) {
  const { theme } = useTheme();

  const getDifficultyColor = () => {
    switch (recipe.difficulty) {
      case "easy":
        return Colors.light.success;
      case "medium":
        return Colors.light.warning;
      case "hard":
        return Colors.light.error;
      default:
        return theme.textSecondary;
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.recipeCard,
        { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.9 : 1 },
      ]}
      onPress={onPress}
    >
      <View style={[styles.cardHeader, isRTL() && styles.cardHeaderRTL]}>
        <View style={styles.cardTitleContainer}>
          <ThemedText style={[styles.recipeTitle, isRTL() && styles.rtlText]}>
            {isRTL() ? recipe.titleAr : recipe.titleEn}
          </ThemedText>
          <View style={[styles.tagRow, isRTL() && styles.tagRowRTL]}>
            <View style={[styles.countryBadge, { backgroundColor: theme.backgroundTertiary }]}>
              <ThemedText style={styles.countryText}>{recipe.countryCode}</ThemedText>
            </View>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor() }]}>
              <ThemedText style={styles.difficultyText}>
                {t(`recipes.${recipe.difficulty}`)}
              </ThemedText>
            </View>
          </View>
        </View>
        <View style={[styles.matchScoreContainer, { backgroundColor: theme.primary }]}>
          <ThemedText style={styles.matchScoreText}>{recipe.matchScore}%</ThemedText>
        </View>
      </View>

      <View style={[styles.statsRow, isRTL() && styles.statsRowRTL]}>
        <View style={[styles.statItem, isRTL() && styles.statItemRTL]}>
          <Feather name="clock" size={16} color={theme.textSecondary} />
          <ThemedText style={styles.statText}>
            {recipe.prepTimeMinutes} {t("recipes.minutes")}
          </ThemedText>
        </View>
        <View style={[styles.statItem, isRTL() && styles.statItemRTL]}>
          <Feather name="users" size={16} color={theme.textSecondary} />
          <ThemedText style={styles.statText}>
            {recipe.servings} {t("recipes.servings")}
          </ThemedText>
        </View>
        <View style={[styles.statItem, isRTL() && styles.statItemRTL]}>
          <Feather name="dollar-sign" size={16} color={theme.textSecondary} />
          <ThemedText style={styles.statText}>
            {recipe.estimatedCost.value} {recipe.estimatedCost.currency}
          </ThemedText>
        </View>
      </View>

      <View style={[styles.ingredientPreview, isRTL() && styles.ingredientPreviewRTL]}>
        {recipe.ingredients.slice(0, 4).map((ing, index) => (
          <View
            key={index}
            style={[
              styles.ingredientChip,
              {
                backgroundColor: ing.available
                  ? Colors.light.success + "20"
                  : theme.backgroundTertiary,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.ingredientChipText,
                { color: ing.available ? Colors.light.success : theme.text },
              ]}
            >
              {isRTL() ? ing.nameAr : ing.nameEn}
            </ThemedText>
          </View>
        ))}
        {recipe.ingredients.length > 4 && (
          <View style={[styles.ingredientChip, { backgroundColor: theme.backgroundTertiary }]}>
            <ThemedText style={styles.ingredientChipText}>
              +{recipe.ingredients.length - 4}
            </ThemedText>
          </View>
        )}
      </View>
    </Pressable>
  );
}

export default function RecipeResultsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { state, setCurrentRecipes } = useApp();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateRecipes();
  }, []);

  async function generateRecipes() {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const recipes = findMatchingRecipes(state.ingredients, {
      country: state.settings.country,
      budget: state.settings.budget,
      dietaryPreferences: state.settings.dietaryPreferences,
    });
    
    setCurrentRecipes(recipes);
    setIsLoading(false);
  }

  function handleRecipePress(recipe: Recipe) {
    navigation.navigate("RecipeDetail", { recipe });
  }

  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
        <ThemedText style={styles.loadingText}>{t("common.loading")}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={state.currentRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => handleRecipePress(item)} />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="search" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, isRTL() && styles.rtlText]}>
              {t("recipes.noResults")}
            </ThemedText>
          </View>
        }
        ListHeaderComponent={
          state.ingredients.length > 0 ? (
            <View style={styles.ingredientsSummary}>
              <ThemedText style={[styles.summaryTitle, isRTL() && styles.rtlText]}>
                {t("ingredients.detected")} ({state.ingredients.length})
              </ThemedText>
              <View style={[styles.ingredientsChips, isRTL() && styles.ingredientsChipsRTL]}>
                {state.ingredients.map((ing) => (
                  <View
                    key={ing.id}
                    style={[styles.summaryChip, { backgroundColor: theme.backgroundSecondary }]}
                  >
                    <ThemedText style={styles.summaryChipText}>
                      {isRTL() ? ing.nameAr : ing.nameEn}
                    </ThemedText>
                  </View>
                ))}
              </View>
            </View>
          ) : null
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.lg,
  },
  loadingText: {
    ...Typography.body,
    opacity: 0.7,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  ingredientsSummary: {
    marginBottom: Spacing.lg,
  },
  summaryTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  ingredientsChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  ingredientsChipsRTL: {
    flexDirection: "row-reverse",
  },
  summaryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  summaryChipText: {
    ...Typography.small,
  },
  recipeCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardHeaderRTL: {
    flexDirection: "row-reverse",
  },
  cardTitleContainer: {
    flex: 1,
    gap: Spacing.sm,
  },
  recipeTitle: {
    ...Typography.h4,
  },
  tagRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  tagRowRTL: {
    flexDirection: "row-reverse",
  },
  countryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  countryText: {
    ...Typography.caption,
    fontWeight: "600",
  },
  difficultyBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  difficultyText: {
    ...Typography.caption,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  matchScoreContainer: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  matchScoreText: {
    ...Typography.small,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  statsRowRTL: {
    flexDirection: "row-reverse",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  statItemRTL: {
    flexDirection: "row-reverse",
  },
  statText: {
    ...Typography.small,
    opacity: 0.8,
  },
  ingredientPreview: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.xs,
  },
  ingredientPreviewRTL: {
    flexDirection: "row-reverse",
  },
  ingredientChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  ingredientChipText: {
    ...Typography.caption,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
    gap: Spacing.lg,
  },
  emptyText: {
    ...Typography.body,
    opacity: 0.7,
    textAlign: "center",
  },
  rtlText: {
    textAlign: "right",
  },
});
