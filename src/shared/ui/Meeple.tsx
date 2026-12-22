/** A wooden meeple in a player's color. Decorative: always pair it with the name. */
export function Meeple({
	color,
	className = "size-5",
	style,
	outline = false,
}: {
	color: string;
	className?: string;
	style?: React.CSSProperties;
	/** A solid white edge, for meeples that sit on the green felt. */
	outline?: boolean;
}) {
	return (
		<svg
			viewBox="1 1 22 22"
			className={`shrink-0 ${className}`}
			style={style}
			aria-hidden="true"
		>
			<path
				fill={color}
				stroke={outline ? "white" : undefined}
				strokeWidth={outline ? 1.2 : undefined}
				strokeLinejoin="round"
				d="M12 2c-2.2 0-3.7 1.6-3.7 3.5 0 .9.3 1.7.9 2.3C6.4 8.3 2 10 2 12.3c0 1.3 1.7 1.9 4.5 2C5.8 17 3.5 19 3.5 21c0 .7.5 1 1.3 1h4.4c1 0 1.3-2.2 2.8-2.2s1.8 2.2 2.8 2.2h4.4c.8 0 1.3-.3 1.3-1 0-2-2.3-4-3-6.7 2.8-.1 4.5-.7 4.5-2 0-2.3-4.4-4-7.2-4.5.6-.6.9-1.4.9-2.3C15.7 3.6 14.2 2 12 2z"
			/>
		</svg>
	);
}
