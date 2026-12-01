"use client";

import Link from "next/link";
import useSWR from "swr";
import { API_PLAYS } from "@/constants";
import type { Play } from "@/features/plays/shared/domain/types";
import { ErrorState, Loading } from "@/shared/ui/states";
import { PlayDetail } from "./PlayDetail";

export interface PlayDetailPageProps {
	playId: string;
}

export function PlayDetailPage({ playId }: PlayDetailPageProps) {
	const { data, error, mutate } = useSWR<Play>(
		`${API_PLAYS}/${encodeURIComponent(playId)}`,
	);

	return (
		<div className="flex flex-col gap-4">
			<Link href="/plays" className="self-start text-sm underline">
				Volver a las partidas
			</Link>
			{data ? (
				<PlayDetail play={data} />
			) : error ? (
				<ErrorState message={error.message} onRetry={() => mutate()} />
			) : (
				<Loading />
			)}
		</div>
	);
}
