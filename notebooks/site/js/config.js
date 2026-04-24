export const SH3      = 'font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted-foreground);';
export const SBIG     = 'font-size:32px;font-weight:700;letter-spacing:-0.03em;line-height:1;';
export const SLBL     = 'font-size:11px;color:var(--muted-foreground);';
export const STIER    = 'display:flex;flex-direction:column;gap:3px;';
export const SHBAR    = 'display:flex;flex-direction:column;gap:3px;';
export const SHIST    = 'display:flex;align-items:flex-end;gap:2px;height:54px;';
export const SHISTLBL = 'display:flex;justify-content:space-between;font-size:10px;color:var(--muted-foreground);margin-top:2px;';

export const BTN_ACTIVE   = ['bg-[var(--secondary)]', 'text-[var(--foreground)]', 'border-[var(--border)]'];
export const BTN_INACTIVE = ['bg-transparent', 'text-[var(--muted-foreground)]', 'border-[var(--border)]', 'hover:bg-[var(--muted)]'];

export const MARGIN = 12;
export const GAP    = 1.5;

export const EDU_LEVELS = [
  "No formal educational credential",
  "High school diploma or equivalent",
  "Postsecondary nondegree award",
  "Some college, no degree",
  "Associate's degree",
  "Bachelor's degree",
  "Master's degree",
  "Doctoral or professional degree",
];

export const PAY_BANDS = [
  { label: "<$35K",    min: 0,      max: 35000  },
  { label: "$35–50K",  min: 35000,  max: 50000  },
  { label: "$50–75K",  min: 50000,  max: 75000  },
  { label: "$75–100K", min: 75000,  max: 100000 },
  { label: "$100K+",   min: 100000, max: Infinity },
];

export const EDU_GROUPS = [
  { label: "No degree/HS",  match: ["No formal educational credential", "High school diploma or equivalent"] },
  { label: "Postsec/Assoc", match: ["Postsecondary nondegree award", "Some college, no degree", "Associate's degree"] },
  { label: "Bachelor's",    match: ["Bachelor's degree"] },
  { label: "Master's",      match: ["Master's degree"] },
  { label: "Doctoral/Prof", match: ["Doctoral or professional degree"] },
];

export const OUTLOOK_TIERS = [
  { label: "Declining (<0%)",    min: -Infinity, max: -1  },
  { label: "Slow (0–3%)",        min: 0,         max: 3   },
  { label: "Average (4–7%)",     min: 4,         max: 7   },
  { label: "Fast (8–14%)",       min: 8,         max: 14  },
  { label: "Much faster (15%+)", min: 15,        max: Infinity },
];

export const LEGEND_CONFIG = {
  exposure:  { low: "Low",       high: "High"    },
  outlook:   { low: "Declining", high: "Growing" },
  pay:       { low: "$25K",      high: "$250K"   },
  education: { low: "No degree", high: "Doctoral" },
};
