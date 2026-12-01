import { expect, test } from "bun:test";
import { parseItems, rankResults } from "./bgg";

const xml = `<items>
	<item type="boardgame" id="2"><name type="primary" value="Catan Junior"/><yearpublished value="2012"/></item>
	<item type="boardgame" id="1"><thumbnail>t.png</thumbnail><name type="alternate" value="Siedler"/><name type="primary" value="Catan"/></item>
	<item type="boardgame" id="3"><name type="primary" value="It&amp;#039;s Catan"/></item>
	<item type="boardgame" id="1"><name type="primary" value="Catan"/></item>
</items>`;

test("parses names, covers and removes duplicates", () => {
	const games = parseItems(xml);
	expect(games.map((g) => g.name)).toEqual([
		"Catan Junior",
		"Catan",
		"It's Catan",
	]);
	expect(games[1].thumbnailUrl).toBe("t.png");
	expect(rankResults(games, "catan").map((g) => g.id)).toEqual([1, 2, 3]);
});
