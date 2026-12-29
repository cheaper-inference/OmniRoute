import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useTrafficFilters } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/hooks/useTrafficFilters";

afterEach(cleanup);

it("combines batched filter edits and resets all selections to the initial profile", () => {
  const { result } = renderHook(useTrafficFilters);
  const initial = result.current.filters;
  expect(initial).toStrictEqual({ profile: "llm" });
  act(() => {
    result.current.setProfile("all");
    result.current.setAgent("zed");
    result.current.setStatus("2xx");
    result.current.setSource("custom-host");
    result.current.setHost("example.invalid");
    result.current.setSessionId("sample");
    result.current.setSameContext("group-a");
    result.current.toggleLive();
  });
  expect(result.current.filters).toStrictEqual({
    profile: "all",
    agent: "zed",
    status: "2xx",
    source: "custom-host",
    host: "example.invalid",
    sessionId: "sample",
    sameContextKey: "group-a",
    liveOnly: true,
  });
  act(() => result.current.reset());
  expect(result.current.filters).toStrictEqual({ profile: "llm" });
  expect(initial).toStrictEqual({ profile: "llm" });
});

it("clears a blank host and the context selection without dropping the status filter", () => {
  const { result } = renderHook(useTrafficFilters);
  act(() => {
    result.current.setStatus("error");
    result.current.setHost("example.invalid");
    result.current.setSameContext("group-b");
  });
  act(() => {
    result.current.setHost("");
    result.current.setSameContext(undefined);
    result.current.toggleLive();
    result.current.toggleLive();
  });
  expect(result.current.filters.host).toBeUndefined();
  expect(result.current.filters.sameContextKey).toBeUndefined();
  expect(result.current.filters.status).toBe("error");
  expect(result.current.filters.liveOnly).toBe(false);
});
