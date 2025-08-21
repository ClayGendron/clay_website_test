"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    const newTheme = resolvedTheme === "dark" ? "light" : "dark";
    console.log("Switching theme from", resolvedTheme, "to", newTheme);
    setTheme(newTheme);
  };

  if (!mounted) {
    return (
      <button className="h-9 w-9 rounded-lg border border-neutral-200 bg-white p-2 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900">
        <div className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      className="h-9 w-9 rounded-lg border border-neutral-200 bg-white p-2 hover:bg-neutral-50 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900"
      aria-label="Toggle theme"
      title={`Current theme: ${resolvedTheme || theme}`}
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-4 w-4 text-neutral-800 dark:text-neutral-200" />
      ) : (
        <Moon className="h-4 w-4 text-neutral-800 dark:text-neutral-200" />
      )}
    </button>
  );
}