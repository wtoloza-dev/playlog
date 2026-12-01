/**
 * Use case: get a single play by ID (for detail view). Returns null if not found.
 * Goes through the list so the cover and game name match every other screen.
 */

import type { Play } from "@/features/plays/shared/domain/types";
import { getPlaysUseCase } from "@/features/plays/views/list/useCases/getPlaysUseCase";

export async function getPlayUseCase(playId: string): Promise<Play | null> {
	const plays = await getPlaysUseCase();
	return plays.find((play) => play.id === playId) ?? null;
}
