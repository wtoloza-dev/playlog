import { playerColor } from "@/shared/domain/players";
import { Meeple } from "@/shared/ui/Meeple";
import type { Award } from "../domain/types";

export function Awards({ awards }: { awards: Award[] }) {
	return (
		<section>
			<h2 className="mb-2 text-lg font-bold">Premios de la mesa</h2>
			<ul className="grid grid-cols-2 gap-3">
				{awards.map((award) => (
					<li
						key={award.title}
						className="flex flex-col gap-2 rounded-2xl bg-felt p-3 text-white"
					>
						<span className="flex">
							{award.names.map((name) => (
								<Meeple
									key={name}
									color={playerColor(name)}
									className="size-11 drop-shadow-[0_0_1.5px_white]"
								/>
							))}
						</span>
						<h3 className="text-lg font-extrabold leading-tight text-gold">
							{award.title}
						</h3>
						<p className="font-semibold">{award.names.join(" y ")}</p>
						<p className="text-sm leading-snug text-white/80">{award.detail}</p>
					</li>
				))}
			</ul>
		</section>
	);
}
