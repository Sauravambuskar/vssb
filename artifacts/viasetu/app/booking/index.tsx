import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BookingStepIndicator } from "@/components/BookingStepIndicator";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

export default function BookingPincodeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { updateBooking, currentBooking } = useBooking();

  const [pickupPin, setPickupPin] = useState(currentBooking.pickupPincode ?? "");
  const [deliveryPin, setDeliveryPin] = useState(currentBooking.deliveryPincode ?? "");
  const [errors, setErrors] = useState<{ pickup?: string; delivery?: string }>({});

  const validate = () => {
    const e: { pickup?: string; delivery?: string } = {};
    if (pickupPin.length !== 6) e.pickup = "Enter a valid 6-digit pincode";
    if (deliveryPin.length !== 6) e.delivery = "Enter a valid 6-digit pincode";
    if (pickupPin === deliveryPin && pickupPin.length === 6)
      e.delivery = "Delivery pincode must differ from pickup";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    updateBooking({ pickupPincode: pickupPin, deliveryPincode: deliveryPin });
    router.push("/booking/package");
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <BookingStepIndicator currentStep={0} />

        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            {
              paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
            },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <Text
            style={[
              styles.heading,
              { color: colors.foreground, fontFamily: "Inter_700Bold" },
            ]}
          >
            Where to ship?
          </Text>
          <Text
            style={[
              styles.sub,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Enter pickup and delivery pincodes to compare couriers
          </Text>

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
            <View style={styles.pinRow}>
              <View
                style={[
                  styles.pinDot,
                  { backgroundColor: colors.primary, borderRadius: 6 },
                ]}
              />
              <Input
                label="Pickup Pincode"
                placeholder="110001"
                keyboardType="number-pad"
                maxLength={6}
                value={pickupPin}
                onChangeText={(t) => {
                  setPickupPin(t.replace(/\D/g, ""));
                  if (errors.pickup) setErrors((e) => ({ ...e, pickup: undefined }));
                }}
                error={errors.pickup}
                containerStyle={{ flex: 1 }}
                leftIcon={
                  <Feather name="map-pin" size={16} color={colors.primary} />
                }
              />
            </View>

            <View
              style={[styles.vLine, { backgroundColor: colors.border }]}
            />

            <View style={styles.pinRow}>
              <View
                style={[
                  styles.pinDot,
                  { backgroundColor: colors.success, borderRadius: 6 },
                ]}
              />
              <Input
                label="Delivery Pincode"
                placeholder="400001"
                keyboardType="number-pad"
                maxLength={6}
                value={deliveryPin}
                onChangeText={(t) => {
                  setDeliveryPin(t.replace(/\D/g, ""));
                  if (errors.delivery)
                    setErrors((e) => ({ ...e, delivery: undefined }));
                }}
                error={errors.delivery}
                containerStyle={{ flex: 1 }}
                leftIcon={
                  <Feather name="flag" size={16} color={colors.success} />
                }
              />
            </View>
          </View>

          <View style={styles.tips}>
            {[
              "Pan-India delivery coverage",
              "Compare 5+ courier partners",
              "Instant price & ETA estimates",
            ].map((tip) => (
              <View key={tip} style={styles.tipRow}>
                <Feather name="check-circle" size={14} color={colors.success} />
                <Text
                  style={[
                    styles.tipText,
                    { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                  ]}
                >
                  {tip}
                </Text>
              </View>
            ))}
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
            title="Continue to Package Details"
            onPress={handleNext}
            fullWidth
            size="lg"
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 20, gap: 0 },
  heading: { fontSize: 26, marginBottom: 6 },
  sub: { fontSize: 15, marginBottom: 24, lineHeight: 22 },
  card: { padding: 20, borderWidth: 1, gap: 16, marginBottom: 24 },
  pinRow: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  pinDot: { width: 12, height: 12, marginBottom: 18 },
  vLine: { height: 1, marginLeft: 24 },
  tips: { gap: 10 },
  tipRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  tipText: { fontSize: 14 },
  footer: {
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
});
