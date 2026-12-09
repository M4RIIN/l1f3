import { ReactNode, useEffect, useRef } from 'react';
import { branchHash } from '../navigation';
import { WireStack } from './WireStack';

export interface Readout {
  label: string;
  value: string;
}

export interface BrowserEntry {
  slug: string;
  code: string;
  label: string;
  note?: string;
  readouts?: Readout[];
  visual?: ReactNode;
  detail: ReactNode;
}

interface BranchBrowserProps {
  id: string;
  title: string;
  entries: BrowserEntry[];
  activeSlug: string | undefined;
  withVisual?: boolean;
  layout?: 'standard' | 'journal';
}

function progressLabel(index: number, total: number): string {
  return `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

export function BranchBrowser({ id, title, entries, activeSlug, withVisual = true, layout = 'standard' }: BranchBrowserProps) {
  const headingId = `${id}-titre`;
  const activeIndex = Math.max(0, entries.findIndex(({ slug }) => slug === activeSlug));
  const listRef = useRef<HTMLUListElement>(null);
  const { slug, code, readouts = [], visual = <WireStack />, detail } = entries[activeIndex];

  useEffect(() => {
    listRef.current?.querySelector('[aria-current]')?.scrollIntoView?.({ block: 'nearest' });
  }, [slug]);

  return (
    <section id={id} className={`hud hud--${layout}`} aria-labelledby={headingId}>
      <nav className="hud-panel hud__list" aria-label={title}>
        <h2 id={headingId} className="hud-panel__caption">
          {title}
        </h2>
        <ul ref={listRef}>
          {entries.map((entry, index) => (
            <li key={entry.slug}>
              <a
                className="hud-button"
                href={branchHash(id, entry.slug)}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <span className="hud-button__index" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="hud-button__code">{entry.code}</span>
                <span className="hud-button__label">{entry.label}</span>
                {entry.note && <span className="hud-button__note">{entry.note}</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="gauge" aria-hidden="true">
          <span className="gauge__label">Entrée {progressLabel(activeIndex, entries.length)}</span>
          <span className="gauge__track">
            <span className="gauge__fill" style={{ width: `${((activeIndex + 1) / entries.length) * 100}%` }} />
          </span>
        </div>
      </nav>
      {withVisual && (
        <div key={`visual-${slug}`} className="hud-panel hud__visual">
          <p className="hud-panel__caption">{code}</p>
          <div className="hud__object">
            {visual}
          </div>
          <dl className="readouts">
            {readouts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <article key={`detail-${slug}`} className={`hud-panel hud__detail${withVisual ? '' : ' hud__detail--wide'}`}>
        {detail}
      </article>
    </section>
  );
}
