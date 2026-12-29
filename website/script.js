const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 901px) and (min-height: 640px)');

/* phone menu */
const menu = $('.menu'), sheet = $('.sheet');
function setMenu(open) {
  sheet.hidden = !open;
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
}
menu.addEventListener('click', () => setMenu(sheet.hidden));
sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); menu.focus(); } });
matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

/* the statement lights up word by word */
const belief = $('.belief .state');
let words = [];
if (!calm.matches) {
  document.documentElement.classList.add('js');
  const text = belief.textContent.trim().split(/\s+/);
  const keyFrom = text.length - 2;
  const spoken = document.createElement('span');
  spoken.className = 'vh';
  spoken.textContent = text.join(' ');
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  text.forEach((w, i) => {
    const s = document.createElement('span');
    s.className = 'w' + (i >= keyFrom ? ' key' : '');
    s.textContent = w;
    shown.append(s, ' ');
  });
  belief.replaceChildren(spoken, shown);
  words = $$('.w', belief);
}

/* the walkthrough: on wide screens the pictures hold still while the steps scroll */
const walk = $('.walk'), stage = $('.stage'), steps = $$('.step', walk), scenes = $$('.scene', walk);
let active = -1;
function layoutWalk() {
  const pin = wide.matches && !calm.matches;
  walk.classList.toggle('pinned', pin);
  scenes.forEach((s, i) => { (pin ? stage : steps[i]).append(s); s.inert = false; });
  active = -1;
  onScroll();
}
function show(i) {
  if (i === active) return;
  active = i;
  steps.forEach((s, n) => s.classList.toggle('on', n === i));
  scenes.forEach((s, n) => { s.classList.toggle('on', n === i); s.inert = n !== i; });
}
let ticking = false;
function onScroll() {
  ticking = false;
  const h = innerHeight;
  if (words.length) {
    const r = belief.getBoundingClientRect();
    const p = (h * .8 - r.top) / (h * .5);
    const n = Math.round(Math.min(1, Math.max(0, p)) * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  if (walk.classList.contains('pinned')) {
    let i = 0;
    steps.forEach((s, n) => { if ($('h3', s).getBoundingClientRect().top < h * .62) i = n; });
    show(i);
  }
}
const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
wide.addEventListener('change', layoutWalk);
calm.addEventListener('change', layoutWalk);
layoutWalk();

/* step three: the visitor decides */
const replies = {
  approve: 'Good. We start on the posts and the press list.',
  change: 'Tell us which part feels off and we rework it with you.',
  reject: 'Fair enough. We go back to what people told us and try again.'
};
$$('.pick').forEach(b => b.addEventListener('click', () => {
  $$('.pick').forEach(o => o.setAttribute('aria-pressed', o === b));
  $('.reply').textContent = replies[b.dataset.pick];
}));

/* the form checks itself but has nowhere to send to yet */
const form = $('form'), sent = $('.sent');
const rules = {
  name: 'Write your name so we know who to reply to.',
  contact: 'Write an email address or a WhatsApp number.',
  story: 'Tell us a little about what you want to say.'
};
function check(f) {
  const ok = f.value.trim() !== '' && (f.name !== 'contact' || /^\S+@\S+\.\S+$|^\+?[\d\s()-]{7,}$/.test(f.value.trim()));
  f.setAttribute('aria-invalid', !ok);
  $('#' + f.name + '-err').textContent = ok ? '' : rules[f.name];
  return ok;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(rules).map(n => form.elements[n]).filter(f => !check(f));
  sent.hidden = bad.length > 0;
  if (bad.length) bad[0].focus(); else sent.focus();
});
form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); sent.hidden = true; });
