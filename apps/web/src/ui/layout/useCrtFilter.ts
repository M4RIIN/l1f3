import { useEffect, useState } from 'react';

const STORAGE_KEY = 'crt';

function readInitialState(): boolean {
  return document.documentElement.dataset.crt !== 'off';
}

function rememberState(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Stockage refusé (navigation privée) : le choix reste valable pour la session.
  }
}

export function useCrtFilter() {
  const [enabled, setEnabled] = useState(readInitialState);

  useEffect(() => {
    document.documentElement.dataset.crt = enabled ? 'on' : 'off';
    rememberState(enabled);
  }, [enabled]);

  const toggle = () => setEnabled((current) => !current);

  return { enabled, toggle };
}
