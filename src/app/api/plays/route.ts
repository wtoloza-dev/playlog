import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createPlayUseCase, getPlaysUseCase } from "@/features/plays";
import { ValidationError } from "@/features/plays/views/create/domain/validate";

/**
 * GET /api/plays - Get all plays
 */
export async function GET() {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const plays = await getPlaysUseCase();
		return NextResponse.json(plays);
	} catch (error) {
		console.error("Error fetching plays:", error);
		return NextResponse.json(
			{ error: "No se pudieron cargar las partidas." },
			{ status: 500 },
		);
	}
}

/**
 * POST /api/plays - Create a new play
 */
export async function POST(request: Request) {
	try {
		const session = await auth();
		if (!session?.user?.email) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const body = await request.json().catch(() => null);
		const playId = await createPlayUseCase({
			date: body?.date,
			game: body?.game,
			bggId: body?.bggId,
			edition: body?.edition,
			circuit: body?.circuit,
			players: body?.players,
			createdBy: session.user.email,
		});

		return NextResponse.json({ playId }, { status: 201 });
	} catch (error) {
		if (error instanceof ValidationError) {
			return NextResponse.json({ error: error.message }, { status: 400 });
		}
		console.error("Error creating play:", error);
		return NextResponse.json(
			{ error: "No se pudo guardar la partida. Intenta de nuevo." },
			{ status: 500 },
		);
	}
}
