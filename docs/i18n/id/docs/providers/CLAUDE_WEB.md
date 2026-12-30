# Providers — Claude Web (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` mengirimkan permintaan obrolan format OpenAI melalui sesi browser `claude.ai` yang diautentikasi. Pelaksana menormalkan cookie yang disediakan, menyelesaikan satu organisasi yang diautentikasi, menyiapkan status percakapan, memilih transportasi langsung atau browser, dan secara ketat menerjemahkan respons SSE hulu. Orkestrasinya ada di `open-sse/executors/claude-web.ts:320`.

> **Baru mengenal penyedia Cookie Web?**
>
> Membaca**`docs/getting-started/WEB-COOKIE-GUIDE.md`** untuk proses pengaturan umum, panduan autentikasi, batasan, dan pemecahan masalah sebelum mengikuti panduan khusus penyedia ini.

### Katalog model

Registri penyedia memperlihatkan empat model statis berikut IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Nama tampilan           |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Soneta 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Soneta 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Model lain ID ditolak dengan 400 sebelum dikirim ke `claude.ai`.

> **Pensiunan model:** `claude-sonnet-4-6` tidak lagi ditawarkan oleh pemilih claude.ai gratis (terdaftar sebagai pensiun pada pengambilan 07-12-2026 dan dihapus pada 15-12-2026), sehingga tidak ada dalam registri. Permintaan yang disematkan ke `cw/claude-sonnet-4-6` sekarang menghasilkan 400; gunakan model yang terdaftar sebagai gantinya (`claude-haiku-5-5` adalah default).

Penemuan model dinamis tidak diterapkan untuk penyedia ini. Daftar di atas adalah katalog runtime.

> [!WARNING]
> **Claude Web adalah cara bagi pengguna claude.ai gratis untuk menjangkau Claude, bukan cara untuk pengguna berbayar.** Akun berbayar yang menggunakannya kemungkinan besar akan terkena banned permanen karena melanggar Terms of Service. Oleh karena itu, daftar model penyedia ini hanya berisi model yang dapat digunakan oleh akun gratis, ditambah Opus 3, yang tidak ditawarkan oleh Kode Claude.** Pengguna berbayar sangat disarankan untuk menggunakan Kode Claude atau Anthropic API sebagai gantinya** , kecuali mereka membutuhkan Opus 3.

### Kredensial dan resolusi organisasi

Berikan header `claude.ai` Cookie lengkap atau nilai sesi kosong. Nilai kosong dinormalisasi menjadi `sessionKey`; cookie lainnya disimpan jika disediakan. Pelaksana menerima cookie melalui `cookie` atau `apiKey` dan membaca nilai opsional `deviceId` dan `orgId` dari data koneksi (`open-sse/executors/claude-web.ts:72`).

Jika `orgId` tidak ada, pelaksana memanggil `GET https://claude.ai/api/organizations` dan menggunakan organisasi pertama yang dikembalikan oleh sesi Web Claude yang diautentikasi (`open-sse/executors/claude-web.ts:141`). Gagal ditutup ketika tidak ada organisasi valid yang dikembalikan, melaporkan penolakan otorisasi sesi sebagai 401, dan membedakan tantangan Cloudflare dari kegagalan otentikasi.

### Operasi percakapan

Objek `claude_web` tingkat atas opsional bersifat ketat. Bidang yang tidak diketahui ditolak. Bidang yang diterima ditentukan di `open-sse/executors/claude-web/session.ts:50`:

| Bidang                | Arti                                                            |
| --------------------- | --------------------------------------------------------------- |
| `operation`           | `completion` secara default; gunakan `retry` untuk mencoba lagi |
| `conversation_id`     | UUID eksplisit untuk percakapan yang ada                        |
| `parent_message_uuid` | UUID eksplisit untuk pesan asisten orang tua                    |
| `timezone`            | Nama zona waktu IANA yang valid                                 |
| `locale`              | Lokal yang valid secara struktural                              |
| `tool_states`         | Rangkaian status alat akun opsional, dibatasi hingga 128 entri  |

Permintaan yang disiapkan menggunakan salah satu dari dua titik akhir upstream (`open-sse/executors/claude-web.ts:203`):

- Giliran posting baru atau tindak lanjut ke `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Coba lagi posting ke `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Giliran baru mencakup `create_conversation_params`. Tindak lanjut yang di-cache atau ditautkan secara eksplisit mencakup `parent_message_uuid` dan menghilangkan `create_conversation_params`. Coba lagi memerlukan status percakapan dan pesan orang tua dan tidak mengirimkan perintah (`open-sse/executors/claude-web/session.ts:254`). Percakapan baru membuka UI yang diautentikasi di `/new`; tindak lanjut yang di-cache atau ditautkan secara eksplisit membuka halaman percakapan yang tepat (`open-sse/executors/claude-web/session.ts:324`).

Status percakapan adalah cache dalam memori yang dikunci oleh cakupan akun SHA-256 dan transkrip pemanggil kanonik. Entri kedaluwarsa setelah 30 menit dan cache dibatasi hingga 5.000 entri (`open-sse/executors/claude-web/session.ts:12`). Status dilakukan hanya setelah pengurai aliran yang ketat mengamati `message_stop`; proses dimulai ulang, buang saja. Jika cache hilang, permintaan multi-pesan diurutkan menjadi satu perintah pemulihan alih-alih menghapus pesan sebelumnya secara diam-diam.

Lokal dan zona waktu menggunakan prioritas ini: minta nilai `claude_web`, nilai koneksi, nilai runtime, lalu `en-US` untuk lokal atau `UTC` untuk zona waktu (`open-sse/executors/claude-web/session.ts:218`).

### Alat dan muatan permintaan

