"use client";

import { Children, useEffect, useRef, type ClipboardEvent, type ReactNode } from "react";

// Native MathML keeps formulas selectable, accessible and independent of a
// web font. KaTeX loads only for an expression that survives the price checks.
function InlineMath({ tex }: { tex: string }) {
  const target = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = target.current;
    if (!node) return;
    let disposed = false;
    void import("katex")
      .then(({ default: katex }) => {
        if (!disposed)
          katex.render(tex, node, {
            output: "mathml",
            displayMode: false,
            maxSize: 12,
            maxExpand: 100,
            strict: "error",
            throwOnError: true,
            trust: false,
          });
      })
      .catch(() => {
        if (!disposed) node.textContent = "$" + tex + "$";
      });
    return () => {
      disposed = true;
    };
  }, [tex]);
  return (
    <span dir="ltr" ref={target}>
      {"$" + tex + "$"}
    </span>
  );
}

function renderText(text: string) {
  const nodes: ReactNode[] = [];
  let start = 0;
  const pattern = /(?<![\\$\d])\$(?![\s$])([^$\n]{1,250}?)(?<!\s)\$(?![$\d])/gu;
  for (const match of text.matchAll(pattern)) {
    const tex = match[1];
    const price = /^\d[\d,.]*(?:\/[\p{L}]+|\s+[\p{L}]+.*)?$/u;
    if (price.test(tex) || !/[a-zA-Z\\^_+=*/<>-]/u.test(tex)) continue;
    nodes.push(text.slice(start, match.index), <InlineMath key={match.index} tex={tex} />);
    start = match.index + match[0].length;
  }
  if (!nodes.length) return text;
  nodes.push(text.slice(start));
  return nodes;
}

export function inlineMath(children: ReactNode) {
  return Children.map(children, (child) => (typeof child === "string" ? renderText(child) : child));
}

function plain(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (!(node instanceof Element)) return "";
  const body = Array.from(node.childNodes, plain).join("");
  if (node instanceof HTMLAnchorElement) return body + " (" + node.href + ")";
  if (node instanceof HTMLInputElement) return node.checked ? "[x]" : "[ ]";
  if (node instanceof HTMLLIElement) {
    const list = node.parentElement;
    const prefix =
      list instanceof HTMLOListElement
        ? list.start + Array.from(list.children).indexOf(node) + ". "
        : "- ";
    return prefix + body.trim() + "\n";
  }
  if (node.tagName === "BR") return "\n";
  if (node.tagName === "P" || node.tagName === "PRE") return body + "\n";
  return body;
}

// Copy only a selection from this rendered message. Keep the ancestors
// omitted by cloneContents for a partial selection inside a list or link.
export function copySelection(event: ClipboardEvent<HTMLDivElement>) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return;
  const range = selection.getRangeAt(0);
  if (!event.currentTarget.contains(range.commonAncestorContainer)) return;
  const box = selectionContents(range, event.currentTarget);
  const text = plain(box).trim();
  if (!text) return;
  event.clipboardData.setData("text/plain", text);
  event.clipboardData.setData("text/html", box.innerHTML);
  event.preventDefault();
}

function selectionContents(range: Range, root: HTMLElement) {
  const box = document.createElement("div");
  box.append(range.cloneContents());
  let ancestor = range.commonAncestorContainer;
  if (ancestor.nodeType === Node.TEXT_NODE && ancestor.parentNode) ancestor = ancestor.parentNode;
  while (ancestor instanceof Element && ancestor !== root) {
    const wrapper = ancestor.cloneNode(false) as Element;
    wrapper.append(...Array.from(box.childNodes));
    box.append(wrapper);
    ancestor = ancestor.parentElement ?? root;
  }
  const first =
    range.startContainer instanceof Element
      ? range.startContainer
      : range.startContainer.parentElement;
  const start = first?.closest("li");
  const list = start?.parentElement;
  const clone = box.querySelector("ol");
  if (start && list instanceof HTMLOListElement && clone) {
    clone.start = list.start + Array.from(list.children).indexOf(start);
  }
  box.querySelectorAll("img,button,script,style").forEach((el) => el.remove());
  for (const link of box.querySelectorAll("a")) {
    if (!/^https?:\/\//i.test(link.href)) link.replaceWith(...Array.from(link.childNodes));
  }
  return box;
}
