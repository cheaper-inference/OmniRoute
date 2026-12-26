# OmniRoute MCP Server Documentation (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MCP-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/MCP-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/MCP-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/MCP-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MCP-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MCP-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/MCP-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MCP-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/MCP-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/MCP-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/MCP-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/MCP-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/MCP-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MCP-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MCP-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MCP-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MCP-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MCP-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MCP-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/MCP-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MCP-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MCP-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/MCP-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MCP-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MCP-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MCP-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MCP-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MCP-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MCP-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MCP-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/MCP-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MCP-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MCP-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MCP-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MCP-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MCP-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MCP-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MCP-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MCP-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MCP-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/MCP-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MCP-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MCP-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MCP-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MCP-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/MCP-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/MCP-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MCP-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MCP-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MCP-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MCP-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MCP-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MCP-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MCP-SERVER.md)

---

> Pelayan Model Context Protocol dengan 129 alat merangkumi operasi penghalaan, cache, pemampatan, memori, kemahiran, proksi, pool, Radar dan sumber konteks.
>
> Sumber kebenaran: `open-sse/mcp-server/server.ts` mengira nama alat yang berbeza dengan `countUniqueMcpTools()`. Ia menyertai takrifan kanonik dalam `schemas/tools.ts` dengan memori, kemahiran, kemahiran ejen, kemahiran GitHub, pool, gamification, plugin, Notion, Obsidian, korpus tempatan, mampatan dan modul Rosebud. Alat yang ditakrifkan dalam lebih daripada satu modul dikira sekali. Untuk nombor semasa, jalankan `npm run facts -- --key=code.mcpTools` daripada pembayaran sumber.

## Pemasangan

OmniRoute MCP terbina dalam. Mulakan dengan:

```bash
omniroute --mcp
```

Atau melalui pengangkutan terbuka:

```bash
# Streamable HTTP transport (default port 20128, in-process on the dashboard server)
omniroute                                          # start the dashboard server
omniroute mcp enable --transport streamable-http   # from another shell; HTTP is off by default
# Client endpoint: http://localhost:20128/api/mcp/stream
# stdio: omniroute --mcp
```

Pengangkutan HTTP (`sse` / `streamable-http`, disampaikan dalam proses oleh pelayan papan pemuka) dimatikan secara lalai dan sebelum ini hanya boleh ditukar daripada halaman `/dashboard/mcp`. Pada v3.8.51 CLI mempunyai pariti:

```bash
omniroute mcp status                                  # enabled/online, transport, tool count
omniroute mcp enable [--transport stdio|sse|streamable-http]
omniroute mcp disable
omniroute mcp restart                                 # resets active sse/streamable-http sessions
```

`mcp enable`/`mcp disable` PATCH `mcpEnabled` yang sama (dan secara pilihan `mcpTransport`) menetapkan togol papan pemuka melalui `/api/settings`. `mcp restart` memanggil `POST /api/mcp/restart`: ia meruntuhkan sesi `sse`/`streamable-http` aktif supaya permintaan seterusnya dimulakan semula dengan bersih, mengembalikan `409` jika MCP dilumpuhkan dan `501` untuk pengangkutan `stdio` (pelanggan stdio memiliki — subproses mereka sendiri, tiada pemegang dalam proses untuk dimulakan semula).

## Pengangkutan

Pelayan MCP mendedahkan tiga pengangkutan, semuanya disokong oleh kilang `createMcpServer()` yang sama:

| Pengangkutan      | di mana                                         | Bila nak guna                                                |
| :---------------- | :---------------------------------------------- | :----------------------------------------------------------- |
| `stdio`           | `open-sse/mcp-server/server.ts`                 | penyepaduan IDE (Claude Desktop, Cursor, dsb.)               |
| `sse`             | `POST/GET /api/mcp/sse` melalui `httpTransport` | pelanggan Browser/agent yang memerlukan aliran acara         |
| `streamable-http` | `POST/GET/DELETE /api/mcp/stream`               | Pelanggan HTTP berbilang sesi ( pengepala `mcp-session-id` ) |

Pengangkutan HTTP aktif (`sse` atau `streamable-http`) dipilih oleh tetapan `mcpTransport`. Menukar pengangkutan menutup sesi sedia ada pada pengangkutan lain.

### Akses jauh (urus pintasan skop)

[Aset dan alatan permainan Rosebud](../providers/ROSEBUD.md) memerlukan bukti kelayakan pengurusan dan pemanggil tempatan atau LAN. Sekatan sambungan kunci API juga dikenakan.

`/api/mcp/*` berada dalam peringkat LOCAL_ONLY (`src/server/authz/routeGuard.ts`). Pengawal laluan mengenali gelung balik dan rakan LAN persendirian yang dipercayai. Pelanggan lain boleh mencapai pengangkutan apabila pintasan `/api/mcp/` yang dikonfigurasikan didayakan dan mereka membentangkan `Authorization: Bearer <api-key>` dengan `mcp:connect`, `manage` atau `admin`. Sesi papan pemuka yang disahkan juga boleh memenuhi pintasan ini.

Untuk pelanggan jauh MCP sahaja, berikan `mcp:connect` serta skop alat yang diperlukannya; contohnya, `mcp:connect` dan `read:health` membenarkan menyambung dan memanggil `omniroute_get_health`. Skop sambungan sahaja tidak membenarkan operasi alat. Pemeriksaan skop alat adalah wajib untuk kekunci HTTP/SSE tanpa `manage` atau `admin`, tanpa mengira `OMNIROUTE_MCP_ENFORCE_SCOPES`.

```bash
# Create an OmniRoute key with mcp:connect and the required tool scopes.
# A key with manage or admin also passes the remote route gate.

# Then connect from a remote MCP client:
curl -i \
  -H "Host: your-public-host.example" \
  -H "Authorization: Bearer sk-…" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"my-client","version":"0"}}}' \
  https://your-public-host.example/api/mcp/stream
```

