// RSI Leaderboard scoring engine (computes the RSI Index). Pure functions, no DOM: runs in the browser and in Node.
// One source of truth for the page (rsi/rsi.js) and the experiments (rsi/tools/experiments.mjs).

// Evidence grades. A claim is worth only as much as you can check it.
export const GRADES = {
  A: { weight: 1.0, label: "Independently verified", hint: "Third-party eval, replication, audited filing" },
  B: { weight: 0.75, label: "Inspectable artifact", hint: "Open weights, paper with code, public benchmark run" },
  C: { weight: 0.45, label: "Specific company claim", hint: "Numbers or named results, but only the company says so" },
  D: { weight: 0.15, label: "Vague claim or rumor", hint: "Mission statement, anonymous sources, hype" },
};

// The AI-improvement loop. A company closes the loop when AI does each stage.
export const STAGES = {
  ideate: "Picks research ideas and hypotheses",
  implement: "Writes the code for experiments and infra",
  experiment: "Runs training and experiments at scale",
  evaluate: "Judges results and selects what ships",
  ship: "Turns results into the next production model",
};
export const BONUS_STAGES = { hardware: "Designs chips, kernels or compilers that train the next model" };

// Ali Ghodsi's four tests for runaway RSI, generation over generation.
export const GENERATION_TESTS = {
  compute: "Each model needs less compute to train",
  time: "Each model takes less time to build",
  capability: "Each model is more capable than the last",
  repeat: "The cycle has repeated at least twice",
};

// What the loop improves. Only AI-improving-AI is RSI; the rest is adjacent.
export const TARGETS = {
  ai: { factor: 1.0, label: "AI improving AI" },
  hardware: { factor: 0.8, label: "AI improving AI hardware" },
  product: { factor: 0.45, label: "AI improving a product" },
  science: { factor: 0.4, label: "AI doing science" },
};

export const DEFAULT_WEIGHTS = {
  loop: 0.3,
  compounding: 0.25,
  autonomy: 0.15,
  leverage: 0.15,
  verification: 0.15,
};

export const PILLARS = {
  loop: "Loop closure",
  compounding: "Compounding",
  autonomy: "Autonomy at scale",
  leverage: "Human leverage",
  verification: "Verifiability",
};

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const logScale = (x, lo, hi) => (x > 0 ? clamp01(Math.log10(x / lo) / Math.log10(hi / lo)) : 0);
const gw = (g) => (g && GRADES[g] ? GRADES[g].weight : 0);

// Best grade recorded for a signal, e.g. "stage.train" or "gen.time".
export function bestGrade(company, signal) {
  let best = null;
  for (const e of company.evidence || []) {
    if (e.signal !== signal) continue;
    if (!best || gw(e.grade) > gw(best)) best = e.grade;
  }
  return best;
}

// Money per person. "valuation": private valuation, or market value for listed companies.
// "revenue": reported revenue, or annualized run-rate for private companies.
export function perPerson(company, kind = "valuation") {
  const m = company.metrics || {}, hc = m.headcount?.value;
  if (!(hc > 0)) return null;
  const v = kind === "revenue"
    ? m.revenue_usd?.value ?? m.arr_usd?.value
    : company.listed ? m.market_cap_usd?.value ?? m.valuation_usd?.value : m.valuation_usd?.value;
  return v > 0 ? v / hc : null;
}

