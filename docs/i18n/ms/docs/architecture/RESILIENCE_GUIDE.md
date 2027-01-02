# Resilience Guide (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute mempunyai tiga mekanisme ketahanan yang berbeza tetapi berkaitan. Masing-masing mempunyai skop dan tujuan yang berbeza. Pastikan ia berasingan apabila menyahpepijat gelagat penghalaan.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Sumber: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Keutamaan Env-vs-papan pemuka untuk togol daya tahan.** Ketahanan ikut serta menogol daripada persekitaran — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — hanya membekalkan _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean berterusan dalam `resilienceSettings` (Papan pemuka →** Tetapan → Ketahanan** / `PATCH /api/resilience`, disimpan dalam `key_value`) memenangi nilai env: normalisasi (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) mengekalkan boolean yang disimpan apabila wujud. Menetapkan env var kepada `true` pada penempatan di mana papan pemuka sudah menyimpan `false` oleh itu tidak mengubah apa-apa — flip togol masuk** Tetapan → Ketahanan** (atau kosongkan medan yang disimpan) sebaliknya.

## 1. Pemutus Litar Pembekal

**Skop:** keseluruhan pembekal (cth, `glm`, `openai`, `anthropic`).

**Tujuan:** berhenti menghantar trafik kepada pembekal yang berulang kali gagal pada tahap upstream/service.

**Pelaksanaan:**

- Kelas teras: `src/shared/utils/circuitBreaker.ts`
- Pendawaian: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Tetapkan semula API: `POST /api/resilience/reset`
- Pembungkus: `open-sse/services/accountFallback.ts`
- jadual DB : `domain_circuit_breakers`

**Negeri:**

- `CLOSED` — lalu lintas biasa dibenarkan
- trafik `DEGRADED` — masih dibenarkan, tetapi kegagalan pembekal yang tinggi sedang dijejaki; kembali kepada `CLOSED` pada kejayaan yang mencukupi, pada ujian sambungan yang sah, atau selepas penahanan `OPEN` paling lama untuk jenis kegagalan terakhir (nilai `cooldownByKind`, jika tidak `resetTimeout`, × `maxBackoffMultiplier`, sekurang-kurangnya satu cooldown) tanpa kegagalan baharu
- pembekal `OPEN` — disekat buat sementara waktu; penghalaan kombo melangkaunya
- tamat masa set semula `HALF_OPEN` — telah berlalu; permintaan siasatan dibenarkan

**Lalai boleh dikonfigurasikan (`open-sse/config/constants.ts`, terdedah dalam Papan Pemuka → Tetapan → Ketahanan):**

| Kelas     | Dihina pada | Dibuka pada  | Tetapkan semula tamat masa |
| --------- | ----------- | ------------ | -------------------------- |
| OAuth     | 5 kegagalan | 8 kegagalan  | 60an                       |
| kunci API | 7 kegagalan | 12 kegagalan | 30-an                      |

`degradationThreshold` mengawal apabila pembekal memasuki `DEGRADED`; `failureThreshold` mengawal apabila ia dibuka dan dilangkau. `PROVIDER_PROFILES.local` (2 kegagalan / 15s) ditakrifkan dalam `open-sse/config/constants.ts` tetapi** belum berwayar** : `getProviderCategory()` hanya mengembalikan `oauth` atau `apikey`, jadi penyedia tempatan menggunakan OAuth atau profil kunci API.

**Kod perjalanan:** hanya status peringkat pembekal `[408, 500, 502, 503, 504]`. Lakukan perjalanan NOT untuk ralat peringkat akaun (kebanyakan 401/403/429 — itu tergolong dalam cooldown atau lockout).

**Pemulihan malas:** apabila `OPEN` tamat tempoh, `getStatus()`, `canExecute()`, `getRetryAfterMs()` muat semula keadaan kepada `HALF_OPEN`. Bacaan yang sama (dan kegagalan seterusnya) mereputkan `DEGRADED` basi kembali ke `CLOSED`. Tiada pemasa latar belakang diperlukan.

---

### Ikut serta Penyejukan Penyedia global (pintu tetingkap)

Yang keempat,** ikut serta** lapisan (`PROVIDER_COOLDOWN_ENABLED`, lalai** dimatikan** ) menyimpan memori permintaan silang penyedia yang gagal dalam `open-sse/services/providerCooldownTracker.ts`, dirujuk oleh resolusi sasaran kombo supaya permintaan kombo berturut-turut berhenti menjalankan semula penyedia yang baru sahaja gagal. Entri peringkat pembekal menghormati pintu tetingkap `PROVIDER_PROFILES` :

| Profil    | perjalanan selepas (`providerFailureThreshold`) | dalam (`providerFailureWindowMs`) | sejuk untuk (`providerCooldownMs`) |
| --------- | ----------------------------------------------: | --------------------------------: | ---------------------------------: |
| OAuth     |                                            `10` |                           `15min` |                             `5min` |
| kunci API |                                            `15` |                           `30min` |                            `10min` |

Di bawah ambang pembekal adalah** bukan** dianggap penyejukan; kejayaan mengosongkan tingkap. Entri peringkat sambungan (`provider:connectionId`) menyimpan `minRetryCooldownMs → maxRetryCooldownMs` eksponen mundur. Mengatasi: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Pengawal regresi: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Cooldown Sambungan

**Skop:** pembekal tunggal connection/account/key.

**Tujuan:** langkau satu kekunci buruk sementara sambungan lain untuk pembekal yang sama terus berkhidmat.

**Pelaksanaan:**

- Tandakan tidak tersedia: `src/sse/services/auth.ts::markAccountUnavailable()`
- Pilihan: `getProviderCredentials*` dalam fail yang sama
- Calc Cooldown: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Tetapan: `src/lib/resilience/settings.ts`

**Medan setiap sambungan:**

- cap masa `rateLimitedUntil` — sehingga tempoh masa cooldown tamat
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- kaunter mundur eksponen `backoffLevel` —

**Cooldown lalai:**

- asas OAuth : 5s
- Pangkalan kunci API: 3s
- Kunci API 429: lebih suka teks tetapan semula `Retry-After` /reset headers/parseable huluan
- Berundur: `baseCooldownMs * 2 ** failureIndex`

**Kelewatan percubaan semula setiap pembekal.** Halaman butiran pembekal mempunyai a** Cuba semula kelewatan** pilih (Auto, 15s sehingga 1j). Ia menjimatkan `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, melalui `PATCH /api/resilience`). Apabila ralat had kadar tidak membawa petunjuk percubaan semula huluan, nilai itu menggantikan backoff berskala untuk pembekal dan menetapkan semula `backoffLevel` kepada 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Keutamaan untuk ralat terhad kadar, tertinggi dahulu: pembayang cuba semula huluan, kemudian `providerSpecificData.rotationOverrides.rateLimitResetSeconds` per sambungan , kemudian kelewatan percubaan semula setiap pembekal, kemudian env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, kemudian mundur berskala. Auto mengalih keluar medan. Ia hanya mempengaruhi sebab had kadar, tidak pernah pada keadaan terminal.

**Siling `Retry-After` dalaman setiap pembekal.** `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` pilihan (integer, 1–2592000, `PATCH /api/resilience`, kosong secara lalai) mengehadkan tunggu dalaman NEW yang datang daripada pengepala `Retry-After` hulu: penyejukan connection/model dalam `checkFallbackError()`, tunggu dalaman dibaca oleh laluan ralat penstriman dan bukan penstriman (`internalRetryAfterMs`), jeda kesihatan kunci dan penyejukan putaran Codex Ia menyelesaikan ke dalam profil berkesan sebagai `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Peraturan:

- Hanya menunggu yang dibuat selepas tetapan disimpan dihadkan; cooldown yang telah disimpan tamat tempoh pada masa asalnya.
- Dengan set siling, `Retry-After` dibaca dengan ketat: saat keseluruhan positif atau tarikh HTTP akan datang. `60junk`, `-1`, `0`, `1.5` dan tarikh luput dibuang, dan `X-RateLimit-Reset` yang sah kemudiannya masih terpakai dengan tempoh asalnya (ia tidak pernah dihadkan).
- Cooldown peraturan eksplisit, laluan kuota harian (TPD), mingguan dan sesi, pembayang badan/`RetryInfo` dan penyataan semula get laluan sintetik mengekalkan tarikh akhir mereka sendiri.
- `Retry-After` yang dihantar semula kepada pelanggan tidak dihadkan oleh tetapan ini, dengan atau tanpa nilai, dalam ralat penstriman dan bukan penstriman: ia kekal sebagai huluan menghantarnya, tertakluk hanya kepada `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Pembekal tanpa nilai mengekalkan tingkah laku sebelumnya dengan tepat. Tiada bendera ciri.

**Pengawal kumpulan anti-gemuruh:** menghalang kegagalan serentak daripada memanjangkan masa bertenang atau menambah `backoffLevel` dua kali ganda .

**429s had concurrency tidak memanjat tangga belakang.** `429` yang badannya melaporkan had serentak ("terlalu banyak permintaan serentak", "had serentak", "had permintaan selari", GLM `并发数过高`) bermakna akaun itu sihat tetapi sibuk. `checkFallbackError()` mengembalikan sebab `concurrency_limited`: gagal ke sambungan seterusnya sekarang, sejukkan sambungan ini untuk `CONCURRENCY_LIMIT_COOLDOWN_MS` tetap (1s) atau pembayang cuba semula huluan, pastikan `backoffLevel` tidak berubah dan tetapkan `skipProviderBreaker`. Badan kuota eksplisit masih menang, jadi badan yang juga sepadan dengan corak kuota kekal sebagai keputusan kuota. Pengesanan: `looksLikeConcurrencyLimit()` dalam `src/shared/utils/classify429.ts`; keputusan: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` pemutus ) tidak berubah dan masih membaca `rate_limit` untuk badan ini.

**Gerai kandungan strim tidak menyejukkan akaun.** Apabila badan pemantau gerai kandungan (`open-sse/utils/streamHandler.ts`) menyerah pada strim yang tidak menghantar keluaran model dalam masa, `markAccountUnavailable()` merekodkan ralat pada sambungan tetapi tidak menetapkan tempoh bertenang: gerai milik permintaan itu, selalunya pusingan penaakulan yang panjang tanpa keluaran lagi. Operator boleh ikut serta semula dengan `resilienceSettings.streamStallCooldown.enabled` (lalai `false`).

**Isyarat kependaman ikut serta untuk pemilihan akaun `p2c`.** Setiap percubaan yang dihantar merekodkan masa ke bait pertama dan hasil setiap sambungan (dan setiap model + sambungan) dalam tetingkap rolling dalam memori: 20 sampel terakhir dalam masa 15 minit (`open-sse/services/connectionLatencyTracker.ts`, direkodkan daripada `safeLogEvents()` dalam `src/sse/handlers/chatHelpers.ts`). Apabila `resilienceSettings.p2cLatency.weight` berada di atas `0` (julat 0-20, `0` lalai = dimatikan), `compareP2CConnections()` dalam `src/sse/services/auth.ts` menambah sehingga `weight` mata kepada setiap calon pasangan. Separuh daripada itu datang daripada kependaman sebagai nisbah kepada calon yang lebih pantas (dua kali lebih perlahan mengambil separuh penuh) dan separuh daripada kadar ralat rolling. Istilah ini hanya terpakai apabila kedua-dua calon mempunyai sekurang-kurangnya 3 sampel, jadi akaun baharu tidak dikenakan penalti dan silingnya kekal di bawah penalti yang disekat kuota dan kehabisan kuota. Peraturan itu bermakna akaun yang perlahan terus memenangi hubungan dengan akaun yang belum pernah dicuba, jadi akaun yang belum dicuba tidak pernah mendapat sampel pertamanya. `p2cLatency.oneSidedFloorMs` (julat 0-600000, lalai `0` = dimatikan) mengikut serta dalam perbandingan berat sebelah: apabila hanya seorang calon mempunyai 3 sampel, ia mengambil penalti kependaman jika purata TTFB berada di atas lantai, diukur dengan lantai (dua kali tingkat mengambil separuh penuh), ditambah separuh kadar ralatnya. Calon yang tidak dicuba tidak pernah dihukum. Ia tidak menambah litar sendiri: akaun yang gagal masih dikendalikan oleh lapisan cooldown, lockout dan pemutus. Tetapkannya dengan `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, atau `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` untuk menambah lantai sebelah.

**Bingkai penaakulan memulakan semula belanjawan gerai kandungan.** Model penaakulan boleh berfikir selama beberapa minit sebelum token pertama yang boleh dilihat: Claude menstrim bingkai `thinking_delta` yang teks pemikirannya mungkin kosong, dan Responses API menstrim satu demi satu item penaakulan. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) mengenali bingkai ini dan pengawas memulakan semula belanjawannya pada setiap bingkai dan bukannya membatalkan giliran. Mereka masih bukan keluaran model, jadi giliran yang berakhir dengan penaakulan sahaja masih dilaporkan sebagai kosong, dan giliran yang menghentikan penaakulan dan hanya menghantar degupan jantung masih membuat pemerhati.

Bingkai `reasoningContentEvent` binari Kiro dengan tandatangan tidak kosong mengekalkan aktiviti penaakulan ini melalui pelaksana sebagai delta `reasoning_content` kosong. Tandatangan tidak dimajukan. Metadata, bingkai tidak lengkap dan tandatangan kosong tidak memulakan semula belanjawan kandungan; tamat masa strim aktif bebas dan pembatalan pelanggan masih terpakai (`open-sse/executors/kiro/reasoning.ts`).

**Keadaan terminal ( cooldown NOT ):**

- `banned` — ditetapkan oleh pengesanan kata kunci terlarang / larangan akaun (lihat [BAN_DETECTION](../security/BAN_DETECTION.md) ). Penolakan setiap permintaan huluan (`request_rejected`, cth Anthropic OAuth 403 "Permintaan tidak dibenarkan") tidak sekali-kali menetapkannya: ia dikira setiap sambungan dan model dan mengeluarkan model itu daripada putaran dengan tempoh bertenang yang semakin meningkat dihadkan pada `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 jam) atau menyejukkan sambungan apabila tiada model diketahui — `open-sse/services/requestRejectedStreak.ts`
- `expired` (peralihan ke terminal selepas percubaan semula terhad — `EXPIRED_RETRY_MAX = 3` dengan — mundur eksponen supaya ralat OAuth sementara boleh sembuh sendiri sebelum akaun dinyahaktifkan secara kekal)
- `credits_exhausted`

