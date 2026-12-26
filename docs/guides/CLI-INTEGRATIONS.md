---
title: "CLI Integrations — point any coding CLI at OmniRoute"
version: 3.8.55
lastUpdated: 2026-11-17
---

# CLI Integrations

For the shared executable manifest, restricted child environments and persistent
Gemini setup, see [CLI launch contracts](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute ships a family of `setup-*` commands that configure a coding
CLI (Codex, Claude Code, OpenCode, Cline, …) to use OmniRoute as its backend — so
the tool talks to **one** endpoint and OmniRoute routes to the right provider with
auto-fallback. Setup commands use your active local or remote OmniRoute context
and configure the tool on **your** machine. Catalog-based recipes fetch models
from the server; single-model recipes accept `--model` or prompt for a model ID.
The API key is referenced by an environment variable wherever the tool supports
it. Commands that persist a tool-local environment file are noted below.

The catalog and the automation commands cover different sets of tools:

| Surface                        | Count            | What it means                                                                                                                        |
| ------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Tool catalog                   | 39               | Documented coding tools and agents, including manual and IDE integrations                                                            |
| `omniroute setup-omp`          | Oh My Pi (`omp`) | `~/.omp/agent/models.yml` (`providers.omniroute`, key via env-var NAME) + optional `modelRoles` merge into `~/.omp/agent/config.yml` | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup` | Both |
| `omniroute run <target>`       | 8                | Launch adapters that supply the target's endpoint, credentials and model                                                             |
| `omniroute configure <target>` | 12               | Interactive configuration recipes backed by `setup-*` commands                                                                       |
| `setup-*` commands             | 16               | Registered setup commands, including guided/manual editor setup                                                                      |

Counts reflect the [tool manifest](../../config/cli-tools-manifest.json) and
[command registry](../../bin/cli/commands/registry.mjs) on 2026-11-17. A catalog
entry does not imply a launch adapter. See the [CLI tool catalog](../reference/CLI-TOOLS.md)
for the full inventory.

There is also a generic launcher — `omniroute run <target>` — that spawns
`claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` or `omp` with the
right env injected, without writing any config at all. Targets and their
aliases come from the canonical manifest `bin/cli/cli-manifest.mjs`
(`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`,
`open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), and `omniroute completion` offers the
same manifest-derived target words. `omniroute launch <tool>` starts a supported
coding tool with a per-launch session token and a model list built from the providers you
connected, and auto-starts a local gateway when none runs (see [LAUNCH.md](./LAUNCH.md)).
The legacy per-tool launchers — `omniroute launch` without a tool name (Claude Code) and
`omniroute launch-codex` (Codex) — remain available.

Provider onboarding is available from the same local/remote context. The
API-first commands below keep management authentication separate from provider
credentials and never print a credential in structured output:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

For scripts, prefer `--credential-stdin` or `--credential-env`; `--credential`
is retained for controlled local use. `providers remove` requires `--yes` on a
non-interactive terminal, and all five commands honor the active context or the
global `--base-url`/`--api-key` options.

Provider selectors reject ambiguous ID prefixes, names or provider names; use a
full connection ID when several connections match. Create and edit commands read
the saved connection back, and removal verifies that it is no longer readable.
An import skips an existing provider/name pair. Imported entries cannot override
the management endpoint, context or management credentials supplied to the CLI.

For the one-time, hand-written base setup of the two richest integrations, see the
per-tool deep dives:

- [Claude Code configuration](./CLAUDE-CODE-CONFIGURATION.md)
- [Codex CLI configuration](./CODEX-CLI-CONFIGURATION.md)
- [Remote Mode](./REMOTE-MODE.md) — drive a remote OmniRoute (VPS / Tailnet) from your laptop
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — the OmniCopilot extension; it can also run these
  `setup-*` commands for you from inside the editor

---

## Master table

