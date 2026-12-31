import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

type PlaceholderScreenProps = {
  title: string;
  subtitle: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  message: string;
};

export default function PlaceholderScreen({
  title,
  subtitle,
  icon,
  message,
}: PlaceholderScreenProps) {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.logo}>dayliO 🐧</Text>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>{subtitle}</Text>

      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={42} color={dayColors.primary} />
        </View>

        <Text style={styles.cardTitle}>Coming soon</Text>

        <Text style={styles.message}>{message}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: dayColors.background,
    padding: spacing.md,
  },

  logo: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    color: dayColors.primary,
    marginBottom: spacing.lg,
  },

  title: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    color: dayColors.text,
  },

  subtitle: {
    fontSize: fontSize.sm,
    color: dayColors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },

  card: {
    backgroundColor: dayColors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: "center",
    gap: spacing.md,
  },

  iconContainer: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: dayColors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: "bold",
    color: dayColors.primary,
  },

  message: {
    fontSize: fontSize.sm,
    color: dayColors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
});
