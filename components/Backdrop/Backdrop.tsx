// The painting's sky and ground, behind the transparent scene canvas: the
// prototype's dusk gradient falling to a pale horizon at 64% of the height,
// ochre ground below, and a few far buildings on the horizon. They are drawn
// in "u" units (1/140 of the stage height, as in the prototype) so its
// proportions hold at any aspect ratio.
//
// Now and then (every 90s) a small train makes one 16s crossing along the
// horizon, left to right, trailing round puffs of smoke. It runs on CSS
// animations only, behind the scene canvas, and is gone under reduced motion.
//
// Atmosphere is the painting's surface over everything (canvas and
// backdrop): a faint flickering grain and the prototype's vignette.

import styles from "./Backdrop.module.css";

// An arched opening w wide and h tall, left edge at x, standing on the horizon
// or on `base`. In an evenodd path it cuts through to the sky.
const arch = (x: number, w: number, h: number, base = 0) =>
  `M${x} ${base}V${base + w / 2 - h}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}Z`;

// Two far groups, left and right of the piazza, in u with the horizon at
// y = 0: a long arcade ending in a bell tower; a low villa and, off by
// itself, a chimney. Few, each one nameable, with air between them: the
// piazza's own arches seen from a long way off.
const LEFT = [
  "M0.5 0V-4.6H27.5V0Z",
  "M0 -4.6H28V-5.1H0Z",
  ...Array.from({ length: 8 }, (_, i) => arch(1.6 + i * 3.2, 2, 3.4)),
  "M29.5 0V-8H33.5V0Z",
  "M29 -8H34V-8.5H29Z",
  arch(30.9, 1.2, 1.6, -5.6),
].join("");
const RIGHT = [
  "M0.6 0V-3.6H14.6V0Z",
  "M0 -3.6L7.6 -5.8L15.2 -3.6Z",
  ...[0, 1, 2].map((i) => arch(2.8 + i * 3.9, 1.8, 2.7)),
  "M28 0L28.4 -8.5H29.8L30.2 0Z",
  "M28.1 -8.5H30.1V-9H28.1Z",
].join("");

function City({ d, width, className }: { d: string; width: number; className: string }) {
  return (
    <svg className={className} viewBox={`0 -9 ${width} 9`} aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={d} />
    </svg>
  );
}

// The train in its own units (0.95u), drawn from its anchor x = 0 at the back
// of the cab, on the horizon y = 0, running toward +x: a cab, a boiler and a
// chimney, then two carriages. It belongs to the town, so it's drawn like it:
// one flat shape, no fittings. The windows are a row of small squares set
// high (arches there read as doorways), filled with sky rather than cut out,
// so the arcade passing behind doesn't clutter them.
const box = (x: number, w: number, top: number, base = -0.5) => `M${x} ${base}V${top}H${x + w}V${base}Z`;
const CARS = [-13.4, -6.9];
const TRAIN = [
  ...CARS.map((x) => box(x, 6, -3.3)),
  box(-7.4, 7.4, -0.95), // the couplings, one low bar
  box(0, 2.4, -3.9),
  box(2.4, 3.8, -2.7),
  box(4.8, 0.8, -4.1),
].join("");
const WINDOWS = [
  ...CARS.flatMap((x) => [0.6, 1.9, 3.2, 4.5].map((dx) => box(x + dx, 0.9, -2.8, -1.95))),
  box(0.65, 1.1, -3.4, -2.35),
].join("");
const WHEELS = [-12.1, -8.7, -5.6, -2.2, 1.2, 3.2, 5.1];
const PUFFS = 5;

function Train() {
  return (
    <div className={styles.track}>
      {Array.from({ length: PUFFS }, (_, k) => (
        <span key={k} className={styles.puff} style={{ animationDelay: `${(-k * 3) / PUFFS}s` }} />
      ))}
      <svg className={styles.train} viewBox="-13.4 -4.1 19.6 4.1" focusable="false">
        <path d={TRAIN} />
        {WHEELS.map((x) => (
          <circle key={x} cx={x} cy={-0.55} r={0.55} />
        ))}
        <path className={styles.windows} d={WINDOWS} />
      </svg>
    </div>
  );
}

export function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <City className={styles.cityLeft} d={LEFT} width={34} />
      <City className={styles.cityRight} d={RIGHT} width={30.2} />
      <Train />
    </div>
  );
}

// Above the canvas and the backdrop, never in the way of the pointer.
export function Atmosphere() {
  return (
    <div className={styles.atmosphere} aria-hidden="true">
      <div className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  );
}
