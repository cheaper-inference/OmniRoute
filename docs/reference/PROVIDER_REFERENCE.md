---
title: "Provider Reference"
version: 3.8.57
lastUpdated: 2027-01-01
---

# Provider Reference

> **Auto-generated** from `src/shared/constants/providers.ts` — do not edit by hand.
> Regenerate with: `npm run gen:provider-reference`
> **Last generated:** 2027-01-01

Total providers: **590**. See category breakdown below.

## Categories

- **Free** — free tier with API key (configured via dashboard)
- **No-auth** — public endpoints that require no key or sign-in at all
- **OAuth** — sign-in flow handled by OmniRoute, no API key needed
- **Web cookie** — wraps the provider's web app via cookie auth
- **API key** — paid provider configured via API key (free credits may apply)
- **Local** — runs on the user's machine (Ollama, LM Studio, vLLM, etc.)
- **Search** — web search providers
- **Audio** — audio-only providers (TTS/STT)
- **Upstream proxy** — providers that proxy to other providers
- **Cloud agent** — long-running coding agents (Codex Cloud, Devin, Jules)
- **System** — OmniRoute-internal providers (loopback, etc.)

Additional tags: `image`, `video`, `aggregator`, `enterprise`, `embed/rerank`, `self-hosted`.

`Tool calling` (where shown): `native` — real function-calling API; `emulated` — the `tools` array is prompt-emulated via `webTools.ts` (regex-parsed `<tool>{...}</tool>` blocks); `none` — `tools` is currently silently dropped. See #7286.

Use the dashboard at `/dashboard/providers` to enable, configure, and test each provider.

---

## No-auth Providers (no key required) (11)

