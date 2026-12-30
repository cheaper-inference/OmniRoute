// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

import MediaProviderKindNav from "@/app/(dashboard)/dashboard/media-providers/components/MediaProviderKindNav";
import { MEDIA_KINDS } from "@/app/(dashboard)/dashboard/media-providers/components/mediaKinds";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

it("links every media kind and marks only the selected page as current", () => {
  const nav = document.createElement("div");
  nav.innerHTML = renderToStaticMarkup(<MediaProviderKindNav activeKind="image" />);
  const links = Array.from(nav.querySelectorAll("a"));
  expect(links.map((link) => link.getAttribute("href"))).toEqual(
    MEDIA_KINDS.map((kind) => `/dashboard/media-providers/${kind}`)
  );
  expect(
    links
      .filter((link) => link.getAttribute("aria-current") === "page")
      .map((link) => link.textContent)
  ).toEqual(["kinds.image"]);
});
