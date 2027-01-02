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

## Kapı envanteri ve yürütme profilleri

### Aday kabulü

CI ve Quality Gates iş akışlarının her biri istikrarlı bir karar verir: `Gate / CI` ve `Gate / Quality`. Sürümlendirilmiş kabul politikaları, her yukarı yönlü işi gerekli veya tavsiye niteliğinde olarak sıralıyor. Geçerli bir gerekli iş başarılı olmalıdır: eksik, iptal edilmiş, atlanmış, beklemede ve bilinmeyen sonuçlar PASS oluşturamaz. Geçerli bir yalnızca belge veya yalnızca katalog sınıflandırması, kod şeridini uygulanamaz hale getirebilir; kodsuz bir PR bunun yerine `test-doc-pinned` işine ( `pr-without-code` koşulu) borçludur; PR taslağı kabul edilen bir aday değildir. Bir `hotfix` etiketi delillerden feragat etmez.

Her iki iş akışı da PRs main/release dallarına, `main` gönderimleri, manuel gönderimi ve grup birleştirme olaylarını kapsar. Tüm seçimi itin, dağıtın ve birleştirme grubunu çalıştırın. `release/**` yapılan baskılar onları başlatmıyor (2026-10-18): her değişiklik zaten matrisi kendi PR çalıştırıyordu ve birleştirilmiş kombinasyon, Release-Green'in işi (`docs/ops/RUNNER_BOX.md` → Barındırılan şerit). Çatallar ve birleştirme grupları, aksi takdirde kendi kendine barındırılan çalıştırıcıları seçen işler için barındırılan çalıştırıcıları kullanır; Yeterli barındırılan kapasitenin kullanıma sunulmadan önce doğrulanması gerekir.

Sıradan bir PR hızlı seçimi çalıştırır. Kabul ilkesinin `full-code` şeritleri (paket yapısı, Electron duman, Bun SQLite, ekosistem ve protokol istemcileri) yalnızca Birleştirme kuyruğu taslağında veya tam çalıştırmada çalışır: `gh workflow run ci.yml --ref <branch>`. Entegrasyon paketi (`test-integration`, iki parça) 2026-11-28'de bu şeritleri terk etti ve her hazır kod PR üzerinde çalışıyor: yalnızca çok yönlü kuyruk kümesinde çalışırken, entegrasyon testini kıran bir PR tek başına yeşil ve grupta kırmızıydı.

Tarayıcı E2E (`test-e2e`, dokuz parça, koşul `e2e-surface`) aynı nedenden dolayı 2026-11-29'da onları bıraktı: #21442 bir kontrol paneli modelini değiştirdi, E2E kendi CI atladı ve çok yönlü kuyruk grubundaki bir spesifikasyonda başarısız oldu. Tam çalıştırma, yalnızca test amaçlı olmayan kodlu her fark için onu çalıştırmaya devam eder. Fark E2E yüzeyine temas ettiğinde hazır bir PR onu çalıştırır ve `Gate / CI` bunu gerektirir; diğer PRs bunu atla. Yüzey, hem işin `if` hem de kabul koşulu tarafından okunan `e2eSurface` ( `scripts/quality/classify-pr-changes.mjs` cinsinden `touchesE2eSurface()` ) sınıflandırıcı çıktısıdır. Temel ipucunun üstünde PR neleri değiştirdiğini okur: birleştirme işleminin dosyaları, ilk ebeveynine (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ile iletildi) karşı kontrol edilir. Diğer bayraklar `base.sha..head.sha` okur ve diff tabanının arkasındaki PR dallanma noktasından bu yana tabanın ne değiştirdiğini listeler, tersine çevirir (#21344, 103 geride işlem yapar: 8'e karşı 333 dosya). Birleştirme işleminin listesi okunamadığında `e2eSurface`, `true` olur. Yüzey:

- arayüz: `ui` değişim alanı (`src/app/(dashboard)/**` ve `src/shared/components/**`), `src/app/api/**` olmadan ve rota işleyicileri olmadan `src/app/**` geri kalanı (kontrol panelinin dışındaki sayfalar, düzenler, `globals.css`, hata sayfaları) ve satıcı kit `packages/ui-kit/**`, her durumda testleri ve belgeleri olmadan;
- her sayfanın geçtiği girişler: `src/proxy.ts` ve `src/server/authz/**` (her sayfaya erişime authz boru hattı karar verir, `/login` giden yol da dahildir), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` veya `@playwright/test` bir darbesi uygulamayı veya paketin kendi çalıştırıcısını değiştirir), `src/i18n/request.ts` ve `src/i18n/routeNamespaces.generated.json`, testleri ve belgeleri olmadan;
- paketin kendi dosyaları: orada `*.test.*` dosyaları olmayan `tests/e2e/**` (`ecosystem`, `protocol-clients` ve `system-failover` diğer işlere aittir; Playwright `testMatch` `**/*.spec.ts`, yani önemli olan teknik özellikler ve bunların yanında içe aktardıkları modüllerdir), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` ve `scripts/dev/run-next-playwright.mjs` ( Playwright sunucusu başlar).

Kasıtlı olarak dışarıda bırakıldığı için böyle bir PR, omni-queue toplu işleminde hala E2E özelliklerini ilk olarak karşılıyor:

- tek başına `package.json` : komut dosyaları sık sık değişir ve uygulamayı değiştirmez (bağımlılık artışı `package-lock.json` de değiştirir, bu da önemlidir);
- `public/**`: sunucunun olduğu gibi sunduğu statik dosyalar;
- `src/i18n/messages/**`: yalnızca katalogdan oluşan bir fark kod değildir, dolayısıyla E2E işinin ihtiyaç duyduğu yapı onun için çalışmaz ve çeviri dalgası sürüme aittir;
- bu yolların dışındaki paylaşılan kancalar ve depolar: hiçbir yol öneki bunları bir içe aktarma grafiği olmadan sınırlandırmaz;
- arka uç kodu: `src/app/api/**` ve `src/app/**` altındaki diğer yerlerdeki `src/app/a2a/route.ts` ve `src/app/healthz/route.ts` gibi her Sonraki rota işleyicisi (`route.ts`, `.tsx`, `.js`, `.mjs`). `src/app/(dashboard)/**` altındaki bir işleyici `ui` etki alanında kalır.

Bu durumdan bu yana `Gate / CI` önceki dokuz parçaya borçlu olan PRs, yüzeydeki PRs özelliğinin yanı sıra:

- taslaktan çıktıktan sonra PR `main` yayınlanması: birleştirme taahhüdü tüm döngüyü taşır;
- birleştirilmesi bir arayüz dosyasını veya yukarıdaki girişlerden birini getiren geri senkronizasyon PRs (`main` sonraki `release/vX.Y.Z`);
- `config/quality/e2e-timings.json` değiştiğinde `chore/derived-refresh` robot PR.

Her JSON makbuzu, teslim alınan SHA, iş akışı çalıştırmasını ve girişimini tanımlar. CLI checkout/event SHA uyumsuzluğunu reddeder. İş akışı testleri, politika üyeliğini karar işinin `needs` listesine bağlar, böylece yeni veya kaldırılmış bir şerit sessizce ortadan kaybolamaz. Makbuzlar, yayın, dağıtım veya mevcut bir tavsiye niteliğindeki tarayıcının dahili içeriğini değil, kendi iş akışlarını kapsar. Şube kurallarında her iki çek adının da etkinleştirilmesi ayrı bir yönetim değişikliğidir; bu işlerin eklenmesi şubeyi korumaz.

### Sırayı birleştir

> **2026-11-19: Birleştirme birleştirme sırası kullanımdan kaldırıldı** (sahibin kararı). `.mergify.yml` artık bir kuyruk tanımlamıyor ve bir çekme isteğini birleştiren veya yeniden yazan Birleştir komutlarını reddediyor. PRs sürümü, omni-queue canlı modda çalışana kadar ve bundan sonra omni-queue aracılığıyla ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) "Aktif sürümde yeşil kapılar gerektir" (`Gate / CI` + `Gate / Quality`) depo kural seti altında elle birleştirilir. Aşağıda açıklanan Birleştirme taslaklarının iş akışı yönetimi hala `ci.yml` ve `quality.yml` biçimindedir ancak artık Birleştirme taslağı açılmaz.

`queue` etiketi Birleştirme kuyruğuna (`.mergify.yml`) bir PR gönderir. Mergify, bir `mergify/merge-queue/` dalında bir PR taslağı açar, CI tüm seçimi orada çalıştırır ve orijinal PR `Gate / CI`, `Gate / Quality` ve `Merge integrity (changelog + generated skills)` geçtiğinde birleşir.

Kuyruktan çıkarma işleminden sonra push her zaman PR yeniden kuyruğa almaz. Bunun üzerine `@mergifyio queue` yorumlayın.

### PR title/body düzenlemeleri ve yeniden hedeflemeler

`ci.yml`, `quality.yml` ve `api-route-typecheck.yml` GitHub iki farklı şey için gönderdiği `pull_request` `edited` olayını dinler:

- **Bir baz değişikliği** (her sürüm donmasında olduğu gibi bir yeniden hedefleme). Etkinlik `changes.base` taşır. Çalıştırma, paylaşılan eşzamanlılık grubunu kullandığından eski tabandaki eski çalıştırmayı iptal eder. `synchronize` gibi, GitHub PR test birleştirmesini test eder, ancak yeniden hedefleme bu birleştirmeyi her zaman yeniden oluşturmaz: serbest bırakma dondurmasında GitHub kişiyi 12 saatten daha genç tutar ve çalıştırma eski tabanı yeniden test eder. `scripts/release/rehome-open-prs.mjs` bu 12 saati bekler ve `--recheck`, CI en son eski temelde çalışan PRs listeler. Kural `scripts/release/lib/test-merge.mjs`.
- **Bir başlık veya gövde düzenlemesi** (`changes.title` veya `changes.body`, `changes.base` yok). Botlar çekme isteği başına birkaç tane yapar: Mergify kuyruk özetini taslaklarına, CodeRabbit özetini, Blacksmith uygulamasını altbilgisine yazar. Böyle bir çalıştırma kendi eşzamanlılık grubunu (`-metadata-edit-<run_id>`) alır, dolayısıyla aynı kafadaki gerçek çalıştırmayı iptal edemez ve `Merge integrity` dahil her iş atlanır. Çalıştırma `skipped` sona erer.

Her iki değişikliği de adlandırmayan bir `edited` olayı her şeyi çalıştırır.

Metni okuyan iki kontrol, bir başlık veya gövde düzenlemesinde, kendilerine ait küçük bir iş akışında yeniden çalıştırılır; `pr-metadata-checks.yml` ( `PR metadata checks` kontrol edin): başlık ve gövde üzerinde `check-ai-attribution.mjs` ve gövde üzerinde `check-pr-evidence.mjs`. Taslakları ve kapalı çekme isteklerini atlar. Hiçbir dal kuralı veya kuyruğu bunu gerektirmez ve `Gate / CI` kararını değiştirmez: gövdesi nedeniyle orada kırmızı olan bir çekme isteğinin düzenlemeden sonra hala bir itmeye ihtiyacı vardır.

