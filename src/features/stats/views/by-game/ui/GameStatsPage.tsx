"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_STATS } from "@/constants";
import { PlayCard } from "@/features/plays/views/list/ui/PlayCard";
import { rankByAverage } from "@/features/stats/shared/domain/summarize";
import { formatShortDate } from "@/shared/domain/date";
import { playerColor } from "@/shared/domain/players";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";
import { formatAverage } from "@/shared/ui/Places";
import { ErrorState, Loading } from "@/shared/ui/states";
import type { GameStats } from "../domain/types";

export function GameStatsPage({ slug }: { slug: string }) {
	const { data, error, mutate } = useSWR<GameStats>(
		`${API_STATS}/games/${encodeURIComponent(slug)}`,
	);

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	return (
		<div className="flex flex-col gap-6">
			<Link href="/plays/stats" className="self-start text-sm underline">
				Volver al marcador
			</Link>

			<header className="flex items-center gap-4">
				<Cover
					src={data.thumbnailUrl}
					name={data.game}
					sizes="112px"
					className="size-28"
				/>
				<div className="min-w-0">
					<h1 className="text-2xl font-semibold">{data.game}</h1>
					<p className="text-muted">
						{data.history.length}{" "}
						{data.history.length === 1 ? "partida" : "partidas"}
					</p>
					{data.topScore && (
						<p className="text-sm">
							Puntaje más alto: <strong>{data.topScore.score}</strong> de{" "}
							{data.topScore.name}, {formatShortDate(data.topScore.date)}
						</p>
					)}
				</div>
			</header>

			<section>
				<h2 className="mb-2 text-lg font-semibold">Promedios en este juego</h2>
				<ul className="panel divide-y divide-line">
					{rankByAverage(data.players).map((player) => (
						<li key={player.name} className="flex items-center gap-3 p-3">
							<Meeple color={playerColor(player.name)} className="size-7" />
							<span className="min-w-0 flex-1">
								<span className="block font-semibold">{player.name}</span>
								<span className="block text-sm text-muted">
									ganó {player.wins} de {player.totalPlays}
								</span>
							</span>
							<span className="text-right text-sm text-muted">
								<span className="block font-semibold text-ink">
									puesto {formatAverage(player.averagePosition)}
								</span>
								{player.averageScore !== undefined &&
									`${player.averageScore.toLocaleString("es")} puntos, máx. ${player.bestScore}`}
							</span>
						</li>
					))}
				</ul>
			</section>

			<section>
				<h2 className="mb-2 text-lg font-semibold">Historial</h2>
				<ul className="panel divide-y divide-line">
					{data.history.map((play) => (
						<li key={play.id}>
							<PlayCard play={play} title={formatShortDate(play.date)} />
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
