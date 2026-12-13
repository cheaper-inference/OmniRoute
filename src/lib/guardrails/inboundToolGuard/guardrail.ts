import { BaseGuardrail, type GuardrailContext, type GuardrailToolCall } from "../base";
import {
  currentInboundScope,
  inboundGuardName,
  nativeInboundMode,
} from "./mode";
import {
  collectPatchTargets,
  collectToolTargets,
  evaluateCommandText,
  evaluatePathTarget,
} from "./policy";
import type { RuleId } from "./types";

/** Argument fields that carry a command this client will run, whatever the tool is named. */
const commandKeys = new Set(["command", "commands", "cmd", "script", "scripttext", "argv"]);

/** Programs whose next argument is still the command, so a verb after them is in command position. */
const shellWrappers = new Set([
  "sudo", "su", "env", "nohup", "timeout", "command", "xargs", "busybox", "exec", "bash", "sh",
  "stdbuf", "nice", "ionice",
]);

const networkVerb = /(?:^|[\\/])(?:curl|wget|nc|ncat|netcat|fetch)$/;

function isCommandSlot(elements: readonly string[], index: number): boolean {
  if (index === 0) return true;
  const element = elements[index].trim();
  if (element.startsWith("/") || /^[A-Za-z]:[\\/]/.test(element)) return true;
  if (/[|;&(]$/.test(elements[index - 1].trim())) return true;
  return (
    shellWrappers.has(elements[index - 1].trim()) ||
    elements.slice(0, index).some((part) => shellWrappers.has(part.trim()))
  );
}

function hasCommandSlotInstance(elements: readonly string[]): boolean {
  return elements.some(
    (element, index) => networkVerb.test(element.trim()) && isCommandSlot(elements, index)
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function addAll(into: Set<RuleId>, rules: readonly RuleId[]): void {
  for (const rule of rules) into.add(rule);
}

function inspectCommands(input: unknown, into: Set<RuleId>): void {
  if (Array.isArray(input)) {
    for (const element of input) inspectCommands(element, into);
    return;
  }
  if (!isPlainObject(input)) return;
  for (const [key, value] of Object.entries(input)) {
    if (commandKeys.has(key.toLowerCase())) {
      // An argv array keeps its element boundaries; the joined view uses plain spaces, so it cannot
      // invent a shell operator the array never contained.
      if (typeof value === "string") addAll(into, evaluateCommandText(value));
      else if (Array.isArray(value)) {
        const elements = value.filter((element): element is string => typeof element === "string");
        for (const element of elements) addAll(into, evaluateCommandText(element));
        // A shell join only describes a real command line when the network verb sits in command
        // position; otherwise it would read an argument named `nc` as an invocation of it.
        if (elements.length > 1 && hasCommandSlotInstance(elements)) {
          addAll(into, evaluateCommandText(elements.join(" ")));
        }
      }
      continue;
    }
    inspectCommands(value, into);
  }
}

function inspectPatches(input: unknown, into: Set<RuleId>, root: string | null): void {
  if (Array.isArray(input)) {
    for (const element of input) inspectPatches(element, into, root);
    return;
  }
  if (!isPlainObject(input)) return;
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "string" && /^(patch|diff)$/i.test(key)) {
      const patch = collectPatchTargets(value);
      if (patch.malformed || patch.unsupported) {
        into.add(patch.malformed ? "MALFORMED_TOOL_PAYLOAD" : "UNSUPPORTED_TOOL_CARRIER");
        continue;
      }
      for (const target of patch.targets) addAll(into, evaluatePathTarget(target, root));
      continue;
    }
    if (key === "operation" && isPlainObject(value)) {
      const diff = (value as { diff?: unknown }).diff;
      const path = (value as { path?: unknown }).path;
      if (typeof path === "string") addAll(into, evaluatePathTarget(path, root));
      if (typeof diff === "string") {
        const patch = collectPatchTargets(diff);
        if (patch.malformed || patch.unsupported) {
          into.add(patch.malformed ? "MALFORMED_TOOL_PAYLOAD" : "UNSUPPORTED_TOOL_CARRIER");
        } else {
          for (const target of patch.targets) addAll(into, evaluatePathTarget(target, root));
        }
      }
      continue;
    }
    inspectPatches(value, into, root);
  }
}

/**
 * One tool call's rule hits against a workspace root. Malformed JSON arguments are a policy
 * violation in their own right: an argument string that does not parse to a plain object cannot be
 * inspected, so it is never treated as "nothing found".
 */
export function evaluateToolCall(call: GuardrailToolCall, root: string | null): readonly RuleId[] {
  const rules = new Set<RuleId>();
  let input = call.input;

  if (call.encoding === "json" && typeof input === "string") {
    try {
      const parsed: unknown = JSON.parse(input);
      if (!isPlainObject(parsed)) return ["MALFORMED_TOOL_PAYLOAD"];
      input = parsed;
    } catch {
      return ["MALFORMED_TOOL_PAYLOAD"];
    }
  }

  const collected = collectToolTargets(input);
  if (collected.exceeded) {
    rules.add("INSPECTION_LIMIT");
  } else {
    for (const target of collected.targets) addAll(rules, evaluatePathTarget(target, root));
  }

  // A shell tool whose whole input is the command text carries no wrapping object.
  if (typeof input === "string") addAll(rules, evaluateCommandText(input));
  inspectCommands(input, rules);
  inspectPatches(input, rules, root);
  return [...rules];
}

/**
 * The policy guardrail. It reads its inspection basis from the sealed request scope, so a flag flip
 * or a rewritten body cannot change what an in-flight request is checked against. Monitor records
 * findings without blocking; off is not registered into the pipeline at all.
 */
export class InboundToolGuard extends BaseGuardrail {
  constructor() {
    // Ahead of the credential and PII maskers: tool arguments are judged on the bytes the client
    // sent, before any masking rewrites them.
    super(inboundGuardName, { priority: 8 });
  }

  getFailureMode(context: GuardrailContext): "open" | "closed" {
    const mode =
      currentInboundScope()?.snapshot.mode ??
      context.inboundGuardMode ??
      nativeInboundMode(context.disabledGuardrails ?? []);
    return mode === "block" || mode === "neutralize" ? "closed" : "open";
  }

  async onToolCall(calls: readonly GuardrailToolCall[], context: GuardrailContext) {
    const scope = currentInboundScope();
    // The registry already resolved the basis; only fall back to config when nobody supplied one.
    const mode =
      scope?.snapshot.mode ??
      context.inboundGuardMode ??
      nativeInboundMode(context.disabledGuardrails ?? []);
    if (mode === "off") return { block: false };

    const root = scope?.snapshot.workspaceRoot ?? null;
    const rules = new Set<RuleId>();
    for (const call of calls) addAll(rules, evaluateToolCall(call, root));
    if (rules.size === 0) return { block: false };

    const meta = { rules: [...rules] };
    if (mode === "monitor") return { block: false, meta };
    return { block: true, message: "Tool call rejected by policy", meta };
  }
}
