# Quality Gates Reference (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ushbu hujjat OmniRouteʼdagi barcha CI sifat darvozalari uchun nufuzli maʼlumotnoma hisoblanadi.
Unda har bir darvoza, u nimalarni tekshirishi, qaysi CI topshirigʻida ishlashi, ratchet bazaviy
darajasidan yoki oʻtdi/oʻtmadi siyosatidan foydalanishi hamda tuzilishni bloklashi yoki tavsiyaviy
ekanligi bayon qilingan.

Qisqa xulosa va ruxsat etilganlar roʻyxati siyosati uchun `AGENTS.md` faylidagi
"Quality Gates & Ratchets" boʻlimiga qarang. Xuddi shu tizimning tanqidiy bahosi, yetuklik tasnifi
va vositalarga bogʻliq boʻlmagan takrorlash rejasi uchun
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md) hujjatiga qarang.

---

## Gate inventari va bajarilish profillari

### Nomzodlarni qabul qilish

CI va Quality Gates workflow'larining har biri barqaror xulosa chiqaradi: `Gate / CI` va
`Gate / Quality`. Ularning versiyalangan qabul qilish siyosati barcha yuqori darajadagi
job'larni majburiy yoki tavsiyaviy sifatida sanab chiqadi. Qo‘llaniladigan majburiy job
muvaffaqiyatli yakunlanishi kerak: mavjud bo‘lmagan, bekor qilingan, o‘tkazib yuborilgan,
kutilayotgan va noma’lum natijalar PASS holatini belgilay olmaydi. Yaroqli faqat hujjatlar
yoki katalogga tegishli tasnif kod yo‘nalishini qo‘llanilmaydigan qilishi mumkin;
kodsiz PR esa uning o‘rniga `test-doc-pinned` job'iga ( `pr-without-code` sharti bilan)
majbur bo‘ladi; draft PR qabul qilingan nomzod hisoblanmaydi. `hotfix` yorlig‘i dalillarni
bekor qilmaydi.

Har ikkala workflow ham main/release branch'lariga yo‘naltirilgan PR'larni, `main` ga
push'larni, qo‘lda dispatch qilishni va merge-group hodisalarini qamrab oladi. Push,
dispatch va merge-group to‘liq tanlovni ishga tushiradi. `release/**` ga push'lar ularni
ishga tushirmaydi (2026-10-18): har bir o‘zgarish o‘z PR'ida matritsani allaqachon ishga
tushirgan, birlashtirilgan kombinatsiya esa Release-Green'ning vazifasidir
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork'lar va merge group'lar odatda self-hosted
runner'larni tanlaydigan job'lar uchun hosted runner'lardan foydalanadi; rollout'dan oldin
yetarli hosted sig‘imi tekshirilishi kerak.

Oddiy PR tezkor tanlovni ishga tushiradi. Qabul qilish siyosatining `full-code` yo‘nalishlari
(package artifact, Electron smoke, Bun SQLite, ecosystem va protocol clients) faqat Mergify
queue draft'ida yoki to‘liq ishga tushirishda bajariladi:
`gh workflow run ci.yml --ref <branch>`. Integratsiya to‘plami (`test-integration`, ikki
shard) bu yo‘nalishlarni 2026-11-28 da tark etdi va kodli har bir tayyor PR'da ishlaydi:
u faqat omni-queue batch'ida ishlagan paytda integratsiya testini buzgan PR o‘zida yashil,
batch'da esa qizil bo‘lgan.

