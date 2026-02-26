export interface PlayerProjection {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string;
  team: string;

  // Batting
  hits: number;
  hr: number;
  rbi: number;
  avg: number;
  sb: number;
  ops: number;

  // Pitching
  wins: number;
  strikeouts: number;
  era: number;
  whip: number;
  savesHolds: number;
  qualityStarts: number;
}
