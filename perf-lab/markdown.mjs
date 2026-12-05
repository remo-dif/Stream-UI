import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import highlighter from "react-syntax-highlighter";

const components = {
  code({ className, children, node: _node, ...properties }) {
    const language = /language-(\w+)/.exec(className || "")?.[1];
    if (!language) return createElement("code", { ...properties, className }, children);
    return createElement(highlighter.Prism, { language, PreTag: "div" }, String(children).replace(/\n$/, ""));
  },
};

export function expectedHtml(text) {
  return renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm], components }, text));
}
