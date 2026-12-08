import { useEffect, useState } from 'react';
import { navigationEntries } from '../navigation';
import { Crosshair } from '../shared/Crosshair';
import { CrtToggle } from './CrtToggle';
import { ThemeToggle } from './ThemeToggle';

interface SiteHeaderProps {
  handle: string;
  currentTarget: string;
}

export function SiteHeader({ handle, currentTarget }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && closeMenu();
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header" data-menu-open={menuOpen}>
      <div className="wrap site-header__bar">
        <a className="site-header__brand" href="#presentation" onClick={closeMenu}>
          <Crosshair />
          {handle}
        </a>
        <button
          type="button"
          className="button site-header__menu-button"
          aria-expanded={menuOpen}
          aria-controls="navigation-principale"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Fermer' : 'Menu'}
        </button>
        <nav id="navigation-principale" className="site-header__nav" aria-label="Principale">
          <ul>
            {navigationEntries.map(({ key, label, target }) => (
              <li key={target}>
                <a
                  className="function-key"
                  href={`#${target}`}
                  aria-current={target === currentTarget ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <kbd>{key}</kbd> {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <CrtToggle />
        </nav>
      </div>
    </header>
  );
}
