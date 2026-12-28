// The entrance's motion, as pure math: where the piazza is, `t` (0..1) of
// the way through the descent. It starts out of sight below the frame and,
// on a first visit, a quarter turn out of line; it rises and turns in one
// movement, and the turn lands last, so the impossible paths click together
// as the piazza comes to rest. That is the whole game in one gesture.

export interface EntrancePose {
  drop: number; // 1 = just out of sight below the frame, 0 = in place
  turn: number; // quarter turns still to go
}

export const SETTLED: EntrancePose = { drop: 0, turn: 0 };

const RISE_ENDS = 0.85; // of the descent; the turn starts late and ends at 1
const TURN_STARTS = 0.15;

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function entrancePose(t: number, turns: boolean): EntrancePose {
  if (!turns) return { drop: 1 - easeInOut(clamp01(t)), turn: 0 };
  return {
    drop: 1 - easeInOut(clamp01(t / RISE_ENDS)),
    turn: 1 - easeInOut(clamp01((t - TURN_STARTS) / (1 - TURN_STARTS))),
  };
}
