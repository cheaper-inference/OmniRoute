import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import LinkifiedText from "../../src/shared/components/LinkifiedText";

function render(text: string | null | undefined) {
  return renderToStaticMarkup(createElement(LinkifiedText, { text }));
}

test("missing and empty messages produce no markup", () => {
  for (const text of [null, undefined, ""]) assert.equal(render(text), "");
});

test("links keep their query strings and leave sentence punctuation in the message", () => {
  const urls = ["https://example.org/help?a=1&b=2", "http://example.org/faq"];
  const message = `Read (${urls[0]}), then visit ${urls[1]}!`;
  const fragment = JSDOM.fragment(render(message));
  assert.equal(fragment.textContent, message);
  const links = Array.from(fragment.querySelectorAll("a"));
  assert.deepEqual(
    links.map((link) => link.textContent),
    urls
  );
  assert.deepEqual(
    links.map((link) => link.getAttribute("href")),
    urls
  );
  for (const link of links) {
    assert.equal(link.target, "_blank");
    assert.ok(link.relList.contains("noopener"));
    assert.ok(link.relList.contains("noreferrer"));
  }
});

test("an incomplete URL stays plain text alongside a valid link", () => {
  const message = "Replace https:// with https://example.org/docs.";
  const fragment = JSDOM.fragment(render(message));
  assert.equal(fragment.textContent, message);
  assert.deepEqual(
    Array.from(fragment.querySelectorAll("a"), (link) => link.textContent),
    ["https://example.org/docs"]
  );
});
