import { useCallback, useEffect, useRef, useState } from 'react';
import { findEntryIndex, navigationEntries } from '../navigation';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const STATIC_SWAP_DELAY_MS = 260;

const STEP_BY_ARROW: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

function currentHash(): string {
  return window.location.hash.slice(1);
}

function readHashIndex(): number {
  return Math.max(0, findEntryIndex(currentHash()));
}

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

export function usePageNavigation() {
  const [pageIndex, setPageIndex] = useState(readHashIndex);
  const [staticBurst, setStaticBurst] = useState(0);
  const swapTimer = useRef<number>(undefined);
  const lastIndex = navigationEntries.length - 1;

  const showPage = useCallback((index: number) => {
    window.clearTimeout(swapTimer.current);
    if (prefersReducedMotion()) {
      setPageIndex(index);
      return;
    }
    setStaticBurst((burst) => burst + 1);
    swapTimer.current = window.setTimeout(() => setPageIndex(index), STATIC_SWAP_DELAY_MS);
  }, []);

  const goToIndex = useCallback((index: number) => {
    const target = navigationEntries[index]?.target;
    if (target && currentHash() !== target) window.location.hash = target;
  }, []);

  useEffect(() => {
    const followHash = () => {
      const index = findEntryIndex(currentHash());
      if (index >= 0) showPage(index);
    };
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [showPage]);

  useEffect(() => {
    const stepWithArrows = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      const step = STEP_BY_ARROW[event.key];
      if (step === undefined) return;
      goToIndex(Math.min(lastIndex, Math.max(0, pageIndex + step)));
    };
    document.addEventListener('keydown', stepWithArrows);
    return () => document.removeEventListener('keydown', stepWithArrows);
  }, [goToIndex, lastIndex, pageIndex]);

  useEffect(() => () => window.clearTimeout(swapTimer.current), []);

  return { pageIndex, staticBurst };
}
