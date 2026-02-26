import { Module, Global } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';

@Global()
@Module({
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsClientModule {}
