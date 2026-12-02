// Midnight Honey-Butter Crunch Toast — make.fun "The Midnight Toast Recipe Contest"
// Node 22, stdlib only, deterministic, no network.
// Brief compliance: one slice of sourdough + exactly 4 ordinary pantry
// ingredients (salted butter, honey, ground cinnamon, flaky sea salt),
// with quantities and steps in order, so a first-time cook gets it right.
// Writes the recipe to /output/entry.txt. Gate: UTF-8 text, 1-600 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "Midnight Honey-Butter Crunch Toast",
  "",
  "Toast one thick slice of sourdough until the edges turn dark gold and the centre stays soft. Spread 1 tablespoon of cold salted butter edge to edge, so it melts into every hole. Drizzle 1 tablespoon of runny honey in slow zigzags, dust with a pinch of cinnamon, and finish with a pinch of flaky sea salt. The salt cracks against the warm honey — that crunch is the whole point. Two minutes, one knife, no pan to wash. Eat it standing at the counter, butter on your chin, before the toast cools.",
].join("\n");

const MAX_CHARS = 600;
if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(`recipe is ${RECIPE.length} characters, gate needs 1-${MAX_CHARS}`);
}
if (!RECIPE.trim()) throw new Error("recipe must not be only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(
  `wrote /output/entry.txt (${RECIPE.length} characters, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`,
);
