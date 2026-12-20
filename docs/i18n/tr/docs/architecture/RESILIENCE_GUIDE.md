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

**Akış içeriği duraklamaları hesabı soğutmaz.** İçerik duraklaması gözlemcisi (`open-sse/utils/streamHandler.ts`) zamanında hiçbir model çıkışı göndermeyen bir akıştan vazgeçtiğinde, `markAccountUnavailable()` bağlantıdaki hatayı kaydeder ancak bekleme süresi belirlemez: duraklama bu isteğe aittir, çoğunlukla henüz çıktısı olmayan uzun bir akıl yürütme dönüşüdür. Operatörler `resilienceSettings.streamStallCooldown.enabled` (varsayılan `false`) ile tekrar kaydolabilirler.

**`p2c` hesap seçimi için gecikme sinyalini etkinleştirin.** Gönderilen her deneme, ilk bayta kadar geçen süreyi ve bağlantı başına (ve bağlantı + modeli başına) sonucunu bir bellek içi geçiş penceresinde kaydeder: 15 dakika içindeki son 20 örnek (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` `src/sse/handlers/chatHelpers.ts` kaydedilir). `resilienceSettings.p2cLatency.weight` `0` üzerinde olduğunda (0-20 aralığı, varsayılan `0` = kapalı), `src/sse/services/auth.ts` `compareP2CConnections()` çiftin her adayına `weight` puanı ekler. Bunun yarısı, daha hızlı olan adaya oranla gecikmeden (iki kat daha yavaş, tam yarıyı alır) ve yarısı da yuvarlanma hatası oranından gelir. Bu terim yalnızca her iki adayın da en az 3 örneğe sahip olması durumunda geçerlidir; dolayısıyla yeni hesaplar cezalandırılmaz ve tavanı, kota bloke edilen ve kotası tükenen cezaların altında kalır. Kendine ait bir devre eklemez: Arızalı hesaplar hâlâ bekleme süresi, kilitleme ve devre dışı bırakma katmanları tarafından yönetilir. `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ile ayarlayın.

**Akıl yürütme çerçeveleri içerik duraklama bütçesini yeniden başlatır.** Bir akıl yürütme modeli, ilk görünür belirtecinden önce dakikalarca düşünebilir: Claude düşünme metni boş olabilecek `thinking_delta` çerçevelerini akıtır ve Yanıtlar API bir akıl yürütme öğesini birbiri ardına akıtır. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) bu kareleri tanır ve gözlemci, dönüşü iptal etmek yerine her biri için bütçesini yeniden başlatır. Bunlar hala model çıktısı değil, dolayısıyla yalnızca akıl yürütmeyle biten bir dönüş hala boş olarak bildiriliyor ve akıl yürütmeyi durduran ve yalnızca kalp atışı gönderen bir dönüş yine de bekçi köpeğini şaşırtıyor.

Kiro boş olmayan imzaya sahip ikili `reasoningContentEvent` çerçeveleri, bu muhakeme faaliyetini yürütücü aracılığıyla boş bir `reasoning_content` deltası olarak korur. İmza iletilmiyor. Meta veriler, eksik çerçeveler ve boş imzalar içerik bütçesini yeniden başlatmaz; bağımsız aktif akış zaman aşımı ve istemci iptali hala geçerlidir (`open-sse/executors/kiro/reasoning.ts`).

**Terminal durumları (NOT bekleme süreleri):**

