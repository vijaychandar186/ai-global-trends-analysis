import { state } from '../state.js';
import { exposureColor, payColor } from '../colors.js';
import { SH3, SBIG, SLBL, STIER, SHBAR, SHIST, SHISTLBL, PAY_BANDS, EDU_GROUPS } from '../config.js';
import { weightedAvgByGroups, renderTiers, renderHbars } from './shared.js';

export function updateExposureStats(totalJobs) {
  let wS = 0, wC = 0;
  for (const d of state.data) { if (d.exposure != null && d.jobs) { wS += d.exposure * d.jobs; wC += d.jobs; } }
  const avg = wC > 0 ? wS / wC : 0;
  document.getElementById('block2').innerHTML =
    `<h3 style="${SH3}">Avg. exposure</h3>
     <div style="${SBIG}"><span style="color:${exposureColor(avg, 1)}">${avg.toFixed(1)}</span></div>
     <div style="${SLBL}">job-weighted, 0–10</div>`;

  const histogram = new Array(11).fill(0);
  for (const d of state.data) { if (d.exposure != null && d.jobs) histogram[d.exposure] += d.jobs; }
  const maxH = Math.max(...histogram);
  document.getElementById('block3').innerHTML =
    `<h3 style="${SH3}">Jobs by exposure</h3>
     <div style="${SHIST}">${histogram.map((c, i) => `<div style="flex:1;border-radius:1px 1px 0 0;min-height:1px;height:${Math.max(2, maxH > 0 ? c / maxH * 100 : 0)}%;background:${exposureColor(i, 0.7)}"></div>`).join('')}</div>
     <div style="${SHISTLBL}"><span>0</span><span>5</span><span>10</span></div>`;

  const tierDefs = [
    { label: "Minimal (0–1)",   lo: 0, hi: 1,  mid: 0.5 },
    { label: "Low (2–3)",       lo: 2, hi: 3,  mid: 2.5 },
    { label: "Moderate (4–5)",  lo: 4, hi: 5,  mid: 4.5 },
    { label: "High (6–7)",      lo: 6, hi: 7,  mid: 6.5 },
    { label: "Very high (8–10)",lo: 8, hi: 10, mid: 9   },
  ];
  const tiers = tierDefs.map(t => {
    let jobs = 0;
    for (const d of state.data) { if (d.exposure != null && d.jobs && d.exposure >= t.lo && d.exposure <= t.hi) jobs += d.jobs; }
    return { ...t, jobs, color: exposureColor(t.mid, 1) };
  });
  document.getElementById('block4').innerHTML = `<h3 style="${SH3}">Exposure tiers</h3><div style="${STIER}">${renderTiers(tiers, totalJobs)}</div>`;

  const byPay = weightedAvgByGroups(PAY_BANDS, (d, g) => d.pay != null && d.pay >= g.min && d.pay < g.max, d => d.exposure);
  document.getElementById('block5').innerHTML = `<h3 style="${SH3}">Exposure by pay</h3><div style="${SHBAR}">${renderHbars(byPay.map(g => ({
    label: g.label, val: g.avg.toFixed(1), pct: g.avg / 10 * 100, color: exposureColor(g.avg, 0.8),
  })))}</div>`;

  const byEdu = weightedAvgByGroups(EDU_GROUPS, (d, g) => g.match.includes(d.education), d => d.exposure);
  document.getElementById('block6').innerHTML = `<h3 style="${SH3}">Exposure by education</h3><div style="${SHBAR}">${renderHbars(byEdu.map(g => ({
    label: g.label, val: g.avg.toFixed(1), pct: g.avg / 10 * 100, color: exposureColor(g.avg, 0.8),
  })))}</div>`;

  let wagesExposed = 0;
  for (const d of state.data) { if (d.exposure != null && d.exposure >= 7 && d.jobs && d.pay) wagesExposed += d.jobs * d.pay; }
  document.getElementById('block7').innerHTML =
    `<h3 style="${SH3}">Wages exposed</h3>
     <div style="${SBIG};color:${exposureColor(8, 1)}">$${(wagesExposed / 1e12).toFixed(1)}T</div>
     <div style="${SLBL}">annual, in jobs scoring 7+</div>`;
  document.getElementById('block8').innerHTML = '';
}
