# Quality Gates Reference (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Bu belge, OmniRoute'taki tüm CI kalite kapıları için yetkili referanstır.
Her kapıyı, neyi doğruladığını, hangi CI işinde çalıştığını, bir ratchet temel çizgisi mi
yoksa geçti/kaldı politikası mı kullandığını ve derlemeyi engelleyip engellemediğini ya da yalnızca danışman niteliğinde olup olmadığını açıklar.

Kısa bir özet ve izin listesi politikası için `AGENTS.md` içindeki
"Quality Gates & Ratchets" bölümüne bakın. Aynı sistemin kritik değerlendirmesi, olgunluk
sınıflandırması ve araçtan bağımsız çoğaltma planı için
[Kalite Kapısı Uygulama Kılavuzu](../ops/QUALITY_GATE_PLAYBOOK.md) belgesine bakın.

---

## Gate envanteri ve yürütme profilleri

### Aday kabulü

CI ve Quality Gates iş akışlarının her biri kararlı bir sonuç üretir: `Gate / CI` ve
`Gate / Quality`. Sürümlendirilmiş kabul politikaları, tüm üst akış işlerini zorunlu veya
danışma niteliğinde olarak listeler. Uygulanabilir bir zorunlu iş başarılı olmalıdır: eksik,
iptal edilmiş, atlanmış, beklemede olan ve bilinmeyen sonuçlar PASS oluşturamaz. Geçerli bir
yalnızca belge veya yalnızca katalog sınıflandırması bir kod şeridini uygulanamaz kılabilir;
kod içermeyen bir PR bunun yerine `test-doc-pinned` işini (`pr-without-code` koşulu)
üstlenir; taslak bir PR kabul edilmiş aday değildir. `hotfix` etiketi kanıt gerekliliğini
ortadan kaldırmaz.

Her iki iş akışı da main/release dallarına yönelik PR'ları, `main` dalına gönderimleri, manuel
çalıştırmayı ve merge-group olaylarını kapsar. Push, dispatch ve merge-group tam seçimi
çalıştırır. `release/**` dallarına yapılan push'lar bunları başlatmaz (2026-10-18): her değişiklik
matrisi zaten kendi PR'ında çalıştırmıştır ve birleştirilmiş bileşim Release-Green'in işidir
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork'lar ve merge grupları, normalde self-hosted
çalıştırıcıları seçen işler için hosted çalıştırıcıları kullanır; kullanıma almadan önce yeterli
hosted kapasitesi doğrulanmalıdır.

Normal bir PR hızlı seçimi çalıştırır. Kabul politikasının `full-code` şeritleri
(package artifact, Electron smoke, Bun SQLite, ecosystem ve protocol clients) yalnızca bir
Mergify kuyruk taslağında veya tam çalıştırmada çalışır:
`gh workflow run ci.yml --ref <branch>`. Entegrasyon paketi (`test-integration`, iki
parça) bu şeritlerden 2026-11-28 tarihinde ayrıldı ve artık hazır durumdaki her kod PR'ında
çalışır: yalnızca omni-queue toplu çalıştırmasında çalıştığı dönemde, bir entegrasyon testini
bozan PR kendi başına yeşil, toplu çalıştırmada ise kırmızı olabiliyordu.

Tarayıcı E2E'si (`test-e2e`, dokuz parça, `e2e-surface` koşulu) aynı nedenle 2026-11-29
tarihinde bu şeritlerden ayrıldı: #21442 bir dashboard iletişim kutusunu değiştirdi, kendi
CI'ında E2E'yi atladı ve omni-queue toplu çalıştırmasında bir spesifikasyonu başarısız kıldı.
Tam çalıştırma, testler dışındaki kodu içeren her fark için bunu yine çalıştırır. Hazır bir PR,
fark E2E yüzeyine dokunduğunda bunu çalıştırır ve `Gate / CI` bunu gerektirir; diğer PR'lar
bunu atlar. Yüzey, tek bir sınıflandırıcı çıktısı olan `e2eSurface` değeridir
(`scripts/quality/classify-pr-changes.mjs` içindeki `touchesE2eSurface()`); hem işin
`if` koşulu hem de kabul koşulu tarafından okunur. PR'ın taban ucunun üzerinde değiştirdiği
şeyleri okur: çalıştırmanın teslim aldığı merge commit'inin dosyalarını, ilk üst commit'ine
göre (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ile geçirilir). Diğer bayraklar
`base.sha..head.sha` değerini okur ve tabanının gerisinde olan bir PR'da bu fark, dalın
ayrılma noktasından bu yana tabanın değiştirdiklerini de ters yönde listeler (#21344, 103
commit geride: 8 dosyaya karşı 333 dosya). Merge commit'inin listesi okunamadığında
`e2eSurface` `true` olur. Yüzey şunları kapsar:

- arayüz: `ui` değişiklik alanı (`src/app/(dashboard)/**` ve
  `src/shared/components/**`), `src/app/api/**` olmadan ve route handler'ları olmadan
  `src/app/**` içindeki geri kalan kısım (dashboard dışındaki sayfalar, layout'lar,
  `globals.css`, hata sayfaları) ve her durumda testleri ile belgeleri hariç olmak üzere
  vendor'lanmış kit `packages/ui-kit/**`;
- her sayfanın geçtiği girdiler: `src/proxy.ts` ve `src/server/authz/**` (authz hattı
  `/login` yolu da dahil olmak üzere her sayfaya erişimi belirler), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (`next`, `react` veya `@playwright/test`
  yükseltmesi uygulamayı ya da paketin kendi çalıştırıcısını değiştirir), testleri ve
  belgeleri hariç olmak üzere `src/i18n/request.ts` ve
  `src/i18n/routeNamespaces.generated.json`;
