export interface TeamRoster {
  teamId: string;
  teamName: string;
  leagueId: string;
  players: RosterPlayer[];
}

export interface RosterPlayer {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string;
  rosterPosition: string;
  team: string;
  status: string;
}
