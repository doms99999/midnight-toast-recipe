import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const entry =
  "Midnight Salted-Caramel Milk Toast: Toast 1 slice of white bread until pale gold. Spread 1 teaspoon soft butter to the edges, then 2 tablespoons sweetened condensed milk in a thin, even sheet. Slide it into a dry skillet over medium heat for 60-90 seconds until the milk bubbles, turns glossy amber, and smells like warm toffee. Off the heat, shower with a pinch of flaky salt and 1/4 teaspoon cinnamon, then rest 20 seconds until the top sets with a faint crackle. Eat warm: crisp toast, crackly caramel, and a milky, salty-sweet center in every bite.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
