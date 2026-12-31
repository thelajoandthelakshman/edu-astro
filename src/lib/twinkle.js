// Draws the brightest stars and makes them scintillate the way air makes real stars flicker:
// small, irregular changes, stronger low in the sky and never in step with each other.
const canvas = document.getElementById('twinkle');
const ctx = canvas.getContext('2d');
const ratio = Number(canvas.dataset.ratio);
const still = matchMedia('(prefers-reduced-motion: reduce)');

const stars = JSON.parse(canvas.dataset.stars).map(([x, y, mag, color]) => ({
  x, y, mag, color,
  waves: [0.35, 0.9, 1.7, 2.9].map((f) => [f * (0.8 + Math.random() * 0.5) * 2 * Math.PI, Math.random() * 6.28]),
}));

function sprite(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, '#fff');
  grad.addColorStop(0.1, '#fff');
  grad.addColorStop(0.2, `#${color}aa`);
  grad.addColorStop(0.45, `#${color}22`);
  grad.addColorStop(1, `#${color}00`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}
for (const s of stars) s.sprite = sprite(s.color);

let w, h, dpr;
function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  draw(0);
}
function draw(t) {
  // Same crop as object-fit: cover on the photograph underneath.
  const iw = Math.max(w, h * ratio);
  const ih = iw / ratio;
  ctx.setTransform(dpr, 0, 0, dpr, (dpr * (w - iw)) / 2, (dpr * (h - ih)) / 2);
  ctx.clearRect(-iw, -ih, iw * 3, ih * 3);
  ctx.globalCompositeOperation = 'lighter';
  for (const s of stars) {
    let flicker = 0;
    for (const [f, p] of s.waves) flicker += Math.sin(t * f + p);
    const depth = 0.13 + 0.12 * s.y;
    const level = still.matches ? 0.8 : Math.max(0.08, 0.72 + flicker * depth);
    const size = (5 + Math.max(0, 4.4 - s.mag) * 4.2) * (0.9 + 0.16 * level);
    ctx.globalAlpha = Math.min(1, level);
    ctx.drawImage(s.sprite, s.x * iw - size / 2, s.y * ih - size / 2, size, size);
  }
}

let frame = 0;
let last = 0;
let seen = true;
function loop(ms) {
  frame = requestAnimationFrame(loop);
  if (ms - last < 33) return; // about 30 frames a second is enough
  last = ms;
  draw(ms / 1000);
}
function run() {
  cancelAnimationFrame(frame);
  if (seen && !still.matches) frame = requestAnimationFrame(loop);
  else draw(0);
}
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(canvas);
still.addEventListener('change', run);
