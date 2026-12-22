import { HEAT_SETS } from "@/constants";
import { playerColor } from "@/shared/domain/players";
import { Meeple } from "@/shared/ui/Meeple";
import type { HeatCircuitRecord } from "../domain/types";

/** The calendar: every circuit we own and who won the last race on it. */
export function CircuitGrid({
	circuits,
	raced,
}: {
	circuits: HeatCircuitRecord[];
	raced: number;
}) {
	return (
		<section>
			<div className="mb-2 flex items-baseline justify-between gap-3">
				<h2 className="text-2xl font-semibold">Pistas</h2>
				<p className="text-sm text-muted tabular-nums">
					{raced} de {circuits.length} corridas
				</p>
			</div>
			<ul className="grid grid-cols-2 gap-2">
				{circuits.map((circuit) => (
					<li key={circuit.id} className="panel flex flex-col gap-1 p-3">
						<span className="text-xs text-muted">
							{HEAT_SETS.find((set) => set.id === circuit.set)?.label}
						</span>
						<span className="font-display text-2xl leading-tight font-semibold">
							{circuit.label}
						</span>
						<span className="mt-1 flex items-center gap-1.5 text-sm text-muted">
							{circuit.lastWinner ? (
								<>
									<Meeple
										color={playerColor(circuit.lastWinner)}
										className="size-4"
									/>
									<span className="min-w-0 truncate">
										ganó {circuit.lastWinner}
									</span>
									<span className="ml-auto tabular-nums">×{circuit.races}</span>
								</>
							) : (
								"Sin correr"
							)}
						</span>
					</li>
				))}
			</ul>
		</section>
	);
}
