// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import OAuthErrorStep from "@/shared/components/oauthModal/OAuthErrorStep";

afterEach(cleanup);

it.each([true, false])("preserves error links and retry actions with setup return %s", (setup) => {
  const onTryAgain = vi.fn();
  const onClose = vi.fn();
  const onReturnToGitlabDuoSetup = vi.fn();
  render(
    <OAuthErrorStep
      error="See https://example.com/help"
      errorTitle="Connection failed"
      tryAgainLabel="Retry"
      cancelLabel="Cancel"
      returnToGitlabDuoSetup={setup}
      onReturnToGitlabDuoSetup={onReturnToGitlabDuoSetup}
      onTryAgain={onTryAgain}
      onClose={onClose}
    />
  );
  expect(screen.getByRole("heading", { name: "Connection failed", level: 3 })).toBeTruthy();
  expect(screen.getByRole("link").getAttribute("href")).toBe("https://example.com/help");
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(onReturnToGitlabDuoSetup).toHaveBeenCalledTimes(setup ? 1 : 0);
  expect(onTryAgain).toHaveBeenCalledTimes(setup ? 0 : 1);
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onClose).toHaveBeenCalledTimes(1);
});
