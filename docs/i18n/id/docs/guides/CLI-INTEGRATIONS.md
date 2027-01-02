# CLI Integrations (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Untuk manifes bersama yang dapat dieksekusi, lingkungan anak terbatas, dan penyiapan Gemini persisten, lihat [kontrak peluncuran CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute mengirimkan serangkaian perintah `setup-*` yang mengonfigurasi pengkodean CLI (Codex, Claude Code, OpenCode, Cline, …) untuk menggunakan OmniRoute sebagai backend — sehingga alat tersebut berkomunikasi dengan** satu** titik akhir dan OmniRoute merutekan ke penyedia yang tepat dengan fallback otomatis. Perintah pengaturan menggunakan konteks OmniRoute lokal atau jarak jauh Anda yang aktif dan mengonfigurasi alat tersebut** milikmu** mesin. Resep berbasis katalog mengambil model dari server; resep model tunggal menerima `--model` atau meminta model ID. Kunci API direferensikan oleh variabel lingkungan di mana pun alat mendukungnya. Perintah yang bertahan pada file lingkungan alat-lokal tercantum di bawah.

Katalog dan perintah otomatisasi mencakup serangkaian alat yang berbeda:

| Permukaan                      | Menghitung | Apa artinya                                                                  |
| ------------------------------ | ---------- | ---------------------------------------------------------------------------- |
| Katalog alat                   | 39         | Alat dan agen pengkodean terdokumentasi, termasuk integrasi manual dan IDE   |
| `omniroute run <target>`       | 8          | Luncurkan adaptor yang menyediakan titik akhir, kredensial, dan model target |
| `omniroute configure <target>` | 12         | Resep konfigurasi interaktif yang didukung oleh perintah `setup-*`           |
| perintah `setup-*`             | 16         | Perintah pengaturan terdaftar, termasuk pengaturan editor guided/manual      |

Jumlahnya mencerminkan [manifes alat](../../config/cli-tools-manifest.json) dan [registri perintah](../../bin/cli/commands/registry.mjs) pada 17-11-2026. Entri katalog tidak berarti adaptor peluncuran. Lihat [katalog alat CLI](../reference/CLI-TOOLS.md) untuk inventaris lengkap.

Ada juga peluncur generik — `omniroute run <target>` — yang memunculkan `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` atau `omp` dengan env yang tepat disuntikkan, tanpa menulis konfigurasi apa pun sama sekali. Target dan aliasnya berasal dari manifes kanonik `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), dan `omniroute completion` menawarkan kata target turunan manifes yang sama. `omniroute launch <tool>` memulai alat pengkodean yang didukung dengan token sesi per peluncuran dan daftar model yang dibuat dari penyedia yang Anda sambungkan, dan secara otomatis memulai gateway lokal ketika tidak ada yang berjalan (lihat [LAUNCH.md](./LAUNCH.md) ). Peluncur per alat lama — `omniroute launch` tanpa nama alat (Claude Code) dan `omniroute launch-codex` (Codex) — tetap tersedia.

Orientasi penyedia tersedia dari konteks local/remote yang sama. Perintah API-first di bawah ini memisahkan autentikasi manajemen dari kredensial penyedia dan tidak pernah mencetak kredensial dalam output terstruktur:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Untuk skrip, pilih `--credential-stdin` atau `--credential-env`; `--credential` dipertahankan untuk penggunaan lokal yang terkontrol. `providers remove` memerlukan `--yes` pada terminal non-interaktif, dan kelima perintah mengikuti konteks aktif atau opsi `--base-url`/`--api-key` global.

Pemilih penyedia menolak awalan, nama, atau nama penyedia ID yang ambigu; gunakan koneksi penuh ID ketika beberapa koneksi cocok. Perintah membuat dan mengedit membaca kembali koneksi yang disimpan, dan penghapusan memverifikasi bahwa koneksi tersebut tidak lagi dapat dibaca. Impor melewati pasangan provider/name yang ada. Entri yang diimpor tidak dapat mengesampingkan titik akhir manajemen, konteks, atau kredensial manajemen yang diberikan ke CLI.

Untuk pengaturan dasar dua integrasi terkaya yang ditulis tangan satu kali, lihat penjelasan mendalam per alat:

- [konfigurasi Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [konfigurasi Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Mode Jarak Jauh](./REMOTE-MODE.md) — menggerakkan OmniRoute jarak jauh (VPS / Tailnet) dari laptop Anda
- [VS Kode Copilot Obrolan](./VSCODE-COPILOT.md) — ekstensi OmniCopilot ; itu juga dapat menjalankan perintah `setup-*` ini untuk Anda dari dalam editor

---

## meja induk

Setiap perintah menghormati** konteks aktif** (diatur dengan `omniroute connect`, lihat [Mode Jarak Jauh](./REMOTE-MODE.md) ) atau tanda `--remote <url> --api-key <key>` eksplisit. "Lokal vs jarak jauh" di bawah berarti: tanpa tanda, ia menargetkan `http://localhost:20128`; dengan `--remote` (atau konteks jarak jauh yang aktif) ia mengonfigurasi server tersebut sebagai backend dan menulis konfigurasi secara lokal. Resep berbasis katalog juga mengambil model dari server tersebut.

