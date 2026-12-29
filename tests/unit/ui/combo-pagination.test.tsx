// @vitest-environment jsdom
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  COMBO_PAGE_SIZE,
  buildUnfilteredCombosHref,
  clampComboPage,
  comboListContains,
  findComboPage,
  getComboPageCount,
  getComboPageItems,
  scrollToComboCardWhenRendered,
} from "@/app/(dashboard)/dashboard/combos/comboPagination";

const makeCombos = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: `combo-${index + 1}`,
    strategy: index % 2 === 0 ? "priority" : "auto",
  }));

describe("combo inventory pagination", () => {
  it("uses 24 cards per page and keeps a large inventory bounded", () => {
    const combos = makeCombos(97);

    expect(COMBO_PAGE_SIZE).toBe(24);
    expect(getComboPageCount(combos.length)).toBe(5);
    expect(getComboPageItems(combos, 1).map((combo) => combo.id)).toEqual(
      makeCombos(24).map((combo) => combo.id)
    );
    expect(getComboPageItems(combos, 4)).toHaveLength(24);
    expect(getComboPageItems(combos, 5).map((combo) => combo.id)).toEqual(["combo-97"]);
  });

  it("clamps an out-of-range page after the filtered inventory shrinks", () => {
    expect(clampComboPage(5, 97)).toBe(5);
    expect(clampComboPage(5, 25)).toBe(2);
    expect(clampComboPage(2, 0)).toBe(1);
    expect(getComboPageItems(makeCombos(25), 99).map((combo) => combo.id)).toEqual(["combo-25"]);
  });

  it("finds the containing page before a newly created card is revealed", () => {
    const combos = makeCombos(73);

    expect(findComboPage(combos, "combo-1")).toBe(1);
    expect(findComboPage(combos, "combo-24")).toBe(1);
    expect(findComboPage(combos, "combo-25")).toBe(2);
    expect(findComboPage(combos, "combo-73")).toBe(4);
    expect(findComboPage(combos, "missing")).toBe(1);
  });

  it("paginates an already-filtered collection without changing its order", () => {
    const intelligentCombos = makeCombos(70).filter((combo) => combo.strategy === "auto");

    expect(getComboPageCount(intelligentCombos.length)).toBe(2);
    expect(getComboPageItems(intelligentCombos, 2).map((combo) => combo.id)).toEqual(
      intelligentCombos.slice(24).map((combo) => combo.id)
    );
  });

  it("disables Next.js prefetch for per-combo detail links", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "src/app/(dashboard)/dashboard/combos/page.tsx"),
      "utf8"
    );

    expect(source).toMatch(
      /<Link\s+href=\{`\/dashboard\/combos\/\$\{combo\.id\}`\}\s+prefetch=\{false\}/
    );
  });

  it("only reveals a created combo that is present in the refetched inventory", () => {
    const combos = makeCombos(5);

    expect(comboListContains(combos, "combo-3")).toBe(true);
    expect(comboListContains(combos, "missing")).toBe(false);
    expect(comboListContains(null, "combo-3")).toBe(false);
  });

  it("drops only the strategy filter when returning to the full inventory", () => {
    expect(buildUnfilteredCombosHref("filter=auto")).toBe("/dashboard/combos");
    expect(buildUnfilteredCombosHref("filter=auto&tab=usage")).toBe("/dashboard/combos?tab=usage");
    expect(buildUnfilteredCombosHref("")).toBe("/dashboard/combos");
  });
});

describe("combo page and reveal boundaries", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("falls back to the first page for invalid counts, page sizes and page numbers", () => {
    for (const invalid of [NaN, Infinity, -1, 0]) {
      expect(getComboPageCount(invalid)).toBe(1);
      expect(getComboPageCount(100, invalid)).toBe(1);
      expect(clampComboPage(invalid, 100)).toBe(1);
    }
    expect(clampComboPage(2.9, 100)).toBe(2);
  });

  it("finds and slices the same final page for numeric IDs and a custom page size", () => {
    const combos = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const page = findComboPage(combos, "3", 2);
    expect(page).toBe(2);
    expect(getComboPageItems(combos, page, 2)).toEqual([{ id: 3 }]);
  });

  function captureFrames() {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("document", document.implementation.createHTMLDocument());
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      frames.push(callback)
    );
    return {
      frames,
      advance(timestamp: number) {
        const callback = frames.shift();
        if (!callback) throw new Error("Expected a scheduled animation frame");
        callback(timestamp);
      },
    };
  }

  it("centers a delayed card once and stops requesting frames", () => {
    const { frames, advance } = captureFrames();
    scrollToComboCardWhenRendered("new", 3);
    advance(0);
    const card = document.createElement("article");
    card.dataset.testid = "combo-card-new";
    card.scrollIntoView = vi.fn();
    document.body.appendChild(card);
    advance(16);
    expect(card.scrollIntoView).toHaveBeenCalledExactlyOnceWith({
      behavior: "auto",
      block: "center",
    });
    expect(frames).toHaveLength(0);
  });

  it("stops at the frame limit when the card never appears", () => {
    const { frames, advance } = captureFrames();
    scrollToComboCardWhenRendered("missing", 2);
    advance(0);
    expect(frames).toHaveLength(1);
    advance(16);
    expect(frames).toHaveLength(0);
  });
});
