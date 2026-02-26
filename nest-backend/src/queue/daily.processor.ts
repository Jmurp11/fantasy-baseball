import { Processor, Process, InjectQueue } from '@nestjs/bull';
import type { Job, Queue } from 'bull';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { Cron } from '@nestjs/schedule';

function getCurrentWeek(): number {
  // Calculate current fantasy week based on MLB schedule
  const seasonStart = new Date(new Date().getFullYear(), 2, 20); // ~March 20
  const now = new Date();
  return Math.ceil(
    (now.getTime() - seasonStart.getTime()) / (7 * 24 * 60 * 60 * 1000),
  );
}

@Processor('daily-jobs')
export class DailyProcessor {
  constructor(
    private readonly analytics: AnalyticsService,
    private readonly prisma: PrismaService,
    @InjectQueue('daily-jobs') private readonly queue: any,
    @InjectQueue('daily-mlb-update') private readonly mlbQueue: any,
  ) {}

  // Daily 3am flow: ingest yesterday's MLB data -> rebuild projections
  @Cron('0 3 * * *')
  async scheduleDailyPipeline() {
    await this.mlbQueue.add('ingest-mlb', {});
  }

  // Enqueue weekly simulation on Sunday at 11pm for all leagues
  @Cron('0 23 * * 0')
  async scheduleWeeklySimulation() {
    const leagues = await this.prisma.fantasyLeague.findMany();
    const week = getCurrentWeek();
    for (const league of leagues) {
      await this.queue.add('simulate', {
        leagueId: league.leagueId,
        week,
      });
    }
  }

  @Process('rebuild')
  async handleRebuild(job: Job<{ leagueId: string }>) {
    if (job.data.leagueId === 'all') {
      const leagues = await this.prisma.fantasyLeague.findMany();
      for (const league of leagues) {
        await this.analytics.rebuildProjections(league.leagueId);
      }
    } else {
      await this.analytics.rebuildProjections(job.data.leagueId);
    }
  }

  @Process('simulate')
  async handleSimulation(job: Job<{ leagueId: string; week: number }>) {
    await this.analytics.simulateMatchup(job.data.leagueId, job.data.week);
  }
}
