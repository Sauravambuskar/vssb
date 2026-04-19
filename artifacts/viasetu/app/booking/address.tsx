import { Feather } from "@expo/vector-icons";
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

import { BookingStepIndicator } from "@/components/BookingStepIndicator";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { AddressDetails, useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

type AddressType = "sender" | "receiver";

function AddressForm({
  label,
  type,
  initial,
  pincode,
  onSave,
}: {
  label: string;
  type: AddressType;
  initial: Partial<AddressDetails>;
  pincode?: string;
  onSave: (data: AddressDetails) => void;
}) {
  const colors = useColors();
  const [data, setData] = useState<Partial<AddressDetails>>({
    pincode: pincode ?? "",
    ...initial,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(!!initial.name);

  const update = (key: keyof AddressDetails, val: string) => {
    setData((d) => ({ ...d, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!data.name?.trim()) e.name = "Name is required";
    if (!data.phone || data.phone.replace(/\D/g, "").length !== 10)
      e.phone = "Enter valid 10-digit number";
    if (!data.address?.trim()) e.address = "Address is required";
    if (!data.city?.trim()) e.city = "City is required";
    if (!data.state?.trim()) e.state = "State is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(data as AddressDetails);
    setSaved(true);
  };

  return (
    <View
      style={[
        styles.addressCard,
        {
          backgroundColor: colors.card,
          borderColor: saved ? colors.success : colors.border,
          borderRadius: colors.radius,
        },
      ]}
    >
      <View style={styles.addressHeader}>
        <View
          style={[
            styles.addressIcon,
            {
              backgroundColor:
                type === "sender" ? colors.primary + "15" : colors.success + "15",
              borderRadius: 10,
            },
          ]}
        >
          <Feather
            name={type === "sender" ? "map-pin" : "flag"}
            size={18}
            color={type === "sender" ? colors.primary : colors.success}
          />
        </View>
        <View>
          <Text
            style={[
              styles.addressTitle,
              { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
            ]}
          >
            {label}
          </Text>
          {saved && (
            <Text
              style={[
                styles.savedTag,
                { color: colors.success, fontFamily: "Inter_500Medium" },
              ]}
            >
              Saved
            </Text>
          )}
        </View>
        {saved && (
          <Pressable
            onPress={() => setSaved(false)}
            style={{ marginLeft: "auto" }}
          >
            <Feather name="edit-2" size={16} color={colors.primary} />
          </Pressable>
        )}
      </View>

      {!saved && (
        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="Contact name"
            value={data.name ?? ""}
            onChangeText={(t) => update("name", t)}
            error={errors.name}
          />
          <Input
            label="Phone"
            placeholder="10-digit number"
            keyboardType="phone-pad"
            maxLength={10}
            value={data.phone ?? ""}
            onChangeText={(t) => update("phone", t.replace(/\D/g, ""))}
            error={errors.phone}
          />
          <Input
            label="Address Line"
            placeholder="House/flat, street, area"
            value={data.address ?? ""}
            onChangeText={(t) => update("address", t)}
            error={errors.address}
          />
          <View style={styles.rowInputs}>
            <Input
              label="City"
              placeholder="City"
              value={data.city ?? ""}
              onChangeText={(t) => update("city", t)}
              error={errors.city}
              containerStyle={{ flex: 1 }}
            />
            <Input
              label="State"
              placeholder="State"
              value={data.state ?? ""}
              onChangeText={(t) => update("state", t)}
              error={errors.state}
              containerStyle={{ flex: 1 }}
            />
          </View>
          <Input
            label="Pincode"
            placeholder="6-digit pincode"
            keyboardType="number-pad"
            maxLength={6}
            value={data.pincode ?? ""}
            onChangeText={(t) => update("pincode", t.replace(/\D/g, ""))}
          />
          <Button title="Save Address" onPress={handleSave} fullWidth />
        </View>
      )}

      {saved && (
        <View style={styles.savedPreview}>
          <Text
            style={[
              styles.savedLine,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {data.address}, {data.city}
          </Text>
          <Text
            style={[
              styles.savedLine,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            {data.state} — {data.pincode}
          </Text>
          <Text
            style={[
              styles.savedLine,
              { color: colors.foreground, fontFamily: "Inter_500Medium" },
            ]}
          >
            {data.name} | +91 {data.phone}
          </Text>
        </View>
      )}
    </View>
  );
}

export default function AddressScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentBooking, updateBooking } = useBooking();

  const [senderSaved, setSenderSaved] = useState<AddressDetails | null>(
    currentBooking.senderAddress?.name ? (currentBooking.senderAddress as AddressDetails) : null
  );
  const [receiverSaved, setReceiverSaved] = useState<AddressDetails | null>(
    currentBooking.receiverAddress?.name ? (currentBooking.receiverAddress as AddressDetails) : null
  );

  const handleNext = () => {
    if (!senderSaved || !receiverSaved) return;
    updateBooking({ senderAddress: senderSaved, receiverAddress: receiverSaved });
    router.push("/booking/couriers");
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <BookingStepIndicator currentStep={2} />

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
            Pickup & Delivery
          </Text>
          <Text
            style={[
              styles.sub,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Fill in both addresses to proceed
          </Text>

          <AddressForm
            label="Sender (Pickup)"
            type="sender"
            pincode={currentBooking.pickupPincode}
            initial={currentBooking.senderAddress ?? {}}
            onSave={(d) => setSenderSaved(d)}
          />

          <AddressForm
            label="Receiver (Delivery)"
            type="receiver"
            pincode={currentBooking.deliveryPincode}
            initial={currentBooking.receiverAddress ?? {}}
            onSave={(d) => setReceiverSaved(d)}
          />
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
            title="Compare Couriers"
            onPress={handleNext}
            fullWidth
            size="lg"
            disabled={!senderSaved || !receiverSaved}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 20, gap: 16 },
  heading: { fontSize: 26, marginBottom: 6 },
  sub: { fontSize: 15, marginBottom: 8, lineHeight: 22 },
  addressCard: { padding: 16, borderWidth: 1.5, gap: 14 },
  addressHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  addressIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  addressTitle: { fontSize: 16 },
  savedTag: { fontSize: 12, marginTop: 2 },
  form: { gap: 12 },
  rowInputs: { flexDirection: "row", gap: 10 },
  savedPreview: { gap: 4, paddingLeft: 4 },
  savedLine: { fontSize: 13, lineHeight: 20 },
  footer: { padding: 16, paddingTop: 12, borderTopWidth: 1 },
});
