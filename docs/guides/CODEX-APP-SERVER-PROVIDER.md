---
title: "OpenAI Codex (App-Server) provider"
version: 3.8.50
lastUpdated: 2026-08-22
---

# OpenAI Codex — App-Server provider (`codex-app-server`)

OmniRoute exposes **two** ways to use OpenAI Codex:

| Provider               | How it talks to OpenAI                                                                                                                                                                  | Usage caveat                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **`codex`**            | Replays your ChatGPT/OpenAI OAuth token directly to the Responses API                                                                                                                   | **Yes** — the official session is not authorized for proxy/router use |
| **`codex-app-server`** | Drives the **Codex CLI's own `codex app-server`** over JSON-RPC/WebSocket; the CLI owns and self-refreshes its OAuth (`~/.codex/auth.json`) exactly like an interactive `codex` session | **No** — OmniRoute never replays a token to the API                   |

Because `codex-app-server` never replays a token, it does not carry the
session-replay usage caveat. It does require a **Codex CLI reachable at the
configured app-server URL**, and that CLI must be **signed in**.

---

## 1. Architecture

```
┌─ OmniRoute app ─────────────────┐        ┌─ codex-app-server sidecar ─────────┐
│  CodexAppServerExecutor          │  WS    │  codex app-server                   │
│  ws://codex-app-server:1456 ─────┼───────▶│  --listen ws://0.0.0.0:1456         │
│  (+ capability token)            │  JSON  │  --ws-auth capability-token         │
│                                  │  RPC   │  self-manages OpenAI OAuth          │
└──────────────────────────────────┘        │  (~/.codex/auth.json, auto-refresh) │
        │ shares (compose volumes)           └─────────────────────────────────────┘
        ▼
  codex-appserver-token   → the WS capability token (both mount it)
  codex-appserver-home    → ~/.codex (auth.json written by the dashboard,
                             read by the sidecar's codex app-server)
```

- The sidecar listens **only** on the internal compose network
  (`ws://codex-app-server:1456`) behind a capability token. It is **never**
  published to the host or internet.
- The sidecar uses `omniroute:cli-no-docker`, built from the `runner-cli-no-docker`
  target, which includes the Codex CLI.

## 2. Bring it up

```bash
# Start the stack WITH the codex app-server sidecar profile:
docker compose --profile base --profile codex-app-server up -d
# (podman: podman compose --profile base --profile codex-app-server up -d)
```

The sidecar mints its WS capability token on first boot (into the shared
`codex-appserver-token` volume) and the app reads the same token via
`OMNIROUTE_CODEX_APPSERVER_WS_TOKEN_FILE`. No manual token wiring needed.

## 3. Connect + sign in

