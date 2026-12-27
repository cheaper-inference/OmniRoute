import React, { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DestinationStep from "@/app/(dashboard)/dashboard/batch/components/wizard/DestinationStep";
import type { WizardDestination } from "@/lib/batches/types";

afterEach(cleanup);

function setup() {
  const changed = vi.fn();
  function Harness() {
    const [destination, setDestination] = useState<WizardDestination | null>(null);
    return (
      <DestinationStep
        destination={destination}
        availableProviders={[
          { id: "openai", name: "OpenAI", models: ["first", "second"] },
          { id: "gemini", name: "Gemini", models: [] },
          { id: "other", name: "Unsupported", models: ["excluded"] },
        ]}
        onChange={(value) => {
          changed(value);
          setDestination(value);
        }}
      />
    );
  }
  render(<Harness />);
  const provider = screen.getByLabelText<HTMLSelectElement>("Provider");
  const model = screen.getByLabelText<HTMLSelectElement>("Model");
  const endpoint = screen.getByLabelText<HTMLSelectElement>("Endpoint");
  fireEvent.change(provider, { target: { value: "openai" } });
  return { changed, provider, model, endpoint };
}

it("preserves the endpoint but clears the previous model when the new catalog is empty", () => {
  const { changed, provider, model, endpoint } = setup();
  expect(screen.queryByRole("option", { name: "Unsupported" })).toBeNull();
  expect(model.value).toBe("first");
  fireEvent.change(model, { target: { value: "second" } });
  fireEvent.change(endpoint, { target: { value: "/v1/responses" } });
  expect(changed).toHaveBeenLastCalledWith({
    provider: "openai",
    model: "second",
    endpoint: "/v1/responses",
  });
  fireEvent.change(provider, { target: { value: "gemini" } });
  expect(changed).toHaveBeenLastCalledWith({
    provider: "gemini",
    model: "",
    endpoint: "/v1/responses",
  });
  expect(model.disabled).toBe(true);
  expect(model.value).toBe("");
  expect(endpoint.value).toBe("/v1/responses");
});

it("resets the destination and disables both dependent fields when the provider is cleared", () => {
  const { changed, provider, model, endpoint } = setup();
  fireEvent.change(endpoint, { target: { value: "/v1/responses" } });
  fireEvent.change(provider, { target: { value: "" } });
  expect(changed).toHaveBeenLastCalledWith(null);
  expect(model.disabled).toBe(true);
  expect(endpoint.disabled).toBe(true);
  expect(endpoint.value).toBe("/v1/chat/completions");
});
