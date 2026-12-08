export function Crosshair() {
  return (
    <svg className="crosshair" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
