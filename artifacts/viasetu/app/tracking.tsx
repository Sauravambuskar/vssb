import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { TrackingTimeline, TrackingEvent } from "@/components/TrackingTimeline";
import { useColors } from "@/hooks/useColors";

const MOCK_EVENTS: TrackingEvent[] = [
  {
    id: "1",
    title: "Order Placed",
    subtitle: "Your shipment booking is confirmed",
    timestamp: "Apr 19, 2026 · 10:00 AM",
    done: true,
    active: false,
  },
  {
    id: "2",
    title: "Pickup Scheduled",
    subtitle: "Courier will pick up today between 2–5 PM",
    timestamp: "Apr 19, 2026 · 11:30 AM",
    done: true,
    active: false,
  },
  {
    id: "3",
    title: "Picked Up",
    subtitle: "Package collected from sender",
    timestamp: "Apr 19, 2026 · 3:45 PM",
    done: true,
    active: false,
  },
  {
    id: "4",
    title: "In Transit",
    subtitle: "Package is on the way to delivery hub",
    timestamp: "Apr 20, 2026 · 8:00 AM",
    done: false,
    active: true,
  },
  {
    id: "5",
    title: "Out for Delivery",
    subtitle: "Package will be delivered today",
    timestamp: "—",
    done: false,
    active: false,
  },
  {
    id: "6",
    title: "Delivered",
    subtitle: "Package delivered successfully",
    timestamp: "—",
    done: false,
    active: false,
  },
];

export default function TrackingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [awb, setAwb] = useState("");
  const [tracked, setTracked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const handleTrack = async () => {
    if (!awb.trim()) {
      setError("Enter an AWB / tracking number");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setTracked(true);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: topPad + 20,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 24),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageHeader}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={22} color={colors.foreground} />
          </Pressable>
          <Text
            style={[
              styles.pageTitle,
              { color: colors.foreground, fontFamily: "Inter_700Bold" },
            ]}
          >
            Track Shipment
          </Text>
        </View>

        <View
          style={[
            styles.searchCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Input
            placeholder="Enter AWB or tracking number"
            value={awb}
            onChangeText={(t) => {
              setAwb(t.toUpperCase());
              if (error) setError("");
              if (tracked) setTracked(false);
            }}
            error={error}
            autoCapitalize="characters"
            leftIcon={<Feather name="search" size={16} color={colors.primary} />}
          />
          <Button
            title="Track"
            onPress={handleTrack}
            loading={loading}
            fullWidth
            size="md"
          />
          <Text
            style={[
              styles.hint,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Demo: enter any tracking number
          </Text>
        </View>

        {tracked && (
          <View>
            <LinearGradient
              colors={[colors.primary, colors.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.trackingBanner, { borderRadius: colors.radius }]}
            >
              <View>
                <Text
                  style={[
                    styles.bannerLabel,
                    { color: "rgba(255,255,255,0.75)", fontFamily: "Inter_400Regular" },
                  ]}
                >
                  Tracking Number
                </Text>
                <Text
                  style={[
                    styles.bannerAwb,
                    { color: "#fff", fontFamily: "Inter_700Bold" },
                  ]}
                >
                  {awb}
                </Text>
              </View>
              <View style={styles.bannerStatus}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: colors.warning },
                  ]}
                />
                <Text
                  style={[
                    styles.bannerStatusText,
                    { color: "#fff", fontFamily: "Inter_600SemiBold" },
                  ]}
                >
                  In Transit
                </Text>
              </View>
            </LinearGradient>

            <View style={styles.metaRow}>
              <View
                style={[
                  styles.metaChip,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderRadius: 10,
                  },
                ]}
              >
                <Feather name="truck" size={14} color={colors.primary} />
                <Text
                  style={[
                    styles.metaText,
                    { color: colors.foreground, fontFamily: "Inter_500Medium" },
                  ]}
                >
                  Delhivery
                </Text>
              </View>
              <View
                style={[
                  styles.metaChip,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderRadius: 10,
                  },
                ]}
              >
                <Feather name="calendar" size={14} color={colors.success} />
                <Text
                  style={[
                    styles.metaText,
                    { color: colors.foreground, fontFamily: "Inter_500Medium" },
                  ]}
                >
                  ETA Apr 22
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.timelineCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Text
                style={[
                  styles.timelineTitle,
                  { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
                ]}
              >
                Tracking Timeline
              </Text>
              <TrackingTimeline events={MOCK_EVENTS} />
            </View>
          </View>
        )}

        {!tracked && (
          <View style={styles.recentSection}>
            <Text
              style={[
                styles.recentTitle,
                { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
              ]}
            >
              Track from History
            </Text>
            <Pressable
              onPress={() => router.push("/(main)/history")}
              style={[
                styles.historyLink,
                {
                  backgroundColor: colors.muted,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Feather name="clock" size={18} color={colors.primary} />
              <Text
                style={[
                  styles.historyLinkText,
                  { color: colors.primary, fontFamily: "Inter_500Medium" },
                ]}
              >
                View Order History
              </Text>
              <Feather name="chevron-right" size={16} color={colors.primary} />
            </Pressable>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  backBtn: { padding: 4 },
  pageTitle: { fontSize: 26 },
  searchCard: { padding: 16, borderWidth: 1, gap: 12, marginBottom: 24 },
  hint: { fontSize: 12, textAlign: "center" },
  trackingBanner: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  bannerLabel: { fontSize: 12, marginBottom: 4 },
  bannerAwb: { fontSize: 18 },
  bannerStatus: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  bannerStatusText: { fontSize: 14 },
  metaRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  metaText: { fontSize: 13 },
  timelineCard: { padding: 20, borderWidth: 1, marginBottom: 16 },
  timelineTitle: { fontSize: 15, marginBottom: 20 },
  recentSection: { gap: 12 },
  recentTitle: { fontSize: 16 },
  historyLink: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 10,
  },
  historyLinkText: { flex: 1, fontSize: 15 },
});
