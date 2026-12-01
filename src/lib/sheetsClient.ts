import { auth, sheets } from "@googleapis/sheets";

/**
 * Google Sheets client configuration.
 * Shared infrastructure for all features that need Sheets access.
 */

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];

/**
 * Get authenticated Google Sheets client.
 */
export function getSheetsClient() {
	const jwt = new auth.JWT({
		email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
		key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
		scopes: SCOPES,
	});

	return sheets({ version: "v4", auth: jwt });
}

export const SHEET_ID = process.env.GOOGLE_SHEET_ID;
export const SHEET_NAME = "plays";

/**
 * Sheet "games" = My Games collection.
 * Columns: bgg_id, name, year, image_url, thumbnail_url.
 * Each row is one game the user has; sync fills name/year/images from BGG.
 */
export const GAMES_SHEET = "games";
