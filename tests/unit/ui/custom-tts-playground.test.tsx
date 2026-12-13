import { act, type ChangeEventHandler, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { TtsExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/TtsExampleCard";

vi.mock("next-intl", () => {
  const translate = (key: string) => key;
  return { useTranslations: () => translate };
});

vi.mock("@/app/(dashboard)/dashboard/providers/hooks/useApiKey", () => ({
  useApiKey: () => ({ apiKey: "", keys: [] }),
}));

vi.mock("@/app/(dashboard)/dashboard/media-providers/components/PlaygroundCard", () => ({
  PlaygroundCard: ({ children, onRun }: { children: ReactNode; onRun: () => void }) => (
    <>
      {children}
      <button onClick={onRun}>run</button>
    </>
  ),
}));

vi.mock("@/shared/components/Select", () => ({
  default: ({
    label,
    options,
    value,
    onChange,
  }: {
    label: string;
    options: { label: string; value: string }[];
    value: string;
    onChange: ChangeEventHandler<HTMLSelectElement>;
  }) => (
    <select aria-label={label} value={value} onChange={onChange}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
}));

it("adds a TTS model to the picker, sends the qualified id with the provider's default voice, and removes it", async () => {
  const id = "gemini-next-release-tts";
  const speechModel = { id, apiFormat: "audio-speech", supportedEndpoints: ["audio-speech"] };
  const builtIn = {
    id: "gemini-2.5-flash-preview-tts",
    qualifiedId: "google/gemini-2.5-flash-preview-tts",
  };
  let registered = false;
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/v1/providers/gemini/models?subtype=speech") {
      return Response.json({
        data: [builtIn, ...(registered ? [{ id, qualifiedId: `google/${id}` }] : [])],
      });
    }
    if (url.startsWith("/api/provider-models")) {
      if (init?.method === "POST") {
        expect(JSON.parse(String(init.body))).toEqual({
          provider: "gemini",
          modelId: id,
          apiFormat: speechModel.apiFormat,
          supportedEndpoints: speechModel.supportedEndpoints,
        });
        registered = true;
        return Response.json({ model: speechModel });
      }
      if (init?.method === "DELETE") {
        expect(new URL(url, "http://localhost").searchParams.get("model")).toBe(id);
        registered = false;
        return Response.json({ removed: true });
      }
      return Response.json({ models: registered ? [speechModel] : [] });
    }
    return new Response(null, { status: 400 });
  });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);

  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const picker = () => container.querySelector<HTMLSelectElement>('select[aria-label="model"]')!;
  const button = (label: string) =>
    [...container.querySelectorAll("button")].find((node) => node.textContent === label)!;
  try {
    await act(async () => root.render(<TtsExampleCard providerId="gemini" />));
    const input = container.querySelector<HTMLInputElement>('input[name="modelId"]');
    expect(input).not.toBeNull();
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, id);
      input!.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await act(async () => button("addModel").click());
    expect([...picker().options].map((option) => option.value)).toContain(`google/${id}`);
    await act(async () => {
      picker().value = `google/${id}`;
      picker().dispatchEvent(new Event("change", { bubbles: true }));
    });
    await act(async () => button("run").click());
    const speech = fetchMock.mock.calls.find(([url]) => url === "/api/v1/audio/speech");
    expect(JSON.parse(String(speech?.[1]?.body))).toMatchObject({ model: `google/${id}` });
    expect(JSON.parse(String(speech?.[1]?.body))).not.toHaveProperty("voice");
    await act(async () => button("removeCustomModel").click());
    expect([...picker().options].map((option) => option.value)).toEqual([builtIn.qualifiedId]);
    expect(picker().value).toBe(builtIn.qualifiedId);
  } finally {
    await act(async () => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  }
});
