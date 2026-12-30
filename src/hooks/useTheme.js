import { useEffect, useState } from "react";

const storageKey = "timed-theme";

function getInitialTheme() {
  const rootTheme = document.documentElement.dataset.theme;
  if (rootTheme === "light" || rootTheme === "dark") {
    return rootTheme;
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch (err) {
    console.error("Unable to read the saved theme preference.", err);
  }

  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = isDark ? "#050b18" : "#ffffff";
    }
  }, [theme, isDark]);

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch (err) {
      console.error("Unable to save the theme preference.", err);
    }
  }

  return { theme, isDark, toggleTheme };
}
