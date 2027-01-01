import type { CompressionAnalyticsRow } from "@/lib/db/compressionAnalytics.ts";

type AnalyticsWrite =
  | { kind: "insert"; buildRow: () => CompressionAnalyticsRow; onError: (error: unknown) => void }
  | {
      kind: "receipt";
      pendingWrite: Promise<void> | null;
      skillRequestId: string;
      usage: Record<string, unknown>;
      source: "provider" | "estimated" | "stream";
    };

/** A receipt must wait for its row before even loading the analytics store. */
export async function persistCompressionAnalytics(write: AnalyticsWrite): Promise<void> {
  try {
    if (write.kind === "receipt" && write.pendingWrite) await write.pendingWrite;
    const store = await import("@/lib/db/compressionAnalytics.ts");
    if (write.kind === "insert") {
      store.insertCompressionAnalyticsRow(write.buildRow());
    } else {
      store.attachCompressionUsageReceipt(write.skillRequestId, write.usage, write.source);
    }
  } catch (error) {
    // Receipt failures are intentionally silent, including rejected pending writes.
    if (write.kind === "insert") write.onError(error);
  }
}
