import type {
  CredentialSnapshotCarrier,
  CredentialSnapshotHook,
} from "../../utils/credentialProtectionTypes.ts";

/**
 * Run the optional snapshot hook. A failure is reported as null so the preview and the log drop
 * the copy; it must never fall back to the raw client bytes.
 */
export async function scanClientSnapshot(
  hook: CredentialSnapshotHook,
  envelope: CredentialSnapshotCarrier,
  log?: { warn?: (...args: unknown[]) => void } | null
): Promise<CredentialSnapshotCarrier | null> {
  try {
    return (await hook(envelope, envelope.signal ?? null)) ?? null;
  } catch (error) {
    // The logger drops metadata objects; put the cause in the message so a dropped copy is
    // diagnosable server-side.
    log?.warn?.(
      "CHAT",
      "client snapshot scan failed:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
