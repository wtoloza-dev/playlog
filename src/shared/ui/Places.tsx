/** How often someone finishes in each place, and how the latest plays went. */

const PLACES = [
	{ label: "1º", fill: "bg-gold text-neutral-900" },
	{ label: "2º", fill: "bg-[color-mix(in_srgb,var(--ink)_28%,var(--card))]" },
	{ label: "3º", fill: "bg-[color-mix(in_srgb,var(--ink)_17%,var(--card))]" },
	{ label: "4º+", fill: "bg-[color-mix(in_srgb,var(--ink)_8%,var(--card))]" },
];

/** One column per place; the bar's height is the share of plays ending there. */
export function PlacesChart({ places }: { places: number[] }) {
	const most = Math.max(1, ...places);
	return (
		<ul aria-label="Veces en cada puesto" className="grid grid-cols-4 gap-2">
			{PLACES.map((place, index) => (
				<li key={place.label} className="flex flex-col items-center gap-1">
					<span className="font-display text-sm font-bold tabular-nums">
						{places[index]}
					</span>
					<span aria-hidden="true" className="flex h-10 w-full items-end">
						<span
							className={`w-full rounded-t-md ${place.fill}`}
							style={{
								height: `${Math.max(6, (places[index] / most) * 100)}%`,
							}}
						/>
					</span>
					<span className="text-xs text-muted">{place.label}</span>
				</li>
			))}
		</ul>
	);
}

/** Latest finishing places, oldest on the left. */
export function RecentForm({ recent }: { recent: number[] }) {
	return (
		<p className="flex items-center gap-1.5 text-sm text-muted">
			<span className="mr-1">Últimas {recent.length}</span>
			{recent.map((position, index) => (
				<span
					// biome-ignore lint/suspicious/noArrayIndexKey: a fixed sequence
					key={index}
					className={`flex size-6 items-center justify-center rounded-md text-xs font-bold tabular-nums ${PLACES[Math.min(position, 4) - 1].fill}`}
				>
					{position}
				</span>
			))}
		</p>
	);
}

export function formatAverage(value: number): string {
	return value.toLocaleString("es", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});
}
