import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import OAuthModal from "@/shared/components/OAuthModal";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("collects the enterprise hostname before starting QwenWork device authorization", async () => {
  const verify = "https://acme.vpc.qwenwork.cn/device/selectAccounts";
  const fetchMock = vi.fn(async (_url: string) =>
    Response.json({
      device_code: "nonce",
      codeVerifier: "verifier",
      verification_uri_complete: verify,
      expires_in: 300,
      interval: 60,
    })
  );
  vi.stubGlobal("fetch", fetchMock);
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  render(
    <OAuthModal
      isOpen
      provider="qwenwork-enterprise"
      providerInfo={{ name: "QwenWork Enterprise" }}
      onClose={() => {}}
      onSuccess={() => {}}
    />
  );
  const input = await screen.findByRole("textbox", { name: "QwenWork Enterprise hostname" });
  const connect = screen.getByRole("button", { name: "Connect" });
  expect((connect as HTMLButtonElement).disabled).toBe(true);
  expect(fetchMock).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: "acme.vpc.qwenwork.cn" } });
  fireEvent.click(connect);
  await waitFor(() => expect(open).toHaveBeenCalledWith(verify, "_blank", "noopener,noreferrer"));
  const url = new URL(fetchMock.mock.calls[0][0]);
  expect(url.pathname).toBe("/api/oauth/qwenwork-enterprise/device-code");
  expect(url.searchParams.get("domain")).toBe("acme.vpc.qwenwork.cn");
});