Atlanan bir iş, değerlendirilmemiş `name:` ifadesiyle adlandırılır; dolayısıyla, tüketicinin çekini ismine göre okuduğu her iş (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) bir ifade adına sahiptir. Bir düzenleme çalıştırmasının atlanan işi hiçbir zaman gerekli adı almaz ve gerçek çalıştırmanın denetimi, dal kuralları, Birleştirme ve çok amaçlı kuyruk için bu adın en yenisi olarak kalır. Gerekli adı taşıyan atlanan bir kontrol, şube kurallarına aktarıldığı ve Birleştirme'de başarısız olduğu şeklinde okunur ve bu da #18961 bir tanesinde sıraya koyar (2026-11-04). omni-queue, `skipped` ile sonuçlanan bir çalıştırmanın o kafadaki ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) gerçek çalıştırmaların yerini almasına izin vermez. Sözleşme `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` ve `tests/unit/pr-metadata-checks-workflow.test.mjs` ile sabitlenir.

### Kabul düşürücüde tutulan kanıtlar

`scripts/quality/validate-release-acceptance.mjs` sağlanan bir planı ve onun manifestolarını azaltır; planın sürüm hattının tamamını kapsadığını ortaya koymaz. Plan `VERIFIED` olsa bile raporları `releaseAcceptance: false` açıkça ayarlıyor. `release-acceptance.yml` iş akışı, gerçek yapı, paket, önyükleme veya promosyon makbuzlarını değil, hâlâ gölge fikstürleri kullanıyor.

CLI `--evidence-root` saklanan kanıtları doğrulamasını gerektirir. Dosyalar `<evidence-root>/<artifact_id>/<member>` olarak çözümlenir ve SHA-256 olarak karma işlemi uygulanır. Kanıtı olmayan bir PASS kaydı, eksik veya değiştirilmiş bir dosya, güvenli olmayan bir yol veya sembolik bağlantı, doğrulamayı engeller. Eksik dosyalar, boş başarılı günlüklere eşdeğer değildir. Mevcut SHA/run/attempt kontrolleri bağımsız kalır: eşleşen baytlar eski bir alındı bilgisini kurtaramaz. Dosya bütünlüğü, yürütme orijinalliğinin veya yapı tanıtımının kanıtı değildir.

### Statik tarama envanteri

Sürümlendirilmiş npm-alias envanteri ve statik tarama üyeliği `config/quality/gate-manifest.json` yayınlanıyor. Komut dosyası adlarını ve tam komutları `package.json` göre doğrulamak için `npm run check:gate-manifest` çalıştırın; eklemeler, çıkarmalar ve komut kayması CI hem yerel kancada hem de değişiklik sınıflandırma işlerinde başarısız olur. Takma ad bir iş akışı işi, matris örneği veya test durumu değildir: bu sayımlar birbirinin yerine kullanılabilir olarak sunulmamalıdır.

Seçilen takma adları çalıştırmadan incelemek için `npm run quality:scan -- --list` veya `npm run quality:scan:fast -- --list` kullanın. Çalıştırıcı npm giriş noktasını çağırır, böylece çalışma zamanı (yapılandırılan yerde Bun dahil) korunur. Bildiri, bu profillerin dışında ayrı olarak çağrılan takma adları kaydeder ve salt okunur tarama profillerinde bakım komutları yasaktır.

Bu profiller yalnızca statik taramayı kapsar. Ürün testlerini, kapsamı, paketlemeyi, harici kontrolleri veya adayın tam sürüm kabulünü onaylamazlar. İş akışı kabulü bağlantılı `config/quality/admission-policy.json` ve `scripts/quality/admission-verdict.mjs` kullanır. Sürüm gözlemcisi profilleri ayrı kalır; Geçerli çek ve makbuzlarını bağımsız olarak inceleyin. Gözlemcinin tam statik komutları, `audit:deps`, mutasyon testi seçimi ve çeviri kontrolleri de dahil olmak üzere `config/quality/release-green-static-profile.json` bildirilir. Yükleyici, npm komutlarını package.json ve modellenmiş CI/Quality bildirimlerine göre doğrular; kabuk belirteçlerini argüman olarak yürütmek yerine sürüklenmeyi reddeder. Gerekli tarayıcı SKIP/INCOMPLETE çıkışı PASS oluşturamıyor. Profil, harici hariç tutmaları kaydeder ve barındırılan kapsamın, test matrislerinin, paket veya dağıtım kanıtlarının yerini almaz. Aşağıdaki düzyazı envanteri bir kapının gerçekten çalıştığının kanıtı değil, bir referanstır.

Komut dosyaları `scripts/check/` (politika kapıları) ve `scripts/quality/` (cırcır motoru) altında yaşar. Doğruluğun CI kaynağı `.github/workflows/ci.yml`.

### PR hızlı yolunu (`quality.yml`) serbest bırakın

`.github/workflows/quality.yml` main/release PRs üzerinde CI tamamlar, `main` iter, grupları gönderir ve birleştirir. PRs yol filtreli hızlı kontrolleri kullanır. Kalıcı olarak devre dışı bırakılan kopya yapı kaldırıldı; gerçek build/package/boot kontrolleri CI kalır. Birim paketi ve vitest yalnızca CI (`Unit Tests (N/16)` ve `Vitest`) cinsinden çalışır.

| İş                                               | Kapsam                                                                                                                                        | Engelleme            |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API dokümanlar referanslar ve dokümanlar-tümü                                                                                  | Evet                 |
| `Fast Quality Gates`                             | Kod PRs; statik kontroller, ci.yml işi çalıştırılmaması, yeni kod mandalları, TS7 mandalları, unutulmuş kardeş testleri (tavsiye niteliğinde) | Evet                 |
| `Impacted unit tests (TIA shadow)`               | Kod PRs; birim, #8084 ( `Gate / Quality` dışında) kanıtı olarak değişimin etkilerini test eder                                                | HAYIR                |
| `Merge integrity (changelog + generated skills)` | Taslak olmayan PRs; değişiklik günlüğü ve oluşturulan beceri senkronizasyonu                                                                  | Evet, çatallar dahil |

