import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { BggError, searchBgg } from "@/lib/bgg";

/**
 * GET /api/bgg/search?q=catan
 * Search BGG for board games, with covers.
 */
export async function GET(request: Request) {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const q = new URL(request.url).searchParams.get("q") ?? "";
		return NextResponse.json(await searchBgg(q.slice(0, 80)));
	} catch (error) {
		console.error("BGG search error:", error);
		const message =
			error instanceof BggError
				? error.message
				: "No se pudo buscar en BoardGameGeek.";
		return NextResponse.json({ error: message }, { status: 502 });
	}
}
