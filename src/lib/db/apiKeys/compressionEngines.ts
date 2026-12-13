import { keyCompressionEnginesSchema } from "@/shared/validation/keyCompressionEngines";

export function decodeCompressionEngines(value: unknown) {
  try {
    return keyCompressionEnginesSchema.safeParse(
      typeof value === "string" ? JSON.parse(value) : value
    );
  } catch {
    return keyCompressionEnginesSchema.safeParse(undefined);
  }
}

export function parseCompressionEngines(value: unknown) {
  return value == null ? null : (decodeCompressionEngines(value).data ?? null);
}

export function appendCompressionEnginesUpdate(
  value: unknown,
  updates: string[],
  params: { compressionEngines?: string | null }
) {
  if (value === undefined) return;
  const engines = keyCompressionEnginesSchema.parse(value);
  updates.push("compression_engines = @compressionEngines");
  params.compressionEngines = engines === null ? null : JSON.stringify(engines);
}
