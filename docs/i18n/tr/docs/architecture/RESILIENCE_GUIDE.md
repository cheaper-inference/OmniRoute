# Resilience Guide (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute üç farklı ancak birbiriyle ilişkili esneklik mekanizması vardır. Her birinin kapsamı ve amacı farklıdır. Yönlendirme davranışında hata ayıklarken bunları ayrı tutun.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Kaynak: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Esneklik geçişleri için Env-vs-dashboard önceliği.** — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ortamından tohumlanan isteğe bağlı esneklik geçişleri yalnızca _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) sağlar. `resilienceSettings` bir boole varlığını sürdürdü (Kontrol Paneli →** Ayarlar → Esneklik** / `PATCH /api/resilience`, `key_value` içinde saklanır) env değerini kazanır: normalleştirme (`toBoolean`, `src/lib/resilience/settings/normalize.ts`), mevcut olduğu sürece depolanan boole değerini korur. Kontrol panelinin `false` zaten kaydettiği bir dağıtımda böyle bir env var'ı `true` olarak ayarlamak hiçbir şeyi değiştirmez — geçişi çevirir** Ayarlar → Esneklik** (veya saklanan alanı temizleyin).

## 1. Sağlayıcı Devre Kesici

**Kapsam:** sağlayıcının tamamı (örneğin, `glm`, `openai`, `anthropic`).

**Amaç:** upstream/service düzeyinde sürekli olarak başarısız olan bir sağlayıcıya trafik göndermeyi durdurun.

**Uygulama:**

- Çekirdek sınıf: `src/shared/utils/circuitBreaker.ts`
- Kablolama: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Durum API: `GET /api/monitoring/health`
- API sıfırla: `POST /api/resilience/reset`
- Sarmalayıcılar: `open-sse/services/accountFallback.ts`
- DB tablosu: `domain_circuit_breakers`

**Devletler:**

- `CLOSED` — normal trafiğe izin veriliyor
- `DEGRADED` — trafiğine hâlâ izin veriliyor ancak yüksek sağlayıcı hataları izleniyor; Yeterli başarı elde edildiğinde, geçerli bir bağlantı testinde veya son hata türü için en uzun `OPEN` tutma süresinden sonra ( `cooldownByKind` değeri, aksi takdirde `resetTimeout`, × `maxBackoffMultiplier`, en az bir bekleme süresi) yeni bir hata olmadan `CLOSED` geri döner
- `OPEN` — sağlayıcısı geçici olarak engellendi; birleşik yönlendirme onu atlar
- `HALF_OPEN` — sıfırlama zaman aşımı geçti; araştırma isteğine izin verildi

**Yapılandırılabilir varsayılanlar (`open-sse/config/constants.ts`, Kontrol Paneli → Ayarları → Dayanıklılık'ta gösterilir):**

| Sınıf        | Bozulma tarihi: | Açılış saati:   | Zaman aşımını sıfırla |
| ------------ | --------------- | --------------- | --------------------- |
| OAuth        | 5 başarısızlık  | 8 başarısızlık  | 60'lar                |
| API anahtarı | 7 başarısızlık  | 12 başarısızlık | 30'lar                |

`degradationThreshold` bir sağlayıcının `DEGRADED` ne zaman gireceğini kontrol eder; `failureThreshold` ne zaman açıldığını ve atlandığını kontrol eder. `PROVIDER_PROFILES.local` (2 hata / 15s) `open-sse/config/constants.ts` tanımlanmıştır ancak** henüz kablolu değil** : `getProviderCategory()` yalnızca `oauth` veya `apikey` değerini döndürür, dolayısıyla yerel sağlayıcılar OAuth veya API anahtarı profilini kullanır.

**Yolculuk kodları:** yalnızca sağlayıcı düzeyindeki durumlar `[408, 500, 502, 503, 504]`. Hesap düzeyindeki hatalar için NOT gezisi yapın (çoğu 401/403/429 — bekleme süresine veya kilitlemeye aittir).

**Tembel iyileşme:** `OPEN` süresi dolduğunda, `getStatus()`, `canExecute()`, `getRetryAfterMs()` durumunu `HALF_OPEN` olarak yenileyin. Aynı okumalar (ve bir sonraki başarısızlık), eski bir `DEGRADED` `CLOSED` geri döndürür. Arka plan zamanlayıcısına gerek yok.

---

### Küresel Sağlayıcı Bekleme Süresine kaydolun (pencere kapısı)

Dördüncüsü,** katılım** katman (`PROVIDER_COOLDOWN_ENABLED`, varsayılan** kapalı** ), başarısız sağlayıcıların çapraz istek hafızasını `open-sse/services/providerCooldownTracker.ts` tutar ve birleşik hedef çözümlemesi tarafından danışılır, böylece ardışık birleşik istekler, başarısız olan bir sağlayıcının yeniden yürümesini durdurur. Sağlayıcı düzeyindeki girişler `PROVIDER_PROFILES` pencere kapısını dikkate alır:

| Profil       | (`providerFailureThreshold`) sonrasındaki yolculuklar | içeride (`providerFailureWindowMs`) | (`providerCooldownMs`) için soğur |
| ------------ | ----------------------------------------------------: | ----------------------------------: | --------------------------------: |
| OAuth        |                                                  `10` |                             `15min` |                            `5min` |
| API anahtarı |                                                  `15` |                             `30min` |                           `10min` |

Eşiğin altında sağlayıcı** Olumsuz** soğutma olarak kabul edilir; bir başarı pencereyi temizler. Bağlantı düzeyindeki girişler (`provider:connectionId`), bunun yerine üstel `minRetryCooldownMs → maxRetryCooldownMs` gerilemesini korur. Geçersiz kılmalar: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regresyon koruması: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Bağlantı Bekleme Süresi

**Kapsam:** tek sağlayıcı connection/account/key.

**Amaç:** Aynı sağlayıcının diğer bağlantıları hizmet vermeye devam ederken hatalı bir anahtarı atlayın.

**Uygulama:**

- Kullanılamıyor olarak işaretle: `src/sse/services/auth.ts::markAccountUnavailable()`
- Seçim: aynı dosyada `getProviderCredentials*`
- Bekleme süresi hesabı: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ayarlar: `src/lib/resilience/settings.ts`

**Bağlantı başına alanlar:**

- bekleme süresi dolana kadar `rateLimitedUntil` — zaman damgası
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — üstel geri çekilme sayacı

**Varsayılan bekleme süreleri:**

- OAuth tabanı: 5s
- API anahtarı tabanı: 3 sn
- API anahtarı 429: yukarı akış `Retry-After`/reset headers/parseable sıfırlama metnini tercih eder
- Geri çekilme: `baseCooldownMs * 2 ** failureIndex`

**Sağlayıcı başına yeniden deneme gecikmesi.** Sağlayıcı ayrıntı sayfasında bir** Gecikmeyi yeniden dene** (Otomatik, 15 saniyeden 1 saate kadar) seçeneğini seçin. `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` kaydeder (1–21600, `PATCH /api/resilience` aracılığıyla). Hız sınırı hatası herhangi bir yukarı akış yeniden deneme ipucu taşımadığında, bu değer sağlayıcı için ölçeklendirilmiş geri çekilmenin yerini alır ve `backoffLevel` 0'a (`open-sse/services/rotationConfig.ts::overrideFor`) sıfırlar. Hız sınırlı hatanın önceliği, önce en yüksek: yukarı akış yeniden deneme ipucu, ardından bağlantı başına `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, ardından sağlayıcı başına yeniden deneme gecikmesi, ardından env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` ve ardından ölçeklendirilmiş geri çekilme. Alanı otomatik olarak kaldırır. Yalnızca hız sınırı nedenini etkiler, hiçbir zaman terminal durumlarını etkilemez.

**Sağlayıcı başına dahili `Retry-After` tavanı.** İsteğe bağlı bir `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (tamsayı, 1–2592000, `PATCH /api/resilience`, varsayılan olarak boş), yukarı akış `Retry-After` başlığından gelen bir NEW dahili beklemesini sınırlar: `checkFallbackError()` içindeki connection/model bekleme süresi, akışlı ve akışsız hata yolları (`internalRetryAfterMs`) tarafından okunan dahili bekleme, anahtar sağlığı duraklaması ve Codex rotasyonu bekleme süresi. Etkin profile `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) olarak çözümlenir. Tüzük:

- Yalnızca ayar kaydedildikten sonra oluşturulan beklemeler sınırlanır; Halihazırda saklanan bekleme süreleri orijinal zamanlarında sona erer.
- Tavan ayarlandığında `Retry-After` kesin olarak okunur: pozitif tam saniyeler veya gelecekteki bir HTTP tarihi. `60junk`, `-1`, `0`, `1.5` ve süresi dolmuş tarihler atılır ve geçerli bir `X-RateLimit-Reset` daha sonra orijinal süresiyle uygulanmaya devam eder (hiçbir zaman sınırlanmaz).
- Açık kural bekleme süreleri, günlük (TPD), haftalık ve oturum kota yolları, gövde/`RetryInfo` ipuçları ve sentetik ağ geçidi yeniden bildirimi kendi son tarihlerini korur.
- İstemcilere geri gönderilen `Retry-After` akış ve akış dışı hatalarda, bir değeri olsun ya da olmasın, bu ayar tarafından sınırlanmaz: yukarı akışta gönderildiği gibi kalır ve yalnızca `CLIENT_RETRY_AFTER_MAX_SECONDS` tabidir.
- Değeri olmayan bir sağlayıcı önceki davranışı aynen korur. Özellik bayrağı yok.

**Gök gürültüsüne karşı sürü koruması:** Bekleme süresinin aşırı uzatılmasından veya `backoffLevel` iki kez arttırılmasından kaynaklanan eşzamanlı arızaları önler.

**Eşzamanlılık sınırı 429'lar geri çekilme merdivenini tırmanmaz.** Bünyesinde bir eşzamanlılık sınırı rapor eden bir `429` ("çok fazla eşzamanlı istek", "eşzamanlılık sınırı", "paralel istek sınırı", GLM `并发数过高`) hesabın sağlıklı ancak meşgul olduğu anlamına gelir. `checkFallbackError()` `concurrency_limited` nedenini döndürür: şimdi bir sonraki bağlantıya geçin, bunu sabit bir `CONCURRENCY_LIMIT_COOLDOWN_MS` (1'ler) veya yukarı akış yeniden deneme ipucu için soğutun, `backoffLevel` değiştirmeden tutun ve `skipProviderBreaker` ayarlayın. Açık bir kota gövdesi yine de kazanır, dolayısıyla kota modeliyle de eşleşen bir gövde kota kararı olarak kalır. Algılama: `src/shared/utils/classify429.ts` `looksLikeConcurrencyLimit()` ; karar: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (kırıcının `FailureKind`) değişmemiştir ve bu gövdeler için hâlâ `rate_limit` okur.

**Akış içeriği duraklamaları hesabı soğutmaz.** İçerik duraklaması gözlemcisi (`open-sse/utils/streamHandler.ts`) zamanında hiçbir model çıkışı göndermeyen bir akıştan vazgeçtiğinde, `markAccountUnavailable()` bağlantıdaki hatayı kaydeder ancak bekleme süresini ayarlamaz: duraklama bu isteğe aittir, çoğunlukla henüz çıktısı olmayan uzun bir akıl yürütme dönüşüdür. Operatörler `resilienceSettings.streamStallCooldown.enabled` (varsayılan `false`) ile tekrar kaydolabilirler.

**`p2c` hesap seçimi için gecikme sinyalini etkinleştirin.** Gönderilen her deneme, ilk bayta kadar geçen süreyi ve bağlantı başına (ve bağlantı + modeli başına) sonucunu bir bellek içi geçiş penceresinde kaydeder: 15 dakika içindeki son 20 örnek (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` `src/sse/handlers/chatHelpers.ts` kaydedilir). `resilienceSettings.p2cLatency.weight` `0` üzerinde olduğunda (0-20 aralığı, varsayılan `0` = kapalı), `src/sse/services/auth.ts` `compareP2CConnections()` çiftin her adayına `weight` puanı ekler. Bunun yarısı, daha hızlı olan adaya oranla gecikmeden (iki kat daha yavaş, tam yarıyı alır) ve yarısı da yuvarlanma hatası oranından gelir. Bu terim yalnızca her iki adayın da en az 3 örneğe sahip olması durumunda geçerlidir; dolayısıyla yeni hesaplar cezalandırılmaz ve tavanı, kota bloke edilen ve kotası tükenen cezaların altında kalır. Bu kural, yavaş bir hesabın daha önce denenmemiş bir hesaba karşı beraberlik kazanmaya devam ettiği, dolayısıyla denenmemiş olanın ilk örneklerini asla alamadığı anlamına gelir. `p2cLatency.oneSidedFloorMs` (0-600000 aralığı, varsayılan `0` = kapalı) tek taraflı bir karşılaştırmayı tercih eder: yalnızca bir adayın 3 örneği olduğunda, tabana göre ölçülen ortalama TTFB tabanın üzerindeyse (zemin iki katı tam yarıyı alır) artı hata oranının yarısını alırsa gecikme cezasını alır. Denenmeyen aday asla cezalandırılmaz. Kendine ait bir devre eklemez: Arızalı hesaplar hâlâ bekleme süresi, kilitleme ve devre dışı bırakma katmanları tarafından yönetilir. Tek taraflı zemini eklemek için `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` veya `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ile ayarlayın.

**Akıl yürütme çerçeveleri içerik duraklama bütçesini yeniden başlatır.** Bir akıl yürütme modeli, ilk görünür belirtecinden önce dakikalarca düşünebilir: Claude düşünme metni boş olabilecek `thinking_delta` çerçevelerini akıtır ve Yanıtlar API bir akıl yürütme öğesini birbiri ardına akıtır. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) bu kareleri tanır ve gözlemci, dönüşü iptal etmek yerine her biri için bütçesini yeniden başlatır. Bunlar hala model çıktısı değil, dolayısıyla yalnızca akıl yürütmeyle biten bir dönüş hala boş olarak bildiriliyor ve akıl yürütmeyi durduran ve yalnızca kalp atışı gönderen bir dönüş yine de bekçi köpeğini şaşırtıyor.

