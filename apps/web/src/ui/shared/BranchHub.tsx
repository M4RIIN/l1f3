import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { branchHash } from '../navigation';

export interface HubItem {
  slug: string;
  meta: string;
  label: string;
  note?: string;
  preview: ReactNode;
}

interface BranchHubProps {
  target: string;
  label: string;
  items: HubItem[];
  lead?: ReactNode;
}

const STEP_BY_KEY: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };
const DIGIT_KEY = /^[1-9]$/;

export function BranchHub({ target, label, items, lead }: BranchHubProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const openByDigit = (event: globalThis.KeyboardEvent) => {
      const item = DIGIT_KEY.test(event.key) ? items[Number(event.key) - 1] : undefined;
      if (item && !event.altKey && !event.ctrlKey && !event.metaKey) {
        window.location.hash = branchHash(target, item.slug);
      }
    };
    document.addEventListener('keydown', openByDigit);
    return () => document.removeEventListener('keydown', openByDigit);
  }, [items, target]);

  const moveFocus = (event: KeyboardEvent<HTMLUListElement>) => {
    const step = STEP_BY_KEY[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (activeIndex + step + items.length) % items.length;
    links.current[next]?.focus();
  };

  return (
    <div className="hub">
      {lead && <div className="hub__lead">{lead}</div>}
      <ul className="branches" aria-label={label} onKeyDown={moveFocus}>
        {items.map(({ slug, meta, label: itemLabel, note }, index) => (
          <li key={slug}>
            <a
              ref={(element) => {
                links.current[index] = element;
              }}
              className="branch"
              href={branchHash(target, slug)}
              data-active={index === activeIndex}
              onFocus={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <span className="branch__index" aria-hidden="true">
                [{index + 1}]
              </span>
              <span className="branch__meta">{meta}</span>
              <span className="branch__label">{itemLabel}</span>
              {note && <span className="branch__note">{note}</span>}
            </a>
          </li>
        ))}
      </ul>
      <div className="hub__preview" aria-hidden="true">
        {items[activeIndex].preview}
      </div>
    </div>
  );
}
