import { after, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-hb-preview-"));
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;

process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const settingsDb = await import("../../../src/lib/db/settings.ts");
const previewRoute = await import("../../../src/app/api/compression/preview/route.ts");

async function resetAuthRequiredStorage(): Promise<void> {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await settingsDb.updateSettings({
    requireLogin: true,
    setupComplete: true,
    password: "test-password-hash",
  });
}

async function postPreview(payload: Record<string, unknown>, authenticated = true) {
  const init = {
    method: "POST",
    body: JSON.stringify(payload),
  };
  const request = authenticated
    ? await makeManagementSessionRequest("http://localhost/api/compression/preview", init)
    : new Request("http://localhost/api/compression/preview", init);
  return previewRoute.POST(request);
}

beforeEach(async () => {
  process.env.DATA_DIR = TEST_DATA_DIR;
  await resetAuthRequiredStorage();
});

after(() => {
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  core.closeDbInstance();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

interface HistoryPlanShape {
  outcome: string;
  originalGroups: number;
  predictedOmittedGroups: number | null;
  emittedGroups: number;
  applied: boolean;
  bypassReason: string | null;
}

function historyPlanOf(json: Record<string, unknown>): HistoryPlanShape {
  return json.historyCompaction as HistoryPlanShape;
}

describe("compression preview route: optional historyBudget counterfactual preview", () => {
  it("keeps PreviewRequestSchema backward compatible and validates historyBudget envelope", () => {
    assert.equal(
      previewRoute.PreviewRequestSchema.safeParse({
        messages: [{ role: "user", content: "hi" }],
      }).success,
      true
    );
    assert.equal(
      previewRoute.PreviewRequestSchema.safeParse({
        messages: [{ role: "user", content: "hi" }],
        historyBudget: {
          protocol: "responses_inline",
          config: { mode: "shadow", maxGroups: 10 },
          body: { input: [{ type: "message", role: "user", content: "hi" }] },
        },
      }).success,
      true
    );
    assert.equal(
      previewRoute.PreviewRequestSchema.safeParse({
        messages: [{ role: "user", content: "hi" }],
        historyBudget: { protocol: "websocket", config: {} },
      }).success,
      false
    );
    assert.equal(
      previewRoute.PreviewRequestSchema.safeParse({
        messages: [{ role: "user", content: "hi" }],
        historyBudget: { config: { maxGroups: 10 } },
      }).success,
      false
    );
  });

  it("still requires management auth when historyBudget is supplied", async () => {
    const res = await postPreview(
      {
        messages: [{ role: "user", content: "x" }],
        historyBudget: { protocol: "chat_completions", config: { mode: "shadow", maxGroups: 10 } },
      },
      false
    );
    assert.equal(res.status, 401);
  });

  it("returns counterfactual group-budget plan for Chat without touching legacy preview output", async () => {
    const messages = Array.from({ length: 91 }, (_, i) => ({ role: "user", content: `m${i}` }));
    const res = await postPreview({
      messages,
      mode: "off",
      historyBudget: {
        protocol: "chat_completions",
        config: { mode: "shadow", maxGroups: 90, targetGroups: 72 },
      },
    });
    assert.equal(res.status, 200);
    const json = (await res.json()) as Record<string, unknown>;
    const hb = historyPlanOf(json);
    assert.equal(json.mode, "off");
    assert.equal(json.compressed, messages.map((m) => `user: ${m.content}`).join("\n"));
    assert.equal(hb.outcome, "plan");
    assert.equal(hb.originalGroups, 91);
    assert.equal(hb.predictedOmittedGroups, 18);
    assert.equal(hb.emittedGroups, 73);
    assert.equal(hb.applied, false);
  });

  it("supports Responses bodies via historyBudget.body and preserves previous_response_id bypass", async () => {
    const input = Array.from({ length: 30 }, () => ({
      type: "message",
      role: "user",
      content: "turn",
    }));
    const res = await postPreview({
      messages: [{ role: "user", content: "studio placeholder" }],
      mode: "off",
      historyBudget: {
        protocol: "responses_inline",
        config: { mode: "shadow", maxGroups: 10, targetGroups: 8 },
        body: { previous_response_id: "resp_abc", input },
      },
    });
    assert.equal(res.status, 200);
    const json = (await res.json()) as Record<string, unknown>;
    const hb = historyPlanOf(json);
    assert.equal(hb.outcome, "bypass");
    assert.equal(hb.bypassReason, "previous_response_id");
  });

  it("returns 400 with history_compaction_invalid_config on bad inner config", async () => {
    const res = await postPreview({
      messages: [{ role: "user", content: "x" }],
      mode: "off",
      historyBudget: {
        protocol: "chat_completions",
        config: { mode: "shadow", maxGroups: 1 },
      },
    });
    assert.equal(res.status, 400);
    const json = (await res.json()) as Record<string, unknown>;
    assert.equal(json.code, "history_compaction_invalid_config");
  });

  it("does not include the historyCompaction key when historyBudget is omitted and never leaks prompt text", async () => {
    const plain = await postPreview({
      messages: [{ role: "user", content: "ordinary" }],
      mode: "off",
    });
    assert.equal(plain.status, 200);
    const plainJson = (await plain.json()) as Record<string, unknown>;
    assert.equal("historyCompaction" in plainJson, false);

    const marker = "PREVIEW_SECRET_DO_NOT_LOG_7788";
    const withBudget = await postPreview({
      messages: [{ role: "user", content: marker }],
      mode: "off",
      historyBudget: {
        protocol: "chat_completions",
        config: { mode: "shadow", maxGroups: 10 },
      },
    });
    const json = (await withBudget.json()) as Record<string, unknown>;
    assert.equal(JSON.stringify(json.historyCompaction).includes(marker), false);
  });
});
