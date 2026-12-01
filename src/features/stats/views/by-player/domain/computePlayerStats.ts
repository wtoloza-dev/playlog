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
		.map(({ slug, game, thumbnailUrl, plays: count }) => {
			const own = summarizePlayers(history.filter((p) => p.game === game)).find(
				(p) => p.name === name,
			);
			return {
				slug,
				game,
				thumbnailUrl,
				plays: count,
				wins: own?.wins ?? 0,
				averagePosition: own?.averagePosition ?? 0,
			};
		})
		.sort((a, b) => a.averagePosition - b.averagePosition || b.plays - a.plays);

	return { ...totals, games, history };
}
