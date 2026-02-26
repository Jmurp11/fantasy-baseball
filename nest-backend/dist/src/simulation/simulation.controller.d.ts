import { SimulationService } from './simulation.service.js';
import { AnalyticsService } from '../analytics-client/analytics.service.js';
export declare class SimulationController {
    private readonly simulationService;
    private readonly analyticsService;
    constructor(simulationService: SimulationService, analyticsService: AnalyticsService);
    getSimulationResults(leagueId: string, week: number): Promise<({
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
    runSimulation(leagueId: string, week: number): Promise<any>;
}
