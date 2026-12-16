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

## Orchestration profiles

Choose **Native Claude Code** when Claude Code should coordinate tools and
subagents on three ordinary, pinned OmniRoute routes. Choose **OmniRoute
Orchestrator** when the gateway should run its Planner, Executor and Reviewer
inside one Combo. An ordinary Claude Code session keeps its existing routing
until you select a profile.

### Connect the profile controls

Enable authenticated HTTP MCP on the OmniRoute server. Use the same dedicated
OmniRoute key for inference and MCP. Grant the key `mcp:connect` and only the
orchestration scopes you need.

| Scope                         | Operation                                           |
| ----------------------------- | --------------------------------------------------- |
| `read:orchestration-profile`  | Read a profile and its eligible targets and efforts |
| `write:orchestration-profile` | Save a revision or associate a session              |
| `read:orchestration-trace`    | Read your session bindings and activity             |
| `cancel:orchestration-scope`  | Cancel an explicitly chosen scope you own           |

Add an entry to your [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcp-json).
Keep existing server entries. The example uses a shell-provided key for this
MCP entry.

```json
{
  "mcpServers": {
    "omniroute": {
      "type": "http",
      "url": "${OMNIROUTE_GATEWAY_ROOT}/api/mcp/stream",
      "headers": {
        "Authorization": "Bearer ${OMNIROUTE_PROFILE_KEY}"
      }
    }
  }
}
```

Use the same key for both transports. The launch example below uses one
value for the MCP entry and for `ANTHROPIC_AUTH_TOKEN`. Claude Code keeps its
inference credential out of remote MCP header expansion. Keep the key out of
profile exports, launch arguments, settings files, and logs. Check the
connection in `/mcp`.

Launch from your project in PowerShell 7 with the checkout path and gateway root
set for your machine.

```powershell
$Repo = 'G:\Program Files\Portable\Scripts\OmniRoute'
$Plugin = Join-Path $Repo '@omniroute/claude-code-orchestrator'
$env:OMNIROUTE_GATEWAY_ROOT = 'https://gateway.example.com:20128'
$env:ANTHROPIC_BASE_URL = $env:OMNIROUTE_GATEWAY_ROOT
$ProfileKey = Read-Host -Prompt 'OmniRoute profile key' -MaskInput
$env:OMNIROUTE_PROFILE_KEY = $ProfileKey
$env:ANTHROPIC_AUTH_TOKEN = $ProfileKey
Remove-Variable -Name ProfileKey
$env:CLAUDE_CODE_GATEWAY_HINT_HEADERS = '1'
claude --plugin-dir $Plugin
```

The gateway root has no `/v1` suffix. Restart Claude Code after changing the
gateway or hint setting.

Create a profile with `omniroute_orchestration_patch_profile` on this MCP
server. For a new profile, pass `expectedRevision: 0` and omit `profileId`.
Use the dashboard's exact Combo ID for `patch.baseComboId`.

- For gateway mode, select an existing Orchestrator v2 Combo, set
  `patch.ownerMode` to `gateway`, and start with
  `patch.childRouting: { "mode": "inherit-requested-route" }` if native
  children should preserve their requested routes. Use a configured leaf
  alias if children calling that Combo should avoid another gateway pipeline.
- For native mode, create three ordinary one-target Combos pinned to three
  authorized connection IDs. Use the planner Combo as the base and set
  `patch.ownerMode` to `native` and
  `patch.childRouting: { "mode": "explicit-role-aliases" }`. Set
  `patch.nativeRoleAliases` to the exact `planner`, `executor`, and
  `reviewer` aliases, such as `combo/cc-planner`, `combo/cc-executor`, and
  `combo/cc-reviewer`. Choose names suitable for your project.
- Start with `patch.budget: { "mode": "observe" }` to verify the native hints
  and activity. Off keeps the existing per-request caps. Native prompt
  enforcement requires supported shared SQLite storage and rejects requests
  that lack required hints, which can include uncorrelated auxiliary work.

### Set up the native roles

In a session with the mod loaded, run `/omni-orchestrator profile-data <profile-id>`
to copy the confirmed profile and its capability report into a private JSON file.
Use the exact route and target returned by the gateway. The setup checks the three
targets, distinct connection pins, and advertised effort levels.

Add a `nativeSetup` object to the report, with one entry for each role. Each
entry needs an `effort` that the selected target advertises. Use `high`,
`medium`, and `high` only if they are supported for your planner, executor,
and reviewer. Optionally set `behavesAs` to the exact official Claude model
ID shown in the selected target’s `resolvedModelId` field. Check the model's
context limit, thinking, tools, structured output, and effort through the
deployed translation path before supplying the mapping. The config keeps each Combo alias on the wire.
A route without a verified compatible model mapping can omit native effort.
Use a gateway effort profile when that route supports effort only through the
gateway.

