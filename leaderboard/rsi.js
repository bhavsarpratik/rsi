import {
  DEFAULT_WEIGHTS, GENERATION_TESTS, GRADES, PILLARS, STAGES, TIERS, TRAJECTORIES,
  bestGrade, fitExponential, perPerson, rank, stability, trajectory, validate,
} from "./score.js";
import {
  $, $$, esc, money, people, pct, fmtDate, loadData, loopSVG, revenueOf, capitalOf, wireTips,
  TIER_COLORS, TRAJ_COLORS, PILLAR_COLORS, NAV, reduceMotion, href,
} from "./lib.js";

const state = {
  db: null, exp: null, forecast: null,
  tab: "unlisted", view: "table", per: "valuation", sort: "index", showAll: false,
  f: { q: "", tier: "", traj: "", category: "", domain: "", region: "", rev: "", size: "" },
  weights: { ...DEFAULT_WEIGHTS }, open: new Set(), stab: {}, traj: {},
};

const REV_BUCKETS = [
  ["none", "Not disclosed", (v) => v == null],
  ["lt10m", "Under $10M", (v) => v != null && v < 1e7],
  ["10m-100m", "$10M–100M", (v) => v >= 1e7 && v < 1e8],
  ["100m-1b", "$100M–1B", (v) => v >= 1e8 && v < 1e9],
  ["1b-10b", "$1B–10B", (v) => v >= 1e9 && v < 1e10],
  ["gt10b", "$10B+", (v) => v >= 1e10],
];
const SIZE_BUCKETS = [
  ["none", "Not disclosed", (v) => v == null],
  ["lt50", "Under 50", (v) => v != null && v < 50],
  ["50-500", "50–500", (v) => v >= 50 && v < 500],
  ["500-5k", "500–5,000", (v) => v >= 500 && v < 5000],
  ["gt5k", "5,000+", (v) => v >= 5000],
];

const universe = (tab) => state.db.companies.filter((c) => c.status !== "removed" && !!c.listed === (tab === "listed"));
const opts = () => ({ today: state.db.as_of });
const profile = (id) => href(`./company.html?id=${encodeURIComponent(id)}`);

// ---------- URL state ----------
function readURL() {
  const p = new URLSearchParams(location.search);
  if (p.get("tab") === "listed") state.tab = "listed";
  for (const k of Object.keys(state.f)) if (p.get(k)) state.f[k] = p.get(k);
  if (p.get("per") === "revenue") state.per = "revenue";
  if (p.get("sort") === "per") state.sort = "per";
  const w = p.get("w");
  if (w) w.split(",").map(Number).forEach((v, i) => { const k = Object.keys(PILLARS)[i]; if (k && Number.isFinite(v)) state.weights[k] = v / 100; });
}
function writeURL() {
  const u = new URL(location.href);
  const set = (k, v, def) => (v && v !== def ? u.searchParams.set(k, v) : u.searchParams.delete(k));
  set("tab", state.tab, "unlisted"); u.searchParams.delete("view");
  set("per", state.per, "valuation"); set("sort", state.sort, "index");
  for (const [k, v] of Object.entries(state.f)) set(k, v, "");
  const isDefault = Object.keys(PILLARS).every((k) => Math.abs(state.weights[k] - DEFAULT_WEIGHTS[k]) < 1e-9);
  set("w", isDefault ? "" : Object.keys(PILLARS).map((k) => Math.round(state.weights[k] * 100)).join(","), "");
  history.replaceState(null, "", u);
}

// ---------- Hero ----------
function renderHero() {
  const un = rank(universe("unlisted"), DEFAULT_WEIGHTS, opts());
  const li = rank(universe("listed"), DEFAULT_WEIGHTS, opts());
  const all = [...un, ...li];
  const n = (t) => all.filter((r) => r.tier === t).length;
  const top = un[0];
  $("[data-asof]").textContent = `as of ${fmtDate(state.db.as_of)}`;
  const strong = n("strong");
  $("[data-verdict]").textContent = strong
    ? `Not yet. ${top.company.name} leads at ${Math.round(top.index)}/100.`
    : `Not yet. Nobody clears the strong gate; ${top.company.name} leads at ${Math.round(top.index)}/100.`;
  $("[data-tally]").innerHTML = ["strong", "partial", "speculative", "adjacent", "watch"]
    .map((t) => `<div class="t-${t}"><dd class="num">${n(t)}</dd><dt>${TIERS[t].label.toLowerCase()}</dt></div>`).join("");
  renderHeroRings(un);
}

