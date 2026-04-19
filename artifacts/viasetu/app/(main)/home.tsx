import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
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
import Animated, {
  FadeInDown,
  FadeInRight,
} from "react-native-reanimated";

import { EmptyState } from "@/components/EmptyState";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

function QuickAction({
  icon,
  label,
  sublabel,
  color,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  color: string;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickAction,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.actionIcon,
          { backgroundColor: color + "18", borderRadius: 16 },
        ]}
      >
        {icon}
      </View>
      <Text
        style={[
          styles.actionLabel,
          { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.actionSub,
          { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
        ]}
      >
        {sublabel}
      </Text>
    </Pressable>
  );
}

function RecentBookingCard({
  booking,
  onPress,
}: {
  booking: import("@/context/BookingContext").Booking;
  onPress: () => void;
}) {
  const colors = useColors();
  const statusColors: Record<string, string> = {
    booked: colors.primary,
    picked_up: colors.warning,
    in_transit: colors.accent,
    delivered: colors.success,
    cancelled: colors.destructive,
    pending: colors.mutedForeground,
  };
  const statusLabel: Record<string, string> = {
    booked: "Booked",
    picked_up: "Picked Up",
    in_transit: "In Transit",
    delivered: "Delivered",
    cancelled: "Cancelled",
    pending: "Pending",
  };
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.recentCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.recentRow}>
        <View
          style={[
            styles.recentIcon,
            { backgroundColor: colors.primary + "15", borderRadius: 10 },
          ]}
        >
          <Feather name="package" size={18} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.recentAwb,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
            numberOfLines={1}
          >
            {booking.awb ?? booking.id.slice(0, 10)}
          </Text>
          <Text
            style={[
              styles.recentMeta,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {booking.selectedCourier?.name ?? "Courier"} •{" "}
            {booking.deliveryPincode}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusColors[booking.status] + "20",
              borderRadius: 6,
            },
          ]}
        >
          <Text
            style={{
              color: statusColors[booking.status],
              fontSize: 11,
              fontFamily: "Inter_600SemiBold",
            }}
          >
            {statusLabel[booking.status]}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const { bookings, loadBookings } = useBooking();

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === "web" ? 34 : 0);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const recentBookings = bookings.slice(0, 3);

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(400).springify()}>
          <LinearGradient
            colors={[colors.primary, colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.banner, { borderRadius: colors.radius * 1.5 }]}
          >
            <View>
              <Text
                style={[
                  styles.greeting,
                  { color: "rgba(255,255,255,0.75)", fontFamily: "Inter_400Regular" },
                ]}
              >
                Hello, {firstName}
              </Text>
              <Text
                style={[
                  styles.bannerTitle,
                  { color: "#fff", fontFamily: "Inter_700Bold" },
                ]}
              >
                Where to ship today?
              </Text>
            </View>
            <View style={styles.bannerIcon}>
              <MaterialCommunityIcons name="truck-fast" size={48} color="rgba(255,255,255,0.25)" />
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(400).springify()}>
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, fontFamily: "Inter_700Bold" },
            ]}
          >
            Quick Actions
          </Text>
          <View style={styles.quickGrid}>
            <QuickAction
              icon={<Feather name="package" size={24} color={colors.primary} />}
              label="Book Shipment"
              sublabel="Compare & book"
              color={colors.primary}
              onPress={() => router.push("/booking")}
            />
            <QuickAction
              icon={<Feather name="map-pin" size={24} color={colors.success} />}
              label="Track Order"
              sublabel="Real-time status"
              color={colors.success}
              onPress={() => router.push("/tracking")}
            />
            <QuickAction
              icon={<Feather name="clock" size={24} color={colors.warning} />}
              label="Order History"
              sublabel="Past shipments"
              color={colors.warning}
              onPress={() => router.push("/(main)/history")}
            />
            <QuickAction
              icon={
                <MaterialCommunityIcons
                  name="calculator-variant"
                  size={24}
                  color={colors.accent}
                />
              }
              label="Rate Calculator"
              sublabel="Estimate cost"
              color={colors.accent}
              onPress={() => router.push("/booking")}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInRight.delay(200).duration(400).springify()}>
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.foreground, fontFamily: "Inter_700Bold" },
              ]}
            >
              Recent Shipments
            </Text>
            {recentBookings.length > 0 && (
              <Pressable onPress={() => router.push("/(main)/history")}>
                <Text
                  style={[
                    styles.seeAll,
                    { color: colors.primary, fontFamily: "Inter_500Medium" },
                  ]}
                >
                  See all
                </Text>
              </Pressable>
            )}
          </View>

          {recentBookings.length === 0 ? (
            <View
              style={[
                styles.emptyShipments,
                {
                  backgroundColor: colors.muted,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Feather name="inbox" size={32} color={colors.mutedForeground} />
              <Text
                style={[
                  styles.emptyText,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                No shipments yet. Book your first one!
              </Text>
            </View>
          ) : (
            recentBookings.map((b) => (
              <RecentBookingCard
                key={b.id}
                booking={b}
                onPress={() => router.push({ pathname: "/order/[id]", params: { id: b.id } })}
              />
            ))
          )}
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(300).duration(400).springify()}
          style={[
            styles.promoCard,
            { backgroundColor: colors.secondary, borderRadius: colors.radius * 1.5 },
          ]}
        >
          <Text
            style={[
              styles.promoTitle,
              { color: colors.secondaryForeground, fontFamily: "Inter_700Bold" },
            ]}
          >
            Save up to 40%
          </Text>
          <Text
            style={[
              styles.promoSub,
              { color: colors.secondaryForeground + "cc", fontFamily: "Inter_400Regular" },
            ]}
          >
            Compare 5+ courier partners and choose the best rate for your shipment.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 16, gap: 0 },
  banner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    marginBottom: 24,
    overflow: "hidden",
  },
  greeting: { fontSize: 14, marginBottom: 4 },
  bannerTitle: { fontSize: 22, lineHeight: 30 },
  bannerIcon: { opacity: 0.6 },
  sectionTitle: { fontSize: 18, marginBottom: 14 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  seeAll: { fontSize: 14 },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  quickAction: {
    width: "47%",
    padding: 16,
    borderWidth: 1,
    gap: 8,
  },
  actionIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  actionLabel: { fontSize: 15 },
  actionSub: { fontSize: 12 },
  recentCard: {
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  recentRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  recentIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  recentAwb: { fontSize: 14 },
  recentMeta: { fontSize: 12, marginTop: 2 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4 },
  emptyShipments: {
    padding: 24,
    alignItems: "center",
    gap: 10,
    marginBottom: 24,
  },
  emptyText: { fontSize: 14, textAlign: "center" },
  promoCard: { padding: 20, marginTop: 4, gap: 8 },
  promoTitle: { fontSize: 18 },
  promoSub: { fontSize: 14, lineHeight: 22 },
});
