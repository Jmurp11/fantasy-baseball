from pydantic import BaseModel
from typing import List, Optional


class MlbIngestRequest(BaseModel):
    date: Optional[str] = None  # YYYY-MM-DD, defaults to yesterday


class MlbIngestResponse(BaseModel):
    status: str
    date: str
    gamesProcessed: int
    rowsInserted: int


class RetrosheetIngestRequest(BaseModel):
    directory: str               # Path to Retrosheet files directory
    seasons: Optional[List[int]] = None  # Filter to specific seasons


class RetrosheetIngestResponse(BaseModel):
    status: str
    seasonsProcessed: List[int]
    totalGames: int
    totalPlayerStats: int
