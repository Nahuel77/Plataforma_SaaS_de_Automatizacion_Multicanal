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
    <div
      className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-white/5 cursor-pointer"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="flex items-center gap-3 text-sm">
        <span className="material-symbols-outlined text-[20px]">routine</span>
        Tema
      </span>
      <div
        className="flex h-10 w-10 items-center justify-end transition-colors cursor-pointer ml-4"
        aria-label="Cambiar tema"
      >
        <span className="material-symbols-outlined text-xl hover:text-primary">
          {isDark ? "dark_mode" : "light_mode"}
        </span>
      </div>
    </div>
  );
}
