import { useEffect } from 'react';

export interface ArrowBindings {
  ArrowLeft?: string;
  ArrowRight?: string;
  ArrowUp?: string;
  ArrowDown?: string;
}

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

export function useArrowKeys({ ArrowLeft, ArrowRight, ArrowUp, ArrowDown }: ArrowBindings) {
  useEffect(() => {
    const hrefByKey: Record<string, string | undefined> = { ArrowLeft, ArrowRight, ArrowUp, ArrowDown };
    const goWithArrows = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      const href = hrefByKey[event.key];
      if (!href) return;
      event.preventDefault();
      window.location.hash = href;
    };
    document.addEventListener('keydown', goWithArrows);
    return () => document.removeEventListener('keydown', goWithArrows);
  }, [ArrowLeft, ArrowRight, ArrowUp, ArrowDown]);
}
