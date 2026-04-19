import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const STEPS = ["Route", "Package", "Address", "Courier", "Review"];

interface Props {
  currentStep: number;
}

export function BookingStepIndicator({ currentStep }: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      {STEPS.map((step, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        return (
          <React.Fragment key={step}>
            <View style={styles.stepItem}>
              <View
                style={[
                  styles.circle,
                  {
                    backgroundColor: isDone
                      ? colors.primary
                      : isActive
                      ? colors.primary
                      : colors.muted,
                    borderColor: isDone || isActive ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.circleText,
                    {
                      color:
                        isDone || isActive
                          ? colors.primaryForeground
                          : colors.mutedForeground,
                      fontFamily: "Inter_600SemiBold",
                    },
                  ]}
                >
                  {isDone ? "✓" : String(index + 1)}
                </Text>
              </View>
              {isActive && (
                <Text
                  style={[
                    styles.label,
                    { color: colors.primary, fontFamily: "Inter_500Medium" },
                  ]}
                >
                  {step}
                </Text>
              )}
            </View>
            {index < STEPS.length - 1 && (
              <View
                style={[
                  styles.line,
                  {
                    backgroundColor:
                      index < currentStep ? colors.primary : colors.border,
                  },
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  stepItem: {
    alignItems: "center",
    gap: 4,
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  circleText: {
    fontSize: 12,
  },
  label: {
    fontSize: 10,
    position: "absolute",
    top: 34,
    width: 60,
    textAlign: "center",
  },
  line: {
    flex: 1,
    height: 1.5,
    marginHorizontal: 4,
    marginBottom: 16,
  },
});
