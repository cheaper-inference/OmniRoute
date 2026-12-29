import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useToolsBuilder } from "@/app/(dashboard)/dashboard/playground/hooks/useToolsBuilder";
import type { ToolDefinition } from "@/lib/playground/codeExport";

afterEach(cleanup);

function tool(name: string): ToolDefinition {
  return { type: "function", function: { name, parameters: {} } };
}

it("keeps validation messages attached to surviving tools when a middle row is removed", () => {
  const { result } = renderHook(useToolsBuilder);
  act(() => {
    for (const name of ["first", "middle", "last"]) result.current.add(tool(name));
    result.current.update(0, tool(""));
    result.current.update(1, tool("x".repeat(65)));
    const invalid = tool("last");
    invalid.function.description = "x".repeat(1025);
    result.current.update(2, invalid);
  });
  const errors = result.current.errors;
  expect(errors.size).toBe(3);
  expect(new Set(errors.values()).size).toBe(3);

  act(() => result.current.remove(1));
  expect(result.current.tools).toEqual([tool("first"), tool("last")]);
  expect(result.current.errors).toEqual(
    new Map([
      [0, errors.get(0)],
      [1, errors.get(2)],
    ])
  );

  act(() => {
    result.current.update(1, tool("corrected"));
  });
  expect(result.current.errors).toEqual(new Map([[0, errors.get(0)]]));
  expect(result.current.tools).toEqual([tool("first"), tool("corrected")]);
});

it("ignores an edit targeting the former last index after deletion", () => {
  const { result } = renderHook(useToolsBuilder);
  act(() => {
    result.current.add(tool("keep"));
    result.current.add(tool("remove"));
    result.current.remove(1);
    result.current.update(1, tool("late"));
  });
  expect(result.current.tools).toEqual([tool("keep")]);
  expect(result.current.errors.size).toBe(0);
});
