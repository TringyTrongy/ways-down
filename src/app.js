import { STOREYS, DROP, ways, compare, wander, walk, all } from './well.js';
import { view } from './view.js';
const $ = (id) => document.getElementById(id), cv = $('well'), still = matchMedia('(prefers-reduced-motion: reduce)'), SARI = [[0.86, 0.05, 0.25], [1, 0.72, 0.02], [0.02, 0.55, 0.62], [0.55, 0.1, 0.62], [0.98, 0.33, 0.05], [0.05, 0.42, 0.2], [0.95, 0.3, 0.55], [0.12, 0.24, 0.75]];
const TILT = 0.98, SURFACE = (wet) => -STOREYS * DROP + (wet ? wet * DROP - 0.35 : -0.2);
let v = null, yaw = 0.5, hour = 8.25, wet = 0, level = SURFACE(0), folk = [], done = 0, last = 0, time = 0, dirty = true, shade = true, seenAt = 0, onScreen = true, wait = 0, drag = null, count = 0;
try { v = view(cv); } catch (e) { console.error(e); } if (!v) { $('fail').hidden = false; cv.hidden = true; }
cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); v = null; $('fail').hidden = false; }); cv.addEventListener('webglcontextrestored', () => { try { v = view(cv); } catch { return; } $('fail').hidden = true; crowd(); });
new IntersectionObserver((e) => { onScreen = e.at(-1).isIntersecting; dirty = true; }).observe(cv);

