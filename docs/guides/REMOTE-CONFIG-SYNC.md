---
title: "Free encrypted remote config sync"
version: 3.8.57
lastUpdated: 2026-12-30
---

# Free encrypted remote config sync

OmniRoute's built-in Cloud Sync requires a premium `CLOUD_URL` relay. **`omniroute sync remote`
is a free alternative**: it stores an AES-256-GCM encrypted backup in storage you already own
(a private GitHub repository or any `rclone` remote) and restores it on another machine.

It runs only when you call it: `push` sends the current configuration and `pull` restores the
last one sent. Nothing is sent or restored in the background.

## What it syncs

The remote bundle is a consistent SQLite snapshot from `GET /api/db-backups/export?portable=true`,
so it includes provider connections, credentials, combos, routing settings, dashboard API keys and
memory. The `portable=true` flag empties the high-volume `usage_history` and `call_logs` tables
in the exported copy, which keeps the bundle small. Every other table is kept, including the ones
that can hold request data, such as `proxy_logs` and `semantic_cache`. The dashboard's database
export calls the same route without the flag and still downloads those two tables.

Nothing is written to the remote in plaintext: the snapshot is encrypted locally with a password
you choose, using scrypt (N = 131072, r = 8, p = 1) for key derivation and AES-256-GCM for
encryption.

## Setup

Run these commands on the computer where the OmniRoute server is running. The export and the
import accept only the local CLI credential or a signed-in dashboard session, so API keys and
remote access tokens are refused.

On the first machine:

```bash
# private GitHub repo (uses the already-authenticated gh CLI)
omniroute sync remote configure --backend github --target owner/repo:omniroute/bundle.json

# or any rclone remote
omniroute sync remote configure --backend rclone --target mydrive:omniroute/bundle.json

omniroute sync remote push          # asks twice for the master password
```

On a new machine, install OmniRoute, give it
[the same encryption key](#the-other-machine-needs-the-same-encryption-key), run the same
`configure` command, then:

```bash
omniroute sync remote pull          # restores the backup
```

The password needs at least 12 characters and is never stored: without it, the backup cannot be
opened. Pass it non-interactively with the `OMNIROUTE_REMOTE_SYNC_PASSWORD` environment variable if
needed. A shorter one is refused there too.

## The other machine needs the same encryption key

Provider keys, OAuth tokens and the other secret fields are encrypted inside the database with
`STORAGE_ENCRYPTION_KEY`. That key is not in the bundle, and the remote sync password does not
replace it. Each install normally generates its own key on first start, so copy it once, before
the first `pull`:

1. On the first machine, read `STORAGE_ENCRYPTION_KEY` from `.env` in the data directory
   (`~/.omniroute` by default), or from `server.env` in the same directory if `.env` does not
   have it. If you set the variable in the environment, use that value: it wins over both files.
2. On the new machine, set the same value in the same way and restart OmniRoute. If that machine
   already had accounts, keep its old value too: the credentials in the snapshot taken before the
   restore can only be read with it.
3. Run `omniroute sync remote pull`.

With a different key the restore still finishes, but the server cannot read the restored
credentials until you set the right key and restart, or sign in to each account again.

Copy the key over a private channel. Do not store it next to the bundle.

## What a push and a pull replace

- **`push`** replaces the remote bundle with the current configuration of that machine. Changes
  from two machines are not merged: the last push wins.
- **`pull`** replaces the whole local database, including the dashboard password. Before the import
  it saves a complete local snapshot (history included) to `backups/` in the data directory. The
  restored bundle has no `usage_history` or `call_logs` rows, so after a pull the previous local
  history exists only in that snapshot.

## Storage requirements

- **github**: `gh auth login` must be done, with write access to a private repository (not
  internal). The backup holds every stored credential, so `configure` and every `push` ask GitHub
  about the repository first, and stop when it is not private or when the answer cannot be read.
  Each push is a commit, so older encrypted bundles stay in the repository history. Changing the
  password does not protect them, and making the repository public later exposes all of them.
- **rclone**: `rclone` must be installed and configured (`rclone config`). OmniRoute cannot tell who
  can read that remote, so check that only you can.

Permissions: the local config file is written with owner-only mode (`0600`); the encrypted
bundle contains only ciphertext.