- `banned` —, yasaklı anahtar kelime / hesap yasağı tespiti ile ayarlanır (bkz. [BAN_DETECTION](../security/BAN_DETECTION.md) ). İstek başına yukarı akış retleri (`request_rejected`, örn. Anthropic OAuth 403 "İsteğe izin verilmiyor") bunu asla ayarlamaz: bağlantı ve model başına sayılırlar ve `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 saat) ile sınırlı artan bir bekleme süresiyle bu modeli rotasyondan çıkarırlar veya hiçbir model bilinmediğinde bağlantıyı soğuturlar — `open-sse/services/requestRejectedStreak.ts`
- `expired` (sınırlı yeniden denemelerden sonra terminale geçişler — `EXPIRED_RETRY_MAX = 3` üstel gerileme ile — böylece geçici OAuth hataları, hesap kalıcı olarak devre dışı bırakılmadan önce kendi kendini onarabilir)
- `credits_exhausted`

Bunlar, kimlik bilgileri değişene veya operatör bunları sıfırlayana kadar devam eder. Geçici soğuma durumuyla terminal durumlarının üzerine yazmayın.

**Tembel iyileşme:** `rateLimitedUntil` sona erdiğinde bağlantı tekrar uygun hale gelir. Başarılı kullanımda `clearAccountError()` tüm hata alanlarını temizler.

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

Üç oturum benzeşimi başlığı hiçbir zaman yukarı akışa iletilmez — uygulayıcıları, istemci üstbilgilerini aktarmak yerine kendi yukarı akış başlıklarını sıfırdan oluşturur, dolayısıyla bu yalnızca dahili bir korelasyon kimliği olarak kalır.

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

**Kapsam:** sağlayıcı + bağlantı + model üçlüsü.

**Duruma göre kapsam:** başarısız durum, kilitlemenin hangi anahtara yazılacağını belirler
(`open-sse/services/accountFallback/exactModelLock.ts` içindeki `resolveLockoutScope()`):

- `429` / `403` / `402` — kota veya yetkilendirme sinyali — **kota ailesini** kilitler:
  codex için bağlantının tamamındaki `codex` / `spark` kapsamı (her `gpt-5*` modeli), diğer
  sağlayıcılar için `getQuotaScopedModelForProvider()`.
- `404`, yalın modeli kilitler (`getModelLockKey()` `not_found` kapsamını daraltır).
- Diğer tüm durumlar — `5xx` aktarım/sunucu hataları ve OmniRoute'un kalite doğrulamasından
  sentezlediği `502` — yalnızca **tam** sağlayıcı/bağlantı/model üçlüsünü kilitler. Bir modeldeki
  hatalı akış, hesabın kotası hakkında kanıt oluşturmaz; bu kuraldan önce
  `codex/gpt-5.6-luna` üzerinde alınan tek bir boş yanıt, kotası etkilenmemişken bu bağlantının
  tüm `gpt-5*` modellerini 2–30 dakika boyunca (kademeli olarak artarak) yönlendirmeden
  çıkarıyordu.
- Çağıranın açık `scope` seçeneği her zaman önceliklidir (Antigravity `"exact"` iletir).

**Amaç:** yalnızca bir model kullanılamadığında veya kota sınırına ulaştığında tüm bağlantının
devre dışı bırakılmasını önlemek.

**Örnekler:**

- 429 döndüren model başına kota uygulayan sağlayıcılar
- Eksik bir model için 404 döndüren yerel sağlayıcılar
- Sağlayıcıya özgü mod/model izin hataları (ör. Grok modları)

**Uygulama:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Bekleme Süreleri Panosu (v3.8.0)

Arayüz: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Etkin kilitlemeleri şu bilgilerle listeler: sağlayıcı, bağlantı, model, neden, expiresAt.
Operatörler kart üzerinden bir modeli manuel olarak yeniden etkinleştirebilir.

**REST API:**

- `GET /api/resilience/model-cooldowns` — etkin kilitlemeleri listeler
- `DELETE /api/resilience/model-cooldowns` — manuel olarak yeniden etkinleştirir. Gövde: `{provider, connection, model}`. Kimlik doğrulama: management.

### Bekleme Süresi Yöneticisi

Arayüz: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Geçici bir nedenle yönlendirme dışı kalan her bağlantı için, her sağlayıcı sayfasını
ayrı ayrı açmak yerine tek bir sayfa sunar. Bağlantı bekleme sürelerini, model kilitlemelerini ve
terminal durumlarını listeler; bunları bağlantı başına, seçilenler için veya bir sağlayıcının
tüm bağlantıları için temizler ve en sık ayarlanan bekleme süresi kurallarını düzenler:
`streamStallCooldown.enabled` ile OAuth / API anahtarı `connectionCooldown` temel bekleme süresi
ve azami geri çekilme adımı sayısı (`PATCH /api/resilience` üzerinden kaydedilir). Terminal
durumlar (`banned`, `expired`, `credits_exhausted`) listelenir ancak burada hiçbir zaman
temizlenmez.

Aynı sayfadaki **Error cooldown rules** kartı, operatör hata kurallarını
(`settings.providerErrorRules`) ve sağlayıcı başına tüm durumları kapsayan varsayılanları
(`settings.providerErrorDefaults`) `PATCH /api/settings` üzerinden düzenler — eşleştirme
biçimleri için §7 altındaki "Operator-declared rules" bölümüne bakın. Süreler Default
(açık bir bekleme süresi yok), 30 min, 1 h, 5 h, 24 h veya 1–43.200 dakika (30 gün)
aralığında özel bir değer olabilir.

**REST API** (`src/lib/resilience/cooldownManager.ts`, kimlik doğrulama: management):

- `GET /api/resilience/cooldowns[?provider=]` — durum, kalan bekleme süresi, geri çekilme
  seviyesi, son hata türü ve model kilitlemeleriyle birlikte bağlantıları döndürür
  (kimlik bilgileri dahil değildir)
- `POST /api/resilience/cooldowns` — gövde `{connectionIds: string[]}` veya
  `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` döndürür

### Kilitleme ayarları arayüzü + başarıyla azalan kurtarma (v3.8.23)

Model kilitleme, her zaman etkin ve sabit kodlanmış bir davranış olmaktan çıkarılarak, kendi
ayar kartına ve kendini iyileştiren bir kurtarma yoluna sahip, tamamen yapılandırılabilir
ve isteğe bağlı bir özellik hâline getirildi.

**Ayar kartı:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Bu kart, yalnızca etkin kilitlemeleri _listeleyen_ yukarıdaki salt okunur
`ModelCooldownsCard`'dan **farklıdır** — yeni kart _parametreleri yapılandırır_. Varsayılanlar
`DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) içinde bulunur:

