from fastapi import FastAPI, HTTPException
from app.projections.rebuild import rebuild_projections
from app.simulation.run import run_simulation
from app.trades.evaluate import evaluate_trade
from app.ingest.mlb_api import ingest_mlb_daily
from app.ingest.retrosheet_loader import ingest_retrosheet
from app.projections.schemas import RebuildRequest, RebuildResponse
from app.simulation.schemas import SimulationRequest, SimulationResponse
from app.trades.schemas import TradeRequest, TradeResponse
from app.ingest.schemas import (
    MlbIngestRequest, MlbIngestResponse,
    RetrosheetIngestRequest, RetrosheetIngestResponse,
)

app = FastAPI(title="Fantasy Baseball Analytics Service")


@app.post("/projections/rebuild", response_model=RebuildResponse)
def rebuild(payload: RebuildRequest):
    try:
        return rebuild_projections(payload.leagueId)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/simulation/run", response_model=SimulationResponse)
def simulate(payload: SimulationRequest):
    try:
        return run_simulation(payload.leagueId, payload.week)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/trades/evaluate", response_model=TradeResponse)
def trade(payload: TradeRequest):
    try:
        return evaluate_trade(payload)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/ingest/mlb", response_model=MlbIngestResponse)
def ingest_mlb(payload: MlbIngestRequest):
    try:
        return ingest_mlb_daily(payload.date)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/ingest/retrosheet", response_model=RetrosheetIngestResponse)
def ingest_retro(payload: RetrosheetIngestRequest):
    try:
        return ingest_retrosheet(payload.directory, payload.seasons)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
def health():
    return {"status": "ok"}
