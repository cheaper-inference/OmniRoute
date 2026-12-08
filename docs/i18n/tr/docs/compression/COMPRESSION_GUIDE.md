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

Yukarıda açıklanan 7 modun ötesinde (kaynak ayrıca bu kılavuzda ele alınmayan
`codex-responses` ve `omniglyph` modlarını da kabul eder), aşağıdaki bölümlerde
bu modların içinde veya yanında çalışan özellikler ele alınmaktadır: Tool Result Compression ve Progressive Aging,
aggressive motorunun 1. ve 2. adımlarıdır (Aggressive modu ve yığınlanmış bir işlem hattının
`aggressive` adımı), Stacked Pipeline, Stacked modunun çalışma şeklidir, Cache-Aware Compression
sıkıştırma açıkken önbelleğe alma sağlayıcıları için `aggressive` ve `ultra` modlarını
`standard` moduna düşürür; Caveman Output Mode ve Output Styles ise varsayılan olarak
kapalı olan, isteği sıkıştırmak yerine modelin çıktısını şekillendiren, isteğe bağlı sistem istemi
talimatlarıdır.

### Önbellek Farkındalıklı Sıkıştırma

Bazı sağlayıcılar (istem önbelleğe alma özelliğine sahip Anthropic gibi) **istem önbelleğe almayı**
destekler. Bu özellik, maliyetleri ve gecikmeyi azaltmak için istemin bazı bölümlerini
önbelleğe almalarını sağlar. Önbelleğe alma etkin olduğunda, aggressive sıkıştırma, önbelleğe
alınan belirteçleri değiştirdiği ve önbelleği geçersiz kıldığı için performansı gerçekten
**olumsuz etkileyebilir**.

`cachingAware.ts` modülü bunu **önbelleğe alma bağlamını algılayarak** ve
**sıkıştırma stratejisini buna göre ayarlayarak** çözer.

#### Nasıl çalışır?

1. **Önbelleğe alma bağlamını algılar** — İstek gövdesini `cache_control` işaretçileri için tarar
2. **Önbelleğe alma sağlayıcılarını belirler** — Hedef sağlayıcının önbelleğe almayı destekleyip desteklemediğini kontrol eder
3. **Stratejiyi ayarlar** — Önbelleğe alma sağlayıcıları için `aggressive`/`ultra` modlarını `standard` moduna düşürür
4. **Sistem istemini atlar** — Sistem istemleri genellikle önbelleğe alınır, bu nedenle sıkıştırılmaz

Strateji yardımcısı ayrıca bir `deterministicOnly` işareti döndürür; ancak plan oluşturucu
yalnızca stratejiyi kullanır — bugün aşağı akışta bu işareti okuyan hiçbir bileşen yoktur.

#### Kod örneği

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Önbellek işaretçisi
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Ne zaman kullanılmalı?

Önbellek farkındalıklı sıkıştırma **her zaman açıktır** — yapılandırma gerekmez. Sıkıştırma
açık olduğunda ve hedef sağlayıcı istem önbelleğe almayı desteklediğinde (Anthropic, OpenAI,
vb.) devreye girer; açık `cache_control` işaretçileri gerekli değildir — yalnızca önbelleğe alma
sağlayıcısı düşürmeyi tetikler ve işaretçiler tek başına hiçbir zaman bunu yapmaz (işaretçi algılama,
strateji kararını değil, önbellek telemetrisini besler).

OpenRouter, yalnızca `anthropic/*` modelleri için önbelleğe alma sağlayıcısı olarak sayılır: Claude Code istekleri `cache_control` kesme noktalarını (en fazla 4 tane) korur ve koruma öneki güvence altına alır; diğer tüm OpenRouter aileleri (`openai/`, `google/`, `qwen/`, …) ise ayıklanmış ve korumasız kalır.

### Aşamalı Eskitme

Uzun konuşmalarda çok sayıda ileti dönüşü birikir, ancak eski dönüşler daha az
ilgili hâle gelir. `progressiveAging.ts` modülü, **dönüş uzaklığına göre iletilerin
kalitesini düşürür** (uzaklık, konuşmanın sonundan itibaren ölçülür). Gönderilen varsayılanlarla
(`verbatim: 2, light: 2, moderate: 3`):