Every command honours the **active context** (set with `omniroute connect`, see
[Remote Mode](./REMOTE-MODE.md)) or explicit `--remote <url> --api-key <key>` flags.
"Local vs remote" below means: with no flags it targets `http://localhost:20128`;
with `--remote` (or an active remote context) it configures that server as the
backend and writes the config locally. Catalog-based recipes also fetch models
from that server.

| Command                    | Tool                           | What it writes                                                                                                                                                    | Key flags                                                                                                                                  | Local vs remote |
| -------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI               | `~/.codex/<name>.config.toml` — one profile per compatible text model (`codex --profile <name>`)                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Both            |
| `omniroute setup-claude`   | Claude Code                    | `~/.claude/profiles/<name>/settings.json` — one profile per matched model (`CLAUDE_CONFIG_DIR`)                                                                   | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Both            |
| `omniroute setup-opencode` | OpenCode (openai-compatible)   | `~/.config/opencode/opencode.json` — `omniroute` provider with every catalog model (`opencode -m omniroute/<model>`)                                              | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Both            |
| `omniroute setup-cline`    | Cline                          | `~/.cline/data/{globalState,secrets}.json` (CLI mode) + prints VS Code extension settings                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Both            |
| `omniroute setup-kilo`     | Kilo Code                      | `~/.local/share/kilo/auth.json` (CLI) + merges `kilocode.*` into VS Code `settings.json` if present                                                               | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Both            |
| `omniroute setup-continue` | Continue / `cn` CLI            | `~/.continue/config.yaml` — `provider: openai` models, key via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Both            |
| `omniroute setup-cursor`   | Cursor                         | Nothing — prints the in-app steps (Cursor config is opaque SQLite)                                                                                                | `--remote` `--api-key` `--only` `--port`                                                                                                   | Both            |
| `omniroute setup-roo`      | Roo Code                       | `~/.omniroute/roo-settings.json` (import doc) + sets `roo-cline.autoImportSettingsPath` if a VS Code `settings.json` exists                                       | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Both            |
| `omniroute setup-crush`    | Crush                          | `~/.config/crush/crush.json` — `openai-compat` provider, key via `$OMNIROUTE_API_KEY`                                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Both            |
| `omniroute setup-zed`      | Zed                            | `~/.config/zed/settings.json` — `openai_compatible.omniroute` provider (≤ 25 tool-capable models), key via `$OMNIROUTE_API_KEY`                                   | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Both            |
| `omniroute setup-goose`    | Goose                          | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + prints env recipe                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Both            |
| `omniroute setup-aider`    | Aider                          | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + prints env recipe                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Both            |
| `omniroute setup-qwen`     | Qwen Code                      | `~/.qwen/settings.json` — V4 `modelProviders.openai` array + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Both            |
| `omniroute setup-gemini`   | Gemini CLI (native Gemini API) | `~/.gemini/settings.json` — auth selection and model; `~/.gemini/.env` — key, server root and Gemini environment                                                  | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Both            |
| `omniroute setup-5dive`    | 5dive (agent fleet)            | Nothing under `$HOME` — writes a 5dive **auth profile** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root-only, runs on the fleet host    | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Both            |
| `omniroute setup-whycodes` | WhyCodes                       | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); path is `$WHYCODES_HOME/config.toml` or `~/.whycodes/config.toml`                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Both            |
| `omniroute run <target>`   | Runtime launch (generic)       | Nothing — spawn `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` with the right env and args; Qwen and Gemini use a temporary isolated home | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Both            |
| `omniroute launch`         | Claude Code                    | Nothing — spawns `claude` with `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injected                                                                               | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Both            |
| `omniroute launch <tool>`  | Any launchable tool            | Nothing in your own config: per-launch config in a private temp dir, a session token                                                                              | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Both            |
| `omniroute launch-codex`   | OpenAI Codex CLI               | Nothing — spawns `codex` with the `omniroute` provider injected via `-c` flags                                                                                    | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Both            |

Notes on flags (verified in the command source):

- `--remote <url>` — use a remote OmniRoute (overrides `--port`
  and the active context). `--api-key <key>` supplies the credential for that
  server (defaults to the `OMNIROUTE_API_KEY` env var, or the active context's token).
- `--only <patterns>` — comma-separated substrings; keep only model IDs that match
  (e.g. `--only glm,kimi`). Available on `setup-codex`, `setup-claude`,
  `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — print exactly what would be written without touching the
  filesystem. Available on every `setup-*` command **except** `setup-cursor`
  (which never writes a file).
