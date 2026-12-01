/**
 * Overview (summary) stats types.
 */

import type {
	GameSummary,
	PlayerStats,
} from "@/features/stats/shared/domain/types";

/** A bragging (or teasing) title earned from the numbers. */
export interface Award {
	title: string;
	names: string[];
	detail: string;
}

export interface Stats {
	awards: Award[];
	totalPlays: number;
	/** Distinct dates with at least one play. */
	nights: number;
	players: PlayerStats[];
	games: GameSummary[];
}