| Memerintah                 | Alat                                | Apa yang ditulisnya                                                                                                                                                                         | Bendera kunci                                                                                                                              | Lokal vs jarak jauh |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                    | `~/.codex/<name>.config.toml` — satu profil per model teks yang kompatibel (`codex --profile <name>`)                                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Keduanya            |
| `omniroute setup-claude`   | Claude Code                         | `~/.claude/profiles/<name>/settings.json` — satu profil per model yang cocok (`CLAUDE_CONFIG_DIR`)                                                                                          | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Keduanya            |
| `omniroute setup-opencode` | OpenCode (kompatibel dengan openai) | `~/.config/opencode/opencode.json` — penyedia `omniroute` dengan setiap model katalog (`opencode -m omniroute/<model>`)                                                                     | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Keduanya            |
| `omniroute setup-cline`    | Cline                               | `~/.cline/data/{globalState,secrets}.json` ( mode CLI ) + mencetak pengaturan ekstensi kode VS                                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Keduanya            |
| `omniroute setup-kilo`     | Kode Kilo                           | `~/.local/share/kilo/auth.json` (CLI) + menggabungkan `kilocode.*` menjadi VS Kode `settings.json` jika ada                                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Keduanya            |
| `omniroute setup-continue` | Lanjutkan / `cn` CLI                | `~/.continue/config.yaml` — model `provider: openai`, kunci melalui `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Keduanya            |
| `omniroute setup-cursor`   | Cursor                              | Tidak ada — yang mencetak langkah-langkah dalam aplikasi (Cursor config buram SQLite)                                                                                                       | `--remote` `--api-key` `--only` `--port`                                                                                                   | Keduanya            |
| `omniroute setup-roo`      | Kode Roo                            | `~/.omniroute/roo-settings.json` (impor dokumen) + menyetel `roo-cline.autoImportSettingsPath` jika kode VS `settings.json` ada                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Keduanya            |
| `omniroute setup-crush`    | Crush                               | penyedia `~/.config/crush/crush.json` — `openai-compat`, kunci melalui `$OMNIROUTE_API_KEY`                                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Keduanya            |
| `omniroute setup-zed`      | Zed                                 | penyedia `~/.config/zed/settings.json` — `openai_compatible.omniroute` ( model berkemampuan alat ≤ 25), kunci melalui `$OMNIROUTE_API_KEY`                                                  | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Keduanya            |
| `omniroute setup-goose`    | Angsa                               | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + mencetak resep env                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute setup-aider`    | Pembantu                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + mencetak resep env                                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute setup-qwen`     | Kode Qwen                           | `~/.qwen/settings.json` — V4 `modelProviders.openai` larik + `OMNIROUTE_API_KEY` di `~/.qwen/.env`                                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Keduanya            |
| `omniroute setup-gemini`   | Gemini CLI ( API Gemini asli)       | pemilihan dan model autentikasi `~/.gemini/settings.json` — ; kunci `~/.gemini/.env` —, root server dan lingkungan Gemini                                                                   | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Keduanya            |
| `omniroute setup-5dive`    | 5dive (armada agen)                 | Tidak ada apa pun di bawah `$HOME` — yang menulis 5dive** profil autentikasi** (`/var/lib/5dive/auth-profiles/<name>/`) melalui `5dive agent auth set`; hanya root, berjalan di host armada | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Keduanya            |
| `omniroute setup-whycodes` | WhyCodes                            | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); jalurnya adalah `$WHYCODES_HOME/config.toml` atau `~/.whycodes/config.toml`                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute setup-omp`      | Ya ampun Pi (`omp`)                 | `~/.omp/agent/models.yml` (`providers.omniroute`, kunci melalui env-var NAME) + opsional `modelRoles` bergabung ke `~/.omp/agent/config.yml`                                                | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Keduanya            |
| `omniroute run <target>`   | Peluncuran runtime (umum)           | Tidak ada — yang menelurkan `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` dengan env dan args yang tepat; Qwen dan Gemini menggunakan rumah isolasi sementara      | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Keduanya            |
| `omniroute launch`         | Claude Code                         | Tidak ada — yang memunculkan `claude` dengan injeksi `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                            | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Keduanya            |
| `omniroute launch <tool>`  | Alat apa pun yang dapat diluncurkan | Tidak ada apa pun di konfigurasi Anda sendiri: konfigurasi per peluncuran di direktori sementara pribadi, token sesi                                                                        | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Keduanya            |
| `omniroute launch-codex`   | OpenAI Codex CLI                    | Tidak ada — yang memunculkan `codex` dengan penyedia `omniroute` yang disuntikkan melalui flag `-c`                                                                                         | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Keduanya            |

Catatan tentang bendera (diverifikasi di sumber perintah):

- `--remote <url>` — menggunakan OmniRoute jarak jauh (mengganti `--port` dan konteks aktif). `--api-key <key>` menyediakan kredensial untuk server tersebut (defaultnya adalah `OMNIROUTE_API_KEY` env var, atau token konteks aktif).
- `--only <patterns>` — substring yang dipisahkan koma; simpan hanya model IDs yang cocok (misalnya `--only glm,kimi`). Tersedia di `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — mencetak persis apa yang akan ditulis tanpa menyentuh sistem file. Tersedia di setiap perintah `setup-*`** kecuali** `setup-cursor` (yang tidak pernah menulis file).
- `--model <id>` — diperlukan (atau dipilih secara interaktif) untuk alat yang tidak memiliki model penemuan otomatis: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Alat-alat tersebut juga menerima `--yes` untuk proses non-interaktif (yang kemudian memerlukan `--model`). `setup-opencode` membutuhkan `--model` untuk menyetel model tingkat atas default. `setup-omp` memiliki model penemuan otomatis, jadi tidak diperlukan tanda: `--model` menyematkan peran `default` dan `--role <name>=<id[:thinking]>` (dapat diulang, atau `--roles-all`) menggabungkan pin per peran menjadi `modelRoles`; nilai `@alias` dikutip dalam YAML tertulis.
- `--model <id>` di `omniroute run` mengikuti kabel manifes per target (`bin/cli/cli-manifest.mjs`):** pembantu** menerima `--model openai/<id>`, dan** kode terbuka** Dan** om** menerima `--model omniroute/<id>` (awalan ditambahkan hanya jika id belum membawanya);** qwen** Dan** Gemini** menerima id kata demi kata;** claude** mendapatkannya melalui `ANTHROPIC_MODEL`,** angsa** melalui `GOOSE_MODEL`,** kenapakode** melalui `-P omniroute -m <id>`, dan** naskah kuno** melalui `-c model_providers.omniroute.*` args.**Qwen adalah satu-satunya target lari yang sangat membutuhkan `--model`** — `omniroute run qwen` tanpa itu keluar dari `2` dengan kesalahan eksplisit.
- `--port <port>` — port OmniRoute lokal ( `20128` default, diabaikan ketika `--remote` disetel). Hadir di semua `setup-*` dan kedua peluncur.
- kode keluar `omniroute run` : kode keluar CLI anak itu sendiri disebarkan kata demi kata; `2` = argumen tidak valid (target tidak didukung, `--model` yang diperlukan tidak ada, penjaga kontainer); `127` = biner target tidak ada di `PATH`; `130`/`143`/`129` ketika peluncuran diakhiri dengan `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = kegagalan peluncuran runtime lainnya.
- Kedua peluncur (`launch`, `launch-codex`) menerima `--profile <name>` untuk memilih profil yang ditulis oleh `setup-claude` / `setup-codex`, ditambah argumen pass-through untuk biner `claude` / `codex` yang mendasarinya.

Pemilih interaktif juga dibagikan oleh resep pengaturan:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` saat ini mendelegasikan ke resep yang diuji untuk `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes`, dan `omp`. Entri katalog khusus IDE, MITM, dan panduan saja tetap mengalir secara eksplisit `setup-*` /manual dan tidak disajikan sebagai target yang dapat diluncurkan.

