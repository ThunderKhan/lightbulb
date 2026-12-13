import type { NextRequest } from "next/server";
import { z } from "zod";
import { topicSchema } from "@/contracts";
import { body, sameOrigin, guest, newGuest, owner, withGuest, json, fail, allowCreate } from "@/http";
import { createLesson } from "@/db/lessons";

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return fail("Origin rejected.", 403);
  if (!allowCreate()) return fail("Please wait before starting another lesson.", 429);
  const input = z.object({ topic: topicSchema, consent: z.literal(true) }).strict().safeParse(await body(request).catch(() => null));
  if (!input.success) return fail("Choose a topic and consent to local session storage.", 400);
  const token = guest(request) ?? newGuest();
  try { return withGuest(json(await createLesson(owner(token), input.data.topic), 201), token); }
  catch { return fail("Local database unavailable.", 503); }
}
