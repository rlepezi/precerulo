 "use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar tema claro/oscuro"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-white/60 text-emerald-800 shadow-sm backdrop-blur hover:bg-white dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-50"
    >
      <span aria-hidden="true">
        {theme === "dark" ? (
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M12 3v2.5M12 18.5V21M4.22 4.22 5.7 5.7M18.3 18.3l1.48 1.48M3 12h2.5M18.5 12H21M4.22 19.78 5.7 18.3M18.3 5.7l1.48-1.48" />
            <circle cx="12" cy="12" r="4" />
          </svg>
        ) : (
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M21 12.79A9 9 0 0 1 12.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        )}
      </span>
    </button>
  );
}



