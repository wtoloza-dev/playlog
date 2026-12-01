import type { Metadata } from "next";
import { StatsPage } from "@/features/stats";

export default function StatsRoute() {
	return <StatsPage />;
}

export const metadata: Metadata = { title: "Marcador" };
