"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_HEAT } from "@/constants";
import { Icon } from "@/shared/ui/Icon";
import { ErrorState, Loading } from "@/shared/ui/states";
import type { HeatTournament } from "../domain/types";
import { CircuitGrid } from "./CircuitGrid";
import { PointsScale } from "./PointsScale";
import { RaceList } from "./RaceList";
import { Standings } from "./Standings";

const NEW_RACE = "/plays/new?heat=1";

export function HeatPage() {
	const { data, error, mutate } = useSWR<HeatTournament>(API_HEAT);

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	const raced = data.circuits.filter((circuit) => circuit.races > 0).length;

	return (
		<div className="flex flex-col gap-6 pb-20 sm:pb-0">
			<header className="panel overflow-hidden">
				<div className="kerb h-3" aria-hidden="true" />
				<div className="flex items-end justify-between gap-4 p-4">
					<div>
						<p className="text-sm text-muted">Campeonato de amigos</p>
						<h1 className="text-6xl leading-none font-semibold">Heat</h1>
					</div>
					<p className="text-right">
						<span className="block font-display text-5xl leading-none tabular-nums">
							{data.races.length}
						</span>
						<span className="text-sm text-muted">
							{data.races.length === 1 ? "carrera" : "carreras"}
						</span>
					</p>
				</div>
				<div className="border-t border-line p-3">
					<Link href="/heat/guia" className="btn btn-quiet w-full">
						<Icon name="book" />
						Cómo se juega y qué hace cada carta
					</Link>
				</div>
			</header>

			{data.standings.length === 0 ? (
				<section className="panel flex flex-col gap-1 p-5">
					<h2 className="font-display text-2xl font-semibold">
						Parrilla de salida vacía
					</h2>
					<p className="text-muted">
						Anota la primera carrera y arranca el campeonato. Las ocho pistas
						están esperando.
					</p>
				</section>
			) : (
				<>
					<Standings standings={data.standings} />
					<PointsScale />
				</>
			)}

			{data.races.length > 0 && <RaceList races={data.races} />}

			<CircuitGrid circuits={data.circuits} raced={raced} />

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