Ini berterusan sehingga kelayakan berubah atau operator menetapkan semulanya. Jangan tulis ganti keadaan terminal dengan keadaan bertenang sementara.

**Pemulihan malas:** apabila `rateLimitedUntil` lepas, sambungan menjadi layak semula. Apabila berjaya digunakan, `clearAccountError()` mengosongkan semua medan ralat.

### Pilih keluar penyejukan setiap sambungan (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` memastikan sambungan boleh dialihkan melalui setiap kegagalan sementara. Ralat masih direkodkan (`lastError`, `errorCode`), tetapi:

- penyejukan berterusan tidak pernah melekat: `buildMergedConnectionUpdate()` dalam `src/lib/db/providers.ts` menjatuhkan `rateLimitedUntil` masa hadapan , `testStatus` sementara (`unavailable` / `rate_limited`) dan `backoffLevel` melalui `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), mana-mana penulis menghasilkannya; `setConnectionRateLimitUntil()` ialah no-op;
- membolehkan bendera mengosongkan apa yang telah berterusan, dan `clearCoolingForOptedOutConnections()` menyapu baris sedemikian pada permulaan;
- penguncian model (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldown, pemutus litar skop sambungan, penjejak cooldown kombo setiap sambungan, blok semafor akaun dan huluan pengurus had kadar menjeda semua membaca `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, cache 2s).

Keadaan terminal (`banned`, `expired`, `credits_exhausted`, `deactivated`) masih mengeluarkan sambungan, begitu juga dengan Claude "sekat penggunaan tambahan" spend guard (`lastErrorSource: "extra_usage"`), iaitu dasar pengendali dan bukannya penyejukan. Mekanisme seluruh pembekal (pemutus litar pembekal, tetingkap penyejukan pembekal) tidak terjejas.

### dinding penggunaan Claude OAuth : tetapan semula had sesi + lorong keutamaan rendah

**Skop:** satu sambungan langganan Claude (OAuth). Kedua-dua ciri adalah** ikut serta setiap sambungan** (Edit bahagian sambungan → Claude → `lowPriorityMode` / `autoLimitReset` dalam `providerSpecificData`, kedua-dua lalai dimatikan) dan cermin `/low-priority` Claude Code dan `/limit-reset` (kontrak wayar ditangkap daripada Claude Code 2.1.263).

**Pelaksanaan:**

- Klasifikasi tindak balas + mesin negeri: `open-sse/services/claudeLowPriority.ts`
- Tetapkan semula klien status/claim : `open-sse/services/claudeLimitReset.ts`
- Cangkuk pelaksana (suntikan pengepala + percubaan semula akaun sama): `open-sse/executors/base.ts::execute()`
- Kegigihan ikut serta: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Pencetus:** dinding penggunaan 5 jam — a `429` yang pengepalanya membawa `anthropic-ratelimit-unified-status: rejected` dan, apabila akaun itu layak, `anthropic-ratelimit-unified-slow-offer: treatment`. Tiada apa-apa dihantar sebelum dinding pertama itu 429; letusan 429 tanpa pengepala bersatu melalui laluan cooldown biasa.

**Lorong keutamaan rendah** (`lowPriorityMode`):

- Di dinding 429 pelaksana menerima tawaran dan segera mencuba semula** sama** akaun dengan `anthropic-usage-limit: slow`; lorong kekal aktif sehingga `anthropic-ratelimit-unified-reset` diumumkan (+ 60s grace) dan setiap permintaan dalam tetingkap itu membawa pengepala. 429 yang dipintas tidak pernah mencapai `handleChatCore`, jadi sambungannya adalah** bukan** dimasukkan ke dalam cooldown dan tidak dipusingkan.
- `anthropic-ratelimit-unified-slow-status` pada jawapan kemudian: `active` / `not_needed` kekalkan lorong; `slot_busy` (429) atau `529` tunggu `anthropic-ratelimit-unified-slow-retry-after` pelayan (lalai 20s, apit 5–600s, ± 30% jitter) dan cuba semula, dihadkan dengan `anthropic-ratelimit-unified-slow-max-wait` (lalai 20 min, apit 1 min–6 j) — melepasi lorong itu berakhir dan 10 minit sekatan penerimaan semula. Penantian juga dihadkan oleh apa yang tinggal daripada tamat masa permulaan huluan permintaan itu sendiri (`resolveFetchStartTimeout`, 10 min secara lalai) tolak margin 5 s: tanpa had itu, tunggu maks lalai 20 minit akan melebihi permintaan dan tidur akan dibatalkan pada pertengahan menunggu, muncul `TimeoutError` dan bukannya + `max_wait` yang anggun.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, peralihan tetingkap 5j, atau `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (yang menamatkannya sebagai `extra_usage` pada sebarang status, memandangkan lebihan berbayar kini meliputi dinding) tamatkan lorong; tindak balas kemudian mengalir ke laluan penyejukan biasa. `budget_exhausted` diingati sehingga ditetapkan semula bajet yang diumumkan (≤ 8 hari).
- Pemeriksaan dinding dijalankan selepas percubaan semula intra-terdorong 400 pelaksana sendiri (pengeditan konteks, pengapit thinking/effort, auto-pembelajaran param), jadi dinding 429 yang hanya muncul pada salah satu percubaan semula tersebut masih dipintas dan bukannya mencapai laluan bertenang.
- Keadaan berada dalam memori bagi setiap sambungan (mulakan semula memerlukan satu dinding tambahan 429 untuk menerima semula).

**Tetapan semula had sesi** (`autoLimitReset`, cuba sebelum lorong apabila kedua-duanya berada di):

- blok `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; apabila `arm: "reset"` dan `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` dengan `{ "program": "juniper_tide" }` (organisasi UUID daripada `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → permintaan itu dicuba semula pada kelajuan penuh (tiada pengepala perlahan). `already_used` / `not_offered` memoise `next_available_at` (lalai satu minggu); sebarang kegagalan berundur 15 minit. Tetapan semula adalah sekali seminggu dan masih dikira dalam had mingguan.

Pengawal regresi: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Gunakan tetapan semula bank secara automatik

**Skop:** sambungan langganan Codex dan Claude (OAuth).** Ikut serta** : tetapan `bankedResetAutoApply` dimatikan dan dalam mod `dry-run` secara lalai (Tetapan → AI → Gunakan tetapan semula bank secara automatik).

**Tujuan:** belanjakan tetapan semula yang dibankkan sendiri apabila akaun mencecah dinding penggunaan, bukannya menunggu pengendali menekan "Tebus" pada halaman Had Penyedia.

| Jenis kredit (`creditTypes`) | Apa yang ditebus                                  | Di mana ia berjalan                                                   |
| ---------------------------- | ------------------------------------------------- | --------------------------------------------------------------------- |
| `codexCredits`               | Codex menetapkan semula kredit                    | kerja latar belakang, setiap 60 saat                                  |
| `claudeCredits`              | geran dibankkan Claude ( kredit `GRANT` )         | kerja latar belakang, setiap 60 saat                                  |
| `claudeSessionReset`         | Claude tetapan semula had sesi mingguan (di atas) | laluan permintaan, melalui dasar yang sama seperti togol setiap akaun |

**Pelaksanaan:**

- Keputusan tulen (satu peraturan ditetapkan untuk kedua-dua laluan): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Kerja latar belakang: `src/lib/services/bankedResetAutoApply.ts` (bermula dalam `src/instrumentation-node.ts`)
- gerbang laluan permintaan Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, didaftarkan melalui `setClaudeLimitResetPolicy()` dalam `open-sse/services/claudeLimitReset.ts`
- Sejarah, topi dan webhook: `src/lib/usage/bankedResetAudit.ts`
- Sejarah API: `GET /api/settings/banked-reset-auto/history?limit=50` (auth pengurusan)

**Perintah keputusan** (peraturan gagal pertama ialah sebab yang direkodkan):

1. Ciri dimatikan, jenis kredit dimatikan atau akaun di luar skop (`accountScope` `all` / `selected` ditambah peta `connections` setiap akaun).
2. Di luar jadual UTC pilihan (`startHourUtc` > `endHourUtc` melintasi tengah malam).
3. Had sepanjang 24 jam terakhir: `maxPerAccountPerDay` (1), `maxPerDay` (3) dan `minSpacingMinutes` (30) antara mana-mana dua penebusan.
4. Pencetus: tetingkap `session` atau `weekly` berdinding (baca daripada `getQuotaWindowStatus().reachedThreshold`, bukan `isAccountQuotaExhausted()`, yang hanya melaporkan akaun dengan setiap tetingkap yang dibelanjakan) atau kredit yang tamat tempoh dalam `expiringCreditHours` (24) pada akaun yang telah menggunakan sekurang-kurangnya `expiringCreditMinUsedPercent` (50).
5. Pengawal set semula semula jadi: langkau apabila tetingkap 5 jam berdinding ditetapkan semula dalam `sessionResetGuardMinutes` (90), atau tetingkap mingguan berdinding dalam `weeklyResetGuardHours` (12).
6. Tingkat mingguan: langkau tetapan semula 5 jam apabila baki mingguan di bawah `weeklyFloorPercent` (10).
7. mod `last-resort` : langkau sementara akaun dalam skop lain pembekal yang sama mempunyai sekurang-kurangnya `poolHeadroomPercent` (10) dalam kedua-dua tetingkap. Pencetus kredit tamat tempoh memintas ini.
8. `dry-run` merekodkan baris dan tidak menebus apa-apa; `last-resort` dan `eager` tebus.

Data kuota yang tiada tidak akan membuka kunci penebusan: masa tetapan semula yang tidak diketahui atau penggunaan mingguan melangkau.

**set semula sesi Claude :** dengan ciri dimatikan, atau `claudeSessionReset` dimatikan, togol `autoLimitReset` setiap akaun memutuskan sama seperti sebelum ini. Dengan kedua-duanya dihidupkan, ciri ini menggantikan togol setiap akaun: akaun dalam skop hanya boleh menuntut apabila dasar membenarkannya dan dalam mod `dry-run` tiada tuntutan dibuat.

**Keselamatan:** tugas itu menebus paling banyak satu kredit setiap tanda, membuat keputusan sebelum menyenaraikan kredit (akaun yang dilangkau tidak pernah disenaraikan), menggunakan kunci idempotency `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`, dan menyandarkan akaun selama 1 jam selepas penyenaraian atau penebusan yang gagal. Setiap penebusan, kegagalan dan keputusan jangka kering ditulis kepada `audit_log` (`action: "bankedReset.redeem"`, tiada token atau id kredit); topi dikira dari baris tersebut, jadi mereka bertahan dimulakan semula. Penebusan yang berjaya juga memecat webhook `provider.reset_redeemed`.

Pengawal regresi: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Perkaitan sesi (#7274)

**Skop:** satu sesi klien ( pengepala `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) disematkan pada satu sambungan, untuk** mana-mana** pembekal.

**Tujuan:** kekalkan ejen berbilang giliran (Claude Code, pembantu, ejen tersuai) pada akaun yang sama merentas permintaan, mengurangkan kehilangan konteks merentas akaun dan mengulangi 429s permulaan sejuk pada penyedia dengan keadaan sesi setiap akaun.

**Pelaksanaan:**