function renderHeroRings(rows) {
  const host = $(".rsi-hero-art");
  const draw = () => {
    if (host.querySelector(".rings")) return;
    host.classList.add("is-missing");
    const ranked = rows.filter((r) => r.rank != null).slice(0, 28);
    const S = 1000, c = S / 2, outer = 470, gap = Math.min(22, (outer - 70) / ranked.length);
    let svg = `<svg class="rings" viewBox="0 0 ${S} ${S}" aria-hidden="true">`;
    ranked.forEach((r, i) => {
      const rad = outer - i * gap, share = Math.max(0.015, r.loop), circ = 2 * Math.PI * rad, rot = -90 + i * 23;
      const col = r.tier === "partial" || r.tier === "strong" ? "#ff825e" : r.tier === "adjacent" ? "#7fa6a0" : "#a08c7c";
      svg += `<circle cx="${c}" cy="${c}" r="${rad}" fill="none" stroke="#3a332d" stroke-width="${gap * 0.42}" />`;
      svg += `<circle class="ring-arc" cx="${c}" cy="${c}" r="${rad}" fill="none" stroke="${col}" stroke-opacity="${0.45 + 0.55 * r.verification}" stroke-width="${gap * 0.42}" stroke-dasharray="${share * circ} ${circ}" style="--d:${i * 40}ms" transform="rotate(${rot} ${c} ${c})"><title>${esc(r.company.name)}: loop closure ${r.loop.toFixed(2)}</title></circle>`;
    });
    svg += `<circle cx="${c}" cy="${c}" r="${outer - ranked.length * gap - 6}" fill="#ff5532" fill-opacity="0.08" />`;
    svg += `<text class="ring-core" x="${c}" y="${c - 4}" text-anchor="middle">${rows.filter((r) => r.tier === "strong").length}</text>`;
    svg += `<text class="ring-core-label" x="${c}" y="${c + 26}" text-anchor="middle">closed loops</text></svg>`;
    host.insertAdjacentHTML("beforeend", svg);
  };
  const img = host.querySelector("img");
  if (!img || (img.complete && img.naturalWidth === 0) || host.classList.contains("is-missing")) draw();
  else img.addEventListener("error", draw, { once: true });
}

// ---------- Insights: curated (meta.insights) first, then computed from the data ----------
function renderInsights() {
  const exp = Object.fromEntries((state.exp?.experiments || []).map((e) => [e.name.split(" ")[0], e]));
  const un = rank(universe("unlisted"), DEFAULT_WEIGHTS, opts()).filter((r) => r.rank != null);
  const claimDep = exp.E3?.claimDependent || [];
  const topClaim = un.slice(0, 10).filter((r) => claimDep.includes(r.company.id)).length;
  const mix = exp.E11?.mix || {};
  const computed = [
    exp.E1?.signals?.valuation?.rho != null && { title: "Valuation is belief, not proof", body: `Valuation per person is the best money signal we have, and it still barely agrees with loop evidence (ρ = ${exp.E1.signals.valuation.rho.toFixed(2)} across ${exp.E1.signals.valuation.n} startups). ${exp.E1.signals.valuation.top} tops it with no public loop at all. The belief-vs-evidence chart shows where the two disagree.` },
    { title: "The top of the board rests on self-report", body: `${topClaim} of the ten highest-scoring startups lose more than 15 points if only independently checkable evidence counts. The loop is mostly claimed, not yet shown.` },
    (mix.superlinear || mix.linear || mix.sublinear) && { title: "Compounding teams are rare", body: `Of the companies with dated revenue and headcount, ${mix.superlinear || 0} are superlinear (revenue per person up 50%+ a year), ${mix.linear || 0} linear and ${mix.sublinear || 0} sublinear.` },
    exp.E9?.stockVsIndex?.rho != null && { title: "Stock prices cannot see the loop", body: `Among public companies, loop evidence and one-year stock return correlate at ρ = ${exp.E9.stockVsIndex.rho.toFixed(2)}. Revenue per person from filings is the cleaner public signal.` },
  ].filter(Boolean);
  const curated = state.db.insights || [];
  $("[data-insights]").innerHTML = [...curated, ...computed].slice(0, 4).map((i) => `
    <li title="${esc(i.body)}">${i.link ? `<a href="${esc(href(i.link))}">${esc(i.title)}</a>` : esc(i.title)}</li>`).join("");
}

// ---------- Filters ----------
function filterOptions() {
  const u = universe(state.tab);
  const ranked = rank(u, state.weights, opts());
  const count = (fn) => { const m = new Map(); for (const c of u) { const k = fn(c); if (k) m.set(k, (m.get(k) || 0) + 1); } return [...m.entries()].sort((a, b) => b[1] - a[1]); };
  const sel = (key, entries, allLabel) => {
    const el = $(`[data-f="${key}"]`);
    el.innerHTML = `<option value="">${allLabel}</option>` + entries.map(([v, label, n]) => `<option value="${esc(v)}">${esc(label)}${n != null ? ` (${n})` : ""}</option>`).join("");
    if (!entries.some(([v]) => v === state.f[key])) state.f[key] = "";
    el.value = state.f[key];
  };
  const tierCounts = {}; ranked.forEach((r) => (tierCounts[r.tier] = (tierCounts[r.tier] || 0) + 1));
  sel("tier", Object.keys(TIERS).filter((t) => tierCounts[t]).map((t) => [t, TIERS[t].label, tierCounts[t]]), "All tiers");
  const trajCounts = {}; u.forEach((c) => { const t = state.traj[c.id].cls; trajCounts[t] = (trajCounts[t] || 0) + 1; });
  sel("traj", Object.keys(TRAJECTORIES).filter((t) => trajCounts[t]).map((t) => [t, TRAJECTORIES[t].label, trajCounts[t]]), "Any trajectory");
  sel("category", count((c) => c.category).map(([k, n]) => [k, k, n]), "All categories");
  sel("domain", count((c) => c.domain).map(([k, n]) => [k, k, n]), "All domains");
  sel("region", count((c) => c.region).map(([k, n]) => [k, k, n]), "All regions");
  sel("rev", REV_BUCKETS.map(([k, label, fn]) => [k, label, u.filter((c) => fn(revenueOf(c))).length]).filter((x) => x[2]), "Any revenue");
  sel("size", SIZE_BUCKETS.map(([k, label, fn]) => [k, label, u.filter((c) => fn(c.metrics?.headcount?.value)).length]).filter((x) => x[2]), "Any size");
}

