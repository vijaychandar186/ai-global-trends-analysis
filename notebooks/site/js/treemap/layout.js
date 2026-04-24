import { canvas } from '../canvas.js';
import { state } from '../state.js';
import { MARGIN, GAP } from '../config.js';
import { squarify } from './squarify.js';

export function layout() {
  const wrapper = document.getElementById('wrapper');
  const w = wrapper.clientWidth;
  const isMobile = window.innerWidth < 768;
  const h = isMobile
    ? Math.round(w * 3 / 4)
    : Math.max(100, wrapper.clientHeight - document.getElementById('header').offsetHeight);
  canvas.width  = w * state.dpr; canvas.height = h * state.dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';

  const tx = MARGIN, ty = MARGIN, tw = w - MARGIN * 2, th = h - MARGIN * 2;
  const byCategory = {};
  for (const d of state.data) {
    if (!byCategory[d.category]) byCategory[d.category] = [];
    byCategory[d.category].push(d);
  }
  const categories = Object.keys(byCategory).map(cat => ({
    cat,
    items: byCategory[cat].sort((a, b) => (b.jobs || 0) - (a.jobs || 0)),
    value: byCategory[cat].reduce((s, d) => s + (d.jobs || 1), 0),
  })).sort((a, b) => b.value - a.value);

  const catRects = squarify(categories, tx, ty, tw, th);
  state.rects = [];
  for (const cr of catRects) {
    const items = cr.items.map(d => ({ ...d, value: d.jobs || 1 }));
    const innerRects = squarify(items, cr.rx + GAP, cr.ry + GAP, cr.rw - GAP * 2, cr.rh - GAP * 2);
    for (const ir of innerRects) state.rects.push(ir);
  }
}
