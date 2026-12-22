import Link from "next/link";
import type { PlayerStats } from "@/features/stats/shared/domain/types";
import { playerColor } from "@/shared/domain/players";
import { Meeple } from "@/shared/ui/Meeple";
import { formatAverage } from "@/shared/ui/Places";

interface Row {
	label: string;
	value: (p: PlayerStats) => number;
	format?: (value: number) => string;
	/** Which end of the row gets highlighted; none for neutral counts. */
	best?: "high" | "low";
}

const percent = (value: number) => `${Math.round(value * 100)}%`;

const ROWS: Row[] = [
	{ label: "Partidas", value: (p) => p.totalPlays },
	{ label: "Victorias", value: (p) => p.wins, best: "high" },
	{
		label: "% ganadas",
		value: (p) => p.winRate,
		format: percent,
		best: "high",
	},
	{
		label: "Puesto promedio",
		value: (p) => p.averagePosition,
		format: formatAverage,
		best: "low",
	},
	{ label: "Veces 2º", value: (p) => p.places[1] },
	{ label: "Veces 3º", value: (p) => p.places[2] },
	{
		label: "1º o 2º",
		value: (p) => p.topTwo / p.totalPlays,
		format: percent,
		best: "high",
	},
	{
		label: "De último",
		value: (p) => p.lasts / p.totalPlays,
		format: percent,
		best: "low",
	},
	{ label: "Sin ganar hace", value: (p) => p.drought, best: "low" },
];

/** A score sheet: one column per player, every number at a glance. */
export function StatsTable({ players }: { players: PlayerStats[] }) {
	return (
		<section>
			<h2 className="mb-2 text-lg font-semibold">La planilla</h2>
			<div className="panel overflow-x-auto">
				<table className="w-full text-center text-sm">
					<thead>
						<tr className="border-b border-line">
							<td />
							{players.map((player) => (
								<th key={player.name} scope="col" className="px-1 py-2">
									<Link
										href={`/plays/stats/players/${encodeURIComponent(player.name)}`}
										className="flex min-w-14 flex-col items-center gap-1 rounded-lg"
									>
										<Meeple
											color={playerColor(player.name)}
											className="size-8"
										/>
										<span className="font-display font-semibold">
											{player.name}
										</span>
									</Link>
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y divide-line">
						{ROWS.map((row) => {
							const values = players.map(row.value);
							const target =
								row.best === "high"
									? Math.max(...values)
									: row.best === "low"
										? Math.min(...values)
										: null;
							return (
								<tr key={row.label}>
									<th
										scope="row"
										className="py-2.5 pr-1 pl-3 text-left font-medium text-muted"
									>
										{row.label}
									</th>
									{players.map((player, index) => (
										<td key={player.name} className="px-1 tabular-nums">
											<span
												className={`inline-block rounded-md px-1.5 py-0.5 ${
													values[index] === target
														? "bg-gold font-semibold text-neutral-900"
														: ""
												}`}
											>
												{row.format?.(values[index]) ?? values[index]}
											</span>
										</td>
									))}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			<p className="mt-2 text-sm text-muted">
				En dorado, quien va mejor en cada fila.
			</p>
		</section>
	);
}
