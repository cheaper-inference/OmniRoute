# CLI Integrations (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Untuk manifes bersama yang dapat dieksekusi, lingkungan anak terbatas, dan penyiapan Gemini persisten, lihat [kontrak peluncuran CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute mengirimkan sekumpulan perintah `setup-*` yang mengonfigurasi pengkodean CLI (Codex, Claude Code, OpenCode, Cline, …) untuk menggunakan OmniRoute sebagai backend — sehingga alat tersebut berkomunikasi dengan** satu** titik akhir dan OmniRoute merutekan ke penyedia yang tepat dengan fallback otomatis. Perintah pengaturan menggunakan konteks OmniRoute lokal atau jarak jauh Anda yang aktif dan mengonfigurasi alat tersebut** milikmu** mesin. Resep berbasis katalog mengambil model dari server; resep model tunggal menerima `--model` atau meminta model ID. Kunci API direferensikan oleh variabel lingkungan di mana pun alat mendukungnya. Perintah yang bertahan pada file lingkungan alat-lokal tercantum di bawah.

Katalog dan perintah otomatisasi mencakup serangkaian alat yang berbeda:

| Permukaan                      | Menghitung | Apa artinya                                                                  |
| ------------------------------ | ---------- | ---------------------------------------------------------------------------- |
| Katalog alat                   | 39         | Alat dan agen pengkodean terdokumentasi, termasuk integrasi manual dan IDE   |
| `omniroute run <target>`       | 8          | Luncurkan adaptor yang menyediakan titik akhir, kredensial, dan model target |
| `omniroute configure <target>` | 12         | Resep konfigurasi interaktif yang didukung oleh perintah `setup-*`           |
| perintah `setup-*`             | 16         | Perintah pengaturan terdaftar, termasuk pengaturan editor guided/manual      |

Jumlahnya mencerminkan [manifes alat](../../config/cli-tools-manifest.json) dan [registri perintah](../../bin/cli/commands/registry.mjs) pada 17-11-2026. Entri katalog tidak berarti adaptor peluncuran. Lihat [katalog alat CLI](../reference/CLI-TOOLS.md) untuk inventaris lengkap.

Ada juga peluncur generik — `omniroute run <target>` — yang memunculkan `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` atau `whycodes` dengan env yang tepat disuntikkan, tanpa menulis konfigurasi apa pun sama sekali. Target dan aliasnya berasal dari manifes kanonik `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), dan `omniroute completion` menawarkan kata target turunan manifes yang sama. `omniroute launch <tool>` memulai alat pengkodean yang didukung dengan token sesi per peluncuran dan daftar model yang dibuat dari penyedia yang Anda sambungkan, dan secara otomatis memulai gateway lokal ketika tidak ada yang berjalan (lihat [LAUNCH.md](./LAUNCH.md) ). Peluncur per alat lama — `omniroute launch` tanpa nama alat ( Kode Claude ) dan `omniroute launch-codex` (Codex) — tetap tersedia.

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

- [konfigurasi Kode Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [konfigurasi Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Mode Jarak Jauh](./REMOTE-MODE.md) — menggerakkan OmniRoute jarak jauh (VPS / Tailnet) dari laptop Anda
- [VS Kode Copilot Obrolan](./VSCODE-COPILOT.md) — ekstensi OmniCopilot ; itu juga dapat menjalankan perintah `setup-*` ini untuk Anda dari dalam editor

---

## meja induk

Setiap perintah menghormati** konteks aktif** (diatur dengan `omniroute connect`, lihat [Mode Jarak Jauh](./REMOTE-MODE.md) ) atau tanda `--remote <url> --api-key <key>` eksplisit. "Lokal vs jarak jauh" di bawah berarti: tanpa tanda, ia menargetkan `http://localhost:20128`; dengan `--remote` (atau konteks jarak jauh yang aktif) ia mengonfigurasi server tersebut sebagai backend dan menulis konfigurasi secara lokal. Resep berbasis katalog juga mengambil model dari server tersebut.

