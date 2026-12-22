/**
 * Use case: get all plays, newest game night first.
 * Adds the cover from the collection and gives each game a single name.
 */

import { getAllMyGames } from "@/features/my-games/repository";
import { unifyGameNames } from "@/features/plays/shared/domain/identity";
import type { Play } from "@/features/plays/shared/domain/types";
import { getPlays } from "@/features/plays/shared/repository";

export async function getPlaysUseCase(): Promise<Play[]> {
	const [playsData, collection] = await Promise.all([
		getPlays(),
		getAllMyGames(),
	]);
	const owned = new Map(collection.map((game) => [game.bggId, game]));

	const plays = playsData.map((data) => {
		const game = data.bggId ? owned.get(data.bggId) : undefined;
		return {
			id: data.playId,
			date: data.date,
			game: data.game,
			bggId: data.bggId,
			gameThumbnailUrl: game?.imageUrl ?? game?.thumbnailUrl,
			edition: data.edition,
			circuit: data.circuit,
			players: data.players.map((p) => ({
				position: p.position,
				name: p.playerName,
				score: p.score,
			})),
		};
	});

	return unifyGameNames(
		plays,
		new Map(collection.map((game) => [game.bggId, game.name])),
	);
}
