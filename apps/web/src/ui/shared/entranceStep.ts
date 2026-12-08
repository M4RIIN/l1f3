import { CSSProperties } from 'react';

export function entranceStep(index: number): CSSProperties {
  return { '--i': index } as CSSProperties;
}
