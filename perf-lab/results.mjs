import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

export const primary = ["firstTextMs", "displayedCharsPerSecond", "lastTextAfterServerMs", "blockingMs"];
export const metricNames = [...primary, "longTaskCount", "framesAbove50Ms", "heapBytes"];
export const eventNames = ["inputDelayMs", "processingMs", "presentationDelayMs", "durationMs"];
const inputMetrics = ["inputDurationP75Ms", "inputDurationMaxMs"];
const overview = [...primary, "longTaskCount", "framesAbove50Ms", ...inputMetrics];
const streaming = ["blockingMs", "longTaskCount", "framesAbove50Ms", "lastTextAfterServerMs"];
export function primaryFor(name) {
  if (name === "history-100") return ["firstTextMs", "blockingMs", "longTaskCount"];
  if (name === "type-while-streaming") return [...streaming, ...inputMetrics];
  if (name === "stream-code" || name === "stream-mixed-fast") return streaming;
  return overview.filter((key) => applicable(name, key));
}

function applicable(name, key) {
  if (inputMetrics.includes(key)) return name === "type-while-streaming";
  if (key === "lastTextAfterServerMs") return !["stop-midstream", "error-midstream"].includes(name);
  return true;
}

export function repetitionMetric(row, key) {
  if (!applicable(row.scenario.name, key)) return null;
  if (!inputMetrics.includes(key)) return row.metrics[key];
  const latency = distribution(row.inputEvents.map(({ durationMs }) => durationMs));
  return latency?.[key === "inputDurationP75Ms" ? "p75" : "max"] ?? null;
}
export const show = (value) => Number.isFinite(value) ? Number(value.toFixed(2)).toString() : "n/a";

export function distribution(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return {
    count: sorted.length,
    min: sorted[0],
    median: sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2,
    p75: sorted[Math.ceil(sorted.length * 0.75) - 1],
    max: sorted.at(-1),
  };
}

export function group(rows) {
  const groups = new Map();
  for (const row of rows) {
    const list = groups.get(row.scenario.name) ?? [];
    list.push(row);
    groups.set(row.scenario.name, list);
  }
  return groups;
}

export function metrics(rows) {
  const valid = rows.filter(({ correctness }) => correctness.passed);
  return Object.fromEntries([...metricNames, ...inputMetrics].map((name) =>
    [name, distribution(valid.map((row) => repetitionMetric(row, name)))]));
}

export function summary(rows) {
  const range = (stats) => stats ? `${show(stats.median)} [${show(stats.min)}, ${show(stats.max)}]` : "n/a";
  const groups = group(rows);
  const lines = [
    "# Measurement summary", "", "Values are median [min, max] for correct repetitions.", "",
    "| Scenario | Passed | " + overview.join(" | ") + " |",
    "|---|---|" + overview.map(() => "---|").join(""),
  ];
  for (const [name, repetitions] of groups) {
    const stats = metrics(repetitions);
    lines.push("| " + [name, repetitions.filter((row) => row.correctness.passed).length + "/" + repetitions.length,
      ...overview.map((key) => applicable(name, key) ? range(stats[key]) : "")].join(" | ") + " |");
  }
  for (const [name, repetitions] of groups) {
    lines.push("", "## " + name, "", "| Metric | Samples | Median | Min | p75 | Max |", "|---|---|---|---|---|---|");
    const validEvents = repetitions.filter((row) => row.correctness.passed).flatMap((row) => row.inputEvents);
    const stats = { ...metrics(repetitions), ...Object.fromEntries(eventNames.map((key) =>
      ["event." + key, distribution(validEvents.map((entry) => entry[key]))])) };
    for (const [key, value] of Object.entries(stats)) {
      if (!applicable(name, key)) continue;
      lines.push("| " + [key, value?.count ?? 0, show(value?.median), show(value?.min),
        show(value?.p75), show(value?.max)].join(" | ") + " |");
    }
    for (const row of repetitions.filter((entry) => !entry.correctness.passed)) {
      lines.push("", `Repetition ${row.repetition} failed correctness. See its raw JSON.`);
    }
  }
  return lines.join("\n") + "\n";
}

export async function readRows(folder) {
  const names = (await readdir(folder)).filter((name) => /(?:-\d\d|\.repetitions)\.json$/.test(name)).sort();
  if (!names.length) throw new Error("No repetitions in " + folder);
  return (await Promise.all(names.map(async (name) =>
    JSON.parse(await readFile(join(folder, name), "utf8"))))).flat();
}
