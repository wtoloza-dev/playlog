import type { HeatCircuit, HeatSet } from "@/constants/heat";

export interface HeatResult {
	name: string;
	position: number;
	points: number;
}

export interface HeatRace {
	id: string;
	date: string;
	circuit: HeatCircuit;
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

/** What has happened on one circuit so far. */
export interface HeatCircuitRecord {
	id: HeatCircuit;
	label: string;
	set: HeatSet;
	races: number;
	/** Winner of the latest race there. */
	lastWinner?: string;
}

export interface HeatTournament {
	/** Newest first. */
	races: HeatRace[];
	standings: HeatStanding[];
	/** Every circuit in the boxes we own, raced or not. */
	circuits: HeatCircuitRecord[];
}