- resolusi TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Pin baharu: `fill-first`, `priority` dan `cost-optimized` menyematkan sesi baharu ke akaun pertama yang layak dalam susunan keutamaan (melangkau akaun pada had serentak mereka), jadi keutamaan yang lebih rendah kekal failover sahaja. `expiry-first` dengan `expiryFirstOrder: "deadline"` menyematkannya ke akaun yang kuotanya ditetapkan semula terlebih dahulu. Strategi akaun yang lain, dan `expiry-first` dalam susunan `rate` lalainya, sematkannya pada akaun yang paling kurang digunakan baru-baru ini (`startsNewSessionsOnLru()`).
- Pengekstrakan pengepala (generik, mana-mana pembekal): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Jadual pin berterusan: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Tetapan: `sessionAffinityTtlMs` ( TTL global dalam ms, `0` dilumpuhkan) — `src/lib/db/settings.ts`. Dinamakan semula daripada `codexSessionAffinityTtlMs` Codex sahaja dengan `124_generic_session_affinity_ttl.sql` migrasi , yang membawa mana-mana Codex TTL yang telah dikonfigurasikan sebelumnya sebagai lalai baharu.

Sebelum #7274, `resolveSessionAffinityTtlMs()` berlindung keras kepada `0` untuk setiap penyedia kecuali `codex`, jadi tetapan TTL (dan pengepala sesi) tidak mempunyai kesan di tempat lain walaupun mekanisme penyematan dan pengekstrakan pengepala sudah menjadi penyedia-agnostik. Pembaikan itu mengalih keluar pulangan awal itu; TTL kini digunakan secara seragam kepada setiap pembekal setelah ditetapkan secara global di atas `0`.

Tiga pengepala perkaitan sesi tidak sekali-kali dimajukan pelaksana — huluan membina pengepala hulu mereka sendiri dari awal dan bukannya meneruskan pengepala klien, jadi ini kekal sebagai id korelasi dalaman sahaja.

### Gagal selepas kelayakan yang dibatalkan (`revokedCredentialFailover`)

**Skop:** satu permintaan pelanggan (setiap sasaran permintaan kombo berkongsinya). Ikut serta; tidak hadir atau `any-account` mengekalkan failover lalai.

**Tujuan:** apabila akaun menjawab dengan kelas pembatalan 401 (`token_invalidated`, `token_revoked`, token muat semula yang ditolak, akaun yang dinyahaktifkan), penghala lalai memainkan semula permintaan pada akaun seterusnya. Untuk kerusi OAuth yang berkongsi satu ruang kerja huluan (contohnya beberapa kerusi ChatGPT Business/Team ), yang memainkan semula perbualan yang bermula di tempat duduk yang dibatalkan pada tempat duduk adik-beradik ruang kerja yang sama. Operator yang lebih suka memaparkan 401 boleh mengehadkan atau mematikan failover itu.

- Tetapan: `revokedCredentialFailover: { mode, providers }` — `mode` ialah `any-account` (lalai), `other-workspace` (langkau akaun dengan `providerSpecificData.workspaceId` yang sama, nilai Codex hantar sebagai `chatgpt-account-id`) atau `none` (tiada akaun penyedia lain; pelanggan mendapat 401). `providers` mengatasi `mode` setiap id pembekal. Skema: `src/shared/validation/settingsSchemas.ts`; resolusi: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Penguatkuasaan: `src/sse/handlers/chat/revokedCredentialFailover.ts` (pengelas dan pengawal berskop permintaan), berwayar ke `handleSingleModelChat` dalam `src/sse/handlers/chat.ts`. Sasaran kombo blok pengawal dijawab secara setempat dengan `revoked_credential_failover_blocked`, kod berskop permintaan, jadi akaun yang tidak pernah didailnya tidak disejukkan.
- Hanya failover dalam permintaan berubah. Akaun yang dibatalkan masih ditanda dengan `markAccountUnavailable` dan laluan muat semula seperti sebelum ini, dan permintaan kemudian dihalakan seperti biasa. Akaun tanpa id ruang kerja tidak pernah dianggap sebagai berkongsi satu; gunakan `none` apabila itu terlalu permisif.

Pengawal regresi: `tests/unit/revoked-credential-failover.test.ts`.

### Pajakan sambungan sesi terurus eksklusif

**Skop:** satu HTTP client/session terurus aktif memiliki satu sambungan OmniRoute yang layak.

**Tujuan:** menyediakan pemilikan sambungan eksklusif yang tahan lama untuk pelanggan yang memerlukan pagar penghalaan keras merentas permintaan. Ini berbeza daripada perkaitan sesi, yang merupakan keutamaan kesinambungan lembut: pajakan eksklusif mengekalkan keadaan kitaran hayat dalam SQLite, menguatkuasakan keunikan pemilik aktif dan sambungan aktif global serta menolak generasi yang lapuk sebelum penghantaran pembekal.

Ciri ini ialah ikut serta setiap kunci API. Kunci terurus mesti mempunyai skop `lease:exclusive` dan senarai `allowedConnections` tidak kosong yang jelas. Mana-mana pelanggan HTTP boleh menggunakan titik akhir kitaran hayat; tiada nama pelanggan, ejen pengguna, pembekal, kaedah OAuth atau model diperlukan. Pajakan memiliki sambungan, bukan model, jadi perubahan model mengekalkan pengikatan sementara sambungan itu lazimnya layak. Model biasa, kuota, kesihatan, bertenang, dan peraturan senarai dibenarkan kekal berwibawa dan mungkin mengalihkan generasi yang sama kepada sambungan layak percuma yang lain.

Kitaran hayat ialah `POST /api/v1/session-leases` dengan tindakan JSON `acquire`, `renew` dan `release`. Permintaan inferens terurus menunjukkan nilai `X-OmniRoute-Lease-Owner` legap dan `X-OmniRoute-Lease-Generation` tepat. Pemilik menggunakan `vlo_` diikuti dengan 43 aksara base64url; hanya cincang SHA-256 yang disimpan. Setiap pagar penghantaran akhir juga mengikat ID kunci API yang disahkan dan sambungan aktif ID. Pengepala kawalan pajakan dialih keluar daripada log, petikan permintaan yang dikekalkan dan pengepala pelaksana huluan.

Jika penghalaan biasa mempunyai calon terurus yang layak tetapi setiap calon bebas diduduki oleh pajakan aktif asing, OmniRoute mengembalikan HTTP `429`, kod pajakan-kapasiti-tidak tersedia, keadaan kapasiti menunggu dan `Retry-After` terhad yang diperoleh daripada tamat tempoh paling awal yang berkaitan. Kelayakan kosong biasa bukan pertikaian pajakan dan mengekalkan semantik ralat penghalaan sedia ada.

Mekanisme yang berkaitan kekal berasingan:

- penghunian sesi OAuth ialah pengedaran lembut setempat proses untuk akaun OAuth.
- Semaphore akaun memberikan permit permintaan-konkurensi dan tamat apabila permintaan selesai.
- Pajakan sesi terurus eksklusif ialah pemilikan kitaran hayat tahan lama dengan pagar generasi.

---

## 3. Penguncian Model

**Skop:** gabungan penyedia + sambungan + model.

**Skop mengikut status:** status kegagalan menentukan kunci yang digunakan oleh penguncian
kepada (`resolveLockoutScope()` dalam `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — isyarat kuota atau kelayakan — kunci **keluarga kuota**:
  bagi codex, keseluruhan skop `codex` / `spark` (setiap model
  `gpt-5*` bagi sambungan tersebut), manakala bagi penyedia lain gunakan
  `getQuotaScopedModelForProvider()`.
- `404` mengunci model asas (`getModelLockKey()` memperincikan `not_found`).
- Sebarang status lain — kegagalan pengangkutan/pelayan `5xx` dan `502` yang
  disintesis sendiri oleh OmniRoute daripada pengesahan kualiti — hanya mengunci
  tuple **tepat** penyedia/sambungan/model. Strim yang rosak pada satu model bukan
  bukti tentang kuota akaun; sebelum peraturan ini, satu respons kosong pada
  `codex/gpt-5.6-luna` mengeluarkan setiap model `gpt-5*` bagi sambungan tersebut
  daripada penghalaan selama 2–30 minit (semakin meningkat), sedangkan kuotanya tidak berubah.
- Pilihan `scope` eksplisit pemanggil sentiasa diutamakan (Antigravity menghantar `"exact"`).

**Tujuan:** mengelakkan pelumpuhan keseluruhan sambungan apabila hanya satu model tidak
tersedia atau terhad kuota.

**Contoh:**

- Penyedia kuota setiap model yang mengembalikan 429
- Penyedia tempatan yang mengembalikan 404 untuk satu model yang tiada
- Kegagalan kebenaran mod/model khusus penyedia (contohnya mod Grok)

**Pelaksanaan:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Papan Pemuka Tempoh Bertenang Model (v3.8.0)

UI: Tetapan → Tempoh Bertenang Model (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Menyenaraikan penguncian aktif dengan: penyedia, sambungan, model, sebab, expiresAt. Pengendali
boleh mendayakan semula model secara manual daripada kad tersebut.

**API REST:**

- `GET /api/resilience/model-cooldowns` — menyenaraikan penguncian aktif
- `DELETE /api/resilience/model-cooldowns` — pendayaan semula secara manual. Kandungan: `{provider, connection, model}`. Pengesahan: pengurusan.

### Pengurus Tempoh Bertenang

UI: Pemantauan → Pengurus Tempoh Bertenang (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Satu halaman untuk setiap sambungan yang terkeluar daripada penghalaan atas sebab sementara, dan bukannya
membuka halaman setiap penyedia. Halaman ini menyenaraikan tempoh bertenang sambungan, penguncian
model dan keadaan terminal, mengosongkannya mengikut sambungan, pilihan, atau semua sambungan bagi
sesuatu penyedia, serta menyunting peraturan tempoh bertenang yang paling kerap ditala:
`streamStallCooldown.enabled` dan tempoh bertenang asas `connectionCooldown` serta langkah
undur maksimum untuk OAuth / kunci API (disimpan melalui
`PATCH /api/resilience`). Keadaan terminal (`banned`, `expired`, `credits_exhausted`) disenaraikan
tetapi tidak pernah dikosongkan di sini.

Kad **Peraturan tempoh bertenang ralat** pada halaman yang sama menyunting peraturan ralat
pengendali (`settings.providerErrorRules`) dan lalai tangkapan semua bagi setiap penyedia
(`settings.providerErrorDefaults`) melalui `PATCH /api/settings` — lihat "Peraturan yang
diisytiharkan pengendali" di bawah §7 untuk cara padanannya. Tempoh ialah Lalai (tiada tempoh
bertenang eksplisit), 30 minit, 1 jam, 5 jam, 24 jam atau 1 hingga 43,200 minit tersuai (30 hari).

**API REST** (`src/lib/resilience/cooldownManager.ts`, pengesahan: pengurusan):

- `GET /api/resilience/cooldowns[?provider=]` — sambungan dengan status, tempoh bertenang yang
  berbaki, tahap undur, jenis ralat terakhir dan penguncian model (tiada kelayakan)
- `POST /api/resilience/cooldowns` — kandungan `{connectionIds: string[]}` atau
  `{all: true, provider?}`; mengembalikan `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI tetapan penguncian + pemulihan pereputan selepas kejayaan (v3.8.23)

Penguncian model berubah daripada tingkah laku berkod keras yang sentiasa aktif kepada ciri
pilihan yang boleh dikonfigurasikan sepenuhnya, dengan kad tetapannya sendiri dan laluan
pemulihan pembaikan kendiri.

**Kad tetapan:** Tetapan → Penguncian Model
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Kad ini **berbeza** daripada `ModelCooldownsCard` baca sahaja di atas (yang hanya
_menyenaraikan_ penguncian aktif) — kad baharu ini _mengkonfigurasikan parameter_. Lalai
terletak dalam `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Tetapan                 | Lalai                            | Maksud                                                                     |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Togol induk — penguncian model **dimatikan secara lalai**.                 |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Status huluan yang dikira sebagai kegagalan berskop model.                 |
| `baseCooldownMs`        | `120_000` (120 s)                | Tempoh penguncian awal untuk kegagalan pertama.                            |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Had atas tempoh bertenang yang ditingkatkan.                               |
| `maxBackoffSteps`       | `10`                             | Bilangan maksimum langkah peningkatan undur eksponen.                      |
| `useExponentialBackoff` | `true`                           | Sama ada kegagalan berulang meningkatkan tempoh bertenang secara eksponen. |

Tetapan disimpan melalui stor tetapan biasa dan disahkan melalui skema tetapan daya tahan;
kad ini mengehadkan `baseCooldownMs`/`maxCooldownMs`
(dengan `maxCooldownMs ≥ baseCooldownMs`) serta `maxBackoffSteps`.

**Pemulihan pereputan selepas kejayaan:** pemulihan **bukan** semata-mata tamat tempoh pemasa.
Respons yang sihat mengurangkan kiraan kegagalan model supaya model yang pulih di tengah-tengah
tetingkap berhenti meningkatkan kiraan (dan dikosongkan) sebelum pemasanya tamat. Pada sasaran
gabungan yang berjaya, `open-sse/services/combo.ts` memanggil `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), yang **membahagikan dua** nilai
`failureCount` yang disimpan (`Math.floor(failureCount / 2)`); apabila nilainya mencapai `0`,
entri penguncian dipadam sepenuhnya. Pasangan pelengkapnya, `recordModelLockoutFailure()`,
menambah kiraan (dan meningkatkan tempoh bertenang) bagi kegagalan dalam tetingkap peningkatan.
Pereputan selepas kejayaan ini adalah tambahan kepada tamat tempoh pemasa biasa — mana-mana
laluan boleh mendayakan semula model.

