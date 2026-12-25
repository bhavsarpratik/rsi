// Bundle leaderboard/data/companies/*.json + meta.json into leaderboard/data/companies.json, then rerun the stress tests.
// Run: node leaderboard/tools/build.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { validate } from "../score.js";

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, "..", "data");
const meta = JSON.parse(readFileSync(join(dataDir, "meta.json"), "utf8"));
const files = readdirSync(join(dataDir, "companies")).filter((f) => f.endsWith(".json")).sort();
const companies = [];
const parseErrors = [];
for (const f of files) {
  try {
    const c = JSON.parse(readFileSync(join(dataDir, "companies", f), "utf8"));
    if (c.id !== f.replace(/\.json$/, "")) parseErrors.push(`${f}: id "${c.id}" does not match file name`);
    companies.push(c);
  } catch (e) {
    parseErrors.push(`${f}: ${e.message}`);
  }
}
const errors = [...parseErrors, ...validate(companies)];
if (errors.length) {
  console.error(`✗ ${errors.length} errors:\n  ` + errors.join("\n  "));
  process.exit(1);
}
// Attach curated-list membership by name if lists.json exists.
try {
  const lists = JSON.parse(readFileSync(join(dataDir, "lists.json"), "utf8")).lists || [];
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const c of companies) {
    const names = new Set([norm(c.name), norm(c.id), ...(c.aliases || []).map(norm)]);
    const found = lists.filter((l) => (l.companies || []).some((n) => names.has(norm(n)))).map((l) => l.name);
    // Hand-entered list names that refer to a tracked list (same first word) give way to its canonical name.
    const head = (s) => norm(String(s).split(/[\s:]/)[0]);
    const known = new Set(lists.map((l) => head(l.name)));
    const extra = (c.lists || []).filter((l) => !known.has(head(l)));
    c.lists = [...new Set([...found, ...extra])];
  }
} catch { /* lists are optional */ }

writeFileSync(join(dataDir, "companies.json"), JSON.stringify({ ...meta, companies }, null, 1));
const listed = companies.filter((c) => c.listed).length;
console.log(`✓ Bundled ${companies.length} companies (${companies.length - listed} unlisted, ${listed} listed)\n`);
await import("./experiments.mjs");
