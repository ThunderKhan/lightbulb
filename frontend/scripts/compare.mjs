import fs from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
const results = [];
for (const size of [
  "1440x900",
  "1920x1080",
  "1280x800",
  "1024x768",
  "768x1024",
  "390x844",
  "375x812",
  "320x844",
]) {
  const a = PNG.sync.read(
      fs.readFileSync(
        `docs/design-references/championeffect/layout/home-${size}-top.png`,
      ),
    ),
    b = PNG.sync.read(
      fs.readFileSync(`docs/qa/championeffect/home-${size}-top.png`),
    );
  const diff = new PNG({ width: a.width, height: a.height });
  const count = pixelmatch(a.data, b.data, diff.data, a.width, a.height, {
    threshold: 0.15,
  });
  fs.writeFileSync(
    `docs/qa/championeffect/diff-${size}.png`,
    PNG.sync.write(diff),
  );
  results.push({
    size,
    pixels: count,
    percent: (100 * count) / (a.width * a.height),
    limitation:
      "Independent capture timing; role/chat animation phases differ. Measures layout plus state differences, not fidelity alone.",
  });
}
fs.writeFileSync(
  "docs/qa/championeffect/pixel-differences.json",
  JSON.stringify(results, null, 2),
);
console.log(results);
