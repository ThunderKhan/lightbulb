import { describe, it, expect } from "vitest";
import {
  filterUseCases,
  normalizeReelIndex,
} from "../src/data/championeffect/use-cases";
import { buildWalkSchedule } from "../src/data/championeffect/walkthrough";
describe("marketing sequences", () => {
  it("filters all 15 cases without losing categories", () => {
    expect(filterUseCases("all")).toHaveLength(15);
    expect(filterUseCases("sales").every((x) => x.job === "sales")).toBe(true);
    expect(normalizeReelIndex(31, 15)).toBe(1);
  });
  it("types the complete walkthrough text after focusing the input", () => {
    const { events, duration } = buildWalkSchedule();
    const typed = events.filter((e) => e.kind === "type");
    expect(typed.length).toBeGreaterThan(20);
    expect(typed.at(-1)?.characters).toBe(typed.length);
    expect(
      events.find((e) => e.kind === "click" && e.target === "box")!.at,
    ).toBeLessThanOrEqual(typed[0].at);
    expect(duration).toBeGreaterThan(events.at(-1)!.at);
  });
});