### Cooldown Model Cross-Key (ikut serta, dimatikan secara lalai)

**Skop:** model + pembekal, merentas setiap connection/key penyedia itu.

**Tujuan:** hentikan satu gangguan huluan sementara daripada didarab dengan saiz kolam kunci. Apabila beberapa kunci berbeza pembekal menjawab model yang sama dengan ralat pelayan sementara, berputar melalui kunci yang tinggal hanya membakar setiap percubaan pada kegagalan yang sama. Sebaik sahaja pengawal tersandung, ia menyejukkan model pada kekunci ALL untuk tempoh yang singkat supaya penghalaan maju ke model adik-beradik atau sasaran serta-merta; model lain pada pembekal yang sama kekal layak.

**Pelaksanaan:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), direkodkan daripada `markAccountUnavailable()` dalam `src/sse/services/auth.ts`, dirujuk oleh `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` dalam `open-sse/services/accountFallback.ts`, dan dibersihkan oleh `clearModelLock()`, `decayModelFailureCount()` (tindak balas sihat) dan `clearAllModelLockouts()`. `scanTransientModelLock()` dan pembantu cooldown kombo mengklasifikasikan sebab `cross_key_model_cooldown` sebagai sementara untuk menunggu kombo semula yang singkat.

**Invarian:**

- Mati melainkan `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (lalai `false`).
- Perjalanan hanya selepas >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` lalai )** tersendiri** `connectionId` s gagal `(provider, model)` yang sama dengan status kelayakan dalam `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` lalai ).
- Satu kunci gagal berulang kali tidak pernah tersandung; tetingkap kegagalan ditetapkan semula apabila cooldown berjalan.
- `429` tidak pernah dikira, walaupun disenaraikan; hanya kod 5xx sementara diterima ( `502,503,504` lalai).
- Tempoh penyejukan ialah `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` lalai ); tamat tempoh adalah malas dan failures/entries basi dipangkas semasa membaca dan menulis, dengan peta bersempadan supaya keadaan tidak boleh membocorkan ingatan.
- Penapis pembekal pilihan: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (id kanonik dipisahkan koma, nyahtetapkan = semua pembekal).

Pengawal regresi: `tests/unit/cross-key-model-cooldown.test.ts`.

**Keadaan:** lockout disimpan **dalam memori** ( `Map` per proses bagi
`ModelLockoutEntry` yang dikunci mengikut `provider:connectionId:model`, kunci skop tepat mengikut
`provider:connectionId:exact:model`), bukannya disimpan dalam
DB — ia hilang apabila dimulakan semula. _Tetapan_ disimpan; _keadaan_ lockout aktif adalah sementara.

---

## 4. Kawalan Persamaan Perkongsian Kuota (v3.8.36)

Akaun langganan (GLM, MiniMax, dsb.) selalunya menerima hanya ~ 1–3 permintaan serentak; melebihi itu mencetuskan 429s dan cooldown. Ini adalah akut di bawah** perkongsian kuota** (`qtSd/…`) kombo, di mana beberapa kunci API berkongsi satu akaun huluan. Tiga lapisan mengekalkan akaun kongsi daripada dibanjiri.

### Had konkurensi setiap sambungan (`max_concurrent`)

Setiap sambungan pembekal boleh mengisytiharkan siling `max_concurrent` (`provider_connections.max_concurrent`, ditetapkan dalam mod sambungan / API / DB). Biarkan kosong tanpa had. Ini ialah tombol tunggal yang memacu lapisan bersiri di bawah — tetapkannya kepada konkurensi sebenar akaun (cth GLM ~ 1, MiniMax ~ 2).

Dalam kombo dengan strategi tersusun, sasaran yang sambungannya berada pada hadnya dilepaskan manakala sasaran lain boleh menyampaikan permintaan. Apabila langkah menamakan tiada sambungan, strategi akaun pembekal memilih antara sambungan yang masih mempunyai slot. Apabila tiada yang boleh, atau apabila kombo mempunyai satu sasaran, langkah yang menamakan tiada sambungan menunggu slot. Langkah yang menamakan sambungannya, atau strategi berkembang menjadi satu sasaran setiap sambungan, tidak menunggu melainkan penyedianya mempunyai baris gilir akaun sendiri: apabila setiap langkah dilangkau dengan cara ini, jawapannya ialah `429 concurrency_limited`. Dengan `queueDepth` di atas `0` pada kombo, kedua-dua jenis langkah menunggu sehingga `queueTimeoutMs` untuk satu slot sebelum kombo diteruskan.

### Had konkurensi setiap model (`modelConcurrency`)

Sambungan juga boleh mengisytiharkan siling konkurensi setiap model tepat di dalam peta `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Tetapkannya dalam modal sambungan (** Had kadar mengatasi → Had konkurensi setiap model** , satu `model=cap` setiap baris) atau melalui `PATCH /api/providers/[id]` dengan bentuk JSON yang sama. Semantik utama:

- **Seluruh sambungan vs khusus model:** `maxConcurrent` kekal sebagai siling seluruh sambungan dikongsi. Apabila kedua-duanya digunakan, kedua-dua get diperolehi secara atom dalam get komposit yang sama (`global → provider → account → model`); tingkah laku yang berkesan ialah had terpakai yang lebih ketat.
- **Padanan model-kunci yang tepat:** kuncinya ialah rentetan model yang dihantar kepada pelaksana selepas penghalaan resolusi — biasanya id model huluan kosong (`glm-5`), bukan alias `provider/model` sebelah klien (`zai/glm-5` tidak sepadan dengan `glm-5`). Nilai ialah siling permintaan serentak integer positif.
- **Beratur tempatan, tiada penemuan:** lebihan permintaan beratur secara setempat dengan semantik queue/timeout sedia ada (taip `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ralat kemasukan). OmniRoute tidak menemui atau membuat kesimpulan dasar huluan — ia menguatkuasakan siling tepat yang dikonfigurasikan oleh operator. Gerbang model tepu tidak sekali-kali melumpuhkan pembekal dan tidak pernah mencipta kunci keluar model kekal; Tingkah laku 429/cooldown/fallback hulu kekal sebagai hentian belakang ralat.
- **Skop per sambungan, setiap proses:** topi adalah setiap sambungan pangkalan data dan disimpan dalam memori, jadi dua sambungan yang menggunakan semula kunci API huluan yang sama tidak menyelaras antara satu sama lain.
- **Tidak dikonfigurasikan bermaksud tidak berubah:** meninggalkan peta (atau membiarkan medan papan pemuka kosong) tidak menambah gerbang model. Contoh konfigurasi tanpa menegaskan sebarang had pembekal sejagat:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Had permintaan harian setiap sambungan (`rpd`)

`rateLimitOverrides.rpd` mengehadkan bilangan permintaan sembang yang dihantar sambungan setiap hari. Tetapkannya dalam modal sambungan (** Had kadar mengatasi → RPD** ) atau melalui API; `0` atau medan kosong bermaksud tiada had:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Tetapkan semula:** `rolling` (lalai) mengira 24 jam terakhir; `fixed` memulakan hari baharu pada `rpdResetTime` (UTC, `00:00` lalai ).
- **tetingkap:** `rpdWindowHours` (1–24, lalai 24) memendekkan tempoh penutup itu. Berguling mengira bahawa banyak jam kembali. Tetingkap kiraan tetap daripada `rpdResetTime` dan bermula di sana setiap hari: `5` daripada `00:00` ditetapkan semula pada 05, 10, 15, 20 dan 00 h.
- **Apa yang penting:** setiap percubaan sembang diserahkan kepada pembekal, yang gagal dan ujian model papan pemuka disertakan. Permintaan yang ditolak barisan tempatan memberikan slotnya kembali.
- **Pada topi:** sambungan mendapat `rate_limited_until` = tetapan semula seterusnya, dan permintaan pergi ke akaun lain atau sasaran kombo. Dengan tiada lagi yang tinggal, pelanggan mendapat ralat had kadar. Ia adalah penolakan tempatan: tiada kegagalan pemutus, tiada model terkunci.
- **Menukar topi** mengangkat jeda yang lama ditulis dan menyimpan kiraan. Cooldown yang lebih lama yang ditetapkan oleh pembekal tidak pernah dipendekkan atau ditarik balik.
- **Mulakan semula:** kiraan disimpan dalam `key_value` (ruang nama `rpdCounters`), ditulis dalam masa 15 saat dan semasa penutupan.

### Siri permintaan perkongsian kuota

Apabila penghantaran perkongsian kuota menyasarkan sambungan yang mengisytiharkan `max_concurrent` positif , permintaan serentak untuk itu** akaun** disirikan melalui semafor per sambungan (kunci `qsconn:<connectionId>`): permintaan berlebihan** tunggu dalam barisan** bukannya membanjiri akaun. Ia adalah** gagal-terbuka** — baris gilir tepu atau tamat masa diteruskan tanpa slot dan bukannya menolak permintaan yang boleh dihantar. Togol masuk** Tetapan → Ketahanan → Perkongsian kuota setiap sambungan serentak** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, lalai hidup). Tanpa topi `max_concurrent` tingkah laku tidak berubah.

> Gerbang penghalaan perkongsian kuota (`selectQuotaShareTarget`, DRR + P2C) itu sendiri gagal-terbuka dan hanya _mendeprioritaskan_ — sambungan pada had dengan kolam sambungan tunggal yang tidak boleh dihadkan, jadi semafor inilah yang sebenarnya mengandungi banjir.

### Combo cooldown-aware cuba semula

