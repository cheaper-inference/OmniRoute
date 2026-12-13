// @vitest-environment jsdom
// KEA-10337: Media > Text to Speech listed the OpenAI stock voices for AWS Polly, which Polly
// rejects. The voice list must be Polly's own voices, the ones the chosen engine supports.
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MediaPageClient from "@/app/(dashboard)/dashboard/cache/media/MediaPageClient";
import {
  chooseKitSelectValue,
  kitSelectByLabel,
  kitSelectOptions,
  kitSelectValue,
} from "../../helpers/kitSelect";

const OPENAI_VOICES = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const voiceValues = () => kitSelectOptions(kitSelectByLabel("Voice")).map((o) => o.value);

it("lists the Polly voices of the chosen engine and sends one Polly accepts", async () => {
  const fetchMock = vi.fn(async (input: RequestInfo | URL, _init?: RequestInit) => {
    if (String(input).includes("/audio/speech")) return new Response(null, { status: 502 });
    return Response.json({ connections: [{ provider: "aws-polly" }] });
  });
  vi.stubGlobal("fetch", fetchMock);
  render(<MediaPageClient />);
  fireEvent.click(screen.getByRole("tab", { name: "Text to Speech" }));
  await waitFor(() => expect(kitSelectValue(kitSelectByLabel("Provider"))).toBe("aws-polly"));
  expect(kitSelectValue(kitSelectByLabel("Model"))).toBe("aws-polly/standard");

  // Standard engine: Polly's standard en-US voices, none of OpenAI's.
  const standard = voiceValues();
  expect(standard).toEqual(
    expect.arrayContaining(["Joanna", "Matthew", "Ivy", "Kendra", "Kimberly", "Salli", "Joey"])
  );
  for (const openai of OPENAI_VOICES) expect(standard).not.toContain(openai);
  expect(standard).not.toContain("Ruth"); // neural, long-form and generative only
  expect(kitSelectValue(kitSelectByLabel("Voice"))).toBe("Joanna");

  // Long-form has no Joanna: the voice moves to one the engine has.
  chooseKitSelectValue(kitSelectByLabel("Model"), "aws-polly/long-form");
  expect(voiceValues()).toEqual(["Danielle", "Gregory", "Ruth", "Patrick"]);
  expect(kitSelectValue(kitSelectByLabel("Voice"))).toBe("Danielle");

  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Hello" } });
  fireEvent.click(screen.getByRole("button", { name: /Synthesize Speech/ }));
  await waitFor(() =>
    expect(fetchMock.mock.calls.some(([url]) => String(url).includes("/audio/speech"))).toBe(true)
  );
  const init = fetchMock.mock.calls.find(([url]) => String(url).includes("/audio/speech"))?.[1];
  expect(JSON.parse(String(init?.body))).toMatchObject({
    model: "aws-polly/long-form",
    voice: "Danielle",
  });
});
