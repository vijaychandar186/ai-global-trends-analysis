import { state } from '../state.js';
import { payColor, outlookColor } from '../colors.js';
import { SH3, SBIG, SLBL, STIER, SHBAR, SHIST, SHISTLBL, PAY_BANDS, EDU_GROUPS, OUTLOOK_TIERS } from '../config.js';
import { weightedAvgByGroups, renderTiers, renderHbars } from './shared.js';

export function updatePayStats(totalJobs) {
  let wS = 0, wC = 0;
  for (const d of state.data) { if (d.pay != null && d.jobs) { wS += d.pay * d.jobs; wC += d.jobs; } }
  const avg = wC > 0 ? wS / wC : 0;
  document.getElementById('block2').innerHTML =
    `<h3 style="${SH3}">Avg. pay</h3>
     <div style="${SBIG}"><span style="color:${payColor(avg, 1)}">$${Math.round(avg / 1000)}K</span></div>
     <div style="${SLBL}">job-weighted</div>`;

  const buckets = [
    { lo: 0, hi: 30000, mid: 25000 }, { lo: 30000, hi: 40000, mid: 35000 },
    { lo: 40000, hi: 55000, mid: 47000 }, { lo: 55000, hi: 75000, mid: 65000 },
    { lo: 75000, hi: 100000, mid: 87000 }, { lo: 100000, hi: Infinity, mid: 130000 },
  ];
  const histJobs = buckets.map(() => 0);
  for (const d of state.data) {
    if (d.pay != null && d.jobs) {
      const i = buckets.findIndex(b => d.pay >= b.lo && d.pay < b.hi);
      if (i >= 0) histJobs[i] += d.jobs;
    }
  }
  const maxH = Math.max(...histJobs);
  document.getElementById('block3').innerHTML =
    `<h3 style="${SH3}">Jobs by pay</h3>
     <div style="${SHIST}">${histJobs.map((c, i) => `<div style="flex:1;border-radius:1px 1px 0 0;min-height:1px;height:${Math.max(2, maxH > 0 ? c / maxH * 100 : 0)}%;background:${payColor(buckets[i].mid, 0.7)}"></div>`).join('')}</div>
     <div style="${SHISTLBL}"><span>$30K</span><span>$65K</span><span>$100K+</span></div>`;

  const tiers = PAY_BANDS.map(t => {
    let jobs = 0;
    for (const d of state.data) { if (d.pay != null && d.jobs && d.pay >= t.min && d.pay < t.max) jobs += d.jobs; }
    return { ...t, jobs, color: payColor(t.max === Infinity ? 130000 : (t.min + t.max) / 2, 1) };
  });
  document.getElementById('block4').innerHTML = `<h3 style="${SH3}">Pay tiers</h3><div style="${STIER}">${renderTiers(tiers, totalJobs)}</div>`;

  const logScale = v => Math.max(0, Math.min(100,
    (Math.log(Math.max(25000, v)) - Math.log(25000)) / (Math.log(250000) - Math.log(25000)) * 100));

  const byEdu = weightedAvgByGroups(EDU_GROUPS, (d, g) => g.match.includes(d.education), d => d.pay);
  document.getElementById('block5').innerHTML = `<h3 style="${SH3}">Pay by education</h3><div style="${SHBAR}">${renderHbars(byEdu.map(g => ({
    label: g.label, val: '$' + Math.round(g.avg / 1000) + 'K', pct: logScale(g.avg), color: payColor(g.avg, 0.8),
  })))}</div>`;

  const byOl = weightedAvgByGroups(OUTLOOK_TIERS, (d, g) => d.outlook != null && d.outlook >= g.min && d.outlook <= g.max, d => d.pay);
  document.getElementById('block6').innerHTML = `<h3 style="${SH3}">Pay by outlook</h3><div style="${SHBAR}">${renderHbars(byOl.map(g => ({
    label: g.label.replace(/ \(.*/, ''), val: '$' + Math.round(g.avg / 1000) + 'K', pct: logScale(g.avg), color: payColor(g.avg, 0.8),
  })))}</div>`;

  let totalWages = 0;
  for (const d of state.data) { if (d.pay != null && d.jobs) totalWages += d.pay * d.jobs; }
  document.getElementById('block7').innerHTML =
    `<h3 style="${SH3}">Total wages</h3>
     <div style="${SBIG}">$${(totalWages / 1e12).toFixed(1)}T</div>
     <div style="${SLBL}">annual</div>`;
  document.getElementById('block8').innerHTML = '';
}
