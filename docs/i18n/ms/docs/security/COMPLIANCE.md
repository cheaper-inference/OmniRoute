# Compliance & Audit (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sumber kebenaran:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute merekodkan tindakan pentadbiran, peristiwa pengesahan, perubahan kitaran hayat kelayakan penyedia dan permintaan alat MCP ke jadual audit yang disokong SQLite. Halaman ini merangkumi perkara yang dilog, tempat ia tinggal, berapa lama ia disimpan, cara kunci API boleh menarik diri dan cara untuk menanyakan data.

Pelaksanaan hidup dalam `src/lib/compliance/index.ts` (T-43 — "Kawalan Pematuhan") dan `src/lib/compliance/providerAudit.ts`. Penulisan audit jangan sekali-kali membuang: apabila sebarang kegagalan panggilan itu ditelan secara senyap jadi pengelogan audit tidak boleh memecahkan aliran permintaan utama.

## Apa yang Dilog

### Acara audit pentadbiran (`audit_log`)

Setiap panggilan kepada `logAuditEvent({ action, actor, target, details, ... })` menghasilkan satu baris. Rentetan tindakan mengikut corak `domain.verb` (atau `domain.verb.outcome`). Jenis tindakan dalam pokok yang disahkan termasuk:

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

Setiap entri menangkap `action`, `actor` (lalai kepada `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` dan `timestamp`. Kekunci sensitif (`apiKey`, `accessToken`, `refreshToken`, `password`, apa-apa yang sepadan dengan `*token`/`*secret`/`*apikey`, dsb.) disunting secara rekursif kepada `"[redacted]"` sebelum baris ditulis.

baris `api_key.auth.touch` merekodkan metadata kunci API yang berjaya dan bacaan penemuan (GET/HEAD) yang tidak pernah mencapai log permintaan: kunci yang mana, bila dan laluan yang dinormalkan, disatukan dan dihadkan pada 1,000 baris. Kekunci dengan `noLog` dan kunci persekitaran dilangkau. Alamat IP pemanggil dan ejen pengguna ditambahkan hanya apabila bendera ciri `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` dihidupkan (dimatikan secara lalai).

### panggilan alat MCP (`mcp_tool_audit`)

Setiap doa alat MCP menulis baris melalui `open-sse/mcp-server/audit.ts`. Skema (dari `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Lajur            | Nota                                 |
| ---------------- | ------------------------------------ |
| `id`             | autoincrement                        |
| `tool_name`      | pengecam alat MCP                    |
| `input_hash`     | sha256 input (tiada muatan disimpan) |
| `output_summary` | ringkasan yang pendek dan dipotong   |
| `duration_ms`    | masa dinding                         |
| `api_key_id`     | pemanggil (nullable)                 |
| `success`        | `1` / `0`                            |
| `error_code`     | kod ralat terminal pada kegagalan    |
| `created_at`     | cap masa ISO                         |

### Log permintaan / penggunaan

Ini adalah telemetri operasi (bukan audit pentadbir sahaja) tetapi berkongsi saluran pengekalan yang sama:

- `usage_history` — setiap permintaan roll-up penggunaan
- `call_logs` — log setiap permintaan penuh (tertakluk kepada baris-cap, lihat di bawah)
- log trafik proksi `proxy_logs` — (tertakluk kepada baris-cap)
- log permintaan terperinci `request_detail_logs` — legacy (masih dipangkas jika ada)

## Skema Storan

`audit_log` dicipta secara malas oleh `ensureAuditLogSchema()` pada penggunaan pertama:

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

Indeks dicipta pada `timestamp`, `action`, `actor`, `resource_type`,
`status`, dan `request_id`. Lajur yang tiada pada DB legasi ditambahkan melalui
`ALTER TABLE` apabila diperlukan.

## Pengekalan & Pembersihan

Kawalan persekitaran untuk pengekalan log dan had baris ialah:

| Env var                     | Lalai    | Berlaku untuk                                    |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Potongan penutup baris untuk `call_logs`         |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Potongan penutup baris untuk `proxy_logs`        |

Pembersihan permulaan dan sejarah penggunaan berjadual kedua-duanya menggunakan `retention.usageHistory`, dilanjutkan mengikut keperluan untuk menutup tetingkap had penggunaan yang aktif. Jika pas permulaan tidak dapat membaca dasar itu, ia melangkau pemadaman sejarah penggunaan.

`cleanupExpiredLogs()` menjalankan pas pengekalan. Ia dijadualkan selepas permulaan pelayan dari `src/instrumentation-node.ts` tanpa menunggu, jadi permulaan tidak menunggu tunggakan `usage_history` tamat tempoh yang besar untuk digulung dan dipadamkan. Pas berjalan di latar belakang satu UTC hari setiap penyata dan menghasilkan antara hari (gulungan dan pemadaman setiap hari masih dilaksanakan serentak pada SQLite), dan pas pengekalan yang dijadualkan bersiri di belakangnya dan bukannya bertindih. Setiap larian merekodkan peristiwa audit `compliance.cleanup` dengan kiraan pemadaman setiap jadual, dan pas sejarah penggunaan merekodkan satu baris kemajuan setiap hari yang dipadamkan. Pemangkasan log proksi dikumpulkan (`BATCH_SIZE = 5000`) untuk mengelakkan kunci tulis panjang. Baris dan baris `call_logs` tamat tempoh melebihi had `call_logs` dipadamkan 500 pada satu masa. Pas menghasilkan gelung acara selepas setiap kelompok ini, jadi permintaan disampaikan di antaranya.

Pembersihan sejarah permintaan manual adalah berasingan daripada pengekalan. Halaman Log Permintaan memanggil `POST /api/settings/purge-request-history`, yang memadamkan `call_logs`, `request_detail_logs` warisan dan artifak permintaan setempat di bawah `${DATA_DIR}/call_logs/`.

Lalai ditakrifkan dalam `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Pilih Keluar (setiap kunci API )

kunci API boleh dibenderakan supaya trafik panggilan hiliran mereka tidak dilog. Bendera hidup pada jadual `api_keys` (`no_log INTEGER DEFAULT 0`) dan dicerminkan ke dalam set dalam memori untuk carian laluan panas.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pembantu (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — togol entri dalam ingatan
- `isNoLog(apiKeyId)` — diperiksa pada laluan permintaan; kembali kepada bacaan cache 30 s daripada `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, dipisahkan koma) — dipramuat ke dalam set dalam memori semasa but; berguna apabila anda tidak boleh menogol lajur secara langsung

Acara audit pentadbiran (log masuk, perubahan penyedia, panggilan alat MCP, dll.) adalah** bukan** dipengaruhi oleh `noLog` — hanya pengelogan trafik setiap permintaan akan diketepikan.

### Pilih keluar mengikut permintaan (`x-omniroute-no-log`)

Pelanggan boleh memilih permintaan inferens tunggal daripada kegigihan muatan tanpa membuat kunci khusus. Hantar `x-omniroute-no-log: true` atas permintaan (`1` dan `yes` juga diterima, tidak peka huruf besar-besaran). Ia terpakai pada setiap laluan sembang-keluarga yang berjalan melalui pengendali sembang: Selesai Sembang, Respons, Mesej, Selesai dan laluan yang serasi dengan Gemini. Baris log panggilan masih ditulis dengan cap masa, model, pembekal, status, tempoh dan kiraan token, tetapi `request_body`, `response_body`, ringkasan permintaan dan artifak saluran paip ditinggalkan.

Pengepala ialah ORed dengan bendera kunci: kunci tanpa log kekal tanpa log tanpa mengira pengepala dan pengepala tidak boleh mendayakan semula pengelogan untuk kunci tanpa log. Pengepala dilucutkan sebelum permintaan dimajukan ke hulu.

Pengepala ini tidak** bukan** lumpuhkan Pengekstrakan memori atau cache semantik. Hantar `x-omniroute-no-memory: true` dan `x-omniroute-no-cache: true` di sebelahnya apabila permintaan itu tidak boleh mengekalkan kandungan dalam subsistem tersebut sama ada.

## REST API

| Titik akhir                 | Kaedah | Penerangan                                       | Pengesahan |
| --------------------------- | ------ | ------------------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET`  | Entri audit pentadbir dinomborkan dengan penapis | pengurusan |
| `/api/mcp/audit`            | `GET`  | Entri audit alat MCP bernombor                   | (buka-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Statistik audit MCP agregat                      | (buka-sse) |

Tiada titik akhir eksport CSV dihantar hari ini eksport — dari papan pemuka atau tanya pangkalan data SQLite secara langsung.

### Menyoal `/api/compliance/audit-log`

Param pertanyaan yang disokong (semua pilihan, semua menggunakan padanan `LIKE %value%` untuk penapis teks):

- `action`, `actor`, `target`, `resourceType` (atau `resource_type`), `status`, `requestId` (atau `request_id`)
- `from` / `since`, `to` / `until` — ISO cap masa, atau tarikh sahaja (`YYYY-MM-DD`). Tarikh sahaja bermula pada UTC tengah malam dalam `from` / `since` dan termasuk sepanjang hari itu, dalam UTC, dalam `to` / `until`
- `limit` ( `50` lalai, `1` min, `500` maks )
- `offset` ( `0` lalai, `10_000` maks )

Jawapannya ialah susunan JSON. Metadata penomboran dikembalikan dalam pengepala: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Papan Pemuka

Papan pemuka memaparkan data audit di **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Halaman ini mempunyai dua tab:

- **Pematuhan** (`ComplianceTab.tsx`) — peristiwa audit pentadbir daripada
  `/api/compliance/audit-log`. Menapis mengikut jenis peristiwa, tahap keterukan (maklumat / amaran
  / kritikal, diterbitkan daripada tindakan + status), dan julat tarikh. Tahap keterukan
  dikira pada sisi klien daripada rentetan tindakan/status.
- **MCP** (`McpAuditTab.tsx`) — audit alat MCP daripada `/api/mcp/audit`, dengan
  penapis mengikut nama alat dan berjaya/gagal.

Kedua-dua tab menggunakan penomboran halaman dengan saiz halaman `50` (pematuhan) dan `25` (MCP).

## Pembantu Kelayakan Penyedia

`src/lib/compliance/providerAudit.ts` menyediakan pembantu pembentukan yang digunakan oleh laluan
pengurusan penyedia apabila ia menghasilkan peristiwa kelayakan:

- `summarizeProviderConnectionForAudit(connection)` — membuang `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, dan
  `providerSpecificData.consoleApiKey` sebelum syot kilat sambungan
  ditulis ke `details`.
- `getProviderAuditTarget(connection)` — membentuk rentetan
  `"<provider>:<name|id>"` yang stabil untuk medan `target`.
- `extractProviderWarnings(...payloads)` — mengimbas respons penyedia untuk
  amaran dasar/keselamatan (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) dan
  memaparkan sehingga 5 padanan, setiap satunya dipendekkan kepada 400 aksara.

## Amalan Terbaik

- Tandakan kunci API yang mengendalikan PII (undang-undang, perubatan dan sebagainya) dengan `noLog: true`.
- Laraskan `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` untuk memenuhi
  dasar pengekalan anda. Nilai lalai 7 hari adalah konservatif.
- Eksport jadual audit ke luar platform (`sqlite3 dump`) mengikut kekerapan yang
  diperlukan oleh program pematuhan anda — tiada pengarkiban terbina dalam.
- Jejaki kiraan `auth.login.failed` dan `auth.login.locked` untuk pengesanan
  serangan daya kasar.
- Apabila menambah titik akhir pentadbir baharu, panggil `logAuditEvent({ ... })` dengan rentetan tindakan
  `domain.verb.outcome` yang stabil dan hantarkan konteks permintaan melalui
  `getAuditRequestContext(request)` supaya IP dan `requestId` direkodkan
  secara automatik.

## Lihat Juga

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — penyamaran PII, suntikan gesaan
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog alat dan skop MCP
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — rujukan lengkap pemboleh ubah persekitaran
- Sumber: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
