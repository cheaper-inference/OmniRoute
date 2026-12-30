import { afterEach, expect, test, vi } from "vitest";

import {
  parseFalEditor,
  persistFalReceipt,
  readFalReceipts,
} from "../../../src/shared/fal/submission";

const receipt = {
  key: "first",
  fingerprint: "example",
  endpoint: "publisher/model",
  connection: "demo",
  transport: "queue",
  status: "QUEUED",
};

afterEach(() => {
  vi.unstubAllGlobals();
  sessionStorage.clear();
});

test("receipt recovery keeps valid entries in order around malformed records", () => {
  const last = { ...receipt, key: "last" };
  const broken = Object.keys(receipt).map((field) => ({ ...receipt, [field]: 42 }));
  const snapshot = JSON.stringify([receipt, null, ...broken, last]);
  expect(readFalReceipts(snapshot)).toEqual([receipt, last]);
});

test("invalid JSON and non-list snapshots produce an empty history", () => {
  expect(readFalReceipts("[{")).toEqual([]);
  expect(readFalReceipts(JSON.stringify(receipt))).toEqual([]);
  expect(parseFalEditor('{"prompt":')).toEqual({ valid: false });
});

test("unavailable storage still returns a recoverable receipt without the draft", () => {
  vi.stubGlobal("sessionStorage", undefined);
  const draft = {
    endpoint_id: receipt.endpoint,
    connection_id: receipt.connection,
    transport: receipt.transport,
    input: { prompt: "example" },
  };
  expect(readFalReceipts()).toEqual([]);
  const records = persistFalReceipt({ ...receipt, draft });
  expect(records).toEqual([receipt]);
  expect(records[0]).not.toHaveProperty("draft");
});

test("updating an existing receipt moves it to the front without duplicating it", () => {
  persistFalReceipt(receipt);
  const second = { ...receipt, key: "second" };
  persistFalReceipt(second);
  const updated = { ...receipt, status: "COMPLETED", jobId: "job-1" };
  persistFalReceipt(updated);
  expect(readFalReceipts()).toEqual([updated, second]);
});