| Ayar                    | Varsayılan                       | Anlam                                                                    |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Ana anahtar — model kilitleme **varsayılan olarak kapalıdır**.           |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Model kapsamındaki hata olarak sayılan üst akış durumları.               |
| `baseCooldownMs`        | `120_000` (120 s)                | İlk hata için başlangıç kilitleme süresi.                                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Kademeli olarak artırılan bekleme süresinin üst sınırı.                  |
| `maxBackoffSteps`       | `10`                             | Üstel geri çekilme artış adımlarının azami sayısı.                       |
| `useExponentialBackoff` | `true`                           | Yinelenen hataların bekleme süresini üstel olarak artırıp artırmayacağı. |

Ayarlar normal ayar deposu üzerinden kalıcı hâle getirilir ve resilience ayar şemasıyla
doğrulanır; kart `baseCooldownMs`/`maxCooldownMs` değerlerini
(`maxCooldownMs ≥ baseCooldownMs` olacak şekilde) ve `maxBackoffSteps` değerini sınırlar.

**Başarıyla azalan kurtarma:** kurtarma yalnızca zamanlayıcının sona ermesine bağlı değildir.
Sağlıklı bir yanıt, modelin hata sayısını azaltır; böylece kurtarma süresi içinde iyileşen bir
model, zamanlayıcısı dolmadan kademeli artışı durdurur (ve kilidi kaldırır). Başarılı bir
combo hedefinde `open-sse/services/combo.ts`,
`decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) işlevini çağırır; bu işlev
kaydedilmiş `failureCount` değerini yarıya indirir (`Math.floor(failureCount / 2)`); değer
`0` olduğunda kilitleme girdisi tamamen silinir. Bunun karşılığı olan
`recordModelLockoutFailure()`, kademeli artış penceresi içindeki hatalarda sayıyı artırır
(ve bekleme süresini yükseltir). Bu başarıyla azalan kurtarma, normal zamanlayıcı süresinin
dolmasına ek olarak çalışır — iki yoldan biri modeli yeniden etkinleştirebilir.

**Durum:** kilitlenmeler **bellek içinde** tutulur (process başına `Map`'ler içinde, anahtarı
`provider:connectionId:model` olan `ModelLockoutEntry` değerleri; tam kapsamlı kilitlerin anahtarları
`provider:connectionId:exact:model`), veritabanına
kalıcı olarak yazılmaz — yeniden başlatma sonrasında kaybolurlar. _Ayarlar_ kalıcı olarak saklanır; etkin
kilitlenme _durumu_ geçicidir.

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

## 7. Upstream Durumunun Yeniden Belirlenmesi (yanlış bildirilen kota hataları)

**Kapsam:** geçici kota tükenmesini yanlış HTTP durumuyla bildiren tek bir upstream gateway.

**Amaç:** yanıltıcı durumu SINIFLANDIRMADAN ÖNCE düzeltmek; böylece downstream tüketiciler (fallback engine, combo aggregation, istemciye gönderilen yanıt) hatanın gerçek yeniden denenebilir niteliğini görür.

Bazı gateway'ler GEÇİCİ kota tükenmesini yeniden denenemez bir HTTP
durumuyla bildirir. `agentrouter.org`, standart `429` yerine Çince bir gövdeyle
(`用户额度不足` / `额度不足`) `403` (bazen `400`) döndürür. Claude
Code gibi istemciler `403` durumunu kalıcı kabul edip oturumu sonlandırır ve düzeltme
olmadan fallback engine bunu bir kota olayı yerine `AUTH_ERROR` olarak sınıflandırır.

**Uygulama:**

- Kayıt defteri + eşleştirici: `open-sse/config/upstreamStatusRestatement.ts` — sağlayıcı başına bir kural listesi (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`); `applyStatusRestatement()` aracılığıyla eşleştirilir.
- Çağrı noktası: `open-sse/handlers/chatCore.ts` içindeki `providerFailure:` bloğu (yaklaşık 3654. satır); `parseUpstreamError()` bir upstream yanıtını hata HTTP durumuyla (`!providerResponse.ok`) ayrıştırdıktan hemen sonra ve herhangi bir sınıflandırma çalışmadan önce çağrılır. Böylece tüm downstream tüketiciler düzeltilmiş durumu görür. `200` SSE akışı içine gömülü hatalar ayrı ve daha sonraki bir akış ayrıştırma yolunu izler; bugün bu hook tarafından **kapsanmaz** — bu bilinen bir sınırlamadır ve şu an için agentrouter'ın hata HTTP durumu olarak ortaya çıkan yanlış durumu için gerekli değildir.
- Yeniden deneme uygunluğu: `429`, `RETRY_AFTER_ELIGIBLE_STATUSES` içinde yer alır (`open-sse/services/combo/unavailableRetryGate.ts`); bu nedenle yeniden belirlenen hata, ölü bir `403` olarak sunulmak yerine gerçek bir yeniden deneme penceresi taşır.
- Sentetik `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) yalnızca yeniden belirlenen yanıtın **istemciye** bildirdiği değerdir; bağlantının dahili soğuma/kilitlenme süresinin kendisi değildir — bu süre, yeniden belirlenen hatayı fiilen ele alan mekanizma tarafından ayrı olarak yönetilir (Connection Cooldown'un §2'de açıklanan kademeli backoff'u; API anahtarı sağlayıcıları için temel değer `3s`; veya agentrouter gibi model başına kota kullanan sağlayıcılar için §3'teki Model Lockout). Router'ın dahili olarak yeniden denemeye, istemciye bildirdiği 60 saniyelik pencereden daha önce uygun hale gelmesi mümkündür — bu kasıtlı bir paydır, hata değildir.

Kalıcı hatalar (agentrouter'ın `无权访问模型` — bu modele erişim yok) ASLA yeniden
belirlenmez: `excludeMarkers`, `textMarkers` eşleşse bile kuralı veto eder;
böylece hata özgün durumunu korur ve hiçbir şey sonsuza kadar yeniden denenmez. Eşleşen
sağlayıcı sınıflandırma kuralı
(`open-sse/config/providerErrorRules.ts` içindeki
`agentrouter-model-access-denied`: `reason: "auth_error"`,
`scope: "model"`, bildirilen temel soğuma süresi `6h`), genel apikey kategorisindeki
`FORBIDDEN` erken dönüşünden _önce_, `checkFallbackError`
(`open-sse/services/accountFallback.ts`) tarafından
`honorsRuleLockScope(provider)` (#10334 — şu anda
`providerErrorRules.ts` içindeki `HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin verilenler listesi aracılığıyla yalnızca agentrouter'a özel) koşuluyla ele alınır. Kuralın bildirdiği 6 saatlik soğuma süresi `fallbackResult.baseCooldownMs` üzerinden aktarılır; ancak yine de mevcut model başına kota kilitlenmesi yolunu (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`) kullanır (`#10334`, soğuma süresi kaynağı dışında bu yolu değiştirmez): diğer tüm model kilitlenmelerinde olduğu gibi operatörün `mlSettings.maxCooldownMs` değerine (varsayılan `1_800_000ms` / 30 dakika) düşürülür ve _kalıcı kilitlenme nedeni_ kuralın `"auth_error"` değeri değil, mevcut sabit `"forbidden"` değeri olarak kalır — uçtan uca yalnızca soğuma süresi dikkate alınır, neden dizesi dikkate alınmaz. Bağlantının kendisi etkin kalır; aynı bağlantıdaki kardeş modeller etkilenmez.

