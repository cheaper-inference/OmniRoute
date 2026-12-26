# 🗜️ Prompt Compression Guide — OmniRoute (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Uygun bağlamda otomatik olarak %15-95 tasarruf edin. Hızlı bir genel bakış için [README Sıkıştırma bölümüne](../README.md#%EF%B8%8F-prompt-compression--save-15-95-eligible-tokens-automatically) bakın.

## Genel Bakış

OmniRoute, istekler üst sağlayıcılara ulaşmadan önce **proaktif olarak** çalışan modüler bir istem sıkıştırma işlem hattı uygular. Bu, token tasarrufunun şeffaf biçimde gerçekleştiği anlamına gelir — iş akışınızda herhangi bir değişiklik yapmanız gerekmez.

```
İstemci İsteği
  → Sıkıştırma Stratejisi Seçici
    → Kombinasyon geçersiz kılması? → Kombinasyon ayarını kullan
    → Otomatik tetikleme eşiği? → Otomatik modu kullan
    → Varsayılan mod? → Genel ayarı kullan
    → Kapalı? → Sıkıştırmayı atla
  → Seçilen Sıkıştırma Modu
    → Kapalı: Sıkıştırma yok
    → Hafif: Güvenli boşluk/biçimlendirme temizliği (~%15)
    → Standart: Mağara adamı tarzında dolgu ifadelerini kaldırma (~%30)
    → Agresif: Geçmiş yaşlandırma + özetleme (~%50)
    → Ultra: Sezgisel budama + kod bloklarını inceltme (~%75)
    → RTK: Komutları dikkate alan terminal/araç çıktısı filtreleme (üst sağlayıcı tarafında %60-90 aralığı)
    → Yığın: Sıralı çok motorlu işlem hattı, genellikle RTK ve ardından Caveman (uygun içerikte %78-95 aralığı)
  → Sıkıştırılmış İstek → Sağlayıcı
```

---

## Sıkıştırma Modları

### Kapalı

Sıkıştırma uygulanmaz. Tüm iletiler değişmeden aktarılır.

### Lite Modu (~%15 tasarruf, <1 ms gecikme)

En güvenli mod — biçimlendirme temizliği. Araç sonuçlarının kesilmesi kayıplı olduğundan, varsayılan
yol (`allow-lossy`, `engine:lite` veya adlandırılmış birleşim için açık izin verilmediğinde)
`compressToolResults: false` ile lite modunu çalıştırır: önceki araç sonuçları sağlayıcıya değişmeden
ulaşır.

| Technique                | Description                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Ardışık boş satırları ve satır sonlarındaki boşlukları birleştirir                                      |
| `dedupSystemPrompt`      | Yinelenen sistem iletilerini kaldırır                                                                   |
| `compressToolResults`    | Önceki araç sonuçlarını lite sınırına kadar keser (kayıplıdır: yalnızca istekle açık izin verildiğinde) |
| `removeRedundantContent` | Yinelenen talimatları temizler                                                                          |
| `replaceImageUrls`       | Base64 görüntü veri URI'lerini kısaltır                                                                 |

**Şunlar için idealdir:** Her zaman açık kullanım, güvenlik açısından kritik iş akışları.

### Standard Modu (~%30 tasarruf)

