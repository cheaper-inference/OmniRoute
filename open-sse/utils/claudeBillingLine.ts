const ANTHROPIC_BILLING_LINE = /^x-anthropic-billing-header:[^\n]*(?:\r?\n)?/i;

/**
 * Drop Claude Code's per-request `x-anthropic-billing-header` line from a Messages body.
 * It sits before the cache breakpoints, so a rotating hash would invalidate the cached prefix.
 */
export function stripClaudeSystemBillingLine(body: Record<string, unknown>): void {
  const { system } = body;
  if (typeof system === "string" && ANTHROPIC_BILLING_LINE.test(system)) {
    const text = system.replace(ANTHROPIC_BILLING_LINE, "");
    if (text) body.system = text;
    else delete body.system;
  } else if (Array.isArray(system)) {
    body.system = system.flatMap((block: { text?: unknown } | null) => {
      const text = block?.text;
      if (typeof text !== "string" || !ANTHROPIC_BILLING_LINE.test(text)) return [block];
      const rest = text.replace(ANTHROPIC_BILLING_LINE, "");
      return rest ? [{ ...block, text: rest }] : [];
    });
  }
}
