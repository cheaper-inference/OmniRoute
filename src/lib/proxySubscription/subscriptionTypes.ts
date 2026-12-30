/**
 * Shared proxy-subscription contract types: the stored record, the create/
 * update payload, and the per-selector switch trace. Leaf module (imports
 * only the core-reload mode type) so schema, mirror/feed helpers, and the
 * service can all reference the shapes without importing each other.
 */
import type { CoreReloadMode as CoreReloadModeValue } from "./coreConfig/reload";

export type { CoreReloadModeValue };

export type ProxySubscriptionMode = "global" | "rule";
export type ProxySubscriptionStatus = "ok" | "error" | "empty";

export interface SelectorLastSwitchEntry {
  at: string;
  result: string;
  member: string | null;
  kind: string | null;
}

export interface ProxySubscriptionRecord {
  id: string;
  name: string;
  url: string;
  mirrorUrls: string[];
  enabled: boolean;
  mode: ProxySubscriptionMode;
  ruleProviders: string[] | null;
  localCoreEndpoint: string | null;
  updateIntervalMinutes: number;
  controlUrl: string | null;
  coreConfigPath: string | null;
  hasControlSecret: boolean;
  selectorMinGapSeconds: number;
  selectorLastSwitchAt: string | null;
  selectorLastSwitchResult: string | null;
  selectorLastSwitchMember: string | null;
  selectorLastSwitchKind: string | null;
  selectorLastSwitchBySelector: Record<string, SelectorLastSwitchEntry> | null;
  coreReloadMode: CoreReloadModeValue;
  lastFetchedAt: string | null;
  status: ProxySubscriptionStatus;
  error: string | null;
  lastNodes: unknown[] | null;
  lastErrorAt: string | null;
  consecutiveFailures: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProxySubscriptionPayload {
  name: string;
  url: string;
  mirrorUrls?: string[] | null;
  enabled?: boolean;
  mode?: ProxySubscriptionMode;
  ruleProviders?: string[] | null;
  localCoreEndpoint?: string | null;
  updateIntervalMinutes?: number;
  controlUrl?: string | null;
  coreConfigPath?: string | null;
  controlSecret?: string | null;
  selectorMinGapSeconds?: number;
}
