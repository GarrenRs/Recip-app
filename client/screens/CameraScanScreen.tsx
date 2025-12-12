import React, { useState, useRef } from "react";
import { View, StyleSheet, Pressable, Platform, Image, ActivityIndicator } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import * as Linking from "expo-linking";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";
import { analyzeImageLocal } from "@/lib/analyzer";

type NavigationProp = NativeStackNavigationProp<AppStackParamList>;

export default function CameraScanScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();
  const { dispatch } = useApp();
  
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);

  async function handleCapture() {
    if (!cameraRef.current || isProcessing) return;

    try {
      setIsProcessing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });
      
      if (photo?.uri) {
        setLastPhoto(photo.uri);
        await processImage(photo.uri);
      }
    } catch (error) {
      console.error("Failed to capture photo:", error);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handlePickImage() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets[0]) {
        setIsProcessing(true);
        setLastPhoto(result.assets[0].uri);
        await processImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Failed to pick image:", error);
    } finally {
      setIsProcessing(false);
    }
  }

  async function processImage(uri: string) {
    const ingredients = await analyzeImageLocal(uri);
    dispatch({ type: "SET_INGREDIENTS", payload: ingredients });
    navigation.navigate("IngredientEditor", { fromCamera: true });
  }

  function handleClose() {
    navigation.goBack();
  }

  async function handleOpenSettings() {
    try {
      if (Platform.OS !== "web") {
        await Linking.openSettings();
      }
    } catch (error) {
      console.error("Failed to open settings:", error);
    }
  }

  if (Platform.OS === "web") {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.permissionContainer, { paddingTop: insets.top + Spacing["2xl"] }]}>
          <View style={[styles.permissionIcon, { backgroundColor: theme.backgroundSecondary }]}>
            <Feather name="camera-off" size={48} color={theme.primary} />
          </View>
          <ThemedText style={[styles.permissionTitle, isRTL() && styles.rtlText]}>
            {t("camera.webFallback")}
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.permissionButton,
              { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handlePickImage}
          >
            <ThemedText style={styles.permissionButtonText}>
              {t("camera.gallery")}
            </ThemedText>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.cancelButton,
              { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handleClose}
          >
            <ThemedText style={[styles.cancelButtonText, { color: theme.text }]}>
              {t("common.cancel")}
            </ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    );
  }

  if (!permission) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color={theme.primary} />
      </ThemedView>
    );
  }

  if (!permission.granted) {
    const canAskAgain = permission.canAskAgain;

    return (
      <ThemedView style={styles.container}>
        <View style={[styles.permissionContainer, { paddingTop: insets.top + Spacing["2xl"] }]}>
          <View style={[styles.permissionIcon, { backgroundColor: theme.backgroundSecondary }]}>
            <Feather name="camera-off" size={48} color={theme.primary} />
          </View>
          <ThemedText style={[styles.permissionTitle, isRTL() && styles.rtlText]}>
            {t("camera.permissionTitle")}
          </ThemedText>
          <ThemedText style={[styles.permissionMessage, isRTL() && styles.rtlText]}>
            {t("camera.permissionMessage")}
          </ThemedText>
          
          {canAskAgain ? (
            <Pressable
              style={({ pressed }) => [
                styles.permissionButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={requestPermission}
            >
              <ThemedText style={styles.permissionButtonText}>
                {t("camera.requestPermission")}
              </ThemedText>
            </Pressable>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.permissionButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={handleOpenSettings}
            >
              <ThemedText style={styles.permissionButtonText}>
                {t("camera.openSettings")}
              </ThemedText>
            </Pressable>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.cancelButton,
              { backgroundColor: theme.backgroundSecondary, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={handleClose}
          >
            <ThemedText style={[styles.cancelButtonText, { color: theme.text }]}>
              {t("common.cancel")}
            </ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
        flash={flashEnabled ? "on" : "off"}
      />

      <View style={[styles.overlay, { paddingTop: insets.top + Spacing.lg }]}>
        <View style={[styles.topBar, isRTL() && styles.topBarRTL]}>
          <Pressable
            style={({ pressed }) => [
              styles.iconButton,
              { backgroundColor: Colors.dark.overlay, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={handleClose}
          >
            <Feather name="x" size={24} color="#FFFFFF" />
          </Pressable>
          <ThemedText style={styles.instructionText}>
            {t("camera.instruction")}
          </ThemedText>
          <View style={styles.iconButtonPlaceholder} />
        </View>
      </View>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.xl }]}>
        {lastPhoto ? (
          <Pressable style={styles.thumbnailButton}>
            <Image source={{ uri: lastPhoto }} style={styles.thumbnail} />
          </Pressable>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.iconButton,
              { backgroundColor: Colors.dark.overlay, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={handlePickImage}
          >
            <Feather name="image" size={24} color="#FFFFFF" />
          </Pressable>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.captureButton,
            { opacity: pressed || isProcessing ? 0.7 : 1 },
          ]}
          onPress={handleCapture}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator size="large" color={Colors.light.primary} />
          ) : (
            <View style={styles.captureButtonInner} />
          )}
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.iconButton,
            { 
              backgroundColor: flashEnabled 
                ? Colors.light.warning 
                : Colors.dark.overlay,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          onPress={() => setFlashEnabled(!flashEnabled)}
        >
          <Feather name={flashEnabled ? "zap" : "zap-off"} size={24} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topBarRTL: {
    flexDirection: "row-reverse",
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  iconButtonPlaceholder: {
    width: 48,
    height: 48,
  },
  instructionText: {
    ...Typography.body,
    color: "#FFFFFF",
    textAlign: "center",
    flex: 1,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: Spacing["2xl"],
    paddingTop: Spacing.xl,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.5)",
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
  },
  thumbnailButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.xs,
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  permissionContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing["2xl"],
    gap: Spacing.lg,
  },
  permissionIcon: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  permissionTitle: {
    ...Typography.h3,
    textAlign: "center",
  },
  permissionMessage: {
    ...Typography.body,
    textAlign: "center",
    opacity: 0.7,
    marginBottom: Spacing.lg,
  },
  permissionButton: {
    width: "100%",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  permissionButtonText: {
    ...Typography.body,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  cancelButton: {
    width: "100%",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButtonText: {
    ...Typography.body,
    fontWeight: "600",
  },
  rtlText: {
    textAlign: "right",
  },
});
