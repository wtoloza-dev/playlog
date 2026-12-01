import type { Metadata } from "next";
import { CreatePlayPage } from "@/features/plays";

export const metadata: Metadata = { title: "Anotar partida" };

export default function NewPlayPage() {
	return <CreatePlayPage />;
}
