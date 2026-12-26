// Return calculations. All gross: before fees and carry.
const YEAR_MS = 31557600000;
const AT_COST = ['Held at cost', 'Active', 'Pending deployment', 'Closing', 'Monitoring'];

const heldAtCost = (c) => AT_COST.includes(c.status) && (c.moic == null || Math.abs(c.moic - 1) < 0.005);

// What a position is worth now. At cost it is worth what was paid in, not what
// was committed, so money that has not moved yet never counts as value.
export function navOf(c) {
  if (c.status === 'Written off' || c.status === 'Exited') return 0;
  return heldAtCost(c) || c.holding == null ? c.disb || 0 : c.holding;
}

// "2024-05" or "2024-05-20" to a Date. A month on its own means the 15th.
export function toDate(v) {
  const [y, m, d] = String(v).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 15);
}

// IRR for cash flows on uneven dates. flows is [[Date, amount], ...] with money
// out negative. Solved by bisection, which is slower than Newton but cannot
// diverge. Returns null when there is under about three weeks of history or no
// answer between -99% and 2,000%.
export function xirr(flows) {
  if (!flows || flows.length < 2) return null;
  if (!flows.some((f) => f[1] > 0.00001)) return -1;
  const start = Math.min(...flows.map((f) => f[0].getTime()));
  const byYear = flows.map((f) => [(f[0].getTime() - start) / YEAR_MS, f[1]]);
  if (Math.max(...byYear.map((f) => f[0])) < 0.05) return null;
  const npv = (r) => byYear.reduce((t, [years, amt]) => t + amt / (1 + r) ** years, 0);
  let lo = -0.99;
  let hi = 20;
  let atLo = npv(lo);
  if (atLo * npv(hi) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const atMid = npv(mid);
    if (Math.abs(atMid) < 1e-9) return mid;
    if (atLo * atMid < 0) hi = mid;
    else {
      lo = mid;
      atLo = atMid;
    }
  }
  return (lo + hi) / 2;
}
