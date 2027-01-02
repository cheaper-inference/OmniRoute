# Notion Context Source (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Sumber rujukan utama:** `src/lib/notion/api.ts` (klien REST), `src/lib/db/notion.ts`
> (pengekalan token), `open-sse/mcp-server/tools/notionTools.ts` (6 alat MCP),
> `src/app/api/settings/notion/route.ts` (API tetapan). Pendaftaran alat dan pendawaian
> skop berada dalam `open-sse/mcp-server/server.ts`.

## Apakah ini

OmniRoute boleh menyambung kepada ruang kerja **Notion** sebagai **sumber konteks** — pangkalan
pengetahuan baca/tulis yang dicapai oleh ejen melalui pelayan MCP terbina dalam. Setelah token
integrasi Notion dikonfigurasikan, alat MCP membolehkan LLM mencari halaman dan pangkalan data,
membaca kandungan halaman dan pepohon blok, membuat pertanyaan terhadap pangkalan data dengan penapis/isihan, serta menambahkan
blok baharu — semuanya diproksikan melalui OmniRoute (dengan percubaan semula, tamat masa dan pengelasan ralat)
supaya model tidak pernah mengakses API Notion secara langsung.

Integrasi ini ialah pembalut ringkas dan diperkukuh untuk API REST Notion rasmi
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Klien
(`src/lib/notion/api.ts`) menambahkan:

- **Percubaan semula dengan sela masa eksponen** (sehingga 3 percubaan) untuk `429` dan `5xx`.
- **Tamat masa permintaan 55 saat** melalui `AbortController`.
- **Pengelasan ralat berjenis** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, mematuhi petunjuk `retry after`),
  `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Pembersihan mesej** yang membuang serpihan menyerupai surih tindanan sebelum dipaparkan.

## Persediaan

ada** tiada pembolehubah persekitaran** untuk token Notion — ia disimpan dalam jadual SQLite `key_value` ruang nama `notion`, kunci `integration_token`) melalui `src/lib/db/notion.ts`. Konfigurasikannya daripada** Sumber Konteks** tab papan pemuka Endpoint ( `NotionSourceCard` adik beradik `ObsidianSourceCard`), atau melalui tetapan REST API.

> [!NOTE]
> Tokennya ialah a** token integrasi dalaman Notion** . Buat penyepaduan di <https://www.notion.com/my-integrations>, kemudian kongsi pages/databases yang anda mahu OmniRoute akses dengan penyepaduan itu ( model kebenaran Notion adalah berasaskan perkongsian, bukan seluruh ruang kerja).

### Konfigurasikan melalui REST

```bash
# Save + validate the integration token (POST validates by issuing a test search)
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token":"ntn_xxx"}'

# Check connection status
curl http://localhost:20128/api/settings/notion

