import { LeaguesService } from './leagues.service.js';
export declare class LeaguesController {
    private readonly leaguesService;
    constructor(leaguesService: LeaguesService);
    findAll(): Promise<({
        teams: {
            teamId: string;
            leagueId: string | null;
            yahooTeamId: string | null;
            teamName: string | null;
        }[];
    } & {
        name: string | null;
        season: number | null;
        leagueId: string;
        yahooLeagueId: string | null;
        playoffStartWeek: number | null;
        playoffTeams: number | null;
        teamsCount: number | null;
        weeklyAcquisitionLimit: number | null;
    })[]>;
    findOne(leagueId: string): Promise<({
        teams: {
            teamId: string;
            leagueId: string | null;
            yahooTeamId: string | null;
            teamName: string | null;
        }[];
    } & {
        name: string | null;
        season: number | null;
        leagueId: string;
        yahooLeagueId: string | null;
        playoffStartWeek: number | null;
        playoffTeams: number | null;
        teamsCount: number | null;
        weeklyAcquisitionLimit: number | null;
    }) | null>;
    create(body: {
        name: string;
        season: number;
        yahooLeagueId?: string;
        teamsCount?: number;
    }): Promise<{
        name: string | null;
        season: number | null;
        leagueId: string;
        yahooLeagueId: string | null;
        playoffStartWeek: number | null;
        playoffTeams: number | null;
        teamsCount: number | null;
        weeklyAcquisitionLimit: number | null;
    }>;
    sync(leagueId: string): Promise<{
        message: string;
    }>;
}
