# Quality Gates Reference (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Šis dokumentas yra pagrindinis visų „OmniRoute“ CI kokybės vartų informacijos šaltinis.
Jame aprašomi visi vartai, ką jie tikrina, kurioje CI užduotyje jie vykdomi, ar jiems
taikoma reketo bazinė reikšmė, ar sėkmės / nesėkmės politika, ir ar jie blokuoja komponavimą, ar yra tik rekomendaciniai.

Trumpą santrauką ir leidžiamų išimčių sąrašo politiką rasite `AGENTS.md` skiltyje „Quality Gates & Ratchets“.
Kritinį vertinimą, brandos klasifikaciją ir nuo įrankių nepriklausomą
tos pačios sistemos atkūrimo planą rasite
[kokybės vartų vadove](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Vartų inventorizacija ir vykdymo profiliai

### Kandidatų priėmimas

CI ir „Quality Gates“ darbo eigos duoda stabilų sprendimą: `Gate / CI` ir `Gate / Quality`. Jų sudarytoje priėmimo politikoje yra išvardijami visi ankstesni darbai, kaip reikalaujama arba patariama. Reikalingas darbas turi būti sėkmingas: trūkstamų, atšauktų, praleistų, laukiančių ir nežinomų rezultatų negalima nustatyti PASS. Dėl galiojančios tik dokumentų arba tik katalogo klasifikacijos kodo juosta gali būti netaikoma; PR be kodo vietoj to turi `test-doc-pinned` užduotį (sąlyga `pr-without-code`); PR projektas nėra priimtas kandidatas. `hotfix` etiketė neatsisako įrodymų.

Abi darbo eigos apima PRs į main/release šakas, stumia į `main`, rankinio išsiuntimo ir sujungimo grupės įvykius. Stumti, išsiųsti ir sujungti grupę paleiskite visą pasirinkimą. Paspaudimai į `release/**` jų nepaleidžia (2026-10-18): kiekvienas pakeitimas jau paleido matricą savo PR, o sujungtas derinys yra Release-Green darbas (`docs/ops/RUNNER_BOX.md` → Hosted lane). Šakės ir sujungimo grupės naudoja priglobtus bėgikus darbams, kurie kitu atveju pasirenka savarankiškai priglobtus bėgikus; Prieš išleidžiant turi būti patikrintas pakankamas prieglobos pajėgumas.

Įprastas PR vykdo greitą pasirinkimą. Priėmimo politikos `full-code` juostos (paketo artefaktas, Electron dūmai, Bun SQLite, ekosistemos ir protokolo klientai) veikia tik sujungimo eilės juodraštyje arba per visą paleidimą: `gh workflow run ci.yml --ref <branch>`. Integravimo rinkinys (`test-integration`, dvi skeveldros) paliko šias juostas 2026-11-28 ir veikia su kiekvienu paruoštu kodu PR: nors jis veikė tik visose eilėse, PR, kuris sulaužė integracijos testą, buvo žalias, o partijoje raudonas.

Naršyklė E2E (`test-e2e`, devynios skeveldros, sąlyga `e2e-surface`) paliko juos 2026-11-29 dėl tos pačios priežasties: #21442 pakeitė prietaisų skydelio modalą, praleido E2E savo CI ir nepavyko pateikti specifikacijos omni-queue partijoje. Visą paleidimą ji vis tiek paleidžia kiekvienam skirtumui su kodu, kuris nėra skirtas tik bandymams. Paruoštas PR jį paleidžia, o `Gate / CI` to reikalauja, kai skirtumas paliečia E2E paviršių; kiti PRs praleisti. Paviršius yra vienas klasifikatoriaus išvestis, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), nuskaitomas ir darbo `if`, ir priėmimo sąlygos. Nuskaitoma, ką PR keičia pagrindinio patarimo viršuje: sujungimo failai atlieka paleidimo patikrinimus, palyginti su pirmuoju pirminiu (`scripts/quality/pr-merge-files.mjs`, perduodami su `--e2e-surface-from`). Kitos vėliavėlės skaito `base.sha..head.sha`, o PR už jo pagrindo tas skirtumas taip pat išvardija, atvirkščiai, ką bazė pasikeitė nuo šakos taško (#21344, 103 įsipareigojimai už: 333 failai prieš 8). Kai nepavyksta nuskaityti sujungimo įsipareigojimų sąrašo, `e2eSurface` yra `true`. Paviršius:

- sąsaja: `ui` pakeitimo domenas (`src/app/(dashboard)/**` ir `src/shared/components/**`), likusi `src/app/**` dalis be `src/app/api/**` ir be maršruto tvarkyklių (puslapiai už prietaisų skydelio, maketai, `globals.css`, klaidų puslapiai) ir tiekėjo rinkinys `packages/ui-kit/**`, kiekvienu atveju be jų testų ir dokumentų;
- the entries every page goes through: `src/proxy.ts` and `src/server/authz/**` (the authz pipeline decides access to every page, the way to `/login` included), `next.config.*`, `postcss.config.*`, `package-lock.json` (a bump of `next`, `react` or `@playwright/test` changes the app or the suite's own runner), `src/i18n/request.ts` and `src/i18n/routeNamespaces.generated.json`, without their tests and documents;
- paties rinkinio failai: `tests/e2e/**` be ten esančių `*.test.*` failų (`ecosystem`, `protocol-clients` ir `system-failover` priklauso kitoms užduotims; Playwright `testMatch` yra `**/*.spec.ts`, todėl svarbios specifikacijos ir šalia jų esantys moduliai, kuriuos jie importuoja), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` `scripts/dev/run-next-playwright.mjs` (serveris ir Playwright ).

Tyčia paliktas, todėl toks PR vis tiek pirmiausia atitinka E2E specifikacijas visose eilėse:

- Vien `package.json` : jo scenarijai dažnai keičiasi ir nekeičia programos (priklausomybės smūgis taip pat keičia `package-lock.json`, kuris yra svarbus);
- `public/**`: statiniai failai, kuriuos serveris aptarnauja tokius, kokie jie yra;
- `src/i18n/messages/**`: tik katalogui skirtas skirtumas nėra kodas, todėl E2E užduočiai reikalinga versija jam neveikia, o vertimo banga priklauso leidimui;
- bendrinami kabliukai ir saugyklos už tų kelių: joks kelio priešdėlis jų neapriboja be importo grafiko;
- backend kodas: `src/app/api/**` ir kiekviena kito maršruto tvarkytoja (`route.ts`, `.tsx`, `.js`, `.mjs`) kitur pagal `src/app/**`, pvz., `src/app/a2a/route.ts` ir `src/app/healthz/route.ts`. `src/app/(dashboard)/**` tvarkytojas lieka `ui` domene.

PRs kurie yra skolingi devyniems skeveldams prieš `Gate / CI` nuo šios sąlygos, be to, paviršiuje yra PRs :

- išleidimas PR į `main`, kai jis palieka juodraštį: jo sujungimo įsipareigojimas vykdo visą ciklą;
- sinchronizavimo atgalinis PRs (`main` į kitą `release/vX.Y.Z`), kurį sujungus gaunamas sąsajos failas arba vienas iš aukščiau pateiktų įrašų;
- robotas PR iš `chore/derived-refresh`, kai jis pasikeičia `config/quality/e2e-timings.json`.

Kiekviename JSON kvite nurodomas patikrintas SHA, darbo eigos vykdymas ir bandymas. CLI atmeta checkout/event SHA neatitikimą. Darbo eigos testai susieja politikos narystę su verdikto darbo `needs` sąrašu, todėl nauja arba pašalinta juosta negali tyliai išnykti. Kvitai apima jų pačių darbo eigą, o ne paskelbimą, diegimą ar esamo patariamojo skaitytuvo vidines dalis. Abiejų čekių pavadinimų aktyvinimas šakos taisyklėse yra atskiras administracinis pakeitimas; šių darbų pridėjimas neapsaugo filialo.

### Sujungti eilę

> **2026-11-19: sujungimo eilė panaikinta** (savininko sprendimas). `.mergify.yml` nebeapibrėžia eilės ir atmeta sujungimo komandas, kurios sujungia arba perrašo ištraukimo užklausą. Leidimas PRs yra sujungiamas rankomis pagal saugyklos taisyklių rinkinį „Reikalauti žaliųjų vartų aktyviam leidimui“ (`Gate / CI` + `Gate / Quality`), kol visa eilė paleidžiama tiesioginiu režimu, o po to per visą eilę ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Toliau aprašytos sujungimo juodraščių darbo eigos tvarkymas vis dar yra `ci.yml` ir `quality.yml`, bet joks sujungimo juodraštis nebeatidaromas.

`queue` etiketė siunčia PR į sujungimo eilę (`.mergify.yml`). Sujungimas atidaro PR juodraštį `mergify/merge-queue/` šakoje, CI ten paleidžia visą pasirinkimą, o pradinis PR sujungiamas, kai praeina `Gate / CI`, `Gate / Quality` ir `Merge integrity (changelog + generated skills)`.

Nutraukus eilę, stūmimas ne visada papildo PR. Komentuokite `@mergifyio queue`.

### PR title/body redaguoja ir nukreipia iš naujo

`ci.yml`, `quality.yml` ir `api-route-typecheck.yml` klausosi `pull_request` `edited` įvykio, kurį GitHub siunčia dėl dviejų skirtingų dalykų:

- **Bazinis pakeitimas** (pakartotinis taikinys, kaip ir kiekvieno atleidimo-užšaldymo metu). Renginys neša `changes.base`. Vykdant naudojama bendrinama lygiagretumo grupė, todėl atšaukiamas pasenęs vykdymas senoje bazėje. Kaip ir `synchronize`, jis išbando GitHub bandomąjį PR sujungimą, tačiau pakartotinis taikymas ne visada atkuria tą sujungimą: atleidus-užšaldžius GitHub išlaiko jaunesnę nei 12 valandų, o paleidimas vėl išbando seną bazę. `scripts/release/rehome-open-prs.mjs` laukia tų 12 valandų, o jo `--recheck` išvardija PRs, kurio CI paskutinį kartą veikė senoje bazėje. Taisyklė yra `scripts/release/lib/test-merge.mjs`.
- **Pavadinimo arba turinio redagavimas** (`changes.title` arba `changes.body`, ne `changes.base`). Botai pateikia keletą užklausų: Mergify įrašo eilės suvestinę į juodraščius, CodeRabbit – suvestinę, o Blacksmith programa – poraštę. Toks paleidimas turi savo lygiagrečių grupę (`-metadata-edit-<run_id>`), todėl jis negali atšaukti tikrojo paleidimo ta pačia galva ir praleidžiamas kiekvienas darbas, įskaitant `Merge integrity`. Bėgimas baigiasi `skipped`.

`edited` įvykis, neįvardijantis nė vieno pakeitimo, paleidžia viską.

Du tikrinimai, kurie skaito tekstą, vėl paleidžiami ant pavadinimo arba teksto redagavimo, naudojant nedidelę atskirą darbo eigą, `pr-metadata-checks.yml` (patikrinkite `PR metadata checks`): `check-ai-attribution.mjs` ant pavadinimo ir turinio ir `check-pr-evidence.mjs` ant teksto. Jis praleidžia juodraščius ir uždaras ištraukimo užklausas. Jokia šakos taisyklė ar eilė to nereikalauja ir tai nekeičia `Gate / CI` verdikto: traukimo užklausą, kuri yra raudona dėl jos turinio, vis tiek reikia stumti po redagavimo.

Praleistas darbas įvardijamas pagal neįvertintą `name:` išraišką, todėl kiekvienas darbas, kurio čekį vartotojas perskaito pagal pavadinimą (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`), turi išraiškos pavadinimą. Tada praleista redagavimo užduotis niekada negauna reikiamo pavadinimo, o tikroji vykdymo patikra lieka naujausiu šakos taisyklių pavadinimu „Sujungti“ ir „omni-queue“. Praleistas čekis su reikiamu pavadinimu būtų skaitomas kaip perduotas filialo taisyklėms ir kaip nepavykęs sujungti, dėl kurio #18961 buvo įrašytas į eilę (2026-11-04). omni-queue neleidžia paleidimui, kuris baigė `skipped` pakeisti tikrus tos galvos paleidimus ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Sutartį tvirtina `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` ir `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Priėmimo reduktoriuje išliko įrodymai

`scripts/quality/validate-release-acceptance.mjs` sumažina pateiktą planą ir jo apraiškas; jame nenustatyta, kad planas apima visą išleidimo vamzdyną. Jos ataskaitose aiškiai nustatytas `releaseAcceptance: false`, net kai tas planas yra `VERIFIED`. `release-acceptance.yml` darbo eigoje vis dar naudojami šešėliniai įrenginiai, o ne tikri kūrimo, paketo, įkrovos ar reklamos kvitai.

CLI reikalauja, kad `--evidence-root` patikrintų išsaugotus įrodymus. Failai išsprendžiami kaip `<evidence-root>/<artifact_id>/<member>` ir maišos kaip SHA-256. PASS įrašas be įrodymų, trūkstamas arba pakeistas failas, nesaugus kelias arba simbolinė nuoroda neleidžia patikrinti. Trūkstami failai nėra lygiaverčiai tuščiiems sėkmingiems žurnalams. Esami SHA/run/attempt patikrinimai išlieka nepriklausomi: sutampantys baitai negali išgelbėti pasenusio kvito. Failo vientisumas nėra vykdymo autentiškumo ar artefakto reklamavimo įrodymas.

### Statinio nuskaitymo inventorius

Versijų npm-alias inventorius ir statinio nuskaitymo narystė veikia `config/quality/gate-manifest.json`. Paleiskite `npm run check:gate-manifest`, kad patikrintumėte scenarijų pavadinimus ir tikslias komandas prieš `package.json`; papildymai, pašalinimai ir komandų perkėlimas nesugeba atlikti vietinio užkabinimo ir keitimo-klasifikavimo užduočių CI. Pseudonimas nėra darbo eigos užduotis, matricos egzempliorius ar bandomasis atvejis: šie skaičiai neturi būti pateikiami kaip keičiami.

Naudokite `npm run quality:scan -- --list` arba `npm run quality:scan:fast -- --list`, kad patikrintumėte pasirinktus slapyvardžius jų nevykdydami. Vykdytojas iškviečia npm įėjimo tašką, todėl jo vykdymo laikas (įskaitant Bun jei sukonfigūruotas) išsaugomas. Apraše įrašomi slapyvardžiai už tų profilių ribų, kaip atskirai iškviesti, o priežiūros komandos draudžiamos tik skaitomuose nuskaitymo profiliuose.

Šie profiliai apima tik statinį nuskaitymą. Jie nesertifikuoja gaminio bandymų, aprėpties, pakuotės, išorinių patikrinimų ar kandidato visiško išleidimo priėmimo. Darbo eigos priėmimui naudojami susieti `config/quality/admission-policy.json` ir `scripts/quality/admission-verdict.mjs`. Išleidimo ir stebėtojo profiliai lieka atskiri; savarankiškai patikrinti jų taikomus čekius ir kvitus. Visos stebėtojo statinės komandos yra deklaruojamos `config/quality/release-green-static-profile.json`, įskaitant `audit:deps`, mutacijų testo pasirinkimą ir vertimo patikrinimus. Įkroviklis patvirtina npm komandas pagal package.json ir modeliuojamas CI/Quality deklaracijas; jis atmeta dreifą, užuot vykdydamas apvalkalo žetonus kaip argumentus. Reikalinga skaitytuvo SKIP/INCOMPLETE išvestis negali nustatyti PASS. Profilis įrašo išorinius išskyrimus ir nepakeičia priglobtos aprėpties, bandymų matricų, paketo ar diegimo įrodymų. Žemiau pateiktas prozos inventorius yra nuoroda, o ne įrodymas, kad vartai iš tikrųjų bėgo.

Scenarijai gyvena pagal `scripts/check/` (politikos vartai) ir `scripts/quality/` (reketo variklį). CI tiesos šaltinis yra `.github/workflows/ci.yml`.

### Atleiskite PR greitąjį kelią (`quality.yml`)

`.github/workflows/quality.yml` papildo CI main/release PRs, stumia į `main`, siunčia ir sujungia grupes. PRs naudokite pagal kelią filtruotus greitus patikrinimus. Buvo pašalintas visam laikui išjungtas dublikatas; tikrieji build/package/boot patikrinimai lieka CI. Vieneto komplektas ir vitest veikia tik CI (`Unit Tests (N/16)` ir `Vitest`).

| Darbas                                           | Taikymo sritis                                                                                                                              | Blokavimas              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs ir docs-all                                                                                                    | Taip                    |
| `Fast Quality Gates`                             | Kodas PRs; statinis patikrinimas, ar nėra ci.yml užduočių, naujo kodo reketai, TS7 reketas, pamiršti brolių ir seserų testai (patariamasis) | Taip                    |
| `Impacted unit tests (TIA shadow)`               | Kodas PRs; įrenginys išbando pokyčių poveikį kaip #8084 (už `Gate / Quality` ribų) įrodymą                                                  | Nr                      |
| `Merge integrity (changelog + generated skills)` | Ne skersvėjis PRs; pakeitimų žurnalas ir sugeneruotas įgūdžių sinchronizavimas                                                              | Taip, įskaitant šakutes |

#### Pamirštų brolių ir seserų bandymų ataskaita

`npm run check:forgotten-sibling-tests` veikia kaip patariamasis `Fast Quality Gates` veiksmas ir pakartotinai naudoja importavimo sprendiklį už bandymo poveikio žemėlapio. Kiekvienam pakeistam gamybos moduliui jis praneša apie deterministines `changed module/symbol -> static consumer -> candidate sibling test` grandines, kai kandidato testo nėra ištraukimo užklausos skirtume. Žymėjimo suvestinė ir JSON rezultatas išsaugomi kaip `forgotten-sibling-tests` darbo eigos artefaktas kalibravimui prieš bet kokį blokavimo išleidimą.

Barrelinis reeksportas ir dinaminis importas yra tik skiriamosios gebos diagnostika; jie niekada nesukuria blokuojančio radinio. Apžvelgtos išimtys gyvena `config/quality/forgotten-sibling-allowlist.json`. Kiekvienas įrašas turi įvardyti vartotojo ir kandidato testą, pateikti konkretų pagrindimą ir susieti GitHub problemą arba užklausą. Netinkamai suformuotus įrašus nepavyko uždaryti. Išimtys negali nuslopinti ištrinto kandidato testo arba skirtumo, kuris prideda `.skip`/`.todo`; tvirtinimo susilpnėjimas ir kitas maskavimas lieka nepriklausomai blokuojantiems `check:test-masking` vartams.

### Darbas: `lint`

Vykdoma kodo pakeitimams leidžiamuose PRs į `main` arba `release/**`. Blokai susijungia sugedus.

| Scenarijus (`npm run ...`)        | Patvirtina                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Blokavimas                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `check:node-runtime`              | Node.js versija yra palaikomo diapazono ribose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Taip                                        |
| `check:cycles`                    | Žiedinis importavimas visame `src/` + `open-sse/` (pagrįstas AST, išspręstas tsconfig `paths` ). Bare išeina iš 1, kai egzistuoja koks nors ciklas (nebuvimas uždarytas nuo #15281) ir pateikia SCCs sąrašą. `check:cycles:ratchet` (kas veikia CI ) blokuoja, kai skaičius viršija `metrics.cycles` lubas `quality-baseline.json` — šiuo metu yra 14, `direction: down`, todėl jis gali tik kristi (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Taip (reketas)                              |
| `check:boundary`                  | `open-sse → src` susiejimas: unikalus failas į failą importuojamas iš variklio į programą (`scripts/quality/measure-boundary.mjs`; kraštų sąrašas yra v4 core/module-split taisymo atsilikimas). Bare = patariamoji ataskaita (ta pati kaip `quality:boundary`). `check:boundary:ratchet` (kas veikia CI, taip pat `quality.yml` greitųjų vartų reketo kilpoje) blokuoja, kai skaičius viršija `metrics.boundaryOpenSseToSrc` lubas `quality-baseline.json` — pasėtoje išmatuotame 771, `direction: down`; `--update` jį tik sumažina; bazinis santykinis PRs (`--base-ref`, žr. toliau)                                                                                                                                                                                                                                                                                                                                                                                       | Taip (reketas)                              |
| `check:route-validation:t06`      | Zod schemos pateikiamos visuose maršrutuose (6 pakopos politika)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Taip                                        |
| `check:any-budget:t11`            | `@ts-expect-error // any` skaičius neviršija biudžeto (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip                                        |
| `check:provider-consistency`      | Kiekvienas `providers.ts` teikėjas turi atitinkamą įrašą `providerRegistry.ts` (ir atvirkščiai, leidžiamųjų sąraše)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Taip                                        |
| `check:model-lifecycle`           | Trys rankomis prižiūrimos maršruto lentelės išlieka suderintos su užregistruoto gyvavimo ciklo momentine nuotrauka (#11503): `FITNESS_TABLE` (`taskFitness.ts`) neįvertina pašalinto ID, kurį `REGISTRY` galėtų nukreipti; kiekvienas `BUILT_IN_ALIASES` taikinys yra `REGISTRY` ir jo nėra išjungto ID momentiniame vaizde; kiekvienas išjungtas ID, vis dar esantis `REGISTRY`, yra persiunčiamas arba įtraukiamas į `allowedRetiredInCatalog`; ir toje momentinėje nuotraukoje neatrodo, kad `DEFAULT_DEGRADATION_MAP` šaltinis ar taikinys būtų pašalintas. Tai neįrodo, kad modelį šiuo metu aptarnauja tiesioginis srautas. — neprisijungus lyginama su `config/quality/model-lifecycle.json`, atnaujinta ranka naudojant `npm run quality:refresh-model-lifecycle` (tinklas; neprijungtas prie CI). `allowedRetiredInCatalog` yra sudegęs reketas: pridėkite įrašą tik su stebėjimo problema.                                                                           | Taip                                        |
| `check:fetch-targets`             | Kiekvienas `fetch("/api/...")` kliento pusės `src/` yra tikras `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Taip                                        |
| `check:deps`                      | Visi `npm install` -able deps kiekviename `package.json` atpirkimo sandoryje yra `dependency-allowlist.json`; pažymėtos naujos atsegtos arba sulenktos pakuotės                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Taip                                        |
| `audit:deps`                      | npm visų penkių nepriklausomų užrakinimo failų (root, Electron, OpenCode papildinių v1/v2 ir teikėjo) auditas. Aukšti ir kritiški patarimai blokuoja ištraukimo užklausą, kuri pakeičia tų šaknų `package.json` arba `package-lock.json`, ir kiekvieną ne PR paleidimą (naktinis Release-Green atidaromas raudonai); kitos ištraukimo užklausos gauna įspėjimą. Peržiūrėtos, baigiančios galioti `config/quality/dependency-audit-exceptions.json` išimtys (bendrinama su `check:vuln-ratchet`) gali apimti išvardytus, nekritinius tik devėjo paketo patarimus; žr. toliau esantį skyrių „Priklausomybės įspėjamosios išimtys“. Trūksta arba nepavyko audito yra INCOMPLETE ir blokas. Užrakinimo maišos ir ataskaitos išsaugomos pagal taikymo sritį.                                                                                                                                                                                                                        | Taip                                        |
| `check:lockfile`                  | Kiekvieno stebimo `package-lock.json` (root, Electron ir OpenCode paketų) vientisumas — https registras, vientisumo maišos, adresai, atitinkantys paketo pavadinimą, nėra pagrindinio kompiuterio nepaisymo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Taip                                        |
| `check:licenses`                  | SPDX licencijų leidimų sąrašas gamybos priklausomybėms                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Taip                                        |
| `check:tracked-artifacts`         | Nėra kūrimo artefaktų / priskirtų `node_modules` simbolių nuorodų (taip pat veikia naudojant „Husky“ išankstinį patvirtinimą; išankstinis stūmimas yra sąmoningai lengvas — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Taip                                        |
| `check:ai-attribution`            | Nėra AI/bot `Co-Authored-By` anonso ar dirbtinio intelekto kartos poraštės PR įsipareigojimuose, pavadinimo ar teksto — griežta taisyklė #16 ( `quality.yml` greitųjų vartų kilpoje PR→ `release/**` — nuskaito įvykio naudingąją apkrovą, no-op off PRs — ir PR-`main` `ci.yml` pat husky → `commit-msg` #14436;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Taip (kai taikoma)                          |
| `check:vitest-exclusions`         | Kiekvienas Vitest išskyrimas nurodo stebėjimo problemą ir rodomas `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Taip                                        |
| `check:file-size`                 | Šaltinio failai (`.ts`/`.tsx` `src/`, `open-sse/`, `electron/`, `bin/`) lieka `cap`, o bandomieji failai (`*.test.ts(x)`) - `testCap`; `file-size-baseline.json` (`frozen` / `testFrozen`) užšaldyti failai neturi viršyti įrašyto dydžio                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Taip                                        |
| `check:error-helper`              | Atsakymai į klaidas executors/handlers naudoja `buildErrorBody()` / `sanitizeErrorMessage()` (kieta taisyklė #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Taip                                        |
| `check:migration-numbering`       | Perkėlimo failų pavadinimai: senoji `001`–`241` serija yra užšaldyta, o nauji failai yra `YYYYMMDDHHMMSS_<description>.sql`. Prieš PR bazę jis atmeta pašalintą perkėlimą, pervadintą be suderinamumo įrašo ir netvarkingą arba redaguotą, kurio galutinė schema nekeičiama. Taip pat veikia „husky“ išankstinio patvirtinimo kabliu, kai įvykdymo metu failas yra `src/lib/db/migrations/` (tik pavadinimai, kopijos ir fiksuotos serijos; palyginimas su baze lieka CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Taip                                        |
| `check:public-creds`              | Jokių pažodinių OAuth `client_id`/`client_secret` arba „Firebase“ žiniatinklio raktų už `publicCreds.ts` ribų (kieta taisyklė #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Taip                                        |
| `check:db-rules`                  | Nėra neapdorotų SQL išorinių `src/lib/db/` modulių; be statinės importo iš `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Taip                                        |
| `check:known-symbols`             | Teikėjų vykdytojai, maršruto strategijos ir vertėjai, registruoti jų išsiuntimo lentelėse, atitinka failus diske — be našlaičių ar nedeklaruotų simbolių                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Taip                                        |
| `check:route-guard-membership`    | Kiekvienas maršrutas, sukuriantis antrinį procesą, klasifikuojamas pagal `isLocalOnlyPath()` (kietosios taisyklės #15/#17).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Taip                                        |
| `check:test-discovery`            | Kiekvieną `*.test.ts` / `*.spec.ts` failą atpirkimo sandoryje renka bent vienas bandomasis vykdytojas (reketas: našlaičių sąrašas `test-discovery-baseline.json` gali tik susitraukti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Taip                                        |
| `check:test-tla-order`            | Joks `node:test` failas, esantis `tests/unit`, neužregistruoja testo, pasiekia aukščiausio lygio `await`, tada registruoja daugiau (#18045; reketas: `test-tla-order-allowlist.json` gali tik susitraukti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Taip                                        |
| `check:agent-skills-sync`         | Sugeneruoti agento įgūdžių artefaktai atitinka jų šaltinio katalogą (nėra dreifo). Išleidimo režimas tikrina kiekvieną įgūdį; funkcija PR (`pr` režimas) tikrina tik tuos įgūdžius, kurių sugeneruotą tekstą ji redaguoja — žr. [Sugeneruotus failus ir išvestas bazines linijas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Taip (kai taikoma)                          |
| `check:provider-asset-provenance` | Teikėjas logos/assets turi įrašytą kilmės įrašą                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Taip                                        |
| `lint:json`                       | JSON konfigūracijos failai išanalizuoja ir atitinka repo lint taisykles                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip                                        |
| `typecheck:core`                  | TypeScript kompiliacija be klaidų (tik patariamieji įspėjimai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Taip                                        |
| `typecheck:noimplicit:core`       | Griežtas `noImplicitAny` — žvelgiantis į ateitį; daugeliui jau esamų skambučių svetainių vis dar reikia komentarų                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **Patariamoji** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` taikoma `src/app/(dashboard)/**` (#7033) — `typecheck:core` kuruojamame 27 failų leidimų sąraše nėra jokios informacijos suvestinės TSX, o `next build` taip pat niekada jo netikrina (`next.config.mjs` nustato `ignoreBuildErrors: true`), todėl našlaičių identifikatorių regresijos ten buvo (#6625) /#6909 CI. Skirtumas nuo fiksuoto per-file/per-TS-code skaičiaus bazinės linijos (`config/quality/dashboard-typecheck-baseline.json`, toks pats pasenusio vykdymo modelis kaip `check:known-symbols`) — tik NEW klaidos, viršijančios bazinį skaičių, neatitinka vartų; suaktyvinkite `--update` kai ištaisysite esamą klaidą.                                                                                                                                                                                                                                                                                                                                  | Taip                                        |
| `check:build-typecheck`           | Visos programos gamybos tipo patikra per `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), paviršiaus `typecheck:core` 27 failų leidžiamųjų sąrašo ir prietaisų skydelio vartų neapima. Skiriasi prieš `config/quality/build-typecheck-baseline.json`; naujas arba padidintas per (failas, kodas) skaičius nepavyksta, mažesnis skaičius prašo reketuoti. `--update` atsisako, kol paleidime yra nauja arba padidinta pora, nebent `--force-regressions` būtų išlaikytas, ir atsisako naujai nutildyto failo, nebent `--force-nocheck` būtų išlaikytas, todėl bazinės linijos išplėtimas, kad būtų žalia, ir nuolatinės tylos suteikimas yra du atskiri sąmoningi veiksmai. Atmetamas plikas `--force`. Taip pat nuskaito `@ts-nocheck` kūrimo sritį, palyginti su `config/quality/ts-nocheck-baseline.json`, nes failas, kuriame jis naudojamas, visai nepraneša apie diagnostiką ir kitu atveju būtų nematomas visiems vartams. | Taip                                        |

#### Dvi tipo tikrinimo programos atsako skirtingai

`typecheck:core` ir `check:build-typecheck` kompiliuoja skirtingas programas pagal skirtingas parinktis, o tas pats failas gali būti švarus viename ir pilnas klaidų kitame.

`tsconfig.build.json` nustato `"strict": false`, todėl `noImplicitAny` išjungtas. Pagrindinė konfigūracija sudaro kuruojamą 27 failų leistinų sąrašą su griežtesnėmis parinktimis ir seka kiekvieno įrašo importavimo grafiką, todėl failai, kurie niekada nerodomi kūrimo programoje, vis tiek yra ten tikrinami.

Sprendžiant, ar failas įvestas, svarbios pasekmės:** nulinė diagnostika pagal `check:build-typecheck` nereiškia nulio** . Pašalinus `@ts-nocheck` iš 26 failų, 23 iš jų buvo švarūs kūrimo programoje; šešiolika iš jų pateikė apie 120 numanomų klaidų – bet kokių griežtų klaidų. Patikrinkite abu prieš iškviesdami failą švarų.

### Darbas: `quality-gate`

Veikia po `lint` (nuskaito pūkelių darbo ESLint ataskaitą), lygiagrečiai su vieneto skeveldrų ir `test-coverage`: jis nelaukia aprėpties. Blokai susijungia sugedus.

| Scenarijus                   | Patvirtina                                                                                                                                                                             | Blokavimas          |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `quality:collect`            | Išskiria `quality-metrics.json` (ESLint warning/error skaičiuojama iš pūkelių darbo ataskaitos, OpenAPI ir i18n UI aprėpties; šioje užduotyje aprėpties ataskaitos nėra)               | Taip (prieš reketą) |
| `quality:ratchet`            | Kiekviena `quality-baseline.json` metrika, išskyrus `coverage.*` nebuvo regresuota (`--allow-missing --except coverage.`; ESLint įspėjimai ≤ bazinė linija)                            | Taip                |
| `check:duplication`          | Kodo dubliavimas (jscpd@4) neviršija pradinės linijos `quality-baseline.json`                                                                                                          | Taip                |
| `check:complexity`           | Failo lygio ciklomatinis sudėtingumas neviršija ribos (pagrindinis ESLint `complexity` + `max-lines-per-function`)                                                                     | Taip                |
| `check:cognitive-complexity` | Kognityvinio sudėtingumo reketas (`eslint-plugin-sonarjs`) — atskiras ESLint leidimas; CI veikia abu sujungti kaip vienas `check:complexity-ratchets` veiksmas                         | Taip                |
| `check:dead-code`            | Nepanaudotų eksporto / failų reketas (knip) nesikeičia, palyginti su pradine linija                                                                                                    | Taip                |
| `check:compression-budget`   | Suspaudimo etalono biudžeto — vienam varikliui skirto žetono taupymo ribos neturi regresuoti                                                                                           | Taip                |
| `check:type-coverage`        | Procentinio tipo reketas (`type-coverage`) neregresuoja; daugiausia apima `typecheck:noimplicit:core`                                                                                  | Taip                |
| `check:codeql-ratchet`       | Atviro CodeQL įspėjimų skaičius negrįžta (skaitomas per `gh api`; grakštus praleidimas be prieigos rakto) — atnaujinimo kadencija ir rankinis paleidiklis: žr. „CodeQL ratchet“ žemiau | Taip                |
| `check:type-scale-ratchet`   | Rinkinio tipo skalė: dydžiai iki 12 px ir `font-bold` `src/` mažėja (`typeScaleSubFloorSizes`, `typeScaleFontBold`); taip pat išankstinio įsipareigojimo kabliu                        | Taip                |

#### Aprėpties reketas veikia `test-coverage`

`quality-baseline.json` `coverage.*` metrika nėra vertinama `quality-gate`. `test-coverage` užduotis („Aprėptis“) įvertina juos pati, iškart po veiksmo, kuriuo sukuriama sujungta ataskaita (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` išsaugo metriką, kurios pavadinimas prasideda priešdėliu, `--except <prefix>` išlaiko kiekvieną kitą metriką (`scripts/quality/lib/metric-filter.mjs`). Naudodamas `--only coverage.` kolektorius skaito aprėpties santrauką ir nieko daugiau: jokio ESLint vaikščiojimo ir pūkelių artefakto, todėl `test-coverage` nepriklauso nuo `lint`.
- `test-coverage` vykdymas yra griežtas: jis neturi `--allow-missing`, todėl pradinės linijos `coverage.*` metrika, kurios ataskaitoje nėra, nepavyksta. Filtras, kuris nepasirenka jokios pagrindinės metrikos (rašybos klaida priešdėlyje), išeina iš 2, o ne perduoda nulinę metriką.
- Kiekviena bazinės linijos metrika vertinama tiksliai pagal vieną iš dviejų darbų; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` nuskaito bazinę liniją ir `ci.yml` ir nepavyksta, kai dvi dalys sutampa arba nepalieka metrikos.

Kodėl išsiskyrė: `quality-gate` laukdavo, kol `test-coverage` tik perskaitytų aprėpties santrauką, dėl kurios visas darbas atsidūrė CI kritinio kelio pabaigoje, o jo `--allow-missing` nebuvusią aprėpties ataskaitą pavertė praleistu aprėpties reketu. Deterministiniai reketai dabar paleidžia viską, kas atsitiktų su įrenginio skeveldromis arba aprėpties užduotimi. Aprėpties regresija nepavyksta atlikti `test-coverage` (pažymėkite "Aprėptis"), o ne "Kokybės reketas".

#### Vieneto aprėptis: sujungta už skeveldrą

Kiekviena `test-unit` skeveldra sujungia savo neapdorotą V8 aprėptį, o `test-coverage` sujungia 16 rezultatų į ataskaitą, kuri nusprendžia. Kiekviename įvykyje (patraukimo užklausa, stūmimas, kandidatas į visas eiles, `merge_group`, išsiuntimas):

- kiekviena skeveldra paleidžia rinkinį su neapdorota V8 aprėptimi, užsandarina jį (`prepare-v8-coverage.mjs pack`), sulenkia uždarytą artefaktą į vieną dalinį agregatą (`prepare-v8-coverage.mjs merge-shard`, naudojant `prepare` priėmimą, patvirtinimą ir lankstymą) ir įkelia jį kaip `coverage-partial-<attempt>-<shard>`. Dalyje pateikiamas užantspauduotas neapdorotas manifestas, iš kurio jis buvo sulankstytas (`pack-manifest.json`, baitas už baitą). Žalia skeveldra nieko daugiau neįkelia; raudona skeveldra vis tiek įkelia neapdorotus failus kaip `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` pasirenka kiekvienos skeveldros gamintoją su `select-v8-coverage.mjs <receipt> 16 partial` (paskutinis skeveldros bandymas, sėkmingas, atlikti pakavimo, sujungimo ir įkėlimo veiksmai: taisykle, kurios laikytasi neapdorotų artefaktų pagal savo gavimo politiką `v8-shard-partial-provenance-v1`), atsisiunčia tas 16 dalių pagal artefakto ID, sulenkia jas (`prepare-v8-coverage.mjs combine`) ir pateikia aukščiau esančią viršelį ir pateikia c8.

Uždaryti nepavyksta. `combine` sustabdo užduotį prieš paleidžiant c8, kai trūksta dalies, yra bandoma dar kartą, vykdoma ar kandidatuojama, buvo pakeista (supakuota arba neapdorota maiša), yra neapdorotas artefaktas pagal dalies pavadinimą, nėra pasirinktas kvite, buvo sujungtas pagal kitą patikros šaknį nei kiti arba nurodo neapdorotas įvestis, baitus ar kandidatinius šaltinius, išskyrus užplombuotą manifestą. `prepare` ir `merge-shard` atsisako dalinio elemento neapdoroto artefakto pavadinimu, o kiekviena numatoma skeveldra turi turėti instrumentinį aprėptį. Patikrinimas pagal užantspauduotą manifestą yra deklaratyvus: jis įrodo, kad dalis ir jame esantis manifestas sutampa, o ne tai, kad dalis buvo sulankstyta iš tų neapdorotų failų, todėl dalis suklastota ir vėl užantspauduota su atitinkančiu manifestu, kaip ir anksčiau buvo suklastotas neapdorotas artefaktas. `tests/unit/build/v8-shard-partials.test.mjs` ir `tests/unit/build/v8-partial-selection.test.mjs` prismeigia atsisakymus; `tests/unit/build/ci-coverage-per-shard.test.mjs` prisega darbo eigą ir atlieka jos veiksmus iki galo.

Matuojant realiais važiavimais (46251359087 ir 46277472990): dalis sveria 25–29 MB, o neapdorotas skeveldros artefaktas svėrė 2,6–2,8 GB. Skeveldra veikia 40–70 s ilgiau: `merge-shard` užtrunka 55–90 s, o neapdorotas įkėlimas, kurį jis pakeičia, užtruko 15–26 s. Lėčiausias skeveldras, išmatuotas su sujungimu viduje, užtruko 27,8 minutės, maždaug 7 minutės žemiau `test-unit` ribos 35 (kiekviename įvykyje). Sujungimo veiksmas turi dvi viršutines ribas, todėl pakabintas sujungimas nepavyksta, o skeveldra vis dar išsaugo neapdorotus failus: komanda vykdoma pagal `timeout --kill-after=30s 300` užduoties apvalkale, o 6 minučių `timeout-minutes` veiksmas lieka kaip bėgiko agento stabdys. Vien agento lubos nesudegė, kai pakibo kandidato b156 3 skeveldra (darbas 142010779551, atšauktas pasibaigus darbo limitui po 30 minučių). Jo krūva yra 2048 MB vienam V8 izoliatui: pagrindinis siūlas ir iki 4 patvirtinimo gijų lieka bėgiko 16 GB viduje, kur kiekvienas 8192 MB leido 40 GB. Laikas grįžta `test-coverage`: nebeatsisiunčia neapdorotų artefaktų (126–259 s; 211 MB dalinių dalių, o ne 21,8 GB), nebeatlaisvina bėgiko disko pirmiausia (52–147 s; priglobtas bėgikas turėjo 87 GB laisvus prieš tą paleidimo veiksmą, o + ataskaita nebuvo vykdoma). + vartai imtis 711–764 s; `combine` užtruko 26–29 s.

**Vienas skaičių pakeitimas.** Atlenkimas už skeveldrą atitinka visą neapdorotos įvesties lenkimą, skirtą vykdymo skaičiui kiekviename kiekvienos funkcijos poslinkyje (87 079 funkcijos palygintos per tą paleidimą, nė viena su skirtingu skaičiumi) ir tt teiginiai, eilutės ir funkcijos, kurios buvo identiškos. Ji nesutaria, kaip įterpiami gretimi diapazonai: sujungimo biblioteka kiekviename žingsnyje sujungia gretimus vienodo skaičiaus diapazonus, todėl įdėjimas priklauso nuo mėginių susitikimo tvarkos, o c8 kiekviename diapazone skaičiuoja vieną šaką. Atliekant šį važiavimą, kiekvienos skeveldros raukšlės suskaičiavo 1 360 daugiau uždengtų šakų ir 1 359 daugiau šakų: 84,86% tapo 84,93% (+ 0,07 taško). Tai yra vienkartinis metodo poslinkis, o ne triukšmas: pertvarkius tas pačias įvestis viso lenkimo metu, 159 neapdorotų failų pavyzdyje šakų skaičius padidėjo daugiausia 5 iš 10 838. Aprėpties reketas dėl to nejuda: `coverage.branches` (bazinė linija 65.08, kryptis aukštyn) sugenda tik nukritus, o `--require-tighten` yra patariamasis, o `_policy.requireTighten` yra `false` (greičio fazė). Pradinė padėtis iš naujo išmatuojama pagal išleidimą, o ne pagal šį pakeitimą.

**Kaip buvo nuspręsta pakeisti.** Iki perjungimo skeveldrų sujungimas buvo šešėlyje gavus užklausas dėl ištraukimo, šalia viso lenkimo, ir `scripts/ci/compare-v8-coverage-shadow.mjs` palygino abu (artefaktas `coverage-shadow-compare`, saugomas 14 dienų). Jo `acceptable` taip pat reikalavo, kad šakų sumos neviršytų išmatuoto eilės triukšmo (0,05 % nuorodos), kurį aukščiau esantis lizdo skirtumas viršija pagal konstrukciją, todėl jungiklio kriterijus yra `equivalent`: tie patys įėjimai, scenarijai, funkcijos ir šaltinio žemėlapiai, tas pats skaičius kiekviename poslinkyje, o teiginiai, eilutės ir funkcijos identiškos. Visas sulenkimas (`prepare`, kuris `select-v8-coverage.mjs` vis dar naudojamas, kai jokia rūšis neįvardijama) ir palyginimas lieka vietiniam naudojimui: sulenkite tuos pačius uždarytus neapdorotus artefaktus abiem būdais ir palyginkite.

**Žinoma riba.** Dalis neturi transformacijos įrodymų, todėl `combine` negali projektuoti vienos skeveldros šaltinio išdėstymo į kitą: ji atsisako dalinių, sujungtų po skirtingomis atsiskaitymo šaknimis iš anksto (`partial-checkout-roots-differ`). Priglobti bėgikai išsiregistruoja po vienu keliu, todėl ten esančios šukės niekada nesiskiria. Saugyklos kintamasis, siunčiantis bandomąsias ištraukimo užklausos šukes į savarankiškai priglobtus lizdus (išjungta nuo 2026-10-28), paleidžia jas skirtingais keliais: įjungus kiekvienos tokios ištraukimo užklausos aprėpties užduotis sugenda tuo atveju, kol daliniai įrodymai nepateikiami (`docs/ops/RUNNER_BOX.md`).

Yra žinoma, kad vienas atvejis keičia vykdymo skaičių: funkcijos lygio pavyzdys (be bloko detalių), kuriame yra skaičius. V8 praneša apie funkcijas be bloko detalių tik tada, kai jos niekada nebuvo paleistos, ir nė viena su skaičiumi nepasirodė 171 tūkst. realių funkcijų pavyzdžių; laipsniškas sujungimas išliktų pirmųjų dviejų tokių imčių skaičius, todėl rezultatas priklausytų nuo to, kurios imtys susitinka pirmiausia.

### Darbas: `quality-extended`

Mišrus darbas be užduoties lygio `continue-on-error`: žingsnis, kuris įveikia `--ratchet` neveikia pagal išmatuotą regresiją, palyginti su `quality-baseline.json`. Tik `check:circular-deps` ir skaitytuvo diegimo veiksmas yra patariamieji (žingsnio lygio `continue-on-error: true`). Išoriniai skaitytuvai įdiegiami per `gh release download`; `check:secrets` savaime praleidžia (išėjimas iš 0), kai nėra gitleaks, o `check:vuln-ratchet`, `check:workflows` ir `check:openapi-breaking` nepavyksta užsidaryti, kai nėra jų matavimo.

| Scenarijus               | Patvirtina                                                                                                                                                                                                                              | Blokavimas                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | Nėra žiedinių priklausomybių (dpdm)                                                                                                                                                                                                     | **Patariamoji**                                   |
| `check:bundle-size`      | Ryšulio dydis neviršija dangtelio; nepavyksta ir neišmatuojamo dydžio                                                                                                                                                                   | **Blokavimas su --ratchet**                       |
| `check:secrets`          | Slaptas nuskaitymas (gitleaks) — praleidžiamas, jei nėra dvejetainio                                                                                                                                                                    | **Blokavimas su --ratchet**                       |
| `check:vuln-ratchet`     | Priklausomybės pažeidžiamumas (osv skaitytuvas) negrįžta — `--ratchet` nepavyksta kaip INCOMPLETE (išėjimas 2), jei neišmatuotas                                                                                                        | **Blokavimas su --ratchet**                       |
| `check:workflows`        | Darbo eigos lint (actionlint + zizmor); missing/broken skaitytuvai, netinkamos ataskaitos arba trūkstamos reketo pagrindinės linijos sugenda kaip INCOMPLETE. Galiojančios išvados atitinka pasirinktą strict/advisory/ratchet politiką | Reikalingas vykdymas; zizmor reketo blokavimas CI |
| `check:openapi-breaking` | Vieša API sutartis dėl prisegtų įvykių įsipareigojimų (PR merge-base, push before, merge-group base; scheduled/manual checkout pirmasis pirminis šaltinis); reikalingo matavimo nepavyko uždaryti                                       | **Blokavimas su --ratchet**                       |

#### Slaptas nuskaitymo aprėptis ir Git istorija

`check:secrets` nuskaito apribotų katalogų sąrašą (`SECRET_SCAN_DIRS`) ir laikinajame kataloge sekamus failus saugyklos šaknyje. Sąraše yra `tests/` ir `docs/`. Laikinajame šakniniame kataloge `node_modules/` ir visi kiti katalogai nepatenka, todėl vartai lieka darbo laiko biudžete. Regresijos testas nepavyksta, kai viena iš šių vietų pašalinama iš nuskaitymo. Žinomos netikros vertės bandymo įrenginiuose ir dokumentacijos pavyzdžiuose yra leistinų sąraše atskirai `.gitleaks.toml`, kiekviena nurodant priežastį; nauja vertė vis tiek laikoma radiniu.

Visa Git istorija yra** ne** nuskaityta pagal grafiką. CI darbo medžio nuskaitymas apima visas aukščiau nurodytas sekamas vietas, o išankstinis `--staged` nuskaitymas apima kiekvieno įvykdymo suskirstytas bylas, tačiau nei viena, nei kita nepretenduoja į istorinę aprėptį. Pasikartojantis `gitleaks git` istorijos pasivaikščiojimas iš naujo nuskaitytų kiekvieną istorinę dėmę kiekvieno bėgimo metu, reikės savo bazinės linijos bandymo fiksatoriams, kurių keliai pasikeitė nuo tada, kai buvo atlikti, ir auga be apribojimų, kai istorija auga; kad einamosios išlaidos už šiuos vartus nebuvo priimtos. Jei istorijoje įtariamas nuotėkis, paleiskite `gitleaks git` vietoje paveiktame diapazone ir pasukite kredencialą.

### Darbas: `docs-sync-strict`

Vykdoma, kai dokumentai arba kodo pakeitimai leidžiami PRs į `main` arba `release/**`. Blokai susijungia sugedus. `docs-gates` užduotis `quality.yml` taip pat vykdo `check:docs-all` tiems pakeitimams.

| Scenarijus                     | Patvirtina                                                                                                                                                             | Blokavimas                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check:docs-all`               | Meta vartai, kurie paeiliui paleidžia 6 žemiau esančius vartus                                                                                                         | Taip                            |
| ↳ `check:docs-sync`            | CHANGELOG ir OpenAPI versijų nuoseklumas, griežtas `llm.txt` atspindys, kai PR redaguoja šaknį, ir visiškas veidrodinis patikrinimas išleidimo režimu                  | Taip                            |
| ↳ `check:docs-counts`          | Skaičiai prozoje (teikėjų skaičius, migracijos skaičius ir kt.). Du režimai: `pr` funkcijoje PRs, `release` kitur — žr. "Išvestinės reikšmės" žemiau                   | Taip                            |
| ↳ `check:env-doc-sync`         | Kiekvienas env var `.env.example` yra dokumentuojamas dokumentų lentelėje ir atvirkščiai                                                                               | Taip                            |
| ↳ `check:deprecated-versions`  | Pažymi versijas, aiškiai priskirtas OmniRoute (3.6.x ir senesnėms). Nepaiso datų.                                                                                      | Tik su `--strict`               |
| ↳ `check:doc-links`            | Vidinės žymėjimo nuorodos dokumentuose nukreipia į tikrus failus (forma `[text]`/`(path)` )                                                                            | Taip                            |
| ↳ `check:fabricated-docs`      | Maršrutai, env vars, CLI komandos, kabliukų pavadinimai ir failų keliai, nurodyti dokumentuose, yra kodų bazėje. Kieti vartai per `--strict`; soft-fail be vėliavėlės. | Taip (per `--strict` in CI)     |
| `check:cli-i18n`               | CLI `t()` klavišai egzistuoja `bin/cli/locales/en.json` (abu režimai); pt-BR / zh-CN / zh-TW lygumas su `en.json` tik atleidimo režimu                                 | Taip                            |
| `check:openapi-coverage`       | OpenAPI specifikacija apima bent jau reketas tikrų maršrutų                                                                                                            | Taip                            |
| `check:openapi-security-tiers` | Saugos pakopos anotacijos `openapi.yaml` atitinka `routeGuard.ts` klasifikacijas                                                                                       | **Blokavimas (viena kryptimi)** |
| `check:openapi-routes`         | Kiekvienas `openapi.yaml` kelias baigiasi tikru `route.ts` (antihaliucinacija)                                                                                         | Taip                            |
| `check:docs-symbols`           | Kiekviena `/api/...` nuoroda `docs/**/*.md` virsta tikru `route.ts` (antihaliucinacija)                                                                                | Taip                            |
| `i18n translation drift`       | `docs/i18n/**` veidrodžiai vs `.i18n-state.json` — patarimas dėl PRs (veidrodžius atnaujina vertimo banga), griežtas stumiant ir naktį                                 | **Patariamoji** ant PRs         |

#### Vertimo veidrodžiai yra išvestiniai failai (PR režimas ir atleidimo režimas)

Vertimo banga (`docs/i18n-*` / `chore/i18n-*`, įskaitant suplanuotą `i18n-mirror-refresh.yml`) ir leidimo atnaujinimas perrašo išverstus veidrodžius ir `.i18n-state.json`. Funkcija PRs, kuri pakeičia šaknį `llm.txt` taip pat sukuria mechanines kopijas. Veidrodiniai vartai nustato savo režimą naudodami `scripts/check/lib/gateMode.mjs` šia tvarka, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, tada įvykį Veiksmai. Vietinis paleidžiamas pagal numatytuosius nustatymus į `release`.

- `check:docs-sync` kiekvieną patikrinimą vykdo atleidimo režimu. PR režimas tikrina package.json/OpenAPI versijas, pagrindines CHANGELOG antraštes ir pakeistus dokumentus. Pagrindinis filialas, paskelbtas vertimo rašytoju `config/quality/derived-paths/*.json` griežtai atlieka abu veidrodinius patikrinimus. PR redaguojantis `llm.txt` arba jo kopijas, vykdo griežtą `llm.txt` patikrą, o PR, redaguojantis išverstus CHANGELOG veidrodžius, vykdo griežtą CHANGELOG patikrą. Abiejų dokumentų užduotys kaip skirtumų bazę naudoja pirmąjį pirminį veiksmą PR merge commit. Kai PR pakeičia šaknį `llm.txt`, paleiskite `node scripts/i18n/sync-llm-mirrors.mjs` ir atlikite jo išvestį su šaknies pakeitimu. Kitų PRs konsistencijos patikra toleruoja paveldėtą `llm.txt` poslinkį, kai yra kiekvienas veidrodis, išlaiko savo `---` separatorių ir neša arba pagrindinį korpusą, arba korpusą, kuriam būdinga dauguma veidrodžių.
- `check:pr-derived-paths` leidžia šias mechanines kopijas kartu su šakniniu `llm.txt` pakeitimu, kai padarytos kopijos atitinka bazinių versijų kopijuoklio išvestį, įskaitant jų lokalių antraštes. Kiti vertimai atitinka esamas išvestinės šeimos taisykles.
- Išankstinio patvirtinimo kabliukas veikia `check-docs-sync.mjs --mode=pr` nes paprastas vietinis paleidimas pagal nutylėjimą įjungia atleidimo režimą, kai pasenęs veidrodis, paveldėtas iš pagrindo, blokuotų kiekvieną paskesnį įvykdymą, kol prasidės vertimo banga. Ta pati taisyklė galioja bet kokiems režimą suvokiantiems vartams, kuriuos valdo Husky kabliukas, kai kabliukas praeina `--mode=pr` ir paleidimo režimo paleidimai suteikia griežtą nuosprendį.
- Veidrodinio turinio vienetų testai (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — išleidimo režimas patvirtina kiekvieną lokalę. PR režimas patvirtina tik tuos veidrodžius, kurie yra aktualūs angliškame šaltinyje pagal `.i18n-state.json` (viso failo maiša arba įrašytos sekcijos maišos testo kaiščiai), o pasenusius praleidžia su priežastimi. `target_hash` kilmės patikrinimai vykdomi kiekvienai lokalei abiem režimais. Šviežumas yra `##` plius tarpo skyrelis, vienetas `run-translation.mjs` maišos; ilga atkarpa (šio failo vartų inventorius sudaro apie pusę jos) reiškia, kad bet koks jame esantis redagavimas tuos veidrodžius palieka pasenus, o jų PR režimo tvirtinimai praleidžiami iki kitos bangos. Inkaras, kurio angliškame šaltinyje nebėra, grįžta prie viso failo palyginimo.
- `i18n translation drift` — patarimas dėl PRs, griežtas stūmimo, naktinio ir atlaisvinimo pjovimo atveju, todėl pasenęs veidrodis negali būti siunčiamas atleidžiamas.

`scripts/i18n/sync-llm-mirrors.mjs` (taip pat eksportuojama kaip `syncLlmMirrors()`, su `--dry-run`) perrašo `llm.txt` veidrodžius į PR, kuris keičia jų šaltinį. Jį taip pat paleidžia leidimo atnaujinimas, vertimo banga ir suplanuotas `i18n-mirror-refresh.yml`. Suplanuotas atnaujinimas aptinka paveldėtą poslinkį sausuoju paleidimu ir sinchronizuoja kopijas prieš `check:docs-all`.

Sugeneruojami dvylika README SVGs pagal `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` juos visus regeneruoja). Kiekvienas iš jų turi baitų palyginimo vieneto testą (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`), kuris nepavyksta, kai leidimo režimu priskirtas failas yra pasenęs; PR `check:generated-artifacts` įvertina SVG PR redaguoja, o bazės poslinkis paliekamas leidimo atnaujinimui (žr. [Sugeneruoti failai ir išvestos pagrindinės linijos](#generated-files-and-derived-baselines-written-at-release) ) — ir `check:docs-counts` nuskaito kanoninius skaičius iš savo `<text>` mazgų — todėl kontūro veiksmas išlaikomas kiekviename failo `<text>`. SVG kanoninių skaičių patikra nuskaito failus, išvardytus `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plius `public/images/tier-flow-dark.svg` ir `tier-flow-light.svg`; paraiškose „Free-forever“, „Recurring-pool“ ir „Scoring-factors“ taip pat yra `promise-pillars.svg`, `free-tier-budget.svg` ir `strategies-grid.svg`. Skaičiai, kuriuos sudaro šie generatoriai (visas teikėjas, MCP įrankiai, maršruto parinkimo strategijos, nemokami tiekėjai ir kt.), gaunami iš faktų momentinės kopijos `docs/reference/derived-facts.json` iki `scripts/docs/readmeFacts.mjs`, o ne iš pažodinių žodžių, todėl atkuriant diagramą bet kurioje šakoje atkuriamas priskirtas failas. `free-tier-budget.svg` brėžia savo eilutes iš tos pačios momentinės nuotraukos (`code.freeTierBudget`, katalogo faktų tyrimo įrašų santrauka), todėl pakeitimas į `FREE_MODEL_BUDGETS` pasiekia kortelę kitą kartą atnaujinant, o ne CI tampa raudona.

### Išvestinės reikšmės: `pr` ir `release` vartų režimai

Funkcija PR niekada nerašo reikšmės, kuri priklauso nuo jos bazės būsenos: teikėjo, perkėlimo, MCP įrankio ir strategijos skaičiavimų, README SVG skaičių, faktų momentinės nuotraukos. Vienu žingsniu iš naujo apskaičiuojamos visos jos, `npm run release:refresh-derived`, vykdomos pagal leidimą ir naktinį derived-refresh PR. Taigi** tarp leidimų bazė yra už tiesioginio kodo** , o vartai arba testas, kuris palygino medį su tiesioginiu kodu, bus raudonos spalvos ant kiekvieno PR kai brolis ir sesuo pridės teikėją. Todėl vartai, sprendžiantys gautas reikšmes, veikia vienu iš dviejų režimų, išsprendžiamų `scripts/check/lib/gateMode.mjs` (laimi pirmosios rungtynės):

1. `--mode=pr|release` komandinėje eilutėje;
2. `OMNIROUTE_GATE_MODE` aplinkos kintamasis (`pr` arba `release`);
3. automatinis, iš įvykio GitHub Veiksmai: `pull_request`, kurio galva nėra `release/v*`, `merge_group` arba stūmimas į `omni-queue/**` → `pr`; visa kita (push, tvarkaraštis, išsiuntimas, leidimas PR `release/v* → main`, bet koks vietinis paleidimas) → `release`.

Kas `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) nepavyksta kiekviename režime:

| Režimas   | Nepavyksta                                                                                                                                                                                                                                                                                                                                                                                                                                          | Reikia gyvų faktų |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `release` | Kiekvienas patikrinimas, griežta lygybė su faktais, surinktais iš medžio (elgesys, kurį visada turėjo vartai): pasenęs skaičius, versija, aprėpties aukštas arba SVG skaičius yra STRICT dreifas                                                                                                                                                                                                                                                    | Taip              |
| `pr`      | Tik tai, ką padarė pakeitimas, skiriasi nuo PR pagrindo naudojant tuos pačius paraiškos ištraukiklius: (1) valdoma reikšmė, kurios to čekio ir failo bazėje nebuvo ("PR redagavo valdomą skaičių — atkuria eilutę į pagrindinį tekstą"); (2) reikalaujama pretenzija, kurią nešiojo pagrindas ir galva buvo prarasta. Turinio invariantai, kuriems nereikia faktų, veikia kaip leidimo režimu; Tik išleidžiami čekiai yra išvardyti ir praleidžiami | Nr                |

Agento instrukcijų failai yra** ne** išvestinis skaičius iš viso: `AGENTS.md`, `llm.txt` (ir jo `docs/i18n/*/llm.txt` kopijos), bs `AGENTS.md` šakutė, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` ir kiekvienas `skills/*/SKILL.md` nurodo šaltinį (pavyzdžiui `ROUTING_STRATEGY_VALUES` `src/shared/constants/routingStrategies.ts`) ir vietoj to `npm run facts`. Invariantas „Nėra išvestinių skaičių (agento instrukcijų failas…)“ nesugeba suskaičiuoti (tiekėjai, perkėlimai, MCP įrankiai ir apimtis, maršruto parinkimo strategijos, balų faktoriai, režimų paketai) abiem režimais, todėl leidimo atnaujinimui niekada nereikia perrašyti instrukcijų failo.

`pr` režimu rašytojo šakos gali redaguoti valdomas reikšmes: `chore/derived-*` (naktinis atnaujinimas PR), `release/v*` ir vertimo bangos `docs/i18n-*` ir `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Eilių partijos (`merge_group`, Mergify drafts, `omni-queue/**`) nėra vertinamos dar kartą: jos susumuoja PRs jau įvertintus vartus po vieną.

Exit codes: `0` clean · `1` STRICT drift (or soft drift with `--strict`) or a managed-value violation · `2` infrastructure — the code facts could not be collected (the tsx probe failed or timed out; the timeout is `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) or, in CI, the PR diff base could not be resolved. An exit 2 is never a documentation divergence: re-run the job or fix the environment.

Kur veikia kiekvienas režimas:

| Kur                                                                                                           | Režimas                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcija PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Dokumentų tikslumas"                       | `pr` (automatinis); darbas praeina bazę kaip `BASE_SHA` ir patikrinamas su `fetch-depth: 2`                                                                                                                            |
| `merge_group`, `omni-queue/**` kandidatai, visas sujungimo traukinio vartų sąrašas                            | `pr`                                                                                                                                                                                                                   |
| Atleiskite PR (`release/v* → main`), stūmimus, suplanuotus ir rankinius paleidimus                            | `release`                                                                                                                                                                                                              |
| Išleista-žalia (`scripts/quality/validate-release-green.mjs`)                                                 | HARD elementai paleisti su `OMNIROUTE_GATE_MODE=pr` ("ar nulūžo bazė?"); DRIFT elementas `derived-refresh` veikia `npm run release:refresh-derived -- --check` (griežtas vaizdas, niekada neatsidaro bazinis raudonas) |
| Išleidimas (`/generate-release` fazės 0a ir 1; įgūdžių laidai yra atskiras savininko patvirtintas pakeitimas) | `npm run release:refresh-derived` rašo išvestinius failus; PR leidimas tikrina, tada paleidžiamas `release` režimu                                                                                                     |
| `nightly-derived-refresh.yml` (kasdien, didžiausias `release/vX.Y.Z`, praleidžiamas po atleidimo-užšaldymo)   | `npm run release:refresh-derived -- --profile=nightly`; ant skirtumo jis išlaiko ONE PR atvirą nuo `chore/derived-refresh`; niekada nesusilieja                                                                        |

Už jo esančios komandos:

- `npm run facts` spausdina kiekvieną išvestinį skaičių kaip JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` spausdina vieną reikšmę, `--snapshot` nuskaito užfiksuotą momentinę nuotrauką, o ne gyvą medį. Išeikite iš 2, kai negalima surinkti faktų.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) perskaičiuoja išvestinius failus vienu žingsniu šia tvarka ( `--only=` žingsnių ID): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (momentinė nuotrauka), `docker-pulls`, `numbers` (dokumentams taikomas skaičiavimo vartų perrašymo planas, tada `docs/i18n/` perkeliami į jų veidrodžius, `readme-diagrams` `skills` ), `e2e-timings` (praleidžiama tol, kol medis išsiųs `SKILL.md` `en.json`, `ui-keys` (supjausto raktus `syncE2eTimings` atmetamas ir, naudojant `--rewritten-since=<ref>` — numatytuosius `origin/main` — iš naujo į eilę įveda anglų kalbos reikšmes, perrašytas nuo paskutinio leidimo; reikšmės verčiamos tuo pačiu paleidimu backend, sukonfigūruotas aplinkoje, tik skaitomi `.env` arba inqs raktai)`OMNIROUTE_TRANSLATION_*` variklis be backend niekada nerašo `__MISSING__` žymeklių: sugenda išleidimo profilis, naktinis praleidžia klavišus, o Google juos rašo tyčia), `llm-mirrors` ir `--allow-untranslated` (po įrašymo turi praeiti `check:generated-artifacts` ir `check:agent-skills-sync` atleidimo režimu; praleidžiama `--check` `verify-generated` o `--only` išeina iš jo). `changelog` veiksmas yra pasirenkamas (`--with-changelog`, tik išleidimo profilis). `--profile=nightly` niekada neliečia versijos pretenzijos. Su `-- --check` jis nieko nerašo ir išeina 1, kai pasikeistų koks nors failas arba valdomą reikšmę reikia redaguoti rankiniu būdu (išvardijant abu); 2 išvažiavimas dėl infrastruktūros gedimo. `--json` išspausdina rezultatą kaip JSON. Žingsnis `docker-pulls` susumuoja `diegosouzapw/omniroute` ir `cheaperinference/omniroute` traukos skaičių Docker Hub ir įrašo suformatuotą ženklelį į `docs/badges/docker-pulls.json`. Žingsnis praleidžiamas `--check`, o jei nepavyksta įvykdyti Docker Hub užklausos, bet koks esamas ženklelio failas atnaujinamas.
- `docs/reference/derived-facts.json` yra paskutinio atnaujinimo naudotų faktų momentinė nuotrauka. Tai rašo tik atnaujinimas. README SVG generatoriai jį nuskaito, o PR laiko vieneto testai lygina su juo sukurtus dokumentus ir sugeneruotus failus, — niekada su tiesioginiu kodu. Vienintelis tiesioginis rinkinio palyginimas yra „išleidimo atnaujinimas uždaro ciklą“ `tests/unit/check-docs-counts-sync.test.ts`: esant tiesioginiams faktams, atnaujinimo perrašymo planas, taikomas atmintyje, nepalieka jokio STRICT poslinkio, apie kurį jis nepraneša, o perplanavimas nieko nekeičia.

Norėdami atkurti vietoje (vietinio paleidimo numatytoji reikšmė yra `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Be išsprendžiamos bazės (nėra `BASE_SHA`/`BASE_REF`, nėra vietinio `origin/release/v<version>`) vietinis `pr` vykdymas išspausdina įspėjimą ir praleidžia skirtumą, o ne sugenda.

### Darbas: `i18n-ui-coverage`

| Scenarijus                        | Patvirtina                                                                                                                                                                                                | Blokavimas                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check-ui-keys-coverage` (įdėtas) | UI i18n rakto aprėptis yra ≥ 65%                                                                                                                                                                          | Taip (abu režimai)          |
| `check:ui-icu`                    | Kiekvienas kiekvieno UI katalogo pranešimas sudaromas su `IntlMessageFormat`                                                                                                                              | Taip (abu režimai)          |
| `check-ui-value-drift` (įdėtas)   | Perrašyta anglų kalba** vertė** nepalieka pasenusio vertimo                                                                                                                                               | Taip (tik atleidimo režimu) |
| `check-new-key-coverage` (įdėtas) | A** naujas** Anglų kalbos klavišas verčiamas kiekvienoje lokalėje — `__MISSING__:` žymeklis atmetamas                                                                                                     | Taip (tik atleidimo režimu) |
| `check-key-completeness` (įdėtas) | Kiekviename UI kataloge (ir su `--catalog=cli`, kiekviename CLI kataloge) yra tiksliai nurodytas jo `en.json` raktų rinkinys; `pr` režimu kiekvienas katalogas PR keitėsi prieš save sujungimo bazėje     | Taip (abu režimai)          |
| `check-translation-ratio`         | Tikrasis vertimo koeficientas pagal lokalę (identiškas anglų kalbai / rezervuota vieta / trūkstami lapai už leidžiamų sąrašo ribų) neturi viršyti `config/quality/i18n-translation-baseline.json` + slack | Taip (tik atleidimo režimu) |

Reikia `fetch-depth: 0` — vertės dreifo vartai skiriasi `en.json` nuo sujungimo pagrindo.

**Du režimai (nuo 2026-11-13).** Funkcija PR prideda arba perrašo klavišus `en.json` (ir `bin/cli/locales/en.json`) ir nepaliečia jokios kitos lokalės; `check:pr-derived-paths` (darbas `pr-test-policy`, šeimos `config/quality/derived-paths/translation.json`) neveikia PR funkcijos, kuri veikia. Kitas lokales vieną kartą per leidimą užbaigia `release:refresh-derived`, iškviečiantis `syncUiKeys()` į `scripts/i18n/sync-ui-keys.mjs` (pridėkite trūkstamus klavišus, apkarpykite išmestus, pažymėkite perrašytos anglų kalbos vertimus `rewrittenSinceRef`, išverskite) arba vertimo banga. Vartai nuskaito režimą iš `scripts/check/lib/gateMode.mjs`: `pr` režimu (funkcija PRs, `merge_group`, `omni-queue/**`) atleidimo režimo užtvarai virš spausdina `SKIP reason=pr-mode` ir išeina 0; `release` režimu (išleidimas PR, stumia į `main`, `workflow_dispatch`, vietiniai paleidimai) jie yra griežti, kaip ir anksčiau, o leidime PR diff žinantys gauna `BASE_REF=origin/main`, todėl jie vertina kiekvieną ciklo pridėtą ar perrašytą klavišą. Peržiūrėkite funkcijos PR verdiktą vietoje naudodami `--mode=pr`.

PR, kuris vis dar keičia lokalių katalogus `pr` režimu (vertimo banga, išleidimo atnaujinimas, tik vertimo pataisa), nepraleidžiama: `check-key-completeness` įvertina kiekvieną pakeistą katalogą, palyginti su tuo pačiu katalogu sujungimo bazėje (`scripts/i18n/lib/touched-catalogs.mjs`) ir nepavyksta, kai katalogas pametė raktą, trūksta rakto `en.json`, tikras vertimas paverčiamas į anglišką ženklą, interpoler arba į `__MISSING__:` reikšmę. placeholders/tags angliškos stygos PR nelietė. Naujame PR kataloge turi būti visas `en.json` raktų rinkinys. Katalogams, kuriuos paliečia PR, tai apima santykio ir CLI pariteto vartus.

Lokalės pariteto vienetų testai (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) atliekami tais pačiais režimais per `tests/_helpers/localeParityMode.ts`: `pr` režimu jie praleidžia rakto pariteto tvirtinimus ir palieka iki išleidimo atnaujinti raktų, kurių anglų kalba pasikeitė nuo sujungimo bazės (kiekvienas raktas, kai jis turi nuskaityti vieneto tikrinimo užduotį), paritetą. Tas pagalbininkas yra** tik** sankcionuotas režimas-sąlyginis praleidimas: `check:test-masking` skaičiuoja `.skip(` ir `{ skip: true }`, bet ne grąžinamą apskaičiuotą `{ skip: "<reason>" }`, todėl `tests/unit/locale-parity-mode.test.ts` prisega testų, kuriems leidžiama jį naudoti, sąrašą. — pridėjus vieną yra peržiūrėtas šio sąrašo redagavimas.

#### `check-ui-value-drift` — pasenę vertimo vartai

Sulaiko vieną i18n regresiją, kurios kiti vartai struktūriškai nemato: angliška reikšmė perrašoma, o vertimai, gauti iš _ankstesnės_ anglų kalbos, pasilieka, todėl ne anglų kalbos vartotojai toliau skaito užtikrintai suformuluotą, dabar neteisingą kopiją.

Tai buvo išsiųsta tikrai. `oauthModal.googleOAuthWarning` buvo perrašytas, kai nusileido Antigravity prisijungimo pagalbininkas (#5203);** 39 iš 43 vietovių** išliko tekstas, liepiantis operatoriams „nukopijuoti visą URL ir įklijuoti jį žemiau“ — srautas, kurio tam teikėjui nepavyks užbaigti. Tai buvo nepastebėta iki #8463 nes:

- `sync-ui-keys` užpildo tik tuos raktus, kurie yra** nėra** , niekada tokių, kurie yra** pasenęs** ;
- `check-ui-keys-coverage` skaičiuoja raktą _buvimas_, todėl pasenęs vertimas vertinamas kaip padengtas;
- `check-translation-drift` seka `docs/i18n/<locale>/**.md` dokumentaciją, atspindi — niekada neskaito `src/i18n/messages/*.json`. Jis veikia darbo `docs-sync-strict`: patariamasis dėl PRs, griežtas stumiant ir naktį; vertimo banga atnaujina veidrodžius, o ne funkcija PR.

**Atkreipia dėmesį į skirtumus, nepalaikoma pradinio lygio.** Jis lygina `en.json` sujungimo bazėje su darbiniu medžiu; kiekvienam raktui, kurio anglų kalbos reikšmė pasikeitė, bet kuri lokalė, kurioje vis dar yra nepaliestas vertimas, yra pasenusi. Tai tyčia** įšaldo jau turimą skolą** — a diff negali atskleisti, iš kurios senosios anglų kalbos kilo senas vertimas, todėl vartai vertina tik tai, ką paliečia dabartinis pakeitimas. Alternatyva (bazinė maišos linija kiekvienam raktui) kainuotų ~ 600 KB sugeneruotą failą, 3 × didžiausią esamą bazinę liniją, keikiant kiekvieną i18n PR.

Du būdai jį patenkinti:

1. atnaujinti paveiktus vertimus arba
2. nustatykite juos į `__MISSING__:<new english>` — vykdymo laikas, tada aptarnauja taisyta anglų kalba (`src/i18n/request.ts::deepMergeFallback`, #7258) ir pagrindines vertimo eiles.

Jei styga** prasmė** pasikeitė, pirmenybę** rakto pervadinimas** : naujas raktas negali paveldėti pasenusio vertimo. Tai yra #8463 modelis.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Išeina 0 su `SKIP reason=base-unresolved` kai negalima nuskaityti pagrindinio katalogo (seklus klonas be bazinės nuorodos), atspindintis `check-openapi-breaking`. Tik išleidimo režimas: funkcija PR perrašo anglų kalbą ir sustoja; leidimo atnaujinimas pažymi vertimus, kuriuos paliko (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, tas pats `findStaleTranslations`).

### Darbas: `i18n`

Visa i18n patvirtinimo matrica (vienoje lokalėje viena užduotis). Visas darbas yra patariamasis.

| Scenarijus                      | Patvirtina                     | Blokavimas                                             |
| ------------------------------- | ------------------------------ | ------------------------------------------------------ |
| `validate_translation.py quick` | Vertimo išsamumas pagal lokalę | **Patariamoji** (`continue-on-error: true` visą darbą) |

### Darbas: `pr-test-policy`

Veikia tik pagal ištraukimo užklausas.

| Scenarijus             | Patvirtina                                                                                                                         | Blokavimas |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs, kurie keičia gamybos kodą `src/`, `open-sse/`, `electron/` arba `bin/` turi apimti arba atnaujinti testus (kieta taisyklė #8) | Taip       |
| `check:test-masking`   | Pakeisti bandomieji failai nesumažina grynojo pareiškimų skaičiaus ir neprideda `assert.ok(true)` tautologijos                     | Taip       |
| `check:pr-evidence`    | PR body cituoja test/VPS pakeitimo įrodymus (mechanizuoja Hard Rule #18 grepping PR prose — fragile, žr. Atsilikimas)              | Taip       |

### Darbas: `test-vitest`

Bėga paskui `build`. Blokai susijungia sugedus.

| Liukso numeris   | Patvirtina                                         | Blokavimas                                                                                                              |
| ---------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP serveris, autoCombo, talpyklos — vitest runner | Taip                                                                                                                    |
| `test:vitest:ui` | UI komponentas išbando — vitest runner             | **Blokavimas** — jau egzistuojantys gedimai yra aiškiai neįtraukti į `vitest.config.ts`; naujos nesėkmės sužlugdo darbą |

### Darbas: `test-doc-pinned`

Vykdoma pagal ištraukimo užklausą be kodo, kuris keičia dokumentus ar pranešimų katalogus (`code != 'true'` ir `docs == 'true'` arba `i18n == 'true'`). Blokai sujungiami, kai nepavyksta (priėmimo sąlyga `pr-without-code`, kuri atspindi darbo `if`).

Toks PR praleidžia vieneto, Vitest ir integravimo darbus, tačiau kai kurie testai dokumentą ar katalogą nuskaito kaip failą (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Iki 2026-11-28 jie važiavo tik omni-queue partijoje, kur vieną sugedęs docs PR nudažė visą partiją raudonai.

| Scenarijus                                    | Ar                                                                                                                                       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Išvardija stebimus bandomuosius failus, kuriuose pavadintas pakeistas dokumentas ar katalogas arba katalogas, kuriame jie yra            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Vykdo tą sąrašą su komandomis `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ir `test:vitest:ui`, nuskaito iš `package.json` |

Pakeisti failai nuskaitomi iš ištraukimo užklausos sujungimo įsipareigojimo, pirmasis pirminis prieš sujungimą (`git diff --name-only --no-renames HEAD^1 HEAD`): ką PR keičia pagrindinio patarimo viršuje, abiem pervadinimo keliais. Užduotis neįvardija jokio įvykio SHA ir nieko negauna ir nepavyksta, jei patikra nėra dviejų pagrindinių elementų sujungimas.

Testas įvardija failą pagal kelio literalą, pagal importą (santykinį arba per `@/` ir `@omniroute/open-sse/` slapyvardžius) arba pagal šabloną su interpoliacija, kurio statinis katalogas skaičiuojamas (`docs/i18n/${locale}/...` vardai `docs/i18n`). Vadovaujamasi vieno lygio pagalbininkais: `tests/` arba `scripts/` esantis ne bandomasis modulis, įvardijantis pakeistą failą, prisega kiekvieną testą, kuris jį importuoja arba įvardija jo kelią. Atranka yra klaidinga atliekant testą. Failas, kurio joks šios užduoties rinkinys nerenka (e2e specifikacija, antrinio paketo testas), pateikiamas užduočių suvestinėje ir nepaleidžiamas.

Tuščias pasirinkimas užbaigia darbą prieš įdiegiant. Kai skirtumas yra kodas, darbas praleidžiamas: įrenginio, Vitest ir integravimo užduotys atlieka kiekvieną testą.

Ko atranka vis tiek nemato, todėl vis tiek vykdoma tik partijoje:

- dokumentas, pasiekiamas per du ar daugiau pagalbinių modulių (pagalbininko pagalbininkas);
- dokumentas, kurį skaito scenarijus, kurį testuoja, neįvardijant scenarijaus kelio kaip pažodinio, arba modulio, esančio `src/` arba `open-sse/`, kurį importuoja testas.

### Naktinės darbo eigos (suplanuotos, konsultacinės)

Jie veikia pagal cron tvarkaraštį (ir `workflow_dispatch`), niekada ne pagal PRs. Visi yra patariamieji.

| Darbo eiga             | Patvirtina                                                                                                                                                         | Blokavimas      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `nightly-property`     | greito patikrinimo savybių bandymai su atsitiktiniu sėklų + dideliu paleidimo skaičiumi                                                                            | **Patariamoji** |
| `nightly-resilience`   | krūvos augimo vartai, chaoso gedimo įpurškimas, k6 load/soak                                                                                                       | **Patariamoji** |
| `nightly-llm-security` | „promptfoo“ įpurškimo apsauga (blokavimo režimas) + garak“ zondai (praleidžiama be teikėjo paslapties)                                                             | **Patariamoji** |
| `nightly-schemathesis` | OpenAPI kontrakto miglotumas (schematezė) prieš aktyvų OmniRoute naudojant `docs/openapi.yaml` — paviršių specifikacijų pažeidimus / neapdoroti 500 s (8 fazė B.4) | **Patariamoji** |
| `nightly-mutation`     | Strykerio mutacijų testavimo rezultatas per greitą vieneto juostą — išgyvenusių mutantų paviršius silpnas                                                          | **Patariamoji** |
| `nightly-compat`       | Mazgo variklio suderinamumo matrica palaikomuose `engines.node` diapazonuose                                                                                       | **Patariamoji** |

Release-Green (`nightly-release-green.yml`) taip pat vykdo `check:fresh-install-natives` suplanuotuose nuskaitymuose, niekada nespaudžiant. Jis išsprendžia mūsų deklaruotas priklausomybes taip, kaip tai daro `npm install -g omniroute`, be mūsų užrakto failo arba `overrides` ir neatsisiunčia jokio paketo. Vietinis paketas, kuris išsprendžia kelias versijas, yra HARD. Pateikiamas tik vietinis paketas, naujesnis nei `package-lock.json`. Kai npm neišsprendžia, elementas pranešamas kaip DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` išlaiko `ci.yml`, `preview-artifact.yml`, Release-Green ir `preflight-build.sh` ant paketo, kurį `npm-publish.yml` pristato: tuos pačius scenarijus, kurie keičia jo turinį, ta pačia tvarka ir tomis pačiomis įkrovos parinktimis. `check:pack-boot` sugeneruoja CLI komandas savo paketui ir atkuria priskirtus failus.

Bazinės našumo linijos (krūva, TTFB, kūrimo laikas) įrašomos, o ne ribotos: žr. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Greičio fazė (2026-08-30 → v4.0 LTS): kiekviena bazinė linija sumažinta 20 %

Savininko sprendimas (2026-08-30): iki v4.0 moduliavimo siuntimo greitis yra svarbesnis nei skolos eilutės laikymas. kas** skaitinis** reketo bazinė linija buvo atlaisvinta 20 % per vieną tikrinamąjį praėjimą, o fazė deklaruojama `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Kas pasikeitė                                                                                                                                                                                                          | Kur                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — mažesnis yra geresnis skaičiuoja × 1,2, didesnis yra geresnis procentas ÷ 1,2 (aprėpties žemumas išlaikomas 60, `eslintErrors` išlieka 0, `eslintWarnings` 0 → 20 % užšaldyto slopinimo skaičiaus) | `quality-baseline.json` (`_relax_velocity_2026_08_30` užrašų sąrašai kas prieš → po)                   |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kiekviena `frozen[*]` / `testFrozen[*]` linijos viršutinė riba × 1.2                                                                                                                                 | `file-size-baseline.json`                                                                              |
| skaičiai pagal failą / TS kodą × 1.2                                                                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` tampa patariamuoju, o `_policy.requireTighten === false`                                                                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| naktinės `bank-ratchet-shrinks` pauzės (tai sumažintų išmatuotą susitraukimą ir panaikintų erdvę)                                                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

Leidžiamų sąrašai (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) yra** ne** biudžetų ir nebuvo paliesti. Pass/fail politikos vartai (paslaptys, SQL taisyklės, docs/env sutartis, i18n paritetas, vienetų testai) nesikeičia — raudonas testas vis dar yra raudonas testas.

**Įrankiai**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — vienkartinis atsipalaidavimas (`scripts/quality/relax-baselines.mjs`); atsisako bėgti du kartus su ta pačia nata.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — matuoja kiekvienus skaitmeninius vartus taip, kaip tai daro CI, ir atspausdina likusią laisvą erdvę kiekvienam vartui (`scripts/quality/baseline-headroom.mjs`). Naktinis `baseline-headroom` darbas paskelbia lentelę darbo eigos vykdymo suvestinėje ir įkelia JSON/Markdown ataskaitą kaip `baseline-headroom-<run_id>`, saugomą 90 dienų. Įspėjimo ir kritinės eilutės nurodo vartus, esančius 10 % atstumu nuo jų viršutinės ribos arba jau virš jo. Peržiūrėkite šias ataskaitas kaip išankstinį įspėjimą apie išnaudojamus biudžetus; apžiūrėkite pažeidusio vartų `_rebaseline_*` užrašus. Darbas nebekuria ar neatnaujina nuolatinės problemos; #12149 išsaugo ankstesnę ataskaitų istoriją.

**Naujo kodo režimas (Clean-as-You-Code) — nuo 2026-08-30, tik PR greitasis kelias**

`pull_request` įvykiuose `quality.yml` pereina `--base-ref <PR base SHA>` į `check:file-size`, `check:complexity-ratchets` ir `check:dead-code`. `check:complexity-ratchets` ir `check:dead-code` vartai lygina HEAD su sujungimo baze** apribota failais, kuriuos palietė PR** (`scripts/check/newCodeMode.mjs`: sujungimo bazė materializuojasi išmetamame `git worktree`, ESLint/knip paleidžiama ten ir HEAD, failų skaičiai skiriasi):

- **blokavimas** — PR pridėjo cyclomatic/cognitive pažeidimus arba neveikiančius eksportus failuose, kuriuos jis pakeitė (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` žurnale);
- **patariamoji** — pasaulinė bendra suma, palyginti su fiksuota bazine linija. Paveldimas dreifas niekada neraudo nekalto PR; dreifas vėl užšaldomas išleidimo suderinimo metu ir stebimas atliekant aukšto lygio darbą.

`check:file-size` naudoja bazinę nuorodą pagal savo sąlygas (`scripts/check/check-file-size.mjs`, #8522): ji patikrina kiekvieną šaltinį ir bandomąjį failą medyje, nuskaito kiekvieno eilučių skaičių PR bazėje su `git show` ir nepavyksta failo tik tada, kai jis išauga virš didesnio iš bazinės linijos lubų (`frozen` / `testFrozen`, arba už bazinės linijos `cap` / `testCap` ribų) Todėl failas, kuris jau buvo nuklydęs ant pagrindo, niekada nerodo nekalto PR.

`check:boundary:ratchet` taiko tą pačią taisyklę savo vienam skaičiui (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR įvykiuose tiek `quality.yml` greitieji vartai, tiek `ci.yml` lint užduotis praeina PR bazę SHA, pagrindinis įsipareigojimas matuojamas iš `git archive` eksporto, o PR nepavyksta tik tada, kai jo `open-sse → src` briaunų skaičius viršija pagrindo `metrics.boundaryOpenSseToSrc` skaičių ir didesnį skaičių. Pranešama apie pagrindo poslinkį virš lubų (`base drift herdado`) , tačiau jis niekada nerodo nekalto PR; push → main išlaiko absoliučias lubas, o neišsprendžiama bazė SHA grįžta į jas su įspėjimu. Santykinio gedimo atveju vartai išvardija iki dešimties importavimo briaunų, kurių nėra bazėje, kaip `[boundary] new edge: <from> → <to>` prieš priimant nuosprendį, ir praneša, kiek jų buvo praleista. Programoje GitHub Actions kiekvienas išvardytas kraštas taip pat sukuria klaidos anotaciją, susietą su importuojamu failu, kai jo kelias atitinka 200 simbolių rodymo ribą ir jame nėra senojo `##[` darbo eigos komandų žymeklio.

Įvairios eilės kandidatas (perkėlimas į `omni-queue/**`, žr. [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) traktuojamas taip pat, kaip ir ištraukimo užklausa: abi darbo eigos perduoda kandidatų bazę (`needs.changes.outputs.candidateBase`) kaip `--base-ref`, o `check:ts7-diagnostics-ratchet` taip pat veikia prieš ją. Dviejų naujo kodo užtvarų palyginimo bazė yra pati SHA, o ne pirmasis aukščiausios sujungimo įpareigojimo elementas, todėl vertinama kiekviena partijos traukimo užklausa.

`workflow_dispatch` veikia, išleidžiamas žalias šlavimas ir naktinis darbas neturi PR bazės ir išlaiko absoliutų (pasaulinį) palyginimą. Aprėptis, dubliavimas ir tipo aprėptis kol kas išlieka visuotinė (jų įrankiai negamina pigių skirtumų kiekviename faile) — kandidatai į tą patį gydymą.

**Fazės uždarymas naudojant v4.0 (LTS = griežtesnis nei anksčiau, o ne „grįžta į normalią“)**

1. Kalbant apie gryną `release/v4.0.0` patarimą: `npm run quality:headroom --json` įrašui, tada `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, kiekvieno tipo patikros vartų `--update` — kiekviena bazinė linija nukrenta iki išmatuotos vertės.
2. Ištrinkite `_policy` iš `quality-baseline.json` (iš naujo ginkluokite `--require-tighten` ir naktinį bankininkystę), atkurkite `THRESHOLD = 36` (arba aukštesnę) `check-openapi-coverage.mjs`.
3. Priveržkite daugiau nei išmatuota, kur moduliavimas pasiteisino: failo dydis `cap` sugrąžintas iki 1000 (arba 800), aprėpties aukštis + 5, negyvas eksportas 0 moduliniams paketams.

## Ratchet bazinė reikšmė (`quality-baseline.json`)

Ratchet variklis (`scripts/quality/check-quality-ratchet.mjs`) nuskaito `quality-baseline.json`
ir palygina jį su ką tik surinktu `quality-metrics.json`. Bet kuri metrika, kuri regresuoja
daugiau nei leidžia jos epsilonas, sukelia komponavimo klaidą. Faile `ci.yml` variklis
paleidžiamas du kartus su nesusikertančiomis bazinės reikšmės dalimis: `--only coverage.` faile
`test-coverage` ir `--except coverage.` faile `quality-gate` (žr.
[Aprėpties ratchet vykdomas faile `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Šiuo metu sekamos metrikos:

| Metrika               | Kryptis | Reikšmė                                |
| --------------------- | ------- | -------------------------------------- |
| `eslintWarnings`      | `down`  | ESLint įspėjimų skaičius neturi didėti |
| `coverage.statements` | `up`    | Sakinių aprėptis neturi mažėti         |
| `coverage.lines`      | `up`    | Eilučių aprėptis neturi mažėti         |
| `coverage.functions`  | `up`    | Funkcijų aprėptis neturi mažėti        |
| `coverage.branches`   | `up`    | Šakų aprėptis neturi mažėti            |

Norėdami atnaujinti bazinę reikšmę po tikro pagerėjimo:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Vėliava `--update` įrašo dabartines išmatuotas reikšmes į `quality-baseline.json`.
Pagerėjimo įtvirtinimas yra leidimo / naktinio vykdymo darbas, o ne funkcijos PR darbas:
`--require-tighten` (6A.5 etapas) neįtvirtintą pagerėjimą laiko klaida tik leidimo režimu
(push, schedule, leidimo PR, vietiniai paleidimai). Funkcijos PR atveju (`pr` vartų režimas) jis
pagerėjimą pateikia kaip informacinį pranešimą ir praeina; regresija nepraeina abiem režimais.
Spartos etapo metu ši taisyklė visur yra patariamojo pobūdžio
(`_policy.requireTighten: false`). Žr.
[Generuojami failai ir išvestinės bazinės reikšmės, įrašomos leidimo metu](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: atnaujinimo dažnumas ir rankinis paleidimas

**Apimtis.** Pull request atveju (`CODEQL_RATCHET_SCOPE: auto` faile `ci.yml` → `quality-gate` ir
`quality.yml` → `lint-guard`) vartai vertina tai, ką įveda PR: atvirus CodeQL įspėjimus iš paties
PR analizės (`refs/pull/N/head`, ties HEAD įrašu), kurių įspėjimo numeris nėra atviras bazinėje
šakoje. Procesas nepavyksta tik tada, kai PR įveda bent vieną įspėjimą ir bazinis skaičius kartu
su įvestais įspėjimais viršija `metrics.codeqlAlerts.value`. Jis laukia iki
`CODEQL_RATCHET_WAIT_SECONDS` (900 abiejuose procesuose; `--wait` turi pirmenybę prieš šią
reikšmę), tikrindamas kas 60 sek., kol bus atlikta HEAD analizė. 5xx klaida pakartojama vieną
kartą. Jei analizės nėra arba įvyksta kita API klaida, procesas grįžta į toliau aprašytą leidimo
apimtį ir tai nurodo žurnale. Kai bazinis skaičius jau viršija ribą, PR apimtis PR patikroje
išveda `::warning` anotaciją („release over the CodeQL ceiling: N > M“), bet PR nesustabdo.
PR rezultatą vietoje galima atkurti naudojant
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kur blokuoja leidimo apimtis.** Leidimo apimtis skaičiuoja numatytosios šakos atvirus įspėjimus
ir lygina juos su riba. Ji blokuoja tik siuntimus į `main`: `ci.yml` ir `quality.yml` vykdomi
siunčiant pakeitimus tik į `main` ir `omni-queue/**`, veiksmas `omni-queue` kandidato atveju
turi `continue-on-error`, o Release-Green tai užregistruoja kaip DRIFT elementą, kuris niekada
nesukuria base-red. Todėl iki `main` leidimo ribos viršijimas nieko neblokuoja: du PR, kurių
kiekvienas prie bazės su 5 įspėjimais prideda po vieną, abu praeina, o leidimas pasiekia 7 be
raudonos patikros — vėlesniuose PR lieka tik `::warning`. Pasirenkamas
`validate-release-green.mjs --codeql-hard` (pagal numatytuosius nustatymus išjungtas; sprendžia
savininkas) išmatuotą skaičių, viršijantį ribą, padaro HARD, todėl sukuria base-red problemą,
sulaikančią sujungimus. Praleistas matavimas lieka DRIFT. Įjungus tai faile
`nightly-release-green.yml`, validavimo veiksmui taip pat reikalingi
`security-events: read` ir `GH_TOKEN`. Be jų ratchet praleidžiamas, o elementas praneša
„not measured“.

Leidimo apimtis skaito **saugyklos būseną, atnaujinamą pagal tvarkaraštį — ne pagal kiekvieną PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` praneša
`state: configured`, `schedule: weekly`: tai GitHub numatytosios sąrankos skenavimas, o ne
analizė po kiekvieno siuntimo. Pasekmė: po PR, kuris ištaiso įspėjimus, sujungimo leidimo apimtis
toliau nuskaito seną, didesnį skaičių, kol paleidžiamas kitas suplanuotas skenavimas. Atviri PR
vertinami PR apimtyje, todėl pasenęs leidimo skaičius jiems nebesukuria raudonos būsenos.

**Rankinis atnaujinimas**: `gh workflow run codeql.yml --ref release/vX.Y.Z` pakartoja analizę ir
per kelias minutes iš naujo paskelbia įspėjimus. Pirmiausia perskaitykite `.github/workflows/codeql.yml`
— jo antraštėje paaiškinta, kad jis yra skirtas tik `workflow_dispatch` **dėl konflikto su
GitHub „default setup“** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Norint vėl įjungti `push`/`pull_request`/
`schedule` paleidiklius, pirmiausia reikia **savininko veiksmo**: Settings → Code security →
CodeQL: Default → Advanced. Nepridėkite `schedule:` paleidiklio neįjungę šio nustatymo —
tokiu atveju jis tik sukurs nesėkmingus vykdymus.

**Sugriežtinkite bazinę reikšmę, kai skaičius sumažėja** — `node scripts/check/check-codeql-ratchet.mjs
--update` įrašo naują išmatuotą skaičių į `quality-baseline.json` →
`metrics.codeqlAlerts.value`, kad ratchet tyliai neleistų regresuoti iki senos ribos. Veikiantis
pavyzdys (2026-09-02/03): PR #12502 ištaisė 7 tikrus įspėjimus (iš 13 iki 6 išmatuotų atvirų);
PR #12530 sugriežtino fiksuotą bazinę reikšmę nuo 11 iki 6, kad ji sutaptų; tada likę 6 buvo
atmesti su kiekvieno įspėjimo pagrindimu, sumažinant atvirų įspėjimų skaičių iki 0.

**Atmetimus sprendžia operatorius (Hard Rule #14)** — niekada neatmeskite CodeQL įspėjimo,
jo atmetimo komentare neužrašę techninio pagrindimo: `won't fix`, jei to reikalauja
aukštesnio lygio protokolas, `used in tests`, jei tai testų įvesties elementas, `false positive`,
jei tai sanitarizavimo atvejis, kurio CodeQL nemato (pavyzdys:
`docs/security/ERROR_SANITIZATION.md`).

## Testų pakartotinių bandymų politika (WS5.4, v3.8.49)

Pakartotinis bandymas taikomas kiekvienam vykdytojui atskirai, o ne visiems visuotinai — visuotinis pakartotinis bandymas tikras regresijas paverčia nematomais nestabiliais testais:

| Vykdytojas       | Politika                                                                                                                                                                  | Kodėl                                                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI aplinkoje tik `retries: 2`, su `trace: on-first-retry`                                                                                                                 | Naršyklės ir tinklo laiko parametrai iš tiesų yra nedeterministiniai; bet koks pakartotinis bandymas su sekimo įrašu nestabilų testą paverčia diagnozuojamu artefaktu |
| Vitest           | JOKIO visuotinio pakartotinio bandymo. Įrodytai nestabiliam testui taikomas aiškiai nurodytas pakartotinis bandymas konkrečiam testui (matomas pakeitime, peržiūrimas PR) | Užtikrinama, kad karantino sąrašas būtų saugomas repozitorijoje ir niekada nebūtų nepermatomas                                                                        |
| node:test (unit) | JOKIO pakartotinio bandymo, niekada                                                                                                                                       | Nestabilus vieneto testas yra testo klaida — ją reikia ištaisyti, o ne paleisti testą iš naujo                                                                        |

Numatyti SLO, kai bus surinkti nestabilių testų telemetrijos duomenys (WS5.2/5.3): <1 % nestabilumo dažnis vienam testui
(„taisyti nedelsiant“ slenkstis), ≥95 % sėkmingų paleidimų dalis viename konvejeryje. Pramonėje naudojamos orientacinės reikšmės —
jas reikia iš naujo sukalibruoti pagal mūsų pačių matavimus.

## Leidimo lygmens kartelės nuokrypis (WS5.5, v3.8.49)

Kai kartelė (failo dydžio, sudėtingumo, eslint įspėjimų) regresuoja GRYNAME leidimo
viršūnės taške, t. y. ją pablogino SUJUNGTŲ pakeitimų VISUMA, o nė vienas atskiras PR
savo šakoje regresijos neatkuria, pataisą turi atlikti **leidimo vadovas, vieną kartą,
leidimo šakoje**: pirmenybę teikite išskyrimui / pertvarkymui; bazinę reikšmę iš naujo
nustatykite tik pateikę dokumentuotą pagrindimo įrašą. Niekada neperkelkite kombinacinio
nuokrypio į pakeitimo autoriaus PR ir niekada iš naujo nenustatykite bazinės reikšmės
kiekvienam PR (tai paslepia tikras regresijas). Pirmiausia atskirkite priežastį: prieš
manydami, kad ją sukėlė jūsų PR, atkurkite nesėkmę pagal gryną viršūnės tašką
bandomajame worktree.

## Sugeneruoti failai ir išvestinės bazinės linijos (įrašomos leidimo išleidimo metu)

2026-11-13 planas („išvestiniai skaičiai ir tekstai išsprendžiami tik išleidimo metu“): funkcijos PR pakeičia
**šaltinį** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, įgūdžių katalogą,
nemokamo lygio katalogą, naują e2e specifikaciją. Jis iš šio šaltinio nesugeneruoja iš naujo apskaičiuojamų failų
ir neįrašo išmatuoto pagerėjimo į bazinę liniją. Šie failai perrašomi vieną kartą, atliekant leidimo
atnaujinimą (`release:refresh-derived`) arba vykdant naktinį atnaujinimo PR. Iki tol kiekvienas gretutinis
PR turėdavo savo iš naujo sugeneruotą kopiją, kuri konfliktuodavo su kitu suliejimu (2026-11-13: 30 iš 321 atviro
PR perrašė `PROVIDER_REFERENCE.md`, o 26–28 perrašė README diagramas).

**Apsauga.** `check:pr-derived-paths` (`pr-test-policy` užduotis) sustabdo funkcijos PR, kuris keičia
failą iš šeimos, nurodytos `config/quality/derived-paths/`:

| Šeima       | Failai                                                                                                                                                                                                                                                       | Perrašo                                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvylika sugeneruotų README SVG; `skills/*/references/**`; `SKILL.md` failai, neturintys pasirinktinio bloko | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Rašytojams (`release/v*`, `chore/derived-*` ir bazinėms linijoms skirtiems `chore/bank-ratchet-*`) taikoma išimtis; taip pat
išimtis taikoma PR, kuris keičia tik vieną šeimą ir jos susijusius failus (šeimai `generated`: generatorių
skriptus, jų testus, agento įgūdžių įvestis — `src/shared/constants/agentSkills.ts`, ranka rašomą `skills/**`
dokumentaciją, `docs/openapi.yaml` — ir `changelog.d/**`), pavyzdžiui, herojaus išdėstymo pakeitimą su iš naujo
sugeneruotu SVG arba įgūdžių pataisą, kurios testas skaito iš naujo sugeneruotus `SKILL.md` failus. `SKILL.md` su
ranka parašytu `<!-- skill:custom-start -->` bloku nepriklauso šeimai: jo pasirinktinį bloką galima redaguoti šalia funkcijos.

Našlaičių valymas taip pat nevertinamas pagal šeimas: PR gali ištrinti `docs/i18n/<locale>/<doc>`, kai suliejimo bazėje
buvo ši kopija, o `<doc>` nebeegzistuoja PR šakoje, ir gali redaguoti `.i18n-state.json` tik tam, kad pašalintų tokius
dokumentus iš `sources`. Apsauga šiuos failus išvardija skiltyje `orphan-cleanup`. Dokumento kopijos, kuris vis dar
egzistuoja, ištrynimas išlieka pažeidimu: joks kitas konvejeris neseka šios būsenos, o `llm.txt` ir `CHANGELOG.md`
kopijos turi savo rašytojus.

**Patikros pagal vartų režimą** (`scripts/check/lib/gateMode.mjs`; pagalbinė funkcija
`scripts/check/lib/derivedArtifactScope.mjs`):

| Patikra                                                                        | `release` (push, tvarkaraštis, leidimo PR, vietinis paleidimas)                                   | `pr` (funkcijos PR, eilės paketas)                                                                                                                                                                                                |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                      | kiekvienas įgūdis turi sutapti su generatoriaus išvestimi                                         | tik tie įgūdžiai, kurių sugeneruotą tekstą (už pasirinktinio bloko ribų) arba `references/` pakeičia PR; kitu atveju `SKIP reason=pr-mode`                                                                                        |
| `check:generated-artifacts` (README SVG ir e2e laikai; reikia visos istorijos) | kiekvienas SVG turi sutapti su jo generatoriumi; kiekvienai specifikacijai turi būti laikų įrašas | tik tie artefaktai, kuriuos pakeičia PR; likusiems taikoma `SKIP reason=pr-mode`; jei nėra bazės skirtumui → vertinamas kiekvienas artefaktas (saugiai atmetama)                                                                  |
| README SVG baitų palyginimo testai (`tests/unit/docs/readme-*-svg.test.ts`)    | kiekvienas SVG                                                                                    | tik tas SVG, kurį pakeičia PR, kai bazė išsprendžiama; `test-unit` paviršutiniškame PR išsiregistravime bazės nėra, todėl testas praleidžiamas su `SKIP reason=base-unresolved`, o `check:generated-artifacts` atlieka palyginimą |
| e2e laikų išsamumas (`tests/unit/balance-e2e-shards.test.ts`)                  | kiekviena specifikacija turi įrašą                                                                | tokia pati taisyklė kaip SVG testams (naujai specifikacijai taikomas medianinis svoris)                                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                                  | neįtraukto bankan patobulinimo atveju nepavyksta (išskyrus `_policy`)                             | apie patobulinimą pranešama, bet jis niekada nelaikomas nesėkme; regresija vis tiek laikoma nesėkme                                                                                                                               |

Išleidimo režimas išlaiko šių patikrų verdiktus, išėjimo kodus ir pranešimus, buvusius prieš
padalijimą; daugiausia pridedama viena eilutė, nurodanti išspręstą režimą (`[agent-skills-sync] mode=release (auto: local run)`).
Testai praleidžiami per node:test parinktį `{ skip: releaseOnlyUnlessTouched(...) }`, kurią
`check:test-masking` pateikia tik ataskaitų bloke (tai nėra nei `.skip(`, nei `{ skip: true }`, todėl
nelaikoma priverstiniu praleidimu). `check:generated-artifacts` vykdoma ten, kur bazė išsprendžiama:
`lint` užduotyje (`fetch-depth: 0`), iškart po `check:agent-skills-sync`. Vietiniame paleidime
`npm run check:generated-artifacts -- --mode=pr` parodo, ką šis veiksmas vertina PR atveju. Teikėjų
sumos kryžminis patikrinimas, kurį atlieka `check:docs-counts` („Provider reference total (doc vs live modules)“),
yra skaičių patikros dalis ir vadovaujasi tik jai taikomais režimais.

Tyčia nepriskirta jokiai grupei: žmonių sprendžiami politikos failai (`gate-manifest.json`, leidžiamų
elementų sąrašai, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) ir ribos, kurias
funkcijos PR gali turėti pakeisti kartu su kodu (`quality-baseline.json` metrikų įrašai,
tipų tikrinimo / failų dydžio / sudėtingumo bazinės reikšmės, `eslint-suppressions.json` — išvalomas
išankstinio įvykdymo ESLint paleidimo metu, kai PR ištaiso užfiksuotą pažeidimą). `src/i18n/routeNamespaces.generated.json` taip pat
yra sugeneruotas, bet funkcijų PR išlieka: programa jį importuoja vykdymo metu, todėl jis negali laukti atnaujinimo.

## Kartelės sumažinimų užfiksavimas — mažėjimo kryptis (#8584)

Kartelė automatizuota tik iš dalies, ir būtent netinkama jos dalis. Viršutinės ribos
**didinimas** yra rankinis JSON redagavimas, trunkantis dešimt sekundžių ir greičiausiai
atblokuojantis nesėkmingą PR. Norint ją **sumažinti**, kas nors turi paleisti `--update`
ir įtraukti rezultatą į commit — o iki užduoties `bank-ratchet-shrinks` įdiegimo jokia
darbo eiga to nedarė. Išmatuotos pasekmės (2026-07-25): 18 fiksuotų failų jau neviršijo
naujiems failams taikomos 800 eilučių ribos, o blogiausias neatitikimas siekė 132×
(`src/shared/validation/schemas.ts`, 19 eilučių su 2,523 riba); sudėtingumo viršutinė
riba per maždaug 37 bazinės reikšmės atnaujinimo pastabas pakilo `1794 → 2169`, o
sumažėjo tiksliai vieną kartą (−1); be to, „kitame cikle sugriežtinti naudojant
`--update`“ buvo parašyta 31 kartą, bet įvykdyta vieną kartą. Riba, išliekanti ilgiau
nei ją nulėmęs kodas, kiekvieną užbaigtą išskaidymą tyliai paverčia augimo leidimu tam,
kas failą redaguos vėliau.

`nightly-release-green.yml` → užduotis **`bank-ratchet-shrinks`** uždaro šį ciklą:

|             |                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| Paleidžiama | pagal `schedule` (3× per dieną) + `workflow_dispatch` — sąmoningai **ne** pagal `push`                           |
| Matuoja     | aukščiausią `release/vX.Y.Z`, naudodama tokią pačią skyrą ir įterpimo apsaugą kaip `release-green`               |
| Įrašo       | `check:file-size --update` ir `check:complexity-ratchets --update` (abu dėl savo konstrukcijos gali tik mažinti) |
| Patikrina   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Pateikia    | vieną visada aktualų PR į leidimo šaką — priverstinai atnaujinamą, niekada nekuriantį perteklinių PR             |

Sumažinimai fiksuojami paketais, o ne po kiekvieno push, nes tam nėra delsos reikalavimo
(pakanka sumažinimą užfiksuoti per 8 val.), o vykdant po kiekvieno sujungimo PR šaka būtų
pakartotinai kuriama per sujungimo kampanijas ir kiekvieną kartą reikėtų vykdyti visą
ESLint patikrą. Aptikimas ir toliau vykdomas per push (`release-green`); paketais
atliekamas tik fiksavimas.

### Saugos tikrintuvas

Užduotis bazines reikšmes keičia be priežiūros, todėl būtent `verify-ratchet-bank.mjs`
užtikrina, kad tai būtų priimtina. Jis palygina medį po `--update` su `HEAD` ir
**nutraukia užduotį dar prieš sukuriant bet kokį commit** — neatverdamas jokio PR —
nebent kiekvienas pakeitimas yra vienas iš šių:

- `frozen` / `testFrozen` skaitinė reikšmė **sumažinta** arba **pašalinta**
- `complexity-baseline.json` → `count` **sumažinta**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **sumažinta**

Visa kita laikoma nesėkme: skaičiaus didinimas, įrašo pridėjimas, `cap` / `testCap`
keitimas arba `_rebaseline_*` pastabos ištrynimas / perrašymas (šios pastabos yra audito
seka, paaiškinanti kiekvienos viršutinės ribos priežastį, ir saugomos tame pačiame
`frozen` objekte kaip failų įrašai). Robotas, galintis padidinti ribą, būtų akivaizdžiai
blogesnis už esamą padėtį. Regresijos apsauga: `tests/unit/verify-ratchet-bank.test.ts`.

Užduotis niekada nevykdo push į `release/*` — PR sujungia žmogus, todėl klaidingas
matavimas negali būti įtrauktas be peržiūros.

## Leidžiamų sąrašo politika

Kiekvienam vartams, kuris negali sugesti dėl jau esamų pažeidimų, naudojamas fiksuotas leidimų sąrašas (pvz., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika yra tokia:

**Pašalinkite pagrindinę priežastį; naudoti leidžiamųjų sąrašą tik tada, kai pažeidimas jau yra ir jo negalima ištaisyti tame pačiame PR.**

Pridedant įrašą į leidimų sąrašą:

1. Įtraukite komentarą su pagrindimu.
2. Nurodykite stebėjimo problemą (pvz., `// #3498 — Phase 2 feature, not yet implemented`).
3. Pašalinkite įrašą tame pačiame PR, kuris ištaiso pažeidimą — Pasenęs įrašas, kuris nebeslopina aktyvaus pažeidimo, pats savaime yra defektas (6A.3 pasenęs vykdymas neleis našlaičio leidimų sąrašo įrašo, kai jis bus įdiegtas).

Daryk** ne** pridėkite leidimų sąrašo įrašus, kad testai praeitų greičiau. Žalieji vartai su augančiu leistinų sąrašu yra klaidingas kokybės jausmas.

### Kai jūsų PR vartai sugenda

1. **Atidžiai perskaitykite vartų išvestį** — tiksliai nurodo, kuris failas ar simbolis pažeidė taisyklę.
2. **Ištaisyti pažeidimą** — dauguma vartų yra deterministiniai failų sistemos patikrinimai, kurie praeina, kai tik kodas yra teisingas.
3. **Jei pažeidimas yra iš anksto** (ty jūs jo neįvedėte, bet dabar uždengia vartai): pridėkite leidžiamųjų sąrašo įrašą su pagrindimo komentaru ir sekimo problema.
4. **Jei vartai yra reketas** (aprėptis, ESLint įspėjimai, dubliavimas, sudėtingumas): jūsų pakeitimas pablogino metriką. Išspręskite pagrindinę problemą arba (retai) paleiskite `npm run quality:ratchet -- --update` jei pakeitimas yra tyčinis ir metrikos pablogėjimas yra priimtinas — bet dokumentuokite kodėl PR apraše.
5. **Patariamieji vartai** (`continue-on-error: true`) yra informaciniai — jie neblokuoja sujungimo, bet rodomi CI suvestinėje. Vis tiek pataisykite juos.

---

## Naujos patikros pridėjimas

1. Sukurkite `scripts/check/check-<name>.mjs` (arba `.ts`). Politiką tikrinančios patikros baigiamos kodu 0/1.
   Slenkstinės patikros perduoda metriką į `quality-metrics.json` per `collect-metrics.mjs`.
2. Į `package.json` pridėkite `"check:<name>": "node scripts/check/check-<name>.mjs"`.
3. Prijunkite ją `.github/workflows/ci.yml` faile prie tinkamos užduoties
   (politika → `lint` arba `docs-sync-strict`; slenkstinė patikra → `quality-gate`).
4. Jei ji turi leidžiamųjų sąrašą, pritaikykite `reportStaleEntries()` iš
   `scripts/check/lib/allowlist.mjs`, kad pasenę įrašai būtų aptinkami automatiškai.
5. Parašykite testą kataloge `tests/unit/build/`, apimantį patikros aptikimo logiką.
6. Atnaujinkite šį dokumentą (pridėkite eilutę į atitinkamos užduoties lentelę).

---

## Agentų įrankiai: LSP cikle (pasirenkama)

Be CI patikrų, „OmniRoute“ pateikia **pasirenkamą** `agent-lsp` karkasą
(projekto lygmens `.mcp.json`, 7 etapas, 15 užduotis). Sukurkite `.mcp.json`,
kad programavimo agentams būtų pasiekiamas TypeScript kalbos serveris ir jie galėtų išspręsti simbolių /
diagnostikos problemas **prieš** rašydami kodą — tai kompiliavimo prieš teiginį papildinys
`typecheck:core` patikrai, pašalinantis „išgalvotų simbolių“ klaidas jų atsiradimo vietoje. Jis sąmoningai
neįkeliamas automatiškai (MCP↔LSP tarpinį sprendimą pasirenkate ir patikrinate patys); netinkamas įrašas tik užregistruoja
prisijungimo klaidą ir niekada nenutraukia seansų.

---

## Racionalizavimo darbų sąrašas (ROI peržiūra — 9 etapas, 3 banga)

Šis sąrašas buvo sutikrintas su `ci.yml` 2026-06-17 (ankstesnėje versijoje nebuvo
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Sutikrinto rinkinio ROI peržiūra
nustatė toliau nurodytus racionalizavimo kandidatus. **Sujungimai yra mechaniniai CI
pakeitimai; perjungimai ir pašalinimai yra operatoriui palikti politikos sprendimai.**
Kol kas niekas iš toliau nurodyto sąrašo netaikoma.

**Taip pat aukščiau neaprašyta** (patariamoji, mažai informatyvi): `docs-lint` užduotis
(markdownlint + Vale, visai užduočiai taikoma `continue-on-error`) ir atskiros skenerių
darbo eigos `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` yra
`quality-baseline.json`, tačiau `ci.yml` jis nesusietas su blokuojančiu slenksčio
tikrinimu — ši metrika šiuo metu yra nenaudojama.

### Sujungimas / dublikatų šalinimas (mechaninis, mažesnė rizika)

Kiekvienas kandidatas buvo patikrintas pagal aktyvią vartų būseną 2026-06-17
(pasitikėk, bet patikrink); paaiškėjo, kad keli „akivaizdūs“ sujungimai slepia skolą ir
**nėra tiesiogiai pritaikomi**.

- **`check:docs-sync` vykdomas du kartus** — atskirai `lint` užduotyje ir dar kartą `check:docs-all` viduje (`docs-sync-strict`) bei husky pre-commit kablyje. ✅ **ATLIKTA** — atskiras `lint` iškvietimas pašalintas.
- **CVE skenavimas** — ❌ **NEŠVARUS sujungimas.** `audit:deps` blokuoja aukšto ir kritinio lygio įspėjimus (ne PR vykdymuose ir tuose pull request, kuriuose keičiama priklausomybių deklaracija) bei nebaigtus auditus visuose penkiuose lockfile. `check:vuln-ratchet` (osv) nutrūksta, kai nustatoma _regresija_, palyginti su repozitorijoje esančia bazine linija, ir atmeta trūkstamus matavimus, kai jie privalomi. Abu patikrinimus reikia išlaikyti, kad būtų išsaugota fiksuota npm grėsmės lygio riba, nepriklausomi paketų audito įrodymai ir OSV bazinės linijos patikra.

### Priklausomybių įspėjimų išimtys

`config/quality/dependency-audit-exceptions.json` saugo įspėjimus, kuriuos
`audit:deps` ir `check:vuln-ratchet` laikinai netaiko, kol pataisa negali būti pateikta
(`scripts/lib/dependency-audit-exceptions.mjs`).
Įraše nurodomas vienas paketas, kurio versija mažesnė už nurodytą, jam taikomi GHSA
identifikatoriai, kūrimo priklausomybės, kurioms leidžiama jį reikalauti, `expiresAt`,
stebėjimo užduotis ir priežastis. Įrašas taikomas tik tada, kai:

- kiekviena paketo kopija, kurios versija šiame lockfile mažesnė už pataisytą, yra `dev: true` ir jos reikalauja tik išvardytos kūrimo priklausomybės (produkcinis kelias priverčia vartus nepraeiti);
- įspėjimas yra išvardytas ir nėra kritinis (naujas arba kritinis įspėjimas vis tiek blokuoja);
- jo galiojimas nepasibaigęs, o naujausi `retireWhenLatest` leidimai dar nepriklauso nuo pataisytos pagrindinės versijos.

Įrašo pridėjimas arba jo galiojimo pratęsimas yra savininko sprendimas. Dabartinis įrašas:
`tar`, kurio versija mažesnė nei 8.0.0 (#21921).

- **Ciklų aptikimas** — ✅ **ATLIKTA** (#15159 G-01/G-02). Senajame tekste čia `check:cycles` buvo vadinamas „žaliu, kuruojamu“ vartų patikrinimu, o jo išlaikymas blokuojančiu buvo grindžiamas tuo, kad `check:circular-deps` (dpdm) pranešė apie 91 ciklą. Šis žalias rezultatas buvo **klaidingas**: `check:cycles` skenavo 5 pakatalogius (450 failų), atpažino tik statinius `import|export … from` ir atmetė visus `@/` bei `@omniroute/open-sse/` specifikatorius, todėl negalėjo aptikti dinaminių importų ir aliasų ciklų, kurie sudarė didžiąją dalį repozitorijos ciklų. Pataisyta: vartai dabar pereina per `src` + `open-sse` (5023 failus), renka specifikatorius iš TypeScript AST (todėl `import("…")` įskaičiuojamas, o tipo pozicijoje esantis `typeof import("…")` — ne) ir išsprendžia tsconfig `paths`. Aptinkami **14** ciklų, o ne 0. Kadangi 14 iš anksto egzistavusių ciklų negalima ištaisyti vartų PR, `check:cycles` dabar yra **slenksčio tikrinimas** (`--ratchet`, riba `metrics.cycles.value = 14` faile `quality-baseline.json`, `direction: down`) — jis blokuoja bet kokią _regresiją_, o skaičius gali tik mažėti. CI vykdo `npm run check:cycles:ratchet`. Mažinimas vykdomas kartu su **A-01**. `check:circular-deps` (dpdm) lieka patariamuoju antruoju vertinimu.
- **Sudėtingumas** — ✅ **ATLIKTA** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): vienas ESLint perėjimas, skaičiuojama pagal ruleId, todėl ciklomatinių rodiklių, maksimalaus eilučių skaičiaus ir kognityvinių bazinių reikšmių tikrinimai lieka nepriklausomi; atskiri `check:complexity` / `check:cognitive-complexity` paliekami vietiniam `--update` vykdymui.
- **`/api` apsauga nuo haliucinacijų** — ✅ **ATLIKTA** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): vienas `src/app/api` FS inventorizavimas, openapi-routes + docs-symbols ir toliau pateikia nepriklausomus rezultatus; atskiri patikrinimai paliekami vietiniams vykdymams.
- **`check:node-runtime` vykdomas 11 užduočių** — ⚠️ **maža ROI.** Kiekviena iš jų naudoja atskirą vykdyklę, o pats patikrinimas trunka <1 s; bendra sutaupoma trukmė ~10 s, tačiau prarandama pigi kiekvienos užduoties apsauga. Neverta dėl tokio pakeitimo.
- **`typecheck:noimplicit:core` CI lint etape** — ✅ **pašalinta iš lint užduoties** (buvo patariamoji, taikant `continue-on-error`); blokuojamą tipų paviršių tikrina `typecheck:core` + `check:type-coverage`. Vietinis scenarijus išsaugotas.

### Perjungti / nuspręsti (operatoriaus politika)

- `check:openapi-security-tiers` (patariamasis) — ❌ **negali būti švariai perjungtas.** Jis baigiasi 0, tačiau įspėja, kad kelioms `traffic-inspector` maršrutų užklausoms, esančioms `LOCAL_ONLY_API_PREFIXES`, trūksta `x-loopback-only: true` anotacijos. Kad būtų galima tai įjungti kaip privalomą reikalavimą, pirmiausia reikia pridėti šias anotacijas į `openapi.yaml`.
- `typecheck:noimplicit:core` (patariamasis) — didžiąja dalimi dubliuojamas blokuojančio `check:type-coverage` slenksčio tikrinimo. Perjungti į slenksčio tikrinimą arba pašalinti perteklinį antrą `tsc` vykdymą.
- `test:vitest:ui` (dabar **blokuojantis**) — iš anksto egzistavę nepraėjimai aiškiai neįtraukti į `vitest.config.ts`, juos lydint stebėjimo komentarams `// #8618`; nauji nepraėjimai užduotį sustabdo.
- `check:secrets` (gitleaks, blokuojantis slenksčio tikrinimas, užšaldytas ties 3 dokumentuotais klaidingais teigiamais rezultatais) — įtraukti šiuos 3 į leidžiamų išimčių sąrašą, kad skaičius pasiektų 0, arba perkelti į patariamąjį režimą. Persidengia su GitHub savuoju slaptų duomenų skenavimu + `check:public-creds`.
- `check:pr-evidence` (blokuojantis, ieškantis PR teksto turinyje) — didelė klaidingų teigiamų rezultatų rizika; jį pašalinus susilpnėtų Hard Rule #18 vykdymas, todėl tai tikras politikos sprendimas.
- `semgrep` (atskiras patariamasis) — persidengia su CodeQL OWASP šeimoms skirtuose patikrinimuose; susieti jo bazinę liniją su slenksčio tikrinimu arba pašalinti.

## Susijusi dokumentacija

- Tiekimo grandinė (kilmė, SBOM, trivy, rezultatų kortelė): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — raktų rinkinio pariteto vartai

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, darbas `i18n-ui-coverage`). Lygina kiekvieno `src/i18n/messages/<locale>.json` lapų raktų rinkinį su `en.json` ir sugenda bet kuriame nėra arba papildomame lape, neatsižvelgiant į tai, kada raktas buvo pridėtas. `__MISSING__:` vietos žymekliai laikomi esamais (jų turinys yra santykio vartų reikalas). Tai yra absoliutus dviejų diff-based/percentage vartų papildymas: `check-ui-keys-coverage` užtikrina 80 % žemiausio lygio kiekvienoje lokalėje (43 nėra raktų iš ~ 13 000 vis dar skaitoma 99,7 %), o `check-new-key-coverage` vertina tik tuos klavišus, kuriuos PR prideda prie `en.json`. Lokalės paketas sugeneruojamas iš `en.json` tos dienos, kai buvo nupjauta jos šaka, ir verčiama kelias dienas, o bazė nuolat prideda raktų; PR paketas neprideda jokio klavišo, todėl abu broliai ir seserys tylėjo, kai 1 partija (#13044) sumažino 43 klavišus devyniose lokalėse, o 2 partijos (#13660) – 10 klavišų aštuoniose (2026-09-15). Pataisykite raudoną su `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` lapas reiškia, kad šaltinis jį numetė — `sync-ui-keys` numeta (`--prune-extra`, numatytasis). `--warn` praneša be klaidų. `--catalog=cli` atlieka tą patį palyginimą per `bin/cli/locales` (`npm run i18n:check-keys:cli`); abu žingsniai gyvena darbe `i18n-ui-coverage`. Absoliutus patikrinimas taikomas tik išleidimo režimui: funkcija PR mato `SKIP reason=pr-mode`, o pataisa vykdoma leidimo atnaujinimo arba vertimo bangoje, niekada ypatybėje PR; PR, pakeičiantis lokalių katalogus, kiekvienas iš jų vertinamas pagal sujungimo bazę (žr. „Du režimai“ užduotyje `i18n-ui-coverage`).

### `check-new-key-coverage` — new-key i18n vartai

`check-ui-value-drift` sesuo. Tas pagauna anglišką vertę, kuri buvo** perrašytas** o jo vertimai buvo palikti; šis pagauna anglišką raktą, kuris buvo** pridėta** o kai kurios vietos niekada to negavo.

`check-ui-keys-coverage` nemato šios klasės: ji nustato minimalią procentinę ribą kiekvienai lokalei, o vienuolikos nėra raktų iš ~ 13 000, todėl aprėptis yra 99,9%. Kalbos procentas negali išreikšti „ši funkcija išsiųsta neišversta“ — visa funkcija gali patekti į naują lokalę be teksto ir niekada nejudinti numerio.

Įvykis, kurį užkoduoja: 3 Orchestration Canvas fazė išvertė vienuolika klavišų 42 tuo metu egzistavusiose lokalėse. Po kelių valandų ES kalba išleista partija (#13044) perdavė atpirkimą 51 vietovėje, o devyni naujokai (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) jų taip ir negavo. `deepMergeFallback` pakeičia anglų kalba nesantį raktą, todėl gedimo režimas buvo neišverstas UI o ne tuščias UI — real, ir tylus pagal konstrukciją.

Kaip ir jo brolis** nežinantis** , lyginant anglų kalbą sujungimo bazėje su veikiančiu medžiu, todėl iš anksto esamos spragos lieka užšaldytos ir vartams nereikėjo persikelti.

**`__MISSING__:<english>` markeris jo netenkina (nuo 2026-09-17).** Anksčiau tai buvo dokumentuotas atidėjimo — vykdymo laikas grįžta į teisingą anglišką — kol aštuonios funkcijos PRs 2026-09-16 pridėjo 61 raktą ir žymeklį įspaudė į visas 65 lokales, o ne išvertė: šie vartai priėmė kiekvieną, niekas neužblokavo PRs, o blokavimo koeficientas - real-transl 3,2 % > 2,5 % + 0,5). Dabar žymeklis vertinamas kaip neesantis vertimas. Išleidimo režimas tik nuo 2026-11-13: funkcija PR mato `SKIP reason=pr-mode`, o išleidus PR (`BASE_REF=origin/main`) vartai įvertina kiekvieną pridėtą ciklo klavišą. Pataisykite raudoną leidimo atnaujinimo arba vertimo bangą naudodami `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` arba visas lokales lygiagrečiai su `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, atskirtas-saugus, atsisako paleisti be `OMNIROUTE_TRANSLATION_*` env). Raktas, kuris turi likti angliškas (prisegtas product/engine/flag pavadinimas), priklauso `scripts/i18n/untranslatable-keys.json`, niekada už žymeklio. `vi` visiškai uždraudžia žymeklius (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — stovi-testo vartai

Failas `vitest.config.ts` `exclude` sąraše yra testas, kuris nepaleidžiamas ir atrodo kaip aprėptis tiems, kurie skaito medį. Už komentaro `// #8618 — pre-existing failure; remove this exclusion when fixed` susikaupė šešiasdešimt du failai. #8618 leidimas buvo uždarytas 2026-08-11, o jo stebimas sąrašas išaugo nuo 45 iki 62, o kiekvienas naujas paveldėjo komentarą, nurodantį negyvą problemą. Kai sąrašas pagaliau buvo išmatuotas failas po failo (#13204),** 51 iš 62 atlaikė dabartinį medį, nepakeitus šaltinio** .

Vartai reikalauja kiekvieno išskyrimo, kuris išsprendžiamas tikrame faile, kad (a) pavadintų sekimo problemą ir (b) būtų rodomas `config/quality/vitest-exclusions.json` su išmatuota būsena, todėl pridėjus vieną yra peržiūrima skirtumai skirtame faile, o ne dar viena eilutė 60 įrašų masyve. Ji sąmoningai pakartotinai nevykdo neįtrauktų testų —, kurie kainuoja ~ 10 minučių ir priklauso periodiniam darbui; inventoriaus įrašai, kada kiekvienas buvo paskutinį kartą matuojamas.
