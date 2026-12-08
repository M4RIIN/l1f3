import { Module } from '@nestjs/common';
import { CheckHealthService } from './application/check-health.service';
import { CHECK_HEALTH } from './application/ports/check-health.use-case';
import { CLOCK } from './application/ports/clock';
import { HealthController } from './infrastructure/http/health.controller';
import { SystemClock } from './infrastructure/system-clock';

@Module({
  controllers: [HealthController],
  providers: [
    { provide: CLOCK, useClass: SystemClock },
    { provide: CHECK_HEALTH, useClass: CheckHealthService },
  ],
})
export class HealthModule {}
