// Page chrome, independent of the figures: the sticky bar, filled slider tracks,
// the sliding thumb in segmented controls, and figures easing in as they arrive.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

// ---------- slider fill: --p is the share of the track left of the thumb ----------
const valueProp = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
const fill = r => {
  const lo = +r.min || 0, hi = r.max === '' ? 100 : +r.max;
  r.style.setProperty('--p', ((valueProp.get.call(r) - lo) / (hi - lo) * 100).toFixed(2) + '%');
};
for (const r of document.querySelectorAll('input[type=range]')) {
  // Figures also move sliders from code (Fig. 6 plays itself), so catch assignments too.
  Object.defineProperty(r, 'value', {
    configurable: true,
    get() { return valueProp.get.call(this); },
    set(v) { valueProp.set.call(this, v); fill(this); },
  });
  r.addEventListener('input', () => fill(r));
  fill(r);
}

// ---------- segmented control: one thumb slides under the checked option ----------
for (const seg of document.querySelectorAll('.seg')) {
  const place = () => {
    const on = seg.querySelector('input:checked')?.nextElementSibling;
    if (!on) return;
    seg.style.setProperty('--x', on.offsetLeft + 'px');
    seg.style.setProperty('--w', on.offsetWidth + 'px');
  };
  seg.addEventListener('change', place);
  new ResizeObserver(place).observe(seg);
  place();
  requestAnimationFrame(() => seg.classList.add('ready'));   // no slide-in on first paint
}

// ---------- sticky bar: current section and reading progress ----------
const bar = document.querySelector('.bar');
if (bar) {
  const lead = document.querySelector('.lead');
  const cur = bar.querySelector('.cur span'), pct = bar.querySelector('.pct');
  const heads = [...document.querySelectorAll('h3[id]')];
  const parts = [...document.querySelectorAll('.part')];
  let shown = '', frame = 0;
  const title = h => h.textContent.replace(/^\d+/, '').trim();

  const update = () => {
    frame = 0;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    root.style.setProperty('--read', max > 0 ? Math.min(1, y / max) : 0);
    bar.classList.toggle('on', lead.getBoundingClientRect().bottom < 0);

    const line = innerHeight * 0.3;
    let h = null; for (const x of heads) if (x.getBoundingClientRect().top < line) h = x;
    let p = null; for (const x of parts) if (x.getBoundingClientRect().top < line) p = x;
    const text = h ? title(h) : '';
    if (text !== shown) {
      shown = text;
      if (reduced) cur.textContent = text;
      else {
        cur.classList.add('out');
        setTimeout(() => { cur.textContent = text; cur.classList.remove('out'); }, 140);
      }
    }
    pct.textContent = p ? p.querySelector('span').textContent : '';
  };
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
  update();
}

// ---------- figures ease in once, as they first come into view ----------
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const f of document.querySelectorAll('.fig, .bets li')) {
    if (f.getBoundingClientRect().top < innerHeight) continue;   // already on screen: leave it be
    f.classList.add('rise'); io.observe(f);
  }
}
