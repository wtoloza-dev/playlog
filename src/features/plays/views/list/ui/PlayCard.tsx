"use client";

import Link from "next/link";
import type { Play } from "@/features/plays/shared/domain/types";
import { playerColor } from "@/shared/domain/players";
import { Cover } from "@/shared/ui/Cover";
import { Meeple } from "@/shared/ui/Meeple";

interface PlayCardProps {
	play: Play;
	/** Heading over the result; screens about one game pass the date instead. */
	title?: string;
}

/** One result: the box, who won, then everyone else in finishing order. */
export function PlayCard({ play, title = play.game }: PlayCardProps) {
	const [winner, ...others] = play.players;

	return (
		<Link href={`/plays/${play.id}`} className="flex gap-3 rounded-2xl p-3">
			<Cover
				src={play.gameThumbnailUrl}
				name={play.game}
				sizes="80px"
				className="size-20 self-start"
			/>
			<div className="min-w-0 flex-1">
				<h3 className="truncate text-sm font-semibold text-muted">{title}</h3>
				{winner && (
					<p className="flex items-center gap-2">
						<Meeple color={playerColor(winner.name)} className="size-7" />
						<span className="truncate font-display text-xl font-semibold">
							{winner.name}
						</span>
						<span className="shrink-0 text-sm text-muted">ganó</span>
						{winner.score !== undefined && (
							<span className="ml-auto pl-2 font-display text-xl font-semibold tabular-nums">
								{winner.score}
							</span>
						)}
					</p>
				)}
				<ol start={2} className="flex flex-wrap gap-x-3 text-sm text-muted">
					{others.map((player) => (
						<li key={player.name} className="flex items-center gap-1">
							<Meeple color={playerColor(player.name)} className="size-3.5" />
							{player.name}
							{player.score !== undefined && (
								<span className="tabular-nums text-ink">{player.score}</span>
							)}
						</li>
					))}
				</ol>
			</div>
		</Link>
	);
}
