/**
 * OAuth Provider Registry — Extracted from monolithic providers.js
 *
 * Each provider is now defined in its own module under providers/.
 * This index re-exports the full PROVIDERS map and utility functions.
 *
 * Provider modules follow the interface:
 *   { config, flowType, buildAuthUrl?, exchangeToken?, requestDeviceCode?, pollToken?, postExchange?, mapTokens }
 *
 * @module lib/oauth/providers/index
 */

import { claude } from "./claude";
import { codex } from "./codex";
import { antigravity } from "./antigravity";
import { agy } from "./agy";
import { qoder } from "./qoder";
import { createQwenworkProvider } from "./qwenwork";
import { kimiCoding } from "./kimi-coding";
import { github } from "./github";
import { gheCopilot } from "./ghe-copilot";
import { gitlabDuo } from "./gitlab-duo";
import { kiro } from "./kiro";
import { cursor } from "./cursor";
import { trae } from "./trae";
import { kilocode } from "./kilocode";
import { megabrain } from "./megabrain";
import { cline } from "./cline";
import { devinCli, devinDesktop } from "./devin-desktop";
import { grokCli } from "./grok-cli";
import { xaiOauth } from "./xai-oauth";
import { openference } from "./openference";
import { renderhour } from "./renderhour";
import { codebuddyCn } from "./codebuddy-cn";
import { freebuff } from "./freebuff";
import { codebuddyIntl } from "./codebuddy-intl";
import { workbuddy } from "./workbuddy";
import { zed } from "./zed";
import { zedHosted } from "./zed-hosted";
import { museCode } from "./muse-code";
import { minimaxCode } from "./minimax-code";
import { copilotM365 } from "./copilot-m365-web";
import { nous } from "./nous";

export const PROVIDERS = {
  claude,
  codex,
  antigravity,
  agy,
  qoder,
  qwenwork: createQwenworkProvider("qwenwork"),
  "qwenwork-enterprise": createQwenworkProvider("qwenwork-enterprise"),
  "kimi-coding": kimiCoding,
  github,
  "ghe-copilot": gheCopilot,
  "gitlab-duo": gitlabDuo,
  kiro,
  "amazon-q": kiro,
  cursor,
  trae,
  kilocode,
  megabrain,
  cline,
  // clinepass reuses the Cline WorkOS OAuth flow 1:1 (same api.cline.bot host, same token
  // type) — it is a separate catalog entry advertising the cline-pass/* (ClinePass
  // subscription) models. See registry/clinepass/index.ts.
  clinepass: cline,
  "devin-desktop": devinDesktop,
  // Devin CLI shares the imported token format and config, but not the browser sign-in.
  "devin-cli": devinCli,
  // grok-cli carries BOTH the browser PKCE flow and the paste-token import flow
  // under this one entry (#7013) — see grok-cli.ts's mapTokens for the dispatch.
  "grok-cli": grokCli,
  "xai-oauth": xaiOauth,
  openference,
  renderhour,
  "codebuddy-cn": codebuddyCn,
  freebuff,
  "codebuddy-intl": codebuddyIntl,
  // WorkBuddy is a separate Tencent product from CodeBuddy CN (own host, own
  // account system, own catalog). It shares the plugin-auth protocol shape, so
  // it deliberately gets its OWN module rather than aliasing codebuddyCn —
  // aliasing would point the state request at copilot.tencent.com.
  workbuddy,
  // Zed IDE credential bridge — uses keychain import, not standard OAuth
  zed,
  "zed-hosted": zedHosted,
  "muse-code": museCode,
  // MiniMax Code — device-code login that writes the credential into the
  // local MiniMax Code profile (the profile the CLI and the local agent
  // read), so the provider itself still stores no credential.
  "minimax-code": minimaxCode,
  "copilot-m365-web": copilotM365,
  // Nous Research — RFC 8628 device grant. The access token lives ~1 hour and
  // the refresh token is single-use and rotates, so the connection's stored
  // refresh token must be persisted before the access token is first used.
  // Registered as `nous-oauth` so it sits ALONGSIDE the existing api-key
  // `nous-research` provider (same pattern as `xai-oauth` beside `xai`) instead
  // of changing the auth mode of a provider people already have configured.
  // Runtime counterpart: open-sse/config/providers/registry/nous-oauth/index.ts
  // (alias nouso, Nous inference endpoint, oauth.tokenUrl). Without that entry
  // a nouso/ request falls back to the generic OpenAI configuration and the
  // saved OAuth token is not routed to the Nous endpoint.
  "nous-oauth": nous,
};

export default PROVIDERS;
