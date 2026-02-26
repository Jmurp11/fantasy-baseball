"""Tests for the ingest modules."""

import os
import tempfile
from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient

from app.main import app
from app.ingest.retrosheet_loader import (
    _extract_season_from_filename, _retro_game_id_to_date,
    _default_batting_stats, _default_pitching_stats,
    _accumulate_batting_from_event, _safe_int,
)
from app.ingest.player_id_resolver import resolve_player_id

client = TestClient(app)


# ---------------------------------------------------------------------------
# Retrosheet loader unit tests
# ---------------------------------------------------------------------------

def test_extract_season_from_filename_event():
    assert _extract_season_from_filename("2023ANA.EVA") == 2023


def test_extract_season_from_filename_roster():
    assert _extract_season_from_filename("2022NL.ROS") == 2022


def test_extract_season_from_filename_csv():
    assert _extract_season_from_filename("gl2021.csv") == 2021


def test_extract_season_from_filename_no_year():
    assert _extract_season_from_filename("readme.txt") is None


def test_retro_game_id_to_date():
    assert _retro_game_id_to_date("ANA202304150") == "2023-04-15"


def test_retro_game_id_to_date_invalid():
    result = _retro_game_id_to_date("INVALID")
    assert result == "1900-01-01"


def test_default_batting_stats_has_all_keys():
    stats = _default_batting_stats()
    expected_keys = {
        "plate_appearances", "at_bats", "runs", "hits", "singles",
        "doubles", "triples", "home_runs", "total_bases", "rbi",
        "walks", "hbp", "strikeouts", "stolen_bases", "caught_stealing",
    }
    assert set(stats.keys()) == expected_keys
    assert all(v == 0 for v in stats.values())


def test_default_pitching_stats_has_all_keys():
    stats = _default_pitching_stats()
    assert "innings_pitched" in stats
    assert "earned_runs" in stats
    assert "quality_start_flag" in stats
    assert stats["win_flag"] is False


def test_accumulate_batting_single():
    batting = {}
    _accumulate_batting_from_event("player1", "S7", batting)
    assert batting["player1"]["hits"] == 1
    assert batting["player1"]["singles"] == 1
    assert batting["player1"]["total_bases"] == 1
    assert batting["player1"]["at_bats"] == 1


def test_accumulate_batting_home_run():
    batting = {}
    _accumulate_batting_from_event("player1", "HR/F9", batting)
    assert batting["player1"]["home_runs"] == 1
    assert batting["player1"]["total_bases"] == 4
    assert batting["player1"]["hits"] == 1


def test_accumulate_batting_walk():
    batting = {}
    _accumulate_batting_from_event("player1", "W", batting)
    assert batting["player1"]["walks"] == 1
    assert batting["player1"]["at_bats"] == 0


def test_accumulate_batting_strikeout():
    batting = {}
    _accumulate_batting_from_event("player1", "K", batting)
    assert batting["player1"]["strikeouts"] == 1
    assert batting["player1"]["at_bats"] == 1


def test_accumulate_batting_double():
    batting = {}
    _accumulate_batting_from_event("player1", "D7", batting)
    assert batting["player1"]["doubles"] == 1
    assert batting["player1"]["total_bases"] == 2


def test_accumulate_batting_triple():
    batting = {}
    _accumulate_batting_from_event("player1", "T9", batting)
    assert batting["player1"]["triples"] == 1
    assert batting["player1"]["total_bases"] == 3


def test_accumulate_batting_stolen_base():
    batting = {}
    _accumulate_batting_from_event("player1", "SB2", batting)
    assert batting["player1"]["stolen_bases"] == 1


def test_safe_int_valid():
    assert _safe_int("42") == 42
    assert _safe_int(42) == 42


def test_safe_int_invalid():
    assert _safe_int("abc") == 0
    assert _safe_int(None) == 0
    assert _safe_int("") == 0


# ---------------------------------------------------------------------------
# Player ID resolver unit tests
# ---------------------------------------------------------------------------

def test_resolve_player_id_by_retrosheet():
    mock_db = MagicMock()
    mock_mapping = MagicMock()
    mock_mapping.player_id = 42
    mock_db.query.return_value.filter.return_value.first.return_value = mock_mapping

    result = resolve_player_id(mock_db, retrosheet_id="smitj001")
    assert result == 42


def test_resolve_player_id_not_found():
    mock_db = MagicMock()
    mock_db.query.return_value.filter.return_value.first.return_value = None

    result = resolve_player_id(mock_db)
    assert result is None


# ---------------------------------------------------------------------------
# MLB ingest endpoint test
# ---------------------------------------------------------------------------

def test_mlb_ingest_endpoint_returns_expected_shape():
    """Test that the /ingest/mlb endpoint returns the right shape."""
    with patch("app.ingest.mlb_api.SessionLocal") as mock_session_cls, \
         patch("app.ingest.mlb_api.requests") as mock_requests:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        # Mock the MLB API response with no games
        mock_response = MagicMock()
        mock_response.json.return_value = {"dates": []}
        mock_response.raise_for_status = MagicMock()
        mock_requests.get.return_value = mock_response

        response = client.post(
            "/ingest/mlb",
            json={"date": "2023-04-15"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert data["date"] == "2023-04-15"
        assert data["gamesProcessed"] == 0
        assert data["rowsInserted"] == 0


# ---------------------------------------------------------------------------
# Retrosheet ingest endpoint test
# ---------------------------------------------------------------------------

def test_retrosheet_ingest_endpoint_empty_dir():
    """Test retrosheet ingest with an empty directory."""
    with patch("app.ingest.retrosheet_loader.SessionLocal") as mock_session_cls:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        with tempfile.TemporaryDirectory() as tmpdir:
            response = client.post(
                "/ingest/retrosheet",
                json={"directory": tmpdir, "seasons": [2023]}
            )
            assert response.status_code == 200
            data = response.json()
            assert data["status"] == "ok"
            assert data["totalGames"] == 0
            assert data["totalPlayerStats"] == 0


def test_retrosheet_ingest_endpoint_missing_dir():
    """Test retrosheet ingest with a nonexistent directory."""
    with patch("app.ingest.retrosheet_loader.SessionLocal") as mock_session_cls:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        response = client.post(
            "/ingest/retrosheet",
            json={"directory": "/nonexistent/path", "seasons": [2023]}
        )
        assert response.status_code == 500
