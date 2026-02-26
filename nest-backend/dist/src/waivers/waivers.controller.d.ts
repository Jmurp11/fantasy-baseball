import { WaiversService } from './waivers.service.js';
export declare class WaiversController {
    private readonly waiversService;
    constructor(waiversService: WaiversService);
    getAvailablePlayers(leagueId: string): Promise<({
        rosProjections: {
            playerId: number | null;
            season: number | null;
            projectionId: string;
            createdAt: Date | null;
            projRuns: import("@prisma/client-runtime-utils").Decimal | null;
            projHits: import("@prisma/client-runtime-utils").Decimal | null;
            projHr: import("@prisma/client-runtime-utils").Decimal | null;
            projRbi: import("@prisma/client-runtime-utils").Decimal | null;
            projAvg: import("@prisma/client-runtime-utils").Decimal | null;
            projSb: import("@prisma/client-runtime-utils").Decimal | null;
            projOps: import("@prisma/client-runtime-utils").Decimal | null;
            projWins: import("@prisma/client-runtime-utils").Decimal | null;
            projStrikeouts: import("@prisma/client-runtime-utils").Decimal | null;
            projEra: import("@prisma/client-runtime-utils").Decimal | null;
            projWhip: import("@prisma/client-runtime-utils").Decimal | null;
            projSavesHolds: import("@prisma/client-runtime-utils").Decimal | null;
            projQualityStarts: import("@prisma/client-runtime-utils").Decimal | null;
        }[];
    } & {
        retrosheetId: string | null;
        playerId: number;
        mlbId: string | null;
        firstName: string | null;
        lastName: string | null;
        bats: string | null;
        throws: string | null;
        birthDate: Date | null;
        debutDate: Date | null;
    })[]>;
    getWaiverPriority(leagueId: string): Promise<({
        team: {
            teamId: string;
            leagueId: string | null;
            yahooTeamId: string | null;
            teamName: string | null;
        };
    } & {
        teamId: string;
        leagueId: string;
        priorityRank: number | null;
    })[]>;
    submitClaim(leagueId: string, body: {
        teamId: string;
        playerId: number;
        dropPlayerId?: number;
    }): Promise<{
        teamId: string | null;
        playerId: number | null;
        leagueId: string | null;
        transactionId: string;
        transactionType: string | null;
        transactionDate: Date | null;
    }>;
    getTransactions(leagueId: string): Promise<({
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
