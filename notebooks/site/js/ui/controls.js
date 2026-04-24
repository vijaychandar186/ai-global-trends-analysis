import { state } from '../state.js';
import { BTN_ACTIVE, BTN_INACTIVE } from '../config.js';
import { updateStats }        from '../stats/index.js';
import { drawGradientLegend } from './legend.js';
import { draw }               from '../treemap/draw.js';
import { layout }             from '../treemap/layout.js';

export function initControls() {
  document.getElementById('colorToggle').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || !btn.dataset.mode) return;
    state.colorMode = btn.dataset.mode;
    document.querySelectorAll('#colorToggle button').forEach(b => {
      b.classList.remove(...BTN_ACTIVE);
      b.classList.add(...BTN_INACTIVE);
    });
    btn.classList.remove(...BTN_INACTIVE);
    btn.classList.add(...BTN_ACTIVE);
    updateStats();
    drawGradientLegend();
    draw();
    requestAnimationFrame(() => { layout(); draw(); });
  });
}
