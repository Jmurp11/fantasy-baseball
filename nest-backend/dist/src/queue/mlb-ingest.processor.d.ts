import type { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
export declare class MlbIngestProcessor {
    private readonly analytics;
    private readonly jobsQueue;
    constructor(analytics: AnalyticsService, jobsQueue: any);
    handleMlbIngest(job: Job<{
        date?: string;
    }>): Promise<void>;
}