> `setup-opencode` adalah** ringan yang kompatibel dengan openai** integrasi OpenCode. Ada juga integrasi plugin yang lebih kaya — `omniroute setup opencode` — yang menginstal `@omniroute/opencode-plugin`. Itu adalah perintah yang berbeda; tabel di atas mendokumentasikan `setup-opencode`.
>
> Plugin ini hadir dalam dua paket, satu per OpenCode mayor, karena kedua loader mengharapkan titik masuk yang berbeda: `@omniroute/opencode-plugin` untuk OpenCode v1 dan `@omniroute/opencode-plugin-v2` untuk OpenCode v2. Paket v2 masih baru (`0.1.0`) dan mengikuti kontrak host yang masih berjalan, sehingga paket tersebut membaca bentuk OpenCode seed ke dalam draf katalog daripada mengasumsikannya. Instal dengan menambahkan entri `plugins` ke `opencode.json`; `omniroute setup opencode` masih menginstal paket v1. Opsi dan urutan pencarian kredensial ada dalam paket README.

---

## OpenCode 2.x: pengaturan kompatibilitas model

OpenCode 2.x (dicentang pada 2.4.5) membaca blok `compatibility` opsional pada setiap model. Ini menceritakan OpenCode tentang kekhasan API di balik model itu. `setup-opencode` tidak menulis apa pun. Blok tersebut hanya ada di peta 2.x `providers`. Entri `provider` yang ditulis `setup-opencode` tidak memiliki kolom `compatibility` pada modelnya, jadi tambahkan penyedia kedua dengan id baru, seperti `omniroute-compat`.

| Pengaturan                            | Tetapkan untuk                                                                 | Apa yang OmniRoute lakukan dengannya                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Model berpikir yang perlu dikirim kembali penalarannya, seperti DeepSeek, Kimi | OpenCode mengirimkan kolom penalaran pada setiap pesan asisten sebelumnya. Ini juga mengaktifkan `requireReasoning`, yang OpenCode sudah aktif untuk id model DeepSeek. OmniRoute mempertahankan `reasoning_content` pada putaran panggilan alat sebelumnya untuk penyedia yang membutuhkannya.                                                                                                   |
| `supportsPromptCacheKey: true`        | Model yang upstreamnya menerima `prompt_cache_key`                             | OpenCode kemudian mengirimkan `prompt_cache_key` yang stabil. OmniRoute menyimpan kunci yang dikirim klien alih-alih membuatnya sendiri, menggunakannya sebagai kunci afinitas ketika kombinasi mengurutkan target untuk cache, dan menyimpannya dalam badan format OpenAI. Itu menjatuhkan kunci untuk NVIDIA NIM. Biarkan tidak disetel ketika upstream menolak kolom isi yang tidak diketahui. |

