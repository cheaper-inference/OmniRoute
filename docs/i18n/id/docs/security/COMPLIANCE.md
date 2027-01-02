# Compliance & Audit (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sumber kebenaran:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute mencatat tindakan administratif, peristiwa autentikasi, perubahan siklus hidup kredensial penyedia, dan pemanggilan alat MCP ke tabel audit yang didukung SQLite. Halaman ini mencakup apa yang dicatat, di mana ia berada, berapa lama disimpan, bagaimana kunci API dapat memilih untuk tidak ikut serta, dan cara menanyakan data.

Implementasinya ada di `src/lib/compliance/index.ts` (T-43 — "Kontrol Kepatuhan") dan `src/lib/compliance/providerAudit.ts`. Penulisan audit tidak pernah dilakukan: jika ada kegagalan, panggilan akan ditelan secara diam-diam sehingga pencatatan audit tidak dapat memutus aliran permintaan utama.

## Apa yang Dicatat

### Acara audit administratif (`audit_log`)

Setiap panggilan ke `logAuditEvent({ action, actor, target, details, ... })` menghasilkan satu baris. String tindakan mengikuti pola `domain.verb` (atau `domain.verb.outcome`). Jenis tindakan dalam pohon yang dikonfirmasi meliputi:

| Tindakan                             | Sumber                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Setiap entri menangkap `action`, `actor` (default pada `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, dan `timestamp`. Kunci sensitif (`apiKey`, `accessToken`, `refreshToken`, `password`, apa pun yang cocok dengan `*token`/`*secret`/`*apikey`, dll.) secara rekursif disunting ke `"[redacted]"` sebelum baris ditulis.

baris `api_key.auth.touch` mencatat metadata kunci API yang berhasil dan pembacaan penemuan (GET/HEAD) yang tidak pernah mencapai log permintaan: kunci mana, kapan, dan jalur yang dinormalisasi, digabungkan dan dibatasi pada 1.000 baris. Kunci dengan `noLog` dan kunci lingkungan dilewati. Alamat IP dan agen pengguna pemanggil ditambahkan hanya ketika tanda fitur `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` aktif (dinonaktifkan secara default).

### panggilan alat MCP (`mcp_tool_audit`)

Setiap pemanggilan alat MCP menulis satu baris melalui `open-sse/mcp-server/audit.ts`. Skema (dari `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolom            | Catatan                                       |
| ---------------- | --------------------------------------------- |
| `id`             | peningkatan otomatis                          |
| `tool_name`      | pengenal alat MCP                             |
| `input_hash`     | sha256 input (tidak ada muatan yang disimpan) |
| `output_summary` | ringkasan pendek dan terpotong                |
| `duration_ms`    | waktu dinding                                 |
| `api_key_id`     | penelepon (tidak dapat dibatalkan)            |
| `success`        | `1` / `0`                                     |
| `error_code`     | kode kesalahan terminal pada kegagalan        |
| `created_at`     | stempel waktu ISO                             |

### Log permintaan/penggunaan

Ini adalah telemetri operasional (tidak sepenuhnya audit admin) tetapi memiliki jalur retensi yang sama:

- `usage_history` — roll-up penggunaan per permintaan
- `call_logs` — log lengkap per permintaan (tergantung batas baris, lihat di bawah)
- log lalu lintas proxy `proxy_logs` — (tergantung pada batas baris)
- `request_detail_logs` — log permintaan detail warisan (masih dipangkas jika ada)

## Skema Penyimpanan

`audit_log` dibuat secara lazy oleh `ensureAuditLogSchema()` saat pertama kali digunakan:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Indeks dibuat pada `timestamp`, `action`, `actor`, `resource_type`,
`status`, dan `request_id`. Kolom yang tidak ada pada basis data lama ditambahkan melalui
`ALTER TABLE` sesuai kebutuhan.

## Retensi & Pembersihan

Kontrol lingkungan untuk retensi log dan batas baris adalah:

| Env var                     | Bawaan   | Berlaku untuk                                    |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Trim tutup baris untuk `call_logs`               |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Trim tutup baris untuk `proxy_logs`              |

Pembersihan riwayat penggunaan awal dan terjadwal keduanya menggunakan `retention.usageHistory`, diperluas sesuai kebutuhan untuk mencakup jendela batas penggunaan aktif. Jika pass startup tidak dapat membaca kebijakan tersebut, maka penghapusan riwayat penggunaan akan dilewati.

`cleanupExpiredLogs()` menjalankan kartu retensi. Ini dijadwalkan setelah startup server dari `src/instrumentation-node.ts` tanpa ditunggu, jadi startup tidak menunggu `usage_history` backlog kadaluwarsa yang besar untuk digulung dan dihapus. Pass berjalan di latar belakang satu UTC hari per pernyataan dan menghasilkan antar hari (rollup dan penghapusan setiap hari masih dijalankan secara sinkron pada SQLite), dan pass retensi terjadwal dibuat bersambung di belakangnya, bukan tumpang tindih. Setiap proses mencatat peristiwa audit `compliance.cleanup` dengan jumlah penghapusan per tabel, dan pass riwayat penggunaan mencatat satu baris kemajuan per hari yang dihapus. Pemangkasan log proxy dilakukan secara batch (`BATCH_SIZE = 5000`) untuk menghindari kunci tulis yang panjang. Baris `call_logs` yang kedaluwarsa dan baris di atas batas `call_logs` dihapus 500 sekaligus. Pass ini menghasilkan loop peristiwa setelah masing-masing batch ini, sehingga permintaan dilayani di antaranya.

Pembersihan riwayat permintaan secara manual terpisah dari penyimpanan. Halaman Log Permintaan memanggil `POST /api/settings/purge-request-history`, yang menghapus `call_logs`, warisan `request_detail_logs`, dan artefak permintaan lokal di bawah `${DATA_DIR}/call_logs/`.

Defaultnya ditentukan dalam `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (per kunci API )

kunci API dapat ditandai sehingga lalu lintas panggilan hilirnya tidak dicatat. Bendera berada di tabel `api_keys` (`no_log INTEGER DEFAULT 0`) dan dicerminkan ke dalam kumpulan memori untuk pencarian jalur panas.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pembantu (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — mengaktifkan entri dalam memori
- `isNoLog(apiKeyId)` — diperiksa pada jalur permintaan; kembali ke pembacaan cache 30 detik dari `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, dipisahkan koma) — dimuat sebelumnya ke dalam set memori saat boot; berguna ketika Anda tidak dapat mengaktifkan kolom secara langsung

