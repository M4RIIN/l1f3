const WIDTH = 400;
const HEIGHT = 200;
const HORIZON_Y = 40;
const VANISHING_X = WIDTH / 2;
const ROW_COUNT = 9;
const COLUMN_STEP = 120;
const SUN_RADIUS = 24;

function rowPositions(): number[] {
  return Array.from({ length: ROW_COUNT }, (_, row) => {
    const depth = (row + 1) / ROW_COUNT;
    return HORIZON_Y + (HEIGHT - HORIZON_Y) * depth ** 2;
  });
}

function columnBases(): number[] {
  const columnsEachSide = Math.ceil(WIDTH / COLUMN_STEP) + 1;
  return Array.from({ length: columnsEachSide * 2 + 1 }, (_, index) => VANISHING_X + (index - columnsEachSide) * COLUMN_STEP);
}

function sunPoints(): string {
  const centerY = HORIZON_Y - SUN_RADIUS;
  return `${VANISHING_X},${centerY - SUN_RADIUS} ${VANISHING_X + SUN_RADIUS},${centerY} ${VANISHING_X},${HORIZON_Y} ${VANISHING_X - SUN_RADIUS},${centerY}`;
}

export function PerspectiveGrid() {
  return (
    <svg className="perspective-grid" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <line x1="0" x2={WIDTH} y1={HORIZON_Y} y2={HORIZON_Y} />
        {rowPositions().map((y) => (
          <line key={y} x1="0" x2={WIDTH} y1={y} y2={y} />
        ))}
        {columnBases().map((x) => (
          <line key={x} x1={VANISHING_X} y1={HORIZON_Y} x2={x} y2={HEIGHT} />
        ))}
      </g>
      <polygon points={sunPoints()} fill="currentColor" />
    </svg>
  );
}