- `--model <id>` — required (or picked interactively) for the tools that have no
  model auto-discovery: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Those tools
  also accept `--yes` for non-interactive runs (which then requires `--model`).
  `setup-opencode` takes `--model` to set the default top-level model.
  `setup-omp` has model auto-discovery, so no flag is required: `--model`
  pins the `default` role and `--role <name>=<id[:thinking]>` (repeatable, or
  `--roles-all`) merges per-role pins into `modelRoles`; `@alias` values are
  quoted in the written YAML.
- `--model <id>` on `omniroute run` follows the manifest's per-target wiring
  (`bin/cli/cli-manifest.mjs`): **aider** receives `--model openai/<id>`, and
  **opencode** and **omp** receive `--model omniroute/<id>` (the prefix is added only when the id
  does not already carry it); **qwen** and **gemini** receive the id verbatim;
  **claude** gets it via `ANTHROPIC_MODEL`, **goose** via `GOOSE_MODEL`,
  **whycodes** via `-P omniroute -m <id>`, and
  **codex** via `-c model_providers.omniroute.*` args. **Qwen is the only run
  target that hard-requires `--model`** — `omniroute run qwen` without it exits
  `2` with an explicit error.
- `--port <port>` — local OmniRoute port (default `20128`, ignored when `--remote`
  is set). Present on all `setup-*` and both launchers.
- `omniroute run` exit codes: the child CLI's own exit code is propagated
  verbatim; `2` = invalid arguments (unsupported target, missing required
  `--model`, container guard); `127` = the target binary is not in `PATH`;
  `130`/`143`/`129` when the launch is ended by `SIGINT`/`SIGTERM`/`SIGHUP`;
  `1` = other runtime launch failure.
- The two launchers (`launch`, `launch-codex`) accept `--profile <name>` to select
  a profile written by `setup-claude` / `setup-codex`, plus pass-through args for
  the underlying `claude` / `codex` binary.

