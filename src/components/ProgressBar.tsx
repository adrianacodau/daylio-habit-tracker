import { StyleSheet, View } from "react-native";
import { dayColors, radius } from "../constants/daylioTheme";

interface ProgressBarProps {
  progress: number;
  height?: number;
  trackColor?: string;
}

export default function ProgressBar({
  progress,
  height = 8,
  trackColor = dayColors.secondary,
}: ProgressBarProps) {
  const safeProgress = Math.max(0, Math.min(progress, 100));

  return (
    <View
      style={[
        styles.track,
        {
          height,
          backgroundColor: trackColor,
        },
      ]}
    >
      <View style={[styles.fill, { width: `${safeProgress}%` }]} />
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
    backgroundColor: dayColors.accent,
    borderRadius: radius.round,
  },
});
