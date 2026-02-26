import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class SimulationService {
  constructor(private readonly prisma: PrismaService) {}

  async findByLeagueWeek(leagueId: string, week: number) {
    return this.prisma.matchupSimulation.findMany({
      where: { leagueId, week },
      include: { team: true },
    });
  }
}
