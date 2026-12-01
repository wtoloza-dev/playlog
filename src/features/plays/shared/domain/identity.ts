/**
 * One game can appear under several spellings in the sheet
 * ("Survive the island" / "Survive The Island"). The BGG id is what identifies it.
 */

import { slugify } from "@/shared/domain/text";
import type { Play } from "./types";

export function gameKey(play: Pick<Play, "game" | "bggId">): string {
	return play.bggId ? `bgg:${play.bggId}` : `name:${slugify(play.game)}`;
}

/**
 * Give every play of the same game one name: the collection's name when it has
 * one, otherwise the spelling of the most recently recorded play.
 * Expects plays ordered newest first.
 */
export function unifyGameNames(
	plays: Play[],
	collectionNames: Map<number, string>,
): Play[] {
	const names = new Map<string, string>();
	for (const play of plays) {
		const key = gameKey(play);
		if (names.has(key)) continue;
		const owned = play.bggId ? collectionNames.get(play.bggId) : undefined;
		names.set(key, owned ?? play.game);
	}
	return plays.map((play) => ({
		...play,
		game: names.get(gameKey(play)) ?? play.game,
	}));
}
