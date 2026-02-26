import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { WaiversService } from './waivers.service.js';

@Controller('waivers')
export class WaiversController {
  constructor(private readonly waiversService: WaiversService) {}

  @Get(':leagueId/available')
  getAvailablePlayers(@Param('leagueId') leagueId: string) {
    return this.waiversService.getAvailablePlayers(leagueId);
  }

  @Get(':leagueId/priority')
  getWaiverPriority(@Param('leagueId') leagueId: string) {
    return this.waiversService.getWaiverPriority(leagueId);
  }

  @Post(':leagueId/claim')
  submitClaim(
    @Param('leagueId') leagueId: string,
    @Body() body: { teamId: string; playerId: number; dropPlayerId?: number },
  ) {
    return this.waiversService.submitClaim(leagueId, body);
  }

  @Get(':leagueId/transactions')
  getTransactions(@Param('leagueId') leagueId: string) {
    return this.waiversService.getTransactions(leagueId);
  }
}
