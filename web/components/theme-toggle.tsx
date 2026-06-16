"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="
        flex h-10 w-10 items-center justify-center
        transition-colors
        cursor-pointer
      "
      aria-label="Cambiar tema"
    >
      <span className="material-symbols-outlined text-xl hover:text-primary">
        {isDark ? "light_mode" : "dark_mode"}
      </span>
    </button>
  );
}
