import { state } from '../state.js';
import { greenRedCSS } from '../colors.js';
import { LEGEND_CONFIG } from '../config.js';

export function drawGradientLegend() {
  const c = document.getElementById('gradientLegend');
  const gctx = c.getContext('2d');
  for (let x = 0; x < 80; x++) {
    const t = x / 79;
    gctx.fillStyle = state.colorMode === 'exposure' ? greenRedCSS(t, 1) : greenRedCSS(1 - t, 1);
    gctx.fillRect(x, 0, 1, 8);
  }
  const cfg = LEGEND_CONFIG[state.colorMode];
  document.getElementById('legendLow').textContent  = cfg.low;
  document.getElementById('legendHigh').textContent = cfg.high;
}
