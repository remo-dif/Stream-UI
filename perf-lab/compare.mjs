import { group, metrics, primary, readRows, show } from "./results.mjs";

const [left, right] = process.argv.slice(2);
if (!left || !right) throw new Error("Usage: npm run compare -- <folderA> <folderB>");
const [a, b] = await Promise.all([readRows(left), readRows(right)]).then((runs) => runs.map(group));
console.log("| Scenario | Metric | A median | B median | B − A | Result |");
console.log("|---|---|---|---|---|---|");
for (const name of new Set([...a.keys(), ...b.keys()])) {
  const first = metrics(a.get(name) ?? []);
  const second = metrics(b.get(name) ?? []);
  for (const key of primary) {
    const x = first[key];
    const y = second[key];
    const result = !x || !y ? "unavailable"
      : x.max < y.min || y.max < x.min ? "clear (no overlap)" : "inconclusive (overlap)";
    console.log("| " + [name, key, show(x?.median), show(y?.median),
      show(y?.median - x?.median), result].join(" | ") + " |");
  }
}
