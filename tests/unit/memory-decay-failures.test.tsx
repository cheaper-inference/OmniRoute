// @vitest-environment node
import { expect, it, vi } from "vitest";
import { MemoryType } from "@/lib/memory/types";
import {
  type DecayCandidate,
  DEFAULT_TTL_DAYS_BY_TYPE,
  sweepDecayedMemories,
} from "@/lib/memory/typedDecay";

const { listMemoriesForDecay, deleteMemory, warn } = vi.hoisted(() => ({
  listMemoriesForDecay: vi.fn<() => Promise<DecayCandidate[]>>(),
  deleteMemory: vi.fn<(id: string) => Promise<boolean>>(),
  warn: vi.fn(),
}));
vi.mock("@/lib/memory/store", () => ({ listMemoriesForDecay, deleteMemory }));
vi.mock("../../open-sse/utils/logger.ts", () => ({ logger: () => ({ warn, info: vi.fn() }) }));

it.each([new Error("busy"), "busy"])(
  "continues after one expired entry fails to delete for %s",
  async (reason) => {
    warn.mockClear();
    listMemoriesForDecay.mockResolvedValueOnce(
      ["first", "second"].map((id) => ({
        id,
        type: MemoryType.EPISODIC,
        accessCount: 0,
        createdAt: new Date("2025-01-01"),
        lastAccessedAt: null,
      }))
    );
    deleteMemory.mockRejectedValueOnce(reason).mockResolvedValueOnce(true);
    const result = await sweepDecayedMemories({
      now: new Date("2025-03-01"),
      config: {
        enabled: true,
        ttlDaysByType: DEFAULT_TTL_DAYS_BY_TYPE,
        accessImmunityThreshold: 3,
      },
    });
    expect(warn).toHaveBeenCalledWith("memory.decay.delete.fail", { id: "first", error: "busy" });
    expect(result).toMatchObject({ scanned: 2, decayed: 2, deletedIds: ["second"] });
  }
);
