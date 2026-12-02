"use strict";
Dashboard.register({
  id: "run-tree",
  title: "Run tree",
  lab: "Lab 1",
  render(ctx, el) {
    const L = ctx.lib;
    const byId = new Map(ctx.runs.map((run) => [run.id, run]));
    const children = new Map();
    for (const run of ctx.runs) {
      const parent = byId.has(run.parent) ? run.parent : null;
      if (!children.has(parent)) children.set(parent, []);
      children.get(parent).push(run);
    }
    const rows = [];
    const visited = new Set();
    function visit(run, depth) {
      if (visited.has(run.id)) return;
      visited.add(run.id);
      rows.push({ run, depth });
      for (const child of children.get(run.id) || []) visit(child, depth + 1);
    }
    for (const run of children.get(null) || []) visit(run, 0);
    for (const run of ctx.runs) visit(run, 0);
    el.append(L.table({
      caption: "Runs by parent",
      rows,
      empty: "No runs yet.",
      rowKey: (row) => row.run.id,
      selected: ctx.run && ctx.run.id,
      onRowClick: ctx.select ? (row) => ctx.select(row.run.id) : undefined,
      columns: [
        { label: "Run", key: "run", fmt: (run, row) => L.el("span", {
          style: "padding-inline-start: " + row.depth + "em",
          text: (row.depth ? "↳ " : "") + run.id + (run.id === ctx.kept ? " (kept)" : ""),
        }) },
        { label: "Parent", key: "run", fmt: (run) => run.parent || "none" },
        { label: "Change", key: "run", fmt: L.changeText },
      ],
    }));
  },
});
