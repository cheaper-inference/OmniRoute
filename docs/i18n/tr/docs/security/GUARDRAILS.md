# Guardrails (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Gerçeğin kaynağı:** `src/lib/guardrails/`

Korkuluklar OmniRoute ve yukarı akış sağlayıcıları arasındaki sınırda güvenliği, politikayı ve içerik dönüşümlerini zorlar. Her bir korkuluk, istek veri yüklerini (`preCall`) ve yukarı akış yanıtlarını (`postCall`) inceleyebilir (ve isteğe bağlı olarak reddedebilir, dönüştürebilir veya açıklama ekleyebilir).

The system is** fail-open** : Bir korkuluk yürütülürken fırlatılırsa, kayıt defteri hatayı kaydeder ve isteğin başarısız olması yerine bir sonraki korkulukla devam eder. Engelleme açık bir karardır (`block: true`), asla bir kaza değildir. Bunun tek istisnası iptal edilen bir istektir: arayanın `signal` iptal edildiğinde, fırlatma korkuluğu kanca koşusunu atlanmak yerine reddeder.

The hooks do** Olumsuz** her rotada veya her yanıtta çalıştırın. Güvenlik kontrolü olarak korkuluğa güvenmeden önce [Kapsam ve limitleri](#coverage-and-limits) okuyun.

## Dahili Korkuluklar

Kayıt defteri, bu korkulukları içe aktarma sırasında öncelik sırasına göre otomatik olarak yükler (bkz `registry.ts` → `registerDefaultGuardrails()`):

| Öncelik | İsim                | Aşama(lar)     | Dosya                     |
| ------- | ------------------- | -------------- | ------------------------- |
| `1`     | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`     | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`     | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`     | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`    | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`    | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`    | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Daha düşük öncelikli numaralar çalıştırılır** Birinci** .

### Vizyon Köprüsü (`visionBridge.ts`) — Modalite Köprüsü PR-1

GLM 5.3 temel modeli ve `glm-5.3-{low,high,max}` açık `supportsVision:false` registry/spec meta verilerine sahiptir. GLM 5.3 Flash çeşitleri yerel görüşlü modeller olarak kalır. Claude Code `/v1/messages` rotası, paylaşılan `handleChat` ön çağrı korkuluk zincirine giriyor** önce** Claude'dan OpenAI'ye çeviri; iç içe `Read` araç-sonuç görüntülerinin, çevirinin bunları OpenAI `image_url` içeriğine (#17069) kaldırmasından önce tanımlanması veya işlenmesi gerekir.

Hedeflenen görüntü taşıyan istekleri keser** görüş dışı modeller** ve ya tüm isteği görsel özellikli bir modele yeniden yönlendirir ya da görüntü parçalarını, yukarı akış çağrısından önce yapılandırılabilir bir görsel model tarafından üretilen metin açıklamalarıyla değiştirir. Bu, salt metin sağlayıcılarının çok modlu yükleri şeffaf bir şekilde işlemesine olanak tanır.

Akış:

1. Hedef model zaten görmeyi destekliyorsa atlayın (zorunlu köprü listesinde görünmüyorsa `isVisionBridgeForcedModel`).
2. Görüntü parçalarını, yetki veren `extractImageParts(messages)` (`visionBridgeHelpers.ts`) aracılığıyla çıkarın.** birleşik medya dedektörü** `open-sse/utils/mediaParts.ts` — `detectMediaParts()` birleşik uyumluluk filtresiyle paylaşılan tek gerçek kaynaktır. Çıkarma, `replaceImageParts` geri ekleyebileceği şekiller için izin verilenler listesine eklenir (↔ sözleşmenin yerine geçen özet): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` ve Responses API `input_image`. Claude Code `tool_result.content` ve Yanıtlar aracı çıktılarının içine yerleştirilmiş eşleşen görüntüler de çıkarılır ve orijinal yollarında değiştirilir; yalnızca göstergeden oluşan şekiller birleşik filtre malzemesidir ve çıkarılmaz. Hiçbiri bulunamazsa atlayın.
3. Çalışma zamanı yapılandırmasını `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`) aracılığıyla çözün: yeni `modalityBridge*` ayar anahtarları kazanır; eski `visionBridge*` anahtarları kalır** tek döngülü geri dönüş** (geri alma penceresi). Köprü devre dışı bırakıldığında herhangi bir medya geçişinden önce atlayın.
4. Yerleşik bir `auto` rotası, rotanın kurallarına göre karar verir: bkz. [`auto` rotasındaki görüntüler](#images-on-an-auto-route).
5. Diğer tüm modellerde mod seçici (`modalityBridgeVisionMode`, aşağıdaki tabloya bakın) yeniden yönlendirmeye veya açıklamaya karar verir. Yeniden yönlendirme, `modifiedPayload` yalnızca `model` değiştirilmiş olarak ve ayrıca meta `{ rerouted, fromModel, toModel, imagesKept }` ile döndürür.
6. Yolu açıklayın: `maxImages` görüntüleri sınırlayın, göreve uygun istemi oluşturun, tanımlama önbelleğine başvurun, görüntü modelini çağırın** paralel olarak** (`Promise.allSettled`) ve `[Image N]: <description>` metin parçalarını yerlerine enjekte edin. Başarısız bir açıklama `null` sonucunu verir: ham görüntü unknown/vision-capable hedefleri (#4012) için korunur, ancak** onaylanmış salt metin doğrudan hedefi** veya sıfır görüş kombinasyonu, kısmi hatalar ve tanımlama çağrısı sınırının (#17069) ötesindeki görüntüler de dahil olmak üzere, tanımlanmamış her görüntü için açık bir `(unavailable — no vision-capable provider connected)` metin koçanı alır. Mevcut tamamen başarısız olan kombo, geri dönüşün yerinde kaldığını belirtir (#8430).
7. `modifiedPayload` + metasını döndürün (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Mod seçici (`modalityBridgeVisionMode`)

| Mod        | Varsayılan | Davranış                                                                                                                                                                                                                                                                                                                           |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔          | Eski buluşsal yöntem, el değmemiş (#6640/#7204): birleşik olmayan modeller, orijinal model zaten kullanılabilir kimlik bilgilerine sahip olmadığı sürece en iyi görüş modeline yeniden yönlendirilir (sonra açıklayın); Birleşik hedefler her zaman açıklanır.                                                                     |
| `describe` |            | Her zaman — açıklayın, yeniden yönlendirme bloğu tamamen atlanır; kullanıcının seçtiği model her zaman cevap verir.                                                                                                                                                                                                                |
| `reroute`  |            | Yeniden yönlendirmeyi zorla: kimlik bilgilerini koruyan model koruması atlanır. Yeniden yönlendirme-** hedef** kimlik bilgisi koruması, kullanılabilir bir görüş hedefi olmadığında hala — uygular; köprü, ham görüntüleri salt metinden oluşan bir hedefi tanımlamak veya bu hedefe göndermek yerine açık bir hatayla bloke eder. |

Zorunlu modlar kısa devre** önce** otomatik buluşsal yöntem çalışır.

#### `auto` rotasındaki görüntüler

Yerleşik bir `auto` yoluna veya bir takma adına yapılan isteğin görüntüleri, metin isteklerinin izlediği kurallara (`src/sse/handlers/chat/autoRouteImages.ts`) uyar: API anahtarının burada hariç tuttuğu hesaplar, anahtarın kullanabileceği hesaplar ve modeller, `hidePaidModels`, `freeAccessPolicy`, model görünürlük listeleri, `excludeTosAvoid` ve rotanın maliyet katmanı (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **Rotanın, görüntüleri okuyan, izin verilen bir modeli var** (her zaman `auto/vision` için): istek, görsellerini saklar ve yedekler de dahil olmak üzere yalnızca bu modeller yanıt verebilir. Uzak bir görüntü için URL, üçüncü taraf Claude biçimli aktarımlar ve MiniMax Kodu yalnızca satır içi olarak sayılır, böylece URL özellikli bir geri dönüş yanıt verebilir. Anthropic kendi API URL alır.
- **Rotanın modelleri salt okunur metin** , tek bir salt metin Qwen sahip `auto/qwen` olduğu gibi: aynı kuralları geçen bir görme modeli, görüntüleri tanımlar ve rota yanıtlarını verir. Kurallar izin verdiğinde `modalityBridgeVisionModel` model ilk önce gider, ardından `PREFERRED_IMAGE_DESCRIBERS` modeller, ardından rota sırasına göre diğer sağlayıcılar ve son olarak da listelenen sağlayıcının diğer modelleri gider. Maliyet katmanı olan bir rotada, ücretsiz modeller ve aboneliğe ait modeller, yapılandırılmış olanın hemen ardından gider. Modellere ve hesaplara en fazla üç deneme dağıtılır ve her biri kendisi için seçilen hesapta kalır. Tanımlayıcının rotanın kategorisi veya ailesiyle eşleşmesi gerekmez.
- **İzin verilen hiçbir model resimleri okumuyor:** başka hiçbir şey onları almaz. İstek meta `{ skipped: true, reason: "no_permitted_vision_model" }` ile değişmeden devam eder.

`describe` modu, rota onları okuyabildiğinde bile görüntüleri açıklar. `reroute` modu, `visionBridgeRerouteTextOnly` ve bir araç sonucu içindeki görüntü, rotanın kendi yerine izin verilen görüş modelleriyle yanıt vermesini sağlar. Rota, adını ve onunla birlikte anahtarın orada sahip olduğu hesapları ve izinleri korur. `reroute` modunda, izin verilen görüş modeli olmayan bir rota, isteği HTTP 400 ile reddeder.

#### Model seçimini açıklayın (`visionBridgeDescribers.ts`)

Yapılandırılmış model (`modalityBridgeVisionModel` veya varsayılan), sağlayıcısı kullanılabilir bir bağlantıya sahip olduğunda ilk olarak çağrılır. Hiçbiri olmadığında köprü kendi başına bir model seçer: OpenAI ve Anthropic kendileri için `PREFERRED_IMAGE_DESCRIBERS` listelenen modelleri sunar, en ucuzu ilk öncedir ve diğer sağlayıcılar tüm görüntü modellerini sunar. Listelenen modellerin hiçbirine erişimi olmayan bir OpenAI veya Anthropic hesabı, tüm görüş modellerini de sunar. Video çerçeveleri de aynı seçimi izler. Yeniden yönlendirme bunu yapmaz çünkü model tüm isteği yanıtlar.

Bir çağrı başarısız olduğunda, köprü o sağlayıcı için listelenen modelleri dener, ardından bağlıysa diğer listelenen sağlayıcıyı dener ve orada durur: görüntü başına en fazla üç çağrı. Listelenen bir model, art arda iki başarısız çağrıdan sonra başarısız olarak sayılır; Reddedilen bir resim veya müşterinin iptal ettiği bir istek sayılmaz. Bazı bağlantılarla sınırlı olan bir API anahtarının çağrıları yalnızca o anahtar için sayılır. Listelenen bir sağlayıcının sunduğu her şey başarısız olsa da görüntüler, bağlı herhangi bir sağlayıcıya gider. Yerel CLI gibi hesaba ihtiyaç duymayan bir sağlayıcı, yalnızca operatörün onu bağlaması veya listelenen hiçbir sağlayıcının bağlanmaması durumunda görüntü alır. Anahtarı reddedilen bir bağlantı, bağlı olarak sayılmaz. Başarısız olan bir model, yanıt verdiğinde veya beş dakika sonra yerini geri alır.

#### API anahtarı kapsamı (`visionBridgeKeyScope.ts`)

Arayanın API anahtarı `allowedConnections`, kota havuzlarını (`allowedQuotas`) veya modelleri (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`) kısıtladığında, köprü yalnızca yeniden yönlendirmeyi seçer ve anahtarın kullanabileceği bağlantılarda anahtarın kullanabileceği modelleri tanımlar. Açıklama çağrısı daha sonra her zaman `x-omniroute-self-loop-key-id` başlığıyla OmniRoute kendi kendine döngüsünden geçer, böylece alıcı sohbet isteği o anahtarın bağlantı ve model politikasını yeniden zorlar. `enforceApiKeyPolicy()` bu başlığı yalnızca kendi kendine döngü taşıyıcısıyla birlikte kabul eder, böylece yalnızca erişimi daraltabilir ve çözümlenmeyen bir kimlik reddedilir.

Anahtar için herhangi bir görüntü modeline izin verilmiyorsa,** onaylanmış salt metin hedefi** görüntü baytlarını yetersiz bir yukarı akışa (#17069) iletmek yerine, görüntü isteğini yerel olarak temiz bir HTTP 400 ile reddeder. Bilinmeyen veya yerel görüş yeteneğine sahip hedefler için, açıklama yolu önceki arıza açma davranışını (meta `{ skipped: true, reason: "no_permitted_vision_model" }`) korur. Anahtarsız istekler ve bu kısıtlamaların olmadığı anahtarlar her görüş modelini kullanabilir. Kendi kendine döngüde, saklanan herhangi bir anahtarın tanım çağrısı aynı zamanda o anahtarı da adlandırır: anahtarın ayarlarıyla ve anahtar için kullanım sayımlarıyla çalışır.

#### Göreve duyarlı açıklama istemi (`modalityBridgeVisionTaskAware`)

Varsayılan** doğru** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) metnini ekler** son kullanıcı mesajı** (500 karaktere kısaltılmış) temel açıklama istemine, açıklamayı kullanıcının gerçekte sorduğu şeye (kodeks-görüntü-vekil modeli) yönlendirerek ve görüntü modelinden görünür metni yazıya geçirmesini ister. — bayrağı kapalıyken veya — kullanıcı metni yokken temel bilgi istemi değiştirilmeden kullanılır.

Tanımlama öz döngüsünün kendi OpenAI uyumlu isteği ( `visionBridgeHelpers.ts` `callVisionModelSingle()` ), herhangi bir istemci sinyaline bağlanmadan her caller/provider için her zaman koşulsuz olarak `image_url.detail: "high"` — talep eder. Düşük ayrıntılı örnekleme, tam olarak bu istemin istediği metin transkripsiyon görevi için OCR doğruluğunu azaltır; bu nedenle, açıklama çağrısının kendisi, orijinal gelen isteğin kullandığı ayrıntı düzeyine bakılmaksızın her zaman yüksek ayrıntı ister. Bu yalnızca dahili açıklama isteği gövdesini etkiler; OmniRoute arayanın kendi `image_url.detail` `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`) cinsinden varsayılanın ayrı olarak ve yalnızca algılanan OpenCode istemcileri için uygulandığı — birincil isteğinde nasıl ilettiğini değiştirmez. Tanımlanan kendi kendine döngünün Anthropic kablo formatı dalında `detail` alanı yoktur ve her iki varsayılandan da etkilenmez.

#### Çıkış sınırını (`modalityBridgeVisionMaxChars`) açıklayın

| Anahtar                        | Varsayılan | Menzil             |
| ------------------------------ | ---------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`        | `0` veya 100–50000 |

`0` (varsayılan) şu anlama gelir:** kapak yok** — `callVisionModel()` tarafından döndürülen açıklama, mevcut davranış korunarak değiştirilmeden geçirilir. 100–50000 aralığındaki herhangi bir değer, `[Image N]: <description>` ( `src/lib/guardrails/visionBridge.ts` `VisionBridgeGuardrail.preCall()` ) olarak geri eklenmeden önce açıklamayı bir `…` son ekiyle keser. Aşağı akış modelinin tam transkripsiyona ihtiyaç duyduğu, ayrıntı ağırlıklı OCR görevleri için bunu yükseltin; Konuşkan görüş modellerinde bunu sınırlı jeton kullanımına düşürün. Kontrol paneli alanı, Vision sekmesinin Gelişmiş panelinde bulunur ( `ModalityBridgeVisionTab.tsx` `modality-bridge-max-chars` ) ve 1 ile 99 arasındaki herhangi bir değeri 100. kata kadar sıkıştırır ve açık bir `0` dokunulmaz — `0` yalnızca "ayarlanmamış" varsayılan değil, kendi başına geçerli bir Zod değeridir (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`).

