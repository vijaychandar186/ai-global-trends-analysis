import { state }            from './state.js';
import { canvas }           from './canvas.js';
import { layout }           from './treemap/layout.js';
import { draw, hitTest }    from './treemap/draw.js';
import { showTooltip, hideTooltip } from './tooltip/index.js';
import { updateStats }      from './stats/index.js';
import { drawGradientLegend } from './ui/legend.js';
import { initControls }     from './ui/controls.js';
import { initInfobar }      from './ui/infobar.js';

function resize() {
  state.dpr = window.devicePixelRatio || 1;
  layout();
  draw();
}

canvas.addEventListener('mousemove', (e) => {
  const hit = hitTest(e.clientX, e.clientY);
  if (hit !== state.hovered) { state.hovered = hit; draw(); }
  if (state.hovered) { showTooltip(state.hovered, e.clientX, e.clientY); canvas.style.cursor = 'pointer'; }
  else               { hideTooltip(); canvas.style.cursor = 'default'; }
});

canvas.addEventListener('click', (e) => {
  const hit = hitTest(e.clientX, e.clientY);
  if (hit && hit.url) window.open(hit.url, '_blank');
});

canvas.addEventListener('mouseleave', () => {
  state.hovered = null;
  hideTooltip();
  draw();
});

new ResizeObserver(resize).observe(document.getElementById('wrapper'));

initControls();
initInfobar();

fetch('data.json')
  .then(r => r.json())
  .then(d => {
    state.data = d;
    updateStats();
    drawGradientLegend();
    resize();
  });
