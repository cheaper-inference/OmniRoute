# Quality Gates Reference (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dit document is de gezaghebbende referentie voor alle CI-kwaliteitspoorten in OmniRoute.
Het beschrijft elke poort, wat deze valideert, in welke CI-job deze wordt uitgevoerd, of deze
een ratchet-basislijn of een slaag/zak-beleid gebruikt en of deze de build blokkeert of adviserend is.

Zie voor een korte samenvatting en het beleid voor de allowlist de sectie "Quality Gates & Ratchets"
in `AGENTS.md`. Zie voor de kritische beoordeling, volwassenheidsclassificatie en toolagnostische
replicatieplanning van hetzelfde systeem het
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Poortinventarisatie en uitvoeringsprofielen

### Toelating van kandidaten

De CI en Quality Gates-workflows geven elk een stabiel oordeel: `Gate / CI` en `Gate / Quality`. Hun geversieerde toelatingsbeleid somt elke upstream-baan op zoals vereist of adviserend. Een toepasselijke vereiste taak moet slagen: ontbrekende, geannuleerde, overgeslagen, lopende en onbekende resultaten kunnen PASS niet vaststellen. Een geldige classificatie voor alleen documenten of alleen voor catalogi kan ervoor zorgen dat een codestrook niet van toepassing is; een PR zonder code is dan in plaats daarvan de `test-doc-pinned`-taak verschuldigd (voorwaarde `pr-without-code`); een concept- PR is geen geaccepteerde kandidaat. Een `hotfix` label doet geen afstand van bewijs.

Beide workflows omvatten PRs in main/release takken, pushes naar `main`, handmatige verzending en samenvoegingsgroepgebeurtenissen. Push, dispatch en merge-group voeren de volledige selectie uit. Pushs naar `release/**` starten ze niet (18-10-2026): elke verandering voerde de matrix al uit op zijn PR en de samengevoegde combinatie is de taak van Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks en merge-groepen gebruiken gehoste hardlopers voor taken die anders zelf-gehoste hardlopers selecteren; Er moet vóór de uitrol voldoende gehoste capaciteit worden geverifieerd.

Een gewone PR voert de snelle selectie uit. De `full-code`-lanen van het toelatingsbeleid (pakketartefact, Electron smoke, Bun SQLite, ecosysteem- en protocolclients) draaien alleen op een samenvoegwachtrijconcept of op een volledige run: `gh workflow run ci.yml --ref <branch>`. De integratiesuite (`test-integration`, twee scherven) verliet deze rijstroken op 28-11-2026 en draait op elke kant-en-klare code PR: terwijl deze alleen in de omni-wachtrijbatch draaide, was een PR die een integratietest verbrak op zichzelf groen en rood in de batch.

Browser E2E (`test-e2e`, nine shards, condition `e2e-surface`) liet ze op 29-11-2026 staan om dezelfde reden: #21442 veranderde een dashboardmodaal, sloeg E2E over op zijn eigen CI en faalde voor een specificatie in de omni-wachtrijbatch. Bij een volledige run wordt het nog steeds voor elke diff uitgevoerd met code die niet alleen uit tests bestaat. Een kant-en-klare PR voert het uit, en `Gate / CI` vereist het, wanneer de diff het E2E oppervlak raakt; andere PRs slaan het over. Het oppervlak is één classificatie-uitvoer, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), gelezen door zowel de `if` van de taak als de toelatingsvoorwaarde. Het leest wat de PR verandert bovenop de basistip: de bestanden van de merge commit die de run uitcheckt, tegen de eerste ouder (`scripts/quality/pr-merge-files.mjs`, doorgegeven met `--e2e-surface-from`). De andere vlaggen luiden `base.sha..head.sha`, en op een PR achter de basis vermeldt die diff ook, omgekeerd, wat de basis is veranderd sinds het vertakkingspunt (#21344, 103 commits achter: 333 bestanden tegen 8). Wanneer de lijst van de merge commit niet kan worden gelezen, is `e2eSurface` `true`. Het oppervlak:

- de interface: het `ui`-wijzigingsdomein (`src/app/(dashboard)/**` en `src/shared/components/**`), de rest van `src/app/**` zonder `src/app/api/**` en zonder de route-handlers (de pagina's buiten het dashboard, de lay-outs, `globals.css`, de foutpagina's) en de verkochte kit `packages/ui-kit/**`, in elk geval zonder hun tests en documenten;
- de vermeldingen waar elke pagina doorheen gaat: `src/proxy.ts` en `src/server/authz/**` (de authz-pijplijn bepaalt de toegang tot elke pagina, inclusief de weg naar `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (een bump van `next`, `react` of `@playwright/test` verandert de app of de eigen runner van de suite), `src/i18n/request.ts` en `src/i18n/routeNamespaces.generated.json`, zonder hun tests en documenten;
- de eigen bestanden van de suite: `tests/e2e/**` zonder de `*.test.*` bestanden daar (`ecosystem`, `protocol-clients` en `system-failover` behoren tot andere taken; Playwright's `testMatch` is `**/*.spec.ts`, dus wat telt zijn de specificaties en de modules ernaast die ze importeren), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` en `scripts/dev/run-next-playwright.mjs` (de server Playwright start).

Met opzet weggelaten, dus zo'n PR voldoet nog steeds als eerste aan de E2E specificaties in de omni-wachtrijbatch:

- alleen `package.json` : de scripts veranderen vaak en veranderen de app niet (een afhankelijkheidsbump verandert ook `package-lock.json`, wat telt);
- `public/**`: statische bestanden die de server gebruikt zoals ze zijn;
- `src/i18n/messages/**`: een diff die alleen uit de catalogus bestaat, is geen code, dus de build die de E2E-taak nodig heeft, wordt er niet voor uitgevoerd, en de vertaalgolf hoort bij de release;
- gedeelde hooks en winkels buiten deze paden: geen padvoorvoegsel scheidt ze af zonder een importgrafiek;
- backend-code: `src/app/api/**` en elke Next route handler (`route.ts`, `.tsx`, `.js`, `.mjs`) elders onder `src/app/**`, zoals `src/app/a2a/route.ts` en `src/app/healthz/route.ts`. Een handler onder `src/app/(dashboard)/**` blijft in het `ui` domein.

PRs die de negen scherven vóór `Gate / CI` verschuldigd zijn sinds deze toestand, naast kenmerk PRs op het oppervlak:

- de release PR naar `main`, zodra het concept verlaat: de merge commit draagt de hele cyclus;
- de sync-back PRs (`main` naar de volgende `release/vX.Y.Z`) waarvan de samenvoeging een interfacebestand of een van de bovenstaande vermeldingen oplevert;
- de robot PR van `chore/derived-refresh` wanneer deze `config/quality/e2e-timings.json` verandert.

Elke JSON bon identificeert de uitgecheckte SHA, de workflowrun en de poging. De CLI wijst een checkout/event SHA mismatch af. Workflowtests binden het beleidslidmaatschap aan de `needs` lijst van de vonnistaak, zodat een nieuwe of verwijderde rij niet stilletjes kan verdwijnen. De bonnen hebben betrekking op hun eigen workflow, niet op de publicatie, implementatie of op de interne onderdelen van een bestaande adviesscanner. Het activeren van beide chequenamen in filiaalregels is een afzonderlijke administratieve wijziging; het toevoegen van deze banen beschermt op zichzelf niet een vestiging.

### Wachtrij samenvoegen

> **19-11-2026: de samenvoegwachtrij voor samenvoegen is buiten gebruik gesteld** (beslissing van de eigenaar). `.mergify.yml` definieert niet langer een wachtrij en weigert de Mergify-opdrachten die een pull-verzoek samenvoegen of herschrijven. Release PRs wordt met de hand samengevoegd onder de repository-regelset "Vereist groene poorten voor de actieve release" (`Gate / CI` + `Gate / Quality`) totdat de omni-queue in de live-modus draait, en daarna via de omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). De hieronder beschreven workflowafhandeling van concepten samenvoegen is nog steeds in `ci.yml` en `quality.yml`, maar er wordt geen concept meer geopend.

Het `queue` label stuurt een PR naar de Mergify-wachtrij (`.mergify.yml`). Mergify opent een concept PR op een `mergify/merge-queue/` vertakking, CI voert daar de volledige selectie uit, en de originele PR wordt samengevoegd wanneer `Gate / CI`, `Gate / Quality` en `Merge integrity (changelog + generated skills)` passeren.

Na een dequeue wordt de PR bij een push niet altijd opnieuw in de wachtrij geplaatst. Reageer `@mergifyio queue` erop.

### PR title/body bewerkingen en retargets

`ci.yml`, `quality.yml` en `api-route-typecheck.yml` luisteren naar de `pull_request` `edited`-gebeurtenis, die GitHub voor twee verschillende dingen verzendt:

- **Een basisverandering** (een retarget, zoals bij elke release-bevriezing). Het evenement draagt `changes.base`. De run maakt gebruik van de gedeelde gelijktijdigheidsgroep, zodat de verouderde run op de oude basis wordt geannuleerd. Net als een `synchronize` test het GitHub's testfusie van de PR, maar een retarget herbouwt die merge niet altijd: bij een release-freeze houdt GitHub iemand jonger dan 12 uur, en de run test de oude basis opnieuw. `scripts/release/rehome-open-prs.mjs` wacht op die 12 uur, en de `--recheck` vermeldt de PRs waarvan de CI het laatst op de oude basis draaide. De regel is in `scripts/release/lib/test-merge.mjs`.
- **Een titel- of hoofdtekstbewerking** (`changes.title` of `changes.body`, geen `changes.base`). Bots maken er meerdere per pull-verzoek: Mergify schrijft zijn wachtrijsamenvatting in zijn concepten, CodeRabbit zijn samenvatting, de Blacksmith-app zijn voettekst. Zo'n run heeft zijn eigen concurrency-groep nodig (`-metadata-edit-<run_id>`), dus het kan de echte run op hetzelfde hoofd niet annuleren, en elke taak wordt overgeslagen, inclusief `Merge integrity`. De run eindigt `skipped`.

Een `edited` gebeurtenis die geen enkele verandering benoemt, regelt alles.

De twee controles die de tekst lezen, worden opnieuw uitgevoerd bij het bewerken van een titel of hoofdtekst, in een kleine eigen workflow, `pr-metadata-checks.yml` (controleer `PR metadata checks`): `check-ai-attribution.mjs` op de titel en de hoofdtekst, en `check-pr-evidence.mjs` op de hoofdtekst. Het slaat concepten en gesloten pull-aanvragen over. Geen enkele branch-regel of wachtrij vereist dit, en het verandert niets aan het oordeel van `Gate / CI`: een pull-verzoek dat daar rood staat vanwege zijn body heeft nog steeds een push nodig na de bewerking.

Een overgeslagen taak wordt genoemd naar de niet-geëvalueerde `name:`-expressie, dus elke taak waarvan de cheque door een consument wordt gelezen op naam (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) heeft een expressienaam. De overgeslagen taak van een bewerkingsrun krijgt dan nooit de vereiste naam, en de controle van de echte run blijft de nieuwste van die naam voor de vertakkingsregels, Mergify en omni-queue. Een overgeslagen controle met de vereiste naam zou worden gelezen als doorgegeven aan de vertakkingsregels en als mislukt om samen te voegen, waardoor #18961 op één werd verwijderd (04-11-2026). omni-queue laat een run die `skipped` beëindigde niet de echte runs op die kop ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) vervangen. Het contract wordt vastgezet door `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` en `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Behouden bewijsmateriaal in de acceptatieverminderaar

`scripts/quality/validate-release-acceptance.mjs` reduceert een aangeleverd plan en zijn manifesten; er wordt niet aangetoond dat het plan de volledige releasepijplijn bestrijkt. De rapporten stellen expliciet `releaseAcceptance: false` vast, zelfs als dat plan `VERIFIED` is. De `release-acceptance.yml` workflow maakt nog steeds gebruik van schaduwarmaturen, geen echte bouw-, pakket-, opstart- of promotiebonnen.

De CLI vereist dat de `--evidence-root` het bewaarde bewijsmateriaal verifieert. Bestanden worden omgezet als `<evidence-root>/<artifact_id>/<member>` en gehasht als SHA-256. Een PASS-record zonder bewijs, een ontbrekend of gewijzigd bestand, een onveilig pad of een symlink verhindert verificatie. Ontbrekende bestanden zijn niet hetzelfde als lege succesvolle logboeken. Bestaande SHA/run/attempt-controles blijven onafhankelijk: overeenkomende bytes kunnen een verouderd ontvangstbewijs niet redden. Bestandsintegriteit is geen bewijs van de authenticiteit van de uitvoering of van artefactpromotie.

### Statische scaninventaris

De npm-alias-inventaris met versiebeheer en het lidmaatschap van de statische scan zijn live in `config/quality/gate-manifest.json`. Voer `npm run check:gate-manifest` uit om scriptnamen en exacte opdrachten tegen `package.json` te valideren; toevoegingen, verwijderingen en opdrachtdrift mislukken zowel de lokale hook als de veranderingsclassificatietaken in CI. Een alias is geen workflowtaak, matrixinstantie of testcase: deze tellingen mogen niet als uitwisselbaar worden gepresenteerd.

Gebruik `npm run quality:scan -- --list` of `npm run quality:scan:fast -- --list` om de geselecteerde aliassen te inspecteren zonder ze uit te voeren. De runner roept het npm-ingangspunt aan, zodat de runtime ervan (inclusief Bun indien geconfigureerd) behouden blijft. Het manifest registreert aliassen buiten deze profielen, zoals afzonderlijk aangeroepen, en onderhoudsopdrachten zijn verboden in alleen-lezen scanprofielen.

Deze profielen hebben alleen betrekking op de statische scan. Ze certificeren geen producttests, dekking, verpakking, externe controles of de volledige aanvaarding van de vrijgave door een kandidaat. Workflow-toegang maakt gebruik van de gekoppelde `config/quality/admission-policy.json` en `scripts/quality/admission-verdict.mjs`. Release-waarnemersprofielen blijven gescheiden; hun toepasselijke cheques en ontvangstbewijzen onafhankelijk inspecteren. De statische opdrachten van de volledige waarnemer worden gedeclareerd in `config/quality/release-green-static-profile.json`, inclusief `audit:deps`, mutatietestselectie en vertalingscontroles. De lader valideert npm-opdrachten tegen package.json en gemodelleerde CI/Quality declaraties; het verwerpt drift in plaats van shell-tokens als argumenten uit te voeren. Vereiste scanner SKIP/INCOMPLETE uitvoer kan PASS niet tot stand brengen. Het profiel registreert de externe uitsluitingen en vervangt geen gehoste dekking, testmatrices, pakket- of implementatiebewijs. De onderstaande proza-inventaris is een referentie, geen bewijs dat er daadwerkelijk een poort liep.

