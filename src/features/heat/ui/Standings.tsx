import Link from "next/link";
import { playerColor } from "@/shared/domain/players";
import { Meeple } from "@/shared/ui/Meeple";
import { formatAverage } from "@/shared/ui/Places";
import type { HeatStanding } from "../domain/types";

/** A timing tower: position, driver, gap to the leader, points. */
export function Standings({ standings }: { standings: HeatStanding[] }) {
	const lead = standings[0]?.points ?? 0;

	return (
		<section>
			<h2 className="mb-2 text-2xl font-semibold">Clasificación</h2>
			<ol className="panel divide-y divide-line overflow-hidden">
				{standings.map((row) => {
					const first = row.rank === 1;
					const gap = lead - row.points;
					return (
						<li key={row.name}>
							<Link
								href={`/plays/stats/players/${encodeURIComponent(row.name)}`}
								className={`relative flex items-center gap-3 pr-4 pl-6 ${first ? "py-4" : "py-3"}`}
							>
								<span
									aria-hidden="true"
									className={`absolute inset-y-0 left-0 w-2.5 ${first ? "kerb" : ""}`}
									style={
										first ? undefined : { background: playerColor(row.name) }
									}
								/>
								<span
									className={`flex size-10 shrink-0 items-center justify-center rounded-full border-2 font-display text-xl tabular-nums ${
										first
											? "border-gold bg-gold text-neutral-900"
											: "border-line"
									}`}
								>
									{row.rank}
								</span>
								<Meeple
									color={playerColor(row.name)}
									outline={first}
									className={first ? "size-10" : "size-7"}
								/>
								<span className="min-w-0 flex-1">
									<span
										className={`block truncate font-display font-semibold ${first ? "text-3xl" : "text-2xl"}`}
									>
										{row.name}
									</span>
									<span className="block text-sm text-muted">
										{row.races} {row.races === 1 ? "carrera" : "carreras"}
										{row.wins > 0 &&
											`, ${row.wins} ${row.wins === 1 ? "victoria" : "victorias"}`}
										, puesto {formatAverage(row.averagePosition)}
									</span>
								</span>
								<span className="text-right">
									<span className="block font-display text-4xl leading-none tabular-nums">
										{row.points}
									</span>
									<span className="mt-1 block text-sm text-muted tabular-nums">
										{first ? "líder" : `−${gap}`}
										{!first && (
											<span className="sr-only"> puntos del líder</span>
										)}
									</span>
								</span>
							</Link>
						</li>
					);
				})}
			</ol>
		</section>
	);
}
