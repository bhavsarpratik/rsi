# RSI Leaderboard data schema (v2)

One JSON file per company in `rsi/data/companies/<id>.json`. `node rsi/tools/build.mjs` validates them, bundles them into `rsi/data/companies.json` for the page, and reruns the stress tests.

## Company file

```json
{
  "id": "kebab-case, unique",
  "name": "Display name",
  "url": "https://company.site",
  "listed": false,
  "ticker": "GOOGL (listed only)",
  "exchange": "NASDAQ (listed only)",
  "hq": "City, Country",
  "region": "US | Europe | China | Asia | Middle East | Other",
  "founded": "YYYY",
  "founders": "Short, with prior labs",
  "category": "RSI lab | Frontier lab | Research automation | Hardware loop | Continual learning | AI infrastructure | AI-native product | AI for science | Big tech | Semiconductors | Enterprise software | IT services | Consumer internet",
  "target": "ai | hardware | product | science",
  "domain": "AI research | Foundation models | Coding | Search & knowledge | Legal | Healthcare | Finance | Customer support | Sales & GTM | Creative & media | Voice | Productivity | Security | Robotics | Chips & hardware | Compute & infra | Data & evals | Science | Energy | Consumer | Enterprise IT",
  "lists": ["Curated lists that include it, e.g. 'Forbes AI 50 2026', 'Lean AI Leaderboard', 'Deedy Das: top AI startups 2026', 'CB Insights AI 100 2026'"],
  "rsi_note": {
    "verdict": "2–4 plain sentences: what loop this company runs, why it is or is not recursive self-improvement, and the single strongest piece of evidence.",
    "missing": "One sentence: what public evidence would move it up a tier.",
    "watch_for": "One sentence: the next concrete event to watch (a release, a filing, a benchmark)."
  },
  "one_liner": "≤140 chars, plain words: what their loop does and the strongest evidence",
  "status": "active | removed",
  "removed_reason": "only if removed",
  "removed_date": "YYYY-MM-DD",
  "added": "YYYY-MM-DD",
  "last_reviewed": "YYYY-MM-DD",
  "metrics": {
    "funding_usd":      { "value": 650000000, "date": "2026-05-14", "url": "...", "grade": "B", "note": "optional" },
    "valuation_usd":    { ... },
    "market_cap_usd":   { ... listed only },
    "stock_1y_pct":     { "value": 42.5, ... listed only, total return over the trailing 12 months },
    "headcount":        { ... latest },
    "arr_usd":          { ... private revenue run-rate, latest },
    "revenue_usd":      { ... listed: trailing-12-month or latest fiscal-year revenue },
    "pct_rd_by_ai":     { ... 0–100, share of AI R&D led by AI (not share of code) },
    "parallel_agents":  { ... },
    "improvement_loops":{ ... }
  },
  "series": {
    "headcount":   [ { "date": "2024-12", "value": 120, "url": "...", "grade": "C" }, ... ],
    "arr_usd":     [ ... private ],
    "revenue_usd": [ ... listed, annual or TTM ],
    "funding_usd": [ ... cumulative raised after each round ]
  },
  "evidence": [
    { "signal": "stage.implement", "grade": "C", "text": "≤160 chars, paraphrase", "source": "Publication", "url": "...", "date": "YYYY-MM-DD" }
  ]
}
```

`series` drives the trajectory class (superlinear / linear / sublinear) and the 12-month projection. Give at least two points at least 6 months apart for revenue (or ARR) and headcount wherever public. Annual figures from filings are ideal for listed companies (e.g., fiscal 2022 through 2025 plus latest TTM).

## Evidence signals

- `stage.ideate` AI proposes research ideas
- `stage.implement` AI writes experiment and infra code
- `stage.experiment` AI runs training runs and experiments
- `stage.evaluate` AI judges results and selects what ships
- `stage.ship` a model or agent produced largely by the AI loop was released
- `stage.hardware` AI-designed chips, kernels or compilers in production use
- `gen.compute` / `gen.time` / `gen.capability` a generation built with less compute / in less time / more capable than the company's own previous one (cross-industry comparisons max grade C, compute and time only)
- `gen.repeat` the same loop produced 2+ successive generations
- `claim` RSI claim that maps to no stage
- `critique` skeptical or contradicting evidence (always include)

For `target: product` companies, stages mean the company's own AI building its own product (e.g., `stage.implement` = agents write most merged code).

## Grades

- **A** independently verified: third-party measurement, peer review, regulator filing (10-K, S-1, 8-K, Form D, annual report)
- **B** inspectable artifact: open weights or code, paper with method, self-submitted public leaderboard result, externally scored contest, released product; priced round announced by company or lead investor (for funding)
- **C** specific company claim: numbers only the company states, reputable press citing company figures
- **D** vague or second-hand: mission statements, leaks, anonymous sources, aggregator-only figures

## Notes for readers

Every company gets an `rsi_note`. Write it for a smart reader who has never heard of the company. Be specific and fair: say plainly when a company is not RSI and why (e.g., "AI writes its product's code, but nothing feeds back into a model"). Each company also gets its own page built from this note, its evidence, metrics and series.

Never invent numbers or URLs. Omit what you cannot source.
