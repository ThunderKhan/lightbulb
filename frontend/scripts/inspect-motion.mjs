import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const out = "docs/design-references/championeffect/motion";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({
  ignoreHTTPSErrors: true,
  viewport: { width: 1440, height: 900 },
});
await page.goto("https://championeffect.com/", {
  waitUntil: "domcontentloaded",
});
await page.waitForTimeout(1200);
const structure = await page.evaluate(() => ({
  text: document.body.innerText,
  sections: [...document.querySelectorAll("main>*,section")].map((e) => ({
    tag: e.tagName,
    id: e.id,
    cls: e.className,
    text: e.innerText.slice(0, 120),
    html: e.outerHTML.slice(0, 500),
  })),
  buttons: [...document.querySelectorAll("button")].map((e) => ({
    text: e.innerText,
    cls: e.className,
    aria: e.getAttribute("aria-label"),
    html: e.outerHTML.slice(0, 500),
  })),
  animations: document.getAnimations().map((a) => ({
    target: a.effect.target.outerHTML.slice(0, 500),
    timing: a.effect.getTiming(),
    frames: a.effect.getKeyframes(),
  })),
  scripts: [...document.scripts].map((s) => s.src).filter(Boolean),
  globals: [
    "gsap",
    "ScrollTrigger",
    "lenis",
    "Swiper",
    "lottie",
    "Rive",
  ].filter((x) => window[x]),
  root: document.documentElement.className,
}));
await fs.writeFile(out + "/structure.json", JSON.stringify(structure, null, 2));
console.log(
  JSON.stringify(
    {
      sections: structure.sections,
      buttons: structure.buttons,
      animations: structure.animations,
      globals: structure.globals,
    },
    null,
    2,
  ),
);
await browser.close();
