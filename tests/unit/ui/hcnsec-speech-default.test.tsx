// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MediaPageClient from "@/app/(dashboard)/dashboard/cache/media/MediaPageClient";
import { TtsExampleCard } from "@/app/(dashboard)/dashboard/media-providers/components/TtsExampleCard";
import { kitSelectByLabel, kitSelectValue } from "../../helpers/kitSelect";

const speechModel = "stepaudio-2.5-tts";
const voice = "cixingnansheng";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("selects the HCNSec voice and MP3 for a connected provider in the media playground", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ connections: [{ provider: "hcnsec" }] }))
  );
  render(<MediaPageClient />);
  fireEvent.click(screen.getByRole("tab", { name: "Text to Speech" }));

  await waitFor(() => expect(kitSelectValue(kitSelectByLabel("Provider"))).toBe("hcnsec"));
  expect(kitSelectValue(kitSelectByLabel("Model"))).toBe(`hcnsec/${speechModel}`);
  expect(kitSelectValue(kitSelectByLabel("Voice"))).toBe(voice);
  expect(kitSelectValue(kitSelectByLabel("Format"))).toBe("mp3");
});

it("retries the speech catalog safely and uses the recovered HCNSec model and voice", async () => {
  let attempts = 0;
  const fetchMock = vi.fn(async (input: RequestInfo | URL, _init?: RequestInit) => {
    if (String(input) === "/api/v1/providers/hcnsec/models?subtype=speech") {
      if (++attempts === 1) {
        return Response.json({ error: { message: "upstream diagnostics" } }, { status: 503 });
      }
      return Response.json({
        data: [
          {
            id: speechModel,
            qualifiedId: `hcnsec/${speechModel}`,
            type: "audio",
            subtype: "speech",
          },
        ],
      });
    }
    if (String(input) === "/api/keys") return Response.json({ keys: [] });
    if (String(input) === "/api/provider-models?provider=hcnsec") {
      return Response.json({ models: [] });
    }
    return new Response(null, { status: 502 });
  });
  vi.stubGlobal("fetch", fetchMock);
  render(<TtsExampleCard providerId="hcnsec" />);

  expect((await screen.findByRole("alert")).textContent).toContain("Failed to fetch models");
  expect(screen.queryByText(/upstream diagnostics/)).toBeNull();
  expect(kitSelectValue(kitSelectByLabel("Model"))).toBe("");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: /Run/ }).disabled).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  await waitFor(() =>
    expect(kitSelectValue(kitSelectByLabel("Model"))).toBe(`hcnsec/${speechModel}`)
  );
  expect(attempts).toBe(2);
  expect(screen.queryByRole("alert")).toBeNull();
  expect(fetchMock.mock.calls.every(([, init]) => (init?.method ?? "GET") === "GET")).toBe(true);
  expect(kitSelectValue(kitSelectByLabel("Voice"))).toBe(voice);
  fireEvent.click(screen.getByRole("button", { name: /Run/ }));
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/audio/speech",
      expect.objectContaining({ method: "POST" })
    )
  );
  const init = fetchMock.mock.calls.find(([url]) => url === "/api/v1/audio/speech")?.[1];
  expect(JSON.parse(String(init?.body))).toMatchObject({ model: `hcnsec/${speechModel}`, voice });
  await screen.findByText("HTTP 502");
});

it("does not reintroduce hidden speech models from the static provider registry", async () => {
  const fetchMock = vi.fn(async () => Response.json({ data: [], keys: [], models: [] }));
  vi.stubGlobal("fetch", fetchMock);
  render(<TtsExampleCard providerId="hcnsec" />);
  await waitFor(() =>
    expect(fetchMock).toHaveBeenCalledWith("/api/v1/providers/hcnsec/models?subtype=speech")
  );
  expect(kitSelectValue(kitSelectByLabel("Model"))).toBe("");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: /Run/ }).disabled).toBe(true);
});