```powershell
$Project = 'G:\Program Files\Portable\Scripts\MyProject'
$ProfileFile = 'G:\Program Files\Portable\Scripts\local-config\orchestrator-profile.json'
$Setup = Join-Path $Plugin 'setup/configure-native.ts'
node $Setup check --project $Project --profile $ProfileFile --gateway $env:OMNIROUTE_GATEWAY_ROOT
node $Setup install --project $Project --profile $ProfileFile --gateway $env:OMNIROUTE_GATEWAY_ROOT
```

Use Node.js 24 for the setup commands. Add `--verified-alias-capabilities`
to **both** commands when your report contains verified `behavesAs` entries.
The check reports visible global effort overrides, forced subagent models,
model restrictions, and conflicting alias mappings without editing them.
Use `--managed <path>` to check a separate managed settings file. Policies
delivered through another channel still apply in Claude Code.

Setup writes only its three `.claude/agents/omni-*.md` files and a dedicated
`.claude/omniroute-native/settings.json` overlay. It backs up the files it
owns before updating them and preserves user-edited definitions. To update
native role effort, change the private report and run the setup again before
the next invocation.

```powershell
Set-Location -LiteralPath $Project
$NativeSettings = Join-Path $Project '.claude/omniroute-native/settings.json'
claude --plugin-dir $Plugin --settings $NativeSettings
```

In Claude Code, select the planner alias with `/model` and set its effort with
`/effort`. Run `/omni-orchestrator mode native <profile-id>` to associate this
session with the profile, then `/omniroute:native-orchestrator` with your task.
The workflow plans up to three disjoint scopes, launches workers in separate
worktrees at the current checkout’s committed HEAD, collects their checks,
and lets a read-only reviewer request one correction pass. It leaves the worktree changes for you to inspect and merge.
The reviewer receives only Read, Grep, and Glob. Agent definitions use the
existing Claude Code sandbox and permissions.

### Use gateway effort controls

Select the Orchestrator Combo as the client model and run
`/omni-orchestrator mode gateway <profile-id>`. Then open the pane with
`/omni-orchestrator` or use these text controls.

```text
/omni-orchestrator status
/omni-orchestrator effort planner high
/omni-orchestrator effort executor medium
/omni-orchestrator effort reviewer provider-default
/omni-orchestrator trace <binding-id>
/omni-orchestrator cancel <binding-id>
```

The mod commands call MCP directly without a model turn. The
`/omniroute:orchestrator` skill fallback uses a model turn. Built-in commands
such as `/effort`, `/model`, `/tasks`, and `/workflows` keep their usual
behavior. Profile edits affect future prompt bindings. The activity view
shows the active binding's revision and separates what was requested, sent
and reported. Missing cache or billing counters stay unknown.

The session appears unbound until OmniRoute observes the exact matching
session header. If that doesn't happen, check Claude Code's installed
version, the gateway hint setting, and the credential used by both
transports. Check status again after clearing or resuming a session. A new
prompt can have a new budget while retaining the same conversation.

### Disable, remove, or validate

For a session-specific install, restart without `--plugin-dir` to stop loading
the plugin. For an installed copy, disable it in `/plugin`. Managed hooks
and plugin policies still control what loads. To remove the setup files, run
`node $Setup remove --project $Project`. Setup keeps backup copies under
`.claude/omniroute-native` and refuses to remove hand-edited files. Remove
your own MCP entry separately if you no longer need it.

On Linux, macOS, or a WSL terminal, run the same Node setup command with
quoted native paths and pass the session overlay to `claude --settings`.
Use a regular terminal session for the pane. Help and status remain
available through the text command where host Mods are enabled.

| Surface                                                                   | Validation                                                                                                                                                                                                              |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code 2.1.341, Linux x64                                            | Official strict plugin validation, offline terminal pane and command tests, and pinned API declaration check                                                                                                            |
| Claude Code 2.1.341 headless, Linux x64                                   | Real loopback requests from a main turn and two native subagents. Each kept its own alias and wire effort. A saved workflow also completed two workers and one correction round using local synthetic provider replies. |
| Headless pane behavior                                                    | Offline host fixture returned text when the pane could not be placed                                                                                                                                                    |
| Windows PowerShell 7, macOS, WSL, VS Code and signed-in provider sessions | Setup instructions are available. Interactive host support, account-specific provider behavior, and cache hits need verification on those surfaces.                                                                     |

From the OmniRoute checkout, use the installed client to reproduce the local
fixture checks. On PowerShell, use the exact path of your `claude.exe`.

```powershell
claude plugin validate --strict $Plugin
claude plugin test $Plugin
node --test (Join-Path $Plugin 'tests/native-setup.test.mjs')
$env:CLAUDE_CODE_TEST_BINARY = (Get-Command claude).Source
node --test (Join-Path $Plugin 'tests/native-wire.test.mjs')
```

On a deployed gateway, verify the role, account pin, serialized effort, and
reported cache evidence on the actual activity record. The native loopback
fixture verifies the Claude client and its request shape with a synthetic
provider. Account-specific cache behavior requires a deployed provider.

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