`cacheFormat` tidak berpengaruh pada model Claude yang disajikan oleh OmniRoute dalam mode default. OmniRoute menempatkan titik henti sementara cache-nya sendiri pada permintaan Claude dan menghilangkan penanda `cache_control` yang ditambahkan OpenCode, karena pada target format Claude, ia menyimpan penanda klien hanya untuk Claude Code (dan untuk penanda eksplisit pada target DigitalOcean ). Target yang menerima penanda format OpenAI, seperti model Bedrock dan OpenRouter `anthropic/*`, menyimpan penanda setiap klien.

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

Gunakan id model dari `/v1/models`. Pilih satu dengan `opencode -m omniroute-compat/<model id>`. Lihat [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) untuk mengetahui bagaimana OmniRoute memulihkan alasan yang dijatuhkan klien.

---

## OpenCode 2.x: model Gemini dan penyedia `google`

OmniRoute melayani Gemini menghasilkan API di bawah `/v1beta/models/<model>:generateContent` dan `:streamGenerateContent`. Ia tidak memiliki rute `/v1beta/interactions` : permintaan di sana menjawab `404` dengan kode `unknown_route`.

Di OpenCode 2.x, penyedia `google` dapat menggunakan salah satu dari dua APIs ini. OpenCode mengambil satu dari katalog modelnya, dan `baseURL` yang Anda tetapkan tidak mengubah pilihan itu. Untuk model yang ditandai katalog untuk Interaksi API, penyedia `google` dengan `settings.baseURL` disetel ke OmniRoute memanggil rute yang hilang dan gagal dengan `404`.

Untuk menggunakan model seperti itu, jangan atur `baseURL` dari penyedia `google`. Tambahkan penyedia yang kompatibel dengan OpenAI, dalam bentuk yang sama seperti `omniroute-compat` di bagian atas: paket `@opencode/ai/providers/openai-compatible` dan `baseURL` `http://localhost:20128/v1`. Gunakan id model dari `/v1/models` dan pilih dengan `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` sudah menulis penyedia yang kompatibel dengan OpenAI, jadi tidak ada masalah ini.

---

## Penggunaan lokal

Dengan OmniRoute berjalan di `localhost:20128`, jalankan saja perintah pengaturan untuk alat Anda. Katalog diambil dari server lokal.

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

Luncurkan tanpa menulis konfigurasi apa pun (hanya injeksi env):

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

## Penggunaan jarak jauh

Arahkan perintah pengaturan apa pun ke OmniRoute jarak jauh dengan `--remote` + `--api-key`. Katalog diambil dari remote; konfigurasinya ditulis di mesin lokal Anda.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

Daripada meneruskan `--remote`/`--api-key` setiap saat, login sekali dan biarkan** konteks aktif** menyediakannya secara otomatis:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Lihat [Mode Jarak Jauh](./REMOTE-MODE.md) untuk mengetahui konteks, cakupan, dan manajemen token.

---

## 5 armada agen selam

