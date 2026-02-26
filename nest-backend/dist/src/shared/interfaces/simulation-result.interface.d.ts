export interface SimulationResult {
    leagueId: string;
    week: number;
    teamId: string;
    winProbability: number;
    categoryWinProbs: Record<string, number>;
}
