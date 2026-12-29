import { appendToolCallNameDelta, resolveDeclaredToolName } from "../../../utils/toolCallName.ts";
import { resolveRequestToolIdentity } from "./requestToolIdentity.ts";

type ToolMetadata = {
  customToolNames?: Iterable<string> | null;
  toolSearchToolNames?: Iterable<string> | null;
  toolSchemas?: ReadonlyMap<string, unknown> | null;
  requestToolIdentityMap?: unknown;
};
type SelectedTool = {
  name: string;
  namespace?: string;
  custom: boolean;
  toolSearch: boolean;
  wireName?: string;
};

function readLedgerEntries(ledger: unknown): Array<[unknown, unknown]> {
  if (ledger instanceof Map) return [...ledger];
  return ledger && typeof ledger === "object" ? Object.entries(ledger) : [];
}

function toStringKeys(entries: Array<[unknown, unknown]>): string[] {
  return entries.map(([key]) => (typeof key === "string" ? key : "")).filter(Boolean);
}

/** Per-response decisions: defer partial/unknown names, then freeze the published
 * identity and type. The caller buffers arguments and resets a replaced call ID. */
export class ToolCallLifecycle {
  private readonly metadata: ToolMetadata & { customToolNames: Set<string> };
  private readonly toolSearchNames: Set<string> | null;
  private readonly declaredNames: Set<string>;
  private readonly wireSpellings: Set<string>;
  private readonly selected = new Map<string, SelectedTool>();
  private readonly identities = new Map<string, { namespace: string; name: string }>();
  private readonly aliases = new Map<string, Set<string>>();

  constructor(
    metadata: ToolMetadata,
    private readonly nativeApplyPatch = false
  ) {
    this.metadata = { ...metadata, customToolNames: new Set(metadata.customToolNames || []) };
    this.toolSearchNames =
      metadata.toolSearchToolNames != null ? new Set(metadata.toolSearchToolNames) : null;
    const entries = readLedgerEntries(this.metadata.requestToolIdentityMap);
    this.declaredNames = new Set([
      ...this.metadata.customToolNames,
      ...(this.toolSearchNames || []),
      ...(metadata.toolSchemas?.keys() || []),
      ...toStringKeys(entries),
    ]);
    for (const [wireName, value] of entries) this.addIdentity(wireName, value);
    this.wireSpellings = this.buildWireSpellings();
  }

  private buildWireSpellings(): Set<string> {
    const spellings = new Set([...this.declaredNames, ...this.aliases.keys()]);
    for (const name of this.declaredNames) {
      if (this.identities.has(name)) continue;
      const separator = name.lastIndexOf("__");
      if (separator > 0) {
        spellings.add(name.slice(separator + 2));
        spellings.add(`${name.slice(0, separator)}.${name.slice(separator + 2)}`);
      }
    }
    return spellings;
  }

  private addIdentity(wireName: unknown, value: unknown): void {
    if (
      typeof wireName !== "string" ||
      !wireName ||
      !value ||
      typeof value !== "object" ||
      Array.isArray(value)
    )
      return;
    const { namespace, name } = value as Record<string, unknown>;
    if (typeof namespace !== "string" || !namespace || typeof name !== "string" || !name) return;
    this.identities.set(wireName, { namespace, name });
    for (const alias of [name, `${namespace}.${name}`]) {
      const names = this.aliases.get(alias) ?? new Set<string>();
      names.add(wireName);
      this.aliases.set(alias, names);
    }
  }

  private declaredName(name: string): string | null {
    // Literal declarations (including flat dotted names) win over ledger aliases.
    if (this.declaredNames.has(name)) return name;
    const aliases = this.aliases.get(name);
    if (aliases) return aliases.size === 1 ? [...aliases][0] : null;
    return resolveDeclaredToolName(this.declaredNames, name, this.metadata.toolSchemas?.keys());
  }

  private isToolSearchCall(name: string, declared: string | null): boolean {
    if (this.toolSearchNames === null) return name === "tool_search";
    return Boolean(
      (declared && this.toolSearchNames.has(declared)) || this.toolSearchNames.has(name)
    );
  }

