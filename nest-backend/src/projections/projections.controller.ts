import { Controller, Get, Post, Param, ParseIntPipe } from '@nestjs/common';
import { ProjectionsService } from './projections.service.js';
import { AnalyticsService } from '../analytics-client/analytics.service.js';

@Controller('projections')
export class ProjectionsController {
  constructor(
    private readonly projectionsService: ProjectionsService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Get(':leagueId')
  getProjections(@Param('leagueId') leagueId: string) {
    return this.projectionsService.findAllByLeague(leagueId);
  }

  @Get(':leagueId/player/:playerId')
  getPlayerProjection(
    @Param('leagueId') leagueId: string,
    @Param('playerId', ParseIntPipe) playerId: number,
  ) {
    return this.projectionsService.findByPlayer(leagueId, playerId);
  }

  @Post(':leagueId/rebuild')
  rebuildProjections(@Param('leagueId') leagueId: string) {
    return this.analyticsService.rebuildProjections(leagueId);
  }
}
