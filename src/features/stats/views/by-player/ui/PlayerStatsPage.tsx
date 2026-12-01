"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_STATS } from "@/constants";
import { playerColor } from "@/shared/domain/players";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";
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

	const facts = [
		["Partidas", data.totalPlays],
		["Victorias", data.wins],
		["Gana", `${Math.round(data.winRate * 100)}%`],
		["Podios", data.podiums],
		["Puesto medio", data.averagePosition],
	];

	return (
		<div className="flex flex-col gap-6">
			<Link href="/plays/stats" className="self-start text-sm underline">
				Volver al marcador
			</Link>

			<header className="flex items-center gap-4">
				<Meeple color={playerColor(data.name)} className="size-20" />
				<h1 className="text-4xl font-extrabold">{data.name}</h1>
			</header>

			<dl className="panel divide-y divide-line">
				{facts.map(([label, value]) => (
					<div key={label} className="flex justify-between px-4 py-2.5">
						<dt className="text-muted">{label}</dt>
						<dd className="font-display font-bold tabular-nums">{value}</dd>
					</div>
				))}
			</dl>

			<section>
				<h2 className="mb-2 text-lg font-bold">Sus juegos</h2>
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
								<span className="text-sm text-muted">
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
