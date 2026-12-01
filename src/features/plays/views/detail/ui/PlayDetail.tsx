"use client";

import Link from "next/link";
import type { Play, PlayerResult } from "@/features/plays/shared/domain/types";
import { formatNight } from "@/shared/domain/date";
import { playerColor } from "@/shared/domain/players";
import { slugify } from "@/shared/domain/text";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";

export interface PlayDetailProps {
	play: Play;
}

/** Block heights per finishing place. Shown 2nd, 1st, 3rd like a real podium. */
const STEPS: Record<number, { order: string; height: string }> = {
	1: { order: "order-2", height: "h-24" },
	2: { order: "order-1", height: "h-16" },
	3: { order: "order-3", height: "h-11" },
};

function Step({ player }: { player: PlayerResult }) {
	const step = STEPS[player.position];
	return (
		<li className={`flex w-1/3 flex-col items-center ${step.order}`}>
			<Meeple
				color={playerColor(player.name)}
				className="meeple-placed size-14 drop-shadow-[0_0_1.5px_white]"
				style={{ animationDelay: `${(3 - player.position) * 150}ms` }}
			/>
			<span className="max-w-full truncate font-display text-lg font-bold">
				{player.name}
			</span>
			<span className="text-sm text-white/75 tabular-nums">
				{player.score !== undefined ? `${player.score} puntos` : " "}
			</span>
			<span
				className={`mt-1 flex w-full justify-center rounded-t-lg bg-felt-deep pt-1 font-display text-2xl font-extrabold ${step.height}`}
			>
				{player.position}
			</span>
		</li>
	);
}

/** One play: the box, the podium and anyone from fourth place on. */
export function PlayDetail({ play }: PlayDetailProps) {
	const podium = play.players.filter((p) => p.position <= 3);
	const rest = play.players.filter((p) => p.position > 3);

	return (
		<div className="flex flex-col gap-5">
			<header className="flex items-center gap-4">
				<Cover
					src={play.gameThumbnailUrl}
					name={play.game}
					sizes="112px"
					className="size-28"
				/>
				<div className="min-w-0">
					<h1 className="text-2xl font-extrabold">{play.game}</h1>
					<p className="text-muted">{formatNight(play.date)}</p>
					<Link
						href={`/plays/stats/games/${slugify(play.game)}`}
						className="text-sm underline"
					>
						Ver historial del juego
					</Link>
				</div>
			</header>

			<ol
				aria-label="Podio"
				className="flex items-end gap-2 rounded-2xl bg-felt px-3 pt-4 text-white"
			>
				{podium.map((player) => (
					<Step key={player.name} player={player} />
				))}
			</ol>

			{rest.length > 0 && (
				<ol start={4} className="panel divide-y divide-line">
					{rest.map((player) => (
						<li key={player.name} className="flex items-center gap-3 p-3">
							<span className="w-5 text-center font-display font-bold">
								{player.position}
							</span>
							<Meeple color={playerColor(player.name)} className="size-6" />
							<span className="flex-1 font-semibold">{player.name}</span>
							{player.score !== undefined && (
								<span className="text-muted tabular-nums">
									{player.score} puntos
								</span>
							)}
						</li>
					))}
				</ol>
			)}
		</div>
	);
}
