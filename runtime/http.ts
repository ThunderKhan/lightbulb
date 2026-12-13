import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const cookie = "lb_guest";
export function guest(request: NextRequest) {
  const token = request.cookies.get(cookie)?.value;
  return token && /^[a-f0-9]{64}$/.test(token) ? token : null;
}
export const newGuest = () => randomBytes(32).toString("hex");
export const owner = (token: string) => createHash("sha256").update(token).digest("hex");
export function withGuest(response: NextResponse, token: string) {
  response.cookies.set(cookie, token, { httpOnly: true, sameSite: "strict", secure: process.env.APP_ORIGIN?.startsWith("https:") ?? false, path: "/", maxAge: 7 * 86400 });
  return response;
}
export function json(value: unknown, status = 200) {
  return NextResponse.json(value, { status, headers: { "Cache-Control": "no-store" } });
}
export const fail = (message: string, status: number) => json({ error: message }, status);
export function sameOrigin(request: Request) {
  return request.headers.get("origin") === (process.env.APP_ORIGIN || "http://127.0.0.1:3000");
}
// Limit actual bytes, not merely caller-provided Content-Length.
export async function body(request: Request): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" || !request.body)
    throw new Error("Expected JSON");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0, value = "";
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      size += chunk.byteLength;
      if (size > 8192) { await reader.cancel(); throw new Error("Body too large"); }
      value += decoder.decode(chunk, { stream: true });
    }
    return JSON.parse(value + decoder.decode());
  } finally { reader.releaseLock(); }
}
// Local-only bound; production needs a shared rate limiter.
let windowStart = 0, requests = 0;
export function allowCreate() {
  const now = Date.now();
  if (now - windowStart >= 60000) { windowStart = now; requests = 0; }
  return ++requests <= 30;
}

let hourStart=0, aiCalls=0;
export function allowAI() {
  const now=Date.now();
  if(now-hourStart>=3600000){hourStart=now;aiCalls=0;}
  return ++aiCalls<=30;
}
