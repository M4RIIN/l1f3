import { Controller, Get, Inject } from '@nestjs/common';
import { CHECK_HEALTH, CheckHealth } from '../../application/ports/check-health.use-case';
import { HealthResponse, toHealthResponse } from './health-response';

@Controller('health')
export class HealthController {
  constructor(@Inject(CHECK_HEALTH) private readonly checkHealth: CheckHealth) {}

  @Get()
  get(): HealthResponse {
    return toHealthResponse(this.checkHealth.execute());
  }
}
