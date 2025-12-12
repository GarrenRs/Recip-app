import React, { useState, useMemo } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";
import { ShoppingItem } from "@/lib/types";
import { scaleRecipe } from "@/lib/recipes";

type RouteProps = RouteProp<AppStackParamList, "RecipeDetail">;
type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function RecipeDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { state, saveRecipe, addToShoppingList } = useApp();

  const initialRecipe = route.params.recipe;
  const [servings, setServings] = useState(initialRecipe.servings);

  const scaledRecipe = useMemo(() => {
    return scaleRecipe(initialRecipe, servings);
  }, [initialRecipe, servings]);

  const isSaved = state.savedRecipes.some((sr) => sr.recipe.id === scaledRecipe.id);

  function handleSaveRecipe() {
    saveRecipe(scaledRecipe, state.ingredients);
  }

  function handleAddToShoppingList() {
    scaledRecipe.shoppingSuggestions.forEach((suggestion) => {
      const item: ShoppingItem = {
        id: `${scaledRecipe.id}-${suggestion.nameEn}-${Date.now()}`,
        nameEn: suggestion.nameEn,
        nameAr: suggestion.nameAr,
        quantity: "1",
        estimatedPrice: suggestion.estimatedPrice,
        currency: suggestion.currency,
        purchased: false,
        recipeId: scaledRecipe.id,
      };
      addToShoppingList(item);
    });
    navigation.navigate("ShoppingList");
  }

  function adjustServings(delta: number) {
    const newServings = servings + delta;
    if (newServings >= 1 && newServings <= 20) {
      setServings(newServings);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText style={[styles.title, isRTL() && styles.rtlText]}>
            {isRTL() ? scaledRecipe.titleAr : scaledRecipe.titleEn}
          </ThemedText>
          <View style={[styles.tagRow, isRTL() && styles.tagRowRTL]}>
            <View style={[styles.badge, { backgroundColor: theme.backgroundSecondary }]}>
              <ThemedText style={styles.badgeText}>{scaledRecipe.countryCode}</ThemedText>
            </View>
            <View style={[styles.badge, { backgroundColor: theme.primary }]}>
              <ThemedText style={[styles.badgeText, { color: "#FFFFFF" }]}>
                {t(`recipes.${scaledRecipe.difficulty}`)}
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.statsCard, { backgroundColor: theme.backgroundSecondary }]}>
          <View style={styles.servingsControl}>
            <ThemedText style={[styles.servingsLabel, isRTL() && styles.rtlText]}>
              {t("recipes.adjustServings")}
            </ThemedText>
            <View style={[styles.servingsButtons, isRTL() && styles.servingsButtonsRTL]}>
              <Pressable
                style={({ pressed }) => [
                  styles.servingsButton,
                  { backgroundColor: theme.backgroundTertiary, opacity: pressed ? 0.7 : 1 },
                ]}
                onPress={() => adjustServings(-1)}
              >
                <Feather name="minus" size={20} color={theme.text} />
              </Pressable>
              <ThemedText style={styles.servingsValue}>{servings}</ThemedText>
              <Pressable
                style={({ pressed }) => [
                  styles.servingsButton,
                  { backgroundColor: theme.backgroundTertiary, opacity: pressed ? 0.7 : 1 },
                ]}
                onPress={() => adjustServings(1)}
              >
                <Feather name="plus" size={20} color={theme.text} />
              </Pressable>
            </View>
          </View>

          <View style={[styles.statsRow, isRTL() && styles.statsRowRTL]}>
            <View style={styles.statItem}>
              <Feather name="clock" size={20} color={theme.primary} />
              <ThemedText style={styles.statValue}>
                {scaledRecipe.prepTimeMinutes}
              </ThemedText>
              <ThemedText style={styles.statLabel}>{t("recipes.minutes")}</ThemedText>
            </View>
            <View style={styles.statItem}>
              <Feather name="activity" size={20} color={theme.primary} />
              <ThemedText style={styles.statValue}>
                {scaledRecipe.nutritionPerServing.calories}
              </ThemedText>
              <ThemedText style={styles.statLabel}>{t("recipes.calories")}</ThemedText>
            </View>
            <View style={styles.statItem}>
              <Feather name="dollar-sign" size={20} color={theme.primary} />
              <ThemedText style={styles.statValue}>
                {scaledRecipe.estimatedCost.value}
              </ThemedText>
              <ThemedText style={styles.statLabel}>{scaledRecipe.estimatedCost.currency}</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("recipes.ingredientsList")}
          </ThemedText>
          {scaledRecipe.ingredients.map((ing, index) => (
            <View
              key={index}
              style={[
                styles.ingredientRow,
                isRTL() && styles.ingredientRowRTL,
                { backgroundColor: theme.backgroundSecondary },
              ]}
            >
              <View
                style={[
                  styles.availabilityDot,
                  { backgroundColor: ing.available ? Colors.light.success : Colors.light.error },
                ]}
              />
              <ThemedText style={[styles.ingredientName, isRTL() && styles.rtlText]}>
                {isRTL() ? ing.nameAr : ing.nameEn}
              </ThemedText>
              <ThemedText style={styles.ingredientQuantity}>{ing.quantity}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("recipes.instructions")}
          </ThemedText>
          {scaledRecipe.instructions.map((instruction) => (
            <View
              key={instruction.step}
              style={[styles.instructionRow, isRTL() && styles.instructionRowRTL]}
            >
              <View style={[styles.stepNumber, { backgroundColor: theme.primary }]}>
                <ThemedText style={styles.stepNumberText}>{instruction.step}</ThemedText>
              </View>
              <ThemedText style={[styles.instructionText, isRTL() && styles.rtlText]}>
                {isRTL() ? instruction.textAr : instruction.textEn}
              </ThemedText>
            </View>
          ))}
        </View>

        {scaledRecipe.substitutions.length > 0 && (
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
              {t("recipes.substitutions")}
            </ThemedText>
            {scaledRecipe.substitutions.map((sub, index) => (
              <View
                key={index}
                style={[styles.substitutionRow, { backgroundColor: theme.backgroundSecondary }]}
              >
                <ThemedText style={[styles.substitutionText, isRTL() && styles.rtlText]}>
                  {isRTL() ? sub.originalAr : sub.original} → {isRTL() ? sub.substituteAr : sub.substitute}
                </ThemedText>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: theme.backgroundDefault,
            paddingBottom: insets.bottom + Spacing.lg,
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.saveButton,
            {
              backgroundColor: isSaved ? Colors.light.success : theme.backgroundSecondary,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handleSaveRecipe}
          disabled={isSaved}
        >
          <Feather
            name={isSaved ? "check" : "bookmark"}
            size={20}
            color={isSaved ? "#FFFFFF" : theme.text}
          />
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.shoppingButton,
            { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={handleAddToShoppingList}
        >
          <Feather name="shopping-cart" size={20} color="#FFFFFF" />
          <ThemedText style={styles.shoppingButtonText}>
            {t("recipes.addToShoppingList")}
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h2,
    marginBottom: Spacing.sm,
  },
  tagRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  tagRowRTL: {
    flexDirection: "row-reverse",
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    ...Typography.small,
    fontWeight: "600",
  },
  statsCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  servingsControl: {
    gap: Spacing.sm,
  },
  servingsLabel: {
    ...Typography.body,
    fontWeight: "500",
  },
  servingsButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  servingsButtonsRTL: {
    flexDirection: "row-reverse",
  },
  servingsButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  servingsValue: {
    ...Typography.h3,
    minWidth: 40,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statsRowRTL: {
    flexDirection: "row-reverse",
  },
  statItem: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  statValue: {
    ...Typography.h4,
  },
  statLabel: {
    ...Typography.caption,
    opacity: 0.7,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h4,
    marginBottom: Spacing.md,
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  ingredientRowRTL: {
    flexDirection: "row-reverse",
  },
  availabilityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  ingredientName: {
    ...Typography.body,
    flex: 1,
  },
  ingredientQuantity: {
    ...Typography.small,
    opacity: 0.7,
  },
  instructionRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  instructionRowRTL: {
    flexDirection: "row-reverse",
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  stepNumberText: {
    ...Typography.body,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  instructionText: {
    ...Typography.body,
    flex: 1,
  },
  substitutionRow: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  substitutionText: {
    ...Typography.body,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  actionButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  saveButton: {
    width: Spacing.buttonHeight,
  },
  shoppingButton: {
    flex: 1,
    flexDirection: "row",
    gap: Spacing.sm,
  },
  shoppingButtonText: {
    ...Typography.body,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  rtlText: {
    textAlign: "right",
  },
});