The interactive picker is also shared by the setup recipes:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` currently delegates to the tested recipes for `codex`, `claude`,
`opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`,
`whycodes`, and `omp`.
IDE-only,
MITM, and guide-only catalog entries remain explicit `setup-*`/manual flows and
are not presented as launchable targets.

> `setup-opencode` is the **lightweight openai-compatible** OpenCode integration.
> There is also a richer plugin integration — `omniroute setup opencode` — which
> installs `@omniroute/opencode-plugin`. They are different commands; the table
> above documents `setup-opencode`.
>
> The plugin comes in two packages, one per OpenCode major, because the two
> loaders expect different entrypoints:
> `@omniroute/opencode-plugin` for OpenCode v1 and
> `@omniroute/opencode-plugin-v2` for OpenCode v2. The v2 package is new
> (`0.1.0`) and follows a host contract that is still moving, so it reads the
> shape OpenCode seeds into the catalog draft rather than assuming one. Install
> it by adding a `plugins` entry to `opencode.json`; `omniroute setup opencode`
> still installs the v1 package. Options and the credential lookup order are in
> the package README.

---

## OpenCode 2.x: model compatibility settings

OpenCode 2.x (checked on 2.4.5) reads an optional `compatibility` block on each model. It tells
OpenCode about quirks of the API behind that model. `setup-opencode` writes none. The block
exists only in the 2.x `providers` map. The `provider` entry that `setup-opencode` writes has no
`compatibility` field on its models, so add a second provider under a new id, such as
`omniroute-compat`.

| Setting                               | Set it for                                                                  | What OmniRoute does with it                                                                                                                                                                                                                                                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Thinking models that need their reasoning sent back, such as DeepSeek, Kimi | OpenCode sends the reasoning field on every earlier assistant message. This also turns on `requireReasoning`, which OpenCode already turns on for DeepSeek model ids. OmniRoute keeps `reasoning_content` on earlier tool-call turns for providers that need it.                                                                 |
| `supportsPromptCacheKey: true`        | Models whose upstream accepts `prompt_cache_key`                            | OpenCode then sends a stable `prompt_cache_key`. OmniRoute keeps a key the client sent instead of making its own, uses it as the affinity key when a combo orders targets for cache hits, and keeps it in the OpenAI-format body. It drops the key for NVIDIA NIM. Leave it unset when the upstream rejects unknown body fields. |

`cacheFormat` has no effect for Claude models served by OmniRoute in the default mode. OmniRoute
places its own cache breakpoints on Claude requests and drops the `cache_control` markers that
OpenCode adds, because it keeps client markers only for Claude Code (and for explicit markers on
DigitalOcean targets). The `Always Preserve Client Cache` setting changes that for providers that
accept OpenAI-format markers.

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

Use the model ids from `/v1/models`. Select one with `opencode -m omniroute-compat/<model id>`.
See [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) for how OmniRoute restores reasoning
that a client drops.

---

## Local usage

With OmniRoute running on `localhost:20128`, just run the setup command for your
tool. The catalog is fetched from the local server.

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

Launch without writing any config at all (env-injection only):

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Remote usage

Point any setup command at a remote OmniRoute with `--remote` + `--api-key`. The
catalog is fetched from the remote; the config is written on your local machine.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Instead of passing `--remote`/`--api-key` every time, log in once and let the
**active context** supply them automatically:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

See [Remote Mode](./REMOTE-MODE.md) for contexts, scopes, and token management.

---

## 5dive agent fleets

[5dive](https://5dive.ai) runs a fleet of long-running coding agents, each one a
systemd unit under its own Unix user. It is not a coding CLI itself, so there is
nothing for `omniroute run` to launch — `5dive` is a **configure-only** target.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Both forms write one 5dive **auth profile**, and every `claude` seat bound to that
profile then talks to OmniRoute. Three things are specific to this target:

- **It runs on the fleet host, as root.** 5dive's verbs act on local systemd units
  and a root-owned state dir; there is no remote mode. The recipe re-execs through
  `sudo` when it is not already root (`--no-sudo` turns that off and prints the
  command instead).
- **The endpoint must be `https://` unless it is loopback.** The agent's API key
  rides that URL on every request, and 5dive refuses a plaintext off-box endpoint.
  A private LAN address is not an exception.
