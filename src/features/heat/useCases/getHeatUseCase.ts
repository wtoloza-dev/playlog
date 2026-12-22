/**
 * Use case: the Heat tournament, built from every recorded play.
 */

import { getPlaysUseCase } from "@/features/plays";
import { computeTournament } from "../domain/computeTournament";
import type { HeatTournament } from "../domain/types";

export async function getHeatUseCase(): Promise<HeatTournament> {
	return computeTournament(await getPlaysUseCase());
}