- **Son 2 dönüş (uzaklık ≤ 2)**: Olduğu gibi korunur
- **Uzaklık 3**: Caveman sıkıştırması (dolgu ifadelerinin kaldırılması)
- **Uzaklık 4+**: Assistant iletileri özetlenir; user iletileri 120 karakterle sınırlı olacak
  şekilde ilk satırlarına indirgenir; diğer roller değiştirilmeden bırakılır. Sistem istemleri,
  zaten esktilmiş iletiler ve en son user iletisi, uzaklık ne olursa olsun her zaman olduğu gibi korunur.
  Hiçbir şey doğrudan atılmaz ve gönderilen varsayılanlarla `light`
  bandına erişilemez (`light`, `verbatim` değerine eşittir).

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
  verbatim: 3, // son 3 dönüş: olduğu gibi
  light: 8, // uzaklık <= 8: hafif sıkıştırma
  moderate: 20, // uzaklık <= 20: caveman sıkıştırması
  fullSummary: 5, // tür tarafından gerekli, bant oluşturma kodu tarafından okunmaz
  // uzaklık > 20: özetlenir (assistant) / ilk satır korunur (user)
});

// saved = kaydedilen belirteçlerin sayısı
```

#### Ne zaman kullanılmalı?

Aşamalı eskitme, `aggressive` modu için **her zaman açıktır** — `compressAggressive()` işlevinin 2. adımıdır. Ultra modu bunu çalıştırmaz. Özellikle şunlar için
etkilidir:

- Uzun süren kodlama oturumları
- Birden çok güne yayılan konuşmalar
- Çok sayıda araç çağrısı içeren aracı tabanlı iş akışları

### Caveman Çıktı Modu

Caveman çıktı modu, modelin kendisinden kısa çıktı isteyen **sistem istemi talimatları**
ekler — `lite` düzeyi, tam cümleleri koruyan özlü yanıtlar ister, `full`
modelden "akıllı bir mağara adamı gibi kısa yanıt vermesini" ister ve
`ultra` telgrafik çıktı ister; talimatlar yalnızca istekte bulunur, bunu garanti edemez. İstekler bunları
`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) aracılığıyla alır:
`open-sse/handlers/chatCore.ts`, önce seçimi geriye dönük uyumluluk katmanıyla
(`open-sse/services/compression/outputStyles/backCompat.ts` içindeki
`resolveOutputStyleSelection()`) çözümler. Bu katman, `outputStyles`
boş olduğu sürece etkin bir `cavemanOutputMode` değerini
`cavemanOutputMode.intensity` düzeyindeki `terse-prose` çıktı stiline eşler (aşağıdaki Geriye dönük uyumluluk bölümüne bakın);
boş olmayan bir `outputStyles` seçimi olduğu gibi kullanılır ve bu durumda
`cavemanOutputMode.enabled` ile `intensity` artık etkili olmaz, ancak `autoClarity` geçişi yine uygulanır. `outputMode.ts`,
talimat metinlerini (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), içerik atlamasını ve ekleyicinin
kullandığı yerleştirme yardımcısını barındırır; kendi `applyCavemanOutputMode()` ekleyicisini
üretim ortamında çağıran bir bileşen yoktur.

#### Nasıl çalışır?

Bu mod girdiyi sıkıştırmaz. Sistem istemine bir talimat bloğu ekler
(aşağıdaki Enjeksiyon nasıl çalışır bölümüne bakın) ve istek için seçilen tüm girdi sıkıştırma modu
daha sonra, artık bloğu taşıyan gövde üzerinde çalışmaya devam eder. Her düzeyin sonunda yer alan
ortak sınırlar ifadesinden önce, İngilizce `full` düzeyi şöyledir:

> "Akıllı mağara adamı gibi kısa yanıt ver. Artikelleri (a/an/the), dolgu sözcüklerini (just/really/basically/actually/simply), nezaket ifadelerini ve ihtiyat belirten ifadeleri çıkar. Parçalı ifadeler uygun. Kısa eş anlamlılar kullan (extensive yerine big, implement yerine fix). Tüm teknik içeriği, kodu, hataları, URL'leri ve tanımlayıcıları olduğu gibi koru."

