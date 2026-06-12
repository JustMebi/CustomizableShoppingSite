import React, { createContext, useContext, useEffect, useState } from "react";

type ThemeMode = "light" | "dark";
type AccentColor = "amber" | "emerald" | "rose" | "violet";

interface ThemeContextType {
  mode: ThemeMode;
  accent: AccentColor;
  toggleMode: () => void;
  setAccent: (accent: AccentColor) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("theme-mode");
    return (saved as ThemeMode) || "light";
  });

  const [accent, setAccentState] = useState<AccentColor>(() => {
    const saved = localStorage.getItem("theme-accent");
    return (saved as AccentColor) || "amber";
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Apply dark mode
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme-mode", mode);
  }, [mode]);

  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all accent classes
    root.classList.remove("theme-amber", "theme-emerald", "theme-rose", "theme-violet");
    
    // Add current accent class
    root.classList.add(`theme-${accent}`);
    localStorage.setItem("theme-accent", accent);
  }, [accent]);

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const setAccent = (newAccent: AccentColor) => {
    setAccentState(newAccent);
  };

  return (
    <ThemeContext.Provider value={{ mode, accent, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
