"use client";

import type { BggGame } from "@/lib/bgg";
import { Cover } from "@/shared/ui/Cover";
import type { useBggSearch } from "./useBggSearch";

/** Search results list with covers, status messages and BGG credit. */
export function BggResults({
	search,
	action,
	onPick,
	isDisabled = () => false,
}: {
	search: ReturnType<typeof useBggSearch>;
	action: (game: BggGame) => string;
	onPick: (game: BggGame) => void;
	isDisabled?: (game: BggGame) => boolean;
}) {
	return (
		<div className="flex flex-col gap-2">
			<p role="status" className="text-sm text-muted empty:hidden">
				{search.searching && "Buscando en BoardGameGeek…"}
				{search.empty && "BoardGameGeek no tiene un juego con ese nombre."}
			</p>
			{search.error && (
				<p role="alert" className="text-sm text-danger">
					{search.error}
				</p>
			)}
			{search.results.length > 0 && (
				<ul className="panel divide-y divide-line">
					{search.results.map((game) => (
						<li key={game.id}>
							<button
								type="button"
								onClick={() => onPick(game)}
								disabled={isDisabled(game)}
								className="flex w-full items-center gap-3 p-2 text-left disabled:opacity-60"
							>
								<Cover
									src={game.thumbnailUrl}
									name={game.name}
									sizes="48px"
									className="size-12"
								/>
								<span className="min-w-0 flex-1">
									<span className="block font-semibold">{game.name}</span>
									<span className="text-sm text-muted">{game.year}</span>
								</span>
								<span className="text-sm font-semibold text-action">
									{action(game)}
								</span>
							</button>
						</li>
					))}
				</ul>
			)}
			<a
				href="https://boardgamegeek.com"
				target="_blank"
				rel="noreferrer"
				className="self-start text-xs text-muted underline"
			>
				Powered by BGG
			</a>
		</div>
	);
}
