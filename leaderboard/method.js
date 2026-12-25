import { DEFAULT_WEIGHTS, GRADES, PILLARS, TIERS, TRAJECTORIES, STAGES, GENERATION_TESTS } from "./score.js";
import { $, esc, fmtDate, loadData, loopSVG, NAV } from "./lib.js";

const PILLAR_TEXT = {
  loop: "How many of the five research stages AI runs, weighted by how checkable each piece of evidence is.",
  compounding: "Ghodsi's four tests: each model with less compute, in less time, more capable, and repeating.",
  autonomy: "The best public number on R&D led by AI, agents running in parallel, or loops completed.",
  leverage: "Revenue per person in full, or valuation per person (belief) at up to 60%. Counts only as far as AI is shown doing the work.",
  verification: "Share of the evidence outsiders can check. Documented disputes subtract.",
};

const TIER_GATES = {
  strong: "Index 50+, loop closure 0.45+, compounding 0.35+, and at least one A or B loop signal.",
  partial: "Two or more stages with specific (C or better) evidence, and index 12+.",
  adjacent: "Meets the partial gate, but the loop improves a product or science rather than AI.",
  speculative: "Some evidence, below the partial gate.",
  watch: "No evidence yet that AI runs any stage. Not ranked.",
};

async function main() {
  $("[data-nav]").outerHTML = NAV("method");
  const { db, exp, lists } = await loadData();

  $("[data-pillars]").innerHTML = Object.entries(PILLARS).map(([k, label]) => `
    <div class="pillar"><b>${Math.round(DEFAULT_WEIGHTS[k] * 100)}%</b><h3>${esc(label)}</h3><p>${esc(PILLAR_TEXT[k])}</p></div>`).join("");
  $("[data-grades]").innerHTML = `<tbody>${Object.entries(GRADES).map(([g, v]) => `
    <tr><td><span class="grade" data-g="${g}">${g}</span></td><td><strong>${esc(v.label)}</strong>${esc(v.hint)}</td><td class="num">×${v.weight}</td></tr>`).join("")}</tbody>`;
  $("[data-tiers]").innerHTML = Object.entries(TIERS).map(([k, t]) => `
    <div><dt><span class="chip" data-tier="${k}">${esc(t.label)}</span></dt><dd>${esc(TIER_GATES[k])} ${esc(t.blurb)}</dd></div>`).join("");
  $("[data-trajectories]").innerHTML = Object.entries(TRAJECTORIES).map(([k, t]) => `
    <div><dt><span class="tchip" data-traj="${k}">${esc(t.label)}</span></dt><dd>${esc(t.blurb)}</dd></div>`).join("");

  // Legend glyph: a fictional full loop, so every arc shows.
  const demo = { name: "Example", evidence: [
    ...Object.keys(STAGES).map((k, i) => ({ signal: `stage.${k}`, grade: "ABCDB"[i] })),
    ...Object.keys(GENERATION_TESTS).map((k, i) => ({ signal: `gen.${k}`, grade: "BCDC"[i] })),
  ] };
  $("[data-legend-glyph]").innerHTML = loopSVG(demo, { size: 200, labels: true });
  $("[data-grade-key]").innerHTML = Object.entries(GRADES).map(([g, v]) => `<li><i style="opacity:${v.weight}"></i>${g}: ${esc(v.label)}</li>`).join("");

  $("[data-experiments]").innerHTML = (exp?.experiments || []).map((e) => `
    <li><h3>${esc(e.name)}</h3><p>${esc(e.finding)}</p>${e.verdict ? `<span class="verdict">${esc(e.verdict)}</span>` : ""}</li>`).join("")
    || "<li><p>Run <code>node rsi/tools/build.mjs</code> to generate the stress tests.</p></li>";

  const counts = {};
  for (const c of db.companies) for (const l of c.lists || []) counts[l] = (counts[l] || 0) + 1;
  $("[data-lists]").innerHTML = `<thead><tr><th scope="col">List</th><th scope="col">Curator</th><th scope="col">Date</th><th scope="col">On this index</th></tr></thead><tbody>${
    (lists?.lists || []).map((l) => `<tr><th scope="row"><a class="src" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)}</a>${l.complete === false ? "<small>Partial roster</small>" : ""}</th><td>${esc(l.curator)}</td><td>${fmtDate(l.date)}</td><td class="num">${counts[l.name] || counts[l.id] || 0} of ${(l.companies || []).length}</td></tr>`).join("")}</tbody>`;

  $("[data-changelog]").innerHTML = (db.changelog || []).map((c) => `<li><time datetime="${esc(c.date)}">${fmtDate(c.date)}</time><span>${esc(c.text)}</span></li>`).join("");
}
main();
