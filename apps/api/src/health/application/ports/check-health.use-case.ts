import { HealthStatus } from '../../domain/health-status';

export const CHECK_HEALTH = Symbol('CheckHealth');

export interface CheckHealth {
  execute(): HealthStatus;
}
