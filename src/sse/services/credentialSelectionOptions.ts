import type { ProviderConnectionView } from "@/lib/db/providers/lazyConnectionView";
import type { ConnectionMediaKind } from "@/shared/constants/serviceKinds";
import type {
  ModelAvailabilityConnection,
  ModelAvailabilityObserver,
} from "@omniroute/open-sse/utils/modelAvailabilityTypes.ts";
import type { CredentialLeaseSelectionContext } from "./exclusiveConnectionLeasePolicy";
import type { ConnectionRestrictionSource } from "./credentialSelectionDiagnostics.ts";

export interface ModelUnavailableSelection {
  modelUnavailable: true;
  /** Client-facing reason, when an account is fine and only the caller's version is refused. */
  clientVersionRefusal?: string;
  connectionId?: never;
  allRateLimited?: never;
  allExpired?: never;
}

export const MODEL_UNAVAILABLE_SELECTION: ModelUnavailableSelection = { modelUnavailable: true };

/** Supplied by the chat entry point so generic credential selection can stay executor-independent. */
export interface ModelAvailabilitySelectionHooks {
  probe: boolean;
  shouldFilter(): boolean;
  stampCredentials(connection: ProviderConnectionView): {
    modelAvailabilityConnection?: ModelAvailabilityConnection;
    modelAvailabilityProbe?: boolean;
    createModelAvailabilityObserver?: ModelAvailabilityObserver;
  };
  filterConnections(input: {
    connections: ProviderConnectionView[];
    excludedIds: Set<string>;
    provider: string;
    model: string;
  }): Promise<{ connections: ProviderConnectionView[]; exhausted: boolean }>;
}

export interface CredentialSelectionOptions {
  serviceKind?: ConnectionMediaKind;
  codexClientVersion?: string;
  modelAvailability?: ModelAvailabilitySelectionHooks;
  /** Provenance of the effective allowlist; does not alter authorization. */
  connectionRestrictionSources?: readonly ConnectionRestrictionSource[];
  /** Exclude credential-specific transports that cannot serve caller tools or image input. */
  requireToolCalling?: boolean;
  /** Qoder Cloud Agents only accepts a raw PAT on the selected connection. */
  requireQoderImagePat?: boolean;
  allowSuppressedConnections?: boolean;
  allowRateLimitedConnections?: boolean;
  /**
   * Keep connections whose requested model is locked. Set only for a combo's
   * same-model retry on its last target; terminal, cooldown and quota filters stay.
   */
  allowModelLockedConnections?: boolean;
  bypassQuotaPolicy?: boolean;
  /**
   * Return `modelUnavailable` instead of null when the pool is empty because the upstream said it
   * does not have the model, or because it refuses the caller's Codex client version. Set it only where that becomes a "model not found" answer.
   */
  reportUnavailableModel?: boolean;
  /** Internal combo recovery: ignore cached quota exhaustion only; configured quota policy and other gates still apply. */
  ignoreCachedQuotaExhaustion?: boolean;
  /** Image operations on Codex require a paid workspace; do not choose a free plan first. */
  requirePaidCodexPlan?: boolean;
  /** Native Codex Live requires a bound OAuth identity, including for inventory evidence. */
  requireCodexLiveOAuth?: boolean;
  forcedConnectionId?: string | null;
  /** API-key-scoped ordered preference. Only ranks connections that survived eligibility gates. */
  preferredConnectionIds?: string[] | null;
  /** The pin was chosen by the operator for this request (x-omniroute-connection), not derived by a combo. */
  explicitConnectionPin?: boolean;
  /** forcedConnectionId came from a combo's per-account expansion: fresh-session admission applies. */
  comboExpandedConnection?: boolean;
  /** Configured combo pin opted into fresh-session admission, without releasing the pin. */
  comboPinnedSessionAdmission?: boolean;
  /** The combo's session stickiness bound this conversation to an account (forced or preferred). */
  comboStickyConnection?: boolean;
  /** Account the combo's session stickiness prefers on a provider-level (unforced) target. */
  stickyPreferredConnectionId?: string | null;
  /** Sticky preference already applied by the caller; see the selection order in auth.ts. */
  excludeConnectionIds?: string[] | null;
  sessionKey?: string | null;
  /**
   * Candidate availability checks must not create, touch or replace session bindings, nor count
   * as a use of the account. The two exceptions are listed at `checkOnly` in auth.ts.
   */
  affinityReadOnly?: boolean;
  sessionAffinityTtlMs?: number | null;
  reserveOAuthSession?: boolean;
  lease?: CredentialLeaseSelectionContext;
  materializeCredentials?: boolean;
  deferLeaseClaim?: boolean;
  /** Internal: a same-call UNIQUE retry already holds the provider/owner selection lock. */
  _leaseRetryWithLockHeld?: boolean;
  /** Internal: freeze the original policy-valid candidate set across lease race/preflight retry. */
  _leaseCandidateIds?: string[];
  /** Internal: quota-preflight wrapper owns the final quota rejection side effect. */
  _deferQuotaLeaseInvalidation?: boolean;
  /** Antigravity account lease (#10011): only the final chat dispatch opts in. */
  reserveAntigravityLease?: boolean;
  routingRequestId?: string | null;
}
