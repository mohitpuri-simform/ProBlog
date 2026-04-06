"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (t: Theme) => void;
  setSystemLocked: (locked: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [systemLocked, setSystemLocked] = useState(false);

  function applyTheme(t: "light" | "dark") {
    if (t === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.style.colorScheme = t;
    setResolvedTheme(t);
  }

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setThemeState(stored);
      return;
    }

    setThemeState("system");
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const syncFromSystem = () => {
      applyTheme(media.matches ? "dark" : "light");
    };

    if (systemLocked || theme === "system") {
      syncFromSystem();
      const handler = (e: MediaQueryListEvent) =>
        applyTheme(e.matches ? "dark" : "light");
      media.addEventListener("change", handler);
      return () => media.removeEventListener("change", handler);
    }

    applyTheme(theme);
  }, [theme, systemLocked]);

  function setTheme(t: Theme) {
    setThemeState(t);
    if (t === "system") {
      localStorage.removeItem("theme");
      if (!systemLocked) {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        applyTheme(media.matches ? "dark" : "light");
      }
      return;
    }
    localStorage.setItem("theme", t);
    if (!systemLocked) {
      applyTheme(t);
    }
  }

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, setTheme, setSystemLocked }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
