---
title: "Claude Code CLI — Configuration with OmniRoute"
version: 3.8.40
lastUpdated: 2026-11-18
---

# Claude Code CLI — Configuration with OmniRoute

Point the **Claude Code** CLI (`claude`) at OmniRoute — local or a remote VPS —
with per-model profiles, mirroring the Codex setup.
See [Fork a chat or start a separate Git worktree](./CLAUDE-WORKTREES.md) for local previews, selected changes and recovery.

---

## Quick start

```bash
# Launch Claude Code against a local OmniRoute (auto-detects the active context)
omniroute launch

# Against a remote OmniRoute (after `omniroute connect <host>`, this is automatic)
omniroute launch --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Generate per-model profiles, then launch one
omniroute setup-claude            # writes ~/.claude/profiles/<name>/settings.json
omniroute launch --profile glm52  # Claude Code using glm/glm-5.2 via OmniRoute
```

---

## How Claude Code connects to a gateway

Claude Code talks the **Anthropic Messages API** and is pointed at a custom
endpoint with environment variables (it has no `--base-url` flag):

| Variable                                     | Purpose                                                                                |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| `ANTHROPIC_BASE_URL`                         | Gateway root URL (Claude Code appends `/v1/messages`). **No `/v1` suffix.**            |
| `ANTHROPIC_AUTH_TOKEN`                       | Sent as `Authorization: Bearer …` — use your OmniRoute access token / API key          |
| `ANTHROPIC_API_KEY`                          | Alternative: sent as `x-api-key`. If both set, `ANTHROPIC_AUTH_TOKEN` wins             |
| `ANTHROPIC_MODEL`                            | Force a specific model (overrides the `/model` picker default)                         |
| `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY` | `1` → the native `/model` picker lists `claude*`/`anthropic*` models from `/v1/models` |
| `CLAUDE_CODE_MAX_OUTPUT_TOKENS`              | Cap output tokens per response (e.g. `65536`)                                          |
| `CLAUDE_CODE_AUTO_COMPACT_WINDOW`            | Token threshold for auto-compaction                                                    |
| `CLAUDE_CODE_MAX_CONTEXT_TOKENS`             | Real context window, in tokens, of a model that Claude Code does not recognize         |

> Env vars are read **once at startup** — restart Claude Code after changing them.

For a credential that rotates instead of a fixed string, set `apiKeyHelper` in
`~/.claude/settings.json` to a command that prints the current credential to
stdout. Claude Code caches its output for five minutes by default
(`CLAUDE_CODE_API_KEY_HELPER_TTL_MS` overrides that) and sends the value in both
`Authorization: Bearer` and `x-api-key`. The script must print the credential
and nothing else — a banner alongside it fails the helper on v2.1.227+.

This is how Entra ID SSO works: `scripts/cli/omniroute-sso.mjs token` prints a
short-lived Entra access token that OmniRoute verifies instead of an API key.
See [`docs/security/ENTRA_SSO.md`](../security/ENTRA_SSO.md).

`omniroute launch` sets all of these for you: it resolves the base URL + token
from the active context (so `omniroute connect <vps>` then `omniroute launch`
just works), health-checks the server, and execs `claude`.

---

## Usage attribution: sessions and projects

OmniRoute groups each API key's requests into **agent sessions** and records which **project**
each session worked on (`agent_sessions` table), so usage and cost can be reported per team member,
per project and per session.

What is recorded without any client setup:

| Field   | Source                                                                                                                                                         |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Session | `x-claude-code-session-id` header (same value as `metadata.user_id.session_id`), stable per session                                                            |
| Project | The `Primary working directory:` line Claude Code sends in its environment message; worktree folders under `.claude/worktrees/` resolve to the repository name |
| Branch  | `Current branch:` from the git status Claude Code sends with the first message                                                                                 |
| Client  | `user-agent` (`claude-cli/<version>`)                                                                                                                          |

Codex (`<environment_context><cwd>`) and OpenCode (`x-opencode-session`) are recognized the same
way. Keys with **no-log** enabled keep only the session id and header-supplied project fields;
nothing read from the prompt (path, branch) is stored.

