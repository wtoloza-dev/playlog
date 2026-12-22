import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getHeatUseCase } from "@/features/heat";

/**
 * GET /api/heat - Heat tournament: races and standings (derived from plays).
 */
export async function GET() {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		return NextResponse.json(await getHeatUseCase());
	} catch (error) {
		console.error("Error fetching the Heat tournament:", error);
		return NextResponse.json(
			{ error: "No se pudo cargar el torneo." },
			{ status: 500 },
		);
	}
}
