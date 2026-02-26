import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class TradesService {
  constructor(private readonly prisma: PrismaService) {}

  async getTradeHistory(leagueId: string) {
    return this.prisma.fantasyTransaction.findMany({
      where: { leagueId, transactionType: 'trade' },
      orderBy: { transactionDate: 'desc' },
      include: { team: true, player: true },
    });
  }
}
