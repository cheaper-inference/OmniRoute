# Quality Gates Reference (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Bu sənəd OmniRoute-da bütün CI keyfiyyət qapıları üçün əsas istinaddır.
O, hər bir qapını, qapının nəyi yoxladığını, hansı CI tapşırığında işlədiyini, ratchet baza səviyyəsindən, yoxsa keçdi/qaldı siyasətindən istifadə etdiyini və yığmanı bloklayıb-bloklamadığını, yaxud yalnız tövsiyə xarakterli olub-olmadığını təsvir edir.

Qısa xülasə və icazə siyahısı siyasəti üçün `AGENTS.md` faylındakı "Keyfiyyət Qapıları və Ratchet-lər" bölməsinə baxın. Eyni sistemin kritik qiymətləndirilməsi, yetkinlik təsnifatı və alətdən asılı olmayan təkrarlama planı üçün
[Keyfiyyət Qapıları üzrə Təlimata](../ops/QUALITY_GATE_PLAYBOOK.md) baxın.

---

## Gate inventarı və icra profilləri

### Namizəd qəbulu

CI və Quality Gates iş axınlarının hər biri sabit nəticə verir: `Gate / CI` və
`Gate / Quality`. Onların versiyalanmış qəbul siyasəti hər bir upstream işi tələb
olunan və ya məsləhət görülən kimi sadalayır. Tətbiq olunan tələb olunan iş uğurla
tamamlanmalıdır: çatışmayan, ləğv edilmiş, ötürülmüş, gözləmədə olan və naməlum
nəticələr PASS müəyyən edə bilməz. Etibarlı docs-only və ya catalog-only təsnifatı
kod zolağını tətbiqolunmaz edə bilər; kodu olmayan PR əvəzinə `test-doc-pinned`
işinə (`pr-without-code` şərti) borclu olur; draft PR qəbul edilmiş namizəd deyil.
`hotfix` etiketi sübut tələbini aradan qaldırmır.

Hər iki iş axını main/release budaqlarına PR-ləri, `main`-ə push əməliyyatlarını,
manual dispatch və merge-group hadisələrini əhatə edir. Push, dispatch və
merge-group tam seçimlə işləyir. `release/**` budaqlarına edilən push-lar onları
başlatmır (2026-10-18): hər dəyişiklik artıq öz PR-ında matrisi işə salıb və
birləşdirilmiş kombinasiyaya Release-Green cavabdehdir (`docs/ops/RUNNER_BOX.md` →
Hosted lane). Fork-lar və merge qrupları normalda self-hosted runner seçən işlər
üçün hosted runner-lərdən istifadə edir; təqdimatdan əvvəl kifayət qədər hosted
tutumun olduğu yoxlanmalıdır.

Adi PR sürətli seçimlə işləyir. Qəbul siyasətinin `full-code` zolaqları (paket
artefaktı, Electron smoke, Bun SQLite, ecosystem və protocol clients) yalnız
Mergify növbəsindəki draft-da və ya tam icra zamanı işləyir:
`gh workflow run ci.yml --ref <branch>`. İnteqrasiya dəsti (`test-integration`, iki
shard) 2026-11-28 tarixində həmin zolaqlardan ayrıldı və hazır vəziyyətdə olan hər
kod PR-ında işləyir: o yalnız omni-queue batch-də işlədiyi vaxt inteqrasiya testini
pozan PR özündə yaşıl, batch-də isə qırmızı olurdu.

