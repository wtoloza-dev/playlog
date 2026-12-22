import type { Metadata } from "next";
import { HeatPage } from "@/features/heat";

export const metadata: Metadata = { title: "Heat" };

export default function HeatRoute() {
	return <HeatPage />;
}
