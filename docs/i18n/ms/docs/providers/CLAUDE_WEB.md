# Providers — Claude Web (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` menghantar permintaan sembang format OpenAI melalui sesi pelayar `claude.ai` yang disahkan. Pelaksana menormalkan kuki yang dibekalkan, menyelesaikan satu organisasi yang disahkan, menyediakan keadaan perbualan, memilih pengangkutan langsung atau penyemak imbas dan menterjemahkan respons SSE huluan dengan ketat. Orkestrasi adalah dalam `open-sse/executors/claude-web.ts:320`.

> **Baru kepada pembekal Kuki Web?**
>
> Baca**`docs/getting-started/WEB-COOKIE-GUIDE.md`** untuk proses persediaan umum, panduan pengesahan, pengehadan dan penyelesaian masalah sebelum mengikuti panduan khusus pembekal ini.

### Katalog model

Pendaftaran pembekal mendedahkan dengan tepat empat model statik IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Nama paparan            |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Mana-mana model ID lain ditolak dengan 400 sebelum apa-apa dihantar ke `claude.ai`.

> **Model bersara:** `claude-sonnet-4-6` tidak lagi ditawarkan oleh pemilih claude.ai percuma (ia telah disenaraikan sebagai bersara dalam tangkapan 2026-12-07 dan dialih keluar menjelang 2026-12-15), jadi ia tiada dalam pendaftaran. Permintaan yang disematkan pada `cw/claude-sonnet-4-6` kini mengembalikan 400; gunakan model tersenarai sebaliknya (`claude-haiku-5-5` ialah lalai).

Penemuan model dinamik tidak dilaksanakan untuk pembekal ini. Senarai di atas ialah katalog masa jalan.

> [!WARNING]
> **Claude Web ialah cara untuk pengguna claude.ai percuma mencapai Claude, bukan cara untuk pengguna berbayar.** Akaun berbayar yang menggunakannya berkemungkinan besar akan diharamkan secara kekal kerana melanggar Syarat Perkhidmatan. Atas sebab itu senarai model penyedia ini hanya memegang model yang boleh digunakan oleh akaun percuma, ditambah dengan Opus 3, yang tidak ditawarkan oleh Kod Claude.** Pengguna berbayar amat dinasihatkan untuk menggunakan Kod Claude atau Anthropic API sebaliknya** , melainkan mereka memerlukan Opus 3.

### Tauliah dan resolusi organisasi

Bekalkan sama ada pengepala Kuki `claude.ai` penuh atau nilai sesi kosong. Nilai kosong dinormalkan kepada `sessionKey`; kuki lain diawet jika dibekalkan. Pelaksana menerima kuki melalui `cookie` atau `apiKey` dan membaca nilai `deviceId` dan `orgId` pilihan daripada data sambungan (`open-sse/executors/claude-web.ts:72`).

Jika `orgId` tiada, pelaksana memanggil `GET https://claude.ai/api/organizations` dan menggunakan organisasi pertama yang dikembalikan oleh sesi Web Claude yang disahkan (`open-sse/executors/claude-web.ts:141`). Ia gagal ditutup apabila tiada organisasi yang sah dikembalikan, melaporkan kebenaran sesi yang ditolak sebagai 401 dan membezakan cabaran Cloudflare daripada kegagalan pengesahan.

### Operasi perbualan

Objek `claude_web` peringkat atas pilihan adalah ketat. Medan tidak diketahui ditolak. Medan yang diterima ditakrifkan dalam `open-sse/executors/claude-web/session.ts:50`:

| Padang                | Maknanya                                                        |
| --------------------- | --------------------------------------------------------------- |
| `operation`           | `completion` secara lalai; gunakan `retry` untuk mencuba semula |
| `conversation_id`     | UUID eksplisit untuk perbualan sedia ada                        |
| `parent_message_uuid` | UUID eksplisit untuk mesej pembantu ibu bapa                    |
| `timezone`            | Nama zon waktu IANA yang sah                                    |
| `locale`              | Tempatan yang sah secara struktur                               |
| `tool_states`         | Tatasusunan keadaan alat akaun pilihan, terhad kepada 128 entri |

