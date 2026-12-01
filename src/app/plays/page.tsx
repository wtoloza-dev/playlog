import type { Metadata } from "next";
import { ListPlaysPage } from "@/features/plays";

export default function Page() {
	return <ListPlaysPage />;
}

export const metadata: Metadata = { title: "Partidas" };
