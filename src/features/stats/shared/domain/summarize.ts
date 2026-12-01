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

const RECENT = 5;
/** Below this, an average says too little to rank someone above regulars. */
export const MIN_PLAYS_FOR_AVERAGE = 3;

/**
 * Standings: most wins first, then best win rate.
 * Expects plays newest first.
 */
export function summarizePlayers(plays: Play[]): PlayerStats[] {
	const rows = new Map<string, { position: number; last: boolean }[]>();

	for (const play of plays) {
		for (const player of play.players) {
			const results = rows.get(player.name) ?? [];
			results.push({
				position: player.position,
				last: player.position === play.players.length,
			});
			rows.set(player.name, results);
		}
	}

	return [...rows]
		.map(([name, results]) => {
			const places: PlayerStats["places"] = [0, 0, 0, 0];
			let positions = 0;
			for (const { position } of results) {
				places[Math.min(position, 4) - 1] += 1;
				positions += position;
			}
			// Results are newest first.
			const leading = (won: boolean) => {
				const end = results.findIndex((r) => (r.position === 1) !== won);
				return end === -1 ? results.length : end;
			};
			return {
				name,
				winStreak: leading(true),
				drought: leading(false),
				totalPlays: results.length,
				wins: places[0],
				winRate: ratio(places[0], results.length),
				averagePosition:
					Math.round(ratio(positions, results.length) * 100) / 100,
				places,
				topTwo: results.filter((r) => r.position <= 2 && !r.last).length,
				lasts: results.filter((r) => r.last).length,
				recent: results
					.slice(0, RECENT)
					.map((r) => r.position)
					.reverse(),
			};
		})
		.sort(
			(a, b) =>
				b.wins - a.wins ||
				b.winRate - a.winRate ||
				a.name.localeCompare(b.name),
		);
}

/** Best average place first; people with very few plays go to the end. */
export function rankByAverage<T extends PlayerStats>(players: T[]): T[] {
	const few = (p: PlayerStats) => Number(p.totalPlays < MIN_PLAYS_FOR_AVERAGE);
	return [...players].sort(
		(a, b) =>
			few(a) - few(b) ||
			a.averagePosition - b.averagePosition ||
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
