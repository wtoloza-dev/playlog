import { POINTS_BY_PLACE } from "../domain/computeTournament";

/** How a finishing place turns into championship points. */
export function PointsScale() {
	return (
		<section aria-label="Puntos por puesto">
			<ol className="grid grid-cols-6 gap-1.5 sm:grid-cols-10">
				{POINTS_BY_PLACE.map((points, index) => (
					<li
						key={points}
						className="flex flex-col items-center rounded-lg border border-line bg-card py-1.5"
					>
						<span className="text-xs text-muted">{index + 1}º</span>
						<span className="font-display text-xl leading-none tabular-nums">
							{points}
						</span>
					</li>
				))}
			</ol>
			<p className="mt-2 text-sm text-muted">
				Si empatan en puntos, va delante quien terminó mejor la última carrera.
				La parrilla de la siguiente sale en este orden de la clasificación, con
				el líder en la pole.
			</p>
		</section>
	);
}
