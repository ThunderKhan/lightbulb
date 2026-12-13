import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

function routes(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? routes(path) : [path.replaceAll("\\", "/")];
  });
}

test("only the independent health and readiness API handlers exist in active app", () => {
  assert.deepEqual(routes("app/api").filter(p => p.endsWith("/route.ts")).sort(),
    ["app/api/health/route.ts", "app/api/ready/route.ts"]);
});

test("reference folders do not enter root TypeScript include", () => {
  const config = JSON.parse(readFileSync("tsconfig.json", "utf8"));
  for (const reference of ["src", "frontend", ".agents"]) {
    assert.ok(config.exclude.includes(reference));
    assert.ok(!config.include.some(path => path.startsWith(reference + "/")));
  }
  assert.ok(!config.include.includes("**/*.ts"));
});

test("legacy public assets not present at served paths", () => {
  assert.ok(!existsSync("public/minerva-logo.png"));
  assert.ok(!existsSync("public/avatar-preview.mp4"));
});

test("only new migrations are selected", () => {
  const script = readFileSync("runtime/migrate.mjs", "utf8");
  assert.match(script, /new URL\("\.\/migrations\//);
  assert.doesNotMatch(script, /src\/db|\.\.\/drizzle/);
});