[5dive](https://5dive.ai) menjalankan armada agen pengkodean yang sudah berjalan lama, masing-masing merupakan unit systemd di bawah pengguna Unix-nya sendiri. Ini bukan pengkodean CLI itu sendiri, jadi tidak ada yang bisa diluncurkan `omniroute run` — `5dive` adalah a** hanya konfigurasi** target.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Kedua bentuk menulis satu 5dive** profil autentikasi** , dan setiap kursi `claude` yang terikat pada profil itu kemudian berbicara dengan OmniRoute. Ada tiga hal khusus untuk target ini:

- **Ini berjalan di host armada, sebagai root.** Kata kerja 5dive bekerja pada unit sistem lokal dan dir milik negara bagian; tidak ada mode jarak jauh. Resepnya dijalankan ulang melalui `sudo` ketika belum di-root (`--no-sudo` mematikannya dan mencetak perintah sebagai gantinya).
- **Titik akhir harus berupa `https://` kecuali jika merupakan loopback.** Kunci API agen menggunakan URL itu pada setiap permintaan, dan 5dive menolak titik akhir teks biasa di luar kotak. Alamat LAN pribadi tidak terkecuali.
- **Pin model setiap kursi mengungguli profilnya.** Profil tersebut membawa `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, tetapi kursi yang masih disematkan ke id model stok gagal pada giliran pertamanya dengan _"Ada masalah dengan model yang dipilih"_. Lewati `--agent <name>` (dapat diulang) untuk menyematkan kursi juga; resep mencetak perintah saat Anda tidak melakukannya.

Kunci API diserahkan ke 5dive** stdin** (`--api-key=-`), sehingga tidak pernah muncul di keluaran `ps`.

Menunjuk profil ke OmniRoute** kombo** alih-alih model tunggal, itulah yang menyebabkan kegagalan penyedia armada: ketika titik akhir utama mengalami penurunan drastis di tengah putaran proses yang dicatat di [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), agen menyelesaikan langkah-langkah yang tersisa pada fallback dan tidak pernah memunculkan pemadaman.

---

## Qoder CLI sebagai penyedia khusus (dengan tangan)

Qoder CLI (`qodercli`) dapat mengirimkan permintaannya ke titik akhir yang kompatibel dengan OpenAI yang Anda deklarasikan sebagai penyedia kustom. Tidak ada perintah `setup-*` dan tidak ada kartu dasbor untuk itu, jadi Anda mengedit sendiri file pengaturannya. Bagian ini tentang Qoder CLI sebagai klien OmniRoute. Penyedia Qoder yang dipanggil OmniRoute dijelaskan dalam [Panduan Penyedia](../getting-started/PROVIDERS-GUIDE.md).

Tambahkan penyedia ke `~/.qoder/settings.json` dan simpan kunci yang sudah ada di sana:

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

Kemudian ekspor kuncinya dan pilih model dengan `-m <provider id>/<model id>`. Tambahkan `-p` untuk proses sekali pakai:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Basis URL.** Gunakan formulir OpenAI dengan `/v1`, seperti di atas. Qoder menambahkan `/chat/completions` ke jalur `baseUrl`. Nilainya harus berupa HTTP(S) URL tanpa kredensial, kueri, atau fragmen.
- **Kunci.** `apiKey` diperlukan, dan klien merekomendasikan referensi lingkungan seperti `$OMNIROUTE_API_KEY` sehingga kuncinya tetap berada di luar file. Kirimkan sebagai token pembawa (`authType: "bearer"`, default).
- **Id penyedia dan kunci model.** Id (`omniroute` di atas) dimulai dengan huruf atau angka dan hanya berisi huruf, angka, titik, garis bawah, dan tanda hubung. `qoder` dan `qwen-subscription` dicadangkan. Qoder membagi nilai `-m` pada `/` pertama : bagian kiri memilih penyedia dan bagian kanan adalah id model, jadi `-m omniroute/glm/glm-5.2` memilih model `glm/glm-5.2`.
- **Jendela konteks.** Model tanpa entri `models` mendapatkan default konservatif klien. Cantumkan setiap model yang Anda gunakan dan atur `contextWindow` ke `context_length` dari `GET /v1/models`.
- **Persyaratan akun.** Qoder memungkinkan model penyedia khusus berjalan hanya untuk akun masuk yang memiliki peralihan fitur `allow_byok` pada level 2 atau lebih tinggi. Akun dan akun layanan lain ditolak sebelum permintaan mencapai OmniRoute. Penyedia khusus juga tidak aktif saat menjalankan `--bare`. Ini dibaca dari sumber klien dan tidak diuji dengan akun live.

---

## Konvensi dasar URL (alat mana yang diinginkan `/v1`)

OmniRoute memperlihatkan permukaan OpenAI di `/v1`, permukaan Anthropic di akar, dan permukaan Gemini asli di `/v1beta`. Setiap integrasi dihubungkan ke bentuk yang diharapkan oleh alatnya (diverifikasi di sumber perintah):

| Integrasi                                                                   | Basis URL ditulis | `/v1`?                                                      |
| --------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                             | akar              | Tidak ada — Cline yang menambahkan `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                               | akar              | Tidak ada — Goose yang menambahkan jalurnya                 |
| `setup-aider` (`OPENAI_API_BASE`)                                           | akar              | Tidak ada — LiteLLM yang menambahkan `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor`  | dengan `/v1`      | Ya                                                          |
| Hancurkan, penyedia `anthropic` buatan tangan (`base_url`)                  | akar              | Tidak ada — Crush yang menambahkan `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)         | dengan `/v1`      | Ya                                                          |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                             | akar              | Tidak ada kode — Claude yang ditambahkan `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)        | dengan `/v1`      | Ya                                                          |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                            | dengan `/v1`      | Ya                                                          |
| `setup-omp` (`providers.omniroute.baseUrl` dalam `~/.omp/agent/models.yml`) | dengan `/v1`      | Ya                                                          |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                     | akar              | Tidak ada — SDK menambahkan `/v1beta/models/…`              |
| `setup-5dive` (`ANTHROPIC_BASE_URL` di profil autentikasi)                  | akar              | Tidak ada kode — Claude yang ditambahkan `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                         | dengan `/v1`      | Ya — WhyCodes memposting `/chat/completions`                |

Catatan Crush: penyedia Crush bertipe `anthropic` (atau `messages`) tidak menghapus `/v1` dari `base_url` nya, jadi basis URL yang diakhiri dengan `/v1` membuat postingan Crush `/v1/v1/messages`. OmniRoute juga melayani jalur ganda itu (ditulis ulang menjadi `/v1/messages`), tetapi root URL adalah bentuk yang bersih. Penyedia `openai-compat` yang ditulis `setup-crush` adalah tipe yang berbeda dan mempertahankan `/v1`.

---

## format Pesan Anthropic untuk penyedia khusus

Cline, jcode dan OpenCode juga dapat berbicara dengan OmniRoute dalam format Pesan Anthropic. Tidak ada perintah `setup-*` yang menulis formulir ini, jadi Anda mengaturnya dengan tangan. Dua aturan mencakup semuanya:

- **Basis URL harus diakhiri dengan `/v1`.** Klien ini menambahkan `/messages` ke basis URL, dan OmniRoute hanya melayani `/v1/messages`. Ia tidak memiliki rute atau penulisan ulang `/messages`, jadi `http://localhost:20128` tanpa `/v1` tidak berfungsi.
- **Kirim kunci OmniRoute sebagai `x-api-key`** bersama dengan tajuk `anthropic-version`. Ketiga klien mengirim keduanya. `Authorization: Bearer` juga diterima.

