/* How far each scene is held and how long each passage lasts, in screen heights. */
export const HOLD = [1.2, 1, 0.85, 0.85, 0.85, 0.75, 0.8, 1, 1.1, 0.45] as const;
export const MOVE = [0.6, 0.55, 0.6, 0.55, 0.5, 0.6, 0.6, 0.65, 0.6] as const;
export const SCENES = HOLD.length;

const starts: number[] = [];
let sum = 0;
HOLD.forEach((h, i) => {
  starts.push(sum);
  sum += h + (MOVE[i] ?? 0);
});
/** Scroll distance of the whole film, in screens. The section is one screen taller. */
export const LENGTH = sum;

/** Scroll position (in screens) where scene `i` is in full swing. */
export const sceneAt = (i: number) => (i === 0 ? 0 : starts[i] + 0.06);

/** Scene `i` held at `p`, or on its way to the next one with `q` > 0. */
export function locate(at: number) {
  let i = 0;
  while (i < SCENES - 1 && at >= starts[i + 1]) i++;
  const inside = at - starts[i];
  const p = Math.min(1, Math.max(0, inside / HOLD[i]));
  const q = i < SCENES - 1 ? Math.min(1, Math.max(0, (inside - HOLD[i]) / MOVE[i])) : 0;
  return { i, p, q };
}
