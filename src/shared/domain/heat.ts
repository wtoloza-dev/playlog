import {
	HEAT_BGG_ID,
	HEAT_CIRCUITS,
	HEAT_SETS,
	type HeatCircuit,
} from "@/constants/heat";
import { slugify } from "./text";

/** Heat by its BGG id, or by name for plays typed without one. */
export function isHeatGame(game: { game: string; bggId?: number }): boolean {
	return game.bggId === HEAT_BGG_ID || /^heat(-|$)/.test(slugify(game.game));
}

/** A circuit id from user input or the sheet, or nothing when it is not one of ours. */
export function parseCircuit(value: unknown): HeatCircuit | undefined {
	return HEAT_CIRCUITS.find((circuit) => circuit.id === value)?.id;
}

export function circuitLabel(id: HeatCircuit): string {
	return HEAT_CIRCUITS.find((circuit) => circuit.id === id)?.label ?? id;
}

/** The box a circuit comes from: base game, Heavy Rain or Tunnel Vision. */
export function setLabel(id: HeatCircuit): string {
	const set = HEAT_CIRCUITS.find((circuit) => circuit.id === id)?.set;
	return HEAT_SETS.find((item) => item.id === set)?.label ?? "";
}
