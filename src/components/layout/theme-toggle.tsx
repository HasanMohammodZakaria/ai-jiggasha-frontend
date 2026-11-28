"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "../ui/button";

/**
 * The icon is switched with the `dark:` variant instead of reading the theme in
 * render, so server and client markup are identical and there is no hydration mismatch.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-11 lg:size-9"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun
        aria-hidden="true"
        strokeWidth={1.75}
        className="hidden size-5 dark:block"
      />
      <Moon
        aria-hidden="true"
        strokeWidth={1.75}
        className="block size-5 dark:hidden"
      />
    </Button>
  );
}
