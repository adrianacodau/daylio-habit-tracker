import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

import { dayColors, nightColors } from "../constants/daylioTheme";

import { getThemeMode, saveThemeMode } from "../database/settingsRepository";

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
  const [mode, setModeState] = useState<ThemeMode>("day");
  const [isLoading, setIsLoading] = useState(true);

  const currentMode = useRef<ThemeMode>("day");

  const saveQueue = useRef<Promise<void>>(Promise.resolve());

  // Load the saved theme when the application starts
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedMode = await getThemeMode();

        if (savedMode) {
          currentMode.current = savedMode;
          setModeState(savedMode);
        }
      } catch (error) {
        console.error("Could not load theme:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // Update and save the selected theme
  const setMode = (newMode: ThemeMode) => {
    currentMode.current = newMode;

    setModeState(newMode);

    saveQueue.current = saveQueue.current
      .then(() => saveThemeMode(newMode))
      .catch((error) => {
        console.error("Could not save theme:", error);
      });
  };

  // Switch between Day and Night
  const toggleTheme = () => {
    const newMode = currentMode.current === "day" ? "night" : "day";

    setMode(newMode);
  };

  const isNight = mode === "night";

  const colors = isNight ? nightColors : dayColors;

  // Wait until the saved theme is loaded
  if (isLoading) {
    return null;
  }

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
