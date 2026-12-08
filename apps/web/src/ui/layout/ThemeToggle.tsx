import { useTheme } from './useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const otherTheme = theme === 'dark' ? 'papier' : 'sombre';

  return (
    <button type="button" className="function-key function-key--button" onClick={toggle}>
      <kbd>F9</kbd> Thème {otherTheme}
    </button>
  );
}
