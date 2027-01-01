import assert from "node:assert/strict";
import test from "node:test";

import {
  type ClaudePdfResolutionInput,
  resolveAdvertisedModalities,
} from "../../src/lib/claudeDocumentPdf.ts";

const catalog: ClaudePdfResolutionInput = {
  textOnlyTransport: false,
  provider: "anthropic",
  model: "claude-sonnet-4",
  inputDeclarations: undefined,
  modalitiesInput: [],
  modalitiesOutput: ["text"],
  supportsVision: null,
};

test("text-only transport takes precedence over declared input, synced output and vision", () => {
  assert.deepEqual(
    resolveAdvertisedModalities({
      ...catalog,
      textOnlyTransport: true,
      supportsVision: true,
      inputDeclarations: ["text", "file", "image"],
      modalitiesInput: ["pdf"],
      modalitiesOutput: ["text", "audio"],
    }),
    { supportsPdf: false, input: ["text"], output: ["text"] }
  );
});

test("explicit file support and empty declarations both take precedence over synced types", () => {
  const synced = { ...catalog, modalitiesInput: ["application/pdf"], supportsVision: true };
  for (const inputDeclarations of [["text", "file"], ["text", "pdf"], []]) {
    assert.deepEqual(resolveAdvertisedModalities({ ...synced, inputDeclarations }), {
      supportsPdf: inputDeclarations.length > 0,
      input: inputDeclarations,
      output: ["text"],
    });
  }
});

test("a missing provider and model preserve synced PDF evidence without guessing from vision", () => {
  const unknown = { ...catalog, provider: null, model: null, supportsVision: true };
  assert.deepEqual(resolveAdvertisedModalities(unknown), {
    supportsPdf: null,
    input: [],
    output: ["text"],
  });
  assert.deepEqual(
    resolveAdvertisedModalities({ ...unknown, modalitiesInput: ["application/pdf"] }),
    {
      supportsPdf: true,
      input: ["application/pdf"],
      output: ["text"],
    }
  );
});

test("transport filtering keeps supported audio while dropping unsupported PDF and video", () => {
  const inputDeclarations = Object.freeze(["text", "audio", "video", "pdf"]);
  const transport = { ...catalog, provider: "cinf", inputDeclarations };
  assert.deepEqual(resolveAdvertisedModalities({ ...transport, model: "gemini-3.7-flash" }), {
    supportsPdf: false,
    input: ["text", "audio"],
    output: ["text"],
  });
  assert.deepEqual(resolveAdvertisedModalities({ ...transport, model: "gemini-4-argon" }), {
    supportsPdf: true,
    input: inputDeclarations,
    output: ["text"],
  });
});

test("only a confirmed native model fills empty catalog lists with document input and text output", () => {
  const empty = { ...catalog, modalitiesOutput: [] };
  assert.deepEqual(resolveAdvertisedModalities(empty), {
    supportsPdf: true,
    input: ["text", "pdf"],
    output: ["text"],
  });
  for (const model of [null, "claude-sonnet-40", "claude-sonnet-4/other"]) {
    assert.deepEqual(resolveAdvertisedModalities({ ...empty, model }), {
      supportsPdf: null,
      input: [],
      output: [],
    });
  }
});
