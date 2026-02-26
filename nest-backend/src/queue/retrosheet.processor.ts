import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';

@Processor('retrosheet-backfill')
export class RetrosheetProcessor {
  constructor(private readonly analytics: AnalyticsService) {}

  @Process('backfill')
  async handleRetrosheetBackfill(
    job: Job<{ directory: string; seasons?: number[] }>,
  ) {
    await this.analytics.ingestRetrosheet(
      job.data.directory,
      job.data.seasons,
    );
  }
}
