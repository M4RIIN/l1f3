import { navigationEntries } from '../navigation';

interface PagerProps {
  pageIndex: number;
}

export function Pager({ pageIndex }: PagerProps) {
  const previous = navigationEntries[pageIndex - 1];
  const next = navigationEntries[pageIndex + 1];
  const total = navigationEntries.length;

  return (
    <nav className="wrap pager" aria-label="Pages">
      {previous ? (
        <a className="button pager__button" href={`#${previous.target}`} rel="prev">
          <span aria-hidden="true">◄ </span>
          <span className="pager__label">{previous.label}</span>
          <span className="visually-hidden">Page précédente : {previous.label}</span>
        </a>
      ) : (
        <span className="pager__button pager__button--empty" aria-hidden="true" />
      )}
      <p className="pager__count meta" aria-hidden="true">
        {String(pageIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      {next ? (
        <a className="button button--primary pager__button" href={`#${next.target}`} rel="next">
          <span className="pager__label">{next.label}</span>
          <span aria-hidden="true"> ►</span>
          <span className="visually-hidden">Page suivante : {next.label}</span>
        </a>
      ) : (
        <span className="pager__button pager__button--empty" aria-hidden="true" />
      )}
    </nav>
  );
}
