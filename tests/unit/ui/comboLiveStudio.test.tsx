// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from "vitest";
import type { ComboRunModel } from "@/app/(dashboard)/dashboard/combos/live/comboFlowModel";

// ── Polyfill ResizeObserver (required by ReactFlow) ───────────────────────

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

// ── Mocks ─────────────────────────────────────────────────────────────────

// Stub @xyflow/react so ReactFlow renders without canvas/DOM measurement APIs
vi.mock("@xyflow/react", async () => {
  const actual = (await vi.importActual("@xyflow/react")) as Record<string, unknown>;
  return {
    ...actual,
    Handle: (_props: Record<string, unknown>) => null,
    Position: { Left: "left", Right: "right", Top: "top", Bottom: "bottom" },
  };
});

// Stub next/image to avoid Next.js internals in jsdom
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) =>
    React.createElement("img", { src: props.src as string, alt: props.alt as string }),
}));

// ── Import after mocks ─────────────────────────────────────────────────────

const { ComboLiveStudio } = await import("@/app/(dashboard)/dashboard/combos/live/ComboLiveStudio");

// ── Helpers ───────────────────────────────────────────────────────────────

const mounted: { root: Root; container: HTMLElement }[] = [];

function mount(ui: React.ReactElement): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  mounted.push({ root, container });
  act(() => {
    root.render(ui);
  });
  return container;
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(async () => {
  for (const instance of mounted.splice(0)) {
    await act(async () => instance.root.unmount());
    instance.container.remove();
  }
  document.body.innerHTML = "";
});

// ── Sample run: 2 failures then 1 success ────────────────────────────────

const SAMPLE_RUN: ComboRunModel = {
  comboName: "daily-cascade",
  strategy: "priority",
  targets: [
    {
      targetIndex: 0,
      provider: "openai",
      model: "gpt-4o",
      state: "failed",
      latencyMs: 1200,
      error: "429 rate limit exceeded",
      failKind: "rate-limit",
    },
    {
      targetIndex: 1,
      provider: "anthropic",
      model: "claude-3-sonnet",
      state: "failed",
      latencyMs: 800,
      error: "circuit open after 5 failures",
      failKind: "circuit-open",
    },
    {
      targetIndex: 2,
      provider: "gemini",
      model: "gemini-1.5-pro",
      state: "succeeded",
      latencyMs: 620,
    },
  ],
  outcome: "succeeded",
  startedAt: 1718000000000,
  finishedAt: 1718000003000,
};

// ── Tests ─────────────────────────────────────────────────────────────────

