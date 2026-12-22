import { HEAT_BGG_ID, HEAT_EDITIONS, type HeatEdition } from "@/constants/heat";
import { slugify } from "./text";

/** Heat by its BGG id, or by name for plays typed without one. */
export function isHeatGame(game: { game: string; bggId?: number }): boolean {
	return game.bggId === HEAT_BGG_ID || /^heat(-|$)/.test(slugify(game.game));
}

/** An edition id from user input, or nothing when it is not one of ours. */
export function parseEdition(value: unknown): HeatEdition | undefined {
	return HEAT_EDITIONS.find((edition) => edition.id === value)?.id;
}

export function editionLabel(edition: HeatEdition): string {
	return HEAT_EDITIONS.find((item) => item.id === edition)?.label ?? edition;
}
