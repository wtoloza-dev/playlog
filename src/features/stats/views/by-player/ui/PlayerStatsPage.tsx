"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_STATS } from "@/constants";
import { playerColor } from "@/shared/domain/players";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";
import { formatAverage, PlacesChart, RecentForm } from "@/shared/ui/Places";
import { ErrorState, Loading } from "@/shared/ui/states";
import type { PlayerDetailStats } from "../domain/types";

export function PlayerStatsPage({ playerName }: { playerName: string }) {
	const { data, error, mutate } = useSWR<PlayerDetailStats>(
		`${API_STATS}/players/${encodeURIComponent(playerName)}`,
	);

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	const share = (count: number) =>
		`${Math.round((count / data.totalPlays) * 100)}%`;
	const facts = [
		["Partidas", data.totalPlays],
		["Puesto promedio", formatAverage(data.averagePosition)],
		["Victorias", `${data.wins} (${share(data.wins)})`],
		["Queda 1º o 2º", share(data.topTwo)],
		["Queda de último", share(data.lasts)],
	];

	return (
		<div className="flex flex-col gap-6">
			<Link href="/plays/stats" className="self-start text-sm underline">
				Volver al marcador
			</Link>

			<header className="flex items-center gap-4">
				<Meeple color={playerColor(data.name)} className="size-20" />
				<h1 className="text-4xl font-semibold">{data.name}</h1>
			</header>

			<section className="panel flex flex-col gap-3 p-4">
				<h2 className="text-lg font-semibold">Dónde suele quedar</h2>
				<PlacesChart places={data.places} />
				<RecentForm recent={data.recent} />
			</section>

			<dl className="panel divide-y divide-line">
				{facts.map(([label, value]) => (
					<div key={label} className="flex justify-between px-4 py-2.5">
						<dt className="text-muted">{label}</dt>
						<dd className="font-display font-semibold tabular-nums">{value}</dd>
					</div>
				))}
			</dl>

			<section>
				<h2 className="mb-2 text-lg font-semibold">
					Sus juegos, del mejor al peor
				</h2>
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
									sizes="48px"
									className="size-12"
								/>
								<span className="min-w-0 flex-1 truncate font-semibold">
									{game.game}
								</span>
								<span className="text-right text-sm text-muted">
									<span className="block font-semibold text-ink">
										promedio {formatAverage(game.averagePosition)}
									</span>
									ganó {game.wins} de {game.plays}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
