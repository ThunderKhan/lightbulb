import { randomUUID } from "node:crypto";
import { database } from "./pool";
import { initialLesson, reduceLesson, type Topic, type Lesson, type Action } from "../lesson";

export type RecordLesson = { id: string; state: Lesson; version: number };
const fields = "id,state,version";
export async function createLesson(hash: string, topic: Topic) {
  const db = database();
  await db.query("DELETE FROM lightbulb_lessons WHERE expires_at <= now()");
  const result = await db.query<RecordLesson>(
    "INSERT INTO lightbulb_lessons(id,owner_hash,state) VALUES($1,$2,$3) RETURNING " + fields,
    [randomUUID(), hash, JSON.stringify(initialLesson(topic))]);
  return result.rows[0];
}
export async function getLesson(hash: string, id: string) {
  const result = await database().query<RecordLesson>(
    "SELECT " + fields + " FROM lightbulb_lessons WHERE id=$1 AND owner_hash=$2 AND expires_at>now()", [id, hash]);
  return result.rows[0] ?? null;
}
export async function changeLesson(hash: string, id: string, version: number, action: Action) {
  const s = await getLesson(hash,id);
  if (!s) return { status: 404 } as const;
  if (s.version !== version) return { status: 409 } as const;
  const next = reduceLesson(s.state,action);
  if (!next) return { status: 400 } as const;
  const result = await database().query<RecordLesson>(
    "UPDATE lightbulb_lessons SET state=$4, version=version+1 WHERE id=$1 AND owner_hash=$2 AND version=$3 AND expires_at>now() RETURNING " + fields,
    [id,hash,version,JSON.stringify(next)]);
  return result.rows[0] ? { status: 200, lesson: result.rows[0] } as const : { status: 409 } as const;
}
export async function removeLesson(hash: string, id: string) {
  const result = await database().query("DELETE FROM lightbulb_lessons WHERE id=$1 AND owner_hash=$2", [id,hash]);
  return result.rowCount === 1;
}
export async function reserveTurn(hash: string, id: string, version: number) {
  const result = await database().query<RecordLesson>(
    "UPDATE lightbulb_lessons SET turns=turns+1,last_turn=now() WHERE id=$1 AND owner_hash=$2 AND version=$3 AND expires_at>now() AND turns<20 AND (last_turn IS NULL OR last_turn<now()-interval '3 seconds') RETURNING " + fields,
    [id,hash,version]);
  return result.rows[0] ?? null;
}
