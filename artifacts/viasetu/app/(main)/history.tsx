import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BookingCardSkeleton } from "@/components/SkeletonLoader";
import { EmptyState } from "@/components/EmptyState";
import { useBooking, type Booking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

const STATUS_COLORS: Record<string, { bg: string; text: string; label: string }> = {};

function BookingCard({ booking, onPress }: { booking: Booking; onPress: () => void }) {
  const colors = useColors();

  const statusMap: Record<string, { color: string; label: string }> = {
    booked: { color: colors.primary, label: "Booked" },
    picked_up: { color: colors.warning, label: "Picked Up" },
    in_transit: { color: colors.accent, label: "In Transit" },
    delivered: { color: colors.success, label: "Delivered" },
    cancelled: { color: colors.destructive, label: "Cancelled" },
    pending: { color: colors.mutedForeground, label: "Pending" },
  };

  const status = statusMap[booking.status] ?? statusMap["pending"];
  const date = new Date(booking.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.awbRow}>
          <View
            style={[
              styles.packageIcon,
              { backgroundColor: colors.primary + "15", borderRadius: 10 },
            ]}
          >
            <Feather name="package" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.awb,
                { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
              ]}
            >
              {booking.awb ?? "—"}
            </Text>
            <Text
              style={[
                styles.date,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              {date}
            </Text>
          </View>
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
              fontSize: 11,
              fontFamily: "Inter_600SemiBold",
            }}
          >
            {status.label}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.routeRow}>
        <View style={styles.routeItem}>
          <Text
            style={[
              styles.routeLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            From
          </Text>
          <Text
            style={[
              styles.routePin,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            {booking.pickupPincode}
          </Text>
          <Text
            style={[
              styles.routeCity,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {booking.senderAddress?.city || "—"}
          </Text>
        </View>
        <View style={styles.routeArrow}>
          <Feather name="arrow-right" size={16} color={colors.mutedForeground} />
        </View>
        <View style={styles.routeItem}>
          <Text
            style={[
              styles.routeLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            To
          </Text>
          <Text
            style={[
              styles.routePin,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            {booking.deliveryPincode}
          </Text>
          <Text
            style={[
              styles.routeCity,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {booking.receiverAddress?.city || "—"}
          </Text>
        </View>
        <View style={styles.priceBlock}>
          <Text
            style={[
              styles.priceLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {booking.selectedCourier?.name ?? "—"}
          </Text>
          <Text
            style={[
              styles.price,
              { color: colors.primary, fontFamily: "Inter_700Bold" },
            ]}
          >
            ₹{booking.totalAmount}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function HistoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { bookings, loadBookings, isLoading } = useBooking();

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === "web" ? 34 : 0);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 20,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text
          style={[
            styles.headerTitle,
            { color: colors.foreground, fontFamily: "Inter_700Bold" },
          ]}
        >
          Order History
        </Text>
        <Text
          style={[
            styles.headerSub,
            { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
          ]}
        >
          {bookings.length} shipment{bookings.length !== 1 ? "s" : ""}
        </Text>
      </View>

      {isLoading ? (
        <View style={{ padding: 16 }}>
          {[1, 2, 3].map((i) => (
            <BookingCardSkeleton key={i} />
          ))}
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.list,
            {
              paddingBottom: bottomPad + 100,
            },
          ]}
          showsVerticalScrollIndicator={false}
          scrollEnabled={bookings.length > 0}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={loadBookings}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="inbox"
              title="No shipments yet"
              subtitle="Book your first shipment and track it right here."
              action={{
                label: "Book a Shipment",
                onPress: () => router.push("/booking"),
              }}
            />
          }
          renderItem={({ item }) => (
            <BookingCard
              booking={item}
              onPress={() =>
                router.push({ pathname: "/order/[id]", params: { id: item.id } })
              }
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 28 },
  headerSub: { fontSize: 14, marginTop: 2 },
  list: { padding: 16, flexGrow: 1 },
  card: { padding: 16, borderWidth: 1, marginBottom: 12 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  awbRow: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  packageIcon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  awb: { fontSize: 15 },
  date: { fontSize: 12, marginTop: 2 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4 },
  divider: { height: 1, marginBottom: 12 },
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  routeItem: { flex: 1, gap: 2 },
  routeLabel: { fontSize: 11 },
  routePin: { fontSize: 16 },
  routeCity: { fontSize: 12 },
  routeArrow: { paddingHorizontal: 4 },
  priceBlock: { alignItems: "flex-end", gap: 2 },
  priceLabel: { fontSize: 11 },
  price: { fontSize: 18 },
});
