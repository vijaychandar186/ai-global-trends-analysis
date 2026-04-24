import { state } from '../state.js';
import { tooltipHighlight } from './highlight.js';
import { formatNumber, formatPay } from '../format.js';

export function showTooltip(d, mx, my) {
  const tt = document.getElementById('tooltip');
  tt.querySelector('.tt-title').textContent = d.title;
  tt.querySelector('.tt-exposure').innerHTML = tooltipHighlight(d);
  tt.querySelector('.tt-stats').innerHTML = `
    <span style="color:var(--muted-foreground);">Median pay</span><span style="color:var(--foreground);text-align:right;">${formatPay(d.pay)}</span>
    <span style="color:var(--muted-foreground);">Jobs (2024)</span><span style="color:var(--foreground);text-align:right;">${formatNumber(d.jobs)}</span>
    <span style="color:var(--muted-foreground);">Outlook</span><span style="color:var(--foreground);text-align:right;">${d.outlook != null ? d.outlook + '%' : '—'} ${d.outlook_desc ? '(' + d.outlook_desc + ')' : ''}</span>
    <span style="color:var(--muted-foreground);">Education</span><span style="color:var(--foreground);text-align:right;">${d.education || '—'}</span>`;
  tt.querySelector('.tt-rationale').textContent = state.colorMode === "exposure" ? (d.exposure_rationale || "") : "";
  let tx = mx + 16, ty = my - 16;
  if (tx + 340 > window.innerWidth)  tx = mx - 356;
  if (ty < 10)                        ty = my + 16;
  if (ty + 200 > window.innerHeight)  ty = my - 200;
  tt.style.left    = tx + 'px';
  tt.style.top     = ty + 'px';
  tt.style.opacity = '1';
}

export function hideTooltip() {
  document.getElementById('tooltip').style.opacity = '0';
}
