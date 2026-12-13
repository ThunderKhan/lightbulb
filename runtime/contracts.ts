import { z } from "zod";
import { parameterSpecs, type Parameters } from "./lesson";
const numeric = (key: keyof Parameters) => z.number().min(parameterSpecs[key][1]).max(parameterSpecs[key][2]);

export const topicSchema = z.enum(["free-fall", "gradient-descent"]);
export const parametersSchema = z.object({
  massA: numeric("massA"), massB: numeric("massB"),
  height: numeric("height"), rate: numeric("rate"),
  x: numeric("x"), steps: numeric("steps").int(),
}).strict();
const text = z.string().trim().min(1).max(1000);
const answer = z.number().int().min(0).max(2);
export const actionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("reason"), text }).strict(),
  z.object({ type: z.literal("predict"), answer }).strict(),
  z.object({ type: z.literal("set"), parameters: parametersSchema }).strict(),
  z.object({ type: z.literal("reset") }).strict(),
  z.object({ type: z.literal("observe") }).strict(),
  z.object({ type: z.literal("explain"), text }).strict(),
  z.object({ type: z.literal("transfer"), answer }).strict(),
  z.object({ type: z.literal("retry") }).strict(),
  z.object({ type: z.literal("end") }).strict(),
]);
export const versionSchema = z.number().int().nonnegative();
export const idSchema = z.string().uuid();
