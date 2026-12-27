// The six example builds, running in the browser. Each function follows the rules of the release in library/example-builds.
// checks/same_as_release.py runs the Python release and this file on the same messy exports and compares every figure.

/** Rows as Python's csv.DictReader gives them: { row, line, bad }. bad = the row has too many or too few fields. */
export function csv(text) {
  const recs = []; let rec = [], f = '', q = false, any = false; const t = text.replace(/^\uFEFF/, '');
  const end = () => { rec.push(f); f = ''; if (rec.length > 1 || rec[0] !== '' || any) recs.push(rec); rec = []; any = false; };
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"' && f === '') { q = true; any = true; } else if (c === ',') { rec.push(f); f = ''; any = true; } else if (c === '\n') end(); else if (c !== '\r') f += c; }
  if (f !== '' || rec.length || any) end();
  const head = recs.shift() || [];
  return { head, rows: recs.map((r, i) => ({ line: i + 2, bad: r.length !== head.length, row: Object.fromEntries(head.map((h, j) => [h, r[j] ?? ''])) })) };
}
/** Python's round(x, 2): exact ties go to the even digit. */
export const r2 = (x) => { const v = x * 8; if (Number.isInteger(v) && v % 2) { const lo = Math.floor(x * 100); return (lo % 2 ? lo + 1 : lo) / 100; } return Number(x.toFixed(2)); };
const num = (s) => { const t = String(s).trim(); if (!/^[+-]?(\d+(_?\d+)*\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) throw new Error('not a number'); return Number(t); };
const amount = (s) => num(String(s).trim().replaceAll('$', '').replaceAll(',', ''));
export const usd = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const real = (y, m, d, h = 0, i = 0) => { const t = Date.UTC(y, m - 1, d, h, i), D = new Date(t); return D.getUTCMonth() === m - 1 && D.getUTCDate() === d && h < 24 && i < 60 ? t : null; };
const MIN = 60000, DAY = 86400000;

/* 1. Reorder points: retail planning */
function normal(p) { // the inverse normal curve, by the same published method Python uses (Wichura, AS241)
  const q = p - 0.5; const poly = (c, r) => c.reduce((a, k) => a * r + k, 0);
  if (Math.abs(q) <= 0.425) { const r = 0.180625 - q * q; return q * poly([2509.0809287301226727, 33430.575583588128105, 67265.770927008700853, 45921.953931549871457, 13731.693765509461125, 1971.5909503065514427, 133.14166789178437745, 3.387132872796366608], r) / poly([5226.495278852545925, 28729.085735721942674, 39307.89580009271061, 21213.794301586595867, 5394.1960214247511077, 687.1870074920579083, 42.313330701600911252, 1], r); }
  let r = Math.sqrt(-Math.log(q <= 0 ? p : 1 - p)), x;
  if (r <= 5) { r -= 1.6; x = poly([7.7454501427834140764e-4, 0.0227238449892691845833, 0.24178072517745061177, 1.27045825245236838258, 3.64784832476320460504, 5.7694972214606914055, 4.6303378461565452959, 1.42343711074968357734], r) / poly([1.05075007164441684324e-9, 5.475938084995344946e-4, 0.0151986665636164571966, 0.14810397642748007459, 0.68976733498510000455, 1.6763848301838038494, 2.05319162663775882187, 1], r); }
  else { r -= 5; x = poly([2.01033439929228813265e-7, 2.71155556874348757815e-5, 0.0012426609473880784386, 0.026532189526576123093, 0.29656057182850489123, 1.7848265399172913358, 5.4637849111641143699, 6.6579046435011037772], r) / poly([2.04426310338993978564e-15, 1.4215117583164458887e-7, 1.8463183175100546818e-5, 7.868691311456132591e-4, 0.0148753612908506148525, 0.13692988092273580531, 0.59983220655588793769, 1], r); }
  return q < 0 ? -x : x;
}
const saleDay = (s) => { let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s.trim()); if (m) return real(+m[1], +m[2], +m[3]); m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s.trim()); return m ? real(+m[3], +m[2], +m[1]) : null; };
export function replenish({ sales, settings }) {
  const S = new Map(), P = [], seen = new Set(), dem = new Map(), dates = [];
  for (const { row: r } of csv(settings).rows) { const t = r.service_level.trim(), v = t.endsWith('%') ? num(t.slice(0, -1)) / 100 : num(t); S.set(r.store.trim().toUpperCase() + '|' + r.sku.trim(), { lead: +r.lead_time_days, sl: v > 1 ? v / 100 : v, pack: +r.case_pack, on: +r.on_hand }); }
  const known = [...new Set([...S.keys()].map((k) => k.split('|')[1]))].sort(), strip = (x) => x.replace(/^0+/, '');
  for (const { line: i, row: r } of csv(sales).rows) {
    const raw = ['store', 'sku', 'date', 'qty', 'unit'].map((c) => r[c] || ''), key = JSON.stringify(raw);
    if (seen.has(key)) { P.push(['duplicate', i, 'repeats an earlier row']); continue; } seen.add(key);
    const day = saleDay(raw[2]); if (day === null) { P.push(['bad date', i, raw[2]]); continue; }
    const store = raw[0].trim().toUpperCase(), c = raw[1].trim(); let code = known.includes(c) ? c : null; if (!code) { const h = known.filter((k) => strip(k) === strip(c)); if (h.length === 1) code = h[0]; }
    if (!code) { P.push(['unknown product', i, raw[1]]); continue; }
    if (!raw[3].trim()) { P.push(['blank quantity', i, '']); continue; }
    let q = Math.trunc(num(raw[3])); if (q < 0) { P.push(['return', i, String(q)]); continue; }
    const k = store + '|' + code, s = S.get(k); if (!s) { P.push(['no settings', i, `${store} ${code}`]); continue; }
    if (raw[4].trim().toLowerCase() === 'case') q *= s.pack;
    dates.push(day); if (!dem.has(k)) dem.set(k, new Map()); dem.get(k).set(day, (dem.get(k).get(day) || 0) + q);
  }
  if (!dates.length) return { rows: [], problems: P };
  const a = Math.min(...dates), n = (Math.max(...dates) - a) / DAY + 1, rows = [];
  for (const [k, s] of [...S].sort(([x], [y]) => (x < y ? -1 : 1))) {
    const v = Array.from({ length: n }, (_, d) => dem.get(k)?.get(a + d * DAY) || 0), sum = v.reduce((x, y) => x + y, 0), sq = v.reduce((x, y) => x + y * y, 0);
    const mean = sum / n, sd = n > 1 ? Math.sqrt((n * sq - sum * sum) / (n * (n - 1))) : 0, ss = normal(s.sl) * sd * Math.sqrt(s.lead), rop = Math.ceil(mean * s.lead + ss), need = Math.max(0, rop - s.on), [store, sku] = k.split('|');
    rows.push({ store, sku, on_hand: s.on, safety_stock: r2(ss), reorder_point: rop, order: Math.ceil(need / s.pack) * s.pack });
  }
  return { rows, problems: P };
}

