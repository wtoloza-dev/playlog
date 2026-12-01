import Link from "next/link";
import type { PlayerStats } from "@/features/stats/shared/domain/types";
import { playerColor } from "@/shared/domain/players";
import { Meeple } from "./Meeple";

const COLUMNS = 8;

/**
 * Wins drawn as a board's score track: a winding row of numbered spaces with
 * each player's meeple on the space matching their wins.
 */
export function ScoreTrack({ players }: { players: PlayerStats[] }) {
	const highest = Math.max(0, ...players.map((p) => p.wins));
	const spaces = Math.max(2, Math.ceil((highest + 1) / COLUMNS)) * COLUMNS;

	return (
		<section
			aria-label="Victorias por jugador"
			className="rounded-2xl bg-felt p-3 text-white sm:p-4"
		>
			<div aria-hidden="true" className="grid grid-cols-8 gap-1">
				{Array.from({ length: spaces }, (_, value) => {
					const row = Math.floor(value / COLUMNS);
					const offset = value % COLUMNS;
					const column = row % 2 ? COLUMNS - 1 - offset : offset;
					const here = players.filter((p) => p.wins === value);
					return (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: the index is the space's number
							key={value}
							style={{ gridRow: row + 1, gridColumn: column + 1 }}
							className="relative flex aspect-square items-center justify-center rounded-lg bg-felt-deep"
						>
							<span className="text-xs tabular-nums text-white/55">
								{value}
							</span>
							{here.map((player, index) => (
								<Meeple
									key={player.name}
									color={playerColor(player.name)}
									className="meeple-placed absolute size-[78%] drop-shadow-[0_0_1.5px_white]"
									style={{
										translate: `${(index - (here.length - 1) / 2) * 30}% 0`,
										animationDelay: `${index * 90}ms`,
									}}
								/>
							))}
						</div>
					);
				})}
			</div>

			<ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
				{players.map((player) => (
					<li key={player.name}>
						<Link
							href={`/plays/stats/players/${encodeURIComponent(player.name)}`}
							className="flex min-h-9 items-center gap-1.5 rounded-md text-sm"
						>
							<Meeple
								color={playerColor(player.name)}
								className="size-5 drop-shadow-[0_0_1px_white]"
							/>
							<span className="font-semibold">{player.name}</span>
							<span className="tabular-nums text-white/75">
								{player.wins}
								<span className="sr-only"> victorias</span>
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
