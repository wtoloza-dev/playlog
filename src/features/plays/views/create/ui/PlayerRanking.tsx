"use client";

import { useState } from "react";
import { playerColor } from "@/shared/domain/players";
import { Icon } from "@/shared/ui/Icon";
import { Meeple } from "@/shared/ui/Meeple";
import { canSortByScore, move, sortByScore } from "../domain/ranking";
import type { PlayerEntry } from "../domain/types";
import { MAX_PLAYERS } from "../domain/validate";

/** Tap players in finishing order; scores are optional. */
export function PlayerRanking({
	known,
	players,
	onChange,
}: {
	known: string[];
	players: PlayerEntry[];
	onChange: (players: PlayerEntry[]) => void;
}) {
	const [guest, setGuest] = useState("");
	const taken = new Set(players.map((p) => p.name.toLowerCase()));
	const available = known.filter((name) => !taken.has(name.toLowerCase()));
	const full = players.length >= MAX_PLAYERS;

	const add = (name: string) => {
		const clean = name.trim();
		if (!clean || full || taken.has(clean.toLowerCase())) return;
		onChange([...players, { name: clean, score: "" }]);
	};
	const addGuest = () => {
		add(guest);
		setGuest("");
	};

	return (
		<div className="flex flex-col gap-3">
			<p className="text-sm text-muted">
				Toca a cada jugador en el orden en que quedaron: primero quien ganó.
			</p>

			{players.length > 0 && (
				<ol className="panel divide-y divide-line">
					{players.map((player, index) => (
						<li key={player.name} className="flex items-center gap-2 p-2">
							<span className="w-5 text-center font-display font-semibold tabular-nums">
								{index + 1}
							</span>
							<Meeple color={playerColor(player.name)} className="size-6" />
							<span className="min-w-0 flex-1 truncate font-semibold">
								{player.name}
							</span>
							<input
								type="number"
								step="any"
								value={player.score}
								onChange={(e) =>
									onChange(
										players.map((p, i) =>
											i === index ? { ...p, score: e.target.value } : p,
										),
									)
								}
								aria-label={`Puntos de ${player.name}`}
								placeholder="Pts"
								className="field w-20 text-right tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
							/>
							<button
								type="button"
								onClick={() => onChange(move(players, index, -1))}
								disabled={index === 0}
								aria-label={`Subir a ${player.name}`}
								className="flex size-11 items-center justify-center rounded-lg text-muted disabled:opacity-30"
							>
								<Icon name="up" />
							</button>
							<button
								type="button"
								onClick={() => onChange(players.filter((_, i) => i !== index))}
								aria-label={`Quitar a ${player.name}`}
								className="flex size-11 items-center justify-center rounded-lg text-muted"
							>
								<Icon name="close" />
							</button>
						</li>
					))}
				</ol>
			)}

			{players.length > 1 && canSortByScore(players) && (
				<button
					type="button"
					onClick={() => onChange(sortByScore(players))}
					className="btn btn-quiet self-start"
				>
					Ordenar por puntos
				</button>
			)}

			{!full && (
				<div className="flex flex-wrap gap-2">
					{available.map((name) => (
						<button
							key={name}
							type="button"
							onClick={() => add(name)}
							className="btn btn-quiet"
						>
							<Meeple color={playerColor(name)} />
							{name}
						</button>
					))}
				</div>
			)}

			<div className="flex gap-2">
				<input
					type="text"
					value={guest}
					maxLength={40}
					onChange={(e) => setGuest(e.target.value)}
					onKeyDown={(e) => {
						if (e.key !== "Enter") return;
						e.preventDefault();
						addGuest();
					}}
					aria-label="Nombre de otra persona"
					placeholder="Otra persona"
					className="field"
				/>
				<button
					type="button"
					onClick={addGuest}
					disabled={!guest.trim() || full}
					className="btn btn-quiet"
				>
					Agregar
				</button>
			</div>
		</div>
	);
}
