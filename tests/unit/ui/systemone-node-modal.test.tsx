import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import en from "@/i18n/messages/en.json";
import SystemOneNodeModal from "../../../src/app/(dashboard)/dashboard/providers/components/SystemOneNodeModal";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("saves a System One node with its configured name, prefix and base URL", async () => {
  const node = {
    id: "systemone-compatible-example",
    name: "Local Decisions",
    prefix: "local-decision",
    baseUrl: "http://localhost:8000/v1",
    type: "systemone-compatible",
  };
  const fetchMock = vi.fn(async () => Response.json({ node }, { status: 201 }));
  vi.stubGlobal("fetch", fetchMock);
  const onSaved = vi.fn();
  render(<SystemOneNodeModal onClose={vi.fn()} onSaved={onSaved} />);
  const add = screen.getByRole("button", { name: en.providers.add });
  expect(add).toHaveProperty("disabled", true);
  fireEvent.change(screen.getByLabelText(new RegExp(en.providers.nameLabel)), {
    target: { value: node.name },
  });
  fireEvent.change(screen.getByLabelText(new RegExp(en.providers.prefixLabel)), {
    target: { value: node.prefix },
  });
  fireEvent.change(screen.getByLabelText(new RegExp(en.providers.baseUrlLabel)), {
    target: { value: node.baseUrl },
  });
  fireEvent.click(add);

  await waitFor(() => expect(onSaved).toHaveBeenCalledWith(node));
  expect(fetchMock).toHaveBeenCalledWith("/api/provider-nodes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: node.type,
      name: node.name,
      prefix: node.prefix,
      baseUrl: node.baseUrl,
    }),
  });
});
