/**
 * chatCore Background Task Redirection decision (T41) (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Decides whether a request should be downgraded to a cheaper "degraded" model: only when the
 * feature is enabled, the request looks like a background/utility task, AND the model has a
 * degradation mapping. Returns the target model + the detection reason, or null for no redirect.
 * The handler keeps the side effects byte-identically (the BACKGROUND log, the model + body.model
 * mutation, and the audit event). Reads the live backgroundTaskDetector config, mirroring the
 * previous inline block.
 */

import {
  getBackgroundDegradationConfig,
  getBackgroundTaskReason,
  getDegradedModel,
} from "../../services/backgroundTaskDetector.ts";
import { checkLifecycle } from "./modelLifecyclePolicy.ts";

export function resolveBackgroundTaskRedirect(opts: {
  body: unknown;
  headers: Record<string, string> | null | undefined;
  model: string;
  provider: string;
  /** The connection's own endpoint, when it has one. */
  baseUrl?: unknown;
  log?: Parameters<typeof checkLifecycle>[2];
}): {
  /** The background-task detection reason (truthy iff the request looks like a background task),
   * threaded downstream into memory/skills injection — independent of whether a redirect happens. */
  backgroundReason: string | null;
  /** The actual model redirect to apply, or null when there is none (disabled, not a background
   * task, the model has no — or a self — degradation mapping, or its target was shut down). */
  redirect: { degradedModel: string; reason: string } | null;
} {
  const bgConfig = getBackgroundDegradationConfig();
  const backgroundReason = bgConfig.enabled
    ? getBackgroundTaskReason(opts.body, opts.headers ?? null)
    : null;
  if (!backgroundReason) return { backgroundReason: null, redirect: null };

  const degradedModel = getDegradedModel(opts.model);
  if (degradedModel === opts.model) return { backgroundReason, redirect: null };
  // The dispatch would answer 410 for this target, and the lockout that follows lands on the model
  // the client asked for.
  if (checkLifecycle(opts.provider, degradedModel, opts.log, opts.baseUrl)) {
    return { backgroundReason, redirect: null };
  }

  return { backgroundReason, redirect: { degradedModel, reason: backgroundReason } };
}
