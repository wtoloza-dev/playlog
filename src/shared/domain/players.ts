import type { PLAYER_NAMES } from "@/constants/players";

/** Meeple colors. The regular players keep theirs everywhere in the app. */
const REGULAR_COLORS: Record<(typeof PLAYER_NAMES)[number], string> = {
	Will: "var(--meeple-blue)",
	Ivan: "var(--meeple-red)",
	Jess: "var(--meeple-purple)",
	Felipe: "var(--meeple-yellow)",
};

const GUEST_COLORS = [
	"var(--meeple-orange)",
	"var(--meeple-teal)",
	"var(--meeple-pink)",
	"var(--meeple-gray)",
];

export function playerColor(name: string): string {
	const regular = (REGULAR_COLORS as Record<string, string>)[name];
	if (regular) return regular;
	let hash = 0;
	for (const char of name) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) | 0;
	return GUEST_COLORS[Math.abs(hash) % GUEST_COLORS.length];
}
