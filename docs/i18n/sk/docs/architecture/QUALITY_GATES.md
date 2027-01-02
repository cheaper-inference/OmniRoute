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

## Súpis brány a profily vykonávania

### Prijatie kandidáta

Pracovné postupy CI a Quality Gates vydávajú stabilný verdikt: `Gate / CI` a `Gate / Quality`. Ich verzovaná politika prijímania vymenúva každú upstream prácu podľa požiadaviek alebo odporúčaní. Príslušná požadovaná úloha musí byť úspešná: chýbajúce, zrušené, preskočené, čakajúce a neznáme výsledky nemôžu určiť PASS. Platná klasifikácia len pre dokumenty alebo iba pre katalóg môže spôsobiť, že kódový pruh nebude použiteľný; PR bez kódu potom namiesto toho dlhuje úlohu `test-doc-pinned` (podmienka `pr-without-code`); návrh PR nie je akceptovaným kandidátom. Označenie `hotfix` sa nezrieka dôkazov.

Oba pracovné postupy pokrývajú PRs do main/release vetiev, presuny do `main`, manuálne odosielanie a udalosti zlučovacej skupiny. Push, dispatch a merge-group spustia úplný výber. Stlačenie `release/**` ich nespustí (2026-10-18): každá zmena už spustila maticu na svojom PR a zlúčená kombinácia je úlohou Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks a merge groups používajú hostovaných bežcov pre úlohy, ktoré inak vyberajú samostatne hostených bežcov; dostatočná hosťovaná kapacita musí byť overená pred zavedením.

Bežný PR spúšťa rýchly výber. Dráhy `full-code` politiky prijatia (artefakt balíka, dym Electron, Bun SQLite, klienti ekosystému a protokolu) bežia iba na koncepte frontu Mergify alebo na úplnom spustení: `gh workflow run ci.yml --ref <branch>`. Integračný balík (`test-integration`, dva zlomky) opustil tieto pruhy 28. 11. 2026 a beží na každom pripravenom kóde PR: zatiaľ čo bežal iba v dávke omni-queue, PR, ktorý prerušil test integrácie, bol sám o sebe zelený a v dávke červený.

Prehliadač E2E (`test-e2e`, deväť fragmentov, podmienka `e2e-surface`) ich nechal 29. 11. 2026 z rovnakého dôvodu: #21442 zmenil modal dashboardu, preskočil E2E na svojom vlastnom CI a zlyhal v špecifikácii v dávke omni-queue. Úplné spustenie ho stále spustí pri každom rozdiele s kódom, ktorý nie je len na testovanie. Pripravený PR to spustí a `Gate / CI` to vyžaduje, keď sa rozdiel dotkne povrchu E2E ; ostatné PRs preskočte. Povrch je jeden výstup klasifikátora, `e2eSurface` (`touchesE2eSurface()` v `scripts/quality/classify-pr-changes.mjs`), načítaný `if` úlohy aj podmienkou prijatia. Číta, čo sa zmení PR na vrchu základného tipu: súbory odovzdania zlúčenia, ktoré spustenie skontroluje, proti svojmu prvému rodičovi (`scripts/quality/pr-merge-files.mjs`, odovzdané s `--e2e-surface-from`). Ostatné príznaky čítajú `base.sha..head.sha`, a na PR za jeho základňou, ktorá je tiež obrátená, uvádza, čo sa základňa zmenila od bodu vetvenia (#21344, 103 potvrdenia za: 333 súborov proti 8). Keď nie je možné prečítať zoznam odovzdania zlúčenia, `e2eSurface` je `true`. Povrch:

- rozhranie: doména zmeny `ui` (`src/app/(dashboard)/**` a `src/shared/components/**`), zvyšok `src/app/**` bez `src/app/api/**` a bez obslužných programov trasy (stránky mimo dashboardu, rozloženia, `globals.css`, chybové stránky) a dodávaná súprava `packages/ui-kit/**`, v každom prípade bez ich testov a dokumentov;
- záznamy, ktorými prechádza každá stránka: `src/proxy.ts` a `src/server/authz/**` (autorizačný kanál rozhoduje o prístupe ku každej stránke vrátane cesty k `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (náraz `next`, `react` alebo `@playwright/test` zmení aplikáciu alebo vlastného spúšťača balíka), `src/i18n/request.ts` a `src/i18n/routeNamespaces.generated.json`, bez ich testov a dokumentov;
- vlastné súbory balíka: `tests/e2e/**` bez súborov `*.test.*` (`ecosystem`, `protocol-clients` a `system-failover` patria k iným úlohám; Playwright `testMatch` je `**/*.spec.ts`, takže dôležité sú špecifikácie a moduly vedľa nich, ktoré importujú), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` a `scripts/dev/run-next-playwright.mjs` (spustí sa server Playwright ).

Zámerne vynechané, takže takýto PR stále spĺňa špecifikácie E2E ako prvý v dávke omni-queue:

- samotný `package.json` : jeho skripty sa často menia a nemenia aplikáciu (náraz závislosti zmení aj `package-lock.json`, čo sa počíta);
- `public/**`: statické súbory, ktorým server slúži tak, ako sú;
- `src/i18n/messages/**`: rozdiel len v katalógu nie je kód, takže zostavenie, ktoré potrebuje úloha E2E sa preň nespustí a vlna prekladu patrí k vydaniu;
- zdieľané háčiky a sklady mimo týchto ciest: žiadna predpona cesty ich nevymedzuje bez grafu importu;
- backendový kód: `src/app/api/**` a každý obslužný program ďalšej cesty (`route.ts`, `.tsx`, `.js`, `.mjs`) inde pod `src/app/**`, ako napríklad `src/app/a2a/route.ts` a `src/app/healthz/route.ts`. Obslužný program pod `src/app/(dashboard)/**` zostáva v doméne `ui`.

PRs, ktorý dlhuje deväť úlomkov pred `Gate / CI` od tohto stavu, okrem funkcie PRs na povrchu:

- vydanie PR na `main`, keď opustí koncept: jeho zlučovacie odovzdanie nesie celý cyklus;
- spätná synchronizácia PRs (`main` do nasledujúceho `release/vX.Y.Z`), ktorej zlúčenie prinesie súbor rozhrania alebo jednu z vyššie uvedených položiek;
- robot PR z `chore/derived-refresh`, keď sa zmení `config/quality/e2e-timings.json`.

Každý doklad JSON identifikuje odhlásený SHA, spustenie pracovného postupu a pokus. CLI odmietne nesúlad checkout/event SHA. Testy pracovného toku spájajú členstvo v politike so zoznamom `needs` úlohy verdiktu, takže nový alebo odstránený pruh nemôže ticho zmiznúť. Potvrdenia pokrývajú ich vlastný pracovný postup, nie publikáciu, nasadenie alebo interné prvky existujúceho poradenského skenera. Aktivácia oboch kontrolných názvov v pravidlách pobočky je samostatnou administratívnou zmenou; pridanie týchto pracovných miest samo o sebe nechráni pobočku.

### Zlúčiť front

> **2026-11-19: Zlučovací front Mergify je vyradený** (rozhodnutie vlastníka). `.mergify.yml` už nedefinuje front a odmieta príkazy Mergify, ktoré spájajú alebo prepisujú požiadavku na stiahnutie. Vydania PRs sú zlúčené ručne pod sadou pravidiel úložiska "Vyžadovať zelené brány pri aktívnom vydaní" (`Gate / CI` + `Gate / Quality`), kým omni-queue beží v živom režime, a potom cez omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Spracovanie pracovného toku konceptov Mergify opísané nižšie je stále v `ci.yml` a `quality.yml`, ale už sa neotvára žiadny koncept Mergify.

Označenie `queue` odošle PR do frontu Mergify (`.mergify.yml`). Mergify otvorí koncept PR na vetve `mergify/merge-queue/`, CI tam spustí úplný výber a pôvodný PR sa zlúči, keď prejdú `Gate / CI`, `Gate / Quality` a `Merge integrity (changelog + generated skills)`.

Po vyradení z frontu nemusí push vždy znova zaradiť PR. Komentujte to `@mergifyio queue`.

### PR title/body úpravy a retargets

`ci.yml`, `quality.yml` a `api-route-typecheck.yml` počúvajú udalosť `pull_request` `edited`, ktorú GitHub posiela pre dve rôzne veci:

- **Zmena základne** (retarget, ako pri každom uvoľnení-zamrznutí). Podujatie nesie `changes.base`. Spustenie používa skupinu zdieľaných súbežností, takže zruší zastaraný chod na starej báze. Podobne ako `synchronize` testuje GitHub testovacie zlúčenie PR, ale retarget nie vždy znovu vytvorí toto zlúčenie: pri zmrazení vydania GitHub udrží jeden mladší ako 12 hodín a beh znova otestuje starý základ. `scripts/release/rehome-open-prs.mjs` čaká tých 12 hodín a jeho `--recheck` uvádza zoznam PRs ktorého CI naposledy bežalo na starej základni. Pravidlo je v `scripts/release/lib/test-merge.mjs`.
- **Úprava názvu alebo tela** (`changes.title` alebo `changes.body`, bez `changes.base`). Roboty urobia niekoľko na žiadosť o stiahnutie: Mergify zapíše svoj súhrn frontu do svojich konceptov, CodeRabbit svoje zhrnutie, aplikácia Blacksmith svoju pätu. Takýto chod má svoju vlastnú skupinu súbežnosti (`-metadata-edit-<run_id>`), takže nemôže zrušiť skutočný chod na tej istej hlave a každá úloha sa preskočí, vrátane `Merge integrity`. Beh končí `skipped`.

Všetko prebieha udalosťou `edited`, ktorá nepomenúva ani zmenu.

Dve kontroly, ktoré čítajú text, sa znova spustia pri úprave nadpisu alebo tela v malom samostatnom pracovnom postupe, `pr-metadata-checks.yml` (kontrola `PR metadata checks`): `check-ai-attribution.mjs` v nadpise a tele a `check-pr-evidence.mjs` v tele. Preskakuje koncepty a uzavreté žiadosti o stiahnutie. Nevyžaduje to žiadne pravidlo vetvy ani front a nemení to verdikt `Gate / CI`: požiadavka na stiahnutie, ktorá je tam červená kvôli svojmu telu, stále potrebuje po úprave push.

Vynechaná úloha je pomenovaná podľa svojho nevyhodnoteného výrazu `name:`, takže každá úloha, ktorej kontrolu spotrebiteľ prečíta podľa názvu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`), má názov výrazu. Vynechaná úloha spustenia úprav potom nikdy nezíska požadovaný názov a kontrola skutočného spustenia zostane najnovším názvom pre pravidlá vetvy, Mergify a omni-queue. Preskočená kontrola s požadovaným názvom by sa čítala ako odovzdaná pravidlám vetvy a ako neúspešná pri Mergify, čo vyradilo #18961 z frontu na jednom (2026-11-04). omni-queue nedovolí, aby spustenie, ktoré ukončilo `skipped` nahradilo skutočné behy na tejto hlave ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Zmluva je pripnutá pomocou `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` a `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Zachovaný dôkaz v akceptačnom reduktore

`scripts/quality/validate-release-acceptance.mjs` znižuje dodaný plán a jeho manifesty; nestanovuje, že plán pokrýva celý proces uvoľňovania. Jeho správy explicitne stanovujú `releaseAcceptance: false`, aj keď je plán `VERIFIED`. Pracovný postup `release-acceptance.yml` stále používa tieňové svietidlá, nie skutočné potvrdenie o zostavení, balíku, zavádzaní alebo propagácii.

CLI vyžaduje `--evidence-root` na overenie zachovaných dôkazov. Súbory sú rozlíšené ako `<evidence-root>/<artifact_id>/<member>` a hašované ako SHA-256. Záznam PASS bez dôkazov, chýbajúci alebo zmenený súbor, nebezpečná cesta alebo symbolický odkaz bráni overeniu. Chýbajúce súbory nie sú ekvivalentom prázdnych úspešných protokolov. Existujúce kontroly SHA/run/attempt zostávajú nezávislé: zhodné bajty nemôžu zachrániť zastaraný príjem. Integrita súboru nie je dôkazom pravosti vykonania alebo propagácie artefaktu.

### Inventár statického skenovania

Verzovaný inventár npm-alias a členstvo v statickom skenovaní sú dostupné v `config/quality/gate-manifest.json`. Spustite `npm run check:gate-manifest` na overenie názvov skriptov a presných príkazov proti `package.json`; pridania, odstránenia a posun príkazov zlyhávajú pri lokálnom háku aj úlohách klasifikácie zmien v CI. Alias nie je úlohou pracovného toku, inštanciou matice alebo testovacím prípadom: tieto počty nesmú byť prezentované ako zameniteľné.

Použite `npm run quality:scan -- --list` alebo `npm run quality:scan:fast -- --list` na kontrolu vybratých aliasov bez ich vykonania. Runner vyvolá vstupný bod npm, takže jeho runtime (vrátane Bun ak je nakonfigurované) sa zachová. Manifest zaznamenáva aliasy mimo týchto profilov, ktoré sa vyvolávajú samostatne, a príkazy údržby sú v profiloch skenovania iba na čítanie zakázané.

Tieto profily pokrývajú iba statické skenovanie. Necertifikujú testy produktu, pokrytie, balenie, externé kontroly ani úplné prijatie kandidáta na uvoľnenie. Prijatie pracovného toku používa prepojené `config/quality/admission-policy.json` a `scripts/quality/admission-verdict.mjs`. Profily pozorovateľa uvoľnenia zostávajú oddelené; nezávisle kontrolovať ich príslušné šeky a potvrdenky. Úplné statické príkazy pozorovateľa sú deklarované v `config/quality/release-green-static-profile.json`, vrátane `audit:deps`, výberu testu mutácie a kontroly prekladu. Loader overuje príkazy npm voči package.json a modelovaným deklaráciám CI/Quality ; odmieta drift namiesto spustenia tokenov shellu ako argumentov. Požadovaný výstup skenera SKIP/INCOMPLETE nemôže vytvoriť PASS. Profil zaznamenáva svoje externé vylúčenia a nenahrádza hostované pokrytie, testovacie matrice, balík alebo dôkaz o nasadení. Nižšie uvedený súpis prózy je odkazom, nie dôkazom, že brána skutočne bežala.

Skripty fungujú pod `scripts/check/` (politické brány) a `scripts/quality/` (ratchet engine). Zdroj pravdy CI je `.github/workflows/ci.yml`.

### Uvoľnite rýchlu cestu PR (`quality.yml`)

`.github/workflows/quality.yml` dopĺňa CI na main/release PRs, posúva do `main`, odosiela a spája skupiny. PRs používa rýchle kontroly filtrované cestou. Trvalo deaktivovaná duplicitná zostava bola odstránená; skutočné kontroly build/package/boot zostávajú v CI. Jednotková sada a vitest bežia iba v CI (`Unit Tests (N/16)` a `Vitest`).

| Job                                              | Rozsah                                                                                                                         | Blokovanie          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API dokumenty refs a docs-all                                                                                   | áno                 |
| `Fast Quality Gates`                             | Kód PRs; statická kontrola nekontroluje žiadnu úlohu ci.yml, račne s novým kódom, račňu TS7, zabudnuté testy súrodencov (rada) | áno                 |
| `Impacted unit tests (TIA shadow)`               | Kód PRs; jednotka testuje vplyvy zmeny ako dôkaz #8084 (mimo `Gate / Quality`)                                                 | Nie                 |
| `Merge integrity (changelog + generated skills)` | Nekoncept PRs; changelog a vygenerovaná synchronizácia zručností                                                               | Áno, vrátane vidlíc |

#### Správa o testoch zabudnutého súrodenca

`npm run check:forgotten-sibling-tests` beží ako poradný krok `Fast Quality Gates` a opätovne používa prekladač importu za mapou testovacieho vplyvu. Pre každý zmenený produkčný modul hlási deterministické reťazce `changed module/symbol -> static consumer -> candidate sibling test` keď kandidátsky test chýba v rozdiele požiadavky na stiahnutie. Súhrn Markdown a výsledok JSON sa zachovajú ako artefakt pracovného toku `forgotten-sibling-tests` na kalibráciu pred akýmkoľvek zavedením blokovania.

Reexporty sudov a dynamické importy sú len diagnostikou rozlíšenia; nikdy nevytvoria blokujúci nález. Skontrolované výnimky sú zverejnené v `config/quality/forgotten-sibling-allowlist.json`. Každý záznam musí pomenovať test spotrebiteľa a kandidáta, uviesť konkrétne zdôvodnenie a prepojiť problém GitHub alebo požiadavku na stiahnutie. Chybné záznamy sa nepodarilo zatvoriť. Výnimky nemôžu potlačiť vymazaný kandidátsky test alebo rozdiel, ktorý pridáva `.skip`/`.todo`; oslabenie tvrdenia a iné maskovanie zostávajú vo vlastníctve nezávisle blokujúcej brány `check:test-masking`.

### Práca: `lint`

Spustí zmeny kódu v prijatom PRs na `main` alebo `release/**`. Pri zlyhaní sa bloky spájajú.

| skript (`npm run ...`)            | Potvrdzuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Blokovanie                              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | verzia Node.js je v podporovanom rozsahu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | áno                                     |
| `check:cycles`                    | Kruhové importy naprieč všetkými `src/` + `open-sse/` (založené na AST, tsconfig `paths` vyriešené). Bare ukončí 1 vždy, keď existuje akýkoľvek cyklus (uzavretý zlyhaním od #15281) a vypíše SCCs. `check:cycles:ratchet` (čo beží CI ) blokuje, keď počet prekročí strop `metrics.cycles` v `quality-baseline.json` — momentálne 14, `direction: down`, takže môže iba klesnúť (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Áno (račňa)                             |
| `check:boundary`                  | spájanie `open-sse → src` : jedinečné importy medzi súbormi z nástroja do aplikácie (`scripts/quality/measure-boundary.mjs`; okrajový zoznam je nevybavený protokol o náprave v4 core/module-split ). Holá poradenská správa = (rovnaká ako `quality:boundary`). `check:boundary:ratchet` (čo CI beží, tiež v `quality.yml` rýchlobránovej rohatkovej slučke) blokuje, keď počet prekročí strop `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — nasadených na nameraných 771, `direction: down`; `--update` ju iba zníži; základne relatívne na PRs (`--base-ref`, pozri nižšie)                                                                                                                                                                                                                                                                                                                    | Áno (račňa)                             |
| `check:route-validation:t06`      | schémy Zod prítomné na všetkých trasách (politika úrovne 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | áno                                     |
| `check:any-budget:t11`            | počet `@ts-expect-error // any` nepresahuje rozpočet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | áno                                     |
| `check:provider-consistency`      | Každý poskytovateľ v `providers.ts` má zodpovedajúcu položku v `providerRegistry.ts` (a naopak, v rámci zoznamu povolených)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | áno                                     |
| `check:model-lifecycle`           | Tri ručne spravované smerovacie tabuľky zostávajú konzistentné so zaznamenanou snímkou životného cyklu (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nezískava žiadne vyradené ID, ktoré môže `REGISTRY` smerovať; každý cieľ `BUILT_IN_ALIASES` je prítomný v `REGISTRY` a chýba na snímke vyradeného id; každé vyradené ID stále v `REGISTRY` je preposlané alebo uvedené v `allowedRetiredInCatalog`; a žiadny zdroj alebo cieľ `DEFAULT_DEGRADATION_MAP` sa v tejto snímke nezobrazí ako vyradený. To nedokazuje, že model je v súčasnosti obsluhovaný priamym prenosom. Offline — sa porovnáva so `config/quality/model-lifecycle.json`, obnovuje sa ručne pomocou `npm run quality:refresh-model-lifecycle` (sieť; nie je zapojené do CI). `allowedRetiredInCatalog` je horľavá račňa: pridajte položku len s problémom sledovania.                                                                       | áno                                     |
| `check:fetch-targets`             | Každé `fetch("/api/...")` v `src/` na strane klienta sa premietne do skutočného `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | áno                                     |
| `check:deps`                      | Všetky hodnoty `npm install` -able v každom `package.json` v repo sú v `dependency-allowlist.json`; nové nepripnuté alebo zablokované balíky označené príznakom                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | áno                                     |
| `audit:deps`                      | npm audit všetkých piatich nezávislých lockfiles (root, Electron, OpenCode pluginy v1/v2 a poskytovateľ). Vysoké a kritické upozornenia blokujú požiadavku na stiahnutie, ktorá zmení `package.json` alebo `package-lock.json` týchto koreňov, a každé spustenie bez PR (nočné Release-Green sa otvorí ako základná červená); ostatné požiadavky na stiahnutie dostanú upozornenie. Skontrolované, expirujúce výnimky v `config/quality/dependency-audit-exceptions.json` (zdieľané s `check:vuln-ratchet`) môžu pokrývať uvedené, nekritické upozornenia balíka určeného iba pre vývojárov; pozri „Výnimky v oblasti poradenstva pre závislosť“ nižšie. Chýbajúce alebo neúspešné audity sú INCOMPLETE a block. Hodnoty a zostavy uzamknutia podľa rozsahu sa zachovajú.                                                                                                                                      | áno                                     |
| `check:lockfile`                  | Integrita všetkých sledovaných balíkov `package-lock.json` (root, Electron a OpenCode ) register https —, hodnoty hash integrity, adresy, ktoré sa zhodujú s názvom balíka, žiadne prepisy hostiteľa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | áno                                     |
| `check:licenses`                  | SPDX licenčný zoznam povolených pre závislosti produkcie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | áno                                     |
| `check:tracked-artifacts`         | Žiadne artefakty zostavy / potvrdené symbolické odkazy `node_modules` (tiež beží v režime husky pre-commit; predbežné stlačenie je zámerne ľahké — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | áno                                     |
| `check:ai-attribution`            | No AI/bot `Co-Authored-By` trailer or AI-generation footer in PR commits, title or body — Hard Rule #16 (in the `quality.yml` fast-gates loop for PR→`release/**` — reads the event payload, no-op off PRs — and a PR-only step in `ci.yml` lint for PR→`main`; also the husky `commit-msg` hook; human co-authors allowed; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Áno (ak je to možné)                    |
| `check:vitest-exclusions`         | Každé vylúčenie Vitest pomenúva problém so sledovaním a zobrazuje sa v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | áno                                     |
| `check:file-size`                 | Zdrojové súbory (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) zostávajú v `cap` a testovacie súbory (`*.test.ts(x)`) v `testCap`; súbory zmrazené v `file-size-baseline.json` (`frozen` / `testFrozen`) nesmú presiahnuť svoju zaznamenanú veľkosť                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | áno                                     |
| `check:error-helper`              | Chybové odpovede v executors/handlers používajú `buildErrorBody()` / `sanitizeErrorMessage()` (tvrdé pravidlo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | áno                                     |
| `check:migration-numbering`       | Názvy migračných súborov: stará séria `001`–`241` je zmrazená a nové súbory sú `YYYYMMDDHHMMSS_<description>.sql`. Oproti základni PR odmieta odstránenú migráciu, premenovanú migráciu bez záznamu kompatibility a nefunkčnú alebo upravenú, ktorej konečná schéma nedochádza. Spustí sa aj v husky pre-commit hook, keď odovzdanie vytvorí súbor pod `src/lib/db/migrations/` (iba mená, duplikáty a zmrazené série; porovnanie so základom zostáva v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                           | áno                                     |
| `check:public-creds`              | Žiadne doslovné OAuth `client_id`/`client_secret` alebo webové kľúče Firebase mimo `publicCreds.ts` (pevné pravidlo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | áno                                     |
| `check:db-rules`                  | Žiadne surové SQL mimo modulov `src/lib/db/` ; žiadne dovozy sudov zo `localDb.ts` (tvrdé pravidlá #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | áno                                     |
| `check:known-symbols`             | Vykonávatelia poskytovateľov, stratégie smerovania a prekladatelia registrovaní v ich odosielacích tabuľkách zodpovedajú súborom na disku — žiadne osirelé alebo nedeklarované symboly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | áno                                     |
| `check:route-guard-membership`    | Každá cesta, ktorá vytvára podriadený proces, je klasifikovaná podľa `isLocalOnlyPath()` (tvrdé pravidlá #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | áno                                     |
| `check:test-discovery`            | Každý súbor `*.test.ts` / `*.spec.ts` v repo zhromažďuje aspoň jeden testovací bežec (ratchet: zoznam osirelých zvierat v `test-discovery-baseline.json` sa môže iba zmenšiť)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | áno                                     |
| `check:test-tla-order`            | Žiadny súbor `node:test` pod `tests/unit` nezaregistruje test, zasiahne `await` najvyššej úrovne a potom zaregistruje ďalšie (#18045; ratchet: `test-tla-order-allowlist.json` sa môže iba zmenšiť)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | áno                                     |
| `check:agent-skills-sync`         | Vygenerované artefakty schopností agentov zodpovedajú ich zdrojovému katalógu (bez posunu). Režim uvoľnenia preverí každú zručnosť; funkcia PR (režim `pr` ) kontroluje iba zručnosti, ktorých vygenerovaný text upravuje — pozri [Generované súbory a odvodené základné línie](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Áno (ak je to možné)                    |
| `check:provider-asset-provenance` | Poskytovateľ logos/assets má zaznamenaný záznam o pôvode                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | áno                                     |
| `lint:json`                       | JSON konfiguračné súbory analyzujú a spĺňajú pravidlá repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | áno                                     |
| `typecheck:core`                  | kompilácia TypeScript bez chýb (len poradné upozornenia)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | áno                                     |
| `typecheck:noimplicit:core`       | Prísne `noImplicitAny` — orientované dopredu; mnohé už existujúce stránky volania stále potrebujú anotácie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | **Poradný** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` s rozsahom na `src/app/(dashboard)/**` (#7033) — 27-súborový zoznam povolených súborov spravovaný `typecheck:core` neobsahuje žiadny dashboard TSX a `next build` ho tiež nikdy nekontroluje typu (`next.config.mjs` nastavuje `ignoreBuildErrors: true`), takže regresie osamotených identifikátorov (#6625/#6909) boli pre CI neviditeľné. Rozdiely oproti zamrznutej základnej línii počtu per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, rovnaký vzor zastaraného presadzovania ako `check:known-symbols`) — len chyby NEW mimo základného počtu zlyhajú; po oprave už existujúcej chyby znížiť rýchlosť pomocou `--update`.                                                                                                                                                                                                                                              | áno                                     |
| `check:build-typecheck`           | Kontrola typu produkcie celej aplikácie cez `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), zoznam povolených súborov `typecheck:core` s 27 súbormi a brána palubnej dosky nepokrývajú. Rozdiely oproti `config/quality/build-typecheck-baseline.json`; nový alebo zvýšený počet za (súbor, kód) zlyhá, nižší počet vás požiada o ratchet. `--update` odmietne, kým beh obsahuje nový alebo zvýšený pár, pokiaľ neprejde `--force-regressions`, a odmietne novo umlčaný súbor, pokiaľ neprejde `--force-nocheck`, takže rozšírenie základnej línie na zelenú a udelenie trvalého ticha sú dva samostatné úmyselné činy. Holý `--force` je odmietnutý. Tiež skenuje rozsah zostavenia pre `@ts-nocheck` oproti `config/quality/ts-nocheck-baseline.json`, pretože súbor, ktorý ho používa, nehlási žiadnu diagnostiku a inak by bol neviditeľný pre každú bránu. | áno                                     |

#### Dva programy na kontrolu písma odpovedajú odlišne

`typecheck:core` a `check:build-typecheck` kompilujú rôzne programy pod rôznymi možnosťami a ten istý súbor môže byť v jednom čistý a v druhom plný chýb.

`tsconfig.build.json` nastavuje `"strict": false`, takže `noImplicitAny` je vypnuté. Základná konfigurácia zostavuje upravený zoznam povolených súborov s 27 súbormi s prísnejšími možnosťami a riadi sa grafom importu každej položky, takže súbory, ktoré sa nikdy nezobrazia v zostavovacom programe, sú tam stále kontrolované.

Dôsledok je dôležitý pri posudzovaní, či je súbor napísaný:** nulová diagnostika pod `check:build-typecheck` neznamená nulu** . Odstránenie `@ts-nocheck` z 26 súborov ukázalo, že 23 z nich je v zostavovacom programe čistých; šestnásť z nich vyplávalo na povrch okolo 120 implicitných chýb v prísnej chybe. Pred volaním súboru clean skontrolujte obe.

### Práca: `quality-gate`

Beží po `lint` (prečíta správu ESLint úlohy lint) súbežne s fragmentmi jednotky a `test-coverage`: nečaká na pokrytie. Pri zlyhaní sa bloky spájajú.

| Skript                       | Potvrdzuje                                                                                                                                                                       | Blokovanie        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `quality:collect`            | Vysiela `quality-metrics.json` (ESLint warning/error sa počíta z prehľadu úlohy lint, pokrytie OpenAPI a i18n UI ; v tejto úlohe nie je žiadna správa pokrytia)                  | Áno (pred račňou) |
| `quality:ratchet`            | Každá metrika v `quality-baseline.json` okrem `coverage.*` sa nevrátila (`--allow-missing --except coverage.`; upozornenia ESLint ≤ základná línia)                              | áno               |
| `check:duplication`          | Duplikácia kódu (jscpd@4) nepresahuje základnú hodnotu v `quality-baseline.json`                                                                                                 | áno               |
| `check:complexity`           | Cyklomatická zložitosť na úrovni súboru nepresahuje limit (core ESLint `complexity` + `max-lines-per-function`)                                                                  | áno               |
| `check:cognitive-complexity` | Ratchet kognitívnej zložitosti (`eslint-plugin-sonarjs`) — samostatný prechod ESLint ; CI spúšťa oba zlúčené ako jediný krok `check:complexity-ratchets`                         | áno               |
| `check:dead-code`            | Nepoužívaná západka exportov/súborov (knip) neregresuje oproti základnej čiare                                                                                                   | áno               |
| `check:compression-budget`   | Referenčný rozpočet kompresie — na minimálnu úsporu tokenov na motor nesmie klesnúť                                                                                              | áno               |
| `check:type-coverage`        | Ráčna s percentným typom (`type-coverage`) neregresuje; do značnej miery zahŕňa `typecheck:noimplicit:core`                                                                      | áno               |
| `check:codeql-ratchet`       | Počet otvorených upozornení CodeQL sa nevracia (číta sa cez `gh api`; elegantné preskočenie bez tokenu) kadencia obnovenia — a manuálne spustenie: pozri „CodeQL ratchet“ nižšie | áno               |
| `check:type-scale-ratchet`   | Mierka typu súpravy: veľkosti pod 12 px a `font-bold` v `src/` klesajú iba (`typeScaleSubFloorSizes`, `typeScaleFontBold`); aj v háku pred záväzkom                              | áno               |

#### Račňa pokrytia beží v `test-coverage`

Metriky `coverage.*` `quality-baseline.json` sa neposudzujú v `quality-gate`. Úloha `test-coverage` („Pokrytie“) ich posudzuje sama hneď po kroku, ktorý vytvára zlúčený prehľad (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` uchováva metriky, ktorých názov začína predponou, `--except <prefix>` uchováva všetky ostatné metriky (`scripts/quality/lib/metric-filter.mjs`). So `--only coverage.` zberateľ prečíta súhrn pokrytia a nič iné: žiadne ESLint walk a žiadne lint artefakty, takže `test-coverage` nezávisí od `lint`.
- Spustenie v `test-coverage` je prísne: nemá `--allow-missing`, takže metrika `coverage.*` základnej línie, ktorú prehľad neobsahuje, zlyhá. Filter, ktorý nevyberie žiadnu základnú metriku (preklep v predpone), ukončí 2 namiesto toho, aby prešiel s nulovými metrikami.
- Každá metrika základnej línie sa posudzuje presne podľa jednej z dvoch úloh; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` prečíta základnú líniu a `ci.yml` a zlyhá, keď sa dva rezy prekrývajú alebo vynechávajú metriku.

Prečo došlo k rozdeleniu: `quality-gate` zvykol čakať na `test-coverage` iba na prečítanie súhrnu pokrytia, čo postavilo celú úlohu na koniec kritickej cesty CI a jeho `--allow-missing` zmenilo chýbajúcu správu o pokrytí na preskočenú západku pokrytia. Deterministické račne teraz spustia čokoľvek, čo sa stane s úlomkami jednotky alebo s úlohou pokrytia. Regresia pokrytia zlyhá v úlohe `test-coverage` (skontrolujte "Pokrytie"), už nie v "Quality Ratchet".

#### Pokrytie jednotiek: zlúčené na zlomok

Každý zlomok `test-unit` zloží svoje vlastné nespracované pokrytie V8 a `test-coverage` zloží 16 výsledkov do správy, ktorá rozhodne. Pri každej udalosti (požiadavka na stiahnutie, odoslanie, kandidát na viacúčelový front, `merge_group`, odoslanie):

- každý fragment prevádzkuje sadu so surovým pokrytím V8, zapečatí ju (`prepare-v8-coverage.mjs pack`), zloží zapečatený artefakt do jedného čiastočného agregátu (`prepare-v8-coverage.mjs merge-shard`, s prístupom, overením a zložením, ktoré používa `prepare` ) a nahrá ho ako `coverage-partial-<attempt>-<shard>`. Časť nesie zapečatený nespracovaný manifest, z ktorého bola zložená (`pack-manifest.json`, bajt za bajtom). Zelený úlomok nenahráva nič iné; červený úlomok stále nahráva svoje nespracované súbory ako `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vyberie výrobcu každého fragmentu pomocou `select-v8-coverage.mjs <receipt> 16 partial` (posledný pokus o zlomok, úspešný, s jeho zabalením, zlúčením a nahraním: pravidlo, podľa ktorého sa surové artefakty riadili, podľa vlastnej politiky príjmu `v8-shard-partial-provenance-v1`), stiahne týchto 16 častí podľa identifikátora artefaktu, zloží ich (`prepare-v8-coverage.mjs combine`) a vykreslí správu c8 s prahovými hodnotami a pokrytím.

Nepodarí sa zatvoriť. `combine` zastaví úlohu pred spustením c8, keď chýba časť, je z iného pokusu, spustenia alebo kandidáta, bola pozmenená (jeho zabalený alebo nespracovaný hash), je nespracovaným artefaktom pod názvom časti, nie je to ten, ktorý si vybrala účtenka, bola zlúčená pod iným koreňom pokladne ako ostatné alebo uvádza nespracované vstupy, bajty alebo kandidátske zdroje iné ako zapečatený manifest, ktorý obsahuje. `prepare` a `merge-shard` odmietnu čiastočné pod názvom surového artefaktu a každý očakávaný úlomok musí priniesť prístrojové pokrytie. Kontrola oproti zapečatenému manifestu je deklaratívna: dokazuje, že čiastočný a manifest, ktorý obsahuje, súhlasia, nie to, že čiastočný bol zložený z týchto nespracovaných súborov, takže čiastočný sfalšovaný a znovu zapečatený so zodpovedajúcim manifestom prejde, ako predtým prešiel sfalšovaný nespracovaný artefakt. `tests/unit/build/v8-shard-partials.test.mjs` a `tests/unit/build/v8-partial-selection.test.mjs` pripevnia odmietnutia; `tests/unit/build/ci-coverage-per-shard.test.mjs` pripne pracovný tok a spustí jeho kroky od konca po koniec.

Merané na skutočných chodoch (46251359087 a 46277472990): časť váži 25–29 MB zatiaľ čo surový artefakt črepu vážil 2,6–2,8 GB. Úlomok beží o 40 – 70 s dlhšie: `merge-shard` trvá 55 – 90 s a nespracované nahrávanie, ktoré nahrádza, trvá 15 – 26 s. Najpomalší úlomok nameraný so zlúčením vo vnútri trval 27,8 minúty, približne 7 pod limitom `test-unit` 35 (pri každej udalosti). Krok zlúčenia má dva stropy, takže pozastavené zlúčenie zlyhá v kroku a fragment si stále uchováva svoje nespracované súbory: príkaz beží pod `timeout --kill-after=30s 300` vo vnútri shellu úlohy a 6-minútový `timeout-minutes` kroku zostáva ako backstop agenta spúšťača. Samotný strop agenta sa nespustil, keď visel črep 3 kandidáta b156 (úloha 142010779551, zrušená pri limite úlohy o 30 minút neskôr). Jeho halda je 2 048 MB na izolát V8: hlavné vlákno a až 4 overovacie vlákna zostávajú vo vnútri bežca 16 GB, pričom 8192 MB každé umožnilo 40 GB. Čas sa vracia v `test-coverage`: už nesťahuje nespracované artefakty (126–259 s; 211 MB čiastkových častí namiesto 21,8 GB), neuvoľňuje najskôr disk bežca (52–147 s; hosťovaný bežec mal voľných 87 GB pred spustením tohto kroku hlásenia) a brána už nespustí nespracované + fold + 711–764 s; `combine` trvalo 26–29 s.

**Jedna zmena v číslach.** Záhyb na zlomok súhlasí s úplným záhybom každého nespracovaného vstupu na počte vykonaní pri každom posune každej funkcie (87 079 funkcií v porovnaní s týmto spustením, žiadna s iným počtom) a tak na príkazoch, riadkoch a funkciách, ktoré boli identické. Nesúhlasí s tým, ako sú susedné rozsahy vnorené: zlučovacia knižnica spája susediace rozsahy s rovnakým počtom v každom kroku, takže vnorenie závisí od poradia, v ktorom sa vzorky stretávajú, a c8 počíta jednu vetvu na rozsah. V tomto smere násobok na úlomok predstavoval 1 360 pokrytých vetiev a celkovo 1 359 ďalších vetiev: z 84,86 % sa stalo 84,93 % (+ 0,07 bodu). Ide o jednorazový posun metódy, nie šum: zmena poradia rovnakých vstupov úplného zloženia posunula počet jeho vetví najviac o 5 z 10 838 na vzorke 159 nespracovaných súborov. Ratchet pokrytia sa kvôli tomu nepohybuje: `coverage.branches` (základná línia 65,08, smer nahor) zlyhá iba pri poklese a `--require-tighten` je odporúčaný, zatiaľ čo `_policy.requireTighten` je `false` (fáza rýchlosti). Základná línia sa premeriava uvoľnením, nikdy nie touto zmenou.

**Ako sa rozhodlo o výmene.** Až do prepnutia prebiehalo zlúčenie podľa fragmentov v tieni pri požiadavkách na stiahnutie vedľa úplného záhybu a `scripts/ci/compare-v8-coverage-shadow.mjs` tieto dva porovnával (artefakt `coverage-shadow-compare`, uchovávaný 14 dní). Jeho `acceptable` tiež vyžadovalo, aby súčty vetiev zostali v rámci nameraného šumu rádu (0,05 % referencie), ktorý vyššie uvedený rozdiel vnorenia svojou konštrukciou prekračuje, takže kritériom prepínača je `equivalent`: rovnaké vstupy, skripty, funkcie a zdrojové mapy, rovnaký počet pri každom posune a rovnaké príkazy, riadky a funkcie. Úplný sklad (`prepare`, ktorý `select-v8-coverage.mjs` stále slúži, keď nie je uvedený žiadny druh) a porovnanie zostáva na lokálne použitie: zložte rovnaké zapečatené surové artefakty oboma spôsobmi a porovnajte.

**Známy limit.** Časť nenesie žiadne dôkazy o transformácii, takže `combine` nemôže premietnuť rozloženie jedného zlomku zdroja na iný: odmieta častice zlúčené pod rôznymi koreňmi pokladnice vpredu (`partial-checkout-roots-differ`). Hosťovaní bežci sa odhlasujú pod jednou cestou, takže úlomky sa tam nikdy nelíšia. Premenná úložiska, ktorá odosiela testovacie fragmenty žiadosti o stiahnutie do slotov, ktoré sú vo vlastnej réžii (vypnuté od 28. 10. 2026), ich spúšťa rôznymi cestami: zapnutá, úloha pokrytia každej takejto žiadosti o stiahnutie zlyhá s týmto odmietnutím, kým častice nenesú tento dôkaz (`docs/ops/RUNNER_BOX.md`).

Je známy jeden prípad, ktorý mení počet vykonaní: vzorka na úrovni funkcie (bez detailov bloku), ktorá nesie počet. V8 hlási funkcie bez detailov bloku iba vtedy, keď sa nikdy nespustili a žiadna s počtom sa neobjavila v 171 000 skutočných vzorkách funkcií; prírastkové zlúčenie by zachovalo počet prvých dvoch takýchto vzoriek, takže výsledok by závisel od toho, ktoré vzorky sa stretnú ako prvé.

### Práca: `quality-extended`

Zmiešaná úloha bez `continue-on-error` na úrovni úlohy: krok, ktorý prejde `--ratchet` zlyhá pri meranej regresii vs `quality-baseline.json`. Iba `check:circular-deps` a krok inštalácie skenera sú odporúčané (kroková úroveň `continue-on-error: true`). Externé skenery sa inštalujú cez `gh release download`; `check:secrets` samovoľne preskočí (výstup 0), keď chýbajú gitleaks, zatiaľ čo `check:vuln-ratchet`, `check:workflows` a `check:openapi-breaking` zlyhajú, keď ich meranie chýba.

| Skript                   | Potvrdzuje                                                                                                                                                                                                                    | Blokovanie                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:circular-deps`    | Žiadne kruhové závislosti (dpdm)                                                                                                                                                                                              | **Poradný**                                         |
| `check:bundle-size`      | Veľkosť zväzku nepresahuje uzáver; zlyhá aj nemerateľná veľkosť                                                                                                                                                               | **Blokovanie pomocou --ratchet**                    |
| `check:secrets`          | Tajné skenovanie (gitleaks) — preskočí, ak binárne chýba                                                                                                                                                                      | **Blokovanie pomocou --ratchet**                    |
| `check:vuln-ratchet`     | Chyby v závislosti (osv-scanner) neregresujú — `--ratchet` zlyhá ako INCOMPLETE (výstup 2), ak nie sú zmerané                                                                                                                 | **Blokovanie pomocou --ratchet**                    |
| `check:workflows`        | Prachnutie pracovného toku (actionlint + zizmor); skenery missing/broken, neplatné hlásenia alebo chýbajúca základná čiara račne zlyhajú ako INCOMPLETE. Platné zistenia sa riadia vybranou politikou strict/advisory/ratchet | Vyžaduje sa vykonanie; blokovanie račne zizmor v CI |
| `check:openapi-breaking` | Verejná zmluva API proti potvrdeniam pripnutej udalosti (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); požadované meranie zlyhá zatvorené                                            | **Blokovanie pomocou --ratchet**                    |

#### Pokrytie tajných skenov a história Git

`check:secrets` prehľadá ohraničený zoznam adresárov (`SECRET_SCAN_DIRS`) plus v dočasnom adresári sledované súbory v koreňovom adresári úložiska. Zoznam obsahuje `tests/` a `docs/`. Dočasný koreňový adresár udržuje `node_modules/` a všetky ostatné adresáre mimo dosahu, takže brána zostáva v rámci časového rozpočtu úlohy. Regresný test zlyhá, keď jedno z týchto umiestnení vypadne zo skenovania. Známe falošné hodnoty v testovacích prípravkoch a príkladoch dokumentácie sú uvedené jednotlivo v `.gitleaks.toml`, každá so svojím dôvodom; nová hodnota sa stále počíta ako nález.

Celá história Git je** nie** skenované podľa plánu. Skenovanie pracovného stromu CI pokrýva všetky vyššie uvedené sledované miesta a skenovanie `--staged` pred vykonaním zadávania pokrýva rozpracované súbory každého odovzdania, ale ani jedno nepotvrdzuje historické pokrytie. Opakujúca sa prechádzka históriou `gitleaks git` by preskenovala každú historickú škvrnu pri každom behu, potrebovala by svoju vlastnú základnú líniu pre testovacie prípravky, ktorých cesty sa odkedy boli spáchané, zmenili a rastie bez hraníc s rastom histórie; že priebežné náklady na túto bránu neboli akceptované. Ak je v histórii podozrenie na únik, spustite `gitleaks git` lokálne proti dotknutému rozsahu a otočte poverenie.

### Práca: `docs-sync-strict`

Spúšťa zmeny dokumentov alebo kódu v povolených PRs na `main` alebo `release/**`. Pri zlyhaní sa bloky spájajú. Úloha `docs-gates` v `quality.yml` tiež spúšťa `check:docs-all` pre tieto zmeny.

| Skript                         | Potvrdzuje                                                                                                                                                        | Blokovanie                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | Metabrána, ktorá postupne spúšťa 6 podbrán                                                                                                                        | áno                         |
| ↳ `check:docs-sync`            | Konzistencia verzie CHANGELOG a OpenAPI, prísne zrkadlenie `llm.txt` keď PR upravuje koreňový adresár, a úplné kontroly zrkadla v režime uvoľnenia                | áno                         |
| ↳ `check:docs-counts`          | Počty v próze (počet poskytovateľov, počet migrácií atď.). Dva režimy: `pr` na funkcii PRs, `release` inde — pozri „Odvodené hodnoty“ nižšie                      | áno                         |
| ↳ `check:env-doc-sync`         | Každý env var v `.env.example` je zdokumentovaný v tabuľke dokumentov a naopak                                                                                    | áno                         |
| ↳ `check:deprecated-versions`  | Verzie príznakov explicitne priradené k OmniRoute (3.6.xa staršie). Ignoruje dátumy.                                                                              | Iba so `--strict`           |
| ↳ `check:doc-links`            | Interné odkazy na zníženie v dokumentoch sa rozlíšia na skutočné súbory (forma `[text]`/`(path)` )                                                                | áno                         |
| ↳ `check:fabricated-docs`      | V kódovej základni existujú trasy, env vars, príkazy CLI, názvy hákov a cesty k súborom citované v dokumentoch. Tvrdá brána cez `--strict`; soft-fail bez vlajky. | Áno (cez `--strict` v CI)   |
| `check:cli-i18n`               | Klávesy CLI `t()` existujú v `bin/cli/locales/en.json` (oba režimy); Parita pt-BR / zh-CN / zh-TW so `en.json` iba v režime uvoľnenia                             | áno                         |
| `check:openapi-coverage`       | OpenAPI spec pokrýva aspoň ratchetovú podlahu skutočných trás                                                                                                     | áno                         |
| `check:openapi-security-tiers` | Anotácie bezpečnostnej úrovne v `openapi.yaml` sú konzistentné s klasifikáciami `routeGuard.ts`                                                                   | **Blokovanie (jeden smer)** |
| `check:openapi-routes`         | Každá cesta v `openapi.yaml` sa mení na skutočný `route.ts` (antihalucinácia)                                                                                     | áno                         |
| `check:docs-symbols`           | Každý odkaz `/api/...` v `docs/**/*.md` sa mení na skutočný `route.ts` (antihalucinácia)                                                                          | áno                         |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — poradenské na PRs (zrkadlá sú osviežené vlnou prekladu), prísne na push a nočné                                    | **Poradný** na PRs          |

#### Zrkadlá prekladu sú odvodené súbory (režim PR vs režim uvoľnenia)

Vlna prekladu (`docs/i18n-*` / `chore/i18n-*`, vrátane plánovaného `i18n-mirror-refresh.yml`) a obnova vydania prepisujú preložené zrkadlá a `.i18n-state.json`. Funkcia PRs, ktorá mení koreňový adresár `llm.txt` tiež odovzdáva svoje mechanické kópie. Zrkadlové brány riešia svoj režim cez `scripts/check/lib/gateMode.mjs` v tomto poradí, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, potom udalosť Actions. Lokálne beží predvolene na `release`.

- `check:docs-sync` spustí každú kontrolu v režime uvoľnenia. Režim PR kontroluje verzie package.json/OpenAPI, hlavičky koreňového CHANGELOG a nahradené dokumenty. Hlavná vetva deklarovaná ako autor prekladu v `config/quality/derived-paths/*.json` vykonáva obe kontroly zrkadla prísne. PR, ktorý upravuje `llm.txt` alebo jeho kópie, vykonáva prísnu kontrolu `llm.txt` a PR, ktorý upravuje preložené zrkadlá CHANGELOG vykonáva prísnu kontrolu CHANGELOG. Obe úlohy dokumentov používajú ako základ rozdielov prvého rodiča odovzdania zlúčenia Actions PR. Keď PR zmení koreň `llm.txt`, spustite `node scripts/i18n/sync-llm-mirrors.mjs` a potvrďte jeho výstup so zmenou koreňa. Pre ostatné PRs kontrola konzistencie toleruje zdedený `llm.txt` drift, keď existuje každé zrkadlo, ponecháva svoj oddeľovač `---` a nesie buď koreňové telo, alebo telo zdieľané väčšinou zrkadiel.
- `check:pr-derived-paths` povoľuje tieto mechanické kópie spolu s koreňovou zmenou `llm.txt`, keď sa potvrdené kópie zhodujú s výstupom kopírky zo základných verzií, vrátane ich hlavičiek miestnych nastavení. Ostatné preklady sa riadia existujúcimi pravidlami odvodenej rodiny.
- Hák pred potvrdením spustí `check-docs-sync.mjs --mode=pr` pretože obyčajné lokálne spustenie je predvolene v režime uvoľnenia, kde zastarané zrkadlo zdedené zo základne zablokuje každé nasledujúce potvrdenie, kým sa nespustí vlna prekladu. Rovnaké pravidlo platí pre každú bránu s ohľadom na režim, ktorá je spustená pomocou háku Husky, pričom hák prechádza cez `--mode=pr` a behy v režime uvoľnenia poskytujú prísny verdikt.
- Testy zrkadlových jednotiek obsahu (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) Režim vydania — presadzuje každé miestne nastavenie. Režim PR uplatňuje iba zrkadlá, ktoré sú aktuálne s anglickým zdrojom podľa `.i18n-state.json` (celý súbor alebo hash zaznamenanej sekcie testovacích pinov) a preskakuje zastarané s odôvodnením. Kontroly pôvodu `target_hash` prebiehajú pre každé miestne nastavenie v oboch režimoch. Čerstvosť je za `##` plus priestorová sekcia, jednotka `run-translation.mjs` hash; dlhá sekcia (súpis brány tohto súboru je približne polovica) znamená, že akákoľvek úprava v ňom ponechá tieto zrkadlá zastarané a ich tvrdenia v režime PR preskočia do ďalšej vlny. Kotva, ktorú anglický zdroj už neobsahuje, spadá späť do porovnania celého súboru.
- `i18n translation drift` — poradenstvo na PRs, prísne na tlačenie, nočné a uvoľnenie rez, takže zastarané zrkadlo nemôže byť odoslané vo verzii.

`scripts/i18n/sync-llm-mirrors.mjs` (tiež exportované ako `syncLlmMirrors()`, so `--dry-run`) prepíše `llm.txt` zrkadlá do PR, ktoré zmení ich zdroj. Spustí ho aj aktualizácia vydania, vlna prekladu a naplánované `i18n-mirror-refresh.yml`. Plánované obnovenie deteguje zdedený posun pomocou suchého chodu a synchronizuje kópie pred `check:docs-all`.

Vygeneruje sa dvanásť README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ich všetky regeneruje). Každý má test jednotky porovnávania bajtov (`tests/unit/docs/readme-*-svg.test.ts`, úloha `test-unit`), ktorý zlyhá, keď je potvrdený súbor v režime uvoľnenia zastaraný; v PR, `check:generated-artifacts` posudzuje a SVG úpravy PR a posun základne je ponechaný na obnovenie vydania (pozri [Generované súbory a odvodené základné línie](#generated-files-and-derived-baselines-written-at-release) ) — a `check:docs-counts` čítajú kanonické čísla z ich uzlov `<text>` — čo je dôvod, prečo krok obrysu zachováva každý načrtnutý reťazec v súbore ako neviditeľný `<text>`. Kontrola kanonických čísel SVG číta súbory uvedené v `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` a `tier-flow-light.svg`; tvrdenia o voľnom čase, o vstupe do katalógu, o opakovanom fonde a o faktoroch hodnotenia tiež čítajú `promise-pillars.svg`, `free-tier-budget.svg` a `strategies-grid.svg`. Počty, ktoré tieto generátory čerpajú (celkový počet poskytovateľov, nástroje MCP, stratégie smerovania, poskytovatelia bez obmedzenia, ...) pochádzajú zo snímky faktov `docs/reference/derived-facts.json` až po `scripts/docs/readmeFacts.mjs`, nie z literálov, takže pri regenerácii diagramu na ľubovoľnej vetve sa reprodukuje potvrdený súbor. `free-tier-budget.svg` čerpá svoje riadky z rovnakej snímky (`code.freeTierBudget`, katalógový súhrn záznamov skúmania faktov), takže zmena na `FREE_MODEL_BUDGETS` sa na kartu dostane pri ďalšom obnovení namiesto sfarbenia CI na červenú.

### Odvodené hodnoty: režimy brány `pr` a `release`

Funkcia PR nikdy nezapisuje hodnotu, ktorá závisí od stavu jej základne: poskytovateľ, migrácia, počet nástrojov MCP a stratégie, čísla README SVG, prehľad faktov. Jeden krok prepočíta všetky z nich, `npm run release:refresh-derived`, spustené vydaním a nočným odvodeným obnovovaním PR. Takže** medzi vydaniami je základňa dizajnom za živým kódom** a brána alebo test, ktorý porovnáva strom so živým kódom, by bol červený na každom PR potom, čo súrodenec pridal poskytovateľa. Brány, ktoré posudzujú odvodené hodnoty, preto bežia v jednom z dvoch režimov, vyriešených pomocou `scripts/check/lib/gateMode.mjs` (prvý zápas vyhráva):

1. `--mode=pr|release` na príkazovom riadku;
2. premenná prostredia `OMNIROUTE_GATE_MODE` (`pr` alebo `release`);
3. automatické, z udalosti GitHub Actions: `pull_request`, ktorého hlava nie je `release/v*`, `merge_group`, alebo stlačenie na `omni-queue/**` → `pr`; všetko ostatné (push, plán, odoslanie, vydanie PR `release/v* → main`, akékoľvek lokálne spustenie) → `release`.

Čo `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) zlyhá v každom režime:

| Režim     | Zlyhá                                                                                                                                                                                                                                                                                                                                                                                                                                  | Potrebuje živé fakty |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `release` | Každá kontrola, prísna rovnosť s faktami zozbieranými zo stromu (správanie brány vždy): zastaraný počet, verzia, spodná hranica pokrytia alebo číslo SVG je posun STRICT                                                                                                                                                                                                                                                               | áno                  |
| `pr`      | Iba to, čo zmena urobila, sa porovnalo so základom PR s rovnakými extraktormi nárokov: (1) riadená hodnota, ktorá neexistovala v základni pre túto kontrolu a súbor („PR upravila spravované číslo — obnovila riadok na základný text“); (2) požadovaný nárok, ktorý základňa niesol a hlava stratila. Invarianty obsahu, ktoré nepotrebujú žiadne fakty, bežia ako v režime vydania; kontroly len na uvoľnenie sú uvedené a vynechané | Nie                  |

Súbory s pokynmi agenta nesú** č** odvodený počet vôbec: `AGENTS.md`, `llm.txt` (a jeho kópie `docs/i18n/*/llm.txt` ), vidlica bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` a každé `skills/*/SKILL.md` ukazujú na zdroj (napríklad `ROUTING_STRATEGY_VALUES` v `src/shared/constants/routingStrategies.ts`) a namiesto toho na `npm run facts`. Invariant „Žiadne odvodené počty (súbor inštrukcií agenta…)“ zlyhá pri počítaní (poskytovatelia, migrácie, nástroje a rozsahy MCP, stratégie smerovania, faktory skórovania, balíky režimov), takže obnovenie vydania nikdy nemusí prepisovať súbor inštrukcií.

V režime `pr` môžu vetvy zapisovača upravovať spravované hodnoty: `chore/derived-*` (nočné obnovenie PR), `release/v*` a vlny prekladu `docs/i18n-*` a `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Dávky frontu (`merge_group`, Mergify drafts, `omni-queue/**`) sa znova neposudzujú: sčítavajú PRs brány, ktoré už boli hodnotené, jednu po druhej.

Výstupné kódy: `0` clean · `1` STRICT drift (alebo jemný drift s `--strict`) alebo porušenie spravovanej hodnoty · `2` infraštruktúra — fakty o kóde nebolo možné zhromaždiť (sonda tsx zlyhala alebo vypršal časový limit; časový limit je `OMNIROUTE_FACTS_TIMEOUT_MS`, predvolená základňa 600 000 ms sa nedá vyriešiť) alebo, v CI, rozdiel PR. Výstup 2 nikdy nie je rozdiel v dokumentácii: znova spustite úlohu alebo opravte prostredie.

Kde beží každý režim:

| Kde                                                                                                       | Režim                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcia PR — `ci.yml` úloha `docs-sync-strict`, `quality.yml` krok "Presnosť dokumentov"                  | `pr` (automatické); úloha prejde základom ako `BASE_SHA` a odhlási sa pomocou `fetch-depth: 2`                                                                                                                    |
| `merge_group`, `omni-queue/**` kandidáti, úplný zoznam brán zlúčeného vlaku                               | `pr`                                                                                                                                                                                                              |
| Uvoľnenie PR (`release/v* → main`), tlačenie, plánované a manuálne spustenie                              | `release`                                                                                                                                                                                                         |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                              | položky HARD bežia so `OMNIROUTE_GATE_MODE=pr` ("zlomila sa základňa?"); položka DRIFT `derived-refresh` spúšťa `npm run release:refresh-derived -- --check` (prísne zobrazenie, nikdy neotvorí základnú červenú) |
| Uvoľnenie (`/generate-release` fázy 0a a 1; zapojenie zručností je samostatná zmena schválená vlastníkom) | `npm run release:refresh-derived` zapisuje odvodené súbory; vlastné kontroly vydania PR sa potom spustia v režime `release`                                                                                       |
| `nightly-derived-refresh.yml` (denne, najvyššie `release/vX.Y.Z`, preskočené pri zmrazení vydania)        | `npm run release:refresh-derived -- --profile=nightly`; na rozdiele ponecháva ONE PR otvorené od `chore/derived-refresh`; nikdy nesplynie                                                                         |

Príkazy za tým:

- `npm run facts` vypíše každé odvodené číslo ako JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` vypíše jednu hodnotu, `--snapshot` načíta potvrdenú snímku namiesto živého stromu. Výstup 2, keď nie je možné zhromaždiť fakty.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) prepočíta odvodené súbory v jednom prechode, v tomto poradí (identifikátory krokov pre `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snímka), `docker-pulls`, `numbers` (plán prepísania brány počítaní aplikovaný na dokumenty, potom prenesené do ich zrkadiel `docs/i18n/` ), `readme-diagrams`, `skills` (vygenerované `SKILL.md`, `e2e-timings` ), kým sa nevygeneruje `en.json` `ui-keys` (vypadne kľúče `syncE2eTimings` a `--rewritten-since=<ref>` — predvolene `origin/main` — znova zaradí anglické hodnoty prepísané od posledného vydania; hodnoty sa preložia v rovnakom spustení backendom nakonfigurovaným v prostredí alebo v `.env` (`OMNIROUTE_TRANSLATION_*`, čítajú sa iba tieto kľúče) alebo pomocou nástroja Google. Bez backendu nikdy nepreskočí, nezapíše kľúče vydania a `--allow-untranslated` night zapíše ich úmyselne), `__MISSING__` a `llm-mirrors` (po zápise musia prejsť `check:generated-artifacts` a `verify-generated` v režime uvoľnenia; preskočené v `--check` a keď `--only` `check:agent-skills-sync` ; zlyhanie je exit 2). Krok `changelog` je voliteľný (`--with-changelog`, iba profil vydania). `--profile=nightly` sa nikdy nedotkne nároku na verziu. So `-- --check` nezapíše nič a ukončí 1, keď by sa ktorýkoľvek súbor zmenil alebo spravovaná hodnota potrebuje manuálnu úpravu (uvádza oboje); exit 2 pri zlyhaní infraštruktúry. `--json` vypíše výsledok ako JSON. Krok `docker-pulls` spočítava počty ťahov `diegosouzapw/omniroute` a `cheaperinference/omniroute` na Docker Hub a zapíše naformátovaný odznak do `docs/badges/docker-pulls.json`. Krok sa v `--check` preskočí a obnova pokračuje s neporušeným existujúcim súborom odznaku, ak požiadavka Docker Hub zlyhá.
- `docs/reference/derived-facts.json` je snímka skutočností, ktoré sa použili pri poslednom obnovení. Píše to len refresh. Generátory README SVG ho prečítajú a testy jednotky času PR porovnávajú potvrdené dokumenty a vygenerované súbory s ním — nikdy so živým kódom. Jediným živým porovnaním balíka je "aktualizácia vydania uzatvára cyklus" v `tests/unit/check-docs-counts-sync.test.ts`: so skutočnými faktami plán prepísania obnovenia aplikovaný v pamäti nezanecháva žiadny posun STRICT, ktorý nehlási, a preplánovanie nič nezmení.

Ak chcete reprodukovať lokálne (predvolené lokálne spustenie je `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez rozlíšiteľného základu (žiadne `BASE_SHA`/`BASE_REF`, žiadne lokálne `origin/release/v<version>`) miestne spustenie `pr` vypíše varovanie a preskočí rozdiel namiesto zlyhania.

### Práca: `i18n-ui-coverage`

| Skript                              | Potvrdzuje                                                                                                                                                                                                        | Blokovanie                |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (v riadku) | Pokrytie kľúčom UI i18n je 65 % ≥                                                                                                                                                                                 | Áno (oba režimy)          |
| `check:ui-icu`                      | Každá správa každého katalógu UI sa kompiluje pomocou `IntlMessageFormat`                                                                                                                                         | Áno (oba režimy)          |
| `check-ui-value-drift` (v riadku)   | Prepísaná angličtina** hodnotu** nezanechá za sebou žiadny zatuchnutý preklad                                                                                                                                     | Áno (iba režim uvoľnenia) |
| `check-new-key-coverage` (v riadku) | A** nové** Anglický kľúč je preložený v každom jazyku — a značka `__MISSING__:` je odmietnutá                                                                                                                     | Áno (iba režim uvoľnenia) |
| `check-key-completeness` (v riadku) | Každý katalóg UI (a pri `--catalog=cli` každý katalóg CLI ) nesie presne kľúčovú sadu svojho `en.json`; v režime `pr` sa každý katalóg PR zmenil proti sebe na základni zlúčenia                                  | Áno (oba režimy)          |
| `check-translation-ratio`           | Skutočný pomer prekladu na miestne nastavenie (identický s angličtinou / zástupný symbol / chýbajúce listy mimo zoznamu povolených) nesmie presiahnuť `config/quality/i18n-translation-baseline.json` + uvoľnenie | Áno (iba režim uvoľnenia) |

Potrebuje `fetch-depth: 0` — brána posunu hodnoty sa líši `en.json` oproti zlučovacej základni.

**Dva režimy (od 2026-11-13).** Funkcia PR pridáva alebo prepisuje kľúče v `en.json` (a `bin/cli/locales/en.json`) a nedotýka sa žiadneho iného miestneho nastavenia; `check:pr-derived-paths` (job `pr-test-policy`, rodina `config/quality/derived-paths/translation.json`) zlyhá pri funkcii PR ktorá to robí. Ostatné miestne nastavenia sú dokončené raz za vydanie pomocou `release:refresh-derived`, ktoré volá `syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (pridať chýbajúce kľúče, orezať vynechané, označiť preklady prepísanej angličtiny pomocou `rewrittenSinceRef`, preložiť) alebo prekladovou vlnou. Brány čítajú režim z `scripts/check/lib/gateMode.mjs`: v režime `pr` (funkcia PRs, `merge_group`, `omni-queue/**`) brány režimu uvoľnenia nad vytlačia `SKIP reason=pr-mode` a ukončia 0; v režime `release` (vydanie PR, stlačí na `main`, `workflow_dispatch`, lokálne beží) sú prísne ako predtým a pri vydaní PR tí, ktorí si uvedomujú rozdiel, dostanú `BASE_REF=origin/main`, takže posudzujú každý kľúč, ktorý cyklus pridal alebo prepísal. Ukážte si verdikt feature-PR lokálne pomocou `--mode=pr`.

PR, ktorý stále mení miestne katalógy v režime `pr` (vlna prekladu, obnova vydania, oprava len pre preklad), sa nepreskočí: `check-key-completeness` posúdi každý zmenený katalóg oproti rovnakému katalógu na zlučovacej báze (`scripts/i18n/lib/touched-catalogs.mjs`) a zlyhá na kľúči, ktorý katalóg stratil, chýba kľúč `en.json`, skutočný preklad sa zmenil na značku `__MISSING__:` alebo do anglického textu, ktorý už neinterpoluje hodnotu placeholders/tags, PR a dotyk. Nový katalóg v PR musí obsahovať celú sadu kľúčov `en.json`. To pokrýva, pre katalógy, PR, čo by videl pomer a brány parity CLI.

Testy jednotiek lokálnej parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) sa riadia rovnakými režimami až do `tests/_helpers/localeParityMode.ts`: v režime `pr` preskakujú výrazy parity kľúčov a ponechajú na uvoľnenie obnovenie zástupnej parity kľúčov, ktorých angličtina sa zmenila od základne zlúčenia (každý kľúč, keď ho plytká pokladňa úlohy testu jednotiek nedokáže prečítať). Tým pomocníkom je** iba** podmienené preskočenie schváleného režimu: `check:test-masking` počíta `.skip(` a `{ skip: true }`, ale nie vypočítané `{ skip: "<reason>" }` ktoré vráti, takže `tests/unit/locale-parity-mode.test.ts` pripne zoznam testov, ktoré ho môžu použiť — pridanie jedného je skontrolovanou úpravou tohto zoznamu.

#### `check-ui-value-drift` — stale-translation gate

Zachytáva jednu regresiu i18n, ktorú ostatné brány štrukturálne nevidia: anglická hodnota je prepísaná a preklady odvodené z _predchádzajúcej_ angličtiny zostávajú pozadu, takže používatelia, ktorí nie sú v angličtine, pokračujú v čítaní sebavedome formulovanej, teraz nesprávnej kópie.

Toto bolo skutočne odoslané. `oauthModal.googleOAuthWarning` bolo prepísané, keď pristál pomocný prihlasovací program Antigravity (#5203);** 39 zo 43 miest** stále text oznamujúci operátorom, aby „skopírovali celé URL a vložili ho nižšie“ — tok, ktorý pre daného poskytovateľa nemožno dokončiť. Až do #8463 to zostalo nepovšimnuté, pretože:

- `sync-ui-keys` vyplní iba kľúče, ktoré sú** neprítomný** , nikdy také, ktoré sú** zatuchnutý** ;
- `check-ui-keys-coverage` počíta kľúčovú _prítomnosť_, takže zastaraný preklad sa považuje za pokrytý;
- `check-translation-drift` sleduje dokumentáciu `docs/i18n/<locale>/**.md` zrkadlí — nikdy nečíta `src/i18n/messages/*.json`. Beží v úlohe `docs-sync-strict`: poradenské na PRs, prísne na push a nočné; vlna prekladu osviežuje zrkadlá, nie funkcia PR.

**Zohľadňujúce rozdiely, nie sú podporované základnou líniou.** Porovnáva `en.json` na zlučovacej báze s pracovným stromom; pre každý kľúč, ktorého anglická hodnota sa zmenila, je každé miestne nastavenie, ktoré stále obsahuje nedotknutý preklad, zastarané. Toto schválne** zmrazí už existujúci dlh** — a diff nedokáže odhaliť, z ktorej starej angličtiny pochádza dlhoročný preklad, takže brána posudzuje len to, čoho sa aktuálna zmena dotýka. Alternatíva (základná hodnota hash na kľúč) by stála súbor generovaný ~ 600 KB, čo je 3 × najväčšia existujúca základná hodnota, ktorá by sa šírila na každom i18n PR.

Dva spôsoby, ako to uspokojiť:

1. aktualizovať dotknuté preklady, príp
2. nastavte ich na `__MISSING__:<new english>` — runtime potom obsluhuje opravenú angličtinu (`src/i18n/request.ts::deepMergeFallback`, #7258) a kľúčové fronty na preklad.

Ak je reťazec** význam** zmenil, preferuj** premenovanie kľúča** : nový kľúč nemôže zdediť zastaraný preklad. To je použitý vzor #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Ukončí 0 s `SKIP reason=base-unresolved` keď sa nedá prečítať základný katalóg (plytký klon bez základného ref), zrkadlenie `check-openapi-breaking`. Len režim uvoľnenia: funkcia PR prepíše angličtinu a zastaví sa tam; obnova vydania označuje preklady, ktoré po sebe zanechala (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Práca: `i18n`

Plná validačná matica i18n (jedna úloha na miestne nastavenie). Celá práca je poradenská.

| Skript                          | Potvrdzuje                                  | Blokovanie                                            |
| ------------------------------- | ------------------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | Úplnosť prekladu podľa miestneho nastavenia | **Poradný** (`continue-on-error: true` na celú prácu) |

### Práca: `pr-test-policy`

Beží len na žiadosti o stiahnutie.

| Skript                 | Potvrdzuje                                                                                                                                | Blokovanie |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs, ktoré menia produkčný kód v `src/`, `open-sse/`, `electron/` alebo `bin/` musia zahŕňať alebo aktualizovať testy (tvrdé pravidlo #8) | áno        |
| `check:test-masking`   | Zmenené testovacie súbory neznižujú čistý počet tvrdení ani nepridávajú tautológie `assert.ok(true)`                                      | áno        |
| `check:pr-evidence`    | PR body cituje test/VPS dôkazy pre zmenu (mechanizuje Hard Rule #18 grepovaním PR prose — fragile, pozri Backlog)                         | áno        |

### Práca: `test-vitest`

Beží po `build`. Pri zlyhaní sa bloky spájajú.

| Suita            | Potvrdzuje                                   | Blokovanie                                                                                                 |
| ---------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | áno                                                                                                        |
| `test:vitest:ui` | UI testy komponentov — vitest runner         | **Blokovanie** — už existujúce zlyhania sú v `vitest.config.ts` explicitne vylúčené; nové zlyhania zlyhajú |

### Práca: `test-doc-pinned`

Spúšťa sa na vyžiadanie bez kódu, ktorý mení dokumenty alebo katalógy správ (`code != 'true'` a `docs == 'true'` alebo `i18n == 'true'`). Bloky sa pri zlyhaní zlúčia (podmienka prijatia `pr-without-code`, ktorá odráža `if` úlohy).

Takáto PR preskočí jednotky, Vitest a integračné úlohy, ale niektoré testy čítajú dokument alebo katalóg ako súbor (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 28. 11. 2026 bežali iba v dávke omni-queue, kde dokument PR, ktorý zlomil jeden, zmenil celú dávku na červenú.

| Skript                                        | robí                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Uvádza zoznam sledovaných testovacích súborov, ktoré pomenúvajú zmenený dokument alebo katalóg alebo adresár, ktorý ich obsahuje           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Spustí tento zoznam pomocou príkazov `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` a `test:vitest:ui`, čítať z `package.json` |

Zmenené súbory sa načítajú z potvrdenia o zlúčenie žiadosti o stiahnutie, prvý rodič proti zlúčeniu (`git diff --name-only --no-renames HEAD^1 HEAD`): čo zmení PR na vrchole základného tipu, s oboma cestami premenovania. Úloha nepomenuje žiadnu udalosť SHA a nevyzdvihne nič a zlyhá, ak checkout nie je zlúčením dvoch rodičov.

Test pomenúva súbor podľa literálu cesty, podľa importu (relatívneho alebo cez aliasy `@/` a `@omniroute/open-sse/` ) alebo podľa šablóny s interpoláciou, ktorej statický adresár sa počíta (`docs/i18n/${locale}/...` names `docs/i18n`). Nasleduje jedna úroveň pomocníkov: netestovací modul pod `tests/` alebo `scripts/`, ktorý pomenuje zmenený súbor, pripojí každý test, ktorý ho importuje, alebo pomenuje jeho cestu. Chyba výberu na strane spustenia testu. Súbor, ktorý žiadna sada tejto úlohy nezhromažďuje (špecifikácia e2e, test podbalíka), je uvedený v súhrne úlohy a nespustí sa.

Prázdny výber ukončí úlohu pred akoukoľvek inštaláciou. S kódom v rozdiele úloha preskočí: úlohy jednotky, Vitest a integrácie spustia každý test.

Čo výber stále nevidí, a preto stále beží iba v dávke:

- dokument dosiahnutý prostredníctvom dvoch alebo viacerých pomocných modulov (pomocník pomocníka);
- dokument načítaný skriptom, ktorý test vytvorí, bez pomenovania cesty skriptu ako doslov, alebo modulom pod `src/` alebo `open-sse/`, ktorý test importuje.

### Nočné pracovné postupy (plánované, poradenské)

Tieto bežia podľa plánu cron (a `workflow_dispatch`), nikdy nie podľa PRs. Všetky sú poradné.

| Pracovný postup        | Potvrdzuje                                                                                                                                                        | Blokovanie  |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | rýchle testy vlastností s náhodným počtom semien + vysokým počtom                                                                                                 | **Poradný** |
| `nightly-resilience`   | halda-growth gate, chaos error-injection, k6 load/soak                                                                                                            | **Poradný** |
| `nightly-llm-security` | promptfoo ochrana vstrekovania (režim blokovania) sondy + garak (vynechané bez tajného tajomstva poskytovateľa)                                                   | **Poradný** |
| `nightly-schemathesis` | OpenAPI kontrakt fuzzing (schéma) oproti živému OmniRoute s použitím `docs/openapi.yaml` — povrchových porušení špecifikácií / nespracovaných 500 s (8. fáza B.4) | **Poradný** |
| `nightly-mutation`     | Skóre testovania mutácií Stryker na rýchlej jednotkovej dráhe — prežívajúcich mutantov na povrchu slabé tvrdenia                                                  | **Poradný** |
| `nightly-compat`       | Matica kompatibility uzlov v rámci podporovaných rozsahov `engines.node`                                                                                          | **Poradný** |

Release-Green (`nightly-release-green.yml`) tiež spúšťa `check:fresh-install-natives` vo svojich plánovaných pohyboch, nikdy nie na stlačenie. Rieši naše deklarované závislosti tak, ako to robí `npm install -g omniroute`, bez nášho lockfile alebo `overrides` a nesťahuje žiadny balík. Natívny balík, ktorý sa rozlišuje na niekoľko verzií, je HARD. Uvedený je iba natívny balík novší ako `package-lock.json`. Keď sa npm nevyrieši, položka sa vykáže ako DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` ponecháva `ci.yml`, `preview-artifact.yml`, Release-Green a `preflight-build.sh` v balíku, ktorý `npm-publish.yml` dodáva: rovnaké skripty, ktoré menia jeho obsah, v rovnakom poradí a rovnaké možnosti zavádzania. `check:pack-boot` vygeneruje príkazy CLI pre svoj vlastný balík a potom obnoví potvrdené súbory.

Základné línie výkonu (hromada, TTFB, čas zostavenia) sa zaznamenávajú, nie sú hradené: pozri [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

### `check-key-completeness` — kľúč-set paritná brána

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, práca `i18n-ui-coverage`). Porovná sadu kľúčov listu každého `src/i18n/messages/<locale>.json` so `en.json` a zlyhá na akomkoľvek chýbajúcom alebo extra liste bez ohľadu na to, kedy bol kľúč pridaný. Zástupné symboly `__MISSING__:` sa počítajú ako prítomné (ich obsah je záležitosťou pomerovej brány). Je absolútnym doplnkom dvoch brán diff-based/percentage : `check-ui-keys-coverage` presadzuje 80 % minimálnu hranicu na lokalitu (43 chýbajúcich klávesov z ~ 000 stále číta 99,7 %) a `check-new-key-coverage` posudzuje iba klávesy, ktoré PR pridáva k `en.json`. Dávka miestneho nastavenia sa vygeneruje zo `en.json` dňa, keď bola vetva prerušená, a prekladá sa niekoľko dní, kým základňa neustále pridáva kľúče; dávka PR sama nepridáva žiadny kľúč, takže obaja súrodenci zostali ticho, keď dávka 1 (#13044) pristála o 43 kľúčov v deviatich lokalitách a dávka 2 (#13660) o 10 kľúčov v ôsmich (2026-09-15). Opravte červenú pomocou `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` znamená, že zdroj ho zahodil — `sync-ui-keys` ho zahodil (`--prune-extra`, predvolené nastavenie). `--warn` správy bez zlyhania. `--catalog=cli` spustí rovnaké porovnanie cez `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroky žijú v práci `i18n-ui-coverage`. Absolútna kontrola je len v režime vydania: funkcia PR vidí `SKIP reason=pr-mode` a oprava sa spustí v obnove vydania alebo vlne prekladu, nikdy nie vo funkcii PR; PR, ktorý mení katalógy miestnych nastavení, má každý z nich namiesto toho posúdený podľa zlučovacej bázy (pozri "Dva režimy" pod úlohou `i18n-ui-coverage`).

### `check-new-key-coverage` — brána i18n s novým kľúčom

Súrodenec `check-ui-value-drift`. Ten zachytáva anglickú hodnotu, ktorá bola** prepísané** zatiaľ čo jeho preklady zostali pozadu; tento zachytáva anglický kľúč, ktorý bol** pridané** zatiaľ čo niektoré lokality ho nikdy nedostali.

`check-ui-keys-coverage` nevidí túto triedu: vynucuje si percentuálnu minimálnu hranicu na miestne nastavenie a jedenásť chýbajúcich kľúčov z 13 000 ~ ponecháva pokrytie na 99,9 %. Percentuálny podiel na jazyk nemôže vyjadriť „táto funkcia bola odoslaná nepreložená“ — celá funkcia môže pristáť v novom prostredí bez textu a číslo sa nikdy nepohne.

Incident, ktorý zakóduje: 3. fáza orchestračného plátna preložila svojich jedenásť kláves cez 42 miest, ktoré v tom čase existovali. O niekoľko hodín neskôr dávka v jazyku EÚ (#13044) prevzala repo do 51 miest a deväť nových používateľov (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ich nikdy nedostalo. `deepMergeFallback` nahrádza angličtinu za chýbajúci kľúč, takže režim zlyhania bol nepreložený UI skôr ako prázdny UI — skutočný a tichý svojou konštrukciou.

Rovnako ako jeho súrodenec** vedomý rozdielov** , porovnávajúc angličtinu na zlučovacej základni s pracovným stromom, takže existujúce medzery zostanú zmrazené a brána nepotrebovala žiadnu migráciu na zapnutie.

**Značka `__MISSING__:<english>` to nespĺňa (od 2026-09-17).** Kedysi to bolo zdokumentované odloženie — runtime sa vráti späť do správneho anglického —, kým osem funkcií PRs dňa 2026-09-16 nepridalo 61 kľúčov a označilo značku do všetkých 65 miest namiesto prekladu: táto brána akceptovala každé z nich, nič neblokovalo PRs a blokovacia brána reálneho prekladu potom zlyhala na 2pt.5 %BR tip pre všetkých > + 0,5). Značka sa teraz posudzuje ako chýbajúci preklad. Režim uvoľnenia len od 13. 11. 2026: funkcia PR vidí `SKIP reason=pr-mode` a pri uvoľnení PR (`BASE_REF=origin/main`) brána posúdi každú klávesu, ktorú cyklus pridal. Opravte červenú v obnove vydania alebo vlne prekladu pomocou `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` alebo všetkých miestnych nastavení paralelne so `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, oddelené-bezpečné, odmieta spustiť bez `OMNIROUTE_TRANSLATION_*` env). Kľúč, ktorý musí zostať anglický (pripnutý názov product/engine/flag ), patrí do `scripts/i18n/untranslatable-keys.json`, nikdy nie za značku. `vi` úplne zakáže značky (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkovacia skúšobná brána

Súbor v zozname `vitest.config.ts` `exclude` test, ktorý sa nespustí a komukoľvek, kto strom číta, vyzerá ako pokrytie. Za komentárom `// #8618 — pre-existing failure; remove this exclusion when fixed` sa nahromadilo 62 súborov. Vydanie #8618 bolo uzavreté 2026-08-11, zatiaľ čo zoznam, ktorý sledoval, sa rozrástol zo 45 záznamov na 62, pričom každý nový zdedil komentár poukazujúci na mŕtvy problém. Keď bol zoznam konečne zmeraný súbor po súbore (#13204),** 51 zo 62 prešlo proti aktuálnemu stromu bez zmeny zdroja** .

Brána vyžaduje každé vylúčenie, ktoré sa premietne do skutočného súboru, aby (a) pomenovalo problém so sledovaním a (b) sa objavilo v `config/quality/vitest-exclusions.json` s jeho nameraným stavom, takže pridanie jedného je skontrolovateľným rozdielom vo vyhradenom súbore a nie o jeden ďalší riadok v poli so 60 položkami. Zámerne znovu nespúšťa vylúčené testy — ktoré stoja ~ 10 minút a patria k pravidelnej úlohe; inventarizačné záznamy, kedy bola každá z nich naposledy meraná.