| Klien            | Di mana mengaturnya                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` dari penyedia `anthropic` (lihat di bawah)             |
| kode j           | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, mode kunci API (login OAuth mengabaikannya) |
| OpenCode 2.4.5   | `options.baseURL` dari penyedia yang menggunakan `@ai-sdk/anthropic` (lihat di bawah)       |

**Cline.** `cline auth` menolak `--baseurl` untuk penyedia `anthropic`, jadi tulis basis URL ke dalam file `settings/providers.json` di direktori data Cline. Simpan penyedia lain yang sudah ada di file:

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

Untuk Cline jalur yang kompatibel dengan OpenAI yang ditulis oleh `setup-cline` tetap menjadi default. Gunakan formulir di atas hanya bila Anda menginginkan format Pesan.

**kode j.** Dalam mode kunci API, jcode memposting ke `$ANTHROPIC_BASE_URL/messages` dengan `x-api-key` dan `anthropic-version`. Tetapkan kunci seperti yang diharapkan jcode untuk kunci Anthropic API (variabel `ANTHROPIC_API_KEY` ) dan letakkan kunci OmniRoute di sana. Jika `ANTHROPIC_AUTH_TOKEN` disetel, jcode menggunakan nilai tersebut dan mengirimkannya sebagai `Authorization: Bearer`.

**OpenCode.** Tambahkan penyedia kedua di sebelah penyedia yang ditulis `setup-opencode`. Simpan referensi `{env:OMNIROUTE_API_KEY}` agar kuncinya tetap berada di luar file:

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

OpenCode menghapus `/` tambahan dari basis URL dan menambahkan `/messages`. Ia tidak menambahkan `/v1`, jadi tulislah sendiri. Pilih model dengan `opencode -m omniroute-anthropic/<model>`.

---

## Terus memperbarui deps asli: `--include=optional`

Saat Anda memperbarui dengan `omniroute update` (setelah mengonfirmasi, atau dengan `--apply`), OmniRoute menjalankan instalasi dengan `--include=optional` yang dimasukkan:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Ini** bukan** bendera yang Anda berikan ke `omniroute update` — itu selalu diterapkan oleh pembaru. Ini menjamin `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stack) bertahan dari pembaruan bahkan jika konfigurasi npm Anda memiliki `omit=optional` yang disetel, yang jika tidak maka secara diam-diam akan menghapus driver SQLite asli dan pengikatan keyring OS. Untuk melihat pratinjau perintah yang tepat tanpa menerapkan:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Bendera `omniroute update` lainnya (diverifikasi dalam sumber): `--check` (keluar 1 jika sudah usang), `--apply` (instal tanpa disuruh), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (lihat di bawah).

### Memulihkan dari pembaruan yang gagal: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (dinonaktifkan secara default) menginstal versi baru dan, jika tidak dapat dibuktikan sehat, mengembalikan versi sebelumnya dan datanya. Tombol pembaruan dasbor melakukan hal yang sama ketika tanda fitur `MANAGED_UPDATE_ROLLBACK_ENABLED` aktif (lihat [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Dengan opsi atau tanda dimatikan, `omniroute update` dan dasbor berperilaku persis seperti sebelumnya.

**Didukung:** npm install global di Linux, berjalan sebagai layanan yang dikelola CLI (`omniroute serve --daemon`, file pid di bawah `DATA_DIR/server/`).** Tidak didukung** (pembaruan terus mengalir hari ini, dengan pesan yang mengatakan alasannya): Docker, Electron, Windows, menginstal dari sumber, supervisor latar depan (`omniroute serve` tanpa `--daemon`), dan layanan yang dijalankan oleh systemd atau pm2. Host yang didukung ditolak sebelum ada perubahan ketika pembaruan terkelola lainnya sedang berjalan atau ketika disk tidak dapat menyimpan snapshot.

Apa fungsinya, secara berurutan:

