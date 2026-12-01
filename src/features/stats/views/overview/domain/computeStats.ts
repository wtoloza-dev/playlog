/**
 * Computes the overview from all plays.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import {
	summarizeGames,
	summarizePlayers,
} from "@/features/stats/shared/domain/summarize";
import type { Stats } from "./types";

export function computeStats(plays: Play[]): Stats {
	return {
		totalPlays: plays.length,
		nights: new Set(plays.map((p) => p.date)).size,
		players: summarizePlayers(plays),
		games: summarizeGames(plays),
	};
}
