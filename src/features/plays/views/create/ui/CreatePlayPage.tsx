"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { API_MY_GAMES, API_PLAYS, PLAYER_NAMES } from "@/constants";
import type { CollectionItem } from "@/features/my-games/domain/types";
import type { Play } from "@/features/plays/shared/domain/types";
import { todayLocal } from "@/shared/domain/date";
import { fetchJson } from "@/shared/domain/fetcher";
import type { PlayerEntry, SelectedGame } from "../domain/types";
import { CreatePlayForm } from "./CreatePlayForm";

export function CreatePlayPage() {
	const router = useRouter();
	const { mutate } = useSWRConfig();
	const { data: collection = [] } = useSWR<CollectionItem[]>(API_MY_GAMES);
	const { data: plays = [] } = useSWR<Play[]>(API_PLAYS);

	const [game, setGame] = useState<SelectedGame | null>(null);
	const [date, setDate] = useState(() => todayLocal());
	const [players, setPlayers] = useState<PlayerEntry[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const knownPlayers = [
		...new Set([
			...PLAYER_NAMES,
			...plays.flatMap((play) => play.players.map((p) => p.name)),
		]),
	];

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();
		if (!game) return;
		setIsSubmitting(true);
		setError(null);

		try {
			await fetchJson(API_PLAYS, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					date,
					game: game.name,
					bggId: game.bggId,
					players: players.map((p) => ({
						name: p.name,
						score: p.score.trim() === "" ? undefined : Number(p.score),
					})),
				}),
			});

			// Plays, stats and the collection all change with a new play.
			await mutate((key) => typeof key === "string" && key.startsWith("/api/"));
			router.push("/plays");
		} catch (err) {
			setError((err as Error).message);
			setIsSubmitting(false);
		}
	};

	return (
		<CreatePlayForm
			games={[...collection].sort((a, b) => b.plays - a.plays)}
			knownPlayers={knownPlayers}
			game={game}
			date={date}
			players={players}
			isSubmitting={isSubmitting}
			error={error}
			onGameChange={setGame}
			onDateChange={setDate}
			onPlayersChange={setPlayers}
			onSubmit={handleSubmit}
		/>
	);
}