Scripts leven onder `scripts/check/` (beleidspoorten) en `scripts/quality/` (ratelengine). De CI bron van waarheid is `.github/workflows/ci.yml`.

### Laat PR fast-path vrij (`quality.yml`)

`.github/workflows/quality.yml` is een aanvulling op CI op main/release PRs, pusht naar `main`, verzendt en voegt groepen samen. PRs gebruikt padgefilterde snelle controles. De permanent uitgeschakelde dubbele build is verwijderd; de echte build/package/boot-cheques blijven in CI. De unit suite en vitest draaien alleen in CI (`Unit Tests (N/16)` en `Vitest`).

| Functie                                          | Domein                                                                                                                                   | Blokkeren            |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs en docs-all                                                                                                 | Ja                   |
| `Fast Quality Gates`                             | Code PRs; de statische controles geen ci.yml taakuitvoeringen, nieuwe code-ratels, TS7 ratchet, vergeten broers en zussen-tests (advies) | Ja                   |
| `Impacted unit tests (TIA shadow)`               | Code PRs; de eenheid test de impact van de verandering, als bewijs voor #8084 (buiten `Gate / Quality`)                                  | Nee                  |
| `Merge integrity (changelog + generated skills)` | Niet-concept PRs; changelog en gegenereerde vaardigheidssynchronisatie                                                                   | Ja, inclusief vorken |

#### Vergeten broer-zustestrapport

`npm run check:forgotten-sibling-tests` draait als een adviesstap van `Fast Quality Gates` en gebruikt de importresolver achter de test-impactkaart. Voor elke gewijzigde productiemodule rapporteert het deterministische `changed module/symbol -> static consumer -> candidate sibling test` ketens wanneer de kandidaattest afwezig is in de pull-request diff. De Markdown-samenvatting en JSON resultaat worden behouden als het `forgotten-sibling-tests` workflowartefact voor kalibratie voordat er een blokkering wordt uitgerold.

De wederuitvoer van vaten en de dynamische import zijn slechts oplossingsdiagnostiek; ze creëren nooit een blokkerende bevinding. Beoordeelde uitzonderingen live in `config/quality/forgotten-sibling-allowlist.json`. Elke inzending moet de consumenten- en kandidaattest een naam geven, een specifieke reden geven en een GitHub probleem of pull-verzoek koppelen. Verkeerd opgemaakte vermeldingen kunnen niet worden gesloten. Uitzonderingen kunnen een verwijderde kandidaattest of een diff die `.skip`/`.todo` toevoegt niet onderdrukken; beweringverzwakking en andere maskering blijven eigendom van de onafhankelijk blokkerende `check:test-masking` poort.

### Functie: `lint`

Wordt uitgevoerd voor codewijzigingen in toegelaten PRs naar `main` of `release/**`. Blokken worden samengevoegd bij falen.

