/**
 * Heat: Pedal to the Metal. The championship counts every Heat play that
 * names one of these circuits. The circuit also says which box it came from,
 * so the expansions never need separate standings.
 */
export const HEAT_BGG_ID = 366013;
export const HEAT_NAME = "Heat: Pedal to the Metal";

export const HEAT_SETS = [
	{ id: "base", label: "Juego base" },
	{ id: "heavy-rain", label: "Heavy Rain" },
	{ id: "tunnel-vision", label: "Tunnel Vision" },
] as const;

export const HEAT_CIRCUITS = [
	{ id: "usa", label: "Estados Unidos", set: "base" },
	{ id: "great-britain", label: "Gran Bretaña", set: "base" },
	{ id: "france", label: "Francia", set: "base" },
	{ id: "italy", label: "Italia", set: "base" },
	{ id: "japan", label: "Japón", set: "heavy-rain" },
	{ id: "mexico", label: "México", set: "heavy-rain" },
	{ id: "spain", label: "España", set: "tunnel-vision" },
	{ id: "netherlands", label: "Países Bajos", set: "tunnel-vision" },
] as const;

export type HeatCircuit = (typeof HEAT_CIRCUITS)[number]["id"];
export type HeatSet = (typeof HEAT_SETS)[number]["id"];
