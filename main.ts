import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Golden High-Protein Donuts \u2014 1 kg flour, 24 fluffy rings.",
  "Mix: 1 kg high-protein flour, 12 g instant yeast, 120 g sugar, 16 g salt, 4 eggs (200 g), 400 ml warm milk (35\u00b0C), 80 g soft butter.",
  "1. Stir flour, yeast, sugar and salt; add eggs and milk. Rest 20 min; strong flour relaxes.",
  "2. Knead 10 min until smooth, then knead in butter 5 min until glossy, passing the windowpane test.",
  "3. Cover; proof 60-90 min until doubled.",
  "4. Roll 1.5 cm thick, cut rings; proof 30-40 min until puffy.",
  "5. Fry at 170\u00b0C, 60-90 seconds a side, until deep golden; drain 2 min.",
  "Toppings: (a) Vanilla glaze \u2014 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (b) Cinnamon sugar \u2014 100 g sugar + 2 tsp cinnamon; toss warm donuts in it.",
  "Tips: Keep oil at 170\u00b0C \u2014 cooler oil soaks in and turns greasy, hotter oil browns raw centres. Poke-test the second rise: a dent springing back slowly means ready; over-proofed rings collapse. Cool 5 min before glazing; store airtight to stay soft 2 days.",
].join("\n");

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} chars, must be 1-1000`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars to ${join(outDir, "entry.txt")}`);