Kiro boş olmayan imzaya sahip ikili `reasoningContentEvent` çerçeveleri, yürütücü aracılığıyla bu muhakeme faaliyetini boş bir `reasoning_content` deltası olarak korur. İmza iletilmiyor. Meta veriler, eksik çerçeveler ve boş imzalar içerik bütçesini yeniden başlatmaz; bağımsız aktif akış zaman aşımı ve istemci iptali hala geçerlidir (`open-sse/executors/kiro/reasoning.ts`).

**Terminal durumları (NOT bekleme süreleri):**

- `banned` —, yasaklı anahtar kelime / hesap yasağı tespiti ile ayarlanır (bkz. [BAN_DETECTION](../security/BAN_DETECTION.md) ). İstek başına yukarı akış retleri (`request_rejected`, örn. Anthropic OAuth 403 "İsteğe izin verilmiyor") bunu asla ayarlamaz: bağlantı ve model başına sayılırlar ve `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 saat) ile sınırlı artan bir bekleme süresiyle bu modeli rotasyondan çıkarırlar veya hiçbir model bilinmediğinde bağlantıyı soğuturlar — `open-sse/services/requestRejectedStreak.ts`
- `expired` (sınırlı yeniden denemelerden sonra terminale geçişler — `EXPIRED_RETRY_MAX = 3` üstel gerileme ile — böylece geçici OAuth hataları, hesap kalıcı olarak devre dışı bırakılmadan önce kendi kendini onarabilir)
- `credits_exhausted`

Bunlar, kimlik bilgileri değişene veya operatör bunları sıfırlayana kadar devam eder. Geçici soğuma durumuyla terminal durumlarının üzerine yazmayın.

**Tembel iyileşme:** `rateLimitedUntil` sona erdiğinde bağlantı tekrar uygun hale gelir. Başarılı kullanımda `clearAccountError()` tüm hata alanlarını temizler.

### Bağlantı başına soğutmayı devre dışı bırakma (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` her geçici arızada bağlantıyı yönlendirilebilir tutar. Hata hala kaydediliyor (`lastError`, `errorCode`), ancak:

- ısrarlı soğutma asla yapışmaz: `src/lib/db/providers.ts` `buildMergedConnectionUpdate()` hangi yazar onları ürettiyse, gelecekteki bir `rateLimitedUntil`, geçici bir `testStatus` (`unavailable` / `rate_limited`) ve `stripTransientCoolingForOptOut()` `backoffLevel` `src/lib/db/providers/coolingOptOut.ts`) bırakır; `setConnectionRateLimitUntil()` işlem dışıdır;
- bayrağın etkinleştirilmesi halihazırda devam edenleri temizler ve `clearCoolingForOptedOutConnections()` başlangıçta bu tür satırları tarar;
- model kilitlemeleri (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex alt (codex/spark) bekleme süreleri, bağlantı kapsamlı devre kesici, bağlantı başına birleşik soğuma izleyicisi, hesap semafor bloğu ve hız sınırı yöneticisinin yukarı akış duraklatmalarının tümü okunan `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s önbellek).

Terminal durumları (`banned`, `expired`, `credits_exhausted`, `deactivated`) hala bağlantıyı keser ve aynı şekilde soğutma yerine operatör politikası olan Claude "ekstra kullanımı engelle" harcama koruması (`lastErrorSource: "extra_usage"`) da yapar. Sağlayıcı çapındaki mekanizmalar (sağlayıcı devre kesici, sağlayıcı bekleme süresi penceresi) etkilenmez.

### Claude OAuth kullanım duvarı: düşük öncelikli şerit + oturum sınırı sıfırlama

**Kapsam:** bir Claude aboneliği (OAuth) bağlantısı. Her iki özellik de** bağlantı başına katılım** ( → Claude bölümünü → `lowPriorityMode` / `autoLimitReset` bağlantısını `providerSpecificData` içinde düzenleyin, her ikisi de varsayılan olarak kapalıdır) ve Claude Code'un `/low-priority` ve `/limit-reset` komutlarını yansıtın ( Claude Code 2.1.263'ten alınan banka sözleşmesi).

**Uygulama:**

- Durum makinesi + yanıt sınıflandırması: `open-sse/services/claudeLowPriority.ts`
- status/claim istemcisini sıfırlayın: `open-sse/services/claudeLimitReset.ts`
- Yürütücü kancası (başlık enjeksiyonu + aynı hesabın yeniden denemesi): `open-sse/executors/base.ts::execute()`
- Etkinleştirme kalıcılığı: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Tetiklemek:** başlıkları `anthropic-ratelimit-unified-status: rejected` taşıyan 5 saatlik kullanım duvarı — a `429` ve hesap uygun olduğunda `anthropic-ratelimit-unified-slow-offer: treatment`. 429 numaralı ilk duvarın önüne hiçbir şey gönderilmez; birleşik başlıklara sahip olmayan bir patlama 429, normal bekleme süresi yolundan geçer.

**Düşük öncelikli şerit** (`lowPriorityMode`):

- 429 numaralı duvarda icracı teklifi kabul eder ve hemen yeniden deneme yapar.** Aynı** `anthropic-usage-limit: slow` ile hesap; şerit, duyurulan `anthropic-ratelimit-unified-reset` (+ 60s ödemesi) kadar aktif kalır ve bu penceredeki her istek, başlığı taşır. Ele geçirilen 429 hiçbir zaman `handleChatCore` ulaşmaz, dolayısıyla bağlantı** Olumsuz** bekleme süresine girer ve döndürülmez.
- sonraki yanıtlarda `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` şeridi koruyun; `slot_busy` (429) veya bir `529` sunucunun `anthropic-ratelimit-unified-slow-retry-after` bekleyin (varsayılan 20 saniye, kıskaç 5-600 saniye, ±%30 titreşim) ve `anthropic-ratelimit-unified-slow-max-wait` (varsayılan 20 dakika, kıskaç 1 dakika – 6 saat) — ile sınırlanarak şerit bitiminden sonra ve 10 dakikalık bir bekleme süresi yeniden kabulü bloke ederek yeniden deneyin. Bekleme ayrıca, isteğin kendi yukarı akış başlangıç zaman aşımından (`resolveFetchStartTimeout`, varsayılan olarak 10 dakika) geriye kalan değer eksi 5 saniyelik bir kenar boşluğu ile sınırlandırılır: bu sınır olmadan, 20 dakikalık varsayılan maksimum bekleme, istekten daha uzun süre dayanır ve uyku, beklemenin ortasında iptal edilir ve zarif `max_wait` end + soğuma yerine bir `TimeoutError` ortaya çıkar.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h pencere geçişi veya `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ücretli fazlalık artık duvarı kapladığından herhangi bir durumda `extra_usage` olarak sona erer) şeridi sonlandırın; yanıt daha sonra normal soğuma yoluna akar. `budget_exhausted` açıklanan bütçe sıfırlanana kadar hatırlanır (≤ 8 gün).
- Duvar kontrolü, uygulayıcının kendi 400 güdümlü intra-girişim yeniden denemesinden (bağlam düzenleme, thinking/effort kelepçeleri, param otomatik öğrenme) sonra çalışır, böylece soğuma yoluna ulaşmak yerine yalnızca bu yeniden denemelerden birinde yüzeye çıkan bir duvar (429) hala durdurulur.
- Durum, bağlantı başına bellektedir (yeniden başlatma, yeniden kabul için ekstra bir duvar 429'a mal olur).

**Oturum sınırı sıfırlama** (`autoLimitReset`, her ikisi de açıkken şeritten önce denendi):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` bloğu; `arm: "reset"` ve `available: true` olduğunda, `{ "program": "juniper_tide" }` ile `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` UUID organizasyonu, önyükleme geri dönüşü).
- `result: reset|not_limited` → istek tam hızda yeniden denenir (yavaş başlık yok). `already_used` / `not_offered` notu `next_available_at` (varsayılan bir hafta); herhangi bir başarısızlık 15 dakika geriler. Sıfırlama haftada bir kez yapılır ve yine de haftalık sınıra dahil edilir.

Regresyon korumaları: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Biriktirilmiş sıfırlamaları otomatik uygula

**Kapsam:** Codex ve Claude aboneliği (OAuth) bağlantıları.** Kaydol** : `bankedResetAutoApply` ayarı varsayılan olarak kapalıdır ve `dry-run` modundadır (Ayarlar → AI → Sıralı sıfırlamaları otomatik uygula).

**Amaç:** Bir hesap kullanım duvarına çarptığında, operatörün Sağlayıcı Sınırları sayfasında "Kullan" tuşuna basmasını beklemek yerine, banka sıfırlamalarını kendi başına harcayın.

| Kredi türü (`creditTypes`) | Neler kurtarıldı                                   | Nerede çalışıyor                                           |
| -------------------------- | -------------------------------------------------- | ---------------------------------------------------------- |
| `codexCredits`             | Codex kredileri sıfırla                            | arka plan işi, her 60 saniyede bir                         |
| `claudeCredits`            | Claude banka hibeleri (`GRANT` kredileri)          | arka plan işi, her 60 saniyede bir                         |
| `claudeSessionReset`       | Claude haftalık oturum sınırı sıfırlama (yukarıda) | hesap başına geçişle aynı politika aracılığıyla istek yolu |

**Uygulama:**

- Saf karar (her iki yol için belirlenmiş tek kural): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Arka plan işi: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` başladı)
- Claude istek yolu kapısı: `src/lib/usage/claudeSessionResetPolicy.ts`, `open-sse/services/claudeLimitReset.ts` `setClaudeLimitResetPolicy()` aracılığıyla kayıtlı
- Geçmiş, büyük harfler ve web kancası: `src/lib/usage/bankedResetAudit.ts`
- Geçmiş API: `GET /api/settings/banked-reset-auto/history?limit=50` (yönetim yetkilendirmesi)

**Karar sırası** (ilk başarısız kural kaydedilen nedendir):

1. Özellik kapalı, kredi türü kapalı veya hesap kapsam dışı (`accountScope` `all` / `selected` artı hesap başına `connections` haritası).
2. İsteğe bağlı UTC planının dışında (`startHourUtc` > `endHourUtc` gece yarısını geçer).
3. Son 24 saatin sınırları: herhangi iki kullanım arasındaki `maxPerAccountPerDay` (1), `maxPerDay` (3) ve `minSpacingMinutes` (30).
4. Tetikleyici: Duvarla çevrili bir `session` veya `weekly` penceresi ( `getQuotaWindowStatus().reachedThreshold` değil `isAccountQuotaExhausted()` okunur; bu, yalnızca harcanan her pencerede bir hesabı rapor eder) veya en az `expiringCreditMinUsedPercent` (50) kullanan bir hesapta `expiringCreditHours` (24) içinde süresi dolan bir kredi.
5. Doğal sıfırlama koruması: duvarlı 5 saatlik pencere `sessionResetGuardMinutes` (90) içinde veya duvarlı haftalık pencere `weeklyResetGuardHours` (12) içinde sıfırlandığında atlayın.
6. Haftalık kat: Haftalık kalan `weeklyFloorPercent` (10) altında olduğunda 5 saatlik sıfırlamayı atlayın.
7. `last-resort` modu: aynı sağlayıcının kapsam dahilindeki başka bir hesabında her iki pencerede de en az `poolHeadroomPercent` (10) kaldığında atlayın. Süresi dolan kredi tetikleyicileri bunu atlar.
8. `dry-run` bir satırı kaydeder ve hiçbir şeyi ödemez; `last-resort` ve `eager` kullanın.

Kota verilerinin eksik olması hiçbir zaman bir kullanımın kilidini açmaz: bilinmeyen bir sıfırlama süresi veya haftalık kullanım atlamaları.

**Claude oturumu sıfırlama:** özellik kapalıyken veya `claudeSessionReset` kapalıyken, hesap başına `autoLimitReset` geçişi tam olarak daha önce olduğu gibi karar verir. Her ikisi de açıkken bu özellik, hesap başına geçişlerin yerini alır: kapsam dahilindeki bir hesap, yalnızca politika izin verdiğinde talepte bulunabilir ve `dry-run` modunda hiçbir talepte bulunulmaz.

**Emniyet:** iş, onay başına en fazla bir kredi kullanır, kredileri listelemeden önce karar verir (atlanan bir hesap hiçbir zaman listelenmez), `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` idempotency anahtarlarını kullanır ve başarısız bir listeleme veya kullanımdan sonra bir hesabı 1 saat süreyle yedekler. Her ödeme, başarısızlık ve prova kararı `audit_log` yazılır (`action: "bankedReset.redeem"`, belirteç veya kredi kimliği yoktur); büyük harfler bu satırlardan sayılır, böylece yeniden başlatmalarda hayatta kalırlar. Başarılı kullanımlar aynı zamanda `provider.reset_redeemed` web kancasını da tetikler.

