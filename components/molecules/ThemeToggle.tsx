'use client';

import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="transition-transform duration-200 hover:scale-110 active:scale-95">
      <div className="transition-transform duration-500 hover:rotate-180">
        {theme === 'light' ? <Moon /> : <Sun />}
      </div>
    </Button>
  );
}
