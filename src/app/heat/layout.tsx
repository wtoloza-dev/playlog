import { AppShell } from "@/shared/ui/AppShell";

export default function HeatLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <AppShell>{children}</AppShell>;
}