Anlamı korurken dolgu sözcüklerini ve gereksiz uzun ifadeleri kaldıran [Caveman](https://github.com/JuliusBrussee/caveman)'den esinlenilmiştir:

- Dolgu sözcüklerini kaldırır ("please", "I think", "basically", "actually")
- Gereksiz uzun ifadeleri kısaltır ("in order to" → "to", "as a result of" → "because")
- Kibar ihtiyat ifadelerini temizler ("Would you mind...", "If you could possibly...")
- Kodlama istemleri için ayarlanmış 30'dan fazla normal ifade kuralı

**Şunlar için idealdir:** Günlük kodlama iş akışları, maliyete duyarlı ekipler.

### Aggressive Modu (~%50 tasarruf)

Uzun oturumlar için akıllı geçmiş yönetimi:

- **İleti Eskitme** — eski iletiler giderek daha fazla sıkıştırılır
- **Araç Sonucu Sıkıştırma** — uzun araç çıktıları kesilir veya atlanır (ilk/son satırlar,
  eşleşen satır filtreleme, JSON anahtarı sıkıştırma)
- **Yapısal Bütünlük Korumaları** — `tool_use` + `tool_result` çiftlerinin tutarlı kalmasını sağlar
- **Bağlam Penceresi Farkındalığı** — model başına belirlenen belirteç sınırlarına uyar

**Şunlar için idealdir:** Uzun hata ayıklama oturumları, büyük kod tabanları.

### Ultra Modu (~%75 tasarruf)

Belirteç açısından kritik senaryolar için maksimum sıkıştırma:

- **Sezgisel Budama** — metin içeriklerini puana dayalı olarak budar
- **Yapıyı Koruma** — çitli kod blokları, satır içi kod, URL'ler ve tanımlayıcılar mezar taşlarıyla işaretlenir ve
  aynen yeniden birleştirilir; hiçbir zaman budanmaz
- **İsteğe Bağlı SLM Katmanı** — yapılandırıldığında küçük bir yerel model budama işlemini iyileştirebilir
- Aggressive modundan bağımsızdır: ileti eskitme, araç sonucu sıkıştırma
  veya yedek özetleyiciyi çalıştırmaz (yalnızca SLM katmanı hatası, yedek geçişi aggressive üzerinden yönlendirebilir)

**Şunlar için idealdir:** Bağlam sınırlarına tekrar tekrar ulaştığınızda.

### RTK Modu (yukarı akış aralığında %60-90)

RTK modu, kodlama aracısı oturumlarında görülen ayrıntılı araç çıktıları için optimize edilmiştir:

- `git status`, `git diff`, `git log`, test çalıştırıcıları,
  TypeScript/Vite/Webpack derlemeleri, ESLint/Biome/Prettier, npm denetimleri/kurulumları, Docker günlükleri, altyapı
  çıktıları ve genel kabuk çıktısı gibi komut/çıktı sınıflarını algılar
- `open-sse/services/compression/engines/rtk/filters/` konumundaki JSON filtre paketlerini uygular
- Proje veya genel `filters.toml` dosyalarından RTK TOML şema v1 filtrelerini içe aktarır; satır içi test
  doğrulaması ve proje dosyaları için güven denetimi uygular
- Satır içi doğrulama örnekleriyle birlikte 56 yerleşik filtre sunar
- ANSI denetim dizilerini, ilerleme çubuklarını, yinelenen satırları ve eyleme dönük olmayan gürültüyü kaldırır
- Hataları, error'ları, uyarıları, değiştirilen dosyaları, özetleri ve uzun çıktıların son kısmını korur
- Güven denetimli proje filtrelerini, genel filtreleri ve isteğe bağlı maskelenmiş ham çıktı kurtarmayı destekler

**Şunlar için idealdir:** Kabuk, derleme, test, git, grep ve dosya çıktısı dökümleri içeren aracı oturumları.

### Yığılmış Mod (%78-95 uygun aralık)

Yığılmış mod, birden fazla sıkıştırma motorunu belir deterministik bir sırayla çalıştırır. Varsayılan işlem hattı:

```txt
RTK -> Caveman
```

Bu sıra, önce terminal/araç çıktısını derli toplu hâle getirir, ardından kalan doğal dil istemine Caveman anlamsal
yoğunlaştırmasını uygular. Yığılmış işlem hatları genel olarak veya yönlendirme birleşimlerine
atanan sıkıştırma birleşimleri aracılığıyla yapılandırılabilir.

**Şunlar için idealdir:** Büyük araç günlükleri ile insan talimatlarını veya asistan özetlerini içeren karma bağlam.

## Upstream Tasarruf Hesaplaması

OmniRoute, sıkıştırma tasarruflarını iki kaynağa dayanarak belgeler: upstream proje kıyaslamaları ve
OmniRoute'un kendi motor bileşimi.

| Kaynak  | Burada kullanılan upstream README değeri                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Caveman | `~75%` daha az çıktı token'ı, kıyaslamalarda ortalama `65%` çıktı tasarrufu, `22-87%` aralığı ve `~46%` girdi sıkıştırma aracı |
| RTK     | Komut çıktısında `60-90%` tasarruf; örnek oturumda `~118,000 -> ~23,900` token veya `79.7%` tasarruf (`~80%`)                  |

Çakışan araç/bağlam yükleri için varsayılan OmniRoute kombinasyonu motorları üst üste uygular:

```txt
RTK -> Caveman
```

Birleşik tasarruflar toplamsal değil, çarpımsaldır:

```txt
birleşik = 1 - (1 - RTK tasarrufu) * (1 - Caveman girdi tasarrufu)
ortalama = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
aralık   = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Bu `78-95%` değeri, hem RTK hem de Caveman aynı girdi/bağlam yükünü azaltabildiğinde geçerlidir.
Caveman yanıt çıktısı modu ayrıdır: etkinleştirildiğinde Caveman'ın kendi çıktı tasarruflarını kullanın
(`65%` ortalama, `~75%` öne çıkan değer, `22-87%` aralığı). Toplam faturalandırma tasarrufları,
istem/çıktı dağılımınıza bağlıdır.

### "Uygun" aslında ne anlama gelir?

Öne çıkarılan %15-95 aralığı gerçektir, ancak yalnızca **gereksiz tekrarlı veya ayrıntılı** içerikler
için geçerlidir — yinelenen hata satırları, aynı uyarıyı tekrar tekrar yazdıran bir derleme günlüğü,
aşırı büyük bir `grep`/dosya okuma dökümü. Bu, her isteğin bu kadar tasarruf sağlayacağı anlamına
**gelmez**.

Deneysel olarak doğrulanmıştır (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`):
300 aynı hata satırı içeren Anthropic biçimindeki bir `tool_result` bloğu üzerinde gerçekleştirilen
bir `stacked` (RTK + Caveman) çalıştırması, **%95.93 token tasarrufu / %96.26 karakter tasarrufu**
sağladı — bu değer doğrudan belirtilen aralığın içindedir. Ancak aynı işlem hattı normal, tekrarsız
araç çıktısı (temiz bir `grep` eşleşme listesi, kısa bir dosya okuması, sıradan konuşma metni)
üzerinde çalıştırıldığında, kaldırılabilecek tekrarlı bir şey olmadığı ve `validateCompression()`
(`validation.ts`) kod bloklarını, URL'leri, başlıkları, sürümleri veya TAMAMI-BÜYÜK-HARF sabit
tanımlayıcılarını kaldıracak ya da değiştirecek bir yeniden yazımın gönderilmesine izin vermediği
için doğru şekilde **sıfıra yakın tasarruf** sağlar.

Bu bir hata değil; beklenen ve güvenli bir davranıştır: çoğunlukla temiz dosyaları okuyan/grep ile
arayan bir kodlama oturumu, sıkıştırma tamamen etkin olsa bile sınırlı toplam tasarruf görürken,
başarısız bir döngüyle veya çok fazla çıktı üreten bir linter ile karşılaşan bir oturum, bu trafikte
%78-95 aralığının tamamını görecektir. Tek bir oturumdaki düşük toplam tasarruf yüzdesini,
sıkıştırmanın yanlış yapılandırıldığına kanıt olarak kullanmayın — önce temel araç çıktısının
gerçekten tekrarlı olup olmadığını kontrol edin.

---

## Token Tasarrufu Görselleştirmesi

```
Sıkıştırma olmadan:  LLM'ye 47K token gönderilir
Lite ile:            40K token gönderilir          (%15 tasarruf — güvenli, her zaman etkin)
Standard ile:        33K token gönderilir          (%30 tasarruf — caveman-speak kuralları)
Aggressive ile:      24K token gönderilir          (%50 tasarruf — yaşlandırma + özetleme)
Ultra ile:           12K token gönderilir          (%75 tasarruf — sezgisel budama)
RTK ile:             19K-5K token gönderilir       (komut/araç çıktısında %60-90 tasarruf)
Stacked ile:         10K-2.5K token gönderilir     (uygun RTK+Caveman içeriğinde %78-95 aralığı)
```

---

## Yapılandırma

### Kontrol Paneli

`Dashboard → Context & Cache` bölümüne gidin:

- **Caveman** — mod seçimi, dil paketleri, önizleme ve genel varsayılanlar
- **RTK** — komut filtresi önizlemesi, RTK güvenlik ayarları ve filtre kataloğu
- **Compression Combos** — yönlendirme kombinasyonlarına atanan adlandırılmış motor işlem hatları
- **Auto-Trigger Threshold** — belirteç sayısı eşiği aştığında sıkıştırmayı otomatik olarak etkinleştirir

### Kombinasyon Başına Geçersiz Kılma

`Dashboard → Context & Cache → Compression Combos` bölümünde bir yönlendirme
kombinasyonuna bir sıkıştırma kombinasyonu atayın:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Bu, ücretli aboneliklerde lite modunu korurken ücretsiz/kodlama sağlayıcılarında yığınlanmış
sıkıştırmayı kullanmanızı sağlar.

Bu "Per-Combo Override" ataması, **routing-combo compression
mode** geçersiz kılmasından (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — alanın
şeması ayrıca `rtk`, `stacked` ve `omniglyph` değerlerini de kabul eder) farklı bir denetimdir; bu
geçersiz kılma, adlandırılmış bir compression-combo işlem hattı seçmez; yalnızca
`resolveCompressionPlan` tarafından kullanılan `compressionMode` alanını ayarlar. Bu ayar, kombinasyon
kartında (`Dashboard → Combos`) veya #6760'dan itibaren
`Dashboard → Context & Cache → Compression Combos` bölümündeki "Assign to routing" listesinde,
yukarıda belgelenen işlem hattı atama onay kutusunun hemen yanında, yönlendirme kombinasyonu başına
ayarlanabilir. Her iki arayüz de aynı `PUT /api/combos/{id}` uç noktası üzerinden kalıcı hâle
getirilir.

### İstek Başına Geçersiz Kılma

Tek bir istek için sıkıştırma planını geçersiz kılmak üzere `x-omniroute-compression` istek
başlığını gönderin. Bu başlık en yüksek önceliğe sahiptir — yönlendirme kombinasyonu geçersiz
kılmasını, etkin profili, otomatik tetiklemeyi ve paneldeki Default değerini geçersiz kılar. Bilinmeyen
değerler yok sayılır (istek hiçbir zaman reddedilmez) ve genel ana anahtar her şeyi kontrol etmeye
devam eder: sıkıştırma genel olarak kapalıyken başlık bunu etkinleştiremez. Değerler:

| Değer         | Etki                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `off`         | Bu istek için sıkıştırma uygulanmaz.                                                                                    |
| `default`     | Panelden türetilen Default profili (etkin profili yok sayar). Kayıplı motorlar kapalı bırakılır.                        |
| `safe`        | Başlık hiç gönderilmemiş gibi aynı davranır.                                                                            |
| `allow-lossy` | Özetler, ilgi filtreleri ve stil yeniden yazımları dâhil olmak üzere bu isteğin operatör planını korur.                 |
| `engine:<id>` | Etkinleştirildiğinde tek bir motor; örneğin `engine:rtk`. Bu, ilgili motor için istek başına etkinleştirme seçeneğidir. |
| `<combo>`     | Önce ada (büyük/küçük harfe duyarsız), ardından kimliğe göre eşleştirilen adlandırılmış bir kombinasyon.                |

`allow-lossy`, `engine:<id>` veya adlandırılmış bir kombinasyon olmadan kayıplı motorlar uygulanmaz. Kayıplı bir
Default, otomatik tetikleme veya yönlendirme geçersiz kılması alt seviyeye indirildiğinde OmniRoute,
yapılandırılmış yığın işlem hattındaki tanınan kayıpsız adımları yapılandırılmış sırada korur.
Yalnızca yapılandırılmış hiçbir kayıpsız adım kalmadığında `session-dedup → lite` değerine geri
döner.

Ayarlar panelinin **Effective pipeline** önizlemesi, normal kalıcı planı gösterir. Bir otomatik
tetikleme çalışabildiğinde aynı önizleme, koşullu etkin işlem hattını da gösterir; böylece panel ile
başlıksız çalışma zamanı çözümlemesi eş zamanlı kalır.

Uygulanan plan, `X-OmniRoute-Compression: <mode>; source=<source>` yanıt başlığında geri döndürülür;
buradaki `<source>` değerlerinden biri `request-header`, `routing-override`, `active-profile`,
`auto-trigger`, `default` veya `off` olur.

### API

