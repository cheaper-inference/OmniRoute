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

## Gate inventorius ir vykdymo profiliai

### Kandidatų priėmimas

CI ir Quality Gates darbo procesai kiekvienas pateikia stabilų verdiktą: `Gate / CI` ir
`Gate / Quality`. Jų versijuojama priėmimo politika išvardija kiekvieną ankstesnę užduotį kaip
privalomą arba patariamąją. Taikoma privaloma užduotis turi būti sėkminga: trūkstami,
atšaukti, praleisti, laukiantys ir nežinomi rezultatai negali nustatyti PASS. Galiojanti
tik dokumentacijos arba tik katalogo klasifikacija gali padaryti kodo sritį netaikomą;
PR be kodo tokiu atveju privalo vykdyti `test-doc-pinned` užduotį (sąlyga
`pr-without-code`); juodraštinis PR nėra priimtinas kandidatas. Etiketė `hotfix` neatleidžia nuo įrodymų.

Abu darbo procesai apima PR į main/release šakas, siuntimus į `main`, rankinį paleidimą
ir merge-group įvykius. Siuntimas, paleidimas ir merge-group vykdo visą atranką. Siuntimai į
`release/**` jų nepaleidžia (2026-10-18): kiekvienas pakeitimas jau vykdė matricą savo PR,
o sujungtos kombinacijos vykdymas priklauso Release-Green
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork'ai ir merge grupės naudoja hosted vykdiklius
užduotims, kurios kitu atveju rinktųsi self-hosted vykdiklius; prieš diegimą būtina patikrinti,
ar pakanka hosted pajėgumų.

Įprastas PR vykdo greitąją atranką. Priėmimo politikos `full-code` sritys
(paketų artefaktas, Electron smoke, Bun SQLite, ekosistemos ir protokolo klientai) vykdomos tik
Mergify eilės juodraštyje arba per visą paleidimą:
`gh workflow run ci.yml --ref <branch>`. Integravimo rinkinys (`test-integration`, dvi
dalys) paliko šias sritis 2026-11-28 ir vykdomas kiekviename parengtame kodo PR: kol jis buvo
vykdomas tik omni-queue pakete, PR, sugadinęs integravimo testą, atskirai būdavo žalias, o
pakete – raudonas.

Naršyklės E2E (`test-e2e`, devynios dalys, sąlyga `e2e-surface`) paliko jas 2026-11-29 dėl
tos pačios priežasties: #21442 pakeitė valdymo skydelio modalinį langą, savo CI praleido E2E,
o omni-queue pakete nesėkmingai įvykdė specifikaciją. Visas paleidimas vis tiek vykdo ją
kiekvienam skirtumui su kodu, kuris nėra tik testų pakeitimai.
Parengtas PR ją vykdo, o `Gate / CI` jos reikalauja, kai skirtumas paliečia E2E sritį; kiti
PR ją praleidžia. Sritis yra vienas klasifikatoriaus rezultatas, `e2eSurface`
(`touchesE2eSurface()` faile `scripts/quality/classify-pr-changes.mjs`), kurį skaito ir
užduoties `if`, ir priėmimo sąlyga. Jis skaito tai, ką PR pakeičia virš bazinio taško: išsiunčiamo
sujungimo įrašo failus, kuriuos paleidimas išsiregistruoja, palyginti su jo pirmuoju tėvu
(`scripts/quality/pr-merge-files.mjs`, perduodama su `--e2e-surface-from`). Kitos vėliavėlės
skaito `base.sha..head.sha`, o PR, atsilikusiame nuo bazės, tas skirtumas taip pat išvardija,
atvirkštine tvarka, tai, ką bazė pakeitė nuo šakos taško (#21344, 103 pakeitimai atsiliko:
333 failai vietoje 8). Kai sujungimo įrašo sąrašo neįmanoma perskaityti, `e2eSurface` yra
`true`. Sritį sudaro:

- sąsaja: `ui` pakeitimų sritis (`src/app/(dashboard)/**` ir
  `src/shared/components/**`), likusi `src/app/**` dalis be `src/app/api/**` ir be
  maršrutų tvarkyklių (puslapiai už valdymo skydelio ribų, maketai, `globals.css`, klaidų
  puslapiai) ir tiekėjo pateiktas rinkinys `packages/ui-kit/**`; kiekvienu atveju be jų
  testų ir dokumentų;
- įrašai, per kuriuos pereina kiekvienas puslapis: `src/proxy.ts` ir `src/server/authz/**`
  (`authz` konvejeris sprendžia prieigą prie kiekvieno puslapio, įskaitant kelią į `/login`),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` arba
  `@playwright/test` versijos atnaujinimas pakeičia programą arba paties rinkinio vykdyklę),
  `src/i18n/request.ts` ir `src/i18n/routeNamespaces.generated.json`, be jų testų ir dokumentų;
- paties rinkinio failai: `tests/e2e/**`, išskyrus ten esančius `*.test.*` failus
  (`ecosystem`, `protocol-clients` ir `system-failover` priklauso kitoms užduotims; Playwright
  `testMatch` yra `**/*.spec.ts`, todėl svarbios specifikacijos ir greta jų esantys moduliai,
  kuriuos jos importuoja), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` ir `scripts/dev/run-next-playwright.mjs` (serveris,
  kurį paleidžia Playwright).

Tyčia neįtraukta, todėl toks PR vis tiek pirmiausia įvykdo E2E specifikacijas omni-queue pakete:

- vien tik `package.json`: jo scenarijai dažnai keičiami ir nekeičia programos (priklausomybės
  atnaujinimas taip pat pakeičia `package-lock.json`, kuris yra įtraukiamas);
- `public/**`: statiniai failai, kuriuos serveris pateikia tokie, kokie yra;
- `src/i18n/messages/**`: tik katalogo skirtumas nėra kodas, todėl jam nevykdomas E2E užduočiai
  reikalingas kūrimas, o vertimo etapas priklauso leidimui;
- bendro naudojimo kabliai ir saugyklos už šių kelių ribų: jų neįmanoma apriboti kelio
  prefiksu nesudarant importų grafo;
- serverio kodas: `src/app/api/**` ir kiekvienas Next maršruto tvarkyklės failas
  (`route.ts`, `.tsx`, `.js`, `.mjs`) kitur, esančiame `src/app/**`, pavyzdžiui,
  `src/app/a2a/route.ts` ir `src/app/healthz/route.ts`. Tvarkyklė, esanti
  `src/app/(dashboard)/**`, lieka `ui` srityje.

PR, kurie dėl šios sąlygos privalo įvykdyti devynias dalis prieš `Gate / CI`, be paviršiaus
funkcinių PR:

- leidimo PR į `main`, kai tik jis tampa nebejuodraštinis: jo sujungimo įrašas apima visą ciklą;
- sinchronizavimo atgal PR (`main` į kitą `release/vX.Y.Z`), kurių sujungimas įtraukia sąsajos
  failą arba vieną iš pirmiau nurodytų įrašų;
- roboto PR iš `chore/derived-refresh`, kai jis pakeičia `config/quality/e2e-timings.json`.

Kiekvienas JSON kvitas nurodo patikrintą SHA, darbo proceso paleidimą ir bandymą.
CLI atmeta išsiregistravimo ir įvykio SHA neatitikimą. Darbo procesų testai susieja politikos
narystę su verdikto užduoties `needs` sąrašu, kad nauja arba pašalinta sritis negalėtų
nepastebimai dingti. Kvituose nurodomas jų pačių darbo procesas, o ne publikavimas, diegimas
arba esamo patariamojo skaitytuvo vidinės detalės. Abiejų tikrinimo pavadinimų aktyvinimas šakų
taisyklėse yra atskiras administracinis pakeitimas; šių užduočių pridėjimas pats savaime
neapsaugo šakos.

### Sujungimo eilė

> **2026-11-19: Mergify sujungimo eilė panaikinta** (savininko sprendimas). `.mergify.yml` nebeapibrėžia
> eilės ir atmeta Mergify komandas, kurios sujungia arba perrašo pull request'ą.
> Leidimo PR sujungiami rankiniu būdu pagal saugyklos taisyklių rinkinį „Require green gates on the active
> release“ (`Gate / CI` + `Gate / Quality`), kol omni-queue veiks tiesioginiu režimu, o po to – per
> omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Toliau aprašytas Mergify juodraščių tvarkymas
> darbo sekose vis dar yra `ci.yml` ir `quality.yml`, tačiau nauji Mergify juodraščiai nebeatidaromi.

Žymė `queue` siunčia PR į Mergify eilę (`.mergify.yml`). Mergify atidaro juodraštinį PR
šakoje `mergify/merge-queue/`, CI joje paleidžia visą atranką, o pradinis PR sujungiamas,
kai praeina `Gate / CI`, `Gate / Quality` ir `Merge integrity (changelog + generated skills)`.

Pašalinus iš eilės, išsiuntimas ne visada vėl įtraukia PR į eilę. Parašykite jame komentarą
`@mergifyio queue`.

### PR pavadinimo / pagrindinės dalies redagavimai ir tikslinio pagrindo keitimai

`ci.yml`, `quality.yml` ir `api-route-typecheck.yml` klausosi `pull_request` įvykio `edited`,
kurį GitHub siunčia dėl dviejų skirtingų priežasčių:

- **Pagrindo pakeitimas** (tikslinio pagrindo keitimas, kaip per kiekvieną leidimo įšaldymą). Įvykyje yra
  `changes.base`. Paleidimas tikrina galvą naujame pagrinde lygiai taip pat kaip `synchronize`,
  bendroje lygiagretaus vykdymo grupėje, todėl atšaukia pasenusį paleidimą senajame pagrinde.
- **Pavadinimo arba pagrindinės dalies redagavimas** (`changes.title` arba `changes.body`, be `changes.base`). Robotai
  per vieną pull request'ą sukuria kelis tokius įvykius: Mergify įrašo eilės suvestinę į
  savo juodraščius, CodeRabbit – savo suvestinę, o Blacksmith programėlė – savo poraštę. Toks paleidimas
  gauna atskirą lygiagretaus vykdymo grupę (`-metadata-edit-<run_id>`), todėl negali atšaukti tikrojo
  to paties pagrindo paleidimo, o kiekviena užduotis praleidžiama, įskaitant `Merge integrity`. Paleidimas
  užbaigiamas būsena `skipped`.

`edited` įvykis, kuriame nenurodytas nė vienas pakeitimas, paleidžia viską.

Praleistos užduoties pavadinimas nustatomas pagal neįvertintą jos `name:` išraišką, todėl kiekviena užduotis,
kurios patikrą vartotojas skaito pagal pavadinimą (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), turi išraiškos pavadinimą. Praleista
redagavimo paleidimo užduotis tuomet niekada neįgyja reikiamo pavadinimo, o tikrojo paleidimo patikra lieka
naujausia tokiu pavadinimu šakos taisyklėms, Mergify ir omni-queue. Praleista patikra su reikiamu pavadinimu
šakos taisyklėse būtų laikoma sėkminga, o Mergify – nesėkminga; dėl to vienu atveju (2026-11-04) iš eilės buvo
pašalintas #18961. omni-queue neleidžia paleidimui, užbaigtam būsena `skipped`, pakeisti tikrųjų paleidimų
toje galvoje ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Sutartis įtvirtinta `tests/unit/ci-mergify-candidate.test.mjs` ir
`tests/unit/merge-queue/workflows.test.mjs`.

