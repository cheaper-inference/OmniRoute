# Quality Gates Reference (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Šis dokuments ir autoritatīvā atsauce visām OmniRoute CI kvalitātes kontrolēm.
Tajā ir aprakstīta katra kontrole, ko tā validē, kurā CI uzdevumā tā tiek izpildīta, vai tā izmanto
pakāpeniski paaugstināmu bāzes līmeni vai izpildes/neizpildes politiku un vai tā bloķē būvējumu vai ir tikai informatīva.

Īsu kopsavilkumu un atļauto elementu saraksta politiku skatiet `AGENTS.md` sadaļā
"Quality Gates & Ratchets". Šīs pašas sistēmas kritisko novērtējumu, brieduma klasifikāciju un no rīkiem neatkarīgu
replikācijas plānu skatiet
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Vārtu inventārs un izpildes profili

### Kandidātu uzņemšana

CI un kvalitātes vārtu darbplūsmas katra izsniedz stabilu spriedumu: `Gate / CI` un
`Gate / Quality`. To versētā uzņemšanas politika uzskaita katru augšupējo
uzdevumu kā obligātu vai ieteicamu. Piemērojamam obligātam uzdevumam ir jābūt
veiksmīgam: trūkstoši, atcelti, izlaisti, gaidoši un nezināmi rezultāti nevar
izveidot PASS. Derīga tikai dokumentācijas vai tikai kataloga klasifikācija var
padarīt koda joslu nepiemērojamu; PR bez koda tā vietā ir jāizpilda
`test-doc-pinned` uzdevums (nosacījums `pr-without-code`); melnraksta PR nav
pieņemts kandidāts. `hotfix` iezīme neatceļ nepieciešamību pēc pierādījumiem.

