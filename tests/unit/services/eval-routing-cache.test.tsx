// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";

import {
  orderTargetsByEvalScores,
  resetEvalRoutingCache,
} from "../../../open-sse/services/evalRouting.ts";

const readRuns = vi.hoisted(() => vi.fn(() => []));
vi.mock("../../../src/lib/db/evals.ts", () => ({ listModelEvalRunsForRouting: readRuns }));

const targets = [{ modelStr: "local/a" }, { modelStr: "local/b" }];
const rank = (suiteIds: unknown) => orderTargetsByEvalScores(targets, { enabled: true, suiteIds });

afterEach(() => {
  resetEvalRoutingCache();
  readRuns.mockClear();
  vi.restoreAllMocks();
});

it("normalizes mixed suite IDs and reuses equivalent selections", () => {
  rank([" fast ", false, 42, null, "", "fast"]);
  expect(readRuns).toHaveBeenCalledWith(expect.objectContaining({ suiteIds: ["fast", "42"] }));
  rank(["42", "fast"]);
  expect(readRuns).toHaveBeenCalledTimes(1);
});

it("evicts only the oldest suite selection after 200 entries", () => {
  vi.spyOn(Date, "now").mockReturnValue(100000);
  for (let i = 0; i <= 200; i++) rank([String(i)]);
  expect(readRuns).toHaveBeenCalledTimes(201);
  rank(["1"]);
  expect(readRuns).toHaveBeenCalledTimes(201);
  rank(["0"]);
  expect(readRuns).toHaveBeenCalledTimes(202);
});

it("keeps target order and retries after a non-Error history failure", () => {
  const warn = vi.fn();
  readRuns.mockImplementationOnce(() => {
    throw "unavailable";
  });
  expect(orderTargetsByEvalScores(targets, { enabled: true }, { warn })).toBe(targets);
  expect(warn).toHaveBeenCalledWith("COMBO", expect.any(String), { error: "unavailable" });
  rank([]);
  expect(readRuns).toHaveBeenCalledTimes(2);
});
