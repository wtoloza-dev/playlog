import type { Metadata } from "next";
import { MyGamesPage } from "@/features/my-games";

export default function Page() {
	return <MyGamesPage />;
}

export const metadata: Metadata = { title: "Juegos" };
