/* The web demo: the platform's own screens with a small stand-in for its server.
   data.json holds what the real platform returned for three people (see build.py); this file answers the same calls the
   real server answers, and applies each action the way the real one does. Your clicks change this page only. */
(function () {
  "use strict";
  var real = window.fetch.bind(window), data = null, ops = [];
  try { ops = JSON.parse(sessionStorage.getItem("fde-demo") || "[]"); } catch (e) { ops = []; }
  var ready = real("data.json").then(function (r) { return r.json(); }).then(function (d) { data = d; });
  window.FDE_NOTE = "<b>Demo on public sample data.</b> The platform’s own screens and recorded answers. What you do here changes this page only. <button type=\"button\" id=\"again\" style=\"font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer\">Start again</button> You are seeing it as ";
  window.FDE_QUESTIONS = ["What are the standard payment terms for an invoice?", "What is the total due on the Amazon Web Services invoice?", "Which invoices are being disputed?", "Who handles disputes and chargebacks?", "What happens when an invoice is overdue?", "Can a customer pay by bank transfer?", "What does onboarding a new customer involve?", "What is the capital of France?"];

  function base(u) { var out = {}; Object.keys(data.people[u]).forEach(function (k) { out[k] = JSON.parse(data.pool[data.people[u][k]]); }); return out; }
  function role(u) { var m = JSON.parse(data.pool[data.people[u].meta]); return {steward: m.steward, reviewer: m.reviewer, approver: m.groups.indexOf("approvers") >= 0}; }
  function without(list, f) { return list.filter(function (x) { return !f(x); }); }
  function relabel(breaks, tail, n) { return breaks.reduce(function (out, b) { if (b.what.slice(-tail.length) !== tail) out.push(b); else if (n) out.push(Object.assign({}, b, {what: n + " " + tail, count: n})); return out; }, []); }

  // One recorded view plus everything done since, for one person.
  function view(u) {
    var s = base(u), me = role(u), id = 9000;
    var log = function (o, kind, detail, extra) { if (me.approver || o.by === u || kind === "unified" || kind === "sync" || kind === "ontology published") s.activity.events.push(Object.assign({id: ++id, ts: o.ts, kind: kind, actor: o.by, case_id: "", object_id: "", detail: detail}, extra || {})); };
    ops.forEach(function (o) {
      var C = s.cockpit, p = data.proposals[o.id], inv = p && p.inputs;
      if (o.do === "approve") {
        C.proposals = without(C.proposals, function (x) { return x.id === o.id; }); s.overview.pending = C.proposals.filter(function (x) { return x.approvable; }).length;
        C.cases.forEach(function (c) { if (c.id === p.case_id) c.status = "resolved"; });
        var n0 = C.signals.length; C.signals = without(C.signals, function (x) { return x.object_id === p.case_id; }); s.overview.signals -= n0 - C.signals.length;
        if (C.auditor) { var row = Object.assign({}, p, {status: "executed", decided_by: o.by}); delete row.approvable; C.executed.unshift(row);
          C.ledger.push({id: C.ledger.length + 1, ts: o.ts, kind: p.action, object_id: inv.invoice_id, amount: inv.amount, case_id: p.case_id, proposal_id: p.id});
          C.outbox.push({id: C.outbox.length + 1, ts: o.ts, to_addr: inv.reply.to, subject: inv.reply.subject, body: inv.reply.body, case_id: p.case_id, proposal_id: p.id}); }
        log(o, "approved", o.id, {case_id: p.case_id}); log(o, "executed", o.id + ": " + p.action, {case_id: p.case_id});
      } else if (o.do === "reject") {
        C.proposals = without(C.proposals, function (x) { return x.id === o.id; }); s.overview.pending = C.proposals.filter(function (x) { return x.approvable; }).length;
        log(o, "rejected", o.id + ": declined in the cockpit", {case_id: p.case_id});
      } else if (o.do === "undo") {
        if (C.auditor) { C.executed = without(C.executed, function (x) { return x.id === o.id; }); C.ledger.push({id: C.ledger.length + 1, ts: o.ts, kind: "reversal", object_id: inv.invoice_id, amount: -inv.amount, case_id: p.case_id, proposal_id: p.id}); }
        log(o, "undone", o.id + ": " + p.undo, {case_id: p.case_id});
      } else if (o.do === "merge" || o.do === "keep apart") {
        s.records.review = without(s.records.review, function (x) { return x.a === o.a && x.b === o.b; }); s.overview.review = s.records.review.length;
        var m = data.merges[o.a + "|" + o.b];
        if (o.do === "merge" && m) {
          var seen = s.records.entities.length;
          s.records.entities = without(s.records.entities, function (e) { return e.members.some(function (x) { return x.object_id === o.a || x.object_id === o.b; }); });
          s.records.entities.push(JSON.parse(JSON.stringify(m.entity))); s.records.entities.sort(function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; });
          s.overview.entities += s.records.entities.length - seen; s.overview.merged_entities += 1;
          if (m.break) s.systems.breaks.unshift(m.break);
        }
        s.systems.breaks = relabel(s.systems.breaks, "uncertain matches wait for a steward", s.overview.review);
        log(o, "steward decision", o.a + " and " + o.b + ": " + o.do); log({by: "unify", ts: o.ts}, "unified", s.records.entities.length + " golden records; " + s.overview.review + " matches waiting for a steward");
      } else if (o.do === "accept") {
        var it = s.documents.items.filter(function (i) { return i.doc_id === o.id; })[0], obj = JSON.parse(JSON.stringify(data.accepted[o.id])), M = s.documents.metrics;
        Object.keys(o.fix || {}).forEach(function (k) { obj.props[k] = o.fix[k]; });
        obj.title = [obj.props.vendor, obj.props.number].filter(Boolean).join(" ") || o.id;
        if (it) {
          it.status = "accepted"; it.accepted_by = o.by; it.object_id = obj.id; M.accepted += 1; M.review -= 1; M.by_status.accepted = M.accepted; M.by_status["needs review"] = M.review; if (!M.review) delete M.by_status["needs review"];
          var T = s.objects.types.InvoiceDocument; T.count += 1; T.sample.push(obj); s.overview.objects += 1;
          s.catalogue.entries.forEach(function (e, i) { if (e.name === "InvoiceDocument") s.catalogue.entries[i] = Object.assign({}, data.catalogued, {count: T.count}); });
        }
        s.ontology.validation = without(s.ontology.validation, function (f) { return f.type === "InvoiceDocument"; });
        s.systems.breaks = relabel(s.systems.breaks, "documents wait for review", data.waiting - ops.filter(function (x) { return x.do === "accept" && x.n <= o.n; }).length);
        log(o, "extraction accepted", (it || {}).name || "", {object_id: obj.id});
      } else if (o.do === "publish") {
        var v = s.ontology.version + 1, last = s.ontology.versions[s.ontology.versions.length - 1]; s.ontology.version = s.overview.ontology_version = v;
        s.ontology.versions.push({version: v, created: o.ts, by: o.by, note: "published from the frontend", hash: last.hash, diff: []}); log(o, "ontology published", "version " + v + ": no structural change");
      } else if (o.do === "sync") {
        s.sources.forEach(function (x) { var r = x.runs[0]; if (r) x.runs.unshift(Object.assign({}, r, {id: ++id, started: o.ts, finished: o.ts, counts: {"new": 0, changed: 0, unchanged: r.items, removed: 0}})); log({by: "sync", ts: o.ts}, "sync", x.id + ": nothing new"); });
      }
    });
    return s;
  }

  function add(o) { o.n = ops.length + 1; o.ts = new Date().toISOString(); ops.push(o); try { sessionStorage.setItem("fde-demo", JSON.stringify(ops)); } catch (e) { /* the demo then lasts until the page closes */ } }
  function did(w, id) { return ops.some(function (o) { return o.do === w && o.id === id; }); }
  function plain(q) { return q.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(); }

  function call(path, body) {
    var u = body.user || body.by, me = data.people[u] ? role(u) : {}, no = function (code, text) { return [code, {detail: text}]; };
    if (path === "/ask") {
      var hit = data.answers.filter(function (a) { return plain(a.question) === plain(body.question); })[0];
      return hit ? [200, hit.by[u]] : [200, {text: "This demo page holds recorded answers to the questions listed under the box. The running platform answers any question from your own documents.", citations: [], refused: true}];
    }
    if (path === "/approve" || path === "/reject" || path === "/undo") {
      var p = data.proposals[body.proposal_id], w = path.slice(1), open = view("alice").cockpit;
      if (!me.approver) return [200, {status: "blocked", reason: u + " is not an approver for " + p.action}];
      if (w === "undo" ? !open.executed.some(function (x) { return x.id === p.id; }) : !open.proposals.some(function (x) { return x.id === p.id; })) return [200, {status: "blocked", reason: "this proposal is already decided"}];
      add({do: w, id: p.id, by: u}); return [200, {status: {approve: "executed", reject: "rejected", undo: "undone"}[w], proposal_id: p.id, reason: ""}];
    }
    if (path === "/api/records/decide") { if (!me.steward) return no(403, "Only a steward can decide uncertain matches."); add({do: body.decision, a: body.a, b: body.b, by: u}); return [200, {status: body.decision, a: body.a, b: body.b, golden_records: view(u).records.entities.length}]; }
    if (path === "/api/documents/accept") { if (!me.reviewer) return no(403, "Only document reviewers can accept extracted fields."); if (did("accept", body.doc_id)) return no(409, "This document is already accepted."); add({do: "accept", id: body.doc_id, fix: body.corrections, by: u}); return [200, {object_id: data.accepted[body.doc_id].id}]; }
    if (path === "/api/ontology/publish") { if (!me.approver) return no(403, "Only an approver can publish the ontology."); add({do: "publish", by: u}); return [200, {version: view(u).ontology.version}]; }
    if (!me.steward && !me.approver) return no(403, "Only an operator (a steward or an approver) can run this.");
    if (path === "/api/sync") { add({do: "sync", by: u}); return [200, {by: u, status: "every source read again, nothing new"}]; }
    if (path === "/api/unify") return [200, {status: view(u).records.entities.length + " golden records"}];
    if (path === "/api/documents/run") return [200, {status: "every document read again, nothing new"}];
    return no(404, "Not part of this demo.");
  }

  window.fetch = function (url, opt) {
    url = String(url); if (!/^\/(api|ask|approve|reject|undo)/.test(url)) return real(url, opt);
    return ready.then(function () {
      var r = url.indexOf("/api/snapshot") === 0 ? [200, view(decodeURIComponent(url.split("user=")[1]))] : call(url, JSON.parse((opt || {}).body || "{}"));
      return new Response(JSON.stringify(r[1]), {status: r[0], headers: {"Content-Type": "application/json"}});
    });
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href^='/api/catalogue']"); if (a) { a.setAttribute("download", ""); a.href = "data-catalogue-" + a.getAttribute("href").split("user=")[1] + ".xlsx"; }
    if (e.target.id === "again") { try { sessionStorage.removeItem("fde-demo"); } catch (x) { /* nothing was kept */ } location.hash = "#overview"; location.reload(); }
  }, true);
  window.fdeDemo = {view: view, call: call, reset: function () { ops = []; }, ready: ready};
})();