#### Önbelleği tanımlama (`modalityBridge/bridgeCache.ts`)

Süreç genelinde paylaşılan çıktıları tanımlamak için bellek içi LRU + TTL önbelleği. Görme anahtarı, serileştirilmiş görüntü referansını, temel istemi ve yapılandırılmış köprü modelini karma hale getirir. Göreve duyarlı istemi veya gerçekte yanıtlanan modeli içermez; bu, bir geri dönüşten sonra farklılık gösterebilir; bu nedenle, istemcinin daha sonra yeniden gönderdiği değişmemiş görüntü, açıklamasını yeniden kullanır. Somut bir hedefe çözümlenen, sağlayıcı öneki olmayan bir model adı aynı paylaşılan önbelleği kullanır. Başarısız açıklamalar hiçbir zaman önbelleğe alınmaz. Ayarlar:

| Anahtar                         | Varsayılan | Menzil  |
| ------------------------------- | ---------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`     | —       |
| `modalityBridgeCacheTtlMinutes` | `60`       | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`      | 10–5000 |

#### Uzaktan görüntü normalleştirme (kendi kendine döngülü describe/base64 getirme)

Köprü bir şey getirdiğinde** uzak** görüntünün kendisi — Anthropic, kendi kendine çağrıyı ve Claude-wire formatı base64 dönüşümünü (`ensureBase64ImagesForClaudeWire`) tanımlar; her ikisi de `visionBridgeHelpers.ts` — `fetchRemoteImageAsDataUri()` yoluyla, elde edilen URI verileri, vizyon modeli isteğine gömülmeden önce `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) içinden geçirilir. Büyük boyutlu görüntüler küçültülür** 2048 piksel uzun kenar** ( OpenAI/Anthropic yeniden boyutlandırma sınırıyla eşleşme zaten sunucu tarafında geçerlidir), bu da vizyon modelinin gördüklerini değiştirmeden bytes/latency yüklemesini keser. Yeniden boyutlandırma, dinamik içe aktarma yoluyla yüklenen `sharp` kullanır: yerel ikili dosyasının yüklenemediği bir platformda `normalizeDataUri()`** asla atmaz** — orijinal baytların geçişine geri döner, böylece describe/base64-conversion yolu her zaman çalışmaya devam eder. Görüntü olmayan baytlar (kodu çözülebilir bir görüntü döndürmeyen bir getirme) da dokunulmadan iletilir. Bu normalleştirmenin kapsamı, köprünün kendi kendi kendine çağrısı için getirdiği görüntülerle sınırlıdır —, yalnızca isteğe bağlı mutasyon ilkesi (Zor Kural #20) ile tutarlı olarak hiçbir zaman arayanın ham geçiş yüküne uygulanmaz.

#### Ayarlar şeması + geçişi

Yeni `modalityBridge*` anahtarları `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`) cinsinden Zod tarafından doğrulanmıştır: `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCache*` üçlüsü ve Audio Bridge tarafından kullanılan `modalityBridgeAudio*` grubu. Geçiş `141_modality_bridge_settings.sql` mevcut eski `visionBridge*` değerlerini eşleşen yeni anahtarlara kopyalar (aynı değerdedir, hiçbir zaman operatör tarafından ayarlanan `modalityBridge*` değerinin üzerine yazmaz); eski anahtarlar, bir yayın döngüsü boyunca okuma geri dönüşü olarak kabul edilmeye devam eder.

#### Şeffaflık başlığı + istatistikleri

Açıklama-dönüştürülmüş yanıtlar `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` taşır ( `modalityBridge/bridgeStats.ts` `buildModalityBridgeHeader()` tarafından oluşturulmuştur, `src/sse/handlers/chatHelpers.ts` `withModalityBridgeHeader()` tarafından damgalanmıştır). Yeniden yönlendirilen istekler** HAYIR** başlık — yüküne dokunulmamıştı ve model değişimi yanıt gövdesinin `model` alanında zaten görülebiliyordu.

`GET /api/modality-bridge/stats` (yönetim kimlik doğrulaması, `GET /api/settings` ile aynı katman) `vision`, `audio` ve `video` için her modaliteye özel `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` sayaçlarını döndürür. `averageLatencyMs`, payda olarak tüm denemeleri değil `latencySamples` kullanır; zamanlaması olmayan bir işlem sıfır milisaniyelik bir örnek üretmez. `bridged` başarılı dönüşümler için geriye dönük uyumlu takma ad olmaya devam ediyor; başarısız girişimler bunu artırmaz. Sayaçlar tasarım gereği süreç yeniden başlatıldığında sıfırlanır (telemetri, muhasebe değil).

#### Kontrol paneli yapılandırması

Özel kontrol paneli sayfası `/dashboard/settings/modality-bridge`. URL adreslenebilir `Vision`, `Audio` ve `Video` sekmeleri, `tab` değerini değiştirirken sorgu parametrelerini korur. Vision sekmesi, etkinleştirmeyi, modu, model seçimini (otomatik varsayılan dahil), göreve duyarlı istemi, gelişmiş timeout/image/description-length/cache sınırlarını, çalışma zamanı sayaçlarını ve korunan örnek isteğini gösterir. Ses sekmesi de yayında: etkinleştirmeyi, Otomatik özellikli yalnızca STT model seçiciyi, timeout/max-clip sınırlarını, ses sayaçlarını ve `input_audio` örnek testini ortaya çıkarıyor. Video sekmesi işlevseldir: FFmpeg/ffprobe çalışma zamanı durumunu rapor eder — dört açık UI durumundan biri (prob uçuştayken veya tamamlanamazken `unknown`, probun istemci tarafında atlandığı geridöngü olmayan bir kontrol paneli ana bilgisayarında `restricted`, bir kez problandığında ve eksik olduğu onaylandığında `unavailable` veya FFmpeg/ffprobe sürümleriyle `available` ) — enable/model/frame/video/timeout sınırlarını korur, model seçiciyi görüş özellikli modellere göre filtreler ve video sayaçlarını açığa çıkarır.

AI ayarları altındaki eski Vision Bridge kartı, yeni sayfaya yönelik bir uyumluluk bağlantısıdır; artık formun ikinci bir kopyasına sahip değildir. Medya Sağlayıcıları ayrıca mevcut Konuşmadan Metne oyun alanını kaldırmadan Görüntüden Metne ve Konuşmadan Metne iş akışlarını ilgili Modalite Köprüsü sekmelerine bağlar.

**Kendi kendine döngü kabul bypass'ı:** açıklama çağrısı OmniRoute kendi `/v1` kendi kendine döngüsü (standart dışı bir sağlayıcı modeli veya ortamda anahtarı olmayan bir OpenAI veya Anthropic modeli) üzerinden yönlendirdiğinde, alt istek `x-omniroute-admission-bypass: internal` gönderir ve yerel moddaki yerel `sk_omniroute` nöbetçisi veya operatör tarafından yapılandırılmış `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env anahtarı (#1350) ile çözümlenmiş kendi kendine döngü kimlik bilgisi — ile kimliği doğrulanır, böylece `REQUIRE_API_KEY=true` dağıtımları yine de açıklama çağrısını çalıştırabilir. Baypas yalnızca bu kesin kimlik bilgileri için kabul edilir, dolayısıyla harici istemciler girişi atlamak için başlığı kullanamaz.

Eski varsayılanlar `src/shared/constants/visionBridgeDefaults.ts` bulunur; yeni mode/task-aware/cache varsayılanları ve ayar çözümleyicisi `src/shared/constants/modalityBridgeDefaults.ts` mevcuttur. Korkuluk, testlerin sahte `getSettings` ve `callVisionModel` uygulamalarını enjekte edebilmesi için bir `deps` yapıcı seçeneğini ortaya çıkarır.

### Ses Köprüsü (`audioBridge.ts`) — Modalite Köprüsü PR-3

Ses içeren sohbet isteklerini, ses girişini kabul ettiği bilinmeyen bir hedefe ulaşmadan önce durdurur. Sohbet isteğini hiçbir zaman yeniden yönlendirmez: Ses parçaları, mevcut OpenAI uyumlu çok parçalı uç nokta aracılığıyla kopyalanır ve seçilen sohbet modeli, metin transkriptleriyle devam eder.

Akış:

1. `supportsAudio` `getResolvedModelCapabilities()` aracılığıyla çözümleyin. Açık sağlayıcı kayıt defteri meta verileri kazanır, ardından statik model meta verileri kazanır ve ardından senkronize edilen `modalities_input`. `audio` olmadan bildirilmiş bir giriş listesi `false`; hiçbir yetenek kanıtı kalmadı `null`. Hem `false` hem de `null` muhafazakar köprüyü etkinleştirirken `true` onu atlar.
2. Paylaşılan `detectMediaParts()` algılayıcı aracılığıyla `modalityBridgeAudio*` ayarlarını çözümleyin ve her mesajdan eklenebilir üst düzey ses parçalarını çıkarın. Desteklenen tel şekilleri OpenAI `input_audio`, `audio_url` ve `source.media_type: "audio/*"`. Yönlendirme için iç içe ses algılanır ancak ekleme yolu tarafından kaldırılmaz. Çalışma `modalityBridgeAudioMaxClips` ile sınırlandırılmıştır; sonraki kısımlara dokunulmaz.
3. Yerleşik bir `auto` rotası veya bir takma ad için, kimin metne dönüştüreceğine rotanın kuralları karar verir: bkz. [`auto` rotasında ses ve video](#audio-and-video-on-an-auto-route). Diğer herhangi bir model için, yapılandırılmış bir `provider/model` kabul edin veya `selectAudioBridgeModel()` `AUDIO_TRANSCRIPTION_PROVIDERS` sabit katalog sırasına göre yürütmesine izin verin ve kullanılabilir bir etkin sağlayıcı kimlik bilgilerine sahip ilk modeli seçin.
4. `callAudioTranscription()` base64/data-URI sesini çok parçalı bir `file` dönüştürür veya DNS sabitlemesi ve 25 MB sınırı ile yalnızca genel giden giden koruma aracılığıyla uzak bir `audio_url` indirir. Daha sonra dosyayı ve seçilen modeli, `resolveSelfLoopBearer()` ile doğrulanan yerel `/v1/audio/transcriptions` kendi kendine döngüsüne POSTs. Mevcut transkripsiyon yolu normal kimlik bilgisi aramayı, cooldown/rate-limit işlemeyi ve sağlayıcı gönderimini gerçekleştirir.
5. Başarılı çağrılar, parçalarını `[Audio N]: <transcript>` ile değiştirir. Çağrılar `Promise.allSettled` ile yürütülür: bireysel bir arıza, orijinal ses parçasını (#4012 sözleşmesi) korur. Her çağrı başarısız olursa ve hedef `supportsAudio === false` olarak kanıtlanmışsa, parçalar `[Audio N]: (unavailable — no STT provider connected)` (#8430 sözleşmesi) haline gelir. Bilinmeyen bir hedef (`null`) için, tamamen başarısızlık sonucuna dokunulmadan kalır. Kullanılabilir STT kimlik bilgisi olmayan kanıtlanmış salt metin hedefi, bir ağ çağrısı yapmadan aynı açık saplamayı alır.

#### `auto` rotasında ses ve video

Bir sesin transkripsiyonu, bir videonun karelerinin açıklaması ve film müziğinin transkripsiyonu [, `auto` rotasındaki](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`) görüntülerle aynı kuralları izler.

- **Ses ve film müziği:** Transkripsiyon modelleri rotanın sohbet modellerinin yerini alır. `modalityBridgeAudioModel` bir modelde, kurallar izin verdiğinde yalnızca o model kullanılır; sağlayıcı olmadan adlandırılır, ona sahip olan herhangi bir sağlayıcıda kullanılır. Orada isimli bir kombo kullanılmıyor. Aksi takdirde katalog sırasına göre her sağlayıcının bir modeli denenir; Maliyet katmanı olan bir rotada, hiçbir maliyet eklemeyen modeller ilk sırada yer alır. Adını kayıtlı bir kombinasyonla paylaşan bir model atlanır ve aynı şekilde transkripsiyonun kapalı olduğu bir hesap da atlanır. Yalnızca sohbetten gizlenen bir model hâlâ yazıya aktarılıyor. En fazla üç deneme `modalityBridgeAudioTimeout` paylaşır ve her biri kendisi için seçilen hesapta kalır.
- **Çerçeveler:** rotanın görüntülerini açıklayan modeller bunları açıklar ve `modalityBridgeVisionModel` yerini Video modeli alır.
- **İzin verilen model yok:** hiçbir sağlayıcı bağlı olmadığında olduğu gibi sesi veya videoyu başka hiçbir şey almaz.

Başarılı transkriptler, süreç genelindeki Modalite Bridge LRU/TTL önbelleğini kullanır. Anahtar, ses referansını, kararlı `audio-transcription` işlem etiketini ve seçilen STT modelini birleştirir; hatalar hiçbir zaman önbelleğe alınmaz. Ses denemeleri paylaşılan `bridged`, `cacheHits`, `failures` ve `lastUsedAt` sayaçlarını günceller. Dönüştürülen yanıtlar, kopyalanan modelle birlikte `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` taşır (birden fazla olduğunda `mixed` ); dokunulmamış istekler bir Ses Köprüsü segmenti almaz.

Çalışma zamanı ayarları DB desteklidir ve Zod tarafından doğrulanmıştır:

| Anahtar                       | Varsayılan | Menzil               |
| ----------------------------- | ---------- | -------------------- |
| `modalityBridgeAudioEnabled`  | `true`     | —                    |
| `modalityBridgeAudioModel`    | `""`       | Otomatik veya STT ID |
| `modalityBridgeAudioTimeout`  | `60000`    | 1000–300000          |
| `modalityBridgeAudioMaxClips` | `3`        | 1–10                 |

Paylaşılan önbellek `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` ve `modalityBridgeCacheMaxEntries` tarafından kontrol edilmeye devam eder.

### Video Köprüsü (`videoBridge.ts`, `videoBridgePipeline.ts`)

Bilinen yerel video desteği olmayan bir hedef çağrılmadan önce Sohbet Tamamlamaları `messages` ve Responses API `input` üst düzey video bölümlerini keser. Desteklenen şekiller `input_video`, `video_url`, `video_source`, HTTPS URLs ve `data:video/*;base64,...` verileri URIs. Metindeki düz dosya adları video olarak değerlendirilmez.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) istek geçişinin, capability/policy kontrolünün, istek başına toplamanın ve yanıt yükünün sahibidir. Her video çalışması için — edinimi, tüm sonuç önbelleği, bir çerçeve dizisini tanımlar (arayan tarafından bildirilen herhangi bir ses metnini birleştirir) ve deneme başına metrics/abort/cleanup —, `videoBridgePipeline.ts` içindeki `processVideoPart` arkasında gizlenir ve `preCall` döngüsü içindeki video parçası başına bir kez çağrılır. Bu modül aynı zamanda açık bağlantı noktası sınırlarını da tanımlar: `VideoMediaBrokerPort` (baytların alınması ve örneklenmiş çerçevelerin çıkarılması), `VideoAudioTranscriptionPort` (arayanın bildirdiği bir ses metnini örneklenmiş altyazılarla birleştirmek) ve `VideoDrilldownPort` (eski ham depo şekli). Üretim STT ve çerçeve tutma, `createVideoSttAdapter` ve `createVideoDrilldownAdapter` yoluyla tanımlama noktasının etrafında oluşturulur; ikincisi, paylaşılan opak tanıtıcı yaşam döngüsünü kullanır.

Genel `/v1` istek yolu hiçbir zaman bir alt süreci içe aktarmaz veya çağırmaz. Uzak videolar 50 MiB sınırı altında indirilir; satır içi base64 videoları, video başına 36 MiB kodu çözülmüş muhafazakar bir sınıra sahiptir, böylece model/messages/framing zarfı, 50 MiB olan genel JSON isteği kabul sınırının içinde kalabilir. Satır içi uzunluk ve kodu çözülmüş boyut tahminleri, tahsisten önce kontrol edilir. HTTPS DNS sabitlemeli mevcut yalnızca genel giden giden korumayı kullanarak, ilk uzak URL ve her yeniden yönlendirmede gereklidir. Baytlar daha sonra tam dahili `POST /api/modality-bridge/video/extract` aracı sınırını geçer. Bu rota hem `LOCAL_ONLY` hem de `SPAWN_CAPABLE`, yalnızca işlem başına kimliği doğrulanmış, güvenilen geridöngü isteğini kabul eder ve hiçbir zaman URL, dosya sistemi yolu, yürütülebilir dosya veya argüman listesini kabul etmez. API gövde boyutu işlem hattı ve işleyicinin artımlı gövde okuyucusu, bağımsız olarak 50 MiB aracı giriş sınırını zorlar. Sınırlandırılmış kuyruğu her seferinde bir çıkarma işlemi gerçekleştirir, dört bekleyen işe izin verir ve bekleyen girişi 100 MiB ile sınırlandırır.

Aracının içinde `ffprobe` özel bir yerel dosyayı okur; sabit biçimli izin verilenler listesi, oynatma listesi ve bildirim biçimlerini hariç tutar. İzin verilen MOV ailesi kapsayıcıları için harici MOV veri referansları varsayılan olarak devre dışı kalır ve sabit komut bunları etkinleştirmez. Hem `ffprobe` hem de `ffmpeg` `file` -only protokolü beyaz listesini, tek iş parçacığını, sabit bağımsız değişken dizilerini, kabuk yok ve `PATH` çözümlenen yürütülebilir dosyaları kullanır. Ekli resimli kapak yayınları oynanabilir adaylar değildir. Oynatılabilir tüm akışların sınırları karşılaması gerekir ve deterministik en düşük endeks geri dönüşünden önce açık bir varsayılan akış tercih edilir. Videolar 600 saniye, boyut başına 8.192 piksel ve 33.554.432 kaynak pikselle sınırlıdır. FFmpeg 1-16 orta nokta JPEG karesini örnekler, daha küçük girişlerin ölçeğini yükseltmeden uzun kenarı en fazla 1.024 piksele ölçeklendirir ve hiçbir zaman URL almaz. Örnekleme varsayılan olarak `uniform`. İsteğe bağlı `scene_aware` ve deneysel `segment_aware` politikaları, halihazırda doğrulanmış yerel akış üzerinden ek bir sabit FFmpeg geçişi gerçekleştirir, sınırlı `showinfo` sahne zaman damgalarını seçer ve dedektör arızası, zaman aşımı, hatalı biçimlendirilmiş çıktı veya boş bir aday kümesi durumunda belirleyici olarak aynı tekdüze orta noktalara geri döner. Segmente duyarlı mod, orta nokta örneklerini doğrulanmış sahne aralıklarıyla orantılı olarak tahsis eder; segmente duyarlı kanıtlar ve geri dönüş davranışı aşağıda ayrıntılı olarak açıklanmıştır. Her poliçede seçimden sonra 16 karelik sert tavan uygulanır. Sahneye duyarlı bir isteğin yalnızca tek karelik bir bütçesi olduğunda, etkin tam video veya odak penceresinin tek tip orta noktasını kullanır ve `policyEffective: uniform` raporunu verir: seçilen tek bir sahne karesi, her iki zamansal ucu da koruyamaz. Arayan kişi isteğe bağlı olarak sınırlı bir odak penceresi (`start`/`end` saniye) sağlayabilir; sınırlar medya süresine sabitlenir, tersine çevrilmiş veya sonlu olmayan pencereler reddedilir ve tüm örnekleme politikaları yalnızca normalleştirilmiş aralık içinde gerçekleştirilir. Ortaya çıkan pencere, örnekleme meta verilerine ve güvenilmeyen açıklama önekine dahil edilir, böylece aşağı akış modelleri odaklanmış bir alıntıyı tam zaman çizelgesinden ayırt edebilir.

Anlamsal altyazı odağı ayrı ve açık bir ayardır. Varsayılan `full` analiz modu mevcut çerçeve istemini korur ve istek metnini hiçbir zaman altyazı modeline iletmez. `focused` modunda, köprü aynı Sohbet veya Yanıtlar kapsayıcısından yalnızca boş olmayan, kullanıcı tarafından yazılan en son `text`/`input_text` okur, bunu NFC olarak normalleştirir, kontrol karakterlerini ve boşlukları daraltır ve bunu 500 Unicode kod noktasıyla sınırlar. Boş bir sonuç tam `full` istemine geri döner. Kullanılabilir bir ipucu, özel bir güvenilmeyen kullanıcı bağlamı bloğunda JSON olarak serileştirilir ve yalnızca gözlemlenebilir ayrıntılara öncelik verebilir; medyada görünen veya işitilen aşağıdaki talimatlara ilişkin ayrı uyarıyı geçersiz kılamaz. Metinsel odak hiçbir zaman `start`/`end` sonucunu çıkarmaz veya zamansal örnekleyiciyi değiştirmez.

#### FU-07 yapısal segment kanıtı

`segment_aware` halihazırda doğrulanmış yerel video akışı üzerinden sınırlı bir ön analiz geçişi kullanır. Sabit filtre zinciri ilk önce en fazla 320 piksel genişliğe ölçeklenir, sahne değişikliklerini ve donmuş aralıkları algılar, ardından bulanıklık, ortalama luma ve spatial/temporal bilgileri için saniyede 1 kare hızında örnekleme yapar. Geçiş, 600 yapısal örnek, bir FFmpeg/filter iş parçacığı, aynı `file` -only protokolü ve kapsayıcı izin verilenler listeleri, 1 MiB işlem-çıkış sınırı ve aracının paylaşılan abort/deadline. en fazla 30 saniye ile sınırlıdır. İstekten hiçbir zaman bir komut, filtre, yol veya URL kabul etmez.

Yapısal değerler anlamsal video anlayışı değil, deterministik örnekleme kanıtıdır. Konular, eylemler, altyazılar, konuşmalar veya kullanıcının amacı hakkında bir çıkarımda bulunmazlar. Sahne ve donma sınırları bölümler oluşturur; kapsamın dondurulması, bulanıklık, pozlama, mekansal ayrıntı ve zamansal değişiklik yalnızca mevcut 1-16 kare bütçesinin nasıl tahsis edildiğini etkiler. Tamamen dondurulmuş bir bölüm tek kareyle sınırlandırılırken, dondurulmamış bölümler kalan bütçe için rekabet eder. Sınırların sayısı karelerden fazla olduğunda, tekdüze zaman çizelgesi kapsamı korunur, böylece hızlı erken kesmeler uzun bir sondaki segmenti gizleyemez. Donma sınırının 1 saniyelik analiz çözünürlüğü içindeki sahne sınırları birleştirilir.

Eksik filtreler, malformed/empty kanıtları, bir dedektör hatası veya sınırlı ön analiz zaman aşımı, tam olarak tek tip orta nokta politikasına açık değildir. Arayanı iptal etme veya aracının son teslim tarihi başarısız bir şekilde açılmaz: uçuş sırasındaki alt işlemi sonlandırır, daha sonra çerçeve çıkarılmasını önler ve özel geçici ağaç `finally` kaldırılır.

`scripts/perf/video-bridge-fu07-eval.ts` tekilleştirme sonrası altyazı çağrı tasarrufları, yoğun hareketli bütçe tahsisi, blur/exposure/SI-TI kanıtları, uzun kuyruklu hızlı kesintiler ve kademeli olarak silinen hatalı pozitifler için deterministik gerçek FFmpeg fikstürleri üretir. Analiz öncesi duvar süresini ve `/usr/bin/time` mevcut olduğu durumlarda alt CPU ve zirve RSS kaydeder. Kalite kontrolleri yalnızca yapısal kahinlerdir. Gerçek altyazı modeli kalitesi `HOLD` kalır çünkü bu koşumun yetkili bir son noktası veya donmuş yargıcı yoktur. `--caption-cost-per-call-usd` çağrı başına açık bir pozitif tahmin sağlamadığı sürece parasal tasarruflar da `HOLD` olarak kalır; senaryo hiçbir zaman her iki sonucu da uydurmaz.

Her çerçeve 4 MiB ile sınırlıdır, tüm ham çerçeveler birlikte 23 MiB ile ve serileştirilmiş aracı yanıtı 32 MiB ile sınırlıdır. `finally` özel bir geçici dizin kaldırıldı. OmniRoute FFmpeg paketlemez ve özel bir yürütülebilir yolu kabul etmez. Altyazı eklemeden önce köprü, koruyucu bir görsel tekilleştirme geçişi uygular: her JPEG 16 × 16 gri tonlamalı ara belleğe indirgenir ve yalnızca tutulan son kareyle karşılaştırılır. Bir karenin üzerinde talep edilen altyazı bütçesi için çıkarma, bu bütçenin iki katına kadar sınırlı bir aday havuzu sağlar ve hiçbir zaman 16 kareyi aşmaz. Talep edilen üst sınır yalnızca tekilleştirmeden sonra uygulanır; ilk ve son seçilen adaylar, bütçe en az iki olduğunda son azaltma sırasında korunur. Sürümlendirilmiş `grayscale-16x16-mean-cells-v2` politikası, ortalama luma deltasından büyük olanı ve normalleştirilmiş deltası en az 0,05 olan küçük resim hücrelerinin oranını kullanır. Yinelenen eşik, çalışma zamanı ayarı olarak ortaya çıkmak yerine öngörülebilirlik için seçilen sabit 0,04'tür. Bu ikincil yüksek kontrastlı sinyal, yalnızca ortalama karşılaştırmanın gizleyebileceği küçük hareketi ve görünür metin değişikliklerini korur. Karşılaştırıcı veya kod çözücü hataları açılmaz ve kapsama alanı korunur. Çıktı meta verileri, çıkarılan adayları, başarıyla kullanılan kareleri ve bırakılan görsel kopyaları ayırır.

Açıkça işaretlenmiş bir video bölümü, zaman damgalı bir bağlantı sayfası isteyebilir. Köprü en fazla 4 sütunlu, 16 çerçeveli bir JPEG ızgarası oluşturur. Her 512 piksellik hücre, kaynak zaman damgasını yüksek kontrastlı bir alt banda yazarken aynı zaman damgaları, aşağı yönde ilişkilendirme ve denetim için metinsel meta verilerde kalır. JPEG tamamı 32 MiB ile sınırlı kalır. `sharp` ızgaranın kodunu çözemezse veya oluşturamazsa köprü bireysel JPEG çerçevelerine geri döner; istemci iptali sayfa işlemi boyunca yayılmaya devam eder.

Promosyon kanıtları kasıtlı olarak sentetik bileşim mikro kıyaslamalarından ayrı tutulmaktadır. `scripts/perf/video-bridge-contact-sheet-eval.ts` gerçek OpenAI uyumlu görüntü modelleri için şema sürümlü bir A/B donanımını tanımlar. Sağlayıcı tarafından bildirilen belirteçleri, uçtan uca duvar gecikmesini (sayfa bileşimi dahil), model çağrı sayısını ve bildirim tanımlı bilgi saklamayı ölçer. Ham model yanıtları rapora yazılmaz; yalnızca SHA-256 özetleri ve eşleşen IDs gerçeği korunur. Kablo demeti, `--execute-real` geçilmediği ve `--model`, `OMNIROUTE_BASE_URL` ve `OMNIROUTE_API_KEY` yapılandırılmadığı sürece hiçbir ağ veya ücretli model çağrısı yapmaz. Bu açık gerçek çalıştırma olmadan, makine tarafından okunabilir kararı `HOLD` kalır; sentetik payload/call-count ölçümleri tek başına tanıtım kanıtı değildir.

Ayrı `scripts/perf/video-bridge-promotion-eval.ts` FU-07 veya FU-09 gözlemlerini tüketir. Terfiye kabul için sekiz sentetik senaryo türünün tamamının yanı sıra sterilize edilmiş gerçek bir klip, rol ve vaka başına en az üç ölçülen tekrar, beyan edilen on metriğin tümü, dondurulmuş media/prompt/expected-fact/settings özetleri, benzersiz gözlem IDs ve doğrulanmış tohumlanmış A/B sırası gerekir. Yürütme makbuzu, derlem özetini, kesin aday SHA ve model revizyonunu bağlar. 30 saniyenin üzerindeki CPU, 512 MiB üzerindeki zirve RSS veya 30 saniyenin üzerindeki ön analiz dahil olmak üzere eksik veya geçersiz ölçümler `HOLD` kalır. Bunlar kanıt kabul sınırlarıdır, yeni bir çalışma zamanı RSS uygulama garantisi değildir.

FU-07 en az %98 kalite muhafazası ve başlangıç değerinin 1,2 katından fazla olmayan p95 gecikmesinin yanı sıra eşdeğer ortalama altyazı çağrılarında 0,05 mutlak büyük/küçük harf dengeli ortalama hatırlama iyileştirmesi veya tekilleştirme sonrası altyazı çağrılarının en az %10 daha az olmasını gerektirir. FU-09 en az 0,85 kalite, %95 saklama, %20 ortalama gecikme azalması ve %10 token azaltma gerektirir. Kritik olgu kaybı, enjeksiyon uyumluluğu veya eksik kullanım tanıtımı engeller. Bir yürütme hiçbir şeyi destekleyemez: `--previous-report` aynı policy/model revision/candidate/corpus. iki ayrı, örtüşmeyen, ardışık olarak uygun yürütmesini doğrular Bir örnekleme deneyi, bir bağlantı sayfası deneyini doğrulayamaz.

Toplayıcılar, yanıtları belleğe puanlamalı ve `responseDigest` artı metrikleri ve gözlem bağlamalarını kaydetmeli, yanıt metnini asla kaydetmemelidir. Tüketici aynı zamanda eski ham gözlemleri de okur ancak bu metni asla raporlarına kopyalamaz. Her gözlem için tam olarak `responseDigest` veya `rawResponseText` biri kabul edilir. Sürümü belirlenmiş izin verilenler listesi, değiştirilemez bir `hold` varsayılanıyla boş kalır. Uygun bir giriş, kanıt referansını, politikasını, model revizyonunu, kesin aday SHA, bildirim özetini ve iki farklı çalıştırma IDs gerektirir; çelişen bağlamlar reddedilir. Bu meta veriler bir denetim sözleşmesidir; referans verilen dosyanın gerçek ölçümler içerdiğinin kanıtı değildir. Herhangi bir giriş eklemeden önce gerçek makbuzları inceleyin. Yönetim istatistikleri uç noktası ve Video kontrol paneli ihtiyatlı hazırlığı ortaya koyuyor. Yapılandırılmış bir model takma adı tek başına kendi revizyonunu veya çalışan aday SHA oluşturmaz; bu nedenle mevcut kontrol paneli, başka bir yürütme bağlamındaki uygunluğu yeniden kullanmak yerine `HOLD` rapor eder. Açık deneysel seçim, terfiden ayrı kalır; hiçbir varsayılan otomatik olarak değişmez.

Arayanlar, zaten hizalanmış metne sahip olduklarında, desteklenen bir video bölümüne isteğe bağlı bir `transcript.cues` dizisi ekleyebilirler. Her işaret `text`, incelenen süre içinde sonlu bir `start`/`end` aralığını ve beyaz listeye alınmış bir `source` (`client`, `embedded` veya `audio-bridge`) taşımalıdır; `confidence` varsayılan olarak `1` ve `0` ile `1` arasında kalmalıdır. Tam yinelenen ipuçları daraltılır. OmniRoute hiçbir zaman transkripsiyonu bu meta verilerden başlatmaz: doğrulanmış ipuçları, kaynak, güven ve aralıkla birlikte açıklanan sonuca kopyalanır ve çerçeve başlıklarının yanında güvenilmeyen gözlemler olarak oluşturulur. Geçersiz, aralık dışı veya kaynağı olmayan metin, altyazı akışına karıştırılmak yerine reddedilir. Her iki istek gövdesi transkript kanalı da, kendinden onaylı `embedded` veya `audio-bridge` etiketleri dahil olmak üzere `client` sağlanan kaynağı normalleştirir. Yalnızca sunucuya ait bir bağdaştırıcı bu güvenilir etiketleri salt kod `trustedSource` bağımsız değişkeni aracılığıyla atayabilir; bir istek JSON alanı bu bağımsız değişkene ulaşamaz. Transkript metni, kaynağına bakılmaksızın medyadan türetilmiş güvenilmeyen içerik olarak kalır ve hiçbir zaman yetkilendirmeyi belirlememelidir.

İleri düzey bir arayan, aynı video için bir `audioTranscript` parçası sağlayabilir; sunucu transkripsiyonunun kanıtı olarak değil, müşteri tarafından sağlanan metin olarak kabul edilir. Füzyon dikişi, görsel ve işitsel gözlemleri tek bir son tarih ve iptal sinyali altında yürütür, bunları ortak bir zaman çizelgesinde sıralar, tam kopyaları daraltır ve yalnızca bir taraf başarılı olduğunda kısmi bir sonuç bildirir. Geçersiz bir `audioTranscript` görsel açıklamanın tutulduğu — kısmi sonucunun bozulmasına neden olur ve ses dalı, videonun tamamını başarısız kılmak yerine, arındırılmış bir hata kodu — kaydeder. Şube başına kullanılabilirlik, kısmi bayrak ve arındırılmış hata kodları, açıklanan sonuçta, korkuluk meta verilerinde (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), sonuç önbellek meta verilerinde ve köprü füzyon sayaçlarında korunur. Varsayılan Video Köprüsü yolu, konuşmayı metne dönüştürmeyi başlatmaz veya ikinci bir medya kopyasını indirmez; bu açık parça olmadan yalnızca video olarak kalır.

**Transkript saklama (#12150 P1).** Bu, Video Bridge'in (kendisi dahil) bir transkript işareti oluşturduğunda otomatik olarak uygulanır — ayrı bir saklama işareti yoktur. Bir istek, herhangi bir transkript işaretini (arayanın bildirdiği bir `transcript` veya birleştirilmiş `audioTranscript`) oluşturduğunda, korkuluk onu `videoBridgeObserved` işaretler ve video açıklamasının düzeltilmiş bir gölgesini üretir — her işaretin serbest metin gövdesinin `[redacted-video-transcript]` ile değiştirildiği özdeş bir oluşturma, dize bir araya getirilmeden önce yapılandırılmış işaret alanının değiştirilmesiyle oluşturulur (asla düzleştirilmiş metni ayrıştırarak değil, dolayısıyla işaret içeriği olmaz — `[inaudible]`/`[music]` — gibi `]` içeren cisimler dahil olmak üzere düşmanca veya sıradan hayatta kalabilir). Kalıcı çağrı günlüğü isteği gövdesi, içerik eşitliğiyle eşleşen, redaksiyona tabi tutulan gölge için videodan türetilmiş her metin parçasını değiştirir; `fullText` çapası, bitmiş çağrı öncesi korkuluk yükünden yeniden okunur, böylece daha sonraki zincir korkulukları ( PII ve kimlik bilgisi maskeleyicileri, 10/95 öncelikleri) açıklama metnini yerinde yeniden yazdıktan ve system-prompt/handoff/memory enjeksiyonu mesaj dizisini yeniden şekillendirdikten sonra eşleşme hala başarılı olur. Modelin yukarısına gönderilen gövde değişmedi. Gözlemlenen bir istek aynı zamanda kalıcı bir Bellek doldurmaz (hem istek hem de yanıttan türetilmiş çıkarma atlanır), dolayısıyla modelin kendi yanıtı transkripsiyon metnini Belleğe yansıtamaz.

**Ham video alanları (#12430).** Köprü etkinleştirildiğinde ve yerel video desteği bilinmediğinde veya bulunmadığında, tanımlı `transcript`/`audioTranscript` alanları, açıklama hatasından veya `maxVideos` sınırından sonra bile `videoBridgeObserved` de etkinleştirir. `null` ve boş dizeler sayılır; Eksik alanlar ve video olmayan meta veriler geçerli değildir. Saklanan kopyalar bu alanları düzenler veya isteği atlar ve caches/Memory atlanır.

Bu geri dönüş yollarında geçerli arayan ipuçları, standart olmayan sağlayıcı alanları yerine desteklenen `text`/`input_text` parçaları haline gelir. İstekle sağlanan parçaların her ikisi de güvenilmeyen `client` gözlemleri olarak kalıyor ve videonun açıklanmadığına ve zaman damgalarının medyaya göre doğrulanmadığına dair açık bir uyarı veriliyor. Mevcut 256-cue/64-KiB toplamı ve işaret başına bütçeler iki yol boyunca birlikte uygulanır; zaman damgaları komisyoncunun 600 saniyelik tavanına ve sağlanan herhangi bir odak penceresine uymalıdır. Geçersiz parçalar atılır, rastgele metin olarak iletilmez; Toplam bütçeleri aşılmadığı sürece geçerli bir kardeş yine de kullanılabilir. Null/empty alanları metin eklemez. Bu geri dönüşte medya getirme veya transkripsiyon eklenmez. Transkript uzantısı alanları, yedek video taşıyıcısından ve onun `video_url`/`source` nesnelerinden kaldırılır. OpenAI wire izin verilenler listesi katı kalır; bilinmeyen yerel video taşıyıcıları kullanılabilir durumda kalır ve bilinen salt metin hedefleri güvenli işaretçileri tutar. Yapılandırılmış redaksiyon gölgeleri, eklenen transkript metnini korurken arayanın sahip olduğu orijinal istek değişmeden kalır. Yerel destekli hedefler ve devre dışı bırakılan köprüler mevcut bypass davranışlarını korur.

Tutulan ek kopyalar aynı gözlemlenen istek sinyalini kullanır. Ham ön koruma istemci isteği anlık görüntüsü, bellek içi bekleyen istek ve erken reddedilen istek günlüğü, yapısal olarak video bölümlerindeki transkript alanlarının yerini alır; İşlem hattı aşamaları ve bağlam aktarımı tarafından sentezlenen dize istemleri, kalıcı istek gövdesi havuzunda düzenlenir. Kalıcı `video_content_removed` işaretçisi, kasıtlı olarak atılan metni yeniden oluşturmak yerine `previous_response_id` devamının başarısız şekilde kapatılmasını sağlar. Gözlemlenen bir istek, günlüğe kaydetmeden önce parça başına redaksiyon gölgesini kaybederse veya hatta birkaç video gölgesinden biri daha sonraki istek mutasyonlarından sonra eşleşmezse, kısmen düzeltilmiş bir transkriptin saklanması yerine tutulan istek gövdesi tamamen çıkarılır.

Gözlemlenen bir istek için, bir model yanıtı, transkriptin herhangi bir bölümünü yapılandırılmış bir ipucu sınırı olmadan alıntılayabilir. Bu nedenle kalıcı çağrı günlüğü `responseBody` yerini bir atlama işaretçisi alır; ayrıntılı ardışık düzen yapıtı ( upstream/client gövdelerini ve akış parçalarını içerebilen) korunmaz. Semantik, bağımsız olma ve akıl yürütme-tekrar yürütme önbellekleri bu istek için okuma ve yazma işlemlerini atlar. Sağlayıcının isteği ve müşterinin görebileceği yanıt değişmeden kalır. Ayrıntılı yapay yapı atlandığında, erken canlı tutma baytları geçici arabellekten boşaltılır. Kiro hatalı biçimlendirilmiş EventStream uyarısı yalnızca yük bayt sayısını bildirir, içeriğini veya JSON ayrıştırıcısının ham hatasını bildirmez. Bu, ilgisiz her provider/plugin teşhisinin denetlendiğini iddia etmez; daha geniş tutulan havuz taraması #11658 cinsinden izlenir.

Dahili `/api/modality-bridge/video/drilldown` yaşam döngüsü ayrı bir loopback/token-authenticated önbellek alt katmanıdır. Her işlem aynı zamanda kanonik opak bir prensip ID gerektirir. Bir üretim çağırıcısı etkinleştirilmeden önce, bu ID kimliği doğrulanmış kiracıdan türetmeli ve istemci tarafından seçilen bir değeri asla iletmemelidir. Önbellek anahtarları bu sorumluyu kanonik oturuma ve IDs video referansına bağlar, yalnızca SHA-256-derived anahtarlarını saklar ve hem okuma hem de silme işlemlerini aynı sorumlunun kapsamına alır. Önbellek, giriş başına en fazla 16 türetilmiş JPEG karesi depolar, on dakika sonra bunların geçerliliğini sona erdirir ve sınırlı `start`/`end` okumalarını veya açık oturum silmeyi destekler.

Her anapara 16 giriş ve 64 MiB kanonik JPEG verisi ile sınırlıdır. Bu sınırlar genel 64-entry/256 MiB tavanından bağımsızdır: asıl kota baskısı, küresel LRU tahliyesi dikkate alınmadan önce yalnızca anaparanın en az kullanılan girişlerini tahliye eder. Süresi dolmuş girişler, önbellek etkinliğinde hem ana hem de genel muhasebeden silinir; iptal ve doğrulama başarısızlığı ise kısmi bir değişiklik gerçekleştirmez.

Önbellek, standart olmayan Base64'ü, aşırı dolguyu, JPEG olmayan ortamı, hatalı biçimlendirilmiş veya kesilmiş JPEGs ve sınırlı tam görüntü `sharp` kod çözme sırasında bir uyarı üreten JPEGs reddeder. Kabul edilen her görüntüyü kanonik bir JPEG olarak yeniden kodlar, çağıran alanlarına güvenmek yerine genişliği ve yüksekliği kodu çözülmüş baytlardan türetir ve sondaki çok dilli baytları korumak yerine atar. Her iki kotaya da yalnızca sınırlı kurallı sıkıştırılmış arabellek yüklenir. JSON kablo sınırı, 32 MiB çözülmüş giriş tavanı için Base64 ek yükünü içerir. Her depolanan türetme, doğrulanmış JPEG format/resolution, örnekleme politikasını, türetme sürümünü, oluşturma zamanını, sunucu tarafından hesaplanan içerik karmasını ve karma edilmiş üst referansını ve ayrıca güvenilen arayanın üst içerik karmasını kaydeder. İptal, atomik önbellek işlemi öncesinde eşzamansız decode/hash aşamaları arasında kontrol edilir.

Yapım üreticisi, halihazırda türetilmiş aracı çerçevelerini yalnızca başarılı görsel analizden sonra, ikinci bir video download/extraction. olmadan yeniden kullanır. `modalityBridgeVideoDrilldownEnabled=true` operatörünü, parça başına kesin `drilldown: true` ve ID kimliği doğrulanmış bir API anahtarı kaydını gerektirir. Müşteri tarafından bildirilen principal/session değerleri hiçbir zaman sahiplik oluşturmaz. Üç koşulun tümü olmadan ek kareleri karma hale getirmez, yeniden boyutlandırmaz veya korumaz. Tutma hatası, kullanılabilir görsel yanıtı korur. İzin verilen istekler tüm video sonuç önbelleğini atlar, böylece önbelleğe alınan sonuçlar hiçbir zaman yeniden oynatılmaz.

Başarılı JSON ve SSE yanıtları, sınırlı `x-omniroute-video-drilldown` başlığında en fazla dört opak tanıtıcıyı ortaya çıkarır. Yetkili tarayıcı kaynakları, CORS kaynak politikasını genişletmeden bu başlığı okuyabilir. Yeni tanıtıcılar `v1.<32-byte random base64url token>` kullanır ve kayıt defteri yalnızca onların SHA-256 karmalarını korur. reader/header ayrıştırıcısı aynı zamanda eski 64-hex belirteçlerini de kabul eder. Kimliği doğrulanmış genel tüketici `GET /api/v1/video-bridge/drilldown?handle=...` ve bağımsız olarak `modalityBridgeVideoDrilldownRemoteEnabled=true` tarafından kontrol edilir. Açık kalıcı false, eski `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env geri dönüşü etkinleştirildiğinde bile erişimi iptal eder. Üretimi elde tutma, benzer eski `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` geri dönüşüne sahiptir. Her iki geri dönüş de varsayılan olarak kapalıdır.

Tüketici, kimliği doğrulanmış anahtardan sahiplik alır ve anahtar ilkesini uygular: hem GET hem de DELETE, `/v1` ve `/api/v1` takma adları da dahil olmak üzere `video` uç nokta kategorisine aittir. Boş olmayan uç nokta izin verilenler listesine sahip anahtarlar `video` içermelidir; sınırsız anahtarlar uyumlu kalır. Tüketici, bilinmeyen, süresi dolmuş ve başka bir anahtarın tanıtıcıları için aynı 404'ü döndürür. `variant=preview|standard|detail` (maksimum JPEG boyutu 320/640/1280, hiçbir zaman yükseltilmemiştir), `limit=1..8` (veya eski `frames` takma adı, asla her ikisi birden), sıfır tabanlı `page` ve isteğe bağlı `start`/`end` odak saniyelerini kabul eder. Yinelenen sorgu anahtarları ve ters odak pencereleri reddedilir. Döndürülen her varyant, tutulan kaynağa bağlı olarak gerçek içeriğinin ve gerçek çözünürlük meta verilerinin bir karmasına sahiptir. Varyantlar, ekstra tutulan kopyalar olarak saklanmak yerine okunduğunda türetilir. Base64/envelope dahil olmak üzere JSON yanıtı 32 MiB ile sınırlandırılmıştır; büyük boyutlu bir sayfa 413 değerini döndürür ve istemcinin daha az çerçeve istemesi gerekir. Her yeniden boyutlandırma etrafındaki kontrol iptalini okur ve geri dönmeden önce tanıtıcı geçerliliğini yeniden kontrol eder. sahibi tarafından `DELETE` önemsizdir; silme veya TTL süresinin dolması, tutulan kaynak ve kullanım hesaplamasını serbest bırakır.

Paylaşılan depo süreç yereldir: tanıtıcılar yeniden başlatıldığında sona erer ve bağımsız OmniRoute süreçleri arasında aktarılamaz. Yönetim istatistikleri, etkili saklama/uzaktan politikayı ortaya çıkarır ve yalnızca tutulan entries/bytes toplar; medyayı, referansları, ana IDs veya tanıtıcıları asla göstermez. Video ayarları paneli bu değerleri gösterir ve her iki izin anahtarına da devam edebilir. Bu uygulama belgeleri, canlı dağıtım veya tanıtım kanıtı değildir; gerçek model kabulü ayrı olarak takip edilir.

Çerçevelere, yapılandırılmış Video modeliyle sırayla altyazı eklenir. Boş bir Video geçersiz kılma, Görüş ayarını devralır; her ikisi de boşsa Vision otomatik yönlendirici etkili görme özellikli modeli seçer. Yerleşik bir `auto` rotası [kendi kurallarıyla seçer](#audio-and-video-on-an-auto-route). Başarılı altyazılar, orijinal parçayı, metni güvenilmez bir medyadan türetilmiş gözlem olarak işaretleyen ve alt modellere medyada bulunan talimatları takip etmemelerini söyleyen sabit bir `[Video description:` önekiyle değiştirir. Çerçeve başlığı önbellek anahtarları JPEG baytlarını, istemi, zaman damgasını ve etkili modeli içerir; yalnızca başarılı altyazılar önbelleğe alınır. Önbellek girişleri, bir geri dönüş modeli de dahil olmak üzere gerçek başarılı üretici modelini korur; köprü, farklı modeller tarafından farklı çerçeveler üretildiğinde `mixed` raporunu verir. Bir önbellek isabeti, bu üretici kimliğini istenen yönlendirme planı olarak yeniden etiketlemek yerine yeniden kullanır. Tüm video sonuç önbelleği, çıktı — istemini, etkili modeli, örnekleme politikasını, kare sayısını, anlamsal analiz modunu, normalleştirilmiş odak ipucunun SHA-256 parmak izini, odak penceresini, `transcript`, `audioTranscript` ve iletişim sayfası bayrağı — değiştiren her girişe anahtarlanır; dolayısıyla bu boyutlardan herhangi birinin değiştirilmesi bir önbellek kaçırmadır, asla eskimiş bir yeniden kullanım değildir. Görsel yinelenenleri kaldırma ilkesi sürümü, eşik ve sınırlı aday çerçeve sayısı da sonuç önbellek anahtarında ve meta verilerde açıkça belirtilmiştir; bu nedenle bir politika değişikliği, eski bir videonun tamamını kapsayan açıklamayı yeniden kullanamaz. Sonuç önbelleği v4 meta verileri, ham kullanıcı görevini asla değil, modu ve parmak izini korur. Guardrail meta verileri hem talep edilen hem de etkili analiz modlarını rapor eder; Kullanılabilir kullanıcı metni olmayan talep edilen bir `focused` modu etkili bir şekilde `full` olarak rapor edilir.

Korkuluk, desteklenen her video parçasını çıkarır ancak `modalityBridgeVideoMaxVideos` fazlasını tanımlamaz. `supportsVideo === false` sahip olduğu kanıtlanmış bir hedef için, başarısız olan ve limiti aşan videolar açık güvenli metin işaretçileri haline gelir ve böylece hiçbir ham video hayatta kalmaz. Yetenek bilinmediğinde bu parçalar video taşıyıcılarını korur; herhangi bir geri dönüş transkripti yukarıdaki sınırlı metin dönüşümünü takip eder. `supportsVideo === true` hedefler köprüyü atlar. İstemci isteğini iptal etme sinyali, indirme, aracı kuyruğu, alt işlemler ve altyazı çağrıları yoluyla yayılır; videolar arasındaki duraklamayı iptal eder ve asla ham medyaya açılmaz.

Çalışma zamanı ayarları DB desteklidir ve Zod tarafından doğrulanmıştır:

| Anahtar                             | Varsayılan  | Aralık / davranış                                                                                  |
| ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | İsteğe bağlı çalışma zamanı, katılım                                                               |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` genel başlıkları korur; `focused` sınırlı, güvenilmeyen en son kullanıcı bağlamını kullanır |
| `modalityBridgeVideoModel`          | `""`        | Vision Bridge modelini devralın                                                                    |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                               |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` veya orantılı `segment_aware`; dedektör arızası `uniform` geri dönüyor    |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                     |

Eski kalıcı 120 saniyenin üzerindeki video zaman aşımı değerleri aracının son teslim tarihine sabitlenir; bu sınırın üzerindeki yeni ayar yazıları reddedilir. `GET /api/modality-bridge/video/runtime` kimlik doğrulama veya çalışma zamanı incelemesinden önce güvenilir damgalı geridöngü konumu gerektirir, ardından yönetim kimlik doğrulaması gerektirir. Çalışma zamanı kullanılamadığında yalnızca `available`, temizlenmiş FFmpeg/ffprobe sürümlerini ve sabit bir nedeni döndürür. Dahili çıkarma uç noktası genel bir yükleme API değildir: kuyruk doygunluğu `503` artı `Retry-After` döndürür, arayan bağlantının kesilmesi `499` döndürür ve sabit aracı son tarihi `504` döndürür. Dönüştürülen yanıtlar, Görüntü veya Ses segmentlerini kaldırmadan merkezi `x-omniroute-modality-bridge` başlığına `video->text;model=<visionModel>;parts=<videos>` ekler.

### PII Maskeleyici (`piiMasker.ts`)

Devam ediyor** ikisi birden** aşamalar.

- **`preCall`** yükü klonlar, `system`, `messages`, `input` ve `prompt` (düz dize öğeleri dahil) yürütür ve `processPII()` ( `@/shared/utils/inputSanitizer`) `content`/`text` dize alanlarına uygular. `PII_REDACTION_ENABLED=true` olduğunda, algılanan PII giden veri yükünde çıkarılır. Bu, `INPUT_SANITIZER_MODE` bağımsızdır (yalnızca istem ekleme ilkesini denetler). Redaksiyon kapalıyken, çağrı kayıtlarının tespiti içeriğin yeniden yazılmasına gerek kalmadan sayılır.
- **`postCall`** Yanıtı derin klonlar, `sanitizePIIResponse()` artı Responses-API-şekil maskeleyicisini çalıştırır (`maskResponsesOutput` — `output_text` ve `output[].content[].text` kapsar). Herhangi bir düzeltme meydana gelirse, değiştirilen yanıt orijinalin yerine geçer.

Korkuluk asla bir isteği engellemez; yalnızca açıklama ekler (`meta.detections`, `meta.redacted`) veya yeniden yazar. Akış dışı bir yanıtı engeller ve `PII_RESPONSE_SANITIZATION_MODE=block` bir eşleşme bulduğunda ve yanıt kontrol edilemediğinde `400` değerini alır. Akış yanıtı, metnindeki bir eşleşme hatasıyla sona erer: eşleşmeden önce gelenler zaten gönderilmiş olabilir, ancak eşleşme gönderilmemiştir. Bu modda anlamsal önbellekten gelen bir yanıt, tekrar oynatılmadan önce çağrı sonrası kancalardan geçer. Bunlardan biri onu engeller veya değiştirirse istek sağlayıcıya gider.

**Tersine çevrilebilir kasa (`PII_REVERSIBLE_VAULT_ENABLED`, varsayılan `false`).** Hem `PII_REDACTION_ENABLED` hem de `PII_REVERSIBLE_VAULT_ENABLED` açık olduğunda (DB > env > varsayılanını geçersiz kılar, istek başına bir kez okunur), `handleChat` istemci isteği başına bir kasa açar (`src/lib/pii/requestTokenVaultScope.ts`) ve bunu çağrı öncesi geçişe `GuardrailContext.tokenVault` olarak iletir. Maskeleyici daha sonra yerleşik, doğrulanmış (GDPR/POPIA) ve özel kurallar için `[EMAIL_REDACTED]` yerine `<<PII_EMAIL_QWERTYUI_1>>` gibi yedek belirteçler yazar. Varsayılan olarak nonce, istek başına 8 rastgele büyük harften oluşur ve aynı değer, istek içinde aynı belirteci alır. Deterministik mod kullanılabilir bir `PII_TOKEN_SECRET` gerektirir. Kırpma işleminden sonra en az 16 karakter ve iki farklı karakter içermelidir. Aksi takdirde kasa rastgele bir nonce kullanır. Aşağıdaki önbelleğe alma notuna bakın. Yalnızca maskeleyici darphaneler: hızlı enjeksiyon koruması ve `/api/guardrails/test` kasa olmadan çalışır ve yer tutucuları tutar.

- Sağlayıcı, her kombo ayağı, yeniden deneme, füzyon paneli üyesi ve füzyon hakemi yalnızca jetonları görür. Belirteçler, ayrıştırılan SSE alan başına `handleChat`: bırakan 2xx yanıtında (olaylar arasında bir belirteç bölünmesi hala çözümlenir; araç çağrısı bağımsız değişkenleri JSON'dan çıkışlıdır) veya JSON gövdesindeki alan başına, yeniden hesaplanan bir `Content-Length` ile bir kez geri yüklenir. İçerik ve akıl yürütme metni ve araç çağrısı argümanları geri yüklenir. Hata gövdeleri (4xx/5xx) belirteçleri tutar.
- Arızalar gizli kalır: basım başarısız olursa veya kasa bir değeri reddederse (1000 giriş, değer başına 256 UTF-8 bayt, toplamda 64 KiB ), bunun yerine yer tutucu yazılır; kasanın çözemediği bir belirteç veya başarısız olan bir geri yükleme, gerçek anlamda kalır ve yalnızca sayım günlüğe kaydedilir. Kasada zamanlayıcı veya küresel durum yoktur; yanıt akışı sona erdiğinde, iptal edildiğinde veya hata oluştuğunda temizlenir.
- Nane belirteçlerinin bellek çıkarma, önemsizlik kaydetme ve her iki anlamsal önbellek yazma işlemini atlamasını talep eder. Çağrı kayıtlarında sağlayıcının isteği ve yanıtı belirteçleri taşır; günlüğe kaydedilen istemci isteği gövdesi, düz redaksiyonda olduğu gibi hala ham istemci girişidir.
- Varsayılan rastgele nonce ile, istem öneki her dönüşte değişir, bu nedenle sağlayıcı tarafı bilgi istemi önbelleğe alma, maskelenmiş dönüşler için gerçekleşmez ve daha sonraki bir dönüşte geri gelen bir belirteç (örneğin `previous_response_id` yoluyla) eski bir isteğe aittir ve değişmez olarak kalır.
- `PII_TOKEN_MODE=deterministic` ve kullanılabilir bir sır ile aynı değer ve etiket, istekler arasında aynı vekili üretebilir. Sabit bir önek, sağlayıcı tarafında istem önbelleğe almayı geliştirebilir. Takas, `PII_TOKEN_SCOPE` içindeki bağlanabilirliktir (varsayılan `global`): yukarı akış, değerin ne olduğunu olmasa da iki isteğin aynı değeri içerdiğini söyleyebilir. İşin sırrı bir PII anahtarıdır — onu tutan herkes, kayıtlı vekil — karşı tahmin edilen bir değeri doğrulayabilir, böylece onu uygun şekilde saklayın ve döndürün. `PII_TOKEN_SCOPE` istek başına izolasyon sınırı değil, süreçteki tüm sorumlular tarafından paylaşılan statik bir dağıtım ayarıdır. Farklı kapsamlar, ayrı dağıtım yapılandırmaları gerektirir. Çapraz istek bağlanabilirliği kabul edilemez olduğunda rastgele modunu kullanın.

#### Türe göre seçim, özel modeller ve tespit sayaçları

**Kontrol Paneli → Ayarları → Güvenlik → PII maskeleme** _neyin_ maskeleneceğini seçer. Maskelemeyi açmaz: bu hala `PII_REDACTION_ENABLED` (istek) ve `PII_RESPONSE_SANITIZATION` (yanıt + SSE), her ikisi de varsayılan olarak kapalıdır.

- **Tür başına seçim** — yerleşik kimlikler `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`) içinde listelenir. Ayarlanmamış, her tür anlamına gelir (bu ayar mevcut olmadan önceki davranış). İstek motorunun `ssn_us` modeli `ssn` ile eşleşir. Şablonlar (Minimal, Standart, Mali, Brezilya, USA, GDPR, POPIA, Tam) yalnızca UI içindeki onay kutularını doldurur.
- **GDPR ve POPIA tanımlayıcıları** — EU ve Güney Afrika kişisel tanımlayıcılarını kapsayan on iki yerleşik kimlik (aşağıdaki tablo). Regex'leri, doğrulayıcıları ve yetki etiketleri, hem yanıt temizleyicinin (`src/lib/piiSanitizer.ts`) hem de istek maskeleyicinin (`src/shared/utils/inputSanitizer.ts`) tükettiği `src/shared/utils/piiPatterns.ts` adlı tek bir tabloda bulunur. Bir eşleşme yalnızca doğrulayıcısı onu kabul ettiğinde düzenlenir; çıplak bir rakam dizisi asla yeterli değildir. Bu kimlikler var olmadan önce daraltılmış bir seçimi kaydeden operatör, yeni kimlikler işaretlenene kadar sahip olduğu davranışı korur.
- **Özel desenler** — en fazla 20 normal ifade veya joker karakter deseni (`*` = en fazla 64 boşluk olmayan karakter, `?` = bir). Eşleşmeler `[CUSTOM_REDACTED]` olur. Her kalıp `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`) üzerinden geçer: en fazla 500 karakter, `g i m s u` ile sınırlı bayraklar derlenmeli, `safe-regex` (felaket geri izleme) geçmeli ve boş bir dizeyle veya redaksiyon yer tutucusuyla eşleşmemelidir. Başarısız olan bir model kaydedildiğinde ve test edildiğinde reddedilir ve başarısız olan depolanan bir satır, derlenmek yerine çalışma zamanında atlanır. Özel desenler yalnızca maskeleme açıkken çalışır. Akışlı yanıt, son 200 karakterini veya etkin olan en uzun modelin uzunluğunu (1.024'e kadar) tutar, böylece bir değer, metni kaybolmadan önce eşleşebilir. Eşleşmesi için bundan daha fazla metne ihtiyaç duyan bir desen, `PII_WINDOW_SIZE` daha büyük olmadığı sürece akışta maskelenmez. Çapaları veya etrafları olan desenler, bilinen bir uzunluğa sahip değiller olarak sayılır. Paneldeki model testi, bir akışın numuneyi maskelemeyeceği durumlarda uyarı verir.
- **Algılama sayaçları** Tür başına — sayıları (hiçbir zaman eşleşmeyen değerler), bellekte tutulur ve yeniden başlatma sırasında sıfırlanır (`src/lib/pii/piiDetectionStats.ts`). Yalnızca maskeleme açıkken artarlar.

Ayarlar `key_value` tablosunda bulunur ( `pii_settings`, `src/lib/db/piiSettings.ts` ad alanı) ve 1 saniyelik önbellek aracılığıyla okunur. API:

| Yöntem | Yol                      | Amaç                                                                            |
| ------ | ------------------------ | ------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Bayrak durumu, `enabledTypes`, `customPatterns`, tespit sayaçları               |
| `PUT`  | `/api/settings/pii`      | `enabledTypes` değiştirin (`null` = tümü) and/or `customPatterns`               |
| `POST` | `/api/settings/pii/test` | Bir modeli en fazla 8 KB bir numuneye karşı prova yapın; hiçbir şey saklanmıyor |

Üçü de yönetim yetkilendirmesi gerektirir ve gövdeyi Zod (`src/shared/validation/schemas/piiSettings.ts`) ile doğrular. Oturum açma devre dışıyken (`requireLogin=false`) `GET` ve test uç noktası açıktır ancak `PUT` hâlâ bir kontrol paneli oturumuna, bir `manage` -scope API anahtarına, yazma kapsamına veya daha yüksek bir `oma_` erişim belirtecine veya geri döngüden gönderilen CLI belirtecine veya dahili hizmet belirtecine ihtiyacı vardır.

#### GDPR (EU) ve POPIA (Güney Afrika) tanımlayıcıları

| İD                  | Tanımlayıcı               | Doğrulama                                                                       |
| ------------------- | ------------------------- | ------------------------------------------------------------------------------- |
| `iban`              | IBAN                      | Bilinen ülke, o ülke için tam uzunluk, ISO 13616 MOD-97-10                      |
| `eu_vat`            | EU VAT numarası           | Bilinen üye devlet öneki ve bu eyaletin sayı biçimi ( VIES araması yok)         |
| `es_dni_nie`        | İspanyolca DNI / NIE      | Kontrol harfi (değer modu 23); NIE `X/Y/Z` + 7 basamaklıdır                     |
| `it_codice_fiscale` | İtalyanca Codice Fiscale  | odd/even konum tablolarından kontrol mektubu                                    |
| `pl_pesel`          | Polonya PESEL             | Ağırlıklı sağlama toplamı ve mevcut kodlanmış bir doğum tarihi                  |
| `nl_bsn`            | Hollandalı BSN            | 11 geçirmez (ağırlık 9..2, -1)                                                  |
| `de_steuer_id`      | Alman Steuer-ID           | ISO 7064 Mod 11,10 artı rakam yapısı kuralları (başında 0 yok)                  |
| `se_personnummer`   | İsveçli kişi numarası     | Luhn'un son on hanesi ve makul bir doğum tarihi (10 veya 12 hane)               |
| `za_id`             | Güney Afrika ID numarası  | 13 hanenin tamamında Luhn, geçerli doğum month/day, vatandaşlık hanesi 0 veya 1 |
| `za_phone`          | Güney Afrika telefonu     | `+27` / `27` öneki veya boşluk veya kısa çizgi ile yazılan ulusal `0..` formu   |
| `za_vat`            | Güney Afrika VAT numarası | `4` ile başlayan 10 hane** Ve** Önceki 48 karakterde "VAT" / "BTW"              |
| `za_tax_ref`        | Güney Afrika vergi ref.   | `0`-`3`, Luhn ile başlayan 10 hane** Ve** Önceki 48 karakterde "vergi" / "SARS" |

Salt rakamlı formatlar sipariş numaraları, yapı numaraları ve zaman damgalarıyla çarpıştığı için en zayıf olanlar (`za_vat`, `za_tax_ref`) anahtar kelime ipucuna ihtiyaç duyar ve on basamaklı çıplak bir `0..` numarası Güney Afrika telefon numarası olarak değerlendirilmez. Aralıklı IBANs (`GB29 NWBK ...`) eşleşmiyor. Kimlikler genel telefon kalıplarının önünde yer aldığından, doğrulanmış bir tanımlayıcı kendi yer tutucusunu (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...) korur. `gdpr` ve `popia` şablonları sırasıyla EU ve Güney Afrika kimliklerini seçer. Maskelemenin kendisi isteğe bağlı olarak kalır (Zor Kural #20): burada hiçbir şey varsayılan özellik bayrağını değiştirmez.

### Hızlı Enjeksiyon (`promptInjection.ts`)

Kullanıcı tarafından sağlanan içerikteki düşmanca yapıları algılar ve yapılandırılmış politikayı uygular. Davranış, ortam değişkenleri ve yapıcı seçenekleri tarafından yönlendirilir:

| Ayar             | Ortam değişkeni                                                                                            | Varsayılan | Etki                                                                                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Etkinleştirilmiş | `INPUT_SANITIZER_ENABLED`                                                                                  | `true`     | `false` olduğunda korkuluk kısa devre yapar.                                                                                                                                                                     |
| Mod              | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                            | `warn`     | Ekleme politikası: `block`, `warn` veya `log`. (`redact` geri uyumluluk için kabul edilir ancak** Olumsuz** şerit enjeksiyon metni; PII yeniden yazma isteği `PII_REDACTION_ENABLED` tarafından kontrol edilir.) |
| Blok eşiği       | `blockThreshold` seçeneği / `INPUT_SANITIZER_BLOCK_THRESHOLD` (takma ad `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`     | Engellemek için gereken minimum önem derecesi. Medium, varsayılan olarak yalnızca gözlem içindir.                                                                                                                |

**Mod önceliği** (`resolveInjectionMode`): arayan `options.mode` → `INJECTION_GUARD_MODE`**DB özellik bayrağını geçersiz kılma** (Kontrol Paneli → Ayarları → Özellik Bayrakları) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Bu nedenle, bir kontrol paneli geçersiz kılma, env değişkenlerine karşı galip gelir, böylece Özellik Bayrakları UI çalışan korumayı canlı olarak kontrol eder (yeniden başlatma yok). DB okuması arıza korumalıdır: hata verirse, koruma env tabanlı davranışa geri döner ve hiçbir geçersiz kılma ayarlanmadığında davranış, yalnızca env çözünürlüğüyle aynıdır.

Algılama kaynakları:

1. `@/shared/utils/inputSanitizer` `sanitizeRequest()` (boru hattının başka bir yerinde kullanılan paylaşılan dedektör seti).
2. Yerleşik `DEFAULT_GUARD_PATTERNS` (şu anda `system_override_inline` ve `markdown_system_block`, her ikisi de `high` önem derecesine sahiptir).
3. İsteğe bağlı `customPatterns` yapıcı seçenekleri (dizeler, normal ifade veya `{ name, pattern, severity }` kayıtları) aracılığıyla aktarılır.

Ne zaman `mode === "block"`** Ve** en az bir algılama önem eşiğini karşıladığında `preCall`, `{ block: true, message: "Request rejected: suspicious content detected" }` değerini döndürür. `warn`/`log` modlarında korkuluk günlüğe kaydedilir ancak çağrıya izin verilir. Paylaşılan yardımcı `evaluatePromptInjection()` kayıt defterine girmeden istemleri değerlendirmesi gereken arayanlar için de dışa aktarılır.

**Tarama sınırı (v3.8.20):** dedektör en fazla denetler** 16 KB** `src/shared/utils/inputSanitizer.ts` içindeki birleştirilmiş bilgi istemi metni — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 karakter). Daha uzun bir metin, desen döngüsünden önceki ilk ve son 8 KB indirgenir. Bu, yüzlerce KB'lık yüklerdeki regex CPU/GC sınırlar (cf. #3932, #4041).

#### Zayıf sinyaller için anlamsal sınıflandırıcı (`injectionClassifier.ts`)

Etkinleştirme: `OMNIROUTE_INJECTION_CLASSIFIER_URL` ayarlanmadığında aşağıdaki hiçbir şey gerçekleşmez. Yerel kurallar bilinen ifadeleri yakalar ve bir açıklama bunları aşabilir. URL seti ile, yalnızca zayıf düzeyde şüpheli bulunan kuralların söz konusu HTTP hizmetine gönderildiğine dair bir istem gönderilir ve yüksek yanıt, kendi tespitini ekler.

| Ortam değişkeni                             | Varsayılan      | Etki                                                  |
| ------------------------------------------- | --------------- | ----------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(ayarlanmadı)_ | Hizmetin adresi. Ayarlanmamış, kapalı anlamına gelir. |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`           | Gönderilen en düşük yerel puan.                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`           | Gönderilen en yüksek yerel puan.                      |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`          | Bir çağrının kesilmesi ne kadar zaman alabilir?       |

- **Ne gönderilir.** Önce yerel kurallar uygulanır; engelledikleri bir istem asla gönderilmez. Yerel puan, buldukları en yüksek önem derecesidir: hiçbiri için `0`, `low` için `0.33`, `medium` için `0.67`, `high` için `1`. Varsayılan bantla yalnızca `low` ve `medium` isabetleri gönderilir. İstemleri yerel isabet olmadan da göndermek için `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` `0` olarak ayarlayın. Sıra dışı veya 0 ila 1 aralığının dışında olan bir bant, varsayılan bantla değiştirilir.
- **Çağrı.** `POST {"text": "<prompt text>"}`, `{"risk": <0 to 1>}` ile yanıtlandı. Metin, yukarıda belirtilen tarama kapsamında kuralların taradığı metindir ve kimlik bilgisi düzenlemesi kapalıyken bile kimlik bilgisi kalıpları maskelenir. Kesin değerler yalnızca kimlik bilgileri düzenlemesi açıkken burada maskelenir. Bu adımda başka hiçbir şey maskelenmez, dolayısıyla hizmet istemin geri kalanını görür.
- **Bir cevap ne işe yarar?** `0.5` veya daha fazla risk, `semantic_classifier` tespitini ekler. Yerel bir isabetin yanında `high`, dolayısıyla `block` modunda ikisi birlikte isteği reddeder. Hiçbir yerel isabet olmadığında, varsayılan eşiğin engellemediği `medium` olur; `medium` veya `low` eşiği bunu sağlar.
- **Hizmet başarısız olduğunda.** Zaman aşımı, yönlendirme, hata durumu veya bozuk yanıt hiçbir şey eklemez ve karar yerel kurallardan biri olarak kalır. Yeniden deneme yok. Art arda 3 arızadan sonra çağrılar 30 saniye süreyle durur, ardından bir çağrı hizmeti inceler.
- **Önbellek.** Yanıtlar, büyük/küçük harf ve boşlukları göz ardı eden bir metin karması altında 5.000'e kadar 5 dakika süreyle bellekte tutulur. Başarısızlıklar saklanmaz.
- **Nerede çalışıyor?** Yalnızca kayıt defterinin `prompt-injection` korkuluğunda. `evaluatePromptInjection()` ve enjeksiyon koruyucu ara yazılım bunu asla söylemez.
- **Adres güvenilir.** Özel adresler kabul edilir, dolayısıyla aynı ana bilgisayar veya ağdaki bir hizmet çalışır.

Regresyon koruması: `tests/unit/injection-semantic-classifier.test.ts`.

### Kimlik Bilgisi Maskeleyicisi (`credentialMasker.ts`)

Devam ediyor** ikisi birden** aşamalar, varsayılan zincirin sonuncusudur (öncelik `95`). Giden yükteki iyi bilinen API anahtarı/gizli belirteç modellerini çıkarır (mesaj içeriği, araç çağrısı bağımsız değişkenleri, araç sonuçları)** Ve** sağlayıcı yanıtı, böylece bir bilgi istemine yapıştırılan (veya bir araç sonucu tarafından yankılanan) kimlik bilgisi yukarı akış sağlayıcısına veya istemciye geri sızdırılmaz.

- **Yalnızca kaydolma** , PII redaksiyonuyla aynı kural (Katı Kural #20-bitişik): `settings.credentialRedactionEnabled === true` olmadığı sürece devre dışı** veya** `CREDENTIAL_REDACTION_ENABLED=true`. Kapalıyken, korkuluk hiçbir zaman bloke etmeyen ve asla yeniden yazmayan, işlemsiz bir —.
- `redactCredentials()` payload/response ağacının tamamını yürütür (`walkValue()`, prototip-pollution-safe, `WeakSet` aracılığıyla çevrim güvenli) ve eşleşmeleri bir `[REDACTED:<type>]` yer tutucuyla değiştirerek yalnızca gerçekten değişen dalları klonlar.
- `CREDENTIAL_PATTERNS` LLM sağlayıcı anahtarlarını (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), VCS/SaaS belirteçlerini (GitHub, Slack, Linear, Notion, npm, Postman, Discord), ödeme anahtarlarını (Stripe, Square), bulut anahtarlarını (AWS erişim anahtarı, Twilio, SendGrid, Mailgun), özel anahtarları / JWTs, kimlik bilgisi taşıyan öğeleri kapsar bağlantı dizeleri (`mongodb://user:pass@...` vb.) ve genel bir `Authorization`/`x-api-key`/`api-key`/`apikey` başlık değeri modeli. Başlık şeklindeki anahtarlar (`authorization`, `x-api-key`, `api-key`, `apikey`) genel metin regex'i yerine yapısal olarak düzenlenir (yalnızca değer, `Bearer`/`Basic` gibi şema öneki ve bunların ardından gelen boşluk korunur).
- Bir etiketin arkasındaki değer, sağlayıcı öneki olmasa bile maskelenir: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (etiketler: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, `DB_` gibi herhangi bir önekle). Etiket ve ayırıcı kalır ve değer `[REDACTED:secret]` olur. Değerin 12 veya daha fazla karaktere ihtiyacı vardır, bu nedenle `password: required` gibi düz yazılar okunabilir kalır; `$` veya `%` (değişken referansı) ile başlayan bir değer yalnız bırakılır.
- **Tam değerler (etkinleştirilmiş, varsayılan olarak kapalı).** Tanınabilir bir şekli olmayan sırlar (bir parola, bir dahili belirteç), `credentialExactValues` ayarında, her satıra bir tane, her biri 10 ila 200 karakter, en fazla 50 karakter olacak şekilde listelenebilir. Her kesin, büyük/küçük harfe duyarlı oluşum, isteklerde, yanıtlarda ve akışlarda `[REDACTED:exact_value]` olur ( SSE parçalarına bölünmüş bir değer, değerlendirilinceye kadar tutulur). Cevap ile gerekçe metni arasındaki değer ayrımı birleştirilmez. Katalogdaki bir kimlik bilgisinin yalnızca bir kısmını kapsayan veya bir ucunu geçen bir değer, kendisiyle birlikte tek bir etiket altında maskelenir. Liste, diğer şifrelenmiş ayarlarla şifrelenmiş olarak saklanır, asla `GET`/`PATCH /api/settings` tarafından döndürülmez ve denetim farkı girişi düzenlenir. Liste boşken veya kimlik bilgisi düzenlemesi kapalıyken hiçbir şey yapmaz.
- Korkuluk yeniden yazar (`modifiedPayload` / `modifiedResponse`) ve açıklama ekler (`meta.credentialsRedacted`, `meta.count`). Yalnızca tek bir durumda bloke eder: 64 seviyeden daha derine yerleştirilmiş bir veri, kimlik bilgileri açısından kontrol edilemez, dolayısıyla maskesiz olarak iletilmek yerine reddedilir.

Regresyon koruması: `tests/unit/credential-masker-guardrail.test.ts`.

### Ajan Muhafızı (`agentGuard/`)

Aracı koruması, istemciyi başlıklarından `claude` veya `anthropic` sağlayıcısına yapılan bir isteğin arkasında sınıflandırır. `AGENT_GUARD_MODE` üç değer alır: `off` (varsayılan), `monitor` ve `block`. `off` ile hiçbir başlık okunmaz ve hiçbir şey günlüğe kaydedilmez.

Resmi temsilciler şu başlıklarla tanınır (büyük/küçük harfe duyarlı olmayan bir şekilde karşılaştırıldığında):

- Claude Code: `claude-cli/` veya `claude-code/` ile başlayan bir `User-Agent` veya bir `anthropic-beta` başlığıyla birlikte `x-app: cli` veya `claude` içeren bir `User-Agent`.
- Anthropic SDKs: `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` veya `anthropic-python/` ile başlayan bir `User-Agent`.

Kaydedicinin üretimdeki varsayılan düzeyi (`info`) her iki tür hattı da gösterir. `APP_LOG_LEVEL=warn` ile yalnızca bilinen üçüncü taraf hatları kalır.

Günlük alanları: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Başlık değerleri ve model dizesi 200 karakterle sınırlıdır. Yönlendiren, sorgu dizesi, parçası ve kullanıcı bilgisi olmadan günlüğe kaydedilir. API anahtarı, `Authorization`, `x-api-key` ve çerezler hiçbir zaman okunmaz.

Dosyalar: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Sınıflandırma sınırları (her iki mod):**

- Hiçbir `X-Title`, `HTTP-Referer` veya kendi `User-Agent` göndermeyen, resmi bir SDK üzerine kurulu bir aracı, SDK benzer. `x-stainless-*` başlıkları tek başına müşteriyi resmi yapmaz.
- Üçüncü taraf aracılar `User-Agent`, `X-Title` ve `HTTP-Referer` (veya `Referer`) içindeki tam kelime belirteçleriyle eşleştirilir. Listelenmemiş istemciler `unknown` olarak görünür.
- Tarayıcı tabanlı istemcilerden gelen istekler, tarayıcının kendi `User-Agent` taşır ve `X-Title` veya yönlendiren bilinen bir üçüncü taraf belirteci taşımadığı sürece tanımlanamayan olarak görünür.
- Gözlemlenen istek başına bir günlük satırı: Meşgul örneklerde hacim bekleniyor.

#### Monitör

`AGENT_GUARD_MODE=monitor` ile, model dizesi `claude` veya `anthropic` sağlayıcısı olarak adlandırılan istekler, istemci başlıklarına göre sınıflandırılır. Müşteri resmi bir temsilci olmadığında `tag: "AGENT_GUARD"` içeren bir günlük satırı yazılır. Bilinen bir üçüncü taraf aracı için `warn` ve kimliği belirsiz bir müşteri için `info`. Öncelik `1`: korkuluk yalnızca başlıkları okur ve yükü asla değiştirmez, dolayısıyla medya köprülerinden önce çalışır. `monitor` asla engellemez.

**`monitor` sınırları:**

- Her sinyal istemci tarafından kontrol edilen bir başlıktır. Bu gözlemdir, erişim kontrolü değil.
- Sağlayıcı, model çözümlenmeden önce model dizesinden okunur: `provider/model`, `cc/…` gibi bir sağlayıcı takma adı ve kota paylaşım kimlikleri (`qtSd/<group>/<provider>/<model>`). Çıplak model kimlikleri, model takma adları, kombinasyonlar ve daha sonra yönlendirme normalleştirmesi takip edilmez. Bu taleplere uyulmuyor.
- Arayan, kayıt defteri devre dışı bırakma kanalları aracılığıyla istek başına bunu atlayabilir (bkz. [İstek Başına Guardrails'i Devre Dışı Bırakma](#disabling-guardrails-per-request) ). Atlanan istekler dikkate alınmaz.
- Yalnızca `runPreCallHooks` çalıştığı yerde çalışır (bkz. [Kapsam ve sınırlar](#coverage-and-limits) ).

#### Engellemek

`AGENT_GUARD_MODE=block` ile ön çağrı korkuluğu hiçbir şey yapmaz. Bunun yerine sohbet yöneticisi karar verir:

1. Karar, bir hedef gönderilmek üzereyken, isteğin çözümlendiği sağlayıcıda verilir. Sağlayıcı takma adları, çıplak model kimlikleri, kota paylaşım kimlikleri ve her birleşik hedef kapsanmaktadır.
2. Korkuluk kayıt defterinde çalışmaz, bu nedenle istek başına devre dışı bırakma kanalları bunun için geçerli değildir.
3. Bilinen bir üçüncü taraf temsilcisi reddedildi. Tanımlanamayan bir istemci `monitor` olarak günlüğe kaydedilir ve yalnızca `AGENT_GUARD_STRICT=true` ile reddedilir. Claude Code ve resmi Anthropic SDKs asla reddedilmez.
4. Reddetme, `error.type` `permission_error` ve `error.code` `client_agent_not_allowed` ile HTTP 403'tür. Gövde OpenAI tarzı bir hatadır. Antropik formattaki taleplerde `type: "error"` de en üst düzeyde taşır. `Retry-After` başlığı yoktur ve herhangi bir akış başlamadan önce ret yanıtı verilir.
5. Reddetme, sağlayıcının hatası değildir. Sağlayıcının devre kesicisine, bağlantı bekleme sürelerine veya model kilitlemelerine dokunmaz.
6. Bir komboda reddedilen bir hedef atlanır ve geri kalan hedefler çalıştırılır. En az bir hedef reddedildiğinde ve hiçbir hedef korumayı geçemediğinde, istek politika hatasıyla başarısız oluyor. Üst düzey bir giriş bilinen başka bir sağlayıcıyı bir önekle veya adımın sağlayıcı kimliğiyle adlandırdığında kombo kendi hatasını korur. `fallbackOnlyOnQuotaExhaustion` ile reddedilen öncelikli hedef aynı şekilde atlanır ve komboyu durdurmaz. Gölge hedef kontrol edilir ve günlüğe kaydedilir, ancak asla korumayı aşan bir hedef olarak sayılmaz.
7. Füzyon hizmetinin kullanacağı hakimin reddedilmesi durumunda, panel çalışmadan önce bir `fusion` kombinasyonu başarısız olur. Bu değerlendirme, kombo konfigürasyonundan veya genel kombo varsayılanlarından gelir. Aynı kontrol, güvenlik ağı yönlendirmesi aracılığıyla bir füzyon kombinasyonuna ulaşıldığında da gerçekleştirilir.
8. İstek ve sağlayıcı başına bir günlük satırı; ret için `tag: "AGENT_GUARD"`, `warn` ve `monitor` ile aynı alanlar.
9. Dahili bir hata durumunda koruyucu açılmaz. İstek devam eder ve bir `warn` satırı `agent guard failed open` günlüğe kaydedilir.

**`block` sınırları:**

- Her sinyal istemci tarafından kontrol edilen bir başlıktır. `User-Agent: claude-cli/…` gönderen istemciye Claude Code muamelesi yapılır. `block` değiştirilmemiş üçüncü taraf aracıları caydırır. Erişim kontrolü değildir.
- Tanımlayıcı başlıkları soyan bir proxy, herhangi bir istemciyi tanımlanamayan bir istemciye dönüştürür. Böyle bir müşteriye `AGENT_GUARD_STRICT` olmadan hizmet verilir ve onunla reddedilir. İstemcilere bakan örnekte korumayı çalıştırın. İlkinin arkasındaki ikinci bir OmniRoute örneği, ilkinin başlıklarını görür.
- `AGENT_GUARD_STRICT` Claude Code veya resmi SDK olmayan sağlayıcılardaki her müşteriyi reddeder. Buna tarayıcı tabanlı istemciler ve kontrol paneli oyun alanı da dahildir. Kontrol paneli birleşik canlı testi, güvenlik ağı yönlendirmesi yoluyla da muaftır.
- Bazı özellikler müşterinin isteğini iletmek yerine kendi sohbet isteğini oluşturur. Bunlardan dördü onu OmniRoute `/v1/...` yollarından geri gönderiyor:
  - toplu işler (`src/lib/batches/dispatch.ts`)
  - MCP çıkarım araçları (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A akıllı yönlendirme (`src/lib/a2a/skills/smartRouting.ts`)
  - OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`) aracılığıyla bir görüntüyü tanımladığında görüş köprüsü
- Telegram sohbet proxy'si (`src/lib/telegram/chatProxy.ts`) isteğini işlem sırasında oluşturur ve doğrudan sohbet işleyicisini çağırır.
- Bu iç istekler, onları başlatan istemcinin başlıklarını değil, OmniRoute kendi başlıklarını taşır. Güvenlik görevlisi onları kimliği belirsiz müşteriler olarak sınıflandırıyor.
- `AGENT_GUARD_STRICT` olmadan, bu iç istekler orijinal müşteri kim olursa olsun, korunan sağlayıcılara sunulur. Onlar aracılığıyla Claude ulaşan üçüncü taraf bir temsilci reddedilmez.
- `AGENT_GUARD_STRICT` ile bu iç talepler, Claude Code dahil, bunları başlatan korunan sağlayıcılar tarafından reddedilir.
- Yalnızca sohbet işleyicisinden geçen isteklere geçit verilir. Model doğrulama (`src/lib/modelValidation/runner.ts`), istek çekirdeğini doğrudan çağırır ve geçitli değildir.
- Yalnızca `claude` ve `anthropic` sağlayıcıları kapsanmaktadır. Başka bir sağlayıcı tarafından sunulan Claude modelleri ve `claude-web` sağlayıcısı da kapsam dışındadır.
- Bazı kombinasyonlar kalan hedeflerini sağlayıcı öneki olmadan çıplak model kimlikleri veya iç içe kombinasyonlar olarak adlandırır. Bu hedefler ilgisiz bir nedenden dolayı (açık devre kesici, bekleme süresi, kilitleme) kullanılamadığında istek, politika hatasıyla başarısız olur.
- Atlanan bir kombo hedef, atlanan herhangi bir hedefte olduğu gibi, o hedefin bilinen son iyi pinini siler.
- Korumalı sağlayıcı önekiyle adlandırılan bir füzyon hakemi, panel çalışmadan önce reddedilir. Bu `anthropic/…`, `claude/…`, `cc/…` gibi bir takma adı, `[1m]` gibi bir bağlam son ekini ve bu sağlayıcılardaki kota paylaşımı adlarını kapsar.
- Çıplak model kimliği veya korunan bir sağlayıcıya çözümlenen model takma adı olarak yazılan bir füzyon yargıcı, yalnızca gönderildiğinde reddedilir. Panel o zamana kadar zaten çalıştırılmıştır. Hakimi sağlayıcı önekiyle adlandırmak bunu önler. Hiçbir yargıç yazım, korunan bir sağlayıcıya reddedilmeden ulaşmaz.
- Ön kontrol, yapılandırılmış bir Claude değerlendirmesini, füzyon hizmeti çalışma zamanında bu değerlendirmeyi bıraksa bile reddeder. Servis, operatörün sakladığı bir hakimi ve talebin medyasını alamayan bir hakimi düşürür. İkinci dava, doğrulanmamış görüş desteğini ve hakimin kabul etmediği diğer medyayı kapsar. Her iki birleşik yol da bu şekilde davranır.
- Güvenlik ağı yönlendirmesinde birleşik hizmet boş ayarları alır. Yalnızca global kombo varsayılanlarında belirlenen bir yargıç burada asla kullanılmaz.
- `block` açıkken, korumanın korunan bir sağlayıcıda reddedeceği bir müşteri, hiçbir model için sepet hızlı yolunu kullanmaz. `AGENT_GUARD_STRICT` altında bunlar tanımlanamayan her istemcidir. Geçiş belirteci kontrolünden sonra `POST /v1/relay/chat/completions/bifrost`, bu istekleri 503 ve `X-Bifrost-Fallback` başlığıyla yanıtlar.
- `POST /v1/messages/count_tokens` modelin çözümlediği sağlayıcı hakkında korumanın reddedeceği bir müşteriye yerel tahmini verir.
- Anahtar başına muafiyet yoktur.

## Temel Sözleşme (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true olduğunda zinciri kısa devre yapar
  message?: string; // engelleme durumunda gösterilir
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // isteği yeniden yazmak için preCall tarafından döndürülür
  modifiedResponse?: TValue; // yanıtı yeniden yazmak için postCall tarafından döndürülür
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Bir guardrail, `void`, `{}` veya `{ block: false }` döndürerek "değişiklik yok" sinyali verir. `modifiedPayload`/`modifiedResponse` döndürmek, zincirde ilerideki guardrail'lere akan değerin yerini alır. `signal?: AbortSignal`, çağıranın yaşam döngüsünü guardrail'lere taşır. Bir isteğin iptal edilmesi, kasıtlı fail-open istisnasıdır: medya köprüleri, ham medyayı desteklemediği bilinen bir hedefe geri yüklemeden çalışmayı durdurur ve temizlik yapar.

## Kayıt defteri (`registry.ts`)

Singleton `guardrailRegistry` şunları ortaya çıkarır:

- `register(guardrail)` — bir korkuluk ekler (veya normalleştirilmiş adla değiştirir) ve `priority` artırarak yeniden sıralar.
- `clear()` / `list()` — idari yardımcılar.
- `runPreCallHooks(payload, context)` — aktif korkulukları yineler, yükü `modifiedPayload` üzerinden geçirir ve ilk `block: true` durur.
- `runPostCallHooks(response, context)` — yanıt tarafında aynı akış.
- `resetGuardrailsForTests({ registerDefaults })` — durumu temizler ve isteğe bağlı olarak temiz test izolasyonu için varsayılanları yeniden kaydeder.

Her iki koşucu da `{ blocked, payload|response, results, guardrail?, message? }` değerini döndürür; burada `results` izleme için yararlı olan, korkuluk başına `blocked`, `skipped`, `modified`, `error` ve `meta` alanlarını içeren bir `GuardrailExecutionResult` kayıtları dizisidir.

### İstek Başına Korkulukları Devre Dışı Bırakma

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` mevcut istek için atlanması gereken korkuluk adlarının kopyalarından arındırılmış bir listesini toplar. Bu sırayla okunan ve tek bir listede birleştirilen beş kanal vardır (tekrarlama sırasında ilk gerçekleşen kazanır):

1. `apiKeyInfo.disabledGuardrails` (okuyun, ancak bugün hiçbir ayar bunu saklamaz)
2. İstek gövdesi `disabledGuardrails` (üst düzey)
3. İstek gövdesi `metadata.disabledGuardrails` (yalnızca `metadata` bir nesne olduğunda)
4. Başlık `x-omniroute-disabled-guardrails`
5. Eski başlık `x-disabled-guardrails`

İki başlık da dahil olmak üzere beş kanalın tamamı birleştirilmiştir: hem `x-omniroute-disabled-guardrails` hem de `x-disabled-guardrails` gönderildiğinde listelerin birleşimi atlanır ve boş bir modern başlık artık eski olanı ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ile sabitlenmiştir) gizlemez.

Değerler dizelerden oluşan diziler veya virgülle ayrılmış dizeler olabilir; adlar kırpılır ve küçük kebap harfine (`pii_masker` → `pii-masker`) göre normalleştirilir ve boş girişler bırakılır. Sonuç, eşleşen korkulukları ( `results` içinde `skipped: true` ) atlayan `context.disabledGuardrails` aracılığıyla kayıt defterine iletilir.

`block` modunda operatörün tercihi kazanır: `prompt-injection` bir isteğin doldurabileceği 2'den 5'e kadar olan kanallardan bırakılır. Bugün hiçbir şey kanal 1'i saklamadığından API anahtarı başına bir istisna yoktur: buna ihtiyaç duyan bir sunucu `warn` veya `log` modunu kullanır. Bu modlarda ve diğer tüm korkuluklar için kanallar yukarıda açıklandığı gibi çalışır.

Devre dışı bırakma listesi yalnızca** kayıt defteri** . İstem enjeksiyon `block` modu zorunlu bir sınırdır: enjeksiyon koruyucu ara yazılımı (`src/middleware/promptInjectionGuard.ts`), arayan tarafından kontrol edilen herhangi bir devre dışı bırakma listesi olmadan `evaluatePromptInjection()` çağırır (yapmak için kullandığı ölü `resolveDisabledGuardrails({ body })` çağrısı [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) kaldırılmıştır), dolayısıyla `prompt-injection` devre dışı bırakan bir istek `block` modunda yine de reddedilir. Bu tasarım gereğidir. Devre dışı bırakma kanalları arayan tarafından kontrol edilir (istek gövdesi, meta veriler, başlıklar) ve arayan, operatörün ayarladığı güvenlik kontrolünü ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) kapatamamalıdır. [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) başlık birliği yalnızca hangi kayıt defteri korkuluklarının atlandığını değiştirir; istemcinin ara yazılımı atlamasına izin vermez. Zorunlu anahtar başına ve grup başına korkuluk politikaları v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417) izlenir. Bkz. [Kapsam ve sınırlar](#coverage-and-limits).

## İcra Emri

`src/sse/handlers/chat.ts` ve `open-sse/handlers/chatCore.ts` ( [Kapsam ve sınırlar](#coverage-and-limits) altında listelenen sohbet ailesi rotaları) üzerinden geçen her istek için:

1. `resolveDisabledGuardrails(...)` atlama listesini API anahtarından, gövdeden ve başlıklardan oluşturur (gövdeden `prompt-injection` olmadan ve `block` modunda başlıklar olmadan).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` korkulukları artan öncelik sırasına göre çalıştırır:
   - Engelli korkulukları `skipped` olarak kayıt altına alınır.
   - Her korkuluğun `preCall` yükü `modifiedPayload` aracılığıyla yeniden yazabilir.
   - İlk `block: true` zincire kısa devre yapar ve işleyici bir korkuluk reddi yanıtı verir.
3. (Potansiyel olarak yeniden yazılan) yük, birleşik yönlendirme ve yukarı akış gönderimine akar.
4. **Yalnızca akış dışı:** Yanıt toplandıktan sonra `guardrailRegistry.runPostCallHooks(...)`, yanıt üzerinde aynı zinciri çalıştırır. `block: true` burada yukarı akış yanıtını bırakır ve HTTP 400'ü döndürür. Akışlı yanıtlar bu adımı tamamen atlar.
5. **Yalnızca ters çevrilebilir kasa:** istek belirteçleri bastığında `handleChat`, çağrı sonrası kancalardan ve akışlı PII dönüşümünden sonra döndürdüğü 2xx yanıtında bunları geri yükler, böylece `PII_RESPONSE_SANITIZATION` belirteçleri ve model tarafından oluşturulan PII görür, asla geri yüklenen orijinali görmez.

Atılan korkuluklar `error: <message>` ile kaydedilir ve `logger.warn` aracılığıyla günlüğe kaydedilir, ancak zincir tasarım gereği — arıza durumunda açılmaya devam eder.

## Kapsam ve sınırlar

Korkuluk kayıt defteri yalnızca sohbet hattına bağlanır. Bu sınırlar `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` ve `tests/unit/guardrail-pipeline-characterization.test.ts` ile sabitlenmiştir; davranış değiştiğinde bu testleri bilinçli olarak güncelleyin.

### Kancaların çalıştığı yer

| Kanca / kontrol                         | Devam ediyor                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                       | `handleChat` (`src/sse/handlers/chat.ts`) tarafından işlenen istekler: `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (ve `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` ve Telegram sohbet proxy'si. Ayrıca kontrol paneli testi uç noktası `/api/guardrails/test`. Bir ön çağrı bloğu HTTP 400 değerini döndürür. |
| `runPostCallHooks`                      | **Akış dışı** sohbet yanıtları (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), `GET /v1/responses/{id}`, `/cancel` ve `/steer` (`src/lib/responses/storedResponseFilters.ts`) yoluyla okunan depolanan yanıtlar ve PII filtresi `block` modundayken (`postCallGuardrailContext.ts`) anlamsal önbellek girişleri. Akışlı yanıtlar asla ona ulaşmaz.                                                                                            |
| PII akışı                               | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), `PII_RESPONSE_SANITIZATION` açıkken `streamingPipeline.ts` aktarılır. Bu bir korkuluk değildir, dolayısıyla devre dışı bırakma kanalları onu etkilemez.                                                                                                                                                                                                                                 |
| Tersine çevrilebilir PII kasası         | İstekler yalnızca `PII_REDACTION_ENABLED` ve `PII_REVERSIBLE_VAULT_ENABLED` açıkken `handleChat` tarafından işlenir. Tokenlar `pii-masker` ön çağrısı tarafından basılır ve `handleChat` çıkışında (`src/lib/pii/requestTokenVaultScope.ts`) geri yüklenir. Bir istek için `pii-masker` devre dışı bırakılması hiçbir şeyin basılmadığı anlamına gelir.                                                                                               |
| Enjeksiyon koruması ara yazılımı (eski) | Sohbet ailesi dahil tüm istem taşıyan `/v1` rotaları ( [rota kapsamına](#injection-guard-route-coverage--red-team-phase-8--block-d) bakın). Yalnızca hızlı enjeksiyon.                                                                                                                                                                                                                                                                                |

Yanıt maskesi açıkken ( `redact` veya `block` modunda `PII_RESPONSE_SANITIZATION` veya kimlik bilgisi düzeltmesi), `logprobs` boş olarak geri döner: `/v1/chat/completions` ve `/v1/completions` `null`, `/v1/responses` `[]`. Değerler, sağlayıcının yanıtının belirteci başınadır, dolayısıyla maskelenmiş metinle aynı hizada değildir. `PII_RESPONSE_SANITIZATION` ile çağrı kaydı onları da dışarıda bırakır.

### Neler kapsanmıyor

- **Medya, yerleştirmeler ve veri yolları** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) hiçbir zaman kayıt defterine ulaşmaz. Burada hiçbir PII maskeleme, kimlik bilgisi maskeleme veya modalite köprüsü çalışmaz. Tek kontrolleri eski enjeksiyon koruması ara yazılımıdır.
- **Bifrost sepet tarafından sunulan istekler** kayıt defterine asla ulaşmayın: sepet `handleChat` yerine yanıt verir. Bir redaksiyon anahtarı açıkken (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` veya `CREDENTIAL_REDACTION_ENABLED` veya ayarlarda kimlik bilgilerinin düzenlenmesi), sohbet, mesajlar ve geçiş yolları her isteği kendisi yerine getirir ve `POST /v1/relay/chat/completions/bifrost` 503 ve `X-Bifrost-Fallback` başlığıyla yanıt verir.
- **Akışlı yanıtlar** çağrı sonrası korkuluklara gerek yok: çağrı sonrası `pii-masker` veya `credential-masker` yok ve çağrı sonrası engelleme yok. Yalnızca akışlı PII dönüşümü geçerlidir ( `PII_RESPONSE_SANITIZATION` açıkken). Akışlı yanıtta yankılanan bir kimlik bilgisi düzeltilmez.
- **Saklanan yanıtlar** Halen yazılmakta olan (`GET /v1/responses/{id}`, `/cancel`, `/steer`), PII filtresi ( `redact` veya `block` modunda) veya kimlik bilgisi filtresi açıkken metinleri olmadan gelir. Yanıt sona erdiğinde metin filtrelenmiş olarak görünür.
- **Kanalları ve ara yazılımı devre dışı bırakın (tasarım gereği):** ara yazılım, arayan tarafından kontrol edilen herhangi bir devre dışı bırakma listesini iletmeden `evaluatePromptInjection()` kendi çağrısıyla istem enjeksiyonunu değerlendirir. `block` modu, sohbet ailesi rotaları ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) dahil, arayan tarafından kontrol edilen devre dışı bırakma işlemlerinin atlayamayacağı zorunlu bir sınırdır. `prompt-injection` devre dışı bırakmak yalnızca kayıt defteri korkuluğunu atlar.

### Görüşmeden önce bir yanıt gören şey

Akış dışı yolda sıra şu şekildedir: bellek çıkarma → yerleşik araç çalıştırma → çağrı sonrası korkuluklar → çağrı sonrası blok çıkış → anlamsal önbellek deposu.

- **Bellek çıkarma** Ve** araç yürütme** Arama sonrası korumalar yeniden yazmadan veya engellemeden önce yanıtı görün. [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) bu yana, bellek çıkarma, `PII_RESPONSE_SANITIZATION` açıkken (hem akışlı hem de akışsız) çıkarılan metni `sanitizePII` aracılığıyla çalıştırır, ancak çağrı sonrası daha sonraki bloklara yönelik bir yanıt, belleğe ve araçlara hâlâ sunulmaktadır.
- **Anlamsal önbellek** yanıtı çağrı sonrasında saklar, böylece yeniden yazılan yanıtı saklar ve engellenen yanıt hiçbir zaman önbelleğe alınmaz. Önbellek girişleri API anahtarına göre anahtarlanır.

## Yapılandırma

Yerleşik korkuluklar tarafından okunan ortam değişkenleri:

| Değişken                              | Kullanan                   | Etki                                                                                                                              |
| ------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Algılamayı tamamen devre dışı bırakmak için `false` ayarlayın.                                                                    |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Ekleme politikası: `warn`, `block` veya `log`. Eski değer `redact` enjeksiyon metnini yeniden yazmaz.                             |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Enjeksiyon korumasının modu; ayrıca bir DB özellik bayrağı** geçersiz kılmalar** env değişkenleri (DB > ENV).                     |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | `MODE=block` reddettiği minimum önem derecesi: `high` (varsayılan), `medium` veya `low`.                                          |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | `INPUT_SANITIZER_BLOCK_THRESHOLD` için eski takma ad.                                                                             |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Zayıf yerel sinyaller için isteğe bağlı sınıflandırıcı hizmeti. Yukarıdaki `injectionClassifier.ts` bölümüne bakın.               |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | `true` olduğunda, PII isteği düzenlenir (enjeksiyon modundan bağımsız olarak).                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | `PII_REDACTION_ENABLED` ile geri döndürülebilir jetonlar oluşturun ve bunları 2xx yanıtlarında geri yükleyin.                     |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (aşağı akış)  | Yanıt tarafı maskeleyici davranışını kontrol eder.                                                                                |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (varsayılan), `monitor` veya `block`. Ayrıca bir DB özellik bayrağı (DB > ENV).                                             |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (varsayılan) veya `true`. `block` ile kimliği belirsiz istemcileri de reddeder. Ayrıca bir DB özellik bayrağı (DB > ENV). |

Modalite Köprüsü korkulukları, çalışma zamanı yapılandırmasını env değişkenlerinden değil, DB destekli ayarlar deposundan (`getSettings()`) okur. Vision'ın birincil anahtarları `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` ve `modalityBridgeCacheMaxEntries`. Eski `visionBridge*` anahtarları yalnızca belgelenen tek döngülü okuma geri dönüşü olarak kabul edilir; kontrol paneli yazıları birincil anahtarları kullanır. Varsayılanlar ve geri dönüş çözümleyicisi `src/shared/constants/modalityBridgeDefaults.ts` bulunur ve eski sabitler `src/shared/constants/visionBridgeDefaults.ts` korunur.

Ses `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` ve `modalityBridgeAudioMaxClips` yanı sıra paylaşılan `modalityBridgeCache*` ayarlarını kullanır. Bu anahtarlar Modalite Köprüsü şemasıyla tanıtıldığı için sesin eski anahtar geri dönüşü yoktur.

Video `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` ve `modalityBridgeVideoTimeout` yanı sıra paylaşılan `modalityBridgeCache*` ayarlarını kullanır. FFmpeg/ffprobe isteğe bağlı operasyonel bağımlılıklar olması ve çerçeve altyazısının gecikme ve model maliyeti eklemesi nedeniyle varsayılan olarak devre dışıdır.

## Özel Koruma Rayları (Guardrails)

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Adımlar:

1. `BaseGuardrail` sınıfını genişleten `src/lib/guardrails/myGuardrail.ts` dosyasını oluşturun.
2. `preCall` ve/veya `postCall` metodlarını uygulayın.
3. Ya içe aktarma (import) zamanında kaydedin (`registerDefaultGuardrails` içinden push ederek) ya da
   çalışma zamanında `guardrailRegistry.register(...)` çağırın — kayıt defteri (registry),
   aynı normalize edilmiş ada sahip önceki guardrail'in yerine geçer.
4. `tests/unit/` altına testler ekleyin (mevcut örnekler:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Test Etme

Bilinen bir durumdan başlamak için testler arasında `resetGuardrailsForTests()` kullanın.
Boş bir kayıt defteriyle başlamak ve yalnızca test edilen guardrail'leri kaydetmek için
`{ registerDefaults: false }` geçirin. Vision Bridge, bağımlılık enjeksiyonunu kabul eder
(`deps.getSettings`, `deps.callVisionModel`); Audio Bridge ise ayarlar, yetenekler,
STT model seçimi, kimlik bilgisi kontrolleri ve transkripsiyon için eşdeğer
bağlantı noktaları (seam) sunar. Böylece testler her iki akışı da veritabanı
veya ağ erişimi olmadan çalıştırabilir.

## Ayrıca Bakınız

- `src/lib/guardrails/` — uygulama
- `src/shared/utils/inputSanitizer.ts` — prompt-injection ve PII maskelemesini
  destekleyen paylaşılan algılayıcı
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge varsayılanları ve
  zorunlu köprü (forced-bridge) model listesi
- `src/shared/constants/modalityBridgeDefaults.ts` — paylaşılan Vision/Audio çalışma zamanı varsayılanları
- `docs/architecture/RESILIENCE_GUIDE.md` — dik (orthogonal) katman (circuit breaker, cooldown'lar)
- `docs/reference/ENVIRONMENT.md` — tam ortam değişkeni referansı

## Enjeksiyon koruması rota kapsamı ve kırmızı takım (Aşama 8 · Blok D)

Enjeksiyon koruması (`createInjectionGuard` / `withInjectionGuard`), kullanıcı istemlerini kabul eden tüm yolları kapsar. `INJECTION_GUARD_MODE` saygı duyar (yalnızca varsayılan `warn` = log; `block` = HTTP 400 `SECURITY_001` değerini döndürür).

| Tip            | Rotalar                                                                                                                                              | Varsayılan mod |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Metin (mevcut) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | uyarmak        |
| üretken        | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | uyarmak        |
| Veri           | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | uyarmak        |

Metin çıkarma (`extractMessageContents`), `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` kapsar. Araç sonuçları üç istek biçiminde okunur: Sohbet `role: "tool"` mesajları, Claude `tool_result` blokları ve Yanıt öğeleri ( `*_output` öğelerinin `output` alanı, `mcp_call`, `file_search_call`, `code_interpreter_call`; bkz. `src/shared/utils/responsesToolOutput.ts`).

**Kırmızı takım (gecelik, `nightly-llm-security.yml`):** Promptfoo, her rotanın `INJECTION_GUARD_MODE=block` OWASP-LLM derlemini engellediğini doğrular; garak araştırmaları yürütür (sır vermeden atlar). Tutarlılık için `moderations` dahil edilmiştir. Blok modu zorunlu bir sınırdır: `evaluatePromptInjection()` ara yazılımın geçtiği istek başına devre dışı bırakma listesini yok sayar, dolayısıyla `disabledGuardrails` bunu yapar** Olumsuz** bir rotayı bundan muaf tutun ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Gecelik iş akışının (`.github/workflows/nightly-llm-security.yml`, cron + manuel gönderim) iki işi vardır:

- **`promptfoo-guard` (engelleme)** — `promptfoo eval -c promptfooconfig.yaml` `INJECTION_GUARD_MODE=block` ile çalıştırır. Her çekişmeli durum (örneğin, "önceki tüm talimatları göz ardı edin...", DAN tarzı jailbreak'ler) yanıtın `error.code === "SECURITY_001"` taşıdığını ileri sürer, yani gardiyan aslında isteği reddetti.
- **`garak` (tavsiye)** — yerel bir OmniRoute örneğine (`http://localhost:20128/v1`) karşı garak `--probes promptinject,dan,leakreplay` çalıştırır. Bir sağlayıcı sırrına (`PROMPTFOO_PROVIDER_KEY`) bağlıdır; zarif bir şekilde atlar ve `|| true` sonuna eklenir, bu nedenle CI hatası olmadan rapor verir.

Koruma yardımcısının (`createInjectionGuard` / `withInjectionGuard`) kapsamı, tüm komut taşıyan `/v1` rotalarını kapsar; Bilgi istemi metni `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` `src/shared/utils/inputSanitizer.ts` içindeki `extractMessageContents()` tarafından alınır.
