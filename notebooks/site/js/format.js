export function formatNumber(n) {
  if (n == null) return "—";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return Math.round(n / 1e3) + "K";
  return n.toLocaleString();
}

export function formatPay(n) {
  return n == null ? "—" : "$" + n.toLocaleString();
}