### Išsaugoti priėmimo reduktoriaus įrodymai

`scripts/quality/validate-release-acceptance.mjs` redukuoja pateiktą planą ir jo
manifestus; jis nepatvirtina, kad planas apima visą leidimo procesą.
Jo ataskaitose aiškiai nustatoma `releaseAcceptance: false`, net kai tas planas yra
`VERIFIED`. `release-acceptance.yml` darbo eiga vis dar naudoja šešėlinius duomenų rinkinius, o ne
tikrus kūrimo, paketo, paleidimo ar reklamavimo kvitus.

CLI reikalauja `--evidence-root`, kad patikrintų išsaugotus įrodymus. Failai nustatomi kaip
`<evidence-root>/<artifact_id>/<member>` ir maišomi naudojant SHA-256. PASS įrašas
be įrodymų, trūkstamas arba pakeistas failas, nesaugus kelias ar simbolinė nuoroda neleidžia
patikrinti. Trūkstami failai neprilygsta tuštiems sėkmingiems žurnalams. Esami SHA / paleidimo /
bandymo numerio patikrinimai lieka nepriklausomi: sutampantys baitai negali išgelbėti pasenusio kvito.
Failo vientisumas nėra vykdymo autentiškumo ar artefakto reklamavimo įrodymas.

### Statinės analizės inventorius

Versijuojamas npm pseudonimų inventorius ir statinės analizės narystė yra
`config/quality/gate-manifest.json`. Paleiskite `npm run check:gate-manifest`, kad patikrintumėte
scenarijų pavadinimus ir tikslias komandas pagal `package.json`; papildymai, pašalinimai ir
komandų pokyčiai sukelia klaidą tiek vietiniame kablyje, tiek pakeitimų klasifikavimo užduotyse CI.
Pseudonimas nėra darbo eigos užduotis, matricos egzempliorius ar bandymo atvejis: šie skaičiai
neturi būti pateikiami kaip tarpusavyje pakeičiami.

Naudokite `npm run quality:scan -- --list` arba `npm run quality:scan:fast -- --list`,
kad peržiūrėtumėte pasirinkus pseudonimus jų nevykdydami. Vykdytojas iškviečia npm įvesties tašką,
todėl išsaugoma jo vykdymo aplinka (įskaitant sukonfigūruotą Bun).
Manifestas pseudonimus, nepatenkančius į šiuos profilius, nurodo kaip iškviečiamus atskirai, o
priežiūros komandos tik skaitymo analizės profiliuose yra draudžiamos.

Šie profiliai apima tik statinę analizę. Jie nepatvirtina produkto bandymų,
aprėpties, pakavimo, išorinių patikrų ar visiško kandidato leidimo priėmimo.
Darbo eigos priėmimui naudojami susieti `config/quality/admission-policy.json` ir
`scripts/quality/admission-verdict.mjs`. Leidimo stebėtojo profiliai lieka atskiri;
atitinkamas patikras ir kvitus tikrinkite nepriklausomai. Visos stebėtojo statinės komandos
deklaruojamos `config/quality/release-green-static-profile.json`, įskaitant
`audit:deps`, mutacinių testų atranką ir vertimo patikras. Įkėlimo programa tikrina npm
komandas pagal package.json ir modeliuojamas CI/Quality deklaracijas; ji atmeta pokyčius,
užuot vykdžiusi apvalkalo žetonus kaip argumentus. Reikalinga skaitytuvo SKIP / INCOMPLETE
išvestis negali patvirtinti PASS. Profilyje nurodomos jo išorinės išimtys, jis nepakeičia
talpinamos aprėpties, testų matricų, paketo ar diegimo įrodymų. Toliau pateiktas prozos
inventorius yra nuoroda, o ne įrodymas, kad vartai iš tikrųjų buvo paleisti.

Scenarijai yra `scripts/check/` (politikos vartai) ir `scripts/quality/` (pokyčio ribojimo variklis).
CI pagrindinis tiesos šaltinis yra `.github/workflows/ci.yml`.

### Leidimo PR greitasis kelias (`quality.yml`)

`.github/workflows/quality.yml` papildo CI pagrindinės ir leidimų šakų PR, išsiuntimų į `main`,
dispečerinio paleidimo ir sujungimo grupių atveju. PR naudojami kelio filtrais pagrįsti spartieji
patikrinimai. Visam laikui išjungtas pasikartojantis kūrimas buvo pašalintas; tikrasis kūrimo,
paketo ir paleidimo patikrinimai lieka CI. Vienetų testų rinkinys ir vitest paleidžiami tik CI
(`Unit Tests (N/16)` ir `Vitest`).

| Užduotis                                         | Apimtis                                                                                                                                   | Blokuoja                |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | Dokumentacijos / kodo PR; API dokumentacijos nuorodos ir docs-all                                                                         | Taip                    |
| `Fast Quality Gates`                             | Kodo PR; statiniai patikrinimai, kurių nevykdo jokia ci.yml užduotis, naujo kodo ribos, TS7 ribos, pamiršti gretimų testai (informacinis) | Taip                    |
| `Impacted unit tests (TIA shadow)`               | Kodo PR; vienetų testai, kuriems pakeitimas turi įtakos, kaip įrodymai dėl #8084 (už `Gate / Quality` ribų)                               | Ne                      |
| `Merge integrity (changelog + generated skills)` | Ne juodraštiniai PR; pakeitimų žurnalo ir sugeneruotų įgūdžių sinchronizavimas                                                            | Taip, įskaitant fork'us |

#### Pamirštų gretimų testų ataskaita

`npm run check:forgotten-sibling-tests` paleidžiamas kaip informacinis `Fast Quality Gates` veiksmas ir pakartotinai naudoja
testų poveikio žemėlapio importų sprendiklį.
Kiekvienam pakeistam produkciniam moduliui jis pateikia deterministines
`changed module/symbol -> static consumer -> candidate sibling test` grandines, kai kandidatinio
testo nėra pull request pakeitimų rinkinyje. Markdown suvestinė ir JSON rezultatas išsaugomi kaip
`forgotten-sibling-tests` darbo eigos artefaktas, skirtas kalibravimui prieš bet kokį blokavimo diegimą.

Barelių eksportai ir dinaminiai importai yra tik sprendimo diagnostika; jie niekada nesukuria
blokuojančio radinio. Peržiūrėtos išimtys laikomos faile
`config/quality/forgotten-sibling-allowlist.json`. Kiekviename įraše turi būti nurodytas vartotojas ir kandidatinis
testas, pateiktas konkretus pagrindimas ir pateikta nuoroda į GitHub problemą arba pull request. Netinkamos formos įrašai
traktuojami kaip klaida. Išimtys negali nuslopinti ištrinto kandidatinio testo arba pakeitimų rinkinio, kuriame pridedamas `.skip`/`.todo`;
teiginių susilpninimas ir kitas maskavimas lieka nepriklausomai blokuojamo
`check:test-masking` vartų atsakomybėje.

### Užduotis: `lint`

Paleidžiama kodo pakeitimams priimtuose PR į `main` arba `release/**`. Nesėkmės atveju blokuoja sujungimą.

