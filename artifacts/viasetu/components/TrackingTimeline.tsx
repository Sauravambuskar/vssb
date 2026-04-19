import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

export interface TrackingEvent {
  id: string;
  title: string;
  subtitle: string;
  timestamp: string;
  done: boolean;
  active: boolean;
}

interface Props {
  events: TrackingEvent[];
}

export function TrackingTimeline({ events }: Props) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      {events.map((event, index) => (
        <View key={event.id} style={styles.row}>
          <View style={styles.leftCol}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: event.done
                    ? colors.primary
                    : event.active
                    ? colors.accent
                    : colors.border,
                  borderColor: event.done
                    ? colors.primary
                    : event.active
                    ? colors.accent
                    : colors.border,
                },
              ]}
            >
              {event.done && (
                <Feather name="check" size={10} color={colors.primaryForeground} />
              )}
              {event.active && !event.done && (
                <View
                  style={[
                    styles.activePulse,
                    { backgroundColor: colors.primaryForeground },
                  ]}
                />
              )}
            </View>
            {index < events.length - 1 && (
              <View
                style={[
                  styles.line,
                  {
                    backgroundColor: event.done ? colors.primary : colors.border,
                  },
                ]}
              />
            )}
          </View>

          <View style={[styles.content, index < events.length - 1 && { paddingBottom: 24 }]}>
            <Text
              style={[
                styles.title,
                {
                  color: event.active || event.done ? colors.foreground : colors.mutedForeground,
                  fontFamily: event.active ? "Inter_600SemiBold" : "Inter_500Medium",
                },
              ]}
            >
              {event.title}
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              {event.subtitle}
            </Text>
            <Text
              style={[
                styles.timestamp,
                { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
              ]}
            >
              {event.timestamp}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 4,
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  leftCol: {
    alignItems: "center",
    width: 20,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  activePulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  line: {
    flex: 1,
    width: 2,
    marginTop: 4,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
  },
  subtitle: {
    fontSize: 13,
  },
  timestamp: {
    fontSize: 11,
    marginTop: 2,
  },
});
