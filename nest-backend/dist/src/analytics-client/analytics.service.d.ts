export declare class AnalyticsService {
    private baseUrl;
    rebuildProjections(leagueId: string): Promise<any>;
    simulateMatchup(leagueId: string, week: number): Promise<any>;
    evaluateTrade(payload: {
        leagueId: string;
        teamId: string;
        sendPlayerIds: number[];
        receivePlayerIds: number[];
    }): Promise<any>;
    ingestMlbDaily(date?: string): Promise<any>;
    ingestRetrosheet(directory: string, seasons?: number[]): Promise<any>;
}
