/**
 * Heat tournament: every Heat play with an edition is a race, scored on the
 * F1 scale. Plays without an edition (older ones) stay out.
 */

import { HEAT_EDITIONS } from "@/constants/heat";
import type { Play } from "@/features/plays/shared/domain/types";
import { isHeatGame } from "@/shared/domain/heat";
import type {
	HeatFilter,
	HeatRace,
	HeatStanding,
	HeatTournament,
} from "./types";

/** Points for 1st, 2nd, 3rd... Anyone further back scores nothing. */
export const POINTS_BY_PLACE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1] as const;

export function pointsFor(position: number): number {
	return POINTS_BY_PLACE[position - 1] ?? 0;
}

/** Plays come newest first; so do the races. */
export function toRaces(plays: Play[]): HeatRace[] {
	return plays.flatMap((play) => {
		if (!play.edition || !isHeatGame(play)) return [];
		return [
			{
				id: play.id,
				date: play.date,
				edition: play.edition,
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

/** Points, then wins, then podiums, then the better average place. */
function byStanding(a: HeatStanding, b: HeatStanding): number {
	return (
		b.points - a.points ||
		b.wins - a.wins ||
		b.podiums - a.podiums ||
		a.averagePosition - b.averagePosition
	);
}

export function computeStandings(races: HeatRace[]): HeatStanding[] {
	const table = new Map<
		string,
		Omit<HeatStanding, "rank" | "averagePosition">
	>();
	const positions = new Map<string, number>();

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
		.sort((a, b) => byStanding(a, b) || a.name.localeCompare(b.name));

	const ranked: HeatStanding[] = [];
	for (const [index, row] of sorted.entries()) {
		const previous = ranked[index - 1];
		const tied = previous && byStanding(previous, row) === 0;
		ranked.push({ ...row, rank: tied ? previous.rank : index + 1 });
	}
	return ranked;
}

export function computeTournament(plays: Play[]): HeatTournament {
	const races = toRaces(plays);
	const standings = { all: computeStandings(races) } as Record<
		HeatFilter,
		HeatStanding[]
	>;
	for (const { id } of HEAT_EDITIONS) {
		standings[id] = computeStandings(races.filter((r) => r.edition === id));
	}
	return { races, standings };
}
