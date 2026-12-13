import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const root = "docs/qa/championeffect/motion";
await fs.mkdir(root, { recursive: true });
const contexts = [];
for (const [name, url] of [
  ["source", "https://championeffect.com/"],
  ["local", process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100"],
]) {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
  });
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1800);
  await p.mouse.wheel(0, 1100);
  contexts.push({ name, p, start: Date.now() });
}
for (const elapsed of [0, 8000, 18000, 30000])
  for (const { name, p, start } of contexts) {
    const wait = elapsed - (Date.now() - start);
    if (wait > 0) await p.waitForTimeout(wait);
    await p.screenshot({ path: `${root}/${name}-walk-${elapsed}ms.png` });
  }
for (const { name, p } of contexts) {
  await p.mouse.wheel(0, 2100);
  await p.waitForTimeout(900);
  await p.mouse.wheel(0, -2100);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${root}/${name}-reverse-scroll.png` });
}
await browser.close();
