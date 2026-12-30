// @vitest-environment node
import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";

import {
  getConfiguredLocalCorpusStatus,
  resetLocalCorpusIndex,
} from "../../src/lib/localCorpus/configured";

vi.mock("../../src/lib/db/localCorpus", () => ({ getLocalCorpusRoot: () => process.cwd() }));
vi.mock("../../src/lib/localCorpus/index", () => ({
  LocalCorpusIndex: class {
    private readonly status = {};
    getStatus() {
      return this.status;
    }
  },
}));

afterEach(() => {
  resetLocalCorpusIndex();
  vi.unstubAllEnvs();
});

it("reuses equivalent paths and evicts the least recently accessed index", () => {
  vi.stubEnv("OMNIROUTE_CORPUS_CACHE_SIZE", "2");
  const first = getConfiguredLocalCorpusStatus("first");
  const second = getConfiguredLocalCorpusStatus("second");
  expect(getConfiguredLocalCorpusStatus(path.resolve("first"))).toBe(first);
  getConfiguredLocalCorpusStatus("third");
  expect(getConfiguredLocalCorpusStatus("first")).toBe(first);
  expect(getConfiguredLocalCorpusStatus("second")).not.toBe(second);
});

it("keeps a single index when capacity is clamped to one", () => {
  vi.stubEnv("OMNIROUTE_CORPUS_CACHE_SIZE", "-1");
  const first = getConfiguredLocalCorpusStatus("first");
  expect(getConfiguredLocalCorpusStatus("first")).toBe(first);
  getConfiguredLocalCorpusStatus("second");
  expect(getConfiguredLocalCorpusStatus("first")).not.toBe(first);
});