1. Pra-penerbangan: memeriksa potongan di atas, versi yang diinstal, lingkungan layanan (direktori data, port, no TLS) dan ruang disk kosong.
2. Memulai koordinator terpisah yang berjalan dari salinan di luar pohon paket, karena `npm install -g` menggantikan pohon itu. Dibutuhkan kunci eksklusif dan mencatat statusnya di `DATA_DIR/managed-update/<operation id>/state.json`.
3. Menghentikan layanan, lalu menyalin `DATA_DIR` (tanpa `managed-update/`) dan paket yang diinstal ke direktori operasi tersebut.
4. Berjalan `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, memulai layanan lagi dan menunggu hingga 3 menit untuk kesiapan.
5. Kesiapan berarti suatu proses yang bukan salah satu yang dihentikan, versi target pada disk, dan `/api/health/ping` menjawab 200 (diperiksa SQLite). 200 dari proses lama tidak pernah dihitung.
6. Jika gagal, ia menghentikan kandidat, memindahkan data kandidat dan pohon paket yang gagal ke samping (`candidate-data/` dan `<package>.failed-<id>`; keduanya disimpan untuk diagnosis, tidak pernah dihapus), memulihkan snapshot satu kali, memulai versi sebelumnya dan membuktikan bahwa versi tersebut siap dengan cara yang sama.

Hasilnya adalah salah satu dari `updated`, `rolled-back` (exit 1, versi sebelumnya berjalan kembali), `manual-recovery` (exit 1) atau `unsupported`. Setelah `manual-recovery` snapshot disimpan dan perintah mencetak langkah-langkahnya; singkatnya: jalankan `omniroute stop`, pindahkan konten `DATA_DIR` saat ini ke samping (jangan hapus), salin kembali `DATA_DIR/managed-update/<operation id>/data-snapshot/`, instal ulang versi sebelumnya jika diperlukan (`npm install -g omniroute@<previous>`), lalu `omniroute serve --daemon`. Salinan paket sebelumnya ada di sebelah snapshot data (`previous-package/`). Jika berhasil dan pada rollback yang bersih, salinan snapshot akan dihapus; file status, log, dan artefak kegagalan yang disimpan tetap ada.

Batasan yang perlu diketahui: layanan tidak aktif saat paket ditukar, dan kandidat menjawab lalu lintas nyata selama jendela kesiapannya. Sesi dasbor mengalami pemadaman singkat; halaman menyimpan fase terakhir yang diketahui dan membaca hasil akhir berdasarkan id (`GET /api/system/version?operationId=<id>`, autentikasi manajemen) setelah server kembali.

---

## Google Gemini CLI melalui `omniroute run gemini`

Kontrak diverifikasi terhadap `@google/gemini-cli` 0.50.0: CLI mematuhi
`GOOGLE_GEMINI_BASE_URL` dan mengirimkan `POST /v1beta/models/<model>:generateContent`
(dan `:streamGenerateContent?alt=sse`) ke URL tersebut — persis seperti antarmuka Gemini native
OmniRoute (`/v1beta`). `omniroute run gemini` mengonfigurasinya secara otomatis:

- `GOOGLE_GEMINI_BASE_URL` → Base URL OmniRoute aktif (root, tanpa `/v1`);
- `GEMINI_API_KEY` → kredensial OmniRoute yang telah di-resolve (opsi/env/konteks);
- **`GEMINI_CLI_HOME` terisolasi sementara** yang `.gemini/settings.json`-nya
  memilih autentikasi `gemini-api-key`, sehingga sesi Google OAuth (Code Assist) yang tersimpan
  tidak pernah menimpa peluncuran yang diarahkan ke OmniRoute — dihapus setelah keluar;
- **kebersihan env**: env proses anak dibersihkan dari `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI`, dan `GOOGLE_GENAI_USE_GCA` (yang akan mengalihkan
  autentikasi ke Vertex/Code Assist), serta `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key`
  ditetapkan sebagai perlindungan tambahan — target `run` lainnya mendapat perlakuan yang sama
  untuk variabel konfliknya masing-masing;
- injeksi `--model <id>` dari `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

Perlindungan kepercayaan workspace Gemini tetap berlaku dalam mode headless — teruskan
`--skip-trust` (atau percayai direktori secara interaktif) sendiri; peluncur
sengaja tidak melewatinya. Peluncur ini berbeda dari **pendaftaran ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), yang tetap menjadi
integrasi protokol agen untuk `/dashboard/acp-agents`.

---

## Perbarui Antigravity CLI yang diinstal

Di mesin tempat Anda menjalankan Antigravity CLI, gunakan:

```bash
omniroute runtime update-agy
agy --version
```