- **Each seat's own model pin outranks the profile.** The profile carries
  `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, but a seat still pinned to a stock
  model id fails its first turn with _"There's an issue with the selected model"_.
  Pass `--agent <name>` (repeatable) to pin the seats as well; the recipe prints the
  command when you do not.

The API key is handed to 5dive on **stdin** (`--api-key=-`), so it never appears in
`ps` output.

Pointing the profile at an OmniRoute **combo** rather than a single model is what
gets the fleet provider failover: when the primary endpoint went hard-down mid-turn
in the run recorded on
[#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), the agent finished
its remaining steps on the fallback and never surfaced the outage.

---

## Qoder CLI as a custom provider (by hand)

Qoder CLI (`qodercli`) can send its requests to an OpenAI-compatible endpoint that you declare
as a custom provider. There is no `setup-*` command and no dashboard card for it, so you edit
the settings file yourself. This section is about Qoder CLI as a client of OmniRoute. The Qoder
provider that OmniRoute calls is described in the
[Providers Guide](../getting-started/PROVIDERS-GUIDE.md).

Add the provider to `~/.qoder/settings.json` and keep the keys that are already there:

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

Then export the key and pick the model with `-m <provider id>/<model id>`. Add `-p` for a
one-shot run:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Use the OpenAI form with `/v1`, as above. Qoder adds `/chat/completions` to the
  path of `baseUrl`. The value must be an HTTP(S) URL without credentials, query or fragment.
- **Key.** `apiKey` is required, and the client recommends an environment reference such as
  `$OMNIROUTE_API_KEY` so the key stays out of the file. Send it as a bearer token
  (`authType: "bearer"`, the default).
- **Provider id and model key.** The id (`omniroute` above) starts with a letter or digit and
  holds only letters, digits, dot, underscore and dash. `qoder` and `qwen-subscription` are
  reserved. Qoder splits the `-m` value at the first `/`: the left part picks the provider and
  the right part is the model id, so `-m omniroute/glm/glm-5.2` selects the model `glm/glm-5.2`.
- **Context window.** A model without a `models` entry gets the client's conservative defaults.
  List each model you use and set `contextWindow` to its `context_length` from `GET /v1/models`.
- **Account requirement.** Qoder lets a custom provider model run only for a logged-in account
  that has the `allow_byok` feature switch at level 2 or higher. Other accounts and service
  accounts are refused before any request reaches OmniRoute. Custom providers are also off in
  `--bare` runs. This is read from the client source and is not tested with a live account.

---

## Base URL conventions (which tools want `/v1`)

OmniRoute exposes the OpenAI surface at `/v1`, the Anthropic surface at the root,
and a native Gemini surface at `/v1beta`. Each integration is wired to the form its
tool expects (verified in the command source):

| Integration                                                                | Base URL written | `/v1`?                                      |
| -------------------------------------------------------------------------- | ---------------- | ------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | root             | No — Cline appends `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | root             | No — Goose appends the path                 |
| `setup-aider` (`OPENAI_API_BASE`)                                          | root             | No — LiteLLM appends `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | with `/v1`       | Yes                                         |
| Crush, hand-made `anthropic` provider (`base_url`)                         | root             | No — Crush appends `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | with `/v1`       | Yes                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | root             | No — Claude Code appends `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | with `/v1`       | Yes                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | with `/v1`       | Yes                                         |
| `setup-omp` (`providers.omniroute.baseUrl` in `~/.omp/agent/models.yml`)   | with `/v1`       | Yes                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | root             | No — the SDK appends `/v1beta/models/…`     |
| `setup-5dive` (`ANTHROPIC_BASE_URL` in the auth profile)                   | root             | No — Claude Code appends `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | with `/v1`       | Yes — WhyCodes posts `/chat/completions`    |

Crush note: a Crush provider of type `anthropic` (or `messages`) does not strip `/v1` from its
`base_url`, so a base URL that ends in `/v1` makes Crush post `/v1/v1/messages`. OmniRoute serves
that doubled path too (it is rewritten to `/v1/messages`), but the root URL is the clean form. The
`openai-compat` provider that `setup-crush` writes is a different type and keeps `/v1`.

---

## Anthropic Messages format for custom providers

Cline, jcode and OpenCode can also talk to OmniRoute in the Anthropic Messages format. No
`setup-*` command writes this form, so you set it by hand. Two rules cover all of them:

- **The base URL must end in `/v1`.** These clients append `/messages` to the base URL, and
  OmniRoute serves `/v1/messages` only. It has no bare `/messages` route or rewrite, so
  `http://localhost:20128` without `/v1` does not work.
- **Send the OmniRoute key as `x-api-key`** together with the `anthropic-version` header. All
  three clients send both. `Authorization: Bearer` is also accepted.

