import type { RegistryEntry } from "../../shared.ts";
import {
  buildAntigravityUrl,
  ANTIGRAVITY_GENERATION_BASE_URLS,
  AGY_PUBLIC_MODELS,
  getAntigravityProviderHeaders,
} from "../../shared.ts";

/**
 * Antigravity CLI — ACP transport (sibling of the `antigravity` provider).
 *
 * The official `agy` CLI owns the sign-in, and this connection never holds a
 * replayed OAuth token. The executor delegates the turn to the CLI over ACP;
 * quota, models and health are read from the CLI. Unlike the HTTP sibling,
 * `authType` is "none" and no token import applies.
 */
export const agyAcpProvider: RegistryEntry = {
  id: "agy-acp",
  alias: "agy-acp",
  inactiveCatalogSibling: "antigravity",
  format: "antigravity",
  executor: "antigravity",
  baseUrls: [...ANTIGRAVITY_GENERATION_BASE_URLS],
  urlBuilder: buildAntigravityUrl,
  authType: "none",
  authHeader: "none",
  headers: getAntigravityProviderHeaders("cli"),
  models: [...AGY_PUBLIC_MODELS],
  passthroughModels: true,
  liveCatalogAuthoritative: true,
};
