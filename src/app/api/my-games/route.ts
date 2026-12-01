import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { addMyGame } from "@/features/my-games/repository";
import { getCollectionUseCase } from "@/features/my-games/useCases/getCollectionUseCase";

/**
 * GET /api/my-games
 * The collection, with how often each game has been played.
 */
export async function GET() {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		return NextResponse.json(await getCollectionUseCase());
	} catch (error) {
		console.error("My games list error:", error);
		return NextResponse.json(
			{ error: "No se pudo cargar la colección." },
			{ status: 502 },
		);
	}
}

/**
 * POST /api/my-games
 * Add a game to my collection. Body: { bggId: number }.
 */
export async function POST(request: Request) {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const body = await request.json().catch(() => null);
		const bggId = Number(body?.bggId);
		if (!Number.isInteger(bggId) || bggId < 1) {
			return NextResponse.json({ error: "Juego no válido." }, { status: 400 });
		}

		await addMyGame(bggId);
		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error("Add my game error:", error);
		return NextResponse.json(
			{ error: "No se pudo agregar el juego." },
			{ status: 502 },
		);
	}
}
