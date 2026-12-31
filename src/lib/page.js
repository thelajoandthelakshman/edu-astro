import { moonPath } from './moon.js';
import { describe, rupees } from './bundle.js';

const { courses, bundles } = JSON.parse(document.getElementById('course-data').textContent);

/* Course path: turn the links into tabs. Without JavaScript every course stays visible. */
const tabs = [...document.querySelectorAll('[data-tab]')];
const bar = document.querySelector('.bar');
document.querySelector('.tabs').setAttribute('role', 'tablist');
document.querySelector('.tabs').setAttribute('aria-label', 'Courses');

function show(id) {
  for (const tab of tabs) {
    const on = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', on);
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.dataset.tab).classList.toggle('active', on);
  }
}
// Bring the start of the course into view, but only if the reader has scrolled past it.
function alignPanel(id) {
  const top = document.getElementById(id).getBoundingClientRect().top;
  if (top < bar.offsetHeight) window.scrollBy({ top: top - bar.offsetHeight, behavior: 'instant' });
}
function open(id) {
  show(id);
  alignPanel(id);
  try { history.replaceState(null, '', '#' + id); } catch { /* sandboxed preview */ }
}
for (const tab of tabs) {
  const panel = document.getElementById(tab.dataset.tab);
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  tab.addEventListener('click', (e) => { e.preventDefault(); open(tab.dataset.tab); });
  tab.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(tab);
    const to = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs.at(i - 1), Home: tabs[0], End: tabs.at(-1), ' ': tab }[e.key];
    if (!to) return;
    e.preventDefault();
    open(to.dataset.tab);
    to.focus();
  });
}
// A link such as /#nakshatra-1 opens that course directly, so each ad can have its own.
function fromHash() {
  const id = location.hash.slice(1);
  const known = tabs.some((t) => t.dataset.tab === id);
  if (known) { show(id); document.getElementById('path').scrollIntoView(); }
  return known;
}
if (!fromHash()) show(tabs[0].dataset.tab);
addEventListener('hashchange', fromHash);

/* Bundle */
const boxes = [...document.querySelectorAll('input[name=course]')];
const text = document.getElementById('summary-text');
const moon = document.querySelector('.summary .moon-lit');
const checkout = document.getElementById('checkout');
const note = document.getElementById('checkout-note');
const names = (list) => list.map((c) => c.name).join(' + ');

function line(tag, content, cls) {
  const el = document.createElement(tag);
  el.textContent = content;
  if (cls) el.className = cls;
  text.append(el);
}
function update() {
  const chosen = boxes.filter((b) => b.checked).map((b) => b.value);
  const r = describe(chosen, courses, bundles);
  text.replaceChildren();
  note.textContent = '';
  moon.setAttribute('d', moonPath(chosen.length / courses.length));
  checkout.disabled = r.state === 'empty' || r.state === 'unavailable';

  if (r.state === 'empty') {
    line('h3', 'Your bundle is empty');
    line('p', 'Choose a course to begin. The Moon fills as you add more.');
    return;
  }
  line('h3', names(r.picked));
  if (r.state === 'unavailable') {
    line('p', 'Nakshatra in Practice builds on Nakshatra Anatomy. Add Nakshatra Anatomy to take all three.');
    return;
  }
  if (r.price === null) {
    line('p', 'Bundle price to come', 'todo');
    line('p', `${rupees(r.separate)} + GST if bought separately`);
    return;
  }
  line('p', `${rupees(r.price)} + GST`, 'price');
  if (r.state === 'bundle') line('p', `You save ${rupees(r.separate - r.price)} compared with buying them separately.`);
  else line('p', 'Add another course to make it a bundle.');
}
for (const b of boxes) b.addEventListener('change', update);
for (const a of document.querySelectorAll('[data-pick]')) {
  a.addEventListener('click', () => { document.getElementById('pick-' + a.dataset.pick).checked = true; update(); });
}
// Placeholder until the ClassPlus checkout links are added.
checkout.addEventListener('click', () => { note.textContent = 'Checkout is not connected yet. This button will open ClassPlus.'; });
update();
