import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { DailyProcessor } from './daily.processor.js';
import { MlbIngestProcessor } from './mlb-ingest.processor.js';
import { RetrosheetProcessor } from './retrosheet.processor.js';
import { AnalyticsClientModule } from '../analytics-client/analytics-client.module.js';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'daily-jobs' },
      { name: 'daily-mlb-update' },
      { name: 'retrosheet-backfill' },
    ),
    AnalyticsClientModule,
  ],
  providers: [DailyProcessor, MlbIngestProcessor, RetrosheetProcessor],
})
export class QueueModule {}
