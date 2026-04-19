import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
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
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

function ReviewSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: keyof typeof Feather.glyphMap;
  children: React.ReactNode;
}) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
        },
      ]}
    >
      <View style={styles.sectionHeader}>
        <View
          style={[
            styles.sectionIcon,
            { backgroundColor: colors.primary + "15", borderRadius: 8 },
          ]}
        >
          <Feather name={icon} size={16} color={colors.primary} />
        </View>
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
          ]}
        >
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  const colors = useColors();
  return (
    <View style={styles.reviewRow}>
      <Text
        style={[
          styles.reviewLabel,
          { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.reviewValue,
          { color: colors.foreground, fontFamily: "Inter_500Medium" },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

export default function ReviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentBooking } = useBooking();

  const pkg = currentBooking.packageDetails;
  const sender = currentBooking.senderAddress;
  const receiver = currentBooking.receiverAddress;
  const courier = currentBooking.selectedCourier;

  const gst = Math.round((courier?.price ?? 0) * 0.18);
  const total = (courier?.price ?? 0) + gst;

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <BookingStepIndicator currentStep={4} />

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
          Review Order
        </Text>

        <ReviewSection title="Route" icon="map-pin">
          <ReviewRow label="Pickup" value={currentBooking.pickupPincode ?? "—"} />
          <ReviewRow label="Delivery" value={currentBooking.deliveryPincode ?? "—"} />
        </ReviewSection>

        <ReviewSection title="Package" icon="package">
          <ReviewRow label="Weight" value={`${pkg?.weight} kg`} />
          <ReviewRow
            label="Dimensions"
            value={`${pkg?.length} × ${pkg?.width} × ${pkg?.height} cm`}
          />
          <ReviewRow label="Contents" value={pkg?.description ?? "—"} />
          {pkg?.fragile && <ReviewRow label="Handling" value="Fragile - Handle with care" />}
        </ReviewSection>

        <ReviewSection title="Sender" icon="user">
          <ReviewRow label="Name" value={sender?.name ?? "—"} />
          <ReviewRow label="Phone" value={`+91 ${sender?.phone}`} />
          <ReviewRow
            label="Address"
            value={`${sender?.address}, ${sender?.city}, ${sender?.state} - ${sender?.pincode}`}
          />
        </ReviewSection>

        <ReviewSection title="Receiver" icon="user-check">
          <ReviewRow label="Name" value={receiver?.name ?? "—"} />
          <ReviewRow label="Phone" value={`+91 ${receiver?.phone}`} />
          <ReviewRow
            label="Address"
            value={`${receiver?.address}, ${receiver?.city}, ${receiver?.state} - ${receiver?.pincode}`}
          />
        </ReviewSection>

        <ReviewSection title="Courier" icon="truck">
          <ReviewRow label="Provider" value={courier?.name ?? "—"} />
          <ReviewRow label="ETA" value={courier?.eta ?? "—"} />
          <ReviewRow label="Rating" value={`${courier?.rating} / 5`} />
        </ReviewSection>

        <View
          style={[
            styles.priceCard,
            {
              backgroundColor: colors.secondary,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text
            style={[
              styles.priceTitle,
              { color: colors.secondaryForeground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            Price Breakdown
          </Text>
          <View style={styles.priceRow}>
            <Text
              style={[
                styles.priceLabel,
                { color: colors.secondaryForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              Shipping Fee
            </Text>
            <Text
              style={[
                styles.priceValue,
                { color: colors.secondaryForeground, fontFamily: "Inter_500Medium" },
              ]}
            >
              ₹{courier?.price ?? 0}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text
              style={[
                styles.priceLabel,
                { color: colors.secondaryForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              GST (18%)
            </Text>
            <Text
              style={[
                styles.priceValue,
                { color: colors.secondaryForeground, fontFamily: "Inter_500Medium" },
              ]}
            >
              ₹{gst}
            </Text>
          </View>
          <View
            style={[styles.divider, { backgroundColor: colors.secondaryForeground + "30" }]}
          />
          <View style={styles.priceRow}>
            <Text
              style={[
                styles.totalLabel,
                { color: colors.primary, fontFamily: "Inter_700Bold" },
              ]}
            >
              Total
            </Text>
            <Text
              style={[
                styles.totalValue,
                { color: colors.primary, fontFamily: "Inter_700Bold" },
              ]}
            >
              ₹{total}
            </Text>
          </View>
        </View>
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
        <Button
          title={`Pay ₹${total} & Book`}
          onPress={() => router.push("/booking/payment")}
          fullWidth
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 20, gap: 14 },
  heading: { fontSize: 26, marginBottom: 4 },
  section: { padding: 16, borderWidth: 1, gap: 0 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  sectionIcon: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: { fontSize: 15 },
  reviewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  reviewLabel: { fontSize: 13 },
  reviewValue: { fontSize: 13, maxWidth: "60%", textAlign: "right" },
  priceCard: { padding: 16, gap: 10 },
  priceTitle: { fontSize: 15, marginBottom: 4 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: { fontSize: 14 },
  priceValue: { fontSize: 14 },
  divider: { height: 1, marginVertical: 4 },
  totalLabel: { fontSize: 18 },
  totalValue: { fontSize: 22 },
  footer: { padding: 16, paddingTop: 12, borderTopWidth: 1 },
});
