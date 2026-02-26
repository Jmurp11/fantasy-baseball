"""Tests for the trades module."""

from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient

from app.main import app
from app.trades.evaluate import (
    _compute_net_impact, _determine_recommendation,
    PROJECTION_CATEGORIES, LOWER_IS_BETTER,
)

client = TestClient(app)


def test_compute_net_impact_positive():
    """Net impact should be positive when receiving better players."""
    send = {
        1: {cat: 10.0 for cat in PROJECTION_CATEGORIES},
    }
    recv = {
        2: {cat: 20.0 for cat in PROJECTION_CATEGORIES},
    }
    impact = _compute_net_impact(send, recv)
    for cat in PROJECTION_CATEGORIES:
        assert impact[cat] == 10.0


def test_compute_net_impact_negative():
    """Net impact should be negative when sending better players."""
    send = {
        1: {cat: 30.0 for cat in PROJECTION_CATEGORIES},
    }
    recv = {
        2: {cat: 10.0 for cat in PROJECTION_CATEGORIES},
    }
    impact = _compute_net_impact(send, recv)
    for cat in PROJECTION_CATEGORIES:
        assert impact[cat] == -20.0


def test_compute_net_impact_even():
    """Net impact should be zero for an even trade."""
    proj = {cat: 15.0 for cat in PROJECTION_CATEGORIES}
    send = {1: proj.copy()}
    recv = {2: proj.copy()}
    impact = _compute_net_impact(send, recv)
    for cat in PROJECTION_CATEGORIES:
        assert impact[cat] == 0.0


def test_determine_recommendation_accept():
    """Should recommend accept when positive in majority of categories."""
    # Make all categories positive
    impact = {cat: 5.0 for cat in PROJECTION_CATEGORIES}
    # For ERA/WHIP, negative is good — set them negative
    impact["era"] = -0.5
    impact["whip"] = -0.1
    result = _determine_recommendation(impact)
    assert result == "accept"


def test_determine_recommendation_reject():
    """Should recommend reject when negative in majority of categories."""
    impact = {cat: -5.0 for cat in PROJECTION_CATEGORIES}
    # For ERA/WHIP, positive is bad
    impact["era"] = 0.5
    impact["whip"] = 0.1
    result = _determine_recommendation(impact)
    assert result == "reject"


def test_determine_recommendation_neutral():
    """Should recommend neutral when categories are evenly split."""
    # Set all to zero — no clear winner
    impact = {cat: 0.0 for cat in PROJECTION_CATEGORIES}
    result = _determine_recommendation(impact)
    assert result == "neutral"


def test_trade_endpoint_returns_expected_shape():
    """Test that the /trades/evaluate endpoint returns the right shape."""
    with patch("app.trades.evaluate.SessionLocal") as mock_session_cls:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        # Mock projections: return None for all players (no projections found)
        mock_db.query.return_value.filter.return_value.order_by.return_value.first.return_value = None
        # Mock roster queries for risk assessment
        mock_db.query.return_value.filter.return_value.all.return_value = []

        response = client.post(
            "/trades/evaluate",
            json={
                "leagueId": "test-league",
                "teamId": "team-1",
                "sendPlayerIds": [1, 2],
                "receivePlayerIds": [3, 4],
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "recommendation" in data
        assert data["recommendation"] in ("accept", "reject", "neutral")
        assert "netProjectionImpact" in data
        assert "riskFactors" in data
        assert isinstance(data["riskFactors"], list)


def test_lower_is_better_categories():
    """ERA and WHIP should be treated specially in trade evaluation."""
    assert "era" in LOWER_IS_BETTER
    assert "whip" in LOWER_IS_BETTER