Bu özellikle şu alanlarda iyi çalışır:

- Kod oluşturma (daha kısa çıktı = daha az belirteç)
- Hızlı soru-cevap (ayrıntılı açıklamalara gerek yok)
- Toplu işleme (iş hacmini en üst düzeye çıkarma)

#### Ne zaman kullanılmalı

Mağara adamı çıktı modu **isteğe bağlıdır**. Sıkıştırma açıkken (`enabled: true`, Compression Settings sayfasındaki
ana açma/kapama düğmesi), modu `cavemanOutputMode.enabled` ile açın; `intensity`
`lite`, `full` veya `ultra` seçeneklerinden birini belirler:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Bir sıkıştırma birleşiminin **Çıktı Modu** düğmesi (`outputMode`, düzeyi `outputModeIntensity` içinde)
bu birleşimin uygulandığı istekler için aynı anahtarı ayarlar ve
`omniroute_set_compression_engine` MCP aracı bunu boolean `outputMode`
bağımsız değişkeni üzerinden yazar. Boş olmayan bir `outputStyles` seçimi bu anahtara öncelik tanır. Kontrol panelinde **Kısa
düzyazı** çıktı stilinin etkinleştirilmesi aynı bloğu ekler (aşağıdaki Çıktı
Stilleri bölümüne bakın).

### Çıktı Stilleri (katalog)

Yukarıdaki mağara adamı çıktı modu **eski tek stil yoludur**. Aşama 4 bunu, birleştirilebilir çıktı stillerinden oluşan
bir kataloğa dönüştürdü: `open-sse/services/compression/outputStyles/catalog.ts` içindeki
`OUTPUT_STYLE_CATALOG`. Her stil, modelin kendisinden daha düşük maliyetli çıktı isteyen bir sistem istemi
talimatıdır; stiller birlikte etkinleştirilebilir ve katalog sırasına göre eklenir.

| Stil                                    | `id`            | Ne yapar                                                                                                                                                                                                                                           | Talimat dilleri                               |
| --------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Kısa düzyazı                            | `terse-prose`   | Dolgu sözcüklerini/artikelleri/ihtiyat belirten ifadeleri çıkarır; teknik içeriği olduğu gibi korur. Eski mağara adamı çıktı moduyla aynı metni kullanır (yeniden yazılmaz, ona başvurulur).                                                       | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Daha az kod                             | `less-code`     | YAGNI merdiveni: çalışan en küçük değişiklik, istenmeyen soyutlamalar yok.                                                                                                                                                                         | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| At kuyruğu (tembel kıdemli geliştirici) | `ponytail`      | "En iyi kod, hiç yazılmamış koddur": yeniden yazma yerine yeniden kullanma, belirti yerine temel neden, çalışan en kısa fark.                                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| DEHB'im var (eylem öncelikli)           | `i-have-adhd`   | Önce eylem (düzyazıdan önce komut/yol/parçacık), numaralandırılmış ve sınırlandırılmış adımlar, TEK somut sonraki adım, önsöz/özet/kapanış yok. [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) kaynağından uyarlanmıştır (MIT).       | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop kullanıcı arayüzü filtresi     | `antislop-ui`   | Her görsel teknik bir amaç testini (hiyerarşi, kimlik, okunabilirlik) geçmelidir; varsayılan degradeler/cam/parıltı yok, sınırlı palet, şablon düzenleri yok. Her iki antislop stili de ölü denetimler / uydurma iddialar olmayan bir sınır ekler. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop metin ve insan filtresi        | `antislop-copy` | Özgül metin (uzun tire, genel CTA'lar, moda sözcükler, sohbet robotu kapanışları ve uydurulmuş gerçekler yok) ile insan kuralları: WCAG AA kontrastı, görünür odak, klavyeyle erişim, boş/yükleniyor/hata durumları, mobil yeniden akış.           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Kısa CJK (文言)                         | `terse-cjk`     | `full`/`ultra` yanıtını Klasik Çince (文言) verir; `lite` yalnızca işlev sözcükleri, nezaket ifadeleri veya süsleme olmadan kısa yanıtlar ister.                                                                                                   | zh (yerel ayar kısıtlı, aşağıya bakın)        |

