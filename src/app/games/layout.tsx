import { AppShell } from "@/shared/ui/AppShell";

export default function GamesLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <AppShell>{children}</AppShell>;
}
