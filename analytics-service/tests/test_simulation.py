"""Tests for the simulation module."""

import numpy as np
from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient

from app.main import app
from app.simulation.run import simulate_category, SIMS, ALL_CATS, LOWER_IS_BETTER

client = TestClient(app)


def test_simulate_category_higher_mean_wins():
    """Team A with higher mean should win more than 50% of the time."""
    np.random.seed(42)
    prob = simulate_category(10, 2, 8, 2)
    assert 0.5 < prob < 1.0


def test_simulate_category_equal_means():
    """Equal means should produce roughly 50/50 result."""
    np.random.seed(42)
    prob = simulate_category(10, 2, 10, 2)
    assert 0.4 < prob < 0.6


def test_simulate_category_lower_mean_loses():
    """Team A with lower mean should win less than 50% of the time."""
    np.random.seed(42)
    prob = simulate_category(5, 2, 10, 2)
    assert 0.0 < prob < 0.5


def test_simulate_category_zero_std():
    """Zero std should still work (clamped to 0.001)."""
    np.random.seed(42)
    prob = simulate_category(10, 0, 8, 0)
    # With essentially no variance, team A should almost always win
    assert prob > 0.9


def test_simulate_category_result_bounds():
    """Result should always be between 0 and 1."""
    np.random.seed(42)
    for _ in range(10):
        mean_a = np.random.uniform(0, 100)
        mean_b = np.random.uniform(0, 100)
        std_a = np.random.uniform(0.1, 20)
        std_b = np.random.uniform(0.1, 20)
        prob = simulate_category(mean_a, std_a, mean_b, std_b)
        assert 0.0 <= prob <= 1.0


def test_all_categories_defined():
    """Ensure we have the expected 12 categories."""
    assert len(ALL_CATS) == 12


def test_lower_is_better_categories():
    """ERA and WHIP should be in the lower-is-better set."""
    assert "era" in LOWER_IS_BETTER
    assert "whip" in LOWER_IS_BETTER
    assert "runs" not in LOWER_IS_BETTER


def test_simulation_endpoint_returns_expected_shape():
    """Test that the endpoint returns the right response shape."""
    with patch("app.simulation.run.SessionLocal") as mock_session_cls:
        mock_db = MagicMock()
        mock_session_cls.return_value = mock_db

        # No matchups
        mock_db.query.return_value.filter.return_value.all.return_value = []

        response = client.post(
            "/simulation/run",
            json={"leagueId": "test-league", "week": 1}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["leagueId"] == "test-league"
        assert data["week"] == 1
        assert "matchups" in data
        assert isinstance(data["matchups"], list)
