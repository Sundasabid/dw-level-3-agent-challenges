"use strict";
Dashboard.register({
  id: "diff",
  title: "Per-change diff and verdict",
  lab: "Lab 1",
  render(ctx, el) {
    const L = ctx.lib;
    if (!ctx.run || !ctx.base) {
      el.append(L.note("Select a run and a comparison run."));
      return;
    }
    const eligible = (c) => L.isAnswerable(c) && L.passedOf(c) !== null;
    const previous = new Map(ctx.baseCases.filter(eligible).map((c) => [c.id, L.passedOf(c)]));
    const flips = [];
    let fixed = 0;
    let broken = 0;
    for (const c of ctx.cases.filter(eligible)) {
      const before = previous.get(c.id);
      const after = L.passedOf(c);
      if (before === undefined || before === after) continue;
      if (after) fixed++;
      else broken++;
      flips.push({ id: c.id, change: after ? "Fixed" : "Broken", failure: c.failure_type || "" });
    }
    const p = L.signTest(fixed, broken);
    const verdict = p >= 0.05 ? "inconclusive"
      : fixed > broken ? "evidence of improvement on this set" : "evidence of harm";
    el.append(L.table({
      caption: ctx.run.id + " compared with " + ctx.base.id,
      columns: [{ label: "Measure", key: "label" }, { label: "Value", key: "value", num: true }],
      rows: [
        { label: "Fixed", value: fixed },
        { label: "Broken", value: broken },
        { label: "Sign test p", value: p.toFixed(3) },
      ],
    }));
    el.append(L.note("Verdict: " + verdict));
    el.append(L.table({
      caption: "Cases whose verdict changed",
      columns: [
        { label: "Case", key: "id" },
        { label: "Change", key: "change" },
        { label: "Current failure type", key: "failure" },
      ],
      rows: flips,
      empty: "No eligible cases changed.",
    }));
  },
});