Brauzer E2E (`test-e2e`, doqquz shard, `e2e-surface` şərti) eyni səbəbdən
2026-11-29 tarixində ayrıldı: #21442 dashboard modalını dəyişdi, öz CI-sında E2E-ni
ötürdü və omni-queue batch-də bir spesifikasiyanı uğursuz etdi. Tam icra bunu
testlər-only olmayan kodlu hər diff üçün yenə də işə salır. Hazır PR bunu işə salır
və diff E2E səthinə toxunduqda `Gate / CI` bunu tələb edir; digər PR-lar bunu
ötürür. Səth bir təsnifatçı çıxışıdır, `e2eSurface`
(`scripts/quality/classify-pr-changes.mjs` daxilində `touchesE2eSurface()`), həm
işin `if` hissəsi, həm də qəbul şərti tərəfindən oxunur. O, PR-ın baza tipinin
üstündə dəyişdirdiyi məzmunu oxuyur: icranın checkout etdiyi merge commit-in
fayllarını onun ilk parent-i ilə müqayisə edir
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ilə ötürülür). Digər
bayraqlar `base.sha..head.sha` oxuyur və bazasından geri qalan PR-da həmin diff
budaqlanma nöqtəsindən bəri bazanın dəyişdirdiklərini tərsinə siyahıya alır
(#21344, 103 commit geridə: 8-ə qarşı 333 fayl). Merge commit-in siyahısı oxuna
bilmədikdə `e2eSurface` `true` olur. Səth:

- interfeys: `ui` dəyişiklik domeni (`src/app/(dashboard)/**` və
  `src/shared/components/**`), `src/app/api/**` olmadan və route handler-lər
  olmadan `src/app/**` daxilində qalan hissə (dashboard xaricindəki səhifələr,
  layout-lar, `globals.css`, xəta səhifələri) və vendor kit-i
  `packages/ui-kit/**`; hər bir halda onların testləri və sənədləri istisna
  olmaqla;
- hər səhifənin keçdiyi girişlər: `src/proxy.ts` və `src/server/authz/**`
  (authz pipeline `/login` yolu da daxil olmaqla hər səhifəyə girişi müəyyən edir),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` və ya
  `@playwright/test` yenilənməsi tətbiqi və ya dəstin öz runner-ini dəyişir),
  `src/i18n/request.ts` və `src/i18n/routeNamespaces.generated.json`; onların
  testləri və sənədləri istisna olmaqla;
- dəstin öz faylları: oradakı `*.test.*` faylları olmadan `tests/e2e/**`
  (`ecosystem`, `protocol-clients` və `system-failover` digər işlərə aiddir;
  Playwright-ın `testMatch` dəyəri `**/*.spec.ts` olduğuna görə nəzərə alınanlar
  spesifikasiyalar və onların import etdiyi yanındakı modullardır),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` və `scripts/dev/run-next-playwright.mjs`
  (serveri Playwright başladır).

Qəsdən kənarda saxlanılanlar — beləliklə, bu cür PR əvvəlcə omni-queue batch-də E2E
spesifikasiyalarını yenə də ödəyir:

- yalnız `package.json`: onun skriptləri tez-tez dəyişir və tətbiqi dəyişmir
  (asılılıq yenilənməsi həmçinin nəzərə alınan `package-lock.json` faylını dəyişir);
- `public/**`: serverin olduğu kimi təqdim etdiyi statik fayllar;
- `src/i18n/messages/**`: yalnız kataloqdan ibarət diff kod deyil, ona görə E2E
  işinin ehtiyac duyduğu build bunun üçün işləmir və tərcümə dalğası buraxılışa
  aiddir;
- həmin yollardan kənardakı ortaq hook-lar və store-lar: import qrafiki olmadan
  onları ayıran heç bir yol prefiksi yoxdur;
- backend kodu: `src/app/api/**` və `src/app/**` altında başqa yerlərdəki hər bir
  Next route handler-i (`route.ts`, `.tsx`, `.js`, `.mjs`), məsələn
  `src/app/a2a/route.ts` və `src/app/healthz/route.ts`. `src/app/(dashboard)/**`
  altındakı handler `ui` domenində qalır.

Bu şərtə görə `Gate / CI`-dən əvvəl doqquz shard-a ehtiyacı olan PR-lar, səthdəki
feature PR-larından əlavə:

- draft-dan çıxdıqdan sonra `main`-ə buraxılış PR-ı: onun merge commit-i bütün
  dövrü daşıyır;
- merge-i interfeys faylını və ya yuxarıdakı girişlərdən birini gətirən
  sinxronizasiya PR-ları (`main`-dən növbəti `release/vX.Y.Z`-ə);
- `config/quality/e2e-timings.json` faylını dəyişdirdikdə
  `chore/derived-refresh` budağındakı robot PR-ı.

Hər JSON qəbzi checkout edilmiş SHA-nı, iş axınının icrasını və cəhdi müəyyən edir.
CLI checkout/hadisə SHA uyğunsuzluğunu rədd edir. İş axını testləri siyasət
üzvlüyünü nəticə işinin `needs` siyahısına bağlayır ki, yeni və ya silinmiş zolaq
səssizcə yoxa çıxmasın. Qəbzlər öz iş axınlarını əhatə edir, dərc, yerləşdirmə və
ya mövcud məsləhət görülən skanerin daxili mexanizmlərini deyil. Hər iki yoxlama
adının branch rules-da aktivləşdirilməsi ayrıca inzibati dəyişiklikdir; bu işlərin
əlavə edilməsi özlüyündə budağı qorumur.

### Merge növbəsi

> **2026-11-19: Mergify merge növbəsi ləğv edilib** (sahibin qərarı). `.mergify.yml` artıq
> növbə təyin etmir və pull request-i birləşdirən və ya yenidən yazan Mergify əmrlərini rədd edir.
> Buraxılış PR-ləri omni-queue canlı rejimdə işləyənədək "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) repozitoriya qaydalar dəsti əsasında əl ilə, bundan
> sonra isə omni-queue vasitəsilə birləşdirilir ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Aşağıda
> təsvir edilən Mergify qaralamalarının workflow tərəfindən işlənməsi hələ də `ci.yml` və
> `quality.yml` fayllarındadır, lakin artıq heç bir Mergify qaralaması açılmır.

`queue` etiketi PR-i Mergify növbəsinə (`.mergify.yml`) göndərir. Mergify
`mergify/merge-queue/` budağında qaralama PR açır, CI burada tam seçimi icra edir və orijinal PR
`Gate / CI`, `Gate / Quality` və `Merge integrity (changelog + generated skills)` yoxlamalarından
keçdikdə birləşdirilir.

Növbədən çıxarıldıqdan sonra push PR-i həmişə yenidən növbəyə salmır. PR-ə
`@mergifyio queue` şərhini yazın.

### PR başlığı/gövdəsi redaktələri və hədəf dəyişiklikləri

`ci.yml`, `quality.yml` və `api-route-typecheck.yml` GitHub-un iki müxtəlif hal üçün göndərdiyi
`pull_request` `edited` hadisəsini dinləyir:

- **Əsas dəyişiklik** (hədəfin dəyişdirilməsi, hər buraxılış-dondurmasında olduğu kimi). Hadisə
  `changes.base` məlumatını daşıyır. İcra yeni əsas üzərində head-i `synchronize` ilə tamamilə
  eyni qaydada, ortaq paralelləşdirmə qrupunda yoxlayır; beləliklə köhnə əsas üzərindəki köhnə
  icranı ləğv edir.
- **Başlıq və ya gövdə redaktəsi** (`changes.title` və ya `changes.body`, `changes.base` yoxdur).
  Botlar hər pull request üçün bunlardan bir neçəsini yaradır: Mergify növbə xülasəsini öz
  qaralamalarına yazır, CodeRabbit öz xülasəsini əlavə edir, Blacksmith tətbiqi isə altbilgisini
  əlavə edir. Belə icra öz paralelləşdirmə qrupunu (`-metadata-edit-<run_id>`) götürür; buna görə
  eyni head üzərindəki real icranı ləğv edə bilmir və `Merge integrity` daxil olmaqla hər bir iş
  ötürülür. İcra `skipped` nəticəsi ilə tamamlanır.

Nə dəyişiklik adını göstərən, nə də başqa məlumat daşıyan `edited` hadisəsi hər şeyi icra edir.

Ötürülmüş iş qiymətləndirilməmiş `name:` ifadəsi ilə adlandırılır; buna görə yoxlamasını
istehlakçının adla oxuduğu hər bir işin (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ifadə adı var. Redaktə
icrasının ötürülmüş işi bundan sonra tələb olunan adı heç vaxt almır və real icranın yoxlaması
budaq qaydaları, Mergify və omni-queue üçün həmin addakı ən yeni yoxlama olaraq qalır. Tələb
olunan ada malik ötürülmüş yoxlama budaq qaydaları üçün keçmiş, Mergify üçün isə uğursuz kimi
oxunardı; bu, #18961-in bir hadisədə (2026-11-04) növbədən çıxarılmasına səbəb oldu.
omni-queue `skipped` nəticəsi ilə tamamlanmış icranın həmin head üzərindəki real icraları əvəz
etməsinə icazə vermir
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Müqavilə `tests/unit/ci-mergify-candidate.test.mjs` və
`tests/unit/merge-queue/workflows.test.mjs` tərəfindən sabitlənib.

### Qəbul reduktorunda saxlanılan sübutlar

`scripts/quality/validate-release-acceptance.mjs` təqdim edilmiş planı və onun manifestlərini
reduksiya edir; planın tam buraxılış pipeline-ını əhatə etdiyini müəyyən etmir. Onun hesabatları
hətta həmin plan `VERIFIED` olduqda belə `releaseAcceptance: false` dəyərini açıq şəkildə təyin
edir. `release-acceptance.yml` workflow-u hələ də real build, paketləmə, yüklənmə və ya
promovasiya qəbzləri əvəzinə kölgə fixture-lərindən istifadə edir.

CLI saxlanılan sübutları yoxlamaq üçün `--evidence-root` tələb edir. Fayllar
`<evidence-root>/<artifact_id>/<member>` kimi həll edilir və SHA-256 ilə heşlənir. Sübutu olmayan
PASS qeydi, çatışmayan və ya dəyişdirilmiş fayl, təhlükəli yol və ya simvolik keçid yoxlamanın
qarşısını alır. Çatışmayan fayllar boş, uğurlu jurnallara ekvivalent deyil. Mövcud SHA/run/attempt
yoxlamaları müstəqil olaraq qalır: uyğun baytlar köhnəlmiş qəbzi etibarlı edə bilməz. Fayl
bütövlüyü icranın həqiqiliyinin və ya artefaktın promovasiyasının sübutu deyil.

### Statik skan inventarı

Versiyalaşdırılmış npm-alias inventarı və statik skana üzvlük
`config/quality/gate-manifest.json` faylında yerləşir. `npm run check:gate-manifest` əmrini
işə salaraq skript adlarını və dəqiq əmrləri `package.json` ilə müqayisədə yoxlayın; əlavələr,
silinmələr və əmrlərin dəyişməsi həm lokal hook-u, həm də CI-dəki dəyişiklik
sinifləndirməsi işlərini uğursuz edir. Alias workflow işi, matrix nümunəsi və ya test nümunəsi
deyil: bu saylar bir-birinin əvəzi kimi təqdim edilməməlidir.

Seçilmiş alias-ları icra etmədən yoxlamaq üçün `npm run quality:scan -- --list` və ya
`npm run quality:scan:fast -- --list` istifadə edin. Runner npm giriş nöqtəsini işə salır; buna
görə onun runtime-ı (konfiqurasiya edildikdə Bun daxil olmaqla) qorunur. Manifest bu profillərdən
kənardakı alias-ları ayrıca çağırılan kimi qeyd edir və yalnız oxumaq üçün skan profillərində
texniki xidmət əmrlərinə icazə verilmir.

Bu profillər yalnız statik skanı əhatə edir. Onlar məhsul testlərini, əhatəliliyi, paketləməni,
xarici yoxlamaları və ya namizədin tam buraxılış qəbulunu təsdiq etmir. Workflow-a qəbul
əlaqələndirilmiş `config/quality/admission-policy.json` və
`scripts/quality/admission-verdict.mjs` vasitəsilə həyata keçirilir. Buraxılış-müşahidəçi
profilləri ayrıca qalır; onlara tətbiq olunan yoxlamaları və qəbzləri müstəqil şəkildə yoxlayın.
Tam müşahidəçinin statik əmrləri `config/quality/release-green-static-profile.json` faylında,
o cümlədən `audit:deps`, mutation-test seçimi və tərcümə yoxlamaları ilə elan edilir. Yükləyici
npm əmrlərini package.json və modelləşdirilmiş CI/Quality elanları ilə yoxlayır; shell token-larını
arqument kimi icra etmək əvəzinə dəyişiklikləri rədd edir. Tələb olunan skaner SKIP/INCOMPLETE
çıxışı PASS-ı müəyyən edə bilməz. Profil öz xarici istisnalarını qeyd edir və hosted əhatəliliyi,
test matrislərini, paket və ya yerləşdirmə sübutlarını əvəz etmir. Aşağıdakı mətn inventarı
istinaddır, gate-in həqiqətən işə düşdüyünə dair sübut deyil.

Skriptlər `scripts/check/` (siyasət gate-ləri) və `scripts/quality/` (ratchet mühərriki)
altında yerləşir. CI üçün əsas mənbə `.github/workflows/ci.yml` faylıdır.

### Buraxılış PR-i üçün sürətli yol (`quality.yml`)

`.github/workflows/quality.yml` `main`/`release` PR-ləri, `main`-ə göndərişləri,
dispatch və merge qrupları üzrə CI-ni tamamlayır. PR-lər yol filtrlənmiş sürətli yoxlamalardan
istifadə edir. Daimi olaraq deaktiv edilmiş dublikat build aradan qaldırılıb; real build/package/boot
yoxlamaları CI-də qalır. Unit dəsti və Vitest yalnız CI-də (`Unit Tests (N/16)` və `Vitest`) işə düşür.

| Job                                              | Scope                                                                                                                                             | Blocking                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `Docs Gates (fast-path)`                         | Sənədlər/kod PR-ləri; API sənədləri istinadları və docs-all                                                                                       | Bəli                            |
| `Fast Quality Gates`                             | Kod PR-ləri; ci.yml işinin icra etmədiyi statik yoxlamalar, yeni kod ratchet-ləri, TS7 ratchet-i, unudulmuş qardaş testləri (məsləhət xarakterli) | Bəli                            |
| `Impacted unit tests (TIA shadow)`               | Kod PR-ləri; dəyişikliyin təsir etdiyi unit testləri, #8084 üçün sübut kimi (`Gate / Quality` xaricində)                                          | Xeyr                            |
| `Merge integrity (changelog + generated skills)` | Draft olmayan PR-lər; changelog və yaradılmış skill sinxronizasiyası                                                                              | Bəli, fork-lar da daxil olmaqla |

#### Unudulmuş qardaş testləri hesabatı

`npm run check:forgotten-sibling-tests` `Fast Quality Gates`-in məsləhət xarakterli addımı kimi
işə düşür və test-təsir xəritəsinin arxasındakı import həlledicisindən təkrar istifadə edir.
Dəyişdirilmiş hər istehsal modulu üçün namizəd test pull request diff-ində olmadıqda,
deterministik
`changed module/symbol -> static consumer -> candidate sibling test` zəncirlərini hesabat verir. Markdown xülasəsi və JSON nəticəsi
istənilən bloklayıcı tətbiqdən əvvəl kalibrləmə üçün `forgotten-sibling-tests` workflow artefaktı
kimi saxlanılır.

Barrel re-eksportları və dinamik importlar yalnız həll diaqnostikasıdır; onlar heç vaxt
bloklayıcı aşkarlama yaratmır. Nəzərdən keçirilmiş istisnalar
`config/quality/forgotten-sibling-allowlist.json` faylında yerləşir. Hər bir qeyd consumer-i və namizəd
testi adlandırmalı, konkret əsaslandırma verməli və GitHub issue-suna və ya pull request-ə keçid
etməlidir. Yanlış formatlı qeydlər təhlükəsiz şəkildə uğursuz olur. İstisnalar silinmiş namizəd testini
və ya `.skip`/`.todo` əlavə edən diff-i susdura bilməz; assertion zəiflədilməsi və digər maskalama hallarına
müstəqil şəkildə bloklayıcı olan `check:test-masking` gate-i cavabdehdir.

### Job: `lint`

`main` və ya `release/**` üçün qəbul edilmiş PR-lərdə kod dəyişiklikləri olduqda işə düşür. Uğursuzluq
halında merge-i bloklayır.

| Skript (`npm run ...`)            | Təsdiqləyir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bloklayıcı                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:node-runtime`              | Node.js versiyasının dəstəklənən diapazonda olması                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Bəli                                                |
| `check:cycles`                    | `src/` + `open-sse/` daxilində bütün dairəvi idxallar (AST əsaslı, tsconfig `paths` həll edilir). Hər hansı dövr mövcud olduqda Bare 1 kodu ilə çıxır (fail-closed since #15281) və SCC-ləri siyahıya alır. `check:cycles:ratchet` (CI-nin işlətdiyi) say `quality-baseline.json` faylındakı `metrics.cycles` tavanını keçdikdə bloklayır — hazırda 14-dür, `direction: down`, buna görə yalnız azala bilər (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Bəli (ratchet)                                      |
| `check:boundary`                  | `open-sse → src` əlaqələndirilməsi: mühərrikdən tətbiqə unikal fayldan-fayla idxallar (`scripts/quality/measure-boundary.mjs`; kənar siyahısı v4 nüvəsi/modul-bölünməsi üzrə düzəlişlər iş siyahısıdır). Bare = məsləhət xarakterli hesabat (`quality:boundary` ilə eyni). `check:boundary:ratchet` (CI-nin işlətdiyi, həmçinin `quality.yml` sürətli-keçid ratchet dövrəsində olan) say `quality-baseline.json` faylındakı `metrics.boundaryOpenSseToSrc` tavanını keçdikdə bloklayır — ölçülmüş 771 ilə başlanılıb, `direction: down`; `--update` onu yalnız azaldır; PR-larda baza ilə müqayisəlidir (`--base-ref`, aşağıya baxın)                                                                                                                                                                                                                                                                                                                                                                                           | Bəli (ratchet)                                      |
| `check:route-validation:t06`      | Bütün marşrutlarda Zod sxemlərinin mövcudluğu (Tier 6 siyasəti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bəli                                                |
| `check:any-budget:t11`            | `@ts-expect-error // any` sayı limiti aşmır (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Bəli                                                |
| `check:provider-consistency`      | `providers.ts` daxilindəki hər bir provider `providerRegistry.ts` faylında uyğun girişə malikdir (və əksinə, icazə siyahısı çərçivəsində)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Bəli                                                |
| `check:model-lifecycle`           | Əllə saxlanılan üç marşrutlaşdırma cədvəli yoxlanılmış həyat dövrü snapshot-u (#11503) ilə ardıcıl qalır: `FITNESS_TABLE` (`taskFitness.ts`) `REGISTRY`-nin marşrutlaşdıra bildiyi heç bir təqaüdə çıxarılmış id üçün bal hesablamır; hər bir `BUILT_IN_ALIASES` hədəfi `REGISTRY`-də mövcuddur və təqaüdə çıxarılmış id snapshot-unda yoxdur; `REGISTRY`-də hələ də olan hər bir təqaüdə çıxarılmış id yönləndirilir və ya `allowedRetiredInCatalog` siyahısında göstərilir; həmçinin heç bir `DEFAULT_DEGRADATION_MAP` mənbəyi və ya hədəfi həmin snapshot-da təqaüdə çıxarılmış kimi göstərilmir. Bu, modelin hazırda canlı upstream tərəfindən təqdim edildiyini sübut etmir. Oflayn işləyir — `config/quality/model-lifecycle.json` ilə müqayisə edir; bu fayl əl ilə `npm run quality:refresh-model-lifecycle` (şəbəkə tələb olunur; CI-yə qoşulmayıb) əmri ilə yenilənir. `allowedRetiredInCatalog` tədricən aradan qaldırma ratçetidir: yalnız izləmə məsələsi ilə birlikdə giriş əlavə edin.                           | Bəli                                                |
| `check:fetch-targets`             | Klient tərəfli `src/` daxilindəki hər bir `fetch("/api/...")` real `route.ts` faylına uyğun gəlir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bəli                                                |
| `check:deps`                      | Repozitoriyadakı bütün `package.json` fayllarında olan `npm install` edilə bilən bütün asılılıqlar `dependency-allowlist.json` faylında yer alır; yeni pinlənməmiş və ya slopsquatting edilmiş paketlər işarələnir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Bəli                                                |
| `audit:deps`                      | Beş müstəqil lockfile-ın hamısının (kök, Electron, OpenCode plaginləri v1/v2 və provider) npm auditi aparılır. Yüksək və kritik tövsiyələr həmin köklərin `package.json` və ya `package-lock.json` faylını dəyişən pull request-i, eləcə də PR olmayan hər bir icranı bloklayır (gecəlik Release-Green əsas budağın qırmızı olduğunu bildirən PR açır); digər pull request-lər xəbərdarlıq alır. `config/quality/dependency-audit-exceptions.json` faylındakı nəzərdən keçirilmiş və müddəti bitən istisnalar (`check:vuln-ratchet` ilə paylaşılır) yalnız inkişaf məqsədli paketin siyahıya alınmış, kritik olmayan tövsiyələrini əhatə edə bilər; aşağıdakı “Asılılıq tövsiyəsi istisnaları” bölməsinə baxın. Çatışmayan və ya uğursuz auditlər TAMAMLANMAMIŞ hesab olunur və bloklayır. Hər əhatə dairəsi üzrə lock hash-ləri və hesabatlar saxlanılır.                                                                                                                                                                      | Bəli                                                |
| `check:lockfile`                  | `package-lock.json` bütövlüyü — https reyestri, bütövlük heşləri, host üzərindən heç bir əvəzləmə yoxdur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Bəli                                                |
| `check:licenses`                  | Production asılılıqları üçün SPDX lisenziyalarının icazə siyahısı                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bəli                                                |
| `check:tracked-artifacts`         | Heç bir build artefaktı / commit edilmiş `node_modules` simvolik linki yoxdur (həmçinin husky pre-commit zamanı icra olunur; pre-push qəsdən yüngüldür — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bəli                                                |
| `check:ai-attribution`            | PR commit-lərində, başlıqda və ya məzmunda AI/bot `Co-Authored-By` treyleri və ya AI-generasiyası altbilgisi yoxdur — Sərt Qayda #16 (`quality.yml` faylında PR→`release/**` üçün fast-gates dövründədir — hadisə yükünü oxuyur, PR olmayan hallarda heç nə etmir — və PR→`main` üçün `ci.yml` lint-də yalnız PR-a aid addımdır; həmçinin husky `commit-msg` hook-udur; insan həmmüəlliflərə icazə verilir; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | Hər Vitest istisnası izləmə məsələsini göstərir və `config/quality/vitest-exclusions.json` faylında mövcuddur (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bəli                                                |
| `check:file-size`                 | Mənbə faylları (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` həddində, test faylları isə (`*.test.ts(x)`) `testCap` həddində qalır; `file-size-baseline.json` faylında dondurulmuş (`frozen` / `testFrozen`) fayllar qeydə alınmış ölçülərindən artıq böyüməməlidir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bəli                                                |
| `check:error-helper`              | İcraedicilərdə/handler-lərdə xəta cavabları `buildErrorBody()` / `sanitizeErrorMessage()` istifadə edir (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Bəli                                                |
| `check:migration-numbering`       | Miqrasiya fayllarının adları: köhnə `001`–`241` seriyası dondurulub və yeni fayllar `YYYYMMDDHHMMSS_<description>.sql` formatındadır. PR bazası ilə müqayisədə silinmiş miqrasiyanı, uyğunluq qeydi olmadan adlandırılmış miqrasiyanı, həmçinin son sxemi kommutativ olmayan ardıcıllıqdan kənar və ya redaktə edilmiş miqrasiyanı rədd edir. Həmçinin commit `src/lib/db/migrations/` altında faylı mərhələləndirdikdə husky pre-commit hook-da işləyir (yalnız adları, dublikatları və dondurulmuş seriyanı yoxlayır; baza ilə müqayisə CI-də qalır — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:public-creds`              | `publicCreds.ts` xaricində hərfi OAuth `client_id`/`client_secret` və ya Firebase Web açarları yoxdur (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Bəli                                                |
| `check:db-rules`                  | `src/lib/db/` modullarından kənarda xam SQL yoxdur; `localDb.ts` faylından barrel-import-lar yoxdur (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bəli                                                |
| `check:known-symbols`             | Dispatch cədvəllərində qeydiyyata alınmış provayder icraediciləri, marşrutlaşdırma strategiyaları və translator-lar diskdəki fayllara uyğundur — yetim qalmış və ya elan edilməmiş simvollar yoxdur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Bəli                                                |
| `check:route-guard-membership`    | Uşaq prosesi başladan hər bir marşrut `isLocalOnlyPath()` ilə təsnif edilir (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bəli                                                |
| `check:test-discovery`            | Repozitoriyadakı hər `*.test.ts` / `*.spec.ts` faylı ən azı bir test icraedicisi tərəfindən toplanır (ratçet: `test-discovery-baseline.json` faylındakı yetim siyahısı yalnız kiçilə bilər)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bəli                                                |
| `check:test-tla-order`            | `tests/unit` altında heç bir `node:test` faylı test qeydiyyatdan keçirmir, ən yüksək səviyyəli `await` ifadəsinə çatmır və sonra əlavə testlər qeydiyyatdan keçirmir (#18045; ratçet: `test-tla-order-allowlist.json` yalnız kiçilə bilər)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Bəli                                                |
| `check:agent-skills-sync`         | Yaradılmış agent-skills artefaktları mənbə kataloqu ilə uyğun gəlir (fərq yoxdur). Buraxılış rejimi hər bir bacarığı yoxlayır; xüsusiyyət PR-i (`pr` rejimi) yalnız yaradılmış mətnini dəyişdirdiyi bacarıqları yoxlayır — [Yaradılmış fayllar və törəmə bazalar](#generated-files-and-derived-baselines-written-at-release) bölməsinə baxın                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | Provayder loqoları/aktivləri qeydə alınmış mənşə məlumatı qeydini ehtiva edir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lint:json`                       | JSON konfiqurasiya faylları təhlil edilir və repozitoriyanın lint qaydalarına uyğun olduğu yoxlanılır                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `typecheck:core`                  | Xətasız TypeScript kompilyasiyası (yalnız tövsiyə xarakterli xəbərdarlıqlar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Bəli                                                |
| `typecheck:noimplicit:core`       | Ciddi `noImplicitAny` — gələcəyə yönəlib; əvvəlcədən mövcud olan bir çox çağırış nöqtəsi hələ də annotasiyalara ehtiyac duyur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **Məsləhət xarakterli** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, `src/app/(dashboard)/**` ilə məhdudlaşdırılıb (#7033) — `typecheck:core`-un seçilmiş 27 fayllıq icazə siyahısına heç bir dashboard TSX faylı daxil deyil və `next build` də heç vaxt tip yoxlaması aparmır (`next.config.mjs` `ignoreBuildErrors: true` təyin edir); buna görə də oradakı yetim identifikator reqressiyaları (#6625/#6909) CI üçün görünməz idi. Dondurulmuş, fayl və TS kodu üzrə say bazası ilə müqayisə edir (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` ilə eyni köhnəlmiş məcburetmə nümunəsi) — yalnız bazada göstərilən saydan artıq YENİ xətalar qapını uğursuz edir; əvvəlcədən mövcud olan xəta düzəldildikdə `--update` ilə göstəricini aşağı salın.                                                                                                                                                                                                                                                                                                           | Bəli                                                |
| `check:build-typecheck`           | `tsconfig.build.json` üzərindən bütün tətbiqin istehsal tip yoxlaması (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`); `typecheck:core`-un 27 fayllıq icazə siyahısı və dashboard qapısı bunu əhatə etmir. `config/quality/build-typecheck-baseline.json` ilə müqayisə edir; yeni və ya artırılmış fayl üzrə kod sayı uğursuzluğa səbəb olur, azalmış say isə göstəricini aşağı salmağınızı istəyir. `--update`, icra zamanı yeni və ya artırılmış cütlük olduqda, `--force-regressions` ötürülməyincə imtina edir və yeni susdurulmuş fayl olduqda `--force-nocheck` ötürülməyincə imtina edir; buna görə bazanı yaşıl nəticə əldə etmək üçün genişləndirmək və daimi susdurma vermək qəsdən görülən iki ayrı addımdır. Sadə `--force` rədd edilir. Həmçinin build əhatə dairəsində `@ts-nocheck` istifadəsini `config/quality/ts-nocheck-baseline.json` ilə müqayisə edərək yoxlayır, çünki bundan istifadə edən fayl heç bir diaqnostika bildirmir və əks halda bütün qapılar üçün görünməz qalardı. | Bəli                                                |

#### İki tip yoxlama proqramı fərqli cavab verir

`typecheck:core` və `check:build-typecheck` müxtəlif seçimlərlə fərqli proqramları
kompilyasiya edir və eyni fayl birində təmiz, digərində isə xətalarla dolu ola bilər.

`tsconfig.build.json` `"strict": false` təyin edir, buna görə də `noImplicitAny`
söndürülüb. Əsas konfiqurasiya daha sərt seçimlərlə seçilmiş 27 fayllıq icazə
siyahısını kompilyasiya edir və hər bir girişin import qrafını izləyir; buna görə də
build proqramında heç vaxt görünməyən fayllar burada yenə də yoxlanılır.

Faylın tipləndirilib-tipləndirilmədiyini qiymətləndirərkən nəticə əhəmiyyətlidir: **`check:build-typecheck` altında sıfır diaqnostika sıfır demək deyil**. 26 fayldan
`@ts-nocheck` çıxarıldıqda onların 23-ü build proqramında təmiz göründü; həmin
fayllardan on altısı sərt proqramda təxminən 120 implicit-any xətası üzə çıxardı.
Faylı təmiz hesab etməzdən əvvəl hər ikisini yoxlayın.

### Job: `quality-gate`

`lint`-dən sonra icra olunur (lint job-un ESLint hesabatını oxuyur), unit shard-ları və
`test-coverage` ilə paralel işləyir: coverage-ın tamamlanmasını gözləmir.
Uğursuzluq halında merge-i bloklayır.

| Script                       | Təsdiqləyir                                                                                                                                                                                           | Bloklayır                      |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `quality:collect`            | `quality-metrics.json` yaradır (lint tapşırığının hesabatından ESLint xəbərdarlıq/xəta sayları, OpenAPI və i18n UI əhatəliliyi; bu tapşırıqda əhatəlilik hesabatı yoxdur)                             | Bəli (`ratchet`-in upstream-i) |
| `quality:ratchet`            | `quality-baseline.json` daxilindəki `coverage.*` istisna olmaqla hər bir metrikdə geriləmə baş verməyib (`--allow-missing --except coverage.`; ESLint xəbərdarlıqları ≤ baseline)                     | Bəli                           |
| `check:duplication`          | Kod təkrarı (`jscpd@4`) `quality-baseline.json` daxilindəki baseline-ı keçmir                                                                                                                         | Bəli                           |
| `check:complexity`           | Fayl səviyyəsində siklomatik mürəkkəblik limiti keçmir (əsas ESLint `complexity` + `max-lines-per-function`)                                                                                          | Bəli                           |
| `check:cognitive-complexity` | Koqnitiv mürəkkəblik `ratchet`-i (`eslint-plugin-sonarjs`) — ayrıca ESLint keçidi; CI hər ikisini vahid `check:complexity-ratchets` addımı kimi birləşdirərək işlədir                                 | Bəli                           |
| `check:dead-code`            | İstifadə olunmayan ixracların / faylların `ratchet`-i (knip) baseline ilə müqayisədə geriləmir                                                                                                        | Bəli                           |
| `check:compression-budget`   | Sıxılma benchmark büdcəsi — hər mühərrik üzrə token qənaəti minimumları geriləməməlidir                                                                                                               | Bəli                           |
| `check:type-coverage`        | Tip təyin olunmuş faiz üzrə `ratchet` (`type-coverage`) geriləmir; əsasən `typecheck:noimplicit:core`-u əvəz edir                                                                                     | Bəli                           |
| `check:codeql-ratchet`       | Açıq CodeQL xəbərdarlıqlarının sayı geriləmir (`gh api` vasitəsilə oxuyur; token olmadan problemsiz ötürülür) — yenilənmə tezliyi və əl ilə işə salma: aşağıdakı "CodeQL `ratchet`-i" bölməsinə baxın | Bəli                           |
| `check:type-scale-ratchet`   | Kit tip miqyası: yalnız `src/` daxilində 12 px-dən kiçik ölçülər və `font-bold` yalnız azalır (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook-da da tətbiq olunur                    | Bəli                           |

#### Əhatəlilik `test-coverage` daxilində `ratchet`-dən keçir

`quality-baseline.json` faylındakı `coverage.*` metrikləri `quality-gate` daxilində qiymətləndirilmir. `test-coverage` tapşırığı ("Coverage") hesabatı yaradan addımdan (`coverage/coverage-summary.json`) dərhal sonra onları özü qiymətləndirir:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` adı prefikslə başlayan metrikləri saxlayır, `--except <prefix>` isə bütün digər metrikləri saxlayır (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.` ilə kollektor yalnız əhatəlilik xülasəsini oxuyur və başqa heç nə oxumur: nə ESLint gəzintisi, nə də lint artefaktı; buna görə `test-coverage` `lint`-dən asılı deyil.
- `test-coverage` daxilindəki icra sərtdir: burada `--allow-missing` yoxdur, buna görə hesabatın daşımadığı baseline-dakı `coverage.*` metriyi tapşırığın uğursuz olmasına səbəb olur. Heç bir baseline metriyini seçməyən filtr (prefiksdə yazı xətası) sıfır metriklərlə uğurla tamamlanmaq əvəzinə 2 kodu ilə çıxır.
- Baseline-dakı hər bir metrik iki tapşırıqdan tam olaraq biri tərəfindən qiymətləndirilir; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline-ı və `ci.yml` faylını oxuyur, iki dilimin üst-üstə düşməsi və ya hər hansı metriyi kənarda qoyması halında uğursuz olur.

Bölünmənin səbəbi: `quality-gate` əvvəllər yalnız əhatəlilik xülasəsini oxumaq üçün `test-coverage`-nin tamamlanmasını gözləyirdi; bu isə bütün tapşırığı CI kritik yolunun sonuna keçirirdi və onun `--allow-missing` parametri mövcud olmayan əhatəlilik hesabatını buraxılmış əhatəlilik `ratchet`-inə çevirirdi. Deterministik `ratchet`-lər indi unit fraqmentlərində və ya əhatəlilik tapşırığında nə baş verməsindən asılı olmayaraq işləyir. Əhatəlilikdə geriləmə `test-coverage` tapşırığının ("Coverage") uğursuz olmasına səbəb olur, artıq "Quality Ratchet" tapşırığının yox.

#### Unit əhatəliliyi: fraqmentlər üzrə birləşdirilir

Hər `test-unit` fraqmenti öz xam V8 əhatəliliyini birləşdirir, `test-coverage` isə nəticəni müəyyən edən hesabatda 16 nəticəni birləşdirir. Hər hadisədə (pull request, push, omni-queue namizədi, `merge_group`, dispatch):

- hər fraqment suite-i xam V8 əhatəliliyi ilə işlədir, onu möhürləyir (`prepare-v8-coverage.mjs pack`), möhürlənmiş artefaktı bir qismən aqreqatda birləşdirir (`prepare-v8-coverage.mjs merge-shard`; admission, verification və fold üçün `prepare` tərəfindən istifadə olunan qaydalarla) və onu `coverage-partial-<attempt>-<shard>` kimi yükləyir. Qismən nəticə birləşdirildiyi möhürlənmiş xam manifesti (`pack-manifest.json`, bayt-bayat) daşıyır. Uğurlu fraqment başqa heç nə yükləmir; uğursuz fraqment isə xam fayllarını `failed-unit-coverage-<attempt>-<shard>` kimi yenə də yükləyir;
- `test-coverage` hər fraqment üçün istehsalçını `select-v8-coverage.mjs <receipt> 16 partial` ilə seçir (fraqmentin son cəhdi, uğurlu, paketləmə, birləşdirmə və yükləmə addımları tamamlanmış halda: xam artefaktların izlədiyi qayda, öz receipt siyasəti `v8-shard-partial-provenance-v1` əsasında), həmin 16 qismən nəticəni artefakt ID-si ilə endirir, onları birləşdirir (`prepare-v8-coverage.mjs combine`) və yuxarıdakı hədlər və əhatəlilik `ratchet`-i ilə c8 hesabatını yaradır.

Qapalı rejimdə uğursuz olur. `combine`, partial çatışmadıqda, başqa cəhdə, işə və ya namizədə aid olduqda, dəyişdirildikdə (onun paketlənmiş və ya xam heşi dəyişdikdə), partial adı altında xam artefakt olduqda, receipt-in seçdiyi partial olmadıqda, digərlərindən fərqli checkout kökü altında birləşdirildikdə və ya daşıdığı möhürlənmiş manifestdən başqa xam girişləri, baytları və ya namizəd mənbələrini göstərdikdə, c8 işə düşməzdən əvvəl işi dayandırır. `prepare` və `merge-shard` xam artefakt adı altında partial-ı qəbul etmir və gözlənilən hər shard instrumentasiya edilmiş coverage gətirməlidir. Möhürlənmiş manifestlə yoxlama deklarativdir: partial-ın və onun daşıdığı manifestin bir-birinə uyğun olduğunu sübut edir, partial-ın həmin xam fayllardan yığıldığını yox; buna görə uyğun manifestlə yenidən saxtalaşdırılıb möhürlənmiş partial, əvvəllər saxta xam artefaktın keçdiyi kimi, keçir. `tests/unit/build/v8-shard-partials.test.mjs` və
`tests/unit/build/v8-partial-selection.test.mjs` bu imtinaları sabitləyir;
`tests/unit/build/ci-coverage-per-shard.test.mjs` iş axınını sabitləyir və onun addımlarını başdan sona icra edir.

Real işlərdə ölçülüb (46251359087 və 46277472990): raw artefaktın ölçüsü 2.6–2.8 GB olduğu halda partial 25–29 MB tutur. Shard 40–70 saniyə daha uzun işləyir: `merge-shard` 55–90 saniyə çəkir, onun əvəz etdiyi xam yükləmə isə 15–26 saniyə çəkirdi. Birləşdirmə daxil olmaqla ölçülən ən yavaş shard 27.8 dəqiqə çəkdi; bu, hər hadisədə `test-unit` üçün 35 dəqiqəlik limitdən təxminən 7 dəqiqə azdır. Birləşdirmə addımının iki limiti var, buna görə ilişib qalmış birləşdirmə addımı uğursuz edir və shard yenə də öz xam fayllarını saxlayır: əmr işin shell-i daxilində `timeout --kill-after=30s 300` altında işləyir, addımın 6 dəqiqəlik `timeout-minutes` limiti isə runner agentinin ehtiyat limiti olaraq qalır. Shard 3 namizəd b156 üçün ilişib qalanda agentin limiti işə düşmədi (iş 142010779551, 30 dəqiqə sonra iş limitinə çatanda ləğv edildi). Onun heap-i hər V8 izolyatı üçün 2048 MB-dır: əsas axın və ən çoxu 4 yoxlama axını runner-in 16 GB yaddaşının daxilində qalır, halbuki hər biri üçün 8192 MB ayrılması 40 GB tələb edərdi. Vaxt `test-coverage` mərhələsində geri qazanılır: artıq xam artefaktları yükləmir (126–259 saniyə; 21.8 GB əvəzinə 211 MB partial), əvvəlcə runner diskini boşaltmır (52–147 saniyə; hostinq runner-ində bu addım başlamazdan əvvəl 87 GB boş yer var idi) və artıq xam birləşdirməni icra etmir; bu birləşdirmə Merge + hesabat + gate mərhələsinin 711–764 saniyə çəkməsinə səbəb olurdu; `combine` isə 26–29 saniyə çəkdi.

**Rəqəmlərdə bir dəyişiklik.** Shard üzrə birləşdirmə hər funksiyanın hər ofsetində icra sayına görə bütün xam girişlərin tam birləşdirməsi ilə uyğun gəlir (həmin işdə 87,079 funksiya müqayisə edilib və heç birində fərqli say olmayıb), həmçinin eyni qalan statement, sətir və funksiyalara görə də uyğundur. O, bitişik diapazonların necə iç-içə yerləşdirilməsi baxımından uyğun gəlmir: birləşdirmə kitabxanası hər addımda eyni saya malik bitişik diapazonları birləşdirir, buna görə iç-içəliyin quruluşu nümunələrin qarşılaşdığı ardıcıllıqdan asılı olur və c8 hər diapazon üçün bir branch hesablayır. Həmin işdə shard üzrə birləşdirmə 1,360 daha çox əhatə olunmuş branch və ümumilikdə 1,359 daha çox branch saydı: 84.86% 84.93%-ə çevrildi (+0.07 bənd). Bu, səs-küy deyil, metodda birdəfəlik dəyişiklikdir: tam birləşdirməyə eyni girişlərin yenidən sıralanması 159 xam fayldan ibarət nümunədə 10,838 branch içərisində branch sayını ən çoxu 5 dəyişdi. Coverage ratchet buna görə dəyişmir: `coverage.branches` (baseline 65.08, istiqamət yuxarı) yalnız azalma zamanı uğursuz olur və `_policy.requireTighten` `false` olduğu üçün (velocity mərhələsində) `--require-tighten` məsləhət xarakterlidir. Baseline release tərəfindən yenidən ölçülür, bu dəyişiklik tərəfindən deyil.

**Keçidə necə qərar verildi.** Keçidə qədər shard üzrə birləşdirmə pull request-lərdə tam birləşdirmənin yanında shadow rejimində işləyirdi və `scripts/ci/compare-v8-coverage-shadow.mjs` ikisini müqayisə edirdi (`coverage-shadow-compare` artefaktı 14 gün saxlanılırdı). Onun `acceptable` nəticəsi həmçinin branch cəmlərinin ölçülmüş ardıcıllıq səs-küyü daxilində (istinadın 0.05%-i) qalmasını tələb edirdi; yuxarıda göstərilən iç-içəlik fərqi isə bunu quruluş etibarilə aşır. Buna görə keçid meyarı `equivalent`-dir: eyni girişlər, skriptlər, funksiyalar və source map-lər, hər ofsetdə eyni say, statement, sətir və funksiyalarda eynilik. Tam birləşdirmə
(`prepare`; `select-v8-coverage.mjs` heç bir kind göstərilmədikdə hələ də buna xidmət edir) və müqayisə lokal istifadə üçün saxlanılır: eyni möhürlənmiş xam artefaktları hər iki üsulla birləşdirin və müqayisə edin.

**Məlum məhdudiyyət.** Partial heç bir transform sübutu daşımır, buna görə `combine` bir mənbənin bir shard-dakı düzülüşünü digərinə proyeksiya edə bilmir: o, müxtəlif checkout kökləri altında birləşdirilmiş partial-ları əvvəlcədən rədd edir (`partial-checkout-roots-differ`). Hostinq runner-ləri bir yol altında checkout edir, buna görə oradakı shard-lar heç vaxt fərqlənmir. Pull request-in test shard-larını self-hosted slot-lara göndərən repository dəyişəni (2026-10-28 tarixindən söndürülüb) onları müxtəlif yollar altında işlədir: aktiv edildikdə, belə hər pull request-in Coverage işi partial-lar bu sübutu daşıyana qədər həmin imtina ilə uğursuz olur (`docs/ops/RUNNER_BOX.md`).

İcra saylarını dəyişdirdiyi məlum olan bir hal var: blok təfərrüatı olmayan və say daşıyan funksiya səviyyəli nümunə. V8 blok təfərrüatı olmayan funksiyaları yalnız heç vaxt işləmədikdə bildirir və 171 min real funksiya nümunəsində say daşıyan heç bir nümunə görünməyib; inkremental birləşdirmə belə ilk iki nümunənin sayını saxlayardı, buna görə nəticə hansı nümunələrin əvvəl qarşılaşmasından asılı olardı.

### İş: `quality-extended`

İş səviyyəsində `continue-on-error` olmayan qarışıq işdir: `--ratchet` ötürən addım `quality-baseline.json` ilə müqayisədə ölçülmüş geriləmə olduqda işi uğursuz edir. Yalnız `check:circular-deps` və skanerin quraşdırılması addımı məsləhət xarakterlidir (addım səviyyəsində `continue-on-error: true`). Xarici skanerlər `gh release download` vasitəsilə quraşdırılır; gitleaks olmadıqda `check:secrets` özünü keçirir (exit 0), `check:vuln-ratchet`, `check:workflows` və `check:openapi-breaking` isə ölçmə olmadıqda qapalı rejimdə uğursuz olur.

| Skript                   | Yoxlayır                                                                                                                                                                                                                                             | Bloklama                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `check:circular-deps`    | Dairəvi asılılıqlar yoxdur (dpdm)                                                                                                                                                                                                                    | **Məsləhət xarakterli**                               |
| `check:bundle-size`      | Bundle ölçüsü limiti aşmır; ölçülə bilməyən ölçü də uğursuz nəticə verir                                                                                                                                                                             | **--ratchet ilə bloklayıcı**                          |
| `check:secrets`          | Məxfi məlumatların skan edilməsi (gitleaks) — binar fayl yoxdursa buraxılır                                                                                                                                                                          | **--ratchet ilə bloklayıcı**                          |
| `check:vuln-ratchet`     | Asılılıqlardakı boşluqlar (osv-scanner) pisləşmir — ölçülməyibsə, `--ratchet` INCOMPLETE kimi uğursuz olur (çıxış kodu 2)                                                                                                                            | **--ratchet ilə bloklayıcı**                          |
| `check:workflows`        | Workflow lint yoxlaması (actionlint + zizmor); skanerlər çatışmırsa/xarabdırsa, hesabatlar yanlışdırsa və ya ratchet bazası yoxdursa, nəticə INCOMPLETE olur. Etibarlı tapıntılar seçilmiş strict/advisory/ratchet siyasətinə uyğun qiymətləndirilir | İcra tələb olunur; CI-də zizmor ratchet bloklayıcıdır |
| `check:openapi-breaking` | Bərkidilmiş event commit-lərinə əsasən ictimai API müqaviləsi (PR merge-base, push-dan əvvəlki commit, merge-group bazası; planlaşdırılmış/manual checkout zamanı ilk valideyn); tələb olunan ölçmə yoxlaması qapalı şəkildə uğursuz olur            | **--ratchet ilə bloklayıcı**                          |

### Tapşırıq: `docs-sync-strict`

Qəbul edilmiş PR-lərdə `main` və ya `release/**` üçün sənəd və ya kod dəyişiklikləri olduqda icra edilir. Uğursuzluq halında merge-i bloklayır.
`quality.yml` faylındakı `docs-gates` tapşırığı da həmin dəyişikliklər üçün `check:docs-all` yoxlamasını icra edir.

| Skript                         | Yoxlayır                                                                                                                                                                                                               | Bloklama                         |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:docs-all`               | Aşağıdakı 6 alt yoxlamanı ardıcıl icra edən meta-yoxlama                                                                                                                                                               | Bəli                             |
| ↳ `check:docs-sync`            | CHANGELOG və OpenAPI versiyalarının uyğunluğu, PR kök kataloqu dəyişdirəndə ciddi `llm.txt` güzgüləri və buraxılış rejimində tam güzgü yoxlamaları                                                                     | Bəli                             |
| ↳ `check:docs-counts`          | Prosadakı saylar (provayderlərin sayı, miqrasiya sayı və s.). İki rejim var: xüsusiyyət PR-lərində `pr`, digər hallarda `release` — aşağıdakı “Törədilmiş dəyərlər” bölməsinə baxın                                    | Bəli                             |
| ↳ `check:env-doc-sync`         | `.env.example` faylındakı hər mühit dəyişəni sənədlər cədvəlində sənədləşdirilib və əksinə                                                                                                                             | Bəli                             |
| ↳ `check:deprecated-versions`  | Açıq şəkildə OmniRoute-a aid edilən versiyaları (3.6.x və daha əvvəllər) işarələyir. Tarixləri nəzərə almır.                                                                                                           | Yalnız `--strict` ilə            |
| ↳ `check:doc-links`            | Sənədlərdəki daxili markdown keçidləri real fayllara (`[text]`/`(path)` forması) yönəlir                                                                                                                               | Bəli                             |
| ↳ `check:fabricated-docs`      | Sənədlərdə göstərilən marşrutlar, mühit dəyişənləri, CLI əmrləri, hook adları və fayl yolları kod bazasında mövcuddur. `--strict` vasitəsilə sərt yoxlama tətbiq edilir; parametr olmadan yumşaq uğursuzluq baş verir. | CI-də `--strict` vasitəsilə bəli |
| `check:cli-i18n`               | CLI `t()` açarları `bin/cli/locales/en.json` faylında mövcuddur (hər iki rejimdə); pt-BR / zh-CN / zh-TW uyğunluğu yalnız buraxılış rejimində `en.json` ilə yoxlanılır                                                 | Bəli                             |
| `check:openapi-coverage`       | OpenAPI spesifikasiyası real marşrutların ən azı ratchet ilə müəyyən edilmiş həddini əhatə edir                                                                                                                        | Bəli                             |
| `check:openapi-security-tiers` | `openapi.yaml` faylındakı təhlükəsizlik səviyyəsi annotasiyaları `routeGuard.ts` təsnifatları ilə uyğundur                                                                                                             | **Məsləhət xarakterli**          |
| `check:openapi-routes`         | `openapi.yaml` faylındakı hər yol real `route.ts` faylına uyğun gəlir (hallüsinasiyaya qarşı yoxlama)                                                                                                                  | Bəli                             |
| `check:docs-symbols`           | `docs/**/*.md` fayllarındakı hər `/api/...` istinadı real `route.ts` faylına uyğun gəlir (hallüsinasiyaya qarşı yoxlama)                                                                                               | Bəli                             |
| `i18n translation drift`       | `.i18n-state.json` ilə müqayisədə `docs/i18n/**` güzgüləri — PR-lərdə məsləhət xarakterlidir (güzgülər tərcümə dalğası tərəfindən yenilənir), push və gecə icralarında sərtdir                                         | PR-lərdə **məsləhət xarakterli** |

#### Tərcümə güzgüləri törədilmiş fayllardır (PR rejimi və buraxılış rejimi)

Tərcümə dalğası (`docs/i18n-*` / `chore/i18n-*`, o cümlədən planlaşdırılmış
`i18n-mirror-refresh.yml`) və buraxılış yeniləməsi tərcümə edilmiş güzgüləri və `.i18n-state.json` faylını yenidən yazır.
Kök `llm.txt` faylını dəyişən xüsusiyyət PR-ları onun mexaniki nüsxələrini də commit edir. Güzgü qapıları rejimlərini
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, daha sonra isə Actions hadisəsi ardıcıllığı ilə
`scripts/check/lib/gateMode.mjs` vasitəsilə müəyyən edir. Lokal icralar standart olaraq `release` rejimindən istifadə edir.

- `check:docs-sync` hər yoxlamanı release rejimində icra edir. PR rejimi package.json/OpenAPI
  versiyalarını, kök CHANGELOG başlıqlarını və əvəzlənmiş sənədləri yoxlayır. `config/quality/derived-paths/*.json` faylında
  tərcümə müəllifi kimi elan edilmiş head budağı hər iki güzgü yoxlamasını sərt şəkildə icra edir. `llm.txt` və ya onun nüsxələrini
  redaktə edən PR sərt `llm.txt` yoxlamasını, tərcümə edilmiş CHANGELOG güzgülərini redaktə edən PR isə sərt CHANGELOG yoxlamasını işə salır. Hər iki sənəd işi fərqi hesablamaq üçün Actions PR merge commit-in ilk valideynindən istifadə edir. PR kök `llm.txt` faylını dəyişəndə
  `node scripts/i18n/sync-llm-mirrors.mjs` əmrini işə salın və onun çıxışını kök dəyişikliklə birlikdə commit edin. Digər PR-lar üçün uyğunluq yoxlaması hər güzgü mövcud olduqda irsi
  `llm.txt` fərqinə yol verir, onun `---` ayırıcısını saxlayır və ya kök mətnini, ya da güzgülərin əksəriyyətinin paylaşdığı mətni daşıyır.
- `check:pr-derived-paths` commit edilmiş nüsxələr baza versiyalarından köçürənin çıxışına, o cümlədən locale başlıqlarına uyğun gəldikdə, kök `llm.txt` dəyişiklikləri ilə yanaşı bu mexaniki nüsxələrə icazə verir. Digər tərcümələr mövcud törəmə-ailə qaydalarına tabedir.
- Pre-commit hook `check-docs-sync.mjs --mode=pr` əmrini işə salır, çünki adi lokal icra release rejimini standart götürür; bu rejimdə bazadan irsi qalmış köhnə güzgü tərcümə dalğası işə düşənədək sonrakı hər commit-i bloklayar. Eyni qayda Husky hook-u tərəfindən işə salınan istənilən rejimdən xəbərdar qapıya da tətbiq olunur: hook `--mode=pr` ötürür, release-rejimli icralar isə sərt nəticəni təmin edir.
- Güzgü məzmunu üzrə unit testləri (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release rejimi hər locale-i təsdiqləyir. PR rejimi yalnız `.i18n-state.json`-a əsasən
  İngilis mənbə ilə aktual olan güzgüləri təsdiqləyir (bütün fayl heşi və ya testin sabitlədiyi bölmənin qeydə alınmış
  bölmə heşi) və köhnə olanları səbəb göstərməklə ötürür. `target_hash` mənşə yoxlamaları hər iki rejimdə bütün locale-lər üçün icra olunur. Aktualıq hər `## `
  bölməsi üzrə müəyyən edilir, `run-translation.mjs` vahidi heşləyir; uzun bölmə (bu faylın qapı inventarı onun təxminən yarısını təşkil edir)
  həmin bölmədəki istənilən düzəlişin bu güzgüləri köhnəltməsi deməkdir və növbəti dalğaya qədər onların PR-rejimli təsdiqləri ötürülür. İngilis mənbədə artıq olmayan lövbər bütün fayl üzrə müqayisəyə qayıdır.
- `i18n translation drift` — PR-larda məsləhət xarakterlidir, push, gecəlik icra və buraxılış kəsimi zamanı isə sərtdir; beləliklə köhnə güzgü buraxılışa daxil ola bilmir.

`scripts/i18n/sync-llm-mirrors.mjs` (`--dry-run` ilə yanaşı `syncLlmMirrors()` kimi də ixrac olunur)
mənbəyini dəyişən PR-da `llm.txt` güzgülərini yenidən yazır. Buraxılış yeniləməsi, tərcümə dalğası və planlaşdırılmış `i18n-mirror-refresh.yml` də onu işə salır. Planlaşdırılmış yeniləmə dry run ilə irsi qalmış fərqi aşkarlayır və `check:docs-all`-dan əvvəl nüsxələri sinxronlaşdırır.

`docs/diagrams/` altındakı on iki README SVG-si yaradılır (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` onların hamısını yenidən yaradır). Hər birinin bayt müqayisəli unit testi
(`tests/unit/docs/readme-*-svg.test.ts`, `test-unit` işi) release rejimində commit edilmiş fayl köhnə olduqda uğursuz olur; PR-da isə `check:generated-artifacts` PR-ın redaktə etdiyi SVG-ni qiymətləndirir, bazanın fərqi isə buraxılış yeniləməsinə həvalə olunur ([Yaradılmış fayllar və buraxılış zamanı yazılan törəmə bazalar](#generated-files-and-derived-baselines-written-at-release)) — `check:docs-counts` isə kanonik rəqəmləri onların `<text>` qovşaqlarından oxuyur; buna görə konturlaşdırma addımı hər konturlaşdırılmış sətri faylda görünməz `<text>` kimi saxlayır. SVG kanonik-rəqəmlər yoxlaması `SVG_DIAGRAM_FILES` daxilində sadalanan faylları oxuyur (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, həmçinin `public/images/tier-flow-dark.svg` və `tier-flow-light.svg`;
free-forever, kataloq qeydi, recurring-pool və scoring-factors iddiaları da
`promise-pillars.svg`, `free-tier-budget.svg` və `strategies-grid.svg` fayllarını oxuyur. Bu
generator-ların çəkdiyi saylar (provayderlərin ümumi sayı, MCP alətləri, marşrutlaşdırma strategiyaları, free-forever provayderləri, …)
`docs/reference/derived-facts.json` faktlar snapshot-ından `scripts/docs/readmeFacts.mjs` vasitəsilə gəlir,
sabitlərdən deyil; buna görə istənilən budaqda diaqramın yenidən yaradılması commit edilmiş faylı təkrar istehsal edir.
`free-tier-budget.svg` sətirlərini də eyni snapshot-dan (`code.freeTierBudget`, facts probe-un qeydə aldığı kataloq xülasəsi) çəkir, buna görə
`FREE_MODEL_BUDGETS` dəyişiklikləri CI-ni qırmaq əvəzinə növbəti yeniləmə zamanı karta çatır.

### Törəmə dəyərlər: `pr` və `release` qapı rejimləri

Xüsusiyyət PR-ı bazasının vəziyyətindən asılı olan dəyəri heç vaxt yazmır: provayder, miqrasiya,
MCP aləti və strategiya sayları, README SVG rəqəmləri, facts snapshot-ı. Onların hamısını bir addım yenidən hesablayır:
buraxılış və gecəlik törəmə-yeniləmə PR-ı tərəfindən işə salınan `npm run release:refresh-derived`. Buna görə **buraxılışlar arasında baza qəsdən canlı koddan geridə qalır** və canlı kodla müqayisə aparan qapı və ya test, başqa bir PR provayder əlavə etdikdən sonra hər PR-da qırmızı nəticə verərdi. Buna görə törəmə dəyərləri qiymətləndirən qapılar `scripts/check/lib/gateMode.mjs` tərəfindən (ilk uyğunluq üstün tutulur) müəyyən edilən iki rejimdən birində işləyir:

1. Komanda sətrində `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` mühit dəyişəni (`pr` və ya `release`);
3. GitHub Actions hadisəsindən avtomatik olaraq: head-i `release/v*` olmayan `pull_request`,
   `merge_group` və ya `omni-queue/**` üzərinə push → `pr`; qalan hər şey (push, schedule,
   dispatch, buraxılış PR-ı `release/v* → main`, istənilən lokal icra) → `release`.

Hər rejimdə `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) nə zaman uğursuz olur:

| Rejim     | Uğursuz olur                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Canlı faktlar tələb olunur |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Bütün yoxlamalar üçün ağacdan toplanmış faktlarla ciddi bərabərlik yoxlanılır (qapının həmişəki davranışı): köhnəlmiş say, versiya, əhatə dairəsi həddi və ya SVG nömrəsi STRICT uyğunsuzluqdur                                                                                                                                                                                                                                                               | Bəli                       |
| `pr`      | Yalnız dəyişikliyin özünə aid olanlar eyni iddia çıxarıcıları ilə PR bazasına müqayisə edilir: (1) həmin yoxlama və fayl üzrə bazada mövcud olmayan idarə olunan dəyər ("PR idarə olunan nömrəni redaktə edib — sətri baza mətninə qaytarın"); (2) bazanın daşıdığı, lakin head-in itirdiyi tələb olunan iddia. Fakt tələb etməyən məzmun invariantları release rejimindəki kimi icra olunur; yalnız release üçün olan yoxlamalar siyahıya alınır və ötürülür | Xeyr                       |

Agent-təlimat fayllarında heç bir törəmə say yoxdur: `AGENTS.md`, `llm.txt` (və onun
`docs/i18n/*/llm.txt` nüsxələri), bs `AGENTS.md` fork-u, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` və bütün `skills/*/SKILL.md`
mənbəyə (məsələn, `src/shared/constants/routingStrategies.ts` daxilindəki
`ROUTING_STRATEGY_VALUES`) və bunun əvəzinə `npm run facts` əmrinə istinad edir. “Törəmə saylar yoxdur (agent-təlimat faylı …)” invariantı hər iki rejimdə burada say aşkar etdikdə uğursuz olur (provayderlər, miqrasiyalar, MCP alətləri və əhatə dairələri, marşrutlaşdırma strategiyaları, qiymətləndirmə amilləri, rejim paketləri), buna görə release yeniləməsi heç vaxt təlimat faylını yenidən yazmalı olmur.

`pr` rejimində yazıçı budaqları idarə olunan dəyərləri dəyişə bilər: `chore/derived-*`
(gecə yeniləmə PR-ı), `release/v*` və tərcümə dalğaları `docs/i18n-*` və
`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Queue paketləri
(`merge_group`, Mergify qaralamaları, `omni-queue/**`) yenidən qiymətləndirilmir: onlar qapının
artıq ayrı-ayrılıqda qiymətləndirdiyi PR-ları cəmləyir.

Çıxış kodları: `0` təmiz · `1` STRICT uyğunsuzluq (`--strict` ilə yumşaq uyğunsuzluq da daxil olmaqla) və ya idarə olunan dəyər pozuntusu · `2` infrastruktur — kod faktlarını toplamaq mümkün olmadı (`tsx` probe-u uğursuz oldu və ya vaxtı bitdi; timeout `OMNIROUTE_FACTS_TIMEOUT_MS`, standart olaraq 600000 ms-dir) və ya CI-də PR diff bazası həll edilə bilmədi. Çıxış kodu 2 heç vaxt sənədləşmə uyğunsuzluğu deyil: işi yenidən başladın və ya mühiti düzəldin.

Hər rejimin işlədiyi yerlər:

| Harada                                                                                                                 | Rejim                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Funksiya PR-ı — `ci.yml` işində `docs-sync-strict`, `quality.yml` addımı "Docs accuracy"                               | `pr` (avtomatik); iş bazanı `BASE_SHA` kimi ötürür və `fetch-depth: 2` ilə checkout edir                                                                                                                                 |
| `merge_group`, `omni-queue/**` namizədləri, merge train-in tam yoxlama siyahısı                                        | `pr`                                                                                                                                                                                                                     |
| Buraxılış PR-ı (`release/v* → main`), push-lar, planlaşdırılmış və əl ilə başladılan icralar                           | `release`                                                                                                                                                                                                                |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                           | HARD elementləri `OMNIROUTE_GATE_MODE=pr` ilə icra olunur ("bazada problem yaranıbmı?"); DRIFT elementi `derived-refresh` `npm run release:refresh-derived -- --check` icra edir (sərt görünüş, heç vaxt base-red açmır) |
| Release (`/generate-release` mərhələləri 0a və 1; skill bağlantısı ayrıca sahib tərəfindən təsdiqlənmiş dəyişiklikdir) | `npm run release:refresh-derived` törəmə faylları yazır; buraxılış PR-ının öz yoxlamaları daha sonra `release` rejimində icra olunur                                                                                     |
| `nightly-derived-refresh.yml` (gündəlik, ən yüksək `release/vX.Y.Z`, release-freeze zamanı buraxılır)                  | `npm run release:refresh-derived -- --profile=nightly`; fərq olduqda `chore/derived-refresh` mənbə budağından YALNIZ BİR PR açıq saxlayır; heç vaxt birləşdirmir                                                         |

Arxasındakı əmrlər:

- `npm run facts` hər bir törəmə rəqəmi JSON kimi çap edir (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` bir dəyəri çap edir, `--snapshot` canlı ağac əvəzinə commit edilmiş snapshot-u oxuyur. Faktlar toplana bilmədikdə çıxış kodu 2 olur.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) törəmə faylları bir keçiddə, bu ardıcıllıqla yenidən hesablayır (`--only=` üçün addım identifikatorları): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate-in yenidən yazma planı sənədlərə tətbiq edilir, sonra onların `docs/i18n/`
  güzgülərinə ötürülür), `readme-diagrams`, `skills` (generasiya edilmiş `SKILL.md`), `e2e-timings` (ağac
  `syncE2eTimings` ilə təchiz olunana qədər buraxılır), `ui-keys` (`en.json`-dan silinmiş açarları təmizləyir və `--rewritten-since=<ref>` — standart olaraq `origin/main` — ilə son buraxılışdan bəri yenidən yazılmış ingilis dilli dəyərləri növbəyə qaytarır; dəyərlər mühitdə və ya `.env` faylında konfiqurasiya edilmiş backend tərəfindən (`OMNIROUTE_TRANSLATION_*`, yalnız həmin açarlar oxunur) və ya Google mühərriki ilə eyni icra zamanı tərcümə edilir. Backend olmadan heç vaxt `__MISSING__` markerləri yazmır: release profili uğursuz olur, nightly açarları buraxır, `--allow-untranslated` isə onları məqsədli şəkildə yazır), `llm-mirrors` və `verify-generated` (yazmadan sonra release rejimində `check:generated-artifacts` və `check:agent-skills-sync` keçməlidir; `--check` zamanı və `--only` bunları kənarda saxladıqda buraxılır; uğursuzluq çıxış kodunu 2 edir). `changelog` addımı seçimlidir (`--with-changelog`, yalnız release profili). `--profile=nightly`
  heç vaxt versiya iddiasına toxunmur. `-- --check` ilə heç nə yazmır və hər hansı faylın dəyişəcəyi və ya idarə olunan dəyərin əl ilə redaktə tələb etdiyi halda çıxış kodu 1 ilə başa çatır (hər ikisini siyahıya alır); infrastruktur xətası zamanı çıxış kodu 2 olur. `--json` nəticəni JSON kimi çap edir. `docker-pulls` addımı Docker Hub-da `diegosouzapw/omniroute` və `cheaperinference/omniroute` üçün yüklənmə saylarını cəmləyir və formatlanmış badge-i `docs/badges/docker-pulls.json` faylına yazır. Addım `--check` zamanı buraxılır və Docker Hub sorğusu uğursuz olduqda mövcud badge faylını olduğu kimi saxlayaraq yenilənməni davam etdirir.
- `docs/reference/derived-facts.json` son yenilənmənin istifadə etdiyi faktların snapshot-udur. Onu yalnız yenilənmə prosesi yazır. README SVG generatorları onu oxuyur və PR zamanı unit testləri commit edilmiş sənədləri və generasiya edilmiş faylları canlı kodla deyil, onunla müqayisə edir. Suite-in yeganə canlı müqayisəsi `tests/unit/check-docs-counts-sync.test.ts` daxilindəki "release refresh closes the cycle" yoxlamasıdır: canlı faktlarla yenilənmənin yenidən yazma planı yaddaşda tətbiq edildikdə, onun bildirmədiyi heç bir STRICT fərq qalmır və yenidən planlaşdırma heç nəyi dəyişmir.

Yerli olaraq təkrar etmək üçün (yerli icra standart olaraq `release` rejimindən istifadə edir):

```bash
npm run check:docs-counts                                       # release: strict, canlı faktlar
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # funksiya PR-ının qiymətləndirildiyi vəziyyət
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # buraxılışın yenidən yazacağı fayllar
```

Həll edilə bilən baza olmadıqda (`BASE_SHA`/`BASE_REF` yoxdur, yerli `origin/release/v<version>` yoxdur) yerli
`pr` icrası xəbərdarlıq çap edir və uğursuz olmaq əvəzinə fərqi buraxır.

### İş: `i18n-ui-coverage`

| Skript                            | Nəyi yoxlayır                                                                                                                                                                                        | Bloklayıcı                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n açar əhatəliliyi ≥ 65%-dir                                                                                                                                                                   | Bəli (hər iki rejimdə)            |
| `check:ui-icu`                    | Hər UI kataloqunun hər mesajı `IntlMessageFormat` ilə kompilyasiya olunur                                                                                                                            | Bəli (hər iki rejimdə)            |
| `check-ui-value-drift` (inline)   | Yenidən yazılmış ingilis **dəyəri** köhnə tərcümə saxlamır                                                                                                                                           | Bəli (yalnız buraxılış rejimində) |
| `check-new-key-coverage` (inline) | **Yeni** ingilis açarı hər lokalda tərcümə olunub — `__MISSING__:` markeri rədd edilir                                                                                                               | Bəli (yalnız buraxılış rejimində) |
| `check-key-completeness` (inline) | Hər UI kataloqu (və `--catalog=cli` ilə hər CLI kataloqu) öz `en.json` faylının açar dəstini tam olaraq daşıyır; `pr` rejimində PR-ın dəyişdirdiyi hər kataloq merge base-də özü ilə müqayisə edilir | Bəli (hər iki rejimdə)            |
| `check-translation-ratio`         | Lokal üzrə real tərcümə nisbəti (ingiliscə ilə eyni / placeholder / icazə siyahısından kənarda çatışmayan dəyərlər) `config/quality/i18n-translation-baseline.json` + slack həddini keçməməlidir     | Bəli (yalnız buraxılış rejimində) |

`fetch-depth: 0` tələb edir — dəyər-drift qapısı `en.json` faylını merge base ilə fərqləndirir.

**İki rejim (2026-11-13 tarixindən etibarən).** Funksional PR `en.json` faylına (və
`bin/cli/locales/en.json` faylına) açarlar əlavə edir və başqa heç bir lokal faylına toxunmur;
`check:pr-derived-paths` (`pr-test-policy` işi, `config/quality/derived-paths/translation.json`
ailəsi) bunu edən funksional PR-ı uğursuz hesab edir. Digər lokallar hər buraxılışda bir dəfə
`release:refresh-derived` tərəfindən tamamlanır; bu proses
`scripts/i18n/sync-ui-keys.mjs` daxilində `syncUiKeys()` çağırır (çatışmayan açarları əlavə edir,
silinmiş açarları təmizləyir, yenidən yazılmış ingilis mətnlərinin tərcümələrini
`rewrittenSinceRef` ilə işarələyir, tərcümə edir) və ya tərcümə dalğası vasitəsilə həyata keçirilir.
Qapılar rejimi `scripts/check/lib/gateMode.mjs` faylından oxuyur: `pr` rejimində (funksional PR-lar,
`merge_group`, `omni-queue/**`) yuxarıdakı buraxılış-rejimi qapıları `SKIP reason=pr-mode` yazır və
0 kodu ilə çıxır; `release` rejimində (buraxılış PR-ı, `main`-ə göndərişlər,
`workflow_dispatch`, lokal icralar) əvvəlki kimi sərt işləyir və buraxılış PR-ında fərqə həssas
olanlar `BASE_REF=origin/main` alır; beləliklə, dövr ərzində əlavə edilmiş və ya yenidən yazılmış
hər açarı qiymətləndirirlər. Funksional PR-ın nəticəsini lokalda `--mode=pr` ilə önizləyin.

`pr` rejimində hələ də lokal kataloqlarını dəyişdirən PR (tərcümə dalğası, buraxılış yeniləməsi,
yalnız tərcümə ilə bağlı düzəliş) ötürülmür: `check-key-completeness` dəyişdirdiyi hər kataloqu
merge base-dəki həmin kataloqla müqayisə edir (`scripts/i18n/lib/touched-catalogs.mjs`) və
kataloqun itirdiyi açar, `en.json` faylında olmayan açar, real tərcümənin `__MISSING__:`
markerinə və ya ingilis mətninə çevrilməsi, yaxud PR-ın toxunmadığı ingilis sətrinin
placeholder-larını/teqlərini artıq interpolasiya etməyən dəyər olduqda uğursuz olur. PR-da yeni
yaranan kataloq bütün `en.json` açar dəstini daşımalıdır. Bu, PR-ın toxunduğu kataloqlar üçün
nisbət və CLI-paritet qapılarının görəcəyi halları əhatə edir.

Lokal-paritet vahid testləri (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` vasitəsilə eyni rejimləri izləyir:
`pr` rejimində açar-pariteti təsdiqləmələrini ötürür və merge base-dən bəri ingiliscəsi dəyişmiş
açarların placeholder paritetini buraxılış yeniləməsinə həvalə edir (vahid test işinin dayaz
checkout-u onu oxuya bilmədikdə bütün açarlar). Bu köməkçi rejimdən asılı olaraq ötürməyə icazə
verilən **yeganə** mexanizmdir: `check:test-masking` `.skip(` və `{ skip: true }` ifadələrini
sayır, lakin onun qaytardığı hesablanmış `{ skip: "<reason>" }` ifadəsini saymır; buna görə
`tests/unit/locale-parity-mode.test.ts` ondan istifadə edə bilən testlərin siyahısını sabitləyir —
siyahıya yenisinin əlavə edilməsi nəzərdən keçirilmiş düzəliş olmalıdır.

#### `check-ui-value-drift` — köhnə tərcümə qapısı

Digər qapıların struktur baxımından görə bilmədiyi yeganə i18n reqressiyasını aşkar edir: ingilis
dəyəri yenidən yazılır və əvvəlki ingilis mətnindən törəmiş tərcümələr dəyişmədən qalır; nəticədə
qeyri-ingilis dilli istifadəçilər əminlik ifadə edən, lakin artıq yanlış olan mətni oxumağa davam
edirlər.

Bu, real istifadəyə buraxılıb. Antigravity giriş köməkçisi əlavə ediləndə
`oauthModal.googleOAuthWarning` yenidən yazıldı (#5203); **43 lokalın 39-u** operatorlara
"tam URL-i kopyalayıb aşağıya yapışdırmağı" bildirən mətni saxladı — həmin provayder üçün
tamamlana bilməyən bir proses. Bu hal #8463-ə qədər diqqətdən kənarda qaldı, çünki:

- `sync-ui-keys` yalnız **olmayan** açarları tamamlayır, köhnəlmiş açarları heç vaxt yeniləmir;
- `check-ui-keys-coverage` açar _mövcudluğunu_ sayır, buna görə köhnə tərcümə əhatə olunmuş hesab edilir;
- `check-translation-drift` `docs/i18n/<locale>/**.md` sənəd güzgülərini izləyir —
  `src/i18n/messages/*.json` fayllarını heç vaxt oxumur. O, `docs-sync-strict` işində işləyir:
  PR-larda məsləhət xarakterlidir, göndəriş və gecə icralarında sərtdir; tərcümə dalğası
  funksional PR-ı deyil, güzgüləri yeniləyir.

**Bazaya əsaslanmayan, diff-dən xəbərdar.** Bu mexanizm merge bazasındakı `en.json` faylını
işçi ağacındakı versiya ilə müqayisə edir; İngilis dilindəki dəyəri dəyişən hər bir açar üçün
dəyişdirilməmiş tərcüməni saxlayan istənilən lokal köhnəlmiş hesab olunur. Bu, qəsdən
**əvvəldən mövcud olan borcu dondurur** — diff uzun müddətdir mövcud olan tərcümənin hansı
köhnə İngilis mətnindən gəldiyini göstərə bilməz, buna görə yoxlama yalnız cari dəyişiklikdə
toxunulanları qiymətləndirir. Alternativ variant (açar üzrə hash bazası) təxminən 600 KB-lıq
yaradılmış fayl tələb edərdi; bu, mövcud ən böyük bazadan 3 dəfə böyükdür və hər i18n PR-da
dəyişikliklərə səbəb olardı.

Bunu təmin etməyin iki yolu var:

1. təsirlənmiş tərcümələri yeniləyin və ya
2. onları `__MISSING__:<new english>` olaraq təyin edin — runtime daha sonra düzəldilmiş İngilis
   mətnini təqdim edir (`src/i18n/request.ts::deepMergeFallback`, #7258) və açarı tərcümə
   növbəsinə əlavə edir.

Sətirin **mənası** dəyişibsə, **açarın adını dəyişməyə** üstünlük verin: yeni açar köhnəlmiş
tərcüməni miras ala bilməz. #8463-də istifadə olunan yanaşma da bu idi.

```bash
npm run i18n:check-value-drift          # sərt (CI-nin icra etdiyi)
npm run i18n:check-value-drift:warn     # yalnız hesabat
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Baza kataloqu oxuna bilmədikdə (baz ref-i olmayan dayaz klon) `SKIP reason=base-unresolved`
ilə 0 çıxış kodu qaytarır; bu, `check-openapi-breaking` davranışını təkrarlayır. Yalnız
buraxılış rejimi: feature PR İngilis mətnini yeniləyir və bununla kifayətlənir; buraxılış
yeniləməsi geridə qalan tərcümələri işarələyir
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, eyni
`findStaleTranslations`).

### Job: `i18n`

Tam i18n yoxlama matrisi (hər lokal üçün bir job). Bütün job məlumat xarakterlidir.

| Skript                          | Yoxlayır                       | Bloklayıcı                                                        |
| ------------------------------- | ------------------------------ | ----------------------------------------------------------------- |
| `validate_translation.py quick` | Hər lokal üzrə tərcümə tamlığı | **Məlumat xarakterli** (`continue-on-error: true` bütün job üçün) |

### Job: `pr-test-policy`

Yalnız pull request-lərdə icra olunur.

| Skript                 | Yoxlayır                                                                                                                                         | Bloklayıcı |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` və ya `bin/` daxilində istehsal kodunu dəyişən PR-lər testləri daxil etməli və ya yeniləməlidir (Sərt Qayda #8) | Bəli       |
| `check:test-masking`   | Dəyişdirilmiş test faylları ümumi assert sayını azaltmır və `assert.ok(true)` totologiyaları əlavə etmir                                         | Bəli       |
| `check:pr-evidence`    | PR mətni dəyişiklik üçün test/VPS sübutuna istinad edir (PR mətnini grep etməklə Sərt Qayda #18-i mexanikləşdirir — kövrəkdir, Backlog-a baxın)  | Bəli       |

### Job: `test-vitest`

`build`-dən sonra icra olunur. Uğursuz olduqda merge-i bloklayır.

| Suite            | Yoxlayır                                                   | Bloklayıcı                                                                                                                                   |
| ---------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP serveri (110 alət), autoCombo, cache — vitest icraçısı | Bəli                                                                                                                                         |
| `test:vitest:ui` | UI komponent testləri — vitest icraçısı                    | **Bloklayıcı** — əvvəldən mövcud olan uğursuzluqlar `vitest.config.ts`-də açıq şəkildə istisna edilir; yeni uğursuzluqlar job-u uğursuz edir |

### Job: `test-doc-pinned`

Sənədləri və ya mesaj kataloqlarını dəyişən kodu olmayan pull request-də icra olunur
(`code != 'true'` və `docs == 'true'` və ya `i18n == 'true'`). Uğursuz olduqda merge-i
bloklayır (`if` şərtini təkrarlayan `pr-without-code` qəbul şərti ilə).

Belə PR unit, Vitest və inteqrasiya job-larını ötürür, lakin bəzi testlər sənədi və ya
kataloqu fayl kimi oxuyur (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 tarixinədək onlar yalnız omni-queue batch-ində
icra olunurdu; bu səbəbdən onu pozan docs PR bütün batch-i qırmızıya çevirirdi.

| Skript                                        | Nə edir                                                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Dəyişdirilmiş sənədin və ya kataloqun adını çəkən, yaxud onu ehtiva edən qovluğu göstərən izlənən test fayllarını siyahıya alır            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Bu siyahını `package.json`-dan oxunan `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` və `test:vitest:ui` əmrləri ilə icra edir |

Dəyişdirilmiş fayllar pull request-in merge commit-indən, merge-ə qarşı ilk parent əsasında
oxunur (`git diff --name-only --no-renames HEAD^1 HEAD`): PR-ın baza tipinin üzərinə əlavə
etdiyi dəyişikliklər, rename əməliyyatının hər iki yolu ilə birlikdə. Job heç bir event SHA-sı
adlandırmır və heç nə endirmir; checkout iki parent-li merge deyilsə, uğursuz olur.

Test faylı yolu literalı, import vasitəsilə (nisbi yolla və ya `@/` və
`@omniroute/open-sse/` alias-ları ilə), yaxud interpolasiyalı template vasitəsilə adlandırır;
bu zaman statik qovluq hissəsi nəzərə alınır (`docs/i18n/${locale}/...` `docs/i18n` adlandırır).
Bir səviyyə köməkçi izlənir: `tests/` və ya `scripts/` daxilindəki test olmayan modul
dəyişdirilmiş faylın adını çəkirsə, onu import edən və ya onun yolunu adlandıran hər test
pinlənir. Seçim testin icrasına üstünlük verir. Bu job-un heç bir suite-i toplamadığı fayl
(e2e spesifikasiyası, alt paketin testi) job xülasəsində siyahıya alınır və icra edilmir.

Boş seçim istənilən quraşdırmadan əvvəl işi bitirir. Diff-də kod olduqda iş buraxılır: unit, Vitest və inteqrasiya işləri hər testi icra edir.

Seçimin hələ də görə bilmədiyi və buna görə yalnız batch-də icra olunanlar:

- iki və ya daha çox köməkçi modul vasitəsilə əldə edilən sənəd (köməkçinin köməkçisi);
- test skriptin yolunu literal olaraq göstərmədən işə saldığı skript tərəfindən oxunan və ya testin import etdiyi `src/` və ya `open-sse/` altındakı modul.

### Gecə iş axınları (planlaşdırılmış, məsləhət xarakterli)

Bunlar cron cədvəli (`workflow_dispatch`) üzrə işləyir və heç vaxt PR-lərdə icra olunmur. Hamısı məsləhət xarakterlidir.

| Workflow               | Validates                                                                                                                                                                                         | Blocking                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `nightly-property`     | təsadüfi seed + yüksək icra sayı ilə fast-check property testləri                                                                                                                                 | **Məsləhət xarakterli** |
| `nightly-resilience`   | heap artımı qapısı, xaos xətalarının inyeksiyası, k6 yükləmə/davamlılıq testi                                                                                                                     | **Məsləhət xarakterli** |
| `nightly-llm-security` | promptfoo inyeksiya qoruması (bloklama rejimi) + garak yoxlamaları (provider secret olmadan buraxılır)                                                                                            | **Məsləhət xarakterli** |
| `nightly-schemathesis` | `docs/openapi.yaml` istifadə edərək canlı OmniRoute-a qarşı OpenAPI müqaviləsinin fuzz testi (schemathesis) — spesifikasiya pozuntularını / işlənməmiş 500 xətalarını üzə çıxarır (Mərhələ 8 B.4) | **Məsləhət xarakterli** |
| `nightly-mutation`     | sürətli unit zolağı üzrə Stryker mutasiya testi balı — sağ qalan mutantlar zəif assert-ləri üzə çıxarır                                                                                           | **Məsləhət xarakterli** |
| `nightly-compat`       | dəstəklənən `engines.node` diapazonları üzrə Node mühərriki uyğunluq matrisi                                                                                                                      | **Məsləhət xarakterli** |

Performans bazis göstəriciləri (heap, TTFB, build vaxtı) qeydə alınır, lakin məhdudlaşdırılmır: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) bölməsinə baxın (`npm run perf:lts-baseline`).

---

## Sürət fazası (2026-08-30 → v4.0 LTS): hər bir baza 20% boşaldıldı

Sahib qərarı (2026-08-30): v4.0 modulizasiyasına qədər, göndərmə sürəti borc xəttini saxlamaqdan daha vacibdir. Hər** rəqəmli** ratchet bazası bir yoxlanıla bilən keçiddə 20% gevşetildi və faza `config/quality/quality-baseline.json`-da elan edildi:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Nə dəyişdi                                                                                                                                                                                  | Harada                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — aşağı-yaxşı hesablar × 1.2, yüksək-yaxşı faizlər ÷ 1.2 (əhatə səviyyəsi 60 saxlanılır, `eslintErrors` 0 qalır, `eslintWarnings` 0 → dondurulmuş bastırma sayının 20%-i) | `quality-baseline.json` (`_relax_velocity_2026_08_30` qeyd siyahıları hər → dən əvvəl)                 |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, hər `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                          | `file-size-baseline.json`                                                                              |
| fayl başına / hər TS koduna görə × 1.2                                                                                                                                                      | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `_policy.requireTighten === false` isə `--require-tighten` məsləhətçi olur                                                                                                                  | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| gecə `bank-ratchet-shrinks` pauzaları (ölçülmüş daralmanı banklaşdıracaq və baş boşluğunu ləğv edəcək)                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

İcazə siyahıları (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) bunlardır** yox** büdcələrə toxunulmadı. Pass/fail siyasət qapıları (sirrlər, SQL qaydaları, docs/env müqaviləsi, i18n pariteti, vahid testləri) dəyişməz — qırmızı test hələ də qırmızı testdir.

**Alətlər**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — birdəfəlik istirahət (`scripts/quality/relax-baselines.mjs`); eyni notla iki dəfə qaçmaqdan imtina edir.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — hər bir rəqəmli qapını CI etdiyi kimi ölçür və hər qapı üçün qalan boşluq boşluğunu çap edir (`scripts/quality/baseline-headroom.mjs`). Gecə `baseline-headroom` işi cədvəli iş axınının xülasəsində dərc edir və JSON/Markdown hesabatını `baseline-headroom-<run_id>` kimi yükləyir, 90 gün saxlanılır. Xəbərdarlıq və kritik sıralar öz qapağının 10%-i daxilində və ya artıq onun üzərində olan qapıları müəyyən edir. İstehlak olunan büdcələr üçün erkən xəbərdarlıq kimi bu hesabatları nəzərdən keçirin; pozan qapının `_rebaseline_*` qeydlərini yoxlayın. İş artıq daimi problem yaratmır və ya yeniləmir; #12149 əvvəlki hesabat tarixini qoruyur.

**30-08-2026 tarixindən etibarən yeni kod rejimi (Kod kimi təmizləyin) —, yalnız PR sürətli yol**

`pull_request` hadisələri üzrə `quality.yml` `check:file-size`-dən `--base-ref <PR base SHA>`, `check:complexity-ratchets` və `check:dead-code` keçir. `check:complexity-ratchets` və `check:dead-code` üçün qapı HEAD -ni birləşmə bazası ilə müqayisə edir** PR in toxunduğu fayllarla məhdudlaşır** (`scripts/check/newCodeMode.mjs`: birləşmə bazası atılan `git worktree` də materiallaşdırılır, ESLint/knip orada işləyir və HEAD-də hər faylın sayı fərqlənir):

- **bloklama** — PR dəyişdiyi fayllara cyclomatic/cognitive pozuntuları və ya ölü ixrac əlavə etdi (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` jurnalında);
- **məsləhət** — qlobal ümumi və dondurulmuş baza. İrsi sürüşmə heç vaxt günahsız PR ni qırmızıya çevirmir; drift azad uzlaşmasında yenidən dondurulur və başlıq işi tərəfindən izlənilir.

`check:file-size` əsas istinaddan öz şərtləri ilə istifadə edir (`scripts/check/check-file-size.mjs`, #8522): o, ağacdakı hər bir mənbə və test faylını yoxlayır, hər birinin PR bazasında sətir sayını `git show` ilə oxuyur və faylı yalnız baza tavanının (`frozen` / `testFrozen`, və ya baza xətti üçün `cap` / ölçüsündən kənarda) keçdikdə `testCap` olur. Artıq bazaya sürüklənmiş bir fayl heç vaxt günahsız PR i qırmızı rəngə çevirmir.

`check:boundary:ratchet` eyni qaydanı tək ədədinə (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) tətbiq edir: PR hadisələrində həm `quality.yml` sürətli qapıları, həm də `ci.yml` lint işi PR bazasını SHA keçir, əsas öhdəlik `git archive` ixracından ölçülür və PR yalnız onun `open-sse → src` kənarının sayı `metrics.boundaryOpenSseToSrc` əsasını və daha böyük sayından çox olduqda uğursuz olur. Tavanın üstündəki baza sürüşməsi bildirilir (`base drift herdado`) lakin heç vaxt günahsız PR i qırmızıya çevirmir ; push → main mütləq tavanı saxlayır və həll olunmayan baza SHA xəbərdarlıqla ona qayıdır. Nisbi uğursuzluq halında, qapı qərardan əvvəl əsasda olmayan on idxal kənarını `[boundary] new edge: <from> → <to>` kimi sadalayır və onların neçəsini buraxdığını bildirir. GitHub Actions-da hər bir sadalanan kənar həmçinin idxal faylı yolu 200 simvollu displey limitinə uyğun gələndə və köhnə `##[` iş axını-əmr markerini ehtiva etmədikdə onunla əlaqələndirilmiş xəta annotasiyası yaradır.

Çox növbəli namizəd ( `omni-queue/**` təkan, [OMNI_QUEUE.md-](../ops/OMNI_QUEUE.md) ə baxın) çəkmə sorğusu ilə eyni müalicəni alır: hər iki iş axını namizəd bazasını (`needs.changes.outputs.candidateBase`) `--base-ref` kimi keçir və `check:ts7-diagnostics-ratchet` də ona qarşı çalışır. İki yeni kod qapısı üçün müqayisə bazası ondan ibarətdir ki, SHA özüdür, üst birləşmənin ilk valideyni deyil, buna görə də partiyanın hər çəkmə sorğusu mühakimə olunur.

`workflow_dispatch` qaçışları, buraxılış-yaşıl süpürmə və gecə baş otağı işi heç bir PR bazasına malik deyil və mütləq (qlobal) müqayisəni saxlayır. Əhatə dairəsi, təkrarlama və növ əhatə dairəsi hələlik qlobal olaraq qalır (onların alətləri hər bir fayl üçün ucuz qiymətə fərq yaratmır) eyni müalicə üçün — namizədləri.

**Fazanın v4.0-da bağlanması (LTS = əvvəlkindən daha sıx, "normal vəziyyətə qayıtmaq" deyil)**

1. Təmiz `release/v4.0.0` ucunda: qeyd üçün `npm run quality:headroom --json`, sonra `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, hər tip yoxlama qapısının `--update` — hər bir baza xətti ölçülən dəyərə düşür.
2. `quality-baseline.json` -dan `_policy` silin ( `--require-tighten` və gecə bankını yenidən silahlandırın), `THRESHOLD = 36` (və ya daha yüksək) `check-openapi-coverage.mjs`-də bərpa edin.
3. Modulizasiyanın bəhrə verdiyi yerdə ölçüləndən çox sıxın: fayl ölçüsü `cap` 1000 (və ya 800), əhatə dairəsi + 5, modullaşdırılmış paketlər üçün ölü ixrac 0.

## Ratchet bazası (`quality-baseline.json`)

Ratchet mühərriki (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` faylını oxuyur
və onu yeni toplanmış `quality-metrics.json` faylı ilə müqayisə edir. Epsilon həddini aşan istənilən metrik
qurulmanın uğursuz olmasına səbəb olur. `ci.yml` faylında mühərrik bazanın bir-birindən ayrı hissələri üzrə
iki dəfə işə düşür: `test-coverage` daxilində `--only coverage.` və `quality-gate` daxilində
`--except coverage.` (bax:
[Əhatə ratcheti `test-coverage` daxilində işləyir](#the-coverage-ratchet-runs-in-test-coverage)).

Hazırda izlənilən metriklər:

| Metrik                | İstiqamət | Mənası                                      |
| --------------------- | --------- | ------------------------------------------- |
| `eslintWarnings`      | `down`    | ESLint xəbərdarlıqlarının sayı artmamalıdır |
| `coverage.statements` | `up`      | Statement əhatəsi azalmamalıdır             |
| `coverage.lines`      | `up`      | Sətir əhatəsi azalmamalıdır                 |
| `coverage.functions`  | `up`      | Funksiya əhatəsi azalmamalıdır              |
| `coverage.branches`   | `up`      | Budaq əhatəsi azalmamalıdır                 |

Həqiqi yaxşılaşmadan sonra bazanı yeniləmək üçün:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` bayrağı cari ölçülmüş dəyərləri `quality-baseline.json` faylına yazır.
Yaxşılaşmanın bazaya daxil edilməsi buraxılış/gecə işi sayılır, xüsusiyyət PR-ının işi deyil:
`--require-tighten` (Mərhələ 6A.5) yalnız buraxılış rejimində (`push`, `schedule`, buraxılış PR-ı,
lokal icralar) bazaya daxil edilməmiş yaxşılaşma olduqda uğursuz olur. Xüsusiyyət PR-ında (`pr` qapı
rejimi) yaxşılaşmanı məlumat kimi göstərir və uğurla tamamlanır; geriləmə isə hər iki rejimdə uğursuz olur.
Sürət mərhələsində bu, hər yerdə məsləhət xarakterlidir
(`_policy.requireTighten: false`). Bax:
[Buraxılış zamanı yazılan yaradılmış fayllar və törəmə bazalar](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratcheti: yeniləmə tezliyi və əl ilə işə salma

**Əhatə dairəsi.** Pull request zamanı (`ci.yml` → `quality-gate` və
`quality.yml` → `lint-guard` daxilində `CODEQL_RATCHET_SCOPE: auto`) qapı PR-ın yaratdığı nəticəni
qiymətləndirir: PR-ın öz analizində (`refs/pull/N/head`, baş kommitdə) açıq olan və baza budağında
açıq olmayan CodeQL xəbərdarlıqları. O yalnız PR ən azı bir xəbərdarlıq yaratdıqda və baza sayı ilə
yaradılmış xəbərdarlıqların cəmi `metrics.codeqlAlerts.value` həddini keçdikdə uğursuz olur. Baş kommitin
analizi üçün `CODEQL_RATCHET_WAIT_SECONDS` (hər iki workflow-da 900; `--wait` ona üstün gəlir) qədər
gözləyir və hər 60 saniyədən bir sorğu göndərir. 5xx xətası bir dəfə yenidən yoxlanılır. Analiz olmadıqda
və ya başqa API xətası baş verdikdə, jurnalda bunu qeyd etməklə aşağıda göstərilən buraxılış əhatə dairəsinə
keçir. Baza artıq həddi keçdikdə, PR əhatə dairəsi PR yoxlamasında `::warning` annotasiyası
("release over the CodeQL ceiling: N > M") göstərir, lakin PR-ı uğursuz etmir. PR nəticəsini lokal olaraq
yenidən yaratmaq üçün `node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` əmrindən istifadə edin.

**Buraxılış əhatə dairəsinin blokladığı yer.** Buraxılış əhatə dairəsi açıq xəbərdarlıqları defolt budağın
üzrə həddə qarşı hesablayır. O yalnız `main` budağına göndərilən push-ları bloklayır: `ci.yml` və
`quality.yml` yalnız `main` və `omni-queue/**` üçün push zamanı işləyir, omni-queue namizədi üzərində
addım `continue-on-error` olaraq təyin edilir və Release-Green bunu heç vaxt base-red açmayan DRIFT
elementi kimi qeyd edir. Buna görə də `main`-dən əvvəl həddi aşmış buraxılış heç nəyi bloklamır:
5 xəbərdarlıqdan ibarət bazaya hər biri bir xəbərdarlıq əlavə edən iki PR uğurla keçir və buraxılış
qırmızı yoxlama olmadan 7-yə çatır; sonrakı PR-larda yalnız `::warning` göstərilir. Könüllü olaraq
aktivləşdirilən `validate-release-green.mjs --codeql-hard` (`off` defolt olaraq; sahibin qərarı)
həddən yuxarı ölçülmüş sayı HARD hesab edir və birləşmələri saxlayan base-red məsələsini açır.
Buraxılış ölçməsi ötürüldükdə nəticə DRIFT olaraq qalır. Bunu `nightly-release-green.yml` faylında
aktivləşdirmək üçün doğrulama addımında `security-events: read` və `GH_TOKEN` da tələb olunur.
Bunlar olmadıqda ratchet ölçməni ötürür və element "not measured" kimi bildirilir.

Buraxılış əhatə dairəsi **hər PR üzrə deyil, cədvəl əsasında yenilənən repozitoriya vəziyyətini oxuyur.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` nəticəsində
`state: configured`, `schedule: weekly` göstərilir: bu, hər push üçün analiz deyil, GitHub-un defolt
quraşdırma skanıdır. Nəticə: xəbərdarlıqları **aradan qaldıran** PR birləşdirildikdən sonra buraxılış
əhatə dairəsi növbəti planlaşdırılmış skan işləyənədək köhnə, daha yüksək sayı oxumağa davam edir.
Açıq PR-lar PR əhatə dairəsində qiymətləndirilir, buna görə köhnəlmiş buraxılış sayı artıq onları qırmızı
vəziyyətə gətirmir.

**Əl ilə yeniləmə**: `gh workflow run codeql.yml --ref release/vX.Y.Z` analiz prosesini yenidən işə salır
və xəbərdarlıqları bir neçə dəqiqə ərzində yenidən dərc edir. Əvvəlcə `.github/workflows/codeql.yml`
faylını oxuyun — onun başlığında bunun yalnız `workflow_dispatch` olduğu izah edilir, **çünki bu,
GitHub-un "default setup" seçimi ilə ziddiyyət təşkil edir** (`CodeQL analyses from advanced
configurations cannot be processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` trigger-larını bərpa etmək üçün əvvəlcə **sahibin əməliyyatı** tələb olunur: Settings →
Code security → CodeQL: Default → Advanced. Bu keçid olmadan `schedule:` trigger-ı əlavə etməyin —
bu, yalnız uğursuz icralar yaradacaq.

**Say azaldıqdan sonra bazanı sərtləşdirin** — `node scripts/check/check-codeql-ratchet.mjs
--update` yeni ölçülmüş sayı `quality-baseline.json` → `metrics.codeqlAlerts.value` sahəsinə yazır;
beləliklə ratchet geriləmənin köhnə həddə qədər səssizcə artmasına icazə vermir. İşlək nümunə
(2026-09-02/03): PR #12502 7 real xəbərdarlığı aradan qaldırdı (ölçülmüş açıq say 13 → 6);
PR #12530 uyğunlaşdırmaq üçün dondurulmuş bazanı 11 → 6 sərtləşdirdi; daha sonra qalan 6 xəbərdarlıq
hər biri üzrə əsaslandırma ilə dismiss edilərək açıq say 0-a endirildi.

**Dismiss əməliyyatları operatorun qərarıdır (Sərt Qayda #14)** — texniki əsaslandırmanı dismiss
şərhində qeyd etmədən heç vaxt CodeQL xəbərdarlığını dismiss etməyin: yuxarı axın protokolunun tələbi
üçün `won't fix`, test qurğusu üçün `used in tests`, CodeQL-in görə bilmədiyi sanitizer üçün
`false positive` (presedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Testin Yenidən Cəhd Siyasəti (WS5.4, v3.8.49)

Yenidən cəhd hər runner üçün ayrıca tətbiq olunur, heç vaxt qlobal şəkildə hamısına tətbiq edilmir — hamısına tətbiq edilən yenidən cəhd real reqressiyaları görünməz təsadüfi xətalara çevirir:

| Runner           | Siyasət                                                                                                                                                                 | Səbəb                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` yalnız CI mühitində, `trace: on-first-retry` ilə                                                                                                           | Brauzer/şəbəkə vaxtlaması həqiqətən qeyri-deterministikdir; izlə müşayiət olunan istənilən yenidən cəhd təsadüfi xətanı diaqnostik artefakta çevirir |
| Vitest           | QLOBAL yenidən cəhd YOXDUR. Təsdiqlənmiş təsadüfi xətaya malik test üçün açıq şəkildə test üzrə yenidən cəhd təyin edilir (diff-də görünür və PR-da nəzərdən keçirilir) | Karantin siyahısını repozitoridə saxlayır, heç vaxt qeyri-şəffaf etmir                                                                               |
| node:test (unit) | Heç vaxt yenidən cəhd edilmir                                                                                                                                           | Təsadüfi xəta verən unit testi testdəki xətadır — onu düzəldin, yenidən işə salmayın                                                                 |

Təsadüfi xəta telemetriyası (WS5.2/5.3) əldə edildikdən sonra hədəf SLO-lar: hər test üzrə <1% təsadüfi xəta dərəcəsi
(“indi düzəlt” həddi), pipeline üzrə ≥95% keçmə dərəcəsi. Sənaye üzrə istinad göstəriciləri —
öz ölçmələrimiz əsasında yenidən kalibrasiya edin.

## Buraxılış səviyyəsində ratchet sürüşməsi (WS5.5, v3.8.49)

Ratchet (fayl ölçüsü, mürəkkəblik, eslint xəbərdarlıqları) TƏMİZ buraxılış
ucunda reqressiyaya uğradıqda — yəni birləşdirmələrin KOMBİNASİYASI reqressiyaya səbəb olduqda və heç bir PR bunu öz
budağında ayrıca təkrarlamadıqda — düzəliş **buraxılış kapitanına aiddir və buraxılış
budağında bir dəfə** edilməlidir: çıxarma/refaktorinqə üstünlük verin; baza səviyyəsini yalnız sənədləşdirilmiş
əsaslandırma qeydi ilə yeniləyin. Kombinasiya sürüşməsini heç vaxt töhfəçinin PR-ına yükləməyin və
hər PR üçün baza səviyyəsini yeniləməyin (bu, real reqressiyaları gizlədir). Əvvəlcə fərqləndirin: problemin sizin PR-dan
qaynaqlandığını fərz etməzdən əvvəl probe iş ağacında təmiz uc üzərində qırmızı nəticəni təkrarlayın.

## Yaradılmış fayllar və törəmə bazalar (buraxılış zamanı yazılır)

2026-11-13 planı ("törəmə rəqəmlər və mətnlər yalnız buraxılış zamanı həll edilir"): funksional PR
**mənbəni** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, bacarıq kataloqunu,
pulsuz səviyyə kataloqunu və yeni e2e spesifikasiyasını dəyişir. O, həmin mənbədən hesablanan
faylları yenidən yaratmır və ölçülmüş yaxşılaşmanı bazaya daxil etmir. Bu fayllar bir dəfə,
buraxılış yeniləməsi (`release:refresh-derived`) və ya gecə yeniləmə PR-ı tərəfindən yenidən yazılır.
Bundan əvvəl hər bir qardaş PR özünün yenidən yaradılmış nüsxəsini daşıyırdı və növbəti birləşmə ilə
ziddiyyətə düşürdü (2026-11-13: 321 açıq PR-dan 30-u `PROVIDER_REFERENCE.md` faylını, 26–28-i isə
README diaqramlarını yenidən yazırdı).

**Qoruyucu yoxlama.** `check:pr-derived-paths` (`pr-test-policy` işi) `config/quality/derived-paths/`
daxilindəki ailələrdən birinə aid fayla toxunan funksional PR-ı uğursuz hesab edir:

| Ailə        | Fayllar                                                                                                                                                                                                                                              | Tərəfindən yenidən yazılır                                                                                                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; yaradılmış on iki README SVG-si; `skills/*/references/**`; xüsusi bloku olmayan `SKILL.md` faylları | `release:refresh-derived` (faktlar, docker-pulls), gecə üçün `node scripts/release/reach-facts.mjs`, `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                    | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                       |

Yazıcılar (`release/v*`, `chore/derived-*` və bazalar üçün `chore/bank-ratchet-*`) istisnadır; eləcə də
yalnız bir ailəni və onun müşayiət edən fayllarını dəyişən PR da istisnadır (`generated` üçün:
generator skriptləri, onların testləri, agent-bacarıq girişləri — `src/shared/constants/agentSkills.ts`,
əl ilə yazılmış `skills/**` sənədləri, `docs/openapi.yaml` — və `changelog.d/**`). Məsələn, hero
düzülüşü dəyişikliyi və onun yenidən yaradılmış SVG-si və ya testi yenidən yaradılmış `SKILL.md`
fayllarını oxuyan bacarıq düzəlişi. Əl ilə yazılmış
`<!-- skill:custom-start -->` bloku olan `SKILL.md` ailəyə daxil deyil: onun xüsusi bloku funksional
dəyişikliyin yanında redaktə edilə bilər.

Yetimlərin təmizlənməsi də ailələrə görə qiymətləndirilmir: birləşmə bazasında həmin güzgü mövcud
olduğu və `<doc>` PR-ın son vəziyyətində artıq mövcud olmadığı halda, PR `docs/i18n/<locale>/<doc>`
faylını silə bilər; həmçinin `.i18n-state.json` faylını yalnız belə sənədləri `sources` bölməsindən
çıxarmaq üçün redaktə edə bilər. Qoruyucu yoxlama həmin faylları `orphan-cleanup` altında siyahıya
alır. Hələ mövcud olan sənədin güzgüsünü silmək yenə də pozuntu olaraq qalır: başqa heç bir
pipeline bu vəziyyəti izləmir və `llm.txt` və `CHANGELOG.md` güzgülərinin öz yazıcıları var.

**Hər qapı rejimi üzrə yoxlamalar** (`scripts/check/lib/gateMode.mjs`; köməkçi
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                             |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | hər bir skill generatorun çıxışına bərabər olmalıdır                                          | yalnız PR-ın redaktə etdiyi, yaradılmış mətni (custom blokdan kənarda) və ya `references/` qovluğu dəyişən skill-lər; əks halda `SKIP reason=pr-mode`                                                                      |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | hər bir SVG generatorun çıxışına bərabər olmalıdır; hər bir spec üçün timings qeydi olmalıdır | yalnız PR-ın redaktə etdiyi artefaktlar; qalanları `SKIP reason=pr-mode`; diff bazası yoxdursa → hər bir artefakt qiymətləndirilir (fail-closed)                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | hər bir SVG                                                                                   | yalnız PR-ın redaktə etdiyi SVG, baza həll olunursa; `test-unit`-in dayaz PR checkout-unda baza olmadığından test orada `SKIP reason=base-unresolved` ilə ötürülür və müqayisəyə `check:generated-artifacts` cavabdeh olur |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | hər bir spec üçün qeyd olmalıdır                                                              | SVG testləri ilə eyni qayda (yeni spec median çəki ilə icra olunur)                                                                                                                                                        |
| `check-quality-ratchet.mjs --require-tighten`                               | banklaşdırılmamış yaxşılaşma uğursuz olur (`_policy` istisna olmaqla)                         | yaxşılaşma bildirilir, heç vaxt uğursuzluq yaratmır; geriləmə yenə də uğursuz olur                                                                                                                                         |

Release rejimi bu yoxlamaların bölünmədən əvvəl malik olduğu nəticələri, çıxış kodlarını və mesajları saxlayır; ən çoxu həll olunmuş rejimin adını göstərən bir sətir əlavə olunur (`[agent-skills-sync] mode=release (auto: local run)`).
Testlər node:test-in `{ skip: releaseOnlyUnlessTouched(...) }` seçimi vasitəsilə ötürülür; `check:test-masking` bunu yalnız hesabat blokunda siyahıya alır (bu, nə `.skip(`, nə də `{ skip: true }` olduğundan sərt ötürmə sayılmır). `check:generated-artifacts` baza həll oluna bildiyi yerlərdə icra olunur: `lint` işi (`fetch-depth: 0`) daxilində, `check:agent-skills-sync`-dən dərhal sonra. Lokal olaraq, `npm run check:generated-artifacts -- --mode=pr` PR zamanı həmin addımın nələri qiymətləndirdiyini göstərir. `check:docs-counts` yoxlamasının provider-total çarpaz yoxlaması ("Provider reference total (doc vs live modules)") saylar qapısının bir hissəsidir və həmin qapının öz rejimlərinə uyğun işləyir.

Qəsdən heç bir ailəyə daxil edilməyənlər: insanlar tərəfindən qərarlaşdırılan policy faylları (`gate-manifest.json`, allowlist-lər, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) və feature PR-ın kodla birlikdə redaktə etməli ola biləcəyi limitlər (`quality-baseline.json` metric qeydləri, typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR dondurulmuş pozuntunu düzəltdikdə pre-commit ESLint icrası tərəfindən təmizlənir). `src/i18n/routeNamespaces.generated.json` də yaradılmış fayldır, lakin feature PR-larda qalır: tətbiq onu icra zamanı import edir, buna görə yenilənməni gözləyə bilməz.

## Ratchet azalmalarının qeydə alınması — aşağı istiqamət (#8584)

Ratchet yalnız yarı-avtomatikdir və avtomatik olan hissə yanlış hissədir. Həddin **artırılması**
on saniyə çəkən əl ilə JSON redaktəsidir və qırmızı PR-ın blokdan çıxarılmasının ən sürətli yoludur.
Həddin **azaldılması** üçün isə kimsə `--update` icra etməli və nəticəni commit etməlidir — və
`bank-ratchet-shrinks` tapşırığı tətbiq edilənədək heç bir iş axını bunu icra etmirdi. Ölçülmüş nəticə
(2026-07-25): artıq yeni fayllar üçün 800 sətirlik həddə və ya ondan aşağı olan 18 dondurulmuş fayl, ən pis
halda 132× (`src/shared/validation/schemas.ts`, 2,523 həddi daşıyan 19 sətir);
mürəkkəblik tavanı təxminən 37 baza yeniləmə qeydi ərzində `1794 → 2169` yüksəlib və cəmi bir
azalma (−1) olub; “növbəti dövrdə `--update` vasitəsilə sərtləşdirin” ifadəsi 31 dəfə yazılıb və
yalnız bir dəfə yerinə yetirilib. Onu doğuran koddan daha uzunömürlü olan hədd, tamamlanmış hər bir
parçalanmanı faylı növbəti dəfə redaktə edən şəxs üçün səssizcə böyümə güzəştinə çevirir.

`nightly-release-green.yml` → **`bank-ratchet-shrinks`** tapşırığı bu dövrəni bağlayır:

|          |                                                                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| İşləyir  | `schedule` (gündə 3×) + `workflow_dispatch` — məqsədli şəkildə `push` **deyil**                                              |
| Ölçür    | ən yüksək `release/vX.Y.Z`, `release-green` ilə eyni həll və inyeksiya qoruması                                              |
| Yazır    | `check:file-size --update` və `check:complexity-ratchets --update` (hər ikisi konstruksiyaya görə yalnız azalma tətbiq edir) |
| Yoxlayır | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                     |
| Göndərir | buraxılış budağına qarşı həmişə aktual olan bir PR — məcburi yenilənir, heç vaxt spam edilmir                                |

Qeydəalma hər `push` üzrə deyil, paketləşdirilmiş şəkildə aparılır, çünki gecikmə tələbi yoxdur (azalmanın
8 saat ərzində qeydə alınması kifayətdir), hər birləşdirmə üzrə icra isə birləşdirmə kampaniyaları zamanı
PR budağını təkrar-təkrar quracaq və hər dəfə tam ESLint keçidinin xərcini ödəyəcəkdi. Aşkarlama `push`
üzərində qalır (`release-green`); yalnız qeydəalma paketləşdirilir.

### Təhlükəsizlik yoxlayıcısı

Tapşırıq baza səviyyələrinə nəzarətsiz şəkildə yazır, buna görə bunu məqbul edən
`verify-ratchet-bank.mjs`-dir. O, `--update` sonrasındakı ağacı `HEAD` ilə müqayisə edir və hər bir
dəyişiklik aşağıdakılardan biri olmadıqda **hər hansı commit yaranmazdan əvvəl tapşırığı dayandırır** —
heç bir PR açılmır:

- `frozen` / `testFrozen` daxilindəki rəqəmsal qeydin **azaldılması** və ya **silinməsi**
- `complexity-baseline.json` → `count` dəyərinin **azaldılması**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` dəyərinin **azaldılması**

Başqa hər şey uğursuzluqla nəticələnir: rəqəmin artırılması, qeydin əlavə edilməsi, `cap`/`testCap`
dəyərinin dəyişdirilməsi və ya `_rebaseline_*` qeydinin silinməsi/yenidən yazılması (bu qeydlər hər bir
tavanın niyə mövcud olduğuna dair audit izidir və fayl qeydləri ilə eyni `frozen` obyekti daxilində saxlanılır).
Həddi artıra bilən bot mövcud vəziyyətdən qəti şəkildə daha pis olardı. Reqressiya qoruması:
`tests/unit/verify-ratchet-bank.test.ts`.

Tapşırıq heç vaxt `release/*` budağına göndərmir — PR-ı insan birləşdirir, buna görə yanlış ölçmə
nəzərdən keçirilmədən tətbiq edilə bilməz.

## İcazə Siyahısı Siyasəti

Əvvəlki pozuntulara görə uğursuz ola bilməyən hər bir qapı dondurulmuş icazə siyahısından istifadə edir (məsələn, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Siyasət belədir:

**Kök səbəbi aradan qaldırın; icazəli siyahıdan yalnız pozuntu əvvəlcədən mövcud olduqda və eyni PR-da düzəldilə bilməyəndə istifadə edin.**

İcazə verilən siyahıya giriş əlavə edərkən:

1. Əsaslandırma ilə bir şərh əlavə edin.
2. İzləmə probleminə istinad edin (məsələn, `// #3498 — Phase 2 feature, not yet implemented`).
3. Pozuntu aradan qaldıran eyni PR -dakı girişi silin — artıq aktiv pozuntunu aradan qaldırmayan köhnə girişin özü bir qüsurdur (6A.3 köhnəlmə tətbiqi həyata keçirildikdən sonra yetim icazəli siyahı girişində keçidi uğursuz edəcək).

Et** yox** testlərin daha sürətli keçməsi üçün icazələr siyahısına daxil olanları əlavə edin. Artan icazə siyahısı olan yaşıl qapı yanlış keyfiyyət hissidir.

### PR-da bir qapı uğursuz olduqda

1. **Qapı çıxışını diqqətlə oxuyun** — hansı faylın və ya simvolun qaydanı pozduğunu dəqiq deyir.
2. **Pozuntu düzəldin** — əksər qapılar kod düzgün olan kimi keçən deterministik fayl sistemi yoxlamalarıdır.
3. **Əgər pozuntu əvvəldən baş veribsə** (yəni, siz bunu təqdim etməmisiniz, lakin qapı indi onu əhatə edir): əsaslandırma şərhi və izləmə problemi ilə icazə siyahısına giriş əlavə edin.
4. **Qapı cırcırdırsa** (əhatə dairəsi, ESLint xəbərdarlıqları, təkrarlama, mürəkkəblik): dəyişikliyiniz metrikanı daha da pisləşdirdi. Əsas problemi həll edin və ya dəyişiklik qəsdəndirsə və metrik deqradasiya məqbuldursa (nadir hallarda) `npm run quality:ratchet -- --update` işə salın —, lakin bunun səbəbini PR təsvirində sənədləşdirin.
5. **Məsləhət qapıları** (`continue-on-error: true`) məlumat xarakterli — dir, birləşməni bloklamır, lakin CI xülasəsində görünür. Onları hər halda düzəldin.

---

## Yeni yoxlamanın əlavə edilməsi

1. `scripts/check/check-<name>.mjs` (və ya `.ts`) yaradın. Siyasət yoxlamaları 0/1 çıxış kodu ilə tamamlanır.
   Ratçet tipli yoxlamalar `collect-metrics.mjs` vasitəsilə `quality-metrics.json` faylına göstərici yazır.
2. `package.json` faylına `"check:<name>": "node scripts/check/check-<name>.mjs"` əlavə edin.
3. Onu `.github/workflows/ci.yml` daxilində uyğun tapşırığa
   (siyasət → `lint` və ya `docs-sync-strict`; ratçet → `quality-gate`) qoşun.
4. İcazə siyahısı varsa, köhnəlmiş qeydlərin avtomatik aşkarlanması üçün
   `scripts/check/lib/allowlist.mjs` faylındakı `reportStaleEntries()` funksiyasını tətbiq edin.
5. `tests/unit/build/` daxilində yoxlamanın aşkarlama məntiqini əhatə edən test yazın.
6. Bu sənədi yeniləyin (müvafiq tapşırıq cədvəlinə sətir əlavə edin).

---

## Agent alətləri: dövrədə LSP (seçimlidir)

CI yoxlamalarına əlavə olaraq, OmniRoute **seçimli** `agent-lsp` ilkin strukturunu
(layihə səviyyəli `.mcp.json`, Fase 7 Task 15) təqdim edir. TypeScript dil serverini
kodlaşdırma agentləri üçün əlçatan etmək məqsədilə `.mcp.json` yaradın ki, onlar kodu yazmazdan
**əvvəl** simvolları / diaqnostikanı müəyyənləşdirsinlər — bu, “uydurulmuş simvol” xətalarını
mənbədə azaldan və `typecheck:core` yoxlamasını tamamlayan, iddiadan əvvəl kompilyasiya yanaşmasıdır.
O, qəsdən avtomatik yüklənmir (MCP↔LSP körpüsünü siz seçir və yoxlayırsınız); nasaz qeyd yalnız
bağlantı xətasını jurnala yazır və sessiyaları heç vaxt pozmur.

---

## Rasionalizasiya üzrə backlog (ROI icmalı — Mərhələ 9 Dalğa 3)

Bu inventar 2026-06-17 tarixində `ci.yml` ilə tutuşdurulub (`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` əvvəlki versiyada yox idi). Tutuşdurulmuş dəst üzrə ROI icmalı
aşağıdakı rasionalizasiya namizədlərini müəyyənləşdirdi. **Birləşdirmələr mexaniki CI dəyişiklikləridir; keçidlər/silmələr operator üçün ayrılmış siyasət qərarlarıdır.** Aşağıdakılardan heç biri hələ tətbiq edilməyib.

**Yuxarıda həmçinin sənədləşdirilməyib** (məsləhət xarakterli, aşağı siqnallı): `docs-lint` işi
(markdownlint + Vale, bütün iş üçün `continue-on-error`) və müstəqil skaner iş axınları
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` `quality-baseline.json` daxilindədir,
lakin `ci.yml` daxilində bloklayıcı ratchet-ə qoşulmayıb — metrik hazırda yetim vəziyyətdədir.

### Birləşdirmə / deduplikasiya (mexaniki, daha aşağı risk)

Hər bir namizəd 2026-06-17 tarixində canlı qapı vəziyyətinə əsasən yoxlanılıb (etibar et, amma təsdiqlə);
bir neçə “aşkar” birləşdirmənin borcu gizlətdiyi üzə çıxıb və onlar **təmiz şəkildə əvəz edilə bilən deyil**.

- **`check:docs-sync` iki dəfə işləyir** — `lint` işində müstəqil şəkildə, daha sonra `check:docs-all` daxilində (`docs-sync-strict`) və husky pre-commit hook-unda. ✅ **TAMAMLANIB** — müstəqil `lint` çağırışı silinib.
- **CVE skanlaması** — ❌ **Təmiz şəkildə birləşdirilə bilməz.** `audit:deps` yüksək və kritik məsləhətləri (PR olmayan icralarda və asılılıq manifestini dəyişən pull request-lərdə) və bütün beş lockfile üzrə tamamlanmamış auditləri bloklayır. `check:vuln-ratchet` (osv) yoxlanılmış baseline ilə müqayisədə _geriləmə_ olduqda uğursuz olur və tələb edildikdə çatışmayan ölçmələri rədd edir. Sabit npm severity həddini, müstəqil paket audit qəbzlərini və OSV baseline yoxlamasını saxlamaq üçün hər ikisini qoruyun.

### Asılılıq məsləhətləri üzrə istisnalar

`config/quality/dependency-audit-exceptions.json` `audit:deps` və
`check:vuln-ratchet` tərəfindən düzəliş tətbiq edilə bilmədiyi müddətdə kənara qoyulan məsləhətləri saxlayır (`scripts/lib/dependency-audit-exceptions.mjs`).
Bir qeyd bir versiyadan aşağı olan bir paketi, onun əhatə etdiyi GHSA identifikatorlarını, onu tələb etməsinə icazə verilən dev əsas paketlərini,
`expiresAt` dəyərini, izləmə məsələsini və səbəbi adlandırır. Qeyd yalnız aşağıdakılar qüvvədə olduğu müddətdə tətbiq edilir:

- həmin lockfile-da düzəliş tətbiq edilən versiyadan aşağı olan paketin hər bir nüsxəsi `dev: true` olmalı və yalnız siyahıda göstərilən dev əsas paketlər tərəfindən tələb edilməlidir (production yolu qapının uğursuz olmasına səbəb olur);
- məsləhət siyahıda olmalı və kritik olmamalıdır (yeni və ya kritik məsləhət yenə də bloklayır);
- müddəti bitməməli və `retireWhenLatest` daxilindəki ən son buraxılışlar hələ düzəldilmiş major-dan asılı olmamalıdır.

Qeydin əlavə edilməsi və ya müddətinin uzadılması sahibin qərarıdır. Cari qeyd: 8.0.0-dan aşağı `tar` (#21921).

- **Dövr aşkarlanması** — ✅ **TAMAMLANIB** (#15159 G-01/G-02). Buradakı köhnə mətn `check:cycles`-ı “yaşıl, kurasiya edilmiş” qapı adlandırır və `check:circular-deps` (dpdm) 91 dövr bildirdiyi üçün onu bloklayıcı saxlamağı əsaslandırırdı. Bu yaşıl nəticə **yanlış yaşıl** idi: `check:cycles` 5 alt kataloqu (450 fayl) skan edir, yalnız statik `import|export … from` nümunəsinə uyğun gəlir və bütün `@/` və `@omniroute/open-sse/` spesifikatorlarını atırdı; buna görə repoda üstünlük təşkil edən dinamik-import + alias dövrlərini görə bilmirdi. Düzəldilib: qapı artıq `src` + `open-sse` kataloqlarını (5023 fayl) dolaşır, TypeScript AST-dən spesifikatorları toplayır (`import("…")` nəzərə alınır, type mövqeyindəki `typeof import("…")` isə nəzərə alınmır) və tsconfig `paths` dəyərlərini həll edir. O, 0 deyil, **14** dövr tapır. 14 əvvəlcədən mövcud dövr qapı PR-ında düzəldilə bilmədiyi üçün `check:cycles` artıq **ratchet**-dir (`--ratchet`, `quality-baseline.json` daxilində `metrics.cycles.value = 14` tavanı, `direction: down`) — istənilən _geriləməni_ bloklayır və say yalnız azala bilər. CI `npm run check:cycles:ratchet` işlədir. Azaltma A-01 ilə birlikdə aparılır. `check:circular-deps` (dpdm) daha geniş ikinci rəy kimi məsləhət xarakterli qalır.
- **Mürəkkəblik** — ✅ **TAMAMLANIB** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): bir ESLint keçidi, cyclomatic+max-lines və cognitive baseline-ların müstəqil qalması üçün `ruleId` üzrə sayır; ayrı-ayrı `check:complexity` / `check:cognitive-complexity` yerli `--update` üçün saxlanılır.
- **`/api` hallüsinasiyaya qarşı yoxlama** — ✅ **TAMAMLANIB** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` üzrə bir FS inventarı, openapi-routes + docs-symbols yenə də müstəqil hesabat verir; ayrı-ayrı yoxlamalar yerli icralar üçün saxlanılır.
- **`check:node-runtime` 11 işdə işləyir** — ⚠️ **aşağı ROI.** Hər biri ayrıca runner-dır və yoxlama <1 saniyə çəkir; ümumi qənaət hər iş üzrə ucuz qorumanı itirməyə qarşı təxminən 10 saniyədir. Bu dəyişikliklərə dəyməz.
- **CI lint-də `typecheck:noimplicit:core`** — ✅ **lint işindən silinib** (məsləhət xarakterli `continue-on-error` idi); bloklayıcı type səthi `typecheck:core` + `check:type-coverage`-dir. Yerli skript saxlanılıb.

### Keçid / qərar (operator siyasəti)

- `check:openapi-security-tiers` (məsləhət xarakterli) — ❌ **Təmiz şəkildə keçirilə bilməz.** O, 0 kodu ilə başa çatsa da, `LOCAL_ONLY_API_PREFIXES` daxilindəki bir neçə `traffic-inspector` marşrutunda `x-loopback-only: true` annotasiyasının olmadığını xəbərdar edir. Tətbiq etmək üçün əvvəlcə həmin annotasiyaları `openapi.yaml` faylına əlavə etmək lazımdır.
- `typecheck:noimplicit:core` (məsləhət xarakterli) — əsasən bloklayıcı `check:type-coverage` ratchet-i tərəfindən əhatə olunur. Ratchet-ə keçirin və ya artıq olan ikinci `tsc` keçidini silin.
- `test:vitest:ui` (hazırda **bloklayıcıdır**) — əvvəlcədən mövcud uğursuzluqlar `vitest.config.ts` daxilində `// #8618` izləmə şərhləri ilə açıq şəkildə istisna edilib; yeni uğursuzluqlar işi uğursuz edir.
- `check:secrets` (gitleaks, 3 sənədləşdirilmiş false-positive üzrə bloklayıcı ratchet dondurulub) — 0-a çatmaq üçün həmin 3 nümunəni allowlist-ə əlavə edin və ya məsləhət xarakterli səviyyəyə endirin. GitHub-un daxili secret-scanning yoxlaması + `check:public-creds` ilə üst-üstə düşür.
- `check:pr-evidence` (bloklayıcı, PR gövdəsindəki mətn üzrə grep edir) — false-positive riski yüksəkdir; silinərsə Hard Rule #18-in tətbiqini zəiflədir, buna görə bu, həqiqi siyasət qərarıdır.
- `semgrep` (müstəqil məsləhət xarakterli) — OWASP ailələri üzrə CodeQL ilə üst-üstə düşür; baseline-ını ratchet-ə qoşun və ya silin.

## Əlaqədar Sənədlər

- Təchizat zənciri (mənbə, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — açar dəsti paritet qapısı

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, iş `i18n-ui-coverage`). Hər `src/i18n/messages/<locale>.json` nin yarpaq açar dəstini `en.json` ilə müqayisə edir və açarın nə vaxt əlavə olunmasından asılı olmayaraq, hər hansı olmayan və ya əlavə yarpaqda uğursuz olur. `__MISSING__:` yer tutucuları indiki kimi sayılır (onların məzmunu nisbət qapısının işidir). Bu, iki diff-based/percentage qapısının mütləq tamamlayıcısıdır: `check-ui-keys-coverage` hər bir yerli üçün 80% mərtəbə tətbiq edir ( ~ 13.000-dən 43-ü olmayan düymə hələ də 99.7% oxunur) və `check-new-key-coverage` yalnız PR `en.json` a əlavə etdiyi düymələri mühakimə edir. Şöbənin kəsildiyi günün `en.json` -dən yerli qrup yaradılır və baza açarları əlavə etməyə davam edərkən günlərlə tərcümə olunur; toplu PR özü heç bir açar əlavə etmir, buna görə də 1-ci qrup (#13044) doqquz yerli dildə 43 düymə, 2-ci qrup (#13660) səkkizdə 10 düymə qısa olduqda (2026-09-15) hər iki bacı səssiz qaldı. Qırmızı rəngi `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` ilə düzəldin; `extra` yarpağı mənbənin onu atması deməkdir — `sync-ui-keys` onu buraxır (`--prune-extra`, standart). `--warn` xəbər verir. `--catalog=cli` eyni müqayisəni `bin/cli/locales` (`npm run i18n:check-keys:cli`) üzərində aparır; hər iki addım `i18n-ui-coverage` işdə yaşayır. Mütləq yoxlama yalnız buraxılış rejimidir: PR funksiyası `SKIP reason=pr-mode` görür və düzəliş buraxılış yeniləməsində və ya tərcümə dalğasında işləyir, heç vaxt PR funksiyasında deyil; Yerli kataloqları dəyişdirən PR onların hər birini birləşmə bazasına qarşı mühakimə etdi ( `i18n-ui-coverage` işi altında "İki rejim" bölməsinə baxın).

#### `check-new-key-coverage` — yeni açar i18n qapısı

`check-ui-value-drift` bacısı. Bu bir İngilis dəyərini tutur** yenidən yazılmışdır** onun tərcümələri geridə qalarkən; bu bir ingilis açarını tutur** əlavə etdi** bəzi yerlilər bunu heç vaxt qəbul etməsə də.

`check-ui-keys-coverage` bu sinfi görə bilmir: o, hər bir dil üçün faiz dərəcəsini tətbiq edir və ~ 13,000-dən on bir yox düyməsi əhatə dairəsini 99,9% təşkil edir. Hər dil üzrə faiz "bu xüsusiyyət tərcümə edilməmiş şəkildə göndərilmiş" — ifadə edə bilməz.

Kodlaşdırdığı hadisə: Orkestrasiya Canvasının 3-cü Fazası on bir açarını o zaman mövcud olan 42 yerli dilə tərcümə etdi. Saatlar sonra Aİ-dilli paket (#13044) repo 51 yerə apardı və doqquz yeni gələn (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) onları heç vaxt qəbul etmədi. `deepMergeFallback` ingilis dilini olmayan açarı əvəz edir, ona görə də uğursuzluq rejimi boş UI — real deyil, tərcümə olunmamış UI idi və konstruksiyaya görə səssiz idi.

Qardaşı kimidir** fərqindən xəbərdar** , birləşmə bazasında ingilis dilini işləyən ağacla müqayisə edərək, əvvəlcədən mövcud boşluqlar donmuş qalır və qapının işə salınması üçün miqrasiya tələb olunmur.

**`__MISSING__:<english>` markeri onu qane etmir (2026-09-17 tarixindən).** Əvvəllər sənədləşdirilmiş təxirə salınmış — idi, səkkiz funksiya PRs 2026-09-16 tarixində 61 açar əlavə edənə və tərcümə etmək əvəzinə markeri bütün 65 dilə möhürləyənə qədər iş vaxtı ingiliscə — düzəltmək üçün geri düşür: bu darvaza hər birini qəbul etdi, heç bir şey PRs maneə törətmədi və hər kəs translate nisbəti uğursuz oldu. (pt-BR 3,2 % > 2,5 % + 0,5). Marker indi olmayan tərcümə kimi qiymətləndirilir. Buraxılış rejimi yalnız 11-13-2026-cı il tarixindən etibarən: PR funksiyası `SKIP reason=pr-mode` görür və buraxılış PR (`BASE_REF=origin/main`) zamanı qapı dövrə əlavə edilmiş hər düyməni mühakimə edir. Buraxılış yeniləməsində qırmızı rəngi və ya `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ilə tərcümə dalğasını və ya `npm run i18n:translate-new-keys` ilə paralel olaraq bütün yerliləri düzəldin (`scripts/i18n/translate-new-keys.sh`, ayrılmış-safe, `OMNIROUTE_TRANSLATION_*` env olmadan başlamaqdan imtina edir). İngilis dilində qalmalı olan açar (saxlanmış product/engine/flag adı) `scripts/i18n/untranslatable-keys.json` ə aiddir, heç vaxt markerin arxasında deyil. `vi` markerləri birbaşa qadağan edir (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — park edilmiş sınaq qapısı

`vitest.config.ts`-nın `exclude` siyahısındakı fayl işləməyən bir testdir və ağacı oxuyan hər kəs üçün əhatə kimi görünür. Şərhin arxasında toplanmış altmış iki fayl `// #8618 — pre-existing failure; remove this exclusion when fixed`. Məsələ #8618 11-08-2026-cı il tarixində bağlandı, izlədiyi siyahı 45 girişdən 62-yə yüksəldi, hər yenisi ölü məsələyə işarə edən şərhi miras aldı. Siyahı nəhayət fayl üzrə ölçüləndə (#13204),** 62-dən 51-i mənbə dəyişikliyi olmadan cari ağaca qarşı keçdi** .

Qapı (a) izləmə problemini adlandırmaq və (b) ölçülmüş statusu ilə `config/quality/vitest-exclusions.json` -da görünmək üçün real faylı həll edən hər bir istisna tələb edir, ona görə də birinin əlavə edilməsi 60 girişli massivdə daha bir sətir deyil, xüsusi faylda nəzərdən keçirilə bilən fərqdir. O ~ 10 dəqiqəyə başa gələn və dövri işə aid olan xaric edilmiş — testlərini qəsdən təkrar etmir; inventarların hər birinin sonuncu ölçüldüyü zaman qeydləri.
