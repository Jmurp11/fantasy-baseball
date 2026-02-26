import { PrismaService } from '../database/prisma.service.js';
export declare class TradesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getTradeHistory(leagueId: string): Promise<({
        player: {
            retrosheetId: string | null;
            playerId: number;
            mlbId: string | null;
            firstName: string | null;
            lastName: string | null;
            bats: string | null;
            throws: string | null;
            birthDate: Date | null;
            debutDate: Date | null;
        } | null;
        team: {
            teamId: string;
            leagueId: string | null;
            yahooTeamId: string | null;
            teamName: string | null;
        } | null;
    } & {
        teamId: string | null;
        playerId: number | null;
        leagueId: string | null;
        transactionId: string;
        transactionType: string | null;
        transactionDate: Date | null;
    })[]>;
}
