import type { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
export declare class RetrosheetProcessor {
    private readonly analytics;
    constructor(analytics: AnalyticsService);
    handleRetrosheetBackfill(job: Job<{
        directory: string;
        seasons?: number[];
    }>): Promise<void>;
}
