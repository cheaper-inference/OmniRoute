// @vitest-environment jsdom
// #24547: Media > Text to Speech offered ElevenLabs voices that ElevenLabs retires on 2026-12-31.
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MediaPageClient from "@/app/(dashboard)/dashboard/cache/media/MediaPageClient";
import { RETIRED_DEFAULT_VOICE_IDS } from "../../helpers/elevenLabsDefaultVoices";
import { kitSelectByLabel, kitSelectOptions, kitSelectValue } from "../../helpers/kitSelect";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("offers no retired ElevenLabs voice", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ connections: [{ provider: "elevenlabs" }] }))
  );
  render(<MediaPageClient />);
  fireEvent.click(screen.getByRole("tab", { name: "Text to Speech" }));
  await waitFor(() => expect(kitSelectValue(kitSelectByLabel("Provider"))).toBe("elevenlabs"));

  const voices = kitSelectOptions(kitSelectByLabel("Voice"));
  expect(voices.filter((voice) => RETIRED_DEFAULT_VOICE_IDS[voice.value])).toEqual([]);
  expect(voices.map((voice) => voice.value)).toContain("21m00Tcm4TlvDq8ikWAM");
  expect(voices).toHaveLength(7);
});