export function pillars(company, opts = {}) {
  const decay = opts.decay ?? true;
  const today = opts.today ? new Date(opts.today) : new Date();
  const target = TARGETS[company.target] || TARGETS.ai;

  // Evidence older than 12 months fades: RSI is about the current rate, not a past demo.
  const fresh = (e) => {
    if (!decay || !e.date) return 1;
    const months = (today - new Date(e.date)) / (1000 * 60 * 60 * 24 * 30.4);
    return months <= 12 ? 1 : Math.max(0.5, 1 - (months - 12) / 24);
  };
  const best = (signal) => {
    let w = 0;
    for (const e of company.evidence || []) if (e.signal === signal) w = Math.max(w, gw(e.grade) * fresh(e));
    return w;
  };

  // 1. Loop closure: share of the five core stages AI performs, plus a hardware bonus.
  const stageKeys = Object.keys(STAGES);
  let loop = stageKeys.reduce((s, k) => s + best(`stage.${k}`), 0) / stageKeys.length;
  loop = clamp01(loop + 0.15 * best("stage.hardware"));
  loop *= target.factor;

  // 2. Compounding: Ghodsi's four tests.
  const genKeys = Object.keys(GENERATION_TESTS);
  const compounding = (genKeys.reduce((s, k) => s + best(`gen.${k}`), 0) / genKeys.length) * target.factor;

  // 3. Autonomy at scale: the strongest of three public autonomy numbers, discounted by grade.
  const m = company.metrics || {};
  const autoParts = [];
  if (m.pct_rd_by_ai?.value != null) autoParts.push(clamp01(m.pct_rd_by_ai.value / 60) * gw(m.pct_rd_by_ai.grade));
  if (m.parallel_agents?.value != null) autoParts.push(logScale(m.parallel_agents.value, 10, 10000) * gw(m.parallel_agents.grade));
  if (m.improvement_loops?.value != null) autoParts.push(logScale(m.improvement_loops.value, 10, 10000) * gw(m.improvement_loops.grade));
  const autonomy = autoParts.length ? Math.max(...autoParts) : 0;

  // 4. Human leverage: money per person, the Lean AI idea. Revenue counts in full, valuation (belief) at 60%.
  const hc = m.headcount?.value;
  let leverage = 0;
  const levParts = {};
  if (hc > 0) {
    // Belief: valuation (or market value) per person, worth at most 60% because it prices potential, not proof.
    // Falls back to capital raised per person when no valuation is public.
    const val = perPerson(company, "valuation");
    if (val) levParts.belief = logScale(val, 5e6, 5e8) * 0.6;
    else if (m.funding_usd?.value) levParts.belief = logScale(m.funding_usd.value / hc, 1e6, 1e8) * 0.6;
    const rev = perPerson(company, "revenue");
    if (rev) levParts.revenue = logScale(rev, 3e5, 1.5e7);
    leverage = Math.max(0, ...Object.values(levParts));
  }
  // A lean team only signals RSI if AI is demonstrably doing the work (v1, experiment E2):
  // leverage counts in proportion to loop closure, so capital alone cannot lift a score.
  const rawLeverage = leverage;
  leverage *= clamp01(loop / 0.3);

  // 5. Verifiability: how much of the evidence weight anyone outside the company can check.
  const ev = company.evidence || [];
  const scoring = ev.filter((e) => e.signal !== "critique");
  const total = scoring.reduce((s, e) => s + gw(e.grade), 0);
  const checkable = scoring.filter((e) => e.grade === "A" || e.grade === "B").reduce((s, e) => s + gw(e.grade), 0);
  // Documented disputes, retractions and missed launches cost verifiability.
  const critiquePenalty = ev.filter((e) => e.signal === "critique").reduce((s, e) => s + 0.2 * gw(e.grade), 0);
  const verification = clamp01((total ? (checkable / total) * clamp01(scoring.length / 6) : 0) - critiquePenalty);

  return { loop, compounding, autonomy, leverage, rawLeverage, verification, levParts };
}

export function score(company, weights = DEFAULT_WEIGHTS, opts = {}) {
  const p = pillars(company, opts);
  const wsum = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  let index = 0;
  for (const k of Object.keys(PILLARS)) index += (weights[k] || 0) * p[k];
  index = (100 * index) / wsum;
  return { ...p, index, tier: tier(company, p, index) };
}

// Tiers are gates, not just cutoffs: a high score built on claims alone cannot be "strong".
export const TIERS = {
  strong: { label: "Strong signal", blurb: "Closes most of the loop, compounds across generations, and some of it is checkable." },
  partial: { label: "Partial loop", blurb: "AI runs real parts of the research loop; humans still set goals and gate releases." },
  speculative: { label: "Speculative", blurb: "Capital and pedigree, thin public evidence of a working loop." },
  adjacent: { label: "Adjacent", blurb: "A working loop, but it improves science or a product rather than AI itself." },
  watch: { label: "Watchlist", blurb: "On the radar for capital, pedigree or stated intent, with no public evidence yet that AI runs any stage of its research. Not ranked." },
};

export function tier(company, p, index) {
  const ev = company.evidence || [];
  const loopEv = ev.filter((e) => e.signal.startsWith("stage.") || e.signal.startsWith("gen."));
  if (!loopEv.length) return "watch";
  const checkableCore = loopEv.some((e) => e.grade === "A" || e.grade === "B");
  const stagesAtC = new Set(ev.filter((e) => e.signal.startsWith("stage.") && gw(e.grade) >= GRADES.C.weight).map((e) => e.signal)).size;
  const partial = stagesAtC >= 2 && index >= 12;
  const target = company.target || "ai";
  if (target === "science" || target === "product") return partial ? "adjacent" : "speculative";
  if (index >= 50 && p.compounding >= 0.35 && p.loop >= 0.45 && checkableCore) return "strong";
  if (partial) return "partial";
  return "speculative";
}

export function rank(companies, weights = DEFAULT_WEIGHTS, opts = {}) {
  return companies
    .filter((c) => c.status !== "removed")
    .map((c) => ({ company: c, ...score(c, weights, opts) }))
    .sort((a, b) => (a.tier === "watch") - (b.tier === "watch") || b.index - a.index)
    .map((r, i) => ({ ...r, rank: r.tier === "watch" ? null : i + 1 }));
}