### Naming the project explicitly (recommended)

The working directory differs between machines, so the same repository can show up under different
paths. Send the project explicitly instead: Claude Code adds any headers listed in
`ANTHROPIC_CUSTOM_HEADERS` to every model request, and OmniRoute reads two of them:

| Header                     | Value                                                            |
| -------------------------- | ---------------------------------------------------------------- |
| `x-omniroute-project`      | Project name, e.g. `omniroute`                                   |
| `x-omniroute-project-repo` | Normalized remote, e.g. `github.com/cheaper-inference/OmniRoute` |

Both are only read for attribution; they are never forwarded to the upstream provider.

`ANTHROPIC_CUSTOM_HEADERS` is read once at startup, and settings files store literal values, so
compute it when Claude Code launches. Add this to `~/.zshrc` or `~/.bashrc` and keep starting
`claude` from the project folder:

```bash
claude() {
  local common name repo
  if common=$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null); then
    case $common in
      */.git) name=$(basename "$(dirname "$common")") ;;  # repository name, also in worktrees
      *) name=$(basename "$common" .git) ;;                # bare repository (/srv/foo.git)
    esac
    repo=$(git remote get-url origin 2>/dev/null \
      | sed -E 's#^[a-zA-Z][a-zA-Z0-9+.-]*://([^@/]*@)?##; s#^[^@/]+@([^:]+):#\1/#; s|[?#].*$||; s#\.git$##')
  else
    name=$(basename "$PWD")                                # not a git repository: folder name
  fi
  ANTHROPIC_CUSTOM_HEADERS="${ANTHROPIC_CUSTOM_HEADERS:+${ANTHROPIC_CUSTOM_HEADERS}
}x-omniroute-project: ${name}${repo:+
x-omniroute-project-repo: ${repo}}" command claude "$@"
}
```

The `sed` expression strips any credentials, query string and fragment embedded in the remote URL,
and headers already in `ANTHROPIC_CUSTOM_HEADERS` are kept. IDE extensions launch
Claude Code without your shell, so their sessions fall back to the working directory.

### Team reports

**Analytics → Team Reports** (`/dashboard/analytics/team-reports`) rolls these sessions up for
whoever manages the team's API keys: cost, tokens, requests and errors per member (API key),
project, client, provider, model, account and day, plus the session list with its latest
requests. Filters cover a from/to date-time window, member, project, client, provider and
account, and every table can be sorted and exported as CSV.

Team Reports requires sign-in, like Teams.

The numbers come from the individual requests, so a session that fell back from one provider to
another is split across both, and the window counts only the requests inside it. Cost is priced
from the token counts with the current pricing table. The same data is available to management
callers at `GET /api/reports/summary`, `GET /api/reports/sessions`,
`GET /api/reports/sessions/{id}` and `GET /api/reports/export?type=…`.

---

## Discovery aliases — surface non-Claude models in the `/model` picker

Claude Code's gateway model discovery only lists ids that begin with `claude`
or `anthropic`, so with `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1` the native
`/model` picker normally shows **only** OmniRoute's Claude/Anthropic models — a
`kimi/kimi-k2.6` or `glm/glm-5.2` never appears, even though it routes fine.

OmniRoute can mirror any enabled model (and combo) under a `claude/…` id so it
passes that filter and shows up in the picker:

```
kimi/kimi-k2.6            →  claude/kimi/kimi-k2.6      "Kimi K2.6 (OmniRoute)"
glm/glm-5.2              →  claude/glm/glm-5.2         "GLM 5.2 (OmniRoute)"
<combo "custo-otimizado"> →  claude/combo/custo-otimizado
```

When you pick one of these in Claude Code, OmniRoute strips the `claude/` wrapper
back to the real id before routing — a genuine `claude/<real-claude-model>` id
(the actual Claude OAuth provider) is always left untouched.

By default only base ids are mirrored. With the opt-in
`CATALOG_MIRROR_REFINEMENTS_ENABLED` feature flag on, reasoning-effort variants that
the catalog already lists (e.g. `codex/gpt-6-sol-high`) are mirrored like any other
id, so Claude Code can pick an explicit effort level, and built-in `auto/*` ids the
request path cannot materialize are not mirrored. Whether effort variants are
listed at all is still governed by `OMNIROUTE_DISABLE_THINKING_LEVEL_VARIANTS` — the
mirror never adds a variant the base catalog doesn't have.

