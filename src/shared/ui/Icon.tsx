const PATHS = {
	plus: "M12 5v14M5 12h14",
	up: "M12 19V5M6 11l6-6 6 6",
	close: "M6 6l12 12M18 6L6 18",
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
