"""Tests for the projections module."""

from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient

from app.main import app
from app.projections.rebuild import (
    _weighted_stat, _compute_weighted_projection, WEIGHTS,
)

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_rebuild_projections_endpoint_returns_expected_shape():
    """Test that the /projections/rebuild endpoint returns the right shape."""
    with patch("app.projections.rebuild.SessionLocal") as mock_session_cls:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        # Mock an empty roster (no players found)
        mock_db.query.return_value.filter.return_value.distinct.return_value.all.return_value = []
        mock_db.query.return_value.all.return_value = []

        response = client.post(
            "/projections/rebuild",
            json={"leagueId": "test-league"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "status" in data
        assert "playersProjected" in data
        assert data["status"] == "ok"
        assert data["playersProjected"] == 0


def test_weighted_stat_formula():
    """Verify the weighted formula: 50% last year, 30% last 30, 20% career."""
    result = _weighted_stat(100.0, 120.0, 90.0)
    expected = 0.5 * 100.0 + 0.3 * 120.0 + 0.2 * 90.0
    assert abs(result - expected) < 0.001


def test_weighted_stat_with_zeros():
    """Weighted stat with all zeros should be zero."""
    result = _weighted_stat(0.0, 0.0, 0.0)
    assert result == 0.0


def test_weights_sum_to_one():
    """Ensure the weight constants sum to 1.0."""
    total = sum(WEIGHTS.values())
    assert abs(total - 1.0) < 0.001


def test_compute_weighted_projection_batting():
    """Test that counting stats are properly weighted in the projection."""
    bat_ly = {
        "runs": 80, "hits": 150, "home_runs": 30, "rbi": 90,
        "stolen_bases": 10, "total_bases": 250, "at_bats": 550,
        "walks": 60, "hbp": 5,
    }
    bat_30 = {
        "runs": 100, "hits": 180, "home_runs": 40, "rbi": 110,
        "stolen_bases": 15, "total_bases": 300, "at_bats": 600,
        "walks": 70, "hbp": 8,
    }
    bat_career = {
        "runs": 70, "hits": 140, "home_runs": 25, "rbi": 80,
        "stolen_bases": 8, "total_bases": 220, "at_bats": 530,
        "walks": 50, "hbp": 4,
    }
    pit_zeros = {
        "innings_pitched": 0, "earned_runs": 0, "hits_allowed": 0,
        "walks": 0, "strikeouts": 0, "home_runs_allowed": 0,
        "wins": 0, "quality_starts": 0, "holds": 0, "saves": 0,
    }

    proj = _compute_weighted_projection(
        bat_ly, bat_30, bat_career,
        pit_zeros, pit_zeros, pit_zeros,
    )

    # Runs: 0.5*80 + 0.3*100 + 0.2*70 = 40 + 30 + 14 = 84
    expected_runs = 0.5 * 80 + 0.3 * 100 + 0.2 * 70
    assert abs(proj["runs"] - expected_runs) < 0.001

    # HR: 0.5*30 + 0.3*40 + 0.2*25 = 15 + 12 + 5 = 32
    expected_hr = 0.5 * 30 + 0.3 * 40 + 0.2 * 25
    assert abs(proj["home_runs"] - expected_hr) < 0.001

    # AVG should be > 0 (valid ratio)
    assert proj["avg"] > 0


def test_compute_weighted_projection_pitching():
    """Test pitching projection rate stats."""
    bat_zeros = {
        "runs": 0, "hits": 0, "home_runs": 0, "rbi": 0,
        "stolen_bases": 0, "total_bases": 0, "at_bats": 0,
        "walks": 0, "hbp": 0,
    }
    pit_ly = {
        "innings_pitched": 200, "earned_runs": 60, "hits_allowed": 170,
        "walks": 50, "strikeouts": 220, "home_runs_allowed": 20,
        "wins": 15, "quality_starts": 20, "holds": 0, "saves": 0,
    }
    pit_30 = {
        "innings_pitched": 250, "earned_runs": 50, "hits_allowed": 150,
        "walks": 40, "strikeouts": 260, "home_runs_allowed": 15,
        "wins": 18, "quality_starts": 25, "holds": 0, "saves": 0,
    }
    pit_career = {
        "innings_pitched": 180, "earned_runs": 70, "hits_allowed": 180,
        "walks": 60, "strikeouts": 200, "home_runs_allowed": 22,
        "wins": 12, "quality_starts": 18, "holds": 0, "saves": 0,
    }

    proj = _compute_weighted_projection(
        bat_zeros, bat_zeros, bat_zeros,
        pit_ly, pit_30, pit_career,
    )

    # ERA should be a reasonable value (between 2.0 and 5.0 for these stats)
    assert 2.0 < proj["era"] < 5.0

    # WHIP should be reasonable (between 0.8 and 1.5)
    assert 0.8 < proj["whip"] < 1.5

    # Strikeouts should be weighted sum
    expected_k = 0.5 * 220 + 0.3 * 260 + 0.2 * 200
    assert abs(proj["strikeouts"] - expected_k) < 0.001
