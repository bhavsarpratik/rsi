import {
  DEFAULT_WEIGHTS, GENERATION_TESTS, GRADES, PILLARS, STAGES, BONUS_STAGES, TARGETS, TIERS, TRAJECTORIES,
  bestGrade, perPerson, projection, rank, stability, trajectory,
} from "./score.js";
import { $, esc, money, people, pct, fmtDate, loadData, loopSVG, revenueOf, timeChart, wireTips, NAV, PILLAR_COLORS, href } from "./lib.js";

const PILLAR_HELP = {
  loop: "Share of the five research stages with evidence that AI does the work, weighted by how checkable that evidence is.",
  compounding: "Ghodsi's four tests: each model with less compute, in less time, more capable, repeating.",
  autonomy: "The strongest public number on share of R&D led by AI, agents in parallel, or loops run.",
  leverage: "Revenue per person, or valuation per person at up to 60%, counted only as far as AI is shown doing the work.",
  verification: "How much of the evidence outsiders can check, minus documented disputes.",
};

function gates(c, r) {
  const ev = c.evidence || [];
  const loopEv = ev.filter((e) => e.signal.startsWith("stage.") || e.signal.startsWith("gen."));
  const checkable = loopEv.some((e) => e.grade === "A" || e.grade === "B");
  const stagesAtC = new Set(ev.filter((e) => e.signal.startsWith("stage.") && GRADES[e.grade]?.weight >= GRADES.C.weight).map((e) => e.signal)).size;
  return [
    ["Any public evidence of AI in the loop", loopEv.length > 0],
    [`Two or more stages with specific evidence (has ${stagesAtC})`, stagesAtC >= 2],
    [`Index of 12 or more for partial (${r.index.toFixed(1)})`, r.index >= 12],
    [`Index of 50 or more for strong`, r.index >= 50],
    [`Loop closure of 0.45 or more (${r.loop.toFixed(2)})`, r.loop >= 0.45],
    [`Compounding of 0.35 or more (${r.compounding.toFixed(2)})`, r.compounding >= 0.35],
    ["At least one independently checkable loop signal (A or B)", checkable],
  ];
}

const sigLabel = (s) => {
  if (s === "critique") return "Critique";
  if (s === "claim") return "Claim";
  const [kind, k] = s.split(".");
  if (kind === "stage") return `Stage: ${(STAGES[k] || BONUS_STAGES[k] || k).toLowerCase()}`;
  return `Generation test: ${(GENERATION_TESTS[k] || k).toLowerCase()}`;
};

