import type { Metadata } from "next";
import { GuidePage } from "@/features/heat";

export const metadata: Metadata = { title: "Guía de Heat" };

export default function GuideRoute() {
	return <GuidePage />;
}