Abas darbplūsmas aptver PR uz main/release atzariem, nosūtīšanu uz `main`, manuālu
palaišanu un merge-group notikumus. Push, dispatch un merge-group palaiž pilno
atlasi. Nosūtīšana uz `release/**` tās nepalaiž (2026-10-18): katras izmaiņas jau
izpildīja matricu savā PR, bet apvienotās kombinācijas pārbaude ir Release-Green
uzdevums (`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork un merge group izmanto
mitinātus izpildītājus uzdevumiem, kuri citādi izvēlētos pašmitinātus
izpildītājus; pirms ieviešanas ir jāpārbauda pietiekama mitināto izpildītāju
jauda.

Parasts PR palaiž ātro atlasi. Uzņemšanas politikas `full-code` joslas
(package artifact, Electron smoke, Bun SQLite, ecosystem un protocol clients)
darbojas tikai Mergify rindas melnrakstā vai pilnā palaišanā:
`gh workflow run ci.yml --ref <branch>`. Integrācijas komplekts
(`test-integration`, divas daļas) šīs joslas atstāja 2026-11-28 un darbojas katrā
gatavā koda PR: kamēr tas darbojās tikai omni-queue paketē, PR, kas salauza
integrācijas testu, pats bija zaļš, bet paketē — sarkans.

Pārlūkprogrammas E2E (`test-e2e`, deviņas daļas, nosacījums `e2e-surface`) šīs
joslas atstāja 2026-11-29 tā paša iemesla dēļ: #21442 mainīja informācijas paneļa
modālo logu, savā CI izlaida E2E un omni-queue paketē neizturēja specifikāciju.
Pilnā palaišanā tas joprojām darbojas katrai koda izmaiņai, kas nav tikai testu
izmaiņa. Gatavs PR to palaiž, un `Gate / CI` to pieprasa, ja izmaiņas skar E2E
virsmu; citi PR to izlaiž. Virsma ir viena klasifikatora izvade `e2eSurface`
(`touchesE2eSurface()` failā `scripts/quality/classify-pr-changes.mjs`), ko
nolasa gan uzdevuma `if`, gan uzņemšanas nosacījums. Tā nolasa to, ko PR maina
virs bāzes gala: apvienošanas komita failus, ko palaišana izraksta, salīdzinot
ar tā pirmo vecāku
(`scripts/quality/pr-merge-files.mjs`, nodots ar `--e2e-surface-from`). Citi
karodziņi nolasa `base.sha..head.sha`, un PR, kas atpaliek no savas bāzes, šis
diff arī apgrieztā secībā uzskaita to, ko bāze mainīja kopš atzarošanās punkta
(#21344, 103 komitus aiz muguras: 333 faili pret 8). Ja apvienošanas komita
sarakstu nevar nolasīt, `e2eSurface` ir `true`. Virsmā ietilpst:

- saskarne: `ui` izmaiņu domēns (`src/app/(dashboard)/**` un
  `src/shared/components/**`), pārējais `src/app/**` bez `src/app/api/**` un
  bez maršrutu apstrādātājiem (lapas ārpus informācijas paneļa, izkārtojumi,
  `globals.css`, kļūdu lapas) un piegādātais komplekts `packages/ui-kit/**`;
  katrā gadījumā bez to testiem un dokumentiem;
- ieraksti, kuriem iziet cauri katra lapa: `src/proxy.ts` un
  `src/server/authz/**` (authz konveijers nosaka piekļuvi katrai lapai, tostarp
  ceļam uz `/login`), `next.config.*`, `postcss.config.*`, `package-lock.json`
  (`next`, `react` vai `@playwright/test` atjauninājums maina lietotni vai paša
  komplekta izpildītāju), `src/i18n/request.ts` un
  `src/i18n/routeNamespaces.generated.json`, bez to testiem un dokumentiem;
- paša komplekta faili: `tests/e2e/**` bez tur esošajiem `*.test.*` failiem
  (`ecosystem`, `protocol-clients` un `system-failover` pieder citiem
  uzdevumiem; Playwright `testMatch` ir `**/*.spec.ts`, tāpēc tiek ņemtas vērā
  specifikācijas un blakus esošie moduļi, ko tās importē),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` un `scripts/dev/run-next-playwright.mjs`
  (serveris, ko palaiž Playwright).

Apzināti izlaists, lai šāds PR tomēr vispirms izpildītu E2E specifikācijas
omni-queue paketē:

- tikai `package.json`: tā skripti bieži mainās un nemaina lietotni (atkarības
  atjauninājums maina arī `package-lock.json`, kas tiek ņemts vērā);
- `public/**`: statiskie faili, kurus serveris apkalpo bez izmaiņām;
- `src/i18n/messages/**`: tikai kataloga diff nav kods, tāpēc tam nepieciešamā
  E2E uzdevuma būve netiek palaista, un tulkošanas vilnis pieder laidienam;
- koplietotie āķi un glabātavas ārpus šiem ceļiem: bez importēšanas grafa tos
  nevar norobežot ar ceļa prefiksu;
- aizmugursistēmas kods: `src/app/api/**` un katrs Next maršruta apstrādātājs
  (`route.ts`, `.tsx`, `.js`, `.mjs`) citur zem `src/app/**`, piemēram,
  `src/app/a2a/route.ts` un `src/app/healthz/route.ts`. Apstrādātājs zem
  `src/app/(dashboard)/**` paliek `ui` domēnā.

PR, kuriem šī nosacījuma dēļ pirms `Gate / CI` ir jāizpilda deviņas daļas, papildus
funkcionalitātes PR uz virsmas:

- laidiena PR uz `main`, tiklīdz tas iziet no melnraksta: tā apvienošanas komits
  ietver visu ciklu;
- sinhronizācijas PR (`main` nākamajā `release/vX.Y.Z`), kuru apvienošana ienes
  saskarnes failu vai kādu no iepriekš minētajiem ierakstiem;
- robota PR no `chore/derived-refresh`, kad tas maina
  `config/quality/e2e-timings.json`.

Katrs JSON apliecinājums identificē izrakstīto SHA, darbplūsmas palaišanu un
mēģinājumu. CLI noraida izrakstīšanas/notikuma SHA neatbilstību. Darbplūsmas testi
saista politikas dalību ar sprieduma uzdevuma `needs` sarakstu, lai jauna vai
noņemta josla nevarētu klusi pazust. Apliecinājumi attiecas uz savu darbplūsmu,
nevis publicēšanu, izvietošanu vai esoša ieteicamā skenera iekšējo darbību. Abu
pārbaudes nosaukumu aktivizēšana atzaru noteikumos ir atsevišķa administratīva
izmaiņa; šo uzdevumu pievienošana pati par sevi neaizsargā atzaru.

### Apvienot rindu

> **2026-11-19: sapludināšanas rinda ir pārtraukta** (īpašnieka lēmums). `.mergify.yml` Nr
> ilgāk definē rindu un noraida sapludināšanas komandas, kas apvieno vai pārraksta vilkšanas pieprasījumu.
> Izlaidumi PRs tiek apvienoti ar roku saskaņā ar repozitorija noteikumu kopu "Pieprasīt zaļos vārtus aktīvajos
> `Gate / CI` + `Gate / Quality`
> omni-queue pēc tam ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Tālāk aprakstītā Mergify melnrakstu darbplūsmas apstrāde joprojām ir `ci.yml` un `quality.yml`, taču vairs netiek atvērts neviens sapludināšanas melnraksts.

`queue` etiķete nosūta PR uz sapludināšanas rindu (`.mergify.yml`). Mergify atver PR melnrakstu `mergify/merge-queue/` atzarā, CI palaiž tur pilnu atlasi, un sākotnējais PR tiek sapludināts, kad `Gate / CI`, `Gate / Quality` un `Merge integrity (changelog + generated skills)` tiek nokārtoti.

Pēc rindas nosūtīšanas ne vienmēr tiek atjaunots PR. Komentējiet to `@mergifyio queue`.

### PR virsraksta/pamatteksta labojumi un mērķa maiņa

`ci.yml`, `quality.yml` un `api-route-typecheck.yml` klausās `pull_request` `edited`
notikumu, ko GitHub nosūta divām dažādām darbībām:

- **Bāzes maiņa** (mērķa maiņa, kā katrā release iesaldēšanas reizē). Notikums satur
  `changes.base`. Izpilde validē head uz jaunās bāzes tieši tāpat kā `synchronize`
  notikums, kopīgajā vienlaicīguma grupā, tādējādi atceļot novecojušo izpildi uz vecās bāzes.
- **Virsraksta vai pamatteksta labojums** (`changes.title` vai `changes.body`, bez `changes.base`). Boti veic
  vairākus šādus labojumus katram pull request: Mergify ieraksta savas rindas kopsavilkumu
  savos melnrakstos, CodeRabbit — savu kopsavilkumu, bet Blacksmith lietotne — savu kājeni. Šāda izpilde izmanto
  savu vienlaicīguma grupu (`-metadata-edit-<run_id>`), tāpēc tā nevar atcelt īsto izpildi ar to pašu head,
  un katrs darbs tiek izlaists, ieskaitot `Merge integrity`. Izpilde beidzas ar statusu `skipped`.

`edited` notikums, kurā nav norādīta neviena no izmaiņām, palaiž visu.

Izlaists darbs tiek nosaukts, izmantojot tā nevērtēto `name:` izteiksmi, tāpēc katram darbam,
kura pārbaudi patērētājs nolasa pēc nosaukuma (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), ir izteiksmes nosaukums. Rediģēšanas
izpildes izlaistais darbs tādējādi nekad neiegūst nepieciešamo nosaukumu, un īstās izpildes pārbaude
paliek jaunākā ar šo nosaukumu zaram paredzētajiem noteikumiem, Mergify un omni-queue. Izlaista pārbaude ar
nepieciešamo nosaukumu zaru noteikumiem tiktu nolasīta kā sekmīga, bet Mergify — kā nesekmīga; tieši tā
vienā gadījumā (2026-11-04) tika izņemts no rindas #18961.
omni-queue neļauj izpildei, kas beigusies ar statusu `skipped`, aizstāt īstās izpildes
uz šī head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Šo līgumu nostiprina `tests/unit/ci-mergify-candidate.test.mjs` un
`tests/unit/merge-queue/workflows.test.mjs`.

### Saglabātie pierādījumi pieņemšanas reducētājā

`scripts/quality/validate-release-acceptance.mjs` reducē iesniegto plānu un tā
manifestus; tas nenosaka, ka plāns aptver visu release konveijeru.
Tā pārskati skaidri iestata `releaseAcceptance: false`, pat tad, ja šis plāns ir
`VERIFIED`. `release-acceptance.yml` darbplūsma joprojām izmanto ēnu fixtures, nevis
reālus būvēšanas, pakotņu, sāknēšanas vai paaugstināšanas saņemšanas apliecinājumus.

CLI pieprasa `--evidence-root`, lai pārbaudītu saglabātos pierādījumus. Faili tiek atrisināti kā
`<evidence-root>/<artifact_id>/<member>` un jaukti, izmantojot SHA-256. PASS ieraksts
bez pierādījumiem, trūkstošs vai mainīts fails, nedrošs ceļš vai simboliskā saite neļauj veikt
pārbaudi. Trūkstoši faili nav līdzvērtīgi tukšiem sekmīgiem žurnāliem. Esošās
SHA/run/attempt pārbaudes paliek neatkarīgas: atbilstoši baiti nevar glābt novecojušu saņemšanas apliecinājumu. Faila integritāte nav izpildes autentiskuma vai artefakta paaugstināšanas pierādījums.

### Statiskās skenēšanas inventārs

Versiju kontrolē esošais npm aliasu inventārs un statiskās skenēšanas dalība atrodas
`config/quality/gate-manifest.json`. Palaidiet `npm run check:gate-manifest`, lai validētu
skriptu nosaukumus un precīzas komandas pret `package.json`; papildinājumi, noņemšana un
komandu novirzes izraisa kļūmi gan lokālajā āķī, gan izmaiņu klasifikācijas darbos CI.
Alias nav darbplūsmas darbs, matricas instance vai testa gadījums: šos skaitļus
nedrīkst uzrādīt kā savstarpēji aizvietojamus.

Izmantojiet `npm run quality:scan -- --list` vai `npm run quality:scan:fast -- --list`,
lai pārbaudītu atlasītos aliasus, tos neizpildot. Izpildītājs izsauc npm ieejas punktu, tāpēc tiek saglabāta tā izpildlaika vide
(tostarp Bun, ja tas ir konfigurēts). Manifests reģistrē aliasus ārpus šiem profiliem kā atsevišķi izsaucamus,
un uzturēšanas komandas ir aizliegtas tikai lasāmas skenēšanas profilos.

Šie profili aptver tikai statisko skenēšanu. Tie neapliecina produkta testus,
pārklājumu, pakotņu veidošanu, ārējās pārbaudes vai kandidāta pilnīgu release pieņemšanu.
Darbplūsmas uzņemšanai tiek izmantoti saistītais `config/quality/admission-policy.json` un
`scripts/quality/admission-verdict.mjs`. Release-observer profili paliek atsevišķi;
pārbaudiet to piemērojamās pārbaudes un saņemšanas apliecinājumus neatkarīgi. Pilna observer statiskās
komandas ir deklarētas `config/quality/release-green-static-profile.json`, tostarp
`audit:deps`, mutācijas testu atlase un tulkošanas pārbaudes. Ielādētājs validē npm
komandas pret package.json un modelētajām CI/Quality deklarācijām; tas noraida novirzes,
nevis izpilda čaulas tokenus kā argumentus. Nepieciešamais skenera SKIP/INCOMPLETE izvads
nevar noteikt PASS. Profilā ir reģistrēti tā ārējie izņēmumi, un tas neaizstāj viesoto pārklājumu,
testu matricas, pakotņu vai izvietošanas pierādījumus. Tālāk sniegtais prozas inventārs
ir atsauce, nevis pierādījums tam, ka vārteja patiešām tika palaista.

Skripti atrodas `scripts/check/` (politikas vārtejas) un `scripts/quality/` (ratchet dzinējs).
CI patiesais avots ir `.github/workflows/ci.yml`.

### Release PR ātrais ceļš (`quality.yml`)

`.github/workflows/quality.yml` papildina CI pārbaudes `main`/release PR, nosūtīšanas uz `main`,
dispečēšanas un sapludināšanas grupām. PR izmanto ceļu filtrētās ātrās pārbaudes. Pastāvīgi
atspējotā dublētā būvēšana ir noņemta; CI paliek faktiskās būvēšanas/pakotnes/palaišanas pārbaudes.
Vienību testu kopa un vitest darbojas tikai CI (`Unit Tests (N/16)` un `Vitest`).

| Job                                              | Scope                                                                                                                                   | Blocking            |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Docs Gates (fast-path)`                         | Dokumentācijas/koda PR; API dokumentācijas atsauces un visa dokumentācija                                                               | Jā                  |
| `Fast Quality Gates`                             | Koda PR; statiskās pārbaudes, ko neizpilda neviens ci.yml darbs, jauna koda ratchets, TS7 ratchet, aizmirstie blakustesti (informatīvi) | Jā                  |
| `Impacted unit tests (TIA shadow)`               | Koda PR; vienību testi, kurus ietekmē izmaiņas, kā pierādījums #8084 (ārpus `Gate / Quality`)                                           | Nē                  |
| `Merge integrity (changelog + generated skills)` | PR, kas nav melnraksti; izmaiņu žurnāls un ģenerēto prasmju sinhronizācija                                                              | Jā, tostarp fork PR |

#### Aizmirsto blakustestu pārskats

`npm run check:forgotten-sibling-tests` tiek izpildīts kā informatīvs `Fast Quality Gates` solis un atkārtoti izmanto
importu atrisinātāju, kas atrodas testu ietekmes kartē.
Katram mainītajam produkcijas modulim tas ziņo deterministiskas
`changed module/symbol -> static consumer -> candidate sibling test` ķēdes, ja kandidāta
tests nav pull request izmaiņu kopā. Markdown kopsavilkums un JSON rezultāts tiek saglabāts kā
`forgotten-sibling-tests` darbplūsmas artefakts kalibrēšanai pirms jebkādas bloķējošas ieviešanas.

Barelu atkārtoti eksportējumi un dinamiskie importi ir tikai atrisināšanas diagnostika; tie nekad nerada
bloķējošu atradni. Pārskatītie izņēmumi atrodas
`config/quality/forgotten-sibling-allowlist.json`. Katram ierakstam jānorāda patērētājs un kandidāta
tests, jāsniedz konkrēts pamatojums un jāietver saite uz GitHub problēmu vai pull request. Nepareizi formatēti ieraksti
izraisa drošu noraidīšanu. Izņēmumi nevar apspiest dzēstu kandidāta testu vai diff, kas pievieno `.skip`/`.todo`;
apgalvojumu vājināšana un cita maskēšana joprojām ir neatkarīgi bloķējošās
`check:test-masking` pārbaudes pārziņā.

### Darbs: `lint`

Darbojas koda izmaiņām pieņemtos PR uz `main` vai `release/**`. Kļūmes gadījumā bloķē sapludināšanu.

| Skripts (`npm run ...`)           | Validē                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bloķējošs                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | Node.js versija atrodas atbalstītajā diapazonā                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Jā                                        |
| `check:cycles`                    | Cikliskie importi visā `src/` + `open-sse/` (balstīti uz AST, atrisināti `paths` no tsconfig). Bare iziet ar kodu 1 ikreiz, kad pastāv cikls (fail-closed kopš #15281), un uzskaita SCC. `check:cycles:ratchet` (ko palaiž CI) bloķē izpildi, ja skaits pārsniedz `metrics.cycles` griestus failā `quality-baseline.json` — pašlaik 14, `direction: down`, tāpēc tas var tikai samazināties (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Jā (ratchet)                              |
| `check:boundary`                  | `open-sse → src` saistība: unikālie failu–faila importi no dzinēja uz lietotni (`scripts/quality/measure-boundary.mjs`; malu saraksts ir v4 kodola/moduļu sadalīšanas novēršanas darbu saraksts). Bare = informatīvs pārskats (tāds pats kā `quality:boundary`). `check:boundary:ratchet` (ko palaiž CI, arī `quality.yml` ātro vārtu ratchet ciklā) bloķē izpildi, ja skaits pārsniedz `metrics.boundaryOpenSseToSrc` griestus failā `quality-baseline.json` — sākotnēji iestatīti uz izmērīto 771, `direction: down`; `--update` tos tikai samazina; PR gadījumā salīdzināšana notiek ar bāzi (`--base-ref`, skatiet tālāk)                                                                                                                                                                                                                                                                                                                                                                                                                                          | Jā (ratchet)                              |
| `check:route-validation:t06`      | Zod shēmas ir pieejamas visos maršrutos (6. līmeņa politika)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Jā                                        |
| `check:any-budget:t11`            | Skaits `@ts-expect-error // any` nepārsniedz budžetu (11. līmeņa catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Jā                                        |
| `check:provider-consistency`      | Katram pakalpojumu sniedzējam failā `providers.ts` ir atbilstošs ieraksts failā `providerRegistry.ts` (un otrādi, atļauto vērtību saraksta ietvaros)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Jā                                        |
| `check:model-lifecycle`           | Trīs manuāli uzturētās maršrutēšanas tabulas paliek saskaņotas ar repozitorijā iekļauto dzīves cikla momentuzņēmumu (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nepiešķir punktus nevienam atsauktam identifikatoram, ko `REGISTRY` var maršrutēt; katrs `BUILT_IN_ALIASES` mērķis ir ietverts `REGISTRY` un nav ietverts atsaukto identifikatoru momentuzņēmumā; katrs atsauktais identifikators, kas joprojām atrodas `REGISTRY`, tiek pāradresēts vai uzskaitīts `allowedRetiredInCatalog`; un šajā momentuzņēmumā neviens `DEFAULT_DEGRADATION_MAP` avots vai mērķis nav atzīmēts kā atsaukts. Tas nepierāda, ka modeli pašlaik apkalpo aktīvs augšupējais pakalpojums. Darbojas bezsaistē — salīdzina ar `config/quality/model-lifecycle.json`, kas manuāli tiek atsvaidzināts ar `npm run quality:refresh-model-lifecycle` (nepieciešams tīkls; nav iekļauts CI). `allowedRetiredInCatalog` ir pakāpeniskas samazināšanas ratchet: pievienojiet ierakstu tikai kopā ar izsekošanas uzdevumu.                                                                    | Jā                                        |
| `check:fetch-targets`             | Katrs `fetch("/api/...")` klienta pusē esošajā `src/` tiek atrisināts līdz reālam `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Jā                                        |
| `check:deps`                      | Visas ar `npm install` instalējamās atkarības visos repozitorija `package.json` failos ir ietvertas failā `dependency-allowlist.json`; tiek atzīmētas jaunas nenofiksētas vai slopsquatted pakotnes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Jā                                        |
| `audit:deps`                      | Visu piecu neatkarīgo bloķēšanas failu (saknes, Electron, OpenCode spraudņu v1/v2 un pakalpojumu sniedzēja) npm audits. Augstas un kritiskas konsultācijas bloķē pull request, kas maina šo sakņu `package.json` vai `package-lock.json`, kā arī katru palaišanu, kas nav PR (nakts Release-Green atver base-red); citi pull request saņem brīdinājumu. Pārskatīti, termiņu beiguši izņēmumi failā `config/quality/dependency-audit-exceptions.json` (koplietoti ar `check:vuln-ratchet`) var attiekties uz uzskaitītām, nekritiskām izstrādes pakotnes konsultācijām; skatiet tālāk sadaļu “Atkarību konsultāciju izņēmumi”. Trūkstoši vai neveiksmīgi auditi ir INCOMPLETE un bloķē procesu. Katra tvēruma bloķēšanas jaucējvērtības un pārskati tiek saglabāti.                                                                                                                                                                                                                                                                                                     | Jā                                        |
| `check:lockfile`                  | Katra izsekotā `package-lock.json` (saknes, Electron un OpenCode pakotņu) — https reģistra integritāte, integritātes jaucējkodi, bez saimniekdatora ignorēšanas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Jā                                        |
| `check:licenses`                  | SPDX licenču atļaušanas saraksts ražošanas atkarībām                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Jā                                        |
| `check:tracked-artifacts`         | Nav būvējuma artefaktu / komitētu `node_modules` simbolisko saišu (tiek palaists arī husky pre-commit režīmā; pre-push ir apzināti minimāls — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Jā                                        |
| `check:ai-attribution`            | PR komitos, virsrakstā vai pamattekstā nav AI/bota `Co-Authored-By` piedēkļa vai AI ģenerēšanas kājenes — stingrais noteikums Nr. #16 ( `quality.yml` fast-gates ciklā PR→`release/**` — nolasa notikuma lietderīgo slodzi, ārpus PR neveic darbības — un tikai PR paredzētā darbībā `ci.yml` lint pārbaudei PR→`main`; arī husky `commit-msg` āķī; cilvēku līdzautori ir atļauti; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | Katrai Vitest izslēgšanai ir jānorāda izsekošanas uzdevums, un tai jābūt iekļautai failā `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Jā                                        |
| `check:file-size`                 | Avota faili (`.ts`/`.tsx` mapēs `src/`, `open-sse/`, `electron/`, `bin/`) nedrīkst pārsniegt `cap`, bet testu failiem (`*.test.ts(x)`) jāiekļaujas `testCap`; faili, kas iesaldēti failā `file-size-baseline.json` (`frozen` / `testFrozen`), nedrīkst pārsniegt tajos reģistrēto izmēru                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Jā                                        |
| `check:error-helper`              | Kļūdu atbildēs izpildītājos/apstrādātājos tiek izmantotas `buildErrorBody()` / `sanitizeErrorMessage()` (stingrais noteikums #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Jā                                        |
| `check:migration-numbering`       | Migrācijas failu nosaukumi: vecā `001`–`241` sērija ir iesaldēta, un jaunie faili tiek nosaukti `YYYYMMDDHHMMSS_<description>.sql`. Salīdzinot ar PR bāzi, pārbaude noraida izdzēstu migrāciju, pārdēvētu migrāciju bez saderības ieraksta, kā arī migrāciju nepareizā secībā vai rediģētu migrāciju, kuras gala shēma nav komutatīva. Tā tiek palaista arī husky pirmskomita āķī, ja komits ietver failu zem `src/lib/db/migrations/` (tiek pārbaudīti tikai nosaukumi, dublikāti un iesaldētā sērija; salīdzināšana ar bāzi paliek CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:public-creds`              | Ārpus `publicCreds.ts` nav burtisku OAuth `client_id`/`client_secret` vai Firebase Web atslēgu (stingrais noteikums #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Jā                                        |
| `check:db-rules`                  | Ārpus `src/lib/db/` moduļiem nav neapstrādāta SQL; nav barelu importu no `localDb.ts` (stingrie noteikumi #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Jā                                        |
| `check:known-symbols`             | Izpildītāji, maršrutēšanas stratēģijas un tulkotāji, kas reģistrēti to nosūtīšanas tabulās, atbilst diskā esošajiem failiem — nav palikušu bez piesaistes vai nedeklarētu simbolu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Jā                                        |
| `check:route-guard-membership`    | Katrs maršruts, kas palaiž bērnprocesu, tiek klasificēts ar `isLocalOnlyPath()` (stingrie noteikumi #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Jā                                        |
| `check:test-discovery`            | Katrs `*.test.ts` / `*.spec.ts` fails repozitorijā tiek apkopots vismaz vienā testu izpildītājā (ratchet: bāzlīnijas failā `test-discovery-baseline.json` esošais bāreņu failu saraksts var tikai sarukt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Jā                                        |
| `check:test-tla-order`            | Neviens `node:test` fails mapē `tests/unit` nereģistrē testu, nesasniedz augstākā līmeņa `await` un pēc tam nereģistrē citus testus (#18045; ratchet: `test-tla-order-allowlist.json` var tikai sarukt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Jā                                        |
| `check:agent-skills-sync`         | Ģenerētie aģentu prasmju artefakti atbilst to avota katalogam (nav noviržu). Izlaides režīmā tiek pārbaudīta katra prasme; funkcionalitātes PR (`pr` režīmā) pārbauda tikai tās prasmes, kuru ģenerētais teksts tajā tiek rediģēts — skatiet [Ģenerētie faili un atvasinātās bāzlīnijas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | Pakalpojumu sniedzēju logotipiem/aktīviem ir reģistrēts izcelsmes ieraksts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `lint:json`                       | JSON konfigurācijas faili tiek parsēti un atbilst repozitorija lint noteikumiem                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `typecheck:core`                  | TypeScript kompilācija bez kļūdām (tiek sniegti tikai informatīvi brīdinājumi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Jā                                        |
| `typecheck:noimplicit:core`       | Stingrs `noImplicitAny` — vērsts uz nākotni; daudziem jau esošiem izsaukumiem vēl nepieciešamas anotācijas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Ieteikuma** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, kas aptver `src/app/(dashboard)/**` (#7033) — `typecheck:core` atlasītais 27 failu atļauto failu saraksts neietver nevienu dashboard TSX failu, un `next build` arī nekad neveic tā tipu pārbaudi (`next.config.mjs` iestata `ignoreBuildErrors: true`), tādēļ bāreņidentifikatoru regresijas tur (#6625/#6909) CI vidē nebija redzamas. Izmaiņas tiek salīdzinātas ar iesaldētu katra faila/TS koda skaita bāzeslīniju (`config/quality/dashboard-typecheck-baseline.json`, izmantojot tādu pašu novecojušas izpildes modeli kā `check:known-symbols`) — vārteja neizdodas tikai tad, ja ir JAUNAS kļūdas, kas pārsniedz bāzes skaitu; samaziniet slieksni ar `--update`, kad jau esoša kļūda ir novērsta.                                                                                                                                                                                                                                                                                                                                                     | Jā                                        |
| `check:build-typecheck`           | Visas lietotnes produkcijas tipu pārbaude, izmantojot `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), ko neaptver `typecheck:core` virsmas 27 failu atļauto failu saraksts un dashboard vārteja. Izmaiņas tiek salīdzinātas ar `config/quality/build-typecheck-baseline.json`; jauna vai palielināta skaita vērtība pa (failu, kodu) izraisa kļūmi, bet mazāks skaits pieprasa sliekšņa samazināšanu. `--update` atsakās darboties, kamēr izpildē ir jauns vai palielināts pāris, ja vien nav nodots `--force-regressions`, un atsakās no jauna apklusināta faila, ja vien nav nodots `--force-nocheck`, tādēļ bāzeslīnijas paplašināšana, lai iegūtu sekmīgu rezultātu, un pastāvīga klusēšanas piešķiršana ir divas atsevišķas, apzinātas darbības. Vienkāršs `--force` tiek noraidīts. Tā arī pārbauda, vai būvēšanas tvērumā nav `@ts-nocheck`, salīdzinot ar `config/quality/ts-nocheck-baseline.json`, jo fails, kas to izmanto, vispār neziņo par diagnostiku un pretējā gadījumā būtu neredzams visām vārtejām. | Jā                                        |

#### Divas tipu pārbaudes programmas sniedz atšķirīgas atbildes

`typecheck:core` un `check:build-typecheck` kompilē atšķirīgas programmas ar atšķirīgām
opcijām, un tas pats fails vienā no tām var būt bez kļūdām, bet otrā — kļūdu pilns.

`tsconfig.build.json` iestata `"strict": false`, tādēļ `noImplicitAny` ir izslēgts. Core
konfigurācija kompilē atlasītu 27 failu atļauto failu sarakstu ar stingrākām opcijām un seko
katra ieraksta importēšanas grafam, tādēļ faili, kas būvēšanas programmā nekad neparādās,
tur joprojām tiek pārbaudīti.

Šīs sekas ir svarīgas, nosakot, vai fails ir tipizēts: **nulle diagnostikas
zem `check:build-typecheck` nenozīmē nulli**. Noņemot `@ts-nocheck` no 26
failiem, izrādījās, ka 23 no tiem būvēšanas programmā ir bez kļūdām; sešpadsmit no
tiem stingrajā programmā atklāja aptuveni 120 implicit-any kļūdas. Pirms faila
atzīšanas par tīru pārbaudiet abas programmas.

### Darbs: `quality-gate`

Darbojas pēc `lint` (tas nolasa lint darba ESLint pārskatu), paralēli vienību shardiem un
`test-coverage`: tas negaida pārklājuma rezultātus. Kļūmes gadījumā bloķē sapludināšanu.

| Skripts                      | Validē                                                                                                                                                                                               | Bloķējošs          |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `quality:collect`            | Izveido `quality-metrics.json` (ESLint brīdinājumu/kļūdu skaits no lint uzdevuma pārskata, OpenAPI un i18n UI pārklājums; šajā uzdevumā nav pārklājuma pārskata)                                     | Jā (pirms ratchet) |
| `quality:ratchet`            | Katra metrika failā `quality-baseline.json`, izņemot `coverage.*`, nav pasliktinājusies (`--allow-missing --except coverage.`; ESLint brīdinājumi ≤ bāzlīnijas vērtībai)                             | Jā                 |
| `check:duplication`          | Koda dublēšanās (`jscpd@4`) nepārsniedz failā `quality-baseline.json` norādīto bāzlīniju                                                                                                             | Jā                 |
| `check:complexity`           | Faila līmeņa ciklomātiskā sarežģītība nepārsniedz ierobežojumu (ESLint kodola `complexity` + `max-lines-per-function`)                                                                               | Jā                 |
| `check:cognitive-complexity` | Kognitīvās sarežģītības ratchet (`eslint-plugin-sonarjs`) — atsevišķa ESLint caurlaide; CI abas apvieno vienā `check:complexity-ratchets` darbībā                                                    | Jā                 |
| `check:dead-code`            | Neizmantoto eksportu/failu ratchet (`knip`) nepasliktinās salīdzinājumā ar bāzlīniju                                                                                                                 | Jā                 |
| `check:compression-budget`   | Saspiešanas etalona budžets — ietvara līmeņa marķieru ietaupījuma minimumi nedrīkst pasliktināties                                                                                                   | Jā                 |
| `check:type-coverage`        | Tipizētās daļas procentuālais ratchet (`type-coverage`) nepasliktinās; lielā mērā ietver `typecheck:noimplicit:core`                                                                                 | Jā                 |
| `check:codeql-ratchet`       | Atvērto CodeQL brīdinājumu skaits nepasliktinās (nolasa, izmantojot `gh api`; bez marķiera pieklājīgi izlaiž) — atsvaidzināšanas biežumu un manuālo izsaukšanu skatiet tālāk sadaļā “CodeQL ratchet” | Jā                 |
| `check:type-scale-ratchet`   | Kit tipu mērogs: izmēri zem 12 px un `font-bold` tikai `src/` mapē drīkst samazināties (`typeScaleSubFloorSizes`, `typeScaleFontBold`); arī pre-commit āķī                                           | Jā                 |

#### Pārklājuma ratchet darbojas `test-coverage`

Faila `quality-baseline.json` metrikas `coverage.*` netiek vērtētas `quality-gate`. Uzdevums
`test-coverage` (“Coverage”) tās novērtē pats, tūlīt pēc darbības, kas izveido apvienoto
pārskatu (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` saglabā metrikas, kuru nosaukums sākas ar prefiksu, bet `--except <prefix>`
  saglabā visas pārējās metrikas (`scripts/quality/lib/metric-filter.mjs`). Izmantojot `--only coverage.`
  kolektors nolasa tikai pārklājuma kopsavilkumu un neko citu: neveic ESLint caurskati un neizmanto lint
  artefaktu, tāpēc `test-coverage` nav atkarīgs no `lint`.
- Izpilde `test-coverage` ir stingra: tajā nav `--allow-missing`, tāpēc bāzlīnijas `coverage.*` metrika,
  kas nav iekļauta pārskatā, izraisa uzdevuma kļūmi. Filtrs, kas atlasa nulli bāzlīnijas metrikas
  (drukas kļūda prefiksā), iziet ar kodu 2, nevis sekmīgi izpildās ar nulli metrikām.
- Katra bāzlīnijas metrika tiek novērtēta tieši vienā no abiem uzdevumiem;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` nolasa bāzlīniju un `ci.yml`
  un neizdodas, ja abi segmenti pārklājas vai kāda metrika netiek iekļauta.

Kāpēc šāds sadalījums: iepriekš `quality-gate` gaidīja tikai `test-coverage`, lai nolasītu pārklājuma
kopsavilkumu, tādējādi visu uzdevumu novietojot CI kritiskā ceļa beigās, bet tā `--allow-missing`
pārvērta trūkstošu pārklājuma pārskatu par izlaistu pārklājuma ratchet. Tagad deterministiskie ratchet
procesi darbojas neatkarīgi no tā, kas notiek vienību shardos vai pārklājuma uzdevumā. Pārklājuma
regresija izraisa `test-coverage` uzdevuma kļūmi (pārbaude “Coverage”), nevis vairs “Quality Ratchet”.

#### Vienību pārklājums: apvienots pa shardiem

Katrs `test-unit` shards apvieno savu neapstrādāto V8 pārklājumu, bet `test-coverage` apvieno 16
rezultātus pārskatā, kas nosaka iznākumu. Katrā notikumā (pull request, push, omni-queue
kandidāts, `merge_group`, dispatch):

- katrs shards izpilda komplektu ar neapstrādātu V8 pārklājumu, to noslēdz (`prepare-v8-coverage.mjs pack`),
  apvieno noslēgto artefaktu vienā daļējā kopainā (`prepare-v8-coverage.mjs merge-shard`,
  izmantojot pieņemšanu, verifikāciju un apvienošanu, ko izmanto `prepare`) un augšupielādē to kā
  `coverage-partial-<attempt>-<shard>`. Daļējais artefakts ietver noslēgto neapstrādāto manifestu, no kura tas tika
  apvienots (`pack-manifest.json`, baits baitā). Sekmīgs shards neko citu neaugšupielādē; neveiksmīgs shards
  joprojām augšupielādē savus neapstrādātos failus kā `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` izvēlas katras fragmenta ražotāju, izmantojot `select-v8-coverage.mjs <receipt> 16 partial` (pēdējais shard mēģinājums, veiksmīgs, ar tās iesaiņošanas, sapludināšanas un augšupielādes darbības ir veiktas: noteikums, ko ievēroja neapstrādātie artefakti, saskaņā ar savu saņemšanas politiku `v8-shard-partial-provenance-v1`), lejupielādē šīs 16 daļas pēc artefakta id, saloka tās (`prepare-v8-coverage.mjs combine`) un atveido augšējo vāku un8.

Tas darbojas ar drošu noraidīšanu. `combine` aptur darbu, pirms tiek palaists c8, ja trūkst partial, tas pieder citam mēģinājumam, izpildei vai kandidātam, ir mainīts (tā pakotnes vai neapstrādāto datu jaucējkods), ir neapstrādāts artefakts ar partial nosaukumu, nav tas, kuru izvēlējās receipt, tika sapludināts zem citas izrakstīšanas saknes nekā pārējie vai norāda uz neapstrādātiem ievaddatiem, baitiem vai kandidāta avotiem, kas atšķiras no tā ietvertā noslēgtā manifesta. `prepare` un `merge-shard` atsakās pieņemt partial ar neapstrādāta artefakta nosaukumu, un katram paredzētajam shard ir jānodrošina instrumentēts pārklājums. Pārbaude pret noslēgto manifestu ir deklaratīva: tā pierāda, ka partial un tajā ietvertais manifests savstarpēji sakrīt, nevis to, ka partial tika izveidots, sapludinot šos neapstrādātos failus, tāpēc partial, kas viltots un no jauna noslēgts ar atbilstošu manifestu, tiek pieņemts tāpat kā iepriekš tika pieņemts viltots neapstrādāts artefakts. `tests/unit/build/v8-shard-partials.test.mjs` un
`tests/unit/build/v8-partial-selection.test.mjs` fiksē šos noraidījumus;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fiksē darbplūsmu un izpilda tās soļus no sākuma līdz beigām.

Mērījumi veikti reālajās izpildēs (46251359087 un 46277472990): partial aizņem 25–29 MB, kamēr shard neapstrādātais artefakts aizņēma 2,6–2,8 GB. Shard izpilde ilgst par 40–70 s vairāk: `merge-shard` aizņem 55–90 s, bet neapstrādāto datu augšupielāde, ko tas aizstāja, aizņēma 15–26 s. Lēnākais shard, kurā bija iekļauta sapludināšana, tika izmērīts 27,8 minūtes — aptuveni 7 minūtes zem `test-unit` 35 minūšu ierobežojuma (katrā notikumā). Sapludināšanas solim ir divi ierobežojumi, tāpēc iestrēgusi sapludināšana izraisa soļa kļūmi, bet shard joprojām saglabā savus neapstrādātos failus: komanda tiek palaista ar `timeout --kill-after=30s 300` darba čaulā, bet soļa 6 minūšu `timeout-minutes` paliek kā izpildītāja aģenta rezerves mehānisms. Aģenta ierobežojums vien neiestājās, kad kandidāta b156 shard 3 iestrēga (darbs 142010779551 tika atcelts 30 minūtes vēlāk, sasniedzot darba ierobežojumu). Tā stekā ir 2048 MB uz katru V8 izolātu: galvenais pavediens un līdz 4 verifikācijas pavedieniem paliek izpildītāja 16 GB atmiņas robežās, kur iepriekš 8192 MB katram ļāva izmantot 40 GB. Laiks tiek ietaupīts `test-coverage`: tas vairs nelejupielādē neapstrādātos artefaktus (126–259 s; 211 MB partial failu 21,8 GB vietā), vairs vispirms neatbrīvo izpildītāja disku (52–147 s; mitinātam izpildītājam pirms šī soļa palaišanas bija 87 GB brīvas vietas) un vairs neveic neapstrādāto datu sapludināšanu, kuras dēļ Merge + report + gate aizņēma 711–764 s; `combine` aizņēma 26–29 s.

**Viena izmaiņa skaitļos.** Shard līmeņa sapludināšana sakrīt ar visu neapstrādāto ievaddatu pilno sapludināšanu pēc izpildes reižu skaita katrā katras funkcijas nobīdē (šajā izpildē salīdzinātas 87 079 funkcijas, nevienai nebija atšķirīga skaita), kā arī pēc priekšrakstiem, rindām un funkcijām, kas bija identiski. Tā nesakrīt attiecībā uz blakus esošo diapazonu ligzdošanu: sapludināšanas bibliotēka katrā solī savieno blakus esošus diapazonus ar vienādu skaitu, tāpēc ligzdošana ir atkarīga no secības, kādā paraugi satiekas, un c8 katram diapazonam uzskaita vienu zaru. Šajā izpildē shard līmeņa sapludināšana uzskaitīja par 1 360 vairāk pārklātu zaru un kopā par 1 359 vairāk zaru: 84,86% kļuva par 84,93% (+0,07 punktiem). Tā ir vienreizēja metodes nobīde, nevis troksnis: to pašu pilnās sapludināšanas ievaddatu pārkārtošana 159 neapstrādātu failu paraugā zaru skaitu mainīja ne vairāk kā par 5 no 10 838. Pārklājuma slieksnis tādēļ nemainās:
`coverage.branches` (bāzlīnija 65,08, virziens uz augšu) neizdodas tikai krituma gadījumā, bet `--require-tighten` ir informatīvs, kamēr `_policy.requireTighten` ir `false` (ātruma fāze). Bāzlīniju atkārtoti izmēra laidiena process, nevis šīs izmaiņas.

**Kā tika pieņemts lēmums par pārslēgšanu.** Līdz pārslēgšanai shard līmeņa sapludināšana pull request pieprasījumos darbojās ēnas režīmā līdzās pilnajai sapludināšanai, un `scripts/ci/compare-v8-coverage-shadow.mjs` tās salīdzināja (artefakts `coverage-shadow-compare`, glabāts 14 dienas). Tās `acceptable` nosacījums papildus prasīja, lai kopējais zaru skaits paliktu izmērītā secības trokšņa robežās (0,05% no atsauces), bet iepriekš aprakstītā ligzdošanas atšķirība pēc konstrukcijas pārsniedz šo robežu, tāpēc pārslēgšanas kritērijs ir `equivalent`: tie paši ievaddati, skripti, funkcijas un avotu kartes, vienāds skaits katrā nobīdē, kā arī identiski priekšraksti, rindas un funkcijas. Pilnā sapludināšana
(`prepare`, ko `select-v8-coverage.mjs` joprojām izmanto, ja veids nav norādīts) un salīdzināšana paliek pieejamas vietējai lietošanai: abos veidos sapludiniet tos pašus noslēgtos neapstrādātos artefaktus un salīdziniet rezultātus.

**Zināmais ierobežojums.** Partial nesatur informāciju par transformācijām, tāpēc `combine` nevar projicēt viena shard avota izkārtojumu uz cita shard izkārtojumu: tas jau sākumā atsakās pieņemt partial, kas sapludināti zem atšķirīgām izrakstīšanas saknēm (`partial-checkout-roots-differ`). Mitinātie izpildītāji veic izrakstīšanu vienā ceļā, tāpēc shard tajos nekad neatšķiras. Repozitorija mainīgais, kas pull request pieprasījuma testu shard nosūta uz pašmitinātajiem slotiem (izslēgts kopš 2026-10-28), tos palaiž zem atšķirīgiem ceļiem: ja tas ir ieslēgts, katra šāda pull request pieprasījuma Coverage darbs neizdodas ar šo noraidījumu, līdz partial ietvers šos pierādījumus (`docs/ops/RUNNER_BOX.md`).

Ir zināms viens gadījums, kas maina izpildes reižu skaitu: funkcijas līmeņa paraugs (bez bloka detalizācijas), kurā ir ietverts skaits. V8 ziņo par funkcijām bez bloka detalizācijas tikai tad, ja tās nekad nav izpildītas, un 171 tūkstotī reālu funkciju paraugu neparādījās neviens paraugs ar skaitu; inkrementālā sapludināšana saglabātu pirmo divu šādu paraugu skaitu, tāpēc rezultāts būtu atkarīgs no tā, kuri paraugi satiekas pirmie.

### Darbs: `quality-extended`

Jaukts darbs bez darba līmeņa `continue-on-error`: solis, kas padod `--ratchet`, izraisa darba kļūmi, ja tiek konstatēta izmērīta regresija salīdzinājumā ar `quality-baseline.json`. Tikai `check:circular-deps` un skenera instalēšanas solis ir informatīvi (soļa līmeņa `continue-on-error: true`). Ārējie skeneri tiek instalēti, izmantojot `gh release download`; `check:secrets` pats izlaiž izpildi (iziet ar kodu 0), ja gitleaks nav pieejams, savukārt `check:vuln-ratchet`, `check:workflows` un `check:openapi-breaking` droši noraida izpildi, ja to mērījums nav pieejams.

| Skripts                  | Validē                                                                                                                                                                                                                                                                     | Bloķēšana                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | Nav cirkulāru atkarību (dpdm)                                                                                                                                                                                                                                              | **Ieteikums**                                     |
| `check:bundle-size`      | Pakotnes lielums nepārsniedz ierobežojumu; arī nenosakāms lielums izraisa kļūmi                                                                                                                                                                                            | **Bloķējošs ar --ratchet**                        |
| `check:secrets`          | Noslēpumu skenēšana (gitleaks) — tiek izlaista, ja binārais fails nav pieejams                                                                                                                                                                                             | **Bloķējošs ar --ratchet**                        |
| `check:vuln-ratchet`     | Atkarību ievainojamības (osv-scanner) neatgriežas sliktākā stāvoklī — `--ratchet` izraisa INCOMPLETE kļūmi (izejas kods 2), ja mērījums nav veikts                                                                                                                         | **Bloķējošs ar --ratchet**                        |
| `check:workflows`        | Darbplūsmu lint pārbaude (actionlint + zizmor); trūkstoši/nedarbīgi skeneri, nederīgi pārskati vai trūkstoša ratchet bāzlīnija izraisa INCOMPLETE. Derīgi atradumi atbilst izvēlētajai stingrajai/ieteikuma/ratchet politikai                                              | Nepieciešama izpilde; zizmor ratchet bloķējošs CI |
| `check:openapi-breaking` | Publiskās API saskarnes līgums pret piesaistītajiem notikumu komitiem (PR sapludināšanas bāze, push iepriekšējais stāvoklis, merge-group bāze; ieplānotai/manuālai pārbaudei vispirms tiek izmantots checkout pirmais vecāks); nepieciešams mērījums izraisa drošu atteici | **Bloķējošs ar --ratchet**                        |

### Uzdevums: `docs-sync-strict`

Tiek palaists dokumentācijas vai koda izmaiņām pieņemtos PR uz `main` vai `release/**`. Kļūmes gadījumā sapludināšana tiek bloķēta.  
`quality.yml` uzdevums `docs-gates` arī palaiž `check:docs-all` šīm izmaiņām.

| Skripts                        | Validē                                                                                                                                                             | Bloķēšana                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| `check:docs-all`               | Meta vārti, kas secīgi vada 6 apakšvārtus                                                                                                                          | Jā                                 |
| ↳ `check:docs-sync`            | CHANGELOG un OpenAPI versiju konsekvence, stingri `llm.txt` spoguļi, kad PR rediģē sakni, un pilna spoguļa pārbaude izlaišanas režīmā                              | Jā                                 |
| ↳ `check:docs-counts`          | Skaita prozā (pakalpojumu sniedzēju skaits, migrācijas skaits utt.). Divi režīmi: `pr` funkcijā PRs, `release` citur — skatiet tālāk sadaļu "Atvasinātās vērtības" | Jā                                 |
| ↳ `check:env-doc-sync`         | Katrs env var `.env.example` ir dokumentēts dokumentu tabulā un otrādi                                                                                             | Jā                                 |
| ↳ `check:deprecated-versions`  | Atzīmē versijas, kas tieši attiecinātas uz OmniRoute (3.6.x un vecākas). Ignorē datumus.                                                                           | Tikai ar `--strict`                |
| ↳ `check:doc-links`            | Iekšējās atzīmes saites dokumentos veido reālus failus (forma `[text]`/`(path)` )                                                                                  | Jā                                 |
| ↳ `check:fabricated-docs`      | Maršruti, env vars, CLI komandas, āķa nosaukumi un failu ceļi, kas minēti dokumentos, pastāv kodu bāzē. Cietie vārti caur `--strict`; soft-fail bez karoga.        | Jā (izmantojot `--strict` iekš CI) |
| `check:cli-i18n`               | CLI `t()` taustiņi pastāv `bin/cli/locales/en.json` (abos režīmos); pt-BR / zh-CN / zh-TW paritāte ar `en.json` tikai atbrīvošanas režīmā                          | Jā                                 |
| `check:openapi-coverage`       | OpenAPI spec aptver vismaz reālu maršrutu sprūdratu grīdu                                                                                                          | Jā                                 |
| `check:openapi-security-tiers` | Drošības līmeņa anotācijas `openapi.yaml` atbilst `routeGuard.ts` klasifikācijām                                                                                   | **Bloķēšana (vienā virzienā)**     |
| `check:openapi-routes`         | Katrs `openapi.yaml` ceļš ved uz īstu `route.ts` (anti-halucināciju)                                                                                               | Jā                                 |
| `check:docs-symbols`           | Katra `/api/...` atsauce `docs/**/*.md` izšķir īstu `route.ts` (anti-halucināciju)                                                                                 | Jā                                 |
| `i18n translation drift`       | `docs/i18n/**` spoguļi vs `.i18n-state.json` — ieteikums par PRs (spoguļus atsvaidzina tulkošanas vilnis), stingri nospiežot un katru nakti                        | **Konsultatīvs** uz PRs            |

#### Tulkojumu spoguļi ir atvasināti faili (PR režīms pret laidiena režīmu)

Tulkošanas vilnis (`docs/i18n-*` / `chore/i18n-*`, tostarp plānotais
`i18n-mirror-refresh.yml`) un laidiena atsvaidzināšana pārraksta tulkotos spoguļus un `.i18n-state.json`.
Funkcionalitātes PR, kas maina saknes `llm.txt`, arī iesniedz tā mehāniskās kopijas. Spoguļu vārti
savu režīmu nosaka, izmantojot `scripts/check/lib/gateMode.mjs` šādā secībā: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, pēc tam Actions notikums. Lokālās palaišanas pēc noklusējuma izmanto `release`.

- `check:docs-sync` palaiž visas pārbaudes laidiena režīmā. PR režīmā tiek pārbaudītas package.json/OpenAPI
  versijas, saknes CHANGELOG virsraksti un aizstātā dokumentācija. Galvenā zara, kas `config/quality/derived-paths/*.json`
  deklarēts kā tulkošanas rakstītājs, izpilda abas spoguļu pārbaudes stingri. PR, kas rediģē
  `llm.txt` vai tā kopijas, izpilda stingro `llm.txt` pārbaudi, bet PR, kas rediģē tulkotos CHANGELOG
  spoguļus, izpilda stingro CHANGELOG pārbaudi. Abi dokumentācijas darbi izmanto Actions PR
  sapludināšanas komita pirmo vecāku kā diff bāzi. Ja PR maina saknes `llm.txt`, palaidiet
  `node scripts/i18n/sync-llm-mirrors.mjs` un iesniedziet tā izvadi kopā ar saknes izmaiņām. Citiem
  PR konsekvences pārbaude pieļauj mantotu `llm.txt` novirzi, ja pastāv katrs spogulis,
  tas saglabā savu `---` atdalītāju un satur vai nu saknes pamattekstu, vai pamattekstu, kas ir kopīgs lielākajai daļai spoguļu.
- `check:pr-derived-paths` pieļauj šīs mehāniskās kopijas kopā ar saknes `llm.txt` izmaiņām, ja
  iesniegtās kopijas atbilst kopētāja izvadei, kas iegūta no bāzes versijām, tostarp to lokalizāciju
  galvenēm. Citi tulkojumi ievēro esošos atvasināto saimju noteikumus.
- Pirmsiesniegšanas āķis palaiž `check-docs-sync.mjs --mode=pr`, jo vienkārša lokālā palaišana pēc noklusējuma
  izmanto laidiena režīmu, kurā novecojis no bāzes mantots spogulis bloķētu katru nākamo komitu
  līdz tulkošanas viļņa palaišanai. Tas pats noteikums attiecas uz jebkuru režīmu apzinošu vārtu palaišanu ar Husky
  āķi, āķim nododot `--mode=pr`, bet laidiena režīma palaišanām nodrošinot stingro spriedumu.
- Spoguļu satura vienību testi (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — laidiena režīmā tiek apstiprināta katra lokalizācija. PR režīmā tiek apstiprināti tikai tie spoguļi, kas ir
  aktuāli atbilstoši angļu avotam saskaņā ar `.i18n-state.json` (visa faila jaucējvērtība vai reģistrētā
  tās sadaļas jaucējvērtība, kuru tests piesaista), bet novecojušie tiek izlaisti, norādot iemeslu.
  `target_hash` izcelsmes pārbaudes abos režīmos tiek palaistas katrai lokalizācijai. Aktualitāte tiek noteikta katrai `## `
  sadaļai; vienība `run-translation.mjs` aprēķina jaucējvērtību. Gara sadaļa (šī faila vārtu inventārs aizņem
  aptuveni pusi no tā) nozīmē, ka jebkura tās rediģēšana padara šos spoguļus novecojušus, un to PR režīma
  apgalvojumi tiek izlaisti līdz nākamajam vilnim. Ja angļu avotā vairs nav enkura, tiek izmantots visa faila salīdzinājums.
- `i18n translation drift` — PR tiek sniegts kā informatīvs paziņojums, bet push, nakts izpildes
  un laidiena izveides laikā tas ir stingrs, tāpēc novecojis spogulis nevar nonākt laidienā.

`scripts/i18n/sync-llm-mirrors.mjs` (pieejams arī kā `syncLlmMirrors()`, ar `--dry-run`)
pārraksta `llm.txt` spoguļus PR, kas maina to avotu. Laidiena atsvaidzināšana,
tulkošanas vilnis un plānotais `i18n-mirror-refresh.yml` arī to palaiž. Plānotā atsvaidzināšana
ar sauso palaišanu nosaka mantotu novirzi un sinhronizē kopijas pirms `check:docs-all`.

Divpadsmit README SVG faili mapē `docs/diagrams/` tiek ģenerēti (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ģenerē tos visus no jauna). Katram ir baitu salīdzināšanas vienības tests
(`tests/unit/docs/readme-*-svg.test.ts`, darbs `test-unit`), kas laidiena režīmā neizdodas, ja iesniegtais
fails ir novecojis; PR gadījumā `check:generated-artifacts` novērtē SVG, ko PR rediģē, bet bāzes novirze
tiek atstāta laidiena atsvaidzināšanai (skatiet [Ģenerētie faili un atvasinātās bāzes vērtības, kas tiek ierakstītas laidiena laikā](#generated-files-and-derived-baselines-written-at-release)) — savukārt
`check:docs-counts` nolasa kanoniskos skaitļus no to `<text>` mezgliem — tāpēc kontūru veidošanas darbība
saglabā katru kontūrā pārveidoto virkni failā kā neredzamu `<text>`. SVG kanonisko skaitļu pārbaude nolasa failus, kas uzskaitīti
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, kā arī `public/images/tier-flow-dark.svg` un `tier-flow-light.svg`;
apgalvojumi par free-forever, kataloga ierakstiem, recurring-pool un scoring-factors arī nolasa
`promise-pillars.svg`, `free-tier-budget.svg` un `strategies-grid.svg`. Skaitļi, ko šie
ģeneratori attēlo (pakalpojumu sniedzēju kopskaits, MCP rīki, maršrutēšanas stratēģijas, free-forever pakalpojumu sniedzēji, …), nāk
no faktu momentuzņēmuma `docs/reference/derived-facts.json`, izmantojot
`scripts/docs/readmeFacts.mjs`, nevis no literāļiem, tāpēc diagrammas atkārtota ģenerēšana jebkurā zarā
atveido iesniegto failu. `free-tier-budget.svg` rindas veido no tā paša momentuzņēmuma
(`code.freeTierBudget`, kataloga kopsavilkums, ko reģistrē faktu zonde), tāpēc izmaiņas
`FREE_MODEL_BUDGETS` sasniedz kartīti nākamajā atsvaidzināšanā, nevis izraisa CI kļūmi.

### Atvasinātās vērtības: `pr` un `release` vārtu režīmi

Funkcionalitātes PR nekad neieraksta vērtību, kas ir atkarīga no tā bāzes stāvokļa: pakalpojumu sniedzēju,
migrāciju, MCP rīku un stratēģiju skaits, README SVG skaitļi, faktu momentuzņēmums. Viena darbība pārrēķina visas
šīs vērtības — `npm run release:refresh-derived`; to palaiž laidiena process un nakts
atvasināto vērtību atsvaidzināšanas PR. Tāpēc **starp laidieniem bāze pēc konstrukcijas atpaliek no aktīvā koda**, un vārti
vai tests, kas salīdzinātu koku ar aktīvo kodu, kļūtu sarkans katrā PR pēc tam, kad blakus PR būtu pievienojis pakalpojumu sniedzēju. Vārti, kas novērtē atvasinātās vērtības, tāpēc darbojas vienā no diviem režīmiem,
ko nosaka `scripts/check/lib/gateMode.mjs` (uzvar pirmā atbilstība):

1. `--mode=pr|release` komandrindā;
2. `OMNIROUTE_GATE_MODE` vides mainīgais (`pr` vai `release`);
3. automātiski, no GitHub Actions notikuma: `pull_request`, kura head nav `release/v*`,
   `merge_group` vai push uz `omni-queue/**` → `pr`; viss pārējais (push, schedule,
   dispatch, laidiena PR `release/v* → main`, jebkura lokāla palaišana) → `release`.

Ko `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) neiztur katrā režīmā:

| Režīms    | Neiztur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Nepieciešami aktuālie fakti |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `release` | Katra pārbaude, stingra vienādība ar no koka apkopotajiem faktiem (tāda darbība, kāda vārtejai vienmēr bijusi): novecojis skaits, versija, pārklājuma slieksnis vai SVG skaitlis ir STINGRA novirze                                                                                                                                                                                                                                                                                    | Jā                          |
| `pr`      | Tikai tas, ko izmaiņas izdarīja, salīdzinot ar PR bāzi, izmantojot tos pašus apgalvojumu ieguvējus: (1) pārvaldīta vērtība, kas šai pārbaudei un failam bāzē nepastāvēja ("PR rediģēja pārvaldītu skaitli — atjaunojiet rindu uz bāzes tekstu"); (2) nepieciešams apgalvojums, kas bija bāzē, bet galvenajā zarā tika zaudēts. Satura invarianti, kuriem fakti nav nepieciešami, darbojas tāpat kā laidiena režīmā; tikai laidienam paredzētās pārbaudes tiek uzskaitītas un izlaistas | Nē                          |

Aģenta instrukciju faili vispār nesatur atvasinātos skaitļus: `AGENTS.md`, `llm.txt` (un tā
`docs/i18n/*/llm.txt` kopijas), bs `AGENTS.md` atzars, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` un katrs `skills/*/SKILL.md` norāda
uz avotu (piemēram, `ROUTING_STRATEGY_VALUES` failā `src/shared/constants/routingStrategies.ts`)
un tā vietā uz `npm run facts`. Invariants "No derived counts (agent-instruction file …)" abos
režīmos neiztur, ja tajā tiek atrasts skaits (nodrošinātāji, migrācijas, MCP rīki un tvērumi,
maršrutēšanas stratēģijas, vērtēšanas faktori, režīmu pakotnes), tāpēc laidiena atsvaidzināšanai
nekad nav jāpārraksta instrukciju fails.

`pr` režīmā rakstītāja zari drīkst rediģēt pārvaldītās vērtības: `chore/derived-*` (nakts
atsvaidzināšanas PR), `release/v*` un tulkojumu viļņi `docs/i18n-*` un `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Rindas pakotnes (`merge_group`, Mergify melnraksti,
`omni-queue/**`) netiek vērtētas atkārtoti: tās apkopo PR, kurus vārteja jau novērtēja pa vienam.

Izejas kodi: `0` tīrs · `1` STINGRA novirze (vai maiga novirze ar `--strict`) vai pārvaldītas
vērtības pārkāpums · `2` infrastruktūras kļūme — koda faktus nevarēja apkopot (tsx zonde
neizdevās vai iestājās noildze; noildzi nosaka `OMNIROUTE_FACTS_TIMEOUT_MS`, noklusējums
600000 ms), vai arī CI vidē PR diff bāzi nevarēja atrisināt. Izejas kods 2 nekad nenozīmē
dokumentācijas novirzi: palaidiet darbu vēlreiz vai izlabojiet vidi.

Kur darbojas katrs režīms:

| Kur                                                                                                            | Režīms                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcionalitātes PR — `ci.yml` uzdevums `docs-sync-strict`, `quality.yml` solis "Docs accuracy"                | `pr` (automātisks); uzdevums nodod bāzi kā `BASE_SHA` un veic checkout ar `fetch-depth: 2`                                                                                                                          |
| `merge_group`, `omni-queue/**` kandidāti, sapludināšanas vilciena pilnais vārtu saraksts                       | `pr`                                                                                                                                                                                                                |
| Izlaiduma PR (`release/v* → main`), push darbības, ieplānotās un manuālās palaišanas                           | `release`                                                                                                                                                                                                           |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                   | HARD vienumi tiek palaisti ar `OMNIROUTE_GATE_MODE=pr` ("vai bāze izraisīja kļūmi?"); DRIFT vienums `derived-refresh` palaiž `npm run release:refresh-derived -- --check` (stingrais skats, nekad neatver base-red) |
| Release (`/generate-release` 0a. un 1. fāze; skill savienojums ir atsevišķas īpašnieka apstiprinātas izmaiņas) | `npm run release:refresh-derived` ieraksta atvasinātos failus; pēc tam izlaiduma PR paša pārbaudes tiek palaistas `release` režīmā                                                                                  |
| `nightly-derived-refresh.yml` (katru dienu, augstākā `release/vX.Y.Z`, izlaiduma iesaldēšanas laikā izlaists)  | `npm run release:refresh-derived -- --profile=nightly`; ja ir atšķirības, tas atstāj ATVĒRTU VIENU PR no `chore/derived-refresh`; nekad neveic sapludināšanu                                                        |

Komandas, kas to nodrošina:

- `npm run facts` izdrukā katru atvasināto skaitli JSON formātā (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` izdrukā vienu vērtību, `--snapshot` nolasa pievienoto momentuzņēmumu, nevis
  aktuālo koku. Iziet ar kodu 2, ja faktus nevar iegūt.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) pārrēķina atvasinātos
  failus vienā piegājienā šādā secībā (soļu ID parametram `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (momentuzņēmums), `docker-pulls`, `numbers`
  (skaitu vārtu pārrakstīšanas plāns tiek lietots dokumentācijai un pēc tam pārnests uz to
  `docs/i18n/` spoguļiem), `readme-diagrams`, `skills` (ģenerētais `SKILL.md`), `e2e-timings` (izlaists, līdz
  kokā būs `syncE2eTimings`), `ui-keys` (dzēš atslēgas, kas no `en.json` izņemtas, un ar
  `--rewritten-since=<ref>` — noklusējuma vērtība `origin/main` — atkārtoti ievieto rindā angļu vērtības, kas
  pārrakstītas kopš pēdējā izlaiduma; vērtības tajā pašā palaišanas reizē tiek tulkotas ar vidē
  vai `.env` konfigurēto aizmugursistēmu (`OMNIROUTE_TRANSLATION_*`, tiek nolasītas tikai šīs atslēgas)
  vai Google dzini. Bez aizmugursistēmas tas nekad neieraksta `__MISSING__` marķierus: izlaiduma profils
  neizdodas, nakts palaišana izlaiž atslēgas, bet `--allow-untranslated` tās ieraksta ar nolūku), `llm-mirrors` un `verify-generated` (pēc ierakstīšanas
  `check:generated-artifacts` un `check:agent-skills-sync` izlaiduma režīmā ir jāizpildās veiksmīgi; izlaisti `--check` režīmā un tad, ja `--only`
  to neiekļauj; kļūme nozīmē iziešanu ar kodu 2). `changelog` solis nav obligāts (`--with-changelog`, tikai izlaiduma profilā). `--profile=nightly`
  nekad neaiztiek versijas apgalvojumu. Izmantojot `-- --check`, nekas netiek ierakstīts, un process iziet ar kodu 1, ja kāds fails
  mainītos vai pārvaldītai vērtībai būtu nepieciešama manuāla rediģēšana (tiek uzskaitīti abi gadījumi); ar kodu 2 — infrastruktūras kļūmes gadījumā. `--json` izdrukā rezultātu JSON formātā. `docker-pulls` solis saskaita
  `diegosouzapw/omniroute` un `cheaperinference/omniroute` lejupielāžu skaitu Docker Hub un ieraksta
  formatēto emblēmu failā `docs/badges/docker-pulls.json`. Šis solis tiek izlaists `--check` režīmā, un
  atjaunināšana turpinās ar jebkuru esošo emblēmas failu neskartu, ja Docker Hub pieprasījums neizdodas.
- `docs/reference/derived-facts.json` ir faktu momentuzņēmums, ko izmantoja pēdējā atjaunināšana. To raksta tikai
  atjaunināšana. README SVG ģeneratori to nolasa, un PR laika vienības testi salīdzina
  pievienoto dokumentāciju un ģenerētos failus ar to — nekad ar aktuālo kodu. Komplektā vienīgais
  aktuālais salīdzinājums ir "izlaiduma atjaunināšana noslēdz ciklu" failā
  `tests/unit/check-docs-counts-sync.test.ts`: ar aktuālajiem faktiem atjaunināšanas pārrakstīšanas plāns,
  kas lietots atmiņā, neatstāj nevienu STRICT novirzi, par kuru tas neziņo, un atkārtota plānošana neko nemaina.

Lai atkārtotu lokāli (lokālā palaišana pēc noklusējuma izmanto `release`):

```bash
npm run check:docs-counts                                       # release: stingri, aktuālie fakti
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # pēc kā tiek vērtēts funkcionalitātes PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ko izlaidums pārrakstītu
```

Bez atrisināmas bāzes (nav `BASE_SHA`/`BASE_REF`, nav lokāla `origin/release/v<version>`) lokāla
`pr` palaišana izdrukā brīdinājumu un izlaiž atšķirību pārbaudi, nevis neizdodas.

### Uzdevums: `i18n-ui-coverage`

| Skripts                             | Validē                                                                                                                                                                                                                | Bloķējošs                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check-ui-keys-coverage` (iekļauts) | UI i18n atslēgu pārklājums ir ≥ 65%                                                                                                                                                                                   | Jā (abi režīmi)             |
| `check:ui-icu`                      | Katra UI kataloga katrs ziņojums tiek kompilēts ar `IntlMessageFormat`                                                                                                                                                | Jā (abi režīmi)             |
| `check-ui-value-drift` (iekļauts)   | Pārrakstīta angļu **vērtība** neatstāj novecojušu tulkojumu                                                                                                                                                           | Jā (tikai izlaiduma režīmā) |
| `check-new-key-coverage` (iekļauts) | **Jauna** angļu atslēga ir iztulkota katrā lokalizācijā — `__MISSING__:` marķieris tiek noraidīts                                                                                                                     | Jā (tikai izlaiduma režīmā) |
| `check-key-completeness` (iekļauts) | Katram UI katalogam (un ar `--catalog=cli` — katram CLI katalogam) ir tieši tāds pats atslēgu kopums kā tā `en.json`; `pr` režīmā katrs katalogs, ko PR mainīja, tiek salīdzināts ar sevi sapludināšanas bāzē         | Jā (abi režīmi)             |
| `check-translation-ratio`           | Reālo tulkojumu attiecība katrai lokalizācijai (identisks angļu tekstam / viettura teksts / trūkstošs teksts ārpus atļaušanas saraksta) nedrīkst pārsniegt `config/quality/i18n-translation-baseline.json` + pielaidi | Jā (tikai izlaiduma režīmā) |

Nepieciešams `fetch-depth: 0` — vērtību izmaiņu pārbaude salīdzina `en.json` ar sapludināšanas bāzi.

**Divi režīmi (kopš 2026-11-13).** Funkcijas PR pievieno vai pārraksta atslēgas failā `en.json` (un
`bin/cli/locales/en.json`) un neaiztiek nevienu citu lokalizāciju; `check:pr-derived-paths` (`pr-test-policy` uzdevums,
`config/quality/derived-paths/translation.json` saime) noraida funkcijas PR, kas to dara. Pārējās lokalizācijas tiek pabeigtas reizi izlaidumā ar `release:refresh-derived`, kas izsauc
`syncUiKeys()` failā `scripts/i18n/sync-ui-keys.mjs` (pievieno trūkstošās atslēgas, izņem dzēstās, pārrakstītās angļu valodas tulkojumus atzīmē ar `rewrittenSinceRef`, iztulko), vai ar tulkošanas vilni.
Pārbaudes režīmu nolasa no `scripts/check/lib/gateMode.mjs`: `pr` režīmā (funkcijas PR,
`merge_group`, `omni-queue/**`) iepriekš minētās izlaiduma režīma pārbaudes izvada `SKIP reason=pr-mode` un iziet ar kodu 0; `release` režīmā (izlaiduma PR, nosūtīšana uz `main`, `workflow_dispatch`, lokāla palaišana) tās darbojas stingri kā iepriekš, un izlaiduma PR gadījumā izmaiņu jutīgās pārbaudes saņem `BASE_REF=origin/main`, tādēļ vērtē katru cikla laikā pievienoto vai pārrakstīto atslēgu. Funkcijas PR spriedumu lokāli var priekšskatīt ar `--mode=pr`.

PR, kas `pr` režīmā joprojām maina lokalizāciju katalogus (tulkošanas vilnis, izlaiduma atsvaidzināšana,
tikai tulkojuma labojums), netiek izlaists: `check-key-completeness` katru mainīto katalogu vērtē pret tā paša kataloga versiju sapludināšanas bāzē (`scripts/i18n/lib/touched-catalogs.mjs`) un neizdodas, ja katalogs ir zaudējis atslēgu, kuras nav `en.json`, reāls tulkojums ir pārvērsts par `__MISSING__:` marķieri vai angļu tekstu, vai vērtība vairs neinterpolē angļu virknes vietturus/atzīmes, ko PR nav mainījis. PR jaunam katalogam jāietver viss `en.json` atslēgu kopums. Tas attiecībā uz PR mainītajiem katalogiem aptver to, ko redzētu attiecības un CLI atbilstības pārbaudes.

Lokalizāciju atbilstības vienības testi (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) seko tiem pašiem režīmiem, izmantojot `tests/_helpers/localeParityMode.ts`: `pr`
režīmā tie izlaiž atslēgu atbilstības apgalvojumus un atstāj izlaiduma atsvaidzināšanai vietturu atbilstību
tām atslēgām, kuru angļu teksts ir mainīts kopš sapludināšanas bāzes (katrai atslēgai, ja vien vienību testu uzdevuma seklais
izgūšanas režīms to nevar nolasīt). Šis palīgrīks ir **vienīgā** sankcionētā no režīma atkarīgā izlaišana:
`check:test-masking` uzskaita `.skip(` un `{ skip: true }`, bet ne aprēķināto
`{ skip: "<reason>" }`, ko tas atgriež, tādēļ `tests/unit/locale-parity-mode.test.ts` fiksē to
testu sarakstu, kuriem atļauts to izmantot — jauna testa pievienošana ir pārskatāma šī saraksta rediģēšana.

#### `check-ui-value-drift` — novecojušu tulkojumu pārbaude

Atklāj vienīgo i18n regresiju, ko citas pārbaudes strukturāli nespēj pamanīt: angļu vērtība
tiek pārrakstīta, bet tulkojumi, kas atvasināti no _iepriekšējās_ angļu vērtības, paliek nemainīti, tādēļ
lietotāji, kas neizmanto angļu valodu, turpina lasīt pārliecinoši formulētu, nu jau nepareizu tekstu.

Šī pārbaude tika ieviesta darbībā. `oauthModal.googleOAuthWarning` tika pārrakstīts, kad tika pievienots Antigravity
pieteikšanās palīgs (#5203); **39 no 43 lokalizācijām** saglabāja tekstu, kas operatoriem lika “nokopēt pilnu URL un ielīmēt to zemāk” — plūsma, ko šim pakalpojumu sniedzējam nav iespējams pabeigt. Tas palika
nepamanīts līdz #8463, jo:

- `sync-ui-keys` aizpilda tikai **trūkstošās** atslēgas, nekad ne novecojušās;
- `check-ui-keys-coverage` skaita atslēgas _esamību_, tādēļ novecojis tulkojums tiek uzskatīts par aptvertu;
- `check-translation-drift` izseko `docs/i18n/<locale>/**.md` dokumentācijas spoguļiem —
  tas nekad nelasa `src/i18n/messages/*.json`. Tas darbojas `docs-sync-strict` uzdevumā: PR gadījumā kā informatīvs,
  nosūtīšanas un nakts palaišanas gadījumā — stingri; tulkošanas vilnis atsvaidzina spoguļus, nevis funkcijas PR.

**Atšķirību apzināšana, nevis balstīšana uz bāzlīniju.** Tas salīdzina `en.json` sapludināšanas bāzē ar
darba koku; katrai atslēgai, kuras angļu vērtība ir mainījusies, jebkuras lokalizācijas
nemainītais tulkojums ir novecojis. Tas apzināti **iesaldē iepriekš uzkrāto parādu** — atšķirība
nevar atklāt, no kura agrākā angļu teksta radies ilgstoši pastāvošs tulkojums, tāpēc pārbaude
vērtē tikai to, ko skar pašreizējās izmaiņas. Alternatīva (kontrolsumma katrai atslēgai
bāzlīnijā) prasītu aptuveni 600 KB lielu ģenerētu failu — 3× lielāku par lielāko esošo
bāzlīniju — un tas tiktu pārģenerēts katrā i18n PR.

To var izpildīt divos veidos:

1. atjaunināt ietekmētos tulkojumus vai
2. iestatīt tos uz `__MISSING__:<new english>` — izpildlaiks pēc tam nodrošina laboto angļu tekstu
   (`src/i18n/request.ts::deepMergeFallback`, #7258), un atslēga tiek ievietota tulkošanas rindā.

Ja virknes **nozīme** ir mainījusies, dodiet priekšroku **atslēgas pārdēvēšanai**: jauna atslēga
nevar mantot novecojušu tulkojumu. Tādu pieeju izmantoja #8463.

```bash
npm run i18n:check-value-drift          # stingrais režīms (to palaiž CI)
npm run i18n:check-value-drift:warn     # tikai ziņo
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Iziet ar kodu 0 un `SKIP reason=base-unresolved`, ja bāzes katalogu nevar nolasīt (sekla
klonēšana bez bāzes atsauces), tādējādi atdarinot `check-openapi-breaking`. Tikai laidiena
režīmā: funkcionalitātes PR pārraksta angļu tekstu un ar to apstājas; laidiena atjaunināšana
atzīmē aiz sevis atstātos tulkojumus
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, izmantojot to pašu
`findStaleTranslations`).

### Darbs: `i18n`

Pilna i18n validācijas matrica (viens darbs katrai lokalizācijai). Viss darbs ir informatīvs.

| Skripts                         | Validē                                   | Bloķējošs                                                |
| ------------------------------- | ---------------------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | Tulkojuma pilnīgumu katrai lokalizācijai | **Informatīvs** (`continue-on-error: true` visam darbam) |

### Darbs: `pr-test-policy`

Darbojas tikai pull request pieprasījumiem.

| Skripts                | Validē                                                                                                                               | Bloķējošs |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `check:pr-test-policy` | PR, kas maina produkcijas kodu mapē `src/`, `open-sse/`, `electron/` vai `bin/`, jāiekļauj vai jāatjaunina testi (Hard Rule #8)      | Jā        |
| `check:test-masking`   | Mainītie testu faili nesamazina kopējo `assert` skaitu un nepievieno tautoloģijas `assert.ok(true)`                                  | Jā        |
| `check:pr-evidence`    | PR aprakstā ir norādes uz testa/VPS pierādījumiem par izmaiņām (īsteno Hard Rule #18, meklējot PR tekstā — trausli, skatiet Backlog) | Jā        |

### Darbs: `test-vitest`

Darbojas pēc `build`. Kļūmes gadījumā bloķē sapludināšanu.

| Komplektācija    | Validē                                                             | Bloķējošs                                                                                                           |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP serveri (110 rīkus), autoCombo, kešatmiņu — vitest izpildītājs | Jā                                                                                                                  |
| `test:vitest:ui` | UI komponentu testus — vitest izpildītājs                          | **Bloķējošs** — iepriekš pastāvošās kļūmes ir skaidri izslēgtas failā `vitest.config.ts`; jaunas kļūmes darbu aptur |

### Darbs: `test-doc-pinned`

Darbojas pull request pieprasījumam bez koda, kas maina dokumentus vai ziņojumu katalogus
(`code != 'true'` un `docs == 'true'` vai `i18n == 'true'`). Kļūmes gadījumā bloķē sapludināšanu
(ņemšanas nosacījums `pr-without-code`, kas atbilst darba `if` nosacījumam).

Šāds PR izlaiž vienību, Vitest un integrācijas darbus, taču daži testi nolasa dokumentu vai
katalogu kā failu (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Līdz 2026-11-28 tie darbojās tikai omni-queue paketē, kur
dokumentācijas PR, kas salauza vienu testu, padarīja visu paketi sarkanu.

| Skripts                                       | Darbība                                                                                                                                        |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Uzskaita izsekojamos testu failus, kuros nosaukts mainīts dokuments vai katalogs, vai direktorija, kurā tas atrodas                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Palaiž šo sarakstu ar `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` un `test:vitest:ui` komandām, kas nolasītas no `package.json` |

Mainītie faili tiek nolasīti no pull request sapludināšanas komita, salīdzinot pirmo vecāku ar
sapludināšanu (`git diff --name-only --no-renames HEAD^1 HEAD`): tas parāda, ko PR maina virs bāzes
stāvokļa, iekļaujot abus pārdēvēšanas ceļus. Darbs nenosauc nevienu notikuma SHA un neko
neielādē; tas neizdodas, ja izrakstītais repozitorijs nav divu vecāku sapludināšana.

Tests nosauc failu ar burtisku ceļu, importu (relatīvu vai izmantojot `@/` un
`@omniroute/open-sse/` aizstājējus) vai veidni ar interpolāciju, kuras statiskais direktorijs
tiek ņemts vērā (`docs/i18n/${locale}/...` nosauc `docs/i18n`). Tiek izsekots viens palīgu
līmenis: netesta modulis mapē `tests/` vai `scripts/`, kurā nosaukts mainītais fails, piesaista
katru testu, kas to importē vai nosauc tā ceļu. Atlase kļūdās piesardzības virzienā, palaižot
testu. Fails, ko neapkopo neviens šī darba komplekts (e2e specifikācija, apakšpakotnes tests),
tiek uzskaitīts darba kopsavilkumā un netiek palaists.

Tukša atlase pārtrauc darbu, pirms tiek veikta instalēšana. Ja diffā ir kods, darbs izlaiž: vienību, Vitest un integrācijas darbi palaiž katru testu.

Atlase joprojām nevar noteikt, tāpēc joprojām palaiž tikai paketē:

- dokumentu, kas sasniegts, izmantojot divus vai vairākus palīgmoduļus (palīga palīgu);
- dokumentu, ko nolasa skripts, kuru tests palaiž, nenorādot skripta ceļu kā literālu vērtību, vai modulis zem `src/` vai `open-sse/`, ko tests importē.

### Nakts darbplūsmas (ieplānotas, informatīvas)

Tās darbojas pēc cron grafika (un `workflow_dispatch`), nekad netiek palaistas PR. Visas ir informatīvas.

| Darbplūsma             | Validē                                                                                                                                                                     | Bloķējoša       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | fast-check īpašību testus ar nejaušu sākumvērtību + lielu palaišanas reižu skaitu                                                                                          | **Informatīva** |
| `nightly-resilience`   | heap pieauguma vārtus, haotisku kļūdu ievadīšanu, k6 slodzes/persistences testus                                                                                           | **Informatīva** |
| `nightly-llm-security` | promptfoo injekciju aizsardzību (bloķēšanas režīmā) + garak zondes (izlaistas bez nodrošinātāja noslēpuma)                                                                 | **Informatīva** |
| `nightly-schemathesis` | OpenAPI līguma fuzzēšanu (schemathesis) pret aktīvu OmniRoute, izmantojot `docs/openapi.yaml` — atklāj specifikācijas pārkāpumus / neapstrādātus 500. kļūdas (8. fāze B.4) | **Informatīva** |
| `nightly-mutation`     | Stryker mutāciju testēšanas rezultātu ātrajā vienību testu posmā — izdzīvojušie mutanti atklāj vājus apgalvojumus                                                          | **Informatīva** |
| `nightly-compat`       | Node dzinēja saderības matricu visos atbalstītajos `engines.node` diapazonos                                                                                               | **Informatīva** |

Veiktspējas bāzlīnijas (heap, TTFB, būvēšanas laiks) tiek reģistrētas, nevis izmantotas kā vārti: skatiet [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Ātruma fāze (2026-08-30 → v4.0 LTS): katra bāzlīnija atvieglota par 20%

Īpašnieka lēmums (2026-08-30): līdz v4.0 modularizācijai piegādes ātrums ir svarīgāks
par parāda robežas noturēšanu. Katra **skaitliskā** ratcheta bāzlīnija tika atvieglota par 20% vienā
auditējamā piegājienā, un fāze ir deklarēta failā `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Kas mainīts                                                                                                                                                                                                                                                                | Kur                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `metrics.*.value` — skaitļi, kur mazāka vērtība ir labāka, reizināti ar 1.2, procentuālās vērtības, kur lielāka vērtība ir labāka, dalītas ar 1.2 (pārklājuma minimums 60 saglabāts, `eslintErrors` paliek 0, `eslintWarnings` no 0 → 20% no iesaldētā apspiešanas skaita) | `quality-baseline.json` (`_relax_velocity_2026_08_30` piezīmē uzskaitītas visas iepriekšējās → jaunās vērtības) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                                                           | `complexity-baseline.json`, `duplication-baseline.json`                                                         |
| `cap`, `testCap`, katra `frozen[*]` / `testFrozen[*]` rindu ierobežojums ×1.2                                                                                                                                                                                              | `file-size-baseline.json`                                                                                       |
| skaits katram failam / katram TS kodam ×1.2                                                                                                                                                                                                                                | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json`          |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                                                        | `scripts/check/check-openapi-coverage.mjs`                                                                      |
| `--require-tighten` kļūst par informatīvu pārbaudi, kamēr `_policy.requireTighten === false`                                                                                                                                                                               | `scripts/quality/check-quality-ratchet.mjs`                                                                     |
| nakts `bank-ratchet-shrinks` tiek apturēts (tas uzkrātu izmērīto samazinājumu un atceltu iegūto rezervi)                                                                                                                                                                   | `.github/workflows/nightly-release-green.yml`                                                                   |

Atļauju saraksti (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **nav** budžeti, un tie netika mainīti. Izpildes/neizpildes politikas vārti (noslēpumi, SQL noteikumi,
dokumentācijas/vides līgums, i18n paritāte, vienību testi) nav mainīti — sarkans tests joprojām ir sarkans tests.

**Rīki**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — vienreizēja
  atvieglošana (`scripts/quality/relax-baselines.mjs`); atsakās darboties otrreiz ar tādu pašu piezīmi.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  izmēra katru skaitlisko vārtu tā, kā to dara CI, un izvada atlikušo rezervi katram vārtam
  (`scripts/quality/baseline-headroom.mjs`). Nakts `baseline-headroom` darbs publicē
  tabulu darbplūsmas izpildes kopsavilkumā un augšupielādē tā JSON/Markdown pārskatu kā
  `baseline-headroom-<run_id>`, saglabājot to 90 dienas. Brīdinājuma un kritiskās rindas identificē
  vārtus, kas atrodas 10% robežās no sava ierobežojuma vai to jau pārsniedz. Pārskatiet šos pārskatus
  kā agrīnu brīdinājumu par budžetu izlietošanu; pārbaudiet pārkāpjošo vārtu `_rebaseline_*` piezīmes.
  Darbs vairs neizveido un neatjaunina pastāvīgu problēmu; #12149 saglabā agrāko pārskatu vēsturi.

**Jaunā koda režīms (Clean-as-You-Code) — kopš 2026-08-30, tikai PR ātrā ceļa režīmā**

`pull_request` notikumos `quality.yml` nodod `--base-ref <PR base SHA>` komandām
`check:file-size`, `check:complexity-ratchets` un `check:dead-code`. Komandām `check:complexity-ratchets` un
`check:dead-code` vārti salīdzina HEAD ar merge-base, **ierobežojot salīdzinājumu ar PR skartajiem failiem**
(`scripts/check/newCodeMode.mjs`: merge-base tiek materializēts pagaidu
`git worktree`, ESLint/knip tiek palaisti tur un HEAD, bet katra faila skaits tiek salīdzināts):

- **bloķējošs** — PR pievienoja ciklomātiskā/kognitīvā sarežģītuma pārkāpumus vai mirušus eksportus failos, kurus tas mainīja
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` žurnālā);
- **informatīvs** — kopējais rezultāts pret iesaldēto bāzlīniju. Mantotā novirze nevainīgu PR nekad nepadara sarkanu; novirze tiek atkārtoti iesaldēta laidiena saskaņošanas laikā un uzraudzīta ar rezervju darbu.

`check:file-size` izmanto bāzes atsauci atbilstoši saviem noteikumiem (`scripts/check/check-file-size.mjs`, #8522):
tas pārbauda katru avota un testa failu kokā, nolasa katra faila rindu skaitu PR bāzē
ar `git show` un neizdodas tikai tad, ja fails pārsniedz lielāko no sava bāzlīnijas griestiem
(`frozen` / `testFrozen` vai `cap` / `testCap` failam, kas neatrodas bāzlīnijā) un tā bāzes izmēra. Fails,
kuram bāzē jau bija novirze, tādējādi nekad nepadara nevainīgu PR sarkanu.

`check:boundary:ratchet` piemēro to pašu noteikumu savam vienam skaitlim (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR notikumos gan `quality.yml` ātrie vārti, gan `ci.yml` lint darbs iztur PR bāzes SHA, bāzes saistību mēra no `git archive` eksporta, un PR neizdodas tikai tad, ja tā `open-sse → src` malu skaits pārsniedz `metrics.boundaryOpenSseToSrc` skaitu. Tiek ziņots par bāzes novirzi virs griestiem (`base drift herdado`), bet tas nekad nesarkan nevainīgi PR; push → main saglabā absolūtos griestus, un neatrisināms pamats SHA atkrīt uz tiem ar brīdinājumu. Relatīvās kļūmes gadījumā vārti pirms sprieduma uzskaita līdz desmit importēšanas malām, kas nav iekļautas bāzē, kā `[boundary] new edge: <from> → <to>` un ziņo, cik daudz tas ir izlaists. Programmā GitHub Actions katra uzskaitītā mala rada arī kļūdas anotāciju, kas ir saistīta ar importējamo failu, ja tās ceļš iekļaujas 200 rakstzīmju displeja ierobežojumā un nesatur mantoto `##[` darbplūsmas komandu marķieri.

Omni-queue kandidāts (push uz `omni-queue/**`, skatiet [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))
saņem tādu pašu apstrādi kā pull request: abas darbplūsmas nodod kandidāta bāzi
(`needs.changes.outputs.candidateBase`) kā `--base-ref`, un arī `check:ts7-diagnostics-ratchet`
tiek palaists pret to. Diviem jaunā koda vārtiem salīdzināšanas bāze ir tieši šis SHA, nevis
augstākā sapludināšanas komita pirmais vecāks, tādēļ tiek novērtēts katrs pakešu pull request.

`workflow_dispatch` palaišanām, release-green sweep un nakts headroom uzdevumam nav PR bāzes,
un tie saglabā absolūto (globālo) salīdzinājumu. Pārklājums, dublēšanās un tipa pārklājums pagaidām
paliek globāli (to rīki nevar pietiekami lēti izveidot katra faila diff) — kandidātiem piemērojama
tāda pati apstrāde.

**Fāzes noslēgšana pie v4.0 (LTS = stingrāks nekā iepriekš, nevis “atgriešanās pie normas”)**

1. Tīrajā `release/v4.0.0` gala stāvoklī: `npm run quality:headroom --json`, lai saglabātu ierakstu, pēc tam
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, kā arī katra tipa pārbaudes vārtu
   `--update` — katra bāzlīnija tiek samazināta līdz izmērītajai vērtībai.
2. Izdzēsiet `_policy` no `quality-baseline.json` (no jauna aktivizē `--require-tighten` un nakts
   uzkrāšanu), atjaunojiet `THRESHOLD = 36` (vai lielāku) failā `check-openapi-coverage.mjs`.
3. Pastipriniet ierobežojumus, pārsniedzot izmērīto tur, kur modularizācija ir devusi rezultātu:
   faila izmēra `cap` atkal iestatiet uz 1000 (vai 800), pārklājuma minimumus palieliniet par 5,
   bet modularizētajām pakotnēm neeksportēto elementu skaitu iestatiet uz 0.

## Ratchet bāzlīnija (`quality-baseline.json`)

Ratchet dzinējs (`scripts/quality/check-quality-ratchet.mjs`) nolasa `quality-baseline.json`
un salīdzina to ar tikko apkopoto `quality-metrics.json`. Jebkurš metrikas rādītājs, kas
pasliktinās vairāk par tā epsilon vērtību, izraisa būvējuma kļūmi. Failā `ci.yml` dzinējs darbojas
divreiz ar nesaistītām bāzlīnijas daļām: `--only coverage.` darbībā `test-coverage` un
`--except coverage.` darbībā `quality-gate` (skatiet
[Coverage ratchet darbojas darbībā `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Pašlaik izsekojamās metrikas:

| Metrika               | Virziens | Nozīme                                        |
| --------------------- | -------- | --------------------------------------------- |
| `eslintWarnings`      | `down`   | ESLint brīdinājumu skaits nedrīkst pieaugt    |
| `coverage.statements` | `up`     | Priekšrakstu pārklājums nedrīkst samazināties |
| `coverage.lines`      | `up`     | Rindu pārklājums nedrīkst samazināties        |
| `coverage.functions`  | `up`     | Funkciju pārklājums nedrīkst samazināties     |
| `coverage.branches`   | `up`     | Atzaru pārklājums nedrīkst samazināties       |

Lai atjauninātu bāzlīniju pēc reāla uzlabojuma:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Karodziņš `--update` ieraksta pašreiz izmērītās vērtības failā `quality-baseline.json`.
Uzlabojuma iekļaušana bāzlīnijā ir laidiena/naktsdarba uzdevums, nevis funkcionalitātes PR uzdevums:
`--require-tighten` (6A.5. fāze) neiekļautu uzlabojumu atklāj tikai laidiena režīmā (push, plānotā
palaišanā, laidiena PR un lokālajās palaišanās reizēs). Funkcionalitātes PR (`pr` vārtu režīmā)
tas izvada uzlabojumu kā informāciju un turpina darbu; regresija izraisa kļūmi abos režīmos.
Ātruma fāzes laikā tas visur ir tikai informatīvs (`_policy.requireTighten: false`). Skatiet
[Ģenerētie faili un atvasinātās bāzlīnijas, kas tiek ierakstītas laidiena laikā](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: atsvaidzināšanas biežums un manuāls palaidējs

**Tvērums.** Pull request laikā (`CODEQL_RATCHET_SCOPE: auto` failā `ci.yml` → `quality-gate` un
`quality.yml` → `lint-guard`) vārti vērtē to, ko ievieš PR: atvērtos CodeQL brīdinājumus no paša
PR analīzes (`refs/pull/N/head`, galotnes komitā), kuru brīdinājuma numurs nav atvērts bāzes zarā.
Kļūme rodas tikai tad, ja PR ievieš vismaz vienu brīdinājumu un bāzes skaits kopā ar ieviestajiem
brīdinājumiem pārsniedz `metrics.codeqlAlerts.value`. Tas gaida līdz
`CODEQL_RATCHET_WAIT_SECONDS` (900 abās darbplūsmās; `--wait` ir prioritārs pār to), ik pēc
60 sekundēm aptaujājot galotnes analīzi. 5xx kļūme tiek atkārtota vienu reizi. Ja analīzes nav
vai rodas cita API kļūda, tas pāriet uz tālāk aprakstīto laidiena tvērumu un par to paziņo žurnālā.
Ja bāze jau pārsniedz slieksni, PR tvērums PR pārbaudē izvada `::warning` anotāciju
("release over the CodeQL ceiling: N > M"), bet PR neizraisa kļūmi. PR rezultātu lokāli var
atkārtot ar `node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kur laidiena tvērums bloķē.** Laidiena tvērums salīdzina noklusējuma zara atvērtos brīdinājumus
ar slieksni. Tas bloķē tikai nosūtīšanu uz `main`: `ci.yml` un `quality.yml` push laikā darbojas
tikai `main` un `omni-queue/**` zariem, darbība omni-queue kandidātam izmanto
`continue-on-error`, bet Release-Green to reģistrē kā DRIFT vienumu, kas nekad neatver base-red.
Tādēļ pirms `main` laidiena pārsniegšana neko nebloķē: divi PR, kas katrs pievieno vienu
brīdinājumu bāzei ar 5 brīdinājumiem, abi tiek apstiprināti, un laidiens sasniedz 7 bez sarkanas
pārbaudes — tikai vēlākos PR tiek parādīts `::warning`. Izvēles
`validate-release-green.mjs --codeql-hard` (pēc noklusējuma izslēgta; lēmumu pieņem īpašnieks)
padara izmērītu skaitu virs sliekšņa par HARD, tādējādi atverot base-red problēmu, kas aiztur
sapludināšanu. Izlaists mērījums paliek DRIFT statusā. Tā ieslēgšanai failā
`nightly-release-green.yml` validācijas darbībai nepieciešamas arī `security-events: read` un
`GH_TOKEN`. Bez tām ratchet izlaiž pārbaudi, un vienums ziņo "not measured".

Laidiena tvērums nolasa **repozitorija stāvokli, kas tiek atsvaidzināts pēc grafika — nevis katram PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ziņo
`state: configured`, `schedule: weekly`: GitHub noklusējuma iestatījumu skenēšanu, nevis analīzi
pēc katra push. Sekas: pēc PR, kas izlabo brīdinājumus, sapludināšanas laidiena tvērums turpina
nolasīt veco, lielāko skaitu, līdz tiek palaista nākamā plānotā skenēšana. Atvērtie PR tiek
vērtēti PR tvērumā, tāpēc novecojušais laidiena skaits tiem vairs neizraisa sarkanu statusu.

**Manuāla atsvaidzināšana**: `gh workflow run codeql.yml --ref release/vX.Y.Z` atkārtoti palaiž
analīzi un dažu minūšu laikā publicē brīdinājumus. Vispirms izlasiet `.github/workflows/codeql.yml`
— tā galvenē ir paskaidrots, ka darbplūsma darbojas tikai ar `workflow_dispatch` **jo tā konfliktē ar
GitHub "default setup"** (`CodeQL analyses from advanced configurations cannot be processed when
the default setup is enabled`). `push`/`pull_request`/
`schedule` palaidēju atjaunošanai vispirms nepieciešama **īpašnieka darbība**: Settings → Code security →
CodeQL: Default → Advanced. Nepievienojiet `schedule:` palaidēju bez šīs pārslēgšanas — tas
tikai radīs kļūmīgas palaišanas.

**Pēc skaita samazināšanās sašauriniet bāzlīniju** — `node scripts/check/check-codeql-ratchet.mjs
--update` ieraksta jauno izmērīto skaitu failā `quality-baseline.json` →
`metrics.codeqlAlerts.value`, lai ratchet klusi nepieļautu regresiju atpakaļ līdz vecajam slieksnim.
Darba piemērs (2026-09-02/03): PR #12502 izlaboja 7 reālus brīdinājumus
(13 → 6 izmērīti atvērtie); PR #12530 sašaurināja fiksēto bāzlīniju no 11 → 6, lai tā atbilstu;
pēc tam atlikušie 6 tika noraidīti ar katram brīdinājumam pievienotu pamatojumu, līdz atvērto
brīdinājumu skaits sasniedza 0.

**Noraidīšana ir operatora lēmums (stingrais noteikums #14)** — nekad nenoraidiet CodeQL brīdinājumu
bez tehniskā pamatojuma ierakstīšanas noraidīšanas komentārā: `won't fix` augšupējas protokola
prasības gadījumā, `used in tests` testa fiktīva objekta gadījumā, `false positive`
sanitizatoram, ko CodeQL nespēj saskatīt (precedents: `docs/security/ERROR_SANITIZATION.md`).

---

## Testēšanas atkārtošanas politika (WS5.4, v3.8.49)

Atkārtošana tiek piemērota katram palaidējam atsevišķi, nevis globāli visiem — vispārēja atkārtošana reālas regresijas pārvērš par neredzamām nejaušām kļūmēm:

| Palaidējs        | Politika                                                                                                                                                     | Kāpēc                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` tikai CI vidē, ar `trace: on-first-retry`                                                                                                       | Pārlūkprogrammas/tīkla laiks patiešām nav deterministisks; atkārtošana ar trasējumu nejaušu kļūmi pārvērš diagnosticējamā artefaktā |
| Vitest           | Globāla atkārtošana NAV atļauta. Pārbaudīti nejauši kļūdainam testam tiek iestatīta skaidri norādīta atkārtošana katram testam (redzama diff, pārskatīta PR) | Nodrošina, ka izolēto testu saraksts atrodas repozitorijā un nekad nav necaurredzams                                                |
| node:test (unit) | Atkārtošana NEKAD nav atļauta                                                                                                                                | Nejauši kļūdains vienības tests ir kļūda testā — izlabojiet to, nevis palaidiet vēlreiz                                             |

Mērķa SLO, kad būs pieejama nejaušo kļūmju telemetrija (WS5.2/5.3): <1% nejaušo kļūmju īpatsvars katram testam
(“labot nekavējoties” slieksnis), ≥95% sekmīgas izpildes īpatsvars katrā konveijerā. Nozares atsauces vērtības —
pārkalibrēt, balstoties uz mūsu pašu mērījumiem.

## Laidiena līmeņa sprūdrata novirze (WS5.5, v3.8.49)

Ja sprūdrata ierobežojums (faila lielums, sarežģītība, eslint brīdinājumi) regresē TĪRĀ laidiena
galotnē — proti, to izraisījusi apvienojumu KOMBINĀCIJA un neviens atsevišķs PR neatveido
regresiju savā zarā — labojums ir jāveic **laidiena atbildīgajam vienu reizi laidiena
zarā**: dodiet priekšroku koda izdalīšanai/refaktorēšanai; bāzes līmeni mainiet tikai ar dokumentētu
pamatojuma ierakstu. Nekad neuzveliet kombinācijas novirzi līdzstrādnieka PR un nekad
nemainiet bāzes līmeni katram PR atsevišķi (tas slēpj reālas regresijas). Vispirms nošķiriet cēloni: atveidojiet
kļūdu pret tīro galotni pārbaudes darba kokā, pirms pieņemat, ka to izraisīja jūsu PR.

## Ģenerētie faili un atvasinātās bāzlīnijas (ierakstītas laidiena izveides laikā)

Plāns 2026-11-13 (“atvasinātie skaitļi un teksti tiek atrisināti tikai laidiena izveides laikā”): funkcionalitātes PR maina
**avotu** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, prasmju katalogu,
bezmaksas līmeņa katalogu un jaunu e2e specifikāciju. Tas neģenerē no šī avota aprēķinātos failus
un neieskaita izmērītu uzlabojumu bāzlīnijā. Šie faili tiek pārrakstīti vienreiz, laidiena
atsvaidzināšanas laikā (`release:refresh-derived`) vai nakts atsvaidzināšanas PR ietvaros. Pirms tam
katram blakus esošajam PR bija sava atkārtoti ģenerētā kopija, kas konfliktēja ar nākamo sapludināšanu
(2026-11-13: 30 no 321 atvērtā PR pārrakstīja `PROVIDER_REFERENCE.md`, bet 26–28 pārrakstīja README diagrammas).

**Aizsargs.** `check:pr-derived-paths` (darbs `pr-test-policy`) aptur funkcionalitātes PR, kas maina
kādas saimes failu no `config/quality/derived-paths/`:

| Saime       | Faili                                                                                                                                                                                                                                                    | Pārraksta                                                                                                                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; divpadsmit ģenerētie README SVG; `skills/*/references/**`; `SKILL.md` faili, kuriem nav pielāgota bloka | `release:refresh-derived` (fakti, docker-pulls), `node scripts/release/reach-facts.mjs` (nakts režīmā), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                        | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                          |

Rakstītāji (`release/v*`, `chore/derived-*` un bāzlīnijām `chore/bank-ratchet-*`) ir atbrīvoti no šī
ierobežojuma; tāpat arī PR, kas maina tikai vienu saimi kopā ar tās pavadoņiem (saimei `generated`:
ģeneratoru skriptiem, to testiem, aģentu prasmju ievades datiem — `src/shared/constants/agentSkills.ts`,
manuāli rakstītajai `skills/**` dokumentācijai, `docs/openapi.yaml` — un `changelog.d/**`), piemēram,
varoņa izkārtojuma izmaiņa kopā ar tās atkārtoti ģenerēto SVG vai prasmju labojums, kura tests nolasa
atkārtoti ģenerētos `SKILL.md` failus. `SKILL.md`, kurā ir manuāli rakstīts
`<!-- skill:custom-start -->` bloks, nav šīs saimes daļa: tā pielāgotais bloks paliek rediģējams blakus funkcionalitātei.

Bāreņu tīrīšana arī netiek vērtēta pēc saimēm: PR drīkst dzēst `docs/i18n/<locale>/<doc>`, ja sapludināšanas
bāze saturēja šo spoguli un `<doc>` vairs nepastāv PR gala stāvoklī, kā arī drīkst rediģēt
`.i18n-state.json` tikai tādēļ, lai no `sources` izņemtu šādus dokumentus. Aizsargs uzskaita šos
failus sadaļā `orphan-cleanup`. Dokumenta spoguļa dzēšana, ja pats dokuments joprojām pastāv, joprojām
ir pārkāpums: neviens cits konveijers šo stāvokli neizseko, un `llm.txt` un `CHANGELOG.md` spoguļiem ir
savi rakstītāji.

**Pārbaudes atbilstoši vārtu režīmam** (`scripts/check/lib/gateMode.mjs`; palīgmodulis
`scripts/check/lib/derivedArtifactScope.mjs`):

| Pārbaude                                                                    | `release` (push, schedule, release PR, local)                                                  | `pr` (feature PR, queue batch)                                                                                                                                                                                         |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | katram skill jābūt vienādam ar ģeneratora izvadi                                               | tikai tie skill, kuru ģenerēto tekstu (ārpus pielāgotā bloka) vai `references/` PR modificē; pretējā gadījumā `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | katram SVG jābūt vienādam ar tā ģeneratora izvadi; katrai specifikācijai jābūt laika ierakstam | tikai tos artefaktus, kurus PR modificē; pārējiem `SKIP reason=pr-mode`; ja nav diff bāzes → tiek vērtēts katrs artefakts (fail-closed)                                                                                |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | katrs SVG                                                                                      | tikai to SVG, kuru PR modificē, ja bāze tiek atrisināta; `test-unit` seklajam PR checkout nav bāzes, tāpēc tur tests tiek izlaists ar `SKIP reason=base-unresolved`, un salīdzināšanu veic `check:generated-artifacts` |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | katrai specifikācijai jābūt ierakstam                                                          | tāds pats noteikums kā SVG testiem (jauna specifikācija tiek palaista ar mediāno svaru)                                                                                                                                |
| `check-quality-ratchet.mjs --require-tighten`                               | neiegrāmatots uzlabojums izraisa kļūmi (izņemot `_policy`)                                     | par uzlabojumu tiek ziņots, bet tas nekad neizraisa kļūmi; regresija joprojām izraisa kļūmi                                                                                                                            |

Izlaides režīms saglabā šo pārbaužu iepriekšējos spriedumus, izejas kodus un ziņojumus pēc
sadalīšanas; maksimāli tiek pievienota viena rinda, kurā nosaukts atrisinātais režīms
(`[agent-skills-sync] mode=release (auto: local run)`). Testi tiek izlaisti, izmantojot node:test
opciju `{ skip: releaseOnlyUnlessTouched(...) }`, ko `check:test-masking` uzskaita tikai pārskata
blokā (tas nav ne `.skip(`, ne `{ skip: true }`, tāpēc netiek uzskatīts par stingru izlaišanu).
`check:generated-artifacts` darbojas tur, kur bāze ir atrisināma: darbā `lint` (`fetch-depth: 0`),
uzreiz pēc `check:agent-skills-sync`. Lokāli
`npm run check:generated-artifacts -- --mode=pr` parāda, ko šis solis vērtē PR gadījumā. `check:docs-counts`
nodrošinātāju kopskaita savstarpējā pārbaude ("Provider reference total (doc vs live modules)") ir
daļa no skaitījumu vārtejas un seko šīs vārtejas režīmiem.

Apzināti neietilpst nevienā grupā: cilvēku noteiktie politikas faili (`gate-manifest.json`, atļauto
vērtību saraksti, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`)
un griesti, kas funkcionalitātes PR var būt jārediģē kopā ar kodu
(`quality-baseline.json` metriku ieraksti, tipa pārbaudes/faila izmēra/sarežģītības bāzes,
`eslint-suppressions.json` — to pirmskomitēšanas ESLint palaišana saīsina, kad PR novērš iesaldētu
pārkāpumu). Arī `src/i18n/routeNamespaces.generated.json` ir ģenerēts, taču funkcionalitātes PR tas
paliek: lietotne to importē izpildlaikā, tāpēc tas nevar gaidīt atsvaidzināšanu.

## Sprūdrata samazinājumu uzkrāšana — lejupvērstais virziens (#8584)

Sprūdrats ir automatizēts tikai daļēji, turklāt nepareizajā daļā. Augšējās robežas **paaugstināšana** ir
manuāla JSON rediģēšana, kas aizņem desmit sekundes un ir ātrākais veids, kā atbloķēt nesekmīgu PR.
Tās **pazemināšanai** kādam ir jāpalaiž `--update` un jākomitē rezultāts — un līdz
`bank-ratchet-shrinks` uzdevuma ieviešanai neviena darbplūsma to nedarīja. Izmērītās sekas
(2026-07-25): 18 fiksēti faili jau sasniedza vai nepārsniedza jauno failu 800 rindu ierobežojumu, sliktākais
gadījums — 132× (`src/shared/validation/schemas.ts`, 19 rindām saglabāts 2,523 ierobežojums);
sarežģītības augšējā robeža pieauga `1794 → 2169` aptuveni 37 bāzes līmeņa maiņas piezīmēs ar tieši vienu
samazinājumu (−1); un frāze “pastiprināt ar `--update` nākamajā ciklā” tika ierakstīta 31 reizi, bet izpildīta
vienreiz. Ierobežojums, kas pārdzīvo kodu, kura dēļ tas tika noteikts, nemanāmi pārvērš katru pabeigto
sadalīšanu izaugsmes rezervē tam, kurš nākamais rediģēs failu.

`nightly-release-green.yml` → uzdevums **`bank-ratchet-shrinks`** noslēdz šo ciklu:

|          |                                                                                                                      |
| -------- | -------------------------------------------------------------------------------------------------------------------- |
| Palaiž   | `schedule` (3× dienā) + `workflow_dispatch` — apzināti **ne** `push`                                                 |
| Mēra     | augstāko `release/vX.Y.Z`, izmantojot tādu pašu atrisināšanu un injekcijas aizsardzību kā `release-green`            |
| Raksta   | `check:file-size --update` un `check:complexity-ratchets --update` (abi pēc uzbūves tikai samazina)                  |
| Pārbauda | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                             |
| Piegādā  | vienu vienmēr aktuālu PR pret laidiena zaru — piespiedu kārtā atjauninātu, nekad neradot atkārtotu paziņojumu lavīnu |

Uzkrāšana tiek veikta paketēs, nevis katrā `push`, jo tai nav latentuma prasības (8 stundu laikā
uzkrāts samazinājums ir pieņemams), savukārt palaišana pēc katras apvienošanas atkārtoti pārbūvētu PR zaru
apvienošanas kampaņu laikā un katru reizi prasītu pilnu ESLint caurskati. Noteikšana joprojām notiek pēc
`push` (`release-green`); tikai uzkrāšana tiek veikta paketēs.

### Drošības pārbaudītājs

Uzdevums bez uzraudzības raksta bāzes līmeņos, tāpēc `verify-ratchet-bank.mjs` padara
to pieņemamu. Tas salīdzina koku pēc `--update` ar `HEAD` un **pārtrauc uzdevumu,
pirms ir izveidots jebkāds komits** — neatverot PR — ja vien katra izmaiņa nav viena no šīm:

- `frozen` / `testFrozen` skaitliska ieraksta **samazināšana** vai **noņemšana**
- `complexity-baseline.json` → `count` **samazināšana**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **samazināšana**

Jebkas cits izraisa kļūmi: skaitļa palielināšana, ieraksta pievienošana, `cap`/`testCap` mainīšana vai
`_rebaseline_*` piezīmes dzēšana/pārrakstīšana (šīs piezīmes ir audita pieraksti par katras
augšējās robežas pastāvēšanas iemeslu un tiek glabātas tajā pašā `frozen` objektā, kur failu ieraksti).
Bots, kas varētu paaugstināt ierobežojumu, būtu nepārprotami sliktāks par pašreizējo situāciju. Regresijas
aizsardzība: `tests/unit/verify-ratchet-bank.test.ts`.

Uzdevums nekad neveic `push` uz `release/*` — PR apvieno cilvēks, tādēļ kļūdains mērījums
nevar nonākt zarā bez pārskatīšanas.

## Atļauju saraksta politika

Katra vārteja, kas nevar neizdoties jau esošu pārkāpumu dēļ, izmanto nemainīgu atļauju sarakstu
(piemēram, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika ir šāda:

**Novērsiet pamatcēloni; izmantojiet atļauju sarakstu tikai tad, ja pārkāpums ir jau
esošs un to nevar novērst tajā pašā PR.**

Pievienojot ierakstu atļauju sarakstam:

1. Iekļaujiet komentāru ar pamatojumu.
2. Norādiet izsekošanas uzdevumu (piemēram, `// #3498 — Phase 2 feature, not yet implemented`).
3. Noņemiet ierakstu tajā pašā PR, kurā tiek novērsts pārkāpums — novecojis ieraksts, kas vairs
   nenomāc aktīvu pārkāpumu, pats par sevi ir defekts (6A.3 novecojušu ierakstu pārbaude
   neizturēs vārteju, ja tajā būs bāreņa ieraksts atļauju sarakstā, kad tā būs ieviesta).

**Nepievienojiet ierakstus atļauju sarakstam, lai testi izturētu pārbaudi ātrāk.** Veiksmīga
vārtejas pārbaude ar augošu atļauju sarakstu rada maldīgu kvalitātes sajūtu.

### Ja vārteja neizdodas jūsu PR dēļ

1. **Rūpīgi izlasiet vārtejas izvadi** — tā precīzi norāda, kurš fails vai simbols pārkāpa noteikumu.
2. **Novērsiet pārkāpumu** — lielākā daļa vārteju ir deterministiskas failu sistēmas pārbaudes, kas
   iztur pārbaudi, tiklīdz kods ir pareizs.
3. **Ja pārkāpums ir jau esošs** (t. i., jūs to neieviesāt, bet vārteja tagad uz to attiecas):
   pievienojiet atļauju saraksta ierakstu ar pamatojuma komentāru un izsekošanas uzdevumu.
4. **Ja vārteja ir pakāpeniskas uzlabošanas pārbaude** (pārklājums, ESLint brīdinājumi,
   dublēšanās, sarežģītība): jūsu izmaiņas pasliktināja rādītāju. Novērsiet pamatā esošo
   problēmu vai (retos gadījumos) palaidiet `npm run quality:ratchet -- --update`, ja izmaiņas
   ir apzinātas un rādītāja pasliktināšanās ir pieņemama — taču dokumentējiet iemeslu PR aprakstā.
5. **Informatīvās vārtejas** (`continue-on-error: true`) ir paredzētas tikai informācijai —
   tās nebloķē sapludināšanu, bet tiek parādītas CI kopsavilkumā. Tomēr novērsiet arī šīs problēmas.

---

## Jaunas pārbaudes pievienošana

1. Izveidojiet `scripts/check/check-<name>.mjs` (vai `.ts`). Politikas pārbaudes beidz darbu ar kodu 0/1.
   Sprūdrata tipa pārbaudes izvada metriku failā `quality-metrics.json`, izmantojot `collect-metrics.mjs`.
2. Pievienojiet `"check:<name>": "node scripts/check/check-<name>.mjs"` failam `package.json`.
3. Pievienojiet to `.github/workflows/ci.yml` atbilstošajā uzdevumā
   (politika → `lint` vai `docs-sync-strict`; sprūdrats → `quality-gate`).
4. Ja pārbaudei ir atļauto vienumu saraksts, izmantojiet `reportStaleEntries()` no
   `scripts/check/lib/allowlist.mjs`, lai novecojušie ieraksti tiktu noteikti automātiski.
5. Uzrakstiet testu direktorijā `tests/unit/build/`, kas aptver pārbaudes noteikšanas loģiku.
6. Atjauniniet šo dokumentu (pievienojiet rindu attiecīgā uzdevuma tabulai).

---

## Aģentu rīki: LSP-in-the-loop (pēc izvēles)

Papildus CI pārbaudēm OmniRoute ietver **pēc izvēles izmantojamu** `agent-lsp` sagatavi
(projekta līmeņa `.mcp.json`, Fase 7 Task 15). Izveidojiet `.mcp.json`,
lai kodēšanas aģentiem nodrošinātu piekļuvi TypeScript valodas serverim un tie atrisinātu simbolus /
diagnostikas problēmas **pirms** koda rakstīšanas — tas ir kompilēšanas pirms apgalvošanas papildinājums
`typecheck:core`, kas novērš „izdomātu simbolu” kļūdas jau to rašanās vietā. Tas apzināti
netiek ielādēts automātiski (jūs izvēlaties un pārbaudāt MCP↔LSP tiltu); bojāts ieraksts tikai reģistrē
savienojuma kļūdu un nekad nepārtrauc sesijas.

---

## Racionalizācijas neizskatīto darbu saraksts (ROI pārskats — 9. fāze, 3. vilnis)

Šis inventārs tika saskaņots ar `ci.yml` 2026-06-17 (iepriekšējā versijā nebija iekļauti
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Saskaņotās kopas ROI pārskatā
tika identificēti šādi racionalizācijas kandidāti. **Apvienošanas ir mehāniskas CI
izmaiņas; ieslēgšana/izslēgšana un noņemšana ir politikas lēmumi, kas paliek operatora ziņā.** Nekas no tālāk minētā vēl nav piemērots.

**Arī iepriekš nedokumentēts** (informatīvs, ar zemu signāla līmeni): `docs-lint` darbs
(markdownlint + Vale, visam darbam iestatīts `continue-on-error`) un atsevišķās skeneru darbplūsmas
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` atrodas
`quality-baseline.json`, taču `ci.yml` tas nav savienots ar bloķējošu sliekšņa pārbaudi — metrika
pašlaik ir bāreņmetrika.

### Apvienošana / dublikātu novēršana (mehāniski, zemāks risks)

Katrs kandidāts tika pārbaudīts pret aktīvo vārtu stāvokli 2026-06-17 (uzticies, bet pārbaudi);
vairākas “acīmredzamas” apvienošanas izrādījās slēpjam tehnisko parādu un **nav tīri aizvietojamas.

- **`check:docs-sync` darbojas divreiz** — atsevišķi `lint` darbā un vēlreiz `check:docs-all` iekšienē (`docs-sync-strict`) un husky pirmskomita āķī. ✅ **PABEIGTS** — atsevišķais `lint` izsaukums noņemts.
- **CVE skenēšana** — ❌ **NAV tīra apvienošana.** `audit:deps` bloķē augstas un kritiskas konsultācijas (izpildēs, kas nav PR, un tajos pieprasījumos, kuros mainīts atkarību manifests) un nepilnīgus auditus visos piecos bloķēšanas failos. `check:vuln-ratchet` (osv) neizdodas, ja salīdzinājumā ar repozitorijā reģistrēto bāzlīniju ir _regresija_, kā arī noraida trūkstošus mērījumus, kad tie ir nepieciešami. Saglabāt abus, lai paturētu fiksēto npm smaguma slieksni, neatkarīgus pakotņu audita apliecinājumus un OSV bāzlīnijas pārbaudi.

### Izņēmumi atkarību drošības konsultācijām

`config/quality/dependency-audit-exceptions.json` satur konsultācijas, kuras `audit:deps` un
`check:vuln-ratchet` atliek, kamēr labojumu nevar ieviest (`scripts/lib/dependency-audit-exceptions.mjs`).
Ierakstā ir norādīta viena pakotne, kuras versija ir zem norādītās, GHSA ID, uz kuriem tas attiecas, izstrādes
atkarības, kurām atļauts to pieprasīt, `expiresAt`, uzskaites uzdevums un iemesls. Ieraksts ir spēkā tikai tad, ja:

- katra attiecīgās pakotnes kopija, kas šajā bloķēšanas failā ir zem labojuma versijas, ir `dev: true` un to pieprasa tikai uzskaitītās izstrādes atkarības (ražošanas ceļš izraisa vārtu neizdošanos);
- konsultācija ir uzskaitīta un nav kritiska (jauna vai kritiska konsultācija joprojām bloķē);
- tai nav beidzies termiņš un jaunākie laidieni sadaļā `retireWhenLatest` vēl nav atkarīgi no labotās galvenās versijas.

Ieraksta pievienošana vai pagarināšana ir īpašnieka lēmums. Pašreizējais ieraksts: `tar`, kura versija ir zem 8.0.0 (#21921).

- **Ciklu noteikšana** — ✅ **PABEIGTS** (#15159 G-01/G-02). Vecajā tekstā `check:cycles` tika saukts par “zaļajiem, atlasītajiem” vārtiem, un to bija pamats saglabāt kā bloķējošu, jo `check:circular-deps` (dpdm) ziņoja par 91 ciklu. Šis zaļais statuss bija **nepatiesi zaļš**: `check:cycles` pārbaudīja 5 apakšdirektorijas (450 failus), atpazina tikai statiskas `import|export … from` konstrukcijas un izmeta visus `@/` un `@omniroute/open-sse/` specifikatorus, tāpēc nespēja ieraudzīt dinamiskās importēšanas un aizstājvārdu ciklus, kas dominēja repozitorijā. Labots: vārti tagad izstaigā `src` + `open-sse` (5023 failus), apkopo specifikatorus no TypeScript AST (tādējādi `import("…")` tiek ieskaitīts, bet tipa pozīcijā esošs `typeof import("…")` netiek) un atrisina tsconfig `paths`. Tas atrod **14** ciklus, nevis 0. Tā kā 14 iepriekš pastāvošus ciklus nevar novērst vārtu PR, `check:cycles` tagad ir **sliekšņa pārbaude** (`--ratchet`, griesti `metrics.cycles.value = 14` failā `quality-baseline.json`, `direction: down`) — tā bloķē jebkuru _regresiju_, un skaits var tikai samazināties. CI izpilda `npm run check:cycles:ratchet`. Samazināšana notiek kopā ar **A-01**. `check:circular-deps` (dpdm) paliek kā informatīvs otrais viedoklis.
- **Sarežģītība** — ✅ **PABEIGTS** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): viena ESLint caurskate, skaitīšana pēc ruleId, lai ciklomātiskās sarežģītības + maksimālā rindu skaita un kognitīvās sarežģītības bāzlīnijas paliktu neatkarīgas; atsevišķie `check:complexity` / `check:cognitive-complexity` paliek lokālai `--update` izmantošanai.
- **`/api` halucināciju novēršana** — ✅ **PABEIGTS** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): viens FS inventārs no `src/app/api`, openapi-routes + docs-symbols joprojām ziņo neatkarīgi; atsevišķie pārbaudes rīki paliek lokālām izpildēm.
- **`check:node-runtime` darbojas 11 darbos** — ⚠️ **zems ROI.** Katrs ir atsevišķs izpildītājs, un pārbaude ilgst mazāk nekā 1 s; kopējais ietaupījums ir aptuveni 10 s, taču tiktu zaudēts lēts katra darba aizsargmehānisms. Izmaiņu veikšana nav tā vērta.
- **`typecheck:noimplicit:core` CI lint darbā** — ✅ **noņemts no lint darba** (bija informatīvs ar `continue-on-error`); bloķējošo tipu virsmu veido `typecheck:core` + `check:type-coverage`. Lokālais skripts saglabāts.

### Ieslēgt / izlemt (operatora politika)

- `check:openapi-security-tiers` (informatīvs) — ❌ **To nevar tīri ieslēgt.** Tas iziet ar kodu 0, bet brīdina, ka vairākām `traffic-inspector` maršrutēm zem `LOCAL_ONLY_API_PREFIXES` trūkst anotācijas `x-loopback-only: true`. Lai to ieviestu, šīs anotācijas vispirms jāpievieno `openapi.yaml`.
- `typecheck:noimplicit:core` (informatīvs) — lielā mērā aizstāts ar bloķējošo `check:type-coverage` sliekšņa pārbaudi. Pārveidot par sliekšņa pārbaudi vai noņemt lieko otro `tsc` caurlaidi.
- `test:vitest:ui` (tagad **bloķējošs**) — iepriekš pastāvošās kļūmes ir skaidri izslēgtas `vitest.config.ts`, izmantojot uzskaites komentārus `// #8618`; jaunas kļūmes izraisa darba neizdošanos.
- `check:secrets` (gitleaks, bloķējoša sliekšņa pārbaude, iesaldēta pie 3 dokumentētiem viltus pozitīviem rezultātiem) — iekļaut atļauto sarakstā visus 3, lai sasniegtu 0, vai pazemināt uz informatīvu pārbaudi. Pārklājas ar GitHub iebūvēto noslēpumu skenēšanu + `check:public-creds`.
- `check:pr-evidence` (bloķējoša, meklē PR pamatteksta prozā) — augsts viltus pozitīvu rezultātu risks; ja to noņem, tiek vājināta Hard Rule #18 ievērošanas kontrole, tāpēc šis ir patiess politikas lēmums.
- `semgrep` (atsevišķs informatīvs rīks) — pārklājas ar CodeQL OWASP grupu pārbaudēs; savienot tā bāzlīniju ar sliekšņa pārbaudi vai noņemt.

## Saistītā dokumentācija

- Piegādes ķēde (izcelsme, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — atslēgu kopu paritātes pārbaude

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, uzdevums `i18n-ui-coverage`).
Salīdzina katra `src/i18n/messages/<locale>.json` lapas atslēgu kopu ar `en.json` un neizdodas,
ja trūkst kādas lapas atslēgas vai ir lieka lapas atslēga neatkarīgi no tā, kad atslēga tika
pievienota. `__MISSING__:` vietturi tiek uzskatīti par esošiem (to saturs ir attiecības pārbaudes
kompetencē). Tā ir absolūts papildinājums abām uz izmaiņām/procentiem balstītajām pārbaudēm:
`check-ui-keys-coverage` nodrošina 80 % slieksni katrai lokalizācijai (43 trūkstošas atslēgas no
aptuveni 13 000 joprojām nozīmē 99,7 %), bet `check-new-key-coverage` vērtē tikai tās atslēgas,
ko PR pievieno `en.json`. Lokalizāciju grupa tiek ģenerēta no tās dienas `en.json`, kad tiek
izveidots zars, un vairākas dienas tiek tulkota, kamēr bāzes versijai tiek pievienotas jaunas
atslēgas; grupas PR pats nepievieno nevienu atslēgu, tāpēc abas pārējās pārbaudes klusēja, kad

1. grupa (#13044) deviņās lokalizācijās nonāca ar 43 trūkstošām atslēgām un 2. grupa (#13660)
   astoņās lokalizācijās — ar 10 trūkstošām (2026-09-15). Sarkano pārbaudi labo ar
   `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` lapa
   nozīmē, ka avots to ir izņēmis — `sync-ui-keys` to izņem (`--prune-extra` ir noklusējums).
   `--warn` ziņo par problēmām, bet neizraisa kļūmi.
   `--catalog=cli` veic tādu pašu salīdzināšanu `bin/cli/locales` katalogā (`npm run i18n:check-keys:cli`);
   abi soļi atrodas uzdevumā `i18n-ui-coverage`. Absolūtā pārbaude tiek veikta tikai laidiena režīmā:
   funkcionalitātes PR redz `SKIP reason=pr-mode`, un labojums tiek veikts laidiena atsvaidzināšanā
   vai tulkošanas vilnī, nekad funkcionalitātes PR; PR, kas maina lokalizāciju katalogus, tiek
   vērtēts pret sapludināšanas bāzi (skatiet sadaļu “Divi režīmi” pie uzdevuma
   `i18n-ui-coverage`).

#### `check-new-key-coverage` — i18n jauno atslēgu pārbaude

`check-ui-value-drift` līdziniece. Tā uztver angļu vērtību, kas tika **pārrakstīta**,
kamēr tās tulkojumi tika atstāti; šī pārbaude uztver angļu atslēgu, kas tika **pievienota**,
kamēr dažas lokalizācijas to nekad nesaņēma.

`check-ui-keys-coverage` šo gadījumu neredz: tā nodrošina procentuālo slieksni katrai
lokalizācijai, un vienpadsmit trūkstošas atslēgas no aptuveni 13 000 nozīmē 99,9 % pārklājumu.
Procentuāls rādītājs vienai valodai nevar izteikt “šī funkcionalitāte tika izlaista bez tulkojuma” —
visa funkcionalitāte var nonākt jaunā lokalizācijā bez teksta, un rādītājs nekad nemainīsies.

Tajā ietverts incidents: Orchestration Canvas 3. fāzē tās vienpadsmit atslēgas tika iztulkotas
42 tajā laikā pastāvošajās lokalizācijās. Pēc dažām stundām ES valodu grupa (#13044) palielināja
repozitorija lokalizāciju skaitu līdz 51, un deviņas jaunās (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`)
nekad šīs atslēgas nesaņēma. `deepMergeFallback` aizvieto trūkstošu atslēgu ar angļu tekstu,
tāpēc kļūmes veids bija neiztulkota, nevis tukša saskarne — reāla un pēc konstrukcijas klusa.

Tāpat kā līdziniece, šī pārbaude ir **atšķirību apzinīga**, salīdzinot angļu valodu sapludināšanas
bāzē ar darba koku, tāpēc iepriekš pastāvošās nepilnības paliek nemainīgas un pārbaudes
iespējošanai nebija nepieciešama migrācija.

**`__MISSING__:<english>` marķieris to neapmierina (kopš 2026-09-17).** Agrāk tas bija
dokumentētais atlikšanas mehānisms — izpildlaiks izmanto pareizo angļu tekstu — līdz astoņi
funkcionalitātes PR 2026-09-16 pievienoja 61 atslēgu un ievietoja marķieri visās 65 lokalizācijās,
nevis tās iztulkoja: šī pārbaude pieņēma visas, nekas nebloķēja PR, un bloķējošā īstā tulkojumu
attiecības pārbaude pēc tam laidiena gala versijā neizdevās visiem (pt-BR 3,2 % > 2,5 % + 0,5).
Marķieris tagad tiek vērtēts kā trūkstošs tulkojums. Tikai laidiena režīmā kopš 2026-11-13:
funkcionalitātes PR redz `SKIP reason=pr-mode`, bet laidiena PR (`BASE_REF=origin/main`) pārbauda
katru cikla laikā pievienoto atslēgu. Sarkano pārbaudi labo laidiena atsvaidzināšanā vai tulkošanas
vilnī ar `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`,
vai arī visas lokalizācijas paralēli ar `npm run i18n:translate-new-keys`
(`scripts/i18n/translate-new-keys.sh`, drošs atvienota procesa režīmā, atsakās sākt darbu bez
`OMNIROUTE_TRANSLATION_*` vides mainīgajiem). Atslēga, kurai jāpaliek angļu valodā (fiksēts
produkta/dzinēja/karoga nosaukums), jāiekļauj `scripts/i18n/untranslatable-keys.json`, nevis
jāpaslēpj aiz marķiera. `vi` marķierus aizliedz pilnībā
(`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — apturēto testu pārbaude

Fails `vitest.config.ts` `exclude` sarakstā ir tests, kas netiek palaists, un ikvienam, kas
pārskata koka struktūru, tas izskatās pēc pārklājuma. Aiz komentāra
`// #8618 — pre-existing failure; remove this exclusion when fixed` uzkrājās 62 faili. Problēma #8618
tika aizvērta 2026-08-11, lai gan tās uzskaitītais saraksts pieauga no 45 ierakstiem līdz 62,
un katrs jaunais ieraksts pārņēma komentāru, kas norādīja uz neaktīvu problēmu. Kad saraksts
beidzot tika pārbaudīts failu pa failam (#13204), **51 no 62 izturēja testus pašreizējā kokā bez
izmaiņām avotā**.

Pārbaude pieprasa, lai katrs izņēmums, kas atbilst reālam failam, (a) norādītu izsekošanas
problēmu un (b) būtu iekļauts `config/quality/vitest-exclusions.json` ar izmērīto statusu,
tādējādi tā pievienošana kļūst par pārskatāmu izmaiņu tam paredzētā failā, nevis vēl vienu
rindu 60 ierakstu masīvā. Tā apzināti atkārtoti nepalaiž izslēgtos testus — tas aizņem aptuveni
10 minūtes un pieder periodiskam uzdevumam; inventārs reģistrē, kad katrs tests pēdējo reizi
tika mērīts.
