import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BookingStepIndicator } from "@/components/BookingStepIndicator";
import { Button } from "@/components/Button";
import { CourierCard } from "@/components/CourierCard";
import { CourierCardSkeleton } from "@/components/SkeletonLoader";
import {
  CourierOption,
  MOCK_COURIERS,
  useBooking,
} from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

export default function CouriersScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentBooking, updateBooking } = useBooking();

  const [couriers, setCouriers] = useState<CourierOption[]>([]);
  const [selected, setSelected] = useState<CourierOption | null>(
    currentBooking.selectedCourier ?? null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCouriers(MOCK_COURIERS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNext = () => {
    if (!selected) return;
    updateBooking({ selectedCourier: selected });
    router.push("/booking/review");
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <BookingStepIndicator currentStep={3} />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[
            styles.heading,
            { color: colors.foreground, fontFamily: "Inter_700Bold" },
          ]}
        >
          Choose Courier
        </Text>

        <View style={styles.routeSummary}>
          <View
            style={[
              styles.routeChip,
              { backgroundColor: colors.muted, borderRadius: 20 },
            ]}
          >
            <Feather name="map-pin" size={12} color={colors.primary} />
            <Text
              style={[
                styles.routeText,
                { color: colors.foreground, fontFamily: "Inter_500Medium" },
              ]}
            >
              {currentBooking.pickupPincode}
            </Text>
          </View>
          <Feather name="arrow-right" size={14} color={colors.mutedForeground} />
          <View
            style={[
              styles.routeChip,
              { backgroundColor: colors.muted, borderRadius: 20 },
            ]}
          >
            <Feather name="flag" size={12} color={colors.success} />
            <Text
              style={[
                styles.routeText,
                { color: colors.foreground, fontFamily: "Inter_500Medium" },
              ]}
            >
              {currentBooking.deliveryPincode}
            </Text>
          </View>
          <Text
            style={[
              styles.weightChip,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {currentBooking.packageDetails?.weight} kg
          </Text>
        </View>

        {loading ? (
          <View>
            {[1, 2, 3].map((i) => (
              <CourierCardSkeleton key={i} />
            ))}
          </View>
        ) : (
          <View>
            {couriers.map((c) => (
              <CourierCard
                key={c.id}
                courier={c}
                selected={selected?.id === c.id}
                onSelect={setSelected}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            borderTopColor: colors.border,
            backgroundColor: colors.background,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 16),
          },
        ]}
      >
        {selected && (
          <View style={styles.selectedSummary}>
            <Text
              style={[
                styles.selectedLabel,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              {selected.name} · {selected.eta}
            </Text>
            <Text
              style={[
                styles.selectedPrice,
                { color: colors.primary, fontFamily: "Inter_700Bold" },
              ]}
            >
              ₹{selected.price}
            </Text>
          </View>
        )}
        <Button
          title="Proceed to Review"
          onPress={handleNext}
          fullWidth
          size="lg"
          disabled={!selected}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 20 },
  heading: { fontSize: 26, marginBottom: 16 },
  routeSummary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  routeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  routeText: { fontSize: 13 },
  weightChip: { fontSize: 12, marginLeft: 4 },
  footer: { padding: 16, paddingTop: 12, borderTopWidth: 1 },
  selectedSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  selectedLabel: { fontSize: 14 },
  selectedPrice: { fontSize: 22 },
});
