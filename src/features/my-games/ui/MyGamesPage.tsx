"use client";

import Link from "next/link";

import { useState } from "react";
import useSWR from "swr";
import { API_MY_GAMES } from "@/constants";
import { BggResults } from "@/features/bgg/BggResults";
import { useBggSearch } from "@/features/bgg/useBggSearch";
import { fetchJson } from "@/shared/domain/fetcher";
import { slugify } from "@/shared/domain/text";
import { Cover } from "@/shared/ui/Cover";
import { EmptyState, ErrorState, Loading } from "@/shared/ui/states";
import type { CollectionItem } from "../domain/types";

export function MyGamesPage() {
	const { data, error, mutate } = useSWR<CollectionItem[]>(API_MY_GAMES);
	const [adding, setAdding] = useState(false);
	const [query, setQuery] = useState("");
	const [busy, setBusy] = useState(false);
	const [message, setMessage] = useState<{ text: string; failed?: boolean }>();
	const search = useBggSearch(adding ? query : "");

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	const owned = new Set(data.map((game) => game.bggId));

	/** Run one write, then report it in the same words as its button. */
	const run = async (work: () => Promise<unknown>, done: string) => {
		setBusy(true);
		setMessage(undefined);
		try {
			await work();
			await mutate();
			setMessage({ text: done });
		} catch (err) {
			setMessage({ text: (err as Error).message, failed: true });
		} finally {
			setBusy(false);
		}
	};

	const add = (bggId: number, name: string) =>
		run(async () => {
			await fetchJson(API_MY_GAMES, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ bggId }),
			});
			setQuery("");
			setAdding(false);
		}, `Agregado: ${name}`);

	const refresh = () =>
		run(
			() => fetchJson(`${API_MY_GAMES}/sync`, { method: "POST" }),
			"Portadas actualizadas",
		);

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-baseline justify-between gap-3">
				<h1 className="text-3xl font-extrabold">Juegos</h1>
				<p className="text-muted">{data.length} en la colección</p>
			</div>

			<div className="flex gap-2">
				<button
					type="button"
					onClick={() => setAdding((value) => !value)}
					aria-expanded={adding}
					className="btn btn-primary flex-1"
				>
					{adding ? "Cerrar búsqueda" : "Agregar juego"}
				</button>
				<button
					type="button"
					onClick={refresh}
					disabled={busy}
					className="btn btn-quiet"
				>
					Actualizar portadas
				</button>
			</div>

			<p
				role="status"
				className={`empty:hidden ${message?.failed ? "text-danger" : "text-muted"}`}
			>
				{busy ? "Un momento…" : message?.text}
			</p>

			{adding && (
				<div className="flex flex-col gap-3">
					<input
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						aria-label="Buscar en BoardGameGeek"
						placeholder="Nombre del juego"
						className="field"
						// biome-ignore lint/a11y/noAutofocus: the person just asked to search
						autoFocus
					/>
					<BggResults
						search={search}
						isDisabled={(game) => busy || owned.has(game.id)}
						action={(game) => (owned.has(game.id) ? "Ya está" : "Agregar")}
						onPick={(game) => add(game.id, game.name)}
					/>
				</div>
			)}

			{data.length === 0 ? (
				<EmptyState title="La colección está vacía">
					<p className="text-muted">Agrega el primer juego para empezar.</p>
				</EmptyState>
			) : (
				<ul className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4">
					{data.map((game) => {
						const art = (
							<>
								<Cover
									src={game.imageUrl ?? game.thumbnailUrl}
									name={game.name}
									sizes="(min-width: 640px) 150px, 30vw"
									className="w-full"
								/>
								<span className="mt-1.5 line-clamp-2 text-sm font-semibold leading-tight">
									{game.name}
								</span>
								<span className="text-xs text-muted">
									{game.plays === 0
										? "Sin estrenar"
										: `${game.plays} ${game.plays === 1 ? "partida" : "partidas"}`}
								</span>
							</>
						);
						return (
							<li key={game.bggId}>
								{game.plays > 0 ? (
									<Link
										href={`/plays/stats/games/${slugify(game.name)}`}
										className="flex flex-col rounded-md"
									>
										{art}
									</Link>
								) : (
									<div className="flex flex-col">{art}</div>
								)}
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
}