Yeniden belirlenen kota hataları (`额度不足`) üretimde bir sağlayıcı kuralına ulaşır
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, kendisine ait bildirilmiş bir soğuma süresi yoktur — persistence katmanının ölçeklendirilmiş backoff varsayılanı uygulanır). #10334'ten bu yana `ProviderErrorRuleMatch` içindeki `scope` uçtan uca TÜKETİLİR, ancak **yalnızca** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin verilenler listesinde yer alan sağlayıcılar için (`providerErrorRules.ts` — bugün yalnızca `"agentrouter"`, `honorsRuleLockScope()` aracılığıyla koşullandırılır). Diğer tüm sağlayıcılar için `scope`, #10334'ten önce olduğu gibi bilgilendirme amaçlı kalır.
`checkFallbackError`, eşleşen kuralın kapsamını `fallbackResult.ruleScope` olarak sunar;
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`), bir `ruleScope` değerinin bağlantı genelinde ve kendi kendini kurtaran bir sinyal olarak dikkate alınmasının gerçekten güvenli olduğunu doğrulayan ortak korumadır (`scope` `"connection"`, `reason` `quota_exhausted`, hiçbir zaman `permanent` veya `creditsExhausted` değil — gelecekteki bir kuralın `scope` `"connection"` değerini kalıcı bir hesap durumuyla eşleştirmesine karşı koruma). İki tüketici bunu çağırır:

- **Kalıcılaştırma** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  passthrough-provider **model başına** kilitleme dalına düşmek yerine
  (agentrouter `passthroughModels: true` → `hasPerModelQuota()`
  `true` döndürür), **geçici bağlantı soğutma süresi** uygular —
  `testStatus: "unavailable"` + `rateLimitedUntil`; hiçbir zaman terminal durum
  (`credits_exhausted`/`banned`/`expired`) oluşturmaz — böylece bağlantı,
  manuel kimlik bilgisi sıfırlaması gerektirmek yerine soğutma süresi
  dolduğunda kendiliğinden yeniden kullanılabilir. `disableCooling: true`
  olan bağlantılar için atlanır (#2997): bu devre dışı bırakma seçeneği bunun
  yerine model başına kilitlemeye düşer (belgelenmiş bir ödünleşim —
  dalın üzerindeki kod yorumuna bakın).
- **Aynı istek içindeki combo yönlendirmesi** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): aynı koruma, bağlantıyı
  `${provider}:${connectionId}` anahtarıyla bellekteki
  `exhaustedConnections` kümesine ekler. Bu yalnızca kendi hedef nesnesinde
  tam olarak bu `connectionId` değerini zaten taşıyan, aynı istekte kalan bir
  hedefi atlar (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `exhaustedConnections`
  aramasından önceki `if (provider &&
connectionId)`) — kardeş hedeflerin kendilerine ait sabitlenmiş
  `connectionId` taşımadığı ve her dağıtımda yanıttaki
  `X-OmniRoute-Selected-Connection-Id` başlığından yalnızca birinin çözümlendiği
  düz model listesi combo'su bu anahtar eşleşmesine hiçbir zaman ulaşmaz. Bu
  yaygın durumda, kalan bir adımın az önce tükenen hesabı yeniden kullanmasına
  karşı gerçek koruma bu Set değildir — üstteki kalıcılaştırma katmanıdır
  (bağlantının `rateLimitedUntil` değeri artık gelecektedir); ayrıca aynı
  koruma, hata için `transientRateLimitedProviders` değerinin bastırılmasını
  sağlar (bkz. "İki aşamalı tasarım" ve `targetExhaustion.ts` içindeki
  `isAgentrouterConnectionQuotaScope` dalının kod yorumu): Set işaretlenmeden
  bırakıldığında, `combo.ts` içindeki `allowRateLimitedConnection` zorunlu
  izin verme davranışı (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`)
  sağlayıcının kalan adımları için devreye GİRMEZ; dolayısıyla kimlik bilgisi
  seçiminin `rateLimitedUntil` filtresine (`src/sse/services/auth.ts:1238`)
  normal şekilde uyulur ve kalan bir adım farklı, hâlâ uygun bir agentrouter
  bağlantısını seçer ya da kullanılabilir kimlik bilgisi bulunamadığı için
  başarısız olur — bu dalın az önce soğutmaya aldığı bağlantıya zorla geri
  dönmez.

