import { state } from '../state.js';
import { eduColor, payColor, outlookColor } from '../colors.js';
import { SH3, SBIG, SLBL, STIER, SHBAR, SHIST, SHISTLBL, EDU_GROUPS } from '../config.js';
import { weightedAvgByGroups, renderTiers, renderHbars } from './shared.js';

export function updateEducationStats(totalJobs) {
  let bsJobs = 0;
  for (const d of state.data) {
    if (d.jobs && ["Bachelor's degree", "Master's degree", "Doctoral or professional degree"].includes(d.education))
      bsJobs += d.jobs;
  }
  document.getElementById('block2').innerHTML =
    `<h3 style="${SH3}">Bachelor's+</h3>
     <div style="${SBIG}"><span style="color:${eduColor(5, 1)}">${(bsJobs / totalJobs * 100).toFixed(0)}%</span></div>
     <div style="${SLBL}">of all jobs</div>`;

  const groups = EDU_GROUPS.map((g, i) => {
    let jobs = 0;
    for (const d of state.data) { if (d.jobs && g.match.includes(d.education)) jobs += d.jobs; }
    return { ...g, jobs, idx: i };
  });
  const maxH = Math.max(...groups.map(g => g.jobs));
  document.getElementById('block3').innerHTML =
    `<h3 style="${SH3}">Jobs by education</h3>
     <div style="${SHIST}">${groups.map(g => `<div style="flex:1;border-radius:1px 1px 0 0;min-height:1px;height:${Math.max(2, maxH > 0 ? g.jobs / maxH * 100 : 0)}%;background:${eduColor(g.idx * 2, 0.7)}"></div>`).join('')}</div>
     <div style="${SHISTLBL}"><span>HS</span><span>BS</span><span>PhD</span></div>`;

  const tiers = groups.map((g, i) => ({ label: g.label, jobs: g.jobs, color: eduColor(i * 2, 1) }));
  document.getElementById('block4').innerHTML = `<h3 style="${SH3}">Education tiers</h3><div style="${STIER}">${renderTiers(tiers, totalJobs)}</div>`;

  const logScale = v => Math.max(0, Math.min(100,
    (Math.log(Math.max(25000, v)) - Math.log(25000)) / (Math.log(250000) - Math.log(25000)) * 100));

  const payByEdu = weightedAvgByGroups(EDU_GROUPS, (d, g) => g.match.includes(d.education), d => d.pay);
  document.getElementById('block5').innerHTML = `<h3 style="${SH3}">Avg pay by education</h3><div style="${SHBAR}">${renderHbars(payByEdu.map(g => ({
    label: g.label, val: '$' + Math.round(g.avg / 1000) + 'K', pct: logScale(g.avg), color: payColor(g.avg, 0.8),
  })))}</div>`;

  const olByEdu = weightedAvgByGroups(EDU_GROUPS, (d, g) => g.match.includes(d.education), d => d.outlook);
  document.getElementById('block6').innerHTML = `<h3 style="${SH3}">Avg outlook by education</h3><div style="${SHBAR}">${renderHbars(olByEdu.map(g => ({
    label: g.label, val: (g.avg > 0 ? '+' : '') + g.avg.toFixed(1) + '%',
    pct: Math.max(0, Math.min(100, (g.avg + 10) / 30 * 100)), color: outlookColor(g.avg, 0.8),
  })))}</div>`;

  let noDeg = 0;
  for (const d of state.data) {
    if (d.jobs && ["No formal educational credential", "High school diploma or equivalent"].includes(d.education))
      noDeg += d.jobs;
  }
  document.getElementById('block7').innerHTML =
    `<h3 style="${SH3}">No degree / HS</h3>
     <div style="${SBIG}">${(noDeg / 1e6).toFixed(1)}M</div>
     <div style="${SLBL}">jobs, no degree required</div>`;
  document.getElementById('block8').innerHTML = '';
}
