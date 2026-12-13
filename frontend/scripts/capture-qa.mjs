import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const base = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const reports = [];
for (const [width, height] of [
  [1440, 900],
  [1920, 1080],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [375, 812],
  [320, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('[data-stage="3"]').waitFor({ state: "visible" });
  await page.locator("[data-rotator]").hover();
  await page.waitForTimeout(1850);
  await page.screenshot({
    path: `docs/qa/championeffect/home-${width}x${height}-top.png`,
  });
  for (
    let y = 0;
    y <
    Math.ceil((await page.evaluate(() => document.body.scrollHeight)) / 500);
    y++
  ) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(300);
  }
  await page.mouse.wheel(0, -20000);
  await page.waitForTimeout(900);
  await page.screenshot({
    path: `docs/qa/championeffect/home-${width}x${height}-full.png`,
    fullPage: true,
  });
  reports.push({
    width,
    height,
    errors,
    overflow: await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    sections: await page.locator("section").evaluateAll((elements) =>
      elements.map((e) => ({
        id: e.id,
        y: e.getBoundingClientRect().top + scrollY,
        height: e.getBoundingClientRect().height,
      })),
    ),
    broken: await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
      ),
  });
  await page.close();
}
await fs.writeFile(
  "docs/qa/championeffect/render-metrics.json",
  JSON.stringify(reports, null, 2),
);
console.log(
  reports.map((r) => ({
    width: r.width,
    errors: r.errors,
    overflow: r.overflow,
    broken: r.broken,
  })),
);
await browser.close();