Permintaan yang disediakan menggunakan salah satu daripada dua titik akhir huluan (`open-sse/executors/claude-web.ts:203`):

- Giliran baharu atau susulan menyiarkan ke `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Cuba semula siaran ke `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Giliran baru termasuk `create_conversation_params`. Susulan yang dicache atau dipautkan secara eksplisit termasuk `parent_message_uuid` dan mengetepikan `create_conversation_params`. Cuba semula memerlukan kedua-dua perbualan dan keadaan mesej ibu bapa dan tidak menghantar gesaan (`open-sse/executors/claude-web/session.ts:254`). Perbualan baharu membuka UI yang disahkan di `/new`; susulan yang dicache atau dipautkan secara eksplisit membuka halaman perbualan yang tepat (`open-sse/executors/claude-web/session.ts:324`).

Keadaan perbualan ialah cache dalam memori yang dikunci oleh skop akaun SHA-256 dan transkrip pemanggil kanonik. Penyertaan tamat tempoh selepas 30 minit dan cache dihadkan kepada 5,000 penyertaan (`open-sse/executors/claude-web/session.ts:12`). Negeri dilakukan hanya selepas penghurai aliran yang ketat memerhati `message_stop`; proses dimulakan semula buangnya. Apabila cache terlepas, permintaan berbilang mesej disiri menjadi satu gesaan pemulihan dan bukannya menggugurkan mesej terdahulu secara senyap.

Tempatan dan zon waktu menggunakan keutamaan ini: minta nilai `claude_web`, nilai sambungan, nilai masa jalan, kemudian `en-US` untuk tempat atau `UTC` untuk zon waktu (`open-sse/executors/claude-web/session.ts:218`).

### Alat dan minta muatan

Permintaan langsung mengubah hanya alat fungsi OpenAI yang sah dari segi struktur yang dibekalkan oleh pemanggil. Tiada senarai alat lalai statik yang direka (`open-sse/executors/claude-web/payload.ts:102`).

