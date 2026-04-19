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
import { useBooking } from "@/context/BookingContext";
import { useColors } from "@/hooks/useColors";

export default function PackageScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { updateBooking, currentBooking } = useBooking();

  const pkg = currentBooking.packageDetails;
  const [weight, setWeight] = useState(pkg?.weight ?? "");
  const [length, setLength] = useState(pkg?.length ?? "");
  const [width, setWidth] = useState(pkg?.width ?? "");
  const [height, setHeight] = useState(pkg?.height ?? "");
  const [description, setDescription] = useState(pkg?.description ?? "");
  const [fragile, setFragile] = useState(pkg?.fragile ?? false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!weight || parseFloat(weight) <= 0) e.weight = "Enter package weight";
    if (!length || parseFloat(length) <= 0) e.length = "Enter length";
    if (!width || parseFloat(width) <= 0) e.width = "Enter width";
    if (!height || parseFloat(height) <= 0) e.height = "Enter height";
    if (!description.trim()) e.description = "Describe package contents";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    updateBooking({
      packageDetails: { weight, length, width, height, description, fragile },
    });
    router.push("/booking/address");
  };

  const weightOptions = ["0.5", "1", "2", "5", "10"];

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <BookingStepIndicator currentStep={1} />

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
            Package Details
          </Text>
          <Text
            style={[
              styles.sub,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            Provide accurate dimensions for the best courier rates
          </Text>

          <Text
            style={[
              styles.cardLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
            ]}
          >
            WEIGHT (KG)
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
            <Input
              placeholder="e.g. 1.5"
              keyboardType="decimal-pad"
              value={weight}
              onChangeText={(t) => {
                setWeight(t);
                if (errors.weight) setErrors((e) => ({ ...e, weight: "" }));
              }}
              error={errors.weight}
              leftIcon={<Feather name="package" size={16} color={colors.primary} />}
            />
            <View style={styles.chipRow}>
              {weightOptions.map((w) => (
                <Pressable
                  key={w}
                  onPress={() => setWeight(w)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor:
                        weight === w ? colors.primary : colors.muted,
                      borderRadius: 20,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color:
                          weight === w
                            ? colors.primaryForeground
                            : colors.foreground,
                        fontFamily: "Inter_500Medium",
                      },
                    ]}
                  >
                    {w} kg
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <Text
            style={[
              styles.cardLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
            ]}
          >
            DIMENSIONS (CM)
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
            <View style={styles.dimRow}>
              <Input
                label="L"
                placeholder="cm"
                keyboardType="decimal-pad"
                value={length}
                onChangeText={setLength}
                error={errors.length}
                containerStyle={{ flex: 1 }}
              />
              <Input
                label="W"
                placeholder="cm"
                keyboardType="decimal-pad"
                value={width}
                onChangeText={setWidth}
                error={errors.width}
                containerStyle={{ flex: 1 }}
              />
              <Input
                label="H"
                placeholder="cm"
                keyboardType="decimal-pad"
                value={height}
                onChangeText={setHeight}
                error={errors.height}
                containerStyle={{ flex: 1 }}
              />
            </View>
          </View>

          <Text
            style={[
              styles.cardLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
            ]}
          >
            PACKAGE CONTENTS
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
            <Input
              placeholder="e.g. Clothing, electronics, books..."
              value={description}
              onChangeText={(t) => {
                setDescription(t);
                if (errors.description) setErrors((e) => ({ ...e, description: "" }));
              }}
              error={errors.description}
              leftIcon={<Feather name="edit-3" size={16} color={colors.primary} />}
            />

            <Pressable
              onPress={() => setFragile(!fragile)}
              style={[
                styles.fragileRow,
                {
                  backgroundColor: fragile ? colors.warning + "15" : colors.muted,
                  borderRadius: 10,
                },
              ]}
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    borderColor: fragile ? colors.warning : colors.border,
                    backgroundColor: fragile ? colors.warning : "transparent",
                    borderRadius: 5,
                  },
                ]}
              >
                {fragile && (
                  <Feather name="check" size={10} color="#fff" />
                )}
              </View>
              <Text
                style={[
                  styles.fragileLabel,
                  {
                    color: fragile ? colors.warning : colors.foreground,
                    fontFamily: "Inter_500Medium",
                  },
                ]}
              >
                Fragile / Handle with care
              </Text>
              <Feather name="alert-triangle" size={16} color={fragile ? colors.warning : colors.mutedForeground} />
            </Pressable>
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
          <Button title="Continue to Addresses" onPress={handleNext} fullWidth size="lg" />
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
  cardLabel: { fontSize: 12, marginBottom: 8, marginLeft: 2, letterSpacing: 0.5 },
  card: { padding: 16, borderWidth: 1, marginBottom: 20, gap: 14 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 6 },
  chipText: { fontSize: 13 },
  dimRow: { flexDirection: "row", gap: 10 },
  fragileRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  fragileLabel: { flex: 1, fontSize: 14 },
  footer: {
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
});
