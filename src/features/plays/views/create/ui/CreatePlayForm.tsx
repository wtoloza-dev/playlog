"use client";

import type { CollectionItem } from "@/features/my-games/domain/types";
import type { PlayerEntry, SelectedGame } from "../domain/types";
import { GamePicker } from "./GamePicker";
import { PlayerRanking } from "./PlayerRanking";

export interface CreatePlayFormProps {
	games: CollectionItem[];
	knownPlayers: string[];
	game: SelectedGame | null;
	date: string;
	players: PlayerEntry[];
	isSubmitting: boolean;
	error: string | null;
	onGameChange: (game: SelectedGame | null) => void;
	onDateChange: (date: string) => void;
	onPlayersChange: (players: PlayerEntry[]) => void;
	onSubmit: (event: React.FormEvent) => void;
}

export function CreatePlayForm({
	games,
	knownPlayers,
	game,
	date,
	players,
	isSubmitting,
	error,
	onGameChange,
	onDateChange,
	onPlayersChange,
	onSubmit,
}: CreatePlayFormProps) {
	const missing = !game
		? "Elige el juego."
		: players.length < 2
			? "Agrega al menos 2 jugadores."
			: !date
				? "Elige la fecha."
				: null;

	return (
		<form onSubmit={onSubmit} className="flex flex-col gap-7">
			<h1 className="text-3xl font-semibold">Anotar partida</h1>

			<section className="flex flex-col gap-3">
				<h2 className="text-lg font-semibold">¿A qué jugaron?</h2>
				<GamePicker games={games} selected={game} onSelect={onGameChange} />
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-lg font-semibold">¿Quién ganó?</h2>
				<PlayerRanking
					known={knownPlayers}
					players={players}
					onChange={onPlayersChange}
				/>
			</section>

			<label className="flex flex-col gap-2">
				<span className="font-display text-lg font-semibold">¿Cuándo fue?</span>
				<input
					type="date"
					value={date}
					onChange={(e) => onDateChange(e.target.value)}
					className="field"
				/>
			</label>

			<div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] flex flex-col gap-2 bg-ground py-3 sm:static sm:py-0">
				{error && (
					<p role="alert" className="text-danger">
						{error}
					</p>
				)}
				{missing && <p className="text-sm text-muted">{missing}</p>}
				<button
					type="submit"
					disabled={missing !== null || isSubmitting}
					className="btn btn-primary text-base"
				>
					{isSubmitting ? "Guardando…" : "Guardar partida"}
				</button>
			</div>
		</form>
	);
}
