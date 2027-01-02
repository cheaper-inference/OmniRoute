# OmniRoute Auto-Combo Engine (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Untuk Pengguna** : Mencari permulaan yang cepat? Lihat [Panduan Pengguna Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) untuk penjelasan dan contoh sederhana.

<!-- -->

> Rantai model yang dikelola sendiri dengan penilaian adaptif + zero-config auto-routing

## Perutean Otomatis Zero-Config ( awalan `auto/` )

Tidak diperlukan pembuatan kombo. Gunakan `auto` atau varian `auto/` langsung di klien Anda.

### Contoh Singkat

| Model ID            | Perilaku                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Model penyedia yang memenuhi syarat, strategi LKGP, dan bobot seimbang                                                                                        |
| `auto/coding`       | Bobot yang mengutamakan kualitas untuk tugas coding                                                                                                           |
| `auto/fast`         | Mendukung latensi yang lebih rendah dan penyedia yang sehat                                                                                                   |
| `auto/cheap`        | Bobot yang menghemat biaya: memberi skor pada model penyedia barang yang terakhir diketahui; harga paling membebani, tetapi ini bukan jenis yang paling murah |
| `auto/subscription` | Hanya kuota yang termasuk dalam paket, diverifikasi langsung; kumpulan kosong mengembalikan HTTP 503, tidak pernah merupakan fallback yang ditagih            |
| `auto/thrifty`      | berlangganan → tanpa kunci → gratis → murah → premium, satu anak tangga dalam satu waktu; bisa menagih                                                        |
| `auto/offline`      | Mendukung ketersediaan kuota dan kesehatan penyedia ( paket `offline-friendly` ); bukan inferensi offline, permintaan — masih masuk ke penyedia jarak jauh    |
| `auto/smart`        | Anak timbang yang mengutamakan kualitas dengan tingkat eksplorasi 10%.                                                                                        |
| `auto/lkgp`         | LKGP eksplisit, dengan bobot yang sama dengan `auto` default                                                                                                  |
| `auto/chaos`        | Panel paralel dengan satu model per penyedia, maksimal lima model secara default, menghasilkan satu jawaban                                                   |

Varian bobot mempertahankan kekakuan LKGP, sehingga `fast` dan `cheap` mengekspresikan preferensi daripada menjamin latensi atau harga terendah pada setiap permintaan. Dalam penyedia barang terakhir yang diketahui, hanya rute yang mempertimbangkan harga yang paling memberi nilai pada model; yang lain menggunakan yang pertama di kolam. `auto/chaos` membuat beberapa panggilan upstream. `auto/thrifty` dapat menggunakan kapasitas berbayar; kembalinya kuota paket bergantung pada kelayakan yang diperbarui dan waktu tunggu koneksi, bukan hanya waktu penyetelan ulang. Lihat [Perutean langganan pertama](./SUBSCRIPTION_LADDER.md).

Claude Code memiliki urutannya sendiri `auto`: Claude Sonnet melakukan hingga dua kali percobaan, yang kedua di akun lain jika ada, dan kemudian permintaan dilanjutkan dalam urutan biasa, dimulai dengan penyedia lain jika ada yang sesuai dengan permintaan. Model Sonnet yang terlalu kecil untuk permintaan, atau tidak diketahui membaca gambarnya, tidak akan didahulukan. Percakapan mempertahankan model Sonnet yang sama saat ia menjawab. Memilih a** Varian Otomatis Default** selain "Penyedia Baik yang Terakhir Diketahui" (Pengaturan Perutean → ) menonaktifkan ini, tetapi default tersebut berlaku untuk `auto` biasa dari setiap klien. Klien lain dan rute `auto/…` menjaga pesanan mereka. Saat Vision Bridge memindahkan permintaan gambar ke model vision, hal itu tetap diutamakan.

### Kategori × Tier Komposisi (`auto/<category>:<tier>`)

