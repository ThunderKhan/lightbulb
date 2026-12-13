import { chromium } from "@playwright/test";
import fs from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const results = [];
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  const shots = [];
  for (const [name, url] of [
    ["source", "https://championeffect.com/"],
    ["local", process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100"],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
      ignoreHTTPSErrors: true,
    });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1800);
    const path = `docs/qa/championeffect/paired-${name}-${width}x${height}.png`;
    await page.screenshot({ path });
    shots.push(PNG.sync.read(fs.readFileSync(path)));
    await page.close();
  }
  const [a, b] = shots,
    diff = new PNG({ width, height });
  const pixels = pixelmatch(a.data, b.data, diff.data, width, height, {
    threshold: 0.15,
  });
  fs.writeFileSync(
    `docs/qa/championeffect/paired-diff-${width}x${height}.png`,
    PNG.sync.write(diff),
  );
  results.push({
    width,
    height,
    pixels,
    percent: (100 * pixels) / (width * height),
    state:
      "prefers-reduced-motion: reduce; both sales chat settled; same viewport; top only; antialiasing and modified educational booking behavior excluded from interpretation",
  });
}
await browser.close();
fs.writeFileSync(
  "docs/qa/championeffect/paired-metrics.json",
  JSON.stringify(results, null, 2),
);
console.log(results);