Untuk setiap strategi kombo kecuali round-robin, fusion dan pipeline (apabila didayakan), permintaan yang akan mengkristalkan 429 untuk cooldown sementara SHORT menunggunya dan dihantar semula dan bukannya mengembalikan 429 — ini meliputi tingkap TPM/RPM kelas Gemini (~ 60s cuba semula selepas) pada gabungan model berbilang model bagi setiap kombo model bertaraf tinggi, cth. Dibatasi oleh `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) dalam** Tetapan → Ketahanan** ; `COMBO_COOLDOWN_WAIT_*` env vars menetapkan lalai sehingga nilai disimpan di sana. Ia tidak pernah menunggu pada `quota_exhausted` (dikunci sehingga tengah malam) atau sebab auth/not-found. Dengan set `comboTimeoutMs`, penantian yang tidak dapat diselesaikan sebelum tarikh akhir itu tidak bermula (#18998): kombo menjawab serentak dengan respons terminalnya dan bukannya `COMBO_TIMEOUT` 504.

Sasaran yang kuncinya habis manakala sasaran yang lebih perlahan masih menolak sudah pun bebas, jadi kombo memulakan pusingan tambahan sekaligus dan bukannya menunggu yang lebih perlahan. Pusingan tambahan tidak dikira ke arah `maxAttempts`, tetapi panggilannya dikira ke arah `maxGlobalAttempts`. Jika gagal, penantian seterusnya adalah untuk sasaran yang masih dikunci semasa ia bermula, dan penantian itu dikira. Tiada pusingan tambahan apabila tiada menunggu dibenarkan, atau apabila `comboTimeoutMs` meninggalkan masa kurang daripada pusingan terakhir yang diambil.

Round-robin masih menggunakan penantian ini untuk giliran Codedex asli yang disematkan pada satu sambungan.

Kombo boleh memilih keluar dengan `config.comboCooldownWaitEnabled: false`. Hanya `false` literal yang melumpuhkan tunggu kombo kongsi ini (bertenang selepas penghantaran dan menunggu circuit-open/model-lock prapenghantaran) dan lanjutan tingkat masa tunggu belanjawan mereka. Hilang atau `true` mengekalkan dasar global; `true` tidak boleh mendayakan menunggu dilumpuhkan secara global. `targetTimeoutMs` eksplisit masih menang. Tarik diri ini tidak mengubah penantian pra-penghantaran pin giliran asli-Codex yang berasingan.

Gerbang yang sama meliputi bekas pra-penghantaran (#16319): apabila setiap sasaran kombo dilangkau sebelum sebarang percubaan dibuat kerana modelnya berada dalam kunci keluar sementara yang singkat, laluan percubaan sifar menunggu kunci keluar di bawah siling yang sama dan menghantar semula, bukannya menjawab `503 ALL_TARGETS_SKIPPED` tanpa petunjuk. Apabila tiada tunggu dibenarkan (siling, percubaan atau belanjawan habis, atau ciri dimatikan), tindak balas terminal dinaik taraf kepada `429 rate_limit_error` membawa `retry_after` / `reset_at` daripada kunci sementara yang paling awal tamat; kuota, kesahihan dan kunci yang tidak ditemui mengekalkan petunjuk-kurang 503.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Kawalan Kemasukan Giliran Permintaan (v3.8.49 · isu #6593)

**Skop**: giliran had kadar setiap pembekal+sambungan setempat (`open-sse/services/rateLimitManager.ts`, disokong oleh Bottleneck), satu lapisan di bawah tiga mekanisme di atas.

**`maxWaitMs` menghadkan masa menunggu giliran; `executionMaxWaitMs` menghadkan pelaksanaan.**
Kedua-duanya sengaja dipisahkan, dan tidak ada satu pun yang memberi masukan kepada yang lain.

`resilienceSettings.requestQueue.maxWaitMs` ialah **bajet menunggu giliran**: ia meliputi menunggu slot pembekal dan kemudian berada dalam keadaan QUEUED, dan pemasanya dikosongkan sebaik sahaja tugas meninggalkan QUEUED dan mula dilaksanakan (`rateLimitManager.ts`, `wrappedFn`). Permintaan yang melebihinya tidak akan sampai ke hulu. Lalai 30000ms, dibekalkan oleh `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` dalam `src/lib/resilience/settings.ts` dan dipaut oleh `tests/unit/ratelimit-admission-control-6593.test.ts`, jadi perubahan kepadanya menjadikan ujian itu merah dan bukannya membiarkan perenggan ini lapuk secara senyap.

`resilienceSettings.requestQueue.executionMaxWaitMs` ialah apa yang diterima Bottleneck sebagai `expiration` tugas, yang pemasanya bermula hanya selepas penghantaran. Ia adalah sandaran untuk pelaksana yang tiada tamat masa hulu tersendiri, dan ia dinaikkan kepada tamat masa permulaan fetch pelaksana itu sendiri apabila ia lebih panjang, supaya ia tidak dapat memutuskan respons sihat yang sedang berjalan. Lalai 600000ms (10 min).

Memberi bajet giliran ke dalam `expiration` adalah apa yang dahulu membunuh gerbang tidak berperingkat di tengah jalan — ia sah berjalan selama beberapa minit sebelum bait pertama — dan itulah sebabnya tamat tempoh ditunjukkan sebagai `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) manakala bajet giliran membawa kod tamat masa giliran. Tindih mana-mana satu melalui `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) atau papan pemuka (**Tetapan → Ketahanan**). Kedua-duanya diapit kepada 1ms–24j apabila dinormalkan.

**Keutamaan, untuk kedua-duanya:** pemboleh ubah env hanya membekalkan _lalai_. Nilai yang dikekalkan dalam `resilienceSettings.requestQueue` (papan pemuka / tampalan API, disimpan dalam `key_value`) mengatasinya, dan `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` setiap sambungan pula mengatasi itu. Menetapkan pemboleh ubah env pada penggelaran yang sudah mempunyai nilai berterusan oleh itu tidak mengubah apa-apa — kosongkan atau kemas kini tetapan berterusan itu sebaliknya.

Masa berada dalam giliran dihadkan oleh `maxWaitMs`; `maxQueueDepth` di bawah menghadkan berapa ramai pemanggil boleh beratur pada satu masa.

**Cubaan semula yang dinyatakan dalam badan: pengaturan rentak vs penguncian.** Badan 429 boleh menyatakan masa tunggunya sendiri (Gemini `RetryInfo.retryDelay`, teks "retry after Ns"), yang dibaca oleh `updateFromResponseBody`. Masa tunggu yang muat dalam `maxWaitMs` sambungan ialah pengaturan rentak: pengehad mengosongkan takungannya selama itu dan panggilan beratur dihantar apabila ia diisi semula. Masa tunggu yang lebih panjang daripada `maxWaitMs` bukan sesuatu yang boleh ditunggui habis oleh giliran — Gemini menjawab kuota harian yang kehabisan dengan `retryDelay: "86399s"`. `Retry-After` yang disampaikan pada 429 yang dibina semula (#16528) sudah menyebabkan enjin sandaran mengunci model untuk tempoh itu, tetapi menjeda pengehad untuknya juga masih akan menyekat mana-mana panggilan yang sampai ke kunci lebih awal (selepas set semula ketahanan, sebagai contoh) untuk keseluruhan `maxWaitMs`. Apabila masa tunggu sedemikian datang daripada butiran Google `RetryInfo` bertaip (provenans `google_rpc_retry_info`) dan pengehad kunci sudah berskop kepada model (lihat `getLimiterKey`), 429 itu menjadi penguncian model pada sambungan tersebut sebaliknya (`lockModelForLongBodyRetry` dalam `open-sse/services/rateLimitManager/bodyRetryPause.ts`, dihadkan kepada 24j), dan pengehad dibiarkan tidak dijeda. Pemilihan akaun melangkau kunci itu melalui `isModelLocked()`, dan begitu juga pintu pra-penghantaran kombo untuk sasaran yang dipaut pada sambungan. Pada antigravity, yang pengehadnya mengikut keluarga kuota, kunci itu adalah pada model tepat, seperti kunci kuotanya yang lain. Nama yang diminta klien turut dikunci apabila alias menyelesaikannya kepada model itu, kerana semakan tersebut menggunakan nama yang diminta; ia dikunci secara tepat (`lockExactModel`), supaya alias yang merentasi keluarga kuota antigravity atau skop codex tidak pernah mengunci miliknya sendiri. Petunjuk prosa, `retryDelay` tidak bertaip, atau pengehad yang dikongsi oleh keseluruhan sambungan mengekalkan jeda. Apabila pengehad yang baru dibina semula oleh laluan 429 memang menjeda, pemanggil yang baki masa gilirannya berakhir sebelum jeda itu ditolak serta-merta dengan kod tamat masa giliran (`checkLimiterPause`) dan bukannya menunggu masa itu tamat; penghujung yang direkodkan ditambatkan sebelum pengehad dibina, di mana Bottleneck memulakan jam muat semulanya, dan sebarang perubahan kemudian pada takungan melupakannya. Diliputi oleh `tests/unit/rate-limit-long-body-retry-lockout.test.ts` dan `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — had kemasukan pilihan (baharu).** `resilienceSettings.requestQueue.maxQueueDepth` menghadkan bilangan permintaan yang boleh berada dalam giliran (belum dihantar) untuk satu pembekal+sambungan pada satu masa. Apabila giliran sudah memegang `maxQueueDepth` permintaan, permintaan baharu ditolak pantas dengan ralat bertaip `code: "RATE_LIMIT_QUEUE_FULL"` **sebelum** ia sampai ke `limiter.schedule()` — jadi penolakan itu murah dan berlaku sebelum sebarang kerja pemampatan gesaan / terjemahan di hilir untuk permintaan itu. Lalai `0` = dinyahdayakan, mengekalkan tingkah laku giliran tanpa had sedia ada; dihadkan 0–100000. Tindih melalui `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) atau `resilienceSettings.requestQueue.maxQueueDepth` (papan pemuka/tampalan API).

Semakan kemasukan itu sendiri ialah fungsi tulen (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) supaya ia boleh diuji unit tanpa pengehad Bottleneck sebenar.

> RFC yang membuka #6593 turut mencadangkan flag `bypassCompressionOnRateLimit`. Saluran paip `open-sse/services/compression/` dalam repo ini ialah pemampatan prompt/konteks pada permintaan LLM keluar (`chatCore.ts`, sekitar blok `resolveCompressionSettings`/`selectCompressionStrategy`), bukan pemampatan respons HTTP pada badan 429 yang disintesis — tiada laluan kod yang sepadan untuk flag pintasan literal. Langkah pemampatan prompt itu juga kini berjalan _sebelum_ `withRateLimit()` dalam saluran paip permintaan, jadi menyusun semula untuk melangkaunya pada penolakan queue-penuh ialah perubahan berasingan yang lebih besar daripada skop isu ini; ia dengan sengaja **tidak** dilaksanakan di sini dan ditinggalkan sebagai susulan jika penjimatan CPU berbaloi dengan risiko penyusunan semula.

### Jaring Keselamatan Pengaktifan Auto Had Kadar & Perlindungan Sambungan (`rateLimitProtection`)

**Jaring keselamatan pengaktifan auto** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, lalai `true`):
Secara lalai, OmniRoute secara automatik mengaktifkan perlindungan queue had kadar untuk semua sambungan pembekal kunci API yang aktif (`getProviderCategory(provider) === "apikey"`). Ini memastikan permintaan masuk ke kunci API upstream yang sensitif kadar diatur gilir dan disebat melalui Bottleneck dan bukannya meletus menjadi ralat 429 upstream. Jaring keselamatan boleh ditindih melalui pemboleh ubah persekitaran `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` menyahaktifkan, `true`/`1`/`on` memaksa aktif), yang mengambil keutamaan ke atas tetapan papan pemuka yang dikekalkan (**Tetapan → Resilience** / `PATCH /api/resilience`).

**Semantik `rateLimitProtection` setiap sambungan:**
Perlindungan had kadar setiap sambungan dijejak melalui medan boolean `rateLimitProtection` pada sambungan pembekal (dikekalkan sebagai `rate_limit_protection` dalam SQLite):

- **Aktif eksplisit (`rateLimitProtection === true`)**: Perlindungan had kadar diaktifkan secara eksplisit untuk sambungan ini, tanpa mengira kategori pembekal atau sama ada jaring keselamatan pengaktifan auto dihidupkan.
- **Nyahaktif eksplisit (`rateLimitProtection === false`)**: Menyahaktifkan perlindungan eksplisit, tetapi **tidak** menarik diri sambungan kunci API aktif daripada jaring keselamatan pengaktifan auto global. Dalam `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` dan `undefined` adalah setara: hanya `rateLimitProtection === true` dianggap sebagai penindihan eksplisit. Jika `rateLimitProtection` ialah `false` (atau tidak ditetapkan), sambungan kunci API aktif masih memenuhi syarat pengaktifan auto dan kekal dilindungi had kadar.
- **Tiada penarikan diri setiap sambungan**: Pengendali buat masa ini tidak dapat menyatakan "sambungan kunci API aktif tunggal ini mesti berjalan tanpa perlindungan queue had kadar" sambil mengekalkan pengaktifan auto aktif untuk yang lain. Untuk menjalankan sambungan kunci API sepenuhnya tanpa queue had kadar, jaring keselamatan mesti dimatikan secara global (`RATE_LIMIT_AUTO_ENABLE=false` atau `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Laluan penulisan yang disokong:**

