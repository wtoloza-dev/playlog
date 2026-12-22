import type { Metadata } from "next";
import { CreatePlayPage } from "@/features/plays";

export const metadata: Metadata = { title: "Anotar partida" };

export default async function NewPlayPage({
	searchParams,
}: {
	searchParams: Promise<{ heat?: string }>;
}) {
	const { heat } = await searchParams;
	return <CreatePlayPage presetHeat={heat === "1"} />;
}
