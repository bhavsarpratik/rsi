// Stress-tests the RSI Index against its own data. Run: node leaderboard/tools/experiments.mjs
// Writes leaderboard/data/experiments.json (read by the page) and prints a report.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_WEIGHTS, PILLARS, rank, stability, validate, pillars, trajectory, TIERS, perPerson } from "../score.js";

const here = dirname(fileURLToPath(import.meta.url));
const dataPath = join(here, "..", "data", "companies.json");
const db = JSON.parse(readFileSync(dataPath, "utf8"));
const allCompanies = db.companies;
const companies = allCompanies.filter((c) => !c.listed);
const listedCos = allCompanies.filter((c) => c.listed && c.status !== "removed");
const opts = { today: db.as_of };

const errors = validate(allCompanies);
if (errors.length) {
  console.error(`✗ ${errors.length} data errors:\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log(`✓ ${allCompanies.length} companies valid; ranking ${companies.length} private (${companies.filter((c) => c.status === "removed").length} removed)\n`);

const NAME = Object.fromEntries(allCompanies.map((c) => [c.id, c.name]));
const nm = (id) => NAME[id] || id;
const order = (rows) => rows.filter((r) => r.rank != null).map((r) => r.company.id);
function kendall(a, b) {
  const pos = Object.fromEntries(b.map((id, i) => [id, i]));
  const ids = a.filter((id) => id in pos);
  let c = 0, d = 0;
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) (pos[ids[i]] < pos[ids[j]] ? c++ : d++);
  return (c - d) / Math.max(1, c + d);
}
const movers = (base, alt, n = 3) => {
  const pos = Object.fromEntries(alt.map((id, i) => [id, i]));
  return base.map((id, i) => ({ id, delta: i - pos[id] })).sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta)).slice(0, n)
    .filter((m) => m.delta !== 0).map((m) => `${nm(m.id)} ${m.delta > 0 ? "↑" : "↓"}${Math.abs(m.delta)}`).join(", ");
};

const base = rank(companies, DEFAULT_WEIGHTS, opts).filter((r) => r.rank != null);
const watch = rank(companies, DEFAULT_WEIGHTS, opts).filter((r) => r.rank == null);
const baseOrder = order(base);
const report = { as_of: db.as_of, experiments: [] };
report.watch = watch.map((r) => r.company.id);
const VERDICTS = {
  E1: "Valuation per person replaced funding per person as the belief signal: it covers loss-making labs and agrees with evidence a little more. It counts as 60% of leverage, only as far as AI is shown doing the work, and is shown beside the score rather than ranked.",
  E2: "v0 let capital alone lift SSI and NeoCognition up to 10 places. v1 scales leverage by loop closure.",
  E3: "Companies that fall here carry a 'Rests on claims' flag on the board.",
  E4: "Decay stays on. Old demos barely move anyone, so it costs nothing and keeps the index current.",
  E5: "v0 showed r = 0.70, an artifact of treating unknown headcount as 1. Fixed.",
  E6: "Bands are drawn under every rank. Mid-table order depends on the weights; the top three do not.",
  E7: "v0 failed: a rumor-only science lab ranked as adjacent. v1 requires partial-loop evidence first.",
  E8: "Companies that fall here carry a 'Hangs on one item' flag on the board.",
  E9: "Stock prices are narrative; revenue per head from filings is the clean public signal. The Public companies tab ranks on both.",
  E10: "Trajectory is shown next to the index, never folded into it: revenue says a team is lean, not that its AI improves AI.",
  E11: "Every company with two dated revenue and headcount points gets a class; the rest say so.",
};
const log = (name, finding, extra = {}) => { report.experiments.push({ name, finding, verdict: VERDICTS[name.split(" ")[0]], ...extra }); console.log(`■ ${name}\n  ${finding}\n`); };

console.log("Baseline");
for (const r of base) console.log(`  ${String(r.rank).padStart(2)}. ${r.company.name.padEnd(30)} ${r.index.toFixed(1).padStart(5)}  ${r.tier}`);
console.log(`  Watchlist, unranked: ${watch.map((r) => r.company.name).join(", ")}`);
console.log();

// E1. Belief baseline: rank by valuation per head (what most public "RSI lists" implicitly do),
// and compare every money-per-person signal against loop evidence across all companies with data.
const allRows = rank(companies, DEFAULT_WEIGHTS, opts);
const rankCorr = (pairs) => {
  const rk = (xs) => { const s = xs.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]); const r = []; s.forEach(([, i], j) => (r[i] = j)); return r; };
  const a = rk(pairs.map((p) => p[0])), b = rk(pairs.map((p) => p[1])), n = a.length, m = (n - 1) / 2;
  let num = 0, da = 0, db = 0; for (let i = 0; i < n; i++) { num += (a[i] - m) * (b[i] - m); da += (a[i] - m) ** 2; db += (b[i] - m) ** 2; }
  return n > 2 ? num / Math.sqrt(da * db) : null;
};
const fundingPer = (c) => (c.metrics?.funding_usd?.value && c.metrics?.headcount?.value ? c.metrics.funding_usd.value / c.metrics.headcount.value : null);
const signals = {
  valuation: (c) => perPerson(c, "valuation"),
  funding: fundingPer,
  revenue: (c) => perPerson(c, "revenue"),
};
const signalStats = Object.fromEntries(Object.entries(signals).map(([k, f]) => {
  const rows = allRows.filter((r) => f(r.company));
  const top8 = [...rows].sort((a, b) => f(b.company) - f(a.company)).slice(0, 8);
  return [k, { n: rows.length, rho: rankCorr(rows.map((r) => [f(r.company), r.index])), watchInTop8: top8.filter((r) => r.tier === "watch").length, top: top8[0]?.company.name }];
}));
const sLine = Object.entries(signalStats).map(([k, v]) => `${k} per person ρ = ${v.rho?.toFixed(2)} (n=${v.n}, ${v.watchInTop8} of its top 8 have no evidence)`).join("; ");
log("E1 · Money per person vs loop evidence",
  `Rank correlation with the RSI Index across private companies with data: ${sLine}. Valuation per person is the strongest money signal and still puts ${signalStats.valuation.top} first.`,
  { rho: signalStats.valuation.rho, signals: signalStats });

// E2. Pillar ablations: which pillar actually moves the ranking?
const ablations = {};
for (const k of Object.keys(PILLARS)) {
  const w = { ...DEFAULT_WEIGHTS, [k]: 0 };
  const alt = order(rank(companies, w, opts));
  ablations[k] = { tau: kendall(baseOrder, alt), movers: movers(baseOrder, alt) };
}
log("E2 · Drop one pillar at a time",
  Object.entries(ablations).map(([k, v]) => `${PILLARS[k]} τ=${v.tau.toFixed(2)}${v.movers ? ` (${v.movers})` : ""}`).join("; "),
  { ablations });

// E3. Verified-only world: delete every C and D claim.
const verifiedOnly = companies.map((c) => ({ ...c, evidence: (c.evidence || []).filter((e) => e.grade === "A" || e.grade === "B") }));
const vo = rank(verifiedOnly, DEFAULT_WEIGHTS, opts);
const fell = base.filter((r) => { const v = vo.find((x) => x.company.id === r.company.id); return v && r.index - v.index > 15; });
log("E3 · Only independently checkable evidence",
  `Kendall τ = ${kendall(baseOrder, order(vo)).toFixed(2)}. Scores that lose >15 points without self-reported claims: ${fell.map((r) => r.company.name).join(", ") || "none"}.`,
  { tau: kendall(baseOrder, order(vo)), claimDependent: fell.map((r) => r.company.id) });

// E4. Evidence decay off: does stale evidence prop anyone up?
const nd = order(rank(companies, DEFAULT_WEIGHTS, { ...opts, decay: false }));
log("E4 · Turn off 12-month evidence decay", `Kendall τ = ${kendall(baseOrder, nd).toFixed(2)}. ${movers(baseOrder, nd) || "No rank changes."}`);

// E5. Frontier giants vs startups: does leverage just reward size?
const corr = (() => {
  const known = base.filter((r) => r.company.metrics?.headcount?.value);
  const xs = known.map((r) => Math.log10(r.company.metrics.headcount.value));
  const ys = known.map((r) => r.index);
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  let n = 0, dx = 0, dy = 0;
  xs.forEach((x, i) => { n += (x - mx) * (ys[i] - my); dx += (x - mx) ** 2; dy += (ys[i] - my) ** 2; });
  return n / Math.sqrt(dx * dy || 1);
})();
log("E5 · Does size predict score?", `Pearson r(log headcount, index) = ${corr.toFixed(2)} across ranked companies with a known headcount. Near zero means the index is not a size ranking.`, { r: corr });

// E6. Monte Carlo stability: random weights + random one-grade downgrades of non-verified claims.
const stab = stability(companies, { runs: 2000, opts });
const wide = Object.entries(stab).filter(([, s]) => s.p90 - s.p10 >= 4).map(([id, s]) => `${nm(id)} (${s.p10}–${s.p90})`);
log("E6 · 2,000 random weightings and claim downgrades",
  `Rank bands wider than 4 places: ${wide.join(", ") || "none"}. Everyone else holds position.`, { stability: stab });

// E7. Face-validity anchors: rules any sane RSI ranking must satisfy.
const checks = [];
for (const r of base) {
  const c = r.company;
  const grades = (c.evidence || []).map((e) => e.grade);
  if ((c.target === "science" || c.target === "product") && (r.tier === "strong" || r.tier === "partial")) checks.push(`${c.id}: non-AI loop ranked as RSI`);
  if (grades.length && grades.every((g) => g === "D") && !["speculative", "watch"].includes(r.tier)) checks.push(`${c.id}: rumor-only company above speculative`);
  if (r.tier === "strong" && !grades.some((g) => g === "A" || g === "B")) checks.push(`${c.id}: strong without any checkable evidence`);
}
log("E7 · Face-validity anchors", checks.length ? `FAILED: ${checks.join("; ")}` : "All anchors pass: rumor-only labs never rank above speculative, AI-for-science never counts as RSI, and no company reaches the strong tier without checkable evidence.", { failures: checks });

// E8. Fragility: delete each company's single strongest evidence item. Who falls hardest?
const frag = {};
for (const r of base) {
  const ev = (r.company.evidence || []).filter((e) => e.signal !== "critique");
  if (!ev.length) continue;
  const w = { A: 4, B: 3, C: 2, D: 1 };
  const top = ev.reduce((a, b) => (w[b.grade] > w[a.grade] ? b : a));
  const alt = companies.map((c) => (c.id === r.company.id ? { ...c, evidence: c.evidence.filter((e) => e !== top) } : c));
  const row = rank(alt, DEFAULT_WEIGHTS, opts).find((x) => x.company.id === r.company.id);
  frag[r.company.id] = { drop: r.index - row.index, newRank: row.rank, item: top.text };
}
const fragile = Object.entries(frag).filter(([, f]) => f.drop >= 5).sort((a, b) => b[1].drop - a[1].drop);
log("E8 · Remove each company's best piece of evidence",
  fragile.length ? `Scores hanging on a single item (5+ points): ${fragile.map(([id, f]) => `${nm(id)} −${f.drop.toFixed(1)}`).join(", ")}. One retraction would move them.` : "No score depends on a single evidence item.",
  { fragility: frag });

// Spearman rank correlation helper for the cross-universe experiments.
const spearman = (pairs) => {
  const p = pairs.filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
  if (p.length < 5) return { rho: null, n: p.length };
  const rk = (arr) => { const s = arr.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]); const r = []; s.forEach(([, i], k) => (r[i] = k)); return r; };
  const ra = rk(p.map((x) => x[0])), rb = rk(p.map((x) => x[1])), n = p.length;
  const d2 = ra.reduce((s, v, i) => s + (v - rb[i]) ** 2, 0);
  return { rho: 1 - (6 * d2) / (n * (n * n - 1)), n };
};
const fmtRho = ({ rho, n }) => (rho == null ? `n/a (n=${n})` : `ρ = ${rho.toFixed(2)} (n=${n})`);

// E9. Can public markets see RSI? Rank the listed companies with the same method.
const listedRank = rank(listedCos, DEFAULT_WEIGHTS, opts);
const lr = listedRank.map((r) => ({ r, t: trajectory(r.company), stock: r.company.metrics?.stock_1y_pct?.value }));
const e9a = spearman(lr.map((x) => [x.r.index, x.stock]));
const e9b = spearman(lr.map((x) => [x.r.index, x.t.perHeadGrowth]));
const e9c = spearman(lr.map((x) => [x.stock, x.t.perHeadGrowth]));
log("E9 · Can stock prices or revenue see RSI?",
  `Among public companies: index vs 1-year stock return ${fmtRho(e9a)}; index vs revenue-per-head growth ${fmtRho(e9b)}; stock return vs revenue-per-head growth ${fmtRho(e9c)}.`,
  { stockVsIndex: e9a, perHeadVsIndex: e9b, stockVsPerHead: e9c });

// E10. Do research loops show up in revenue per head? Compare trajectory by tier across every company with data.
const everyone = [...rank(companies, DEFAULT_WEIGHTS, opts), ...listedRank];
const byTier = {};
for (const r of everyone) {
  const t = trajectory(r.company);
  if (t.perHeadGrowth == null) continue;
  (byTier[r.tier] ||= []).push(t.perHeadGrowth);
}
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const tierLine = Object.entries(byTier).map(([t, a]) => `${TIERS[t].label} median ${(med(a) * 100).toFixed(0)}%/yr (n=${a.length})`).join("; ");
log("E10 · Do loops show up in revenue per head?", tierLine ? `Revenue-per-head growth by tier: ${tierLine}.` : "Not enough revenue and headcount series yet.", { byTier });

// E11. Trajectory mix.
const mix = {};
for (const c of allCompanies.filter((c) => c.status !== "removed")) { const t = trajectory(c).cls; mix[t] = (mix[t] || 0) + 1; }
log("E11 · How many companies are superlinear?", `Superlinear ${mix.superlinear || 0}, linear ${mix.linear || 0}, sublinear ${mix.sublinear || 0}, not enough data ${mix.unknown || 0}.`, { mix });

report.pillars = Object.fromEntries(base.map((r) => [r.company.id, pillars(r.company, opts)]));
writeFileSync(join(here, "..", "data", "experiments.json"), JSON.stringify(report, null, 2));
console.log("Wrote leaderboard/data/experiments.json");
