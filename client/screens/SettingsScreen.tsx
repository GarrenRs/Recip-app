import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  TextInput,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL, translations } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { DietaryPreference, countryCurrencies } from "@/lib/types";

interface SettingRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  children?: React.ReactNode;
}

function SettingRow({ icon, label, value, onPress, children }: SettingRowProps) {
  const { theme } = useTheme();

  const content = (
    <View style={[styles.settingRow, isRTL() && styles.settingRowRTL]}>
      <View style={[styles.settingIcon, { backgroundColor: theme.backgroundTertiary }]}>
        <Feather name={icon} size={20} color={theme.primary} />
      </View>
      <View style={styles.settingContent}>
        <ThemedText style={[styles.settingLabel, isRTL() && styles.rtlText]}>
          {label}
        </ThemedText>
        {value && (
          <ThemedText style={[styles.settingValue, isRTL() && styles.rtlText]}>
            {value}
          </ThemedText>
        )}
      </View>
      {children}
      {onPress && (
        <Feather
          name={isRTL() ? "chevron-left" : "chevron-right"}
          size={20}
          color={theme.textSecondary}
        />
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.settingContainer,
          { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.9 : 1 },
        ]}
        onPress={onPress}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View style={[styles.settingContainer, { backgroundColor: theme.backgroundSecondary }]}>
      {content}
    </View>
  );
}

interface ToggleRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: boolean;
  onToggle: (value: boolean) => void;
  warning?: string;
}

