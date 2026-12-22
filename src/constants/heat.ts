/**
 * Heat: Pedal to the Metal. The tournament counts every Heat play that
 * carries one of these editions.
 */
export const HEAT_BGG_ID = 366013;
export const HEAT_NAME = "Heat: Pedal to the Metal";

export const HEAT_EDITIONS = [
	{ id: "base", label: "Base" },
	{ id: "heavy-rain", label: "Heavy Rain" },
	{ id: "tunnel-vision", label: "Tunnel Vision" },
] as const;

export type HeatEdition = (typeof HEAT_EDITIONS)[number]["id"];
