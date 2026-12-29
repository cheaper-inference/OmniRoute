import assert from "node:assert/strict";
import test from "node:test";

import { listManualModels, modifyManualModel } from "../../../bin/cli/commands/model-crud.mjs";

const options = { baseUrl: "https://catalog.invalid", dryRun: true };

test("invalid manual model commands fail before reading the catalog", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected request");
  });
  await assert.rejects(listManualModels("   ", options), {
    exitCode: 2,
    message: "Invalid provider identifier.",
  });
  for (const [action, model, patch, message] of [
    ["rename", "sample", {}, "Invalid model operation."],
    ["edit", "sample", {}, "Provide at least one metadata change."],
    ["add", "sample", { clearContextWindow: true }, "Invalid context-window options."],
    [
      "edit",
      "sample",
      { clearContextWindow: true, contextWindow: "4096" },
      "Invalid context-window options.",
    ],
    ["add", " ", {}, "Invalid model identifier or metadata."],
    ["edit", "sample", { apiFormat: "unknown" }, "Invalid model identifier or metadata."],
  ] as const) {
    await assert.rejects(modifyManualModel(action, "local", model, { ...options, ...patch }), {
      exitCode: 2,
      message,
    });
  }
  assert.equal(request.mock.callCount(), 0);
});

test("a malformed catalog is a server error, not an empty model list", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ models: {} }));
  await assert.rejects(modifyManualModel("add", "local", "sample", options), {
    exitCode: 1,
    message: "Invalid manual model catalog.",
  });
});

test("a dry run cannot remove a missing manual model", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ models: [] }));
  await assert.rejects(modifyManualModel("remove", "local", "missing", options), {
    exitCode: 2,
    message: "The selected model is not an existing manual model.",
  });
});

test("edit preview normalizes the model and maps image endpoints without writing", async (t) => {
  const methods: string[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    methods.push(init?.method ?? "GET");
    return Response.json({ models: [{ id: "sample", source: "manual" }] });
  });
  const result = await modifyManualModel("edit", " local ", " sample ", {
    ...options,
    name: " Canvas ",
    apiFormat: "images-generations",
    clearContextWindow: true,
  });
  assert.deepEqual(result, {
    action: "edit",
    dryRun: true,
    provider: "local",
    modelId: "sample",
    changes: {
      provider: "local",
      modelId: "sample",
      modelName: "Canvas",
      apiFormat: "images-generations",
      supportedEndpoints: ["images"],
      contextWindowOverride: null,
    },
  });
  assert.deepEqual(methods, ["GET"]);
});
