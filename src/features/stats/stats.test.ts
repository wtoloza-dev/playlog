import { describe, expect, test } from "bun:test";
import { unifyGameNames } from "@/features/plays/shared/domain/identity";
import type { Play } from "@/features/plays/shared/domain/types";
import { rankByAverage } from "./shared/domain/summarize";
import { computeGameStats } from "./views/by-game/domain/computeGameStats";
import { computePlayerStats } from "./views/by-player/domain/computePlayerStats";
import { computeStats } from "./views/overview/domain/computeStats";

function play(id: string, game: string, order: string[], date: string): Play {
	return {
		id,
		game,
		bggId: game.toLowerCase().includes("island") ? 425428 : 13,
		date,
		players: order.map((name, i) => ({ name, position: i + 1, score: 10 - i })),
	};
}

// Newest first, with the same game spelled two ways.
const plays = unifyGameNames(
	[
		play("3", "Survive The Island", ["Jess", "Will"], "2026-03-02"),
		play("2", "Survive the island", ["Will", "Jess"], "2026-03-01"),
		play("1", "Catan", ["Jess", "Will"], "2026-03-01"),
	],
	new Map(),
);

describe("consistency", () => {
	test("places, last places and recent form", () => {
		const jess = computeStats(plays).players.find((p) => p.name === "Jess");
		expect(jess).toMatchObject({
			averagePosition: 1.33,
			places: [2, 1, 0, 0],
			lasts: 1,
			topTwo: 2,
			recent: [1, 2, 1],
		});
	});

	test("a regular beats someone with a single lucky play", () => {
		const players = computeStats(plays).players;
		const guest = {
			...players[0],
			name: "Invitado",
			totalPlays: 1,
			averagePosition: 1,
		};
		expect(rankByAverage([guest, ...players]).at(-1)?.name).toBe("Invitado");
	});

	test("average points per game", () => {
		const will = computeGameStats(plays, "survive-the-island")?.players.find(
			(p) => p.name === "Will",
		);
		expect(will).toMatchObject({ averageScore: 9.5, bestScore: 10 });
	});
});

describe("awards", () => {
	test("streaks count back from the latest play", () => {
		const jess = computeStats(plays).players.find((p) => p.name === "Jess");
		expect([jess?.winStreak, jess?.drought]).toEqual([1, 0]);
	});

	test("titles need enough plays and go to the right person", () => {
		const crown = computeStats(plays).awards.find(
			(a) => a.title === "Corona de la mesa",
		);
		expect(crown?.names).toEqual(["Jess"]);
		expect(computeStats(plays.slice(0, 1)).awards).toEqual([]);
	});
});

describe("stats", () => {
	test("two spellings of one game are one game", () => {
		const { games, nights } = computeStats(plays);
		expect(games.map((g) => [g.game, g.plays])).toEqual([
			["Survive The Island", 2],
			["Catan", 1],
		]);
		expect(games[0].leaders.sort()).toEqual(["Jess", "Will"]);
		expect(nights).toBe(2);
	});

	test("standings put the most wins first", () => {
		const [first, second] = computeStats(plays).players;
		expect([first.name, first.wins, second.wins]).toEqual(["Jess", 2, 1]);
	});

	test("game and player views", () => {
		expect(computeGameStats(plays, "survive-the-island")?.history).toHaveLength(
			2,
		);
		expect(computePlayerStats(plays, "Will")?.games[0]).toMatchObject({
			game: "Survive The Island",
			wins: 1,
			plays: 2,
		});
		expect(computePlayerStats(plays, "Nadie")).toBeNull();
	});
});
