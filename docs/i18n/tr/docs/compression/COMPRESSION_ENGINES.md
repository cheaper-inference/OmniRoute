# Compression Engines (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute sıkıştırması, motor sözleşmeleri üzerine kuruludur. Bir mod, doğrudan tek bir motoru
(`caveman` veya `rtk`) ya da birden fazla motoru sırayla çalıştıran deterministik, yığınlanmış bir işlem hattını çalıştırabilir.

## Modlar

| Mod          | Motor yolu                                                                                          | Amaçlanan giriş                                       |
| ------------ | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `off`        | hiçbiri                                                                                             | Tam anında koruma                                     |
| `lite`       | Mağara adamı lite yardımcıları                                                                      | Düşük riskli her zaman açık temizleme                 |
| `standard`   | Mağara adamı                                                                                        | Doğal dilde hızlı yoğunlaştırma                       |
| `aggressive` | Caveman + history/tool özetleyiciler                                                                | Uzun sohbet oturumları                                |
| `ultra`      | Mağara adamı + budama yardımcıları                                                                  | Bağlam sınırı kurtarma                                |
| `rtk`        | RTK                                                                                                 | Terminal, kabuk, derleme, test ve git çıktısı         |
| `omniglyph`  | OmniGlyph                                                                                           | Yerel sağlayıcı kablosunda görüntü olarak bağlam      |
| `stacked`    | Yapılandırılmış boru hattı. Başlangıçlı Standart Tasarruf profili `session-dedup -> lite` kullanır. | Karışık araç günlükleri ve düzyazı, maksimum tasarruf |

### OmniGlyph sıkıştırma profilleri

`omniglyph` motoru (paket `omniglyph`, 1.4.0 +), sıkıştırma ayarlarında `omniglyph.profile` aracılığıyla genel olarak veya yığılmış boru hattının adım yapılandırmasında adım başına ayarlanan adlandırılmış bir anlamsal profili kabul eder:

| Profil        | Sınır                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Varsayılan. Yayınlanan makbuzların ölçüldüğü politika — görüntü sistemi, araç belgeleri ve yoğun geçmiş |
| `balanced`    | Canlı durumu yerel tutar, son 8 dönüşü korur, eski kapalı geçmişi daraltır                              |
| `coding-safe` | Yetkiyi, araç şemalarını ve canlı araç çıktısını yerel tutar, son 12 dönüşü korur                       |
| `passthrough` | Dönüştürülmeden rotalar; motor atlandı                                                                  |

Profil bir** zemin değil tavan** : Paketteki `mergeCompressionProfileOptions` arayan kişinin profilin kapalı olduğu kayıplı bir şeridi yeniden açmasını geçersiz kılmayı reddeder, dolayısıyla adım başına `preserveSystemPrompt: false` `coding-safe` altında sistem sıkıştırmasını yeniden etkinleştiremez.

Bu kod temelinde ölçülür: `coding-safe` ve `balanced` `minCompressChars` maksimuma çıkarır ve sistemi, araç şemalarını ve araç sonuçlarını yerel tutar; böylece geçmişi biriktirmemiş bir oturum henüz `below_min_chars` durur ve motor hiçbir şeyi dönüştürmez. Bu nedenle varsayılan profil en güvenli profil yerine `aggressive`.

Paket, kendi model kapsamını ve profilini ortam yapılandırmasından çözer. OmniRoute asla kararı devretmez: bağdaştırıcı, model kapısını paketin en kısıtlayıcı kapsamına sabitler, böylece ana bilgisayar ortamı ayarları izin verilenler listesini yalnızca daraltabilir, asla OmniRoute ölçülen alımlarını aşacak şekilde genişletemez.

## Motor Kaydı

Kayıt defteri `open-sse/services/compression/engines/registry.ts` yaşıyor. Motorlar paylaşılan bir sözleşmeyi ortaya çıkarır:

- `id`: `caveman` veya `rtk` gibi kararlı motor kimliği
- `apply(text, config)`: yığılmış işlem hatları tarafından kullanılan eski yürütme yolu
- `compress(input, config)`: metin + istatistiklerini döndüren birincil yürütme yolu
- `getConfigSchema()`: geçerli yapılandırmanın JSON Şeması benzeri şeklini döndürür
- `validateConfig(config)`: `{ valid, errors[] }` döndürür

Kayıt, kabul etmeden önce `assertValidEngine()` ve `validateConfig(defaultConfig)` çağıran `registerCompressionEngine(engine)` (veya gelişmiş durumlar için `registerEngine` ) kullanır. Çalışma zamanında bir motoru kaldırmak için `unregisterCompressionEngine(id)` kullanın.

`strategySelector.ts` sıkıştırma çalıştırılmadan önce yerleşik motorları kaydeder. Bu, önizlemenin, çalışma zamanı sıkıştırmasının, yığın modunun, testlerin ve gelecekteki motorların aynı yürütme yolunu kullanmasına olanak tanır.

### MCP açıklama sıkıştırması (ilgili)