Peristiwa audit administratif (login, perubahan penyedia, panggilan alat MCP, dll.) adalah** bukan** terpengaruh oleh `noLog` — hanya pencatatan lalu lintas per permintaan yang tidak diikutsertakan.

### Penyisihan per permintaan (`x-omniroute-no-log`)

Klien dapat memilih satu permintaan inferensi dari persistensi payload tanpa membuat kunci khusus. Kirim `x-omniroute-no-log: true` berdasarkan permintaan (`1` dan `yes` juga diterima, tidak peka huruf besar-kecil). Ini berlaku untuk setiap rute keluarga obrolan yang berjalan melalui pengendali obrolan: Penyelesaian Obrolan, Tanggapan, Pesan, Penyelesaian, dan jalur yang kompatibel dengan Gemini. Baris log panggilan masih ditulis dengan stempel waktu, model, penyedia, status, durasi, dan jumlah tokennya, tetapi `request_body`, `response_body`, ringkasan permintaan, dan artefak saluran dihilangkan.

Headernya adalah ORed dengan tanda kunci: kunci tanpa log tetap tanpa log apa pun headernya, dan header tidak dapat mengaktifkan kembali pencatatan log untuk kunci tanpa log. Header dihapus sebelum permintaan diteruskan ke upstream.

Tajuk ini bisa** bukan** nonaktifkan ekstraksi memori atau cache semantik. Kirim `x-omniroute-no-memory: true` dan `x-omniroute-no-cache: true` di sampingnya ketika permintaan juga tidak boleh mempertahankan konten di subsistem tersebut.

