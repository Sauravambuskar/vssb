import React, { forwardRef, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    { label, error, leftIcon, rightIcon, containerStyle, style, ...props },
    ref
  ) => {
    const colors = useColors();
    const [focused, setFocused] = useState(false);

    return (
      <View style={[styles.wrapper, containerStyle]}>
        {label && (
          <Text
            style={[
              styles.label,
              {
                color: focused ? colors.primary : colors.mutedForeground,
                fontFamily: "Inter_500Medium",
              },
            ]}
          >
            {label}
          </Text>
        )}
        <View
          style={[
            styles.container,
            {
              borderColor: error
                ? colors.destructive
                : focused
                ? colors.primary
                : colors.border,
              backgroundColor: colors.card,
              borderRadius: colors.radius,
            },
          ]}
        >
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
          <TextInput
            ref={ref}
            style={[
              styles.input,
              {
                color: colors.foreground,
                fontFamily: "Inter_400Regular",
              },
              style,
            ]}
            placeholderTextColor={colors.mutedForeground}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />
          {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
        </View>
        {error && (
          <Text
            style={[
              styles.error,
              { color: colors.destructive, fontFamily: "Inter_400Regular" },
            ]}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = "Input";

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    paddingHorizontal: 14,
    minHeight: 52,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
  },
  icon: {
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    fontSize: 12,
  },
});
