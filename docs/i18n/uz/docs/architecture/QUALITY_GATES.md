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

## Darvoza inventarizatsiyasi va ijro profillari

### Nomzodni qabul qilish

CI va Quality Gates ish oqimlarining har biri barqaror hukm chiqaradi: `Gate / CI` va `Gate / Quality`. Ularning versiyali qabul siyosati talab yoki maslahat sifatida har bir yuqoridagi ishni sanab o'tadi. Tegishli talab qilinadigan ish muvaffaqiyatli bo'lishi kerak: etishmayotgan, bekor qilingan, o'tkazib yuborilgan, kutilayotgan va noma'lum natijalar PASS o'rnatolmaydi. Faqat hujjatlar yoki faqat kataloglar uchun toʻgʻri tasniflash kodlar qatorini qoʻllanilmaydigan qilib qoʻyishi mumkin; kodsiz PR o'rniga `test-doc-pinned` ishiga (shart `pr-without-code`) qarzdor bo'ladi; PR loyihasi qabul qilingan nomzod emas. `hotfix` yorlig'i dalillardan voz kechmaydi.

Ikkala ish oqimi ham PRs main/release tarmoqlariga qamrab oladi, `main` ga surish, qo'lda jo'natish va birlashma-guruh hodisalarini qamrab oladi. Push, jo'natish va birlashtirish guruhlari to'liq tanlovni ishga tushiradi. `release/**` ga surish ularni boshlamaydi (2026-10-18): har bir o‘zgarish allaqachon matritsani o‘z PR -da ishga tushirgan va birlashtirilgan kombinatsiya Release-Greenning ishi (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks va birlashma guruhlari, aks holda o'z-o'zidan ishlaydigan yuguruvchilarni tanlaydigan ishlar uchun joylashtirilgan yuguruvchilardan foydalanadi; ishga tushirishdan oldin yetarli darajada sig‘im tekshirilishi kerak.

Oddiy PR tezkor tanlovni boshqaradi. Qabul qilish siyosatining `full-code` qatorlari (paket artefakt, Electron tutuni, Bun SQLite, ekotizim va protokol mijozlari) faqat Mergify navbat qoralamasida yoki to‘liq ishga tushiriladi: `gh workflow run ci.yml --ref <branch>`. Integratsiya to'plami (`test-integration`, ikkita parcha) 2026-11-28 da ushbu qatorlarni tark etdi va har bir tayyor PR kodida ishlaydi: u faqat omni-queue to'plamida ishlagan bo'lsa, integratsiya testini buzgan PR o'z-o'zidan yashil va to'plamda qizil rangga ega edi.

Browser E2E (`test-e2e`, nine shards, condition `e2e-surface`) left them on 2026-11-29 for the same reason: #21442 changed a dashboard modal, skipped E2E on its own CI and failed a spec in the omni-queue batch. A full run still runs it for every diff with code that is not tests-only. A ready PR runs it, and `Gate / CI` requires it, when the diff touches the E2E surface; other PRs skip it. The surface is one classifier output, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), read by both the job's `if` and the admission condition. It reads what the PR changes on top of the base tip: the files of the merge commit the run checks out, against its first parent (`scripts/quality/pr-merge-files.mjs`, passed with `--e2e-surface-from`). The other flags read `base.sha..head.sha`, and on a PR behind its base that diff also lists, reversed, what the base changed since the branch point (#21344, 103 commits behind: 333 files against 8). When the merge commit's list cannot be read, `e2eSurface` is `true`. The surface:

- interfeys: `ui` o'zgartirish domeni (`src/app/(dashboard)/**` va `src/shared/components/**`), `src/app/**` qolgan qismi `src/app/api/**` va marshrutni qayta ishlovchisiz (boshqaruv paneli tashqarisidagi sahifalar, tartiblar, `globals.css`, xato sahifalari) va sotuvchi to'plam `packages/ui-kit/**`, har bir holatda ularning sinovlari va hujjatlarisiz;
- har bir sahifadan o'tadigan yozuvlar: `src/proxy.ts` va `src/server/authz/**` (authz quvur liniyasi har bir sahifaga kirishni, `/login` yo'lini o'z ichiga oladi), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` yoki `@playwright/test` to'plami ilovani yoki to'plamning o'z yuguruvchisini o'zgartiradi), `src/i18n/request.ts` va ularning hujjatlarisiz `src/i18n/routeNamespaces.generated.json` va;
- to'plamning o'z fayllari: u erda `*.test.*` fayllari bo'lmagan `tests/e2e/**` (`ecosystem`, `protocol-clients` va `system-failover` boshqa ishlarga tegishli; Playwright ning `testMatch` `**/*.spec.ts`, shuning uchun ular import qiladigan xususiyatlar va ularning yonidagi modullar hisobga olinadi), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` va `scripts/dev/run-next-playwright.mjs` (serverlarni Playwright tushirish).

Maqsaddan tashqarida qoldirilgan, shuning uchun bunday PR hali ham omni-queue to'plamida birinchi navbatda E2E xususiyatlariga javob beradi:

- yolg'iz `package.json` : uning skriptlari tez-tez o'zgarib turadi va ilovani o'zgartirmaydi (qaramlik zarbasi ham `package-lock.json` o'zgartiradi, bu hisobga olinadi);
- `public/**`: server qanday bo'lsa shunday xizmat qiladigan statik fayllar;
- `src/i18n/messages/**`: faqat katalogdagi farq kod emas, shuning uchun E2E ishiga kerak bo'lgan tuzilma buning uchun ishlamaydi va tarjima to'lqini nashrga tegishli;
- umumiy ilgaklar va do'konlar ushbu yo'llardan tashqarida: hech qanday yo'l prefiksi ularni import grafigisiz chegaralamaydi;
- backend kodi: `src/app/api/**` va har bir Keyingi marshrut ishlovchisi (`route.ts`, `.tsx`, `.js`, `.mjs`) `src/app/**` ostidagi boshqa joylarda, `src/app/a2a/route.ts` va `src/app/healthz/route.ts` kabi. `src/app/(dashboard)/**` ostidagi ishlov beruvchi `ui` domenida qoladi.

Bu shartdan beri `Gate / CI` dan oldingi to‘qqizta bo‘lakdan qarzdor bo‘lgan PRs, sirtda PRs xususiyatidan tashqari:

- reliz PR to `main`, u qoralamani tark etgandan so'ng: uning birlashtirish majburiyati butun tsiklni o'z ichiga oladi;
- qayta sinxronlash PRs (`main` keyingi `release/vX.Y.Z` ga), uning birlashishi interfeys faylini yoki yuqoridagi yozuvlardan birini keltiradi;
- `config/quality/e2e-timings.json` o'zgarganda `chore/derived-refresh` dan robot PR.

Har bir JSON kvitansiyasi tekshirilgan SHA, ish jarayonining bajarilishini va urinishlarini aniqlaydi. CLI checkout/event SHA mos kelmasligini rad etadi. Ish jarayoni testlari siyosat a'zoligini hukm ishining `needs` ro'yxatiga bog'laydi, shuning uchun yangi yoki olib tashlangan qator jimgina yo'qolmaydi. Kvitansiyalar nashr, tarqatish yoki mavjud maslahat skanerining ichki qismlarini emas, balki o'zlarining ish jarayonini qamrab oladi. Filial qoidalarida ikkala chek nomini faollashtirish alohida ma'muriy o'zgarish hisoblanadi; bu ishlarni qo'shishning o'zi filialni himoya qilmaydi.

### Navbatni birlashtirish

> **19.11.2026: Birlashtirish navbati tugatildi** (egasining qarori). `.mergify.yml` endi navbatni belgilamaydi va tortish so'rovini birlashtiruvchi yoki qayta yozuvchi Birlashtirish buyruqlarini rad etadi. Relizlar PRs qo'lda "Faol relizda yashil eshiklarni talab qilish" (`Gate / CI` + `Gate / Quality`) ombori qoidalari ostida omni navbat jonli rejimda ishlamaguncha va undan keyin omni navbat orqali birlashtiriladi ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Quyida tavsiflangan Mergify qoralamalarining ish jarayoni hali ham `ci.yml` va `quality.yml` larda qo‘llaniladi, biroq boshqa birlashtirish qoralamasi ochilmaydi.

`queue` yorlig'i birlashtirish navbatiga PR yuboradi (`.mergify.yml`). Birlashtirish `mergify/merge-queue/` filialida PR qoralamasini ochadi, CI u yerda to‘liq tanlovni ishga tushiradi va `Gate / CI`, `Gate / Quality` va `Merge integrity (changelog + generated skills)` o‘tganda asl PR birlashadi.

O'chirishdan so'ng, surish har doim ham PR talab qilmaydi. Bunga `@mergifyio queue` izoh qoldiring.

### PR title/body tahrirlaydi va qayta yo‘naltiradi

`ci.yml`, `quality.yml` va `api-route-typecheck.yml` `pull_request` `edited` hodisasini tinglaydi, bu GitHub ikki xil narsa uchun yuboradi:

