# Webhooks (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sumber kebenaran:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute dapat mengaktifkan webhook HTTP pada acara platform. Gunakan mereka untuk berintegrasi dengan Slack, PagerDuty, Datadog, layanan peringatan internal, atau penerima HTTP apa pun.

Petugas operator menandatangani setiap pengiriman dengan HMAC-SHA256, mencoba kembali kegagalan sementara, melacak kesehatan pengiriman per webhook, dan menonaktifkan secara otomatis titik akhir yang terus gagal.

## Acara yang Didukung

Tipe `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) mendefinisikan peristiwa yang didukung:

| Peristiwa                 | Kebakaran kapan                                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Permintaan yang diproksi berhasil diselesaikan                                                                             |
| `request.failed`          | Permintaan proksi gagal setelah semua retries/fallback                                                                     |
| `quota.exceeded`          | Kunci API melintasi ambang batas budget/quota                                                                              |
| `proxy.set_aside`         | Anggota kumpulan proxy disisihkan setelah penolakan berulang kali (hanya transisi)                                         |
| `proxy.pool.exhausted`    | Setiap anggota ruang lingkup kumpulan proksi disisihkan                                                                    |
| `provider.reset_redeemed` | Terapkan otomatis penyetelan ulang bank yang menukarkan kredit penyetelan ulang atau penyetelan ulang sesi mingguan Claude |
| `provider.exhausted`      | Setiap akun penyedia mengalami masa pendinginan (paling banyak satu kali per penyedia setiap 10 menit)                     |
| `connection.auth_failed`  | Satu akun gagal autentikasi atau memerlukan autentikasi ulang (diperlukan langganan eksplisit)                             |
| `token.refresh_failed`    | Penyegaran token OAuth gagal untuk koneksi penyedia (diperlukan langganan eksplisit)                                       |
| `test.ping`               | Peristiwa sintetik yang digunakan oleh titik akhir pengujian                                                               |

Langganan menerima `"*"` untuk acara standar. Tambahkan `"token.refresh_failed"` secara eksplisit untuk menerima peringatan penyegaran OAuth, termasuk saat berlangganan `"*"`. Peringatan penyegaran membawa penyedia, koneksi ID dan klasifikasi `refresh_failed` tetap. Detail kredensial dan kesalahan upstream dikecualikan.

> Catatan: operator API terhubung dengan kabel, tetapi situs panggilan produksi untuk beberapa peristiwa non-`test.ping` masih terhubung. Periksa `grep dispatchEvent` untuk melihat jalur mana yang saat ini memanggil petugas operator dalam rilis Anda.

### `connection.auth_failed`

Memberi nama satu akun (koneksi) dari kumpulan penyedia yang gagal otentikasi, sehingga operator mengetahui tentang login yang dicabut sementara router terus melayani klien dari akun lain. Dua sumber mengirimkannya:

- `stage: "request"`: permintaan langsung mendapat keputusan autentikasi 401/403 untuk akun ini dan router melanjutkan. Maksimal satu kali per akun setiap 10 menit. Permintaan yang tokennya disegarkan tepat waktu dan percobaan ulangnya berhasil tidak mengirimkan apa pun.
- `needsReauth: true`: status akun dipindahkan ke `expired` (token penyegaran ditolak, token penyegaran hilang, login dicabut). Dikirim sekali per episode, tidak pernah dideduplikasi; `stage` adalah `"request"` ketika permintaan langsung memarkir akun dan `"refresh"` untuk penyegaran latar belakang dan pemeriksaan kesehatan. Penyedia pensiunan tidak dilaporkan.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` adalah nama tampilan koneksi, atau email terselubungnya. `code` adalah kode mesin pendek (kode kesalahan hulu atau kelas kesalahan OmniRoute); teks bebas dihilangkan. Payload tidak pernah membawa token, token penyegaran, atau badan respons hulu.

Seperti `token.refresh_failed`, acara ini tidak tercakup dalam langganan `*` : webhook menerimanya hanya jika daftar acaranya bernama `connection.auth_failed`.

## Arsitektur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Pekerja memulai dengan server Node.js dan melanjutkan pengiriman yang tertunda setelah restart. Setiap pengiriman yang diantri membawa `X-Webhook-Id` yang sama pada semua upaya. Restart setelah penerima menerima permintaan dan sebelum SQLite mencatat hasilnya dapat menyebabkan duplikat. Penerima dapat menggunakan ID untuk menghapus duplikat.

## Penandatanganan HMAC

Ketika webhook memiliki `secret`, OmniRoute menandatangani body JSON dan mengirim:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Nama header menggunakan prefiks `X-Webhook-*` (bukan `X-OmniRoute-*`). Nilai tanda tangan
> adalah `sha256=<hex>` — verifikasi prefiks lengkapnya.

Jika `createWebhook` dipanggil tanpa secret, modul DB akan menghasilkan secret
(`whsec_<48 hex>`) sehingga semua webhook ditandatangani secara default.

### Memverifikasi pada penerima

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Selalu lakukan verifikasi terhadap body permintaan **mentah**, sebelum parsing JSON apa pun.

## Kebijakan Coba Ulang & Kegagalan

Pengiriman yang antri menggunakan kebijakan berikut:

- Batas waktu 10 detik per upaya (`AbortController`).
- HTTP 2xx dianggap sukses.
- HTTP 4xx dan tujuan yang diblokir gagal tanpa mencoba lagi. Pengalihan diperiksa oleh penjaga URL keluar di setiap hop.
- HTTP 5xx dan kesalahan jaringan dicoba ulang dengan backoff eksponensial: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Setelah empat kali mencoba, pengiriman dicatat gagal.
- Setiap pengiriman memperbarui `last_triggered_at`, `last_status`, dan menyetel ulang atau menambah `failure_count`.
- Webhook dengan `failure_count >= 10` dinonaktifkan secara otomatis.

