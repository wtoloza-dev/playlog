/**
 * Use case: create a new play.
 * A game picked from BGG also joins the collection, so it gets a cover.
 */

import { addMyGame } from "@/features/my-games/repository";
import { createPlay } from "@/features/plays/shared/repository";
import { validatePlay } from "../domain/validate";

export async function createPlayUseCase(
	input: Parameters<typeof validatePlay>[0],
): Promise<string> {
	const play = validatePlay(input);
	const playId = await createPlay(play);

	if (play.bggId) {
		try {
			await addMyGame(play.bggId);
		} catch (error) {
			// The play is saved; a missing cover must not turn that into a failure.
			console.error("Could not add the game to the collection:", error);
		}
	}

	return playId;
}
