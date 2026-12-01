import { describe, expect, test } from "bun:test";
import { todayLocal } from "./date";
import { decodeEntities, slugify } from "./text";

describe("text", () => {
	test("decodes the entities BGG sends", () => {
		expect(decodeEntities("It&#039;s a Wonderful World")).toBe(
			"It's a Wonderful World",
		);
		expect(decodeEntities("Tom &amp; Jerry &unknown;")).toBe(
			"Tom & Jerry &unknown;",
		);
	});

	test("makes URL-safe slugs from punctuated titles", () => {
		expect(slugify("Dune: Imperium – Uprising")).toBe("dune-imperium-uprising");
		expect(slugify("Heat: Pedal to the Metal")).toBe("heat-pedal-to-the-metal");
	});
});

test("today is the local calendar day, even late at night", () => {
	expect(todayLocal(new Date(2026, 10, 30, 23, 30))).toBe("2026-11-30");
});
