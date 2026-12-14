import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import refractor from "refractor";

export function installMicroBenchmark(components, replay = false) {
  const processor = unified().use(remarkParse).use(remarkGfm);
  const element = document.getElementById("target");
  const root = createRoot(element);
  const time = (fn) => {
    const start = performance.now();
    fn();
    return performance.now() - start;
  };
  window.runMicroBenchmark = (tokens) => {
    const full = tokens.join("");
    const blocks = processor.parse(full).children.filter(({ type }) => type === "code").slice(0, 12);
    if (blocks.length !== 12 || blocks.some(({ lang }) => !refractor.registered(lang))) {
      throw new Error("Cannot benchmark all twelve registered code blocks");
    }
    const lengths = Array.from({ length: 20 }, (_, i) => Math.ceil((i + 1) * tokens.length / 20));
    const render = (component, textContent, isStreaming = true) => flushSync(() =>
      root.render(createElement(component, { textContent, isStreaming })));
    const stringFor = (length) => tokens.slice(0, length).join("");
    if (replay) {
      const highlight = refractor.highlight;
      const codes = [...new Set(blocks.map(({ lang, value }) => JSON.stringify([lang, value])))];
      const output = {};
      let calls;
      let step = 0;
      refractor.highlight = function (code, lang) {
        calls.get(JSON.stringify([lang, code]))?.push(step);
        return highlight.call(this, code, lang);
      };
      try {
        let baselineMarkup;
        const prefixes = [...lengths.map(stringFor), full];
        for (const [name, component] of Object.entries(components)) {
          calls = new Map(codes.map((code) => [code, []]));
          const markup = prefixes.map((text, index) => {
            step = index + 1;
            render(component, text, index < lengths.length);
            return element.innerHTML;
          });
          if (baselineMarkup && markup.some((html, i) => html !== baselineMarkup[i])) {
            throw new Error("Fence replay markup diverged");
          }
          baselineMarkup = markup;
          const trackedCalls = [...calls.values()];
          if (trackedCalls.some((steps) => !steps.length)) throw new Error("Missing registered fence calls");
          output[name] = trackedCalls;
        }
      } finally {
        refractor.highlight = highlight;
        root.unmount();
      }
      return { lengths, calls: output, markupMatches: Boolean(components.candidate) };
    }
    const output = lengths.map((length) => ({
      units: length, characters: stringFor(length).length,
      parseMs: [], referenceRenderMs: [], finalRenderMs: [],
    }));
    for (const component of Object.values(components)) render(component, full);
    processor.parse(full);
    for (let repeat = 0; repeat < 7; repeat++) {
      for (let j = 0; j < output.length; j++) {
        const row = output[(j * 7 + repeat * 3) % output.length];
        const text = stringFor(row.units);
        row.parseMs.push(time(() => processor.parse(text)));
        const order = repeat % 2 ? ["final", "reference"] : ["reference", "final"];
        for (const name of order) row[name + "RenderMs"].push(time(() => render(components[name], text)));
      }
    }
    render(components.reference, full, false);
    const before = element.innerHTML;
    render(components.final, full, false);
    if (element.innerHTML !== before) throw new Error("Completed message markup diverged");
    const highlightMs = blocks.map(({ lang, value }, i) => ({
      block: i + 1,
      language: lang,
      characters: value.length,
      samplesMs: Array.from({ length: 15 }, () => time(() => refractor.highlight(value, lang))),
    }));
    root.unmount();
    return { lengths: output, highlightMs, completedMarkupMatches: true };
  };
}
