import type { Metadata } from "next";
import { PlayDetailPage } from "@/features/plays";

export const metadata: Metadata = { title: "Partida" };

export default async function PlayDetailRoute({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	return <PlayDetailPage playId={id} />;
}
