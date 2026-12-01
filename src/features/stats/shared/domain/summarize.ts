/**
 * Pure aggregations over plays, shared by every stats view.
 */

import { gameKey } from "@/features/plays/shared/domain/identity";
import type { Play } from "@/features/plays/shared/domain/types";
import { slugify } from "@/shared/domain/text";
import type { GameSummary, PlayerStats } from "./types";

function ratio(part: number, whole: number): number {
	return whole ? part / whole : 0;
}

/** Standings: most wins first, then best win rate. */
export function summarizePlayers(plays: Play[]): PlayerStats[] {
	const rows = new Map<
		string,
		{ plays: number; wins: number; podiums: number; positions: number }
	>();

	for (const play of plays) {
		for (const player of play.players) {
			const row = rows.get(player.name) ?? {
				plays: 0,
				wins: 0,
				podiums: 0,
				positions: 0,
			};
			row.plays += 1;
			if (player.position === 1) row.wins += 1;
			if (player.position <= 3) row.podiums += 1;
			row.positions += player.position;
			rows.set(player.name, row);
		}
	}

	return [...rows]
		.map(([name, row]) => ({
			name,
			totalPlays: row.plays,
			wins: row.wins,
			winRate: ratio(row.wins, row.plays),
			podiums: row.podiums,
			averagePosition: Math.round(ratio(row.positions, row.plays) * 10) / 10,
		}))
		.sort(
			(a, b) =>
				b.wins - a.wins ||
				b.winRate - a.winRate ||
				a.name.localeCompare(b.name),
		);
}

/** One entry per game, most played first. Expects plays newest first. */
export function summarizeGames(plays: Play[]): GameSummary[] {
	const groups = new Map<string, Play[]>();
	for (const play of plays) {
		const key = gameKey(play);
		const group = groups.get(key);
		if (group) group.push(play);
		else groups.set(key, [play]);
	}

	return [...groups.values()]
		.map((group) => {
			const standings = summarizePlayers(group);
			const best = standings[0]?.wins ?? 0;
			return {
				slug: slugify(group[0].game),
				game: group[0].game,
				thumbnailUrl: group[0].gameThumbnailUrl,
				plays: group.length,
				lastPlayed: group[0].date,
				leaders: best
					? standings.filter((p) => p.wins === best).map((p) => p.name)
					: [],
				leaderWins: best,
			};
		})
		.sort((a, b) => b.plays - a.plays || a.game.localeCompare(b.game, "es"));
}
