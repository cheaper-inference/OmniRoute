import React from "react";
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AgenticOrchestrationConfig } from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

const { default: CombosPage } = await import("@/app/(dashboard)/dashboard/combos/page");

function model(id: string) {
  return { id, kind: "model", model: `codex/${id}`, providerId: "codex", weight: 0 };
}

type SavedCombo = {
  models: ReturnType<typeof model>[];
  strategy: string;
  config: { agenticOrchestration: AgenticOrchestrationConfig };
  routes: Record<string, Pick<SavedCombo, "models" | "strategy" | "config">>;
  description?: string;
};

function useFixture(
  orchestration: AgenticOrchestrationConfig,
  targets = ["plan", "execute", "backup"],
  settingsMode: Promise<string> = Promise.resolve("expert")
) {
  const saved: SavedCombo[] = [];
  let combo = {
    id: "orchestration",
    name: "test-orchestration",
    strategy: "pipeline",
    version: 2,
    models: targets.map(model),
    config: { adaptiveTimeout: true, agenticOrchestration: orchestration },
    description: "Test combo",
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, options?: RequestInit) => {
      const url = input.toString();
      if (url === "/api/combos/orchestration" && options?.method === "PUT") {
        const payload = JSON.parse(String(options.body)) as SavedCombo;
        saved.push(payload);
        combo = { ...combo, ...payload, config: { ...combo.config, ...payload.config } };
      }
      const payload =
        url === "/api/combos"
          ? { combos: [combo] }
          : url === "/api/settings"
            ? { comboConfigMode: await settingsMode }
            : url === "/api/combos/builder/options"
              ? {
                  providers: [
                    {
                      providerId: "codex",
                      alias: "cx",
                      displayName: "Codex",
                      connections: [],
                      models: targets.map((id) => ({
                        id,
                        name: id,
                        qualifiedModel: `codex/${id}`,
                        supportedThinkingEfforts: id === "plan" ? ["low", "high"] : [],
                      })),
                    },
                  ],
                  comboRefs: [],
                }
              : {};
      return new Response(JSON.stringify(payload), { status: 200 });
    })
  );
  return saved;
}

async function openComboEditor() {
  const card = await screen.findByTestId("combo-card-orchestration");
  fireEvent.click(within(card).getByRole("button", { name: "Edit" }));
  const dialog = within(await screen.findByRole("dialog"));
  await dialog.findByRole("switch", { name: "Enable Orchestrator mode" });
  return dialog;
}

