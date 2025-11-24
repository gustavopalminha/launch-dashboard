'use client';

import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { THEME_KEY } from '@/lib/constants';

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(THEME_KEY, 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
}
