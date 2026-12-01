/**
 * Use case: the collection sorted by name, with play counts.
 */

import { getPlaysUseCase } from "@/features/plays";
import type { CollectionItem } from "../domain/types";
import { getAllMyGames } from "../repository";

export async function getCollectionUseCase(): Promise<CollectionItem[]> {
	const [games, plays] = await Promise.all([
		getAllMyGames(),
		getPlaysUseCase(),
	]);
	const counts = new Map<number, number>();
	for (const play of plays) {
		if (play.bggId) counts.set(play.bggId, (counts.get(play.bggId) ?? 0) + 1);
	}
	return games
		.map((game) => ({ ...game, plays: counts.get(game.bggId) ?? 0 }))
		.sort((a, b) => a.name.localeCompare(b.name, "es"));
}
