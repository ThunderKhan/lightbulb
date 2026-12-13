import fs from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const dir = "public/sites/championeffect";
await fs.mkdir(dir, { recursive: true });
const d = JSON.parse(
  await fs.readFile("docs/research/championeffect/source-layout.json"),
);
const assets = [];
for (const css of d.desktop.styles.filter(
  (x) => x.startsWith("@font-face") && x.includes("U+0-FF"),
)) {
  const rel = css.match(/url\("([^\"]+)/)?.[1];
  if (rel && !assets.some((x) => x.url.endsWith(rel)))
    assets.push({
      url: "https://championeffect.com" + rel,
      local: "/sites/championeffect/" + rel.split("/").pop(),
      kind: "font",
      css,
    });
}
for (const name of [
  ...Array.from({ length: 8 }, (_, i) => "person-" + (i + 1)),
  ...[
    "founder-kevin",
    "founder-emre",
    "founder-kevin-photo",
    "founder-emre-photo",
  ],
])
  assets.push({
    url: "https://championeffect.com/landing/" + name + ".webp",
    local: "/sites/championeffect/" + name + ".webp",
    kind: "image",
  });
let i = 0;
const errors = [];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (i < assets.length) {
      const a = assets[i++];
      try {
        await run("curl", [
          "-fLsS",
          "--max-time",
          "35",
          a.url,
          "-o",
          "public" + a.local,
        ]);
      } catch (e) {
        errors.push({ url: a.url, error: e.message });
      }
    }
  }),
);
await fs.writeFile(
  "docs/research/championeffect/downloaded-assets.json",
  JSON.stringify({ assets, errors }, null, 2),
);
await fs.writeFile(
  "src/data/championeffect/assets.json",
  JSON.stringify(
    Object.fromEntries(assets.map((a) => [a.url, a.local])),
    null,
    2,
  ),
);
console.log({ assets: assets.length, errors });
