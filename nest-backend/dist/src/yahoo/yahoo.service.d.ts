import { ConfigService } from '@nestjs/config';
export declare class YahooService {
    private config;
    private clientId;
    private clientSecret;
    private baseUrl;
    constructor(config: ConfigService);
    getLeagueInfo(accessToken: string, leagueKey: string): Promise<any>;
    getRoster(accessToken: string, teamKey: string): Promise<any>;
    getMatchups(accessToken: string, leagueKey: string, week: number): Promise<any>;
    getAvailablePlayers(accessToken: string, leagueKey: string): Promise<any>;
}
