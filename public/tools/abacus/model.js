// The calculation core, ported line for line from financial_modeling_core.py. check.mjs proves they agree.
export const YEARS = [2026, 2027, 2028, 2029, 2030];
const sum = (a) => a.reduce((x, y) => x + y, 0);
export const inputs = (c) => { const b = c.base; return { rev: b.base_revenue, growth: b.growth_rates, cogs: b.cogs_percent, rd: b.rd_percent, sga: b.sga_percent, capex: b.capex_percent_of_revenue, dep: b.depreciation_years, ar: b.ar_days, inv: b.inventory_days, ap: b.ap_days, beta: b.typical_beta, debt: b.debt_ratio, kd: b.cost_of_debt, tg: b.terminal_growth_rate, rf: c.rf, mkt: c.mkt, tax: c.tax }; };
export const run = (a) => {
  const revenue = []; a.growth.reduce((r, g) => { const v = r * (1 + g); revenue.push(v); return v; }, a.rev);
  const cogs = revenue.map((r, i) => r * a.cogs[i]), rd = revenue.map((r, i) => r * a.rd[i]), sga = revenue.map((r, i) => r * a.sga[i]), capex = revenue.map((r, i) => r * a.capex[i]);
  const dep = revenue.map((_, i) => sum(capex.map((x, j) => (j <= i && i < j + a.dep ? x / a.dep : 0))));
  const gross = revenue.map((r, i) => r - cogs[i]), ebitda = gross.map((g, i) => g - rd[i] - sga[i]), ebit = ebitda.map((e, i) => e - dep[i]), taxes = ebit.map((e) => Math.max(0, e * a.tax)), net = ebit.map((e, i) => e - taxes[i]);
  const ar = revenue.map((r) => (r * a.ar) / 365), inv = cogs.map((c) => (c * a.inv) / 365), ap = cogs.map((c) => (c * a.ap) / 365), wc = ar.map((x, i) => x + inv[i] - ap[i]), dwc = wc.map((x, i) => (i ? x - wc[i - 1] : 0));
  const op = net.map((n, i) => n + dep[i] - dwc[i]), fcf = op.map((o, i) => o - capex[i]);
  const ke = a.rf + a.beta * (a.mkt - a.rf), wacc = (1 - a.debt) * ke + a.debt * a.kd * (1 - a.tax);
  const pv = fcf.map((f, i) => f / (1 + wacc) ** (i + 1)), tv = (fcf.at(-1) * (1 + a.tg)) / (wacc - a.tg), pvt = tv / (1 + wacc) ** fcf.length;
  let re = 0; const retained = net.map((n) => (re += n));
  return { revenue, cogs, gross, rd, sga, ebitda, dep, ebit, taxes, net, ar, inv, ap, wc, dwc, op, capex, fcf, retained, ke, wacc, pv, tv, pvt, pvf: sum(pv), ev: sum(pv) + pvt, a };
};
export const shift = (a, d) => ({ ...a, growth: a.growth.map((x) => x + (d.growth || 0)), cogs: a.cogs.map((x) => Math.max(0, x + (d.cogs || 0))), rd: a.rd.map((x) => Math.max(0, x + (d.rd || 0))), sga: a.sga.map((x) => Math.max(0, x + (d.sga || 0))), capex: a.capex.map((x) => Math.max(0, x + (d.capex || 0))), beta: a.beta + (d.beta || 0), tg: a.tg + (d.tg || 0), ar: Math.max(0, a.ar + (d.ar || 0)) });
// What the value would be at a given discount rate and long-run growth
export const at = (m, wacc, tg) => sum(m.fcf.map((f, i) => f / (1 + wacc) ** (i + 1))) + (m.fcf.at(-1) * (1 + tg)) / (wacc - tg) / (1 + wacc) ** m.fcf.length;
export const drivers = (c, d) => { const base = shift(inputs(c), d), v = run(base).ev, t = (l, k, by) => { const lo = run(shift(base, { [k]: -by })).ev - v, hi = run(shift(base, { [k]: by })).ev - v; return { l, k, by, lo, hi, w: Math.abs(hi - lo) }; };
  return [t('Sales growth', 'growth', 0.02), t('Cost of delivery', 'cogs', 0.02), t('Building the product', 'rd', 0.02), t('Selling and running it', 'sga', 0.02), t('Equipment', 'capex', 0.02), t('Growth after year five', 'tg', 0.005), t('Risk against the market', 'beta', 0.1), t('Days to get paid', 'ar', 10)].sort((x, y) => y.w - x.w); };
