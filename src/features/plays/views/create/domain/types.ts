/**
 * Create-play view – form and UI types.
 */

/** The array order of entries is the finishing order. */
export interface PlayerEntry {
	name: string;
	/** Kept as typed so "-" and empty stay editable. */
	score: string;
}

export interface SelectedGame {
	name: string;
	bggId?: number;
	imageUrl?: string;
}
