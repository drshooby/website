import { describe, expect, test } from "bun:test";
import { SETTLED, entrancePose } from "./entrance";

describe("entrancePose", () => {
  test("a first visit starts out of sight, a quarter turn off", () => {
    expect(entrancePose(0, true)).toEqual({ drop: 1, turn: 1 });
  });

  test("a return visit rises without turning", () => {
    for (const t of [0, 0.3, 0.6, 1]) expect(entrancePose(t, false).turn).toBe(0);
    expect(entrancePose(0, false).drop).toBe(1);
  });

  test("both end exactly settled, also past the end", () => {
    for (const turns of [true, false]) for (const t of [1, 1.2]) expect(entrancePose(t, turns)).toEqual(SETTLED);
  });

  test("only ever moves toward rest, and the turn lands last", () => {
    let last = entrancePose(0, true);
    for (let t = 0.01; t <= 1; t += 0.01) {
      const p = entrancePose(t, true);
      expect(p.drop).toBeLessThanOrEqual(last.drop);
      expect(p.turn).toBeLessThanOrEqual(last.turn);
      expect(p.turn).toBeGreaterThanOrEqual(p.drop);
      last = p;
    }
  });
});