/* 2. Loan payments: lending */
export const payment = (p, pct, n) => { const r = pct / 100 / 12; return r2(r === 0 ? p / n : (p * r) / (1 - (1 + r) ** -n)); };
export function schedule(p, pct, n, extra = 0) {
  const r = pct / 100 / 12, pay = payment(p, pct, n), out = []; let bal = r2(p);
  for (let m = 1; m <= n; m++) { const i = r2(bal * r); if (m === n || pay - i + extra >= bal) { out.push([m, r2(bal + i), i, bal, 0]); break; } const paid = r2(pay - i + extra); bal = r2(bal - paid); out.push([m, r2(pay + extra), i, paid, bal]); }
  return out;
}
export function loans({ loans: text }) {
  const P = [], ok = [], ver = new Map(), seen = new Set(), L = [];
  for (const x of csv(text).rows) (x.bad ? P.push(['malformed row', x.line, 'wrong number of fields']) : ok.push(x));
  const raw = (r) => JSON.stringify(Object.values(r).map((v) => v.trim()));
  for (const { row: r } of ok) { const k = r.loan_id.trim(); if (!ver.has(k)) ver.set(k, new Set()); ver.get(k).add(raw(r)); }
  for (const { line: i, row: r } of ok) {
    const id = r.loan_id.trim(); if (ver.get(id).size > 1) { P.push(['conflicting loan id', i, id]); continue; }
    if (seen.has(raw(r))) { P.push(['duplicate', i, id]); continue; } seen.add(raw(r));
    let p, rate, y, extra; try { p = amount(r.principal); } catch { P.push(['invalid amount', i, r.principal]); continue; }
    const rt = r.annual_rate.trim(), pct = rt.endsWith('%'); try { rate = num(rt.replace(/%+$/, '')); y = num(r.years); } catch { P.push(['invalid term', i, `${rt}, ${r.years} years`]); continue; }
    const m = y * 12; if (p <= 0) { P.push(['invalid amount', i, String(p)]); continue; }
    if (m <= 0 || !Number.isInteger(m)) { P.push(['invalid term', i, `${y} years is not a whole number of months`]); continue; }
    if (!pct && rate > 0 && rate < 1) { P.push(['ambiguous rate', i, `${rt} could be a fraction or a percent`]); continue; }
    if (rate > 100) { P.push(['implausible rate', i, rt]); continue; }
    try { extra = amount(r.extra_monthly || '0'); if (extra < 0) throw 0; } catch { P.push(['invalid amount', i, `extra payment ${r.extra_monthly}`]); continue; }
    const S = schedule(p, rate, m, extra); L.push({ loan: id, amount: p, rate, months: S.length, payment: payment(p, rate, m), extra, interest: r2(S.reduce((a, x) => a + x[2], 0)) });
  }
  return { rows: L, problems: P };
}

