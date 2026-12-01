import Link from "next/link";
import { UserInfo } from "@/features/auth";
import { NavTabs } from "./NavTabs";

/** Header, navigation and page column for every signed-in screen. */
export function AppShell({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-dvh pb-24 sm:pb-10">
			<header className="border-b border-line bg-card">
				<div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-4 px-4">
					<Link href="/plays" className="font-display text-xl font-extrabold">
						PlayLog
					</Link>
					<NavTabs />
					<UserInfo />
				</div>
			</header>
			<main className="mx-auto max-w-2xl px-4 py-5">{children}</main>
		</div>
	);
}
