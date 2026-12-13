import type { NextRequest } from "next/server";
import { z } from "zod";
import { actionSchema, idSchema, versionSchema } from "@/contracts";
import { body, sameOrigin, guest, owner, json, fail } from "@/http";
import { getLesson, changeLesson, removeLesson } from "@/db/lessons";

type Context = { params: Promise<{ id: string }> };
async function identity(request: NextRequest, context: Context) {
  const token = guest(request), id = (await context.params).id;
  return token && idSchema.safeParse(id).success ? { hash: owner(token), id } : null;
}
export async function GET(request: NextRequest, context: Context) {
  const who = await identity(request,context);
  if (!who) return fail("Lesson not found.", 404);
  try { const lesson = await getLesson(who.hash,who.id); return lesson ? json(lesson) : fail("Lesson not found.",404); }
  catch { return fail("Local database unavailable.",503); }
}
export async function PATCH(request: NextRequest, context: Context) {
  if (!sameOrigin(request)) return fail("Origin rejected.",403);
  const who = await identity(request,context);
  if (!who) return fail("Lesson not found.",404);
  const input = z.object({ version: versionSchema, action: actionSchema }).strict().safeParse(await body(request).catch(() => null));
  if (!input.success) return fail("Invalid lesson action.",400);
  try {
    const result = await changeLesson(who.hash,who.id,input.data.version,input.data.action);
    return result.status === 200 ? json(result.lesson) : fail(result.status === 409 ? "Lesson changed; reload and retry." : result.status === 404 ? "Lesson not found." : "Action not available in this phase.",result.status);
  } catch { return fail("Local database unavailable.",503); }
}
export async function DELETE(request: NextRequest, context: Context) {
  if (!sameOrigin(request)) return fail("Origin rejected.",403);
  const who = await identity(request,context);
  if (!who) return fail("Lesson not found.",404);
  try { return await removeLesson(who.hash,who.id) ? json({ deleted: true }) : fail("Lesson not found.",404); }
  catch { return fail("Local database unavailable.",503); }
}