- **Baza o'zgarishi** (har bir relizda bo'lgani kabi qayta nishon). Tadbir `changes.base` olib boradi. Yugurish umumiy koncurrency guruhidan foydalanadi, shuning uchun u eski bazadagi eskirishni bekor qiladi. `synchronize` kabi, u GitHub ning PR test birlashmasini sinovdan o'tkazadi, lekin qayta nishonlash har doim ham birlashmani qayta tiklamaydi: ozod qilishda GitHub 12 soatdan kichikroq vaqtni saqlab qoladi va ishga tushirish eski bazani yana sinab ko'radi. `scripts/release/rehome-open-prs.mjs` o'sha 12 soatni kutadi va uning `--recheck` CI marta eski bazada ishlagan PRs sanab beradi. Qoida `scripts/release/lib/test-merge.mjs` da.
- **Sarlavha yoki asosiy tahrir** (`changes.title` yoki `changes.body`, `changes.base` yo'q). Botlar har bir tortishish soʻrovi uchun bir nechta qiladi: Mergify oʻz navbati haqida xulosani qoralamaga yozadi, CodeRabbit oʻz xulosasini, Blacksmith ilovasi esa pastki kolontierini yozadi. Bunday yugurish o'zining parallellik guruhini (`-metadata-edit-<run_id>`) oladi, shuning uchun u bir xil boshdagi haqiqiy yugurishni bekor qila olmaydi va har bir ish o'tkazib yuboriladi, shu jumladan `Merge integrity`. Yugurish yakunlanadi `skipped`.

Hech bir o'zgarishga nom bermaydigan `edited` hodisasi hamma narsani boshqaradi.

O'tkazib yuborilgan ish o'zining baholanmagan `name:` ifodasi bilan nomlanadi, shuning uchun iste'molchi chekini nomi bo'yicha o'qiydigan har bir ish (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ifoda nomiga ega. Tahrirlashning o'tkazib yuborilgan ishi hech qachon kerakli nomni olmaydi va haqiqiy yugurish tekshiruvi filial qoidalari, Mergeify va omni-queue uchun ushbu nomning eng yangisi bo'lib qoladi. Kerakli nomga ega oʻtkazib yuborilgan chek filial qoidalariga oʻtgan va birlashtirishda muvaffaqiyatsiz boʻlgan deb oʻqiladi, bu esa #18961 birida bekor qildi (2026-11-04). omni-queue `skipped` bilan yakunlangan yugurish o'sha boshdagi haqiqiy yugurishlarni almashtirishiga yo'l qo'ymaydi ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Shartnoma `tests/unit/ci-mergify-candidate.test.mjs` va `tests/unit/merge-queue/workflows.test.mjs` tomonidan biriktirilgan.

### Qabul qilish reduktorida saqlangan dalillar

`scripts/quality/validate-release-acceptance.mjs` taqdim etilgan rejani va uning manifestlarini kamaytiradi; bu reja to'liq chiqarish quvurini qamrab olishini aniqlamaydi. Uning hisobotlarida `releaseAcceptance: false` aniq belgilangan, hatto bu reja `VERIFIED` bo'lsa ham. `release-acceptance.yml` ish jarayoni hali ham haqiqiy tuzilish, paket, yuklash yoki reklama kvitantsiyalaridan emas, balki soya qurilmalaridan foydalanadi.

CLI saqlangan dalillarni tekshirish uchun `--evidence-root` talab qiladi. Fayllar `<evidence-root>/<artifact_id>/<member>` sifatida hal qilinadi va SHA-256 sifatida xeshlanadi. Dalilsiz PASS yozuvi, etishmayotgan yoki o'zgartirilgan fayl, xavfli yo'l yoki symlink tekshirishni oldini oladi. Yo'qolgan fayllar bo'sh muvaffaqiyatli jurnallarga teng emas. Mavjud SHA/run/attempt tekshiruvlari mustaqil bo'lib qoladi: mos baytlar eskirgan chekni qutqara olmaydi. Fayl yaxlitligi ijro haqiqiyligi yoki artefaktni reklama qilishning isboti emas.

### Statik skanerlash inventarizatsiyasi

Versiyalangan npm-taxallus inventarizatsiyasi va statik-skanerli aʼzolik `config/quality/gate-manifest.json` da mavjud. Skript nomlarini va `package.json` qarshi aniq buyruqlarni tekshirish uchun `npm run check:gate-manifest` ishga tushiring; qo'shimchalar, olib tashlashlar va buyruqlar drifti ham mahalliy kancada, ham CI da o'zgartirish-klassifikatsiya ishlarida muvaffaqiyatsizlikka uchraydi. Taxallus ish jarayoni ishi, matritsa namunasi yoki sinov ishi emas: bu hisoblar bir-birini almashtirib bo'lmaydigan qilib ko'rsatilmasligi kerak.

Tanlangan taxalluslarni bajarmasdan tekshirish uchun `npm run quality:scan -- --list` yoki `npm run quality:scan:fast -- --list` foydalaning. Yuguruvchi npm kirish nuqtasini chaqiradi, shuning uchun uning ish vaqti (sozlangan joyda Bun bilan birga) saqlanib qoladi. Manifest ushbu profillardan tashqaridagi taxalluslarni alohida chaqirilganidek yozadi va faqat o'qish uchun skanerlash profillarida texnik xizmat ko'rsatish buyruqlari taqiqlanadi.

Bu profillar faqat statik skanerlashni qamrab oladi. Ular mahsulot sinovlari, qamrovi, qadoqlanishi, tashqi tekshiruvlari yoki nomzodning to'liq relizlar qabul qilinishini tasdiqlamaydi. Ish oqimini qabul qilish bog'langan `config/quality/admission-policy.json` va `scripts/quality/admission-verdict.mjs` dan foydalanadi. Reliz-kuzatuvchi profillari alohida qoladi; ularning amaldagi cheklari va kvitansiyalarini mustaqil ravishda tekshirish. To'liq kuzatuvchining statik buyruqlari `config/quality/release-green-static-profile.json` da e'lon qilinadi, jumladan `audit:deps`, mutatsiya testini tanlash va tarjima tekshiruvlari. Yuklovchi package.json va modellashtirilgan CI/Quality deklaratsiyalariga qarshi npm buyruqlarini tasdiqlaydi; u argument sifatida qobiq tokenlarini bajarish o'rniga driftni rad etadi. Kerakli skaner SKIP/INCOMPLETE chiqishi PASS o'rnatolmaydi. Profil o'zining tashqi istisnolarini qayd qiladi va joylashtirilgan qamrov, test matritsalari, paket yoki tarqatish dalillarini almashtirmaydi. Quyidagi nasriy inventar ma'lumotnoma bo'lib, darvoza haqiqatan ham yugurganligini tasdiqlovchi dalil emas.

Skriptlar `scripts/check/` (politika eshiklari) va `scripts/quality/` (ratchet engine) ostida yashaydi. Haqiqatning CI manbai `.github/workflows/ci.yml` dir.

### PR fast-path (`quality.yml`) ni chiqaring

`.github/workflows/quality.yml` main/release PRs ustida CI to‘ldiradi, `main` ga suradi, guruhlarni jo‘natadi va birlashtiradi. PRs yo'l bilan filtrlangan tezkor tekshiruvlardan foydalaning. Doimiy o'chirilgan dublikat o'chirildi; haqiqiy build/package/boot tekshiruvlari CI ichida qoladi. Birlik to'plami va vitest faqat CI (`Unit Tests (N/16)` va `Vitest`) da ishlaydi.

| Ish                                              | Qo'llash doirasi                                                                                                                          | Bloklash                  |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs va docs-all                                                                                                  | Ha                        |
| `Fast Quality Gates`                             | PRs kodi; Statik tekshiradi, hech qanday ci.yml ish bajarilmaydi, yangi kodli ratchet, TS7 ratchet, unutilgan aka-uka testlari (maslahat) | Ha                        |
| `Impacted unit tests (TIA shadow)`               | PRs kodi; birlik #8084 uchun dalil sifatida o'zgarishlar ta'sirini sinovdan o'tkazadi ( `Gate / Quality` tashqarisida)                    | Yo'q                      |
| `Merge integrity (changelog + generated skills)` | Loyihadan tashqari PRs; o'zgarishlar jurnali va yaratilgan mahorat sinxronlashi                                                           | Ha, shu jumladan vilkalar |

#### Unutilgan aka-uka testlari hisoboti

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` ning maslahat qadami sifatida ishlaydi va sinov-ta'sir xaritasi orqasida import hal qiluvchidan qayta foydalanadi. Har bir o'zgartirilgan ishlab chiqarish moduli uchun, u deterministik `changed module/symbol -> static consumer -> candidate sibling test` zanjirlari haqida xabar beradi, agar nomzod testi tortishish so'rovi farqida yo'q bo'lsa. Markdown xulosasi va JSON natijasi har qanday blokirovkadan oldin kalibrlash uchun `forgotten-sibling-tests` ish oqimi artefakti sifatida saqlanadi.

Barrel reeksport va dinamik import faqat rezolyutsiya diagnostikasi; ular hech qachon blokirovka qiluvchi topilma yaratmaydilar. Ko'rib chiqilgan istisnolar `config/quality/forgotten-sibling-allowlist.json` yashaydi. Har bir yozuv iste'molchi va nomzod testini nomlashi, ma'lum bir mantiqiy asosni keltirishi va GitHub muammosi yoki tortishish so'rovini bog'lashi kerak. Noto'g'ri kiritilgan yozuvlar yopilmadi. Istisnolar o'chirilgan nomzod testini yoki `.skip`/`.todo` qo'shadigan farqni bostirolmaydi; tasdiqlashni zaiflashtirish va boshqa niqoblash mustaqil ravishda blokirovka qiluvchi `check:test-masking` darvozasiga tegishli bo'lib qoladi.

### Lavozim: `lint`

Qabul qilingan PRs kodini `main` yoki `release/**` ga o'zgartirish uchun ishlaydi. Bloklar muvaffaqiyatsizlikka uchraganida birlashadi.

| Skript (`npm run ...`)            | Tasdiqlaydi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bloklash                                 |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Node.js versiyasi qo'llab-quvvatlanadigan diapazonda                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ha                                       |
| `check:cycles`                    | Circular imports across all of `src/` + `open-sse/` (AST-based, tsconfig `paths` resolved). Bare exits 1 whenever any cycle exists (fail-closed since #15281) and lists the SCCs. `check:cycles:ratchet` (what CI runs) blocks when the count exceeds the `metrics.cycles` ceiling in `quality-baseline.json` — currently 14, `direction: down`, so it can only fall (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ha (ratchet)                             |
| `check:boundary`                  | `open-sse → src` ulanishi: dvigateldan ilovaga noyob fayldan faylga import qilish (`scripts/quality/measure-boundary.mjs`; chekka roʻyxat v4 core/module-split remediation backlog). Yalang'och = maslahat hisoboti ( `quality:boundary` bilan bir xil). `check:boundary:ratchet` (nima CI ishlaydi, shuningdek `quality.yml` fast-gates ratchet loopda) o'lchangan 771, `direction: down` da urug'langan `quality-baseline.json` — `metrics.boundaryOpenSseToSrc` shiftidan oshib ketganda bloklaydi; `--update` faqat uni pasaytiradi; PRs bo'yicha tayanch-nisbiy (`--base-ref`, pastga qarang)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ha (ratchet)                             |
| `check:route-validation:t06`      | Zod sxemalari barcha marshrutlarda mavjud (6-darajali siyosat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ha                                       |
| `check:any-budget:t11`            | `@ts-expect-error // any` soni byudjetdan oshmaydi (11-darajali katraka)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ha                                       |
| `check:provider-consistency`      | `providers.ts` -dagi har bir provayder `providerRegistry.ts` -da mos yozuvga ega (va aksincha, ruxsat etilgan ro'yxatda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ha                                       |
| `check:model-lifecycle`           | Uchta qoʻlda saqlanuvchi marshrutlash jadvali roʻyxatdan oʻtgan hayot siklining surati (#11503) bilan mos boʻlib qoladi: `FITNESS_TABLE` (`taskFitness.ts`) `REGISTRY` yoʻnaltira oladigan identifikatorni bekor qilmaydi; har bir `BUILT_IN_ALIASES` nishoni `REGISTRY` da mavjud va nafaqaga chiqqan id snapshotida mavjud emas; `REGISTRY` dagi har bir nafaqaga chiqqan identifikator yo'naltiriladi yoki `allowedRetiredInCatalog` da ro'yxatga olinadi; va bu suratda hech qanday `DEFAULT_DEGRADATION_MAP` manbasi yoki maqsad bekor qilingan ko‘rinmaydi. Bu hozirda modelga jonli yuqori oqim tomonidan xizmat ko'rsatilishini isbotlamaydi. Oflayn — `config/quality/model-lifecycle.json` bilan taqqoslanadi, qo'lda `npm run quality:refresh-model-lifecycle` bilan yangilanadi (tarmoq; CI ga ulanmagan). `allowedRetiredInCatalog` - bu kuydiriladigan kalit: yozuvni faqat kuzatuv muammosi bilan qo'shing.                                                                                                                                                                                | Ha                                       |
| `check:fetch-targets`             | Mijoz tomonidagi `src/` dagi har bir `fetch("/api/...")` haqiqiy `route.ts` ga aylanadi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ha                                       |
| `check:deps`                      | Repodagi har bir `package.json` bo'yicha barcha `npm install` -able deplari `dependency-allowlist.json`; yangi ochilgan yoki egilgan paketlar belgilandi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ha                                       |
| `audit:deps`                      | barcha beshta mustaqil blokirovka fayllarining npm auditi (root, Electron, OpenCode plaginlari v1/v2 va provayder). Yuqori va tanqidiy maslahatlar o'sha ildizlarning `package.json` yoki `package-lock.json` o'zgartiradigan tortish so'rovini bloklaydi va har bir PR bo'lmagan (tungi Release-Green ochiladi-qizil); boshqa tortishish so'rovlari ogohlantirish oladi. `config/quality/dependency-audit-exceptions.json` ( `check:vuln-ratchet` bilan birgalikda) ichida koʻrib chiqilgan, muddati tugaydigan istisnolar faqat ishlab chiquvchi paketlar roʻyxatidagi, muhim boʻlmagan maslahatlarni qamrab olishi mumkin; quyida "Tobelik bo'yicha maslahat istisnolari" ga qarang. Yo'qolgan yoki muvaffaqiyatsiz tekshiruvlar INCOMPLETE va blokdir. Har bir soha bo'yicha blokirovka xeshlari va hisobotlari saqlanadi.                                                                                                                                                                                                                                                                            | Ha                                       |
| `check:lockfile`                  | Har bir kuzatilgan `package-lock.json` (root, Electron va OpenCode paketlari) — https registrining yaxlitligi, yaxlitlik xeshlari, paket nomiga mos keladigan manzillar, xostning bekor qilinmasligi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ha                                       |
| `check:licenses`                  | ishlab chiqarishga bog'liqlik uchun SPDX litsenziyasi ruxsat etilgan ro'yxat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ha                                       |
| `check:tracked-artifacts`         | Qurilish artefaktlari/tasdiqlangan `node_modules` simli havolalari yoʻq (shuningdek, husky pre-commit da ishlaydi; pre-push qasddan engil — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ha                                       |
| `check:ai-attribution`            | PR commits, sarlavha yoki korpus — Hard Rule #16 ( PR→ `release/**` — uchun `quality.yml` fast-gates siklida hodisaning foydali yukini o‘qiydi, no-op off PRs — va in PRQtqz- PR→ `main`) AI/bot `Co-Authored-By` treyleri yoki AI avlod altbilgisi yo‘q. `ci.yml` ham husky `commit-msg` hook #14436;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:vitest-exclusions`         | Har bir Vitest istisnosi kuzatuv muammosini nomlaydi va `config/quality/vitest-exclusions.json` (#13204) da paydo bo'ladi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ha                                       |
| `check:file-size`                 | Source files (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) stay within `cap` and test files (`*.test.ts(x)`) within `testCap`; files frozen in `file-size-baseline.json` (`frozen` / `testFrozen`) must not grow past their recorded size                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ha                                       |
| `check:error-helper`              | executors/handlers xato javoblari `buildErrorBody()` / `sanitizeErrorMessage()` (Qattiq qoida #12) dan foydalanadi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ha                                       |
| `check:migration-numbering`       | Migratsiya fayl nomlari: eski `001`–`241` seriyasi muzlatilgan va yangi fayllar `YYYYMMDDHHMMSS_<description>.sql`. PR bazasiga qarshi u olib tashlangan migratsiyani, moslik yozuvisiz qayta nomlanganini va yakuniy sxemasi oʻzgarmaydigan tartibsiz yoki tahrirlanganini rad etadi. Bundan tashqari, `src/lib/db/migrations/` ostida faylni (faqat nomlar, dublikatlar va muzlatilgan seriyalar; baza bilan taqqoslash CI — #20578) ostidagi faylni bosqichga qo‘yganda ham husky pre-commit kancasida ishlaydi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:public-creds`              | `publicCreds.ts` dan tashqarida literal OAuth `client_id`/`client_secret` yoki Firebase Web kalitlari yo'q (Qattiq qoida #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ha                                       |
| `check:db-rules`                  | `src/lib/db/` modullaridan tashqarida xom SQL yo'q; `localDb.ts` dan barrel importi yo'q (Qattiq qoidalar #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ha                                       |
| `check:known-symbols`             | Provayder ijrochilari, marshrutlash strategiyalari va ularning jo'natish jadvallarida ro'yxatdan o'tgan tarjimonlar diskdagi fayllarga mos keladi — hech qanday yetim yoki e'lon qilinmagan belgilar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ha                                       |
| `check:route-guard-membership`    | Bola jarayonini tug'diradigan har bir marshrut `isLocalOnlyPath()` (Qattiq qoidalar #15/#17) bo'yicha tasniflanadi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ha                                       |
| `check:test-discovery`            | Repodagi har bir `*.test.ts` / `*.spec.ts` fayli kamida bitta sinovchi tomonidan to'planadi (ratchet: `test-discovery-baseline.json` etimlar ro'yxati faqat qisqarishi mumkin)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ha                                       |
| `check:test-tla-order`            | `tests/unit` ostida hech qanday `node:test` fayli testni qayd etmaydi, yuqori darajadagi `await` ga tegmaydi, keyin esa ko‘proq ro‘yxatdan o‘tkazmaydi (#18045; ratchet: `test-tla-order-allowlist.json` faqat qisqarishi mumkin)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ha                                       |
| `check:agent-skills-sync`         | Yaratilgan agent mahorati artefaktlari ularning manba katalogiga mos keladi (driftsiz). Chiqarish rejimi har bir mahoratni tekshiradi; PR funksiyasi (`pr` rejimi) faqat yaratilgan matnni tahrir qiladigan malakalarni tekshiradi — qarang: [Yaratilgan fayllar va olingan asoslar](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:provider-asset-provenance` | Provayder logos/assets kelib chiqishi haqida ma'lumotga ega                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `lint:json`                       | JSON konfiguratsiya fayllari repo lint qoidalarini tahlil qiladi va qondiradi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `typecheck:core`                  | xatosiz TypeScript kompilyatsiyasi (faqat maslahatli ogohlantirishlar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ha                                       |
| `typecheck:noimplicit:core`       | Qattiq `noImplicitAny` — istiqbolli; ko'plab oldindan mavjud qo'ng'iroq saytlari hali ham izohlarga muhtoj                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **Maslahat** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` `src/app/(dashboard)/**` (#7033) ga kengaytirilgan — `typecheck:core` ning tanlangan 27 fayldan iborat ruxsat etilgan ro‘yxati hech qanday boshqaruv paneli TSX o‘z ichiga olmaydi va `next build` uni hech qachon yozilmaydi (`next.config.mjs` `ignoreBuildErrors: true` ni o‘rnatadi), shuning uchun u yerda yetim identifikator regressiyalari (#6625/#6909) CI edi. Muzlatilgan per-file/per-TS-code soniga nisbatan farqlar (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` bilan bir xil eskirgan ijro namunasi ) — faqat bazaviy hisoblashdan tashqari NEW xatolar darvozadan chiqmaydi; Oldindan mavjud xatolik tuzatilganda `--update` bilan pastga siljiting.                                                                                                                                                                                                                                                                                                                                                                                                 | Ha                                       |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) boʻyicha toʻliq ilovalar ishlab chiqarish turini tekshirish, `typecheck:core` sirtining 27-fayl ruxsat etilgan roʻyxati va asboblar paneli eshigi qamrab olinmaydi. `config/quality/build-typecheck-baseline.json` qarshi farqlar; yangi yoki ko'tarilgan (fayl, kod) soni muvaffaqiyatsiz tugadi, pastroq raqam sizdan ratchet qilishni so'raydi. Agar `--force-regressions` topshirilmagan bo‘lsa, ishga tushirishda yangi yoki ko‘tarilgan juftlik mavjud bo‘lsa, `--update` rad etadi va `--force-nocheck` topshirilmasa, yangi o‘chirilgan faylni rad etadi, shuning uchun yashil rangga ega bo‘lish uchun asosiy chiziqni kengaytirish va doimiy sukunatni berish ikkita alohida ataylab qilingan harakatdir. Yalang'och `--force` rad etiladi. Shuningdek, `config/quality/ts-nocheck-baseline.json` qarshi `@ts-nocheck` uchun tuzilish doirasini skanerlaydi, chunki undan foydalanadigan fayl hech qanday diagnostika haqida xabar bermaydi va aks holda har bir darvoza uchun ko'rinmas bo'ladi. | Ha                                       |

#### Ikki turdagi tekshiruv dasturlari boshqacha javob beradi

`typecheck:core` va `check:build-typecheck` turli xil variantlar ostida turli dasturlarni kompilyatsiya qiladi va bir fayl birida toza, ikkinchisida esa xatolarga to'la bo'lishi mumkin.

`tsconfig.build.json` `"strict": false` o'rnatadi, shuning uchun `noImplicitAny` o'chirilgan. Asosiy konfiguratsiya qattiqroq variantlarga ega 27 fayldan iborat ruxsat etilgan roʻyxatni tuzadi va har bir yozuvning import grafigiga amal qiladi, shuning uchun qurish dasturida hech qachon koʻrinmaydigan fayllar hali ham u yerda tekshiriladi.

Natija faylning terilgan yoki yozilmaganligini baholashda muhim ahamiyatga ega:** `check:build-typecheck` ostida nol diagnostika nol degani emas** . 26 ta fayldan `@ts-nocheck` olib tashlash, ulardan 23 tasi qurilish dasturida toza ekanligini ko'rsatdi; Ulardan o'n oltitasi 120 ga yaqin yashirin xatolarni aniqladi - qat'iy birida har qanday xato. Faylni toza deb chaqirishdan oldin ikkalasini ham tekshiring.

### Lavozim: `quality-gate`

`lint` dan keyin ishlaydi (u lint ishining ESLint hisobotini o'qiydi), birlik shards va `test-coverage` bilan parallel ravishda: u qamrab olishni kutmaydi. Bloklar muvaffaqiyatsizlikka uchraganida birlashadi.

| Skript                       | Tasdiqlaydi                                                                                                                                                                                 | Bloklash                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `quality:collect`            | `quality-metrics.json` chiqaradi (ESLint warning/error lint ish hisobotidan, OpenAPI va i18n UI qamrovidan hisoblanadi; bu ishda qamrov hisoboti yo'q)                                      | Ha (ratchetning yuqori oqimi) |
| `quality:ratchet`            | `coverage.*` dan tashqari `quality-baseline.json` har bir ko‘rsatkich regressga qaytmagan (`--allow-missing --except coverage.`; ESLint ogohlantirishlari ≤ bazaviy chiziq)                 | Ha                            |
| `check:duplication`          | Kodning takrorlanishi (jscpd@4) `quality-baseline.json` asosiy qiymatdan oshmaydi                                                                                                           | Ha                            |
| `check:complexity`           | Fayl darajasidagi siklomatik murakkablik chegaradan oshmaydi (yadro ESLint `complexity` + `max-lines-per-function`)                                                                         | Ha                            |
| `check:cognitive-complexity` | Kognitiv murakkablik ratchet (`eslint-plugin-sonarjs`) — alohida ESLint pass; CI yugurishlari ikkalasi ham bitta `check:complexity-ratchets` qadami sifatida birlashtirilgan                | Ha                            |
| `check:dead-code`            | Foydalanilmayotgan eksport/fayllar ratchet (to‘qmoq) boshlang‘ich ko‘rsatkich bilan taqqoslanmaydi                                                                                          | Ha                            |
| `check:compression-budget`   | Siqish mezonlari byudjeti — har bir dvigatel uchun token-tejamkorlik qavatlari regressga tushmasligi kerak                                                                                  | Ha                            |
| `check:type-coverage`        | Foiz bilan yozilgan ratchet (`type-coverage`) regressiyaga uchramaydi; asosan `typecheck:noimplicit:core` o'z ichiga oladi                                                                  | Ha                            |
| `check:codeql-ratchet`       | Ochiq CodeQL ogohlantirishlar soni qaytarilmaydi ( `gh api` orqali o‘qiladi; graceful-tokensiz o‘tish) — yangilash kadensi va qo‘lda ishga tushirish: quyidagi “CodeQL ratchet”ga qarang    | Ha                            |
| `check:type-scale-ratchet`   | To'plam turi shkalasi: 12 pikseldan kichik o'lchamlar va `src/` `font-bold` faqat pastga tushadi (`typeScaleSubFloorSizes`, `typeScaleFontBold`); shuningdek, oldindan topshirilgan kancada | Ha                            |

#### Qoplama ratchet `test-coverage` da ishlaydi

`quality-baseline.json` ning `coverage.*` ko'rsatkichlari `quality-gate` da baholanmaydi. `test-coverage` ishi ("Qamlash") birlashtirilgan hisobotni (`coverage/coverage-summary.json`) tuzadigan bosqichdan so'ng ularni o'zi baholaydi:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` nomi prefiks bilan boshlanadigan ko'rsatkichlarni saqlaydi, `--except <prefix>` boshqa barcha ko'rsatkichlarni (`scripts/quality/lib/metric-filter.mjs`) saqlaydi. `--only coverage.` bilan kollektor qamrov xulosasini o'qiydi va boshqa hech narsa yo'q: ESLint yurishi va lint artefakti yo'q, shuning uchun `test-coverage` `lint` ga bog'liq emas.
- `test-coverage` -da ishlash qat'iy: unda `--allow-missing` yo'q, shuning uchun hisobotda ko'rsatilmaydigan asosiy chiziqning `coverage.*` ko'rsatkichi ishni bajarmaydi. Hech qanday asosiy koʻrsatkichni tanlamaydigan filtr (prefiksdagi xato) nol koʻrsatkich bilan oʻtish oʻrniga 2 dan chiqadi.
- Asosiy ko'rsatkichning har bir ko'rsatkichi ikkita ishning aniq biri tomonidan baholanadi; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` asosiy va `ci.yml` o‘qiydi va ikkita bo‘lim bir-biriga o‘xshasa yoki metrikani o‘chirib qo‘ysa, ishlamay qoladi.

Nima uchun bo'linish: `quality-gate` `test-coverage` ni faqat qamrov xulosasini o'qish uchun kutardi, bu esa butun ishni CI tanqidiy yo'lining oxiriga qo'ydi va uning `--allow-missing` yo'q qamrov hisobotini o'tkazib yuborilgan qamrovga aylantirdi. Deterministik mandallar endi birlik parchalari yoki qamrov ishi bilan nima sodir bo'lishidan qat'iy nazar ishlaydi. Qoplama regressiyasi `test-coverage` ishida muvaffaqiyatsizlikka uchraydi ("Qamlash" ni tekshiring), endi "Sifatli Ratchet" emas.

#### Birlik qamrovi: har bir parcha uchun birlashtirilgan

Har bir `test-unit` shard o'zining V8 qamrovini yig'adi va `test-coverage` 16 ta natijani qaror qabul qiluvchi hisobotga katlaydi. Har bir hodisada (tortishish so'rovi, surish, omni-queue nomzodi, `merge_group`, jo'natish):

- har bir parcha to'plamni xom V8 qamrovi bilan boshqaradi, uni muhrlaydi (`prepare-v8-coverage.mjs pack`), muhrlangan artefaktni bitta qisman agregatga (`prepare-v8-coverage.mjs merge-shard`, qabul qilish, tekshirish va katlama `prepare` foydalanish bilan) katlaydi va uni `coverage-partial-<attempt>-<shard>` sifatida yuklaydi. Qisman muhrlangan xom manifestni (`pack-manifest.json`, bayt uchun bayt) buklangan holda olib yuradi. Yashil parcha boshqa hech narsa yuklamaydi; qizil parcha hali ham o'zining xom fayllarini `failed-unit-coverage-<attempt>-<shard>` sifatida yuklaydi;
- `test-coverage` har bir parcha ishlab chiqaruvchisini `select-v8-coverage.mjs <receipt> 16 partial` bilan tanlaydi (shardning so‘nggi urinishi muvaffaqiyatli, uni qadoqlash, birlashtirish va yuklash bosqichlari bajarildi: xom artefaktlar amal qilgan qoida, o‘z qabul qilish siyosati `v8-shard-partial-provenance-v1`), artefakt identifikatori bo‘yicha o‘sha 16 qismni yuklab oladi, ularni katlaydi (`prepare-v8-coverage.mjs combine`) va hisobotni 8 ratch bilan ko‘rsatadi. yuqorida.

U yopilmaydi. `combine` ishni c8 ishga tushmasdan oldin qisman yo‘qolganda, boshqa urinishda bo‘lsa, nomzod yoki nomzod bo‘lsa, o‘zgartirilgan (uning qadoqlangan yoki xom xesh), qisman nomi ostida xom artefakt bo‘lsa, kvitansiya tanlagan bo‘lmasa, boshqalardan ko‘ra boshqa checkout ildizi ostida birlashtirilgan bo‘lsa yoki boshqa nomzodlar yoki dengiz manbalari manbalarini bildiradi. `prepare` va `merge-shard` xom artefakt nomi ostida qisman rad etadi va har bir kutilgan parcha asbobli qamrovga olib kelishi kerak. Muhrlangan manifestga qarshi tekshirish deklarativ hisoblanadi: u qisman va u olib yurgan manifestning bir-biriga mos kelishini isbotlaydi, qisman o'sha xom fayllardan yig'ilganligini emas, shuning uchun qisman soxtalashtirilgan va mos keladigan manifest bilan yana muhrlangan, xuddi soxta xom artefakt ilgari o'tgandek o'tadi. `tests/unit/build/v8-shard-partials.test.mjs` va `tests/unit/build/v8-partial-selection.test.mjs` rad etishlarni belgilang; `tests/unit/build/ci-coverage-per-shard.test.mjs` ish jarayonini pin qiladi va uning qadamlarini oxirigacha bajaradi.

Haqiqiy yugurish bo'yicha o'lchangan (46251359087 va 46277472990): qisman og'irligi 25–29 MB bunda parchaning xom ashyosining og'irligi 2,6–2,8 GB. Shard 40–70 s ko'proq ishlaydi: `merge-shard` 55–90 s va uni almashtiradigan xom yuklash 15–26 soniyani oladi. Ichkarida birlashma bilan o'lchangan eng sekin parcha 27,8 daqiqa davom etdi, `test-unit` chegarasi 35 (har bir hodisa uchun) ostida taxminan 7 daqiqa. Birlashtirish bosqichi ikkita shiftga ega, shuning uchun osilgan birlashma qadamda muvaffaqiyatsizlikka uchraydi va parcha hali ham o'zining xom fayllarini saqlaydi: buyruq ish qobig'i ichida `timeout --kill-after=30s 300` ostida ishlaydi va qadamning 6 daqiqalik `timeout-minutes` yuguruvchi agentning orqa to'xtash joyi sifatida qoladi. Nomzod b156 ning 3-sharti osilganida, agentning shiftining o'zi yonmadi (ish 142010779551, ish chegarasida 30 daqiqadan so'ng bekor qilindi). Uning yig'indisi V8 izolyatsiyasi uchun 2048 MB tashkil qiladi: asosiy ip va 4 tagacha tekshirish iplari yuguruvchining 16 GB ichida qoladi, bunda 8192 MB har biriga 40 GB ruxsat beradi. Vaqt `test-coverage` ga qaytadi: u endi xom artefaktlarni yuklamaydi (126–259 s; 21,8 GB o‘rniga 211 MB qisman), endi yuguruvchi diskni bo‘shatib qo‘ymaydi (52–147 s; mezbon yuguruvchida 87 GB bo‘sh bo‘lgan edi), bu qadam bajarilgunga qadar Mfold + hisoboti bajarilmaydi. + darvozasi 711–764 s ni oladi; `combine` 26–29 s davom etdi.

**Raqamlarda bitta o'zgarish.** Har bir parcha katlamasi har bir funktsiyaning har bir ofsetida bajarilish hisobidagi har bir xom kiritishning to'liq katlamasiga mos keladi (87 079 funktsiya shu ishga solishtirganda, boshqa hisoblanmagan) va shunga o'xshash gaplar, qatorlar va funktsiyalar. U qoʻshni diapazonlarni qanday joylashtirishga rozi emas: birlashma kutubxonasi har qadamda teng sonli qoʻshni diapazonlarni birlashtiradi, shuning uchun joylashtirish namunalar uchrashish tartibiga bogʻliq va c8 diapazonda bitta filialni hisoblaydi. O'sha davrda har bir parcha novdasi 1360 ta ko'proq qoplangan shoxlarni va jami 1359 ta ko'proq shoxlarni hisobladi: 84,86% 84,93% (+ 0,07 ball). Bu shovqin emas, balki usulning bir martalik siljishidir: toʻliq katlamaning bir xil kirishlarini qayta tartiblash uning filiallari sonini 159 ta xom fayl namunasidagi 10838 tadan koʻpi bilan 5 taga koʻtardi. Qoplama ratcheti shu sababli harakat qilmaydi: `coverage.branches` (asosiy chiziq 65.08, yuqoriga yo'nalish) faqat pasayishda ishlamay qoladi va `_policy.requireTighten` `false` (tezlik fazasi) bo'lsa, `--require-tighten` maslahat beradi. Boshlang'ich chiziq chiqarilish bilan qayta o'lchanadi, hech qachon bu o'zgarish bilan emas.

**O'zgartirish qanday hal qilindi.** O'zgartirilgunga qadar har bir parcha birlashma to'liq katlama yonida, tortish so'rovlarida soyada ishladi va `scripts/ci/compare-v8-coverage-shadow.mjs` ikkalasini solishtirdi (artifakt `coverage-shadow-compare`, 14 kun saqlanadi). Uning `acceptable` shuningdek, filial yig'indisi o'lchangan tartib shovqini (ma'lumotnomaning 0,05%) ichida bo'lishini talab qildi, bu yuqoridagi joylashtirish farqi qurilish bo'yicha oshadi, shuning uchun kalitning mezoni `equivalent`: bir xil kirishlar, skriptlar, funktsiyalar va manba xaritalari, har bir ofsetda bir xil hisoblash va bayonotlar, chiziqlar va funktsiyalar bir xil. Toʻliq katlama (`prepare`, qaysiki `select-v8-coverage.mjs` hech qanday tur nomlanmagan boʻlsa ham xizmat qiladi) va taqqoslash mahalliy foydalanish uchun qoladi: bir xil muhrlangan xom ashyolarni ikkala tomonga katlayın va solishtiring.

**Ma'lum chegara.** Qisman hech qanday transformatsiyaga dalil keltirmaydi, shuning uchun `combine` manbaning bir parchasi tartibini boshqasiga proyeksiya qila olmaydi: u turli xil tekshirish ildizlari ostida birlashtirilgan qismlarni old tomondan rad etadi (`partial-checkout-roots-differ`). Xost bo'lgan yuguruvchilar bir yo'l ostidan chiqishadi, shuning uchun u erdagi parchalar hech qachon farq qilmaydi. O'z-o'zidan joylashtirilgan slotlarga (2026-10-28 dan beri o'chirilgan) tortishish so'rovining sinov qismlarini yuboradigan ombor o'zgaruvchisi ularni turli yo'llar bilan ishga tushiradi: yoqilgan, har bir bunday tortish so'rovining Qamrov ishi bu dalil qisman olib borilmaguncha (`docs/ops/RUNNER_BOX.md`) rad javobi bilan bajarilmaydi.

Bitta holat bajarilish sonini o'zgartirishi ma'lum: hisoblashni o'z ichiga olgan funksiya darajasidagi namuna (blok tafsilotlari yo'q). V8 blok tafsilotlarisiz funksiyalar haqida faqat ular hech qachon ishlamaganida hisobot beradi va 171 ming real funksiya namunalarida hech kim hisoblanmagan; bosqichma-bosqich birlashma birinchi ikkita namunaning sonini saqlab qoladi, shuning uchun natija qaysi namunalar birinchi bo'lib uchrashishiga bog'liq bo'ladi.

### Lavozim: `quality-extended`

Ish darajasidagi `continue-on-error` bo'lmagan aralash ish: `--ratchet` dan o'tgan qadam `quality-baseline.json` bilan o'lchangan regressiya bo'yicha ishni bajara olmaydi. Faqat `check:circular-deps` va skanerni oʻrnatish bosqichi maslahat hisoblanadi (qadam darajasidagi `continue-on-error: true`). Tashqi skanerlar `gh release download` orqali o'rnatiladi; gitleaks mavjud bo'lmaganda `check:secrets` o'z-o'zidan o'tib ketadi (0 dan chiqish), `check:vuln-ratchet`, `check:workflows` va `check:openapi-breaking` esa ularning o'lchovi yo'q bo'lganda yopiladi.

| Skript                   | Tasdiqlaydi                                                                                                                                                                                                                                   | Bloklash                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `check:circular-deps`    | Doiraviy bog'liqliklar yo'q (dpdm)                                                                                                                                                                                                            | **Maslahat**                                               |
| `check:bundle-size`      | To'plamning o'lchami qopqoqdan oshmaydi; o'lchab bo'lmaydigan o'lcham ham muvaffaqiyatsizlikka uchraydi                                                                                                                                       | **--ratchet bilan blokirovka qilish**                      |
| `check:secrets`          | Ikkilik bo'lmasa, maxfiy skanerlash (gitleaks) — o'tkazib yuboriladi                                                                                                                                                                          | **--ratchet bilan blokirovka qilish**                      |
| `check:vuln-ratchet`     | Bog'liq zaifliklari (osv-skaner) regressga tushmaydi — `--ratchet` muvaffaqiyatsizlikka uchraydi, chunki o'lchovsiz bo'lsa INCOMPLETE (2-chiqish)                                                                                             | **--ratchet bilan blokirovka qilish**                      |
| `check:workflows`        | Ish oqimi lint (actionlint + zizmor); missing/broken skanerlari, noto'g'ri hisobotlar yoki etishmayotgan ratchet bazaviy chiziq INCOMPLETE sifatida ishlamayapti. Yaroqli topilmalar tanlangan strict/advisory/ratchet siyosatiga amal qiladi | Bajarish talab qilinadi; CI da zizmor ratchet blokirovkasi |
| `check:openapi-breaking` | Qattiqlashtirilgan hodisa majburiyatlariga qarshi ommaviy API shartnomasi (PR birlashma-bazasi, oldin surish, birlashma-guruh bazasi; scheduled/manual checkout birinchi ota-ona); kerakli o'lchov muvaffaqiyatsiz tugadi                     | **--ratchet bilan blokirovka qilish**                      |

### Lavozim: `docs-sync-strict`

Qabul qilingan PRs `main` yoki `release/**` ga hujjatlar yoki kod o'zgarishlari uchun ishlaydi. Bloklar muvaffaqiyatsizlikka uchraganida birlashadi. `quality.yml` -dagi `docs-gates` ishi ham ushbu o'zgarishlar uchun `check:docs-all` ishlaydi.

| Skript                         | Tasdiqlaydi                                                                                                                                                                  | Bloklash                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Quyidagi 6 ta pastki eshiklarni ketma-ket boshqaradigan meta-shlyuz                                                                                                          | Ha                           |
| ↳ `check:docs-sync`            | CHANGELOG va OpenAPI versiyalarining izchilligi, PR ildizni tahrir qilganda qat'iy `llm.txt` ko'zgulari va chiqarish rejimida to'liq oyna tekshiruvi                         | Ha                           |
| ↳ `check:docs-counts`          | Nasrdagi hisoblar (provayderlar soni, migratsiya soni va boshqalar). Ikki rejim: `pr` xususiyati PRs, `release` boshqa joyda — quyida “Olingan qiymatlar”ga qarang.          | Ha                           |
| ↳ `check:env-doc-sync`         | `.env.example` dagi har bir env var hujjatlar jadvalida hujjatlashtirilgan va aksincha                                                                                       | Ha                           |
| ↳ `check:deprecated-versions`  | OmniRoute (3.6.x va undan oldingi) ga aniq bogʻlangan versiyalarni bayroqchalar. Sanalarni e'tiborsiz qoldiradi.                                                             | Faqat `--strict` bilan       |
| ↳ `check:doc-links`            | Hujjatlardagi ichki belgilash havolalari haqiqiy fayllarga o'rnatiladi (`[text]`/`(path)` shakli)                                                                            | Ha                           |
| ↳ `check:fabricated-docs`      | Hujjatlarda keltirilgan marshrutlar, env vars, CLI buyruqlari, kanca nomlari va fayl yo'llari kodlar bazasida mavjud. `--strict` orqali qattiq darvoza; bayroqsiz soft-fail. | Ha ( `--strict` orqali CI)   |
| `check:cli-i18n`               | CLI `t()` kalitlari `bin/cli/locales/en.json` da mavjud (har ikkala rejimda); pt-BR / zh-CN / zh-TW pariteti `en.json` bilan faqat chiqarish rejimida                        | Ha                           |
| `check:openapi-coverage`       | OpenAPI spec haqiqiy marshrutlarning kamida bir qavatini qamrab oladi                                                                                                        | Ha                           |
| `check:openapi-security-tiers` | `openapi.yaml` xavfsizlik darajasining izohlari `routeGuard.ts` tasniflariga mos keladi                                                                                      | **Bloklash (bir yo'nalish)** |
| `check:openapi-routes`         | `openapi.yaml` -dagi har bir yo'l haqiqiy `route.ts` (gallyutsinatsiyaga qarshi) ga aylanadi.                                                                                | Ha                           |
| `check:docs-symbols`           | `docs/**/*.md` -dagi har bir `/api/...` havolasi haqiqiy `route.ts` (gallyutsinatsiyaga qarshi) ga aylanadi.                                                                 | Ha                           |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — PRs bo‘yicha maslahat (ko‘zgular tarjima to‘lqini bilan yangilanadi), qattiq bosish va tungi                                  | **Maslahat** PRs haqida      |

#### Tarjima oynalari olingan fayllardir (PR rejimi va chiqarish rejimi)

Tarjima to'lqini (`docs/i18n-*` / `chore/i18n-*`, rejalashtirilgan `i18n-mirror-refresh.yml`, shu jumladan) va relizning yangilanishi tarjima qilingan ko'zgularni va `.i18n-state.json` qayta yozish. `llm.txt` ildizini o'zgartiruvchi PRs xususiyati uning mexanik nusxalarini ham bajaradi. Ko'zgu eshiklari o'z rejimini `scripts/check/lib/gateMode.mjs` orqali shu tartibda hal qiladi, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, so'ngra Actions hodisasi. Mahalliy ishga tushirish sukut bo'yicha `release`.

- `check:docs-sync` har bir tekshiruvni chiqarish rejimida amalga oshiradi. PR rejimi package.json/OpenAPI versiyalarini, ildiz CHANGELOG sarlavhalarini va almashtirilgan hujjatlarni tekshiradi. `config/quality/derived-paths/*.json` -da tarjima muallifi sifatida e'lon qilingan bosh filial ikkala oyna tekshiruvini ham qat'iy bajaradi. `llm.txt` yoki uning nusxalarini tahrirlovchi PR qattiq `llm.txt` tekshiruvini, tarjima qilingan CHANGELOG oynalarini tahrirlovchi PR esa qattiq CHANGELOG tekshiruvini boshqaradi. Har ikkala hujjat ishida farq bazasi sifatida Actions PR merge commitning birinchi ota-onasi ishlatiladi. PR `llm.txt` ildizini o'zgartirganda, `node scripts/i18n/sync-llm-mirrors.mjs` ishga tushiring va uning chiqishini ildiz o'zgarishi bilan bajaring. Boshqa PRs uchun mustahkamlik tekshiruvi har bir oyna mavjud bo'lganda irsiy `llm.txt` driftiga toqat qiladi, uning `---` ajratuvchisini saqlaydi va yo ildiz tanasini yoki ko'pchilik ko'zgular bo'lgan tanani olib yuradi.
- `check:pr-derived-paths` ushbu mexanik nusxalarga ildiz `llm.txt` o'zgarishi bilan bir qatorda, belgilangan nusxalar asosiy versiyalar, jumladan, ularning mahalliy sarlavhalaridagi nusxa ko'chirish qurilmasi chiqishiga mos kelganda ruxsat beradi. Boshqa tarjimalar mavjud oilaviy qoidalarga amal qiladi.
- Pre-commit kancasi `check-docs-sync.mjs --mode=pr` ishga tushiradi, chunki oddiy mahalliy ishga tushirish sukut bo'yicha bo'shatish rejimiga o'rnatiladi, bunda bazadan meros bo'lib qolgan eski oyna tarjima to'lqini ishga tushgunga qadar har bir keyingi topshiriqni bloklaydi. Xuddi shu qoida Husky kancasi tomonidan boshqariladigan har qanday rejimdan xabardor darvoza uchun qo'llaniladi, ilgak `--mode=pr` dan o'tadi va ozod qilish rejimi qat'iy hukmni ta'minlaydi.
- Oyna-kontent birligi testlari (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — chiqarish rejimi har bir tilni tasdiqlaydi. PR rejimi faqat `.i18n-state.json` (butun fayl xeshi yoki test pinlari bo'limining yozib olingan bo'limi xeshi) bo'yicha ingliz manbasi bilan joriy bo'lgan ko'zgularni tasdiqlaydi va sabab bilan eskirganlarini o'tkazib yuboradi. `target_hash` kelib chiqishi tekshiruvi har ikkala rejimda ham har bir mahalliy til uchun ishlaydi. Tazelik `## ` bo'limiga to'g'ri keladi, birlik `run-translation.mjs` xeshlari; uzun bo'lim (bu faylning gate inventarizatsiyasi taxminan yarmini tashkil etadi) undagi har qanday tahrir ushbu ko'zgularni eskirganligini va ularning PR-rejimi tasdiqlari keyingi to'lqingacha o'tkazib yuborilishini anglatadi. Inglizcha manbada mavjud bo'lmagan langar butun faylni taqqoslashga qaytadi.
- `i18n translation drift` — bo'yicha maslahat PRs, qat'iy surish, tungi va relizni kesish, shuning uchun eskirgan oynani relizda jo'natib bo'lmaydi.

`scripts/i18n/sync-llm-mirrors.mjs` (shuningdek, `syncLlmMirrors()` sifatida eksport qilinadi, `--dry-run` bilan) `llm.txt` oynalarini PR -da qayta yozadi va ularning manbasini o'zgartiradi. Chiqarishni yangilash, tarjima to'lqini va rejalashtirilgan `i18n-mirror-refresh.yml` ham uni ishga tushiradi. Rejalashtirilgan yangilash quruq ishga tushirish bilan meros qilib olingan driftni aniqlaydi va `check:docs-all` dan oldin nusxalarni sinxronlashtiradi.

`docs/diagrams/` ostida o'n ikki README SVGs hosil bo'ladi (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ularning barchasini qayta tiklaydi). Har birida bayt-qiyoslash birligi testi (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) mavjud bo'lib, u chiqarilgan fayl reliz rejimida eskirgan bo'lsa muvaffaqiyatsiz bo'ladi; PR da `check:generated-artifacts` SVG baholaydi va PR tahrirlaydi va bazaning siljishi yangilanishga qoldiriladi ( [Yaratilgan fayllar va olingan asosiy chiziqlarga](#generated-files-and-derived-baselines-written-at-release) qarang) — va `check:docs-counts` ularning `<text>` tugunlaridan — kanonik raqamlarni o‘qiydi, shuning uchun kontur qadami har bir faylda ko‘rsatilgandek `<text>`. SVG kanonik-raqamlar tekshiruvi `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) da sanab o'tilgan fayllarni o'qiydi: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` va `tier-flow-light.svg`; free-forever, katalogga kirish, takrorlanuvchi hovuz va ball faktorlari da'volari ham `promise-pillars.svg`, `free-tier-budget.svg` va `strategies-grid.svg` o'qiydi. Bu generatorlar chizadigan hisoblar (provayderning umumiyligi, MCP vositalari, marshrutlash strategiyalari, bepul-abadiy provayderlar, …) literallardan emas, `docs/reference/derived-facts.json` orqali `scripts/docs/readmeFacts.mjs` orqali olingan faktlardan kelib chiqadi, shuning uchun har qanday filialda diagramma qayta tiklansa, bajarilgan fayl takrorlanadi. `free-tier-budget.svg` o‘z satrlarini bir xil suratdan oladi (`code.freeTierBudget`, katalogdagi faktlarni tekshirish yozuvlari), shuning uchun `FREE_MODEL_BUDGETS` ga o‘zgartirish CI qizil rangga aylantirish o‘rniga keyingi yangilanishda kartaga yetib boradi.

### Olingan qiymatlar: `pr` va `release` darvoza rejimlari

Xususiyat PR hech qachon o'z bazasining holatiga bog'liq qiymatni yozmaydi: provayder, migratsiya, MCP-vosita va strategiya hisoblari, README SVG raqamlari, faktlar surati. Bir qadam ularning barchasini qayta hisoblab chiqadi, `npm run release:refresh-derived`, reliz va tungi olingan-refresh PR tomonidan boshqariladi. Shunday qilib** relizlar o'rtasida baza dizayn bo'yicha jonli kod orqasida joylashgan** , va aka-uka provayderni qo'shgandan so'ng, daraxtni jonli kod bilan taqqoslagan darvoza yoki test har bir PR qizil bo'ladi. Shunday qilib, olingan qiymatlarni baholaydigan eshiklar `scripts/check/lib/gateMode.mjs` tomonidan hal qilingan ikkita rejimdan birida ishlaydi (birinchi o'yinda g'alaba qozonadi):

1. buyruq satrida `--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` muhit o'zgaruvchisi (`pr` yoki `release`);
3. avtomatik, GitHub Actions hodisasidan: boshi `release/v*` bo'lmagan `pull_request`, a `merge_group`, yoki `omni-queue/**` ga surish → `pr`; qolgan hamma narsa (surish, jadval, jo'natish, chiqarish PR `release/v* → main`, har qanday mahalliy ishga tushirish) → `release`.

Har bir rejimda qanday `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) bajarilmaydi:

| Rejim     | Muvaffaqiyatsiz                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Jonli faktlar kerak |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `release` | Har bir tekshirish, daraxtdan to'plangan faktlarga nisbatan qat'iy tenglik (darvoza har doim bo'lgan xatti-harakatlar): eskirgan hisob, versiya, qamrov qavati yoki SVG raqami STRICT driftidir.                                                                                                                                                                                                                                                                                               | Ha                  |
| `pr`      | Faqatgina oʻzgartirish PR bazasiga nisbatan bir xil daʼvolar chiqarish vositalaridan farq qildi: (1) oʻsha chek va fayl uchun bazada mavjud boʻlmagan boshqariladigan qiymat (“PR tahrirlangan boshqariladigan raqam — satrni asosiy matnga tikladi”); (2) talab qilinadigan da'vo tayanch olib borilgan va bosh yo'qolgan. Hech qanday faktga muhtoj bo'lmagan kontent invariantlari chiqarish rejimida ishlaydi; faqat chiqarish uchun tekshiruvlar ro'yxatga olinadi va o'tkazib yuboriladi | Yo'q                |

Agent-ko'rsatma fayllari olib yuradi** yo'q** umuman olingan son: `AGENTS.md`, `llm.txt` (va uning `docs/i18n/*/llm.txt` nusxalari), bs `AGENTS.md` sanchqi, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` va har bir `skills/*/SKILL.md` manbaga ishora qiladi (masalan, `src/shared/constants/routingStrategies.ts` da `ROUTING_STRATEGY_VALUES` ) va uning oʻrniga `npm run facts`. Oʻzgarmas “Olingan hisoblar yoʻq (agent-koʻrsatma fayli…)” har ikkala rejimda ham (provayderlar, migratsiyalar, MCP vositalari va qamrovlari, marshrutlash strategiyalari, ball omillari, rejim paketlari) hisoblab chiqa olmaydi, shuning uchun relizni yangilash hech qachon koʻrsatma faylini qayta yozishi shart emas.

`pr` rejimida yozuvchi tarmoqlari boshqariladigan qiymatlarni tahrirlashi mumkin: `chore/derived-*` (tungi yangilanish PR), `release/v*`, `docs/i18n-*` va `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`) tarjima to‘lqinlari. Navbat partiyalari (`merge_group`, qoralamalarni birlashtirish, `omni-queue/**`) qayta baholanmaydi: ular birma-bir baholangan darvozani PRs jamlaydi.

