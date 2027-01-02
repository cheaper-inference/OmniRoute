# Account-Ban / Banned-Keyword Detection (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute memindai respons kesalahan hulu untuk mencari sinyal yang menunjukkan penyedia** akun mati permanen** (ditangguhkan / dinonaktifkan / dilarang ToS) dan, ketika cocok, memindahkan koneksi itu ke a** keadaan terminal `banned`** jadi tidak lagi dipilih untuk permintaan. Inilah yang** Pengaturan → Ketahanan → Kata Kunci yang Dilarang** konfigurasi kartu pengaturan ("Kata kunci tambahan yang memicu deteksi larangan akun permanen. Kata kunci bawaan selalu berlaku.").

Halaman ini mendokumentasikan daftar bawaan, alur deteksi, cakupannya, cara menambahkan kata kunci khusus dengan aman, dan cara memulihkan koneksi yang ditandai. Keadaan terminal itu sendiri merupakan bagian dari model ketahanan — lihat [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) (“Keadaan terminal”).

**Sumber kebenaran:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), ditambah `open-sse/services/errorClassifier.ts` untuk kelas verifikasi non-terminal (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) dan untuk cabang 403 yang menggunakannya.

## Kata kunci bawaan

7 substring ini selalu berlaku (tidak peka huruf besar-kecil), apa pun daftar khusus apa pun:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Daftar ini berkembang seiring penyedia mengubah kata-kata larangan mereka. Salinan resminya adalah `ACCOUNT_DEACTIVATED_SIGNALS` di `open-sse/services/accountFallback.ts`; perlakukan blok di atas sebagai snapshot.

### Bukan larangan: perintah verifikasi yang dapat ditindaklanjuti oleh operator