Permintaan penyemak imbas sebaliknya menangkap permintaan UI yang disahkan dan mengekalkan alatan akaun, keadaan alat dan gaya diperibadikannya. Medan UUID perbualan, model, penaakulan, gesaan dan mesej yang disediakan masih mengatasi permintaan yang ditangkap (`open-sse/executors/claude-web/browserTransport.ts:175`). Templat penyemak imbas diliputi oleh cincang akaun, organisasi, kuki, tempat dan zon waktu dan tamat tempoh selepas 30 minit (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Apabila permintaan langsung tidak mempunyai alat pemanggil, ia boleh menggunakan semula templat berskop itu; alat pemanggil eksplisit diutamakan (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Pemilihan pengangkutan

Laluan lalai ialah `sendClaudeWebDirect()`, yang memanggil `tlsFetchClaude()` dengan profil Chrome 146 yang dikonfigurasikan dan kuki yang dibekalkan (`open-sse/services/claudeTlsClient.ts:23`). Ia tidak melancarkan penyelesai atau mengeluarkan kuki gantian.

Tetapkan `WEB_COOKIE_USE_BROWSER` kepada `1`, `true`, atau `on` untuk menjadikan penyesuai penyemak imbas skop akaun sebagai pengangkutan utama. Tetapkan `OMNIROUTE_BROWSER_POOL` kepada salah satu nilai yang sama untuk membenarkan cabaran Cloudflare 403 yang diiktiraf untuk berundur dari pengangkutan terus ke penyesuai penyemak imbas (`open-sse/executors/claude-web.ts:195`). Kegagalan HTTP lain tidak mencetuskan sandaran itu.

Penyesuai penyemak imbas menyimpan kuki dalam konteks Playwright terkumpul yang sama, menggunakan kunci cincang berskop yang diterangkan di atas dan menghantar pelengkapan daripada konteks tersebut (`open-sse/executors/claude-web/browserTransport.ts:444`). Ia tidak pernah mengeksport kuki yang diselesaikan pelayar ke dalam klien TLS langsung. Percubaan semula penyemak imbas memerlukan templat UI yang tidak tamat tempoh terikat pada konteks Playwright sebenar yang sama (`open-sse/executors/claude-web/browserTransport.ts:467`). Bacaan respons penyemak imbas berjalan secara berperingkat dalam halaman yang disahkan, hormati pembatalan permintaan dan batalkan badan huluan sebaik sahaja ia melebihi 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Pelaksana mengembalikan unjuran audit yang telah disunting kepada pencatat permintaan dikongsi: organisasi, perbualan dan mesej UUIDs, teks gesaan, definisi alat, kuki dan pengecam peranti dikecualikan (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Pengecualian pengangkutan juga mengembalikan ralat sambungan generik dan bukannya mesej yang dilemparkan.

### perangai SSE

`createClaudeWebResponse()` mengendalikan medan pembingkaian LF atau CRLF dan `data:` berbilang baris. Ia memetakan delta teks kepada `content`, berfikir delta kepada `reasoning_content` dan peristiwa metadata yang diketahui kepada sambungan respons `claude_web`. Setiap peristiwa metadata diunjurkan melalui senarai dibenarkan medannya sendiri (`open-sse/executors/claude-web/stream.ts:37`). Perbualan, mesej ibu bapa, mesej pembantu dan metadata operasi juga dikembalikan dalam pengepala `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Penghurai gagal ditutup pada JSON, peristiwa `error` huluan, jenis acara tidak diketahui, susunan tidak sah, ketidakpadanan blok kandungan atau EOF sebelum `message_stop`. Output penstriman mengeluarkan satu bahagian kemasan dan satu `[DONE]`; output buffer menggunakan penghurai yang sama. Penghurai menganggap `message_stop` sebagai terminal serta-merta, membatalkan data huluan mengekor dan menyebarkan pembatalan hiliran kepada pembaca huluan (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Garis SSE yang tidak ditamatkan dan acara terkumpul dihadkan pada 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fail

| Fail                                                     | Tujuan                               |
| -------------------------------------------------------- | ------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Pendaftaran model pembekal statik    |
| `open-sse/executors/claude-web.ts`                       | Orkestrasi pelaksana                 |
| `open-sse/executors/claude-web/payload.ts`               | Muatan dan transformasi alat         |
| `open-sse/executors/claude-web/session.ts`               | Hidupkan cache keadaan dan transkrip |
| `open-sse/executors/claude-web/transport.ts`             | Penyesuai pengangkutan langsung      |
| `open-sse/executors/claude-web/browserTransport.ts`      | Penyesuai penyemak imbas skop akaun  |
| `open-sse/executors/claude-web/stream.ts`                | Terjemahan SSE yang ketat            |
| `open-sse/services/claudeTlsClient.ts`                   | Pengangkutan TLS asli                |
| `open-sse/services/browserPool.ts`                       | Konteks Playwright dikumpulkan       |

### Menguji

Jalankan suite Web Claude yang menentukan tanpa kelayakan sebenar:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Kes yang bergantung kepada Penulis Drama dalam `tests/unit/claude-web-auto-refresh.test.ts` secara eksplisit dilangkau. Repositori ini tidak mentakrifkan skrip ujian langsung Web Claude yang disahkan, jadi kes yang dilangkau itu bukan bukti masa jalan.

### Persediaan

1. Mulakan OmniRoute dengan `npm run dev` atau pemasangan terbina.
2. Buka Dashboard → Pembekal → Tambah Pembekal.
3. Pilih kategori Kuki Web dan Claude Web.
4. Tampalkan pengepala Kuki penuh yang disalin daripada permintaan `claude.ai` yang disahkan.
