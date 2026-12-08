import { useCrtFilter } from './useCrtFilter';

export function CrtToggle() {
  const { enabled, toggle } = useCrtFilter();

  return (
    <button
      type="button"
      className="function-key function-key--button"
      aria-pressed={enabled}
      onClick={toggle}
    >
      <kbd>F10</kbd> Filtre CRT {enabled ? 'actif' : 'coupé'}
    </button>
  );
}