| Script (`npm run ...`)            | Valideert                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Blokkeren                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js versie ligt binnen het ondersteunde bereik                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `check:cycles`                    | Circulaire import in heel `src/` + `open-sse/` (AST-gebaseerd, tsconfig `paths` opgelost). Bare verlaat 1 wanneer er een cyclus bestaat (fail-closed sinds #15281) en geeft de SCCs weer. `check:cycles:ratchet` (wat CI uitvoert) blokkeert wanneer het aantal het `metrics.cycles` plafond overschrijdt in `quality-baseline.json` — momenteel 14, `direction: down`, dus het kan alleen vallen (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja (ratel)                                 |
| `check:boundary`                  | `open-sse → src` koppeling: unieke import van bestand naar bestand vanuit de engine in de app (`scripts/quality/measure-boundary.mjs`; de edge-lijst is de v4 core/module-split herstelachterstand). Kale = adviesrapport (hetzelfde als `quality:boundary`). `check:boundary:ratchet` (wat CI uitvoert, ook in de `quality.yml` fast-gates ratellus) blokkeert wanneer de telling het `metrics.boundaryOpenSseToSrc` plafond overschrijdt in `quality-baseline.json` — gezaaid op de gemeten 771, `direction: down`; `--update` verlaagt het alleen; basis-relatief op PRs (`--base-ref`, zie hieronder)                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja (ratel)                                 |
| `check:route-validation:t06`      | Zod schema's aanwezig op alle routes (Tier 6-beleid)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:any-budget:t11`            | `@ts-expect-error // any`-telling overschrijdt het budget niet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:provider-consistency`      | Elke provider in `providers.ts` heeft een overeenkomende vermelding in `providerRegistry.ts` (en omgekeerd, op de toelatingslijst)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `check:model-lifecycle`           | De drie met de hand onderhouden routeringstabellen blijven consistent met de ingecheckte momentopname van de levenscyclus (#11503): `FITNESS_TABLE` (`taskFitness.ts`) scoort geen gepensioneerde id die `REGISTRY` kan routeren; elk `BUILT_IN_ALIASES` doel is aanwezig in `REGISTRY` en afwezig in de gepensioneerde-id-snapshot; elke gepensioneerde id die nog in `REGISTRY`, wordt doorgestuurd of vermeld in `allowedRetiredInCatalog`; en geen enkele `DEFAULT_DEGRADATION_MAP` bron of -doel lijkt in die momentopname met pensioen te zijn gegaan. Dit bewijst niet dat een model momenteel wordt bediend door een live upstream. Offline — vergelijkt met `config/quality/model-lifecycle.json`, handmatig vernieuwd met `npm run quality:refresh-model-lifecycle` (netwerk; niet aangesloten op CI). `allowedRetiredInCatalog` is een burn-down ratel: voeg alleen een item toe met een trackingprobleem.                                                                                                                                          | Ja                                         |
| `check:fetch-targets`             | Elke `fetch("/api/...")` in `src/` aan de clientzijde wordt omgezet in een echte `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:deps`                      | Alle `npm install` -able deps voor elke `package.json` in de repository zijn in `dependency-allowlist.json`; nieuwe, niet-vastgezette of slopsquatted-pakketten gemarkeerd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `audit:deps`                      | npm-audit van alle vijf onafhankelijke lockfiles (root, Electron, OpenCode-plug-ins v1/v2 en provider). Hoge en kritische adviezen blokkeren een pull-verzoek dat een `package.json` of `package-lock.json` van die wortels verandert, en elke niet-PR-run (de nachtelijke Release-Green opent basis-rood); andere pull-aanvragen krijgen een waarschuwing. Beoordeelde, aflopende uitzonderingen in `config/quality/dependency-audit-exceptions.json` (gedeeld met `check:vuln-ratchet`) kunnen betrekking hebben op opgesomde, niet-kritieke adviezen van een alleen-ontwikkelaarspakket; zie "Afhankelijkheidsadviseringsuitzonderingen" hieronder. Ontbrekende of mislukte audits zijn INCOMPLETE en block. Vergrendelingshashes en rapporten per bereik blijven behouden.                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:lockfile`                  | Integriteit van elke bijgehouden `package-lock.json` (root, Electron en de OpenCode-pakketten) — https-register, integriteitshashes, adressen die overeenkomen met de pakketnaam, geen hostoverschrijvingen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:licenses`                  | SPDX-licentielijst voor productieafhankelijkheden                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:tracked-artifacts`         | Geen build-artefacten / toegewijde `node_modules` symlinks (draait ook in husky pre-commit; pre-push is opzettelijk licht — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `check:ai-attribution`            | Geen AI/bot `Co-Authored-By` trailer of AI-generatie voettekst in PR commits, titel of hoofdtekst — Hard Rule #16 (in de `quality.yml` fast-gates loop voor PR→ `release/**` — leest de payload van het evenement, no-op off PRs — en een PR-only stap in `ci.yml` lint voor PR→ `main`; ook de husky `commit-msg` hook; menselijke co-auteurs toegestaan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja (indien van toepassing)                 |
| `check:vitest-exclusions`         | Elke Vitest-uitsluiting noemt een trackingprobleem en verschijnt in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:file-size`                 | Bronbestanden (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) blijven binnen `cap` en testbestanden (`*.test.ts(x)`) binnen `testCap`; bestanden die zijn bevroren in `file-size-baseline.json` (`frozen` / `testFrozen`) mogen niet groter worden dan hun geregistreerde grootte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:error-helper`              | Foutreacties in executors/handlers gebruiken `buildErrorBody()` / `sanitizeErrorMessage()` (harde regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:migration-numbering`       | Namen van migratiebestanden: de oude `001`–`241` serie is bevroren en nieuwe bestanden zijn `YYYYMMDDHHMMSS_<description>.sql`. Tegen de PR basis verwerpt het een verwijderde migratie, een hernoemde migratie zonder compatibiliteitsinvoer, en een buiten gebruik of bewerkte migratie waarvan het uiteindelijke schema niet communiceert. Draait ook in de husky pre-commit hook wanneer de commit een bestand onder `src/lib/db/migrations/` staget (alleen namen, duplicaten en de bevroren series; de vergelijking met de basis blijft in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:public-creds`              | Geen letterlijke OAuth `client_id`/`client_secret` of Firebase Web-sleutels buiten `publicCreds.ts` (harde regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:db-rules`                  | Geen onbewerkte SQL buiten `src/lib/db/` modules; geen vatenimport uit `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:known-symbols`             | Uitvoerders van providers, routeringsstrategieën en vertalers die zijn geregistreerd in hun verzendtabellen komen overeen met de bestanden op schijf — geen verweesde of niet-gedeclareerde symbolen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:route-guard-membership`    | Elke route die een onderliggend proces voortbrengt, wordt geclassificeerd door `isLocalOnlyPath()` (Harde regels #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:test-discovery`            | Elk `*.test.ts` / `*.spec.ts`-bestand in de repository wordt verzameld door ten minste één testrunner (ratel: weeslijst in `test-discovery-baseline.json` kan alleen kleiner worden)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:test-tla-order`            | Geen enkel `node:test`-bestand onder `tests/unit` registreert een test, raakt een `await` op het hoogste niveau en registreert vervolgens meer (#18045; ratel: `test-tla-order-allowlist.json` kan alleen maar krimpen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:agent-skills-sync`         | Gegenereerde artefacten met agentvaardigheden komen overeen met hun broncatalogus (geen drift). De releasemodus controleert elke vaardigheid; een functie PR (`pr` modus) controleert alleen de vaardigheden waarvan de gegenereerde tekst wordt bewerkt — zie [Gegenereerde bestanden en afgeleide basislijnen](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja (indien van toepassing)                 |
| `check:provider-asset-provenance` | Aanbieder logos/assets beschikt over een geregistreerde herkomstvermelding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `lint:json`                       | JSON-configuratiebestanden parseren en voldoen aan de repo-lintregels                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `typecheck:core`                  | TypeScript-compilatie zonder fouten (alleen adviserende waarschuwingen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `typecheck:noimplicit:core`       | Strikte `noImplicitAny` — toekomstgericht; veel reeds bestaande oproepsites hebben nog steeds annotaties nodig                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Adviserend** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped naar `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s samengestelde toelatingslijst van 27 bestanden bevat geen dashboard TSX, en `next build` controleert het ook nooit (`next.config.mjs` sets `ignoreBuildErrors: true`), dus regressies van verweesde identificaties daar (#6625/#6909) waren onzichtbaar voor CI. Verschilt met een bevroren per-file/per-TS-code-tellingsbasislijn (`config/quality/dashboard-typecheck-baseline.json`, hetzelfde verouderde handhavingspatroon als `check:known-symbols`) — alleen NEW fouten voorbij de basislijntelling mislukken de poort; ga verder met `--update` wanneer een reeds bestaande fout is verholpen.                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:build-typecheck`           | Controle van het productietype van de hele app via `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), de toelatingslijst van 27 bestanden van de oppervlakte `typecheck:core` en de dashboardpoort dekken niet. Verschilt tegen `config/quality/build-typecheck-baseline.json`; een nieuwe of verhoogde telling per (bestand, code) mislukt, een lagere telling vraagt u om te ratelen. `--update` weigert terwijl de run een nieuw of verhoogd paar bevat, tenzij `--force-regressions` wordt gepasseerd, en weigert een nieuw tot zwijgen gebracht bestand tenzij `--force-nocheck` wordt gepasseerd, dus het verbreden van de basislijn om groen te worden en het toestaan van een permanente stilte zijn twee afzonderlijke opzettelijke handelingen. Een kale `--force` wordt afgewezen. Scant ook de buildscope voor `@ts-nocheck` tegen `config/quality/ts-nocheck-baseline.json`, omdat een bestand dat het gebruikt helemaal geen diagnostiek rapporteert en anders onzichtbaar zou zijn voor elke poort. | Ja                                         |

#### Twee typecheckprogramma's antwoorden verschillend

`typecheck:core` en `check:build-typecheck` compileren verschillende programma's onder verschillende opties, en hetzelfde bestand kan in de ene schoon zijn en in de andere vol fouten.

`tsconfig.build.json` stelt `"strict": false`, dus `noImplicitAny` is uitgeschakeld. De kernconfiguratie stelt een samengestelde toelatingslijst van 27 bestanden samen met strengere opties en volgt de importgrafiek van elk item, zodat bestanden die nooit in het buildprogramma verschijnen daar nog steeds worden gecontroleerd.

De consequentie is van belang bij het beoordelen of een bestand is getypt:** nuldiagnostiek onder `check:build-typecheck` betekent niet nul** . Door `@ts-nocheck` uit 26 bestanden te verwijderen, bleken er 23 schoon te zijn in het buildprogramma; zestien daarvan brachten ongeveer 120 impliciete fouten aan het licht in de strikte fout. Controleer beide voordat u een bestand opschoont.

### Functie: `quality-gate`

Draait na `lint` (het leest het ESLint-rapport van de lintjob), parallel met de unit shards en `test-coverage`: het wacht niet op dekking. Blokken worden samengevoegd bij falen.

| Script                       | Valideert                                                                                                                                                                              | Blokkeren                     |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `quality:collect`            | Zendt `quality-metrics.json` uit (ESLint warning/error-tellingen uit het linttaakrapport, OpenAPI en i18n UI-dekking; geen dekkingsrapport in deze taak)                               | Ja (stroomopwaarts van ratel) |
| `quality:ratchet`            | Elke metriek in `quality-baseline.json` behalve `coverage.*` is niet achteruit gegaan (`--allow-missing --except coverage.`; ESLint waarschuwingen ≤ basislijn)                        | Ja                            |
| `check:duplication`          | Codeduplicatie (jscpd@4) overschrijdt de basislijn in `quality-baseline.json` niet                                                                                                     | Ja                            |
| `check:complexity`           | De cyclomatische complexiteit op bestandsniveau overschrijdt de limiet niet (core ESLint `complexity` + `max-lines-per-function`)                                                      | Ja                            |
| `check:cognitive-complexity` | Cognitieve complexiteit ratel (`eslint-plugin-sonarjs`) — aparte ESLint pass; CI draait beide samengevoegd als de enkele `check:complexity-ratchets` stap                              | Ja                            |
| `check:dead-code`            | Ongebruikte export-/bestandsratel (knip) gaat niet achteruit ten opzichte van de basislijn                                                                                             | Ja                            |
| `check:compression-budget`   | Het compressiebenchmarkbudget — tokenbesparingsvloeren per motor mag niet achteruitgaan                                                                                                | Ja                            |
| `check:type-coverage`        | Percentage getypte ratel (`type-coverage`) gaat niet achteruit; omvat grotendeels `typecheck:noimplicit:core`                                                                          | Ja                            |
| `check:codeql-ratchet`       | Het aantal open CodeQL waarschuwingen neemt niet af (leest via `gh api`; sierlijk overslaan zonder token) — vernieuwingsfrequentie en handmatige trigger: zie "CodeQL ratel" hieronder | Ja                            |
| `check:type-scale-ratchet`   | Schaal van kittype: maten onder 12 px en `font-bold` in `src/` gaan alleen naar beneden (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ook in de pre-commit hook                     | Ja                            |

#### De dekkingsratel loopt in `test-coverage`

De `coverage.*` statistieken van `quality-baseline.json` worden niet beoordeeld in `quality-gate`. De `test-coverage` taak ("Coverage") beoordeelt ze zelf, direct na de stap waarmee het samengevoegde rapport wordt samengesteld (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` bewaart de metrieken waarvan de naam begint met het voorvoegsel, `--except <prefix>` bewaart alle andere metrieken (`scripts/quality/lib/metric-filter.mjs`). Met `--only coverage.` leest de verzamelaar het dekkingsoverzicht en niets anders: geen ESLint walk en geen lintartefact, dus `test-coverage` is niet afhankelijk van `lint`.
- De run in `test-coverage` is strikt: er is geen `--allow-missing`, dus een `coverage.*` metriek van de basislijn die het rapport niet bevat, faalt. Een filter dat geen basislijnstatistiek selecteert (een typefout in het voorvoegsel) verlaat 2 in plaats van door te gaan met nulstatistieken.
- Elke maatstaf van de basislijn wordt beoordeeld door precies één van de twee taken; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` leest de basislijn en `ci.yml` en faalt wanneer de twee segmenten elkaar overlappen of een metriek weglaten.

Waarom de splitsing: `quality-gate` wachtte tot `test-coverage` alleen de samenvatting van de dekking las, waardoor de hele klus aan het einde van het CI kritieke pad kwam te staan, en de `--allow-missing` veranderde een rapport over de afwezigheid van dekking in een overgeslagen dekkingsratel. De deterministische ratels sturen nu aan, wat er ook gebeurt met de scherven van de eenheid of met de dekkingstaak. Een dekkingsregressie mislukt de `test-coverage` taak (controleer "Dekking"), niet langer "Kwaliteitsratel".

#### Eenheidsdekking: samengevoegd per scherf

Elke `test-unit` shard vouwt zijn eigen onbewerkte V8-dekking op, en `test-coverage` vouwt de 16 resultaten samen in het rapport dat beslist. Bij elke gebeurtenis (een pull-verzoek, een push, een omni-queue-kandidaat, `merge_group`, een verzending):

- elke scherf voert de suite uit met onbewerkte V8-dekking, verzegelt deze (`prepare-v8-coverage.mjs pack`), vouwt het verzegelde artefact in één gedeeltelijk aggregaat (`prepare-v8-coverage.mjs merge-shard`, met de toelating, de verificatie en de vouw `prepare` gebruikt) en uploadt het als `coverage-partial-<attempt>-<shard>`. Het gedeeltelijke bevat het verzegelde ruwe manifest waaruit het is gevouwen (`pack-manifest.json`, byte voor byte). Een groene scherf uploadt niets anders; een rode scherf uploadt nog steeds zijn onbewerkte bestanden als `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` kiest de producent van elke scherf met `select-v8-coverage.mjs <receipt> 16 partial` (de laatste poging van de scherf, succesvol, met de stappen voor het verpakken, samenvoegen en uploaden: de regel die de onbewerkte artefacten volgden, onder zijn eigen ontvangstbeleid `v8-shard-partial-provenance-v1`), downloadt die 16 gedeeltelijke delen op artefact-ID, vouwt ze (`prepare-v8-coverage.mjs combine`) en geeft het c8-rapport weer met de drempels en de dekkingsratel erboven.

Het mislukt gesloten. `combine` stopt de taak voordat c8 wordt uitgevoerd wanneer een deel ontbreekt, van een andere poging, run of kandidaat is, is gewijzigd (de verpakte of onbewerkte hash), een onbewerkt artefact is onder de naam van een deel, niet een van de gekozen ontvangstbewijzen is, is samengevoegd onder een andere kassa-root dan de andere, of onbewerkte invoer, bytes of kandidaat-bronnen vermeldt anders dan het verzegelde manifest dat het bevat. `prepare` en `merge-shard` weigeren een gedeeltelijke onder de naam van een onbewerkt artefact, en elke verwachte scherf moet geïnstrumenteerde dekking opleveren. De controle aan de hand van het verzegelde manifest is declaratief: het bewijst dat het gedeeltelijke en het manifest dat het bevat met elkaar in overeenstemming zijn, niet dat het gedeeltelijke uit die onbewerkte bestanden is gevouwen, dus een gedeeltelijk vervalst en opnieuw verzegeld met een bijbehorend manifest gaat door, zoals een vervalst onbewerkt artefact eerder voorbijging. `tests/unit/build/v8-shard-partials.test.mjs` en `tests/unit/build/v8-partial-selection.test.mjs` leggen de weigeringen vast; `tests/unit/build/ci-coverage-per-shard.test.mjs` pint de workflow en voert de stappen van begin tot eind uit.

Gemeten op de echte runs (46251359087 en 46277472990): een deel weegt 25-29 MB, terwijl het ruwe artefact van de scherf 2,6-2,8 GB woog. Een scherf duurt 40-70 seconden langer: `merge-shard` duurt 55-90 seconden en de onbewerkte upload die deze vervangt duurde 15-26 seconden. De langzaamste scherf gemeten met de samenvoeging binnenin duurde 27,8 minuten, ongeveer 7 onder de `test-unit` limiet van 35 (bij elke gebeurtenis). De samenvoegstap heeft twee plafonds, dus een vastgelopen samenvoeging mislukt de stap en de shard behoudt nog steeds zijn onbewerkte bestanden: de opdracht wordt uitgevoerd onder `timeout --kill-after=30s 300` in de shell van de taak, en de `timeout-minutes` van zes minuten van de stap blijft als backstop van de runner-agent. Het plafond van de agent alleen schoot niet toen scherf 3 van kandidaat b156 hing (taak 142010779551, geannuleerd bij de taaklimiet 30 minuten later). De heap is 2048 MB per V8-isolaat: de hoofdthread en maximaal 4 verificatiethreads blijven binnen de 16 GB van de runner, waar 8192 MB elk 40 GB toestond. De tijd komt terug in `test-coverage`: het downloadt niet langer de onbewerkte artefacten (126-259 s; 211 MB aan gedeeltelijke bestanden in plaats van 21,8 GB), maakt niet langer de runner-schijf eerst vrij (52-147 s; een gehoste runner had 87 GB vrij voordat die stap werd uitgevoerd), en voert niet langer de onbewerkte fold uit, waardoor Merge + report + gate 711-764 nam. s; `combine` duurde 26–29 seconden.

**Eén verandering in de cijfers.** De per-shard-vouw komt overeen met de volledige vouw van elke onbewerkte invoer op het aantal uitvoeringen bij elke offset van elke functie (87.079 functies vergeleken tijdens die run, geen enkele met een andere telling), enzovoort, instructies, regels en functies, die identiek waren. Er is geen overeenstemming over hoe aangrenzende bereiken worden genest: de samenvoegbibliotheek voegt bij elke stap aangrenzende bereiken met een gelijk aantal samen, dus het nesten hangt af van de volgorde waarin monsters samenkomen, en c8 telt één vertakking per bereik. Tijdens die run telde de vouw per scherf 1.360 meer bedekte takken en 1.359 extra takken in totaal: 84,86% werd 84,93% (+ 0,07 punt). Het is een eenmalige verschuiving van de methode, geen ruis: het opnieuw ordenen van dezelfde invoer van de volledige vouw verplaatste het aantal vertakkingen met maximaal 5 op 10.838 op een steekproef van 159 onbewerkte bestanden. De dekkingsratel beweegt daardoor niet: `coverage.branches` (basislijn 65.08, richting omhoog) faalt alleen bij een val, en `--require-tighten` is adviserend terwijl `_policy.requireTighten` `false` is (de snelheidsfase). De basislijn wordt opnieuw gemeten door de release, nooit door deze verandering.

**Hoe de overstap tot stand kwam.** Tot de overstap liep de samenvoeging per scherf in de schaduw bij pull-aanvragen, naast de volledige vouw, en `scripts/ci/compare-v8-coverage-shadow.mjs` vergeleek de twee (artefact `coverage-shadow-compare`, 14 dagen bewaard). De `acceptable` vereiste ook dat de vertakkingstotalen binnen de gemeten orderuis bleven (0,05% van de referentie), die het bovenstaande nestverschil overschrijdt door constructie, dus het criterium van de schakelaar is `equivalent`: dezelfde invoer, scripts, functies en bronkaarten, hetzelfde aantal bij elke offset, en instructies, regels en functies identiek. De volledige vouw (`prepare`, die `select-v8-coverage.mjs` nog steeds dient als er geen soort wordt genoemd) en de vergelijking blijven voor lokaal gebruik: vouw dezelfde verzegelde onbewerkte artefacten in beide richtingen en vergelijk.

**Bekende limiet.** Een gedeeltelijke bevat geen transformatiebewijs, dus `combine` kan de lay-out van een bron van de ene scherf niet projecteren op die van een andere: het weigert gedeeltelijke gegevens die vooraf zijn samengevoegd onder verschillende afrekenwortels (`partial-checkout-roots-differ`). Gehoste hardlopers checken uit onder één pad, zodat de scherven daar nooit verschillen. De repositoryvariabele die de testscherven van een pull-verzoek naar de zelf-gehoste slots stuurt (uit sinds 28-10-2026) voert ze uit via verschillende paden: ingeschakeld, mislukt de Coverage-taak van elk dergelijk pull-verzoek met die weigering totdat gedeeltelijke delen dat bewijsmateriaal bevatten (`docs/ops/RUNNER_BOX.md`).

Van één geval is bekend dat het aantal uitvoeringen verandert: een voorbeeld op functieniveau (geen blokdetail) dat een telling bevat. V8 rapporteert alleen functies zonder blokdetails als ze nooit hebben gedraaid, en geen enkele met een telling verscheen in 171.000 echte functievoorbeelden; de stapsgewijze samenvoeging zou het aantal van de eerste twee van dergelijke monsters behouden, dus het resultaat zou afhangen van welke monsters het eerst samenkomen.

### Functie: `quality-extended`

Gemengde taak, zonder `continue-on-error` op taakniveau: een stap die `--ratchet` passeert, mislukt de taak op basis van een gemeten regressie versus `quality-baseline.json`. Alleen `check:circular-deps` en de scannerinstallatiestap zijn adviserend (stapniveau `continue-on-error: true`). De externe scanners installeren via `gh release download`; `check:secrets` slaat zichzelf over (afrit 0) wanneer gitleaks afwezig is, terwijl `check:vuln-ratchet`, `check:workflows` en `check:openapi-breaking` niet worden gesloten wanneer hun meting ontbreekt.

| Script                   | Valideert                                                                                                                                                                                                             | Blokkeren                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Geen circulaire afhankelijkheden (dpdm)                                                                                                                                                                               | **Adviserend**                                   |
| `check:bundle-size`      | De bundelgrootte overschrijdt de limiet niet; een onmeetbare omvang faalt ook                                                                                                                                         | **Blokkeren met --ratchet**                      |
| `check:secrets`          | Geheim scannen (gitleaks) — slaat over als binair bestand afwezig is                                                                                                                                                  | **Blokkeren met --ratchet**                      |
| `check:vuln-ratchet`     | Afhankelijkheidskwetsbaarheden (osv-scanner) nemen niet af — `--ratchet` faalt als INCOMPLETE (afrit 2) indien niet gemeten                                                                                           | **Blokkeren met --ratchet**                      |
| `check:workflows`        | Workflow-lint (actionlint + zizmor); missing/broken-scanners, ongeldige rapporten of ontbrekende ratelbasislijn mislukken als INCOMPLETE. Geldige bevindingen volgen het geselecteerde strict/advisory/ratchet beleid | Uitvoering vereist; zizmor ratelblokkering in CI |
| `check:openapi-breaking` | Openbaar API contract tegen vastgelegde gebeurtenistoezeggingen (PR merge-base, push before, merge-group base; scheduled/manual checkout eerste ouder); vereiste meting mislukt gesloten                              | **Blokkeren met --ratchet**                      |

#### Geheime scandekking en Git-geschiedenis

`check:secrets` scant de begrensde mappenlijst (`SECRET_SCAN_DIRS`) plus, in een tijdelijke map, de bijgehouden bestanden in de hoofdmap van de repository. De lijst bevat `tests/` en `docs/`. De tijdelijke hoofdmap houdt `node_modules/` en elke andere map buiten de wandeling, zodat de poort binnen het tijdsbudget van de taak blijft. Een regressietest mislukt wanneer een van deze locaties uit de scan wordt verwijderd. Bekende valse waarden in testopstellingen en documentatievoorbeelden worden afzonderlijk op de toelatingslijst gezet in `.gitleaks.toml`, elk met hun reden; een nieuwe waarde geldt nog steeds als een bevinding.

De volledige Git-geschiedenis is** niet** gescand volgens een schema. De CI-werkboomscan bestrijkt elke gevolgde locatie hierboven en de pre-commit `--staged` scan bestrijkt de geënsceneerde bestanden van elke commit, maar geen van beide claimt historische dekking. Een terugkerende `gitleaks git`-geschiedeniswandeling zou elke historische klodder bij elke run opnieuw scannen, zou zijn eigen basislijn nodig hebben voor testwedstrijden waarvan het pad is veranderd sinds ze zijn vastgelegd, en groeit zonder grenzen naarmate de geschiedenis groeit; die lopende kosten werden voor deze poort niet geaccepteerd. Als er in het verleden een lek wordt vermoed, voer dan `gitleaks git` lokaal uit op het getroffen bereik en roteer de referentie.

### Functie: `docs-sync-strict`

Wordt uitgevoerd voor docs- of codewijzigingen in toegelaten PRs naar `main` of `release/**`. Blokken worden samengevoegd bij falen. De `docs-gates` taak in `quality.yml` voert ook `check:docs-all` uit voor deze wijzigingen.

| Script                         | Valideert                                                                                                                                                                  | Blokkeren                    |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Metapoort die de zes onderstaande subpoorten opeenvolgend bestuurt                                                                                                         | Ja                           |
| ↳ `check:docs-sync`            | CHANGELOG en OpenAPI versieconsistentie, strikte `llm.txt` spiegels wanneer de PR de root bewerkt, en volledige spiegelcontroles in de releasemodus                        | Ja                           |
| ↳ `check:docs-counts`          | Tellingen in proza (aantal providers, aantal migraties, enz.). Twee modi: `pr` op feature PRs, `release` elders — zie "Afgeleide waarden" hieronder                        | Ja                           |
| ↳ `check:env-doc-sync`         | Elke env var in `.env.example` wordt gedocumenteerd in een docs-tabel, en omgekeerd                                                                                        | Ja                           |
| ↳ `check:deprecated-versions`  | Markeert versies die expliciet zijn toegeschreven aan OmniRoute (3.6.x en eerder). Negeert datums.                                                                         | Alleen met `--strict`        |
| ↳ `check:doc-links`            | Interne prijsverlagingslinks in documenten worden omgezet in echte bestanden (`[text]`/`(path)`-formulier)                                                                 | Ja                           |
| ↳ `check:fabricated-docs`      | Routes, env vars, CLI-opdrachten, hook-namen en bestandspaden die in documenten worden genoemd, bestaan in de codebase. Harde poort via `--strict`; soft-fail zonder vlag. | Ja (via `--strict` in CI)    |
| `check:cli-i18n`               | CLI `t()` sleutels bestaan in `bin/cli/locales/en.json` (beide modi); pt-BR / zh-CN / zh-TW pariteit met `en.json` alleen in releasemodus                                  | Ja                           |
| `check:openapi-coverage`       | OpenAPI spec bestrijkt op zijn minst een aantal echte routes                                                                                                               | Ja                           |
| `check:openapi-security-tiers` | Annotaties op beveiligingsniveau in `openapi.yaml` komen overeen met `routeGuard.ts`-classificaties                                                                        | **Blokkeren (één richting)** |
| `check:openapi-routes`         | Elk pad in `openapi.yaml` leidt tot een echte `route.ts` (anti-hallucinatie)                                                                                               | Ja                           |
| `check:docs-symbols`           | Elke `/api/...`-referentie in `docs/**/*.md` leidt tot een echte `route.ts` (anti-hallucinatie)                                                                            | Ja                           |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — advies over PRs (spiegels worden vernieuwd door de vertaalgolf), strikt op push en nachtelijk                               | **Adviserend** op PRs        |

#### Vertaalspiegels zijn afgeleide bestanden (PR modus versus release-modus)

De vertaalgolf (`docs/i18n-*` / `chore/i18n-*`, inclusief de geplande `i18n-mirror-refresh.yml`) en de releasevernieuwing herschrijven vertaalde mirrors en `.i18n-state.json`. Feature PRs die de root `llm.txt` verandert, legt ook zijn mechanische kopieën vast. De spiegelpoorten lossen hun modus op via `scripts/check/lib/gateMode.mjs` in deze volgorde, `--mode=pr|release`, `OMNIROUTE_GATE_MODE` en vervolgens de Actions-gebeurtenis. Lokale uitvoeringen zijn standaard `release`.

- `check:docs-sync` voert elke controle uit in de vrijgavemodus. PR modus controleert package.json/OpenAPI versies, root- CHANGELOG koppen en vervangen documenten. Een hoofdtak die in `config/quality/derived-paths/*.json` is aangegeven als vertaalschrijver voert beide spiegelcontroles strikt uit. Een PR die `llm.txt` of zijn kopieën bewerkt, voert de strikte `llm.txt` controle uit, en een PR die vertaalde CHANGELOG spiegels bewerkt, voert de strikte CHANGELOG controle uit. Beide documenttaken gebruiken de eerste ouder van de Actions PR merge commit als de diff-basis. Wanneer een PR de root `llm.txt` verandert, voer dan `node scripts/i18n/sync-llm-mirrors.mjs` uit en commit de uitvoer ervan met de rootwijziging. Voor andere PRs tolereert de consistentiecontrole de overgeërfde `llm.txt` drift wanneer elke spiegel bestaat, behoudt zijn `---` scheidingsteken en draagt ofwel het hoofdlichaam of het lichaam dat de meeste spiegels delen.
- `check:pr-derived-paths` staat deze mechanische kopieën toe naast een root `llm.txt`-wijziging wanneer de vastgelegde kopieën overeenkomen met de kopieeruitvoer van de basisversies, inclusief hun locale headers. Andere vertalingen volgen de bestaande afgeleide familieregels.
- De pre-commit hook draait `check-docs-sync.mjs --mode=pr` omdat een gewone lokale run standaard in de release-modus staat, waarbij een verouderde mirror, geërfd van de basis, elke volgende commit blokkeert totdat de vertaalgolf loopt. Dezelfde regel is van toepassing op elke modusbewuste poort die wordt gerund door een Husky-haak, waarbij de haak `--mode=pr` passeert en de release-modus runs het strikte oordeel opleveren.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — releasemodus bevestigt elke landinstelling. PR modus claimt alleen de mirrors die actueel zijn met de Engelse bron volgens `.i18n-state.json` (hash van het hele bestand, of de opgenomen sectiehash van de sectie met de testpinnen) en slaat de oude over met een reden. De `target_hash` herkomstcontroles worden voor elke landinstelling in beide modi uitgevoerd. Versheid is per `##` plus een spatiegedeelte, de eenheid `run-translation.mjs` hashes; een lange sectie (de poortinventaris van dit bestand is ongeveer de helft) betekent dat elke bewerking erin die spiegels verouderd laat, en hun PR-modus-beweringen overslaan tot de volgende golf. Een anker dat de Engelse bron niet meer bevat, valt terug op de vergelijking van het hele bestand.
- `i18n translation drift` — adviseert over PRs, streng op push, nightly en de release cut, dus een verouderde spiegel kan niet in een release worden verzonden.

`scripts/i18n/sync-llm-mirrors.mjs` (ook geëxporteerd als `syncLlmMirrors()`, met `--dry-run`) herschrijft de `llm.txt` spiegelservers in de PR die hun bron verandert. De release-vernieuwing, de vertaalgolf en de geplande `i18n-mirror-refresh.yml` voeren het ook uit. De geplande vernieuwing detecteert erfelijke drift met een proefrun en synchroniseert kopieën vóór `check:docs-all`.

De twaalf README SVGs onder `docs/diagrams/` worden gegenereerd (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenereert ze allemaal). Elk heeft een byte-compare unit-test (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) die mislukt wanneer het vastgelegde bestand verouderd is in de releasemodus; in een PR beoordeelt `check:generated-artifacts` een SVG, de PR-bewerkingen en de drift van de basis wordt overgelaten aan de vernieuwing van de release (zie [Gegenereerde bestanden en afgeleide basislijnen](#generated-files-and-derived-baselines-written-at-release) ). — en `check:docs-counts` lezen canonieke getallen uit hun `<text>` knooppunten — Daarom houdt de schetsstap elke omlijnde string in het bestand als onzichtbare `<text>`. De controle SVG canonieke getallen leest de bestanden vermeld in `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` en `tier-flow-light.svg`; de beweringen over free-forever, catalog-entry, terugkerende pool en scorefactoren luiden ook `promise-pillars.svg`, `free-tier-budget.svg` en `strategies-grid.svg`. De tellingen die deze generatoren trekken (providertotaal, MCP tools, routeringsstrategieën, gratis-forever-providers, ...) zijn afkomstig van de momentopname van de feiten `docs/reference/derived-facts.json` tot en met `scripts/docs/readmeFacts.mjs`, niet van letterlijke waarden, dus het opnieuw genereren van een diagram op een willekeurige vertakking reproduceert het vastgelegde bestand. `free-tier-budget.svg` haalt zijn rijen uit dezelfde momentopname (`code.freeTierBudget`, de catalogussamenvatting van de feitenonderzoekrecords), dus een wijziging in `FREE_MODEL_BUDGETS` bereikt de kaart bij de volgende vernieuwing in plaats van dat CI rood wordt.

### Afgeleide waarden: de `pr` en `release` poortmodi

Een feature PR schrijft nooit een waarde die afhangt van de staat van zijn basis: provider, migratie, MCP-tool en strategietellingen, de README SVG nummers, de momentopname van de feiten. In één stap worden ze allemaal opnieuw berekend, `npm run release:refresh-derived`, uitgevoerd door de release en door de nachtelijke afgeleide vernieuwing PR. Dus** tussen de releases door ligt de basis standaard achter de live code** , en een poort of test die de boom vergeleek met de live code zou rood zijn op elke PR nadat een broer of zus een provider had toegevoegd. De poorten die afgeleide waarden beoordelen, werken daarom in een van de twee modi, opgelost door `scripts/check/lib/gateMode.mjs` (eerste wedstrijd wint):

1. `--mode=pr|release` op de opdrachtregel;
2. de `OMNIROUTE_GATE_MODE`-omgevingsvariabele (`pr` of `release`);
3. automatisch, vanuit de GitHub Actions-gebeurtenis: een `pull_request` waarvan het hoofd niet `release/v*` is, een `merge_group` of een push naar `omni-queue/**` → `pr`; al het andere (push, planning, verzending, de release PR `release/v* → main`, elke lokale run) → `release`.

Wat `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) faalt in elke modus:

| Modus     | Mislukt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Heeft de live feiten nodig |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Elke controle, strikte gelijkheid met de verzamelde feiten uit de boom (het gedrag dat de poort altijd had): een verouderde telling, versie, dekkingsvloer of SVG nummer is een STRICT drift                                                                                                                                                                                                                                                                                                  | Ja                         |
| `pr`      | Alleen wat de verandering deed, verschilde van de PR basis met dezelfde claimextractors: (1) een beheerde waarde die niet bestond in de basis voor die cheque en dat bestand ("PR heeft een beheerd nummer bewerkt — herstelt de regel naar de basistekst"); (2) een vereiste claim dat de basis werd gedragen en het hoofd verloren. Inhoudsinvarianten waarvoor geen feiten nodig zijn, worden uitgevoerd zoals in de releasemodus; alleen-vrijgavecontroles worden vermeld en overgeslagen | Nee                        |

De agent-instructiebestanden bevatten** Nee** afgeleide telling überhaupt: `AGENTS.md`, `llm.txt` (en zijn `docs/i18n/*/llm.txt` kopieën), de bs `AGENTS.md` vork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` en elke `skills/*/SKILL.md` wijzen naar de bron (bijvoorbeeld `ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) en in plaats daarvan naar `npm run facts`. De invariant "Geen afgeleide tellingen (agent-instructiebestand …)" mislukt daar een telling (providers, migraties, MCP tools en scopes, routeringsstrategieën, scorefactoren, moduspakketten) in beide modi, zodat de release-vernieuwing nooit een instructiebestand hoeft te herschrijven.

In `pr` modus kunnen de schrijvertakken beheerde waarden bewerken: `chore/derived-*` (de nachtelijke vernieuwing PR), `release/v*` en de vertaalgolven `docs/i18n-*` en `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Wachtrijbatches (`merge_group`, Concepten samenvoegen, `omni-queue/**`) worden niet opnieuw beoordeeld: ze tellen de al beoordeelde poort PRs één voor één op.

Exitcodes: `0` clean · `1` STRICT drift (of zachte drift met `--strict`) of een schending van beheerde waarden · `2` infrastructuur — de codefeiten konden niet worden verzameld (de tsx-probe is mislukt of er is een time-out opgetreden; de time-out is `OMNIROUTE_FACTS_TIMEOUT_MS`, standaard 600.000 ms) of, in CI, de PR diff-basis kon niet worden opgelost. Een exit 2 is nooit een documentatieverschil: voer de taak opnieuw uit of repareer de omgeving.

Waar elke modus wordt uitgevoerd:

| Waar                                                                                                                                  | Modus                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Functie PR — `ci.yml` job `docs-sync-strict`, `quality.yml` stap "Documentennauwkeurigheid"                                           | `pr` (automatisch); de taak passeert de basis als `BASE_SHA` en checkt uit met `fetch-depth: 2`                                                                                                                            |
| `merge_group`, `omni-queue/**` kandidaten, de volledige poortlijst van de fusietrein                                                  | `pr`                                                                                                                                                                                                                       |
| Release PR (`release/v* → main`), pushes, geplande en handmatige runs                                                                 | `release`                                                                                                                                                                                                                  |
| Release-Groen (`scripts/quality/validate-release-green.mjs`)                                                                          | HARD items worden uitgevoerd met `OMNIROUTE_GATE_MODE=pr` ("is de basis gebroken?"); het DRIFT item `derived-refresh` voert `npm run release:refresh-derived -- --check` uit (strikte weergave, opent nooit een basisrood) |
| Vrijgeven (`/generate-release` fasen 0a en 1; de vaardigheidsbedrading is een afzonderlijke, door de eigenaar goedgekeurde wijziging) | `npm run release:refresh-derived` schrijft de afgeleide bestanden; de release van PR's eigen controles worden vervolgens uitgevoerd in `release`-modus                                                                     |
| `nightly-derived-refresh.yml` (dagelijks, hoogste `release/vX.Y.Z`, overgeslagen onder release-freeze)                                | `npm run release:refresh-derived -- --profile=nightly`; op een diff houdt het ONE PR open vanaf `chore/derived-refresh`; gaat nooit samen                                                                                  |

De commando's erachter:

- `npm run facts` drukt elk afgeleid getal af als JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` drukt één waarde af, `--snapshot` leest de vastgelegde momentopname in plaats van de live-boom. Uitgang 2 wanneer de feiten niet kunnen worden verzameld.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) herberekent de afgeleide bestanden in één keer, in deze volgorde (stap-ID's voor `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (de momentopname), `docker-pulls`, `numbers` (het herschrijfplan van de tellingspoort toegepast op de documenten en vervolgens overgebracht naar hun `docs/i18n/` spiegels), `readme-diagrams`, `skills` (gegenereerde `SKILL.md`), `e2e-timings` (overgeslagen totdat de boom `syncE2eTimings`), `ui-keys` (snoeit de sleutels `en.json` heeft verwijderd en, met `--rewritten-since=<ref>` — standaard `origin/main` — zet Engelse waarden die sinds de laatste release zijn herschreven opnieuw in de wachtrij; de waarden worden in dezelfde run vertaald door de backend die is geconfigureerd in de omgeving of in `.env` (`OMNIROUTE_TRANSLATION_*`, alleen die sleutels worden gelezen) of door de Google engine. Zonder een backend schrijft het nooit `__MISSING__` markeringen: het releaseprofiel mislukt, de nightly slaat de sleutels over en `--allow-untranslated` schrijft ze met opzet), `llm-mirrors` en `verify-generated` (na schrijven moeten `check:generated-artifacts` en `check:agent-skills-sync` in de releasemodus passeren; overgeslagen in `--check` en wanneer `--only` het weglaat; een fout is exit 2). De `changelog` stap is opt-in (`--with-changelog`, alleen releaseprofiel). `--profile=nightly` raakt nooit een versieclaim aan. Met `-- --check` schrijft het niets en verlaat het 1 wanneer een bestand zou veranderen of een beheerde waarde handmatig moet worden bewerkt (beide worden vermeld); exit 2 bij een infrastructuurstoring. `--json` drukt het resultaat af als JSON. De `docker-pulls` stap telt de pull-tellingen van `diegosouzapw/omniroute` en `cheaperinference/omniroute` op Docker Hub op en schrijft de opgemaakte badge naar `docs/badges/docker-pulls.json`. De stap wordt overgeslagen in `--check` en het vernieuwen gaat door met het bestaande badgebestand intact als een Docker Hub-verzoek mislukt.
- `docs/reference/derived-facts.json` is de momentopname van de feiten die bij de laatste vernieuwing zijn gebruikt. Alleen de vernieuwing schrijft het. De README SVG generatoren lezen het, en PR-time unit-tests vergelijken de vastgelegde documenten en gegenereerde bestanden ermee — nooit met de live code. De enige live-vergelijking van de suite is "de release-vernieuwing sluit de cyclus" in `tests/unit/check-docs-counts-sync.test.ts`: met de live-feiten laat het herschrijfplan van de vernieuwing, toegepast in het geheugen, geen STRICT drift achter die het niet rapporteert, en herplanning verandert niets.

Om lokaal te reproduceren (een lokale uitvoering is standaard `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Zonder een oplosbare basis (geen `BASE_SHA`/`BASE_REF`, geen lokale `origin/release/v<version>`) drukt een lokale `pr` run een waarschuwing af en slaat de diff over in plaats van te mislukken.

### Functie: `i18n-ui-coverage`

| Script                            | Valideert                                                                                                                                                                                                                       | Blokkeren                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | UI i18n sleuteldekking is ≥ 65%                                                                                                                                                                                                 | Ja (beide modi)          |
| `check:ui-icu`                    | Elk bericht van elke UI-catalogus wordt gecompileerd met `IntlMessageFormat`                                                                                                                                                    | Ja (beide modi)          |
| `check-ui-value-drift` (inline)   | Een herschreven Engels** waarde** laat geen verouderde vertaling achter                                                                                                                                                         | Ja (alleen ontspanmodus) |
| `check-new-key-coverage` (inline) | A** nieuw** De Engelse sleutel wordt vertaald in elke landinstelling — en een `__MISSING__:`-markering wordt afgewezen                                                                                                          | Ja (alleen ontspanmodus) |
| `check-key-completeness` (inline) | Elke UI catalogus (en, met `--catalog=cli`, elke CLI-catalogus) bevat precies de sleutelset van zijn `en.json`; in `pr` modus veranderde elke catalogus de PR tegen zichzelf op de samenvoegbasis                               | Ja (beide modi)          |
| `check-translation-ratio`         | De reële vertalingsratio per landinstelling (identiek aan het Engels / tijdelijke aanduiding / ontbrekende bladeren buiten de toelatingslijst) mag niet groter zijn dan `config/quality/i18n-translation-baseline.json` + slack | Ja (alleen ontspanmodus) |

Heeft `fetch-depth: 0` — nodig, de waarde-drift-poort diffs `en.json` tegen de samenvoegbasis.

**Twee modi (sinds 13-11-2026).** Een functie PR voegt sleutels toe of herschrijft ze in `en.json` (en `bin/cli/locales/en.json`) en raakt geen andere landinstelling; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) faalt in een functie PR die dat wel doet. De andere landinstellingen worden één keer per release aangevuld door `release:refresh-derived`, dat `syncUiKeys()` in `scripts/i18n/sync-ui-keys.mjs` aanroept (ontbrekende sleutels toevoegen, verwijderde sleutels verwijderen, vertalingen van herschreven Engels markeren met `rewrittenSinceRef`, vertalen), of door een vertaalgolf. De poorten lezen de modus van `scripts/check/lib/gateMode.mjs`: in `pr` modus (functie PRs, `merge_group`, `omni-queue/**`) drukken de release-modus poorten boven `SKIP reason=pr-mode` af en sluiten 0 af; in `release` modus (de release PR, pusht naar `main`, `workflow_dispatch`, lokale runs) zijn ze streng als voorheen, en bij de release PR krijgen de diff-bewuste degenen `BASE_REF=origin/main`, dus beoordelen ze elke toets die de cyclus heeft toegevoegd of herschreven. Bekijk lokaal een voorbeeld van het feature-PR-oordeel met `--mode=pr`.

Een PR die nog steeds de locale catalogi wijzigt in `pr` modus (een vertaalgolf, de release-vernieuwing, een fix voor alleen vertalingen) wordt niet overgeslagen: `check-key-completeness` beoordeelt elke catalogus die wordt gewijzigd met dezelfde catalogus op de samenvoegbasis (`scripts/i18n/lib/touched-catalogs.mjs`) en faalt op een sleutel die de catalogus kwijt is, een sleutel `en.json` ontbreekt, een echte vertaling die is omgezet in een `__MISSING__:`-markering of in de Engelse tekst, of een waarde die niet langer de placeholders/tags interpoleert van een Engelse string die de PR niet heeft aangeraakt. Een catalogus die nieuw is in de PR moet de volledige `en.json`-sleutelset bevatten. Dat omvat, voor de catalogi die een PR aanraakt, wat de ratio- en CLI-pariteitspoorten zouden zien.

De locale-pariteitseenheidstests (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) volgen dezelfde modi tot en met `tests/_helpers/localeParityMode.ts`: in `pr` modus slaan ze sleutelpariteitsbeweringen over en laten ze de tijdelijke pariteit van sleutels vernieuwen waarvan het Engels is veranderd sinds de samenvoegbasis (elke sleutel wanneer de ondiepe checkout van de unit-testtaak deze niet kan lezen). Die helper is de** alleen** gesanctioneerde modus-voorwaardelijke overslaan: `check:test-masking` telt `.skip(` en `{ skip: true }` maar niet de berekende `{ skip: "<reason>" }` die het retourneert, dus `tests/unit/locale-parity-mode.test.ts` pint de lijst met tests die het mogen gebruiken — het toevoegen van één is een beoordeelde bewerking aan die lijst.

#### `check-ui-value-drift` — verouderde vertaling poort

Vangt de ene i18n-regressie op die de andere poorten structureel niet kunnen zien: een Engelse waarde wordt herschreven en de vertalingen afgeleid van het _vorige_ Engels blijven achter, zodat niet-Engelse gebruikers zelfverzekerd geformuleerde, nu verkeerde teksten blijven lezen.

Dit is echt verzonden. `oauthModal.googleOAuthWarning` werd herschreven toen de Antigravity login-helper landde (#5203);** 39 van 43 locaties** bewaarde tekst waarin operators werden verteld "de volledige URL te kopiëren en hieronder te plakken" — een stroom die niet kan worden voltooid voor die provider. Het bleef tot #8463 onopgemerkt omdat:

- `sync-ui-keys` vult alleen sleutels aan die dat wel zijn** afwezig** , nooit degenen die dat wel zijn** muf** ;
- `check-ui-keys-coverage` telt sleutel _aanwezigheid_, dus een verouderde vertaling scoort als gedekt;
- `check-translation-drift` volgt de `docs/i18n/<locale>/**.md`-documentatie weerspiegelt — leest nooit `src/i18n/messages/*.json`. Het draait in job `docs-sync-strict`: adviserend over PRs, strikt bij push en nachtelijk; de vertaalgolf vernieuwt de spiegels, niet de functie PR.

**Diff-bewust, niet gebaseerd op de basislijn.** Het vergelijkt `en.json` op de samenvoegbasis met de werkboom; voor elke sleutel waarvan de Engelse waarde is veranderd, is elke landinstelling die nog steeds een onaangeroerde vertaling bevat verouderd. Dit met opzet** bevriest reeds bestaande schulden** — a diff kan niet onthullen uit welk oud Engels een al lang bestaande vertaling afkomstig is, dus beoordeelt de poort alleen wat de huidige verandering raakt. Het alternatief (een hash-basislijn per sleutel) zou een ~ 600 KB gegenereerd bestand kosten, 3 × de grootste bestaande basislijn, die op elke i18n PR draait.

Twee manieren om hieraan te voldoen:

1. de betreffende vertalingen bijwerken, of
2. stel ze in op `__MISSING__:<new english>` — de runtime serveert vervolgens het gecorrigeerde Engels (`src/i18n/request.ts::deepMergeFallback`, #7258) en de belangrijkste wachtrijen voor vertaling.

Als de string** betekenis** veranderd, liever** de sleutel hernoemen** : een nieuwe sleutel kan geen verouderde vertaling overnemen. Dat is het patroon #8463 gebruikte.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Verlaat 0 met `SKIP reason=base-unresolved` wanneer de basiscatalogus niet kan worden gelezen (ondiepe kloon zonder de basisreferentie), wat `check-openapi-breaking` weerspiegelt. Alleen releasemodus: een functie PR herschrijft het Engels en stopt daar; de release-vernieuwing markeert de vertalingen die het heeft achtergelaten (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, zelfde `findStaleTranslations`).

### Functie: `i18n`

Volledige i18n-validatiematrix (één taak per landinstelling). De gehele functie is adviserend.

| Script                          | Valideert                              | Blokkeren                                               |
| ------------------------------- | -------------------------------------- | ------------------------------------------------------- |
| `validate_translation.py quick` | Volledigheid van de vertaling per land | **Adviserend** (`continue-on-error: true` op hele baan) |

### Functie: `pr-test-policy`

Werkt alleen op pull-aanvragen.

| Script                 | Valideert                                                                                                                            | Blokkeren |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `check:pr-test-policy` | PRs die de productiecode in `src/`, `open-sse/`, `electron/` of `bin/` wijzigen, moeten tests bevatten of bijwerken (harde regel #8) | Ja        |
| `check:test-masking`   | Gewijzigde testbestanden verminderen het netto aantal beweringen niet en voegen `assert.ok(true)` tautologieën toe                   | Ja        |
| `check:pr-evidence`    | PR body citeert test/VPS bewijs voor de verandering (mechaniseert Hard Rule #18 door PR proza — fragiel te grijpen, zie Backlog)     | Ja        |

### Functie: `test-vitest`

Loopt na `build`. Blokken worden samengevoegd bij falen.

| Suite            | Valideert                                    | Blokkeren                                                                                                                        |
| ---------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Ja                                                                                                                               |
| `test:vitest:ui` | UI componenttests — vitest runner            | **Blokkeren** — reeds bestaande fouten worden expliciet uitgesloten in `vitest.config.ts`; nieuwe mislukkingen mislukken de klus |

### Functie: `test-doc-pinned`

Draait op een pull-aanvraag zonder code die documenten of berichtencatalogi wijzigt (`code != 'true'` en `docs == 'true'` of `i18n == 'true'`). Blokken worden samengevoegd bij falen (toelatingsvoorwaarde `pr-without-code`, die de `if` van de taak weerspiegelt).

Zo'n PR slaat de unit-, Vitest en integratietaken over, maar sommige tests lezen een document of een catalogus als een bestand (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Tot 28-11-2026 draaiden ze alleen in de omni-wachtrijbatch, waarbij een docs PR die er één kapot maakte de hele batch rood maakte.

| Script                                        | Doet                                                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Geeft een overzicht van de bijgehouden testbestanden die een gewijzigd document of catalogus een naam geven, of een map die dit bevat               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Voert die lijst uit met de opdrachten `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` en `test:vitest:ui`, gelezen vanuit `package.json` |

De gewijzigde bestanden worden gelezen uit de merge commit van het pull-verzoek, eerste ouder tegen de merge (`git diff --name-only --no-renames HEAD^1 HEAD`): wat de PR verandert bovenop de basistip, met beide paden van een hernoeming. De taak noemt geen gebeurtenis SHA en haalt niets op, en mislukt als het afrekenen geen samenvoeging van twee ouders is.

Een test geeft een bestand een letterlijke naam, een import (relatief, of via de `@/` en `@omniroute/open-sse/` aliassen), of een sjabloon met interpolatie, waarvan de statische map telt (`docs/i18n/${locale}/...` name `docs/i18n`). Er wordt één niveau van helpers gevolgd: een niet-testmodule onder `tests/` of `scripts/` die het gewijzigde bestand een naam geeft, pint elke test die het importeert of geeft het pad een naam. De selectie gaat ten koste van het uitvoeren van een test. Een bestand dat door geen enkele suite van deze taak wordt verzameld (een e2e-specificatie, een test van een subpakket) wordt vermeld in het taakoverzicht en wordt niet uitgevoerd.

Een lege selectie beëindigt de taak vóór enige installatie. Met code in de diff slaat de taak over: de unit-, Vitest en integratietaken worden elke test uitgevoerd.

Wat de selectie nog steeds niet kan zien, en dus nog steeds alleen in de batch draait:

- een document dat bereikt wordt via twee of meer helpermodules (een helper van een helper);
- een document dat wordt gelezen door een script, de test spawnt zonder het pad van het script een letterlijke naam te geven, of door een module onder `src/` of `open-sse/` die de test importeert.

### Nachtelijke workflows (gepland, adviserend)

Deze draaien volgens een cron-schema (en `workflow_dispatch`), nooit op PRs. Ze zijn allemaal adviserend.

| Werkstroom             | Valideert                                                                                                                                                         | Blokkeren      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | snelle controle van eigendomstests met een willekeurig aantal + hoge runs                                                                                         | **Adviserend** |
| `nightly-resilience`   | heap-groeipoort, chaosfout-injectie, k6 load/soak                                                                                                                 | **Adviserend** |
| `nightly-llm-security` | promptfoo injection guard (blokmodus) + garak-sondes (overgeslagen zonder providergeheim)                                                                         | **Adviserend** |
| `nightly-schemathesis` | OpenAPI-contractfuzzing (schemathese) tegen een live OmniRoute met behulp van `docs/openapi.yaml` — oppervlakken spec-schendingen / onverwerkte 500s (Fase 8 B.4) | **Adviserend** |
| `nightly-mutation`     | Stryker-mutatietests scoren over de snelle unit-lane — overlevende mutanten aan het oppervlak zijn zwak beweert                                                   | **Adviserend** |
| `nightly-compat`       | Compatibiliteitsmatrix voor knooppuntengines over de ondersteunde `engines.node` bereiken                                                                         | **Adviserend** |

Release-Green (`nightly-release-green.yml`) voert `check:fresh-install-natives` ook uit in de geplande sweeps, nooit op een push. Het lost onze gedeclareerde afhankelijkheden op zoals `npm install -g omniroute` dat doet, zonder ons lockfile of `overrides`, en downloadt geen pakket. Een native pakket dat naar verschillende versies kan worden omgezet, is HARD. Alleen een native pakket dat nieuwer is dan `package-lock.json` wordt vermeld. Wanneer npm niet wordt opgelost, wordt het item gerapporteerd als DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` bewaart `ci.yml`, `preview-artifact.yml`, Release-Green en `preflight-build.sh` op het pakket dat `npm-publish.yml` verzendt: dezelfde scripts die de inhoud ervan veranderen, in dezelfde volgorde, en dezelfde opstartopties. `check:pack-boot` genereert de CLI-opdrachten voor zijn eigen pakket en herstelt vervolgens de vastgelegde bestanden.

Prestatiebasislijnen (heap, TTFB, bouwtijd) worden vastgelegd, niet gated: zie [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Snelheidsfase (2026-08-30 → v4.0 LTS): elke basislijn wordt met 20% losgemaakt

Beslissing van de eigenaar (30-08-2026): tot de modularisering van v4.0 is de verzendsnelheid belangrijker dan het vasthouden van de schuldengrens. Elk** numeriek** De ratelbasislijn werd in één controleerbare passage met 20% losgemaakt en de fase wordt verklaard in `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Wat is er veranderd                                                                                                                                                                                  | Waar                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lager-is-beter telt × 1,2, hoger-is-beter percentages ÷ 1,2 (dekkingsvloer 60 behouden, `eslintErrors` blijft 0, `eslintWarnings` 0 → 20% van het bevroren onderdrukkingsaantal) | `quality-baseline.json` (`_relax_velocity_2026_08_30` -notitie vermeldt elke vóór → erna)              |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                     | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, elke `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                  | `file-size-baseline.json`                                                                              |
| per bestand / per TS-code telt × 1.2                                                                                                                                                                 | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                  | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` wordt adviserend terwijl `_policy.requireTighten === false`                                                                                                                      | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nachtelijke `bank-ratchet-shrinks` -pauzes (het zou de gemeten krimp opvangen en de hoofdruimte ongedaan maken)                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

Toelatingslijsten (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) zijn dat wel** niet** begrotingen en werden niet aangeraakt. Pass/fail beleidspoorten (geheimen, SQL regels, docs/env contract, i18n-pariteit, eenheidstests) zijn ongewijzigd — een rode test is nog steeds een rode test.

**Gereedschap**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — de eenmalige ontspanning (`scripts/quality/relax-baselines.mjs`); weigert twee keer met hetzelfde briefje te rennen.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — meet elke numerieke poort op de manier waarop CI dat doet en drukt de resterende vrije ruimte per poort af (`scripts/quality/baseline-headroom.mjs`). De nachtelijke `baseline-headroom` taak publiceert de tabel in het overzicht van de workflowrun en uploadt het JSON/Markdown rapport als `baseline-headroom-<run_id>`, dat 90 dagen wordt bewaard. Waarschuwings- en kritieke rijen identificeren poorten binnen 10% van hun limiet of er al overheen. Bekijk deze rapporten als een vroege waarschuwing voor budgetten die worden verbruikt; inspecteer de `_rebaseline_*` aantekeningen van de overtredende poort. De taak creëert of actualiseert niet langer een permanent probleem; #12149 bewaart de eerdere rapportgeschiedenis.

**Nieuwe codemodus (Clean-as-You-Code) — sinds 30-08-2026, alleen PR fast-path**

Bij `pull_request` gebeurtenissen geeft `quality.yml` `--base-ref <PR base SHA>` door aan `check:file-size`, `check:complexity-ratchets` en `check:dead-code`. Voor `check:complexity-ratchets` en `check:dead-code` vergelijkt de poort HEAD met de samenvoegbasis** beperkt tot de bestanden die de PR aanraakte** (`scripts/check/newCodeMode.mjs`: de samenvoegbasis wordt gematerialiseerd in een wegwerp `git worktree`, ESLint/knip wordt daar uitgevoerd en op HEAD zijn de aantallen per bestand verschillend):

- **blokkeren** — de PR heeft cyclomatic/cognitive -overtredingen of dode exports toegevoegd in bestanden die het heeft gewijzigd (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` in het logboek);
- **adviserend** — het mondiale totaal versus de bevroren basislijn. Overgeërfde drift veroorzaakt nooit een onschuldige PR; de drift wordt opnieuw bevroren bij de afstemming van de release en in de gaten gehouden door de headroom-job.

`check:file-size` gebruikt de basisref op zijn eigen voorwaarden (`scripts/check/check-file-size.mjs`, #8522): het controleert elk bron- en testbestand in de boom, leest het aantal regels van ieder bestand op de PR basis met `git show` en faalt een bestand alleen als het groter wordt dan het basislijnplafond (`frozen` / `testFrozen` of `cap` / `testCap` voor een bestand buiten de basislijn) en de basisgrootte. Een bestand dat al op de basis ronddreef, roodt daarom nooit een onschuldige PR.

`check:boundary:ratchet` past dezelfde regel toe op zijn enkele getal (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): bij PR gebeurtenissen passeren zowel `quality.yml` fast-gates als de `ci.yml` lint-taak de PR basis SHA, de basiscommit wordt gemeten aan de hand van een `git archive` export, en de PR mislukt alleen wanneer het aantal `open-sse → src` randen groter is dan de grootste van `metrics.boundaryOpenSseToSrc` en de telling op de basis. Basisdrift boven het plafond wordt gerapporteerd (`base drift herdado`), maar veroorzaakt nooit een onschuldige PR; push → main houdt het absolute plafond in stand, en een onoplosbare basis SHA valt daarop terug met een waarschuwing. Bij een relatieve mislukking vermeldt de poort maximaal tien importranden die afwezig zijn in de basis als `[boundary] new edge: <from> → <to>` vóór het vonnis en rapporteert hoeveel er is weggelaten. In GitHub Actions produceert elke vermelde rand ook een foutannotatie, gekoppeld aan het importerende bestand wanneer het pad ervan binnen de weergavelimiet van 200 tekens past en geen oudere `##[` workflow-opdrachtmarkering bevat.

Een omni-queue-kandidaat (een push naar `omni-queue/**`, zie [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) krijgt dezelfde behandeling als een pull-verzoek: beide workflows geven de kandidatenbasis (`needs.changes.outputs.candidateBase`) door als `--base-ref`, en `check:ts7-diagnostics-ratchet` loopt er ook tegenaan. Voor de twee nieuwe-code-poorten is de vergelijkingsbasis die SHA zelf, niet de eerste ouder van de bovenste merge-commit, dus elk pull-verzoek van de batch wordt beoordeeld.

`workflow_dispatch` -runs, de release-green sweep en de nightly headroom job hebben geen PR basis en behouden de absolute (globale) vergelijking. Dekking, duplicatie en typedekking blijven voorlopig mondiaal (hun tools produceren niet goedkoop een verschil per bestand) — kandidaten voor dezelfde behandeling.

**De fase afsluiten bij v4.0 (LTS = strakker dan voorheen, niet "terug naar normaal")**

1. Op de pure `release/v4.0.0` tip: `npm run quality:headroom --json` voor de goede orde, dan `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — van elke typecheckpoort, elke basislijn daalt naar de gemeten waarde.
2. Verwijder `_policy` uit `quality-baseline.json` (herwapent `--require-tighten` en het nachtelijk bankieren), herstel `THRESHOLD = 36` (of hoger) in `check-openapi-coverage.mjs`.
3. Verscherp dan gemeten waar de modularisering zijn vruchten heeft afgeworpen: bestandsgrootte `cap` terug naar 1000 (of 800), dekkingsvloeren + 5, dode exports 0 voor de gemodulariseerde pakketten.

## Ratchet-baseline (`quality-baseline.json`)

De ratchet-engine (`scripts/quality/check-quality-ratchet.mjs`) leest `quality-baseline.json`
en vergelijkt deze met de zojuist verzamelde `quality-metrics.json`. Elke metriek die
verder verslechtert dan de epsilon, laat de build mislukken. In `ci.yml` wordt de engine
twee keer uitgevoerd op disjuncte delen van de baseline: `--only coverage.` in
`test-coverage` en `--except coverage.` in `quality-gate` (zie
[De coverage-ratchet wordt uitgevoerd in `test-coverage`](#de-coverage-ratchet-wordt-uitgevoerd-in-test-coverage)).

Momenteel bijgehouden metrieken:

| Metriek               | Richting | Betekenis                                          |
| --------------------- | -------- | -------------------------------------------------- |
| `eslintWarnings`      | `down`   | Het aantal ESLint-waarschuwingen mag niet toenemen |
| `coverage.statements` | `up`     | Statementdekking mag niet afnemen                  |
| `coverage.lines`      | `up`     | Regeldekking mag niet afnemen                      |
| `coverage.functions`  | `up`     | Functiedekking mag niet afnemen                    |
| `coverage.branches`   | `up`     | Branchdekking mag niet afnemen                     |

De baseline bijwerken na een echte verbetering:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

De vlag `--update` schrijft de huidige gemeten waarden naar `quality-baseline.json`.
Een verbetering vastleggen is werk voor releases/nachtelijke builds, niet voor een feature-PR:
`--require-tighten` (Fase 6A.5) laat een niet-vastgelegde verbetering alleen in release-modus
(push, schedule, de release-PR, lokale runs) mislukken. In een feature-PR (`pr`-gate-modus)
wordt de verbetering ter informatie weergegeven en slaagt de controle; een regressie laat de
controle in beide modi mislukken. Tijdens de velocityfase is dit overal adviserend
(`_policy.requireTighten: false`). Zie
[Gegenereerde bestanden en afgeleide baselines die bij een release worden geschreven](#gegenereerde-bestanden-en-afgeleide-baselines-die-bij-een-release-worden-geschreven).

### CodeQL-ratchet: vernieuwingsfrequentie en handmatige trigger

**Bereik.** In een pull request (`CODEQL_RATCHET_SCOPE: auto` in `ci.yml` → `quality-gate` en
`quality.yml` → `lint-guard`) beoordeelt de gate wat de PR introduceert: de openstaande CodeQL-alerts
van de eigen analyse van de PR (`refs/pull/N/head`, bij de head-commit) waarvan het alertnummer
niet openstaat op de baset branch. De controle mislukt alleen wanneer de PR ten minste één alert
introduceert en het aantal op de base plus de geïntroduceerde alerts groter is dan
`metrics.codeqlAlerts.value`. De controle wacht maximaal
`CODEQL_RATCHET_WAIT_SECONDS` (900 in beide workflows; `--wait` heeft voorrang), waarbij elke
60 seconden wordt gepolld op de analyse van de head. Een 5xx wordt één keer opnieuw geprobeerd.
Bij afwezigheid van een analyse of een andere API-fout valt de controle terug op het onderstaande
releasebereik en wordt dit in het log vermeld. Wanneer de base al boven de limiet zit, geeft het
PR-bereik een `::warning`-annotatie ("release over the CodeQL ceiling: N > M") op de PR-controle
zonder de PR te laten mislukken. Reproduceer lokaal een PR-resultaat met
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Waar het releasebereik blokkeert.** Het releasebereik telt de openstaande alerts van de
standaardbranch op tegen de limiet. Het blokkeert alleen bij pushes naar `main`: `ci.yml` en
`quality.yml` worden bij een push alleen uitgevoerd voor `main` en `omni-queue/**`, de stap is
`continue-on-error` op een omni-queue-kandidaat, en Release-Green registreert dit als een DRIFT-item,
dat nooit een base-red opent. Voor `main` blokkeert een release boven de limiet dus niets: twee PR's
die elk één alert toevoegen aan een base met 5 slagen beide, en de release bereikt 7 zonder rode
controle, alleen met de `::warning` op latere PR's. De optionele
`validate-release-green.mjs --codeql-hard` (standaard uitgeschakeld; naar keuze van de eigenaar)
maakt een gemeten aantal boven de limiet HARD, zodat het de base-red-issue opent die merges
tegenhoudt. Een overgeslagen meting blijft DRIFT. Als je dit inschakelt in
`nightly-release-green.yml`, zijn ook `security-events: read` en `GH_TOKEN` nodig op de
validatiestap. Zonder deze machtigingen slaat de ratchet de controle over en meldt het item
"not measured".

Het releasebereik leest de **repositorystatus, die volgens een schema wordt vernieuwd — niet per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` rapporteert
`state: configured`, `schedule: weekly`: de scan met GitHub's default-setup, geen analyse per push.
Gevolg: nadat een PR die alerts **OPLOST** is gemerged, blijft het releasebereik het oude, hogere
aantal lezen totdat de volgende geplande scan wordt uitgevoerd. Open PR's worden in het PR-bereik
beoordeeld, dus het verouderde releaseaantal maakt ze niet langer rood.

**Handmatig vernieuwen**: `gh workflow run codeql.yml --ref release/vX.Y.Z` voert de
analyse opnieuw uit en publiceert de alerts binnen enkele minuten opnieuw. Lees eerst
`.github/workflows/codeql.yml` — de header legt uit dat deze alleen
`workflow_dispatch` gebruikt **omdat dit conflicteert met GitHub's "default setup"**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Het herstellen van `push`/`pull_request`/
`schedule`-triggers vereist **eerst een actie van de eigenaar**: Settings → Code security →
CodeQL: Default → Advanced. Voeg geen `schedule:`-trigger toe zonder die omschakeling — deze
zal alleen mislukte runs opleveren.

**Verscherp de baseline nadat het aantal is gedaald** — `node scripts/check/check-codeql-ratchet.mjs
--update` schrijft het nieuwe gemeten aantal naar `quality-baseline.json` →
`metrics.codeqlAlerts.value`, zodat de ratchet niet stilzwijgend een regressie terug naar de oude
limiet toestaat. Werkend voorbeeld (2026-09-02/03): PR #12502 loste 7 echte alerts op
(13 → 6 gemeten openstaande alerts); PR #12530 verscherpte de bevroren baseline van 11 → 6 om
hiermee overeen te komen; de resterende 6 werden vervolgens met een onderbouwing per alert
afgewezen, waardoor er 0 open alerts overbleven.

**Afwijzingen zijn de beslissing van de operator (Hard Rule #14)** — wijs een CodeQL-alert nooit
af zonder de technische onderbouwing in de afwijzingsopmerking vast te leggen: `won't fix` voor
een vereiste vanuit het upstream-protocol, `used in tests` voor een testfixture, `false positive`
voor een sanitizer die CodeQL niet kan zien (precedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Testherhaalbeleid (WS5.4, v3.8.49)

Herhalen gebeurt per runner, nooit als algemene retry voor alles — een algemene retry verandert echte regressies
in onzichtbare flakiness:

| Runner           | Beleid                                                                                                                           | Waarom                                                                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` alleen in CI, met `trace: on-first-retry`                                                                           | Browser-/netwerktiming is daadwerkelijk niet-deterministisch; elke retry met een trace verandert flakiness in een diagnostisch artefact |
| Vitest           | GEEN algemene retry. Een aantoonbaar flaky test krijgt een expliciete retry per test (zichtbaar in de diff, beoordeeld in de PR) | Houdt de quarantainelijst in de repository, nooit ondoorzichtig                                                                         |
| node:test (unit) | NOOIT retry                                                                                                                      | Een flaky unittest is een bug in de test — los die op, voer de test niet opnieuw uit                                                    |

Beoogde SLO's zodra de telemetry voor flakiness beschikbaar is (WS5.2/5.3): <1% flakiness per test
(drempelwaarde voor "nu oplossen"), ≥95% geslaagde pipelines. Referentiewaarden uit de sector —
kalibreer opnieuw op basis van onze eigen metingen.

## Verloop van releasebrede ratchets (WS5.5, v3.8.49)

Wanneer een ratchet (bestandsgrootte, complexiteit, eslint-waarschuwingen) achteruitgaat op de ZUIVERE
release-tip — d.w.z. dat de COMBINATIE van merges de regressie heeft veroorzaakt en geen enkele PR de
regressie afzonderlijk op zijn eigen branch reproduceert — is de oplossing **eenmalig de verantwoordelijkheid van de release captain, op de
release-branch**: geef de voorkeur aan extractie/refactoring; stel de baseline alleen opnieuw vast met de gedocumenteerde
motivering. Schuif gecombineerd verloop nooit af op de PR van een bijdrager en stel de baseline nooit
per PR opnieuw vast (dat verbergt echte regressies). Maak eerst onderscheid: reproduceer de
rode status op de zuivere tip in een probe-worktree voordat je aanneemt dat jouw PR deze heeft veroorzaakt.

## Gegenereerde bestanden en afgeleide baselines (geschreven bij release)

Plan 2026-11-13 ("afgeleide getallen en teksten worden alleen bij release opgelost"): een feature-PR wijzigt de
**bron** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, de skillcatalogus, de
catalogus voor de gratis laag, een nieuwe e2e-specificatie. De PR genereert de uit die bron berekende bestanden niet opnieuw
en boekt geen gemeten verbetering op in een baseline. Die bestanden worden eenmaal herschreven door de
release-refresh (`release:refresh-derived`) of door een nachtelijke refresh-PR. Hiervoor bevatte elke sibling-PR zijn eigen
gegenereerde kopie, die conflicten veroorzaakte met de volgende merge (2026-11-13: 30 van 321 openstaande
PR's herschreven `PROVIDER_REFERENCE.md`, 26–28 herschreven de README-diagrammen).

**De guard.** `check:pr-derived-paths` (job `pr-test-policy`) laat een feature-PR mislukken die een
bestand aanraakt van een familie in `config/quality/derived-paths/`:

| Familie     | Bestanden                                                                                                                                                                                                                                                              | Herschreven door                                                                                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; de twaalf gegenereerde README SVG's; `skills/*/references/**`; de `SKILL.md`-bestanden die geen aangepast blok hebben | `release:refresh-derived` (feiten, docker-pulls), `node scripts/release/reach-facts.mjs` (nachtelijk), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                      | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                         |

Schrijvers (`release/v*`, `chore/derived-*` en `chore/bank-ratchet-*` voor baselines) zijn vrijgesteld; dat geldt ook voor
een PR die alleen één familie plus de bijbehorende onderdelen wijzigt (voor `generated`: de generatorscripts, hun
tests, de invoer voor agent-skills — `src/shared/constants/agentSkills.ts`, de handgeschreven `skills/**`
documentatie, `docs/openapi.yaml` — en `changelog.d/**`), bijvoorbeeld een wijziging in de hero-layout met de opnieuw
gegenereerde SVG, of een skills-fix waarvan de test de opnieuw gegenereerde `SKILL.md`-bestanden leest. Een
`SKILL.md` met een handgeschreven `<!-- skill:custom-start -->`-blok maakt geen deel uit van de familie: het aangepaste
blok blijft naast een feature bewerkbaar.

Opruimen van verweesde bestanden wordt evenmin door de families beoordeeld: een PR mag `docs/i18n/<locale>/<doc>` verwijderen
wanneer de mergebasis die spiegel had en `<doc>` niet langer in de head van de PR bestaat, en mag
`.i18n-state.json` alleen bewerken om dergelijke documenten uit `sources` te verwijderen. De guard vermeldt die
bestanden onder `orphan-cleanup`. Het verwijderen van de spiegel van een document dat nog steeds bestaat, blijft een overtreding:
geen enkele andere pipeline houdt die status bij, en de spiegels van `llm.txt` en `CHANGELOG.md` hebben hun eigen schrijvers.

**De controles, per gate-modus** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                             | `pr` (feature PR, queue batch)                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | elke skill moet gelijk zijn aan de uitvoer van de generator               | alleen de skills waarvan de gegenereerde tekst (buiten het aangepaste blok) of `references/` door de PR wordt gewijzigd; anders `SKIP reason=pr-mode`                                                                                                                       |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | elke SVG is gelijk aan de generator; elke spec heeft een timingvermelding | alleen de artefacts die door de PR worden gewijzigd; de rest `SKIP reason=pr-mode`; geen diff-basis → elk artefact wordt beoordeeld (fail-closed)                                                                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | elke SVG                                                                  | alleen een SVG die door de PR wordt gewijzigd, wanneer de basis kan worden opgelost; de ondiepe PR-checkout van `test-unit` heeft geen basis, dus daar wordt de test overgeslagen met `SKIP reason=base-unresolved` en verzorgt `check:generated-artifacts` de vergelijking |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | elke spec heeft een vermelding                                            | dezelfde regel als voor de SVG-tests (een nieuwe spec wordt uitgevoerd met het mediane gewicht)                                                                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                               | niet-geboekte verbetering mislukt (tenzij `_policy`)                      | verbetering wordt gemeld, maar veroorzaakt nooit een fout; een regressie mislukt nog steeds                                                                                                                                                                                 |

De release-modus behoudt de uitkomsten, exitcodes en berichten die deze checks vóór de splitsing
hadden; er wordt hoogstens één regel toegevoegd met de opgeloste modus (`[agent-skills-sync] mode=release (auto: local run)`).
De tests worden overgeslagen via de `{ skip: releaseOnlyUnlessTouched(...) }`-optie van node:test, die
`check:test-masking` in een blok met alleen rapportage vermeldt (het is noch `.skip(` noch `{ skip: true }`, en
telt dus niet als een harde skip). `check:generated-artifacts` wordt uitgevoerd waar de basis kan worden opgelost: in job
`lint` (`fetch-depth: 0`), direct na `check:agent-skills-sync`. Lokaal
toont `npm run check:generated-artifacts -- --mode=pr` wat die stap op een PR beoordeelt. De
kruiscontrole van het providertotaal van `check:docs-counts` ("Provider reference total (doc vs live modules)") maakt deel uit van de
counts-gate en volgt de eigen modi van die gate.

Niet onderdeel van een familie, met opzet: beleidsbestanden waarover mensen beslissen
(`gate-manifest.json`, de allowlists, `admission-policy.json`, `provider-assets-provenance.jsonl`,
`model-lifecycle.json`) en plafonds die een feature-PR mogelijk samen met code moet aanpassen
(`quality-baseline.json`-metriekvermeldingen, de typecheck-/bestandsgrootte-/complexiteitsbaselines,
`eslint-suppressions.json` — opgeschoond door de pre-commit ESLint-run wanneer een PR een bevroren schending
oplost). `src/i18n/routeNamespaces.generated.json` wordt ook gegenereerd, maar blijft in feature-PR's:
de app importeert het tijdens runtime, dus het kan niet wachten op een verversing.

## Verkleiningen van ratchets vastleggen — de neerwaartse richting (#8584)

De ratchet is maar half geautomatiseerd, en dan nog de verkeerde helft. Een limiet **verhogen** is een
handmatige JSON-bewerking die tien seconden duurt en de snelste manier is om een rode PR te deblokkeren.
Een limiet **verlagen** vereist dat iemand `--update` uitvoert en het resultaat commit — en totdat
de job `bank-ratchet-shrinks` werd toegevoegd, voerde geen enkele workflow dit uit. Het gemeten gevolg
(2026-07-25): 18 bevroren bestanden zaten al op of onder de limiet van 800 regels voor nieuwe bestanden, met als ergste
132× (`src/shared/validation/schemas.ts`, 19 regels met een limiet van 2.523); het
complexiteitsplafond liep op van `1794 → 2169` verspreid over ~37 opmerkingen over het opnieuw vaststellen van de baseline, met precies één
daling (−1); en "volgende cyclus aanscherpen via `--update`" werd 31 keer geschreven en één keer
nageleefd. Een limiet die langer blijft bestaan dan de code waaraan die te danken is, verandert elke voltooide
opsplitsing stilzwijgend in extra groeiruimte voor degene die het bestand vervolgens bewerkt.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** sluit die lus:

|                      |                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Wordt uitgevoerd bij | `schedule` (3×/dag) + `workflow_dispatch` — bewust **niet** bij `push`                                               |
| Meet                 | de hoogste `release/vX.Y.Z`, met dezelfde resolutie + injectiebeveiliging als `release-green`                        |
| Schrijft             | `check:file-size --update` en `check:complexity-ratchets --update` (beide zijn door hun opzet uitsluitend verlagend) |
| Verifieert           | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                             |
| Levert               | één altijd actuele PR voor de release-branch — geforceerd bijgewerkt, nooit gespamd                                  |

Vastlegging gebeurt gebundeld in plaats van per push, omdat er geen latentievereiste is (een verkleining die
binnen 8 uur wordt vastgelegd is prima), terwijl een uitvoering per merge tijdens mergecampagnes de PR-branch
herhaaldelijk opnieuw zou bouwen en telkens de kosten van een volledige ESLint-doorloop met zich mee zou brengen. Detectie blijft plaatsvinden bij
push (`release-green`); alleen het vastleggen gebeurt gebundeld.

### De veiligheidsverificatie

De job schrijft zonder toezicht naar de baselines, dus `verify-ratchet-bank.mjs` maakt
dat aanvaardbaar. Het vergelijkt de tree na `--update` met `HEAD` en **breekt de job af
voordat er een commit bestaat** — zonder een PR te openen — tenzij elke wijziging een van de volgende is:

- een numerieke `frozen`- of `testFrozen`-vermelding die is **verlaagd** of **verwijderd**
- `complexity-baseline.json` → `count` **verlaagd**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **verlaagd**

Al het andere mislukt: een getal verhogen, een vermelding toevoegen, `cap`/`testCap` wijzigen of
een `_rebaseline_*`-opmerking verwijderen/herschrijven (die opmerkingen vormen het auditspoor voor waarom elk
plafond bestaat en worden opgeslagen in hetzelfde `frozen`-object als de bestandsvermeldingen).
Een bot die een limiet zou kunnen verhogen, zou strikt slechter zijn dan de status quo. Regressiebeveiliging:
`tests/unit/verify-ratchet-bank.test.ts`.

De job pusht nooit naar `release/*` — een mens merget de PR, zodat een onjuiste meting
niet zonder beoordeling kan worden opgenomen.

## Toelatingslijstbeleid

Elke poort die niet kan falen bij reeds bestaande overtredingen gebruikt een bevroren toelatingslijst (bijv. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Het beleid is:

**Los de oorzaak op; gebruik de toelatingslijst alleen als de overtreding al bestaat en niet in dezelfde PR kan worden opgelost.**

Wanneer u een vermelding aan een toelatingslijst toevoegt:

1. Voeg een opmerking toe met de motivering.
2. Verwijs naar het trackingprobleem (bijvoorbeeld `// #3498 — Phase 2 feature, not yet implemented`).
3. Verwijder de vermelding in dezelfde PR die de overtreding verhelpt — Een verouderde vermelding die niet langer een actieve overtreding onderdrukt, is op zichzelf een defect (6A.3 verouderde handhaving zal de poort op een verweesde vermelding op de toelatingslijst mislukken zodra deze is geïmplementeerd).

Doen** niet** voeg vermeldingen op de toelatingslijst toe om tests sneller te laten slagen. Een groene poort met een groeiende toelatingslijst is een vals gevoel van kwaliteit.

### Wanneer een poort het begeeft op uw PR

1. **Lees de poortuitgang zorgvuldig** — vertelt u precies welk bestand of symbool de regel heeft overtreden.
2. **Herstel de overtreding** — De meeste poorten zijn deterministische bestandssysteemcontroles die slagen zodra de code correct is.
3. **Als de overtreding al bestond** (dat wil zeggen, je hebt het niet geïntroduceerd, maar de poort bedekt het nu): voeg een vermelding op de toelatingslijst toe met een motiveringsopmerking en een trackingprobleem.
4. **Als de poort een ratel is** (dekking, ESLint -waarschuwingen, duplicatie, complexiteit): uw wijziging heeft de statistiek verslechterd. Los het onderliggende probleem op, of voer (zelden) `npm run quality:ratchet -- --update` uit als de wijziging opzettelijk is en de metrische verslechtering acceptabel is — maar documenteer waarom in de PR -beschrijving.
5. **Adviserende poorten** (`continue-on-error: true`) zijn informatieve — Ze blokkeren de samenvoeging niet, maar verschijnen in de CI samenvatting. Repareer ze toch.

---

## Een nieuwe gate toevoegen

1. Maak `scripts/check/check-<name>.mjs` (of `.ts`) aan. Beleids-gates eindigen met exitcode 0/1.
   Gates in ratchet-stijl schrijven via `collect-metrics.mjs` een metriek naar `quality-metrics.json`.
2. Voeg `"check:<name>": "node scripts/check/check-<name>.mjs"` toe aan `package.json`.
3. Neem deze op in `.github/workflows/ci.yml` onder de juiste job
   (beleid → `lint` of `docs-sync-strict`; ratchet → `quality-gate`).
4. Als de gate een allowlist heeft, pas dan `reportStaleEntries()` uit
   `scripts/check/lib/allowlist.mjs` toe, zodat verouderde items automatisch worden gedetecteerd.
5. Schrijf een test in `tests/unit/build/` die de detectielogica van de gate afdekt.
6. Werk dit document bij (voeg een rij toe aan de relevante jobtabel).

---

## Agenttooling: LSP-in-the-loop (opt-in)

Naast de CI-gates levert OmniRoute een **optioneel** `agent-lsp`-geraamte
(een `.mcp.json` op projectniveau, Fase 7 Taak 15). Maak `.mcp.json` aan
om een TypeScript-taalserver beschikbaar te stellen aan programmeeragents, zodat zij symbolen /
diagnostiek oplossen **voordat** ze code schrijven — een compile-before-claim-aanvulling op
`typecheck:core` die fouten door 'verzonnen symbolen' bij de bron vermindert. Deze wordt bewust
niet automatisch geladen (je kiest en verifieert zelf de MCP↔LSP-bridge); een defect item registreert alleen een
verbindingsfout en onderbreekt nooit sessies.

---

## Rationalisatie-backlog (ROI-beoordeling — Fase 9 Onda 3)

Deze inventaris is op 2026-06-17 afgestemd op `ci.yml` (de vorige versie liet
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` weg). Een ROI-beoordeling van de
afgestemde set identificeerde de volgende rationalisatiekandidaten. **De merges
zijn mechanische CI-wijzigingen; de omschakelingen/verwijderingen zijn
beleidsbeslissingen die aan de operator zijn voorbehouden.** Niets hieronder is
nog toegepast.

**Ook hierboven niet gedocumenteerd** (adviserend, weinig signaal): de job
`docs-lint` (markdownlint + Vale, de volledige job heeft
`continue-on-error`) en de zelfstandige scanner-workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` staat in
`quality-baseline.json`, maar is niet gekoppeld aan een blokkerende ratchet in
`ci.yml` — de metriek is momenteel verweesd.

### Samenvoegen / dedupliceren (mechanisch, lager risico)

Elke kandidaat is op 2026-06-17 gevalideerd tegen de actuele gate-status
(vertrouwen maar verifiëren); verschillende "voor de hand liggende" merges
bleken verborgen achterstallig werk te bevatten en zijn **geen** probleemloze
invoegingen.

- **`check:docs-sync` wordt tweemaal uitgevoerd** — zelfstandig in de job
  `lint` en opnieuw binnen `check:docs-all` (`docs-sync-strict`) en de husky
  pre-commit-hook. ✅ **GEREED** — de zelfstandige aanroep vanuit `lint` is
  verwijderd.
- **CVE-scanning** — ❌ **GEEN probleemloze merge.** `audit:deps` blokkeert
  advisories met hoge en kritieke ernst (bij niet-PR-runs en bij pull requests
  die een dependency-manifest wijzigen) en onvolledige audits in alle vijf
  lockfiles. `check:vuln-ratchet` (osv) faalt bij een _regressie_ ten opzichte
  van de ingecheckte baseline en weigert ontbrekende metingen wanneer die
  vereist zijn. Behoud beide om de vaste npm-ernstgrens, onafhankelijke
  auditbewijzen per package en de OSV-baselinecontrole te behouden.

### Uitzonderingen voor dependency-advisories

`config/quality/dependency-audit-exceptions.json` bevat de advisories die
`audit:deps` en `check:vuln-ratchet` buiten beschouwing laten zolang een fix niet
kan worden doorgevoerd (`scripts/lib/dependency-audit-exceptions.mjs`).
Een entry benoemt één package onder één versie, de GHSA-id's waarop deze van
toepassing is, de ontwikkelafhankelijkheden die het mogen vereisen, een
`expiresAt`, een tracking-issue en de reden. Een entry is alleen van toepassing
zolang:

- elke kopie van het package onder de fix in dat lockfile `dev: true` is en
  uitsluitend vereist wordt door de vermelde ontwikkelafhankelijkheden (een
  productiepad laat de gate falen);
- de advisory vermeld is en niet kritiek is (een nieuwe of kritieke advisory
  blokkeert nog steeds);
- deze niet is verlopen en de nieuwste releases in `retireWhenLatest` nog niet
  afhankelijk zijn van de vaste majorversie.

Een entry toevoegen of verlengen is de beslissing van de eigenaar. Huidige
entry: `tar` onder 8.0.0 (#21921).

- **Cyclusdetectie** — ✅ **GEREED** (#15159 G-01/G-02). De oude tekst hier
  noemde `check:cycles` de "groene, gecureerde" gate en rechtvaardigde het
  blokkerend houden ervan omdat `check:circular-deps` (dpdm) 91 cycli meldde.
  Dat groen was een **vals groen**: `check:cycles` scande 5 subdirectories
  (450 bestanden), herkende alleen statische `import|export … from` en liet
  elke `@/`- en `@omniroute/open-sse/`-specifier vallen, waardoor de dynamische
  import- en aliascycli die de repository domineerden niet konden worden
  gezien. Opgelost: de gate doorloopt nu `src` + `open-sse` (5023 bestanden),
  verzamelt specifiers uit de TypeScript-AST (zodat `import("…")` meetelt en
  `typeof import("…")` op typeposities niet) en lost tsconfig-`paths` op. Er
  worden **14** cycli gevonden, geen 0. Omdat 14 bestaande cycli niet in een
  gate-PR kunnen worden opgelost, is `check:cycles` nu een **ratchet**
  (`--ratchet`, plafond `metrics.cycles.value = 14` in
  `quality-baseline.json`, `direction: down`) — deze blokkeert elke
  _regressie_ en het aantal kan alleen dalen. CI voert
  `npm run check:cycles:ratchet` uit. De afbouw loopt mee met **A-01**.
  `check:circular-deps` (dpdm) blijft adviserend als bredere second opinion.
- **Complexiteit** — ✅ **GEREED** (`check:complexity-ratchets` /
  `eslint.complexity-ratchets.config.mjs`): één ESLint-doorgang, telling per
  ruleId zodat cyclomatische complexiteit+max-lines- en cognitieve baselines
  onafhankelijk blijven; afzonderlijke `check:complexity` /
  `check:cognitive-complexity` blijven beschikbaar voor lokaal `--update`.
- **`/api` anti-hallucinatie** — ✅ **GEREED** (`check:api-docs-refs` +
  `scripts/check/lib/apiRoutes.mjs`): één FS-inventaris van `src/app/api`,
  openapi-routes + docs-symbols rapporteren nog steeds onafhankelijk; de
  afzonderlijke checks blijven beschikbaar voor lokaal gebruik.
- **`check:node-runtime` wordt in 11 jobs uitgevoerd** — ⚠️ **lage ROI.**
  Elke uitvoering gebruikt een afzonderlijke runner en de check duurt <1s;
  de totale besparing is ongeveer 10 s, tegenover het verlies van een
  goedkope guard per job. De wijziging is de moeite niet waard.
- **`typecheck:noimplicit:core` op CI-lint** — ✅ **verwijderd uit de lint-job**
  (was adviserend met `continue-on-error`); het blokkerende type-oppervlak is
  `typecheck:core` + `check:type-coverage`. Het lokale script blijft behouden.

### Omschakelen / beslissen (operatorbeleid)

- `check:openapi-security-tiers` (adviserend) — ❌ **Niet probleemloos
  omschakelbaar.** Het proces eindigt met code 0, maar waarschuwt dat
  verschillende `traffic-inspector`-routes onder `LOCAL_ONLY_API_PREFIXES` de
  annotatie `x-loopback-only: true` missen. Handhaving vereist eerst dat deze
  annotaties aan `openapi.yaml` worden toegevoegd.
- `typecheck:noimplicit:core` (adviserend) — grotendeels overgenomen door de
  blokkerende `check:type-coverage`-ratchet. Schakel om naar een ratchet of
  verwijder de redundante tweede `tsc`-doorgang.
- `test:vitest:ui` (nu **blokkerend**) — bestaande fouten zijn expliciet
  uitgesloten in `vitest.config.ts` met trackingopmerkingen `// #8618`; nieuwe
  fouten laten de job falen.
- `check:secrets` (gitleaks, blokkerende ratchet bevroren op 3 gedocumenteerde
  fout-positieven) — sta de 3 toe om 0 te bereiken, of verlaag de check naar
  adviserend. Er is overlap met GitHub native secret-scanning +
  `check:public-creds`.
- `check:pr-evidence` (blokkerend, scant tekst in de PR-body) — hoog risico op
  fout-positieven; het laten vallen ervan verzwakt de handhaving van Hard Rule
  #18, dus dit is een echte beleidskeuze.
- `semgrep` (zelfstandig adviserend) — overlapt met CodeQL voor de
  OWASP-families; koppel de baseline aan een ratchet of verwijder deze.

## Gerelateerde documentatie

- Toeleveringsketen (herkomst, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — pariteitspoort met sleutelset

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, baan `i18n-ui-coverage`). Vergelijkt de bladsleutelset van elke `src/i18n/messages/<locale>.json` met `en.json` en faalt bij elk afwezig of extra blad, ongeacht wanneer de sleutel is toegevoegd. `__MISSING__:` tijdelijke aanduidingen tellen als aanwezig (hun inhoud is de taak van de ratio gate). Het is de absolute aanvulling van de twee diff-based/percentage poorten: `check-ui-keys-coverage` dwingt een minimum van 80% af per landinstelling (43 afwezige sleutels van de 13.000 ~ nog steeds gelezen 99,7%) en `check-new-key-coverage` beoordeelt alleen de sleutels die een PR toevoegt aan `en.json`. Er wordt een locale-batch gegenereerd op basis van de `en.json` van de dag waarop de vertakking wordt geknipt en deze wordt dagenlang vertaald terwijl de basis sleutels blijft toevoegen; de batch PR voegt zelf geen sleutel toe, dus beide broers en zussen bleven stil toen batch 1 (#13044) 43 sleutels te kort kwam in negen landinstellingen en batch 2 (#13660) 10 sleutels te kort in acht (15-09-2026). Repareer een rood met `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; een `extra`-blad betekent dat de bron het heeft laten vallen. — `sync-ui-keys` laat het vallen (`--prune-extra`, de standaard). `--warn` rapporteert zonder falen. `--catalog=cli` voert dezelfde vergelijking uit over `bin/cli/locales` (`npm run i18n:check-keys:cli`); beide stappen leven in job `i18n-ui-coverage`. De absolute controle is alleen in de releasemodus: een feature PR ziet `SKIP reason=pr-mode` en de oplossing wordt uitgevoerd in de release-vernieuwing of een vertaalgolf, nooit in een feature PR; een PR die locale-catalogi verandert, laat elk van hen in plaats daarvan beoordelen aan de hand van de samenvoegbasis (zie "Twee modi" onder job `i18n-ui-coverage`).

### `check-new-key-coverage` — nieuwe sleutel i18n poort

Broer of zus van `check-ui-value-drift`. Die vat een Engelse waarde op, dat was het** herschreven** terwijl de vertalingen ervan achterbleven; deze vangt een Engelse sleutel op die was** toegevoegd** terwijl sommige landen het nooit hebben ontvangen.

`check-ui-keys-coverage` kan deze klasse niet zien: het dwingt een minimumpercentage per land af, en elf afwezige sleutels van de 13.000 ~ laten de dekking op 99,9%. Een percentage per taal kan niet uitdrukken "deze functie is onvertaald verzonden". — Een hele functie kan zonder tekst in een nieuwe landinstelling terechtkomen en het nummer nooit verplaatsen.

Het incident dat het codeert: Fase 3 van het Orchestration Canvas vertaalde de elf sleutels naar de 42 locaties die destijds bestonden. Uren later bracht de EU-taalbatch (#13044) het repository naar 51 locaties, en de negen nieuwkomers (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) hebben ze nooit ontvangen. `deepMergeFallback` vervangt een afwezige sleutel door Engels, dus de foutmodus was onvertaalde UI in plaats van blanco UI — real, en stil door de constructie.

Net als zijn broer of zus is het** diff-bewust** , waarbij het Engels op de samenvoegbasis wordt vergeleken met de werkende boom, zodat reeds bestaande gaten bevroren blijven en de poort geen migratie nodig heeft om in te schakelen.

**Een `__MISSING__:<english>` marker voldoet er niet aan (sinds 17-09-2026).** Vroeger was het het gedocumenteerde uitstel — de runtime valt terug naar correct Engels — totdat acht functies PRs op 16-09-2026 61 sleutels hebben toegevoegd en de marker in alle 65 talen hebben gestempeld in plaats van te vertalen: deze poort accepteerde ze allemaal, niets blokkeerde de PRs, en de blokkerende real-translation ratio-poort faalde vervolgens op de releasetip voor iedereen (pt-BR 3,2% > 2,5% + 0,5). Een marker wordt nu beoordeeld als een afwezige vertaling. Release-modus pas sinds 13-11-2026: een feature PR ziet `SKIP reason=pr-mode`, en bij de release PR (`BASE_REF=origin/main`) beoordeelt de poort elke toets die de cyclus heeft toegevoegd. Repareer een rood in de release-vernieuwing of een vertaalgolf met `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, of alle landinstellingen parallel aan `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, vrijstaande-safe, weigert te starten zonder de `OMNIROUTE_TRANSLATION_*` env). Een sleutel die Engels moet blijven (een vastgezette product/engine/flag-naam) hoort thuis in `scripts/i18n/untranslatable-keys.json`, nooit achter een markering. `vi` verbiedt markeringen regelrecht (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — geparkeerde testpoort

Een bestand in `exclude` lijst van `vitest.config.ts` is een test die niet wordt uitgevoerd, en het lijkt op dekking voor iedereen die de boom leest. Tweeënzestig bestanden verzameld achter het commentaar `// #8618 — pre-existing failure; remove this exclusion when fixed`. Uitgave #8618 werd gesloten op 11-08-2026, terwijl de lijst die werd bijgehouden groeide van 45 naar 62 inzendingen, waarbij elke nieuwe een opmerking erft die naar een dood probleem verwijst. Toen de lijst uiteindelijk bestand voor bestand werd gemeten (#13204),** 51 van de 62 gingen tegen de huidige boom in zonder dat de bron werd gewijzigd** .

De poort vereist dat elke uitsluiting die wordt omgezet in een echt bestand (a) een trackingprobleem een naam geeft en (b) in `config/quality/vitest-exclusions.json` verschijnt met de gemeten status ervan, dus het toevoegen ervan is een controleerbare diff in een speciaal bestand in plaats van nog een regel in een array met 60 ingangen. De uitgesloten tests — die ~ 10 minuten kosten en thuishoren in een periodieke klus worden bewust niet opnieuw uitgevoerd; de inventarisregistratie wanneer elk voor het laatst is gemeten.
