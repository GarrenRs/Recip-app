import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();
  const { updateSettings } = useApp();

  const features = [
    { icon: "camera" as const, text: t("onboarding.feature1") },
    { icon: "globe" as const, text: t("onboarding.feature2") },
    { icon: "sliders" as const, text: t("onboarding.feature3") },
    { icon: "wifi-off" as const, text: t("onboarding.feature4") },
  ];

  function handleGetStarted() {
    updateSettings({ hasSeenOnboarding: true });
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Home" }],
      })
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["3xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
      >
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: isDark ? Colors.dark.backgroundSecondary : Colors.light.warning },
            ]}
          >
            <Feather name="book-open" size={64} color="#FFFFFF" />
          </View>
          <ThemedText style={[styles.title, isRTL() && styles.rtlText]}>
            {t("onboarding.welcome")}
          </ThemedText>
          <ThemedText style={[styles.description, isRTL() && styles.rtlText]}>
            {t("onboarding.description")}
          </ThemedText>
        </View>

        <View style={styles.features}>
          {features.map((feature, index) => (
            <View
              key={index}
              style={[styles.featureItem, isRTL() && styles.featureItemRTL]}
            >
              <View
                style={[
                  styles.featureIcon,
                  { backgroundColor: theme.backgroundSecondary },
                ]}
              >
                <Feather name={feature.icon} size={24} color={theme.primary} />
              </View>
              <ThemedText style={[styles.featureText, isRTL() && styles.rtlText]}>
                {feature.text}
              </ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.privacyNote, isRTL() && styles.rtlText]}>
            {t("onboarding.privacyNote")}
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handleGetStarted}
          >
            <ThemedText style={styles.buttonText}>
              {t("onboarding.getStarted")}
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing["2xl"],
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
    marginTop: Spacing["2xl"],
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.lg,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  title: {
    ...Typography.h2,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  description: {
    ...Typography.body,
    textAlign: "center",
    opacity: 0.8,
  },
  features: {
    gap: Spacing.lg,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  featureItemRTL: {
    flexDirection: "row-reverse",
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  featureText: {
    ...Typography.body,
    flex: 1,
  },
  footer: {
    gap: Spacing.lg,
  },
  privacyNote: {
    ...Typography.small,
    textAlign: "center",
    opacity: 0.6,
  },
  button: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    ...Typography.body,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  rtlText: {
    textAlign: "right",
  },
});