#### Unutulan kardeş testleri raporu

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` tavsiye niteliğindeki bir adımı olarak çalışır ve test etki haritasının arkasında içe aktarma çözümleyicisini yeniden kullanır. Değiştirilen her üretim modülü için, çekme isteği farkında aday testi bulunmadığında deterministik `changed module/symbol -> static consumer -> candidate sibling test` zincirlerini rapor eder. Markdown özeti ve JSON sonucu, herhangi bir engelleme kullanıma sunulmadan önce kalibrasyon için `forgotten-sibling-tests` iş akışı yapısı olarak korunur.

Namlu yeniden dışa aktarımı ve dinamik içe aktarma işlemleri yalnızca çözümleme tanılamasıdır; asla engelleyici bir bulgu yaratmazlar. İncelenen istisnalar `config/quality/forgotten-sibling-allowlist.json` yayınlanıyor. Her giriş, tüketici ve aday testine isim vermeli, belirli bir gerekçe sunmalı ve bir GitHub sorununu veya çekme isteğini bağlamalıdır. Yanlış biçimlendirilmiş girişler kapatılamaz. İstisnalar, silinmiş bir aday testi veya `.skip`/`.todo` ekleyen bir farkı bastıramaz; iddia zayıflatma ve diğer maskeleme işlemleri bağımsız olarak bloke eden `check:test-masking` kapısına ait olmaya devam etmektedir.

### İş: `lint`

Kabul edilen PRs `main` veya `release/**` yapılan kod değişiklikleri için çalışır. Başarısızlık durumunda bloklar birleşir.

| Komut dosyası (`npm run ...`)     | Doğrular                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Engelleme                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | Node.js sürümü desteklenen aralıkta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Evet                                    |
| `check:cycles`                    | `src/` + `open-sse/` tamamında döngüsel içe aktarmalar (AST tabanlı, tsconfig `paths` çözümlendi). Herhangi bir döngü mevcut olduğunda Bare 1'den çıkar ( #15281 bu yana arıza kapalıdır) ve SCCs listeler. `check:cycles:ratchet` ( CI çalıştırdığı şey) `quality-baseline.json` — `metrics.cycles` tavanını aştığında bloklar şu anda 14, `direction: down`, bu nedenle yalnızca düşebilir (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Evet (cırcır)                           |
| `check:boundary`                  | `open-sse → src` birleştirme: motordan uygulamaya dosyadan dosyaya benzersiz içe aktarmalar (`scripts/quality/measure-boundary.mjs`; uç listesi, v4 core/module-split iyileştirme biriktirme listesidir). Bare = danışma raporu ( `quality:boundary` ile aynı). `check:boundary:ratchet` ( CI, `quality.yml` hızlı kapı mandal döngüsünde de çalıştığı şey), sayım ölçülen 771'de tohumlanan `quality-baseline.json` — `metrics.boundaryOpenSseToSrc` tavanını aştığında bloklar, `direction: down`; `--update` yalnızca onu düşürür; PRs tabana göre (`--base-ref`, aşağıya bakın)                                                                                                                                                                                                                                                                                                                                                                                                                           | Evet (cırcır)                           |
| `check:route-validation:t06`      | Tüm rotalarda Zod şemaları mevcut (Kademe 6 politikası)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Evet                                    |
| `check:any-budget:t11`            | `@ts-expect-error // any` sayısı bütçeyi aşmıyor (Kademe 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Evet                                    |
| `check:provider-consistency`      | `providers.ts` her sağlayıcının `providerRegistry.ts` eşleşen bir girişi vardır (ve bunun tersi de izin verilenler listesindedir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Evet                                    |
| `check:model-lifecycle`           | Elle tutulan üç yönlendirme tablosu, kontrol edilen yaşam döngüsü anlık görüntüsüyle (#11503) tutarlı kalır: `FITNESS_TABLE` (`taskFitness.ts`), `REGISTRY` yönlendirebileceği kullanımdan kaldırılmış bir kimlik almaz; her `BUILT_IN_ALIASES` hedefi `REGISTRY` bulunur ve kullanımdan kaldırılan kimlik anlık görüntüsünde yoktur; hala `REGISTRY` olan her emekli kimlik `allowedRetiredInCatalog` iletilir veya listelenir; ve bu anlık görüntüde hiçbir `DEFAULT_DEGRADATION_MAP` kaynağı veya hedefi kullanımdan kaldırılmış görünmüyor. Bu, bir modelin halihazırda canlı bir yukarı akış tarafından sunulduğunu kanıtlamaz. Çevrimdışı —, `npm run quality:refresh-model-lifecycle` ile elle yenilenen `config/quality/model-lifecycle.json` ile karşılaştırılır (ağ; CI bağlı değildir). `allowedRetiredInCatalog` bir yanma mandalıdır: yalnızca izleme sorunu olan bir giriş ekleyin.                                                                                                             | Evet                                    |
| `check:fetch-targets`             | İstemci tarafı `src/` her `fetch("/api/...")` gerçek bir `route.ts` çözümlenir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Evet                                    |
| `check:deps`                      | Depodaki her `package.json` tüm `npm install` -able derinlikleri `dependency-allowlist.json` içindedir; yeni sabitlenmemiş veya eğimli paketler işaretlendi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Evet                                    |
| `audit:deps`                      | Beş bağımsız kilit dosyasının tamamının npm denetimi (root, Electron, OpenCode eklentileri v1/v2 ve sağlayıcı). Yüksek ve kritik uyarılar, bu köklerin `package.json` veya `package-lock.json` değiştiren bir çekme isteğini ve PR olmayan her çalıştırmayı (gecelik Sürüm-Yeşil, kırmızı tabanla açılır) engeller; diğer çekme istekleri uyarı alır. `config/quality/dependency-audit-exceptions.json` ( `check:vuln-ratchet` ile paylaşılan) incelenen, süresi dolan istisnalar, yalnızca geliştiricilere yönelik bir paketin listelenmiş, kritik olmayan tavsiyelerini kapsayabilir; aşağıdaki "Bağımlılık danışma istisnaları" konusuna bakın. Eksik veya başarısız denetimler INCOMPLETE ve bloktur. Kapsam başına kilit karmaları ve raporlar korunur.                                                                                                                                                                                                                                                  | Evet                                    |
| `check:lockfile`                  | İzlenen her `package-lock.json` (kök, Electron ve OpenCode paketleri) bütünlüğü — https kaydı, bütünlük karmaları, paket adıyla eşleşen adresler, ana bilgisayar geçersiz kılma yok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Evet                                    |
| `check:licenses`                  | Üretim bağımlılıkları için SPDX lisansı izin verilenler listesi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Evet                                    |
| `check:tracked-artifacts`         | Derleme yapıtları/taahhütlü `node_modules` sembolik bağlantıları yok (ayrıca husky ön işlemede çalışır; ön itme kasıtlı olarak hafiftir — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Evet                                    |
| `check:ai-attribution`            | PR taahhütlerinde, başlıkta veya gövdede AI/bot `Co-Authored-By` fragmanı veya AI oluşturma altbilgisi yok — Sert Kural #16 ( PR→ `release/**` — için `quality.yml` hızlı geçiş döngüsünde olay yükünü okur, PRs — işlem yapılmaz ve PR→ `main` için `ci.yml` lint'te yalnızca PR adımı; ayrıca husky `commit-msg` kancası; insan ortak yazarlara izin verilir; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Evet (geçerli olduğunda)                |
| `check:vitest-exclusions`         | Her Vitest hariç tutma işlemi bir izleme sorununu adlandırır ve `config/quality/vitest-exclusions.json` (#13204) görünür                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Evet                                    |
| `check:file-size`                 | Kaynak dosyaları (`.ts`, `open-sse/`, `electron/`, `bin/` `src/`/`.tsx` ) `cap` içinde kalır ve test dosyaları (`*.test.ts(x)`) `testCap` içinde kalır; `file-size-baseline.json` (`frozen` / `testFrozen`) biçiminde dondurulmuş dosyalar kayıtlı boyutlarını aşmamalıdır                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Evet                                    |
| `check:error-helper`              | executors/handlers hata yanıtları `buildErrorBody()` / `sanitizeErrorMessage()` kullanır (Zor Kural #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Evet                                    |
| `check:migration-numbering`       | Taşıma dosyası adları: eski `001`–`241` serisi dondurulmuştur ve yeni dosyalar `YYYYMMDDHHMMSS_<description>.sql`. PR tabanına karşı, kaldırılmış bir geçişi, uyumluluk girişi olmayan yeniden adlandırılmış bir geçişi ve son şeması değişmeyen sıra dışı veya düzenlenmiş bir geçişi reddeder. Ayrıca, işleme `src/lib/db/migrations/` altında bir dosyayı aşamalandırdığında husky ön işleme kancasında çalışır (yalnızca adlar, kopyalar ve dondurulmuş seriler; tabanla karşılaştırma CI — #20578 içinde kalır)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Evet                                    |
| `check:public-creds`              | `publicCreds.ts` dışında gerçek OAuth `client_id`/`client_secret` veya Firebase Web anahtarı yok (Zor Kural #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Evet                                    |
| `check:db-rules`                  | `src/lib/db/` modüllerinin dışında ham SQL yok; `localDb.ts` varil ithalatı yok (Zor Kurallar #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Evet                                    |
| `check:known-symbols`             | Dağıtım tablolarında kayıtlı sağlayıcı yürütücüleri, yönlendirme stratejileri ve çevirmenler, yetim veya bildirilmemiş semboller olmaksızın disk — dosyalarla eşleşir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Evet                                    |
| `check:route-guard-membership`    | Bir alt süreç oluşturan her rota `isLocalOnlyPath()` (Zor Kurallar #15/#17) göre sınıflandırılır.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Evet                                    |
| `check:test-discovery`            | Depodaki her `*.test.ts` / `*.spec.ts` dosyası en az bir test çalıştırıcısı tarafından toplanır (cırcır: `test-discovery-baseline.json` yetim listesi yalnızca küçültülebilir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Evet                                    |
| `check:test-tla-order`            | `tests/unit` altındaki hiçbir `node:test` dosyası bir testi kaydetmez, üst düzey bir `await` ulaşır ve ardından daha fazlasını kaydeder (#18045; ratchet: `test-tla-order-allowlist.json` yalnızca küçültülebilir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Evet                                    |
| `check:agent-skills-sync`         | Oluşturulan aracı becerileri yapıları, kaynak kataloglarıyla eşleşir (sapma yok). Serbest bırakma modu her beceriyi kontrol eder; PR özelliği (`pr` modu) yalnızca oluşturulan metnini düzenlediği becerileri kontrol eder — bkz. [Oluşturulan dosyalar ve türetilmiş taban çizgileri](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Evet (geçerli olduğunda)                |
| `check:provider-asset-provenance` | Sağlayıcı logos/assets kayıtlı bir menşe girişi taşıyor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Evet                                    |
| `lint:json`                       | JSON yapılandırma dosyaları repo lint kurallarını ayrıştırır ve karşılar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Evet                                    |
| `typecheck:core`                  | hatasız TypeScript derlemesi (yalnızca tavsiye amaçlı uyarılar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Evet                                    |
| `typecheck:noimplicit:core`       | Sıkı `noImplicitAny` — ileriye dönük; önceden var olan birçok arama sitesinin hâlâ ek açıklamalara ihtiyacı var                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Danışma** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` kapsamı `src/app/(dashboard)/**` (#7033) — `typecheck:core` seçilmiş 27 dosyalı izin verilenler listesi herhangi bir TSX kontrol paneli içermez ve `next build` de hiçbir zaman tür kontrolü yapmaz (`next.config.mjs` `ignoreBuildErrors: true` ayarlar), dolayısıyla oradaki yetim tanımlayıcı regresyonları (#6625/#6909) CI tarafından görünmezdi. Dondurulmuş per-file/per-TS-code sayım temel çizgisine karşı farklar (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` ile aynı eski uygulama modeli) — yalnızca temel sayım ötesindeki NEW hataları geçidi başarısızlığa uğratır; Önceden var olan bir hata düzeltildiğinde `--update` ile mandalı azaltın.                                                                                                                                                                                                                                                                                                            | Evet                                    |
| `check:build-typecheck`           | `tsconfig.build.json` üzerinde tam uygulama üretim türü kontrolü (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), yüzey `typecheck:core` 27 dosyalık izin verilenler listesi ve kontrol paneli kapısı kapsamaz. `config/quality/build-typecheck-baseline.json` karşı farklar; yeni veya yükseltilmiş (dosya, kod) başına sayım başarısız olursa, daha düşük bir sayım sizden hızlanma yapmanızı ister. `--update` `--force-regressions` geçilmediği sürece çalıştırma yeni veya yükseltilmiş bir çift içerdiği sürece reddeder ve `--force-nocheck` geçilmediği sürece yeni susturulmuş bir dosyayı reddeder, dolayısıyla taban çizgisini yeşile dönecek şekilde genişletmek ve kalıcı bir sessizlik vermek iki ayrı kasıtlı eylemdir. Çıplak bir `--force` reddedilir. Ayrıca `@ts-nocheck` için derleme kapsamını `config/quality/ts-nocheck-baseline.json` karşı tarar, çünkü onu kullanan bir dosya hiçbir tanılama bildirmez ve aksi takdirde her kapı tarafından görünmez olur. | Evet                                    |

#### İki typecheck programı farklı yanıt veriyor

`typecheck:core` ve `check:build-typecheck` farklı programları farklı seçenekler altında derler ve aynı dosyanın birinde temiz, diğerinde hatalarla dolu olabilir.

`tsconfig.build.json` `"strict": false` ayarlar, dolayısıyla `noImplicitAny` kapalıdır. Çekirdek yapılandırma, daha katı seçeneklerle özel olarak hazırlanmış 27 dosyalık bir izin verilenler listesi derler ve her girişin içe aktarma grafiğini takip eder, böylece derleme programında hiçbir zaman görünmeyen dosyalar yine orada kontrol edilir.

Bir dosyanın yazılıp yazılmadığını değerlendirirken sonuç önemlidir:** `check:build-typecheck` kapsamında sıfır teşhis, sıfır anlamına gelmez** . `@ts-nocheck` 26 dosyadan çıkarmak, derleme programında bunlardan 23'ünün temiz olduğunu gösterdi; Bunlardan 16'sı yaklaşık 120 örtülü olarak ortaya çıktı - kesin olanda herhangi bir hata. Bir dosyayı temiz olarak çağırmadan önce her ikisini de kontrol edin.

### İş: `quality-gate`

Birim parçalarına ve `test-coverage` paralel olarak `lint` sonra çalışır (lint işinin ESLint raporunu okur): kapsamayı beklemez. Başarısızlık durumunda bloklar birleşir.

| Senaryo                      | Doğrular                                                                                                                                                                          | Engelleme                    |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `quality:collect`            | `quality-metrics.json` yayar (lint işinin raporundan ESLint warning/error sayıları, OpenAPI ve i18n UI kapsamı; bu işte kapsam raporu yok)                                        | Evet (cırcırın yukarı akışı) |
| `quality:ratchet`            | `coverage.*` dışındaki `quality-baseline.json` her metrik gerilemedi (`--allow-missing --except coverage.`; ESLint uyarıları ≤ temel çizgisi)                                     | Evet                         |
| `check:duplication`          | Kod çoğaltma (jscpd@4) `quality-baseline.json` temel çizgiyi aşmıyor                                                                                                              | Evet                         |
| `check:complexity`           | Dosya düzeyinde siklomatik karmaşıklık sınırı aşmaz (çekirdek ESLint `complexity` + `max-lines-per-function`)                                                                     | Evet                         |
| `check:cognitive-complexity` | Bilişsel karmaşıklık mandalı (`eslint-plugin-sonarjs`) — ayrı ESLint geçişi; CI her ikisini de tek `check:complexity-ratchets` adımı olarak birleştirilmiş olarak çalıştırır      | Evet                         |
| `check:dead-code`            | Kullanılmayan dışa aktarmalar/dosyalar mandalı (knip), taban çizgisine göre gerilemez                                                                                             | Evet                         |
| `check:compression-budget`   | Sıkıştırma karşılaştırmalı bütçe — motor başına jeton tasarruf tabanları gerilememelidir                                                                                          | Evet                         |
| `check:type-coverage`        | Yüzde tipi mandal (`type-coverage`) gerilemez; büyük ölçüde `typecheck:noimplicit:core` kapsar                                                                                    | Evet                         |
| `check:codeql-ratchet`       | Açık CodeQL uyarı sayısı gerilemez ( `gh api` aracılığıyla okur; belirteç olmadan zarif atlama) — yenileme temposu ve manuel tetikleme: aşağıdaki "CodeQL mandalı" bölümüne bakın | Evet                         |
| `check:type-scale-ratchet`   | Kit tipi ölçek: 12 pikselin altındaki boyutlar ve `src/` `font-bold` yalnızca aşağı iner (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ayrıca ön işleme kancasında             | Evet                         |

#### Kapsama mandalı `test-coverage` çalışır

`quality-baseline.json` `coverage.*` ölçümleri `quality-gate` değerlendirilmez. `test-coverage` işi ("Kapsam"), birleştirilmiş raporu (`coverage/coverage-summary.json`) oluşturan adımdan hemen sonra bunları kendisi değerlendirir:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` adı önekle başlayan metrikleri tutar, `--except <prefix>` diğer tüm metrikleri (`scripts/quality/lib/metric-filter.mjs`) tutar. `--only coverage.` ile toplayıcı kapsam özetini okur ve başka hiçbir şey yapmaz: ESLint yürüyüşü ve tüy bırakmayan yapı yoktur, dolayısıyla `test-coverage` `lint` bağlı değildir.
- `test-coverage` çalıştırma katıdır: `--allow-missing` yoktur, bu nedenle raporun taşımadığı taban çizgisinin `coverage.*` metriği işi başarısızlığa uğratır. Hiçbir temel ölçüm seçmeyen bir filtre (önekte bir yazım hatası), sıfır ölçümle geçmek yerine 2'den çıkar.
- Temel çizginin her metriği iki işten tam olarak birine göre değerlendirilir; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` taban çizgisini ve `ci.yml` okur ve iki dilim üst üste geldiğinde veya bir metriği dışarıda bıraktığında başarısız olur.

Neden bölünme: `quality-gate` `test-coverage` yalnızca kapsam özetini okumak için beklerdi, bu da tüm işi CI kritik yolunun sonuna yerleştirirdi ve `--allow-missing` eksik kapsama raporunu atlanan bir kapsama çarkına dönüştürdü. Deterministik çarklar artık birim parçalarına veya kapsama işine ne olursa olsun çalıştırılıyor. Kapsam regresyonu `test-coverage` işini başarısızlığa uğratır ("Kapsama"yı işaretleyin), artık "Kalite Cırcır" değil.

#### Birim kapsamı: parça başına birleştirildi

Her `test-unit` parçası kendi ham V8 kapsamını katlar ve `test-coverage` 16 sonucu karar veren rapora katlar. Her olayda (bir çekme isteği, bir itme, çok yönlü kuyruk adayı, `merge_group`, bir gönderim):

- her bir parça, paketi ham V8 kapsamıyla çalıştırır, mühürler (`prepare-v8-coverage.mjs pack`), mühürlü yapıyı tek bir kısmi toplama (`prepare-v8-coverage.mjs merge-shard`, kabul, doğrulama ve `prepare` kullandığı katlamayla birlikte) katlar ve `coverage-partial-<attempt>-<shard>` olarak yükler. Kısmi, katlandığı mühürlü ham bildirimi taşır (`pack-manifest.json`, bayt için bayt). Yeşil bir parça başka hiçbir şeyi yüklemez; kırmızı bir parça ham dosyalarını hâlâ `failed-unit-coverage-<attempt>-<shard>` olarak yüklüyor;
- `test-coverage` `select-v8-coverage.mjs <receipt> 16 partial` ile her bir parçanın üreticisini seçer (parçanın en son denemesi, başarılı, paketleme, birleştirme ve yükleme adımları tamamlanmış: ham yapıtların takip ettiği kural, kendi alım politikası `v8-shard-partial-provenance-v1`), bu 16 parçayı yapı kimliğine göre indirir, bunları katlar (`prepare-v8-coverage.mjs combine`) ve c8 raporunu yukarıdaki eşikler ve kapsama mandalıyla oluşturur.

Kapalı başarısız oluyor. `combine` bir kısmi eksik olduğunda, başka bir denemeye, çalıştırmaya veya adaya ait olduğunda, değiştirilmişse (paketlenmiş veya ham karma), bir kısmi adı altında ham bir yapı ise, makbuzun seçtiği biri değilse, diğerlerinden başka bir ödeme kökü altında birleştirilmişse veya taşıdığı mühürlü manifest dışında ham girdileri, baytları veya aday kaynakları belirttiğinde c8 çalışmadan önce işi durdurur. `prepare` ve `merge-shard` ham yapı adı altında kısmi bir işlemi reddeder ve beklenen her parça, araçlı kapsama getirmelidir. Mühürlü manifestoya karşı yapılan kontrol bildirimseldir: kısminin ve onun taşıdığı manifestonun aynı fikirde olduğunu kanıtlar, kısminin bu ham dosyalardan katlandığını değil, dolayısıyla sahte bir ham eserin daha önce geçtiği gibi, eşleşen bir manifestoyla dövülmüş ve tekrar mühürlenmiş bir kısmi geçer. `tests/unit/build/v8-shard-partials.test.mjs` ve `tests/unit/build/v8-partial-selection.test.mjs` retleri sabitler; `tests/unit/build/ci-coverage-per-shard.test.mjs` iş akışını sabitler ve adımlarını uçtan uca çalıştırır.

Gerçek çalışmalarda ölçülmüştür (46251359087 ve 46277472990): Parçanın ham eserinin ağırlığı 2,6–2,8 GB iken, bir kısmi 25–29 MB ağırlığındadır. Bir parça 40-70 saniye daha uzun süre çalışır: `merge-shard` 55-90 saniye sürer ve yerini aldığı ham yükleme 15-26 saniye sürer. İçerideki birleştirmeyle ölçülen en yavaş parça 27,8 dakika sürdü; bu, `test-unit` sınırı olan 35'in (her olayda) yaklaşık 7 dakika altındaydı. Birleştirme adımının iki tavanı vardır, dolayısıyla asılı birleştirme adımı başarısız kılar ve parça hâlâ ham dosyalarını korur: komut, işin kabuğunun içinde `timeout --kill-after=30s 300` altında çalışır ve adımın 6 dakikalık `timeout-minutes` çalıştırıcı aracısının geri döndürmez kilidi olarak kalır. B156 adayının 3. parçası asılı kaldığında temsilcinin tavanı tek başına patlamadı (iş 142010779551, iş sınırında 30 dakika sonra iptal edildi). Yığını V8 izolasyonu başına 2048 MB : ana iş parçacığı ve en fazla 4 doğrulama iş parçacığı koşucunun 16 GB içinde kalır, burada 8192 MB her biri 40 GB izin verir. Zaman `test-coverage` olarak geri geliyor: artık ham yapıtları indirmiyor (126–259 s; 21,8 GB yerine 211 MB kısmi parça), artık ilk koşucu diski serbest bırakmıyor (52–147 s; barındırılan bir koşucunun bu adım çalıştırılmadan önce 87 GB boş alanı vardı) ve artık ham katlamayı çalıştırmıyor, bu da Merge + report + kapısının 711–764 almasına neden oldu s; `combine` 26-29 saniye sürdü.

**Sayılarda bir değişiklik.** Parça başına katlama, her işlevin her konumunda (bu çalıştırmada karşılaştırıldığında 87.079 işlev, hiçbiri farklı bir sayıya sahip değil) ve benzer ifadeler, satırlar ve işlevler için yürütme sayısındaki her ham girdinin tam katlanmasına uygundur. Bitişik aralıkların nasıl iç içe yerleştirildiği konusunda hemfikir değildir: birleştirme kitaplığı her adımda eşit sayıdaki bitişik aralıkları birleştirir, dolayısıyla iç içe geçme örneklerin buluştuğu sıraya bağlıdır ve c8 aralık başına bir dal sayar. Bu çalışmada, parça başına katlama 1.360 daha fazla kapalı dal ve toplamda 1.359 daha fazla dal sayıldı: %84,86, %84,93 oldu (+ 0,07 puan). Bu, gürültü değil, yöntemin tek seferlik bir değişimidir: Tam katlamanın aynı girdilerinin yeniden sıralanması, dallanma sayısını 159 ham dosyadan oluşan bir örnek üzerinde 10.838'de en fazla 5 artırdı. Kapsama mandalı bu nedenle hareket etmiyor: `coverage.branches` (taban çizgisi 65.08, yön yukarı) yalnızca düşüşte başarısız olur ve `--require-tighten` tavsiye niteliğindeyken `_policy.requireTighten` `false` (hız aşaması). Taban çizgisi, asla bu değişiklikle değil, sürümle yeniden ölçülür.

**Geçişe nasıl karar verildi?** Geçişe kadar, parça başına birleştirme, tam katlamanın yanında, çekme isteklerinde gölgede çalışıyordu ve `scripts/ci/compare-v8-coverage-shadow.mjs` ikisini karşılaştırdı (yapı `coverage-shadow-compare`, 14 gün tutuldu). `acceptable` aynı zamanda şube toplamlarının ölçülen sıra gürültüsü (referansın %0,05'i) dahilinde kalmasını gerektiriyordu; bu, yukarıdaki yuvalama farkının yapı gereği aştığı anlamına gelir, dolayısıyla anahtarın kriteri `equivalent`: aynı girdiler, komut dosyaları, işlevler ve kaynak haritaları, her ofsette aynı sayım ve ifadeler, satırlar ve işlevler aynıdır. Tam katlama (`prepare`, hiçbir tür adlandırılmadığında `select-v8-coverage.mjs` hala hizmet verdiği) ve karşılaştırma yerel kullanım için kalır: aynı mühürlü ham eserleri her iki yönde de katlayın ve karşılaştırın.

**Bilinen sınır.** Kısmi hiçbir dönüşüm kanıtı taşımaz, bu nedenle `combine` bir parçanın kaynak düzenini diğerinin üzerine yansıtamaz: önde farklı ödeme kökleri altında birleştirilmiş kısmileri reddeder (`partial-checkout-roots-differ`). Barındırılan koşucular tek bir yol altında kontrol yapar, böylece oradaki parçalar asla farklılık göstermez. Bir çekme isteğinin test parçalarını şirket içinde barındırılan yuvalara (2026-10-28'den beri kapalı) gönderen depo değişkeni, bunları farklı yollar altında çalıştırır: açıldığında, bu türden her çekme isteğinin Kapsama işi, kısmi parçalar bu kanıtı taşıyana kadar bu ret ile başarısız olur (`docs/ops/RUNNER_BOX.md`).

Yürütme sayımlarını değiştirdiği bilinen bir durum vardır: sayı taşıyan işlev düzeyinde bir örnek (blok ayrıntısı yok). V8, yalnızca hiç çalıştırılmadıklarında ve 171 bin gerçek işlev örneğinde sayımlı hiçbiri görünmediğinde, blok ayrıntıları olmadan işlevleri bildirir; artımlı birleştirme bu tür ilk iki örneğin sayısını koruyacaktır, dolayısıyla sonuç hangi örneklerin ilk önce buluştuğuna bağlı olacaktır.

### İş: `quality-extended`

İş düzeyi `continue-on-error` olmayan karma iş: `--ratchet` geçen bir adım, ölçülen bir regresyonda `quality-baseline.json` göre işi başarısızlığa uğratır. Yalnızca `check:circular-deps` ve tarayıcı yükleme adımı tavsiye niteliğindedir (adım düzeyi `continue-on-error: true`). Harici tarayıcılar `gh release download` yoluyla kurulur; gitleaks olmadığında `check:secrets` kendi kendini atlar (çıkış 0), `check:vuln-ratchet`, `check:workflows` ve `check:openapi-breaking` ise ölçümleri eksik olduğunda kapanamaz.

| Senaryo                  | Doğrular                                                                                                                                                                                                                      | Engelleme                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:circular-deps`    | Döngüsel bağımlılık yok (dpdm)                                                                                                                                                                                                | **Danışma**                                 |
| `check:bundle-size`      | Paket boyutu sınırı aşmaz; ölçülemeyen bir boyut da başarısız olur                                                                                                                                                            | **--ratchet ile engelleme**                 |
| `check:secrets`          | Gizli tarama (gitleaks) ikili dosya yoksa — atlar                                                                                                                                                                             | **--ratchet ile engelleme**                 |
| `check:vuln-ratchet`     | Bağımlılık güvenlik açıkları (osv-tarayıcı) gerilemez — `--ratchet` ölçülmezse INCOMPLETE (çıkış 2) olarak başarısız olur                                                                                                     | **--ratchet ile engelleme**                 |
| `check:workflows`        | İş akışı tüyü (actionlint + zizmor); missing/broken tarayıcılar, geçersiz raporlar veya eksik mandal temel çizgisi INCOMPLETE olarak başarısız oluyor. Geçerli bulgular seçilen strict/advisory/ratchet politikasına uygundur | Yürütme gerekli; CI zizmor cırcır engelleme |
| `check:openapi-breaking` | Sabitlenmiş olay taahhütlerine karşı genel API sözleşmesi (PR birleştirme tabanı, önce itme, birleştirme grubu tabanı; scheduled/manual ilk ebeveyni kontrol et); gerekli ölçüm başarısız olursa kapatılır                    | **--ratchet ile engelleme**                 |

#### Gizli tarama kapsamı ve Git geçmişi

`check:secrets` sınırlı dizin listesini (`SECRET_SCAN_DIRS`) artı geçici bir dizinde depo kökündeki izlenen dosyaları tarar. Liste `tests/` ve `docs/` içerir. Geçici kök dizin `node_modules/` ve diğer tüm dizinleri erişimin dışında tutar, böylece geçit işin zaman bütçesi dahilinde kalır. Bu konumlardan biri taramadan çıkarıldığında regresyon testi başarısız olur. Test fikstürlerindeki ve dokümantasyon örneklerindeki bilinen sahte değerler, her biri kendi nedeni ile birlikte `.gitleaks.toml` ayrı ayrı izin verilenler listesine eklenmiştir; yeni bir değer yine de bulgu olarak sayılır.

Git geçmişinin tamamı** Olumsuz** bir programa göre tarandı. CI çalışma ağacı taraması, yukarıda izlenen her konumu kapsar ve işleme öncesi `--staged` taraması, her işlemin aşamalı dosyalarını kapsar, ancak bunların hiçbiri geçmiş kapsamı iddia etmez. Yinelenen bir `gitleaks git` geçmiş yürüyüşü, her çalıştırmada her tarihsel blobu yeniden tarayacak, taahhüt edildiklerinden bu yana yolları değişen ve tarih büyüdükçe sınırsız olarak büyüyen test fikstürleri için kendi temel çizgisine ihtiyaç duyacaktır; bu kapı için devam eden maliyet kabul edilmedi. Geçmişte bir sızıntıdan şüpheleniliyorsa `gitleaks git` etkilenen aralığa göre yerel olarak çalıştırın ve kimlik bilgisini döndürün.

### İş: `docs-sync-strict`

Kabul edilen PRs dokümanlar veya kod değişiklikleri için `main` veya `release/**` olarak çalıştırılır. Başarısızlık durumunda bloklar birleşir. `quality.yml` `docs-gates` işi de bu değişiklikler için `check:docs-all` çalıştırır.

| Senaryo                        | Doğrular                                                                                                                                                                                    | Engelleme                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check:docs-all`               | Aşağıdaki 6 alt geçidi sırayla çalıştıran meta geçit                                                                                                                                        | Evet                               |
| ↳ `check:docs-sync`            | CHANGELOG ve OpenAPI sürüm tutarlılığı, PR kökü düzenlediğinde katı `llm.txt` yansıtmaları ve yayın modunda tam yansıtma kontrolleri                                                        | Evet                               |
| ↳ `check:docs-counts`          | Düzyazıdaki sayımlar (sağlayıcı sayısı, geçiş sayısı vb.). İki mod: PRs özelliğinde `pr`, başka yerde `release` — aşağıdaki "Türetilmiş değerler"e bakın                                    | Evet                               |
| ↳ `check:env-doc-sync`         | `.env.example` her env var, bir dokümanlar tablosunda belgelenir ve bunun tersi de geçerlidir                                                                                               | Evet                               |
| ↳ `check:deprecated-versions`  | Açıkça OmniRoute ile ilişkilendirilen sürümleri (3.6.x ve öncesi) işaretler. Tarihleri dikkate almaz.                                                                                       | Yalnızca `--strict` ile            |
| ↳ `check:doc-links`            | Dokümanlardaki dahili işaretleme bağlantıları gerçek dosyalara çözümlenir (`[text]`/`(path)` formu)                                                                                         | Evet                               |
| ↳ `check:fabricated-docs`      | Dokümanlarda belirtilen rotalar, env değişkenleri, CLI komutları, kanca adları ve dosya yolları kod tabanında mevcuttur. `--strict` aracılığıyla sert geçit; bayraksız geçici başarısızlık. | Evet ( CI `--strict` aracılığıyla) |
| `check:cli-i18n`               | CLI `t()` anahtarları `bin/cli/locales/en.json` mevcuttur (her iki mod); Yalnızca yayın modunda `en.json` ile pt-BR / zh-CN / zh-TW eşliği                                                  | Evet                               |
| `check:openapi-coverage`       | OpenAPI spesifikasyonu en azından gerçek rotaların cırcırlı bir katını kapsar                                                                                                               | Evet                               |
| `check:openapi-security-tiers` | `openapi.yaml` güvenlik katmanı ek açıklamaları `routeGuard.ts` sınıflandırmalarıyla tutarlıdır                                                                                             | **Engelleme (tek yön)**            |
| `check:openapi-routes`         | `openapi.yaml` her yol gerçek bir `route.ts` (anti-halüsinasyon) çözümlenir                                                                                                                 | Evet                               |
| `check:docs-symbols`           | `docs/**/*.md` her `/api/...` referansı gerçek bir `route.ts` (halüsinasyon karşıtı) çözümlenir                                                                                             | Evet                               |
| `i18n translation drift`       | `docs/i18n/**` aynaları vs `.i18n-state.json` PRs hakkında — tavsiyesi (aynalar çeviri dalgasıyla yenilenir), anında ve her gece katı                                                       | **Danışma** PRs                    |

#### Çeviri aynaları türetilmiş dosyalardır (PR modu ve yayın modu)

Çeviri dalgası (zamanlanmış `i18n-mirror-refresh.yml` dahil `docs/i18n-*` / `chore/i18n-*`) ve sürüm yenileme, çevrilmiş aynaları ve `.i18n-state.json` yeniden yazar. `llm.txt` kökünü değiştiren PRs özelliği aynı zamanda mekanik kopyalarını da işler. Ayna geçitleri modlarını `scripts/check/lib/gateMode.mjs` aracılığıyla bu sırayla çözer, `--mode=pr|release`, `OMNIROUTE_GATE_MODE` ve ardından Actions olayı. Yerel çalıştırmalar varsayılan olarak `release`.

- `check:docs-sync` her kontrolü serbest bırakma modunda çalıştırır. PR modu, package.json/OpenAPI sürümlerini, kök CHANGELOG başlıklarını ve geçersiz kılınan belgeleri kontrol eder. `config/quality/derived-paths/*.json` çeviri yazarı olarak tanımlanan bir merkez şubesi, her iki yansıtma denetimini de sıkı bir şekilde yürütür. `llm.txt` veya kopyalarını düzenleyen bir PR, katı `llm.txt` kontrolünü çalıştırır ve çevrilmiş CHANGELOG aynalarını düzenleyen bir PR, katı CHANGELOG kontrolünü çalıştırır. Her iki doküman işi de fark tabanı olarak Actions PR birleştirme işleminin ilk üst öğesini kullanır. Bir PR `llm.txt` kökünü değiştirdiğinde, `node scripts/i18n/sync-llm-mirrors.mjs` çalıştırın ve kök değişikliğiyle çıktısını kaydedin. Diğer PRs için tutarlılık kontrolü, her ayna mevcut olduğunda kalıtsal `llm.txt` kaymasını tolere eder, `---` ayırıcısını korur ve ya kök gövdeyi ya da çoğu aynanın paylaştığı gövdeyi taşır.
- `check:pr-derived-paths` taahhüt edilen kopyalar, yerel ayar başlıkları da dahil olmak üzere temel sürümlerin fotokopi çıktısıyla eşleştiğinde, kök `llm.txt` değişikliğinin yanı sıra bu mekanik kopyalara da izin verir. Diğer çeviriler mevcut türetilmiş aile kurallarına uyar.
- Ön işleme kancası `check-docs-sync.mjs --mode=pr` çalıştırır çünkü düz bir yerel çalıştırma varsayılan olarak serbest bırakma moduna geçer; burada tabandan devralınan eski bir ayna, çeviri dalgası çalışana kadar sonraki her işlemi engelleyecektir. Aynı kural, Husky kancası tarafından çalıştırılan herhangi bir mod duyarlı kapı için de geçerlidir; kanca `--mode=pr` geçer ve serbest bırakma modu çalıştırmaları kesin kararı sağlar.
- Ayna içerikli birim testleri (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — yayın modu her yerel ayarı onaylar. PR modu yalnızca `.i18n-state.json` (tüm dosya karması veya test pinleri bölümünün kaydedilen bölüm karması) göre İngilizce kaynakta güncel olan aynaları ileri sürer ve eski olanları bir nedenle atlar. `target_hash` kaynak kontrolleri her iki modda da her yerel ayar için çalıştırılır. Tazelik, `##` artı bir boşluk bölümü başınadır; birim `run-translation.mjs` karmalarıdır; uzun bir bölüm (bu dosyanın geçit envanteri bunun yaklaşık yarısı kadardır), içindeki herhangi bir düzenlemenin bu aynaları eskittiği ve PR modu iddialarının bir sonraki dalgaya kadar atladığı anlamına gelir. İngilizce kaynağın artık içermediği bir çapa, tüm dosya karşılaştırmasına geri dönüyor.
- PRs hakkında `i18n translation drift` — tavsiyesi, push, gece ve sürüm kesintisi konusunda katı, bu nedenle eski bir ayna sürümde gönderilemez.

`scripts/i18n/sync-llm-mirrors.mjs` (ayrıca `syncLlmMirrors()` olarak da dışa aktarılır, `--dry-run` ile birlikte), PR `llm.txt` aynalarını yeniden yazar ve bu da kaynaklarını değiştirir. Sürüm yenilemesi, çeviri dalgası ve zamanlanmış `i18n-mirror-refresh.yml` de onu çalıştırır. Zamanlanmış yenileme, bir prova ile devralınan sapmayı algılar ve kopyaları `check:docs-all` önce eşitler.

`docs/diagrams/` altında on iki README SVGs oluşturulur (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` hepsini yeniden oluşturur). Her birinin, taahhüt edilen dosya yayın modunda eski olduğunda başarısız olan bir bayt karşılaştırma birim testi (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) vardır; PR, `check:generated-artifacts`, bir SVG PR düzenlemelerini değerlendirir ve tabanın sürüklenmesi sürüm yenilemesine bırakılır (bkz. [Oluşturulan dosyalar ve türetilmiş taban çizgileri](#generated-files-and-derived-baselines-written-at-release) ) — ve `check:docs-counts` `<text>` düğümlerinden — kanonik sayıları okur, bu nedenle anahat belirleme adımı, ana hatları çizilen her dizeyi dosyada görünmez `<text>` olarak tutar. SVG kanonik sayılar kontrolü, `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) içinde listelenen dosyaları okur: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, artı `public/images/tier-flow-dark.svg` ve `tier-flow-light.svg`; Sonsuza kadar ücretsiz, katalog girişi, yinelenen havuz ve puanlama faktörleri iddiaları aynı zamanda `promise-pillars.svg`, `free-tier-budget.svg` ve `strategies-grid.svg` şeklindedir. Bu oluşturucuların çektiği sayımlar (sağlayıcı toplamı, MCP araçları, yönlendirme stratejileri, sonsuza dek ücretsiz sağlayıcılar,…), değişmez değerlerden değil `docs/reference/derived-facts.json` `scripts/docs/readmeFacts.mjs` kadar olan gerçeklerden gelir; dolayısıyla herhangi bir dalda bir diyagramın yeniden oluşturulması, taahhüt edilen dosyayı yeniden üretir. `free-tier-budget.svg` satırlarını aynı anlık görüntüden alır (`code.freeTierBudget`, katalog, gerçekleri araştırma kayıtlarının özetidir), böylece `FREE_MODEL_BUDGETS` yapılan bir değişiklik, CI kırmızıya döndürmek yerine bir sonraki yenilemede karta ulaşır.

### Türetilmiş değerler: `pr` ve `release` geçit modları

Bir PR özelliği hiçbir zaman tabanının durumuna bağlı bir değer yazmaz: sağlayıcı, geçiş, MCP aracı ve strateji sayıları, README SVG sayıları, gerçeklerin anlık görüntüsü. Bir adım, sürüm ve nightly türetilmiş-refresh PR tarafından çalıştırılan `npm run release:refresh-derived` hepsini yeniden hesaplar. Bu yüzden** sürümler arasında temel, tasarım gereği canlı kodun arkasındadır** ve ağacı canlı kodla karşılaştıran bir kapı veya test, bir kardeş bir sağlayıcı ekledikten sonra her PR kırmızı olacaktır. Türetilmiş değerleri yargılayan kapılar bu nedenle `scripts/check/lib/gateMode.mjs` tarafından çözümlenen iki moddan birinde çalışır (ilk maç kazanır):

1. komut satırında `--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` ortam değişkeni (`pr` veya `release`);
3. GitHub Actions olayından otomatik: başı `release/v*` olmayan bir `pull_request`, bir `merge_group` veya `omni-queue/**` → `pr` yapılan bir itme; diğer her şey (itme, planlama, gönderme, sürüm PR `release/v* → main`, herhangi bir yerel çalıştırma) → `release`.

Her modda hangi `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) başarısız olur:

| Mod       | Başarısız                                                                                                                                                                                                                                                                                                                                                                                                                                                | Canlı gerçeklere ihtiyaç var |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `release` | Her kontrol, ağaçtan toplanan gerçeklere karşı katı eşitlik (kapının her zaman sahip olduğu davranış): eski bir sayım, versiyon, kapsama alanı veya SVG numarası bir STRICT kaymasıdır                                                                                                                                                                                                                                                                   | Evet                         |
| `pr`      | Yalnızca değişikliğin yaptığı şey, aynı talep çıkarıcılarla PR tabanına göre farklılık gösterdi: (1) söz konusu kontrol ve dosya için tabanda bulunmayan yönetilen bir değer ("PR yönetilen bir sayıyı düzenledi — satırı temel metne geri yükler"); (2) üssün taşındığı ve kafanın kaybolduğu gerekli bir talep. Hiçbir olguya ihtiyaç duymayan içerik değişmezleri yayın modunda olduğu gibi çalışır; yalnızca sürüm denetimleri listelenir ve atlanır | HAYIR                        |

Aracı talimat dosyaları şunları taşır:** HAYIR** türetilmiş sayım: `AGENTS.md`, `llm.txt` (ve `docs/i18n/*/llm.txt` kopyaları), bs `AGENTS.md` çatalı, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` ve her `skills/*/SKILL.md`, kaynağa (örneğin `src/shared/constants/routingStrategies.ts` `ROUTING_STRATEGY_VALUES` ) ve bunun yerine `npm run facts` işaret eder. Değişmez "Türetilmiş sayı yok (aracı talimat dosyası…)" her iki modda da (sağlayıcılar, geçişler, MCP araçları ve kapsamları, yönlendirme stratejileri, puanlama faktörleri, mod paketleri) burada bir sayımda başarısız olur, bu nedenle sürüm yenilemenin hiçbir zaman bir talimat dosyasını yeniden yazmasına gerek kalmaz.

