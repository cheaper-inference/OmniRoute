# Webhooks (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sumber kebenaran:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute boleh menembak HTTP webhooks pada acara platform. Gunakannya untuk menyepadukan dengan Slack, PagerDuty, Datadog, perkhidmatan amaran dalaman atau mana-mana penerima HTTP.

Penghantar menandatangani setiap penghantaran dengan HMAC-SHA256, mencuba semula kegagalan sementara, menjejaki kesihatan penghantaran setiap webhook dan menyahdayakan titik akhir secara automatik yang terus gagal.

## Acara yang Disokong

Jenis `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) mentakrifkan peristiwa yang disokong:

| Peristiwa                 | Terbakar apabila                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Permintaan proksi berjaya diselesaikan                                                                                    |
| `request.failed`          | Permintaan proksi gagal selepas semua retries/fallback                                                                    |
| `quota.exceeded`          | Kunci API melepasi ambang budget/quota                                                                                    |
| `proxy.set_aside`         | Ahli kumpulan proksi diketepikan selepas penolakan berulang kali (peralihan sahaja)                                       |
| `proxy.pool.exhausted`    | Setiap ahli skop kumpulan proksi diketepikan                                                                              |
| `provider.reset_redeemed` | Gunakan tetapan semula bank secara automatik telah menebus kredit tetapan semula atau tetapan semula sesi mingguan Claude |
| `provider.exhausted`      | Setiap akaun penyedia sedang menyejukkan diri (paling banyak sekali bagi setiap pembekal setiap 10 minit)                 |
| `connection.auth_failed`  | Satu akaun gagal pengesahan atau memerlukan pengesahan semula (langganan eksplisit diperlukan)                            |
| `token.refresh_failed`    | Muat semula token OAuth gagal untuk sambungan pembekal (langganan eksplisit diperlukan)                                   |
| `test.ping`               | Peristiwa sintetik yang digunakan oleh titik akhir ujian                                                                  |

Langganan menerima `"*"` untuk acara standard. Tambahkan `"token.refresh_failed"` secara eksplisit untuk menerima makluman muat semula OAuth, termasuk semasa melanggan `"*"`. Makluman segar semula membawa pembekal, sambungan ID dan klasifikasi `refresh_failed` tetap. Bukti kelayakan dan butiran ralat huluan dikecualikan.

> Nota: API penghantar berwayar, tetapi tapak panggilan pengeluaran untuk beberapa acara bukan `test.ping` masih mendarat. Semak `grep dispatchEvent` untuk melihat laluan yang sedang menggunakan penghantar dalam keluaran anda.

### `connection.auth_failed`

Menamakan satu akaun (sambungan) kumpulan pembekal yang gagal pengesahan, jadi pengendali mengetahui tentang log masuk yang dibatalkan sementara penghala terus melayani pelanggan daripada akaun lain. Dua sumber menghantarnya:

- `stage: "request"`: permintaan langsung mendapat keputusan pengesahan 401/403 untuk akaun ini dan penghala telah diteruskan. Paling banyak sekali setiap akaun setiap 10 minit. Permintaan yang tokennya telah dimuat semula dalam masa dan percubaan semula berjaya tidak menghantar apa-apa.
- `needsReauth: true`: status akaun dipindahkan ke `expired` (token muat semula yang ditolak, token muat semula yang hilang, log masuk yang dibatalkan). Dihantar sekali setiap episod, tidak pernah ditolak; `stage` ialah `"request"` apabila permintaan langsung meletakkan akaun dan `"refresh"` untuk muat semula latar belakang dan pemeriksaan kesihatan. Pembekal bersara tidak dilaporkan.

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

`account` ialah nama paparan sambungan, atau e-mel bertopengnya. `code` ialah kod mesin pendek (kod ralat huluan atau kelas ralat OmniRoute); teks percuma digugurkan. Muatan tidak pernah membawa token, token muat semula atau badan tindak balas huluan.

Seperti `token.refresh_failed`, acara ini tidak dilindungi oleh langganan `*` : webhook menerimanya hanya apabila senarai acaranya menamakan `connection.auth_failed`.

## Seni bina

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Pekerja bermula dengan pelayan Node.js dan menyambung semula penghantaran yang belum selesai selepas dimulakan semula. Setiap penghantaran beratur membawa `X-Webhook-Id` yang sama pada semua percubaan. Mulakan semula selepas penerima menerima permintaan dan sebelum SQLite merekodkan hasilnya boleh menyebabkan pendua. Penerima boleh menggunakan ID untuk menyahduplikasi.

## Penandatanganan HMAC

Apabila webhook mempunyai `secret`, OmniRoute menandatangani isi JSON dan menghantar:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Nama pengepala menggunakan awalan `X-Webhook-*` (bukan `X-OmniRoute-*`). Nilai tandatangan
> ialah `sha256=<hex>` — sahkan awalan penuh.

Jika `createWebhook` dipanggil tanpa rahsia, modul DB akan menjana satu
(`whsec_<48 hex>`) supaya semua webhook ditandatangani secara lalai.

### Pengesahan pada penerima

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Sentiasa sahkan terhadap isi permintaan **mentah**, sebelum sebarang penghuraian JSON.

## Polisi Cuba Semula & Kegagalan

Penghantaran beratur menggunakan dasar berikut:

- Tamat masa 10 saat setiap percubaan (`AbortController`).
- HTTP 2xx dikira sebagai kejayaan.
- HTTP 4xx dan destinasi yang disekat gagal tanpa mencuba semula. Ubah hala disemak oleh pengawal URL keluar pada setiap lompatan.
- HTTP 5xx dan ralat rangkaian dicuba semula dengan pengunduran eksponen: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Selepas empat percubaan, penghantaran direkodkan sebagai gagal.
- Setiap penghantaran mengemas kini `last_triggered_at`, `last_status` dan sama ada menetapkan semula atau menambah `failure_count`.
- Webhook dengan `failure_count >= 10` dilumpuhkan secara automatik.

## Pangkalan data

Jadual `webhooks` (penghijrahan `011_webhooks.sql`):

| Lajur               | taip    | Nota                                                           |
| ------------------- | ------- | -------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                           |
| `url`               | TEXT    | URL destinasi                                                  |
| `events`            | TEXT    | susunan JSON ; `["*"]` lalai                                   |
| `secret`            | TEXT    | rahsia HMAC (dijana secara automatik jika tidak diberikan)     |
| `enabled`           | INT     | 0/1; lalai kepada 1                                            |
| `description`       | TEXT    | Label manusia pilihan                                          |
| `created_at`        | TEXT    | `datetime('now')`                                              |
| `last_triggered_at` | TEXT    | Dikemas kini pada setiap percubaan penghantaran                |
| `last_status`       | INT     | status HTTP percubaan terakhir (0 rangkaian = )                |
| `failure_count`     | INT     | Ditetapkan semula kepada 0 apabila berjaya, + 1 pada kegagalan |

Sejarah penghantaran dikekalkan dalam jadual `webhook_deliveries` khusus (penghijrahan `069_webhook_deliveries.sql`) apabila penghantaran mencapai hasil akhir, sebagai tambahan kepada pembilang agregat pada baris `webhooks`. Jadual `webhook_delivery_queue` menyimpan muatan yang belum selesai, kiraan percubaan dan jadual percubaan semula sehingga selesai. Metadata jenis (Slack / Discord / Telegram / pengubah muatan tersuai) telah ditambahkan oleh `070_webhooks_kind_metadata.sql`.

## REST API

Semua titik akhir memerlukan pengesahan pengurusan (`requireManagementAuth`).

| Titik akhir                     | Kaedah | Penerangan                                          |
| ------------------------------- | ------ | --------------------------------------------------- |
| `/api/webhooks`                 | GET    | Senaraikan webhooks (rahsia bertopeng)              |
| `/api/webhooks`                 | POST   | Buat webhook                                        |
| `/api/webhooks/[id]`            | GET    | Butiran webhook (rahsia penuh)                      |
| `/api/webhooks/[id]`            | PUT    | Kemas kini medan                                    |
| `/api/webhooks/[id]`            | DELETE | Alih keluar                                         |
| `/api/webhooks/[id]/test`       | POST   | Nyalakan `test.ping` (tidak cuba semula)            |
| `/api/webhooks/[id]/deliveries` | GET    | Percubaan penghantaran terbaharu untuk satu webhook |
| `/api/webhooks/validate-url`    | POST   | Pengesahan URL pra-penerbangan ( pengawal SSRF )    |

`GET /api/webhooks` menyembunyikan rahsia kepada `<first 10 chars>...` untuk mengelakkan kebocoran pada halaman penyenaraian. Gunakan `[id]` GET apabila anda benar-benar memerlukan rahsia itu.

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

Jika `secret` ditinggalkan, pelayan menjana rahsia `whsec_<hex>` dan mengembalikannya dalam respons.

### Uji webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Mengembalikan `{ delivered, status, error }`. Tiada percubaan semula — yang berguna untuk mengesahkan dengan cepat bahawa penerima menerima muatan dan tandatangan.

## Papan Pemuka

Halaman papan pemuka di `/dashboard/webhooks` (lihat
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) menyediakan:

- Mencipta/mengedit webhook dengan pemilih peristiwa
- Penunjuk status (aktif / tidak aktif / ralat) berdasarkan `enabled`,
  `failure_count`, dan `last_status`
- Penghantaran ujian dengan satu klik
- Togol manual untuk mengaktifkan/menyahaktifkan

## Contoh Muatan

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
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Struktur medan untuk peristiwa selain `test.ping` ditentukan oleh tapak panggilan yang
memancarkannya; anggap objek `data` sebagai serasi ke hadapan (tambah medan, jangan
bergantung pada ketiadaan medan).

## Amalan Terbaik

- **Sahkan tandatangan pada setiap penghantaran** terhadap isi mentah — ini menghalang
  POST palsu daripada sesiapa sahaja yang meneka URL webhook anda.
- **Berikan respons 2xx dalam masa ~5 saat** — penghantar tamat masa selepas 10 s. Penerima
  yang perlahan akan menghabiskan percubaan semula dan meningkatkan `failure_count`.
- **Pastikan pengendali bersifat idempoten** — percubaan semula dan semantik penghantaran
  sekurang-kurangnya sekali bermakna pendua mungkin berlaku.
- **Langgan secara minimum** — senaraikan hanya peristiwa yang benar-benar anda gunakan; `"*"` akan
  menambah kos pada penerima yang tidak anda kawal.
- **Pantau `failure_count`** — titik akhir dinyahaktifkan secara automatik selepas 10
  kegagalan berturut-turut; tetapkan semula dengan memanggil `PUT /api/webhooks/[id]` dengan `enabled: true`
  selepas membaiki penerima.
- **Putar rahsia secara berkala** — gunakan `PUT` untuk menetapkan `secret` baharu, gunakan nilai baharu
  pada penerima, dan sahkannya melalui titik akhir ujian.

## Lihat Juga

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — permukaan penuh API pengurusan
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantik pemutus litar / tempoh bertenang
  di sebalik kegagalan penyedia yang didedahkan melalui `request.failed`
- Sumber: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
