import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function PhoneScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await login(cleaned);
      router.push({ pathname: "/(auth)/otp", params: { phone: cleaned } });
    } catch (_e) {
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.primary + "22", colors.background]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            {
              paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20),
              paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
            },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoRow}>
            <View
              style={[
                styles.logoBox,
                { backgroundColor: colors.primary, borderRadius: colors.radius },
              ]}
            >
              <Feather name="package" size={28} color="#fff" />
            </View>
            <Text
              style={[
                styles.appName,
                { color: colors.foreground, fontFamily: "Inter_700Bold" },
              ]}
            >
              ViaSetu
            </Text>
          </View>

          <View style={styles.heroSection}>
            <Text
              style={[
                styles.headline,
                { color: colors.foreground, fontFamily: "Inter_700Bold" },
              ]}
            >
              Ship anything,{"\n"}anywhere in India
            </Text>
            <Text
              style={[
                styles.sub,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              Compare top couriers, book in seconds, track in real-time.
            </Text>
          </View>

          <View style={styles.formCard}>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius * 1.5,
                },
              ]}
            >
              <Text
                style={[
                  styles.cardTitle,
                  { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
                ]}
              >
                Enter your mobile number
              </Text>
              <Text
                style={[
                  styles.cardSub,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                We'll send an OTP to verify your number
              </Text>

              <Input
                label="Mobile number"
                placeholder="98765 43210"
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={(t) => {
                  setPhone(t.replace(/\D/g, ""));
                  if (error) setError("");
                }}
                error={error}
                leftIcon={
                  <Text
                    style={[
                      styles.prefix,
                      {
                        color: colors.foreground,
                        fontFamily: "Inter_500Medium",
                      },
                    ]}
                  >
                    +91
                  </Text>
                }
              />

              <Button
                title="Send OTP"
                onPress={handleSendOtp}
                loading={loading}
                fullWidth
                size="lg"
              />

              <Text
                style={[
                  styles.hint,
                  { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                ]}
              >
                Use OTP: 123456 for demo
              </Text>
            </View>
          </View>

          <View style={styles.features}>
            {[
              { icon: "zap" as const, label: "Instant booking" },
              { icon: "shield" as const, label: "Insured shipments" },
              { icon: "map-pin" as const, label: "Real-time tracking" },
            ].map((f) => (
              <View key={f.label} style={styles.featureItem}>
                <View
                  style={[
                    styles.featureIcon,
                    { backgroundColor: colors.primary + "15", borderRadius: 20 },
                  ]}
                >
                  <Feather name={f.icon} size={16} color={colors.primary} />
                </View>
                <Text
                  style={[
                    styles.featureLabel,
                    { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
                  ]}
                >
                  {f.label}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 20 },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 40,
  },
  logoBox: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  appName: { fontSize: 24 },
  heroSection: { marginBottom: 32, gap: 10 },
  headline: { fontSize: 36, lineHeight: 44 },
  sub: { fontSize: 16, lineHeight: 24 },
  formCard: { marginBottom: 32 },
  card: {
    padding: 24,
    borderWidth: 1,
    gap: 16,
  },
  cardTitle: { fontSize: 18 },
  cardSub: { fontSize: 14, marginTop: -8 },
  prefix: { fontSize: 16 },
  hint: { fontSize: 12, textAlign: "center" },
  features: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
  },
  featureItem: { alignItems: "center", gap: 8 },
  featureIcon: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  featureLabel: { fontSize: 12, textAlign: "center" },
});
