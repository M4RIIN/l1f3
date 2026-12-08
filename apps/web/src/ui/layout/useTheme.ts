import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'paper';

const STORAGE_KEY = 'theme';

function readInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'paper' ? 'paper' : 'dark';
}

function rememberTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Stockage refusé (navigation privée) : le thème reste valable pour la session.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    rememberTheme(theme);
  }, [theme]);

  const toggle = () => setTheme((current) => (current === 'dark' ? 'paper' : 'dark'));

  return { theme, toggle };
}