function passes(r) {
  const c = r.company, f = state.f;
  if (f.q && !`${c.name} ${c.category} ${c.domain || ""} ${c.founders || ""} ${c.ticker || ""}`.toLowerCase().includes(f.q.toLowerCase())) return false;
  if (f.tier && r.tier !== f.tier) return false;
  if (f.traj && state.traj[c.id].cls !== f.traj) return false;
  if (f.category && c.category !== f.category) return false;
  if (f.domain && c.domain !== f.domain) return false;
  if (f.region && c.region !== f.region) return false;
  if (f.rev && !REV_BUCKETS.find((b) => b[0] === f.rev)[2](revenueOf(c))) return false;
  if (f.size && !SIZE_BUCKETS.find((b) => b[0] === f.size)[2](c.metrics?.headcount?.value)) return false;
  return true;
}

// ---------- Table ----------
function flags(id) {
  const e = Object.fromEntries((state.exp?.experiments || []).map((x) => [x.name.split(" ")[0], x]));
  const out = [];
  if ((e.E3?.claimDependent || []).includes(id)) out.push(`<span class="flag" title="Loses more than 15 points if only independently checkable evidence counts">Rests on claims</span>`);
  const fr = e.E8?.fragility?.[id];
  if (fr?.drop >= 5) out.push(`<span class="flag" title="Removing its single best item costs ${fr.drop.toFixed(1)} points">Hangs on one item</span>`);
  return out.join("");
}
const trajChip = (id) => {
  const t = state.traj[id];
  if (t.cls === "unknown") return "";
  return `<span class="tchip" data-traj="${t.cls}" title="Revenue per person ${pct(t.perHeadGrowth)} a year over ${Math.round(t.span)} months">${TRAJECTORIES[t.cls].label} ${pct(t.perHeadGrowth)}/yr</span>`;
};
const perLabel = () => (state.per === "revenue" ? "Revenue per person" : state.tab === "listed" ? "Market value per person" : "Valuation per person");
function facts(c) {
  const m = c.metrics || {}, hc = m.headcount?.value, v = perPerson(c, state.per);
  const base = state.per === "revenue" ? revenueOf(c) : c.listed ? m.market_cap_usd?.value ?? m.valuation_usd?.value : m.valuation_usd?.value;
  const what = state.per === "revenue" ? (c.listed ? "revenue" : "run-rate") : c.listed ? "market value" : "valuation";
  const second = [base ? `${money(base)} ${what}` : "", hc ? people(hc) : ""].filter(Boolean).join(" · ");
  const stock = c.listed && m.stock_1y_pct?.value != null ? `<br>stock ${pct(m.stock_1y_pct.value / 100)} in a year` : "";
  if (!v) return `<span class="per-none" title="${esc(base ? `${money(base)} ${what}, headcount not public` : `${what} not public`)}">—</span>${stock}`;
  return `<b class="per-val" title="${esc(second)}">${money(v)}</b>${stock}`;
}
function rowHTML(r, n) {
  const c = r.company, s = state.stab[c.id];
  const wsum = Object.values(state.weights).reduce((a, b) => a + b, 0) || 1;
  const stack = Object.keys(PILLARS).map((k) => `<i style="width:${((state.weights[k] * r[k]) / wsum) * 100}%;background:${PILLAR_COLORS[k]}"></i>`).join("");
  const band = s && n > 1 ? `<span class="band" title="Rank holds between ${s.p10} and ${s.p90} in 80% of 1,500 re-weightings"><i style="left:${((s.p10 - 1) / (n - 1)) * 100}%;width:${Math.max(2, ((s.p90 - s.p10) / (n - 1)) * 100)}%"></i><em style="left:calc(${((r.rank - 1) / (n - 1)) * 100}% - 1px)"></em></span>` : "";
  const open = state.open.has(c.id);
  return `<li class="row${open ? " is-open" : ""}" id="${esc(c.id)}" data-id="${esc(c.id)}" data-tier="${r.tier}">
    <button class="row-main" type="button" aria-expanded="${open}">
      <span class="rank"><b class="num">${r.rank}</b>${band}</span>
      <span class="loop-cell">${loopSVG(c, { size: 64 })}</span>
      <span class="who"><strong>${esc(c.name)}${c.ticker ? ` <small>${esc(c.ticker)}</small>` : ""}</strong>
        <span class="chips"><span class="chip" data-tier="${r.tier}">${TIERS[r.tier].label}</span>${trajChip(c.id)}</span></span>
      <span class="index"><b class="num">${r.index.toFixed(1)}</b><span class="stack">${stack}</span></span>
      <span class="facts num">${facts(c)}</span>
      <span class="caret" aria-hidden="true"></span>
    </button>
    ${open ? detailHTML(r) : ""}
  </li>`;
}
function detailHTML(r) {
  const c = r.company, note = c.rsi_note || {};
  const bars = Object.entries(PILLARS).map(([k, label]) => `<div><dt>${esc(label)}</dt><dd><i style="width:${r[k] * 100}%;background:${PILLAR_COLORS[k]}"></i></dd><span class="num">${r[k].toFixed(2)}</span></div>`).join("");
  const order = { A: 0, B: 1, C: 2, D: 3 };
  const ev = [...(c.evidence || [])].filter((e) => e.signal !== "critique").sort((a, b) => order[a.grade] - order[b.grade]).slice(0, 4);
  const crit = (c.evidence || []).filter((e) => e.signal === "critique").slice(0, 1);
  const item = (e) => `<li class="${e.signal === "critique" ? "crit" : ""}"><span class="grade" data-g="${e.grade}">${e.grade}</span><span>${esc(e.text)}<small><a class="src" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.source || "Source")}</a>, ${fmtDate(e.date)}</small></span></li>`;
  return `<div class="detail">
    <div>
      <p class="detail-meta">${esc(c.category)}${c.domain ? ` · ${esc(c.domain)}` : ""} ${flags(c.id)}</p>
      ${note.verdict ? `<p class="verdict-note">${esc(note.verdict)}</p>` : `<p class="verdict-note">${esc(c.one_liner)}</p>`}
      <dl class="pillar-bars">${bars}</dl>
      <a class="profile-link" href="${profile(c.id)}">Open the full profile of ${esc(c.name)}</a>
    </div>
    <div><h4>Strongest evidence</h4><ul class="evidence">${[...ev, ...crit].map(item).join("") || "<li>No graded evidence yet.</li>"}</ul></div>
  </div>`;
}

