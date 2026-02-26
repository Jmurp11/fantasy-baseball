import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class WaiversService {
  constructor(private readonly prisma: PrismaService) {}

  async getAvailablePlayers(leagueId: string) {
    // Players not currently on any roster in this league
    const rosteredPlayerIds = await this.prisma.fantasyRoster.findMany({
      where: { leagueId, isActive: true },
      select: { playerId: true },
    });

    const ids = rosteredPlayerIds
      .map((r) => r.playerId)
      .filter((id): id is number => id !== null);

    return this.prisma.mlbPlayer.findMany({
      where: {
        playerId: { notIn: ids },
      },
      include: {
        rosProjections: { take: 1, orderBy: { createdAt: 'desc' } },
      },
    });
  }

  async getWaiverPriority(leagueId: string) {
    return this.prisma.waiverPriority.findMany({
      where: { leagueId },
      orderBy: { priorityRank: 'asc' },
      include: { team: true },
    });
  }

  async submitClaim(
    leagueId: string,
    body: { teamId: string; playerId: number; dropPlayerId?: number },
  ) {
    return this.prisma.fantasyTransaction.create({
      data: {
        leagueId,
        teamId: body.teamId,
        playerId: body.playerId,
        transactionType: 'waiver_claim',
      },
    });
  }

  async getTransactions(leagueId: string) {
    return this.prisma.fantasyTransaction.findMany({
      where: { leagueId },
      orderBy: { transactionDate: 'desc' },
      include: { team: true, player: true },
    });
  }
}
