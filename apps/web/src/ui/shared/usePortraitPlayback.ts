import { useEffect, useState } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function usePortraitPlayback() {
  const [playing, setPlaying] = useState(() => !window.matchMedia(REDUCED_MOTION_QUERY).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const follow = (event: MediaQueryListEvent) => event.matches && setPlaying(false);
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, []);

  const toggle = () => setPlaying((current) => !current);

  return { playing, toggle };
}