Browser E2E (`test-e2e`, to‘qqizta shard, `e2e-surface` sharti) xuddi shu sabab bilan
2026-11-29 da bu yo‘nalishlarni tark etdi: #21442 dashboard modalini o‘zgartirdi, o‘zining
CI'ida E2E'ni o‘tkazib yubordi va omni-queue batch'ida spesifikatsiya bajarilmadi. To‘liq
ishga tushirish tests-only bo‘lmagan kodli har bir diff uchun uni baribir ishga tushiradi.
Tayyor PR uni ishga tushiradi va `Gate / CI` uni talab qiladi, agar diff E2E surface'iga
tegsa; boshqa PR'lar uni o‘tkazib yuboradi. Surface bitta klassifikator chiqishidir,
`e2eSurface` (`scripts/quality/classify-pr-changes.mjs` ichidagi `touchesE2eSurface()`),
u ham job'ning `if` qismi, ham qabul qilish sharti tomonidan o‘qiladi. U PR base tipining
ustiga nimalarni o‘zgartirganini o‘qiydi: run checkout qiladigan merge commit fayllari,
uning birinchi parent'iga nisbatan (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from`
bilan uzatiladi). Boshqa flag'lar `base.sha..head.sha` ni o‘qiydi, PR o‘z base'idan ortda
qolganida esa bu diff branch nuqtasidan beri base nimalarni o‘zgartirganini teskari tartibda
ham ko‘rsatadi (#21344, 103 ta commit ortda: 8 taga qarshi 333 ta fayl). Merge commit
ro‘yxatini o‘qib bo‘lmasa, `e2eSurface` `true` bo‘ladi. Surface quyidagilardan iborat:

- interfeys: `ui` o‘zgarish domeni (`src/app/(dashboard)/**` va
  `src/shared/components/**`), `src/app/api/**` siz va route handler'larsiz qolgan
  `src/app/**` ning qolgan qismi (dashboard tashqarisidagi sahifalar, layout'lar,
  `globals.css`, xato sahifalari) hamda vendor qilingan kit `packages/ui-kit/**`; har bir
  holatda ularning testlari va hujjatlarisiz;
- har bir sahifa o‘tadigan entry'lar: `src/proxy.ts` va `src/server/authz/**`
  (authz pipeline har bir sahifaga, jumladan `/login` ga kirishni belgilaydi), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (`next`, `react` yoki `@playwright/test` ning
  yangilanishi app'ni yoki to‘plamning o‘z runner'ini o‘zgartiradi), `src/i18n/request.ts`
  va `src/i18n/routeNamespaces.generated.json`; ularning testlari va hujjatlarisiz;
- to‘plamning o‘z fayllari: `tests/e2e/**`, undagi `*.test.*` fayllarisiz (`ecosystem`,
  `protocol-clients` va `system-failover` boshqa job'larga tegishli; Playwright'ning
  `testMatch` qiymati `**/*.spec.ts`, shuning uchun hisobga olinadigani spec'lar va ular
  import qiladigan yonidagi modullardir), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` va `scripts/dev/run-next-playwright.mjs` (serverni
  Playwright ishga tushiradi).

Ataylab chiqarib tashlanganlar, shuning uchun bunday PR omni-queue batch'ida E2E
spec'larini baribir birinchi bo‘lib bajara oladi:

- faqat `package.json`: uning script'lari tez-tez o‘zgaradi va app'ni o‘zgartirmaydi
  (dependency bump `package-lock.json` ni ham o‘zgartiradi, u esa hisobga olinadi);
- `public/**`: server qanday bo‘lsa, shunday taqdim etadigan statik fayllar;
- `src/i18n/messages/**`: faqat katalogga oid diff kod hisoblanmaydi, shuning uchun E2E
  job'iga kerak bo‘ladigan build u uchun ishlamaydi va tarjima to‘lqini release'ga tegishli;
- o‘sha path'lar tashqarisidagi umumiy hook'lar va store'lar: import grafigisiz ularni
  ajratib turadigan path prefiksi mavjud emas;
- backend kodi: `src/app/api/**` va `src/app/**` ostidagi boshqa barcha Next route handler'lari
  (`route.ts`, `.tsx`, `.js`, `.mjs`), masalan, `src/app/a2a/route.ts` va
  `src/app/healthz/route.ts`. `src/app/(dashboard)/**` ichidagi handler `ui` domenida
  qoladi.

Ushbu shart sababli `Gate / CI` dan oldin to‘qqizta shard'ni topshirishi kerak bo‘lgan
PR'lar, surface'dagi feature PR'laridan tashqari:

- draft holatidan chiqqach `main` ga yo‘naltiriladigan release PR: uning merge commit'i
  butun siklni o‘z ichiga oladi;
- sync-back PR'lar (`main` ni keyingi `release/vX.Y.Z` ga birlashtiradiganlar), ularning
  merge'i interfeys faylini yoki yuqoridagi entry'lardan birini olib kirsa;
- `config/quality/e2e-timings.json` ni o‘zgartiradigan `chore/derived-refresh` dagi
  robot PR.

Har bir JSON receipt checkout qilingan SHA, workflow run va attempt'ni aniqlaydi.
CLI checkout/event SHA mos kelmasa, rad etadi. Workflow test'lari siyosatga a’zolikni
verdict job'ining `needs` ro‘yxatiga bog‘laydi, shunda yangi yoki olib tashlangan yo‘nalish
sezdirmasdan yo‘qolib qolmaydi. Receipt'lar publication, deployment yoki mavjud
tavsiyaviy scanner'ning ichki qismlarini emas, o‘z workflow'ini qamrab oladi. Branch
qoidalarida ikkala check nomini faollashtirish alohida ma’muriy o‘zgarishdir; bu job'larni
qo‘shishning o‘zi branch'ni himoya qilmaydi.

### Merge queue

> **2026-11-19: Mergify merge navbati bekor qilindi** (egasining qarori). `.mergify.yml` endi
> navbatni belgilamaydi va pull request'ni birlashtiruvchi yoki qayta yozuvchi Mergify
> buyruqlarini rad etadi. Release PR'lari omni-queue live rejimida ishlay boshlaguniga qadar
> "Require green gates on the active release" repozitoriy qoidalar to‘plami (`Gate / CI` +
> `Gate / Quality`) asosida qo‘lda birlashtiriladi, undan keyin esa omni-queue orqali
> birlashtiriladi ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Quyida tasvirlangan Mergify draft'larini
> qayta ishlash jarayoni hali ham `ci.yml` va `quality.yml` fayllarida mavjud, biroq endi
> Mergify draft'i ochilmaydi.

`queue` yorlig‘i PR'ni Mergify navbatiga (`.mergify.yml`) yuboradi. Mergify
`mergify/merge-queue/` branch'ida draft PR ochadi, CI u yerda to‘liq tanlovni ishga tushiradi
va original PR `Gate / CI`, `Gate / Quality` hamda `Merge integrity (changelog + generated skills)`
tekshiruvlaridan o‘tgach birlashtiriladi.

Navbatdan chiqarilgandan keyin push har doim ham PR'ni navbatga qaytarmaydi. Unga
`@mergifyio queue` kommentariyasini qoldiring.

### PR sarlavhasi/tanasi tahrirlari va yo‘naltirishlar

`ci.yml`, `quality.yml` va `api-route-typecheck.yml` GitHub ikki xil holat uchun yuboradigan
`pull_request` `edited` hodisasini tinglaydi:

- **Base o‘zgarishi** (har bir release-freeze dagi kabi, qayta yo‘naltirish). Hodisa
  `changes.base` qiymatini o‘z ichiga oladi. Ishga tushirish yangi base'dagi head'ni
  `synchronize` hodisasidagi kabi umumiy parallel ishlash guruhida tekshiradi, shu sababli
  eski base'dagi eskirgan ishni bekor qiladi.
- **Sarlavha yoki tana tahriri** (`changes.title` yoki `changes.body`, `changes.base` yo‘q).
  Botlar har bir pull request uchun bir nechtasini amalga oshiradi: Mergify navbat xulosasini
  o‘z draft'lariga yozadi, CodeRabbit o‘z xulosasini, Blacksmith ilovasi esa footer'ini qo‘shadi.
  Bunday ish o‘zining parallel ishlash guruhini (`-metadata-edit-<run_id>`) oladi, shu sababli
  ayni head'dagi haqiqiy ishni bekor qila olmaydi va `Merge integrity` bilan birga barcha
  job'lar o‘tkazib yuboriladi. Ish `skipped` holatida yakunlanadi.

Na o‘zgarish nomlangan `edited` hodisasi hammasini ishga tushiradi.

O‘tkazib yuborilgan job uning baholanmagan `name:` ifodasi bilan nomlanadi, shuning uchun
iste'molchi nomi orqali o‘qiydigan har bir tekshiruvga ega job (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ifodaviy nomga ega.
Shunda tahrirlash ishining o‘tkazib yuborilgan job'i hech qachon talab qilingan nomni olmaydi
va haqiqiy ishning tekshiruvi branch qoidalari, Mergify va omni-queue uchun shu nomdagi eng
yangi tekshiruv bo‘lib qoladi. Talab qilingan nomga ega o‘tkazib yuborilgan tekshiruv branch
qoidalariga o‘tgan, Mergify'ga esa muvaffaqiyatsiz deb ko‘rinadi; shu sababli #18961
(2026-11-04) holatlaridan birida navbatdan chiqarilgan.
omni-queue `skipped` holatida yakunlangan ishning o‘sha head'dagi haqiqiy ishlar o‘rnini
bosishiga yo‘l qo‘ymaydi ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Bu shartnoma `tests/unit/ci-mergify-candidate.test.mjs` va
`tests/unit/merge-queue/workflows.test.mjs` orqali mustahkamlangan.

### Qabul qilish reduktorida saqlanadigan dalillar

`scripts/quality/validate-release-acceptance.mjs` berilgan reja va uning manifestlarini
qisqartiradi; u reja to‘liq release pipeline'ini qamrab olishini tasdiqlamaydi.
Uning hisobotlari, hatto reja `VERIFIED` bo‘lsa ham, `releaseAcceptance: false` qiymatini
aniq o‘rnatadi. `release-acceptance.yml` workflow'i hali ham haqiqiy build, package, boot yoki
promotion receipt'lari o‘rniga shadow fixture'lardan foydalanadi.

CLI saqlangan dalillarni tekshirish uchun `--evidence-root` talab qiladi. Fayllar
`<evidence-root>/<artifact_id>/<member>` sifatida yechiladi va SHA-256 bilan xeshlanadi.
Dalilsiz PASS yozuvi, yo‘qolgan yoki o‘zgartirilgan fayl, xavfsiz bo‘lmagan yo‘l yoki symlink
tekshirishga to‘sqinlik qiladi. Yo‘qolgan fayllar bo‘sh muvaffaqiyatli log'larga teng emas.
Mavjud SHA/run/attempt tekshiruvlari mustaqil bo‘lib qoladi: mos baytlar eskirgan receipt'ni
qutqara olmaydi. Fayl yaxlitligi bajarilish haqiqiyligi yoki artifact promotion'ining isboti
emas.

### Statik skan inventari

Versiyalangan npm-alias inventari va statik skan a'zoligi
`config/quality/gate-manifest.json` faylida joylashgan. `npm run check:gate-manifest` buyrug‘ini
ishga tushirib, script nomlari va aniq buyruqlarni `package.json` bilan tekshiring; qo‘shishlar,
olib tashlashlar va buyruqdagi o‘zgarishlar ham lokal hook'ni, ham CI'dagi o‘zgarish
tasniflash job'larini muvaffaqiyatsiz qiladi. Alias workflow job'i, matrix nusxasi yoki test
holati emas: bu sonlar o‘zaro almashtiriladigan tarzda taqdim etilmasligi kerak.

Tanlangan alias'larni ishga tushirmasdan ko‘rish uchun
`npm run quality:scan -- --list` yoki `npm run quality:scan:fast -- --list` buyrug‘idan
foydalaning. Runner npm entrypoint'ini chaqiradi, shu sababli uning runtime'i (sozlangan
Bun bilan birga) saqlanadi. Manifest ushbu profillardan tashqaridagi alias'larni alohida
chaqiriladigan sifatida qayd etadi va maintenance buyruqlari faqat o‘qish uchun mo‘ljallangan
skan profillarida taqiqlanadi.

Bu profillar faqat statik skanni qamrab oladi. Ular product test'lari, coverage, packaging,
external check'lar yoki candidate'ning to‘liq release acceptance'ini tasdiqlamaydi.
Workflow'ga qabul qilish bog‘langan `config/quality/admission-policy.json` va
`scripts/quality/admission-verdict.mjs` orqali amalga oshiriladi. Release-observer profillari
alohida bo‘lib qoladi; ularga tegishli tekshiruvlar va receipt'larni mustaqil tekshiring.
To‘liq observer'ning statik buyruqlari `config/quality/release-green-static-profile.json`
faylida, jumladan `audit:deps`, mutation-test tanlovi va translation tekshiruvlari bilan
birga e'lon qilingan. Loader npm buyruqlarini package.json bilan hamda modellashtirilgan
CI/Quality deklaratsiyalari bilan tekshiradi; u shell token'larini argument sifatida
bajarish o‘rniga drift'ni rad etadi. Talab qilingan scanner SKIP/INCOMPLETE chiqishi PASS'ni
tasdiqlay olmaydi. Profil o‘zining external exclusion'larini qayd etadi va hosted coverage,
test matrix'lari, package yoki deployment dalillarining o‘rnini bosmaydi. Quyidagi nasriy
inventar ma'lumotnoma bo‘lib, gate amalda ishga tushganining isboti emas.

Script'lar `scripts/check/` (policy gate'lari) va `scripts/quality/` (ratchet engine) ostida
joylashgan. CI uchun yagona manba — `.github/workflows/ci.yml`.

### Release PR tezkor yo‘li (`quality.yml`)

`.github/workflows/quality.yml` `main`/`release` PRlari, `main` ga yuborishlar,
dispatch va merge guruhlarida CI'ni to‘ldiradi. PRlar yo‘l filtrlari qo‘llangan tezkor
tekshiruvlardan foydalanadi. Doimiy ravishda o‘chirilgan takroriy build olib tashlandi; haqiqiy
build/package/boot tekshiruvlari CI'da qoladi. Unit testlar to‘plami va vitest faqat CI'da
(`Unit Tests (N/16)` va `Vitest`) ishga tushadi.

| Job                                              | Scope                                                                                                                                                                        | Blocking              |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `Docs Gates (fast-path)`                         | Hujjatlar/kod PRlari; API hujjatlari havolalari va docs-all                                                                                                                  | Ha                    |
| `Fast Quality Gates`                             | Kod PRlari; ci.yml ishga tushiradigan hech qanday job bajarmaydigan statik tekshiruvlar, yangi kod ratchet'lari, TS7 ratchet'i, unutilgan turdosh testlar (tavsiya sifatida) | Ha                    |
| `Impacted unit tests (TIA shadow)`               | Kod PRlari; o‘zgarish ta’sir qiladigan unit testlar, #8084 uchun dalil sifatida (`Gate / Quality`dan tashqarida)                                                             | Yo‘q                  |
| `Merge integrity (changelog + generated skills)` | Draft bo‘lmagan PRlar; changelog va generatsiya qilingan skill'larni sinxronlash                                                                                             | Ha, forklar uchun ham |

#### Unutilgan turdosh testlar hisoboti

`npm run check:forgotten-sibling-tests` `Fast Quality Gates`ning tavsiya sifatidagi bosqichi
sifatida ishga tushadi va testlar ta’siri xaritasi ortidagi import resolver'dan qayta foydalanadi.
Har bir o‘zgartirilgan production moduli uchun, kandidat test pull-request diffida mavjud
bo‘lmaganda, u deterministik
`changed module/symbol -> static consumer -> candidate sibling test` zanjirlarini bildiradi.
Markdown xulosasi va JSON natijasi kalibrlash uchun
`forgotten-sibling-tests` workflow artefakti sifatida saqlanadi, bu bloklovchi ishga tushirishdan
oldin amalga oshiriladi.

Barrel re-export'lari va dinamik importlar faqat resolution diagnostikasi hisoblanadi; ular hech qachon
bloklovchi topilma hosil qilmaydi. Ko‘rib chiqilgan istisnolar
`config/quality/forgotten-sibling-allowlist.json`da saqlanadi. Har bir yozuv consumer va kandidat
testini nomlashi, aniq asos keltirishi hamda GitHub issue yoki pull request'iga havola berishi kerak.
Noto‘g‘ri formatdagi yozuvlar xavfsiz tarzda muvaffaqiyatsiz tugaydi. Istisnolar o‘chirilgan kandidat
testini yoki `.skip`/`.todo` qo‘shilgan diffni bostira olmaydi;
assertion'larni zaiflashtirish va boshqa niqoblash holatlari mustaqil ravishda bloklovchi
`check:test-masking` gate zimmasida qoladi.

### Job: `lint`

`main` yoki `release/**`ga qabul qilingan PRlardagi kod o‘zgarishlari uchun ishga tushadi. Xatolik yuz bersa,
merge'ni bloklaydi.

| Skript (`npm run ...`)            | Tekshiradi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Bloklaydi                                       |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:node-runtime`              | Node.js versiyasi qo‘llab-quvvatlanadigan oraliqda                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ha                                              |
| `check:cycles`                    | `src/` + `open-sse/` kataloglaridagi barcha siklik importlar (AST asosida, tsconfig `paths` yechilgan). Har qanday sikl mavjud bo‘lganda oddiy tekshiruv 1 kodi bilan chiqadi ( #15281 dan beri fail-closed) va SCC’larni ro‘yxatlaydi. `check:cycles:ratchet` (CI ishga tushiradigan tekshiruv) sikllar soni `quality-baseline.json` faylidagi `metrics.cycles` chegarasidan oshganda bloklaydi — hozirda 14, `direction: down`, shuning uchun faqat kamayishi mumkin (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ha (ratchet)                                    |
| `check:boundary`                  | `open-sse → src` bog‘liqligi: engine’dan ilovaga bo‘lgan fayldan-faylga noyob importlar (`scripts/quality/measure-boundary.mjs`; qirralar ro‘yxati v4 core/module-split tuzatishlarining navbatdagi ishlari ro‘yxatidir). Oddiy tekshiruv tavsiyaviy hisobot beradi (`quality:boundary` bilan bir xil). `check:boundary:ratchet` (CI ishga tushiradigan tekshiruv, shuningdek `quality.yml` fast-gates ratchet sikliga kiradi) son `quality-baseline.json` faylidagi `metrics.boundaryOpenSseToSrc` chegarasidan oshganda bloklaydi — o‘lchangan 771 qiymatida boshlangan, `direction: down`; `--update` bu qiymatni faqat pasaytiradi; PR’larda bazaga nisbatan hisoblanadi (`--base-ref`, quyida ko‘ring)                                                                                                                                                                                                                                                                                                                                                                                                                        | Ha (ratchet)                                    |
| `check:route-validation:t06`      | Barcha route’larda Zod sxemalari mavjudligi (6-darajali siyosat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ha                                              |
| `check:any-budget:t11`            | `@ts-expect-error // any` soni budjetdan oshmaydi (11-darajali turniket)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ha                                              |
| `check:provider-consistency`      | `providers.ts` dagi har bir provayder `providerRegistry.ts` da mos yozuvga ega (va aksincha, ruxsat etilganlar ro‘yxati doirasida)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ha                                              |
| `check:model-lifecycle`           | Qo‘lda yuritiladigan uchta marshrutlash jadvali repozitoriyga kiritilgan lifecycle snapshot (#11503) bilan izchil qoladi: `FITNESS_TABLE` (`taskFitness.ts`) `REGISTRY` yo‘naltira oladigan nafaqaga chiqarilgan hech qanday id uchun ball bermaydi; har bir `BUILT_IN_ALIASES` maqsadi `REGISTRY` da mavjud va nafaqaga chiqarilgan id’lar snapshotida mavjud emas; `REGISTRY` da hali ham qolgan har bir nafaqaga chiqarilgan id yo‘naltiriladi yoki `allowedRetiredInCatalog` ro‘yxatida ko‘rsatiladi; `DEFAULT_DEGRADATION_MAP` dagi hech bir manba yoki maqsad ushbu snapshotda nafaqaga chiqarilgan sifatida ko‘rsatilmagan. Bu model hozirda faol upstream orqali taqdim etilayotganini isbotlamaydi. Oflayn ishlaydi — `config/quality/model-lifecycle.json` bilan taqqoslaydi; bu fayl qo‘lda `npm run quality:refresh-model-lifecycle` buyrug‘i bilan yangilanadi (tarmoq kerak; CI ga ulanmagan). `allowedRetiredInCatalog` — bosqichma-bosqich qisqartirish cheklovi: yozuvni faqat tracking issue bilan qo‘shing.                                                                                                     | Ha                                              |
| `check:fetch-targets`             | Klient tomonidagi `src/` ichidagi har bir `fetch("/api/...")` haqiqiy `route.ts` fayliga mos keladi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ha                                              |
| `check:deps`                      | Repozitoriydagi har bir `package.json` bo‘ylab `npm install` orqali o‘rnatiladigan barcha bog‘liqliklar `dependency-allowlist.json` da mavjud; yangi pinlanmagan yoki slopsquatting qilingan paketlar belgilanadi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ha                                              |
| `audit:deps`                      | Beshta mustaqil lockfile’ning barchasi bo‘yicha npm auditi (root, Electron, OpenCode plaginlari v1/v2 va provayder). Yuqori va kritik ogohlantirishlar ushbu root’lardagi `package.json` yoki `package-lock.json` faylini o‘zgartiradigan pull request’ni hamda PR bo‘lmagan har bir ishga tushirishni bloklaydi (tungi Release-Green base-red holatini ochadi); boshqa pull request’lar esa ogohlantirish oladi. `config/quality/dependency-audit-exceptions.json` dagi ko‘rib chiqilgan, muddati tugaydigan istisnolar (`check:vuln-ratchet` bilan umumiy) ro‘yxatdagi, kritik bo‘lmagan dev-only paket ogohlantirishlarini qamrab olishi mumkin; quyidagi “Bog‘liqliklar bo‘yicha ogohlantirish istisnolari” bo‘limiga qarang. Yetishmayotgan yoki muvaffaqiyatsiz auditlar INCOMPLETE hisoblanadi va bloklanadi. Har bir qamrov doirasiga oid lock hash’lari va hisobotlar saqlab qolinadi.                                                                                                                                                                                                                                    | Ha                                              |
| `check:lockfile`                  | `package-lock.json` yaxlitligi — HTTPS reyestri, yaxlitlik xeshlari, host override'lari yo‘q                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ha                                              |
| `check:licenses`                  | Ishlab chiqarish bog‘liqliklari uchun SPDX litsenziyalarining ruxsat etilgan ro‘yxati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ha                                              |
| `check:tracked-artifacts`         | Build artefaktlari / commit qilingan `node_modules` simlinklari yo‘q (husky pre-commit’da ham ishga tushadi; pre-push ataylab yengil — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ha                                              |
| `check:ai-attribution`            | PR commitlari, sarlavhasi yoki matnida AI/bot `Co-Authored-By` treyleri yoki AI tomonidan generatsiya qilingan footer yo‘q — Qat’iy qoida #16 (`quality.yml` dagi PR→`release/**` uchun fast-gates siklida — hodisa payload’ini o‘qiydi, PR bo‘lmagan holatlarda hech narsa bajarmaydi — va PR→`main` uchun `ci.yml` lint’dagi faqat PR bosqichi; shuningdek husky `commit-msg` hook’i; inson hammualliflariga ruxsat berilgan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:vitest-exclusions`         | Har bir Vitest istisnosida kuzatuv masalasi ko‘rsatilgan va u `config/quality/vitest-exclusions.json` faylida mavjud (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ha                                              |
| `check:file-size`                 | Manba fayllari (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` chegarasida, test fayllari (`*.test.ts(x)`) esa `testCap` chegarasida qoladi; `file-size-baseline.json` faylida muzlatilgan (`frozen` / `testFrozen`) fayllar qayd etilgan hajmidan oshib ketmasligi kerak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ha                                              |
| `check:error-helper`              | Executorlar/handlerlardagi xato javoblari `buildErrorBody()` / `sanitizeErrorMessage()` funksiyalaridan foydalanadi (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ha                                              |
| `check:migration-numbering`       | Migratsiya fayllari nomlari: eski `001`–`241` seriyasi o‘zgarmaydi, yangi fayllar esa `YYYYMMDDHHMMSS_<description>.sql` ko‘rinishida bo‘ladi. PR bazasiga nisbatan u o‘chirilgan migratsiyani, moslik yozuvisiz qayta nomlangan migratsiyani hamda tartibdan tashqari yoki tahrirlangan va yakuniy sxemasi kommutativ bo‘lmagan migratsiyani rad etadi. Shuningdek, commit `src/lib/db/migrations/` ostidagi faylni stage qilganda husky pre-commit hook ichida ham ishga tushadi (faqat nomlar, dublikatlar va o‘zgarmaydigan seriya tekshiriladi; baza bilan taqqoslash CI’da qoladi — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:public-creds`              | `publicCreds.ts` dan tashqarida hech qanday literal OAuth `client_id`/`client_secret` yoki Firebase Web kalitlari bo‘lmasligi kerak (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ha                                              |
| `check:db-rules`                  | `src/lib/db/` modullaridan tashqarida xom SQL bo‘lmasligi kerak; `localDb.ts` dan barrel-importlar bo‘lmasligi kerak (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ha                                              |
| `check:known-symbols`             | Dispatch jadvallarida ro‘yxatdan o‘tkazilgan provider executorlari, routing strategiyalari va translatorlar diskdagi fayllarga mos keladi — yetim yoki e’lon qilinmagan belgilar mavjud emas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ha                                              |
| `check:route-guard-membership`    | Child process ishga tushiradigan har bir route `isLocalOnlyPath()` orqali tasniflanadi (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ha                                              |
| `check:test-discovery`            | Repozitoriydagi har bir `*.test.ts` / `*.spec.ts` fayl kamida bitta test runner tomonidan yigʻiladi (ratchet: `test-discovery-baseline.json` dagi yetim fayllar roʻyxati faqat qisqarishi mumkin)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ha                                              |
| `check:test-tla-order`            | `tests/unit` ostidagi hech bir `node:test` fayli testni roʻyxatdan oʻtkazib, yuqori darajadagi `await` ga yetib borib, soʻngra yana testlarni roʻyxatdan oʻtkazmaydi (#18045; ratchet: `test-tla-order-allowlist.json` faqat qisqarishi mumkin)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ha                                              |
| `check:agent-skills-sync`         | Yaratilgan agent-koʻnikmalari artefaktlari ularning manba katalogiga mos keladi (tafovutlar yoʻq). Reliz rejimi har bir koʻnikmani tekshiradi; feature PR (`pr` rejimi) faqat yaratilgan matni oʻzgartirilgan koʻnikmalarni tekshiradi — [Yaratilgan fayllar va hosilaviy bazislar](#generated-files-and-derived-baselines-written-at-release) ga qarang                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:provider-asset-provenance` | Provayder logotiplari/aktivlari qayd etilgan kelib chiqish maʼlumotiga ega                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `lint:json`                       | JSON konfiguratsiya fayllari tahlil qilinadi va repozitoriy lint qoidalariga javob beradi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | Xatolarsiz TypeScript kompilyatsiyasi (faqat maslahat xarakteridagi ogohlantirishlar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ha                                              |
| `typecheck:noimplicit:core`       | Qat’iy `noImplicitAny` — kelajakni ko‘zlab joriy etilgan; avvaldan mavjud ko‘plab chaqiruv joylariga hali ham annotatsiyalar kerak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Tavsiya etiladi** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` `src/app/(dashboard)/**` doirasida ishlaydi (#7033) — `typecheck:core`ning saralangan 27 ta fayldan iborat ruxsat ro‘yxatiga dashboard’dagi hech qaysi TSX fayli kirmaydi, `next build` ham uni hech qachon turlar bo‘yicha tekshirmaydi (`next.config.mjs` `ignoreBuildErrors: true` ni o‘rnatadi), shu sababli u yerdagi yetim identifikator regressiyalari (#6625/#6909) CI uchun ko‘rinmas edi. Har bir fayl/TS-kod bo‘yicha muzlatilgan hisob bazasi bilan farqni tekshiradi (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`dagi eskirgan majburiy tekshirish usuli bilan bir xil) — faqat bazadagi hisobdan tashqari YANGI xatolar gate’ni muvaffaqiyatsiz qiladi; avvaldan mavjud xato tuzatilganda `--update` bilan hisobni kamaytiring.                                                                                                                                                                                                                                                                                                                                                  | Ha                                              |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) bo‘yicha butun ilovaning production tur tekshiruvi; `typecheck:core`ning 27 ta fayldan iborat ruxsat ro‘yxati va dashboard gate qamrab olmaydigan qismlar ham tekshiriladi. `config/quality/build-typecheck-baseline.json` bilan farqni tekshiradi; yangi yoki oshirilgan har bir fayl/kod hisobi muvaffaqiyatsizlikka olib keladi, kamaygan hisob esa sizdan uni bosqichma-bosqich yangilashni so‘raydi. Ish jarayonida yangi yoki oshirilgan juftlik mavjud bo‘lsa, `--update` `--force-regressions` berilmaguncha rad etiladi; yangi jim qilingan fayl ham `--force-nocheck` berilmaguncha rad etiladi. Shuning uchun yashil natija olish uchun bazani kengaytirish va doimiy jimlik berish — ataylab bajariladigan ikkita alohida amal. Oddiy `--force` rad etiladi. Shuningdek, build doirasida `@ts-nocheck` ishlatilishini `config/quality/ts-nocheck-baseline.json` bilan solishtirib tekshiradi, chunki undan foydalanuvchi fayl umuman diagnostika qaytarmaydi va aks holda barcha gate’lar uchun ko‘rinmas bo‘lib qoladi. | Ha                                              |

#### Ikki tur tekshiruvi dasturi turlicha javob beradi

`typecheck:core` va `check:build-typecheck` turli parametrlar ostida turli dasturlarni
kompilyatsiya qiladi va bir xil fayl birida toza, boshqasida esa xatolarga to‘la bo‘lishi
mumkin.

`tsconfig.build.json` `"strict": false` ni o‘rnatadi, shuning uchun `noImplicitAny`
o‘chirilgan. Core konfiguratsiyasi qat’iyroq parametrlar bilan saralangan 27 ta fayldan
iborat ruxsat ro‘yxatini kompilyatsiya qiladi va har bir yozuvning import grafigini
kuzatadi, shu sababli build dasturida hech qachon paydo bo‘lmaydigan fayllar ham u yerda
tekshiriladi.

Bu fayl tiplarga ega yoki yo‘qligini baholashda muhim: **`check:build-typecheck` ostida
nol diagnostika nol xato degani emas**. 26 ta fayldan `@ts-nocheck` olib tashlanganda,
ularning 23 tasi build dasturida toza ekanligi aniqlandi; ulardan 16 tasida qat’iy
dasturda taxminan 120 ta implicit-any xatosi yuzaga chiqdi. Faylni toza deb hisoblashdan
oldin ikkalasini ham tekshiring.

### Ish: `quality-gate`

`lint`dan keyin ishga tushadi (u lint ishining ESLint hisobotini o‘qiydi), unit shard’lari va
`test-coverage` bilan parallel ishlaydi: coverage’ni kutmaydi. Xato yuz bersa, merge’ni bloklaydi.

| Skript                       | Tekshiradi                                                                                                                                                                                                                                        | Bloklaydi                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | `quality-metrics.json` faylini chiqaradi (lint ishining hisobotidan ESLint ogohlantirish/xato sonlari, OpenAPI va i18n UI qamrovi; bu ishda qamrov hisoboti yo‘q)                                                                                 | Ha (ratchet’dan yuqorida) |
| `quality:ratchet`            | `quality-baseline.json` dagi `coverage.*` dan tashqari har bir metrikada regressiya yo‘qligini tekshiradi (`--allow-missing --except coverage.`; ESLint ogohlantirishlari ≤ baseline)                                                             | Ha                        |
| `check:duplication`          | Kod dublikatsiyasi (jscpd@4) `quality-baseline.json` dagi baseline’dan oshmasligini tekshiradi                                                                                                                                                    | Ha                        |
| `check:complexity`           | Fayl darajasidagi siklomatik murakkablik belgilangan chegaradan oshmasligini tekshiradi (asosiy ESLint `complexity` + `max-lines-per-function`)                                                                                                   | Ha                        |
| `check:cognitive-complexity` | Kognitiv murakkablik ratchet’i (`eslint-plugin-sonarjs`) — alohida ESLint tekshiruvi; CI ikkalasini yagona `check:complexity-ratchets` bosqichi sifatida ishga tushiradi                                                                          | Ha                        |
| `check:dead-code`            | Ishlatilmagan eksportlar / fayllar ratchet’i (knip) baseline’ga nisbatan regressiya qilmasligini tekshiradi                                                                                                                                       | Ha                        |
| `check:compression-budget`   | Siqish benchmark byudjeti — har bir dvigatel bo‘yicha token tejash minimumlari regressiya qilmasligini tekshiradi                                                                                                                                 | Ha                        |
| `check:type-coverage`        | Tip bilan qamrab olingan foiz ratchet’i (`type-coverage`) regressiya qilmasligini tekshiradi; asosan `typecheck:noimplicit:core` tekshiruvini qamrab oladi                                                                                        | Ha                        |
| `check:codeql-ratchet`       | Ochiq CodeQL ogohlantirishlari soni regressiya qilmasligini tekshiradi (`gh api` orqali o‘qiydi; tokensiz holatda xatoliksiz o‘tkazib yuboradi) — yangilash davriyligi va qo‘lda ishga tushirish uchun quyidagi "CodeQL ratchet" bo‘limiga qarang | Ha                        |
| `check:type-scale-ratchet`   | Kit tip masshtabi: 12 px dan kichik o‘lchamlar va `src/` ichidagi `font-bold` faqat kamayishi mumkin (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook’da ham mavjud                                                               | Ha                        |

#### Qamrov ratchet’i `test-coverage` da ishlaydi

`quality-baseline.json` dagi `coverage.*` metrikalari `quality-gate` da baholanmaydi.
`test-coverage` ishi ("Coverage") ularni birlashtirilgan hisobotni
(`coverage/coverage-summary.json`) yaratadigan bosqichdan darhol keyin o‘zi baholaydi:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` nomi prefiks bilan boshlanadigan metrikalarni qoldiradi, `--except <prefix>`
  esa qolgan barcha metrikalarni qoldiradi (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  bilan collector qamrov xulosasini va boshqa hech narsani o‘qimaydi: ESLint bo‘yicha yurib chiqish ham,
  lint artefakti ham yo‘q, shuning uchun `test-coverage` `lint` ga bog‘liq emas.
- `test-coverage` dagi ish qat’iy: unda `--allow-missing` yo‘q, shuning uchun hisobot taqdim etmagan
  baseline’dagi `coverage.*` metrikasi ishni muvaffaqiyatsiz tugatadi. Hech bir baseline metrikasini
  tanlamaydigan filtr (prefiksdagi xato) metrikalar soni nol bo‘lib, muvaffaqiyatli yakunlanish o‘rniga
  2-kod bilan chiqadi.
- Baseline’dagi har bir metrika aynan ikki ishning bittasi tomonidan baholanadi;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline va `ci.yml` ni o‘qiydi hamda
  ikkita bo‘lak ustma-ust tushsa yoki biror metrika chetda qolsa, muvaffaqiyatsiz tugaydi.

Nima uchun bo‘lingan: ilgari `quality-gate` faqat qamrov xulosasini o‘qish uchun
`test-coverage` tugashini kutardi, bu esa butun ishni CI’ning muhim yo‘lining oxiriga qo‘yardi va uning
`--allow-missing` parametri mavjud bo‘lmagan qamrov hisobotini qamrov ratchet’ini o‘tkazib yuborishga aylantirardi.
Endi deterministik ratchet’lar unit shard’larida yoki qamrov ishida nima yuz berishidan qat’i nazar ishlaydi.
Qamrov regressiyasi `test-coverage` ishini ("Coverage" tekshiruvi) muvaffaqiyatsiz tugatadi,
endi "Quality Ratchet" ishini emas.

#### Unit qamrovi: har bir shard bo‘yicha birlashtiriladi

Har bir `test-unit` shard’i o‘zining xom V8 qamrovini birlashtiradi, `test-coverage` esa
qaror qabul qiluvchi hisobotga 16 ta natijani birlashtiradi. Har bir hodisada (pull request, push,
omni-queue nomzodi, `merge_group`, dispatch):

- har bir shard testlar to‘plamini xom V8 qamrovi bilan ishga tushiradi, uni muhrlaydi (`prepare-v8-coverage.mjs pack`),
  muhrlangan artefaktni bitta qisman agregatga birlashtiradi (`prepare-v8-coverage.mjs merge-shard`,
  bunda admission, verification va fold `prepare` foydalanadigan jarayon bilan bir xil) va uni
  `coverage-partial-<attempt>-<shard>` sifatida yuklaydi. Qisman artefakt u birlashtirilgan
  muhrlangan xom manifestni (`pack-manifest.json`, baytma-bayt o‘zgarmagan holda) o‘z ichiga oladi.
  Muvaffaqiyatli shard boshqa hech narsa yuklamaydi; muvaffaqiyatsiz shard esa o‘zining xom fayllarini
  `failed-unit-coverage-<attempt>-<shard>` sifatida yuklaydi;
- `test-coverage` har bir shard uchun ishlab chiqaruvchini `select-v8-coverage.mjs <receipt> 16
partial` bilan tanlaydi (shard’ning eng so‘nggi urinishi, muvaffaqiyatli, paketlash, birlashtirish va
  yuklash bosqichlari yakunlangan: o‘zining `v8-shard-partial-provenance-v1` receipt siyosati ostidagi
  xom artefaktlar amal qilgan qoida), ushbu 16 ta qisman artefaktni artefakt identifikatori bo‘yicha
  yuklab oladi, ularni birlashtiradi (`prepare-v8-coverage.mjs combine`) va yuqoridagi chegaralar
  hamda qamrov ratchet’i bilan c8 hisobotini yaratadi.

U yopiq holatda xatoga uchraydi. `combine` qisman fayl mavjud bo‘lmaganda, boshqa urinish, ishga tushirish yoki nomzodga tegishli bo‘lganda, o‘zgartirilganda (uning packed yoki raw xeshi), qisman fayl nomi ostidagi raw artifact bo‘lganda, receipt tanlagan fayl bo‘lmaganda, boshqalarnikidan boshqa checkout root ostida birlashtirilganda yoki o‘zi olib yurgan sealed manifestdan boshqa raw inputlar, baytlar yoki candidate sources ko‘rsatilganda c8 ishga tushishidan oldin jobni to‘xtatadi. `prepare` va `merge-shard` raw artifact nomi ostidagi qisman faylni rad etadi, har bir kutilgan shard esa instrumented coverage olib kelishi kerak. Sealed manifestga tekshiruv deklarativdir: u qisman fayl va u olib yuradigan manifest o‘zaro mosligini isbotlaydi, qisman fayl aynan shu raw fayllardan yig‘ilganini emas; demak, matching manifest bilan qayta forged va sealed qilingan qisman fayl, avvalgidek, forged raw artifact o‘tganidek o‘tadi. `tests/unit/build/v8-shard-partials.test.mjs` va
`tests/unit/build/v8-partial-selection.test.mjs` rad etishlarni qat’iy belgilaydi;
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow’ni qat’iy belgilaydi va uning bosqichlarini boshidan oxirigacha ishga tushiradi.

Haqiqiy ishga tushirishlarda (46251359087 va 46277472990) o‘lchanganda: qisman fayl 25–29 MB hajmga ega, shardning raw artifact’i esa 2.6–2.8 GB bo‘lgan. Shard 40–70 s ko‘proq ishlaydi: `merge-shard` 55–90 s oladi, uning o‘rniga ishlatilgan raw upload esa 15–26 s olgan. Ichiga merge qo‘shilgan holda o‘lchangan eng sekin shard 27.8 daqiqa ishladi, bu har bir event’dagi `test-unit` limiti — 35 daqiqadan taxminan 7 daqiqa kam. Merge bosqichida ikkita limit bor, shuning uchun osilib qolgan merge bosqichni muvaffaqiyatsiz qiladi, shard esa o‘zining raw fayllarini baribir saqlab qoladi: buyruq job shell’i ichida `timeout --kill-after=30s 300` ostida ishlaydi, bosqichning 6 daqiqalik `timeout-minutes` qiymati esa runner agent’ining zaxira cheklovi bo‘lib qoladi. Agent cheklovining o‘zi shard 3 candidate b156 uchun osilib qolganda ishga tushmadi (job 142010779551, 30 daqiqadan keyin job limitida bekor qilingan). Uning heap’i har bir V8 isolate uchun 2048 MB: asosiy thread va 4 tagacha verification thread runner’ning 16 GB xotirasi ichida qoladi, holbuki har biriga 8192 MB ajratish 40 GB talab qilgan. Vaqt `test-coverage` bosqichida qaytadi: u endi raw artifact’larni yuklab olmaydi (126–259 s; 21.8 GB o‘rniga 211 MB qisman fayllar), avval runner diskini bo‘shatmaydi (52–147 s; hosted runner’da bu bosqich ishga tushishidan oldin 87 GB bo‘sh joy bor edi) va raw fold’ni ham bajarmaydi; raw fold’da Merge + report + gate 711–764 s olgan, `combine` esa 26–29 s olgan.

**Raqamlardagi bitta o‘zgarish.** Har bir shard bo‘yicha fold barcha raw inputlarning to‘liq fold’i bilan har bir funksiyaning har bir offsetidagi execution count bo‘yicha mos keladi (o‘sha ishga tushirishda 87,079 ta funksiya taqqoslangan, hech birida count boshqacha bo‘lmagan), statements, lines va functions bo‘yicha ham ular bir xil bo‘lgan. Ammo qo‘shni range’larning qanday nested bo‘lishi bo‘yicha mos kelmaydi: merge library har bir bosqichda count’i teng bo‘lgan qo‘shni range’larni birlashtiradi, shuning uchun nesting namunalar uchrashadigan tartibga bog‘liq bo‘ladi, c8 esa har bir range uchun bitta branch sanaydi. O‘sha ishga tushirishda per-shard fold 1,360 ta ko‘proq covered branch va jami 1,359 ta ko‘proq branch sanadi: 84.86% 84.93% ga aylandi (+0.07 point). Bu shovqin emas, metoddagi bir martalik siljishdir: full fold’ning o‘sha inputlarini qayta tartiblash 159 ta raw fayldan iborat namunada branch count’ni 10,838 tadan ko‘pi bilan 5 taga o‘zgartirdi. Coverage ratchet shu sababli siljimaydi:
`coverage.branches` (baseline 65.08, direction up) faqat pasayishda muvaffaqiyatsiz bo‘ladi, `_policy.requireTighten` esa `false` (velocity phase) bo‘lgan paytda `--require-tighten` maslahat xarakteridadir. Baseline bu o‘zgarish bilan emas, release tomonidan qayta o‘lchanadi.

**O‘tishga qanday qaror qilindi.** O‘tishgacha per-shard merge pull request’larda full fold yonida shadow rejimida ishladi va `scripts/ci/compare-v8-coverage-shadow.mjs` ikkalasini taqqosladi (`coverage-shadow-compare` artifact’i 14 kun saqlandi). Uning `acceptable` qiymati branch jami o‘lchangan tartib shovqini (reference’ning 0.05 foizi) ichida qolishini ham talab qilgan, yuqoridagi nesting farqi esa tuzilishiga ko‘ra bu chegaradan oshadi; shu sababli o‘tish mezoni `equivalent` bo‘ladi: bir xil inputlar, script’lar, funksiyalar va source map’lar, har bir offsetda bir xil count, statements, lines va functions esa bir xil. Full fold
(`prepare`, `select-v8-coverage.mjs` kind ko‘rsatilmaganda hamon shuni taqdim etadi) va comparison lokal foydalanish uchun saqlanadi: bir xil sealed raw artifact’larni ikkala usulda fold qilib, taqqoslash mumkin.

**Ma’lum cheklov.** Qisman fayl transform evidence olib yurmaydi, shuning uchun `combine` bir shard’ning source layout’ini boshqasiga proyeksiya qila olmaydi: u boshqa checkout root’lar ostida birlashtirilgan qisman fayllarni oldindan rad etadi (`partial-checkout-roots-differ`). Hosted runner’lar bitta path ostida checkout qiladi, shuning uchun u yerdagi shard’lar hech qachon farq qilmaydi. Pull request’ning test shard’larini self-hosted slot’lariga yuboradigan repository variable (2026-10-28 dan beri o‘chiq) ularni turli path’lar ostida ishga tushiradi: yoqilganida, bunday har bir pull request’ning Coverage job’i qisman fayllar bu evidence’ni olib yurmaguncha shu rad etish sababli muvaffaqiyatsiz bo‘ladi (`docs/ops/RUNNER_BOX.md`).

Execution count’larni o‘zgartirishi ma’lum bo‘lgan bitta holat bor: count olib yuradigan function-level sample (block detail yo‘q). V8 block detail’siz funksiyalarni faqat ular hech qachon ishlamaganida hisobot qiladi va 171 mingta haqiqiy function sample ichida count’li birortasi ham uchramadi; incremental merge bunday dastlabki ikkita sample’ning birinchisidagi count’ni saqlab qoladi, shuning uchun natija qaysi sample avval uchrashishiga bog‘liq bo‘ladi.

### Job: `quality-extended`

Job darajasida `continue-on-error` bo‘lmagan mixed job: `--ratchet` uzatadigan bosqich `quality-baseline.json` bilan solishtirilganda o‘lchangan regression aniqlansa, job’ni muvaffaqiyatsiz qiladi. Faqat `check:circular-deps` va scanner install bosqichi advisory hisoblanadi (bosqich darajasidagi `continue-on-error: true`). External scanner’lar `gh release download` orqali o‘rnatiladi; gitleaks mavjud bo‘lmaganda `check:secrets` o‘zini o‘tkazib yuboradi (exit 0), `check:vuln-ratchet`, `check:workflows` va `check:openapi-breaking` esa ularning o‘lchovi mavjud bo‘lmasa yopiq holatda xatoga uchraydi.

| Skript                   | Tekshiradi                                                                                                                                                                                                                                                                           | Bloklash                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `check:circular-deps`    | Siklik bog‘liqliklar mavjud emas (dpdm)                                                                                                                                                                                                                                              | **Tavsiyaviy**                                           |
| `check:bundle-size`      | Bundle hajmi belgilangan chegaradan oshmaydi; o‘lchab bo‘lmaydigan hajm ham xato hisoblanadi                                                                                                                                                                                         | **--ratchet bilan bloklovchi**                           |
| `check:secrets`          | Maxfiy ma’lumotlarni skanerlash (gitleaks) — ikkilik fayl mavjud bo‘lmasa, o‘tkazib yuboriladi                                                                                                                                                                                       | **--ratchet bilan bloklovchi**                           |
| `check:vuln-ratchet`     | Bog‘liqliklardagi zaifliklar (osv-scanner) yomonlashmaydi — o‘lchanmagan bo‘lsa, `--ratchet` INCOMPLETE sifatida xatolik qaytaradi (chiqish kodi 2)                                                                                                                                  | **--ratchet bilan bloklovchi**                           |
| `check:workflows`        | Workflow lint tekshiruvi (actionlint + zizmor); skanerlar mavjud bo‘lmasa yoki buzilgan bo‘lsa, hisobotlar yaroqsiz bo‘lsa yoki ratchet bazasi mavjud bo‘lmasa, INCOMPLETE sifatida xatolik qaytaradi. Yaroqli topilmalar tanlangan qat’iy/tavsiyaviy/ratchet siyosatiga amal qiladi | Bajarish talab qilinadi; CI’da zizmor ratchet bloklovchi |
| `check:openapi-breaking` | Qadalgan hodisa commitlariga nisbatan ommaviy API shartnomasi (PR merge-base, push’dan oldingi commit, merge-group bazasi; rejalashtirilgan/qo‘lda ishga tushirishda checkout’ning birinchi parent’i); talab qilinadigan o‘lchov bajarilmasa, tekshiruv muvaffaqiyatsiz tugaydi      | **--ratchet bilan bloklovchi**                           |

### Job: `docs-sync-strict`

`main` yoki `release/**` ga qabul qilingan PR’larda hujjatlar yoki kod o‘zgarganda ishga tushadi. Xatolik yuz bersa, merge’ni bloklaydi.  
`quality.yml` dagi `docs-gates` job’i ham ushbu o‘zgarishlar uchun `check:docs-all` ni ishga tushiradi.

| Skript                         | Tekshiradi                                                                                                                                                                                      | Bloklash                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Quyidagi 6 ta quyi gate’ni ketma-ket ishga tushiradigan meta-gate                                                                                                                               | Ha                         |
| ↳ `check:docs-sync`            | CHANGELOG va OpenAPI versiyalarining muvofiqligi, PR root katalogini tahrirlaganda `llm.txt` ning qat’iy mirror’lari va release rejimida to‘liq mirror tekshiruvlari                            | Ha                         |
| ↳ `check:docs-counts`          | Prozadagi hisoblar (provider’lar soni, migratsiyalar soni va boshqalar). Ikki rejim mavjud: feature PR’larida `pr`, boshqa joylarda `release` — quyidagi “Hosilaviy qiymatlar” bo‘limiga qarang | Ha                         |
| ↳ `check:env-doc-sync`         | `.env.example` dagi har bir env o‘zgaruvchisi hujjatlardagi jadvalda hujjatlashtirilgan va aksincha                                                                                             | Ha                         |
| ↳ `check:deprecated-versions`  | OmniRoute’ga aniq bog‘langan versiyalarni belgilaydi (3.6.x va undan oldingi versiyalar). Sanalarni e’tiborsiz qoldiradi.                                                                       | Faqat `--strict` bilan     |
| ↳ `check:doc-links`            | Hujjatlardagi ichki markdown havolalari haqiqiy fayllarga (`[text]`/`(path)` shaklida) olib boradi                                                                                              | Ha                         |
| ↳ `check:fabricated-docs`      | Hujjatlarda keltirilgan route’lar, env o‘zgaruvchilari, CLI buyruqlari, hook nomlari va fayl yo‘llari kod bazasida mavjud. `--strict` orqali qat’iy gate; flag’siz yumshoq xatolik              | CI’da `--strict` orqali ha |
| `check:cli-i18n`               | CLI `t()` kalitlari `bin/cli/locales/en.json` da mavjud (ikkala rejimda); pt-BR / zh-CN / zh-TW ning `en.json` bilan pariteti faqat release rejimida                                            | Ha                         |
| `check:openapi-coverage`       | OpenAPI spetsifikatsiyasi mavjud real route’larning kamida ratchet orqali belgilangan quyi chegarasini qamrab oladi                                                                             | Ha                         |
| `check:openapi-security-tiers` | `openapi.yaml` dagi xavfsizlik darajasi annotatsiyalari `routeGuard.ts` tasniflari bilan muvofiq                                                                                                | **Tavsiyaviy**             |
| `check:openapi-routes`         | `openapi.yaml` dagi har bir path haqiqiy `route.ts` ga mos keladi (gallyutsinatsiyaga qarshi)                                                                                                   | Ha                         |
| `check:docs-symbols`           | `docs/**/*.md` dagi har bir `/api/...` havolasi haqiqiy `route.ts` ga mos keladi (gallyutsinatsiyaga qarshi)                                                                                    | Ha                         |
| `i18n translation drift`       | `docs/i18n/**` mirror’lari va `.i18n-state.json` o‘rtasidagi farq — PR’larda tavsiyaviy (mirror’lar tarjima to‘lqini orqali yangilanadi), push va tungi ishga tushirishlarda qat’iy             | PR’larda **Tavsiyaviy**    |

#### Tarjima mirror’lari hosilaviy fayllardir (PR rejimi va release rejimi)

Tarjima toʻlqini (`docs/i18n-*` / `chore/i18n-*`, jumladan, rejalashtirilgan
`i18n-mirror-refresh.yml`) va relizni yangilash jarayonining qayta yozilishi tarjima qilingan koʻzgularni hamda `.i18n-state.json` faylini yangiladi.
Ildizdagi `llm.txt` faylini oʻzgartiradigan funksiya PRlari uning mexanik nusxalarini ham commit qiladi. Koʻzgu nazoratlari
oʻz rejimini `scripts/check/lib/gateMode.mjs` orqali quyidagi tartibda aniqlaydi: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, soʻng Actions hodisasi. Mahalliy ishga tushirishlar uchun standart rejim — `release`.

- `check:docs-sync` reliz rejimida barcha tekshiruvlarni bajaradi. PR rejimi package.json/OpenAPI
  versiyalarini, ildiz CHANGELOG sarlavhalarini va oʻrnini yangi hujjatlar egallagan eski hujjatlarni tekshiradi. `config/quality/derived-paths/*.json` ichida tarjima
  yozuvchisi sifatida eʼlon qilingan bosh branch ikkala koʻzgu tekshiruvini ham qatʼiy rejimda bajaradi. `llm.txt`
  yoki uning nusxalarini tahrirlaydigan PR qatʼiy `llm.txt` tekshiruvini, tarjima qilingan CHANGELOG
  koʻzgularini tahrirlaydigan PR esa qatʼiy CHANGELOG tekshiruvini bajaradi. Ikkala hujjat topshirigʻi ham Actions PR
  merge commitining birinchi ota commitidan diff bazasi sifatida foydalanadi. PR ildizdagi `llm.txt` faylini oʻzgartirganda,
  `node scripts/i18n/sync-llm-mirrors.mjs` buyrugʻini ishga tushiring va uning natijasini ildizdagi oʻzgarish bilan birga commit qiling. Boshqa
  PRlarda izchillik tekshiruvi har bir koʻzgu mavjud boʻlsa, meros qolgan `llm.txt` tafovutiga ruxsat beradi,
  uning `---` ajratgichini saqlaydi va ildizdagi asosiy matnni yoki koʻpchilik koʻzgular ulashadigan asosiy matnni oʻz ichiga olishini talab qiladi.
- `check:pr-derived-paths` ildizdagi `llm.txt` oʻzgarishi bilan birga ushbu mexanik nusxalarga ruxsat beradi, agar
  commit qilingan nusxalar bazaviy versiyalardan nusxa oluvchi vosita yaratgan natijaga, jumladan, ularning lokal
  sarlavhalariga mos kelsa. Boshqa tarjimalar mavjud hosilaviy oilalar qoidalariga amal qiladi.
- Pre-commit hook `check-docs-sync.mjs --mode=pr` buyrugʻini ishga tushiradi, chunki oddiy mahalliy ishga tushirish standart ravishda
  reliz rejimidan foydalanadi; bunda bazadan meros qolgan eskirgan koʻzgu tarjima toʻlqini ishga tushmaguncha
  har bir keyingi commitni bloklagan boʻlardi. Xuddi shu qoida Husky
  hooki tomonidan ishga tushiriladigan rejimga bogʻliq har qanday nazoratga ham tatbiq etiladi: hook `--mode=pr` parametrini uzatadi, reliz rejimidagi ishga tushirishlar esa qatʼiy hukmni beradi.
- Koʻzgu mazmunining unit testlari (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — reliz rejimi har bir lokalni tekshiradi. PR rejimi faqat
  `.i18n-state.json` maʼlumotlariga koʻra inglizcha manba bilan dolzarb boʻlgan koʻzgularni tekshiradi (butun fayl xeshi yoki test biriktirgan
  boʻlimning qayd etilgan xeshi) va eskirganlarini sababini koʻrsatgan holda oʻtkazib yuboradi.
  `target_hash` kelib chiqishini tekshirish har ikki rejimda ham har bir lokal uchun bajariladi. Dolzarblik har bir `## `
  boʻlim uchun alohida aniqlanadi; `run-translation.mjs` aynan shu birliklarni xeshlaydi. Uzun boʻlim (ushbu fayldagi
  nazoratlar roʻyxati uning qariyb yarmini tashkil qiladi) ichidagi har qanday tahrir ushbu koʻzgularni eskirgan holga keltiradi va ularning PR rejimidagi
  tekshiruvlari keyingi toʻlqingacha oʻtkazib yuboriladi. Inglizcha manbada endi mavjud boʻlmagan langar uchun butun faylni taqqoslashga qaytiladi.
- `i18n translation drift` — PRlarda maslahat xususiyatiga ega, push, tungi ishga tushirish va relizni tayyorlashda esa qatʼiy; shu sababli
  eskirgan koʻzgu reliz tarkibida chiqarilmaydi.

`scripts/i18n/sync-llm-mirrors.mjs` (shuningdek, `syncLlmMirrors()` sifatida eksport qilinadi va `--dry-run` parametriga ega)
ularning manbasini oʻzgartiradigan PR ichida `llm.txt` koʻzgularini qayta yozadi. Reliz yangilanishi,
tarjima toʻlqini va rejalashtirilgan `i18n-mirror-refresh.yml` ham uni ishga tushiradi. Rejalashtirilgan yangilash
meros qolgan tafovutni quruq ishga tushirish orqali aniqlaydi va `check:docs-all` oldidan nusxalarni sinxronlaydi.

`docs/diagrams/` ichidagi oʻn ikkita README SVG generatsiya qilinadi (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ularning barchasini qayta generatsiya qiladi). Har birida baytma-bayt taqqoslaydigan unit test
(`tests/unit/docs/readme-*-svg.test.ts`, `test-unit` topshirigʻi) mavjud boʻlib, commit qilingan fayl
reliz rejimida eskirgan boʻlsa, test muvaffaqiyatsiz tugaydi; PRda `check:generated-artifacts` PR tahrirlagan SVGni baholaydi,
bazadagi tafovut esa reliz yangilanishiga qoldiriladi ([Generatsiya qilingan fayllar va hosilaviy bazaviy holatlar](#generated-files-and-derived-baselines-written-at-release) boʻlimiga qarang) — `check:docs-counts` esa kanonik raqamlarni ularning `<text>` tugunlaridan oʻqiydi — shu sababli
konturlash bosqichi konturlangan har bir satrni faylda koʻrinmas `<text>` sifatida saqlaydi. SVG kanonik raqamlar tekshiruvi
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) ichida keltirilgan fayllarni oʻqiydi: `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, shuningdek, `public/images/tier-flow-dark.svg` va `tier-flow-light.svg`; abadiy bepul
foydalanish, katalog yozuvi, takrorlanuvchi pul va baholash omillari haqidagi daʼvolar ham
`promise-pillars.svg`, `free-tier-budget.svg` va `strategies-grid.svg` fayllarini oʻqiydi. Ushbu generatorlar chizadigan
miqdorlar (provayderlarning umumiy soni, MCP vositalari, marshrutlash strategiyalari, abadiy bepul provayderlar, …)
literal qiymatlardan emas, `scripts/docs/readmeFacts.mjs` orqali `docs/reference/derived-facts.json` faktlar suratidan olinadi;
shu sababli istalgan branchda diagrammani qayta generatsiya qilish commit qilingan faylni aynan qayta hosil qiladi.
`free-tier-budget.svg` oʻz qatorlarini xuddi shu suratdan (`code.freeTierBudget`, faktlarni tekshiruvchi vosita qayd etadigan katalog
xulosasi) chizadi, shuning uchun `FREE_MODEL_BUDGETS` dagi oʻzgarish CI holatini qizilga aylantirish oʻrniga
keyingi yangilanishda kartaga yetib boradi.

### Hosilaviy qiymatlar: `pr` va `release` nazorat rejimlari

Funksiya PRi hech qachon oʻz bazasining holatiga bogʻliq qiymatni yozmaydi: provayderlar, migratsiyalar,
MCP vositalari va strategiyalar soni, README SVG raqamlari hamda faktlar surati. Bitta bosqich ularning barchasini
qayta hisoblaydi: `npm run release:refresh-derived`; uni reliz va tungi
hosilaviy yangilash PRi ishga tushiradi. Shu sababli **relizlar orasida baza ataylab amaldagi koddan ortda qoladi** va
daraxtni amaldagi kod bilan taqqoslaydigan nazorat yoki test boshqa PR
provayder qoʻshganidan keyin har bir PRda qizil holatga oʻtgan boʻlardi. Shu sababli hosilaviy qiymatlarni baholaydigan nazoratlar
`scripts/check/lib/gateMode.mjs` tomonidan aniqlanadigan ikki rejimdan birida ishlaydi (birinchi moslik ustun keladi):

1. buyruq satrida `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` muhit o‘zgaruvchisi (`pr` yoki `release`);
3. GitHub Actions hodisasidan avtomatik ravishda: head’i `release/v*` bo‘lmagan
   `pull_request`, `merge_group` yoki `omni-queue/**` ga yuborilgan push → `pr`; qolgan
   barcha holatlar (push, schedule, dispatch, `release/v* → main` reliz PR’i, istalgan lokal
   ishga tushirish) → `release`.

Har bir rejimda `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) nimada xato beradi:

| Rejim     | Xatolar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Jonli faktlar kerakmi |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Har bir tekshiruvda daraxtdan yig‘ilgan faktlar bilan qat’iy tenglik talab qilinadi (gate doimo amal qilgan xatti-harakat): eskirgan hisob, versiya, qamrov quyi chegarasi yoki SVG raqami STRICT tafovut hisoblanadi                                                                                                                                                                                                                                                                                                        | Ha                    |
| `pr`      | Faqat o‘zgarish sabab bo‘lgan holatlar tekshiriladi; PR bazasiga nisbatan ayni claim extractor’lari bilan farq solishtiriladi: (1) shu tekshiruv va fayl uchun bazada mavjud bo‘lmagan boshqariladigan qiymat (`PR boshqariladigan raqamni tahrirladi — qatorni baza matniga qaytaring`); (2) baza o‘z ichiga olgan, lekin head yo‘qotgan majburiy claim. Faktlarni talab qilmaydigan kontent invariant’lari release rejimidagidek ishlaydi; faqat release’ga tegishli tekshiruvlar ro‘yxatga olinadi va o‘tkazib yuboriladi | Yo‘q                  |

Agent-ko‘rsatma fayllarida hech qanday hosila hisob yo‘q: `AGENTS.md`, `llm.txt` (va uning
`docs/i18n/*/llm.txt` nusxalari), bs `AGENTS.md` fork’i, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` hamda barcha
`skills/*/SKILL.md` manbaga (masalan, `src/shared/constants/routingStrategies.ts` ichidagi
`ROUTING_STRATEGY_VALUES` ga) va uning o‘rniga `npm run facts` ga havola qiladi. “Hosila
hisoblar yo‘q (agent-ko‘rsatma fayli …)” invarianti ikkala rejimda ham bunday hisobni
(provayderlar, migratsiyalar, MCP vositalari va scope’lar, routing strategiyalari, scoring
omillari, mode pack’lar) topsa xato beradi, shuning uchun release yangilashi hech qachon
ko‘rsatma faylini qayta yozishi shart emas.

`pr` rejimida writer branch’lari boshqariladigan qiymatlarni tahrirlashi mumkin:
`chore/derived-*` (tungi yangilash PR’i), `release/v*` va tarjima to‘lqinlari
`docs/i18n-*` hamda `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Queue
batch’lari (`merge_group`, Mergify draft’lari, `omni-queue/**`) qayta baholanmaydi: ular gate
tomonidan allaqachon bittalab baholangan PR’larni jamlaydi.

Chiqish kodlari: `0` — toza · `1` — STRICT tafovut (yoki `--strict` bilan yumshoq tafovut)
yoki boshqariladigan qiymat buzilishi · `2` — infratuzilma — kod faktlarini yig‘ib bo‘lmadi
(tsx probe xato berdi yoki vaqt tugadi; timeout `OMNIROUTE_FACTS_TIMEOUT_MS`, standart qiymati
600000 ms) yoki CI’da PR diff bazasini aniqlab bo‘lmadi. `2` chiqish kodi hech qachon
hujjatlardagi tafovutni anglatmaydi: job’ni qayta ishga tushiring yoki muhitni tuzating.

Har bir rejim qayerda ishlaydi:

| Qayerda                                                                                                          | Rejim                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                                 | `pr` (avtomatik); job bazani `BASE_SHA` sifatida uzatadi va `fetch-depth: 2` bilan checkout qiladi                                                                                                                                |
| `merge_group`, `omni-queue/**` nomzodlari, merge train’ning to‘liq gate ro‘yxati                                 | `pr`                                                                                                                                                                                                                              |
| Release PR (`release/v* → main`), push’lar, rejalashtirilgan va qo‘lda ishga tushirishlar                        | `release`                                                                                                                                                                                                                         |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                     | HARD elementlari `OMNIROUTE_GATE_MODE=pr` bilan ishlaydi ("bazani buzganmi?"); DRIFT elementi `derived-refresh` `npm run release:refresh-derived -- --check` ni ishga tushiradi (qat’iy ko‘rinish, hech qachon base-red ochmaydi) |
| Release (`/generate-release` 0a va 1-bosqichlari; skill ulanishi alohida, egasi tasdiqlagan o‘zgarish)           | `npm run release:refresh-derived` hosila fayllarni yozadi; release PR’ning o‘z tekshiruvlari keyin `release` rejimida ishlaydi                                                                                                    |
| `nightly-derived-refresh.yml` (har kuni, eng yuqori `release/vX.Y.Z`, release-freeze ostida o‘tkazib yuboriladi) | `npm run release:refresh-derived -- --profile=nightly`; farq bo‘lsa, `chore/derived-refresh` dan BIRTA PR ochiq holda saqlanadi; hech qachon merge qilinmaydi                                                                     |

Uning ortidagi buyruqlar:

- `npm run facts` har bir hosila sonni JSON sifatida chiqaradi (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` bitta qiymatni chiqaradi, `--snapshot` esa jonli daraxt o‘rniga commit qilingan snapshot’ni o‘qiydi. Faktlarni yig‘ib bo‘lmasa, chiqish kodi 2 bo‘ladi.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) hosila fayllarni bir marta, quyidagi tartibda qayta hisoblaydi (`--only=` uchun bosqich identifikatorlari): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate’ining qayta yozish rejasi hujjatlarga qo‘llanadi, so‘ng `docs/i18n/` mirror’lariga ko‘chiriladi),
  `readme-diagrams`, `skills` (generatsiya qilingan `SKILL.md`), `e2e-timings` (daraxt
  `syncE2eTimings` ni yetkazib berguncha o‘tkazib yuboriladi), `ui-keys` (`en.json` dan olib
  tashlangan key’larni tozalaydi va `--rewritten-since=<ref>` bilan — standart qiymati `origin/main` —
  oxirgi release’dan beri qayta yozilgan inglizcha qiymatlarni navbatga qayta qo‘shadi; qiymatlar
  muhitda yoki `.env` da sozlangan backend (`OMNIROUTE_TRANSLATION_*`, faqat shu key’lar o‘qiladi)
  yoki Google engine orqali shu ishga tushirishning o‘zida tarjima qilinadi. Backend bo‘lmasa, u hech qachon
  `__MISSING__` markerlarini yozmaydi: release profili xatolik bilan tugaydi, nightly key’larni o‘tkazib yuboradi,
  `--allow-untranslated` esa ularni ataylab yozadi), `llm-mirrors` va `verify-generated` (yozishdan
  keyin release rejimidagi `check:generated-artifacts` va `check:agent-skills-sync` muvaffaqiyatli o‘tishi kerak;
  `--check` da va `--only` uni chiqarib tashlaganda o‘tkazib yuboriladi; xatolik chiqish kodi 2 bo‘ladi).
  `changelog` bosqichi ixtiyoriy (`--with-changelog`, faqat release profili). `--profile=nightly`
  hech qachon versiya da’vosiga tegmaydi. `-- --check` bilan u hech narsa yozmaydi va istalgan fayl
  o‘zgarishi yoki boshqariladigan qiymat qo‘lda tahrirlashni talab qilishi kutilsa, 1 kodi bilan chiqadi
  (ikkalasini ham ro‘yxatlaydi); infratuzilma xatosida chiqish kodi 2 bo‘ladi. `--json` natijani JSON
  sifatida chiqaradi. `docker-pulls` bosqichi Docker Hub’dagi `diegosouzapw/omniroute` va
  `cheaperinference/omniroute` pull sonlarini jamlaydi va formatlangan badge’ni
  `docs/badges/docker-pulls.json` ga yozadi. Bosqich `--check` da o‘tkazib yuboriladi; Docker Hub
  so‘rovi xatolik bilan tugasa, refresh mavjud badge faylini o‘zgarishsiz qoldirib davom etadi.
- `docs/reference/derived-facts.json` — oxirgi refresh foydalangan faktlar snapshot’idir. Uni faqat
  refresh yozadi. README SVG generatorlari uni o‘qiydi, PR vaqtida unit testlar esa commit qilingan
  hujjatlar va generatsiya qilingan fayllarni jonli kod bilan emas, u bilan taqqoslaydi. Suite’dagi
  yagona jonli taqqoslash `tests/unit/check-docs-counts-sync.test.ts` dagi "release refresh siklni
  yopadi" tekshiruvidir: jonli faktlar bilan refresh’ning qayta yozish rejasi xotirada qo‘llanganda,
  u xabar bermagan STRICT drift qolmaydi va qayta rejalashtirish hech narsani o‘zgartirmaydi.

Mahalliy ravishda qayta ishlab ko‘rish uchun (mahalliy ishga tushirish standart bo‘yicha `release` rejimidan foydalanadi):

```bash
npm run check:docs-counts                                       # release: qat’iy, jonli faktlar
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR nimaga asoslanib baholanadi
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release nimani qayta yozishi
```

Aniqlanadigan baza bo‘lmasa (`BASE_SHA`/`BASE_REF` mavjud emas yoki mahalliy
`origin/release/v<version>` mavjud emas), mahalliy `pr` ishga tushirilishi ogohlantirish chiqaradi
va muvaffaqiyatsiz tugash o‘rniga diff’ni o‘tkazib yuboradi.

### Job: `i18n-ui-coverage`

| Skript                            | Tekshiradi                                                                                                                                                                                                                     | Bloklaydi                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n kalitlari qamrovi ≥ 65%                                                                                                                                                                                                | Ha (har ikki rejimda)       |
| `check:ui-icu`                    | Har bir UI katalogidagi har bir xabar `IntlMessageFormat` bilan kompilyatsiya qilinadi                                                                                                                                         | Ha (har ikki rejimda)       |
| `check-ui-value-drift` (inline)   | Qayta yozilgan inglizcha **qiymat** eskirgan tarjimani qoldirmaydi                                                                                                                                                             | Ha (faqat release rejimida) |
| `check-new-key-coverage` (inline) | **Yangi** inglizcha kalit har bir lokalga tarjima qilingan — `__MISSING__:` belgisi rad etiladi                                                                                                                                | Ha (faqat release rejimida) |
| `check-key-completeness` (inline) | Har bir UI katalogida (va `--catalog=cli` bilan har bir CLI katalogida) `en.json` dagi kalitlar to‘plami aynan mavjud; `pr` rejimida PR o‘zgartirgan har bir katalog merge base dagi o‘z holati bilan solishtiriladi           | Ha (har ikki rejimda)       |
| `check-translation-ratio`         | Har bir lokal bo‘yicha haqiqiy tarjima nisbati (inglizchaga aynan teng / placeholder / yo‘q bo‘lgan va allowlist’dan tashqarida qolganlar) `config/quality/i18n-translation-baseline.json` + slack qiymatidan oshmasligi kerak | Ha (faqat release rejimida) |

`fetch-depth: 0` talab qilinadi — qiymat-drift nazorati `en.json` faylini merge base bilan farqlaydi.

**Ikki rejim (2026-11-13 dan boshlab).** Feature PR `en.json` (va
`bin/cli/locales/en.json`) fayllarida kalitlar qo‘shadi yoki qayta yozadi va boshqa lokalga tegmaydi;
`check:pr-derived-paths` (`pr-test-policy` job’i,
`config/quality/derived-paths/translation.json` oilasi) buni qilgan feature PR’ni rad etadi.
Boshqa lokallar har bir release’da `release:refresh-derived` orqali yakunlanadi; bu
`scripts/i18n/sync-ui-keys.mjs` ichidagi `syncUiKeys()` funksiyasini chaqiradi (yetishmayotgan
kalitlarni qo‘shish, o‘chirilganlarini tozalash, qayta yozilgan inglizcha tarjimalarni
`rewrittenSinceRef` bilan belgilash, tarjima qilish), yoki tarjima to‘lqini orqali bajariladi.
Nazoratlar rejimni `scripts/check/lib/gateMode.mjs` dan o‘qiydi: `pr` rejimida (feature PR’lar,
`merge_group`, `omni-queue/**`) yuqoridagi release-rejim nazoratlari `SKIP reason=pr-mode` ni
chiqaradi va 0 kodi bilan yakunlanadi; `release` rejimida (release PR, `main` ga push’lar,
`workflow_dispatch`, lokal ishga tushirishlar) ular avvalgidek qat’iy ishlaydi, release PR’da esa
farqqa bog‘liq nazoratlar `BASE_REF=origin/main` ni oladi va shu sikl qo‘shgan yoki qayta yozgan
har bir kalitni tekshiradi. Feature PR natijasini lokalda `--mode=pr` bilan oldindan ko‘ring.

`pr` rejimida ham locale kataloglarini o‘zgartiradigan PR (tarjima to‘lqini, release yangilashi,
faqat tarjimaga oid tuzatish) o‘tkazib yuborilmaydi: `check-key-completeness` o‘zgartirilgan har
bir katalogni merge base’dagi o‘sha katalog bilan solishtiradi
(`scripts/i18n/lib/touched-catalogs.mjs`) va katalog yo‘qotgan kalit, `en.json` da mavjud
bo‘lmagan kalit, haqiqiy tarjimaning `__MISSING__:` markeriga yoki inglizcha matnga aylanishi, yoxud
PR tegmagan inglizcha satrning placeholder/tag’larini endi interpolatsiya qilmaydigan qiymat
uchun xato beradi. PR’da yangi qo‘shilgan katalog to‘liq `en.json` kalitlar to‘plamiga ega bo‘lishi
kerak. Bu PR tegadigan kataloglar uchun ratio va CLI-parity nazoratlari ko‘radigan holatni qamrab
oladi.

Locale-parity unit testlari (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` orqali xuddi shu rejimlarni
kuzatadi: `pr` rejimida ular kalitlar pariteti tasdiqlarini o‘tkazib yuboradi va merge base’dan
beri inglizchasi o‘zgargan kalitlarning placeholder paritetini release yangilashiga qoldiradi
(unit-test job’ining shallow checkout’i uni o‘qiy olmasa, barcha kalitlarni). Bu helper rejimga
bog‘liq o‘tkazib yuborishga ruxsat berilgan **yagona** mexanizmdir:
`check:test-masking` `.skip(` va `{ skip: true }` holatlarini sanaydi, lekin u qaytaradigan
hisoblangan `{ skip: "<reason>" }` holatini hisoblamaydi, shuning uchun
`tests/unit/locale-parity-mode.test.ts` undan foydalanishga ruxsat berilgan testlar ro‘yxatini
mahkamlaydi — unga yangi test qo‘shish ro‘yxatni ko‘rib chiqib o‘zgartirishni talab qiladi.

#### `check-ui-value-drift` — eskirgan tarjima nazorati

Boshqa nazoratlar strukturaviy ravishda ko‘ra olmaydigan yagona i18n regressiyasini aniqlaydi:
inglizcha qiymat qayta yoziladi, avvalgi inglizcha matndan hosil qilingan tarjimalar esa
o‘zgarishsiz qoladi, natijada inglizcha bo‘lmagan foydalanuvchilar ishonchli tuyuladigan, ammo endi
noto‘g‘ri matnni o‘qishda davom etadi.

Bu amalda ishga tushirilgan. Antigravity login yordamchisi qo‘shilganda
`oauthModal.googleOAuthWarning` qayta yozilgan (#5203); **43 lokaldan 39 tasi** operatorlarga
"to‘liq URL’ni nusxalab, quyiga joylashtirish" kerakligini aytuvchi matnni saqlab qolgan — bu
provayder uchun yakunlab bo‘lmaydigan jarayon edi. Bu holat #8463 gacha sezilmagan, sabablari:

- `sync-ui-keys` faqat **mavjud bo‘lmagan** kalitlarni to‘ldiradi, eskirganlarini esa hech qachon yangilamaydi;
- `check-ui-keys-coverage` kalitning _mavjudligini_ hisoblaydi, shuning uchun eskirgan tarjima ham qamrovga ega deb baholanadi;
- `check-translation-drift` `docs/i18n/<locale>/**.md` hujjat nusxalarini kuzatadi —
  u `src/i18n/messages/*.json` fayllarini hech qachon o‘qimaydi. U `docs-sync-strict` job’ida ishlaydi:
  PR’larda tavsiya sifatida, push va tungi ishga tushirishlarda esa qat’iy; tarjima to‘lqini
  nusxalarni yangilaydi, feature PR’ni emas.

**Diff-aware, not baseline-backed.** U `en.json` faylini merge base bilan ishchi daraxtdagi holatga solishtiradi; inglizcha qiymati o‘zgargan har bir kalit uchun hali ham o‘zgartirilmagan tarjimani saqlayotgan istalgan locale eskirgan hisoblanadi. Bu ataylab **oldindan mavjud qarzdorlikni muzlatadi** — diff uzoq vaqtdan beri mavjud tarjima qaysi eski inglizcha qiymatdan kelib chiqqanini aniqlay olmaydi, shuning uchun gate faqat joriy o‘zgarish tegayotgan narsalarni baholaydi. Muqobil variant (har bir kalit uchun hash baseline) taxminan 600 KB hajmdagi generatsiya qilingan faylni talab qiladi, bu mavjud eng katta baselinedan 3 baravar katta va har bir i18n PR’da o‘zgarib turadi.

Buni bajarishning ikki yo‘li bor:

1. ta’sirlangan tarjimalarni yangilang yoki
2. ularni `__MISSING__:<new english>` qiymatiga o‘rnating — runtime tuzatilgan inglizcha matnni taqdim etadi (`src/i18n/request.ts::deepMergeFallback`, #7258) va kalit tarjima uchun navbatga qo‘yiladi.

Agar satrning **ma’nosi** o‘zgargan bo‘lsa, **kalit nomini o‘zgartirishni** afzal ko‘ring: yangi kalit eskirgan tarjimani meros qilib ola olmaydi. #8463 aynan shu usuldan foydalangan.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Agar base katalogini o‘qib bo‘lmasa (base ref mavjud bo‘lmagan shallow clone), `SKIP reason=base-unresolved` bilan 0 kodini qaytaradi; bu `check-openapi-breaking` xatti-harakatini takrorlaydi. Faqat release rejimida: feature PR inglizcha matnni qayta yozadi va shu yerda to‘xtaydi; release yangilanishi orqada qoldirilgan tarjimalarni belgilaydi (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, xuddi shu `findStaleTranslations`).

### Job: `i18n`

To‘liq i18n tekshiruv matritsasi (har bir locale uchun bittadan job). Butun job maslahat xarakterida.

| Script                          | Tekshiradi                                 | Bloklaydimi                                                       |
| ------------------------------- | ------------------------------------------ | ----------------------------------------------------------------- |
| `validate_translation.py quick` | Har bir locale bo‘yicha tarjima to‘liqligi | **Maslahat xarakterida** (butun job’da `continue-on-error: true`) |

### Job: `pr-test-policy`

Faqat pull requestlar uchun ishga tushadi.

| Script                 | Tekshiradi                                                                                                                                               | Bloklaydimi |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` yoki `bin/` ichidagi production kodini o‘zgartiradigan PR’lar testlarni qo‘shishi yoki yangilashi shart (Hard Rule #8)  | Ha          |
| `check:test-masking`   | O‘zgartirilgan test fayllari umumiy assert sonini kamaytirmaydi yoki `assert.ok(true)` tautologiyalarini qo‘shmaydi                                      | Ha          |
| `check:pr-evidence`    | PR matni o‘zgarish uchun test/VPS dalillarini keltiradi (PR matnini grep qilish orqali Hard Rule #18 ni mexanizatsiya qiladi — mo‘rt, Backlog’ga qarang) | Ha          |

### Job: `test-vitest`

`build`dan keyin ishga tushadi. Muvaffaqiyatsiz bo‘lsa, merge’ni bloklaydi.

| Suite            | Tekshiradi                                                    | Bloklaydimi                                                                                                                        |
| ---------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP serveri (110 ta vosita), autoCombo, cache — vitest runner | Ha                                                                                                                                 |
| `test:vitest:ui` | UI komponentlari testlari — vitest runner                     | **Bloklaydi** — oldindan mavjud xatolar `vitest.config.ts`da aniq chiqarib tashlangan; yangi xatolar job’ni muvaffaqiyatsiz qiladi |

### Job: `test-doc-pinned`

Hujjatlar yoki xabar kataloglarini o‘zgartiradigan kodga ega bo‘lmagan pull request’da ishga tushadi (`code != 'true'` va `docs == 'true'` yoki `i18n == 'true'`). Muvaffaqiyatsiz bo‘lsa, merge’ni bloklaydi (`pr-without-code` qabul qilish sharti job’ning `if` shartini takrorlaydi).

Bunday PR unit, Vitest va integration joblarini o‘tkazib yuboradi, biroq ayrim testlar hujjat yoki katalogni fayl sifatida o‘qiydi (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). 2026-11-28gacha ular faqat omni-queue batch’ida ishlagan; shu sababli uni buzgan docs PR butun batch’ni qizil holatga keltirgan.

| Script                                        | Vazifasi                                                                                                                                                   |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | O‘zgartirilgan hujjat yoki katalog nomi ko‘rsatilgan, yoxud uni o‘z ichiga olgan katalogga murojaat qilgan kuzatiladigan test fayllarini ro‘yxatlaydi      |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Ushbu ro‘yxatni `package.json`dan o‘qilgan `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` va `test:vitest:ui` buyruqlari bilan ishga tushiradi |

O‘zgartirilgan fayllar pull request’ning merge commit’idan, merge commit’ining birinchi parent’iga nisbatan o‘qiladi (`git diff --name-only --no-renames HEAD^1 HEAD`): PR base tipiga nisbatan nimalarni o‘zgartirganini, rename’ning ikkala yo‘li bilan birga ko‘rsatadi. Job hech qanday event SHA nomini ishlatmaydi va hech narsa fetch qilmaydi; checkout ikki parent’li merge bo‘lmasa, muvaffaqiyatsiz tugaydi.

Test faylni yo‘l literali, import (nisbiy yoki `@/` va `@omniroute/open-sse/` aliaslari orqali) yoki interpolatsiyali template yordamida nomlaydi; bunda uning statik katalogi hisobga olinadi (`docs/i18n/${locale}/...` `docs/i18n`ni nomlaydi). Yordamchi modullarning bir darajasi kuzatiladi: `tests/` yoki `scripts/` ichidagi otest bo‘lmagan modul o‘zgartirilgan fayl nomini ko‘rsatsa, uni import qiladigan yoki uning yo‘lini nomlaydigan har bir test pin qilinadi. Tanlash jarayoni testni ishga tushirish tarafida xato qiladi. Ushbu job’ning hech bir suite’i yig‘maydigan fayl (e2e spec yoki sub-package testi) job xulosasida ko‘rsatiladi, ammo ishga tushirilmaydi.

Bo‘sh tanlov har qanday o‘rnatishdan oldin jobni yakunlaydi. Diffda kod bo‘lsa, job quyidagilarni o‘tkazib yuboradi: unit, Vitest va integration joblari har bir testni ishga tushiradi.

Tanlov hali ham ko‘ra olmaydigan va shu sababli faqat batchda ishga tushadigan holatlar:

- ikki yoki undan ortiq yordamchi modul orqali erishiladigan hujjat (yordamchining yordamchisi);
- test yo‘lini literal sifatida nomlamasdan ishga tushiradigan skript o‘qiydigan hujjat yoki test import qiladigan `src/` yoki `open-sse/` ostidagi modul.

### Tungi workflowlar (rejalashtirilgan, tavsiyaviy)

Bular cron jadvali bo‘yicha (`workflow_dispatch` bilan ham) ishga tushadi va PRlarda hech qachon ishlamaydi. Barchasi tavsiyaviy.

| Workflow               | Tekshiradi                                                                                                                                                                                   | Bloklovchi     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | tasodifiy seed va yuqori ishga tushirish soniga ega fast-check property testlari                                                                                                             | **Tavsiyaviy** |
| `nightly-resilience`   | heap o‘sishi nazorati, chaos xatolarni kiritish sinovi, k6 yuklama/uzoq davomli sinovi                                                                                                       | **Tavsiyaviy** |
| `nightly-llm-security` | promptfoo injection guard (block rejimi) + garak tekshiruvlari (provider siri bo‘lmasa o‘tkazib yuboriladi)                                                                                  | **Tavsiyaviy** |
| `nightly-schemathesis` | jonli OmniRoute’ga qarshi OpenAPI kontrakt fuzzingi (schemathesis), `docs/openapi.yaml` yordamida — spetsifikatsiya buzilishlari / qayta ishlanmagan 500 xatolarni aniqlaydi (8-bosqich B.4) | **Tavsiyaviy** |
| `nightly-mutation`     | fast unit lane bo‘yicha Stryker mutation-testing ko‘rsatkichi — saqlanib qolgan mutantlar kuchsiz assertlarni aniqlaydi                                                                      | **Tavsiyaviy** |
| `nightly-compat`       | qo‘llab-quvvatlanadigan `engines.node` diapazonlari bo‘yicha Node engine moslik matritsasi                                                                                                   | **Tavsiyaviy** |

Unumdorlik bazaviy ko‘rsatkichlari (heap, TTFB, build vaqti) yozib olinadi, lekin ular bo‘yicha bloklash amalga oshirilmaydi: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) ga qarang.

---

## Tezlik fazasi (2026-08-30 → v4.0 LTS): har bir asosiy chiziq 20% ga yumshatilgan

Egasining qarori (2026-08-30): v4.0 modulizatsiyasigacha yuk tashish tezligi qarz chizig'ini ushlab turishdan ko'ra muhimroqdir. Har** raqamli** Tekshirish mumkin bo'lgan bir o'tishda ratchet asosiy chizig'i 20% ga bo'shashdi va faza `config/quality/quality-baseline.json` da e'lon qilinadi:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Nima o'zgardi                                                                                                                                                                                         | Qayerda                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — pastki-yaxshiroq hisoblar × 1,2, yuqoriroq-yaxshiroq foizlar ÷ 1,2 (qamrov qavati 60 saqlanadi, `eslintErrors` 0 qoladi, `eslintWarnings` 0 → muzlatilgan bostirish sonining 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` qayd ro'yxati har → dan oldin)                   |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                      | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, har bir `frozen[*]` / `testFrozen[*]` chiziq qopqog'i × 1,2                                                                                                                         | `file-size-baseline.json`                                                                              |
| har bir fayl / har bir TS-kod hisobi × 1.2                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                   | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` `_policy.requireTighten === false` bo'ladi                                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| tungi `bank-ratchet-shrinks` pauzalari (bu o'lchangan qisqarishni bankka aylantiradi va bosh masofasini bekor qiladi)                                                                                 | `.github/workflows/nightly-release-green.yml`                                                          |

Ruxsat berilgan roʻyxatlar (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) hisoblanadi** emas** byudjetlar va tegilmagan. Pass/fail siyosat eshiklari (sirlar, SQL qoidalari, docs/env shartnomasi, i18n pariteti, birlik testlari) o'zgarmadi — qizil test hali ham qizil test.

**Asboblar**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — bir martalik yengillik (`scripts/quality/relax-baselines.mjs`); bir xil eslatma bilan ikki marta yugurishdan bosh tortadi.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — har bir raqamli eshikni CI kabi o‘lchaydi va har bir darvoza uchun qolgan bosh joyini (`scripts/quality/baseline-headroom.mjs`) chop etadi. Tungi `baseline-headroom` ishi jadvalni ish jarayonining xulosasida nashr etadi va JSON/Markdown hisobotini `baseline-headroom-<run_id>` sifatida yuklaydi, 90 kun davomida saqlanadi. Ogohlantirish va tanqidiy qatorlar shlyuzlarning 10% ichida yoki uning ustidagi eshiklarni aniqlaydi. Iste'mol qilinadigan byudjetlar uchun erta ogohlantirish sifatida ushbu hisobotlarni ko'rib chiqing; qoidabuzar darvozaning `_rebaseline_*` yozuvlarini tekshiring. Ish endi doimiy muammo yaratmaydi yoki yangilamaydi; #12149 oldingi hisobot tarixini saqlaydi.

**2026-08-30 dan boshlab yangi kod rejimi (Clean- as-You-Code) —, faqat PR fast-path**

`pull_request` hodisalarida `quality.yml` `--base-ref <PR base SHA>` dan `check:file-size`, `check:complexity-ratchets` va `check:dead-code` ga o'tadi. `check:complexity-ratchets` va `check:dead-code` uchun darvoza HEAD birlashma bazasi bilan taqqoslaydi** PR teggan fayllar bilan cheklangan** (`scripts/check/newCodeMode.mjs`: birlashma-bazasi `git worktree`-da amalga oshiriladi, ESLint/knip u yerda va HEAD da ishga tushiriladi, har bir fayl soni farqlanadi):

- **blokirovka qilish** — PR o'zgartirgan fayllarda cyclomatic/cognitive buzilishlarini yoki o'lik eksportlarni qo'shdi (jurnalda `complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **maslahat** — global jami va muzlatilgan bazaviy. Irsiy drift hech qachon begunoh PR qizartirmaydi; drift ozod yarashuv qayta muzlatilgan va headroom ish tomonidan tomosha.

`check:file-size` asosiy ref dan o‘z shartlari bo‘yicha foydalanadi (`scripts/check/check-file-size.mjs`, #8522): u daraxtdagi har bir manba va sinov faylini tekshiradi, har birining satrlar sonini PR bazasida `git show` bilan o‘qiydi va fayl faqat o‘zining asosiy sathidan (`frozen` / `testFrozen`, yoki asosiy chiziq va `testCap` fayl uchun `cap` / o‘lchamidan tashqarida) o‘tgandagina ishlamay qoladi. Allaqachon bazaga o'rnatilgan fayl, shuning uchun hech qachon begunoh PR qizartirmaydi.

`check:boundary:ratchet` o‘zining yagona soniga (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) bir xil qoidani qo‘llaydi: PR hodisalarida `quality.yml` tezkor eshiklar ham, `ci.yml` lint ishi ham PR bazasi SHA o‘tadi, tayanch majburiyat `git archive` eksportidan o‘lchanadi va PR faqat uning `open-sse → src` chekka soni zq bo‘yicha `metrics.boundaryOpenSseToSrc` va undan kattaroq sonidan oshib ketganda bajarilmaydi. Shift ustidagi bazaning siljishi xabar qilinadi (`base drift herdado`), lekin hech qachon begunoh PR qizil rangga aylantirmaydi; push → main mutlaq shiftni ushlab turadi va hal qilib bo'lmaydigan baza SHA ogohlantirish bilan unga qaytadi. Nisbatan muvaffaqiyatsizlikka uchragan holda, darvoza hukm chiqarilishidan oldin asosda yo'q bo'lgan o'ntagacha import qirralarini `[boundary] new edge: <from> → <to>` sifatida ko'rsatadi va qanchasini o'tkazib yuborganligi haqida xabar beradi. GitHub Actions da roʻyxatdagi har bir chekka, shuningdek, import qiluvchi faylga uning yoʻli 200 ta belgidan iborat koʻrsatish chegarasiga toʻgʻri kelganda va eski `##[` ish jarayoni-buyruq belgisini oʻz ichiga olmasa, unga bogʻlangan xato izohini ishlab chiqaradi.

Omni-navbat nomzodi ( `omni-queue/**` ga surish, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ga qarang) tortish so‘rovi bilan bir xil muolajaga ega bo‘ladi: ikkala ish oqimi nomzod bazasidan (`needs.changes.outputs.candidateBase`) `--base-ref` sifatida o‘tadi va `check:ts7-diagnostics-ratchet` ham unga qarshi ishlaydi. Ikkita yangi kodli eshiklar uchun taqqoslash bazasi SHA ning o'zi, yuqori birlashmaning birinchi ota-onasi emas, shuning uchun partiyaning har bir tortib olish so'rovi baholanadi.

`workflow_dispatch` ishlaydi, reliz-yashil supurish va tungi bosh xonasi ishida PR bazasi yo'q va mutlaq (global) taqqoslashni saqlaydi. Qamrash, takrorlash va qamrov turi hozircha global bo'lib qolmoqda (ularning vositalari har bir fayl uchun farqni arzon ishlab chiqarmaydi) — nomzodlari bir xil davolash uchun.

**Fazani v4.0 da yopish (LTS = avvalgidan qattiqroq, "normal holatga qaytish" emas)**

1. Sof `release/v4.0.0` uchida: yozuv uchun `npm run quality:headroom --json`, keyin `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, har bir typecheck eshigining `--update` — har bir asosiy chiziq o'lchangan qiymatga tushadi.
2. `quality-baseline.json` -dan `_policy` o'chiring ( `--require-tighten` va tungi bankni qayta qurollang), `check-openapi-coverage.mjs`-da `THRESHOLD = 36` (yoki undan yuqori) ni tiklang.
3. Modullashtirish o'z samarasini bergan joyda o'lchovdan tashqari torting: fayl o'lchami `cap` 1000 (yoki 800), qamrov qavatlari + 5, modullashtirilgan paketlar uchun o'lik eksport 0.

## Ratchet bazasi (`quality-baseline.json`)

Ratchet mexanizmi (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` faylini o‘qiydi
va uni yangi to‘plangan `quality-metrics.json` bilan taqqoslaydi. Epsilon qiymatidan tashqarida
yomonlashgan har qanday metrika build jarayonini muvaffaqiyatsiz yakunlaydi. `ci.yml` faylida mexanizm
bazisning bir-birini qoplamaydigan bo‘laklarida ikki marta ishga tushadi: `test-coverage` bosqichida
`--only coverage.`, `quality-gate` bosqichida esa `--except coverage.` (qarang:
[Qamrov ratcheti `test-coverage` bosqichida ishlaydi](#the-coverage-ratchet-runs-in-test-coverage)).

Hozir kuzatilayotgan metrikalar:

| Metrika               | Yo‘nalish | Ma’nosi                                        |
| --------------------- | --------- | ---------------------------------------------- |
| `eslintWarnings`      | `down`    | ESLint ogohlantirishlari soni oshmasligi kerak |
| `coverage.statements` | `up`      | Statement qamrovi pasaymasligi kerak           |
| `coverage.lines`      | `up`      | Qatorlar qamrovi pasaymasligi kerak            |
| `coverage.functions`  | `up`      | Funksiyalar qamrovi pasaymasligi kerak         |
| `coverage.branches`   | `up`      | Tarmoqlar qamrovi pasaymasligi kerak           |

Haqiqiy yaxshilanishdan keyin bazisni yangilash uchun:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` flagi joriy o‘lchangan qiymatlarni `quality-baseline.json` fayliga yozadi.
Yaxshilanishni bazisga kiritish release/nightly ishidir, feature PR ishi emas:
`--require-tighten` (6A.5-bosqich) bankka kiritilmagan yaxshilanishni faqat release rejimida
(push, schedule, release PR, lokal ishga tushirishlar) muvaffaqiyatsiz deb belgilaydi. Feature PR’da
(`pr` gate rejimi) u yaxshilanishni ma’lumot sifatida chiqaradi va muvaffaqiyatli yakunlanadi;
regressiya esa ikkala rejimda ham muvaffaqiyatsiz bo‘ladi. Velocity bosqichida u hamma joyda
maslahat xarakterida ishlaydi (`_policy.requireTighten: false`). Qarang:
[Generatsiya qilingan fayllar va release vaqtida yoziladigan hosila bazislar](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratcheti: yangilash davriyligi va qo‘lda ishga tushirish

**Qamrov.** Pull request’da (`ci.yml` → `quality-gate` va `quality.yml` → `lint-guard` dagi
`CODEQL_RATCHET_SCOPE: auto`) gate PR kiritayotgan o‘zgarishlarni baholaydi: PR’ning o‘z tahlilidagi
(`refs/pull/N/head`, head commit’dagi) ochiq CodeQL ogohlantirishlari orasidan bazaviy branch’da
ochiq bo‘lmagan ogohlantirish raqamlarini hisobga oladi. U faqat PR kamida bitta ogohlantirish
kiritsa va bazadagi son hamda kiritilgan ogohlantirishlar yig‘indisi `metrics.codeqlAlerts.value`
qiymatidan oshsa, muvaffaqiyatsiz bo‘ladi. U head tahlilini kutib, har 60 soniyada so‘rov yuborgan
holda `CODEQL_RATCHET_WAIT_SECONDS` (ikkala workflow’da ham 900; `--wait` undan ustun) gacha kutadi.
5xx xatosi bir marta qayta uriniladi. Tahlil bo‘lmasa yoki boshqa API xatosi yuz bersa, u quyidagi
release qamroviga qaytadi va log’da buni bildiradi. Bazaviy qiymat allaqachon chegaradan oshgan
bo‘lsa, PR qamrovi PR check’da `::warning` izohini ("release over the CodeQL ceiling: N > M")
chiqaradi, ammo PR’ni muvaffaqiyatsiz qilmaydi. PR natijasini lokal muhitda quyidagicha
qayta hosil qilish mumkin:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Release qamrovi qayerda bloklaydi.** Release qamrovi ochiq ogohlantirishlarni default branch’da
hisoblab, ularni chegara bilan taqqoslaydi. U faqat `main` ga push qilinganda bloklaydi:
`ci.yml` va `quality.yml` push hodisasida faqat `main` va `omni-queue/**` uchun ishlaydi, omni-queue
nomzodida bosqich `continue-on-error` sifatida sozlangan, Release-Green esa buni DRIFT bandi
sifatida qayd etadi; bu band hech qachon base-red ochmaydi. Shuning uchun `main` ga yetib borguncha
release chegaradan oshsa ham hech narsani bloklamaydi: 5 ta ogohlantirishli bazaga bittadan
ogohlantirish qo‘shgan ikkita PR ikkalasi ham o‘tadi va release hech qanday qizil check’siz 7 taga
yetadi, faqat keyingi PR’larda `::warning` chiqadi. Ixtiyoriy
`validate-release-green.mjs --codeql-hard` (`off` sukut bo‘yicha; egasining qaroriga ko‘ra)
chegaradan oshgan o‘lchangan sonni HARD qiladi, natijada merge’larni ushlab turuvchi base-red issue
ochiladi. O‘tkazib yuborilgan o‘lchov DRIFT bo‘lib qoladi. Uni `nightly-release-green.yml` faylida
yoqish uchun validatsiya bosqichida `security-events: read` va `GH_TOKEN` ham kerak. Ular
bo‘lmasa, ratchet o‘lchovni o‘tkazib yuboradi va band `"not measured"` deb qayd etiladi.

Release qamrovi **har bir PR bo‘yicha emas, jadval asosida yangilanadigan repo holatini o‘qiydi.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` bu holatni
`state: configured`, `schedule: weekly` sifatida bildiradi: bu har bir push’dagi tahlil emas,
GitHub’ning default-setup skanidir. Natijada ogohlantirishlarni TUZATADIGAN PR merge qilingandan
keyin release qamrovi keyingi rejalashtirilgan skan ishga tushguncha eski, yuqoriroq sonni o‘qishda
davom etadi. Ochiq PR’lar PR qamrovida baholanadi, shuning uchun eskirgan release soni endi
ularni qizil holatga keltirmaydi.

**Qo‘lda yangilash**: `gh workflow run codeql.yml --ref release/vX.Y.Z` tahlilni qayta ishga
tushiradi va bir necha daqiqa ichida ogohlantirishlarni qayta nashr qiladi. Avval
`.github/workflows/codeql.yml` faylini o‘qing — uning sarlavhasida bu workflow faqat
**`workflow_dispatch` uchun ekanligi, chunki u GitHub’ning "default setup" sozlamasi bilan
ziddiyatga kirishi** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)
tushuntirilgan. `push`/`pull_request`/`schedule` triggerlarini qayta tiklashdan oldin **avval
egasi amal bajarishi kerak**: Settings → Code security → CodeQL: Default → Advanced. Bu
almashtirishsiz `schedule:` triggerini qo‘shmang — u faqat muvaffaqiyatsiz ishga tushishlarni
hosil qiladi.

**Son kamaygach bazisni toraytiring** — `node scripts/check/check-codeql-ratchet.mjs
--update` yangi o‘lchangan sonni `quality-baseline.json` → `metrics.codeqlAlerts.value` ga
yozadi, shunda ratchet regressiyaning eski chegaragacha sezdirmasdan qaytishiga yo‘l qo‘ymaydi.
Amaliy misol (2026-09-02/03): PR #12502 7 ta haqiqiy ogohlantirishni tuzatdi (13 → o‘lchangan
6 ta ochiq); PR #12530 moslashtirish uchun muzlatilgan bazisni 11 → 6 gacha toraytirdi; keyin
qolgan 6 ta ogohlantirish har biri bo‘yicha asos keltirilgan holda dismiss qilinib, ochiq son 0
gacha tushirildi.

**Dismiss qilish operatorning qarori (Qattiq qoida #14)** — dismiss izohida texnik asosni qayd
etmasdan CodeQL ogohlantirishini hech qachon dismiss qilmang: upstream-protokol talabi uchun
`won't fix`, test fixture uchun `used in tests`, CodeQL ko‘ra olmaydigan sanitizer uchun
`false positive` (misol: `docs/security/ERROR_SANITIZATION.md`).

---

## Testni qayta urinish siyosati (WS5.4, v3.8.49)

Qayta urinish har bir runner uchun alohida belgilanadi, hech qachon global tarzda qo‘llanmaydi — umumiy qayta urinishlar haqiqiy regressiyalarni
ko‘rinmas beqaror testlarga aylantiradi:

| Runner           | Siyosat                                                                                                                                                    | Sababi                                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI muhitidagina `retries: 2`, `trace: on-first-retry` bilan                                                                                                | Brauzer/tarmoq vaqtlamalari haqiqatan ham deterministik emas; trace bilan har qanday qayta urinish beqaror testni tashxis qo‘yish mumkin bo‘lgan artefaktga aylantiradi |
| Vitest           | Umumiy qayta urinish YO‘Q. Beqarorligi isbotlangan test uchun test darajasida aniq qayta urinish belgilanadi (diff’da ko‘rinadi va PR’da ko‘rib chiqiladi) | Karantin ro‘yxati repozitoriyda saqlanadi, hech qachon noaniq bo‘lmaydi                                                                                                 |
| node:test (unit) | Hech qachon qayta urinish YO‘Q                                                                                                                             | Beqaror unit testi — testdagi xato; uni tuzating, qayta ishga tushirmang                                                                                                |

Flake telemetriyasi joriy etilgach (WS5.2/5.3), maqsadli SLOlar: har bir test
uchun <1% beqarorlik darajasi («hoziroq tuzatish» chegarasi), har bir pipeline uchun ≥95% muvaffaqiyat darajasi. Sanoatdagi ma’lumotlar —
o‘z o‘lchovlarimiz asosida qayta kalibrlang.

## Reliz darajasidagi ratchet ogʻishi (WS5.5, v3.8.49)

Ratchet (fayl hajmi, murakkablik, eslint ogohlantirishlari) SOF reliz
uchida regressiyaga uchraganda — yaʼni mergeʼlar KOMBINATSIYASI uni yomonlashtirgan boʻlsa va hech bir alohida PR
oʻz branchʼida regressiyani takrorlamasa — tuzatish **reliz kapitani zimmasida boʻlib, bir marta, reliz
branchʼida** bajariladi: ajratib olish/refaktoringni afzal koʻring; faqat hujjatlashtirilgan
asos yozuvi bilan qayta bazalang. Kombinatsion ogʻishni hech qachon hissa qoʻshuvchi PRʼiga yuklamang va hech qachon
har bir PR uchun qayta bazalamang (bu haqiqiy regressiyalarni yashiradi). Avval farqlang: PRʼingiz bunga sabab boʻldi deb taxmin qilishdan oldin,
probe worktreeʼda sof uchdagi qizil holatni takrorlang.

## Yaratilgan fayllar va hosil qilingan bazaviy ko‘rsatkichlar (reliz vaqtida yoziladi)

2026-11-13 rejasi («hosil qilingan raqamlar va matnlar faqat reliz vaqtida hal qilinadi»): funksiya PR’i
**manba**ni — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, skill katalogini,
bepul tarif katalogini, yangi e2e spetsifikatsiyasini — o‘zgartiradi. U ushbu manbadan hisoblab
chiqiladigan fayllarni qayta yaratmaydi va o‘lchangan yaxshilanishni bazaviy ko‘rsatkichga kiritmaydi. Bu fayllar
bir marta, relizni yangilash (`release:refresh-derived`) yoki tungi yangilash PR’i tomonidan qayta yoziladi. Bungacha
har bir qo‘shni PR o‘zining qayta yaratilgan nusxasini olib kelar va keyingi birlashuv bilan ziddiyatga kirishar edi
(2026-11-13: ochiq 321 ta PR’dan 30 tasi `PROVIDER_REFERENCE.md` faylini, 26–28 tasi README diagrammalarini qayta yozgan).

**Himoya.** `check:pr-derived-paths` (`pr-test-policy` job’i) `config/quality/derived-paths/` dagi
biror oila fayliga tegadigan funksiya PR’ini muvaffaqiyatsiz yakunlaydi:

| Oila        | Fayllar                                                                                                                                                                                                                                                            | Qayta yozuvchi                                                                                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; o‘n ikkita yaratilgan README SVG fayli; `skills/*/references/**`; maxsus blokka ega bo‘lmagan `SKILL.md` fayllari | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (tungi), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

Yozuvchilar (`release/v*`, `chore/derived-*` va bazaviy ko‘rsatkichlar uchun `chore/bank-ratchet-*`) bundan
mustasno; faqat bitta oila va uning hamrohlarini o‘zgartiradigan PR ham bundan mustasno (`generated` uchun:
generator skriptlari, ularning testlari, agent-skill kiritmalari — `src/shared/constants/agentSkills.ts`,
qo‘lda yozilgan `skills/**` hujjatlari, `docs/openapi.yaml` — va `changelog.d/**`), masalan, qayta yaratilgan
SVG’i bilan birga hero joylashuvini o‘zgartirish yoki testi qayta yaratilgan `SKILL.md` fayllarini o‘qiydigan
skill tuzatishi. Qo‘lda yozilgan `<!-- skill:custom-start -->` blokiga ega `SKILL.md` oila tarkibiga kirmaydi:
uning maxsus bloki funksiya yonida tahrirlash uchun ochiq qoladi.

Yetimlarni tozalash ham oilalar bo‘yicha tekshirilmaydi: merge bazasida o‘sha mirror mavjud bo‘lgan va `<doc>` PR
head’ida endi mavjud bo‘lmagan hollarda PR `docs/i18n/<locale>/<doc>` faylini o‘chirishi mumkin; shuningdek,
`.i18n-state.json` faylini faqat bunday hujjatlarni `sources` dan olib tashlash uchun tahrirlashi mumkin. Himoya
ushbu fayllarni `orphan-cleanup` ostida ko‘rsatadi. Hali ham mavjud bo‘lgan hujjat mirror’ini o‘chirish esa
qoidabuzarlik bo‘lib qoladi: boshqa hech bir pipeline bu holatni kuzatmaydi, `llm.txt` va `CHANGELOG.md`
mirror’larining esa o‘z yozuvchilari bor.

**Har bir gate rejimi bo‘yicha tekshiruvlar** (`scripts/check/lib/gateMode.mjs`; yordamchi
`scripts/check/lib/derivedArtifactScope.mjs`):

| Tekshiruv                                                                                | `release` (push, jadval, release PR, lokal)                                        | `pr` (xususiyat PR’i, navbat to‘plami)                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                                | har bir ko‘nikma generator chiqishiga teng bo‘lishi kerak                          | faqat PR tahrir qilgan, generatsiya qilingan matni (maxsus blokdan tashqarida) yoki `references/` qismi o‘zgargan ko‘nikmalar; aks holda `SKIP reason=pr-mode`                                                               |
| `check:generated-artifacts` (README SVG’lari + e2e vaqt o‘lchovlari; to‘liq tarix kerak) | har bir SVG generatoriga teng; har bir spec’da vaqt o‘lchovi yozuvi bo‘lishi kerak | faqat PR tahrir qilgan artefaktlar; qolganlari `SKIP reason=pr-mode`; diff bazasi yo‘q → har bir artefakt baholanadi (xavfsiz tomonga yopilgan)                                                                              |
| README SVG baytma-bayt taqqoslash testlari (`tests/unit/docs/readme-*-svg.test.ts`)      | har bir SVG                                                                        | baza aniqlansa, faqat PR tahrir qilgan SVG; `test-unit`ning sayoz PR checkout’ida baza yo‘q, shuning uchun test `SKIP reason=base-unresolved` bilan o‘tkazib yuboriladi va taqqoslashni `check:generated-artifacts` bajaradi |
| e2e vaqt o‘lchovlari to‘liqligi (`tests/unit/balance-e2e-shards.test.ts`)                | har bir spec’da yozuv bo‘lishi kerak                                               | SVG testlaridagi kabi qoida (yangi spec median og‘irlik bilan ishga tushadi)                                                                                                                                                 |
| `check-quality-ratchet.mjs --require-tighten`                                            | bankka kiritilmagan yaxshilanish xatoga olib keladi (`_policy` bundan mustasno)    | yaxshilanish haqida xabar beriladi, lekin hech qachon xato hisoblanmaydi; regressiya esa hanuz xatoga olib keladi                                                                                                            |

Release rejimi ushbu tekshiruvlar bo‘linishidan oldingi hukmlar, chiqish kodlari va xabarlarini
saqlab qoladi; ko‘pi bilan yechilgan rejim nomlangan bitta qator qo‘shiladi (`[agent-skills-sync] mode=release (auto: local run)`).
Testlar node:test’ning `{ skip: releaseOnlyUnlessTouched(...) }` opsiyasi orqali o‘tkazib yuboriladi; buni
`check:test-masking` faqat hisobot beriladigan blokda ko‘rsatadi (u `.skip(` ham, `{ skip: true }` ham emas, shuning uchun qattiq skip hisoblanmaydi). `check:generated-artifacts` baza aniqlanadigan joyda ishlaydi:
`lint` job’ida (`fetch-depth: 0`), `check:agent-skills-sync` dan darhol keyin. Lokal ravishda,
`npm run check:generated-artifacts -- --mode=pr` PR’da ushbu qadam nimalarni baholashini ko‘rsatadi. `check:docs-counts` ning
“Provider reference total (doc vs live modules)” bo‘yicha o‘zaro tekshiruvi counts gate tarkibiga kiradi va
shu gate’ning o‘z rejimlariga amal qiladi.

Ataylab hech qaysi oilaga kiritilmaganlar: odamlar tomonidan belgilanadigan siyosat fayllari
(`gate-manifest.json`, allowlist’lar, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`)
va xususiyat PR’i kod bilan birga tahrirlashi kerak bo‘lishi mumkin bo‘lgan chegaralar
(`quality-baseline.json` metrika yozuvlari, typecheck/file-size/complexity baseline’lari, `eslint-suppressions.json` —
PR muzlatilgan buzilishni tuzatganda pre-commit ESLint ishga tushishi tomonidan tozalanadi). `src/i18n/routeNamespaces.generated.json`
ham generatsiya qilinadi, ammo xususiyat PR’larida qoladi: ilova uni ish vaqtida import qiladi, shuning uchun u yangilanishni kuta olmaydi.

## Ratchet qisqarishlarini saqlab qoʻyish — pasayish yoʻnalishi (#8584)

Ratchet faqat yarmigacha avtomatik va avtomatik boʻlgan yarmi notoʻgʻri. Chegarani **oshirish** —
oʻn soniya oladigan qoʻlda bajariluvchi JSON tahriri va qizil PRʼni blokdan chiqarishning eng tezkor usuli.
Uni **pasaytirish** uchun kimdir `--update` buyrugʻini ishga tushirib, natijani commit qilishi kerak — va
`bank-ratchet-shrinks` jobʼi joriy etilguniga qadar hech bir workflow buni bajarmagan. Oʻlchangan natija
(2026-07-25): 18 ta muzlatilgan fayl allaqachon yangi fayllar uchun 800 qatorlik chegarada yoki undan pastda, eng yomon holat
132× (`src/shared/validation/schemas.ts`, 19 qator uchun 2,523 chegara); murakkablik chegarasi
taxminan 37 ta qayta bazalash qaydi davomida `1794 → 2169` ga koʻtarilgan, atigi bitta pasayish (−1) boʻlgan;
va “keyingi siklda `--update` orqali qatʼiylashtirish” 31 marta yozilib, bir marta bajarilgan. Uni yuzaga keltirgan koddan
uzoqroq yashaydigan chegara har bir yakunlangan dekompozitsiyani faylni keyingi tahrirlaydigan shaxs uchun yashirincha
oʻsish ruxsatiga aylantiradi.

`nightly-release-green.yml` → **`bank-ratchet-shrinks`** jobʼi bu siklni yopadi:

|            |                                                                                                                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| Ishlaydi   | `schedule` (kuniga 3×) + `workflow_dispatch` — ataylab `push` emas                                                      |
| Oʻlchaydi  | eng yuqori `release/vX.Y.Z`, `release-green` bilan bir xil aniqlash + injection himoyasi                                |
| Yozadi     | `check:file-size --update` va `check:complexity-ratchets --update` (ikkalasi ham tuzilishi boʻyicha faqat qisqartiradi) |
| Tekshiradi | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                |
| Yetkazadi  | reliz branchʼiga qarshi doim joriy boʻlgan bitta PR — majburan yangilanadi, hech qachon spam qilinmaydi                 |

Saqlash har bir push uchun emas, paketlab bajariladi, chunki uning kechikish talabi yoʻq (8 soat ichida saqlangan qisqarish
yetarli), har bir merge uchun ishga tushirish esa merge kampaniyalari davomida PR branchʼini qayta-qayta yigʻadi
va har safar toʻliq ESLint tekshiruvi uchun resurs sarflaydi. Aniqlash pushʼda qoladi
(`release-green`); faqat saqlash paketlab bajariladi.

### Xavfsizlik verifikatori

Job bazaviy qiymatlarga nazoratsiz yozadi, shuning uchun `verify-ratchet-bank.mjs` buni
maqbul qiladi. U `--update`dan keyingi daraxtni `HEAD` bilan diff qiladi va har bir oʻzgarish quyidagilardan biri boʻlmasa,
**hech qanday commit yaratilishidan oldin jobʼni toʻxtatadi** — hech qanday PR ochilmaydi:

- `frozen` / `testFrozen` raqamli yozuvi **pasaytirilgan** yoki **olib tashlangan**
- `complexity-baseline.json` → `count` **pasaytirilgan**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **pasaytirilgan**

Boshqa har qanday oʻzgarish xatoga olib keladi: raqamni oshirish, yozuv qoʻshish, `cap`/`testCap`ni oʻzgartirish yoki
`_rebaseline_*` qaydini oʻchirish/qayta yozish (bu qaydlar har bir chegara nega mavjudligi haqidagi audit izi boʻlib,
fayl yozuvlari bilan bir xil `frozen` obyekti ichida saqlanadi).
Chegarani oshira oladigan bot joriy holatdan mutlaqo yomonroq boʻlardi. Regressiya himoyasi:
`tests/unit/verify-ratchet-bank.test.ts`.

Job hech qachon `release/*`ga push qilmaydi — PRʼni inson merge qiladi, shuning uchun notoʻgʻri oʻlchov
tekshirilmasdan qabul qilinmaydi.

## Ruxsat berilganlar roʻyxati siyosati

Oldindan mavjud qoidabuzarliklarni bartaraf eta olmaydigan har bir eshik muzlatilgan ruxsatnomalar ro'yxatidan foydalanadi (masalan, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Siyosat quyidagilardan iborat:

**Asosiy sababni tuzatish; ruxsat etilgan ro'yxatni faqat qoidabuzarlik oldindan mavjud bo'lsa va bir xil PR tuzatib bo'lmaydigan hollarda foydalaning.**

Ruxsat berilganlar roʻyxatiga yozuv qoʻshganda:

1. Fikrni asoslash bilan birga qo'shing.
2. Kuzatuv muammosiga murojaat qiling (masalan, `// #3498 — Phase 2 feature, not yet implemented`).
3. Xuddi shu PR qoidabuzarlikni tuzatuvchi yozuvni olib tashlang — faol buzilishni endi bostirmaydigan eskirgan yozuvning o‘zi ham kamchilikdir (6A.3 eskirgan qo‘llash amalga oshirilgandan so‘ng, ruxsat etilgan ro‘yxatdagi ruxsatsiz qo‘shimchalar eshigini buzadi).

Do** emas** testlar tezroq o'tishi uchun ruxsat etilgan ro'yxat yozuvlarini qo'shing. O'sib borayotgan ruxsatnomalar ro'yxatiga ega yashil darvoza - bu noto'g'ri sifat hissi.

### Sizning PR darvoza ishlamay qolganda

1. **Darvoza chiqishini diqqat bilan o'qing** — qaysi fayl yoki belgi qoidani buzganligini aniq aytib beradi.
2. **Buzilishni tuzatish** — ko'pgina eshiklar kod to'g'ri bo'lishi bilanoq o'tib ketadigan deterministik fayl tizimi tekshiruvlari.
3. **Agar buzilish oldindan mavjud bo'lsa** (ya'ni, siz buni kiritmagansiz, lekin endi darvoza uni qamrab oladi): asoslash izohi va kuzatuv muammosi bilan ruxsat etilgan ro'yxatga kirishni qo'shing.
4. **Darvoza ratchet bo'lsa** (qamrov, ESLint ogohlantirishlari, takrorlash, murakkablik): sizning o'zgartirishingiz metrikani yomonlashtirdi. Asosiy muammoni tuzating yoki (kamdan-kam hollarda) `npm run quality:ratchet -- --update` ishga tushiring, agar o'zgartirish qasddan bo'lsa va metrik degradatsiya maqbul bo'lsa — lekin sababini PR tavsifida hujjatlang.
5. **Maslahat eshiklari** (`continue-on-error: true`) axborot — bo'lib, ular birlashishni bloklamaydi, lekin CI xulosasida ko'rinadi. Baribir ularni tuzating.

---

## Yangi tekshiruv qoʻshish

1. `scripts/check/check-<name>.mjs` (yoki `.ts`) faylini yarating. Siyosat tekshiruvlari 0/1 kodi bilan yakunlanadi.
   Ratchet uslubidagi tekshiruvlar `collect-metrics.mjs` orqali `quality-metrics.json` fayliga koʻrsatkich yozadi.
2. `package.json` fayliga `"check:<name>": "node scripts/check/check-<name>.mjs"` ni qoʻshing.
3. Uni `.github/workflows/ci.yml` faylida tegishli vazifaga ulang
   (siyosat → `lint` yoki `docs-sync-strict`; ratchet → `quality-gate`).
4. Agar unda ruxsat etilganlar roʻyxati boʻlsa, eskirgan yozuvlar avtomatik aniqlanishi uchun
   `scripts/check/lib/allowlist.mjs` faylidagi `reportStaleEntries()` ni qoʻllang.
5. `tests/unit/build/` ichida tekshiruvning aniqlash mantiqini qamrab oluvchi test yozing.
6. Ushbu hujjatni yangilang (tegishli vazifa jadvaliga qator qoʻshing).

---

## Agent vositalari: sikl ichidagi LSP (ixtiyoriy)

CI tekshiruvlaridan tashqari, OmniRoute **ixtiyoriy** `agent-lsp` asosini ham taqdim etadi
(loyiha darajasidagi `.mcp.json`, 7-bosqich, 15-vazifa). Kod yozuvchi agentlarga TypeScript til serverini taqdim etish uchun `.mcp.json`
yarating, shunda ular kod yozishdan **oldin** belgilarni aniqlaydi /
diagnostikani bajaradi — bu `typecheck:core` uchun daʼvo qilishdan oldin kompilyatsiya qiluvchi hamroh boʻlib,
“oʻylab topilgan belgi” xatolarini manbaning oʻzida kamaytiradi. U ataylab avtomatik yuklanmaydi
(MCP↔LSP koʻprigini siz tanlaysiz va tekshirasiz); buzilgan yozuv faqat ulanish xatosini qayd etadi va
hech qachon seanslarni buzmaydi.

---

## Ratsionalizatsiya backlogi (ROI ko‘rib chiqishi — 9-bosqich, 3-to‘lqin)

Bu inventar 2026-06-17 kuni `ci.yml` bilan solishtirib muvofiqlashtirildi (oldingi versiyada
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` mavjud emas edi). Muvofiqlashtirilgan to‘plamning ROI
ko‘rib chiqishi quyidagi ratsionalizatsiya nomzodlarini aniqladi. **Birlashtirishlar mexanik CI
o‘zgarishlaridir; almashtirishlar/olib tashlashlar operator uchun saqlangan siyosiy qarorlardir.** Quyidagilardan
hali hech biri qo‘llanmagan.

**Yuqorida hujjatlashtirilmaganlar** (maslahat xarakterida, signali past): `docs-lint` job’i
(markdownlint + Vale, butun job uchun `continue-on-error`) va mustaqil skaner workflow’lari
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` `quality-baseline.json` ichida
mavjud, ammo `ci.yml`dagi bloklovchi ratchet’ga ulanmagan — metrika hozircha bog‘lanmagan.

### Birlashtirish / dublikatlarni olib tashlash (mexanik, xavfi pastroq)

Har bir nomzod 2026-06-17 kuni amaldagi gate holatiga nisbatan tekshirildi (ishon, ammo tekshir);
bir nechta “aniq” birlashtirishlar qarzdorlikni yashirishi aniqlandi va **toza almashtirishlar emas**.

- **`check:docs-sync` ikki marta ishlaydi** — `lint` job’ida mustaqil ravishda, keyin yana `check:docs-all` (`docs-sync-strict`) ichida va husky pre-commit hook’ida. ✅ **BAJARILDI** — mustaqil `lint` chaqiruvi olib tashlandi.
- **CVE skanerlash** — ❌ **Toza birlashtirish emas.** `audit:deps` yuqori va kritik ogohlantirishlarni (PR bo‘lmagan ishga tushirishlarda hamda bog‘liqlik manifestini o‘zgartirgan pull request’larda) va barcha beshta lockfile bo‘yicha to‘liq bo‘lmagan auditlarni bloklaydi. `check:vuln-ratchet` (osv) tekshirilgan baseline’ga nisbatan _regressiya_ bo‘lsa ishlamaydi va talab qilinganda yo‘q o‘lchovlarni rad etadi. npm uchun belgilangan qat’iy jiddiylik chegarasini, mustaqil package audit qaydlarini va OSV baseline tekshiruvini saqlab qolish uchun ikkalasini ham qoldiring.

### Bog‘liqlik bo‘yicha ogohlantirish istisnolari

`config/quality/dependency-audit-exceptions.json` `audit:deps` va
`check:vuln-ratchet` tuzatish kiritib bo‘lmaydigan paytda chetga suradigan ogohlantirishlarni saqlaydi
(`scripts/lib/dependency-audit-exceptions.mjs`).
Har bir yozuv bitta versiyadan pastdagi package’ni, u qamrab oladigan GHSA identifikatorlarini, uni talab
qilishga ruxsat berilgan dev parent’larini, `expiresAt` qiymatini, kuzatuv masalasini va sababni nomlaydi. Yozuv faqat quyidagi holatlarda amal qiladi:

- o‘sha lockfile’da tuzatiladigan versiyadan pastdagi package’ning har bir nusxasi `dev: true` bo‘lishi va faqat ko‘rsatilgan dev parent’lari tomonidan talab qilinishi kerak (production yo‘li gate’ning ishlamay qolishiga olib keladi);
- ogohlantirish ro‘yxatda bo‘lishi va kritik bo‘lmasligi kerak (yangi yoki kritik ogohlantirish baribir bloklaydi);
- uning muddati tugamagan bo‘lishi va `retireWhenLatest` dagi eng so‘nggi relizlar hali tuzatilgan major versiyaga bog‘liq bo‘lmasligi kerak.

Yozuv qo‘shish yoki uning muddatini uzaytirish egasining qaroridir. Joriy yozuv: 8.0.0 dan pastdagi `tar` (#21921).

- **Siklni aniqlash** — ✅ **BAJARILDI** (#15159 G-01/G-02). Bu yerda eski matn `check:cycles`ni “yashil, saralangan” gate deb atagan va `check:circular-deps` (dpdm) 91 ta sikl haqida xabar bergani sababli uni bloklovchi sifatida saqlashni asoslagan. Bu yashil holat **soxta yashil** edi: `check:cycles` 5 ta quyi katalogni (450 fayl) skanerlagan, faqat statik `import|export … from` ga mos kelgan va har bir `@/` hamda `@omniroute/open-sse/` spetsifikatorini tashlab yuborgan, shu sababli repodagi asosiy dinamik-import + alias sikllarini ko‘ra olmagan. Tuzatildi: gate endi `src` + `open-sse` (5023 fayl) bo‘ylab yuradi, spetsifikatorlarni TypeScript AST’dan yig‘adi (`import("…")` hisobga olinadi, type pozitsiyasidagi `typeof import("…")` esa hisobga olinmaydi) va tsconfig `paths` qiymatlarini yechadi. U 0 ta emas, **14** ta siklni topadi. 14 ta oldindan mavjud siklni gate PR’ida tuzatib bo‘lmagani uchun `check:cycles` endi **ratchet** (`--ratchet`, `quality-baseline.json` ichidagi `metrics.cycles.value = 14` chegarasi, `direction: down`) hisoblanadi — u har qanday _regressiya_ni bloklaydi va son faqat kamayishi mumkin. CI `npm run check:cycles:ratchet`ni ishga tushiradi. Kamaytirish ishlari **A-01** bilan birga olib boriladi. `check:circular-deps` (dpdm) kengroq ikkinchi fikr sifatida maslahat xarakterida qoladi.
- **Murakkablik** — ✅ **BAJARILDI** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): bitta ESLint yurishi, cyclomatic+max-lines va cognitive baseline’lari mustaqil qolishi uchun `ruleId` bo‘yicha hisoblaydi; alohida `check:complexity` / `check:cognitive-complexity` buyruqlari lokal `--update` uchun saqlanadi.
- **`/api` bo‘yicha gallyutsinatsiyaga qarshi tekshiruv** — ✅ **BAJARILDI** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`ning bitta FS inventarizatsiyasi, openapi-routes + docs-symbols esa hanuz mustaqil hisobot beradi; alohida buyruqlar lokal ishga tushirishlar uchun saqlanadi.
- **`check:node-runtime` 11 ta job’da ishlaydi** — ⚠️ **ROI past.** Har biri alohida runner hisoblanadi va tekshiruv <1s davom etadi; jami tejalish ~10s, buning evaziga har bir job uchun arzon guard yo‘qotiladi. Bunday o‘zgarishlar o‘zini oqlamaydi.
- **CI lint’dagi `typecheck:noimplicit:core`** — ✅ `lint` job’idan olib tashlandi (maslahat xarakterida edi, `continue-on-error`); bloklovchi type surface `typecheck:core` + `check:type-coverage` hisoblanadi. Lokal skript saqlab qolindi.

### Almashtirish / qaror qilish (operator siyosati)

- `check:openapi-security-tiers` (maslahat xarakterida) — ❌ **Toza tarzda almashtirib bo‘lmaydi.** U 0 bilan tugaydi, ammo `LOCAL_ONLY_API_PREFIXES` ostidagi bir nechta `traffic-inspector` route’larida `x-loopback-only: true` annotatsiyasi yo‘qligi haqida ogohlantiradi. Uni majburiy qilishdan oldin `openapi.yaml`ga ushbu annotatsiyalarni qo‘shish kerak.
- `typecheck:noimplicit:core` (maslahat xarakterida) — asosan bloklovchi `check:type-coverage` ratchet’i tomonidan qamrab olingan. Uni ratchet’ga aylantiring yoki ortiqcha ikkinchi `tsc` o‘tishini olib tashlang.
- `test:vitest:ui` (endi **bloklovchi**) — oldindan mavjud xatolar `vitest.config.ts`da `// #8618` kuzatuv izohlari bilan aniq chiqarib tashlangan; yangi xatolar job’ning ishlamay qolishiga sabab bo‘ladi.
- `check:secrets` (gitleaks, 3 ta hujjatlashtirilgan false-positive’da muzlatilgan bloklovchi ratchet) — 0 ga yetish uchun uchtasini allowlist’ga qo‘shing yoki maslahat xarakteriga tushiring. GitHub’ning native secret-scanning’i + `check:public-creds` bilan ustma-ust tushadi.
- `check:pr-evidence` (bloklovchi, PR body matnini grep qiladi) — false-positive xavfi yuqori; olib tashlansa Hard Rule #18 ijrosi zaiflashadi, shuning uchun bu haqiqiy siyosiy qarordir.
- `semgrep` (mustaqil, maslahat xarakteridagi) — OWASP oilalari bo‘yicha CodeQL bilan ustma-ust tushadi; uning baseline’ini ratchet’ga ulang yoki olib tashlang.

## Tegishli hujjatlar

- Ta'minot zanjiri (ishlab chiqarish, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — kalit-to‘plami paritet eshigi

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, ish `i18n-ui-coverage`). Har bir `src/i18n/messages/<locale>.json` ning barg kalitlari to‘plamini `en.json` bilan solishtiradi va kalit qachon qo‘shilganidan qat’iy nazar, yo‘q yoki qo‘shimcha varaqlarda ishlamay qoladi. `__MISSING__:` to'ldiruvchilari mavjud deb hisoblanadi (ularning mazmuni nisbatlar darvozasining biznesidir). Bu ikkita diff-based/percentage darvozasining mutlaq to'ldiruvchisi: `check-ui-keys-coverage` har bir lokala uchun 80% qavatni ta'minlaydi ( ~ 13000 dan 43 tasi mavjud bo'lmagan kalit hali ham 99,7% o'qiydi) va `check-new-key-coverage` faqat PR `en.json` ga qo'shadigan kalitlarni baholaydi. Mahalliy to'plam uning filiali kesilgan kunning `en.json` dan hosil bo'ladi va baza kalitlarni qo'shishda davom etayotganda kunlar davomida tarjima qilinadi; PR to'plamining o'zi hech qanday kalit qo'shmaydi, shuning uchun 1-to'plam (#13044) to'qqizta mahalliy tilda 43 ta kalit va 2-to'plam (#13660) sakkiztasida 10 ta kalit qisqarganida (2026-09-15) ikkala aka-uka ham jim turdi. Qizilni `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` bilan tuzating; `extra` bargi manba uni tashlaganini bildiradi — `sync-ui-keys` uni tushiradi (`--prune-extra`, standart). `--warn` xatosiz xabar beradi. `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) ustida bir xil taqqoslashni amalga oshiradi; har ikki qadam ish `i18n-ui-coverage` yashaydi. Mutlaq tekshirish faqat reliz rejimida: PR funksiyasi `SKIP reason=pr-mode` ko'radi va tuzatish relizni yangilash yoki tarjima to'lqinida ishlaydi, hech qachon PR funksiyasida emas; Mahalliy kataloglarni o'zgartiruvchi PR ularning har birini birlashma bazasiga qarshi baholaydi ( `i18n-ui-coverage` ishi bo'limidagi "Ikki rejim" ga qarang).

#### `check-new-key-coverage` — yangi kalitli i18n darvozasi

`check-ui-value-drift` ukasi. Bu inglizcha qiymatni oladi** qayta yozilgan** uning tarjimalari ortda qolgan edi; Bu ingliz kalitini ushlaydi** qo'shildi** Ba'zi mahalliy aholi buni hech qachon qabul qilmagan.

`check-ui-keys-coverage` bu klassni ko‘ra olmaydi: u har bir til uchun foizli qavatni qo‘llaydi va ~ 13 000 bargdan o‘n bitta yo‘q kalit 99,9% qamrab oladi. Har bir til uchun foiz "bu xususiyat tarjima qilinmagan holda yuborilgan" ni ifoda eta olmaydi — butun funksiya matnsiz yangi tilga tushishi va raqamni hech qachon koʻchirishi mumkin.

U kodlagan voqea: Orkestratsiya tuvalining 3-bosqichi o'zining o'n bitta kalitini o'sha paytda mavjud bo'lgan 42 ta tilga tarjima qildi. Bir necha soat o'tgach, Evropa Ittifoqi tilidagi to'plam (#13044) reponi 51 ta mahalliy tilga olib chiqdi va to'qqizta yangi kelgan (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ularni hech qachon olmagan. `deepMergeFallback` ingliz tilini yo'q kalit o'rniga qo'yadi, shuning uchun muvaffaqiyatsizlik rejimi bo'sh UI — real emas, tarjima qilinmagan UI edi va qurilishi bo'yicha jim edi.

Xuddi ukasi kabi** farqli** , birlashma bazasida ingliz tilini ishlaydigan daraxt bilan solishtirish, shuning uchun oldindan mavjud bo'shliqlar muzlatilgan holda qoladi va darvozani yoqish uchun ko'chish kerak emas.

**`__MISSING__:<english>` markeri uni qoniqtirmaydi (2026-09-17 dan).** Bu hujjatlashtirilgan deferral — edi, ish vaqti ingliz — to'g'rilash uchun qaytib tushadi 2026-09-16 da sakkiz xususiyat PRs qadar 61 kalitlari qo'shildi va markerni barcha 65 mahalliy tillarga tarjima qilish o'rniga muhr: bu darvoza har birini qabul qildi, hech narsa PRs ni to'sib qo'ymadi va har bir translyatsiya nisbati blokirovka qilindi. (pt-BR 3,2 % > 2,5 % + 0,5). Endi marker yo'q tarjima sifatida baholanadi. Chiqarish rejimi faqat 2026-11-13 dan boshlab: PR funksiyasi `SKIP reason=pr-mode` ko‘radi va PR (`BASE_REF=origin/main`) chiqarilishida darvoza qo‘shilgan tsiklning har bir kalitini baholaydi. Chiqarilgan yangilanishdagi qizil rangni yoki `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` bilan tarjima toʻlqinini yoki `npm run i18n:translate-new-keys` bilan parallel ravishda barcha mahalliy sozlamalarni tuzating (`scripts/i18n/translate-new-keys.sh`, ajratilgan-xavfsiz, `OMNIROUTE_TRANSLATION_*` envsiz boshlashni rad etadi). Ingliz tilida qolishi kerak bo'lgan kalit (qadamlangan product/engine/flag nomi) `scripts/i18n/untranslatable-keys.json` ga tegishli bo'lib, hech qachon markerdan orqada qolmaydi. `vi` markerlarni to'g'ridan-to'g'ri taqiqlaydi (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parklangan sinov darvozasi

`vitest.config.ts` ning `exclude` ro'yxatidagi fayl sinovdan o'tmaydi va u daraxtni o'qigan har bir kishi uchun qamrovga o'xshaydi. Sharh ortida to'plangan oltmish ikkita fayl `// #8618 — pre-existing failure; remove this exclusion when fixed`. #8618 soni 2026-08-11 da yopildi, u kuzatgan roʻyxat 45 tadan 62 taga koʻpaydi, har bir yangisi oʻlik muammoga ishora qiluvchi izohni meros qilib oldi. Ro'yxat nihoyat fayl bo'yicha o'lchanganida (#13204),** 62 tadan 51 tasi joriy daraxtga qarshi o'tdi, hech qanday manba o'zgarmadi** .

Darvoza (a) kuzatuv muammosini nomlash va (b) o'lchangan holati bilan `config/quality/vitest-exclusions.json` da paydo bo'lishi uchun haqiqiy faylni hal qiladigan har bir istisnoni talab qiladi, shuning uchun bittasini qo'shish 60 ta yozuvli massivdagi yana bitta satr emas, balki ajratilgan faylda ko'rib chiqiladigan farqdir. ~ 10 daqiqa turadigan va davriy ishga tegishli bo'lgan — chiqarib tashlangan testlarni ataylab qayta o'tkazmaydi; inventarizatsiya har biri oxirgi marta qachon o'lchanganligini qayd etadi.
