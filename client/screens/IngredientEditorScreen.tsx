import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  Modal,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";
import { Ingredient, IngredientCategory } from "@/lib/types";
import { createIngredient, ingredientSuggestions } from "@/lib/analyzer";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;
type RouteProps = RouteProp<AppStackParamList, "IngredientEditor">;

const categoryIcons: Record<IngredientCategory, keyof typeof Feather.glyphMap> = {
  vegetable: "leaf",
  protein: "target",
  dairy: "droplet",
  grain: "layers",
  spice: "sun",
  condiment: "coffee",
  fruit: "aperture",
  other: "box",
};

interface IngredientCardProps {
  ingredient: Ingredient;
  onRemove: () => void;
  onUpdateQuantity: (quantity: string) => void;
}

function IngredientCard({ ingredient, onRemove, onUpdateQuantity }: IngredientCardProps) {
  const { theme } = useTheme();
  const [quantity, setQuantity] = useState(ingredient.quantity);

  return (
    <View style={[styles.ingredientCard, { backgroundColor: theme.backgroundSecondary }]}>
      <View style={[styles.categoryIcon, { backgroundColor: theme.backgroundTertiary }]}>
        <Feather
          name={categoryIcons[ingredient.category]}
          size={20}
          color={theme.primary}
        />
      </View>
      <View style={styles.ingredientInfo}>
        <ThemedText style={[styles.ingredientName, isRTL() && styles.rtlText]}>
          {isRTL() ? ingredient.nameAr : ingredient.nameEn}
        </ThemedText>
        <View style={[styles.confidenceRow, isRTL() && styles.confidenceRowRTL]}>
          <ThemedText style={styles.confidenceText}>
            {t("ingredients.confidence")}: {Math.round(ingredient.confidence * 100)}%
          </ThemedText>
        </View>
      </View>
      <TextInput
        style={[
          styles.quantityInput,
          { backgroundColor: theme.backgroundTertiary, color: theme.text },
          isRTL() && styles.quantityInputRTL,
        ]}
        value={quantity}
        onChangeText={setQuantity}
        onBlur={() => onUpdateQuantity(quantity)}
        placeholder={t("ingredients.quantity")}
        placeholderTextColor={theme.textSecondary}
      />
      <Pressable
        style={({ pressed }) => [
          styles.removeButton,
          { opacity: pressed ? 0.7 : 1 },
        ]}
        onPress={onRemove}
      >
        <Feather name="x" size={20} color={Colors.light.error} />
      </Pressable>
    </View>
  );
}

