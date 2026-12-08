const PATTERN = [2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2];
const BAR_HEIGHT = 24;

interface Bar {
  x: number;
  width: number;
}

function layoutBars(): Bar[] {
  const bars: Bar[] = [];
  let cursor = 0;
  PATTERN.forEach((width, index) => {
    if (index % 2 === 0) bars.push({ x: cursor, width });
    cursor += width + 1;
  });
  return bars;
}

const BARS = layoutBars();
const TOTAL_WIDTH = PATTERN.reduce((sum, width) => sum + width + 1, 0);

export function Barcode() {
  return (
    <svg className="barcode" viewBox={`0 0 ${TOTAL_WIDTH} ${BAR_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {BARS.map(({ x, width }) => (
        <rect key={x} x={x} width={width} height={BAR_HEIGHT} fill="currentColor" />
      ))}
    </svg>
  );
}
