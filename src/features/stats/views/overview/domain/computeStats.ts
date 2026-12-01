/**
 * Computes the overview from all plays.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import {
	summarizeGames,
	summarizePlayers,
} from "@/features/stats/shared/domain/summarize";
import { computeAwards } from "./computeAwards";
import type { Stats } from "./types";

export function computeStats(plays: Play[]): Stats {
	const players = summarizePlayers(plays);
	const games = summarizeGames(plays);
	return {
		totalPlays: plays.length,
		nights: new Set(plays.map((p) => p.date)).size,
		players,
		games,
		awards: computeAwards(players, games),
	};
}
