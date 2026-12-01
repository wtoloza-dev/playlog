/**
 * Table titles for friends. Every one comes from the numbers, ties share it,
 * and the wording stays gender-neutral.
 */

import { MIN_PLAYS_FOR_AVERAGE } from "@/features/stats/shared/domain/summarize";
import type {
	GameSummary,
	PlayerStats,
} from "@/features/stats/shared/domain/types";
import type { Award } from "./types";

interface Rule {
	title: string;
	/** Higher wins the title. */
	value: (p: PlayerStats) => number;
	detail: (p: PlayerStats) => string;
	/** Below this nobody gets it. */
	min?: number;
}

const percent = (part: number, whole: number) =>
	Math.round((part / whole) * 100);

const RULES: Rule[] = [
	{
		title: "Corona de la mesa",
		value: (p) => p.wins,
		detail: (p) => `${p.wins} victorias. Que alguien haga algo.`,
		min: 1,
	},
	{
		title: "Reloj suizo",
		value: (p) => -p.averagePosition,
		detail: (p) =>
			`Puesto promedio ${p.averagePosition.toLocaleString("es")}. Nunca decepciona.`,
		min: Number.NEGATIVE_INFINITY,
	},
	{
		title: "Siempre en segunda",
		value: (p) => p.places[1],
		detail: (p) => `${p.places[1]} segundos puestos. Casi, casi.`,
		min: 2,
	},
	{
		title: "Imán del bronce",
		value: (p) => p.places[2],
		detail: (p) => `${p.places[2]} terceros puestos. Colecciona bronce.`,
		min: 2,
	},
	{
		title: "Farol rojo",
		value: (p) => p.lasts / p.totalPlays,
		detail: (p) =>
			`De último el ${percent(p.lasts, p.totalPlays)}% de las veces. Alguien tiene que cuidar la cola.`,
		min: 0.01,
	},
	{
		title: "En llamas",
		value: (p) => p.winStreak,
		detail: (p) => `${p.winStreak} victorias seguidas. No le miren a los ojos.`,
		min: 2,
	},
	{
		title: "Sequía histórica",
		value: (p) => p.drought,
		detail: (p) => `${p.drought} partidas sin ganar. Manden fuerzas.`,
		min: 4,
	},
	{
		title: "Aquí por los snacks",
		value: (p) => -p.winRate,
		detail: (p) =>
			`Gana el ${percent(p.wins, p.totalPlays)}%. La compañía es lo que importa.`,
		min: Number.NEGATIVE_INFINITY,
	},
];

/** How many "owner of a game" titles to hand out, and what it takes. */
const OWNED_GAMES = 2;
const OWNER_WINS = 2;

export function computeAwards(
	players: PlayerStats[],
	games: GameSummary[],
): Award[] {
	const eligible = players.filter((p) => p.totalPlays >= MIN_PLAYS_FOR_AVERAGE);
	if (eligible.length < 2) return [];

	const titles = RULES.flatMap((rule) => {
		const best = Math.max(...eligible.map(rule.value));
		const winners = eligible.filter((p) => rule.value(p) === best);
		// A title everyone shares says nothing.
		if (best < (rule.min ?? 0) || winners.length === eligible.length) return [];
		return [
			{
				title: rule.title,
				names: winners.map((p) => p.name),
				detail: rule.detail(winners[0]),
			},
		];
	});

	const owned = games
		.filter((g) => g.leaders.length === 1 && g.leaderWins >= OWNER_WINS)
		.sort((a, b) => b.leaderWins - a.leaderWins || b.plays - a.plays)
		.slice(0, OWNED_GAMES)
		.map((g) => ({
			title: `Manda en ${g.game}`,
			names: g.leaders,
			detail: `Ganó ${g.leaderWins} de ${g.plays}. Pidan revancha.`,
		}));

	return [...titles, ...owned];
}
