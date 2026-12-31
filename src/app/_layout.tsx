import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { dayColors } from "../constants/daylioTheme";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: dayColors.primary,
        tabBarInactiveTintColor: dayColors.textSecondary,

        tabBarStyle: {
          backgroundColor: dayColors.surface,
          borderTopColor: dayColors.secondary,
          borderTopWidth: 1,
          paddingTop: 8,
          height: 72,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={focused ? dayColors.primary : dayColors.textSecondary}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="habits"
        options={{
          title: "Habits",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "calendar" : "calendar-outline"}
              size={size}
              color={focused ? dayColors.primary : dayColors.textSecondary}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="play"
        options={{
          title: "Play",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "game-controller" : "game-controller-outline"}
              size={size}
              color={focused ? dayColors.primary : dayColors.textSecondary}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "stats-chart" : "stats-chart-outline"}
              size={size}
              color={focused ? dayColors.primary : dayColors.textSecondary}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={focused ? dayColors.primary : dayColors.textSecondary}
            />
          ),
        }}
      />
    </Tabs>
  );
}