| Memerintah                 | Alat                                | Apa yang ditulisnya                                                                                                                                                                         | Bendera kunci                                                                                                                              | Lokal vs jarak jauh |
| -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                    | `~/.codex/<name>.config.toml` — satu profil per model teks yang kompatibel (`codex --profile <name>`)                                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Keduanya            |
| `omniroute setup-claude`   | Kode Claude                         | `~/.claude/profiles/<name>/settings.json` — satu profil per model yang cocok (`CLAUDE_CONFIG_DIR`)                                                                                          | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Keduanya            |
| `omniroute setup-opencode` | OpenCode (kompatibel dengan openai) | `~/.config/opencode/opencode.json` — penyedia `omniroute` dengan setiap model katalog (`opencode -m omniroute/<model>`)                                                                     | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Keduanya            |
| `omniroute setup-cline`    | Cline                               | `~/.cline/data/{globalState,secrets}.json` ( mode CLI ) + mencetak pengaturan ekstensi kode VS                                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Keduanya            |
| `omniroute setup-kilo`     | Kode Kilo                           | `~/.local/share/kilo/auth.json` (CLI) + menggabungkan `kilocode.*` menjadi VS Kode `settings.json` jika ada                                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Keduanya            |
| `omniroute setup-continue` | Lanjutkan / `cn` CLI                | `~/.continue/config.yaml` — model `provider: openai`, kunci melalui `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                      | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Keduanya            |
| `omniroute setup-cursor`   | Cursor                              | Tidak ada — yang mencetak langkah-langkah dalam aplikasi ( konfigurasi Cursor buram SQLite)                                                                                                 | `--remote` `--api-key` `--only` `--port`                                                                                                   | Keduanya            |
| `omniroute setup-roo`      | Kode Roo                            | `~/.omniroute/roo-settings.json` (impor dokumen) + menyetel `roo-cline.autoImportSettingsPath` jika kode VS `settings.json` ada                                                             | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Keduanya            |
| `omniroute setup-crush`    | Menghancurkan                       | penyedia `~/.config/crush/crush.json` — `openai-compat`, kunci melalui `$OMNIROUTE_API_KEY`                                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Keduanya            |
| `omniroute setup-zed`      | Zed                                 | penyedia `~/.config/zed/settings.json` — `openai_compatible.omniroute` ( model berkemampuan alat ≤ 25), kunci melalui `$OMNIROUTE_API_KEY`                                                  | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Keduanya            |
| `omniroute setup-goose`    | Angsa                               | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + mencetak resep env                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute setup-aider`    | Pembantu                            | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + mencetak resep env                                                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute setup-qwen`     | Kode Qwen                           | `~/.qwen/settings.json` — V4 `modelProviders.openai` larik + `OMNIROUTE_API_KEY` di `~/.qwen/.env`                                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Keduanya            |
| `omniroute setup-gemini`   | Gemini CLI ( APIGemini asli)        | pemilihan dan model autentikasi `~/.gemini/settings.json` — ; kunci `~/.gemini/.env` —, root server dan lingkungan Gemini                                                                   | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Keduanya            |
| `omniroute setup-5dive`    | 5dive (armada agen)                 | Tidak ada apa pun di bawah `$HOME` — yang menulis 5dive** profil autentikasi** (`/var/lib/5dive/auth-profiles/<name>/`) melalui `5dive agent auth set`; hanya root, berjalan di host armada | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Keduanya            |
| `omniroute setup-whycodes` | WhyCodes                            | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); jalurnya adalah `$WHYCODES_HOME/config.toml` atau `~/.whycodes/config.toml`                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Keduanya            |
| `omniroute run <target>`   | Peluncuran runtime (umum)           | Tidak ada — yang menelurkan `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` dengan env dan args yang tepat; Qwen dan Gemini menggunakan rumah isolasi sementara      | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Keduanya            |
| `omniroute launch`         | Kode Claude                         | Tidak ada — yang memunculkan `claude` dengan injeksi `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN`                                                                                            | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Keduanya            |
| `omniroute launch <tool>`  | Alat apa pun yang dapat diluncurkan | Tidak ada apa pun di konfigurasi Anda sendiri: konfigurasi per peluncuran di direktori sementara pribadi, token sesi                                                                        | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Keduanya            |
| `omniroute launch-codex`   | OpenAI Codex CLI                    | Tidak ada — yang memunculkan `codex` dengan penyedia `omniroute` yang disuntikkan melalui flag `-c`                                                                                         | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Keduanya            |

Catatan tentang bendera (diverifikasi di sumber perintah):

- `--remote <url>` — menggunakan OmniRoute jarak jauh (mengganti `--port` dan konteks aktif). `--api-key <key>` menyediakan kredensial untuk server tersebut (defaultnya adalah `OMNIROUTE_API_KEY` env var, atau token konteks aktif).
- `--only <patterns>` — substring yang dipisahkan koma; simpan hanya model IDs yang cocok (misalnya `--only glm,kimi`). Tersedia di `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — mencetak persis apa yang akan ditulis tanpa menyentuh sistem file. Tersedia di setiap perintah `setup-*`** kecuali** `setup-cursor` (yang tidak pernah menulis file).
- `--model <id>` — diperlukan (atau dipilih secara interaktif) untuk alat yang tidak memiliki model penemuan otomatis: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Alat-alat tersebut juga menerima `--yes` untuk proses non-interaktif (yang kemudian memerlukan `--model`). `setup-opencode` membutuhkan `--model` untuk menyetel model tingkat atas default.
- `--model <id>` di `omniroute run` mengikuti kabel manifes per target (`bin/cli/cli-manifest.mjs`):** pembantu** menerima `--model openai/<id>` dan** kode terbuka** `--model omniroute/<id>` (awalan ditambahkan hanya jika id belum membawanya);** qwen** Dan** Gemini** menerima id kata demi kata;** claude** mendapatkannya melalui `ANTHROPIC_MODEL`,** angsa** melalui `GOOSE_MODEL`,** kenapakode** melalui `-P omniroute -m <id>`, dan** naskah kuno** melalui `-c model_providers.omniroute.*` args.**Qwen adalah satu-satunya target lari yang sangat membutuhkan `--model`** — `omniroute run qwen` tanpa itu keluar dari `2` dengan kesalahan eksplisit.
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
```

`configure` saat ini mendelegasikan ke resep yang diuji untuk `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, dan `whycodes`. Entri katalog khusus IDE, MITM, dan panduan saja tetap eksplisit alur `setup-*`/manual dan tidak disajikan sebagai target yang dapat diluncurkan.

