import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { getOcrProvider } from "@omniroute/open-sse/config/ocrRegistry.ts";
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

function mockOcrCatalog() {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/keys") return Response.json({ keys: [] });
    if (init?.method === "POST") return Response.json({ pages: [] });
    const provider = getOcrProvider(url.split("/")[4]);
    const data = provider?.models.map(({ id }) => ({
      id,
      type: "ocr",
      qualifiedId: `${provider.id}/${id}`,
    }));
    return Response.json({ data });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

it.each(["nutrient", "unstructured", "llamaparse", "datalab", "evren"])(
  "requires a compatible data URL before running OCR with %s",
  async (provider) => {
    const fetchMock = mockOcrCatalog();
    render(renderKindPanel("ocr", provider));
    const field = await screen.findByRole<HTMLInputElement>("textbox", { name: "Document URL" });
    const run = screen.getByRole<HTMLButtonElement>("button", { name: /Run/ });
    expect(field.value).toBe("");
    const hint = provider === "evren" ? /Base64 image data URL/ : /data URL/;
    expect(screen.getByText(hint)).toBeTruthy();
    expect(run.disabled).toBe(true);
    fireEvent.change(field, { target: { value: "https://example.com/document.pdf" } });
    expect(run.disabled).toBe(true);
    fireEvent.change(field, { target: { value: "data:application/pdf;base64," } });
    expect(run.disabled).toBe(true);

    const pdf = "data:application/pdf;base64,JVBERi0xLjQK";
    fireEvent.change(field, { target: { value: pdf } });
    if (provider === "evren") {
      expect(run.disabled).toBe(true);
      fireEvent.change(field, { target: { value: "data:image/png;base64,iVBORw0KGgo=" } });
    }
    expect(run.disabled).toBe(false);
    fireEvent.click(run);
    await screen.findByText("Response");
    const posts = fetchMock.mock.calls.filter(([, init]) => init?.method === "POST");
    expect(posts).toHaveLength(1);
    expect(posts[0][0]).toBe("/api/v1/ocr");
    expect(JSON.parse(String(posts[0][1]?.body)).document.document_url).toBe(field.value);
  }
);

it("keeps the remote PDF for URL-capable OCR providers across provider changes", async () => {
  mockOcrCatalog();
  const { rerender } = render(renderKindPanel("ocr", "mistral"));
  const sample = "https://arxiv.org/pdf/2201.04234";
  await screen.findByDisplayValue(sample);
  rerender(renderKindPanel("ocr", "evren"));
  const field = await screen.findByRole<HTMLInputElement>("textbox", { name: "Document URL" });
  expect(field.value).toBe("");
  fireEvent.change(field, { target: { value: "data:image/png;base64,iVBORw0KGgo=" } });
  rerender(renderKindPanel("ocr", "ocr-space"));
  await screen.findByDisplayValue(sample);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: /Run/ }).disabled).toBe(false);
});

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