Her stil üç yoğunluk düzeyiyle gelir — `lite`, `full`, `ultra` — ve her düzey
ortak sınırlar ifadesiyle sona erer (`outputMode.ts` içindeki `SHARED_BOUNDARIES`); bu ifade
kod bloklarını, dosya yollarını, komutları, hataları ve URL'leri olduğu gibi korur. `terse-prose` ve
`terse-cjk` düzey metinleri bu listeye tanımlayıcıları da ekler.

`terse-cjk`, iki yerde `zh` yerel ayarıyla sınırlandırılmıştır. Compression Settings sayfası
satırını yalnızca kontrol paneli kullanıcı arayüzü dili Çince (`zh-CN` veya `zh-TW`) olduğunda gösterir ve
`applyOutputStyles()` bunu yalnızca isteğin çözümlenen dili (aşağıdaki Dil
seçimine bakın) `zh` olduğunda ekler. Satırın gizlenmesi, kaydedilmiş bir `terse-cjk` seçimini silmez:
ayarlar API'si herhangi bir stil kimliğini kabul eder ve sayfada başka stillerin kaydedilmesi onu korur. İstek
zamanında `applyOutputStyles()` dil denetimi tek yerel ayar sınırıdır.

#### Enjeksiyon nasıl çalışır

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`), seçimi katalogla eşleştirir (bilinmeyen kimlikler ve yerel ayarı eşleşmeyen stiller bırakılır; bu hiçbir zaman hata oluşturmaz; hiçbir stile çözümlenmeyen bir seçim gövdeyi değiştirmeden bırakır ve `no_styles` olarak atlanır), seçilen talimatları katalog sırasına göre birleştirir, sınırlar cümlesini **bir kez** ekler (`less-code` veya `ponytail` seçildiğinde güvenlik cümlesi olan `SAFETY_BOUNDARIES` ya da çevirisiyle birlikte) ve bloğu tek bir idempotency işaretçisiyle (`[OmniRoute Output Styles]`) başlatır; böylece yeniden uygulama işlem yapmaz. Çözümlenen dilin (aşağıdaki Dil seçimine bakın) bir çevirisi varsa İngilizce yerine yerelleştirilmiş talimat eklenir.

Boş olmayan bir `messages` dizisine sahip gövdede idempotency denetimi içerik atlamasından önce çalışır: `[OmniRoute Output Styles]` işaretçisi üst düzey `system` alanında (bir dize veya içerik bloğu dizisi) ya da dize içerikli bir sistem mesajında zaten bulunuyorsa gövde `already_applied` olarak değiştirilmeden bırakılır ve anahtar sözcüğü denetimi çalıştırılmaz. Aksi durumda bir içerik atlaması (`open-sse/services/compression/outputMode.ts` içindeki `shouldBypassCavemanOutputMode()`), rolü ne olursa olsun son üç mesajın metnini denetler ve bu metin güvenlik, geri döndürülemez eylem veya açıklama isteme anahtar sözcükleriyle ya da sıralamaya duyarlı şu dizilerden biriyle eşleştiğinde stilleri tüm tur için atlar: `first`, `then`, `after that`, `before`, `rollback` veya `backup` sözcüklerinden birinin 240 karakter içinde `delete`, `drop`, `migrate`, `deploy` veya `release` sözcüklerinden biri tarafından izlenmesi. Atlama, **Otomatik Netlik Atlama** geçişi (`cavemanOutputMode.autoClarity`, varsayılan olarak açık) açıkken çalışır; geçişin kapatılması anahtar sözcüğü denetimini atlar.

Atlama turu geçirdiğinde, yeni bir `messages[0]` oluşturmayan `placeSystemInstruction()` (aynı dosyada), bloğu bulduğu şu alanların ilkine yerleştirir:

1. Dize içerikli baştaki sistem mesajı: blok, metninin arkasına eklenir.
2. Üst düzey `system` alanı: bir dizenin metninin arkasına eklenir veya içerik bloğu dizisine yeni bir metin bloğu olarak eklenir.
3. Dize içerikli, daha sonra gelen ilk sistem mesajı: blok, metninin arkasına eklenir.
4. Yukarıdakilerin hiçbiri yoksa: blok `messages` dizisinin sonuna yeni bir sistem mesajı olarak eklenir.

`messages` dizisi olmayan (veya boş olan) bir gövdede içerik atlaması çalışmaz ve üst düzey `system` alanına başvurulmaz. Blok, dize türündeki `instructions` alanının metninin arkasına eklenir; ancak bu alan zaten `[OmniRoute Output Styles]` işaretçisini içeriyorsa gövde `already_applied` olarak değiştirilmeden bırakılır. Gövdede dize türünde bir `instructions` alanı yoksa ancak `input` (bir dize veya dizi) varsa blok `instructions` olur ve bu alanın taşıdığı dize olmayan değer değiştirilir. Ne dize türünde bir `instructions` alanı ne de dize veya dizi türünde bir `input` taşıyan gövde değiştirilmeden bırakılır ve `no_messages` olarak atlanır.

#### Nasıl etkinleştirilir

Kontrol panelinde: **Compression Context → Compression Settings**
(`/dashboard/context/settings`), Output styles bölümü: her stil için bir açma/kapatma geçişi ve bir seviye seçici bulunur. Stiller yalnızca sıkıştırmanın kendisi (sayfanın `enabled` adlı ana geçişi) açıkken eklenir. **Otomatik Netlik Atlama** geçişi **Caveman** sayfasındaki (`/dashboard/context/caveman`) **Output Mode** kartındadır. Programatik olarak sıkıştırma yapılandırması seçimi şu şekilde kalıcı hale getirir:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Geriye dönük uyumluluk: `outputStyles` boşken eski `cavemanOutputMode.enabled` ayarı, `cavemanOutputMode.intensity` değerinde `terse-prose` stiline eşlenir. Blok daha sonra `[OmniRoute Output Styles]` işaretçisiyle başlar; eski `applyCavemanOutputMode()` ekleyicisi ise `[OmniRoute Caveman Output Mode]` yazıyordu. İşaretçinin altındaki metin en, pt-BR, es, de, fr, it, ru, id ve vi dillerinde eski eklemeyle eşleşir; ja ve zh dillerinde sınırlar cümlesinden önce bir fazladan boşluk taşır. `terse-prose`, pt-BR, es, de, fr, it, ru, zh, ja, id ve vi dillerine çevrilir; bu nedenle çözümlenen dili `hu` olan bir istek, eski ekleyicinin Macarca metin kullandığı yerde İngilizce metin alır.

Çıktı stili dil seçimi (`outputStyles/apply.ts` içindeki `resolveOutputStyleLanguage()`): `languageConfig.enabled` açıkken `autoDetect`, isteğin `messages` dizisinde metin içeren en son kullanıcı mesajını (dize içeriği veya içerik parçalarının `text` alanı) örnekler ve Caveman altyapısının algılayıcısını (`detectCompressionLanguage()`) bu metin üzerinde çalıştırır. Algılayıcı, kana içermeyen Han karakterlerine sahip metinler için `zh` döndürür; aksi halde `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` ve `id` dilleri arasından en fazla ipucu eşleşmesine sahip olanı döndürür, hiçbir eşleşme yoksa `en` döndürür — sınıflandıramadığı metinler İngilizce alır, hiçbir zaman `defaultLanguage` kullanmaz ve stiller `vi` metniyle birlikte sunulsa da `vi` hiçbir zaman algılanmaz. Responses API gövdesi turlarını `input` içinde tuttuğundan örneklenmez; bu nedenle `defaultLanguage`, ardından İngilizce kullanılır. `messages` içinde hiçbir kullanıcı mesajında metin olmadığında veya `autoDetect` kapalıyken `defaultLanguage`, ardından İngilizce uygulanır. `languageConfig.enabled` kapalıyken dil İngilizcedir — ancak isteğe bir sıkıştırma kombinasyonu uygulanıyorsa (isteğin yönlendirme kombinasyonuna atanmış bir kombinasyon veya yerleşik yığılmış işlem hattı için chatCore'un geri dönüş olarak kullandığı varsayılan sıkıştırma kombinasyonu): bir kombinasyonun uygulanması, o istek için `languageConfig.enabled` değerini açar ve `defaultLanguage` değerini kombinasyonun dil paketlerinden belirler (kayıtlı değer kombinasyonun paketlerinden biriyse bu değer, değilse varsayılan olarak `en` olan kombinasyonun ilk paketi); bu sırada kayıtlı `autoDetect` ayarı (varsayılan olarak açık) uygulanmaya devam eder. Caveman giriş altyapısı kural paketi dilini farklı şekilde seçer — metin parçası başına ve otomatik algılama kapalıyken `enabledPacks` değerine göre sınırlandırılmış olarak.

Stil × dil matrisi
`tests/unit/compression/output-styles-i18n-matrix.test.ts` tarafından sabitlenir: her katalog stili testin
`BASELINE_LANGUAGES` içinde bir girdiye sahip olmalıdır; yerel ayara bağlı olmayan bir stil, bu kuraldan muaf olan yerel ayara bağlı `terse-cjk` dışında, `KNOWN_ENGLISH_ONLY` içinde listelenmediği sürece bir
pt-BR çevirisiyle birlikte sunulmalıdır. `KNOWN_ENGLISH_ONLY` yalnızca hiç çevirisi olmayan stilleri içerebilir —
çevirisi olan listelenmiş bir stil testi geçemez; ayrıca bir stil, `BASELINE_LANGUAGES` girdisinin listelediği bir dili kaybettiğinde testi geçemez. Stil eklemek için
[EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style) dosyasına bakın.

### Araç Sonucu Sıkıştırma

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts`
araç sonucu metnini **5 strateji** ile sıkıştırır. Bunları bu sırayla dener ve denetimi içerikle eşleşen ilk etkin strateji sonucu belirler:

