import Link from "next/link";
import { formatShortDate } from "@/shared/domain/date";
import { circuitLabel, setLabel } from "@/shared/domain/heat";
import { playerColor } from "@/shared/domain/players";
import { Meeple } from "@/shared/ui/Meeple";
import type { HeatRace } from "../domain/types";

/** Every race, newest first: where, when, and how everyone finished. */
export function RaceList({ races }: { races: HeatRace[] }) {
	return (
		<section>
			<h2 className="mb-2 text-2xl font-semibold">Carreras</h2>
			<ul className="flex flex-col gap-2">
				{races.map((race) => (
					<li key={race.id}>
						<Link
							href={`/plays/${race.id}`}
							className="panel flex flex-col gap-2 p-3"
						>
							<span className="flex items-baseline justify-between gap-3">
								<span className="font-display text-2xl font-semibold">
									{circuitLabel(race.circuit)}
								</span>
								<span className="text-sm text-muted">
									{formatShortDate(race.date)}
								</span>
							</span>
							<span className="text-sm text-muted">
								{setLabel(race.circuit)}
							</span>
							<ol className="flex flex-wrap gap-1.5">
								{race.results.map((result) => (
									<li
										key={result.name}
										className="flex items-center gap-1.5 rounded-lg bg-ground px-2 py-1 text-sm"
									>
										<span className="font-display text-base tabular-nums">
											{result.position}
										</span>
										<Meeple
											color={playerColor(result.name)}
											className="size-4"
										/>
										{result.name}
										<span className="text-muted tabular-nums">
											+{result.points}
										</span>
									</li>
								))}
							</ol>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