```bash
# Sıkıştırma ayarlarını al
curl http://localhost:20128/api/settings/compression

# Sıkıştırma ayarlarını güncelle
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"defaultMode":"stacked","autoTriggerMode":"stacked","autoTriggerTokens":32000}'

# Belirli bir RTK/stacked yükünü önizle
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# RTK filtre paketlerini listele
curl http://localhost:20128/api/context/rtk/filters

# İsteğe bağlı komut meta verileriyle RTK'yı doğrudan test et
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Neler Korunur

Sıkıştırma motoru **her zaman şunları korur:**

- ✅ Kod blokları (çitle çevrili ve satır içi)
- ✅ URL'ler ve dosya yolları
- ✅ JSON yapıları ve yapılandırılmış veriler
- ✅ Tanımlayıcılar ve korunan teknik belirteçler
- ✅ Matematiksel ifadeler
- ✅ Araç/fonksiyon çağrısı tanımları
- ✅ Sistem istemleri (lite modunda)

RTK ham çıktı kurtarma özelliği; herhangi bir şey kalıcı olarak saklanmadan önce yaygın API anahtarlarını, bearer belirteçlerini, Slack belirteçlerini, AWS erişim anahtarlarını, parolaları, belirteçleri ve gizli bilgileri sansürler.

---

## Sıkıştırma İstatistikleri

Sıkıştırılan her istek, sunucu günlüklerinde istatistikler içerir:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Aşama Yol Haritası

| Aşama    | Modlar                                                                                                                                                                | Durum         |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Aşama 1  | Kapalı, Lite                                                                                                                                                          | ✅ Yayınlandı |
| Aşama 2  | Standard, Aggressive, Ultra                                                                                                                                           | ✅ Yayınlandı |
| Aşama 3  | RTK, Stacked, Sıkıştırma Kombinasyonları                                                                                                                              | ✅ Yayınlandı |
| Aşama 4  | Çıktı Stilleri, SLM katmanlı Ultra, değerlendirme düzeneği                                                                                                            | ✅ Yayınlandı |
| Aşama 4C | Uyarlanabilir bağlam bütçesi ("kadran") — hesaplama motoru + API (`PUT /api/settings/compression` üzerinde `contextBudget`) + kontrol paneli mod/politika denetimleri | ✅ Yayınlandı |

---

## Teşekkürler

Standard modu sıkıştırma kuralları, **[JuliusBrussee](https://github.com/JuliusBrussee)** tarafından geliştirilen **[Caveman](https://github.com/JuliusBrussee/caveman)** (⭐ 51K+) projesinden esinlenmiştir — viral olan "az belirteç iş görüyorsa neden çok belirteç kullanılsın" projesi. Caveman; `~75%` daha az çıktı belirteci, kıyaslamalarda ortalama `65%` çıktı tasarrufu, `22-87%` çıktı aralığı ve `~46%` giriş sıkıştırma aracı bildirmektedir.

RTK modu, **[RTK AI](https://github.com/rtk-ai)** tarafından geliştirilen **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** projesinden esinlenmiştir — terminal, derleme, test, git ve araç çıktısı filtreleme için yüksek performanslı komut çıktısı sıkıştırma projesi. RTK, README örnek oturumunda `~80%` tasarruf göstererek `60-90%` tasarruf bildirmektedir.

---

## Gelişmiş Sıkıştırma Sistemleri

Yukarıda açıklanan 7 modun ötesinde (kaynak aynı zamanda bu kılavuzun kapsamadığı `codex-responses` ve `omniglyph` modlarını da kabul eder), aşağıdaki bölümler bu modların içinde veya yanında çalışan özellikleri kapsar: Araç Sonucu Sıkıştırma ve Aşamalı Yaşlandırma, agresif motorun 1. ve 2. adımlarıdır (Agresif mod ve yığılmış bir ardışık düzenin `aggressive` adımı), Yığılmış İşlem Hattı Yığınlanmış modun nasıl çalıştığını gösterir, Önbelleğe Duyarlı Sıkıştırma `aggressive` ve `ultra` `standard` düşürür sıkıştırma açıkken sağlayıcıları önbelleğe almak için ve Caveman Çıkış Modu ve Çıkış Stilleri isteğe bağlı sistem istemi talimatlarıdır, varsayılan olarak kapalıdır ve isteği sıkıştırmak yerine modelin çıkışını şekillendirir.

### Önbelleğe Duyarlı Sıkıştırma

Bazı sağlayıcılar (hızlı önbelleğe alma özelliğine sahip Anthropic gibi) desteği sağlar** istemi önbelleğe alma** Bu da maliyetleri ve gecikmeyi azaltmak için istemin bazı bölümlerini önbelleğe almalarına olanak tanır. Önbelleğe alma etkinleştirildiğinde, agresif sıkıştırma aslında** acıtmak** çünkü önbelleğe alınmış belirteçleri değiştirerek önbelleği geçersiz kılar.

`cachingAware.ts` modülü bunu şu şekilde çözer:** önbelleğe alma bağlamını algılama** Ve** sıkıştırma stratejisini ayarlama** buna göre.

#### Nasıl çalışır?

1. **Önbelleğe alma bağlamını algıla** — `cache_control` işaretçileri için istek gövdesini tarar
2. **Önbelleğe alma sağlayıcılarını tanımlama** — Hedef sağlayıcının önbelleğe almayı destekleyip desteklemediğini kontrol eder
3. **Stratejiyi ayarlayın** — Sağlayıcıları önbelleğe almak için `aggressive`/`ultra` sürümünü `standard` düşürür
4. **Sistem istemini atla** — Sistem istemleri genellikle önbelleğe alınır, bu nedenle bunları sıkıştırmayın

Strateji yardımcısı aynı zamanda bir `deterministicOnly` bayrağı döndürür, ancak plan oluşturucu yalnızca — stratejisini tüketir ve bugün aşağı yöndeki hiçbir şey bayrağı okumaz.

#### Kod örneği

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Ne zaman kullanılmalı

Önbelleğe duyarlı sıkıştırma** her zaman açık** — yapılandırmaya gerek yok. Sıkıştırma açık olduğunda ve hedef sağlayıcı hızlı önbelleğe almayı desteklediğinde devreye girer (Anthropic, OpenAI, vb.); açık `cache_control` işaretleyicileri gerekli değildir — yalnızca bir önbellekleme sağlayıcısı sürüm düşürmeyi tetikler ve işaretleyiciler tek başına asla tetiklemez (işaretçi tespiti, strateji kararını değil, önbellek telemetrisini besler).

OpenRouter yalnızca `anthropic/*` modelleri için bir önbellek sağlayıcısı olarak sayılır: Claude Kod istekleri, `cache_control` kesme noktalarını (en fazla 4) korur ve koruma, öneki korurken diğer tüm OpenRouter aileleri (`openai/`, `google/`, `qwen/`, …) korumasız ve korumasız kalır.

#### Önek kararlılığı (dönen kesme noktaları)

Sağlayıcı, önbelleğe alınmış bir öneki içeriğe göre eşleştirir; kesme noktasının — bulunduğu yere göre değil, hangi önekin önbelleğe alınacağına kesme noktası karar verir** hiç** . Bir istemci her dönüşte kesme noktasını taşıdığında (Claude Kodu sondan ikinci mesajı işaretler), işaretli bir blokta farklı davranan bir dönüşüm, işaretçi ilerledikçe ilk mesajları değişen bir gövde üretir. Sağlayıcı daha sonra yalnızca — (genellikle sistem istemi — eşleşen son kesme noktasına kadar eşleşir ve ondan sonraki her şeyi yeniden faturalandırır.

Compression therefore has to stay a **pure function of the content**: `cache_control` is metadata that is carried through untouched, never a reason to skip a block. That rule binds the per-message engines; `session-dedup` (content already sent this session), `read-lifecycle` (only after a later read/write touches the same path) and progressive aging (turn distance) are not functions of the message alone, which is why those ids are outside the deterministic memo whitelist (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` compresses a marked `tool_result` exactly like an unmarked one for this reason (regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), and the live zone (`liveZone.ts`) enforces the same rule one level up by reusing a frozen, byte-stable prefix and overlaying only the current request's markers.

### İlerleyen Yaşlanma

Uzun konuşmalar birçok mesaj dönüşünü biriktirir, ancak daha eski dönüşler daha az alakalı hale gelir. `progressiveAging.ts` modülü** mesajları dönüş mesafesine göre azaltır** (konuşmanın sonundan itibaren ölçülen mesafe). Gönderilen varsayılanlarla (`verbatim: 2, light: 2, moderate: 3`):

- **Son 2 dönüş ( ≤ 2 mesafesi)** : Kelimesi kelimesine tutuldu
- **Mesafe 3** : Mağara adamı sıkıştırması (dolgu maddesinin çıkarılması)
- **Mesafe 4 +** : Asistan mesajları özetlendi; kullanıcı mesajları ilk satıra indirildi ve maksimum 120 karakter; diğer rollere dokunulmadı. Sistem uyarıları, eski mesajlar ve en son kullanıcı mesajları, mesafeye bakılmaksızın her zaman kelimesi kelimesine saklanır. Hiçbir şey doğrudan düşürülmez ve `light` bandına gönderilen varsayılan ayarlarla erişilemez (`light` eşittir `verbatim`).

#### Kod örneği

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Ne zaman kullanılmalı

Progresif yaşlanma** her zaman açık** `aggressive` modu — için `compressAggressive()` 2. adımıdır. Ultra mod çalıştırmıyor. Özellikle aşağıdakiler için etkilidir:

- Uzun süren kodlama oturumları
- Çok günlü görüşmeler
- Birçok araç çağrısı içeren aracı iş akışları

### Mağara Adamı Çıkış Modu

Mağara adamı çıkış modu eklendi** sistem istemi talimatları** modelin kendisinden kısa çıktı ister — `lite` seviyesi tam cümleleri tutan kısa yanıtlar ister, `full` ondan "akıllı mağara adamı gibi kısa yanıt vermesini" ister ve `ultra` telgraf çıktısı ister; talimatlar sadece sorar, bunu garanti edemezler. İstekler bunları `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) aracılığıyla alır: `open-sse/handlers/chatCore.ts` ilk önce seçimi geri uyumluluk dolgusu ( `open-sse/services/compression/outputStyles/backCompat.ts` `resolveOutputStyleSelection()` ) ile çözer; bu, `outputStyles` boşken, etkinleştirilmiş bir `cavemanOutputMode` `cavemanOutputMode.intensity` `terse-prose` çıktı stiliyle eşler (aşağıdaki Geri uyumluluk bölümüne bakın); boş olmayan bir `outputStyles` seçimi olduğu gibi kullanılır ve `cavemanOutputMode.enabled` ve `intensity` hiçbir etkisi olmaz, ancak `autoClarity` geçişi hala geçerlidir. `outputMode.ts` talimat metinlerini (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), içerik atlama işlemini ve enjeksiyonun kullandığı yerleştirme yardımcısını içerir; kendi `applyCavemanOutputMode()` enjektörünün üretim çağırıcısı yoktur.

#### Nasıl çalışır?

Bu mod girişi sıkıştırmaz. Sistem istemine bir talimat bloğu ekler (aşağıdaki Enjeksiyon nasıl çalışır konusuna bakın) ve istek için seçilen herhangi bir giriş sıkıştırma modu, bloğu taşıyan gövdede daha sonra çalışmaya devam eder. Her seviyenin bittiği paylaşılan sınırlar maddesinin ilerisinde, İngilizce `full` seviyesi şu şekildedir:

> "Akıllı mağara adamı gibi kısa ve öz yanıt verin. Makaleleri (a/an/the), dolgu maddelerini (just/really/basically/actually/simply), şakaları, riskten korunmayı bırakın. Parçalar OK. Kısa eş anlamlılar (büyük, kapsamlı değil, düzeltme değil uygulama). Tüm teknik içeriği, kodu, hataları, URLs ve tanımlayıcıları tam olarak koruyun."

Bu özellikle aşağıdaki durumlarda işe yarar:

- Kod oluşturma (terser çıktısı = daha az jeton)
- Hızlı Soru-Cevap (ayrıntılı açıklamalara gerek yok)
- Toplu işleme (verimliliği en üst düzeye çıkarın)

#### Ne zaman kullanılmalı

Mağara adamı çıkış modu** katılım** . Sıkıştırma açıkken (`enabled: true`, Sıkıştırma Ayarları sayfasındaki ana geçiş), `cavemanOutputMode.enabled` ile açın; `intensity` `lite`, `full` veya `ultra` seçer:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Bir sıkıştırma kombinasyonu** Çıkış Modu** toggle (`outputMode`, `outputModeIntensity` seviye), kombonun uygulandığı istekler için aynı anahtarı ayarlar ve `omniroute_set_compression_engine` MCP aracı, bunu boolean `outputMode` argümanı aracılığıyla yazar. Boş olmayan bir `outputStyles` seçimi bu anahtara göre önceliklidir. Kontrol panelinde, etkinleştirilmesi** Kısa düzyazı** çıkış stili aynı bloğu enjekte eder (aşağıdaki Çıkış Stillerine bakın).

### Çıktı Stilleri (katalog)

Yukarıdaki mağara adamı çıkış modu** eski tek stil yolu** . Aşama 4, bunu birleştirilebilir çıktı stilleri kataloğu halinde genelleştirdi: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Her stil, modelin kendisinden daha ucuz çıktı isteyen bir sistem komut istemidir; stiller birlikte etkinleştirilebilir ve katalog sırasına göre enjekte edilebilir.

| Stil                                    | `id`            | Ne işe yarar                                                                                                                                                                                                                                                              | Öğretim dilleri                               |
| --------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Kısa düzyazı                            | `terse-prose`   | filler/articles/hedging bırakın; Teknik içeriği tam olarak koruyun. Eski mağara adamı çıkış moduyla aynı metin (referans alınmış, yeniden yazılmamış).                                                                                                                    | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Daha az kod                             | `less-code`     | YAGNI merdiveni: en küçük çalışma değişikliği, talep edilmeyen soyutlamalar yok.                                                                                                                                                                                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| At kuyruğu (tembel kıdemli geliştirici) | `ponytail`      | "En iyi kod, hiç yazılmayan koddur": > yeniden yazılması, temel neden > belirtisi, en kısa çalışma farkı.                                                                                                                                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| ADHD var (önce eylem)                   | `i-have-adhd`   | Önce eylem (düz yazıdan önce command/path/snippet ), numaralandırılmış sınırlı adımlar, ONE somut sonraki adım, preamble/recap/closers. yok [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT) uyarlanmıştır.                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filtresi                    | `antislop-ui`   | Her görsel tekniğin bir amaç testinden (hiyerarşi, kimlik, okunabilirlik) geçmesi gerekir; varsayılan gradients/glass/glow yok, kapalı palet yok, şablon düzeni yok. Her iki antislop stili de ölü olmayan kontroller / uydurulmuş hak talepleri olmayan bir sınır ekler. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop kopya ve insan filtresi        | `antislop-copy` | Özel kopya (uzun çizgi yok, genel CTAs, moda sözcükler, sohbet robotu kapatıcıları, icat edilmiş gerçekler) artı kişi kuralları: WCAG AA kontrastı, görünür odak, klavye erişimi, empty/loading/error durumları, mobil yeniden akış.                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Kısa CJK (文言)                         | `terse-cjk`     | Klasik Çince'de `full`/`ultra` cevabı (文言); `lite` işlev sözcükleri, hoş sözler veya süslemeler olmadan yalnızca kısa yanıtlar ister.                                                                                                                                   | zh (yerel ayarlı, aşağıya bakın)              |

Her stil, — `lite`, `full`, `ultra` — olmak üzere üç yoğunluk düzeyi sunar ve her düzey, kod bloklarını, dosya yollarını, komutları, hataları ve URLs tam olarak tutan paylaşılan sınırlar cümlesiyle ( `outputMode.ts` `SHARED_BOUNDARIES` ) biter. `terse-prose` ve `terse-cjk` düzeyindeki metinler bu listeye tanımlayıcılar ekler.

`terse-cjk` iki yerde `zh` yerel ayarlıdır. Sıkıştırma Ayarları sayfası, satırını yalnızca kontrol paneli UI dili Çince (`zh-CN` veya `zh-TW`) olduğunda listeler ve `applyOutputStyles()`, bunu yalnızca isteğin çözümlenen dili (aşağıdaki Dil seçimine bakın) `zh` olduğunda enjekte eder. Satırı gizlemek kayıtlı bir `terse-cjk` seçimini temizlemez: API ayarları herhangi bir stil kimliğini kabul eder ve sayfaya diğer stilleri kaydetmek onu korur. İstek zamanında `applyOutputStyles()` dil kontrolü tek yerel ayar kapısıdır.

#### Enjeksiyon nasıl çalışır?

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`), seçimi kataloğa göre çözer (bilinmeyen kimlikler ve yerel ayarlarla eşleşmeyen stiller çıkarılır, hiçbir zaman hata olmaz; hiçbir stili çözümlemeyen bir seçim, gövdeyi değiştirmeden bırakır, `no_styles` olarak atlanır), seçilen talimatları katalog sırasına göre birleştirir, sınırlar cümlesini ekler** bir kere** (artı güvenlik maddesi, `SAFETY_BOUNDARIES` veya `less-code` veya `ponytail` seçildiğinde bunun çevirisi) ve bloğu tek bir eksiklik işaretleyicisiyle (`[OmniRoute Output Styles]`) başlatır, dolayısıyla yeniden uygulamak işlem gerektirmez. Çözümlenen dilin (aşağıdaki Dil seçimine bakın) bir çevirisi olduğunda, İngilizce yerine yerelleştirilmiş talimat enjekte edilir.

Eksiklik kontrolü içerik atlamadan önce çalışır. `[OmniRoute Output Styles]` işaretçisi zaten üst düzey `system` alanında, dize içeriğine sahip bir sistem mesajında veya karşılık gelen istek biçimi için Yanıtlar `instructions` alanında görünüyorsa, gövde `already_applied` olarak değişmeden kalır.** Otomatik Netlik Baypası** toggle (`cavemanOutputMode.autoClarity`, varsayılan olarak açık) insan kullanıcı metnini güvenlik, geri alınamaz eylem, açıklama veya sıraya duyarlı anahtar kelimeler açısından kontrol eder. Asistan yanıtlarını, araç çıktısını ve kullanıcı metni içindeki `<system-reminder>` bölümlerini atlar. Orijinal hatırlatma metni hala modele ulaşıyor. Varsayılan olarak en son insan metni her fırsatta karar verir. `cavemanOutputMode.cacheStableDecision` açıkken (varsayılan olarak kapalı; `PUT /api/settings/compression` aracılığıyla ayarlayın), hedefi bilgi istemini önbelleğe almayı destekleyen veya bir önbellek işaretleyicisi taşıyan bir istek, ilk insan isteminin konuşma seçimini belirlemesine olanak tanır. Daha sonraki metin istemleri aynı sistem önekini ve stilin mevcut güvenlik sınırlarını korur. Otomatik Netlik'in kapatılması anahtar kelime kontrolünü atlar. Medya taşıyan istekler, çok modlu topraklamayı korumak için hala stil enjeksiyonunu atlıyor.

Baypas mesajların iletilmesine izin verdiğinde `placeSystemInstruction()` ilk eşleşen konumu kullanır:

1. Dize içeriğine sahip önde gelen sistem mesajı: blok, metninden sonra eklenir.
2. Üst düzey `system` alanı: blok, bir dizenin metninden sonra eklenir veya içerik bloğu dizisine yeni bir metin bloğu olarak eklenir.
3. Dize içeriğine sahip daha sonraki ilk sistem mesajı: blok, metninden sonra eklenir.
4. `cacheStableDecision` etkinken, sistem istemi olmadan önbelleğe alınabilir Claude Mesajları isteği: yeni üst düzey `system` alanı, bloğu önekte tutar.
5. `cacheStableDecision` etkinken, sistem istemi olmadan önbelleğe alınabilir bir Sohbet Tamamlama isteği: önde gelen bir sistem mesajı bloğu aynı konumda tutar.
6. Aksi halde takip eden bir sistem mesajı ekleyin. Claude Translation bunu rotanın sistem dönüş politikasına göre halleder.

Bir Yanıt gövdesi için Otomatik Netlik, `input` dizesini kontrol eder veya insan kullanıcı bir `input` dizisini açar. Blok, `instructions` dizisine eklenir veya gövde `input` taşıyorsa ve `instructions` dizisi yoksa `instructions` olur. `instructions` dizesi alanına veya `input` dizisine veya dizisine sahip olmayan bir gövde değişmeden bırakılır ve `no_messages` olarak atlanır.

#### Nasıl etkinleştirilir

Kontrol panelinde:** Sıkıştırma Bağlamı → Sıkıştırma Ayarları** (`/dashboard/context/settings`), Çıktı stilleri bölümü: on/off geçiş düğmesi ve düzey seçiciyle stil başına bir satır. Stiller sıkıştırmanın kendisi açıkken enjekte edilir (sayfanın ana düğmesi `enabled`).** Otomatik Netlik Baypası** geçiş açık** Mağara adamı** sayfa (`/dashboard/context/caveman`), kendi içinde** Çıkış Modu** kart. Programlı olarak, sıkıştırma yapılandırması seçimi şu şekilde sürdürür:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Geriye dönük uyumluluk: `outputStyles` boşken, eski `cavemanOutputMode.enabled` ayarı `cavemanOutputMode.intensity` adresindeki `terse-prose` ile eşleşir. Blok daha sonra eski `applyCavemanOutputMode()` enjektörünün `[OmniRoute Caveman Output Mode]` yazdığı `[OmniRoute Output Styles]` işaretçisiyle başlar. İşaretçinin altındaki metin, en, pt-BR, es, de, fr, it, ru, id ve vi'deki eski enjeksiyonla eşleşir; ja ve zh'de sınırlar cümleciğinden önce fazladan bir boşluk taşır. `terse-prose` pt-BR, es, de, fr, it, ru, zh, ja, id ve vi'ye çevrilir, dolayısıyla çözümlenen dili `hu` olan bir istek, eski enjektörün Macarca dilini kullandığı İngilizce metni alır.

Çıkış tarzı dil seçimi ( `outputStyles/apply.ts` `resolveOutputStyleLanguage()` ): `languageConfig.enabled` açıkken `messages` `autoDetect` Yanıtlar `input` insan kullanıcı metnini örnekler ve Caveman motorunun dil algılayıcısını (`detectCompressionLanguage()`) çalıştırır. `cavemanOutputMode.cacheStableDecision` açıkken, en son metin içeren kullanıcı istemini veya önbelleğe alınabilir bir istekteki ilk istemi okur. Dedektör, Han karakterleri içeren ve kana içermeyen metinler için `zh` değerini döndürür; aksi takdirde `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ve `id` hangisi en çok ipucu eşleşmesine sahipse onu döndürür ve `en`, sınıflandıramadığı — metniyle eşleşmediğinde İngilizce olur, hiçbir zaman `defaultLanguage` olmaz ve stiller `vi` metni gönderse de `vi` hiçbir zaman algılanmaz. İstekte insan kullanıcı metni olmadığında veya `autoDetect` kapalıyken `defaultLanguage` uygulanır, ardından İngilizce. `languageConfig.enabled` kapalıyken, isteğe bir sıkıştırma kombinasyonu uygulanmadığı sürece dil İngilizce — (isteğin yönlendirme kombinasyonuna atanan bir kombinasyon veya yerleşik yığılmış ardışık düzen için varsayılan sıkıştırma kombinasyonu chatCore geri döner): bir kombinasyon uygulamak bu istek için `languageConfig.enabled` açar ve kombinasyonun dil paketlerinden `defaultLanguage` ayarlar (kombinasyon paketlerinden biriyse kaydedilen değer, aksi takdirde kombinin ilk paketi, varsayılan olarak `en` olur), kaydedilen `autoDetect` (varsayılan olarak açık) hala geçerlidir. Caveman giriş motoru, kural paketi dilini metin bölümü başına — olarak farklı şekilde seçer ve otomatik algılama kapalıyken `enabledPacks` bağlanır.

The style × language matrix is pinned by `tests/unit/compression/output-styles-i18n-matrix.test.ts`: every catalog style needs an entry in the test's `BASELINE_LANGUAGES`; a style that is not locale-gated must ship a pt-BR translation (the locale-gated `terse-cjk` is exempt from this rule) unless it is listed in `KNOWN_ENGLISH_ONLY`, which may hold only styles with no translations at all — a listed style that has any translation fails the test; and a style fails the test when it loses a language that its `BASELINE_LANGUAGES` entry lists. To add a style, see [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Araç Sonuç Sıkıştırma

`open-sse/services/compression/toolResultCompressor.ts` `compressToolResult()` araç sonucu metnini şununla sıkıştırır:** 5 strateji** . Bunları bu sırayla dener ve kontrolü içerikle eşleşen ilk etkin strateji sonuca karar verir:

1. **`fileContent`** : Baş girintiyi göz ardı ederek en az bir satırın `import `, `export `, `function `, `class `, `const `, `let `, `var ` veya `return ` (anahtar kelime artı bir boşluk) ile başladığı veya `if`, `for` veya `while` ve ardından `(` veya ` (` ile başladığı, ilk 20 ve son 5 satırının ortası işaretlenmiş olarak korunduğu 3 veya daha fazla satırdan oluşan içerik.
2. **`grepSearch`** : `<path>:<digits>:` biçiminde en az bir satır içeren içerik; burada ilk iki nokta üst üsteden önceki metinde boşluk yoktur, yalnızca bu satırları (en fazla 30) tutar ve ardından diğer eşleşmelerin sayısı ve eşleşen dosyaların listesi gelir; diğer tüm satırlar iptal edilir. Böyle bir satır stratejiyi tetiklemek için yeterlidir, dolayısıyla `12:30:45` gibi bir zaman damgasıyla başlayan bir günlük satırı da sayılır.
3. **`shellOutput`**: output that contains an ANSI CSI sequence (`ESC[` then digits or semicolons then a letter, as in color codes) or a `$` followed by whitespace anywhere in the text loses those sequences (other escapes, such as `ESC[?25l` or an OSC window-title sequence, are kept) and keeps its last 50 lines, with consecutive repeated lines collapsed. Because this check runs before `json` and `errorMessage`, JSON or error output that contains such a `$` never reaches them while `shellOutput` is on.
4. **`json`** : `{` veya `[` (isteğe bağlı boşluktan sonra) ile başlayan ve ayrıştırılan 2.000 karakterden fazla bir JSON yükü özetlenir: 7'den fazla öğeden oluşan bir dizi, ilk 5 ve son 2 öğesini ve toplam sayısını tutar ve bir nesne, ilk 20 anahtarını tutar; her yuvalanmış nesne veya dizi değeri, bir `{…N keys}` yer tutucusu (bir dizi için N, uzunluğudur) ve ilk 20'yi geçen tuşları sayan bir `_remaining_<N>_keys` işaretçisi ile değiştirilir. Skaler değerler bütün olarak kopyalanır, bu nedenle iç içe değerleri olmayan 20 veya daha az anahtardan oluşan bir nesne yalnızca yeniden girintilidir — küçültülmüş bir nesne karakter kazanır ve değişmeden kalır.
5. **`errorMessage`** : herhangi bir yerde ve herhangi bir harf durumunda `error:`, `error ` ( `no error found` olduğu gibi ardından boşluk gelen kelime), `[error]`, `exception:`, `exception `, `[exception]` veya `traceback` içeren çıktı, ilk satırını, sonraki 10 satırı ve son 3 satırını, aralarındaki satırların yerine `… [N frames elided] …` işaretiyle tutar. İşaretçi yalnızca ilk satırı 13'ten fazla satır takip ettiğinde görünür, bu nedenle 14 veya daha az satırın hata çıktısı kısaltılmaz (12 veya 13 satırda son 3 tekrar satırı zaten tutulur).

Bir strateji eşleştikten sonra, hiçbir şey kurtarmasa bile daha sonraki stratejiler denenmez. Eşleştirme stratejisi tahmini belirteçleri kaydetmediğinde (uzunluk ÷ 4, yukarı yuvarlanmış) — örneğin 25 satır veya daha az kod benzeri bir dosya veya 7 öğe veya daha az — içeren 2.000 karakterin üzerinde bir JSON dizisi, agresif motor orijinal araç sonucunu korur: `saved` 0 veya altında olduğunda her iki arayan (`compressAggressive()` ve `compressAnthropicToolResultBlock()`) orijinali korur, `compressToolResult()` kendisi ise yine bu stratejinin çıktısını döndürür. Araç-sonuç adımı son söz değildir: Motorun geri dönüş özetleyicisi 8.192 karakterden (`maxTokensPerMessage`, 2.048, çarpı 4) daha uzun bir `tool` veya `function` mesajını yine de kısaltabilir.

#### Ne zaman kullanılmalı

Araç sonucu sıkıştırma, agresif motorun 1. adımıdır ( `open-sse/services/compression/aggressive.ts` `compressAggressive()` ), dolayısıyla Agresif modda ve yığılmış bir ardışık düzenin `aggressive` adımında çalışır. OpenAI şeklindeki `tool` ve `function` mesajlarını ve Anthropic `tool_result` bloklarının içindeki metni sıkıştırır. Her stratejinin `aggressive.toolStrategies` altında kendi anahtarı vardır ve tümü varsayılan olarak açıktır. Kontrol panelindeki anahtarlar Mağara Adamı sayfasındadır.** Gelişmiş** sıkıştırma açıkken ve varsayılan mod Agresif iken görüntülenir.

### Yığılmış Boru Hattı

Yığılmış mod çalışır** birden fazla motor sırayla** — genellikle önce RTK (araç çıktısında %60-90 tasarruf), ardından kalan metinde Caveman (~%46 girdi tasarrufu). Oluşan şey budur** %78-95 uygun aralık** (yukarıdaki Yukarı Akış Tasarruf Matematiğine bakın): `1 - (1 - 0.60..0.90) × (1 - 0.46)` ortalamaları ≈%89'dur.

#### Nasıl çalışır?

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Ne zaman kullanılmalı

Yığılmış modu aşağıdakiler için kullanın:

- Araç ağırlıklı iş akışları (ajans kodlaması, araştırma)
- Maliyete duyarlı toplu işleme
- Maksimum jeton tasarrufuna ihtiyacınız olduğunda

Yığılmış işlem hatları, genel `stackedPipeline` sıkıştırma ayarı aracılığıyla veya bir yönlendirme kombinasyonuna atanan adlandırılmış bir sıkıştırma kombinasyonu aracılığıyla yapılandırılır (yukarıdaki Kombine Başına Geçersiz Kılma'ya bakın) — otomatik kombinasyon `modePack` aracılığıyla değil (bu alan yalnızca otomatik kombinasyon modeli seçimini yeniden ağırlıklandırır ve `stacked` geçerli bir paket adı değildir).

---

## Kombo Bazında Sıkıştırma Geçersiz Kılmaları

Farklı kullanım senaryolarındaki davranışı hassas biçimde ayarlamak için genel sıkıştırma modunu **her kombo için ayrı ayrı** geçersiz kılabilirsiniz:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Bu özellik şu durumlarda kullanışlıdır:

- **Kodlama komboları**: Uzun oturumlar için `aggressive` modunu kullanın
- **Hızlı soru-cevap komboları**: Hızlı yanıtlar için `lite` modunu kullanın
- **Yoğun araç kullanılan kombolar**: En yüksek tasarruf için `stacked` modunu kullanın
- **Üretim komboları**: Önbelleğe alma sağlayıcıları için geçersiz kılmayı kapalı bırakın — her zaman etkin olan
  önbellek duyarlı ayarlama, `aggressive`/`ultra` modlarını otomatik olarak `standard` moduna düşürür
  (seçilebilir bir `cache-aware` modu yoktur)

---

## Ayrıca Bakınız

- [Ortam Yapılandırması](../reference/ENVIRONMENT.md) — Sıkıştırma ortam değişkenleri
- [Mimari Kılavuzu](../architecture/ARCHITECTURE.md) — Sıkıştırma işlem hattının iç işleyişi
- [Kullanıcı Kılavuzu](../guides/USER_GUIDE.md) — Sıkıştırmaya başlama
- [RTK Sıkıştırması](./RTK_COMPRESSION.md) — RTK filtreleri, güven modeli, doğrulama geçidi, ham çıktı kurtarma
- [Sıkıştırma Motorları](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, API'ler, MCP, gösterge paneli
- [Sıkıştırma Kuralları Biçimi](./COMPRESSION_RULES_FORMAT.md) — JSON kural paketi biçimi
- [Sıkıştırma Dil Paketleri](./COMPRESSION_LANGUAGE_PACKS.md) — Dile özgü Caveman kuralları