1. **`fileContent`**: En az 3 satırdan oluşan ve en az bir satırında, baştaki girinti yok sayıldığında, `import `, `export `, `function `, `class `,
   `const `, `let `, `var ` veya `return ` ile (anahtar sözcük ve ardından bir boşluk gelecek şekilde) ya da `if`,
   `for` veya `while` ile ardından `(` veya ` (` gelecek şekilde başlayan içerik, ilk 20 ve son 5 satırını korur ve aradaki çıkarılmış bölümü işaretler.
2. **`grepSearch`**: `<path>:<digits>:` biçiminde en az bir satır içeren; ilk iki nokta üst üste işaretinden önceki metinde boşluk bulunmayan içerik yalnızca bu satırları, en fazla 30 tane olacak şekilde korur; ardından sonraki eşleşmelerin sayısını ve eşleşen dosyaların listesini ekler; diğer tüm satırlar atılır. Böyle bir satırın bulunması stratejiyi tetiklemek için yeterlidir; bu nedenle `12:30:45` gibi zaman damgasıyla başlayan bir günlük satırı da sayılır.
3. **`shellOutput`**: Herhangi bir yerde ANSI CSI dizisi (`ESC[` ardından renk kodlarındaki gibi rakamlar veya noktalı virgüller ve sonra bir harf) ya da `$` işaretinin ardından herhangi bir boşluk içeren çıktı, bu dizileri kaybeder ( `ESC[?25l` gibi diğer kaçışlar veya OSC pencere başlığı dizisi korunur) ve son 50 satırını korur; art arda yinelenen satırlar birleştirilir. Bu denetim `json` ve `errorMessage` stratejilerinden önce çalıştığından, böyle bir `$` içeren JSON veya hata çıktısı `shellOutput` açıkken onlara ulaşmaz.
4. **`json`**: 2.000 karakterden uzun olan, (isteğe bağlı boşluklardan sonra) `{` veya `[` ile başlayan ve ayrıştırılan JSON yükü özetlenir: 7'den fazla öğe içeren bir dizi ilk 5 ve son 2 öğesini ve toplam sayısını korur; bir nesne ise ilk 20 anahtarını korur ve her iç içe nesne veya dizi değeri `{…N keys}` yer tutucusuyla değiştirilir (dizi için N, dizinin uzunluğudur); ayrıca ilk 20 anahtardan sonra atılan anahtarları sayan bir `_remaining_<N>_keys` işareti eklenir. Skaler değerler bütünüyle kopyalanır; bu nedenle iç içe değerleri olmayan 20 veya daha az anahtarlı bir nesne yalnızca yeniden girintilenir — küçültülmüş bir nesne karakter kazanır ve değişmeden kalır.
5. **`errorMessage`**: Herhangi bir yerde ve harf büyüklüğünden bağımsız olarak `error:`, `error ` ( `no error found` örneğinde olduğu gibi, sözcüğün ardından bir boşluk gelir), `[error]`,
   `exception:`, `exception `, `[exception]` veya `traceback` içeren çıktı ilk satırını, sonraki 10 satırı ve son 3 satırı korur; aralarındaki satırların yerine `… [N frames elided] …` işaretini koyar. İşaret yalnızca ilk satırın ardından 13'ten fazla satır olduğunda görünür; bu nedenle 14 veya daha az satırdan oluşan hata çıktısı kısaltılmaz (12 veya 13 satırda son 3 satır zaten korunmuş satırları tekrar eder).