// ---------- 2x2 quadrants ----------
// Charts draw at their container's real pixel size, so text never shrinks or stretches.
const fitObserver = new ResizeObserver((entries) => {
  for (const e of entries) {
    const host = e.target, w = Math.round(e.contentRect.width);
    if (host._draw && Math.abs(w - (host._w || 0)) > 8) host._draw();
  }
});
function fitWidth(host) {
  const cs = getComputedStyle(host);
  return Math.max(280, Math.round(host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
}
function quadrant(host, rows, cfg) {
  host._draw = () => quadrant(host, rows, cfg);
  if (!host._observed) { fitObserver.observe(host); host._observed = true; }
  const W = fitWidth(host);
  host._w = Math.round(host.getBoundingClientRect().width);
  const narrow = W < 520;
  const H = Math.round(Math.min(Math.max(W * (narrow ? 0.9 : 0.58), 320), 640, Math.max(360, innerHeight * 0.78)));
  const m = { l: narrow ? 50 : 62, r: narrow ? 12 : 22, t: 40, b: 52 };
  const pts = rows.map((r) => ({ r, x: cfg.x(r), y: cfg.y(r) })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y) && (!cfg.xLog || p.x > 0));
  const missing = rows.length - pts.length;
  if (pts.length < 2) {
    host.innerHTML = `<figcaption><h3>${esc(cfg.title)}</h3><p>${esc(cfg.empty)}</p></figcaption>`;
    return;
  }
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  let x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = cfg.yMin ?? Math.min(...ys), y1 = cfg.yMax ?? Math.max(...ys);
  y0 = Math.max(y0, Math.min(...ys) - 0.05 * Math.abs(Math.min(...ys) || 1)) , y1 = Math.min(y1, Math.max(...ys) * 1.1 + 1e-9);
  if (cfg.yMin != null && Math.min(...ys) > cfg.yMin) y0 = Math.min(cfg.ySplit, Math.min(...ys));
  if (cfg.xLog) { x0 = Math.pow(10, Math.floor(Math.log10(x0))); x1 = Math.pow(10, Math.ceil(Math.log10(x1))); }
  else { const pad = (x1 - x0) * 0.08 || 1; x0 = Math.max(0, Math.min(x0, cfg.xSplit) - pad); x1 = Math.max(x1, cfg.xSplit) + pad; }
  const ypad = (y1 - y0) * 0.1 || 0.1; y0 = Math.min(y0, cfg.ySplit) - ypad; y1 = Math.max(y1, cfg.ySplit) + ypad;
  if (cfg.yMin != null) y0 = Math.max(y0, cfg.yMin); if (cfg.yMax != null) y1 = Math.min(y1, cfg.yMax);
  const X = (v) => m.l + (cfg.xLog ? Math.log10(v / x0) / Math.log10(x1 / x0) : (v - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (v) => H - m.b - ((Math.min(Math.max(v, y0), y1) - y0) / (y1 - y0)) * (H - m.t - m.b);
  const xs0 = X(cfg.xSplit), ys0 = Y(cfg.ySplit);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(cfg.title || cfg.xLabel)}">`;
  const ql = cfg.quads;
  s += `<rect class="qhot" x="${xs0}" y="${m.t}" width="${Math.max(0, W - m.r - xs0)}" height="${Math.max(0, ys0 - m.t)}" />`;
  s += `<text class="qlabel" x="${m.l + 8}" y="${m.t - 14}">${esc(ql.tl)}</text><text class="qlabel hot" x="${W - m.r - 8}" y="${m.t - 14}" text-anchor="end">${esc(ql.tr)}</text>`;
  s += `<text class="qlabel" x="${m.l + 8}" y="${ys0 + 18}">${esc(ql.bl)}</text><text class="qlabel" x="${W - m.r - 8}" y="${ys0 + 18}" text-anchor="end">${esc(ql.br)}</text>`;
  s += `<line class="split" x1="${xs0}" x2="${xs0}" y1="${m.t}" y2="${H - m.b}" /><line class="split" x1="${m.l}" x2="${W - m.r}" y1="${ys0}" y2="${ys0}" />`;
  s += `<line class="axisline" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}" />`;
  const xt = cfg.xLog ? (() => { const t = []; for (let v = x0; v <= x1 * 1.001; v *= 10) t.push(v); return t; })() : [x0, (x0 + x1) / 2, x1];
  xt.forEach((v) => { s += `<text class="axis" x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle">${cfg.xFmt(v)}</text>`; });
  [y0, cfg.ySplit, y1].forEach((v) => { s += `<text class="axis" x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end">${cfg.yFmt(v)}</text>`; });
  s += `<text class="axis-title" x="${(m.l + W - m.r) / 2}" y="${H - 10}" text-anchor="middle">${esc(cfg.xLabel)}</text>`;
  s += `<text class="axis-title" transform="translate(16 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">${esc(cfg.yLabel)}</text>`;
  const labelled = new Set([
    ...[...pts].sort((a, b) => b.r.index - a.r.index).slice(0, Math.round((cfg.labelByX ? 6 : 7) * (W > 900 ? 1.5 : narrow ? 0.6 : 1))),
    ...[...pts].sort((a, b) => b.x - a.x).slice(0, narrow ? Math.min(2, cfg.labelByX || 0) : cfg.labelByX || 0),
  ].map((p) => p.r.company.id));
  [...pts].sort((a, b) => a.r.index - b.r.index).forEach((p) => {
    const c = p.r.company, cx = X(p.x), cy = Y(p.y), clipped = p.y > y1 || p.y < y0;
    const tipText = `${c.name}: ${cfg.tip(p)}${clipped ? " (off scale)" : ""}`;
    s += `<a href="${profile(c.id)}" class="pt" data-tip="${esc(tipText)}" aria-label="${esc(tipText)}"><circle cx="${cx}" cy="${cy}" r="12" fill="transparent" /><circle cx="${cx}" cy="${cy}" r="${p.r.tier === "strong" ? 8 : 6}" fill="${TIER_COLORS[p.r.tier]}" stroke="#1b1815" stroke-width="2" /></a>`;
    if (labelled.has(c.id)) { const flip = cx > W - m.r - Math.min(200, W * 0.3); s += `<text class="plabel" x="${flip ? cx - 10 : cx + 10}" y="${cy + 4}" text-anchor="${flip ? "end" : "start"}">${esc(c.name)}</text>`; }
  });
  s += "</svg>";
  const tiersPresent = [...new Set(pts.map((p) => (p.r.tier === "strong" ? "partial" : p.r.tier)))];
  const legend = tiersPresent.map((t) => `<span><i style="background:${TIER_COLORS[t]}"></i>${t === "partial" ? "Strong or partial" : TIERS[t].label}</span>`).join("");
  host.innerHTML = `${cfg.title || cfg.caption ? `<figcaption>${cfg.title ? `<h3>${esc(cfg.title)}</h3>` : ""}${cfg.caption ? `<p>${esc(cfg.caption)}</p>` : ""}</figcaption>` : ""}${s}
    <div class="legend">${legend}${missing ? `<span class="muted">${missing} without data not shown</span>` : ""}</div>`;
}

function renderQuadrants(rows) {
  const median = (a) => { const s = a.filter((v) => Number.isFinite(v) && v > 0).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 1; };
  quadrant($('[data-quad="leverage"]'), rows, {
    title: "Is the loop showing up in the business?",
    caption: "",
    x: (r) => r.index, y: (r) => state.traj[r.company.id].perHeadGrowth,
    xSplit: 12, ySplit: 0.5, yMin: -0.6, yMax: 3,
    xFmt: (v) => v.toFixed(0), yFmt: (v) => pct(v), xLabel: "RSI Index", yLabel: "Revenue per person, growth a year",
    tip: (p) => `index ${p.x.toFixed(1)}, revenue per person ${pct(p.y)} a year`,
    quads: { tl: "Lean, not looping", tr: "Compounding", bl: "Linear", br: "Lab loop, linear business" },
    empty: "Needs dated revenue and headcount. Few companies in this view disclose both yet.",
  });
}

function renderBelief(rows) {
  const listed = state.tab === "listed";
  const vals = rows.map((r) => perPerson(r.company, "valuation")).filter((v) => v > 0).sort((a, b) => a - b);
  quadrant($('[data-quad="belief"]'), rows, {
    title: "", caption: "",
    x: (r) => perPerson(r.company, "valuation"), y: (r) => r.index, xLog: true,
    xSplit: vals.length ? vals[Math.floor(vals.length / 2)] : 1, ySplit: 12, yMin: 0,
    xFmt: money, yFmt: (v) => v.toFixed(0), xLabel: listed ? "Market value per person (log)" : "Valuation per person (log)", yLabel: "RSI Index",
    tip: (p) => `${money(p.x)} ${listed ? "market value" : "valuation"} per person, index ${p.y.toFixed(1)}${p.r.tier === "watch" ? " (watchlist)" : ""}`,
    quads: { tl: "Underrated", tr: "Funded and proven", bl: "Early", br: "Narrative ahead of evidence" },
    labelByX: 3,
    empty: "Needs valuation and headcount.",
  });
}

// ---------- Loop coverage heatmap ----------
function renderCoverage(rows) {
  const cols = [...Object.keys(STAGES).map((k) => [`stage.${k}`, k]), ["stage.hardware", "hardware"], ...Object.keys(GENERATION_TESTS).map((k) => [`gen.${k}`, { compute: "less compute", time: "less time", capability: "more capable", repeat: "repeats" }[k]])];
  const head = cols.map(([, l], i) => `<th scope="col"${i === 6 ? ' class="gen-start"' : ""}><span>${esc(l)}</span></th>`).join("");
  const body = rows.map((r) => `<tr><th scope="row"><a href="${profile(r.company.id)}"><span class="num">${r.rank}</span> ${esc(r.company.name)}</a></th>${cols.map(([sig], i) => {
    const g = bestGrade(r.company, sig);
    return `<td${i === 6 ? ' class="gen-start"' : ""}>${g ? `<span class="cell" data-g="${g}" style="--a:${GRADES[g].weight}" data-tip="${esc(`${r.company.name}: ${sig.replace(".", " ")}, grade ${g} (${GRADES[g].label.toLowerCase()})`)}">${g}</span>` : ""}</td>`;
  }).join("")}</tr>`).join("");
  $("[data-coverage]").innerHTML = `<table class="coverage">
    <colgroup><col class="c-name" />${cols.map(() => "<col />").join("")}</colgroup>
    <thead><tr class="grp"><th></th><th colspan="6" scope="colgroup">Research stages</th><th colspan="4" scope="colgroup" class="gen-start">Generation tests</th></tr>
    <tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

// ---------- Watchlist and removed ----------
function renderWatch(rows) {
  $("[data-watch]").hidden = !rows.length;
  $("[data-watch-count]").textContent = rows.length;
  $("[data-watch-list]").innerHTML = rows.map((r) => {
    const c = r.company, m = c.metrics || {};
    const fig = [revenueOf(c) ? `${money(revenueOf(c))} revenue` : m.funding_usd?.value ? `${money(m.funding_usd.value)} raised` : "", m.headcount?.value ? people(m.headcount.value) : ""].filter(Boolean).join(" · ");
    return `<li><a href="${profile(c.id)}" title="${esc(fig || c.one_liner || "")}">${esc(c.name)}</a></li>`;
  }).join("");
}
function renderRemoved() {
  const removed = state.db.companies.filter((c) => c.status === "removed");
  $("[data-removed]").hidden = !removed.length;
  $("[data-removed-list]").innerHTML = removed.map((c) => `<li><strong>${esc(c.name)}</strong>: ${esc(c.removed_reason)}${c.removed_date ? ` (${fmtDate(c.removed_date)})` : ""}</li>`).join("");
}

// ---------- Board orchestration ----------
function renderBoard({ animate = false } = {}) {
  const list = $("[data-rows]");
  const before = new Map();
  if (animate && !reduceMotion) $$(".row", list).forEach((el) => before.set(el.dataset.id, el.getBoundingClientRect().top));
  const all = rank(universe(state.tab), state.weights, opts());
  const ranked = all.filter((r) => r.rank != null);
  let shownRanked = ranked.filter(passes);
  const shownWatch = all.filter((r) => r.rank == null).filter(passes);
  if (state.sort === "per") {
    const v = (r) => perPerson(r.company, state.per) ?? -1;
    shownRanked = [...shownRanked].sort((a, b) => v(b) - v(a));
  }
  $("[data-result-line]").textContent = `${shownRanked.length} of ${ranked.length} ranked ${state.tab === "listed" ? "public" : "private"} companies shown${shownWatch.length ? `, plus ${shownWatch.length} on the watchlist` : ""}.${state.sort === "per" ? ` Sorted by ${perLabel().toLowerCase()}; the numbers stay the RSI rank.` : ""}`;
  $("[data-per-label]").textContent = perLabel();
  $$("[data-sort]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sort === state.sort));
  $$("[data-per]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.per === state.per));
  renderBelief([...ranked.filter(passes), ...shownWatch]);
  $("[data-empty]").hidden = shownRanked.length + shownWatch.length > 0;
  $("[data-clear]").hidden = !Object.values(state.f).some(Boolean);
  const TOP = 15;
  const visible = state.showAll ? shownRanked : shownRanked.slice(0, TOP);
  const more = $("[data-show-all]");
  more.hidden = shownRanked.length <= TOP;
  more.textContent = state.showAll ? `Show top ${TOP}` : `Show all ${shownRanked.length}`;
  more.setAttribute("aria-expanded", state.showAll);
  {
    list.innerHTML = visible.map((r) => rowHTML(r, ranked.length)).join("");
    if (before.size) $$(".row", list).forEach((el) => {
      const prev = before.get(el.dataset.id); if (prev == null) return;
      const dy = prev - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
  }
  renderQuadrants(shownRanked);
  renderCoverage(visible);
  renderWatch(shownWatch);
  renderDomains(all.filter(passes));
  renderTrajectories(all.filter(passes));
  writeURL();
}

function setTab(tab) {
  state.tab = tab;
  $$("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === tab));
  state.stab = stability(universe(tab), { runs: 1500, opts: opts() });
  filterOptions();
  renderBoard();
}

// ---------- Domain chart ----------
function renderDomains(rows) {
  const host = $('[data-chart="domains"]');
  const order = ["strong", "partial", "speculative", "adjacent", "watch"];
  const by = new Map();
  rows.forEach((r) => { const d = r.company.domain || "Unclassified"; if (!by.has(d)) by.set(d, {}); by.get(d)[r.tier] = (by.get(d)[r.tier] || 0) + 1; });
  const ds = [...by.entries()].map(([d, t]) => [d, t, order.reduce((s, k) => s + (t[k] || 0), 0)]).sort((a, b) => b[2] - a[2]).slice(0, 14);
  if (!ds.length) { host.innerHTML = ""; return; }
  const max = Math.max(...ds.map((d) => d[2]));
  const W = 560, rowH = 26, m = { l: 150, r: 40, t: 8 }, H = m.t + ds.length * rowH + 8;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Companies per domain by tier">`;
  ds.forEach(([d, t, total], i) => {
    const y = m.t + i * rowH;
    s += `<text class="axis" x="${m.l - 10}" y="${y + 15}" text-anchor="end">${esc(d)}</text>`;
    let x = m.l;
    order.forEach((k) => {
      const n = t[k] || 0; if (!n) return;
      const w = (n / max) * (W - m.l - m.r);
      s += `<rect x="${x}" y="${y + 4}" width="${Math.max(1, w - 2)}" height="14" rx="2" fill="${TIER_COLORS[k]}" data-tip="${esc(`${d}: ${n} ${TIERS[k].label.toLowerCase()}`)}" />`;
      x += w;
    });
    s += `<text class="axis" x="${x + 6}" y="${y + 15}">${total}</text>`;
  });
  s += "</svg>";
  const legend = ["partial", "speculative", "adjacent", "watch"].map((k) => `<span><i style="background:${TIER_COLORS[k]}"></i>${k === "partial" ? "Strong or partial" : TIERS[k].label}</span>`).join("");
  host.innerHTML = `<figcaption><h3>By domain</h3></figcaption>${s}<div class="legend">${legend}</div>`;
}

// ---------- Trajectory chart (dumbbell, log scale) ----------
function renderTrajectories(rows) {
  const host = $('[data-chart="trajectory"]');
  const items = rows.map((r) => ({ r, t: state.traj[r.company.id] })).filter((x) => x.t.to && x.t.from)
    .sort((a, b) => b.t.perHeadGrowth - a.t.perHeadGrowth).slice(0, 18);
  if (!items.length) {
    host.innerHTML = `<figcaption><h3>Revenue per person, then and now</h3><p>No data in view.</p></figcaption>`;
    return;
  }
  const vals = items.flatMap((x) => [x.t.from.output / x.t.from.heads, x.t.to.output / x.t.to.heads]);
  const lo = Math.pow(10, Math.floor(Math.log10(Math.min(...vals)))), hi = Math.pow(10, Math.ceil(Math.log10(Math.max(...vals))));
  const W = 560, rowH = 24, m = { l: 150, r: 64, t: 22 }, H = m.t + items.length * rowH + 26;
  const X = (v) => m.l + (Math.log10(v / lo) / Math.log10(hi / lo)) * (W - m.l - m.r);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue per person, earlier and latest">`;
  for (let v = lo; v <= hi * 1.001; v *= 10) s += `<line class="grid" x1="${X(v)}" x2="${X(v)}" y1="${m.t - 6}" y2="${H - 22}" /><text class="axis" x="${X(v)}" y="${H - 6}" text-anchor="middle">${money(v)}</text>`;
  items.forEach(({ r, t }, i) => {
    const y = m.t + i * rowH + 8, a = t.from.output / t.from.heads, b = t.to.output / t.to.heads, col = TRAJ_COLORS[t.cls];
    const tip = `${r.company.name}: ${money(a)} to ${money(b)} per person (${fmtDate(t.from.date)} to ${fmtDate(t.to.date)}), ${pct(t.perHeadGrowth)} a year`;
    s += `<a href="${profile(r.company.id)}"><text class="axis" x="${m.l - 10}" y="${y + 4}" text-anchor="end">${esc(r.company.name)}</text></a>`;
    s += `<g data-tip="${esc(tip)}"><line x1="${X(a)}" x2="${X(b)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2" /><circle cx="${X(a)}" cy="${y}" r="4" fill="#1b1815" stroke="${col}" stroke-width="2" /><circle cx="${X(b)}" cy="${y}" r="5" fill="${col}" /></g>`;
    s += `<text class="axis" x="${Math.max(X(a), X(b)) + 8}" y="${y + 4}">${pct(t.perHeadGrowth)}</text>`;
  });
  s += "</svg>";
  const legend = ["superlinear", "linear", "sublinear"].map((k) => `<span><i style="background:${TRAJ_COLORS[k]}"></i>${TRAJECTORIES[k].label}</span>`).join("");
  host.innerHTML = `<figcaption><h3>Revenue per person, then and now</h3></figcaption>${s}<div class="legend">${legend}</div>`;
}

// ---------- Forecast ----------
// ---------- Weights ----------
function renderWeights() {
  const total = Object.values(state.weights).reduce((a, b) => a + b, 0) || 1;
  $("[data-weights-grid]").innerHTML = Object.entries(PILLARS).map(([k, label]) => `
    <label><span>${esc(label)} <b class="num">${Math.round((state.weights[k] / total) * 100)}%</b></span>
    <input type="range" min="0" max="50" step="1" value="${Math.round(state.weights[k] * 100)}" data-w="${k}" /></label>`).join("");
}

function wire() {
  $("[data-rows]").addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const btn = e.target.closest(".row-main"); if (!btn) return;
    const id = btn.closest(".row").dataset.id;
    state.open.has(id) ? state.open.delete(id) : state.open.add(id);
    renderBoard();
  });
  $("[data-tabs]").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); });
  $("[data-tabs]").addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const next = state.tab === "listed" ? "unlisted" : "listed"; setTab(next); $(`[data-tab="${next}"]`).focus();
  });
  $$("[data-sort]").forEach((b) => b.addEventListener("click", () => { state.sort = b.dataset.sort; renderBoard({ animate: true }); }));
  $("[data-per-toggle]").addEventListener("click", (e) => { const b = e.target.closest("[data-per]"); if (!b) return; state.per = b.dataset.per; renderBoard({ animate: state.sort === "per" }); });
  $("[data-filters]").addEventListener("input", (e) => {
    const k = e.target.dataset.f; if (!k) return;
    state.f[k] = e.target.value; renderBoard({ animate: true });
  });
  $("[data-clear]").addEventListener("click", () => { for (const k of Object.keys(state.f)) state.f[k] = ""; filterOptions(); $('[data-f="q"]').value = ""; renderBoard(); });
  const more = $("[data-more-toggle]");
  more.addEventListener("click", () => { const open = more.getAttribute("aria-expanded") !== "true"; more.setAttribute("aria-expanded", open); $("[data-more]").hidden = !open; });
  if (["category", "traj", "region", "rev"].some((k) => state.f[k])) { more.setAttribute("aria-expanded", "true"); $("[data-more]").hidden = false; }
  $("[data-show-all]").addEventListener("click", () => {
    const wasAll = state.showAll;
    state.showAll = !state.showAll;
    renderBoard();
    if (wasAll) $("#board").scrollIntoView({ block: "start" });
  });
  const toggle = $("[data-weights-toggle]");
  toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", open); $("[data-weights]").hidden = !open; });
  $("[data-weights-grid]").addEventListener("input", (e) => {
    const k = e.target.dataset.w; if (!k) return;
    state.weights[k] = +e.target.value / 100;
    const total = Object.values(state.weights).reduce((a, b) => a + b, 0) || 1;
    $$("[data-weights-grid] label").forEach((l, i) => { l.querySelector("b").textContent = `${Math.round((state.weights[Object.keys(PILLARS)[i]] / total) * 100)}%`; });
    renderBoard({ animate: true });
  });
  $("[data-weights-reset]").addEventListener("click", () => { state.weights = { ...DEFAULT_WEIGHTS }; renderWeights(); renderBoard({ animate: true }); });
  wireTips(document.body);
}

async function main() {
  $("[data-nav]").outerHTML = NAV("results");
  try { Object.assign(state, await loadData()); }
  catch (err) { $("[data-verdict]").textContent = `The data did not load (${err.message}). Serve the folder over http, not file://.`; return; }
  const errors = validate(state.db.companies);
  if (errors.length) console.warn("RSI data errors:\n" + errors.join("\n"));
  for (const c of state.db.companies) state.traj[c.id] = trajectory(c);
  readURL();
  $('[data-count="unlisted"]').textContent = universe("unlisted").length;
  $('[data-count="listed"]').textContent = universe("listed").length;
  renderHero(); renderInsights(); renderWeights(); renderRemoved();
  $('[data-f="q"]').value = state.f.q;
  wire();
  setTab(state.tab);
  openFromHash();
  addEventListener("hashchange", openFromHash);
}
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || !state.db.companies.some((c) => c.id === id)) return;
  if (!document.getElementById(id)) { state.showAll = true; renderBoard(); }
  if (document.getElementById(id)) { state.open.add(id); renderBoard(); document.getElementById(id).scrollIntoView({ block: "start" }); }
}
main();
