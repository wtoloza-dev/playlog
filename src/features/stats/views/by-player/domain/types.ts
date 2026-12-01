/**
 * By-player (single player) stats types.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import type { PlayerStats } from "@/features/stats/shared/domain/types";

export interface PlayerGameRecord {
	slug: string;
	game: string;
	thumbnailUrl?: string;
	plays: number;
	wins: number;
	averagePosition: number;
}

export interface PlayerDetailStats extends PlayerStats {
	games: PlayerGameRecord[];
	history: Play[];
}
