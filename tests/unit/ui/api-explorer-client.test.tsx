import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ApiExplorerClient } from "@/app/docs/components/ApiExplorerClient";

vi.mock("@/app/docs/lib/openapi.generated", () => ({
  OPENAPI_ENDPOINTS: [
    { method: "GET", path: "/example", summary: "Example", description: "", tag: "Examples" },
  ],
  OPENAPI_TAGS: ["Examples"],
  OPENAPI_VERSION: "1",
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function responseText() {
  render(<ApiExplorerClient />);
  fireEvent.click(screen.getByText("/example"));
  fireEvent.click(screen.getByRole("button", { name: "Send Request" }));
  const region = await screen.findByRole("region");
  return region.querySelector("pre")?.textContent;
}

it("formats JSON arrays without assuming an object response", async () => {
  const values = [null, 0, { ok: false }];
  vi.stubGlobal("fetch", async () => Response.json(values));
  expect(await responseText()).toBe(JSON.stringify(values, null, 2));
});

it("displays the message of a rejected Error", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Offline")));
  expect(await responseText()).toBe("Error: Offline");
});

it("does not display arbitrary message properties from non-Error rejections", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue({ message: "unexpected" }));
  const result = await responseText();
  expect(result).toMatch(/^Error: .+/);
  expect(result).not.toContain("unexpected");
});
