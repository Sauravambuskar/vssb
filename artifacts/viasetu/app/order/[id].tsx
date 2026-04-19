import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TrackingTimeline, TrackingEvent } from "@/components/TrackingTimeline";
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

const STATUS_EVENTS: Record<string, TrackingEvent[]> = {
  booked: [
    { id: "1", title: "Order Placed", subtitle: "Booking confirmed", timestamp: "Just now", done: true, active: false },
    { id: "2", title: "Pickup Scheduled", subtitle: "Awaiting pickup", timestamp: "—", done: false, active: true },
    { id: "3", title: "In Transit", subtitle: "—", timestamp: "—", done: false, active: false },
    { id: "4", title: "Delivered", subtitle: "—", timestamp: "—", done: false, active: false },
  ],
  picked_up: [
    { id: "1", title: "Order Placed", subtitle: "Booking confirmed", timestamp: "—", done: true, active: false },
    { id: "2", title: "Picked Up", subtitle: "Package collected from sender", timestamp: "—", done: true, active: false },
    { id: "3", title: "In Transit", subtitle: "—", timestamp: "—", done: false, active: true },
    { id: "4", title: "Delivered", subtitle: "—", timestamp: "—", done: false, active: false },
  ],
  in_transit: [
    { id: "1", title: "Order Placed", subtitle: "Booking confirmed", timestamp: "—", done: true, active: false },
    { id: "2", title: "Picked Up", subtitle: "Package collected", timestamp: "—", done: true, active: false },
    { id: "3", title: "In Transit", subtitle: "On the way to delivery hub", timestamp: "—", done: false, active: true },
    { id: "4", title: "Delivered", subtitle: "—", timestamp: "—", done: false, active: false },
  ],
  delivered: [
    { id: "1", title: "Order Placed", subtitle: "Booking confirmed", timestamp: "—", done: true, active: false },
    { id: "2", title: "Picked Up", subtitle: "Package collected", timestamp: "—", done: true, active: false },
    { id: "3", title: "In Transit", subtitle: "In transit", timestamp: "—", done: true, active: false },
    { id: "4", title: "Delivered", subtitle: "Package delivered successfully", timestamp: "—", done: true, active: false },
  ],
};

export default function OrderDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getBookingById, loadBookings } = useBooking();

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const booking = getBookingById(id ?? "");

  const statusMap: Record<string, { color: string; label: string }> = {
    booked: { color: colors.primary, label: "Booked" },
    picked_up: { color: colors.warning, label: "Picked Up" },
    in_transit: { color: colors.accent, label: "In Transit" },
    delivered: { color: colors.success, label: "Delivered" },
    cancelled: { color: colors.destructive, label: "Cancelled" },
    pending: { color: colors.mutedForeground, label: "Pending" },
  };

  if (!booking) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.mutedForeground }]}>
          Order not found
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.primary, fontFamily: "Inter_500Medium" }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const status = statusMap[booking.status] ?? statusMap["pending"];
  const events = STATUS_EVENTS[booking.status] ?? STATUS_EVENTS["booked"];
  const gst = Math.round(booking.totalAmount * 0.18 / 1.18);

  const date = new Date(booking.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 16,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.headerTitle,
              { color: colors.foreground, fontFamily: "Inter_700Bold" },
            ]}
            numberOfLines={1}
          >
            {booking.awb ?? booking.id}
          </Text>
          <Text
            style={[
              styles.headerSub,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {date}
          </Text>
        </View>
        <View
          style={[
            styles.statusPill,
            { backgroundColor: status.color + "20", borderRadius: 8 },
          ]}
        >
          <Text
            style={{
              color: status.color,
              fontSize: 12,
              fontFamily: "Inter_600SemiBold",
            }}
          >
            {status.label}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 24),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text
            style={[
              styles.cardTitle,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            Route
          </Text>
          <View style={styles.routeRow}>
            <View style={styles.routeItem}>
              <Feather name="map-pin" size={14} color={colors.primary} />
              <Text style={[styles.routePin, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                {booking.pickupPincode}
              </Text>
              <Text style={[styles.routeCity, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {booking.senderAddress?.city || "—"}
              </Text>
            </View>
            <Feather name="arrow-right" size={18} color={colors.mutedForeground} />
            <View style={[styles.routeItem, { alignItems: "flex-end" }]}>
              <Feather name="flag" size={14} color={colors.success} />
              <Text style={[styles.routePin, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                {booking.deliveryPincode}
              </Text>
              <Text style={[styles.routeCity, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {booking.receiverAddress?.city || "—"}
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text
            style={[
              styles.cardTitle,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            Tracking
          </Text>
          <TrackingTimeline events={events} />
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text
            style={[
              styles.cardTitle,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            Courier Details
          </Text>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>Provider</Text>
            <Text style={[styles.detailValue, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>{booking.selectedCourier?.name ?? "—"}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>ETA</Text>
            <Text style={[styles.detailValue, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>{booking.selectedCourier?.eta ?? "—"}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>Amount</Text>
            <Text style={[styles.detailValue, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>₹{booking.totalAmount}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  notFound: { fontSize: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16 },
  headerSub: { fontSize: 12, marginTop: 2 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4 },
  scroll: { padding: 16, gap: 12 },
  card: { padding: 16, borderWidth: 1, gap: 12 },
  cardTitle: { fontSize: 15, marginBottom: 4 },
  routeRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  routeItem: { gap: 4 },
  routePin: { fontSize: 24 },
  routeCity: { fontSize: 13 },
  detailRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  detailLabel: { fontSize: 13 },
  detailValue: { fontSize: 13 },
});
