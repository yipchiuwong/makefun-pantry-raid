import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Midnight Soy-Butter Noodles (serves 1, 10 minutes)\nIngredients: 90 g instant noodles or spaghetti, 15 g butter, 10 g soy sauce, 5 g sugar, 2 g chili flakes, 1 egg, 30 g frozen peas or any frozen veg, 5 g sesame oil if you have it.\nMethod: 1) Boil noodles in 500 g water until just tender; save 60 g of the cooking water, drain. 2) Melt butter in the same pot on low, stir in soy sauce, sugar and chili flakes 30 seconds until glossy. 3) Add noodles, peas and saved water; toss 1 minute so the sauce coats every strand. 4) Push noodles aside, crack in the egg, scramble 30 seconds, fold through. Finish with sesame oil.\nPro tip: the starchy noodle water is the sauce - skip it and you get oily noodles; use it and the butter-soy clings like a restaurant glaze.";
writeFileSync(out + "/entry.txt", entry + "\n");
