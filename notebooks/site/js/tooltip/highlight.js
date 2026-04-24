import { state } from '../state.js';
import { outlookColor, payColor, eduColor, exposureColor } from '../colors.js';
import { formatPay } from '../format.js';
import { EDU_LEVELS } from '../config.js';

export function tooltipHighlight(d) {
  if (state.colorMode === "exposure") {
    const v = d.exposure;
    if (v == null) return "";
    const color = exposureColor(v, 1);
    return `<span style="color:${color};font-weight:600;">Digital AI Exposure: ${v}/10</span>` +
      `<div style="margin-top:3px;height:4px;background:var(--muted);border-radius:2px;">` +
      `<div style="height:100%;width:${v * 10}%;background:${color};border-radius:2px;"></div></div>`;
  }
  if (state.colorMode === "outlook") {
    const v = d.outlook;
    if (v == null) return "";
    const color = outlookColor(v, 1);
    return `<span style="color:${color};font-weight:600;">Outlook: ${v > 0 ? '+' : ''}${v}%</span>` +
      (d.outlook_desc ? ` <span style="color:var(--muted-foreground);">(${d.outlook_desc})</span>` : '') +
      `<div style="margin-top:3px;height:4px;background:var(--muted);border-radius:2px;">` +
      `<div style="height:100%;width:${Math.min(100, Math.max(0, (v + 10) / 30 * 100))}%;background:${color};border-radius:2px;"></div></div>`;
  }
  if (state.colorMode === "pay") {
    const v = d.pay;
    if (v == null) return "";
    const color = payColor(v, 1);
    return `<span style="color:${color};font-weight:600;">Median Pay: ${formatPay(v)}</span>` +
      `<div style="margin-top:3px;height:4px;background:var(--muted);border-radius:2px;">` +
      `<div style="height:100%;width:${Math.min(100, v / 150000 * 100)}%;background:${color};border-radius:2px;"></div></div>`;
  }
  if (state.colorMode === "education") {
    const edu = d.education || "";
    const idx = EDU_LEVELS.indexOf(edu);
    const color = idx >= 0 ? eduColor(idx, 1) : "var(--foreground)";
    return `<span style="color:${color};font-weight:600;">Education: ${edu || '—'}</span>`;
  }
  return "";
}
