import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { SimulationService } from './simulation.service.js';
import { AnalyticsService } from '../analytics-client/analytics.service.js';

@Controller('simulation')
export class SimulationController {
  constructor(
    private readonly simulationService: SimulationService,
    private readonly analyticsService: AnalyticsService,
  ) {}

  @Get(':leagueId/week/:week')
  getSimulationResults(
    @Param('leagueId') leagueId: string,
    @Param('week', ParseIntPipe) week: number,
  ) {
    return this.simulationService.findByLeagueWeek(leagueId, week);
  }

  @Post(':leagueId/run')
  runSimulation(
    @Param('leagueId') leagueId: string,
    @Body('week') week: number,
  ) {
    return this.analyticsService.simulateMatchup(leagueId, week);
  }
}
