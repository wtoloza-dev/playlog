import { describe, expect, test } from "bun:test";
import { canSortByScore, move, sortByScore } from "./domain/ranking";
import { validatePlay } from "./domain/validate";

const valid = {
	date: "2026-11-30",
	game: "Catan",
	bggId: 13,
	createdBy: "someone@example.com",
	players: [{ name: "Will", score: 10 }, { name: "Jess" }],
};

describe("validatePlay", () => {
	test("accepts a normal play", () => {
		expect(validatePlay(valid).players).toHaveLength(2);
	});

	test("never lets text start a sheet formula", () => {
		const result = validatePlay({ ...valid, game: '=IMPORTXML("x")' });
		expect(result.game).toBe('IMPORTXML("x")');
	});

	test.each([
		[{ date: "2026-02-30" }],
		[{ game: " " }],
		[{ players: [{ name: "Will" }] }],
		[{ players: [{ name: "Will" }, { name: "will" }] }],
		[{ players: "nope" }],
	])("rejects %p", (change) => {
		expect(() => validatePlay({ ...valid, ...change })).toThrow();
	});
});

describe("ranking", () => {
	const players = [
		{ name: "A", score: "5" },
		{ name: "B", score: "9" },
	];

	test("moves and sorts without mutating", () => {
		expect(move(players, 1, -1).map((p) => p.name)).toEqual(["B", "A"]);
		expect(move(players, 0, -1)).toBe(players);
		expect(canSortByScore(players)).toBe(true);
		expect(canSortByScore(sortByScore(players))).toBe(false);
		expect(players[0].name).toBe("A");
	});
});
