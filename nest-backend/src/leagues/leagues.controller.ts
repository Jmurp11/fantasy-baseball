import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { LeaguesService } from './leagues.service.js';

@Controller('leagues')
export class LeaguesController {
  constructor(private readonly leaguesService: LeaguesService) {}

  @Get()
  findAll() {
    return this.leaguesService.findAll();
  }

  @Get(':leagueId')
  findOne(@Param('leagueId') leagueId: string) {
    return this.leaguesService.findOne(leagueId);
  }

  @Post()
  create(
    @Body()
    body: {
      name: string;
      season: number;
      yahooLeagueId?: string;
      teamsCount?: number;
    },
  ) {
    return this.leaguesService.create(body);
  }

  @Post(':leagueId/sync')
  sync(@Param('leagueId') leagueId: string) {
    return this.leaguesService.sync(leagueId);
  }
}