/* 3. Earned value: capital projects */
function budget(s, unit) { let t = String(s).trim().replaceAll('$', '').replaceAll(',', ''); if (t.startsWith('(') !== t.endsWith(')')) throw new Error('bracket'); const neg = t.startsWith('('); let v = num(t.replace(/^[()]+|[()]+$/g, '')); if (neg) v = -v; return unit.trim().toLowerCase() === 'k' ? v * 1000 : v; }
const month = (s) => { let m = /^(\d{4})-(\d{2})$/.exec(s.trim()); if (m) return m[1] + '-' + m[2]; m = /^(\d{2})\/(\d{4})$/.exec(s.trim()); return m ? m[2] + '-' + m[1] : null; };
export function earned(bac, pv, ev, ac) {
  const cpi = ac ? ev / ac : null, spi = pv ? ev / pv : null, eac = cpi ? bac / cpi : null;
  return { bac, pv, ev, ac, cv: ev - ac, sv: ev - pv, cpi, spi, eac, tcpi: bac !== ac ? (bac - ev) / (bac - ac) : null, status: (cpi !== null && cpi < 0.9) || (spi !== null && spi < 0.9) ? 'at risk' : 'on track' };
}
export function evm({ evm: text }) {
  const P = [], V = [], G = new Map();
  for (const { line: i, row: r, bad } of csv(text).rows) {
    if (bad) { P.push(['malformed row', i, 'wrong number of fields']); continue; }
    const pkg = r.package.trim(), when = month(r.period); if (!when) { P.push(['invalid period', i, r.period]); continue; }
    let v; try { v = ['bac', 'pv', 'ev', 'ac'].map((c) => budget(r[c], r.unit || '')); } catch { P.push(['invalid amount', i, `${pkg} has an amount that is not a number`]); continue; }
    if (Math.min(v[1], v[2], v[3]) < 0 || v[0] <= 0) { P.push(['invalid amount', i, `${pkg} has a negative amount or no budget`]); continue; }
    if (v[2] > v[0]) { P.push(['invalid progress', i, `${pkg} earned more than its budget`]); continue; }
    const k = pkg + '|' + when; V.push([i, pkg, when, v, k]); if (!G.has(k)) G.set(k, new Set()); G.get(k).add(v.join());
  }
  const last = new Map(), seen = new Set();
  for (const [i, pkg, when, v, k] of V) { if (G.get(k).size > 1) { P.push(['conflicting rows', i, `${pkg} ${when}`]); continue; } if (seen.has(k)) { P.push(['duplicate', i, `${pkg} ${when}`]); continue; } seen.add(k); if (!last.has(pkg) || when > last.get(pkg)[0]) last.set(pkg, [when, v]); }
  P.sort((a, b) => a[1] - b[1]);
  const rows = [...last].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, [w, v]]) => ({ package: p, period: w, ...earned(...v) }));
  if (rows.length) { const t = [0, 1, 2, 3].map((j) => [...last.values()].reduce((a, x) => a + x[1][j], 0)); rows.push({ package: 'PROJECT', period: '', ...earned(...t) }); }
  return { rows, problems: P };
}

