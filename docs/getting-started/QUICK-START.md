---
title: "Quick Start: Get OmniRoute Running in 3 Minutes"
version: 3.8.50
lastUpdated: 2026-08-06
---

# Quick Start: Get OmniRoute Running in 3 Minutes

> **TL;DR**: Install → Connect an eligible provider → Point your IDE to OmniRoute. Done.

---

## Step 1: Install OmniRoute

Choose the option that fits your device. For a phone, see [On a phone](#on-a-phone).

### Option A: npm (Recommended)

Check your Node.js version first:

```bash
node --version
```

OmniRoute needs Node.js 22.22.2 or later in the 22.x line, or 24.x, 25.x or 26.x. If the command is missing or shows another version, [install Node.js](https://nodejs.org/en/download) and open a new terminal. Then run:

```bash
npm install -g --ignore-scripts --include=optional omniroute
```

The first install downloads many packages and can take several minutes. It is done when npm prints `added <N> packages`.

The flags skip package install scripts and keep the prebuilt native files. npm may print `ERESOLVE` and `deprecated` warnings, which [are harmless](../guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).

If the install stops or the command does not run:

- **Windows, "running scripts is disabled on this system":** PowerShell is blocking npm. [Use Command Prompt](../guides/TROUBLESHOOTING.md#powershell-says-running-scripts-is-disabled-on-this-system) (`cmd`) instead.
- **Windows, "omniroute is not recognized":** follow [these steps](../guides/TROUBLESHOOTING.md#windows-omniroute-is-not-recognized).
- **macOS or Linux, `EACCES`:** your user cannot write to npm's global folder. npm explains [how to fix it](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally).

### Option B: Docker

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

The `-v` option keeps your data in a Docker volume. Without it, you lose the data when you recreate the container. With `127.0.0.1`, only this computer can open it directly. To use another device, see [On a phone](#on-a-phone).

`:latest` is the highest **published** stable SemVer. It does **not** track git `main`. Pin `cheaperinference/omniroute:X.Y.Z` for GitOps. See [Image Tags / Release Channels](../guides/DOCKER_GUIDE.md#release-channels).

### Option C: Desktop App

Download the installer from the [latest release](https://github.com/cheaper-inference/OmniRoute/releases/latest): `.exe` for Windows, `.dmg` for macOS, or `.AppImage` or `.deb` for Linux. The app runs its own server, so it does not need Node.js.

The Windows installer is not code-signed, so Windows or your antivirus may warn about it. See [Antivirus False Positives](../guides/TROUBLESHOOTING.md#antivirus-false-positives).

### Option D: From Source

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm install
npm run dev
```

### On a phone

OmniRoute has no separate phone app. What you can do depends on the phone:

- **Android:** run the server on the phone itself with Termux. Follow the [Termux guide](../guides/TERMUX_GUIDE.md).
- **iPhone or iPad:** run the server on another machine, such as a computer or a VPS. Open its HTTPS address in Safari and choose **Share** → **Add to Home Screen**. The [PWA guide](../guides/PWA_GUIDE.md) has the steps for iOS and for Android.

If the server is on your computer, a [tunnel](../ops/TUNNELS_GUIDE.md) gives it an HTTPS address that the phone can open. Before you open one, set a dashboard password and [require API keys](./SELF_HOST_GUIDE.md#exposing-beyond-localhost). The address of a Cloudflare Quick Tunnel changes on every restart, so a home screen shortcut to it stops working.

---

## Step 2: Start OmniRoute

If you installed with npm, run:

```bash
omniroute
```

OmniRoute starts at `http://localhost:20128`. The dashboard opens automatically.

The desktop app starts the server when you open it. With Docker or from source, the server is already running, so open `http://localhost:20128` in your browser.

With Docker, the setup wizard asks for a one-time **Bootstrap token** after you choose a password. Show the container log and copy the token from the end of the last `[BOOTSTRAP]` line. The token changes when the container restarts, so older lines no longer work:

```bash
docker logs omniroute
```

On macOS and Linux, `docker logs omniroute | grep BOOTSTRAP` shows only those lines.

---

## Step 3: Connect an Eligible Provider

Choose a provider whose terms and quota fit your needs. In **Dashboard → Providers**, connect your own account or API key, then test the connection. Free access and keyless availability are not guaranteed.

`auto` excludes providers marked `tos: avoid`, including Kiro, by default. Connecting an account does not change that policy. The opt-in in **Dashboard → Combos** applies to all auto combos. Review the [Free Tiers Guide](./FREE-TIERS-GUIDE.md) before choosing a provider.

---

## Step 4: Verify It Works

From [API Keys](http://localhost:20128/dashboard/api-manager), create a new key. Store this key since it will not appear again. Do note that this key is for tools to access OmniRoute, not to access upstream providers.

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_KEY"
```

You should see your connected models listed.

---

## Step 5: Point Your IDE or CLI to OmniRoute

In your IDE or CLI tool, set:

```
Base URL: http://localhost:20128/v1
API Key:  [the key you created in Step 4 (Dashboard → API Keys)]
Model:    auto
```

That's it! Your IDE now uses OmniRoute with automatic provider selection.

### IDE Example: VSCode/Continue.dev

1. In VSCode, install the [Continue.dev](https://marketplace.visualstudio.com/items?itemName=Continue.continue) extension.
2. Update your `~/.continue/config.yaml` to add the following lines:

```
  - name: OmniRoute - Auto
    provider: openai
    model: auto
    apiBase: http://localhost:20128/v1
    apiKey: <YOUR_KEY>
```

3. In the Continue.dev chat pane, select `OmniRoute - Auto` and you will make requests to OmniRoute.
4. (Optional) Exercise for the reader - have your IDE update the `config.yaml` with all the other prebuilt configurations 😊

### CLI Example: Codex CLI

1. In your operating system, set the environment variable persistently.
   For macOS/Linux (add to your `~/.bashrc` or `~/.zshrc`):

```bash
export OMNIROUTE_API_KEY="<YOUR_KEY>"
```

For Windows (Command Prompt):

```
setx OMNIROUTE_API_KEY <YOUR_KEY>
```

2. Now let's launch Codex, but configured for OmniRoute. Run:

```
omniroute launch-codex --model auto
```

You can do this manually via `codex` and command line parameters to specify endpoint and api key, but with the above command, OmniRoute takes care of everything for you.

The same one-command launch works for other CLIs via the generic launcher — `omniroute run <target>` supports `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, and `gemini` (see [CLI Integrations](../guides/CLI-INTEGRATIONS.md)).

3. The CLI should be sending requests to OmniRoute now.

### Confirm your tool is routing to OmniRoute

You can see the details of the request by clicking [Monitoring/Logs](http://localhost:20128/dashboard/logs) from the left sidebar. Clicking through shows you more details. As a side note, you can see what info gets sent up from your favorite harness. This is helpful from an educational and debugging perspective.

---

## What's Next?

- **[Auto-Combo Guide](./AUTO-COMBO-GUIDE.md)** — Let OmniRoute pick the best AI for you
- **[Providers Guide](./PROVIDERS-GUIDE.md)** — Connect more providers (free and paid)
- **[Free Tiers Guide](./FREE-TIERS-GUIDE.md)** — Review provider terms and free-tier limits
- **[Troubleshooting](../guides/TROUBLESHOOTING.md)** — Fix common issues

---

## Common Questions

### "Do I need an API key?"

The OmniRoute API key authenticates your tools. Upstream credentials depend on the provider: some require an API key or account login. Free access is not guaranteed.

### "What is `auto`?"

`auto` tells OmniRoute to automatically pick the best provider for each request. It considers speed, cost, quality, and availability. See the [Auto-Combo Guide](./AUTO-COMBO-GUIDE.md) for details.

### "How much does it cost?"

OmniRoute itself is **free and open-source**. You only pay for the providers you use. Many providers have free tiers — see the [Free Tiers Guide](./FREE-TIERS-GUIDE.md).

### "Can I use it with Claude Code / Cursor / Copilot?"

**Yes!** OmniRoute works with any tool that supports OpenAI format. Just set the base URL to `http://localhost:20128/v1`. See the [CLI Tools Guide](../reference/CLI-TOOLS.md) for specific setup instructions.

### "I forgot the dashboard password. What now?"

Set a new one from the terminal. The steps for npm, Docker and the desktop app are in [Forgot the Dashboard Password](../guides/TROUBLESHOOTING.md#forgot-the-dashboard-password).

### "What if a provider goes down?"

OmniRoute automatically skips failed providers and tries the next one. You don't need to do anything. See the [Auto-Combo Guide](./AUTO-COMBO-GUIDE.md) for details.

---

## Need Help?

- **[Troubleshooting](../guides/TROUBLESHOOTING.md)** — Common issues and fixes
- **[Discord](https://discord.gg/U47eFqAXCn)** — Community support
- **[GitHub Issues](https://github.com/cheaper-inference/OmniRoute/issues)** — Report bugs