| ID | Alias | Name | Tags | Website | Notes | Tool calling |
|----|-------|------|------|---------|-------|--------------|
| `aihorde` | `horde` | AI Horde | No-auth | [aihorde.net](https://aihorde.net) | No API key required — uses AI Horde's documented anonymous key. Adding a free aihorde.net key is optional and only buys higher queue priority (kudos). | — |
| `auggie` | `aug` | Augment (Auggie CLI) | No-auth | [augmentcode.com](https://augmentcode.com) | No API key stored by OmniRoute. Install the Auggie CLI and run `auggie login` on this machine, then OmniRoute spawns it locally for each request. | — |
| `bilibili-index-translate` | `bilibili-index-translate` | Bilibili Index-Translate | No-auth | [index-translate.bilibili.com](https://index-translate.bilibili.com) | No API key is required for the public translation API. | — |
| `cloudflare-playground` | `cfp` | Cloudflare AI Playground | No-auth | [playground.ai.cloudflare.com](https://playground.ai.cloudflare.com) | No credentials required — anonymous browser sessions over a reverse-engineered cf_agent WebSocket protocol (Playwright transport). | emulated |
| `codex-app-server` | `cxa` | OpenAI Codex (App-Server) | No-auth | [developers.openai.com](https://developers.openai.com/codex/cli) | No token stored by OmniRoute. The Codex CLI app-server manages its own ChatGPT sign-in (~/.codex/auth.json, auto-refreshed). Use “Sign in with ChatGPT” if the CLI is not yet authenticated. | — |
| `devin-cli-agentic` | `dva` | Devin CLI Agentic Bridge | No-auth | [docs.devin.ai](https://docs.devin.ai/work-with-devin/devin-cli) | Authentication is owned by the official Devin CLI in its isolated bridge volume. | emulated |
| `duckduckgo-web` | `ddgw` | DuckDuckGo AI Chat | No-auth | [duckduckgo.com](https://duckduckgo.com/duckchat) | No credentials required — DuckDuckGo AI Chat is anonymous and free. | emulated |
| `minimax-code` | `mmcode` | MiniMax Code | No-auth | [minimax.io](https://www.minimax.io) | No API key stored by OmniRoute. The provider reads the local MiniMax Code profile to authenticate a run. You can also sign in to your MiniMax account from this page (device code) — the credential is written into that same local profile. | native |
| `rosebud` | `rosebud` | Rosebud AI | No-auth | [rosebud.ai](https://rosebud.ai) | Authorize the official Rosebud CLI on this server. Each connection has isolated credentials. | — |
| `veoaifree-web` | `veo-free` | Veo AI Free | No-auth, video | [veoaifree.com](https://veoaifree.com) | No auth required. Rate limited to 6 requests/hour per IP. | — |
| `zcode` | `zc` | ZCode (GLM Coding Plan) | No-auth | [zcode.z.ai](https://zcode.z.ai) | No API key stored by OmniRoute. The local ZCode app-server uses the existing builtin:zai-coding-plan login. | — |

## OAuth Providers (34)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `agy` | `agy` | Antigravity CLI | OAuth | [antigravity.google](https://antigravity.google) | Import your Antigravity CLI login, use a detected local login, or sign in with Google. Review the Antigravity terms before connecting. |
| `amazon-q` | `aq` | Amazon Q | OAuth | [aws.amazon.com](https://aws.amazon.com/q/developer/) | Uses the same AWS Builder ID or imported refresh-token flow as Kiro, but keeps Amazon Q connections separate. |
| `antigravity` | — | Antigravity | OAuth | — | Same Antigravity integration as agy |
| `chatgpt` | `chatgpt` | ChatGPT | OAuth | — | Sign in with ChatGPT to authorize eligible requests using your ChatGPT plan. Separate from Codex and ChatGPT Web. Preview limitations apply. |
| `claude` | `cc` | Claude Code | OAuth | — | — |
| `cline` | `cl` | Cline | OAuth | — | ⚠️ **DEPRECATED.** Cline credits, ClinePass and Cline sign-in stop working on 2027-01-15. New accounts and subscriptions closed on 2026-12-16. |
| `clinepass` | `cp` | ClinePass | OAuth | [cline.bot](https://cline.bot/cline-pass) | ⚠️ **DEPRECATED.** Cline credits, ClinePass and Cline sign-in stop working on 2027-01-15. New accounts and subscriptions closed on 2026-12-16. |
| `codebuddy-cn` | `cbcn` | CodeBuddy CN | OAuth | [copilot.tencent.com](https://copilot.tencent.com) | Tencent CodeBuddy CN (copilot.tencent.com). Sign in via the official CLI device-code flow, or paste a direct API key (sent as Authorization: Bearer). Catalog: GLM / Kimi / MiniMax / DeepSeek / Hunyuan. |
| `codebuddy-intl` | `cbai` | CodeBuddy Intl | OAuth | [codebuddy.ai](https://www.codebuddy.ai) | CodeBuddy International (codebuddy.ai). Sign in via the device-code flow, or paste a direct API key (sent as Authorization: Bearer). Catalog: GLM / Kimi / MiniMax / DeepSeek / Hunyuan. |
| `codex` | `cx` | OpenAI Codex | OAuth | — | — |
| `cursor` | `cu` | Cursor IDE | OAuth | — | — |
| `devin-cli` | `dv` | Devin CLI | OAuth | [cli.devin.ai](https://cli.devin.ai) | Requires the Devin CLI binary. Run `devin auth login` to authenticate, or provide your WINDSURF_API_KEY. Install: <https://cli.devin.ai> |
| `devin-desktop` | — | Devin Desktop | OAuth | [devin.ai](https://devin.ai) | Paste an existing Devin API key from an authenticated Devin session. Key export availability and steps vary by Devin version and account. |
| `freebuff` | `freebuff` | Freebuff | OAuth | [freebuff.com](https://freebuff.com) | Sign in with the Freebuff browser login (same as `freebuff login`), or paste an existing Freebuff / Codebuff auth token. The token has no refresh grant — when it expires, sign in again. |
| `ghe-copilot` | `ghe-copilot` | GitHub Enterprise Copilot | OAuth | — | Enter your GHE instance URL (e.g., <https://ghe.company.com>) in provider settings, then authenticate via device flow. |
| `github` | `gh` | GitHub Copilot | OAuth | — | — |
| `gitlab-duo` | `gitlab-duo` | GitLab Duo | OAuth | [docs.gitlab.com](https://docs.gitlab.com/user/duo_agent_platform/code_suggestions/) | GitLab Duo OAuth is not configured. Register an OAuth application at <https://gitlab.com/-/profile/applications> with redirect URI <http://localhost:20128/callback> and scopes "ai_features read_user", then set GITLAB_DUO_OAUTH_CLIENT_ID (and optionally GITLAB_DUO_OAUTH_CLIENT_SECRET) and restart. |
| `google-ai-ultra-hermes` | `gau` | Google AI Ultra (Hermes) | OAuth | [portal.nousresearch.com](https://portal.nousresearch.com) | Sign in with the Google account that holds your AI Ultra plan. The sign-in uses the same Desktop OAuth client, PKCE and DPoP flow as Hermes, and inference goes straight to generativelanguage.googleapis.com under the Gemini API Unpaid Services terms. |
| `grok-cli` | `gc` | Grok Build | OAuth | — | Sign in with your browser, or paste your ~/.grok/auth.json (or the JWT access token) from the Grok Build CLI; refresh_token is rotated automatically either way. Imagine image/video and TTS/STT reuse this login where your account is entitled. |
| `inf-code` | `infc` | InfCode | OAuth | [tokensinfinity.com](https://www.tokensinfinity.com/infcode) | Sign in with your InfCode (Token Infinity) account to route requests through the Tokfinity gateway. Supports DeepSeek, Qwen, GLM, Kimi and MiniMax coding models. |
| `kilocode` | `kc` | Kilo Code | OAuth | — | Sign in with your Kilo Code account (device-code OAuth), or paste a direct API key from app.kilo.ai → Settings → API Keys. Multiple API keys are supported and rotated automatically — add each as a separate connection. Without any connection, free anonymous models are available via the anonymousFallback. |
| `kimi-coding` | `kmc` | Kimi Code CLI | OAuth | [kimi.ai](https://www.kimi.ai/code?aff=omniroute) | Sign in with the same Kimi account used by Kimi Code CLI. OmniRoute uses the CLI OAuth flow and Kimi Coding Plan endpoints. |
| `kiro` | `kr` | Kiro AI | OAuth | — | Free tier: 50 credits/month (~25K–100K tokens). ⚠️ Kiro ToS prohibits third-party proxy/harness use. |
| `mistral-vibe` | `mvibe` | Mistral Vibe CLI | OAuth | [docs.mistral.ai](https://docs.mistral.ai/studio/vibe) | Sign in at console.mistral.ai to create a Vibe API key (the same browser sign-in `vibe` runs), import the key the local CLI already wrote to ~/.vibe/.env, or paste one. Each connection picks how it runs: the official ACP harness (`vibe-acp`, bills the plan's vibe_budget) or direct HTTP calls to api.mistral.ai (bills api_budget unless the opt-in call_source attribution is enabled). |
| `muse-code` | `mc` | Muse Code (Meta) | OAuth | [ai.developer.meta.com](https://ai.developer.meta.com/docs/muse-code/auth) | Sign in with the Muse Code device flow (same as `muse login` / CLIProxyAPI `-meta-login`) to use a Muse subscription, or paste a META_API_KEY. Device login keeps the durable dca token and mints the inference key; a 401 remints that key. Wire format is OpenAI Responses (POST /responses). |
| `openference` | `of` | Openference | OAuth | [openference.com](https://openference.com) | Sign in with your Openference account to route requests through api.openference.com. Includes free-tier access to Qwen3.8 27b and Llama 3.2 3B — see openference.com/pricing for current plan terms. |
| `qoder` | `if` | Qoder | OAuth | — | PAT (pt-): supports ImageGen via Qoder Cloud Agents. PAT chat requires local qodercli, with buffered streaming, no caller tools and a 45-second limit. HTTP keys use DashScope. Browser OAuth requires administrator configuration. |
| `qwenwork` | `qww` | QwenWork | OAuth | [qwenwork.cn](https://qwenwork.cn) | — |
| `qwenwork-enterprise` | `qwwe` | QwenWork Enterprise | OAuth | [qwenwork.cn](https://qwenwork.cn) | — |
| `trae` | `tr` | Trae | OAuth | [trae.ai](https://trae.ai) | Trae is an AI-native IDE by ByteDance (SOLO remote agent). Authorize via trae.ai in the popup, or sign in at solo.trae.ai and paste the Cloud-IDE-JWT (sent as 'Authorization: Cloud-IDE-JWT <token>', ~14-day lifetime) as the access token; web_id/biz_user_id/user_unique_id/scope/tenant/region propagate via providerSpecificData. No headless refresh for pasted tokens — re-paste on expiry. |
| `workbuddy` | `wb` | WorkBuddy | OAuth | [workbuddy.ai](https://www.workbuddy.ai) | Tencent WorkBuddy ([www.workbuddy.ai](https://www.workbuddy.ai)). Authorize the CLI device flow in the popup; OmniRoute then polls for the token and attaches the required X-Product: SaaS header. The model roster is served by the authenticated catalogue, so it is discovered live rather than listed here. WorkBuddy only accepts streaming requests, which OmniRoute accumulates back into a JSON response for non-streaming callers. |
| `xai-oauth` | `xao` | xAI OAuth (Grok) | OAuth | [x.ai](https://x.ai) | Sign in with xAI to use api.x.ai models such as Grok 4.5. This is separate from Grok Build JWT sessions, which use cli-chat-proxy.grok.com and grok-build model aliases. |
| `zed` | `zd` | Zed IDE | OAuth | [zed.dev](https://zed.dev) | Zed stores LLM provider credentials (OpenAI, Anthropic, Google, Mistral, xAI) in the OS keychain. Use the Import button below to discover and import them automatically. |
| `zed-hosted` | — | Zed Hosted Models | OAuth | [zed.dev](https://zed.dev) | Sign in with your Zed account (native-app sign-in). OmniRoute generates a one-time RSA keypair and opens zed.dev to authorize it — on a remote/headless install, copy the resulting 127.0.0.1 callback URL from your browser's address bar and paste it back here. Distinct from the 'Zed IDE' credential-import entry above: this proxies chat completions through Zed's own hosted model aggregator (cloud.zed.dev), fronting Anthropic/OpenAI/Google/xAI models under your Zed plan. |

## Web Cookie Providers (35)

| ID | Alias | Name | Tags | Website | Notes | Tool calling |
|----|-------|------|------|---------|-------|--------------|
| `adapta-web` | `adp-web` | Adapta.org (Adapta One Web) | Web cookie | [agent.adapta.one](https://agent.adapta.one) | Paste your \_\_client cookie value from .clerk.agent.adapta.one (DevTools → Application → Cookies) | emulated |
| `adobe-firefly` | `firefly` | Adobe Firefly (Image/Video) | Web cookie | [firefly.adobe.com](https://firefly.adobe.com) | RECOMMENDED: firefly.adobe.com signed-in → F12 → Network → click firefly-3p.ff.adobe.io (generate-async or models/discovery) → Request Headers → Authorization → copy the token AFTER 'Bearer ' (starts with eyJ…). Cookie-only from firefly.adobe.com mints a GUEST token → 401/403; only multi-domain IMS cookies (adobelogin.com) or that Bearer JWT work. Unofficial/experimental media + Limits. | — |
| `blackbox-web` | `bb-web` | Blackbox Web (Subscription) | Web cookie | [app.blackbox.ai](https://app.blackbox.ai) | Paste your \_\_Secure-authjs.session-token value or full cookie header from app.blackbox.ai | emulated |
| `chatgpt-web` | — | ChatGPT Web (Clean Room) | Web cookie | [chatgpt.com](https://chatgpt.com) | Paste Playwright-compatible storage-state JSON exported from a logged-in chatgpt.com browser context. Cookie headers and individual token values are not accepted. | emulated |
| `chatgpt-web-codex` | `cgpt-codex` | ChatGPT Web (Codex) | Web cookie | [chatgpt.com](https://chatgpt.com) | Paste the full ChatGPT Cookie header. OmniRoute verifies it in an isolated headless browser profile. | native |
| `chatplayground` | `cpl` | ChatPlayground | Web cookie | [web.chatplayground.ai](https://web.chatplayground.ai) | Paste your Clerk session token or full cookie export containing \_\_client and \_\_session from web.chatplayground.ai. OmniRoute auto-mints fresh short-lived Clerk session JWTs. | emulated |
| `claude-web` | `cw` | Claude Web | Web cookie | [claude.ai](https://claude.ai) | Paste your session cookie from claude.ai | none |
| `conol-web` | `cnl` | Conol (Unofficial/Experimental) | Web cookie | [conol.ai](https://conol.ai) | Use browser sign-in, or paste the full Cookie header from conol.ai. The \_\_Secure-better-auth.session_token cookie is required. | — |
| `copilot-m365-web` | `m365copilot` | Microsoft 365 Copilot | Web cookie | [m365.cloud.microsoft](https://m365.cloud.microsoft/chat) | Use native Microsoft sign-in to connect your work or school account. Legacy HAR import remains available for captured Chathub sessions; manually imported credentials may expire. Model availability depends on your account and license. This is an unofficial integration. | emulated |
| `copilot-web` | `copilot` | Microsoft Copilot Web | Web cookie | [copilot.microsoft.com](https://copilot.microsoft.com) | Paste the access_token from an authenticated copilot.microsoft.com request (DevTools → Network → Authorization), or export a HAR while logged in | — |
| `deepseek-web` | `ds-web` | DeepSeek Web | Web cookie | [chat.deepseek.com](https://chat.deepseek.com) | Paste your userToken from chat.deepseek.com — DevTools → Application → Local Storage → userToken | emulated |
| `doubao-web` | `db` | Dola Web (ByteDance) | Web cookie | [dola.com](https://www.dola.com) | Paste the full Cookie header from [www.dola.com](https://www.dola.com). It should include sessionid, ttwid, and s_v_web_id. If s_v_web_id is unavailable, fp=verify_... from a chat/completion request URL can be used as a fallback. | — |
| `gemini-web` | `gweb` | Gemini Web (Free) | Web cookie | [gemini.google.com](https://gemini.google.com) | Paste the full cookie header, the \_\_Secure-1PSID value, or the JSON export containing cookies from gemini.google.com. Include \_\_Secure-1PSIDTS and \_\_Secure-1PSIDCC when available. | emulated |
| `grok-web` | `gw` | Grok Web (Subscription) | Web cookie | [grok.com](https://grok.com) | Paste the full grok.com cookie line from DevTools → Application → Cookies. Include both `sso` and `sso-rw` (e.g. `sso=...; sso-rw=...`) — Grok's anti-bot rejects `sso` on its own. | — |
| `huggingchat` | `huggingchat` | HuggingChat (Free) | Web cookie | [huggingface.co](https://huggingface.co/chat) | Paste the full Cookie header from huggingface.co/chat (DevTools → Network → /chat/conversation → Request Headers → Cookie). It should include hf-chat and may also include token / aws-waf-token. | — |
| `hyperagent` | `ha` | HyperAgent (Unofficial/Experimental) | Web cookie | [hyperagent.com](https://hyperagent.com) | Paste the full Cookie header from hyperagent.com (DevTools → Network → any request → Request Headers → Cookie). Session cookies power chat + billing usage. | — |
| `inner-ai` | `in-ai` | Inner.ai (Subscription) | Web cookie | [app.innerai.com](https://app.innerai.com) | Paste your Inner.ai session token (JWT from DevTools → Network tab request header 'Authorization: Bearer eyJ...' or 'USER-TOKEN', or Cookies) and optional login email. Example: eyJhbG... <user@example.com> | emulated |
| `kimi-web` | `kimi-web` | Kimi Web | Web cookie | [kimi.ai](https://www.kimi.ai) | Paste access_token from [www.kimi.ai](https://www.kimi.ai) DevTools → Application → Local Storage. A legacy kimi-auth cookie is also accepted. | — |
| `lmarena` | `lma` | Arena (Free) | Web cookie | [arena.ai](https://arena.ai) | Paste the full Cookie header from arena.ai (DevTools → Network → request → Cookie). Include arena-auth-prod-v1.0/.1… and cf_clearance/\_\_cf_bm when present. OmniRoute uses Chrome TLS impersonation; if Arena still 403s, set providerSpecificData.recaptchaV3Token from a live browser session. | — |
| `maxai` | `mx` | MaxAI | Web cookie | [maxai.co](https://www.maxai.co) | Sign in once (email code or browser) to mint a MaxAI access token. OmniRoute signs each request, routes it through residential egress, and refreshes the token browserlessly, so a connection stays valid for about a year without re-login. | emulated |
| `muse-spark-web` | `ms-web` | Muse Spark Web (Meta AI) | Web cookie | [meta.ai](https://www.meta.ai) | Paste your ecto_1_sess cookie AND the ecto1:... WS auth token from meta.ai. Capture the ecto1: token in DevTools → Network → WS → the clippy request's Authorization query param. Example: ecto_1_sess=4240a308...NVDg0; ecto1:ABCD... | emulated |
| `notion-web` | `nw` | Notion AI Web (Unofficial/Experimental) | Web cookie | [notion.so](https://www.notion.so) | Paste only the token_v2 cookie VALUE from app.notion.com (DevTools → Application → Cookies → token_v2). Do not paste token_v2= or the full Cookie header. Workspace is auto-detected; space_id / notion_user_id are optional. | — |
| `notrack-web` | `ntw` | NoTrack Web (Free) | Web cookie | [notrack.ai](https://notrack.ai) | Log in to notrack.ai, then paste the full Cookie header (DevTools → Network → any /api request → Request Headers → Cookie). It must contain uid, si_usr_id, and si_ses_id. | emulated |
| `perplexity-web` | `pplx-web` | Perplexity Web (Pro/Max) | Web cookie | [perplexity.ai](https://www.perplexity.ai) | Paste the current Perplexity session cookie header (\_\_Secure-pplx.session.<UUID> and pplx.session-id), or the legacy \_\_Secure-next-auth.session-token, from perplexity.ai | emulated |
| `poe-web` | `poe-web` | Poe Web (Subscription) | Web cookie | [poe.com](https://poe.com) | Paste your p-b cookie value from poe.com (DevTools → Application → Cookies → p-b) | — |
| `promptql` | `pql` | PromptQL (Unofficial/Experimental) | Web cookie | [prompt.ql.app](https://prompt.ql.app) | Paste the Bearer JWT from prompt.ql.app DevTools → Network → graphql → Authorization (token only). Optional projectId + session Cookie for refresh. | — |
| `syntx` | `stx` | SYNTX.ai (Unofficial/Experimental) | Web cookie | [syntx.ai](https://syntx.ai) | Paste the Authorization Bearer JWT from syntx.ai (DevTools → Network → api.syntx.ai → Request Headers). Chat, models, Limits, and media use this token. | emulated |
| `t3-web` | `t3chat` | t3.chat (Unofficial/Experimental) | Web cookie | [t3.chat](https://t3.chat) | Open t3.chat in your browser, log in, then open DevTools → Application → Local Storage → <https://t3.chat>. Copy the value of 'convex-session-id'. Also open DevTools → Network, copy the Cookie header from any request. Paste both values here. See provider setup docs for a step-by-step guide. | emulated |
| `twinmind` | `tm` | Twinmind (Unofficial/Experimental) | Web cookie | [app.twinmind.com](https://app.twinmind.com) | Paste the stsTokenManager JSON from app.twinmind.com IndexedDB (accessToken + refreshToken). Chat uses accessToken; refreshToken mints a new JWT when it expires. | emulated |
| `uc` | `ucn` | UC (uncensored.com) | Web cookie | [uncensored.com](https://uncensored.com) | Sign in once with an email code to bootstrap a UC (uncensored.com) subscription session. OmniRoute mints a fresh short-lived token per request browserlessly, so the connection renews on its own; you only re-run the email login about once a month when the subscription session rolls over. | emulated |
| `v0-vercel-web` | `v0-vercel-web` | v0 Vercel Web (Code Gen) | Web cookie | [v0.app](https://v0.app) | ⚠️ **DEPRECATED.** v0.dev moved to v0.app, and the chat address this connection uses (v0.dev/api/chat) answers 404 (checked 2026-12-30). | — |
| `venice-web` | `ven` | Venice Web (Privacy) | Web cookie | [venice.ai](https://venice.ai) | Paste your \_\_client cookie value from .clerk.venice.ai (DevTools → Application → Cookies) | — |
| `yuanbao-web` | `ybw` | Tencent Yuanbao (Free) | Web cookie | [yuanbao.tencent.com](https://yuanbao.tencent.com) | Log in to yuanbao.tencent.com, then paste the full Cookie header (DevTools → Network → any /api request → Request Headers → Cookie). It must contain hy_user and hy_token. | — |
| `zai-web` | `zw` | Z.ai Web | Web cookie | [chat.z.ai](https://chat.z.ai) | Copy the "token" value from chat.z.ai → DevTools → Application → Local Storage. Do not copy cookies; OmniRoute handles the per-request CAPTCHA through its browser transport. | — |
| `zenmux-free` | `zmf` | ZenMux Free (Web) | Web cookie | [zenmux.ai](https://zenmux.ai) | Login at zenmux.ai, then export all cookies using EditThisCookie or Cookie-Editor and paste the full Cookie header string here. Refresh every ~30 days. | — |

## API Key Providers (paid / paid-with-free-credits) (422)

| ID | Alias | Name | Tags | Website | Notes | Tool calling |
|----|-------|------|------|---------|-------|--------------|
| `360ai` | `360ai` | 360 AI | API key | [ai.360.cn](https://ai.360.cn) | Get API key at ai.360.cn | — |
| `88api` | `88api` | 88API | API key, aggregator | [88api.ai](https://88api.ai/en/) | Resale requires a partner agreement. | — |
| `agentrouter` | `agentrouter` | AgentRouter | API key, aggregator | [agentrouter.org](https://agentrouter.org) | Daily $25 check-in credit; sign-ups with an invite code get $50 more (checked 2026-11-28). | — |
| `agnes` | `agnes` | Agnes AI | API key, video | [agnes-ai.com](https://agnes-ai.com) | Get API key at agnes-ai.com | — |
| `agnes-cn` | `agnescn` | Agnes AI (China) | API key | [api.agnes-ai.cn](https://api.agnes-ai.cn) | Get API key from the Agnes CN site. | — |
| `ai21` | `ai21` | AI21 Labs | API key | [ai21.com](https://www.ai21.com) | Eligible new AI21 Studio accounts get $10 in trial credits for 7 days with no credit card. Review the AI21 model terms before routing trial traffic. | — |
| `aiand` | `aiand` | ai& | API key | [aiand.com](https://www.aiand.com/inference) | Credits only through the selective startup program. | — |
| `aicodewith` | `aicodewith` | AI Code With | API key, aggregator | [aicodewith.ai](https://aicodewith.ai/en) | AI Code With forwards requests to upstream providers. Its terms prohibit sharing API keys with unauthorized third parties. | — |
| `aicoming-top` | `aicoming-top` | AIComing | API key, aggregator | [aicoming.top](https://aicoming.top/) | AIComing advertises reseller sites with configurable markups. Its public terms could not be verified. | — |
| `aigc2d` | `aigc2d` | AIGC2D | API key, aggregator | [aigc2d.com](https://www.aigc2d.com/) | The documentation limits API use to prototyping, proofs of concept, personal testing, and experimental learning. | — |
| `aigocode` | `aigocode` | AIGoCode | API key, aggregator | [aigocode.net](https://www.aigocode.net/en) | AIGoCode requires prior written authorization to proxy or aggregate the service for third parties. | — |
| `aigrow` | `aigrow` | AIGROW | API key, aggregator | [aigrow.gg](https://aigrow.gg/ai-api) | Sign in at <https://aigrow.gg/dashboard>, open API access, create a key and paste it here as a Bearer token. | — |
| `aihubmix` | `aihubmix` | AIHubMix | API key, aggregator | [aihubmix.com](https://aihubmix.com) | Accounts start with 10 trial calls across free models. A top-up of at least $1 unlocks up to 100 requests and 1,000,000 tokens per day across the free catalog. Some models count as multiple requests per call. | — |
| `aimlapi` | `aiml` | AI/ML API | API key, aggregator | [aimlapi.com](https://aimlapi.com) | Free tier paused (2026) — AI/ML API is now pay-as-you-go only (min $20 top-up); no recurring free credits. | — |
| `ainative` | `ainative` | AINative Studio | API key | [ainative.studio](https://ainative.studio) | Create an API key at ainative.studio, then paste it here as a Bearer token. | — |
| `ainestra` | `ainestra` | Ainestra Cloud | API key | [ainestracloud.com](https://ainestracloud.com) | Create an API key at <https://api.ainestracloud.com>, then paste it here as a Bearer token. | — |
| `ainetcafe` | `ainetcafe` | ainetcafe | API key | [ainetcafe.com](https://ainetcafe.com/k3/) | Sign-up credit toward available models; amount and eligibility are set by ainetcafe, not OmniRoute. | — |
| `aion` | `aion` | Aion Labs | API key | [aionlabs.ai](https://www.aionlabs.ai) | Create an API key at aionlabs.ai and verify a payment card on the Billing page to activate the free tier (the card is never charged), then paste it here as a Bearer token. | — |
| `aisenseapi` | `aisenseapi` | AI SENSE Decide API | API key | [aisense.no](https://www.aisense.no) | No API key needed. An AI SENSE Pro token is optional. Decisions only, on /v1/systemone. You cannot present it to your users as your own service. | — |
| `akashml` | `akashml` | AkashML | API key | [akashml.com](https://akashml.com) | AkashML gives API keys only after you add credit. Models hosted by the community can read what you send. | — |
| `alibaba` | `ali` | Alibaba Cloud Model Studio | API key | [bailian.console.alibabacloud.com](https://bailian.console.alibabacloud.com/) | First-time Model Studio activation in Singapore grants 1 million tokens per eligible model for 90 days. Complete signup with a phone number and a payment method (card or PayPal, depending on country). Enable Free Quota Only to stop when the grant runs out. | — |
| `alibaba-cn` | `ali-cn` | Alibaba (China) | API key | [dashscope.console.aliyun.com](https://dashscope.console.aliyun.com/) | First-time Model Studio activation in Beijing grants 1 million tokens per eligible model for 90 days. Real-name verification is required. Enable Free Quota Only where supported to stop when the grant runs out. | — |
| `alltokens` | `alltokens` | AllTokens | API key, aggregator | [alltokens.cc](https://alltokens.cc/) | The site advertises automatic routing across multiple upstream accounts. Public terms could not be verified. | — |
| `amazon-nova` | `amazon-nova` | Amazon Nova | API key | [nova.amazon.com](https://nova.amazon.com/dev) | Amazon offers free developer access and describes this API as unsuitable for production use. | — |
| `amux` | `amux` | Amux | API key, aggregator | [amux.ai](https://amux.ai) | The amux-free channel lists deepseek/deepseek-v4.1-flash-free at US$0 with no published quota. The terms (§6) require prior written consent for resale. | — |
| `ant-ling` | `ling` | Ant Ling / Ring (inclusionAI) | API key | [developer.ant-ling.com](https://developer.ant-ling.com/en/docs/) | Register and create an API key at the Ant Ling API console (<https://chat.ant-ling.com/open>), then paste it here. OmniRoute routes chat traffic to <https://api.ant-ling.com/v1/chat/completions>; the provider is OpenAI-compatible and also exposes an Anthropic-compatible surface. | — |
| `anthropic` | `anthropic` | Anthropic | API key | [platform.claude.com](https://platform.claude.com) | — | — |
| `anyapi` | `anyapi` | AnyAPI AI | API key, aggregator | [anyapi.ai](https://anyapi.ai) | Select models cost zero anyTokens, with no card required. API calls are limited, and prompts go to undisclosed inference providers. | — |
| `apertis` | `apertis` | Apertis | API key, aggregator | [apertis.ai](https://apertis.ai/) | Free models are included in paid plans. API keys require a plan or pay-as-you-go balance. | — |
| `api-airforce` | `af` | Api.airforce | API key | [api.airforce](https://api.airforce) | The Free plan is still advertised. Both advertised free models returned HTTP 402 paid_model_required with a Free key (tested 2026-12-03). | — |
| `apimart` | `apimart` | APIMart | API key, aggregator | [apimart.ai](https://apimart.ai) | This is a paid API. The terms (§4) prohibit reselling the API without explicit authorization. | — |
| `apito` | `apito` | Apito | API key, aggregator | [apito.ai](https://apito.ai/en/) | The terms (§§2 and 4.4) prohibit packaging the service as an external API relay. The signup offer is promotional credit only. | — |
| `apmix` | `apmix` | Apmix | API key | [apmix.ai](https://apmix.ai) | — | — |
| `arcee-ai` | `arcee` | Arcee AI | API key | [arcee.ai](https://arcee.ai) | Get API key at arcee.ai | — |
| `ashna` | `ashna` | Ashna | API key | [ashna.ai](https://www.ashna.ai) | — | — |
| `assetfeed` | `assetfeed` | AssetFeed | API key, embed/rerank | [assetfeed.com](https://assetfeed.com/models) | Bearer API key from assetfeed.com/api-keys for the AssetFeed embeddings and rerank APIs. | — |
| `atlara` | `atl` | Atlara | API key, aggregator | [atlara.ai](https://atlara.ai) | — | — |
| `atlascloud` | `ac` | Atlas Cloud | API key, aggregator | [atlascloud.ai](https://www.atlascloud.ai) | — | — |
| `atria-asi` | `atria-asi` | Atria Dawn | API key | [atria-asi.ai](https://atria-asi.ai/) | A monthly free token allowance was announced for the test period. The amount was not published. | — |
| `auriko` | `auriko` | Auriko | API key, aggregator | [auriko.ai](https://www.auriko.ai) | The Free plan waives the platform fee. Hosted inference requires prepaid credits, and BYOK uses your own upstream account. | — |
| `azure-ai` | `azure-ai` | Azure AI Foundry | API key, enterprise | [learn.microsoft.com](https://learn.microsoft.com/azure/ai-foundry) | Use your Azure AI Foundry key. Base URL can be `https://<resource>.services.ai.azure.com/openai/v1/` or `https://<resource>.openai.azure.com/openai/v1/`. | — |
| `azure-openai` | `azure` | Azure OpenAI | API key, enterprise | [azure.microsoft.com](https://azure.microsoft.com/products/ai-services/openai-service) | Use your Azure OpenAI API key. Base URL should be your resource endpoint, for example <https://my-resource.openai.azure.com>. | — |
| `bai` | `bai` | b.ai | API key | [b.ai](https://b.ai) | Bearer API key for the b.ai OpenAI-compatible LLM gateway (distinct from TheB.AI). Create a key at <https://docs.b.ai>, then use <https://api.b.ai/v1> as the OpenAI-compatible base URL. | — |
| `baichuan` | `baichuan` | Baichuan | API key | [baichuan-ai.com](https://www.baichuan-ai.com/) | Get API key at platform.baichuan-ai.com | — |
| `baidu` | `baidu` | Baidu (ERNIE) | API key | [ernie.baidu.com](https://ernie.baidu.com/) | Get API key at console.bce.baidu.com | — |
| `bailian-coding-plan` | `bcp` | Alibaba Token Plan | API key | [alibabacloud.com](https://www.alibabacloud.com/help/en/model-studio/token-plan-overview) | — | — |
| `baseten` | `baseten` | Baseten | API key | [baseten.co](https://baseten.co) | New accounts get trial credits to test deployments; the amount is not published (<https://www.baseten.co/pricing/>, checked 2026-12-07). | — |
| `bazaarlink` | `bzl` | BazaarLink | API key | [bazaarlink.ai](https://bazaarlink.ai) | Use your BazaarLink API key (starts with sk-bl-) in Authorization: Bearer <key>. OpenAI SDK works with base URL <https://bazaarlink.ai/api/v1>. Models use provider/model-name format. | — |
| `beatapi` | `beatapi` | BeatAPI | API key, aggregator | [beatapi.io](https://beatapi.io) | Create an API key at <https://beatapi.io/dashboard/apikeys>, then paste it here. | — |
| `bedrock` | `bedrock` | Amazon Bedrock | API key, enterprise | [aws.amazon.com](https://aws.amazon.com/bedrock) | Use your Amazon Bedrock API key and configure the AWS region where your models are enabled (for example eu-west-2). OmniRoute calls Bedrock's native Converse API directly. | — |
| `bee-heossi` | `bee-heossi` | Bee by HEOSSI | API key | [bee.heossi.com](https://bee.heossi.com) | Bee Cell has a 5-hour refilling window and a 2,000,000-token monthly ceiling. Improve Bee is enabled by default and may use submitted content to improve adapters, routing, evaluations, and safety models until you opt out. | — |
| `bf16` | `bf16` | bf16.ai | API key, aggregator | [bf16.ai](https://bf16.ai) | Create an API key (sk-bf16-v1-...) at <https://bf16.ai/dashboard/keys> (or export BF16_API_KEY), then paste it here. | — |
| `bharatcode` | `bharatcode` | BharatCode | API key | [bharatcode.ai](https://bharatcode.ai) | Create an API key (bc_live_...) at <https://bharatcode.ai/account>, then paste it here. | — |
| `bigmodel` | `bigmodel` | BigModel.cn (Zhipu) | API key | [open.bigmodel.cn](https://open.bigmodel.cn) | The standard API lists zero input and output prices for GLM-4.7-Flash, GLM-4-Flash-250414, GLM-Z1-Flash, GLM-4.6V-Flash, GLM-4V-Flash and GLM-4.1V-Thinking-Flash. Account phone verification and model rate limits apply. | — |
| `black-forest-labs` | `bfl` | Black Forest Labs | API key, image | [blackforestlabs.ai](https://blackforestlabs.ai) | — | — |
| `blackbox` | `bb` | Blackbox AI | API key | [blackbox.ai](https://blackbox.ai) | ⚠️ **DEPRECATED.** api.blackbox.ai returns HTTP 404 on every path variant (sweep 2026-08-21); the public inference surface has moved to the gated enterprise.blackbox.ai/v1 endpoint. | — |
| `bluesminds` | `bm` | BluesMinds | API key | [bluesminds.com](https://www.bluesminds.com) | No free credits; usage needs credit bought from the provider (checked 2026-11-23). | — |
| `byteplus` | `bpm` | BytePlus ModelArk | API key | [console.byteplus.com](https://console.byteplus.com/ark) | Eligible new accounts get 500,000 tokens per model after identity verification. Activate Free Tokens Only before or during model activation to stop online inference at the quota. Plugins can still incur charges. | — |
| `bytez` | `bytez` | Bytez | API key | [bytez.com](https://bytez.com) | $1 free credits, refreshes every 4 weeks | — |
| `cerebras` | `cerebras` | Cerebras | API key | [inference.cerebras.ai](https://inference.cerebras.ai) | A payment method unlocks a one-time $5 trial credit. Access pauses after 30 days or when the credit runs out. | — |
| `cerebrium` | `cerebrium` | Cerebrium | API key | [cerebrium.ai](https://www.cerebrium.ai) | Cerebrium stopped new signups and new projects on 2026-11-30 (<https://cerebrium.ai/blog/cerebrium-is-joining-akamai>, checked 2026-12-07). | — |
| `charm-hyper` | `charm-hyper` | Charm Hyper | API key | [hyper.charm.land](https://hyper.charm.land) | 100 free monthly Hypercredits on signup | — |
| `chat-oripe` | `chat-oripe` | Chat Oripe | API key, aggregator | [api.oriper.com](https://api.oriper.com) | The API host returns HTTP 530; no free quota can be confirmed (checked 2026-11-23). | — |
| `chatanywhere` | `chatanywhere` | ChatAnywhere | API key, aggregator | [chatanywhere.tech](https://chatanywhere.tech) | Personal, educational or research use only, never commercial traffic: the free key gets 50,000 points per week and 100 requests per day (<https://github.com/chatanywhere/GPT_API_free>, checked 2026-12-07). | — |
| `cheapaimodel` | `cheapaimodel` | cheapaimodel | API key, aggregator | [cheapaimodel.ai](https://cheapaimodel.ai) | — | — |
| `cheaperinference` | `cinf` | Cheaper Inference | API key | [cheaperinference.com](https://cheaperinference.com/?utm_source=omniroute) | Wallet funding starts at $25. Selected models are listed at zero cost. | — |
| `cheapllm-shop` | `cheapllm-shop` | CheapLLM.shop | API key | [cheapllm.shop](https://cheapllm.shop) | After beta, personal accounts keep at least 5,000 input and 1,000 output tokens per rolling hour without a card. CheapLLM.shop bars sharing free access through a proxy, router, or key pool with people who lack their own account. | — |
| `chenzk` | `chenzk` | Chenzk API | API key | [chenzk.top](https://chenzk.top) | ⚠️ **DEPRECATED.** The chenzk.top domain expired (it now points to the registrar's expired-domain page) after the operator announced its retirement for 2026-10-31 (checked 2026-12-07). | — |
| `cherryin` | `cherryin` | CherryIN | API key, aggregator | [cherryin.net](https://cherryin.net) | Models marked free are available to paying users after their first payment. | — |
| `chutes` | `chutes` | Chutes.ai | API key, aggregator | [chutes.ai](https://chutes.ai) | Bearer API key for the Chutes OpenAI-compatible gateway. | — |
| `clfaigateway` | `clfaigateway` | CLF AI Gateway | API key, aggregator | [clfaigateway.dev](https://clfaigateway.dev) | Sign-up needs no card, but inference is prepaid and billed per token. No free usage is published (checked 2026-12-13) | — |
| `closeai-proxy` | `closeai-proxy` | CloseAI Proxy | API key, aggregator | [closeai-asia.com](https://www.closeai-asia.com/) | CloseAI describes its service as forwarding requests through paid official accounts. | — |
| `cloudcode-one` | `cloudcode-one` | CloudCode.ONE | API key, aggregator | [cloudcode.one](https://cloudcode.one) | Published free models include glm-4.7-flash and glm-4.6v-flash; no numeric quota is published, and key creation may require credit or a coupon. | — |
| `cloudflare-ai` | `cf` | Cloudflare Workers AI | API key | [developers.cloudflare.com](https://developers.cloudflare.com/workers-ai) | Requires API Token AND Account ID (found at dash.cloudflare.com) | — |
| `cloudgpu` | `cgpu` | CloudGPU | API key | [cloudgpu.app](https://cloudgpu.app/api) | — | — |
| `clova-studio` | `clova` | Naver CLOVA Studio | API key | [api.ncloud-docs.com](https://api.ncloud-docs.com/docs/en/ai-naver-clovastudio-summary) | New Naver Cloud customers can apply for KRW 100,000 in cloud credits valid for three months after registering a payment method. | — |
| `codestral` | `codestral` | Codestral | API key | [mistral.ai](https://mistral.ai) | Mistral's Free mode does not include API usage. | — |
| `cohere` | `cohere` | Cohere | API key | [cohere.com](https://cohere.com) | Free Trial: 1,000 API calls/month for testing, no credit card required | — |
| `cometapi` | `cometapi` | CometAPI | API key, aggregator | [cometapi.com](https://www.cometapi.com/) | Trial credit on first signup, no card; amount not published. | — |
| `command-code` | `cmd` | Command Code | API key | [commandcode.ai](https://commandcode.ai/) | Use a Command Code API key. Requests are sent to Command Code's /provider/v1/chat/completions endpoint. | — |
| `compactif` | `compactif` | CompactifAI | API key | [multiversecomputing.com](https://multiversecomputing.com/compactifai/api) | New users receive a $10 bonus after their first $10 top-up. Bonus expiry is not published (checked 2026-12-07) | — |
| `contextual-ai` | `contextual-ai` | Contextual AI | API key, embed/rerank | [contextual.ai](https://contextual.ai) | Create an API key in the Contextual AI console. | — |
| `coralbricks` | `coralbricks` | CoralBricks | API key | [coralbricks.ai](https://www.coralbricks.ai/) | Credits only confirmed through the selective startup program. | — |
| `cortecs` | `cortecs` | Cortecs | API key, aggregator | [cortecs.ai](https://cortecs.ai/) | Pay-as-you-go with a routing fee. No free credit confirmed. | — |
| `coze` | `coze` | Coze | API key | [coze.com](https://coze.com) | Get API key at coze.com/open/api | — |
| `coze-cn` | `coze-cn` | Coze China (TRAE Lite) | API key | [code-lite.trae.cn](https://code-lite.trae.cn/home) | Access token with the chat permission from code-lite.trae.cn, since Coze China is now TRAE Lite. It lasts up to 30 days. Use coze-cn/<bot_id> as the model: the bot must be published as an API. 500 free calls for each account, once. The terms allow personal, non-commercial use only and prohibit automated use. | — |
| `crazyrouter` | `crazyrouter` | Crazyrouter | API key, aggregator | [crazyrouter.com](https://crazyrouter.com) | New accounts receive a one-time US$0.20 signup credit. | — |
| `crowllm` | `crowllm` | CrowLLM | API key, aggregator | [crowllm.com](https://crowllm.com) | Free-account ids carry a :free suffix; the public /api/pricing feed marks which of them bill at zero (most do, and the shelf rotates). No card at signup. Per-account RPM/RPD is unpublished — a 429 is account-level. | — |
| `crusoecloud` | `crusoecloud` | Crusoe Cloud | API key | [crusoe.ai](https://www.crusoe.ai/cloud/managed-inference) | $5 in introductory free credits for Serverless Inference and Fine-Tuning, with no payment method required. | — |
| `cubence` | `cubence` | Cubence | API key, aggregator | [cubence.ai](https://cubence.ai/en) | The Cubence Acceptable Use Policy prohibits resale or commercial redistribution of accounts and API keys. | — |
| `cursor-api` | `cua` | Cursor API | API key | [cursor.com](https://cursor.com/dashboard/api) | Paste a Cursor user API key (crsr_... or grok_...) from cursor.com/dashboard/api. OmniRoute exchanges it for a session token on demand; no IDE or cursor-agent install is needed. Usage bills to the Cursor plan that owns the key. | — |
| `dagon` | `dagon` | Dagon Inference | API key, aggregator | [inference.dagon.so](https://inference.dagon.so) | Use a prepaid Dagon Inference API key (it starts with gk_); see <https://inference.dagon.so/docs>. | — |
| `dahl` | `dahl` | Dahl | API key | [inference.dahl.global](https://inference.dahl.global) | Click 'Add Account' to auto-generate a token, or add a manual API key. | — |
| `daoxe` | `daoxe` | DaoXE | API key, aggregator | [daoxe.com](https://daoxe.com) | — | — |
| `darkbloom` | `darkbloom` | Darkbloom | API key | [darkbloom.ai](https://www.darkbloom.ai) | Hosted inference is prepaid, with a $0.50 minimum deposit. No free hosted usage is published (checked 2026-12-13) | — |
| `databricks` | `databricks` | Databricks | API key, enterprise | [databricks.com](https://www.databricks.com) | The 14-day Databricks trial includes up to $400 in credits with no credit card required. Free Edition is for non-commercial use. | — |
| `datalab` | `datalab` | Datalab | API key | [datalab.to](https://www.datalab.to) | Create an API key in Datalab. | — |
| `datarobot` | `datarobot` | DataRobot | API key, enterprise | [docs.datarobot.com](https://docs.datarobot.com) | Use your DataRobot API token. Optional Base URL can be the account root (for LLM Gateway) or a deployment URL under /api/v2/deployments/<id>. | — |
| `deapi` | `deapi` | deAPI | API key, image, video | [deapi.ai](https://deapi.ai) | Use your deAPI API key (sk-dp-<id>-<secret>) from deapi.ai. OmniRoute sends it as Authorization: Bearer <key>. | — |
| `deepai` | `deepai` | DeepAI | API key, image | [deepai.org](https://deepai.org) | Use your DeepAI API key. Get one at deepai.org — requires a Pro subscription ($9.99/mo). | — |
| `deepinfra` | `deepinfra` | DeepInfra | API key | [deepinfra.com](https://deepinfra.com) | API inference requires a payment card or prepayment (checked 2026-11-27). | — |
| `deepseek` | `ds` | DeepSeek | API key | [platform.deepseek.com](https://platform.deepseek.com) | API usage is billed on your account balance. DeepSeek has no published signup grant (checked 2026-11-27). | — |
| `demonroute` | `demonroute` | Demon Route | API key, aggregator | [demonroute.com](https://demonroute.com) | The API uses a prepaid crypto balance. No card or identity verification is required. | — |
| `dgrid` | `dgrid` | DGrid | API key | [dgrid.ai](https://dgrid.ai) | The free router allows 10 requests per minute and 100 requests a day. At least $5 in qualifying top-ups raises the daily limit to 1,000. The model can vary by request. | — |
| `dify` | `dify` | Dify | API key | [dify.ai](https://dify.ai) | Get API key from your Dify instance. | — |
| `digitalocean` | `digitalocean` | DigitalOcean | API key | [docs.digitalocean.com](https://docs.digitalocean.com/products/inference/) | — | — |
| `dit` | `dai` | DIT.ai | API key | [dit.ai](https://dit.ai) | Use your dit.ai API key in Authorization: Bearer <key>. Fully OpenAI-compatible — a drop-in replacement, just change the base URL to <https://api.dit.ai/v1>. | — |
| `dmxapi` | `dmxapi` | DMXAPI | API key, aggregator | [dmxapi.cn](https://www.dmxapi.cn/) | DMXAPI states that model accounts are shared among all users. | — |
| `dothoosh` | `dh` | DotHoosh | API key | [gateway.dothoosh.com](https://gateway.dothoosh.com) | — | — |
| `doubao` | `doubao` | Doubao | API key | [doubao.com](https://doubao.com) | Get API key at console.volcengine.com | — |
| `dreamprompting` | `dreamprompting` | DreamPrompting | API key, aggregator | [dreamprompting.com](https://dreamprompting.com) | Free accounts share 5,000 requests and 500,000 input and output tokens combined per rolling 24 hours. No credit card is required. | — |
| `droprouter` | `droprouter` | DropRouter | API key | [droprouter.com](https://droprouter.com) | Create an API key at <https://droprouter.com>, then paste it here as a Bearer token. | — |
| `dxnt` | `dxnt` | DXNT / DX Token | API key, aggregator | [dxnt.com](https://www.dxnt.com) | The ¥10 signup bonus exists, but no model accepts it today (checked 2026-11-23). | — |
| `edenai-run` | `edenai-run` | Eden AI | API key, aggregator | [edenai.co](https://www.edenai.co/) | Posts cite $5 and $10 in credits. Current pricing lists none. | — |
| `electronhub` | `electronhub` | Electron Hub | API key, aggregator | [electronhub.ai](https://www.electronhub.ai) | Free plan: 5 RPM, $0.25 weekly credits and 10 Neutrinos/day for :free models; family budgets also apply. | — |
| `empiriolabs` | `empiriolabs` | EmpirioLabs AI | API key | [empiriolabs.ai](https://empiriolabs.ai) | Create an API key at <https://platform.empiriolabs.ai/dashboard/api-keys>, then paste it here. | — |
| `empower` | `empower` | Empower | API key, aggregator | [docs.empower.dev](https://docs.empower.dev) | Bearer API key for the Empower OpenAI-compatible endpoint. | — |
| `eu-jev` | `eu-jev` | EU-Jev | API key | [eu-jev.com](https://eu-jev.com) | API key from your EU-Jev account. Decisions only, on /v1/systemone. | — |
| `eurouter` | `eurouter` | EURouter | API key, aggregator | [eurouter.ai](https://eurouter.ai) | — | — |
| `evren` | `evren` | EVREN | API key | [evren.ssyz.org.tr](https://evren.ssyz.org.tr/llm/models) | — | — |
| `experiential-labs` | `experiential-labs` | Experiential Labs | API key, aggregator | [experientiallabs.ai](https://www.experientiallabs.ai) | A $1 card verification unlocks 1M tokens a day on core models. OmniRoute does not count this offer yet. Free-plan prompts may be used for training or licensing (checked 2026-12-13) | — |
| `factory` | `factory` | Factory | API key | [factory.ai](https://factory.ai) | Bearer API key for the Factory OpenAI-compatible gateway. | — |
| `fal-ai` | `fal` | Fal.ai | API key, image | [fal.ai](https://fal.ai) | — | — |
| `fal-openrouter` | — | fal.ai (OpenRouter router) | API key | [fal.ai](https://fal.ai) | Create an API key at <https://fal.ai/dashboard/keys>, then paste it here. | — |
| `fastgpt-cloud` | `fastgpt-cloud` | FastGPT Cloud | API key | [fastgpt.io](https://fastgpt.io) | API key of a FastGPT app. The app picks the model, so there is one model id. | — |
| `fastrouter` | `fastrouter` | FastRouter | API key, aggregator | [fastrouter.ai](https://fastrouter.ai) | Models with the :free suffix allow 10 requests/day per organization and model and require a paid balance above $1; availability may change (checked 2026-11-23). | — |
| `fastrun` | `fastrun` | fastrun | API key | [fastrun.si](https://fastrun.si) | Create an API key (fr_...) on the API keys page of the fastrun dashboard, then paste it here. Headless: FASTRUN_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true. | — |
| `featherless-ai` | `featherless` | Featherless AI | API key | [featherless.ai](https://featherless.ai) | API usage is prepaid, with top-ups starting at $5. | — |
| `fenayai` | `fenayai` | FenayAI | API key, aggregator | [fenayai.com](https://fenayai.com) | Bearer API key for the FenayAI OpenAI-compatible gateway. | — |
| `fenno` | `fenno` | Fenno | API key, aggregator | [fenno.ai](https://fenno.ai/) | Fenno’s terms allow resale only with express approval. | — |
| `fireworks` | `fireworks` | Fireworks AI | API key | [fireworks.ai](https://fireworks.ai) | Serverless inference draws from prepaid credits. No signup credit is published in the current billing guide (checked 2026-11-27). | — |
| `flatkey` | `flatkey` | Flatkey | API key, aggregator | [flatkey.ai](https://flatkey.ai) | Create an API key (sk-...) at <https://console.flatkey.ai/keys>, then paste it here as a Bearer token. A new account needs credit before its first request. | — |
| `flexai` | `flexai` | FlexAI | API key | [flex.ai](https://flex.ai) | — | — |
| `fluence` | `fluence` | Fluence | API key | [inference.fluence.cloud](https://inference.fluence.cloud) | — | — |
| `free-ai` | `free-ai` | Free.ai | API key, aggregator | [free.ai](https://free.ai) | Free accounts get 30,000 tokens/day for self-hosted models after email verification, with a limit of 1,000 API requests/month. Premium external models are paid. | — |
| `freeaiapikey` | `faik` | FreeAIAPIKey | API key | [freeaiapikey.com](https://freeaiapikey.com) | — | — |
| `freeinference` | `freeinference` | FreeInference | API key, aggregator | [freeinference.org](https://freeinference.org) | Free research access without a card; non-Harvard applicants require manual approval and no numeric quota is publicly guaranteed. | — |
| `freemodel-dev` | `fmd` | FreeModel.dev | API key | [freemodel.dev](https://freemodel.dev) | $300 free credits on signup — no credit card required. Access GPT-5.4 and GPT-5.5 (OpenAI's latest flagship models) through an OpenAI-compatible API. | — |
| `freetheai` | `fta` | FreeTheAi | API key, aggregator | [freetheai.org](https://freetheai.org) | Sign up at <https://freetheai.org/signup> and create an API key. Since 2026-11-10 most accounts need a crypto top-up before requests work; only a few older accounts keep free access. | — |
| `friendliai` | `friendli` | FriendliAI | API key | [friendli.ai](https://friendli.ai) | Friendli stops API requests when team credits run out. The minimum top-up is $10. | — |
| `g4f-gemini` | `g4fgem` | g4f.space — Gemini | API key, aggregator | [g4f.space](https://g4f.space) | Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html). | — |
| `g4f-groq` | `g4fgroq` | g4f.space — Groq | API key, aggregator | [g4f.space](https://g4f.space) | Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html). | — |
| `g4f-nvidia` | `g4fnv` | g4f.space — NVIDIA | API key, aggregator | [g4f.space](https://g4f.space) | Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html). | — |
| `g4f-ollama` | `g4foll` | g4f.space — Ollama | API key, aggregator | [g4f.space](https://g4f.space) | Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html). | — |
| `g4f-pollinations` | `g4fpol` | g4f.space — Pollinations | API key, aggregator | [g4f.space](https://g4f.space) | Bake anonymous cake credits at g4f.dev/chat, or use a g4f.dev member key (create one at g4f.dev/members.html). | — |
| `gapgpt` | `gapgpt` | GapGPT | API key | [gapgpt.app](https://gapgpt.app) | — | — |
| `gemini` | `gemini` | Gemini (Google AI Studio) | API key | [aistudio.google.com](https://aistudio.google.com) | Free tier available through Google AI Studio; current per-model quotas and regional limits apply | — |
| `getgoapi` | `ggo` | GoAPI | API key, aggregator | [api.getgoapi.com](https://api.getgoapi.com) | — | — |
| `getnadir` | `getnadir` | Nadir | API key, aggregator | [getnadir.com](https://getnadir.com) | The first 50 routing requests each month carry no Nadir fee and need no card. After that, Nadir charges $0.002 per request, and your model provider bills inference (checked 2026-12-13) | — |
| `gigachat` | `gigachat` | GigaChat (Sber) | API key | [developers.sber.ru](https://developers.sber.ru) | 365 million tokens over 12 months across Lite (250M), Pro (40M), Max (25M) and Ultra (50M) for individual, non-commercial use. Russian phone verification applies on the Sber ID signup path. | — |
| `gisoo` | `gisoo` | Gisoo | API key, aggregator | [gisoo.pro](https://gisoo.pro) | Free chat is available in the Gisoo app with mobile sign-in. API requests use prepaid credit. | — |
| `gitlab` | `gitlab` | GitLab Duo PAT | API key | [docs.gitlab.com](https://docs.gitlab.com/user/duo_agent_platform/code_suggestions/) | GitLab personal access token for the public Code Suggestions API. Configure a self-hosted base URL when not using gitlab.com. | — |
| `gitlawb` | `glb` | Gitlawb Opengateway (MiMo) | API key | [twigpine.com](https://twigpine.com/opengateway) | At zero balance, MiMo V2.6 Pro allows 30 requests per 5-hour window, subject to a shared daily budget. | — |
| `gizmo` | `gizmo` | Gizmo | API key, aggregator | [gizmoplatforms.com](https://gizmoplatforms.com) | Free accounts can call eligible models 1,000 times per calendar month where Gizmo is available. | — |
| `glm` | `glm` | GLM Coding | API key | [z.ai](https://z.ai/subscribe) | This connection uses the international Coding Plan. Free Flash access is available through the standard Z.AI API with a Standard API Key. | — |
| `glm-cn` | `glmcn` | GLM Coding (China) | API key | [open.bigmodel.cn](https://open.bigmodel.cn) | The China Coding Plan requires a subscription. Use the standard BigModel API for free GLM-4.7-Flash and glm-4-flash-250414. | — |
| `glmt` | `glmt` | GLM Thinking | API key | [z.ai](https://z.ai/subscribe) | — | — |
| `gmi-serving` | `gmi-serving` | GMI Cloud Inference Engine | API key | [gmicloud.ai](https://www.gmicloud.ai/en/models/maas) | Credits only through the selective SCALE program. | — |
| `gonka-broker` | `gonka-broker` | Gonka Broker | API key | [gonkabroker.com](https://gonkabroker.com) | Verify a mobile number by SMS (no VoIP or landline). Each account then gets at least 1M tokens a month across the catalog, with no card (checked 2026-12-13) | — |
| `gonkarouter` | `gonkarouter` | GonkaRouter | API key | [gonkarouter.io](https://gonkarouter.io) | New accounts get 1 million tokens once, with no card required. The service does not publish the operator’s legal entity. | — |
| `greenpt` | `greenpt` | GreenPT | API key | [greenpt.com](https://greenpt.com) | API subscription is free to create; inference is billed per token. No free inference allowance is published. | — |
| `grokified` | `grokified` | Grokified | API key | [grokified.com](https://grokified.com) | No free API access (<https://grokified.com/pricing>, checked 2026-12-07): signup credit only spends in the web playground; the API opens after a first top-up ($5 minimum) or a plan. | — |
| `groq` | `groq` | Groq | API key | [groq.com](https://groq.com) | Free plan: per-model caps (200K tokens/day per chat model; see console.groq.com/docs/rate-limits for RPM/RPD) — no payment method on file. | — |
| `haiper` | `hp` | Haiper | API key, video | [haiper.ai](https://haiper.ai) | Get API key at haiper.ai/haiper-api | — |
| `hanzo` | `hanzo` | Hanzo | API key, aggregator | [hanzo.ai](https://hanzo.ai) | Personal Free accounts get 50 chat requests a day through enso-auto. One account per person; resale needs written permission (checked 2026-12-07). | — |
| `hcnsec` | `hcnsec` | Huancheng Public API | API key | [api.hcnsec.cn](https://api.hcnsec.cn) | Get API key at api.hcnsec.cn | — |
| `helicone` | `helicone` | Helicone | API key, aggregator | [helicone.ai](https://www.helicone.ai) | New Helicone sign-ups are closed as of 2026-12-07, after the 2026-12-04 acquisition by Experiential Labs. Existing keys still work, and inference is billed through prepaid credits or provider BYOK (checked 2026-12-07) | — |
| `helixmind` | `helixmind` | HelixMind | API key, aggregator | [helixmind.online](https://helixmind.online) | Previously circulated 3 RPM/50 RPD and no-card claims were not confirmed during the 2026-08-02 audit; current quota and billing require account verification. | — |
| `helyxai` | `helyxai` | Helyx AI | API key, aggregator | [helyxai.space](https://helyxai.space) | Operational Free plan documents 100,000 tokens/day; the site's separate 2M+ marketing claim conflicts and is not treated as a quota guarantee. | — |
| `hengpan` | `hengpan` | Hengpan AI Gateway | API key, aggregator | [hengpanmedia.com](https://www.hengpanmedia.com/gateway/) | — | — |
| `heroku` | `heroku` | Heroku AI | API key, enterprise | [heroku.com](https://www.heroku.com) | — | — |
| `hetzner` | `hetzner` | Hetzner Inference API | API key | [hetzner.com](https://www.hetzner.com/ai/inference-api/) | Hetzner Inference API bills by token. Rates vary by model. | — |
| `hooshyar` | `hooshyar` | Hooshyar | API key | [wqai.morvism.ir](https://wqai.morvism.ir) | — | — |
| `hopscotch` | `hopscotch` | Hopscotch | API key | [hopscotchlabs.ai](https://hopscotchlabs.ai) | — | — |
| `hostinger` | `hostinger` | Hostinger AI Router | API key, aggregator | [hostinger.com](https://www.hostinger.com) | Eligible paid hosting plans include a one-time bundle of 250 to 1,000 Hostinger Credits. Trial credits cannot be spent on AI Router (checked 2026-12-07) | — |
| `hpc-ai` | `hpc-ai` | HPC-AI | API key | [hpc-ai.com](https://www.hpc-ai.com/model-apis) | New users can get trial credit. HPC-AI announced $2 at launch and does not publish the current amount. Credits may expire or be revoked. | — |
| `huggingface` | `hf` | HuggingFace | API key | [huggingface.co](https://huggingface.co) | Free accounts must buy credits or upgrade to PRO to use Inference Providers (checked 2026-11-23). | — |
| `hyperbolic` | `hyp` | Hyperbolic | API key | [hyperbolic.xyz](https://hyperbolic.xyz) | Personal accounts need a $5 deposit to unlock inference. The $1 credit from phone verification can be used after upgrading. | — |
| `iask` | `iask` | iAsk | API key | [iask.ai](https://iask.ai) | API key from <https://iask.ai/users/settings>. One person per account. | — |
| `ideogram` | `ideo` | Ideogram | API key | [ideogram.ai](https://ideogram.ai) | Get API key at ideogram.ai/docs/api | — |
| `iflytek` | `iflytek` | iFlytek Spark | API key | [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn) | Get API key at console.xfyun.cn | — |
| `ifm` | `ifm` | IFM (MBZUAI) | API key | [platform.ifm.ai](https://platform.ifm.ai/) | IFM documents 10,000,000 tokens per day per API key, counting input and output tokens together. Pricing is not published. | — |
| `imagineart` | `imagineart` | ImagineArt | API key, image, video | [imagine.art](https://www.imagine.art) | Use your ImagineArt API key as Authorization: Bearer <key>. OmniRoute targets the generation API at <https://api.imagine.art/v1>. | — |
| `impossibl` | `impossibl` | Impossibl | API key, aggregator | [impossibl.com](https://impossibl.com) | Agent-created accounts start with $0.05. Claiming the account adds $1 once per person. Promotional credits can be adjusted or expire. | — |
| `inception` | `inception` | Inception | API key | [docs.inceptionlabs.ai](https://docs.inceptionlabs.ai) | The Mercury API and dashboard remain available through December 28, 2026, then close. | — |
| `inferbase` | `inferbase` | Inferbase | API key, aggregator | [inferbase.ai](https://inferbase.ai) | The Free plan includes 50 managed requests and $0.50 of model usage per day on models priced up to $2 per million output tokens, with 10 managed requests per minute per organization. With paid overflow disabled or no credit available, daily limits return HTTP 402 (free_plan_limit) and the per-minute limit returns HTTP 429. Sign up with email or Google, no card required. | — |
| `inference-net` | `inet` | Inference.net | API key | [inference.net](https://inference.net) | The public gateway catalog lists paid models. | — |
| `inferenceapis` | `inferenceapis` | Inference APIs | API key, aggregator | [inferenceapis.com](https://inferenceapis.com) | Chat is billed from prepaid credits. No free usage is published (checked 2026-12-07) | — |
| `infini-ai` | `infini-ai` | Infini AI | API key, aggregator | [infinigence-ai.com](https://www.infinigence-ai.com) | GenStudio charges for chat API usage. Only the embedding and reranking APIs are temporarily free (checked 2026-12-07). | — |
| `infomaniak` | `imk` | Infomaniak AI Tools | API key | [developer.infomaniak.com](https://developer.infomaniak.com/docs/api/post/2/ai/%7Bproduct_id%7D/openai/v1/chat/completions) | Create an API token with the AI Tools scope in the Infomaniak Manager. Base URL must include your AI Tools product id, for example `https://api.infomaniak.com/2/ai/<product_id>/openai/v1`. | — |
| `infron` | `infron` | Infron | API key, aggregator | [infron.ai](https://infron.ai) | A balance of at least $5 unlocks 1,000 requests per day across standard free models. Free requests do not spend that balance. The Qwen3.8 Max Preview promotion ended on July 28, 2026. | — |
| `internlm` | `internlm` | InternLM (Intern-S1) | API key | [internlm.intern-ai.org.cn](https://internlm.intern-ai.org.cn/) | The legacy InternLM API routes requests to Intern-S2 and retires on 2027-01-26. The replacement service handles its testing quota separately. | — |
| `iteracompute` | `ic` | IteraCompute | API key, aggregator | [iteracompute.com](https://iteracompute.com) | — | — |
| `jamaibase` | `jamaibase` | JamAI Base | API key, aggregator | [jamaibase.com](https://www.jamaibase.com) | The Free plan includes 3,000,000 input and output tokens per month shared across ELLM-hosted chat models. The separate embedding allowance is not included. | — |
| `jembatanai` | `jai` | JembatanAI | API key, aggregator | [jembatanai.com](https://jembatanai.com) | Get an API key from <https://t.me/jembatanai_bot>. | — |
| `jiekou` | `jiekou` | JieKou AI | API key, aggregator | [jiekou.ai](https://jiekou.ai) | Usage is billed from a prepaid balance. The documented welcome coupon requires a first top-up (checked 2026-12-13) | — |
| `jina-ai` | `jina` | Jina AI (Foundation API) | API key, embed/rerank | [jina.ai](https://jina.ai) | Bearer API key for api.jina.ai — embeddings, rerank, classify, segment, and search. Dashboard keys take precedence over JINA_AI_API_KEY. This is not the Reader / r.jina.ai card and does not fetch URLs. | — |
| `jina-reader` | `jr` | Jina Reader (r.jina.ai) | API key | [jina.ai](https://jina.ai/reader) | Bearer API key for r.jina.ai URL-to-markdown (/v1/web/fetch only). Does not serve /v1/embeddings or /v1/rerank. The same Jina token as Foundation API works; OmniRoute reuses a jina-ai dashboard key or JINA_AI_API_KEY when this card is empty. | — |
| `kenari` | `kenari` | Kenari | API key | [kenari.id](https://kenari.id) | Use your Kenari API key (kn-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: <https://kenari.id/v1>. | — |
| `kie` | `kie` | KIE.AI | API key | [kie.ai](https://kie.ai) | New users receive 80 free credits for testing models and workflows, once (<https://kie.ai> FAQ, checked 2026-12-07). | — |
| `kilo-gateway` | `kg` | Kilo Gateway | API key, aggregator | [kilo.ai](https://kilo.ai) | Free routes share a limit of 200 requests per hour per IP. Availability changes with the live catalog. | — |
| `kimi` | `kimi` | Kimi | API key | [platform.kimi.ai](https://platform.kimi.ai?aff=omniroute) | — | — |
| `kimi-coding-apikey` | `kmca` | Kimi Code API Key | API key | [kimi.ai](https://www.kimi.ai/code?aff=omniroute) | — | — |
| `kiosapi` | `kiosapi` | Kiosapi | API key, aggregator | [kiosapi.id](https://kiosapi.id) | Free models share 50 requests a day per account with a verified email. Fair-use rules apply, and the free models require no top-up. | — |
| `kymaapi` | `kymaapi` | Kyma API | API key, aggregator | [kymaapi.com](https://www.kymaapi.com/) | $0.50 one-time free credit after email verification for eligible free-tier models. No card required. | — |
| `laozhang` | `lz` | LaoZhang AI | API key, aggregator | [api.laozhang.ai](https://api.laozhang.ai) | — | — |
| `leonardo` | `leo` | Leonardo AI | API key, video | [leonardo.ai](https://leonardo.ai) | Get API key at leonardo.ai/developer | — |
| `libertai` | `libertai` | LibertAI | API key | [libertai.io](https://libertai.io/) | The API uses prepaid credits. The terms prohibit relay without prior written consent. | — |
| `lightning-ai` | `lightning-ai` | Lightning AI | API key | [lightning.ai](https://lightning.ai/) | The 5 signup credits are shared across compute, storage, and tokens. | — |
| `liquid` | `liquid` | Liquid AI | API key | [liquid.ai](https://liquid.ai) | Create an API key at console.liquid.ai. | — |
| `literouter` | `literouter` | LiteRouter | API key, aggregator | [literouter.com](https://literouter.com) | LiteRouter reserves free and credit-based models for interactive personal use. Eqlyx may limit accounts to pay-as-you-go models if they run scripted pipelines or share access. | — |
| `llamagate` | `llamagate` | LlamaGate | API key | [llamagate.ai](https://llamagate.ai) | ⚠️ **DEPRECATED.** llamagate.ai no longer exists and llamagate.dev did not answer (checked 2026-12-25). | — |
| `llamaparse` | `llamaparse` | LlamaParse | API key | [llamaindex.ai](https://www.llamaindex.ai) | Create an API key in LlamaCloud. | — |
| `llm-kiwi` | `llmkiwi` | LLM.Kiwi | API key, aggregator | [llm.kiwi](https://llm.kiwi) | The auto route is free without a card and subject to rate limits. LLM.Kiwi does not name its legal operator in its terms. | — |
| `llm7` | `llm7` | LLM7.io | API key | [llm7.io](https://llm7.io) | Use any non-empty key (for example 'unused'). If older built-in models return model_unavailable, use Available Models → Import from /models or Auto-Sync; verified live model: gemini-3.1-flash-lite. | — |
| `llmgateway` | `llmgateway` | LLM Gateway | API key, aggregator | [llmgateway.io](https://llmgateway.io) | Hosted Free plan: free-priced models are limited to 5 requests per 10 minutes when the account has no credits. | — |
| `llmtr` | `lt` | LLMTR | API key, aggregator | [llmtr.com](https://llmtr.com) | — | — |
| `longcat` | `lc` | LongCat AI | API key | [longcat.chat](https://longcat.chat/platform/docs) | API usage is paid through balance top-ups or prepaid token packs (checked 2026-11-27). | — |
| `lucidity` | `lucidity` | Lucidity Composite | API key, aggregator | [composite.lucidity.sh](https://composite.lucidity.sh) | Eligible free aliases share 80 requests per day. Synth has no daily cap and a 5 requests per minute limit. Composite collects prompts and responses for training by default. You can opt out in Account Settings. | — |
| `lumenfall` | `lumenfall` | Lumenfall | API key, image | [lumenfall.ai](https://lumenfall.ai) | Create an API key in Lumenfall. | — |
| `lunaroute` | `lr` | LunaRoute | API key | [lunaroute.com](https://lunaroute.com) | Create a LunaRoute API key in the dashboard, then paste the lr_ key here. OmniRoute sends it as a Bearer token. | — |
| `lunomi` | `lunomi` | Lunomi | API key | [lunomi.io](https://lunomi.io) | Create an API key at <https://lunomi.io/keys>, then paste it here as a Bearer token. | — |
| `lyceum` | `lyceum` | Lyceum | API key, aggregator | [lyceum.technology](https://lyceum.technology) | New accounts get a one-time $20 credit after a card check; credits never expire (checked 2026-12-07). | — |
| `magnific` | `freepik` | Magnific | API key, image | [magnific.com](https://www.magnific.com) | Get an API key at magnific.com/user/api-keys (header x-magnific-api-key). Legacy Freepik developer keys still work. | — |
| `maritalk` | `maritalk` | Maritalk | API key | [maritaca.ai](https://www.maritaca.ai) | S5-free is no longer listed in Maritaca's API pricing. | — |
| `martllm` | `mll` | MartLLM | API key, aggregator | [martllm.com](https://martllm.com) | — | — |
| `matrixorigin` | `matrixorigin` | Genesis (MatrixOrigin) | API key, aggregator | [matrixorigin.cn](https://matrixorigin.cn/genesis) | Genesis bills each model in Genesis Credits. First account activation is advertised with 1,000 Credits (about ¥100). Model calls need identity verification, and no expiry is published (checked 2026-12-13) | — |
| `meganova-ai` | `meganova-ai` | MegaNova AI | API key, aggregator | [meganova.ai](https://meganova.ai) | Tier 1 has per-model quotas of 50 requests a day for eligible chat models, with no card required. Paid overage applies if you enable it. High-throughput use can lead to suspension. | — |
| `meldport` | `meldport` | Meldport | API key, aggregator | [meldport.com](https://meldport.com) | Verified email accounts share 3,000,000 tokens per month across eligible free aliases. Meldport is run by an individual and sends prompts to undisclosed upstreams with their own data policies. | — |
| `merkium` | `merkium` | Merkium | API key | [merkium.nl](https://www.merkium.nl) | Seven documented models are free with no card. Each key allows 30 requests per minute, and no daily cap is published. The service is run by an individual without a registered company (checked 2026-12-13) | — |
| `meta-llama` | `meta` | Meta Llama API | API key | [llama.developer.meta.com](https://llama.developer.meta.com) | — | — |
| `miapi` | `miapi` | MIAPI | API key | [miapi.uk](https://miapi.uk) | The Free plan includes 100 queries per month and one API key. MIAPI may keep usage logs for up to 90 days. | — |
| `minimax` | `minimax` | Minimax Coding | API key, video | [minimax.io](https://www.minimax.io) | — | — |
| `minimax-cn` | `minimax-cn` | Minimax (China) | API key | [minimaxi.com](https://www.minimaxi.com) | The terms ask for an identity check and for use within mainland China (checked 2026-12-25). | — |
| `mistral` | `mistral` | Mistral | API key | [mistral.ai](https://mistral.ai) | The free plan no longer includes API access; API keys need billing enabled (checked 2026-11-23). | — |
| `mixedbread` | `mxbai` | Mixedbread AI | API key | [mixedbread.com](https://www.mixedbread.com) | Bearer API key for the Mixedbread embeddings API. | — |
| `mixlayer` | `mixlayer` | Mixlayer | API key, aggregator | [mixlayer.com](https://www.mixlayer.com) | Qwen 3.5 4B Free requires no prepaid credit. Rate limits vary by organization and model. | — |
| `mnn-ai` | `mnn-ai` | MNN AI | API key, aggregator | [mnnai.ru](https://mnnai.ru) | Free plan: $1 monthly credits, 10 RPM and access only to models marked Free. | — |
| `moark` | `moark` | Moark | API key, aggregator | [moark.com](https://moark.com) | Models are billed from purchased packages. A trial token gives 100 calls a day on selected models, and real-name verification is required (checked 2026-12-13) | — |
| `modal` | `mdl` | Modal | API key, enterprise | [modal.com](https://modal.com/docs) | Use the bearer token that protects your Modal deployment, if enabled. Base URL should point to your OpenAI-compatible Modal app, for example `https://<workspace>--<app>.modal.run/v1`. | — |
| `modapi` | `modapi` | ModAPI | API key, aggregator | [modapi.ai](https://modapi.ai) | — | — |
| `modelscope` | `ms` | ModelScope | API key | [modelscope.cn](https://modelscope.cn) | Free tier via ModelScope API-Inference — Alibaba account required. | — |
| `modelverse` | `modelverse` | ModelVerse | API key, aggregator | [compshare.cn](https://www.compshare.cn/) | No free text quota. Image models list 5 free images per model. | — |
| `monsterapi` | `monster` | MonsterAPI | API key | [monsterapi.ai](https://monsterapi.ai) | ⚠️ **DEPRECATED.** Monster API shuttered operations on 2026-06-30. Use alternative OpenAI-compatible providers. | — |
| `moondream` | `moondream` | Moondream | API key | [moondream.ai](https://moondream.ai) | Each workspace gets $5 of credit every month (checked 2026-12-25) | — |
| `morph` | `morph` | Morph | API key | [morphllm.com](https://morphllm.com) | Free tier: 250K credits/month, $0 | — |
| `munito` | `munito` | Munito | API key | [munito.ai](https://munito.ai) | A verified phone number unlocks daily token limits per chat model on spare capacity. OmniRoute does not count this offer yet. The operator, Munito AI France SAS, was founded in October 2026 (checked 2026-12-13) | — |
| `nabh-cloud` | `nabh-cloud` | Nabh Cloud | API key, aggregator | [nabh.cloud](https://nabh.cloud/) | Get 50 free credits at signup and 50 more each month, with limits of 500 requests per day and 5 requests per minute. No card required. | — |
| `nace` | `nace` | Nace (Drex Decisions API) | API key | [nace.ai](https://www.nace.ai) | $5 signup credit valid for 3 months, plus $5 every month. Requires sign-in with Google, a GitHub account at least 30 days old, or a card check. Drex decisions API. | — |
| `naga-ac` | `naga` | Naga.ac | API key, aggregator | [naga.ac](https://naga.ac) | Get API key at naga.ac — Google/GitHub/Discord signup available. | — |
| `naga-ai` | `naga-ai` | Naga AI | API key, aggregator | [naga.ac](https://naga.ac) | ⚠️ **DEPRECATED.** Duplicate of naga-ac (same api.naga.ac endpoint) | — |
| `nan` | `nan` | NaN.Builders | API key | [nan.builders](https://nan.builders) | — | — |
| `nanogpt` | `nanogpt` | NanoGPT | API key | [nano-gpt.com](https://nano-gpt.com) | — | — |
| `nara` | `nara` | NaraRouter | API key | [bynara.id](https://bynara.id) | Create a NaraRouter account and an API key. Link Telegram to unlock API requests on a Free account, then paste the key here. | — |
| `navy` | `navy` | NavyAI | API key | [api.navy](https://api.navy) | Sign in with Discord, create an API key in the NavyAI dashboard, and paste it here. | — |
| `nebius` | `nebius` | Nebius AI | API key | [nebius.com](https://nebius.com) | Token Factory billing requires a bank card. The Builder Program offers a separate $25 credit to members. | — |
| `neosantara` | `neosantara` | Neosantara | API key, aggregator | [neosantara.xyz](https://www.neosantara.xyz) | Neosantara offers free monthly credits in rupiah. Its terms define the service to include the API and prohibit automated access. Violations can lead to suspension. | — |
| `netwrck` | `netwrck` | Netwrck | API key, aggregator | [netwrck.com](https://netwrck.com) | Netwrck lists inclusionai/ling-3.0-flash at US$0 with no published quota. The API terms (§2(b)) prohibit redistributing the stand-alone API. | — |
| `nlpcloud` | `nlpc` | NLP Cloud | API key | [docs.nlpcloud.com](https://docs.nlpcloud.com) | Use your NLP Cloud API key in Authorization: Token <key>. OmniRoute targets the chatbot endpoint on `https://api.nlpcloud.io/v1/gpu/<model>/chatbot` by default. | — |
| `nodecode` | `nodecode` | Nodecode | API key | [nodecode.ai](https://nodecode.ai) | — | — |
| `nodehelix` | `nodehelix` | NodeHelix | API key, aggregator | [nodehelix.io](https://nodehelix.io) | Create an API key at <https://nodehelix.io/dashboard/ai>, then paste it here as a Bearer token. Headless: NODEHELIX_API_KEY with OMNIROUTE_PROVIDER_ENV_KEYS=true. | — |
| `nomic` | `nomic` | Nomic | API key | [nomic.ai](https://nomic.ai) | Get API key at atlas.nomic.ai | — |
| `nous-research` | `nous` | Nous Research | API key | [portal.nousresearch.com](https://portal.nousresearch.com/help) | Use your Nous Portal API key. OmniRoute targets the official OpenAI-compatible inference endpoint at <https://inference-api.nousresearch.com/v1>. | — |
| `novita` | `novita` | Novita AI | API key, video, aggregator | [novita.ai](https://novita.ai) | Novita offers $10 in API credit to each side of a successful referral. | — |
| `nscale` | `nscale` | nScale | API key | [nscale.com](https://nscale.com) | Serverless inference requires prepaid credits (checked 2026-11-27). | — |
| `nube` | `nube` | Nube.sh | API key | [nube.sh](https://nube.sh) | — | — |
| `nutrient` | `nutrient` | Nutrient | API key | [nutrient.io](https://www.nutrient.io) | Get a Data Extraction API key in the Nutrient dashboard. | — |
| `nvidia` | `nvidia` | NVIDIA NIM | API key | [build.nvidia.com](https://build.nvidia.com) | The NVIDIA Developer Program provides access to hosted NIM endpoints for prototyping. Trial terms apply. | — |
| `obscurify` | `obscurify` | Obscurify.ai | API key | [obscurify.ai](https://obscurify.ai) | — | — |
| `oci` | `oci` | OCI Generative AI | API key, enterprise | [oracle.com](https://www.oracle.com/artificial-intelligence/generative-ai) | Use your OCI Generative AI API key or IAM bearer token. Base URL can be `https://inference.generativeai.<region>.oci.oraclecloud.com/openai/v1/`. | — |
| `ocr-space` | `ocr-space` | OCR.space | API key | [ocr.space](https://ocr.space) | Get an API key from OCR.space. | — |
| `ofoxai` | `ofoxai` | OfoxAI | API key, aggregator | [ofox.ai](https://ofox.ai) | The current catalog advertises 10+ free models without a public numeric quota; review upstream provenance, retention and training terms before production use. | — |
| `ollama-cloud` | `ollamacloud` | Ollama Cloud | API key | [ollama.com](https://ollama.com/settings/keys) | No free plan: cloud models are pay per token or covered by paid plans (checked 2026-11-23). | — |
| `oneminai` | `1min` | 1min.AI | API key | [1min.ai](https://1min.ai) | Create an API key at <https://docs.1min.ai/docs/api/create-api-key>, then paste it here. | — |
| `onomeo` | `onomeo` | onomeo | API key, aggregator | [onomeo.com](https://onomeo.com) | Up to 30 calls per 5 hours per account within a site-wide pool, and 12 requests per minute before a top-up. Free replies include 'via onomeo.com'. | — |
| `openadapter` | `oad` | OpenAdapter | API key | [openadapter.dev](https://openadapter.dev) | Use your OpenAdapter API key in Authorization: Bearer sk-cv-<key>. Fully OpenAI-compatible. API base URL: <https://api.openadapter.in/v1>. | — |
| `openai` | `openai` | OpenAI | API key | [platform.openai.com](https://platform.openai.com) | — | — |
| `opencode-go` | `opencode-go` | OpenCode Go | API key | [opencode.ai](https://opencode.ai/go) | — | — |
| `opencode-zen` | `opencode-zen` | OpenCode Zen | API key | [opencode.ai](https://opencode.ai/zen) | — | — |
| `openference-api` | `ofa` | Openference API | API key | [openference.com](https://openference.com) | Free tier: includes Qwen3.8 27b and Llama 3.2 3B — see openference.com/pricing for current terms | — |
| `openinfer` | `openinfer` | OpenInfer | API key | [openinfer.ai](https://openinfer.ai) | OpenInfer Cloud runs a free private beta by invitation, with no published cap. Limits and models can change, and beta access may be withdrawn (checked 2026-12-07) | — |
| `openkodo` | `openkodo` | OpenKodo | API key | [openkodo.ai](https://openkodo.ai) | Coding-agent subscription plans (Lite $4.99, Go $9.9, Pro $19.9) plus a 1:1 Wallet bundle prepaid usage at vendor list price. No free tier or free catalog rows (checked 2026-12-19). | — |
| `openrouter` | `openrouter` | OpenRouter | API key, aggregator | [openrouter.ai](https://openrouter.ai) | Models ending in :free share 50 requests per day and 20 per minute. The higher tier gives 1,000 requests per day after $10 in lifetime credit purchases. | — |
| `openvecta` | `openvecta` | OpenVecta | API key | [openvecta.com](https://openvecta.com) | Free credits on signup for OpenAI-compatible inference across LLMs, embeddings, and reasoning models | — |
| `opper` | `opper` | Opper | API key, aggregator | [opper.ai](https://opper.ai) | Free API models work without a card. Choose a free route for Gemma 4 or Laguna 2.1. | — |
| `orcarouter` | `orcarouter` | OrcaRouter | API key | [orcarouter.ai](https://www.orcarouter.ai) | OrcaRouter advertises a rotating selection of zero-priced models and vouchers. Open offers need an account. Partner offers can require a card, an eligible email or an invitation. | — |
| `ospreyai` | `ospreyai` | OspreyAI | API key, aggregator | [ospreyai.cn](https://www.ospreyai.cn/) | OspreyAI asks users to follow the upstream providers’ terms and platform rules. | — |
| `ovhcloud` | `ovh` | OVHcloud AI | API key | [ovhcloud.com](https://www.ovhcloud.com) | AI Endpoints allow 1 request per model, per IP, per year without a key (measured 2026-12-10). Usage with an API access key is billed. | — |
| `packycode` | `packycode` | PackyCode | API key, aggregator | [packyapi.ai](https://www.packyapi.ai/) | The PackyAPI terms allow resale only with express approval from PackyMe. | — |
| `paraloncloud` | `paralon` | ParalonCloud | API key | [paraloncloud.com](https://paraloncloud.com) | Create an API key (prlc_…) in the ParalonCloud console, then paste it here. | — |
| `parasail` | `parasail` | Parasail | API key | [parasail.io](https://www.parasail.io) | New accounts prepay $25 by card. Approved AI startups can receive up to $50,000 in credits valid for six months (checked 2026-12-07) | — |
| `pareto` | `pareto` | Pareto Inference | API key | [paretoinference.com](https://paretoinference.com) | Create an API key at <https://paretoinference.com/dashboard> and buy prepaid credits. OpenAI-compatible base URL: <https://api.paretoinference.com/v1>. The API is streaming-only; OmniRoute streams upstream and returns JSON to non-streaming clients. | — |
| `perplexity` | `pplx` | Perplexity | API key | [perplexity.ai](https://www.perplexity.ai) | — | — |
| `perplexity-agent` | `pplx-agent` | Perplexity Agent | API key | [perplexity.ai](https://www.perplexity.ai) | Use your Perplexity API key. OmniRoute routes Agent API model IDs through Perplexity's Responses-compatible endpoint. | — |
| `piapi` | `pi` | PiAPI | API key, aggregator | [piapi.ai](https://piapi.ai) | New accounts start with $0.50 in free credits, once (<https://piapi.ai>, checked 2026-12-07). | — |
| `pinecone` | `pinecone` | Pinecone Inference | API key, embed/rerank | [pinecone.io](https://www.pinecone.io) | Create an API key in the Pinecone console. | — |
| `pioneer` | `pn` | Pioneer AI | API key | [pioneer.ai](https://pioneer.ai) | — | — |
| `pipellm` | `pipellm` | PipeLLM | API key, aggregator | [pipellm.ai](https://www.pipellm.ai) | Relay charges by model from a prepaid balance. No free Relay allowance is published (checked 2026-12-13) | — |
| `pixelrouter` | `pixelrouter` | Pixel Router | API key, image, video | [pixelrouter.ai](https://pixelrouter.ai) | Use a Pixel Router key from pixelrouter.ai/dashboard. Sandbox keys return saved samples using simulated funds. Live keys spend prepaid funds. | — |
| `plamo` | `plamo` | PLaMo | API key | [plamo.preferredai.jp](https://plamo.preferredai.jp/api) | — | — |
| `plugsky` | `plugsky` | Plugsky | API key, aggregator | [plugsky.com](https://plugsky.com) | Micro and Lite share a rolling five-hour allowance equivalent to about 250,000 tokens a day once the account is 24 hours old. No card is required. | — |
| `poe` | `poe` | Poe | API key, aggregator | [creator.poe.com](https://creator.poe.com/api-reference) | Bearer API key for the Poe OpenAI-compatible API. | — |
| `poixe-ai` | `poixe-ai` | Poixe AI | API key, aggregator | [poixe.com](https://poixe.com) | Current public free limits are small and model-group specific: 2 RPM/5 RPD for large-cup models and 20 RPM/50 RPD for small-cup models. | — |
| `pollinations` | `pol` | Pollinations AI | API key, video | [pollinations.ai](https://pollinations.ai) | Create a secret API key at enter.pollinations.ai to generate content. | — |
| `poolside` | `poolside` | Poolside | API key | [poolside.ai](https://poolside.ai) | Preview ended: direct Poolside Platform inference was announced to shut down on 2026-10-31, so there is no free API access here (checked 2026-11-23). | — |
| `popnow` | `popnow` | PopNow | API key | [popnow.ai](https://popnow.ai) | — | — |
| `predibase` | `predibase` | Predibase | API key | [predibase.com](https://predibase.com) | ⚠️ **DEPRECATED.** serving.app.predibase.com no longer resolves (sweep 2026-06-19); the managed serving API appears discontinued. | — |
| `prisminference` | `prisminference` | Prism Inference | API key | [prisminference.com](https://prisminference.com) | Serverless endpoints are billed per token. No free usage is published (checked 2026-12-07) | — |
| `publicai` | `publicai` | PublicAI | API key | [publicai.co](https://publicai.co) | New accounts receive $2 in starter credit. The Free API-key tier allows 100 requests per minute. Usage is billed against wallet credits. | — |
| `qianfan` | `qianfan` | Baidu Qianfan | API key | [cloud.baidu.com](https://cloud.baidu.com/product-s/qianfan_home) | — | — |
| `qiniu` | `qiniu` | Qiniu | API key | [qiniu.com](https://www.qiniu.com) | Qiniu advertises a launch offer of 3 million shared tokens for new inference customers. The package is issued after the first billable usage and expires on the date shown in the console. | — |
| `qwen-cloud` | `qwc` | Qwen Cloud | API key | [qwencloud.com](https://www.qwencloud.com/) | New accounts in Singapore typically get 1 million tokens per eligible model for 90 days. Qwen Cloud's free-quota and billing guides give conflicting payment setup instructions. A separate allowance from Model Studio has not been verified for this connection. | — |
| `qwen-cloud-token-plan` | `qct` | Qwen Cloud Token Plan | API key | [qwencloud.com](https://www.qwencloud.com/pricing/token-plan) | — | — |
| `recraft` | `recraft` | Recraft | API key, image | [recraft.ai](https://recraft.ai) | — | — |
| `reflection-ai` | `reflection-ai` | Reflection AI | API key | [reflection.ai](https://reflection.ai) | Beam is free during the beta, with daily usage limits. The beta can change or end. | — |
| `refuseless` | `refuseless` | Refuseless | API key, aggregator | [refuseless.com](https://refuseless.com/) | — | — |
| `regolo` | `regolo` | Regolo AI | API key | [regolo.ai](https://regolo.ai) | Get your Regolo API key from regolo.ai, then paste it here as a Bearer token. | — |
| `reka` | `reka` | Reka | API key | [docs.reka.ai](https://docs.reka.ai/chat/overview) | Use your Reka API key. OmniRoute supports the OpenAI-compatible base URL <https://api.reka.ai/v1> and sends both Authorization and X-Api-Key headers for compatibility. | — |
| `replicate` | `replicate` | Replicate | API key, video | [replicate.com](https://replicate.com) | Pay per use; trial runs may be offered on select models (unverified) | — |
| `requesty` | `requesty` | Requesty | API key | [requesty.ai](https://requesty.ai) | 200 requests a day for new organizations, shared across free models. Some free models train on prompts. | — |
| `rewind` | `rewind` | Rewind.ai | API key, aggregator | [rewind.ai](https://rewind.ai) | Free accounts receive 5,000 tokens daily at 00:00 UTC and a one-time 10,000-token signup bonus. Qwen3.5-9B is the documented free chat model. | — |
| `router9` | `router9` | Router9 | API key, aggregator | [router9.com](https://www.router9.com) | The Free plan includes 10,000 credits a month (about US$1) and five requests per four hours. An administrator must approve new accounts. Eligible chat models per route are unconfirmed (checked 2026-12-07). | — |
| `routerplex` | `routerplex` | RouterPlex | API key, aggregator | [routerplex.com](https://routerplex.com) | Verified accounts get $1 once and the credit does not expire. The operator’s legal entity is unpublished, and the terms prohibit reselling raw API access without permission. | — |
| `routeway` | `routeway` | Routeway | API key | [routeway.ai](https://routeway.ai) | Create a free API key at routeway.ai, then paste it here as a Bearer token. | — |
| `runanywhere` | `runanywhere` | RunAnywhere | API key | [runwally.com](https://runwally.com/) | $5 welcome credit on first sign-in. | — |
| `runcrate` | `runcrate` | Runcrate | API key | [runcrate.ai](https://www.runcrate.ai) | Open models are free with your GitHub account | — |
| `runwayml` | `runway` | Runway | API key, video | [docs.dev.runwayml.com](https://docs.dev.runwayml.com) | Use your Runway API key in Authorization: Bearer <key>. OmniRoute targets the current Runway API at <https://api.dev.runwayml.com/v1> and sends the required X-Runway-Version header automatically. | — |
| `sambanova` | `samba` | SambaNova | API key | [sambanova.ai](https://sambanova.ai) | $5 free credits on signup (30-day validity), no credit card required | — |
| `sap` | `sap` | SAP Generative AI Hub | API key, enterprise | [help.sap.com](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/generative-ai-hub-in-sap-ai-core) | Use your SAP AI Core bearer token. Base URL can be your AI_API_URL root or a deploymentUrl from Generative AI Hub. | — |
| `sarvam` | `sarvam` | Sarvam AI | API key | [docs.sarvam.ai](https://docs.sarvam.ai) | Verified users get ₹100 in one-time signup credits that never expire (<https://docs.sarvam.ai/api/getting-started/pricing>, checked 2026-12-07). | — |
| `scaledown` | `scaledown` | ScaleDown | API key | [scaledown.ai](https://scaledown.ai/) | Free starter tokens with no credit card. Summarization and extraction task models. | — |
| `scaleway` | `scw` | Scaleway AI | API key | [scaleway.com](https://www.scaleway.com/en/docs/ai-data/generative-apis/) | New Serverless customers receive 1 million tokens per organization. A payment method is required, and usage beyond the allowance is billed. | — |
| `scenepond` | `scenepond` | Scenepond | API key | [open.scenepond.ai](https://open.scenepond.ai) | Create an API key at <https://open.scenepond.ai/keys>, then paste it here as a Bearer token. OpenAI-compatible endpoint at <https://open.scenepond.ai/v1>. | — |
| `scx` | `scx` | SCX.ai | API key | [scx.ai](https://scx.ai) | Billed per token by model and volume. No free usage is published (checked 2026-12-07) | — |
| `sealion` | `sealion` | SEA-LION | API key | [sea-lion.ai](https://sea-lion.ai) | Sign in at sea-lion.ai with Google (no card, no region wall), create an API key, then paste it here. | — |
| `seekai` | `ska` | SeekAi | API key, aggregator | [seekai.cc](https://seekai.cc) | Create an API key at <https://seekai.cc>, then paste it here as a Bearer token. | — |
| `segmind` | `segmind` | Segmind | API key, image, video | [segmind.com](https://segmind.com) | Use your Segmind API key in the x-api-key header. OmniRoute targets `https://api.segmind.com/v1/<model>` and returns the generated image/video bytes directly. | — |
| `sensenova` | `sensenova` | SenseNova | API key | [platform.sensenova.cn](https://platform.sensenova.cn) | Get API key at platform.sensenova.cn | — |
| `septor` | `septor` | Septor Labs | API key, aggregator | [septorlabs.com](https://septorlabs.com) | Free models share 50 requests and 250,000 tokens a day. Septor sends free requests to independent upstreams that may retain prompts and process them in mainland China. | — |
| `shengsuanyun` | `shengsuanyun` | Shengsuanyun | API key, aggregator | [router.shengsuanyun.com](https://router.shengsuanyun.com) | The model list includes zero-priced routes. The quickstart asks users to confirm they have an available account balance. | — |
| `sidehop` | `sidehop` | Sidehop | API key, aggregator | [sidehop.com](https://sidehop.com) | — | — |
| `siliconflow` | `siliconflow` | SiliconFlow | API key | [cloud.siliconflow.com](https://cloud.siliconflow.com) | $1 one-time starting credit on the international site; the ¥0 models are on siliconflow.cn and need Chinese identity verification (<https://www.siliconflow.com/pricing>, checked 2026-12-07). | — |
| `siliconflow-cn` | `siliconflow-cn` | SiliconFlow (China) | API key | [cloud.siliconflow.cn](https://cloud.siliconflow.cn) | Free models require identity verification. New accounts receive a one-time ¥16 credit. The platform agreement (§2.2.3) prohibits resale. | — |
| `simplellm` | `simplellm` | SimpleLLM | API key | [simplellm.eu](https://simplellm.eu) | SimpleLLM's free model access ended on December 1, 2026. | — |
| `snowflake` | `snowflake` | Snowflake Cortex | API key, enterprise | [snowflake.com](https://www.snowflake.com) | — | — |
| `sparkdesk` | `sparkdesk` | SparkDesk | API key | [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn) | Get API key at console.xfyun.cn | — |
| `sparkray` | `sparkray` | SparkRay | API key | [sparkray.ai](https://sparkray.ai) | — | — |
| `speka` | `speka` | Speka AI | API key, aggregator | [speka.me](https://speka.me) | New accounts get a 3-day trial with $1 of usage; a card is required (<https://speka.me/>, checked 2026-12-07). | — |
| `stability-ai` | `stability` | Stability AI | API key, image | [stability.ai](https://stability.ai) | New accounts receive 25 free credits for initial testing and evaluation, once (Stability AI help center, checked 2026-12-07). | — |
| `standardcompute` | `standardcompute` | Standard Compute | API key, aggregator | [standardcompute.com](https://standardcompute.com) | Eligible new accounts get $0.25 in one-time trial compute after activation, with no card required. | — |
| `stepfun` | `stepfun` | StepFun | API key | [stepfun.com](https://stepfun.com) | Get API key at platform.stepfun.com | — |
| `subq` | `subq` | SubQ (Decisions API) | API key | [subq.ai](https://subq.ai) | — | — |
| `sumopod` | `sumopod` | SumoPod | API key | [ai.sumopod.com](https://ai.sumopod.com) | Use your SumoPod API key (sk-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: <https://ai.sumopod.com/v1>. | — |
| `synap` | `synap` | Synap402 | API key | [synap402.com](https://synap402.com) | Synap offers 100,000 tokens and 50 requests on your first day, then 30,000 tokens and 25 requests per day from day 2 on qwen3-coder-30b. Network and shared capacity limits also apply. | — |
| `synthetic` | `synthetic` | Synthetic | API key, aggregator | [synthetic.new](https://synthetic.new) | — | — |
| `tabitoken` | `tabitoken` | TabiToken | API key, aggregator | [tabitoken.com](https://tabitoken.com) | — | — |
| `teamorouter` | `teamorouter` | TeamoRouter | API key, aggregator | [teamorouter.com](https://teamorouter.com/) | The terms (§4) require prior written consent for resale. Models with "Free" in the name are still billed. | — |
| `telnyx` | `telnyx` | Telnyx | API key | [telnyx.com](https://telnyx.com) | — | — |
| `tencent` | `tencent` | Tencent Hunyuan | API key | [hunyuan.tencent.com](https://hunyuan.tencent.com) | Get API key at console.cloud.tencent.com | — |
| `tensormesh` | `tensormesh` | Tensormesh | API key | [tensormesh.ai](https://tensormesh.ai/) | No general free credit confirmed. | — |
| `the-grid` | `the-grid` | The Grid | API key, aggregator | [thegrid.ai](https://thegrid.ai) | The Grid charges per token. Its docs mention a signup bonus whose current value is unpublished. | — |
| `thebai` | `thebai` | TheB.AI | API key, aggregator | [theb.ai](https://theb.ai) | Bearer API key for the TheB.AI OpenAI-compatible gateway. | — |
| `therouter` | `therouter` | TheRouter | API key, aggregator | [therouter.ai](https://therouter.ai) | The free plan waives the routing fee on up to $1,000 a month of BYOK spend. Your model provider still bills inference (checked 2026-12-07) | — |
| `tinyfish` | `tf` | TinyFish Fetch | API key | [docs.tinyfish.ai](https://docs.tinyfish.ai/fetch-api) | X-API-Key from agent.tinyfish.ai/api-keys | — |
| `together` | `together` | Together AI | API key, video | [together.ai](https://www.together.ai) | Prepaid API access requires a $15 first credit purchase and $5 minimum top-ups thereafter. | — |
| `token-kiosk` | `tk` | Token Kiosk | API key | [agent-router.gaib.ai](https://agent-router.gaib.ai) | Use your Token Kiosk API key in Authorization: Bearer <key>. Fully OpenAI-compatible gateway. API base URL: <https://agent-router.gaib.ai/v1>. | — |
| `tokenfactory` | `tokenfactory` | TokenFactory | API key, aggregator | [tokenfactory.cn](https://tokenfactory.cn) | Prepaid usage is billed in CNY per model. No free allowance is published (checked 2026-12-13) | — |
| `tokenflux` | `tokenflux` | TokenFlux | API key, aggregator | [tokenflux.dev](https://tokenflux.dev) | TokenFlux sells prepaid credits and 30-day plans. No free allowance is published (checked 2026-12-13) | — |
| `tokenharbor` | `tokenharbor` | Token Harbor | API key, aggregator | [tokenharbor.ai](https://tokenharbor.ai) | Create a Token Harbor account and copy your Universal Key from <https://tokenharbor.ai/dashboard>. | — |
| `tokenmarket` | `tokenmarket` | Token Market | API key, aggregator | [tokensmarket.ai](https://www.tokensmarket.ai) | Create an API key in the Token Market console, then paste it here as a Bearer token. | — |
| `tokenplus` | `tokenplus` | TokenPlus | API key, aggregator | [tokenplus.cn](https://www.tokenplus.cn) | Prepaid usage is billed in CNY. One model is priced at ¥0 for a limited time with no published end date or cap, and first top-ups earn up to 30% bonus credit until 2026-12-31 (checked 2026-12-13) | — |
| `tokenreply` | `tokenreply` | TokenReply | API key, aggregator | [tokenreply.com](https://www.tokenreply.com) | Free-tagged models have model- and campaign-specific daily limits; no fixed global free quota is published. | — |
| `tokenrouter` | `trk` | TokenRouter | API key | [tokenrouter.com](https://tokenrouter.com) | Use your TokenRouter API key in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: <https://api.tokenrouter.com/v1>. | — |
| `topaz` | `topaz` | Topaz | API key, image | [topazlabs.com](https://topazlabs.com) | — | — |
| `trustedrouter` | `trustedrouter` | TrustedRouter | API key, aggregator | [trustedrouter.com](https://trustedrouter.com) | Create an API key at <https://trustedrouter.com/console/api-keys>, then paste it here as a Bearer token. | — |
| `ttoken` | `ttoken` | TTOken | API key | [ttoken.dev](https://ttoken.dev) | Create an API key for the Gateway product in your TTOken dashboard. | — |
| `typesafe` | `typesafe` | TypeSafe AI | API key | [docs.typesafe.ai](https://docs.typesafe.ai) | Bearer API key for api.typesafe.ai. OmniRoute uses it for System One evaluation (Jev) — not chat completions. Store the key here; the jev combo strategy reads it at request time. | — |
| `typhoon` | `typhoon` | Typhoon | API key | [docs.opentyphoon.ai](https://docs.opentyphoon.ai) | The free research API allows 5 requests per second and 200 per minute. Typhoon uses inputs to improve the model. | — |
| `uc-direct` | `ucd` | UC Direct (uncensored.com) | API key | [uncensored.com](https://uncensored.com) | Use your uncensored.com Developer API key (uai_sk_live_...). OmniRoute sends it as the X-api-key header to the OpenAI-compatible <https://api.uncensored.com/api/v1> endpoint. The key never expires. This is the metered/credits surface; the un-metered subscription chat is the separate 'uc' provider. | — |
| `udio` | `udio` | Udio | API key | [udio.com](https://udio.com) | Paste session cookie from udio.com (Supabase auth) | — |
| `uncensored-chat` | `uncensored-chat` | Uncensored Chat | API key | [uncensored.chat](https://uncensored.chat/) | API keys are available only on paid plans. Resale requires express written permission. | — |
| `uncloseai` | `unc` | UncloseAI | API key | [uncloseai.com](https://uncloseai.com) | Use an existing UncloseAI API key. The public beta and new key registration are closed. | emulated |
| `unifically` | `unifically` | Unifically | API key, aggregator | [unifically.com](https://unifically.com) | New accounts get $0.50 in starting balance, plus a $5 bonus on a first top-up of $25 or more. | — |
| `unisound` | `unisound` | Unisound | API key, aggregator | [maas.unisound.com](https://maas.unisound.com) | U Plan Free advertises 2,500 points a week for U2-Flash and U2-Med after a manual claim. Signup needs SMS and real-name verification, likely with a Chinese phone number (checked 2026-12-07). | — |
| `unorouter` | `unorouter` | UnoRouter | API key, aggregator | [unorouter.com](https://unorouter.com) | Models with the :free suffix cost nothing, at about 1 request/minute per model per user; no card required (<https://unorouter.com/en>, checked 2026-12-07). | — |
| `unstructured` | `unstructured` | Unstructured | API key | [unstructured.io](https://unstructured.io) | Create an API key in Unstructured Transform. | — |
| `upstage` | `upstage` | Upstage | API key | [upstage.ai](https://www.upstage.ai) | Eligible educational and public-interest institutions can receive free Solar Pro access for up to one year. | — |
| `v0-vercel` | `v0` | v0 (Vercel) | API key | [v0.app](https://v0.app) | ⚠️ **DEPRECATED.** Vercel removed the v0 model API: api.v0.dev/v1/chat/completions answers 404 (checked 2026-12-30). | — |
| `varosity` | `varosity` | Varosity | API key, video | [varosity.ai](https://varosity.ai) | Create an API key (vsk_...) in Varosity. | — |
| `vectoree` | `vectoree` | Vectoree | API key, aggregator | [vectoree.ai](https://vectoree.ai) | $5 in welcome credit after you sign in with the Vectoree CLI and link a project. The terms limit use to internal business or development purposes. | — |
| `venice` | `venice` | Venice.ai | API key | [venice.ai](https://venice.ai) | — | — |
| `vercel-ai-gateway` | `vag` | Vercel AI Gateway | API key, aggregator | [vercel.com](https://vercel.com/docs/ai-gateway) | — | — |
| `vertex` | `vertex` | Vertex AI | API key, enterprise | [cloud.google.com](https://cloud.google.com/vertex-ai) | Provide Service Account JSON, an OAuth access token, a Vertex Express API key, or a service-account-bound authorization key. Express mode supports Gemini only; partner models require project-scoped credentials. | — |
| `vertex-partner` | `vp` | Vertex AI Partners | API key, enterprise | [cloud.google.com](https://cloud.google.com/vertex-ai) | Provide Service Account JSON or OAuth credentials. A service-account-bound authorization key also supports discovery, but partner inference additionally requires its Google Cloud project ID. Standard Express keys support Gemini only. | — |
| `vidu` | `vidu` | Vidu | API key, video | [platform.vidu.com](https://platform.vidu.com) | Create an API key on the Vidu platform. Video URLs expire after 24 hours. | — |
| `vispark-in` | `vispark-in` | Vispark | API key | [vispark.in](https://vispark.in) | Billed per token. The API publishes its prices at GET /v1/models, and no free API usage is published (checked 2026-12-13) | — |
| `void-ai` | `void-ai` | Void AI | API key, aggregator | [voidai.app](https://voidai.app) | The public model catalog marks some models with a free plan requirement, but access is conditional and no numeric quota is confirmed. | — |
| `voight` | `vgt` | Voight | API key, aggregator | [voight.xyz](https://voight.xyz) | — | — |
| `volcengine` | `volcengine` | Volcengine | API key | [volcengine.com](https://www.volcengine.com) | New Volcengine Ark accounts receive a one-time inference token allowance per model. Continuing after it runs out requires identity verification. | — |
| `volcengine-agent-plan` | `veap` | Volcengine Ark Agent Plan | API key | [console.volcengine.com](https://console.volcengine.com/ark/region:cn-beijing/subscription/agent-plan) | Connect your Volcano Engine account or use an Ark Agent Plan subscription API key. | — |
| `volcengine-coding-plan` | `vecp` | Volcengine Ark Coding Plan | API key | [console.volcengine.com](https://console.volcengine.com/ark/region:cn-beijing/subscription/coding-plan) | Connect your Volcano Engine account or use an Ark Coding Plan subscription API key. | — |
| `voyage-ai` | `voyage` | Voyage AI | API key, embed/rerank | [voyageai.com](https://www.voyageai.com) | Bearer API key for Voyage AI embeddings and rerank APIs. | — |
| `wafer` | `wafer` | Wafer AI | API key | [wafer.ai](https://wafer.ai) | — | — |
| `wallaby` | `wallaby` | Wallaby | API key | [wallabytoken.com](https://wallabytoken.com) | $0.50 in signup credit once per account, with no card required and no expiration. The trial may be limited to some models. | — |
| `wandb` | `wandb` | CoreWeave Serverless Inference | API key | [docs.coreweave.com](https://docs.coreweave.com/products/inference/serverless) | — | — |
| `watsonx` | `watsonx` | IBM watsonx.ai Gateway | API key, enterprise | [ibm.com](https://www.ibm.com/products/watsonx-ai) | Use your watsonx bearer token. Base URL can be `https://<region>.ml.cloud.ibm.com/ml/gateway/v1/` or a self-managed /ml/gateway/v1 endpoint. | — |
| `wavespeed` | `wavespeed` | WaveSpeedAI | API key, image, video | [wavespeed.ai](https://wavespeed.ai) | Use your WaveSpeedAI API key from wavespeed.ai/accesskey. OmniRoute sends it as Authorization: Bearer <key>. | — |
| `writer` | `writer` | Writer | API key | [dev.writer.com](https://dev.writer.com) | — | — |
| `x5lab` | `x5lab` | X5Lab | API key | [x5lab.dev](https://x5lab.dev) | Use your X5Lab API key (x5-...) in Authorization: Bearer <key>. Fully OpenAI-compatible. API base URL: <https://api.x5lab.dev/v1>. | — |
| `xai` | `xai` | xAI (Grok) | API key | [x.ai](https://x.ai) | Use an official xAI API key, or sign in with xAI OAuth. Grok Build JWT sessions remain a separate provider. | — |
| `xiaomi-mimo` | `mimo` | Xiaomi MiMo | API key | [mimo.mi.com](https://mimo.mi.com) | — | — |
| `xiaomi-mimo-token-plan` | `mimotp` | Xiaomi MiMo Token Plan | API key | [mimo.mi.com](https://mimo.mi.com) | — | — |
| `xkiro` | `xkiro` | xKiro | API key, aggregator | [xkiro.com](https://xkiro.com) | Create a free account at xkiro.com and paste the key here (Bearer; x-api-key also accepted). | — |
| `y-api` | `y-api` | Y-API | API key, aggregator | [y-api.bestvirtualgoods.com](https://y-api.bestvirtualgoods.com) | 4 of its 20 catalog models (deepseek/deepseek-v4-flash, minimax/minimax-m2.7, tencent/hy3, xiaomi/mimo-v2.5) are priced at 0 credit in the publisher's 2026-10-04 snapshot; the rest bill against prepaid credit, and signup grants a small credit whose amount is Y-API's to set. Y-API can withdraw a free model at any time — re-check <https://y-api.bestvirtualgoods.com/pricing.json>. | — |
| `yi` | `yi` | Yi (01.AI) | API key | [01.ai](https://01.ai) | ⚠️ **DEPRECATED.** 01.AI stopped the public Yi API on 2026-09-03; api.lingyiwanwu.com/v1/models returns 410 Gone (checked 2026-12-07). | — |
| `yolo-auto` | `yolo-auto` | Yolo-Auto | API key, aggregator | [yolo-auto.com](https://yolo-auto.com) | Free-tier requests are temporarily disabled (<https://yolo-auto.com>, checked 2026-12-07); API inference needs a paid plan. | — |
| `zai` | `zai` | Z.AI | API key | [z.ai](https://z.ai/model-api) | GLM 4.7 Flash, GLM 4.5 Flash, and GLM 4.6V Flash are free on the standard API. Z.AI's terms allow model improvement using individual users' content and require explicit consent for API customers' content. | — |
| `zenmux` | `zm` | ZenMux | API key | [zenmux.ai](https://zenmux.ai) | Use your ZenMux API key in Authorization: Bearer <key>. ZenMux is fully OpenAI-compatible. Base URL: <https://zenmux.ai/api/v1>. | — |
| `zerogpu` | `zerogpu` | Herogpu (formerly ZeroGPU) | API key | [herogpu.com](https://herogpu.com) | Pay as you go from a prepaid balance. No free API usage is published (checked 2026-12-13) | — |
| `zerolimitai` | `zerolimitai` | ZeroLimitAI | API key, aggregator | [zerolimitai.com](https://www.zerolimitai.com) | Free trial API key: 25 calls/day for 7 days, no card required (<https://www.zerolimitai.com/free-trial>, checked 2026-12-07). | — |
| `zro` | `zro` | Zro by MoonMath | API key | [zro.moonmath.ai](https://zro.moonmath.ai) | Zro offers free daily usage on DeepSeek V4.1 Flash. Zro may retain request content and logs when you use this allowance. | — |
| `zylo-api` | `zylo` | Zylo API | API key, aggregator | [zyloai.net](https://zyloai.net) | Basic includes 200,000 tokens a day for free models. Basic and Mini share the limit. The terms restrict multi-account abuse. | — |

## Local Providers (23)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `comfyui` | `comfyui` | ComfyUI | Local | [github.com](https://github.com/comfyanonymous/ComfyUI) | No API key required. Configure the local ComfyUI base URL (default: <http://localhost:8188>). |
| `docker-model-runner` | `dmr` | Docker Model Runner | Local, self-hosted | [docs.docker.com](https://docs.docker.com/ai/model-runner/) | API key optional. Configure the local Docker Model Runner OpenAI-compatible base URL (default: <http://localhost:12434/engines/v1>). |
| `gpt4all` | `gpt4all` | GPT4All | Local, self-hosted | [docs.gpt4all.io](https://docs.gpt4all.io/) | Enable Local API Server in Settings > Application > Advanced. No API key required. |
| `infinity` | `infinity` | Infinity | Local | [github.com](https://github.com/michaelfeil/infinity) | API key optional. The CLI defaults to port 3000. Docker examples use port 8000. Publish host port 3000 to use the default. |
| `jan` | `jan` | Jan | Local, self-hosted | [jan.ai](https://jan.ai) | API key optional. Start the Local API Server in Jan. |
| `koboldcpp` | `koboldcpp` | KoboldCpp | Local, self-hosted | [github.com](https://github.com/LostRuins/koboldcpp) | API key optional. If the server uses --password, enter that password as the API key. |
| `laya` | `laya` | Laya | Local | [github.com](https://github.com/NandhaKishorM/laya) | Decisions only, on /v1/systemone. The key is needed only when the server sets LAYA_API_KEY. Default address: <http://localhost:8000>. |
| `lemonade` | `lemonade` | Lemonade Server | Local, self-hosted | [lemonade-server.ai](https://lemonade-server.ai) | API key optional. Configure the local Lemonade OpenAI-compatible base URL (default: <http://localhost:13305/api/v1>). |
| `llama-cpp` | `llamacpp` | llama.cpp | Local, self-hosted | [github.com](https://github.com/ggml-org/llama.cpp) | API key optional (use any value, e.g. sk-no-key-required). Configure the llama-server OpenAI-compatible base URL (default: <http://127.0.0.1:8080/v1>). Note: if Llamafile is also installed, both default to port 8080 — run only one at a time or override the port. |
| `llamafile` | `llamafile` | Llamafile | Local, self-hosted | [github.com](https://github.com/Mozilla-Ocho/llamafile) | API key optional. Configure the local Llamafile OpenAI-compatible base URL (default: <http://127.0.0.1:8080/v1>). |
| `lm-studio` | `lmstudio` | LM Studio | Local, self-hosted | [lmstudio.ai](https://lmstudio.ai) | API key optional. Configure the local LM Studio OpenAI-compatible base URL (default: <http://localhost:1234/v1>). |
| `mlx-gemma` | `mlx-gemma` | MLX Gemma 26B | Local, self-hosted | [github.com](https://github.com/ml-explore/mlx) | No API key required. Runs mlx-lm server locally on port 11435. Requires uv and mlx-lm installed. Model: mlx-community/gemma-4-26B-A4B-it-qat-q4_0-mlx-aligned (~15.9GB peak memory). |
| `mlx-qwen` | `mlx-qwen` | MLX Qwen 3.8 27B | Local, self-hosted | [github.com](https://github.com/ml-explore/mlx) | No API key required. Runs mlx-lm server locally on port 11436. Requires uv and mlx-lm installed. Model: maglun/Qwen3.8-27B-MLX-Mixed-3.80bpw (~13.1GB peak memory). |
| `ollama-local` | `ollama` | Ollama | Local, self-hosted | [ollama.com](https://ollama.com) | No API key required. Ollama runs locally — configure its OpenAI-compatible base URL (default: <http://localhost:11434/v1>) and make sure Ollama is running before connecting. |
| `oobabooga` | `ooba` | oobabooga | Local, self-hosted | [github.com](https://github.com/oobabooga/textgen) | API key optional. Configure the local oobabooga OpenAI-compatible base URL (default: <http://localhost:5000/v1>). |
| `opencode-server` | `ocs` | OpenCode CLI Server | Local, self-hosted | [opencode.ai](https://opencode.ai/docs/server/) | No API key required. Uses the opencode CLI's own headless server (`opencode serve`), which holds the opencode credential and talks to the opencode upstream. Set the server URL in the provider settings and start the server from Providers > Services > OpenCode (loopback URLs only, binary from OPENCODE_SERVER_BIN or the usual install locations) or run `opencode serve` yourself; requests never start it. |
| `rapid-mlx` | `rapidmlx` | Rapid-MLX | Local, self-hosted | [github.com](https://github.com/raullenchai/Rapid-MLX) | API key optional. Configure the local Rapid-MLX OpenAI-compatible base URL (default: <http://localhost:8000/v1>). |
| `sdwebui` | `sdwebui` | SD WebUI | Local | [github.com](https://github.com/AUTOMATIC1111/stable-diffusion-webui) | No API key required. Configure the local WebUI base URL (default: <http://localhost:7860>). |
| `sglang` | `sglang` | SGLang | Local, self-hosted | [docs.sglang.io](https://docs.sglang.io/) | API key optional. If the server uses --api-key, enter that key. |
| `tabbyapi` | `tabbyapi` | TabbyAPI | Local, self-hosted | [github.com](https://github.com/theroyallab/tabbyAPI) | API key required by default. Use the API key from api_tokens.yml, generated on first run. |
| `triton` | `triton` | NVIDIA Triton | Local, self-hosted | [developer.nvidia.com](https://developer.nvidia.com/triton-inference-server) | API key optional. Configure the Triton OpenAI-compatible base URL (default: <http://localhost:8000/v1>). |
| `vllm` | `vllm` | vLLM | Local, self-hosted | [github.com](https://github.com/vllm-project/vllm) | API key optional. Configure the local vLLM OpenAI-compatible base URL (default: <http://localhost:8000/v1>). |
| `xinference` | `xinference` | XInference | Local, self-hosted | [inference.readthedocs.io](https://inference.readthedocs.io) | API key optional. Configure the local XInference OpenAI-compatible base URL (default: <http://localhost:9997/v1>). |

## Search Providers (35)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `anysearch-search` | `anysearch` | AnySearch | Search | [anysearch.com](https://anysearch.com) | Optional API key from anysearch.com (as_sk_...) |
| `apiserpent-search` | `apiserpent-search` | API Serpent | Search | [apiserpent.com](https://apiserpent.com) | API key (sk_live_...) from the API Serpent dashboard |
| `brave-search` | `brave-search` | Brave Search | Search | [brave.com](https://brave.com/search/api) | Subscription token from Brave Search API dashboard |
| `codex-search` | `codex_search` | Codex Web Search (ChatGPT) | Search | [chatgpt.com](https://chatgpt.com) | Uses your connected OpenAI Codex (ChatGPT) accounts — no separate key. Each search spends Codex subscription quota (~10k input tokens) and takes ~10–40 s. |
| `context7` | `context7` | Context7 (library docs) | Search | [context7.com](https://context7.com) | API key optional (ctx7sk-...) — anonymous tier works without a key; a key raises the rate limit |
| `contextdev-search` | `contextdev` | Context.dev | Search | [context.dev](https://www.context.dev) | Optional API key from <https://www.context.dev/dashboard/api-keys>. Key validation runs a search and can use credits. |
| `dataforseo-search` | `dataforseo-search` | DataForSEO | Search | [dataforseo.com](https://dataforseo.com) | API login and password from the DataForSEO dashboard, joined as login:password. The minimum top-up is $50. |
| `deepseek-search` | `deepseek-search` | DeepSeek Search | Search | [api-docs.deepseek.com](https://api-docs.deepseek.com/guides/search/) | Same API key as DeepSeek; Search and Fetch are billed per successful request |
| `desearch-search` | `desearch` | Desearch | Search | [desearch.ai](https://desearch.ai) | API key from desearch.ai |
| `epochal-search` | `epochal-search` | Epochal | Search | [epochal.com](https://epochal.com) | API key from <https://console.epochal.com/keys> (sent as x-api-key) |
| `exa-search` | `exa-search` | Exa Search | Search | [exa.ai](https://exa.ai) | API key from dashboard.exa.ai |
| `fastcrw` | `fastcrw` | fastCRW | Search | [fastcrw.com](https://fastcrw.com) | API key from the fastCRW dashboard |
| `firecrawl` | `fc` | Firecrawl | Search | [firecrawl.dev](https://firecrawl.dev) | API key from firecrawl.dev/app/api-keys (or set your self-hosted Firecrawl base URL) |
| `google-pse-search` | `google-pse` | Google Programmable Search | Search | [developers.google.com](https://developers.google.com/custom-search/v1/overview) | Requires a Google API key and your Programmable Search Engine ID (cx) |
| `keenable-search` | `keenable` | Keenable Search | Search | [keenable.ai](https://keenable.ai) | API key optional (keen_...) - keyless works at 10 req/s and 1000 req/hour per IP; a key from keenable.ai lifts the limits |
| `kimi-search` | `kimi-search` | Kimi Search | Search | [platform.kimi.ai](https://platform.kimi.ai/docs/api/tools-search) | Moonshot AI API key (MOONSHOT_API_KEY) from platform.kimi.ai |
| `linkup-search` | `linkup` | Linkup Search | Search | [docs.linkup.so](https://docs.linkup.so) | Bearer API key from the Linkup dashboard |
| `mojeek-search` | `mojeek-search` | Mojeek | Search | [mojeek.com](https://www.mojeek.com) | API key from Mojeek. |
| `nimble-search` | `nimble` | Nimble Search | Search | [docs.nimbleway.com](https://docs.nimbleway.com/nimble-sdk/web-tools/search) | Bearer API key from the Nimble dashboard |
| `ollama-search` | `ollama-search` | Ollama Search | Search | [ollama.com](https://ollama.com/settings/keys) | Same API key as Ollama Cloud (from ollama.com/settings/keys) |
| `olostep-search` | `olostep` | Olostep | Search | [olostep.com](https://www.olostep.com) | API key from <https://www.olostep.com/dashboard/api-keys> |
| `outcrawl` | `outcrawl` | Outcrawl | Search | [outcrawl.ai](https://outcrawl.ai) | API key (ock_...) from the Outcrawl console |
| `parallel-search` | `parallel` | Parallel Search | Search | [parallel.ai](https://parallel.ai) | API key from platform.parallel.ai (sent as x-api-key) |
| `perplexity-search` | `pplx-search` | Perplexity Search | Search | [docs.perplexity.ai](https://docs.perplexity.ai/guides/search-quickstart) | Same API key as Perplexity (pplx-...) |
| `searchapi-search` | `searchapi` | SearchAPI | Search | [searchapi.io](https://www.searchapi.io/docs/google) | API key from SearchAPI (query param or Bearer auth) |
| `searxng-search` | `searxng` | SearXNG Search | Search | [docs.searxng.org](https://docs.searxng.org) | API key is optional. Set your SearXNG base URL. Some instances may require a bearer token for access. |
| `serpbase-search` | `serpbase-search` | SerpBase | Search | [serpbase.dev](https://serpbase.dev) | API key from the SerpBase dashboard |
| `serper-search` | `serper-search` | Serper Search | Search | [serper.dev](https://serper.dev) | API key from serper.dev dashboard |
| `serpsearch-search` | `serpsearch-search` | SerpSearch | Search | [serpsearch.com](https://serpsearch.com) | API key (gt_live_...) from the SerpSearch dashboard |
| `tavily-search` | `tavily-search` | Tavily Search | Search | [tavily.com](https://tavily.com) | API key from app.tavily.com (format: tvly-...) |
| `upapi-search` | `upapi` | upAPI | Search | [upapi.io](https://upapi.io) | API key from app.upapi.io (sent as X-Api-Key) |
| `wikipedia-search` | `wikipedia-search` | Wikipedia | Search | [wikipedia.org](https://www.wikipedia.org) | No API key. Name it as the provider in /v1/search; the MCP tool needs a saved connection, which can stay without a key. |
| `x-search` | `x_search` | X Search (Grok) | Search | [docs.x.ai](https://docs.x.ai/developers/tools/x-search) | SuperGrok OAuth (xai-oauth) or xAI API key. This is Grok X Search, not the X Developer MCP. |
| `xquik-search` | `xquik` | Xquik X Search | Search | [docs.xquik.com](https://docs.xquik.com) | Xquik API key (xq_...). Search is metered per returned post; the catalog estimate uses 5 results. |
| `youcom-search` | `youcom-search` | You.com Search | Search | [you.com](https://you.com/business/api/) | X-API-Key from the You.com platform dashboard |

## Audio-only Providers (24)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `assemblyai` | `aai` | AssemblyAI | Audio | [assemblyai.com](https://assemblyai.com) | $50 signup credit for audio, no card required. |
| `aws-polly` | `polly` | AWS Polly | Audio | [aws.amazon.com](https://aws.amazon.com/polly/) | Use AWS Secret Access Key as API key; set providerSpecificData.accessKeyId and optional region. |
| `azure-speech` | `azspeech` | Azure AI Speech | Audio | [azure.microsoft.com](https://azure.microsoft.com/products/ai-services/ai-speech) | Use an Azure Speech resource key and configure its region (for example westeurope). You can optionally set the resource endpoint as a custom Base URL. |
| `camb-ai` | `camb-ai` | CAMB.AI | Audio | [camb.ai](https://www.camb.ai) | 20,000 credits once, with up to 500 characters per generation. The terms allow only your own use, and your content may train the model. |
| `cartesia` | `cartesia` | Cartesia | Audio | [cartesia.ai](https://cartesia.ai) | The free tier shares 20,000 credits per month across TTS and STT for personal, non-commercial use. |
| `deepgram` | `dg` | Deepgram | Audio | [deepgram.com](https://deepgram.com) | $200 signup credit, no card required. |
| `elevenlabs` | `el` | ElevenLabs | Audio | [elevenlabs.io](https://elevenlabs.io) | The Free plan includes 10,000 credits per month for non-commercial use. |
| `fishaudio` | `fishaudio` | Fish Audio | Audio | [fish.audio](https://fish.audio) | — |
| `gladia` | `gladia` | Gladia | Audio | [gladia.io](https://gladia.io) | €50 signup credit valid for one year, no card required. |
| `google-cloud-speech` | `google-cloud-speech` | Google Cloud Speech-to-Text | Audio | [cloud.google.com](https://cloud.google.com/speech-to-text) | The whole JSON key file of a Google Cloud service account. Billing must be enabled in the project. |
| `google-cloud-tts` | `google-cloud-tts` | Google Cloud Text-to-Speech | Audio | [cloud.google.com](https://cloud.google.com/text-to-speech) | The whole JSON key file of a Google Cloud service account. Billing must be enabled in the project. |
| `inworld` | `inworld` | Inworld | Audio | [inworld.ai](https://inworld.ai) | — |
| `lemonfox` | `lemonfox` | Lemonfox.ai | Audio | [lemonfox.ai](https://www.lemonfox.ai) | Only the first month is free, then the plan costs $5 a month. |
| `rev-ai` | `revai` | Rev AI | Audio | [rev.ai](https://www.rev.ai) | Free signup credits cover 5 hours of Reverb ASR, no card required. |
| `rime` | `rime` | Rime | Audio | [rime.ai](https://rime.ai) | $50 per month, no card required. On the free plan your data can be used to train models, so do not send other people's personal data. |
| `smallest-ai` | `smallest-ai` | Smallest AI | Audio | [smallest.ai](https://smallest.ai) | $1 in credits once. The terms restrict commercial use, use for the benefit of third parties, and access through tools that are not from Smallest AI. |
| `soniox` | `sx` | Soniox | Audio | [soniox.com](https://soniox.com) | Free API credits ended for new signups on 2025-10-27. |
| `speechflow` | `speechflow` | SpeechFlow | Audio | [speechflow.io](https://speechflow.io) | keyId and keySecret from SpeechFlow, joined as keyId:keySecret. |
| `speechify` | `speechify` | Speechify | Audio | [speechify.ai](https://speechify.ai) | 500,000 characters per month, or 333,000 on simba-3.5, no card required. The terms require telling listeners that the audio is AI-generated. |
| `speechmatics` | `sm` | Speechmatics | Audio | [speechmatics.com](https://www.speechmatics.com) | $100 signup credit, no card required. Batch (async) mode only. |
| `tts-ai` | `tts-ai` | TTS.ai | Audio | [tts.ai](https://tts.ai) | API key (sk-tts-...) from your TTS.ai account. Kokoro has a default voice, and the other models need one in the request. |
| `typecast` | `typecast` | Typecast | Audio | [typecast.ai](https://typecast.ai) | 15,000 credits per month, no card required. Free audio is for non-commercial use and needs attribution. |
| `unreal-speech` | `unreal-speech` | Unreal Speech | Audio | [unrealspeech.com](https://unrealspeech.com) | 250,000 characters per month, and published audio must link to unrealspeech.com. The terms do not allow use in unauthorized third-party applications. |
| `voicegain` | `voicegain` | Voicegain | Audio | [voicegain.ai](https://www.voicegain.ai) | JWT created in the Voicegain console (console.voicegain.ai). Creating a new one cancels the previous one. |

## Upstream Proxy Providers (2)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `9router` | `nr` | 9router | Upstream proxy | [npmjs.com](https://www.npmjs.com/package/9router) | — |
| `cliproxyapi` | `cpa` | CLIProxyAPI | Upstream proxy | [github.com](https://github.com/router-for-me/CLIProxyAPI) | — |

## Cloud Agent Providers (3)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `codex-cloud` | `codex-cloud` | Codex Cloud | Cloud agent | [openai.com](https://openai.com/codex) | OpenAI API key with Codex Cloud task access. |
| `devin` | `devin` | Devin | Cloud agent | [devin.ai](https://devin.ai) | Devin API key for cloud agent sessions. |
| `jules` | `jules` | Google Jules | Cloud agent | [jules.google](https://jules.google) | Jules API key for creating and managing cloud coding tasks. |

## System Providers (1)

| ID | Alias | Name | Tags | Website | Notes |
|----|-------|------|------|---------|-------|
| `auto` | `auto` | Auto (Zero-Config) | System | — | — |

## Sources of truth

- Catalog: [`src/shared/constants/providers.ts`](../../src/shared/constants/providers.ts)
- Registry (per-model details): [`open-sse/config/providerRegistry.ts`](../../open-sse/config/providerRegistry.ts)
- Executors: [`open-sse/executors/`](../../open-sse/executors/) (225 implementations)
- Translators: [`open-sse/translator/`](../../open-sse/translator/)

## See Also

- [FREE_TIERS.md](./FREE_TIERS.md) — curated free-tier guide
- [USER_GUIDE.md](../guides/USER_GUIDE.md) — provider setup walkthrough
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — overall architecture
