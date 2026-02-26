import { PrismaService } from '../database/prisma.service.js';
export declare class RostersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getRoster(leagueId: string, teamId: string): Promise<({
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
        teamId: string | null;
        playerId: number | null;
        id: string;
        leagueId: string | null;
        position: string | null;
        isActive: boolean | null;
        rosterDate: Date | null;
    })[]>;
    getKeepers(leagueId: string, teamId: string): Promise<({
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
        teamId: string | null;
        playerId: number | null;
        season: number | null;
        id: string;
        leagueId: string | null;
        keeperType: string | null;
    })[]>;
    setKeepers(leagueId: string, teamId: string, keepers: Array<{
        playerId: number;
        keeperType: string;
    }>): Promise<{
        teamId: string | null;
        playerId: number | null;
        season: number | null;
        id: string;
        leagueId: string | null;
        keeperType: string | null;
    }[]>;
}
