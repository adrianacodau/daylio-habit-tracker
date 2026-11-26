import { Stack } from "expo-router";
import { dayColors } from "../constants/daylioTheme";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: dayColors.background,
        },
      }}
    />
  );
}
