export interface KeeperAssignment {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string;
  keeperRound: number;
  keeperCost: number;
  isKeeper: boolean;
}

export interface WaiverClaim {
  addPlayerId: number;
  dropPlayerId: number;
}

export interface FreeAgent {
  playerId: number;
  firstName: string;
  lastName: string;
  position: string;
  team: string;
  ownershipPct: number;
  projectedPoints: number;
}

export interface Transaction {
  transactionId: string;
  type: string;
  date: string;
  playerName: string;
  fromTeam: string;
  toTeam: string;
}