`verify your account to continue`** dulu** dalam daftar di atas. Ini bukan sinyal larangan dan sekarang ada di `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, yang diklasifikasikan sebagai `PROJECT_ROUTE_ERROR` yang dapat dipulihkan daripada terminalisasi koneksi.

Google Cloud Code / Antigravity mengembalikannya sebagai `403 VALIDATION_REQUIRED`. Dia** sementara dan mengaktifkan akun yang sehat dan memiliki kuota penuh** — diukur pada penerapan langsung (25-09-2026, `proxy_logs`): satu koneksi Antigravity mengembalikan 33 dari 403 ini dalam waktu 10 menit dan bertahan `active`, sementara koneksi saudara yang memegang 100 % kuotanya di 17 jendela diblokir secara permanen oleh a** lajang** satu. Satu-satunya perbedaan adalah upaya mana yang dilakukan.

Perbedaannya penting karena kecocokan terminal adalah `permanent: true` (cooldown 1 tahun, tidak pernah pulih secara otomatis), sedangkan operator menghapus perintah verifikasi di browser. Menyimpan frasa dalam daftar larangan juga membuat cabang kode cloud 403 yang dapat dipulihkan di `classifyProviderError` tidak dapat dijangkau untuk kata-kata ini, karena `accountDeactivated` dievaluasi terlebih dahulu — sehingga pemulihan rute proyek ditambahkan untuk Gemini Code Assist di [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) dan [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) tidak akan pernah bisa berjalan.

Tiga berdekatan,** memisahkan** tabel sinyal _bukan_ bagian dari deteksi kata kunci yang dilarang:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota habis (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** non-terminal** ; penyegaran token dapat pulih.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** non-terminal** ; operator harus memverifikasi ulang akun upstream. Tinggal di `open-sse/services/errorClassifier.ts` (dua lainnya tinggal di `accountFallback.ts`). Lihat bagian di atas.

Catatan: frasa sementara yang umum seperti**`rate limit`** / `429` ditangani oleh jalur batas kecepatan / pendinginan koneksi dan** bukan** sinyal larangan.

## Aliran deteksi

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Pertandingan tersebut adalah a** substring yang tidak peka huruf besar-kecil** mencari jawabannya** tubuh** (`isAccountDeactivated`, `accountFallback.ts`).
- A** bawaan** kata kunci hanya dihitung berdasarkan kata-kata penyedia itu sendiri. Halaman HTML berasal dari proxy atau CDN di depan penyedia, jadi ini bukan putusan. Kata kunci yang kesalahannya hanya berulang di antara tanda kutip (`Unknown value: '...'`) juga bukan kata kunci.** Kebiasaan** kata kunci tidak terkecuali.
- Terminalisasi `banned` permanen diaktifkan pada badan sinyal terlarang pada status HTTP apa pun** kecuali 408, 429 dan 5xx** (status sementara yang hanya mengutip frasa larangan bukan merupakan larangan), melalui `markAccountUnavailable` → `checkFallbackError`. Semakin sempit**`deactivated`** label ditulis dengan jalur `chatCore.ts` sebaris aktif**HTTP 401/403** (diklasifikasikan melalui `classifyProviderError` → `ACCOUNT_DEACTIVATED`) ketika koneksi tidak memiliki kunci API cadangan dan pengaturan di atas mematikannya. Dengan pengaturan yang tidak aktif, atau di luar cakupannya, jalur tersebut menulis `banned` dan membiarkan `isActive` apa adanya. Perhatikan jalur `markAccountUnavailable()` menulis status terminal _different_ —**`expired`** — untuk sinyal `ACCOUNT_DEACTIVATED` yang sama (melalui `resolveTerminalConnectionStatus`), sehingga larangan yang sama dapat muncul sebagai `deactivated` atau `expired` bergantung pada jalur mana yang menangani responsnya. (Komentar kode lama mengatakan "ketika badan 401 berisi string ini" — yang mengecilkan perilaku saat ini.)
- Koneksi `banned` dikecualikan dari pemilihan di mana pun status terminal difilter (`isTerminalConnectionStatus`, kombo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Cakupan — penyedia mana yang dipindai

**Semua penyedia.** Pemeriksaan berjalan di jalur penanganan kesalahan umum di mana setiap permintaan upstream yang gagal mengalir melalui —** bukan** berpagar ke pencakar OAuth/subscription. Status terminal yang dihasilkan adalah per** koneksi** , bukan per penyedia.

Meskipun demikian, _strings_ bawaan berorientasi pada penyedia subscription/OAuth dengan risiko larangan nyata (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Penyedia kunci API hanya akan membuat detektor tersandung jika badan kesalahannya benar-benar berisi salah satu substring.

`autoDisableBannedScope` (`all` | `subscription`, default `all`) mengontrol apakah kecocokan juga membalik `isActive=false`. `subscription` berarti kursi bergaya login (langganan berbayar dan akun gratis, termasuk sesi cookie web). Itu masih mencatat `testStatus=banned` untuk kunci API prabayar tetapi membiarkannya di kumpulan perutean. Desain yang tahan lama adalah penggantian per penyedia dan per akun; enum global adalah pemotongan pertama.

Dengan `autoDisableBannedAccounts` nonaktif (default), atau di luar cakupan, akun yang ditolak akan tetap mempertahankan `isActive=true`. Masih tidak mendapat lalu lintas, karena status `banned` saja mengecualikannya dari seleksi, dan uji kesehatan kredensial berkala melewatkannya: uji kredensial yang lulus tidak membuktikan bahwa upstream mencabut penolakan. Pekerjaan latar belakang yang memanggil upstream sendiri (sinkronisasi model, pemeriksaan kesehatan model, ping dan bangun kuota, setel ulang kredit, check-in harian) juga melewati akun `banned`. Penyegaran token, tes koneksi yang gagal, atau cooldown baru tidak menggantikan status `banned` dari akun yang dibiarkan aktif.

## Kata kunci terlarang khusus

Tambahkan atau hapus kata kunci di** Pengaturan → Ketahanan → Kata Kunci yang Dilarang** (bertahan sebagai pengaturan `customBannedSignals` global melalui `PATCH /api/settings`). Benar** ditambahkan ke** daftar bawaan — tidak pernah menjadi pengganti — dan hot-reload saat penyimpanan (dan saat startup) melalui `setCustomBannedSignals()`. Setiap kata kunci dibatasi hingga 200 karakter; tidak ada batasan panjang array.

**⚠ Risiko positif palsu — pilih frasa tertentu.** Deteksi adalah kecocokan substring mentah di seluruh isi respons, dan kecocokannya adalah** permanen** (Cooldown 1 tahun, pemulihan manual). Kata kunci yang luas dapat melarang koneksi yang sangat sehat:

- **Buruk:** `quota`, `limit`, `error`, `denied` — muncul dalam banyak kesalahan sementara.
- **Bagus:** kalimat larangan lengkap, misal `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Lebih suka frasa terpanjang yang tidak ambigu yang dikembalikan penyedia pada larangan nyata. Jika ragu, perhatikan `lastError` koneksinya terlebih dahulu, lalu tambahkan kata-kata yang tepat.

## Memulihkan koneksi yang ditandai

Status terminal `banned` / `deactivated`** tidak pernah pulih secara otomatis** (mereka dikecualikan dari centang pemulihan proaktif — hanya `unavailable` cooldown yang pulih dengan sendirinya). Operator harus menghapusnya secara eksplisit:

