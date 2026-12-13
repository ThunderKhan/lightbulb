import content from "./content.json";
export type WalkTarget = "q4" | "ask" | "box" | "send" | "review";
export const walkSequence = [
  { who: "coach", line: "share", hold: 2600 },
  { who: "marco", line: "ready", hold: 1300 },
  { who: "coach", line: "q4", target: "q4" },
  { who: "marco", line: "in" },
  { who: "coach", line: "ask", target: "ask" },
  { who: "coach", line: "box", target: "box" },
  { who: "marco", line: "likeThis" },
  { who: "coach", line: "send", target: "send" },
  { who: "marco", line: "wow" },
  { who: "coach", line: "review", target: "review" },
  { who: "marco", line: "thanks" },
] as const;
export type WalkEvent = {
  at: number;
  kind:
    "reset" | "speak" | "highlight" | "cursor" | "click" | "type" | "silence";
  index?: number;
  target?: WalkTarget;
  characters?: number;
};
export function buildWalkSchedule() {
  const events: WalkEvent[] = [{ at: 0, kind: "reset" }];
  let at = 600;
  walkSequence.forEach((step, index) => {
    events.push({ at, kind: "speak", index });
    const action = "target" in step ? step.target : null;
    const line = content.coachLanding.walk.lines[step.line];
    const hold =
      "hold" in step
        ? step.hold
        : Math.max(1400, 900 + 55 * line.length) + (action ? 400 : 0);
    let spent = 0;
    if (action) {
      events.push(
        { at: at + 500, kind: "highlight", target: action },
        { at: at + 850, kind: "cursor", target: action },
        { at: at + 1750, kind: "click", target: action },
      );
      spent = 1750;
      if (action === "box") {
        for (let i = 1; i <= content.coachLanding.walk.typed.length; i++)
          events.push({
            at: at + 1750 + (i - 1) * 24,
            kind: "type",
            characters: i,
          });
        spent += 24 * content.coachLanding.walk.typed.length;
      }
    }
    at += spent + Math.max(400, hold - spent);
    events.push({ at, kind: "silence" });
    at += 220;
  });
  return { events, duration: at + 1500 };
}
