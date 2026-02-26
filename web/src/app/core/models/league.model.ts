export interface League {
  leagueId: string;
  name: string;
  season: number;
  numTeams: number;
  scoringType: string;
  draftType: string;
  teams: Team[];
}

export interface Team {
  teamId: string;
  name: string;
  managerName: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
  pointsAgainst: number;
  rank: number;
}