| Client           | Where to set it                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` of the `anthropic` provider (see below)             |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, API-key mode (an OAuth login ignores it) |
| OpenCode 2.4.5   | `options.baseURL` of a provider that uses `@ai-sdk/anthropic` (see below)                |

**Cline.** `cline auth` rejects `--baseurl` for the `anthropic` provider, so write the base
URL into the `settings/providers.json` file in the Cline data directory. Keep any other
providers already in the file:

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

For Cline the OpenAI-compatible path written by `setup-cline` stays the default. Use the form
above only when you want the Messages format.

**jcode.** In API-key mode jcode posts to `$ANTHROPIC_BASE_URL/messages` with `x-api-key` and
`anthropic-version`. Set the key the way jcode expects for an Anthropic API key (the
`ANTHROPIC_API_KEY` variable) and put the OmniRoute key there. If `ANTHROPIC_AUTH_TOKEN` is
set, jcode uses that value instead and sends it as `Authorization: Bearer`.

**OpenCode.** Add a second provider next to the one `setup-opencode` writes. Keep the
`{env:OMNIROUTE_API_KEY}` reference so the key stays out of the file:

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode strips a trailing `/` from the base URL and appends `/messages`. It adds no `/v1`,
so write it yourself. Select the model with `opencode -m omniroute-anthropic/<model>`.

---

## Keeping native deps on update: `--include=optional`

When you update with `omniroute update` (after confirming, or with `--apply`),
OmniRoute runs the install with `--include=optional` baked in:

```bash
npm install -g omniroute@latest --include=optional
```

This is **not** a flag you pass to `omniroute update` — it is always applied by the
updater. It guarantees the `optionalDependencies` (`better-sqlite3`, `keytar`,
`tls-client`, the LLMLingua SLM stack) survive the update even if your npm config
has `omit=optional` set, which would otherwise silently drop the native SQLite
driver and OS-keyring binding. To preview the exact command without applying:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Other `omniroute update` flags (verified in source): `--check` (exit 1 if
outdated), `--apply` (install without prompting), `--changelog`, `--no-backup`,
`--yes`, `--rollback-on-failure` (see below).

**Manual npm/PM2 rollback across the connection-breaker v2 migration.**
Do not run `npm install -g` and restart against an already migrated database.
Run `bin/rollback.sh <previous-version> --method npm --data-dir /absolute/data/path`
from the matching checkout. The path must match the single PM2-managed
`omniroute` instance's explicit `DATA_DIR`. Stop any other writers first.
The command verifies the installed and staged package versions, stops the service,
and takes a consistent SQLite snapshot in the verified data directory. It prints
the retained `breaker-rollback-snapshot-*/storage.sqlite` path. Treat the snapshot
as private application data. It installs the verified target archive only after
the offline SQLite conversion commits. If snapshot creation or conversion fails,
the service remains stopped. If installing the target or restarting fails after
conversion, preserve the current database separately, restore the printed snapshot
with all writers stopped (without reusing later SQLite WAL/SHM sidecars), and
reinstall and restart the exact original source package. For unsupported version
pairs or unmanaged deployments, use the previous package with its matching
pre-upgrade data snapshot.

### Recovering from a failed update: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (off by default) installs the exact new
version and, if it cannot be proven healthy, puts the previous version and its
data back. The dashboard update button does the same when the feature flag
`MANAGED_UPDATE_ROLLBACK_ENABLED` is on (see
[`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md)). With the option or the
flag off, `omniroute update` and the dashboard behave exactly as before.