`pr` modunda, yazar dalları yönetilen değerleri düzenleyebilir: `chore/derived-*` (gecelik yenileme PR), `release/v*` ve çeviri dalgaları `docs/i18n-*` ve `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Kuyruk grupları (`merge_group`, Taslakları birleştir, `omni-queue/**`) tekrar değerlendirilmez: zaten tek tek değerlendirilen kapının PRs toplarlar.

Çıkış kodları: `0` clean · `1` STRICT drift (veya `--strict` ile yumuşak drift) veya yönetilen değer ihlali · `2` altyapısı — kod gerçekleri toplanamadı (tsx araştırması başarısız oldu veya zaman aşımına uğradı; zaman aşımı `OMNIROUTE_FACTS_TIMEOUT_MS`, varsayılan 600000 ms) veya CI PR fark tabanı çözülemedi. Çıkış 2 asla bir dokümantasyon farklılığı değildir: işi yeniden çalıştırın veya ortamı düzeltin.

Her modun çalıştığı yer:

| Nerede                                                                                                            | Mod                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Özellik PR — `ci.yml` job `docs-sync-strict`, `quality.yml` adımı "Belgelerin doğruluğu"                          | `pr` (otomatik); iş tabanı `BASE_SHA` olarak geçirir ve `fetch-depth: 2` ile kontrol eder                                                                                                                        |
| `merge_group`, `omni-queue/**` adayları, birleştirme treninin tam kapı listesi                                    | `pr`                                                                                                                                                                                                             |
| PR (`release/v* → main`) serbest bırakın, iter, planlanmış ve manuel çalıştırmalar                                | `release`                                                                                                                                                                                                        |
| Sürüm-Yeşil (`scripts/quality/validate-release-green.mjs`)                                                        | HARD öğeleri `OMNIROUTE_GATE_MODE=pr` ile çalışır ("temel kırıldı mı?"); DRIFT öğesi `derived-refresh` `npm run release:refresh-derived -- --check` çalıştırır (katı görünüm, hiçbir zaman kırmızı tabanı açmaz) |
| Sürüm (`/generate-release` aşama 0a ve 1; beceri kablolaması, sahibi tarafından onaylanan ayrı bir değişikliktir) | `npm run release:refresh-derived` türetilmiş dosyaları yazar; sürüm PR kendi kontrollerini yapın ve ardından `release` modunda çalıştırın                                                                        |
| `nightly-derived-refresh.yml` (günlük, en yüksek `release/vX.Y.Z`, serbest bırakma dondurması altında atlanır)    | `npm run release:refresh-derived -- --profile=nightly`; bir fark üzerinde ONE PR `chore/derived-refresh` açık tutar; asla birleşmez                                                                              |

Arkasındaki komutlar:

- `npm run facts` türetilmiş her sayıyı JSON (`scripts/release/facts.mjs`) olarak yazdırır. `--key=code.mcpTools` bir değer yazdırır, `--snapshot` canlı ağaç yerine taahhüt edilen anlık görüntüyü okur. Gerçekler toplanamadığında Çıkış 2'den çıkın.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`), türetilmiş dosyaları tek geçişte ve şu sırayla yeniden hesaplar ( `--only=` için adım kimlikleri): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (anlık görüntü), `docker-pulls`, `numbers` (sayım kapısının yeniden yazma planı belgelere uygulanır, daha sonra `docs/i18n/` aynalarına taşınır), `readme-diagrams`, `skills` (oluşturulan `SKILL.md`), `e2e-timings` (ağaç `syncE2eTimings` gönderilinceye kadar atlanır), `ui-keys` (prunes tuşları `en.json` düşürülür ve `--rewritten-since=<ref>` — varsayılanı ile `origin/main` —, son sürümden bu yana yeniden yazılan İngilizce değerleri yeniden sıraya koyar; değerler aynı çalışmada ortamda yapılandırılmış arka uç tarafından veya `.env` (`OMNIROUTE_TRANSLATION_*`, yalnızca bu anahtarlar okunur) veya Google motoru tarafından çevrilir. Arka uç olmadan asla `__MISSING__` işaretleyicilerini yazmaz: sürüm profili başarısız olur, gecelik anahtarları atlar ve `--allow-untranslated` bunları üzerine yazar amaç), `llm-mirrors` ve `verify-generated` (bir yazma işleminden sonra, serbest bırakma modundaki `check:generated-artifacts` ve `check:agent-skills-sync` geçmesi gerekir; `--check` atlanır ve `--only` onu dışarıda bıraktığında; bir hata çıkış 2'dir). `changelog` adımı isteğe bağlıdır (`--with-changelog`, yalnızca sürüm profili). `--profile=nightly` hiçbir zaman sürüm iddiasına değinmez. `-- --check` ile hiçbir şey yazmaz ve herhangi bir dosya değiştiğinde veya yönetilen bir değerin manuel düzenlemeye ihtiyacı olduğunda (her ikisini de listeler) 1'den çıkar; Altyapı arızasında çıkış 2. `--json` sonucu JSON olarak yazdırır. `docker-pulls` adımı, Docker Hub'daki `diegosouzapw/omniroute` ve `cheaperinference/omniroute` çekme sayılarını toplar ve biçimlendirilmiş rozeti `docs/badges/docker-pulls.json` yazar. `--check` bu adım atlanır ve bir Docker Hub isteği başarısız olursa yenileme, mevcut herhangi bir rozet dosyası bozulmadan devam eder.
- `docs/reference/derived-facts.json` son yenilemede kullanılan gerçeklerin anlık görüntüsüdür. Yalnızca yenileme bunu yazar. README SVG oluşturucuları bunu okur ve PR-zaman birimi testleri, taahhüt edilen belgeleri ve oluşturulan dosyaları — ile asla canlı kodla karşılaştırır. Paketin tek canlı karşılaştırması `tests/unit/check-docs-counts-sync.test.ts`"sürüm yenilemesi döngüyü kapatır" şeklindedir: canlı gerçeklerle, yenilemenin bellekte uygulanan yeniden yazma planı rapor etmediği hiçbir STRICT kayması bırakmaz ve yeniden planlama hiçbir şeyi değiştirmez.

Yerel olarak çoğaltmak için (yerel çalıştırma varsayılan olarak `release` şeklindedir):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Çözülebilir bir taban olmadan ( `BASE_SHA`/`BASE_REF` yok, yerel `origin/release/v<version>` yok) yerel bir `pr` çalıştırması bir uyarı yazdırır ve başarısız olmak yerine farkı atlar.

### İş: `i18n-ui-coverage`

| Senaryo                              | Doğrular                                                                                                                                                                                            | Engelleme                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check-ui-keys-coverage` (satır içi) | UI i18n anahtar kapsamı ≥ %65'tir                                                                                                                                                                   | Evet (her iki mod)             |
| `check:ui-icu`                       | Her UI kataloğunun her mesajı `IntlMessageFormat` ile derlenir                                                                                                                                      | Evet (her iki mod)             |
| `check-ui-value-drift` (satır içi)   | Yeniden yazılmış bir İngilizce** değer** geride eski bir çeviri bırakmaz                                                                                                                            | Evet (yalnızca deklanşör modu) |
| `check-new-key-coverage` (satır içi) | A** yeni** İngilizce anahtar her yerel ayarda çevrilir — ve `__MISSING__:` işaretçisi reddedilir                                                                                                    | Evet (yalnızca deklanşör modu) |
| `check-key-completeness` (satır içi) | Her UI kataloğu (ve `--catalog=cli` ile birlikte her CLI kataloğu) tam olarak `en.json` anahtar kümesini taşır; `pr` modunda, PR her kataloğu birleştirme tabanında kendisine göre değişti          | Evet (her iki mod)             |
| `check-translation-ratio`            | Yerel ayar başına gerçek çeviri oranı (İngilizceyle aynı / yer tutucu / izin verilenler listesinin dışındaki eksik yapraklar) `config/quality/i18n-translation-baseline.json` + slack'ı aşmamalıdır | Evet (yalnızca deklanşör modu) |

Değer kayması geçidi `fetch-depth: 0` — ihtiyaç duyar, `en.json` birleştirme tabanına göre farklılık gösterir.

**İki mod (2026-11-13'ten beri).** Bir PR özelliği, `en.json` (ve `bin/cli/locales/en.json`) içindeki anahtarları ekler veya yeniden yazar ve başka hiçbir yerel ayara dokunmaz; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`), PR özelliğinde başarısızlığa uğrar. Diğer yerel ayarlar, `scripts/i18n/sync-ui-keys.mjs` `syncUiKeys()` çağıran `release:refresh-derived` tarafından (eksik anahtarların eklenmesi, bırakılanların budanması, yeniden yazılan İngilizce çevirilerin `rewrittenSinceRef` ile işaretlenmesi, tercüme edilmesi) veya bir çeviri dalgası tarafından sürüm başına bir kez tamamlanır. Kapılar modu `scripts/check/lib/gateMode.mjs` okur: `pr` modunda ( PRs, `merge_group`, `omni-queue/**` özelliği) yukarıdaki serbest bırakma modu kapıları `SKIP reason=pr-mode` yazdırır ve 0'dan çıkar; `release` modunda ( PR sürümü, `main` iter, `workflow_dispatch`, yerel çalıştırmalar) daha önce olduğu gibi katıdırlar ve PR sürümünde diff-farkında olanlar `BASE_REF=origin/main` alırlar, böylece döngünün eklediği veya yeniden yazdığı her anahtarı değerlendirirler. Özellik PR kararını `--mode=pr` ile yerel olarak önizleyin.

`pr` modunda yerel ayar kataloglarını hâlâ değiştiren bir PR (bir çeviri dalgası, sürüm yenileme, yalnızca çeviri düzeltmesi) atlanmaz: `check-key-completeness` değiştirdiği her kataloğu birleştirme tabanındaki (`scripts/i18n/lib/touched-catalogs.mjs`) aynı kataloğa göre değerlendirir ve kataloğun kaybolduğu bir anahtarda, `en.json` eksik olan bir anahtarda, `__MISSING__:` işaretleyicisine veya İngilizce metne dönüştürülmüş gerçek bir çeviride veya PR dokunmadığı bir İngilizce dizenin placeholders/tags artık enterpolasyona almayan bir değerde başarısız olur. PR yeni olan bir kataloğun tüm `en.json` anahtar setini taşıması gerekir. Bu, PR dokunduğu kataloglar için oranın ve CLI eşlik kapılarının ne göreceğini kapsar.

Yerel ayar birim testleri (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` aracılığıyla aynı modları takip eder: `pr` modunda anahtar eşlik iddialarını atlarlar ve birleştirme tabanından bu yana İngilizcesi değişen anahtarların yer tutucu eşliğini yenilemeyi serbest bırakmaya bırakırlar (birim testi işinin yüzeysel ödemesi onu okuyamadığı zaman her anahtar). O yardımcı** sadece** onaylanmış mod-koşullu atlama: `check:test-masking` `.skip(` ve `{ skip: true }` sayar, ancak döndürdüğü hesaplanan `{ skip: "<reason>" }` saymaz, bu nedenle `tests/unit/locale-parity-mode.test.ts` onu kullanmasına izin verilen testlerin listesini sabitler — bir tane eklemek, o listeye gözden geçirilmiş bir düzenlemedir.

#### `check-ui-value-drift` — eski çeviri kapısı

Diğer kapıların yapısal olarak göremediği gerilemeyi yakalar: İngilizce bir değer yeniden yazılır ve önceki İngilizceden türetilen çeviriler geride kalır, böylece İngilizce olmayan kullanıcılar güvenle ifade edilen, artık yanlış olan kopyayı okumaya devam eder.

Bu gerçekten gönderildi. Antigravity oturum açma yardımcısı indiğinde `oauthModal.googleOAuthWarning` yeniden yazıldı (#5203);** 43 yerel ayardan 39'u** operatörlere " URL tamamını kopyalayıp aşağıya yapıştırmalarını" söyleyen bir metin tuttu; bu sağlayıcı için tamamlanamayan bir —. #8463 kadar fark edilmedi çünkü:

- `sync-ui-keys` yalnızca şu anahtarları doldurur:** mevcut olmayan** , asla öyle olanları** bayat** ;
- `check-ui-keys-coverage` _presence_ anahtarını sayar, dolayısıyla eski bir çeviri kapsandığı gibi puanlanır;
- `check-translation-drift` `docs/i18n/<locale>/**.md` belgeleme aynalarını izler — hiçbir zaman `src/i18n/messages/*.json` okumaz. `docs-sync-strict` işinde çalışır: PRs konusunda tavsiye niteliğinde, push konusunda katı ve gecelik; çeviri dalgası PR özelliğini değil aynaları yeniler.

**Farkları tanıyan, temel destekli değil.** Birleştirme tabanındaki `en.json` çalışma ağacıyla karşılaştırır; İngilizce değeri değişen her anahtar için, hâlâ dokunulmamış bir çeviriye sahip olan herhangi bir yerel ayar eskidir. Bu kasıtlı olarak** mevcut borcun dondurulması** — a diff, uzun süredir devam eden bir çevirinin hangi eski İngilizceden geldiğini ortaya çıkaramaz, dolayısıyla kapı yalnızca mevcut değişikliğin neye dokunduğunu değerlendirir. Alternatif (anahtar başına karma taban çizgisi), her i18n PR çalkalanan ~ 600 KB bir dosyaya, yani mevcut en büyük taban çizgisinin 3 × mal olacaktır.

Bunu tatmin etmenin iki yolu:

1. etkilenen çevirileri güncelleyin veya
2. bunları çalışma zamanında `__MISSING__:<new english>` — olarak ayarlayın, ardından düzeltilmiş İngilizceyi (`src/i18n/request.ts::deepMergeFallback`, #7258) ve çeviri için anahtar sıralarını sunar.

Eğer dize** Anlam** değişti, tercih et** anahtarı yeniden adlandırma** : yeni bir anahtar eski bir çeviriyi devralamaz. #8463 kullandığı model budur.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Temel katalog okunamadığında `SKIP reason=base-unresolved` ile 0'dan çıkar (taban referansı olmayan sığ klon), `check-openapi-breaking` yansıtır. Yalnızca yayın modu: PR özelliği İngilizceyi yeniden yazar ve orada durur; sürüm yenilemesi geride bıraktığı çevirileri işaretler (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, aynı `findStaleTranslations`).

### İş: `i18n`

Tam i18n doğrulama matrisi (yerel ayar başına bir iş). İşin tamamı tavsiye niteliğindedir.

| Senaryo                         | Doğrular                             | Engelleme                                         |
| ------------------------------- | ------------------------------------ | ------------------------------------------------- |
| `validate_translation.py quick` | Yerel ayara göre çevirinin bütünlüğü | **Danışma** (tüm işte `continue-on-error: true` ) |

### İş: `pr-test-policy`

Yalnızca çekme istekleriyle çalışır.

| Senaryo                | Doğrular                                                                                                                                                  | Engelleme |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` veya `bin/` üretim kodunu değiştiren PRs testleri içermeli veya güncellemelidir (Zor Kural #8)                           | Evet      |
| `check:test-masking`   | Değiştirilen test dosyaları net iddia sayısını azaltmıyor veya `assert.ok(true)` totolojileri eklemiyor                                                   | Evet      |
| `check:pr-evidence`    | PR gövdesi, test/VPS değişikliğine dair kanıtlardan bahsediyor ( PR düzyazı — kırılganlığını grepleyerek Sert Kural #18 mekanize ediyor, bkz. İş Listesi) | Evet      |

### İş: `test-vitest`

`build` sonra çalışır. Başarısızlık durumunda bloklar birleşir.

| Süit             | Doğrular                                          | Engelleme                                                                                                                         |
| ---------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP sunucusu, autoCombo, önbellek — hızt koşucusu | Evet                                                                                                                              |
| `test:vitest:ui` | UI bileşen testleri — vitest koşucusu             | **Engelleme** — önceden var olan hataları `vitest.config.ts` açıkça hariç tutulur; yeni başarısızlıklar işi başarısızlığa uğratır |

### İş: `test-doc-pinned`

Belgeleri veya ileti kataloglarını (`code != 'true'` ve `docs == 'true'` veya `i18n == 'true'`) değiştiren kod olmadan bir çekme isteğiyle çalışır. Başarısızlık durumunda bloklar birleşir (işin `if` yansıtan kabul koşulu `pr-without-code`).

Böyle bir PR birim, Vitest ve entegrasyon işlerini atlar, ancak bazı testler bir belgeyi veya kataloğu dosya olarak okur (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). 2026-11-28'e kadar yalnızca çok sıralı grupta çalışıyorlardı; burada birini bozan bir docs PR tüm grubu kırmızıya çevirdi.

| Senaryo                                       | Yapmak                                                                                                                                   |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Değiştirilen bir belgeyi veya kataloğu ya da onu içeren dizini adlandıran izlenen test dosyalarını listeler                              |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Bu listeyi `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ve `test:vitest:ui` komutlarıyla çalıştırır, `package.json` okunur |

Değiştirilen dosyalar, çekme isteğinin birleştirme işleminden okunur, ilk ebeveyn birleştirmeye (`git diff --name-only --no-renames HEAD^1 HEAD`) karşıdır: PR temel ipucunun üstünde ne değiştirdiği, her iki yeniden adlandırma yolu ile. İş hiçbir olayı SHA adlandırmaz ve hiçbir şey getirmez ve ödeme iki ebeveynli bir birleştirme değilse başarısız olur.

Bir test, bir dosyayı yol değişmez değeriyle, içe aktarmayla (göreli veya `@/` ve `@omniroute/open-sse/` takma adları aracılığıyla) veya statik dizini önemli olan (`docs/i18n/${locale}/...` `docs/i18n` adları) enterpolasyonlu bir şablonla adlandırır. Bir düzeyde yardımcı izlenir: `tests/` veya `scripts/` altında, değiştirilen dosyayı adlandıran, onu içe aktaran veya yolunu adlandıran her testi pinleyen test dışı bir modül. Seçim, test çalıştırma açısından hatalıdır. Bu işin hiçbir paketinin toplamadığı bir dosya (bir e2e spesifikasyonu, bir alt paketin testi) iş özetinde listeleniyor ve çalıştırılmıyor.

Boş bir seçim herhangi bir kurulumdan önce işi sonlandırır. Farktaki kodla iş atlanır: birim, Vitest ve entegrasyon işleri her testi çalıştırır.

Seçimin hala göremediği ve bu nedenle hala yalnızca toplu işte çalıştığı şey:

- iki veya daha fazla yardımcı modül aracılığıyla ulaşılan bir belge (bir yardımcının yardımcısı);
- testin oluşturduğu bir komut dosyası tarafından, komut dosyasının yolunu değişmez değer olarak adlandırmadan veya testin içe aktardığı `src/` veya `open-sse/` altındaki bir modül tarafından okunan bir belge.

### Gecelik iş akışları (planlanmış, tavsiye niteliğinde)

Bunlar asla PRs değil, cron programında (ve `workflow_dispatch`) çalışır. Hepsi tavsiye niteliğindedir.

| İş akışı               | Doğrular                                                                                                                                                                      | Engelleme   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | rastgele tohum + yüksek çalışma sayısıyla hızlı kontrol özellik testleri                                                                                                      | **Danışma** |
| `nightly-resilience`   | yığın büyüme kapısı, kaos hata enjeksiyonu, k6 load/soak                                                                                                                      | **Danışma** |
| `nightly-llm-security` | Promptfoo enjeksiyon koruması (blok modu) + garak araştırmaları (sağlayıcı sırrı olmadan atlanır)                                                                             | **Danışma** |
| `nightly-schemathesis` | `docs/openapi.yaml` — kullanılarak canlı bir OmniRoute karşı OpenAPI sözleşmesi bulanıklaştırma (şematez) spesifikasyon ihlallerini/işlenmemiş 500'leri yüzeyler (Fase 8 B.4) | **Danışma** |
| `nightly-mutation`     | Hızlı birim şerit — hayatta kalan mutantların yüzey zayıflığı üzerinden Stryker mutasyon testi puanı                                                                          | **Danışma** |
| `nightly-compat`       | Desteklenen `engines.node` aralıklarında düğüm motoru uyumluluk matrisi                                                                                                       | **Danışma** |

Release-Green (`nightly-release-green.yml`) ayrıca `check:fresh-install-natives` asla bir itmeyle değil, planlanmış taramalarında çalıştırır. Bildirilen bağımlılıklarımızı `npm install -g omniroute` yaptığı gibi, lockfile veya `overrides` olmadan çözer ve hiçbir paket indirmez. Çeşitli sürümlere çözümlenen yerel paket HARD. Yalnızca `package-lock.json` daha yeni bir yerel paket listelenir. Npm çözümlenmediğinde öğe DRIFT, `not measured` olarak raporlanır.

`tests/unit/build/package-rehearsal-contract.test.ts` `npm-publish.yml` gönderdiği pakette `ci.yml`, `preview-artifact.yml`, Release-Green ve `preflight-build.sh` tutar: içeriğini aynı sırayla değiştiren aynı komut dosyaları ve aynı önyükleme seçenekleri. `check:pack-boot` kendi paketi için CLI komutlarını oluşturur ve ardından taahhüt edilen dosyaları geri yükler.

Performans temel çizgileri (yığın, TTFB, derleme süresi) geçitli değil, kaydedilir: bkz. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

### `check-key-completeness` — anahtar seti eşlik kapısı

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, iş `i18n-ui-coverage`). Her `src/i18n/messages/<locale>.json` yaprak anahtar kümesini `en.json` ile karşılaştırır ve anahtarın ne zaman eklendiğine bakılmaksızın eksik veya fazla yaprakta başarısız olur. `__MISSING__:` yer tutucuları mevcut olarak sayılır (içerikleri oran kapısının işidir). Bu, iki diff-based/percentage kapısının mutlak tamamlayıcısıdır: `check-ui-keys-coverage` yerel ayar başına %80'lik bir taban uygular ( ~ 13.000'den 43 eksik anahtar hala %99,7'yi okur) ve `check-new-key-coverage` yalnızca a PR `en.json` eklediği anahtarları değerlendirir. Şubesinin kesildiği günün `en.json` bir yerel ayar kümesi oluşturulur ve taban anahtar eklemeye devam ederken günlerce çevrilir; PR kümesinin kendisi hiçbir anahtar eklemiyor, bu nedenle 1. grup (#13044) dokuz yerel ayarda 43 anahtar eksik kaldığında ve grup 2 (#13660) sekizde 10 anahtar eksik kaldığında her iki kardeş de sessiz kaldı (2026-09-15). `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` ile kırmızıyı düzeltin; `extra` yaprağı, kaynağın onu bıraktığı anlamına gelir — `sync-ui-keys` onu bırakır (`--prune-extra`, varsayılan). `--warn` hatasız raporlar. `--catalog=cli` aynı karşılaştırmayı `bin/cli/locales` (`npm run i18n:check-keys:cli`) üzerinde çalıştırır; her iki adım da job `i18n-ui-coverage` yaşar. Mutlak kontrol yalnızca sürüm modundadır: PR özelliği `SKIP reason=pr-mode` görür ve düzeltme, sürüm yenilemede veya çeviri dalgasında çalışır, hiçbir zaman PR özelliğinde çalıştırılmaz; yerel ayar kataloglarını değiştiren bir PR, bunların her birinin bunun yerine birleştirme tabanına göre değerlendirilmesini sağlar ( `i18n-ui-coverage` işi altındaki "İki mod" konusuna bakın).

### `check-new-key-coverage` — yeni anahtar i18n kapısı

`check-ui-value-drift` kardeşi. Bu bir İngiliz değerini yakalıyor** yeniden yazıldı** çevirileri geride kalırken; bu bir İngiliz anahtarını yakalıyor** eklendi** bazı yerel ayarlar ise bunu hiç almadı.

`check-ui-keys-coverage` bu sınıfı göremez: yerel ayar başına bir yüzde tabanı uygular ve ~ 13.000'den on bir eksik anahtar, kapsama alanını %99,9'da bırakır. Dil başına bir yüzde, "bu özellik çevrilmeden gönderilmiştir" ifadesini ifade edemez; — bir özelliğin tamamı, metin olmadan yeni bir yerel ayara yerleşebilir ve hiçbir zaman numarayı taşımaz.

Kodladığı olay: Düzenleme Kanvasının 3. Aşaması, on bir anahtarını o sırada var olan 42 yerel ayara çevirdi. Saatler sonra AB dili grubu (#13044) depoyu 51 bölgeye götürdü ve yeni gelen dokuz kişi (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) bunları hiçbir zaman almadı. `deepMergeFallback` eksik anahtarın yerine İngilizce'yi koyar, bu nedenle hata modu boş UI — gerçek yerine çevrilmemiş UI ve yapısı gereği sessizdir.

Kardeşi gibi o da** farkların farkında** , birleştirme tabanındaki İngilizceyi çalışma ağacıyla karşılaştırarak önceden var olan boşlukların donmuş kalmasını ve kapının açılması için geçiş yapılmasına gerek kalmamasını sağladık.

**Bir `__MISSING__:<english>` işaretçisi bunu karşılamıyor (2026-09-17'den beri).** Eskiden belgelenmiş erteleme — idi, 2026-09-16'daki sekiz özellik PRs 61 anahtar ekleyene ve çeviri yerine 65 yerel ayarın tamamına işaretleyiciyi damgalayana kadar çalışma zamanı İngilizce — düzeltmek için geri düşüyor: bu kapı her birini kabul etti, hiçbir şey PRs engellemedi ve gerçek çeviri oranı engelleme kapısı daha sonra herkes için sürüm ipucunda başarısız oldu (pt-BR %3,2 > %2,5 + 0.5). Artık bir işaretçi eksik çeviri olarak değerlendiriliyor. Yayın modu yalnızca 2026-11-13'ten beri: PR özelliği `SKIP reason=pr-mode` görür ve PR (`BASE_REF=origin/main`) sürümünde kapı, döngünün eklediği her anahtarı değerlendirir. Sürüm yenilemesindeki kırmızıyı veya çeviri dalgasını `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ile veya `npm run i18n:translate-new-keys` ile paralel olan tüm yerel ayarları düzeltin (`scripts/i18n/translate-new-keys.sh`, müstakil güvenli, `OMNIROUTE_TRANSLATION_*` env olmadan başlamayı reddediyor). İngilizce kalması gereken bir anahtar (sabitlenmiş bir product/engine/flag adı), hiçbir zaman bir işaretleyicinin arkasına değil, `scripts/i18n/untranslatable-keys.json` aittir. `vi` işaretçileri doğrudan yasaklar (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — park edilmiş test kapısı

`vitest.config.ts` `exclude` listesindeki bir dosya, çalışmayan bir testtir ve ağacı okuyan kişiye kapsam gibi görünür. `// #8618 — pre-existing failure; remove this exclusion when fixed` yorumunun arkasında altmış iki dosya birikti. Sorun #8618 2026-08-11'de kapatıldı ve takip ettiği liste 45 girişten 62'ye çıktı; her yeni giriş, ölü bir konuya işaret eden bir yorumu devraldı. Liste nihayet dosya dosya ölçüldüğünde (#13204),** 62 kişiden 51'i kaynak değişikliği olmadan mevcut ağaca karşı geçti** .

Geçit, (a) bir izleme sorununu adlandırmak ve (b) ölçülen durumuyla birlikte `config/quality/vitest-exclusions.json` görünmek için gerçek bir dosyaya çözümlenen her hariç tutmayı gerektirir; bu nedenle, bir tane eklemek, 60 girişli bir dizide bir satır daha yerine, özel bir dosyada incelenebilir bir farktır. ~ 10 dakikaya mal olan ve periyodik bir işe ait olan — hariç tutulan testleri kasıtlı olarak yeniden çalıştırmaz; Her birinin en son ölçüldüğü envanter kayıtları.
