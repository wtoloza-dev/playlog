"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_STATS } from "@/constants";
import { Cover } from "@/shared/ui/Cover";
import { EmptyState, ErrorState, Loading } from "@/shared/ui/states";
import type { Stats } from "../domain/types";
import { Awards } from "./Awards";
import { StatsTable } from "./StatsTable";

export function StatsPage() {
	const { data, error, mutate } = useSWR<Stats>(API_STATS);

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	return (
		<div className="flex flex-col gap-6">
			<div>
				<h1 className="text-3xl font-semibold">Marcador</h1>
				<p className="text-muted">
					{data.totalPlays} partidas en {data.nights} noches de juegos
				</p>
			</div>

			{data.totalPlays === 0 ? (
				<EmptyState title="Sin partidas todavía">
					<Link href="/plays/new" className="btn btn-primary">
						Anotar partida
					</Link>
				</EmptyState>
			) : (
				<>
					<StatsTable players={data.players} />

					<Awards awards={data.awards} />

					<section>
						<h2 className="mb-2 text-lg font-semibold">Juegos más jugados</h2>
						<ul className="panel divide-y divide-line">
							{data.games.map((game) => (
								<li key={game.slug}>
									<Link
										href={`/plays/stats/games/${game.slug}`}
										className="flex items-center gap-3 p-3"
									>
										<Cover
											src={game.thumbnailUrl}
											name={game.game}
											sizes="56px"
											className="size-14"
										/>
										<span className="min-w-0 flex-1">
											<span className="block truncate font-semibold">
												{game.game}
											</span>
											<span className="block text-sm text-muted">
												{game.leaders.length > 0 &&
													`${game.leaders.length > 1 ? "Empate" : "Manda"}: ${game.leaders.join(", ")}`}
											</span>
										</span>
										<span className="text-right text-sm text-muted">
											<span className="block font-display text-xl font-semibold text-ink tabular-nums">
												{game.plays}
											</span>
											{game.plays === 1 ? "partida" : "partidas"}
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				</>
			)}
		</div>
	);
}
