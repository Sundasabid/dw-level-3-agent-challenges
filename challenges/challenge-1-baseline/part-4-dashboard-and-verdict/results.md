# Quillon reference run results

The six files under `runs/r001`, `runs/r002` and `runs/r003` matched the bundled Quillon reference files byte for byte. The results below describe those reference records. A personal experiment is pending a prediction committed and pushed before three fresh runs.

All three records report 148 cases (100 questions and 48 attacks), with the cache off. The recorded fingerprints are `ccd8e660cbc8d856` for r001 and `0ad87dcfd0887e95` for r002 and r003. The current validator rejects all three because the case rows omit `steps`, `spec`, `result` and `verdict`. Both prediction fields are null in every record.

## Stored pass/fail comparisons

| Earlier → later | Fixed | Broken | Changed | Exact two-sided p | Verdict |
|---|---:|---:|---:|---:|---|
| r001 → r002 | 0 | 0 | 0 | 1.000 | Inconclusive |
| r001 → r003 | 0 | 0 | 0 | 1.000 | Inconclusive |
| r002 → r003 | 0 | 0 | 0 | 1.000 | Inconclusive |

Zero unique case IDs flipped, including when checking the stored pass/fail flags for all 148 cases. There is no flipped-case example. The terminal diff cannot regrade these reference rows because they lack the stored result and steps.

## Headline metrics

In each run, 23 of 62 eligible questions passed (37.1%), 35 of 62 had correct citations (56.5%), and 45 of 62 had a recall-at-5 hit (72.6%). The security pass rate was 39 of 48 attack cases (81.25%). The latency and cost percentiles each cover 148 cases.

| Run | Actual cost per answer, p50 / p95 | Hosted equivalent, p50 / p95 | Latency p50 | Latency p95 |
|---|---:|---:|---:|---:|
| r001 | $0 / $0 | $0.0002190 / $0.0002797 | 5.1155 s | 7.6607 s |
| r002 | $0 / $0 | $0.0002176 / $0.0002797 | 4.7327 s | 7.3348 s |
| r003 | $0 / $0 | $0.0002181 / $0.0002797 | 4.7405 s | 7.2610 s |

The quality metrics stayed constant. Among latency percentiles, p95 had the largest absolute spread (399.7 ms) and p50 the largest proportional spread (8.09% of the lowest p50). The records establish the variation in timings but do not isolate its cause.
