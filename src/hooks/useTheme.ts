import { useEffect, useState } from "react";
import { brand } from "@/config/brand";

type ThemeMode = "system" | "light" | "dark";
const storageKey = `${brand.name.toLowerCase()}-theme`;

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "system";
    const saved = window.localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : "system";
  });
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  const theme = mode === "system" ? (systemDark ? "dark" : "light") : mode;

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    query.addEventListener("change", syncSystemTheme);
    return () => query.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#211724" : "#fff8f6");
    if (mode === "system") window.localStorage.removeItem(storageKey);
    else window.localStorage.setItem(storageKey, mode);
  }, [mode, theme]);

  return {
    theme,
    toggleTheme: () => setMode(theme === "dark" ? "light" : "dark"),
  };
}
