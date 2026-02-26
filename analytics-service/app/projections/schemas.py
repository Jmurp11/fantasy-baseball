from pydantic import BaseModel
from typing import List, Optional


class RebuildRequest(BaseModel):
    leagueId: str


class PlayerProjectionResult(BaseModel):
    playerId: int
    projRuns: float
    projHits: float
    projHr: float
    projRbi: float
    projAvg: float
    projSb: float
    projOps: float
    projWins: float
    projStrikeouts: float
    projEra: float
    projWhip: float
    projSavesHolds: float
    projQualityStarts: float


class RebuildResponse(BaseModel):
    status: str
    playersProjected: int