> `setup-opencode` adalah** ringan yang kompatibel dengan openai** integrasi OpenCode. Ada juga integrasi plugin yang lebih kaya — `omniroute setup opencode` — yang menginstal `@omniroute/opencode-plugin`. Itu adalah perintah yang berbeda; tabel di atas mendokumentasikan `setup-opencode`.
>
> Plugin ini hadir dalam dua paket, satu per OpenCode mayor, karena kedua loader mengharapkan titik masuk yang berbeda: `@omniroute/opencode-plugin` untuk OpenCode v1 dan `@omniroute/opencode-plugin-v2` untuk OpenCode v2. Paket v2 masih baru (`0.1.0`) dan mengikuti kontrak host yang masih berjalan, sehingga paket tersebut membaca bentuk OpenCode seed ke dalam draf katalog daripada mengasumsikannya. Instal dengan menambahkan entri `plugins` ke `opencode.json`; `omniroute setup opencode` masih menginstal paket v1. Opsi dan urutan pencarian kredensial ada dalam paket README.

---

## Penggunaan lokal

Dengan OmniRoute berjalan di `localhost:20128`, cukup jalankan perintah penyiapan untuk
alat Anda. Katalog diambil dari server lokal.

```bash
# Codex: tulis satu profil per model yang cocok ke ~/.codex/
omniroute setup-codex
codex --profile glm52            # gunakan profil yang dihasilkan

# Claude Code: tulis profil per model, lalu jalankan salah satunya
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: tulis penyedia yang kompatibel dengan openai beserta semua model katalog
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # dirujuk melalui {env:OMNIROUTE_API_KEY}, tidak pernah disimpan di disk
opencode -m omniroute/glm/glm-5.2 "..."

# Alat tanpa penemuan otomatis memerlukan model yang ditentukan secara eksplisit:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Pratinjau tanpa menulis apa pun:
omniroute setup-continue --dry-run
```

Jalankan tanpa menulis konfigurasi apa pun (hanya injeksi variabel lingkungan):

```bash
omniroute launch                 # Claude Code → OmniRoute lokal
omniroute launch-codex           # Codex CLI → OmniRoute lokal
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Jalur perintah eksplisit: teruskan apa pun yang muncul setelah --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Penggunaan jarak jauh

Arahkan perintah penyiapan apa pun ke OmniRoute jarak jauh dengan `--remote` + `--api-key`. Katalog
diambil dari server jarak jauh; konfigurasi ditulis pada mesin lokal Anda.

```bash
# OpenCode terhadap VPS jarak jauh, pertahankan hanya model glm/kimi
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # ekspor OMNIROUTE_API_KEY terlebih dahulu

# Profil Codex dari katalog jarak jauh
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Jalankan CLI secara langsung terhadap server jarak jauh
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Alih-alih meneruskan `--remote`/`--api-key` setiap kali, masuklah satu kali dan biarkan
**konteks aktif** menyediakannya secara otomatis:

```bash
omniroute connect 192.168.0.15        # membuat token dengan cakupan terbatas, menyimpan konteks
omniroute setup-codex                 # ← sekarang menggunakan katalog jarak jauh
omniroute setup-opencode              # ← sama
omniroute launch                      # ← Claude Code terhadap server jarak jauh
```

Lihat [Mode Jarak Jauh](./REMOTE-MODE.md) untuk konteks, cakupan, dan pengelolaan token.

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

## Konvensi dasar URL (alat mana yang diinginkan `/v1`)

OmniRoute memperlihatkan permukaan OpenAI di `/v1`, permukaan Anthropic di akar, dan permukaan Gemini asli di `/v1beta`. Setiap integrasi dihubungkan ke bentuk yang diharapkan oleh alatnya (diverifikasi di sumber perintah):

