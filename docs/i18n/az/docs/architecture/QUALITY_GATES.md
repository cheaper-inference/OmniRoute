# Quality Gates Reference (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Bu sənəd OmniRoute-da bütün CI keyfiyyət qapıları üçün əsas istinaddır.
O, hər bir qapını, qapının nəyi yoxladığını, hansı CI tapşırığında işlədiyini, ratchet baza səviyyəsindən, yoxsa keçdi/qaldı siyasətindən istifadə etdiyini və yığmanı bloklayıb-bloklamadığını, yaxud yalnız tövsiyə xarakterli olub-olmadığını təsvir edir.

Qısa xülasə və icazə siyahısı siyasəti üçün `AGENTS.md` faylındakı "Keyfiyyət Qapıları və Ratchet-lər" bölməsinə baxın. Eyni sistemin kritik qiymətləndirilməsi, yetkinlik təsnifatı və alətdən asılı olmayan təkrarlama planı üçün
[Keyfiyyət Qapıları üzrə Təlimata](../ops/QUALITY_GATE_PLAYBOOK.md) baxın.

---

## Gate inventar və icra profilləri

### Namizəd qəbulu

CI və Quality Gates iş axınlarının hər biri sabit qərar verir: `Gate / CI` və `Gate / Quality`. Onların versiyalı qəbul siyasəti tələb olunan və ya məsləhət xarakterli hər bir yuxarı işi sadalayır. Müvafiq tələb olunan iş uğur qazanmalıdır: çatışmayan, ləğv edilmiş, atlanmış, gözlənilən və naməlum nəticələr PASS qura bilməz. Etibarlı yalnız sənədlər və ya yalnız kataloq üçün təsnifat kod zolağının qeyri-mümkün olmasına səbəb ola bilər; kodu olmayan PR bunun əvəzinə `test-doc-pinned` işinə borcludur (şərt `pr-without-code`); PR layihəsi qəbul edilmiş namizəd deyil. `hotfix` etiketi sübutdan imtina etmir.

Hər iki iş axını PRs main/release filiallarına əhatə edir, `main`-ə itələyir, əl ilə göndərmə və qrup hadisələrini birləşdirir. Tam seçimi itələyin, göndərin və birləşdirin. `release/**` -yə təkanlar onları işə salmır (10-18-2026): hər bir dəyişiklik artıq öz PR də matrisi işlətdi və birləşdirilən birləşmə Release-Green-in işidir (`docs/ops/RUNNER_BOX.md` → Hosted zolaq). Çəngəllər və birləşmə qrupları, əks halda öz-özünə yerləşdirilən qaçışçıları seçən işlər üçün yerləşdirilən qaçışçılardan istifadə edir; buraxılışdan əvvəl kifayət qədər yerləşdirilmiş tutum yoxlanılmalıdır.

Adi bir PR sürətli seçimi idarə edir. Qəbul siyasətinin `full-code` zolaqları (paket artefaktı, Electron tüstüsü, Bun SQLite, ekosistem və protokol müştəriləri) yalnız Mergify növbə qaralamasında və ya tam dövrədə işləyir: `gh workflow run ci.yml --ref <branch>`. İnteqrasiya dəsti (`test-integration`, iki parça) 2026-11-28 tarixində həmin zolaqları tərk etdi və hər bir hazır kod PR üzərində işləyir: o, yalnız omni-növbə toplusunda işlədiyi halda, inteqrasiya testini pozan PR öz başına yaşıl, partiyada isə qırmızı idi.

Brauzer E2E (`test-e2e`, doqquz parça, şərt `e2e-surface`) eyni səbəbdən 29-11-2026 tarixində onları tərk etdi: #21442 tablosuna modal dəyişdi, öz CI -də E2E atladı və omni-növbə toplusunda spesifikasiyanı uğursuz etdi. Tam işləmə hələ də onu yalnız testlər üçün nəzərdə tutulmayan kodla hər fərq üçün işlədir. Hazır PR onu idarə edir və fərq E2E səthinə toxunduqda `Gate / CI` bunu tələb edir; digər PRs onu keçin. Səth həm işin `if`, həm də qəbul şərtləri tərəfindən oxunan `e2eSurface` ( `scripts/quality/classify-pr-changes.mjs` ilə `touchesE2eSurface()` ) olan bir təsnifat çıxışıdır. O, əsas ucun üstündə PR nun nə dəyişdiyini oxuyur: birləşmənin faylları onun birinci valideyninə (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ilə ötürülür) qarşı yoxlamaları həyata keçirir. Digər bayraqlar `base.sha..head.sha` oxuyur və fərqli olan bazanın arxasındakı PR də budaq nöqtəsindən bəri bazanın nə dəyişdiyini əks etdirir (#21344, 103 arxada: 8-ə qarşı 333 fayl). Birləşmə öhdəliyinin siyahısını oxumaq mümkün olmadıqda, `e2eSurface` `true` olur. Səthi:

- interfeys: `ui` dəyişdirmə domeni (`src/app/(dashboard)/**` və `src/shared/components/**`), `src/app/**` qalan hissəsi `src/app/api/**` olmadan və marşrut idarəçiləri olmadan (iş panelindən kənar səhifələr, tərtibatlar, `globals.css`, xəta səhifələri) və satıcı dəsti `packages/ui-kit/**`, hər bir halda onların testləri və sənədləri olmadan;
- hər səhifədən keçən girişlər: `src/proxy.ts` və `src/server/authz/**` (authz boru kəməri hər səhifəyə girişi, `/login` yolu daxil olmaqla qərar verir), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` və ya `@playwright/test` qabarı proqramı və ya paketin öz koşucusunu dəyişir), `src/i18n/request.ts`, sənədləri olmayan və `src/i18n/routeNamespaces.generated.json`;
- paketin öz faylları: orada `*.test.*` faylları olmayan `tests/e2e/**` (`ecosystem`, `protocol-clients` və `system-failover` digər işlərə aiddir; Playwright-in `testMatch` -si `**/*.spec.ts` dır, buna görə də onların idxal etdikləri texniki xüsusiyyətlər və onların yanındakı modullar vacibdir), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` və `scripts/dev/run-next-playwright.mjs` (server Playwright ).

Qəsdən kənarda qalıb, belə ki, belə bir PR hələ də omni-növbə toplusunda ilk olaraq E2E xüsusiyyətlərinə cavab verir:

- tək `package.json` : onun skriptləri tez-tez dəyişir və tətbiqi dəyişmir (asılılıq zərbəsi də `package-lock.json` dəyişir, bu da nəzərə alınır);
- `public/**`: serverin olduğu kimi xidmət etdiyi statik fayllar;
- `src/i18n/messages/**`: yalnız kataloq üçün diff kod deyil, ona görə də E2E işinin tələb olunan quruluşu bunun üçün işləmir və tərcümə dalğası buraxılışa aiddir;
- paylaşılan qarmaqlar və bu yollardan kənar mağazalar: heç bir yol prefiksi idxal qrafiki olmadan onları məhdudlaşdırmır;
- arxa kod: `src/app/api/**` və hər bir Növbəti marşrut idarəedicisi (`route.ts`, `.tsx`, `.js`, `.mjs`) `src/app/**` altında başqa yerdə, məsələn `src/app/a2a/route.ts` və `src/app/healthz/route.ts`. `src/app/(dashboard)/**` altında işləyən idarəçi `ui` domenində qalır.

Bu vəziyyətdən bəri `Gate / CI` dən əvvəl doqquz parçaya borclu olan PRs, səthdə PRs xüsusiyyətinə əlavə olaraq:

- PR to `main`, layihəni tərk etdikdən sonra: onun birləşmə öhdəliyi bütün dövrü daşıyır;
- birləşməsi interfeys faylını və ya yuxarıdakı qeydlərdən birini gətirən PRs -geri sinxronizasiya (`main` növbəti `release/vX.Y.Z` yə );
- `config/quality/e2e-timings.json` dəyişdikdə `chore/derived-refresh` dən robot PR.

Hər bir JSON qəbzi yoxlanılmış SHA, iş axını və cəhdi müəyyən edir. CLI checkout/event SHA uyğunsuzluğunu rədd edir. İş axını testləri siyasət üzvlüyünü hökm işinin `needs` siyahısına bağlayır ki, yeni və ya çıxarılan zolaq səssizcə yoxa çıxmasın. Qəbzlər nəşr, yerləşdirmə və ya mövcud məsləhət skanerinin daxili hissələrini deyil, öz iş axınını əhatə edir. Filial qaydalarında hər iki çek adının aktivləşdirilməsi ayrıca inzibati dəyişiklikdir; Bu işləri əlavə etmək özü bir şöbəni qorumur.

### Növbəni birləşdirin

