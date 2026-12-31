import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { dayColors, fontSize, radius, spacing } from "../constants/daylioTheme";

import { useTheme } from "../context/ThemeContext";
import Penguin from "./Penguin";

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
  const { colors, isNight } = useTheme();

  const styles = createStyles(colors, isNight);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Logo and original penguin */}
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>dayliO</Text>

        <Penguin size={48} />
      </View>

      {/* Page title */}
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>{subtitle}</Text>

      {/* Coming soon card */}
      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={42} color={colors.primary} />
        </View>

        <Text style={styles.cardTitle}>Coming soon</Text>

        <Text style={styles.message}>{message}</Text>
      </View>
    </SafeAreaView>
  );
}

// Dynamic styles based on the active theme
const createStyles = (colors: typeof dayColors, isNight: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.md,
    },

    logoContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      marginBottom: spacing.lg,
    },

    logo: {
      fontSize: fontSize.xl,
      fontWeight: "bold",
      color: colors.primary,
    },

    title: {
      fontSize: fontSize.xl,
      fontWeight: "bold",
      color: colors.text,
    },

    subtitle: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      marginTop: spacing.xs,
      marginBottom: spacing.lg,
    },

    card: {
      backgroundColor: isNight ? "#2C3D50" : colors.surface,

      borderRadius: radius.xl,
      padding: spacing.xl,
      alignItems: "center",
      gap: spacing.md,

      borderWidth: isNight ? 1 : 0,
      borderColor: isNight ? "#40566D" : colors.border,
    },

    iconContainer: {
      width: 84,
      height: 84,
      borderRadius: 42,

      backgroundColor: isNight ? "#3B5065" : colors.secondary,

      justifyContent: "center",
      alignItems: "center",
    },

    cardTitle: {
      fontSize: fontSize.lg,
      fontWeight: "bold",
      color: colors.primary,
    },

    message: {
      fontSize: fontSize.sm,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: 22,
    },
  });
