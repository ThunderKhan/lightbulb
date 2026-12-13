import { z } from "zod";

export const topicSchema = z.enum(["free-fall", "gradient-descent"]);
export const parametersSchema = z.object({
  massA: z.number().min(.1).max(100), massB: z.number().min(.1).max(100),
  height: z.number().min(0).max(100), rate: z.number().min(0).max(1.5),
  x: z.number().min(-5).max(5), steps: z.number().int().min(1).max(20),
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
]);
export const versionSchema = z.number().int().nonnegative();
export const idSchema = z.string().uuid();