**Supported:** a global npm install on Linux, running as the CLI-managed
service (`omniroute serve --daemon`, the pid file under `DATA_DIR/server/`).
**Not supported** (the update keeps today's flow, with a message saying why):
Docker, Electron, Windows, installs from source, the foreground supervisor
(`omniroute serve` without `--daemon`), and services run by systemd or pm2. A
supported host is refused before anything changes when another managed update is
running or when the disk cannot hold the snapshot.

What it does, in order:

1. Pre-flight: checks the cut above, the installed version, the service
   environment (data directory, port, no TLS) and the free disk space.
2. Starts a detached coordinator that runs from a copy outside the package tree,
   because `npm install -g` replaces that tree. It takes an exclusive lock and
   records its state in `DATA_DIR/managed-update/<operation id>/state.json`.
3. Stops the service, then copies `DATA_DIR` (without `managed-update/`) and the
   installed package into that operation directory.
4. Runs `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`,
   starts the service again and waits up to 3 minutes for readiness.
5. Readiness means a process that is not one of the stopped ones, the target
   version on disk, and `/api/health/ping` answering 200 (it checks SQLite). The
   200 of an old process never counts.
6. If that fails, it stops the candidate, moves the candidate's data and the
   failed package tree aside (`candidate-data/` and `<package>.failed-<id>`; they
   are kept for diagnosis, never deleted), restores the snapshot once, starts the
   previous version and proves it ready the same way.

The result is one of `updated`, `rolled-back` (exit 1, the previous version is
running again), `manual-recovery` (exit 1) or `unsupported`. After
`manual-recovery` the snapshot is preserved and the command prints the steps;
in short: run `omniroute stop`, move the current `DATA_DIR` contents aside (do not
delete them), copy `DATA_DIR/managed-update/<operation id>/data-snapshot/` back,
reinstall the previous version if needed (`npm install -g omniroute@<previous>`),
then `omniroute serve --daemon`. A copy of the previous package is next to the
data snapshot (`previous-package/`). On success and on a clean rollback the
snapshot copies are removed; the state file, the logs and the kept failure
artifacts stay.

Limits to know about: the service is down while the package is swapped, and the
candidate answers real traffic during its readiness window. A dashboard session
sees a short outage; the page keeps the last known phase and reads the final
result by id (`GET /api/system/version?operationId=<id>`, management auth) once
the server is back.

---

## Google Gemini CLI via `omniroute run gemini`

Contract verified against `@google/gemini-cli` 0.50.0: the CLI honors
`GOOGLE_GEMINI_BASE_URL` and issues `POST /v1beta/models/<model>:generateContent`
(and `:streamGenerateContent?alt=sse`) against it — exactly OmniRoute's native
Gemini surface (`/v1beta`). `omniroute run gemini` wires that automatically:

- `GOOGLE_GEMINI_BASE_URL` → the active OmniRoute base URL (root, no `/v1`);
- `GEMINI_API_KEY` → the resolved OmniRoute credential (option/env/context);
- a **temporary isolated `GEMINI_CLI_HOME`** whose `.gemini/settings.json`
  selects `gemini-api-key` auth, so a stored Google OAuth session (Code Assist)
  never overrides the OmniRoute-directed launch — removed after exit;
- **env hygiene**: the child env is scrubbed of `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` and `GOOGLE_GENAI_USE_GCA` (which would redirect
  auth to Vertex/Code Assist), and `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` is
  set as a belt-and-suspenders fallback — the other `run` targets get the same
  treatment for their own conflicting variables;
- `--model <id>` injection from `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Gemini's workspace-trust guard still applies in headless mode — pass
`--skip-trust` (or trust the directory interactively) yourself; the launcher
deliberately does not bypass it. This launcher is distinct from the **ACP
registration** (`src/lib/acp/registry.ts`, `gemini --acp`), which remains the
agent-protocol integration for `/dashboard/acp-agents`.

---

## Update an installed Antigravity CLI

On the machine where you run Antigravity CLI, use:

```bash
omniroute runtime update-agy
agy --version
```

The command finds `agy` on your terminal's PATH (`agy.exe` on Windows) and runs
Google's [native updater](https://antigravity.google/docs/cli/reference#command-line-subcommands).
The updater selects the newest release and reports the result in your terminal.
It needs network access to Google and write permission for the installation.
Set `HTTPS_PROXY` in your terminal before running the command if your network
requires a proxy.
Restart any running Antigravity sessions after an update has completed.

---

## DeepSeek Harness (`dsh`) by hand

`omniroute launch deepseek` configures DeepSeek Harness for one session without touching your
files (see [LAUNCH.md](./LAUNCH.md)). To use a persistent setup instead, point the harness at
OmniRoute yourself. There is no `setup-*` command and no dashboard card for it.

DeepSeek Harness talks to the DeepSeek Messages API (the Anthropic Messages format) and posts
to `<base>/v1/messages`. OmniRoute serves that route.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Use the OmniRoute root without `/v1`, as above. The harness adds `/v1/messages`.
  It reuses an exact final `/v1` segment, so `http://127.0.0.1:20128/v1` gives the same URL. Any
  other path prefix stays in front of `/v1/messages`: `http://host/api` posts to
  `/api/v1/messages`. The value must be an HTTP(S) URL without credentials, query or fragment.
- **Where it is read.** The harness reads that variable from the environment that starts `dsh` or
  from `$DSH_HOME/.env`. A `.env` in a project directory is ignored on purpose.
- **Key.** `DEEPSEEK_API_KEY` is sent as `x-api-key` together with `anthropic-version`. OmniRoute
  accepts that pair as the API key, so put an OmniRoute key there.
- **Model list.** The harness asks for `/models` only on the official DeepSeek origin. Through
  OmniRoute it does not list models, so declare the ones you want in the `llm-deepseek` entry of
  `$DSH_HOME/profiles/<profile>/cordis.patch.yml` and restate the fields you keep:

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  Replacing `models` replaces the whole list. The model id goes to OmniRoute unchanged.

- **Session id.** The harness sends its session id in `x-deepseek-harness-session-id`. OmniRoute
  does not read that header, so account pinning by session falls back to the first message of the
  conversation.

---

## Real smoke sweep (opt-in)

Deterministic launch-plan regression runs in CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). To validate the REAL binaries against a REAL
OmniRoute server, an opt-in harness exists at
`tests/integration/upstream-cli-smoke.int.test.ts`. It never runs automatically
(every sub-test skips unless `RUN_CLI_SMOKE=1`), passes the credential by env-var
NAME (never by value), redacts key-shaped strings from any recorded output, skips
targets whose binary is not installed, and classifies failures as
auth / upstream / config instead of a bare boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Optional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` restricts the sweep;
`OMNIROUTE_SMOKE_TIMEOUT_MS` overrides the 120s per-target timeout.

---

## Disconnect, reconnect or uninstall

`omniroute config disconnect <tool>` takes OmniRoute out of Claude Code (`claude`) or Codex
(`codex`). When a backup from before OmniRoute exists, it puts back the values those settings
had there. The Codex `OPENAI_API_KEY` in `~/.codex/auth.json` is the exception: it is only
removed, never restored, so put your own key back yourself if you had one. `omniroute config reconnect <tool>` copies the OmniRoute settings back from the
newest backup taken while the tool was connected. Both work with OmniRoute stopped: they edit
the tool's own files and reuse the backups in `<DATA_DIR>/backups/<tool>/`. See
[When OmniRoute itself is unreachable](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Code counts as connected to OmniRoute when its `env.ANTHROPIC_BASE_URL` is a localhost
address on OmniRoute's port, or a URL OmniRoute wrote there itself: the dashboard Apply and
`omniroute config set claude` record each URL they write in
`<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Any other URL is your own provider, which
`disconnect` restores and `reconnect` replaces. The dashboard card uses the same test. A remote
or tunnel URL you typed into `settings.json` by hand counts once you apply it from OmniRoute.

`omniroute uninstall` removes the global npm package and keeps the data directory.
`omniroute uninstall --full` also erases the data directory, after copying the client
configuration backups out of it. See the [Uninstall Guide](./UNINSTALL.md).

## See also

- [Claude Code configuration](./CLAUDE-CODE-CONFIGURATION.md) — the deeper Claude Code guide
- [Codex CLI configuration](./CODEX-CLI-CONFIGURATION.md) — the one-time `[model_providers.omniroute]` base setup
- [Remote Mode](./REMOTE-MODE.md) — contexts, scoped access tokens, driving a remote server
- [CLI Tools reference](../reference/CLI-TOOLS.md) — the full catalog of supported tools + dashboard pages
- [Setup Guide](./SETUP_GUIDE.md) — install methods and first-run onboarding
- [Session affinity](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` keeps one account per session for any provider, including Qoder; the default `0` leaves it off
- [Uninstall Guide](./UNINSTALL.md) — revert client configuration and remove OmniRoute
