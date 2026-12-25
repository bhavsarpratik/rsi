# Lean AI efficiency rankings and public RSI trackers (research as of 2026-12-20)

Scope: how leanaileaderboard.com works, its current top 20, ARR/headcount for prominent AI-native builders, product-level dogfooding claims, SaaS normalization benchmarks, and other public RSI-relevant trackers (sibuilders.io, Epoch, AI Futures Project, FRI, AI 2027 Tracker).

Legend: **[SR]** = self-reported by the company or founder (no independent audit). **[3P-est]** = third-party estimate or aggregator. **[Derived]** = my own division of two cited figures.

## Q1. How does leanaileaderboard.com work?

### Takeaway
The Lean AI Native Companies Leaderboard is a one-person, founder-run project by Henry Shi. Its data lives in a public Google Sheet. It has three inclusion rules (>$5M ARR run rate, <50 employees, <5 years old) plus an exceptions clause, and it sorts by revenue per employee. There is no scoring model or audit. Most rows come from founder posts on X/LinkedIn or "private verification with founder", and many snapshots are 12 to 22 months stale.

### Cited Findings
- Operator: Henry Shi (co-founder of Super.com). Launched March 2025 to track progress toward the "1-person billion dollar company" (Sam Altman quote). — [leanaileaderboard.com](https://leanaileaderboard.com/); [GitHub README](https://github.com/henrythe9th/official-lean-ai-native-leaderboard); [Launch post, Substack](https://henrythe9th.substack.com/p/launching-the-official-lean-ai-leaderboard)
- Inclusion criteria, quoted from the README: "Over $5MM ARR (run rate)", "Under 50 employees", "Under 5 years old". Exceptions are made for "prominent startups with more than $1MM ARR per employee". The site says the 50-employee cap will be lowered over time as AI improves. — [GitHub README](https://github.com/henrythe9th/official-lean-ai-native-leaderboard); [leanaileaderboard.com](https://leanaileaderboard.com/)
- In practice the exceptions clause is used heavily. Live rows include Telegram (founded 2013, 30 staff), SurgeAI (110 staff), Super.com (220 staff, Shi's own company), Medvi (founded 2024) and Photoroom (2019). — [Published Google Sheet behind the site](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pubhtml)
- "AI native" is defined loosely as AI at the core rather than a feature, using AI to automate core business processes with minimal human intervention. No test for it is described. — [leanaileaderboard.com](https://leanaileaderboard.com/)
- Columns: Company, Description, Location, Annual Revenue, # of Employees, Revenue/Employee, Profitable?, Months to reach ARR, Total Funding, Valuation, Valuation/Employee, Founded, Snapshot Time, Source. Headline aggregates on the site: Total Revenue, Avg Revenue/Employee, Avg Valuation/Employee, Avg Team Size. — [Google Sheet (CSV export)](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pub?output=csv); [leanaileaderboard.com](https://leanaileaderboard.com/)
- Ranking: rows are sorted by Revenue/Employee (ARR ÷ headcount). There is no composite score or weighting. — [Google Sheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pubhtml)
- Data storage: the page embeds a published Google Sheet (pubhtml iframe). The GitHub repo holds only index.html, leaderboard-status.js and progress-calculator.js (86 commits). — [site HTML, fetched 2026-12-20](https://leanaileaderboard.com/); [GitHub](https://github.com/henrythe9th/official-lean-ai-native-leaderboard)
- Submissions: anyone can submit, anonymously if they like, through a Google Form (forms.gle/ceEFvWH9nPiD2bMT8), by email, or by GitHub PR. Founders can submit updates. — [leanaileaderboard.com](https://leanaileaderboard.com/); [GitHub README](https://github.com/henrythe9th/official-lean-ai-native-leaderboard)
- Verification claim: "verified through public records, company announcements, and direct confirmation from founders", and "All data is cross-referenced for accuracy." No conflict-resolution rule is given, and no weighting for self-reported numbers. — [GitHub README](https://github.com/henrythe9th/official-lean-ai-native-leaderboard)
- Update cadence: the site says it is updated weekly as submissions are verified, and that figures are point-in-time snapshots. The README gives no cadence. Removal: companies "may be added or removed" as metrics change. There is no formal removal or appeal process. — [leanaileaderboard.com](https://leanaileaderboard.com/)
- Sourcing profile of the 75 rows, from my count on the CSV fetched 2026-12-20:
  - 31 of 75 cite an X or LinkedIn post.
  - 12 of 75 cite only "Private Verification with Founder".
  - Snapshot year: 7 rows are 2024, 40 are 2025, 28 are 2026.
  - Median Revenue/Employee is about $1.41M. — [Google Sheet CSV](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pub?output=csv) [Derived]
- Press coverage of the lean-team trend that the site cites: NYT (2025-02-20), WSJ ("How staying small became AI startups' biggest flex"), The Information (seed-strapping), Forbes (2025-11-17). — [leanaileaderboard.com](https://leanaileaderboard.com/)
- Secondary analyses report that leaderboard companies averaged about 23 people and that most started with 2 or 3 founders. One earlier snapshot had 31 companies with more than $2.3B combined revenue, over half without a Series A. — [Parul Substack](https://parul.substack.com/p/what-the-top-ai-startups-are-doing); [search summary](https://samuel6788.substack.com/p/ai-6e6)

### Inferences
- The leaderboard is a curated list, not an index. One person curates it, the exceptions clause is open-ended, and snapshots are never re-dated. For an RSI leaderboard we should borrow its simplicity (one public sheet, a submission form, a source column, a snapshot date) and fix its weaknesses:
  - add a "staleness" decay or a required re-verification window
  - add an explicit verification tier (SR / press-reported / filed)
  - publish removal rules
- ARR/employee mostly rewards consumer apps and data-labeling marketplaces, where contractors are excluded from headcount (Medvi, SurgeAI, micro1, Mercor, HireCade). It is not a clean signal that a company uses AI to build its product.

### Gaps
- No public changelog of additions and removals. GitHub commit dates were not visible.
- No statement on how employees are counted: FTE vs contractors, and whether offshore or contracted labelers are included.

## Q2. Current top 20 on leanaileaderboard.com (sheet fetched 2026-12-20)

### Takeaway
The top 20 is led by outliers: Medvi ($1.8B, 1 employee), Telegram, heyyyy, Polsia and Midjourney. Many of the famous AI-native builders (Cursor, ElevenLabs, Lovable, Bolt, Gamma) appear only with early-2025 snapshots, and those numbers are now far out of date.

### Cited Findings
All rows below come from the [published Google Sheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pubhtml). The "Source" column is the leaderboard's own cited source. Nearly all ARR figures are [SR], via founders or press relaying founder claims.

| # | Company | What | ARR | Emp | ARR/emp | Snapshot | Leaderboard's source |
|---|---|---|---|---|---|---|---|
| 1 | Medvi | AI-native telemedicine | $1.8B | 1 | $1.8B | Apr 2026 | [NYT 2026-04-02](https://www.nytimes.com/2026/04/02/technology/ai-billion-dollar-company-medvi.html) |
| 2 | Telegram | Messaging (founded 2013) | $1.0B | 30 | $33.3M | Dec 2024 | [Durov on X](https://x.com/durov/status/1871163311711993895) |
| 3 | heyyyy | AI interactive fiction | $80M | 3 | $26.7M | Dec 2026 | [Founder LinkedIn](https://www.linkedin.com/posts/kenshiarasaki_0-to-80m-run-rate-in-7-months-profitable-ugcPost-7534747488365412352-7FbE/) |
| 4 | Polsia | AI operator | $20M | 1 | $20M | Oct 2026 | [Founder X](https://x.com/Bencera/status/2112196701083902017) |
| 5 | Midjourney | Image generation | $500M | 40 | $12.5M | Feb 2025 | [LinkedIn thread](https://www.linkedin.com/feed/update/urn:li:activity:7296176430453854208/) |
| 6 | SurgeAI | AI training data | $1.0B | 110 | $9.1M | Jul 2025 | [The Information](https://www.theinformation.com/articles/little-known-startup-surged-past-scale-ai-without-investors) |
| 7 | Pocket | AI hardware note-taking | $100M | 12 | $8.3M | Aug 2026 | [Business Insider](https://www.businessinsider.com/pockets-ai-notetaker-launched-8-months-ago-revenue-is-soaring-2026-8) |
| 8 | Intelligence (Design Arena) | Model eval / human feedback | $60M | 10 | $6.0M | Aug 2026 | [Index Ventures LinkedIn](https://www.linkedin.com/posts/index-ventures_grace-li-and-kamryn-ohly-didnt-set-out-to-activity-7490130059781894144-ARsj) |
| 9 | Morph | AI coding models / infra | $6M | 1 | $6.0M | Aug 2026 | [Founder X](https://x.com/tejasybhakta/status/2090620183564231138) |
| 10 | Anysphere (Cursor) | AI code editor | $100M | 20 | $5.0M | Feb 2025 (stale) | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7296176430453854208/) |
| 11 | Proximal | Coding data & RL envs | $200M | 40 | $5.0M | Sep 2026 | [Founder X](https://x.com/calvinchen/status/2104996979118067810) |
| 12 | HireCade | AI training data | $22M | 5 | $4.4M | Apr 2026 | Private verification with founder |
| 13 | OpenArt | AI image/video | $70M | 20 | $3.5M | Jan 2026 | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7423050918448766977) |
| 14 | Base44 | AI code gen | $3.5M | 1 | $3.5M | May 2025 | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7336025796509077504/) |
| 15 | AfterQuery | Training data & RL envs | $100M | 30 | $3.3M | Apr 2026 | [Forbes 2026-04-09](https://www.forbes.com/sites/annatong/2026/04/09/this-23-year-olds-new-ai-data-company-has-already-hit-a-100-million-run-rate/) |
| 16 | Daytona | Sandboxes for AI agents | $100M | 30 | $3.3M | Nov 2026 | [Founder X](https://x.com/ivanburazin/status/2117664468603670928) |
| 17 | micro1 | AI training data | $250M | 80 | $3.1M | Mar 2026 | Private verification with founder |
| 18 | Cal AI | Calorie tracker | $12M | 4 | $3.0M | Nov 2024 | [Forbes 2024-11-02](https://www.forbes.com/sites/josipamajic/2024/11/02/meet-the-17-year-old-ceo-behind-a-12m-ai-powered-nutrition-app/) |
| 19 | RB2B | Visitor identification | $9M | 3 | $3.0M | May 2026 | [RB2B newsletter](https://newsletter.rb2b.com/p/rb2b-just-hit-9m-arr-here-s-why-it-s-insane) |
| 20 | Turbopuffer | Vector / full-text search | $100M | 34 | $2.9M | May 2026 | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7463238765277503488/) |

Other rows relevant to this project, from the same sheet:
- #21 Hercules (≥$20M, 7 staff, Dec 2026)
- #26 ElevenLabs ($100M, 50 staff, Feb 2025)
- #27 StackBlitz/Bolt.new ($40M, 20 staff, Mar 2025)
- #28 Gamma ($100M, 52 staff, Nov 2025, [NYT](https://www.nytimes.com/2025/11/10/business/dealbook/gamma-ai-fundraise.html))
- #29 Lovable ($75M, 40 staff, Apr 2025)
- #31 Genspark ($50M, 30 staff)
- #32 OpenCode ($40M, 24 staff, Jul 2026)
- #42 Phinity Labs, AI chip design agents (≥$10M, 9 staff, Oct 2026)
- #48 Wafer, inference optimization ($8M, 8 staff)

Full list: 75 rows.

### Inferences
- In the RSI-adjacent part of the sheet, the clusters are "AI training data / RL environments" (SurgeAI, Proximal, AfterQuery, micro1, HireCade, Halluminate, Intelligence) and "agent infrastructure" (Daytona, Morph, Turbopuffer, Wafer, Phinity). These companies sell the inputs to model self-improvement loops. They are not RSI companies, but they are useful demand-side signals: RL-environment revenue tracks how much the labs spend on automated training.
- Treat the leaderboard's Cursor, ElevenLabs, Lovable, Bolt and Midjourney rows as historical. See Q3 for current figures.

### Gaps
- Some top rows rest on a single founder social post (heyyyy, Polsia, Morph). I found no independent confirmation.

## Q3. ARR, headcount and ARR/employee for prominent AI-native builders (late 2026)

### Takeaway
Once companies pass roughly $300M ARR, their headcount rises into the hundreds and ARR/employee falls toward $1M to $3M. That is still 7 to 20x the median private SaaS company. Headcount is the weakest data point: most companies don't disclose it, and aggregators conflict by as much as 10x.

### Cited Findings
- **Anysphere / Cursor.** Acquired by SpaceX for $60B (all-stock). The purchase right was announced 2026-04-21, exercised 2026-06-16 and closed 2026-08-14. Cursor is no longer an independent private company. — [Wikipedia (citing SEC 8-K, CNBC, NYT, Bloomberg Law)](https://en.wikipedia.org/wiki/Cursor_(company)); [CNBC](https://www.cnbc.com/2026/04/21/spacex-says-it-can-buy-cursor-later-this-year-for-60-billion-or-pay-10-billion-for-our-work-together.html)
  - ARR: $100M (Jan 2025), $500M (Jun 2025), $3B run rate (May 2026) [SR/press]. — [Bloomberg 2026-05-21](https://www.bloomberg.com/news/articles/2026-05-21/cursor-hits-3-billion-annual-sales-rate-ahead-of-spacex-deal); [TechCrunch 2025-06-05](https://techcrunch.com/2025/06/05/cursors-anysphere-nabs-9-9b-valuation-soars-past-500m-arr/)
  - Headcount: ">300" in Dec 2025. — [Fortune 2025-12-08](https://fortune.com/2025/12/08/cursor-developed-an-internal-ai-help-desk-that-handles-80-of-its-employees-support-tickets-says-the-29-billion-startups-ceo/)
  - Aggregators range from about 50 to 700+ for 2026, unsourced. — [jobsbyculture](https://jobsbyculture.com/blog/cursor-employee-count-2026); [Refolk](https://www.refolk.ai/blog/cursor-anysphere-source-pool-3000-engineers)
  - ARR/employee: about $3B / about 300 to 600 = roughly $5M to $10M [Derived; headcount uncertain].
- **Cognition (Devin + Windsurf).**
  - Funding: $1B+ raise at a $26B post-money valuation on 2026-05-27. ARR was $492M in May 2026, up from $37M a year earlier [SR]. — [SiliconANGLE 2026-05-27](https://siliconangle.com/2026/05/27/vibe-coding-startup-cognition-doubles-valuation-new-1b-round/); [The Decoder](https://the-decoder.com/ai-coding-agent-devin-maker-cognition-more-than-doubles-its-valuation-to-26-billion-in-under-nine-months/); [eWeek](https://www.eweek.com/news/cognition-devin-ai-coding-agent-funding/)
  - About $900M ARR reported in Aug 2026, with heavy burn. — [Crypto Briefing](https://cryptobriefing.com/cognition-900m-arr-800m-cash-burn/) [press, lower-tier source]
  - Reported $2B+ raise at $48B in Sep 2026. — [Sacra](https://sacra.com/c/cognition); [Channel Insider](https://www.channelinsider.com/ai/news-cognition-devin-2b-funding-48b-valuation/)
  - Headcount: about 250 (Forbes, spring 2026, as relayed by a search summary). Directory estimate 290 to 400. — [Komo](https://komo.ai/directory/cognition) [3P-est]
  - ARR/employee: about $492M / about 250 ≈ $2M (May 2026) [Derived].
- **Lovable.**
  - $400M ARR with 146 full-time employees (Feb/Mar 2026, CRO Ryan Meadows to Business Insider), about $2.74M/employee [SR]. — [geoly.ai summarizing BI](https://www.geoly.ai/blog/lovable-400m-arr-146-employees); [Whalesbook](https://www.whalesbook.com/news/English/tech/Lovable-Hits-dollar400M-ARR-with-146-Staff-Eyes-Enterprise-Growth/69b1e5af17d794d3dcfb4c08)
  - Passed $500M run rate on 2026-06-09 [SR]. — [clinkbill tracker](https://clinkbill.com/arr-leaderboard/lovable); [devgraphiq](https://devgraphiq.com/lovable-stats/)
  - $13.3B valuation in Aug 2026. — [Wikipedia](https://en.wikipedia.org/wiki/Lovable_(company))
  - One blog claims headcount is near 450 (unsourced). — [newmarketpitch](https://newmarketpitch.com/blogs/news/ai-infrastructure-revenue-per-employee)
- **Replit.** $9B valuation (Mar 2026). Sacra estimates about $525M ARR (Apr 2026) [3P-est]. CEO is targeting $1B ARR by end of 2026 [SR target]. No reliable headcount found. — [aiautomationglobal](https://aiautomationglobal.com/blog/replit-9b-series-d-ai-native-development-2026); [clientcues](https://www.clientcues.com/competitors/compare/replit-vs-lovable-vs-bolt-2026-06/)
- **Midjourney.** Bootstrapped, no outside funding. Leaderboard row: $500M with 40 staff (Feb 2025) [SR via LinkedIn thread]. Other sources say $300M with 40, or $500M with 60. — [Lean sheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pubhtml); [Technology Magazine](https://technologymagazine.com/top10/top-10-ai-platforms-october-2026) [3P]
- **Perplexity.** About $1B ARR (Nov 2026), up from about $750M (Aug 2026), with about 900 employees, so roughly $1.1M/employee [3P-est]. Technology Magazine lists 1,300 employees. — [Lounge ARR tracker](https://ai.lounge.ai/arr/perplexity); [Technology Magazine](https://technologymagazine.com/top10/top-10-ai-platforms-october-2026)
- **ElevenLabs.** About $600M ARR (Sep 2026) at a $22B valuation. Headcount estimates conflict: 400 (Wikipedia, 2026), 580, about 800, 1,200. ARR/employee therefore ranges from $0.5M to $1.5M [3P-est]. — [aibusinessweekly](https://aibusinessweekly.net/p/elevenlabs-statistics); [Wikipedia](https://en.wikipedia.org/wiki/ElevenLabs)
- **Gamma.** $100M ARR with 52 employees, profitable, $2.1B valuation (Nov 2025) [SR]. — [NYT DealBook 2025-11-10](https://www.nytimes.com/2025/11/10/business/dealbook/gamma-ai-fundraise.html), via the Lean sheet
- **StackBlitz / Bolt.new.** $40M ARR with 20 staff (Mar 2025) [SR via Lenny Rachitsky]. No reliable 2026 update found. — [Lean sheet / LinkedIn](https://www.linkedin.com/posts/lennyrachitsky_boltnew-is-the-second-fastest-growing-product-activity-7305992512479862785-fmHh/)

### Inferences
- For our RSI page, ARR/employee is mainly useful as a sanity check on "AI does the work" claims. If a company says AI writes about 90% of its code but still has around 1,000 staff and $1M/employee, the claim has little economic bite.
- Use a headcount range (low/high) and propagate it, rather than a point estimate.

### Gaps
- No primary headcount found for Replit, Cognition (2026), Cursor (2026) or Bolt (2026).
- Perplexity and ElevenLabs headcounts conflict by 2 to 3x.

## Q4. Product-level self-improvement: dogfooding claims (% of code written by own agents)

### Takeaway
The strongest public product-level loop claims come from Cognition (89% of committed code written by Devin, May 2026) and Cursor (30 to 35% of merged PRs fully agent-authored, Feb to May 2026). At the frontier labs, Anthropic reports that Claude wrote over 90% of codebase contributions and led 26% of model R&D tasks. All of these are self-reported.

### Cited Findings
- **Cognition.** Devin writes 89% of the code committed by Cognition engineers, up from 13% in Dec 2025. Announced with the $26B raise on 2026-05-27 [SR]. — [The Decoder](https://the-decoder.com/ai-coding-agent-devin-maker-cognition-more-than-doubles-its-valuation-to-26-billion-in-under-nine-months/); [The Next Web](https://thenextweb.com/news/cognition-just-raised-1-billion-at-a-26-billion-valuation-and-90-of-its-own-code-is-written-by-its-ai); [Forkast](https://forkast.news/cognitions-devin-writes-89-of-its-own-companys-code-the-real-story-is-whats-left-for-humans/)
- **Cursor.**
  - CEO, Feb 2026: "thirty-five percent of the PRs we merge internally at Cursor are now created by agents operating autonomously in cloud VMs." May 2026: 30% of PRs are "entirely developed end-to-end by an agent with no human intervention" [SR; the two metrics differ]. — [FourWeekMBA / search summary](https://fourweekmba.com/ai-cognition-devin-1-billion-funding-self-written-code/); [Xpoze](https://xpoze.ai/ai-code-percentage)
  - An internal AI help desk handles 80% of employee support tickets [SR]. — [Fortune 2025-12-08](https://fortune.com/2025/12/08/cursor-developed-an-internal-ai-help-desk-that-handles-80-of-its-employees-support-tickets-says-the-29-billion-startups-ceo/)
  - Model co-evolution signal: Composer 2 (Mar 2026) was built on Moonshot's Kimi 2.5. Cursor says about 3/4 of the final model's compute was its own training. — [TechCrunch 2026-03-22](https://techcrunch.com/2026/03/22/cursor-admits-its-new-coding-model-was-built-on-top-of-moonshot-ais-kimi/)
- **Frontier labs (for calibration).**
  - Anthropic: Claude led 26% of model R&D tasks (AL4+) in Aug 2026, up from under 1% in Feb 2026, and wrote over 90% of Anthropic's codebase contributions (Sep 2026).
  - OpenAI: 5.7 agent-workdays per researcher per day (Oct 2026), up from about 0.5 (May 2026). Lines changed per contributor were about 6.7x the pre-2025 average.
  - All [SR], from system cards and internal data. — [FRI review, 2026-11-24](https://forecastingresearch.org/research/recursive-self-improvement)
- **Independent counter-evidence.** A JetBrains study (Aug 2026) looked at how much code developers actually let agents write. — [JetBrains Research](https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/)
  - METR's external survey found 1.4 to 2x productivity uplift, against company self-reports of about 3x (OpenAI) and 4 to 12x (Anthropic). — [FRI review](https://forecastingresearch.org/research/recursive-self-improvement)

### Inferences
- "% of code by own agent" is the most widely disclosed product-loop metric, but definitions vary: committed lines, merged PRs, or PRs with no human intervention. An RSI leaderboard should record the metric definition alongside the number. It should also discount figures announced next to a fundraise, as Cognition's was.
- Product-level loop (agent builds the agent product) is weaker than a model-level loop (AI improves model training). It should be scored as a separate, lower tier.

### Gaps
- No internal-automation figures found for Lovable, Replit, Bolt, Gamma, ElevenLabs, Perplexity or Midjourney.

## Q5. Efficiency benchmarks for normalization

### Takeaway
Use about $140K to $190K ARR/employee as the private SaaS median baseline, and about $655K as the median for AI-native companies above $100M ARR (ICONIQ). The lean leaderboard's median is about $1.4M. Early-stage AI-native companies (under $10M ARR) are not clearly more efficient than SaaS.

### Cited Findings
- SaaS Capital 2026 survey (more than 1,000 private SaaS companies): median $141,125 ARR/employee, up from $129,724. — [stealthagents summary](https://stealthagents.com/research/startup-arr-per-employee-benchmarks-2026); [getaleph](https://www.getaleph.com/answers/arr-per-employee-saas-2026)
- Aleph × Benchmarkit 2026 (342 companies, 96 reporting the metric): median $193K. — [getaleph](https://www.getaleph.com/answers/arr-per-employee-saas-2026)
- Public SaaS median: sources conflict at $230K, $283K and $395K. — [adlega](https://adlega.com/blog/revenue-per-employee/); [marketsplash](https://marketsplash.com/revenue-per-employee-statistics/)
- ICONIQ 2026, AI-native companies: median ARR/FTE of $655K above $100M ARR (top quartile $890K). Below $10M ARR the median is $75K. — [growthafterheadcount summarizing ICONIQ](https://www.growthafterheadcount.com/blog/revenue-per-employee-ai-native-vs-saas/)
- Caveat: AI-native per-head figures divide annualized run-rate by headcount on the announcement day, and none are filed. — [marketsplash](https://marketsplash.com/revenue-per-employee-statistics/)
- Lean leaderboard median ARR/employee is about $1.41M across 74 rows with revenue (computed from the [sheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1vMlwTJ8_Lty161T73uwnMzVxb48XzHxz9aPNla5OgCjd2yJ0HMfxEHGSv1OsyGOarWUYDcsJZfmk/pub?output=csv)) [Derived].

### Inferences
- Normalization proposal: an Efficiency multiple = ARR/emp ÷ $141K (SaaS Capital median), or a log-scaled version. With that formula, Lovable is about 19x, Cognition about 14x and Perplexity about 8x.
- Pre-revenue RSI labs can't be scored this way. Use funding/employee or compute/employee instead.

### Gaps
- No audited AI-native dataset exists. ICONIQ's primary report was not fetched directly; its figures here come via a secondary blog.

## Q6. Other public trackers relevant to RSI

### Takeaway
No public "RSI index" of startups exists. The closest things are:
- **sibuilders.io:** a sourced directory of superintelligence builders, with funding figures and last-verified dates, but no scoring.
- **FRI's review:** the best methodological template. It covers indicators, thresholds and forecasts, but only for frontier labs.
- **Epoch Capabilities Index:** the main lab-level acceleration metric.
- **AI 2027 Tracker:** an independent tracker that compares observed events with the AI Futures Project's AI 2027 scenario.

### Cited Findings
- **sibuilders.io.**
  - An "independent intelligence directory for the companies, people and technologies building Super Intelligence". It names no individual editor and says it is not affiliated with or funded by profiled companies. Corrections go to corrections@sibuilders.io. — [sibuilders.io](https://sibuilders.io/)
  - Method: each row has a "Last verified" date and linked sources. Funding is "as announced or reported in the linked source, on the date shown". A dash means no sourced entry. No inclusion criteria and no RSI scoring are published. — [sibuilders.io](https://sibuilders.io/)
  - Categories: Frontier lab, Research, Model developer, Infrastructure, Robotics, Open source.
  - It has a separate article, "Who Is Building Self-Improving AI? The RSI Startups, Mapped", naming Recursive, Mirendil, Ricursive, Inherent, Adaption and Deep Cogito. I did not fetch its content.
  - It lists 19 organizations. RSI-relevant rows: [sibuilders.io](https://sibuilders.io/)

    | Organization | Round | Valuation | Date | Notes |
    |---|---|---|---|---|
    | Recursive Superintelligence (Socher) | $650M | $4.65B | 2026-05-13 | |
    | Ricursive Intelligence (Goldie, Mirhoseini) | $300M | $4B | 2026-01-26 | |
    | Mirendil | $1B | not given | 2026-11-12 | |
    | Inherent | $50M | not given | 2026-05-29 | |
    | Reflection AI | $2B | $8B | 2025-10-09 | |
    | Ineffable Intelligence (David Silver) | $1.1B | $5.1B | 2026-04-27 | |
    | Lila Sciences | $350M | $1.3B+ | 2025-10-14 | "scientific superintelligence" |
    | AMI Labs (LeCun) | $1.03B | $3.5B pre-money | 2026-03-10 | |
    | Thinking Machines | $2B | $12B | 2025-07-15 | |
    | SSI | $2B | $32B | 2025-04-15 | |
- **Press landscape.** Other named RSI startups:
  - Disarray (Doris Xin): its ML agent won 28 Kaggle medals.
  - Weco: $8M seed.
  - Also named: INT21, rekursiv.ai, Core Recursive, Discovery Loop.
  - NEA lists "self-improving systems" as its own sub-track with 7 representative companies.
  - Sources: [TechCrunch 2026-05-28, "RSI is the new AGI"](https://techcrunch.com/2026/05/28/rsi-is-the-new-agi-and-its-just-as-hard-to-pin-down/); [Huxiu](https://www.huxiu.com/article/4885100.html?f=rss); [IEEE Spectrum](https://spectrum.ieee.org/recursive-self-improvement-2676580377)
- **Forecasting Research Institute, "How Close Is Recursive Self-Improvement?"** (v2, 2026-11-24, data cutoff 2026-11-20). — [FRI](https://forecastingresearch.org/research/recursive-self-improvement); [PDF](https://forecastingresearch.org/pdf/recursive-self-improvement-v1.pdf)
  - Method: definitions review, evidence review (company disclosures, benchmarks, interviews), existing forecasts, and 18 forecasting questions answered by an LLM ensemble.
  - Central metric is a "fast year": the ECI frontier rising 30+ points in 12 months. ECI rose about 6 points/year before reasoning models and about 14/year since Sep 2024. The largest 12-month gain so far is about 23.
  - Indicators: % of R&D tasks led by AI, % of code AI-written, self-reported uplift, METR time horizons (about 2.2h, doubling every about 3.8 months, Oct 2026), METR's AECI acceleration estimate (1.9x, CI 1.5 to 2.8x, about 80% attributed to AI), and public AI R&D benchmarks (PostTrainBench, WeirdML, TasteVal, InnovationEval, CRUX 2).
  - Conclusion: AI is a highly capable research assistant, but humans still supply most research judgment. Public measures show no clear acceleration, while internal company evidence suggests it.
- **Epoch Capabilities Index (ECI).** As of the 2026-12-11 Epoch date (tracker snapshot 2026-12-19), GPT-6.3 Astra leads at 174.70 (90% CI 171.04 to 178.85). Epoch moved to a Bayesian fit and a stricter inclusion rule on 2026-11-04. — [AI 2027 Tracker](https://ai2027-tracker.com/); [changelog](https://ai2027-tracker.com/changelog/)
  - Anthropic publishes its own version (AECI), used in an economic model of RSI. — [Anthropic working paper 2026-04](https://www.anthropic.com/research/working-papers/2026-04); [Jones, Stanford](https://web.stanford.edu/~chadj/rsi.pdf)
- **AI Futures Project** (Kokotajlo et al., authors of AI 2027). It maintains an AI R&D automation / takeoff model and forecasts a Superhuman AI Researcher likely in 2027, absent a slowdown. — [Wikipedia](https://en.wikipedia.org/wiki/AI_Futures_Project)
- **AI 2027 Tracker** (independent, "not affiliated with AI Futures Project", updated 2026-12-19). It scores each AI 2027 milestone on Outcome and Timing.
  - Algorithmic-progress speedup is unresolved and the window has passed. METR measured 1.9x for Anthropic (Oct 2025 to Oct 2026), and Anthropic reported 2.17x on 2026-12-10. The tracker notes these compare two periods and do not isolate AI's contribution.
  - METR time horizon for GPT-6 Astra (2026-11-20) is about 27.1h at 50% success. — [AI 2027 Tracker](https://ai2027-tracker.com/)
- **Wildeford dashboard** (cited by FRI). It extrapolates trends to medians of AL5 for 90% of tasks (Sep 2027), CoBench 85% (Apr 2027) and a 174h METR horizon (May 2027). — [FRI](https://forecastingresearch.org/research/recursive-self-improvement)
- **Stanford AI Index 2026**, R&D chapter. — [HAI PDF](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf) (not read in detail)

### Inferences
- What to borrow for a startup RSI leaderboard:
  - from sibuilders: sourced rows with a "last verified" date and a dash for missing data
  - from FRI: a tiered indicator taxonomy (share of R&D led by AI → code share → measured acceleration → public benchmark), with self-reports flagged and thresholds
  - from the AI 2027 Tracker: separate Outcome from Timing, and state uncertainty
- Startups almost never disclose FRI-style indicators. The feasible public proxies are product-loop claims (% code by own agent), lean-ness (ARR or funding per head) and model-release cadence. The lab-level metrics serve as the ceiling ("strong RSI" means lab-scale evidence, which no startup has shown publicly).

### Gaps
- I didn't fetch the sibuilders RSI-mapping article or NEA's self-improving-systems map. Both should be pulled for the company universe.
- Found no Epoch AI product explicitly called an "automated AI research" index.
