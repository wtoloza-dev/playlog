/**
 * My Games repository – read/write the "games" sheet only.
 * One sheet = my collection. Columns: bgg_id, name, year, image_url, thumbnail_url.
 */

import { GAMES_SHEET, getSheetsClient, SHEET_ID } from "@/lib";
import { type BggGame, getBggGames } from "@/lib/bgg";
import { CACHE_KEYS, get, invalidate, set } from "@/lib/sheetsCache";
import { decodeEntities } from "@/shared/domain/text";
import type { MyGameItem } from "./domain/types";

const GAMES_RANGE = `${GAMES_SHEET}!A:E`;

function rowId(row: unknown[]): number | null {
	const id = Number(row[0]);
	return Number.isInteger(id) && id > 0 ? id : null;
}

/** Parse games sheet rows (header row 0, data from row 1). */
function parseGamesRows(rows: unknown[][]): MyGameItem[] {
	const games = new Map<number, MyGameItem>();
	for (const row of rows.slice(1)) {
		const bggId = rowId(row);
		if (!bggId || games.has(bggId)) continue;
		games.set(bggId, {
			bggId,
			name: decodeEntities(String(row[1] ?? "").trim()) || `Juego ${bggId}`,
			year: Number(row[2]) || undefined,
			imageUrl: row[3] ? String(row[3]).trim() : undefined,
			thumbnailUrl: row[4] ? String(row[4]).trim() : undefined,
		});
	}
	return [...games.values()];
}

function toRow(game: BggGame): (string | number)[] {
	return [
		game.id,
		game.name.replace(/^[=+\-@\s]+/, ""),
		game.year ?? "",
		game.imageUrl ?? "",
		game.thumbnailUrl ?? "",
	];
}

async function readRows(): Promise<unknown[][]> {
	const response = await getSheetsClient().spreadsheets.values.get({
		spreadsheetId: SHEET_ID,
		range: GAMES_RANGE,
	});
	return response.data.values ?? [];
}

/** The whole collection. */
export async function getAllMyGames(): Promise<MyGameItem[]> {
	const cached = get<MyGameItem[]>(CACHE_KEYS.games);
	if (cached) return cached;

	const list = parseGamesRows(await readRows());
	set(CACHE_KEYS.games, list);
	return list;
}

/** Add a game with its BGG name and cover. Does nothing if it is already there. */
export async function addMyGame(bggId: number): Promise<void> {
	// Read past the cache: another instance may have just added it.
	const owned = parseGamesRows(await readRows());
	if (owned.some((game) => game.bggId === bggId)) return;

	let row: (string | number)[] = [bggId, "", "", "", ""];
	try {
		const [details] = await getBggGames([bggId]);
		if (details) row = toRow(details);
	} catch (error) {
		console.error("BGG details unavailable, adding the id only:", error);
	}

	await getSheetsClient().spreadsheets.values.append({
		spreadsheetId: SHEET_ID,
		range: GAMES_RANGE,
		valueInputOption: "USER_ENTERED",
		requestBody: { values: [row] },
	});
	invalidate(CACHE_KEYS.games);
}

/**
 * Refresh names and covers from BGG. Rows are rewritten in place, and a row BGG
 * has no answer for keeps what it already had.
 */
export async function syncMyGames(): Promise<{ synced: number }> {
	const [, ...rows] = await readRows();
	const ids = rows.map(rowId).filter((id): id is number => id !== null);
	if (!ids.length) return { synced: 0 };

	const details = new Map(
		(await getBggGames([...new Set(ids)])).map((game) => [game.id, game]),
	);
	let synced = 0;
	const values = rows.map((row) => {
		const id = rowId(row);
		const game = id ? details.get(id) : undefined;
		if (game) {
			synced++;
			return toRow(game);
		}
		return [0, 1, 2, 3, 4].map((column) => (row[column] ?? "") as string);
	});

	await getSheetsClient().spreadsheets.values.update({
		spreadsheetId: SHEET_ID,
		range: `${GAMES_SHEET}!A2:E${values.length + 1}`,
		valueInputOption: "USER_ENTERED",
		requestBody: { values },
	});
	invalidate(CACHE_KEYS.games);
	return { synced };
}
