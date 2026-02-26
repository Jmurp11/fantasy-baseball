import { Processor, Process, InjectQueue } from '@nestjs/bull';
import type { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';

@Processor('daily-mlb-update')
export class MlbIngestProcessor {
  constructor(
    private readonly analytics: AnalyticsService,
    @InjectQueue('daily-jobs') private readonly jobsQueue: any,
  ) {}

  @Process('ingest-mlb')
  async handleMlbIngest(job: Job<{ date?: string }>) {
    // Step 1: Ingest yesterday's data from MLB Stats API
    await this.analytics.ingestMlbDaily(job.data.date);

    // Step 2: After ingest completes, enqueue projection rebuild
    await this.jobsQueue.add('rebuild', { leagueId: 'all' });
  }
}
