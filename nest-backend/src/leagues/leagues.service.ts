import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class LeaguesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.fantasyLeague.findMany({
      include: { teams: true },
    });
  }

  async findOne(leagueId: string) {
    return this.prisma.fantasyLeague.findUnique({
      where: { leagueId },
      include: { teams: true },
    });
  }

  async create(data: {
    name: string;
    season: number;
    yahooLeagueId?: string;
    teamsCount?: number;
  }) {
    return this.prisma.fantasyLeague.create({
      data: {
        name: data.name,
        season: data.season,
        yahooLeagueId: data.yahooLeagueId,
        teamsCount: data.teamsCount ?? 12,
      },
    });
  }

  async sync(leagueId: string) {
    // TODO: Integrate with Yahoo service to pull latest league data
    return { message: `Sync initiated for league ${leagueId}` };
  }
}
