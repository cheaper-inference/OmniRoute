# Account-Ban / Banned-Keyword Detection (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute mengimbas respons ralat huluan untuk mendapatkan isyarat yang menunjukkan pembekal** akaun mati secara kekal** (digantung / dinyahaktifkan / ToS-dilarang) dan, apabila dipadankan, mengalihkan sambungan itu ke a** keadaan terminal `banned`** jadi ia tidak lagi dipilih untuk permintaan. Ini adalah apa yang** Tetapan → Ketahanan → Kata Kunci Diharamkan** konfigurasi kad tetapan ("Kata kunci tambahan yang mencetuskan pengesanan larangan akaun kekal. Kata kunci terbina dalam sentiasa digunakan.").

Halaman ini mendokumenkan senarai terbina dalam, aliran pengesanan, skopnya, cara menambah kata kunci tersuai dengan selamat dan cara memulihkan sambungan yang dibenderakan. Keadaan terminal itu sendiri adalah sebahagian daripada model ketahanan — lihat [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Keadaan terminal").

**Sumber kebenaran:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), tambah `open-sse/services/errorClassifier.ts` untuk kelas pengesahan bukan terminal (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) dan untuk cawangan 403 yang menggunakannya.

## Kata kunci terbina dalam

7 subrentetan ini sentiasa digunakan (tidak peka huruf besar-kecil), tanpa mengira sebarang senarai tersuai:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Senarai ini berkembang apabila penyedia menukar perkataan larangan mereka. Salinan yang berwibawa ialah `ACCOUNT_DEACTIVATED_SIGNALS` dalam `open-sse/services/accountFallback.ts`; layan blok di atas sebagai syot kilat.

### Bukan larangan: gesaan pengesahan yang boleh diambil tindakan oleh pengendali

