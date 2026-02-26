"""Cross-source player ID mapping.

Resolves external IDs (Retrosheet, MLB, Yahoo) to the internal player_id
used throughout the analytics service. Creates new mappings and player
records as needed for newly encountered players.
"""

import logging
from typing import Optional

from sqlalchemy.orm import Session

from app.models import PlayerIdMap, MlbPlayer

logger = logging.getLogger(__name__)


def resolve_player_id(
    db: Session,
    retrosheet_id: Optional[str] = None,
    mlb_id: Optional[str] = None,
    yahoo_id: Optional[str] = None,
) -> Optional[int]:
    """Look up internal player_id from any external ID source.

    Creates a new mapping if the player exists in mlb_players but
    the mapping entry doesn't exist yet.

    Returns None if the player cannot be resolved.
    """
    query = db.query(PlayerIdMap)

    if retrosheet_id:
        mapping = query.filter(PlayerIdMap.retrosheet_id == retrosheet_id).first()
        if mapping and mapping.player_id:
            return mapping.player_id

        # Try matching via mlb_players table
        player = db.query(MlbPlayer).filter(
            MlbPlayer.retrosheet_id == retrosheet_id
        ).first()
        if player:
            _create_or_update_mapping(
                db, player.player_id,
                retrosheet_id=retrosheet_id,
            )
            return player.player_id

    if mlb_id:
        mapping = query.filter(PlayerIdMap.mlb_id == mlb_id).first()
        if mapping and mapping.player_id:
            return mapping.player_id

        # Try matching via mlb_players table
        player = db.query(MlbPlayer).filter(
            MlbPlayer.mlb_id == mlb_id
        ).first()
        if player:
            _create_or_update_mapping(
                db, player.player_id,
                mlb_id=mlb_id,
            )
            return player.player_id

    if yahoo_id:
        mapping = query.filter(PlayerIdMap.yahoo_id == yahoo_id).first()
        if mapping and mapping.player_id:
            return mapping.player_id

    logger.warning(
        "Could not resolve player ID: retrosheet=%s, mlb=%s, yahoo=%s",
        retrosheet_id, mlb_id, yahoo_id,
    )
    return None


def resolve_or_create_player(
    db: Session,
    mlb_id: str,
    first_name: str = "",
    last_name: str = "",
    retrosheet_id: Optional[str] = None,
) -> int:
    """Resolve a player by MLB ID, creating a new player record if needed.

    This is used during MLB API ingestion when we encounter a player
    who doesn't exist in our database yet (e.g., a new callup).
    """
    # First try the normal resolution path
    pid = resolve_player_id(db, mlb_id=mlb_id, retrosheet_id=retrosheet_id)
    if pid is not None:
        return pid

    # Create a new player record
    new_player = MlbPlayer(
        mlb_id=mlb_id,
        retrosheet_id=retrosheet_id,
        first_name=first_name,
        last_name=last_name,
    )
    db.add(new_player)
    db.flush()  # Get the auto-generated player_id

    # Create the ID mapping
    new_map = PlayerIdMap(
        mlb_id=mlb_id,
        retrosheet_id=retrosheet_id,
        player_id=new_player.player_id,
    )
    db.add(new_map)
    db.flush()

    logger.info(
        "Created new player: %s %s (player_id=%d, mlb_id=%s)",
        first_name, last_name, new_player.player_id, mlb_id,
    )
    return new_player.player_id


def _create_or_update_mapping(
    db: Session,
    player_id: int,
    retrosheet_id: Optional[str] = None,
    mlb_id: Optional[str] = None,
    yahoo_id: Optional[str] = None,
) -> None:
    """Create or update a player ID mapping entry."""
    # Check if a mapping already exists for this player_id
    existing = db.query(PlayerIdMap).filter(
        PlayerIdMap.player_id == player_id
    ).first()

    if existing:
        if retrosheet_id and not existing.retrosheet_id:
            existing.retrosheet_id = retrosheet_id
        if mlb_id and not existing.mlb_id:
            existing.mlb_id = mlb_id
        if yahoo_id and not existing.yahoo_id:
            existing.yahoo_id = yahoo_id
    else:
        new_map = PlayerIdMap(
            retrosheet_id=retrosheet_id,
            mlb_id=mlb_id,
            yahoo_id=yahoo_id,
            player_id=player_id,
        )
        db.add(new_map)

    db.flush()
