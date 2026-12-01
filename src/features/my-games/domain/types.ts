/**
 * My Games feature domain types.
 */

export interface MyGameItem {
	bggId: number;
	name: string;
	year?: number;
	thumbnailUrl?: string;
	imageUrl?: string;
}

export interface CollectionItem extends MyGameItem {
	/** How many plays have been recorded for this game. */
	plays: number;
}
