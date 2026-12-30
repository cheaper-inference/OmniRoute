// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, expect, it, vi } from "vitest";

import { DELETE, GET, POST } from "@/app/api/settings/local-corpus/route";
import {
  clearLocalCorpusRoot,
  getLocalCorpusConfig,
  setLocalCorpusRoot,
} from "@/lib/db/localCorpus";
import { canonicalizeLocalCorpusRoot } from "@/lib/localCorpus";
import { resetLocalCorpusIndex } from "@/lib/localCorpus/configured";

vi.mock("@/shared/utils/apiAuth", () => ({ isAuthenticated: async () => true }));
vi.mock("@/lib/api/operatorCredential", () => ({
  requireOperatorCredential: async () => ({ ok: true }),
}));
vi.mock("@/lib/db/localCorpus", () => ({
  clearLocalCorpusRoot: vi.fn(),
  getLocalCorpusConfig: vi.fn(),
  setLocalCorpusRoot: vi.fn(),
}));
vi.mock("@/lib/localCorpus", () => ({ canonicalizeLocalCorpusRoot: vi.fn() }));
vi.mock("@/lib/localCorpus/configured", () => ({
  getConfiguredLocalCorpusStatus: vi.fn(),
  resetLocalCorpusIndex: vi.fn(),
}));

const url = "https://example.test/api/settings/local-corpus";

beforeEach(() => {
  vi.clearAllMocks();
});

it("strips stack frames from a configuration read failure", async () => {
  vi.mocked(getLocalCorpusConfig).mockImplementationOnce(() => {
    throw new Error("Read failed\n    at read (/tmp/corpus.ts:1:2)");
  });
  const response = await GET(new NextRequest(url));
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Error: Read failed" });
});

it("leaves the root and index unchanged when path validation rejects with a string", async () => {
  vi.mocked(canonicalizeLocalCorpusRoot).mockRejectedValueOnce("Invalid directory");
  const response = await POST(
    new NextRequest(url, {
      method: "POST",
      body: JSON.stringify({ rootPath: "fixture" }),
    })
  );
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: "Invalid directory" });
  expect(setLocalCorpusRoot).not.toHaveBeenCalled();
  expect(resetLocalCorpusIndex).not.toHaveBeenCalled();
});

it("keeps the index when clearing the stored root fails", async () => {
  vi.mocked(clearLocalCorpusRoot).mockImplementationOnce(() => {
    throw new Error("Clear failed");
  });
  const response = await DELETE(new NextRequest(url, { method: "DELETE" }));
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Error: Clear failed" });
  expect(resetLocalCorpusIndex).not.toHaveBeenCalled();
});
