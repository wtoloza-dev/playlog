import { describe, expect, test } from "bun:test";
import type { Play } from "@/features/plays/shared/domain/types";
import { validatePlay } from "@/features/plays/views/create/domain/validate";
import { computeTournament, pointsFor } from "./domain/computeTournament";

function race(
	id: string,
	order: string[],
	edition?: Play["edition"],
	game = "Heat: Pedal to the Metal",
): Play {
	return {
		id,
		game,
		bggId: game.startsWith("Heat") ? 366013 : 13,
		date: "2027-03-01",
		edition,
		players: order.map((name, i) => ({ name, position: i + 1 })),
	};
}

describe("points", () => {
	test("F1 scale, and nothing past tenth", () => {
		expect([1, 2, 3, 6, 10, 11].map(pointsFor)).toEqual([25, 18, 15, 8, 1, 0]);
	});
});

describe("tournament", () => {
	const plays = [
		race("4", ["Will", "Jess"], "tunnel-vision"),
		race("3", ["Jess", "Will", "Ivan"], "heavy-rain"),
		race("2", ["Will", "Jess", "Ivan"], "base"),
		race("1", ["Will", "Jess"]), // older play, no edition
		race("0", ["Ivan", "Will"], "base", "Catan"), // not Heat
	];
	const { races, standings } = computeTournament(plays);

	test("only Heat plays with an edition are races", () => {
		expect(races.map((r) => r.id)).toEqual(["4", "3", "2"]);
	});

	test("global standings add every edition", () => {
		expect(
			standings.all.map((s) => [s.name, s.points, s.wins, s.rank]),
		).toEqual([
			["Will", 25 + 18 + 25, 2, 1],
			["Jess", 18 + 25 + 18, 1, 2],
			["Ivan", 15 + 15, 0, 3],
		]);
	});

	test("one edition counts only its own races", () => {
		expect(standings["heavy-rain"][0]).toMatchObject({
			name: "Jess",
			points: 25,
			races: 1,
		});
		expect(standings.base.map((s) => s.name)).toEqual(["Will", "Jess", "Ivan"]);
	});

	test("a tie on every tiebreaker shares the rank", () => {
		const tied = computeTournament([
			race("a", ["Will", "Jess"], "base"),
			race("b", ["Jess", "Will"], "base"),
		]).standings.all;
		expect(tied.map((s) => s.rank)).toEqual([1, 1]);
	});

	test("wins break a tie on points", () => {
		const { all } = computeTournament([
			race("a", ["Will", "Jess", "Ivan"], "base"),
			race("b", ["Ivan", "Will", "Jess"], "base"),
			race("c", ["Jess", "Ivan", "Will"], "base"),
		]).standings;
		expect(all.map((s) => s.points)).toEqual([58, 58, 58]);
		expect(all.map((s) => s.rank)).toEqual([1, 1, 1]);
	});
});

describe("recording a Heat play", () => {
	const base = {
		date: "2027-03-01",
		game: "Heat: Pedal to the Metal",
		bggId: 366013,
		createdBy: "x@example.com",
		players: [{ name: "Will" }, { name: "Jess" }],
	};

	test("needs an edition", () => {
		expect(() => validatePlay(base)).toThrow("Elige la versión de Heat.");
		expect(() => validatePlay({ ...base, edition: "nope" })).toThrow();
	});

	test("keeps the edition and a cleaned circuit", () => {
		expect(
			validatePlay({ ...base, edition: "heavy-rain", circuit: "=Mónaco" }),
		).toMatchObject({ edition: "heavy-rain", circuit: "Mónaco" });
	});

	test("other games ignore edition and circuit", () => {
		const result = validatePlay({
			...base,
			game: "Catan",
			bggId: 13,
			edition: "base",
			circuit: "x",
		});
		expect([result.edition, result.circuit]).toEqual([undefined, undefined]);
	});
});
