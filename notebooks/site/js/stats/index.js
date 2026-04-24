import { state } from '../state.js';
import { updateOutlookStats }   from './outlook.js';
import { updatePayStats }       from './pay.js';
import { updateEducationStats } from './education.js';
import { updateExposureStats }  from './exposure.js';

export function updateStats() {
  const totalJobs = state.data.reduce((s, d) => s + (d.jobs || 0), 0);
  document.getElementById('statTotalJobs').textContent = (totalJobs / 1e6).toFixed(0) + 'M';
  if      (state.colorMode === 'outlook')   updateOutlookStats(totalJobs);
  else if (state.colorMode === 'pay')       updatePayStats(totalJobs);
  else if (state.colorMode === 'education') updateEducationStats(totalJobs);
  else                                      updateExposureStats(totalJobs);
}