- paketin kendi dosyaları: buradaki `*.test.*` dosyaları hariç `tests/e2e/**`
  (`ecosystem`, `protocol-clients` ve `system-failover` diğer işlere aittir; Playwright'ın
  `testMatch` değeri `**/*.spec.ts` olduğundan sayılanlar spesifikasyonlar ve bunların içe
  aktardığı yanlarındaki modüllerdir), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` ve `scripts/dev/run-next-playwright.mjs`
  (Playwright'ın başlattığı sunucu).

Kasıtlı olarak dışarıda bırakılanlar; böylece bu tür bir PR yine önce omni-queue toplu
çalıştırmasında E2E spesifikasyonlarını karşılar:

- tek başına `package.json`: betikleri sık değişir ve uygulamayı değiştirmez (bir bağımlılık
  yükseltmesi aynı zamanda sayılan `package-lock.json` dosyasını da değiştirir);
- `public/**`: sunucunun olduğu gibi sunduğu statik dosyalar;
- `src/i18n/messages/**`: yalnızca katalog içeren bir fark kod değildir; bu nedenle E2E işinin
  ihtiyaç duyduğu derleme bunun için çalışmaz ve çeviri dalgası sürüme aittir;
- bu yolların dışındaki paylaşılan hook'lar ve store'lar: içe aktarma grafiği olmadan bunları
  sınırlayan bir yol öneki yoktur;
- arka uç kodu: `src/app/api/**` ve `src/app/**` altında başka yerlerdeki her Next route
  handler'ı (`route.ts`, `.tsx`, `.js`, `.mjs`); örneğin `src/app/a2a/route.ts` ve
  `src/app/healthz/route.ts`. `src/app/(dashboard)/**` altındaki bir handler `ui`
  alanında kalır.

Bu koşul nedeniyle `Gate / CI` öncesinde dokuz parçayı üstlenmesi gereken, yüzeydeki özellik
PR'larına ek PR'lar:

- taslaktan çıktığında `main` dalına yönelik sürüm PR'ı: merge commit'i tüm döngüyü taşır;
- arayüz dosyası veya yukarıdaki girdilerden birini getiren sync-back PR'ları (`main` dalından
  sonraki `release/vX.Y.Z` dalına);
- `config/quality/e2e-timings.json` dosyasını değiştirdiğinde `chore/derived-refresh`
  dalındaki robot PR'ı.

Her JSON makbuzu teslim alınan SHA'yı, iş akışı çalıştırmasını ve denemesini tanımlar.
CLI, checkout/olay SHA uyuşmazlığını reddeder. İş akışı testleri, yeni veya kaldırılmış bir
şeridin sessizce kaybolamaması için politika üyeliğini sonuç işinin `needs` listesine bağlar.
Makbuzlar yayınlama, dağıtım veya mevcut bir danışma tarayıcısının iç işleyişi yerine kendi iş
akışlarını kapsar. Her iki denetim adının dal kurallarında etkinleştirilmesi ayrı bir yönetim
değişikliğidir; bu işlerin eklenmesi tek başına bir dalı korumaz.

### Birleştirme kuyruğu

> **2026-11-19: Mergify birleştirme kuyruğu kullanımdan kaldırıldı** (sahibinin kararı). `.mergify.yml` artık
> bir kuyruk tanımlamıyor ve bir pull request'i birleştiren veya yeniden yazan Mergify komutlarını
> reddediyor. Sürüm PR'leri, omni-queue canlı modda çalışana kadar "Require green gates on the active
> release" ("Etkin sürümde yeşil kapıları zorunlu kıl") depo kural kümesi altında (`Gate / CI` + `Gate / Quality`)
> elle birleştirilir; sonrasında ise omni-queue üzerinden birleştirilir ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)).
> Aşağıda açıklanan Mergify taslaklarını işleyen iş akışı hâlâ `ci.yml` ve `quality.yml` dosyalarında
> bulunur, ancak artık hiçbir Mergify taslağı açılmaz.

`queue` etiketi bir PR'yi Mergify kuyruğuna (`.mergify.yml`) gönderir. Mergify,
`mergify/merge-queue/` dalında bir taslak PR açar, CI burada seçimin tamamını çalıştırır ve özgün PR,
`Gate / CI`, `Gate / Quality` ve `Merge integrity (changelog + generated skills)` başarılı olduğunda
birleştirilir.

Kuyruktan çıkarıldıktan sonra yapılan bir push, PR'yi her zaman yeniden kuyruğa almaz. Üzerine
`@mergifyio queue` yorumunu yazın.

### PR başlığı/gövdesi düzenlemeleri ve yeniden hedeflemeler

`ci.yml`, `quality.yml` ve `api-route-typecheck.yml`, GitHub'ın iki farklı şey için gönderdiği
`pull_request` `edited` olayını dinler:

- **Bir temel değişikliği** (her sürüm dondurma işlemindeki gibi bir yeniden hedefleme). Olay
  `changes.base` değerini taşır. Çalıştırma, paylaşılan eşzamanlılık grubunda yeni temeldeki başlığı
  tıpkı bir `synchronize` gibi doğrular; böylece eski temeldeki eski çalıştırmayı iptal eder.
- **Bir başlık veya gövde düzenlemesi** (`changes.title` veya `changes.body`, `changes.base` yok).
  Botlar her pull request için birkaç tane oluşturur: Mergify kuyruk özetini kendi taslaklarına yazar,
  CodeRabbit özetini yazar, Blacksmith uygulaması alt bilgisini ekler. Böyle bir çalıştırma kendi
  eşzamanlılık grubunu (`-metadata-edit-<run_id>`) alır; bu nedenle aynı başlıktaki gerçek çalıştırmayı
  iptal edemez ve `Merge integrity` dahil her iş atlanır. Çalıştırma `skipped` sonucuyla tamamlanır.

Ne değiştiğini belirtmeyen bir `edited` olayı her şeyi çalıştırır.

Atlanan bir iş, değerlendirilmemiş `name:` ifadesiyle adlandırılır; bu nedenle denetimini tüketicilerin
ada göre okuduğu her iş (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) bir ifade adına sahiptir. Bir düzenleme çalıştırmasının atlanan işi
daha sonra gerekli adı hiç almaz ve gerçek çalıştırmanın denetimi, dal kuralları, Mergify ve
omni-queue için o adın en yenisi olarak kalır. Gerekli ada sahip atlanmış bir denetim, dal kurallarına
geçmiş, Mergify'ye ise başarısız olarak görünür; bu durum bir seferinde (2026-11-04) #18961'in
kuyruktan çıkarılmasına neden oldu. omni-queue, `skipped` sonucuyla tamamlanan bir çalıştırmanın,
o başlıktaki gerçek çalıştırmaların yerine geçmesine izin vermez
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Sözleşme `tests/unit/ci-mergify-candidate.test.mjs` ve
`tests/unit/merge-queue/workflows.test.mjs` tarafından sabitlenmiştir.

### Kabul azaltıcısında korunan kanıt

`scripts/quality/validate-release-acceptance.mjs`, sağlanan bir planı ve manifestlerini azaltır;
planın sürüm hattının tamamını kapsadığını tespit etmez. Raporları, bu plan `VERIFIED` olsa bile
`releaseAcceptance: false` değerini açıkça belirtir. `release-acceptance.yml` iş akışı hâlâ gerçek
derleme, paket, önyükleme veya yükseltme makbuzları yerine gölge fikstürleri kullanır.

CLI, korunan kanıtı doğrulamak için `--evidence-root` gerektirir. Dosyalar
`<evidence-root>/<artifact_id>/<member>` olarak çözümlenir ve SHA-256 ile özetlenir. Kanıt içermeyen
bir PASS kaydı, eksik veya değiştirilmiş bir dosya, güvenli olmayan bir yol ya da bir sembolik bağlantı
doğrulamayı engeller. Eksik dosyalar, başarılı boş günlüklerle eşdeğer değildir. Mevcut SHA/run/attempt
denetimleri bağımsız kalır: eşleşen baytlar eski bir makbuzu geçerli kılmaz. Dosya bütünlüğü,
çalıştırmanın gerçekliğinin veya yapıtaşı yükseltmesinin kanıtı değildir.

### Statik tarama envanteri

Sürümlenen npm takma ad envanteri ve statik tarama üyeliği
`config/quality/gate-manifest.json` içinde bulunur. Betik adlarını ve kesin komutları
`package.json` ile doğrulamak için `npm run check:gate-manifest` komutunu çalıştırın; eklemeler,
kaldırmalar ve komut sapmaları hem yerel kancanın hem de CI'daki değişiklik sınıflandırma işlerinin
başarısız olmasına neden olur. Bir takma ad; iş akışı işi, matris örneği veya test durumu değildir:
bu sayımlar birbirinin yerine kullanılabilir olarak sunulmamalıdır.

Seçilen takma adları çalıştırmadan incelemek için `npm run quality:scan -- --list` veya
`npm run quality:scan:fast -- --list` komutunu kullanın. Çalıştırıcı npm giriş noktasını çağırır;
böylece çalışma zamanı (yapılandırıldığı yerlerde Bun dahil) korunur. Manifest, bu profillerin
dışındaki takma adları ayrı çağrılanlar olarak kaydeder ve bakım komutları salt okunur tarama
profillerinde yasaktır.

Bu profiller yalnızca statik taramayı kapsar. Ürün testlerini, kapsamı, paketlemeyi, harici
denetimleri veya bir adayın sürüm kabulünün tamamını belgelemezler. İş akışına kabul,
bağlantılı `config/quality/admission-policy.json` ve `scripts/quality/admission-verdict.mjs`
kullanılarak yapılır. Sürüm gözlemcisi profilleri ayrı kalır; bunlar için geçerli denetimleri ve
makbuzları bağımsız olarak inceleyin. Gözlemcinin tamamının statik komutları, `audit:deps`,
mutation-test seçimi ve çeviri denetimleri dahil olmak üzere
`config/quality/release-green-static-profile.json` içinde bildirilir. Yükleyici, npm komutlarını
package.json'a ve modellenmiş CI/Quality bildirimlerine karşı doğrular; kabuk belirteçlerini bağımsız
değişkenler olarak çalıştırmak yerine sapmayı reddeder. Gerekli tarayıcı SKIP/INCOMPLETE çıktısı
PASS'i kanıtlayamaz. Profil, harici hariç tutmalarını kaydeder ve barındırılan kapsamın, test
matrislerinin, paket veya dağıtım kanıtlarının yerini almaz. Aşağıdaki düzyazı envanteri bir
başvurudur; bir kapının gerçekten çalıştığının kanıtı değildir.

Betikler `scripts/check/` (politika kapıları) ve `scripts/quality/` (eşik motoru) altında bulunur.
CI için doğruluğun kaynağı `.github/workflows/ci.yml` dosyasıdır.

### Sürüm PR hızlı yolu (`quality.yml`)

`.github/workflows/quality.yml`; main/release PR'larında, `main` dalına yapılan push'larda,
manuel tetiklemelerde ve birleştirme gruplarında CI'ı tamamlar. PR'lar yol filtreli hızlı denetimler kullanır. Kalıcı olarak
devre dışı bırakılan yinelenen derleme kaldırılmıştır; gerçek derleme/paketleme/önyükleme denetimleri CI'da kalır.
Birim test paketi ve vitest yalnızca CI'da çalışır (`Unit Tests (N/16)` ve `Vitest`).

| İş                                               | Kapsam                                                                                                                                                   | Engelleyici          |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | Dokümantasyon/kod PR'ları; API dokümantasyonu referansları ve docs-all                                                                                   | Evet                 |
| `Fast Quality Gates`                             | Kod PR'ları; hiçbir ci.yml işinin çalıştırmadığı statik denetimler, yeni kod gerileme eşikleri, TS7 eşiği, unutulan kardeş testler (tavsiye niteliğinde) | Evet                 |
| `Impacted unit tests (TIA shadow)`               | Kod PR'ları; #8084 için kanıt olarak değişiklikten etkilenen birim testleri (`Gate / Quality` dışında)                                                   | Hayır                |
| `Merge integrity (changelog + generated skills)` | Taslak olmayan PR'lar; değişiklik günlüğü ve oluşturulan becerilerin senkronizasyonu                                                                     | Evet, fork'lar dâhil |

#### Unutulan kardeş testler raporu

`npm run check:forgotten-sibling-tests`, `Fast Quality Gates` işinin tavsiye niteliğindeki bir adımı olarak çalışır ve
test etki haritasının arkasındaki içe aktarma çözümleyicisini yeniden kullanır.
Değiştirilen her üretim modülü için, aday
test pull request farkında bulunmadığında deterministik
`changed module/symbol -> static consumer -> candidate sibling test` zincirlerini raporlar. Markdown özeti ve JSON sonucu,
engelleyici olarak kullanıma sunulmadan önce kalibrasyon amacıyla `forgotten-sibling-tests` iş akışı yapıtı olarak saklanır.

Barrel yeniden dışa aktarımları ve dinamik içe aktarmalar yalnızca çözümleme tanılamalarıdır; hiçbir zaman
engelleyici bir bulgu oluşturmazlar. İncelenmiş istisnalar
`config/quality/forgotten-sibling-allowlist.json` içinde bulunur. Her girdi tüketiciyi ve aday
testi belirtmeli, belirli bir gerekçe sunmalı ve bir GitHub issue'suna veya pull request'e bağlantı vermelidir. Hatalı biçimlendirilmiş girdiler
güvenli biçimde başarısız olur. İstisnalar, silinmiş bir aday testi veya `.skip`/`.todo` ekleyen bir farkı bastıramaz;
assertion zayıflatma ve diğer maskeleme işlemleri, bağımsız olarak engelleyici olan
`check:test-masking` denetiminin sorumluluğunda kalır.

### İş: `lint`

`main` veya `release/**` dallarına yönelik kabul edilmiş PR'lardaki kod değişiklikleri için çalışır. Başarısız olduğunda birleştirmeyi engeller.

| Script (`npm run ...`)            | Doğrulanan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Engelleyici                                   |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:node-runtime`              | Node.js sürümünün desteklenen aralıkta olması                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Evet                                          |
| `check:cycles`                    | `src/` + `open-sse/` genelindeki döngüsel içe aktarmalar (AST tabanlı, tsconfig `paths` çözümlenmiş). Herhangi bir döngü olduğunda yalın çalıştırma 1 koduyla sonlanır ( #15281'den beri güvenli kapanma) ve SCC'leri listeler. CI'ın çalıştırdığı `check:cycles:ratchet`, sayı `quality-baseline.json` dosyasındaki `metrics.cycles` üst sınırını aştığında engeller — şu anda 14, `direction: down`, dolayısıyla yalnızca azalabilir (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Evet (ratchet)                                |
| `check:boundary`                  | `open-sse → src` bağımlılığı: motordan uygulamaya yönelik benzersiz dosyadan dosyaya içe aktarmalar (`scripts/quality/measure-boundary.mjs`; kenar listesi, v4 çekirdek/modül ayrıştırma iyileştirme birikimidir). Yalın çalıştırma, öneri amaçlı rapor sunar (`quality:boundary` ile aynı). CI'ın çalıştırdığı ve `quality.yml` hızlı kapılar ratchet döngüsünde de yer alan `check:boundary:ratchet`, sayı `quality-baseline.json` dosyasındaki `metrics.boundaryOpenSseToSrc` üst sınırını aştığında engeller — ölçülen 771 olarak başlatılmıştır, `direction: down`; `--update` yalnızca değeri düşürür; PR'larda tabana göre (`--base-ref`, aşağıya bakın)                                                                                                                                                                                                                                                                                                                                                                                                                                    | Evet (ratchet)                                |
| `check:route-validation:t06`      | Tüm rotalarda Zod şemalarının bulunması (Tier 6 politikası)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Evet                                          |
| `check:any-budget:t11`            | `@ts-expect-error // any` sayısı bütçeyi aşmıyor (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Evet                                          |
| `check:provider-consistency`      | `providers.ts` içindeki her sağlayıcının `providerRegistry.ts` içinde karşılık gelen bir girdisi vardır (ve izin verilenler listesi kapsamında tersi de geçerlidir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Evet                                          |
| `check:model-lifecycle`           | Elle bakımı yapılan üç yönlendirme tablosu, sürüm denetimine alınmış yaşam döngüsü anlık görüntüsüyle (#11503) tutarlı kalır: `FITNESS_TABLE` (`taskFitness.ts`), `REGISTRY`'nin yönlendirebildiği emekliye ayrılmış hiçbir kimliğe puan vermez; her `BUILT_IN_ALIASES` hedefi `REGISTRY` içinde bulunur ve emekliye ayrılmış kimlikler anlık görüntüsünde bulunmaz; `REGISTRY` içinde hâlâ yer alan her emekli kimlik, `allowedRetiredInCatalog` içinde yönlendirilir veya listelenir; ayrıca hiçbir `DEFAULT_DEGRADATION_MAP` kaynağı ya da hedefi bu anlık görüntüde emekliye ayrılmış olarak görünmez. Bu, bir modelin şu anda canlı bir üst akış tarafından sunulduğunu kanıtlamaz. Çevrimdışı çalışır — `config/quality/model-lifecycle.json` ile karşılaştırır; bu dosya `npm run quality:refresh-model-lifecycle` ile elle yenilenir (ağ gerekir; CI'ye bağlanmamıştır). `allowedRetiredInCatalog` bir azaltma ratchet'idir: yalnızca bir takip göreviyle birlikte giriş ekleyin.                                                                                                          | Evet                                          |
| `check:fetch-targets`             | İstemci tarafındaki `src/` içinde bulunan her `fetch("/api/...")`, gerçek bir `route.ts` dosyasına çözümlenir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Evet                                          |
| `check:deps`                      | Depodaki her `package.json` dosyasındaki `npm install` ile kurulabilen tüm bağımlılıklar `dependency-allowlist.json` içinde yer alır; yeni sabitlenmemiş veya slopsquatting yapan paketler işaretlenir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Evet                                          |
| `audit:deps`                      | Beş bağımsız kilit dosyasının tümü (`root`, Electron, OpenCode plugins v1/v2 ve provider) için npm denetimi yapılır. Yüksek ve kritik önem derecesindeki uyarılar, bu köklerin bir `package.json` veya `package-lock.json` dosyasını değiştiren bir çekme isteğini ve her PR olmayan çalışmayı engeller (gecelik Release-Green, base-red'i açar); diğer çekme istekleri bir uyarı alır. `check:vuln-ratchet` ile paylaşılan `config/quality/dependency-audit-exceptions.json` içindeki incelenmiş ve süresi dolan istisnalar, yalnızca geliştirme amaçlı bir pakete ait listelenmiş, kritik olmayan uyarıları kapsayabilir; aşağıdaki "Bağımlılık uyarısı istisnaları" bölümüne bakın. Eksik veya başarısız denetimler TAMAMLANMADI olarak değerlendirilir ve engellenir. Kapsam başına kilit karmaları ve raporlar saklanır.                                                                                                                                                                                                                                                                      | Evet                                          |
| `check:lockfile`                  | `package-lock.json` bütünlüğü — https kayıt defteri, bütünlük karmaları, ana bilgisayar geçersiz kılmaları yok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Evet                                          |
| `check:licenses`                  | Üretim bağımlılıkları için SPDX lisans izin listesi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Evet                                          |
| `check:tracked-artifacts`         | Derleme yapıtları / işlenmiş `node_modules` sembolik bağlantıları yok (ayrıca husky pre-commit sırasında çalışır; pre-push kasıtlı olarak hafiftir — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Evet                                          |
| `check:ai-attribution`            | PR commit'lerinde, başlığında veya gövdesinde AI/bot `Co-Authored-By` trailer'ı ya da AI üretimi alt bilgisi yok — Hard Rule #16 (`quality.yml` içindeki PR→`release/**` için fast-gates döngüsünde — olay yükünü okur, PR dışındayken işlem yapmaz — ve PR→`main` için `ci.yml` lint'inde yalnızca PR'lara yönelik bir adım; ayrıca husky `commit-msg` hook'u; insan ortak yazarlarına izin verilir; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:vitest-exclusions`         | Her Vitest dışlaması bir takip issue'su belirtir ve `config/quality/vitest-exclusions.json` içinde yer alır (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Evet                                          |
| `check:file-size`                 | Kaynak dosyalar (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` sınırı içinde, test dosyaları (`*.test.ts(x)`) ise `testCap` sınırı içinde kalır; `file-size-baseline.json` içinde dondurulmuş dosyalar (`frozen` / `testFrozen`), kaydedilen boyutlarını aşacak şekilde büyümemelidir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Evet                                          |
| `check:error-helper`              | Yürütücülerde/işleyicilerdeki hata yanıtları `buildErrorBody()` / `sanitizeErrorMessage()` kullanır (Katı Kural #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Evet                                          |
| `check:migration-numbering`       | Migration dosyası adları: eski `001`–`241` serisi dondurulmuştur ve yeni dosyalar `YYYYMMDDHHMMSS_<description>.sql` biçimindedir. PR tabanına göre kaldırılmış bir migration'ı, uyumluluk girdisi olmadan yeniden adlandırılmış bir migration'ı ve sırası dışında olan veya nihai şeması birleşmeli olmayan değiştirilmiş bir migration'ı reddeder. Ayrıca commit, `src/lib/db/migrations/` altında bir dosyayı stage ettiğinde husky pre-commit hook'unda da çalışır (yalnızca adlar, yinelenenler ve dondurulmuş seri; tabanla karşılaştırma CI'da kalır — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:public-creds`              | `publicCreds.ts` dışında sabit OAuth `client_id`/`client_secret` veya Firebase Web anahtarı bulunmaz (Katı Kural #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Evet                                          |
| `check:db-rules`                  | `src/lib/db/` modülleri dışında ham SQL bulunmaz; `localDb.ts` dosyasından barrel import'ları yapılmaz (Katı Kurallar #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Evet                                          |
| `check:known-symbols`             | Dispatch tablolarına kaydedilen sağlayıcı yürütücüleri, yönlendirme stratejileri ve çeviriciler diskteki dosyalarla eşleşir — artıkta kalmış veya bildirilmemiş sembol bulunmaz                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Evet                                          |
| `check:route-guard-membership`    | Alt süreç oluşturan her rota `isLocalOnlyPath()` tarafından sınıflandırılır (Katı Kurallar #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Evet                                          |
| `check:test-discovery`            | Depodaki her `*.test.ts` / `*.spec.ts` dosyası en az bir test çalıştırıcısı tarafından toplanır (ratchet: `test-discovery-baseline.json` içindeki yetim listesi yalnızca küçülebilir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Evet                                          |
| `check:test-tla-order`            | `tests/unit` altındaki hiçbir `node:test` dosyası bir test kaydetmez, üst düzey bir `await` ile karşılaşmaz ve ardından daha fazla test kaydetmez (#18045; ratchet: `test-tla-order-allowlist.json` yalnızca küçülebilir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Evet                                          |
| `check:agent-skills-sync`         | Oluşturulan agent-skills yapıtları kaynak kataloğuyla eşleşir (fark yoktur). Release modu her beceriyi kontrol eder; özellik PR'ı (`pr` modu) yalnızca oluşturulan metnini düzenlediği becerileri kontrol eder — bkz. [Oluşturulan dosyalar ve türetilmiş taban çizgileri](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:provider-asset-provenance` | Sağlayıcı logoları/varlıkları, kaydedilmiş bir kaynak bilgisi girdisi içerir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | JSON yapılandırma dosyaları ayrıştırılır ve depo lint kurallarını karşılar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | Hatasız TypeScript derlemesi (yalnızca bilgilendirici uyarılar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Evet                                          |
| `typecheck:noimplicit:core`       | Katı `noImplicitAny` — ileriye dönük; önceden mevcut birçok çağrı noktası hâlâ açıklama gerektiriyor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Bilgilendirme** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, `src/app/(dashboard)/**` kapsamıyla sınırlıdır (#7033) — `typecheck:core`'un seçilmiş 27 dosyalık izin listesinde hiçbir dashboard TSX dosyası bulunmaz ve `next build` de bunların tür denetimini hiçbir zaman yapmaz (`next.config.mjs`, `ignoreBuildErrors: true` ayarını yapar); bu nedenle buradaki sahipsiz tanımlayıcı gerilemeleri (#6625/#6909) CI tarafından görünmezdi. Donmuş dosya başına/TS kodu başına sayım taban çizgisiyle (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` ile aynı eski kalmış zorunlu kılma düzeni) farkları karşılaştırır — yalnızca taban çizgisindeki sayıların ötesindeki YENİ hatalar geçidi başarısız kılar; önceden mevcut bir hata düzeltildiğinde `--update` ile sayıyı azaltın.                                                                                                                                                                                                                                                                                                                                    | Evet                                          |
| `check:build-typecheck`           | `tsconfig.build.json` üzerinden (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) tüm uygulamanın üretim tür denetimini yapar; `typecheck:core`'un 27 dosyalık izin listesi ve dashboard geçidi bu kapsamı içermez. Farkları `config/quality/build-typecheck-baseline.json` ile karşılaştırır; yeni veya yükseltilmiş dosya başına/kod başına sayı başarısız olur, daha düşük bir sayı sizden sayıyı azaltmanızı ister. Çalışma yeni veya yükseltilmiş bir çift içeriyorsa `--update` işlemi `--force-regressions` iletilmediği sürece reddeder; ayrıca yeni susturulmuş bir dosyayı da `--force-nocheck` iletilmediği sürece reddeder. Böylece yeşil sonuç almak için taban çizgisini genişletmek ile kalıcı bir susturma izni vermek, kasıtlı olarak yapılması gereken iki ayrı işlemdir. Tek başına kullanılan `--force` reddedilir. Ayrıca derleme kapsamını `@ts-nocheck` açısından `config/quality/ts-nocheck-baseline.json` ile karşılaştırarak tarar; çünkü bunu kullanan bir dosya hiçbir tanılamayı bildirmez ve aksi hâlde tüm geçitler tarafından görünmez olur. | Evet                                          |

#### İki tür denetimi programı farklı yanıt verir

`typecheck:core` ve `check:build-typecheck`, farklı seçenekler altında farklı
programları derler ve aynı dosya birinde temiz, diğerinde hatalarla dolu olabilir.

`tsconfig.build.json`, `"strict": false` ayarını yapar; dolayısıyla `noImplicitAny`
kapalıdır. Çekirdek yapılandırma, daha katı seçeneklerle seçilmiş 27 dosyalık bir
izin listesini derler ve her girdinin içe aktarma grafiğini izler; bu nedenle
derleme programında hiç görünmeyen dosyalar burada yine de denetlenir.

Dosyanın türlerinin denetlendiğine karar verirken bunun sonucu önemlidir:
`check:build-typecheck` altında **zero diagnostics
does not mean zero**. 26 dosyadan `@ts-nocheck` kaldırıldığında, bunların 23'ünün
derleme programında temiz olduğu görüldü; bunların on altısında katı programda
yaklaşık 120 örtük-any hatası ortaya çıktı. Bir dosyayı temiz kabul etmeden önce
ikisini de denetleyin.

### İş: `quality-gate`

`lint` işleminden sonra çalışır (lint işinin ESLint raporunu okur); birim parçaları ve
`test-coverage` ile paralel çalışır: kapsam sonuçlarını beklemez. Başarısızlık durumunda
birleştirmeyi engeller.

| Script                       | Doğruladığı                                                                                                                                                                                | Engelleyici                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `quality:collect`            | `quality-metrics.json` üretir (lint işinin raporundan ESLint uyarı/hata sayıları, OpenAPI ve i18n kullanıcı arayüzü kapsamı; bu işte kapsama raporu yoktur)                                | Evet (ratchet'ın upstream'i) |
| `quality:ratchet`            | `quality-baseline.json` içindeki `coverage.*` dışındaki her metrik gerilememiştir (`--allow-missing --except coverage.`; ESLint uyarıları ≤ baseline)                                      | Evet                         |
| `check:duplication`          | Kod yinelemesi (jscpd@4), `quality-baseline.json` içindeki baseline değerini aşmaz                                                                                                         | Evet                         |
| `check:complexity`           | Dosya düzeyindeki çevrimsel karmaşıklık sınırı aşmaz (çekirdek ESLint `complexity` + `max-lines-per-function`)                                                                             | Evet                         |
| `check:cognitive-complexity` | Bilişsel karmaşıklık ratchet'ı (`eslint-plugin-sonarjs`) — ayrı bir ESLint geçişi; CI her ikisini tek `check:complexity-ratchets` adımı olarak birleştirerek çalıştırır                    | Evet                         |
| `check:dead-code`            | Kullanılmayan dışa aktarımlar / dosyalar ratchet'ı (knip), baseline'a göre gerilemez                                                                                                       | Evet                         |
| `check:compression-budget`   | Sıkıştırma kıyaslama bütçesi — motor başına belirteç tasarrufu tabanları gerilemez                                                                                                         | Evet                         |
| `check:type-coverage`        | Yüzde türlendirme ratchet'ı (`type-coverage`) gerilemez; büyük ölçüde `typecheck:noimplicit:core` kapsamını içerir                                                                         | Evet                         |
| `check:codeql-ratchet`       | Açık CodeQL uyarı sayısı gerilemez (`gh api` üzerinden okunur; token olmadan düzgün biçimde atlanır) — yenileme sıklığı ve manuel tetikleme için aşağıdaki "CodeQL ratchet" bölümüne bakın | Evet                         |
| `check:type-scale-ratchet`   | Kit tür ölçeği: 12 px altındaki boyutlar ve yalnızca `src/` içindeki `font-bold` değerleri azalır (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook'ta da bulunur           | Evet                         |

#### Kapsama ratchet'ı `test-coverage` içinde çalışır

`quality-baseline.json` dosyasındaki `coverage.*` metrikleri `quality-gate` içinde değerlendirilmez.
`test-coverage` işi ("Kapsama"), birleştirilmiş raporu (`coverage/coverage-summary.json`) oluşturan
adımdan hemen sonra bunları kendisi değerlendirir:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>`, adı prefix ile başlayan metrikleri tutar; `--except <prefix>` ise diğer tüm
  metrikleri tutar (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.` ile
  toplayıcı, kapsama özetini ve başka hiçbir şeyi okumaz: ESLint taraması ve lint yapıtı yoktur;
  dolayısıyla `test-coverage`, `lint` işine bağlı değildir.
- `test-coverage` içindeki çalıştırma katıdır: `--allow-missing` yoktur; bu nedenle raporun
  içermediği baseline'a ait bir `coverage.*` metriği işin başarısız olmasına neden olur. Hiçbir
  baseline metriğini seçmeyen bir filtre (prefix'te yazım hatası), sıfır metrikle başarılı olmak
  yerine 2 ile çıkar.
- Baseline'daki her metrik, iki işten tam olarak biri tarafından değerlendirilir;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs`, baseline'ı ve `ci.yml` dosyasını
  okur ve iki dilimin çakışması veya bir metriği dışarıda bırakması durumunda başarısız olur.

Bölünme nedeni: `quality-gate`, kapsama özetini yalnızca okuyabilmek için eskiden
`test-coverage` işinin tamamlanmasını bekliyordu; bu da tüm işi CI kritik yolunun sonuna koyuyor ve
`--allow-missing`, eksik bir kapsama raporunu atlanmış bir kapsama ratchet'ına dönüştürüyordu.
Belirleyici ratchet'lar artık birim shard'larında veya kapsama işinde ne olursa olsun çalışır.
Bir kapsama gerilemesi `test-coverage` işinin ("Kapsama" kontrolü) başarısız olmasına neden olur;
artık "Quality Ratchet" değil.

#### Birim kapsaması: shard başına birleştirilir

Her `test-unit` shard'ı kendi ham V8 kapsamasını birleştirir ve `test-coverage`, kararı veren
rapora 16 sonucu birleştirir. Her olayda (bir pull request, push, omni-queue adayı,
`merge_group`, bir dispatch):

- her shard paketlenmemiş V8 kapsamasıyla paketi çalıştırır, bunu mühürler
  (`prepare-v8-coverage.mjs pack`), mühürlenmiş yapıtı tek bir kısmi toplamda birleştirir
  (`prepare-v8-coverage.mjs merge-shard`; kabul, doğrulama ve fold işlemlerinde `prepare` tarafından
  kullanılanlarla birlikte) ve `coverage-partial-<attempt>-<shard>` olarak yükler. Kısmi veri,
  birleştirildiği mühürlenmiş ham manifest'i (`pack-manifest.json`, bayt bayta) içerir. Başarılı bir
  shard başka hiçbir şey yüklemez; başarısız bir shard ise ham dosyalarını
  `failed-unit-coverage-<attempt>-<shard>` olarak yine yükler;
- `test-coverage`, her shard için üreticiyi `select-v8-coverage.mjs <receipt> 16 partial` ile
  seçer (paketleme, birleştirme ve yükleme adımları tamamlanmış, başarılı en son shard denemesi:
  ham yapıtların kendi receipt politikası `v8-shard-partial-provenance-v1` kapsamındaki kuralı),
  bu 16 kısmi veriyi yapıt kimliğiyle indirir, bunları birleştirir
  (`prepare-v8-coverage.mjs combine`) ve yukarıdaki eşiklerle kapsama ratchet'ını kullanarak c8
  raporunu oluşturur.

Kapanma yönünde başarısız olur. `combine`, bir partial eksikse, başka bir denemeye, çalıştırmaya veya adaya aitse, (paketlenmiş ya da ham hash'i) değiştirilmişse, partial adı altında bir ham yapıtsa, receipt'in seçtiği partial değilse, diğerlerinden farklı bir checkout kökü altında birleştirilmişse veya taşıdığı mühürlü manifest dışında ham girdiler, baytlar ya da aday kaynakları belirtiyorsa, c8 çalışmadan önce işi durdurur. `prepare` ve `merge-shard`, bir ham yapıta ait ad altında bulunan partial'ı reddeder ve beklenen her shard instrument edilmiş coverage getirmelidir. Mühürlü manifest'e karşı yapılan kontrol bildirimseldir: partial ile taşıdığı manifestin uyuştuğunu kanıtlar; partial'ın bu ham dosyalardan oluşturulduğunu kanıtlamaz. Bu nedenle eşleşen bir manifest ile yeniden sahte olarak mühürlenmiş bir partial, daha önce sahte bir ham yapıtta olduğu gibi kontrolden geçer. `tests/unit/build/v8-shard-partials.test.mjs` ve
`tests/unit/build/v8-partial-selection.test.mjs` bu retleri sabitler;
`tests/unit/build/ci-coverage-per-shard.test.mjs` iş akışını sabitler ve adımlarını uçtan uca çalıştırır.

Gerçek çalıştırmalarda (46251359087 ve 46277472990) ölçüldü: bir partial 25–29 MB yer kaplarken shard'ın ham yapıtağı 2,6–2,8 GB yer kaplıyordu. Bir shard 40–70 saniye daha uzun çalışır: `merge-shard` 55–90 saniye sürer; onun yerine kullanılan ham yükleme ise 15–26 saniye sürüyordu. Merge içindeyken ölçülen en yavaş shard 27,8 dakika sürdü; bu, her olayda `test-unit` sınırı olan 35 dakikadan yaklaşık 7 dakika daha azdır. Merge adımının iki üst sınırı vardır; böylece takılmış bir merge adımı başarısız olur ve shard yine de ham dosyalarını korur: komut, işin kabuğu içinde `timeout --kill-after=30s 300` altında çalışır ve adımın 6 dakikalık `timeout-minutes` değeri runner aracısının son güvenlik sınırı olarak kalır. Shard 3, b156 adayı için takıldığında aracının sınırı devreye girmedi (142010779551 işi, 30 dakika sonra iş sınırında iptal edildi). Heap'i V8 isolate başına 2048 MB'dir: ana iş parçacığı ve en fazla 4 doğrulama iş parçacığı, runner'ın 16 GB belleği içinde kalır; oysa her biri 8192 MB olduğunda toplam 40 GB gerekiyordu. Zaman `test-coverage` aşamasında geri kazanılır: artık ham yapıtları indirmez (126–259 saniye; 21,8 GB ham yapıt yerine 211 MB partial), önce runner diskini boşaltmaz (52–147 saniye; barındırılan bir runner bu adım çalışmadan önce 87 GB boş alana sahipti) ve artık ham birleştirmeyi çalıştırmaz; bu işlem Merge + report + gate süresini 711–764 saniyeye çıkarıyordu. `combine` ise 26–29 saniye sürdü.

**Sayılardaki tek değişiklik.** Shard başına birleştirme, her fonksiyonun her offset'indeki çalıştırma sayısında tüm ham girdilerin tam birleştirmesiyle uyuşur (o çalıştırmada 87.079 fonksiyon karşılaştırıldı ve hiçbirinde farklı sayı görülmedi); ifadeler, satırlar ve fonksiyonlar için de aynı durum geçerlidir. Ancak bitişik aralıkların nasıl iç içe yerleştirildiği konusunda uyuşmaz: merge kitaplığı, her adımda eşit sayıya sahip bitişik aralıkları birleştirir; dolayısıyla iç içe yerleşim, örneklerin karşılaşma sırasına bağlıdır ve c8 aralık başına bir dal sayar. O çalıştırmada shard başına birleştirme 1.360 daha fazla kapsanmış dal ve toplamda 1.359 daha fazla dal saydı: %84,86, %84,93 oldu (+0,07 puan). Bu gürültü değil, yöntemde tek seferlik bir kaymadır: tam birleştirmenin aynı girdileri yeniden sıralandığında, 159 ham dosyadan oluşan bir örneklemde dal sayısı 10.838 içinde en fazla 5 değişti. Coverage ratchet bundan dolayı değişmez: `coverage.branches` (temel değer 65,08, yön yukarı) yalnızca düşüşte başarısız olur ve `_policy.requireTighten`, (velocity aşamasında) `false` olduğundan `--require-tighten` tavsiye niteliğindedir. Temel değer sürüm tarafından yeniden ölçülür; bu değişiklik tarafından değil.

**Geçişe nasıl karar verildi.** Geçişe kadar shard başına merge, pull request'lerde tam birleştirmenin yanında gölge modunda çalıştı ve `scripts/ci/compare-v8-coverage-shadow.mjs` ikisini karşılaştırdı (`coverage-shadow-compare` yapıtı 14 gün tutuldu). Bunun `acceptable` sonucu ayrıca dal toplamlarının ölçülen sıra gürültüsü içinde kalmasını (%0,05 referansın) gerektiriyordu; yukarıda açıklanan iç içe yerleşim farkı bunu doğası gereği aştığından geçiş ölçütü `equivalent` oldu: aynı girdiler, betikler, fonksiyonlar ve kaynak haritaları; her offset'te aynı sayı; ifadeler, satırlar ve fonksiyonlar da aynı. Tam birleştirme
(`prepare`; bir tür adı verilmediğinde `select-v8-coverage.mjs` bunu hâlâ sunar) ve karşılaştırma yerel kullanım için kalır: aynı mühürlü ham yapıtları her iki şekilde birleştirin ve karşılaştırın.

**Bilinen sınır.** Bir partial dönüşüm kanıtı taşımaz; bu nedenle `combine`, bir shard'ın bir kaynak için kullandığı yerleşimi diğerine yansıtamaz: farklı checkout kökleri altında birleştirilmiş partial'ları baştan reddeder (`partial-checkout-roots-differ`). Barındırılan runner'lar tek bir yol altında checkout yapar; dolayısıyla oradaki shard'lar hiçbir zaman farklı olmaz. Bir pull request'in test shard'larını self-hosted yuvalara gönderen repository değişkeni (2026-10-28'den beri kapalı), bunları farklı yollar altında çalıştırır: açıldığında, her böyle pull request'in Coverage işi, partial'lar bu kanıtı taşıyana kadar bu ret nedeniyle başarısız olur (`docs/ops/RUNNER_BOX.md`).

Çalıştırma sayılarını değiştirdiği bilinen bir durum vardır: blok ayrıntısı taşımayan, fonksiyon düzeyinde ve bir sayı içeren örnek. V8, blok ayrıntısı olmayan fonksiyonları yalnızca hiç çalışmadıklarında bildirir ve 171 bin gerçek fonksiyon örneğinde sayı taşıyan hiçbir örnek görülmedi; artımlı merge bu tür ilk iki örneğin sayısını koruyacağından sonuç, hangi örneklerin önce karşılaştığına bağlı olur.

### İş: `quality-extended`

İş düzeyinde `continue-on-error` bulunmayan karma bir iş: `--ratchet` geçiren bir adım, `quality-baseline.json` ile karşılaştırıldığında ölçülen bir gerileme varsa işi başarısız kılar. Yalnızca `check:circular-deps` ve tarayıcı yükleme adımı tavsiye niteliğindedir (adım düzeyinde `continue-on-error: true`). Harici tarayıcılar `gh release download` ile yüklenir; gitleaks yoksa `check:secrets` kendisini atlar (çıkış 0), `check:vuln-ratchet`, `check:workflows` ve `check:openapi-breaking` ise ölçümleri eksik olduğunda kapanma yönünde başarısız olur.

| Script                   | Doğruladığı                                                                                                                                                                                                               | Engelleme                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `check:circular-deps`    | Döngüsel bağımlılık yoktur (dpdm)                                                                                                                                                                                         | **Tavsiye niteliğinde**                              |
| `check:bundle-size`      | Paket boyutu sınırı aşmaz; ölçülemeyen boyut da başarısız olur                                                                                                                                                            | **--ratchet ile engelleyici**                        |
| `check:secrets`          | Gizli bilgi taraması (gitleaks) — ikili dosya yoksa atlanır                                                                                                                                                               | **--ratchet ile engelleyici**                        |
| `check:vuln-ratchet`     | Bağımlılık güvenlik açıkları (osv-scanner) gerilemez — ölçüm yapılmamışsa `--ratchet`, INCOMPLETE (çıkış 2) olarak başarısız olur                                                                                         | **--ratchet ile engelleyici**                        |
| `check:workflows`        | İş akışı lint denetimi (actionlint + zizmor); eksik/bozuk tarayıcılar, geçersiz raporlar veya eksik ratchet temeli INCOMPLETE olarak başarısız olur. Geçerli bulgular, seçilen strict/advisory/ratchet politikasını izler | Çalıştırma gerekli; CI'da zizmor ratchet engelleyici |
| `check:openapi-breaking` | Sabitlenmiş olay commit'lerine karşı genel API sözleşmesi (PR birleştirme tabanı, push öncesi, merge-group tabanı; zamanlanmış/manuel checkout işlemlerinde ilk üst öğe); gerekli ölçüm yapılamazsa başarısız olur        | **--ratchet ile engelleyici**                        |

### İş: `docs-sync-strict`

`main` veya `release/**` için kabul edilen PR'lerdeki doküman ya da kod değişiklikleri için çalışır. Başarısızlık durumunda birleştirmeyi engeller.
`quality.yml` içindeki `docs-gates` işi de bu değişiklikler için `check:docs-all` komutunu çalıştırır.

| Script                         | Doğruladığı                                                                                                                                                                                             | Engelleme                           |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:docs-all`               | Aşağıdaki 6 alt kapıyı sıralı olarak çalıştıran üst kapı                                                                                                                                                | Evet                                |
| ↳ `check:docs-sync`            | CHANGELOG ve OpenAPI sürüm tutarlılığı, PR kökü düzenlediğinde katı `llm.txt` yansımaları ve sürüm modunda tam yansıma denetimleri                                                                      | Evet                                |
| ↳ `check:docs-counts`          | Metindeki sayımlar (sağlayıcı sayısı, geçiş sayısı vb.). İki mod: özellik PR'lerinde `pr`, diğer durumlarda `release` — aşağıdaki "Türetilmiş değerler" bölümüne bakın                                  | Evet                                |
| ↳ `check:env-doc-sync`         | `.env.example` içindeki her ortam değişkeni bir doküman tablosunda belgelenmiştir ve bunun tersi de geçerlidir                                                                                          | Evet                                |
| ↳ `check:deprecated-versions`  | Açıkça OmniRoute'a atfedilen sürümleri (3.6.x ve öncesi) bildirir. Tarihleri yok sayar.                                                                                                                 | Yalnızca `--strict` ile             |
| ↳ `check:doc-links`            | Dokümanlardaki dahili markdown bağlantıları gerçek dosyalara çözümlenir (`[text]`/`(path)` biçimi)                                                                                                      | Evet                                |
| ↳ `check:fabricated-docs`      | Dokümanlarda belirtilen rotalar, ortam değişkenleri, CLI komutları, hook adları ve dosya yolları kod tabanında mevcuttur. `--strict` ile zorunlu kapı uygulanır; bayrak olmadan yumuşak başarısız olur. | CI'da `--strict` aracılığıyla Evet) |
| `check:cli-i18n`               | CLI `t()` anahtarları `bin/cli/locales/en.json` içinde mevcuttur (her iki modda); pt-BR / zh-CN / zh-TW eşliği yalnızca sürüm modunda `en.json` ile karşılaştırılır                                     | Evet                                |
| `check:openapi-coverage`       | OpenAPI belirtimi, gerçek rotaların ratchet ile belirlenmiş tabanının en azını kapsar                                                                                                                   | Evet                                |
| `check:openapi-security-tiers` | `openapi.yaml` içindeki güvenlik katmanı açıklamaları `routeGuard.ts` sınıflandırmalarıyla tutarlıdır                                                                                                   | **Tavsiye niteliğinde**             |
| `check:openapi-routes`         | `openapi.yaml` içindeki her yol gerçek bir `route.ts` dosyasına çözümlenir (halüsinasyon karşıtı)                                                                                                       | Evet                                |
| `check:docs-symbols`           | `docs/**/*.md` içindeki her `/api/...` başvurusu gerçek bir `route.ts` dosyasına çözümlenir (halüsinasyon karşıtı)                                                                                      | Evet                                |
| `i18n translation drift`       | `docs/i18n/**` yansımaları ile `.i18n-state.json` karşılaştırması — PR'lerde tavsiye niteliğinde (yansımalar çeviri dalgası tarafından yenilenir), push ve gecelik çalıştırmalarda katıdır              | PR'lerde **Tavsiye niteliğinde**    |

#### Çeviri yansımaları türetilmiş dosyalardır (PR modu ve sürüm modu)

Çeviri dalı (`docs/i18n-*` / `chore/i18n-*`, zamanlanmış
`i18n-mirror-refresh.yml` dâhil) ve sürüm yenilemesi, çevrilmiş yansıları ve `.i18n-state.json` dosyasını yeniden yazar.
Kök `llm.txt` dosyasını değiştiren özellik PR'ları, onun mekanik kopyalarını da kaydeder. Yansı kapıları,
modlarını `scripts/check/lib/gateMode.mjs` üzerinden şu sırayla çözümler: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, ardından Actions olayı. Yerel çalıştırmalar varsayılan olarak `release` modundadır.

- `check:docs-sync`, her denetimi release modunda çalıştırır. PR modu, package.json/OpenAPI
  sürümlerini, kök CHANGELOG başlıklarını ve geçerliliğini yitirmiş belgeleri denetler. `config/quality/derived-paths/*.json` içinde
  çeviri yazarı olarak tanımlanmış bir head dalı, her iki yansı denetimini de katı biçimde çalıştırır. `llm.txt` dosyasını veya kopyalarını
  değiştiren bir PR, katı `llm.txt` denetimini; çevrilmiş CHANGELOG yansısını değiştiren bir PR ise katı CHANGELOG denetimini çalıştırır. Her iki belge işi de
  Actions PR birleştirme commit'inin ilk üst öğesini fark tabanı olarak kullanır. Bir PR kök `llm.txt` dosyasını değiştiriyorsa
  `node scripts/i18n/sync-llm-mirrors.mjs` komutunu çalıştırın ve çıktısını kök değişiklikle birlikte commit'leyin. Diğer
  PR'larda tutarlılık denetimi, her yansı mevcut olduğunda, `llm.txt` dosyasından devralınan farklılıklara izin verir;
  `---` ayırıcısını korur ve ya kök gövdeyi ya da çoğu yansının ortak kullandığı gövdeyi taşır.
- `check:pr-derived-paths`, commit'lenmiş kopyalar taban sürümlerinden alınan kopyalayıcı çıktısıyla, yerel ayar
  başlıkları da dâhil olmak üzere eşleştiğinde, kök `llm.txt` değişikliğinin yanında bu mekanik kopyalara izin verir.
  Diğer çeviriler mevcut türetilmiş aile kurallarını izler.
- Pre-commit kancası `check-docs-sync.mjs --mode=pr` çalıştırır; çünkü düz bir yerel çalıştırma,
  tabandan devralınan eski bir yansının, çeviri dalgası çalışana kadar sonraki her commit'i engelleyeceği
  release moduna varsayılan olarak ayarlanır. Aynı kural, Husky kancası tarafından çalıştırılan mod farkındalığına sahip tüm kapılar için de geçerlidir;
  kanca `--mode=pr` geçirir ve release modu çalıştırmaları katı sonucu sağlar.
- Yansı içeriği birim testleri (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release modu her yerel ayarı doğrular. PR modu yalnızca `.i18n-state.json` dosyasına göre İngilizce kaynakla
  güncel olan yansıları doğrular (dosyanın tamamının özeti veya testin sabitlediği bölümün kaydedilmiş bölüm özeti)
  ve eski olanları bir gerekçeyle atlar. `target_hash` köken denetimleri her iki modda da tüm yerel ayarlar için çalışır. Güncellik, her bir `## `
  bölümü için ayrı ayrı tutulur; birim `run-translation.mjs` özetleri hesaplar. Uzun bir bölüm (bu dosyanın kapı envanteri
  yaklaşık yarısını oluşturur), o bölümdeki herhangi bir düzenlemenin bu yansıları eski hâle getireceği ve bir sonraki dalgaya kadar PR modundaki
  doğrulamalarının atlanacağı anlamına gelir. İngilizce kaynakta artık bulunmayan bir sabitleyici, dosyanın tamamının karşılaştırılmasına geri döner.
- `i18n translation drift` — PR'larda tavsiye niteliğindedir; push, nightly ve sürüm kesimi sırasında katıdır; böylece
  eski bir yansı sürüm içinde yayımlanamaz.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` olarak da dışa aktarılır ve `--dry-run` seçeneğine sahiptir),
kaynağını değiştiren PR'da `llm.txt` yansısını yeniden yazar. Sürüm yenilemesi, çeviri dalgası ve zamanlanmış
`i18n-mirror-refresh.yml` de bunu çalıştırır. Zamanlanmış yenileme, devralınan farklılıkları kuru çalıştırmayla algılar
ve `check:docs-all` öncesinde kopyaları senkronize eder.

`docs/diagrams/` altındaki on iki README SVG'si oluşturulur (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` tümünü yeniden oluşturur). Her biri, commit'lenmiş dosya release modunda eski olduğunda başarısız olan
bir bayt karşılaştırmalı birim testine (`tests/unit/docs/readme-*-svg.test.ts`, `test-unit` işi) sahiptir; bir PR'da
`check:generated-artifacts`, PR'ın düzenlediği bir SVG'yi değerlendirir ve tabanın farklılığı sürüm yenilemesine bırakılır
(bkz. [Sürüm sırasında yazılan oluşturulmuş dosyalar ve türetilmiş tabanlar](#generated-files-and-derived-baselines-written-at-release)) — `check:docs-counts` ise kanonik sayıları
`<text>` düğümlerinden okur — bu nedenle dış hat oluşturma adımı, dış hatları oluşturulmuş her dizenin dosyada görünmez bir `<text>` olarak kalmasını sağlar. SVG kanonik sayı denetimi,
`SVG_DIAGRAM_FILES` içinde listelenen dosyaları (`scripts/check/check-docs-counts-sync.mjs`) okur: `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg` ile `public/images/tier-flow-dark.svg` ve `tier-flow-light.svg`; `free-forever`, katalog girdisi,
yinelenen havuz ve puanlama etkenleri iddiaları ayrıca `promise-pillars.svg`, `free-tier-budget.svg` ve
`strategies-grid.svg` dosyalarını da okur. Bu oluşturucuların çizdiği sayılar (sağlayıcı toplamı, MCP araçları, yönlendirme stratejileri, ücretsiz kalıcı sağlayıcılar, …)
`docs/reference/derived-facts.json` olgular anlık görüntüsünden `scripts/docs/readmeFacts.mjs` aracılığıyla gelir;
değişmez değerlerden gelmez. Bu nedenle herhangi bir daldaki bir diyagramın yeniden oluşturulması, commit'lenmiş dosyayı yeniden üretir.
`free-tier-budget.svg`, satırlarını aynı anlık görüntüden (`code.freeTierBudget`, olgular yoklamasının kaydettiği katalog özeti) çizer;
dolayısıyla `FREE_MODEL_BUDGETS` değişikliği, CI'ı kırmızıya çevirmek yerine bir sonraki yenilemede karta ulaşır.

### Türetilmiş değerler: `pr` ve `release` kapı modları

Bir özellik PR'ı, tabanının durumuna bağlı olan hiçbir değeri yazmaz: sağlayıcı, taşıma,
MCP aracı ve strateji sayıları, README SVG sayıları, olgular anlık görüntüsü. Bunların tümünü tek bir adım yeniden hesaplar;
bu adım, sürüm ve nightly türetilmiş yenileme PR'ı tarafından çalıştırılan `npm run release:refresh-derived` komutudur.
Dolayısıyla **sürümler arasında taban, tasarım gereği canlı kodun gerisindedir** ve türetilmiş değerleri canlı kodla karşılaştıran
bir kapı veya test, başka bir geliştirici bir sağlayıcı ekledikten sonraki her PR'da başarısız olur. Bu nedenle türetilmiş değerleri
değerlendiren kapılar, `scripts/check/lib/gateMode.mjs` tarafından çözümlenen (ilk eşleşme kazanır) iki moddan birinde çalışır:

1. Komut satırında `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` ortam değişkeni (`pr` veya `release`);
3. GitHub Actions olayından otomatik olarak: başı `release/v*` olmayan bir `pull_request`,
   bir `merge_group` veya `omni-queue/**` öğesine yapılan bir push → `pr`; diğer her şey (push, zamanlama,
   dispatch, sürüm PR'ı `release/v* → main`, herhangi bir yerel çalıştırma) → `release`.

`check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) her modda hangi durumlarda başarısız olur:

| Mod       | Başarısız olur                                                                                                                                                                                                                                                                                                                                                                                                                                         | Canlı gerçeklere ihtiyaç duyar |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| `release` | Ağaçtan toplanan gerçeklerle sıkı eşitlik sağlayan her denetim (kapının her zaman sahip olduğu davranış): güncel olmayan bir sayı, sürüm, kapsam alt sınırı veya SVG sayısı STRICT sapmadır                                                                                                                                                                                                                                                            | Evet                           |
| `pr`      | Yalnızca değişikliğin yaptığı şey, aynı iddia çıkarıcılarıyla PR tabanına göre karşılaştırılır: (1) o denetim ve dosya için tabanda bulunmayan yönetilen bir değer ("PR yönetilen bir sayıyı düzenledi — satırı taban metnine geri yükleyin"); (2) tabanın taşıdığı ve başlığın kaybettiği gerekli bir iddia. Gerçeklere ihtiyaç duymayan içerik değişmezleri release modundaki gibi çalışır; yalnızca release'a özgü denetimler listelenir ve atlanır | Hayır                          |

Aracı talimat dosyalarında hiçbir türetilmiş sayı bulunmaz: `AGENTS.md`, `llm.txt` (ve
`docs/i18n/*/llm.txt` kopyaları), bs `AGENTS.md` çatalı, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` ve her `skills/*/SKILL.md`, kaynak dosyaya
(örneğin `src/shared/constants/routingStrategies.ts` içindeki `ROUTING_STRATEGY_VALUES`) ve bunun yerine
`npm run facts` komutuna yönlendirir. "Türetilmiş sayı yok (aracı talimat dosyası …)" değişmezi, her iki
modda da bir sayı (sağlayıcılar, geçişler, MCP araçları ve kapsamlar, yönlendirme stratejileri, puanlama
etkenleri, mod paketleri) bulunduğunda başarısız olur; böylece release yenilemesinin bir talimat dosyasını
yeniden yazması gerekmez.

