/** Phases of the wall scene as fractions of its scroll distance. Kept apart so the page never bundles the 3D library with it. */
export const TIMELINE = {
  lay: [0.05, 0.25],
  level: [0.27, 0.36],
  flips: [
    [0.37, 0.48],
    [0.56, 0.67],
    [0.75, 0.86],
  ],
} as const;
