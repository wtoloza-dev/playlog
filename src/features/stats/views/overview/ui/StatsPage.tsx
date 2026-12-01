"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_STATS } from "@/constants";
import { playerColor } from "@/shared/domain/players";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";
import { EmptyState, ErrorState, Loading } from "@/shared/ui/states";
import type { Stats } from "../domain/types";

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
				<h1 className="text-3xl font-extrabold">Marcador</h1>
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
					<section>
						<h2 className="mb-2 text-lg font-bold">Jugadores</h2>
						<ul className="panel divide-y divide-line">
							{data.players.map((player) => (
								<li key={player.name}>
									<Link
										href={`/plays/stats/players/${encodeURIComponent(player.name)}`}
										className="flex items-center gap-3 p-3"
									>
										<Meeple
											color={playerColor(player.name)}
											className="size-9"
										/>
										<span className="min-w-0 flex-1">
											<span className="block truncate font-display text-lg font-bold">
												{player.name}
											</span>
											<span className="block text-sm text-muted">
												{player.wins} victorias en {player.totalPlays} partidas
											</span>
											<span
												aria-hidden="true"
												className="mt-1 block h-1.5 rounded-full bg-line"
											>
												<span
													className="block h-full rounded-full"
													style={{
														width: `${player.winRate * 100}%`,
														background: playerColor(player.name),
													}}
												/>
											</span>
										</span>
										<span className="w-14 text-right font-display text-xl font-bold tabular-nums">
											{Math.round(player.winRate * 100)}%
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>

					<section>
						<h2 className="mb-2 text-lg font-bold">Juegos más jugados</h2>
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
											<span className="block font-display text-xl font-bold text-ink tabular-nums">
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
