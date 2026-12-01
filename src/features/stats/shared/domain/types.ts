/**
 * Shared stats types used by multiple views.
 */

export interface PlayerStats {
	name: string;
	totalPlays: number;
	wins: number;
	winRate: number;
	podiums: number;
	averagePosition: number;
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
