/**
 * Shared stats types used by multiple views.
 */

export interface PlayerStats {
	name: string;
	totalPlays: number;
	wins: number;
	winRate: number;
	/** Mean finishing place; closer to 1 is better. */
	averagePosition: number;
	/** Times finished 1st, 2nd, 3rd and 4th or lower. */
	places: [number, number, number, number];
	/** Times finished 1st or 2nd without being last. */
	topTwo: number;
	/** Times finished last. */
	lasts: number;
	/** Latest finishing places, oldest first. */
	recent: number[];
	/** Wins in a row, counting back from the latest play. */
	winStreak: number;
	/** Plays since the last win. */
	drought: number;
}

export interface GameSummary {
	slug: string;
	game: string;
	thumbnailUrl?: string;
	plays: number;
	lastPlayed: string;
	/** Everyone tied for the most wins. */
	leaders: string[];
	leaderWins: number;
}
