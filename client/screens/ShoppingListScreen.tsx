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
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { t, isRTL } from "@/lib/i18n";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { ShoppingItem, currencySymbols } from "@/lib/types";

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onToggle: () => void;
  onRemove: () => void;
}

function ShoppingItemCard({ item, onToggle, onRemove }: ShoppingItemCardProps) {
  const { theme } = useTheme();
  const currencySymbol = currencySymbols[item.currency] || item.currency;

  return (
    <View
      style={[
        styles.itemCard,
        { backgroundColor: theme.backgroundSecondary },
        item.purchased && styles.purchasedCard,
      ]}
    >
      <Pressable
        style={({ pressed }) => [
          styles.checkbox,
          {
            backgroundColor: item.purchased ? Colors.light.success : "transparent",
            borderColor: item.purchased ? Colors.light.success : theme.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        onPress={onToggle}
      >
        {item.purchased && <Feather name="check" size={16} color="#FFFFFF" />}
      </Pressable>

      <View style={styles.itemInfo}>
        <ThemedText
          style={[
            styles.itemName,
            isRTL() && styles.rtlText,
            item.purchased && styles.purchasedText,
          ]}
        >
          {isRTL() ? item.nameAr : item.nameEn}
        </ThemedText>
        <ThemedText style={[styles.itemQuantity, item.purchased && styles.purchasedText]}>
          {item.quantity}
        </ThemedText>
      </View>

      <View style={styles.priceContainer}>
        <ThemedText style={[styles.itemPrice, item.purchased && styles.purchasedText]}>
          {item.estimatedPrice} {currencySymbol}
        </ThemedText>
      </View>

      <Pressable
        style={({ pressed }) => [styles.removeButton, { opacity: pressed ? 0.7 : 1 }]}
        onPress={onRemove}
      >
        <Feather name="trash-2" size={18} color={Colors.light.error} />
      </Pressable>
    </View>
  );
}

export default function ShoppingListScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const { state, toggleShoppingItem, removeFromShoppingList, clearShoppingList } = useApp();

  const totalCost = state.shoppingList
    .filter((item) => !item.purchased)
    .reduce((sum, item) => sum + item.estimatedPrice, 0);

  const currency = state.shoppingList[0]?.currency || state.settings.currency;
  const currencySymbol = currencySymbols[currency] || currency;

  function handleClearAll() {
    Alert.alert(
      t("shopping.clearAll"),
      "",
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.confirm"),
          style: "destructive",
          onPress: () => clearShoppingList(),
        },
      ]
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={state.shoppingList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShoppingItemCard
            item={item}
            onToggle={() => toggleShoppingItem(item.id)}
            onRemove={() => removeFromShoppingList(item.id)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="shopping-cart" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, isRTL() && styles.rtlText]}>
              {t("shopping.empty")}
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, isRTL() && styles.rtlText]}>
              {t("shopping.addItems")}
            </ThemedText>
          </View>
        }
        ListHeaderComponent={
          state.shoppingList.length > 0 ? (
            <View style={[styles.listHeader, isRTL() && styles.listHeaderRTL]}>
              <ThemedText style={styles.itemCount}>
                {state.shoppingList.length} {state.shoppingList.length === 1 ? "item" : "items"}
              </ThemedText>
              <Pressable
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                onPress={handleClearAll}
              >
                <ThemedText style={[styles.clearAllText, { color: Colors.light.error }]}>
                  {t("shopping.clearAll")}
                </ThemedText>
              </Pressable>
            </View>
          ) : null
        }
      />

      {state.shoppingList.length > 0 && (
        <View
          style={[
            styles.totalBar,
            {
              backgroundColor: theme.backgroundSecondary,
              paddingBottom: insets.bottom + Spacing.lg,
            },
          ]}
        >
          <View style={styles.totalContent}>
            <ThemedText style={[styles.totalLabel, isRTL() && styles.rtlText]}>
              {t("shopping.totalCost")}
            </ThemedText>
            <ThemedText style={styles.totalValue}>
              {totalCost} {currencySymbol}
            </ThemedText>
          </View>
          <ThemedText style={styles.approximateNote}>
            {t("shopping.approximatePrice")}
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  listHeaderRTL: {
    flexDirection: "row-reverse",
  },
  itemCount: {
    ...Typography.body,
    opacity: 0.7,
  },
  clearAllText: {
    ...Typography.body,
    fontWeight: "500",
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  purchasedCard: {
    opacity: 0.6,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.xs,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    ...Typography.body,
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  itemQuantity: {
    ...Typography.small,
    opacity: 0.7,
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  itemPrice: {
    ...Typography.body,
    fontWeight: "600",
  },
  purchasedText: {
    textDecorationLine: "line-through",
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
    gap: Spacing.md,
  },
  emptyText: {
    ...Typography.h4,
    opacity: 0.7,
    textAlign: "center",
  },
  emptySubtext: {
    ...Typography.body,
    opacity: 0.5,
    textAlign: "center",
  },
  totalBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.xs,
  },
  totalContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    ...Typography.h4,
  },
  totalValue: {
    ...Typography.h3,
  },
  approximateNote: {
    ...Typography.caption,
    opacity: 0.6,
    textAlign: "center",
  },
  rtlText: {
    textAlign: "right",
  },
});
