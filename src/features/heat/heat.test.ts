import { describe, expect, test } from "bun:test";
import type { Play } from "@/features/plays/shared/domain/types";
import { validatePlay } from "@/features/plays/views/create/domain/validate";
import { computeTournament, pointsFor } from "./domain/computeTournament";

function race(
	id: string,
	order: string[],
	circuit?: Play["circuit"],
	game = "Heat: Pedal to the Metal",
): Play {
	return {
		id,
		game,
		bggId: game.startsWith("Heat") ? 366013 : 13,
		date: "2027-03-01",
		circuit,
		players: order.map((name, i) => ({ name, position: i + 1 })),
	};
}

describe("points", () => {
	test("F1 scale, and nothing past tenth", () => {
		expect([1, 2, 3, 6, 10, 11].map(pointsFor)).toEqual([25, 18, 15, 8, 1, 0]);
	});
});

describe("championship", () => {
	// Newest first.
	const plays = [
		race("4", ["Will", "Jess"], "spain"),
		race("3", ["Jess", "Will", "Ivan"], "japan"),
		race("2", ["Will", "Jess", "Ivan"], "usa"),
		race("1", ["Will", "Jess"]), // older play, no circuit
		race("0", ["Ivan", "Will"], "usa", "Catan"), // not Heat
	];
	const { races, standings, circuits } = computeTournament(plays);

	test("only Heat plays on a circuit are races", () => {
		expect(races.map((r) => r.id)).toEqual(["4", "3", "2"]);
	});

	test("one table adds every circuit, whatever the box", () => {
		expect(standings.map((s) => [s.name, s.points, s.wins, s.rank])).toEqual([
			["Will", 25 + 18 + 25, 2, 1],
			["Jess", 18 + 25 + 18, 1, 2],
			["Ivan", 15 + 15, 0, 3],
		]);
	});

	test("every circuit we own is listed, raced or not", () => {
		expect(circuits).toHaveLength(8);
		expect(circuits.find((c) => c.id === "japan")).toMatchObject({
			races: 1,
			lastWinner: "Jess",
			set: "heavy-rain",
		});
		expect(circuits.find((c) => c.id === "italy")).toMatchObject({ races: 0 });
		expect(circuits.find((c) => c.id === "italy")?.lastWinner).toBeUndefined();
	});

	test("the latest winner of a circuit is the newest race", () => {
		const twice = computeTournament([
			race("b", ["Jess", "Will"], "usa"),
			race("a", ["Will", "Jess"], "usa"),
		]).circuits.find((c) => c.id === "usa");
		expect(twice).toMatchObject({ races: 2, lastWinner: "Jess" });
	});

	test("a tie on every tiebreaker shares the rank", () => {
		const tied = computeTournament([
			race("a", ["Will", "Jess"], "usa"),
			race("b", ["Jess", "Will"], "italy"),
		]).standings;
		expect(tied.map((s) => s.rank)).toEqual([1, 1]);
	});

	test("three-way tie on points, wins and podiums", () => {
		const { standings: all } = computeTournament([
			race("a", ["Will", "Jess", "Ivan"], "usa"),
			race("b", ["Ivan", "Will", "Jess"], "usa"),
			race("c", ["Jess", "Ivan", "Will"], "usa"),
		]);
		expect(all.map((s) => s.points)).toEqual([58, 58, 58]);
		expect(all.map((s) => s.rank)).toEqual([1, 1, 1]);
	});

	test("wins break a tie on points, even against more podiums", () => {
		const { standings: all } = computeTournament([
			race("a", ["Will", "Jess", "A", "B", "C", "D"], "usa"),
			race("b", ["E", "F", "Jess", "G", "H", "Will"], "italy"),
		]);
		const will = all.find((s) => s.name === "Will");
		const jess = all.find((s) => s.name === "Jess");
		expect([will?.points, jess?.points]).toEqual([33, 33]);
		expect([will?.podiums, jess?.podiums]).toEqual([1, 2]);
		expect(will?.rank).toBeLessThan(jess?.rank ?? 0);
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

	test("needs a known circuit", () => {
		expect(() => validatePlay(base)).toThrow("Elige la pista de Heat.");
		expect(() => validatePlay({ ...base, circuit: "narnia" })).toThrow();
	});

	test("keeps the circuit", () => {
		expect(validatePlay({ ...base, circuit: "mexico" }).circuit).toBe("mexico");
	});

	test("other games ignore the circuit", () => {
		const result = validatePlay({
			...base,
			game: "Catan",
			bggId: 13,
			circuit: "spain",
		});
		expect(result.circuit).toBeUndefined();
	});
});
