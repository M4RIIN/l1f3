const MERIDIAN_RADII = [80, 58, 34, 12];
const PARALLEL_OFFSETS = [-56, -28, 0, 28, 56];
const GLOBE_RADIUS = 80;

function parallelRadius(offset: number): number {
  return Math.sqrt(GLOBE_RADIUS ** 2 - offset ** 2);
}

export function WireGlobe() {
  return (
    <svg className="wire-globe" viewBox="-110 -110 220 220" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <circle r={GLOBE_RADIUS} />
        {MERIDIAN_RADII.map((radius) => (
          <ellipse key={radius} rx={radius} ry={GLOBE_RADIUS} />
        ))}
        {PARALLEL_OFFSETS.map((offset) => (
          <ellipse key={offset} cy={offset} rx={parallelRadius(offset)} ry={parallelRadius(offset) / 6} />
        ))}
        <ellipse rx="104" ry="26" transform="rotate(-24)" />
        <ellipse rx="104" ry="26" transform="rotate(-24)" strokeDasharray="2 6" opacity="0.6" cy="8" />
      </g>
    </svg>
  );
}
