import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const entry =
  "Midnight Chili-Jam Cheddar Melt: Toast 1 slice of sourdough until deep golden and crisp at the edges. While piping hot, spread 1 teaspoon butter edge to edge, then 1 tablespoon strawberry jam in a thin glossy layer. Blanket with 1/3 cup finely grated sharp cheddar, cover with an inverted plate for 1 minute until molten and slumped, then finish with a final 1/2-teaspoon dot of jam and a pinch of chili flakes. Eat at once for shattering crunch, salty cheese pull, sweet jam warmth, and a slow chili glow in every bite.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
