import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class RostersService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoster(leagueId: string, teamId: string) {
    return this.prisma.fantasyRoster.findMany({
      where: { leagueId, teamId, isActive: true },
      include: { player: true },
    });
  }

  async getKeepers(leagueId: string, teamId: string) {
    return this.prisma.keeperAssignment.findMany({
      where: { leagueId, teamId },
      include: { player: true },
    });
  }

  async setKeepers(
    leagueId: string,
    teamId: string,
    keepers: Array<{ playerId: number; keeperType: string }>,
  ) {
    const currentSeason = new Date().getFullYear();

    // Delete existing keeper assignments for this team/league/season
    await this.prisma.keeperAssignment.deleteMany({
      where: { leagueId, teamId, season: currentSeason },
    });

    // Create new keeper assignments
    const created = await Promise.all(
      keepers.map((k) =>
        this.prisma.keeperAssignment.create({
          data: {
            leagueId,
            teamId,
            playerId: k.playerId,
            keeperType: k.keeperType,
            season: currentSeason,
          },
        }),
      ),
    );

    return created;
  }
}
