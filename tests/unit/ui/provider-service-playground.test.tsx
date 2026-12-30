import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { renderKindPanel } from "@/app/(dashboard)/dashboard/providers/[id]/components/ProviderPlaygroundPanel";
import { kitSelectByLabel, kitSelectValue } from "../../helpers/kitSelect";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const media = [
  ["image", "/api/v1/images/generations"],
  ["video", "/api/v1/videos/generations"],
  ["embedding", "/api/v1/embeddings"],
  ["ocr", "/api/v1/ocr"],
  ["music", "/api/v1/music/generations"],
] as const;

function mockProvider() {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/keys") return Response.json({ keys: [] });
    if (init?.method === "POST") return Response.json({}, { status: 502 });
    if (url === "/api/v1/providers/mixed/models?view=services") {
      return Response.json({
        data: [
          { type: "chat", id: "first" },
          { type: "audio", subtype: "speech", id: "speech" },
          {
            type: "audio",
            subtype: "transcription",
            id: "nested/asr",
            qualifiedId: "alias/nested/asr",
          },
          ...media.map(([type]) => ({
            type,
            id: `nested/${type}`,
            qualifiedId: `alias/nested/${type}`,
          })),
        ],
      });
    }
    return Response.json({ data: [{ id: "chat-only", type: "chat" }] });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

for (const [kind, endpoint] of media) {
  it(`sends only the selected ${kind} model with its complete catalog prefix`, async () => {
    const fetchMock = mockProvider();
    render(renderKindPanel(kind, "mixed"));
    const run = await screen.findByRole("button", { name: /Run/ });
    const qualified = `alias/nested/${kind}`;
    expect(kitSelectValue(kitSelectByLabel("Model"))).toBe(qualified);
    fireEvent.click(run);
    await screen.findByText("HTTP 502");
    const posts = fetchMock.mock.calls.filter(([, init]) => init?.method === "POST");
    expect(posts).toHaveLength(1);
    expect(posts[0][0]).toBe(endpoint);
    expect(JSON.parse(String(posts[0][1]?.body))).toMatchObject({ model: qualified });
  });
}

it("selects transcription, not speech, and keeps the full model in multipart requests", async () => {
  const fetchMock = mockProvider();
  const { container } = render(renderKindPanel("stt", "mixed"));
  const run = await screen.findByRole("button", { name: /Run/ });
  expect(kitSelectValue(kitSelectByLabel("Model"))).toBe("alias/nested/asr");
  const file = new File(["audio"], "sample.wav", { type: "audio/wav" });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } });
  fireEvent.click(run);
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/audio/transcriptions",
      expect.objectContaining({ method: "POST" })
    )
  );
  const init = fetchMock.mock.calls.find(([, opts]) => opts?.method === "POST")?.[1];
  expect((init?.body as FormData).get("model")).toBe("alias/nested/asr");
});

it("drops the previous image choice on provider change without auto-syncing or inventing a fallback", async () => {
  const fetchMock = mockProvider();
  const { rerender } = render(renderKindPanel("image", "mixed"));
  await screen.findByRole("button", { name: /Run/ });
  rerender(renderKindPanel("image", "other"));
  await screen.findByText(/No models available/);
  expect(screen.queryByRole("button", { name: /Run/ })).toBeNull();
  expect(fetchMock.mock.calls.some(([, init]) => init?.method === "POST")).toBe(false);
});
