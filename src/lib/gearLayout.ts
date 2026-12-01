/* ==========================================================================
   GEAR GEOMETRY
   One big gear for the "Tools I built for myself" section, split into one
   sector per tool (two tools = two halves). Every sector carries its share of
   the teeth, so adding a tool just cuts the same gear into more slices.
   All lengths are in design units; the SVG viewBox scales them to fit.
   ========================================================================== */

export const GEAR = {
  ro: 200, // tooth tips
  rr: 168, // tooth roots
  rb: 80, // bore (the big hole in the middle)
  gap: 3.5, // half the width of the cut between sectors
  lift: 10, // how far the chosen sector slides outwards
  label: 124, // radius where a sector's name sits
};

const TWO_PI = Math.PI * 2;
const TARGET_TEETH = 24;

/* Teeth per sector, so the whole gear lands close to 24 teeth in total. */
export const teethPerSector = (n: number) => Math.max(1, Math.round(TARGET_TEETH / n));

/* Sector 0 is centred on the top; the rest follow clockwise. For two tools
   that gives a top half and a bottom half. */
const startAngle = (n: number) => -Math.PI / 2 - Math.PI / n;

/* Direction (radians) pointing at the middle of sector i. */
export const sectorMid = (i: number, n: number) => startAngle(n) + (i + 0.5) * (TWO_PI / n);

const f = (v: number) => v.toFixed(2);
const polar = (r: number, a: number) => `${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`;

/* A point on the cut between sectors: `r` along the edge, nudged sideways by the gap. */
function edgePoint(a: number, r: number, side: 1 | -1) {
  const x = Math.cos(a) * r - Math.sin(a) * GEAR.gap * side;
  const y = Math.sin(a) * r + Math.cos(a) * GEAR.gap * side;
  return `${f(x)} ${f(y)}`;
}

/* The straight-flanked tooth, as three points either side of its centre. */
function tooth(c: number, pitch: number) {
  const { ro, rr } = GEAR;
  return (
    `A${rr} ${rr} 0 0 1 ${polar(rr, c - 0.31 * pitch)} ` +
    `L${polar(ro, c - 0.13 * pitch)} L${polar(ro, c + 0.13 * pitch)} L${polar(rr, c + 0.31 * pitch)} `
  );
}

/* Outline of sector i of n. With a single tool it is the whole gear. */
export function sectorPath(i: number, n: number): string {
  const { rr, rb, gap } = GEAR;
  const k = teethPerSector(n);
  const total = n * k;
  const pitch = TWO_PI / total;
  const start = startAngle(n);

  if (n === 1) {
    /* The first tooth's opening arc starts and ends on the same point, which SVG skips. */
    let d = `M${polar(rr, start + 0.19 * pitch)} `;
    for (let j = 0; j < total; j++) d += tooth(start + (j + 0.5) * pitch, pitch);
    d += `A${rr} ${rr} 0 0 1 ${polar(rr, start + 0.19 * pitch)} Z `;
    d += `M${rb} 0 A${rb} ${rb} 0 1 0 ${-rb} 0 A${rb} ${rb} 0 1 0 ${rb} 0 Z`;
    return d;
  }

  const a0 = start + i * (TWO_PI / n);
  const a1 = a0 + TWO_PI / n;
  const inner = Math.sqrt(rb * rb - gap * gap);
  const root = Math.sqrt(rr * rr - gap * gap);

  let d = `M${edgePoint(a0, inner, 1)} L${edgePoint(a0, root, 1)} `;
  for (let j = i * k; j < (i + 1) * k; j++) d += tooth(start + (j + 0.5) * pitch, pitch);
  d += `A${rr} ${rr} 0 0 1 ${edgePoint(a1, root, -1)} L${edgePoint(a1, inner, -1)} `;
  const large = TWO_PI / n - (2 * gap) / rb > Math.PI ? 1 : 0;
  d += `A${rb} ${rb} 0 ${large} 0 ${edgePoint(a0, inner, 1)} Z`;
  return d;
}

/* The small cog that turns inside the bore. */
export function cogPath(teeth: number, ro: number, rr: number): string {
  const pitch = TWO_PI / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    d += `${i === 0 ? "M" : "L"}${polar(rr, a - 0.3 * pitch)} L${polar(ro, a - 0.14 * pitch)} L${polar(ro, a + 0.14 * pitch)} L${polar(rr, a + 0.3 * pitch)} `;
    d += `A${f(rr)} ${f(rr)} 0 0 1 ${polar(rr, a + 0.7 * pitch)} `;
  }
  return d + "Z";
}