Bir strateji eşleştikten sonra, hiçbir tasarruf sağlamasa bile sonraki stratejiler denenmez. Eşleşen strateji tahmini belirteç sayısında (uzunluk ÷ 4, yukarı yuvarlanmış) hiç tasarruf sağlamadığında — örneğin 25 veya daha az satırlı kod benzeri bir dosyada ya da 2.000 karakterden uzun ve 7 veya daha az öğe içeren bir JSON dizisinde — agresif motor özgün araç sonucunu korur: her iki çağıran (`compressAggressive()` ve `compressAnthropicToolResultBlock()`), `saved` değeri 0 veya daha düşük olduğunda özgün sonucu korur; `compressToolResult()` ise yine de o stratejinin çıktısını döndürür. Araç sonucu adımı son söz değildir: motorun geri dönüş özetleyicisi, 8.192 karakterden uzun (`maxTokensPerMessage`, 2.048 × 4) bir `tool` veya `function` mesajını hâlâ kısaltabilir.

#### Ne zaman kullanılmalı?

Araç sonucu sıkıştırma, agresif motorun 1. adımıdır (`compressAggressive()` in
`open-sse/services/compression/aggressive.ts`); bu nedenle Aggressive modunda ve yığılmış bir işlem hattının `aggressive` adımında çalışır. OpenAI biçimindeki `tool` ve `function` mesajlarını ve Anthropic `tool_result` bloklarının içindeki metni sıkıştırır. Her stratejinin `aggressive.toolStrategies` altında kendi anahtarı vardır ve tümü varsayılan olarak açıktır. Gösterge panelinde bu anahtarlar, sıkıştırma açıkken ve varsayılan mod Aggressive iken Caveman sayfasının **Advanced** görünümünde bulunur.

