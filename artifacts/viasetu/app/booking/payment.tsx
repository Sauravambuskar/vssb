import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

const PAYMENT_METHODS = [
  { id: "upi", icon: "smartphone" as const, label: "UPI", sub: "GPay, PhonePe, Paytm" },
  { id: "card", icon: "credit-card" as const, label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" },
  { id: "netbanking", icon: "globe" as const, label: "Net Banking", sub: "All major banks" },
  { id: "cod", icon: "package" as const, label: "Cash on Pickup", sub: "Pay when courier picks up" },
];

export default function PaymentScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentBooking, confirmBooking, resetBooking } = useBooking();

  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookedAwb, setBookedAwb] = useState("");

  const courier = currentBooking.selectedCourier;
  const gst = Math.round((courier?.price ?? 0) * 0.18);
  const total = (courier?.price ?? 0) + gst;

  const handlePay = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    try {
      const mockPaymentId =
        "pay_" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 7).toUpperCase();
      const booking = await confirmBooking(mockPaymentId);
      setBookedAwb(booking.awb ?? booking.id);
      setSuccess(true);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDone = () => {
    resetBooking();
    router.replace("/(main)/home");
  };

  if (success) {
    return (
      <View
        style={[
          styles.successContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <View
          style={[
            styles.successIcon,
            { backgroundColor: colors.success + "20", borderRadius: 60 },
          ]}
        >
          <Feather name="check-circle" size={64} color={colors.success} />
        </View>
        <Text
          style={[
            styles.successTitle,
            { color: colors.foreground, fontFamily: "Inter_700Bold" },
          ]}
        >
          Booking Confirmed!
        </Text>
        <Text
          style={[
            styles.successSub,
            { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
          ]}
        >
          Your shipment has been booked successfully
        </Text>
        <View
          style={[
            styles.awbCard,
            {
              backgroundColor: colors.secondary,
              borderRadius: colors.radius,
            },
          ]}
        >
          <Text
            style={[
              styles.awbLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Tracking Number (AWB)
          </Text>
          <Text
            style={[
              styles.awbValue,
              { color: colors.primary, fontFamily: "Inter_700Bold" },
            ]}
          >
            {bookedAwb}
          </Text>
          <Text
            style={[
              styles.awbSub,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            via {courier?.name} · ETA {courier?.eta}
          </Text>
        </View>
        <Button
          title="Track My Shipment"
          onPress={() => {
            resetBooking();
            router.replace("/tracking");
          }}
          variant="outline"
          fullWidth
        />
        <Button title="Back to Home" onPress={handleDone} fullWidth />
      </View>
    );
  }

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: 20,
            paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.amountCard,
            { backgroundColor: colors.primary, borderRadius: colors.radius * 1.5 },
          ]}
        >
          <Text
            style={[
              styles.amountLabel,
              { color: "rgba(255,255,255,0.75)", fontFamily: "Inter_400Regular" },
            ]}
          >
            Total Amount
          </Text>
          <Text
            style={[
              styles.amountValue,
              { color: "#fff", fontFamily: "Inter_700Bold" },
            ]}
          >
            ₹{total}
          </Text>
          <Text
            style={[
              styles.amountSub,
              { color: "rgba(255,255,255,0.65)", fontFamily: "Inter_400Regular" },
            ]}
          >
            ₹{courier?.price} + ₹{gst} GST · {courier?.name}
          </Text>
        </View>

        <Text
          style={[
            styles.methodTitle,
            { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
          ]}
        >
          Payment Method
        </Text>

        {PAYMENT_METHODS.map((method) => (
          <Pressable
            key={method.id}
            onPress={() => setSelectedMethod(method.id)}
            style={[
              styles.methodCard,
              {
                backgroundColor:
                  selectedMethod === method.id ? colors.secondary : colors.card,
                borderColor:
                  selectedMethod === method.id ? colors.primary : colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <View
              style={[
                styles.methodIcon,
                {
                  backgroundColor:
                    selectedMethod === method.id
                      ? colors.primary + "20"
                      : colors.muted,
                  borderRadius: 10,
                },
              ]}
            >
              <Feather
                name={method.icon}
                size={20}
                color={
                  selectedMethod === method.id ? colors.primary : colors.mutedForeground
                }
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.methodLabel,
                  {
                    color: colors.foreground,
                    fontFamily: "Inter_600SemiBold",
                  },
                ]}
              >
                {method.label}
              </Text>
              <Text
                style={[
                  styles.methodSub,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                {method.sub}
              </Text>
            </View>
            <View
              style={[
                styles.radioOuter,
                {
                  borderColor:
                    selectedMethod === method.id ? colors.primary : colors.border,
                },
              ]}
            >
              {selectedMethod === method.id && (
                <View
                  style={[
                    styles.radioInner,
                    { backgroundColor: colors.primary },
                  ]}
                />
              )}
            </View>
          </Pressable>
        ))}

        <View style={styles.secureRow}>
          <Feather name="lock" size={12} color={colors.mutedForeground} />
          <Text
            style={[
              styles.secureText,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Secured by Razorpay · 256-bit SSL encryption
          </Text>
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
          title={`Pay ₹${total}`}
          onPress={handlePay}
          loading={loading}
          fullWidth
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 16, gap: 14 },
  amountCard: { padding: 24, alignItems: "center", gap: 6 },
  amountLabel: { fontSize: 14 },
  amountValue: { fontSize: 42 },
  amountSub: { fontSize: 13 },
  methodTitle: { fontSize: 16, marginTop: 4 },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1.5,
    gap: 12,
  },
  methodIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  methodLabel: { fontSize: 15 },
  methodSub: { fontSize: 12, marginTop: 2 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  secureRow: { flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "center" },
  secureText: { fontSize: 12 },
  footer: { padding: 16, paddingTop: 12, borderTopWidth: 1 },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    gap: 16,
  },
  successIcon: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  successTitle: { fontSize: 28 },
  successSub: { fontSize: 16, textAlign: "center" },
  awbCard: { padding: 20, alignItems: "center", gap: 6, width: "100%", marginVertical: 8 },
  awbLabel: { fontSize: 13 },
  awbValue: { fontSize: 22 },
  awbSub: { fontSize: 13 },
});
