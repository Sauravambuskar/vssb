import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

function ProfileMenuItem({
  icon,
  label,
  value,
  onPress,
  destructive,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  destructive?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.menuIcon,
          {
            backgroundColor: destructive ? colors.destructive + "15" : colors.primary + "15",
            borderRadius: 10,
          },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={destructive ? colors.destructive : colors.primary}
        />
      </View>
      <Text
        style={[
          styles.menuLabel,
          {
            color: destructive ? colors.destructive : colors.foreground,
            fontFamily: "Inter_500Medium",
          },
        ]}
      >
        {label}
      </Text>
      {value ? (
        <Text
          style={[
            styles.menuValue,
            { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
          ]}
        >
          {value}
        </Text>
      ) : (
        <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
      )}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout, updateProfile } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [saving, setSaving] = useState(false);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === "web" ? 34 : 0);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ name, email });
      setEditing(false);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/phone");
        },
      },
    ]);
  };

  const initials = (user?.name || user?.phone || "U")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 20, paddingBottom: bottomPad + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.primary, borderRadius: 50 },
            ]}
          >
            <Text
              style={[
                styles.avatarText,
                { color: colors.primaryForeground, fontFamily: "Inter_700Bold" },
              ]}
            >
              {initials}
            </Text>
          </View>
          <Text
            style={[
              styles.userName,
              { color: colors.foreground, fontFamily: "Inter_700Bold" },
            ]}
          >
            {user?.name || "Set your name"}
          </Text>
          <Text
            style={[
              styles.userPhone,
              { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
            ]}
          >
            +91 {user?.phone}
          </Text>
        </View>

        {editing ? (
          <View
            style={[
              styles.editCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <Text
              style={[
                styles.editTitle,
                { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
              ]}
            >
              Edit Profile
            </Text>
            <Input
              label="Full Name"
              placeholder="Your full name"
              value={name}
              onChangeText={setName}
            />
            <Input
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <View style={styles.editActions}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => setEditing(false)}
                style={{ flex: 1 }}
              />
              <Button
                title="Save"
                onPress={handleSave}
                loading={saving}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        ) : (
          <View style={styles.section}>
            <Text
              style={[
                styles.sectionLabel,
                { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
              ]}
            >
              ACCOUNT
            </Text>
            <View
              style={[
                styles.menuGroup,
                { borderColor: colors.border, borderRadius: colors.radius },
              ]}
            >
              <ProfileMenuItem
                icon="edit-2"
                label="Edit Profile"
                onPress={() => setEditing(true)}
              />
              <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
              <ProfileMenuItem
                icon="mail"
                label="Email"
                value={user?.email || "Not set"}
              />
              <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
              <ProfileMenuItem
                icon="phone"
                label="Phone"
                value={"+91 " + (user?.phone ?? "")}
              />
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
            ]}
          >
            SHIPMENTS
          </Text>
          <View
            style={[
              styles.menuGroup,
              { borderColor: colors.border, borderRadius: colors.radius },
            ]}
          >
            <ProfileMenuItem
              icon="package"
              label="My Orders"
              onPress={() => router.push("/(main)/history")}
            />
            <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
            <ProfileMenuItem
              icon="map-pin"
              label="Saved Addresses"
              value={`${(user?.savedAddresses ?? []).length} saved`}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionLabel,
              { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
            ]}
          >
            SUPPORT
          </Text>
          <View
            style={[
              styles.menuGroup,
              { borderColor: colors.border, borderRadius: colors.radius },
            ]}
          >
            <ProfileMenuItem icon="help-circle" label="Help & Support" />
            <View style={[styles.menuDivider, { backgroundColor: colors.border }]} />
            <ProfileMenuItem icon="info" label="About ViaSetu" />
          </View>
        </View>

        <View style={styles.section}>
          <View
            style={[
              styles.menuGroup,
              { borderColor: colors.border, borderRadius: colors.radius },
            ]}
          >
            <ProfileMenuItem
              icon="log-out"
              label="Logout"
              onPress={handleLogout}
              destructive
            />
          </View>
        </View>

        <Text
          style={[
            styles.version,
            { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
          ]}
        >
          ViaSetu v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  avatarSection: { alignItems: "center", gap: 8, marginBottom: 32 },
  avatar: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  avatarText: { fontSize: 28 },
  userName: { fontSize: 22 },
  userPhone: { fontSize: 15 },
  editCard: { padding: 20, borderWidth: 1, gap: 14, marginBottom: 20 },
  editTitle: { fontSize: 18 },
  editActions: { flexDirection: "row", gap: 12, marginTop: 4 },
  section: { marginBottom: 20 },
  sectionLabel: { fontSize: 12, marginBottom: 8, marginLeft: 4, letterSpacing: 0.5 },
  menuGroup: { borderWidth: 1, overflow: "hidden" },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { flex: 1, fontSize: 15 },
  menuValue: { fontSize: 13 },
  menuDivider: { height: 1, marginLeft: 64 },
  version: { textAlign: "center", fontSize: 12, marginTop: 8, marginBottom: 20 },
});
