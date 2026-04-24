import { state } from '../state.js';
import { outlookColor } from '../colors.js';
import { SH3, SBIG, SLBL, STIER, SHBAR, SHIST, SHISTLBL, PAY_BANDS, EDU_GROUPS, OUTLOOK_TIERS } from '../config.js';
import { weightedAvgByGroups, renderTiers, renderHbars } from './shared.js';

export function updateOutlookStats(totalJobs) {
  let wS = 0, wC = 0;
  for (const d of state.data) { if (d.outlook != null && d.jobs) { wS += d.outlook * d.jobs; wC += d.jobs; } }
  const avg = wC > 0 ? wS / wC : 0;
  document.getElementById('block2').innerHTML =
    `<h3 style="${SH3}">Avg. outlook</h3>
     <div style="${SBIG}"><span style="color:${outlookColor(avg, 1)}">${avg > 0 ? '+' : ''}${avg.toFixed(1)}%</span></div>
     <div style="${SLBL}">job-weighted</div>`;

  const buckets = [
    { lo: -Infinity, hi: -1, mid: -5 }, { lo: 0, hi: 2, mid: 1 }, { lo: 3, hi: 5, mid: 4 },
    { lo: 6, hi: 8, mid: 7 }, { lo: 9, hi: 14, mid: 11 }, { lo: 15, hi: Infinity, mid: 20 },
  ];
  const histJobs = buckets.map(() => 0);
  for (const d of state.data) {
    if (d.outlook != null && d.jobs) {
      const i = buckets.findIndex(b => d.outlook >= b.lo && d.outlook <= b.hi);
      if (i >= 0) histJobs[i] += d.jobs;
    }
  }
  const maxH = Math.max(...histJobs);
  document.getElementById('block3').innerHTML =
    `<h3 style="${SH3}">Jobs by outlook</h3>
     <div style="${SHIST}">${histJobs.map((c, i) => `<div style="flex:1;border-radius:1px 1px 0 0;min-height:1px;height:${Math.max(2, maxH > 0 ? c / maxH * 100 : 0)}%;background:${outlookColor(buckets[i].mid, 0.7)}"></div>`).join('')}</div>
     <div style="${SHISTLBL}"><span>&lt;0%</span><span>5%</span><span>15%+</span></div>`;

  const tiers = OUTLOOK_TIERS.map(t => {
    let jobs = 0;
    for (const d of state.data) { if (d.outlook != null && d.jobs && d.outlook >= t.min && d.outlook <= t.max) jobs += d.jobs; }
    return { ...t, jobs, color: outlookColor((t.min === -Infinity ? -8 : t.max === Infinity ? 20 : (t.min + t.max) / 2), 1) };
  });
  document.getElementById('block4').innerHTML = `<h3 style="${SH3}">Outlook tiers</h3><div style="${STIER}">${renderTiers(tiers, totalJobs)}</div>`;

  const byPay = weightedAvgByGroups(PAY_BANDS, (d, g) => d.pay != null && d.pay >= g.min && d.pay < g.max, d => d.outlook);
  document.getElementById('block5').innerHTML = `<h3 style="${SH3}">Outlook by pay</h3><div style="${SHBAR}">${renderHbars(byPay.map(g => ({
    label: g.label, val: (g.avg > 0 ? '+' : '') + g.avg.toFixed(1) + '%',
    pct: Math.max(0, Math.min(100, (g.avg + 10) / 30 * 100)), color: outlookColor(g.avg, 0.8),
  })))}</div>`;

  const byEdu = weightedAvgByGroups(EDU_GROUPS, (d, g) => g.match.includes(d.education), d => d.outlook);
  document.getElementById('block6').innerHTML = `<h3 style="${SH3}">Outlook by education</h3><div style="${SHBAR}">${renderHbars(byEdu.map(g => ({
    label: g.label, val: (g.avg > 0 ? '+' : '') + g.avg.toFixed(1) + '%',
    pct: Math.max(0, Math.min(100, (g.avg + 10) / 30 * 100)), color: outlookColor(g.avg, 0.8),
  })))}</div>`;

  let declining = 0;
  for (const d of state.data) { if (d.outlook != null && d.outlook < 0 && d.jobs) declining += d.jobs; }
  document.getElementById('block7').innerHTML =
    `<h3 style="${SH3}">Declining jobs</h3>
     <div style="${SBIG};color:${outlookColor(-5, 1)}">${(declining / 1e6).toFixed(1)}M</div>
     <div style="${SLBL}">negative outlook</div>`;

  let growing = 0;
  for (const d of state.data) { if (d.outlook != null && d.outlook > 0 && d.jobs) growing += d.jobs; }
  document.getElementById('block8').innerHTML =
    `<h3 style="${SH3}">Growing jobs</h3>
     <div style="${SBIG};color:${outlookColor(10, 1)}">${(growing / 1e6).toFixed(1)}M</div>
     <div style="${SLBL}">positive outlook</div>`;
}
