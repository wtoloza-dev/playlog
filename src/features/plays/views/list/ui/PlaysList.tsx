import Link from "next/link";
import type { Play } from "@/features/plays/shared/domain/types";
import { formatNight } from "@/shared/domain/date";
import { Icon } from "@/shared/ui/Icon";
import { EmptyState } from "@/shared/ui/states";
import { PlayCard } from "./PlayCard";

export interface PlaysListProps {
	plays: Play[];
	visible: number;
	onShowMore: () => void;
}

/** Plays grouped by the date they happened: one block per game night. */
function groupByNight(plays: Play[]): [string, Play[]][] {
	const nights = new Map<string, Play[]>();
	for (const play of plays) {
		const night = nights.get(play.date);
		if (night) night.push(play);
		else nights.set(play.date, [play]);
	}
	return [...nights];
}

export function PlaysList({ plays, visible, onShowMore }: PlaysListProps) {
	const nights = groupByNight(plays);

	return (
		<div className="flex flex-col gap-6 pb-16 sm:pb-0">
			<h1 className="sr-only">Partidas</h1>

			{plays.length === 0 && (
				<EmptyState title="Aquí todavía no se ha jugado nada">
					<p className="text-muted">
						Anota la primera y que empiece la rivalidad.
					</p>
				</EmptyState>
			)}

			<Link
				href="/plays/new"
				className="btn btn-primary fixed right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-10 min-h-14 rounded-full px-6 text-base shadow-lg sm:static sm:min-h-11 sm:rounded-xl sm:shadow-none"
			>
				<Icon name="plus" />
				Anotar partida
			</Link>

			{nights.slice(0, visible).map(([date, night]) => (
				<section key={date}>
					<h2 className="mb-2 text-lg font-semibold">{formatNight(date)}</h2>
					<ul className="panel divide-y divide-line">
						{night.map((play) => (
							<li key={play.id}>
								<PlayCard play={play} />
							</li>
						))}
					</ul>
				</section>
			))}

			{nights.length > visible && (
				<button type="button" onClick={onShowMore} className="btn btn-quiet">
					Ver noches anteriores
				</button>
			)}
		</div>
	);
}
