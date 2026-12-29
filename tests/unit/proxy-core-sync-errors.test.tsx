// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { readPrivateConfigFile, writePrivateConfigFile } from "@/lib/cli-helper/privateConfigFile";
import { applyRendered } from "@/lib/proxySubscription/coreConfig/apply";
import {
  CORE_BINARY_ENV,
  generateCoreConfigIntention,
  mergeParsedSources,
} from "@/lib/proxySubscription/coreConfig/sync";
import type { ParsedSubscription } from "@/lib/proxySubscription/parse";

vi.mock("@/lib/cli-helper/privateConfigFile", () => ({
  readPrivateConfigFile: vi.fn(),
  writePrivateConfigFile: vi.fn(),
}));
vi.mock("@/lib/proxySubscription/coreConfig/reload", () => ({
  getLastMembersDigest: vi.fn(),
  setLastMembersDigest: vi.fn(),
}));

const sub = { coreConfigPath: "core.json", localCoreEndpoint: null };
const feed: ParsedSubscription = {
  format: "lines",
  nodes: [{ name: "direct", type: "http", rawProtocol: "http", host: "example.invalid", port: 80 }],
  needsCore: [{ name: "other", rawProtocol: "vless", detail: "requires core" }],
};

beforeEach(() => {
  vi.resetAllMocks();
});

it("keeps direct and core-only nodes in their respective lists", () => {
  const merged = mergeParsedSources([feed]);
  expect(merged.nodes).toEqual(feed.nodes);
  expect(merged.needsCore).toEqual(feed.needsCore);
});

it.each([
  { code: "EACCES", paths: ["core.json.generated"] },
  { code: "ENOENT", paths: ["core.json.generated", "core.json"] },
])(
  "only falls back to the adopted file after ENOENT, first error $code",
  async ({ code, paths }) => {
    vi.mocked(readPrivateConfigFile)
      .mockImplementationOnce(() => {
        throw Object.assign(new Error("generated read failed"), { code });
      })
      .mockImplementationOnce(() => {
        throw new Error("adopted read failed");
      });
    const result = await generateCoreConfigIntention(sub, feed);
    expect(vi.mocked(readPrivateConfigFile).mock.calls.map(([file]) => file)).toEqual(paths);
    expect(result.status).toBe("none");
    expect(result.warning).toBe(
      JSON.stringify({ code: "CORE_CONFIG_NOT_GENERATED", detail: "read_failed" })
    );
    expect(writePrivateConfigFile).not.toHaveBeenCalled();
  }
);

vi.mock("@/lib/proxySubscription/coreConfig/apply", () => ({ applyRendered: vi.fn() }));
vi.mock("@/lib/proxySubscription/coreConfig/renderers", () => ({
  DEFAULT_CORE: "test",
  OFFENDING_RESOLVERS: {},
  rendererFor: () => ({
    core: "test",
    renderer: () => ({
      ok: true,
      text: "candidate",
      unchanged: false,
      skipped: [],
      membersDigest: "next",
    }),
  }),
}));

afterEach(() => {
  vi.unstubAllEnvs();
});

it("reports a verified replacement after both files are absent", async () => {
  vi.stubEnv(CORE_BINARY_ENV, "/example/sing-box");
  vi.mocked(readPrivateConfigFile).mockImplementation(() => {
    throw Object.assign(new Error("missing"), { code: "ENOENT" });
  });
  vi.mocked(applyRendered).mockResolvedValueOnce({ status: "replaced" });
  const result = await generateCoreConfigIntention(
    { ...sub, id: "example" },
    { format: "empty", nodes: [], needsCore: [] }
  );
  expect(applyRendered).toHaveBeenCalledWith(
    expect.objectContaining({ renderedText: "candidate" })
  );
  expect(result).toMatchObject({
    status: "replaced",
    digestChanged: true,
    membersDigest: "next",
    warning: null,
  });
});

it("stops at the prune limit when a failed check names a node", async () => {
  vi.stubEnv(CORE_BINARY_ENV, "/example/sing-box");
  vi.mocked(readPrivateConfigFile).mockReturnValueOnce("previous");
  vi.mocked(applyRendered).mockResolvedValueOnce({
    status: "beside",
    beside: "check_failed",
    offending: { tag: "node", detail: "invalid" },
  });
  const result = await generateCoreConfigIntention(sub, feed, { maxPruneAttempts: 0 });
  expect(applyRendered).toHaveBeenCalledTimes(1);
  expect(result.status).toBe("none");
  expect(result.warning).toBe(
    JSON.stringify({ code: "CORE_CONFIG_NOT_GENERATED", detail: "check_failed" })
  );
});
