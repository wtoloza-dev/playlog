"use client";

import { useState } from "react";
import { BggResults } from "@/features/bgg/BggResults";
import { useBggSearch } from "@/features/bgg/useBggSearch";
import type { CollectionItem } from "@/features/my-games/domain/types";
import { slugify } from "@/shared/domain/text";
import { Cover } from "@/shared/ui/Cover";
import type { SelectedGame } from "../domain/types";

const FIRST_SHOWN = 8;

/** Tap a box from the collection, or search BGG for a new one. */
export function GamePicker({
	games,
	selected,
	onSelect,
}: {
	/** Collection, most played first. */
	games: CollectionItem[];
	selected: SelectedGame | null;
	onSelect: (game: SelectedGame | null) => void;
}) {
	const [query, setQuery] = useState("");
	const [showAll, setShowAll] = useState(false);
	const wanted = slugify(query);
	const matches = games.filter((g) => slugify(g.name).includes(wanted));
	const shown = wanted || showAll ? matches : matches.slice(0, FIRST_SHOWN);
	const search = useBggSearch(selected ? "" : query);

	if (selected) {
		return (
			<div className="panel flex items-center gap-3 p-3">
				<Cover
					src={selected.imageUrl}
					name={selected.name}
					sizes="64px"
					className="size-16"
				/>
				<p className="min-w-0 flex-1 font-display text-lg font-semibold">
					{selected.name}
				</p>
				<button
					type="button"
					onClick={() => onSelect(null)}
					className="btn btn-quiet"
				>
					Cambiar
				</button>
			</div>
		);
	}

	const pick = (game: SelectedGame) => {
		setQuery("");
		onSelect(game);
	};

	return (
		<div className="flex flex-col gap-3">
			<input
				type="search"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				// Enter must not submit the whole play while searching.
				onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
				aria-label="Buscar juego"
				placeholder="Buscar juego"
				className="field"
			/>
			{shown.length > 0 && (
				<ul className="grid grid-cols-4 gap-3">
					{shown.map((game) => (
						<li key={game.bggId}>
							<button
								type="button"
								onClick={() =>
									pick({
										name: game.name,
										bggId: game.bggId,
										imageUrl: game.imageUrl ?? game.thumbnailUrl,
									})
								}
								className="flex w-full flex-col gap-1 text-left"
							>
								<Cover
									src={game.imageUrl ?? game.thumbnailUrl}
									name={game.name}
									sizes="(min-width: 640px) 150px, 22vw"
									className="w-full"
								/>
								<span className="line-clamp-2 text-xs leading-tight">
									{game.name}
								</span>
							</button>
						</li>
					))}
				</ul>
			)}
			{!wanted && !showAll && matches.length > FIRST_SHOWN && (
				<button
					type="button"
					onClick={() => setShowAll(true)}
					className="btn btn-quiet"
				>
					Ver los {matches.length} juegos
				</button>
			)}
			{wanted && (
				<>
					<BggResults
						search={search}
						action={() => "Elegir"}
						onPick={(game) =>
							pick({
								name: game.name,
								bggId: game.id,
								imageUrl: game.imageUrl ?? game.thumbnailUrl,
							})
						}
					/>
					<button
						type="button"
						onClick={() => pick({ name: query.trim() })}
						className="btn btn-quiet"
					>
						Usar “{query.trim()}” sin portada
					</button>
				</>
			)}
		</div>
	);
}