`verify your account to continue`** dulu** dalam senarai di atas. Ia bukan isyarat larangan dan kini tinggal dalam `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, yang mengklasifikasikan sebagai `PROJECT_ROUTE_ERROR` boleh pulih dan bukannya menamatkan sambungan.

Google Cloud Code / Antigravity mengembalikannya sebagai `403 VALIDATION_REQUIRED`. Ia adalah** sementara dan berlaku pada akaun yang sihat dan mempunyai kuota penuh** — diukur pada penggunaan langsung (2026-09-25, `proxy_logs`): satu sambungan Antigravity mengembalikan 33 daripada 403s ini dalam masa 10 minit dan kekal `active`, manakala sambungan adik-beradik yang memegang 100 % daripada kuotanya pada semua 17 tingkap telah diharamkan secara kekal oleh** bujang** satu. Satu-satunya perbezaan ialah percubaan mana yang dilayan.

Perbezaan itu penting kerana padanan terminal ialah `permanent: true` (tenang 1 tahun, tidak akan pulih secara automatik), manakala pengendali mengosongkan gesaan pengesahan dalam penyemak imbas. Mengekalkan frasa dalam senarai larangan juga menjadikan cawangan kod awan 403 yang boleh dipulihkan dalam `classifyProviderError` tidak dapat dicapai untuk perkataan ini, kerana `accountDeactivated` dinilai pertama — jadi pemulihan laluan projek yang ditambahkan untuk Gemini Code Assist dalam [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) dan [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) tidak dapat dijalankan.

Tiga bersebelahan,** berasingan** jadual isyarat adalah _bukan_ sebahagian daripada pengesanan kata kunci yang dilarang:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota habis (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** bukan terminal** ; penyegaran token boleh pulih.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** bukan terminal** ; pengendali perlu mengesahkan semula akaun huluan. Tinggal di `open-sse/services/errorClassifier.ts` (dua yang lain tinggal di `accountFallback.ts`). Lihat bahagian di atas.

Nota: frasa sementara biasa seperti**`rate limit`** / `429` dikendalikan oleh laluan kadar-had / penyejukan sambungan dan adalah** bukan** isyarat larangan.

## Aliran pengesanan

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

- Perlawanan ialah a** subrentetan tidak peka huruf besar-besaran** cari pada jawapan** badan** (`isAccountDeactivated`, `accountFallback.ts`).
- A** terbina dalam** kata kunci dikira hanya dalam perkataan penyedia sendiri. Halaman HTML datang daripada proksi atau CDN di hadapan penyedia, jadi ia bukan keputusan. Kata kunci yang ralat hanya diulang antara petikan (`Unknown value: '...'`) juga bukan satu.** Adat** kata kunci tidak mempunyai pengecualian.
- Penamatan `banned` kekal menyala pada badan isyarat terlarang pada mana-mana status HTTP** kecuali 408, 429 dan 5xx** (status sementara yang hanya memetik frasa larangan bukan larangan), melalui `markAccountUnavailable` → `checkFallbackError`. Semakin sempit**`deactivated`** label ditulis oleh laluan `chatCore.ts` sebaris pada**HTTP 401 / 403** (dikelaskan melalui `classifyProviderError` → `ACCOUNT_DEACTIVATED`) apabila sambungan tidak mempunyai kekunci API ganti dan tetapan di atas mematikannya. Dengan tetapan dimatikan, atau di luar skopnya, laluan itu menulis `banned` dan meninggalkan `isActive` sebagaimana adanya. Perhatikan laluan `markAccountUnavailable()` menulis status terminal _different_ —**`expired`** — untuk isyarat `ACCOUNT_DEACTIVATED` yang sama (melalui `resolveTerminalConnectionStatus`), jadi larangan yang sama boleh muncul sebagai `deactivated` atau `expired` bergantung pada laluan yang mengendalikan respons. (Komen kod lama mengatakan "apabila badan 401 mengandungi rentetan ini" — yang mengecilkan tingkah laku semasa.)
- Sambungan `banned` dikecualikan daripada pemilihan di mana-mana status terminal ditapis (`isTerminalConnectionStatus`, kombo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Skop — penyedia mana yang diimbas

**Semua pembekal.** Semakan dijalankan dalam saluran paip pengendalian ralat generik bahawa setiap permintaan huluan yang gagal mengalir melalui — ia adalah** bukan** berpagar kepada pengikis OAuth/subscription. Keadaan terminal yang terhasil ialah per** sambungan** , bukan setiap pembekal.

Yang berkata, _strings_ terbina dalam berorientasikan kepada penyedia subscription/OAuth dengan risiko larangan sebenar (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Pembekal kunci API hanya akan menghalang pengesan jika badan ralatnya benar-benar mengandungi salah satu subrentetan.

`autoDisableBannedScope` (`all` | `subscription`, `all` lalai ) mengawal sama ada padanan juga menterbalikkan `isActive=false`. `subscription` bermaksud tempat duduk gaya log masuk (langganan berbayar dan akaun percuma, termasuk sesi kuki web). Ia masih merekodkan `testStatus=banned` untuk kunci API prabayar tetapi meninggalkannya dalam kumpulan penghalaan. Reka bentuk yang tahan lama adalah penggantian setiap pembekal dan setiap akaun; enum global adalah potongan pertama.

Dengan `autoDisableBannedAccounts` dimatikan (lalai), atau di luar skop, akaun yang ditolak mengekalkan `isActive=true`. Ia masih tidak mendapat trafik, kerana status `banned` sahaja mengecualikannya daripada pemilihan, dan ujian kelayakan-kesihatan berkala melangkaunya: ujian kelayakan yang lulus tidak membuktikan bahawa pihak huluan menarik balik penolakan itu. Pekerjaan latar belakang yang memanggil huluan sendiri (penyegerakan model, pemeriksaan kesihatan model, ping kuota dan wakeup, set semula kredit, daftar masuk harian) melangkau akaun `banned` juga. Muat semula token, ujian sambungan yang gagal atau cooldown baharu tidak menggantikan status `banned` akaun yang dibiarkan hidup.

## Kata kunci tersuai larangan

Tambah atau alih keluar kata kunci dalam** Tetapan → Ketahanan → Kata Kunci Diharamkan** (berkekalan sebagai tetapan `customBannedSignals` global melalui `PATCH /api/settings`). Mereka adalah** ditambah kepada** senarai terbina dalam — tidak pernah menggantikan — dan hot-reload semasa simpan (dan pada permulaan) melalui `setCustomBannedSignals()`. Setiap kata kunci dihadkan pada 200 aksara; tiada had panjang tatasusunan.

**⚠ Risiko positif palsu — pilih frasa tertentu.** Pengesanan ialah padanan subrentetan mentah pada keseluruhan badan tindak balas dan padanan adalah** kekal** (Bertenang 1 tahun, pemulihan manual). Kata kunci yang luas boleh melarang sambungan yang sihat sempurna:

- **buruk:** `quota`, `limit`, `error`, `denied` — muncul dalam banyak ralat sementara.
- **baik:** ayat larangan penuh, cth `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Pilih frasa tidak jelas terpanjang yang dikembalikan oleh pembekal pada larangan sebenar. Apabila ragu-ragu, tonton `lastError` sambungan dahulu, kemudian tambahkan perkataan yang tepat.

## Memulihkan sambungan yang dibenderakan

Terminal `banned` / `deactivated` negeri** tidak pernah pulih secara automatik** (mereka dikecualikan daripada tanda pemulihan proaktif — hanya tempoh tunggu `unavailable` pulih sendiri). Pengendali mesti mengosongkannya dengan jelas:

