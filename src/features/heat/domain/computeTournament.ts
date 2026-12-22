/**
 * Heat championship: every Heat play on a known circuit is a race, scored on
 * the scale of the official championship pad. Plays without a circuit (older ones) stay out.
 */

import { HEAT_CIRCUITS } from "@/constants/heat";
import type { Play } from "@/features/plays/shared/domain/types";
import { isHeatGame } from "@/shared/domain/heat";
import type {
	HeatCircuitRecord,
	HeatRace,
	HeatStanding,
	HeatTournament,
} from "./types";

/** Points for 1st, 2nd, 3rd... Anyone further back scores nothing. */
export const POINTS_BY_PLACE = [9, 6, 4, 3, 2, 1] as const;

export function pointsFor(position: number): number {
	return POINTS_BY_PLACE[position - 1] ?? 0;
}

/** Plays come newest first; so do the races. */
export function toRaces(plays: Play[]): HeatRace[] {
	return plays.flatMap((play) => {
		if (!play.circuit || !isHeatGame(play)) return [];
		return [
			{
				id: play.id,
				date: play.date,
				circuit: play.circuit,
				results: play.players.map((player) => ({
					name: player.name,
					position: player.position,
					points: pointsFor(player.position),
				})),
			},
		];
	});
}

/**
 * Points first. The official rule for a tie is the better finish in the most
 * recent race; wins, podiums and the average place only settle what is left.
 */
function byStanding(
	a: HeatStanding,
	b: HeatStanding,
	lastPlace: Map<string, number>,
): number {
	const last = (row: HeatStanding) =>
		lastPlace.get(row.name) ?? Number.POSITIVE_INFINITY;
	return (
		b.points - a.points ||
		(last(a) === last(b) ? 0 : last(a) < last(b) ? -1 : 1) ||
		b.wins - a.wins ||
		b.podiums - a.podiums ||
		a.averagePosition - b.averagePosition
	);
}

/** Races come newest first. */
export function computeStandings(races: HeatRace[]): HeatStanding[] {
	const table = new Map<
		string,
		Omit<HeatStanding, "rank" | "averagePosition">
	>();
	const positions = new Map<string, number>();
	const lastPlace = new Map(
		(races[0]?.results ?? []).map((r) => [r.name, r.position]),
	);

	for (const race of races) {
		for (const result of race.results) {
			const row = table.get(result.name) ?? {
				name: result.name,
				points: 0,
				races: 0,
				wins: 0,
				podiums: 0,
			};
			row.points += result.points;
			row.races += 1;
			if (result.position === 1) row.wins += 1;
			if (result.position <= 3) row.podiums += 1;
			table.set(result.name, row);
			positions.set(
				result.name,
				(positions.get(result.name) ?? 0) + result.position,
			);
		}
	}

	const sorted: HeatStanding[] = [...table.values()]
		.map((row) => ({
			...row,
			rank: 0,
			averagePosition:
				Math.round(((positions.get(row.name) ?? 0) / row.races) * 100) / 100,
		}))
		.sort(
			(a, b) => byStanding(a, b, lastPlace) || a.name.localeCompare(b.name),
		);

	const ranked: HeatStanding[] = [];
	for (const [index, row] of sorted.entries()) {
		const previous = ranked[index - 1];
		const tied = previous && byStanding(previous, row, lastPlace) === 0;
		ranked.push({ ...row, rank: tied ? previous.rank : index + 1 });
	}
	return ranked;
}

/** Per circuit: how often it was raced and who won the latest race there. */
export function computeCircuits(races: HeatRace[]): HeatCircuitRecord[] {
	return HEAT_CIRCUITS.map(({ id, label, set }) => {
		const there = races.filter((race) => race.circuit === id);
		return {
			id,
			label,
			set,
			races: there.length,
			// Races come newest first.
			lastWinner: there[0]?.results.find((r) => r.position === 1)?.name,
		};
	});
}

export function computeTournament(plays: Play[]): HeatTournament {
	const races = toRaces(plays);
	return {
		races,
		standings: computeStandings(races),
		circuits: computeCircuits(races),
	};
}
