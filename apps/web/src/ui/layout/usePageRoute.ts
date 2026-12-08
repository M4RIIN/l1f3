import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, parseRoute } from '../navigation';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const STATIC_SWAP_DELAY_MS = 260;
const FIRST_PAGE: Route = { pageIndex: 0, subSlug: undefined };

function currentHash(): string {
  return window.location.hash.slice(1);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function usePageRoute() {
  const [route, setRoute] = useState<Route>(() => parseRoute(currentHash()) ?? FIRST_PAGE);
  const [staticBurst, setStaticBurst] = useState(0);
  const swapTimer = useRef<number>(undefined);

  const showRoute = useCallback((next: Route) => {
    window.clearTimeout(swapTimer.current);
    if (prefersReducedMotion()) {
      setRoute(next);
      return;
    }
    setStaticBurst((burst) => burst + 1);
    swapTimer.current = window.setTimeout(() => setRoute(next), STATIC_SWAP_DELAY_MS);
  }, []);

  useEffect(() => {
    const followHash = () => {
      const next = parseRoute(currentHash());
      if (next) showRoute(next);
    };
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [showRoute]);

  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  return { route, staticBurst };
}