1. **Uji ulang koneksinya** — dasbor** Tes** tindakan (`POST /api/providers/{id}/test`); penyelidikan yang berhasil mengatur ulang `testStatus` ke `active` dan menghapus bidang kesalahan.
2. **Otentikasi ulang/edit kredensial** — untuk penyedia OAuth, masuk lagi; untuk penyedia kunci API, simpan kunci baru. Set rute penyedia create/import `isActive = true`. Penyegaran token saja tidak menghapus akun yang tersisa.
3. **Aktifkan kembali koneksi** — jika nonaktifkan otomatis set `isActive = false` (cakupan `all`, atau `subscription` untuk koneksi OAuth/cookie/session ), aktifkan kembali setelah memperbaiki akun. Jika akun dibiarkan aktif, nonaktifkan dan aktifkan kembali. Apa pun pilihannya, uji kredensial berkala berikutnya dapat menghapus statusnya, kecuali pada akun Kimi Coding, yang penolakannya tidak dapat diselesaikan oleh uji koneksi.

Tidak ada tombol "hapus tanda larangan" yang terpisah. Pemulihan — adalah pengujian ulang, autentikasi ulang, atau pengaktifan ulang, sesuai dengan aturan status terminal umum di [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolasi probe (model test-all)

**Kegagalan yang berasal dari probe** (dispatch model test-all / health-check yang
dijalankan di dalam `runAsProbe`) tidak pernah menghapus koneksi dari pool (#9817):
kegagalan tersebut **dicatat agar terlihat** (`last_error`, `last_error_type`,
`error_code`, `last_error_at`), tetapi melewati **setiap** mutasi routing — cooldown,
status terminal (`banned` / `deactivated` / `credits_exhausted`), penguncian per model,
circuit breaker provider, cache kuota 5 menit, refresh token OAuth, dan penonaktifan
otomatis. Hanya kegagalan pada jalur permintaan nyata yang melakukan penonaktifan.
Error yang dicatat membuat akun yang ditandai terlihat di dasbor sementara akun
tersebut tetap melayani traffic.

Titik keputusan tunggalnya adalah `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), yang digunakan oleh **setiap** bagian yang dapat
memutasi status routing akibat kegagalan yang berasal dari probe:

- `markAccountUnavailable` (`auth.ts`) — hanya mencatat (`lastError` berupa teks mentah,
  `lastErrorType`, `errorCode`, `lastErrorAt`; sengaja **tanpa**
  `backoffLevel`, yang dapat memicu peluruhan otomatis pada waktu pemilihan dan
  menghapus catatan tersebut)
- `maybeAutoDisableBannedAccount` — tanpa penonaktifan otomatis
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (hanya mencatat,
  tanpa status terminal `credits_exhausted`), GEO_BLOCKED (tanpa pengecualian 24 jam),
  MODEL_NOT_FOUND (tanpa `lockModel`), failover rotasi akun codex 429
  (tanpa `markCodexScopeRateLimited`, tanpa `rate_limited_until` yang disimpan, tanpa
  penghapusan afinitas sesi), `persistCodexQuotaState` (tanpa penulisan status kuota,
  tanpa invalidasi cache), `recordKeyHealthStatus` (rotator kesehatan kunci
  tidak disentuh)
- Refresh OAuth — baik refresh proaktif di basis executor
  (`base.ts` `execute()`, tanpa menghabiskan rotasi refresh-token) maupun jalur
  reaktif 401/403 di `chatCore` (tanpa penonaktifan `expired`)
- `chat.ts` — circuit breaker provider dan cache kuota 5 menit
  (`markAccountExhaustedFrom429`) tidak pernah diturunkan kondisinya

Error yang dicatat membuat akun yang ditandai terlihat di dasbor sementara akun
tersebut tetap melayani traffic. Catatan: catatan probe menyimpan teks error
**mentah** (tanpa pemotongan), berbeda dengan pemotongan `slice(0,100)` pada jalur
nyata.

Operator yang menggunakan test-all sebagai alat pemeliharaan dapat memulihkan
perilaku historis (probe dianggap sebagai generasi nyata) melalui salah satu cara
berikut:

- pengaturan `probeCanDisable` (`POST /api/settings` dengan
  `{"probeCanDisable": true}`, atau pengeditan DB `key_value` secara langsung), atau
- feature flag **`PROBE_CAN_DISABLE=true`** (override env atau DB; diprioritaskan di
  atas pengaturan).

Fail-safe: jika pencarian flag atau pengaturan memunculkan exception, isolasi tetap AKTIF.

## File sumber

| Aspek                                  | File                                                                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tabel sinyal + pencocokan              | `open-sse/services/accountFallback.ts`                                                                        |
| Finalisasi / persistensi               | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Cakupan penonaktifan otomatis          | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Klasifikasi inline                     | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Pengecualian pemulihan status terminal | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Pemuatan runtime kata kunci kustom     | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI pengaturan                          | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
