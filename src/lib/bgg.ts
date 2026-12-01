/**
 * BoardGameGeek XML API2 client (server only).
 * The API requires a Bearer token: https://boardgamegeek.com/applications
 * Terms ask apps to credit BGG; see the collection and search screens.
 */

import { XMLParser } from "fast-xml-parser";
import { decodeEntities, slugify } from "@/shared/domain/text";

const BGG_BASE = "https://boardgamegeek.com/xmlapi2";
/** /thing accepts at most 20 ids per request. */
const THING_BATCH = 20;
const SEARCH_LIMIT = 10;

export interface BggGame {
	id: number;
	name: string;
	year?: number;
	/** Full-size box image URL. */
	imageUrl?: string;
	thumbnailUrl?: string;
	/** How many people rated it on BGG; only present in search results. */
	ratings?: number;
}

export class BggError extends Error {}

type XmlNode = Record<string, unknown>;

const parser = new XMLParser({
	ignoreAttributes: false,
	isArray: (tag) => tag === "item" || tag === "name",
});

function attr(node: unknown): string | undefined {
	const value = (node as XmlNode | undefined)?.["@_value"];
	return value == null ? undefined : String(value);
}

function ratingCount(item: XmlNode): number | undefined {
	const statistics = item.statistics as { ratings?: XmlNode } | undefined;
	return Number(attr(statistics?.ratings?.usersrated)) || undefined;
}

/** Items from a /search or /thing response, without duplicates. */
export function parseItems(xml: string): BggGame[] {
	const items: XmlNode[] = parser.parse(xml)?.items?.item ?? [];
	const games = new Map<number, BggGame>();

	for (const item of items) {
		const id = Number(item["@_id"]);
		if (!id || games.has(id)) continue;
		const names = (item.name ?? []) as XmlNode[];
		const primary = names.find((n) => n["@_type"] === "primary") ?? names[0];
		const year = Number(attr(item.yearpublished));
		games.set(id, {
			id,
			name: decodeEntities(attr(primary) ?? `Juego ${id}`),
			year: year || undefined,
			ratings: ratingCount(item),
			imageUrl: typeof item.image === "string" ? item.image : undefined,
			thumbnailUrl:
				typeof item.thumbnail === "string" ? item.thumbnail : undefined,
		});
	}

	return [...games.values()];
}

/** Exact title first, then titles starting with the query; popular ones lead. */
export function rankResults(games: BggGame[], query: string): BggGame[] {
	const wanted = slugify(query);
	const score = (game: BggGame) => {
		const name = slugify(game.name);
		if (name === wanted) return 0;
		return name.startsWith(wanted) ? 1 : 2;
	};
	return [...games].sort(
		(a, b) =>
			score(a) - score(b) || (b.ratings ?? 0) - (a.ratings ?? 0) || a.id - b.id,
	);
}

async function request(path: string): Promise<string> {
	const token = process.env.BGG_API_TOKEN?.trim();
	if (!token) throw new BggError("Falta configurar BGG_API_TOKEN.");

	for (let attempt = 0; ; attempt++) {
		const response = await fetch(`${BGG_BASE}/${path}`, {
			headers: {
				Authorization: `Bearer ${token}`,
				"User-Agent": "PlayLog",
			},
			cache: "no-store",
		});
		if (response.ok && response.status !== 202) return response.text();

		if (response.status === 401 || response.status === 403) {
			throw new BggError("BoardGameGeek rechazó el token. Genera uno nuevo.");
		}
		const busy = [202, 429, 503].includes(response.status);
		if (!busy || attempt >= 2) {
			throw new BggError(`BoardGameGeek no respondió (${response.status}).`);
		}
		await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
	}
}

/** Details (names and covers) for any number of games. */
export async function getBggGames(
	ids: number[],
	{ stats = false } = {},
): Promise<BggGame[]> {
	const games: BggGame[] = [];
	for (let i = 0; i < ids.length; i += THING_BATCH) {
		const batch = ids.slice(i, i + THING_BATCH);
		const path = `thing?id=${batch.join(",")}${stats ? "&stats=1" : ""}`;
		games.push(...parseItems(await request(path)));
	}
	return games;
}

/** Search by title; the best matches come back with their covers. */
export async function searchBgg(query: string): Promise<BggGame[]> {
	const q = query.trim();
	if (q.length < 2) return [];

	const xml = await request(
		`search?query=${encodeURIComponent(q)}&type=boardgame`,
	);
	// Popularity only comes with the details, so fetch one full batch of
	// candidates and rank again.
	const candidates = rankResults(parseItems(xml), q).slice(0, THING_BATCH);
	if (!candidates.length) return [];

	try {
		const ids = candidates.map((g) => g.id);
		const details = new Map(
			(await getBggGames(ids, { stats: true })).map((g) => [g.id, g]),
		);
		const full = candidates.map((game) => ({
			...game,
			...details.get(game.id),
		}));
		return rankResults(full, q).slice(0, SEARCH_LIMIT);
	} catch {
		return candidates.slice(0, SEARCH_LIMIT);
	}
}