Sufiks gaya OpenRouter terpisah** rute seperti apa** (kategori) dari** bagaimana mengoptimalkannya** (tingkat), sehingga Anda dapat menyusunnya dengan bebas (#4235 Fase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategori** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` menjaga model berkemampuan penglihatan; `reasoning` menyimpan model reasoning/thinking. `coding` dan `chat` tidak menambahkan filter kemampuan. Kategori non-obrolan memilih bobot yang mengutamakan kualitas sebelum penggantian tingkat apa pun.
- **Tingkatan** (pilih bobot penilaian / filter kumpulan): `fast` (pengiriman cepat) · `cheap` (alias `floor`, penghemat biaya) · `reliable` (stabilitas latensi + kesehatan pemutus sirkuit) · `free` / `pro` (filter kumpulan berdasarkan tingkat model melalui `classifyTier` — tingkat gratis vs. premium). `subscription` dan `thrifty` menerapkan [tangga berlangganan](./SUBSCRIPTION_LADDER.md) berbasis koneksi.

| Contoh                 | Memutuskan untuk                                                             |
| ---------------------- | ---------------------------------------------------------------------------- |
| `auto/coding:fast`     | kumpulan yang memenuhi syarat, bobot latensi rendah                          |
| `auto/coding:cheap`    | kumpulan yang memenuhi syarat, bobot hemat biaya (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | hanya model reasoning/thinking, tingkat premium                              |
| `auto/vision`          | model berkemampuan penglihatan dengan bobot kualitas pertama                 |
| `auto/multimodal:free` | model berkemampuan multimoda, hanya tingkat gratis                           |

Setiap `auto/<category>[:<tier>]` yang valid diselesaikan berdasarkan permintaan; subset yang dikurasi diiklankan di `/v1/models` dan dasbor (`AUTO_SUFFIX_VARIANTS` di `open-sse/services/autoCombo/builtinCatalog.ts`). penyaringan Category/tier adalah** gagal-ditutup secara default** : jika tidak ada model yang memenuhi syarat yang cocok, rute [ditolak dengan HTTP 503](#when-an-auto-route-is-refused-http-503). Filternya adalah `narrowPoolByCategoryTier` di `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` mengembalikan fallback category/tier lama ke kumpulan penuh ketika filter tidak cocok dengan apa pun; ini dapat menghilangkan tingkat atau batasan kemampuan yang diminta. Filter kelompok model tidak pernah menggunakan fallback tersebut, perutean khusus langganan masih memerlukan kapasitas terverifikasi yang disertakan dalam paket, dan rute yang ditutup oleh pengaturan operator atau dengan pengecualian akun kunci API tetap ditutup.

### Keluarga Model dan Tingkatan

`auto/<family>` hanya menyimpan model satu keluarga, dari penyedia mana pun yang terhubung. Pengecualiannya adalah `auto/zai`, yang mempertahankan model penyedia z.ai. Keluarganya adalah `MODEL_FAMILIES` di `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` dan dasbor mencantumkan setiap keluarga yang dapat dilayani oleh akun yang terhubung.

Beberapa keluarga merupakan salah satu garis keluarga yang lebih luas:

| Keluarga yang lebih luas | Menyimpan           | Satu baris saja                                                  |
| ------------------------ | ------------------- | ---------------------------------------------------------------- |
| `auto/gpt`               | setiap model GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`            | setiap model Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Keluarga Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` dan `auto/claude-fable`) tidak berbagi model.

Sebuah keluarga mengambil tingkatan yang sama dengan sebuah kategori. Rute kemudian menyimpan model yang cocok dengan kedua bagian:

| Contoh                      | Memutuskan untuk                                         |
| --------------------------- | -------------------------------------------------------- |
| `auto/gpt-sol:subscription` | model GPT Sol, hanya pada akun yang paketnya mencakupnya |
| `auto/claude-opus:cheap`    | model Claude Opus, bobot hemat biaya                     |
| `auto/gpt:free`             | model GPT, hanya tingkat gratis                          |

`auto/<family>:<tier>` valid apa pun diselesaikan berdasarkan permintaan, tetapi hanya keluarga kosong yang dicantumkan. Tanpa tingkatan, sebuah keluarga menggunakan bobot default. Jika tidak ada model terhubung yang cocok, rute [ditolak dengan HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Kecerdasan model langsung:** kebugaran perutean otomatis diinformasikan melalui siaran langsung** Arena ELO** peringkat +** model.dev** data tingkat ketika tanda `ARENA_ELO_SYNC_ENABLED` aktif (jika tidak, kembali ke peta kebugaran statis).

**Cara menggunakan:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Apa yang terjadi:**

1. OmniRoute mendeteksi awalan `auto/` di `src/sse/handlers/chat.ts`
2. Pertanyaan semua** koneksi penyedia aktif** dari basis data
3. Menerapkan filter kredensial, visibilitas model, dan kelayakan
4. Membuat kandidat provider/model yang logis dari model yang tersedia, menjaga daftar akun yang memenuhi syarat untuk dikirim
5. Membangun a** kombo maya** dalam memori (tidak disimpan di DB)
6. Rute menggunakan strategi profil bobot + LKGP varian yang dipilih

Model khusus panggilan alat yang diketahui (ScaleDown Toolcall dan Toolcall Fast di OpenRouter, ScaleDown Toolcall di Kode Kilo) dikecualikan dari kandidat yang ditemukan secara otomatis, termasuk penggantian katalog: model tersebut tidak dapat menghasilkan jawaban teks akhir. Permintaan model langsung dan target kombo yang dikonfigurasi secara eksplisit tetap tersedia.

**Properti utama:**

- ✅** Selalu aktif:** Tidak perlu beralih, tidak perlu membuat kombo, tidak perlu konfigurasi
- ✅** Dinamis:** Mencerminkan penyedia yang terhubung saat ini secara otomatis
- ✅** Kelengketan sesi:** LKGP memastikan penyedia terakhir yang berhasil diprioritaskan
- ✅** Sadar multi-akun:** Kandidat provider/model yang logis mempertahankan daftar akun yang memenuhi syarat
- ✅** Tidak diperlukan kombo yang disimpan:** Konfigurasi virtual tetap berada di memori; metrik perutean normal dan status waktu proses masih dapat bertahan

### Ketika rute `auto` ditolak (HTTP 503)

Beberapa rute `auto` adalah** tertutup** : ketika tidak ada yang bisa melayani mereka, OmniRoute menjawab HTTP 503 alih-alih mengisi rute dari katalog aktif lainnya. Permintaan tersebut tidak sampai ke penyedia, dan model fallback global juga tidak menjawabnya. Rute kosong ditutup ketika:

- itu memfilter berdasarkan keluarga model (`auto/glm`), berdasarkan kemampuan (`auto/vision`) atau berdasarkan tingkat `free`/`pro` (`auto/coding:free`), atau `auto/subscription`;
- pengaturan operator memutuskan siapa yang dapat melayani: `freeAccessPolicy: "strict"` selalu melakukan itu, dan `hidePaidModels`, daftar visibilitas model dan `excludeTosAvoid` melakukannya ketika mereka melewati model akun yang terhubung, bahkan yang dijeda atau yang `auto` tinggalkan;
- kunci API mengecualikan akun di saluran itu (lihat bagian selanjutnya).

Rute kosong lainnya masih diperluas ke koneksi aktif.

Ketika hanya pembacaan kuota yang hilang yang membuat rute tertutup tetap kosong, permintaan akan meminta kuota terlebih dahulu, dan memperbarui masa masuk akun yang sudah habis masa berlakunya jika perlu. Ia menunggu hingga 2,5 detik, lalu memeriksa kembali rutenya sebelum ditolak.

Rute yang ditutup hanya dengan pengaturan atau kunci, tanpa filternya sendiri, juga menunggu model terkunci kembali, hingga 90 detik secara default, tetapi hanya untuk kunci [yang ditunggu oleh kombo](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Kunci yang ditinggalkan oleh 429 dari penyedia tanpa batasan per model di OmniRoute (OpenAI atau Mistral, misalnya) bukan salah satunya. Untuk pemblokiran seperti itu, dan untuk akun yang dijeda, penolakannya langsung terjadi dan memakan waktu tersisa.

Pesan tersebut memberikan alasannya tanpa menyebutkan nama akun. Alasannya hanya terlihat pada akun yang dapat digunakan kuncinya:

| Alasan                                                                    | Apa yang membantu                                                                                                        |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Sisa kuota belum diketahui                                                | Coba lagi sebentar lagi; jika terus, masuk lagi ke akun                                                                  |
| Akun yang cocok dijeda                                                    | Coba lagi saat jeda berakhir                                                                                             |
| Akun yang cocok tidak memiliki sisa kuota                                 | Coba lagi setelah reset                                                                                                  |
| Akun yang terhubung milik penyedia bertanda ToS "hindari"                 | Aktifkan "Sertakan penyedia bertanda ToS: hindari secara otomatis" di halaman Kombo, atau minta modelnya secara langsung |
| Pengaturan perutean saat ini, atau kuncinya, tidak meninggalkan siapa pun | Ubah, atau sambungkan akun lain                                                                                          |
| Tidak ada penyedia terhubung yang cocok                                   | Hubungkan satu, atau gunakan rute lain                                                                                   |

Ketika penantian diketahui, jawabannya membawa `Retry-After`. `x-should-retry: false` memberitahu klien untuk tidak mengulangi permintaan tersebut, karena waktu tunggunya tidak diketahui atau lebih dari 60 detik. Permintaan streaming yang menunggu mungkin koneksinya sudah terbuka: permintaan tersebut menerima alasan yang sama seperti peristiwa kesalahan, tanpa header ini.

Model alias rute `auto` mendapat penolakan yang sama, kuota tunggu yang sama, dan akun yang dikecualikan sama. Ini mungkin ditolak sekaligus jika rute itu sendiri akan menunggu model yang terkunci.

Sebuah langkah dari kombo yang disimpan tidak ditolak: ketika rutenya kosong, langkah berikutnya akan menjawab, dan jika tidak ada langkah yang bisa, model fallback global masih dapat menolaknya. Langkah `auto` biasa menunggu kuota terlebih dahulu; langkah `auto/…` tidak. Akun-akun yang kuncinya dikecualikan dari suatu rute juga tidak ikut serta sebagai sebuah langkah, dan sebagai model fallback global.

### Kontrol kandidat per kunci (#7819, Level 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = akhiran setelah `auto/`, atau `auto` literal untuk saluran dasar) adalah a** hanya baca** titik akhir yang mencantumkan kumpulan kandidat saluran `auto/*` saat ini yang dihiasi dengan kemampuan jangkauan langsung, menggunakan kembali bacaan ketahanan yang ada (tidak pernah menjadi pemecah mentah `state`):

- penyedia pemutus arus — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown koneksi — `rateLimitedUntil` / `testStatus` pada baris `provider_connections` yang terselesaikan (status `unavailable` dapat bertahan lebih lama dari jeda sekitar satu menit, sementara rute sudah menggunakan akun)
- model penguncian — `isModelLocked(provider, connectionId, model)`

Setiap kandidat juga membawa bendera `excluded` kunci API ini. Pengecualian disimpan per kunci API ( tabel `auto_candidate_overrides`, migrasi `128`) — OmniRoute adalah penyewa tunggal tanpa tabel `users`, jadi `apiKeyId` adalah identitas per pemanggil terdekat — dan diterapkan pada titik tersedak kumpulan kandidat di `open-sse/services/autoCombo/virtualFactory.ts` melalui `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) yang murni dan telah diuji unit. Filternya adalah** gagal-terbuka** : kegagalan pencarian apiKeyId/channel atau DB yang tidak disetel membuat kumpulan tidak terfilter, sehingga operator tanpa konfigurasi override akan melihat perutean byte-identik dengan sebelum fitur ini. Setelah kunci mengecualikan akun di saluran, kumpulan kosong tetap kosong di sana: permintaan [ditolak](#when-an-auto-route-is-refused-http-503) alih-alih mencapai akun yang dikecualikan.

**Ditunda untuk masalah tindak lanjut:** bobot per kandidat + pengurutan eksplisit ( — Level 3 dimasukkan ke jalur strategi weighted/priority yang ada) dan menyematkan strategi `combo.ts` tertentu per saluran `auto/*` (Level 4). Lihat rencana #7819 untuk pertanyaan terbuka tentang apakah penggantian harus tetap per kunci API atau menjadi global dengan model penyewa tunggal.

**Di belakang layar:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**File implementasi:**

| Mengajukan                                                | Tujuan                                     |
| --------------------------------------------------------- | ------------------------------------------ |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Pengurai awalan (`parseAutoPrefix`)        |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Membuat objek `AutoComboConfig` virtual    |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Uji kait untuk mengejek registri penyedia  |
| `src/sse/handlers/chat.ts`                                | Integrasi: hubungan pendek awalan otomatis |
| `src/shared/constants/providers.ts`                       | entri sistem `SYSTEM_PROVIDERS.auto`       |

## Preferensi akun untuk kombo Otomatis yang disimpan

Editor Intelligent Auto menawarkan opsi opsional** Preferensi akun** bagian. Setiap koneksi dapat Disukai, Normal (default), Cadangan, atau Dikecualikan. Beberapa koneksi dapat berbagi tingkatan. Memilih otomatis dalam tingkat pertama yang memenuhi syarat, mempertahankan perilaku scoring/router di sana; upaya yang gagal akan dimasukkan ke akun konkrit yang tersisa, lebih disukai sebelum normal sebelum cadangan. Koneksi yang dikecualikan tidak pernah digunakan oleh kombo ini.

Pengaturan disimpan sebagai `config.accountPreferences`, dikunci oleh koneksi ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Peta yang dihilangkan atau kosong mempertahankan perutean yang ada. Preferensi tidak mengaktifkan koneksi yang dinonaktifkan, memberikan akses kunci API, memulihkan kandidat yang diblokir kuota, atau mengabaikan pemeriksaan anggaran. Setiap upaya dibatasi pada koneksi konkretnya, sehingga penggantian akun tidak dapat melompati tingkatan di belakang router kombo. Afinitas sesi yang ada dapat mempertahankan akun yang memenuhi syarat; tidak termasuk akun yang terikat pada giliran asli menghentikan giliran itu alih-alih mengubah akun secara diam-diam.

Preferensi yang dikonfigurasi menggunakan jalur Otomatis yang sadar akun: cache konteks yang tidak terikat, saluran cerdas, kekacauan, dan pintasan bayangan tidak dikirimkan. Lindung nilai spekulatif dinonaktifkan untuk permintaan ini sehingga akun cadangan tidak dapat bersaing dengan akun pilihan. Strategi kombo lainnya tidak menafsirkan pengaturan ini. Mengubah kombo dari Otomatis akan mempertahankan preferensi yang disimpan untuk peralihan nanti.

## Nama Kombo yang Cocok dengan Id Model Asli

Kombo yang `name` identik dengan id model kosong (misalnya kombo bernama `gpt-5.5`) adalah an** pola yang disengaja dan didukung** , bukan bug: ini adalah mekanisme fallback penyedia per-model-id yang didokumentasikan dalam [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Karena resolusi kombo diperiksa sebelum resolusi bare-model-id (`getComboForModel()` di `src/sse/services/model.ts`), permintaan untuk id telanjang `gpt-5.5` dirutekan melalui target kombo (misalnya `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) alih-alih langsung ke penyedia tunggal — ini menggunakan kembali prioritas kombo-sebelum-penulisan ulang yang dibuat untuk [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) dan diuji regresi oleh `tests/unit/responses-combo-resolution-3227.test.ts` dan `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Membuat atau mengganti nama kombo menjadi nama yang membayangi id model sebenarnya** tidak pernah ditolak** — melakukan hal itu akan merusak alur kerja yang terdokumentasi ini. Sebagai gantinya (#8530), `POST /api/combos` dan `PUT /api/combos/[id]` melampirkan bidang `warning` non-pemblokiran ke respons ketika nama (baru) bertabrakan dengan id model sebenarnya:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Saat boot, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) juga mencatat peringatan satu baris `[STARTUP]` yang menghitung setiap kombo yang ada yang membayangi id model, sehingga operator yang terkena ini secara tidak sengaja (bukan sengaja, per #6940) memiliki sinyal. Pembantu pendeteksi tinggal di `src/lib/combos/modelNameCollision.ts`.

## Memanggil Kombo Kustom Dari Klien

Kombo yang bertahan (Pengaturan → Kombo) hanya digunakan ketika klien mengirimkan kombo tersebut** nama persisnya** di bidang `model` — tidak ada pencocokan fuzzy atau sebagian dari nama kombo, dan tidak ada awalan `auto/` yang terlibat. Urutan resolusi (`getComboForModel()` di `src/sse/services/model.ts`):

1. pencocokan nama kombo yang tepat (`model: "my-combo"`),
2. awalan `combo/<name>` (`model: "combo/my-combo"`),
3. model pemetaan glob kombo →(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dua kesalahan umum:

- **`auto` tidak menggunakan kombo Anda.** `auto`/`auto/*` membangun kumpulan kandidat tanpa konfigurasinya sendiri dan hanya berkonsultasi dengan kombo yang ada jika kombo secara harfiah bernama `auto` (tidak disarankan). Untuk merutekan melalui kombo, kirimkan nama persisnya — bukan `auto`.
- **`openrouter/auto` adalah produk OpenRouter berbayar nyata** ("Tersedia Otomatis Terbaik"), bukan alias OmniRoute. Ini adalah entri model statis tunggal dari registri OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) dan ditagih secara terpisah. Gunakan Pengaturan → Perutean → Sembunyikan model berbayar untuk mengecualikannya dari kumpulan `auto`.

Lihat [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) dan [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) untuk mengetahui kebingungan asli dokumen ini.

### Penggantian kelebihan beban yang dikonfirmasi untuk kombo obrolan prioritas

Setel `config.fallbackOnlyOnConfirmedOverload` ke `true` pada kombo prioritas dengan tepat dua langkah `kind: "model"` eksplisit. Pengaturannya dinonaktifkan secara default dan tidak mengubah apa pun pada kombo lainnya. Ini berlaku saat memanggil kombo obrolan tingkat atas secara langsung, bukan untuk memperluas referensi kombo bertingkat, rute titik akhir lainnya, atau default kombo global.

Langkah kedua hanya memenuhi syarat setelah penolakan `provider_overloaded` terstruktur dari JSON yang kompatibel dengan OpenAI atau kesalahan SSE sebelum keluaran. status HTTP saja, kredensial hilang, kesalahan kebijakan dan anggaran, dan kesalahan setelah konten, alasan, atau panggilan alat tidak memenuhi syarat. Probe berbatas pendek menganggap format yang tidak diketahui tidak memenuhi syarat. Kombo ini tidak memiliki cadangan global atau pengiriman spekulatif. Kedua bagian masih menjalankan otorisasi normal, pemilihan koneksi, dan pemeriksaan kebijakan permintaan, sehingga akun dengan tarif terbatas akan diserahkan ke akun berikutnya dengan model yang sama. Kelebihan beban yang dikonfirmasi mengakhiri langkahnya sekaligus, tanpa mencoba akun lainnya. Model kedua mendapatkan pesan asli, tanpa catatan serah terima atau ringkasan universal.

### Pilih kombo dari perintah

Dengan `PROMPT_TAG_ROUTING_ENABLED` aktif (tidak aktif secara default), `[tag]` di awal pesan pengguna memberi nama kombo yang menjawab. Klien tetap memilih satu model, dan orang tersebut mengganti kombo saat mengetik:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Permintaan ini masuk ke kombo `audit-pro`, dan penyedia menerima `review the patch`.

- Tagnya adalah nama kombo, dengan atau tanpa `combo/`. Huruf besar dan kecil hanya dihitung jika dua kombo memiliki nama yang sama.
- Tag terbaru berlaku hingga tag lainnya diketik. Klien harus mengirimkan seluruh percakapan, seperti yang dilakukan klien agen.
- Tag yang tidak menyebutkan nama kombo adalah teks biasa: `[see the docs]` tetap berada di prompt. Begitu juga dengan nama kombo yang tidak aktif, kombo tanpa model obrolan, atau nama kombo yang tidak boleh digunakan oleh tombol API.
- Permintaannya harus meminta kombo atau rute `auto`. Model konkret selalu menang, juga ketika pemetaan kombo model → mengirimkannya ke kombo.
- Kunci API yang disematkan, `X-Route-Model`, pengait pra-permintaan, perutean tugas atau penelusuran web, dan aturan penalaran mempertahankan pilihan mereka.
- Pesan yang hanya berupa tag tetap memilih kombo, namun tetap mempertahankan teksnya, karena beberapa penyedia menolak pesan kosong.

Siapa pun yang dapat menulis prompt dapat memilih kombo apa pun yang dapat digunakan oleh kunci API. Batasi kombo kunci ketika orang lain menulis perintahnya.

<a id="how-it-works-persisted-auto-combos"></a>

## Cara Kerjanya (Kombo Otomatis yang Bertahan)

Mesin Kombo Otomatis secara dinamis menilai kandidat provider/model menggunakan** 16 faktor yang dinyatakan** (didefinisikan dalam `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Bobot default berjumlah `1.0`; bobot khusus dinormalisasi ulang oleh `normalizeScoringWeights()`. Tiga faktor memiliki bobot nol secara default: `cacheAffinity`, `resetWindowAffinity` dan `reliability`. Paket mode memberi `reliability` bobot `0.03`, atau `0.04` dalam `reliability-first`; `quality` membawa `0.03` secara default dan di `quality-first`, dan `0.02` di paket lainnya. `cacheAffinity` juga membuka deduplikasi prompt-cache di luar skor tertimbang.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Sumber: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (dibuat ulang melalui `npm run docs:render-diagrams`). Nama file bersifat historis; sumber dan diagram yang dirender menunjukkan 16 faktor yang dinyatakan dalam `DEFAULT_WEIGHTS`.

| Faktor                | Berat Bawaan | Keterangan                                                                                                                                                                                                                |
| :-------------------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429       | Sisa kuota/batas tarif [0..1]                                                                                                                                                                                             |
| `health`              | 0.1605       | Skor kesehatan dari pemutus sirkuit (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                              |
| `costInv`             | 0.1429       | Terbalik** campuran** biaya (60% masukan + 40% harga token keluaran, dinormalisasi) — lebih murah = skor lebih tinggi                                                                                                     |
| `latencyInv`          | 0.1143       | Latensi p95 terbalik dinormalisasi untuk mengumpulkan — lebih cepat = skor lebih tinggi                                                                                                                                   |
| `taskFit`             | 0.0762       | Kesesuaian jenis tugas (pengkodean, peninjauan, perencanaan, analisis, debugging, dokumen)                                                                                                                                |
| `stability`           | 0.0476       | Stabilitas berbasis varian dari deviasi standar latensi — kandidat yang waktu responsnya mendapat skor lebih rendah                                                                                                       |
| `tierPriority`        | 0.0476       | Prioritas tingkat akun — Ultra = 1.0, Pro = 0.67, Standar = 0.33, Gratis = 0.0                                                                                                                                            |
| `tierAffinity`        | 0.0476       | Ketertarikan antara tingkat kandidat dan tingkat yang direkomendasikan manifes                                                                                                                                            |
| `specificityMatch`    | 0.0476       | Cocokkan antara kekhususan permintaan (petunjuk manifes) dan tingkat model                                                                                                                                                |
| `contextAffinity`     | 0.0476       | Afinitas antara kebutuhan jendela konteks permintaan dan jendela konteks model                                                                                                                                            |
| `sessionAvailability` | 0.0476       | ketersediaan sesi OAuth dari koneksi kandidat untuk sesi ini (`getOAuthSessionAvailability()`; skor koneksi non-OAuth 1.0)                                                                                                |
| `connectionDensity`   | 0.0476       | Spread memuat di seluruh koneksi penyedia yang sama (anti-konsentrasi)                                                                                                                                                    |
| `cacheAffinity`       | 0.00         | Afinitas Rendezvous-hash terhadap koneksi yang paling mungkin sudah memiliki awalan prompt-cache permintaan ini (`open-sse/services/combo/promptCacheAffinity.ts`); dinonaktifkan secara default (#8008)                  |
| `resetWindowAffinity` | 0.00         | Bias terhadap koneksi yang jendela pengaturan ulang kuotanya menguntungkan (dinonaktifkan secara default)                                                                                                                 |
| `quality`             | 0.03         | Sinyal kualitas keluaran yang digerakkan oleh umpan balik dari pelacak kualitas peristiwa perutean; kandidat tanpa observasi menerima 0,5 netral                                                                          |
| `reliability`         | 0.00         | Pangsa keberhasilan yang diamati, `1 - failureRate`, dari riwayat penggunaan 24 jam di belakang sepuluh sampel dasar (jika tidak, metrik waktu nyata); kandidat tanpa observasi terbaca 1.0. Dinonaktifkan secara default |

Pelacak `quality` dalam memori (`open-sse/services/routing/quality.ts`) kosong setelah cold restart, sehingga setiap kandidat mendapat skor `0.5` netral hingga observasi pertama dilakukan.

> **Kuota tidak terbaca (#15347).** Ketika penyedia memiliki pengambil kuota tetapi tidak mengembalikan apa pun yang dapat dibaca (pengambilan gagal, kredensial hilang, penggunaan hanya pesan, atau format snapshot salah tanpa `windows` yang dapat diurai dan tidak ada `percentUsed` terbatas, termasuk `percentUsed: null`), skor kandidat `0` pada sumbu `quota` dan skor akhirnya dikalikan dengan `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), pola penalti lunak yang sama dengan penalti status koneksi. Pembacaan penggunaan yang gagal adalah bukti tentang telemetri, bukan penyedianya, sehingga peringkatnya jauh di bawah pembacaan sebenarnya, termasuk pembacaan -used 100% yang dikonfirmasi, namun tidak pernah diblokir atau dikeluarkan secara paksa. Penyedia tanpa batasan melaporkan `unlimited: true` dan skor sebagai kuota penuh; penyedia tanpa pengambil kuota terdaftar tidak memiliki sumber telemetri sama sekali dan tetap menggunakan `100` default.

**Jumlah:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` seperti yang dideklarasikan di `DEFAULT_WEIGHTS`; bobot yang dikonfigurasi pengguna dinormalisasi ulang menjadi distribusi dengan `normalizeScoringWeights()` sebelum diberi skor.

## Paket Modus

6 profil berat yang telah ditentukan sebelumnya di `open-sse/services/autoCombo/modePacks.ts`. Setiap paket langsung menggantikan bobot default untuk membiaskan pilihan ke satu tujuan. Setiap paket sudah berjumlah `1.0` (`0.9999` seperti yang dicetak pada empat desimal), jadi `normalizeScoringWeights()` tidak ada artinya untuk diperbaiki ketika sebuah paket aktif — nilai di bawah ini, untuk pembulatan, adalah nilai yang diterapkan oleh pencetak gol.

| Faktor                | cepat dikirim | hemat biaya | kualitas pertama | ramah offline | keandalan-pertama | mode kekacauan |
| :-------------------- | :------------ | :---------- | :--------------- | :------------ | :---------------- | :------------- |
| `quota`               | 0.1133        | 0.1133      | 0.0752           | **0.3324**    | 0.1133            | 0.0376         |
| `health`              | 0.2667        | 0.1810      | 0.1714           | 0.2667        | **0.3524**        | **0.4000**     |
| `costInv`             | 0.0276        | **0.3324**  | 0.0276           | 0.0752        | 0.0181            | 0.0140         |
| `latencyInv`          | **0.3048**    | 0.0476      | 0.0476           | 0.0476        | 0.0476            | 0.0186         |
| `taskFit`             | 0.0952        | 0.0952      | **0.3524**       | 0.0000        | 0.0952            | 0.1905         |
| `stability`           | 0.0000        | 0.0476      | 0.1429           | 0.0952        | 0.1905            | 0.1714         |
| `tierPriority`        | 0.0376        | 0.0376      | 0.0276           | 0.0376        | 0.0276            | 0.0040         |
| `tierAffinity`        | 0.0000        | 0.0000      | 0.0000           | 0.0000        | 0.0000            | 0.0000         |
| `specificityMatch`    | 0.0000        | 0.0000      | 0.0000           | 0.0000        | 0.0000            | 0.0000         |
| `contextAffinity`     | 0.0095        | 0.0000      | 0.0000           | 0.0000        | 0.0000            | 0.0186         |
| `sessionAvailability` | 0.0476        | 0.0476      | 0.0476           | 0.0476        | 0.0476            | 0.0476         |
| `resetWindowAffinity` | 0.0000        | 0.0000      | 0.0000           | 0.0000        | 0.0000            | 0.0000         |
| `connectionDensity`   | 0.0476        | 0.0476      | 0.0476           | 0.0476        | 0.0476            | 0.0476         |
| `quality`             | 0.02          | 0.02        | **0.03**         | 0.02          | 0.02              | 0.02           |
| `reliability`         | 0.03          | 0.03        | 0.03             | 0.03          | **0.04**          | 0.03           |

Catatan:

- **Paket membawa `quality` dan `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) dan ganti peta bobot grosir (`weights = pack`, bukan penggabungan). `DEFAULT_WEIGHTS` membawa `quality 0.03 / reliability 0`; memilih `balanced`/`default` mempertahankan default tersebut, memilih paket menggunakan nilai paket di atas. Di kolam dingin (belum ada pengamatan, jadi `quality 0.5` dan `reliability 1`) kedua faktor ini menambahkan `+0.04` di bawah paket generik (`0.03 + 0.01`), `+0.045` di bawah `quality-first` dan `+0.05` di bawah `reliability-first`.
- `tierAffinity`, `specificityMatch` dan `resetWindowAffinity` secara eksplisit `0` di setiap paket.
- Sekilas tentang penekanan setiap paket:
  - **cepat dikirim** → latencyInv 0,3048 + health 0,2667 (latensi rendah, koneksi sehat)
  - **hemat biaya** → costInv 0,3324 (token termurah menang)
  - **kualitas pertama** → taskFit 0,3524 + stabilitas 0,1429 + kualitas 0,03, yang tertinggi dari semua paket (model terbaik untuk tugas tersebut, konsisten)
  - **ramah offline** → kuota 0,3324 + kesehatan 0,2667 (ruang kepala maksimal terlepas dari speed/cost)
  - **keandalan-pertama** → kesehatan 0,3524 stabilitas + 0,1905 keandalan + 0,04, yang tertinggi dari semua paket (kejutan paling sedikit)
  - **mode kekacauan** → health 0.4000 + taskFit 0.1905 (paket bobot `auto/chaos` ditetapkan ke anggota panelnya; fan-out paralel tidak membaca bobot ini, dan ini bukan profil injeksi kesalahan, lihat [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontrol Per Permintaan (header) — #6023 / #6024 / #6025 / #3470

Kombo `auto` dapat dikemudikan** per permintaan** melalui tiga header, tanpa mengubah konfigurasi kombo yang disimpan. Ini hanya berlaku untuk strategi `auto` dan hanya untuk permintaan yang membawanya; `modePack`/`budgetCap`/`budgetFallback` yang disimpan dari kombo digunakan ketika header tidak ada.

| Tajuk                         | Menerima                                                                                                                                                                                  | Memengaruhi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | alias preset (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) atau nama paket mentah (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Mengganti bobot penilaian untuk permintaan ini. `balanced`/`default` memaksa bobot default (tanpa paket). Nilai yang tidak diketahui diabaikan (konfigurasi dipertahankan).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `X-OmniRoute-Budget`          | angka positif (maks USD per permintaan)                                                                                                                                                   | Plafon biaya keras: kandidat yang perkiraan biayanya melebihi itu disaring sebelum diseleksi. Apa yang terjadi ketika** setiap** kandidat melebihi itu dikendalikan oleh `X-OmniRoute-Budget-Fallback` di bawah.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (default, alias: `cheapest-viable`, `soft`) atau `strict` (alias: `block`, `hard`)                                                                                             | `cheapest`: kembali ke kandidat termurah secara global meskipun masih melebihi batas (perilaku lama). `strict`: menolak untuk memilih — permintaan gagal dengan cepat dengan `HTTP 402` alih-alih mengeluarkan uang terlalu banyak secara diam-diam. Nilai yang tidak diketahui diabaikan.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Effort`          | `auto` (nilai lain dicadangkan)                                                                                                                                                           | Pada target Penyelesaian Obrolan OpenAI, gateway menyelesaikan `auto` menjadi `low`, `medium` atau `high` dari pesan pengguna terakhir, panjang konteks, dan hasil alat sebelum giliran saat ini. Ini mengabaikan peristiwa setelah pesan pengguna terakhir untuk menjaga upaya tetap stabil dalam satu putaran alat. Kontrol klien eksplisit diutamakan. Objek `reasoning` yang hanya berisi boolean `exclude` mengontrol visibilitas, sehingga setiap target kombo masih dapat mengerahkan upayanya. Gateway mempertahankan `exclude` dan menambahkan `reasoning.effort` pada target yang menerima objek tersebut. Header tidak berpengaruh pada target Claude atau Gemini (lihat `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Misalnya, dengan `reasoning: {"exclude": true}`, `-medium` primer dan `-xhigh` fallback keduanya meminta alasan tersembunyi tetapi menggunakan tingkat upaya yang berbeda. Mengirim `reasoning: {"exclude": true, "effort": "low"}` membuat `low` tetap pada kedua upaya. Tanda visibilitas saja tidak pernah memasukkan permintaan ke dalam upaya adaptif. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Resolusi adalah fungsi murni (`open-sse/services/autoCombo/requestControls.ts`); nilai yang diselesaikan memberi masukan `config.modePack` / `config.budgetCap` / `config.budgetFallback` mesin yang ada. `config.budgetFallback` yang disimpan dari kombo ("ketat" | "termurah") menetapkan kebijakan persisten; header menimpanya untuk satu permintaan.

Untuk anggaran terbatas, rangkaian model yang memenuhi syarat yang sama digunakan untuk pilihan awal dan percobaan ulang, apa pun strategi routernya. Jika setidaknya satu model cocok, upaya yang gagal tidak akan termasuk dalam model yang perkiraan biayanya melebihi batas atas. Jika tidak ada kandidat awal yang cocok, hanya model dengan perkiraan terendah yang tersisa dalam urutan percobaan ulang awal. Pemulihan keluarga yang sama yang memenuhi syarat masih dapat menggunakan saudara kandung yang tidak tercantum dalam kombinasi, tetapi hanya dengan perkiraan yang diketahui dalam batas tertinggi (atau tidak lebih tinggi dari perkiraan terendah ketika soft fallback berlaku). Dengan anggaran yang ketat, pemulihan juga harus mempunyai perkiraan batas maksimum yang diketahui.

## Semua Strategi Perutean

mesin kombo OmniRoute mendukung** 22 strategi perutean** (dideklarasikan dalam `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Mesin Auto Combo sendiri diekspos di bawah strategi `auto` ; yang lain tersedia untuk kombo yang bertahan.

| Strategi            | Keterangan                                                                                                                                                                                                                                                                                                                                                                                                         |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Daftar urutan target pertama dengan prioritas eksplisit                                                                                                                                                                                                                                                                                                                                                            |
| `weighted`          | Pengundian acak proporsional per permintaan berdasarkan berat target; target lainnya menjadi cadangan (lihat di bawah)                                                                                                                                                                                                                                                                                             |
| `round-robin`       | Telusuri target secara berurutan, dalam kelompok yang melekat (3 keberhasilan per target secara default; lihat di bawah)                                                                                                                                                                                                                                                                                           |
| `context-relay`     | Urutan prioritas ditambah ringkasan penyerahan saat percakapan berpindah ke akun lain                                                                                                                                                                                                                                                                                                                              |
| `fill-first`        | Isi kuota setiap target sebelum melanjutkan ke berikutnya                                                                                                                                                                                                                                                                                                                                                          |
| `p2c`               | Cicipi dua target dan pilih yang lebih sehat dan lebih cepat                                                                                                                                                                                                                                                                                                                                                       |
| `random`            | Acak Fisher-Yates segar per permintaan; permintaan berturut-turut dapat dimulai pada target yang sama                                                                                                                                                                                                                                                                                                              |
| `least-used`        | Pilih target dengan permintaan tercatat paling sedikit dalam kombo ini (per model akun + )                                                                                                                                                                                                                                                                                                                         |
| `cost-optimized`    | Coba harga token masukan katalog terendah terlebih dahulu; harga yang tidak diketahui menjadi yang terakhir (bukan biaya permintaan akhir)                                                                                                                                                                                                                                                                         |
| `reset-aware` ⭐    | Skor sisa sesi dan kuota mingguan ditambah urgensi reset; ikatan dekat berputar                                                                                                                                                                                                                                                                                                                                    |
| `reset-window`      | Lebih memilih target yang jendela kuotanya paling cepat direset                                                                                                                                                                                                                                                                                                                                                    |
| `expiry-first`      | Habiskan akun yang kuotanya akan habis tidak terpakai terlebih dahulu — sisa tertinggi dengan batas waktu reset terdekat didahulukan                                                                                                                                                                                                                                                                               |
| `headroom`          | Pilih target dengan sisa kuota paling banyak                                                                                                                                                                                                                                                                                                                                                                       |
| `quota-weighted`    | Mendistribusikan permintaan berdasarkan ketersediaan kuota dan muatan dalam penerbangan; mempertahankan afinitas sesi                                                                                                                                                                                                                                                                                              |
| `strict-random`     | Dek yang diacak per kombo: setiap target digunakan satu kali sebelum diacak ulang; yang terakhir dari satu siklus tidak pernah memulai siklus berikutnya                                                                                                                                                                                                                                                           |
| `auto`              | Gunakan penilaian Kombo Otomatis (16 faktor) —** direkomendasikan**                                                                                                                                                                                                                                                                                                                                                |
| `lkgp`              | Jalur Baik yang Terakhir Diketahui (disematkan ke penyedia terakhir yang berhasil, lalu kembali ke aturan)                                                                                                                                                                                                                                                                                                         |
| `context-optimized` | Coba jendela konteks terbesar yang diketahui terlebih dahulu (batas kemampuan model terselesaikan)                                                                                                                                                                                                                                                                                                                 |
| `cache-optimized`   | Lebih memilih koneksi yang memenuhi syarat yang cenderung menyimpan awalan prompt di cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                               |
| `fusion` 🧬         | Sebarkan ke panel model secara paralel, lalu sintesiskan satu jawaban melalui juri (lihat di bawah)                                                                                                                                                                                                                                                                                                                |
| `pipeline`          | Jalankan target secara berurutan, masukkan keluaran setiap langkah ke masukan langkah berikutnya; hanya jawaban akhir yang dikembalikan (#6396)                                                                                                                                                                                                                                                                    |
| `jev`               | Daftar preferensi peringkat pengguna; Jev mengakui entri mana yang dijalankan untuk permintaan ini. Pemenang pertama, sisanya simpan pesanan Anda. Berbayar: dipanggil hanya ketika `COMBO_JEV_STRATEGY_ENABLED` aktif (default nonaktif); setiap panggilan mengirimkan kutipan yang dibatasi, atau kueri penelusuran atau halaman URL, ke api.typesafe.ai. Kembali ke pesanan Anda ketika tidak tersedia (#15276) |

⭐ = Baru di v3.8.0 · 🧬 = Baru di v3.8.36

Strategi `jev` membuat panggilan TypeSafe berbayar hanya ketika `COMBO_JEV_STRATEGY_ENABLED` diaktifkan. Kunci TypeSafe yang disimpan saja tidak mengaktifkannya. Dengan dimatikannya bendera, kombo akan menjaga perintah operator tanpa melakukan panggilan tersebut (`open-sse/services/combo/jevAsk.ts`). Ketika OmniRoute tidak menemukan teks pengguna untuk dikirim, kombo juga menyimpan pesanan tersebut tanpa panggilan. Itu hanya membaca `messages`, `input` dan `prompt`, jadi ini mencakup pemeringkatan ulang, permintaan penyematan yang `input` adalah daftar, gambar dalam percakapan tanpa teks, dan pencarian atau pengambilan halaman dalam kombo yang memilih `jev` hanya untuk obrolan.

Sebuah kombo juga dapat memilih `jev` untuk rute `search` atau `web-fetch`. Rute itu mengirimkan permintaan pencarian atau halaman URL ke api.typesafe.ai, bukan hasil atau teks halaman. URL berjalan tanpa info pengguna, fragmennya, dan parameter kueri yang tidak ada dalam daftar yang diizinkan di `open-sse/services/combo/jevWebCapabilities.ts`; jalurnya dikirim apa adanya. Penyedia yang dipilih Jev berjalan terlebih dahulu, dan setiap target lainnya tetap berada dalam pesanan Anda sebagai cadangan.

### Urutan prioritas dan kompatibilitas permintaan

`priority` dimulai dengan pesanan yang disimpan dalam kombo. Itu adalah dasar, bukan janji bahwa target pertama yang dikonfigurasi akan dicoba untuk setiap permintaan.

Misalnya, permintaan pendek dapat mempertahankan pesanan yang disimpan, sedangkan permintaan panjang dapat mencoba model dengan peringkat lebih rendah terlebih dahulu. Jika permintaan diperkirakan melampaui batas konteks target yang diketahui dan masih ada beberapa kandidat, filter kompatibilitas dapat mempromosikan target yang tampaknya sesuai. Perkiraan tersebut dapat mencakup anggaran masukan dan keluaran yang diminta. Target yang dipromosikan mempertahankan urutan tersimpannya, dan target dengan jendela konteks berukuran kecil atau tidak diketahui mengikutinya, juga dalam urutan tersimpan. Jendela konteks yang terlalu kecil atau tidak diketahui bukanlah pengecualian yang sulit. Satu kasus masih mengurutkan ulang target pemasangan: ketika perkiraan berada di atas pengesampingan konteks manual tetapi tidak lebih dari lima kali lipatnya, target pemasangan dengan pengesampingan tersimpan akan didahulukan, lalu target pengesampingan manual tersebut, lalu target pemasangan yang batasnya hanya berasal dari katalog. Penggantian tersimpan mungkin berasal dari penemuan model otomatis serta pengeditan operator.

Opsi kombo `demoteZeroOutputHeadroom`, dinonaktifkan secara default, memungkinkan keluaran yang diminta mengubah urutannya juga. Dengan mengaktifkannya, ketika permintaan meminta penalaran dan batas atas keluaran target penalaran yang diketahui sama dengan `max_tokens`, target selanjutnya dengan batas atas yang diketahui lebih besar akan dicoba sebelumnya, karena penalaran dapat menggunakan seluruh anggaran sebelum jawaban dimulai. Aktifkan di pengaturan lanjutan kombo ("Coba model dengan ruang keluaran lebih banyak terlebih dahulu") atau atur di `config` kombo. Kombo global default dan penyedia menolaknya.

Opsi ini hanya mengubah urutan. Itu tidak pernah menaikkan `max_tokens` klien, jadi dengan sendirinya ia mengirimkan nilai yang sama ke target dengan batas atas yang lebih besar (`open-sse/services/reasoningTokenBuffer.ts`). Langit-langit yang lebih besar digunakan dalam dua kasus:

- Permintaan format OpenAI ditujukan ke target format Claude dengan anggaran pemikiran numerik. Penerjemah menambahkan anggaran tersebut ke `max_tokens`, hingga batas atas target (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` diatur di atas nilai yang diminta. OmniRoute kemudian menaikkan `max_tokens` ke lantai itu, hingga ke langit-langit target.

Lima hal membatasi perubahan:

- Target yang ditetapkan untuk maju hanya jika kuota sudah habis akan tetap bertahan, dan tidak ada target berikutnya yang bergerak lebih maju darinya.
- Dalam kombo `weighted`, target yang langkahnya berbobot `0` tidak pernah bergerak maju. Itu tetap merupakan cadangan.
- Target dengan jendela konteks yang tidak diketahui tidak pernah melewati jendela yang diketahui cocok.
- Tidak ada target yang berpindah dari satu kelompok konteks ke kelompok konteks lainnya. Ketika permintaan diperkirakan melampaui batas konteks target yang diketahui, target yang sesuai dengan penggantian konteks tersimpan akan membentuk grup yang berada di depan grup yang hanya ada di katalog, bahkan tanpa ruang keluaran tersisa. `priority` dan `auto` membagi grup hanya ketika perkiraan berada di atas penggantian konteks manual tetapi tidak lebih dari lima kali lipatnya (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` menyimpan pesanan yang disimpan.

Opsi ini tidak berpengaruh pada kombo `round-robin`, `jev`, `fusion` dan `pipeline`. Itu juga tidak menyusun ulang entri kombo yang menjalankan kombo bersarang dengan `nestedComboMode: "execute"`; kombo bersarang mengikuti pengaturannya sendiri. Dalam strategi seperti `cost-optimized`, `least-used` dan `random`, afinitas prompt-cache dijalankan kemudian dan dapat menyusun ulang target lagi. Di `context-relay` itu terjadi hanya ketika klien mengirim `prompt_cache_key`, di tingkat atas atau di `metadata` (`open-sse/services/combo/targetResolution.ts`).

Secara terpisah, jika `evalRouting` diaktifkan, hasil evaluasi terkini yang memenuhi syarat dapat menyusun ulang target sebelum filter kompatibilitas dijalankan.

Saat menyelidiki perubahan pesanan, bandingkan target yang dicoba untuk permintaan sebenarnya dengan daftar yang disimpan. Periksa perutean yang didorong oleh evaluasi serta jendela konteks dan penggantian target. Log `Trying model N/M` memberikan posisi dalam urutan upaya permintaan, bukan slot yang dikonfigurasi. Alat MCP `omniroute_simulate_route` melaporkan pohon fallback dari daftar yang dikonfigurasi. Ia menerima perkiraan token untuk perhitungan biaya, bukan isi permintaan, dan tidak menjalankan filter kompatibilitas permintaan langsung. Oleh karena itu, penyelidikan atau simulasi pendek dapat menunjukkan urutan yang berbeda dari permintaan panjang.

### `weighted` semantik

`weighted` adalah a** undian acak proporsional per permintaan** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), bukan equalizer:

- Setiap permintaan menarik** satu** langkah dengan probabilitas `weight / totalWeight`; langkah-langkah yang tersisa diurutkan dengan menurunkan bobot sebagai rantai cadangan untuk permintaan tersebut.
- Sebuah langkah yang bobotnya `0` (atau hilang) adalah** tidak pernah digambar** sementara langkah lainnya memiliki bobot > 0 — langkah tersebut hanya dapat berfungsi sebagai cadangan setelah langkah yang ditarik gagal. Hanya kapan** semua** bobotnya 0 apakah seleksi menjadi seragam.
- Langkah-langkah yang semua targetnya adalah pemutus sirkuit penyedia — `OPEN`, cooldown koneksi, penguncian model — dihapus dari pengundian sebelum hal itu terjadi (`open-sse/services/combo/targetResolution.ts`), sehingga satu langkah sehat untuk sementara dapat memenangkan setiap permintaan.
- `stickyWeightedLimit` (konfigurasi kombo, `1` = off default) menyematkan langkah yang ditarik untuk banyak keberhasilan berturut-turut sebelum menggambar ulang.

Untuk rotasi yang ketat gunakan `round-robin`; bobot yang sama pada `weighted` memberikan statistik — bukan keseimbangan — yang ketat.

### Mode saluran agenik

Kombo `pipeline` dengan setidaknya dua model dapat ikut serta dalam perutean planner/executor dengan `config.agenticOrchestration.enabled`. Target pertama memiliki perencanaan dan jawaban akhir; target kedua mengeluarkan panggilan alat asli klien. OmniRoute mendeteksi kelanjutan hasil alat dari protokol permintaan, menanyakan perencana apakah putaran alat lain diperlukan, dan secara dinamis menjadikan pelaksana atau perencana sebagai langkah terakhir yang dihadapi klien.

`config.agenticOrchestration.contextCompaction` opsional menerapkan anggaran muatan terpisah sebelum setiap pengiriman perencana atau pelaksana. Aktifkan secara eksplisit:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Ini adalah anggaran karakter JSON berseri yang dipilih oleh operator, bukan jendela konteks token atau batas hulu yang dijamin. Model persisnya IDs mengesampingkan model default. Di atas ambang batas, pemadatan menghilangkan definisi pahat yang identik, memangkas bukti pahat yang terlalu besar dengan intisari, dan membuang grup riwayat lengkap yang lama menuju rasio target. Ini menyimpan instruksi system/developer, permintaan pengguna terbaru, putaran alat terakhir termasuk calls/results paralel, dan instruksi perutean utama Gemini. Petunjuk tingkat atas dan pengaturan alat dipertahankan. Penanda kelalaian mencatat riwayat yang dihapus; ini adalah pemangkasan deterministik, bukan ringkasan semantik. Jika konteks yang disematkan masih melebihi anggaran, permintaan akan menampilkan 413 sebelum menghubungi model. Dengan pemadatan yang dinonaktifkan atau di bawah ambang batas, permintaan akan lolos tanpa perubahan.

Pada kelanjutan hasil alat, OmniRoute juga menghentikan eksekusi ketika dua putaran selesai berturut-turut mengulangi pemanggilan alat yang sama dengan hasil yang tidak berubah, atau ketika setiap hasil yang ditandai secara eksplisit dalam dua putaran berturut-turut gagal. Hasil yang diubah mengizinkan panggilan berulang (misalnya, polling). Penjaga mengatur ulang berdasarkan permintaan pengguna baru, mengelompokkan panggilan paralel ke dalam satu putaran, dan mendukung Anthropic, Penyelesaian Obrolan, Respons, dan riwayat Gemini. Perencana menerima alasannya dan memiliki jawaban akhir meskipun meminta putaran alat lain.

Model tambahan setelah target kedua diurutkan sebagai cadangan pelaksana. Respons HTTP yang gagal atau pengecualian pengangkutan maju ke pelaksana berikutnya, membawa keputusan perencana dan alat asli yang sama tetapi langkah pelaksana itu sendiri meminta dan menyelesaikan koneksi. Respons pertama yang berhasil dikembalikan tanpa perubahan, termasuk streaming SSE ; kegagalan setelah streaming yang berhasil dimulai tidak dapat dicoba lagi di sini. Jika semua pelaksana gagal, kegagalan terakhir akan dikembalikan. Klien membatalkan penghentian pengiriman.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Pelaksana dapat mengeluarkan beberapa panggilan independen dalam satu respons. Panggilan dependen ditangani pada giliran hasil alat klien berikutnya, dengan perencana meninjau setiap hasil. `maxToolRounds` defaultnya adalah `8` dan menerima `1`–`32`; setelah tercapai, perencana harus menghasilkan jawaban akhir terbaik yang tersedia. Keputusan perencana internal di-buffer, sementara respons yang dihadapi klien yang dipilih mempertahankan preferensi streaming asli.

### `round-robin` batch lengket dan perluasan akun

Round-robin bersifat batch, bukan satu permintaan per langkah:

- `stickyRoundRobinLimit` (konfigurasi kombo, lalu `comboStickyRoundRobinLimit`, lalu `settings.stickyRoundRobinLimit`, default** 3** ) mempertahankan target yang sama untuk banyak keberhasilan berturut-turut sebelum diputar. Atur penggantian kombo ke `1` untuk rotasi satu permintaan. Editor kombo menunjukkan nilai efektif dan dari lapisan mana nilai tersebut berasal.
- `connectionAwareExpansion` (konfigurasi kombo, lalu pengaturan, default** PALSU** ) memperluas setiap langkah tingkat penyedia menjadi target per akun sebelum rotasi. Strategi Grup-B (prioritas, berbobot, round-robin, acak, p2c, paling jarang digunakan, dioptimalkan biaya, lkgp, isi terlebih dahulu, acak ketat, dioptimalkan konteks, dioptimalkan cache, relai konteks, fusion, pipeline, jev) mempertahankan tampilan tingkat penyedia hingga strategi ini aktif. Editor kombo menampilkan warisan / hidup / mati; mewarisi menggunakan default global (mati).
- Perutean lokalitas prompt-cache (`promptCacheAffinityEnabled`, default** BENAR** ) menyusun ulang koneksi yang disematkan sehingga kunci cache yang cocok tetap berada di satu akun. Ini lebih diutamakan daripada round-robin dan rotasi berbobot pada langkah-langkah yang dipasangi pin per akun. Matikan di bawah Pengaturan → Combo default jika Anda memerlukan rotasi yang ketat. Tidak ada penggantian per kombo.

Untuk rotasi multi-akun pada satu model, lebih disukai** satu langkah akun dinamis** (kosong `connectionId`, seluruh kumpulan) dengan batas lengket `1`, bukan tiga `connectionId` yang disematkan. Langkah-langkah yang disematkan ditambah afinitas diciutkan ke akun yang sama meskipun penghitung RR maju.

### Penundaan penalaran (ikut serta)

Secara default, sebuah kombo melakukan target streaming saat peristiwa pertamanya membawa alasan. Target yang beralasan untuk sementara waktu dan kemudian dipotong telah melakukan streaming, sehingga kombo tidak dapat gagal dengan sempurna. Penahanan menutup celah untuk kombo yang memintanya:

- Dibutuhkan fitur flag `COMBO_REASONING_HOLDBACK_ENABLED` (default** mati** ) dan `retainReasoningBeforeAnswer: true` di kombo** memiliki** konfigurasi. Pengaturan → Combo default tidak pernah memberikannya.
- Cakupan: permintaan Penyelesaian Obrolan pilihan tunggal streaming dengan riwayat teks biasa (tanpa alat, hasil alat, atau media), tanpa sesi terikat atau model yang disematkan, dan pengiriman berurutan (tanpa lindung nilai, tanpa target prioritas yang dilindungi). Ada hal lain yang mempertahankan perilaku saat ini. Ini berjalan di dalam gerbang keluaran pertama per target, sehingga juga memerlukan batas waktu per target di atas `0`: dengan batas waktu dinonaktifkan, penundaan tidak diterapkan (aliran penalaran seperti biasa) dan pelari mencatat peringatan yang menyebutkan nama target.
- Sementara target hanya mengirimkan alasan, peristiwa peran, atau komentar, alirannya ditahan. Token jawaban pertama, panggilan alat, penolakan, alasan penyelesaian, atau bingkai yang tidak dikenali melakukan hal itu dan setiap byte yang ditahan mencapai klien satu kali, secara berurutan. Paling banyak** 64 KiB** diadakan, dan sisa anggaran keluaran pertama target masih berlaku.
- Jika target terpotong, habis waktu, atau melebihi batas saat melakukan penalaran, kombo berpindah ke target berikutnya. Hal yang sama terjadi ketika giliran ditutup pada batas output (`finish_reason` `length`, atau `max_tokens` mentah ) setelah berpikir saja: tidak ada target yang mencapai klien, dan ketika tidak ada target yang menjawab, kombo mengembalikan kesalahan `502` agregatnya. Hanya pemotongan atau batas waktu yang menyisakan draf; meluap dan batas keluaran tidak pernah meneruskannya. Draf hanya diteruskan ke target yang penyedianya tercantum dalam kombo `reasoningCheckpointProviders`, dikutip sebagai data JSON yang tidak tepercaya dalam pesan sistem utama dengan string berbentuk kredensial yang disunting. Target yang tidak terdaftar, atau permintaan yang dapat memanggil alat, mendapatkan isi aslinya. Alasan yang ditandatangani, dienkripsi, atau disembunyikan tidak pernah menjadi bagian dari draf.
- Draf hanya disimpan dalam memori untuk permintaan saja. Itu tidak pernah dicatat, dan pengiriman yang meneruskannya ditangani seperti permintaan tanpa pencatatan: tidak ada log panggilan, penangkapan saluran pipa, atau payload permintaan yang dipertahankan mempertahankan badan yang membawanya (penghitung penggunaan dan hasil masih dicatat).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Melanjutkan aliran yang terputus (ikut serta)

Penahanan di atas menangani pemotongan selama penalaran. Pemotongan setelah sebagian jawaban mencapai klien adalah kasus yang berbeda: kombo dapat melanjutkannya pada target berikutnya.

- Dibutuhkan fitur flag `COMBO_STREAM_CHECKPOINT_ENABLED` (default** mati** ), `resumeStreamFromCheckpoint: true` di kombo** memiliki** config dan `reasoningCheckpointProviders` yang tidak kosong; hanya target selanjutnya dari penyedia terdaftar yang dapat mengambil alih. Tidak perlu `retainReasoningBeforeAnswer`.
- Cakupannya sama dengan penundaan (streaming, Penyelesaian Obrolan pilihan tunggal, riwayat teks biasa, sesi tanpa batas atau model yang disematkan, pengiriman berurutan).
- Satu penggantian per pemotongan, diterima oleh gerbang normal, menggunakan satu slot `maxGlobalAttempts`. Itu harus mencerminkan jangkar yang tepat dari teks yang disampaikan; klien kemudian hanya menerima apa yang berikut. Tanpa jangkar yang cocok, atau pada kegagalan apa pun, klien mempertahankan awalannya dan mendapatkan kegagalan aslinya.

Detail, batasan, dan prioritas dibandingkan kelanjutan target yang sama: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Strategi Fusion

`fusion` adalah satu-satunya strategi yang **tidak** memilih satu target. Strategi ini menyebarkan prompt
ke **setiap model panel secara paralel**, lalu **model juri** yang dapat dikonfigurasi menyintesis
satu jawaban akhir dari seluruh respons panel. Di-porting dari upstream `decolua/9router`
(desain Fusion milik OpenRouter); implementasinya berada di `open-sse/services/fusion.ts`.

Cara kerjanya:

0. **Pelewatan untuk permintaan dengan alat** — permintaan yang membawa array `tools` yang tidak kosong dengan
   `tool_choice` yang tidak secara eksplisit bernilai `"none"` akan melewati panel sepenuhnya: permintaan tersebut dirutekan langsung ke
   satu model (juri yang dikonfigurasi, atau `panel[0]`) dengan `tools`/`tool_choice`
   diteruskan tanpa perubahan. Anggota panel tidak memiliki akses ke alat dan direktif
   sintesis juri mencegah emisi pemanggilan alat, sehingga klien agentik/pemanggil alat
   mendapatkan keputusan pemanggilan alat yang sebenarnya, bukan prosa hasil sintesis (#6771).
1. **Penyebaran** (khusus permintaan tanpa alat) — prompt dikirim ke setiap model
   panel sekaligus, dipaksa menjadi non-streaming dengan alat dihapus (juri memerlukan
   prosa lengkap untuk menyintesis).
2. **Pengumpulan kuorum-tenggang** — segera setelah `minPanel` jawaban tiba, timer
   tenggang singkat dimulai untuk model yang tertinggal, lalu fusion dilanjutkan dengan hasil apa pun yang telah dikumpulkan.
   Ini membatasi penalti waktu nyata dari model paling lambat, dengan batas berupa timeout mutlak.
3. **Sintesis juri** — jawaban panel dianonimkan (`Source 1`, `Source 2`, … — sehingga
   juri menilai substansi, bukan merek model) dan diserahkan kepada juri, yang menganalisis
   konsensus / kontradiksi / cakupan parsial / wawasan unik / titik buta, lalu
   menulis **satu** jawaban otoritatif. Pemanggilan juri mempertahankan flag `stream` asli milik klien
   beserta alatnya, sehingga streaming dan penggunaan alat di tahap berikutnya tetap berfungsi.
4. **Degradasi yang mulus** — 0 jawaban panel → `503`; tepat 1 model yang bertahan → jawaban tersebut
   dikembalikan secara langsung (tidak ada yang perlu digabungkan); panel dengan satu model menjawab secara langsung.

Anggota panel juga dapat berupa langkah `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) yang mereferensikan
combo lain — langkah tersebut diselesaikan sebagai **satu suara panel kotak hitam** (dispatch rekursif penuh ke
combo yang direferensikan, bukan penyebaran ke target milik combo itu sendiri), dengan perlindungan kedalaman/siklus
yang sama seperti yang telah digunakan oleh setiap strategi lain yang memakai combo-ref (#6764).

### Konfigurasi

Dikonfigurasi pada blob `config` milik combo (tanpa migrasi skema — menggunakan kembali tabel
`combos` yang sudah ada):

| Bidang                                   | Tipe     | Default             | Tujuan                                                                                                |
| :--------------------------------------- | :------- | :------------------ | :---------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | model panel pertama | Model yang menyintesis jawaban akhir                                                                  |
| `config.fusionTuning.minPanel`           | `number` | `2`                 | Jumlah jawaban berhasil yang diperlukan sebelum timer tenggang dimulai (dibatasi ke `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`              | Lama waktu menunggu model yang tertinggal setelah kuorum tercapai                                     |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`             | Batas mutlak agar satu model yang macet tidak dapat menahan permintaan                                |

Nilai default berada di `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Contoh

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Kemudian panggil seperti combo lainnya: `{"model":"fusion-panel","messages":[...]}`.

## Pabrik Kombo Otomatis Virtual

Mesin Auto Combo tidak memerlukan kombo yang telah ditentukan sebelumnya. Sebaliknya, `open-sse/services/autoCombo/virtualFactory.ts` membangun kandidat dengan cepat:

1. Menarik `getProviderConnections({ isActive: true })` (semua koneksi yang diaktifkan)
2. Filter ke mereka yang memiliki kredensial valid ( kunci API atau token OAuth yang tidak kedaluwarsa melalui `hasUsableOAuthToken()`)
3. Referensi silang dengan `getProviderRegistry()` untuk ketersediaan model harga +
4. Untuk setiap tuple `(provider, model, connection)`, buatlah `VirtualAutoComboCandidate`
5. Memilih `connection.defaultModel` (atau model pertama registri) sebagai target pengiriman
6. Skor setiap kandidat menggunakan `scorePool()` 16 faktor dan paket bobot varian
7. Mengembalikan `AutoComboConfig` dalam memori yang dihasilkan karena `handleComboChat()` — tidak pernah bertahan ke DB

Artinya** menambahkan penyedia baru dengan `auto/*` diaktifkan secara otomatis memperluas kumpulan kandidat** — tidak diperlukan pengeditan kombo manual. Kombo virtual dibuat ulang sesuai permintaan, sehingga koneksi yang baru ditambahkan atau koneksi baru yang sehat akan segera diambil.

Pembuat kandidat menggunakan kembali baris katalog khusus dan tersinkronisasi yang didekodekan hanya jika nilai SQLite saat ini tidak berubah. Itu tidak menyimpan kumpulan kandidat dalam cache, sehingga pengeditan dan penghapusan katalog tercermin pada versi berikutnya.

## Pemulihan Mandiri

- **Pengecualian sementara**: Skor < 0.2 → dikecualikan selama 5 menit (backoff progresif, maksimal 30 menit)
- **Kesadaran circuit breaker**: OPEN → otomatis dikecualikan; HALF_OPEN → permintaan probe
- **Mode insiden**: >50% OPEN → nonaktifkan eksplorasi, maksimalkan stabilitas
- **Pemulihan cooldown**: Setelah pengecualian, permintaan pertama adalah "probe" dengan timeout yang dikurangi

## Eksplorasi Bandit

5% permintaan (dapat dikonfigurasi) dialihkan ke penyedia acak untuk eksplorasi. Dinonaktifkan dalam mode insiden.

Percakapan yang telah memiliki akun yang dapat digunakan tidak mengambil bagian dalam pengundian acak: baik eksplorasi maupun rotasi di antara skor yang hampir sama tidak akan memindahkannya, karena perpindahan memerlukan cache prompt upstream. Model tersebut tetap menggunakan model yang dibukanya meskipun tersedia model yang lebih murah: keunggulan harga model lain tidak diperhitungkan dalam perpindahannya, dan harga yang lebih tinggi tetap diperhitungkan dalam model tersebut. Ini mengubah model ketika skor kandidat lain setidaknya 0,1 lebih tinggi tanpa keunggulan tersebut (misalnya, keduanya diukur dan yang lainnya jauh lebih cepat), ketika modelnya berada di atas anggaran permintaan, atau ketika akunnya dijeda, di luar kuota, atau di luar daftar kunci API. Model tanpa latensi terukur diberi skor dengan model asumsi; ketika salah satu sisi perbandingan tersebut diasumsikan, model lainnya dihitung tidak lebih cepat dari model yang digunakan. Percakapan baru masih berlangsung, begitu pula setiap permintaan saat `disableSessionStickiness` aktif. Ini berlaku untuk router `rules` dan `score`.

## API

Ada** tidak ada titik akhir `POST /api/combos/auto` khusus** — Auto-Combo digunakan dalam dua cara:

1. **Konfigurasi nol (disarankan):** Kirim permintaan penyelesaian obrolan apa pun dengan `model: "auto"` atau `model: "auto/<variant>"`. Pabrik virtual membangun kombo per permintaan — tanpa ketekunan, tidak perlu panggilan API.

2. **Kombo yang bertahan dengan `strategy: "auto"`:** Buat kombo reguler melalui `POST /api/combos` dan atur `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Mesin penilaian yang sama digunakan; kombo disimpan di `combos` dan dapat digunakan kembali oleh ID.

Untuk penemuan, `GET /api/combos/auto` mencantumkan setiap varian dengan kumpulan kandidat yang terselesaikan ditambah `context_length` / `max_output_tokens` — MAX di seluruh jendela kumpulan kandidat. Klien (misalnya plugin kode terbuka) harus mengiklankan nilai-nilai ini alih-alih `0`: konteks nol menonaktifkan pemadatan otomatis kode terbuka sepenuhnya, membiarkan sesi berkembang hingga pembersihan riwayat gateway menghancurkan konteks. MAX aman untuk diiklankan karena pra-filter konteks kombo otomatis merutekan permintaan berukuran besar ke kandidat berjendela besar.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategi router otomatis

Kombo `strategy: "auto"` yang bertahan dapat menyetel `config.routerStrategy` (atau `config.auto.routerStrategy` lama) ke salah satu dari:

- `rules` — penilaian tertimbang default
- `score` — memilih skor tertimbang terkonfigurasi tertinggi. Ikatan yang tepat mempertahankan urutan kandidat yang terkonfigurasi; sampel `explorationRate` yang ada dari kumpulan peringkat penuh. Percakapan yang sedang berlangsung akan tetap mengikuti modelnya kecuali percakapan lain mendapat skor setidaknya 0,1 lebih tinggi tanpa memperhitungkan harga yang lebih rendah.
- `cost` / `eco` — penyedia kesehatan termurah
- `latency` / `fast` — latensi p95 terendah dengan penalti keandalan
- `sla-aware` / `sla` — lebih memilih kandidat yang memenuhi latensi p95, tingkat kesalahan, dan biaya opsional SLOs
- `lkgp` — penyedia bagus yang terakhir diketahui terlebih dahulu
- `nadir` — menanyakan keputusan [Nadir](https://getnadir.com) API model mana dalam kumpulan yang dibutuhkan prompt; ikut serta, gagal membuka ke `rules`
- `decision` — menanyakan penentu yang dikonfigurasi (TypeSafe System One, keputusan Anda sendiri URL, atau salah satu model kombo sendiri) model mana di kumpulan yang sesuai dengan permintaan; di belakang tanda `COMBO_DECISION_ROUTER_ENABLED` yang tidak aktif secara default, gagal dibuka ke `rules`

### Strategi router secara rinci

Mesin kombo otomatis menampilkan 7 pluggable**RouterStrategy** implementasi yang dapat Anda tukar melalui `config.routerStrategy` (atau warisan `config.auto.routerStrategy`). Setiap strategi memilih satu penyedia dari kumpulan kandidat, diberi `RoutingContext` (jenis tugas, petunjuk tool/vision, perkiraan token, kebijakan SLA opsional, penyedia barang terakhir yang diketahui opsional).

#### 1. `rules` (default) — penilaian tertimbang 16 faktor

Membungkus mesin penilaian yang ada. Memfilter kandidat pemutus sirkuit `OPEN`, lalu menjalankan `scorePool()` dengan jenis tugas saat ini dan `getTaskFitness()`, memilih penyedia dengan skor tertinggi.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Kapan harus digunakan** : Bawaan. Gunakan saat Anda menginginkan trade-off yang seimbang di semua sinyal.

**Alias** : `rules` (tanpa alias)

---

#### 2. `cost` / `eco` — penyedia kesehatan termurah

Urutkan kumpulan kandidat berdasarkan `costPer1MTokens` (menaik) dan pilih yang termurah. Saring kandidat `OPEN` terlebih dahulu.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kapan harus digunakan** : Beban kerja yang sensitif terhadap biaya, pemrosesan batch, atau pekerjaan latar belakang.

**Alias** : `cost`, `eco`

---

#### 3. `latency` / `fast` — latensi p95 terendah dengan penalti keandalan

Urutkan berdasarkan `p95LatencyMs + (errorRate * 1000)`. Penalti tingkat kesalahan memastikan penyedia yang tidak dapat diandalkan diberi peringkat lebih rendah meskipun latensi nominalnya rendah.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kapan harus digunakan** : Beban kerja yang sensitif terhadap latensi seperti obrolan waktu nyata, pelengkapan otomatis, atau asisten pengkodean interaktif.

**Alias** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO

Nilai setiap kandidat berdasarkan seberapa baik kandidat tersebut memenuhi kebijakan SLO yang dikonfigurasi:

| Faktor          | Berat | Rumus                                                       |
| --------------- | ----- | ----------------------------------------------------------- |
| Skor latensi    | 35%   | `threshold / max(value, ε)`                                 |
| Skor kesalahan  | 35%   | `threshold / max(value, ε)`                                 |
| Skor kesehatan  | 15%   | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)           |
| Skor biaya      | 10%   | `threshold / max(value, ε)` atau kebalikannya dinormalisasi |
| Skor stabilitas | 5%    | stddev latensi normalisasi terbalik                         |

Saat `hardConstraints: true`, kandidat diurutkan berdasarkan** skor pelanggaran** (seberapa jauh mereka melebihi SLO), lalu dengan skor gabungan. Kalau tidak, itu hanya skor gabungan.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**bidang SLA** (atur pada konfigurasi kombo):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Kapan harus digunakan** : Beban kerja produksi dengan latensi, tingkat kesalahan, atau anggaran biaya yang ketat.

**Alias** : `sla-aware`, `sla`

---

#### 5. `lkgp` — penyedia baik yang terakhir diketahui terlebih dahulu

Mencoba** penyedia baik yang terakhir diketahui** (jika disetel) terlebih dahulu, lalu kembali ke strategi `rules`. Berguna untuk kelekatan sesi — penyedia yang sama menangani permintaan tindak lanjut dalam percakapan.

Ketika harga memiliki bobot terbesar (paket `cost-saver`, atau bobot khusus yang melakukan hal yang sama), harga akan menilai model penyedia tersebut dan memilih yang terbaik. Kecepatan hanya dihitung setelah setiap model tersebut memiliki latensi terukur. Percakapan tetap menggunakan model saat ini kecuali percakapan lain jelas-jelas menang. Dengan bobot lainnya, ia memilih model pertama di kolam.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Kapan harus digunakan** : Percakapan multi-turn di mana Anda ingin penyedia yang sama menangani permintaan tindak lanjut (misalnya, untuk cache, kontinuitas konteks, atau konsistensi harga).

**Alias** : `lkgp` (tanpa alias)

---

#### 6. `nadir` — pilihan model yang sadar cepat melalui Nadir

Setiap strategi di atas memberi peringkat pada kandidat berdasarkan telemetrinya masing-masing; tidak satupun dari mereka membaca permintaan tersebut. `nadir` mengirimkan giliran pengguna terakhir ditambah id model kumpulan ke keputusan [Nadir](https://getnadir.com) API (`POST /v1/bucket`) dan mengarahkan ke model yang dipilih Nadir dari menu itu (`simple` → model berkemampuan termurah, `complex` → yang terdepan). Koneksi yang melayani model tersebut masih dipilih oleh `rules`, jadi kuota, kesehatan, dan biaya tetap menentukan akun mana.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` dan `OMNIROUTE_NADIR_BASE_URL` adalah env fallback untuk dua string. `baseUrl` hanya diperlukan untuk Nadir yang dihosting sendiri ( `/v1` tambahan dapat ditoleransi). Panggilan tanpa kunci masuk ke tingkat anonim Nadir, yang tarifnya dibatasi per IP. Dengan kunci ( [buat satu](https://app.getnadir.com/dashboard/api-keys) ), setiap keputusan dicatat ke dasbor Nadir Anda dan dihitung sebagai permintaan Nadir: 50 permintaan pertama dalam sebulan gratis, kemudian setiap keputusan menarik biaya per permintaan dari saldo prabayar ( [harga saat ini](https://getnadir.com/pricing) ). Pada saldo kosong Nadir menjawab HTTP 402, baris log membawa alasan `balance_empty`, dan rute kombo dengan `rules` hingga Anda mengisi ulang. Penyiapan dan verifikasi lengkap: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Yang tersisa dari kotak: teks pesan pengguna terakhir (16 ribu karakter pertama), id model kandidat, dan tag saluran `source: "omniroute"`. Tidak ada perintah sistem, riwayat, alat, atau header.

Perilaku kegagalan adalah fail-open: batas waktu (default 2000 ms), non-2xx, host yang tidak dapat dijangkau, respons yang salah format, atau pilihan di luar kumpulan menentukan keputusan `rules` dan alasannya diawali `NadirStrategy: fallback (…)`. Setelah panggilan gagal, strategi akan melewati jaringan selama 30 detik, sehingga pemadaman memerlukan satu waktu tunggu per 30 detik, bukan satu waktu tunggu per permintaan; setelah 401, 402 atau 403 (kunci buruk atau saldo kosong) menunggu 5 menit. Peristiwa perutean melaporkan `strategy: "nadir"` hanya ketika Nadir benar-benar membuat pilihan.

**Kapan harus digunakan** : lalu lintas dengan tingkat kesulitan campuran pada kumpulan yang mencakup tingkatan model (model kecil, menengah, dan terdepan), dengan selalu-batas depan adalah biaya yang ingin Anda potong.

**Alias** : `nadir` (tanpa alias)

---

#### 7. `decision` — pluggable penentu memilih model

`decision` bertanya a** penentu** model mana dalam kumpulan yang sesuai dengan permintaan, lalu persempit kumpulan ke model tersebut dan biarkan `rules` memilih koneksi (kuota, kesehatan, dan biaya tetap memilih akun). Pengambil keputusan diatur dalam blok keputusan kombo — `config.decision` ketika kenop router berada di bagian atas `config` (apa yang ditulis dasbor), atau `config.auto.decision` di sebelah `config.auto.routerStrategy`:

| `decider`     | Siapa yang menjawab                                                                                                           | Kebutuhan                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe Sistem Satu (`POST https://api.typesafe.ai/v1/systemone`), model default `jev-latest`                                | koneksi `typesafe` atau kunci env              |
| `http`        | penentu Anda sendiri di `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) atau `"openai-chat"` (penyelesaian obrolan) | `baseUrl` + `model`; kunci opsional            |
| `combo-model` | salah satu model penyedia Anda, dipanggil dalam proses seperti juri fusi                                                      | `model` sebagai `provider/model` (tanpa kombo) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Bidang (divalidasi oleh skema ketat saat menyimpan dan lagi pada waktu permintaan):

- `decider` — `systemone`, `http` atau `combo-model`.
- `model` — TypeSafe model, model keputusan di URL Anda, atau `provider/model` panggilan model kombo (hingga 200 karakter).
- `baseUrl` — `http` saja: `http(s)` URL hingga 500 karakter, tanpa kredensial, kueri, atau fragmen. URL yang menunjuk ke OmniRoute ini (loopback + `PORT`) ditolak.
- `wire` — `http` saja: `systemone` (default) atau `openai-chat`.
- `connectionId` — koneksi tersimpan yang kuncinya digunakan (hanya di dalam koneksi yang diizinkan dari kunci API pemanggil). Tanpanya, `systemone` membaca koneksi `typesafe` dan setiap penentu jaringan kembali ke `OMNIROUTE_DECISION_API_KEY`. Tidak ada bidang `apiKey` : kunci tidak pernah disimpan dalam kombo.
- `timeoutMs` — bilangan bulat, 100–5000, default 2000.
- `minConfidence` — 0–1; jawaban dengan keyakinan lebih rendah kembali ke `rules` (pengambil keputusan yang melaporkan tidak ada keyakinan dihitung sebagai 0).
- `descriptions` — hingga 50 entri (kunci hingga 300, teks hingga 1000 karakter), dikunci berdasarkan id model atau `provider/model`; entri yang tidak disetel mendapatkan deskripsi peringkat biaya yang dihasilkan.

**Bendera.** `COMBO_DECISION_ROUTER_ENABLED` (default `false`) gerbang setiap penentu. Saat tidak aktif, kombo `decision` tidak membaca kredensial, tidak membuat panggilan, dan merutekan dengan `rules`; log mengatakan `fallback (disabled)`. Kunci yang disimpan saja tidak pernah menyalakannya. Kombo tanpa blok keputusan tidak terpengaruh sama sekali.

**Apa yang keluar dari kotak itu.** Hanya teks pesan pengguna terakhir (hingga 8000 karakter; chat/Claude `messages` atau Responses `input`) dan menu id model beserta deskripsinya. Jangan pernah meminta sistem, Responses `instructions`, alat, riwayat, header, atau data akun. Panggilan jaringan melewati penjaga keluar penyedia tanpa percobaan ulang, tanpa pengalihan, dan batas respons 64 KB. Panggilan `combo-model` bersifat non-streaming, bebas alat, `temperature: 0`, dengan anggaran 256 token; keputusan yang dimulai di dalam panggilan keputusan ditolak.

**Perilaku kegagalan** adalah kegagalan terbuka: kegagalan apa pun ditentukan oleh keputusan `rules`, dan alasannya berbunyi `decision(<decider>): fallback (<reason>)`, dengan `<reason>` salah satu dari `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` atau `no_user_text`. Setelah batas waktu, kesalahan HTTP, atau kesalahan jaringan, titik akhir dilewati selama 30 detik. Pilihan yang berhasil berbunyi `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Tidak ada URL, key, prompt atau upstream body yang mencapai log.

Pembuat kombo menampilkan bidang ini ketika strategi router adalah `decision`, dengan deskripsi yang dihasilkan sebagai placeholder dan a** Keputusan tes** tombol yang memanggil `POST /api/combos/decision-preview` satu kali dengan pengaturan yang belum disimpan (bendera yang sama).

**Kapan harus digunakan** : lalu lintas dengan tingkat kesulitan campuran yang Anda inginkan agar tingkatannya dipilih per permintaan oleh pengklasifikasi yang Anda pilih, bukan oleh Nadir secara khusus.

**Alias** : `decision` (tanpa alias)

---

### Strategi router khusus

Anda dapat mendaftarkan implementasi `RouterStrategy` Anda sendiri melalui API publik :

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Kemudian gunakan:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Panduan pemilihan strategi router

| Kasus penggunaan          | Strategi    | Alasan                                          |
| ------------------------- | ----------- | ----------------------------------------------- |
| Beban kerja yang seimbang | `rules`     | — default mempertimbangkan semua faktor         |
| Minimalkan biaya          | `cost`      | Selalu memilih yang termurah                    |
| Minimalkan latensi        | `latency`   | Memilih penyedia tercepat yang dapat diandalkan |
| SLOs yang ketat           | `sla-aware` | Filter berdasarkan ambang batas p95/error/cost  |
| Obrolan multi-putaran     | `lkgp`      | Kelengketan sesi                                |
| Kesulitan campuran        | `nadir`     | Memilih tingkat model per prompt                |
| Pengklasifikasi sendiri   | `decision`  | Penentu Anda memilih modelnya                   |

Bidang yang sadar SLA:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Kesesuaian Tugas

Lebih dari 30 model dinilai pada 6 jenis tugas (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Mendukung pola wildcard (misalnya, `*-coder` → skor coding tinggi).

## Rekap Varian Otomatis

`AutoVariant` di `autoPrefix.ts` menyatakan** 7 nilai** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together dengan `auto` kosong (ditangani oleh `parseAutoPrefix()` sebagai `variant: undefined`) dan dua lapisan datar `auto/subscription` dan `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` di `builtinCatalog.ts`), ada** 10 model datar IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Selain itu, komposisi `auto/<category>[:<tier>]` dan [`auto/<family>[:<tier>]`](#model-families-and-tiers) serta alias `auto/best-*` / `auto/pro-*` di `builtinCatalog.ts` juga terselesaikan.

## Bagaimana tier digunakan dalam Auto-Combo

Fungsi penilaian 16 faktor (`open-sse/services/autoCombo/scoring.ts`) memperlakukan keanggotaan tier sebagai dua sinyal: `tierPriority` (0.0476) dan `tierAffinity` (0.0476). Lihat [tabel faktor penilaian](#how-it-works-persisted-auto-combos) kanonis di atas untuk kumpulan lengkap `DEFAULT_WEIGHTS` — penggantian per paket (ship-fast/cost-saver/quality-first/offline-friendly) tercantum dalam tabel "Profil bobot per paket".

Tier saja **tidak** memaksa Tier 1 untuk menjadi yang pertama — jika latensi Tier 1 buruk atau perbandingan biaya dengan kualitas tidak optimal, Tier 2 akan menang. Untuk memaksakan urutan tier, gunakan strategi combo `priority` dan susun penyedia berdasarkan tier.

Untuk sangat mengutamakan Tier 1 (langganan), tingkatkan bobot `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Lihat [`docs/guides/TIERS.md`](../guides/TIERS.md) untuk definisi tier dan klasifikasi penyedia.

## Pengujian & Cakupan

### Matriks keputusan perutean deterministik (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` membuktikan peruteannya** keputusan** strategi publik yang dicakupnya secara end-to-end melalui jalur kombo nyata dengan hulu yang dicontoh. Cakupan meliputi:

- 18 dari 22 strategi `ROUTING_STRATEGY_VALUES` publik (terurut, tertimbang, biaya, konteks, fusi,…); `quota-weighted`, `cache-optimized`, `pipeline` dan `jev` tidak dijalankan oleh matriks dan mengandalkan pengujian unitnya sendiri.
- `quota-share` (internal) end-to-end: DRR fairness deprioritisasi saturasi + melalui jahitan `selectQuotaShareTarget` yang sebenarnya (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` cakupan serah terima universal di setiap jumlah target.

Suite ini berjalan di CI ( pekerjaan `test:integration` ) dengan `--test-concurrency=1` dan `--test-force-exit` sehingga bersifat deterministik dan tidak memerlukan kredensial langsung.

### Asap langsung yang terjaga keamanannya (NOT di CI — penyedia nyata)

| Memerintah                             | Apa fungsinya                                                                         |
| :------------------------------------- | :------------------------------------------------------------------------------------ |
| `npm run test:combo:live`              | Perutean nyata dalam proses dengan `RUN_COMBO_LIVE=1`; memotret OmniRoute DB langsung |
| `npm run test:combo:live:vps`          | HTTP panggilan terhadap server OmniRoute langsung (atur `COMBO_LIVE_BASE_URL`)        |
| `npm run test:combo:live:vps:failover` | Sama halnya dengan skenario failover yang disengaja                                   |

Tes asap ini menggunakan jalur kabel sebenarnya (penyelesaian kombo → penyedia → ). Mereka sengaja dikecualikan dari CI karena memerlukan kredensial langsung dan akses VPS.

---

## File

| Mengajukan                                                | Tujuan                                                                                                                       |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Fungsi penilaian 16 faktor, `DEFAULT_WEIGHTS`, norma kumpulan                                                                |
| `open-sse/services/autoCombo/taskFitness.ts`              | Pencarian kebugaran tugas model ×                                                                                            |
| `open-sse/services/autoCombo/engine.ts`                   | Logika seleksi, bandit, batasan anggaran                                                                                     |
| `open-sse/services/autoCombo/selfHealing.ts`              | Pengecualian, penyelidikan, mode insiden                                                                                     |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profil bobot (pengiriman cepat, hemat biaya, mengutamakan kualitas, ramah offline, mengutamakan keandalan, mode kekacauan) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | parser awalan `auto/` + 6 varian                                                                                             |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Membangun `AutoComboConfig` dalam memori dari koneksi langsung                                                               |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Uji kait untuk mengejek registri penyedia                                                                                    |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategi)                                                                                      |
| `src/sse/handlers/chat.ts`                                | Integrasi: hubungan pendek awalan otomatis                                                                                   |