### İki aşamalı tasarım: durumun yeniden ifade edilmesi, ardından sınıflandırma

Durumun yeniden ifade edilmesi (`upstreamStatusRestatement.ts`) ve sağlayıcı
sınıflandırma kuralları (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`), her ikisi de sağlayıcı kimliği ve metin işaretçileri
üzerinden anahtarlanan ayrı kayıt defterleridir; ancak farklı yerlerde çalışır
ve farklı amaçlara hizmet ederler: yeniden ifade etme, HTTP durumunu
`chatCore.ts` içinde erkenden yeniden yazar; sınıflandırma kuralları ise
`checkFallbackError()` (`open-sse/services/accountFallback.ts`) içinde
yedek `reason` değerini seçer ve `scope` değerini (`model` / `provider` /
`connection`) kilitler.

Sınıflandırma kuralları, `providerErrorRules.ts` içindeki
`FULL_TEXT_RULE_PROVIDERS` izin listesindeki sağlayıcılar için yalnızca tam
hata **metnini** görür (gövde işaretçileri olan `额度不足` gibi değerleri
eşleştirmek için gereklidir) — şu anda yalnızca `"agentrouter"`. Diğer tüm
**yerleşik katalog** sağlayıcıları için `checkFallbackError`,
`getProviderErrorRuleMatch` işlevine yalnızca yapılandırılmış hatayı
(`{code, type}`) iletir; bu, başlık/durum/kod tabanlı kurallar için yeterlidir,
ancak gövde metni işaretçilerini göremez. `resolveRuleMatchBody()` yardımcısı
bu seçimi gerçekleştirir: izin listesindeki sağlayıcılar için tam hata metni,
diğerleri için yapılandırılmış hata. Bir **yerleşik** sağlayıcıyı
`FULL_TEXT_RULE_PROVIDERS` listesine eklemek, sağlayıcı başına açık bir
etkinleştirmedir — listedeki her sağlayıcı için varsayılan yolun bayt
düzeyinde değişmeden kalmasını sağlamak amacıyla vardır.

Bir kuralın `scope` değeri (`model` / `provider` / `connection`),
`FULL_TEXT_RULE_PROVIDERS` listesinden ayrı bir etkinleştirmedir:
`checkFallbackError` bunu yalnızca `fallbackResult.ruleScope` olarak sunar ve
aşağı akış tüketicileri bunu, aynı dosyadaki
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` izin listesinde bulunan sağlayıcılar için
bilgilendirici bir etiket olmanın ötesinde dikkate alır
(`honorsRuleLockScope()` üzerinden denetlenir — bugün yalnızca
`"agentrouter"`). İzin listesindeki bir sağlayıcı için
`scope: "connection"` eşleşmesinin gerçekte ne yaptığı konusunda yukarıdaki
"Yeniden ifade edilen kota hataları" bölümüne bakın.

**#11104 — operatör tarafından tanımlanan kurallar her iki izin listesini de
bypass eder.** Bir operatör, bu dosyayı düzenlemeden çalışma zamanında
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
üzerinden sağlayıcı başına bir kural tanımlayabilir. Bir operatör kuralını,
**varsayılan** yerleşik katalog kurallarının davranışını korumak amacıyla
kullanılan `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`
izin listelerinin arkasına almak, ayarlar mekanizmasını hâlihazırda listelenen
sağlayıcılar dışındaki her sağlayıcı için etkisiz hâle getirirdi; çünkü kuralı
tanımlamak zaten operatörün açık etkinleştirmesidir. `resolveRuleMatchBody()` ve
`honorsRuleLockScope()` önce `hasOperatorRuleForProvider()` kontrolü yapar:
operatör kuralına sahip bir sağlayıcı, diğer izin listelerinden herhangi birinde
yer alıp almadığına bakılmaksızın ham hata metnini alır ve tanımlanmış
`scope` değeri dikkate alınır.

**Operatör tarafından tanımlanan kurallar** (`OperatorProviderErrorRule`):
her kuralda isteğe bağlı bir `status` ve isteğe bağlı bir `match` bulunur
(`match`, hata metninde büyük/küçük harfe duyarsız düz bir alt dizedir;
hiçbir zaman RegExp değildir, dolayısıyla ReDoS'a neden olamaz) ve iki
alandan en az birini ayarlamalıdır. Her ikisi de ayarlanmışsa AND işlemiyle
birleştirilir; atlanan alan her şeyle eşleşir, dolayısıyla
`{match: "insufficient_quota"}` bu kodu taşıyan herhangi bir durumla
eşleşir. İlk eşleşen kural kazanır. `cooldownMs` en fazla 30 günü kabul eder;
toplamda en fazla 50 kural olabilir.

**Tümünü kapsayan varsayılanlar** (`settings.providerErrorDefaults`, isteğe bağlıdır, `setOperatorProviderErrorDefaults` üzerinden ayarlanır): `{[provider]: {cooldownMs, scope?, reason?}}`
`cooldownMs` değeri 1 dakika ile 30 gün arasında olmalıdır. Bir varsayılan yalnızca hiçbir operatör kuralı ve yerleşik katalog kuralı eşleşmediğinde ve yalnızca 402, 403, 408, 429 ile 5xx hatalarında uygulanır. İstek biçimi hataları (400, 404, 409, 413, 422) ve tek başına görülen 401 hataları kendi işleme mantığını korur. Açık bir `reason` belirtilmediğinde neden, `classifyError` işlevindekiyle aynı şekilde durum kodundan alınır. Bir varsayılan tanımlamak, `hasOperatorRuleForProvider()` açısından operatör kuralı sayılır; bu nedenle varsayılan `scope` değeri (`"connection"`) dikkate alınır. Bir varsayılana uygulanacak etkin bekleme süresi, `cooldownMs` ile sağlayıcının kendi yeniden deneme ipucundan (`Retry-After`, `x-ratelimit-reset` veya gövdedeki bir sıfırlama ipucu; bağlantı bekleme ayarındaki "upstream retry hints kullan" seçeneği açıkken motorun dikkate aldığı ipucunun aynısı) uzun olanıdır. Böylece bir varsayılan kısa bir upstream ipucunu uzatabilir, ancak gerçek bir sıfırlama süresini hiçbir zaman kısaltamaz. Açık bir operatör kuralı kendi `cooldownMs` değerini aynen korur. Ne bir kural ne de bir varsayılan, `markAccountUnavailable` içindeki bağlantı bekleme korumalarını devre dışı bırakır: etkin ve daha uzun bir bekleme süresi hiçbir zaman kısaltılmaz ve terminal durumun üzerine hiçbir zaman yazılmaz. `checkFallbackError` içinde daha önce çalıştırılan yerleşik metin algılayıcıları (kredilerin tükenmesi, günlük kotanın dolması, hesabın devre dışı bırakılması) kendi ifadeleri için hâlâ önceliklidir.

**Bilinen eksik — `providerRuleRegistry`, HTTP 400 için hiçbir zaman kullanılmıyor.**
`checkFallbackError` işlevinin `BAD_REQUEST` dalı, 400 durumunu tamamen kendi desen dizileri (`accountFallback.ts` içindeki `MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` vb.) üzerinden sınıflandırır ve üstündeki `configuredRule`/`getProviderErrorRuleMatch` dalına ulaşılmadan döner. `status: 400` içeren yerleşik bir katalog kuralı (veya operatör kuralı) söz dizimi açısından geçerli olsa da hiçbir zaman çalışmaz. Bugün mevcut kuralların hiçbiri 400'ü hedeflemiyor; dolayısıyla üretimde hiçbir şey etkilenmiyor — ancak gelecekteki bir 400 kuralının eklenebilmesi için önce bu dalın değiştirilmesi gerekir. Bu, kural eklemekten daha kapsamlı bir değişikliktir; çünkü desen dizisi davranışına zaten güvenen her sağlayıcı için 400'ün yeniden sınıflandırılmasına neden olur ve tek sağlayıcılı bir kural eklemesinin kapsamı dışındadır.

### Yeni bir kotayı yanlış bildiren gateway ekleme

1. `statusRestatementRegistry` içine (`open-sse/config/upstreamStatusRestatement.ts`) bir kural dizisi kaydedin. `textMarkers` değerlerini sağlayıcıya özgü tutun; `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) ile çakışan genel İngilizce ifadeleri hiçbir zaman yeniden kullanmayın.
2. Doğru kilit kapsamını seçmek için (`connection`, hesap genelindeki kota için; `model`, model başına hatalar için) isteğe bağlı olarak `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) içine sınıflandırma kuralları kaydedin. Bu adım, üretimde yalnızca kurallarının hata metninin tamamına (gövde işaretçilerine) ihtiyaç duyduğu sağlayıcılar için etkili olur: sağlayıcı kimliğini aynı dosyadaki `FULL_TEXT_RULE_PROVIDERS` içine ekleyin — aksi takdirde `checkFallbackError`, kurala yalnızca yapılandırılmış `{code, type}` hatasını iletir ve gövde metni kuralı canlı trafikte hiçbir zaman eşleşmez. Yalnızca `status`/`headers` üzerinden eşleşen kuralların (Opencode veya Minimax kuralları gibi) bu tercihe dahil edilmesi gerekmez. Ayrıca kural `scope: "connection"` bildiriyorsa ve amaç yalnızca bilgilendirici bir etiket değil, gerçekten bağlantı genelinde bir bekleme süresi ile aynı istek için combo atlama davranışıysa, sağlayıcı kimliğini aynı dosyadaki `HONORS_RULE_LOCK_SCOPE_PROVIDERS` içine ekleyin — bu, `markAccountUnavailable()` (`src/sse/services/auth.ts`) içindeki `isAgentrouterConnectionQuotaScope()` benzeri tüketimi ve `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`) işlevini kontrol eder; bu ekleme yapılmadığında `scope` yine `fallbackResult.ruleScope` üzerinden aktarılır, ancak bunun üzerinde hiçbir işlem gerçekleştirilmez.
3. `tests/unit/upstream-status-restatement.test.ts` ve `tests/unit/agentrouter-error-rules.test.ts` dosyalarını örnek alarak birim testleri ekleyin. Testlere kalıcı değil / `creditsExhausted` değil korumaları ve — sağlayıcının izin listesine alınması gerekiyorsa — `resolveRuleMatchBody()` işlevinin yalnızca bu sağlayıcı için metnin tamamını döndürdüğünü doğrulayan bir test de dahil olmalıdır.