### Yığılmış İşlem Hattı

Yığılmış mod **birden çok motoru art arda** çalıştırır — genellikle önce RTK
(araç çıktısında %60-90 tasarruf), ardından kalan metin üzerinde Caveman (girdide yaklaşık %46 tasarruf). Birlikte bu, **uygun içerik için %78-95 aralığı** anlamına gelir (yukarıdaki Upstream Savings Math bölümüne bakın): `1 - (1 - 0.60..0.90) × (1 - 0.46)` ortalama ≈%89'dur.

#### Nasıl çalışır?

```
Girdi (1000 belirteç)
  → RTK (komut farkındalıklı filtre) → 200 belirteç
    → Caveman (dolgu kaldırma) → 108 belirteç
  → Çıktı (108 belirteç, yaklaşık %89 tasarruf)
```

#### Ne zaman kullanılmalı?

Yığılmış modu şu durumlarda kullanın:

- Araç ağırlıklı iş akışları (ajan tabanlı kodlama, araştırma)
- Maliyete duyarlı toplu işleme
- En yüksek belirteç tasarrufuna ihtiyaç duyduğunuzda

Yığılmış işlem hatları, genel `stackedPipeline` sıkıştırma ayarı üzerinden veya bir yönlendirme kombinasyonuna atanmış adlandırılmış bir sıkıştırma kombinasyonu aracılığıyla yapılandırılır (yukarıdaki Per-Combo Override bölümüne bakın) — bir otomatik kombinasyon `modePack`'i üzerinden değil (bu alan yalnızca otomatik kombinasyon model seçimini yeniden ağırlıklandırır ve `stacked` geçerli bir paket adı değildir).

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
