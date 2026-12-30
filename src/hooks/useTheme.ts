import { useCallback, useState } from "react";

export type Theme = "dark" | "light";

// Kept from the previous version so visitors' saved choice carries over.
const STORAGE_KEY = "atik-v3-theme";

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggle = useCallback(() => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be disabled (private mode); the theme still applies for this visit.
    }
    setTheme(next);
  }, []);

  return { theme, toggle };
}
