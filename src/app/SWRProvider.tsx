"use client";

import { SWRConfig } from "swr";
import { fetchJson } from "@/shared/domain/fetcher";

/**
 * Global SWR configuration.
 * Revalidates data when the user returns to the tab.
 */
export function SWRProvider({ children }: { children: React.ReactNode }) {
	return (
		<SWRConfig value={{ fetcher: fetchJson, revalidateOnFocus: true }}>
			{children}
		</SWRConfig>
	);
}
