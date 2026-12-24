/** The stepwell: its size, its stairs, its routes and how many there are. Metres, y upwards, 0 is ground level. */
export const STOREYS = 13, DROP = 1.9, LEDGE = 1.8, TOP = 25, STEPS = 8, TREAD = 0.17, APEX = 0.6, DEEP = 0.8, PITCH = 3.6, RIM = 5;
/** Half the width of the opening at the inner edge of ledge k. */
export const edge = (k) => TOP - LEDGE * k;
/** Stair pairs on each of the three stair walls between ledge k and the one below. */
export const pairs = (k) => STOREYS - k;
export const along = (k, i) => (i - (pairs(k) - 1) / 2) * PITCH;
/** Different ways to walk from the ground to water that stands `wet` storeys deep, never climbing back up. At each storey: any stair pair on three walls, left or right flight. */
export function ways(wet = 0) { let n = 1n; for (let k = 0; k < STOREYS - wet; k++) n *= BigInt(3 * pairs(k) * 2); return n; }
export const steps = () => { let n = 0; for (let k = 0; k < STOREYS; k++) n += 3 * pairs(k) * 2 * STEPS; return n; };
/** From a wall's own directions to the world. Walls: 0 left, 1 far, 2 right, 3 near. a runs along the wall, r is the distance from the middle. */
export const place = (wall, a, r) => wall === 0 ? [-r, -a] : wall === 1 ? [a, -r] : wall === 2 ? [r, a] : [-a, r];
/** Every block of stone: middle x y z, size x y z, tint. */
export function stones() {
  const out = [], base = -STOREYS * DROP - 1.2, block = (w, a0, a1, r0, r1, y0, y1, tint) => { const [x0, z0] = place(w, a0, r0), [x1, z1] = place(w, a1, r1); out.push([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0), tint]); };
  for (let k = 0; k <= STOREYS; k++) { const r0 = edge(k), r1 = k ? edge(k - 1) : TOP + RIM; for (let w = 0; w < 4; w++) { const s = w % 2 ? r0 : r1; block(w, -s, s, r0, r1, base, -k * DROP, k ? 0 : 1); } }
  out.push([0, base + 0.3, 0, 2 * edge(STOREYS), 0.6, 2 * edge(STOREYS), 0]);
  for (let k = 0; k < STOREYS; k++) { const r = edge(k), y = -k * DROP, low = y - DROP, h = DROP / (STEPS + 1);
    for (let w = 0; w < 3; w++) for (let i = 0; i < pairs(k); i++) { const c = along(k, i); block(w, c - APEX / 2, c + APEX / 2, r - DEEP, r, low, y, 2); for (const s of [-1, 1]) for (let j = 0; j < STEPS; j++) block(w, c + s * (APEX / 2 + j * TREAD), c + s * (APEX / 2 + (j + 1) * TREAD), r - DEEP, r, low, y - (j + 1) * h, 2); }
    // the near side has galleries where the others have stairs
    const n = Math.max(2, Math.round(2 * edge(k + 1) / 2.6)), q = edge(k + 1); block(3, -q, q, q, r + 0.02, y - 0.28, y, 2); for (let i = 0; i <= n; i++) { const a = -q + 0.2 + i / n * (2 * q - 0.4); block(3, a - 0.17, a + 0.17, q + 0.02, q + 0.32, low, y - 0.28, 2); } }
  return out;
}
/** One storey of a route: which wall, which stair pair, which flight (-1 or 1). */
export function wander(rand = Math.random, wet = 0) { const out = []; let wall = Math.floor(rand() * 3), a = (rand() * 2 - 1) * TOP * 0.8; for (let k = 0; k < STOREYS - wet; k++) { if (rand() < 0.16) { wall = Math.floor(rand() * 3); a = (rand() * 2 - 1) * edge(k); } const n = pairs(k), near = a / PITCH + (n - 1) / 2, i = Math.min(n - 1, Math.max(0, Math.round(near + (rand() + rand() - 1) * 3))), side = rand() < 0.5 ? -1 : 1; out.push([wall, i, side]); a = along(k, i) + side * 1.6; } return out; }
/** The line a person walks for a route: points x y z, always on stone. */
export function walk(route) {
  const pts = [], on = (w, a, r, y) => { const [x, z] = place(w, a, r); pts.push([x, y, z]); }; let at = null;
  route.forEach(([w, i, s], k) => { const line = edge(k) + 0.5, y = -k * DROP, c = along(k, i); if (!at) on(w, c + s * -3, line + 3, y); else { let u = at[0], d = (w - u + 4) % 4; const dir = d === 3 ? -1 : 1; if (d === 3) d = 1; for (; d > 0; d--) { on(u, dir * line, line, y); u = (u + dir + 4) % 4; } }
    on(w, c, line, y); on(w, c, edge(k) - DEEP / 2, y); on(w, c + s * APEX / 2, edge(k) - DEEP / 2, y); const f = c + s * (APEX / 2 + STEPS * TREAD); on(w, f, edge(k) - DEEP / 2, y - DROP); on(w, f + s * 0.3, edge(k) - DEEP / 2, y - DROP); on(w, f + s * 0.3, edge(k + 1) + 0.5, y - DROP); at = [w]; });
  return pts.filter((p, i) => !i || Math.hypot(...p.map((v, j) => v - pts[i - 1][j])) > 1e-6);
}
/** Every route there is when only the top storey is dry. */
export function all() { const out = []; for (let w = 0; w < 3; w++) for (let i = 0; i < pairs(0); i++) for (const s of [-1, 1]) out.push([[w, i, s]]); return out; }
export const AGE = 13.8e9 * 365.25 * 86400;
/** What a number of routes means at one a second, in words. */
export function compare(n) { const s = Number(n), f = (v) => v >= 100 ? Math.round(v).toLocaleString('en') : v >= 10 ? String(Math.round(v)) : String(Math.round(v * 10) / 10), one = (v, w) => `${f(v)} ${w}${f(v) === '1' ? '' : 's'}`; if (n === 1n) return 'The water is at the top. You are already there.'; if (s >= AGE) return `Try one every second and you would need ${f(s / AGE)} times the age of the universe.`; const y = s / (365.25 * 86400); if (y >= 1e9) return `One every second would take ${`${f(y / 1e9)} billion years`}.`; if (y >= 1e6) return `One every second would take ${f(y / 1e6)} million years.`; if (y >= 1) return `One every second would take ${one(y, 'year')}.`; if (s >= 86400) return `One every second would take ${one(s / 86400, 'day')}.`; if (s >= 3600) return `One every second would take ${one(s / 3600, 'hour')}.`; if (s >= 60) return `One every second would take ${one(s / 60, 'minute')}.`; return `One every second would take ${one(s, 'second')}.`; }
/** Where the light comes from. hour 7 to 17; you look north, so the sun rises on your right, passes behind you and sets on your left. A simple arc, not worked out for a date or a place. */
export function sun(hour) { const t = (hour - 6) / 12 * Math.PI, high = 0.22 + 1.02 * Math.sin(t), a = Math.cos(t); const v = [a * 1.05, Math.sin(high) / Math.cos(Math.min(1.3, high)), 0.62], l = Math.hypot(...v); return v.map((x) => x / l); }
