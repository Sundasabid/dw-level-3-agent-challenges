# Lab log

One entry per lab: what you predicted, what you ran, what the numbers said.

## Lab 1 · Quillon reference review

Question under study — how often do verdicts flip across three full runs with the same settings?

The local files for r001, r002 and r003 are copies of the bundled Quillon references. They report local Qwen3 4B Instruct, temperature 0.2, BM25, top-k 5 and cache off. Their fingerprints differ and the current validator rejects the case-row format. No pre-run prediction is recorded. The keep command marked reference r001 in the repository.

The reference baseline answered 23 of 62 eligible questions. Across the three reference runs, 0 unique cases changed verdict, and r002 versus r001 was inconclusive (exact p = 1). For r001, local cost per answer was $0 (hosted-equivalent median $0.0002190) and p95 latency was 7.6607 s. These figures describe the reference review. The personal experiment and first-person entry remain pending.

[Reference calculations](challenges/challenge-1-baseline/part-4-dashboard-and-verdict/results.md)
