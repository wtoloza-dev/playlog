import type { HeatEdition } from "@/constants/heat";

/** "all" is the global standings; the rest are one edition each. */
export type HeatFilter = "all" | HeatEdition;

export interface HeatResult {
	name: string;
	position: number;
	points: number;
}

export interface HeatRace {
	id: string;
	date: string;
	edition: HeatEdition;
	circuit?: string;
	results: HeatResult[];
}

export interface HeatStanding {
	name: string;
	/** Equal for players tied on every tiebreaker. */
	rank: number;
	points: number;
	races: number;
	wins: number;
	podiums: number;
	/** Mean finishing place; closer to 1 is better. */
	averagePosition: number;
}

export interface HeatTournament {
	/** Newest first. */
	races: HeatRace[];
	standings: Record<HeatFilter, HeatStanding[]>;
}
