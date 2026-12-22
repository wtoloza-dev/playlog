/**
 * Validates and cleans a new play before it reaches the sheet.
 */

import type { CreatePlayInput } from "@/features/plays/shared/domain/types";
import { isHeatGame, parseCircuit } from "@/shared/domain/heat";

export const MAX_PLAYERS = 12;

export class ValidationError extends Error {}

/** The sheet parses typed input, so text must never start a formula. */
function cleanText(value: unknown, max: number): string {
	if (typeof value !== "string") return "";
	return value
		.trim()
		.replace(/^[=+\-@\s]+/, "")
		.slice(0, max);
}

export function validatePlay(input: {
	date?: unknown;
	game?: unknown;
	bggId?: unknown;
	circuit?: unknown;
	players?: unknown;
	createdBy: string;
}): CreatePlayInput {
	const game = cleanText(input.game, 120);
	if (!game) throw new ValidationError("Elige un juego.");

	const date = typeof input.date === "string" ? input.date : "";
	const parsed = new Date(`${date}T00:00:00Z`);
	if (
		!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
		Number.isNaN(parsed.getTime()) ||
		parsed.toISOString().slice(0, 10) !== date
	) {
		throw new ValidationError("La fecha no es válida.");
	}

	const rows = Array.isArray(input.players) ? input.players : [];
	const players = rows
		.map((row) => {
			const score = row?.score;
			return {
				name: cleanText(row?.name, 40),
				score:
					typeof score === "number" && Number.isFinite(score)
						? score
						: undefined,
			};
		})
		.filter((player) => player.name !== "");

	if (players.length < 2) {
		throw new ValidationError("Agrega al menos 2 jugadores.");
	}
	if (players.length > MAX_PLAYERS) {
		throw new ValidationError(`Máximo ${MAX_PLAYERS} jugadores.`);
	}
	if (new Set(players.map((p) => p.name.toLowerCase())).size < players.length) {
		throw new ValidationError("Hay un jugador repetido.");
	}

	const bggId = Number(input.bggId);
	const validBggId = Number.isInteger(bggId) && bggId > 0 ? bggId : undefined;

	// A Heat play needs its circuit to count in the championship.
	let circuit: CreatePlayInput["circuit"];
	if (isHeatGame({ game, bggId: validBggId })) {
		circuit = parseCircuit(input.circuit);
		if (!circuit) throw new ValidationError("Elige la pista de Heat.");
	}

	return {
		date,
		game,
		bggId: validBggId,
		createdBy: input.createdBy,
		circuit,
		players,
	};
}
