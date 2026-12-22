"use client";

import { HEAT_EDITIONS } from "@/constants";
import type { HeatEdition } from "@/constants/heat";
import type { CollectionItem } from "@/features/my-games/domain/types";
import { isHeatGame } from "@/shared/domain/heat";
import type { PlayerEntry, SelectedGame } from "../domain/types";
import { GamePicker } from "./GamePicker";
import { PlayerRanking } from "./PlayerRanking";

export interface CreatePlayFormProps {
	games: CollectionItem[];
	knownPlayers: string[];
	game: SelectedGame | null;
	date: string;
	players: PlayerEntry[];
	edition: HeatEdition | null;
	circuit: string;
	onEditionChange: (edition: HeatEdition) => void;
	onCircuitChange: (circuit: string) => void;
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
	edition,
	circuit,
	onEditionChange,
	onCircuitChange,
	isSubmitting,
	error,
	onGameChange,
	onDateChange,
	onPlayersChange,
	onSubmit,
}: CreatePlayFormProps) {
	const heat = game
		? isHeatGame({ game: game.name, bggId: game.bggId })
		: false;
	const missing = !game
		? "Elige el juego."
		: heat && !edition
			? "Elige la versión de Heat."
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

			{heat && (
				<section className="flex flex-col gap-3">
					<h2 className="text-lg font-semibold">¿Qué versión de Heat?</h2>
					<fieldset className="min-w-0 grid grid-cols-3 gap-2">
						<legend className="sr-only">Versión</legend>
						{HEAT_EDITIONS.map((item) => (
							<button
								key={item.id}
								type="button"
								onClick={() => onEditionChange(item.id)}
								aria-pressed={edition === item.id}
								className={`btn px-2 ${edition === item.id ? "btn-primary" : "btn-quiet"}`}
							>
								{item.label}
							</button>
						))}
					</fieldset>
					<input
						type="text"
						value={circuit}
						maxLength={40}
						onChange={(e) => onCircuitChange(e.target.value)}
						onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
						aria-label="Circuito"
						placeholder="Circuito (opcional)"
						className="field"
					/>
				</section>
			)}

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
