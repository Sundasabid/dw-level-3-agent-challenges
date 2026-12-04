# Lab 2 chunking prediction

Pack: Quillon. Baseline: kept run `r001` (fixed 400, overlap 0).

**Predicted screen winner:** fixed 400 with overlap 80. The extra shared text should keep facts and qualifiers together more often than the other cuts.

**Predicted full-run verdict:** inconclusive, with no clear evidence of improvement or harm; I expect the change to be reverted under the Lab 2 decision rule.

**Predicted overlap context cost:** about 70 extra context tokens per answer compared with fixed 400, overlap 0. This is roughly 4% of the baseline and within the 25% budget.

**Reference figures used:** the Part 1 README's Quillon screen table gives context fact recall of 53% for fixed 400 and 54% for overlap 80, with 1,716 and 1,786 context tokens per answer respectively (+70). The Part 2 README reports Quillon's overlap candidate as inconclusive, with a 4% context-token increase and a revert decision. The local kept `r001` baseline recorded 52.6% full-run context fact recall and 1,713 mean context tokens per answer. These are reference expectations, not screen results for this checkout.
