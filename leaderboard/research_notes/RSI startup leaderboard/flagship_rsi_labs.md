# Flagship explicit-RSI startups: Recursive Superintelligence, Mirendil, Discovery Loop

Research date: 2026-12-20. Every claim below has a source and date. "SR" means self-reported by the company or its backers. "IV" means independently verified. Nothing here was IV unless it says so. Fields not found are marked "unknown".

## Q1. Recursive Superintelligence ("Recursive", @Recursive_SI)

### Takeaway
Recursive is the best-capitalized lab of the three with a shipped, downloadable artifact: Flint, an open-weight model released 2026-10-21. Flint is the only output among the three companies that outsiders can test, and its weights are public. The claim that the Eureka Machine helped with "nearly every step" is self-reported and has no number attached. The company has not shown a second-generation model, so Ghodsi's "repeated recursively" test cannot be applied yet.

### Cited Findings
**Company basics**
- Founded: sources conflict. TNW (2026-05-14) calls it "four-month-old," which implies about January 2026. Wikipedia says it was co-founded in 2025 with seven other researchers, and TechCrunch (2026-10-21) says "founded last year." Treat the date as 2025 or early 2026, unresolved. — [TNW](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding); [Wikipedia](https://en.wikipedia.org/wiki/Richard_Socher); [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- HQ: San Francisco, with a London office. TechCrunch says SF; TNW says SF and London. — [TechCrunch 2026-05-14](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/); [TNW 2026-05-14](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding)
- Founders (8 co-founders, per TNW 2026-05-14):
  - Richard Socher (CEO; formerly Salesforce chief scientist; founded You.com)
  - Yuandong Tian (formerly research scientist director, Meta FAIR)
  - Tim Rocktäschel (UCL professor; formerly principal scientist at Google DeepMind, where he led open-endedness and self-improvement work and worked on Genie 3)
  - Alexey Dosovitskiy (ViT co-author)
  - Josh Tobin (formerly OpenAI; led Codex and deep research teams, per TechCrunch)
  - Caiming Xiong
  - Tim Shi (Cresta co-founder)
  - Jeff Clune (UBC professor and Vector Institute CIFAR AI Chair, per a third-party profile)

  Peter Norvig is an adviser. Sources: [TNW](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding); [TechCrunch 2026-05-14](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/); [alphaXiv org page](https://www.alphaxiv.org/organizations/recursive/people)

**Funding**
- 2026-05-13/14, stealth exit: $650M at a $4.65B valuation. GV and Greycroft led; Nvidia and AMD (Ventures) participated. — [TNW 2026-05-14](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding); [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/) (names GV, Nvidia, AMD Ventures)
- An earlier Financial Times report, cited secondhand, put the round at "at least $500M at $4B." Pomegra labels the round a "Series A." — [Implicator.ai](https://www.implicator.ai/recursive-superintelligence-raises-500m-from-gv-and-nvidia-at-4b-valuation/); [Pomegra](https://pomegra.io/startups/recursive-raises-650m-series-a-at-4-65b-in-2026-2026-11-09)
- Total raised: $650M is the only disclosed round. No later round found as of 2026-12-20.

**Headcount**
- 2026-05-14: "fewer than 30 employees" (TNW TL;DR); the body says the team is "beyond 25 researchers and engineers." — [TNW](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding)
- Third-party trackers list 29 employees (Silicon Valley Invest Club) and 11–50 (Crunchbase). Both are undated. — [SVIC](https://siliconvalleyinvestclub.com/companies/recursive-superintelligence/); [Crunchbase](https://www.crunchbase.com/organization/recursive-superintelligence)
- 2026-10-21: Flint was built by a "small team," number not given. — [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)

**Revenue / customers**
- None disclosed. Flint is free under Apache 2.0. Socher (2026-05-14) said products would come in "quarters, not years." — [TechCrunch 2026-05-14](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/)

**Public outputs**
- 2026-10-21, Flint: open-weight 40B-total / ~2.5B-active MoE coding model, Apache 2.0, on Hugging Face and LM Studio. — [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/); [MarkTechPost](https://www.marktechpost.com/2026/10/21/recursive-flint-local-coding-model/); [LM Studio](https://lmstudio.ai/models/recursive-flint)
  - SR benchmarks: 74.2% SWE-bench Verified and 89.7% SWE-bench Pro v2 (mini-swe-agent, no internet, at least 5 attempts averaged), 54.9% Terminal-Bench. — [TNW Flint](https://thenextweb.com/news/recursive-flint-local-coding-model-eureka-machine); [MindStudio](https://www.mindstudio.ai/blog/recursive-flint-swe-bench-scores)
  - SR speed: about 131 tok/s on an M4 Pro MacBook Pro, versus 58–69 for Gemma 4 and Nemotron 3.5 Lightning; 150+ on RTX Spark. Socher's own post says "125+." — [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/); [Socher on X](https://x.com/RichardSocher/status/2112944385415426249)
  - SR: best among models under 50B on SWE-bench Verified. Across Recursive's six-test average, only Qwen3.8 27B scored higher. — [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- Flint 1.1 (date unknown): SR 76.6% SWE-bench Verified and 91.5% SWE-bench Pro v2, from the HF model card via MindStudio. — [MindStudio](https://www.mindstudio.ai/blog/flint-1-1-coding-agent-model/); [llm-stats](https://llm-stats.com/models/flint-1.1)
- Socher's book *The Eureka Machine* (PublicAffairs, 2026-09-22) is a popular book, not a technical output. — [Amazon](https://www.amazon.com/Eureka-Machine-Unlocking-Scientific-Discoveries/dp/154170570X)

**RSI claims (all SR)**
- The Eureka Machine is an "automated research system" that "proposes, implements, and validates" improvements to architecture, training, and inference. It helped with "nearly every step" of Flint, from pretraining through post-training and inference. — [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/); [TNW Flint](https://thenextweb.com/news/recursive-flint-local-coding-model-eureka-machine)
- Not quantified: no % of pipeline, no loop count, no saved researcher-hours ("Recursive didn't say how much researcher time it saved"). — [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- Specific contributions credited to the Eureka Machine:
  - a sparser model shape
  - low-bit training that shrank Flint by 71% "with almost no quality loss"
  - custom kernels

  Flint was built from scratch in under 4 months. — [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- Stated design intent: "each new model should make the Eureka Machine a better researcher," which describes the loop as intended, not as demonstrated. — same source
- Socher (2026-05-14) says RSI has not been achieved by anyone. Ordinary automated improvement is "just improvement." — [TechCrunch 2026-05-14](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/)
- TNW (2026-05-14) reports pre-launch goals: a system with the capabilities of "50,000 doctors" to automate AI research, and a "Level 1" autonomous training system targeted for mid-2026. — [TNW](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding)

**Generation over generation (Ghodsi test)**
- There is only one model generation (Flint, plus the 1.1 update). Flint 1.1 scores somewhat higher than Flint on SR benchmarks, but no compute or time figures for 1.1 were found. Neither "less compute" nor "less time" can be assessed.

**Independent verification**
- As of the sources found, Artificial Analysis, Epoch, and LMArena have no independent Flint evaluation. BenchLM lists 0 independent runs. — [MindStudio benchmark post](https://www.mindstudio.ai/blog/recursive-flint-benchmark-coding-scores/); [BenchLM](https://benchlm.ai/models/flint)
- Wired's Will Knight tried Flint hands-on on a 48GB Mac and found it handled his requests reliably. This is an anecdotal single-reviewer report. — via [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- TechCrunch describes Recursive's current version as "an AI research assistant overseen by people," a skeptical framing. — [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- Public weights make the speed and size claims checkable by anyone, a plus for verifiability.

**Compute**
- June 2026: a $410M multi-year AWS deal. Recursive said this is "less about headcount and more about agent count." — [TechCrunch 2026-10-21](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/); [MLQ](https://mlq.ai/news/recursive-superintelligence-signs-410m-compute-deal-with-aws/)

### Inferences
- Capital leverage: about $650M against about 29 staff, or roughly $22M per employee (both figures as of May 2026). The AWS deal alone is about $14M per employee.
- The "agent count, not headcount" framing is a direct RSI-flavored signal, but it is SR.
- Recursive is the strongest of the three on the "verifiable public output" axis, and weak on quantified automation claims.

### Gaps
- No careers page snapshot or open-role analysis was retrieved.
- No headcount after May 2026.
- No Flint 1.1 release date, compute figure, or build time.
- The Eureka Machine has no paper or technical report.
- The prompt's "Eureka Machine automated most stages" phrasing is only partly supported: the sources say "nearly every step" (SR) with no %.

## Q2. Mirendil

### Takeaway
Mirendil makes the most quantified RSI-style claim of the three. One researcher pretrained Mirendil-Base (100B–500B parameters) in 3.5 months for under $10M all-in, with agents writing more than 99% of the code. Larger models were in training as of 2026-10-21. All of this is SR. No weights or technical report were published, and the only comparative metric is a bits-per-byte compression score. Mirendil itself says it has not reached fully autonomous RSI.

### Cited Findings
**Company basics**
- Founders: Behnam Neyshabur (CEO) and Harsh Mehta (CTO), both formerly at Anthropic. They left Anthropic in December 2025, and the company was founded in early 2026. — [TechCrunch 2026-08-06](https://techcrunch.com/2026/08/06/exclusive-mirendil-inks-100m-google-cloud-deal-to-scale-self-improving-ai/); [Learn AI wiki (secondary, edited 2026-12-07)](https://ai.miraheze.org/wiki/Mirendil)
- HQ: San Francisco (secondary sources). — [KuCoin flash](https://www.kucoin.com/news/flash/anthropic-ex-employees-launch-10b-valued-startup-focused-on-ai-self-improvement)
- Stated mission: "solve Recursive Self-Improvement (RSI) and use it to democratize frontier AI development." — [Neyshabur on X](https://x.com/bneyshabur/status/2112941025862008949) (page paywalled; text from search snippet)

**Funding**
- Early 2026: The Information reported talks for about $175M at $1B (secondary citation). — [Learn AI wiki](https://ai.miraheze.org/wiki/Mirendil)
- Late June 2026, seed: $200M at a $1B valuation, co-led by a16z and Kleiner Perkins, with Nvidia investing significantly. — [Learn AI wiki](https://ai.miraheze.org/wiki/Mirendil); [BigGo](https://finance.biggo.com/news/03447e80-597e-4957-929e-456807f6e8cb). TechCrunch (2026-08-06) confirms the $1B valuation in late June and implies about $200M.
- September 2026: Bloomberg (secondhand) reported talks for up to $1B at a $5B valuation. — [Winzheng](https://www.winzheng.com/en/article/mirendil-5-billion-valuation-recursive-self-improving-ai); [Admiral Markets](https://admiralmarkets.com/education/articles/fundamental-analysys/mirendil-series-a)
- 2026-11-12, Series A: $1B led by Kleiner Perkins and Clearlake Capital, with Battery, Doerr Capital, Gil & Co, Google, M13, Pear VC, and S32. The company did not state the valuation; the reported figure is about $5B. — [Mirendil blog](https://mirendil.com/news/series-a/); [Unite.AI](https://www.unite.ai/mirendil-raises-1b-series-a-to-bring-frontier-ai-r-and-d-to-more-teams/)
- Total raised: about $1.2B ($200M seed plus $1B Series A), derived.
- Conflict: KuCoin headlines a "$10B valued" startup. This is unsupported by primary sources and treated as unreliable. — [KuCoin](https://www.kucoin.com/news/flash/anthropic-ex-employees-launch-10b-valued-startup-focused-on-ai-self-improvement)

**Headcount**
- June 2026: about 20 researchers and engineers, drawn from Anthropic, OpenAI, GDM, and xAI (secondary wiki). — [Learn AI wiki](https://ai.miraheze.org/wiki/Mirendil)
- 2026-11-12: "a small team," number not given. — [Mirendil blog](https://mirendil.com/news/series-a/)

**Revenue / customers**
- None disclosed. Lor is free in private beta (2026-10-28). — [Meet Lor](https://mirendil.com/news/meet-lor/)

**Public outputs**
- 2026-10-21, Mirendil-Base (SR):
  - Coding-specialized model, 100B–500B parameters
  - Pretrained from scratch on public data only, with no distillation or synthetic data
  - Code written in PyTorch and JAX
  - Mirendil-Base-Large (500B–2T parameters) was about 80% trained and Base-XL (2T–10T parameters) about 19% trained at the time of the report

  — [postcutoff summary](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/); [Dealroom](https://dealroom.co/news/180209-mirendil-one-researcher-built-a-model-for-under-10m-in-3-5-months/)
- SR bits-per-byte on 7 external repositories (lower is better):

  | Model | Bits per byte |
  |---|---|
  | Kimi-K3 (post-trained) | 0.193 |
  | Mirendil-Base | 0.222 |
  | GLM-5.3 | 0.242 |
  | DeepSeek-V4-Pro-Base | 0.243 |
  | Nemotron-550B-Base | 0.247 |

  Mirendil reportedly says Large and XL already beat Kimi-K3; this comes via Import AI and is secondhand. — [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)
- Fern: post-trained from Mirendil-Base, with up to 10M tokens of context. — [Mirendil blog](https://mirendil.com/news/series-a/)
- 2026-10-28, Lor: agent platform in private beta.
  - Dozens of agents per job, hundreds per user.
  - Agents provision their own GPUs and run for days or weeks.
  - Example run: 102 agents built environments from 100 PyTorch PRs, about 8 minutes each.
  - An overnight run found and fixed LiteLLM security bugs.
  - Runs third-party frontier models plus Fern.

  — [Meet Lor](https://mirendil.com/news/meet-lor/)
- No open weights and no technical report as of the sources found. — [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)

**RSI claims (all SR)**
- "Pretraining at scale without a pretraining team." — [Neyshabur on X, about 2026-10-21](https://x.com/bneyshabur/status/2112941025862008949)
- One researcher, 3.5 months, under $10M all-in (agent tokens, data, experiments, and the final run), with agents writing more than 99% of the code. The researcher "chose what to try and what to trust." — [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/); [Dealroom](https://dealroom.co/news/180209-mirendil-one-researcher-built-a-model-for-under-10m-in-3-5-months/)
- Investor Mamoon Hamid (Kleiner Perkins): "That researcher now uses Lor 100% of the time." — [Mamoon Hamid on X](https://x.com/mamoonha/status/2115561593870459064)
- Self-assessment: "We don't think we have reached fully autonomous recursive self-improvement yet, but we are closer than we have ever been." — [postcutoff quoting Mirendil](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)
- Long-run goal: AI doing the work of an entire frontier lab (aspirational). — [TechCrunch 2026-08-06](https://techcrunch.com/2026/08/06/exclusive-mirendil-inks-100m-google-cloud-deal-to-scale-self-improving-ai/)

**Generation over generation**
- Base, then Large, then XL is a scale-up within one recipe, not proof that each generation was built faster or cheaper. No earlier Mirendil model exists for comparison. The secondhand claim that Large and XL beat Kimi-K3 is the only signal of rising capability. — [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)

**Independent verification**
- None. Jack Clark's Import AI 478 (2026-10-26) was headlined "Mirendil shows what RSI means." That is commentary, not a replication. — [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)
- Critiques:
  - Bits per byte is a narrow compression metric with no downstream benchmarks.
  - Comparing against a post-trained Kimi-K3 is not like-for-like.
  - The claim was made while the company was fundraising.
  - postcutoff rates it "Partly confirmed, medium confidence."

  — same source

**Compute**
- 2026-08-06: a multi-year Google Cloud deal worth more than $100M, covering TPUs, Nvidia GPUs, and managed clusters. It is about half the seed round. — [TechCrunch](https://techcrunch.com/2026/08/06/exclusive-mirendil-inks-100m-google-cloud-deal-to-scale-self-improving-ai/)
- Google later joined the Series A (2026-11-12). — [Mirendil blog](https://mirendil.com/news/series-a/)

### Inferences
- The "one researcher, more than 99% agent code, under $10M" figure is the most leaderboard-friendly quantified RSI claim in this set. It speaks to human labor share, not to AI setting research direction: the human still chose what to try.
- Valuation path: $1B (June) to about $5B (November), a fivefold rise in about 5 months, driven largely by the 2026-10-21 claim. This is a hype-sensitivity flag.
- Capital per head: about $1.2B against roughly 20+ staff, or about $50M+ per employee. This is very high, but the headcount figure is stale (June).

### Gaps
- No primary Mirendil technical write-up was fetched; figures come via secondary summaries and Dealroom.
- No headcount after June.
- No careers page snapshot.
- The Series A valuation is unconfirmed by the company.
- No Lor customers or usage numbers.

## Q3. Discovery Loop

### Takeaway
Discovery Loop has the deepest founder pedigree of the three and the largest seed round ($1.2B, 2026-12-02). Its RSI claims are the vaguest: "5,000+ automated improvement loops" and "at least 10x as productive per person," both SR with no stated metric. It has no public model, paper, or product, and early results have gone only to a small group of companies. On a leaderboard it fits "early/speculative," not "strong."

### Cited Findings
**Company basics**
- Announced 2026-08-05. Public benefit corporation.
- Founders:
  - Jeff Dean (CEO; formerly Google chief scientist; at Google since 1999)
  - Sanjay Ghemawat (Google senior fellow)
  - Quoc Le (founding member of Google Brain)
  - Oriol Vinyals (Google DeepMind; formerly a Gemini co-lead)

  — [TechCrunch 2026-08-05](https://techcrunch.com/2026/08/05/jeff-dean-and-other-top-ai-researchers-are-leaving-google-to-launch-their-own-startup/); [TNW 2026-12-02](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)
- HQ: Mountain View, per a search summary. TechCrunch and TNW do not state it, so treat it as unverified. — [Dealroom profile](https://dealroom.co/companies/discovery-loop/)

**Funding**
- 2026-08-05: initial round co-led by Radical and Khosla, with Kleiner Perkins, Lightspeed, Doerr Capital, and Alphabet participating. Size undisclosed. — [TechCrunch](https://techcrunch.com/2026/08/05/jeff-dean-and-other-top-ai-researchers-are-leaving-google-to-launch-their-own-startup/)
- August 2026: Business Insider reported talks for about $1B at about $10B. Unconfirmed. — via [TNW](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)
- 2026-12-02, seed: $1.2B led by Radical Ventures and Khosla Ventures, with Lightspeed, Kleiner Perkins, Doerr Capital, and Alphabet. More than 200 angels, including Hinton, LeCun, Hennessy, Doudna, Fei-Fei Li, Urtasun, and Cerf. Valuation undisclosed. — [TechCrunch 2026-12-02](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)
- Total raised: $1.2B. It is unclear whether the August round is part of this seed or separate; the reporting suggests it is the same seed.

**Headcount**
- 2026-12-02: 43 staff, three of whom hold the ACM Prize in Computing. Thousands of applications in 24 hours; about 400 interviews. — [TechCrunch](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/); [TNW](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)
- Early hires include IOI medalists and former founders. — [TechCrunch](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)

**Revenue / customers**
- None. It has "started sharing some early results" with a small group of interested companies. — [TechCrunch 2026-12-02](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)

**Public outputs**
- No public models, papers, weights, or benchmarks found.
- SR internal infrastructure, built from scratch within days of launch: a version control system, a distributed file system, a cluster scheduler, and a collaborative coding harness. — [TechCrunch 2026-12-02](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/); [TNW](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)

**RSI claims (all SR)**
- "More than 5,000 automated improvement loops" so far. — [TNW 2026-12-02](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)
- "At least 10x as productive per person" as seen elsewhere, on "various metrics" that were not disclosed. — [TechCrunch 2026-12-02](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)
- Agents automatically improve internal tools, models, infrastructure, and research subproblems. — same source
- Dean: "it's early," but the company is starting to "close the loop." — [TNW](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research)
- Stated plan: thousands of experiments in parallel, starting with ML, then science and engineering. — [TechCrunch 2026-08-05](https://techcrunch.com/2026/08/05/jeff-dean-and-other-top-ai-researchers-are-leaving-google-to-launch-their-own-startup/)

**Generation over generation**
- No model generations are public, so the test cannot be applied.

**Independent verification**
- None. TNW and TechCrunch both flag the 10x figure as unexplained. — [TNW](https://thenextweb.com/news/discovery-loop-1-2b-seed-jeff-dean-automate-research); [TechCrunch](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)

**Compute**
- No deal disclosed. The company refers only to "massive computational scale." — [TechCrunch 2026-08-05](https://techcrunch.com/2026/08/05/jeff-dean-and-other-top-ai-researchers-are-leaving-google-to-launch-their-own-startup/)

### Inferences
- Capital per head: $1.2B against 43 staff, about $28M per employee.
- Discovery Loop was hiring heavily (about 400 interviews for 43 hires). That is human-research-led hiring, which cuts against a "few humans plus agents" thesis, though it is early.
- "5,000 loops" is a count of iterations of unknown size. Without a definition it cannot be compared with Mirendil's "more than 99% agent code."

### Gaps
- No HQ confirmation.
- No valuation.
- No compute deal.
- No careers page snapshot.
- Nothing on what the "early results" are.

## Cross-company red flags and contradictions

### Takeaway
All three companies' headline RSI evidence is self-reported. Only Recursive has released anything outsiders can test, and even Flint has no third-party benchmark run yet. Mirendil has the most specific claims. Discovery Loop has the best pedigree and the least evidence.

### Cited Findings
- Recursive co-founder lists vary by outlet. TechCrunch (May) names Rocktäschel, Shi, and Tobin but not Clune or Tian; TNW lists all eight. TNW's lede mentions "Uber AI," but no co-founder is identified with Uber AI. (Inference: Clune's past Uber AI Labs role may be the source, though TNW does not say so.) — [TechCrunch](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/); [TNW](https://thenextweb.com/news/recursive-superintelligence-self-improving-ai-funding)
- Recursive's round size: $500M at $4B (FT, early) versus $650M at $4.65B (final). — [Implicator](https://www.implicator.ai/recursive-superintelligence-raises-500m-from-gv-and-nvidia-at-4b-valuation/)
- Flint's speed figure: 125+ (Socher) versus about 131 (TechCrunch). Minor. — [X](https://x.com/RichardSocher/status/2112944385415426249); [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/)
- Mirendil's valuation: $1B seed, about $5B reported for the Series A, and an unsupported "$10B" headline. — sources above
- Recursive and Mirendil both announced flagship "built by AI" results on the same day (2026-10-21), each while fundraising or soon after. — [TechCrunch](https://techcrunch.com/2026/10/21/recursive-launches-flint-a-laptop-coding-model-it-says-was-largely-built-by-ai/); [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)
- Both Recursive (Socher) and Mirendil say fully autonomous RSI has not been reached. — [TechCrunch 2026-05-14](https://techcrunch.com/2026/05/14/what-happens-when-ai-starts-building-itself/); [postcutoff](https://postcutoff.com/e/2026-10-21-mirendil-base-one-researcher-agents-pretraining/)

### Inferences
- Suggested leaderboard placement (for the scorer to confirm):
  - **Mirendil:** strongest quantified partial-RSI claims, with a verifiability penalty.
  - **Recursive:** strong partial RSI, best verifiability through open weights, but unquantified automation share.
  - **Discovery Loop:** early/speculative, with top pedigree and capital.
- None of the three passes Ghodsi's 4-part test. No company has published compute-per-generation and time-per-generation series across two or more generations.

### Gaps
- Careers pages and LinkedIn headcounts were not retrieved for any of the three. LinkedIn requires a login, and the tool-call budget ran out.
- No METR, Epoch, Artificial Analysis, or LMArena entries were found for any of the three.
- sibuilders.io was not fetched.
