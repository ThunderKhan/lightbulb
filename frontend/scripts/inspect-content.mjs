import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  ignoreHTTPSErrors: true,
  viewport: { width: 1440, height: 900 },
});
await p.goto("https://championeffect.com/", { waitUntil: "domcontentloaded" });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(1200);
const data = await p.evaluate(() => ({
  text: document.body.innerText,
  links: [...document.querySelectorAll("a")].map((a) => ({
    text: a.innerText,
    url: a.href,
  })),
  sections: [...document.querySelectorAll("section")].map((e) => ({
    id: e.id,
    cls: e.className,
    text: e.innerText,
    html: e.outerHTML,
    rect: e.getBoundingClientRect().toJSON(),
    style: (() => {
      const s = getComputedStyle(e);
      return {
        padding: s.padding,
        margin: s.margin,
        background: s.background,
        color: s.color,
      };
    })(),
  })),
  buttons: [...document.querySelectorAll("button")].map((e) => ({
    text: e.innerText,
    aria: e.getAttribute("aria-label"),
    html: e.outerHTML,
  })),
  svg: [...document.querySelectorAll("svg")].map((e) => ({
    html: e.outerHTML,
    rect: e.getBoundingClientRect().toJSON(),
  })),
}));
await fs.writeFile(
  "docs/research/championeffect/source-content.json",
  JSON.stringify(data, null, 2),
);
console.log(
  data.sections.map((s) => ({
    id: s.id,
    cls: s.cls,
    text: s.text.slice(0, 300),
    rect: s.rect,
  })),
);
console.log(data.links);
await b.close();