| Integrasi                                                                  | Basis URL ditulis | `/v1`?                                             |
| -------------------------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | akar              | Tidak — Cline menambahkan `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | akar              | Tidak — Angsa menambahkan jalannya                 |
| `setup-aider` (`OPENAI_API_BASE`)                                          | akar              | Tidak — LiteLLM menambahkan `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | dengan `/v1`      | Ya                                                 |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | dengan `/v1`      | Ya                                                 |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | akar              | Tidak — Kode Claude menambahkan `/v1/messages`     |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | dengan `/v1`      | Ya                                                 |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | dengan `/v1`      | Ya                                                 |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | akar              | Tidak — SDK menambahkan `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` di profil autentikasi)                 | akar              | Tidak — Kode Claude menambahkan `/v1/messages`     |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | dengan `/v1`      | Ya — WhyCodes memposting `/chat/completions`       |

---

## Terus memperbarui deps asli: `--include=optional`

Saat Anda memperbarui dengan `omniroute update` (setelah mengonfirmasi, atau dengan `--apply`), OmniRoute menjalankan instalasi dengan `--include=optional` yang dimasukkan:

```bash
npm install -g omniroute@latest --include=optional
```

Ini** bukan** bendera yang Anda berikan ke `omniroute update` — itu selalu diterapkan oleh pembaru. Ini menjamin `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, LLMLingua SLM stack) bertahan dari pembaruan bahkan jika konfigurasi npm Anda memiliki `omit=optional` yang disetel, yang jika tidak maka secara diam-diam akan menghapus driver SQLite asli dan pengikatan keyring OS. Untuk melihat pratinjau perintah yang tepat tanpa menerapkan:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Bendera `omniroute update` lainnya (diverifikasi dalam sumber): `--check` (keluar 1 jika sudah usang), `--apply` (instal tanpa disuruh), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (lihat di bawah).

### Memulihkan dari pembaruan yang gagal: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (dinonaktifkan secara default) menginstal versi baru dan, jika tidak dapat dibuktikan sehat, mengembalikan versi sebelumnya dan datanya. Tombol pembaruan dasbor melakukan hal yang sama ketika tanda fitur `MANAGED_UPDATE_ROLLBACK_ENABLED` aktif (lihat [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Dengan opsi atau tanda dimatikan, `omniroute update` dan dasbor berperilaku persis seperti sebelumnya.

**Didukung:** instalasi npm global di Linux, berjalan sebagai layanan yang dikelola CLI (`omniroute serve --daemon`, file pid di bawah `DATA_DIR/server/`).** Tidak didukung** (pembaruan terus mengalir hari ini, dengan pesan yang mengatakan alasannya): Docker, Electron, Windows, menginstal dari sumber, supervisor latar depan (`omniroute serve` tanpa `--daemon`), dan layanan yang dijalankan oleh systemd atau pm2. Host yang didukung ditolak sebelum ada perubahan ketika pembaruan terkelola lainnya sedang berjalan atau ketika disk tidak dapat menyimpan snapshot.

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

## Sweep smoke nyata (opsional)

Pengujian regresi launch-plan deterministik dijalankan di CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Untuk memvalidasi biner NYATA terhadap server
OmniRoute NYATA, tersedia harness opsional di
`tests/integration/upstream-cli-smoke.int.test.ts`. Harness ini tidak pernah berjalan secara otomatis
(setiap sub-pengujian dilewati kecuali `RUN_CLI_SMOKE=1`), meneruskan kredensial melalui NAMA variabel lingkungan
(tidak pernah melalui nilainya), menyamarkan string yang menyerupai kunci dari setiap output yang direkam, melewati
target yang binernya tidak terinstal, dan mengklasifikasikan kegagalan sebagai
autentikasi / upstream / konfigurasi, bukan sekadar nilai boolean:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opsional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` membatasi sweep;
`OMNIROUTE_SMOKE_TIMEOUT_MS` mengganti batas waktu 120 detik per target.

---

## Lihat juga

- [Konfigurasi Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — panduan Claude Code yang lebih mendalam
- [Konfigurasi Codex CLI](./CODEX-CLI-CONFIGURATION.md) — penyiapan dasar `[model_providers.omniroute]` satu kali
- [Mode Jarak Jauh](./REMOTE-MODE.md) — konteks, token akses terbatas, pengoperasian server jarak jauh
- [Referensi Alat CLI](../reference/CLI-TOOLS.md) — katalog lengkap alat yang didukung + halaman dasbor
- [Panduan Penyiapan](./SETUP_GUIDE.md) — metode instalasi dan orientasi saat pertama kali dijalankan
