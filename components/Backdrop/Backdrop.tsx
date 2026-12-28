// The painting's sky and ground, behind the transparent scene canvas: the
// prototype's dusk gradient falling to a pale horizon at 64% of the height,
// ochre ground below, and a few far buildings on the horizon. They are drawn
// in "u" units (1/140 of the stage height, as in the prototype) so its
// proportions hold at any aspect ratio.
//
// Every 34s a small dark train makes one 16s crossing along the horizon,
// left to right, its smoke rising, swelling and fading (prototype
// render.go drawSky). It runs on CSS animations only, behind the scene
// canvas, and is gone under reduced motion.
//
// Atmosphere is the painting's surface over everything (canvas and
// backdrop): a faint flickering grain and the prototype's vignette.

import styles from "./Backdrop.module.css";

// An arched opening standing on the horizon, left edge at x. In an evenodd
// path it cuts through to the sky.
const arch = (x: number, w: number, h: number, base = 0) =>
  `M${x} ${base}V${w / 2 - h}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}Z`;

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
  arch(30.9, 1.2, 7.2, -5.6),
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

// The train in its own units (1.2u, as in the prototype), drawn from its
// anchor x = 0 on the horizon y = 0, running toward +x: a steam locomotive
// facing forward (cab at the rear; boiler, steam dome, flared smokestack,
// headlamp and cowcatcher at the front, big driving wheels), then three
// roofed carriages coupled behind it to the left. One flat silhouette.
const TRAIN_RECTS: [x: number, y: number, w: number, h: number][] = [
  // Locomotive: running board, cab with an overhanging roof, smokestack
  // with a flared cap, headlamp on the smokebox.
  [0, -1.25, 6.4, 0.4],
  [0, -4.4, 2.2, 3.2],
  [-0.25, -4.75, 2.7, 0.35],
  [5.0, -4.3, 0.55, 1.2],
  [4.82, -4.6, 0.92, 0.32],
  [5.95, -3.55, 0.35, 0.4],
  // Couplings, loco to carriage and carriage to carriage.
  ...[0, 1, 2].map((k): [number, number, number, number] => [-6.4 * k - 0.6, -1.15, 0.6, 0.18]),
  // Carriages: body and a roof a little wider than it.
  ...[1, 2, 3].flatMap((k): [number, number, number, number][] => [
    [-6.4 * k, -2.6, 5.8, 2],
    [-6.4 * k - 0.15, -2.9, 6.1, 0.32],
  ]),
];
// Wheels: a trailing wheel under the cab, two big drivers, a small leading
// wheel; two under each carriage. All sit on the horizon.
const WHEELS: [cx: number, r: number][] = [
  [1.1, 0.42],
  [2.9, 0.62],
  [4.35, 0.62],
  [5.75, 0.34],
  ...[1, 2, 3].flatMap((k): [number, number][] => [
    [-6.4 * k + 1.1, 0.3],
    [-6.4 * k + 4.7, 0.3],
  ]),
];
const PUFFS = 9;

function Train() {
  return (
    <div className={styles.track}>
      <svg className={styles.train} viewBox="-19.2 -4.8 26.2 4.8" focusable="false">
        {TRAIN_RECTS.map(([x, y, w, h]) => (
          <rect key={`${x},${y}`} x={x} y={y} width={w} height={h} />
        ))}
        {/* The boiler: long, with a rounded smokebox front. */}
        <path d="M2.2 -3.3 H5.9 A1.05 1.05 0 0 1 5.9 -1.2 H2.2 Z" />
        {/* The steam dome on top of it. */}
        <path d="M3.25 -3.3 A0.45 0.5 0 0 1 4.15 -3.3 Z" />
        {/* The cowcatcher, raked forward to the rails. */}
        <polygon points="6.1,-1.25 6.55,-1.25 7,-0.08 6.1,-0.08" />
        {WHEELS.map(([cx, r]) => (
          <circle key={cx} cx={cx} cy={-r} r={r} />
        ))}
      </svg>
      {Array.from({ length: PUFFS }, (_, k) => (
        <span key={k} className={styles.puff} style={{ animationDelay: `${(-k / PUFFS) * (1 / 0.7)}s` }} />
      ))}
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
