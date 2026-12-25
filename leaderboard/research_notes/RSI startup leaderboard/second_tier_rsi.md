# Second-tier RSI startups: per-company fact sheets (research date 2026-12-20)

Legend: [SR] = self-reported by company or founder; [IV] = independently verified or third-party run; [AGG] = aggregator/estimate (low confidence). "unknown" = not found in this research pass, not "zero". The search tool returns secondary-source summaries; where a page could not be fetched (403/timeout) that is noted.

RSI axis used below: does the system improve AI itself (AI-improving-AI = counts toward RSI) or apply AI to another domain (science, enterprise workflows = does not count, or counts only partially)?

## Q1: Company fact sheets

### Takeaway
Of 14 companies checked, the strongest AI-improving-AI evidence in this tier comes from Intology (Locus automates the full post-training pipeline and claims to beat Qwen's human-tuned 1.7B Instruct), Sakana AI (Darwin Gödel Machine self-modifying code, plus a dedicated RSI Lab), Weco AI (AIDE², an outer loop that rewrites its own research agent), Poetiq (a meta-system that generates and improves agents, with ARC-AGI-2 results) and Disarray (top of MLE-bench). Adaption, Deep Cogito and Noeri automate parts of training or post-training, with humans in the loop. Inherent, Autoscience, Edison, Lila and Periodic mostly apply AI to science, not to AI itself. Almost every performance claim is self-reported. The one partial exception is MLE-bench, an OpenAI-maintained leaderboard where Disarray is listed, though even there the submission came from Disarray.

### Cited Findings

#### 1. Adaption Labs (Sara Hooker): AutoScientist
- Founded: sources disagree (2024, 2025 or 2026) [AGG], so founding year is unverified — [Yahoo/Fortune search summary](https://finance.yahoo.com/news/former-cohere-exec-sara-hooker-130000524.html). HQ: unknown.
- Founders: Sara Hooker (CEO, ex-VP AI research at Cohere), co-founder Sudip Roy — [TechCrunch, 2026-05-13](https://techcrunch.com/2026/05/13/adaption-aims-big-with-autoscientist-an-ai-tool-that-helps-models-train-themselves/); [Fortune, 2026-02-04](https://fortune.com/2026/02/04/adaption-labs-50-million-seed-funding-emergence-captial-sara-hooker-sudip-roy-ai-models-that-learn-on-the-fly/)
- Funding: $50M seed (Feb 2026), led by Emergence Capital, with Mozilla Ventures and Fifty Years participating — [Fortune, 2026-02-04](https://fortune.com/2026/02/04/adaption-labs-50-million-seed-funding-emergence-captial-sara-hooker-sudip-roy-ai-models-that-learn-on-the-fly/); [implicator.ai](https://www.implicator.ai/sara-hooker-bets-50m-that-smarter-training-beats-bigger-models-2/). One aggregator gives a $1B valuation [AGG, unconfirmed]. Total raised: $50M (seed only).
- Headcount: unknown. The seed was earmarked for hiring researchers, engineers and designers — [Fortune](https://fortune.com/2026/02/04/adaption-labs-50-million-seed-funding-emergence-captial-sara-hooker-sudip-roy-ai-models-that-learn-on-the-fly/)
- Revenue/customers: no revenue figure found. Named early deployments [SR]: Harvey (task completion up ~6x) and Wisedocs (review time down 50%) — [AIWeekly, 2026-05-14](https://aiweekly.co/alerts/adaption-autoscientist-doubles-model-win-rates-in-one-loop)
- Outputs: Adaptive Data product (earlier). AutoScientist launched 2026-05-13, free for the first 30 days — [TechCrunch](https://techcrunch.com/2026/05/13/adaption-aims-big-with-autoscientist-an-ai-tool-that-helps-models-train-themselves/). AI Engineer World's Fair 2026 talk on "gradient-free continual learning" — [ai.engineer](https://ai.engineer/talks/XEd_SRVHBgU-adaption-labs-gradient-free-continual-learning)
- RSI claims [SR]: AutoScientist automates fine-tuning end to end and "co-optimizes both the data and the model" (Hooker). It replaces a multi-week, multi-team sequential process. Claims: win rates "more than doubled across models", and one summary says 48% to 64% against Adaption's own researchers — [TechCrunch](https://techcrunch.com/2026/05/13/adaption-aims-big-with-autoscientist-an-ai-tool-that-helps-models-train-themselves/); [AIWeekly](https://aiweekly.co/alerts/adaption-autoscientist-doubles-model-win-rates-in-one-loop); 48%→64% from [search summary of aiweekly/thenews](https://www.thenews.com.pk/latest/1402466-autoscientist-lets-ai-models-train-themselves-faster) [needs primary check]. Loop stages automated: data curation, training configuration, training and eval for fine-tuning. Ideation and goal-setting stay human. Loop count: unknown.
- AI-improving-AI? Yes, partially. It improves models, but only through task-specific fine-tuning, not by improving frontier capability or its own research process.
- Generation-over-generation evidence: none found.
- Verification: none. The claims come from internal evals and are not peer-reviewed. TechCrunch notes that standard benchmarks don't apply — [AIWeekly](https://aiweekly.co/alerts/adaption-autoscientist-doubles-model-win-rates-in-one-loop); [TechCrunch](https://techcrunch.com/2026/05/13/adaption-aims-big-with-autoscientist-an-ai-tool-that-helps-models-train-themselves/)
- Hiring/compute: hiring researchers (see above). Compute deals: unknown.
- Red flags: "win rate" is not defined against a public benchmark, the valuation figure is inconsistent, and the founding date conflicts across sources.

#### 2. Inherent (Inherent Labs): Faraday
- Founded: unknown. Emerged from stealth around 2026-05-27, with the article dated 2026-05-30. HQ: London (King's Cross). Public benefit corporation — [TNW, 2026-05-30](https://thenextweb.com/news/inherent-ai-50-million-seed-deepmind-faraday-science)
- Founders: Edward Hughes (chief scientist, ex-DeepMind), Louis Kirsch (ex-DeepMind), Tantum Collins (ex-DeepMind, Biden White House AI policy), Kaloyan Aleksiev (ex-Reka AI, Microsoft). Adviser: Matt Clifford — [TNW](https://thenextweb.com/news/inherent-ai-50-million-seed-deepmind-faraday-science); [The AI Insider, 2026-08-27](https://theaiinsider.tech/2026/08/27/london-startup-inherent-says-small-ai-agent-faraday-outperformed-larger-rivals-on-scientific-replication/)
- Funding: $50M seed, co-led by Index Ventures and Radical Ventures, with NVentures (Nvidia), Ex/Ante, Metaplanet, Macroscopic and Mythos participating. Valuation: unknown. Total: $50M — [TNW](https://thenextweb.com/news/inherent-ai-50-million-seed-deepmind-faraday-science)
- Headcount: about 12 (Aug 2026), targeting 20-25 by year-end 2026 — [The AI Insider, 2026-08-27](https://theaiinsider.tech/2026/08/27/london-startup-inherent-says-small-ai-agent-faraday-outperformed-larger-rivals-on-scientific-replication/)
- Revenue: unknown (appears pre-revenue).
- Outputs: Faraday agent (Aug 2026), built on a 27B Qwen 3.6 base. One report says it uses GPT-5.5 Codex for coding — [The AI Insider](https://theaiinsider.tech/2026/08/27/london-startup-inherent-says-small-ai-agent-faraday-outperformed-larger-rivals-on-scientific-replication/); [WebProNews](https://www.webpronews.com/deepmind-alumni-bet-small-ai-agent-can-outthink-giants-in-science/)
- RSI claims [SR]: agents are "designed to improve themselves iteratively" on hard scientific problems. The agents are RL-trained for research judgment, with paper replication as the training task. Inherent claims Faraday beats Claude Opus 4.8 and GPT-5.5 at replicating published findings (some reports say "AI research papers"). No numbers were published and the benchmark is unnamed — [The AI Insider](https://theaiinsider.tech/2026/08/27/london-startup-inherent-says-small-ai-agent-faraday-outperformed-larger-rivals-on-scientific-replication/); [AIWeekly](https://aiweekly.co/alerts/inherent-says-faraday-tops-claude-gpt-55-at-paper-replication)
- AI-improving-AI? Mostly no. The goal is "AI-native science" (fundamental science). Replicating AI papers is adjacent to AI R&D, but there is no claim that Faraday trains its successor.
- Generation-over-generation: none (first model).
- Verification: none. TNW says success "will take years to evaluate" — [TNW](https://thenextweb.com/news/inherent-ai-50-million-seed-deepmind-faraday-science)
- Compute: NVentures is an investor, but no compute deal was disclosed.
- Red flags: headline benchmark has no scores, no named benchmark and no independent evaluator.

#### 3. Disarray
- Founded: unknown. HQ: unknown.
- Founders: Doris Xin (co-founder and CEO; PhD from UC Berkeley RISELab; ML engineer at LinkedIn and Databricks). Other founders: unknown — [Techstrong.ai author bio](https://techstrong.ai/author/doris-xin-co-founder-and-ceo-disarray/)
- Funding: no funding announcement found. An F4 Fund portfolio page exists but could not be fetched (403), and the amount is unknown — [f4.fund](https://f4.fund/startups/disarray)
- Headcount: unknown. Revenue: unknown. The product turns proprietary data into production ML models, "with humans in the loop where it matters" [AGG] — [startup-seeker](https://startup-seeker.com/company/disarray~ai)
- Outputs: MLE-bench leaderboard entry (dated 2026-02-03). The Disarray ensemble (Claude Opus 4.5, Claude Sonnet 4.5, GPT-5.2-Codex, Gemini-3-Pro-Preview) scored 77.78% overall medal rate and 90.91% on the Low split, with 24h runs. It is listed as SOTA — [OpenAI MLE-bench GitHub](https://github.com/openai/mle-bench); [Steel.dev leaderboard registry](https://leaderboard.steel.dev/registry/benchmarks/mle-bench)
- RSI claims [SR]: building "a harness for AI research agents that enables long-horizon autonomy and RSI" — [Techstrong.ai](https://techstrong.ai/author/doris-xin-co-founder-and-ceo-disarray/). First use case: autonomous ML model development.
- AI-improving-AI? Yes, narrowly. It automates ML engineering (Kaggle-style model building), and MLE-bench is a standard proxy for AI R&D automation. It does not build frontier models.
- Generation-over-generation: unknown.
- Verification: partial [IV-ish]. MLE-bench is OpenAI's benchmark and its leaderboard lists the result, but Disarray submitted it. I found no third-party rerun.
- Red flags: stealthy (no funding or team data), the system is an ensemble of frontier models rather than its own models, and the score reflects ML engineering, not research.

#### 4. Deep Cogito
- Founded: 2024. HQ: unknown in fetched sources (San Francisco per general coverage, unverified). Founders: Drishan Arora and Dhruv Malhotra, both ex-Google (SiliconANGLE spells it "Malrana") — [SiliconANGLE, 2026-08-26](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/)
- Funding: Seed of $13M (Aug 2025) [AGG, Dealroom] — [Dealroom](https://dealroom.co/companies/deep-cogito/). Series A of $43M (2026-08-26), led by TQ Ventures, with Benchmark, Nexus, Atreides, South Park Commons and Zscaler — [SiliconANGLE](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/); [Nasdaq press release](https://www.nasdaq.com/press-release/deep-cogito-raises-43m-series-advance-post-training-engine-frontier-intelligence-2026) (fetch timed out). Total ">$56M". A Nov 2026 SEC Form D shows $58,728,177 sold of an $86M round, which conflicts with the headline figure — [FourWeekMBA](https://fourweekmba.com/ai-deep-cogito-has-sold-58-7m-of-an-86m-round-filing-shows/). Valuation $172M [AGG, Dealroom, single source].
- Headcount: unknown.
- Revenue/customers: enterprise post-training platform. Zscaler is a named user. Revenue: unknown — [SiliconANGLE](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/)
- Outputs: Cogito open-weight LLM family (Apr 2025). Cogito v2.1 671B (Nov 2025), which the company called "ahead of any other U.S. open model" [SR], with lower token usage than comparable reasoners [SR] — [SiliconANGLE](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/)
- RSI claims [SR]: the stated goal is AI that autonomously improves itself. The IDA technique amplifies inference compute and then distills the gains back into parameters. This is an amplify-then-distill self-improvement loop, combined with RL and process supervision — [SiliconANGLE](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/). Percentage of the loop automated and loop counts: unknown.
- AI-improving-AI? Yes. The model's own reasoning traces improve its weights. That is a classic narrow self-improvement loop, but humans still run research and training.
- Generation-over-generation: v1 (Apr 2025) → v2 → v2.1 (Nov 2025) shows successive releases, but I found no quantified gen-over-gen cost or speed curve in this pass.
- Verification: open weights allow third-party evals, but I found no specific independent evaluation in this pass.
- Red flags: round-size discrepancy (Form D vs press), and "self-improving" is marketing framing for a fairly standard distillation and RL pipeline.

#### 5. Noeri
- Founded: May 2026. HQ: Palo Alto, plus a Zurich office — [GeekWire, 2026-11](https://geekwire.com/2026/former-uw-ai-researchers-yejin-choi-and-carlos-guestrin-raise-110m-for-ai-startup-noeri)
- Founders: Yejin Choi (co-CEO; MacArthur Fellow; Ai2, Nvidia distinguished scientist, Stanford) and Carlos Guestrin (co-CEO; XGBoost, Turi founder, led Apple's central ML org, Stanford) — [GeekWire](https://geekwire.com/2026/former-uw-ai-researchers-yejin-choi-and-carlos-guestrin-raise-110m-for-ai-startup-noeri)
- Funding: $110M (reported 2026-11-16 by Bloomberg), led by Menlo Ventures, with Madrona, Kindred, Wing, NEA, Nvidia, Cisco Investments and Snowflake. Valuation undisclosed. Total $110M — [GeekWire](https://geekwire.com/2026/former-uw-ai-researchers-yejin-choi-and-carlos-guestrin-raise-110m-for-ai-startup-noeri); [SiliconANGLE, 2026-11-16](https://siliconangle.com/2026/11/16/noeri-raises-110m-to-help-companies-build-living-ai-systems-that-self-improve-over-time/)
- Headcount: undisclosed. Revenue: unknown. As of Nov 2026 the website had only a contact form, with no pricing or waitlist — [tooldirectory.ai](https://tooldirectory.ai/tools/noeri)
- RSI claims [SR]: "living" AI that self-improves on the job. The loop rewrites instructions, tools, model routing, evals and sometimes the models themselves. Every change goes to a human as a reviewable PR — [GeekWire](https://geekwire.com/2026/former-uw-ai-researchers-yejin-choi-and-carlos-guestrin-raise-110m-for-ai-startup-noeri). Guestrin said on a podcast that the loop (TTT Discovery on GPT-OSS 120B) beat the 5th-place human at 10 iterations and the top human at 50 iterations on a GPU kernel contest (the "Trike"/TriMul kernel used in AlphaFold 3) — [StartupHub, 2026-12-16](https://www.startuphub.ai/ai-news/ai-research/2026/noeri-loop-beats-top-human-at-gpu-kernel-task) (403 on direct fetch; summary via search). Choi also claimed a small model beat GPT-5 on a Stanford lab's research needs, with no figures [SR].
- AI-improving-AI? Partly. GPU-kernel optimization and harness or model rewriting are AI-infrastructure improvement, but the commercial focus is enterprise workflow adaptation, with humans approving each change.
- Generation-over-generation: iteration curve (10→25→50) only, as reported by the founder.
- Verification: none. The kernel-contest claim rests on Guestrin's own description.
- Red flags: no product publicly available, no published benchmark, and the key result comes from a podcast.

#### 6. Sakana AI: RSI Lab, Darwin Gödel Machine, AI Scientist
- Founded: 2023 (Tokyo). HQ: Tokyo. Founders: David Ha, Llion Jones (Transformer co-author) and Ren Ito, per general coverage. Founding names were not re-verified in this pass, so treat them as unverified. RSI Lab chief scientific adviser: Jürgen Schmidhuber (joined Sep 2026) — [sakana.ai/rsi-lab](https://sakana.ai/rsi-lab/)
- Funding: Series B of ¥20B (~$135M) at $2.65B post-money (2025-11-17) — [TechCrunch](https://techcrunch.com/2025/11/17/sakana-ai-raises-135m-series-b-at-a-2-65b-valuation-to-continue-building-ai-models-for-japan). Sakana's page (updated 2026-04-09) says ~¥32B (~$200M) at ~¥432B (~$2.7B) — [sakana.ai/series-b](https://sakana.ai/series-b/). There were undisclosed corporate rounds in Jan and Feb 2026 (incl. Citi) [AGG] — [CB Insights](https://www.cbinsights.com/company/sakana/financials). Total raised estimates range from $228M to $479M [AGG, conflicting].
- Headcount: 218 [AGG, Contrary] to 280 (Tracxn, as of 2026-10-31) — [Contrary](https://research2.contrary.com/company/sakana-ai/quick-facts); [Tracxn](https://tracxn.com/d/companies/sakana/__Rxr2r3OKVsnvG1iZDZfSuo_0DuLgIoPwG_c5RX-eMWw)
- Revenue: unknown in this pass. Sakana does applied work for Japanese enterprises and banks.
- Outputs: DiscoPOP (2024), an LLM-invented preference-optimization algorithm. Darwin Gödel Machine (2025, with UBC), self-modifying coding agent. ShinkaEvolve (2025). ALE-Agent (2025; 1st of 804 humans in AtCoder Heuristic Contest 058). Digital Red Queen (2026, with MIT). The AI Scientist (published in Nature 2026-03-26). RSI Lab (announced ~June 2026) — [sakana.ai/rsi-lab](https://sakana.ai/rsi-lab/); [WinBuzzer, 2026-06-07](https://winbuzzer.com/2026/06/07/sakana-ai-opens-lab-to-test-ai-that-cuts-compute-needs-xcxwbn/)
- RSI claims [SR]: the lab's mission is "redesigning the AI development process itself using AI". DGM "more than doubled" its SWE-bench baseline, a +30pp absolute gain [SR, paper]. Planned: agents that write, benchmark and verify their own foundation-model architectures. Sakana explicitly does not claim current models can reinvent themselves at full scale — [sakana.ai/rsi-lab](https://sakana.ai/rsi-lab/); [The Decoder](https://the-decoder.com/sakana-ai-bets-ai-that-improves-itself-can-break-the-compute-arms-race-of-frontier-labs/)
- AI-improving-AI? Yes. DGM and DiscoPOP are direct AI-improves-AI-algorithm results, and the RSI Lab is explicitly dedicated to it.
- Generation-over-generation: DGM's archive of self-modified agents improves over iterations (paper result). No company-level evidence of model generations getting cheaper.
- Verification: The AI Scientist passed Nature peer review (2026-03-26) [IV of publication, not of autonomy]. The ALE-Agent contest placement was externally scored [IV]. DGM is an arXiv paper with open code. In 2025 Sakana retracted an earlier AI CUDA Engineer speedup claim after outside critics found reward hacking, though this was not re-checked in this pass.
- Hiring: RSI Lab is recruiting "Frontier Research Scientists" and "Advanced Core Engineers", with relocation to Tokyo — [sakana.ai/rsi-lab](https://sakana.ai/rsi-lab/)
- Red flags: large headcount (~200+) means its capital efficiency is not "lean". The RSI work is research demos, not a product loop.

#### 7. Intology: Zochi and Locus
- Founded: unknown. HQ: unknown. Founders: unknown in this pass.
- Funding: $8.0M total, last round a seed in Jan 2025 [AGG, single source] — [PremierAlts](https://www.premieralts.com/companies/intology/funding-history). No 2026 round found.
- Headcount: unknown. Revenue: Intology claims Locus-trained models are "already in production, serving millions of users" (product unnamed) [SR] — [explainx.ai, 2026-08-04](https://explainx.ai/blog/intology-locus-automated-post-training-beats-qwen3-august-2026)
- Outputs: Zochi paper accepted at ACL 2025 main conference — [LessWrong](https://www.lesswrong.com/posts/LtsgfGsXpiLTSGpaW/zochi-publishes-a-paper). Locus (Nov 2025), billed as "first AI system to outperform human experts at AI R&D" [SR]. Locus post-training of Qwen3 base (2026-08-03 X thread) beat the human-tuned Qwen3 1.7B Instruct. PostTrainBench score of 44.7%, which one outlet says roughly doubles the March SOTA in five months [SR/AGG]. Molecule property prediction ~19% lower error vs Claude Code [SR] — [explainx.ai](https://explainx.ai/blog/intology-locus-automated-post-training-beats-qwen3-august-2026); [aichatdaily](https://www.aichatdaily.com/ai-models/intology-s-locus-beats-human-baseline-posttrainbench-signaling); [FourWeekMBA](https://fourweekmba.com/ai-intologys-locus-cuts-molecule-error-19-vs-claude-code/)
- RSI claims [SR]: Locus automates the full post-training pipeline: instruction tuning, RLHF and preference optimization, reward design, data curation and weighting, hyperparameters, and eval cycles. Framing: "the models are improving the models" — [explainx.ai](https://explainx.ai/blog/intology-locus-automated-post-training-beats-qwen3-august-2026)
- AI-improving-AI? Yes. This is the most direct "AI does AI R&D" claim in this tier, because a model post-trains other models to beat human-tuned baselines.
- Generation-over-generation: Zochi (2025) → Locus (Nov 2025) → Locus post-training (Aug 2026) is a progression of systems. No evidence that Locus improves Locus.
- Verification: The ACL 2025 acceptance is external [IV], but Intology manually verified the code, fixed errors and wrote the rebuttal itself [SR disclosure] — [search summary of Intology statement](https://www.lesswrong.com/posts/LtsgfGsXpiLTSGpaW/zochi-publishes-a-paper). The Locus claims are not independently verified, and X commenters asked for real-world tests — [explainx.ai](https://explainx.ai/blog/intology-locus-automated-post-training-beats-qwen3-august-2026)
- Red flags: very little is known about the company (team, funding), and claims arrive via X threads.

#### 8. Weco AI: AIDE / AIDE²
- Founded/incorporated: 2023. HQ: unknown (London per general coverage, unverified). Founders: Zhengyao Jiang (CEO) and Yuxiang Wu (CTO) — [ai.engineer org page](https://ai.engineer/orgs/weco-ai)
- Funding: $8M seed (2025-07-30), led by Golden Ventures, with Third Kind, BoxGroup and Founder Collective. Valuation: unknown — [Caplight](https://www.caplight.com/company/weco); [Signalbase](https://www.trysignalbase.com/news/funding/weco-ai-secures-8m-seed-round-to-transform-machine-learning-with-ai-assistance)
- Headcount: unknown. Revenue: has paying customers (Vardera fraud-detection case study: F1 +17.7%, precision +18.9%) [SR] — [ai.engineer](https://ai.engineer/orgs/weco-ai)
- Outputs: AIDE (tree search over ML programs; used as the baseline scaffold in OpenAI's MLE-bench paper) — [MLE-bench paper](https://arxiv.org/pdf/2410.07095). AIDE² (2026), an experimental RSI system whose outer loop rewrites the inner research agent under fixed eval budgets. "Parameter Golf with AutoResearch" talk at AI Engineer World's Fair 2026 — [ai.engineer](https://ai.engineer/orgs/weco-ai)
- RSI claims [SR]: AIDE² is described as producing "first evidence" of recursive self-improvement, but the evidence was not available on the fetched page.
- AI-improving-AI? Yes. AIDE optimizes ML code and models, and AIDE² improves the agent itself (agent-level self-modification, similar to DGM).
- Verification: OpenAI's adoption of AIDE as the MLE-bench scaffold is a strong third-party signal [IV]. AIDE² claims are unverified.
- Red flags: small raise, and the AIDE² evidence was not located.

#### 9. Poetiq
- Founded: June 2025. Founders: Shumeet Baluja and Ian Fischer (co-CEOs, ex-Google DeepMind) — [Built In, 2026-01-30](https://builtin.com/articles/ai-meta-system-developer-poetiq-raises-45m-20260130)
- Funding: $45.8M seed (2026-01-30), led by FYRFLY and Surface Ventures, with YC, 468 Capital, Operator Collective, Hico and Neuron. Valuation: $183M [AGG, Dealroom] vs undisclosed (Puck) — [SiliconANGLE](https://siliconangle.com/2026/01/30/poetiq-nabs-45-8m-seed-funding-llm-enhancing-meta-system/); [Dealroom](https://dealroom.co/companies/poetiq/)
- Headcount: 6 (Jan 2026) — [Puck, Jan 2026](https://puck.news/ai/2026/1/how-poetiqs-six-person-team-beat-google-at-ai)
- Revenue: unknown. The offering lets clients supply a problem plus a few hundred examples.
- Outputs: ARC-AGI-2. In early Dec 2025 it topped Gemini 3 Deep Think on the semi-private set at half the cost per task. It then reported 75% on the public eval set using GPT-5.2, about 16pp above the prior SOTA [SR for public set] — [Built In](https://builtin.com/articles/ai-meta-system-developer-poetiq-raises-45m-20260130); [CB Insights](https://www.cbinsights.com/company/poetiq)
- RSI claims [SR]: "used recursive self-improvement" to build its ARC-AGI agents. The meta-system generates an agent per problem and then improves that agent's accuracy and cost — [Built In](https://builtin.com/articles/ai-meta-system-developer-poetiq-raises-45m-20260130)
- AI-improving-AI? Yes. It improves AI systems (harnesses and agents on top of frontier LLMs), but not model weights.
- Verification: ARC Prize semi-private set results are verified by the ARC Prize Foundation [IV, per the "semi-private" framing]. Public-set results are self-run.
- Red flags: benchmark-specific gains can be erased by base-model upgrades — [simplify.jobs](https://simplify.jobs/c/Poetiq). The company depends on others' models.

#### 10. Autoscience Institute: Carl / Mira
- Founded: 2024. HQ: San Mateo. Headcount: 6 vs 11-50 (conflicting) [AGG] — [search summary](https://rywalker.com/research/autoscience); [Dealroom](https://dealroom.co/companies/autoscience-institute/)
- Funding: $14M seed (2026-03-18/19), led by General Catalyst, with Toyota Ventures, Perplexity Fund, MaC and S32. Valuation $50-100M [AGG estimate] — [BusinessWire, 2026-03-18](https://www.businesswire.com/news/home/20260318760407/en); [SiliconANGLE, 2026-03-19](https://siliconangle.com/2026/03/19/autoscience-builds-automated-research-lab-machine-learning-models-14m/)
- Revenue: serving "a select group of Fortune 500 and large private companies" training specialized models [SR]. Mira is in early access with no public pricing.
- Outputs: Carl paper accepted at an ICLR 2025 workshop "with only minor human edits" [SR] — [R&D World](https://www.rdworldonline.com/startup-autoscience-says-its-ai-agent-carl-just-wrote-the-first-academically-peer-reviewed-paper/)
- AI-improving-AI? Yes, partially. It automates ML research for enterprise model training.
- Critique: a UC San Diego professor objected that AI-scientist papers use peer review as unconsented human evaluation — [search summary](https://www.rdworldonline.com/startup-autoscience-says-its-ai-agent-carl-just-wrote-the-first-academically-peer-reviewed-paper/)
- Red flags: a workshop paper is a weak signal, and headcount data conflicts.

#### 11. Edison Scientific (FutureHouse spin-out): Kosmos
- Funding: $70M seed at ~$250M valuation (Dec 2025), co-led by Spark Capital and Triatomic (ZoomInfo names Striker as lead, which conflicts) — [SiliconANGLE, 2025-12-18](https://siliconangle.com/2025/12/18/edison-scientific-raises-70m-build-autonomous-ai-scientists-research). No 2026 round found.
- Outputs: Kosmos, where one run reads ~1,500 papers and writes ~42,000 lines of code, which the company describes as "6 months of work in 12 hours" [SR]. Nvidia case study on scaling Kosmos with Nemotron (Mar 2026).
- AI-improving-AI? No. It applies AI to biology and scientific discovery. Domain science, not RSI.

#### 12. Lila Sciences
- Funding: $115M extension at >$1.3B valuation (Oct 2025, with Nvidia) — [Reuters via Yahoo](https://finance.yahoo.com/news/exclusive-ai-lab-lila-sciences-101645837.html). Total ~$550M. In talks for ~$2B at ~$8.5B pre-money (June 2026, not confirmed closed) — [Bloomberg Law](https://news.bloomberglaw.com/private-equity/lila-sciences-said-in-talks-for-funds-at-8-5-billion-valuation)
- AI-improving-AI? No. "Scientific superintelligence" with autonomous wet labs, applied to life and materials science.

#### 13. Periodic Labs
- Funding: $300M (2025) per CB Insights. Reported talks at ~$7.5B (May 2026), with a tear sheet claiming >$1.1B total [AGG, conflicting] — [CB Insights](https://www.cbinsights.com/company/periodic-labs/financials); [SVIC tear sheet](https://siliconvalleyinvestclub.com/es/companies/periodic/)
- AI-improving-AI? No. AI for physical science (materials). Domain science, not RSI.

#### 14. Excluded or not covered
- Recursive Superintelligence ($650M, May 2026) and Ineffable Intelligence ($1.1B at $5.1B, Apr 2026) were mentioned in context. They are first-tier and out of scope here — [SiliconANGLE](https://siliconangle.com/2026/08/26/deep-cogito-raises-43m-to-develop-self-improving-ai-models/)

### Inferences
- Suggested RSI tiering for this cohort (AI-improving-AI only):
  - **Partial RSI, strongest evidence:** Intology (full post-training automation beating a human-tuned release), Sakana (DGM self-modification plus Nature-published AI Scientist plus a dedicated lab), Disarray (top MLE-bench score on OpenAI's leaderboard).
  - **Partial RSI, harness/agent-level:** Weco (AIDE²), Poetiq (meta-system with ARC Prize-verified results), Noeri (harness/model rewriting with human PR approval).
  - **Weak, tooling for model training:** Adaption (AutoScientist fine-tuning), Deep Cogito (amplify-then-distill post-training), Autoscience (ML research agent for enterprises).
  - **Not RSI, AI-for-science:** Inherent, Edison, Lila, Periodic. Inherent could move up if Faraday's paper-replication skill is pointed at AI research.
- Capital-leverage outliers (Lean-AI-style): Poetiq ($45.8M / 6 people ≈ $7.6M per head) and Inherent ($50M / ~12 ≈ $4.2M per head) are extremely lean. Sakana (~$200M+ / 218-280 people) is not.
- A recurring pattern is that "self-improving" usually means agent/harness self-modification or task-specific post-training, not a model training its own successor. No company in this tier shows gen-over-gen evidence that a cheaper or faster successor model was produced mainly by AI.
- Verifiability scoring can use objective anchors. These are the externally hosted results: MLE-bench (Disarray; also Weco's AIDE as scaffold), ARC Prize semi-private (Poetiq), the AtCoder contest (Sakana ALE-Agent), Nature and ACL peer review (Sakana, Intology), and open weights (Deep Cogito). Everything else should take the self-report penalty.

### Gaps
- Disarray: funding amount, founding date, HQ, team size. The F4 Fund page returned 403.
- Intology: founders, HQ, headcount, and any 2026 funding. Exact Locus PostTrainBench numbers and the 1.7B comparison scores (Intology's primary blog and X thread were not fetched).
- Adaption: headcount, HQ, verified valuation, the primary source for the 48%→64% figure.
- Deep Cogito: HQ, headcount, independent benchmark evals of v2.1, reconciliation of the Form D figure with the $43M round. The Nasdaq press release timed out.
- Noeri: headcount, verified kernel-contest results (StartupHub returned 403).
- Weco: AIDE² paper or blog evidence, headcount, HQ.
- Sakana: founder names and HQ details not re-verified this pass, revenue, RSI Lab size and budget. The 2025 AI CUDA Engineer retraction was cited from memory and needs a source.
- Revenue/ARR is unknown for essentially every company here. Hiring-page scraping (LinkedIn, careers pages) was not done.
- Periodic Labs and Lila founders and outputs were not researched in depth because they are domain-science companies outside the RSI definition.