1. In the dashboard, add a connection for **OpenAI Codex (App-Server)**. No API
   key or token is required (it's a no-auth provider — the sidecar owns auth).
2. If the sidecar's Codex CLI is **not yet signed in**, the connection health
   check reports _"running but not signed in"_ (not a red auth error). Use
   **Sign in with ChatGPT**: this runs the standard Codex device-OAuth in your
   browser and then writes `~/.codex/auth.json` into the shared volume via
   **Apply auth** (the same one login serves both the `codex` and
   `codex-app-server` providers).
3. Run the connection test after signing in. It requires `/readyz` to return
   HTTP 200 and OmniRoute's WebSocket transport to be available. It probes
   `account/read` and reports a sign-in requirement if the CLI is known to be
   logged out. An inconclusive account probe can still leave the test green.

The dashboard never clobbers a healthy existing `~/.codex/auth.json` — it writes
only when the file is absent or its token is stale (a backup is always taken).

### Account usage and credits

Open **Usage → Provider Limits** to see the signed-in Codex App Server account's
usage windows, paid credit balance, and banked reset credits when provided by
Codex. This also works for Codex connections explicitly configured to use the
App Server transport. Sign in to the dashboard, then select and confirm a banked
credit in the credit picker to reset the App Server account's usage limits. API
clients need a management credential to list or redeem banked credits. App Server versions or accounts that omit reset-credit details
may show a count without offering a reset.

A confirmed reset does not clear OmniRoute's local quota cooldown for the connection by
default: the cooldown runs to its end. Turn on the `CODEX_APP_SERVER_RESET_RELEASES_COOLDOWN`
feature flag to clear it, and the connection's Codex quota-family model lock, as soon as a fresh
reading from the same daemon and account reports that ordinary usage is allowed again.

### Commands run by Codex itself

By default Codex does not run commands on the app-server host: OmniRoute starts every thread without
an execution environment, so Codex cannot run its own commands, edit files or open images there. The
tools of your client work as usual. This needs Codex CLI 0.125.0 or newer on the app-server. An
older CLI ignores the setting and keeps its own tools available. The setting does not control MCP
servers that you add to the app-server's own `config.toml`.

To let Codex run commands there, set `OMNIROUTE_CODEX_APPSERVER_ALLOW_COMMANDS=true`, or
`codexAppServerAllowCommands: "true"` in the connection's `providerSpecificData`. Every client that
can use this provider can then have commands run, so run the app-server as a user that can read only
what those commands need.

`OMNIROUTE_CODEX_APPSERVER_SANDBOX` (or `codexAppServerSandbox`) sets the limits of those commands.
It does not turn them on or off:

| Value                         | What commands can do                                                                                            |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `read-only`                   | Read every file that the app-server user can read. Write nothing.                                               |
| `workspace-write` _(default)_ | The same reads, and write in the working directory (`OMNIROUTE_CODEX_APPSERVER_CWD`) and temporary directories. |
| `danger-full-access`          | No sandbox.                                                                                                     |

Threads are ephemeral: Codex does not save them on the app-server's disk, so `codex resume` does not
find them. Threads saved by an earlier OmniRoute version stay on that disk.

### Persistent mode

Send `persistent_mode: true` (or `reasoning.effort: "persistent"`) to `POST /v1/responses` to let a
turn run for up to 24 hours. The app-server must run Codex CLI 0.178.0 or newer, be signed in, and
list `persistent` among the model's supported efforts. Otherwise the request fails with a
`persistent_*` error code before the turn starts.

Send the request with `stream: true`. A non-streaming request with `background: true` fails with 502
while the turn keeps running, and a running turn cannot be read, cancelled or steered by id yet. See
[Background and Persistent responses](../reference/API_REFERENCE.md#background-and-persistent-responses).

## 4. Deployment scenarios

- **Operator with an already-authenticated Codex CLI** — mount your host
  `~/.codex` into the sidecar (`codex-appserver-home`) and skip the sign-in step.
- **Public user, no codex installed locally** — irrelevant: the sidecar has the
  CLI. The user only authenticates through the dashboard.
- **Bare-metal OmniRoute (no sidecar, host codex)** — point
  `OMNIROUTE_CODEX_APPSERVER_WS` at your own `codex app-server` and ensure the
  host codex is signed in; the "codex not installed" hint appears if the binary
  is missing.

### Recover when a newer model fails

First identify the transport on the affected connection. A local Codex CLI
configured to send requests to OmniRoute is a **client**; check its version on
the machine where you launch it. The `codex-app-server` provider (or a `codex`
connection using the app-server transport) instead uses the CLI behind the
configured app-server URL. Check that runtime, not a different `codex` on
your workstation or in the OmniRoute app container. A plain `codex`
connection using HTTP or Responses WebSocket does not use a host CLI for
upstream requests.

- **Shipped Compose sidecar:** from the Compose project directory, check the
  CLI installed in the sidecar:

  ```bash
  docker compose --profile base --profile codex-app-server exec -T codex-app-server codex --version
  ```

- **Your own app-server:** run `codex --version` on its host under the same
  user and environment that launches the service. If its launch command uses
  an explicit executable path, run that executable with `--version` instead.

If you confirm the runtime is outdated, update it through its existing
installation method. The shipped sidecar inherits the exact `@openai/codex`
pin from the [Dockerfile](../../Dockerfile), so rebuilding the same source
keeps the same CLI version. Recreate the sidecar from a compatible image
that already contains the newer CLI, or rebuild from source with a newer pin
before recreating it. For a host installation, restart the app-server
service after updating the executable. Recheck the version, test the same
OmniRoute connection, and retry the same model.

A green connection test confirms readiness, not necessarily sign-in or model
access. If the same model still fails, verify that the CLI is signed in and
that the model is available to that connection and account before assuming
the CLI is outdated.

## 5. Residential / UDP egress (operator extra, not shipped)

The generic sidecar above egresses over the container's normal network. An
operator who needs Codex traffic to egress via a **residential exit** (e.g. a TUN
tailscale sidecar carrying TCP + UDP/QUIC) runs that as a separate compose
override; it is intentionally **not** part of the shipped `codex-app-server`
profile. See the internal operations runbook for that setup.