Perintah ini menemukan `agy` di PATH terminal Anda (`agy.exe` di Windows) dan menjalankan [pembaru asli](https://antigravity.google/docs/cli/reference#command-line-subcommands) Google. Pembaru memilih rilis terbaru dan melaporkan hasilnya di terminal Anda. Diperlukan akses jaringan ke Google dan izin menulis untuk instalasi. Setel `HTTPS_PROXY` di terminal Anda sebelum menjalankan perintah jika jaringan Anda memerlukan proxy. Mulai ulang sesi Antigravity yang berjalan setelah pembaruan selesai.

---

## DeepSeek Harness (`dsh`) dengan tangan

`omniroute launch deepseek` mengonfigurasi DeepSeek Harness untuk satu sesi tanpa menyentuh file Anda (lihat [LAUNCH.md](./LAUNCH.md) ). Untuk menggunakan pengaturan persisten, arahkan harness ke OmniRoute sendiri. Tidak ada perintah `setup-*` dan tidak ada kartu dasbor untuk itu.

DeepSeek Harness berbicara dengan DeepSeek Messages API (format Anthropic Messages) dan memposting ke `<base>/v1/messages`. OmniRoute melayani rute itu.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Basis URL.** Gunakan root OmniRoute tanpa `/v1`, seperti di atas. Harness menambahkan `/v1/messages`. Ini menggunakan kembali segmen `/v1` akhir yang tepat, jadi `http://127.0.0.1:20128/v1` memberikan URL yang sama. Awalan jalur lainnya tetap berada di depan `/v1/messages`: `http://host/api` memposting ke `/api/v1/messages`. Nilainya harus berupa HTTP(S) URL tanpa kredensial, kueri, atau fragmen.
- **Di mana itu dibaca.** Harness membaca variabel tersebut dari lingkungan yang dimulai `dsh` atau dari `$DSH_HOME/.env`. `.env` di direktori proyek sengaja diabaikan.
- **Kunci.** `DEEPSEEK_API_KEY` dikirim sebagai `x-api-key` bersama dengan `anthropic-version`. OmniRoute menerima pasangan itu sebagai kunci API, jadi letakkan kunci OmniRoute di sana.
- **Daftar model.** Harness meminta `/models` hanya pada asal DeepSeek resmi. Melalui OmniRoute ia tidak mencantumkan model, jadi nyatakan model yang Anda inginkan di entri `llm-deepseek` dari `$DSH_HOME/profiles/<profile>/cordis.patch.yml` dan nyatakan kembali bidang yang Anda simpan:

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

  Mengganti `models` akan menggantikan seluruh daftar. Id model menjadi OmniRoute tidak berubah.

- **ID sesi.** Harness mengirimkan id sesinya di `x-deepseek-harness-session-id`. OmniRoute tidak membaca tajuk itu, jadi penyematan akun berdasarkan sesi kembali ke pesan pertama percakapan.

---

## Sapu asap nyata (ikut serta)

Regresi rencana peluncuran deterministik berjalan di CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Untuk memvalidasi biner REAL terhadap server REAL OmniRoute, harness opt-in ada di `tests/integration/upstream-cli-smoke.int.test.ts`. Itu tidak pernah berjalan secara otomatis (setiap sub-tes dilewati kecuali `RUN_CLI_SMOKE=1`), meneruskan kredensial dengan env-var NAME (tidak pernah berdasarkan nilai), menyunting string berbentuk kunci dari output apa pun yang direkam, melewati target yang binernya tidak diinstal, dan mengklasifikasikan kegagalan sebagai auth / upstream / config alih-alih boolean kosong:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opsional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` membatasi sapuan; `OMNIROUTE_SMOKE_TIMEOUT_MS` mengesampingkan batas waktu 120 detik per target.

---

## Putuskan sambungan, sambungkan kembali, atau hapus instalan

`omniroute config disconnect <tool>` mengeluarkan OmniRoute dari Kode Claude (`claude`) atau Codex (`codex`). Ketika cadangan dari sebelum OmniRoute ada, ia mengembalikan nilai pengaturan tersebut di sana. Codex `OPENAI_API_KEY` di `~/.codex/auth.json` adalah pengecualian: hanya dihapus, tidak pernah dipulihkan, jadi kembalikan kunci Anda sendiri jika Anda memilikinya. `omniroute config reconnect <tool>` menyalin kembali pengaturan OmniRoute dari cadangan terbaru yang diambil saat alat terhubung. Keduanya berfungsi dengan OmniRoute berhenti: mereka mengedit file alat itu sendiri dan menggunakan kembali cadangan di `<DATA_DIR>/backups/<tool>/`. Lihat [Ketika OmniRoute sendiri tidak dapat dijangkau](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Kode dianggap terhubung ke OmniRoute ketika `env.ANTHROPIC_BASE_URL` nya adalah alamat localhost di port OmniRoute, atau URL OmniRoute menulis di sana sendiri: dashboard Apply dan `omniroute config set claude` mencatat setiap URL yang mereka tulis di `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. URL lainnya adalah penyedia Anda sendiri, yang `disconnect` pulihkan dan gantikan `reconnect`. Kartu dashboard menggunakan tes yang sama. Remote atau terowongan URL yang Anda ketik `settings.json` dengan tangan dihitung setelah Anda menerapkannya dari OmniRoute.

`omniroute uninstall` menghapus paket npm global dan menyimpan direktori data. `omniroute uninstall --full` juga menghapus direktori data, setelah menyalin cadangan konfigurasi klien darinya. Lihat [Panduan Penghapusan Instalasi](./UNINSTALL.md).

## Lihat juga

- [Konfigurasi Kode Claude](./CLAUDE-CODE-CONFIGURATION.md) — panduan Kode Claude yang lebih dalam
- [konfigurasi Codex CLI](./CODEX-CLI-CONFIGURATION.md) — pengaturan dasar `[model_providers.omniroute]` satu kali
- Konteks — [Mode Jarak Jauh](./REMOTE-MODE.md), token akses terbatas, menggerakkan server jarak jauh
- [CLI Tools referensi](../reference/CLI-TOOLS.md) — katalog lengkap alat yang didukung halaman dasbor +
- [Panduan Penyiapan](./SETUP_GUIDE.md) metode pemasangan — dan orientasi yang dijalankan pertama kali
- [Afinitas sesi](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` menyimpan satu akun per sesi untuk penyedia mana pun, termasuk Qoder; `0` default membiarkannya tidak aktif
- [Copot pemasangan Panduan](./UNINSTALL.md) — kembalikan konfigurasi klien dan hapus OmniRoute