async function main() {
  $("[data-nav]").outerHTML = NAV("company");
  const host = $("[data-profile]");
  const id = new URLSearchParams(location.search).get("id");
  let data;
  try { data = await loadData(); } catch (e) { host.innerHTML = `<p>The data did not load (${esc(e.message)}).</p>`; return; }
  const { db } = data;
  const c = db.companies.find((x) => x.id === id);
  if (!c) {
    host.innerHTML = `<h1 class="profile-title">No company with that id</h1><p>Check the link, or <a class="src" href="${href("../leaderboard.html")}">go back to the leaderboard</a>.</p>`;
    return;
  }
  document.title = `${c.name} · RSI Leaderboard`;
  document.querySelector('meta[name="description"]').setAttribute("content", c.rsi_note?.verdict || c.one_liner || "");

  const tab = c.listed ? "listed" : "unlisted";
  const uni = db.companies.filter((x) => x.status !== "removed" && !!x.listed === !!c.listed);
  const ranked = rank(uni, DEFAULT_WEIGHTS, { today: db.as_of });
  const r = ranked.find((x) => x.company.id === c.id) || { ...rank([c], DEFAULT_WEIGHTS, { today: db.as_of })[0], rank: null };
  const rankedOnly = ranked.filter((x) => x.rank != null);
  const stab = c.status !== "removed" && r.rank != null ? stability(uni, { runs: 800, opts: { today: db.as_of } })[c.id] : null;
  const t = trajectory(c), proj = projection(c);
  const m = c.metrics || {}, note = c.rsi_note || {};
  const rev = revenueOf(c);

  const pos = rankedOnly.findIndex((x) => x.company.id === c.id);
  const neighbors = pos >= 0 ? rankedOnly.slice(Math.max(0, pos - 2), pos + 3).filter((x) => x.company.id !== c.id) : rankedOnly.slice(0, 4);

  const facts = [
    r.rank != null ? [`Rank`, `${r.rank} of ${rankedOnly.length} ${tab}${stab ? ` <small>(holds ${stab.p10}–${stab.p90})</small>` : ""}`] : [c.status === "removed" ? "Status" : "Rank", c.status === "removed" ? "Removed" : "Watchlist, not ranked"],
    ["RSI Index", r.index.toFixed(1)],
    rev && [c.listed ? "Revenue" : "Run-rate", money(rev)],
    m.headcount?.value && ["People", people(m.headcount.value).replace(" people", "")],
    c.listed && m.market_cap_usd?.value ? ["Market value", money(m.market_cap_usd.value)] : m.valuation_usd?.value ? ["Valuation", money(m.valuation_usd.value)] : m.funding_usd?.value && ["Raised", money(m.funding_usd.value)],
    perPerson(c, "valuation") && [c.listed ? "Market value per person" : "Valuation per person", money(perPerson(c, "valuation"))],
    perPerson(c, "revenue") && ["Revenue per person", money(perPerson(c, "revenue"))],
  ].filter(Boolean);

  const bars = Object.entries(PILLARS).map(([k, label]) => `
    <div class="pb"><div class="pb-top"><span>${esc(label)}</span><b class="num">${r[k].toFixed(2)}</b></div>
    <div class="pb-bar"><i style="width:${r[k] * 100}%;background:${PILLAR_COLORS[k]}"></i></div><p>${esc(PILLAR_HELP[k])}</p></div>`).join("");

  const gateList = gates(c, r).map(([label, ok]) => `<li class="${ok ? "ok" : ""}">${esc(label)}</li>`).join("");

  // Business trajectory charts
  const s = c.series || {};
  const outSeries = s.revenue_usd?.length ? s.revenue_usd : s.arr_usd || [];
  const outLabel = s.revenue_usd?.length ? "Revenue" : "Revenue run-rate";
  const perHead = (() => {
    if (!outSeries.length || !(s.headcount || []).length) return [];
    const hs = [...s.headcount].sort((a, b) => new Date(a.date) - new Date(b.date));
    return outSeries.map((p) => {
      const near = hs.reduce((best, h) => (Math.abs(new Date(h.date) - new Date(p.date)) < Math.abs(new Date(best.date) - new Date(p.date)) ? h : best), hs[0]);
      const gapMonths = Math.abs(new Date(near.date) - new Date(p.date)) / (864e5 * 30.44);
      return gapMonths <= 9 ? { date: p.date, value: p.value / near.value, grade: p.grade } : null;
    }).filter(Boolean);
  })();
  const charts = [
    outSeries.length && `<figure class="chart-card"><figcaption><h3>${outLabel}</h3>${proj ? `<p>Dashed: 12-month projection if growth halves (band: a quarter to three quarters of the trend).</p>` : ""}</figcaption>${timeChart(outSeries, { label: outLabel, projection: proj ? { date: proj.date, ...proj.output } : null, log: true })}</figure>`,
    (s.headcount || []).length && `<figure class="chart-card"><figcaption><h3>People</h3></figcaption>${timeChart(s.headcount, { label: "Headcount", format: (v) => Math.round(v).toLocaleString("en"), color: "#7fa6a0" })}</figure>`,
    perHead.length >= 2 && `<figure class="chart-card"><figcaption><h3>Revenue per person</h3><p>Revenue at each point divided by the nearest headcount within nine months.</p></figcaption>${timeChart(perHead, { label: "Revenue per person", projection: proj ? { date: proj.date, ...proj.perHead } : null, log: true })}</figure>`,
    (s.funding_usd || []).length >= 2 && `<figure class="chart-card"><figcaption><h3>Capital raised, cumulative</h3></figcaption>${timeChart(s.funding_usd, { label: "Capital raised", color: "#9c8573" })}</figure>`,
  ].filter(Boolean).join("");
  const trajLine = t.cls === "unknown"
    ? "Not enough dated revenue and headcount to classify the trajectory. Two points each, six or more months apart, are needed."
    : `${TRAJECTORIES[t.cls].label}: revenue per person ${pct(t.perHeadGrowth)} a year over ${Math.round(t.span)} months (revenue ${pct(t.revenueGrowth)}, headcount ${pct(t.headGrowth)} a year). ${TRAJECTORIES[t.cls].blurb}`;

  // Evidence, grouped
  const order = { A: 0, B: 1, C: 2, D: 3 };
  const groups = [
    ["Research loop stages", (e) => e.signal.startsWith("stage.")],
    ["Generation over generation", (e) => e.signal.startsWith("gen.")],
    ["Claims", (e) => e.signal === "claim"],
    ["Critiques and disputes", (e) => e.signal === "critique"],
  ];
  const evHTML = groups.map(([title, fn]) => {
    const items = (c.evidence || []).filter(fn).sort((a, b) => order[a.grade] - order[b.grade]);
    if (!items.length) return "";
    return `<div class="ev-group"><h3>${title}</h3><ul class="evidence">${items.map((e) => `
      <li class="${e.signal === "critique" ? "crit" : ""}"><span class="grade" data-g="${e.grade}" title="${esc(GRADES[e.grade]?.label)}">${e.grade}</span>
      <span>${esc(e.text)}<small>${esc(sigLabel(e.signal))} · <a class="src" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.source || "Source")}</a>, ${fmtDate(e.date)}</small></span></li>`).join("")}</ul></div>`;
  }).join("") || "<p>No graded evidence yet. That is why this company is on the watchlist.</p>";

  const metricLabels = { funding_usd: "Capital raised", valuation_usd: "Valuation", market_cap_usd: "Market value", stock_1y_pct: "Stock, past year", stock_since_ipo_pct: "Stock since IPO (under a year)", headcount: "People", arr_usd: "Revenue run-rate", revenue_usd: "Revenue", pct_rd_by_ai: "R&D led by AI", parallel_agents: "Agents in parallel", improvement_loops: "Improvement loops" };
  const mval = (k, v) => (k.endsWith("_usd") ? money(v) : k === "pct_rd_by_ai" ? `${v}%` : k.startsWith("stock_") ? pct(v / 100, 1) : Number(v).toLocaleString("en"));
  const metricRows = Object.entries(metricLabels).filter(([k]) => m[k]?.value != null).map(([k, label]) => `
    <tr><th scope="row">${label}</th><td class="num">${mval(k, m[k].value)}</td><td><span class="grade" data-g="${m[k].grade || "D"}">${m[k].grade || "?"}</span></td><td>${fmtDate(m[k].date)}</td><td><a class="src" href="${esc(m[k].url)}" target="_blank" rel="noopener">Source</a>${m[k].note ? `<small>${esc(m[k].note)}</small>` : ""}</td></tr>`).join("");

  host.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${href(`../leaderboard.html?tab=${tab}`)}">RSI Leaderboard</a> / <a href="${href(`../leaderboard.html?tab=${tab}`)}">${c.listed ? "Public companies" : "Private & startups"}</a> / <span aria-current="page">${esc(c.name)}</span></nav>
    <header class="profile-head">
      <div>
        <h1 class="profile-title">${esc(c.name)}${c.ticker ? ` <small>${esc(c.exchange ? `${c.exchange}: ` : "")}${esc(c.ticker)}</small>` : ""}</h1>
        <p class="profile-one">${esc(c.one_liner)}</p>
        <div class="chips">
          <span class="chip" data-tier="${r.tier}">${TIERS[r.tier].label}</span>
          <span class="meta">${esc(c.category)}${c.domain ? ` · ${esc(c.domain)}` : ""}${c.region ? ` · ${esc(c.region)}` : ""}</span>
          ${t.cls !== "unknown" ? `<span class="tchip" data-traj="${t.cls}">${TRAJECTORIES[t.cls].label} ${pct(t.perHeadGrowth)}/yr</span>` : ""}
          <span class="meta">Loop improves: ${esc((TARGETS[c.target || "ai"] || TARGETS.ai).label.toLowerCase())}</span>
        </div>
        <dl class="profile-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd class="num">${v}</dd></div>`).join("")}</dl>
      </div>
      <figure class="profile-loop">${loopSVG(c, { size: 220, labels: true, center: r.index.toFixed(0) })}<figcaption>Outer arcs: research stages with evidence. Inner ring: Ghodsi's four tests. Brighter means more checkable.</figcaption></figure>
    </header>

    <section class="profile-why" aria-labelledby="why-title">
      <h2 id="why-title">Why it ranks here</h2>
      <p class="why-verdict">${esc(note.verdict || TIERS[r.tier].blurb)}</p>
      <div class="why-grid">
        ${note.missing ? `<div><h3>What would move it up</h3><p>${esc(note.missing)}</p></div>` : ""}
        ${note.watch_for ? `<div><h3>What to watch next</h3><p>${esc(note.watch_for)}</p></div>` : ""}
        <div><h3>Tier gates</h3><ul class="gates">${gateList}</ul></div>
      </div>
    </section>

    <section class="profile-score" aria-labelledby="score-title">
      <h2 id="score-title">Score breakdown</h2>
      <div class="pbars">${bars}</div>
      <ul class="ghodsi">${Object.entries(GENERATION_TESTS).map(([k, label]) => { const g = bestGrade(c, `gen.${k}`); return `<li class="${g ? "met" : ""}">${esc(label)}${g ? ` (grade ${g})` : ""}</li>`; }).join("")}</ul>
    </section>

    <section class="profile-biz" aria-labelledby="biz-title">
      <h2 id="biz-title">Is each person's output compounding?</h2>
      <p class="traj-line">${esc(trajLine)}</p>
      ${charts ? `<div class="biz-grid">${charts}</div>` : ""}
    </section>

    <section class="profile-evidence" aria-labelledby="ev-title">
      <h2 id="ev-title">Evidence</h2>
      <p class="ev-key">${Object.entries(GRADES).map(([g, v]) => `<span><span class="grade" data-g="${g}">${g}</span> ${esc(v.label)}</span>`).join("")}</p>
      ${evHTML}
    </section>

    ${metricRows ? `<section class="profile-metrics" aria-labelledby="m-title"><h2 id="m-title">Figures and sources</h2>
      <div class="table-wrap"><table class="mtable"><thead><tr><th scope="col">Figure</th><th scope="col">Value</th><th scope="col">Grade</th><th scope="col">Date</th><th scope="col">Source</th></tr></thead><tbody>${metricRows}</tbody></table></div></section>` : ""}

    <section class="profile-meta">
      <div><h3>On these lists</h3>${(c.lists || []).length ? `<ul>${c.lists.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : "<p>Not found on the curated lists we track.</p>"}</div>
      <div><h3>About</h3><p>${[c.founders && `Founders: ${esc(c.founders)}`, c.founded && `Founded ${esc(c.founded)}`, c.hq && esc(c.hq), c.url && `<a class="src" href="${esc(c.url)}" target="_blank" rel="noopener">Website</a>`].filter(Boolean).join(". ")}</p>
        <p class="muted">Added ${fmtDate(c.added)}, last reviewed ${fmtDate(c.last_reviewed)}.${c.status === "removed" ? ` Removed: ${esc(c.removed_reason)}` : ""}</p></div>
      <div><h3>Ranked nearby</h3><ul>${neighbors.map((n) => `<li><a href="${href(`./company.html?id=${encodeURIComponent(n.company.id)}`)}">${n.rank}. ${esc(n.company.name)}</a> <span class="muted num">${n.index.toFixed(1)}</span></li>`).join("")}</ul></div>
    </section>`;
  wireTips(host);
}
main();