function ToggleRow({ icon, label, value, onToggle, warning }: ToggleRowProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.settingContainer, { backgroundColor: theme.backgroundSecondary }]}>
      <View style={[styles.settingRow, isRTL() && styles.settingRowRTL]}>
        <View style={[styles.settingIcon, { backgroundColor: theme.backgroundTertiary }]}>
          <Feather name={icon} size={20} color={theme.primary} />
        </View>
        <View style={styles.settingContent}>
          <ThemedText style={[styles.settingLabel, isRTL() && styles.rtlText]}>
            {label}
          </ThemedText>
          {warning && (
            <ThemedText style={[styles.warningText, isRTL() && styles.rtlText]}>
              {warning}
            </ThemedText>
          )}
        </View>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: theme.backgroundTertiary, true: Colors.light.success }}
        />
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation();
  const { theme, isDark } = useTheme();
  const { state, updateSettings, clearAllData } = useApp();

  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [showBudgetPicker, setShowBudgetPicker] = useState(false);

  const countries = Object.keys(translations[state.settings.language].countries) as string[];
  const dietaryOptions: { key: DietaryPreference; label: string }[] = [
    { key: "halal", label: t("settings.halal") },
    { key: "vegan", label: t("settings.vegan") },
    { key: "vegetarian", label: t("settings.vegetarian") },
    { key: "glutenFree", label: t("settings.glutenFree") },
    { key: "dairyFree", label: t("settings.dairyFree") },
  ];

  function handleCountrySelect(country: string) {
    updateSettings({ 
      country, 
      currency: countryCurrencies[country] || state.settings.currency 
    });
    setShowCountryPicker(false);
  }

  function handleLanguageToggle() {
    const newLang = state.settings.language === "ar" ? "en" : "ar";
    updateSettings({ language: newLang });
  }

  function handleDietaryToggle(pref: DietaryPreference) {
    const current = state.settings.dietaryPreferences;
    const updated = current.includes(pref)
      ? current.filter((p) => p !== pref)
      : [...current, pref];
    updateSettings({ dietaryPreferences: updated });
  }

  function handleServingsChange(delta: number) {
    const newServings = state.settings.defaultServings + delta;
    if (newServings >= 1 && newServings <= 12) {
      updateSettings({ defaultServings: newServings });
    }
  }

  function handleBudgetSelect(budget: "low" | "medium" | "high") {
    updateSettings({ budget });
    setShowBudgetPicker(false);
  }

  function handleClearData() {
    Alert.alert(
      t("settings.deleteAllData"),
      "",
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.confirm"),
          style: "destructive",
          onPress: () => clearAllData(),
        },
      ]
    );
  }

  const countryName = t(`countries.${state.settings.country}`);
  const budgetLabel = t(`settings.${state.settings.budget === "medium" ? "mediumBudget" : state.settings.budget}`);

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.country")} & {t("settings.language")}
          </ThemedText>
          
          <SettingRow
            icon="globe"
            label={t("settings.country")}
            value={countryName}
            onPress={() => setShowCountryPicker(!showCountryPicker)}
          />
          
          {showCountryPicker && (
            <View style={[styles.pickerContainer, { backgroundColor: theme.backgroundSecondary }]}>
              {countries.map((country) => (
                <Pressable
                  key={country}
                  style={({ pressed }) => [
                    styles.pickerItem,
                    country === state.settings.country && styles.pickerItemSelected,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                  onPress={() => handleCountrySelect(country)}
                >
                  <ThemedText
                    style={[
                      styles.pickerItemText,
                      country === state.settings.country && { color: theme.primary },
                    ]}
                  >
                    {t(`countries.${country}`)}
                  </ThemedText>
                  {country === state.settings.country && (
                    <Feather name="check" size={18} color={theme.primary} />
                  )}
                </Pressable>
              ))}
            </View>
          )}

          <ToggleRow
            icon="type"
            label={t("settings.language")}
            value={state.settings.language === "ar"}
            onToggle={handleLanguageToggle}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.defaultServings")}
          </ThemedText>
          
          <View style={[styles.settingContainer, { backgroundColor: theme.backgroundSecondary }]}>
            <View style={[styles.settingRow, isRTL() && styles.settingRowRTL]}>
              <View style={[styles.settingIcon, { backgroundColor: theme.backgroundTertiary }]}>
                <Feather name="users" size={20} color={theme.primary} />
              </View>
              <ThemedText style={[styles.settingLabel, isRTL() && styles.rtlText]}>
                {t("settings.defaultServings")}
              </ThemedText>
              <View style={[styles.servingsControl, isRTL() && styles.servingsControlRTL]}>
                <Pressable
                  style={({ pressed }) => [
                    styles.servingsButton,
                    { backgroundColor: theme.backgroundTertiary, opacity: pressed ? 0.7 : 1 },
                  ]}
                  onPress={() => handleServingsChange(-1)}
                >
                  <Feather name="minus" size={18} color={theme.text} />
                </Pressable>
                <ThemedText style={styles.servingsValue}>
                  {state.settings.defaultServings}
                </ThemedText>
                <Pressable
                  style={({ pressed }) => [
                    styles.servingsButton,
                    { backgroundColor: theme.backgroundTertiary, opacity: pressed ? 0.7 : 1 },
                  ]}
                  onPress={() => handleServingsChange(1)}
                >
                  <Feather name="plus" size={18} color={theme.text} />
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.dietaryPreferences")}
          </ThemedText>
          
          {dietaryOptions.map((option) => (
            <ToggleRow
              key={option.key}
              icon="check-circle"
              label={option.label}
              value={state.settings.dietaryPreferences.includes(option.key)}
              onToggle={() => handleDietaryToggle(option.key)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.budget")}
          </ThemedText>
          
          <SettingRow
            icon="dollar-sign"
            label={t("settings.budget")}
            value={budgetLabel}
            onPress={() => setShowBudgetPicker(!showBudgetPicker)}
          />
          
          {showBudgetPicker && (
            <View style={[styles.pickerContainer, { backgroundColor: theme.backgroundSecondary }]}>
              {(["low", "medium", "high"] as const).map((budget) => (
                <Pressable
                  key={budget}
                  style={({ pressed }) => [
                    styles.pickerItem,
                    budget === state.settings.budget && styles.pickerItemSelected,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                  onPress={() => handleBudgetSelect(budget)}
                >
                  <ThemedText
                    style={[
                      styles.pickerItemText,
                      budget === state.settings.budget && { color: theme.primary },
                    ]}
                  >
                    {t(`settings.${budget === "medium" ? "mediumBudget" : budget}`)}
                  </ThemedText>
                  {budget === state.settings.budget && (
                    <Feather name="check" size={18} color={theme.primary} />
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.geminiAI")}
          </ThemedText>
          
          <ToggleRow
            icon="cpu"
            label={t("settings.geminiEnabled")}
            value={state.settings.geminiEnabled}
            onToggle={(value) => updateSettings({ geminiEnabled: value })}
            warning={t("settings.geminiWarning")}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.privacy")}
          </ThemedText>
          
          <SettingRow
            icon="trash-2"
            label={t("settings.deleteAllData")}
            onPress={handleClearData}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, isRTL() && styles.rtlText]}>
            {t("settings.about")}
          </ThemedText>
          
          <SettingRow
            icon="info"
            label={t("settings.version")}
            value="1.0.0"
          />
        </View>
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
  section: {
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  settingContainer: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  settingRowRTL: {
    flexDirection: "row-reverse",
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    ...Typography.body,
    fontWeight: "500",
  },
  settingValue: {
    ...Typography.small,
    opacity: 0.7,
    marginTop: Spacing.xs,
  },
  warningText: {
    ...Typography.caption,
    color: Colors.light.warning,
    marginTop: Spacing.xs,
  },
  pickerContainer: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    marginTop: Spacing.xs,
  },
  pickerItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.md,
  },
  pickerItemSelected: {
    backgroundColor: "rgba(0, 122, 255, 0.1)",
  },
  pickerItemText: {
    ...Typography.body,
  },
  servingsControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  servingsControlRTL: {
    flexDirection: "row-reverse",
  },
  servingsButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.xs,
    justifyContent: "center",
    alignItems: "center",
  },
  servingsValue: {
    ...Typography.h4,
    minWidth: 30,
    textAlign: "center",
  },
  rtlText: {
    textAlign: "right",
  },
});
