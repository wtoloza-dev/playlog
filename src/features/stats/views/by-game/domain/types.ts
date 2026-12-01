/**
 * By-game (single game) stats types.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import type { PlayerStats } from "@/features/stats/shared/domain/types";

export interface GamePlayerStats extends PlayerStats {
	/** Points are only comparable within one game. */
	averageScore?: number;
	bestScore?: number;
}

export interface GameStats {
	game: string;
	thumbnailUrl?: string;
	players: GamePlayerStats[];
	topScore?: { name: string; score: number; date: string };
	history: Play[];
}
