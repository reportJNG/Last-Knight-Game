"use client";

import { createContext, useState, useEffect, ReactNode } from "react";

type Theme = "ember" | "frost";

type ThemeContextType = {
  theme: Theme;
  setTheme: (value: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // localStorage only exists in the browser
    if (typeof window === "undefined") return "ember";
    return localStorage.getItem("theme") === "frost" ? "frost" : "ember";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
