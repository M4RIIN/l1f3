import { describe, expect, it } from 'vitest';
import { CheckHealthService } from './check-health.service';
import { Clock } from './ports/clock';

class FixedClock implements Clock {
  constructor(private readonly instant: Date) {}

  now(): Date {
    return this.instant;
  }
}

describe('CheckHealthService', () => {
  it('reports the service as up at the clock instant', () => {
    const instant = new Date('2026-01-01T10:00:00.000Z');
    const service = new CheckHealthService(new FixedClock(instant));

    const status = service.execute();

    expect(status.state).toBe('up');
    expect(status.checkedAt).toEqual(instant);
  });
});
