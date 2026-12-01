"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { API_BGG_SEARCH } from "@/constants";
import type { BggGame } from "@/lib/bgg";

const DEBOUNCE_MS = 450;

/** Debounced BGG search. Results always belong to the latest query. */
export function useBggSearch(query: string) {
	const [settled, setSettled] = useState("");
	const wanted = query.trim().length >= 2 ? query.trim() : "";

	useEffect(() => {
		const timer = setTimeout(() => setSettled(wanted), DEBOUNCE_MS);
		return () => clearTimeout(timer);
	}, [wanted]);

	const current = settled === wanted ? settled : "";
	const { data, error } = useSWR<BggGame[]>(
		current ? `${API_BGG_SEARCH}?q=${encodeURIComponent(current)}` : null,
		{ revalidateOnFocus: false, shouldRetryOnError: false },
	);

	return {
		results: current ? (data ?? []) : [],
		searching: wanted !== "" && (current === "" || (!data && !error)),
		error: current && error ? (error as Error).message : null,
		/** True once a finished search found nothing. */
		empty: current !== "" && data?.length === 0,
	};
}
