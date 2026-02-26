import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
import { TradesService } from './trades.service.js';

@Controller('trades')
export class TradesController {
  constructor(
    private readonly analyticsService: AnalyticsService,
    private readonly tradesService: TradesService,
  ) {}

  @Post(':leagueId/evaluate')
  evaluateTrade(
    @Param('leagueId') leagueId: string,
    @Body()
    body: {
      teamId: string;
      sendPlayerIds: number[];
      receivePlayerIds: number[];
    },
  ) {
    return this.analyticsService.evaluateTrade({
      leagueId,
      ...body,
    });
  }

  @Get(':leagueId/history')
  getTradeHistory(@Param('leagueId') leagueId: string) {
    return this.tradesService.getTradeHistory(leagueId);
  }
}
