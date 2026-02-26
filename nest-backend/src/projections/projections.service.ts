import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class ProjectionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllByLeague(leagueId: string) {
    return this.prisma.playerWeeklyProjection.findMany({
      where: { leagueId },
      include: { player: true },
    });
  }

  async findByPlayer(leagueId: string, playerId: number) {
    return this.prisma.playerWeeklyProjection.findMany({
      where: { leagueId, playerId },
      include: { player: true },
    });
  }
}
