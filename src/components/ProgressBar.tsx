import { StyleSheet, View } from "react-native";

import { radius } from "../constants/daylioTheme";
import { useTheme } from "../context/ThemeContext";

interface ProgressBarProps {
  progress: number;
  height?: number;
  trackColor?: string;
  fillColor?: string;
}

export default function ProgressBar({
  progress,
  height = 8,
  trackColor,
  fillColor,
}: ProgressBarProps) {
  const { colors, isNight } = useTheme();

  const safeProgress = Math.max(0, Math.min(progress, 100));

  return (
    <View
      style={[
        styles.track,
        {
          height,
          backgroundColor: trackColor ?? colors.secondary,
        },
      ]}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${safeProgress}%`,
            backgroundColor:
              fillColor ?? (isNight ? colors.primary : colors.accent),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    borderRadius: radius.round,
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    borderRadius: radius.round,
  },
});
