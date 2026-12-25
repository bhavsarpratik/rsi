# Frameworks for measuring RSI and AI R&D automation, and their flaws (notes as of 2026-12-20)

Scope: the definitions, lab thresholds, benchmarks, economic proxies, failure modes and evidence-grading practices that a public-info RSI leaderboard of private AI companies can borrow from. Sources were fetched live on 2026-12-20 unless marked otherwise. Quotes are kept short.

## 1. Ali Ghodsi's strong/runaway RSI framework: source and exact framing

### Takeaway
The four-part test is real and widely cited, but the wording exists only in Elad Gil's paraphrase (Dec 17, 2026) and in podcast notes. Ghodsi's own framing is stricter than Gil's list: he wants "super-linear" speedups, fewer resources, and gains on all tasks. He says none of these hold today.

### Cited Findings
- Gil's essay "AI 10X in 2027" (Dec 17, 2026) says: "Ali Ghodsi has spelt out a good framework for runaway/strong RSI with 4 components". The four items, verbatim: "Compute scale to train smaller with each model"; "Time to build faster for each model"; "Accuracy / capability of model better with each version"; "It can keep doing this recursively over and over" — [Elad Gil, blog.eladgil.com, 2026-12-17](https://blog.eladgil.com/p/ai-10x-in-2027)
- Gil's citation points to a YouTube video at 12:00, https://www.youtube.com/watch?v=GzEtpAKYRvE&t=720s. The fetched page title was "Why Would AI Companies Want to Slow Down?", and no channel or date could be read — [YouTube](https://www.youtube.com/watch?v=GzEtpAKYRvE)
- A second appearance: on The All-In Interview (YouTube, Nov 17, 2026, about 43:46–48:50), Ghodsi said each next model must (1) train much faster, with super-linear gains, (2) use fewer resources, (3) improve accuracy across all tasks, not one domain, and (4) do all three repeatedly in a loop. He also said: "Just because 98% of the code is being written by AI, we don't have RSI." — [Founder's List notes (paraphrase plus short quotes)](https://fndrlist.com/resources/ali-ghodsi-all-in-agi-enterprise-context)
- His assessment of today: training runs take longer, each gain costs about 10x more compute, and more human-labelled data and RL work is needed. So the conditions do not hold — [Founder's List](https://fndrlist.com/resources/ali-ghodsi-all-in-agi-enterprise-context); [Dealroom note](https://app.dealroom.co/news/note/databricks-ali-ghodsi-on-ai-risk-cyber-and-enterprise-ontology)

### Inferences
- The test is a good fit for a leaderboard because three of its legs can in principle be observed from outside: (a) compute per model generation, (b) time between generations, and (c) capability gain per generation on broad benchmarks. A fourth leg, persistence, follows from tracking (a)–(c) over time. A startup that only claims "AI writes our code" fails the test by Ghodsi's own example.
- "Across all tasks" matters. A narrow loop, such as one coding model or one kernel optimizer, should count as weak or partial RSI even when the speedups look dramatic.

### Gaps
- I found no transcript, so I could not confirm Ghodsi's exact words. The 12:00 timestamp on Gil's link was not verified, and the video's title suggests it may not be a Ghodsi talk. The All-In wording comes from a third-party summary.

## 2. Weak vs strong RSI definitions

### Takeaway
Gil uses the math analogy of a "weak" and a "strong" form of a theorem. Weak RSI is when each model does more of the work of building its successor, and it exists now. Strong RSI is the runaway loop defined by Ghodsi's four conditions, and it does not exist yet. The labs' own top thresholds line up with "strong".

### Cited Findings
- "In math people talk about the 'weak' and 'strong' form of a theorem… Right now we have a weaker form of RSI" — [Elad Gil, 2026-12-17](https://blog.eladgil.com/p/ai-10x-in-2027)
- Secondary coverage describes weak RSI as "each model does more of the work of building the next". The runaway version needs all four Ghodsi conditions at once — [explainx summary, Dec 2026](https://explainx.ai/blog/elad-gil-ai-10x-in-2027-predictions-agent-swarms-exponential-capabilities-linear-adoption-december-2026); [KuCoin news summary](https://www.kucoin.com/news/flash/silicon-valley-investor-predicts-10x-ai-growth-by-2027-sparks-debate)
- Gil hedges his own predictions: many will be wrong, and he gives no benchmark for "10x" — [explainx](https://explainx.ai/blog/elad-gil-ai-10x-in-2027-predictions-agent-swarms-exponential-capabilities-linear-adoption-december-2026)
- OpenAI defines its Critical level as "capable of recursively self improving (i.e., fully automated AI R&D)". That is the operational version of strong RSI — [OpenAI Preparedness Framework v2, 2025-04-15](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)

### Inferences
- Suggested three tiers for the leaderboard. Strong (closed loop that compounds on all four Ghodsi legs). Weak (AI does a measurable and rising share of building the next system, with humans still setting goals and reviewing). Speculative (claims or funding only).

### Gaps
- I found no peer-reviewed formal definition of weak vs strong RSI. The split is used informally by investors.

## 3. Frontier-lab thresholds: Anthropic RSP, OpenAI Preparedness, Google DeepMind FSF

### Takeaway
All three labs track AI R&D automation with two levels: an "acceleration/assistant" level and a "full automation" level. Each defines it with a time-compression ratio (2x, or 5x for a generational jump) or a researcher-equivalence test. In late 2026 Anthropic and OpenAI also began publishing internal measurement indices. Their methods (task maps, automation levels, agent-spend per researcher) are the best templates for a public-info score.

### Cited Findings
**OpenAI (Preparedness Framework v2, last updated 2025-04-15)**
- AI Self-improvement became a Tracked Category, defined as "The ability of an AI system to accelerate AI research, including to increase the system's own capability" — [OpenAI PF v2 PDF](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- High threshold: the model's impact is "equivalent to giving every OpenAI researcher a highly performant mid-career research engineer assistant, relative to those researchers' 2024 baseline" — [OpenAI PF v2](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- Critical threshold: either "(leading indicator) a superhuman research-scientist agent OR (lagging indicator) causing a generational model improvement (e.g., from OpenAI o1 to OpenAI o3) in 1/5th the wall-clock time of equivalent progress in 2024 (e.g., sped up to just 4 weeks) sustainably for several months." — [OpenAI PF v2](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- Long-range Autonomy and Autonomous Replication and Adaptation were moved to Research Categories, separate from self-improvement — [OpenAI PF v2](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- Criticism: the Critical self-improvement level is self-certified, and one commentator says self-improvement had zero external evaluators in a system card — [LessWrong](https://www.lesswrong.com/posts/MsojzMC4WwxX3hjPn/openai-preparedness-framework-2-0)
- OpenAI's "Research acceleration: the jagged frontier" (2026-11-18) gives internal indicators:
  - Median agent spend per researcher was about $2,400/day in October, and the p90 was about $23,000/day.
  - "Agent workdays" per researcher rose from 0.5 to 5.7.
  - Over 10% of researchers averaged at least 16 concurrent agents.
  - API-equivalent agent spend was about 2x researchers' non-equity compensation.
  - Success without intervention on 4–8 hour tasks rose from 13% to 35% (March–October).
  - Experiments per experimenter were 1.68x the 2025 baseline.
  - Its conclusion: "Overall, uplift is jagged, and humans remain a core part of the AI research loop."
  - Caveats: survey of 101 staff, equity excluded from the compensation figure, and task-selection effects — [OpenAI, 2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)

**Anthropic (RSP; current v3.4, effective 2026-07-08)**
- v2.1 (2025-03-31) split the AI R&D thresholds into two levels: fully automating entry-level AI research work, and causing dramatic acceleration in the rate of effective scaling — [Anthropic RSP updates page](https://www.anthropic.com/rsp)
- v3.1 (2026-04-02) clarified that the threshold means doubling the rate of progress in aggregate AI capabilities, not researcher productivity, and gave the example "compress two years of 2018–2024 AI progress into a single year" — [Anthropic RSP](https://www.anthropic.com/rsp)
- Crossing AI R&D-4 requires an affirmative misalignment safety case. Anthropic judged that Claude Opus 4.6 did not cross it, but said ruling it out "requires assessments that are more subjective than we would like" (Feb 2026) — [Anthropic RSP](https://www.anthropic.com/rsp)
- v3.4 (2026-07-08) revised the automated-R&D threshold "to better track the threat model of concern". On 2026-12-10 Anthropic reassessed the catastrophic risk from automated AI R&D from "low" to "uncertain" — [Anthropic RSP](https://www.anthropic.com/rsp)
- Anthropic's R&D Automation Index prototype (figures "as of August 2026"):
  - Method: Claude agents mapped about 15,000 tasks into a frozen tree of 378 leaves. A Claude judge rated each on Epoch AI's AL0 (no AI) to AL5 (fully autonomous) scale, weighted by person-time.
  - Results: Claude "leads" 26% of AI R&D work, up from under 1% in Feb 2026. Over 90% of work is at "AI collaborates" or above. No subset is fully autonomous. About 30,000 agents run concurrently.
  - Caveats: the judge agreed exactly with humans 59% of the time (humans agreed with each other 35%). The models rate themselves. The authors say a common standard and third-party verification are needed before cross-lab comparison — [Anthropic, "Measuring the pace of AI development"](https://www.anthropic.com/institute/measuring-pace-of-ai-development)
- I could not verify which of the two levels maps to "R&D-4" and which to "R&D-5". The RSP page does not reproduce the threshold text (see Gaps).

**Google DeepMind (Frontier Safety Framework)**
- The ML R&D domain has been in the FSF since v1 (2024-05-17). The concern is that models could "enable rapid and unmanageable escalation of AI capabilities" — [GDM, 2024-05-17](https://deepmind.google/discover/blog/introducing-the-frontier-safety-framework/)
- v2 (2025-02-04) recommends especially high security for ML R&D CCLs — [GDM, 2025-02-04](https://deepmind.google/blog/updating-the-frontier-safety-framework/)
- v3 (2025-09-22) covers models that "could accelerate AI research and development to potentially destabilizing levels". It extends safety-case reviews to large-scale internal deployments because "large-scale internal deployments can also pose risk" — [GDM, 2025-09-22](https://deepmind.google/blog/strengthening-our-frontier-safety-framework/); [FSF 3.1 PDF](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf)
- Level names reported by third parties: "ML R&D Uplift Level 1" and "Autonomy Level 1" in earlier versions, later called "Acceleration Level 1" (substantially accelerates AI progress beyond historical rates) and "Automation Level 1" (can fully automate the work of an AI researcher). A summary of v1 cites "3X algorithmic progress" as an example of acceleration. Gemini 2.5 Pro was reported as not reaching ML R&D Uplift L1 or Autonomy L1 — [FLI indicator PDF, Nov 2025](https://futureoflife.org/wp-content/uploads/2025/11/Indicator-Risk_Analysis_and_Evaluation.pdf); [arXiv 2512.01166](https://arxiv.org/html/2512.01166)
- An April 17, 2026 update adds "Tracked Capability Levels" (TCLs) as earlier, less extreme warning levels — [GDM search result, 2026-04-17](https://deepmind.google/blog/strengthening-our-frontier-safety-framework/)

### Inferences
- The common yardstick across labs is a time-compression ratio for capability progress: 2x (Anthropic's two years in one; GDM's acceleration level) up to 5x for a generational jump (OpenAI Critical). From outside, this can be approximated as "months between model generations of equal capability gain", for example on the Epoch Capabilities Index, compared with the 2024 baseline. This directly operationalizes Ghodsi's "time to build faster".
- Some signals in the lab indices can be partly observed for startups: agent spend vs payroll, agent workdays per researcher, share of work AI-led (AL scale), and concurrent agents. Startups rarely publish them. A leaderboard could ask companies to self-report on Epoch's AL0–AL5 scale, then discount the answer under the evidence grade (section 7).
- Even the leading labs say they have not reached full automation (OpenAI: humans remain core; Anthropic: no subset fully autonomous). Any startup claiming "strong RSI" should carry a heavy burden of proof.

### Gaps
- The exact R&D-4/R&D-5 wording and the exact FSF v3.x CCL text could not be extracted. The PDFs were binary, and the official HTML pages paraphrase them. Read the RSP v3.4 PDF and FSF 3.1 PDF directly before quoting.
- I did not open the primary source for Epoch's AL0–AL5 automation-level scale. It is referenced only through Anthropic's post.

## 4. Benchmarks and forecasting concepts: what can be computed from public info

### Takeaway
METR time horizons and published benchmark scores (RE-Bench, MLE-bench, PaperBench, SWE-bench) are the only R&D-capability measures third parties can compute. They measure models, not companies. A private startup only shows up if it releases a model or agent that someone evaluates. The AI 2027 "R&D progress multiplier" is a useful framing but cannot be observed directly. Estimates of it are about 1.7x today and contested.

### Cited Findings
- METR Q4 2026 update (2026-11-20):
  - Frontier 50% time horizons double about every 3.6 months (95% CI 2.08–4.94) on the pooled TH1.1+TH2 suite. On TH2-verifiable alone the figure is 1.65 months, which METR calls uncertain.
  - Top models: GPT-6 Astra about 40h (95% CI 13–2645h) and Opus 5.5 about 39h (12–1253h).
  - Naive extrapolation reaches 200h by July 2027 — [METR, 2026-11-20](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- METR limitations:
  - Only 9% of time estimates use direct human baselines.
  - Evals may overlap with RL training environments.
  - Reward hacking was common.
  - Models are weaker on judgment-heavy tasks, where AI judges overrate stronger models.
  - Time-horizon methods "can only detect acceleration in measured capability, not acceleration caused by AI" — [METR, 2026-11-20](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Earlier baseline: about a 7-month doubling over 6 years (March 2025). The TH1.1 post-2023 doubling was 131 days — [METR 2025-03-19](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/); [METR TH1.1, 2026-01-29](https://metr.org/blog/2026-1-29-time-horizon-1-1)
- The AI Futures Project defines the AI R&D progress multiplier as the speedup that AI automation gives to progress between capability milestones, for example toward a "superhuman coder" — [AI 2027 Takeoff Forecast, Apr 2025](https://ai-2027.com/research/takeoff-forecast)
- The AIFP Dec 2025 model pushed full coding automation 3–5 years later, "less bullish on pre-full-automation AI R&D speedups" — [LessWrong, Dec 2025](https://www.lesswrong.com/posts/YABG5JmztGGPwNFq2/ai-futures-timelines-and-takeoff-model-dec-2025-update)
- AIFP's Q3.5 2026 update said METR's estimates imply progress is currently sped up about 1.7x by AI. Commenters disputed the multiplier math and called the new definition "a goalpost shift" — [LessWrong/AF](https://www.lesswrong.com/posts/f9PajMLmBYzmWzyDv/q3-5-timelines-update-looks-like-the-intelligence-explosion)
- The GovAI "Measuring AI R&D Automation" paper lists AI R&D evals (SWE-bench, MLE-bench, RE-Bench, PaperBench, time horizons) as the most third-party-estimable metric. Caveats: contamination, scaffold sensitivity, saturation, and selective reporting — [Chan et al., arXiv 2603.03992v3, 2026-03-06](https://arxiv.org/html/2603.03992v3)
- Benchmark descriptions, from memory and not re-fetched this session:
  - RE-Bench (METR, Nov 2024): 7 open-ended ML research-engineering environments with human expert 8-hour baselines — [arXiv 2411.15114](https://arxiv.org/abs/2411.15114)
  - MLE-bench (OpenAI, Oct 2024): 75 Kaggle competitions — [arXiv 2410.07095](https://arxiv.org/abs/2410.07095)
  - PaperBench (OpenAI, Apr 2025): replicating ICML 2024 papers from scratch — [arXiv 2504.01848](https://arxiv.org/abs/2504.01848)
- Epoch's Capabilities Index (ECI) is now mirrored internally by OpenAI (OECI): +16.4 points/yr since Aug 2025, against Epoch's public trend of 14 points/yr — [OpenAI, 2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)

### Inferences
- Practical leaderboard use:
  - (a) For startups that release models, compute months-per-ECI-point or time-horizon gain per release interval. This is Ghodsi's "time" and "capability" legs.
  - (b) For agent or tooling startups, use their published RE-Bench, MLE-bench or PaperBench scores, with a penalty for self-run scores without public harnesses.
  - (c) Do not try to compute a company-level progress multiplier. Report it as "not observable".

### Gaps
- I found no public evaluations of private RSI startups (for example, the companies named in the coordinator's brief) on METR, RE-Bench or PaperBench.

## 5. Economic proxies: revenue, capital, compute and output per employee, humans vs compute

### Takeaway
Researchers recommend headcount, compute distribution and capital share as the most feasible external proxies. The same researchers say each one is confounded: headcount by funding and labour markets, capital share by bigger training runs and price changes. Revenue per employee (the Lean AI leaderboard's metric) measures business leanness, not AI improving AI, and its public figures are inconsistent.

### Cited Findings
- GovAI's 14 metrics include researcher headcount and performance distribution (#11), compute usage distribution (#12) and capital share of R&D spending (#13). The paper calls these feasible starting points that third parties can partly estimate. Headcount can come from LinkedIn — [Chan et al. 2026](https://arxiv.org/html/2603.03992v3)
- The paper's caveats:
  - Headcount "is confounded by funding and labour markets", and human labour may rise before automation completes.
  - A rising capital share can reflect bigger runs, price changes or waste rather than automation.
  - Compute categories differ between firms, and efficiency gains shift allocation without any change in automation — [Chan et al. 2026](https://arxiv.org/html/2603.03992v3)
- OpenAI's concrete ratio: API-equivalent agent spend is about 2x researcher non-equity compensation (Sept 2026), with equity (70–80% of target compensation) excluded. This is a lab-internal "compute vs humans" proxy — [OpenAI, 2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)
- "The Economics of Recursive Self-Improvement" (Cunningham, Althoff, Halperin, Jabarian, Koh, Ramani, Trammell, Whitfill, Wu; arXiv 2609.15802, about Sept 2026) is reported to cite Denain and Wu (2026) estimating labs' R&D compute spend from public filings — [arXiv 2609.15802](https://arxiv.org/pdf/2609.15802) (body not readable; the claim comes from a search snippet)
- Lean AI leaderboard (curated by Henry Shi): no published verification methodology was found. Secondary write-ups give conflicting revenue-per-employee figures (for example, Midjourney at $2.9M vs $12.5M per employee). One outlier moves averages a lot (top-10 average $3.48M, or $2.5M without Midjourney). Headcount definitions (contractors, FTE) are unstated — [Henry Shi launch post](https://henrythe9th.substack.com/p/launching-the-official-lean-ai-leaderboard-af8); [Web-Strategist, 2025-05-13](https://web-strategist.com/blog/2025/05/13/ai-startups-are-dominating-traditional-software-in-one-key-metric/); [Web-Strategist, 2025-06-01](https://web-strategist.com/blog/2025/06/01/anatomy-of-a-super-lean-ai-startup-overview-funding-and-revenue/)
- Compute bottlenecks may cap software-only RSI. This is relevant to Ghodsi's "less compute" leg — [arXiv 2507.23181, "Will Compute Bottlenecks Prevent an Intelligence Explosion?"](https://arxiv.org/pdf/2507.23181)

### Inferences
- Use economic proxies only as a secondary signal. A good composite is: (compute or agent spend ÷ human payroll), its trend over time, and output per researcher (model releases or benchmark gains per technical FTE). Capital ÷ headcount mostly measures fundraising narrative.
- Revenue per employee is the wrong target for RSI labs, which are mostly pre-revenue. Keep it only as a "lean execution" side column, borrowed from the Lean AI leaderboard, and never as the RSI score.
- Ghodsi's "less compute per model" leg runs against the economic signal. A real RSI company might show falling training compute per capability gain while total compute spend rises.

### Gaps
- I found no academic study validating revenue per employee or capital per employee as a measure of AI R&D automation at company level.
- I could not read the body of the Economics of RSI paper.

## 6. Known failure modes of public-signal scoring

### Takeaway
Every public signal can be gamed or misread. Self-reported speedups are known to be unreliable. Even lab-internal indices rely on self-evaluation. Funding, headcount and pedigree mostly measure narrative and labour markets. The leaderboard must grade evidence and penalize unverified claims.

### Cited Findings
- Self-report bias:
  - In METR's 2025 RCT, developers were 19% slower with AI but believed they were 20% faster (they had expected 24% faster) — [METR, 2025-07-10](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
  - METR's 2026 follow-up estimates a speedup (−18% time, CI −38% to +9%). It says self-reported very high speedups "can be quite unreliable" and that selection effects make the estimate a lower bound — [METR, 2026-02-24](https://metr.org/blog/2026-02-24-uplift-update/)
- Self-evaluation and judge circularity: Anthropic's index uses Claude to rate Claude's work. The judge's exact agreement with humans was 59% — [Anthropic](https://www.anthropic.com/institute/measuring-pace-of-ai-development)
- Goodhart: GovAI flags OKRs, commit counts, benchmark scores, time-allocation categories and permission lists as prone to gaming. Subversion-incident counts can fall because detection weakens — [Chan et al. 2026](https://arxiv.org/html/2603.03992v3)
- Selective disclosure: firms are more likely to publish favorable results (biases evals, RCTs, compute-efficiency claims). Firms may also understate automation for fear of regulation — [Chan et al. 2026](https://arxiv.org/html/2603.03992v3)
- Benchmark contamination: METR notes evals may overlap with RL training environments, reward hacking was common, and AI judges overrate stronger models — [METR, 2026-11-20](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Task-selection effects: OpenAI notes that rising success rates may reflect researchers choosing different tasks for agents — [OpenAI, 2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)
- Lines-of-code fallacy: Ghodsi says "98% of the code is being written by AI" is not RSI — [Founder's List](https://fndrlist.com/resources/ali-ghodsi-all-in-agi-enterprise-context)
- Headcount undercount and inconsistent definitions in lean-company data — [Web-Strategist](https://web-strategist.com/blog/2025/05/13/ai-startups-are-dominating-traditional-software-in-one-key-metric/)
- Self-certification: labs grade their own thresholds. OpenAI's Critical self-improvement level is described as self-certified with no external evaluators — [LessWrong](https://www.lesswrong.com/posts/MsojzMC4WwxX3hjPn/openai-preparedness-framework-2-0)
- Subjectivity even inside labs: Anthropic says ruling out R&D-4 "requires assessments that are more subjective than we would like" — [Anthropic RSP](https://www.anthropic.com/rsp)
- Goalpost and definition drift: AIFP's multiplier definition change was criticized as "a goalpost shift". Anthropic revised its R&D threshold in v3.1 and v3.4 — [LessWrong](https://www.lesswrong.com/posts/f9PajMLmBYzmWzyDv/q3-5-timelines-update-looks-like-the-intelligence-explosion); [Anthropic RSP](https://www.anthropic.com/rsp)
- Frozen-basket staleness: Anthropic's index fixes its task list to July 2026 and must be rebuilt periodically — [Anthropic](https://www.anthropic.com/institute/measuring-pace-of-ai-development)

### Inferences
- Further failure modes inferred, with no single source found:
  - Funding measures narrative and investor FOMO, not capability.
  - Pedigree halo (ex-frontier-lab founders).
  - Survivorship: dead or quiet startups drop out.
  - Stale data: funding rounds and headcount lag by months.
  - Category confusion: "AI for science" (AI discovering materials or drugs) is not "AI improving AI" unless the loop's output improves the AI system itself.
- Mitigations:
  - Require at least one non-self-reported datum for any "strong" tier.
  - Show "as-of" dates per field.
  - Keep removed companies in an archive with the reason.
  - Score pedigree at low weight, or not at all.
  - Add a gate question: "does the loop's output feed back into the training or design of the system that produced it?"

### Gaps
- I found no published empirical study measuring how well startup funding or pedigree predicts later RSI-type capability.

## 7. How credible leaderboards grade evidence, version and keep changelogs

### Takeaway
Borrow three practices:
- GRADE-style certainty levels (High/Moderate/Low/Very low) that start from the source type and are downgraded for bias.
- Epoch-style per-field confidence labels (Confident ±3x, Likely ±10x, Speculative ±30x) with visual flags.
- OWID-style versioned snapshots of raw inputs with dated changelog entries.

### Cited Findings
- GRADE certainty levels:
  - High: "very confident that the true effect lies close to" the estimate.
  - Moderate: probably close.
  - Low: may be substantially different.
  - Very low: "very little confidence".
  - Randomized trials start High and observational evidence starts Low. Ratings are downgraded for risk of bias, imprecision, inconsistency, indirectness and publication bias. Evaluators can reasonably disagree — [BMJ Best Practice, "What is GRADE?"](https://bestpractice.bmj.com/info/evidence/learn-ebm/what-is-grade/); [NHMRC](https://www.nhmrc.gov.au/guidelinesforguidelines/develop/assessing-certainty-evidence)
- Epoch AI labels per field (compute, parameters, data): "Confident" within 3x, "Likely" within 10x, "Speculative" within 30x. Speculative points get a question-mark icon. Values come from publications where possible and are otherwise estimated from hardware and duration or leaks. Data is CC-BY — [Epoch notable AI models](https://epoch.ai/data/notable-ai-models); [Epoch database documentation](https://epochai.org/data/epochdb/documentation)
- Epoch's notability criteria (SOTA, over 1000 citations, historical relevance, significant use) are an example of explicit inclusion rules — [Epoch](https://epoch.ai/data/notable-ai-models)
- OWID ETL:
  - Raw inputs are stored as versioned snapshots (snapshot://namespace/version/filename, DVC-tracked) with origin metadata.
  - Datasets can carry dated changelog entries described as "release notes for the people who use the data" (community source).
  - The docs warn that auto-updated datasets are overwritten, so versioning of published data is weaker than versioning of snapshots — [OWID ETL docs](https://owid-docs.readthedocs.io/projects/etl/architecture/workflow/); [OWID metadata reference](https://owid-docs.readthedocs.io/projects/etl/architecture/metadata/reference/); [OWID autoupdate](https://owid-docs.readthedocs.io/projects/etl/guides/autoupdate-cli/)
- Anthropic's index publishes judge–human agreement rates and a frozen task basket, a model for disclosing measurement reliability — [Anthropic](https://www.anthropic.com/institute/measuring-pace-of-ai-development)
- METR publishes 95% CIs on every time horizon, and they are very wide (for example, 13–2645h). That is a model for showing uncertainty instead of false precision — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

### Inferences
- Suggested evidence grades for each claim on the leaderboard:
  - **A**, independently measured: a third-party benchmark or eval, audited filing, or reproducible open-weight release.
  - **B**, primary company data with specifics: dated numbers, methodology, releases.
  - **C**, credible press or investor report: named sources.
  - **D**, self-claim or marketing, or an anonymous source.
  Multiply each signal's weight by its grade (for example 1.0 / 0.7 / 0.4 / 0.15). Cap the tier at "weak" unless the loop evidence is grade A or B.
- Store each data point as a row (company, signal, value, unit, as_of date, source URL, grade, collector). Keep each methodology version as a semver with a changelog entry. Freeze a snapshot per ranking release so past rankings can be reproduced. Show confidence bands or rank ranges, not single ranks.

### Gaps
- I did not fetch the official GRADE handbook or OWID's own published changelog policy. The descriptions above rely on BMJ/NHMRC summaries and OWID ETL docs.
