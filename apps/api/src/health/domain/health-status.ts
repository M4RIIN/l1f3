export type HealthState = 'up';

export class HealthStatus {
  private constructor(
    readonly state: HealthState,
    readonly checkedAt: Date,
  ) {}

  static up(checkedAt: Date): HealthStatus {
    return new HealthStatus('up', checkedAt);
  }
}