`chatCore.ts`, `classifyError` veya combo için değişiklik yapılması gerekmez.

#### Egress gruplu kilit (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` içindeki sağlayıcılar (opencode ailesi), upstream'in IP gruplu olduğunu varsayar (opencode ücretsiz katmanı hesap bazlı değil, IP bazlıdır — bkz. #9611): `quota_exhausted` **veya** `rate_limit_exceeded` olarak sınıflandırılan bir status-429, rotasyon bunları deneyebilmeden önce, son bilinen egress IP'si başarısız bağlantının IP'siyle eşleşen izin listesindeki aileye ait her bağlantıyı beklemeye alır
— N-1 garantili başarısız upstream çağrısını önler (#10460/#10525 ile aynı yapı).
`rate_limit_exceeded` özellikle dahil edilmiştir: `markAccountUnavailable` yolunda opencode'a özgü kurallar hiçbir zaman eşleşmez (`checkFallbackError` işlevine hiçbir başlık/gövde iletilmez ve opencode `FULL_TEXT_RULE_PROVIDERS` içinde değildir). Bu nedenle gövdesinde abonelik kotası metni ("monthly usage limit reached") bulunan bir 429, `status_429` kuralına ulaşılmadan önce kota metni geri dönüşü (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1 saatlik bekleme süresi) tarafından `quota_exhausted` olarak sınıflandırılır — kota metni içermeyen bir 429 (yalın hız sınırlaması) ise `status_429` kuralı üzerinden `rate_limit_exceeded` olarak sınıflandırılır ve IP ailesini yine beklemeye alır. İzin listesindeki bir sağlayıcı için IP tabanlı hız sınırı, tükenmiş kotayla aynı sinyaldir. Gerçekçi sınırlar:

- **En iyi çaba**: kilit, bağlantının `proxy_logs` içindeki son bilinen `egress_ip` değerini çözümler (24 saatlik pencere, eşzamanlı, önbelleksiz). Önbelleğin soğuk olması (`egress_ip` hiç yoklanmamış) veya satır bulunmaması durumunda → başarısız bağlantı yine dal tarafından soğutulur (bugün olduğu gibi kaydedilir), yalnızca hiçbir kardeş kilitlenmez.
- **Asla terminal değil**: soğutma, yenilenen bir kota penceresidir
  (`testStatus: "unavailable"`); kalıcı bir durum hiçbir zaman IP düzeyindeki bir sinyalden türetilmez. `disableCooling` bağlantıları dalı tamamen atlar.
- **İzin verilen aile için kilit ayrıntı düzeyi değişir**: bu yalnızca bir kardeş optimizasyonu değil, kapsam değişikliğidir. opencode bir `passthroughModels` sağlayıcısıdır; dolayısıyla bu daldan önce bir 429, MODEL başına kilitleme üretirken artık bir bağlantı soğutması üretir — hiç kardeşi olmayan tek bir bağlantıyla çalışan bir operatör için bile. Bu, opencode kural tablosunun zaten doğru olduğunu bildirdiği ayrıntı düzeyidir (`scope: "connection"`, `providerErrorRules.ts`); ancak opencode şu ana kadar `HONORS_RULE_LOCK_SCOPE_PROVIDERS` içinde olmadığı için hiçbir zaman dikkate alınmamıştır. Dal, başarısız bağlantının soğutmasını ve `backoffLevel` değerini `connection` kapsamlı agentrouter dalını örnek alarak kendisi yazar ve döner — MODEL başına engelleme ile aşağıdaki genel yola hiçbir zaman ulaşılmaz.
- **Kombinasyon dahil**: agentrouter dalında olduğu gibi kapsam, bir kombinasyon çağırıcısının 429'a uyguladığı `persistUnavailableState`/`isCombo` düşürmesini kasıtlı olarak göz ardı eder. MODEL başına kilitleme bu kapsamın daha zayıf bir biçimi değildir; yanlış birimdir: tükenen IP hakkında hiçbir şey söylemez, dolayısıyla kombinasyon rotasyonu her kardeş için kesin olarak başarısız olacak bir çağrıyı tüketmeye devam eder.
- **Kardeş güvenliği**: zaten terminal durumda olan (banned/credits_exhausted) veya hâlihazırda daha uzun bir soğutmada bulunan bir kardeşin üzerine hiçbir zaman yazılmaz.
- **Özel izin listesi**: `EGRESS_BUCKETED_LOCK_PROVIDERS` listesinin genişletilmesi açık bir sahip kararıdır; genel bir bağlantı yoktur (pattern #10334/#10419). Kardeş sorgusu, aynı izin listesini SQL sabiti olarak tekrarlamak yerine ona bağlanır; böylece listenin genişletilmesi tek satırlık bir değişiklik olarak kalır.
- **Egress IP rotasyonu, her iki yönde**: arama penceresi (24 saat), egress-IP önbellek TTL'sinden (5 dakika) çok daha geniştir; bu nedenle "son bilinen IP" mevcut durumu değil, geçmişi ifade eder. Bir bağlantının proxy'si pencere içinde rotasyon yaptıysa kilit, gerçekten paylaşılan bir IP'yi **atlayabilir** (kaydedilen IP yeni ve tükenmemiş IP'dir) — ve simetrik olarak, o zamandan beri tükenen IP'den **uzaklaşmış** bir kardeşi soğutabilir. İkinci durum, o kardeşe bir soğutma penceresine mal olur; her ikisi de geçmiş tabanlı bir aramanın kabul edilen en iyi çaba sınırlarıdır.
- **Maliyet**: yalnızca 429 sıklığında gerçekleştirilen, `idx_pl_timestamp` üzerinden pencereyle filtrelenmiş `proxy_logs` üzerinde iki sınırlı tarama. Yeni indeks yoktur (migration 134 YAGNI). Orta büyüklükteki gerçek trafik içeren bir DB kopyasında ölçülmüştür; yüksek aktarım hızlı bir örnek aynı pencere içinde orantılı olarak daha fazla satır tutar.

## Diğer Dayanıklılık Özellikleri

- **22 yönlendirme stratejisi** (öncelik, ağırlıklı, hepsini bir kez deneme, bağlam aktarımı, önce doldurma, p2c, rastgele, en az kullanılan, maliyet açısından optimize edilmiş, sıfırlamaya duyarlı, sıfırlama penceresi, önce sona erme, boşluk payı, kota ağırlıklı, katı rastgele, otomatik, lkgp, bağlam için optimize edilmiş, önbellek için optimize edilmiş, füzyon, ardışık düzen, jev) — bkz. [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Sıfırlamaya duyarlı yönlendirme** (v3.8.0) — kota sıfırlama süresine göre bağlantılara öncelik verir.
- **Arka plan modunda bozulma** — Yanıtları API `background: true` uyarıyla senkronize edilecek şekilde bozuldu.
- **Dinamik takım sınırı tespiti** — takım sayısı limitlerine ulaşıldığında sağlayıcıları geri çeker.
- **Acil durum geri dönüşü** — `OMNIROUTE_EMERGENCY_FALLBACK` tarafından kontrol edilir; operatörler, yeniden başlatmaya gerek kalmadan Özellik Bayrakları sayfasından bunu geçersiz kılabilir.

---

## OmniRoute kendisine ulaşılamadığında

Sağlayıcı devre kesici, bağlantı bekleme süresi ve model kilitleme işlemlerinin tümü ağ geçidinin içinde çalışır. İstemci ağ geçidine ulaşamazsa bağlantı hatası alır. OmniRoute bu başarısızlığa müdahale edemez. İstemci yeniden deneyip deneymeyeceğine ve hangi mesajın gösterileceğine karar verir.

OmniRoute şu anda istemci tarafında bir geri dönüş sağlamıyor ve bunun için herhangi bir politika tanımlamıyor. İstemcide veya ağ geçidinin önünde herhangi bir alternatif rota yapılandırın.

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
