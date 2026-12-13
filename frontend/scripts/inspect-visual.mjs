import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import crypto from "node:crypto";
const out = "docs/design-references/championeffect/layout";
await fs.mkdir(out, { recursive: true });
await fs.mkdir("public/sites/championeffect", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({
  ignoreHTTPSErrors: true,
  viewport: { width: 1440, height: 900 },
});
const resources = [];
page.on("response", async (r) => {
  if (["font", "image", "stylesheet"].includes(r.request().resourceType()))
    resources.push({
      url: r.url(),
      status: r.status(),
      type: r.request().resourceType(),
      contentType: r.headers()["content-type"],
    });
});
await page.goto("https://championeffect.com/", {
  waitUntil: "domcontentloaded",
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);
const detailed = await page.evaluate(() => {
  const rect = (e) => {
    const r = e.getBoundingClientRect(),
      s = getComputedStyle(e);
    return {
      tag: e.tagName,
      cls: e.className,
      id: e.id,
      text: e.innerText?.slice(0, 2000),
      rect: { x: r.x, y: r.y, width: r.width, height: r.height },
      style: {
        font: s.font,
        fontFamily: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing,
        color: s.color,
        background: s.background,
        display: s.display,
        position: s.position,
        padding: s.padding,
        margin: s.margin,
        gap: s.gap,
        border: s.border,
        borderRadius: s.borderRadius,
        boxShadow: s.boxShadow,
        maxWidth: s.maxWidth,
        gridTemplateColumns: s.gridTemplateColumns,
        overflow: s.overflow,
      },
    };
  };
  return {
    url: location.href,
    title: document.title,
    text: document.body.innerText,
    body: rect(document.body),
    headings: [...document.querySelectorAll("h1,h2,h3,h4")].map(rect),
    sections: [
      ...document.querySelectorAll("header,main>*,section,footer"),
    ].map(rect),
    images: [...document.images].map((i) => ({
      url: i.currentSrc || i.src,
      src: i.src,
      srcset: i.srcset,
      alt: i.alt,
      width: i.naturalWidth,
      height: i.naturalHeight,
      rect: rect(i).rect,
      style: {
        objectFit: getComputedStyle(i).objectFit,
        objectPosition: getComputedStyle(i).objectPosition,
      },
      parent: i.parentElement.outerHTML.slice(0, 500),
    })),
    links: [...document.querySelectorAll("a[href]")].map((e) => ({
      text: e.innerText,
      href: e.href,
    })),
    fonts: [...document.fonts].map((f) => ({
      family: f.family,
      weight: f.weight,
      style: f.style,
      status: f.status,
    })),
    styles: [...document.styleSheets].flatMap((sheet) => {
      try {
        return [...sheet.cssRules]
          .filter((rule) => rule.constructor.name === "CSSFontFaceRule")
          .map((rule) => rule.cssText);
      } catch {
        return [];
      }
    }),
    svgs: [...document.querySelectorAll("svg")].map((e, i) => ({
      index: i,
      label: e.getAttribute("aria-label"),
      parent: e.parentElement.className,
      html: e.outerHTML,
      rect: rect(e).rect,
    })),
    controls: [...document.querySelectorAll("button")].map(rect),
  };
});
await fs.writeFile(
  "docs/research/championeffect/source-layout.json",
  JSON.stringify({ desktop: detailed, resources }, null, 2),
);
console.log(
  JSON.stringify(
    {
      headings: detailed.headings,
      body: detailed.body,
      styles: detailed.styles,
      images: detailed.images.map((i) => ({
        url: i.url,
        alt: i.alt,
        width: i.width,
        height: i.height,
      })),
      sections: detailed.sections.map((s) => ({
        tag: s.tag,
        cls: s.cls,
        text: s.text.slice(0, 100),
        rect: s.rect,
        style: s.style,
      })),
    },
    null,
    2,
  ),
);
const viewports = [
    [1440, 900],
    [1920, 1080],
    [1280, 800],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [375, 812],
    [320, 844],
  ],
  views = [];
for (const [width, height] of viewports) {
  await page.setViewportSize({ width, height });
  await page.goto("https://championeffect.com/", {
    waitUntil: "domcontentloaded",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(750);
  await page.screenshot({ path: `${out}/home-${width}x${height}-top.png` });
  const total = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  for (let y = 0; y < total; y += height * 0.75) {
    await page.mouse.wheel(0, height * 0.75);
    await page.waitForTimeout(150);
  }
  await page.screenshot({
    path: `${out}/home-${width}x${height}-full.png`,
    fullPage: true,
  });
  views.push(
    await page.evaluate(() => ({
      width: innerWidth,
      height: innerHeight,
      scrollHeight: document.documentElement.scrollHeight,
      overflow: document.documentElement.scrollWidth > innerWidth,
      headings: [...document.querySelectorAll("h1,h2,h3")].map((e) => ({
        text: e.innerText,
        font: getComputedStyle(e).font,
        letterSpacing: getComputedStyle(e).letterSpacing,
        width: e.getBoundingClientRect().width,
        height: e.getBoundingClientRect().height,
      })),
      sections: [...document.querySelectorAll("main>*,section")].map((e) => ({
        tag: e.tagName,
        cls: e.className,
        text: e.innerText.slice(0, 100),
        x: e.getBoundingClientRect().x,
        width: e.getBoundingClientRect().width,
        height: e.getBoundingClientRect().height,
        padding: getComputedStyle(e).padding,
      })),
      images: [...document.images].map((i) => ({
        url: i.currentSrc || i.src,
        src: i.src,
        alt: i.alt,
        width: i.naturalWidth,
        height: i.naturalHeight,
      })),
    })),
  );
  console.log("CAPTURED", width, height);
}
const urls = new Map();
for (const r of resources)
  if (r.status === 200 && ["font", "image"].includes(r.type))
    urls.set(r.url, r);
for (const v of views)
  for (const i of v.images)
    if (i.url && i.url.startsWith("https://championeffect.com"))
      urls.set(i.url, { url: i.url, type: "image", alt: i.alt });
const assets = [];
for (const r of urls.values()) {
  try {
    const response = await page.request.get(r.url);
    if (!response.ok()) continue;
    const buffer = await response.body(),
      type = response.headers()["content-type"] || r.contentType || "",
      ext = type.includes("woff2")
        ? "woff2"
        : type.includes("woff")
          ? "woff"
          : type.includes("svg")
            ? "svg"
            : type.includes("webp")
              ? "webp"
              : type.includes("avif")
                ? "avif"
                : type.includes("png")
                  ? "png"
                  : type.includes("jpeg")
                    ? "jpg"
                    : r.url.split(".").pop().split("?")[0];
    const name =
      crypto.createHash("sha256").update(r.url).digest("hex").slice(0, 16) +
      "." +
      ext;
    await fs.writeFile("public/sites/championeffect/" + name, buffer);
    assets.push({
      ...r,
      local: "/sites/championeffect/" + name,
      contentType: type,
      bytes: buffer.length,
    });
  } catch (e) {
    console.log("ASSET FAILED", r.url, e.message);
  }
}
for (const svg of detailed.svgs.filter(
  (s) => s.rect.width > 0 && s.rect.height > 0,
)) {
  const name = `inline-${svg.index}.svg`;
  await fs.writeFile(
    "public/sites/championeffect/" + name,
    svg.html.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'),
  );
  assets.push({
    url: `https://championeffect.com/#inline-svg-${svg.index}`,
    local: "/sites/championeffect/" + name,
    type: "inline-svg",
    label: svg.label,
    parent: svg.parent,
  });
}
await fs.writeFile(
  "docs/research/championeffect/assets.json",
  JSON.stringify(assets, null, 2),
);
await fs.writeFile(
  "docs/research/championeffect/source-layout.json",
  JSON.stringify({ desktop: detailed, viewports: views, resources }, null, 2),
);
await browser.close();
console.log("ASSETS", assets.length);
