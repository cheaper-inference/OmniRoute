import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useConnectionTestModelDraft } from "@/shared/components/useConnectionTestModelDraft";

afterEach(cleanup);

function payload(draft: ReturnType<typeof useConnectionTestModelDraft>) {
  const data = { connectionTestModel: "previous", region: "west" };
  draft.applyTo(data);
  return data;
}

it("keeps a model edit local to the original snapshot even when the connection ID is reused", () => {
  const snapshot = { id: "first" };
  const { result, rerender } = renderHook(
    (current: typeof snapshot) => useConnectionTestModelDraft(current),
    { initialProps: snapshot }
  );
  act(() => result.current.fieldProps.onChange("chosen"));
  rerender(snapshot);
  expect(payload(result.current)).toEqual({ connectionTestModel: "chosen", region: "west" });

  rerender({ ...snapshot });
  expect(payload(result.current)).toEqual({ region: "west" });
  act(() => result.current.fieldProps.onChange(""));
  expect(payload(result.current)).toEqual({ connectionTestModel: null, region: "west" });
  rerender({ id: "second" });
  expect(result.current.fieldProps.connectionId).toBe("second");
  expect(payload(result.current)).toEqual({ region: "west" });
});

it("discards late model changes while closed before reopening the same connection", () => {
  const snapshot = { id: "first" };
  const { result, rerender } = renderHook(
    (open: boolean) => useConnectionTestModelDraft(open ? snapshot : null, !open),
    { initialProps: true }
  );
  const edit = result.current.fieldProps.onChange;
  rerender(false);
  expect(result.current.fieldProps).toMatchObject({ connectionId: "", disabled: true });
  act(() => edit("late"));
  rerender(true);
  expect(result.current.fieldProps.disabled).toBe(false);
  expect(payload(result.current)).toEqual({ region: "west" });
});

it("does not attach a selection made before connection data arrives to the loaded record", () => {
  const { result, rerender } = renderHook(
    (snapshot: { id: string } | undefined) => useConnectionTestModelDraft(snapshot),
    { initialProps: undefined }
  );
  expect(result.current.fieldProps.connectionId).toBe("");
  act(() => result.current.fieldProps.onChange("unassigned"));
  expect(payload(result.current)).toEqual({ region: "west" });
  rerender({ id: "loaded" });
  expect(result.current.fieldProps.connectionId).toBe("loaded");
  expect(payload(result.current)).toEqual({ region: "west" });
});
