import { canvas, ctx } from '../canvas.js';
import { state } from '../state.js';
import { GAP } from '../config.js';
import { tileColorCSS } from '../colors.js';
import { formatNumber, formatPay } from '../format.js';

function tileSubInfo(r) {
  if (state.colorMode === "exposure") {
    return (r.exposure != null ? r.exposure + "/10" : "") +
           (r.jobs ? " · " + formatNumber(r.jobs) + " jobs" : "");
  }
  if (state.colorMode === "outlook") {
    const o = r.outlook != null ? (r.outlook > 0 ? "+" : "") + r.outlook + "%" : "";
    return o + (r.jobs ? " · " + formatNumber(r.jobs) + " jobs" : "");
  }
  if (state.colorMode === "pay") {
    return (r.pay != null ? formatPay(r.pay) : "") +
           (r.jobs ? " · " + formatNumber(r.jobs) + " jobs" : "");
  }
  if (state.colorMode === "education") {
    const short = {
      "No formal educational credential": "No formal",
      "High school diploma or equivalent": "HS diploma",
      "Postsecondary nondegree award": "Postsecondary",
      "Some college, no degree": "Some college",
      "Associate's degree": "Associate's",
      "Bachelor's degree": "Bachelor's",
      "Master's degree": "Master's",
      "Doctoral or professional degree": "Doctoral/Prof",
    }[r.education] || "";
    return short + (r.jobs ? " · " + formatNumber(r.jobs) + " jobs" : "");
  }
  return "";
}

export function draw() {
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  ctx.fillRect(0, 0, canvas.width / state.dpr, canvas.height / state.dpr);

  for (const r of state.rects) {
    const isHovered = r === state.hovered;
    const g = GAP / 2;
    const rx = r.rx + g, ry = r.ry + g, rw = r.rw - g * 2, rh = r.rh - g * 2;
    if (rw <= 0 || rh <= 0) continue;

    ctx.fillStyle = tileColorCSS(r, isHovered ? 0.8 : 0.5);
    ctx.fillRect(rx, ry, rw, rh);

    if (isHovered) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.strokeRect(rx, ry, rw, rh); }

    if (rw > 14 && rh >= 7) {
      ctx.save();
      ctx.beginPath(); ctx.rect(rx + 1, ry + 1, rw - 2, rh - 2); ctx.clip();
      const fontSize = Math.min(13, Math.max(7, Math.min(rh - 2, rw / 4)));
      const textW = rw - 6;
      ctx.font = `500 ${fontSize}px -apple-system, system-ui, sans-serif`;
      ctx.fillStyle = isHovered ? "#fff" : "rgba(255,255,255,0.85)";
      ctx.textBaseline = "top";
      const lineH = fontSize + 1;
      const maxLines = Math.max(1, Math.floor((rh - 4) / lineH));
      const words = r.title.split(' ');
      const lines = [];
      let cur = '';
      for (const w of words) {
        const test = cur ? cur + ' ' + w : w;
        if (ctx.measureText(test).width > textW && cur) { lines.push(cur); cur = w; }
        else cur = test;
      }
      if (cur) lines.push(cur);
      for (let i = 0; i < Math.min(lines.length, maxLines); i++) {
        ctx.fillText(lines[i], rx + 3, ry + 2 + i * lineH);
      }
      const linesDrawn = Math.min(lines.length, maxLines);
      if (rh > 24 && rw > 50) {
        ctx.font = `400 ${Math.max(7, fontSize - 2)}px -apple-system, system-ui, sans-serif`;
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillText(tileSubInfo(r), rx + 3, ry + 2 + linesDrawn * lineH + 1);
      }
      ctx.restore();
    }
  }
}

export function hitTest(mx, my) {
  const rect = canvas.getBoundingClientRect();
  const cx = mx - rect.left, cy = my - rect.top;
  for (let i = state.rects.length - 1; i >= 0; i--) {
    const r = state.rects[i];
    if (cx >= r.rx && cx < r.rx + r.rw && cy >= r.ry && cy < r.ry + r.rh) return r;
  }
  return null;
}
