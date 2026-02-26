import type { Job } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
import { PrismaService } from '../database/prisma.service.js';
export declare class DailyProcessor {
    private readonly analytics;
    private readonly prisma;
    private readonly queue;
    private readonly mlbQueue;
    constructor(analytics: AnalyticsService, prisma: PrismaService, queue: any, mlbQueue: any);
    scheduleDailyPipeline(): Promise<void>;
    scheduleWeeklySimulation(): Promise<void>;
    handleRebuild(job: Job<{
        leagueId: string;
    }>): Promise<void>;
    handleSimulation(job: Job<{
        leagueId: string;
        week: number;
    }>): Promise<void>;
}