# Disconnect (clears the stored token)
curl -X DELETE http://localhost:20128/api/settings/notion
```

Ketiga-tiga kaedah memerlukan pengesahan papan pemuka (`isAuthenticated`). Pada `POST`, OmniRoute mula-mula menjalankan carian ujian 1 keputusan dengan token baharu. Jika Notion menolaknya, atau tidak dapat dihubungi, panggilan gagal dengan `400` dan token yang telah disimpan kekal di tempatnya. Token yang sah kemudian menggantikan yang disimpan; jika ia tidak boleh disimpan, panggilan gagal dengan `500`.

## alat MCP (6)

Ditakrifkan dalam `open-sse/mcp-server/tools/notionTools.ts`. Token diselesaikan pada masa panggilan melalui `getNotionToken()`; jika tiada yang dikonfigurasikan alat melemparkan `"Notion integration token not configured. Set it in Settings > Context Sources."`

| alat                         | Skop           | Penerangan                                                                                                       |
| ---------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Cari halaman dan pangkalan data mengikut pertanyaan teks (mengembalikan tajuk, IDs, URLs). bernombor muka surat. |
| `notion_get_page`            | `read:notion`  | Dapatkan kandungan dan metadata halaman dengan ID.                                                               |
| `notion_list_block_children` | `read:notion`  | Senaraikan semua kanak-kanak blok bagi blok atau halaman (pokok blok). bernombor muka surat.                     |
| `notion_query_database`      | `read:notion`  | Tanya pangkalan data dengan `filter` + `sorts` ( format Notion API ). bernombor muka surat.                      |
| `notion_get_database`        | `read:notion`  | Dapatkan schema/metadata pangkalan data dengan ID.                                                               |
| `notion_append_blocks`       | `write:notion` | Tambahkan kanak-kanak blok pada blok atau halaman sedia ada (maks 100 blok setiap permintaan).                   |

### Parameter input

- `notion_search` — `query` (1–500 aksara), `pageSize` (1–100, lalai 20), `startCursor` (pilihan).
- `notion_get_page` — `pageId` (32-char hex atau UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, lalai 50), `startCursor` (pilihan).
- `notion_query_database` — `databaseId`, `filter` (pilihan, format penapis Notion ), `sorts` (tatasusunan pilihan), `pageSize` (1–100, lalai 50), `startCursor` (pilihan).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (susun objek blok), `after` (kedudukan pilihan).

### Skop

Alat baca memerlukan `read:notion` dan alat tulis memerlukan `write:notion`. Skop dikuatkuasakan oleh `withScopeEnforcement()` dalam `open-sse/mcp-server/server.ts` apabila `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, dan sentiasa untuk pemanggil HTTP/SSE yang kunci API tidak mempunyai `manage`/`admin`; skop yang dibenarkan pemanggil datang daripada `OMNIROUTE_MCP_SCOPES` (dipisahkan koma) atau konteks skop kunci API yang disahkan. Lihat [MCP-SERVER.md](./MCP-SERVER.md) untuk model skop penuh.

## Titik Akhir

| Kaedah   | Laluan                 | Tujuan                                               |
| -------- | ---------------------- | ---------------------------------------------------- |
| `GET`    | `/api/settings/notion` | Mengembalikan `{ connected, hasToken }`.             |
| `POST`   | `/api/settings/notion` | Menyimpan + mengesahkan token integrasi.             |
| `DELETE` | `/api/settings/notion` | Memutuskan sambungan (mengosongkan token tersimpan). |

> Ini ialah laluan tetapan papan pemuka. **Tiada titik akhir proksi Notion `/v1`
> awam** — Notion dicapai secara eksklusif melalui alat MCP di atas.

## Kes penggunaan

- **Jawapan berasaskan pengetahuan** — benarkan ejen menggunakan `notion_search` pada ruang kerja dan
  `notion_get_page` pada hasil teratas sebelum menjawab, supaya respons memetik dokumen dalaman sebenar.
- **Aliran kerja berasaskan pangkalan data** — gunakan `notion_query_database` pada pangkalan data tugas/CRM dengan
  penapis + isihan, kemudian ringkaskan atau utamakan baris.
- **Tulis balik / pengelogan** — gunakan `notion_append_blocks` untuk menambahkan nota mesyuarat, ringkasan
  pelaksanaan atau output ejen ke dalam halaman sedia ada (tambah sahaja; tiada suntingan yang merosakkan).
- **Penerokaan struktur** — gunakan `notion_list_block_children` untuk menelusuri pepohon blok halaman,
  atau `notion_get_database` untuk mengetahui skema sifat pangkalan data sebelum membuat pertanyaan padanya.

## Berkaitan

- [Pelayan MCP](./MCP-SERVER.md) — pengangkutan, penguatkuasaan skop, inventori alat lengkap.
- [Sumber Konteks Obsidian](./OBSIDIAN_CONTEXT.md) — sumber konteks terbina dalam yang lain.
- [Sistem Memori](./MEMORY.md) — memori perbualan berterusan (lapisan konteks pelengkap,
  disuntik secara automatik dan bukannya diambil melalui alat).
