/**
 * Computes stats for a single player by name.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import {
	summarizeGames,
	summarizePlayers,
} from "@/features/stats/shared/domain/summarize";
import type { PlayerDetailStats } from "./types";

export function computePlayerStats(
	plays: Play[],
	playerName: string,
): PlayerDetailStats | null {
	const name = playerName.trim();
	const history = plays.filter((p) => p.players.some((x) => x.name === name));
	const totals = summarizePlayers(history).find((p) => p.name === name);
	if (!totals) return null;

	const games = summarizeGames(history)
		.map(({ slug, game, thumbnailUrl, plays: count }) => ({
			slug,
			game,
			thumbnailUrl,
			plays: count,
			wins: history.filter(
				(p) =>
					p.game === game &&
					p.players.some((x) => x.name === name && x.position === 1),
			).length,
		}))
		.sort((a, b) => b.wins - a.wins || b.plays - a.plays);

	return { ...totals, games, history };
}
