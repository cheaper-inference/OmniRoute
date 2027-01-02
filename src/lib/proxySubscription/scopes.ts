/**
 * Pure, dependency-free resolution of which scope(s) a subscription's synced
 * proxy pool should be bound to.
 *
 * Extracted from `subscriptionService.resolveTargetScopes` so the routing
 * rule is unit-testable without the full DB / Next.js stack.
 */

import { isFeedlessSubscription } from "./due";

export type TargetScope = { scope: "global" | "provider" | "account"; scopeId: string | null };

/** In front of a connection id, for a rule about one connection in place of a provider. */
export const ACCOUNT_RULE_PREFIX = "account:";

export interface ScopeInput {
  mode: "global" | "rule";
  ruleProviders?: string[] | null;
  url?: string;
}

/**
 * Resolve the target scopes for a subscription.
 *
 *  - `global` mode (or `rule` mode with no providers selected) binds the
 *    global scope, so every provider's traffic is proxied.
 *  - `rule` mode with providers binds one provider scope per selected
 *    provider, so only those providers' traffic is proxied and the rest go
 *    direct. An `account:<connection>` entry binds that connection only.
 */
export function resolveTargetScopes(sub: ScopeInput): TargetScope[] {
  if (isFeedlessSubscription(sub.url)) return [];
  if (sub.mode === "rule" && sub.ruleProviders && sub.ruleProviders.length > 0) {
    return sub.ruleProviders.map((rule) =>
      rule.startsWith(ACCOUNT_RULE_PREFIX)
        ? { scope: "account" as const, scopeId: rule.slice(ACCOUNT_RULE_PREFIX.length) }
        : { scope: "provider" as const, scopeId: rule }
    );
  }
  // global mode, or rule mode with no providers selected → bind global.
  return [{ scope: "global" as const, scopeId: null }];
}
