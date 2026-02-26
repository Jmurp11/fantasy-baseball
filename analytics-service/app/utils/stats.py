"""Shared stat calculation helpers used across projection and simulation modules."""

from typing import Dict, Optional


def safe_divide(numerator: float, denominator: float, default: float = 0.0) -> float:
    """Safely divide two numbers, returning default if denominator is zero."""
    if denominator == 0:
        return default
    return numerator / denominator


def compute_batting_avg(hits: float, at_bats: float) -> float:
    """Compute batting average from hits and at-bats."""
    return safe_divide(hits, at_bats)


def compute_obp(hits: float, walks: float, hbp: float,
                at_bats: float, sf: float = 0.0) -> float:
    """Compute on-base percentage."""
    numerator = hits + walks + hbp
    denominator = at_bats + walks + hbp + sf
    return safe_divide(numerator, denominator)


def compute_slg(total_bases: float, at_bats: float) -> float:
    """Compute slugging percentage."""
    return safe_divide(total_bases, at_bats)


def compute_ops(hits: float, walks: float, hbp: float,
                at_bats: float, total_bases: float, sf: float = 0.0) -> float:
    """Compute OPS (on-base plus slugging)."""
    obp = compute_obp(hits, walks, hbp, at_bats, sf)
    slg = compute_slg(total_bases, at_bats)
    return obp + slg


def compute_era(earned_runs: float, innings_pitched: float) -> float:
    """Compute earned run average."""
    return safe_divide(earned_runs * 9.0, innings_pitched, default=99.99)


def compute_whip(walks: float, hits_allowed: float,
                 innings_pitched: float) -> float:
    """Compute WHIP (walks + hits per inning pitched)."""
    return safe_divide(walks + hits_allowed, innings_pitched, default=99.99)


def weighted_average(values: list, weights: list) -> float:
    """Compute a weighted average from parallel lists of values and weights.
    Skips entries where the value is None."""
    total_weight = 0.0
    total_value = 0.0
    for v, w in zip(values, weights):
        if v is not None:
            total_value += v * w
            total_weight += w
    if total_weight == 0:
        return 0.0
    return total_value / total_weight


def aggregate_counting_stat(stat_values: list) -> float:
    """Sum a list of stat values, treating None as 0."""
    return sum(v for v in stat_values if v is not None)


def compute_std_from_variance(values: list, default: float = 1.0) -> float:
    """Compute standard deviation from a list of values.
    Returns default if fewer than 2 values."""
    clean = [v for v in values if v is not None]
    if len(clean) < 2:
        return default
    mean = sum(clean) / len(clean)
    variance = sum((x - mean) ** 2 for x in clean) / (len(clean) - 1)
    return max(variance ** 0.5, 0.01)
