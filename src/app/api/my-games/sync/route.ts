import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { syncMyGames } from "@/features/my-games/repository";

/**
 * POST /api/my-games/sync
 * Refresh BGG names and covers for every game in the collection.
 */
export async function POST() {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		return NextResponse.json(await syncMyGames());
	} catch (error) {
		console.error("My games sync error:", error);
		return NextResponse.json(
			{ error: "No se pudo actualizar desde BoardGameGeek." },
			{ status: 502 },
		);
	}
}
