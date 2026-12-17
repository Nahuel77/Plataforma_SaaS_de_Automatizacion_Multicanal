import {
    createContext,
    useContext,
    useMemo,
    useState,
    type PropsWithChildren,
} from "react";

import { darkTheme } from "./themes/dark";
import { lightTheme, type Theme } from "./themes/light";

export type ThemeMode = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  mode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

type ThemeProviderProps = PropsWithChildren<{
  initialMode?: ThemeMode;
}>;

export function ThemeProvider({
  children,
  initialMode = "light",
}: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(initialMode);

  const theme = mode === "light" ? lightTheme : darkTheme;

  const toggleTheme = () => {
    setMode((current) => (current === "light" ? "dark" : "light"));
  };

  const value = useMemo(
    () => ({
      theme,
      mode,
      setThemeMode: setMode,
      toggleTheme,
    }),
    [theme, mode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme debe utilizarse dentro de un ThemeProvider");
  }

  return context;
}
