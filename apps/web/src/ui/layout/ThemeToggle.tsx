import { useTheme } from './useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const label = theme === 'dark' ? 'Passer au thème papier' : 'Passer au thème sombre';

  return (
    <button type="button" className="button button--ghost" onClick={toggle}>
      {label}
    </button>
  );
}
