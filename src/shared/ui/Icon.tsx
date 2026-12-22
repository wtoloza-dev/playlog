const PATHS = {
	plus: "M12 5v14M5 12h14",
	up: "M12 19V5M6 11l6-6 6 6",
	close: "M6 6l12 12M18 6L6 18",
	back: "M19 12H5M11 6l-6 6 6 6",
	book: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM19 19v2H6",
	bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
	flame:
		"M12 3c1 3 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
	wave: "M3 12l3-4 3 8 3-8 3 8 3-4",
	gear: "M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
} as const;

/** The three line icons the app needs, one size and one stroke. */
export function Icon({
	name,
	className = "size-5",
}: {
	name: keyof typeof PATHS;
	className?: string;
}) {
	return (
		<svg
			viewBox="0 0 24 24"
			className={`shrink-0 ${className}`}
			fill="none"
			stroke="currentColor"
			strokeWidth={1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={PATHS[name]} />
		</svg>
	);
}
