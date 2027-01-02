# Release Checklist (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Otomasyon için Claude Code becerilerinden yararlanan kolaylaştırılmış sürüm akışı.
>
> **Sürümler arasında queue/branch yeşil tutun:** bkz [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` ailesi + `npm run check:release-green` + `/babysit` + her gece). Bunu periyodik olarak — çalıştırmak ve özellikle** önce** bu kontrol listesi — PR sürümünün yeşil renkte başlamasını sağlar.

## Kısaca

```bash
# 1. Sürümü yükseltin + CHANGELOG oluşturun (beceri)
/version-bump-cc patch    # veya minor/major

# 2. Kalite kapısını yerel olarak çalıştırın
npm run check              # lint + testler
npm run test:coverage      # tam kapsam kapısı (60/60/60/60)

# 3. Derleyin ve temel işlevleri doğrulayın
npm run build
npm run test:e2e           # isteğe bağlıdır ancak önerilir

# 4. Sürümü oluşturun (beceri)
/generate-release-cc

# 5. Dağıtın (beceri)
/deploy-vps-both-cc        # veya akamai-cc / local-cc

# 6. Sürüm kanıtlarını yakalayın (beceri)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51'den beri varsayılan) — istek üzerine, doğrudan geri dönüş olarak hazırlandı

`npm-publish.yml` aracılığıyla yayınlıyor** npm Güvenilir Yayıncılık (OIDC)** varsayılan olarak: `stage-npm` işi (github'da barındırılan), GitHub kimlik belirtecini bu çalıştırma için kısa ömürlü bir npm kimlik bilgisi ile değiştirir. — depo sırlarında uzun ömürlü npm belirteci yok, 2FA istemi yok, kaynak eklenmiş. Bu, 2FA'yı atlayan tokenlerin kullanımdan kaldırılması nedeniyle npm yaptırımlarının atlanmasıdır; WS1.3 garantisini korurken projenin v3.8.48'e kadar sahip olduğu tam otomatik akışı geri yükler (sızdırılmış bir belirteç tek başına yayınlanamaz — belirteç yoktur).

**Tek seferlik kurulum (sahip):** npmjs.com → paketi `omniroute` → Ayarlar → _Güvenilen Yayımcı_ → GitHub: sahip `diegosouzapw`, repo `OmniRoute`, iş akışı `npm-publish.yml` (ortam: yok). Bu gerçekleşene kadar otomatik adım `ENEEDAUTH` ile başarısız olur: `publish_mode=staged` (aşağıda) veya `direct` ile yeniden gönderme.

**Her etiketten önce gereklidir:** son işlemde `npm-publish.yml` `dry_run=true` ile gönderin. Tarball'ı yayınlamanın yaptığı gibi, yayınlamadan oluşturur, paketler, önyükler ve yükler; çalıştırma özeti SHA-256 kaydeder.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Yeşil** `publish` ve her `validate-npm-install` ayağının başarılı olduğu ve yayınlama işlerinin atlandığı anlamına gelir.
- **Kırmızı** etiket yok anlamına gelir: serbest bırakma dalını düzeltin ve yeni kafanın provasını yapın.
- Gönderilen bir dosya provadan bu yana değiştiğinde veya 24 saatten daha eski olduğunda yeniden prova yapın: `npm install` bağımlılık aralıklarını çalıştırıldığı gün çözer.
- Etiket `main` taahhüdüne devam eder. `git fetch origin main` çalıştırın. `git diff --name-only <rehearsed commit> origin/main` gönderilen bir dosyayı listeliyorsa, `main` de provasını yapın (`--ref main`).

### Aşamalı yayınlama (talep üzerine — `publish_mode=staged`)

Npm-publish iş akışı artık doğrudan yayınlamıyor: paketlenmiş tarball'ı (`check:pack-boot`) önyükliyor ve ardından kayıt defterine park edilen tam baytların `npm stage publish` — çalıştırıyor,** kurulamaz** Sahibi onaylayana kadar. İnsan 2FA kapısı, kanıtın önüne değil, AFTER taşındı.

**İş akışı yeşile döndükten sonra sahip akışı:**

1. `npm stage list omniroute` — aşama kimliğini bulur (ayrıca iş akışı özetinde de yazdırılır).
2. Aşamalı baytları doğrulayın (önerilen): `npm stage download <id>`, ardından indirilen tarball'ı geçici bir öneke yükleyin ve önyükleyin (`npm run check:pack-boot` aynı paketi → install → önyükleme kararını CI otomatikleştirir).
3. `npm stage approve <id>` — 2FA istemi IS yayınlama. `npm stage reject <id>` atar.
4. Yayınlama sonrası net: yayınlama sonrası doğrulayıcı (v3.8.49 planının WS1.4'ü), genel kayıt defterinden yayınlanan sürümü temiz bir konteynere yükler ve önyükler.

**Acil durum geri dönüşü:** `publish_mode=direct` ile `workflow_dispatch` eski `npm publish` anında geri yükler (yalnızca hazırlamanın kendisi hatalı davranıyorsa kullanın; nedenini kaydedin).

**Tek seferlik sağlamlaştırma (sahibi, npmjs.com):** `omniroute` için Güvenilir Yayımcı'yı yalnızca aşama modunda yapılandırın; böylece sızdırılan uzun ömürlü bir belirteç, — CI yalnızca aşamalandırabileceği herhangi bir yerden doğrudan `npm publish` yapamayacaktır; yalnızca sahibinin 2FA sürümleri.

**Kırık eser oyun kitabı (değişmedi):** varsayılan refleks olarak `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (dakika, geri döndürülebilir); `npm unpublish` yalnızca 72h/no-dependents penceresinin içinde kullanın ve asla ilk hamle olarak kullanmayın. Docker: asla bir sürüm etiketini yeniden yazmayın — geri alma, `latest` son iyi özete yeniden işaret ediyor.

**Docker Hub `latest` (her kararlı SemVer yayını için gereklidir):** `docker-publish` iş akışı etiketlemelidir** ikisi birden** `X.Y.Z` ve `should-promote-latest.sh` bunun en yüksek kararlı SemVer olduğunu kabul ettiğinde, `:latest` ile** aynı özet** . İşten sonra: Hub `latest` özeti yeni SemVer özetine eşittir ve `last_updated` taşınır. Sürüm notları yalnızca git'te bulunan düzeltmelerden bahsederken `:latest` eski bir yapıda bırakmayın. Hızlı başlangıçlar oluşturmak için `:latest` kullanın; GitOps `X.Y.Z` sabitlemeye devam etmelidir. [Docker sürüm kanallarına](../guides/DOCKER_GUIDE.md#release-channels) ve #10317 bakın.

**Docker Hub organizasyon deposu (`cheaperinference/omniroute`):** Docker Hub, bir depoyu ad alanları arasında taşıyamaz; dolayısıyla `diegosouzapw/omniroute` çekme geçmişini ve her sürümü saklar ve `docker-publish` `mirror-org-dockerhub` işi, yayımlanan her sürümü (ve yükseltildiğinde `:latest` ) `ghcr.io/cheaper-inference/omniroute` kuruluş deposuna kopyalar. `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` sırlarına ihtiyacı var; onlar olmadan iş "Docker Hub org aynası atlandı" uyarısıyla yeşil kalır ve diğer kayıtlar normal şekilde yayınlanır. Yayımlanmış bir sürümü daha sonra orada yayınlamak için şunu çalıştırın:** Eylemler → Docker görüntüsünü Docker Hub org → Run iş akışına yansıtın** `version=X.Y.Z` ile (ve en yüksek kararlı sürüm için `promote_latest` ): mevcut görüntüleri kopyalar, yeniden oluşturma gerekmez. Bu havuzun Docker Hub'a genel bakışı elle ayarlanır: onu düzenleyen API, Organizasyon Erişim Belirteçlerini reddeder. Yayınlama iş akışının `diegosouzapw/omniroute` gönderdiği dosyanın aynısı olan `deploy/dockerhub/README.md` içeriğini yapıştırın.

Aynı iş akışı, 30.06.2027 tarihine kadar her sürümü eski GHCR paketi `ghcr.io/diegosouzapw/omniroute` kopyalar, böylece buna sabitlenmiş yüklemeler güncellenmeye devam eder; dizini " `ghcr.io/cheaper-inference/omniroute` taşındı" açıklamasını taşır. `GHCR_LEGACY_TOKEN` sırrına ( `diegosouzapw` `write:packages` ile klasik bir kişisel erişim belirteci) ihtiyacı vardır; o olmadan bu iş "Eski GHCR aynası atlandı" uyarısıyla atlanır.

### Dondurulmuş sürüm için aday resmi

`docker-publish` varsayılan dal olmayı bıraktığında yayın dalına yapılan gönderimleri atlar. Etiketlemeden önce manuel olarak çalıştırın**Docker aday görseli** `ref` dondurulmuş sürüm dalına veya tam taahhüt SHA ayarlıyken. İş akışı görüntüyü oluşturur, oturum açma bilgilerini ve geçiş anahtarlarını duman testinden geçirir ve varsayılan olarak görüntüyü yayınlamadan 3 günlük çalıştırma yapısı olarak saklar.

### DigitalOcean Pazaryeri görseli

İş akışı varsayılan dala ulaştığında [DigitalOcean Marketplace görüntü iş akışı](../../.github/workflows/digitalocean-marketplace.yml) başarılı bir süreci takip edebilir** Docker Hub'da yayınla** istikrarlı bir etiket için koşun. Depo değişkeni `DO_MARKETPLACE_AUTO` varsayılan olarak yalnızca unset veya `off` olduğunda manuel gönderime ayarlanır. Anlık görüntü için `build` ve HTTPS duman testini veya ayrıca test edilen anlık görüntüyü incelemeye göndermek için `submit` kullanın. Otomatik çalıştırmalar, mevcut anlık görüntüye sahip sürümleri atlar.

Yeniden oluşturmak için yayın sürümünü manuel olarak gönderin. Varsayılan `submit=false` yapıları ve duman testleri; `submit=true` de sunar. Her iki tetikleyici de sürüm etiketi ve `cheaperinference/omniroute:latest` için eşleşen özetler gerektirir. Kimlik bilgileri ve liste doğrulaması için [resim kitine](../../deploy/digitalocean/README.md) bakın.

## Hotfix Hızlı Hattı (`hotfix` etiketi)

`hotfix` etiketi taşıyan bir PR, ağır CI matrisini (9 parçalı E2E, kapsam mandalı,
quality-gate, quality-extended) atlar ve hızlı, yüksek sinyalli kontrolleri korur: derleme,
birim parçaları, entegrasyon, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
ve tarball açılış duman testi (`check:pack-boot`). Hedef: ~33 dakika yerine ≤15 dakikada yeşil.

**Giriş politikası — dördü de zorunludur (Chromium/VS Code/Node acil durum hatları örnek alınmıştır):**

1. **Önem derecesi**: üretim bozuk olmalıdır — yayımlanmış bir artefakt açılışta çöküyordur /
   bir güvenlik düzeltmesi söz konusudur / sürümün tüm kullanıcıları etkileniyordur. "Önemli", "bozuk" demek değildir.
2. **Yetki**: `hotfix` etiketini yalnızca depo sahibi uygular. Etiket, onayın KENDİSİDİR —
   bir kampanya PR'ında asla kendi kendine uygulanamaz.
3. **Kanıt**: PR gövdesi, daha önce tamamen yeşil olan ağır çalıştırmaya (atlanmış işlerin
   yeniden doğrulayacağı paket) ve düzeltmenin önce başarısız, ardından başarılı olan kendi testine bağlantı verir.
4. **Kapsam**: yalnızca cherry-pick — asgari düzeltme; yeniden düzenleme veya araya sıkıştırılmış ek değişiklik yoktur.

Atlanan kapsam/mandal yüzeyi, sürüm dalındaki bir sonraki tam çalıştırmada
(sürekli sürüm yeşilliği) yeniden doğrulanır — hat yalnızca BEKLEMEYİ atlar, doğrulamayı asla atlamaz.
Yalnızca test değişiklikleri (`tests/e2e/` altında olmayan, tamamı `tests/` altındaki dosyalar)
E2E matrisini herhangi bir etiket olmadan otomatik olarak atlar.

## Ayrıntılı Kontrol Listesi

### Ön sürüm

- [ ] Bu sürüme hedeflenen tüm PRs `release/vX.Y.0` ile birleştirildi
- [ ] Bu sürüm için tüm açık Linear/issue öğeleri kapatıldı veya bir sonraki aşamaya aktarıldı
- [ ] `release/vX.Y.0` şubesinde CI yeşili
- [ ] Kodda `TODO(release)` işaretçisi yok: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` temel görüntüsü güncel (şu anda `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Sürüm ve Değişiklik Günlüğü

- [ ] `/version-bump-cc <patch|minor|major>` çalıştırın (Claude Code becerisi)
  - Çarpmalar `package.json`, `electron/package.json`
  - Son etiketten bu yana git taahhütlerinden `CHANGELOG.md` yeniden oluşturur
  - README.md rozetlerini günceller
- [ ] CHANGELOG.md manuel olarak inceleyin ve gerekirse taahhüt mesajlarını temizleyin
- [ ] `CHANGELOG.md` en son semver bölümünün `package.json` sürümüne eşit olduğundan emin olun
- [ ] Gelecek çalışmalar için `## [Unreleased]` ilk değişiklik günlüğü bölümü olarak tutun
- [ ] `docs/openapi.yaml` → `info.version` güncellemesi, `package.json` sürümüne eşit olmalıdır

### Kod Kalitesi

- [ ] `npm run lint` — 0 hata (uyarılar önceden mevcuttur)
- [ ] `npm run typecheck:core` — temiz
- [ ] `npm run typecheck:noimplicit:core` — temiz (katı)
- [ ] `npm run check:cycles:ratchet` — donmuş `metrics.cycles` tavanı içinde (çıplak `check:cycles` herhangi bir döngüde 1'den çıkar, #15281)
- [ ] bütçe dahilinde `npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — temiz
- [ ] `npm run check:node-runtime` — desteklenen çalışma zamanı tabanı buluştu (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` `SUPPORTED_NODE_RANGE` başına; `package.json` `engines` ile hizalanmış)

### Test

- [ ] `npm run test:unit` — geçişi
- [ ] `npm run test:vitest` — geçişi (MCP sunucusu, autoCombo, önbellek)
- [ ] `npm run test:coverage` — kapısı 60/60/60/60 memnun (statements/lines/functions/branches)
- [ ] `npm run test:integration` — geçişi (değişiklikler DB / işleyicilere dokunursa)
- [ ] `npm run test:combo:matrix` — geçişi (birleşik strateji matrisi: 22 genel yönlendirme stratejisinin tümünün seçim kararlarını deterministik olarak kanıtlar; birleşik yönlendirme, strateji çözümü veya geri dönüş mantığına dokunduğunuzda çalıştırın)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (geçitli gerçek yukarı akış dumanı; VPS `root@192.168.0.15` salt okunur bir DB anlık görüntüsü sağlar; gerçek sağlayıcıları vurur, krediye mal olur; asla CI çalışmaz; kapı olmadan temiz bir şekilde atlar)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS canlı duman: düz Düğüm ESM aracılığıyla canlı `.15` sunucusuna karşı 7 HTTP senaryosu; `ssh root@192.168.0.15` gerektirir; creates/deletes yalnızca `__live_test__*` kombinasyonları; gerçek sağlayıcıları vurur; asla CI çalışmaz)
- [ ] `npm run test:e2e` — geçişi (UI değişiklikleri)
- [ ] `npm run test:protocols:e2e` — geçişi (MCP/A2A değişiklikleri)
- [ ] `npm run test:ecosystem` — geçişi

### Kancalar (Husky onaylı)

Husky kancaları `.husky/` yaşar ve git işlemlerinde otomatik olarak çalışır.

- **ön taahhüt:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **ön itme:** hızlı deterministik kapılar — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (etkinleştirildi 2026/06/13). `test:unit` kasıtlı olarak hariç tutar (yavaş; CI `test-unit` işi kapsamındadır).
  - Serbest bırakma dallarına basmadan önce `npm run test:unit` manuel olarak çalıştırın.

Bir kanca başarısız olursa: Temel sorunu düzeltin, `--no-verify` ile atlamayın.

### Geleneksel Taahhütler

Tüm sürüme bağlı taahhütlerin `type(scope): subject` formatına uyması gerekir.

**Geçerli türler:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Geçerli kapsamlar:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Son değişiklikler: kapsamdan sonra `BREAKING CHANGE:` altbilgisini veya `!` ekleyin (örn. `feat(api)!: drop /v0`).

### Dokümantasyon

- [ ] `npm run check:docs-sync` geçişleri (ön işleme göre otomatik çalıştırma)
- [ ] `npm run check:docs-all` geçer. Tavsiye niteliğindeki `check:deprecated-versions` açıkça OmniRoute (3.6.x ve öncesi) atfedilen sürümleri işaretler ve tarihleri göz ardı eder.
- [ ] `npm run check:env-doc-sync` 0'dan çıkar — kodu ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env sözleşmesi sağlam
- [ ] `npm run check:doc-links` 0'dan çıkıyor — yeniden yapılanma sonrasında bozuk dahili işaretleme referansı yok
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime drift için incelendi
- [ ] `docs/guides/TROUBLESHOOTING.md` env var ve operasyonel sapma açısından incelendi
- [ ] `.env.example` değiştiyse: `docs/reference/ENVIRONMENT.md` güncellendi
- [ ] Yeni özelliğin bir UI varsa: `docs/guides/USER_GUIDE.md` bundan bahseder
- [ ] Yeni özellikte API varsa: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` güncellendi
- [ ] Yeni özellik bir modülse: özel `docs/<MODULE>.md` mevcut
- [ ] Değişiklik bozuluyorsa: `docs/guides/TROUBLESHOOTING.md` geçiş notu var

### i18n

- [ ] `npm run i18n:check` kaynak dokümanlarla senkronize olarak 0 — çeviri durumundan (`.i18n-state.json`) çıkar (katı modda sürüklenmiş kaynaklar yoktur; son dakika doküman rötuşları için uyarı modu tavsiyesi kabul edilebilir, ancak etiketlemeden önce 0 olmalıdır)
- [ ] `npm run i18n:check-ui-coverage` %80 kapsama tabanında veya üzerindeki her UI yerel ayarından 0 — çıkar
- [ ] `npm run i18n:sync-ui:dry` 66 hedef yerel ayarın tamamında ( `en` kaynağı dışındaki her yerel ayar) 0 eksik anahtar bildirdi
- [ ] Kaynak İngilizce dokümanlar değiştiyse etiketlemeden önce `npm run i18n:run` çalıştırın ( `.env` `OMNIROUTE_TRANSLATION_API_KEY` gerekir)
- [ ] Çeviri katkıları, küçük olması durumunda bir sonraki sürüme ertelenebilir ( CHANGELOG takip edin)

### Veritabanı Geçişleri

- [ ] `src/lib/db/migrations/` yeni dosyaları varsa:
  - [ ] Her geçiş bağımsızdır (`CREATE TABLE IF NOT EXISTS` vb.)
  - [ ] İşlemlere sarılmış taşıma işlemleri
  - [ ] Doğru numaralandırılmış (sırada boşluk yok)
- [ ] Yeni kurulumda test edin: `~/.omniroute/omniroute.db` silin ve `npm run dev` çalıştırın
- [ ] Mevcut kurulumda test edin: DB yedekleyin, geçişi çalıştırın, şemayı doğrulayın
- [ ] Geçiş tabloları yeniden yazarsa WAL dosyaları (`-wal`, `-shm`) doğru şekilde işlenir

### Sağlayıcı Kataloğu (Zod onaylı)

- [ ] `src/shared/constants/providers.ts` Zod şeması yükleme sırasında geçerlidir
  - [ ] Tüm sağlayıcıların zorunlu alanları vardır (`id`, `label`, `kind`, vb.)
  - [ ] `freeNote` yeni ücretsiz sağlayıcılar için sağlandı
  - [ ] OAuth sağlayıcılarının `oauthConfig` `src/lib/oauth/constants/oauth.ts` kayıtlıdır
- [ ] Yeni sağlayıcı eklenirse: `open-sse/executors/` ilgili uygulayıcı
- [ ] OpenAI olmayan formatta: `open-sse/translator/` dilinde çevirmen
- [ ] `open-sse/config/providerRegistry.ts` kayıtlı modeller
- [ ] `tests/unit/` birim testleri sağlayıcı sınıflandırmasını ve yönlendirmeyi kapsar

### Masaüstü (Electron)

`electron/` değiştiyse:

- [ ] `npm run electron:smoke:packaged` geçer
- [ ] `:win`, `:mac`, `:linux` en az biri için test edilen yapılar
- [ ] Kod imzalama sertifikalarının süresi dolmadı (imzalanıyorsa)
- [ ] `electron/package.json` sürümü kök `package.json` ile eşleşiyor
- [ ] `stable` yayınlanıyorsa otomatik güncelleme kanal işaretçisi güncellendi

### Düzen Oluştur

Depo üç farklı çıktı dizini kullanır — bunları asla karıştırmaz:

| Rehber    | Amaç                                                                            | Takip ediliyor mu?     |
| --------- | ------------------------------------------------------------------------------- | ---------------------- |
| `src/`    | Uygulama kaynağı (TypeScript / TSX)                                             | Evet                   |
| `.build/` | Ara ürünler oluşturun — `next build` çıktısı (`distDir`)                        | Hayır (git yoksayıldı) |
| `dist/`   | Gönderilebilir npm paketi — `assembleStandalone` tarafından bir araya getirildi | Hayır (git yoksayıldı) |

> **Operatör notu:** uzak VPS resim dizini `/usr/lib/node_modules/omniroute/app/` kalır. Yalnızca** depo içi** derleme çıktısı taşındı (`app/` → `dist/`). Rsync `dist/` içeriklerini uzak `app/` dizinine dağıtma becerileri — VPS yolunda değişiklik yapılmasına gerek yoktur.

**Tek derleme akışı:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT `npm run build` ve ardından — dağıtımı için ayrı bir `npm run build:cli` çalıştırın, tek komutta + sentinel'ini temiz bir şekilde yeniden oluşturan `npm run build:release` kullanın.

### Yapı Doğrulaması

- [ ] `npm run build:release` başarılı olur ve `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — `app.__qa_backup`, `scripts/scratch`, `package-lock.json` veya diğer yerel kalıntı yok
- [ ] `dist/server.js` derlemeden sonra var
- [ ] İsteğe bağlı yerel paketlenmiş çalışma zamanı dumanı: `npm run dev:candidate -- build` sonra `npm run dev:candidate -- validate`, paketlenmiş tarball'ı yalıtılmış bir `DATA_DIR` üzerinde başlatır ve `/api/health` + `/v1/models` kontrol eder (bkz. [Katkı Altın Yolu](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Etiketleme ve Yayınlama

- [ ] Sürüm PR birleştirmeden önce: her ayağı**Docker yükleme doğrulaması** kafasına göre başarılı oldu. Bir PR kapatılması, hala sıraya alınmış veya devam etmekte olan çalıştırmaları iptal eder
- [ ] Etiketten önce: `npm-publish.yml` provası (`dry_run=true`), etiketleme taahhüdü için yeşildir ( [ayrıntılar](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Sürüm PR kafasında `Lint`, `Build` ve `Unit Tests` işleri `success` olarak tamamlandı. `Gate / CI` atlandıklarında da geçer
- [ ] Birleştirmeden sonra `git fetch origin main` çalıştırın ve dosyaları karşılaştırın: `git diff --name-only <release PR head> origin/main`. Çıktı olmaması, `main` PR ile aynı dosyalara sahip olduğu anlamına gelir. Etiketten önce `main` çalıştırmasındaki her işi bekleyin çünkü `Ecosystem E2E` ve `Electron Package Smoke` gibi bazıları yalnızca orada çalışır. İstisnalar, zaten PR aktarılan `Unit Tests` ve bunlara ihtiyaç duyan işlerdir: `Coverage`, `SonarQube`, `Gate / CI` ve `CI Dashboard`. Koşu bittiğinde bunları okuyun. Kırmızı iş, birisi onu okuyana kadar etiketi durdurur. Herhangi bir çıktı, tüm çalıştırmanın beklenmesi anlamına gelir. Her iki durumda da, npm provası ve yukarıdaki Docker kurulumları gerekli
- [ ] `/generate-release-cc` çalıştırın (Claude Code becerisi):
  - `vX.Y.Z` etiketini oluşturur
  - Etiketi ve dallanmayı iter
  - GitHub Sürümünü değişiklik günlüğü gövdesiyle açar
  - Electron yükleyicilerini ekler (yerleşikse)

Yayın istatistikleri etiketin `CHANGELOG.md` gelir; bu nedenle etiketlemeden önce toplamlarını kontrol edin. Son uzlaşmadan önce hazırlanan bir organın başka hususları da olabilir. Her iki dosyayı birlikte işleyin** etiketledikten sonra** ve işleme başarısız olursa durun. Tam defter, GitHub 125.000 karakterlik gövde sınırını aşabilir, dolayısıyla ekte yer alır ve gövde, etiketli istatistiklerle birlikte seçilmiş taslağı tutar.

- [ ] Veya manuel olarak:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Üçüncü argüman, seçilmiş Markdown taslağıdır: yükseltme notları, öne çıkanlar ve jenerikler. Bu olmadan, gövde yalnızca etiketli istatistiklere ve eke yönelik bir işaretçiye sahip olur.

Yeni bir çıktı dizini kullanın. Taslak, her iki katkıda bulunan satırını da içeren bir `Release by the numbers` bölümü içermelidir. Bitişik `Entries by type` etiketi mevcutsa, onu tablosu takip etmelidir. Oluşturucu, oluşturulan tabloları etiketli sürümle değiştirir ve çevredeki vurguları korur; hiçbir zaman çalışma ağacı değişiklik günlüğünü okumaz veya katkıda bulunanların toplamlarını yeniden hesaplamaz. Bir GitHub Sürümünü yayınlamadan veya güncellemeden önce oluşturulan gövdeyi ve varlığı inceleyin. Önceki taslağı yayınlamayın.

### Dağıt

Dağıtma becerileri hafif rsync akışını kullanır — no `npm pack`, no `npm i -g`:

- [ ] Hedefle eşleşen konuşlandırma becerisini kullanın:
  - `/deploy-vps-local-cc` — yerel VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — her ikisi de
- [ ] Dağıtımdan önce `dist/BUILD_SHA` == `git rev-parse --short HEAD` onaylayın
- [ ] Derleme, `node_modules` gerçek olduğu yerde çalışmalıdır (ana ödeme veya `npm ci`'d çalışma ağacı — NOT sembolik bağlantılı bir çalışma ağacı)
- [ ] Duman testi dağıtılan örnek:
  - Açık `/dashboard/health` → sürüm dizesinin sürümle eşleştiğini kontrol edin
  - Bilinen bir sağlayıcıya karşı `/v1/chat/completions` isteği çalıştırın
  - `/api/monitoring/health` `CLOSED` devre kesicilerini döndürdüğünü doğrulayın
  - MCP aktarımlarının yanıtını onaylayın (`/mcp` HTTP, `/mcp-sse` SSE)

### Yayın sonrası

- [ ] `main` bir sonraki sürüm dalına geri getiren PR açmadan önce PR karşılaşacağı katalog kuralını çalıştırın. Bunu PR kendi dalında çalıştırın (serbest bırakma dalında `SKIP` yazdırır), `BASE_SHA` serbest bırakma dalının ucuna ayarlanmış olarak: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, sonra tekrar `--catalog=cli` ile. PR taslak olarak değil incelemeye hazır olarak açın
- [ ] `/capture-release-evidences-cc` çalıştırın (Claude Code becerisi)
  - Yeni özelliklerin WebP screenshots/recordings yakalar
  - Sürüm notlarına/blog gönderisine eklenir
- [ ] Sürüm duyurusu ile GitHub Discussions / Discord güncelleyin
- [ ] Sonraki sürüm için kilometre taşını aç
- [ ] Kritikse: uygulama içi banner için tartışmayı sabitleyin veya `news.json` yayınlayın

### Radar genel fırlatma kapısı

Radar duyurusu kasıtlı olarak `active: false` ile gerçekleştirilir. Etkinleştirme, aşağıdaki her öğe kanıtlandıktan sonra ayrı bir değişikliktir:

- [ ] Yığılmış tüm Radar PRs birleştirilir ve serbest bırakma ucu CI yeşil olur
- [ ] Radar ekranlarının varsayılan olarak görünür olduğunu ve yayın senkronizasyonunun etkinleştirilene kadar boşta kaldığını dağıtın ve onaylayın
- [ ] Adlandırılmış Radar ana bilgisayarında `GET /planos`, `/termos`, `/privacidade` ve `/reembolso` öğelerini dumanlayın
- [ ] Özel hizmette kayıt operatörü identity/contact/address ve sahibi onaylı yasal inceleme
- [ ] Stripe Checkout'u ve imzalı web kancasını yalnızca test modunda kullanın
- [ ] Onaylanmış sender/domain ile şifrelenmiş bir işlemsel e-posta teslimatı gerçekleştirin
- [ ] Yedekleme geri yüklemesini ve denetimli, bütçe sınırı olan bir araştırma çalışmasını kanıtlayın
- [ ] Bağış kanıtlarını kabul etmeden önce BRL/PIX inceleme politikasını onaylayın
- [ ] Genel Ödemeyi yalnızca önceki kapılardan sonra etkinleştirin, ardından yeni `news.json` ID etkinleştirin
- [ ] Ana sayfa banner'ının yerelleştirilmiş kopya kullandığını ve eski bir ID kapatıldıktan sonra yeni bir ID yeniden göründüğünü doğrulayın

## Gömülü Hizmetler smoke testi (v3.8.4+)

Gömülü hizmet değişiklikleri içeren herhangi bir sürümü yayımlamadan önce şunları doğrulayın:

### Yeni veritabanıyla başlatma (migration çakışmalarını yakalar — v3.8.4 hotfix'inden sonra eklendi)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — başlatma için 10 sn bekleyin
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'`, `"9router"` döndürür (404 DEĞİL, 500 DEĞİL). `071_services.sql` migration'ının uygulandığını ve satırın oluşturulduğunu doğrular.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 satır döndürür.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 satır döndürür (`070_webhooks_kind_metadata.sql` migration'ının uygulandığını doğrular).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` başarılı olur — gelecekteki çakışmalara karşı koruma sağlar.

### 9Router

- [ ] `POST /api/services/9router/install`, 2 dakikadan kısa sürede `installedVersion` ile 200 döndürür
- [ ] `POST /api/services/9router/start`, 30 sn'den kısa sürede 200 ve `state: "running"` döndürür
- [ ] `GET /api/services/9router/status`, `health: "healthy"` bildirir
- [ ] `"model": "9router/auto/..."` ile `POST /v1/chat/completions`, 200 döndürür (9Router üzerinden uçtan uca yönlendirme)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard`, 9Router'ın yerel kullanıcı arayüzünü proxy içinde oluşturur (doğrudan `127.0.0.1:port` iframe'i kullanılmaz)
- [ ] `POST /api/services/9router/rotate-key`, `{ keyRotated: true }` döndürür ve hizmet sorunsuz şekilde yeniden başlatılır
- [ ] `POST /api/services/9router/stop`, 200 ve `state: "stopped"` döndürür
- [ ] `GET /api/services/9router/logs?tail=50`, son satırları içeren `snapshot` olayına sahip bir SSE akışı döndürür
- [ ] PATH içinde `npm` bulunmayan bir ortamda kurulum, kullanıcı dostu (stack trace içermeyen) bir hata mesajıyla 500 döndürür

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install`, 2 dakikadan kısa sürede 200 döndürür
- [ ] `POST /api/services/cliproxy/start`, 30 sn'den kısa sürede 200 ve `state: "running"` döndürür
- [ ] `GET /api/services/cliproxy/status`, `health: "healthy"` bildirir
- [ ] `POST /api/services/cliproxy/stop`, 200 ve `state: "stopped"` döndürür
- [ ] `GET /api/services/cliproxy/logs?tail=50`, bir SSE akışı döndürür

### Güvenlik regresyonu

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start`, `403 LOCAL_ONLY` döndürür
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start`, `403 LOCAL_ONLY` döndürür
- [ ] `/api/services/*` kaynaklı hata yanıtları `err.stack` veya mutlak dosya yolları içermez

## v3.8.0 + kontrolleri

Herhangi bir v3.8.x sürümünü göndermeden önce şu ek öğeleri doğrulayın:

- [ ] macOS `omniroute --tray` önyüklemeleri (systray2 `~/.omniroute/runtime/` kurulu)
- [ ] `omniroute --tray` Linux önyükleme yapar ( DISPLAY gerektirir; ayarlanmadıysa zarif hata)
- [ ] Windows `omniroute --tray` önyüklemeleri (PowerShell NotifyIcon, fazladan ikili dosya yok)
- [ ] `omniroute config tray enable` otomatik başlatma girişi oluşturur; devre dışı bırak onu kaldırır
- [ ] `npm install -g omniroute@<this-version>` ölümcül çıkış olmadan postinstall'ı çalıştırıyor
- [ ] Güncelleme yolu isteğe bağlı depoları korur: `omniroute update --apply` ve otomatik güncelleme `npm install -g … --include=optional` çalıştırır, böylece `optionalDependencies` (better-sqlite3, keytar ve llmlingua SLM yığını: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) güncellemeden sağ çıkar. Ultra `modelPath` SLM katmanı aynı zamanda ilk kullanımda `${DATA_DIR}/models/llmlingua` otomatik olarak indirilen Tinybert modeline de ihtiyaç duyar. Postinstall (`scripts/build/colocateOptionals.mjs`) daha sonra SLM isteğe bağlı kapatmayı `dist/node_modules` birlikte konumlandırır, böylece çalışan bir SINGLE `@huggingface/transformers` ^4.3.2 örneğini — çözer, bağımsız izleme dinamik olarak içe aktarılan seçenekleri değil yalnızca transformatörleri paketler; dolayısıyla bu olmadan çalışan llmlingua-2 kökün transformatörlerine karşı yükler ve SLM katmanı sessizce arızalanır.
- [ ] `omniroute status` `.env` olmadan çalışır (CLI belirteç yolu, yalnızca geridöngü)
- [ ] `curl http://localhost:20128/api/shutdown` 401 değerini döndürür (her zaman korunan rota)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 değerini döndürür (geri döngü koruması)
- [ ] SQLite çalışma zamanı, ilk çalıştırmada `bundled` çözümlenir (platform için geçerli paket halindeki ikili program)
- [ ] `node_modules/better-sqlite3` silindiğinde SQLite çalışma zamanı `runtime` geri döner
- [ ] Akıllı MCP filtresi gerçek `playwright-mcp browser_snapshot` çıktısını sıkıştırır (≥%50 azalma)
- [ ] 10 `skills/omniroute*/SKILL.md` dosyasının tamamı ham GitHub URL aracılığıyla herkese açık olarak alınabilir
- [ ] İlk katılım sihirbazı, yeni kurulumda "Nasıl Çalışır" katmanı tur adımını gösteriyor
- [ ] Ana sayfa kontrol paneli katman kapsamı widget'ı configured/active sayımlarını gösterir

---

## 3.9.0 LTS kesimi (3.8.58'de prova edildi)

V3.8.59'dan sonra bir sonraki sürüm 3.9.0'dır ve bunun ucu iki uzun ömürlü dal haline gelir: `stable/v3` (v3 LTS çizgisi, npm `latest`) ve `develop` (v4, 4.0.0'a yükseldi, npm `nightly`). branch/channel modeli, ileri bağlantı noktası ve etiketler [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) biçimindedir; plan [ROADMAP](../../ROADMAP.md) (Aşama 3). Kesim bir kez yapılır; 3.8.58 bir çatal üzerinde uçtan uca prova eder ve 3.8.59 [GO/NO-GO kontrol listesiyle](./LTS_GO_NO_GO.md) kapanır.

### Prova (salt okunur, her zaman güvenli)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` hiçbir şey yürütmez: git ve `gh` okur ve — önkoşullarının tamamını yazdırır (kaynak çözümlenir, kaynak deposunun tam geçmişi vardır — sığ bir klon `stable/v3` itemez, alıcı taraf ilk aşılanmış ebeveyndeki paketi reddeder, dolayısıyla tam klondan kesilir veya `git fetch --unshallow origin` ilk önce — önceki etiketi vardır, `package.json` hedef sürümdür, bir `release-freeze` sorunu açıktır, mevcut bir yayın dalında açık `Release branch not green` sorunu yoktur — bir dal mevcut olmayan raporlar `?` bilinmiyor, asla yeşil — omni-queue PRs sürümünü indirir (G11: `config/merge-queue/config.json` geçerli, `bases` sürüm dalını yönetir, `mode` `live`, etiketi mevcut), `release/*` kural seti hala silmeyi ve zorla göndermeyi engelliyor ve `stable/v3` ve `develop` henüz mevcut değil), hareketsiz iş akışını tetikleyen ve `if:` koşullarını doğrulayan (ve bir depo tarafından kontrol edilen) iki dal adımı değişken veya standart depoya sabitlenmiş), beklenen dağıtım etiketleri (`latest` → 3.9.0, `next` ve `nightly` boş) ve geri alma. `0` = `RESULT: READY` çıkın, `1` = engelleme önkoşulu başarısız oldu (`✗`), `2` = kullanım hatası. `--advisory <id,...>` bir kontrolü gizlemeden uyarıya (`!`) düşürür.

3.9.0 sürüm dondurması hala açıkken gerçek kesimin provasını çalıştırın — dallar etiketten sonra ve Aşama 12c dondurmayı kaldırmadan önce oluşturulur.

### 3.8.58 prova (yalnızca çatal)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Geliştirme yükseltme taahhüdü git plumbing ile oluşturulmuştur (hiçbir çalışma ağacına dokunulmaz) ve döngüsel açma taahhüdüyle aynı beş dosyayı çarpar: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` ve `docs/openapi.yaml`. `[4.0.0]` CHANGELOG bölümü ve onun i18n aynaları `develop` daha sonra, ilk PR önce açılır. Betik, npm dist-tags — hiçbir zaman değiştirmez, bunları bir karalama paketi üzerinde prova eder.

### PR önizleme yapıtı (bir kez derleyin, aynı baytları yükseltin)

`.github/workflows/preview-artifact.yml` bir PR kafasından bir üretim tarball'ı oluşturur ve bu yapıyı doğrular (#8084 dilim (a)). Yalnızca aynı depodaki PRs ; hiçbir şey yayınlanmıyor.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Çalıştırma `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact` yapar, tarball'ı paketler, `npm run check:pack-boot` (sahte sırlar, geçici veri dizini) çalıştırır, yeniden paketler ve özet aynı olmadığı sürece başarısız olur, ardından `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build Policy — `scripts/release/artifact-identity.mjs`) kaydeder ve tarball'ı ayrı bir işte doğrular. Bir önizlemeyi tanıtmak, o tarball'ı yüklemek anlamına gelir: asla kaynaktan yeniden oluşturma.

### Kesim (3.9.0, GO sonra)

1. GO [LTS_GO_NO_GO.md'ye](./LTS_GO_NO_GO.md) kaydedildi.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` yazdırır.
3. `origin` dalları, kuru çalıştırma baskılarının — komutlarıyla, betiğin `origin` göndermeyi reddettiği komutlarla elle oluşturun. Gözden geçirilmiş bir geliştirme taahhüdünü yeniden kullanmak için, önce çatalınıza karşı 3.9.0 ipucundaki `--execute` provasını çalıştırın; her ikisini de yazdırır SHAs ve aynı taahhütler iletilebilir:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. İlk PR ulaşmadan önce `stable/v3` ve `develop` (kural kümeleri + birleştirme kuyruğu) koruyun.
5. Hareketsiz iş akışları dal varlığına göre açılır: `forward-port.yml` ( `stable/v3`), `validate-stable-pr.yml` (PRs `stable/v3`) ve `nightly-v4-build.yml` ( `develop` oluşturur). Canlı kullanıma geçmeden önce `secrets.FORWARD_PORT_TOKEN` deposunun sırrını ayarlayın (böylece CI ileri bağlantı noktası PRs çalışır); gece yayınlama, sahibi `vars.NIGHTLY_PUBLISH` depo değişkenini `true` olarak ayarlayana ve npm Trusted Publishing `nightly-v4-build.yml` kabul edene kadar kapalı kalır. Kanal çözünürlüğü `scripts/release/dist-tag.mjs`, `npm-publish.yml` kullandığı çözümleyicinin aynısıdır.
6. Kanalları doğrulayın: `npm view omniroute dist-tags --json` `latest` = 3.9.0'ı gösteriyor ve v4 yayınlanana kadar `next` / `nightly` yok.
7. Gerekirse geri alma: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` ve `npm dist-tag add omniroute@3.8.59 latest`.

---

## Geri Alma

Sürümde kritik bir sorun varsa:

1. `gh release edit vX.Y.Z --prerelease` (en son sürüm olarak işaretlenmesini kaldırır)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (yalnızca kullanıcılar tarafından henüz benimsenmediyse)
3. Veya: `release/vX.Y.0` üzerinde acil düzeltme → `vX.Y.(Z+1)` yama sürümü
4. GitHub Discussions ve Discord üzerinden derhâl duyurun

## Kesin Kurallar

- Asla doğrudan `main` dalına commit yapmayın
- `main` veya `release/*` dallarında asla `git push --force` kullanmayın
- Husky hook'larını asla atlamayın (`--no-verify`)
- Gizli bilgileri, kimlik bilgilerini veya `.env` dosyalarını asla commit etmeyin
- Kapsama oranı ≥60/60/60/60 (ifadeler/satırlar/fonksiyonlar/dallar) olarak kalmalıdır
- `src/`, `open-sse/`, `electron/` veya `bin/` içindeki üretim kodunu değiştirirken her zaman testleri ekleyin veya güncelleyin

## Otomatik Senkronizasyon Kontrolü

Bir PR açmadan önce dokümantasyon senkronizasyon korumasını yerel olarak çalıştırın:

```bash
npm run check:docs-sync
```

CI da bu kontrolü `.github/workflows/ci.yml` içinde çalıştırır (lint işi).