Pelanggan luaran yang tidak dapat memenuhi pintasan yang didayakan mengembalikan `403 LOCAL_ONLY`. Melumpuhkan `localOnlyManageScopeBypassEnabled` atau mengalih keluar awalan `/api/mcp/` menyahdayakan akses laluan luaran itu walaupun untuk kunci pengurusan. Awalan adik beradik `/api/cli-tools/runtime/*` sengaja tidak boleh dipintas — lihat [Peringkat Pengawal Laluan — Urus skop ukiran](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

### Pengesahan asal

Selepas pengesahan, setiap permintaan untuk `/api/mcp/*` — pengangkutan dan laluan pengurusan seperti `status`, `tools`, `audit` dan `restart` — mempunyai pengepala `Origin` yang disahkan, walau apa pun pemanggil (kunci API, token CLI, sesi papan pemuka atau gelung balik tanpa nama dengan log masuk dilumpuhkan). Ini ialah perlindungan pengikat semula DNS yang diperlukan oleh spesifikasi HTTP boleh strim MCP.

- **Tiada tajuk `Origin`** → dibenarkan. Pelanggan OmniRoute CLI, SDK dan IDE tidak menghantar satu.
- **dibenarkan `Origin`** → `localhost`, `127.0.0.1` atau `[::1]` pada mana-mana port, atau asal awam OmniRoute sendiri: `OMNIROUTE_PUBLIC_BASE_URL` / `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL`, asal proksi songsang yang dimajukan (`OMNIROUTE_TRUST_PROXY`, hanya apabila tiada URL asas ditetapkan), atau hos loopback/LAN IP langsung. Pengepala `Host` sahaja tidak pernah menjadikan asal usul dipercayai.
- **Mana-mana `Origin` lain, termasuk `null`** → `403` dengan badan ralat JSON-RPC: `id: null`, `error.code: -32000`, `error.data.code: "INVALID_ORIGIN"`. Sesi papan pemuka yang membentangkan token CSRF yang sah masih diterima, seperti penulisan papan pemuka lain.

Pelanggan MCP penyemak imbas yang berkhidmat di belakang proksi terbalik memerlukan `OMNIROUTE_PUBLIC_BASE_URL`; tiada senarai dibenarkan untuk asal usul lain. CORS preflight (`OPTIONS`) tidak disemak Asal; permintaan yang berikut ialah.

## Konfigurasi IDE

Lihat [Konfigurasi Klien MCP](../guides/SETUP_GUIDE.md#mcp-client-configuration) untuk penyediaan Claude Desktop,
Cursor, Cline dan klien MCP yang serasi.

---

## Alat Penting (14) — Fasa 1

| Alat                            | Skop                  | Penerangan                                                                                                                                |
| :------------------------------ | :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_get_health`          | `read:health`         | Masa operasi, memori, pemutus litar, had kadar, statistik cache                                                                           |
| `omniroute_list_combos`         | `read:combos`         | Semua kombo yang dikonfigurasikan berserta strategi (metrik pilihan)                                                                      |
| `omniroute_get_combo_metrics`   | `read:combos`         | Metrik prestasi untuk kombo tertentu                                                                                                      |
| `omniroute_switch_combo`        | `write:combos`        | Aktifkan atau nyahaktifkan kombo                                                                                                          |
| `omniroute_create_combo`        | `write:combos`        | Cipta kombo yang disahkan melalui API kombo sedia ada                                                                                     |
| `omniroute_check_quota`         | `read:quota`          | Kuota digunakan/jumlah, peratus yang berbaki, masa tetapan semula, kesihatan token                                                        |
| `omniroute_route_request`       | `execute:completions` | Hantar pelengkapan sembang melalui penghalaan OmniRoute                                                                                   |
| `omniroute_cost_report`         | `read:usage`          | Laporan kos mengikut tempoh (sesi/hari/minggu/bulan)                                                                                      |
| `omniroute_list_models_catalog` | `read:models`         | Katalog model lengkap berserta keupayaan, status dan harga                                                                                |
| `omniroute_radar_catalog`       | `read:radar`          | Katalog Radar bertandatangan setempat; penapis penyedia/keluarga pilihan                                                                  |
| `omniroute_tool_search`         | `read:tools`          | Temui alat daripada katalog MCP yang didaftarkan                                                                                          |
| `omniroute_web_search`          | `execute:search`      | Carian web melalui penyedia carian yang dikonfigurasikan. Bukan X/Twitter.                                                                |
| `omniroute_x_search`            | `execute:search`      | Cari X melalui xAI/SuperGrok, atau pilih `xquik-search` untuk hasil API Xquik. Memerlukan kelayakan untuk bahagian belakang yang dipilih. |
| `omniroute_web_fetch`           | `execute:search`      | Ambil kandungan web melalui penyedia pengambilan yang dikonfigurasikan                                                                    |

## Alat Lanjutan (11) — Fasa 2

| Alat                               | Skop                                 | Penerangan                                                                                                           |
| :--------------------------------- | :----------------------------------- | :------------------------------------------------------------------------------------------------------------------- |
| `omniroute_simulate_route`         | `read:health`, `read:combos`         | Simulasi penghalaan percubaan tanpa pelaksanaan dengan pepohon sandaran                                              |
| `omniroute_set_budget_guard`       | `write:budget`                       | Bajet sesi dengan tindakan penurunan taraf/sekatan/amaran                                                            |
| `omniroute_set_routing_strategy`   | `write:combos`                       | Kemas kini strategi gabungan semasa masa jalan (keutamaan/berwajaran/automatik/dll.)                                 |
| `omniroute_set_resilience_profile` | `write:resilience`                   | Gunakan pratetap daya tahan `aggressive` / `balanced` / `conservative`                                               |
| `omniroute_test_combo`             | `execute:completions`, `read:combos` | Ujian langsung bagi setiap penyedia dalam gabungan menggunakan panggilan huluan sebenar                              |
| `omniroute_get_provider_metrics`   | `read:health`                        | Metrik setiap penyedia dengan kependaman p50/p95/p99 dan keadaan pemutus litar                                       |
| `omniroute_best_combo_for_task`    | `read:combos`, `read:health`         | Syorkan gabungan mengikut jenis tugas dengan kekangan bajet/kependaman                                               |
| `omniroute_explain_route`          | `read:health`, `read:usage`          | Terangkan sebab permintaan dihalakan kepada penyedia (faktor pemarkahan + sandaran)                                  |
| `omniroute_get_session_snapshot`   | `read:usage`                         | Petikan penuh sesi: kos, token, model/penyedia utama, ralat, kawalan bajet                                           |
| `omniroute_db_health_check`        | `read:health`, `write:resilience`    | Diagnosis (dan pembaikan automatik pilihan) penyimpangan pangkalan data seperti rujukan gabungan rosak / baris yatim |
| `omniroute_sync_pricing`           | `pricing:write`                      | Segerakkan data harga daripada sumber luaran (LiteLLM); menyokong `dryRun`                                           |

## Alat Cache (2)

| Alat                    | Skop          | Penerangan                                                    |
| :---------------------- | :------------ | :------------------------------------------------------------ |
| `omniroute_cache_stats` | `read:cache`  | Statistik cache semantik, cache gesaan dan keidempotenan      |
| `omniroute_cache_flush` | `write:cache` | Kosongkan cache secara global atau mengikut tandatangan/model |

## Alat Mampatan (13)

| alat                                | Skop                | Penerangan                                                                                                                   |
| :---------------------------------- | :------------------ | :--------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Tetapan mampatan, ringkasan analitis dan statistik sedar cache (termasuk metadata `analytics.mcpDescriptionCompression` )    |
| `omniroute_compression_configure`   | `write:compression` | Konfigurasikan mod mampatan, ambang, nisbah sasaran, pemeliharaan segera sistem, togol mampatan perihalan MCP                |
| `omniroute_set_compression_engine`  | `write:compression` | Pilih enjin aktif (off/caveman/rtk/stacked) dan keamatan Caveman/RTK                                                         |
| `omniroute_list_compression_combos` | `read:compression`  | Senaraikan gabungan mampatan yang dinamakan dan saluran paip enjinnya                                                        |
| `omniroute_compression_combo_stats` | `read:compression`  | Analitis dikumpulkan mengikut kombo mampatan dan enjin                                                                       |
| `omniroute_ccr_store`               | `write:compression` | Simpan kandungan terpencil pemanggil dalam stor CCR dalam memori yang dibatasi dan kembalikan penanda serta rujukan `ccr://` |
| `omniroute_ccr_retrieve`            | `read:compression`  | Dapatkan kandungan CCR sepenuhnya atau dengan mod kepala, ekor, garisan, grep dan statistik                                  |
| `omniroute_ccr_inspect`             | `read:compression`  | Periksa metadata CCR milik pemanggil tanpa mengembalikan kandungan                                                           |
| `omniroute_ccr_list`                | `read:compression`  | Senaraikan metadata bernombor untuk blok CCR milik pemanggil                                                                 |
| `omniroute_ccr_delete`              | `write:compression` | Padamkan blok CCR milik pemanggil                                                                                            |
| `omniroute_ccr_stats`               | `read:compression`  | Laporkan penggunaan memori skop pemanggil, pembilang kitaran hayat dan had stor                                              |
| `omniroute_rtk_discover`            | `read:compression`  | Temui bunyi yang berulang dalam sampel keluaran RTK ikut serta                                                               |
| `omniroute_rtk_learn`               | `read:compression`  | Hasilkan draf penapis RTK yang boleh disemak daripada sampel ikut serta                                                      |

entri CCR menggunakan stor dua peringkat: peringkat dalam memori yang panas disandarkan, pada masa jalan bukan awan tempatan, oleh peringkat SQLite yang tahan lama (`ccr_blocks`, dihidupkan secara lalai) supaya satu blok bertahan dalam pengusiran atau dimulakan semula sehingga TTL kehabisan — kecuali menyekat melebihi 512 KB, masa jalan awan, dan `COMPRESSION_CCR_DURABLE_STORE=false` kekal memori. Tulisan yang tahan lama adalah usaha terbaik: ia digugurkan sementara 1,000 tulisan sedang menunggu, dan penulisan SQLite yang gagal dilog, tidak dicuba semula, supaya sekatan itu hilang semasa dimulakan semula. Setiap blok dihadkan kepada 2 MiB, setiap prinsipal kepada 16 MiB dan kedai global kepada 64 MiB. Entri lalai kepada TTL 24 jam (maksimum tujuh hari). Pendapatan MCP penuh adalah terhad kepada 256 KiB; blok yang lebih besar kekal tersedia melalui mod julat dan grep. Penyimpanan, pengambilan semula, penyenaraian, pemeriksaan, pemadaman dan statistik diasingkan oleh prinsipal kunci API yang disahkan. Rekod audit mengandungi cincangan dan metadata saiz, bukan kandungan. Butiran menghadap operator (dua penanda, prasyarat pelanggan, `codemode:false`, skop setiap alat, penomboran dan matriks diagnostik) hidup dalam [Enjin Mampatan → Prasyarat / panduan pengendali](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

`omniroute_compression_status` melaporkan pemampatan perihalan MCP secara berasingan di bawah `analytics.mcpDescriptionCompression`. Nilai tersebut ialah anggaran saiz metadata untuk perihalan boleh senarai MCP (`tools`, `prompts`, `resources` dan `resourceTemplates`); ia bukan resit penggunaan pembekal dan ditandakan dengan `source: "mcp_metadata_estimate"`.

### Penapis Pokok Kebolehcapaian MCP (v3.8.0)

Berpisah daripada alat pemampatan di atas, OmniRoute menyertakan penapis selepas pelaksanaan yang memampatkan** hasil alat** alat MCP browser/accessibility sebelum ia dikembalikan kepada ejen. Penapis ini sendiri bukanlah alat — ia berjalan secara telus pada mana-mana hasil alat yang mengandungi teks kebolehaksesan bertele-tele atau petikan pelayar (≥ 2000 aksara).

Tingkah laku utama:

- Meruntuhkan ≥ 30 baris adik beradik berulang berturut-turut ke dalam ringkasan ekor + kepala
- Memelihara sauh `[ref=eXX]` yang diperlukan oleh Playwright/computer-use
- Teks besar yang dipotong keras (> 50,000 aksara) dengan petunjuk navigasi
- Penjimatan yang dijangkakan:** 60–80%** pada muatan syot kilat penyemak imbas

Konfigurasi: `compression.mcpAccessibility` dalam tetapan global (migrasi 056). Pelaksanaan: `open-sse/services/compression/engines/mcpAccessibility/`. Dokumen penuh: [Enjin Mampatan — MCP Penapis Pokok Kebolehcapaian](../compression/COMPRESSION_ENGINES.md#mcp-accessibility-tree-filter).

Lihat [Enjin Mampatan](../compression/COMPRESSION_ENGINES.md) dan [Mampatan RTK](../compression/RTK_COMPRESSION.md) untuk model mampatan masa jalan di sebalik alatan ini.

## Alat 1Proxy (3)

| Alat                        | Skop           | Penerangan                                                                                       |
| :-------------------------- | :------------- | :----------------------------------------------------------------------------------------------- |
| `omniroute_oneproxy_fetch`  | `read:proxies` | Dapatkan proksi percuma daripada pasaran 1proxy (penapis protokol/negara/kualiti/had)            |
| `omniroute_oneproxy_rotate` | `read:proxies` | Dapatkan proksi tersedia yang seterusnya mengikut strategi (`random` / `quality` / `sequential`) |
| `omniroute_oneproxy_stats`  | `read:proxies` | Statistik kumpulan, status penyegerakan, taburan mengikut protokol dan negara                    |

## Alat Memori (3)

Ditakrifkan dalam `open-sse/mcp-server/tools/memoryTools.ts`. Pengesahan/skop dikuatkuasakan melalui saluran skop MCP standard.

| Alat                      | Skop           | Penerangan                                                                                          |
| :------------------------ | :------------- | :-------------------------------------------------------------------------------------------------- |
| `omniroute_memory_search` | `read:memory`  | Cari memori mengikut pertanyaan / jenis / kunci API dengan penguatkuasaan belanjawan token          |
| `omniroute_memory_add`    | `write:memory` | Tambah entri memori baharu (`factual` / `episodic` / `procedural` / `semantic`)                     |
| `omniroute_memory_clear`  | `write:memory` | Kosongkan memori untuk kunci API, dengan pilihan penapisan mengikut jenis atau cap masa `olderThan` |

## Alat Kemahiran (4)

Ditakrifkan dalam `open-sse/mcp-server/tools/skillTools.ts`. Disokong oleh `src/lib/skills/registry` + `src/lib/skills/executor`.

| Alat                          | Skop             | Penerangan                                                                                             |
| :---------------------------- | :--------------- | :----------------------------------------------------------------------------------------------------- |
| `omniroute_skills_list`       | `read:skills`    | Senaraikan kemahiran berdaftar dengan pilihan penapisan mengikut kunci API, nama atau status didayakan |
| `omniroute_skills_enable`     | `write:skills`   | Dayakan atau nyahdayakan kemahiran tertentu mengikut ID                                                |
| `omniroute_skills_execute`    | `execute:skills` | Laksanakan kemahiran dengan input yang diberikan dan kembalikan rekod pelaksanaan                      |
| `omniroute_skills_executions` | `read:skills`    | Senaraikan sejarah pelaksanaan kemahiran terkini                                                       |

## Sumber Konteks Notion (6)

Ditakrifkan dalam `open-sse/mcp-server/tools/notionTools.ts`. Token disimpan dalam jadual `key_value` melalui `src/lib/db/notion.ts`. Klien REST dalam `src/lib/notion/api.ts`. API tetapan dalam `src/app/api/settings/notion/route.ts`. UI papan pemuka dalam `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx`.

Konfigurasikan token integrasi Notion anda daripada tab **Sumber Konteks** dalam papan pemuka Endpoint, atau melalui API REST:

```bash
# Tetapkan token
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token": "ntn_..."}'

# Semak status
curl http://localhost:20128/api/settings/notion

# Putuskan sambungan
curl -X DELETE http://localhost:20128/api/settings/notion
```

| Alat                         | Skop           | Penerangan                                                                    |
| :--------------------------- | :------------- | :---------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Carian teks penuh merentasi semua halaman dan pangkalan data                  |
| `notion_get_page`            | `read:notion`  | Dapatkan halaman mengikut ID berserta sifatnya                                |
| `notion_list_block_children` | `read:notion`  | Senaraikan blok anak bagi halaman atau blok                                   |
| `notion_query_database`      | `read:notion`  | Buat pertanyaan pangkalan data dengan penapis, susunan dan penomboran halaman |
| `notion_get_database`        | `read:notion`  | Dapatkan skema pangkalan data mengikut ID                                     |
| `notion_append_blocks`       | `write:notion` | Tambahkan blok anak pada blok induk (maksimum 100 bagi setiap permintaan)     |

## Alat Katalog Kemahiran Ejen (3)

Ditakrifkan dalam `open-sse/mcp-server/tools/agentSkillTools.ts`. Disokong oleh `src/lib/agentSkills/catalog`. Alat ini mendedahkan katalog dokumentasi Kemahiran Ejen yang mengandungi 45 entri kepada klien MCP dan ejen luaran. Skop: `read:catalog`.

| Alat                              | Skop           | Penerangan                                                                                                                                               |
| :-------------------------------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | `read:catalog` | Senaraikan kesemua 45 kemahiran ejen dengan penapis pilihan `category` (api\|cli) dan `area`; mengembalikan metadata + liputan                           |
| `omniroute_agent_skills_get`      | `read:catalog` | Dapatkan metadata penuh + kandungan SKILL.md untuk satu kemahiran berdasarkan `id` kanonik                                                               |
| `omniroute_agent_skills_coverage` | `read:catalog` | Statistik liputan: bilangan daripada 23 kemahiran API, 21 CLI dan 1 konfigurasi yang mempunyai fail SKILL.md dalam sistem fail berbanding jumlah katalog |

Lihat [AGENT-SKILLS.md](./AGENT-SKILLS.md) untuk katalog penuh dan cara ejen luaran menggunakannya.

## Rangka Kerja Berkaitan (v3.8.0)

Inventori alat MCP di atas (dikira oleh `countUniqueMcpTools()`) sengaja diskop kepada operasi routing/cache/compression/memory/skills/proxy/context-source masa jalan. Dua rangka kerja bersebelahan dihantar bersama pelayan MCP dalam v3.8.0 dan didokumenkan secara berasingan:

### Ejen Awan

Ejen Awan ialah ejen pengekodan AI luar proses (codex-cloud, cursor-cloud, devin, jules) yang disepadukan ke dalam
OmniRoute melalui model sambungan yang sama seperti yang digunakan untuk penyedia LLM. Ejen ini didedahkan melalui
permukaan REST tersendiri (`/api/v1/agents/*`) dan **bukan** sebahagian daripada katalog alat MCP
— memanggil Ejen Awan tidak menggunakan skop MCP.

- Pelaksanaan: `src/lib/cloudAgent/` (`registry.ts`, `agents/codex.ts`, `agents/cursor.ts`, `agents/devin.ts`, `agents/jules.ts`).
- Kitar hayat: `createTask`, `getStatus`, `approvePlan`, `sendMessage`, `listSources`.
- Dokumentasi: [docs/frameworks/CLOUD_AGENT.md](./CLOUD_AGENT.md).

### Kawalan Keselamatan

Kawalan keselamatan ialah penapis pra/pasca pelaksanaan (vision-bridge, pii-masker, prompt-injection)
yang digunakan dalam saluran sembang. Penapis ini dijalankan sebelum lapisan alat/laluan MCP dicapai
dan mengeluarkan pelanggaran berstruktur kepada saluran audit; penapis ini tidak dipanggil sebagai alat MCP.

- Pelaksanaan: `src/lib/guardrails/`.
- Dokumentasi: [docs/security/GUARDRAILS.md](../security/GUARDRAILS.md).

Apabila menyahpepijat panggilan MCP yang kelihatan disekat, semak kedua-dua log audit MCP
(entri `scope_denied:*`) dan jejak audit kawalan keselamatan — permintaan mungkin ditolak oleh
kawalan keselamatan **sebelum** ia mencapai lapisan penguatkuasaan skop MCP.

---

## Titik Akhir REST API

| Titik Akhir            | Kaedah                | Penerangan                                                                                            | Pengesahan                  |
| :--------------------- | :-------------------- | :---------------------------------------------------------------------------------------------------- | :-------------------------- |
| `/api/mcp/status`      | `GET`                 | Status pelayan: denyutan jantung, keadaan pengangkutan HTTP, ringkasan aktiviti audit                 | Pengurusan (sesi/pentadbir) |
| `/api/mcp/tools`       | `GET`                 | Katalog alat (nama, penerangan, skop, fasa, titik akhir sumber)                                       | Pengurusan                  |
| `/api/mcp/sse`         | `GET` / `POST`        | Titik akhir pengangkutan SSE (dikawal oleh `mcpEnabled` + `mcpTransport === "sse"`)                   | Kunci API + skop            |
| `/api/mcp/stream`      | `POST`/`GET`/`DELETE` | Pengangkutan HTTP boleh distrim (menggunakan pengepala `mcp-session-id`; `DELETE` menamatkan sesi)    | Kunci API + skop            |
| `/api/mcp/audit`       | `GET`                 | Entri log audit daripada `mcp_tool_audit` (penapis: `limit`, `offset`, `tool`, `success`, `apiKeyId`) | Pengurusan                  |
| `/api/mcp/audit/stats` | `GET`                 | Statistik audit teragregat (`totalCalls`, `successRate`, `avgDurationMs`, alat teratas)               | Pengurusan                  |

Fail sumber: `src/app/api/mcp/{status,tools,sse,stream,audit,audit/stats}/route.ts`.

Kedua-dua pengangkutan SSE dan HTTP Boleh Distrim disekat sehingga pelayan MCP didayakan dalam Tetapan (`mcpEnabled`) dan `mcpTransport` yang sesuai dipilih. Jika pengangkutan yang salah dikonfigurasikan, laluan tersebut mengembalikan HTTP 400 dengan petunjuk untuk menukar tetapan.

---

## Pengesahan & Skop

panggilan alat MCP membaca rentetan skop daripada pemanggil. Cek itu adalah salah satu daripada tiga ruang nama bebas. Pas daripada satu pemeriksa bukan pas daripada yang lain. Peraturannya ialah [tiga ruang nama skop](#three-scope-namespaces). Katalog alat ialah [skop alat MCP](#mcp-tool-scopes).

### Tiga ruang nama skop

`manage` pada kunci API, `read:compression` pada alat MCP dan `read` pada token akses `oma_live_…` ialah tiga geran berbeza. Pemanggil yang menghantar token akses `read` ke laluan pengurusan yang bermutasi mendapat HTTP 403 `Access token scope 'read' is insufficient; 'write' required.` Kedudukan itu ialah `scopeSatisfies`. Ia tidak merujuk jadual MCP, dan padanan MCP tidak merujuknya.

| Ruang nama           | Tauliah                                                                                | Pemeriksa                        | Pas membenarkan                                                    |
| :------------------- | :------------------------------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------- |
| Pengurusan kunci API | `api_keys.scopes`                                                                      | `hasManageScope`                 | Pengurusan REST untuk kunci Pembawa itu                            |
| Aditif kunci API     | tatasusunan yang sama, satu rentetan yang tepat                                        | pembantu yang dinamakan di bawah | Hanya satu keupayaan itu                                           |
| skop alat MCP        | tatasusunan yang sama, lain MCP `_meta` (HTTP/SSE sahaja), lain `OMNIROUTE_MCP_SCOPES` | `scopeMatches`                   | Alat itu, sebaik sahaja penguatkuasaan dihidupkan                  |
| Token akses          | `oma_live_…`                                                                           | `scopeSatisfies`                 | Laluan pengurusan yang kaedah dan laluannya memerlukan pangkat itu |

Mencetak setiap kelayakan diliputi dalam [Pengesahan Pengurusan](../guides/MANAGEMENT-AUTH.md).

#### Skop kunci API

Satu tatasusunan `api_keys.scopes` menyuap dua kerja. Mereka menggunakan fungsi yang berbeza.

**Pengurusan REST.** `manage` dan `admin` ialah ahli `MANAGEMENT_API_KEY_SCOPES` (`src/shared/constants/managementScopes.ts`). `hasManageScope` ialah yang membenarkan laluan pengurusan untuk kunci itu. `admin` berkemampuan pengurusan pada laluan tersebut. Perkataan `admin` di sini bukanlah pangkat token akses dan ia tidak berkembang menjadi skop alat MCP.

**Rentetan tambahan.** Setiap satu adalah ujian keahlian yang tepat, dan setiap satu kekal di luar `MANAGEMENT_API_KEY_SCOPES`.

| Skop                           | Pas membenarkan                                                                                                                                                        |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mcp:connect`                  | Ukiran `/api/mcp/` LOCAL_ONLY bukan gelung sahaja (`hasMcpConnectOrManageScope`). Kunci dengan `manage` atau `admin` masih melepasi ukiran itu.                        |
| `self:usage`                   | `GET /api/v1/me/status` untuk kunci ini (`src/app/api/v1/me/status/route.ts`). `POST /api/keys` menambah skop ini pada create (`normalizeSelfServiceScopesForCreate`). |
| `self:account-quota`           | Kuota akaun huluan dalam muatan status tersebut (`src/lib/usage/apiKeySelfService.ts`). Laluan status masih memerlukan `self:usage`.                                   |
| `policy:bypass-provider-quota` | Panggilan inferens kunci ini langkau dasar kuota pembekal (`hasProviderQuotaBypassScope` dalam `src/sse/handlers/chat.ts`).                                            |

#### Padanan

Katalog ialah jadual di bawah [skop alat MCP](#mcp-tool-scopes). Jangan anggap `MCP_SCOPE_LIST` dalam `src/shared/constants/mcpScopes.ts` sebagai katalog itu: ia adalah subset bertaip asal. Alat kemudiannya mengisytiharkan skop lanjut di sebelahnya (`read:notion`, `read:skills`, `read:local-corpus` dan seluruh jadual).

`evaluateToolScopes` dalam `open-sse/mcp-server/scopeEnforcement.ts` membenarkan panggilan apabila setiap skop yang diperlukan sepadan dengan beberapa skop yang diberikan:

- `*` sepadan dengan setiap skop yang diperlukan.
- Skop diberikan yang berakhir dengan `*` sepadan dengan skop yang diperlukan yang bermula dengan awalan sebelum bintang. `read:*` sepadan `read:compression`.
- Setiap skop lain yang diberikan hanya sepadan dengan rentetan yang diperlukan yang serupa.

Kunci yang skopnya ialah `["manage"]` gagal `scopeMatches` untuk `read:compression`. Panggilan yang sama gagal untuk `admin`, `mcp:connect`, `read` dan `write` apabila itu adalah satu-satunya rentetan yang diberikan. Tiada hierarki di kalangan skop alat MCP di luar `*` yang tertinggal.

`OMNIROUTE_MCP_ENFORCE_SCOPES=true` membolehkan penguatkuasaan secara global (lalai `false`). Penguatkuasaan juga wajib apabila HTTP/SSE menyelesaikan skop kunci daripada `authInfo` dan kunci tidak mempunyai `manage` atau `admin`, termasuk permintaan yang dibuat atas gelung balik. Dalam aliran yang tinggal, bendera global mengawal sama ada `evaluateToolScopes` menyemak katalog. HTTP/SSE mengikat `api_keys.scopes` kunci Pembawa kepada `authInfo` secara bebas daripada bendera tersebut (lihat [Per-kunci HTTP skop mengikat](#per-key-http-scope-binding-7895) ). Apabila tiada skop utama diselesaikan, set yang diberikan jatuh ke MCP `_meta` (hanya dihormati untuk pemanggil HTTP/SSE, dalam konteks HTTP auth; `_meta` pemanggil stdio diabaikan kerana klien mengawalnya dan ia tidak membawa identiti setiap pemanggil), kemudian `OMNIROUTE_MCP_SCOPES`.

#### Skop token akses

token `oma_live_…` (`src/lib/accessTokens/scopes.ts`) membawa `read`, `write` atau `admin`. `scopeSatisfies` ialah pangkat: `admin` meliputi `write` dan `read`, dan `write` meliputi `read`. Skop yang tidak diketahui tidak meliputi apa-apa.

`evaluateAccessTokenAuth` (`src/server/authz/accessTokenAuth.ts`) membandingkan kedudukan itu dengan `inferRequiredScope` (`src/server/authz/accessScopes.ts`):

- `GET`, `HEAD` dan `OPTIONS` memerlukan `read`.
- Setiap kaedah lain memerlukan `write`.
- Laluan dalam `ADMIN_SCOPE_PREFIXES` memerlukan `admin` untuk setiap kaedah. `/api/mcp` berada dalam senarai itu, jadi token akses `write` masih tidak boleh memanggil permukaan MCP HTTP.
- Laluan dalam `ADMIN_MUTATION_PREFIXES` memerlukan `admin` hanya untuk mutasi.
- Laluan dalam `ADMIN_MUTATION_EXACT_PATHS` (`/api/settings`, `/api/settings/require-login`) memerlukan `admin` hanya untuk mutasi, dan hanya pada laluan tepat itu — sub-laluan `/api/settings/*` lain kekal `write`.

`PATCH /api/keys/{id}` ialah mutasi dan tiada dalam senarai pentadbir tersebut, jadi token `read` menerima 403 `Access token scope 'read' is insufficient; 'write' required.` A `write` atau token akses `admin` memenuhi laluan itu. Papan pemuka JWT, token id mesin CLI gelung balik dan kunci API dengan `manage` atau `admin` mengambil cawangan lain dan tidak dikecilkan oleh kedudukan ini.

Token akses yang melepasi `scopeSatisfies` untuk `/api/mcp` telah mengosongkan pintu pengurusan sahaja. Panggilan alat masih dijalankan `scopeMatches` terhadap skop kunci API. Kedudukan token akses bukan input kepada `scopeMatches`.

### skop alat MCP

Penguatkuasaan skop berpusat di `open-sse/mcp-server/scopeEnforcement.ts`. Setiap alat memerlukan skop khusus:

| Skop                  | Alatan                                                                                                                                                                      |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read:health`         | `get_health`, `get_provider_metrics`, `simulate_route`, `explain_route`, `best_combo_for_task`, `db_health_check`                                                           |
| `read:combos`         | `list_combos`, `get_combo_metrics`, `simulate_route`, `best_combo_for_task`, `test_combo`                                                                                   |
| `write:combos`        | `switch_combo`, `set_routing_strategy`                                                                                                                                      |
| `read:quota`          | `check_quota`                                                                                                                                                               |
| `read:usage`          | `cost_report`, `get_session_snapshot`, `explain_route`                                                                                                                      |
| `read:models`         | `list_models_catalog`                                                                                                                                                       |
| `execute:completions` | `route_request`, `test_combo`                                                                                                                                               |
| `execute:search`      | `web_search`, `x_search`, `web_fetch`                                                                                                                                       |
| `write:budget`        | `set_budget_guard`                                                                                                                                                          |
| `write:resilience`    | `set_resilience_profile`, `db_health_check`                                                                                                                                 |
| `pricing:write`       | `sync_pricing`                                                                                                                                                              |
| `read:cache`          | `cache_stats`                                                                                                                                                               |
| `write:cache`         | `cache_flush`                                                                                                                                                               |
| `read:compression`    | `compression_status`, `list_compression_combos`, `compression_combo_stats`                                                                                                  |
| `write:compression`   | `compression_configure`, `set_compression_engine`                                                                                                                           |
| `read:proxies`        | `oneproxy_fetch`, `oneproxy_rotate`, `oneproxy_stats`                                                                                                                       |
| `read:notion`         | `notion_search`, `notion_get_page`, `notion_list_block_children`, `notion_query_database`, `notion_get_database`                                                            |
| `write:notion`        | `notion_append_blocks`                                                                                                                                                      |
| `read:memory`         | `memory_search`                                                                                                                                                             |
| `write:memory`        | `memory_add`, `memory_clear`                                                                                                                                                |
| `read:skills`         | `skills_list`, `skills_executions`                                                                                                                                          |
| `write:skills`        | `skills_enable`                                                                                                                                                             |
| `execute:skills`      | `skills_execute`                                                                                                                                                            |
| `read:catalog`        | `agent_skills_list`, `agent_skills_get`, `agent_skills_coverage`                                                                                                            |
| `read:tools`          | `omniroute_tool_search`                                                                                                                                                     |
| `read:radar`          | `omniroute_radar_catalog`                                                                                                                                                   |
| `read:gamification`   | `gamification_profile`, `gamification_rank`, `gamification_leaderboard`, `gamification_badges`, `gamification_servers`, `gamification_anomalies`                            |
| `write:gamification`  | `gamification_invite`, `gamification_transfer`                                                                                                                              |
| `read:plugins`        | `plugin_list`, `plugin_executions`                                                                                                                                          |
| `write:plugins`       | `plugin_scan`, `plugin_install`, `plugin_uninstall`, `plugin_activate`, `plugin_deactivate`, `plugin_configure`                                                             |
| `read:obsidian`       | 13 alat baca — `obsidian_list_vault`, `obsidian_read_note`, `obsidian_search_simple`, `obsidian_search_structured`, `obsidian_get_periodic_note`, `obsidian_sync_status`, … |
| `write:obsidian`      | 9 alat tulis — `obsidian_write_note`, `obsidian_append_note`, `obsidian_patch_note`, `obsidian_move_note`, `obsidian_delete_note`, `obsidian_sync_trigger`, …               |
| `read:local-corpus`   | `local_corpus_search`, `local_corpus_read`, `local_corpus_status`                                                                                                           |

Skop kad bebas disokong: `read:*` memberikan semua skop baca, `*` memberikan akses penuh.

### `mcp:connect` — keupayaan laluan sempit (#7895)

Mencapai pengangkutan HTTP/SSE MCP (`/api/mcp/*`) dari gelung belakang luar atau LAN yang dipercayai memerlukan ukiran `/api/mcp/` LOCAL_ONLY (lihat `docs/security/ROUTE_GUARD_TIERS.md`). Dari segi sejarah, carve-out hanya menerima `manage` penuh /`admin` -scope API — terlalu luas untuk pemanggil yang hanya perlu bercakap MCP. `src/shared/constants/managementScopes.ts` kini mengeksport `MCP_CONNECT_SCOPE = "mcp:connect"`: skop sempit tambahan (sama duluan seperti `SELF_USAGE_SCOPE`) yang membenarkan ONLY pintasan `/api/mcp/` dalam `src/server/authz/policies/management.ts` — ia tidak memberikan akses laluan pengurusan lain dan sengaja disimpan OUT `MANAGEMENT_API_KEY_SCOPES`. Kunci pemegang `manage`/`admin` masih melepasi ukiran tidak berubah; `mcp:connect` ialah alternatif keistimewaan yang lebih rendah untuk pemanggil jauh MCP sahaja, disemak melalui `hasMcpConnectOrManageScope()`.

### Ikatan skop HTTP setiap kekunci (#7895)

Atas HTTP/SSE, `open-sse/mcp-server/httpTransport.ts` kini menyelesaikan `api_keys.scopes` sebenar pemanggil melalui `resolveMcpCallerAuthInfo()` (`open-sse/mcp-server/httpAuthContext.ts`) dan menghantarnya ke `transport.handleRequest(req, { authInfo })` MCP SDK, jadi `extra.authInfo.scopes` yang mencapai setiap panggilan alat mencerminkan skop kunci Pembawa itu sendiri. `scopeEnforcement.ts` `resolveCallerScopeContext()` sudah mengutamakan `authInfo` berbanding `_meta` dan `OMNIROUTE_MCP_SCOPES` env fallback — ini hanya mengisi sumber pertama, keutamaan tertinggi, yang sebelum ini tidak diberi makan berbanding HTTP. Apabila tiada kunci API diselesaikan (tiada pengepala, kunci tidak sah), `authInfo` kekal `undefined` dan resolusi jatuh ke rantai `meta`/env sedia ada tidak berubah. stdio tidak mempunyai identiti setiap pemanggil (lihat `mcpCallerIdentity.ts`) dan tidak terjejas oleh pengikatan setiap kekunci — ia melangkau langkah `_meta` (`_meta` dihormati hanya dalam konteks HTTP auth, #15159) dan menyelesaikan daripada kekunci `OMNIROUTE_MCP_SCOPES` env sahaja.

**Penguatkuasaan dipaksa untuk pemanggil HTTP/SSE berskop sempit tanpa mengira `OMNIROUTE_MCP_ENFORCE_SCOPES`.** `open-sse/mcp-server/server.ts::withScopeEnforcement()` menghidupkan penguatkuasaan skop setiap alat tanpa syarat (`shouldForceScopeEnforcement()` dalam `scopeEnforcement.ts`) setiap kali `resolveCallerScopeContext()` menyelesaikan `source === "authInfo"` (iaitu pengepala Keizinan HTTP per kekunci sebenar, HTTP/SSE-only) AND kunci itu tidak memegang skop `manage`/`admin` penuh. Ini menutup jurang di mana kunci yang memegang ONLY skop pintasan `mcp:connect` sempit — yang didokumenkan di atas sebagai tidak membenarkan apa-apa kecuali — ukir `/api/mcp/` LOCAL_ONLY menggunakan setiap alat MCP sebaik sahaja pengendali mendayakan akses remote/non-loopback MCP, semata-mata kerana `OMNIROUTE_MCP_ENFORCE_SCOPES` menghantar `false` secara lalai. Kekunci `manage`/`admin` di atas HTTP, pemanggil stdio dan HTTP mengalir tanpa `authInfo` per kekunci mengekalkan gelagat bendera global. Localhost tidak mengecualikan pemanggil HTTP dengan skop kunci sempit daripada semakan mandatori.

---

## Pembolehubah Persekitaran

| Pembolehubah                            | Lalai                                        | Tujuan                                                                                                                                                                                                                                                        |
| :-------------------------------------- | :------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `OMNIROUTE_BASE_URL`                    | `http://localhost:20128`                     | Base URL yang digunakan pelayan MCP apabila memanggil OmniRoute internal APIs                                                                                                                                                                                 |
| `OMNIROUTE_API_KEY`                     | (kosong)                                     | kunci API dimajukan sebagai `Authorization: Bearer` kepada panggilan API dalaman                                                                                                                                                                              |
| `OMNIROUTE_MCP_ENFORCE_SCOPES`          | `false` (hanya `"true"` yang membolehkannya) | Mendayakan semakan skop alat global; penafian log `scope_denied:<reason>`. Semakan sentiasa dikuatkuasakan untuk pemanggil HTTP/SSE dengan `authInfo` per kekunci kekurangan `manage`/`admin`, malah lebih gelung balik. Aliran lain menggunakan bendera ini. |
| `OMNIROUTE_MCP_SCOPES`                  | (kosong)                                     | Senarai dibenarkan dipisahkan koma bagi skop yang dianggap "tersedia" secara lalai (digunakan apabila pemanggil tidak menyediakan skopnya sendiri)                                                                                                            |
| `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS`   | (nyahset = hidup)                            | Apabila ditetapkan kepada `0/false/off/no`, melumpuhkan pemampatan perihalan MCP pada masa pendaftaran                                                                                                                                                        |
| `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION` | (nyahset = hidup)                            | Gantikan alias ganti untuk togol yang sama seperti di atas                                                                                                                                                                                                    |
| `OMNIROUTE_MCP_FETCH_TIMEOUT_MS`        | `10000`                                      | Batalkan belanjawan untuk bacaan pengurusan dalaman (kesihatan, daya tahan, kombo, kuota, penggunaan)                                                                                                                                                         |
| `OMNIROUTE_MCP_UPSTREAM_TIMEOUT_MS`     | `60000`                                      | Batalkan belanjawan untuk lompatan yang menunggu pembekal (`route_request`, `web_search`, `web_fetch`)                                                                                                                                                        |
| `MCP_TOOL_DENY`                         | (nyahset = no filter)                        | Nama alat yang dipisahkan koma untuk digugurkan daripada `tools/list` (pengurangan kardinaliti alat — lihat di bawah)                                                                                                                                         |
| `MCP_TOOL_ALLOW`                        | (nyahset = no filter)                        | Nama alat yang dipisahkan koma untuk disimpan secara eksklusif (mod senarai benarkan — lihat di bawah)                                                                                                                                                        |
| `DATA_DIR`                              | `~/.omniroute`                               | Fail degupan jantung ditulis kepada `${DATA_DIR}/runtime/mcp-heartbeat.json`                                                                                                                                                                                  |

---

## Pemampatan Perihalan

Daftar alat, gesaan, dan sumber MCP boleh memampatkan perihalan semasa pendaftaran/penyenaraian untuk mengurangkan jejak metadata yang didedahkan kepada klien (dan seterusnya kos konteks gesaan). Pelaksanaannya terletak dalam `open-sse/mcp-server/descriptionCompressor.ts` dan disepadukan ke dalam pelayan MCP melalui `compressMcpRegistryMetadata` di dalam `createMcpServer()`.

- Pemampatan dijalankan ke atas teks perihalan menggunakan set peraturan Caveman (`getRulesForContext("all", "full")`) dengan pengekstrakan blok terpelihara (rentang kod, blok berpagar dan sebagainya) supaya kandungan berstruktur tidak diubah.
- Togol bagi setiap penggunaan melalui nilai `compression.mcpDescriptionCompressionEnabled` dalam jadual tetapan `key_value` (lalai: diaktifkan) — dipaparkan dalam UI sebagai **Analitik → Pemampatan perihalan MCP**.
- Togol untuk seluruh proses melalui sama ada `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS=false` atau `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION=false`.
- Statistik masa nyata dipaparkan melalui `omniroute_compression_status` di bawah `analytics.mcpDescriptionCompression` dan ditandai dengan `source: "mcp_metadata_estimate"` untuk membezakannya daripada rekod penggunaan penyedia sebenar.

---

## Pengurangan Kardinaliti Alat (F4.3)

Pemampatan perihalan mengecilkan metadata setiap alat; **pengurangan kardinaliti alat** melangkah lebih jauh dengan mengurangkan _bilangan_ alat yang diumumkan. Mengiklankan lebih sedikit alat dalam manifes `tools/list` mengurangkan kos token bagi setiap permintaan yang perlu ditanggung oleh model klien untuk katalog alat (pemampatan "lapisan 5"). Pelaksanaannya ialah penapis tulen tanpa keadaan dalam `open-sse/mcp-server/toolCardinality.ts` (`reduceToolManifest`), yang disepadukan ke dalam gelung pendaftaran dalam `createMcpServer()` (`open-sse/mcp-server/server.ts`).

**Perlu didayakan secara pilihan, dilumpuhkan secara lalai.** Penapis hanya berjalan apabila sekurang-kurangnya satu daripada dua pemboleh ubah persekitaran ditetapkan; apabila kedua-duanya tidak ditetapkan, kesemua 129 alat diumumkan tanpa perubahan.

| Pemboleh ubah    | Mod                                                                                                  |
| :--------------- | :--------------------------------------------------------------------------------------------------- |
| `MCP_TOOL_DENY`  | Senarai hitam — nama alat yang dipisahkan koma dan sentiasa digugurkan daripada `tools/list`         |
| `MCP_TOOL_ALLOW` | Senarai dibenarkan — nama alat yang dipisahkan koma; hanya alat ini dikekalkan, yang lain digugurkan |

`deny` diberi keutamaan berbanding `allow`. Nama dipisahkan dengan koma, ruang kosong di awal dan akhir dibuang, dan entri kosong diabaikan. Contoh:

```bash
# Gugurkan dua alat daripada katalog
MCP_TOOL_DENY="omniroute_get_health,omniroute_list_combos" omniroute --mcp

# Umumkan hanya alat penghalaan + kuota (mod senarai dibenarkan)
MCP_TOOL_ALLOW="omniroute_route_request,omniroute_check_quota" omniroute --mcp
```

**Cara alat yang ditapis dialih keluar:** pendaftaran sentiasa berjaya; alat yang ditolak oleh profil kemudiannya dikenakan `.disable()` pada pemegang MCP SDK, jadi alat itu tidak pernah muncul dalam `tools/list` tetapi pendawaiannya kekal utuh (pengaktifan/penyahaktifan yang bersih, tanpa pendaftaran semula). Penghurai profil ialah `readMcpToolProfileFromEnv(process.env)`, yang mengembalikan `null` (tiada penapisan) apabila kedua-dua pemboleh ubah kosong.

Bentuk `ToolProfile` yang lebih kaya di sebalik `reduceToolManifest` turut menyokong penapisan persilangan skop (`allowScopes`, dengan pemadanan kad bebas gaya `read:*`) dan had `maxTools` yang deterministik, tetapi kedua-dua tetapan tersebut memerlukan manifes penuh pada waktu pendaftaran dan **tidak** didedahkan melalui pemboleh ubah persekitaran pada masa ini (cangkuk peringkat `tools/list` ialah susulan yang sedang dijejaki). `estimateManifestTokens()` tersedia untuk membandingkan kos token manifes sebelum dan selepas pengurangan.

---

## Denyutan Jantung Masa Jalan

Pengangkutan stdio menyimpan status keaktifan ke `${DATA_DIR}/runtime/mcp-heartbeat.json` setiap 5 saat. Papan pemuka (`/api/mcp/status`) membaca fail ini bersama-sama status keaktifan PID untuk menentukan `online`. Sebaliknya, pengangkutan HTTP melaporkan keadaan daripada `getMcpHttpStatus()` dalam proses (tanpa penulisan fail).

Petikan keadaan denyutan jantung mengandungi:

```json
{
  "pid": 12345,
  "startedAt": "2026-05-13T12:34:56.000Z",
  "lastHeartbeatAt": "2026-05-13T12:35:01.000Z",
  "version": "1.8.1",
  "transport": "stdio",
  "scopesEnforced": false,
  "allowedScopes": [],
  "toolCount": 110
}
```

---

## Pengelogan Audit

Setiap panggilan alat direkodkan ke jadual SQLite `mcp_tool_audit` oleh `open-sse/mcp-server/audit.ts`:

- Nama alat, argumen (dicincang/dipendekkan mengikut `auditLevel` bagi setiap alat), hasil
- Tempoh dalam ms, penanda kejayaan/kegagalan, mesej ralat (jika berkenaan)
- Cincangan kunci API, cap masa
- Penolakan skop direkodkan sebagai `scope_denied:<reason>` bersama senarai skop yang tiada

Gunakan papan pemuka atau titik akhir REST `/api/mcp/audit` dan `/api/mcp/audit/stats` untuk memeriksa panggilan terkini.

---

## Fail

| Fail                                                                     | Tujuan                                                                 |
| :----------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| `open-sse/mcp-server/server.ts`                                          | Kilang pelayan MCP, titik masuk stdio, pendaftaran alat berskop        |
| `open-sse/mcp-server/httpTransport.ts`                                   | Pengangkutan SSE + HTTP Boleh Distrim (pengurusan sesi)                |
| `open-sse/mcp-server/scopeEnforcement.ts`                                | Penilaian skop alat dan penyelesaian pemanggil                         |
| `open-sse/mcp-server/audit.ts`                                           | Pengelogan audit panggilan alat (`mcp_tool_audit`)                     |
| `open-sse/mcp-server/runtimeHeartbeat.ts`                                | Penulis denyutan stdio (`mcp-heartbeat.json`)                          |
| `open-sse/mcp-server/descriptionCompressor.ts`                           | Pemampatan perihalan untuk daftar alat / gesaan / sumber               |
| `open-sse/mcp-server/schemas/tools.ts`                                   | Skema Zod + daftar alat (`MCP_TOOLS`, 45 entri)                        |
| `open-sse/mcp-server/tools/advancedTools.ts`                             | Pengendali alat Fasa 2 + cache + 1proxy                                |
| `open-sse/mcp-server/tools/compressionTools.ts`                          | Pengendali alat pemampatan                                             |
| `open-sse/mcp-server/tools/memoryTools.ts`                               | Takrif alat memori (3 alat)                                            |
| `open-sse/mcp-server/tools/skillTools.ts`                                | Takrif alat kemahiran (4 alat)                                         |
| `open-sse/mcp-server/tools/notionTools.ts`                               | Takrif alat sumber konteks Notion (6 alat)                             |
| `open-sse/mcp-server/tools/gamificationTools.ts`                         | Takrif alat gamifikasi (8 alat)                                        |
| `open-sse/mcp-server/tools/pluginTools.ts`                               | Alat pendaftaran dan pengurusan pemalam (8 alat)                       |
| `src/app/api/mcp/status/route.ts`                                        | Titik akhir `/api/mcp/status`                                          |
| `src/app/api/mcp/tools/route.ts`                                         | Titik akhir `/api/mcp/tools`                                           |
| `src/app/api/mcp/sse/route.ts`                                           | Laluan pengangkutan SSE `/api/mcp/sse`                                 |
| `src/app/api/mcp/stream/route.ts`                                        | Laluan pengangkutan HTTP Boleh Distrim `/api/mcp/stream`               |
| `src/app/api/mcp/audit/route.ts`                                         | Pertanyaan log audit `/api/mcp/audit`                                  |
| `src/app/api/mcp/audit/stats/route.ts`                                   | Metrik audit teragregat `/api/mcp/audit/stats`                         |
| `src/lib/notion/api.ts`                                                  | Klien REST API Notion (percubaan semula, tamat masa, pengelasan ralat) |
| `src/lib/db/notion.ts`                                                   | Pengekalan token Notion (jadual `key_value`)                           |
| `src/app/api/settings/notion/route.ts`                                   | API tetapan Notion (GET/POST/DELETE)                                   |
| `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` | UI pengurusan token Notion                                             |
| `tests/unit/notion-api.test.ts`                                          | Ujian klien API Notion (7)                                             |
| `tests/unit/notion-tools.test.ts`                                        | Ujian penguatkuasaan skop alat Notion (10)                             |
| `tests/unit/db/notion.test.mjs`                                          | Ujian modul DB Notion (3)                                              |