Ayrı bir kayıt defteri, MCP aracı açıklama meta verilerini kayıt defteri düzeyinde sıkıştırır — (bkz. `open-sse/mcp-server/descriptionCompressor.ts` ve [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Caveman kurallarını yeniden kullanır ancak talep yükleri yerine araç meta verileri üzerinde çalışır.

### Ek yerleşik motorlar

Caveman, RTK ve LLMLingua-2 ötesinde, kayıt defteri birkaç özel kayıpsız/yapısal motor (yığılmış boru hatları, oyun alanı ve testler tarafından kullanılır) gönderir:

| Motor                  | İD               | Ne işe yarar                                                                                                                                                                                                                     |
| ---------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                    | `ccr`            | İçerik Sıkıştırma-Alma (H4): büyük bitişik metin bloklarını içerik adresli referanslarla değiştirir, böylece repeated/large blokları bir kez gönderilir ve daha sonra başvurulur.                                                |
| boşluk payı            | `headroom`       | SmartCrusher (H3 + N5): homojen JSON dizisi yüklerinin sütunlu bir `[N rows]` formuna kayıpsız tablo halinde sıkıştırılması.                                                                                                     |
| iyonlaştırıcı          | `ionizer`        | Çok büyük homojen bloklar için Head/middle/tail satır örneklemesi, atlanan ortayı CCR içerik adresli bir referans olarak saklar.                                                                                                 |
| oturum tekilleştirildi | `session-dedup`  | İçerik adresli çapraz dönüş tekilleştirme (TokenMizer'dan ilham alınmıştır): aynı oturumun önceki dönüşlerinde zaten görülen metni ortadan kaldırır.                                                                             |
| okuma yaşam döngüsü    | `read-lifecycle` | Etkinleştir, varsayılan olarak kapalı. Kesinlikle daha sonraki bir Read/Write aynı yola dokunduğunda Okuma aracı sonucunu kısa bir saplamaya daraltır. Kayıplı ve anlamsal: daha önce gönderilmiş olan bir mesajı yeniden yazar. |

**CCR alma protokolü talimatı (#8033):** Sıkıştırma bir istekte, bir mesajda veya bir Claude `tool_result` içinde bir işaretleyici bıraktığında, boru hattı tek, önemsiz bir sistem notu ekler ( `[CCR protocol]` sentinel ile başlar). Bir Claude Messages gövdesi onu üst düzey `system` alanının sonunda alır; diğer bedenler öncü bir `system` mesajı alırlar. Bu nedenle, bir konuşmadaki ilk işaretçi, istemin başlangıcını değiştirir ve bir istem önbellek kaçırmasına neden olur. Not, arayan kişiye işaretleyici → aracı sözleşmesini öğretir: `[CCR retrieve hash=<24hex> chars=N]` işaretleyicinin ne anlama geldiğini, hash'in kelimesi kelimesine kopyalanması gerektiğini ( — yanlış kopyalanan 24 hex karakterin tümü, "blok bulunamadı" hatalarının olası nedenidir) ve `[dedup:ref sha=...]` işaretleyicinin "aracı çağırmak" değil, "geçmişe bakmak" anlamına geldiğini öğretir. Not enjekte edildi** yalnızca arayanın reklamı yapılan `tools[]` gerçekten `omniroute_ccr_retrieve` ulaşabileceğini kanıtladığında** ( `open-sse/services/compression/engines/ccr/protocolInstruction.ts` `callerSupportsCcrRetrieve()` ) — Bu araca sahip olmayan, OpenAI uyumlu bir arayan asla ulaşamayacağı bir şeyi arama talimatı almaz. Idempotency, enjekte etmeden önce sentinel için mesaj geçmişinin taranmasıyla uygulanır, bu nedenle çok turlu istekler (önceki mesajları tekrarlayan) notu her turda bir kez istiflemez.

### Alaka düzeyi

`compressToolResults` adım ayarı varsayılan olarak kapalıdır. Bu kayıplı katılım, en son kullanıcının metinle dönüşüne karşı en az 1.000 karakterlik salt metinden oluşan OpenAI sohbeti ve Anthropic aracı sonuçlarını puanlar. Sonuçları hata olarak işaretlenmiş halde tutar ve kaynak koduna zarar vermeden görünen çıktıyı korur. Boş satırlar, İşaretleme başlıkları, satır içi kod, çitle çevrilmiş kod blokları ve sayıların, yolların, URLs, hata öneklerinin, yığın çerçevelerinin veya `key=value` çiftlerinin bulunduğu satırlar karakter bütçesinin dışında tutulur.

## Mağara adamı

Mağara Adamı modu normal düzyazının anlamsal yoğunlaştırılmasına odaklanır:

- çitlerle çevrili kod bloklarını, URLs, JSON, yolları ve yapılandırılmış verileri korur; korumasız çok satırlı kod yalnızca satırlarının büyük çoğunluğu koda (`caveman.ts:241`) benzediğinde korunur
- dolguyu, kibar çerçeveyi, tekrarlanan bağlamı ve ayrıntılı bağlayıcı ifadeleri kaldırır
- şüphe uyandıran sözcükleri kullanır ("muhtemelen", "bence öyle") ve makaleler ve kısaltmalar dışında sözcükleri olumsuzlamadan hemen sonra yalnız bırakır
- `open-sse/services/compression/rules/` dile duyarlı dosya kural paketlerini destekler
- eski `standard`, `aggressive` ve `ultra` modları aracılığıyla kullanılabilir olmaya devam eder

Gösterge paneli yüzeyi `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream, `~75%` daha az çıkış tokenı, `22-87%` aralığına sahip kıyaslamalarda `65%` ortalama çıktı tasarrufu ve bir `~46%` giriş sıkıştırma aracı rapor ediyor. OmniRoute yığılmış prompt/context tasarruflarını belgelendirirken Caveman giriş tarafı numarasını kullanır; Mağara Adamı çıkış modu ayrı bir tepki-davranış özelliği olmaya devam ediyor.

## RTK

RTK modu komut ve araç çıktısına odaklanır:

- `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go testleri, TypeScript/Vite/Webpack yapıları, ESLint, npm audit/installs, Docker günlükleri, kabuk `find`/`grep`, yığın izlemeleri ve genel günlükler gibi çıktı sınıflarını algılar
- `open-sse/services/compression/engines/rtk/filters/` yerleşik JSON filtrelerini uygular (sayım için `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` çalıştırın)
- RTK tarzı bildirimsel boru hattını destekler: ANSI çıkarma, değiştirme, çıkış kısa devresini eşleştirme, strip/keep hatları, hat başına kesme, head/tail/max-line kesme ve boş durumda geri dönüş
- `.rtk/filters.json` güven kapılı proje filtrelerini ve `DATA_DIR/rtk/filters.json` global filtreleri destekler
- ANSI dizilerini, ilerleme gürültüsünü, tekrarlanan satırları ve yardımcı olmayan standart metinleri çıkarır
- eyleme geçirilebilir arızaları, uyarıları, özetleri, değiştirilen dosyaları ve kuyruk içeriğini korur
- satır aşamaları boyunca çalıştırma sonuç satırlarını (`VET_OK`, `exit code 0`, `SUCCESS`, kendi `[rtk:...]` işaretçileri) korur: daha önce yalnızca `error`/`fail` tarzı tanılamalar korunuyordu, bu nedenle bir `warning:` satırıyla eşleşen bir dahil etme listesi, çalıştırmanın başarılı olduğuna dair tek kanıtı sildi
- bir filtrenin satır silme aşamalarını (`includePatterns` / `dropPatterns` / `collapsePatterns`) yalnızca komut onaylandığında çalıştırır (algılayıcı güveni `>= 0.5` veya filtrenin kendi komut modeli eşleştiğinde), çünkü filtre seçimi de içerik normal ifadelerine geri döner ve bir içerik isabeti güvendir `0.25`: `cat README.md` `git-branch` filtresiyle eşleşen iki `* bullet` satırı olarak geri geliyordu
- dosya başına birkaç dosyayı (`--- path ---`, `=== path ===`, `<file path=...>`) birleştiren bir araç sonucunu ortadan kaldırır, böylece ortadaki dosyalar tek bir tam blob head/tail kesiminin arkasında kaybolmak yerine başlıklarını ve içeriklerini korur
- isteğe bağlı olarak kimliği doğrulanmış yönetim yolları aracılığıyla recovery/debugging için düzenlenmiş ham çıktıyı koruyabilir

Gösterge paneli yüzeyi `Dashboard -> Context & Cache -> RTK`.

Özel filtreler, güven, doğrulama ve ham çıktı kurtarmaya ilişkin operasyonel ayrıntılar [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md) yayında.

RTK upstream, komut çıkışı sıkıştırması için `60-90%` tasarrufunu bildirir. README örneği, `~118,000` belirteçlerinden `~23,900` veya kaydedilen `79.7%` giden 30 dakikalık bir Claude Code oturumunu gösterir.

## LLMLingua-2 (Anlamsal Budama)

LLMLingua-2 modu gerçekleştirir** anlamsal belirteç budama** kural tabanlı Caveman ve RTK motorlarını tamamlayan küçük bir ONNX belirteç sınıflandırıcı kullanarak düzyazı üzerinde:

- düzyazıyı yalnızca sistem dışı iletilerde sıkıştırır; çitlerle çevrili kod blokları ve diğer korunmuş yapılar asla değiştirilmez
- `@atjsh/llmlingua-2` arka ucunu (ONNX aracılığıyla `@huggingface/transformers`) bir çalışan iş parçacığında çalıştırır, böylece model çıkarımı hiçbir zaman istek olayı döngüsünü engellemez
- öyle** istiflenebilir** (`stackPriority` 35): yığılmış bir ardışık düzende yapısal motorlardan sonra (CCR, oturum-dedup, headroom, Caveman) sonra ancak `ultra` önce çalışır, çünkü anlamsal budama zaten yapısal olarak sıkıştırılmış metin — üzerinde en etkilidir, örneğin `rtk -> caveman -> llmlingua`
- **herhangi bir hata durumunda başarısız olarak açılır** (isteğe bağlı derinlikler, çalışanların ortaya çıkışı, model yükü, çıkarım veya zaman aşımı eksik) → orijinal metin değişmeden döndürülür, hiçbir zaman hata olmaz

Motor konumu: `open-sse/services/compression/engines/llmlingua/`. Gösterge paneli yüzeyi `Dashboard -> Context & Cache -> LLMLingua`.

### Modeller

Varsayılan model**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, hızlı). Daha yüksek doğruluk** BERT tabanı** model (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB), motor yapılandırması `model` alanı aracılığıyla kullanılabilir. `@huggingface/transformers` seçilen modeli ilk çağrıda (`modelStore.ts`) yavaş bir şekilde HuggingFace Hub'dan `${DATA_DIR}/models/llmlingua` indirir; `modelPath` yapılandırma geçersiz kılma, bunun yerine yerel bir kopyaya işaret eder (çevrimdışı / hava boşluklu kurulumlar).

### İsteğe bağlı bağımlılıklar ve isteğe bağlı yükleme

LLMLingua çalışma zamanı yığını** isteğe bağlı** . Üç paket `package.json` `optionalDependencies` olarak bildirilir ve saklanır** harici** üretim yapısına göre (`scripts/build/prepublish.ts` bunları paketlemez):

| Paket                       | Sürüm     | Notlar                                           |
| --------------------------- | --------- | ------------------------------------------------ |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Giriş paketi; diğerlerini akran olarak ilan eder |
| `@huggingface/transformers` | `^4.3.2`  | ONNX modelini yükler ve çalıştırır               |
| `js-tiktoken`               | `^1.0.20` | Tokenlaştırıcı                                   |

`@huggingface/transformers` yerel yerleştirme yoluyla paylaşılır ve ayrıca bağımsız pakette de izlenir. `@atjsh/llmlingua-2@3.0.0` `^4.2.0` ile eşleşir, dolayısıyla artık Transformers.js v3'ü desteklemez. 2.0.4'ten bu yana, `@atjsh/llmlingua-2` artık `@tensorflow/tfjs` ihtiyaç duymuyor, bu da en büyük tek katılımcıyı (TensorFlow.js) SLM yığınından kaldırıyor. Standart bir `npm install` (dev), isteğe bağlı bağımlılıklar atlanmadığı sürece isteğe bağlı yığını otomatik olarak yükler.

**Nereden geliyorlar:** yayınlanan Docker görüntüsü bu paketleri içerir. Npm paketi bunları içeride taşımaz: npm, isteğe bağlı bağımlılıklar atlanmadığı sürece bunları OmniRoute yanına kurar. Bağımsız bir yapı, bunları buraya kurulduklarında `node_modules` kökünden kopyalar.

Bunlar bulunmadığında, çalışanın bağımlılık kapısı ( `worker.ts` `@atjsh/llmlingua-2` çözümleme araştırması) başarısız olur ve motor** başarısızlıkla sessizce açılır** — LLMLingua seçmesi işlem dışı hale gelir (metin değiştirilmeden döndürülür, günlüğe hata kaydedilmez). Budanmış bir ortamda etkinleştirmek için isteğe bağlı yığını yükleyin:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

`@tensorflow/tfjs` kaldırılması (2.0.4 +), önceden baskın olan ~ 800 MB katılımcısını ortadan kaldırır — kalan ayak izi, transformers.js + onnxruntime-node çalışma zamanları artı ilk kullanımda indirilen TinyBERT modelidir (~ 57 MB) (npm aracılığıyla değil).

Ortam başına:

- **Dev / `npm install`** `--omit=optional` (veya `--no-optional`) geçmediğiniz sürece — otomatik olarak yüklenir. Hiçbir eyleme gerek yok.
- **Küresel npm install / bağımsız** — kurulu paket dizininde yukarıdaki install komutunu çalıştırın veya isteğe bağlı deps'i atlamadan yeniden yükleyin.
- **Docker** — yayınlanan görüntü paketleri içerir, dolayısıyla yüklenecek hiçbir şey yoktur. `modelPath` yerel bir kopyayı işaret etmediği sürece model ilk kullanımda yine de HuggingFace Hub'dan indirilir.
- **VPS (PM2)** — uygulamanın `node_modules` yükleyin, ardından çalışanın kapıyı yeniden araştırması için süreci yeniden başlatın.
- **Next.js bağımsız (`npm run build` → `.build/next/standalone/server.js`)** . Komut yerel bağımlılıkları kontrol eder, Next.js derler ve derleme başarılı olduktan sonra `scripts/build/colocate-standalone.mjs` çalıştırır. Ortak yerleşim betiği, işçiyi esbuild ile paketler ve Next.js izlemesi bunları atladığından isteğe bağlı bağımlılıklarını bağımsız ağaca kopyalar. Ortak yerleşim önemsizdir ve bağımlılıkları olmadığında motor açılmaz.

**Etkin olduğunu doğrulayın:** LLMLingua seçildiğinde, gerçek düzyazı aslında küçülür (motor arızalı açılmayı durdurur) ve ilk istek, modelin `${DATA_DIR}/models/llmlingua` indirilmesini tetikler. Kapı kasıtlı olarak yalnızca `@atjsh/llmlingua-2` — araştırır, diğer eşler yalnızca ESM'dir ve `require.resolve`, — mevcutken bile onlara atar, böylece `import()` zamanında herhangi bir eş gerçekten eksikse çalışan hala arızalı olarak açılır.

## Yığılmış Boru Hatları

Yığılmış mod, uygun adımları ardışık düzen sırasına göre çalıştırır. tohumlanmış** Standart Tasarruf** profil `session-dedup -> lite` kullanıyor. Kayıplı adımlar [, isteğin geçersiz kılınmasını veya gösterge tablosunun etkinleştirilmesini](COMPRESSION_GUIDE.md#per-request-override) gerektirir. Ayrıntılı düzyazıyla karıştırılmış gürültülü günlükler için örnek bir yığın şöyledir:

```txt
rtk -> caveman
```

Bir istemin komut çıktısını insan veya yardımcı düzyazıyla birleştirdiği kodlama aracısı oturumları için bunu kullanın. RTK önce gürültülü araç günlüklerini azaltır, ardından Caveman kalan doğal dili sıkıştırır.

İşlem hattı adımları, sıkıştırma ayarlarında veya sıkıştırma kombinasyonları aracılığıyla `stackedPipeline` ile yapılandırılır.

Her iki motor da aynı uygun taşıma yükünü azalttığında tasarruflar artar:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP Erişilebilirlik Ağacı Filtresi

MCP erişilebilirlik ağacı akıllı filtresi; istemler veya bağlam üzerinde değil, MCP **araç sonuçları** üzerinde çalışan, yürütme sonrası bir sıkıştırma katmanıdır. Playwright, computer-use ve tarayıcı otomasyonu MCP sunucuları gibi araçların döndürdüğü ayrıntılı erişilebilirlik ağacı ve tarayıcı anlık görüntüsü veri yüklerini hedefler.

### Yaptıkları

1. **Gürültü temizleme** — boş genel/metin girdilerini kaldırır (`- generic:`, `- text: ""`)
2. **Kardeş öğeleri daraltma** — ≥ `collapseThreshold` (varsayılan 30) ardışık satır yapısal tekrarlar içerdiğinde, bunları ilk `collapseKeepHead` (varsayılan 10) satır + bir adet sayı özeti + son `collapseKeepTail` (varsayılan 5) satır şeklinde daraltır
3. **Ref koruması** — Playwright/computer-use için gerekli olan `[ref=eXX]` bağlantı noktalarına hiçbir zaman dokunulmaz
4. **Kesin kırpma** — daraltma sonrasında metin hâlâ `maxTextChars` (varsayılan 50.000) değerini aşıyorsa aracının çalışmaya devam edebilmesi için bir gezinme ipucuyla birlikte kırpılır

### Motor konumu

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() giriş noktası
  collapseRepeated.ts ← kardeş öğeleri daraltma algoritması
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Yapılandırma

Genel ayarlardaki `compression.mcpAccessibility` tarafından kontrol edilir (geçiş 056). Varsayılan yapılandırma:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Filtre yalnızca `type` değeri `"text"` olan ve uzunluğu `minLengthToProcess` değerini aşan araç sonucu veri yüklerine uygulanır. İstem sıkıştırmasını veya istek veri yüklerini etkilemez.

### Beklenen tasarruf

Sayfa karmaşıklığına bağlı olarak tarayıcı anlık görüntüsü araç sonuçlarında %60–80. Daraltma algoritması, satır sayısı açısından O(n) karmaşıklığındadır ve ihmal edilebilir düzeyde gecikme ekler.

### Bu filtre ile yukarıdaki sıkıştırma motorlarının karşılaştırması

| Özellik          | Caveman / RTK / Yığılmış | MCP erişilebilirlik filtresi           |
| ---------------- | ------------------------ | -------------------------------------- |
| Hedef            | İstek istemleri / bağlam | MCP araç sonuçları                     |
| Tetikleyici      | Sıkıştırma modu ayarı    | `compression.mcpAccessibility.enabled` |
| Kapsam           | Tüm SSE mesajları        | Yalnızca araç sonuçları                |
| Ref bağlantıları | Geçerli değil            | Koşulsuz olarak korunur                |

---

## Sıkıştırma Kombinasyonları

Sıkıştırma kombinasyonları, yönlendirme kombinasyonlarına atanabilen sıkıştırma profilleri olarak adlandırılır:

- `compression_combos`: modu, boru hattını, RTK yapılandırmasını, dil yapılandırmasını ve varsayılan işaretçiyi depolar
- `compression_combo_assignments`: bir sıkıştırma kombinasyonunu bir yönlendirme kombinasyonuna eşler
- çalışma zamanı entegrasyonu, genel birleşik geçersiz kılmadan önce atanmış bir sıkıştırma birleşimini çözer
- analizler `compression_combo_id` ve `engine` içerir

Kontrol paneli yüzeyi: `Dashboard -> Context & Cache -> Compression Combos`.

## Önkoşullar / operatör kılavuzu (CCR ve oturum tekilleştirme)

CCR (`ccr`) ve `session-dedup` metni değiştirin veya silin ve bir** işaretleyici** arka. Bu bölüm, istemcinin kablolarını bağlamak, iki işaretçiyi okumak ve atlanan içeriği almak veya teşhis etmek için operatör referansıdır. Her motorun mekaniği yukarıda ele alınmıştır; bu "nasıl çalıştırırım" katmanıdır.

### Taşımalar ve uç noktalar

CCR araçlarını kullanıma sunan MCP sunucusuna üç yoldan ulaşılabilir. Varsayılan URL tabanı `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Taşıma                                    | URL / komut                             | Notlar                                                                                                                                         |
| ----------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Akış yapılabilir HTTP (istemci, önerilir) | `http://localhost:20128/api/mcp/stream` | Mevcut MCP istemcilerinin konuştuğu uç nokta.                                                                                                  |
| Eski SSE singleton                        | `http://localhost:20128/api/mcp/sse`    | Daha eski tekil taşıma. BT** kapatır** yayınlanabilir oturumlar; `streamable-http` istemcilerini `/api/mcp/stream` karşı kullanın, buna değil. |
| stdio                                     | `omniroute --mcp`                       | Süreci başlatan IDE MCP yapılandırması için. `--dev` bayrağı yok; `omniroute --mcp` stdio giriş noktasıdır.                                    |

### Depolama katmanları (yeniden başlatmadan sonra hayatta kalanlar)

CCR bir** iki katmanlı** mağaza, yalnızca bellekte değil:

- **Sıcak bellek içi katman** — blok başına üst sınır 2 MiB, anapara başına 16 MiB, global 64 MiB. Girişler varsayılan olarak 24 saatlik TTL (maksimum 7 gün). Bellekten tam MCP alımı 256 KiB ile sınırlıdır; ranged / grep modları aracılığıyla daha büyük herhangi bir şeye hala ulaşılabilir.
- **Dayanıklı SQLite katmanı** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, varsayılan olarak açık) — bellek içi katmanı destekler, böylece bir blok LRU çıkarma, yeniden başlatma veya başka bir örneğe geri alma inişinden sonra hayatta kalır. Satır bloğun TTL korur, dolayısıyla TTL değerini aşan bir blok her iki katmandan da çıkarılır.

Üç koruma, dayanıklı katman sınırlı — aşağıdaki durumlarda bir bloğun yalnızca bellekte kalmasını sağlar:

1. blok bitti** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. çalışma zamanı bir bulut çalışma zamanıdır (yerel disk yoktur);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Yani "blok ortadan kayboldu" genel bir yeniden başlatma hikayesi değil: Yerel, bulut olmayan bir çalışma zamanındaki bir sub-512 KB bloğu, dayanıklı yazma işleminin başarılı olması koşuluyla, TTL bitene kadar dayanıklı katman aracılığıyla yeniden başlatmadan sağ çıkar. Bu yazma en iyi çabadır ve istek yolundan çıkar: 1000 kalıcı yazma zaten beklemedeyken bırakılır, bir SQLite yazma hatası günlüğe kaydedilir (`[ccr] durable persist failed`) ve yeniden denenmez ve ertelenmiş yazma çalıştırmalarından önceki bir çökme de onu kaybeder. Böyle bir blok yalnızca bellekte kalır ve yeniden başlatmanın ardından kaybolur. Değişken için [Ortam referansına](../reference/ENVIRONMENT.md) bakın.

### İki işaretleyici

| işaretleyici                          | Anlam                                                                                                                                                     | Modelin ne yapması gerektiği                                                                                                                                                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | İçerik adresli olarak büyük bir blok depolandı.                                                                                                           | `omniroute_ccr_retrieve` şu numarayla arayın:** 24-hex karma kelimesi kelimesine kopyalandı** Orijinal metni geri almak için.                                                                                                     |
| `[dedup:ref sha=…]`                   | `session-dedup` aynı oturumun daha önceki bir aşamasında zaten gönderilmiş olan metni atladı. Bu bir** kasıtlı geriye bakma** bir kayıp ya da hata değil. | Yapmak** Olumsuz** herhangi bir aracı arayın ve yapın** Olumsuz** onu "yeniden inşa etmeye" çalışın. Metnin ilk geçtiği yer kanonik kopyadır; mevcut sıra hiçbir zaman yeniden yazılmaz, daha sonraki bir sırada tekilleştirilir. |

`[dedup:ref]` geriye dönük incelemesi kasıtlı bir protokol kararıdır — gönderme öncesi yeniden yapılanma yoktur. Bunu "bu tam metin zaten bu oturumun başlarında telgrafta mevcuttu" olarak değerlendirin.

### Müşteri önkoşulları

- **Anahtar (stdio):** stdio arayan, istek başına kimlik taşımaz, bu nedenle `OMNIROUTE_API_KEY` ile kimlik doğrulaması yapar ( MCP sunucusunun `env` dosyasında ayarlanır). Bu olmadan, arayan kişi anonimdir ve bir anapara gerektiren araçlar bozulabilir.
- **`tools[]` enjeksiyonun önkoşuludur.** CCR alma protokolü talimatı (#8033) enjekte edilir** sadece** isteğin tanıtılan `tools[]` müşterinin gerçekten `omniroute_ccr_retrieve` ulaşabileceğini kanıtladığında. Eşleşme, bir ayırıcıyla (`__`, `.`, `/`, `:`) sınırlanan bir takip eden bölüm eşleşmesidir — hiçbir zaman çıplak bir — alt dizisi değildir, bu nedenle `mcp__gateway__omniroute_ccr_retrieve` gibi ad alanlı bir ad yine de sayılır. Eksik veya eşleşmeyen bir `tools[]` talimatın tasarım gereği enjekte edilmediği anlamına gelir.
- **`codemode:false` (OpenCode istemcileri).** OpenCode varsayılan olarak yalnızca kendi yerel araçlarını modele tanıtan Kod Moduna sahiptir ve** değil** MCP araçlarını yerel `tools[]` listesine yerleştirin. `omniroute_ccr_*` araçlarının tanıtılması için MCP sunucu girişinde `codemode: false` ayarlayın. Bu bir** müşteri** ayar, OmniRoute ayarı değil. OpenCode bir aracı `<server>_<tool>` adlandırır, dolayısıyla `omniroute` adlı bir sunucu `omniroute_omniroute_ccr_retrieve` kullanıma sunar; `_` eşleşen ayırıcılardan biridir, dolayısıyla bir istek bir CCR işaretçisi taşıdığında CCR talimatı bu ad altında enjekte edilir.
- **Müdürler.** Depolama ve alma, kimliği doğrulanmış prensip başına ( API anahtarı başına) izole edilmiştir. Bir anahtar yalnızca kendi bloklarını görür.

### Araç başına kapsamlar

Kapsam yaptırımı, dar kapsamlı HTTP/SSE arayanları için her zaman açıktır. `omniroute_` CCR araçları şunları gerektirir:

| Alet                     | Kapsam              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Eksik bir kapsam şunu döndürür:**MCP aracı hatası sonucu** (`isError: true`, HTTP 403 — değil, `403 LOCAL_ONLY` ayrı bir geridöngü rota koruma kimlik doğrulamasıdır): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimal bir uzaktan anahtar, `mcp:connect` (yalnızca yerel `/api/mcp/` ayrıştırılmasına izin verir) artı ihtiyaç duyduğu belirli read/write kapsamını tutabilir.

### Müşteri matrisi

| Müşteri        | Taşıma                                    | Kullanılacak yapılandırma                                                                                                                                                                                                                        | `tools[]` reklamı yapıldı mı? (→ CCR talimatı enjekte edildi)                                                                                                                                    |
| -------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Claude Kodu    | yayınlanabilir-http                       | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                | Evet — MCP özellikli; enjekte edildi.                                                                                                                                                            |
| Cursor / Cline | `stdio`** veya** `streamable-http`        | stdio: `env` `OMNIROUTE_API_KEY` ile `omniroute --mcp` ; veya `http://localhost:20128/api/mcp/stream` işaret eden uzak bir MCP girişi (bkz. [Kurulum Kılavuzu → MCP İstemci Yapılandırması](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Evet — `omniroute_ccr_*` araçlarının reklamını yapıyor.                                                                                                                                          |
| OpenCode       | yayınlanabilir-http                       | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream` artı `codemode: false`                                                                                                                                                  | Yalnızca `codemode: false` ile reklamı yapılan araçlar; daha sonra `omniroute_omniroute_ccr_retrieve` olarak adlandırılarak enjekte edilir (bkz. [Müşteri önkoşulları](#client-prerequisites) ). |
| OpenAI uyumlu  | OpenAI uyumlu HTTP (sohbet tamamlamaları) | OpenAI uyumlu uç noktaya karşı standart sohbet tamamlama istemcisi                                                                                                                                                                               | **Asla** — Düz bir OpenAI uyumlu arayana asla aracı çağırması söylenmez ve talimat enjekte edilmez.                                                                                              |

### Alma sınırları ve sayfalandırma

MCP aracı metni sonuçları `mcpAccessibility.maxTextChars` (varsayılan `50000`) çevresinde kırpılır. Bir bloğun `full` alımı 256 KiB — ile sınırlıdır** sınırsız tam alma yoktur** . Bir bloğun `chars=N` büyük olduğunda, tamamını çekmek yerine onu sayfalayın:

- Temel kural:**`chars > 40000` → `mode` kullanın** , asla tamamen dolu değil.
- `mode:"grep"` — regex `pattern` satır satır eşleşti, 1.000'e kadar eşleşen satır (`unique: true` damla tekrarları), "ihtiyacım olan tek satırı bul" için en ucuzu.
- `mode:"lines"` — 1 dizinli bir satır aralığı; hem `start` hem de `end` ihtiyacı var.
- `mode:"head"` / `mode:"tail"` — first/last `n` satırları.
- `mode:"stats"` — gövde olmadan satır, karakter ve bayt sayıları.

Her şeyi bir kerede istemek yerine sayfalar halinde uzun bir blok yürümek için `start`/`end` ile `mode:"lines"` kullanın.

### Araç adlandırma

Geri alma aracı şu anda `omniroute_ccr_retrieve` olarak adlandırılıyor ( `omniroute_` öneki, sunucular arası ad çakışmaları için tarihli bir geçici çözümdür). Daha temiz bir sınırlı son ek aracı adı ve dizenin ortasında kesilmiş MCP JSON sonuçları için bir düzeltme, yukarı akış takipleri olarak izlenir; bu sayfa yalnızca geçerli, sevk edilen davranışı belgelemektedir.

### Oturum yaşam döngüsü

Yayınlanabilir HTTP oturumları boşta kalır ve sunucu bunları toplar; boşta kalma penceresi `OMNIROUTE_MCP_SESSION_IDLE_MS` tarafından ayarlanır (varsayılan 5 dakika; sabit kodlanmış bir değer değil, isimle başvurulur, bu nedenle bu sayfa değiştiğinde kaymaz). Boşta toplanan bir oturumun belirtisi, `Unknown Mcp-Session-Id` — ile birlikte bir HTTP 404'tür, bunun çaresi oturumu yeniden bağlamak veya yeniden başlatmaktır,** Olumsuz** Bir anahtarı döndürmek, kapsamı değiştirmek veya bir aracı yeniden adlandırmak için.

## API Yüzeyi

| Rota                                   | Amaç                                                                   |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `/api/settings/compression`            | Genel sıkıştırma ayarları (`mcpAccessibility` yapılandırmasını içerir) |
| `/api/compression/preview`             | Herhangi bir sıkıştırma modunu önizleme                                |
| `/api/compression/language-packs`      | Kullanılabilir Caveman dil paketlerini listeleme                       |
| `/api/context/caveman/config`          | Caveman ayarları için takma ad                                         |
| `/api/context/rtk/config`              | RTK varsayılanları ve ayarları                                         |
| `/api/context/rtk/filters`             | RTK filtre kataloğu                                                    |
| `/api/context/rtk/test`                | RTK önizleme/test uç noktası                                           |
| `/api/context/rtk/raw-output/[id]`     | Kimliği doğrulanmış, hassas bilgileri gizlenmiş ham çıktı kurtarma     |
| `/api/context/combos`                  | Sıkıştırma kombinasyonu CRUD işlemleri                                 |
| `/api/context/combos/[id]/assignments` | Yönlendirme kombinasyonu ataması CRUD işlemleri                        |
| `/api/context/analytics`               | Sıkıştırma analizleri için takma ad                                    |

Yönetim rotaları, yönetim kimlik doğrulaması veya API anahtarı politikası denetimleri gerektirir.

## MCP Araçları

Sıkıştırma, beş MCP aracı sunar:

| Araç                                | Kapsam              | Amaç                                        |
| ----------------------------------- | ------------------- | ------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Ayarlar, analizler, önbellek istatistikleri |
| `omniroute_compression_configure`   | `write:compression` | Genel ayarları güncelleme                   |
| `omniroute_set_compression_engine`  | `write:compression` | Modu ve isteğe bağlı işlem hattını ayarlama |
| `omniroute_list_compression_combos` | `read:compression`  | Sıkıştırma kombinasyonlarını listeleme      |
| `omniroute_compression_combo_stats` | `read:compression`  | Kombinasyon/motor analizlerini okuma        |

## Kapsam ve hariç tutmalar

**Yerleştirmeler hiçbir zaman sıkıştırılmaz.** `open-sse/handlers/embeddings.ts` hiçbir
sıkıştırma motorunu çağırmaz — istek/yanıt gövdeleri değiştirilmeden doğrudan yürütücüye
iletilir. Bu, şu anda yapısaldır (yerleştirmeler ve sohbet tamamlamaları birbirinden ayrı
işleyicilerdir), çalışma zamanı denetimi değildir; ancak bu, #8034 kapsamındaki vektör bozulması
endişesinin yerleştirme yolunda herhangi bir etki alanı olmadığı anlamına gelir.

**Model/uç nokta başına hariç tutma filtresi (#8034).** Sohbet tamamlamaları için bir operatör,
hiçbir zaman sıkıştırılmaması gereken model kimliklerini / `provider/model` hedeflerini
belirtebilir — bu, sıkıştırmanın daha sonra yerleştirmelere komşu bir yola daha yakın biçimde
bağlanması durumunda yararlı bir koruma önlemidir ve tam bayt düzeyindeki istemi önemli olan
her model için genel olarak kullanışlıdır (deterministik değerlendirmeler, önbelleğe duyarlı
önekler vb.).

- Ayarlar alanı: genel sıkıştırma yapılandırmasında `exclusions?: string[]`
  (`GET`/`PUT /api/settings/compression`); mevcut `key_value` sıkıştırma ad alanı
  (`src/lib/db/compression.ts`) aracılığıyla kalıcılaştırılır — yeni tablo gerekmez.
- Pano sekmesi: **Pano → Sıkıştırma → Hariç Tutmalar**
  (`/dashboard/compression/exclusions`).
- Desen sözdizimi: `*` tek joker karakterdir. Bir desendeki diğer tüm düzenli ifade meta
  karakterleri eşleştirmeden önce kaçışlı hâle getirilir; dolayısıyla `gpt-5.6` yalnızca
  değişmez dizeyle eşleşir, hiçbir zaman `gpt-5x6` ile eşleşmez (ReDoS açısından güvenli,
  sınırlandırılmış, iç içe niceleyici içermez). Desenler, hem çıplak model kimliğine hem de
  `provider/model` bileşik değerine karşı büyük/küçük harfe duyarsız biçimde eşleştirilir —
  `gpt-5-6`, `openai/gpt-5-6` ve `openai/*` seçeneklerinin tümü çalışır; tek başına `*` ise
  her modeli hariç tutar.
- Eşleştirme: `open-sse/services/compression/exclusions.ts` içindeki
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`. `chatCore.ts`, hariç tutulan
  hedefi sıkıştırma ayarlarını çözümledikten hemen sonra, **herhangi bir motor çalışmadan önce**
  denetler ve eşleşmeyi, sıkıştırmanın genel olarak devre dışı bırakılmasıyla tamamen aynı
  şekilde ele alır — istek gövdesinin bayt düzeyinde özdeş olduğu kanıtlanabilir. Atlama,
  analizlerde görünürlük sağlamak için `writeCompressionSkip(..., "excluded")` aracılığıyla
  kaydedilir.
- Varsayılan (boş/mevcut olmayan liste): #8034 öncesi davranışla aynıdır — hiçbir şey hariç tutulmaz.

## Bilinen sınırlamalar

- **LLMLingua-2 (SLM), isteğe bağlı bağımlılıkların aynı konumda bulunmasını gerektirir.** Worker, üretim derlemesinde yalnızca `@atjsh/llmlingua-2` ve eş bağımlılıkları `dist/node_modules` içine aynı konumda yerleştirildiğinde çalışır (bkz. `scripts/build/colocateOptionals.mjs`, #4286). Bunlar olmadan motor, hata durumunda açık davranır (özgün metni döndürür). Worker çözümlemesi artık `import.meta.url` öğesine bağlı değildir (bağımsız pakette çalışmaz) — çalışma zamanı cwd / `argv[1]` temel alınır.
- **Caveman `de` / `fr` / `ja` dil paketleri kısmidir.** Bu paketler `context` + `filler` + `structural` kurallarını içerir ancak `dedup` / `ultra` paketlerini içermez; bu nedenle söz konusu dillerde `ultra` yoğunluğu `full` yoğunluğundan daha güçlü değildir (yalnızca kendi kurallarını kullanırlar — yabancı metinleri bozabilecek İngilizce `dedup`/`ultra` kurallarına örtük geri dönüş yoktur). `en` / `es` / `id` / `pt-BR` paketleri eksiksizdir. Kısmi paketler için `dedup.json` + `ultra.json` katkıları memnuniyetle karşılanır.
- **Yığınlanmış telemetri yalnızca sıkıştırma gerçekleştiren motorları listeler.** Motoru çalışmış ancak %0 tasarruf sağlamış bir yığınlanmış işlem hattı adımı `stats:null` döndürür ve bu nedenle `engineBreakdown` içinde görünmez — atlanmış bir adımdan ayırt edilemez. “Çalıştı, %0” ile “atlandı” durumlarını birbirinden ayırmak, döküm modelinde değişiklik gerektireceğinden ertelenmiştir.

## Doğrulama

Bu alan için odaklanmış kapılar şunlardır:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
