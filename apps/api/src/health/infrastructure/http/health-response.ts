import { HealthStatus } from '../../domain/health-status';

export interface HealthResponse {
  status: string;
  checkedAt: string;
}

export function toHealthResponse(health: HealthStatus): HealthResponse {
  return { status: health.state, checkedAt: health.checkedAt.toISOString() };
}
