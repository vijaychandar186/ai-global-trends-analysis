import { state } from './state.js';
import { EDU_LEVELS } from './config.js';

function boostContrast(t) {
  const c = (t - 0.5) * 2;
  const b = Math.sign(c) * Math.pow(Math.abs(c), 0.55);
  return b / 2 + 0.5;
}

export function greenRedCSS(t, alpha) {
  t = boostContrast(Math.max(0, Math.min(1, t)));
  let r, g, b;
  if (t < 0.5) {
    const s = t / 0.5;
    r = Math.round(30 + s * 200);
    g = Math.round(180 - s * 20);
    b = Math.round(40 - s * 20);
  } else {
    const s = (t - 0.5) / 0.5;
    r = Math.round(230 + s * 25);
    g = Math.round(160 - s * 130);
    b = Math.round(20 - s * 5);
  }
  return `rgba(${r},${g},${b},${alpha})`;
}

export function outlookColor(v, a) {
  if (v == null) return `rgba(128,128,128,${a})`;
  return greenRedCSS(1 - Math.max(0, Math.min(1, (v + 12) / 24)), a);
}

export function payColor(v, a) {
  if (v == null) return `rgba(128,128,128,${a})`;
  const t = 1 - (Math.log(Math.max(25000, Math.min(250000, v))) - Math.log(25000)) / (Math.log(250000) - Math.log(25000));
  return greenRedCSS(t, a);
}

export function eduColor(idx, a) {
  if (idx < 0) return `rgba(128,128,128,${a})`;
  return greenRedCSS(1 - idx / (EDU_LEVELS.length - 1), a);
}

export function exposureColor(v, a) {
  if (v == null) return `rgba(128,128,128,${a})`;
  return greenRedCSS(v / 10, a);
}

export function tileColorCSS(d, alpha) {
  if (state.colorMode === "exposure")  return exposureColor(d.exposure, alpha);
  if (state.colorMode === "outlook")   return outlookColor(d.outlook, alpha);
  if (state.colorMode === "pay")       return payColor(d.pay, alpha);
  if (state.colorMode === "education") return eduColor(EDU_LEVELS.indexOf(d.education), alpha);
  return `rgba(128,128,128,${alpha})`;
}
