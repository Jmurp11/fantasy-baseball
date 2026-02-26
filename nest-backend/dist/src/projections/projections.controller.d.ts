import { ProjectionsService } from './projections.service.js';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
export declare class ProjectionsController {
    private readonly projectionsService;
    private readonly analyticsService;
    constructor(projectionsService: ProjectionsService, analyticsService: AnalyticsService);
    getProjections(leagueId: string): Promise<({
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
    } & {
        playerId: number | null;
        id: string;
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
        leagueId: string | null;
        weekStart: Date | null;
        weekEnd: Date | null;
        expGames: number | null;
        expStarts: number | null;
    })[]>;
    getPlayerProjection(leagueId: string, playerId: number): Promise<({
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
    } & {
        playerId: number | null;
        id: string;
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
        leagueId: string | null;
        weekStart: Date | null;
        weekEnd: Date | null;
        expGames: number | null;
        expStarts: number | null;
    })[]>;
    rebuildProjections(leagueId: string): Promise<any>;
}
