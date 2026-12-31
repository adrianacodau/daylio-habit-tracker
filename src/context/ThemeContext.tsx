import { createContext, useContext, useState, type ReactNode } from "react";

import { dayColors, nightColors } from "../constants/daylioTheme";

type ThemeMode = "day" | "night";

interface ThemeContextType {
  mode: ThemeMode;
  isNight: boolean;
  colors: typeof dayColors;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>("day");

  const isNight = mode === "night";

  const colors = isNight ? nightColors : dayColors;

  const toggleTheme = () => {
    setMode((previousMode) => (previousMode === "day" ? "night" : "day"));
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isNight,
        colors,
        setMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
