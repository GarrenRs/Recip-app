import React from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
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
import { SavedRecipe } from "@/lib/types";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

interface SavedRecipeCardProps {
  savedRecipe: SavedRecipe;
  onPress: () => void;
  onDelete: () => void;
}

function SavedRecipeCard({ savedRecipe, onPress, onDelete }: SavedRecipeCardProps) {
  const { theme } = useTheme();
  const recipe = savedRecipe.recipe;
  const savedDate = new Date(savedRecipe.savedAt);
  const formattedDate = savedDate.toLocaleDateString(isRTL() ? "ar" : "en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Pressable
      style={({ pressed }) => [
        styles.recipeCard,
        { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.9 : 1 },
      ]}
      onPress={onPress}
    >
      <View style={[styles.cardContent, isRTL() && styles.cardContentRTL]}>
        <View style={styles.recipeInfo}>
          <ThemedText style={[styles.recipeTitle, isRTL() && styles.rtlText]}>
            {isRTL() ? recipe.titleAr : recipe.titleEn}
          </ThemedText>
          <View style={[styles.recipeStats, isRTL() && styles.recipeStatsRTL]}>
            <ThemedText style={styles.statText}>
              {recipe.prepTimeMinutes} {t("recipes.minutes")}
            </ThemedText>
            <View style={styles.statDot} />
            <ThemedText style={styles.statText}>
              {t(`recipes.${recipe.difficulty}`)}
            </ThemedText>
            <View style={styles.statDot} />
            <ThemedText style={styles.statText}>{recipe.countryCode}</ThemedText>
          </View>
          <ThemedText style={[styles.savedDate, isRTL() && styles.rtlText]}>
            {t("history.savedOn")}: {formattedDate}
          </ThemedText>
        </View>

        <View style={[styles.actions, isRTL() && styles.actionsRTL]}>
          <Pressable
            style={({ pressed }) => [
              styles.deleteButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={(e) => {
              e.stopPropagation();
              onDelete();
            }}
          >
            <Feather name="trash-2" size={18} color={Colors.light.error} />
          </Pressable>
          <Feather
            name={isRTL() ? "chevron-left" : "chevron-right"}
            size={20}
            color={theme.textSecondary}
          />
        </View>
      </View>
    </Pressable>
  );
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { state, removeSavedRecipe } = useApp();

  function handleRecipePress(savedRecipe: SavedRecipe) {
    navigation.navigate("RecipeDetail", { recipe: savedRecipe.recipe });
  }

  function handleDeleteRecipe(recipeId: string) {
    Alert.alert(
      t("history.deleteRecipe"),
      "",
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.delete"),
          style: "destructive",
          onPress: () => removeSavedRecipe(recipeId),
        },
      ]
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={state.savedRecipes}
        keyExtractor={(item) => `${item.recipe.id}-${item.savedAt}`}
        renderItem={({ item }) => (
          <SavedRecipeCard
            savedRecipe={item}
            onPress={() => handleRecipePress(item)}
            onDelete={() => handleDeleteRecipe(item.recipe.id)}
          />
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
            <Feather name="book" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, isRTL() && styles.rtlText]}>
              {t("history.empty")}
            </ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  recipeCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardContentRTL: {
    flexDirection: "row-reverse",
  },
  recipeInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
  recipeTitle: {
    ...Typography.h4,
  },
  recipeStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  recipeStatsRTL: {
    flexDirection: "row-reverse",
  },
  statText: {
    ...Typography.small,
    opacity: 0.7,
  },
  statDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#8E8E93",
  },
  savedDate: {
    ...Typography.caption,
    opacity: 0.5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  actionsRTL: {
    flexDirection: "row-reverse",
  },
  deleteButton: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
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
