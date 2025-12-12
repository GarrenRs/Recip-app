import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Colors, Spacing, BorderRadius, Typography, Shadows } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

interface ActionButtonProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  onPress: () => void;
  primary?: boolean;
}

function ActionButton({ icon, title, onPress, primary }: ActionButtonProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.actionButton,
        primary && styles.primaryButton,
        {
          backgroundColor: primary
            ? theme.primary
            : theme.backgroundSecondary,
          opacity: pressed ? 0.8 : 1,
        },
        Shadows.medium,
      ]}
      onPress={onPress}
    >
      <Feather
        name={icon}
        size={primary ? 32 : 24}
        color={primary ? "#FFFFFF" : theme.text}
      />
      <ThemedText
        style={[
          styles.actionButtonText,
          primary && styles.primaryButtonText,
          isRTL() && styles.rtlText,
        ]}
      >
        {title}
      </ThemedText>
    </Pressable>
  );
}

interface QuickActionCardProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  count?: number;
  onPress: () => void;
}

function QuickActionCard({ icon, title, count, onPress }: QuickActionCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.quickCard,
        { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.8 : 1 },
      ]}
      onPress={onPress}
    >
      <View style={[styles.quickCardIcon, { backgroundColor: theme.backgroundTertiary }]}>
        <Feather name={icon} size={24} color={theme.primary} />
      </View>
      <ThemedText style={[styles.quickCardTitle, isRTL() && styles.rtlText]}>
        {title}
      </ThemedText>
      {count !== undefined && count > 0 && (
        <View style={[styles.badge, { backgroundColor: theme.primary }]}>
          <ThemedText style={styles.badgeText}>{count}</ThemedText>
        </View>
      )}
    </Pressable>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();
  const { state } = useApp();

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + Spacing["2xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, isRTL() && styles.headerRTL]}>
          <View style={[styles.headerContent, isRTL() && styles.headerContentRTL]}>
            <View
              style={[
                styles.logoContainer,
                { backgroundColor: isDark ? Colors.dark.warning : Colors.light.warning },
              ]}
            >
              <Feather name="book-open" size={28} color="#FFFFFF" />
            </View>
            <View style={styles.headerText}>
              <ThemedText style={[styles.appTitle, isRTL() && styles.rtlText]}>
                {t("home.title")}
              </ThemedText>
              <ThemedText style={[styles.welcomeText, isRTL() && styles.rtlText]}>
                {t("home.startMessage")}
              </ThemedText>
            </View>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.settingsButton,
              { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => navigation.navigate("Settings")}
          >
            <Feather name="settings" size={24} color={theme.text} />
          </Pressable>
        </View>

        <View style={styles.mainActions}>
          <ActionButton
            icon="camera"
            title={t("home.scanIngredients")}
            onPress={() => navigation.navigate("CameraScan")}
            primary
          />
          <ActionButton
            icon="edit-3"
            title={t("home.addIngredientsText")}
            onPress={() => navigation.navigate("IngredientEditor", { fromCamera: false })}
          />
        </View>

        <View style={[styles.quickActions, isRTL() && styles.quickActionsRTL]}>
          <QuickActionCard
            icon="book"
            title={t("home.recipesHistory")}
            count={state.savedRecipes.length}
            onPress={() => navigation.navigate("History")}
          />
          <QuickActionCard
            icon="shopping-cart"
            title={t("home.shoppingList")}
            count={state.shoppingList.filter((i) => !i.purchased).length}
            onPress={() => navigation.navigate("ShoppingList")}
          />
        </View>

        {state.savedRecipes.length > 0 && (
          <View style={styles.recentSection}>
            <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
              {t("history.title")}
            </ThemedText>
            {state.savedRecipes.slice(0, 3).map((saved) => (
              <Pressable
                key={saved.recipe.id}
                style={({ pressed }) => [
                  styles.recentRecipeCard,
                  { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.8 : 1 },
                  isRTL() && styles.recentRecipeCardRTL,
                ]}
                onPress={() => navigation.navigate("RecipeDetail", { recipe: saved.recipe })}
              >
                <View style={styles.recentRecipeContent}>
                  <ThemedText style={[styles.recentRecipeTitle, isRTL() && styles.rtlText]}>
                    {isRTL() ? saved.recipe.titleAr : saved.recipe.titleEn}
                  </ThemedText>
                  <ThemedText style={[styles.recentRecipeInfo, isRTL() && styles.rtlText]}>
                    {saved.recipe.prepTimeMinutes} {t("recipes.minutes")} - {t(`recipes.${saved.recipe.difficulty}`)}
                  </ThemedText>
                </View>
                <Feather
                  name={isRTL() ? "chevron-left" : "chevron-right"}
                  size={20}
                  color={theme.textSecondary}
                />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing["3xl"],
  },
  headerRTL: {
    flexDirection: "row-reverse",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  headerContentRTL: {
    flexDirection: "row-reverse",
  },
  logoContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    flex: 1,
  },
  appTitle: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  welcomeText: {
    ...Typography.small,
    opacity: 0.7,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  mainActions: {
    gap: Spacing.md,
    marginBottom: Spacing["2xl"],
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    height: 72,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
  },
  primaryButton: {
    height: 88,
  },
  actionButtonText: {
    ...Typography.body,
    fontWeight: "600",
  },
  primaryButtonText: {
    ...Typography.bodyLarge,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  quickActions: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing["2xl"],
  },
  quickActionsRTL: {
    flexDirection: "row-reverse",
  },
  quickCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    gap: Spacing.sm,
  },
  quickCardIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  quickCardTitle: {
    ...Typography.small,
    fontWeight: "500",
    textAlign: "center",
  },
  badge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    minWidth: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xs,
  },
  badgeText: {
    ...Typography.caption,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  recentSection: {
    gap: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  recentRecipeCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  recentRecipeCardRTL: {
    flexDirection: "row-reverse",
  },
  recentRecipeContent: {
    flex: 1,
  },
  recentRecipeTitle: {
    ...Typography.body,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  recentRecipeInfo: {
    ...Typography.small,
    opacity: 0.7,
  },
  rtlText: {
    textAlign: "right",
  },
});
