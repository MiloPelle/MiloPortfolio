import React from "react";

// Shared light/dark mode state, so the header toggle can switch the theme
// without threading an onToggle prop through every page.
export const ThemeModeContext = React.createContext({
  isDark: false,
  toggleTheme: () => {},
});

const STORAGE_KEY = "theme-mode";

// Saved choice first, then the visitor's system setting, then light.
export function getInitialIsDark() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch (e) {
    // storage blocked (private mode etc.): fall through
  }
  return Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function saveIsDark(isDark) {
  try {
    window.localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch (e) {
    // not critical if it can't be saved
  }
}
