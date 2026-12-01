/**
 * Pure operations on the finishing order being entered.
 */

import type { PlayerEntry } from "./types";

/** Move one player up (-1) or down (+1). */
export function move(
	players: PlayerEntry[],
	index: number,
	step: -1 | 1,
): PlayerEntry[] {
	const target = index + step;
	if (target < 0 || target >= players.length) return players;
	const next = [...players];
	[next[index], next[target]] = [next[target], next[index]];
	return next;
}

/** Highest score first; ties keep the order already entered. */
export function sortByScore(players: PlayerEntry[]): PlayerEntry[] {
	return [...players].sort((a, b) => Number(b.score) - Number(a.score));
}

/** Every player has a score and the order does not match it. */
export function canSortByScore(players: PlayerEntry[]): boolean {
	if (players.some((p) => p.score.trim() === "")) return false;
	return sortByScore(players).some((p, i) => p !== players[i]);
}
