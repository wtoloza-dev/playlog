"use client";

import { useState } from "react";
import useSWR from "swr";
import { API_PLAYS } from "@/constants";
import type { Play } from "@/features/plays/shared/domain/types";
import { ErrorState, Loading } from "@/shared/ui/states";
import { PlaysList } from "./PlaysList";

const NIGHTS_PER_STEP = 6;

export function ListPlaysPage() {
	const { data, error, mutate } = useSWR<Play[]>(API_PLAYS);
	const [visible, setVisible] = useState(NIGHTS_PER_STEP);

	if (!data) {
		return error ? (
			<ErrorState message={error.message} onRetry={() => mutate()} />
		) : (
			<Loading />
		);
	}

	return (
		<PlaysList
			plays={data}
			visible={visible}
			onShowMore={() => setVisible((n) => n + NIGHTS_PER_STEP)}
		/>
	);
}
