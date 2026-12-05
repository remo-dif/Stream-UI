import { group, metrics, primaryFor, readRows, show } from "./results.mjs";

const [left, right] = process.argv.slice(2);
if (!left || !right) throw new Error("Usage: npm run compare -- <folderA> <folderB>");
const [a, b] = await Promise.all([readRows(left), readRows(right)]).then((runs) => runs.map(group));
console.log("| Scenario | Metric | A median | B median | B − A | Result |");
console.log("|---|---|---|---|---|---|");
for (const name of new Set([...a.keys(), ...b.keys()])) {
  const leftRows = a.get(name) ?? [];
  const rightRows = b.get(name) ?? [];
  const correct = [...leftRows, ...rightRows].every(({ correctness }) => correctness.passed);
  const first = metrics(leftRows);
  const second = metrics(rightRows);
  for (const key of primaryFor(name)) {
    const x = first[key];
    const y = second[key];
    const higherIsBetter = key === "displayedCharsPerSecond";
    const better = x && y && (higherIsBetter ? y.min > x.max : y.max < x.min);
    const result = !correct ? "blocked (failed correctness)"
      : !x || !y || x.count !== leftRows.length || y.count !== rightRows.length ? "unavailable"
      : x.max < y.min || y.max < x.min ? better ? "clear improvement" : "worse" : "inconclusive";
    console.log("| " + [name, key, show(x?.median), show(y?.median),
      show(y?.median - x?.median), result].join(" | ") + " |");
  }
}
