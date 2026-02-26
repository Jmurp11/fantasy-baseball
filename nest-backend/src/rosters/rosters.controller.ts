import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { RostersService } from './rosters.service.js';

@Controller('rosters')
export class RostersController {
  constructor(private readonly rostersService: RostersService) {}

  @Get(':leagueId/:teamId')
  getRoster(
    @Param('leagueId') leagueId: string,
    @Param('teamId') teamId: string,
  ) {
    return this.rostersService.getRoster(leagueId, teamId);
  }

  @Get(':leagueId/:teamId/keepers')
  getKeepers(
    @Param('leagueId') leagueId: string,
    @Param('teamId') teamId: string,
  ) {
    return this.rostersService.getKeepers(leagueId, teamId);
  }

  @Post(':leagueId/:teamId/keepers')
  setKeepers(
    @Param('leagueId') leagueId: string,
    @Param('teamId') teamId: string,
    @Body()
    body: {
      keepers: Array<{
        playerId: number;
        keeperType: string;
      }>;
    },
  ) {
    return this.rostersService.setKeepers(leagueId, teamId, body.keepers);
  }
}
