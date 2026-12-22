"use client";

import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { API_HEAT, HEAT_EDITIONS } from "@/constants";
import { formatShortDate } from "@/shared/domain/date";
import { editionLabel } from "@/shared/domain/heat";
import { playerColor } from "@/shared/domain/players";
import { Icon } from "@/shared/ui/Icon";
import { Meeple } from "@/shared/ui/Meeple";
import { formatAverage } from "@/shared/ui/Places";
import { EmptyState, ErrorState, Loading } from "@/shared/ui/states";
import { POINTS_BY_PLACE } from "../domain/computeTournament";
import type { HeatFilter, HeatTournament } from "../domain/types";

const FILTERS: { id: HeatFilter; label: string }[] = [
	{ id: "all", label: "Global" },
	...HEAT_EDITIONS.map(({ id, label }) => ({ id, label })),
];

const NEW_RACE = "/plays/new?heat=1";

export function HeatPage() {
	const { data, error, mutate } = useSWR<HeatTournament>(API_HEAT);
	const [filter, setFilter] = useState<HeatFilter>("all");

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	const label = FILTERS.find((item) => item.id === filter)?.label ?? "";
	const standings = data.standings[filter];
	const races = data.races.filter(
		(race) => filter === "all" || race.edition === filter,
	);

	return (
		<div className="flex flex-col gap-6 pb-16 sm:pb-0">
			<div>
				<h1 className="text-3xl font-semibold">Heat</h1>
				<p className="text-muted">
					{data.races.length} {data.races.length === 1 ? "carrera" : "carreras"}{" "}
					en el campeonato
				</p>
			</div>

			<fieldset className="min-w-0 grid grid-cols-2 gap-2 sm:grid-cols-4">
				<legend className="sr-only">Versión</legend>
				{FILTERS.map((item) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setFilter(item.id)}
						aria-pressed={filter === item.id}
						className={`btn ${filter === item.id ? "btn-primary" : "btn-quiet"}`}
					>
						{item.label}
					</button>
				))}
			</fieldset>

			{standings.length === 0 ? (
				<EmptyState
					title={
						filter === "all"
							? "Aún no hay carreras"
							: `Aún no hay carreras de ${label}`
					}
				>
					<p className="text-muted">
						Anota la primera y arranca el campeonato.
					</p>
				</EmptyState>
			) : (
				<section>
					<h2 className="mb-2 text-lg font-semibold">Clasificación</h2>
					<ol className="panel divide-y divide-line">
						{standings.map((row) => (
							<li key={row.name}>
								<Link
									href={`/plays/stats/players/${encodeURIComponent(row.name)}`}
									className="flex items-center gap-3 p-3"
								>
									<span
										className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-display font-semibold tabular-nums ${
											row.rank === 1 ? "bg-gold text-neutral-900" : "text-muted"
										}`}
									>
										{row.rank}
									</span>
									<Meeple
										color={playerColor(row.name)}
										className={row.rank === 1 ? "size-9" : "size-7"}
									/>
									<span className="min-w-0 flex-1">
										<span className="block truncate font-semibold">
											{row.name}
										</span>
										<span className="block text-sm text-muted">
											{row.races} {row.races === 1 ? "carrera" : "carreras"}
											{row.wins > 0 && `, ganó ${row.wins}`}, puesto{" "}
											{formatAverage(row.averagePosition)}
										</span>
									</span>
									<span className="text-right">
										<span className="block font-display text-2xl font-semibold tabular-nums">
											{row.points}
										</span>
										<span className="block text-xs text-muted">puntos</span>
									</span>
								</Link>
							</li>
						))}
					</ol>
					<p className="mt-2 text-sm text-muted">
						Puntos por puesto: {POINTS_BY_PLACE.slice(0, 6).join(", ")}…
					</p>
				</section>
			)}

			{races.length > 0 && (
				<section>
					<h2 className="mb-2 text-lg font-semibold">Carreras</h2>
					<ul className="panel divide-y divide-line">
						{races.map((race) => {
							const [winner, ...others] = race.results;
							return (
								<li key={race.id}>
									<Link
										href={`/plays/${race.id}`}
										className="flex flex-col gap-1 p-3"
									>
										<span className="text-sm text-muted">
											{formatShortDate(race.date)} ·{" "}
											{editionLabel(race.edition)}
											{race.circuit && ` · ${race.circuit}`}
										</span>
										{winner && (
											<span className="flex items-center gap-2">
												<Meeple
													color={playerColor(winner.name)}
													className="size-6"
												/>
												<span className="font-display text-lg font-semibold">
													{winner.name}
												</span>
												<span className="text-sm text-muted">ganó</span>
											</span>
										)}
										<span className="flex flex-wrap gap-x-3 text-sm text-muted">
											{others.map((player) => (
												<span
													key={player.name}
													className="flex items-center gap-1"
												>
													<Meeple
														color={playerColor(player.name)}
														className="size-3.5"
													/>
													{player.name}
													<span className="tabular-nums text-ink">
														+{player.points}
													</span>
												</span>
											))}
										</span>
									</Link>
								</li>
							);
						})}
					</ul>
				</section>
			)}

			<Link
				href={NEW_RACE}
				className="btn btn-primary fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-10 min-h-14 rounded-full px-6 text-base shadow-lg sm:static sm:min-h-11 sm:rounded-xl sm:shadow-none"
			>
				<Icon name="plus" />
				Anotar carrera
			</Link>
		</div>
	);
}
