/**
 * Domain errors for the memory subsystem.
 * Kept outside `src/lib/memory/index.ts` barrel exports to preserve the pinned public surface.
 */

export class MemoryKeyConflictError extends Error {
  readonly code = "MEMORY_KEY_CONFLICT" as const;
  readonly apiKeyId: string;
  readonly key: string;
  readonly conflictingId: string;

  constructor(params: { apiKeyId: string; key: string; conflictingId: string }) {
    super(`A memory with key "${params.key}" already exists for the selected API key.`);
    this.name = "MemoryKeyConflictError";
    this.apiKeyId = params.apiKeyId;
    this.key = params.key;
    this.conflictingId = params.conflictingId;
  }
}

export function isMemoryKeyConflictError(error: unknown): error is MemoryKeyConflictError {
  return (
    error instanceof MemoryKeyConflictError ||
    (error instanceof Error &&
      error.name === "MemoryKeyConflictError" &&
      (error as { code?: unknown }).code === "MEMORY_KEY_CONFLICT")
  );
}