function tell() { const n = ways(wet), s = n.toLocaleString('en'); $('number').textContent = s; $('unit').textContent = n === 1n ? 'way to reach the water' : 'ways to walk down to the water'; $('means').textContent = compare(n); cv.setAttribute('aria-label', `A square stepwell cut into the ground, seen from above. Triangular stairs cover three of its four sides. ${wet ? `Water covers ${wet} of its ${STOREYS} storeys.` : 'The water is at the very bottom.'}`); $('one').disabled = $('many').disabled = wet >= STOREYS; $('many').textContent = wet === STOREYS - 1 ? 'Send all 78' : 'Send 20'; clearTimeout(wait); wait = setTimeout(() => { $('heard').textContent = `${s} ${$('unit').textContent}. ${compare(n)}`; }, 500); }
function sent() { $('seen').textContent = count ? `You have sent ${count.toLocaleString('en')} ${count === 1 ? 'person' : 'people'} down.` : ''; }
/** People and their threads as boxes. */
function crowd() { const out = []; for (const f of folk) { const c = SARI[f.c]; let left = f.at; for (let i = 1; i < f.p.length && left > 0; i++) { const a = f.p[i - 1], b = f.p[i], l = f.l[i - 1], u = Math.min(1, left / l), e = a.map((x, j) => x + (b[j] - x) * u), flat = Math.hypot(e[0] - a[0], e[2] - a[2]), up = e[1] - a[1], lift = Math.abs(b[1] - a[1]) > 0.1 ? 0.2 : 0.06; left -= l; out.push([(a[0] + e[0]) / 2, (a[1] + e[1]) / 2 + lift, (a[2] + e[2]) / 2, Math.hypot(flat, up) + 0.2, 0.08, 0.24, ...c, 1, Math.atan2(-(e[2] - a[2]), e[0] - a[0]), Math.atan2(up, flat)]); if (left <= 0 || i === f.p.length - 1) { const [x, y, z] = e; out.push([x, y + 0.45, z, 0.56, 0.9, 0.56, ...c, 1, 0.5, 0], [x, y + 0.95, z, 0.38, 0.36, 0.38, ...c, 1, 0.5, 0], [x, y + 1.23, z, 0.32, 0.24, 0.32, 0.36, 0.17, 0.08, 1, 0.5, 0], [x, y + 1.46, z, 0.44, 0.26, 0.44, 0.95, 0.72, 0.3, 1, 0.2, 0]); } } } v?.folk(out); dirty = shade = true; }
const lengths = (p) => p.slice(1).map((q, j) => Math.hypot(...q.map((x, k) => x - p[j][k]))), sum = (l) => l.reduce((a, b) => a + b, 0);
function send(routes) { if (wet >= STOREYS) return; routes.forEach((r, i) => { const p = walk(r), l = lengths(p); folk.push({ p, l, all: sum(l), at: still.matches ? 1e9 : -i * (routes.length > 20 ? 0.35 : 1.1), c: (done++) % SARI.length, slow: 5 + Math.random() * 2.5 }); }); while (folk.length > 78) folk.shift(); count += routes.length; sent(); crowd(); }
const some = (n) => Array.from({ length: n }, () => wander(Math.random, wet));
$('one').onclick = () => send(some(1)); $('many').onclick = () => { if (wet === STOREYS - 1) { folk = []; send(all()); } else send(some(20)); };
/** People stop where the water starts. */
function wade() { const y = -(STOREYS - wet) * DROP - 0.01; folk = folk.filter((f) => { const p = f.p.filter((q) => q[1] >= y); if (p.length < 2) return false; if (p.length < f.p.length) { f.p = p; f.l = lengths(p); f.all = sum(f.l); } return true; }); crowd(); }
$('wet').addEventListener('input', () => { wet = +$('wet').value; $('wet').setAttribute('aria-valuetext', wet ? `${wet} of ${STOREYS} storeys under water` : 'at the bottom'); $('wetv').textContent = wet ? `${wet} of ${STOREYS} storeys` : 'at the bottom'; wade(); tell(); if (still.matches) level = SURFACE(wet); dirty = true; });
const clock = (h) => { const m = Math.round(h * 60), a = Math.floor(m / 60); return `${(a + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${a < 12 ? 'am' : 'pm'}`; };
$('hour').addEventListener('input', () => { hour = +$('hour').value; $('hourv').textContent = clock(hour); $('hour').setAttribute('aria-valuetext', clock(hour)); dirty = shade = true; });
const facing = () => { const d = Math.round(yaw * 180 / Math.PI); $('turn').setAttribute('aria-valuetext', d ? `${Math.abs(d)} degrees to the ${d < 0 ? 'left' : 'right'}` : 'straight on'); dirty = true; };
$('turn').addEventListener('input', () => { yaw = +$('turn').value * Math.PI / 180; facing(); });
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); dirty = true; } new ResizeObserver(size).observe(cv); size();
cv.addEventListener('pointerdown', (e) => { if (!e.isPrimary || e.button) return; drag = { x: e.clientX, y: e.clientY, yaw, moved: 0 }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', (e) => { if (!drag || !e.isPrimary) return; const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.hypot(dx, e.clientY - drag.y)); if (drag.moved < 6) return; yaw = Math.max(-1.05, Math.min(1.05, drag.yaw - dx * 0.006)); $('turn').value = yaw * 180 / Math.PI; facing(); });
cv.addEventListener('pointerup', (e) => { if (!e.isPrimary) return; if (drag && drag.moved < 6) send(some(1)); drag = null; }); cv.addEventListener('pointercancel', () => { drag = null; });
function tick(now) {
  requestAnimationFrame(tick); const d = Math.min(0.05, (now - last) / 1000 || 0); last = now; if (!v || document.hidden || !onScreen) return;
  const goal = SURFACE(wet); if (Math.abs(goal - level) > 0.004) { level += (goal - level) * Math.min(1, d * 3.2); dirty = true; } else level = goal;
  let going = false; for (const f of folk) if (f.at < f.all) { f.at += d * f.slow; going = true; } if (going) crowd(); if (dirty) seenAt = now;
  // the ripples go quiet a few seconds after the last thing that happened
  const ripple = !still.matches && now - seenAt < 8000; if (ripple) time = (time + d) % 6283; if (dirty || (ripple && (now / 33 | 0) % 2)) { v.draw({ yaw, tilt: TILT, hour, level, time, shade }); dirty = shade = false; }
}
$('wet').value = 0; $('hour').value = hour; $('hourv').textContent = clock(hour); $('hour').setAttribute('aria-valuetext', clock(hour)); $('wet').setAttribute('aria-valuetext', 'at the bottom'); $('turn').value = yaw * 180 / Math.PI; facing(); tell(); send(some(still.matches ? 3 : 1)); count = 0; sent(); requestAnimationFrame(tick);
