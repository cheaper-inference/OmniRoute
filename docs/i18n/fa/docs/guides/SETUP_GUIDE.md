# 📖 Setup Guide — OmniRoute (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> مرجع کامل راهاندازی OmniRoute. برای نسخه سریع، به [شروع سریع در README](../README.md#-quick-start) مراجعه کنید.

## فهرست مطالب

- [روش های نصب](#install-methods)
- [پیکربندی ابزار CLI](#cli-tool-configuration)
- [راه اندازی پروتکل (MCP + A2A)](#protocol-setup-mcp--a2a)
- [پیکربندی تایم اوت](#timeout-configuration)
- [حالت Split-Port](#split-port-mode)
- [Linux خالی (xbps-src)](#void-linux-xbps-src-template)
- [به روز رسانی](#updating)
- [در حال حذف نصب](#uninstalling)

---

<a id="install-methods"></a>

## روش های نصب

### npm (توصیه می شود)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

داشبورد در `http://localhost:20128` باز می شود و API پایه URL `http://localhost:20128/v1` است.

> **کاربران npm:** دستور اسکریپت های نصب بسته را به صورت عمدی پرش می کند. بسته ها از قبل فایل های بومی از پیش ساخته شده را حمل می کنند. برای نحوه بررسی آنها، [npm install-scripts blocked را](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) ببینید.

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **کاربران pnpm:** پرچم `--allow-build` برای فعال کردن اسکریپت های ساخت بومی برای `better-sqlite3` و `@swc/core` مورد نیاز است. دستور `pnpm approve-builds -g` برای نصب های جهانی در pnpm v11 پشتیبانی نمی شود.

### قوس Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

[بسته AUR](https://aur.archlinux.org/packages/omniroute-bin) OmniRoute را نصب می کند و یک سرویس کاربر systemd ارائه می دهد.

### از منبع

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **یادداشت Windows :** بهطور پیشفرض، OmniRoute زمانی از `%APPDATA%\omniroute` استفاده میکند که فهرست `%USERPROFILE%\.omniroute` قدیمی موجود نباشد. `DATA_DIR` برای انتخاب یک مکان دایرکتوری داده متفاوت تنظیم کنید.

<!-- -->

> **توجه:** `npm install` در اولین اجرا `.env` از `.env.example` به طور خودکار تولید می کند. نصبهای بعدی یک `.env` موجود را بازنویسی نمیکنند، بنابراین سفارشیسازیها حفظ میشوند. برای seed مجدد، قبل از اجرای مجدد، `.env` را حذف کنید.

### Docker

[راهنمای Docker را](./DOCKER_GUIDE.md) برای راه اندازی کامل Docker از جمله Compose profiles و Caddy HTTPS ببینید.

### برنامه دسکتاپ (Electron)

OmniRoute یک لفاف رومیزی ساخته شده بر روی Electron 41 + electron-builder 26.10 ارسال می کند. اسکریپت های موجود (ریشه فضای کاری):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

نسخه های نصب کننده دسکتاپ به نسخه های GitHub پیوست شده است. برای غواصی عمیق Electron (امضا، پل IPC، توزیع)، به [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado em fase posterior)_ مراجعه کنید.

### سرور هدلس (CI/automation)

برای تنظیمات بدون مراقبت (Docker، Kubernetes، CI)، استفاده کنید:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

همراه با env vars (`INITIAL_PASSWORD`، `OMNIROUTE_WS_BRIDGE_SECRET`، و غیره)، این به شما امکان میدهد یک نمونه OmniRoute را کاملاً قابل اسکریپت بچرخانید.

### گزینه های CLI

| فرمان                   | توضیحات                                                       |
| ----------------------- | ------------------------------------------------------------- |
| `omniroute`             | راه اندازی سرور (`PORT=20128`، API و داشبورد در همان پورت)    |
| `omniroute setup`       | هدایت CLI برای رمز عبور و ارائه دهنده اول                     |
| `omniroute doctor`      | بدون راه اندازی سرور، بررسی های سلامت محلی را اجرا کنید       |
| `omniroute providers`   | ارائه دهندگان CLI را کشف، فهرست، تأیید و آزمایش کنید          |
| `omniroute config`      | پیکربندی ابزار CLI لیست —، دریافت، تنظیم، تأیید تنظیمات       |
| `omniroute status`      | داشبورد وضعیت آفلاین نسخه —، DB، ابزار، پیکربندی              |
| `omniroute logs`        | گزارشهای استفاده جریانی از API (از `--follow` پشتیبانی میکند) |
| `omniroute update`      | به روز رسانی OmniRoute را بررسی یا اعمال کنید                 |
| `omniroute provider`    | مدیریت اتصالات ارائه دهنده — add، لیست، حذف، آزمایش، پیش فرض  |
| `omniroute --port 3000` | پورت canonical/API را روی 3000 تنظیم کنید                     |
| `omniroute --mcp`       | راه اندازی سرور MCP (stdio transport)                         |
| `omniroute --no-open`   | مرورگر را به صورت خودکار باز نکنید                            |
| `omniroute --help`      | نشان دادن کمک                                                 |

تنظیم هدلس را می توان با پرچم ها یا متغیرهای محیطی اسکریپت کرد:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

بدون باز کردن داشبورد، عیبیابی محلی را اجرا کنید:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

ارائه دهندگان را از SSH یا اسکریپت ها بدون باز کردن داشبورد مدیریت کنید:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## پیکربندی ابزار CLI

### 1) ارائه دهندگان را متصل کنید و کلید API را ایجاد کنید

1. داشبورد → `Providers` را باز کنید و حداقل یک ارائه دهنده (کلید OAuth یا API ) را وصل کنید.
2. داشبورد → `Endpoints` را باز کنید و یک کلید API ایجاد کنید.
3. (اختیاری) داشبورد → `Combos` را باز کنید و زنجیره بازگشتی خود را تنظیم کنید.

### 2) به ابزار کدنویسی خود اشاره کنید

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

اگر ویرایشگر شما نمی تواند `Authorization: Bearer ...` ارسال کند، به جای آن از پایه سازگاری توکن شده استفاده کنید:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

گزارش درخواست و سابقه استفاده این مسیرها را با `[redacted]` به جای کلید ذخیره می کند. یک پروکسی معکوس یا یک گزارش دسترسی در جلوی OmniRoute همچنان URL کامل را میبیند، بنابراین هر زمان که ویرایشگر بتواند آن را ارسال کند، سرصفحه `Authorization` را ترجیح دهید.

با Claude Code، Codex CLI، Cursor، Cline، OpenClaw، OpenCode و SDKs سازگار با OpenAI کار میکند.

#### پیکربندی خودکار با `setup-*`

به جای چسباندن URL و کلید پایه با دست، به OmniRoute اجازه دهید پیکربندی هر ابزار را از کاتالوگ مدل زنده بنویسد. یک دستور در هر ابزار:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

هر کدام `--remote <url> --api-key <key>` برای پیکربندی یک ابزار محلی در برابر a می پذیرد** از راه دور** OmniRoute، به علاوه `--dry-run` برای پیش نمایش. برای راهاندازی یک CLI با env مناسب و بدون پیکربندی نوشته شده، از لانچر عمومی `omniroute run <target>` استفاده کنید (claude, codex, aider, goose, opencode, qwen, gemini). پرتابگرهای قدیمی `omniroute launch` (Claude Code) و `omniroute launch-codex` (Codex) در دسترس هستند.

برای جدول کامل (آنچه که هر فرمان می نویسد، هر پرچم، قراردادهای محلی در مقابل راه دور، URL-base-URL `/v1` ) را ببینید.** [CLI](./CLI-INTEGRATIONS.md)** .

برای پیکربندی دقیق هر ابزار (Claude Code، Codex CLI، Cursor، Cline، OpenClaw، کیلو کد، Copilot، و بیشتر)، به بخش اختصاصی مراجعه کنید.** [راهنمای ابزار CLI](../reference/CLI-TOOLS.md)** .

---

## راه اندازی پروتکل (MCP + A2A)

### راه اندازی MCP (پروتکل بافت مدل)

حمل و نقل MCP را در حالت stdio شروع کنید:

```bash
omniroute --mcp
```

جریان اعتبارسنجی توصیه شده:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### پیکربندی مشتری MCP

**Claude Code:**

Claude Code از طریق HTTP متصل می شود، که `omniroute --mcp` (stdio) شروع نمی شود. انتقال HTTP به طور پیش فرض خاموش است: ابتدا آن را در سرور در حال اجرا فعال کنید. هنگامی که ورود به داشبورد فعال است، یک درخواست بدون اعتبار `401` دریافت میکند، بنابراین یک کلید API که `mcp:connect` (یا `manage`) را نگه میدارد، ارسال کنید. یک کلید بدون `manage`/`admin` نیز به محدوده هر ابزار نیاز دارد (به [MCP Server → MCP toolscopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes) مراجعه کنید).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

به تنظیمات MCP خود اضافه کنید (stdio، با کلید تا تماس گیرنده یک اصل داشته باشد):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

یا وقتی `mcpTransport` `streamable-http` است (آن را روی `/dashboard/mcp` یا با `omniroute mcp enable --transport streamable-http` تنظیم کنید)، ورودی سرور MCP راه دور مشتری را روی `http://localhost:20128/api/mcp/stream` قرار دهید.

کلید به صورت `Authorization: Bearer <api-key>` حرکت می کند (به [MCP Server → دسترسی از راه دور](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) برای میزبان های راه دور مراجعه کنید؛ یک کلید راه دور `mcp:connect` به علاوه حوزه های read/write آن نیاز دارد).

**Full MCP documentation:** [MCP Server README](../../open-sse/mcp-server/README.md) — tools, IDE configs, Python/TS/Go clients. Operator reference for the compression CCR/dedup tools (markers, prerequisites, per-tool scopes, retrieval pagination, diagnostics): [Compression Engines → Prerequisites / operator guide](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### راه اندازی A2A (پروتکل عامل به نماینده)

تأیید کارت نماینده:

```bash
curl http://localhost:20128/.well-known/agent.json
```

ارسال یک کار:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**مستندات کامل A2A :** [سرور A2A README](../../src/lib/a2a/README.md) — JSON-RPC 2.0، مهارت ها، جریان، چرخه عمر کار.

---

## پیکربندی تایم اوت

### تایم اوت های اولیه

برای بیشتر استقرارها، فقط به این دو متغیر نیاز دارید:

| متغیر                    | پیش فرض                               | هدف                                                                                                                                   |
| ------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                              | خط پایه مشترک برای مهلت زمانی پاسخ-شروع بالادست، مهلت زمانی پنهان Undici، درخواستهای اثر انگشت TLS، و مهلت زمانی پل API request/proxy |
| `STREAM_IDLE_TIMEOUT_MS` | `REQUEST_TIMEOUT_MS` را به ارث می برد | حداکثر فاصله بین تکه های جریان قبل از اینکه OmniRoute جریان SSE را لغو کند                                                            |

سازگاری به عقب حفظ میشود: `FETCH_TIMEOUT_MS`، `API_BRIDGE_PROXY_TIMEOUT_MS`، و سایر متغیرهای زمانبندی هر لایه هنوز کار میکنند و خط پایه مشترک را لغو میکنند.

### یادداشت های خاص ارائه دهنده

برای بالادستیهای سازگار با Claude Code(`anthropic-compatible-cc-*`)، OmniRoute سرصفحه `X-Stainless-Timeout` خروجی را از مهلت زمانی واکشی حلشده استخراج میکند، بنابراین زمانبندیهای خواندن سمت ارائهدهنده با پیکربندی env شما همسو میشوند.

برای پراکسیهای معکوس سازگار با Claude Code شخص ثالث، OmniRoute مجموعه `anthropic-beta` پیشفرض را محافظهکار نگه میدارد و وقتی `Client Cache Control` روی `Auto` باقی میماند، فقط نشانگرهای `cache_control` ارائهشده توسط مشتری را ارسال میکند. تنها زمانی که بالادست به طور خاص به جریانهای تفکر Claude ویرایششده نیاز دارد، کلید «Enable redact-thinking beta» را برای هر اتصال فعال کنید.

### لغو مهلت زمانی پیشرفته

| متغیر                                    | پیش فرض                                           | هدف                                                                             |
| ---------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | `REQUEST_TIMEOUT_MS` را به ارث می برد             | تا زمانی که سرصفحههای پاسخ برسند، از مهلت زمانی شروع پاسخ بالادست استفاده میشود |
| `FETCH_HEADERS_TIMEOUT_MS`               | `FETCH_TIMEOUT_MS` را به ارث می برد               | محدودیت زمانی Undici برای دریافت هدرهای پاسخ بالادستی                           |
| `FETCH_BODY_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS` را به ارث می برد               | محدودیت زمانی Undici بین تکههای بدن بالادست (`0` آن را غیرفعال میکند)           |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                           | وقفه اتصال Undici TCP                                                           |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                            | مهلت زمانی سوکت نگه داشتن زنده در حالت بیکار Undici                             |
| `TLS_CLIENT_TIMEOUT_MS`                  | `FETCH_TIMEOUT_MS` را به ارث می برد               | مهلت زمانی برای درخواستهای اثر انگشت TLS که از طریق `wreq-js` انجام میشود       |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | `REQUEST_TIMEOUT_MS` یا `600000` را به ارث می برد | مهلت زمانی برای ارسال پروکسی `/v1` از درگاه API به درگاه داشبورد                |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)`        | زمان درخواست ورودی در سرور API bridge                                           |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                           | مهلت زمانی هدر ورودی در سرور API bridge                                         |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                            | مهلت زمانی نگه داشتن زنده در سرور پل API                                        |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                               | پایان زمان عدم فعالیت سوکت در سرور API bridge (`0` آن را غیرفعال می کند)        |

> **توجه:** برای درخواستهای پخش، `FETCH_TIMEOUT_MS` فقط راهاندازی اتصال / انتظار برای اولین پاسخ بالادستی را پوشش میدهد. پس از فعال شدن جریان، OmniRoute فقط در حالت توقف واقعی (`STREAM_IDLE_TIMEOUT_MS`) یا عدم فعالیت بدنه Undici (`FETCH_BODY_TIMEOUT_MS`) متوقف میشود.

### سازگاری معکوس پروکسی

اگر OmniRoute پشت Nginx، Caddy، Cloudflare یا یک پراکسی معکوس دیگر اجرا میکنید، مطمئن شوید که زمانهای زمانی پراکسی نیز بالاتر از زمانبندی OmniRoute stream/fetch شما باشد.

یک پروکسی همچنین اتصالی را که برای مدت طولانی بی صدا می ماند قطع می کند. مدت زمانی که یک پاسخ بی صدا می ماند بستگی به نوع آن دارد:

- الف** جریان** ساکت نیست OmniRoute هر 15 ثانیه یک ضربان قلب ارسال می کند (`SSE_HEARTBEAT_INTERVAL_MS`، `0` آن را خاموش می کند). این یک Anthropic `ping`، یک قطعه OpenAI بدون انتخاب (یک تکه خالی در مسیر Gemini )، یا یک رویداد Responses `response.in_progress` است. برای سایر قالبهای جریان، ضربان قلب یک خط نظر `:` است و فقط زمانی ارسال میشود که `OMNIROUTE_SSE_COMMENTS=on`.
- الف** بدون جریان** پاسخ خاموش است تا زمانی که آماده شود. OmniRoute در آن زمان چیزی ارسال نمی کند مگر اینکه `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` را تنظیم کنید. برای `/v1/messages` و `/v1/responses` و `/v1/chat/completions` اعمال می شود.

این سیگنالها هنگامی که یک Bifrost sidecar یا ارائهدهنده تنظیم شده در `OMNIROUTE_SELF_HOSTED_PROVIDERS`، به `/v1/chat/completions` پاسخ میدهد، یا زمانی که Bifrost `/v1/messages` را پخش میکند، اضافه نمیشوند. در آنجا، حد پراکسی را بالاتر از طولانیترین سکوت بالادستی تنظیم کنید.

| محدود کنید                                   | آنچه را که قطع می کند                                        | چه باید کرد                                                                                                                                                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nginx `proxy_read_timeout` (پیشفرض 60 ثانیه) | ارتباطی بدون بایت از OmniRoute برای این مدت طولانی           | جریان ها به دلیل ضربان قلب باز می مانند. برای پاسخهای غیر جریانی، آن را بالاتر از کندترین پاسخ خود قرار دهید یا `OMNIROUTE_NONSTREAM_KEEPALIVE_MS` تنظیم کنید. [راهنمای VM](../ops/VM_DEPLOYMENT_GUIDE.md) از `600s` استفاده می کند.                   |
| Cloudflare (خطای 524)                        | اتصال بدون بایت از OmniRoute به مدت 125 ثانیه                | `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000` را تنظیم کنید. پس از آن زمان OmniRoute ابتدا `200` را ارسال می کند. سپس یک خطای دیرهنگام به عنوان بدنه خطای JSON در زیر آن `200` می رسد. فقط مناطق Enterprise می توانند محدودیت را تا 6000 ثانیه افزایش دهند. |
| `requestTimeout` سرور اصلی                   | درخواستی که مشتری پس از 300 ثانیه ارسال آن را تمام نکرده است | هیچی. پیشفرض Node است و OmniRoute آن را روی سرور اصلی تنظیم نمیکند. درخواستی را که کامل است قطع نمی کند و منتظر پاسخ آهسته است. در حالت اسپلیت پورت، پورت API `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` استفاده می کند (جدول بالا).                       |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` به طور پیش فرض خاموش است. برای مشاهده متن کامل به [ENVIRONMENT.md](../reference/ENVIRONMENT.md) مراجعه کنید.

---

## حالت پورتهای مجزا

برای سناریوهای پیشرفته (پروکسی معکوس، شبکهسازی کانتینر)، API و داشبورد را روی پورتهای جداگانه اجرا کنید:

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:       http://localhost:20128/v1
# داشبورد: http://localhost:20129
```

---

## الگوی Void Linux (xbps-src).

برای کاربران Void Linux، می توانید یک بسته بومی با استفاده از `xbps-src` بسازید. این بلوک را به عنوان `srcpkgs/omniroute/template` ذخیره کنید:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## به روز رسانی

این مراحل یک npm install جهانی (`npm install -g omniroute`) را به روز می کنند. دستور `omniroute update` `npm install -g` را اجرا می کند.

1. **از اطلاعات خود نسخه پشتیبان تهیه کنید.** به روز رسانی فقط از فایل های برنامه CLI کپی می کند. پایگاه داده شما را کپی نمی کند.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **نسخه جدید را بررسی کنید.**

   ```bash
   omniroute update --check
   ```

   در صورت بروز بودن کد خروج `0` است. زمانی که نسخه جدیدتر وجود داشته باشد، یا زمانی که آخرین نسخه قابل خواندن نباشد، `1` است.

3. **به روز رسانی را اعمال کنید.**

   ```bash
   omniroute update --apply
   ```

   `--apply` تایید نمی خواهد. به جای آن `--dry-run` اضافه کنید تا دستور install را بدون اجرای آن ببینید. برای به روز رسانی دستی، همان دستوری را که آپدیت اجرا می کند اجرا کنید:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **سرور را مجددا راه اندازی کنید.** یک سرور در حال اجرا نسخه قدیمی را تا زمانی که مجددا راه اندازی شود حفظ می کند.

   ```bash
   omniroute restart
   ```

   اگر سرور را با `--port` راه اندازی کردید، همان `--port` اینجا بدهید. اگر systemd یا pm2 سرور را اجرا می کند، آن را با آن ابزار راه اندازی مجدد کنید.

برای دریافت بازیابی خودکار، پرچم را به خود آپدیت اضافه کنید: `omniroute update --apply --rollback-on-failure`. اگر نسخه جدید شروع نشود، به روز کننده نسخه قبلی و اطلاعات آن را برگرداند. پرچم بهروزرسانیهایی را که قبلاً بدون آن ناموفق بوده است، تعمیر نمیکند. این برای یک npm install جهانی در Linux با یک سرویس شبح کار می کند. [به بازیابی از بهروزرسانی ناموفق](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure) مراجعه کنید.

برای بازیابی یک نسخه پشتیبان از اطلاعات، ابتدا سرور را متوقف کنید. `omniroute restore` از اجرا در زمانی که سرور فعال است امتناع می کند.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## حذف نصب

| فرمان                    | عملکرد                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | برنامهٔ سیستمی را حذف میکند، اما **پایگاه داده و پیکربندیهای شما** را در `~/.omniroute` نگه میدارد. |
| `npm run uninstall:full` | برنامه را حذف میکند و همچنین **تمام پیکربندیها، کلیدها و پایگاههای داده را برای همیشه پاک میکند**. |

> برای مشاهدهٔ دستورالعملهای دقیق حذف نصب برای همهٔ روشها، به [UNINSTALL.md](./UNINSTALL.md) مراجعه کنید.
