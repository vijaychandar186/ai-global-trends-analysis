import { state } from '../state.js';
import { formatNumber } from '../format.js';

export function weightedAvgByGroups(groups, filterFn, metricFn) {
  return groups.map(g => {
    let wS = 0, wC = 0;
    for (const d of state.data) {
      const v = metricFn(d);
      if (v != null && d.jobs && filterFn(d, g)) { wS += v * d.jobs; wC += d.jobs; }
    }
    return { ...g, avg: wC > 0 ? wS / wC : 0, jobs: wC };
  });
}

export function renderTiers(tiers, totalJobs) {
  return tiers.map(t => `
    <div style="display:flex;align-items:center;gap:6px;font-size:12px;">
      <div style="width:10px;height:10px;border-radius:2px;flex-shrink:0;background:${t.color}"></div>
      <span style="flex:1;color:var(--muted-foreground);white-space:nowrap;">${t.label}</span>
      <span style="text-align:right;white-space:nowrap;">${formatNumber(t.jobs)}</span>
      <span style="text-align:right;width:30px;color:var(--muted-foreground);font-size:11px;">${totalJobs > 0 ? (t.jobs / totalJobs * 100).toFixed(0) : 0}%</span>
    </div>`).join('');
}

export function renderHbars(items) {
  return items.map(it => `
    <div style="display:flex;align-items:center;gap:6px;font-size:12px;">
      <span style="width:72px;flex-shrink:0;color:var(--muted-foreground);font-size:11px;text-align:right;">${it.label}</span>
      <div style="flex:1;height:12px;background:var(--muted);border-radius:2px;overflow:hidden;min-width:36px;">
        <div style="height:100%;width:${it.pct}%;background:${it.color};border-radius:2px;"></div>
      </div>
      <span style="width:30px;flex-shrink:0;font-size:11px;color:var(--foreground);text-align:right;">${it.val}</span>
    </div>`).join('');
}
