/* FDE Platform frontend. One snapshot of the store drives every screen; in the running app the same screens read /api/snapshot and their buttons act. */
(function () {
  "use strict";
  var EMBED = JSON.parse(document.getElementById("fde-snapshot").textContent || "null");
  var LIVE = !EMBED;
  var S = EMBED, viewer = (EMBED && EMBED.meta.viewer) || "alice";
  var state = {sys: null, entry: null, ekind: "", doc: null, dclass: "", source: null, entity: null, type: "Invoice", object: null, tab: "map", merged: true, kind: "", q: ""};

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function num(n) { return n == null ? "–" : Number(n).toLocaleString("en-GB"); }
  function when(t) { if (!t) return "–"; var d = new Date(t); return isNaN(d) ? esc(t) : d.toLocaleString("en-GB", {day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"}); }
  function pill(text, kind) { return '<span class="pill ' + (kind || "") + '">' + esc(text) + "</span>"; }
  function statusKind(s) { s = String(s || ""); return /^ok$|executed|resolved|active|approved/.test(s) ? "ok" : /warn|stale|awaiting|open|draft|problems|needs/.test(s) ? "warn" : /error|fail|blocked|rejected/.test(s) ? "bad" : "info"; }
  function table(cols, rows, opts) {
    opts = opts || {};
    if (!rows.length) return '<div class="empty">' + esc(opts.empty || "Nothing to show yet.") + "</div>";
    var h = '<div class="scroll"><table class="t"><thead><tr>' + cols.map(function (c) { return "<th" + (c.num ? ' class="num"' : "") + ">" + esc(c.label) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r, i) {
      var id = opts.id ? opts.id(r) : null;
      h += "<tr" + (id != null ? ' class="click' + (opts.selected === id ? " sel" : "") + '" data-id="' + esc(id) + '"' : "") + ">" +
        cols.map(function (c) { var v = c.get(r, i); return "<td" + (c.num ? ' class="num"' : "") + ">" + (c.html ? v : esc(v)) + "</td>"; }).join("") + "</tr>";
    });
    return h + "</tbody></table></div>";
  }
  function card(title, body, extra) { return '<section class="card"><div class="h"><span>' + esc(title) + "</span>" + (extra || "") + '</div><div class="body">' + body + "</div></section>"; }
  function bare(title, body, extra) { return '<section class="card"><div class="h"><span>' + esc(title) + "</span>" + (extra || "") + "</div>" + body + "</section>"; }
  function top(title, text, actions) { return '<div class="top"><div><h1>' + esc(title) + "</h1><p>" + text + '</p></div><div class="actions">' + (actions || "") + "</div></div>"; }
  function act(label, path, kind) {
    return '<button class="btn ' + (kind || "primary") + '" data-act="' + esc(path) + '"' + (LIVE ? "" : ' disabled title="Runs in the live app; this page is a snapshot"') + ">" + esc(label) + "</button>";
  }
  function banner() {
    return '<div class="banner">' + (LIVE ? window.FDE_NOTE || "<b>Live.</b> Everything here is read from the platform’s own store, as " : "<b>Snapshot of demo data</b>, taken " + when(S.meta.generated) + ", as ") +
      esc(S.meta.people[viewer] ? cap(viewer) + ", " + S.meta.people[viewer] : viewer) + ".</div>";
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---------------------------------------------------------------- screens
  // Small drawings for each kind of source, used in the overview picture and on the Sources and Systems screens.
  var ART = {
    db: '<ellipse cx="24" cy="10" rx="15" ry="5.5"/><path d="M9 10v28c0 3 6.700 5.500 15 5.500S39 41 39 38V10M9 19.500c0 3 6.700 5.500 15 5.500s15-2.500 15-5.500M9 29c0 3 6.700 5.500 15 5.500S39 32 39 29"/><circle class="fill" cx="32" cy="21" r="2.500"/>',
    mail: '<path d="M5 12h38v26H5zM5 13l19 15 19-15"/><circle class="fill" cx="41" cy="11" r="5"/>',
    pdf: '<path d="M11 4h18l9 9v31H11zM29 4v9h9M17 22h15M17 28h15"/><path class="fill" d="M17 33h9v5h-9z"/>',
    grid: '<path d="M6 8h36v32H6zM6 17h36M6 28.500h36M18 8v32M30 8v32"/><path class="fill" d="M19.500 18.500h9v8.500h-9z"/>',
    list: '<path d="M8 6h32v36H8zM19 15h15M19 24h15M19 33h15"/><circle class="fill" cx="14" cy="15" r="2.500"/><circle class="fill" cx="14" cy="24" r="2.500"/><circle class="fill" cx="14" cy="33" r="2.500"/>',
    book: '<path d="M24 11C19 7 12 7 5 9v30c7-2 14-2 19 2 5-4 12-4 19-2V9c-7-2-14-2-19 2zM24 11v30"/><path class="fill" d="M31 8.500l5-.4V22l-2.500-2.500L31 22z"/>',
    doc: '<path d="M11 4h18l9 9v31H11zM29 4v9h9M17 21h15M17 27h15M17 33h10"/><circle class="fill" cx="34" cy="39" r="5"/>',
    feed: '<path d="M9 9c17 0 30 13 30 30M9 20c10.500 0 19 8.500 19 19"/><circle class="fill" cx="13" cy="35" r="5"/>',
    scan: '<path d="M5 15V6h9M34 6h9v9M43 33v9h-9M14 42H5v-9M13 13h22v22H13z"/><path class="fill" d="M3 22.500h42v3.500H3z"/>',
    plug: '<path d="M16 5v10M32 5v10M10 15h28v8a14 14 0 0 1-28 0zM24 37v8"/><circle class="fill" cx="24" cy="24" r="4"/>'};
  function artOf(s) {
    var k = s.by_kind || {}, t = (s.id + " " + s.description).toLowerCase();
    return s.kind === "sql" || /postgres/.test(s.kind) ? "db" : s.kind === "email" ? "mail" : s.kind === "feed" ? "feed" : k.pdf ? "pdf" : k.xlsx ? "grid" : k.csv ? "list" : k.image || /scan/.test(t) ? "scan" : k.markdown || /handbook|polic/.test(t) ? "book" : k.record && !k.docx ? "db" : "doc";
  }
  function icon(name) { return '<svg viewBox="0 0 48 48" aria-hidden="true">' + ART[name] + "</svg>"; }
  function face(p) { var i = Object.keys(S.meta.people).indexOf(p); return '<span class="face ' + (["a", "b", "c"][i % 3] || "a") + '" aria-hidden="true">' + esc(cap(p).charAt(0)) + "</span>"; }
  function plural(n, one, many) { return num(n) + " " + (n === 1 ? one : many || one + "s"); }

  var screens = {};

  // The whole platform in one picture: every source tied by a cord into one place, and two ways to use it.
  function picture(tall) {
    var src = S.sources, o = S.overview, n = src.length, out = "", W = tall ? 360 : 1180, cols = 3, rows = Math.ceil(n / cols);
    var tw = tall ? 104 : 150, th = tall ? 104 : 112, gx = tall ? 14 : 16, gy = 16, H, hub;
    if (tall) { hub = [180, rows * (th + gy) + 92]; H = hub[1] + 232; } else { H = Math.max(rows * (th + gy) - gy + 8, 380); hub = [745, H / 2]; }
    src.forEach(function (s, i) {
      var x = 4 + (i % cols) * (tw + gx), y = 4 + Math.floor(i / cols) * (th + gy), cx = x + tw, cy = y + th / 2, d;
      if (tall) { cx = x + tw / 2; cy = y + th; var gut = i % cols === 1 ? cx : cx; d = "M" + gut + " " + cy + " C " + gut + " " + (cy + 60) + " " + hub[0] + " " + (hub[1] - 130) + " " + (hub[0] + (i % cols - 1) * 24) + " " + (hub[1] - 50); }
      else d = "M" + cx + " " + cy + " C " + (cx + 120) + " " + cy + " " + (hub[0] - 190) + " " + (hub[1] + (i - (n - 1) / 2) * 16) + " " + (hub[0] - 118) + " " + (hub[1] + (i - (n - 1) / 2) * 16);
      out += '<path class="cord" d="' + d + '"/><path class="run" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's" d="' + d + '"/>';
    });
    src.forEach(function (s, i) {
      var x = 4 + (i % cols) * (tw + gx), y = 4 + Math.floor(i / cols) * (th + gy);
      out += '<g class="src" tabindex="0" role="link" data-id="sources:' + esc(s.id) + '" aria-label="' + esc(s.id + ", " + plural(s.records, "record")) + '"><rect class="tile" x="' + x + '" y="' + y + '" width="' + tw + '" height="' + th + '" rx="10"/><g class="ico" transform="translate(' + (x + 12) + " " + (y + 11) + ') scale(.92)">' + ART[artOf(s)] + '</g><text class="n dark" x="' + (x + 13) + '" y="' + (y + th - 29) + '">' + esc(s.id) + '</text><text class="s darks" x="' + (x + 13) + '" y="' + (y + th - 11) + '">' + plural(s.records, "record") + "</text></g>";
    });
    var hx = hub[0], hy = hub[1], outs = tall ? [[4, hy + 146, 170, 80], [186, hy + 146, 170, 80]] : [[956, hy - 122, 220, 104], [956, hy + 18, 220, 104]];
    outs.forEach(function (r) { var d = tall ? "M" + hx + " " + (hy + 60) + " C " + hx + " " + (hy + 120) + " " + (r[0] + r[2] / 2) + " " + (hy + 90) + " " + (r[0] + r[2] / 2) + " " + (r[1] + 4) : "M" + (hx + 110) + " " + hy + " C " + (hx + 170) + " " + hy + " " + (r[0] - 60) + " " + (r[1] + r[3] / 2) + " " + (r[0] + 4) + " " + (r[1] + r[3] / 2); out += '<path class="cord" d="' + d + '"/><path class="run" d="' + d + '"/>'; });
    out += '<rect class="hub" x="' + (hx - 125) + '" y="' + (hy - (tall ? 62 : 92)) + '" width="250" height="' + (tall ? 130 : 184) + '" rx="18"/><text class="dark" x="' + hx + '" y="' + (hy + (tall ? -14 : -26)) + '" text-anchor="middle" style="font-size:' + (tall ? 38 : 50) + 'px;letter-spacing:-.04em">' + num(o.objects) + '</text><text class="dark n" x="' + hx + '" y="' + (hy + (tall ? 12 : 4)) + '" text-anchor="middle">things the business knows</text><text class="darks s" x="' + hx + '" y="' + (hy + (tall ? 34 : 32)) + '" text-anchor="middle">' + o.object_types + " kinds, " + o.link_types + ' links between them</text><text class="darks s" x="' + hx + '" y="' + (hy + 54) + '" text-anchor="middle">' + num(o.entities) + " companies, " + num(o.merged_entities) + " joined</text>";
    [["Ask it", "Answers with the source", "assistant"], ["Act on it", "A person approves", "cockpit"]].forEach(function (a, i) { var r = outs[i]; out += '<g class="out" tabindex="0" role="link" data-id="go:' + a[2] + '"><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="12"/><text x="' + (r[0] + 18) + '" y="' + (r[1] + r[3] / 2 - (tall ? 0 : 2)) + '" style="font-size:' + (tall ? 24 : 32) + 'px;font-weight:600;letter-spacing:-.03em">' + a[0] + '</text><text x="' + (r[0] + 18) + '" y="' + (r[1] + r[3] / 2 + (tall ? 22 : 26)) + '" style="font-size:' + (tall ? 13 : 15) + 'px">' + a[1] + "</text></g>"; });
    return '<svg class="pic ' + (tall ? "tall" : "wide") + '" viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="' + esc(plural(n, "source") + " tied into one place you can ask and act on") + '">' + out + "</svg>";
  }

  screens.overview = function () {
    var o = S.overview, src = S.sources, attention = [];
    src.forEach(function (s) { (s.checks || []).forEach(function (c) { if (c.status !== "ok") attention.push([s.id, c.check, c.status, c.detail]); }); });
    var errs = S.ontology.validation.filter(function (f) { return f.severity === "error"; }).length, p = S.cockpit.proposals.filter(function (x) { return x.approvable; })[0], rv = (S.documents || {metrics: {review: 0}}).metrics.review;
    var wait = function (n, title, text, go, link) { return '<a href="#' + go + '"' + (n ? "" : ' class="none"') + "><b>" + num(n) + "</b><strong>" + esc(title) + "</strong><span>" + esc(text) + "</span><em>" + esc(link) + " →</em></a>"; };
    return '<section class="hero"><div class="in"><h1>' + esc(plural(o.sources, "system") + ". One place to ask and act.") + "</h1><p>" + "The answers a company needs are spread across its systems and files. This ties them together, says where every fact came from, and lets nothing happen until a named person agrees.</p></div>" + picture(false) + picture(true) + "</section>" + banner() +
      card("Waiting for " + cap(viewer), "").replace('<div class="body"></div>', '<div class="wait">' +
        wait(o.pending, o.pending === 1 ? "action to approve" : "actions to approve", p ? (p.inputs.reply ? p.inputs.reply.subject.replace(/^Re: /, "") + ", " + Number(p.inputs.amount).toFixed(2) : p.action.replace(/_/g, " ")) : "Nothing needs your yes or no right now.", "cockpit", "Open the cockpit") +
        wait(o.review, o.review === 1 ? "pair that may be the same company" : "pairs that may be the same company", S.meta.steward ? "Too close to call by rule. You decide." : "A steward decides these.", "records", "Look at the pairs") +
        wait(rv, rv === 1 ? "document to check" : "documents to check", S.meta.reviewer ? "Fields read from invoices, each with the text it came from." : "A document reviewer checks these.", "documents", "Check the fields") + "</div>") +
      '<div class="grid kpis">' + [["Sources", o.sources], ["Raw records", o.records], ["Object types", o.object_types], ["Objects", o.objects], ["Golden records", o.entities],
        ["Merged across sources", o.merged_entities], ["Documents to search", o.documents], ["Signals", o.signals]].map(function (k) { return '<div class="kpi"><div class="v">' + num(k[1]) + '</div><div class="l">' + esc(k[0]) + "</div></div>"; }).join("") + "</div>" +
      bare("Where it all comes from", table([{label: "Source", get: function (s) { return s.id; }}, {label: "What it is", get: function (s) { return s.description; }}, {label: "Owner", get: function (s) { return s.owner; }},
        {label: "Last run", html: true, get: function (s) { return s.runs[0] ? pill(s.runs[0].status, statusKind(s.runs[0].status)) : pill("not synced", "warn"); }},
        {label: "Records", num: true, get: function (s) { return num(s.records); }}, {label: "Objects", num: true, get: function (s) { return num(s.objects); }}], src, {id: function (s) { return "sources:" + s.id; }}), act("Sync all sources", "/api/sync", "ghost")) +
      bare("Needs attention", table([{label: "Source", get: function (r) { return r[0]; }}, {label: "Check", get: function (r) { return r[1]; }}, {label: "Status", html: true, get: function (r) { return pill(r[2], statusKind(r[2])); }},
        {label: "Detail", get: function (r) { return r[3]; }}], attention, {empty: "Every check passes."}) + '<div class="body small muted">' + num(errs) + " ontology errors, " + num(o.review) + " matches waiting for a steward, " + num(o.pending) + " approvals waiting for you.</div>") +
      '<p class="small muted">' + esc(S.meta.description) + "</p>";
  };

  screens.sources = function () {
    var list = S.sources, sel = list.filter(function (s) { return s.id === state.source; })[0] || list[0];
    state.source = sel && sel.id;
    var h = top("Sources", "Every place the platform reads from, with its owner and who may open it. Pick one to see what is inside, exactly as it was read.", act("Sync all", "/api/sync", "ghost")) + banner();
    h += '<div class="tiles">' + list.map(function (s) { return '<button class="tilec' + (s.id === state.source ? " sel" : "") + '" data-id="' + esc(s.id) + '">' + icon(artOf(s)) + "<b>" + esc(s.id) + "</b><small>" + esc(s.owner) + "</small>" + (s.runs[0] ? pill(s.runs[0].status, statusKind(s.runs[0].status)) : pill("never synced", "warn")) + " " + (s.visible ? "" : pill("hidden from you", "")) + '<small style="margin:8px 0 0">' + plural(s.records, "record") + ", " + plural(s.objects, "object") + "</small></button>"; }).join("") + "</div>";
    if (!sel) return h;
    var run = sel.runs[0] || {counts: {}}, sch = sel.schema || {tables: {}, documents: {}};
    h += '<div class="split">' + card(sel.id + ": " + sel.kind + " source", '<dl class="kv"><dt>What it is</dt><dd>' + esc(sel.description) + "</dd><dt>Location</dt><dd class=\"mono\">" + esc(sel.location) +
      "</dd><dt>Owner</dt><dd>" + esc(sel.owner) + "</dd><dt>Who may open it</dt><dd>" + sel.access.acl.map(function (a) { return '<span class="chip">' + esc(a) + "</span>"; }).join("") + sel.access.markings.map(function (m) { return '<span class="chip">marking: ' + esc(m) + "</span>"; }).join("") + "</dd><dt>Freshness target</dt><dd>every " + esc(sel.freshness_hours) + " hours</dd><dt>You can open it</dt><dd>" + (sel.visible ? "Yes" : "No: its records are hidden from you") +
      "</dd><dt>Last run</dt><dd>" + num(run.items) + " items: " + num(run.counts.new) + " new, " + num(run.counts.changed) + " changed, " + num(run.counts.unchanged) + " unchanged, " + num(run.counts.removed) + " removed</dd></dl>") +
      bare("Quality checks", table([{label: "Check", get: function (c) { return c.check; }}, {label: "Status", html: true, get: function (c) { return pill(c.status, statusKind(c.status)); }}, {label: "Detail", get: function (c) { return c.detail; }}], sel.checks || [])) + "</div>";
    var tables = Object.keys(sch.tables || {});
    h += bare("Schema seen in the last run (" + tables.length + " tables" + (Object.keys(sch.documents || {}).length ? ", documents by type: " + Object.keys(sch.documents).map(function (k) { return k + " " + sch.documents[k]; }).join(", ") : "") + ")",
      table([{label: "Table", get: function (t) { return t; }}, {label: "Rows", num: true, get: function (t) { return num(sch.tables[t].rows); }}, {label: "Key", get: function (t) { return (sch.tables[t].pk || []).join(" + "); }},
        {label: "Columns and types", html: true, get: function (t) { var c = sch.tables[t].columns || {}; return Object.keys(c).map(function (k) { return '<span class="chip">' + esc(k) + ' <span class="muted">' + esc(c[k]) + "</span></span>"; }).join(""); }},
        {label: "Refers to", html: true, get: function (t) { var f = sch.tables[t].fk_targets || {}; return Object.keys(f).map(function (k) { return '<span class="chip">' + esc(k) + " → " + esc(f[k][0]) + "</span>"; }).join(""); }}], tables, {empty: "This source holds documents rather than tables."}));
    h += '<div class="split">' + bare("Runs", table([{label: "Run", get: function (r) { return "#" + r.id; }}, {label: "Finished", get: function (r) { return when(r.finished); }}, {label: "Status", html: true, get: function (r) { return pill(r.status, statusKind(r.status)); }},
      {label: "New", num: true, get: function (r) { return num(r.counts.new); }}, {label: "Changed", num: true, get: function (r) { return num(r.counts.changed); }}, {label: "Removed", num: true, get: function (r) { return num(r.counts.removed); }}], sel.runs)) +
      card("Schema drift since the run before", (sel.drift || []).length ? '<ul class="list">' + sel.drift.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : '<span class="muted">No change in tables, columns or types.</span>') + "</div>";
    h += bare("Raw records, exactly as read (first " + sel.sample.length + ")", table([{label: "Table", get: function (r) { return r.table; }}, {label: "Key", get: function (r) { return r.key; }}, {label: "Kind", get: function (r) { return r.kind; }},
      {label: "Payload", html: true, get: function (r) { return '<span class="mono">' + esc(JSON.stringify(r.payload).slice(0, 220)) + "</span>"; }}], sel.sample, {empty: sel.visible ? "No records yet." : "Hidden: you cannot open this source."}));
    return h;
  };

  // Columns by dependency: a type sits left of everything it refers to, so every cord runs left to right and no label overlaps.
  function ontoMap(ont) {
    var names = Object.keys(ont.object_types), links = Object.keys(ont.link_types).map(function (k) { return ont.link_types[k]; }), used = {}, memo = {}, seen = {};
    links.forEach(function (l) { used[l.from] = used[l.to] = 1; });
    function depth(n) { if (memo[n] != null) return memo[n]; if (seen[n]) return 0; seen[n] = 1; var d = 0; links.forEach(function (l) { if (l.from === n && l.to !== n && l.cardinality !== "many-to-many" && ont.object_types[l.to]) d = Math.max(d, 1 + depth(l.to)); }); return memo[n] = d; }
    var tied = names.filter(function (n) { return used[n]; }), alone = names.filter(function (n) { return !used[n]; }), most = tied.reduce(function (m, n) { return Math.max(m, depth(n)); }, 0), cols = [];
    tied.forEach(function (n) { var c = most - depth(n); (cols[c] = cols[c] || []).push(n); });
    cols = cols.filter(Boolean); if (cols.length < 2) cols = [tied.filter(function (n, i) { return i % 2 === 0; }), tied.filter(function (n, i) { return i % 2; })];
    var w = 172, h = 52, gx = 88, gy = 22, tallest = Math.max.apply(null, cols.map(function (c) { return c.length; }).concat([1])), W = Math.max(cols.length * w + (cols.length - 1) * gx + 8, 5 * (w + 14)), H = tallest * (h + gy) + 34, pos = {};
    var order = {}; cols[cols.length - 1].forEach(function (n, i) { order[n] = i; });
    for (var c = cols.length - 2; c >= 0; c--) { cols[c].sort(function (a, b) { var f = function (n) { var t = links.filter(function (l) { return l.from === n && order[l.to] != null; }).map(function (l) { return order[l.to]; }); return t.length ? t.reduce(function (x, y) { return x + y; }, 0) / t.length : 99; }; return f(a) - f(b); }); cols[c].forEach(function (n, i) { order[n] = i + (tallest - cols[c].length) / 2; }); }
    cols.forEach(function (list, c) { var off = (tallest - list.length) * (h + gy) / 2 + 30; list.forEach(function (n, i) { pos[n] = [4 + c * (w + gx), off + i * (h + gy)]; }); });
    var e = links.map(function (l) { var a = pos[l.from], b = pos[l.to]; if (!a || !b) return ""; var cls = '<path class="edge' + (l.cardinality === "many-to-many" ? " m2m" : "") + '" d="';
      if (l.from === l.to) return cls + "M" + (a[0] + 50) + " " + a[1] + " c -6 -34 66 -34 60 0" + '"/>';
      if (a[0] === b[0]) { var x = a[0] + w; return cls + "M" + x + " " + (a[1] + h / 2) + " c 46 0 46 " + (b[1] - a[1]) + " 0 " + (b[1] - a[1]) + '"/>'; }
      if (a[0] > b[0]) { var t = a; a = b; b = t; }
      return cls + "M" + (a[0] + w) + " " + (a[1] + h / 2) + " C " + (a[0] + w + 50) + " " + (a[1] + h / 2) + " " + (b[0] - 50) + " " + (b[1] + h / 2) + " " + b[0] + " " + (b[1] + h / 2) + '"/>'; }).join("");
    var per = Math.floor((W + 14) / (w + 14)), base = H + 34, node = function (n, x, y, a) { var st = ont.object_types[n].status === "draft" ? " draft" : "", ct = (S.objects.types[n] || {}).count; return '<rect class="node' + st + (a ? " alone" : "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/><text class="' + (a ? "alone" : "") + '" x="' + (x + 14) + '" y="' + (y + 23) + '">' + esc(n) + '</text><text class="sub ' + (a ? "alone" : "") + '" x="' + (x + 14) + '" y="' + (y + 40) + '">' + plural(ct || 0, "object") + "</text>"; };
    var nodes = tied.map(function (n) { return node(n, pos[n][0], pos[n][1]); }).join("");
    if (alone.length) nodes += '<text class="cap" x="4" y="' + (base - 10) + '">Not linked to anything yet</text>' + alone.map(function (n, i) { return node(n, 4 + (i % per) * (w + 14), base + Math.floor(i / per) * (h + 12), true); }).join("");
    var full = alone.length ? base + Math.ceil(alone.length / per) * (h + 12) : H;
    return '<div class="scroll"><svg class="map" viewBox="0 0 ' + W + " " + full + '" width="100%" style="min-width:' + Math.min(W, 860) + 'px" role="img" aria-label="Ontology map: object types and the links between them">' + e + nodes + "</svg></div>" +
      '<p class="small muted" style="margin:12px 0 0">Follow a cord to the right to see what a thing refers to. Dashed cords go both ways, through a joining table. A small loop is a type linked to itself.</p>';
  }

  screens.ontology = function () {
    var O = S.ontology, ont = O.current, tabs = [["map", "Map"], ["types", "Object types"], ["links", "Links"], ["actions", "Actions"], ["versions", "Versions"], ["draft", "Draft and checks"]];
    var h = top("Ontology", "The things this business talks about, how they link, and what people and agents may do with them. Drafted from the data, published by a person. Version " + O.version + " is live.", act("Publish the draft", "/api/ontology/publish", "ghost")) + banner();
    h += '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (state.tab === t[0]) + '">' + t[1] + "</button>"; }).join("") + "</div>";
    var types = Object.keys(ont.object_types);
    if (state.tab === "map") h += card(types.length + " object types, " + Object.keys(ont.link_types).length + " links", ontoMap(ont));
    if (state.tab === "types") h += bare("Object types", table([{label: "Type", get: function (k) { return k; }}, {label: "Backed by", get: function (k) { var o = ont.object_types[k]; return (o.source || "any") + "." + o.table; }},
      {label: "Key", get: function (k) { return ont.object_types[k].key; }}, {label: "Title", get: function (k) { return ont.object_types[k].title.join(" + "); }},
      {label: "Properties", html: true, get: function (k) { var p = ont.object_types[k].properties || {}; return Object.keys(p).slice(0, 8).map(function (x) { return '<span class="chip">' + esc(x) + ' <span class="muted">' + esc(p[x].type) + "</span></span>"; }).join("") + (Object.keys(p).length > 8 ? '<span class="muted small">+' + (Object.keys(p).length - 8) + "</span>" : ""); }},
      {label: "Objects you see", num: true, get: function (k) { return num((S.objects.types[k] || {}).count); }}], types));
    if (state.tab === "links") h += bare("Links", table([{label: "Link", get: function (k) { return ont.link_types[k].name || k; }}, {label: "From → to", get: function (k) { var l = ont.link_types[k]; return l.from + " → " + l.to; }},
      {label: "Cardinality", get: function (k) { return ont.link_types[k].cardinality; }}, {label: "Built from", get: function (k) { var l = ont.link_types[k]; return l.via ? "join table " + l.via : "foreign key " + l.foreign_key; }},
      {label: "Inverse", get: function (k) { return ont.link_types[k].inverse || ""; }}], Object.keys(ont.link_types)));
    if (state.tab === "actions") h += bare("Actions", table([{label: "Action", get: function (k) { return k; }}, {label: "Tier", html: true, get: function (k) { var t = ont.action_types[k].tier; return pill(t, t === "automatic" ? "ok" : t === "needs approval" ? "warn" : "bad"); }},
      {label: "Who may propose", get: function (k) { return (ont.action_types[k].proposers || []).join(", "); }}, {label: "Who may approve", get: function (k) { return (ont.action_types[k].approvers || []).join(", ") || "nobody: it runs at once"; }}], Object.keys(ont.action_types)));
    if (state.tab === "versions") h += bare("Versions", table([{label: "Version", get: function (v) { return "v" + v.version; }}, {label: "Published", get: function (v) { return when(v.created); }}, {label: "By", get: function (v) { return v.by; }},
      {label: "Note", get: function (v) { return v.note; }}, {label: "What changed", get: function (v) { return (v.diff || []).length + " changes: " + (v.diff || []).slice(0, 6).join(", "); }}], O.versions.slice().reverse()));
    if (state.tab === "draft") h += '<div class="split">' + bare("Proposed by the draft (" + O.draft.changes.length + ")", table([{label: "Kind", get: function (c) { return c.kind; }}, {label: "Name", get: function (c) { return c.name; }}, {label: "Why", get: function (c) { return c.why; }}],
      O.draft.changes, {empty: "The live ontology already covers every keyed table and every foreign key."})) +
      bare("Checks against the data", table([{label: "Severity", html: true, get: function (f) { return pill(f.severity, f.severity === "error" ? "bad" : "warn"); }}, {label: "Check", get: function (f) { return f.check; }}, {label: "Detail", get: function (f) { return f.message; }}],
        O.validation, {empty: "Every key is unique, every title has values and every link points at an object."})) + "</div>";
    return h;
  };

  screens.records = function () {
    var all = S.records.entities, list = all.filter(function (e) { return !state.merged || e.members.length > 1; });
    if (state.q) list = list.filter(function (e) { return (e.name + " " + e.members.map(function (m) { return m.name; }).join(" ")).toLowerCase().indexOf(state.q) >= 0; });
    var sel = list.filter(function (e) { return e.id === state.entity; })[0] || list[0], names = {};
    state.entity = sel && sel.id;
    all.forEach(function (e) { e.members.forEach(function (m) { names[m.object_id] = m.name; }); });
    var h = top("Unified records", "One golden record for each real company, tied together from every source that mentions it. Every field says where it came from and why it was chosen.", act("Run unification", "/api/unify", "ghost")) + banner();
    h += card("Same company? (" + S.records.review.length + ")", "").replace('<div class="body"></div>', S.records.review.length ? '<div class="pairs">' + S.records.review.map(function (r) {
      return '<div class="pair"><div class="two"><b>' + esc(names[r.a] || r.a) + "<small>" + esc(r.a) + "</small></b><i>?</i><b>" + esc(names[r.b] || r.b) + "<small>" + esc(r.b) + "</small></b></div><p>Score " + Number(r.score).toFixed(2) + ": " + esc(r.reason) + ".</p>" +
        (LIVE && S.meta.steward ? '<div class="actions">' + act("Merge", "/decide:" + r.a + "|" + r.b + "|merge", "primary") + act("Keep apart", "/decide:" + r.a + "|" + r.b + "|keep apart", "ghost") + "</div>" : '<span class="small muted">A steward decides this.</span>') + "</div>"; }).join("") + "</div>" : '<div class="empty">No uncertain matches: every pair scored clearly above or below the thresholds.</div>');
    h += '<section class="card"><div class="h"><span>Golden records</span></div><div class="actions" style="margin-bottom:14px"><input class="search" id="q" aria-label="Search companies" placeholder="Search companies" value="' + esc(state.q) + '"><label><input type="checkbox" id="merged"' + (state.merged ? " checked" : "") + "> Only those joined from several records</label>" +
      '<span class="small muted">' + num(list.length) + " shown of " + num(all.length) + '</span></div><div class="browse"><div class="pick">' + (list.slice(0, 200).map(function (e) {
        return '<button data-id="' + esc(e.id) + '"' + (e.id === state.entity ? ' class="sel" aria-pressed="true"' : "") + ">" + esc(e.name) + "<small>" + esc(e.members.length + (e.members.length === 1 ? " record" : " records") + ((e.fields.sector || {}).value ? ", " + e.fields.sector.value : "")) + "</small></button>"; }).join("") || '<p class="muted" style="padding:0 15px">No golden record matches.</p>') + "</div><div>";
    if (sel) {
      var n = sel.members.length, step = 108;
      h += '<div class="joined" style="margin-top:0"><div class="m">' + sel.members.map(function (m) { return '<div class="rec"><small>' + esc(m.source + ", " + m.object_id) + "</small><b>" + esc(m.name) + "</b><small>" + esc("Score " + Number(m.score).toFixed(2) + ": " + m.reason) + "</small></div>"; }).join("") + "</div>" +
        '<svg viewBox="0 0 90 ' + n * step + '" preserveAspectRatio="none" aria-hidden="true">' + sel.members.map(function (m, i) { var y = (i + 0.5) * step; return '<path d="M0 ' + y + " C 50 " + y + " 40 " + n * step / 2 + " 90 " + n * step / 2 + '"/>'; }).join("") + "</svg>" +
        '<div class="gold"><small>Golden record</small><h2>' + esc(sel.name) + "</h2><dl>" + Object.keys(sel.fields).map(function (k) { var f = sel.fields[k]; return "<div><dt>" + esc(k) + "</dt><dd>" + esc(f.value == null ? "withheld" : f.value) + "<small>from " + esc(f.source) + ". " + esc(f.rule) + "</small></dd></div>"; }).join("") + "</dl></div></div>" +
        (sel.hidden_members ? '<p class="small muted">' + num(sel.hidden_members) + " more records are hidden from you.</p>" : "") +
        bare("Documents that mention it", table([{label: "Document", get: function (m) { return m.name; }}, {label: "Source", get: function (m) { return m.source; }}, {label: "Where", get: function (m) { return m.text; }}], sel.mentions, {empty: "No document names this company."}));
    }
    return h + "</div></div></section>";
  };

  screens.systems = function () {
    var Y = S.systems || {map: {systems: [], families: []}, profiles: {}, links: [], crosswalks: [], breaks: []}, list = Y.map.systems;
    var sel = list.filter(function (s) { return s.name === state.sys; })[0] || list[0];
    state.sys = sel && sel.name;
    var fams = {}; Y.map.families.forEach(function (f) { fams[f.id] = f; });
    var count = function (st) { return list.filter(function (s) { return s.status === st; }).length; };
    var h = top("Systems", "What the company runs, what each system holds, the links the data itself reveals, and where things break.", "") + banner();
    h += '<div class="grid kpis">' + [["Systems", list.length], ["Connected", count("connected")], ["Need a connector", count("needs a connector")], ["Links found", Y.links.filter(function (l) { return l.status === "confident" || l.status === "declared"; }).length],
      ["Links for a person", Y.links.filter(function (l) { return l.status === "needs a person"; }).length], ["Breaks", Y.breaks.length]].map(function (k) { return '<div class="kpi"><div class="v">' + num(k[1]) + '</div><div class="l">' + esc(k[0]) + "</div></div>"; }).join("") + "</div>";
    h += '<div class="tiles">' + list.map(function (s) { var one = S.sources.filter(function (x) { return s.sources.indexOf(x.id) >= 0; })[0]; return '<button class="tilec' + (s.name === state.sys ? " sel" : "") + '" data-id="' + esc(s.name) + '">' + icon(one ? artOf(one) : "plug") + "<b>" + esc(s.name) + "</b><small>" + esc(s.family_name) + "</small>" + pill(s.status, s.status === "connected" ? "ok" : s.status === "needs a connector" ? "bad" : "warn") + '<small style="margin:8px 0 0">' + esc(s.sources.join(", ") || "no source yet") + "</small></button>"; }).join("") + "</div>";
    if (sel) {
      var f = fams[sel.family] || {holds: [], keys: [], formats: [], breaks: [], interfaces: []};
      h += '<div class="split">' + card(sel.name + ": what this kind of system holds", '<dl class="kv"><dt>Family</dt><dd>' + esc(sel.family_name) + "</dd><dt>Holds</dt><dd>" + esc((f.holds || []).join(", ")) +
        "</dd><dt>Product</dt><dd>" + esc(sel.product) + "</dd><dt>Connector</dt><dd>" + esc(sel.connector || "none") + "</dd><dt>Ways in</dt><dd>" + esc((f.interfaces || []).map(function (i) { return i.name + (i.kind && i.kind !== "none" ? " (" + i.kind + ")" : " (needs a connector build)"); }).join("; ")) +
        "</dd><dt>Typical keys</dt><dd>" + esc((f.keys || []).join(", ")) + "</dd><dt>Where it usually breaks</dt><dd>" + esc((f.breaks || []).join("; ")) + "</dd><dt>How we know</dt><dd>" + esc(f.verification || "research needed") + "</dd></dl>") +
        bare("What its sources hold, from their data", table([{label: "Source and table", get: function (r) { return r[0] + " · " + r[1]; }}, {label: "Rows", num: true, get: function (r) { return num(r[2].rows); }},
          {label: "Candidate keys", get: function (r) { return r[2].candidate_keys.join(", "); }}], sel.sources.reduce(function (acc, s) { var pr = Y.profiles[s]; if (pr) Object.keys(pr.tables).forEach(function (t) { acc.push([s, t, pr.tables[t]]); }); return acc; }, []),
          {empty: sel.sources.length ? "Documents only, or not visible to you." : "Not connected yet."})) + "</div>";
    }
    h += bare("Links the data reveals (keys found by value containment)", table([{label: "From", get: function (l) { return l.from.source + "." + l.from.table + "." + l.from.column; }},
      {label: "To", get: function (l) { return l.to ? l.to.source + "." + l.to.table + "." + l.to.column : "?"; }}, {label: "Values inside", num: true, get: function (l) { return Math.round(l.inclusion * 100) + "%"; }},
      {label: "Status", html: true, get: function (l) { return pill(l.status, l.status === "needs a person" ? "warn" : "ok"); }}, {label: "Could also be", get: function (l) { return l.alternatives.join(", "); }}], Y.links, {empty: "No links found yet."}));
    h += '<div class="split">' + bare("Crosswalks", table([{label: "How", get: function (c) { return c.kind; }}, {label: "From", get: function (c) { return c.from; }}, {label: "To", get: function (c) { return c.to; }}], Y.crosswalks.slice(0, 60), {empty: "No crosswalks yet."})) +
      bare("Where data breaks", table([{label: "Where", get: function (b) { return b.where; }}, {label: "What", get: function (b) { return b.what; }}, {label: "Kind", html: true, get: function (b) { return pill(b.kind, b.kind === "connector" || b.kind === "sync" ? "bad" : "warn"); }}], Y.breaks, {empty: "Nothing breaks."})) + "</div>";
    return h;
  };

  screens.catalogue = function () {
    var E = (S.catalogue || {entries: []}).entries, kinds = {};
    E.forEach(function (e) { kinds[e.kind] = (kinds[e.kind] || 0) + 1; });
    var list = E.filter(function (e) { return !state.ekind || e.kind === state.ekind; });
    var sel = E.filter(function (e) { return e.kind + ":" + e.name === state.entry; })[0] || list[0];
    state.entry = sel && sel.kind + ":" + sel.name;
    var h = top("Catalogue", "Every kind of data: where it sits, its shape, how much there is and how we know. Green was seen in the data, amber is declared but not yet seen, red is based on usual practice.",
      LIVE ? '<a class="btn primary" href="/api/catalogue.xlsx?user=' + encodeURIComponent(viewer) + '">Download as Excel</a>' : act("Download as Excel", "", "primary")) + banner();
    h += '<div class="chips"><button class="btn ' + (state.ekind ? "ghost" : "secondary") + '" data-ekind="">All ' + E.length + "</button>" +
      Object.keys(kinds).map(function (k) { return '<button class="btn ' + (state.ekind === k ? "secondary" : "ghost") + '" data-ekind="' + esc(k) + '">' + esc(k) + " " + kinds[k] + "</button>"; }).join("") + "</div>";
    h += bare("Data catalogue", table([{label: "Data type", get: function (e) { return e.name; }}, {label: "Kind", get: function (e) { return e.kind; }}, {label: "Where it sits", get: function (e) { return e.system; }},
      {label: "Format", get: function (e) { return e.format; }}, {label: "Records", num: true, get: function (e) { return num(e.count); }},
      {label: "Verification", html: true, get: function (e) { return pill(e.verification, e.verification === "seen in data" ? "ok" : e.verification === "declared in pack" ? "warn" : "bad"); }}], list, {id: function (e) { return e.kind + ":" + e.name; }, selected: state.entry}));
    if (sel) {
      h += '<div class="split">' + card(sel.name + " (" + sel.kind + ")", '<dl class="kv"><dt>Where it sits</dt><dd>' + esc(sel.system) + "</dd><dt>Format</dt><dd>" + esc(sel.format) + "</dd><dt>Where it comes from</dt><dd>" + esc(sel.origin) +
        "</dd><dt>Keys</dt><dd>" + esc(sel.keys.join(", ") || "none found") + "</dd><dt>Records</dt><dd>" + num(sel.count) + "</dd><dt>How we know</dt><dd>" + esc(sel.verification) + "</dd></dl>") +
        bare("Structure", table([{label: "Field", get: function (f) { return f.field; }}, {label: "Type", get: function (f) { return f.type; }}], sel.structure, {empty: "Read the moment this system is connected."})) + "</div>";
    }
    return h;
  };

  function mark(ev, txt) {
    var e = esc(ev), t = esc(txt), i = t ? e.indexOf(t) : -1;
    return i < 0 ? e : e.slice(0, i) + "<mark>" + t + "</mark>" + e.slice(i + t.length);
  }

  screens.documents = function () {
    var D = S.documents || {items: [], metrics: {by_class: {}, by_status: {}}, plugins: [], duplicates: []}, M = D.metrics;
    var rank = {"needs review": 0, accepted: 1}, list = D.items.filter(function (i) { return !state.dclass || i["class"] === state.dclass; }).slice().sort(function (a, b) { return (rank[a.status] == null ? 2 : rank[a.status]) - (rank[b.status] == null ? 2 : rank[b.status]); });
    var sel = list.filter(function (i) { return i.doc_id === state.doc; })[0] || list[0];
    state.doc = sel && sel.doc_id;
    var h = top("Documents", "Invoices, emails and scans, read and turned into fields. Each value is marked in the exact words it came from, so checking one takes a glance.", act("Analyse documents", "/api/documents/run", "ghost")) + banner();
    h += '<div class="pipe">' + [["Read", M.analysed, M.ocr + " by OCR"], ["Sorted by type", M.analysed, Object.keys(M.by_class).map(function (k) { return M.by_class[k] + " " + k; }).join(", ")],
      ["Linked", M.linked, "to a record we hold"], ["New companies", M.proposals, "proposed to a steward"], ["Waiting for review", M.review, "each says why"], ["Accepted", M.accepted, "now records, with evidence"]].map(function (s) { return "<div><b>" + num(s[1]) + "</b><strong>" + esc(s[0]) + "</strong>" + esc(s[2]) + "</div>"; }).join("") + "</div>";
    h += '<div class="chips"><button class="btn ' + (state.dclass ? "ghost" : "secondary") + '" data-dclass="">All ' + D.items.length + "</button>" +
      Object.keys(M.by_class).map(function (k) { return '<button class="btn ' + (state.dclass === k ? "secondary" : "ghost") + '" data-dclass="' + esc(k) + '">' + esc(k) + " " + M.by_class[k] + "</button>"; }).join("") + "</div>";
    h += '<div class="browse"><div class="pick">' + list.map(function (i) { return '<button data-id="' + esc(i.doc_id) + '"' + (i.doc_id === state.doc ? ' class="sel" aria-pressed="true"' : "") + ">" + esc(i.name) + "<small>" + esc(i.source + ", " + i["class"]) + (i.fields && i.fields.total ? ", " + Number(i.fields.total.value).toFixed(2) + " " + esc((i.fields.currency || {}).value || "") : "") + "</small>" + pill(i.status, i.status === "accepted" ? "ok" : i.status === "needs review" ? "warn" : "") + "</button>"; }).join("") + "</div><div>";
    if (sel) {
      var F = sel.fields || {}, edit = LIVE && sel.status === "needs review" && S.meta.reviewer;
      h += '<article class="sheet"><h2>' + esc(sel.name) + '</h2><p class="muted" style="margin:0 0 16px">' + esc(cap(sel["class"]) + ", " + Math.round(sel.confidence * 100) + "% sure, decided by " + sel.how + ". Read from its " + sel.strategy + ".") + "</p>" +
        (Object.keys(F).map(function (k) { var v = F[k].value == null ? "" : String(F[k].value); return '<div class="fld"><div>' + (edit ? '<label for="f-' + esc(k) + '">' + esc(k) + '</label><input class="search" id="f-' + esc(k) + '" data-field="' + esc(k) + '" data-was="' + esc(v) + '" value="' + esc(v) + '">' : '<span class="lab">' + esc(k) + "</span><strong>" + esc(v) + "</strong>") +
          '</div><div class="ev">…' + mark(F[k].evidence, F[k].text) + "…<small>" + esc(F[k].method + ", " + Math.round(F[k].confidence * 100) + "% sure") + "</small></div></div>"; }).join("") || '<p class="muted">This type of document has no fields to pull out.</p>') +
        (sel.status !== "accepted" && sel.reasons.length ? '<p class="small"><b>Why it waits:</b> ' + esc(sel.reasons.join("; ")) + ".</p>" : sel.status === "accepted" ? '<p class="small"><b>Accepted</b> by ' + esc(sel.accepted_by + (sel.object_id ? " as " + sel.object_id : "")) + ".</p>" : "") +
        (sel.status === "needs review" ? (S.meta.reviewer || !LIVE ? act("Accept these fields", "/api/documents/accept:" + sel.doc_id, "primary") : '<span class="small muted">Waiting for a document reviewer.</span>') : "") + "</article>";
      h += '<div class="split">' + bare("How its type was decided", table([{label: "Rule", get: function (v) { return v.rule; }}, {label: "Voted for", get: function (v) { return v.label; }}], sel.votes || [], {empty: "No rule fired; the classifier decided."})) +
        bare("Linked to", table([{label: "Record", get: function (l) { return l.object_id + (l.entity ? " (" + l.entity + ")" : ""); }}, {label: "Through", get: function (l) { return l.via; }}], sel.links || [], {empty: "Not linked to any record."}) +
          ((sel.proposals || []).length ? table([{label: "New company", get: function (x) { return x.name; }}, {label: "Why", get: function (x) { return x.why; }}], sel.proposals) : "")) + "</div>";
    }
    h += "</div></div>";
    if (D.evaluation) {
      var E = D.evaluation;
      h += card("How often it is right", '<div class="grid kpis" style="margin-top:0"><div class="kpi"><div class="v">' + Math.round(E.classification.accuracy * 100) + '%</div><div class="l">of document types right, of ' + E.classification.documents + '</div></div>' +
        '<div class="kpi"><div class="v">' + Math.round(E.extraction.accuracy * 100) + '%</div><div class="l">of invoice fields right, of ' + E.extraction.fields + "</div></div></div>" +
        (E.extraction.wrong.length ? '<p class="small muted" style="margin:14px 0 4px">What it got wrong:</p><ul class="list">' + E.extraction.wrong.map(function (w) { return "<li>" + esc(w.document + ", " + w.field + ": expected " + w.want + ", got " + (w.got == null ? "nothing" : w.got)) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="small muted" style="margin:8px 0 0">Measured against answers written before the code, on the same documents the rules were written for. Each new client gets its own set, written the same way.</p>');
    }
    h += '<div class="split">' + bare("Near-duplicates", table([{label: "Document", get: function (d) { return d.a_name; }}, {label: "Same as", get: function (d) { return d.b_name; }}, {label: "Similarity", num: true, get: function (d) { return Math.round(d.similarity * 100) + "%"; }}], D.duplicates, {empty: "No copies found."})) +
      bare("Reading engines", table([{label: "Engine", get: function (x) { return x.name; }}, {label: "Status", html: true, get: function (x) { return pill(x.status, /not /.test(x.status) ? "" : "ok"); }}, {label: "Licence", get: function (x) { return x.licence; }}], D.plugins)) + "</div>";
    return h;
  };

  screens.objects = function () {
    var T = S.objects.types, names = Object.keys(T).sort(function (a, b) { return T[b].count - T[a].count; });
    if (!T[state.type]) state.type = names[0];
    var t = T[state.type] || {sample: [], properties: {}}, props = Object.keys(t.properties || {}).slice(0, 5);
    var h = top("Objects", "Customers, invoices, suppliers and the rest, built from raw records. Open one to follow its links and see the exact record it came from.", "") + banner();
    h += '<div class="chips">' + names.map(function (n) { return '<button class="btn ' + (n === state.type ? "secondary" : "ghost") + '" data-type="' + esc(n) + '">' + esc(n) + ' <span class="muted">' + num(T[n].count) + "</span></button>"; }).join("") + "</div>";
    h += bare(state.type + ": first " + t.sample.length + " of " + num(t.count), table([{label: "Object", get: function (o) { return o.title; }}].concat(props.map(function (p) { return {label: p, get: function (o) { var v = o.props[p]; return v == null ? "" : typeof v === "object" ? JSON.stringify(v) : v; }}; })),
      t.sample, {id: function (o) { return o.id; }, selected: state.object}));
    var feat = S.objects.featured;
    h += card("Open an object", feat.map(function (id) { return '<button class="btn ' + (state.object === id ? "secondary" : "ghost") + '" style="margin:0 6px 6px 0" data-obj="' + esc(id) + '">' + esc(S.objects.details[id].title + " · " + S.objects.details[id].type) + "</button>"; }).join("") || '<span class="muted">No object is open in this snapshot.</span>');
    var d = S.objects.details[state.object];
    if (d) {
      h += '<div class="split">' + card(d.type + ": " + d.title, '<dl class="kv">' + Object.keys(d.props).map(function (k) { return "<dt>" + esc(k) + "</dt><dd>" + esc(d.props[k]) + "</dd>"; }).join("") +
        (d.entities.length ? "<dt>Golden record</dt><dd>" + d.entities.map(function (e) { return esc(e.name); }).join(", ") + "</dd>" : "") + "</dl>") +
        card("Where it came from", d.provenance ? '<dl class="kv"><dt>Source</dt><dd>' + esc(d.provenance.source) + "</dd><dt>Table and key</dt><dd>" + esc(d.provenance.table + " / " + d.provenance.key) + "</dd><dt>First seen</dt><dd>run #" + esc(d.provenance.first_run) +
          "</dd><dt>Last seen</dt><dd>run #" + esc(d.provenance.last_run) + '</dd></dl><p class="small muted">The raw record, exactly as read:</p><div class="mono">' + esc(JSON.stringify(d.provenance.payload)) + "</div>" : '<span class="muted">Created by an action, not by a source.</span>') + "</div>";
      h += bare("Links", table([{label: "Link", get: function (l) { return l.link; }}, {label: "To", html: true, get: function (l) { return S.objects.details[l.id] ? '<a href="#objects" data-obj="' + esc(l.id) + '">' + esc(l.title) + "</a>" : esc(l.title); }},
        {label: "Type", get: function (l) { return l.type; }}], d.links_out, {empty: "No outgoing links."}) + '<div class="body small muted">Linked to it: ' + (d.links_in.map(function (l) { return num(l.count) + " by " + l.link; }).join(", ") || "nothing") + "</div>");
    }
    return h;
  };

  screens.assistant = function () {
    var ex = S.assistant.examples, qs = [];
    ex.forEach(function (e) { if (qs.indexOf(e.question) < 0) qs.push(e.question); });
    var h = top("Assistant", "Ask in plain words. Every sentence comes from a document you are allowed to open, and says which one.", "") + banner();
    if (LIVE) h += '<form id="ask-form" class="ask"><input id="ask-q" class="search" aria-label="Your question" placeholder="Ask about the documents you may open" autocomplete="off"' + (state.answer ? ' value="' + esc(state.answer.question) + '"' : "") + '><button class="btn primary" type="submit">Ask</button></form>' +
      '<div class="chips">' + (window.FDE_QUESTIONS || qs).slice(0, 8).map(function (q) { return '<button class="btn" data-q="' + esc(q) + '">' + esc(q) + "</button>"; }).join("") + "</div>" +
      (state.answer ? '<h2 class="qhead">' + esc(state.answer.question) + "</h2>" + speech(viewer, S.meta.role, state.answer, true) + '<p class="small muted" style="margin-top:16px">Change the person at the top right and the same question is asked again for them.</p>' : "");
    h += '<h2 class="qhead">Same question, two people</h2><p class="muted" style="margin:-8px 0 0;max-width:640px">What each person may open decides what they are told. If nothing they may open answers it, the assistant says so.</p>';
    qs.forEach(function (q) { h += card(q, '<div class="split">' + ex.filter(function (e) { return e.question === q; }).map(function (e) { return "<div>" + speech(e.viewer, e.role, e) + "</div>"; }).join("") + "</div>"); });
    return h;
  };

  screens.cockpit = function () {
    var C = S.cockpit, title = function (p) { return cap(p.action.replace(/_/g, " ")); };
    var h = top("Cockpit", "The platform notices, drafts and waits. Nothing is posted or sent until a named person says yes, and a yes can be taken back.", "") + banner();
    h += '<div class="lanes"><section class="lane"><h2><span>Noticed</span></h2><p>Rules and emails that need a look.</p>' +
      C.cases.map(function (c) { return '<div class="sig"><div><b>' + esc(c.subject) + "</b><small>" + esc((c.invoice_id || "") + (c.from ? ", from " + c.from : "")) + "</small><br>" + pill(c.status, statusKind(c.status)) + '</div><span class="num">' + (c.amount == null ? "" : Number(c.amount).toFixed(2)) + "</span></div>"; }).join("") +
      C.signals.slice(0, 25).map(function (s) { return '<div class="sig"><div><b>' + esc(s.signal) + "</b><small>" + esc(s.title) + '</small></div><span class="num">' + esc(typeof s.value === "number" ? s.value.toFixed(2) : "") + "</span></div>"; }).join("") + (C.cases.length + C.signals.length ? "" : '<div class="empty">Nothing to look at for what you can see.</div>') + "</section>";
    h += '<section class="lane"><h2><span>Waiting for a person</span></h2><p>' + (C.proposals.some(function (p) { return p.approvable; }) ? "This one needs your answer." : "Nothing here needs your answer.") + "</p>" + (C.proposals.map(function (p) {
      var r = p.inputs.reply; return '<article class="prop"><div class="ph"><div><small>' + esc(p.id + ", drafted by " + p.by) + "</small><b>" + esc(title(p) + (p.inputs.invoice_id ? " for " + p.inputs.invoice_id : "")) + "</b></div>" + (p.inputs.amount == null ? "" : '<span class="amt">' + Number(p.inputs.amount).toFixed(2) + "</span>") + '</div><div class="pb">' +
        (r ? "If you approve, the ledger gets this entry and this reply goes out:" + '<div class="letter"><small>To ' + esc(r.to) + "<br>" + esc(r.subject) + "</small>" + esc(r.body) + "</div>" : p.approvable ? "" : '<p class="muted" style="margin-top:0">The details are shown only to the people who may approve it.</p>') +
        '<p class="small muted">' + pill(p.tier || p.status, "warn") + " To take it back later: " + esc(p.undo || "not possible") + ".</p>" +
        (p.approvable ? '<div class="actions">' + act("Approve", "/approve:" + p.id, "primary") + act("Decline", "/reject:" + p.id, "ghost") + "</div>" : pill("Not yours to approve", "ghost")) + "</div></article>"; }).join("") || '<div class="empty">Nothing is waiting for approval.</div>') + "</section>";
    h += '<section class="lane"><h2><span>Done</span></h2><p>' + (C.auditor ? "What went through, and how to undo it." : "Only approvers see what went through.") + "</p>" + (C.executed || []).map(function (p) {
      return '<div class="done"><b>' + esc(title(p) + (p.inputs && p.inputs.invoice_id ? " for " + p.inputs.invoice_id : "")) + "</b><p>" + esc((p.inputs && p.inputs.amount != null ? Number(p.inputs.amount).toFixed(2) + ", " : "") + "approved by " + cap(p.decided_by || "nobody: it runs at once") + ". Undo means: " + (p.undo || "not possible") + ".") + "</p>" + (LIVE ? act("Undo", "/undo:" + p.id, "ghost") : "") + "</div>"; }).join("") + (C.auditor && !(C.executed || []).length ? '<div class="empty">Nothing yet.</div>' : "") + "</section></div>";
    h += '<div class="split">' + bare("Ledger", table([{label: "When", get: function (l) { return when(l.ts); }}, {label: "Entry", get: function (l) { return l.kind.replace(/_/g, " "); }}, {label: "Invoice", get: function (l) { return l.object_id; }},
      {label: "Amount", num: true, get: function (l) { return Number(l.amount).toFixed(2); }}], C.ledger, {empty: C.auditor ? "No entries." : "Only approvers see the ledger."})) +
      bare("Outbox", table([{label: "To", get: function (m) { return m.to_addr; }}, {label: "Subject", get: function (m) { return m.subject; }}, {label: "Sent", get: function (m) { return when(m.ts); }}], C.outbox, {empty: C.auditor ? "Nothing sent." : "Only approvers see the outbox."})) + "</div>";
    return h;
  };

  screens.activity = function () {
    var ev = S.activity.events.slice().reverse(), kinds = {};
    ev.forEach(function (e) { kinds[e.kind] = (kinds[e.kind] || 0) + 1; });
    var shown = ev.filter(function (e) { return !state.kind || e.kind === state.kind; });
    var h = top("Activity", "Every sync, question, proposal, approval and refusal, in order. This is the record an auditor reads.", "") + banner();
    h += '<div class="chips"><button class="btn ' + (state.kind ? "ghost" : "secondary") + '" data-kind="">All ' + ev.length + "</button>" +
      Object.keys(kinds).sort().map(function (k) { return '<button class="btn ' + (state.kind === k ? "secondary" : "ghost") + '" data-kind="' + esc(k) + '">' + esc(k) + " " + kinds[k] + "</button>"; }).join("") + "</div>";
    return h + '<ol class="log">' + shown.slice(0, 150).map(function (e) { return "<li><time>" + when(e.ts) + "</time><div><b>" + esc(cap(e.kind)) + "</b>" + (e.actor ? ' <span class="muted">by ' + esc(e.actor) + "</span>" : "") + "<p>" + esc(e.detail) + "</p></div></li>"; }).join("") + "</ol>";
  };

  // ---------------------------------------------------------------- shell
  function counts() {
    return {documents: (S.documents || {metrics: {}}).metrics.review, records: S.overview.review, cockpit: S.overview.pending};
  }
  function shell(name) {
    var c = counts(), nav = document.getElementById("nav");
    nav.querySelectorAll("a").forEach(function (a) {
      var s = a.getAttribute("data-screen"), n = a.querySelector(".count");
      if (!n) { n = document.createElement("span"); a.appendChild(n); }
      n.className = "count" + (c[s] && s === "cockpit" ? " hot" : ""); n.textContent = c[s] ? num(c[s]) : ""; n.title = c[s] ? num(c[s]) + " waiting" : "";
      if (s === name) { a.setAttribute("aria-current", "page"); if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - 60; } else a.removeAttribute("aria-current");
    });
    document.getElementById("pack-name").textContent = S.meta.pack;
    var who = document.getElementById("who");
    who.innerHTML = '<span title="Groups: ' + esc(S.meta.groups.join(", ")) + '"><b>' + esc(cap(viewer)) + "</b>" + esc(S.meta.role) + "</span>" +
      (LIVE ? '<select id="viewer" aria-label="See it as">' + Object.keys(S.meta.people).map(function (p) { return '<option value="' + p + '"' + (p === viewer ? " selected" : "") + ">See it as " + esc(cap(p)) + "</option>"; }).join("") + "</select>" : "") +
      '<button id="look" aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>';
  }
  function route() { var n = (location.hash || "#overview").slice(1); return screens[n] ? n : "overview"; }
  var shownScreen = null;
  function render() {
    var name = route(), pick = document.querySelector("#main .pick"), at = pick && shownScreen === name ? pick.scrollTop : 0; shell(name);
    var main = document.getElementById("main");
    main.innerHTML = screens[name](); main.setAttribute("data-screen-open", name);
    if (at) main.querySelector(".pick").scrollTop = at;
    if (shownScreen && shownScreen !== name) window.scrollTo(0, 0);
    shownScreen = name; wire(main, name);
  }
  function wire(root, name) {
    root.querySelectorAll("[data-id]").forEach(function (tr) {
      var open = function () {
        var id = tr.getAttribute("data-id");
        if (id.indexOf("go:") === 0) { location.hash = "#" + id.slice(3); return; }
        if (name === "overview" && id.indexOf("sources:") === 0) { state.source = id.slice(8); location.hash = "#sources"; return; }
        if (name === "sources") state.source = id; else if (name === "systems") state.sys = id; else if (name === "catalogue") state.entry = id; else if (name === "documents") state.doc = id; else if (name === "records") state.entity = id; else if (name === "objects") state.object = S.objects.details[id] ? id : state.object;
        render();
      };
      tr.addEventListener("click", open);
      if (tr.tagName === "g") tr.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { state.tab = b.getAttribute("data-tab"); render(); }); });
    root.querySelectorAll("[data-type]").forEach(function (b) { b.addEventListener("click", function () { state.type = b.getAttribute("data-type"); render(); }); });
    root.querySelectorAll("[data-obj]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); state.object = b.getAttribute("data-obj"); render(); }); });
    root.querySelectorAll("[data-ekind]").forEach(function (b) { b.addEventListener("click", function () { state.ekind = b.getAttribute("data-ekind"); render(); }); });
    root.querySelectorAll("[data-dclass]").forEach(function (b) { b.addEventListener("click", function () { state.dclass = b.getAttribute("data-dclass"); render(); }); });
    root.querySelectorAll("[data-kind]").forEach(function (b) { b.addEventListener("click", function () { state.kind = b.getAttribute("data-kind"); render(); }); });
    var q = root.querySelector("#q"); if (q) q.addEventListener("change", function () { state.q = q.value.trim().toLowerCase(); render(); });
    var m = root.querySelector("#merged"); if (m) m.addEventListener("change", function () { state.merged = m.checked; render(); });
    var af = root.querySelector("#ask-form");
    if (af) af.addEventListener("submit", function (e) { e.preventDefault(); ask(root.querySelector("#ask-q").value.trim()); });
    root.querySelectorAll("[data-q]").forEach(function (b) { b.addEventListener("click", function () { ask(b.getAttribute("data-q")); }); });
    var look = document.getElementById("look"); if (look) look.onclick = function () {
      var r = document.documentElement, now = r.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), next = now === "dark" ? "light" : "dark";
      r.setAttribute("data-theme", next); try { localStorage.setItem("fde-look", next); } catch (x) { /* private window: the choice lasts until the page closes */ } };
    root.querySelectorAll("[data-act]").forEach(function (b) { b.addEventListener("click", function () { if (LIVE) doAct(b.getAttribute("data-act")); }); });
    var v = document.getElementById("viewer"); if (v) v.onchange = function () { viewer = v.value; var again = route() === "assistant" && state.answer && state.answer.question; state.answer = null; document.getElementById("main").innerHTML = '<p class="muted">Loading ' + esc(cap(viewer)) + "’s view…</p>"; load().then(function () { if (again) ask(again); }); };
  }
  function ask(q) {
    if (!q) return;
    var who = viewer, show = function (a) { if (who !== viewer) return; a.question = q; state.answer = a; render(); };  // an answer meant for one person is never shown to another
    show({text: "Looking through the documents " + cap(who) + " may open…", citations: [], refused: true, busy: true});
    fetch("/ask", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({user: who, question: q})})
      .then(function (r) { return r.json(); }).then(function (j) { show({text: j.text || j.detail || "", citations: j.citations || [], refused: !!j.refused || !j.text}); })
      .catch(function () { show({text: "The platform did not answer.", citations: [], refused: true}); });
  }
  function note(msg, ok) {
    var n = document.getElementById("note");
    if (!n) { n = document.createElement("div"); n.id = "note"; n.setAttribute("role", "status"); n.setAttribute("aria-live", "polite"); document.body.appendChild(n); }
    n.className = "note " + (ok ? "ok" : "bad"); n.textContent = msg; clearTimeout(note.t); note.t = setTimeout(function () { n.className = "note"; n.textContent = ""; }, 7000);
  }
  function doAct(path) {
    var body = {user: viewer};
    if (path.indexOf("/approve:") === 0) { body = {proposal_id: path.slice(9), by: viewer}; path = "/approve"; }
    else if (path.indexOf("/reject:") === 0) { body = {proposal_id: path.slice(8), by: viewer, reason: "declined in the cockpit"}; path = "/reject"; }
    else if (path.indexOf("/undo:") === 0) { body = {proposal_id: path.slice(6), by: viewer}; path = "/undo"; }
    else if (path.indexOf("/decide:") === 0) { var d = path.slice(8).split("|"); body = {a: d[0], b: d[1], decision: d[2], user: viewer}; path = "/api/records/decide"; }
    else if (path.indexOf("/api/documents/accept:") === 0) {
      var fix = {}; document.querySelectorAll("#main [data-field]").forEach(function (i) { if (i.value !== i.getAttribute("data-was")) fix[i.getAttribute("data-field")] = i.value; });
      body = {doc_id: path.slice(22), user: viewer, corrections: fix}; path = "/api/documents/accept";
    }
    return fetch(path, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var bad = !r.ok || j.status === "blocked";
        note(bad ? "Not done: " + (j.detail || j.reason || "error " + r.status) : "Done: " + (j.status || (j.object_id ? "accepted as " + j.object_id : "") || "saved"), !bad);
        return load();
      });
    }).catch(function () { note("The platform did not answer. Is it running?", false); });
  }
  function tidy(t) { return String(t || "").replace(/<\/?PrivateLink[^>]*>/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*|`/g, "").replace(/^title: /, ""); }
  function speech(p, role, a, wide) {
    var who = '<div class="speaker">' + face(p) + "<span>" + esc(cap(p)) + " <small>" + esc(role) + "</small></span></div>";
    if (a.refused) return who + '<div class="no"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><div><b>' + (a.busy ? "One moment" : "No answer for " + esc(cap(p))) + "</b><p>" + esc(a.text) + "</p></div></div>";
    var said = '<div class="answer">' + esc(tidy(a.text)).replace(/\[(\d+)\]/g, "<sup>[$1]</sup>") + "</div>", cites = (a.citations || []).map(function (c) { return '<span class="cite"><b>[' + esc(String(c.n)) + "] " + esc(c.name || c.title || "") + "</b>" + (c.source ? " in " + esc(c.source) : "") + (wide && c.snippet ? "<q>" + esc(tidy(c.snippet)) + "…</q>" : "") + "</span>"; }).join("");
    return who + (wide ? '<div class="said"><div>' + said + "</div><div>" + cites + "</div></div>" : said + cites);
  }
  var loadSeq = 0;
  function load() {
    var mine = ++loadSeq, who = viewer;  // a slower, older reply must never replace a newer one, or show one person's view under another's name
    return fetch("/api/snapshot?user=" + encodeURIComponent(who)).then(function (r) { return r.json(); }).then(function (s) { if (mine !== loadSeq || who !== viewer) return; S = s; render(); })
      .catch(function () { document.getElementById("main").innerHTML = '<p class="muted">The platform did not answer. Is it running?</p>'; });
  }
  try { var look0 = localStorage.getItem("fde-look"); if (look0) document.documentElement.setAttribute("data-theme", look0); } catch (x) { /* storage is off: follow the device */ }
  window.addEventListener("hashchange", function () { if (S) render(); });
  if (LIVE) { document.getElementById("main").innerHTML = '<p class="muted">Loading the platform…</p>'; load(); } else render();
})();
