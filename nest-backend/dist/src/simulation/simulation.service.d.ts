import { PrismaService } from '../database/prisma.service.js';
export declare class SimulationService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findByLeagueWeek(leagueId: string, week: number): Promise<({
        team: {
            teamId: string;
            leagueId: string | null;
            yahooTeamId: string | null;
            teamName: string | null;
        } | null;
    } & {
        teamId: string | null;
        id: string;
        createdAt: Date | null;
        leagueId: string | null;
        week: number | null;
        winProbability: import("@prisma/client-runtime-utils").Decimal | null;
        categoryWinProbs: import("@prisma/client/runtime/client").JsonValue | null;
    })[]>;
}