Permintaan langsung hanya mengubah alat fungsi OpenAI yang valid secara struktural yang disediakan oleh pemanggil. Tidak ada daftar alat default statis buatan (`open-sse/executors/claude-web/payload.ts:102`).

Permintaan browser malah menangkap permintaan UI yang diautentikasi dan mempertahankan alat akunnya, status alat, dan gaya yang dipersonalisasi. Bidang percakapan, model, alasan, prompt, dan pesan UUID yang disiapkan masih menggantikan permintaan yang ditangkap (`open-sse/executors/claude-web/browserTransport.ts:175`). Templat browser dicakup oleh hash akun, organisasi, cookie, lokal, dan zona waktu dan kedaluwarsa setelah 30 menit (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Jika permintaan langsung tidak memiliki alat pemanggil, permintaan langsung dapat menggunakan kembali templat cakupan tersebut; alat pemanggil eksplisit diutamakan (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Pemilihan transportasi

Jalur defaultnya adalah `sendClaudeWebDirect()`, yang memanggil `tlsFetchClaude()` dengan profil Chrome 146 yang dikonfigurasi dan cookie yang disediakan (`open-sse/services/claudeTlsClient.ts:23`). Itu tidak meluncurkan pemecah atau membuat cookie pengganti.

Setel `WEB_COOKIE_USE_BROWSER` ke `1`, `true`, atau `on` untuk menjadikan adaptor browser cakupan akun sebagai transportasi utama. Setel `OMNIROUTE_BROWSER_POOL` ke salah satu nilai yang sama untuk memungkinkan tantangan Cloudflare 403 yang dikenali untuk mundur dari transportasi langsung ke adaptor browser (`open-sse/executors/claude-web.ts:195`). Kegagalan HTTP lainnya tidak memicu fallback tersebut.

Adaptor browser menyimpan cookie di dalam kumpulan konteks Playwright yang sama, menggunakan kunci hash tercakup yang dijelaskan di atas, dan mengirimkan penyelesaian dari konteks tersebut (`open-sse/executors/claude-web/browserTransport.ts:444`). Itu tidak pernah mengekspor cookie yang diselesaikan oleh browser ke klien TLS langsung. Percobaan ulang browser memerlukan templat UI yang belum kedaluwarsa dan diikat ke konteks Playwright aktual yang sama (`open-sse/executors/claude-web/browserTransport.ts:467`). Pembacaan respons browser dijalankan secara bertahap di halaman yang diautentikasi, ikuti pembatalan permintaan, dan batalkan isi upstream segera setelah melebihi 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Pelaksana mengembalikan proyeksi audit yang telah disunting ke pencatat permintaan bersama: organisasi, percakapan dan pesan UUIDs, teks perintah, definisi alat, cookie, dan pengidentifikasi perangkat dikecualikan (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Pengecualian transportasi juga mengembalikan kesalahan koneksi umum daripada pesan yang dilempar.

### perilaku SSE

`createClaudeWebResponse()` menangani framing LF atau CRLF dan bidang `data:` multiline. Ini memetakan delta teks ke `content`, delta pemikiran ke `reasoning_content`, dan peristiwa metadata yang diketahui ke ekstensi respons `claude_web`. Setiap peristiwa metadata diproyeksikan melalui daftar bidangnya sendiri yang diizinkan (`open-sse/executors/claude-web/stream.ts:37`). Percakapan, pesan induk, pesan asisten, dan metadata operasi juga dikembalikan dalam header `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Parser gagal ditutup pada JSON yang salah, peristiwa `error` hulu, jenis peristiwa yang tidak diketahui, pengurutan tidak valid, ketidakcocokan blok konten, atau EOF sebelum `message_stop`. Output streaming mengeluarkan satu potongan akhir dan satu `[DONE]`; keluaran buffer menggunakan parser yang sama. Parser segera memperlakukan `message_stop` sebagai terminal, membatalkan data upstream yang tertinggal, dan menyebarkan pembatalan downstream ke pembaca upstream (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Garis SSE yang tidak diakhiri dan akumulasi peristiwa dibatasi pada 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### File

| Mengajukan                                               | Tujuan                              |
| -------------------------------------------------------- | ----------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registri model penyedia statis      |
| `open-sse/executors/claude-web.ts`                       | Orkestrasi pelaksana                |
| `open-sse/executors/claude-web/payload.ts`               | Transformasi muatan dan alat        |
| `open-sse/executors/claude-web/session.ts`               | Ubah cache status dan transkrip     |
| `open-sse/executors/claude-web/transport.ts`             | Adaptor transportasi langsung       |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptor browser cakupan akun        |
| `open-sse/executors/claude-web/stream.ts`                | Terjemahan SSE yang ketat           |
| `open-sse/services/claudeTlsClient.ts`                   | Transportasi TLS asli               |
| `open-sse/services/browserPool.ts`                       | Konteks Playwright yang dikumpulkan |

### Pengujian

Jalankan suite Web Claude deterministik tanpa kredensial nyata:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Kasus-kasus yang bergantung pada penulis naskah di `tests/unit/claude-web-auto-refresh.test.ts` secara eksplisit dilewati. Repositori ini saat ini tidak mendefinisikan skrip uji langsung Web Claude yang diberi kredensial, sehingga kasus-kasus yang dilewati tersebut bukan merupakan bukti runtime.

### Pengaturan

1. Mulai OmniRoute dengan `npm run dev` atau instalasi bawaan.
2. Buka Dasbor → Penyedia → Tambahkan Penyedia.
3. Pilih kategori Cookie Web dan Claude Web.
4. Tempelkan header Cookie lengkap yang disalin dari permintaan `claude.ai` yang diautentikasi.
