import { AnalyticsService } from '../analytics-client/analytics.service.js';
import { TradesService } from './trades.service.js';
export declare class TradesController {
    private readonly analyticsService;
    private readonly tradesService;
    constructor(analyticsService: AnalyticsService, tradesService: TradesService);
    evaluateTrade(leagueId: string, body: {
        teamId: string;
        sendPlayerIds: number[];
        receivePlayerIds: number[];
    }): Promise<any>;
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
