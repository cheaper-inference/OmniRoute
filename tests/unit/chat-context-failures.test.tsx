// @vitest-environment node
import { expect, it, vi } from "vitest";
import { resolveCompressionSettings } from "../../open-sse/handlers/chatCore/compressionSettings.ts";
import { emitOutputStyleTelemetry } from "../../open-sse/handlers/chatCore/outputStyleTelemetry.ts";

const { read, insert } = vi.hoisted(() => ({ read: vi.fn(), insert: vi.fn() }));
vi.mock("@/lib/db/compression", () => ({ getCompressionSettings: read }));
vi.mock("@/lib/db/compressionRunTelemetry", () => ({ insertCompressionRunTelemetryRow: insert }));

it.each([new Error("unavailable"), "unavailable"])(
  "disables compression after a settings failure: %s",
  async (reason) => {
    read.mockRejectedValueOnce(reason);
    const warn = vi.fn();
    expect(await resolveCompressionSettings({ warn })).toEqual({
      settings: null,
      enabled: false,
      contextEditingEnabled: false,
    });
    expect(warn).toHaveBeenCalledWith(
      "COMPRESSION",
      "Compression settings lookup skipped: unavailable"
    );
  }
);

it.each([new Error("busy"), "busy"])(
  "logs telemetry failures in the background: %s",
  async (reason) => {
    insert.mockImplementationOnce(() => {
      throw reason;
    });
    const debug = vi.fn();
    emitOutputStyleTelemetry({
      outputStyleResult: {
        body: { messages: [], model: "example" },
        applied: false,
        skippedReason: "disabled",
      },
      skillRequestId: null,
      traceId: "test",
      effectiveModel: "example",
      provider: "test",
      compressionComboId: null,
      estimatedTokens: 42,
      log: { debug },
    });
    await vi.waitFor(() =>
      expect(debug).toHaveBeenCalledWith("COMPRESSION", "Run-telemetry emit skipped: busy")
    );
  }
);