/* 4. Three-way match: accounts payable. Money is whole millionths, so the 2 percent edge is exact. */
const micros = (s) => { const m = /^([+-]?)(\d*)\.?(\d*)$/.exec(String(s).trim().replaceAll('$', '').replaceAll(',', '')); return BigInt(m[1] + (m[2] || '0') + m[3].slice(0, 6).padEnd(6, '0')); };
const invKey = (v, n) => v.trim().split(/\s+/).join(' ').toLowerCase() + '|' + n.replace(/[^A-Za-z0-9]/g, '').toUpperCase().replace(/\d+/g, (d) => String(BigInt(d)));
export function match({ pos, receipts, invoices }) {
  const O = new Map(csv(pos).rows.map(({ row: r }) => [`${r.po.trim()}|${+r.line}`, micros(r.unit_price)])), R = new Map(), seen = new Set(), billed = new Map();
  for (const { row: r } of csv(receipts).rows) { const k = `${r.po.trim()}|${+r.line}`; R.set(k, (R.get(k) || 0) + +r.qty_received); }
  const rows = csv(invoices).rows.map(({ row: r }) => {
    const k = `${r.po.trim()}|${+r.line}`, q = +r.qty, base = { vendor: r.vendor.trim(), invoice: r.invoice_no, po: r.po.trim(), line: +r.line, qty: q, price: Number(micros(r.unit_price)) / 1e6 }, d = invKey(r.vendor, r.invoice_no) + '|' + k;
    if (seen.has(d)) return { ...base, status: 'duplicate invoice' }; seen.add(d);
    if (!O.has(k)) return { ...base, status: 'no purchase order line' };
    const why = [], o = O.get(k), gap = micros(r.unit_price) - o; if ((gap < 0n ? -gap : gap) * 100n > 2n * o) why.push('price variance');
    if (!R.has(k)) why.push('not received'); else if ((billed.get(k) || 0) + q > R.get(k)) why.push('quantity exceeds receipt');
    if (!why.length) billed.set(k, (billed.get(k) || 0) + q);
    return { ...base, status: why.join('; ') || 'approved' };
  });
  return { rows, problems: [] };
}

