import { PrismaService } from '../database/prisma.service.js';
export declare class LeaguesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    create(data: {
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
