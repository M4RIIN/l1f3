const SLAB_HALF_WIDTHS = [96, 74, 52, 30];
const SLAB_THICKNESS = 16;
const SLAB_PITCH = 38;

function slabCenterY(level: number): number {
  return 60 - level * SLAB_PITCH;
}

function topFace(halfWidth: number, y: number): string {
  const halfHeight = halfWidth / 2;
  return `0,${y - halfHeight} ${halfWidth},${y} 0,${y + halfHeight} ${-halfWidth},${y}`;
}

function frontEdges(halfWidth: number, y: number): string {
  const halfHeight = halfWidth / 2;
  const bottom = SLAB_THICKNESS;
  return [
    `M${-halfWidth} ${y}V${y + bottom}L0 ${y + halfHeight + bottom}L${halfWidth} ${y + bottom}V${y}`,
    `M0 ${y + halfHeight}V${y + halfHeight + bottom}`,
  ].join('');
}

export function WireStack() {
  return (
    <svg className="wire-stack" viewBox="-120 -90 240 220" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="miter">
        {SLAB_HALF_WIDTHS.map((halfWidth, level) => {
          const y = slabCenterY(level);
          return (
            <g key={halfWidth}>
              <polygon points={topFace(halfWidth, y)} />
              <path d={frontEdges(halfWidth, y)} />
            </g>
          );
        })}
        <path d="M0 -90V-34M0 -34V128" strokeDasharray="3 5" opacity="0.7" />
        <path d="M-118 128H118M-118 124V132M118 124V132" opacity="0.7" />
      </g>
    </svg>
  );
}
