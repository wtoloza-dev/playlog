import { AppShell } from "@/shared/ui/AppShell";

export default function PlaysLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <AppShell>{children}</AppShell>;
}
