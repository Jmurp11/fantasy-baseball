from pydantic import BaseModel
from typing import Dict, List


class TradeRequest(BaseModel):
    leagueId: str
    teamId: str
    sendPlayerIds: List[int]
    receivePlayerIds: List[int]


class TradeResponse(BaseModel):
    recommendation: str          # "accept", "reject", "neutral"
    netProjectionImpact: Dict[str, float]  # Category-level deltas
    riskFactors: List[str]       # e.g., "losing top-5 HR producer"