Regresyon korumaları: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Oturum benzeşimi (#7274)

**Kapsam:** bir bağlantıya sabitlenmiş bir istemci oturumu (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` başlığı)** herhangi** sağlayıcı.

**Amaç:** istekler arasında çok yönlü bir aracıyı (Claude Code, yardımcı, özel aracılar) aynı hesapta tutarak hesaplar arası bağlam kaybını ve hesap başına oturum durumu olan sağlayıcılarda tekrarlanan soğuk başlatma 429'ları azaltır.

**Uygulama:**

- TTL çözünürlüğü: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Yeni pinler: `fill-first`, `priority` ve `cost-optimized` yeni bir oturumu öncelik sırasına göre ilk uygun hesaba sabitler (hesapların eşzamanlılık sınırında atlanması), böylece daha düşük öncelikler yalnızca yük devretmede kalır. Diğer hesap stratejileri onu en az kullanılan hesaba (`startsNewSessionsOnLru()`) bağlar.
- Başlık çıkarma (genel, herhangi bir sağlayıcı): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Kalıcı pin tablosu: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Ayar: `sessionAffinityTtlMs` (ms cinsinden global TTL, `0` devre dışı bırakılır) — `src/lib/db/settings.ts`. Önceden yapılandırılmış herhangi bir Codex TTL yeni varsayılan olarak taşıyan `124_generic_session_affinity_ttl.sql` geçişiyle Yalnızca Codex `codexSessionAffinityTtlMs` yeniden adlandırıldı.

#7274 önce, `resolveSessionAffinityTtlMs()`, `codex` dışındaki tüm sağlayıcılar için `0` sabit bir şekilde bağlanıyordu; bu nedenle, sabitleme mekanizması ve başlık çıkarma zaten sağlayıcıdan bağımsız olmasına rağmen TTL ayarının (ve oturum başlıklarının) başka hiçbir yerde etkisi yoktu. Düzeltme bu erken dönüşü ortadan kaldırdı; TTL artık genel olarak `0` üzerinde ayarlandığında her sağlayıcı için aynı şekilde geçerlidir.

Üç oturum benzeşimi başlığı hiçbir zaman yukarı akışa iletilmez — uygulayıcıları, istemci üstbilgilerini aktarmak yerine sıfırdan kendi yukarı akış başlıklarını oluştururlar, dolayısıyla bu yalnızca dahili bir korelasyon kimliği olarak kalır.

### İptal edilen bir kimlik bilgisinin ardından yük devretme (`revokedCredentialFailover`)

**Kapsam:** bir istemci isteği (birleşik isteğin her hedefi onu paylaşır). Katılım; yok veya `any-account` varsayılan yük devretmeyi korur.

**Amaç:** bir hesap iptal sınıfı 401 (`token_invalidated`, `token_revoked`, reddedilen yenileme belirteci, devre dışı bırakılmış hesap) ile yanıt verdiğinde, varsayılan yönlendirici isteği bir sonraki hesapta yeniden oynatır. Bir üst çalışma alanını paylaşan OAuth lisansları için (örneğin birkaç ChatGPT Business/Team koltuğu), aynı çalışma alanının kardeş koltuğunda iptal edilen koltukta başlayan bir konuşmayı tekrar oynatır. 401'i yüzeye çıkarmayı tercih eden operatörler bu yük devretmeyi sınırlayabilir veya kapatabilir.

- Ayar: `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (varsayılan), `other-workspace` (aynı `providerSpecificData.workspaceId` sahip hesapları atla, Codex `chatgpt-account-id` olarak gönderdiği değer) veya `none` (sağlayıcının başka bir hesabı yok; istemci 401'i alır). `providers` sağlayıcı kimliği başına `mode` geçersiz kılar. Şema: `src/shared/validation/settingsSchemas.ts`; çözünürlük: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Uygulama: `src/sse/handlers/chat/revokedCredentialFailover.ts` (sınıflandırıcı ve istek kapsamlı koruma), `src/sse/handlers/chat.ts` `handleSingleModelChat` bağlanmıştır. Koruma bloklarındaki birleşik hedef, istek kapsamlı bir kod olan `revoked_credential_failover_blocked` ile yerel olarak yanıtlanır, böylece hiçbir zaman çevrilmeyen hesap soğutulmaz.
- Yalnızca istek üzerine yük devretme değişir. İptal edilen hesap, daha önce olduğu gibi `markAccountUnavailable` ve yenileme yolu ile işaretlenmeye devam ediyor ve daha sonraki bir istek normal şekilde yönlendiriliyor. Çalışma alanı kimliği olmayan hesaplar hiçbir zaman bir çalışma alanı kimliği paylaşan hesaplar olarak değerlendirilmez; çok hoşgörülü olduğunda `none` kullanın.

Regresyon koruması: `tests/unit/revoked-credential-failover.test.ts`.

### Özel yönetilen oturum bağlantı kiralamaları

**Kapsam:** etkin yönetilen bir HTTP client/session uygun bir OmniRoute bağlantısına sahiptir.

**Amaç:** İstekler arasında sert bir yönlendirme çitine ihtiyaç duyan istemciler için dayanıklı, özel bağlantı sahipliği sağlayın. Bu, yumuşak süreklilik tercihi olan oturum benzeşiminden farklıdır: özel bir kiralama, SQLite yaşam döngüsü durumunu sürdürür, küresel aktif sahip ve aktif bağlantı benzersizliğini zorlar ve sağlayıcı gönderiminden önce eski bir nesli reddeder.

Bu özellik, API anahtarı başına etkinleştirilebilir. Yönetilen bir anahtarın `lease:exclusive` kapsamına ve açık, boş olmayan bir `allowedConnections` listesine sahip olması gerekir. Herhangi bir HTTP istemcisi yaşam döngüsü uç noktasını kullanabilir; istemci adı, kullanıcı aracısı, sağlayıcı, OAuth yöntemi veya modeli gerekmez. Kira sözleşmesi bir modele değil bir bağlantıya sahiptir; bu nedenle, bağlantı normalde uygun kalırken model değişikliği bağlayıcılığı korur. Normal model, kota, sistem durumu, bekleme süresi ve izin verilenler listesi kuralları geçerli olmaya devam eder ve aynı nesli başka bir ücretsiz uygun bağlantıya geçirebilir.

Yaşam döngüsü, JSON eylemleri `acquire`, `renew` ve `release` ile `POST /api/v1/session-leases`. Yönetilen çıkarım istekleri, opak `X-OmniRoute-Lease-Owner` değerini ve tam `X-OmniRoute-Lease-Generation` sunar. Sahibi `vlo_` ve ardından 43 base64url karakterini kullanıyor; yalnızca SHA-256 karması saklanır. Her son gönderim çiti aynı zamanda kimliği doğrulanmış API anahtarını ID ve aktif bağlantı ID de bağlar. Kira kontrolü başlıkları günlüklerden, tutulan istek anlık görüntülerinden ve yukarı akış yürütücü başlıklarından kaldırılır.

Sıradan yönlendirmede uygun yönetilen adaylar varsa ancak her ücretsiz aday yabancı bir aktif kiralama tarafından kullanılıyorsa OmniRoute, HTTP `429`, kiralama kapasitesi kullanılamıyor kodunu, kapasite için bekleme durumunu ve ilgili en erken geçerlilik süresinden türetilen sınırlı bir `Retry-After` döndürür. Sıradan boş uygunluk, kira çekişmesi değildir ve mevcut yönlendirme hatası anlamını korur.

İlgili mekanizmalar ayrı kalır:

- OAuth oturum doluluğu, OAuth hesapları için süreç yerel yumuşak dağıtımıdır.
- Hesap semaforları istek-eşzamanlılık izinlerini verir ve istek tamamlandığında sona erer.
- Özel yönetilen oturum kiralamaları, nesil çiti ile dayanıklı yaşam döngüsü mülkiyetidir.

---

## 3. Model Kilitleme

**Kapsam:** sağlayıcı + bağlantısı + modeli üçlü.

**Duruma göre temel kapsam:** Başarısızlık durumu, kilitlemenin hangi anahtara yazacağına karar verir ( `open-sse/services/accountFallback/exactModelLock.ts` `resolveLockoutScope()` ):

- `429` / `403` / `402` — bir kota veya yetki sinyali — kilitleme** kota ailesi** : kodeks için tüm `codex` / `spark` kapsamı (bağlantının her `gpt-5*` modeli), diğer sağlayıcılar için `getQuotaScopedModelForProvider()`.
- `404` çıplak modeli kilitler (`getModelLockKey()` `not_found` daraltır).
- Diğer herhangi bir durum — `5xx` transport/server hataları ve OmniRoute kalite doğrulamasından kendi sentezlediği `502` — kilitler** bire bir aynı** yalnızca provider/connection/model tuple. Bir modeldeki kötü akış, hesabın kotası hakkında kanıt değildir; bu kuraldan önce, `codex/gpt-5.6-luna` boş bir yanıt, bu bağlantının her `gpt-5*` modelini, kotasına dokunulmadan 2-30 dakika boyunca (artan) yönlendirmeden kaldırıyordu.
- Arayanın açık `scope` seçeneği her zaman kazanır (Antigravity `"exact"` geçer).

**Amaç:** Yalnızca bir model kullanılamadığında veya kota sınırlı olduğunda tüm bağlantıyı devre dışı bırakmaktan kaçının.

**Örnekler:**

- Model başına kota sağlayıcıları 429 değerini döndürüyor
- Yerel sağlayıcılar eksik bir model için 404'ü döndürüyor
- Sağlayıcıya özgü mode/model izin hataları (ör. Grok modları)

**Uygulama:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Bekleme Süreleri Kontrol Paneli (v3.8.0)

UI: Ayarlar → Model Bekleme Süreleri (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Etkin kilitlemeleri şununla listeler: sağlayıcı, bağlantı, model, neden, expiresAt. Operatörler bir modeli karttan manuel olarak yeniden etkinleştirebilir.

**REST API:**

- `GET /api/resilience/model-cooldowns` — aktif kilitlemeleri listele
- `DELETE /api/resilience/model-cooldowns` — manuel olarak yeniden etkinleştirildi. Gövde: `{provider, connection, model}`. Yazar: yönetim.

### Bekleme Yöneticisi

UI: → Bekleme Yöneticisinin (`src/app/(dashboard)/dashboard/resilience/cooldowns/`) izlenmesi.

Her sağlayıcı sayfasını açmak yerine, geçici bir nedenden dolayı yönlendirmesi bozulan her bağlantı için bir sayfa. Bağlantı bekleme sürelerini, model kilitlemelerini ve terminal durumlarını listeler, bunları bağlantı başına, bir seçim için veya bir sağlayıcının tüm bağlantıları için temizler ve en çok ayarlanan bekleme süresi kurallarını düzenler: `streamStallCooldown.enabled` ve OAuth / API-anahtarı `connectionCooldown` temel bekleme süresi ve maksimum geri çekilme adımları ( `PATCH /api/resilience` aracılığıyla kaydedilir). Terminal durumları (`banned`, `expired`, `credits_exhausted`) listelenir ancak burada hiçbir zaman temizlenmez.

**Hata bekleme süresi kuralları** aynı sayfadaki kart, operatör hatası kurallarını (`settings.providerErrorRules`) ve sağlayıcı başına tümünü yakalama varsayılanlarını (`settings.providerErrorDefaults`) `PATCH /api/settings` — kadar düzenler, bunların nasıl eşleştiğini öğrenmek için §7'nin altındaki "Operatör tarafından bildirilen kurallar"a bakın. Süreler Varsayılandır (açık bir bekleme süresi yoktur), 30 dakika, 1 saat, 5 saat, 24 saat veya özel 1 ila 43.200 dakika (30 gün).

**REST API** (`src/lib/resilience/cooldownManager.ts`, yetki: yönetim):

- durumu, kalan bekleme süresini, geri çekilme düzeyini, son hata türünü ve model kilitlemelerini içeren `GET /api/resilience/cooldowns[?provider=]` — bağlantıları (kimlik bilgisi yok)
- `POST /api/resilience/cooldowns` — gövdesi `{connectionIds: string[]}` veya `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` döndürür

### Kilitleme ayarları UI + başarı-düşüş kurtarma (v3.8.23)

Model kilitleme, her zaman açık olan sabit kodlu davranıştan, kendi ayar kartına ve kendi kendini onaran bir kurtarma yoluna sahip, tamamen yapılandırılabilir, isteğe bağlı bir özelliğe dönüştü.

**Ayarlar kartı:** Ayarlar → Model Kilitleme (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Bu** belirgin** yukarıdaki salt okunur `ModelCooldownsCard` (yalnızca aktif kilitlemeleri listeler_) — yeni kart _parametreleri yapılandırır_. Varsayılanlar `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) yayınlanır:

| Ayar                    | Varsayılan                       | Anlam                                                                          |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Ana geçiş — modeli kilitlemesi** varsayılan olarak kapalı** .                  |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Model kapsamlı bir hata olarak sayılan yukarı akış durumları.                  |
| `baseCooldownMs`        | `120_000` (120 sn)               | İlk arıza için başlangıç kilitleme süresi.                                     |
| `maxCooldownMs`         | `1_800_000` (30 dk)              | Artan bekleme süresinin sınırı.                                                |
| `maxBackoffSteps`       | `10`                             | Maksimum üstel geri çekilme yükseltme adımları.                                |
| `useExponentialBackoff` | `true`                           | Tekrarlanan başarısızlıkların bekleme süresini katlanarak artırıp artırmadığı. |

Ayarlar, normal ayarlar deposunda kalır ve esneklik ayarları şeması aracılığıyla doğrulanır; kart `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` ile) ve `maxBackoffSteps` sıkıştırır.

**Başarı-düşüş kurtarma:** iyileşme** Olumsuz** tamamen zamanlayıcının sona ermesi. Sağlıklı bir yanıt, modelin başarısızlık geri sayımını geriye doğru yürütür, böylece pencerenin ortasında iyileşen bir model, zamanlayıcısından önce yükselmeyi durdurur (ve temizler). Başarılı bir kombo hedefte `open-sse/services/combo.ts`, `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) çağırır;** yarımlar** saklanan `failureCount` (`Math.floor(failureCount / 2)`); `0` ulaştığında kilitleme girişi tamamen silinir. `recordModelLockoutFailure()` karşılığı, yükseltme penceresi içindeki arızalarda sayımı artırır (ve bekleme süresini artırır). Bu başarı düşüşü, düz zamanlayıcının sona — ek olarak her iki yol da bir modeli yeniden etkinleştirebilir.

### Çapraz Anahtar Modeli Bekleme Süresi (etkin, varsayılan olarak kapalı)

**Kapsam:** sağlayıcının her connection/key sağlayıcı + modeli.

**Amaç:** Tek bir geçici yukarı akış kesintisinin anahtar havuzunun boyutuyla çarpılmasını önleyin. Bir sağlayıcının birkaç farklı anahtarı aynı modele geçici bir sunucu hatasıyla yanıt verdiğinde, kalan anahtarlar arasında geçiş yapmak aynı hatayla ilgili tüm girişimleri boşa çıkarır. Koruma devreye girdiğinde modeli ALL tuşları üzerinde kısa bir süreliğine soğutur, böylece yönlendirme hemen kardeş modele veya hedefe ilerler; aynı sağlayıcıdaki diğer modeller uygun olmaya devam eder.

**Uygulama:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` `markAccountUnavailable()` kaydedildi, `open-sse/services/accountFallback.ts` `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` tarafından danışıldı ve `clearModelLock()`, `decayModelFailureCount()` (sağlıklı yanıt) ve `clearAllModelLockouts()` tarafından temizlendi. `scanTransientModelLock()` ve kombo bekleme süresi yardımcısı, `cross_key_model_cooldown` nedenini kısa kombo yeniden deneme beklemeleri için geçici olarak sınıflandırır.

**Değişmezler:**

- `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` olmadığı sürece kapalıdır (varsayılan `false`).
- Yalnızca >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` sonra açılır (varsayılan `2`)** belirgin** `connectionId` aynı `(provider, model)` `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (varsayılan `120000`) içinde uygun bir durumla başarısız olur.
- Bir anahtarın sürekli arızalanması onu asla tetiklemez; soğuma süresi dolduğunda arıza penceresi sıfırlanır.
- `429` listelenmiş olsa bile asla sayılmaz; yalnızca geçici 5xx kodları kabul edilir (varsayılan `502,503,504`).
- Bekleme süresi `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (varsayılan `45000`); sona erme tembeldir ve eski failures/entries sınırlı bir harita ile okuma ve yazma sırasında budanır, böylece durum bellek sızdırmaz.
- İsteğe bağlı sağlayıcı filtresi: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (virgülle ayrılmış standart kimlikler, = tüm sağlayıcıların ayarını kaldırın).

Regresyon koruması: `tests/unit/cross-key-model-cooldown.test.ts`.

**Durum:** lokavtlar yapılıyor** bellek içi** ( `ModelLockoutEntry` `provider:connectionId:model` tarafından anahtarlanan işlem başına `Map`, `provider:connectionId:exact:model` tarafından tam kapsam kilitleri), DB — kalıcı değiller, yeniden başlatıldığında kaybolurlar. _settings_ kalıcıdır; aktif kilitleme _state_ geçicidir.

---

## 4. Kota-Paylaşım Eşzamanlılık Kontrolü (v3.8.36)

Abonelik hesapları (GLM, MiniMax vb.) genellikle yalnızca ~ 1-3 eşzamanlı isteği kabul eder; bunun aşılması 429'ları ve bekleme sürelerini tetikler. Bu durum akut** kota paylaşımı** (`qtSd/…`) birden fazla API anahtarının bir yukarı akış hesabını paylaştığı kombinasyonlar. Üç katman, paylaşılan bir hesabın su basmasını önler.

### Bağlantı başına eşzamanlılık sınırı (`max_concurrent`)

Her sağlayıcı bağlantısı bir `max_concurrent` tavanı bildirebilir (`provider_connections.max_concurrent`, / API / DB bağlantı modelinde ayarlanır). Sınırsız olarak boş bırakın. Bu, — altındaki serileştirme katmanını hesabın gerçek eşzamanlılığına ayarlayan tek düğmedir (örn. GLM ~ 1, MiniMax ~ 2).

### Model başına eşzamanlılık sınırları (`modelConcurrency`)

Bir bağlantı ayrıca `rateLimitOverrides` haritasında model başına kesin eşzamanlılık tavanlarını bildirebilir:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Bağlantı modunda ayarlayın (** Hız sınırı → geçersiz kılar Model başına eşzamanlılık sınırları** , satır başına bir `model=cap` ) veya aynı JSON şekline sahip `PATCH /api/providers/[id]` yoluyla. Anahtar anlambilim:

- **Bağlantı genelinde ve modele özel:** `maxConcurrent` bağlantı genelinde paylaşılan tavan olmaya devam ediyor. Her ikisi de geçerli olduğunda, her iki geçit de aynı bileşik geçitte (`global → provider → account → model`) atomik olarak elde edilir; etkili davranış daha katı uygulanabilir sınırdır.
- **Tam model-anahtar eşleşmesi:** anahtar, — çözümünü yönlendirdikten sonra yürütücüye iletilen model dizisidir, normalde istemci tarafı `provider/model` takma adı değil (`zai/glm-5` `glm-5` ile eşleşmez), çıplak yukarı akış model kimliğidir (`glm-5`). Değerler pozitif tamsayı eşzamanlı istek tavanlarıdır.
- **Yerel sıraya alma, keşif yok:** fazla istekler, mevcut queue/timeout semantiğiyle ( `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` kabul hataları yazılan) yerel olarak sıraya girer. OmniRoute yukarı akış politikasını keşfetmez veya çıkarım yapmaz — operatörün yapılandırdığı tavanları tam olarak uygular. Doymuş bir model kapısı hiçbir zaman sağlayıcıyı devre dışı bırakmaz ve hiçbir zaman kalıcı bir model kilitlemesi yaratmaz; yukarı akış 429/cooldown/fallback davranışı hata geri döndürmez olarak kalır.
- **Bağlantı başına, işlem başına kapsam:** Büyük harfler veritabanı bağlantısı başınadır ve bellekte tutulur; dolayısıyla aynı yukarı akış API anahtarını yeniden kullanan iki bağlantı birbiriyle koordine olmaz.
- **Yapılandırılmamış, değişmemiş anlamına gelir:** haritayı atlamak (veya kontrol paneli alanını boş bırakmak) hiçbir model kapısı eklemez. Herhangi bir evrensel sağlayıcı sınırı belirtmeden örnek yapılandırma:

```text
glm-5=1
glm-4.7=3
```

### Kota paylaşımı isteği serileştirme

Bir kota paylaşımı gönderimi, pozitif `max_concurrent` bildiren bir bağlantıyı hedeflediğinde, buna yönelik eşzamanlı istekler** hesap** bağlantı başına bir semafor (anahtar `qsconn:<connectionId>`) aracılığıyla serileştirilir: aşırı istekler** kuyrukta bekle** hesabı su basmak yerine. öyle** arızalı açma** — doymuş bir kuyruk veya zaman aşımı, dağıtılabilir bir isteği reddetmek yerine, bir yuva olmadan ilerler. Geçiş yap** Ayarlar → Dayanıklılık → Bağlantı başına kota paylaşımı eşzamanlılığı** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, varsayılan olarak açık). `max_concurrent` sınırı olmadan davranış değişmez.

> Kota paylaşımlı yönlendirme kapısının (`selectQuotaShareTarget`, DRR + P2C) kendisi arıza durumunda açıktır ve yalnızca sabit sınırlayamadığı tek bağlantı havuzuna sahip bir üst sınır bağlantısı — önceliklerini kaldırır, dolayısıyla bu semafor aslında seli içeren şeydir.

### Kombine soğuma süresine duyarlı yeniden deneme

Her kombo stratejisi için (etkinleştirildiğinde), bir SHORT geçici bekleme süresi için 429'u kristalize edecek bir istek, onu bekler ve 429 — döndürmek yerine yeniden gönderir; bu, çoklu model kombolarda Gemini sınıfı TPM/RPM pencerelerini (~ 60s yeniden deneme) kapsar, örneğin 2 modelli kombonun her iki hedefi de model başına hız sınırına ulaşır. `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) ile sınırlanmıştır** Ayarlar → Esneklik** . Asla `quota_exhausted` (gece yarısına kadar kilitli) veya auth/not-found nedenlerini beklemez. `comboTimeoutMs` setiyle, bu son tarihten önce bitemeyen bir bekleme başlamaz (#18998): kombo, `COMBO_TIMEOUT` 504 yerine terminal yanıtıyla hemen yanıt verir.

Bir kombinasyon `config.comboCooldownWaitEnabled: false` ile devre dışı bırakılabilir. Yalnızca değişmez `false` bu paylaşılan birleşik beklemeleri (gönderim sonrası soğuma süresi ve dağıtım öncesi circuit-open/model-lock beklemeleri) ve bunların bekleme bütçesi zaman aşımı taban uzatmasını devre dışı bırakır. Eksik veya `true` küresel politikayı korur; `true` genel olarak devre dışı bırakılmış beklemeyi etkinleştiremez. Açık bir `targetTimeoutMs` hala kazanıyor. Bu vazgeçme, ayrı yerel Kodeks dönüş pimi dağıtım öncesi bekleme süresini değiştirmez.

Aynı kapı, dağıtım öncesi durumu (#16319) kapsar: modeli kısa bir geçici kilitlemede olduğundan bir kombonun her hedefi herhangi bir girişimde bulunulmadan atlandığında, sıfır denemeli yol, ipucu içermeyen bir `503 ALL_TARGETS_SKIPPED` yanıt vermek yerine kilitlemeyi aynı tavanlar altında bekler ve yeniden gönderim yapar. Beklemeye izin verilmediğinde (tavan, deneme veya bütçe tükendiğinde veya özellik kapalı), terminal yanıtı, en erken geçici kilit süresinin sona ermesinden itibaren `retry_after` / `reset_at` taşıyan `429 rate_limit_error` yükseltilir; kota, kimlik doğrulama ve bulunamadı kilitleri ipucu içermeyen 503'ü korur.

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

## 5. İstek Kuyruğu Kabul Kontrolü (v3.8.49 · issue #6593)

**Kapsam**: sağlayıcı+bağlantı başına yerel hız sınırı kuyruğu (`open-sse/services/rateLimitManager.ts`,
Bottleneck tarafından desteklenir), yukarıdaki üç mekanizmanın bir katman altında.

**`maxWaitMs` kuyruk beklemesini sınırlar; `executionMaxWaitMs` yürütmeyi sınırlar.**
İkisi bilinçli olarak ayrıdır ve hiçbiri diğerini beslemez.

`resilienceSettings.requestQueue.maxWaitMs` **kuyruk-bekleme bütçesidir**: bir
sağlayıcı yuvasını beklemeyi ve ardından QUEUED durumunda oturmayı kapsar; iş
QUEUED durumundan çıkıp yürütülmeye başladığı anda zamanlayıcısı temizlenir
(`rateLimitManager.ts`, `wrappedFn`). Bunu aşan bir istek asla yukarı akışa
ulaşmaz. Varsayılan 30000ms olup `src/lib/resilience/settings.ts` içindeki
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` tarafından sağlanır ve
`tests/unit/ratelimit-admission-control-6593.test.ts` tarafından sabitlenir;
dolayısıyla burada yapılacak bir değişiklik, bu paragrafın sessizce güncelliğini
yitirmesi yerine o testi kırmızıya döndürür.

`resilienceSettings.requestQueue.executionMaxWaitMs`, Bottleneck'in iş `expiration`
değeri olarak aldığı şeydir; zamanlayıcısı yalnızca gönderimden sonra başlar.
Kendi yukarı akış zaman aşımı olmayan yürütücüler için bir güvencedir ve
yürütücünün kendi fetch-başlangıç zaman aşımı daha uzunsa o değere yükseltilir;
böylece sağlıklı, devam eden bir yanıtı kesemez. Varsayılan 600000ms (10 dk).

Kuyruk bütçesinin `expiration` değerine beslenmesi, artımlı olmayan ağ
geçitlerini eskiden uçuş ortasında öldüren şeydi — ilk baytlardan önce meşru
olarak dakikalarca çalışırlar — ve bir expiration'ın `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) olarak yüzeye çıkarılmasının, kuyruk
bütçesinin ise kuyruk-zaman-aşımı kodunu taşımasının nedeni budur. İkisinden
birini `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (ortam değişkeni) veya pano
(**Settings → Resilience**) üzerinden geçersiz kılabilirsiniz. İkisi de
normalleştirilirken 1ms–24 saat aralığına kırpılır.

**Her ikisi için öncelik:** ortam değişkeni yalnızca _varsayılanı_ sağlar.
`resilienceSettings.requestQueue` içinde kalıcılaştırılmış bir değer
(pano / API yaması, `key_value` içinde saklanır) onu yener ve bağlantı başına
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` da onu yener. Bu nedenle,
zaten kalıcı bir değere sahip bir dağıtımda ortam değişkenini ayarlamak hiçbir
şeyi değiştirmez — bunun yerine kalıcı ayarı temizleyin veya güncelleyin.

Kuyrukta kalış `maxWaitMs` ile sınırlıdır; aşağıdaki `maxQueueDepth` ise aynı
anda kaç çağıranın kuyruğa alınabileceğini sınırlar.

**Gövdede belirtilen yeniden denemeler: tempolama vs kilitleme.** Bir 429
gövdesi kendi bekleme süresini adlandırabilir (Gemini `RetryInfo.retryDelay`,
"retry after Ns" metni); bunu `updateFromResponseBody` okur. Bağlantının
`maxWaitMs` değerine sığan bir bekleme tempolamadır: sınırlayıcı rezervuarını
o süre boyunca boşaltır ve kuyruktaki çağrılar, rezervuar dolduğunda
gönderilir. `maxWaitMs` değerinden uzun bir bekleme, kuyruğun sonuna kadar
bekleyebileceği bir şey değildir — Gemini, tükenmiş bir günlük kotayı
`retryDelay: "86399s"` ile yanıtlar. Yeniden oluşturulan 429'daki (#16528)
aktarılan `Retry-After`, fallback motorunun modeli o pencere için kilitlemesini
zaten sağlar; ancak sınırlayıcıyı da bunun için duraklatmak, anahtara erken
ulaşan herhangi bir çağrıyı (örneğin bir dayanıklılık sıfırlamasından sonra)
yine de tüm `maxWaitMs` boyunca durdururdu. Böyle bir bekleme tiplendirilmiş
bir Google `RetryInfo` detayından (`google_rpc_retry_info` kökeni) geldiğinde
ve anahtarın sınırlayıcısı zaten model kapsamlıysa (bkz. `getLimiterKey`), 429
bunun yerine o bağlantıda bir model kilitlemesine dönüşür
(`open-sse/services/rateLimitManager/bodyRetryPause.ts` içindeki
`lockModelForLongBodyRetry`, 24 saat ile sınırlıdır) ve sınırlayıcı
duraklatılmadan bırakılır. Hesap seçimi bu kilidi `isModelLocked()` aracılığıyla
atlar; bağlantıya sabitlenmiş hedefler için combo gönderim-öncesi kapısı da
öyle yapar. Sınırlayıcısı kota ailesi başına olan antigravity'de kilit, diğer
kota kilitleri gibi tam model üzerindedir. Bir takma ad onu o modele çözdüğünde
istemcinin istediği ad da kilitlenir, çünkü bu denetimler istenen adı kullanır;
tam olarak kilitlenir (`lockExactModel`), böylece bir antigravity kota ailesini
veya bir codex kapsamını aşan bir takma ad asla kendininkini kilitlemez. Düz
metin bir ipucu, tiplendirilmemiş bir `retryDelay` veya tüm bağlantı tarafından
paylaşılan bir sınırlayıcı duraklatmayı korur. 429 yolunun az önce yeniden
oluşturduğu sınırlayıcı durakladığında, kalan kuyruk süresi duraklamadan önce
biten bir çağıran, o süreyi beklemek yerine anında kuyruk-zaman-aşımı koduyla
(`checkLimiterPause`) geri çevrilir; kaydedilen bitiş, sınırlayıcı
oluşturulmadan önce, Bottleneck'in yenileme saatini başlattığı noktaya
sabitlenir ve rezervuarda sonradan yapılan herhangi bir değişiklik bunu
unutur. `tests/unit/rate-limit-long-body-retry-lockout.test.ts` ve
`tests/unit/rate-limit-body-retry-pause.test.ts` tarafından kapsanır.

**`maxQueueDepth` — isteğe bağlı kabul sınırı (yeni).**
`resilienceSettings.requestQueue.maxQueueDepth`, tek bir sağlayıcı+bağlantı
için aynı anda kaç isteğin kuyrukta (henüz gönderilmemiş) bekleyebileceğini
sınırlar. Kuyruk zaten `maxQueueDepth` istek tuttuğunda, yeni bir istek daha
`limiter.schedule()` çağrısına **ulaşmadan** tiplendirilmiş bir
`code: "RATE_LIMIT_QUEUE_FULL"` hatasıyla hızlıca reddedilir — böylece
reddetme ucuzdur ve o istek için sonraki herhangi bir istem-sıkıştırma /
çeviri işleminden önce gerçekleşir. Varsayılan `0` = devre dışı; mevcut
sınırsız kuyruk davranışı korunur; 0–100000 aralığında sınırlıdır.
`RATE_LIMIT_MAX_QUEUE_DEPTH` (ortam değişkeni) veya
`resilienceSettings.requestQueue.maxQueueDepth` (pano/API yaması) ile geçersiz
kılınabilir.

Kabul denetiminin kendisi saf bir fonksiyondur
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`);
böylece gerçek bir Bottleneck sınırlayıcısı olmadan birim testi yapılabilir.

> #6593'ü açan RFC ayrıca bir `bypassCompressionOnRateLimit`
> bayrağı da önermişti. Bu reponun `open-sse/services/compression/` hattı,
> giden LLM isteği üzerinde prompt/bağlam sıkıştırmasıdır (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` bloğu civarında) —
> sentezlenen 429 gövdeleri üzerinde HTTP yanıt sıkıştırması değildir —
> dolayısıyla literal bir bypass bayrağıyla eşleşen bir kod yolu yoktur. Bu
> prompt sıkıştırma adımı ayrıca şu anda istek hattında `withRateLimit()`'ten
> _önce_ çalışır; bu nedenle, kuyruk dolu reddinde onu atlamak üzere yeniden
> sıralamak, bu issue'nun kapsamından ayrı ve daha büyük bir değişikliktir;
> bilinçli olarak burada uygulanmamıştır ve CPU tasarrufu kazancı yeniden
> sıralama riskine değerse bir takip işi olarak bırakılmıştır.

### Hız Sınırı Otomatik Etkinleştirme Güvenlik Ağı ve Bağlantı Koruması (`rateLimitProtection`)

**Otomatik etkinleştirme güvenlik ağı** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, varsayılan `true`):
OmniRoute, varsayılan olarak tüm aktif API anahtarı sağlayıcı bağlantıları için hız sınırı kuyruk korumasını otomatik olarak etkinleştirir (`getProviderCategory(provider) === "apikey"`). Bu, hıza duyarlı yukarı akış API anahtarlarına gelen isteklerin, yukarı akış 429 hatalarına ani bir patlamayla çarpmak yerine Bottleneck üzerinden kuyruğa alınmasını ve kısıtlanmasını sağlar. Güvenlik ağı, `RATE_LIMIT_AUTO_ENABLE` ortam değişkeni (`false`/`0`/`off` devre dışı bırakır, `true`/`1`/`on` zorla açar) aracılığıyla geçersiz kılınabilir; bu değişken, kalıcı pano ayarının (**Ayarlar → Dayanıklılık** / `PATCH /api/resilience`) önüne geçer.

**Bağlantı başına `rateLimitProtection` anlambilimi:**
Bağlantı başına hız sınırı koruması, sağlayıcı bağlantılarındaki `rateLimitProtection` boolean alanı üzerinden izlenir (SQLite'ta `rate_limit_protection` olarak kalıcı hale getirilir):

- **Açık açık (`rateLimitProtection === true`)**: Sağlayıcı kategorisinden veya otomatik etkinleştirme güvenlik ağının açık olup olmadığından bağımsız olarak, bu bağlantı için hız sınırı koruması açıkça etkinleştirilir.
- **Açık kapalı (`rateLimitProtection === false`)**: Açık korumayı devre dışı bırakır, ancak aktif bir API anahtarı bağlantısını global otomatik etkinleştirme güvenlik ağının kapsamı **dışına çıkarmaz**. `reconcileEnabledConnections` içinde (`open-sse/services/rateLimitManager.ts`), `false` ve `undefined` eşdeğerdir: yalnızca `rateLimitProtection === true` açık bir geçersiz kılma olarak değerlendirilir. `rateLimitProtection` `false` (veya ayarlanmamış) ise, aktif bir API anahtarı bağlantısı yine de otomatik etkinleştirme koşuluyla eşleşir ve hız sınırı korumalı kalır.
- **Bağlantı başına vazgeçme yok**: Bir operatör, diğerleri için otomatik etkinleştirmeyi aktif tutarken "bu tek aktif API anahtarı bağlantısı hız sınırı kuyruk koruması olmadan çalışmalı" ifadesini şu anda tanımlayamaz. API anahtarı bağlantılarını hız sınırı kuyrukları olmadan tamamen çalıştırmak için, güvenlik ağının global olarak kapatılması gerekir (`RATE_LIMIT_AUTO_ENABLE=false` veya `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Desteklenen yazma yolları:**

- **`POST /api/rate-limits`**: Bir bağlantı için `rateLimitProtection`'ı açıp kapatmak üzere desteklenen yönetim yazma yolu (`{ connectionId: string, enabled: boolean }`). Bunu `enabled: true` ile çağırmak açık korumayı etkinleştirir; `enabled: false` ile çağırmak açık korumayı kaldırır (ancak otomatik etkinleştirme açıksa, aktif API anahtarı bağlantıları global güvenlik ağı kapsamında korunmaya devam eder).
- **`PUT /api/providers/[id]`**: Kasıtlı olarak `rateLimitProtection`'ı kabul etmez ve değiştirmez (#11278). Sağlayıcı bağlantı meta verilerini `PUT /api/providers/[id]` üzerinden güncellemek, kalıcı hız sınırı koruma durumunu asla değiştirmeyecektir.

---

## 6. Yavaş akış verimi gözlemcisi (#9709)

İsteğe bağlı `resilienceSettings.streamRecovery.throughputWatchdog` koruması, hâlâ yığınlar gönderen ancak yapılandırılmış faydalı çıktı oranının altında yardımcı çıktı üreten bir yukarı akışı algılar. Boşta kalma zaman aşımından kasıtlı olarak farklıdır: Kalp atışları ve meta veriler ne zamanlayıcıyı sıfırlar ne de ilerleme olarak sayılmaz. Ayrıca, çıktı kalitesinden bağımsız olarak mutlak bir güvenlik tavanı olarak kalan zorlu girişim son tarihinden (#9153) de farklıdır.

Bekçinin, durdurulabilmesi için bir ısınma süresine ve ardından tam bir geçiş aralığına ihtiyacı vardır. Sohbet Tamamlamaları ve Yanıtlar API çıktı olaylarından (koruyucu bir UTF-8 bayt proxy'si) gelen metin deltalarını sayar, yalnızca kullanıma yönelik ve boş olayları yok sayar ve araç çağrısı veya akıl yürütme olayları uçuş halindeyken yargılamayı askıya alır. Varsayılan olarak devre dışıdır ve `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ile etkinleştirilebilir (bu env değeri yalnızca varsayılan — kaydedilmiş bir `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean kazanır; bu kılavuzun üst kısmındaki env-vs-dashboard öncelik notuna bakın); pencere, ısınma, minimum hız ve minimum ölçülebilir çıktı, normal esneklik ayarları normalleştirme katmanı tarafından sınırlanır.

Etkinleştirildiğinde, gözlemci iptali yalnızca etkin yukarı akış girişimine uygulanır. İstemcinin görebileceği herhangi bir bayttan önce, aynı hesabın mevcut erken kurtarma yolu, denemeyi yeniden açabilir. Kaydedildikten sonra akış hiçbir zaman körü körüne yeniden oynatılmaz; yalnızca mevcut güvenli orta akış devam sözleşmesi bir sonek ekleyebilir. Sonlandırma tek seferde kalır, dolayısıyla kullanım hesaplaması ve semafor sürümü kopyalanmaz.

---

## 7. Yukarı Akış Durumunun Yeniden Bildirilmesi (Yanlış beyan edilen kota hataları)

**Kapsam:** Yanlış HTTP durumuyla geçici kota tükenmesini bildiren bir yukarı akış ağ geçidi.

**Amaç:** yanıltıcı durum BEFORE sınıflandırmasını düzeltin; böylece alt tüketiciler (geri dönüş motoru, birleşik toplama, istemciye yönelik yanıt) hatanın gerçek yeniden denenebilir doğasını görebilir.

Bazı ağ geçitleri, yeniden denenemeyen bir HTTP durumuyla TEMPORARY kotasının tükendiğini bildirir. `agentrouter.org` standart `429` yerine Çince gövdeyle (`用户额度不足` / `额度不足`) `403` (bazen `400`) döndürür. Claude Code gibi istemciler `403` kalıcı olarak ele alır ve oturumu iptal eder ve düzeltme yapılmadan geri dönüş motoru bunu bir kota olayı yerine `AUTH_ERROR` olarak sınıflandırır.

**Uygulama:**

- Kayıt defteri + eşleştiricisi: `open-sse/config/upstreamStatusRestatement.ts` — `applyStatusRestatement()` aracılığıyla eşleştirilen, sağlayıcı başına kuralların (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`) listesi.
- Çağrı sitesi: `open-sse/handlers/chatCore.ts` `providerFailure:` bloğu (3654 satırı civarında), `parseUpstreamError()` HTTP durumu (`!providerResponse.ok`) hatasıyla bir yukarı akış yanıtını ayrıştırmasından hemen sonra ve herhangi bir sınıflandırma çalıştırılmadan önce, böylece her aşağı akış tüketicisi düzeltilmiş durumu görür. Bir `200` SSE akışının içine yerleştirilmiş hatalar ayrı, daha sonraki bir akış ayrıştırma yolunu izler ve** Olumsuz** bugün bu kancanın kapsamına giren — aracı yönlendiricinin yanlış durumu ( HTTP durumu hatası olarak ortaya çıkan) için henüz gerekli olmayan, bilinen bir sınırlamadır.
- Yeniden deneme uygunluğu: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) içindedir, dolayısıyla yeniden düzenlenen bir hata, ölü bir `403` olarak ortaya çıkmak yerine gerçek bir yeniden deneme penceresi taşır.
- Sentetik `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) yalnızca yeniden ifade edilen yanıtın bize söylediği şeydir.** müşteri** ; yeniden ifade edilen hatayı gerçekte hangi mekanizma ele alırsa alsın, ayrı olarak yönetilen bağlantının dahili cooldown/lockout süresi — değildir (API anahtarı sağlayıcıları için Bağlantı Bekleme Süresinin artan gerilemesi, §2, temel `3s` ; veya aracı yönlendirici gibi model başına kota sağlayıcıları için Model Kilitleme, §3). Yönlendirici, istemciye — boşluk payı bildirdiği 60'lı yıllardan daha kısa sürede dahili olarak yeniden denemeye uygun hale gelebilir, bu bir hata değil.

Kalıcı hatalar (agentrouter'ın `无权访问模型` — bu modele erişimi yok) NEVER yeniden ifade edilir: `excludeMarkers` `textMarkers` isabet ettiğinde bile kuralı veto eder, böylece hata orijinal durumunu korur ve hiçbir şey onu sonsuza kadar yeniden denemez. Eşleştirme sağlayıcı sınıflandırma kuralına ( `open-sse/config/providerErrorRules.ts` `agentrouter-model-access-denied` : `reason: "auth_error"`, `scope: "model"`, `6h` tarafından bildirilen temel bekleme süresi), `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ genel apikey kategorisi `FORBIDDEN` erken dönüşünden önce, `honorsRuleLockScope(provider)` (#10334 — şu anda `providerErrorRules.ts` `HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin verilenler listesi aracılığıyla aracı yönlendiriciye özeldir) danışılır. Kuralın bildirdiği 6 saatlik bekleme süresi `fallbackResult.baseCooldownMs` olarak akar, ancak yine de önceden var olan model başına kota kilitleme yolunu besler (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, bekleme süresi kaynağı dışında #10334 tarafından değiştirilmez): tüm diğer model kilitlemeler gibi operatörün `mlSettings.maxCooldownMs` (varsayılan `1_800_000ms` / 30 dakika) sıkıştırılır ve _persisted kilitleme nedeni_ önceden var olan sabit kodlu `"forbidden"` olarak kalır , kuralın `"auth_error"` — değil, neden dizesi değil, yalnızca bekleme süresi uçtan uca dikkate alınır. Bağlantının kendisi aktif kalır; aynı bağlantıdaki kardeş modeller etkilenmez.

Yeniden belirlenen kota hataları (`额度不足`) üretimde bir sağlayıcı kuralına ulaşır (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, kendi — için bildirilmiş bir bekleme süresi yoktur, kalıcılık katmanının ölçeklendirilmiş geri çekilme varsayılanı uygulanır). #10334 olduğundan, `ProviderErrorRuleMatch` IS üzerindeki `scope` uçtan uca tüketildi, ancak** sadece** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin verilenler listesindeki sağlayıcılar için (`providerErrorRules.ts` — bugün yalnızca `"agentrouter"`, `honorsRuleLockScope()` aracılığıyla geçiş yapılıyor). Diğer tüm sağlayıcılar için `scope`, tıpkı #10334 önce olduğu gibi bilgi amaçlı kalır. `checkFallbackError` eşleşen kuralın kapsamını `fallbackResult.ruleScope` olarak gösterir; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`), bir `ruleScope` bağlantı çapında, kendi kendini kurtaran bir sinyal olarak onurlandırılmasının gerçekten güvenli olduğunu doğrulayan paylaşılan korumadır (kapsam `"connection"`, sebep `quota_exhausted`, asla `permanent`, asla `creditsExhausted` — `"connection"` kapsamını kalıcı bir hesap durumuyla eşleştiren gelecekteki bir kurala karşı bir savunma). İki tüketici buna şöyle diyor:

- **Kalıcılık** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): geçiş sağlayıcıya düşmek yerine** model başına** kilitleme dalı (aracıyönlendirici `passthroughModels: true` → `hasPerModelQuota()` `true` değerini döndürür),** geçici bağlantı bekleme süresi** — `testStatus: "unavailable"` + `rateLimitedUntil`, hiçbir zaman bir terminal durumu (`credits_exhausted`/`banned`/`expired`) — böylece bekleme süresi dolduğunda bağlantı, manuel kimlik bilgileri sıfırlaması gerektirmek yerine kendi kendini kurtarır. `disableCooling: true` (#2997) içeren bağlantılar için atlandı: bu devre dışı bırakma işlemi aynı zamanda model başına kilitlemeyi de atlar, böylece bağlantı yönlendirilebilir kalır (aşağıdaki "Bağlantı başına soğutma devre dışı bırakma" bölümüne bakın).
- **Aynı istek birleşik yönlendirme** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): aynı koruma, `${provider}:${connectionId}` anahtarlı, bellek içi `exhaustedConnections` kümesine bağlantıyı işaretler. Bu yalnızca, kendi hedef nesnesinde tam `connectionId`_'yi zaten taşıyan kalan SAME-REQUEST hedefini atlar (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` aramasından önce) — kardeş hedeflerin kendilerine ait sabitlenmiş `connectionId` taşımadığı ve bir tanesinin yalnızca yanıtın `X-OmniRoute-Selected-Connection-Id` başlığından gönderim başına çözümlendiği düz bir model listesi birleşimi, hiçbir zaman bu anahtar eşleşmeye ulaşmaz. Bu yaygın durumda, kalan bacağın henüz tükenmiş hesabı yeniden kullanmasına karşı gerçek koruma NOT, bu Set — yukarıdaki kalıcılık katmanıdır (bağlantının `rateLimitedUntil` şimdi gelecektedir), başarısızlık için `transientRateLimitedProviders` bastıran aynı korumayla birleştirilmiştir (bkz. "İki aşamalı tasarım" ve `targetExhaustion.ts` `isAgentrouterConnectionQuotaScope` dalına ilişkin kod yorumu): bu Set işaretsiz bırakıldığında, `combo.ts` `allowRateLimitedConnection` -allow'u (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) ) NOT sağlayıcının kalan bacakları için devreye giriyor, bu nedenle kimlik bilgisi seçiminin `rateLimitedUntil` filtresi (`src/sse/services/auth.ts:1238`) normal şekilde kabul ediliyor ve kalan bacak ya farklı, hala uygun bir aracı yönlendirici bağlantısı seçiyor ya da hiçbir kimlik bilgisi olmadan başarısız oluyor — bu dalın yeni soğuduğu bağlantıya geri dönmeye çalışmıyor.

### İki aşamalı tasarım: durumun yeniden belirlenmesi, ardından sınıflandırma

Durum yeniden beyanı (`upstreamStatusRestatement.ts`) ve sağlayıcı sınıflandırma kuralları (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`), hem sağlayıcı kimliği hem de metin işaretçileri üzerinde anahtar olan ayrı kayıt defterleridir, ancak farklı yerlerde çalışırlar ve farklı amaçlara hizmet ederler: yeniden beyan, HTTP durumunu `chatCore.ts` başlarında yeniden yazar; sınıflandırma kuralları geri dönüş `reason` seçer ve `scope` (`model` / `provider` / `connection`) `checkFallbackError()` (`open-sse/services/accountFallback.ts`) içinde kilitler.

Sınıflandırma kuralları yalnızca tam hatayı görür** metin** `providerErrorRules.ts` — `FULL_TEXT_RULE_PROVIDERS` izin verilenler listesinde listelenen sağlayıcılar için ( `额度不足` gibi gövde işaretleyicileriyle eşleşmesi gerekir) şu anda yalnızca `"agentrouter"`. Her biri için** yerleşik katalog** sağlayıcı, `checkFallbackError` `getProviderErrorRuleMatch` yalnızca yapılandırılmış hatayı (`{code, type}`) verir; bu, header/status/code-based kuralları için yeterlidir ancak gövde metni işaretleyicilerine karşı kördür. Yardımcı `resolveRuleMatchBody()` şu seçimi gerçekleştirir: izin verilenler listesindeki sağlayıcılar için tam hata metni, aksi takdirde yapılandırılmış hata. Ekleme** yerleşik** sağlayıcıdan `FULL_TEXT_RULE_PROVIDERS` geçiş, sağlayıcı başına açık bir katılım —, böylece listede olmayan her sağlayıcı için varsayılan yol bayt bayt değişmeden kalır.

Bir kuralın `scope` (`model` / `provider` / `connection`), `FULL_TEXT_RULE_PROVIDERS` ayrı bir katılımdır: `checkFallbackError` onu yalnızca `fallbackResult.ruleScope` olarak gösterir ve alt tüketiciler, aynı dosyadaki `HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin verilenler listesindeki sağlayıcılar için bunu yalnızca bilgi etiketi dışında herhangi bir şey olarak kabul eder (bugün yalnızca `honorsRuleLockScope()` — aracılığıyla geçiş yapılmaktadır) `"agentrouter"`). Bir sağlayıcı izin verilenler listesine eklendiğinde `scope: "connection"` eşleşmesinin gerçekte ne yaptığını öğrenmek için yukarıdaki "Yeniden düzenlenen kota hataları" konusuna bakın.

**#11104 — operatör tarafından bildirilen kurallar her iki izin verilenler listesini de atlar.** Bir operatör, çalışma zamanında bu dosyayı düzenlemeden `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) aracılığıyla sağlayıcı başına bir kural bildirebilir. `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — izin verilenler listelerinin arkasında bir operatör kuralına geçiş yapılması,** varsayılan** yerleşik katalog kurallarının davranışı — kuralın bildirilmesi zaten operatörün açıkça katılımı olduğundan, orada zaten listelenmiş olanlar dışındaki her sağlayıcı için ayar mekanizmasını atıl hale getirecektir. `resolveRuleMatchBody()` ve `honorsRuleLockScope()` ilk önce `hasOperatorRuleForProvider()` kontrol eder: operatör kuralına sahip bir sağlayıcı ham hata metnini alır ve izin verilenler listesinde de görünüp görünmediğine bakılmaksızın bildirilen `scope` dikkate alınmasını sağlar.

**Operatör tarafından bildirilen kurallar** (`OperatorProviderErrorRule`): her kuralın isteğe bağlı bir `status` ve isteğe bağlı bir `match` vardır (hata metninin düz, büyük/küçük harfe duyarlı olmayan bir alt dizesi, hiçbir zaman RegExp değildir, dolayısıyla ReDoS neden olamaz) ve ikisinden en az birini ayarlaması gerekir. Her ikisi de ayarlandığında VE-ed olur; atlanan bir alan herhangi bir şeyle eşleşir; dolayısıyla `{match: "insufficient_quota"}` bu kodu taşıyan herhangi bir durumla eşleşir. İlk eşleşen kural kazanır. `cooldownMs` 30 güne kadar kabul eder; Toplamda en fazla 50 kural.

**Tümünü yakala varsayılanları** (`settings.providerErrorDefaults`, katılım, `setOperatorProviderErrorDefaults` aracılığıyla ayarlanır): `cooldownMs` ile `{[provider]: {cooldownMs, scope?, reason?}}` 1 dakikadan 30 güne kadar. Varsayılan, yalnızca hiçbir operatör kuralı ve hiçbir yerleşik katalog kuralı eşleşmediğinde ve yalnızca 402, 403, 408, 429 ve 5xx hataları için geçerlidir. İstek şekli hataları (400, 404, 409, 413, 422) ve çıplak 401'ler kendi işlemlerini sürdürür. Açık bir `reason` olmadığında, `classifyError` yaptığı gibi bunun nedeni durumdan gelir. Bir varsayılanın bildirilmesi, `hasOperatorRuleForProvider()` için bir işleç kuralı olarak sayılır, dolayısıyla onun `scope` (varsayılan `"connection"`) dikkate alınır. Bir varsayılanın etkili soğuma süresi, `cooldownMs` ve sağlayıcının kendi yeniden deneme ipucundan (`Retry-After`, `x-ratelimit-reset` veya gövdedeki bir sıfırlama ipucu) daha uzun olanıdır; bağlantı soğuma ayarı "yukarı akış yeniden deneme ipuçlarını kullan" açıkken motorun kabul ettiği ipucunun aynısıdır), dolayısıyla bir varsayılan, kısa bir yukarı akış ipucunu uzatabilir ancak gerçek bir sıfırlamayı asla kısa kesmez. Açık bir operatör kuralı tam `cooldownMs` değerini korur. Ne bir kural ne de bir varsayılan, `markAccountUnavailable` bağlantı soğuma korumalarını atlamaz: aktif, daha uzun bir soğuma süresi hiçbir zaman kısaltılmaz ve bir terminal durumunun üzerine hiçbir zaman yazılmaz. `checkFallbackError` daha önce çalışan yerleşik metin algılayıcılar (krediler tükendi, günlük kota, hesap devre dışı bırakıldı) kendi ifadeleri için hala önceliklidir.

**Bilinen boşluk — `providerRuleRegistry` HTTP 400 için asla danışılmaz.** `checkFallbackError` `BAD_REQUEST` dalı, 400 durumunu tamamen kendi kalıp dizileri aracılığıyla ( `accountFallback.ts` `MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, vb.) sınıflandırır ve üstündeki `configuredRule`/`getProviderErrorRuleMatch` dalına ulaşılmadan önce geri döner. `status: 400` içeren yerleşik bir katalog kuralı (veya bir operatör kuralı) sözdizimsel olarak geçerlidir ancak hiçbir zaman tetiklenmez. Bugün hiçbir mevcut kural 400'ü hedeflemez, dolayısıyla üretimdeki hiçbir şey — etkilemez ancak gelecekteki bir 400 kuralının ilk önce bu dalın dokunulmasına ihtiyacı vardır; bu, bir kural eklemekten daha büyük bir değişikliktir (halihazırda model dizisi davranışına dayanan her sağlayıcı için 400'ü yeniden sınıflandırır) ve tek sağlayıcılı kural eklemenin kapsamı dışındadır.

### Yeni bir kota yanlış beyan ağ geçidi ekleme

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) bir kural dizisini kaydedin. `textMarkers` sağlayıcısına özel tutun; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ile çakışan genel İngilizce ifadeleri asla yeniden kullanmayın.
2. Doğru kilit kapsamını seçmek için isteğe bağlı olarak sınıflandırma kurallarını `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) kaydedin (hesap çapında kota için `connection`, model başına hatalar için `model` ). Bu adım yalnızca kuralları tam hata metnine (gövde işaretçileri) ihtiyaç duyan sağlayıcılar için üretimde etkili olur: sağlayıcı kimliğini aynı — dosyasındaki `FULL_TEXT_RULE_PROVIDERS` ekleyin, aksi takdirde `checkFallbackError` yalnızca kuralı yapılandırılmış `{code, type}` hatasını verir ve gövde metni kuralı hiçbir zaman canlı trafikle eşleşmez. Tamamen `status`/`headers` ile eşleşen kuralların (Opencode veya Minimax'lar gibi) bu etkinleştirmeye ihtiyacı yoktur. Ayrı olarak, kural `scope: "connection"` bildirirse ve amaç gerçek bir bağlantı genelinde bekleme süresi artı aynı istek kombo atlamaysa (yalnızca bilgilendirici bir etiket değil), sağlayıcı kimliğini aynı — dosyasındaki `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ekleyin; bu, `markAccountUnavailable()` (`src/sse/services/auth.ts`) ve `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`) içindeki kapıların `isAgentrouterConnectionQuotaScope()` -style tüketimidir; o olmadan `scope` hala `fallbackResult.ruleScope` akıyor ama hiçbir şey ona etki etmiyor.
3. `tests/unit/upstream-status-restatement.test.ts` ve `tests/unit/agentrouter-error-rules.test.ts` yansıtan birim testleri ekleyin (kalıcı olmayan/kredisizTükenmiş korumalar ve sağlayıcının izin verilenler listesine ihtiyacı varsa — dahil — `resolveRuleMatchBody()` yalnızca o sağlayıcı için tam metni döndürdüğünü iddia eden bir test).

`chatCore.ts`, `classifyError` veya komboda herhangi bir değişiklik yapılmasına gerek yoktur.

#### Çıkış bölmeli kilit (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (açık kod ailesi) sağlayıcılar, IP bölümlü yukarı akış olarak kabul edilir (açık kod ücretsiz katmanı, IP bölümlüdür, hesap bölümlü — değildir, bkz #9611): status-429 olarak sınıflandırılmış `quota_exhausted`** veya** `rate_limit_exceeded` dönüş #10525— N-1 #10460) kaçınmak için bunları deneyebilmeden önce, bilinen son IP çıkışı başarısız bağlantıyla eşleşen, izin verilenler listesindeki ailedeki tüm bağlantıları soğutur. `rate_limit_exceeded` kasıtlı olarak dahil edilmiştir: `markAccountUnavailable` yolunda açık koda özgü kurallar hiçbir zaman eşleşmez ( `checkFallbackError` headers/body verilmez, `FULL_TEXT_RULE_PROVIDERS` açık kod yoktur), bu nedenle gövdesi abonelik kotası metnini taşıyan bir 429 ("aylık kullanım sınırına ulaşıldı") `status_429` kuralına ulaşılmadan önce kota metni geri dönüşü (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1 saat bekleme süresi) tarafından `quota_exhausted` sınıflandırılır — ve kota metni içermeyen bir 429 (düz hız sınırlama), `status_429` kuralı aracılığıyla `rate_limit_exceeded` olarak sınıflandırır ve yine de IP ailesini soğutur. İzin verilenler listesindeki bir sağlayıcı için IP gruplu hız sınırı, tükenmiş kotayla aynı sinyaldir. Dürüst sınırlar:

- **En iyi çaba** : kilit, bağlantının bilinen son `egress_ip` `proxy_logs` çözer (24 saat pencere, eşzamanlı, önbellek yok). Soğuk önbellek (çıkış IP hiçbir zaman araştırılmadı) veya satır yok → arızalı bağlantı hala şube tarafından soğutuluyor (bugünkü gibi kaydedildi), yalnızca hiçbir kardeş kilitli değil.
- **Asla terminal** : bekleme süresi, yenilenen bir kota penceresidir (`testStatus: "unavailable"`); Kalıcı bir durum hiçbir zaman IP düzeyindeki bir sinyalden türetilmez. `disableCooling` bağlantıları şubeyi tamamen atlar.
- **İzin verilenler listesine eklenen aile için ayrıntı düzeyi değişikliklerini kilitleme** : Bu yalnızca bir kardeş optimizasyonu değil, bir kapsam değişikliğidir. opencode bir `passthroughModels` sağlayıcısıdır, dolayısıyla bu şubeden önce bir 429, MODEL başına bir kilitleme üretmişti; artık hiçbir kardeşi olmadan tek bir bağlantı çalıştıran bir operatör için de dahil olmak üzere bir bağlantı soğuma süresi — üretiyor. Bu, açık kod kural tablosunun zaten doğru olarak bildirdiği ayrıntı düzeyidir (`scope: "connection"`, `providerErrorRules.ts`), açık kod `HONORS_RULE_LOCK_SCOPE_PROVIDERS` olmadığı için şimdiye kadar hiçbir zaman dikkate alınmamıştır. Dal, bağlantı kapsamlı aracı yönlendirici dalını yansıtarak, arızalı bağlantının bekleme süresini + `backoffLevel` kendisini yazar ve — model başına bloğu ve aşağıdaki genel yola hiçbir zaman ulaşılamadığını döndürür.
- **Kombinasyon dahil** : Agentrouter dalı gibi, kapsam da, birleşik arayan kişinin 429'a uyguladığı `persistUnavailableState`/`isCombo` sürüm düşürmeyi kasıtlı olarak yok sayar. Model başına kilitleme, bu kapsamın daha zayıf bir biçimi değildir, yanlış birimdir: tükenen IP hakkında hiçbir şey söylemez, dolayısıyla birleşik rotasyon, kardeş başına bir garantili başarısız çağrıyı yakmaya devam edecektir.
- **Kardeş güvenliği** : zaten terminalde (banned/credits_exhausted) veya zaten daha uzun bir bekleme süresinde olan bir kardeşin üzerine hiçbir zaman yazılmaz.
- **Özel izin verilenler listesi** : `EGRESS_BUCKETED_LOCK_PROVIDERS` genişletilmesi açık bir malik kararıdır; genel kablolama yok ( #10334/#10419 modeli). Kardeş sorgu, SQL değişmez değeri olarak tekrarlamak yerine aynı izin verilenler listesini bağlar; böylece genişletilmesi tek satırlık bir değişiklik olarak kalır.
- **Çıkış IP dönüşü, her iki yönde** : arama penceresi (24 saat), çıkış IP önbelleği TTL (5 dakika) çok daha geniştir, dolayısıyla "bilinen son IP" mevcut durum değil geçmiştir. Bir bağlantının proxy'si pencere içinde döndürülürse kilit** kayıp** gerçekten paylaşılan bir IP (kaydedilen IP yeni, tükenmemiş — ) ve simetrik olarak** o zamandan beri dönen bir kardeşi soğutmak** bitkin IP. İkinci durum, kardeşin bir bekleme süresine mal olur; her ikisi de geçmişe dayalı bir aramanın en iyi çaba sınırları olarak kabul edilir.
- **Maliyet** : `proxy_logs` iki sınırlı taraması ( `idx_pl_timestamp` aracılığıyla pencere filtreli), yalnızca 429 frekansında. Yeni dizin yok (geçiş 134 YAGNI). Orta boyutta gerçek trafik DB kopyası üzerinde ölçülmüştür; yüksek verimli bir örnek aynı pencerede orantılı olarak daha fazla satır tutar.

---

## Diğer Dayanıklılık Özellikleri

- **22 yönlendirme stratejisi** (öncelik, ağırlıklı, hepsini bir kez deneme, bağlam aktarımı, önce doldurma, p2c, rastgele, en az kullanılan, maliyet açısından optimize edilmiş, sıfırlamaya duyarlı, sıfırlama penceresi, önce sona erme, boşluk payı, kota ağırlıklı, katı rastgele, otomatik, lkgp, bağlam için optimize edilmiş, önbellek için optimize edilmiş, füzyon, ardışık düzen, jev) — bkz. [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Sıfırlamaya duyarlı yönlendirme** (v3.8.0) — kota sıfırlama süresine göre bağlantılara öncelik verir.
- **Arka plan modunda bozulma** — Yanıtları API `background: true` uyarıyla senkronize edilecek şekilde bozuldu.
- **Dinamik takım sınırı tespiti** — takım sayısı limitlerine ulaşıldığında sağlayıcıları geri çeker.
- **Acil durum geri dönüşü** — `OMNIROUTE_EMERGENCY_FALLBACK` tarafından kontrol edilir; operatörler, yeniden başlatmaya gerek kalmadan Özellik Bayrakları sayfasından bunu geçersiz kılabilir. Birleşik hedefler ve otomatik yoklamalar (kontrol paneli hesap testi, birleşik canlı test, değerlendirmeler) hiçbir zaman bunu almaz; dolayısıyla bir test, test edilen hesabın kendi hatasını bildirir.

---

## OmniRoute kendisine ulaşılamadığında

Sağlayıcı devre kesici, bağlantı bekleme süresi ve model kilitleme işlemlerinin tümü ağ geçidinin içinde çalışır. İstemci ağ geçidine ulaşamazsa bağlantı hatası alır. OmniRoute bu başarısızlığa müdahale edemez. İstemci yeniden deneyip deneymeyeceğine ve hangi mesajın gösterileceğine karar verir.

OmniRoute hızlı bir şekilde başarısız olur ve istemci tarafında otomatik bir geri dönüş sunmaz. Ağ geçidi kapalıyken isteklerin doğrudan bir sağlayıcıya gönderilmesi, bütçelerin, temel politikaların, korumaların ve istek günlüklerinin atlanmasına neden olur ve kullanıcının kendi sağlayıcı hesabına önceden haber vermeden fatura kesilmesine neden olur. OmniRoute olmadan bir istemciyi kullanmak için onu açıkça değiştirin:

- `omniroute config disconnect claude` (veya `codex`) istemciyi kendi sağlayıcısına yönlendirir. Ağ geçidi durdurulduğunda çalışır: yalnızca istemcinin yapılandırma dosyasını düzenler ve `<DATA_DIR>/backups/<tool>/` içindeki yedekleri yeniden kullanır.
- `omniroute config reconnect claude` (veya `codex`), istemciyi bağlıyken kaydedilen ayarlarla OmniRoute geri yönlendirir.

- `GET /api/health` kimlik doğrulaması olmadan canlılığı kontrol eder.
- `GET /api/health/ping` veritabanının yanıt verip vermediği de dahil olmak üzere hazır olup olmadığını kontrol eder.
- `GET /api/monitoring/health` kimliği doğrulanmış arayanlara daha derin bir sağlık genel bakışı sunar.
- `omniroute launch <tool>` istemciyi başlatmadan önce `/api/monitoring/health` araştırır. Yerel bir ağ geçidini otomatik olarak başlatabilir. `--no-start` ile ulaşılamayan bir ağ geçidi `GatewayUnreachable` ve `69` çıkış koduyla sonuçlanır.

Bir istemcinin OmniRoute ile olan bağlantısını kesmek için [İstemci yapılandırmasını geri alma seçeneğini](../guides/UNINSTALL.md#revert-client-configuration) izleyin.

---

## Hata Ayıklama

- Weighted combo `503 all_targets_cooling_down` yanıtı veriyor (`Retry-After` ayarlanmış, `diagnostics.excluded` her hedefi `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` ile listeliyor) → havuz yapılandırılmış ve bağlı, her hedef yalnızca bir dayanıklılık zamanlayıcısı tarafından hariç tutulmuş demektir; `[COMBO] Weighted selection: every target excluded before dispatch — …` uyarısı nedenleri ve kalan saniyeleri belirtir. Aynı combo'dan gelen bir `404 no_executable_targets` ise hiçbir dayanıklılık zamanlayıcısının devrede olmadığı anlamına gelir (çalıştırılacak bir şey yok ya da her hesap kullanılabilirlik yoklamasından kalmıştır). `targetResolution.ts` içinde toplanan hariç tutmalardan `open-sse/services/combo/pinRecovery.ts` içinde oluşturulmuştur.
- Bir sağlayıcının tüm anahtarları atlanıyor → hem devre kesici durumunu HEM de her bağlantının `rateLimitedUntil`/`testStatus` değerini kontrol edin.
- Sıfırlama penceresinden sonra sağlayıcı kalıcı olarak hariç tutuluyor → `getStatus()`/`canExecute()` yerine ham `state` okuyan kod var demektir.
- Bir anahtar başarısız oluyor, diğerleri çalışmalı → devre kesici yerine bağlantı bekleme süresini (connection cooldown) tercih edin.
- Yalnızca bir model başarısız oluyor → bağlantı bekleme süresi yerine model kilidini (model lockout) tercih edin.
- Durumun kendiliğinden düzelmesi gerekirken düzelmiyor → gelecekteki bir zaman damgası + süresi dolmuş durumu yenileyen okuma yolu olup olmadığını kontrol edin. Kalıcı durumlar manuel değişiklik gerektirir.

---

## Onaylanmış modelin mevcut olmaması

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` varsayılan olarak kapalıdır ve yeniden başlatmaya gerek kalmadan etkinleştirilebilir. Kalıcı, tek anahtarlı OpenAI bağlantıları ve doğrulanabilir yukarı akış sohbet tamamlamaları veya Yanıtlar uç noktasıyla uyumlu bağlantılar için geçerlidir. Açık bir HTTP 404'ün, yukarı akışa gönderilen modeli tam olarak tanımlaması gerekir. 24 saat içinde iki bağımsız istek, söz konusu bağlantının, revizyonun, uç noktanın ve modelin bulunmadığını doğrular. Onay, ikinci gözlemden 30 gün sonra sona erer. Aynı kapsam için kabul edilen başarılı bir yanıt, onu temizler ve kimlik bilgileri veya uç nokta değişiklikleri, güncellenen bağlantıya yeni bir revizyon sağlar. Problar yine de modeli kontrol edebilir ve onların arızaları doğrulamaya katkıda bulunmaz.

Yönlendirme, onaylanmış hedefleri atlar ve yine de başka bir bağlantı veya birleşik hedef seçebilir. Yokluğun doğrulanması nedeniyle uygun bir hedef kalmazsa, doğrudan sohbet `404 model_not_found` değerini döndürür. Süre sonu hiçbir zaman istemciye yönelik bir `Retry-After` sağlamaz. Katalog görünürlüğü ve normal bekleme süreleri ayrı ayrı yönetilir.

<a id="runtime-state--agent-quick-reference"></a>

## Çalışma zamanı durumu — aracısı hızlı referansı

> Temsilci kılavuzunun 40 bin bağlam bütçesinin altında kalması için `AGENTS.md` → "Resilience Runtime State" (PR #12743) kelimesi kelimesine taşındı. Yukarıdaki bölümlerin özetlenmiş, temsilciye bakan görünümüdür; numaralandırılmış bölümler tam referans olarak kalır.

OmniRoute birbiriyle ilişkili fakat farklı üç geçici arıza mekanizması vardır. Yönlendirme davranışında hata ayıklarken kapsamlarını ayrı tutun. Bir bakışta harita için [3 katmanlı dayanıklılık diyagramına](../diagrams/exported/resilience-3layers.svg) (kaynak: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) bakın.

### Sağlayıcı Devre Kesici

**Kapsam** : sağlayıcının tamamı, örneğin `glm`, `openai`, `anthropic`.

**Amaç** : upstream/service düzeyinde sürekli olarak başarısız olan bir sağlayıcıya trafik göndermeyi durdurun, böylece sağlıksız bir sağlayıcı her isteği yavaşlatmaz.

**Uygulama** :

- Çekirdek sınıf: `src/shared/utils/circuitBreaker.ts`
- Sohbet gate/execution kablolaması: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Çalışma zamanı durumu API: `src/app/api/monitoring/health/route.ts`
- Paylaşılan sarmalayıcılar: `open-sse/services/accountFallback.ts`
- Kalıcı durum tablosu: `domain_circuit_breakers`

**Devletler** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normal trafiğe izin verilir.
- `DEGRADED`: erken uyarı bandı — arızaları bozulma eşiğini aştı ancak henüz kesici eşiğini geçmedi; trafik hala akmaya devam ediyor, kontrol panelleri uyarıyı gösteriyor. Geçerli bir bağlantı testi veya yeni bir arızanın olmadığı sessiz bir pencere onu `CLOSED` döndürür (`docs/architecture/RESILIENCE_GUIDE.md` pencere vardır).
- `OPEN`: sağlayıcı geçici olarak engellendi; arayanlar, sağlayıcı devre açık yanıtı alır veya başka bir hedefe birleşik yönlendirme atlar.
- `HALF_OPEN`: sıfırlama zaman aşımı doldu; bir araştırma isteğine izin ver. Başarı kesiciyi kapatır, başarısızlık ise tekrar açar.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). The whole-provider breaker runs on `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil       | bozulur | (`circuitBreakerThreshold`) saatinde açılıyor | sıfırlama (`circuitBreakerReset`) |
| ------------ | ------: | --------------------------------------------: | --------------------------------: |
| OAuth        |     `5` |                                           `8` |                             `60s` |
| API anahtarı |     `7` |                                          `12` |                             `30s` |

`PROVIDER_PROFILES` bir `local` profili (`2` Failures / `15s`) da mevcuttur, ancak kesiciye bağlı değildir: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) yalnızca `oauth` veya `apikey` kabul eder ve `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) bu ikisinden birini döndürür (kayıtsız sağlayıcılar `apikey` alır).

`PROVIDER_PROFILES` ayrıca `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) ve `providerCooldownMs` (5/10/1 min) — OAuth/API key/local de tanımlar; burada yerel değerler yukarıdakiyle aynı nedenden dolayı atıldır: bunlar** isteğe bağlı küresel Sağlayıcı Bekleme Süresinin pencere kapısı** (`PROVIDER_COOLDOWN_ENABLED`, varsayılan olarak kapalı) — `open-sse/services/providerCooldownTracker.ts` sağlayıcı düzeyindeki bir giriş, yalnızca `providerFailureWindowMs` içindeki `providerFailureThreshold` arızalarından sonra soğutma olarak sayılır ve ardından `providerCooldownMs` için soğutulur. Bunlar canlı kesicinin eşikleri NOT — kesici davranışını bekleyerek onları ayarlamayın. Her varsayılan `OMNIROUTE_PROVIDER_BREAKER_*` ve `OMNIROUTE_CIRCUIT_BREAKER_*` env değişkenleri aracılığıyla geçersiz kılınabilir; çalışma zamanı açısından doğru referans tablosu `docs/architecture/RESILIENCE_GUIDE.md` bulunur.

Yalnızca sağlayıcı düzeyindeki arıza durumları sağlayıcı kesiciyi tetiklemelidir:

```ts
(408, 500, 502, 503, 504);
```

Çoğu `401`, `403` veya `429` durumu gibi normal account/key/model hataları için tüm sağlayıcı kesiciyi açmayın. Bunlar genellikle bağlantı bekleme süresine veya model kilitlemeye aittir. Genel bir API anahtarı sağlayıcısı `403` terminal provider/account hatası olarak sınıflandırılmadığı sürece kurtarılabilir olmalıdır.

Kesici, arka plan zamanlayıcısını değil yavaş kurtarmayı kullanır. `OPEN` süresi dolduğunda `getStatus()`, `canExecute()` ve `getRetryAfterMs()` gibi okumalar durumu `HALF_OPEN` olarak yeniler, böylece kontrol panelleri ve birleşik aday oluşturucular süresi dolmuş bir sağlayıcıyı sonsuza kadar hariç tutmaz.

### Bağlantı Bekleme Süresi

**Kapsam** : tek sağlayıcı connection/account/key.

**Amaç** : aynı sağlayıcının diğer bağlantılarının istekleri sunmaya devam etmesine izin verirken hatalı bir key/account geçici olarak atlayın.

**Uygulama** :

- Write/update yolu: `src/sse/services/auth.ts::markAccountUnavailable()`
- Hesap selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Bekleme süresi hesaplaması: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ayarlar: `src/lib/resilience/settings.ts`

Sağlayıcı bağlantılarındaki önemli alanlar:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Hesap seçimi sırasında aşağıdaki durumlarda bir bağlantı atlanır:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Bekleme süreleri de yavaştır: `rateLimitedUntil` geçmişte kaldığında bağlantı tekrar uygun hale gelir. Başarılı kullanımda `clearAccountError()`, `testStatus`, `rateLimitedUntil`, hata alanlarını ve `backoffLevel` temizler.

Varsayılan bağlantı bekleme süresi davranışı:

- OAuth temel bekleme süresi: `5s`.
- API anahtarı tabanı bekleme süresi: `3s`.
- API anahtarı `429` mevcut olduğunda yukarı akış yeniden deneme ipuçlarını (`Retry-After`, sıfırlama üstbilgileri veya ayrıştırılabilir sıfırlama metni) tercih etmelidir.
- Tekrarlanan kurtarılabilir arızalar üstel gerilemeyi kullanır:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Yıldırım önleyici sürü koruması, aynı bağlantıdaki eş zamanlı arızaların bekleme süresinin tekrar tekrar uzatılmasını veya `backoffLevel` iki kat artırılmasını önler.

Terminal durumları bekleme süreleri değildir. `banned`, `expired` (yalnızca `EXPIRED_RETRY_MAX` yoluyla N sınırlı yeniden denemeden sonra terminal haline gelir) ve `credits_exhausted` credentials/settings değişene veya bir operatör bunları sıfırlayana kadar kullanılamaz kalması amaçlanır. Geçici soğuma durumuyla terminal durumlarının üzerine yazmayın.

### Model Kilitleme

**Kapsam** : sağlayıcı + bağlantısı + modeli.

**Amaç** : söz konusu bağlantı için yalnızca bir model mevcut olmadığında veya kota sınırlı olduğunda, bağlantının tamamını devre dışı bırakmaktan kaçının.

Örnekler:

- `429` değerini döndüren model başına kota sağlayıcıları.
- Yerel sağlayıcılar eksik bir model için `404` iade ediyor.
- Seçilen Grok modları gibi sağlayıcıya özgü mode/model izin hataları.

Model kilitleme `open-sse/services/accountFallback.ts` bulunur ve aynı bağlantının diğer modellere hizmet vermeye devam etmesine olanak tanır.

### Hata Ayıklama Kılavuzu

- Bir sağlayıcının tüm anahtarları atlanırsa, hem sağlayıcı kesici durumunu hem de her bağlantının `rateLimitedUntil`/`testStatus` inceleyin.
- Sıfırlama penceresinden sonra bir sağlayıcı kalıcı olarak dışlanmış görünüyorsa `getStatus()`/`canExecute()` kullanmak yerine kodun ham `state` okuyup okumadığını kontrol edin.
- Sağlayıcı anahtarlarından biri arızalanırken diğerlerinin çalışması gerekiyorsa, sağlayıcı kesici yerine bağlantının bekleme süresini tercih edin.
- Yalnızca bir model arızalanırsa bağlantı bekleme süresi yerine model kilitlemeyi tercih edin.
- Bir durumun kendi kendini kurtarması gerekiyorsa, gelecekte bir timestamp/reset zaman aşımına ve süresi dolmuş durumu yenileyen bir okuma yoluna sahip olması gerekir. Kalıcı durumlar, manuel kimlik bilgisi veya yapılandırma değişiklikleri gerektirir.

---

## TLS Parmak İzi ve Stealth

Sağlayıcıya özel stealth (JA3/JA4, CCH, obfuscation) ayrı olarak belgelenmiştir — bkz. `docs/security/STEALTH_GUIDE.md` (git; `/docs` içine derlenmez).

---

## Dayanıklılık testleri (Faz 8 · Blok C)

Dayanıklılık mantığına yönelik birim testlerinin ötesinde, üç test çalışma zamanını
gerçek stres/hata koşulları altında zorlar (hepsi entegrasyon/gecelik — hiçbiri PR'ları engellemez):

| Test        | Ne                                                                                                                                                                                                         | Çalıştırma                               |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Sahte upstream düğümü gerçek gecikme/reset/zaman aşımı/503 enjekte eder; devre kesicinin açılıp toparlandığını ve `checkFallbackError`'un 503'ü kurtarılabilir fallback olarak sınıflandırdığını doğrular. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | `--expose-gc` altında `createSSEStream` başına ~500 akış; yığın (heap) tavanın ötesine büyürse başarısız olur (OOM koruması #3069).                                                                        | `npm run test:heap`                      |
| k6 soak     | `/api/monitoring/health` adresine sürekli yük; p95/hata eşikleri.                                                                                                                                          | `k6 run tests/load/k6-soak.js` (gecelik) |

`.github/workflows/nightly-resilience.yml` tarafından yönetilir (cron + dispatch).
Varsayılan `test:integration` içinde chaos ve heap testleri kendini atlar (`RUN_CHAOS_INT`/`--expose-gc` olmadan).

---

## Ayrıca Bkz.

- [Mimari Kılavuzu](./ARCHITECTURE.md) — Sistem mimarisi ve iç işleyiş
- [Kullanıcı Kılavuzu](../guides/USER_GUIDE.md) — Sağlayıcılar, kombinasyonlar, CLI entegrasyonu
- [Auto-Combo Motoru](../routing/AUTO-COMBO.md) — 16 faktörlü puanlama, mod paketleri