`pr` modunda yazıcı dalları yönetilen değerleri düzenleyebilir: `chore/derived-*` (gecelik yenileme
PR'ı), `release/v*` ve çeviri dalgaları `docs/i18n-*` ile `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Kuyruk toplu işlemleri (`merge_group`, Mergify taslakları,
`omni-queue/**`) yeniden değerlendirilmez: kapının zaten tek tek değerlendirdiği PR'ları toplarlar.

Çıkış kodları: `0` temiz · `1` STRICT sapma (`--strict` ile soft sapma da dahil) veya yönetilen değer
ihlali · `2` altyapı — kod gerçekleri toplanamadı (`tsx` yoklaması başarısız oldu ya da zaman aşımına
uğradı; zaman aşımı `OMNIROUTE_FACTS_TIMEOUT_MS`, varsayılan 600000 ms'dir) veya CI'da PR farkının
tabanı çözümlenemedi. Çıkış kodu 2 hiçbir zaman belge farklılığı anlamına gelmez: işi yeniden
çalıştırın veya ortamı düzeltin.

Her modun çalıştığı yerler:

| Nerede                                                                                                | Mod                                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Özellik PR'ı — `ci.yml` işi `docs-sync-strict`, `quality.yml` adımı "Docs accuracy"                   | `pr` (otomatik); iş tabanı `BASE_SHA` olarak geçirir ve `fetch-depth: 2` ile checkout yapar                                                                                                                            |
| `merge_group`, `omni-queue/**` adayları, birleştirme treninin tam geçit listesi                       | `pr`                                                                                                                                                                                                                   |
| Sürüm PR'ı (`release/v* → main`), push'lar, zamanlanmış ve manuel çalıştırmalar                       | `release`                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                          | HARD öğeleri `OMNIROUTE_GATE_MODE=pr` ile çalışır ("taban bozuldu mu?"); DRIFT öğesi `derived-refresh`, `npm run release:refresh-derived -- --check` komutunu çalıştırır (strict görünüm, hiçbir zaman base-red açmaz) |
| Release (`/generate-release` aşamaları 0a ve 1; skill bağlantısı ayrı bir sahip-onaylı değişikliktir) | `npm run release:refresh-derived` türetilmiş dosyaları yazar; ardından sürüm PR'ının kendi kontrolleri `release` modunda çalışır                                                                                       |
| `nightly-derived-refresh.yml` (günlük, en yüksek `release/vX.Y.Z`, release-freeze altında atlanır)    | `npm run release:refresh-derived -- --profile=nightly`; fark olduğunda `chore/derived-refresh` dalından açık TUTULAN BİR PR bırakır; hiçbir zaman birleştirmez                                                         |

Arkasındaki komutlar:

- `npm run facts`, her türetilmiş sayıyı JSON olarak yazdırır (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` tek bir değer yazdırır, `--snapshot` canlı ağaç yerine kaydedilmiş anlık görüntüyü okur. Gerçekler toplanamazsa çıkış kodu 2'dir.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) türetilmiş
  dosyaları tek geçişte, şu sırayla yeniden hesaplar (`--only=` için adım kimlikleri): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (anlık görüntü), `docker-pulls`, `numbers`
  (counts geçidinin yeniden yazma planı belgelere uygulanır, ardından bunların `docs/i18n/`
  aynalarına taşınır), `readme-diagrams`, `skills` (oluşturulan `SKILL.md`), `e2e-timings` (ağaç
  `syncE2eTimings` gönderene kadar atlanır), `ui-keys` (`en.json` tarafından bırakılan anahtarları budar ve
  `--rewritten-since=<ref>` ile — varsayılan `origin/main` — son sürümden bu yana yeniden yazılan
  İngilizce değerleri yeniden kuyruğa alır; değerler aynı çalıştırmada ortamda veya `.env` içinde yapılandırılan arka uç
  (`OMNIROUTE_TRANSLATION_*`, yalnızca bu anahtarlar okunur) ya da Google motoru tarafından çevrilir. Arka uç
  olmadan hiçbir zaman `__MISSING__` işaretleri yazmaz: release profili başarısız olur, nightly anahtarları atlar ve
  `--allow-untranslated` bunları kasıtlı olarak yazar), `llm-mirrors` ve `verify-generated` (bir yazma işleminden
  sonra release modunda `check:generated-artifacts` ve `check:agent-skills-sync` başarılı olmalıdır; `--check` içinde
  ve `--only` bunu dışarıda bıraktığında atlanır; başarısızlık çıkış kodu 2'dir). `changelog` adımı isteğe bağlıdır
  (`--with-changelog`, yalnızca release profili). `--profile=nightly` hiçbir sürüm iddiasına dokunmaz.
  `-- --check` ile hiçbir şey yazmaz ve herhangi bir dosya değişecekse veya yönetilen bir değerin elle düzenlenmesi
  gerekiyorsa çıkış kodu 1 ile sonlanır (her ikisini de listeler); altyapı hatasında çıkış kodu 2'dir.
  `--json` sonucu JSON olarak yazdırır. `docker-pulls` adımı Docker Hub'da
  `diegosouzapw/omniroute` ve `cheaperinference/omniroute` çekme sayılarını toplar ve biçimlendirilmiş rozeti
  `docs/badges/docker-pulls.json` dosyasına yazar. Adım `--check` içinde atlanır ve
  Docker Hub isteği başarısız olursa yenileme, mevcut rozet dosyasını olduğu gibi koruyarak devam eder.
- `docs/reference/derived-facts.json`, son yenilemenin kullandığı gerçeklerin anlık görüntüsüdür. Yalnızca
  yenileme bunu yazar. README SVG oluşturucuları bunu okur ve PR zamanı birim testleri kaydedilmiş belgeleri ve
  oluşturulan dosyaları canlı kodla değil, bununla karşılaştırır. Paketin tek canlı karşılaştırması,
  `tests/unit/check-docs-counts-sync.test.ts` içindeki "sürüm yenilemesi döngüyü kapatır" testidir: canlı gerçeklerle
  yenilemenin bellekte uygulanan yeniden yazma planı, bildirmediği hiçbir STRICT sapma bırakmaz ve yeniden planlama
  hiçbir şeyi değiştirmez.

Yerel olarak yeniden üretmek için (yerel çalıştırma varsayılan olarak `release` kullanır):

```bash
npm run check:docs-counts                                       # release: strict, canlı gerçekler
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # bir özellik PR'ının değerlendirildiği durum
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # sürümün yeniden yazacağı şeyler
```

Çözümlenebilir bir taban olmadan (`BASE_SHA`/`BASE_REF` yoksa, yerel `origin/release/v<version>` yoksa) yerel
`pr` çalıştırması bir uyarı yazdırır ve başarısız olmak yerine farkı atlar.

### İş: `i18n-ui-coverage`

| Betik                                | Doğrular                                                                                                                                                                                                                     | Engelleme                       |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check-ui-keys-coverage` (satır içi) | UI i18n anahtar kapsamı ≥ %65                                                                                                                                                                                                | Evet (her iki modda)            |
| `check:ui-icu`                       | Her UI kataloğundaki her ileti `IntlMessageFormat` ile derlenir                                                                                                                                                              | Evet (her iki modda)            |
| `check-ui-value-drift` (satır içi)   | Yeniden yazılmış bir İngilizce **değer**, geride güncelliğini yitirmiş bir çeviri bırakmaz                                                                                                                                   | Evet (yalnızca release modunda) |
| `check-new-key-coverage` (satır içi) | **Yeni** bir İngilizce anahtar her yerel ayarda çevrilmiştir — bir `__MISSING__:` işareti reddedilir                                                                                                                         | Evet (yalnızca release modunda) |
| `check-key-completeness` (satır içi) | Her UI kataloğu (ve `--catalog=cli` ile her CLI kataloğu), `en.json` dosyasının anahtar kümesini eksiksiz olarak taşır; `pr` modunda, PR'nin değiştirdiği her katalog birleştirme tabanındaki kendi sürümüne göre denetlenir | Evet (her iki modda)            |
| `check-translation-ratio`            | Yerel ayar başına gerçek çeviri oranı (izin verilenler listesinin dışındaki İngilizceyle aynı / yer tutucu / eksik değerler), `config/quality/i18n-translation-baseline.json` + tolerans değerini aşmamalıdır                | Evet (yalnızca release modunda) |

`fetch-depth: 0` gerektirir — değer kayması denetimi `en.json` dosyasını birleştirme tabanıyla karşılaştırır.

**İki mod (2026-11-13 tarihinden beri).** Bir özellik PR'si `en.json` (ve
`bin/cli/locales/en.json`) dosyasına anahtar ekler veya anahtarları yeniden yazar ve başka hiçbir yerel ayara dokunmaz; `check:pr-derived-paths` (`pr-test-policy` işi, `config/quality/derived-paths/translation.json` ailesi), bunu yapan bir özellik PR'sinde başarısız olur. Diğer yerel ayarlar, `scripts/i18n/sync-ui-keys.mjs` içindeki `syncUiKeys()` işlevini çağıran `release:refresh-derived` tarafından sürüm başına bir kez tamamlanır (eksik anahtarları ekler, kaldırılanları temizler, yeniden yazılan İngilizce çevirilerini `rewrittenSinceRef` ile işaretler, çevirir) veya bir çeviri dalgası tarafından tamamlanır. Denetimler modu `scripts/check/lib/gateMode.mjs` dosyasından okur: `pr` modunda (özellik PR'leri,
`merge_group`, `omni-queue/**`) yukarıdaki release modu denetimleri `SKIP reason=pr-mode` yazdırır ve 0 koduyla çıkar; `release` modunda (sürüm PR'si, `main` dalına gönderimler, `workflow_dispatch`, yerel çalıştırmalar) eskisi gibi katıdır ve sürüm PR'sinde fark duyarlı denetimlere `BASE_REF=origin/main` verilir; böylece döngünün eklediği veya yeniden yazdığı her anahtarı değerlendirirler. Özellik PR'si kararını yerel olarak `--mode=pr` ile önizleyin.

`pr` modunda hâlâ yerel ayar kataloglarını değiştiren bir PR (bir çeviri dalgası, sürüm yenilemesi, yalnızca çeviri düzeltmesi) atlanmaz: `check-key-completeness`, değiştirdiği her kataloğu birleştirme tabanındaki aynı katalogla karşılaştırır (`scripts/i18n/lib/touched-catalogs.mjs`) ve kataloğun kaybettiği bir anahtar, `en.json` dosyasının içermediği bir anahtar, gerçek bir çevirinin `__MISSING__:` işaretine veya İngilizce metne dönüşmesi ya da PR'nin dokunmadığı bir İngilizce dizenin yer tutucularını/etiketlerini artık karşılamayan bir değer bulunması durumunda başarısız olur. PR'de yeni olan bir katalog, `en.json` dosyasının anahtar kümesinin tamamını taşımalıdır. Bu, PR'nin dokunduğu kataloglar için oran ve CLI eşliği denetimlerinin göreceği durumu kapsar.

Yerel ayar eşliği birim testleri (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`), `tests/_helpers/localeParityMode.ts` üzerinden aynı modları izler: `pr` modunda anahtar eşliği iddialarını atlar ve İngilizcesi birleştirme tabanından beri değişen anahtarların yer tutucu eşliğini sürüm yenilemesine bırakır (birim testi işinin sığ checkout'u bunu okuyamıyorsa her anahtar). Bu yardımcı, moda bağlı atlama yapılmasına izin verilen **tek** onaylı mekanizmadır:
`check:test-masking`, `.skip(` ve `{ skip: true }` ifadelerini sayar ancak döndürdüğü hesaplanmış
`{ skip: "<reason>" }` ifadesini saymaz; bu nedenle `tests/unit/locale-parity-mode.test.ts`, bunu kullanmasına izin verilen testlerin listesini sabitler — yeni bir tane eklemek, bu listede incelenmiş bir düzenlemedir.

#### `check-ui-value-drift` — güncelliğini yitirmiş çeviri denetimi

Diğer denetimlerin yapısal olarak göremediği tek i18n gerilemesini yakalar: bir İngilizce değer yeniden yazılır ve önceki İngilizce metinden türetilen çeviriler geride kalır; böylece İngilizce dışındaki kullanıcılar kendinden emin ifadelerle yazılmış ancak artık yanlış olan metni okumaya devam eder.

Bu özellik gerçekten kullanıma sunuldu. `oauthModal.googleOAuthWarning`, Antigravity
oturum açma yardımcısı eklendiğinde (#5203) yeniden yazıldı; **43 yerel ayarın 39'u**, operatörlere "full URL'yi kopyalayıp aşağıya yapıştırmalarını" söyleyen metni korudu — bu sağlayıcıda tamamlanamayan bir akış. #8463'e kadar fark edilmedi, çünkü:

- `sync-ui-keys`, yalnızca **eksik** olan anahtarları tamamlar; güncelliğini yitirmiş olanları hiçbir zaman yenilemez;
- `check-ui-keys-coverage`, anahtarın _varlığını_ sayar; dolayısıyla güncelliğini yitirmiş bir çeviriyi kapsanmış olarak puanlar;
- `check-translation-drift`, `docs/i18n/<locale>/**.md` belge yansımalarını izler —
  `src/i18n/messages/*.json` dosyalarını hiçbir zaman okumaz. `docs-sync-strict` işinde çalışır: PR'lerde bilgilendirici, gönderimlerde ve gece çalıştırmalarında katıdır; çeviri dalgası yansımaları yeniler, özellik PR'sini değil.

**Temel alınan sürüm değil, fark duyarlı.** Birleştirme tabanındaki `en.json` ile
çalışma ağacını karşılaştırır; İngilizce değeri değişen her anahtar için, hâlâ
değiştirilmemiş bir çeviri barındıran yerel ayar eskimiş kabul edilir. Bu yaklaşım,
**önceden var olan borcu dondurur** — bir fark, uzun süredir var olan bir çevirinin
hangi eski İngilizce metinden geldiğini ortaya çıkaramaz; bu nedenle kapı yalnızca
mevcut değişikliğin dokunduğu öğeleri değerlendirir. Alternatif olan anahtar başına
bir karma tabanı, yaklaşık 600 KB'lık oluşturulmuş bir dosyaya (mevcut en büyük tabanın
3 katı) mal olur ve her i18n PR'ında değişiklik üretir.

Bunu karşılamanın iki yolu vardır:

1. etkilenen çevirileri güncellemek veya
2. bunları `__MISSING__:<new english>` olarak ayarlamak — çalışma zamanı düzeltilmiş İngilizce
   metni sunar (`src/i18n/request.ts::deepMergeFallback`, #7258) ve anahtar çeviri kuyruğuna alınır.

Dizenin **anlamı** değiştiyse **anahtarı yeniden adlandırmayı** tercih edin: yeni bir anahtar,
eskimiş bir çeviriyi devralamaz. #8463'ün kullandığı yöntem budur.

```bash
npm run i18n:check-value-drift          # katı (CI'nin çalıştırdığı)
npm run i18n:check-value-drift:warn     # yalnızca raporla
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Taban kataloğu okunamadığında (taban referansı olmayan sığ klon) `SKIP reason=base-unresolved`
ile 0 durum koduyla çıkar; bu davranış `check-openapi-breaking` ile aynıdır. Yalnızca sürüm
modunda: bir özellik PR'ı İngilizce metni yeniden yazar ve burada durur; sürüm yenilemesi,
geride bıraktığı çevirileri işaretler (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`,
aynı `findStaleTranslations`).

### İş: `i18n`

Tam i18n doğrulama matrisi (yerel ayar başına bir iş). İşin tamamı danışma amaçlıdır.

| Betik                           | Doğruladığı şey                    | Engelleme                                               |
| ------------------------------- | ---------------------------------- | ------------------------------------------------------- |
| `validate_translation.py quick` | Yerel ayar başına çeviri bütünlüğü | **Danışma amaçlı** (tüm işte `continue-on-error: true`) |

### İş: `pr-test-policy`

Yalnızca çekme isteklerinde çalışır.

| Betik                  | Doğruladığı şey                                                                                                                                            | Engelleme |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` veya `bin/` altındaki üretim kodunu değiştiren PR'lar test içermeli veya testleri güncellemelidir (Katı Kural #8)         | Evet      |
| `check:test-masking`   | Değiştirilen test dosyalarının toplam assert sayısını azaltmaması veya `assert.ok(true)` totolojileri eklememesi                                           | Evet      |
| `check:pr-evidence`    | PR gövdesinin değişiklik için test/VPS kanıtına atıfta bulunması (PR metnini grep'leyerek Katı Kural #18'i mekanikleştirir — kırılgandır, Backlog'a bakın) | Evet      |

### İş: `test-vitest`

`build` sonrasında çalışır. Başarısız olduğunda birleştirmeyi engeller.

| Paket            | Doğruladığı şey                                                     | Engelleme                                                                                                                   |
| ---------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP sunucusu (110 araç), autoCombo, önbellek — vitest çalıştırıcısı | Evet                                                                                                                        |
| `test:vitest:ui` | UI bileşen testleri — vitest çalıştırıcısı                          | **Engelleyici** — önceden var olan hatalar `vitest.config.ts` içinde açıkça hariç tutulur; yeni hatalar işi başarısız kılar |

### İş: `test-doc-pinned`

Belgeleri veya ileti kataloglarını değiştiren kod içermeyen bir çekme isteğinde
çalışır (`code != 'true'` ve `docs == 'true'` veya `i18n == 'true'`). Başarısız olduğunda
birleştirmeyi engeller (işin `if` koşulunu yansıtan `pr-without-code` kabul koşulu).

Böyle bir PR birim, Vitest ve entegrasyon işlerini atlar; ancak bazı testler bir belgeyi veya
kataloğu dosya olarak okur (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28'e kadar bunlar yalnızca omni-queue toplu işleminde
çalışıyordu; burada bir belge PR'ının bunlardan birini bozması tüm toplu işlemi kırmızıya
çeviriyordu.

| Betik                                         | Yaptığı                                                                                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Değiştirilen bir belge veya kataloğun adını veren ya da onu içeren bir dizini belirten izlenen test dosyalarını listeler                     |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Bu listeyi, `package.json`'dan okunan `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ve `test:vitest:ui` komutlarıyla çalıştırır |

Değiştirilen dosyalar, çekme isteğinin birleştirme işleminden, birleştirmeye karşı ilk üst
öğe kullanılarak okunur (`git diff --name-only --no-renames HEAD^1 HEAD`): PR'ın taban
ucunun üzerine yaptığı değişiklikler; yeniden adlandırmanın her iki yolu da dahil edilir.
İş herhangi bir olay SHA'sını adlandırmaz ve hiçbir şey getirmez; ödeme iki üst öğeli bir
birleştirme değilse başarısız olur.

Bir test bir dosyayı yol sabitiyle, bir içe aktarmayla (göreli olarak veya `@/` ve
`@omniroute/open-sse/` takma adları üzerinden) ya da statik dizini sayılan interpolasyonlu
bir şablonla adlandırır; örneğin `docs/i18n/${locale}/...`, `docs/i18n` adını verir. Bir
yardımcı katmanı izlenir: `tests/` veya `scripts/` altındaki, değiştirilen dosyanın adını
veren test dışı bir modül, onu içe aktaran veya yolunu adlandıran her testi sabitler. Seçim,
bir testi çalıştırma yönünde hata yapar. Bu işin hiçbir paketinin toplamadığı bir dosya
(bir e2e belirtimi veya bir alt paketin testi) iş özetinde listelenir ve çalıştırılmaz.

Boş bir seçim, herhangi bir kurulum yapılmadan işi sonlandırır. Diff'te kod bulunduğunda iş atlanır: birim, Vitest ve entegrasyon işleri her testi çalıştırır.

Seçimin hâlâ göremediği ve bu nedenle yalnızca toplu işlemde çalıştırdığı şeyler:

- iki veya daha fazla yardımcı modül üzerinden ulaşılan bir belge (bir yardımcının yardımcısı);
- testin, betiğin yolunu sabit bir değer olarak belirtmeden başlattığı bir betik tarafından veya testin içe aktardığı `src/` ya da `open-sse/` altındaki bir modül tarafından okunan bir belge.

### Gecelik iş akışları (zamanlanmış, bilgilendirme amaçlı)

Bunlar bir cron zamanlamasıyla (`workflow_dispatch` ile de) çalışır ve PR'larda hiçbir zaman çalışmaz. Tümü bilgilendirme amaçlıdır.

| İş akışı               | Doğruladığı                                                                                                                                               | Engelleme         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `nightly-property`     | rastgele bir seed + yüksek çalıştırma sayısıyla fast-check özellik testleri                                                                               | **Bilgilendirme** |
| `nightly-resilience`   | heap büyümesi kapısı, kaos hata enjeksiyonu, k6 yük/dayanıklılık testi                                                                                    | **Bilgilendirme** |
| `nightly-llm-security` | promptfoo enjeksiyon koruması (engelleme modu) + garak sondaları (sağlayıcı sırrı olmadan atlanır)                                                        | **Bilgilendirme** |
| `nightly-schemathesis` | canlı bir OmniRoute'a karşı OpenAPI sözleşme fuzzing'i (`docs/openapi.yaml`) — spesifikasyon ihlallerini / işlenmeyen 500'leri ortaya çıkarır (Faz 8 B.4) | **Bilgilendirme** |
| `nightly-mutation`     | hızlı birim hattı üzerindeki Stryker mutation-testing puanı — hayatta kalan mutantlar zayıf assert'leri ortaya çıkarır                                    | **Bilgilendirme** |
| `nightly-compat`       | desteklenen `engines.node` aralıkları arasındaki Node engine uyumluluk matrisi                                                                            | **Bilgilendirme** |

Performans taban çizgileri (heap, TTFB, derleme süresi) kaydedilir, ancak kapı olarak kullanılmaz: bkz. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Hız aşaması (2026-08-30 → v4.0 LTS): her taban çizgisi %20 oranında gevşedi

Sahip kararı (2026-08-30): v4.0 modülerleştirmesine kadar nakliye hızı, borç hattını tutmaktan daha önemli. Her** sayısal** Cırcır taban çizgisi denetlenebilir bir geçişte %20 oranında gevşetildi ve aşama `config/quality/quality-baseline.json` bildirildi:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Ne değişti                                                                                                                                                                                                                    | Nerede                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — daha düşük olan daha iyidir sayımları × 1,2, daha yüksek olan daha iyidir yüzdeleri ÷ 1,2 (kapsama tabanı 60 korunur, `eslintErrors` 0 kalır, `eslintWarnings` 0 → dondurulmuş bastırma sayımının %20'si) | `quality-baseline.json` (`_relax_velocity_2026_08_30` notu → önceki her şeyi listeler)                 |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                              | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, her `frozen[*]` / `testFrozen[*]` satırının sınırı × 1.2                                                                                                                                                    | `file-size-baseline.json`                                                                              |
| dosya başına / TS kodu başına × 1,2 sayısı                                                                                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                           | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` tavsiye niteliğinde olurken `_policy.requireTighten === false` olur                                                                                                                                       | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| her gece `bank-ratchet-shrinks` duraklar (ölçülen daralmayı dengeler ve boşluk payını ortadan kaldırır)                                                                                                                       | `.github/workflows/nightly-release-green.yml`                                                          |

İzin verilenler listeleri (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …)** Olumsuz** bütçelere dokunulmadı. Pass/fail politika kapıları (sırlar, SQL kuralları, docs/env sözleşmesi, i18n paritesi, birim testleri) değişmedi — kırmızı test hala kırmızı bir testtir.

**Takımlama**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — tek seferlik gevşeme (`scripts/quality/relax-baselines.mjs`); aynı notayla iki kez koşmayı reddediyor.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —, CI yaptığı gibi her sayısal kapıyı ölçer ve kapı başına kalan boşluğu (`scripts/quality/baseline-headroom.mjs`) yazdırır. Gecelik `baseline-headroom` işi, iş akışı çalıştırma özetindeki tabloyu yayınlar ve JSON/Markdown raporunu `baseline-headroom-<run_id>` olarak yükler ve 90 gün boyunca saklanır. Uyarı ve kritik satırları, limitlerinin %10'una yakın olan veya zaten bu sınırın üzerinde olan kapıları tanımlar. Bu raporları, tüketilen bütçelere ilişkin erken uyarı olarak inceleyin; rahatsız edici kapının `_rebaseline_*` notlarını inceleyin. İş artık kalıcı bir sorun oluşturmuyor veya güncellemiyor; #12149 önceki rapor geçmişini korur.

**30.08.2026'dan beri yeni kod modu (Kod Olarak Temizle) —, yalnızca PR hızlı yol**

`pull_request` olaylarında `quality.yml` `--base-ref <PR base SHA>` `check:file-size`, `check:complexity-ratchets` ve `check:dead-code` geçirir. `check:complexity-ratchets` ve `check:dead-code` için kapı HEAD birleştirme tabanıyla karşılaştırır** PR dokunduğu dosyalarla sınırlı** (`scripts/check/newCodeMode.mjs`: birleştirme tabanı tek kullanımlık bir `git worktree` gerçekleştirilir, ESLint/knip orada çalıştırılır ve HEAD dosya başına sayımlar farklılık gösterir):

- **engelleme** — PR değiştirdiği dosyalarda cyclomatic/cognitive ihlalleri veya ölü aktarımlar ekledi (günlükte `complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **danışma** — küresel toplam ve donmuş taban çizgisi. Kalıtsal sürüklenme asla masum bir PR kızdırmaz; sürüklenme, serbest bırakma uzlaşmasında yeniden dondurulur ve boşluk payı işi tarafından izlenir.

`check:file-size` referans tabanını kendi şartlarına göre kullanır (`scripts/check/check-file-size.mjs`, #8522): ağaçtaki her kaynağı ve test dosyasını kontrol eder, her birinin PR tabanındaki satır sayısını `git show` ile okur ve bir dosya yalnızca taban çizgisi tavanından (`frozen` / `testFrozen` veya taban çizgisi dışındaki bir dosya için `cap` / `testCap` ) ve taban boyutundan daha büyük olanı aştığında başarısız olur. Halihazırda tabanda sürüklenen bir dosya bu nedenle masum bir PR asla kırmızıya çevirmez.

`check:boundary:ratchet` aynı kuralı tek numarasına (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) uygular: PR olaylarında hem `quality.yml` hızlı geçitleri hem de `ci.yml` lint işi PR tabanını SHA geçirir, temel işleme bir `git archive` dışa aktarımından ölçülür ve PR yalnızca `open-sse → src` kenar sayısı `metrics.boundaryOpenSseToSrc` ve tabandaki sayımdan büyük olanı aştığında başarısız olur. Tavanın üzerindeki taban kayması rapor edilir (`base drift herdado`) ancak hiçbir zaman masum bir PR kırmızıya çevirmez; push → main mutlak tavanı korur ve çözülemeyen bir taban SHA bir uyarı ile ona geri döner. Göreceli bir başarısızlık durumunda, kapı, karardan önce tabanda bulunmayan on adede kadar içe aktarma kenarını `[boundary] new edge: <from> → <to>` olarak listeler ve kaç tanesini atladığını bildirir. GitHub Actions'da listelenen her kenar, yolu 200 karakterlik görüntüleme sınırına uyduğunda ve eski `##[` iş akışı komut işaretçisi içermediğinde içe aktarılan dosyaya bağlı bir hata açıklaması da üretir.

Çok-kuyruklu bir aday ( `omni-queue/**` itme, bkz [OMNI_QUEUE](../ops/OMNI_QUEUE.md) ) çekme isteğiyle aynı muameleyi görür: her iki iş akışı da aday tabanını (`needs.changes.outputs.candidateBase`) `--base-ref` olarak geçirir ve `check:ts7-diagnostics-ratchet` de ona karşı çalışır. İki yeni kod kapısı için karşılaştırma temeli, üst birleştirme taahhüdünün ilk ebeveyni değil, SHA kendisidir, dolayısıyla grubun her çekme isteği değerlendirilir.

`workflow_dispatch` koşuları, serbest bırakma yeşil taraması ve gecelik boşluk payı işinin PR tabanı yoktur ve mutlak (küresel) karşılaştırmayı korur. Kapsam, çoğaltma ve tür kapsamı şimdilik küresel kalıyor (araçları dosya başına farklılığı ucuza üretmiyor) aynı tedavi için — adayları.

**Aşama v4.0'da kapatılıyor (LTS = öncekinden daha sıkı, "normale dönüş" değil)**

1. Saf `release/v4.0.0` ipucunda: kayıt için `npm run quality:headroom --json`, ardından `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, her typecheck kapısının `--update` — her taban çizgisi ölçülen değere düşer.
2. `_policy` `quality-baseline.json` silin ( `--require-tighten` ve gece bankacılığını yeniden etkinleştirin), `check-openapi-coverage.mjs` `THRESHOLD = 36` (veya daha yüksek) geri yükleyin.
3. Modülerleştirmenin işe yaradığı noktada ölçülenin ötesinde sıkılaştırma yapın: dosya boyutu `cap` 1000'e (veya 800'e), kapsam tabanları + 5'e, modülerleştirilmiş paketler için ölü dışa aktarımlar 0'a geri dönün.

## Ratchet Tabanı (`quality-baseline.json`)

Ratchet motoru (`scripts/quality/check-quality-ratchet.mjs`), `quality-baseline.json` dosyasını okur
ve bunu yeni toplanan `quality-metrics.json` ile karşılaştırır. Epsilon değerinin ötesinde gerileyen
herhangi bir metrik derlemenin başarısız olmasına neden olur. `ci.yml` içinde motor, tabanın
birbirinden ayrık dilimleri üzerinde iki kez çalışır: `test-coverage` içinde `--only coverage.`
ve `quality-gate` içinde `--except coverage.` (bkz.
[Coverage ratchet'ı `test-coverage` içinde çalışır](#the-coverage-ratchet-runs-in-test-coverage)).

Şu anda izlenen metrikler:

| Metrik                | Yön    | Anlam                            |
| --------------------- | ------ | -------------------------------- |
| `eslintWarnings`      | `down` | ESLint uyarı sayısı artmamalıdır |
| `coverage.statements` | `up`   | İfade kapsamı düşmemelidir       |
| `coverage.lines`      | `up`   | Satır kapsamı düşmemelidir       |
| `coverage.functions`  | `up`   | İşlev kapsamı düşmemelidir       |
| `coverage.branches`   | `up`   | Dal kapsamı düşmemelidir         |

Gerçek bir iyileştirmeden sonra tabanı güncellemek için:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` bayrağı, mevcut ölçülen değerleri `quality-baseline.json` dosyasına yazar.
Bir iyileştirmenin tabana işlenmesi sürüm/gece çalışmasıdır; özellik PR'ının işi değildir:
`--require-tighten` (Aşama 6A.5), işlenmemiş bir iyileştirmede yalnızca sürüm modunda
(push, schedule, sürüm PR'ı, yerel çalıştırmalar) başarısız olur. Özellik PR'ında (`pr` geçit
modu), iyileştirmeyi bilgi olarak yazdırır ve başarılı olur; gerileme her iki modda da
başarısız olur. Hız aşamasında bu özellik her yerde bilgilendirici niteliktedir
(`_policy.requireTighten: false`). Bkz.
[Sürümde oluşturulan dosyalar ve türetilmiş tabanlar](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet'ı: yenileme sıklığı ve manuel tetikleyici

**Kapsam.** Bir çekme isteğinde (`ci.yml` → `quality-gate` ve `quality.yml` → `lint-guard`
içinde `CODEQL_RATCHET_SCOPE: auto`), geçit PR'ın getirdiği değişiklikleri değerlendirir:
PR'ın kendi analizinin (`refs/pull/N/head`, başlık commit'inde) açık olan ve temel dalda açık
olmayan uyarı numaralarına sahip CodeQL uyarıları. Yalnızca PR en az bir uyarı getiriyorsa ve
temel sayı ile getirilen uyarıların toplamı `metrics.codeqlAlerts.value` değerini aşıyorsa
başarısız olur. Başlığın analizini, her 60 saniyede bir yoklama yaparak
`CODEQL_RATCHET_WAIT_SECONDS` (her iki iş akışında da 900; `--wait` bu değerin önceliğini
alır) süresince bekler. 5xx yanıtı bir kez yeniden denenir. Analiz yoksa veya başka bir API
hatası oluşursa aşağıdaki sürüm kapsamına geri döner ve bunu günlükte belirtir. Taban zaten
tavanın üzerindeyse PR kapsamı, PR denetiminde bir `::warning` bildirimi
("CodeQL tavanının üzerinde sürüm: N > M") yazdırır ancak PR'ı başarısız kılmaz. Bir PR
sonucunu yerel olarak şu komutla yeniden oluşturabilirsiniz:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Sürüm kapsamının engellediği yer.** Sürüm kapsamı, varsayılan dalın açık uyarılarını tavana
karşı sayar. Yalnızca `main` dalına yapılan push işlemlerini engeller: `ci.yml` ve `quality.yml`
yalnızca `main` ve `omni-queue/**` üzerinde push olayında çalışır, adım bir omni-queue adayı
üzerinde `continue-on-error` özelliğine sahiptir ve Release-Green bunu hiçbir zaman base-red
açmayan bir DRIFT öğesi olarak kaydeder. Bu nedenle `main` öncesinde, tavanı aşan bir sürüm
hiçbir şeyi engellemez: 5 tabanına birer uyarı ekleyen iki PR da başarılı olur ve sürüm, kırmızı
bir denetim olmadan, yalnızca sonraki PR'larda görünen `::warning` ile 7'ye ulaşır. İsteğe bağlı
`validate-release-green.mjs --codeql-hard` (varsayılan olarak kapalı; sahibin kararına bağlıdır),
tavanın üzerindeki ölçülmüş sayıyı HARD olarak değerlendirir; böylece birleştirmeleri durduran
base-red sorununu açar. Atlanan bir ölçüm DRIFT olarak kalır. Bu özelliği
`nightly-release-green.yml` içinde etkinleştirmek için doğrulama adımında ayrıca
`security-events: read` ve `GH_TOKEN` gerekir. Bunlar olmadan ratchet atlanır ve öğe
"ölçülmedi" olarak raporlanır.

Sürüm kapsamı **PR başına değil, bir zamanlamaya göre yenilenen depo durumunu okur.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup`, `state: configured`,
`schedule: weekly` bildirir: bu, push başına analiz değil, GitHub'ın varsayılan kurulum
taramasıdır. Sonuç olarak, uyarıları **DÜZELTEN** bir PR birleştirildikten sonra sürüm kapsamı,
bir sonraki zamanlanmış tarama çalışana kadar eski ve daha yüksek sayıyı okumaya devam eder.
Açık PR'lar PR kapsamında değerlendirildiğinden, eski sürüm sayısı artık bunları kırmızıya
düşürmez.

**Manuel yenileme**: `gh workflow run codeql.yml --ref release/vX.Y.Z`, analizi yeniden
çalıştırır ve uyarıları birkaç dakika içinde yeniden yayımlar. Önce `.github/workflows/codeql.yml`
dosyasını okuyun — üstbilgisi, bunun **GitHub'ın "default setup" özelliğiyle çakıştığı için**
yalnızca `workflow_dispatch` olduğunu açıklar (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` tetikleyicilerini geri yüklemek için önce bir **sahip işlemi gerekir**: Settings → Code security →
CodeQL: Default → Advanced. Bu geçiş yapılmadan bir `schedule:` tetikleyicisi eklemeyin —
yalnızca başarısız çalıştırmalar üretir.

**Sayı düştükten sonra tabanı sıkılaştırın** — `node scripts/check/check-codeql-ratchet.mjs
--update`, yeni ölçülen sayıyı `quality-baseline.json` → `metrics.codeqlAlerts.value`
içine yazar; böylece ratchet gerilemenin eski tavana geri çıkmasına sessizce izin vermez.
Çalışılmış örnek (2026-09-02/03): PR #12502, 7 gerçek uyarıyı düzeltti
(ölçülen açık uyarı sayısı 13 → 6); PR #12530, dondurulmuş tabanı eşleşmesi için
11 → 6 olarak sıkılaştırdı; ardından kalan 6 uyarı, uyarı başına gerekçeyle reddedilerek
açık uyarı sayısı 0'a indirildi.

**Reddetme kararları operatöre aittir (Kesin Kural #14)** — reddetme yorumunda teknik
gerekçeyi kaydetmeden hiçbir CodeQL uyarısını reddetmeyin: üst akış protokolü gereksinimi
için `won't fix`, test fikstürü için `used in tests`, CodeQL'ın göremediği bir temizleyici
için `false positive` (emsal: `docs/security/ERROR_SANITIZATION.md`).

---

## Test Yeniden Deneme Politikası (WS5.4, v3.8.49)

Yeniden deneme, hiçbir zaman genel bir kural olarak değil, çalıştırıcı başına uygulanır — genel bir yeniden deneme politikası, gerçek regresyonları
görünmez rastlantısal hatalara dönüştürür:

| Çalıştırıcı      | Politika                                                                                                                                                    | Neden                                                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | Yalnızca CI ortamında `retries: 2`; ayrıca `trace: on-first-retry`                                                                                          | Tarayıcı/ağ zamanlaması gerçekten deterministik değildir; iz içeren her yeniden deneme, rastlantısal hatayı tanılanabilir bir yapıya dönüştürür |
| Vitest           | Genel yeniden deneme YOK. Rastlantısal olduğu kanıtlanan bir test, test başına açıkça belirtilen bir yeniden deneme alır (diff'te görünür, PR'da incelenir) | Karantina listesini depoda tutar, hiçbir zaman opak hâle getirmez                                                                               |
| node:test (unit) | Hiçbir zaman yeniden deneme yok                                                                                                                             | Rastlantısal bir birim testi, testteki bir hatadır — yeniden çalıştırmak yerine düzeltin                                                        |

Flake telemetrisi (WS5.2/5.3) kullanıma sunulduğunda hedef SLO'lar: test başına <%1 rastlantısal hata oranı
("hemen düzelt" eşiği), işlem hattı başına ≥%95 geçiş oranı. Sektör referans değerleri —
kendi ölçümlerimize göre yeniden kalibre edin.

## Sürüm Düzeyinde Mandal Sapması (WS5.5, v3.8.49)

Bir mandal (dosya boyutu, karmaşıklık, eslint uyarıları) SAF sürüm
ucunda gerilediğinde — yani birleştirmelerin BİLEŞİMİ gerilemeye neden olduğunda ve hiçbir PR kendi
dalında bu gerilemeyi tek başına yeniden oluşturamadığında — düzeltme **bir kez, sürüm
dalında, sürüm sorumlusuna** aittir: ayırmayı/yeniden düzenlemeyi tercih edin; taban çizgisini yalnızca belgelenmiş
gerekçe girdisiyle yeniden belirleyin. Bileşim sapmasını asla katkıda bulunan birinin PR'ına yüklemeyin ve
taban çizgisini PR bazında asla yeniden belirlemeyin (bu, gerçek regresyonları gizler). Önce ayrım yapın: PR'ınızın buna neden olduğunu varsaymadan önce
kırmızı durumu saf uç üzerinde bir inceleme worktree'sinde yeniden oluşturun.

## Oluşturulan dosyalar ve türetilmiş temel değerler (sürüm yayımlanırken yazılır)

2026-11-13 planı ("türetilmiş sayılar ve metinler yalnızca sürüm yayımlanırken çözümlenir"): bir özellik PR'ı
**kaynağı** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, beceri kataloğu,
ücretsiz katman kataloğu ve yeni bir e2e spesifikasyonu — değiştirir. Bu kaynak üzerinden hesaplanan dosyaları
yeniden oluşturmaz ve ölçülmüş bir iyileştirmeyi bir temel değere kaydetmez. Bu dosyalar bir kez,
sürüm yenilemesi (`release:refresh-derived`) veya gecelik yenileme PR'ı tarafından yeniden yazılır. Bundan
önce her kardeş PR kendi yeniden oluşturulmuş kopyasını taşıyor ve sonraki birleştirmeyle çakışıyordu
(2026-11-13: 321 açık PR'ın 30'u `PROVIDER_REFERENCE.md` dosyasını yeniden yazdı, 26–28'i README diyagramlarını
yeniden yazdı).

**Koruma.** `check:pr-derived-paths` (`pr-test-policy` işi), `config/quality/derived-paths/` içindeki bir
ailenin dosyasına dokunan bir özellik PR'ında başarısız olur:

| Aile        | Dosyalar                                                                                                                                                                                                                                              | Yeniden yazan                                                                                                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; oluşturulan on iki README SVG'si; `skills/*/references/**`; özel blok içermeyen `SKILL.md` dosyaları | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (gecelik), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                     | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Yazıcılar (`release/v*`, `chore/derived-*` ve temel değerler için `chore/bank-ratchet-*`) muaftır; yalnızca
bir aileyi ve onun eşlik edenlerini değiştiren bir PR da muaftır (`generated` için: oluşturucu betikleri,
bunların testleri, ajan becerisi girdileri — `src/shared/constants/agentSkills.ts`, elle yazılmış
`skills/**` belgeleri, `docs/openapi.yaml` — ve `changelog.d/**`). Örneğin, kahraman düzeni değişikliğiyle
birlikte yeniden oluşturulan SVG'si veya testi yeniden oluşturulan `SKILL.md` dosyalarını okuyan bir beceri
düzeltmesi buna dahildir. Elle yazılmış bir `<!-- skill:custom-start -->` bloğu içeren `SKILL.md` dosyası
ailenin parçası değildir: özel bloğu bir özelliğin yanında düzenlenebilir kalır.

Yetim temizleme de ailelere göre değerlendirilmez: birleştirme tabanında bu yansıma varsa ve `<doc>` artık
PR'ın başlığında mevcut değilse bir PR `docs/i18n/<locale>/<doc>` dosyasını silebilir; ayrıca
`.i18n-state.json` dosyasını yalnızca bu belgeleri `sources` içinden çıkarmak için düzenleyebilir. Koruma,
bu dosyaları `orphan-cleanup` altında listeler. Hâlâ mevcut olan bir belgenin yansımasını silmek ihlal
olarak kalır: başka hiçbir işlem hattı bu durumu izlemez ve `llm.txt` ile `CHANGELOG.md` yansımalarının
kendi yazıcıları vardır.

**Kapı modu başına kontroller** (`scripts/check/lib/gateMode.mjs`; yardımcı
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                        | `pr` (feature PR, queue batch)                                                                                                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | her beceri oluşturucunun çıktısıyla eşleşmelidir                                     | yalnızca oluşturulan metni (özel bloğun dışında) veya `references/` dizinini PR'nin düzenlediği beceriler; aksi takdirde `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | her SVG oluşturucusuyla eşleşmelidir; her belirtimin bir zamanlama girdisi olmalıdır | yalnızca PR'nin düzenlediği yapıtlar; geri kalanı `SKIP reason=pr-mode`; diff tabanı yoksa → her yapıt değerlendirilir (güvenli tarafta kalacak şekilde başarısız)                                                                |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | her SVG                                                                              | taban çözümlendiğinde yalnızca PR'nin düzenlediği bir SVG; `test-unit`'in sığ PR checkout'unda taban yoktur, bu nedenle test `SKIP reason=base-unresolved` ile atlanır ve karşılaştırmadan `check:generated-artifacts` sorumludur |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | her belirtimin bir girdisi olmalıdır                                                 | SVG testleriyle aynı kural (yeni bir belirtim medyan ağırlıkla çalışır)                                                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                               | bankaya alınmamış iyileştirme başarısız olur (`_policy` hariç)                       | iyileştirme raporlanır, hiçbir zaman başarısız olmaz; gerileme yine başarısız olur                                                                                                                                                |

Release modu, bu kontrollerin bölünmeden önce sahip olduğu kararları, çıkış kodlarını ve iletileri korur; en fazla
çözümlenen modu adlandıran bir satır eklenir (`[agent-skills-sync] mode=release (auto: local run)`).
Testler node:test'in `{ skip: releaseOnlyUnlessTouched(...) }` seçeneği aracılığıyla atlanır; bu seçenek
`check:test-masking` tarafından yalnızca raporlama amaçlı bir blokta listelenir (ne `.skip(` ne de `{ skip: true }` olduğundan
katı bir atlama sayılmaz). `check:generated-artifacts`, tabanın çözümlenebildiği yerde çalışır: job
`lint` (`fetch-depth: 0`), `check:agent-skills-sync`'in hemen ardından. Yerel olarak,
`npm run check:generated-artifacts -- --mode=pr`, bir PR'de bu adımın neleri değerlendirdiğini gösterir. `check:docs-counts`'un
("Provider reference total (doc vs live modules)") sağlayıcı toplamı çapraz kontrolü, sayım geçidinin
bir parçasıdır ve bu geçidin kendi modlarını izler.

Kasıtlı olarak herhangi bir ailenin parçası olmayanlar: insanlar tarafından kararlaştırılan ilke dosyaları
(`gate-manifest.json`, allowlist'ler, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) ve bir
özellik PR'sinin kodla birlikte düzenlemesi gerekebilecek üst sınırlar
(`quality-baseline.json` metrik girdileri, tür denetimi/dosya boyutu/karmaşıklık taban çizgileri, `eslint-suppressions.json` —
bir PR dondurulmuş bir ihlali düzelttiğinde pre-commit ESLint çalıştırması tarafından budanır). `src/i18n/routeNamespaces.generated.json` da
oluşturulur ancak özellik PR'larında kalır: uygulama bunu çalışma zamanında içe aktarır, dolayısıyla bir yenilemeyi bekleyemez.

## Mandal Küçülmelerini Kaydetme — aşağı yön (#8584)

Mandal yalnızca yarı otomatiktir ve otomatik olan yanlış yarıdır. Bir üst sınırı **yükseltmek**,
on saniye süren manuel bir JSON düzenlemesidir ve kırmızı bir PR'ın engelini kaldırmanın en hızlı yoludur.
Bir üst sınırı **düşürmek** ise birinin `--update` çalıştırıp sonucu commit etmesini gerektirir — ve
`bank-ratchet-shrinks` işi devreye girene kadar hiçbir iş akışı bunu çalıştırmıyordu. Ölçülen sonuç
(2026-07-25): 800 satırlık yeni dosya üst sınırında veya altında bulunan hâlihazırda dondurulmuş 18 dosya; en kötü örnek
132× farkla (`src/shared/validation/schemas.ts`, 2.523 üst sınır taşıyan 19 satır);
karmaşıklık tavanı, tam olarak bir düşüşle (−1), yaklaşık 37 yeniden taban belirleme notu boyunca `1794 → 2169`
seviyesine çıktı; ayrıca "sonraki döngüde `--update` ile sıkılaştır" 31 kez yazıldı ve
bir kez uygulandı. Kendisini gerektiren koddan daha uzun yaşayan bir üst sınır, tamamlanan her
ayrıştırmayı sessizce dosyayı bir sonraki düzenleyen kişi için büyüme payına dönüştürür.

`nightly-release-green.yml` → **`bank-ratchet-shrinks`** işi bu döngüyü kapatır:

|          |                                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------- |
| Çalışır  | `schedule` (günde 3×) + `workflow_dispatch` — kasıtlı olarak `push` üzerinde **değil**                        |
| Ölçer    | en yüksek `release/vX.Y.Z`; `release-green` ile aynı çözümleme + enjeksiyon koruması                          |
| Yazar    | `check:file-size --update` ve `check:complexity-ratchets --update` (ikisi de yapısı gereği yalnızca küçültür) |
| Doğrular | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                      |
| Sunar    | sürüm dalına karşı her zaman güncel tek bir PR — zorla güncellenir, asla istenmeyen PR yağmuruna neden olmaz  |

Kaydetme işlemi push başına değil toplu olarak yapılır; çünkü gecikme gereksinimi yoktur (bir küçülmenin
8 saat içinde kaydedilmesi yeterlidir), oysa birleştirme başına çalıştırma, birleştirme kampanyaları
sırasında PR dalını tekrar tekrar oluşturur ve her seferinde tam bir ESLint taramasının maliyetine katlanırdı. Algılama
push üzerinde kalır (`release-green`); yalnızca kaydetme işlemi toplu hâle getirilmiştir.

### Güvenlik doğrulayıcısı

İş, taban çizgilerine gözetimsiz olarak yazdığı için bunu kabul edilebilir kılan
`verify-ratchet-bank.mjs` dosyasıdır. `--update` sonrasındaki ağacı `HEAD` ile karşılaştırır ve her değişiklik
aşağıdakilerden biri olmadığı sürece **herhangi bir commit oluşmadan önce işi iptal eder** — hiçbir PR açılmaz:

- bir `frozen` / `testFrozen` sayısal girdisinin **düşürülmesi** veya **kaldırılması**
- `complexity-baseline.json` → `count` değerinin **düşürülmesi**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` değerinin **düşürülmesi**

Diğer her şey başarısız olur: bir sayıyı yükseltmek, girdi eklemek, `cap`/`testCap` değerini değiştirmek veya
bir `_rebaseline_*` notunu silmek/yeniden yazmak (bu notlar, her tavanın neden var olduğuna ilişkin denetim kaydıdır
ve dosya girdileriyle aynı `frozen` nesnesinin içinde saklanır).
Bir üst sınırı yükseltebilen bir bot, mevcut durumdan kesinlikle daha kötü olurdu. Regresyon
koruması: `tests/unit/verify-ratchet-bank.test.ts`.

İş hiçbir zaman `release/*` dallarına push yapmaz — PR'ı bir insan birleştirir; dolayısıyla hatalı bir ölçüm
incelenmeden sisteme giremez.

## İzin Verilenler Listesi Politikası

Önceden mevcut ihlaller nedeniyle başarısız olamayacak her geçit dondurulmuş bir izin verilenler listesi kullanır (ör. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika şudur:

**Temel nedeni düzeltin; İzin verilenler listesini yalnızca ihlalin önceden mevcut olması ve aynı PR düzeltilememesi durumunda kullanın.**

İzin verilenler listesine bir giriş eklerken:

1. Gerekçesiyle birlikte bir yorum ekleyin.
2. İzleme sorununu referans alın (ör. `// #3498 — Phase 2 feature, not yet implemented`).
3. Aynı PR ihlali düzelten girişi kaldırın — artık etkin bir ihlali bastırmayan eski bir girişin kendisi bir kusurdur (6A.3 eski uygulama, uygulandıktan sonra artık bir izin verilenler listesi girişindeki geçidi başarısızlığa uğratır).

Yapmak** Olumsuz** Testlerin daha hızlı geçmesini sağlamak için izin verilenler listesi girişleri ekleyin. İzin verilenler listesinin giderek büyüdüğü bir yeşil kapı, yanlış bir kalite anlayışıdır.

### PR bir kapı arızalandığında

1. **Kapı çıkışını dikkatlice okuyun** — size tam olarak hangi dosyanın veya sembolün kuralı ihlal ettiğini söyler.
2. **İhlali düzeltin** — kapılarının çoğu, kod doğru olur olmaz geçen deterministik dosya sistemi kontrolleridir.
3. **İhlal önceden mevcutsa** (yani, bunu tanıtmadınız ancak artık kapı bunu kapsıyor): gerekçe yorumu ve izleme sorunu içeren bir izin verilenler listesi girişi ekleyin.
4. **Kapı bir mandal ise** (kapsam, ESLint uyarıları, çoğaltma, karmaşıklık): değişikliğiniz ölçümü daha da kötüleştirdi. Temel sorunu düzeltin veya (nadiren) değişiklik kasıtlıysa ve metrik bozulması kabul edilebilirse `npm run quality:ratchet -- --update` çalıştırın — ancak bunun nedenini PR açıklamasında belgeleyin.
5. **Danışma kapıları** (`continue-on-error: true`) bilgilendirici —, birleştirmeyi engellemez ancak CI özetinde görünür. Neyse onları düzeltin.

---

## Yeni Bir Geçit Ekleme

1. `scripts/check/check-<name>.mjs` (veya `.ts`) dosyasını oluşturun. Politika geçitleri 0/1 çıkış koduyla sonlanır.
   Mandallı ölçüm tarzındaki geçitler, `collect-metrics.mjs` aracılığıyla `quality-metrics.json` dosyasına bir metrik yazar.
2. `package.json` dosyasına `"check:<name>": "node scripts/check/check-<name>.mjs"` ekleyin.
3. Bunu `.github/workflows/ci.yml` içinde uygun işin altına bağlayın
   (politika → `lint` veya `docs-sync-strict`; mandallı ölçüm → `quality-gate`).
4. Bir izin listesi varsa eski girdilerin otomatik olarak algılanması için
   `scripts/check/lib/allowlist.mjs` içindeki `reportStaleEntries()` işlevini uygulayın.
5. `tests/unit/build/` içinde geçidin algılama mantığını kapsayan bir test yazın.
6. Bu belgeyi güncelleyin (ilgili iş tablosuna bir satır ekleyin).

---

## Ajan araçları: Döngü içinde LSP (isteğe bağlı)

CI geçitlerine ek olarak OmniRoute, **isteğe bağlı** bir `agent-lsp` iskeleti
(proje düzeyinde bir `.mcp.json`, Aşama 7 Görev 15) sunar. Kodlama ajanlarına bir TypeScript dil sunucusu
sağlamak için `.mcp.json` oluşturun; böylece ajanlar kod yazmadan **önce** sembolleri /
tanılamaları çözümler — bu, `typecheck:core` için derle-önce-iddia-et yaklaşımını destekleyen
ve "uydurulmuş sembol" hatalarını kaynağında azaltan bir yardımcıdır. Kasıtlı olarak
otomatik yüklenmez (MCP↔LSP köprüsünü siz seçip doğrularsınız); bozuk bir girdi yalnızca bir
bağlantı hatasını günlüğe kaydeder ve oturumları hiçbir zaman bozmaz.

---

## Rasyonelleştirme Backlog'u (ROI incelemesi — Aşama 9 Dalga 3)

Bu envanter 2026-06-17 tarihinde `ci.yml` ile uzlaştırıldı (önceki sürümde
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` eksikti). Uzlaştırılmış kümenin ROI incelemesi
aşağıdaki rasyonelleştirme adaylarını belirledi. **Birleştirmeler mekanik CI
değişiklikleridir; etkinleştirme/devre dışı bırakma ve kaldırma işlemleri operatöre
ayrılmış politika kararlarıdır.** Aşağıdakilerin hiçbiri henüz uygulanmadı.

**Yukarıda ayrıca belgelenmemiş** (bilgilendirme amaçlı, düşük sinyalli): `docs-lint` işi
(markdownlint + Vale, işin tamamında `continue-on-error`) ve bağımsız tarayıcı iş akışları
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0`, `quality-baseline.json`
içinde bulunuyor ancak `ci.yml` içinde engelleyici bir eşik kontrolüne bağlı değil — metrik
şu anda yetim durumda.

### Birleştirme / tekilleştirme (mekanik, daha düşük risk)

Her aday 2026-06-17 tarihinde canlı kapı durumu ile doğrulandı (güven ama doğrula);
birkaç "bariz" birleştirmenin borcu gizlediği görüldü ve **temizce uygulanabilir
değişiklikler olmadığı** anlaşıldı.

- **`check:docs-sync` iki kez çalışıyor** — `lint` işinde bağımsız olarak, ardından `check:docs-all` içinde (`docs-sync-strict`) ve husky ön-commit kancasında tekrar çalışıyor. ✅ **TAMAMLANDI** — bağımsız `lint` çağrısı kaldırıldı.
- **CVE taraması** — ❌ **Temiz birleştirme değil.** `audit:deps`, yüksek ve kritik uyarıları (PR olmayan çalıştırmalarda ve bağımlılık manifestini değiştiren pull request'lerde) ve beş kilit dosyasının tamamındaki eksik denetimleri engeller. `check:vuln-ratchet` (osv), kayıtlı baseline'a göre bir _gerileme_ olduğunda başarısız olur ve gerektiğinde eksik ölçümleri reddeder. Sabit npm önem derecesi eşiğini, bağımsız paket denetimi makbuzlarını ve OSV baseline kontrolünü korumak için ikisini de tutun.

### Bağımlılık uyarısı istisnaları

`config/quality/dependency-audit-exceptions.json`, bir düzeltme yayımlanana kadar `audit:deps` ve
`check:vuln-ratchet` tarafından kapsam dışında bırakılan uyarıları içerir
(`scripts/lib/dependency-audit-exceptions.mjs`).
Bir girdi, belirli bir sürümün altındaki bir paketi, kapsadığı GHSA kimliklerini, onu
gerektirmesine izin verilen dev üst bağımlılıklarını, bir `expiresAt` değerini, bir takip
işlemini ve nedeni belirtir. Bir girdi yalnızca şu koşullar geçerliyken uygulanır:

- bu kilit dosyasındaki düzeltme sürümünün altındaki paketin her kopyası `dev: true` olmalı ve yalnızca listelenen dev üst bağımlılıkları tarafından gerektirilmelidir (üretim yolu kapının başarısız olmasına neden olur);
- uyarı listelenmiş olmalı ve kritik olmamalıdır (yeni veya kritik bir uyarı yine engellenir);
- süresi dolmamış olmalı ve `retireWhenLatest` içindeki en son sürümler henüz düzeltilmiş ana sürüme bağımlı olmamalıdır.

Bir girdinin eklenmesi veya süresinin uzatılması sahibin kararıdır. Mevcut girdi: 8.0.0'ın altındaki `tar` (#21921).

- **Döngü algılama** — ✅ **TAMAMLANDI** (#15159 G-01/G-02). Buradaki eski metin `check:cycles` için "yeşil, küratörlü" kapı ifadesini kullanıyor ve `check:circular-deps` (dpdm) 91 döngü bildirdiği için bunun engelleyici olarak tutulmasını gerekçelendiriyordu. Bu yeşil sonuç **yanlış bir yeşildi**: `check:cycles` 5 alt dizini (450 dosya) tarıyor, yalnızca statik `import|export … from` ifadeleriyle eşleşiyor ve tüm `@/` ile `@omniroute/open-sse/` belirteçlerini atıyordu; dolayısıyla depoya hâkim olan dinamik import + alias döngülerini göremiyordu. Düzeltildi: kapı artık `src` + `open-sse` (5023 dosya) üzerinde ilerliyor, TypeScript AST'sinden belirteçleri topluyor (`import("…")` sayılıyor, tür konumundaki `typeof import("…")` sayılmıyor) ve tsconfig `paths` değerlerini çözümlüyor. 0 değil, **14** döngü buluyor. Önceden var olan 14 döngü bir kapı PR'ında düzeltilemeyeceği için `check:cycles` artık bir **eşik kontrolüdür** (`--ratchet`, `quality-baseline.json` içindeki `metrics.cycles.value = 14` tavanı, `direction: down`) — her _gerilemeyi_ engeller ve sayı yalnızca azalabilir. CI, `npm run check:cycles:ratchet` çalıştırır. Azaltma çalışması **A-01** ile birlikte yürütülür. `check:circular-deps` (dpdm), daha geniş kapsamlı ikinci görüş olarak bilgilendirme amaçlı kalır.
- **Karmaşıklık** — ✅ **TAMAMLANDI** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): tek bir ESLint taraması, cyclomatic ve max-lines ile bilişsel baseline'ların bağımsız kalması için `ruleId` temelinde sayım yapar; bağımsız `check:complexity` / `check:cognitive-complexity` kontrolleri yerel `--update` için tutulur.
- **`/api` halüsinasyon karşıtı kontrolü** — ✅ **TAMAMLANDI** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` üzerinde tek bir FS envanteri oluşturur; openapi-routes + docs-symbols yine bağımsız olarak raporlanır; bağımsız kontroller yerel çalıştırmalar için tutulur.
- **`check:node-runtime` 11 işte çalışıyor** — ⚠️ **düşük ROI.** Her biri ayrı bir runner'dır ve kontrol <1 sn sürer; toplam tasarruf, ucuz iş-başına korumayı kaybetme karşılığında yaklaşık 10 sn olur. Bu değişiklik zahmetine değmez.
- **CI lint üzerinde `typecheck:noimplicit:core`** — ✅ **lint işinden kaldırıldı** (bilgilendirme amaçlı `continue-on-error` idi); engelleyici tür yüzeyi `typecheck:core` + `check:type-coverage` tarafından sağlanır. Yerel script korundu.

### Etkinleştir / karar ver (operatör politikası)

- `check:openapi-security-tiers` (bilgilendirme amaçlı) — ❌ **Temiz biçimde etkinleştirilemez.** 0 koduyla çıkar ancak `LOCAL_ONLY_API_PREFIXES` altındaki çeşitli `traffic-inspector` rotalarında `x-loopback-only: true` açıklamasının bulunmadığı konusunda uyarır. Bunu zorunlu kılmak için önce bu açıklamaların `openapi.yaml` dosyasına eklenmesi gerekir.
- `typecheck:noimplicit:core` (bilgilendirme amaçlı) — büyük ölçüde engelleyici `check:type-coverage` eşik kontrolü tarafından kapsanır. Bir eşik kontrolüne dönüştürün veya gereksiz ikinci `tsc` geçişini kaldırın.
- `test:vitest:ui` (artık **engelleyici**) — önceden var olan hatalar `vitest.config.ts` içinde `// #8618` takip yorumlarıyla açıkça hariç tutulmuştur; yeni hatalar işi başarısız kılar.
- `check:secrets` (gitleaks, 3 belgelenmiş yanlış pozitif üzerinde dondurulmuş engelleyici eşik kontrolü) — 0'a ulaşmak için 3 tanesine izin listesine ekleyin veya bilgilendirme amaçlı seviyeye indirin. GitHub yerel secret-scanning + `check:public-creds` ile örtüşür.
- `check:pr-evidence` (engelleyici, PR gövdesi düzyazısını grep'ler) — yanlış pozitif riski yüksektir; kaldırılması Hard Rule #18 uygulamasını zayıflatır, bu nedenle gerçek bir politika kararıdır.
- `semgrep` (bilgilendirme amaçlı bağımsız) — OWASP aileleri için CodeQL ile örtüşür; baseline'ını bir eşik kontrolüne bağlayın veya kaldırın.

## İlgili Dokümantasyon

- Tedarik zinciri (kaynak, SBOM, Trivy, Puan Kartı): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — anahtar seti eşlik kapısı

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, iş `i18n-ui-coverage`). Her `src/i18n/messages/<locale>.json` yaprak anahtar kümesini `en.json` ile karşılaştırır ve anahtarın ne zaman eklendiğine bakılmaksızın eksik veya fazla yaprakta başarısız olur. `__MISSING__:` yer tutucuları mevcut olarak sayılır (içerikleri oran kapısının işidir). Bu, iki diff-based/percentage kapısının mutlak tamamlayıcısıdır: `check-ui-keys-coverage` yerel ayar başına %80'lik bir taban uygular ( ~ 13.000'den 43 eksik anahtar hala %99,7'yi okur) ve `check-new-key-coverage` yalnızca a PR `en.json` eklediği anahtarları değerlendirir. Şubesinin kesildiği günün `en.json` bir yerel ayar kümesi oluşturulur ve taban anahtar eklemeye devam ederken günlerce çevrilir; PR kümesinin kendisi hiçbir anahtar eklemiyor, bu nedenle 1. grup (#13044) dokuz yerel ayarda 43 anahtar eksik kaldığında ve grup 2 (#13660) sekizde 10 anahtar eksik kaldığında her iki kardeş de sessiz kaldı (2026-09-15). `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` ile kırmızıyı düzeltin; `extra` yaprağı, kaynağın onu bıraktığı anlamına gelir — `sync-ui-keys` onu bırakır (`--prune-extra`, varsayılan). `--warn` hatasız raporlar. `--catalog=cli` aynı karşılaştırmayı `bin/cli/locales` (`npm run i18n:check-keys:cli`) üzerinde çalıştırır; her iki adım da job `i18n-ui-coverage` yaşar. Mutlak kontrol yalnızca sürüm modundadır: PR özelliği `SKIP reason=pr-mode` görür ve düzeltme, sürüm yenilemede veya çeviri dalgasında çalışır, hiçbir zaman PR özelliğinde çalıştırılmaz; yerel ayar kataloglarını değiştiren bir PR, bunların her birinin bunun yerine birleştirme tabanına göre değerlendirilmesini sağlar ( `i18n-ui-coverage` işi altındaki "İki mod" konusuna bakın).

#### `check-new-key-coverage` — yeni anahtar i18n kapısı

`check-ui-value-drift` kardeşi. Bu bir İngiliz değerini yakalıyor** yeniden yazıldı** çevirileri geride kalırken; bu bir İngiliz anahtarını yakalıyor** eklendi** bazı yerel ayarlar ise bunu hiç almadı.

`check-ui-keys-coverage` bu sınıfı göremez: yerel ayar başına bir yüzde tabanı uygular ve ~ 13.000'den on bir eksik anahtar, kapsama alanını %99,9'da bırakır. Dil başına bir yüzde, "bu özellik çevrilmeden gönderilmiştir" ifadesini ifade edemez; — bir özelliğin tamamı, metin olmadan yeni bir yerel ayara yerleşebilir ve hiçbir zaman numarayı taşımaz.

Kodladığı olay: Düzenleme Kanvasının 3. Aşaması, on bir anahtarını o sırada var olan 42 yerel ayara çevirdi. Saatler sonra AB dili grubu (#13044) depoyu 51 bölgeye götürdü ve yeni gelen dokuz kişi (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) bunları hiçbir zaman almadı. `deepMergeFallback` eksik anahtarın yerine İngilizce'yi koyar, bu nedenle hata modu boş UI — gerçek yerine çevrilmemiş UI ve yapısı gereği sessizdir.

Kardeşi gibi o da** farkların farkında** , birleştirme tabanındaki İngilizceyi çalışma ağacıyla karşılaştırarak önceden var olan boşlukların donmuş kalmasını ve kapının açılması için geçiş yapılmasına gerek kalmamasını sağladık.

**Bir `__MISSING__:<english>` işaretçisi bunu karşılamıyor (2026-09-17'den beri).** Eskiden belgelenmiş erteleme — idi, 2026-09-16'daki sekiz özellik PRs 61 anahtar ekleyene ve çeviri yerine 65 yerel ayarın tamamına işaretleyiciyi damgalayana kadar çalışma zamanı İngilizce — düzeltmek için geri düşüyor: bu kapı her birini kabul etti, hiçbir şey PRs engellemedi ve gerçek çeviri oranı engelleme kapısı daha sonra herkes için sürüm ipucunda başarısız oldu (pt-BR %3,2 > %2,5 + 0.5). Artık bir işaretçi eksik çeviri olarak değerlendiriliyor. Yayın modu yalnızca 2026-11-13'ten beri: PR özelliği `SKIP reason=pr-mode` görür ve PR (`BASE_REF=origin/main`) sürümünde kapı, döngünün eklediği her anahtarı değerlendirir. Sürüm yenilemesindeki kırmızıyı veya çeviri dalgasını `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ile veya `npm run i18n:translate-new-keys` ile paralel olan tüm yerel ayarları düzeltin (`scripts/i18n/translate-new-keys.sh`, müstakil güvenli, `OMNIROUTE_TRANSLATION_*` env olmadan başlamayı reddediyor). İngilizce kalması gereken bir anahtar (sabitlenmiş bir product/engine/flag adı), hiçbir zaman bir işaretleyicinin arkasına değil, `scripts/i18n/untranslatable-keys.json` aittir. `vi` işaretçileri doğrudan yasaklar (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — park edilmiş test kapısı

`vitest.config.ts` `exclude` listesindeki bir dosya, çalışmayan bir testtir ve ağacı okuyan kişiye kapsam gibi görünür. `// #8618 — pre-existing failure; remove this exclusion when fixed` yorumunun arkasında altmış iki dosya birikti. Sorun #8618 11.08.2026'da kapatıldı ve takip ettiği liste 45 girişten 62'ye çıktı; her yeni giriş, ölü bir konuya işaret eden bir yorumu devraldı. Liste nihayet dosya dosya (#13204) ölçüldüğünde,** 62 kişiden 51'i kaynak değişikliği olmadan mevcut ağaca karşı geçti** .

Geçit, (a) bir izleme sorununu adlandırmak ve (b) ölçülen durumuyla birlikte `config/quality/vitest-exclusions.json` görünmek için gerçek bir dosyaya çözümlenen her hariç tutmayı gerektirir; bu nedenle, bir tane eklemek, 60 girişli bir dizide bir satır daha yerine, özel bir dosyada incelenebilir bir farktır. ~ 10 dakikaya mal olan ve periyodik bir işe ait olan — hariç tutulan testleri kasıtlı olarak yeniden çalıştırmaz; Her birinin en son ölçüldüğü envanter kayıtları.
