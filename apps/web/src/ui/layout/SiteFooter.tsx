interface SiteFooterProps {
  handle: string;
}

export function SiteFooter({ handle }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__dither" aria-hidden="true" />
      <div className="wrap site-footer__bar">
        <span className="meta">Fin de transmission_</span>
        <span className="meta">{handle} · EST. 2026</span>
      </div>
    </footer>
  );
}
