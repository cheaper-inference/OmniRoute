import { parse, stringify } from "smol-toml";

export type CodexConfigDocument = Record<string, unknown>;

let pendingConfigWrite = Promise.resolve();

/** Keep config and catalog writes ordered across the settings and profiles routes. */
export function withCodexConfigWrite<T>(write: () => Promise<T>): Promise<T> {
  const result = pendingConfigWrite.then(write);
  pendingConfigWrite = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

// Preserve TOML integer and float types when rewriting the configuration.
export const parseCodexConfig = (content: string): CodexConfigDocument =>
  parse(content, { integersAsBigInt: true });

export const stringifyCodexConfig = (doc: CodexConfigDocument) =>
  stringify(doc, { numbersAsFloat: true }) + "\n";

export function tryParseCodexConfig(content: unknown): CodexConfigDocument | null {
  if (typeof content !== "string") return null;
  try {
    return parseCodexConfig(content);
  } catch {
    return null;
  }
}

export function readCodexContextWindow(doc: CodexConfigDocument | null): number | null {
  const value = doc?.model_context_window;
  if (typeof value !== "bigint" || value < 1n || value > 100_000_000n) return null;
  return Number(value);
}

export function setCodexContextWindow(doc: CodexConfigDocument, tokens: number | null): void {
  if (tokens === null) {
    delete doc.model_context_window;
  } else {
    doc.model_context_window = BigInt(tokens);
  }
}
