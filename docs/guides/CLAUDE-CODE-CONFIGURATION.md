---
title: "Claude Code CLI — Configuration with OmniRoute"
version: 3.8.40
lastUpdated: 2026-11-18
---

# Claude Code CLI — Configuration with OmniRoute

Point the **Claude Code** CLI (`claude`) at OmniRoute — local or a remote VPS —
with per-model profiles, mirroring the Codex setup.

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

> ⚠️ **Window mismatch on non-Claude models.** Claude Code assumes a 200K context
> window for any id it doesn't recognize (it can't read a real window from
> `/v1/models`). For a model with a larger window (e.g. Kimi K2's 256K), set
> `CLAUDE_CODE_AUTO_COMPACT_WINDOW` to a value below the model's real window so
> auto-compaction doesn't fire prematurely. The generated profiles above already
> do this per model.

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

Add `CLAUDE_CODE_AUTO_COMPACT_WINDOW` under the same `env` block for any model whose real
context window is not 200K — Claude Code assumes 200K for every id it does not recognize, so
auto-compaction otherwise fires at the wrong point (see the warning in the previous section).
The snippet builder accepts that value too, so a caller that knows the target model's window
can emit it directly.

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
# Local OmniRoute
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

### Original audio and video with /omni-media

Typing `/omni-media` authorizes an attempt to send the selected originals through your
existing Codex OAuth connection. A route marked `available` has a connector for that
operation. Provider acceptance and model use still need confirmation. The client also
accepts `verified` operations. An `unsupported` or `unverified` required operation blocks
the whole turn. Mixed input needs separate support for the combination. A catalog entry
for `cx/gpt-6.2-astra` does not establish media support or access to another model revision.

Use a trusted machine with Node.js, the OmniRoute CLI and the native Claude Code executable
on PATH. Claude Code 2.1.295 or later is required. Enablement also runs the installed client
with a synthetic MP3 and disposable profile against a loopback server. It checks command
expansion, byte equality, the session and prompt IDs, and the main request class before
changing your profile. The probe uses no account or real media.

Use an existing profile and its exact gateway. Use HTTPS for remote OmniRoute servers. HTTP
is accepted only on loopback. The existing OmniRoute API key must allow Files and Messages
and the chosen model and connection. Launch with the same authenticated OmniRoute context.
For example, in PowerShell 7 on Windows or Linux, for a local catalog containing this ID:

```powershell
# If you need a new profile, preview the name and file first.
omniroute setup-claude --only cx/gpt-6.2-astra --dry-run
omniroute setup-claude --only cx/gpt-6.2-astra

# Use the name printed by setup-claude for your model.
$profileName = 'cx-gpt-6-2-astra'
omniroute setup-claude --media enable --profile $profileName
omniroute setup-claude --media status --profile $profileName
omniroute launch --profile $profileName
```

In Claude Code, type the command yourself. Drag a file into the argument area if your
terminal inserts a path. Use quotes for spaces. Put a standalone `--` outside the quotes
before the question. The question can span lines.

```text
/omni-media "G:\Media\meeting audio.mp3" -- Which sound follows the second speaker?
/omni-media "G:\Media\demo.mp4" -- When does the light turn green? What do you hear?
/omni-media "G:\Media\demo.mp4" "G:\Media\reference.mp3" -- Compare the sounds.
Give timestamps.
/omni-media "./meeting audio.mp3" -- What happens after the music stops?
```

Only this manual command selects files. A path in ordinary chat does not trigger an upload.
Claude Code can retain typed paths in local history and includes them in its gateway request.
Use only a trusted gateway. OmniRoute removes the command and file paths before provider
delivery. Do not include private paths in the question itself. Remote URLs, UNC paths,
device names, symbolic links, empty files and invalid containers are rejected. Do not use
skill shell directives or Claude substitution variables in the command.

The helper first checks the model and requested combination with the gateway. If every required
operation is available or verified, it reads originals from stable handles and streams each
in order. The ceilings are two files, 128 MiB per file, 192 MiB total and 8 MiB of encoded inline audio. A route can
lower these limits and impose a duration limit. The hook reports the effective limits.
The local operation has 105 seconds and the hook has 120 seconds. An error blocks the turn.
For an unavailable selection, correct the connection, then select the files again.
If preflight refuses a required operation, check the selected model and connection.
A provider can still reject the original after a successful preflight. No text-only retry
or alternate route is used.

#### What the selected connection can send

An authenticated `/omni-media` turn can attempt inline MP3 on the configured Codex
HTTP Responses route immediately. A real rejection ends the turn. The exact model must
appear in the selected account's synced catalog, or the built-in catalog when no account
list exists. Check the account's model list before choosing a revision. The built-in
catalog at `68b36bec` includes `cx/gpt-6.2-astra`. For Astra 6.3, refresh the selected
account first. It needs a current live offer for the exact model, a compatible connector
and an eligible plan. The gateway can then try the operation without a prior media trial.

MP4 needs an original file ID from the same provider, plus hosted `video_read`. The
Codex registry supplies a Responses URL and no Files upload URL. The router cannot issue
an upstream ID locally. The Files operation is optional for MP3 and required for video.
A missing operation stops a mixed turn before any file bytes leave the client.

Only if the provider documents a compatible Files operation for this exact Codex OAuth
account, a server operator can register it in `OMNIROUTE_CODEX_MEDIA_FILES`. Its value
is a single JSON object with the following fields.

| Field          | Required value                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `connectionId` | Exact OmniRoute connection ID                                                                                                        |
| `workspace`    | Connection project ID, or connection ID when there is no project ID                                                                  |
| `model`        | Exact upstream model ID without a provider prefix                                                                                    |
| `path`         | Documented absolute path under the existing Codex API namespace ending in `/files`. No host, query string, credentials or redirects. |
| `types`        | Array of authorized types chosen from `audio/mpeg` and `video/mp4`                                                                   |

The provider must accept a streaming multipart POST with `purpose=user_data` and
`file`, return an `id`, and support DELETE of the owned ID under the same path.
Leave the setting empty when no such operation exists. Never substitute the public Files
API or a browser upload URL. A compatible registration lets the requested operation run
without a previous successful probe. Remove the setting and restart to withdraw it.
Each staged selection lasts up to five minutes in one server process. Route the hook and
the subsequent Messages requests to that same process. A restart requires reselection.

#### Check the result

The profile's automatic loopback check never contacts a model. To check live acceptance
on an authorized account, use one manual command per mode above with short, non-sensitive
synthetic fixtures. Use a random spoken phrase, then a visible change synchronized with
a tone, and finally both. Ask what occurred and when. Keep expected answers out of the
question and metadata. Repeat with different content as a control. These are normal
inference calls and use account quota. A successful upload or HTTP response alone cannot
prove what the model heard or saw.

On 2026-12-12, Linux tests with Claude Code 2.1.346 matched the captured MP3, MP4 with
soundtrack and mixed messages to a synthetic HTTP provider. Length, bytes, SHA-256 and
ordering matched at that boundary. No live account, production Files endpoint, remote
checksum or model interpretation was verified. The [public API media guide](https://developers.openai.com/api/docs/guides/tools-video-understanding)
and [Sign in with ChatGPT preview limits](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations)
describe different contracts. Check the terms of your actual OAuth route.

#### Remove the client and roll back

Close the profile before removing its hook. Remove it before uninstalling or moving the
OmniRoute CLI. In PowerShell 7, run these commands with the same profile name.

```powershell
omniroute setup-claude --media remove --profile $profileName
omniroute setup-claude --media status --profile $profileName
```

Only the selected profile gets the skill, synchronous hook and
`CLAUDE_CODE_GATEWAY_HINT_HEADERS=1`. Catalog refresh skips it while enabled.
Removal restores the prior hint setting and preserves unrelated hooks and model mappings.
The setup command refuses to overwrite a conflicting command or remove modified files.
If you changed them, review the profile locally before restoring the installed content and
running removal again. Restart Claude Code after changing the profile.

To repeat the isolated client checks from a source checkout, run
`node --import tsx/esm --test tests/unit/cli/claude-media.test.ts`. With Claude Code on PATH,
run `node --import tsx/esm tests/unit/cli/claude-media-profile-smoke.ts` for the installed
profile, all three input modes, path-only mention and hook failure cases. The smoke test
stops at the mock gateway. No paid model runs.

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

**Claude Code ignores the gateway** — confirm `ANTHROPIC_BASE_URL` has **no
`/v1`** and restart `claude` (env is read once at startup). `omniroute launch`
handles this for you.

**`/model` picker is empty / missing gateway models** — needs Claude Code
v2.1.219+ and `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1`. Only `claude*` /
`anthropic*` model IDs appear in the picker; force any other model with
`ANTHROPIC_MODEL=<id>` (this is what profiles do).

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
gets the request, and when several do, Anthropic gets it if it is one of them
([how a bare model id picks its provider](../OMNIROUTE_PROVIDER_FAILOVER.md#how-a-bare-model-id-picks-its-provider)).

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
