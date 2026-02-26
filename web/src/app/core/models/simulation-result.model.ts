export interface SimulationResult {
  leagueId: string;
  week: number;
  teamId: string;
  opponentTeamId: string;
  winProbability: number;
  categoryWinProbs: Record<string, number>;
  simulationCount: number;
  createdAt: string;
}