1. **Uji semula sambungan** — papan pemuka** Ujian** tindakan (`POST /api/providers/{id}/test`); siasatan yang berjaya menetapkan semula `testStatus` kepada `active` dan mengosongkan medan ralat.
2. **Sahkan semula / edit kelayakan** — untuk pembekal OAuth, log masuk semula; untuk pembekal kunci API, simpan kunci baharu. Pembekal laluan create/import menetapkan `isActive = true`. Muat semula token sahaja tidak mengosongkan akaun yang dibiarkan hidup.
3. **Dayakan semula sambungan** — jika auto lumpuhkan tetapkan `isActive = false` (skop `all`, atau `subscription` untuk sambungan OAuth/cookie/session ), togolnya semula selepas membetulkan akaun. Jika akaun dibiarkan hidup, togol pada matikan dan hidupkan semula. Walau apa pun, ujian kelayakan berkala seterusnya boleh mengosongkan status, kecuali pada akaun Pengekodan Kimi, yang penolakannya tiada ujian sambungan diselesaikan.

Tiada butang "kosongkan bendera larangan" yang berasingan — pemulihan ujian semula, pengesahan semula atau dayakan semula, sepadan dengan peraturan keadaan terminal am dalam [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Pengasingan pemeriksaan (uji semua model)

**Kegagalan berpunca daripada pemeriksaan** (penghantaran uji semua
model / semakan kesihatan yang dilaksanakan dalam `runAsProbe`) tidak sekali-kali
mengalih keluar sambungan daripada kumpulan (#9817): kegagalan itu
**direkodkan untuk keterlihatan** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`) tetapi melangkau **setiap** perubahan penghalaan — tempoh
bertenang, status terminal (`banned` / `deactivated` / `credits_exhausted`),
penguncian bagi setiap model, pemutus litar penyedia, cache kuota 5 minit, muat
semula token OAuth dan penyahdayaan automatik. Hanya kegagalan pada laluan
permintaan sebenar akan menyahaktifkan sambungan. Ralat yang direkodkan itulah
yang menjadikan akaun bertanda kelihatan pada papan pemuka sementara akaun
tersebut terus menyediakan trafik.

Titik keputusan tunggal ialah `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), yang dirujuk oleh **setiap** tempat yang
boleh mengubah keadaan penghalaan akibat kegagalan berpunca daripada pemeriksaan:

- `markAccountUnavailable` (`auth.ts`) — rekod sahaja (teks mentah `lastError`,
  `lastErrorType`, `errorCode`, `lastErrorAt`; sengaja **tanpa**
  `backoffLevel`, yang akan mencetuskan penyusutan automatik semasa pemilihan dan
  memadamkan rekod)
- `maybeAutoDisableBannedAccount` — tiada penyahdayaan automatik
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (rekod sahaja,
  tiada terminal `credits_exhausted`), GEO_BLOCKED (tiada pengecualian 24 jam),
  MODEL_NOT_FOUND (tiada `lockModel`), pertukaran ganti penggiliran akaun codex
  429 (tiada `markCodexScopeRateLimited`, tiada `rate_limited_until` yang
  dikekalkan, tiada pengosongan afiniti sesi), `persistCodexQuotaState` (tiada
  penulisan keadaan kuota, tiada pembatalan cache), `recordKeyHealthStatus`
  (penggiliran kesihatan kunci tidak disentuh)
- Muat semula OAuth — kedua-dua muat semula proaktif dalam asas pelaksana
  (`base.ts` `execute()`, tiada penggiliran token muat semula digunakan) dan
  laluan reaktif 401/403 dalam `chatCore` (tiada penyahaktifan `expired`)
- `chat.ts` — pemutus litar penyedia dan cache kuota 5 minit
  (`markAccountExhaustedFrom429`) tidak pernah dijejaskan

Ralat yang direkodkan itulah yang menjadikan akaun bertanda kelihatan pada papan
pemuka sementara akaun tersebut terus menyediakan trafik. Nota: rekod
pemeriksaan menyimpan teks ralat **mentah** (tanpa dipotong), tidak seperti
pemotongan `slice(0,100)` pada laluan sebenar.

Pengendali yang menggunakan uji semua sebagai alat penyelenggaraan boleh
memulihkan tingkah laku terdahulu (pemeriksaan dikira sebagai penjanaan sebenar)
melalui salah satu cara berikut:

- tetapan `probeCanDisable` (`POST /api/settings` dengan
  `{"probeCanDisable": true}`, atau edit DB `key_value` secara langsung), atau
- bendera ciri **`PROBE_CAN_DISABLE=true`** (penggantian env atau DB; mengatasi
  tetapan).

Selamat gagal: jika carian bendera atau tetapan menimbulkan ralat, pengasingan
kekal AKTIF.

## Fail sumber

| Perkara                                 | Fail                                                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Jadual isyarat + pemadanan              | `open-sse/services/accountFallback.ts`                                                                        |
| Penamatan / pengekalan                  | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Skop nyahdaya automatik                 | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Pengelasan sebaris                      | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Pengecualian pemulihan keadaan terminal | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Pemuatan masa jalan kata kunci tersuai  | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI tetapan                              | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
