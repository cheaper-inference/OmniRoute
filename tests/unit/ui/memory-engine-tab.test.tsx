// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EngineTab from "@/app/(dashboard)/dashboard/memory/components/tabs/EngineTab";
import type { EmbeddingProviderListing } from "@/lib/memory/embedding/types";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, args?: { pending: number }) =>
    args?.pending === undefined ? key : key + " " + args.pending,
}));
vi.mock("@/app/(dashboard)/dashboard/memory/hooks/useEngineStatus", () => ({
  useEngineStatus: () => ({ status: null, isLoading: false }),
}));
vi.mock("@/app/(dashboard)/dashboard/memory/hooks/useMemorySettings", () => ({
  useMemorySettings: () => ({ settings: {}, isLoading: false }),
}));
vi.mock("@/app/(dashboard)/dashboard/memory/components/QdrantConfigCard", () => ({
  default: () => null,
}));
type Props = { providers: EmbeddingProviderListing[] };
vi.mock("@/app/(dashboard)/dashboard/memory/components/EmbeddingSourceSelector", () => ({
  default: ({ providers }: Props) => <span>embedding {providers[0]?.provider}</span>,
}));
vi.mock("@/app/(dashboard)/dashboard/memory/components/RerankConfigCard", () => ({
  default: ({ providers }: Props) => <span>rerank {providers[0]?.provider}</span>,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("loads independent catalogs even when reranking responds first", async () => {
  const provider = (name: string) =>
    Response.json({ providers: [{ provider: name, hasKey: false, models: [] }] });
  const embedding = Promise.withResolvers<Response>();
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) =>
      url === "/api/memory/embedding-providers" ? embedding.promise : Promise.resolve(provider("B"))
    )
  );
  render(<EngineTab />);
  expect(await screen.findByText("rerank B")).toBeTruthy();
  embedding.resolve(provider("A"));
  expect(await screen.findByText("embedding A")).toBeTruthy();
  expect(screen.getByText("rerank B")).toBeTruthy();
});

it.each([
  [200, '{"pending":4}', "engine.reindexStarted 4"],
  [200, "invalid", "engine.reindexStarted 0"],
  [500, "{}", "engine.reindexFailed"],
] as const)("shows the reindex outcome for %i and %s", async (status, body, message) => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ providers: [] }))
    .mockResolvedValueOnce(new Response(body, { status }));
  vi.stubGlobal("fetch", request);
  render(<EngineTab />);
  fireEvent.click(screen.getByTestId("reindex-now-button"));
  expect(await screen.findByText(message)).toBeTruthy();
  expect(request).toHaveBeenLastCalledWith(
    "/api/memory/reindex",
    expect.objectContaining({ method: "POST", body: JSON.stringify({ force: false }) })
  );
});
