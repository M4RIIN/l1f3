import { Inject, Injectable } from '@nestjs/common';
import { HealthStatus } from '../domain/health-status';
import { CheckHealth } from './ports/check-health.use-case';
import { CLOCK, Clock } from './ports/clock';

@Injectable()
export class CheckHealthService implements CheckHealth {
  constructor(@Inject(CLOCK) private readonly clock: Clock) {}

  execute(): HealthStatus {
    return HealthStatus.up(this.clock.now());
  }
}