function roleTargets(dialog: ReturnType<typeof within>, name: string) {
  return within(dialog.getByRole("group", { name })).getAllByRole("listitem");
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Combo Orchestrator editor", { timeout: 90_000 }, () => {
  it("saves description edits without converting the legacy Chat pipeline", async () => {
    const saved = useFixture({ enabled: true, maxToolRounds: 5 });
    render(<CombosPage />);
    const dialog = await openComboEditor();
    expect(dialog.getByRole("button", { name: "Upgrade role settings" })).toBeVisible();

    fireEvent.change(dialog.getByRole("textbox", { name: /description/i }), {
      target: { value: "New description" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0].description).toBe("New description");
    expect(saved[0].config).toMatchObject({
      adaptiveTimeout: true,
      agenticOrchestration: { enabled: true, maxToolRounds: 5 },
    });
    expect(saved[0].config.agenticOrchestration.version).toBeUndefined();
    expect(saved[0].routes.chat).toEqual({
      config: saved[0].config,
      strategy: saved[0].strategy,
      models: saved[0].models,
    });
  });

  it("upgrades the legacy fallback order, uses real effort options, and saves through Chat", async () => {
    const saved = useFixture({
      enabled: true,
      contextCompaction: { enabled: true, defaultMaxChars: 50000 },
    });
    render(<CombosPage />);
    const dialog = await openComboEditor();
    fireEvent.click(dialog.getByRole("button", { name: "Upgrade role settings" }));

    expect(roleTargets(dialog, "Planner")[0]).toHaveTextContent("plan");
    const executor = within(dialog.getByRole("group", { name: "Executor" }));
    expect(roleTargets(dialog, "Executor")[0]).toHaveTextContent("execute");
    expect(roleTargets(dialog, "Executor")[1]).toHaveTextContent("backup");
    fireEvent.click(executor.getByRole("button", { name: /move .*backup.* earlier/i }));

    const planner = within(dialog.getByRole("group", { name: "Planner" }));
    const reasoning = planner.getByRole("combobox", { name: "Reasoning mode" });
    await waitFor(() =>
      expect(within(reasoning).getByRole("option", { name: "Choose effort" })).toBeEnabled()
    );
    fireEvent.change(reasoning, { target: { value: "explicit" } });
    const effort = planner.getByRole("combobox", { name: "Reasoning effort" });
    expect(
      within(effort)
        .getAllByRole("option")
        .map((option) => option.textContent)
    ).toEqual(["low", "high"]);
    fireEvent.change(effort, { target: { value: "high" } });

    fireEvent.click(dialog.getByRole("switch", { name: "Enable independent review" }));
    const reviewer = within(dialog.getByRole("group", { name: "Reviewer" }));
    fireEvent.keyDown(reviewer.getByRole("button", { name: "Add Reviewer target" }), {
      key: "Enter",
    });
    const query = await screen.findByRole("combobox", { name: /search/i });
    fireEvent.change(query, { target: { value: "plan" } });
    fireEvent.keyDown(query, { key: "Enter" });
    expect(roleTargets(dialog, "Reviewer")[0]).toHaveTextContent("plan");

    fireEvent.click(dialog.getByRole("tab", { name: /^images/i }));
    expect(dialog.queryByRole("heading", { name: "Orchestrator" })).not.toBeInTheDocument();
    fireEvent.click(dialog.getByRole("tab", { name: /^chat/i }));
    expect(roleTargets(dialog, "Executor")[0]).toHaveTextContent("backup");
    expect(roleTargets(dialog, "Reviewer")[0]).toHaveTextContent("plan");
    fireEvent.click(dialog.getByRole("button", { name: "Save" }));

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0].config.agenticOrchestration).toMatchObject({
      version: 2,
      enabled: true,
      contextCompaction: { enabled: true, defaultMaxChars: 50000 },
      roles: {
        planner: { targetStepIds: ["plan"], reasoning: { mode: "explicit", effort: "high" } },
        executor: { targetStepIds: ["backup", "execute"] },
        reviewer: { targetStepIds: ["plan"] },
      },
    });
    expect(saved[0].routes.chat).toEqual({
      config: saved[0].config,
      strategy: saved[0].strategy,
      models: saved[0].models,
    });

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    const reopened = await openComboEditor();
    expect(roleTargets(reopened, "Executor")[0]).toHaveTextContent("backup");
    expect(roleTargets(reopened, "Reviewer")[0]).toHaveTextContent("plan");
  });

  it("keeps in-progress role assignments when expert settings arrive", async () => {
    let finishSettings: (value: string) => void = () => undefined;
    const settingsMode = new Promise<string>((resolve) => {
      finishSettings = resolve;
    });
    const saved = useFixture({ enabled: true }, ["plan", "execute", "backup"], settingsMode);
    render(<CombosPage />);
    const card = await screen.findByTestId("combo-card-orchestration");
    fireEvent.click(within(card).getByRole("button", { name: "Edit" }));
    const dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(await dialog.findByTestId("combo-builder-stage-strategy"));
    fireEvent.click(await dialog.findByRole("button", { name: "Upgrade role settings" }));
    const executor = within(dialog.getByRole("group", { name: "Executor" }));
    fireEvent.click(executor.getByRole("button", { name: /move .*backup.* earlier/i }));

    finishSettings("expert");
    fireEvent.click(await dialog.findByRole("button", { name: "Save" }));
    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0].config.agenticOrchestration.roles?.executor?.targetStepIds).toEqual([
      "backup",
      "execute",
    ]);
  });

  it("removes reviewer-exclusive targets and reports a deleted role target", async () => {
    useFixture(
      {
        version: 2,
        enabled: true,
        roles: {
          planner: { targetStepIds: ["plan"] },
          executor: { targetStepIds: ["execute", "backup"] },
          reviewer: { targetStepIds: ["review", "plan"] },
        },
        review: { maxRevisions: 2 },
      },
      ["plan", "execute", "backup", "review"]
    );
    render(<CombosPage />);
    const dialog = await openComboEditor();

    fireEvent.click(dialog.getByRole("switch", { name: "Enable independent review" }));
    expect(dialog.queryByRole("group", { name: "Reviewer" })).not.toBeInTheDocument();
    expect(roleTargets(dialog, "Planner")[0]).toHaveTextContent("plan");
    expect(roleTargets(dialog, "Executor")).toHaveLength(2);
    const removeButtons = dialog.getAllByRole("button", { name: "Remove" });
    expect(removeButtons).toHaveLength(3);
    await waitFor(() => expect(dialog.getByRole("button", { name: "Save" })).toBeEnabled());

    fireEvent.click(removeButtons[0]);
    expect(roleTargets(dialog, "Planner")[0]).toHaveTextContent("Removed target");
    expect(dialog.getByRole("button", { name: "Save" })).toBeDisabled();

    fireEvent.click(dialog.getByRole("switch", { name: "Enable Orchestrator mode" }));
    expect(dialog.getByText("The pipeline will run these targets in order.")).toBeVisible();
    expect(dialog.getByRole("button", { name: "Save" })).toBeEnabled();
  });
});
