'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';

import Button from '@/components/ui/Button';
import { useThemePreference, type ThemePreference } from '@/stores/ui-store';

export function ThemeToggle() {
  const { theme, resolvedTheme, isThemeMounted, applyTheme } =
    useThemePreference();

  const handleToggle = () => {
    const currentTheme =
      (resolvedTheme || theme) === 'light' ? 'light' : 'dark';
    const nextTheme: ThemePreference =
      currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
  };

  if (!isThemeMounted) {
    return (
      <Button
        aria-label="Toggle theme"
        variant="ghost"
        disabled
        aria-hidden="true"
        className="relative h-9 w-9 rounded-xl border border-border/60 bg-background/60 p-0 flex items-center justify-center"
      >
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  return (
    <Button
      aria-label="Toggle theme"
      variant="ghost"
      onClick={handleToggle}
      className="relative h-9 w-9 rounded-xl border border-border/60 bg-background/60 hover:border-primary/40 transition-colors p-0 flex items-center justify-center"
    >
      <Sun className="h-[1.1rem] w-[1.1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
      <Moon className="absolute h-[1.1rem] w-[1.1rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-cyan-400" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