## REST API

| Titik akhir                 | Metode | Keterangan                                          | Penulis     |
| --------------------------- | ------ | --------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET`  | Entri audit admin yang diberi halaman dengan filter | pengelolaan |
| `/api/mcp/audit`            | `GET`  | Entri audit alat MCP yang diberi nomor halaman      | (terbuka)   |
| `/api/mcp/audit/stats`      | `GET`  | Statistik audit MCP gabungan                        | (terbuka)   |

Tidak ada titik akhir ekspor CSV yang dikirimkan hari ini ekspor — dari dasbor atau kueri database SQLite secara langsung.

### Menanyakan `/api/compliance/audit-log`

Parameter kueri yang didukung (semua opsional, semua menggunakan pencocokan `LIKE %value%` untuk filter teks):

- `action`, `actor`, `target`, `resourceType` (atau `resource_type`), `status`, `requestId` (atau `request_id`)
- `from` / `since`, `to` / `until` — ISO stempel waktu, atau tanggal saja (`YYYY-MM-DD`). Tanggal saja dimulai pada tengah malam UTC di `from` / `since` dan mencakup sepanjang hari itu, di UTC, di `to` / `until`
- `limit` (default `50`, min `1`, maks `500`)
- `offset` (default `0`, maks `10_000`)

Responsnya adalah array JSON. Metadata penomoran halaman dikembalikan dalam header: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dasbor

Dasbor menampilkan data audit di **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Halaman ini memiliki dua tab:

- **Kepatuhan** (`ComplianceTab.tsx`) — peristiwa audit admin dari
  `/api/compliance/audit-log`. Memfilter berdasarkan jenis peristiwa, tingkat keparahan (info / peringatan
  / kritis, diturunkan dari tindakan + status), dan rentang tanggal. Tingkat keparahan
  dihitung di sisi klien dari string tindakan/status.
- **MCP** (`McpAuditTab.tsx`) — audit alat MCP dari `/api/mcp/audit`, dengan
  filter berdasarkan nama alat dan keberhasilan/kegagalan.

Kedua tab menggunakan paginasi dengan ukuran halaman `50` (kepatuhan) dan `25` (MCP).

## Helper Kredensial Penyedia

`src/lib/compliance/providerAudit.ts` menyediakan helper pembentukan data yang digunakan oleh
rute pengelolaan penyedia saat menghasilkan peristiwa kredensial:

- `summarizeProviderConnectionForAudit(connection)` — menghapus `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, dan
  `providerSpecificData.consoleApiKey` sebelum snapshot koneksi
  ditulis ke `details`.
- `getProviderAuditTarget(connection)` — menyusun string
  `"<provider>:<name|id>"` yang stabil untuk bidang `target`.
- `extractProviderWarnings(...payloads)` — memindai respons penyedia untuk mencari
  peringatan kebijakan/keamanan (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) dan
  menampilkan hingga 5 kecocokan, masing-masing dipotong menjadi 400 karakter.

## Praktik Terbaik

- Tandai kunci API yang menangani PII (hukum, medis, dll.) dengan `noLog: true`.
- Sesuaikan `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` agar memenuhi
  kebijakan retensi Anda. Nilai default 7 hari bersifat konservatif.
- Ekspor tabel audit ke luar platform (`sqlite3 dump`) dengan frekuensi apa pun
  yang diwajibkan oleh program kepatuhan Anda — tidak tersedia pengarsipan bawaan.
- Pantau jumlah `auth.login.failed` dan `auth.login.locked` untuk mendeteksi
  serangan brute-force.
- Saat menambahkan endpoint admin baru, panggil `logAuditEvent({ ... })` dengan string tindakan
  `domain.verb.outcome` yang stabil dan teruskan konteks permintaan melalui
  `getAuditRequestContext(request)` agar IP dan `requestId` dicatat
  secara otomatis.

## Lihat Juga

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — penyamaran PII, injeksi prompt
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog dan cakupan alat MCP
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referensi lengkap variabel lingkungan
- Sumber: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
