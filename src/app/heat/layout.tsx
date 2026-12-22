import { Barlow_Condensed } from "next/font/google";
import { AppShell } from "@/shared/ui/AppShell";

// Road-sign lettering: condensed, tall, easy to read at speed.
const race = Barlow_Condensed({
	variable: "--font-heat",
	weight: ["500", "600"],
	subsets: ["latin"],
});

export default function HeatLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className={`theme-heat ${race.variable} min-h-dvh`}>
			<AppShell>{children}</AppShell>
		</div>
	);
}