export default function IngredientEditorScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { theme, isDark } = useTheme();
  const { state, dispatch, updateIngredient, removeIngredient } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [newIngredientName, setNewIngredientName] = useState("");

  const filteredSuggestions = ingredientSuggestions.filter((item) =>
    item.nameEn.toLowerCase().includes(searchText.toLowerCase()) ||
    item.nameAr.includes(searchText)
  );

  function handleAddIngredient(nameEn: string, nameAr: string, category: IngredientCategory) {
    const ingredient = createIngredient(nameEn, nameAr, category);
    dispatch({ type: "ADD_INGREDIENT", payload: ingredient });
    setShowAddModal(false);
    setSearchText("");
  }

  function handleAddCustomIngredient() {
    if (newIngredientName.trim()) {
      const ingredient = createIngredient(newIngredientName, newIngredientName, "other");
      dispatch({ type: "ADD_INGREDIENT", payload: ingredient });
      setNewIngredientName("");
      setShowAddModal(false);
    }
  }

  function handleGenerateRecipes() {
    if (state.ingredients.length === 0) return;
    navigation.navigate("RecipeResults");
  }

  const renderIngredient = useCallback(
    ({ item }: { item: Ingredient }) => (
      <IngredientCard
        ingredient={item}
        onRemove={() => removeIngredient(item.id)}
        onUpdateQuantity={(qty) => updateIngredient(item.id, { quantity: qty })}
      />
    ),
    [removeIngredient, updateIngredient]
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={state.ingredients}
        keyExtractor={(item) => item.id}
        renderItem={renderIngredient}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, isRTL() && styles.rtlText]}>
              {t("ingredients.noIngredients")}
            </ThemedText>
          </View>
        }
      />

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: theme.primary,
            bottom: insets.bottom + 80,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => setShowAddModal(true)}
      >
        <Feather name="plus" size={28} color="#FFFFFF" />
      </Pressable>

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
            styles.generateButton,
            {
              backgroundColor:
                state.ingredients.length > 0 ? theme.primary : theme.backgroundSecondary,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handleGenerateRecipes}
          disabled={state.ingredients.length === 0}
        >
          <ThemedText
            style={[
              styles.generateButtonText,
              {
                color: state.ingredients.length > 0 ? "#FFFFFF" : theme.textSecondary,
              },
            ]}
          >
            {t("ingredients.generateRecipes")}
          </ThemedText>
        </Pressable>
      </View>

      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAddModal(false)}
      >
        <ThemedView style={styles.modalContainer}>
          <View style={[styles.modalHeader, { paddingTop: insets.top + Spacing.lg }]}>
            <ThemedText style={[styles.modalTitle, isRTL() && styles.rtlText]}>
              {t("ingredients.addIngredient")}
            </ThemedText>
            <Pressable onPress={() => setShowAddModal(false)}>
              <Feather name="x" size={24} color={theme.text} />
            </Pressable>
          </View>

          <TextInput
            style={[
              styles.searchInput,
              {
                backgroundColor: theme.backgroundSecondary,
                color: theme.text,
                borderColor: theme.border,
              },
              isRTL() && styles.searchInputRTL,
            ]}
            value={searchText}
            onChangeText={setSearchText}
            placeholder={t("ingredients.enterIngredient")}
            placeholderTextColor={theme.textSecondary}
          />

          <FlatList
            data={filteredSuggestions}
            keyExtractor={(item) => item.nameEn}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.suggestionItem,
                  { backgroundColor: pressed ? theme.backgroundSecondary : "transparent" },
                  isRTL() && styles.suggestionItemRTL,
                ]}
                onPress={() => handleAddIngredient(item.nameEn, item.nameAr, item.category)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: theme.backgroundSecondary }]}>
                  <Feather
                    name={categoryIcons[item.category]}
                    size={20}
                    color={theme.primary}
                  />
                </View>
                <View style={styles.suggestionInfo}>
                  <ThemedText style={styles.suggestionName}>
                    {isRTL() ? item.nameAr : item.nameEn}
                  </ThemedText>
                  <ThemedText style={styles.suggestionCategory}>
                    {t(`categories.${item.category}`)}
                  </ThemedText>
                </View>
              </Pressable>
            )}
            ListHeaderComponent={
              searchText.length > 0 ? (
                <Pressable
                  style={({ pressed }) => [
                    styles.addCustomItem,
                    { backgroundColor: pressed ? theme.backgroundSecondary : "transparent" },
                  ]}
                  onPress={() => {
                    setNewIngredientName(searchText);
                    handleAddIngredient(searchText, searchText, "other");
                  }}
                >
                  <Feather name="plus-circle" size={24} color={theme.primary} />
                  <ThemedText style={styles.addCustomText}>
                    {t("ingredients.addManually")}: "{searchText}"
                  </ThemedText>
                </Pressable>
              ) : null
            }
            contentContainerStyle={styles.suggestionsList}
          />
        </ThemedView>
      </Modal>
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
  ingredientCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    ...Typography.body,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  confidenceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  confidenceRowRTL: {
    flexDirection: "row-reverse",
  },
  confidenceText: {
    ...Typography.caption,
    opacity: 0.7,
  },
  quantityInput: {
    width: 80,
    height: 40,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.sm,
    ...Typography.small,
    textAlign: "center",
  },
  quantityInputRTL: {
    textAlign: "center",
  },
  removeButton: {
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
  fab: {
    position: "absolute",
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  generateButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  generateButtonText: {
    ...Typography.body,
    fontWeight: "600",
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  modalTitle: {
    ...Typography.h3,
  },
  searchInput: {
    height: Spacing.inputHeight,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    borderWidth: 1,
    ...Typography.body,
  },
  searchInputRTL: {
    textAlign: "right",
  },
  suggestionsList: {
    paddingHorizontal: Spacing.lg,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  suggestionItemRTL: {
    flexDirection: "row-reverse",
  },
  suggestionInfo: {
    flex: 1,
  },
  suggestionName: {
    ...Typography.body,
    fontWeight: "500",
  },
  suggestionCategory: {
    ...Typography.caption,
    opacity: 0.7,
  },
  addCustomItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  addCustomText: {
    ...Typography.body,
    fontWeight: "500",
  },
  rtlText: {
    textAlign: "right",
  },
});
