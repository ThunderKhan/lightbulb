// CDP screencast records observed frames without requiring Playwright's ffmpeg download.
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import { spawnSync } from "node:child_process";
const name = process.argv[2] || "source";
const url =
  name === "source"
    ? "https://championeffect.com/"
    : process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100";
const dir = `work/motion-${name}`;
await fs.mkdir(dir, { recursive: true });
await fs.mkdir("docs/qa/championeffect/motion", { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  viewport: { width: 1440, height: 900 },
  ignoreHTTPSErrors: true,
});
await p.goto(url);
await p.evaluate(() => document.fonts.ready);
await p.mouse.wheel(0, 1100);
const c = await p.context().newCDPSession(p);
let count = 0;
const writes = [];
let last = 0;
const timings = [];
c.on("Page.screencastFrame", (event) => {
  void c.send("Page.screencastFrameAck", { sessionId: event.sessionId });
  const now = Date.now();
  if (now - last < 190) return;
  last = now;
  timings.push({ frame: count, timestamp: now });
  writes.push(
    fs.writeFile(
      `${dir}/${String(count++).padStart(5, "0")}.jpg`,
      Buffer.from(event.data, "base64"),
    ),
  );
});
await c.send("Page.startScreencast", {
  format: "jpeg",
  quality: 65,
  maxWidth: 960,
  maxHeight: 600,
  everyNthFrame: 2,
});
await p.waitForTimeout(30000);
await c.send("Page.stopScreencast");
await Promise.all(writes);
await fs.writeFile(
  `docs/qa/championeffect/motion/${name}-frame-times.json`,
  JSON.stringify(timings),
);
await b.close();
const result = spawnSync(
  "ffmpeg",
  [
    "-y",
    "-framerate",
    "5",
    "-i",
    `${dir}/%05d.jpg`,
    "-c:v",
    "libvpx-vp9",
    "-crf",
    "38",
    "-b:v",
    "0",
    `docs/qa/championeffect/motion/${name}-walk.webm`,
  ],
  { encoding: "utf8" },
);
if (result.status !== 0) throw Error(result.stderr);
console.log({
  name,
  frames: count,
  limitation:
    "CDP variable sampling encoded at 5fps; refer to timestamps for real timing. Not a synchronized pixel benchmark.",
});
