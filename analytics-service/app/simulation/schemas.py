from pydantic import BaseModel
from typing import Any, Dict, List


class SimulationRequest(BaseModel):
    leagueId: str
    week: int


class MatchupResult(BaseModel):
    teamA: str
    teamB: str
    winProbability: float
    categoryWinProbs: Dict[str, float]


class SimulationResponse(BaseModel):
    leagueId: str
    week: int
    matchups: List[MatchupResult]