| Scenarijus (`npm run ...`)        | Tikrina                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Blokuojantis                                 |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Ar Node.js versija patenka į palaikomą intervalą                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Taip                                         |
| `check:cycles`                    | Ciklinius importus visame `src/` + `open-sse/` (paremta AST, išsprendus tsconfig `paths`). Paprastas vykdymas visada baigiasi kodu 1, kai egzistuoja bent vienas ciklas (uždarojo nesėkmės režimo principas nuo #15281), ir pateikia SCC sąrašą. `check:cycles:ratchet` (vykdo CI) blokuoja, kai kiekis viršija `quality-baseline.json` faile esančią `metrics.cycles` ribą — šiuo metu 14, `direction: down`, todėl ji gali tik mažėti (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip (ribojimas)                             |
| `check:boundary`                  | `open-sse → src` susiejimą: unikalius failų tarpusavio importus iš modulio į programą (`scripts/quality/measure-boundary.mjs`; briaunų sąrašas yra v4 branduolio / modulių atskyrimo taisymo darbų sąrašas). Paprastas vykdymas pateikia informacinę ataskaitą (kaip ir `quality:boundary`). `check:boundary:ratchet` (vykdo CI, taip pat įtrauktas į `quality.yml` greitųjų vartų ribojimo ciklą) blokuoja, kai kiekis viršija `quality-baseline.json` faile esančią `metrics.boundaryOpenSseToSrc` ribą — pradinė reikšmė yra išmatuotas 771, `direction: down`; `--update` gali ją tik sumažinti; PR atveju vertinama pagal bazinę šaką (`--base-ref`, žr. toliau)                                                                                                                                                                                                                                                                                                                                                                                                             | Taip (ribojimas)                             |
| `check:route-validation:t06`      | Ar visose maršrutų vietose yra Zod schemos (6 lygio politika)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Taip                                         |
| `check:any-budget:t11`            | Skaičius `@ts-expect-error // any` neviršija biudžeto (11 lygio catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Taip                                         |
| `check:provider-consistency`      | Kiekvienas `providers.ts` teikėjas turi atitinkantį įrašą faile `providerRegistry.ts` (ir atvirkščiai, leidžiamų elementų sąrašo ribose)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Taip                                         |
| `check:model-lifecycle`           | Trys rankiniu būdu prižiūrimos maršrutizavimo lentelės išlieka suderintos su į repozitoriją įtrauktu gyvavimo ciklo momentiniu vaizdu (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nesuteikia balo nė vienam nutrauktam ID, kurį gali nukreipti `REGISTRY`; kiekvienas `BUILT_IN_ALIASES` tikslas yra faile `REGISTRY` ir jo nėra nutrauktų ID momentiniame vaizde; kiekvienas nutrauktas ID, vis dar esantis faile `REGISTRY`, yra persiunčiamas arba įtrauktas į `allowedRetiredInCatalog`; nė vienas `DEFAULT_DEGRADATION_MAP` šaltinis ar tikslas tame momentiniame vaizde nėra pažymėtas kaip nutrauktas. Tai neįrodo, kad modelį šiuo metu aptarnauja veikiantis išorinis tiekėjas. Veikia neprisijungus prie tinklo — lyginama su `config/quality/model-lifecycle.json`, kuris rankiniu būdu atnaujinamas naudojant `npm run quality:refresh-model-lifecycle` (reikalingas tinklas; CI sistemoje tai neįtraukta). `allowedRetiredInCatalog` yra laipsniško mažinimo ribotuvas: įrašą pridėkite tik turėdami sekimo užduotį.                                                | Taip                                         |
| `check:fetch-targets`             | Kiekvienas `fetch("/api/...")` kliento pusės `src/` kataloge nurodo tikrą `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Taip                                         |
| `check:deps`                      | Visos `npm install` įdiegiamos priklausomybės visuose repozitorijos `package.json` failuose yra faile `dependency-allowlist.json`; pažymimi nauji neprisekti arba slopsquatted paketai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Taip                                         |
| `audit:deps`                      | Atliekamas visų penkių nepriklausomų užrakto failų (šakninio, Electron, „OpenCode“ papildinių v1/v2 ir teikėjo) npm auditas. Didelio ir kritinio lygio įspėjimai blokuoja užklausą įtraukti pakeitimus į šių šakninių katalogų `package.json` arba `package-lock.json`, taip pat blokuoja kiekvieną ne PR vykdymą (naktinis „Release-Green“ sukuria „base-red“); kitoms užklausoms įtraukti pakeitimus pateikiamas įspėjimas. Peržiūrėtos, galiojimo pabaigą turinčios išimtys faile `config/quality/dependency-audit-exceptions.json` (bendrinamos su `check:vuln-ratchet`) gali apimti sąraše nurodytas nekritines kūrimo metu naudojamo paketo rekomendacijas dėl saugumo; žr. toliau esantį skyrių „Priklausomybių rekomendacijų dėl saugumo išimtys“. Trūkstami arba nepavykę auditai laikomi NEBAIGTAIS ir blokuoja procesą. Išlaikomos kiekvienos apimties užrakto maišos ir ataskaitos.                                                                                                                                                                                   | Taip                                         |
| `check:lockfile`                  | `package-lock.json` vientisumas — https registras, vientisumo maišos, be pagrindinio kompiuterio nepaisymų                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip                                         |
| `check:licenses`                  | SPDX licencijų leidžiamasis sąrašas produkcijos priklausomybėms                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Taip                                         |
| `check:tracked-artifacts`         | Jokių kompiliavimo artefaktų / įrašytų `node_modules` simbolinių nuorodų (taip pat vykdoma husky pre-commit metu; pre-push sąmoningai yra minimalus — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Taip                                         |
| `check:ai-attribution`            | Jokių DI / roboto `Co-Authored-By` prierašų ar DI sugeneruotos poraštės PR pakeitimuose, pavadinime arba tekste — Hard Rule #16 (cikle `quality.yml` greitiesiems vartams, skirtame PR→`release/**` — nuskaito įvykio naudingąją informaciją, už PR ribų nieko nedaro — ir tik PR skirtame `ci.yml` lint veiksme, skirtame PR→`main`; taip pat husky `commit-msg` kabliuke; žmonėms bendraautoriams leidžiama; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:vitest-exclusions`         | Kiekviena Vitest išimtis nurodo sekimo užduotį ir yra faile `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Taip                                         |
| `check:file-size`                 | Šaltinio failai (`.ts`/`.tsx` kataloguose `src/`, `open-sse/`, `electron/`, `bin/`) turi neviršyti `cap`, o testų failai (`*.test.ts(x)`) — `testCap`; faile `file-size-baseline.json` įšaldyti failai (`frozen` / `testFrozen`) neturi išaugti virš jame įrašyto dydžio                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Taip                                         |
| `check:error-helper`              | Klaidų atsakymuose vykdyklėse / apdorokliuose naudojami `buildErrorBody()` / `sanitizeErrorMessage()` (Griežta taisyklė #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Taip                                         |
| `check:migration-numbering`       | Migracijos failų pavadinimai: senoji `001`–`241` serija yra užfiksuota, o nauji failai yra `YYYYMMDDHHMMSS_<description>.sql`. Palyginus su PR baze, atmetama pašalinta migracija, pervadinta migracija be suderinamumo įrašo ir ne eilės tvarka esanti arba redaguota migracija, kurios galutinė schema nesutampa. Taip pat vykdoma husky pre-commit kabuke, kai commit įtraukia failą iš `src/lib/db/migrations/` (tikrinami pavadinimai, dublikatai ir užfiksuota serija; palyginimas su baze lieka CI aplinkoje — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:public-creds`              | Už `publicCreds.ts` ribų nėra pažodinių OAuth `client_id`/`client_secret` ar Firebase Web raktų (Griežta taisyklė #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Taip                                         |
| `check:db-rules`                  | Už `src/lib/db/` modulių ribų nėra neapdoroto SQL; nėra barelių importų iš `localDb.ts` (Griežtos taisyklės #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Taip                                         |
| `check:known-symbols`             | Teikėjų vykdyklės, maršrutizavimo strategijos ir vertėjai, užregistruoti jų iškvietimo lentelėse, atitinka diske esančius failus — nėra našlaičių ar nedeklaruotų simbolių                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip                                         |
| `check:route-guard-membership`    | Kiekvienas maršrutas, paleidžiantis antrinį procesą, klasifikuojamas naudojant `isLocalOnlyPath()` (Griežtos taisyklės #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Taip                                         |
| `check:test-discovery`            | Kiekvieną `*.test.ts` / `*.spec.ts` failą saugykloje surenka bent viena testų vykdymo priemonė (kontrolė: našlaičių sąrašas faile `test-discovery-baseline.json` gali tik trumpėti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Taip                                         |
| `check:test-tla-order`            | Nė vienas `node:test` failas kataloge `tests/unit` neužregistruoja testo, nepasiekia aukščiausio lygio `await`, o tada neužregistruoja daugiau testų (#18045; kontrolė: `test-tla-order-allowlist.json` gali tik trumpėti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Taip                                         |
| `check:agent-skills-sync`         | Sugeneruoti agentų įgūdžių artefaktai atitinka jų šaltinio katalogą (nėra neatitikimų). Išleidimo režimu tikrinamas kiekvienas įgūdis; funkcijos PR (`pr` režimu) tikrinami tik tie įgūdžiai, kurių sugeneruotą tekstą jis keičia — žr. [Sugeneruoti failai ir išvestinės bazinės linijos](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:provider-asset-provenance` | Teikėjų logotipai ir ištekliai turi įrašą apie kilmę                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `lint:json`                       | JSON konfigūracijos failai išanalizuojami ir atitinka saugyklos lint taisykles                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `typecheck:core`                  | TypeScript kompiliavimas be klaidų (tik rekomendaciniai įspėjimai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Taip                                         |
| `typecheck:noimplicit:core`       | Griežtas `noImplicitAny` — orientuota į ateitį; daugeliui iš anksto egzistavusių iškvietimo vietų vis dar reikia anotacijų                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | **Informacinis** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, taikomas tik `src/app/(dashboard)/**` sričiai (#7033) — kuruojamas 27 failų `typecheck:core` leidžiamų failų sąrašas neapima nė vieno dashboard TSX failo, o `next build` taip pat niekada netikrina tipų (`next.config.mjs` nustato `ignoreBuildErrors: true`), todėl našlaičių identifikatorių regresijos ten (#6625/#6909) CI buvo nepastebimos. Skirtumai lyginami su užfiksuotu kiekvieno failo / TS kodo skaičiaus baziniu lygiu (`config/quality/dashboard-typecheck-baseline.json`, taikant tą patį pasenusio vykdymo modelį kaip ir `check:known-symbols`) — vartus sustabdo tik NAUJO klaidų skaičiaus viršijimas, palyginti su baziniu lygiu; mažinkite skaičių naudodami `--update`, kai iš anksto egzistavusi klaida ištaisoma.                                                                                                                                                                                                                                                                                                                               | Taip                                         |
| `check:build-typecheck`           | Visos programos produkcinis tipų tikrinimas pagal `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) — paviršius, kurį apima `typecheck:core` 27 failų leidžiamų failų sąrašas, ir dashboard vartai jo neapima. Skirtumai lyginami su `config/quality/build-typecheck-baseline.json`; naujas arba padidėjęs kiekvienos (failas, kodas) poros skaičius sustabdo procesą, o mažesnis skaičius prašo atlikti ratchet. `--update` atsisako veikti, kol paleidimo metu yra nauja arba padidėjusi pora, nebent perduodama `--force-regressions`, ir atsisako veikti, jei naujai nutildomas failas, nebent perduodama `--force-nocheck`, todėl bazinio lygio išplėtimas siekiant gauti žalią rezultatą ir nuolatinio nutildymo suteikimas yra du atskiri sąmoningi veiksmai. Vien tik `--force` atmetama. Be to, kompiliavimo sritis tikrinama, ar joje nėra `@ts-nocheck`, pagal `config/quality/ts-nocheck-baseline.json`, nes jį naudojantis failas nepateikia jokių diagnostikos pranešimų ir kitu atveju būtų nematomas visiems vartams. | Taip                                         |

#### Dvi tipų tikrinimo programos pateikia skirtingus atsakymus

`typecheck:core` ir `check:build-typecheck` kompiliuoja skirtingas programas pagal skirtingas
parinktis, todėl tas pats failas vienoje gali būti be klaidų, o kitoje — pilnas klaidų.

`tsconfig.build.json` nustato `"strict": false`, todėl `noImplicitAny` yra išjungta. Pagrindinė
konfigūracija kompiliuoja kuruojamą 27 failų leidžiamų failų sąrašą su griežtesnėmis
parinktimis ir seka kiekvieno įrašo importų grafiką, todėl failai, kurie niekada nepatenka į
kompiliavimo programą, vis tiek ten patikrinami.

Ši pasekmė svarbi vertinant, ar failas yra tipizuotas: **nulis diagnostikos pranešimų pagal
`check:build-typecheck` nereiškia nulio klaidų**. Pašalinus `@ts-nocheck` iš 26
failų, paaiškėjo, kad 23 iš jų kompiliavimo programoje yra be klaidų; šešiolika iš jų
griežtoje programoje atskleidė apie 120 netiesioginių `any` klaidų. Prieš
vadindami failą švariu, patikrinkite abu.

### Užduotis: `quality-gate`

Vykdoma po `lint` (ji nuskaito lint užduoties ESLint ataskaitą), lygiagrečiai su vienetų testų skaidiniais ir
`test-coverage`: ji nelaukia aprėpties rezultatų. Nesėkmės atveju blokuoja sujungimą.

| Scriptas                     | Tikrina                                                                                                                                                                                                 | Blokuojantis         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `quality:collect`            | Sugeneruoja `quality-metrics.json` (ESLint įspėjimų / klaidų skaičių iš lint užduoties ataskaitos, OpenAPI ir i18n vartotojo sąsajos aprėptį; šioje užduotyje aprėpties ataskaitos nėra)                | Taip (prieš ratchet) |
| `quality:ratchet`            | Kiekviena `quality-baseline.json` metrika, išskyrus `coverage.*`, nėra pablogėjusi (`--allow-missing --except coverage.`; ESLint įspėjimų ≤ bazinės reikšmės)                                           | Taip                 |
| `check:duplication`          | Kodo dubliavimas (jscpd@4) neviršija `quality-baseline.json` bazinės reikšmės                                                                                                                           | Taip                 |
| `check:complexity`           | Failo lygio ciklomatinis sudėtingumas neviršija ribos (pagrindinio ESLint `complexity` + `max-lines-per-function`)                                                                                      | Taip                 |
| `check:cognitive-complexity` | Kognityvinio sudėtingumo ratchet (`eslint-plugin-sonarjs`) — atskiras ESLint paleidimas; CI abu sujungia į vieną `check:complexity-ratchets` veiksmą                                                    | Taip                 |
| `check:dead-code`            | Nenaudojamų eksportų / failų ratchet (knip) nepablogėja, palyginti su bazine reikšme                                                                                                                    | Taip                 |
| `check:compression-budget`   | Glaudinimo etalono biudžetas — kiekvieno variklio žetonų taupymo minimumai nepablogėja                                                                                                                  | Taip                 |
| `check:type-coverage`        | Tipizuoto kodo procento ratchet (`type-coverage`) nepablogėja; iš esmės apima `typecheck:noimplicit:core`                                                                                               | Taip                 |
| `check:codeql-ratchet`       | Atvirų CodeQL įspėjimų skaičius nepablogėja (nuskaitoma per `gh api`; be žetono praleidžiama be klaidos) — atnaujinimo periodiškumą ir rankinį paleidimą žr. toliau esančiame skyriuje „CodeQL ratchet“ | Taip                 |
| `check:type-scale-ratchet`   | Kit tipo skalė: mažesni nei 12 px dydžiai ir `font-bold` tik `src/` kataloge gali tik mažėti (`typeScaleSubFloorSizes`, `typeScaleFontBold`); taip pat naudojama pre-commit kabliuke                    | Taip                 |

#### Aprėpties ratchet vykdomas `test-coverage`

`quality-baseline.json` metrikos `coverage.*` nėra vertinamos `quality-gate`. Užduotis
`test-coverage` („Aprėptis“) jas įvertina pati iškart po veiksmo, kuris sukuria sujungtą
ataskaitą (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` palieka metrikas, kurių pavadinimas prasideda prefiksu, o `--except <prefix>`
  palieka visas kitas metrikas (`scripts/quality/lib/metric-filter.mjs`). Naudojant `--only coverage.`
  rinkiklis nuskaito tik aprėpties suvestinę ir nieko daugiau: nevykdo ESLint perėjimo ir nenaudoja lint
  artefakto, todėl `test-coverage` nepriklauso nuo `lint`.
- Paleidimas `test-coverage` užduotyje yra griežtas: nenaudojama `--allow-missing`, todėl jei
  ataskaitoje nėra bazinės reikšmės `coverage.*` metrikos, užduotis nepavyksta. Jei filtras
  neparenka nė vienos bazinės metrikos (prefikso rašybos klaida), procesas baigia darbą su kodu 2,
  o ne sėkmingai praeina su nuliu metrikų.
- Kiekviena bazinės reikšmės metrika vertinama tiksliai vienoje iš dviejų užduočių;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` nuskaito bazinę reikšmę ir `ci.yml` bei
  nepraeina, kai abi dalys persidengia arba kai kuri nors metrika neįtraukta.

Kodėl pasirinktas skaidymas: anksčiau `quality-gate` laukdavo `test-coverage` tik tam, kad
perskaitytų aprėpties suvestinę, todėl visa užduotis atsidurdavo CI kritinio kelio pabaigoje, o jos
`--allow-missing` nebuvusią aprėpties ataskaitą paversdavo praleistu aprėpties ratchet. Dabar
deterministiniai ratchet vykdomi nepriklausomai nuo to, kas nutinka vieneto testų dalims ar aprėpties
užduočiai. Aprėpties regresija nutraukia `test-coverage` užduotį (patikra „Aprėptis“), o nebe
„Quality Ratchet“.

#### Vienetų testų aprėptis: sujungiama pagal dalis

Kiekviena `test-unit` dalis sujungia savo neapdorotą V8 aprėptį, o `test-coverage` sujungia 16
rezultatų į sprendžiamąją ataskaitą. Kiekvieno įvykio metu (pateikus pull request, atlikus push,
pateikus omni-queue kandidatą, įvykus `merge_group` ar dispatch):

- kiekviena dalis paleidžia rinkinį su neapdorota V8 aprėptimi, ją užbaigia (`prepare-v8-coverage.mjs pack`),
  užbaigtą artefaktą sujungia į vieną dalinį agregatą (`prepare-v8-coverage.mjs merge-shard`,
  naudodama priėmimą, patikrą ir sujungimą, kuriuos naudoja `prepare`) ir įkelia jį kaip
  `coverage-partial-<attempt>-<shard>`. Dalinėje ataskaitoje pateikiamas užplombuotas neapdorotų
  duomenų manifestas, iš kurio ji buvo sujungta (`pack-manifest.json`, baitas į baitą). Sėkminga
  dalis nieko daugiau neįkelia; nesėkminga dalis vis tiek įkelia savo neapdorotus failus kaip
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` parenka kiekvienos dalies teikėją naudodama `select-v8-coverage.mjs <receipt> 16
partial` (naujausią sėkmingą dalies bandymą, kurio pakavimo, sujungimo ir įkėlimo veiksmai atlikti:
  taisyklę, kuria vadovavosi neapdoroti artefaktai, pagal atskirą jų kvito politiką
  `v8-shard-partial-provenance-v1`), atsisiunčia šias 16 dalinių ataskaitų pagal artefaktų ID, jas
  sujungia (`prepare-v8-coverage.mjs combine`) ir sugeneruoja c8 ataskaitą su pirmiau nurodytomis
  ribinėmis reikšmėmis bei aprėpties ratchet.

Ji saugiai nutraukia darbą. `combine` sustabdo užduotį prieš paleidžiant c8, kai trūksta dalinio artefakto, jis priklauso kitam bandymui, paleidimui ar kandidatui, buvo pakeistas (pakeista jo supakuota arba neapdorota maiša), yra neapdorotas artefaktas dalinio artefakto vardu, nėra tas, kurį pasirinko kvitas, buvo sulietas naudojant kitą iškėlimo šakninį katalogą nei kiti, arba nurodo ne tuos neapdorotus įvesties duomenis, baitus ar kandidato šaltinius, kuriuos turi jo pateiktas užantspauduotas manifestas. `prepare` ir `merge-shard` atsisako dalinio artefakto neapdoroto artefakto vardu, o kiekviena laukiama skaidinio dalis turi pateikti instrumentuotą aprėptį. Patikra pagal užantspauduotą manifestą yra deklaratyvi: ji įrodo, kad dalinis artefaktas ir jo pateiktas manifestas sutampa, bet ne tai, kad dalinis artefaktas buvo sulietas iš tų neapdorotų failų, todėl dalinis artefaktas, suklastotas ir dar kartą užantspauduotas naudojant sutampantį manifestą, praeina patikrą taip pat, kaip anksčiau praeidavo suklastotas neapdorotas artefaktas. `tests/unit/build/v8-shard-partials.test.mjs` ir
`tests/unit/build/v8-partial-selection.test.mjs` fiksuoja atsisakymo atvejus;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fiksuoja darbo eigą ir vykdo jos veiksmus nuo pradžios iki pabaigos.

Išmatuota tikruose paleidimuose (46251359087 ir 46277472990): dalinis artefaktas užima 25–29 MB, o neapdorotas skaidinio artefaktas užėmė 2.6–2.8 GB. Skaidinio vykdymas trunka 40–70 s ilgiau: `merge-shard` trunka 55–90 s, o jo pakeistas neapdorotų duomenų įkėlimas truko 15–26 s. Lėčiausias skaidinys, kuriame buvo įtrauktas suliejimas, truko 27.8 minutės, maždaug 7 minutėmis trumpiau už `test-unit` 35 minučių limitą (kiekvieno įvykio metu). Suliejimo veiksmui taikomos dvi ribos, todėl užstrigęs suliejimas nutraukia veiksmą, o skaidinys vis tiek išsaugo savo neapdorotus failus: komanda vykdoma naudojant `timeout --kill-after=30s 300` užduoties apvalkale, o veiksmo 6 minučių `timeout-minutes` išlieka kaip atsarginė vykdytojo agento riba. Vien agento riba nesuveikė, kai kandidato b156 3 skaidinys užstrigo (užduotis 142010779551 buvo atšaukta po 30 minučių, pasiekus užduoties limitą). Jo atminties sritis yra 2048 MB kiekvienai V8 izoliacijai: pagrindinė gija ir iki 4 tikrinimo gijų telpa į vykdytojo 16 GB, nors kiekvienai skyrus po 8192 MB reikėtų 40 GB. Laikas susigrąžinamas vykdant `test-coverage`: jis nebesiunčia neapdorotų artefaktų (126–259 s; 211 MB dalinių artefaktų vietoj 21.8 GB), nebeatlaisvina vykdytojo disko prieš tai (52–147 s; prieš paleidžiant šį veiksmą nuomojamame vykdytoje buvo 87 GB laisvos vietos) ir nebevykdo neapdorotų duomenų suliejimo, dėl kurio „Merge + report + gate“ trukdavo 711–764 s; `combine` truko 26–29 s.

**Vienas skaičių pokytis.** Skaidinio lygmens suliejimas sutampa su visišku visų neapdorotų įvesčių suliejimu pagal vykdymų skaičių kiekviename kiekvienos funkcijos poslinkyje (tame paleidime palygintos 87,079 funkcijos, nė vienos su skirtingu skaičiumi), taip pat pagal sakinius, eilutes ir funkcijas, kurie buvo identiški. Jis nesutampa pagal tai, kaip įdėtos gretimos sritys: suliejimo biblioteka kiekviename žingsnyje sujungia gretimas sritis, kurių skaičius vienodas, todėl įdėtinumas priklauso nuo tvarkos, kuria susitinka pavyzdžiai, o c8 skaičiuoja po vieną šaką kiekvienai sričiai. Tame paleidime skaidinio suliejimas suskaičiavo 1,360 daugiau padengtų šakų ir iš viso 1,359 daugiau šakų: 84.86% tapo 84.93% (+0.07 punkto). Tai vienkartinis metodo poslinkis, o ne triukšmas: tų pačių įvesčių perrikiavimas visiškame suliejime pakeitė šakų skaičių daugiausia 5 iš 10,838 159 neapdorotų failų imtyje. Aprėpties slenkstis dėl to nepajuda: `coverage.branches` (bazinė reikšmė 65.08, kryptis aukštyn) nesuveikia, jei reikšmė tik sumažėja, o `--require-tighten` yra patariamasis, kai `_policy.requireTighten` yra `false` (greičio fazė). Bazinė reikšmė išmatuojama iš naujo leidimo metu, o ne dėl šio pakeitimo.

**Kaip buvo nuspręsta perjungti.** Iki perjungimo skaidinio lygmens suliejimas veikė šešėliniu režimu ištraukimo užklausose greta visiško suliejimo, o `scripts/ci/compare-v8-coverage-shadow.mjs` juos palygindavo (artefaktas `coverage-shadow-compare`, saugomas 14 dienų). Jo `acceptable` taip pat reikalavo, kad bendras šakų skaičius neviršytų išmatuoto tvarkos triukšmo (0.05% atskaitos reikšmės), kurį pirmiau aprašytas įdėtinumo skirtumas pagal konstrukciją viršija, todėl perjungimo kriterijus yra `equivalent`: tos pačios įvestys, scenarijai, funkcijos ir šaltinių žemėlapiai, tas pats skaičius kiekviename poslinkyje, taip pat identiški sakiniai, eilutės ir funkcijos. Visiškas suliejimas
(`prepare`, kurį `select-v8-coverage.mjs` vis dar naudoja, kai nenurodytas joks tipas) ir palyginimas lieka skirti naudoti vietoje: suliekite tuos pačius užantspauduotus neapdorotus artefaktus abiem būdais ir palyginkite.

**Žinoma riba.** Dalinis artefaktas neturi jokio transformavimo įrodymo, todėl `combine` negali perkelti vieno skaidinio šaltinio išdėstymo į kitą: jis iš anksto atsisako dalinių artefaktų, sulietų naudojant skirtingus iškėlimo šakninius katalogus (`partial-checkout-roots-differ`). Nuomojami vykdytojai iškeliami vienu keliu, todėl jų skaidiniai niekada nesiskiria. Saugyklos kintamasis, nukreipiantis ištraukimo užklausos testų skaidinius į savarankiškai talpinamus lizdus (išjungtas nuo 2026-10-28), paleidžia juos skirtinguose keliuose: jį įjungus, kiekvienos tokios ištraukimo užklausos Coverage užduotis nepavyks dėl šio atsisakymo, kol daliniai artefaktai neturės šio įrodymo (`docs/ops/RUNNER_BOX.md`).

Žinomas vienas atvejis, pakeičiantis vykdymų skaičių: funkcijos lygmens pavyzdys (be blokų išsamios informacijos), kuriame pateiktas skaičius. V8 pateikia funkcijas be blokų išsamios informacijos tik tada, kai jos niekada nebuvo vykdytos, o 171 tūkst. tikrų funkcijų pavyzdžių nė viename nebuvo pateiktas skaičius; inkrementinis suliejimas išlaikytų pirmųjų dviejų tokių pavyzdžių skaičių, todėl rezultatas priklausytų nuo to, kurie pavyzdžiai susitinka pirmi.

### Užduotis: `quality-extended`

Mišri užduotis, kuriai netaikomas užduoties lygmens `continue-on-error`: veiksmas, perduodantis `--ratchet`, nutraukia užduotį, jei nustatoma regresija, palyginti su `quality-baseline.json`. Tik `check:circular-deps` ir skaitytuvų diegimo veiksmas yra patariamieji (veiksmo lygmens `continue-on-error: true`). Išoriniai skaitytuvai diegiami naudojant `gh release download`; `check:secrets` praleidžia save (exit 0), kai gitleaks nėra, o `check:vuln-ratchet`, `check:workflows` ir `check:openapi-breaking` saugiai nutraukia darbą, kai trūksta jų matavimo.

| Scriptas                 | Tikrina                                                                                                                                                                                                                                                      | Blokavimas                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| `check:circular-deps`    | Nėra ciklinių priklausomybių (dpdm)                                                                                                                                                                                                                          | **Rekomendacinis**                                  |
| `check:bundle-size`      | Paketo dydis neviršija ribos; taip pat nepamatuojamas dydis laikomas klaida                                                                                                                                                                                  | **Blokuojantis su --ratchet**                       |
| `check:secrets`          | Paslapčių tikrinimas (gitleaks) — praleidžiama, jei dvejetainio failo nėra                                                                                                                                                                                   | **Blokuojantis su --ratchet**                       |
| `check:vuln-ratchet`     | Priklausomybių pažeidžiamumai (osv-scanner) neblogėja — `--ratchet` pažymi kaip NEBAIGTA (išėjimo kodas 2), jei nėra matavimo                                                                                                                                | **Blokuojantis su --ratchet**                       |
| `check:workflows`        | Darbo eigų lint tikrinimas (actionlint + zizmor); trūkstami / neveikiantys tikrintuvai, netinkamos ataskaitos arba trūkstama ratchet bazinė versija laikomi NEBAIGTA. Galiojantys radiniai vadovaujasi pasirinkta griežta / rekomendacine / ratchet politika | Vykdymas privalomas; zizmor ratchet blokuojantis CI |
| `check:openapi-breaking` | Viešosios API sutartis su prisegtais įvykių pakeitimais (PR suliejimo bazė, ankstesnė push versija, merge-group bazė; suplanuotam / rankiniam vykdymui — pirmasis checkout tėvinis pakeitimas); privalomas matavimas nesėkmės atveju sustabdo procesą        | **Blokuojantis su --ratchet**                       |

### Užduotis: `docs-sync-strict`

Vykdoma dokumentacijos arba kodo pakeitimams priimtuose PR į `main` arba `release/**`. Nesėkmės atveju suliejimas blokuojamas.  
`docs-gates` užduotis faile `quality.yml` taip pat vykdo `check:docs-all` šiems pakeitimams.

| Scriptas                       | Tikrina                                                                                                                                                                                                             | Blokavimas                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Metavartai, kurie nuosekliai vykdo 6 toliau nurodytus subvartus                                                                                                                                                     | Taip                         |
| ↳ `check:docs-sync`            | CHANGELOG ir OpenAPI versijų nuoseklumas, griežti `llm.txt` veidrodžiai, kai PR keičia šakninį failą, ir visi veidrodžių patikrinimai leidimo režimu                                                                | Taip                         |
| ↳ `check:docs-counts`          | Skaičiai prozoje (teikėjų skaičius, migracijų skaičius ir kt.). Du režimai: `pr` funkcijų PR ir `release` kitais atvejais — žr. toliau pateiktą skyrių „Išvestinės reikšmės“                                        | Taip                         |
| ↳ `check:env-doc-sync`         | Kiekvienas aplinkos kintamasis faile `.env.example` aprašytas dokumentacijos lentelėje ir atvirkščiai                                                                                                               | Taip                         |
| ↳ `check:deprecated-versions`  | Pažymi versijas, aiškiai priskirtas OmniRoute (3.6.x ir ankstesnės). Datų nepaiso.                                                                                                                                  | Tik su `--strict`            |
| ↳ `check:doc-links`            | Vidinės Markdown nuorodos dokumentacijoje nukreipia į realius failus (`[text]`/`(path)` forma)                                                                                                                      | Taip                         |
| ↳ `check:fabricated-docs`      | Dokumentacijoje nurodyti maršrutai, aplinkos kintamieji, CLI komandos, kablių pavadinimai ir failų keliai egzistuoja kodų bazėje. Griežti vartai naudojant `--strict`; be vėliavėlės klaida laikoma neblokuojančia. | Taip (per `--strict` CI)     |
| `check:cli-i18n`               | CLI `t()` raktai egzistuoja faile `bin/cli/locales/en.json` (abiem režimais); pt-BR / zh-CN / zh-TW atitiktis su `en.json` tik leidimo režimu                                                                       | Taip                         |
| `check:openapi-coverage`       | OpenAPI specifikacija apima bent ratchet būdu nustatytą realių maršrutų ribą                                                                                                                                        | Taip                         |
| `check:openapi-security-tiers` | Saugumo lygio anotacijos faile `openapi.yaml` atitinka klasifikacijas faile `routeGuard.ts`                                                                                                                         | **Rekomendacinis**           |
| `check:openapi-routes`         | Kiekvienas kelias faile `openapi.yaml` susiejamas su realiu `route.ts` (apsauga nuo haliucinacijų)                                                                                                                  | Taip                         |
| `check:docs-symbols`           | Kiekviena `/api/...` nuoroda faile `docs/**/*.md` susiejama su realiu `route.ts` (apsauga nuo haliucinacijų)                                                                                                        | Taip                         |
| `i18n translation drift`       | `docs/i18n/**` veidrodžiai ir `.i18n-state.json` — PR atveju rekomendacinis patikrinimas (veidrodžiai atnaujinami vertimo bangos metu), griežtas tikrinant push ir naktinio vykdymo metu                            | **Rekomendacinis** PR atveju |

#### Vertimo veidrodžiai yra išvestiniai failai (PR režimas ir leidimo režimas)

Vertimo banga (`docs/i18n-*` / `chore/i18n-*`, įskaitant suplanuotą
`i18n-mirror-refresh.yml`) ir leidimo atnaujinimas perrašo išverstus veidrodžius ir `.i18n-state.json`.
Funkciniai PR, keičiantys šakninį `llm.txt`, taip pat įtraukia jo mechanines kopijas. Veidrodžių vartai
savo režimą nustato per `scripts/check/lib/gateMode.mjs` tokia tvarka: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, tada Actions įvykis. Vietiniai paleidimai pagal numatytuosius nustatymus naudoja `release`.

- `check:docs-sync` paleidžia visus patikrinimus leidimo režimu. PR režimas tikrina package.json/OpenAPI
  versijas, šakninio CHANGELOG antraštes ir pakeistus dokumentus. PR, kurio pagrindinė šaka `config/quality/derived-paths/*.json` nurodyta kaip vertimų rašytojo, abu veidrodžių patikrinimus vykdo griežtai. PR, keičiantis
  `llm.txt` arba jo kopijas, vykdo griežtą `llm.txt` patikrinimą, o PR, keičiantis išverstus CHANGELOG
  veidrodžius, vykdo griežtą CHANGELOG patikrinimą. Abu dokumentacijos darbai kaip skirtumo bazę naudoja
  pirmąjį Actions PR suliejimo įvykio tėvinį commit. Kai PR keičia šakninį `llm.txt`, paleiskite
  `node scripts/i18n/sync-llm-mirrors.mjs` ir įtraukite jo išvestį kartu su šakniniu pakeitimu. Kitiems
  PR nuoseklumo patikrinimas toleruoja paveldėtą `llm.txt` neatitikimą, kai yra kiekvienas veidrodis,
  išlaiko jo `---` skirtuką ir turi arba šakninį turinį, arba turinį, kurį turi dauguma veidrodžių.
- `check:pr-derived-paths` leidžia šias mechanines kopijas kartu su šakniniu `llm.txt` pakeitimu, kai
  įrašytos kopijos sutampa su kopijavimo programos išvestimi, sugeneruota iš bazinių versijų, įskaitant jų
  lokalės antraštes. Kiti vertimai vadovaujasi esamomis išvestinių šeimų taisyklėmis.
- Išankstinio commit'o „hook“ paleidžia `check-docs-sync.mjs --mode=pr`, nes paprastas vietinis paleidimas pagal numatytuosius nustatymus naudoja
  leidimo režimą, kuriame iš bazės paveldėtas pasenęs veidrodis blokuotų kiekvieną paskesnį commit'ą,
  kol nebūtų paleista vertimo banga. Ta pati taisyklė taikoma bet kuriam režimą žinančiam vartui, paleidžiamam per Husky
  „hook“, kai „hook“ perduoda `--mode=pr`, o leidimo režimo paleidimai pateikia griežtą rezultatą.
- Veidrodžių turinio vienetiniai testai (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — leidimo režimas tikrina kiekvieną lokalę. PR režimas tikrina tik tuos veidrodžius, kurie yra
  aktualūs pagal anglišką šaltinį, remiantis `.i18n-state.json` (viso failo maiša arba įrašyta skyriaus
  maiša skyriaus, kurį testas prisega), o pasenusius praleidžia nurodydamas priežastį. `target_hash` kilmės
  patikrinimai abiem režimais vykdomi kiekvienai lokalei. Aktualumas nustatomas pagal kiekvieną `## `
  skyrių, vienetinė `run-translation.mjs` programa apskaičiuoja maišą; ilgas skyrius (šio failo vartų
  inventorius sudaro maždaug pusę jo) reiškia, kad dėl bet kokio jo pakeitimo šie veidrodžiai tampa pasenę,
  o jų PR režimo teiginiai praleidžiami iki kitos bangos. Jei angliškame šaltinyje inkaro nebėra,
  grįžtama prie viso failo palyginimo.
- `i18n translation drift` — PR atveju informacinis, o siunčiant pakeitimus, kasnakt ir atliekant leidimo parengimą – griežtas, todėl
  pasenęs veidrodis negali patekti į leidimą.

`scripts/i18n/sync-llm-mirrors.mjs` (taip pat eksportuojamas kaip `syncLlmMirrors()`, su `--dry-run`)
perrašo `llm.txt` veidrodžius PR, kuriame keičiamas jų šaltinis. Leidimo atnaujinimas, vertimo banga ir suplanuotas
`i18n-mirror-refresh.yml` taip pat jį paleidžia. Suplanuotas atnaujinimas sausu paleidimu aptinka paveldėtą neatitikimą
ir sinchronizuoja kopijas prieš `check:docs-all`.

Dvylika README SVG failų, esančių `docs/diagrams/`, yra sugeneruoti (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` sugeneruoja juos visus iš naujo). Kiekvienas turi baitų palyginimo vienetinį testą
(`tests/unit/docs/readme-*-svg.test.ts`, darbas `test-unit`), kuris leidimo režimu nesėkmingas, kai įrašytas failas pasenęs; PR atveju
`check:generated-artifacts` vertina PR pakeistą SVG, o bazės neatitikimą palieka leidimo atnaujinimui (žr. [Sugeneruoti failai ir išvestinės bazės, įrašomos leidimo metu](#generated-files-and-derived-baselines-written-at-release)) — o `check:docs-counts` nuskaito kanoninius skaičius iš jų `<text>` mazgų — todėl
kontūrų sudarymo žingsnis išlaiko kiekvieną kontūruotą eilutę faile kaip nematomą `<text>`. SVG kanoninių skaičių patikrinimas nuskaito failus, išvardytus
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, taip pat `public/images/tier-flow-dark.svg` ir `tier-flow-light.svg`;
teiginiams apie nemokamą naudojimą visam laikui, katalogo įrašą, pasikartojantį fondą ir vertinimo veiksnius taip pat nuskaitomi
`promise-pillars.svg`, `free-tier-budget.svg` ir `strategies-grid.svg`. Skaičiai, kuriuos šie
generatoriai pavaizduoja (bendras tiekėjų skaičius, MCP įrankiai, maršrutizavimo strategijos, tiekėjai su nemokamu naudojimu visam laikui ir kt.), gaunami
iš faktų momentinės kopijos `docs/reference/derived-facts.json` per
`scripts/docs/readmeFacts.mjs`, o ne iš literalų, todėl diagramos generavimas bet kurioje šakoje atkuria įrašytą failą.
`free-tier-budget.svg` savo eilutes taip pat ima iš tos pačios momentinės kopijos
(`code.freeTierBudget`, faktų zondo įrašyta katalogo suvestinė), todėl pakeitus `FREE_MODEL_BUDGETS` kortelė atnaujinama
kito atnaujinimo metu, o CI netampa raudonas.

### Išvestinės reikšmės: `pr` ir `release` vartų režimai

Funkcinis PR niekada neįrašo reikšmės, priklausančios nuo jo bazės būsenos: tiekėjų, migracijų,
MCP įrankių ir strategijų skaičių, README SVG skaičių, faktų momentinės kopijos. Vienas žingsnis visas
jas perskaičiuoja — `npm run release:refresh-derived`, kurį vykdo leidimas ir naktinis
išvestinių reikšmių atnaujinimo PR. Todėl **tarp leidimų bazė pagal paskirtį atsilieka nuo veikiančio kodo**, o vartai ar testas,
lyginantis medį su veikiančiu kodu, būtų nesėkmingas kiekviename PR po to, kai kitas PR pridėtų tiekėją. Vartai, vertinantys išvestines reikšmes, todėl veikia vienu iš dviejų režimų,
nustatomų per `scripts/check/lib/gateMode.mjs` (laimi pirmoji atitiktis):

1. `--mode=pr|release` komandinėje eilutėje;
2. `OMNIROUTE_GATE_MODE` aplinkos kintamasis (`pr` arba `release`);
3. automatiškai, pagal „GitHub Actions“ įvykį: `pull_request`, kurio šaltinio šaka nėra `release/v*`,
   `merge_group` arba išsiuntimas į `omni-queue/**` → `pr`; visa kita (išsiuntimas, planinis paleidimas,
   iškvietimas, leidimo PR `release/v* → main`, bet koks vietinis paleidimas) → `release`.

Ką kiekvienu režimu aptikusi nesutapimą nurodo `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`):

| Režimas   | Aptinka nesutapimą                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Reikia aktualių faktų |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Kiekvieną patikrą, taikant griežtą lygybę su iš medžio surinktais faktais (tai elgsena, kurią vartai visada turėjo): pasenęs skaičius, versija, aprėpties apatinė riba ar SVG skaičius yra GRIEŽTAS neatitikimas                                                                                                                                                                                                                                                                              | Taip                  |
| `pr`      | Tik tai, ką pakeitė pakeitimas, palyginus su PR baze ir naudojant tuos pačius teiginių išgavimo įrankius: (1) valdoma reikšmė, kurios bazėje nebuvo atliekant tą patikrą ir tame faile („PR redagavo valdomą skaičių — atkurkite eilutę pagal bazinį tekstą“); (2) privalomas teiginys, kurį bazė turėjo, bet pakeitimo versijoje jo nebeliko. Turinio invariantai, kuriems nereikia faktų, vykdomi kaip `release` režimu; tik leidimo režimui skirtos patikros išvardijamos ir praleidžiamos | Ne                    |

Agento instrukcijų failuose apskritai nėra išvestinių skaičių: `AGENTS.md`, `llm.txt` (ir jo
`docs/i18n/*/llm.txt` kopijos), bs `AGENTS.md` šaka, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` ir kiekvienas `skills/*/SKILL.md`
nurodo šaltinį (pavyzdžiui, `ROUTING_STRATEGY_VALUES` faile
`src/shared/constants/routingStrategies.ts`) ir `npm run facts`. Invariantas „No derived counts (agent-instruction file …)“ aptinka skaičių
(providerės, migracijas, MCP įrankius ir aprėptis, maršrutizavimo strategijas, vertinimo veiksnius,
režimų paketus) abiem režimais, todėl leidimo atnaujinimas niekada neturi perrašyti instrukcijų failo.

`pr` režimu rašytojo šakos gali redaguoti valdomas reikšmes: `chore/derived-*` (naktinio atnaujinimo
PR), `release/v*` ir vertimų bangos `docs/i18n-*` bei `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Eilės paketai (`merge_group`, „Mergify“ juodraščiai,
`omni-queue/**`) dar kartą nevertinami: jie susumuoja PR, kuriuos vartai jau įvertino po vieną.

Išėjimo kodai: `0` – viskas tvarkoje · `1` – GRIEŽTAS neatitikimas (arba minkštas neatitikimas su
`--strict`) arba valdomos reikšmės pažeidimas · `2` – infrastruktūros problema — nepavyko surinkti
kodo faktų (tsx zondas nepavyko arba baigėsi jo skirtasis laikas; skirtąjį laiką nurodo
`OMNIROUTE_FACTS_TIMEOUT_MS`, numatytoji reikšmė – 600000 ms) arba CI aplinkoje nepavyko nustatyti PR
skirtumo bazės. Išėjimo kodas 2 niekada nereiškia dokumentacijos neatitikimo: paleiskite užduotį iš
naujo arba sutvarkykite aplinką.

Kur vykdomas kiekvienas režimas:

| Kur                                                                                                             | Režimas                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Funkcijos PR — `ci.yml` užduotis `docs-sync-strict`, `quality.yml` veiksmas „Docs accuracy“                     | `pr` (automatinis); užduotis perduoda bazę kaip `BASE_SHA` ir iškasa su `fetch-depth: 2`                                                                                                                           |
| `merge_group`, `omni-queue/**` kandidatai, visas sujungimo traukinio vartų sąrašas                              | `pr`                                                                                                                                                                                                               |
| Leidimo PR (`release/v* → main`), išsiuntimai, suplanuoti ir rankiniai paleidimai                               | `release`                                                                                                                                                                                                          |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                    | HARD elementai vykdomi su `OMNIROUTE_GATE_MODE=pr` („ar bazė sukėlė triktį?“); DRIFT elementas `derived-refresh` vykdo `npm run release:refresh-derived -- --check` (griežtas vaizdas, niekada neatidaro base-red) |
| Release (`/generate-release` 0a ir 1 etapai; įgūdžio sujungimas yra atskiras savininko patvirtintas pakeitimas) | `npm run release:refresh-derived` įrašo išvestinius failus; tada paties leidimo PR patikros vykdomos `release` režimu                                                                                              |
| `nightly-derived-refresh.yml` (kasdien, aukščiausias `release/vX.Y.Z`, praleidžiamas per release-freeze)        | `npm run release:refresh-derived -- --profile=nightly`; aptikus skirtumą paliekamas atidarytas VIENAS PR iš `chore/derived-refresh`; niekada nesujungiamas                                                         |

Už tai atsakingos šios komandos:

- `npm run facts` išveda kiekvieną išvestinį skaičių kaip JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` išveda vieną reikšmę, o `--snapshot` skaito įrašytą momentinę kopiją, o ne
  tiesioginį medį. Grąžinamas kodas 2, kai faktų nepavyksta surinkti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) vienu veiksmu perskaičiuoja
  išvestinius failus tokia tvarka (veiksmų ID, skirti `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (momentinė kopija), `docker-pulls`, `numbers`
  (skaičių vartų perrašymo planas pritaikomas dokumentacijai, tada perkeliamas į jų
  `docs/i18n/` veidrodines kopijas), `readme-diagrams`, `skills` (sugeneruotas `SKILL.md`),
  `e2e-timings` (praleidžiamas, kol medis turės `syncE2eTimings`), `ui-keys` (pašalina raktus, kuriuos
  `en.json` pašalino, ir su `--rewritten-since=<ref>` — numatytoji reikšmė `origin/main` — iš naujo
  į eilę įtraukia angliškas reikšmes, perrašytas nuo paskutinio leidimo; reikšmės išverčiamos to
  paties paleidimo metu naudojant aplinkoje arba `.env` sukonfigūruotą backend'ą
  (`OMNIROUTE_TRANSLATION_*`, skaitomi tik šie raktai) arba „Google“ variklį. Nesant backend'o,
  niekada neįrašo `__MISSING__` žymeklių: leidimo profilis nepavyksta, naktinis paleidimas
  praleidžia raktus, o `--allow-untranslated` juos įrašo tyčia), `llm-mirrors` ir `verify-generated`
  (po įrašymo `check:generated-artifacts` ir `check:agent-skills-sync` leidimo režimu turi
  praeiti; praleidžiami naudojant `--check` ir kai `--only` jų neįtraukia; nesėkmė grąžina kodą 2).
  Veiksmas `changelog` pasirenkamas (`--with-changelog`, tik leidimo profilyje). `--profile=nightly`
  niekada nekeičia versijos teiginio. Naudojant `-- --check`, nieko neįrašoma ir grąžinamas kodas 1,
  kai kuris nors failas būtų pakeistas arba valdomą reikšmę reikia redaguoti rankiniu būdu
  (pateikiami abu sąrašai); infrastruktūros gedimo atveju grąžinamas kodas 2. `--json` rezultatą
  išveda kaip JSON. Veiksmas `docker-pulls` susumuoja `diegosouzapw/omniroute` ir
  `cheaperinference/omniroute` atsisiuntimų skaičių Docker Hub ir įrašo suformatuotą ženklelį į
  `docs/badges/docker-pulls.json`. Naudojant `--check` veiksmas praleidžiamas, o jei Docker Hub
  užklausa nepavyksta, atnaujinimas tęsiamas paliekant esamą ženklelio failą nepakeistą.
- `docs/reference/derived-facts.json` yra faktų, kuriuos naudojo paskutinis atnaujinimas, momentinė
  kopija. Ją įrašo tik atnaujinimas. README SVG generatoriai ją skaito, o PR metu vykdomi vienetų
  testai pagal ją lygina įrašytą dokumentaciją ir sugeneruotus failus — niekada ne su tiesioginiu
  kodu. Vienintelis rinkinio tiesioginis palyginimas yra „leidimo atnaujinimas uždaro ciklą“
  faile `tests/unit/check-docs-counts-sync.test.ts`: naudojant tiesioginius faktus, atmintyje
  pritaikius atnaujinimo perrašymo planą nelieka jokio STRICT neatitikimo, apie kurį nebūtų pranešta,
  o pakartotinis planavimas nieko nepakeičia.

Norėdami atkurti vietoje (vietinis paleidimas pagal numatytuosius nustatymus naudoja `release`):

```bash
npm run check:docs-counts                                       # release: griežtas, tiesioginiai faktai
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # pagal ką vertinamas funkcijos PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ką leidimas perrašytų
```

Jei bazės neįmanoma nustatyti (nėra `BASE_SHA`/`BASE_REF`, nėra vietinio
`origin/release/v<version>`), vietinis `pr` paleidimas išveda įspėjimą ir praleidžia skirtumo
tikrinimą, užuot nepavykęs.

### Užduotis: `i18n-ui-coverage`

| Scenarijus                        | Tikrina                                                                                                                                                                                                                        | Blokuoja                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n raktų aprėptis yra ≥ 65 %                                                                                                                                                                                              | Taip (abiem režimais)     |
| `check:ui-icu`                    | Kiekvienas kiekvieno UI katalogo pranešimas sukompiliuojamas naudojant `IntlMessageFormat`                                                                                                                                     | Taip (abiem režimais)     |
| `check-ui-value-drift` (inline)   | Perrašius anglišką **reikšmę**, nelieka pasenusio vertimo                                                                                                                                                                      | Taip (tik leidimo režimu) |
| `check-new-key-coverage` (inline) | **Naujas** angliškas raktas išverstas kiekvienoje lokalėje — `__MISSING__:` žymė atmetama                                                                                                                                      | Taip (tik leidimo režimu) |
| `check-key-completeness` (inline) | Kiekvienas UI katalogas (o naudojant `--catalog=cli` — ir kiekvienas CLI katalogas) turi tiksliai tokį pat raktų rinkinį kaip jo `en.json`; `pr` režimu kiekvienas PR pakeistas katalogas lyginamas su savimi sujungimo bazėje | Taip (abiem režimais)     |
| `check-translation-ratio`         | Tikro vertimo santykis pagal lokalę (identiški anglų kalbai / vietaženkliai / trūkstami įrašai už leidžiamo sąrašo ribų) neturi viršyti `config/quality/i18n-translation-baseline.json` + leidžiamo nuokrypio                  | Taip (tik leidimo režimu) |

Reikalingas `fetch-depth: 0` — reikšmių pokyčių tikrinimo vartai lygina `en.json` su sujungimo baze.

**Du režimai (nuo 2026-11-13).** Funkcijų PR prideda arba perrašo raktus faile `en.json` (ir
`bin/cli/locales/en.json`) ir nekeičia jokios kitos lokalės; `check:pr-derived-paths` (`pr-test-policy` užduotis,
`config/quality/derived-paths/translation.json` šeima) nesėkmingu rezultatu užbaigia funkcijų PR, kuris tai daro. Kitos lokalės užpildomos kartą per leidimą naudojant `release:refresh-derived`, kuris iškviečia
`syncUiKeys()` faile `scripts/i18n/sync-ui-keys.mjs` (prideda trūkstamus raktus, pašalina išmestus, perrašyto
angliško teksto vertimus pažymi `rewrittenSinceRef`, išverčia), arba per vertimų etapą.
Vartai režimą nuskaito iš `scripts/check/lib/gateMode.mjs`: `pr` režimu (funkcijų PR,
`merge_group`, `omni-queue/**`) pirmiau nurodyti leidimo režimo vartai išveda `SKIP reason=pr-mode` ir baigia darbą
su kodu 0; `release` režimu (leidimo PR, pakeitimai siunčiami į `main`, `workflow_dispatch`, vietiniai paleidimai) jie išlieka griežti kaip anksčiau, o leidimo PR atveju pokyčiams jautrūs vartai gauna `BASE_REF=origin/main`, todėl įvertina kiekvieną ciklo metu pridėtą arba perrašytą raktą. Funkcijų PR rezultatą vietoje galima peržiūrėti naudojant `--mode=pr`.

PR, kuris `pr` režimu vis dar keičia lokalės katalogus (vertimų etapas, leidimo atnaujinimas, tik vertimui skirtas pataisymas), nėra praleidžiamas: `check-key-completeness` vertina kiekvieną jo pakeistą katalogą pagal to paties katalogo versiją sujungimo bazėje (`scripts/i18n/lib/touched-catalogs.mjs`) ir nesėkmingu rezultatu baigia darbą, jei katalogas prarado raktą, kurio nėra `en.json`, tikras vertimas paverstas `__MISSING__:` žyme arba anglišku tekstu, arba reikšmė nebeįterpia anglų eilutės, kurios PR nepakeitė, vietaženklių / žymių. PR naujas katalogas turi turėti visą `en.json` raktų rinkinį. Taip pakeistiems katalogams užtikrinama tai, ką matytų santykio ir CLI atitikties vartai.

Lokalės atitikties vienetų testai (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) laikosi tų pačių režimų per `tests/_helpers/localeParityMode.ts`: `pr`
režimu jie praleidžia raktų atitikties tvirtinimus, o leidimo atnaujinimui palieka vietaženklių atitiktį
raktams, kurių anglų kalba pasikeitė nuo sujungimo bazės (visiems raktams, kai vienetų testų užduoties
dalinis išregistravimas negali jos nuskaityti). Šis pagalbinis modulis yra **vienintelis** leidžiamas nuo režimo priklausantis praleidimas:
`check:test-masking` skaičiuoja `.skip(` ir `{ skip: true }`, bet ne grąžinamą apskaičiuotą
`{ skip: "<reason>" }`, todėl `tests/unit/locale-parity-mode.test.ts` fiksuoja testų, kuriems leidžiama jį naudoti, sąrašą — naujo testo įtraukimas į jį yra peržiūrimas to sąrašo pakeitimas.

#### `check-ui-value-drift` — pasenusių vertimų vartai

Aptinka vienintelę i18n regresiją, kurios kiti vartai struktūriškai negali pamatyti: perrašoma angliška reikšmė,
o iš ankstesnės anglų kalbos išvesti vertimai lieka nepakitę, todėl neanglakalbiai naudotojai ir toliau skaito įtikinamai suformuluotą, bet dabar klaidingą tekstą.

Tai buvo realiai išleista. `oauthModal.googleOAuthWarning` buvo perrašytas, kai buvo pridėtas „Antigravity“
prisijungimo pagalbinis modulis (#5203); **39 iš 43 lokalių** ir toliau nurodė operatoriams „nukopijuoti visą URL ir įklijuoti jį čia“ — veiksmų seką, kurios šis teikėjas negali užbaigti. Tai liko
nepastebėta iki #8463, nes:

- `sync-ui-keys` papildo tik **trūkstamus** raktus, niekada neatnaujina pasenusių;
- `check-ui-keys-coverage` skaičiuoja rakto _buvimą_, todėl pasenęs vertimas laikomas aprėptu;
- `check-translation-drift` seka `docs/i18n/<locale>/**.md` dokumentacijos atspindžius —
  jis niekada neskaito `src/i18n/messages/*.json`. Jis vykdomas `docs-sync-strict` užduotyje:
  PR atveju yra patariamasis, siunčiant pakeitimus ir kasnakt — griežtas; vertimų etapas atnaujina atspindžius, o ne funkcijų PR.

**Atsižvelgia į skirtumus, o ne remiasi bazine būsena.** Sujungimo bazėje esantis `en.json` lyginamas su
darbiniu medžiu; kiekvieno rakto, kurio angliška reikšmė pasikeitė, bet kurioje lokalėje likęs
nepakeistas vertimas laikomas pasenusiu. Taip sąmoningai **įšaldoma anksčiau susikaupusi skola** — skirtumas
negali parodyti, iš kurio seno angliško teksto atsirado ilgai egzistuojantis vertimas, todėl patikra vertina
tik tai, ką paliečia dabartinis pakeitimas. Alternatyva (kiekvieno rakto maišos bazinė būsena) pareikalautų
~600 KB sugeneruoto failo, 3× didesnio už didžiausią esamą bazinės būsenos failą, ir jis keistųsi su kiekviena i18n PR.

Patikrą galima įvykdyti dviem būdais:

1. atnaujinti paveiktus vertimus arba
2. nustatyti jų reikšmę į `__MISSING__:<new english>` — vykdymo aplinka tuomet pateikia pataisytą anglišką tekstą
   (`src/i18n/request.ts::deepMergeFallback`, #7258), o raktas įtraukiamas į vertimo eilę.

Jei pasikeitė eilutės **prasmė**, geriau **pervadinti raktą**: naujas raktas negali paveldėti
pasenusio vertimo. Tokį modelį naudojo #8463.

```bash
npm run i18n:check-value-drift          # griežta patikra (ją vykdo CI)
npm run i18n:check-value-drift:warn     # tik pateikti ataskaitą
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Baigiama kodu 0 ir pranešimu `SKIP reason=base-unresolved`, kai bazinio katalogo negalima perskaityti (negilus
klonas be bazinės nuorodos), taip atkartojant `check-openapi-breaking`. Tik leidimo režimu: funkcionalumo PR
perrašo anglišką tekstą ir tuo apsiriboja; leidimo atnaujinimas pažymi nuo jo atsilikusius vertimus
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, ta pati `findStaleTranslations`).

### Užduotis: `i18n`

Visa i18n tikrinimo matrica (po vieną užduotį kiekvienai lokalei). Visa užduotis yra rekomendacinė.

| Scenarijus                      | Ką tikrina                          | Blokavimas                                                     |
| ------------------------------- | ----------------------------------- | -------------------------------------------------------------- |
| `validate_translation.py quick` | Kiekvienos lokalės vertimų išsamumą | **Rekomendacinis** (`continue-on-error: true` visai užduočiai) |

### Užduotis: `pr-test-policy`

Vykdoma tik pull request užklausoms.

| Scenarijus             | Ką tikrina                                                                                                                                                               | Blokavimas |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `check:pr-test-policy` | PR, keičiančios produkcinį kodą `src/`, `open-sse/`, `electron/` arba `bin/`, turi įtraukti arba atnaujinti testus (griežtoji taisyklė #8)                               | Taip       |
| `check:test-masking`   | Pakeisti testų failai nesumažina grynojo teiginių skaičiaus ir neprideda `assert.ok(true)` tautologijų                                                                   | Taip       |
| `check:pr-evidence`    | PR apraše pateikiami pakeitimo testavimo / VPS įrodymai (automatizuoja griežtąją taisyklę #18, PR tekste ieškodamas atitikmenų — nepatikima, žr. neatliktų darbų sąrašą) | Taip       |

### Užduotis: `test-vitest`

Vykdoma po `build`. Nesėkmės atveju blokuoja sujungimą.

| Rinkinys         | Ką tikrina                                                     | Blokavimas                                                                                                                      |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP serverį (110 įrankių), autoCombo, podėlį — vitest vykdyklė | Taip                                                                                                                            |
| `test:vitest:ui` | UI komponentų testus — vitest vykdyklė                         | **Blokuoja** — anksčiau egzistavusios nesėkmės aiškiai neįtrauktos į `vitest.config.ts`; dėl naujų nesėkmių užduotis nepavyksta |

### Užduotis: `test-doc-pinned`

Vykdoma pull request užklausai be kodo, kuri keičia dokumentus arba pranešimų katalogus
(`code != 'true'` ir `docs == 'true'` arba `i18n == 'true'`). Nesėkmės atveju blokuoja sujungimą
(priėmimo sąlyga `pr-without-code`, atkartojanti užduoties `if`).

Tokia PR praleidžia vienetinių, Vitest ir integracinių testų užduotis, tačiau kai kurie testai skaito dokumentą arba
katalogą kaip failą (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Iki 2026-11-28 jie buvo vykdomi tik omni-queue pakete, kuriame vieną iš jų
sugadinusi dokumentacijos PR pažymėdavo visą paketą kaip nepavykusį.

| Scenarijus                                    | Ką daro                                                                                                                                            |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Išvardija sekamus testų failus, kuriuose nurodytas pakeistas dokumentas ar katalogas arba jį apimantis aplankas                                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Vykdo šį sąrašą naudodamas `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ir `test:vitest:ui` komandas, perskaitytas iš `package.json` |

Pakeisti failai nuskaitomi iš pull request sujungimo komito, lyginant pirmąjį pirminį komitą su
sujungimu (`git diff --name-only --no-renames HEAD^1 HEAD`): tai, ką PR pakeičia bazinės šakos
viršūnėje, įtraukiant abu pervadinimo kelius. Užduotis nenurodo jokio įvykio SHA ir nieko neatsisiunčia, o ji nepavyksta,
jei išregistruotas komitas nėra sujungimas su dviem pirminiais komitais.

Testas nurodo failą kelio literalu, importu (santykiniu arba per `@/` ir
`@omniroute/open-sse/` alternatyviuosius vardus) arba šablonu su interpoliacija, kurio statinis aplankas
įskaitomas (`docs/i18n/${locale}/...` nurodo `docs/i18n`). Pereinama per vieną pagalbinių modulių lygį:
ne testo modulis aplanke `tests/` arba `scripts/`, nurodantis pakeistą failą, susieja kiekvieną testą, kuris
jį importuoja arba nurodo jo kelią. Atranka sąmoningai linkusi testą vykdyti. Failas, kurio
nepaima nė vienas šios užduoties testų rinkinys (e2e specifikacija, antrinio paketo testas), įtraukiamas į užduoties suvestinę
ir nevykdomas.

Tuščias pasirinkimas užbaigia užduotį prieš bet kokį diegimą. Jei skirtume yra kodo, užduotis praleidžia: vieneto, Vitest ir integravimo užduotys paleidžia kiekvieną testą.

Ko pasirinkimas vis dar negali aptikti, todėl tai vis dar vykdoma tik paketiniame režime:

- dokumento, pasiekto per du ar daugiau pagalbinių modulių (pagalbinio modulio pagalbinis modulis);
- dokumento, kurį perskaito testo paleistas scenarijus, kai scenarijaus kelias nenurodytas kaip literalas, arba modulis iš `src/` ar `open-sse/`, kurį testas importuoja.

### Naktinės darbo eigos (suplanuotos, informacinės)

Jos vykdomos pagal cron tvarkaraštį (ir naudojant `workflow_dispatch`), niekada nevykdomos PR. Visos jos yra informacinės.

| Darbo eiga             | Tikrina                                                                                                                                                                    | Blokuoja        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | fast-check savybių testus su atsitiktine pradine reikšme ir dideliu vykdymų skaičiumi                                                                                      | **Informacinė** |
| `nightly-resilience`   | heap augimo patikrą, chaoso gedimų įterpimą, k6 apkrovos ir ištvermės testus                                                                                               | **Informacinė** |
| `nightly-llm-security` | promptfoo įterpimo apsaugą (blokavimo režimu) ir garak zondus (praleidžiama, jei nėra teikėjo paslapties)                                                                  | **Informacinė** |
| `nightly-schemathesis` | OpenAPI sutarčių fuzzingą (schemathesis) su veikiančiu OmniRoute, naudojant `docs/openapi.yaml` — aptinka specifikacijos pažeidimus / neapdorotas 500 klaidas (Fazė 8 B.4) | **Informacinė** |
| `nightly-mutation`     | Stryker mutacijų testavimo rezultatą sparčiojo vienetų testavimo etape — išlikusios mutacijos atskleidžia silpnus tikrinimus                                               | **Informacinė** |
| `nightly-compat`       | Node variklio suderinamumo matricą visuose palaikomuose `engines.node` intervaluose                                                                                        | **Informacinė** |

Našumo bazinės reikšmės (heap, TTFB, kūrimo laikas) įrašomos, bet pagal jas vykdymas neblokuojamas: žr. [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — matuoja kiekvienus skaitmeninius vartus taip, kaip tai daro CI, ir atspausdina likusią laisvą erdvę kiekvienam vartui (`scripts/quality/baseline-headroom.mjs`). Naktinis `baseline-headroom` darbas skelbia lentelę darbo eigos vykdymo suvestinėje ir įkelia JSON/Markdown ataskaitą kaip `baseline-headroom-<run_id>`, saugomą 90 dienų. Įspėjimo ir kritinės eilutės nurodo vartus, esančius 10 % atstumu nuo jų viršutinės ribos arba jau virš jo. Peržiūrėkite šias ataskaitas kaip išankstinį įspėjimą apie išnaudotą biudžetą; apžiūrėkite pažeidusio vartų `_rebaseline_*` užrašus. Darbas nebekuria ar neatnaujina nuolatinės problemos; #12149 išsaugo ankstesnę ataskaitų istoriją.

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

#### `check-key-completeness` — raktų rinkinio pariteto vartai

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, darbas `i18n-ui-coverage`). Lygina kiekvieno `src/i18n/messages/<locale>.json` lapų raktų rinkinį su `en.json` ir sugenda bet kuriame nėra arba papildomame lape, neatsižvelgiant į tai, kada raktas buvo pridėtas. `__MISSING__:` vietos žymekliai laikomi esamais (jų turinys yra santykio vartų reikalas). Tai yra absoliutus dviejų diff-based/percentage vartų papildymas: `check-ui-keys-coverage` užtikrina 80 % žemiausio lygio kiekvienoje lokalėje (43 nėra raktų iš ~ 13 000 vis dar skaitoma 99,7 %), o `check-new-key-coverage` vertina tik tuos klavišus, kuriuos PR prideda prie `en.json`. Lokalės paketas sugeneruojamas iš `en.json` tos dienos, kai buvo nupjauta jos šaka, ir verčiama kelias dienas, o bazė nuolat prideda raktų; PR paketas neprideda jokio klavišo, todėl abu broliai ir seserys tylėjo, kai 1 partija (#13044) sumažino 43 klavišus devyniose lokalėse, o 2 partijos (#13660) – 10 klavišų aštuoniose (2026-09-15). Pataisykite raudoną su `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` lapas reiškia, kad šaltinis jį numetė — `sync-ui-keys` numeta (`--prune-extra`, numatytasis). `--warn` praneša be klaidų. `--catalog=cli` atlieka tą patį palyginimą per `bin/cli/locales` (`npm run i18n:check-keys:cli`); abu žingsniai gyvena darbe `i18n-ui-coverage`. Absoliutus patikrinimas taikomas tik išleidimo režimui: funkcija PR mato `SKIP reason=pr-mode`, o pataisa vykdoma leidimo atnaujinimo arba vertimo bangoje, niekada ypatybėje PR; PR, pakeičiantis lokalių katalogus, kiekvienas iš jų vertinamas pagal sujungimo bazę (žr. „Du režimai“ užduotyje `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n vartai

`check-ui-value-drift` sesuo. Tas pagauna anglišką vertę, kuri buvo** perrašytas** o jo vertimai buvo palikti; šis pagauna anglišką raktą, kuris buvo** pridėta** o kai kurios vietos niekada to negavo.

`check-ui-keys-coverage` nemato šios klasės: ji nustato minimalią procentinę ribą kiekvienai lokalei, o vienuolikos nėra raktų iš ~ 13 000, todėl aprėptis yra 99,9%. Kalbos procentas negali išreikšti „ši funkcija išsiųsta neišversta“ — visa funkcija gali patekti į naują lokalę be teksto ir niekada nejudinti numerio.

Įvykis, kurį užkoduoja: 3 Orchestration Canvas fazė išvertė vienuolika klavišų 42 tuo metu egzistavusiose lokalėse. Po kelių valandų ES kalba išleista partija (#13044) perdavė atpirkimą 51 vietovėje, o devyni naujokai (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) jų taip ir negavo. `deepMergeFallback` pakeičia anglų kalba nesantį raktą, todėl gedimo režimas buvo neišverstas UI o ne tuščias UI — real, ir tylus pagal konstrukciją.

Kaip ir jo brolis** nežinantis** , lyginant anglų kalbą sujungimo bazėje su veikiančiu medžiu, todėl iš anksto esamos spragos lieka užšaldytos ir vartams nereikėjo persikelti.

**`__MISSING__:<english>` markeris jo netenkina (nuo 2026-09-17).** Anksčiau tai buvo dokumentuotas atidėjimo — vykdymo laikas grįžta į teisingą anglišką — kol aštuonios funkcijos PRs 2026-09-16 pridėjo 61 raktą ir žymeklį įspaudė į visas 65 lokales, o ne išvertė: šie vartai priėmė kiekvieną, niekas neužblokavo PRs, o blokavimo koeficientas - real-transl 3,2 % > 2,5 % + 0,5). Dabar žymeklis vertinamas kaip neesantis vertimas. Išleidimo režimas tik nuo 2026-11-13: funkcija PR mato `SKIP reason=pr-mode`, o išleidus PR (`BASE_REF=origin/main`) vartai įvertina kiekvieną pridėtą ciklo klavišą. Pataisykite raudoną leidimo atnaujinimo arba vertimo bangą naudodami `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` arba visas lokales lygiagrečiai su `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, atskirtas-saugus, atsisako paleisti be `OMNIROUTE_TRANSLATION_*` env). Raktas, kuris turi likti angliškas (prisegtas product/engine/flag pavadinimas), priklauso `scripts/i18n/untranslatable-keys.json`, niekada už žymeklio. `vi` visiškai uždraudžia žymeklius (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — stovi-testo vartai

Failas `vitest.config.ts` `exclude` sąraše yra testas, kuris nepaleidžiamas ir atrodo kaip aprėptis tiems, kurie skaito medį. Už komentaro `// #8618 — pre-existing failure; remove this exclusion when fixed` susikaupė šešiasdešimt du failai. #8618 leidimas buvo uždarytas 2026-08-11, o jo stebimas sąrašas išaugo nuo 45 iki 62, o kiekvienas naujas paveldėjo komentarą, nurodantį negyvą problemą. Kai sąrašas pagaliau buvo išmatuotas failas po failo (#13204),** 51 iš 62 atlaikė dabartinį medį, nepakeitus šaltinio** .

Vartai reikalauja kiekvieno išskyrimo, kuris išsprendžiamas tikrame faile, kad (a) pavadintų sekimo problemą ir (b) būtų rodomas `config/quality/vitest-exclusions.json` su išmatuota būsena, todėl pridėjus vieną yra peržiūrima skirtumai skirtame faile, o ne dar viena eilutė 60 įrašų masyve. Ji sąmoningai pakartotinai nevykdo neįtrauktų testų —, kurie kainuoja ~ 10 minučių ir priklauso periodiniam darbui; inventoriaus įrašai, kada kiekvienas buvo paskutinį kartą matuojamas.
