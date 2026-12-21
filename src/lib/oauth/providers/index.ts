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
import { infCode } from "./inf-code";
import { renderhour } from "./renderhour";
import { codebuddyCn } from "./codebuddy-cn";
import { freebuff } from "./freebuff";
import { codebuddyIntl } from "./codebuddy-intl";
import { workbuddy } from "./workbuddy";
import { zed } from "./zed";
import { zedHosted } from "./zed-hosted";
import { museCode } from "./muse-code";
import { minimaxCode } from "./minimax-code";
import { mistralVibe } from "./mistral-vibe";
import { copilotM365 } from "./copilot-m365-web";
import { googleAiUltra } from "./googleAiUltra";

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
  "inf-code": infCode,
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
  // Mistral Vibe CLI — a Vibe plan key created at console.mistral.ai's own
  // browser sign-in (no client_id, no redirect). See providers/mistral-vibe.ts.
  "mistral-vibe": mistralVibe,
  "copilot-m365-web": copilotM365,
  // Google AI Ultra via the Hermes desktop client (PKCE + DPoP, inference on
  // generativelanguage). Distinct from `gemini`, whose key signs AI Studio.
  "google-ai-ultra-hermes": googleAiUltra,
};

export default PROVIDERS;
