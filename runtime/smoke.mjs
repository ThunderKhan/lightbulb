// Run against a local reviewed Compose instance, never against production.
import assert from "node:assert/strict";
const origin = "http://127.0.0.1:3000";
async function request(path, method = "GET") {
  return fetch(origin + path, { method, signal: AbortSignal.timeout(6000), redirect: "manual" });
}
const expectNotReady = process.argv.includes("--expect-not-ready");
const health = await request("/api/health");
assert.equal(health.status, 200);
assert.deepEqual(await health.json(), { status: "ok" });
const ready = await request("/api/ready");
assert.equal(ready.status, expectNotReady ? 503 : 200);
assert.deepEqual(await ready.json(), { status: expectNotReady ? "not_ready" : "ready" });
const legacy = ["children", "heygen/token", "learning-plans", "progress", "recall/bot",
  "recall/webhook", "search", "session", "session/summary", "tutor/plan", "tutor/respond", "zoom/token"];
for (const path of legacy) {
  for (const method of ["GET", "POST", "PATCH"]) {
    assert.equal((await request("/api/" + path, method)).status, 404, method + " " + path);
  }
}
for (const asset of ["/minerva-logo.png", "/avatar-preview.mp4"]) {
  assert.equal((await request(asset)).status, 404, asset);
}
assert.equal((await request("/")).status, 200);
console.log("PASS: home, liveness, readiness, legacy route and asset isolation");