/* 5. Overtime: payroll. Hours are whole minutes and pay is worked out in exact fractions of a cent. */
const punch = (s) => { let m = /^(\d{4})-(\d{1,2})-(\d{1,2}) (\d{1,2}):(\d{1,2})$/.exec(s.trim()); if (m) return real(+m[1], +m[2], +m[3], +m[4], +m[5]); m = /^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{1,2}):(\d{1,2}) (AM|PM)$/i.exec(s.trim()); return m && +m[4] >= 1 && +m[4] <= 12 ? real(+m[3], +m[1], +m[2], (+m[4] % 12) + (/pm/i.test(m[6]) ? 12 : 0), +m[5]) : null; };
const SUN = Date.UTC(2026, 0, 4), WK = 7 * DAY, weekOf = (t) => SUN + WK * Math.floor((t - SUN) / WK), half = (a, b) => (2n * a + b) / (2n * b);
export function overtime({ punches }) {
  const P = [], V = [], G = new Map(), by = new Map(), seen = new Set(), acc = new Map();
  for (const { line: i, row: r } of csv(punches).rows) {
    const e = r.employee.trim(); if (!r.clock_out.trim()) { P.push(['missing clock-out', i, e]); continue; }
    const a = punch(r.clock_in), b = punch(r.clock_out); if (a === null || b === null) { P.push(['invalid time', i, e]); continue; }
    if (b <= a) { P.push(['clock-out before clock-in', i, e]); continue; }
    const rate = micros(r.rate), k = e + '|' + a; V.push([e, a, b, rate, i, k]); if (!G.has(k)) G.set(k, new Set()); G.get(k).add(b + '|' + rate);
  }
  for (const [e, a, b, rate, i, k] of V) { if (G.get(k).size > 1) { P.push(['conflicting punches', i, e]); continue; } if (seen.has(k)) { P.push(['duplicate', i, e]); continue; } seen.add(k); if (!by.has(e)) by.set(e, []); by.get(e).push([a, b, rate, i]); }
  for (const [e, L] of by) { let end = null; for (const [a, b, rate, i] of L.sort((x, y) => x[0] - y[0])) { if (end !== null && a < end) { P.push(['overlapping shift', i, e]); continue; } end = b;
    for (let t = a; t < b;) { const stop = Math.min(b, weekOf(t) + WK), k = e + '|' + new Date(weekOf(t)).toISOString().slice(0, 10), x = acc.get(k) || [0n, 0n], m = BigInt((stop - t) / MIN); acc.set(k, [x[0] + m, x[1] + m * rate]); t = stop; } } }
  P.sort((a, b) => a[1] - b[1]);
  const rows = [...acc].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, [m, s]]) => { const ot = m > 2400n ? m - 2400n : 0n, st = half(s, 600000n), pr = half(ot * s, 1200000n * m), [employee, week] = k.split('|');
    return { employee, week, hours: Number(m) / 60, overtime: Number(ot) / 60, rate: Number(s) / Number(m) / 1e6, straight: Number(st) / 100, premium: Number(pr) / 100, total: Number(st + pr) / 100 }; });
  return { rows, problems: P };
}

/* 6. Response times in business hours: customer service */
export const TARGETS = { P1: 60, P2: 240, P3: 480 };
const moment = (s) => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})[T ](\d{1,2}):(\d{1,2})$/.exec(s.trim()); return m ? real(+m[1], +m[2], +m[3], +m[4], +m[5]) : null; };
export function minutes(a, b, off) { let n = 0; for (let d = Math.floor(a / DAY) * DAY; d <= b; d += DAY) { const w = new Date(d).getUTCDay(); if (w === 0 || w === 6 || off.has(new Date(d).toISOString().slice(0, 10))) continue; const lo = Math.max(a, d + 540 * MIN), hi = Math.min(b, d + 1020 * MIN); if (hi > lo) n += (hi - lo) / MIN; } return n; }
export function sla({ tickets, holidays, asOf }) {
  const off = new Set(holidays.split(/\r?\n/).slice(1).map((x) => x.trim()).filter(Boolean)), R = csv(tickets).rows, G = new Map(), P = [], J = new Map(), now = moment(asOf);
  const same = (r) => [r.priority.trim().toUpperCase(), moment(r.created), r.first_response.trim() ? moment(r.first_response) : 'none'].join('|');
  for (const { row: r } of R) { const k = r.ticket.trim(); if (!G.has(k)) G.set(k, new Set()); G.get(k).add(same(r)); }
  for (const { line: i, row: r } of R) {
    const id = r.ticket.trim(), pri = r.priority.replace(/\s+/g, '').toUpperCase(); if (G.get(id).size > 1) { P.push(['conflicting rows', i, id]); continue; } if (J.has(id)) { P.push(['duplicate', i, id]); continue; }
    const a = moment(r.created), has = r.first_response.trim(), b = has ? moment(has) : null;
    if (!TARGETS[pri]) { P.push(['unknown priority', i, `${id} has ${r.priority}`]); continue; } if (a === null || (has && b === null)) { P.push(['invalid time', i, id]); continue; } if (b !== null && b < a) { P.push(['response before creation', i, id]); continue; }
    const m = minutes(a, b ?? now, off), late = m > TARGETS[pri]; J.set(id, { ticket: id, priority: pri, minutes: m, target: TARGETS[pri], status: b !== null ? (late ? 'breached' : 'met') : late ? 'open, breached' : 'open, within target' });
  }
  return { rows: [...J.values()], problems: P };
}