- **`POST /api/rate-limits`**: Laluan penulisan pengurusan yang disokong untuk menogol `rateLimitProtection` bagi sambungan (`{ connectionId: string, enabled: boolean }`). Memanggil ini dengan `enabled: true` mengaktifkan perlindungan eksplisit; memanggil ini dengan `enabled: false` mengalih keluar perlindungan eksplisit (walaupun sambungan kunci API aktif kekal dilindungi di bawah jaring keselamatan global jika pengaktifan auto aktif).
- **`PUT /api/providers/[id]`**: Dengan sengaja **tidak** menerima atau mengalihkan `rateLimitProtection` (#11278). Mengemas kini metadata sambungan pembekal melalui `PUT /api/providers/[id]` tidak akan sekali-kali mengubah keadaan perlindungan had kadar yang dikekalkan.

---

## 6. Badan pemerhati throughput strim perlahan (#9709)

Pengawal `resilienceSettings.streamRecovery.throughputWatchdog` pilihan mengesan huluan yang masih menghantar ketulan tetapi menghasilkan output pembantu di bawah kadar output berguna yang dikonfigurasikan. Ia sengaja berbeza daripada tamat masa melahu: degupan jantung dan metadata menetapkan semula kedua-dua pemasa dan tidak dikira sebagai kemajuan. Ia juga berbeza daripada tarikh akhir percubaan keras (#9153), yang kekal sebagai siling keselamatan mutlak tanpa mengira kualiti output.

Anjing pemerhati memerlukan tempoh memanaskan badan diikuti dengan tetingkap berguling lengkap sebelum ia boleh digugurkan. Ia mengira delta teks daripada acara output API Pelengkapan dan Respons Sembang (proksi bait UTF-8 konservatif), mengabaikan peristiwa penggunaan sahaja dan kosong, dan menggantung penghakiman semasa acara panggilan alat atau penaakulan sedang dalam penerbangan. Ia dilumpuhkan secara lalai dan boleh didayakan dengan `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (nilai env hanya membenihkan — lalai `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean menang yang disimpan; lihat nota keutamaan env-vs-papan pemuka di bahagian atas panduan ini); tetingkap, memanaskan badan, kadar minimum dan keluaran terukur minimum dibatasi oleh lapisan normalisasi tetapan-ketahanan biasa.

Apabila didayakan, pengguguran pengawas hanya digunakan pada percubaan huluan yang aktif. Sebelum sebarang bait yang boleh dilihat oleh pelanggan, laluan pemulihan awal akaun yang sama sedia ada boleh membuka semula percubaan. Selepas komit, strim tidak pernah ditayangkan semula secara membuta tuli; hanya kontrak penerusan pertengahan aliran selamat sedia ada boleh mencantumkan akhiran. Penyelesaian kekal satu pukulan, jadi perakaunan penggunaan dan keluaran semaphore tidak diduplikasi.

---

## 7. Pengisytiharan Semula Status Upstream (ralat kuota yang tersalah nyatakan)

**Skop:** satu get laluan upstream yang melaporkan kehabisan kuota sementara dengan status HTTP yang salah.

**Tujuan:** membetulkan status yang mengelirukan SEBELUM pengelasan, supaya pengguna hiliran (enjin fallback, pengagregatan combo, respons yang menghadap klien) melihat sifat kegagalan yang sebenarnya boleh dicuba semula.

Sesetengah get laluan menandakan kehabisan kuota SEMENTARA dengan status HTTP yang tidak boleh dicuba semula. `agentrouter.org` mengembalikan `403` (kadangkala `400`) dengan isi Cina
(`用户额度不足` / `额度不足`) dan bukannya `429` standard. Klien seperti Claude
Code menganggap `403` sebagai kekal lalu membatalkan sesi, dan tanpa pembetulan
enjin fallback akan mengelaskannya sebagai `AUTH_ERROR`, bukannya peristiwa
kuota.

**Pelaksanaan:**

- Penjodoh + pendaftaran: `open-sse/config/upstreamStatusRestatement.ts` — senarai peraturan bagi setiap pembekal (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), dipadankan melalui `applyStatusRestatement()`.
- Titik panggilan: blok `providerFailure:` dalam `open-sse/handlers/chatCore.ts`
  (sekitar baris 3654), sejurus selepas `parseUpstreamError()` menghurai respons
  upstream dengan status HTTP ralat (`!providerResponse.ok`), dan sebelum sebarang
  pengelasan dijalankan, supaya setiap pengguna hiliran melihat status yang telah
  dibetulkan. Ralat yang disematkan dalam strim SSE `200` mengikuti laluan
  penghuraian strim yang berasingan dan lebih lewat, dan **belum** diliputi oleh
  hook ini — ini ialah had yang diketahui dan belum diperlukan untuk misstatus
  agentrouter (yang muncul sebagai status HTTP ralat).
- Kelayakan cuba semula: `429` terdapat dalam `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), jadi ralat yang diisytiharkan
  semula membawa tetingkap cuba semula sebenar dan bukannya muncul sebagai
  `403` yang tidak boleh dipulihkan.
- `defaultRetryAfterMs` sintetik `60s` (`upstreamStatusRestatement.ts`) hanyalah
  tempoh yang dimaklumkan oleh respons yang diisytiharkan semula kepada
  **klien**; ia bukan tempoh cooldown/sekatan dalaman sambungan itu sendiri —
  tempoh tersebut ditentukan secara berasingan oleh mekanisme yang sebenarnya
  mengendalikan ralat yang diisytiharkan semula (backoff meningkat Connection Cooldown,
  §2, asas `3s` untuk penyedia API-key; atau Model Lockout, §3, untuk penyedia
  kuota setiap model seperti agentrouter). Penghala boleh menjadi layak untuk
  mencuba semula secara dalaman lebih awal daripada tetingkap 60s yang
  diiklankannya kepada klien — ini ialah ruang lebihan yang disengajakan, bukan
  pepijat.

Ralat kekal (`无权访问模型` agentrouter — tiada akses kepada model ini) TIDAK
PERNAH diisytiharkan semula: `excludeMarkers` membatalkan peraturan walaupun
`textMarkers` sepadan, jadi ralat itu mengekalkan status asalnya dan tiada apa-apa
akan mencubanya semula selama-lamanya. Peraturan pengelasan penyedia yang sepadan
(`agentrouter-model-access-denied` dalam `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, cooldown asas yang diisytiharkan selama
`6h`) dirujuk oleh `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_sebelum_ pemulangan awal kategori apikey generik `FORBIDDEN`, dengan syarat
`honorsRuleLockScope(provider)` (#10334 — pada masa ini eksklusif untuk agentrouter
melalui senarai benarkan `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dalam
`providerErrorRules.ts`). Cooldown 6h yang diisytiharkan oleh peraturan mengalir
sebagai `fallbackResult.baseCooldownMs`, tetapi ia masih menggunakan laluan
sekatan setiap model-kuota yang sedia ada (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, tidak berubah oleh #10334 kecuali sumber cooldown):
ia dihadkan kepada `mlSettings.maxCooldownMs` milik operator (lalai
`1_800_000ms` / 30min), seperti setiap sekatan model yang lain, dan
_sebab sekatan yang disimpan_ kekal `"forbidden"` yang diprakodkan secara keras,
bukan `"auth_error"` milik peraturan — hanya tempoh cooldown yang dihormati
secara menyeluruh, bukan rentetan sebab. Sambungan itu sendiri kekal aktif;
model bersaudara pada sambungan yang sama tidak terjejas.

Ralat kuota yang diisytiharkan semula (`额度不足`) mencapai peraturan penyedia dalam
produksi (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, tanpa cooldown yang diisytiharkan sendiri — backoff berskala lalai
lapisan kegigihan digunakan). Sejak #10334, `scope` pada
`ProviderErrorRuleMatch` DIGUNAKAN secara menyeluruh, tetapi **hanya** untuk
penyedia dalam senarai benarkan `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — kini hanya `"agentrouter"`, melalui
`honorsRuleLockScope()`). Bagi setiap penyedia lain, `scope` kekal sebagai
maklumat sahaja, sama seperti sebelum #10334.
`checkFallbackError` mendedahkan skop peraturan yang sepadan sebagai
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) ialah pengawal dikongsi yang mengesahkan bahawa
`ruleScope` benar-benar selamat untuk dihormati sebagai isyarat seluruh sambungan
yang pulih sendiri (skop `"connection"`, sebab `quota_exhausted`, tidak pernah
`permanent`, tidak pernah `creditsExhausted` — perlindungan terhadap gandingan
masa hadapan antara skop `"connection"` dengan keadaan akaun kekal). Dua pengguna
memanggilnya:

- **Kegigihan** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): bukannya jatuh ke dalam penyedia laluan** setiap model** cawangan kunci keluar (agentrouter ialah `passthroughModels: true` → `hasPerModelQuota()` mengembalikan `true`), ia menggunakan** tempoh bertenang sambungan sementara** — `testStatus: "unavailable"` + `rateLimitedUntil`, tidak sekali-kali berstatus terminal (`credits_exhausted`/`banned`/`expired`) — supaya sambungan pulih sendiri sebaik sahaja tempoh bertenang luput dan bukannya memerlukan tetapan semula kelayakan manual. Dilangkau untuk sambungan dengan `disableCooling: true` (#2997): yang memilih keluar juga melangkau kunci keluar setiap model, jadi sambungan kekal boleh dihalakan (lihat "Penyejukan setiap sambungan tarik diri" di bawah).
- **Penghalaan kombo permintaan yang sama** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): pengawal yang sama menandakan sambungan ke dalam set `exhaustedConnections` dalam memori, `${provider}:${connectionId}` yang dikunci. Ini hanya melangkau sasaran PERMINTAAN SAMA yang tinggal yang _sendiri sudah membawa `connectionId` tepat itu _ pada objek sasarannya sendiri (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` sebelum carian `exhaustedConnections` ) — kombo senarai model biasa, di mana sasaran adik-beradik tidak membawa `connectionId` yang disematkan sendiri dan satu hanya diselesaikan setiap-penghantaran tidak pernah dari padanan utama `X-OmniRoute-Selected-Connection-Id`. Untuk kes biasa itu, perlindungan sebenar terhadap baki kaki yang menggunakan semula akaun yang baru habis ialah NOT Set ini — ia adalah lapisan kegigihan di atas ( `rateLimitedUntil` sambungan kini pada masa hadapan) digabungkan dengan pengawal yang sama ini yang menekan `transientRateLimitedProviders` untuk kegagalan (lihat "Reka bentuk dua peringkat" dan komen kod pada cawangan `isAgentrouterConnectionQuotaScope` yang ditandakan `combo.ts` itu di `targetExhaustion.ts`'s) `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) adakah NOT bermula untuk baki kaki penyedia, jadi penapis `rateLimitedUntil` pemilihan kelayakan (`src/sse/services/auth.ts:1238`) dihormati seperti biasa dan kaki yang tinggal sama ada memilih sambungan agentrouter lain yang masih layak atau gagal tanpa bukti kelayakan yang tersedia — ia tidak memaksa cawangannya kembali ke sambungan ini.

### Reka bentuk dua peringkat: penyataan semula status, kemudian pengelasan

Penyataan semula status (`upstreamStatusRestatement.ts`) dan peraturan
pengelasan penyedia (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ialah pendaftaran berasingan yang kedua-duanya menggunakan id penyedia
dan penanda teks sebagai kunci, tetapi dijalankan di tempat berbeza dan mempunyai tujuan
berbeza: penyataan semula menulis semula status HTTP lebih awal dalam `chatCore.ts`;
peraturan pengelasan memilih `reason` sandaran dan mengunci `scope`
(`model` / `provider` / `connection`) di dalam `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Peraturan pengelasan hanya melihat **teks** ralat penuh (diperlukan untuk memadankan
penanda isi seperti `额度不足`) bagi penyedia yang disenaraikan dalam senarai benarkan
`FULL_TEXT_RULE_PROVIDERS` dalam `providerErrorRules.ts` — pada masa ini hanya
`"agentrouter"`. Bagi setiap penyedia **katalog terbina dalam** yang lain,
`checkFallbackError` hanya menyerahkan ralat berstruktur (`{code, type}`) kepada
`getProviderErrorRuleMatch`, yang mencukupi untuk peraturan berasaskan pengepala/status/kod tetapi
tidak dapat melihat penanda teks isi. Pembantu `resolveRuleMatchBody()` melaksanakan pemilihan ini:
teks ralat penuh bagi penyedia yang dibenarkan, dan ralat berstruktur sebaliknya. Menambah penyedia
**terbina dalam** ke `FULL_TEXT_RULE_PROVIDERS` ialah pilihan masuk eksplisit bagi setiap penyedia —
ia wujud supaya laluan lalai bagi setiap penyedia yang tiada dalam senarai kekal tidak berubah
bait demi bait.

`scope` sesuatu peraturan (`model` / `provider` / `connection`) ialah pilihan masuk yang berasingan
daripada `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` hanya mendedahkannya sebagai
`fallbackResult.ruleScope`, dan pengguna hiliran hanya menghormatinya sebagai sesuatu selain label
maklumat, bagi penyedia dalam senarai benarkan `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dalam fail
yang sama (dikawal melalui `honorsRuleLockScope()` — hari ini hanya `"agentrouter"`). Lihat "Ralat
kuota yang dinyatakan semula" di atas untuk perkara yang sebenarnya dilakukan oleh padanan
`scope: "connection"` setelah penyedia berada dalam senarai benarkan itu.

**#11104 — peraturan yang diisytiharkan operator memintas kedua-dua senarai benarkan.** Operator boleh
mengisytiharkan peraturan setiap penyedia pada masa jalan melalui `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
tanpa mengedit fail ini. Menyekat peraturan operator di belakang
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — senarai benarkan
yang bertujuan melindungi tingkah laku **lalai** peraturan katalog terbina dalam — akan
menjadikan mekanisme tetapan tidak berfungsi bagi setiap penyedia kecuali yang sudah disenaraikan
di situ, kerana pengisytiharan peraturan itu sendiri sudah merupakan pilihan masuk eksplisit operator.
`resolveRuleMatchBody()` dan `honorsRuleLockScope()` kedua-duanya menyemak
`hasOperatorRuleForProvider()` terlebih dahulu: penyedia dengan peraturan operator mendapat teks
ralat mentah dan `scope` yang diisytiharkan dihormati, tanpa mengira sama ada ia turut muncul dalam
mana-mana senarai benarkan.

**Peraturan yang diisytiharkan operator** (`OperatorProviderErrorRule`): setiap peraturan mempunyai
`status` pilihan dan `match` pilihan (subrentetan biasa, tidak peka huruf besar-kecil bagi teks ralat,
tidak pernah RegExp, jadi ia tidak boleh menyebabkan ReDoS), dan mesti menetapkan sekurang-kurangnya
satu daripada kedua-duanya. Apabila kedua-duanya ditetapkan, ia digabungkan dengan AND; medan yang
ditinggalkan sepadan dengan apa-apa, jadi `{match: "insufficient_quota"}` sepadan dengan apa-apa status
yang membawa kod itu. Peraturan padanan pertama digunakan. `cooldownMs` menerima sehingga 30 hari;
paling banyak 50 peraturan secara keseluruhan.

**Lalai tangkap-semua** (`settings.providerErrorDefaults`, pilihan ikut serta, ditetapkan melalui
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
dengan `cooldownMs` daripada 1 minit hingga 30 hari. Lalai hanya digunakan apabila tiada
peraturan operator dan tiada peraturan katalog terbina dalam yang sepadan, dan hanya untuk
ralat 402, 403, 408, 429 serta 5xx. Ralat bentuk permintaan (400, 404, 409, 413, 422) dan
401 tanpa maklumat tambahan mengekalkan pengendalian masing-masing. Jika tiada `reason`
yang dinyatakan secara jelas, sebabnya datang daripada status, dengan cara yang sama seperti
yang dilakukan oleh `classifyError`. Pengisytiharan lalai dikira sebagai peraturan operator
untuk `hasOperatorRuleForProvider()`, jadi `scope`-nya (lalai `"connection"`) dihormati.
Tempoh penyejukan berkesan bagi lalai ialah yang lebih panjang antara `cooldownMs` dan
petunjuk percubaan semula milik penyedia (`Retry-After`, `x-ratelimit-reset` atau petunjuk
set semula dalam isi kandungan, petunjuk yang sama yang dihormati oleh enjin apabila tetapan
penyejukan sambungan "use upstream retry hints" dihidupkan), jadi lalai boleh memanjangkan
petunjuk huluan yang pendek tetapi tidak akan memendekkan set semula sebenar. Peraturan
operator yang dinyatakan secara jelas mengekalkan `cooldownMs` tepatnya. Peraturan mahupun
lalai tidak memintas pengawal penyejukan sambungan dalam `markAccountUnavailable`: penyejukan
aktif yang lebih panjang tidak pernah dipendekkan dan status terminal tidak pernah ditulis
ganti. Pengesan teks terbina dalam yang dijalankan lebih awal dalam `checkFallbackError`
(kredit habis, kuota harian, akaun dinyahaktifkan) masih mempunyai keutamaan untuk frasa
masing-masing.

**Jurang yang diketahui — `providerRuleRegistry` tidak pernah dirujuk untuk HTTP 400.**
Cawangan `BAD_REQUEST` dalam `checkFallbackError` mengelaskan status 400 sepenuhnya melalui
tatasusunan coraknya sendiri (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, dan sebagainya dalam `accountFallback.ts`) dan kembali sebelum
cawangan `configuredRule`/`getProviderErrorRuleMatch` di atasnya dicapai. Peraturan katalog
terbina dalam (atau peraturan operator) dengan `status: 400` sah dari segi sintaks tetapi
tidak akan pernah dicetuskan. Tiada peraturan sedia ada menyasarkan 400 pada masa ini, jadi
tiada apa-apa dalam produksi terjejas — tetapi peraturan 400 pada masa hadapan memerlukan
cawangan ini diubah dahulu, yang merupakan perubahan lebih besar daripada sekadar menambah
peraturan (ia mengelaskan semula 400 untuk setiap penyedia yang sudah bergantung pada
kelakuan tatasusunan corak tersebut) dan berada di luar skop penambahan peraturan untuk
satu penyedia.

### Menambah get laluan baharu yang tersalah menyatakan kuota

1. Daftarkan satu tatasusunan peraturan dalam `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Pastikan `textMarkers`
   khusus kepada penyedia; jangan gunakan semula frasa bahasa Inggeris generik yang
   bertembung dengan `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Daftarkan peraturan pengelasan secara pilihan dalam
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) untuk memilih skop
   kunci yang betul (`connection` untuk kuota seluruh akaun, `model` untuk ralat
   setiap model). Langkah ini hanya berkuat kuasa dalam produksi bagi penyedia yang
   peraturannya memerlukan teks ralat penuh (penanda isi kandungan): tambahkan id penyedia
   itu kepada `FULL_TEXT_RULE_PROVIDERS` dalam fail yang sama — jika tidak,
   `checkFallbackError` hanya akan menyerahkan ralat berstruktur `{code, type}` kepada
   peraturan tersebut dan peraturan teks isi kandungan tidak akan pernah sepadan dengan
   trafik langsung. Peraturan yang sepadan semata-mata berdasarkan `status`/`headers`
   (seperti peraturan Opencode atau Minimax) tidak memerlukan pilihan ikut serta ini.
   Secara berasingan, jika peraturan mengisytiharkan `scope: "connection"` dan tujuannya
   ialah penyejukan seluruh sambungan sebenar serta langkauan gabungan bagi permintaan yang
   sama (bukan sekadar label bermaklumat), tambahkan id penyedia itu kepada
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dalam fail yang sama — inilah yang mengawal penggunaan
   bergaya `isAgentrouterConnectionQuotaScope()` dalam `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) dan `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); tanpanya, `scope` masih mengalir melalui
   `fallbackResult.ruleScope` tetapi tiada apa-apa akan bertindak berdasarkannya.
3. Tambahkan ujian unit yang mencerminkan
   `tests/unit/upstream-status-restatement.test.ts` dan
   `tests/unit/agentrouter-error-rules.test.ts` (termasuk pengawal
   bukan kekal / bukan `creditsExhausted`, dan — jika penyedia memerlukan senarai
   yang dibenarkan — ujian yang mengesahkan `resolveRuleMatchBody()` mengembalikan teks
   penuh hanya untuk penyedia tersebut).

Tiada perubahan kepada `chatCore.ts`, `classifyError` atau combo diperlukan.

#### Kunci berbaldi keluar (#10880)

Pembekal dalam `EGRESS_BUCKETED_LOCK_PROVIDERS` (keluarga kod terbuka) dianggap sebagai huluan berbaldi IP (peringkat bebas kod terbuka ialah berbaldi IP, bukan — berbaldi akaun lihat #9611): status-429 terkelas `quota_exhausted`** atau** `rate_limit_exceeded` menyejukkan setiap sambungan keluarga tersenarai yang dibenarkan dengan IP keluar terakhir yang diketahui sepadan dengan sambungan yang gagal, sebelum putaran boleh mencubanya — mengelakkan N-1 panggilan huluan yang dijamin gagal (sama bentuk seperti #10460/#10525). `rate_limit_exceeded` dimasukkan dengan sengaja: pada laluan `markAccountUnavailable` peraturan khusus kod terbuka tidak pernah sepadan (tiada headers/body diserahkan kepada `checkFallbackError`, opencode bukan dalam `FULL_TEXT_RULE_PROVIDERS`), jadi 429 yang badannya membawa teks kuota langganan ("had penggunaan bulanan dicapai") diklasifikasikan `quota_exhausted` mengikut sandaran teks kuota (`buildSubscriptionQuotaFallback`; , `accountFallback.ts` cool pernah dicapai sebelum `status_429` pernah dicapai — manakala 429 tanpa teks kuota (penghad kadar biasa) mengklasifikasikan melalui peraturan `status_429` sebagai `rate_limit_exceeded` dan masih menyejukkan keluarga IP. Untuk pembekal yang disenaraikan dibenarkan, had kadar baldi IP adalah isyarat yang sama dengan kuota yang habis. Had jujur:

- **Usaha terbaik** : kunci menyelesaikan `egress_ip` terakhir yang diketahui sambungan daripada `proxy_logs` (tetingkap 24j, segerak, tiada cache). Cache sejuk (keluar IP tidak pernah disiasat) atau tiada baris → sambungan yang gagal masih disejukkan oleh cawangan (dirakam seperti hari ini), hanya tiada adik beradik yang dikunci.
- **Tidak pernah terminal** : cooldown ialah tetingkap kuota yang diperbaharui (`testStatus: "unavailable"`); keadaan kekal tidak pernah diperoleh daripada isyarat peringkat IP. sambungan `disableCooling` melangkau cawangan sepenuhnya.
- **Perubahan butiran kunci untuk keluarga yang disenaraikan dibenarkan** : ini ialah perubahan skop, bukan sahaja pengoptimuman adik beradik. opencode ialah pembekal `passthroughModels`, jadi sebelum cawangan ini 429 menghasilkan penguncian per-MODEL; ia kini menghasilkan sambungan cooldown — termasuk untuk operator yang menjalankan satu sambungan tanpa adik beradik langsung. Itulah kebutiran jadual peraturan kod terbuka sudah mengisytiharkan betul (`scope: "connection"`, `providerErrorRules.ts`), tidak pernah dihormati setakat ini kerana kod terbuka tiada dalam `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Cawangan menulis + `backoffLevel` cooldown sambungan yang gagal itu sendiri, mencerminkan cawangan agentrouter skop sambungan, dan mengembalikan — blok per-model dan laluan generik di bawah tidak pernah dicapai.
- **Kombo disertakan** : seperti cawangan agentrouter, skop sengaja mengabaikan `persistUnavailableState`/`isCombo` menurunkan taraf pemanggil kombo digunakan pada 429. Kunci keluar setiap model bukanlah bentuk skop yang lebih lemah, ia adalah unit yang salah: ia tidak menyatakan apa-apa tentang IP yang telah habis, jadi putaran kombo akan terus membakar satu panggilan yang dijamin-gagal bagi setiap adik beradik.
- **Keselamatan adik beradik** : adik beradik yang sudah terminal (banned/credits_exhausted) atau sudah berada dalam tempoh penyejukan yang lebih lama tidak pernah ditimpa.
- **Senarai dibenarkan eksklusif** : pelebaran `EGRESS_BUCKETED_LOCK_PROVIDERS` ialah keputusan pemilik yang jelas; tiada pendawaian generik (corak #10334/#10419). Pertanyaan adik beradik mengikat senarai dibenarkan yang sama dan bukannya mengulanginya sebagai SQL literal, jadi melebarkannya kekal sebagai perubahan satu baris.
- **Putaran IP keluar, kedua-dua arah** : tetingkap carian (24j) jauh lebih luas daripada cache keluar-IP TTL (5 min), jadi " IP terakhir yang diketahui " ialah sejarah, bukan keadaan semasa. Jika proksi sambungan diputar dalam tetingkap kunci mungkin** rindu** IP yang dikongsi dengan tulen ( IP yang direkodkan ialah yang baharu, belum habis) — dan secara simetri ia mungkin** cool adik beradik yang sejak itu berpusing jauh** dari kepenatan IP. Kes kedua menelan kos satu tetingkap cooldown adik beradik itu; kedua-duanya diterima had usaha terbaik bagi carian berasaskan sejarah.
- **kos** : dua imbasan sempadan `proxy_logs` (ditapis tetingkap melalui `idx_pl_timestamp`), hanya pada frekuensi 429. Tiada indeks baharu (penghijrahan 134 YAGNI). Diukur pada salinan DB trafik sebenar bersaiz sederhana; tika throughput tinggi memegang lebih banyak baris secara berkadar dalam tetingkap yang sama.

---

## Ciri Ketahanan Lain

- **22 strategi penghalaan** (keutamaan, berwajaran, round-robin, konteks-relay, isi-dahulu, p2c, rawak, paling kurang digunakan, dioptimumkan kos, sedar semula, set-set semula, tamat tempoh dahulu, ruang kepala, wajaran kuota, rawak ketat, auto, lkgp, dioptimumkan konteks, dioptimumkan cache, gabungan), saluran paip —, [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Tetapkan semula penghalaan sedar** (v3.8.0) — mengutamakan sambungan mengikut masa tetapan semula kuota.
- **Kemerosotan mod latar belakang** — permintaan Responses API yang melalui Selesai Sembang kehilangan `background: true` dan selesai serentak, dengan amaran dalam log. Penyedia yang menggunakan Responses API secara langsung belum menyokongnya lagi: lihat [Penyelesaian Masalah](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Pengesanan had alat dinamik** — menolak pembekal apabila had kiraan alat mencecah.
- **Undur kecemasan** — dikawal oleh `OMNIROUTE_EMERGENCY_FALLBACK`; pengendali boleh mengatasinya daripada halaman Bendera Ciri tanpa dimulakan semula. Sasaran kombo dan probe automatik (ujian akaun papan pemuka, ujian kombo langsung, penilaian) tidak pernah mengambilnya, jadi ujian melaporkan ralat akaun yang diuji itu sendiri.

---

## Apabila OmniRoute sendiri tidak dapat dihubungi

Pemutus litar pembekal, sambungan sambungan dan kunci keluar model semuanya berjalan di dalam gerbang. Jika pelanggan tidak dapat mencapai gerbang, ia mendapat ralat sambungan. OmniRoute tidak boleh memintas kegagalan itu. Pelanggan memutuskan sama ada untuk mencuba semula dan mesej yang hendak ditunjukkan.

OmniRoute gagal dengan pantas dan tidak menghantar sandaran pihak pelanggan automatik. Menghantar permintaan terus kepada pembekal semasa get laluan tidak berfungsi akan melangkau belanjawan, dasar utama, pagar dan log permintaan, dan akan mengebil akaun pembekal pengguna sendiri tanpa notis. Untuk menggunakan klien tanpa OmniRoute, tukarkannya secara eksplisit:

- `omniroute config disconnect claude` (atau `codex`) mengarahkan pelanggan kembali kepada pembekalnya sendiri. Ia berfungsi dengan get laluan dihentikan: ia hanya mengedit fail konfigurasi klien dan menggunakan semula sandaran dalam `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (atau `codex`) menghalakan klien kembali ke OmniRoute dengan tetapan disimpan semasa ia disambungkan.

- `GET /api/health` menyemak keaktifan tanpa pengesahan.
- `GET /api/health/ping` menyemak kesediaan, termasuk sama ada pangkalan data bertindak balas.
- `GET /api/monitoring/health` memberikan pemanggil yang disahkan gambaran keseluruhan kesihatan yang lebih mendalam.
- `omniroute launch <tool>` kuar `/api/monitoring/health` sebelum memulakan klien. Ia boleh memulakan gerbang tempatan secara automatik. Dengan `--no-start`, get laluan yang tidak boleh dicapai menghasilkan `GatewayUnreachable` dan kod keluar `69`.

Untuk memutuskan sambungan pelanggan daripada OmniRoute, ikuti [Kembalikan konfigurasi klien](../guides/UNINSTALL.md#revert-client-configuration).

---

## Penyahpepijatan

- Combo berwajaran menjawab `503 all_targets_cooling_down` (`Retry-After` ditetapkan, `diagnostics.excluded` menyenaraikan setiap sasaran dengan `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool telah dikonfigurasikan dan disambungkan, setiap sasaran hanya dikecualikan oleh pemasa daya tahan; amaran `[COMBO] Weighted selection: every target excluded before dispatch — …` menyatakan sebab dan baki saat. `404 no_executable_targets` daripada combo yang sama bermakna tiada pemasa daya tahan yang terlibat (tiada apa untuk dijalankan, atau setiap akaun gagal ujian ketersediaan). Dibina dalam `open-sse/services/combo/pinRecovery.ts` daripada pengecualian yang dikumpulkan dalam `targetResolution.ts`.
- Semua kunci untuk sesebuah pembekal dilangkau → semak kedua-dua keadaan pemutus litar DAN `rateLimitedUntil`/`testStatus` setiap sambungan.
- Pembekal dikecualikan secara kekal selepas tetingkap set semula → kod membaca `state` mentah dan bukannya `getStatus()`/`canExecute()`.
- Satu kunci gagal, yang lain sepatutnya berfungsi → utamakan cooldown sambungan berbanding pemutus litar.
- Hanya satu model gagal → utamakan lockout model berbanding cooldown sambungan.
- Keadaan sepatutnya pulih sendiri tetapi tidak → semak cap masa pada masa hadapan + laluan baca yang menyegarkan keadaan yang luput. Status kekal memerlukan perubahan manual.

---

## Ketidaktersediaan model yang disahkan

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` dimatikan secara lalai dan boleh didayakan tanpa dimulakan semula. Ia terpakai pada sambungan OpenAI kekunci tunggal yang berterusan dan sambungan yang serasi dengan pelengkapan sembang huluan atau titik akhir Respons yang boleh disahkan. HTTP 404 yang jelas mesti mengenal pasti model tepat yang dihantar ke huluan. Dua permintaan bebas dalam masa 24 jam mengesahkan ketiadaan untuk sambungan, semakan, titik akhir dan model itu. Pengesahan tamat tempoh 30 hari selepas pemerhatian kedua. Respons yang berjaya diterima untuk skop yang sama mengosongkannya dan perubahan kelayakan atau titik akhir memberikan sambungan yang dikemas kini semakan baharu. Probe masih boleh menyemak model, dan kegagalannya tidak menyumbang kepada pengesahan.

Penghalaan melangkau sasaran yang disahkan dan masih boleh memilih sambungan lain atau sasaran kombo. Jika tiada sasaran kekal layak kerana ketidakhadiran yang disahkan, sembang langsung mengembalikan `404 model_not_found`. Tamat tempoh tidak pernah membekalkan `Retry-After` yang menghadap pelanggan. Keterlihatan katalog dan cooldown biasa diuruskan secara berasingan.

<a id="runtime-state--agent-quick-reference"></a>

## Rujukan pantas ejen — negeri masa jalan

> Mengalihkan kata kerja daripada `AGENTS.md` → "Keadaan Masa Jalan Ketahanan" (PR #12743) supaya panduan ejen kekal di bawah belanjawan konteks 40k. Ia adalah pandangan padat, menghadap ejen bagi bahagian di atas; bahagian bernombor kekal sebagai rujukan penuh.

OmniRoute mempunyai tiga mekanisme kegagalan sementara yang berkaitan tetapi berbeza. Pastikan skop mereka berasingan apabila menyahpepijat gelagat penghalaan. Lihat [gambar rajah daya tahan 3 lapisan](../diagrams/exported/resilience-3layers.svg) (sumber: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) untuk peta sekilas pandang.

### Pemutus Litar Pembekal

**Skop** : seluruh penyedia, cth `glm`, `openai`, `anthropic`.

**Tujuan** : berhenti menghantar trafik kepada penyedia yang berulang kali gagal pada tahap upstream/service, jadi penyedia yang tidak sihat tidak memperlahankan setiap permintaan.

**Perlaksanaan** :

- Kelas teras: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution wiring: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status masa jalan API: `src/app/api/monitoring/health/route.ts`
- Pembalut kongsi: `open-sse/services/accountFallback.ts`
- Jadual keadaan berterusan: `domain_circuit_breakers`

**negeri** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: trafik biasa dibenarkan.
- `DEGRADED`: amaran awal kegagalan — band melepasi ambang kemerosotan tetapi belum lagi ambang pemutus; trafik masih mengalir, papan pemuka menunjukkan amaran. Ujian sambungan yang sah atau tetingkap senyap tanpa kegagalan baharu mengembalikannya kepada `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` mempunyai tetingkap).
- `OPEN`: pembekal disekat buat sementara waktu; pemanggil mendapat respons terbuka litar pembekal atau laluan kombo melangkau ke sasaran lain.
- `HALF_OPEN`: set semula tamat masa telah berlalu; membenarkan permintaan siasatan. Kejayaan menutup pemutus, kegagalan membukanya semula.

**Lalai** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, digunakan melalui `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` dalam `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` dalam `src/sse/handlers/chatHelpers.ts`). Pemutus keseluruhan penyedia berjalan pada `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil    | merendahkan pada | dibuka pada (`circuitBreakerThreshold`) | set semula (`circuitBreakerReset`) |
| --------- | ---------------: | --------------------------------------: | ---------------------------------: |
| OAuth     |              `5` |                                     `8` |                              `60s` |
| kunci API |              `7` |                                    `12` |                              `30s` |

Profil `local` (`2` failures / `15s`) juga wujud dalam `PROVIDER_PROFILES`, tetapi ia tidak disambungkan ke pemutus: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) hanya menerima `oauth` atau `apikey`, dan `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) mengembalikan salah satu daripada kedua-dua (penyedia tidak berdaftar mendapat `apikey`).

`PROVIDER_PROFILES` juga mentakrifkan `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) dan `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, di mana nilai setempat adalah lengai atas sebab yang sama seperti di atas: ini menguatkan** pintu tetingkap penyejukan Penyedia global ikut serta** (`PROVIDER_COOLDOWN_ENABLED`, lalai dimatikan) — entri peringkat pembekal dalam `open-sse/services/providerCooldownTracker.ts` hanya dikira sebagai penyejukan selepas kegagalan `providerFailureThreshold` di dalam `providerFailureWindowMs`, dan kemudian menyejukkan untuk `providerCooldownMs`. Mereka adalah NOT ambang pemutus langsung — tidak menala mereka mengharapkan tingkah laku pemutus. Setiap lalai boleh diganti melalui `OMNIROUTE_PROVIDER_BREAKER_*` dan `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; jadual rujukan tepat masa jalan hidup dalam `docs/architecture/RESILIENCE_GUIDE.md`.

Hanya status kegagalan peringkat pembekal yang boleh menghalang pemutus pembekal:

```ts
(408, 500, 502, 503, 504);
```

Jangan tersandung pemutus keseluruhan pembekal untuk ralat account/key/model biasa seperti kebanyakan kes `401`, `403` atau `429`. Mereka biasanya tergolong dalam cooldown sambungan atau model lockout. `403` pembekal kunci API generik harus boleh dipulihkan melainkan ia diklasifikasikan sebagai ralat provider/account terminal.

Pemutus menggunakan pemulihan malas, bukan pemasa latar belakang. Apabila `OPEN` tamat tempoh, bacaan seperti `getStatus()`, `canExecute()` dan `getRetryAfterMs()` muat semula keadaan kepada `HALF_OPEN`, jadi papan pemuka dan pembina calon kombo tidak terus mengecualikan penyedia yang telah tamat tempoh selama-lamanya.

### Cooldown Sambungan

**Skop** : satu pembekal connection/account/key.

**Tujuan** : langkau satu key/account buruk buat sementara waktu sambil membenarkan sambungan lain untuk pembekal yang sama meneruskan permintaan.

**Perlaksanaan** :

- laluan Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Akaun selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Pengiraan Cooldown: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Tetapan: `src/lib/resilience/settings.ts`

Medan penting pada sambungan pembekal:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Semasa pemilihan akaun, sambungan dilangkau semasa:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldown juga malas: apabila `rateLimitedUntil` berada di masa lalu, sambungan menjadi layak semula. Apabila berjaya digunakan, `clearAccountError()` mengosongkan `testStatus`, `rateLimitedUntil`, medan ralat dan `backoffLevel`.

Tingkah laku cooldown sambungan lalai:

- OAuth base cooldown: `5s`.
- Cooldown asas kunci API: `3s`.
- `429` kunci API harus memilih petunjuk percubaan semula huluan (`Retry-After`, pengepala tetapan semula atau teks tetapan semula boleh parse) apabila tersedia.
- Kegagalan boleh pulih berulang menggunakan pengunduran eksponen:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Pengawal gerombolan anti-gemuruh menghalang kegagalan serentak pada sambungan yang sama daripada memanjangkan tempoh bertenang atau `backoffLevel` yang meningkat dua kali .

Keadaan terminal bukan cooldown. `banned`, `expired` (yang menjadi terminal hanya selepas N cuba semula terhad melalui `EXPIRED_RETRY_MAX`), dan `credits_exhausted` bertujuan untuk kekal tidak tersedia sehingga credentials/settings berubah atau pengendali menetapkannya semula. Jangan tulis ganti keadaan terminal dengan keadaan bertenang sementara.

### Model Lockout

**Skop** : pembekal sambungan + model +.

**Tujuan** : elakkan melumpuhkan keseluruhan sambungan apabila hanya satu model tidak tersedia atau terhad kuota untuk sambungan itu.

Contoh:

- Pembekal kuota setiap model mengembalikan `429`.
- Penyedia tempatan mengembalikan `404` untuk satu model yang hilang.
- Kegagalan kebenaran mode/model khusus pembekal seperti mod Grok yang dipilih.

Kunci keluar model tinggal di `open-sse/services/accountFallback.ts` dan membolehkan sambungan yang sama terus melayani model lain.

### Panduan Penyahpepijatan

- Jika semua kunci untuk pembekal dilangkau, periksa kedua-dua keadaan pemutus pembekal dan setiap `rateLimitedUntil`/`testStatus` sambungan.
- Jika pembekal muncul secara kekal dikecualikan selepas tetingkap tetapan semula, semak sama ada kod sedang membaca `state` mentah dan bukannya menggunakan `getStatus()`/`canExecute()`.
- Jika satu kunci pembekal gagal tetapi yang lain harus berfungsi, lebih sukakan sambungan sambungan daripada pemutus pembekal.
- Jika hanya satu model yang gagal, pilih kunci model berbanding tempoh akhir sambungan.
- Jika keadaan perlu pulih sendiri, ia sepatutnya mempunyai tamat masa timestamp/reset pada masa hadapan dan laluan baca yang menyegarkan keadaan tamat tempoh. Status kekal memerlukan perubahan kelayakan manual atau konfigurasi.

---

## Pengecapan Jari TLS & Stealth

Stealth khusus penyedia (JA3/JA4, CCH, pengeliruan) didokumentasikan secara berasingan — lihat `docs/security/STEALTH_GUIDE.md` (git; tidak dikompilkan ke dalam `/docs`).

---

## Ujian ketahanan (Fasa 8 · Blok C)

Selain ujian unit untuk logik ketahanan, tiga ujian menguji runtime di bawah
keadaan tekanan/kegagalan sebenar (semuanya integrasi/nightly — tiada yang menyekat PR):

| Ujian       | Keterangan                                                                                                                                                                                        | Jalankan                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Nod fake-upstream menyuntik kependaman/reset/timeout/503 sebenar; mengesahkan bahawa pemutus litar membuka/pulih dan `checkFallbackError` mengelaskan 503 sebagai fallback yang boleh dipulihkan. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 strim setiap `createSSEStream` di bawah `--expose-gc`; gagal jika heap berkembang melebihi had siling (pengawal OOM #3069).                                                                  | `npm run test:heap`                      |
| k6 soak     | Beban berterusan terhadap `/api/monitoring/health`; ambang p95/ralat.                                                                                                                             | `k6 run tests/load/k6-soak.js` (nightly) |

Diatur oleh `.github/workflows/nightly-resilience.yml` (cron + dispatch). Dalam
`test:integration` lalai, chaos dan heap akan melangkau secara automatik (tanpa `RUN_CHAOS_INT`/`--expose-gc`).

---

## Lihat Juga

- [Panduan Seni Bina](./ARCHITECTURE.md) — Seni bina sistem dan komponen dalaman
- [Panduan Pengguna](../guides/USER_GUIDE.md) — Penyedia, kombo, integrasi CLI
- [Enjin Auto-Combo](../routing/AUTO-COMBO.md) — Pemarkahan 16 faktor, pek mod
