/**
 * Overview (summary) stats types.
 */

import type {
	GameSummary,
	PlayerStats,
} from "@/features/stats/shared/domain/types";

export interface Stats {
	totalPlays: number;
	/** Distinct dates with at least one play. */
	nights: number;
	players: PlayerStats[];
	games: GameSummary[];
}