**This is off by default** and controlled by a three-level gate (most specific
wins), so a plain OmniRoute never doubles its catalog for clients that don't use
Claude Code:

| Level    | Where                                                                  |
| -------- | ---------------------------------------------------------------------- |
| Model    | Provider detail page → per-model "Expose in Claude Code" toggle        |
| Provider | Provider detail page → provider-level toggle (covers all its models)   |
| Global   | Settings → Feature Flags → `EXPOSE_CC_DISCOVERY_ALIASES` (default off) |

The `EXPOSE_CC_DISCOVERY_ALIASES` environment variable forces the global level on
and takes precedence over the dashboard override (the Feature Flags screen shows
an "active via environment variable" note when it does). Per-provider and
per-model toggles refine from there — e.g. global off + Kimi provider on exposes
only Kimi's models.

> ⚠️ **Window mismatch on non-Claude models.** Since v2.1.323, Claude Code assumes a
> 1M context window for any id it doesn't recognize. Older versions assumed 200K. If
> the model's real window is smaller, the conversation can outgrow it before
> auto-compaction starts. Set `CLAUDE_CODE_MAX_CONTEXT_TOKENS` to the real window
> (e.g. `128000`) in the `env` block of `settings.json`: `omniroute launch` drops a
> value exported in the shell. When OmniRoute knows the window, `/v1/models` lists it as
> `context_length`. For ids that start with `claude-`, this needs v2.1.324 or later.
> For ids that contain `[1m]`, this variable alone is not enough: see
> [which ids it applies to](https://code.claude.com/docs/en/model-config#which-ids-claude_code_max_context_tokens-applies-to).
> The profiles that `omniroute setup-claude` writes take the window from the catalog or,
> if it lists none, from a built-in list of a few models. They set this variable when that
> window is under 200K. In any other case they compact at 190,000 tokens and leave it unset,
> so set it yourself if the model's window is smaller than that. Generating the profiles
> again, with the command or through auto-sync, rewrites the file and drops a value you added.

---

## Onboarding block on the dashboard

The Claude tool card (**Dashboard → CLI Code**) renders the exact `settings.json` fragment
for this instance, next to the discovery-alias info button, with a copy button:

```jsonc
{
  "env": {
    "ANTHROPIC_BASE_URL": "http://<your OmniRoute>:20128",
    "ANTHROPIC_AUTH_TOKEN": "<your OmniRoute API key>",
    "CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY": "1",
  },
}
```

The base URL is the one resolved by the card (including a custom override you typed), already
normalized — no `/v1` suffix, no trailing slash. **The key is never rendered**: the block ships a
placeholder, so a screenshot or a pasted snippet cannot leak one. Paste your key over it.

If the model's real context window is smaller than 1M, add `CLAUDE_CODE_MAX_CONTEXT_TOKENS` with
that window under the same `env` block. Claude Code assumes 1M for every id it does not recognize
(see the warning in the previous section). To choose when auto-compaction starts, set
`CLAUDE_CODE_AUTO_COMPACT_WINDOW`. To have the block write that one for you, fill in
**Auto-compact window (tokens, optional)** with a whole number above 0; the copied snippet then
includes the variable. The field starts empty and only takes digits; 0 is flagged and left out of
the snippet.

Source: `src/shared/services/claudeCliConfig.ts::buildClaudeDiscoverySettingsSnippet` (pure
builder, unit-tested) rendered by `ClaudeGatewayOnboardingBlock`.

### Pin one account (optional)

To send every Claude Code request through one specific provider account, add the
`x-omniroute-connection` header through `ANTHROPIC_CUSTOM_HEADERS` in the same `env` block:

```jsonc
"ANTHROPIC_CUSTOM_HEADERS": "x-omniroute-connection: <connection id>"
```

Copy the id from the `xxxxxxxx…` chip on the connection row of the provider page. The pin only
applies to single-model ids (`provider/model`), not to combos. See
[Account pinning per request](../reference/API_REFERENCE.md#account-pinning-per-request) for the
exact fallback behavior.

---

## Profiles (`CLAUDE_CONFIG_DIR`)

Claude Code has **no native profile files** (unlike Codex's `~/.codex/<name>.config.toml`).
The idiomatic mechanism is `CLAUDE_CONFIG_DIR` — a separate config directory per
profile, each with its own `settings.json`, credentials, history and cache.

`omniroute setup-claude` fetches the live `/v1/models` catalog and writes one
profile per model at `~/.claude/profiles/<name>/settings.json`, reusing the
**same names as `setup-codex`** (`glm52`, `kimi-k27`, `deepseek-pro`, …):

```jsonc
// ~/.claude/profiles/glm52/settings.json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "model": "glm/glm-5.2",
  "effortLevel": "xhigh",
  "env": {
    "ANTHROPIC_BASE_URL": "http://192.168.0.15:20128",
    "ANTHROPIC_MODEL": "glm/glm-5.2",
    "CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY": "1",
    "CLAUDE_CODE_AUTO_COMPACT_WINDOW": "190000",
  },
}
```

> **The auth token is never written to the profile.** Launch with
> `omniroute launch --profile <name>` (it injects `ANTHROPIC_AUTH_TOKEN` from the
> active context), or export `ANTHROPIC_AUTH_TOKEN` yourself and run
> `CLAUDE_CONFIG_DIR=~/.claude/profiles/<name> claude`.

**Auto-sync after model discovery (opt-in).** OmniRoute can regenerate these same
`~/.claude/profiles/<name>/settings.json` files automatically whenever a provider model
sync changes the live catalog — so new/renamed models get profiles without re-running the
command. It is **off by default**: toggle it from the **CLI Code dashboard** ("CLI profile
auto-sync" → Claude Code), or set `OMNIROUTE_AUTO_SYNC_CLAUDE_PROFILES=true` (it also honors
`CLI_ALLOW_CONFIG_WRITES`, on by default). When enabled it only writes profile files; it never
changes your active/default Claude config, auth, or the `~/.claude/settings.json`.

### Generating + using profiles

```bash
# The active context, or this machine when there is none
omniroute setup-claude

# Remote VPS (bakes the VPS URL into every profile)
omniroute setup-claude --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Only some providers
omniroute setup-claude --only glm,kimi

# Also write profiles for local-CLI providers (zcode, auggie, devin-cli-agentic,
# codex-app-server) not detected on this host (skipped by default for a local target)
omniroute setup-claude --include-local

# Preview without writing
omniroute setup-claude --dry-run

# Launch a profile
omniroute launch --profile kimi-k27
```

---

## Model tiers (optional)

Claude Code routes to capability tiers. Map each to an OmniRoute model via env /
settings if you want different providers per tier:

```bash
export ANTHROPIC_DEFAULT_OPUS_MODEL="glm/glm-5.2"
export ANTHROPIC_DEFAULT_SONNET_MODEL="kmc/kimi-k2.6"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="glm/glm-4.7-flash"
```

Otherwise a single `ANTHROPIC_MODEL` (what profiles set) is used for everything.

---

## Remote mode

Once you've run `omniroute connect <host>` (see
[Remote Mode](./REMOTE-MODE.md)), `omniroute launch` and `omniroute setup-claude`
automatically target that remote server and use its scoped access token — no
extra flags needed. Override per-invocation with `--remote` / `--api-key`.

---

## Troubleshooting

### Deferred tool definitions rejected by Anthropic

A mid-conversation `tool_addition` that carries a full tool definition requires
Anthropic's `inline-tools-2026-09-15` beta. When OmniRoute sends that block to the
official Anthropic Messages endpoint, it keeps the required beta on the final request even when
an operator configures other beta tokens. This also applies to compatible connections that
point directly at Anthropic's official endpoint.
A reference to a tool already declared in the request can instead keep the
client-negotiated `mid-conversation-tool-changes-2026-07-01` beta, which OmniRoute
forwards only to the official Anthropic Messages endpoint.

For third-party Anthropic-compatible endpoints, OmniRoute forwards supported
client-negotiated betas except `mid-conversation-tool-changes-2026-07-01`, and does not
infer inline-tools support from the request.
See [Anthropic's mid-conversation tool changes guide](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)
for availability and supported formats.

**Claude Code ignores the gateway** — confirm `ANTHROPIC_BASE_URL` has **no
`/v1`** and restart `claude` (env is read once at startup). `omniroute launch`
handles this for you.

**`/model` picker is empty / missing gateway models** — needs Claude Code
v2.1.219+ and `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1`. Only `claude*` /
`anthropic*` model IDs appear in the picker; force any other model with
`ANTHROPIC_MODEL=<id>` (this is what profiles do).

**`⚠ Model "…" isn't recognized · context assumed to be 1m tokens`** — a notice from
Claude Code, not an error from OmniRoute. It appears for combos and other ids that Claude
Code does not know, and the request is still sent with that id. If the model's real window
is smaller than 1M, set `CLAUDE_CODE_MAX_CONTEXT_TOKENS` to it in the `env` block of
`settings.json`, and the notice goes away. Ids that start with `claude-` or contain `[1m]`
have extra conditions: see the **Window mismatch** warning above.

**`400 Ambiguous model 'claude-…'`** — Claude Code always sends **unprefixed**
model IDs (e.g. `claude-opus-4-8`), so when both the Claude Code (`cc/…`) and
Claude (`claude/…`) providers are connected the bare id matches two routes and
OmniRoute refuses to guess. Fix it either way: pin a prefixed id with
`ANTHROPIC_MODEL=cc/claude-opus-4-8`, or turn on **Claude Code default** — the
toggle on the Claude Code provider page, or
`OMNIROUTE_PREFER_CLAUDE_CODE_FOR_UNPREFIXED_CLAUDE_MODELS=true` (default off;
see [Environment](../reference/ENVIRONMENT.md)) — which routes bare `claude-*`
IDs to Claude Code instead. Explicit provider prefixes always win. With neither
connected, a hyphenated id such as `claude-sonnet-4-6` also matches the dotted
form other providers list (`claude-sonnet-4.6`): one active provider serving it
gets the request. When several do, Anthropic gets it if it is one of them, and
otherwise the provider you connected first gets it, with the others as failover
targets ([how a bare model id picks its provider](../OMNIROUTE_PROVIDER_FAILOVER.md#how-a-bare-model-id-picks-its-provider)).
Connections created in the same millisecond keep the catalog order.

**"auto mode … this session isn't eligible" (classifier requests billed)** — in
auto mode Claude Code asks the server to review actions inside its own model
requests ([Anthropic docs](https://code.claude.com/docs/en/auto-mode-classifier-billing)).
That needs the `anthropic-beta` value `dangerous-tool-use-2026-09-03` and the
`safeguards` body field to reach Anthropic as a pair, and `safeguard_results`
plus the upstream tool-use IDs to come back unchanged. OmniRoute does this when
the request is routed to the native `claude` provider or to an
`anthropic-compatible-*` node, streamed or not (regression guard:
`tests/integration/claude-auto-mode-classifier-e2e.test.ts`). Other targets
cannot return the review, so Claude Code falls back to its own classifier
requests and shows the notice:

- a model on a non-Anthropic provider, or a combo that lands on one;
- a Claude-Code-compatible relay node (`anthropic-compatible-cc-*`), which
  rebuilds the request body and does not carry `safeguards`;
- an older OmniRoute that predates the allowlisted betas, or a Claude Code
  version below the one the Anthropic page lists for gateway sessions.

Run `/status` in Claude Code: the **Auto mode server** row reads `Enabled`
while the server's review is active. Whether those requests are billed is
decided by Anthropic, not by OmniRoute.

**Auth errors** — the profile holds no token. Use `omniroute launch --profile`
(injects it) or export `ANTHROPIC_AUTH_TOKEN`.

**Profiles don't isolate** — each profile is a distinct `CLAUDE_CONFIG_DIR`;
verify `echo $CLAUDE_CONFIG_DIR` inside the session points at
`~/.claude/profiles/<name>`.
