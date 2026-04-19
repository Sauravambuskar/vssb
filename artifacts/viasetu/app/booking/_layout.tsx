import { Stack } from "expo-router";
import React from "react";

import { useColors } from "@/hooks/useColors";

export default function BookingLayout() {
  const colors = useColors();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.headerBackground },
        headerTintColor: colors.foreground,
        headerTitleStyle: { fontFamily: "Inter_600SemiBold", fontSize: 17 },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Book Shipment" }} />
      <Stack.Screen name="package" options={{ title: "Package Details" }} />
      <Stack.Screen name="address" options={{ title: "Addresses" }} />
      <Stack.Screen name="couriers" options={{ title: "Choose Courier" }} />
      <Stack.Screen name="review" options={{ title: "Review Order" }} />
      <Stack.Screen name="payment" options={{ title: "Payment", headerBackVisible: false }} />
    </Stack>
  );
}
