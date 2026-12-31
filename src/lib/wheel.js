// Turns the Nakshatra wheel slowly. Each name fades as it passes the top or
// bottom and flips there, so names are never upside down.
const wheel = document.querySelector('.wheel');
const ring = wheel.querySelector('.wheel-ring');
const spokes = [...ring.querySelectorAll('[data-angle]')].map((g) => ({ angle: Number(g.dataset.angle), text: g.querySelector('text') }));
const still = matchMedia('(prefers-reduced-motion: reduce)');
const DEGREES_PER_SECOND = 2;

let turn = 0;
let last = 0;
let frame = 0;
let seen = true;
let held = false;

function draw() {
  ring.setAttribute('transform', `rotate(${turn})`);
  for (const { angle, text } of spokes) {
    const across = Math.cos(((angle + turn) * Math.PI) / 180);
    const flip = across < 0;
    text.setAttribute('x', flip ? -252 : 252);
    text.setAttribute('text-anchor', flip ? 'end' : 'start');
    text.setAttribute('transform', flip ? 'rotate(180)' : '');
    text.style.opacity = Math.min(1, Math.abs(across) * 9);
  }
}
function loop(ms) {
  frame = requestAnimationFrame(loop);
  const gap = ms - last;
  if (gap < 30) return;
  last = ms;
  if (held || gap > 500) return;
  turn = (turn + (gap / 1000) * DEGREES_PER_SECOND) % 360;
  draw();
}
function run() {
  cancelAnimationFrame(frame);
  if (seen && !still.matches) frame = requestAnimationFrame(loop);
}
wheel.addEventListener('pointerenter', () => { held = true; });
wheel.addEventListener('pointerleave', () => { held = false; });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(wheel);
still.addEventListener('change', run);
