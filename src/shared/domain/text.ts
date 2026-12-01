/** Text helpers shared by the server (parsing) and the client (display, URLs). */

const NAMED_ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
};

/** BGG sends names such as "It&#039;s a Wonderful World"; turn them into plain text. */
export function decodeEntities(value: string): string {
	return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
		if (code[0] !== "#") return NAMED_ENTITIES[code.toLowerCase()] ?? match;
		const hex = code[1].toLowerCase() === "x";
		const point = Number.parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
		return point <= 0x10ffff ? String.fromCodePoint(point) : match;
	});
}

/** URL-safe slug: "Dune: Imperium – Uprising" → "dune-imperium-uprising". */
export function slugify(value: string): string {
	return value
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-+|-+$/g, "");
}
