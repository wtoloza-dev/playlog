"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
	{
		href: "/plays",
		label: "Partidas",
		icon: "M5 4h14v16H5zM8 9h8M8 13h8M8 17h5",
	},
	{
		href: "/plays/stats",
		label: "Marcador",
		icon: "M4 20v-6h5v6M9.5 20V4h5v16M15 20v-9h5v9",
	},
	{
		href: "/heat",
		label: "Heat",
		icon: "M5 21V4M5 4h13l-2 4 2 4H5",
	},
	{
		href: "/games",
		label: "Juegos",
		icon: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10",
	},
];

function isActive(path: string, href: string): boolean {
	if (href !== "/plays") return path.startsWith(href);
	return path.startsWith("/plays") && !path.startsWith("/plays/stats");
}

/** Bottom tab bar on phones, inline links on wider screens. */
export function NavTabs() {
	const path = usePathname();
	return (
		<nav
			aria-label="Principal"
			className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] sm:static sm:border-0 sm:bg-transparent sm:pb-0"
		>
			<ul className="flex sm:gap-1">
				{TABS.map((tab) => {
					const active = isActive(path, tab.href);
					return (
						<li key={tab.href} className="flex-1">
							<Link
								href={tab.href}
								aria-current={active ? "page" : undefined}
								className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold sm:min-h-10 sm:rounded-lg sm:px-3 sm:text-sm ${
									active
										? "text-action sm:bg-ground"
										: "text-muted hover:text-ink"
								}`}
							>
								<svg
									viewBox="0 0 24 24"
									className="size-6 sm:hidden"
									fill="none"
									stroke="currentColor"
									strokeWidth={active ? 2.2 : 1.6}
									strokeLinejoin="round"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d={tab.icon} />
								</svg>
								{tab.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