// Seeded PRNG so stability bands are reproducible between page loads and the CLI.
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Rank stability: re-rank under thousands of random weightings (Dirichlet around the defaults)
// and random one-grade downgrades of self-reported claims. Returns the 10th-90th percentile rank.
export function stability(companies, { runs = 1500, seed = 7, opts = {} } = {}) {
  const rand = mulberry32(seed);
  const gamma = (k) => { // Marsaglia-Tsang for k >= 1, boost for k < 1
    if (k < 1) return gamma(k + 1) * Math.pow(rand(), 1 / k);
    const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
    for (;;) {
      let x, v;
      do { const u1 = rand(), u2 = rand(); x = Math.sqrt(-2 * Math.log(u1 || 1e-12)) * Math.cos(2 * Math.PI * u2); v = 1 + c * x; } while (v <= 0);
      v = v * v * v; const u = rand();
      if (u < 1 - 0.0331 * x ** 4 || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
    }
  };
  const down = { A: "A", B: "C", C: "D", D: "D" };
  const active = companies.filter((c) => c.status !== "removed");
  const ranks = Object.fromEntries(active.map((c) => [c.id, []]));
  const tiers = Object.fromEntries(active.map((c) => [c.id, {}]));
  const conc = 8; // higher = closer to default weights
  for (let r = 0; r < runs; r++) {
    const w = {};
    for (const [k, v] of Object.entries(DEFAULT_WEIGHTS)) w[k] = gamma(v * conc * 5);
    // Each self-reported (C/D) or artifact (B) claim has a 30% chance of being worth one grade less.
    const perturbed = active.map((c) => ({
      ...c,
      evidence: (c.evidence || []).map((e) => (e.grade !== "A" && rand() < 0.3 ? { ...e, grade: down[e.grade] } : e)),
    }));
    for (const row of rank(perturbed, w, opts)) {
      if (row.rank == null) continue;
      ranks[row.company.id].push(row.rank);
      tiers[row.company.id][row.tier] = (tiers[row.company.id][row.tier] || 0) + 1;
    }
  }
  const pct = (arr, q) => { const s = [...arr].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
  const out = {};
  for (const id of Object.keys(ranks)) {
    if (!ranks[id].length) continue;
    out[id] = {
      p10: pct(ranks[id], 0.1), p50: pct(ranks[id], 0.5), p90: pct(ranks[id], 0.9),
      tierShare: Object.fromEntries(Object.entries(tiers[id]).map(([t, n]) => [t, n / runs])),
    };
  }
  return out;
}

// Schema check used by the CLI and the page, so a bad edit fails loudly instead of silently.
export function validate(companies) {
  const errors = [];
  const ids = new Set();
  const signals = new Set([
    ...Object.keys(STAGES).map((k) => `stage.${k}`),
    ...Object.keys(BONUS_STAGES).map((k) => `stage.${k}`),
    ...Object.keys(GENERATION_TESTS).map((k) => `gen.${k}`),
    "claim", "critique",
  ]);
  for (const c of companies) {
    const where = c.id || c.name || "(unnamed)";
    if (!c.id) errors.push(`${where}: missing id`);
    if (ids.has(c.id)) errors.push(`${where}: duplicate id`);
    ids.add(c.id);
    if (!c.name) errors.push(`${where}: missing name`);
    if (c.target && !TARGETS[c.target]) errors.push(`${where}: unknown target ${c.target}`);
    for (const e of c.evidence || []) {
      if (!signals.has(e.signal)) errors.push(`${where}: unknown signal ${e.signal}`);
      if (!GRADES[e.grade]) errors.push(`${where}: bad grade ${e.grade} on ${e.signal}`);
      if (!e.url) errors.push(`${where}: evidence ${e.signal} has no source url`);
      if (!e.date) errors.push(`${where}: evidence ${e.signal} has no date`);
    }
    for (const [k, v] of Object.entries(c.metrics || {})) {
      if (v && v.value != null && !v.url) errors.push(`${where}: metric ${k} has no source url`);
    }
    for (const [k, arr] of Object.entries(c.series || {})) {
      if (!Array.isArray(arr)) { errors.push(`${where}: series ${k} is not a list`); continue; }
      arr.forEach((p, i) => {
        if (p.value == null || !p.date) errors.push(`${where}: series ${k}[${i}] needs value and date`);
        if (!p.url) errors.push(`${where}: series ${k}[${i}] has no source url`);
      });
    }
    if (c.listed && !c.ticker) errors.push(`${where}: listed company has no ticker`);
  }
  return errors;
}

// ---------- Trajectory: is each person's output compounding? ----------
// Superlinear / linear / sublinear, from dated revenue (or ARR) and headcount series.
// Elad Gil's frame: exponential companies earn exponential prices; linear ones do not.
export const TRAJECTORIES = {
  superlinear: { label: "Superlinear", blurb: "Revenue per person grows 50%+ a year: output compounds faster than the team." },
  linear: { label: "Linear", blurb: "Revenue per person moves between −5% and +50% a year: the team grows roughly with output." },
  sublinear: { label: "Sublinear", blurb: "Revenue per person is falling: headcount grows faster than output." },
  unknown: { label: "Not enough data", blurb: "Fewer than two dated revenue and headcount points at least six months apart." },
};
export const TRAJ_THRESHOLDS = { super: 0.5, sub: -0.05 };

const months = (a, b) => (new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24 * 30.44);
const sortSeries = (s) => (s || []).filter((p) => p && p.value > 0 && p.date).slice().sort((a, b) => new Date(a.date) - new Date(b.date));

// Headcount at a date: log-linear interpolation, flat beyond the ends (max 12 months).
function valueAt(series, date) {
  if (!series.length) return null;
  const t = new Date(date);
  if (t <= new Date(series[0].date)) return Math.abs(months(date, series[0].date)) <= 12 ? series[0].value : null;
  const last = series[series.length - 1];
  if (t >= new Date(last.date)) return Math.abs(months(last.date, date)) <= 12 ? last.value : null;
  for (let i = 1; i < series.length; i++) {
    const a = series[i - 1], b = series[i];
    if (t <= new Date(b.date)) {
      const f = months(a.date, date) / Math.max(1e-9, months(a.date, b.date));
      return Math.exp(Math.log(a.value) + f * (Math.log(b.value) - Math.log(a.value)));
    }
  }
  return null;
}

export function trajectory(company) {
  const s = company.series || {};
  const output = sortSeries(s.revenue_usd?.length ? s.revenue_usd : s.arr_usd);
  const heads = sortSeries(s.headcount);
  const base = { cls: "unknown", revenueGrowth: null, perHeadGrowth: null, headGrowth: null, span: 0, outputKind: s.revenue_usd?.length ? "revenue" : "ARR" };
  if (output.length < 2) return base;
  const last = output[output.length - 1];
  // Use the earliest point that is 6–36 months before the latest, preferring the longest span.
  const first = output.find((p) => { const m = months(p.date, last.date); return m >= 6 && m <= 36; });
  if (!first) return base;
  const m = months(first.date, last.date);
  const revenueGrowth = Math.pow(last.value / first.value, 12 / m) - 1;
  const h0 = valueAt(heads, first.date), h1 = valueAt(heads, last.date);
  if (!h0 || !h1) return { ...base, revenueGrowth, span: m };
  const headGrowth = Math.pow(h1 / h0, 12 / m) - 1;
  const perHeadGrowth = Math.pow((last.value / h1) / (first.value / h0), 12 / m) - 1;
  const cls = perHeadGrowth >= TRAJ_THRESHOLDS.super ? "superlinear" : perHeadGrowth < TRAJ_THRESHOLDS.sub ? "sublinear" : "linear";
  return { cls, revenueGrowth, perHeadGrowth, headGrowth, span: m, outputKind: base.outputKind,
    from: { date: first.date, output: first.value, heads: h0 }, to: { date: last.date, output: last.value, heads: h1 } };
}

// Naive 12-month projection. Growth rates mean-revert, so we assume the trend halves,
// with a band from a quarter to three quarters of the trend. A projection, not a forecast.
export function projection(company) {
  const t = trajectory(company);
  if (t.cls === "unknown" || !t.to) return null;
  const perHead = t.to.output / t.to.heads;
  const g = t.perHeadGrowth, r = t.revenueGrowth;
  return {
    date: new Date(new Date(t.to.date).setMonth(new Date(t.to.date).getMonth() + 12)).toISOString().slice(0, 7),
    perHead: { now: perHead, mid: perHead * (1 + g * 0.5), lo: perHead * (1 + g * 0.25), hi: perHead * (1 + g * 0.75) },
    output: { now: t.to.output, mid: t.to.output * (1 + r * 0.5), lo: t.to.output * (1 + r * 0.25), hi: t.to.output * (1 + r * 0.75) },
  };
}

// Simple fits for the frontier forecast charts: exponential (log-linear) and logistic-on-share.
export function fitExponential(points) {
  const pts = points.filter((p) => p.value > 0).map((p) => [new Date(p.date).getTime(), Math.log(p.value)]);
  if (pts.length < 2) return null;
  const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0;
  for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; }
  const b = sxx ? sxy / sxx : 0, a = my - b * mx;
  const doublingMonths = b > 0 ? Math.log(2) / b / (1000 * 60 * 60 * 24 * 30.44) : null;
  return { at: (date) => Math.exp(a + b * new Date(date).getTime()), doublingMonths, n };
}
