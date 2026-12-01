/**
 * Computes stats for a single game, found by the slug of its name.
 */

import { gameKey } from "@/features/plays/shared/domain/identity";
import type { Play } from "@/features/plays/shared/domain/types";
import { summarizePlayers } from "@/features/stats/shared/domain/summarize";
import { slugify } from "@/shared/domain/text";
import type { GameStats } from "./types";

export function computeGameStats(
	plays: Play[],
	slug: string,
): GameStats | null {
	const match = plays.find((p) => slugify(p.game) === slugify(slug));
	if (!match) return null;

	const history = plays.filter((p) => gameKey(p) === gameKey(match));
	let topScore: GameStats["topScore"];
	for (const play of history) {
		for (const { name, score } of play.players) {
			if (score !== undefined && (!topScore || score > topScore.score)) {
				topScore = { name, score, date: play.date };
			}
		}
	}

	return {
		game: match.game,
		thumbnailUrl: match.gameThumbnailUrl,
		players: summarizePlayers(history).map((player) => {
			const scores = history
				.flatMap((play) => play.players)
				.filter((p) => p.name === player.name)
				.flatMap((p) => (p.score === undefined ? [] : [p.score]));
			if (!scores.length) return player;
			const total = scores.reduce((sum, score) => sum + score, 0);
			return {
				...player,
				averageScore: Math.round((total / scores.length) * 10) / 10,
				bestScore: Math.max(...scores),
			};
		}),
		topScore,
		history,
	};
}