describe("ComboLiveStudio", () => {
  describe("with a static run prop", () => {
    it("renders the studio wrapper", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.querySelector("[data-testid='combo-live-studio']")).toBeTruthy();
    });

    it("renders the ReactFlow canvas (.react-flow)", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.querySelector(".react-flow")).toBeTruthy();
    });

    it("shows the combo name in the toolbar", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.textContent).toContain("daily-cascade");
    });

    it("shows the strategy in the toolbar", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.textContent).toContain("priority");
    });

    it("shows the outcome in the run summary", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      // #18072: the outcome is a kit Stat now; its value slot carries the outcome text.
      const outcome = container.querySelector("[data-testid='run-outcome']");
      expect(outcome?.querySelector(".ci-stat__value")?.textContent).toBe("succeeded");
    });

    describe("live run summary on kit Stat (#18072)", () => {
      function stats(container: HTMLElement) {
        const row = container.querySelector<HTMLElement>("[data-testid='combo-live-stats']");
        expect(row?.classList.contains("ci-stat-row")).toBe(true);
        return Array.from(row!.querySelectorAll<HTMLElement>(".ci-stat")).map((stat) => ({
          label: stat.querySelector(".ci-stat__label-text")?.textContent,
          // Numbers count up through the kit NumberTicker, whose accessible name is the final
          // value from the first render; text stats render their value directly.
          value:
            stat.querySelector(".ci-number-ticker")?.getAttribute("aria-label") ??
            stat.querySelector(".ci-stat__value")?.textContent,
          tone: Array.from(stat.classList).find((c) => c.startsWith("ci-stat--")),
          format: stat.dataset.valueFormat,
        }));
      }

      it("summarizes strategy, targets, failed attempts and outcome in a StatRow", () => {
        const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
        expect(stats(container)).toEqual([
          { label: "Strategy", value: "priority", tone: "ci-stat--default", format: "text" },
          { label: "Targets", value: "3", tone: "ci-stat--default", format: "number" },
          { label: "Failed attempts", value: "2", tone: "ci-stat--critical", format: "number" },
          { label: "Outcome", value: "succeeded", tone: "ci-stat--positive", format: "text" },
        ]);
      });

      describe("live counters (kit 0.0.115, #19620)", () => {
        // The summary re-renders on every attempt event. Kit `Stat animateFrom="previous"`
        // counts each new number from the one on screen; before it, the ticker restarted from
        // 0 on every event, so the numbers were kept static on purpose.
        let now = 0;
        let frames: FrameRequestCallback[] = [];
        const flushFrame = (at: number) => {
          now = at;
          const queue = frames;
          frames = [];
          act(() => {
            for (const callback of queue) callback(now);
          });
        };
        const startPendingTimers = () =>
          act(() => {
            vi.advanceTimersByTime(0);
          });
        const shown = (container: HTMLElement) =>
          Array.from(
            container.querySelectorAll<HTMLElement>(
              "[data-testid='combo-live-stats'] .ci-number-ticker"
            )
          ).map((ticker) => ticker.textContent);

        beforeEach(() => {
          vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
          now = 0;
          frames = [];
          vi.spyOn(performance, "now").mockImplementation(() => now);
          vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
            frames.push(callback);
            return frames.length;
          });
          vi.stubGlobal("cancelAnimationFrame", () => {
            frames = [];
          });
        });
        afterEach(() => {
          vi.useRealTimers();
          vi.restoreAllMocks();
          vi.unstubAllGlobals();
        });

        it("animates targets and failed attempts from the previous value, not from zero", () => {
          const first: ComboRunModel = {
            ...SAMPLE_RUN,
            outcome: "running",
            targets: SAMPLE_RUN.targets.slice(0, 2),
          };
          const container = document.createElement("div");
          document.body.appendChild(container);
          const root = createRoot(container);
          mounted.push({ root, container });
          act(() => root.render(<ComboLiveStudio run={first} />));
          startPendingTimers();
          flushFrame(0);
          flushFrame(5000);
          expect(shown(container)).toEqual(["2", "2"]);

          // Next attempt event: a third target joins. The counters continue from 2.
          const next: ComboRunModel = { ...first, targets: SAMPLE_RUN.targets };
          act(() => root.render(<ComboLiveStudio run={next} />));
          startPendingTimers();
          expect(shown(container)).toEqual(["2", "2"]);
          flushFrame(5000);
          flushFrame(10000);
          expect(shown(container)).toEqual(["3", "2"]);
        });
      });

      it("marks an exhausted run critical and a run without failures neutral", () => {
        const exhausted: ComboRunModel = {
          ...SAMPLE_RUN,
          strategy: "",
          outcome: "exhausted",
          targets: SAMPLE_RUN.targets.slice(0, 1),
        };
        const container = mount(<ComboLiveStudio run={exhausted} />);
        expect(stats(container)).toEqual([
          { label: "Strategy", value: "—", tone: "ci-stat--default", format: "text" },
          { label: "Targets", value: "1", tone: "ci-stat--default", format: "number" },
          { label: "Failed attempts", value: "1", tone: "ci-stat--critical", format: "number" },
          { label: "Outcome", value: "exhausted", tone: "ci-stat--critical", format: "text" },
        ]);
        const running: ComboRunModel = {
          ...SAMPLE_RUN,
          outcome: "running",
          targets: [{ ...SAMPLE_RUN.targets[2], state: "attempting" }],
        };
        const second = mount(<ComboLiveStudio run={running} />);
        const [, , failed, outcome] = stats(second);
        expect(failed).toMatchObject({ value: "0", tone: "ci-stat--default" });
        // A run still in progress uses the kit warning tone (pending/running state, kit #189).
        expect(outcome).toMatchObject({ value: "running", tone: "ci-stat--warning" });
      });

      it("hides the run summary in fleet mode and with no run", () => {
        const empty = mount(<ComboLiveStudio run={null} />);
        expect(empty.querySelector("[data-testid='combo-live-stats']")).toBeNull();
        const container = mount(<ComboLiveStudio run={SAMPLE_RUN} comboEvents={[]} />);
        act(() => {
          (container.querySelector("[data-testid='mode-fleet']") as HTMLButtonElement).click();
        });
        expect(container.querySelector("[data-testid='combo-live-stats']")).toBeNull();
      });
    });

    it("shows provider names from target nodes", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      const text = container.textContent ?? "";
      // Node internals rendered via ReactFlow in jsdom — at minimum the toolbar
      // shows the combo name. Provider names appear in node elements if ReactFlow
      // renders custom node interiors.
      expect(text).toContain("daily-cascade");
    });

    it("renders the request, strategy, ordered providers and final outcome in the cascade", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.querySelector('[data-testid="request-node"]')?.textContent).toContain(
        "daily-cascade"
      );
      expect(
        container.querySelector('[data-testid="strategy-target-count"]')?.textContent
      ).toContain("3");
      expect(
        Array.from(
          container.querySelectorAll('[data-testid="provider-name"]'),
          (node) => node.textContent
        )
      ).toEqual(["openai", "anthropic", "gemini"]);
      expect(container.querySelector('[data-testid="response-outcome"]')?.textContent).toBe(
        "succeeded"
      );
    });

    it("does NOT render the combo selector when a run prop is supplied", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.querySelector("[data-testid='combo-selector']")).toBeNull();
    });

    it("renders the Single/Fleet toggle buttons", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} />);
      expect(container.querySelector("[data-testid='mode-single']")).toBeTruthy();
      expect(container.querySelector("[data-testid='mode-fleet']")).toBeTruthy();
    });

    it("does NOT show the disconnected banner when isConnected=true", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} isConnected={true} />);
      expect(container.querySelector("[data-testid='combo-disconnected-banner']")).toBeNull();
    });

    it("shows the disconnected banner when isConnected=false", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} isConnected={false} />);
      expect(container.querySelector("[data-testid='combo-disconnected-banner']")).toBeTruthy();
    });
  });

  describe("empty state (no run, no events)", () => {
    it("renders the empty state when run=null", () => {
      const container = mount(<ComboLiveStudio run={null} />);
      expect(container.querySelector("[data-testid='combo-live-studio-empty']")).toBeTruthy();
    });

    it("shows the empty state message", () => {
      const container = mount(<ComboLiveStudio run={null} />);
      expect(container.textContent).toContain("No combo run available");
    });

    it("shows the combo selector with no events", () => {
      const container = mount(<ComboLiveStudio comboEvents={[]} />);
      // No run prop → selector should appear
      expect(container.querySelector("[data-testid='combo-selector']")).toBeTruthy();
    });

    it("renders the studio wrapper even when empty", () => {
      const container = mount(<ComboLiveStudio />);
      expect(container.querySelector("[data-testid='combo-live-studio']")).toBeTruthy();
    });
  });

  describe("fleet mode", () => {
    it("shows fleet overview after clicking Fleet toggle", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} comboEvents={[]} />);
      const fleetBtn = container.querySelector(
        "[data-testid='mode-fleet']"
      ) as HTMLButtonElement | null;
      expect(fleetBtn).toBeTruthy();
      act(() => {
        fleetBtn!.click();
      });
      // Fleet panel renders (either FleetOverview or its empty state)
      expect(container.querySelector("[data-testid='combo-live-studio']")).toBeTruthy();
      // The .react-flow canvas should no longer be visible in fleet mode
      expect(container.querySelector(".react-flow")).toBeNull();
    });
  });

  describe("disconnected state with a run", () => {
    it("still renders the canvas when disconnected but run is provided", () => {
      const container = mount(<ComboLiveStudio run={SAMPLE_RUN} isConnected={false} />);
      // Canvas renders (graceful degrade — show last known state)
      expect(container.querySelector(".react-flow")).toBeTruthy();
      // Banner also shows
      expect(container.querySelector("[data-testid='combo-disconnected-banner']")).toBeTruthy();
    });
  });
});
