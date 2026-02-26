import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bull';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module.js';
import { AnalyticsClientModule } from './analytics-client/analytics-client.module.js';
import { ProjectionsModule } from './projections/projections.module.js';
import { SimulationModule } from './simulation/simulation.module.js';
import { WaiversModule } from './waivers/waivers.module.js';
import { TradesModule } from './trades/trades.module.js';
import { CopilotModule } from './copilot/copilot.module.js';
import { LeaguesModule } from './leagues/leagues.module.js';
import { RostersModule } from './rosters/rosters.module.js';
import { YahooModule } from './yahoo/yahoo.module.js';
import { QueueModule } from './queue/queue.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'redis',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
    }),
    DatabaseModule,
    AnalyticsClientModule,
    ProjectionsModule,
    SimulationModule,
    WaiversModule,
    TradesModule,
    CopilotModule,
    LeaguesModule,
    RostersModule,
    YahooModule,
    QueueModule,
  ],
})
export class AppModule {}
