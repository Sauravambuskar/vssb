import * as Haptics from "expo-haptics";
import React from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
}: ButtonProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled || loading) return;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  const getContainerStyle = (): ViewStyle => {
    const base: ViewStyle = {
      borderRadius: colors.radius,
      alignItems: "center",
      justifyContent: "center",
      opacity: disabled || loading ? 0.5 : 1,
    };

    const sizes: Record<string, ViewStyle> = {
      sm: { paddingVertical: 8, paddingHorizontal: 16, minHeight: 36 },
      md: { paddingVertical: 14, paddingHorizontal: 24, minHeight: 52 },
      lg: { paddingVertical: 18, paddingHorizontal: 32, minHeight: 60 },
    };

    const variants: Record<string, ViewStyle> = {
      primary: { backgroundColor: colors.primary },
      secondary: { backgroundColor: colors.secondary },
      outline: {
        backgroundColor: "transparent",
        borderWidth: 1.5,
        borderColor: colors.primary,
      },
      ghost: { backgroundColor: "transparent" },
      destructive: { backgroundColor: colors.destructive },
    };

    return {
      ...base,
      ...sizes[size],
      ...variants[variant],
      ...(fullWidth ? { alignSelf: "stretch" } : {}),
    };
  };

  const getTextStyle = () => {
    const textSizes: Record<string, number> = { sm: 14, md: 16, lg: 18 };
    const textColors: Record<string, string> = {
      primary: colors.primaryForeground,
      secondary: colors.secondaryForeground,
      outline: colors.primary,
      ghost: colors.foreground,
      destructive: colors.destructiveForeground,
    };
    return {
      fontSize: textSizes[size],
      fontWeight: "600" as const,
      color: textColors[variant],
      fontFamily: "Inter_600SemiBold",
    };
  };

  return (
    <Animated.View style={[animStyle, fullWidth && { alignSelf: "stretch" }]}>
      <Pressable
        onPress={handlePress}
        onPressIn={() => {
          scale.value = withSpring(0.96, { damping: 15 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15 });
        }}
        style={[getContainerStyle(), style]}
        disabled={disabled || loading}
      >
        {loading ? (
          <ActivityIndicator
            color={
              variant === "primary" || variant === "destructive"
                ? "#fff"
                : colors.primary
            }
            size="small"
          />
        ) : (
          <Text style={getTextStyle()}>{title}</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const _styles = StyleSheet.create({});
