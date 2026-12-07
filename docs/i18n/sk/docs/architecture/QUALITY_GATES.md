# Quality Gates Reference (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Tento dokument je autoritatívnou referenciou pre všetky kvalitatívne brány CI v OmniRoute.
Opisuje každú bránu, čo overuje, v ktorej úlohe CI sa spúšťa, či používa
sprísňujúcu referenčnú hodnotu alebo politiku úspechu/neúspechu a či zostavenie blokuje, alebo má iba poradný charakter.

Stručné zhrnutie a politiku zoznamu povolených výnimiek nájdete v časti „Quality Gates & Ratchets“
v súbore `AGENTS.md`. Kritické posúdenie, klasifikáciu vyspelosti a plán replikácie
rovnakého systému nezávislý od nástrojov nájdete v dokumente
[Príručka ku kvalitatívnym bránam](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventár brán a profily vykonávania

### Prijatie kandidáta

Pracovné postupy CI a Quality Gates každý emitujú stabilný verdikt: `Gate / CI` a
`Gate / Quality`. Ich verzovaná politika prijímania vymenúva každú nadradenú úlohu
ako povinnú alebo informatívnu. Použiteľná povinná úloha musí uspieť: chýbajúce,
zrušené, preskočené, čakajúce a neznáme výsledky nemôžu potvrdiť PASS. Platná
klasifikácia iba pre dokumentáciu alebo iba pre katalóg môže spôsobiť, že kódová vetva
nebude použiteľná; PR bez kódu potom namiesto toho musí splniť úlohu
`test-doc-pinned` (podmienka `pr-without-code`); PR v stave draft nie je prijatým
kandidátom. Označenie `hotfix` neoslobodzuje od dôkazov.

Oba pracovné postupy pokrývajú PR do vetiev main/release, push do `main`, manuálne
spustenie a udalosti merge-group. Push, dispatch a merge-group spúšťajú úplný výber.
Push do `release/**` ich nespúšťa (2026-10-18): každá zmena už prešla maticou na svojom PR
a úlohou zlúčenej kombinácie je Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forky a merge groups používajú hostované runnery pre úlohy, ktoré by inak vyberali
self-hosted runnery; pred zavedením sa musí overiť dostatočná kapacita hostovaných
runnerov.

Bežné PR spúšťa rýchly výber. Vetvy `full-code` politiky prijímania (artefakt balíka,
smoke test Electronu, Bun SQLite, klienti ekosystému a protokolu) sa spúšťajú iba na
draft-e vo fronte Mergify alebo pri úplnom spustení:
`gh workflow run ci.yml --ref <branch>`. Integračná sada (`test-integration`, dva
shardy) opustila tieto vetvy 2026-11-28 a spúšťa sa pri každom pripravenom PR s kódom:
kým sa spúšťala iba v dávke omni-queue, PR, ktoré pokazilo integračný test, bolo
samostatne zelené a v dávke červené.

Browser E2E (`test-e2e`, deväť shardov, podmienka `e2e-surface`) ich opustilo 2026-11-29
z rovnakého dôvodu: #21442 zmenilo modálne okno dashboardu, preskočilo E2E vo vlastnom
CI a zlyhalo v špecifikácii v dávke omni-queue. Úplné spustenie ho stále spúšťa pre
každý diff s kódom, ktorý nie je iba testovací. Pripravené PR ho spustí a
`Gate / CI` ho vyžaduje, keď sa diff dotýka plochy E2E; ostatné PR ho preskočia.
Plocha je jeden výstup klasifikátora, `e2eSurface`
(`touchesE2eSurface()` v `scripts/quality/classify-pr-changes.mjs`), ktorý čítajú
podmienka úlohy `if` aj podmienka prijímania. Číta, čo PR mení nad vrcholom základnej
vetvy: súbory merge commitu, ktorý run checkoutuje, voči jeho prvému rodičovi
(`scripts/quality/pr-merge-files.mjs`, odovzdané s `--e2e-surface-from`). Ostatné
príznaky čítajú `base.sha..head.sha` a na PR zaostávajúcom za základnou vetvou tento
diff tiež uvádza, v opačnom poradí, čo základná vetva zmenila od bodu rozvetvenia
(#21344, 103 commitov zaostávania: 333 súborov oproti 8). Keď sa zoznam merge commitu
nedá načítať, `e2eSurface` je `true`. Plocha:

- rozhranie: doména zmien `ui` (`src/app/(dashboard)/**` a
  `src/shared/components/**`), zvyšok `src/app/**` bez `src/app/api/**` a bez
  obslužných programov trás (stránky mimo dashboardu, layouty, `globals.css`,
  chybové stránky) a dodávaný kit `packages/ui-kit/**`, v každom prípade bez ich
  testov a dokumentov;
- vstupy, cez ktoré prechádza každá stránka: `src/proxy.ts` a
  `src/server/authz/**` (autorizačný kanál rozhoduje o prístupe ku každej stránke
  vrátane cesty na `/login`), `next.config.*`, `postcss.config.*`,
  `package-lock.json` (aktualizácia `next`, `react` alebo `@playwright/test` mení
  aplikáciu alebo vlastný runner sady), `src/i18n/request.ts` a
  `src/i18n/routeNamespaces.generated.json`, bez ich testov a dokumentov;
- vlastné súbory sady: `tests/e2e/**` bez súborov `*.test.*` v nej
  (`ecosystem`, `protocol-clients` a `system-failover` patria iným úlohám;
  `testMatch` Playwrightu je `**/*.spec.ts`, takže sa počítajú špecifikácie a moduly
  vedľa nich, ktoré importujú), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` a
  `scripts/dev/run-next-playwright.mjs` (server, ktorý spúšťa Playwright).

Zámerne vynechané, aby takéto PR aj tak najprv splnilo E2E špecifikácie v dávke
omni-queue:

- samotný `package.json`: jeho skripty sa často menia a nemenia aplikáciu (aktualizácia
  závislosti mení aj `package-lock.json`, ktorý sa počíta);
- `public/**`: statické súbory, ktoré server poskytuje tak, ako sú;
- `src/i18n/messages/**`: diff iba katalógu nie je kód, takže zostavenie potrebné pre
  úlohu E2E sa preň nespustí a prekladová vlna patrí do vydania;
- zdieľané hooky a stores mimo týchto ciest: bez grafu importov ich nemožno vymedziť
  prefixom cesty;
- backendový kód: `src/app/api/**` a každý obslužný program Next trasy
  (`route.ts`, `.tsx`, `.js`, `.mjs`) inde pod `src/app/**`, napríklad
  `src/app/a2a/route.ts` a `src/app/healthz/route.ts`. Obslužný program pod
  `src/app/(dashboard)/**` zostáva v doméne `ui`.

PR, ktoré musia pred `Gate / CI` splniť deväť shardov kvôli tejto podmienke, okrem
funkčných PR na ploche:

- release PR do `main`, keď opustí stav draft: jeho merge commit nesie celý cyklus;
- synchronizačné PR (`main` do ďalšej `release/vX.Y.Z`), ktorých merge prináša súbor
  rozhrania alebo jeden z vyššie uvedených vstupov;
- robotické PR z `chore/derived-refresh`, keď mení `config/quality/e2e-timings.json`.

Každé potvrdenie JSON identifikuje checkoutovaný SHA, spustenie pracovného postupu a
pokus. CLI odmieta nesúlad SHA checkoutu a udalosti. Testy pracovných postupov viažu
členstvo v politike na zoznam `needs` úlohy s verdiktom, takže nová alebo odstránená
vetva nemôže potichu zmiznúť. Potvrdenia pokrývajú vlastný pracovný postup, nie
publikovanie, nasadenie ani interné fungovanie existujúceho informatívneho skenera.
Aktivácia oboch názvov kontrol v pravidlách vetvy je samostatná administratívna zmena;
pridanie týchto úloh samo osebe vetvu nechráni.

### Front na zlúčenie

> **2026-11-19: front Mergify merge queue je vyradený** (rozhodnutie vlastníka). `.mergify.yml` už
> nedefinuje front a odmieta príkazy Mergify, ktoré mergujú alebo prepisujú pull request.
> Release PR sa mergujú ručne podľa rulesetu repozitára „Require green gates on the active
> release“ (`Gate / CI` + `Gate / Quality`), kým omni-queue nebude spustený v produkčnom režime, a potom
> prostredníctvom omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Spracovanie draftov Mergify vo workflow,
> opísané nižšie, je stále v `ci.yml` a `quality.yml`, ale žiadny draft Mergify sa už neotvára.

Označenie `queue` odošle PR do frontu Mergify (`.mergify.yml`). Mergify otvorí draft PR na
vetve `mergify/merge-queue/`, CI tam spustí úplný výber a pôvodný PR sa mergne,
keď prejdú `Gate / CI`, `Gate / Quality` a `Merge integrity (changelog + generated skills)`.

Po vyradení z frontu push PR vždy znova nezaradí do frontu. Komentujte naň `@mergifyio queue`.

### Úpravy názvu/tela PR a zmena cieľa

`ci.yml`, `quality.yml` a `api-route-typecheck.yml` počúvajú na udalosti `pull_request` `edited`,
ktorú GitHub odosiela pre dve rôzne veci:

- **Zmena base** (zmena cieľa, ako pri každom zmrazení release). Udalosť obsahuje
  `changes.base`. Spustenie overí head na novej base presne ako pri `synchronize`, v
  zdieľanej skupine súbežnosti, takže zruší zastarané spustenie na starej base.
- **Úprava názvu alebo tela** (`changes.title` alebo `changes.body`, bez `changes.base`). Boti ich vytvárajú
  niekoľko pre každý pull request: Mergify zapisuje súhrn frontu do svojich draftov, CodeRabbit svoj
  súhrn a aplikácia Blacksmith svoju pätu. Takéto spustenie používa vlastnú skupinu súbežnosti
  (`-metadata-edit-<run_id>`), takže nemôže zrušiť skutočné spustenie na tom istom heade,
  a každá úloha sa preskočí vrátane `Merge integrity`. Spustenie skončí stavom
  `skipped`.

Udalosť `edited`, ktorá neuvádza žiadnu zmenu, spustí všetko.

Preskočená úloha je pomenovaná výrazom `name:`, ktorý sa nevyhodnotil, takže každá úloha, ktorej
kontrolu konzument číta podľa názvu (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), má výrazový názov. Preskočená
úloha spustenia úpravy potom nikdy neprevezme požadovaný názov a kontrola skutočného spustenia
zostane pre pravidlá vetvy, Mergify a omni-queue najnovšou kontrolou s týmto názvom. Preskočená kontrola
s požadovaným názvom by sa pre pravidlá vetvy čítala ako úspešná a pre Mergify ako neúspešná, čo
viedlo k vyradeniu #18961 z frontu dňa 2026-11-04.
omni-queue nedovolí, aby spustenie, ktoré skončilo stavom `skipped`, nahradilo skutočné spustenia
na tomto heade ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Tento kontrakt je ukotvený v `tests/unit/ci-mergify-candidate.test.mjs` a
`tests/unit/merge-queue/workflows.test.mjs`.

### Zachované dôkazy v reduktore akceptácie

`scripts/quality/validate-release-acceptance.mjs` redukuje dodaný plán a jeho
manifesty; nepotvrdzuje, že plán pokrýva celý release pipeline.
Jeho reporty explicitne nastavujú `releaseAcceptance: false`, aj keď je daný plán
`VERIFIED`. Workflow `release-acceptance.yml` stále používa tieňové fixture, nie
skutočné potvrdenia zostavenia, balíka, bootovania alebo povýšenia.

CLI vyžaduje `--evidence-root` na overenie zachovaných dôkazov. Súbory sa riešia ako
`<evidence-root>/<artifact_id>/<member>` a hashujú sa pomocou SHA-256. Záznam PASS
bez dôkazu, chýbajúci alebo zmenený súbor, nebezpečná cesta alebo symbolický odkaz zabráni overeniu.
Chýbajúce súbory nie sú ekvivalentné prázdnym úspešným logom. Existujúce kontroly SHA/run/attempt
zostávajú nezávislé: zhodné bajty nemôžu zachrániť zastarané potvrdenie. Integrita súboru nie je
dôkazom pravosti vykonania ani povýšenia artefaktu.

### Inventár statickej kontroly

Inventár verziovaných npm aliasov a členstvo v statickej kontrole sa nachádzajú v
`config/quality/gate-manifest.json`. Spustením `npm run check:gate-manifest` overíte
názvy skriptov a presné príkazy oproti `package.json`; pridania, odstránenia a odchýlky v
príkazoch spôsobia zlyhanie lokálneho hooku aj úloh klasifikácie zmien v CI.
Alias nie je úloha workflow, inštancia matice ani testovací prípad: tieto počty
sa nesmú uvádzať ako vzájomne zameniteľné.

Použite `npm run quality:scan -- --list` alebo `npm run quality:scan:fast -- --list`
na kontrolu vybraných aliasov bez ich vykonania. Runner vyvoláva vstupný bod npm, takže jeho runtime
vrátane Bun, ak je nakonfigurovaný, zostáva zachovaný.
Manifest zaznamenáva aliasy mimo týchto profilov ako samostatne vyvolávané
a údržbové príkazy sú v profiloch kontrol iba na čítanie zakázané.

Tieto profily pokrývajú iba statickú kontrolu. Nepotvrdzujú produktové testy,
pokrytie, balenie, externé kontroly ani úplnú akceptáciu release kandidáta.
Prijatie workflow používa prepojené `config/quality/admission-policy.json` a
`scripts/quality/admission-verdict.mjs`. Profily release-observer zostávajú oddelené;
ich príslušné kontroly a potvrdenia kontrolujte nezávisle. Úplné statické príkazy observera sú
deklarované v `config/quality/release-green-static-profile.json` vrátane
`audit:deps`, výberu mutation testov a kontrol prekladov. Loader overuje npm
príkazy oproti package.json a modelovaným deklaráciám CI/Quality; odmieta odchýlky
namiesto vykonania shell tokenov ako argumentov. Požadovaný výstup SKIP/INCOMPLETE skenera
nemôže potvrdiť PASS. Profil zaznamenáva svoje externé vylúčenia a nenahrádza hosťované
pokrytie, testovacie matice, dôkazy o balíku ani nasadení. Inventár v texte nižšie je
referencia, nie dôkaz, že sa kontrola skutočne spustila.

Skripty sa nachádzajú v `scripts/check/` (politické brány) a `scripts/quality/` (ratchet engine).
Zdrojom pravdy pre CI je `.github/workflows/ci.yml`.

### Rýchla cesta release PR (`quality.yml`)

`.github/workflows/quality.yml` dopĺňa CI pri PR do hlavnej/vydávacej vetvy, odoslaniach do `main`,
manuálnom spustení a skupinách zlúčení. PR používajú rýchle kontroly filtrované podľa ciest.
Trvalo zakázaná duplicitná zostava bola odstránená; skutočné kontroly zostavenia/balenia/spustenia
zostávajú v CI. Sada unit testov a Vitest sa spúšťajú iba v CI (`Unit Tests (N/16)` a `Vitest`).

| Úloha                                            | Rozsah                                                                                                                                                             | Blokovanie         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `Docs Gates (fast-path)`                         | PR s dokumentáciou/kódom; odkazy v dokumentácii API a docs-all                                                                                                     | Áno                |
| `Fast Quality Gates`                             | PR s kódom; statické kontroly, ktoré nespúšťa žiadna úloha ci.yml, postupné sprísňovanie pre nový kód, sprísňovanie TS7, zabudnuté sprievodné testy (informatívne) | Áno                |
| `Impacted unit tests (TIA shadow)`               | PR s kódom; unit testy ovplyvnené zmenou ako dôkaz pre #8084 (mimo `Gate / Quality`)                                                                               | Nie                |
| `Merge integrity (changelog + generated skills)` | PR, ktoré nie sú konceptmi; changelog a synchronizácia vygenerovaných zručností                                                                                    | Áno vrátane forkov |

#### Report zabudnutých sprievodných testov

`npm run check:forgotten-sibling-tests` sa spúšťa ako informatívny krok úlohy `Fast Quality Gates` a opätovne používa
resolver importov, ktorý sa používa za mapou dopadu testov.
Pre každý zmenený produkčný modul hlási deterministické reťazce
`changed module/symbol -> static consumer -> candidate sibling test`, keď kandidátny
test chýba v rozdiele pull requestu. Súhrn Markdown a výsledok JSON sa uchovávajú ako
artefakt workflow `forgotten-sibling-tests` na kalibráciu pred akýmkoľvek zavedením blokovania.

Exporty z barrel modulov a dynamické importy slúžia iba ako diagnostika rozlíšenia; nikdy nevytvárajú
blokujúci nález. Preskúmané výnimky sú uložené v
`config/quality/forgotten-sibling-allowlist.json`. Každá položka musí uvádzať konzumenta a kandidátny
test, obsahovať konkrétne odôvodnenie a odkazovať na issue alebo pull request na GitHube. Chybne
formátované položky zlyhajú bezpečným spôsobom. Výnimky nemôžu potlačiť odstránený kandidátny test ani rozdiel,
ktorý pridáva `.skip`/`.todo`; oslabovanie tvrdení a ďalšie maskovanie zostávajú v pôsobnosti samostatne blokujúcej
kontroly `check:test-masking`.

### Úloha: `lint`

Spúšťa sa pri zmenách kódu v prijatých PR do `main` alebo `release/**`. Pri zlyhaní blokuje zlúčenie.

| Skript (`npm run ...`)            | Overuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Blokovanie                                   |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Verzia Node.js je v podporovanom rozsahu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Áno                                          |
| `check:cycles`                    | Kruhové importy vo všetkých súboroch `src/` + `open-sse/` (na základe AST, s vyriešenými cestami tsconfig `paths`). Holé spustenie skončí s kódom 1 vždy, keď existuje akýkoľvek cyklus (uzavreté zlyhanie od #15281), a vypíše SCC. `check:cycles:ratchet` (čo spúšťa CI) zablokuje zostavenie, keď počet prekročí limit `metrics.cycles` v `quality-baseline.json` — momentálne 14, `direction: down`, takže sa môže iba znižovať (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Áno (ratchet)                                |
| `check:boundary`                  | Väzba `open-sse → src`: jedinečné importy súbor–súbor z engine do aplikácie (`scripts/quality/measure-boundary.mjs`; zoznam hrán predstavuje backlog nápravy rozdelenia jadra/modulov v4). Holé spustenie = informatívna správa (rovnako ako `quality:boundary`). `check:boundary:ratchet` (čo spúšťa CI, tiež v slučke ratchet rýchlych brán `quality.yml`) zablokuje zostavenie, keď počet prekročí limit `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — nastavený na nameranú hodnotu 771, `direction: down`; `--update` ho iba znižuje; na PR je relatívny voči základnej revízii (`--base-ref`, pozri nižšie)                                                                                                                                                                                                                                                                                                                                                                                                                           | Áno (ratchet)                                |
| `check:route-validation:t06`      | Schémy Zod sú prítomné na všetkých trasách (zásady úrovne 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Áno                                          |
| `check:any-budget:t11`            | Počet `@ts-expect-error // any` neprekračuje rozpočet (závora Tier 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Áno                                          |
| `check:provider-consistency`      | Každý poskytovateľ v súbore `providers.ts` má zodpovedajúcu položku v súbore `providerRegistry.ts` (a naopak, v rámci zoznamu povolených položiek)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Áno                                          |
| `check:model-lifecycle`           | Tri manuálne udržiavané smerovacie tabuľky zostávajú konzistentné so snapshotom životného cyklu uloženým v repozitári (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nepriraďuje skóre žiadnemu vyradenému identifikátoru, ktorý môže `REGISTRY` smerovať; každý cieľ v `BUILT_IN_ALIASES` je prítomný v `REGISTRY` a chýba v snapshote vyradených identifikátorov; každý vyradený identifikátor, ktorý je stále v `REGISTRY`, je presmerovaný alebo uvedený v `allowedRetiredInCatalog`; a v snapshote sa ako vyradený nenachádza žiadny zdroj ani cieľ v `DEFAULT_DEGRADATION_MAP`. Toto nedokazuje, že model je momentálne obsluhovaný aktívnym upstreamom. Funguje offline — porovnáva údaje so súborom `config/quality/model-lifecycle.json`, ktorý sa manuálne aktualizuje pomocou `npm run quality:refresh-model-lifecycle` (sieť; nie je zapojené do CI). `allowedRetiredInCatalog` je ratchet na postupné odstránenie nedostatkov: položku pridajte iba spolu so sledovacím issue.                                                                | Áno                                          |
| `check:fetch-targets`             | Každé `fetch("/api/...")` v klientskom `src/` odkazuje na skutočný `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Áno                                          |
| `check:deps`                      | Všetky závislosti, ktoré možno nainštalovať pomocou `npm install`, naprieč všetkými súbormi `package.json` v repozitári sa nachádzajú v `dependency-allowlist.json`; nové nepripnuté alebo slopsquatované balíky sú označené                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Áno                                          |
| `audit:deps`                      | Audit npm všetkých piatich nezávislých súborov lockfile (koreňový súbor, Electron, doplnky OpenCode v1/v2 a poskytovateľ). Upozornenia s vysokou a kritickou závažnosťou zablokujú pull request, ktorý mení súbor `package.json` alebo `package-lock.json` v niektorom z týchto koreňov, ako aj každé spustenie mimo PR (nočné vydanie Release-Green otvorí stav base-red); ostatné pull requesty dostanú upozornenie. Preskúmané výnimky s dátumom exspirácie v súbore `config/quality/dependency-audit-exceptions.json` (zdieľané s `check:vuln-ratchet`) môžu pokrývať uvedené upozornenia, ktoré nie sú kritické a týkajú sa balíka používaného iba počas vývoja; pozrite si časť „Výnimky pre upozornenia závislostí“ nižšie. Chýbajúce alebo neúspešné audity majú stav NEÚPLNÉ a blokujú. Hashy lockfile a reporty pre jednotlivé rozsahy sa uchovávajú.                                                                                                                                                                                          | Áno                                          |
| `check:lockfile`                  | Integrita `package-lock.json` — register https, haše integrity, žiadne prepísania hostiteľa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Áno                                          |
| `check:licenses`                  | Zoznam povolených licencií SPDX pre produkčné závislosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Áno                                          |
| `check:tracked-artifacts`         | Žiadne artefakty zostavenia / potvrdené symbolické odkazy `node_modules` (spúšťa sa aj v husky pre-commite; pre-push je zámerne minimalistický — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Áno                                          |
| `check:ai-attribution`            | Žiadny trailer `Co-Authored-By` od AI/bota ani pätička o generovaní AI v commitoch PR, názve alebo tele — tvrdé pravidlo #16 (v slučke rýchlych kontrol `quality.yml` pre PR→`release/**` — číta payload udalosti, mimo PR nevykoná nič — a ako krok iba pre PR v lintovaní `ci.yml` pre PR→`main`; tiež v hooku husky `commit-msg`; ľudskí spoluautori sú povolení; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:vitest-exclusions`         | Každá výnimka Vitest uvádza sledovaný problém a nachádza sa v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Áno                                          |
| `check:file-size`                 | Zdrojové súbory (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) zostávajú v rámci limitu `cap` a testovacie súbory (`*.test.ts(x)`) v rámci `testCap`; súbory zmrazené v `file-size-baseline.json` (`frozen` / `testFrozen`) nesmú narásť nad svoju zaznamenanú veľkosť                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Áno                                          |
| `check:error-helper`              | Chybové odpovede v exekútoroch/handleroch používajú `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Áno                                          |
| `check:migration-numbering`       | Názvy migračných súborov: starý rad `001`–`241` je zmrazený a nové súbory majú formát `YYYYMMDDHHMMSS_<description>.sql`. Voči základni PR odmietne odstránenú migráciu, premenovanú migráciu bez záznamu o kompatibilite a migráciu v nesprávnom poradí alebo upravenú migráciu, ktorej výsledná schéma nie je komutatívna. Spúšťa sa tiež v pre-commit hooku husky, keď commit obsahuje súbor pod `src/lib/db/migrations/` (iba názvy, duplicity a zmrazený rad; porovnanie so základňou zostáva v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | Žiadne literálové kľúče OAuth `client_id`/`client_secret` ani webové kľúče Firebase mimo `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Áno                                          |
| `check:db-rules`                  | Žiadne surové SQL mimo modulov `src/lib/db/`; žiadne barrel-importy z `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Áno                                          |
| `check:known-symbols`             | Exekútory poskytovateľov, stratégie smerovania a prekladače registrované v tabuľkách odosielania zodpovedajú súborom na disku — žiadne osamotené ani neúplne deklarované symboly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Áno                                          |
| `check:route-guard-membership`    | Každá trasa, ktorá spúšťa podriadený proces, je klasifikovaná pomocou `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Áno                                          |
| `check:test-discovery`            | Každý súbor `*.test.ts` / `*.spec.ts` v repozitári zhromažďuje aspoň jeden testovací runner (ratchet: zoznam osamotených súborov v `test-discovery-baseline.json` sa môže iba zmenšovať)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Áno                                          |
| `check:test-tla-order`            | Žiadny súbor `node:test` v adresári `tests/unit` nezaregistruje test, nedosiahne top-level `await` a potom nezaregistruje ďalšie testy (#18045; ratchet: `test-tla-order-allowlist.json` sa môže iba zmenšovať)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Áno                                          |
| `check:agent-skills-sync`         | Vygenerované artefakty agent-skills zodpovedajú zdrojovému katalógu (bez odchýlok). Režim vydania kontroluje každú schopnosť; PR s funkciou (režim `pr`) kontroluje iba schopnosti, ktorých vygenerovaný text upravuje — pozrite si [Vygenerované súbory a odvodené základné hodnoty](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:provider-asset-provenance` | Logá/aktíva poskytovateľov obsahujú zaznamenaný pôvod                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | Konfiguračné súbory JSON sa dajú analyzovať a spĺňajú pravidlá lintovania repozitára                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `typecheck:core`                  | Kompilácia TypeScriptu bez chýb (upozornenia sú iba informatívne)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Áno                                          |
| `typecheck:noimplicit:core`       | Strictné `noImplicitAny` — do budúcnosti; mnohé existujúce miesta volania stále potrebujú anotácie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Informatívne** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` obmedzené na `src/app/(dashboard)/**` (#7033) — kurátorovaný zoznam povolených 27 súborov v `typecheck:core` neobsahuje žiadne dashboardové TSX a `next build` takisto nikdy nekontroluje typy (`next.config.mjs` nastavuje `ignoreBuildErrors: true`), takže regresie osamotených identifikátorov (#6625/#6909) tam CI neodhalilo. Rozdiely sa porovnávajú so zmrazenou základnou hodnotou počtov pre jednotlivé súbory a kódy TS (`config/quality/dashboard-typecheck-baseline.json`, rovnaký vzor vynucovania zastaraných hodnôt ako pri `check:known-symbols`) — brána zlyhá iba pri NOVÝCH chybách nad rámec počtu v základnej hodnote; pri oprave existujúcej chyby znížte hodnotu pomocou `--update`.                                                                                                                                                                                                                                                                                                                                       | Áno                                          |
| `check:build-typecheck`           | Kontrola typov celej produkčnej aplikácie nad `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), ktorú nepokrýva 27-súborový zoznam povolených súborov v `typecheck:core` ani brána dashboardu. Rozdiely sa porovnávajú s `config/quality/build-typecheck-baseline.json`; nový alebo zvýšený počet pre dvojicu (súbor, kód) spôsobí zlyhanie, nižší počet vás vyzve na zníženie základnej hodnoty. `--update` odmietne pokračovať, ak beh obsahuje novú alebo zvýšenú dvojicu, pokiaľ nie je zadané `--force-regressions`, a odmietne novo umlčaný súbor, pokiaľ nie je zadané `--force-nocheck`, takže rozšírenie základnej hodnoty s cieľom dosiahnuť úspešný stav a udelenie trvalého umlčania sú dve samostatné zámerné akcie. Samotný `--force` sa odmieta. Rozsah zostavenia sa tiež kontroluje na prítomnosť `@ts-nocheck` podľa `config/quality/ts-nocheck-baseline.json`, pretože súbor, ktorý ho používa, nevykazuje vôbec žiadne diagnostické hlásenia a inak by bol pre každú bránu neviditeľný. | Áno                                          |

#### Dva programy kontroly typov odpovedajú odlišne

`typecheck:core` a `check:build-typecheck` kompilujú odlišné programy s odlišnými
voľbami a ten istý súbor môže byť v jednom bez chýb a v druhom ich môže obsahovať
veľké množstvo.

`tsconfig.build.json` nastavuje `"strict": false`, takže `noImplicitAny` je vypnuté.
Konfigurácia core kompiluje kurátorovaný zoznam 27 povolených súborov s prísnejšími
voľbami a sleduje graf importov každého záznamu, takže súbory, ktoré sa v programe
zostavenia nikdy neobjavia, sa tam napriek tomu kontrolujú.

Dôsledok je dôležitý pri posudzovaní, či je súbor typovaný: **nulový počet diagnostických
hlásení pod `check:build-typecheck` neznamená nulový počet chýb**. Odstránenie
`@ts-nocheck` z 26 súborov ukázalo, že 23 z nich je v programe zostavenia bez chýb;
šestnásť z nich však v prísnejšom programe odhalilo približne 120 chýb implicitného typu
any. Pred označením súboru za bezchybný skontrolujte oba programy.

### Úloha: `quality-gate`

Spúšťa sa po `lint` (číta správu ESLint z úlohy lint), paralelne s časťami jednotkových testov a
`test-coverage`: na coverage nečaká. Pri zlyhaní blokuje zlúčenie.

| Skript                       | Overenie                                                                                                                                                                                         | Blokovanie                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `quality:collect`            | Vytvorí `quality-metrics.json` (počty upozornení/chýb ESLintu zo zostavy úlohy lint, pokrytie OpenAPI a i18n UI; v tejto úlohe sa nevytvára žiadna zostava pokrytia)                             | Áno (predchádza ratchetu) |
| `quality:ratchet`            | Žiadna metrika v `quality-baseline.json` okrem `coverage.*` sa nezhoršila (`--allow-missing --except coverage.`; počet upozornení ESLintu ≤ baseline)                                            | Áno                       |
| `check:duplication`          | Duplicitnosť kódu (jscpd@4) neprekračuje baseline v `quality-baseline.json`                                                                                                                      | Áno                       |
| `check:complexity`           | Cyklická komplexita na úrovni súborov neprekračuje limit (jadrové pravidlo ESLint `complexity` + `max-lines-per-function`)                                                                       | Áno                       |
| `check:cognitive-complexity` | Ratchet kognitívnej komplexity (`eslint-plugin-sonarjs`) — samostatný priechod ESLintom; CI spúšťa oba zlúčené ako jediný krok `check:complexity-ratchets`                                       | Áno                       |
| `check:dead-code`            | Ratchet nepoužitých exportov/súborov (knip) sa v porovnaní s baseline nezhoršuje                                                                                                                 | Áno                       |
| `check:compression-budget`   | Rozpočet benchmarku kompresie — minimálne úspory tokenov pre jednotlivé enginy sa nesmú zhoršiť                                                                                                  | Áno                       |
| `check:type-coverage`        | Ratchet percentuálneho typovania (`type-coverage`) sa nezhoršuje; do veľkej miery zahŕňa `typecheck:noimplicit:core`                                                                             | Áno                       |
| `check:codeql-ratchet`       | Počet otvorených upozornení CodeQL sa nezhoršuje (číta sa cez `gh api`; bez tokenu sa korektne preskočí) — periodicita obnovovania a manuálne spustenie: pozrite si časť „Ratchet CodeQL“ nižšie | Áno                       |
| `check:type-scale-ratchet`   | Typografická škála Kitu: veľkosti pod 12 px a `font-bold` iba v `src/` sa môžu len zmenšovať (`typeScaleSubFloorSizes`, `typeScaleFontBold`); tiež v pre-commit hooku                            | Áno                       |

#### Ratchet pokrytia sa spúšťa v `test-coverage`

Metriky `coverage.*` zo súboru `quality-baseline.json` sa v `quality-gate` nevyhodnocujú. Úloha
`test-coverage` („Pokrytie“) ich vyhodnocuje sama, hneď po kroku, ktorý zostaví zlúčenú
zostavu (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ponechá metriky, ktorých názov sa začína danou predponou, a `--except <prefix>`
  ponechá všetky ostatné metriky (`scripts/quality/lib/metric-filter.mjs`). S `--only coverage.`
  kolektor načíta súhrn pokrytia a nič iné: žiadny prechod cez ESLint ani lintový artefakt, takže
  `test-coverage` nezávisí od `lint`.
- Spustenie v `test-coverage` je prísne: nemá `--allow-missing`, takže metrika `coverage.*` z
  baseline, ktorú zostava neobsahuje, spôsobí zlyhanie úlohy. Filter, ktorý nevyberie žiadnu
  metriku baseline (preklep v predpone), skončí s kódom 2 namiesto úspešného prechodu s nulovým
  počtom metrík.
- Každá metrika baseline sa vyhodnocuje presne v jednej z dvoch úloh;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` načíta baseline a `ci.yml` a
  zlyhá, keď sa tieto dva výrezy prekrývajú alebo keď niektorú metriku vynechajú.

Prečo je to rozdelené: `quality-gate` predtým čakalo na `test-coverage` len preto, aby načítalo
súhrn pokrytia, čím sa celá úloha dostala na koniec kritickej cesty CI, a jej `--allow-missing`
zmenilo chýbajúcu zostavu pokrytia na preskočený ratchet pokrytia. Deterministické ratchety sa
teraz spúšťajú bez ohľadu na to, čo sa stane v jednotkových shardoch alebo v úlohe pokrytia.
Regresia pokrytia spôsobí zlyhanie úlohy `test-coverage` (kontrola „Pokrytie“), nie už úlohy
„Ratchet kvality“.

#### Pokrytie jednotiek: zlúčené podľa shardov

Každý shard `test-unit` zloží vlastné nespracované pokrytie V8 a `test-coverage` zloží 16
výsledkov do zostavy, ktorá rozhoduje. Pri každej udalosti (pull request, push, kandidát
omni-queue, `merge_group`, dispatch):

- každý shard spustí sadu s nespracovaným pokrytím V8, uzavrie ho (`prepare-v8-coverage.mjs pack`),
  zloží uzavretý artefakt do jedného čiastočného agregátu (`prepare-v8-coverage.mjs merge-shard`,
  s prijatím, overením a zložením, ktoré používa `prepare`) a nahrá ho ako
  `coverage-partial-<attempt>-<shard>`. Čiastočný agregát obsahuje uzavretý nespracovaný manifest,
  z ktorého bol vytvorený (`pack-manifest.json`, bajt po bajte). Úspešný shard nenahrá nič
  iné; neúspešný shard stále nahrá svoje nespracované súbory ako
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vyberie producenta každého shardu pomocou `select-v8-coverage.mjs <receipt> 16
partial` (posledný pokus daného shardu, úspešný, s dokončenými krokmi balenia, zlúčenia a
  nahrania: pravidlo, ktorým sa riadili nespracované artefakty, v rámci vlastnej politiky
  potvrdení `v8-shard-partial-provenance-v1`), stiahne týchto 16 čiastočných agregátov podľa ID
  artefaktu, zloží ich (`prepare-v8-coverage.mjs combine`) a vygeneruje zostavu c8 s prahmi a
  vyššie uvedeným ratchetom pokrytia.

Pri zlyhaní sa proces bezpečne zastaví. `combine` zastaví úlohu ešte pred spustením c8, keď chýba čiastkový artefakt, patrí k inému pokusu, spusteniu alebo kandidátovi, bol zmenený (jeho zabalený alebo surový hash), je surovým artefaktom s názvom čiastkového artefaktu, nie je jedným z tých, ktoré vybral doklad, bol zlúčený pod iným koreňom checkoutu než ostatné alebo uvádza surové vstupy, bajty či zdroje kandidáta odlišné od zapečateného manifestu, ktorý obsahuje. `prepare` a `merge-shard` odmietnu čiastkový artefakt pod názvom surového artefaktu a každý očakávaný shard musí priniesť instrumentované pokrytie. Kontrola voči zapečatenému manifestu je deklaratívna: dokazuje, že čiastkový artefakt a manifest, ktorý obsahuje, sa zhodujú, nie že čiastkový artefakt bol vytvorený z týchto surových súborov, takže sfalšovaný čiastkový artefakt znovu zapečatený so zhodným manifestom prejde, rovnako ako predtým prešiel sfalšovaný surový artefakt. `tests/unit/build/v8-shard-partials.test.mjs` a
`tests/unit/build/v8-partial-selection.test.mjs` pevne overujú odmietnutia;
`tests/unit/build/ci-coverage-per-shard.test.mjs` pevne overuje pracovný postup a spúšťa jeho kroky od začiatku do konca.

Namerané pri skutočných spusteniach (46251359087 a 46277472990): čiastkový artefakt má 25–29 MB, zatiaľ čo surový artefakt shardu mal 2.6–2.8 GB. Shard beží o 40–70 s dlhšie: `merge-shard` trvá
55–90 s a nahratie surových údajov, ktoré nahrádza, trvalo 15–26 s. Najpomalší shard nameraný so zlúčením vo vnútri trval 27.8 minúty, približne o 7 menej než limit `test-unit` na úrovni 35 (pri každej udalosti). Krok zlúčenia má dva časové limity, takže zavesené zlúčenie zlyhá v kroku a shard si stále ponechá svoje surové súbory: príkaz sa spúšťa pod `timeout --kill-after=30s 300` v shelli úlohy a 6-minútový `timeout-minutes` kroku zostáva poistkou agenta runnera. Samotný limit agenta sa nespustil, keď sa shard 3 kandidáta b156 zavesil (úloha 142010779551, zrušená po dosiahnutí limitu úlohy o 30 minút neskôr). Jeho halda má 2048 MB na každý izolát V8: hlavné vlákno a najviac 4 overovacie vlákna zostávajú v rámci 16 GB runnera, pričom 8192 MB pre každý z nich by umožnilo 40 GB. Čas sa vracia v `test-coverage`: už nesťahuje surové artefakty
(126–259 s; 211 MB čiastkových artefaktov namiesto 21.8 GB), už najprv neuvoľňuje disk runnera (52–147 s;
hostovaný runner mal pred spustením tohto kroku 87 GB voľného miesta) a už nespúšťa skladanie surových údajov, pri ktorom zlúčenie + report + brána trvali 711–764 s; `combine` trvalo 26–29 s.

**Jedna zmena v číslach.** Skladanie po shardoch sa zhoduje s úplným skladaním všetkých surových vstupov v počte vykonaní pri každom posune každej funkcie (v tomto spustení sa porovnalo 87,079 funkcií a žiadna nemala odlišný počet), a rovnako aj pri príkazoch, riadkoch a funkciách, ktoré boli identické. Nezhoduje sa však v tom, ako sú vnorené susedné rozsahy: knižnica zlúčenia v každom kroku spája susedné rozsahy s rovnakým počtom, takže vnorenie závisí od poradia, v ktorom sa vzorky stretnú, a c8 počíta jednu vetvu na rozsah. V tomto spustení skladanie po shardoch napočítalo o 1,360 viac pokrytých vetiev a o 1,359 viac vetiev celkovo: 84.86% sa zmenilo na 84.93% (+0.07 bodu). Ide o jednorazový posun metódy, nie o šum: zmena poradia rovnakých vstupov úplného skladania zmenila počet vetiev najviac o 5 z 10,838 na vzorke 159 surových súborov. Prah pokrytia sa tým neposúva:
`coverage.branches` (základ 65.08, smer nahor) zlyhá iba pri poklese a `--require-tighten` je informatívne, zatiaľ čo `_policy.requireTighten` je `false` (fáza rýchlosti). Základ sa znovu meria pri vydaní, nikdy nie touto zmenou.

**Ako sa o prepnutí rozhodlo.** Až do prepnutia sa skladanie po shardoch spúšťalo v režime shadow pri pull requestoch popri úplnom skladaní a `scripts/ci/compare-v8-coverage-shadow.mjs` ich porovnával (artefakt `coverage-shadow-compare`, uchovávaný 14 dní). Jeho podmienka `acceptable` tiež vyžadovala, aby celkové počty vetiev zostali v rámci nameraného šumu spôsobeného poradím (0.05% referencie), ktorý vyššie uvedený rozdiel vo vnorení zo svojej podstaty prekračuje, takže kritériom prepnutia je `equivalent`: rovnaké vstupy, skripty, funkcie a zdrojové mapy, rovnaký počet pri každom posune a identické príkazy, riadky a funkcie. Úplné skladanie
(`prepare`, ktoré `select-v8-coverage.mjs` stále obsluhuje, keď nie je uvedený žiadny druh) a porovnanie zostávajú k dispozícii na lokálne použitie: zložte rovnaké zapečatené surové artefakty oboma spôsobmi a porovnajte ich.

**Známy limit.** Čiastkový artefakt neobsahuje dôkazy o transformáciách, takže `combine` nemôže premietnuť rozloženie jedného shardu zdroja na iný: vopred odmietne čiastkové artefakty zlúčené pod odlišnými koreňmi checkoutu (`partial-checkout-roots-differ`). Hostované runnery vykonávajú checkout pod jednou cestou, takže shard y tam nemajú odlišné cesty. Premenná repozitára, ktorá posiela testovacie shardy pull requestu na self-hosted sloty (vypnutá od 2026-10-28), ich spúšťa pod odlišnými cestami: po zapnutí zlyhá úloha Coverage každého takéhoto pull requestu s týmto odmietnutím, kým čiastkové artefakty nezačnú obsahovať tieto dôkazy (`docs/ops/RUNNER_BOX.md`).

Je známy jeden prípad, ktorý mení počty vykonaní: vzorka na úrovni funkcie (bez podrobností blokov), ktorá obsahuje počet. V8 uvádza funkcie bez podrobností blokov iba vtedy, keď sa nikdy nespustili, a v 171 tisícoch skutočných vzoriek funkcií sa neobjavila žiadna s počtom; inkrementálne zlúčenie by zachovalo počet prvých dvoch takýchto vzoriek, takže výsledok by závisel od toho, ktoré vzorky sa stretnú ako prvé.

### Úloha: `quality-extended`

Zmiešaná úloha bez `continue-on-error` na úrovni úlohy: krok, ktorý odovzdá `--ratchet`, zlyhá pri meranej regresii oproti `quality-baseline.json`. Iba `check:circular-deps` a krok inštalácie skenera sú informatívne (`continue-on-error: true` na úrovni kroku). Externé skenery sa inštalujú prostredníctvom `gh release download`; `check:secrets` sa sám preskočí (exit 0), keď gitleaks chýba, zatiaľ čo `check:vuln-ratchet`, `check:workflows` a `check:openapi-breaking` pri chýbajúcom meraní zlyhajú bezpečne.

| Skript                   | Overenie                                                                                                                                                                                                                              | Blokovanie                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `check:circular-deps`    | Žiadne kruhové závislosti (dpdm)                                                                                                                                                                                                      | **Informatívne**                                   |
| `check:bundle-size`      | Veľkosť balíka neprekračuje limit; nevymerateľná veľkosť tiež spôsobí zlyhanie                                                                                                                                                        | **Blokovanie s --ratchet**                         |
| `check:secrets`          | Skenovanie tajomstiev (gitleaks) — preskočí sa, ak binárny súbor chýba                                                                                                                                                                | **Blokovanie s --ratchet**                         |
| `check:vuln-ratchet`     | Zraniteľnosti závislostí (osv-scanner sa nezhoršujú — `--ratchet` zlyhá so stavom INCOMPLETE (kód ukončenia 2), ak nebolo vykonané meranie                                                                                            | **Blokovanie s --ratchet**                         |
| `check:workflows`        | Lintovanie workflowov (actionlint + zizmor); chýbajúce/nefunkčné skenery, neplatné reporty alebo chýbajúca ratchetová základňa spôsobia stav INCOMPLETE. Platné nálezy sa riadia vybranou prísnou/informatívnou/ratchetovou politikou | Vyžaduje sa vykonanie; ratchet zizmor blokuje v CI |
| `check:openapi-breaking` | Verejný kontrakt API voči pripnutým commitom udalostí (základňa zlúčenia PR, predchádzajúci stav pri push, základňa merge-group; pri plánovanom/manuálnom checkout-e prvý rodič); povinné meranie pri zlyhaní uzavrie kontrolu        | **Blokovanie s --ratchet**                         |

### Job: `docs-sync-strict`

Spúšťa sa pri zmenách dokumentácie alebo kódu v prijatých PR do `main` alebo `release/**`. Pri zlyhaní blokuje zlúčenie.
Job `docs-gates` v `quality.yml` tiež spúšťa `check:docs-all` pre tieto zmeny.

| Skript                         | Overenie                                                                                                                                                                                          | Blokovanie                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | Meta-kontrola, ktorá postupne spúšťa 6 nasledujúcich podkontrol                                                                                                                                   | Áno                       |
| ↳ `check:docs-sync`            | Konzistentnosť verzií CHANGELOG a OpenAPI, prísne zrkadlá `llm.txt`, ak PR upravuje koreňový súbor, a úplné kontroly zrkadiel v režime vydania                                                    | Áno                       |
| ↳ `check:docs-counts`          | Počty v texte (počet poskytovateľov, počet migrácií atď.). Dva režimy: `pr` vo feature PR, `release` inde — pozri „Odvodené hodnoty“ nižšie                                                       | Áno                       |
| ↳ `check:env-doc-sync`         | Každá premenná prostredia v `.env.example` je zdokumentovaná v tabuľke dokumentácie a naopak                                                                                                      | Áno                       |
| ↳ `check:deprecated-versions`  | Označuje verzie explicitne pripísané projektu OmniRoute (3.6.x a staršie). Ignoruje dátumy.                                                                                                       | Iba s `--strict`          |
| ↳ `check:doc-links`            | Interné odkazy v markdownových súboroch dokumentácie odkazujú na skutočné súbory (`[text]`/`(path)` forma)                                                                                        | Áno                       |
| ↳ `check:fabricated-docs`      | Cesty, premenné prostredia, príkazy CLI, názvy hookov a cesty k súborom citované v dokumentácii existujú v kódovej základni. Prísna kontrola pomocou `--strict`; bez príznaku zlyhanie neblokuje. | Áno (cez `--strict` v CI) |
| `check:cli-i18n`               | Kľúče CLI `t()` existujú v `bin/cli/locales/en.json` (v oboch režimoch); zhoda pt-BR / zh-CN / zh-TW s `en.json` iba v režime vydania                                                             | Áno                       |
| `check:openapi-coverage`       | Špecifikácia OpenAPI pokrýva aspoň ratchetovaný limit skutočných trás                                                                                                                             | Áno                       |
| `check:openapi-security-tiers` | Anotácie úrovní zabezpečenia v `openapi.yaml` sú konzistentné s klasifikáciami v `routeGuard.ts`                                                                                                  | **Informatívne**          |
| `check:openapi-routes`         | Každá cesta v `openapi.yaml` odkazuje na skutočný `route.ts` (ochrana pred halucináciami)                                                                                                         | Áno                       |
| `check:docs-symbols`           | Každý odkaz `/api/...` v `docs/**/*.md` odkazuje na skutočný `route.ts` (ochrana pred halucináciami)                                                                                              | Áno                       |
| `i18n translation drift`       | Zrkadlá `docs/i18n/**` oproti `.i18n-state.json` — v PR informatívne (zrkadlá sa obnovujú v rámci prekladovej vlny), prísne pri push a nočnom spustení                                            | **Informatívne** v PR     |

#### Prekladové zrkadlá sú odvodené súbory (režim PR oproti režimu vydania)

Prekladateľská vlna (`docs/i18n-*` / `chore/i18n-*`, vrátane plánovaného
`i18n-mirror-refresh.yml`) a obnovenie vydania prepisujú preložené zrkadlá a `.i18n-state.json`.
PR s funkciami, ktoré menia koreňový súbor `llm.txt`, zároveň odovzdávajú aj jeho mechanické kópie. Brány zrkadiel
určujú svoj režim prostredníctvom `scripts/check/lib/gateMode.mjs` v tomto poradí: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, potom udalosť Actions. Lokálne spustenia predvolene používajú `release`.

- `check:docs-sync` spúšťa každú kontrolu v režime release. Režim PR kontroluje verzie v package.json/OpenAPI,
  nadpisy koreňového súboru CHANGELOG a nahradenú dokumentáciu. Vetva HEAD deklarovaná ako prekladateľ
  v `config/quality/derived-paths/*.json` spúšťa obe kontroly zrkadiel striktne. PR, ktorý upravuje
  `llm.txt` alebo jeho kópie, spúšťa striktnú kontrolu `llm.txt` a PR, ktorý upravuje preložené zrkadlá CHANGELOG,
  spúšťa striktnú kontrolu CHANGELOG. Obe úlohy dokumentácie používajú ako základ rozdielu prvého rodiča
  zlučovacieho commitu PR v Actions. Keď PR mení koreňový súbor `llm.txt`, spustite
  `node scripts/i18n/sync-llm-mirrors.mjs` a jeho výstup odovzdajte spolu so zmenou koreňového súboru. Pri ostatných
  PR kontrola konzistencie toleruje zdedený nesúlad `llm.txt`, ak existuje každé zrkadlo,
  zachováva svoj oddeľovač `---` a obsahuje buď telo koreňového súboru, alebo telo zdieľané väčšinou zrkadiel.
- `check:pr-derived-paths` povoľuje tieto mechanické kópie spolu so zmenou koreňového súboru `llm.txt`, ak
  odovzdané kópie zodpovedajú výstupu kopírovača zo základných verzií vrátane hlavičiek ich lokalít.
  Ostatné preklady sa riadia existujúcimi pravidlami odvodených skupín.
- Hook pre commit spúšťa `check-docs-sync.mjs --mode=pr`, pretože obyčajné lokálne spustenie predvolene používa
  režim release, v ktorom by zastarané zrkadlo zdedené zo základu zablokovalo každý ďalší commit,
  kým sa nespustí prekladateľská vlna. Rovnaké pravidlo platí pre každú bránu zohľadňujúcu režim spúšťanú hookom Husky,
  pričom hook odovzdáva `--mode=pr` a spustenia v režime release poskytujú striktné vyhodnotenie.
- Jednotkové testy obsahu zrkadiel (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — režim release overuje každú lokalitu. Režim PR overuje iba zrkadlá, ktoré sú
  podľa `.i18n-state.json` aktuálne voči anglickému zdroju (hash celého súboru alebo zaznamenaný
  hash sekcie, ktorú test pripína), a zastarané zrkadlá preskakuje s uvedením dôvodu. Kontroly pôvodu
  `target_hash` sa spúšťajú pre každú lokalitu v oboch režimoch. Aktuálnosť sa určuje podľa jednotlivých sekcií `## `;
  jednotka `run-translation.mjs` počíta hashe; dlhá sekcia (inventár brán v tomto súbore tvorí
  približne polovicu jeho obsahu) znamená, že každá jej úprava spôsobí zastaranie príslušných zrkadiel
  a ich tvrdenia v režime PR sa preskočia až do ďalšej vlny. Kotva, ktorú anglický zdroj už neobsahuje,
  sa porovnáva s celým súborom.
- `i18n translation drift` — na PR je informatívna, pri pushi, v nočných zostaveniach a pri vydaní je striktná,
  takže zastarané zrkadlo sa nemôže dostať do vydania.

`scripts/i18n/sync-llm-mirrors.mjs` (exportovaný aj ako `syncLlmMirrors()`, s voľbou `--dry-run`)
prepíše zrkadlá `llm.txt` v PR, ktorý mení ich zdroj. Obnovenie vydania, prekladateľská vlna aj plánované
`i18n-mirror-refresh.yml` ho tiež spúšťajú. Plánované obnovenie zisťuje zdedený nesúlad pomocou skúšobného spustenia
a synchronizuje kópie pred `check:docs-all`.

Dvanásť SVG súborov README v `docs/diagrams/` sa generuje (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ich všetky znova vygeneruje). Každý má jednotkový test porovnania bajtov
(`tests/unit/docs/readme-*-svg.test.ts`, úloha `test-unit`), ktorý v režime release zlyhá, keď je
odovzdaný súbor zastaraný; v PR `check:generated-artifacts` posudzuje SVG upravené v PR a nesúlad v základe
prenecháva obnoveniu vydania (pozri [Generované súbory a odvodené základy zapisované pri vydaní](#generated-files-and-derived-baselines-written-at-release)) — a `check:docs-counts` číta kanonické čísla z ich uzlov `<text>` — preto krok obrysovania ponecháva každý obrysovaný reťazec v súbore ako neviditeľný `<text>`. Kontrola kanonických čísel SVG číta súbory uvedené v
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, ako aj `public/images/tier-flow-dark.svg` a `tier-flow-light.svg`;
tvrdenia free-forever, catalog-entry, recurring-pool a scoring-factors tiež čítajú
`promise-pillars.svg`, `free-tier-budget.svg` a `strategies-grid.svg`. Počty, ktoré tieto
generátory vykresľujú (celkový počet poskytovateľov, nástroje MCP, stratégie smerovania, poskytovatelia free-forever, …),
pochádzajú zo snímky faktov `docs/reference/derived-facts.json` prostredníctvom `scripts/docs/readmeFacts.mjs`,
nie z literálov, takže opätovné vygenerovanie diagramu na ľubovoľnej vetve reprodukuje odovzdaný súbor.
`free-tier-budget.svg` vykresľuje svoje riadky z rovnakej snímky (`code.freeTierBudget`, súhrn katalógu,
ktorý zaznamená sonda faktov), takže zmena `FREE_MODEL_BUDGETS` sa pri nasledujúcom obnovení dostane
na kartu namiesto toho, aby CI zlyhalo.

### Odvodené hodnoty: režimy brán `pr` a `release`

PR s funkciou nikdy nezapisuje hodnotu, ktorá závisí od stavu svojho základu: počty poskytovateľov,
migrácií, nástrojov MCP a stratégií, čísla SVG README ani snímku faktov. Jeden krok ich všetky
prepočíta, `npm run release:refresh-derived`, ktorý spúšťa vydanie a nočný PR s obnovením odvodených hodnôt.
**Medzi vydaniami je základ zámerne pozadu za živým kódom**, a brána alebo test, ktorý by porovnával strom so živým kódom,
by bol po pridaní poskytovateľa susedným PR červený pri každom ďalšom PR. Brány, ktoré posudzujú odvodené hodnoty,
preto bežia v jednom z dvoch režimov určených pomocou `scripts/check/lib/gateMode.mjs` (vyhráva prvá zhoda):

1. `--mode=pr|release` na príkazovom riadku;
2. premenná prostredia `OMNIROUTE_GATE_MODE` (`pr` alebo `release`);
3. automaticky podľa udalosti GitHub Actions: `pull_request`, ktorého head nie je `release/v*`,
   `merge_group` alebo push do `omni-queue/**` → `pr`; všetko ostatné (push, schedule,
   dispatch, release PR `release/v* → main`, akékoľvek lokálne spustenie) → `release`.

Čo `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) zlyhá v jednotlivých režimoch:

| Režim     | Zlyhania                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Vyžaduje aktuálne fakty |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `release` | Každá kontrola, striktná rovnosť s faktami zhromaždenými zo stromu (správanie, ktoré brána vždy mala): zastaraný počet, verzia, dolná hranica pokrytia alebo číslo v SVG je STRICT odchýlka                                                                                                                                                                                                                                                                     | Áno                     |
| `pr`      | Iba to, čo zmena vykonala, porovnané so základom PR pomocou rovnakých extraktorov deklarácií: (1) spravovaná hodnota, ktorá v základe pre danú kontrolu a súbor neexistovala („PR upravil spravované číslo — obnovte riadok na text zo základu“); (2) povinná deklarácia, ktorú základ obsahoval a head odstránil. Invarianty obsahu, ktoré nevyžadujú fakty, sa spúšťajú rovnako ako v režime release; kontroly určené iba pre release sú uvedené a preskočené | Nie                     |

Súbory s pokynmi pre agentov neobsahujú vôbec žiadne odvodené počty: `AGENTS.md`, `llm.txt` (a jeho
kópie `docs/i18n/*/llm.txt`), vetva bs `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` a každý súbor `skills/*/SKILL.md`
odkazujú na zdroj (napríklad `ROUTING_STRATEGY_VALUES` v `src/shared/constants/routingStrategies.ts`)
a namiesto toho na `npm run facts`. Invariant „Žiadne odvodené počty (súbor s pokynmi pre agenta …)“
zlyhá pri počte (poskytovatelia, migrácie, nástroje a rozsahy MCP, stratégie smerovania, faktory
hodnotenia, balíky režimov) v oboch režimoch, takže obnovenie release nikdy nemusí prepisovať súbor s pokynmi.

V režime `pr` môžu vetvy zapisovateľov upravovať spravované hodnoty: `chore/derived-*` (nočné PR
na obnovenie), `release/v*` a prekladové vlny `docs/i18n-*` a `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Dávky vo fronte (`merge_group`, koncepty Mergify,
`omni-queue/**`) sa neposudzujú znova: predstavujú súčet PR, ktoré brána už posúdila jednotlivo.

Návratové kódy: `0` čisté · `1` STRICT odchýlka (alebo mäkká odchýlka s `--strict`) alebo porušenie
spravovanej hodnoty · `2` infraštruktúra — fakty kódu sa nepodarilo zhromaždiť (sonda tsx zlyhala
alebo vypršal jej časový limit; časový limit je `OMNIROUTE_FACTS_TIMEOUT_MS`, predvolene 600000 ms)
alebo sa v CI nepodarilo vyriešiť základ rozdielu PR. Návratový kód 2 nikdy neznamená odchýlku
v dokumentácii: znova spustite úlohu alebo opravte prostredie.

Kde sa jednotlivé režimy spúšťajú:

| Kde                                                                                                        | Režim                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, krok „Docs accuracy“ v `quality.yml`                         | `pr` (automaticky); job odovzdá základ ako `BASE_SHA` a vykoná checkout s `fetch-depth: 2`                                                                                                           |
| `merge_group`, kandidáti `omni-queue/**`, úplný zoznam kontrol merge trainu                                | `pr`                                                                                                                                                                                                 |
| Release PR (`release/v* → main`), pushnutia, plánované a manuálne spustenia                                | `release`                                                                                                                                                                                            |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                               | Položky HARD sa spúšťajú s `OMNIROUTE_GATE_MODE=pr` („rozbil základ?“); položka DRIFT `derived-refresh` spúšťa `npm run release:refresh-derived -- --check` (prísny pohľad, nikdy neotvorí base-red) |
| Release (`/generate-release`, fázy 0a a 1; zapojenie skillu je samostatná zmena schválená vlastníkom)      | `npm run release:refresh-derived` zapisuje odvodené súbory; vlastné kontroly release PR sa potom spúšťajú v režime `release`                                                                         |
| `nightly-derived-refresh.yml` (denne, najvyššia hodnota `release/vX.Y.Z`, preskočené počas release-freeze) | `npm run release:refresh-derived -- --profile=nightly`; pri rozdiele ponechá OTVORENÝ JEDEN PR z `chore/derived-refresh`; nikdy ho nemerguje                                                         |

Príkazy, ktoré to zabezpečujú:

- `npm run facts` vypíše každé odvodené číslo ako JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` vypíše jednu hodnotu, `--snapshot` načíta odovzdaný snapshot namiesto
  živého stromu. Pri nemožnosti zhromaždiť fakty sa ukončí s kódom 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) prepočíta odvodené
  súbory v jednom priechode, v tomto poradí (identifikátory krokov pre `--only=`):
  `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (plán prepísania z kontroly počtov aplikovaný na dokumentáciu a následne prenesený do jej
  zrkadiel v `docs/i18n/`), `readme-diagrams`, `skills` (generovaný `SKILL.md`),
  `e2e-timings` (preskočené, kým strom nebude obsahovať `syncE2eTimings`), `ui-keys` (odstráni
  kľúče odstránené z `en.json` a pomocou `--rewritten-since=<ref>` — predvolene `origin/main` —
  znova zaradí anglické hodnoty prepísané od posledného vydania; hodnoty sa preložia v tom
  istom priechode backendom nakonfigurovaným v prostredí alebo v `.env`
  (`OMNIROUTE_TRANSLATION_*`, čítajú sa iba tieto kľúče), prípadne enginom Google. Bez backendu
  nikdy nezapisuje značky `__MISSING__`: release profil zlyhá, nightly kľúče preskočí a
  `--allow-untranslated` ich zapíše zámerne), `llm-mirrors` a `verify-generated` (po zápise
  musia v režime release prejsť `check:generated-artifacts` a `check:agent-skills-sync`;
  preskočené pri `--check` a v prípade, že ich `--only` vynechá; pri zlyhaní sa ukončí
  s kódom 2). Krok `changelog` je voliteľný (`--with-changelog`, iba release profil).
  `--profile=nightly` nikdy nemení nárok na verziu. S `-- --check` sa nič nezapisuje a príkaz
  sa ukončí s kódom 1, keď by sa zmenil niektorý súbor alebo keď si spravovaná hodnota vyžaduje
  manuálnu úpravu (uvedie oboje); pri zlyhaní infraštruktúry sa ukončí s kódom 2.
  `--json` vypíše výsledok ako JSON. Krok `docker-pulls` sčíta počty stiahnutí
  `diegosouzapw/omniroute` a `cheaperinference/omniroute` na Docker Hub a zapíše
  naformátovaný odznak do `docs/badges/docker-pulls.json`. Krok sa pri `--check` preskočí
  a obnovovanie pokračuje s existujúcim súborom odznaku bez zmien, ak požiadavka na Docker Hub
  zlyhá.
- `docs/reference/derived-facts.json` je snapshot faktov použitých pri poslednom obnovení.
  Zapisuje ho iba obnovenie. Generátory SVG v README ho čítajú a jednotkové testy v čase PR
  porovnávajú odovzdanú dokumentáciu a vygenerované súbory s ním — nikdy so živým kódom.
  Jediné živé porovnanie v sade je „obnovenie release uzatvára cyklus“ v
  `tests/unit/check-docs-counts-sync.test.ts`: pri živých faktoch plán prepísania obnovenia
  aplikovaný v pamäti nezanechá žiadny STRICT posun, ktorý by neoznámil, a nové plánovanie
  nič nemení.

Lokálne zopakovanie (lokálne spustenie predvolene používa `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez rozlíšiteľného základu (bez `BASE_SHA`/`BASE_REF`, bez lokálneho `origin/release/v<version>`)
lokálne spustenie v režime `pr` vypíše upozornenie a preskočí rozdiel namiesto zlyhania.

### Úloha: `i18n-ui-coverage`

| Skript                             | Overenie                                                                                                                                                                                                              | Blokovanie              |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (vložený) | Pokrytie kľúčov UI i18n je ≥ 65 %                                                                                                                                                                                     | Áno (oba režimy)        |
| `check:ui-icu`                     | Každá správa každého katalógu UI sa skompiluje pomocou `IntlMessageFormat`                                                                                                                                            | Áno (oba režimy)        |
| `check-ui-value-drift` (vložený)   | Prepísaná anglická **hodnota** nezanechá zastaraný preklad                                                                                                                                                            | Áno (iba režim release) |
| `check-new-key-coverage` (vložený) | **Nový** anglický kľúč je preložený v každom locale — značka `__MISSING__:` je odmietnutá                                                                                                                             | Áno (iba režim release) |
| `check-key-completeness` (vložený) | Každý katalóg UI (a pri použití `--catalog=cli` každý katalóg CLI) obsahuje presne množinu kľúčov svojho `en.json`; v režime `pr` sa každý katalóg, ktorý PR zmenil, porovnáva so sebou na merge base                 | Áno (oba režimy)        |
| `check-translation-ratio`          | Pomer skutočných prekladov podľa locale (identické s angličtinou / zástupný symbol / chýbajúce položky mimo zoznamu povolených) nesmie prekročiť hodnotu `config/quality/i18n-translation-baseline.json` + toleranciu | Áno (iba režim release) |

Vyžaduje `fetch-depth: 0` — kontrola rozdielov hodnôt porovnáva `en.json` s merge base.

**Dva režimy (od 2026-11-13).** Feature PR pridáva alebo prepisuje kľúče v `en.json` (a
`bin/cli/locales/en.json`) a neupravuje žiadne iné locale; `check:pr-derived-paths` (job
`pr-test-policy`, rodina `config/quality/derived-paths/translation.json`) zlyhá pri feature PR,
ktoré to poruší. Ostatné locale sa dopĺňajú raz za release pomocou `release:refresh-derived`, ktorý
volá `syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (pridá chýbajúce kľúče, odstráni vypustené,
označí preklady prepísanej angličtiny pomocou `rewrittenSinceRef`, preloží), alebo pomocou
prekladovej vlny. Kontroly načítavajú režim zo súboru `scripts/check/lib/gateMode.mjs`: v režime
`pr` (feature PR, `merge_group`, `omni-queue/**`) vyššie uvedené kontroly pre režim release vypíšu
`SKIP reason=pr-mode` a skončia s kódom 0; v režime `release` (release PR, push do `main`,
`workflow_dispatch`, lokálne spustenia) sú rovnako prísne ako predtým a na release PR dostanú
kontroly zohľadňujúce rozdiely `BASE_REF=origin/main`, takže posúdia každý kľúč, ktorý cyklus
pridal alebo prepísal. Výsledok pre feature PR si môžete lokálne zobraziť pomocou
`--mode=pr`.

PR, ktoré v režime `pr` stále upravuje katalógy locale (prekladová vlna, obnovenie release,
oprava týkajúca sa iba prekladov), sa nepreskočí: `check-key-completeness` posúdi každý katalóg,
ktorý upravilo, voči rovnakému katalógu na merge base (`scripts/i18n/lib/touched-catalogs.mjs`)
a zlyhá pri kľúči, ktorý katalóg stratil, kľúči, ktorý `en.json` neobsahuje, skutočnom preklade
zmenenom na značku `__MISSING__:` alebo na anglický text, prípadne pri hodnote, ktorá už
neinterpoluje zástupné symboly/značky anglického reťazca, ktorého sa PR nedotklo. Nový katalóg
v PR musí obsahovať celú množinu kľúčov z `en.json`. Tým sa pre katalógy, ktorých sa PR dotýka,
pokrýva to, čo by kontrolovali kontroly pomeru a zhody CLI.

Jednotkové testy zhody locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) používajú rovnaké režimy prostredníctvom
`tests/_helpers/localeParityMode.ts`: v režime `pr` preskočia tvrdenia o zhode kľúčov a ponechajú
obnovenému release kontrolu zhody zástupných symbolov pri kľúčoch, ktorých angličtina sa zmenila
od merge base (každý kľúč, keď plytký checkout úlohy jednotkových testov k nemu nedokáže
pristupovať). Tento pomocný súbor je **jediný** schválený podmienený preskok podľa režimu:
`check:test-masking` počíta `.skip(` a `{ skip: true }`, ale nie vypočítanú hodnotu
`{ skip: "<reason>" }`, ktorú vracia, takže `tests/unit/locale-parity-mode.test.ts` fixuje zoznam
testov, ktoré ho smú používať — pridanie ďalšieho je úprava tohto zoznamu, ktorá podlieha kontrole.

#### `check-ui-value-drift` — kontrola zastaraných prekladov

Zachytáva jedinú regresiu i18n, ktorú ostatné kontroly nedokážu štrukturálne odhaliť: anglická
hodnota sa prepíše a preklady odvodené od _predchádzajúcej_ angličtiny zostanú nezmenené, takže
používatelia neanglických verzií naďalej čítajú sebavedomo formulovaný, no po novom nesprávny text.

Toto bolo nasadené v produkcii. `oauthModal.googleOAuthWarning` bol prepísaný pri pridaní pomocníka
na prihlasovanie cez Antigravity (#5203); **39 zo 43 locale** si ponechalo text, ktorý operátorom
hovoril, aby „skopírovali úplnú URL a vložili ju nižšie“ — tok, ktorý sa pri tomto poskytovateľovi
nedá dokončiť. Zostalo to nepovšimnuté až do #8463, pretože:

- `sync-ui-keys` dopĺňa iba kľúče, ktoré **chýbajú**, nikdy nie tie, ktoré sú **zastarané**;
- `check-ui-keys-coverage` počíta prítomnosť kľúča, takže zastaraný preklad sa započíta ako pokrytý;
- `check-translation-drift` sleduje dokumentačné zrkadlá `docs/i18n/<locale>/**.md` —
  nikdy nečíta `src/i18n/messages/*.json`. Spúšťa sa v jobe `docs-sync-strict`: na PR je
  informatívna, pri pushi a v nočných behoch prísna; prekladová vlna obnovuje zrkadlá, nie
  feature PR.

**Zohľadňuje rozdiely, nie základnú referenciu.** Porovnáva `en.json` na merge base s
pracovným stromom; pre každý kľúč, ktorého anglická hodnota sa zmenila, je každý preklad
lokality, ktorý zostal nedotknutý, zastaraný. Tým sa zámerne **zmrazuje existujúci dlh** —
rozdiel nedokáže odhaliť, z ktorej starej angličtiny vychádzal dlhodobo existujúci preklad,
takže kontrola posudzuje iba to, čo sa dotýka aktuálnej zmeny. Alternatíva (hash baseline
pre každý kľúč) by stála približne 600 KB veľký generovaný súbor, čo je 3× viac než
najväčší existujúci baseline, a menil by sa pri každom i18n PR.

Možno to splniť dvoma spôsobmi:

1. aktualizovať dotknuté preklady, alebo
2. nastaviť ich na `__MISSING__:<new english>` — runtime potom zobrazí opravenú angličtinu
   (`src/i18n/request.ts::deepMergeFallback`, #7258) a kľúč zaradí do frontu na preklad.

Ak sa zmenil **význam** reťazca, uprednostnite **premenovanie kľúča**: nový kľúč nemôže
zdediť zastaraný preklad. Takýto postup použil #8463.

```bash
npm run i18n:check-value-drift          # strict (čo spúšťa CI)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Ukončí sa s kódom 0 a `SKIP reason=base-unresolved`, keď nie je možné prečítať základný
katalóg (plytký klon bez základnej referencie), rovnako ako `check-openapi-breaking`.
Iba v režime release: feature PR prepíše angličtinu a tým skončí; obnovenie pri release
označí preklady, ktoré po ňom zostali
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, rovnaké
`findStaleTranslations`).

### Úloha: `i18n`

Úplná validačná matica i18n (jedna úloha pre každú lokalitu). Celá úloha má iba
informatívny charakter.

| Skript                          | Overuje                             | Blokovanie                                                  |
| ------------------------------- | ----------------------------------- | ----------------------------------------------------------- |
| `validate_translation.py quick` | Úplnosť prekladu pre každú lokalitu | **Informatívne** (`continue-on-error: true` pre celú úlohu) |

### Úloha: `pr-test-policy`

Spúšťa sa iba pri pull requestoch.

| Skript                 | Overuje                                                                                                                                      | Blokovanie |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PR, ktoré menia produkčný kód v `src/`, `open-sse/`, `electron/` alebo `bin/`, musia obsahovať alebo aktualizovať testy (prísne pravidlo #8) | Áno        |
| `check:test-masking`   | Zmenené testovacie súbory neznižujú celkový počet assertov ani nepridávajú tautológie `assert.ok(true)`                                      | Áno        |
| `check:pr-evidence`    | Telo PR uvádza dôkazy z testov/VPS pre danú zmenu (mechanizuje prísne pravidlo #18 vyhľadávaním v texte PR — krehké, pozri Backlog)          | Áno        |

### Úloha: `test-vitest`

Spúšťa sa po `build`. Pri zlyhaní blokuje zlúčenie.

| Sada             | Overuje                                                      | Blokovanie                                                                                                           |
| ---------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 nástrojov), autoCombo, cache — runner vitest | Áno                                                                                                                  |
| `test:vitest:ui` | Testy komponentov UI — runner vitest                         | **Blokujúce** — existujúce zlyhania sú výslovne vylúčené v `vitest.config.ts`; nové zlyhania spôsobia zlyhanie úlohy |

### Úloha: `test-doc-pinned`

Spúšťa sa pri pull requeste bez kódu, ktorý mení dokumenty alebo katalógy správ
(`code != 'true'` a `docs == 'true'` alebo `i18n == 'true'`). Pri zlyhaní blokuje zlúčenie
(podmienka prijatia `pr-without-code`, ktorá zodpovedá podmienke `if` úlohy).

Takýto PR preskočí unit, Vitest a integračné úlohy, ale niektoré testy čítajú dokument
alebo katalóg ako súbor (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 28. 11. 2026 sa spúšťali iba v dávke omni-queue, kde PR
s dokumentáciou, ktorý jeden z nich pokazil, zmenil na červenú celú dávku.

| Skript                                        | Činnosť                                                                                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Vypíše sledované testovacie súbory, ktoré uvádzajú zmenený dokument alebo katalóg, prípadne adresár, ktorý ho obsahuje                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Spustí tento zoznam pomocou príkazov z `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` a `test:vitest:ui`, načítaných z `package.json` |

Zmenené súbory sa načítajú z merge commitu pull requestu, pričom sa porovná prvý rodič
s merge (`git diff --name-only --no-renames HEAD^1 HEAD`): teda to, čo PR mení nad
aktuálnym stavom základu, vrátane oboch ciest pri premenovaní. Úloha nepoužíva SHA
udalosti a nič nenačítava; zlyhá, ak checkout nie je merge s dvoma rodičmi.

Test pomenúva súbor literálom cesty, importom (relatívnym alebo prostredníctvom aliasov
`@/` a `@omniroute/open-sse/`), prípadne šablónou s interpoláciou, ktorej statický adresár
sa započítava (`docs/i18n/${locale}/...` pomenúva `docs/i18n`). Sleduje sa jedna úroveň
pomocných modulov: netestovací modul v `tests/` alebo `scripts/`, ktorý pomenúva zmenený
súbor, pripne každý test, ktorý ho importuje alebo pomenúva jeho cestu. Výber sa prikláňa
na stranu spustenia testu. Súbor, ktorý nezhromažďuje žiadna sada tejto úlohy
(e2e špecifikácia, test podbalíka), sa uvedie v súhrne úlohy, ale nespustí sa.

Prázdny výber ukončí úlohu ešte pred akoukoľvek inštaláciou. Ak sa v rozdiele nachádza kód, úloha sa preskočí: jednotkové, Vitest a integračné úlohy spustia každý test.

Čo výber stále nedokáže zachytiť, a preto sa stále spúšťa iba v dávke:

- dokument dosiahnutý prostredníctvom dvoch alebo viacerých pomocných modulov (pomocný modul pomocného modulu);
- dokument načítaný skriptom, ktorý test spustí bez uvedenia cesty k skriptu ako literálu, alebo modulom v adresári `src/` či `open-sse/`, ktorý test importuje.

### Nočné workflow (plánované, informatívne)

Tieto workflow sa spúšťajú podľa plánu cron (a prostredníctvom `workflow_dispatch`), nikdy nie pri PR. Všetky sú informatívne.

| Workflow               | Overuje                                                                                                                                                                   | Blokovanie       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | testy vlastností fast-check s náhodným seed a vysokým počtom spustení                                                                                                     | **Informatívne** |
| `nightly-resilience`   | kontrolu rastu haldy, chaos injektovanie chýb, záťažové testy/soak testy k6                                                                                               | **Informatívne** |
| `nightly-llm-security` | ochranu pred injekciami promptfoo (režim blokovania) + sondy garak (preskočí sa bez tajného kľúča poskytovateľa)                                                          | **Informatívne** |
| `nightly-schemathesis` | fuzzing kontraktu OpenAPI (schemathesis) voči aktívnej službe OmniRoute pomocou `docs/openapi.yaml` — odhaľuje porušenia špecifikácie / neošetrené chyby 500 (Fáza 8 B.4) | **Informatívne** |
| `nightly-mutation`     | skóre mutačného testovania Stryker v rýchlej jednotkovej vetve — prežívajúce mutanty odhaľujú slabé asercie                                                               | **Informatívne** |
| `nightly-compat`       | maticu kompatibility enginu Node naprieč podporovanými rozsahmi `engines.node`                                                                                            | **Informatívne** |

Výkonnostné základné hodnoty (halda, TTFB, čas zostavenia) sa zaznamenávajú, ale nepoužívajú ako blokujúce kritériá: pozri [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Rýchlostná fáza (2026-08-30 → v4.0 LTS): každá základná línia sa uvoľnila o 20 %

Rozhodnutie vlastníka (2026-08-30): až do modularizácie verzie 4.0 záleží na rýchlosti prepravy viac ako na držaní dlhu. Každý** číselné** základná línia račne bola uvoľnená o 20 % pri jednom auditovateľnom prechode a fáza je deklarovaná v `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Čo sa zmenilo                                                                                                                                                                                               | Kde                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — nižšie-je-lepšie počty × 1,2, vyššie-je-lepšie percentá ÷ 1,2 (minimálna hranica pokrytia 60 zachovaná, `eslintErrors` zostáva 0, `eslintWarnings` 0 → 20 % počtu zmrazených potlačení) | `quality-baseline.json` (zoznam poznámok `_relax_velocity_2026_08_30` vždy pred → po)                  |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, každý `frozen[*]` / `testFrozen[*]` riadkový uzáver × 1.2                                                                                                                                 | `file-size-baseline.json`                                                                              |
| počet na súbor / na kód TS × 1.2                                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` sa stáva poradným, zatiaľ čo `_policy.requireTighten === false`                                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nočné prestávky `bank-ratchet-shrinks` (naklonilo by sa tým namerané zmenšenie a zrušila by sa svetlá výška)                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

Zoznamy povolených (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) sú** nie** rozpočty a neboli dotknuté. Brány politiky Pass/fail (tajomstvá, pravidlá SQL, zmluva docs/env, parita i18n, testy jednotiek) sú nezmenené — červený test je stále červený test.

**Nástroje**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednorazová relaxácia (`scripts/quality/relax-baselines.mjs`); odmietne bežať dvakrát s tou istou poznámkou.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — meria každú numerickú bránu tak, ako to robí CI, a vypíše zostávajúcu svetlú výšku na bránu (`scripts/quality/baseline-headroom.mjs`). Nočná úloha `baseline-headroom` zverejní tabuľku v súhrne spustenia pracovného toku a odovzdá svoju správu JSON/Markdown ako `baseline-headroom-<run_id>`, ktorá sa uchováva 90 dní. Varovné a kritické riadky identifikujú brány v rámci 10 % ich stropu alebo už nad ním. Preskúmajte tieto správy ako včasné varovanie pred vyčerpaním rozpočtov; skontrolujte poznámky `_rebaseline_*` brániaceho sa brány. Úloha už nevytvára ani neaktualizuje trvalý problém; #12149 zachováva staršiu históriu prehľadov.

**Režim nového kódu (Clean-as-You-Code) — od 30. 8. 2026, iba rýchla cesta PR**

Pri udalostiach `pull_request` `quality.yml` prechádza `--base-ref <PR base SHA>` do `check:file-size`, `check:complexity-ratchets` a `check:dead-code`. Pre `check:complexity-ratchets` a `check:dead-code` brána porovnáva HEAD so zlučovacou základňou** obmedzené na súbory, ktorých sa PR dotkol** (`scripts/check/newCodeMode.mjs`: zlučovacia základňa sa zhmotní v jednorazovom `git worktree`, tam beží ESLint/knip a na HEAD sa počty na súbor líšia):

- **blokovanie** — PR pridalo porušenia cyclomatic/cognitive alebo mŕtve exporty v súboroch, ktoré zmenil (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` v protokole);
- **poradenské** — globálny súčet vs. zmrazená základná línia. Zdedený drift nikdy neovplyvní nevinný PR; drift je znovu zmrazený pri uvoľnení zosúladenia a sleduje ho pracovná rezerva.

`check:file-size` používa základnú referenciu na základe vlastných podmienok (`scripts/check/check-file-size.mjs`, #8522): kontroluje každý zdrojový a testovací súbor v strome, číta počet riadkov každého z nich na základni PR pomocou `git show` a súbor zlyhá iba vtedy, keď presiahne väčšiu hranicu základnej línie (`frozen` / `testFrozen` alebo `cap` / `testCap` ) a veľkosť súboru mimo základnej línie. Pilník, ktorý už driftoval na základni, preto nikdy nezničí nevinné PR.

`check:boundary:ratchet` aplikuje rovnaké pravidlo na svoje jediné číslo (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pri udalostiach PR obe rýchle brány `quality.yml` aj úloha `ci.yml` lint prejdú základom PR SHA, základné odovzdanie sa meria z exportu `git archive` a PR zlyhá iba vtedy, keď počet hrán `open-sse → src` presiahne väčší z `metrics.boundaryOpenSseToSrc` a počet na základni. Posun základne nad stropom je zaznamenaný (`base drift herdado`), ale nikdy neovplyvní nevinný PR; push → main udržuje absolútny strop a nevyriešiteľný základ SHA sa k nemu vráti s varovaním. Pri relatívnom zlyhaní brána vypíše až desať importovaných hrán, ktoré chýbajú v základni, ako `[boundary] new edge: <from> → <to>` pred verdiktom a oznámi, koľko vynechala. V GitHub Actions každá uvedená hrana tiež vytvára chybovú anotáciu prepojenú s importovaným súborom, keď sa jej cesta zmestí do limitu 200 znakov a neobsahuje žiadnu staršiu značku príkazu pracovného toku `##[`.

Kandidát na viacúčelový front (presunutie na `omni-queue/**`, pozri [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) má rovnaké zaobchádzanie ako žiadosť o stiahnutie: oba pracovné postupy prejdú základňou kandidátov (`needs.changes.outputs.candidateBase`) ako `--base-ref` a `check:ts7-diagnostics-ratchet` sa s ním tiež stretne. Pre dve brány nového kódu je porovnávacou základňou samotný SHA, nie prvý rodič najvyššieho odovzdania zlúčenia, takže sa posudzuje každá žiadosť o stiahnutie dávky.

`workflow_dispatch` beží, uvoľnená zelená sweep a nočná práca s rezervou nemajú základ PR a zachovávajú absolútne (globálne) porovnanie. Pokrytie, duplikácia a typové pokrytie zatiaľ zostávajú globálne (ich nástroje nevytvárajú rozdiel medzi súbormi lacno) kandidátmi — na rovnaké zaobchádzanie.

**Ukončenie fázy vo verzii 4.0 (LTS = prísnejšie ako predtým, nie „návrat do normálu“)**

1. Na čistom tipe `release/v4.0.0` : `npm run quality:headroom --json` pre záznam, potom `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — každej základnej čiary klesá na nameranú hodnotu.
2. Odstráňte `_policy` zo `quality-baseline.json` (znovu vyzbrojte `--require-tighten` a nočné bankovanie), obnovte `THRESHOLD = 36` (alebo vyššie) v `check-openapi-coverage.mjs`.
3. Utiahnite nad rámec merania tam, kde sa modularizácia vyplatila: veľkosť súboru `cap` späť na 1 000 (alebo 800), pokrytie + 5, mŕtve exporty 0 pre modularizované balíky.

## Základ ratchetu (`quality-baseline.json`)

Engine ratchetu (`scripts/quality/check-quality-ratchet.mjs`) načíta `quality-baseline.json`
a porovná ho s čerstvo zhromaždeným súborom `quality-metrics.json`. Každá metrika, ktorá sa
zhorší nad svoju epsilon hodnotu, spôsobí zlyhanie zostavenia. V súbore `ci.yml` sa engine
spúšťa dvakrát nad disjunktnými časťami základu: `--only coverage.` v `test-coverage` a
`--except coverage.` v `quality-gate` (pozrite si
[Ratchet pokrytia sa spúšťa v `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktuálne sledované metriky:

| Metrika               | Smer   | Význam                              |
| --------------------- | ------ | ----------------------------------- |
| `eslintWarnings`      | `down` | Počet upozornení ESLint nesmie rásť |
| `coverage.statements` | `up`   | Pokrytie príkazov nesmie klesnúť    |
| `coverage.lines`      | `up`   | Pokrytie riadkov nesmie klesnúť     |
| `coverage.functions`  | `up`   | Pokrytie funkcií nesmie klesnúť     |
| `coverage.branches`   | `up`   | Pokrytie vetiev nesmie klesnúť      |

Aktualizácia základu po skutočnom zlepšení:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Príznak `--update` zapíše aktuálne namerané hodnoty do `quality-baseline.json`.
Zaznamenanie zlepšenia je práca súvisiaca s vydaním/nočným zostavením, nie s feature PR:
`--require-tighten` (Fáza 6A.5) zlyhá pri nezaznamenanom zlepšení iba v režime vydania
(push, plánované spustenie, PR vydania, lokálne spustenia). Vo feature PR (režim brány `pr`)
vypíše zlepšenie ako informáciu a prejde; regresia zlyhá v oboch režimoch. Počas fázy zvyšovania
rýchlosti je táto kontrola odporúčaná všade (`_policy.requireTighten: false`). Pozrite si
[Generované súbory a odvodené základy zapísané pri vydaní](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: frekvencia obnovovania a manuálne spustenie

**Rozsah.** Pri pull requeste (`CODEQL_RATCHET_SCOPE: auto` v `ci.yml` → `quality-gate` a
`quality.yml` → `lint-guard`) brána vyhodnocuje, čo PR prináša: otvorené upozornenia CodeQL z
vlastnej analýzy PR (`refs/pull/N/head`, pri commite HEAD), ktorých číslo upozornenia nie je
otvorené vo vetve base. Zlyhá iba vtedy, keď PR zavedie aspoň jedno upozornenie a počet v base
plus zavedené upozornenia prekročí `metrics.codeqlAlerts.value`. Na analýzu HEAD čaká najviac
`CODEQL_RATCHET_WAIT_SECONDS` (900 v oboch workflowoch; `--wait` má prednosť), pričom kontrolu
vykonáva každých 60 sekúnd. Chyba 5xx sa zopakuje ešte raz. Ak analýza neexistuje alebo nastane
iná chyba API, prejde na rozsah vydania opísaný nižšie a túto skutočnosť uvedie v logu. Ak je
base už nad limitom, rozsah PR vypíše anotáciu `::warning` („release over the CodeQL ceiling: N > M“)
na kontrole PR bez toho, aby PR zlyhalo. Verdikt PR možno lokálne reprodukovať pomocou
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kde rozsah vydania blokuje.** Rozsah vydania porovnáva otvorené upozornenia predvolenej vetvy
s limitom. Blokuje iba push do `main`: `ci.yml` a `quality.yml` sa pri pushi spúšťajú iba pre
`main` a `omni-queue/**`, krok má pri kandidátovi omni-queue nastavené `continue-on-error` a
Release-Green ho zaznamená ako položku DRIFT, ktorá nikdy neotvorí base-red. Pred `main` preto
prekročenie limitu vydania nič neblokuje: dve PR, z ktorých každé pridá jedno upozornenie k base
s hodnotou 5, obe prejdú a vydanie dosiahne hodnotu 7 bez červenej kontroly, iba s anotáciou
`::warning` v neskorších PR. Voliteľný parameter `validate-release-green.mjs --codeql-hard`
(predvolene vypnutý; rozhodnutie vlastníka) spôsobí, že nameraný počet nad limitom bude HARD,
čím otvorí problém base-red, ktorý zadrží zlúčenia. Preskočené meranie zostáva DRIFT. Jeho
zapnutie v `nightly-release-green.yml` si tiež vyžaduje `security-events: read` a `GH_TOKEN`
v kroku validácie. Bez nich ratchet meranie preskočí a položka uvedie „not measured“.

Rozsah vydania číta **stav repozitára obnovovaný podľa plánu — nie pri každom PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` hlási
`state: configured`, `schedule: weekly`: ide o skenovanie s predvoleným nastavením GitHubu,
nie o analýzu pri každom pushi. Dôsledok: po zlúčení PR, ktoré OPRAVÍ upozornenia, rozsah vydania
naďalej číta starší, vyšší počet, až kým sa nespustí ďalší plánovaný sken. Otvorené PR sa
vyhodnocujú v rozsahu PR, takže zastaraný počet vydania ich už neoznačí ako červené.

**Manuálne obnovenie**: `gh workflow run codeql.yml --ref release/vX.Y.Z` znova spustí
analýzu a v priebehu niekoľkých minút zverejní upozornenia. Najprv si prečítajte
`.github/workflows/codeql.yml` — jeho hlavička vysvetľuje, že je určený iba pre
`workflow_dispatch`, **pretože je v konflikte s „default setup“ GitHubu**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Obnovenie spúšťačov `push`/`pull_request`/`schedule` si najprv vyžaduje **zásah vlastníka**:
Settings → Code security → CodeQL: Default → Advanced. Bez tohto prepnutia nepridávajte spúšťač
`schedule:` — povedie to iba k zlyhávajúcim spusteniam.

**Po poklese počtu sprísnite základ** — `node scripts/check/check-codeql-ratchet.mjs
--update` zapíše nový nameraný počet do `quality-baseline.json` →
`metrics.codeqlAlerts.value`, takže ratchet nebude potichu povoľovať regresiu späť na starý
limit. Príklad (2026-09-02/03): PR #12502 opravilo 7 skutočných upozornení
(13 → 6 nameraných otvorených); PR #12530 sprísnilo zmrazený základ z 11 na 6, aby sa
zhodoval; zvyšných 6 bolo následne s odôvodnením pri každom upozornení zamietnutých, až kým
nezostal počet otvorených upozornení 0.

**O zamietnutiach rozhoduje operátor (Prísne pravidlo #14)** — nikdy nezamietajte upozornenie
CodeQL bez zaznamenania technického odôvodnenia v komentári k zamietnutiu: `won't fix` pre
požiadavku upstream protokolu, `used in tests` pre testovaciu fixtúru, `false positive` pre
falošne pozitívny nález pri sanitizéri, ktorý CodeQL nedokáže rozpoznať (precedens:
`docs/security/ERROR_SANITIZATION.md`).

## Zásady opakovania testov (WS5.4, v3.8.49)

Opakovanie sa uplatňuje pre jednotlivé runnery, nikdy nie globálne — globálne
opakovanie premieňa skutočné regresie na neviditeľné náhodné zlyhania:

| Runner           | Zásady                                                                                                                                                | Dôvod                                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` iba v CI, s `trace: on-first-retry`                                                                                                      | Časovanie prehliadača/siete je skutočne nedeterministické; každé opakovanie so stopou premení náhodné zlyhanie na diagnostikovateľný artefakt |
| Vitest           | ŽIADNE globálne opakovanie. Preukázateľne nestabilný test dostane explicitné opakovanie pre konkrétny test (viditeľné v rozdiele, skontrolované v PR) | Zoznam karantény zostáva v repozitári, nikdy nie je nepriehľadný                                                                              |
| node:test (unit) | ŽIADNE opakovanie, nikdy                                                                                                                              | Nestabilný unit test je chyba v teste — opravte ho, nespúšťajte ho znova náhodne                                                              |

Cieľové SLO po zavedení telemetrie náhodných zlyhaní (WS5.2/5.3): <1 % miera
náhodných zlyhaní na test (prahová hodnota „opraviť okamžite“), ≥95 % úspešnosť
na pipeline. Referenčné hodnoty z odvetvia — prekalibrujte ich podľa vlastných meraní.

## Odchýlka západiek na úrovni vydania (WS5.5, v3.8.49)

Keď sa západka (veľkosť súboru, zložitosť, upozornenia eslint) zhorší na ČISTOM vrchole
vydania — t. j. zhoršila ju KOMBINÁCIA zlúčení a žiadny jednotlivý PR nereprodukuje
regresiu vo svojej vlastnej vetve — oprava patrí **kapitánovi vydania, jednorazovo, vo
vetve vydania**: uprednostnite extrakciu/refaktoring; základnú hodnotu aktualizujte iba so zdokumentovaným
odôvodnením. Nikdy neprenášajte kombinovanú odchýlku na PR prispievateľa a nikdy
neaktualizujte základnú hodnotu pre každý PR samostatne (to skrýva skutočné regresie). Najprv rozlíšte príčinu: reprodukujte
neúspešný stav na čistom vrchole v skúšobnom worktree skôr, než predpokladáte, že ho spôsobil váš PR.

## Generované súbory a odvodené základné hodnoty (zapísané pri vydaní)

Plán 2026-11-13 („odvodené čísla a texty sa vyriešia až pri vydaní“): PR s novou funkciou mení
**zdroj** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalóg schopností,
katalóg bezplatnej úrovne, novú e2e špecifikáciu. Negeneruje súbory vypočítané z tohto zdroja
ani nezapisuje namerané zlepšenie do základnej hodnoty. Tieto súbory sa prepíšu raz, obnovením
vydania (`release:refresh-derived`) alebo nočným obnovovacím PR. Predtým každý sprievodný
PR obsahoval vlastnú vygenerovanú kópiu a tá bola v konflikte s ďalším zlúčením (2026-11-13: 30 z 321 otvorených
PR prepísalo `PROVIDER_REFERENCE.md`, 26–28 prepísalo diagramy v README).

**Ochrana.** `check:pr-derived-paths` (úloha `pr-test-policy`) zlyhá pri PR s novou funkciou, ktoré sa dotkne
súboru z rodiny uvedenej v `config/quality/derived-paths/`:

| Rodina      | Súbory                                                                                                                                                                                                                                                             | Znovu zapisované pomocou                                                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvanásť vygenerovaných SVG súborov README; `skills/*/references/**`; súbory `SKILL.md`, ktoré nemajú vlastný blok | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Autori (`release/v*`, `chore/derived-*` a `chore/bank-ratchet-*` pre základné hodnoty) sú vyňatí; rovnako aj
PR, ktoré mení iba jednu rodinu spolu s jej sprievodnými súbormi (pre `generated`: generátorové skripty, ich
testy, vstupy pre agentové schopnosti — `src/shared/constants/agentSkills.ts`, manuálne písaná dokumentácia v `skills/**`,
`docs/openapi.yaml` — a `changelog.d/**`), napríklad zmena rozloženia hero prvku spolu s jeho vygenerovaným SVG
alebo oprava schopností, ktorej test číta vygenerované súbory `SKILL.md`. Súbor `SKILL.md` s
manuálne napísaným blokom `<!-- skill:custom-start -->` nepatrí do tejto rodiny: jeho vlastný blok zostáva
upraviteľný spolu s funkciou.

Čistenie osirelých súborov sa takisto neposudzuje podľa rodín: PR môže odstrániť `docs/i18n/<locale>/<doc>`,
ak základ zlúčenia obsahoval toto zrkadlo a `<doc>` už v hlave PR neexistuje, a môže upraviť
`.i18n-state.json` iba s cieľom odstrániť takéto dokumenty zo `sources`. Ochrana uvádza tieto
súbory pod `orphan-cleanup`. Odstránenie zrkadla dokumentu, ktorý stále existuje, zostáva porušením: žiadny iný
pipeline tento stav nesleduje a zrkadlá `llm.txt` a `CHANGELOG.md` majú vlastných autorov.

**Kontroly podľa režimu brány** (`scripts/check/lib/gateMode.mjs`; pomocník
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontrola                                                                            | `release` (push, plánovanie, release PR, lokálne)                                              | `pr` (PR s funkciou, dávka vo fronte)                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                           | každá schopnosť sa musí rovnať výstupu generátora                                              | iba schopnosti, ktorých vygenerovaný text (mimo vlastného bloku) alebo `references/` PR upravuje; v opačnom prípade `SKIP reason=pr-mode`                                                                                                     |
| `check:generated-artifacts` (SVG súbory README + časy e2e; vyžaduje úplnú históriu) | každý SVG súbor sa musí rovnať výstupu generátora; každá špecifikácia musí mať záznam o časoch | iba artefakty, ktoré PR upravuje; pri ostatných `SKIP reason=pr-mode`; bez základnej revízie → každý artefakt sa vyhodnotí (bezpečné zlyhanie)                                                                                                |
| Testy porovnania bajtov SVG v README (`tests/unit/docs/readme-*-svg.test.ts`)       | každý SVG súbor                                                                                | iba SVG súbor, ktorý PR upravuje, keď sa podarí vyriešiť základnú revíziu; plytký checkout PR v `test-unit` nemá základnú revíziu, takže test sa tam preskočí s `SKIP reason=base-unresolved` a porovnanie vykoná `check:generated-artifacts` |
| Úplnosť časov e2e (`tests/unit/balance-e2e-shards.test.ts`)                         | každá špecifikácia má záznam                                                                   | rovnaké pravidlo ako pri testoch SVG (nová špecifikácia sa spustí so strednou váhou)                                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                                       | nezapísané zlepšenie zlyhá (okrem `_policy`)                                                   | zlepšenie sa nahlási, nikdy však nespôsobí zlyhanie; regresia stále zlyhá                                                                                                                                                                     |

Režim `release` zachováva verdikty, návratové kódy a správy, ktoré tieto kontroly používali pred rozdelením; pridá sa nanajvýš jeden riadok s názvom vyriešeného režimu (`[agent-skills-sync] mode=release (auto: local run)`). Testy sa preskakujú prostredníctvom možnosti `{ skip: releaseOnlyUnlessTouched(...) }` node:test, ktorú `check:test-masking` uvádza v bloku určenom iba na reportovanie (nejde ani o `.skip(`, ani o `{ skip: true }`, takže sa to nepočíta ako tvrdé preskočenie). `check:generated-artifacts` sa spúšťa tam, kde je možné vyriešiť základnú revíziu: v úlohe `lint` (`fetch-depth: 0`), bezprostredne po `check:agent-skills-sync`. Lokálne `npm run check:generated-artifacts -- --mode=pr` zobrazí, čo tento krok vyhodnocuje v PR. Krížová kontrola celkového počtu poskytovateľov v `check:docs-counts` („Celkový počet referencií poskytovateľov (dokumentácia vs. živé moduly)“) je súčasťou kontroly počtov a riadi sa vlastnými režimami tejto kontroly.

Zámerne nie sú súčasťou žiadnej skupiny: súbory politík, o ktorých rozhodujú ľudia (`gate-manifest.json`, zoznamy povolení, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), a limity, ktoré PR s funkciou môže potrebovať upraviť spolu s kódom (položky metrík v `quality-baseline.json`, limity kontroly typov, veľkosti súborov a komplexity, `eslint-suppressions.json` — prečistené spustením pre-commit ESLint, keď PR opraví zmrazené porušenie). `src/i18n/routeNamespaces.generated.json` je tiež generovaný, ale v PR s funkciou zostáva: aplikácia ho importuje za behu, takže nemôže čakať na obnovenie.

## Ukladanie sprísnení západiek — smerom nadol (#8584)

Západka je automatická iba napoly, a práve v nesprávnej polovici. **Zvýšenie** limitu je
manuálna úprava JSON, ktorá trvá desať sekúnd a predstavuje najrýchlejší spôsob, ako odblokovať neúspešný PR.
**Zníženie** limitu vyžaduje, aby niekto spustil `--update` a commitol výsledok — a kým
nebola nasadená úloha `bank-ratchet-shrinks`, žiadny workflow ju nespúšťal. Nameraný dôsledok
(2026-07-25): 18 zmrazených súborov už malo najviac 800 riadkov, teda limit pre nové súbory, pričom najhorší
prípad dosahoval 132× (`src/shared/validation/schemas.ts`, 19 riadkov s limitom 2 523); strop
zložitosti sa posunul z `1794 → 2169` počas približne 37 poznámok o aktualizácii základnej hodnoty s presne jedným
znížením (−1); a fráza „sprísniť pomocou `--update` v ďalšom cykle“ bola napísaná 31-krát a dodržaná
raz. Limit, ktorý pretrvá dlhšie než kód, pre ktorý vznikol, potichu mení každý dokončený
rozklad na povolenie rastu pre kohokoľvek, kto súbor upraví nabudúce.

`nightly-release-green.yml` → úloha **`bank-ratchet-shrinks`** uzatvára túto slučku:

|               |                                                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Spúšťa sa pri | `schedule` (3× denne) + `workflow_dispatch` — zámerne **nie** pri `push`                                                  |
| Meria         | najvyššiu vetvu `release/vX.Y.Z`, s rovnakým rozlíšením a ochranou pred injektovaním ako `release-green`                  |
| Zapisuje      | `check:file-size --update` a `check:complexity-ratchets --update` (obe sú svojou konštrukciou určené iba na sprísňovanie) |
| Overuje       | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                  |
| Dodáva        | jeden vždy aktuálny PR proti vetve vydania — vynútene aktualizovaný, nikdy nevytvára spam                                 |

Ukladanie sa vykonáva dávkovo namiesto každého pushu, pretože nemá požiadavku na latenciu (sprísnenie
uložené do 8 hodín je v poriadku), zatiaľ čo spustenie po každom zlúčení by počas kampaní
zlučovania opakovane zostavovalo vetvu PR a zakaždým by platilo náklady na úplný prechod ESLint. Detekcia zostáva naviazaná na
push (`release-green`); iba ukladanie prebieha dávkovo.

### Bezpečnostný overovač

Úloha zapisuje do základných hodnôt bez dozoru, takže prijateľnosť tohto postupu zabezpečuje
`verify-ratchet-bank.mjs`. Porovná strom po vykonaní `--update` so stavom `HEAD` a **preruší úlohu
pred vytvorením akéhokoľvek commitu** — bez otvorenia PR — pokiaľ každá zmena nie je jednou z nasledujúcich:

- číselná položka `frozen` / `testFrozen` bola **znížená** alebo **odstránená**
- `complexity-baseline.json` → `count` bolo **znížené**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` bolo **znížené**

Čokoľvek iné zlyhá: zvýšenie čísla, pridanie položky, zmena `cap`/`testCap` alebo
odstránenie/prepísanie poznámky `_rebaseline_*` (tieto poznámky predstavujú auditnú stopu dôvodu existencie
každého stropu a sú uložené v rovnakom objekte `frozen` ako položky súborov).
Bot, ktorý by mohol zvýšiť limit, by bol jednoznačne horší než súčasný stav. Ochrana pred regresiou:
`tests/unit/verify-ratchet-bank.test.ts`.

Úloha nikdy nevykonáva push do `release/*` — PR zlučuje človek, takže nesprávne meranie
sa nemôže dostať do vetvy bez kontroly.

## Pravidlá zoznamu povolených

Každá brána, ktorá nemôže zlyhať pri už existujúcich porušeniach, používa zmrazený zoznam povolených (napr. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Zásadou je:

**Opravte hlavnú príčinu; použite zoznam povolených iba vtedy, keď porušenie už existuje a nemožno ho opraviť v rovnakom PR.**

Pri pridávaní záznamu do zoznamu povolených:

1. Pridajte komentár s odôvodnením.
2. Uveďte problém sledovania (napr. `// #3498 — Phase 2 feature, not yet implemented`).
3. Odstráňte záznam v tom istom PR, ktorý opravuje porušenie — zastaraný záznam, ktorý už nepotláča aktívne porušenie, je sám osebe chybou (vynútenie zastaraných 6A.3 zlyhá po implementácii brány na osirelom zozname povolených položiek).

Do** nie** pridajte položky zoznamu povolených, aby testy prešli rýchlejšie. Zelená brána s rastúcim povoleným zoznamom je falošný pocit kvality.

### Keď na vašom PR zlyhá brána

1. **Pozorne si prečítajte výstup brány** — vám presne povie, ktorý súbor alebo symbol porušil pravidlo.
2. **Opravte porušenie** — väčšina brán sú deterministické kontroly súborového systému, ktoré prejdú hneď, ako je kód správny.
3. **Ak porušenie už existuje** (tj, nezaviedli ste to, ale brána to teraz pokrýva): pridajte položku zoznamu povolených s komentárom odôvodnenia a problémom so sledovaním.
4. **Ak je brána račňa** (pokrytie, upozornenia ESLint, duplikácia, zložitosť): vaša zmena zhoršila metriku. Opravte základný problém alebo (zriedkavo) spustite `npm run quality:ratchet -- --update` ak je zmena zámerná a zníženie metriky je prijateľné — ale v popise PR zdokumentujte dôvod.
5. **Poradné brány** (`continue-on-error: true`) sú informačné —, neblokujú zlúčenie, ale zobrazujú sa v súhrne CI. Aj tak ich opravte.

---

## Pridanie novej brány

1. Vytvorte `scripts/check/check-<name>.mjs` (alebo `.ts`). Brány zásad sa ukončujú s kódom 0/1.
   Brány západkového typu zapisujú metriku do `quality-metrics.json` prostredníctvom `collect-metrics.mjs`.
2. Pridajte `"check:<name>": "node scripts/check/check-<name>.mjs"` do `package.json`.
3. Zapojte ju v `.github/workflows/ci.yml` do príslušnej úlohy
   (zásada → `lint` alebo `docs-sync-strict`; západka → `quality-gate`).
4. Ak používa zoznam povolených položiek, aplikujte `reportStaleEntries()` zo súboru
   `scripts/check/lib/allowlist.mjs`, aby sa zastarané položky zisťovali automaticky.
5. Napíšte test v `tests/unit/build/`, ktorý pokrýva detekčnú logiku brány.
6. Aktualizujte tento dokument (pridajte riadok do tabuľky príslušnej úlohy).

---

## Nástroje pre agentov: LSP-in-the-loop (voliteľné)

Okrem brán CI obsahuje OmniRoute aj **voliteľnú** kostru `agent-lsp`
(projektový súbor `.mcp.json`, fáza 7, úloha 15). Vytvorte `.mcp.json`,
aby ste sprístupnili jazykový server TypeScript programovacím agentom, vďaka čomu budú riešiť symboly /
diagnostiku **pred** písaním kódu — ide o doplnok ku `typecheck:core` založený na princípe kompilácie pred tvrdením,
ktorý odstraňuje chyby „vymyslených symbolov“ už pri zdroji. Zámerne sa
nenačítava automaticky (most MCP↔LSP si vyberáte a overujete sami); nefunkčná položka iba zaznamená
chybu pripojenia a nikdy nepreruší relácie.

---

## Backlog racionalizácie (preskúmanie ROI — Fáza 9, vlna 3)

Tento inventár bol zosúladený s `ci.yml` dňa 2026-06-17 (predchádzajúca verzia neobsahovala
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Preskúmanie ROI zosúladenej množiny
identifikovalo nasledujúcich kandidátov na racionalizáciu. **Zlúčenia sú mechanické zmeny CI; prepnutia/vyradenia sú rozhodnutia o politike vyhradené pre operátora.** Nižšie sa zatiaľ nič neuplatňuje.

**Vyššie tiež nie sú zdokumentované** (informatívne, s nízkou výpovednou hodnotou): úloha `docs-lint`
(markdownlint + Vale, celá úloha má `continue-on-error`) a samostatné pracovné postupy skenerov
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` sa nachádza v
`quality-baseline.json`, ale v `ci.yml` nie je pripojená k blokujúcemu ratchetu — metrika je
momentálne osamotená.

### Zlúčenie / deduplikácia (mechanické, nižšie riziko)

Každý kandidát bol 2026-06-17 overený oproti aktuálnemu stavu brán (dôveruj, ale over);
pri niekoľkých „zrejmých“ zlúčeniach sa ukázalo, že skrývajú technický dlh, a preto nejde o
**čisté náhrady bez ďalších zmien**.

- **`check:docs-sync` sa spúšťa dvakrát** — samostatne v úlohe `lint` a znova v rámci `check:docs-all` (`docs-sync-strict`) a hooku husky pre pre-commit. ✅ **HOTOVO** — samostatné spustenie v `lint` bolo odstránené.
- **Skenovanie CVE** — ❌ **Nie je to čisté zlúčenie.** `audit:deps` blokuje upozornenia s vysokou a kritickou závažnosťou (pri spusteniach mimo PR a pri pull requestoch, ktoré menia manifest závislostí) a neúplné audity vo všetkých piatich súboroch lockfile. `check:vuln-ratchet` (osv) zlyhá pri _regresii_ oproti verzii baseline uloženej v repozitári a v prípade potreby odmietne chýbajúce merania. Ponechajte obe kontroly, aby sa zachoval pevný prah závažnosti npm, nezávislé potvrdenia auditov balíkov a kontrola baseline OSV.

### Výnimky pre upozornenia týkajúce sa závislostí

`config/quality/dependency-audit-exceptions.json` obsahuje upozornenia, ktoré `audit:deps` a
`check:vuln-ratchet` odkladajú, kým nie je možné nasadiť opravu (`scripts/lib/dependency-audit-exceptions.mjs`).
Položka uvádza jeden balík pod určitou verziou, identifikátory GHSA, ktoré pokrýva, vývojové nadradené
závislosti, ktoré ho môžu vyžadovať, hodnotu `expiresAt`, sledovací issue a dôvod. Položka platí iba vtedy, keď:

- každá kópia balíka pod verziou s opravou v danom lockfile má `dev: true` a vyžaduje ju iba jeden z uvedených nadradených vývojových balíkov (produkčná cesta spôsobí zlyhanie brány);
- upozornenie je uvedené a nie je kritické (nové alebo kritické upozornenie stále blokuje);
- neuplynula jeho platnosť a najnovšie vydania v `retireWhenLatest` zatiaľ nezávisia od opravenej hlavnej verzie.

Pridanie alebo predĺženie položky je rozhodnutím vlastníka. Aktuálna položka: `tar` pod verziou 8.0.0 (#21921).

- **Detekcia cyklov** — ✅ **HOTOVO** (#15159 G-01/G-02). Pôvodný text tu označoval `check:cycles` za „zelenú, kurátorovanú“ bránu a odôvodňoval jej blokovanie tým, že `check:circular-deps` (dpdm) hlásila 91 cyklov. Táto zelená bola **falošne zelená**: `check:cycles` prehľadávala 5 podadresárov (450 súborov), rozpoznávala iba statické `import|export … from` a vynechávala každý špecifikátor `@/` a `@omniroute/open-sse/`, takže nevidela dynamické cykly importov s aliasmi, ktoré v repozitári prevládali. Opravené: brána teraz prechádza `src` + `open-sse` (5023 súborov), zhromažďuje špecifikátory z AST TypeScriptu (teda `import("…")` sa započítava a pozičné `typeof import("…")` nie) a vyhodnocuje `paths` z tsconfig. Nachádza **14** cyklov, nie 0. Keďže 14 existujúcich cyklov nemožno opraviť v PR pre bránu, `check:cycles` je teraz **ratchet** (`--ratchet`, strop `metrics.cycles.value = 14` v `quality-baseline.json`, `direction: down`) — blokuje každú _regresiu_ a počet môže iba klesať. CI spúšťa `npm run check:cycles:ratchet`. Odstraňovanie cyklov pokračuje v rámci **A-01**. `check:circular-deps` (dpdm) zostáva informatívnym druhým názorom so širším záberom.
- **Komplexita** — ✅ **HOTOVO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): jedno prechádzanie ESLintom, počítanie podľa ruleId, takže cyklomatické a max-lines baseline zostávajú nezávislé; jednotlivé `check:complexity` / `check:cognitive-complexity` zostávajú na lokálnu aktualizáciu pomocou `--update`.
- **`/api` proti halucináciám** — ✅ **HOTOVO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): jeden inventár FS v `src/app/api`, openapi-routes + docs-symbols naďalej hlásia výsledky nezávisle; jednotlivé kontroly zostávajú k dispozícii na lokálne spúšťanie.
- **`check:node-runtime` sa spúšťa v 11 úlohách** — ⚠️ **nízka návratnosť investície.** Každá kontrola používa samostatný runner a trvá menej než 1 s; celková úspora je približne 10 s, no jej odstránením sa stratí lacná ochrana v jednotlivých úlohách. Nestojí to za súvisiace zmeny.
- **`typecheck:noimplicit:core` v CI lint** — ✅ **odstránené z úlohy lint** (bolo informatívne s `continue-on-error`); blokovaný typový povrch tvoria `typecheck:core` + `check:type-coverage`. Lokálny skript zostáva zachovaný.

### Prepnutie / rozhodnutie (politika operátora)

- `check:openapi-security-tiers` (informatívne) — ❌ **Nedá sa čisto prepnúť.** Končí s kódom 0, ale upozorňuje, že niekoľkým trasám `traffic-inspector` pod `LOCAL_ONLY_API_PREFIXES` chýba anotácia `x-loopback-only: true`. Vynútenie vyžaduje najskôr pridanie týchto anotácií do `openapi.yaml`.
- `typecheck:noimplicit:core` (informatívne) — do veľkej miery ho nahrádza blokujúci ratchet `check:type-coverage`. Prepnite ho na ratchet alebo odstráňte nadbytočný druhý prechod `tsc`.
- `test:vitest:ui` (teraz **blokujúce**) — existujúce zlyhania sú výslovne vylúčené v `vitest.config.ts` pomocou sledovacích komentárov `// #8618`; nové zlyhania spôsobia zlyhanie úlohy.
- `check:secrets` (gitleaks, blokujúci ratchet zmrazený pri 3 zdokumentovaných falošne pozitívnych nálezoch) — pridajte tieto 3 do zoznamu povolených, aby sa počet dostal na 0, alebo kontrolu znížte na informatívnu. Prekrýva sa s natívnym skenovaním tajomstiev GitHubu + `check:public-creds`.
- `check:pr-evidence` (blokujúce, prehľadáva text PR) — vysoké riziko falošne pozitívnych nálezov; jeho odstránenie oslabí vynucovanie Prísneho pravidla #18, takže ide o skutočné politické rozhodnutie.
- `semgrep` (samostatné informatívne spúšťanie) — prekrýva sa s CodeQL pri rodinách OWASP; pripojte jeho baseline k ratchetu alebo ho odstráňte.

## Súvisiaca dokumentácia

- Dodávateľský reťazec (proveniencia, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — kľúč-set paritná brána

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, práca `i18n-ui-coverage`). Porovná sadu kľúčov listu každého `src/i18n/messages/<locale>.json` so `en.json` a zlyhá na akomkoľvek chýbajúcom alebo extra liste bez ohľadu na to, kedy bol kľúč pridaný. Zástupné symboly `__MISSING__:` sa počítajú ako prítomné (ich obsah je záležitosťou pomerovej brány). Je absolútnym doplnkom dvoch brán diff-based/percentage : `check-ui-keys-coverage` presadzuje 80 % minimálnu hranicu na lokalitu (43 chýbajúcich klávesov z ~ 000 stále číta 99,7 %) a `check-new-key-coverage` posudzuje iba klávesy, ktoré PR pridáva k `en.json`. Dávka miestneho nastavenia sa vygeneruje zo `en.json` dňa, keď bola vetva prerušená, a prekladá sa niekoľko dní, kým základňa neustále pridáva kľúče; dávka PR sama nepridáva žiadny kľúč, takže obaja súrodenci zostali ticho, keď dávka 1 (#13044) pristála o 43 kľúčov v deviatich lokalitách a dávka 2 (#13660) o 10 kľúčov v ôsmich (2026-09-15). Opravte červenú pomocou `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` znamená, že zdroj ho zahodil — `sync-ui-keys` ho zahodil (`--prune-extra`, predvolené nastavenie). `--warn` správy bez zlyhania. `--catalog=cli` spustí rovnaké porovnanie cez `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroky žijú v práci `i18n-ui-coverage`. Absolútna kontrola je len v režime vydania: funkcia PR vidí `SKIP reason=pr-mode` a oprava sa spustí v obnove vydania alebo vlne prekladu, nikdy nie vo funkcii PR; PR, ktorý mení katalógy miestnych nastavení, má každý z nich namiesto toho posúdený podľa zlučovacej bázy (pozri "Dva režimy" pod úlohou `i18n-ui-coverage`).

#### `check-new-key-coverage` — brána i18n s novým kľúčom

Súrodenec `check-ui-value-drift`. Ten zachytáva anglickú hodnotu, ktorá bola** prepísané** zatiaľ čo jeho preklady zostali pozadu; tento zachytáva anglický kľúč, ktorý bol** pridané** zatiaľ čo niektoré lokality ho nikdy nedostali.

`check-ui-keys-coverage` nevidí túto triedu: vynucuje si percentuálnu minimálnu hranicu na miestne nastavenie a jedenásť chýbajúcich kľúčov z 13 000 ~ ponecháva pokrytie na 99,9 %. Percentuálny podiel na jazyk nemôže vyjadriť „táto funkcia bola odoslaná nepreložená“ — celá funkcia môže pristáť v novom prostredí bez textu a číslo sa nikdy nepohne.

Incident, ktorý zakóduje: 3. fáza orchestračného plátna preložila svojich jedenásť kláves cez 42 miest, ktoré v tom čase existovali. O niekoľko hodín neskôr dávka v jazyku EÚ (#13044) prevzala repo do 51 miest a deväť nových používateľov (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ich nikdy nedostalo. `deepMergeFallback` nahrádza angličtinu za chýbajúci kľúč, takže režim zlyhania bol nepreložený UI skôr ako prázdny UI — skutočný a tichý svojou konštrukciou.

Rovnako ako jeho súrodenec** vedomý rozdielov** , porovnávajúc angličtinu na zlučovacej základni s pracovným stromom, takže existujúce medzery zostanú zmrazené a brána nepotrebovala žiadnu migráciu na zapnutie.

**Značka `__MISSING__:<english>` to nespĺňa (od 2026-09-17).** Kedysi to bolo zdokumentované odloženie — runtime sa vráti späť do správneho anglického —, kým osem funkcií PRs dňa 2026-09-16 nepridalo 61 kľúčov a označilo značku do všetkých 65 miest namiesto prekladu: táto brána akceptovala každé z nich, nič neblokovalo PRs a blokovacia brána reálneho prekladu potom zlyhala na 2pt.5 %BR tip pre všetkých > + 0,5). Značka sa teraz posudzuje ako chýbajúci preklad. Režim uvoľnenia len od 13. 11. 2026: funkcia PR vidí `SKIP reason=pr-mode` a pri uvoľnení PR (`BASE_REF=origin/main`) brána posúdi každú klávesu, ktorú cyklus pridal. Opravte červenú v obnove vydania alebo vlne prekladu pomocou `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` alebo všetkých miestnych nastavení paralelne so `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, oddelené-bezpečné, odmieta spustiť bez `OMNIROUTE_TRANSLATION_*` env). Kľúč, ktorý musí zostať anglický (pripnutý názov product/engine/flag ), patrí do `scripts/i18n/untranslatable-keys.json`, nikdy nie za značku. `vi` úplne zakáže značky (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkovacia skúšobná brána

Súbor v zozname `vitest.config.ts` `exclude` test, ktorý sa nespustí a komukoľvek, kto strom číta, vyzerá ako pokrytie. Za komentárom `// #8618 — pre-existing failure; remove this exclusion when fixed` sa nahromadilo 62 súborov. Vydanie #8618 bolo uzavreté 2026-08-11, zatiaľ čo zoznam, ktorý sledoval, sa rozrástol zo 45 záznamov na 62, pričom každý nový zdedil komentár poukazujúci na mŕtvy problém. Keď bol zoznam konečne zmeraný súbor po súbore (#13204),** 51 zo 62 prešlo proti aktuálnemu stromu bez zmeny zdroja** .

Brána vyžaduje každé vylúčenie, ktoré sa premietne do skutočného súboru, aby (a) pomenovalo problém so sledovaním a (b) sa objavilo v `config/quality/vitest-exclusions.json` s jeho nameraným stavom, takže pridanie jedného je skontrolovateľným rozdielom vo vyhradenom súbore a nie o jeden ďalší riadok v poli so 60 položkami. Zámerne znovu nespúšťa vylúčené testy — ktoré stoja ~ 10 minút a patria k pravidelnej úlohe; inventarizačné záznamy, kedy bola každá z nich naposledy meraná.
