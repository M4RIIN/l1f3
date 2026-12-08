import { useEffect } from 'react';

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

export function useArrowKeys(previousHref: string | undefined, nextHref: string | undefined) {
  useEffect(() => {
    const goWithArrows = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      const href = { ArrowRight: nextHref, ArrowLeft: previousHref }[event.key];
      if (href) window.location.hash = href;
    };
    document.addEventListener('keydown', goWithArrows);
    return () => document.removeEventListener('keydown', goWithArrows);
  }, [previousHref, nextHref]);
}
