// @vitest-environment node
import { expect, it, vi } from "vitest";
import { validateAndAddSchema } from "@/lib/modelValidation/http";
import { validateAndAddModel } from "@/lib/modelValidation/service";

const snapshot = vi.hoisted(() => vi.fn());
vi.mock("@/lib/db/validatedModels", () => ({ createValidationSnapshot: snapshot }));
vi.mock("@/lib/modelValidation/runner", () => ({}));
vi.mock("@/lib/modelValidation/pluginFence", () => ({
  createValidationPluginFence: () => ({ assertIdle: vi.fn() }),
}));
vi.mock("@/lib/plugins/executionGuard", () => ({}));

const input = validateAndAddSchema.parse({
  provider: "example",
  modelId: "test",
  connectionId: "sample",
  allowInference: true,
});

it.each(["AbortError", "TimeoutError"])(
  "maps %s to 408 and releases the connection",
  async (name) => {
    const signal = new AbortController().signal;
    const failure = Object.assign(new Error("cancelled"), { name });
    const other = { name };
    snapshot
      .mockImplementationOnce(() => {
        throw failure;
      })
      .mockImplementationOnce(() => {
        throw other;
      });
    await expect(validateAndAddModel(input, signal)).rejects.toMatchObject({
      status: 408,
      code: "MODEL_VALIDATION_TIMEOUT",
    });
    await expect(validateAndAddModel(input, signal)).rejects.toBe(other);
  }
);

it("preserves unrelated validation errors", async () => {
  const failure = new Error("snapshot unavailable");
  snapshot.mockImplementationOnce(() => {
    throw failure;
  });
  await expect(validateAndAddModel(input, new AbortController().signal)).rejects.toBe(failure);
});