## Basis data

Tabel `webhooks` (migrasi `011_webhooks.sql`):

| Kolom               | Jenis   | Catatan                                                       |
| ------------------- | ------- | ------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                          |
| `url`               | TEXT    | Tujuan URL                                                    |
| `events`            | TEXT    | susunan JSON ; `["*"]` bawaan                                 |
| `secret`            | TEXT    | HMAC secret (dihasilkan secara otomatis jika tidak diberikan) |
| `enabled`           | INT     | 0/1; defaultnya adalah 1                                      |
| `description`       | TEXT    | Label manusia opsional                                        |
| `created_at`        | TEXT    | `datetime('now')`                                             |
| `last_triggered_at` | TEXT    | Diperbarui pada setiap upaya pengiriman                       |
| `last_status`       | INT     | status HTTP dari upaya terakhir (0 jaringan = )               |
| `failure_count`     | INT     | Reset ke 0 jika berhasil, + 1 jika gagal                      |

Riwayat pengiriman disimpan dalam tabel `webhook_deliveries` khusus (migrasi `069_webhook_deliveries.sql`) ketika pengiriman mencapai hasil akhir, selain penghitung agregat pada baris `webhooks`. Tabel `webhook_delivery_queue` menyimpan payload yang tertunda, jumlah percobaan dan jadwal percobaan ulang hingga selesai. Jenis metadata (Slack / Discord / Telegram / transformator muatan khusus) telah ditambahkan oleh `070_webhooks_kind_metadata.sql`.

## REST API

Semua titik akhir memerlukan autentikasi manajemen (`requireManagementAuth`).

| Titik akhir                     | Metode | Keterangan                                        |
| ------------------------------- | ------ | ------------------------------------------------- |
| `/api/webhooks`                 | GET    | Daftar webhook (rahasia terselubung)              |
| `/api/webhooks`                 | POST   | Buat webhook                                      |
| `/api/webhooks/[id]`            | GET    | Detail webhook (rahasia lengkap)                  |
| `/api/webhooks/[id]`            | PUT    | Perbarui bidang                                   |
| `/api/webhooks/[id]`            | DELETE | Menghapus                                         |
| `/api/webhooks/[id]/test`       | POST   | Tembakkan `test.ping` (tidak ada percobaan ulang) |
| `/api/webhooks/[id]/deliveries` | GET    | Upaya pengiriman terbaru untuk satu webhook       |
| `/api/webhooks/validate-url`    | POST   | Validasi URL pra-penerbangan (SSRF guard)         |

`GET /api/webhooks` menutupi rahasia `<first 10 chars>...` untuk menghindari kebocoran pada halaman daftar. Gunakan `[id]` GET ketika Anda benar-benar membutuhkan rahasianya.

### Buat webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Jika `secret` dihilangkan, server menghasilkan rahasia `whsec_<hex>` dan mengembalikannya sebagai respons.

### Uji webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Mengembalikan `{ delivered, status, error }`. Tidak ada percobaan ulang yang dilakukan — berguna untuk memvalidasi dengan cepat bahwa penerima menerima payload dan tanda tangan.

## Dasbor

Halaman dasbor di `/dashboard/webhooks` (lihat
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) menyediakan:

- Pembuatan/pengeditan webhook dengan pemilih peristiwa
- Indikator status (aktif / tidak aktif / mengalami galat) berdasarkan `enabled`,
  `failure_count`, dan `last_status`
- Pengiriman uji dengan sekali klik
- Tombol aktifkan/nonaktifkan secara manual

## Contoh Payload

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Pengiriman webhook uji dari OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Struktur bidang untuk peristiwa selain `test.ping` ditentukan oleh lokasi pemanggilan yang memancarkannya; perlakukan objek `data` sebagai kompatibel ke depan (tambahkan bidang, jangan bergantung pada ketiadaannya).

## Praktik Terbaik

- **Verifikasi tanda tangan pada setiap pengiriman** terhadap isi mentah — mencegah
  POST palsu dari siapa pun yang menebak URL webhook Anda.
- **Respons dengan 2xx dalam ~5 detik** — dispatcher mengalami timeout pada 10 dtk. Penerima
  yang lambat akan menghabiskan percobaan ulang dan meningkatkan `failure_count`.
- **Buat handler idempoten** — percobaan ulang dan semantik pengiriman setidaknya sekali
  berarti duplikat mungkin terjadi.
- **Berlangganan seminimal mungkin** — cantumkan hanya peristiwa yang benar-benar Anda gunakan; `"*"` akan
  menambah beban pada penerima yang tidak Anda kendalikan.
- **Pantau `failure_count`** — endpoint dinonaktifkan secara otomatis setelah 10 kegagalan
  berturut-turut; atur ulang dengan memanggil `PUT /api/webhooks/[id]` dengan `enabled: true`
  setelah memperbaiki penerima.
- **Rotasi secret secara berkala** — kirim `PUT` dengan `secret` baru, deploy nilai baru
  ke penerima, lalu konfirmasikan melalui endpoint pengujian.

## Lihat Juga

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — cakupan lengkap API pengelolaan
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantik circuit breaker / cooldown
  di balik kegagalan penyedia yang diekspos melalui `request.failed`
- Sumber: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