> **2026-11-19: the Mergify merge queue is retired** (owner's decision). `.mergify.yml` no longer defines a queue and refuses the Mergify commands that merge or rewrite a pull request. Release PRs are merged by hand under the repository ruleset "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) until omni-queue runs in live mode, and through omni-queue after that ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). The workflow handling of Mergify drafts described below is still in `ci.yml` and `quality.yml`, but no Mergify draft is opened any more.

`queue` etiketi Birləşdirmə növbəsinə (`.mergify.yml`) PR göndərir. Mergify `mergify/merge-queue/` filialında qaralama PR açır, CI orada tam seçimi işə salır və `Gate / CI`, `Gate / Quality` və `Merge integrity (changelog + generated skills)` keçəndə orijinal PR birləşir.

Dequeue sonra, bir təkan həmişə PR requeue deyil. Bu barədə `@mergifyio queue` şərh edin.

### PR title/body redaktə edir və yenidən hədəfləyir

`ci.yml`, `quality.yml` və `api-route-typecheck.yml` GitHub iki fərqli şey üçün göndərdiyi `pull_request` `edited` hadisəsini dinləyir:

- **Baza dəyişikliyi** (hər buraxılış-dondurulmada olduğu kimi yenidən hədəf). Tədbir `changes.base` daşıyır. Qaçış paylaşılan paralellik qrupundan istifadə edir, ona görə də köhnə bazada köhnəlmiş işi ləğv edir. `synchronize` kimi, GitHub-nin PR-nin sınaq birləşməsini yoxlayır, lakin yenidən hədəf həmişə birləşməni yenidən qurmur: buraxılış-dondurulma zamanı GitHub birini 12 saatdan daha gənc saxlayır və qaçış köhnə bazanı yenidən sınaqdan keçirir. `scripts/release/rehome-open-prs.mjs` həmin 12 saatı gözləyir və onun `--recheck` CI köhnə bazada sonuncu işləyən PRs sadalayır. Qayda `scripts/release/lib/test-merge.mjs` dədir.
- **Başlıq və ya əsas redaktə** (`changes.title` və ya `changes.body`, `changes.base` yoxdur). Botlar hər çəkmə sorğusu üçün bir neçə edir: Mergify növbə xülasəsini qaralamalarına, xülasəsini CodeRabbit, Blacksmith proqramı altbilgisinə yazır. Belə bir qaçış özünün paralellik qrupunu (`-metadata-edit-<run_id>`) götürür, ona görə də eyni başlıqdakı real qaçışı ləğv edə bilməz və `Merge integrity` daxil olmaqla hər bir iş atlanır. Qaçış `skipped` yekunlaşdırır.

Heç bir dəyişikliyin adını daşımayan `edited` hadisəsi hər şeyi idarə edir.

Atlanmış iş qiymətləndirilməmiş `name:` ifadəsi ilə adlandırılır, buna görə də istehlakçının çekini adla oxuduğu hər bir işin (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ifadə adı var. Redaktə əməliyyatının atlanan işi heç vaxt tələb olunan adı almır və həqiqi qaçış yoxlaması filial qaydaları, Birləşdirmə və omni-növbə üçün həmin adın ən yenisi olaraq qalır. Tələb olunan adla buraxılmış çek, filial qaydalarına keçildiyi kimi və Birləşdirmədə uğursuz kimi oxunacaq, bu da birində #18961 sıradan çıxardı (2026-11-04). omni-növbə `skipped` ilə nəticələnən qaçışın həmin başdakı real qaçışları əvəzləməsinə imkan vermir ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Müqavilə `tests/unit/ci-mergify-candidate.test.mjs` və `tests/unit/merge-queue/workflows.test.mjs` tərəfindən bağlanır.

### Qəbul reduktorunda saxlanılan sübut

`scripts/quality/validate-release-acceptance.mjs` təchiz edilmiş planı və onun təzahürlərini azaldır; planın tam buraxılış boru kəmərini əhatə etdiyini müəyyən etmir. Onun hesabatları açıq şəkildə `releaseAcceptance: false` təyin edir, hətta bu plan `VERIFIED` olduqda belə. `release-acceptance.yml` iş axını hələ də real quruluş, paket, açılış və ya tanıtım qəbzləri deyil, kölgə qurğularından istifadə edir.

CLI saxlanılan sübutları yoxlamaq üçün `--evidence-root` tələb edir. Fayllar `<evidence-root>/<artifact_id>/<member>` kimi həll edilir və SHA-256 kimi hashed olunur. Sübutsuz PASS qeydi, itkin və ya dəyişdirilmiş fayl, təhlükəli yol və ya simvolik əlaqə yoxlamanın qarşısını alır. Çatışmayan fayllar boş uğurlu qeydlərə bərabər deyil. Mövcud SHA/run/attempt çekləri müstəqil olaraq qalır: uyğun baytlar köhnə qəbzi xilas edə bilməz. Fayl bütövlüyü icranın həqiqiliyinə və ya artefaktın təşviqinə sübut deyil.

### Statik skan edilmiş inventar

Versiyalaşdırılmış npm-ləqəbli inventar və statik-skan üzvlüyü `config/quality/gate-manifest.json`-da yaşayır. Skript adlarını və `package.json` qarşı dəqiq əmrləri təsdiqləmək üçün `npm run check:gate-manifest` işə salın; əlavələr, silinmələr və komanda sürüşməsi həm yerli çəngəl, həm də CI-də dəyişiklik təsnifatı işlərini uğursuz edir. Ləqəb iş axını işi, matris nümunəsi və ya sınaq işi deyil: bu saylar bir-birini əvəz edə bilən kimi təqdim edilməməlidir.

Seçilmiş ləqəbləri icra etmədən yoxlamaq üçün `npm run quality:scan -- --list` və ya `npm run quality:scan:fast -- --list` istifadə edin. Qaçışçı npm giriş nöqtəsini çağırır, ona görə də onun işləmə vaxtı (konfiqurasiya edilmiş Bun daxil olmaqla) saxlanılır. Manifest həmin profillərdən kənar ləqəbləri ayrıca çağırılmış kimi qeyd edir və baxım əmrləri yalnız oxumaq üçün skan profillərində qadağandır.

Bu profillər yalnız statik taramanı əhatə edir. Onlar məhsul testlərini, əhatə dairəsini, qablaşdırmanı, xarici yoxlamaları və ya namizədin tam buraxılış qəbulunu təsdiq etmir. İş axınının qəbulu əlaqəli `config/quality/admission-policy.json` və `scripts/quality/admission-verdict.mjs` istifadə edir. Buraxılış-müşahidəçi profilləri ayrı qalır; onların müvafiq çek və qəbzlərini müstəqil şəkildə yoxlayın. Tam müşahidəçinin statik əmrləri `audit:deps`, mutasiya testi seçimi və tərcümə yoxlamaları daxil olmaqla `config/quality/release-green-static-profile.json`-də elan edilir. Yükləyici package.json və modelləşdirilmiş CI/Quality bəyannamələrinə qarşı npm əmrlərini təsdiq edir; o, arqument kimi qabıq işarələrini yerinə yetirmək əvəzinə drifti rədd edir. Tələb olunan skaner SKIP/INCOMPLETE çıxışı PASS qura bilməz. Profil öz xarici istisnalarını qeyd edir və yerləşdirilən əhatə dairəsini, sınaq matrislərini, paket və ya yerləşdirmə sübutlarını əvəz etmir. Aşağıdakı nəsr inventar bir keçiddir, əslində bir qapının işlədiyini sübut etmir.

Skriptlər `scripts/check/` (siyasət qapıları) və `scripts/quality/` (ratchet engine) altında yaşayır. Həqiqətin CI mənbəyi `.github/workflows/ci.yml` dir.

### PR sürətli yolunu buraxın (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs üzərində CI tamamlayır, `main` yə itələyir, qrupları göndərir və birləşdirir. PRs yol filtrli sürətli yoxlamalardan istifadə edir. Daimi əlil olan dublikat quruluş silindi; real build/package/boot çekləri CI-da qalır. Vahid dəsti və vitest yalnız CI də işləyir (`Unit Tests (N/16)` və `Vitest`).

| İş                                               | Əhatə dairəsi                                                                                                       | Bloklama                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs və docs-all                                                                            | Bəli                             |
| `Fast Quality Gates`                             | PRs kodu; statik yoxlayır, heç bir ci.yml işi, yeni kod ratchets, TS7 ratchet, unudulmuş qardaş testləri (məsləhət) | Bəli                             |
| `Impacted unit tests (TIA shadow)`               | PRs kodu; bölmə #8084 ( `Gate / Quality` xaricində) üçün sübut kimi dəyişiklik təsirlərini sınaqdan keçirir         | yox                              |
| `Merge integrity (changelog + generated skills)` | Qaralama olmayan PRs; dəyişiklik jurnalı və yaradılan bacarıq sinxronizasiyası                                      | Bəli, çəngəllər də daxil olmaqla |

#### Unudulmuş qardaş testləri hesabatı

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` -nin məsləhət addımı kimi işləyir və test-təsir xəritəsinin arxasında idxal həlledicisini yenidən istifadə edir. Hər dəyişdirilmiş istehsal modulu üçün, namizəd testi çəkilmə tələbi fərqində olmadıqda, deterministik `changed module/symbol -> static consumer -> candidate sibling test` zəncirləri haqqında məlumat verir. Markdown xülasəsi və JSON nəticəsi hər hansı bloklama yayımından əvvəl kalibrləmə üçün `forgotten-sibling-tests` iş axını artefaktı kimi saxlanılır.

Barelin təkrar ixracı və dinamik idxalı yalnız həlledici diaqnostikadır; onlar heç vaxt bloklayan tapıntı yaratmırlar. Nəzərdən keçirilmiş istisnalar `config/quality/forgotten-sibling-allowlist.json`-da yaşayır. Hər bir giriş istehlakçı və namizəd testini adlandırmalı, konkret əsaslandırma verməli və GitHub məsələsini əlaqələndirməlidir və ya sorğunu çəkməlidir. Səhv tərtib edilmiş girişlər bağlana bilmir. İstisnalar silinmiş namizəd testini və ya `.skip`/`.todo` əlavə edən fərqi sıxışdıra bilməz; iddianın zəifləməsi və digər maskalanma müstəqil şəkildə bloklanan `check:test-masking` qapısına məxsus olaraq qalır.

### İş: `lint`

Qəbul edilmiş PRs -da `main` və ya `release/**` kod dəyişiklikləri üçün çalışır. Bloklar uğursuzluqla birləşir.

| Skript (`npm run ...`)            | Doğrulayır                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Bloklama                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Node.js versiyası dəstəklənən diapazondadır                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bəli                                     |
| `check:cycles`                    | Bütün `src/` + `open-sse/` üzrə dövri idxal (AST əsaslı, tsconfig `paths` həll olundu). Çılpaq hər hansı bir dövrə mövcud olduqda 1-dən çıxır ( #15281 dən bəri uğursuz bağlanıb) və SCCs siyahıya alır. `check:cycles:ratchet` ( CI nə işləyir) sayı `quality-baseline.json` — -da `metrics.cycles` tavanını aşdıqda bloklanır, `direction: down`, ona görə də yalnız düşə bilər (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Bəli (ratchet)                           |
| `check:boundary`                  | `open-sse → src` birləşməsi: mühərrikdən proqrama unikal fayldan fayla idxal (`scripts/quality/measure-boundary.mjs`; kənar siyahı v4 core/module-split remediation backlogudur). Çılpaq = məsləhət hesabatı ( `quality:boundary` ilə eyni). `check:boundary:ratchet` ( CI nə işlədir, həmçinin `quality.yml` sürətli qapılar ratchet döngəsində) bloklar hesablama `quality-baseline.json` — -da `metrics.boundaryOpenSseToSrc` tavanını aşdıqda bloklanır 771, `direction: down`; `--update` yalnız onu aşağı salır; PRs üzrə baza-nisbi (`--base-ref`, aşağıya baxın)                                                                                                                                                                                                                                                                                                                                                                                               | Bəli (ratchet)                           |
| `check:route-validation:t06`      | Zod sxemləri bütün marşrutlarda mövcuddur (Tier 6 siyasəti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bəli                                     |
| `check:any-budget:t11`            | `@ts-expect-error // any` sayı büdcədən çox deyil (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Bəli                                     |
| `check:provider-consistency`      | `providers.ts` -dakı hər bir provayderin `providerRegistry.ts` -də uyğun girişi var (və əksinə, icazə verilən siyahıda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bəli                                     |
| `check:model-lifecycle`           | Əl ilə saxlanılan üç marşrutlaşdırma cədvəli yoxlanılmış həyat dövrü snapshotuna (#11503) uyğun olaraq qalır: `FITNESS_TABLE` (`taskFitness.ts`) `REGISTRY` nin istiqamətləndirə biləcəyi heç bir təqaüdçü identifikatoru hesab etmir; hər bir `BUILT_IN_ALIASES` hədəfi `REGISTRY` -də mövcuddur və təqaüdçü-id snapshot-da yoxdur; `REGISTRY` də olan hər bir təqaüdçü identifikatoru yönləndirilir və ya `allowedRetiredInCatalog`-da siyahıya alınır; və həmin snapshotda heç bir `DEFAULT_DEGRADATION_MAP` mənbəyi və ya hədəfi təqaüdə çıxmış görünmür. Bu, bir modelə hazırda canlı yuxarı axının xidmət etdiyini sübut etmir. Oflayn —, `config/quality/model-lifecycle.json` ilə əl ilə yenilənmiş `npm run quality:refresh-model-lifecycle` ilə müqayisə edir (şəbəkə; CI-ə qoşulmayıb). `allowedRetiredInCatalog` yandırılmış cırcırdır: yalnız izləmə problemi olan bir giriş əlavə edin.                                                                  | Bəli                                     |
| `check:fetch-targets`             | Müştəri tərəfi `src/` -də hər bir `fetch("/api/...")` real `route.ts`-ə həll olunur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Bəli                                     |
| `check:deps`                      | Repodakı hər `package.json` üzrə bütün `npm install` -able depsləri `dependency-allowlist.json` dədir; yeni açılmış və ya əyilmiş paketlər işarələnib                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Bəli                                     |
| `audit:deps`                      | bütün beş müstəqil kilid faylının npm auditi (root, Electron, OpenCode plaginləri v1/v2 və provayder). Yüksək və kritik məsləhətlər bu köklərin `package.json` və ya `package-lock.json` dəyişdirən çəkmə sorğusunu və hər bir qeyri-PR qaçışını bloklayır (gecə Release-Green əsas-qırmızı açır); digər çəkmə sorğuları xəbərdarlıq alır. Nəzərdən keçirilmiş, `config/quality/dependency-audit-exceptions.json` də ( `check:vuln-ratchet` ilə paylaşılan) müddəti bitən istisnalar yalnız inkişaf etdirici paketin sadalanan, kritik olmayan tövsiyələrini əhatə edə bilər; aşağıda "Asılılıq üzrə məsləhət istisnaları"na baxın. Çatışmayan və ya uğursuz auditlər INCOMPLETE və blokdur. Hər əhatə dairəsi üzrə kilid hashləri və hesabatlar saxlanılır.                                                                                                                                                                                                           | Bəli                                     |
| `check:lockfile`                  | Hər izlənilən `package-lock.json` (kök, Electron və OpenCode paketləri) — https reyestrinin bütövlüyü, tamlıq hashləri, paket adına uyğun ünvanlar, heç bir host ləğv edilmir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bəli                                     |
| `check:licenses`                  | istehsal asılılıqları üçün SPDX lisenziya icazəli siyahısı                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Bəli                                     |
| `check:tracked-artifacts`         | Quraşdırma artefaktları/təsdiq edilmiş `node_modules` simvolik keçidləri yoxdur (həmçinin husky pre-commitdə işləyir; pre-push qəsdən yüngül — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Bəli                                     |
| `check:ai-attribution`            | PR commits, başlıq və ya gövdə — Hard Rule #16 ( PR→ `release/**` — üçün `quality.yml` fast-gates loopunda hadisə yükünü oxuyur, no-op off PRs — və in PR stepqzqzqz- `ci.yml` PR→AI/bot `Co-Authored-By` ya AI nəsli altbilgisi yoxdur.`main` həmçinin husky `commit-msg` hook #14436;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | Hər Vitest istisnası izləmə problemini adlandırır və `config/quality/vitest-exclusions.json` (#13204) - da görünür                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bəli                                     |
| `check:file-size`                 | Mənbə fayllar ( `src/`, `open-sse/`, `electron/`, `bin/` də `.ts`/`.tsx` ) `cap` daxilində və test faylları (`*.test.ts(x)`) `testCap` daxilində qalır; `file-size-baseline.json` (`frozen` / `testFrozen`) ilə dondurulmuş fayllar qeydə alınmış ölçüsünü keçməməlidir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bəli                                     |
| `check:error-helper`              | executors/handlers -da səhv cavabları `buildErrorBody()` / `sanitizeErrorMessage()` istifadə edir (Sərt Qayda #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bəli                                     |
| `check:migration-numbering`       | Miqrasiya fayl adları: köhnə `001`–`241` seriyası dondurulur və yeni fayllar `YYYYMMDDHHMMSS_<description>.sql`. PR bazasına qarşı o, silinmiş miqrasiyanı, uyğunluq girişi olmayan dəyişdirilmiş miqrasiyanı və son sxemi işləməyən sıradan çıxmış və ya redaktə edilmiş köçürməni rədd edir. Həm də öhdəçilik `src/lib/db/migrations/` altında fayl hazırladıqda (yalnız adlar, dublikatlar və dondurulmuş seriyalar; baza ilə müqayisə CI — #20578-da qalır) husky pre-commit hook-da işləyir.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:public-creds`              | `publicCreds.ts` xaricində hərfi OAuth `client_id`/`client_secret` və ya Firebase Veb düymələri yoxdur (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bəli                                     |
| `check:db-rules`                  | `src/lib/db/` modulları xaricində xam SQL yoxdur; `localDb.ts` -dən barel idxalı yoxdur (Sərt Qaydalar #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bəli                                     |
| `check:known-symbols`             | Göndərmə cədvəllərində qeydə alınmış provayder icraçıları, marşrutlaşdırma strategiyaları və tərcüməçilər — diskindəki fayllarla uyğun gəlir, yetim və ya elan olunmamış simvollar yoxdur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Bəli                                     |
| `check:route-guard-membership`    | Uşaq prosesi yaradan hər marşrut `isLocalOnlyPath()` (Sərt Qaydalar #15/#17) ilə təsnif edilir.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Bəli                                     |
| `check:test-discovery`            | Repodakı hər bir `*.test.ts` / `*.spec.ts` faylı ən azı bir sınaqçı tərəfindən toplanır (ratchet: `test-discovery-baseline.json` -dəki yetim siyahı yalnız kiçilə bilər)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bəli                                     |
| `check:test-tla-order`            | `tests/unit` altında heç bir `node:test` faylı testi qeydə almır, yüksək səviyyəli `await` vurur, sonra daha çox qeyd edir (#18045; ratchet: `test-tla-order-allowlist.json` yalnız kiçilə bilər)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Bəli                                     |
| `check:agent-skills-sync`         | Yaradılmış agent bacarıqları artefaktları onların mənbə kataloquna uyğun gəlir (drift yoxdur). Buraxılış rejimi hər bir bacarığı yoxlayır; funksiya PR (`pr` rejimi) yalnız yaradılan mətni redaktə etdiyi bacarıqları yoxlayır — Bax [Yaradılmış fayllar və əldə edilmiş əsas xətlər](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | Provayder logos/assets qeydə alınmış mənşə qeydini daşıyır                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `lint:json`                       | JSON konfiqurasiya faylları repo lint qaydalarını təhlil edir və təmin edir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | səhvsiz TypeScript tərtibi (yalnız məsləhət xəbərdarlıqları)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Bəli                                     |
| `typecheck:noimplicit:core`       | Ciddi `noImplicitAny` — gələcəyə baxan; bir çox əvvəlcədən mövcud olan zəng saytlarının hələ də qeydlərə ehtiyacı var                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **Məsləhət** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` (#7033) üçün əhatə olunmuş `src/app/(dashboard)/**` `typecheck:core` — nin seçilmiş 27-fayl icazəli siyahısına heç bir idarə paneli TSX daxil deyil və `next build` heç vaxt onu yazın-yoxlamır (`next.config.mjs` `ignoreBuildErrors: true` təyin edir), ona görə də orada yetim identifikator reqressiyaları görünmürdü (#6625/#6909CI. Dondurulmuş per-file/per-TS-code sayının baza xəttinə qarşı fərqlər (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` ilə eyni köhnəlmiş tətbiq nümunəsi ) — yalnız əsas hesabdan kənar NEW səhvləri qapıdan keçmir; əvvəlcədən mövcud xəta düzəldildikdə `--update` ilə aşağı salın.                                                                                                                                                                                                                                                                                                         | Bəli                                     |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), səth `typecheck:core`-nin 27-fayl icazəli siyahısı və idarə paneli qapısı üzərində tam tətbiq istehsal növü yoxlanışı əhatə olunmur. `config/quality/build-typecheck-baseline.json` qarşı fərqlər; yeni və ya yüksəldilmiş (fayl, kod) sayı uğursuz olarsa, aşağı sayı sizdən cırcırlamağı xahiş edir. `--force-regressions` qəbul edilmədikcə yeni və ya yüksəldilmiş cütlük işlədiyi halda `--update` imtina edir və `--force-nocheck` keçməyincə yeni susdurulmuş fayldan imtina edir, beləliklə yaşıllıq əldə etmək üçün baza xəttini genişləndirmək və daimi sükut təmin etmək iki ayrı məqsədli hərəkətdir. Çılpaq `--force` rədd edilir. Həmçinin `@ts-nocheck` üçün qurma sahəsini `config/quality/ts-nocheck-baseline.json` qarşı skan edir, çünki ondan istifadə edən fayl heç bir diaqnostika barədə məlumat vermir və əks halda hər qapıya görünməz olacaq. | Bəli                                     |

#### İki tip yoxlama proqramı fərqli cavab verir

`typecheck:core` və `check:build-typecheck` müxtəlif variantlar altında müxtəlif proqramlar tərtib edir və eyni fayl birində təmiz, digərində isə xətalarla dolu ola bilər.

`tsconfig.build.json` `"strict": false` təyin edir, ona görə də `noImplicitAny` söndürülür. Əsas konfiqurasiya daha sərt seçimlərlə seçilmiş 27 fayldan ibarət icazə siyahısını tərtib edir və hər bir girişin idxal qrafikini izləyir, buna görə də quraşdırma proqramında heç vaxt görünməyən fayllar hələ də orada yoxlanılır.

Nəticə faylın yazıldığını mühakimə edərkən əhəmiyyətlidir:** `check:build-typecheck` altında sıfır diaqnostika sıfır demək deyil** . 26 fayldan `@ts-nocheck` çıxarmaq, qurma proqramında onlardan 23-nü təmiz göstərdi; Onlardan on altısı 120-yə yaxın üstüörtülü səhv aşkar etdi - ciddi birində hər hansı bir səhv. Faylı təmiz adlandırmadan əvvəl hər ikisini yoxlayın.

### İş: `quality-gate`

`lint` sonra (bu, lint işinin ESLint hesabatını oxuyur), vahid parçaları və `test-coverage` ilə paralel olaraq çalışır: əhatə dairəsini gözləmir. Bloklar uğursuzluqla birləşir.

| Skript                       | Doğrulayır                                                                                                                                                                      | Bloklama                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `quality:collect`            | `quality-metrics.json` verir (ESLint warning/error lint işinin hesabatından, OpenAPI və i18n UI əhatə dairəsindən hesablanır; bu işdə əhatə hesabatı yoxdur)                    | Bəli (ratchetdən yuxarı) |
| `quality:ratchet`            | `coverage.*` istisna olmaqla, `quality-baseline.json` -dakı hər bir metrik reqressiya etməyib (`--allow-missing --except coverage.`; ESLint xəbərdarlıqları ≤ bazası)           | Bəli                     |
| `check:duplication`          | Kodun təkrarlanması (jscpd@4) `quality-baseline.json`-da əsas xətti keçmir                                                                                                      | Bəli                     |
| `check:complexity`           | Fayl səviyyəli siklomatik mürəkkəblik həddi keçmir (əsas ESLint `complexity` + `max-lines-per-function`)                                                                        | Bəli                     |
| `check:cognitive-complexity` | Koqnitiv mürəkkəblik ratchet (`eslint-plugin-sonarjs`) — ayrı ESLint keçidi; CI qaçışları hər ikisi tək `check:complexity-ratchets` addımı kimi birləşdirilir                   | Bəli                     |
| `check:dead-code`            | İstifadə olunmamış ixrac/fayllar cırcır (knip) bazaya nisbətən geri qalmır                                                                                                      | Bəli                     |
| `check:compression-budget`   | Sıxılma meyar büdcəsi — hər mühərrik üçün token qənaət mərtəbələri geriləməməlidir                                                                                              | Bəli                     |
| `check:type-coverage`        | Faiz tipli ratchet (`type-coverage`) geri çəkilmir; əsasən `typecheck:noimplicit:core` əhatə edir                                                                               | Bəli                     |
| `check:codeql-ratchet`       | Açıq CodeQL xəbərdarlığının sayı reqressiya etmir ( `gh api` vasitəsilə oxunur; zərif-tokensiz keçin) — yeniləmə kadansı və manuel tetikleyici: aşağıda "CodeQL ratchet"ə baxın | Bəli                     |
| `check:type-scale-ratchet`   | Kit növü miqyası: 12 pikseldən aşağı ölçülər və `src/` -də `font-bold` yalnız aşağı enir (`typeScaleSubFloorSizes`, `typeScaleFontBold`); həmçinin pre-commit qarmaqda          | Bəli                     |

#### Əhatə dairəsi `test-coverage`-da işləyir

`quality-baseline.json` -nin `coverage.*` ölçüləri `quality-gate`-də mühakimə olunmur. `test-coverage` işi ("Əhatə dairəsi") birləşdirilən hesabatı (`coverage/coverage-summary.json`) quran addımdan dərhal sonra onları mühakimə edir:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` adı prefikslə başlayan metrikləri, `--except <prefix>` hər bir digər metrikanı (`scripts/quality/lib/metric-filter.mjs`) saxlayır. `--only coverage.` ilə kollektor əhatə dairəsinin xülasəsini oxuyur və başqa heç nə yoxdur: ESLint gedişi və tüy artefaktı yoxdur, buna görə də `test-coverage` `lint`-dən asılı deyil.
- `test-coverage` -da qaçış sərtdir: onun `--allow-missing` yoxdur, ona görə də hesabatın daşımadığı əsas xəttin `coverage.*` metrikası işi uğursuz edir. Heç bir əsas metrik seçməyən filtr (prefiksdə yazı xətası) sıfır göstəricilərlə keçmək əvəzinə 2-dən çıxır.
- Əsas göstəricinin hər bir metrikası məhz iki işdən biri ilə qiymətləndirilir; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baza xəttini və `ci.yml` oxuyur və iki dilim üst-üstə düşəndə və ya metrikanı tərk etdikdə uğursuz olur.

Niyə bölünmə: `quality-gate` `test-coverage` ni yalnız əhatə dairəsinin xülasəsini oxumaq üçün gözləyirdi, bu da bütün işi CI kritik yolunun sonuna qoydu və onun `--allow-missing` olmaması əhatə dairəsi hesabatını atlanmış əhatə dairəsinə çevirdi. Deterministik raçetlər indi vahid parçalarına və ya əhatə dairəsinə nə baş verirsə, onu idarə edir. Əhatə dairəsi reqressiyası `test-coverage` işini yerinə yetirmir ("Əhatə dairəsi"ni yoxlayın), artıq "Keyfiyyət Ratcheti" yox.

#### Vahid əhatə dairəsi: hər bir parça üçün birləşdirildi

Hər bir `test-unit` parçası öz xam V8 əhatə dairəsini qatlayır və `test-coverage` 16 nəticəni qərar verən hesabata qatlayır. Hər hadisədə (çəkmə sorğusu, təkan, omni-növbəyə namizəd, `merge_group`, göndərmə):

- hər bir parça paketi xam V8 əhatə dairəsi ilə işlədir, onu möhürləyir (`prepare-v8-coverage.mjs pack`), möhürlənmiş artefaktı bir qismən aqreqatda qatlayır (`prepare-v8-coverage.mjs merge-shard`, qəbul, yoxlama və `prepare` istifadə etdiyi qatlama ilə) və onu `coverage-partial-<attempt>-<shard>` kimi yükləyir. Qismən qatlandığı möhürlənmiş xam manifestini daşıyır (`pack-manifest.json`, bayt üçün bayt). Yaşıl parça başqa heç nə yükləməz; qırmızı parça hələ də öz xam fayllarını `failed-unit-coverage-<attempt>-<shard>` kimi yükləyir;
- `test-coverage` hər bir parçanın istehsalçısını `select-v8-coverage.mjs <receipt> 16 partial` ilə seçir (parçanın ən son cəhdi uğurlu, qablaşdırma, birləşmə və yükləmə addımları yerinə yetirildi: xam artefaktların əməl etdiyi qayda, öz qəbz siyasəti `v8-shard-partial-provenance-v1`), həmin 16 hissəni artefakt id-si ilə endirir, onları qatlayır (`prepare-v8-coverage.mjs combine`) və hesabatı əhatə edir. yuxarıda.

Uğursuz bağlanır. `combine` c8 işə düşməzdən əvvəl, qismən çatışmazlıq olduqda, başqa cəhddə, namizəd və ya namizəd olduqda, dəyişdirildikdə (onun qablaşdırılmış və ya xam hashı), qismən adı altında xam artefakt olduqda, qəbzin seçdiyi biri deyilsə, digərlərindən fərqli olaraq başqa yoxlama kökü altında birləşdirildikdə və ya namizəd və ya baytlardan başqa xam girişləri bildirdikdə işi dayandırır. `prepare` və `merge-shard` xam artefakt adı altında qismən imtina edir və hər gözlənilən parça alətli əhatə dairəsi gətirməlidir. Möhürlənmiş manifestə qarşı yoxlama deklarativdir: o, qismən və onun daşıdığı manifestin razılaşdığını sübut edir, nəinki qismən həmin xam fayllardan qatlanmışdır, ona görə də qismən saxtalaşdırılmış və uyğun manifestlə yenidən möhürlənmiş, əvvəllər saxta xam artefakt keçdiyi kimi keçir. `tests/unit/build/v8-shard-partials.test.mjs` və `tests/unit/build/v8-partial-selection.test.mjs` imtinaları qeyd edin; `tests/unit/build/ci-coverage-per-shard.test.mjs` iş axınını bağlayır və addımlarını başdan sona yerinə yetirir.

Həqiqi qaçışlarda ölçüldü (46251359087 və 46277472990): qismən çəkisi 25-29 MB burada qırıntının xam artefaktının çəkisi 2,6-2,8 GB idi. Parça 40-70 s daha çox işləyir: `merge-shard` 55-90 s və onun əvəz etdiyi xam yükləmə 15-26 s çəkir. İçəridə birləşmə ilə ölçülən ən yavaş parça 27,8 dəqiqə çəkdi, `test-unit` limiti 35 (hər hadisə üzrə) altında təxminən 7 dəqiqə. Birləşmə addımının iki tavanı var, ona görə də asılmış birləşmə addımı uğursuz edir və parça hələ də öz xam fayllarını saxlayır: əmr işin qabığının içərisində `timeout --kill-after=30s 300` altında işləyir və addımın 6 dəqiqəlik `timeout-minutes` qaçış agentinin arxa dayanacağı kimi qalır. Namizəd b156-nın 3-cü parçası (iş 142010779551, 30 dəqiqə sonra iş limitində ləğv edildi) asılan zaman agentin tavanı tək başına yanmadı. Onun yığını V8 izolyasiyası üçün 2048 MB təşkil edir: əsas ip və 4-ə qədər yoxlama ipi qaçışçının 16 GB daxilində qalır, burada 8192 MB hər biri 40 GB icazə verir. Vaxt `test-coverage` ilə geri qayıdır: o, artıq xam artefaktları yükləmir (126–259 s; 21,8 GB əvəzinə 211 MB hissəciklər), artıq qaçış diskini ilk olaraq boşaltmır (52–147 s; hosted runnerin 87 GB boşaldılması bu addımdan əvvəl qaçışa getmirdi) və hesabatı daha çox yerinə yetirmir + + 711-764 s çəkir; `combine` 26-29 s çəkdi.

**Rəqəmlərdə bir dəyişiklik.** Parça başına qatlama, hər bir funksiyanın hər ofsetində icra sayındakı hər bir xam daxiletmənin tam qatlanması ilə razılaşır (87,079 funksiya bu işlə müqayisədə, heç biri fərqli saya malik deyil) və s. eyni olan ifadələr, sətirlər və funksiyalar. Qonşu diapazonların necə iç-içə olması ilə razılaşmır: birləşmə kitabxanası hər addımda bərabər saylı bitişik diapazonlara qoşulur, buna görə də yuvalama nümunələrin görüşmə ardıcıllığından asılıdır və c8 diapazonda bir budaq sayır. Həmin dövrədə 1360 daha çox örtülü budaq və 1359 daha çox budaq sayıldı: 84,86% 84,93% (+ 0,07 bal) oldu. Bu, səs-küy deyil, metodun birdəfəlik dəyişməsidir: tam qatın eyni girişlərinin yenidən sıralanması onun budaqlarının sayını 159 xam fayl nümunəsində 10,838-də ən çoxu 5-ə köçürdü. Buna görə əhatə dairəsi hərəkət etmir: `coverage.branches` (əsas xətt 65.08, yuxarı istiqamət) yalnız düşmə zamanı uğursuz olur və `_policy.requireTighten` `false` (sürət mərhələsi) olduqda `--require-tighten` məsləhətdir. Əsas göstərici heç vaxt bu dəyişikliklə deyil, buraxılışla yenidən ölçülür.

**Dəyişdirməyə necə qərar verildi.** Dəyişdirilənə qədər hər bir parça birləşməsi çəkilmə sorğularında, tam qatın yanında kölgədə işlədi və `scripts/ci/compare-v8-coverage-shadow.mjs` ikisini müqayisə etdi (artifakt `coverage-shadow-compare`, 14 gün saxlanıldı). Onun `acceptable` həmçinin filial cəminin ölçülən sıra səs-küyündə (istinadın 0,05%-i) qalmasını tələb edirdi ki, bu da yuxarıdakı yuva fərqi konstruksiyaya görə artıqdır, ona görə də keçidin meyarı `equivalent` dir: eyni girişlər, skriptlər, funksiyalar və mənbə xəritələri, hər ofsetdə eyni say və ifadələr, sətirlər və funksiyalar eynidir. Tam bükülmə (`prepare`, `select-v8-coverage.mjs` bir növ adlandırılmadıqda hələ də xidmət edir) və müqayisə yerli istifadə üçün qalır: eyni möhürlənmiş xam artefaktları hər iki şəkildə qatlayın və müqayisə edin.

**Məlum həddi.** Qismən heç bir transformasiya sübutu daşımır, ona görə də `combine` mənbənin bir parçasının planını digərininkinə proyeksiya edə bilməz: o, müxtəlif yoxlama kökləri altında birləşmiş hissələrdən (`partial-checkout-roots-differ`) imtina edir. Ev sahibliyi edən idmançılar bir yolda yoxlanılır, buna görə də oradakı qırıntılar heç vaxt fərqlənmir. Çəkmə sorğusunun sınaq hissələrini öz-özünə yerləşdirilən yuvalara göndərən repozitor dəyişəni (2026-10-28 tarixindən etibarən söndürülür) onları müxtəlif yollar altında işlədir: işə salındıqda, hər bir belə çəkmə sorğusunun Əhatə işi həmin sübutu qismən daşıyana qədər bu imtina ilə uğursuz olur (`docs/ops/RUNNER_BOX.md`).

İcra sayılarını dəyişdirən bir hal məlumdur: hesablama aparan funksiya səviyyəli nümunə (blok detalı yoxdur). V8 blok təfərrüatı olmadan funksiyaları yalnız heç işləməyəndə bildirir və 171 min real funksiya nümunəsində sayı ilə heç biri görünmür; artımlı birləşmə ilk iki belə nümunənin sayını saxlayacaq, buna görə də nəticə hansı nümunələrin birinci görüşdüyündən asılı olacaq.

### İş: `quality-extended`

İş səviyyəsində `continue-on-error` olmayan qarışıq iş: `--ratchet` dən keçən addım `quality-baseline.json` qarşı ölçülmüş reqressiyada işi uğursuz edir. Yalnız `check:circular-deps` və skaner quraşdırma addımı məsləhət xarakteri daşıyır (addım səviyyəli `continue-on-error: true`). Xarici skanerlər `gh release download` vasitəsilə quraşdırılır; gitleaks olmadıqda `check:secrets` öz-özünə atlayır (çıxış 0), ölçüləri olmadıqda isə `check:vuln-ratchet`, `check:workflows` və `check:openapi-breaking` uğursuz bağlanır.

| Skript                   | Doğrulayır                                                                                                                                                                                                                  | Bloklama                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Dairəvi asılılıq yoxdur (dpdm)                                                                                                                                                                                              | **Məsləhət**                                     |
| `check:bundle-size`      | Paketin ölçüsü qapaqdan çox deyil; ölçülməz ölçü də uğursuz olur                                                                                                                                                            | **--ratchet ilə bloklama**                       |
| `check:secrets`          | Gizli tarama (gitleaks) ikili olmadıqda — atlayır                                                                                                                                                                           | **--ratchet ilə bloklama**                       |
| `check:vuln-ratchet`     | Asılılıq zəiflikləri (osv-skaneri) reqressiya etmir — `--ratchet` uğursuz olur, çünki ölçülmədikdə INCOMPLETE (çıxış 2)                                                                                                     | **--ratchet ilə bloklama**                       |
| `check:workflows`        | İş axını lint (actionlint + zizmor); missing/broken skanerləri, etibarsız hesabatlar və ya çatışmayan ratchet bazası INCOMPLETE kimi uğursuz olur. Etibarlı tapıntılar seçilmiş strict/advisory/ratchet siyasətinə uyğundur | İcra tələb olunur; CI zizmor ratchet bloklanması |
| `check:openapi-breaking` | Saxlanmış hadisə öhdəliyinə qarşı ictimai API müqaviləsi (PR birləşmə bazası, əvvəl təkan, birləşmə qrupu bazası; scheduled/manual yoxlaması ilk valideyn); tələb olunan ölçmə uğursuz bağlandı                             | **--ratchet ilə bloklama**                       |

### İş: `docs-sync-strict`

Qəbul edilmiş PRs -da `main` və ya `release/**` sənədlər və ya kod dəyişiklikləri üçün çalışır. Bloklar uğursuzluqla birləşir. `quality.yml` -dəki `docs-gates` işi də həmin dəyişikliklər üçün `check:docs-all` işləyir.

| Skript                         | Doğrulayır                                                                                                                                                            | Bloklama                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:docs-all`               | Aşağıdakı 6 alt qapını ardıcıl olaraq idarə edən meta-qapı                                                                                                            | Bəli                                |
| ↳ `check:docs-sync`            | CHANGELOG və OpenAPI versiyalarının ardıcıllığı, PR kökü redaktə edərkən ciddi `llm.txt` güzgüləri və buraxılış rejimində tam güzgü yoxlayır                          | Bəli                                |
| ↳ `check:docs-counts`          | Nəsrdə saylar (provayderlərin sayı, miqrasiya sayı və s.). İki rejim: `pr` xüsusiyyətində PRs, `release` başqa yerdə — aşağıda "Törəmə dəyərlərə" baxın               | Bəli                                |
| ↳ `check:env-doc-sync`         | `.env.example` -da hər bir env var sənədlər cədvəlində sənədləşdirilir və əksinə                                                                                      | Bəli                                |
| ↳ `check:deprecated-versions`  | Açıqca OmniRoute (3.6.x və əvvəllər) ilə əlaqəli versiyaları qeyd edir. Tarixlərə məhəl qoymur.                                                                       | Yalnız `--strict` ilə               |
| ↳ `check:doc-links`            | Sənədlərdəki daxili işarələmə bağlantıları real fayllara həll olunur (`[text]`/`(path)` forması)                                                                      | Bəli                                |
| ↳ `check:fabricated-docs`      | Sənədlərdə göstərilən marşrutlar, env vars, CLI əmrləri, çəngəl adları və fayl yolları kod bazasında mövcuddur. `--strict` vasitəsilə sərt qapı; bayraqsız soft-fail. | Bəli ( CI-də `--strict` vasitəsilə) |
| `check:cli-i18n`               | CLI `t()` açarları `bin/cli/locales/en.json` -də mövcuddur (hər iki rejim); pt-BR / zh-CN / zh-TW pariteti yalnız buraxılış rejimində `en.json` ilə                   | Bəli                                |
| `check:openapi-coverage`       | OpenAPI spec ən azı real marşrutların cızıqlanmış mərtəbəsini əhatə edir                                                                                              | Bəli                                |
| `check:openapi-security-tiers` | `openapi.yaml` -da təhlükəsizlik səviyyəsi annotasiyaları `routeGuard.ts` təsnifatlarına uyğundur                                                                     | **Bloklama (bir istiqamət)**        |
| `check:openapi-routes`         | `openapi.yaml` -da hər bir yol əsl `route.ts` (anti-hallüsinasiya) həll olur.                                                                                         | Bəli                                |
| `check:docs-symbols`           | `docs/**/*.md` -dəki hər `/api/...` istinadı real `route.ts` (anti-hallüsinasiya) çevrilir.                                                                           | Bəli                                |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — PRs üzrə məsləhət (güzgülər tərcümə dalğası ilə təzələnir), ciddi təkan və gecə                                        | **Məsləhət** PRs haqqında           |

#### Tərcümə güzgüləri əldə edilmiş fayllardır (PR rejimi və buraxılış rejimi)

Tərcümə dalğası (`docs/i18n-*` / `chore/i18n-*`, planlaşdırılmış `i18n-mirror-refresh.yml` daxil olmaqla) və buraxılış yeniləməsi tərcümə edilmiş güzgüləri və `.i18n-state.json` yenidən yazır. `llm.txt` kökünü dəyişən PRs xüsusiyyəti də onun mexaniki surətlərini verir. Güzgü qapıları öz rejimini `scripts/check/lib/gateMode.mjs` vasitəsilə bu ardıcıllıqla həll edir, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, sonra Actions hadisəsi. Yerli runlar standart olaraq `release` dir.

- `check:docs-sync` buraxılış rejimində hər yoxlamanı həyata keçirir. PR rejimi package.json/OpenAPI versiyalarını, kök CHANGELOG başlıqlarını və əvəz edilmiş sənədləri yoxlayır. `config/quality/derived-paths/*.json` də tərcüməçi kimi elan edilən baş şöbə hər iki güzgü yoxlamasını ciddi şəkildə həyata keçirir. `llm.txt` və ya onun nüsxələrini redaktə edən PR ciddi `llm.txt` yoxlamasını, tərcümə edilmiş CHANGELOG güzgülərini redaktə edən PR isə ciddi CHANGELOG yoxlamasını həyata keçirir. Hər iki sənəd işi Fərq bazası kimi Actions PR merge commit-in birinci valideynindən istifadə edir. PR `llm.txt` kökünü dəyişdikdə, `node scripts/i18n/sync-llm-mirrors.mjs` işə salın və kök dəyişikliyi ilə çıxışını həyata keçirin. Digər PRs üçün tutarlılıq yoxlaması hər bir güzgü mövcud olduqda irsi `llm.txt` sürüşməsinə dözür, `---` ayırıcısını saxlayır və ya kök gövdəsini, ya da ən çox güzgülərin paylaşdığı bədəni daşıyır.
- `check:pr-derived-paths` bu mexaniki nüsxələrə kök `llm.txt` dəyişikliyi ilə yanaşı, təhvil verilmiş nüsxələr yerli başlıqlar da daxil olmaqla, əsas versiyaların surətçıxarma maşınının çıxışı ilə uyğunlaşdıqda icazə verir. Digər tərcümələr mövcud törəmə ailə qaydalarına əməl edir.
- Əvvəlcədən icra çəngəl `check-docs-sync.mjs --mode=pr` işləyir, çünki sadə yerli run defolt rejimini buraxır, burada bazadan miras qalmış köhnə güzgü tərcümə dalğası işə düşənə qədər hər bir sonrakı öhdəliyi bloklayır. Eyni qayda Husky çəngəlinin idarə etdiyi rejimdən xəbərdar olan istənilən qapıya aiddir, qarmaq `--mode=pr` dən keçir və buraxılış rejimi ciddi hökmü təmin edir.
- Güzgü məzmun vahidi testləri (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — buraxılış rejimi hər bir dili təsdiqləyir. PR rejimi yalnız `.i18n-state.json` (bütün fayl hashı və ya test sancaqları bölməsinin qeydə alınmış bölmə hashı) uyğun olaraq ingilis mənbəsi ilə cari olan güzgüləri təsdiqləyir və bir səbəblə köhnə olanları atlayır. `target_hash` mənşəyinin yoxlanılması hər iki rejimdə hər bir yerli üçün çalışır. Təravət `## ` bölməsinə görədir, vahid `run-translation.mjs` hashes; uzun bölmə (bu faylın qapısı inventarının təxminən yarısıdır) onda hər hansı redaktənin həmin güzgüləri köhnəlməsi və onların PR rejiminin təsdiqləmələri növbəti dalğaya qədər keçməsi deməkdir. İngilis mənbəsində artıq olmayan lövbər bütün fayl müqayisəsinə qayıdır.
- `i18n translation drift` — PRs haqqında məsləhət, təkanda ciddi, gecə və buraxılış kəsilib, ona görə də köhnəlmiş güzgü buraxılışda göndərilə bilməz.

`scripts/i18n/sync-llm-mirrors.mjs` (həmçinin `syncLlmMirrors()` kimi ixrac olunur, `--dry-run` ilə) `llm.txt` güzgülərini öz mənbəyini dəyişən PR də yenidən yazır. Buraxılış yeniləməsi, tərcümə dalğası və planlaşdırılan `i18n-mirror-refresh.yml` də onu işə salır. Planlaşdırılmış yeniləmə quru işləmə ilə irsi sürüşməni aşkarlayır və `check:docs-all` dən əvvəl nüsxələri sinxronlaşdırır.

`docs/diagrams/` altında on iki README SVGs yaradılır (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` onların hamısını bərpa edir). Hər birinin bayt-müqayisə vahid testi (`tests/unit/docs/readme-*-svg.test.ts`, iş `test-unit`) var ki, bu da qəbul edilmiş fayl buraxılış rejimində köhnəldikdə uğursuz olur; PR-da `check:generated-artifacts` SVG mühakimə edir və PR redaktə edir və bazanın sürüşməsi buraxılış yeniləməsinə buraxılır (bax: [Yaradılmış fayllar və əldə edilmiş əsas xətlər](#generated-files-and-derived-baselines-written-at-release) ) — və `check:docs-counts` `<text>` qovşaqlarından kanonik nömrələri oxuyur — buna görə də kontur addımı hər bir faylda təsvir olunan `<text>` saxlayır. SVG kanonik-rəqəm yoxlaması `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) -da sadalanan faylları oxuyur: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` və `tier-flow-light.svg`; free-forever, kataloqa giriş, təkrarlanan hovuz və skorinq faktorları iddiaları da `promise-pillars.svg`, `free-tier-budget.svg` və `strategies-grid.svg` oxunur. Bu generatorların çəkdiyi saylar (provayder cəmi, MCP alətləri, marşrutlaşdırma strategiyaları, pulsuz əbədi provayderlər, …) literallardan deyil, `docs/reference/derived-facts.json` vasitəsilə `scripts/docs/readmeFacts.mjs` vasitəsilə əldə edilən snapshot faktlarından gəlir, ona görə də hər hansı filialda diaqramın bərpası təhvil verilmiş faylı təkrarlayır. `free-tier-budget.svg` eyni snapshotdan öz cərgələrini çəkir (`code.freeTierBudget`, kataloq xülasəsi faktların araşdırılması qeydləri), beləliklə, `FREE_MODEL_BUDGETS` -ə dəyişiklik CI qırmızıya çevirmək əvəzinə növbəti yeniləmədə karta çatır.

### Əldə edilmiş dəyərlər: `pr` və `release` qapısı rejimləri

PR xüsusiyyəti heç vaxt bazanın vəziyyətindən asılı olan dəyəri yazmır: provayder, miqrasiya, MCP aləti və strategiya sayları, README SVG nömrələri, faktların anlıq görüntüsü. Bir addım onların hamısını yenidən hesablayır, `npm run release:refresh-derived`, buraxılış və gecəlik əldə edilən-yeniləmə PR tərəfindən idarə olunur. Beləliklə** buraxılışlar arasında baza dizayna görə canlı kodun arxasındadır** , və bir bacı provayderi əlavə etdikdən sonra ağacı canlı kodla müqayisə edən qapı və ya test hər PR -də qırmızı olacaq. Əldə edilmiş dəyərləri mühakimə edən qapılar `scripts/check/lib/gateMode.mjs` ilə həll edilən iki rejimdən birində işləyir (ilk matç qalib gəlir):

1. komanda xəttində `--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` mühit dəyişəni (`pr` və ya `release`);
3. avtomatik, GitHub Actions hadisəsindən: başı `release/v*` olmayan `pull_request`, `merge_group` və ya `omni-queue/**` → `pr`-ə təkan; qalan hər şey (push, cədvəl, göndərmə, buraxılış PR `release/v* → main`, istənilən yerli qaçış) → `release`.

Hansı `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) hər rejimdə uğursuz olur:

| Rejim     | Uğursuz                                                                                                                                                                                                                                                                                                                                                                                                                                            | Canlı faktlara ehtiyacı var |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `release` | Hər yoxlama, ağacdan toplanmış faktlara qarşı ciddi bərabərlik (qapının həmişə olduğu davranış): köhnəlmiş say, versiya, əhatə dairəsi və ya SVG nömrəsi STRICT sürüşməsidir.                                                                                                                                                                                                                                                                      | Bəli                        |
| `pr`      | Yalnız dəyişikliyin etdiyi eyni iddia çıxarıcıları ilə PR bazası ilə fərqlənirdi: (1) həmin çek və fayl üçün bazada mövcud olmayan idarə olunan dəyər ("PR idarə olunan nömrəni redaktə etdi — xətti əsas mətnə bərpa etdi"); (2) bazanın daşınması və başın itirilməsi tələb olunan iddia. Heç bir fakta ehtiyacı olmayan məzmun invariantları buraxılış rejimində olduğu kimi işləyir; yalnız buraxılış yoxlamaları siyahıya alınır və buraxılır | yox                         |

Agent-təlimat faylları daşıyır** yox** ümumiyyətlə törəmə sayma: `AGENTS.md`, `llm.txt` (və onun `docs/i18n/*/llm.txt` nüsxələri), bs `AGENTS.md` çəngəl, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` və hər `skills/*/SKILL.md` mənbəyə işarə edir (məsələn `src/shared/constants/routingStrategies.ts`-də `ROUTING_STRATEGY_VALUES` ) və əvəzinə `npm run facts`. "Heç bir əldə edilmiş sayma (agent-təlimat faylı ...)" invariantı hər iki rejimdə orada (provayderlər, köçürmələr, MCP alətləri və əhatə dairələri, marşrutlaşdırma strategiyaları, xal faktorları, rejim paketləri) hesablamanı uğursuz edir, buna görə buraxılış yeniləməsi heç vaxt təlimat faylını yenidən yazmağa ehtiyac duymur.

`pr` rejimində yazıçı bölmələri idarə olunan dəyərləri redaktə edə bilər: `chore/derived-*` (gecə yeniləməsi PR), `release/v*` və tərcümə dalğaları `docs/i18n-*` və `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Növbə qrupları (`merge_group`, Qaralamaları birləşdirin, `omni-queue/**`) yenidən mühakimə olunmur: onlar artıq qiymətləndirilmiş qapını bir-bir PRs.

Çıxış kodları: `0` clean · `1` STRICT drift (və ya soft drift with `--strict`) və ya idarə olunan dəyər pozuntusu · `2` infrastrukturu — kod faktları toplana bilmədi (tsx probu uğursuz oldu və ya vaxtı bitdi; timeout `OMNIROUTE_FACTS_TIMEOUT_MS`, default 6000 msq və ya CI) PR əsasını həll etmək mümkün olmadı. Çıxış 2 heç vaxt sənədləşmədə fikir ayrılığı deyil: işi yenidən icra edin və ya mühiti düzəldin.

Hər rejimin işlədiyi yer:

| Harada                                                                                                                     | Rejim                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Xüsusiyyət PR — `ci.yml` işi `docs-sync-strict`, `quality.yml` addımı "Sənədlərin dəqiqliyi"                               | `pr` (avtomatik); iş bazanı `BASE_SHA` kimi keçir və `fetch-depth: 2` ilə yoxlayır                                                                                                                          |
| `merge_group`, `omni-queue/**` namizədləri, birləşmə qatarının tam siyahısı                                                | `pr`                                                                                                                                                                                                        |
| PR (`release/v* → main`), itələmə, planlaşdırılmış və əl ilə qaçışları buraxın                                             | `release`                                                                                                                                                                                                   |
| Buraxılış-Yaşıl (`scripts/quality/validate-release-green.mjs`)                                                             | HARD elementləri `OMNIROUTE_GATE_MODE=pr` ilə işləyir (“baza qırıldı?”); DRIFT elementi `derived-refresh` `npm run release:refresh-derived -- --check` işləyir (ciddi görünüş, heç vaxt əsas-qırmızı açmır) |
| Buraxılış (`/generate-release` mərhələləri 0a və 1; bacarıq naqilləri ayrıca sahibi tərəfindən təsdiqlənmiş dəyişiklikdir) | `npm run release:refresh-derived` törəmə faylları yazır; buraxılış PR-nin öz yoxlamaları sonra `release` rejimində işləyir                                                                                  |
| `nightly-derived-refresh.yml` (gündəlik, ən yüksək `release/vX.Y.Z`, buraxılış-dondurulma altında atlandı)                 | `npm run release:refresh-derived -- --profile=nightly`; diff-də ONE PR `chore/derived-refresh` dən açıq saxlayır; heç vaxt birləşmir                                                                        |

Bunun arxasındakı əmrlər:

- `npm run facts` hər törəmə ədədi JSON (`scripts/release/facts.mjs`) kimi çap edir. `--key=code.mcpTools` bir dəyəri çap edir, `--snapshot` canlı ağacın yerinə yerinə yetirilən snapshotı oxuyur. Faktları toplamaq mümkün olmadıqda 2-dən çıxın.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) əldə edilmiş faylları bir keçiddə bu ardıcıllıqla yenidən hesablayır ( `--only=` üçün addım identifikatorları): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (ani görüntü), `docker-pulls`, `numbers` (sənədlərə tətbiq edilən sayma qapısının yenidən yazma planı, sonra onların güzgülərinə daşınır `docs/i18n/` `readme-diagrams`), `skills` ), `e2e-timings` (ağac göndərənə qədər atlanır `SKILL.md`), `ui-keys` (qara `en.json` `syncE2eTimings` və `--rewritten-since=<ref>` — default `origin/main` — ilə yenidən növbəyə qoyulur və son buraxılışdan bəri ingilis dili dəyərləri yenidən yazılır; dəyərlər mühitdə konfiqurasiya edilmiş arxa uç tərəfindən eyni icrada tərcümə olunur və ya yalnız `.env`,`OMNIROUTE_TRANSLATION_*` düymələridir) Google mühərriki arxa uç olmadan heç vaxt `__MISSING__` markerlərini yazmır: buraxılış profili uğursuz olur, hər gecə düymələri atlayır və `--allow-untranslated` onları məqsədli şəkildə yazır), `llm-mirrors` və `verify-generated` (yazdıqdan sonra buraxılış rejimində `check:generated-artifacts` və `check:agent-skills-sync` keçməlidir; `--check` -də atlanır və `--only` xaric olur). `changelog` addımı daxil olmaqdır (`--with-changelog`, yalnız buraxılış profili). `--profile=nightly` heç vaxt versiya iddiasına toxunmur. `-- --check` ilə heç nə yazmır və hər hansı bir fayl dəyişdikdə və ya idarə olunan dəyər əl ilə redaktəyə ehtiyac olduqda (hər ikisini siyahıya alır) 1-dən çıxır; infrastruktur nasazlığı ilə bağlı 2-ci çıxış. `--json` nəticəni JSON kimi çap edir. `docker-pulls` addımı Docker Hub-da `diegosouzapw/omniroute` və `cheaperinference/omniroute` çəkilmə saylarını cəmləyir və formatlanmış nişanı `docs/badges/docker-pulls.json`-ə yazır. Addım `--check`-da atlanır və Docker Hub sorğusu uğursuz olarsa, yeniləmə hər hansı mövcud nişan faylı ilə davam edir.
- `docs/reference/derived-facts.json` son yeniləmədə istifadə edilən faktların şəklidir. Yalnız yeniləmə onu yazır. README SVG generatorları onu oxuyur və PR-vaxt vahidi testləri onunla bağlı sənədləri və yaradılan faylları — heç vaxt canlı kodla müqayisə edir. Paketin tək canlı müqayisəsi `tests/unit/check-docs-counts-sync.test.ts`-də "buraxılış yeniləməsi dövrü bağlayır": canlı faktlarla yaddaşda tətbiq edilən yeniləmənin yenidən yazma planı hesabat vermədiyi heç bir STRICT drift qoymur və yenidən planlaşdırma heç nəyi dəyişmir.

Yerli olaraq çoxaltmaq üçün (yerli iş defolt olaraq `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Həll edilə bilən baza olmadan ( `BASE_SHA`/`BASE_REF` yoxdur, yerli `origin/release/v<version>` yoxdur) yerli `pr` qaçışı xəbərdarlıq çap edir və uğursuzluq əvəzinə fərqi atlayır.

### İş: `i18n-ui-coverage`

| Skript                            | Doğrulayır                                                                                                                                                                                     | Bloklama                       |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check-ui-keys-coverage` (daxili) | UI i18n açarının əhatə dairəsi ≥ 65% təşkil edir                                                                                                                                               | Bəli (hər iki rejim)           |
| `check:ui-icu`                    | Hər UI kataloqunun hər mesajı `IntlMessageFormat` ilə tərtib edilir                                                                                                                            | Bəli (hər iki rejim)           |
| `check-ui-value-drift` (daxili)   | Yenidən yazılmış ingilis dili** dəyər** geridə heç bir köhnəlmiş tərcümə qoymur                                                                                                                | Bəli (yalnız buraxılış rejimi) |
| `check-new-key-coverage` (daxili) | A** yeni** İngilis açarı hər dilə tərcümə olunur — a `__MISSING__:` markeri rədd edilir                                                                                                        | Bəli (yalnız buraxılış rejimi) |
| `check-key-completeness` (daxili) | Hər bir UI kataloqu (və `--catalog=cli` ilə, hər CLI kataloqu) öz `en.json` nin açar dəstini daşıyır; `pr` rejimində, hər bir kataloq PR birləşmə bazasında özünə qarşı dəyişdi                | Bəli (hər iki rejim)           |
| `check-translation-ratio`         | Lokal üçün real tərcümə nisbəti (icazə siyahısından kənarda eyni-ingilis dili / yer tutucu / çatışmayan yarpaqlar) `config/quality/i18n-translation-baseline.json` + boşluqdan çox olmamalıdır | Bəli (yalnız buraxılış rejimi) |

`fetch-depth: 0` — lazımdır dəyər-drift qapısı birləşmə bazasına qarşı `en.json` fərqlənir.

**İki rejim (2026-11-13 tarixindən).** PR funksiyası `en.json` (və `bin/cli/locales/en.json`) dilinə düymələri əlavə edir və ya yenidən yazır və başqa heç bir dilə toxunmur; `check:pr-derived-paths` (iş `pr-test-policy`, ailə `config/quality/derived-paths/translation.json`) PR funksiyasını yerinə yetirmir. Digər yerlilər hər buraxılışda bir dəfə `release:refresh-derived` ilə `syncUiKeys()` çağıran `scripts/i18n/sync-ui-keys.mjs` ilə tamamlanır (çatışmayan düymələri əlavə edin, atılanları kəsin, yenidən yazılmış ingilis dilinin tərcümələrini `rewrittenSinceRef` ilə qeyd edin, tərcümə edin) və ya tərcümə dalğası ilə. Qapılar rejimi `scripts/check/lib/gateMode.mjs`-dən oxuyur: `pr` rejimində (xüsusiyyət PRs, `merge_group`, `omni-queue/**`) yuxarıdakı buraxma rejimi qapıları `SKIP reason=pr-mode` çap edir və 0-dan çıxış edir; `release` rejimində (buraxılış PR, `main`-a itələyir, `workflow_dispatch`, yerli qaçışlar) onlar əvvəlki kimi sərtdirlər və PR buraxılışında fərqdən xəbərdar olanlar `BASE_REF=origin/main` alırlar, ona görə də onlar dövrün əlavə edildiyi və ya yenidən yazıldığı hər düyməni mühakimə edirlər. `--mode=pr` ilə yerli olaraq xüsusiyyət-PR qərarını nəzərdən keçirin.

Hələ də `pr` rejimində yerli kataloqları dəyişən PR (tərcümə dalğası, buraxılış yeniləməsi, yalnız tərcümə üçün düzəliş) atılmır: `check-key-completeness` dəyişdirildiyi hər bir kataloqu birləşmə bazasındakı (`scripts/i18n/lib/touched-catalogs.mjs`) eyni kataloqla mühakimə edir və bir açarda uğursuz olur, kataloq itirilir, `en.json` açarı yoxdur, mətnə çevrilmiş realz və ya mətnə çevrilir. artıq PR toxunmadığı bir ingilis simlinin `__MISSING__:` placeholders/tags interpolyasiya etmir. PR də yeni bir kataloq bütün `en.json` açar dəstini daşımalıdır. Bu, PR toxunduğu kataloqlar üçün nisbət və CLI-paritet qapılarının nə görəcəyini əhatə edir.

Yerli bərabərlik vahidi testləri (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` vasitəsilə eyni rejimləri izləyir: `pr` rejimində onlar açar-paritet təsdiqlərini atlayır və birləşmə bazasından bəri ingilis dili dəyişmiş açarların yer tutucu paritetini yeniləməyə buraxırlar (vahid test işini oxuya bilməyəndə hər düymə). Bu köməkçidir** yalnız** sanksiya edilmiş rejim-şərti atlama: `check:test-masking` `.skip(` və `{ skip: true }` hesablayır, lakin onun qaytardığı hesablanmış `{ skip: "<reason>" }` deyil, ona görə də `tests/unit/locale-parity-mode.test.ts` ondan istifadə etməyə icazə verilən testlərin siyahısını bağlayır — birinin əlavə edilməsi həmin siyahıya nəzərdən keçirilmiş redaktədir.

#### `check-ui-value-drift` — köhnəlmiş-tərcümə qapısı

Digər qapıların struktur olaraq görə bilmədiyi bir i18n reqressiyasını tutur: İngilis dəyəri yenidən yazılır və _əvvəlki_ İngilis dilindən alınan tərcümələr geridə qalır, beləliklə qeyri-ingilis istifadəçilər əminliklə yazılmış, indi səhv olan surəti oxumağa davam edirlər.

Bu real olaraq göndərildi. Antigravity giriş köməkçisi yerə endikdə `oauthModal.googleOAuthWarning` yenidən yazılmışdır (#5203);** 43 yerdən 39-u** operatorlara "tam URL kopyalayın və aşağıya yapışdırın" deyən mətni saxladı ki, bu provayder üçün tamamlana bilməyən bir —. #8463 qədər diqqətdən kənarda qaldı, çünki:

- `sync-ui-keys` yalnız olan açarları doldurur** yox** , heç vaxt olanlar** köhnəlmiş** ;
- `check-ui-keys-coverage` açarı _presence_ hesablayır, buna görə də köhnə tərcümə əhatə olunduğu kimi qiymətləndirir;
- `check-translation-drift` `docs/i18n/<locale>/**.md` sənədlərinin güzgülərini izləyir — heç vaxt `src/i18n/messages/*.json` oxumur. Bu `docs-sync-strict` işində işləyir: PRs üzrə məsləhət, təkanla bağlı ciddi və gecə; tərcümə dalğası PR xüsusiyyətini deyil, güzgüləri təzələyir.

**Fərqlilikdən xəbərdardır, bazaya əsaslanmır.** Birləşmə bazasında `en.json` işləyən ağacla müqayisə edir; İngilis dili dəyəri dəyişən hər bir açar üçün hələ də toxunulmamış tərcüməsi olan hər hansı bir dil köhnəlmişdir. Bu qəsdən** əvvəllər mövcud olan borcları dondurur** — a diff uzun müddət davam edən tərcümənin hansı köhnə ingilis dilindən gəldiyini aşkar edə bilməz, buna görə də qapı yalnız cari dəyişikliyin nəyə toxunduğunu mühakimə edir. Alternativ (hər açar hash bazası) ~ 600 KB yaradılan fayla başa gələcək, 3 × ən böyük mövcud baza, hər i18n PR də çalınır.

Onu qane etməyin iki yolu:

1. təsirə məruz qalan tərcümələri yeniləyin və ya
2. onları iş vaxtını `__MISSING__:<new english>` — olaraq təyin edin, sonra düzəldilmiş ingilis dilini (`src/i18n/request.ts::deepMergeFallback`, #7258) və tərcümə üçün əsas növbələrə xidmət edir.

Əgər simli** məna** dəyişdirmək, üstünlük vermək** açarın adının dəyişdirilməsi** : yeni açar köhnə tərcüməni miras ala bilməz. Bu istifadə edilən #8463 nümunəsidir.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Əsas kataloqu oxumaq mümkün olmadıqda (əsas ref olmadan dayaz klon), `check-openapi-breaking` aynası ilə 0-dan `SKIP reason=base-unresolved` ilə çıxır. Yalnız buraxılış rejimi: PR funksiyası ingilis dilini yenidən yazır və orada dayanır; buraxılış yeniləməsi geridə qoyduğu tərcümələri qeyd edir (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, eyni `findStaleTranslations`).

### İş: `i18n`

Tam i18n doğrulama matrisi (hər yerli üçün bir iş). Bütün iş məsləhətdir.

| Skript                          | Doğrulayır                | Bloklama                                                |
| ------------------------------- | ------------------------- | ------------------------------------------------------- |
| `validate_translation.py quick` | Yerə görə tərcümə tamlığı | **Məsləhət** (bütün iş üzrə `continue-on-error: true` ) |

### İş: `pr-test-policy`

Yalnız çəkmə sorğuları üzərində işləyir.

| Skript                 | Doğrulayır                                                                                                                                     | Bloklama |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` və ya `bin/` -də istehsal kodunu dəyişən PRs testləri daxil etməli və ya yeniləməlidir (Sərt Qayda #8)        | Bəli     |
| `check:test-masking`   | Dəyişdirilmiş test faylları xalis təsdiq sayını azaltmır və ya `assert.ok(true)` tautologiyaları əlavə etmir                                   | Bəli     |
| `check:pr-evidence`    | PR orqanı dəyişiklik üçün test/VPS sübutlarından istinad edir ( PR nəsri — kövrək grepping ilə Hard Rule #18 mexanikləşdirir, Backlog-a baxın) | Bəli     |

### İş: `test-vitest`

`build` arxasınca qaçır. Bloklar uğursuzluqla birləşir.

| Suite            | Doğrulayır                                              | Bloklama                                                                                                                              |
| ---------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 alət), autoCombo, cache — vitest runner | Bəli                                                                                                                                  |
| `test:vitest:ui` | UI komponenti — vitest runner test edir                 | **Bloklama** — əvvəlcədən mövcud uğursuzluqlar `vitest.config.ts`-də açıq şəkildə istisna edilir; yeni uğursuzluqlar işi uğursuz edir |

### İş: `test-doc-pinned`

Sənədləri və ya mesaj kataloqlarını (`code != 'true'` və `docs == 'true'` və ya `i18n == 'true'`) dəyişdirən kod olmadan çəkmə sorğusu üzərində işləyir. Bloklar uğursuzluqla birləşir (işin `if` əks etdirən qəbul şərti `pr-without-code`).

Belə PR vahidi, Vitest və inteqrasiya işlərini atlayır, lakin bəzi testlər sənəd və ya kataloqu fayl kimi oxuyur (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). 28.11.2026-cı ilə qədər onlar yalnız omni-növbəli dəstədə işlədilər, burada birini pozan sənəd PR bütün partiyanı qırmızıya çevirdi.

| Skript                                        | Edir                                                                                                                                            |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Dəyişən sənəd və ya kataloqu və ya onu ehtiva edən kataloqu adlandıran izlənilən test fayllarını sadalayır                                      |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Həmin siyahını `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` və `test:vitest:ui` əmrləri ilə icra edir , `package.json` dən oxuyur |

Dəyişdirilmiş fayllar çəkmə sorğusunun birləşmə öhdəliyindən oxunur, birləşməyə qarşı birinci valideyn (`git diff --name-only --no-renames HEAD^1 HEAD`): PR dəyişdirmənin hər iki yolu ilə əsas ucun üstündə nə dəyişir. İş heç bir hadisəni SHA adlandırır və heç nə əldə etmir və yoxlama iki valideynli birləşmə deyilsə, uğursuz olur.

Test faylı hərfi yola görə, idxala (nisbi və ya `@/` və `@omniroute/open-sse/` ləqəbləri vasitəsilə) və ya statik kataloqu sayılan interpolyasiyalı şablona görə (`docs/i18n/${locale}/...` adları `docs/i18n`) adlandırır. Köməkçilərin bir səviyyəsi izlənilir: dəyişdirilmiş faylı adlandıran `tests/` və ya `scripts/` altında qeyri-test modulu onu idxal edən və ya onun yolunu adlandıran hər bir testi bağlayır. Seçim sınaqdan keçməkdə səhv edir. Bu işin heç bir paketinin toplaya bilmədiyi fayl (e2e spesifikasiyası, alt paketin sınağı) işin xülasəsində qeyd olunur və işlədilmir.

Boş seçim hər hansı quraşdırmadan əvvəl işi bitirir. Fərqdəki kodla iş atlanır: vahid, Vitest və inteqrasiya işləri hər bir testdən keçir.

Seçim hələ də nəyi görə bilmir və buna görə də yalnız topluda işləyir:

- iki və ya daha çox köməkçi modul vasitəsilə əldə edilən sənəd (köməkçinin köməkçisi);
- skript tərəfindən oxunan sənəd, skriptin yolunu literal olaraq adlandırmadan və ya testin idxal etdiyi `src/` və ya `open-sse/` altında modul tərəfindən test yaranır.

### Gecə iş axınları (planlı, məsləhət)

Bunlar cron cədvəlində (və `workflow_dispatch`) işləyir, heç vaxt PRs olmur. Hamısı məsləhətdir.

| İş axını               | Doğrulayır                                                                                                                                                                    | Bloklama     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | təsadüfi toxum + yüksək qaçış sayı ilə əmlak testlərini sürətli yoxlayın                                                                                                      | **Məsləhət** |
| `nightly-resilience`   | yığın-böyümə qapısı, xaos fay-injection, k6 load/soak                                                                                                                         | **Məsləhət** |
| `nightly-llm-security` | promptfoo injection mühafizəsi (blok rejimi) + garak zondları (provayder sirri olmadan atlandı)                                                                               | **Məsləhət** |
| `nightly-schemathesis` | `docs/openapi.yaml` — səthlərinin spesifik pozuntuları / idarə olunmayan 500s (Fase 8 B.4) istifadə edərək canlı OmniRoute ə qarşı OpenAPI müqaviləsinin puslanması (sxeması) | **Məsləhət** |
| `nightly-mutation`     | Sürətli vahid zolaqlı — üzərində Stryker mutasiya testi balı, sağ qalan mutantların zəif təsdiqini göstərir.                                                                  | **Məsləhət** |
| `nightly-compat`       | Dəstəklənən `engines.node` diapazonlarında mühərrik uyğunluğu matrisi                                                                                                         | **Məsləhət** |

Performansın əsas göstəriciləri (yığın, TTFB, qurulma vaxtı) qeyd olunur, qapalı deyil: bax [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

- **bloklama** — PR dəyişdiyi fayllarda cyclomatic/cognitive pozuntuları və ya ölü ixraclar əlavə etdi (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` jurnalında);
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