Chiqish kodlari: `0` clean · `1` STRICT drift (yoki soft drift with `--strict`) yoki boshqariladigan qiymat buzilishi · `2` infratuzilmasi — kod faktlarini yig‘ib bo‘lmadi (tsx probe muvaffaqiyatsiz tugadi yoki vaqt tugadi; kutish vaqti `OMNIROUTE_FACTS_TIMEOUT_MS`, sukut bo‘yicha 600 msq yoki CIPR ) diff bazasini hal qilib bo'lmadi. 2-chiqish hech qachon hujjatlardagi farq emas: ishni qayta ishga tushiring yoki muhitni tuzating.

Har bir rejim qaerda ishlaydi:

| Qayerda                                                                                                               | Rejim                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funksiya PR — `ci.yml` job `docs-sync-strict`, `quality.yml` qadam "Hujjatlarning aniqligi"                           | `pr` (avtomatik); ish `BASE_SHA` sifatida bazadan o'tadi va `fetch-depth: 2` bilan tekshiriladi                                                                                                                                 |
| `merge_group`, `omni-queue/**` nomzodlari, birlashma poyezdining to‘liq darvoza ro‘yxati                              | `pr`                                                                                                                                                                                                                            |
| PR (`release/v* → main`) ni chiqaring, surish, rejalashtirilgan va qo'lda ishlash                                     | `release`                                                                                                                                                                                                                       |
| Chiqarish-Yashil (`scripts/quality/validate-release-green.mjs`)                                                       | HARD elementlari `OMNIROUTE_GATE_MODE=pr` bilan ishlaydi (“tayanch buzildimi?”); DRIFT elementi `derived-refresh` `npm run release:refresh-derived -- --check` ishlaydi (qat'iy ko'rinish, hech qachon asosiy-qizilni ochmaydi) |
| Chiqarish (`/generate-release` fazalari 0a va 1; mahorat simlari alohida egasi tomonidan tasdiqlangan o'zgarishdir)   | `npm run release:refresh-derived` olingan fayllarni yozadi; reliz PR ning o'z tekshiruvlari keyin `release` rejimida ishlaydi                                                                                                   |
| `nightly-derived-refresh.yml` (kunlik, eng yuqori `release/vX.Y.Z`, ozod qilish-muzlatish ostida o'tkazib yuborilgan) | `npm run release:refresh-derived -- --profile=nightly`; diffda ONE PR `chore/derived-refresh` dan ochiq tutadi; hech qachon birlashmaydi                                                                                        |

Uning orqasida joylashgan buyruqlar:

- `npm run facts` har bir olingan sonni JSON (`scripts/release/facts.mjs`) sifatida chop etadi. `--key=code.mcpTools` bitta qiymatni chop etadi, `--snapshot` jonli daraxt o‘rniga belgilangan suratni o‘qiydi. Faktlarni to'plash mumkin bo'lmaganda 2 dan chiqing.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) olingan fayllarni bir o‘tishda shu tartibda qayta hisoblaydi ( `--only=` uchun qadam identifikatorlari): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (inson tasviri), `docker-pulls`, `numbers` (hisoblash darvozasining qayta yozish rejasi hujjatlarga qo‘llaniladi, so‘ngra ularning `docs/i18n/` ( `SKILL.md` generated) ga `skills` `readme-diagrams`, `e2e-timings` (daraxt `syncE2eTimings` jo‘natmaguncha o‘tkazib yuboriladi), `ui-keys` (o‘rik kalitlari `en.json` tushirildi va `--rewritten-since=<ref>` — standarti bilan `origin/main` — so‘nggi nashrdan beri inglizcha qiymatlarni qaytadan navbatga qo‘yadi; qiymatlar muhitda sozlangan backend tomonidan bir xil ishda tarjima qilinadi yoki faqat o‘qiladi `.env`, Google `OMNIROUTE_TRANSLATION_*` bo'lmasa, u hech qachon `__MISSING__` markerlarini yozmaydi: reliz profili ishlamay qoladi, tunda tugmachalarni o'tkazib yuboradi va `--allow-untranslated` ularni ataylab yozadi), `llm-mirrors` va `verify-generated` (yozishdan so'ng, `check:generated-artifacts` va `check:agent-skills-sync` chiqarish rejimida o'tishi kerak; `--check` da o'tkazib yuborilgan va `--only` chiqib ketganda ; a exit bo'lsa). `changelog` bosqichiga kirish (`--with-changelog`, faqat profilni chiqarish). `--profile=nightly` hech qachon versiya da'vosiga tegmaydi. `-- --check` bilan u hech narsa yozmaydi va har qanday fayl o'zgarganda yoki boshqariladigan qiymat qo'lda tahrir qilinishi kerak bo'lganda (ikkalasi ham ro'yxatda) 1 dan chiqadi; infratuzilmadagi nosozlik bo'yicha 2-chiqish. `--json` natijani JSON sifatida chop etadi. `docker-pulls` qadami Docker Hub'dagi `diegosouzapw/omniroute` va `cheaperinference/omniroute` tortishish sonlarini jamlaydi va formatlangan nishonni `docs/badges/docker-pulls.json` ga yozadi. Qadam `--check` da oʻtkazib yuboriladi va Docker Hub soʻrovi bajarilmasa, yangilanish mavjud nishon fayli buzilmagan holda davom etadi.
- `docs/reference/derived-facts.json` oxirgi yangilashda foydalanilgan faktlarning surati. Uni faqat yangilash yozadi. README SVG generatorlari uni o'qiydi va PR-vaqt birligi testlari u bilan tuzilgan hujjatlar va yaratilgan fayllarni — hech qachon jonli kod bilan solishtiradi. To'plamning yagona jonli taqqoslashi `tests/unit/check-docs-counts-sync.test.ts` da "chiqarishni yangilash tsiklni yopadi": jonli faktlar bilan xotirada qo'llaniladigan yangilanishning qayta yozish rejasi hisobot bermaydigan STRICT driftni qoldirmaydi va qayta rejalashtirish hech narsani o'zgartirmaydi.

Mahalliy ravishda qayta ishlab chiqarish uchun (mahalliy ishga tushirish sukut bo'yicha `release` ga o'rnatiladi):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Yechiladigan bazasiz ( `BASE_SHA`/`BASE_REF` yo'q, mahalliy `origin/release/v<version>` yo'q) mahalliy `pr` ishga tushirish ogohlantirishni chop etadi va muvaffaqiyatsizlik o'rniga farqni o'tkazib yuboradi.

### Lavozim: `i18n-ui-coverage`

| Skript                            | Tasdiqlaydi                                                                                                                                                                                                                              | Bloklash                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n kalitining qamrovi ≥ 65%                                                                                                                                                                                                         | Ha (ikkala rejim)           |
| `check:ui-icu`                    | Har bir UI katalogining har bir xabari `IntlMessageFormat` bilan tuziladi                                                                                                                                                                | Ha (ikkala rejim)           |
| `check-ui-value-drift` (inline)   | Qayta yozilgan inglizcha** qiymat** ortda hech qanday eskirgan tarjima qoldirmaydi                                                                                                                                                       | Ha (faqat chiqarish rejimi) |
| `check-new-key-coverage` (inline) | A** yangi** Ingliz kaliti har bir tilga tarjima qilinadi — a `__MISSING__:` markeri rad etiladi                                                                                                                                          | Ha (faqat chiqarish rejimi) |
| `check-key-completeness` (inline) | Har bir UI katalogi (va, `--catalog=cli` bilan, har bir CLI katalogi) aynan oʻzining `en.json` kalit toʻplamini olib yuradi; `pr` rejimida har bir katalog birlashma bazasida PR o'ziga qarshi o'zgardi                                  | Ha (ikkala rejim)           |
| `check-translation-ratio`         | Har bir mahalliy til uchun real tarjima nisbati (ruxsat berilgan roʻyxatdan tashqarida bir xil/ingliz tiliga / toʻldiruvchi/ etishmayotgan barglar) `config/quality/i18n-translation-baseline.json` + boʻsh boʻlishidan oshmasligi kerak | Ha (faqat chiqarish rejimi) |

`fetch-depth: 0` — kerak qiymat-drift eshigi birlashma bazasiga nisbatan `en.json` farq qiladi.

**Ikki rejim (2026-11-13 dan boshlab).** PR funksiyasi `en.json` (va `bin/cli/locales/en.json`) ga kalitlarni qo‘shadi yoki qayta yozadi va boshqa tilga tegmaydi; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) PR funksiyasi bajarilmaydi. Boshqa tillar har bir nashrda bir marta `release:refresh-derived` orqali `syncUiKeys()` `scripts/i18n/sync-ui-keys.mjs` da chaqiradi (etishmayotgan kalitlarni qo'shing, tushirilganlarini kesib oling, qayta yozilgan ingliz tilining tarjimalarini `rewrittenSinceRef` bilan belgilang, tarjima qiling) yoki tarjima to'lqini bilan yakunlanadi. Darvozalar rejimni `scripts/check/lib/gateMode.mjs` dan o'qiydi: `pr` rejimida (xususiyati PRs, `merge_group`, `omni-queue/**`) yuqoridagi bo'shatish rejimi eshiklari `SKIP reason=pr-mode` bosib chiqaradi va 0 dan chiqadi; `release` rejimida (reliz PR, `main` ga surish , `workflow_dispatch`, mahalliy yugurish) ular avvalgidek qat'iy va PR chiqarilishida farqni biladiganlar `BASE_REF=origin/main` ega bo'ladilar, shuning uchun ular tsikl qo'shilgan yoki qayta yozilgan har bir kalitni hukm qiladilar. Xususiyat-PR hukmini `--mode=pr` bilan mahalliy sifatida ko'rib chiqing.

Hali ham `pr` rejimida mahalliy kataloglarni o‘zgartiruvchi PR (tarjima to‘lqini, nashrni yangilash, faqat tarjimani tuzatish) o‘tkazib yuborilmaydi: `check-key-completeness` o‘zgartirilgan har bir katalogni birlashma bazasida (`scripts/i18n/lib/touched-catalogs.mjs`) bir xil katalogga baholaydi va kalitda xatolik yuz beradi, katalog yo‘qoladi, `en.json` kaliti yetishmayotgan yoki inglizcha tarjima qiymatiga aylangan yoki `__MISSING__:` belgisiga aylangan. PR tegmagan ingliz satrining placeholders/tags endi interpolatsiya qilmaydi. PR -dagi yangi katalogda butun `en.json` kalitlar to'plami bo'lishi kerak. Bu PR tegadigan kataloglar uchun nisbat va CLI-paritet eshiklari nimani ko'rishini qamrab oladi.

Mahalliy tenglik birligi testlari (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` orqali bir xil rejimlarga amal qiladi: `pr` rejimida ular kalit-paritet tasdiqlarini o'tkazib yuboradilar va birlashma bazasidan beri ingliz tili o'zgargan kalitlarning to'ldiruvchi paritetini yangilash uchun qoldiradilar (har bir kalit birlik sinovini o'qiy olmasa). Bu yordamchi** faqat** ruxsat etilgan rejim-shartli o'tkazib yuborish: `check:test-masking` `.skip(` va `{ skip: true }` ni hisoblaydi, lekin u qaytaradigan hisoblangan `{ skip: "<reason>" }` emas, shuning uchun `tests/unit/locale-parity-mode.test.ts` undan foydalanishga ruxsat berilgan testlar ro'yxatini pin qiladi — bitta qo'shish bu ro'yxatga ko'rib chiqilgan tahrirdir.

#### `check-ui-value-drift` — eskirgan-tarjima darvozasi

Boshqa eshiklar tizimli ravishda ko'ra olmaydigan bir i18n regressiyasini ushlaydi: ingliz tilidagi qiymat qayta yoziladi va _oldingi_ ingliz tilidan olingan tarjimalar ortda qoladi, shuning uchun ingliz tilini bilmaydigan foydalanuvchilar ishonch bilan yozilgan, hozir noto'g'ri nusxani o'qishda davom etadilar.

Bu haqiqiy yuborilgan. Antigravity login yordamchisi tushganda `oauthModal.googleOAuthWarning` qayta yozildi (#5203);** 43 ta hududdan 39 tasi** operatorlarga "to'liq URL dan nusxa ko'chiring va uni pastga qo'ying" degan matnni ushlab turdi, bu provayder uchun to'liq bajarilmaydigan —. Bu #8463 e'tibordan chetda qoldi, chunki:

- `sync-ui-keys` faqat kalitlarni to'ldiradi** yo'q** , hech qachon bunday emas** eskirgan** ;
- `check-ui-keys-coverage` kalit _presence_ni hisoblaydi, shuning uchun eskirgan tarjima qamrab olingan deb baholanadi;
- `check-translation-drift` `docs/i18n/<locale>/**.md` hujjatlarini aks ettiradi — u hech qachon `src/i18n/messages/*.json` o'qimaydi. Bu `docs-sync-strict` ishida ishlaydi: PRs bo'yicha maslahat, qat'iy bosish va tungi; tarjima to'lqini xususiyatni emas, balki ko'zgularni yangilaydi PR.

**Diff-xabar, asosiy emas.** U birlashma bazasida `en.json` ishlaydigan daraxt bilan taqqoslaydi; Ingliz tilidagi qiymati o'zgargan har bir kalit uchun tegilmagan tarjimasi mavjud bo'lgan har qanday til eskirgan. Bu ataylab** ilgari mavjud bo'lgan qarzlarni muzlatib qo'yadi** — a diff uzoq vaqtdan beri mavjud bo'lgan tarjima qaysi eski ingliz tilidan kelganini aniqlay olmaydi, shuning uchun darvoza faqat joriy o'zgarish nimaga ta'sir qilishini baholaydi. Muqobil variant (har bir kalit uchun xesh-bazal chiziq) ~ 600 KB ishlab chiqarilgan faylga tushadi, har bir i18n PR uchun 3 × eng katta mavjud asosiy chiziq.

Uni qondirishning ikki yo'li:

1. ta'sir qilingan tarjimalarni yangilang yoki
2. ularni ish vaqtini `__MISSING__:<new english>` — ga o'rnating, so'ngra tuzatilgan ingliz tiliga (`src/i18n/request.ts::deepMergeFallback`, #7258) va tarjima uchun kalit navbatlarga xizmat qiladi.

Agar string bo'lsa** ma'nosi** o'zgardi, afzal** kalit nomini o'zgartirish** : yangi kalit eski tarjimani meros qilib olmaydi. Bu #8463 namunasi ishlatilgan.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Asosiy katalogni o'qib bo'lmaganda `SKIP reason=base-unresolved` bilan 0 dan chiqadi (asosiy ko'rsatgichsiz sayoz klon), `check-openapi-breaking` aks ettiradi. Faqat chiqarish rejimi: PR xususiyati ingliz tilini qayta yozadi va u erda to'xtaydi; relizning yangilanishi o'zi qoldirgan tarjimalarni belgilaydi (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, xuddi shu `findStaleTranslations`).

### Lavozim: `i18n`

To'liq i18n tasdiqlash matritsasi (har bir mahalliy parametr uchun bitta ish). Butun ish maslahatdir.

| Skript                          | Tasdiqlaydi                              | Bloklash                                                     |
| ------------------------------- | ---------------------------------------- | ------------------------------------------------------------ |
| `validate_translation.py quick` | Har bir til uchun tarjimaning toʻliqligi | **Maslahat** (butun ish bo'yicha `continue-on-error: true` ) |

### Lavozim: `pr-test-policy`

Faqat tortishish so'rovlari bo'yicha ishlaydi.

| Skript                 | Tasdiqlaydi                                                                                                                                                     | Bloklash |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/` yoki `bin/` da ishlab chiqarish kodini o'zgartiradigan PRs testlarni o'z ichiga olishi yoki yangilashi kerak (Qattiq qoida #8) | Ha       |
| `check:test-masking`   | O'zgartirilgan test fayllari aniq tasdiqlar sonini kamaytirmaydi yoki `assert.ok(true)` tavtologiyalarini qo'shmaydi                                            | Ha       |
| `check:pr-evidence`    | PR tanasi o'zgarish uchun test/VPS dalillarini keltiradi ( PR — grepping orqali Hard Rule #18 mexanizatsiyalashtiradi, Backlogga qarang)                        | Ha       |

### Lavozim: `test-vitest`

`build` dan keyin ishlaydi. Bloklar muvaffaqiyatsizlikka uchraganida birlashadi.

| Suite            | Tasdiqlaydi                                             | Bloklash                                                                                                                            |
| ---------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 asbob), autoCombo, kesh — vitest runner | Ha                                                                                                                                  |
| `test:vitest:ui` | UI komponenti — vitest runnerni sinab ko'radi           | **Bloklash** — oldindan mavjud nosozliklar `vitest.config.ts` da aniq chiqarib tashlanadi; yangi muvaffaqiyatsizliklar ishni buzadi |

### Lavozim: `test-doc-pinned`

Hujjatlarni yoki xabarlar kataloglarini o'zgartiradigan kodsiz tortishish so'rovida ishlaydi (`code != 'true'` va `docs == 'true'` yoki `i18n == 'true'`). Bloklar muvaffaqiyatsizlikka uchraganda birlashadi (qabul qilish sharti `pr-without-code`, bu ishning `if` aks ettiradi).

Bunday PR birlik, Vitest va integratsiya ishlarini o'tkazib yuboradi, lekin ba'zi testlar hujjat yoki katalogni fayl sifatida o'qiydi (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). 2026-11-28 gacha ular faqat omni-queue to'plamida ishladilar, bu erda bir docs PR buzgan butun partiyani qizil rangga aylantirdi.

| Skript                                        | qiladi                                                                                                                                                     |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | O'zgartirilgan hujjat yoki katalog yoki uni o'z ichiga olgan katalog nomini beruvchi kuzatilgan test fayllarini ro'yxatga oladi                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Bu roʻyxatni `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` va `test:vitest:ui` buyruqlari bilan ishga tushiradi , `package.json` dan oʻqiladi |

O'zgartirilgan fayllar tortishish so'rovining birlashtirish majburiyatidan o'qiladi, birinchi ota-ona birlashmaga qarshi (`git diff --name-only --no-renames HEAD^1 HEAD`): PR asosiy uchining tepasida nima o'zgartiradi, nomni o'zgartirishning ikkala yo'li bilan. Ish hech qanday hodisani SHA deb atamaydi va hech narsa keltirmaydi va agar to‘lov ikki ota-onani birlashtirish bo‘lmasa, u bajarilmaydi.

Sinov faylni yo'l harfi, import (nisbiy yoki `@/` va `@omniroute/open-sse/` taxalluslari orqali) yoki statik katalogi hisoblangan interpolatsiyali shablon (`docs/i18n/${locale}/...` nomlari `docs/i18n`) bo'yicha nomlaydi. Yordamchilarning bir darajasi kuzatiladi: `tests/` yoki `scripts/` ostida sinovdan o'tkazilmagan modul o'zgartirilgan fayl nomini belgilaydi, uni import qiluvchi yoki uning yo'lini nomlaydigan har bir testni o'rnatadi. Tanlov testni o'tkazishda xato qiladi. Bu ishning hech bir toʻplami yigʻilmaydigan fayl (e2e spetsifikatsiyasi, quyi paket testi) ish xulosasida roʻyxatga olinadi va ishga tushmaydi.

Bo'sh tanlov har qanday o'rnatishdan oldin ishni tugatadi. Farqdagi kod bilan ish o'tkazib yuboriladi: birlik, Vitest va integratsiya ishlari har bir sinovdan o'tadi.

Tanlov hali ko'ra olmaydigan narsa va shuning uchun faqat to'plamda ishlaydi:

- ikki yoki undan ortiq yordamchi modullar orqali erishilgan hujjat (yordamchining yordamchisi);
- skript tomonidan o'qilgan hujjat test skript yo'lini harf sifatida nomlamasdan yoki test import qiladigan `src/` yoki `open-sse/` ostidagi modul orqali paydo bo'ladi.

### Tungi ish oqimlari (rejalashtirilgan, maslahat)

Ular cron jadvalida (va `workflow_dispatch`) ishlaydi, hech qachon PRs da emas. Hammasi maslahatchi.

| Ish jarayoni           | Tasdiqlaydi                                                                                                                                                                        | Bloklash     |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | tasodifiy urug ' + yuqori yugurish soni bilan tez tekshirish mulk testlar                                                                                                          | **Maslahat** |
| `nightly-resilience`   | to'p-o'sish darvozasi, xaos xato-in'ektsiya, k6 load/soak                                                                                                                          | **Maslahat** |
| `nightly-llm-security` | promptfoo injection guard (blok rejimi) + garak problari (provayder sirisiz o'tkazib yuborilgan)                                                                                   | **Maslahat** |
| `nightly-schemathesis` | `docs/openapi.yaml` — sirtlari spetsifikatsiyasi buzilishlari / ishlov berilmagan 500s (Fase 8 B.4) yordamida jonli OmniRoute ga qarshi OpenAPI kontraktini xiralashtirish (sxema) | **Maslahat** |
| `nightly-mutation`     | Stryker mutatsion testining tezkor birlik yo'li — bo'yicha omon qolgan mutantlar zaif tasdiqlaydi                                                                                  | **Maslahat** |
| `nightly-compat`       | Qo'llab-quvvatlanadigan `engines.node` diapazonlari bo'ylab tugun mexanizmi moslik matritsasi                                                                                      | **Maslahat** |

Ishlashning asosiy ko'rsatkichlari (uyma, TTFB, qurish vaqti) qayd etiladi, ular yopiq emas: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) ga qarang.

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

Ruxsat berilgan roʻyxatlar (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) hisoblanadi** emas** byudjetlar va ularga tegilmagan. Pass/fail siyosat eshiklari (sirlar, SQL qoidalari, docs/env shartnomasi, i18n pariteti, birlik testlari) o'zgarmadi — qizil test hali ham qizil test.

**Asboblar**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — bir martalik yengillik (`scripts/quality/relax-baselines.mjs`); bir xil eslatma bilan ikki marta yugurishdan bosh tortadi.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — har bir raqamli eshikni CI kabi o‘lchaydi va har bir darvoza uchun qolgan bosh joyini (`scripts/quality/baseline-headroom.mjs`) chop etadi. Tungi `baseline-headroom` ishi jadvalni ish jarayonining xulosasida nashr etadi va JSON/Markdown hisobotini `baseline-headroom-<run_id>` sifatida yuklaydi, 90 kun davomida saqlanadi. Ogohlantirish va tanqidiy qatorlar shlyuzlarning 10% ichida yoki uning ustidagi eshiklarni aniqlaydi. Iste'mol qilinadigan byudjetlar uchun erta ogohlantirish sifatida ushbu hisobotlarni ko'rib chiqing; qoidabuzar darvozaning `_rebaseline_*` yozuvlarini tekshiring. Ish endi doimiy muammo yaratmaydi yoki yangilamaydi; #12149 oldingi hisobot tarixini saqlaydi.

**2026-08-30 dan boshlab yangi kod rejimi (Clean- as-You-Code) —, faqat PR fast-path**

`pull_request` hodisalarida `quality.yml` `--base-ref <PR base SHA>` dan `check:file-size`, `check:complexity-ratchets` va `check:dead-code` ga o'tadi. `check:complexity-ratchets` va `check:dead-code` uchun darvoza HEAD birlashma bazasi bilan taqqoslaydi** PR teggan fayllar bilan cheklangan** (`scripts/check/newCodeMode.mjs`: birlashma-bazasi `git worktree`-da amalga oshiriladi, ESLint/knip u yerda va HEAD da ishga tushiriladi, har bir fayl soni farqlanadi):

- **blokirovka qilish** — PR o'zgartirgan fayllarda cyclomatic/cognitive buzilishlarini yoki o'lik eksportlarni qo'shdi (jurnalda `complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **maslahat** — global jami va muzlatilgan bazaviy. Irsiy drift hech qachon begunoh PR qizartirmaydi; drift ozod yarashuv qayta muzlatilgan va headroom ish tomonidan tomosha.

`check:file-size` asosiy ref dan o‘z shartlari bo‘yicha foydalanadi (`scripts/check/check-file-size.mjs`, #8522): u daraxtdagi har bir manba va sinov faylini tekshiradi, har birining satrlar sonini PR bazasida `git show` bilan o‘qiydi va fayl faqat o‘zining asosiy sathidan (`frozen` / `testFrozen`, yoki asosiy chiziq va `testCap` fayl uchun `cap` / o‘lchamidan tashqarida) o‘tgandagina ishlamay qoladi. Allaqachon bazaga o'rnatilgan fayl, shuning uchun hech qachon begunoh PR ni qizil rangga aylantirmaydi.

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
