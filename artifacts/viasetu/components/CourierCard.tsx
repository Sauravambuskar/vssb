import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { CourierOption } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  courier: CourierOption;
  selected: boolean;
  onSelect: (courier: CourierOption) => void;
}

export function CourierCard({ courier, selected, onSelect }: Props) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    scale.value = withSpring(0.97, { damping: 15 });
    setTimeout(() => {
      scale.value = withSpring(1, { damping: 15 });
    }, 100);
    onSelect(courier);
  };

  const starRating = Math.round(courier.rating);

  return (
    <Animated.View style={animStyle}>
      <Pressable
        onPress={handlePress}
        style={[
          styles.card,
          {
            backgroundColor: selected ? colors.secondary : colors.card,
            borderColor: selected ? colors.primary : colors.border,
            borderRadius: colors.radius,
          },
        ]}
      >
        {courier.recommended && (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={[styles.badgeText, { color: colors.primaryForeground }]}>
              Best Value
            </Text>
          </View>
        )}

        <View style={styles.header}>
          <View
            style={[
              styles.logoCircle,
              {
                backgroundColor: selected ? colors.primary : colors.muted,
                borderRadius: 12,
              },
            ]}
          >
            <Text
              style={[
                styles.logoText,
                {
                  color: selected ? colors.primaryForeground : colors.primary,
                  fontFamily: "Inter_700Bold",
                },
              ]}
            >
              {courier.logo}
            </Text>
          </View>

          <View style={styles.info}>
            <Text
              style={[
                styles.name,
                { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
              ]}
            >
              {courier.name}
            </Text>
            <View style={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Text
                  key={i}
                  style={{ fontSize: 11, color: i < starRating ? "#f59e0b" : colors.border }}
                >
                  ★
                </Text>
              ))}
              <Text
                style={[
                  styles.ratingText,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                {courier.rating}
              </Text>
            </View>
          </View>

          <View style={styles.priceBlock}>
            <Text
              style={[
                styles.price,
                { color: colors.primary, fontFamily: "Inter_700Bold" },
              ]}
            >
              ₹{courier.price}
            </Text>
            <Text
              style={[
                styles.eta,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              {courier.eta}
            </Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.features}>
          {courier.features.map((f) => (
            <View key={f} style={styles.featureChip}>
              <Text style={{ fontSize: 9, color: "#22c55e" }}>●</Text>
              <Text
                style={[
                  styles.featureText,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                {f}
              </Text>
            </View>
          ))}
        </View>

        {selected && (
          <View
            style={[
              styles.selectedBadge,
              { backgroundColor: colors.primary, borderRadius: 20 },
            ]}
          >
            <Text
              style={{
                color: colors.primaryForeground,
                fontSize: 11,
                fontFamily: "Inter_600SemiBold",
              }}
            >
              Selected
            </Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 1.5,
    marginBottom: 12,
    overflow: "hidden",
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderBottomLeftRadius: 10,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logoCircle: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
  },
  priceBlock: {
    alignItems: "flex-end",
    gap: 2,
    marginTop: 8,
  },
  price: {
    fontSize: 22,
  },
  eta: {
    fontSize: 12,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  features: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  featureChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  featureText: {
    fontSize: 12,
  },
  selectedBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginTop: 12,
  },
});