  private isCustomCall(declared: string | null, nativePatch: boolean): boolean {
    return nativePatch || Boolean(declared && this.metadata.customToolNames.has(declared));
  }

  private lookupIdentity(name: string, declared: string | null) {
    const literalFlat = this.metadata.toolSchemas?.has(name) && !this.identities.has(name);
    if (literalFlat || (!declared && this.declaredNames.size > 0)) return null;
    return (
      (declared ? this.identities.get(declared) : undefined) ??
      resolveRequestToolIdentity(this.metadata.requestToolIdentityMap, name, {
        explicitNames: this.metadata.toolSchemas?.keys(),
      })
    );
  }

  appendName(index: string | number, previous: string, incoming: unknown): string {
    if (this.selected.has(String(index))) return previous;
    return appendToolCallNameDelta(previous, incoming, this.wireSpellings);
  }

  reset(index: string | number): void {
    this.selected.delete(String(index));
  }

  get(index: string | number): SelectedTool | undefined {
    return this.selected.get(String(index));
  }

  select(index: string | number, name: string, terminal = false): SelectedTool | null {
    const published = this.get(index);
    if (published) return published;
    const declared = this.declaredName(name);
    const nativePatch = this.isNativePatch(name);
    const nativeToolSearch = this.toolSearchNames === null && name === "tool_search";
    // Even an exact name may still be a prefix of a longer declaration. Wait for
    // the terminal boundary rather than guess which declared call was intended.
    const isPrefix = [...this.wireSpellings].some(
      (candidate) => candidate !== name && candidate.startsWith(name)
    );
    if (!terminal && ((!declared && !nativePatch && !nativeToolSearch) || isPrefix)) return null;
    const selection = this.resolveSelection(name, declared, nativePatch);

    this.selected.set(String(index), selection);
    return selection;
  }

  /** The tool a complete name is published as. Unlike `select`, it records nothing. */
  resolve(name: string): SelectedTool {
    return this.resolveSelection(name, this.declaredName(name), this.isNativePatch(name));
  }

  private isNativePatch(name: string): boolean {
    return (
      this.nativeApplyPatch &&
      /^(apply_patch|applypatch)$/i.test(name) &&
      !this.metadata.toolSchemas?.has(name)
    );
  }

  private resolveSelection(
    name: string,
    declared: string | null,
    nativePatch: boolean
  ): SelectedTool {
    const toolSearch = this.isToolSearchCall(name, declared);
    const custom = !toolSearch && this.isCustomCall(declared, nativePatch);
    const identity = this.lookupIdentity(name, declared);
    const wireName = identity ? this.wireNameFor(identity, declared, name) : undefined;
    return {
      name: identity?.name ?? name,
      ...(identity ? { namespace: identity.namespace } : {}),
      ...(wireName ? { wireName } : {}),
      custom,
      toolSearch,
    };
  }

  // The request's wire spelling of a namespaced tool: its leaf `name` alone can collide
  // with a flat tool of the same name, so schema lookup must use the declared key.
  private wireNameFor(
    identity: { namespace: string; name: string },
    declared: string | null,
    name: string
  ): string | undefined {
    if (declared && this.identities.has(declared)) return declared;
    for (const [wire, entry] of this.identities) {
      if (entry.namespace === identity.namespace && entry.name === identity.name) return wire;
    }
    return this.metadata.toolSchemas?.has(name) ? name : undefined;
  }
}

const lifecycles = new WeakMap<object, ToolCallLifecycle>();

/** Translator state arrives from initState and acquires request metadata before
 * its first tool delta. Keep lifecycle bookkeeping private to that response. */
export function translatorToolCallLifecycle(state: ToolMetadata): ToolCallLifecycle {
  let lifecycle = lifecycles.get(state);
  if (!lifecycle) {
    lifecycle = new ToolCallLifecycle(state, true);
    lifecycles.set(state, lifecycle);
  }
  return lifecycle;
}
