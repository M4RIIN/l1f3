import { PagerModel } from '../pagerModel';

export function Pager({ previous, next, count }: Omit<PagerModel, 'keyHint'>) {
  return (
    <nav className="wrap pager" aria-label="Pages">
      {previous ? (
        <a className="button pager__button" href={previous.href} rel="prev">
          <span aria-hidden="true">◄ </span>
          <span className="pager__label">{previous.label}</span>
          <span className="visually-hidden">{previous.hint}</span>
        </a>
      ) : (
        <span className="pager__button pager__button--empty" aria-hidden="true" />
      )}
      <p className="pager__count meta" aria-hidden="true">
        {count}
      </p>
      {next ? (
        <a className="button button--primary pager__button" href={next.href} rel="next">
          <span className="pager__label">{next.label}</span>
          <span aria-hidden="true"> ►</span>
          <span className="visually-hidden">{next.hint}</span>
        </a>
      ) : (
        <span className="pager__button pager__button--empty" aria-hidden="true" />
      )}
    </nav>
  );
}
