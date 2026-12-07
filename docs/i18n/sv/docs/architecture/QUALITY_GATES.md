# Quality Gates Reference (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Det här dokumentet är den auktoritativa referensen för alla CI-kvalitetsgrindar i OmniRoute.
Det beskriver varje grind, vad den validerar, vilket CI-jobb den körs i, huruvida den använder
en ratchet-baslinje eller en godkänd/underkänd-policy samt huruvida den blockerar bygget eller endast är rådgivande.

En kort sammanfattning och policyn för tillåtelselistan finns i avsnittet "Kvalitetsgrindar och ratchets"
i `AGENTS.md`. En kritisk bedömning, mognadsklassificering och verktygsoberoende
plan för att replikera samma system finns i
[Handbok för kvalitetsgrindar](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-inventering och körningsprofiler

### Kandidatantagning

CI- och Quality Gates-arbetsflödena avger vardera ett stabilt resultat: `Gate / CI` och
`Gate / Quality`. Deras versionshanterade antagningspolicy räknar upp varje uppströmsjobb som
obligatoriskt eller rådgivande. Ett tillämpligt obligatoriskt jobb måste lyckas: saknade,
avbrutna, överhoppade, pågående och okända resultat kan inte fastställa PASS. En giltig
klassificering som endast gäller dokumentation eller katalog kan göra en kodbana ej tillämplig;
en PR utan kod måste då i stället köra jobbet `test-doc-pinned` (villkoret `pr-without-code`);
en draft-PR är inte en godkänd kandidat. En etikett `hotfix` innebär inget undantag från kravet
på belägg.

Båda arbetsflödena omfattar PR:er till main-/release-grenar, pushar till `main`, manuella
körningar och merge-group-händelser. Pushar, manuella körningar och merge groups kör hela
urvalet. Pushar till `release/**` startar dem inte (2026-10-18): varje ändring körde redan
matrisen på sin PR och den sammanslagna kombinationen är Release-Greens uppgift
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Forkar och merge groups använder hostade runners för
jobb som annars väljer self-hosted-runners; tillräcklig kapacitet hos de hostade runners måste
verifieras före utrullning.

En vanlig PR kör det snabba urvalet. `full-code`-banorna i antagningspolicyn
(paketartefakt, Electron-smoketest, Bun SQLite, ekosystem- och protokollklienter) körs endast
på ett Mergify queue-utkast eller vid en fullständig körning:
`gh workflow run ci.yml --ref <branch>`. Integrationssviten (`test-integration`, två shards)
lämnade de banorna den 2026-11-28 och körs på varje klar kod-PR: när den bara kördes i
omni-queue-batchen kunde en PR som förstörde ett integrationstest vara grön på egen hand och
röd i batchen.

Browser E2E (`test-e2e`, nio shards, villkoret `e2e-surface`) lämnade dem den 2026-11-29 av
samma anledning: #21442 ändrade en dashboard-modal, hoppade över E2E i sin egen CI och
misslyckades med en specifikation i omni-queue-batchen. En fullständig körning kör det
fortfarande för varje diff med kod som inte endast består av tester. En klar PR kör det, och
`Gate / CI` kräver det, när diffen berör E2E-ytan; övriga PR:er hoppar över det. Ytan är ett
enda klassificeringsresultat, `e2eSurface`
(`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), som läses av både jobbets
`if` och antagningsvillkoret. Den läser vad PR:en ändrar ovanpå basens senaste commit: filerna i
merge-committen som körningen checkar ut, jämförda med dess första förälder
(`scripts/quality/pr-merge-files.mjs`, skickad med `--e2e-surface-from`). De andra flaggorna
läser `base.sha..head.sha`, och på en PR som ligger efter sin bas listar den diffen dessutom,
omvänt, vad basen ändrade sedan förgreningspunkten (#21344, 103 commits efter: 333 filer mot 8).
När merge-commitens fillista inte kan läsas är `e2eSurface` `true`. Ytan omfattar:

- gränssnittet: ändringsdomänen `ui` (`src/app/(dashboard)/**` och
  `src/shared/components/**`), resten av `src/app/**` utan `src/app/api/**` och utan
  route handlers (sidorna utanför dashboarden, layouterna, `globals.css`, felsidorna) samt det
  levererade kitet `packages/ui-kit/**`, i varje fall utan deras tester och dokument;
- de poster som varje sida passerar genom: `src/proxy.ts` och `src/server/authz/**` (authz-
  pipelinen avgör åtkomsten till varje sida, inklusive vägen till `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (en uppgradering av `next`, `react` eller
  `@playwright/test` ändrar appen eller svitens egen runner), `src/i18n/request.ts` och
  `src/i18n/routeNamespaces.generated.json`, utan deras tester och dokument;
- svitens egna filer: `tests/e2e/**` utan `*.test.*`-filerna där (`ecosystem`,
  `protocol-clients` och `system-failover` hör till andra jobb; Playwrights `testMatch` är
  `**/*.spec.ts`, så det som räknas är specifikationerna och modulerna bredvid dem som de
  importerar), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` och `scripts/dev/run-next-playwright.mjs` (servern som
  Playwright startar).

Medvetet utelämnat, så att en sådan PR ändå först uppfyller E2E-specifikationerna i
omni-queue-batchen:

- endast `package.json`: dess skript ändras ofta och ändrar inte appen (en beroendeuppgradering
  ändrar också `package-lock.json`, som räknas);
- `public/**`: statiska filer som servern levererar som de är;
- `src/i18n/messages/**`: en diff som endast gäller katalogen är inte kod, så bygget som E2E-
  jobbet behöver körs inte för den, och översättningsvågen hör till releasen;
- delade hooks och stores utanför dessa sökvägar: inget sökvägsprefix avgränsar dem utan en
  importgraf;
- backendkod: `src/app/api/**` och varje Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) på andra platser under `src/app/**`, såsom
  `src/app/a2a/route.ts` och `src/app/healthz/route.ts`. En handler under
  `src/app/(dashboard)/**` förblir i domänen `ui`.

PR:er som måste köra de nio shardarna före `Gate / CI` på grund av detta villkor, utöver
funktions-PR:er på ytan:

- release-PR:en till `main`, så snart den lämnar draft-läget: dess merge-commit innehåller
  hela cykeln;
- synkroniserings-PR:erna (`main` in i nästa `release/vX.Y.Z`) vars merge för med sig en
  gränssnittsfil eller en av posterna ovan;
- robot-PR:en från `chore/derived-refresh` när den ändrar `config/quality/e2e-timings.json`.

Varje JSON-kvitto identifierar den SHA som checkats ut, arbetsflödeskörningen och försöket.
CLI:t avvisar en avvikelse mellan checkout- och händelse-SHA. Arbetsflödestester binder
policymedlemskapet till resultatjobbets `needs`-lista så att en ny eller borttagen bana inte
kan försvinna obemärkt. Kvittona täcker sitt eget arbetsflöde, inte publicering, driftsättning
eller de interna delarna av en befintlig rådgivande skanner. Att aktivera båda kontrollnamnen i
grensreglerna är en separat administrativ ändring; att lägga till dessa jobb skyddar inte i sig
en gren.

### Merge queue

> **2026-11-19: Mergifys mergekö har tagits ur bruk** (ägarens beslut). `.mergify.yml` definierar
> inte längre någon kö och avvisar Mergify-kommandona som sammanfogar eller skriver om en pull request.
> Release-PR:ar sammanfogas manuellt enligt repositoryts regeluppsättning "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) tills omni-queue körs i live-läge, och därefter via
> omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Workflow-hanteringen av Mergify-utkast som
> beskrivs nedan finns fortfarande i `ci.yml` och `quality.yml`, men inget Mergify-utkast öppnas längre.

Etiketten `queue` skickar en PR till Mergifys kö (`.mergify.yml`). Mergify öppnar en utkastad PR på
en gren `mergify/merge-queue/`, CI kör hela urvalet där, och den ursprungliga PR:en sammanfogas
när `Gate / CI`, `Gate / Quality` och `Merge integrity (changelog + generated skills)` godkänns.

Efter en dequeue återköas PR:en inte alltid när något pushas. Kommentera `@mergifyio queue` på den.

### Redigeringar och omriktningar av PR-titel/-brödtext

`ci.yml`, `quality.yml` och `api-route-typecheck.yml` lyssnar på `pull_request`-händelsen `edited`,
som GitHub skickar för två olika saker:

- **En basändring** (en omriktning, som vid varje releasefrysning). Händelsen innehåller
  `changes.base`. Körningen validerar head på den nya basen precis som en `synchronize`, i den
  delade samtidighetsgruppen, så att den inaktuella körningen på den gamla basen avbryts.
- **En redigering av titel eller brödtext** (`changes.title` eller `changes.body`, utan `changes.base`).
  Botar gör flera sådana per pull request: Mergify skriver sin kösammanfattning i sina utkast,
  CodeRabbit sin sammanfattning och Blacksmith-appen sitt sidhuvud. En sådan körning får sin egen
  samtidighetsgrupp (`-metadata-edit-<run_id>`), så att den inte kan avbryta den riktiga körningen
  på samma head, och alla jobb hoppas över, inklusive `Merge integrity`. Körningen avslutas med
  statusen `skipped`.

En `edited`-händelse som inte anger någon av ändringarna kör allt.

Ett överhoppat jobb namnges av sitt outvärderade `name:`-uttryck, så varje jobb vars kontroll en
konsument läser efter namn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) har ett uttrycksnamn. Det överhoppade jobbet i en redigeringskörning
får då aldrig det obligatoriska namnet, och den riktiga körningens kontroll förblir den nyaste med
det namnet för grenen, branchreglerna, Mergify och omni-queue. En överhoppad kontroll med det
obligatoriska namnet skulle läsas som godkänd av branchreglerna och som underkänd av Mergify, vilket
köade ur #18961 vid ett tillfälle (2026-11-04). omni-queue låter inte en körning som avslutats med
`skipped` ersätta de riktiga körningarna på den headen
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). Kontraktet
är fastställt av `tests/unit/ci-mergify-candidate.test.mjs` och
`tests/unit/merge-queue/workflows.test.mjs`.

### Bevarade bevis i acceptansreduceraren

`scripts/quality/validate-release-acceptance.mjs` reducerar en angiven plan och dess manifest; den
fastställer inte att planen täcker hela releasepipeline. Dess rapporter anger uttryckligen
`releaseAcceptance: false`, även när planen är `VERIFIED`. Workflown `release-acceptance.yml` använder
fortfarande skuggfixturer, inte verkliga kvitton från byggnation, paketering, uppstart eller
promovering.

CLI:t kräver `--evidence-root` för att verifiera bevarade bevis. Filer löses som
`<evidence-root>/<artifact_id>/<member>` och hashas som SHA-256. En PASS-post utan bevis, en saknad
eller ändrad fil, en osäker sökväg eller en symbolisk länk förhindrar verifiering. Saknade filer är
inte likvärdiga med tomma lyckade loggar. Befintliga kontroller av SHA/körning/försök förblir
oberoende: matchande byte kan inte rädda ett inaktuellt kvitto. Filintegritet är inte bevis på
körningens autenticitet eller artefaktens promovering.

### Inventering av statisk skanning

Den versionshanterade npm-aliasinventeringen och medlemskapet i den statiska skanningen finns i
`config/quality/gate-manifest.json`. Kör `npm run check:gate-manifest` för att validera skriptnamn
och exakta kommandon mot `package.json`; tillägg, borttagningar och kommandodrift gör att både den
lokala hooken och jobb för ändringsklassificering i CI misslyckas. Ett alias är inte ett
workflow-jobb, en matrisinstans eller ett testfall: dessa antal får inte presenteras som
utbytbara.

Använd `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list` för att
granska de valda aliasen utan att köra dem. Körningen anropar npm-ingången, så dess runtime
(inklusive Bun där det är konfigurerat) bevaras. Manifestet registrerar alias utanför dessa profiler
som separat anropade, och underhållskommandon är förbjudna i skrivskyddade skanningsprofiler.

Dessa profiler täcker endast den statiska skanningen. De certifierar inte produktens tester,
täckning, paketering, externa kontroller eller en kandidats fullständiga releaseacceptans.
Workflow-antagning använder den länkade `config/quality/admission-policy.json` och
`scripts/quality/admission-verdict.mjs`. Release-observatörsprofiler förblir separata; granska
deras tillämpliga kontroller och kvitton oberoende av varandra. Den fullständiga observatörens
statiska kommandon deklareras i `config/quality/release-green-static-profile.json`, inklusive
`audit:deps`, urval för mutationstest och översättningskontroller. Laddaren validerar npm-kommandon
mot package.json och modellerade CI/Quality-deklarationer; den avvisar drift i stället för att
köra shell-token som argument. Obligatoriska SKIP/INCOMPLETE-utdata från skannern kan inte
fastställa PASS. Profilen registrerar sina externa undantag och ersätter inte hostad täckning,
testmatriser, paketerings- eller distributionsbevis. Inventeringen i brödtexten nedan är en
referens, inte ett bevis på att en gate faktiskt kördes.

Skript finns under `scripts/check/` (policygates) och `scripts/quality/` (ratchetmotor).
CI:s sanningskälla är `.github/workflows/ci.yml`.

### Snabbspår för release-PR (`quality.yml`)

`.github/workflows/quality.yml` kompletterar CI för PR:er till main/release, pushar till `main`,
manuella körningar och merge-grupper. PR:er använder snabba kontroller filtrerade efter sökväg. Det
permanent inaktiverade duplicerade bygget har tagits bort; de riktiga kontrollerna av bygge/paket/
start finns kvar i CI. Enhetstestsviten och Vitest körs endast i CI (`Unit Tests (N/16)` och `Vitest`).

| Job                                              | Omfattning                                                                                                                        | Blockerande         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Docs Gates (fast-path)`                         | Dokumentations-/kod-PR:er; API-dokumentationsreferenser och docs-all                                                              | Ja                  |
| `Fast Quality Gates`                             | Kod-PR:er; de statiska kontroller som inget jobb i ci.yml kör, trösklar för ny kod, TS7-tröskel, glömda syskontester (rådgivande) | Ja                  |
| `Impacted unit tests (TIA shadow)`               | Kod-PR:er; de enhetstester som ändringen påverkar, som underlag för #8084 (utanför `Gate / Quality`)                              | Nej                 |
| `Merge integrity (changelog + generated skills)` | PR:er som inte är utkast; ändringslogg och synkronisering av genererade färdigheter                                               | Ja, inklusive forks |

#### Rapport om glömda syskontester

`npm run check:forgotten-sibling-tests` körs som ett rådgivande steg i `Fast Quality Gates` och återanvänder
importlösaren bakom testpåverkanskartan.
För varje ändrad produktionsmodul rapporterar den deterministiska kedjor av typen
`changed module/symbol -> static consumer -> candidate sibling test` när kandidattestet saknas
i pull requestens diff. Markdown-sammanfattningen och JSON-resultatet sparas som arbetsflödesartefakten
`forgotten-sibling-tests` för kalibrering innan någon blockerande utrullning.

Barrel-exporter och dynamiska importer är endast upplösningsdiagnostik; de skapar aldrig ett
blockerande fynd. Granskade undantag finns i
`config/quality/forgotten-sibling-allowlist.json`. Varje post måste ange konsumenten och kandidattestet,
ge en specifik motivering och länka till ett GitHub-ärende eller en pull request. Felaktigt formaterade
poster leder till att kontrollen avslås. Undantag kan inte undertrycka ett borttaget kandidattest eller
en diff som lägger till `.skip`/`.todo`; försvagning av assertioner och annan maskering hanteras fortfarande
av den separat blockerande kontrollen `check:test-masking`.

### Jobb: `lint`

Körs för kodändringar i antagna PR:er till `main` eller `release/**`. Blockerar merge vid fel.

| Skript (`npm run ...`)            | Validerar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Blockerande                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js-versionen ligger inom det stödda intervallet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:cycles`                    | Cirkulära importer i hela `src/` + `open-sse/` (AST-baserat, tsconfig-`paths` har lösts). Bare avslutas med 1 så snart någon cykel finns (fail-closed sedan #15281) och listar SCC:erna. `check:cycles:ratchet` (det som CI kör) blockerar när antalet överskrider taket `metrics.cycles` i `quality-baseline.json` — för närvarande 14, `direction: down`, så det kan bara minska (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja (ratchet)                               |
| `check:boundary`                  | Kopplingen `open-sse → src`: unika importer från fil till fil från motorn till appen (`scripts/quality/measure-boundary.mjs`); kantlistan är åtgärdsbackloggen för v4-kärnans/moduluppdelningens sanering. Bare = rådgivande rapport (samma som `quality:boundary`). `check:boundary:ratchet` (det som CI kör, även i ratchet-loopen för snabba grindar i `quality.yml`) blockerar när antalet överskrider taket `metrics.boundaryOpenSseToSrc` i `quality-baseline.json` — satt till det uppmätta värdet 771, `direction: down`; `--update` sänker det bara; basrelativt för pull requests (`--base-ref`, se nedan)                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja (ratchet)                               |
| `check:route-validation:t06`      | Zod-scheman finns på alla routes (policy för nivå 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:any-budget:t11`            | Antalet `@ts-expect-error // any` får inte överskrida budgeten (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:provider-consistency`      | Varje provider i `providers.ts` har en matchande post i `providerRegistry.ts` (och vice versa, inom allowlistan)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:model-lifecycle`           | De tre manuellt underhållna routingtabellerna förblir konsistenta med den incheckade livscykelögonblicksbilden (#11503): `FITNESS_TABLE` (`taskFitness.ts`) poängsätter inget utgånget id som `REGISTRY` kan routa; varje mål i `BUILT_IN_ALIASES` finns i `REGISTRY` och saknas i ögonblicksbilden över utgångna id:n; varje utgånget id som fortfarande finns i `REGISTRY` vidarebefordras eller listas i `allowedRetiredInCatalog`; och ingen källa eller något mål i `DEFAULT_DEGRADATION_MAP` förekommer som utgånget i den ögonblicksbilden. Detta bevisar inte att en modell för närvarande tillhandahålls av en aktiv upstream. Offline – jämför med `config/quality/model-lifecycle.json`, som uppdateras manuellt med `npm run quality:refresh-model-lifecycle` (nätverk; inte kopplat till CI). `allowedRetiredInCatalog` är en nedtrappningsspärr: lägg endast till en post tillsammans med ett uppföljningsärende.                                                                                                                       | Ja                                         |
| `check:fetch-targets`             | Varje `fetch("/api/...")` i klientkodens `src/` kan lösas till en verklig `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:deps`                      | Alla beroenden som kan installeras med `npm install` i varje `package.json` i repot finns i `dependency-allowlist.json`; nya opinnade eller slopsquattade paket flaggas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `audit:deps`                      | npm-granskning av alla fem oberoende låsfilerna (root, Electron, OpenCode-plugins v1/v2 och provider). Högrisk- och kritiska rekommendationer blockerar en pull request som ändrar en `package.json` eller `package-lock.json` för dessa rötter, samt varje körning som inte är en PR (den nattliga Release-Green öppnar base-red); andra pull requests får en varning. Granskade undantag med utgångsdatum i `config/quality/dependency-audit-exceptions.json` (delas med `check:vuln-ratchet`) kan täcka listade, icke-kritiska rekommendationer för ett paket som endast används i utveckling; se ”Undantag för beroenderekommendationer” nedan. Uteblivna eller misslyckade granskningar är INCOMPLETE och blockerar. Hashar för låsfiler och rapporter per omfång sparas.                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:lockfile`                  | `package-lock.json`-integritet — HTTPS-register, integritetshashar, inga värdöverskridningar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:licenses`                  | SPDX-licenslista över tillåtna licenser för produktionsberoenden                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:tracked-artifacts`         | Inga byggartefakter eller incheckade `node_modules`-symboliska länkar (körs även i husky pre-commit; pre-push är avsiktligt begränsad — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:ai-attribution`            | Ingen AI-/bot-trailer med `Co-Authored-By` eller sidfot för AI-generering i PR-commits, titel eller brödtext — hård regel #16 (i `quality.yml`-loopen för snabba kontroller för PR→`release/**` — läser händelsens nyttolast och gör ingenting utanför PR:er — samt ett PR-specifikt steg i `ci.yml`-lintningen för PR→`main`; även huskys `commit-msg`-hook; mänskliga medförfattare tillåts; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | Varje Vitest-undantag anger ett spårningsärende och finns i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:file-size`                 | Källfiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) håller sig inom `cap` och testfiler (`*.test.ts(x)`) inom `testCap`; filer som är frysta i `file-size-baseline.json` (`frozen` / `testFrozen`) får inte växa utöver sin registrerade storlek                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:error-helper`              | Felsvar i executorer/hanterare använder `buildErrorBody()` / `sanitizeErrorMessage()` (Hård regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:migration-numbering`       | Migreringsfilnamn: den gamla serien `001`–`241` är fryst och nya filer är `YYYYMMDDHHMMSS_<description>.sql`. Mot PR-basgrenen avvisar den en borttagen migrering, en namnändrad migrering utan en kompatibilitetspost samt en migrering i fel ordning eller en redigerad migrering vars slutliga schema inte är kommutativt. Körs även i huskys pre-commit-hook när commiten lägger till en fil under `src/lib/db/migrations/` (namn, dubbletter och den frysta serien endast; jämförelsen med basgrenen sker fortfarande i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | Inga OAuth-`client_id`/`client_secret`- eller Firebase Web-nycklar i klartext utanför `publicCreds.ts` (Hård regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:db-rules`                  | Ingen rå SQL utanför modulerna i `src/lib/db/`; inga barrel-importer från `localDb.ts` (Hårda regler #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:known-symbols`             | Provider-exekutorer, routningsstrategier och översättare som registrerats i deras dispatch-tabeller överensstämmer med filerna på disken — inga föräldralösa eller odeklarerade symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:route-guard-membership`    | Varje route som startar en underprocess klassificeras av `isLocalOnlyPath()` (Hårda regler #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:test-discovery`            | Varje `*.test.ts`- / `*.spec.ts`-fil i kodbasen samlas in av minst en testkörning (ratchet: föräldralös-listan i `test-discovery-baseline.json` kan endast krympa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test`-fil under `tests/unit` registrerar ett test, når en toppnivå-`await` och registrerar sedan fler (#18045; ratchet: `test-tla-order-allowlist.json` kan endast krympa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:agent-skills-sync`         | Genererade agentfärdighetsartefakter överensstämmer med sin källkatalog (ingen avvikelse). Release-läget kontrollerar alla färdigheter; en funktions-PR (`pr`-läge) kontrollerar endast de färdigheter vars genererade text den redigerar — se [Genererade filer och härledda baslinjer](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `check:provider-asset-provenance` | Leverantörslogotyper/-tillgångar har en registrerad provenienspost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | JSON-konfigurationsfiler parsas och uppfyller kodbasens lint-regler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | TypeScript-kompilering utan fel (endast rådgivande varningar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `typecheck:noimplicit:core`       | Strikt `noImplicitAny` — framåtblickande; många befintliga anropsplatser behöver fortfarande annoteringar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Rådgivande** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` begränsad till `src/app/(dashboard)/**` (#7033) — `typecheck:core`-s kurerade allowlist med 27 filer innehåller ingen dashboard-TSX, och `next build` typkontrollerar inte heller den (`next.config.mjs` anger `ignoreBuildErrors: true`), så regressioner med övergivna identifierare där (#6625/#6909) var osynliga för CI. Jämför skillnader mot en fryst baslinje för antal per fil/TS-kod (`config/quality/dashboard-typecheck-baseline.json`, samma mönster för inaktuell kontroll som `check:known-symbols`) — endast NYA fel utöver det baslinjerade antalet gör att kontrollen misslyckas; minska tröskeln med `--update` när ett befintligt fel har åtgärdats.                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:build-typecheck`           | Typkontroll av hela applikationen i produktion över `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), vilket ytan som täcks av `typecheck:core`-s allowlist med 27 filer och dashboard-kontrollen inte omfattar. Jämför skillnader mot `config/quality/build-typecheck-baseline.json`; ett nytt eller ökat antal per (fil, kod) gör att kontrollen misslyckas, ett lägre antal ber dig minska tröskeln. `--update` vägrar köras när körningen innehåller ett nytt eller ökat par om inte `--force-regressions` har angetts, och vägrar en ny fil utan kontroll om inte `--force-nocheck` har angetts, så att bredda baslinjen för att få en grön körning och att bevilja en permanent tystnad är två separata avsiktliga åtgärder. Ett ensamt `--force` avvisas. Skannar även byggomfattningen efter `@ts-nocheck` mot `config/quality/ts-nocheck-baseline.json`, eftersom en fil som använder det inte rapporterar några diagnostikmeddelanden alls och annars skulle vara osynlig för alla kontroller. | Ja                                         |

#### Två typkontrollprogram ger olika svar

`typecheck:core` och `check:build-typecheck` kompilerar olika program med olika
alternativ, och samma fil kan vara felfri i det ena och full av fel i det andra.

`tsconfig.build.json` anger `"strict": false`, så `noImplicitAny` är avstängt. Core-
konfigurationen kompilerar en kurerad allowlist med 27 filer med striktare alternativ
och följer varje posts importgraf, så filer som aldrig förekommer i byggprogrammet
ändå kontrolleras där.

Konsekvensen är viktig när man bedömer om en fil är typad: **noll diagnostik
under `check:build-typecheck` betyder inte noll**. När `@ts-nocheck` togs bort från 26
filer var 23 av dem felfria i byggprogrammet; sexton av dessa visade omkring 120
implicit-any-fel i det strikta programmet. Kontrollera båda innan du kallar en fil felfri.

### Jobb: `quality-gate`

Körs efter `lint` (det läser lint-jobbets ESLint-rapport), parallellt med enhetsdelarna och
`test-coverage`: det väntar inte på täckningen. Blockerar sammanslagning vid fel.

| Skript                       | Validerar                                                                                                                                                                                     | Blockerande                 |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | Skapar `quality-metrics.json` (ESLint-varnings-/felantal från lint-jobbets rapport, OpenAPI- och i18n-UI-täckning; ingen täckningsrapport i detta jobb)                                       | Ja (uppströms från ratchet) |
| `quality:ratchet`            | Varje mätvärde i `quality-baseline.json` förutom `coverage.*` har inte försämrats (`--allow-missing --except coverage.`; ESLint-varningar ≤ baseline)                                         | Ja                          |
| `check:duplication`          | Kodduplicering (jscpd@4) överskrider inte baslinjen i `quality-baseline.json`                                                                                                                 | Ja                          |
| `check:complexity`           | Cyklomatisk komplexitet på filnivå överskrider inte gränsen (kärnans ESLint `complexity` + `max-lines-per-function`)                                                                          | Ja                          |
| `check:cognitive-complexity` | Ratchet för kognitiv komplexitet (`eslint-plugin-sonarjs`) — separat ESLint-körning; CI kör båda sammanslagna som det enda steget `check:complexity-ratchets`                                 | Ja                          |
| `check:dead-code`            | Ratchet för oanvända exporter/filer (knip) försämras inte jämfört med baslinjen                                                                                                               | Ja                          |
| `check:compression-budget`   | Budget för komprimeringsbenchmark — golven för tokenbesparingar per motor får inte försämras                                                                                                  | Ja                          |
| `check:type-coverage`        | Ratchet för typningsgrad (`type-coverage`) försämras inte; ersätter till stor del `typecheck:noimplicit:core`                                                                                 | Ja                          |
| `check:codeql-ratchet`       | Antalet öppna CodeQL-aviseringar försämras inte (läser via `gh api`; hoppar över på ett kontrollerat sätt utan token) — uppdateringsintervall och manuell utlösare: se "CodeQL-ratchet" nedan | Ja                          |
| `check:type-scale-ratchet`   | Kit-typskala: storlekar under 12 px och `font-bold` i `src/` minskar endast (`typeScaleSubFloorSizes`, `typeScaleFontBold`); även i pre-commit-hooken                                         | Ja                          |

#### Täckningsratchet körs i `test-coverage`

Mätvärdena `coverage.*` i `quality-baseline.json` bedöms inte i `quality-gate`. Jobbet
`test-coverage` ("Coverage") bedömer dem självt, direkt efter steget som bygger den sammanslagna
rapporten (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` behåller de mätvärden vars namn börjar med prefixet, `--except <prefix>`
  behåller alla andra mätvärden (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.`
  läser insamlaren täckningssammanfattningen och inget annat: ingen ESLint-genomsökning och ingen lint-artefakt, så `test-coverage` är inte beroende av `lint`.
- Körningen i `test-coverage` är strikt: den har ingen `--allow-missing`, så ett `coverage.*`-mätvärde i
  baslinjen som rapporten inte innehåller gör att jobbet misslyckas. Ett filter som inte väljer något baslinjemätvärde (ett stavfel i prefixet) avslutas med 2 i stället för att godkännas med noll mätvärden.
- Varje mätvärde i baslinjen bedöms av exakt ett av de två jobben;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` läser baslinjen och `ci.yml` och
  misslyckas när de två delmängderna överlappar eller lämnar ett mätvärde utanför.

Varför uppdelningen: `quality-gate` brukade vänta på `test-coverage` endast för att läsa täckningssammanfattningen, vilket placerade hela jobbet sist i CI:s kritiska körväg, och dess `--allow-missing`
gjorde att en saknad täckningsrapport ledde till att täckningsratchet hoppades över. De deterministiska ratchets
körs nu oavsett vad som händer i enhetstestdelarna eller i täckningsjobbet. En täckningsregression gör att
jobbet `test-coverage` (kontrollen "Coverage") misslyckas, inte längre "Quality Ratchet".

#### Enhetstesttäckning: sammanslagen per del

Varje `test-unit`-del sammanför sin egen råa V8-täckning, och `test-coverage` sammanför de 16
resultaten till rapporten som avgör. Vid varje händelse (en pull request, en push, en kandidat i omni-kön,
`merge_group`, en dispatch):

- varje del kör testsviten med rå V8-täckning, förseglar den (`prepare-v8-coverage.mjs pack`),
  sammanför det förseglade artefaktet till ett partiellt aggregat (`prepare-v8-coverage.mjs merge-shard`,
  med samma antagning, verifiering och sammanförande som `prepare` använder) och laddar upp det som
  `coverage-partial-<attempt>-<shard>`. Det partiella aggregatet innehåller det förseglade råmanifest
  som det sammanfördes från (`pack-manifest.json`, byte för byte). En grön del laddar inte upp något
  annat; en röd del laddar fortfarande upp sina råfiler som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` väljer producenten för varje del med `select-v8-coverage.mjs <receipt> 16
partial` (den senaste körningen av delen, lyckad, med slutförda steg för paketering, sammanförande och
  uppladdning: regeln som råartefakterna följde, enligt dess egen kvittopolicy
  `v8-shard-partial-provenance-v1`), laddar ned dessa 16 partiella aggregat efter artefakt-ID, sammanför dem
  (`prepare-v8-coverage.mjs combine`) och renderar c8-rapporten med trösklarna och täckningsratcheten ovan.

Den faller säkert. `combine` stoppar jobbet innan c8 körs när en partial saknas, tillhör ett annat
försök, en annan körning eller kandidat, har ändrats (dess packade eller råa hash), är en råartefakt
under en partials namn, inte är en som kvittot valde, har slagits ihop under en annan checkout-rot
än de övriga, eller anger råinmatningar, byte eller kandidatkällor som skiljer sig från det
förseglade manifest den innehåller. `prepare` och `merge-shard` vägrar en partial under en råartefakts
namn, och varje förväntad shard måste innehålla instrumenterad täckning. Kontrollen mot det
förseglade manifestet är deklarativ: den bevisar att partialen och manifestet den innehåller
stämmer överens, inte att partialen faktiskt byggdes från dessa råfiler, så en partial som
förfalskats och förseglats igen med ett matchande manifest godkänns, precis som en förfalskad
råartefakt gjorde tidigare. `tests/unit/build/v8-shard-partials.test.mjs` och
`tests/unit/build/v8-partial-selection.test.mjs` låser fast avvisningarna;
`tests/unit/build/ci-coverage-per-shard.test.mjs` låser fast arbetsflödet och kör dess steg från
början till slut.

Mätt på de verkliga körningarna (46251359087 och 46277472990): en partial väger 25–29 MB, medan
shardens råartefakt vägde 2.6–2.8 GB. En shard kör 40–70 s längre: `merge-shard` tar
55–90 s och den råuppladdning som den ersatte tog 15–26 s. Den långsammaste shard som mättes med
sammanfogningen inuti tog 27.8 minuter, ungefär 7 under gränsen på 35 för `test-unit` (vid varje
händelse). Sammanfogningssteget har två tidsgränser, så en hängande sammanfogning misslyckas med
steget och sharden behåller fortfarande sina råfiler: kommandot körs under
`timeout --kill-after=30s 300` i jobbets skal, och stegets `timeout-minutes` på 6 minuter
förblir runner-agentens reservskydd. Agentens tidsgräns ensam utlöstes inte när shard 3 för
kandidaten b156 hängde (jobb 142010779551, avbrutet vid jobbgränsen 30 minuter senare). Dess
heap är 2048 MB per V8-isolat: huvudtråden och upp till 4 verifieringstrådar håller sig inom
runnerns 16 GB, där 8192 MB vardera tillät 40 GB. Tiden kommer tillbaka i `test-coverage`: det
laddar inte längre ned råartefakterna (126–259 s; 211 MB partialer i stället för 21.8 GB), frigör
inte längre runnerdisk först (52–147 s; en hostad runner hade 87 GB ledigt innan steget kördes),
och kör inte längre den råa sammanfogningen, som gjorde att Merge + report + gate tog 711–764 s;
`combine` tog 26–29 s.

**En förändring i siffrorna.** Sammanfogningen per shard stämmer överens med den fullständiga
sammanfogningen av varje råinmatning vad gäller exekveringsantalet vid varje offset för varje
funktion (87,079 funktioner jämfördes i den körningen, ingen hade ett annat antal), och detsamma
gäller satser, rader och funktioner, som var identiska. Den stämmer inte överens vad gäller hur
angränsande intervall nästlas: sammanfogningsbiblioteket slår ihop angränsande intervall med
samma antal vid varje steg, så nästlingen beror på i vilken ordning sampel möts, och c8 räknar
en gren per intervall. I den körningen räknade sammanfogningen per shard 1,360 fler täckta grenar
och 1,359 fler grenar totalt: 84.86% blev 84.93% (+0.07 punkt). Det är en engångsförskjutning av
metoden, inte brus: omordning av samma inmatningar i den fullständiga sammanfogningen flyttade
dess grenantal med högst 5 av 10,838 i ett urval av 159 råfiler. Täckningsspärren flyttas inte
på grund av detta: `coverage.branches` (baslinje 65.08, riktning uppåt) misslyckas bara vid en
minskning, och `--require-tighten` är rådgivande medan `_policy.requireTighten` är `false`
(hastighetsfasen). Baslinjen mäts om av releasen, aldrig av denna ändring.

**Så beslutades bytet.** Fram till bytet kördes sammanfogningen per shard i skuggläge på
pull requests, bredvid den fullständiga sammanfogningen, och
`scripts/ci/compare-v8-coverage-shadow.mjs` jämförde de två
(artefakten `coverage-shadow-compare` sparades i 14 dagar). Dess `acceptable` krävde också att
grenarnas totaler skulle hålla sig inom det uppmätta ordningsbruset (0.05% av referensen), vilket
nästlingsskillnaden ovan överskrider genom sin konstruktion, så kriteriet för bytet är
`equivalent`: samma inmatningar, skript, funktioner och källkartor, samma antal vid varje
offset, samt identiska satser, rader och funktioner. Den fullständiga sammanfogningen
(`prepare`, som `select-v8-coverage.mjs` fortfarande tillhandahåller när ingen typ anges) och
jämförelsen finns kvar för lokal användning: slå ihop samma förseglade råartefakter på båda
sätten och jämför.

**Känd begränsning.** En partial innehåller inga bevis för transformering, så `combine` kan inte
projicera en shards layout av en källa på en annan: den vägrar direkt partialer som har slagits
ihop under olika checkout-rötter (`partial-checkout-roots-differ`). Hostade runners checkar ut
under en sökväg, så shards där skiljer sig aldrig åt. Repositoriets variabel som skickar en
pull requests test-shards till de självhostade platserna (avstängd sedan 2026-10-28) kör dem
under olika sökvägar: när den är aktiverad misslyckas Coverage-jobbet för varje sådan pull
request med den avvisningen tills partialer innehåller dessa bevis
(`docs/ops/RUNNER_BOX.md`).

Ett fall är känt för att ändra exekveringsantal: ett sampel på funktionsnivå (utan blockdetaljer)
som innehåller ett antal. V8 rapporterar funktioner utan blockdetaljer endast när de aldrig
kördes, och inga med ett antal förekom i 171 tusen verkliga funktionssampel; den inkrementella
sammanfogningen skulle behålla antalet från de två första sådana sampelen, så resultatet skulle
bero på vilka sampel som möts först.

### Jobb: `quality-extended`

Blandat jobb, utan `continue-on-error` på jobbnivå: ett steg som skickar `--ratchet` misslyckas
med jobbet vid en uppmätt regression jämfört med `quality-baseline.json`. Endast
`check:circular-deps` och installationssteget för skannern är rådgivande
(`continue-on-error: true` på stegnivå). De externa skannrarna installeras via
`gh release download`; `check:secrets` hoppar själv över sig (exit 0) när gitleaks saknas, medan
`check:vuln-ratchet`, `check:workflows` och `check:openapi-breaking` faller säkert när deras
mätvärde saknas.

| Skript                   | Validerar                                                                                                                                                                                                                                | Blockerande                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `check:circular-deps`    | Inga cirkulära beroenden (dpdm)                                                                                                                                                                                                          | **Rådgivande**                                 |
| `check:bundle-size`      | Paketstorleken överskrider inte gränsen; en storlek som inte kan mätas leder också till fel                                                                                                                                              | **Blockerande med --ratchet**                  |
| `check:secrets`          | Sökning efter hemligheter (gitleaks) — hoppas över om binärfilen saknas                                                                                                                                                                  | **Blockerande med --ratchet**                  |
| `check:vuln-ratchet`     | Beroendesårbarheter (osv-scanner) försämras inte — `--ratchet` misslyckas som INCOMPLETE (avslutningskod 2) om de inte har mätts                                                                                                         | **Blockerande med --ratchet**                  |
| `check:workflows`        | Lintning av arbetsflöden (actionlint + zizmor); saknade eller trasiga skannrar, ogiltiga rapporter eller saknad ratchet-baslinje leder till INCOMPLETE. Giltiga fynd följer den valda strikta, rådgivande eller ratchet-baserade policyn | Körning krävs; zizmor-ratchet blockerande i CI |
| `check:openapi-breaking` | Offentligt API-kontrakt mot fastlåsta event-commits (PR:ens merge-base, push före, merge-group-bas; schemalagd/manuell checkout av första föräldern); obligatorisk mätning misslyckas säkert                                             | **Blockerande med --ratchet**                  |

### Jobb: `docs-sync-strict`

Körs för dokumentations- eller kodändringar i godkända PR:er till `main` eller `release/**`. Förhindrar merge vid fel.
Jobbet `docs-gates` i `quality.yml` kör också `check:docs-all` för dessa ändringar.

| Skript                         | Validerar                                                                                                                                                         | Blockerande              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check:docs-all`               | Metagrind som kör de 6 underliggande grindarna sekventiellt                                                                                                       | Ja                       |
| ↳ `check:docs-sync`            | Versionsöverensstämmelse för CHANGELOG och OpenAPI, strikta `llm.txt`-speglingar när PR:en ändrar roten samt fullständiga spegelkontroller i release-läge         | Ja                       |
| ↳ `check:docs-counts`          | Antal i brödtext (antal leverantörer, antal migreringar osv.). Två lägen: `pr` i funktions-PR:er, `release` i övriga fall — se ”Härledda värden” nedan            | Ja                       |
| ↳ `check:env-doc-sync`         | Varje miljövariabel i `.env.example` är dokumenterad i en dokumentationstabell och vice versa                                                                     | Ja                       |
| ↳ `check:deprecated-versions`  | Markerar versioner som uttryckligen tillskrivs OmniRoute (3.6.x och tidigare). Ignorerar datum.                                                                   | Endast med `--strict`    |
| ↳ `check:doc-links`            | Interna Markdown-länkar i dokumentationen leder till riktiga filer (`[text]`/`(path)`-format)                                                                     | Ja                       |
| ↳ `check:fabricated-docs`      | Rutter, miljövariabler, CLI-kommandon, hook-namn och filsökvägar som anges i dokumentationen finns i kodbasen. Hård grind via `--strict`; mjukt fel utan flaggan. | Ja (via `--strict` i CI) |
| `check:cli-i18n`               | CLI-nycklar för `t()` finns i `bin/cli/locales/en.json` (båda lägena); pt-BR / zh-CN / zh-TW har samma täckning som `en.json` endast i release-läge               | Ja                       |
| `check:openapi-coverage`       | OpenAPI-specifikationen täcker minst ett ratchetat golv av verkliga rutter                                                                                        | Ja                       |
| `check:openapi-security-tiers` | Säkerhetsnivåernas annoteringar i `openapi.yaml` överensstämmer med klassificeringarna i `routeGuard.ts`                                                          | **Rådgivande**           |
| `check:openapi-routes`         | Varje sökväg i `openapi.yaml` kan lösas till en riktig `route.ts` (skydd mot hallucinationer)                                                                     | Ja                       |
| `check:docs-symbols`           | Varje `/api/...`-referens i `docs/**/*.md` kan lösas till en riktig `route.ts` (skydd mot hallucinationer)                                                        | Ja                       |
| `i18n translation drift`       | Speglar i `docs/i18n/**` jämfört med `.i18n-state.json` — rådgivande i PR:er (speglarna uppdateras av översättningsvågen), strikt vid push och varje natt         | **Rådgivande** i PR:er   |

#### Översättningsspeglar är härledda filer (PR-läge kontra release-läge)

Översättningsvågen (`docs/i18n-*` / `chore/i18n-*`, inklusive den schemalagda
`i18n-mirror-refresh.yml`) och release-uppdateringen skriver om översatta speglar och `.i18n-state.json`.
Feature-PR:er som ändrar rotens `llm.txt` committar också dess mekaniska kopior. Spegelkontrollerna
hämtar sitt läge via `scripts/check/lib/gateMode.mjs` i denna ordning: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, därefter Actions-händelsen. Lokala körningar använder som standard `release`.

- `check:docs-sync` kör alla kontroller i release-läge. PR-läget kontrollerar package.json/OpenAPI-
  versioner, rubriker i rotens CHANGELOG och ersatt dokumentation. En huvudgren som deklarerats som
  översättningsskrivare i `config/quality/derived-paths/*.json` kör båda spegelkontrollerna strikt. En
  PR som redigerar `llm.txt` eller dess kopior kör den strikta `llm.txt`-kontrollen, och en PR som
  redigerar översatta CHANGELOG-speglar kör den strikta CHANGELOG-kontrollen. Båda dokumentjobben
  använder den första föräldern till Actions PR-merge-committen som diff-bas. När en PR ändrar rotens
  `llm.txt`, kör `node scripts/i18n/sync-llm-mirrors.mjs` och committa dess resultat tillsammans med
  rotändringen. För andra PR:er tolererar konsekvenskontrollen ärvd drift i `llm.txt` när varje spegel
  finns, behåller sin `---`-avgränsare och innehåller antingen rotens brödtext eller den brödtext som
  delas av de flesta speglarna.
- `check:pr-derived-paths` tillåter dessa mekaniska kopior tillsammans med en ändring av rotens
  `llm.txt` när de committade kopiorna överensstämmer med kopierarens resultat från basversionerna,
  inklusive deras språkrubriker. Övriga översättningar följer de befintliga reglerna för härledda
  familjer.
- Pre-commit-hooken kör `check-docs-sync.mjs --mode=pr` eftersom en vanlig lokal körning använder
  release-läge som standard, där en inaktuell spegel som ärvs från basen skulle blockera varje
  efterföljande commit tills översättningsvågen körs. Samma regel gäller för alla lägesmedvetna
  kontroller som körs av en Husky-hook, där hooken skickar med `--mode=pr` och körningar i
  release-läge ger det strikta resultatet.
- Enhetstester för spegelinnehåll (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release-läget verifierar varje språk. PR-läget verifierar endast de speglar som
  är aktuella i förhållande till den engelska källan enligt `.i18n-state.json` (hash för hela filen
  eller den registrerade sektionshashen för den sektion som testet fäster vid) och hoppar över de
  inaktuella med en orsak. Provenenskontrollerna för `target_hash` körs för varje språk i båda lägena.
  Aktualitet gäller per `## `-sektion; enheten `run-translation.mjs` hashar; en lång sektion
  (gate-inventeringen i denna fil utgör ungefär hälften av den) innebär att alla ändringar i den gör
  dessa speglar inaktuella, och deras påståenden i PR-läge hoppas över tills nästa våg. En ankare som
  den engelska källan inte längre innehåller återgår till jämförelse av hela filen.
- `i18n translation drift` — rådgivande i PR:er, strikt vid push, nattetid och inför releasegrenen,
  så att en inaktuell spegel inte kan levereras i en release.

`scripts/i18n/sync-llm-mirrors.mjs` (även exporterad som `syncLlmMirrors()`, med `--dry-run`)
skriver om `llm.txt`-speglarna i den PR som ändrar deras källa. Release-uppdateringen,
översättningsvågen och den schemalagda `i18n-mirror-refresh.yml` kör den också. Den schemalagda
uppdateringen upptäcker ärvd drift med en torrkörning och synkroniserar kopiorna före
`check:docs-all`.

De tolv README-SVG:erna under `docs/diagrams/` genereras (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` genererar om alla). Var och en har ett enhetstest som jämför byte för
byte (`tests/unit/docs/readme-*-svg.test.ts`, jobbet `test-unit`) och misslyckas när den committade
filen är inaktuell i release-läge; i en PR bedömer `check:generated-artifacts` en SVG som PR:en
redigerar, medan basens drift lämnas till release-uppdateringen (se [Genererade filer och härledda baslinjer som skrivs vid release](#generated-files-and-derived-baselines-written-at-release)) — och `check:docs-counts` läser kanoniska tal från deras `<text>`-noder — vilket är anledningen till att kontursteget behåller varje konturiserad sträng i filen som osynlig `<text>`. SVG-kontrollen av kanoniska tal läser filerna som listas i
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, samt `public/images/tier-flow-dark.svg` och `tier-flow-light.svg`;
påståendena om free-forever, katalogposter, återkommande pooler och poängsättningsfaktorer läser
också `promise-pillars.svg`, `free-tier-budget.svg` och `strategies-grid.svg`. Talen som dessa
generatorer ritar (totalt antal leverantörer, MCP-verktyg, routningsstrategier, free-forever-
leverantörer, …) kommer från faktasnapshoten `docs/reference/derived-facts.json` via
`scripts/docs/readmeFacts.mjs`, inte från literaler, så att en regenerering av ett diagram på valfri
gren återskapar den committade filen. `free-tier-budget.svg` ritar sina rader från samma snapshot
(`code.freeTierBudget`, katalogsammanfattningen som faktaproben registrerar), så att en ändring av
`FREE_MODEL_BUDGETS` når kortet vid nästa uppdatering i stället för att göra CI röd.

### Härledda värden: gate-lägena `pr` och `release`

En feature-PR skriver aldrig ett värde som beror på basens tillstånd: antal leverantörer,
migreringar, MCP-verktyg och strategier, README-SVG-numren eller faktasnapshoten. Ett steg räknar om
alla dessa, `npm run release:refresh-derived`, som körs av releaseprocessen och av den nattliga
PR:en för uppdatering av härledda värden. Därför är **basen avsiktligt efter den aktuella koden
mellan releaser**, och en kontroll eller ett test som jämförde trädet med den aktuella koden skulle
vara rött på varje PR efter att en annan PR lagt till en leverantör. Kontrollerna som bedömer härledda
värden körs därför i ett av två lägen, som löses av `scripts/check/lib/gateMode.mjs` (första
träffen vinner):

1. `--mode=pr|release` på kommandoraden;
2. miljövariabeln `OMNIROUTE_GATE_MODE` (`pr` eller `release`);
3. automatiskt, utifrån GitHub Actions-händelsen: en `pull_request` vars head inte är `release/v*`,
   en `merge_group` eller en push till `omni-queue/**` → `pr`; allt annat (push, schedule,
   dispatch, release-PR:en `release/v* → main`, alla lokala körningar) → `release`.

Vad `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) misslyckas med i varje läge:

| Läge      | Misslyckas                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Kräver aktuella fakta |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Varje kontroll, med strikt likhet mot fakta som samlats in från trädet (beteendet som grinden alltid har haft): ett inaktuellt antal, en version, ett täckningsgolv eller ett SVG-tal är en STRICT-avvikelse                                                                                                                                                                                                                                                                        | Ja                    |
| `pr`      | Endast det som ändringen gjorde, jämfört med PR-basens version med samma anspråksextraktorer: (1) ett hanterat värde som inte fanns i basversionen för den kontrollen och filen ("PR ändrade ett hanterat tal — återställ raden till texten i basversionen"); (2) ett obligatoriskt anspråk som basversionen hade men som head-versionen tog bort. Innehållsinvarianter som inte kräver fakta körs som i release-läget; kontroller som endast gäller release listas och hoppas över | Nej                   |

Agentinstruktionsfilerna innehåller inga härledda antal alls: `AGENTS.md`, `llm.txt` (och dess
kopior i `docs/i18n/*/llm.txt`), bs-forken av `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` och varje `skills/*/SKILL.md` hänvisar
i stället till källan (till exempel `ROUTING_STRATEGY_VALUES` i
`src/shared/constants/routingStrategies.ts`) och till `npm run facts`. Invarianten "Inga härledda
antal (agentinstruktionsfil …)" misslyckas med ett antal där (providers, migrationer, MCP-verktyg
och scopes, routingstrategier, poängfaktorer, mode packs) i båda lägena, så release-uppdateringen
behöver aldrig skriva om en instruktionsfil.

I `pr`-läget får grenarna som skriver ändra hanterade värden: `chore/derived-*` (den nattliga
uppdaterings-PR:en), `release/v*` och översättningsvågorna `docs/i18n-*` och `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Köbatchar (`merge_group`, Mergify-utkast,
`omni-queue/**`) bedöms inte igen: de summerar PR:er som grinden redan har bedömt en och en.

Avslutskoder: `0` utan avvikelser · `1` STRICT-avvikelse (eller mjuk avvikelse med `--strict`) eller
överträdelse av ett hanterat värde · `2` infrastruktur — kodfakta kunde inte samlas in (tsx-proben
misslyckades eller överskred tidsgränsen; tidsgränsen är `OMNIROUTE_FACTS_TIMEOUT_MS`, standard
600000 ms) eller, i CI, PR-diffens basversion kunde inte lösas. En avslutskod 2 är aldrig en
dokumentationsavvikelse: kör jobbet igen eller åtgärda miljön.

Varje läge körs här:

| Var                                                                                                      | Läge                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funktions-PR — `ci.yml`-jobbet `docs-sync-strict`, steget "Dokumentationsnoggrannhet" i `quality.yml`    | `pr` (automatisk); jobbet skickar basen som `BASE_SHA` och checkar ut med `fetch-depth: 2`                                                                                                                       |
| `merge_group`, kandidater för `omni-queue/**`, merge-tågets fullständiga gate-lista                      | `pr`                                                                                                                                                                                                             |
| Release-PR (`release/v* → main`), pushar, schemalagda och manuella körningar                             | `release`                                                                                                                                                                                                        |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                             | HARD-objekt körs med `OMNIROUTE_GATE_MODE=pr` ("gick något sönder i basen?"); DRIFT-objektet `derived-refresh` kör `npm run release:refresh-derived -- --check` (strikt vy, öppnar aldrig ett basrött tillstånd) |
| Release (`/generate-release` faserna 0a och 1; skill-kopplingen är en separat ändring godkänd av ägaren) | `npm run release:refresh-derived` skriver de härledda filerna; release-PR:ens egna kontroller körs sedan i läget `release`                                                                                       |
| `nightly-derived-refresh.yml` (dagligen, högsta `release/vX.Y.Z`, hoppas över under release-frysning)    | `npm run release:refresh-derived -- --profile=nightly`; vid en diff håller den EN PR öppen från `chore/derived-refresh`; sammanfogar aldrig                                                                      |

Kommandona bakom detta:

- `npm run facts` skriver ut varje härlett tal som JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` skriver ut ett värde, `--snapshot` läser den committade ögonblicksbilden i stället för
  det aktiva trädet. Avslutar med 2 när fakta inte kan samlas in.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) räknar om de härledda
  filerna i ett enda steg, i denna ordning (steg-ID:n för `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (ögonblicksbilden), `docker-pulls`, `numbers`
  (counts-gatens omskrivningsplan tillämpas på dokumentationen och förs sedan vidare till deras
  speglar i `docs/i18n/`), `readme-diagrams`, `skills` (genererad `SKILL.md`), `e2e-timings` (hoppas över tills trädet
  innehåller `syncE2eTimings`), `ui-keys` (rensar bort nycklar som `en.json` har tagit bort och köar, med
  `--rewritten-since=<ref>` — standardvärde `origin/main` — åter engelska värden som skrivits om sedan
  den senaste releasen; värdena översätts i samma körning av backend-konfigurationen i
  miljön eller i `.env` (`OMNIROUTE_TRANSLATION_*`, endast dessa nycklar läses) eller av
  Google-motorn. Utan en backend skriver den aldrig `__MISSING__`-markörer: releaseprofilen
  misslyckas, nattkörningen hoppar över nycklarna och `--allow-untranslated` skriver dem avsiktligt), `llm-mirrors` och `verify-generated` (efter en skrivning måste `check:generated-artifacts`
  och `check:agent-skills-sync` i release-läge godkännas; hoppas över i `--check` och när `--only`
  utelämnar det; ett fel ger avslutningskod 2). Steget
  `changelog` är valfritt (`--with-changelog`, endast releaseprofilen). `--profile=nightly`
  ändrar aldrig ett versionsanspråk. Med `-- --check` skriver det ingenting och avslutas med 1 när någon fil
  skulle ändras eller när ett hanterat värde behöver redigeras manuellt (båda listas); avslutas med 2 vid
  ett infrastrukturfel. `--json` skriver ut resultatet som JSON. Steget `docker-pulls` summerar
  pull-antalet för `diegosouzapw/omniroute` och `cheaperinference/omniroute` på Docker Hub och skriver
  den formaterade badgen till `docs/badges/docker-pulls.json`. Steget hoppas över i `--check`, och
  uppdateringen fortsätter med den befintliga badgefilen oförändrad om en Docker Hub-begäran misslyckas.
- `docs/reference/derived-facts.json` är ögonblicksbilden av de fakta som den senaste uppdateringen använde. Endast
  uppdateringen skriver till den. README SVG-generatorerna läser den, och enhetstester vid PR-tid jämför
  de committade dokumenten och genererade filerna med den — aldrig med den aktiva koden. Testsvitens enda
  aktiva jämförelse är "releaseuppdateringen sluter cykeln" i
  `tests/unit/check-docs-counts-sync.test.ts`: med aktiva fakta lämnar uppdateringens omskrivningsplan,
  tillämpad i minnet, ingen STRICT-drift som den inte rapporterar, och en ny planering ändrar ingenting.

Så här återskapar du det lokalt (en lokal körning använder som standard `release`):

```bash
npm run check:docs-counts                                       # release: strikt, aktiva fakta
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # vad en funktions-PR bedöms utifrån
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # vad releasen skulle skriva om
```

Utan en lösbar bas (inget `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`) skriver en lokal
`pr`-körning ut en varning och hoppar över diffen i stället för att misslyckas.

### Jobb: `i18n-ui-coverage`

| Skript                            | Validerar                                                                                                                                                                                                       | Blockerande              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | Täckningen av UI:s i18n-nycklar är ≥ 65 %                                                                                                                                                                       | Ja (båda lägena)         |
| `check:ui-icu`                    | Varje meddelande i varje UI-katalog kompileras med `IntlMessageFormat`                                                                                                                                          | Ja (båda lägena)         |
| `check-ui-value-drift` (inline)   | Ett omskrivet engelskt **värde** lämnar ingen inaktuell översättning efter sig                                                                                                                                  | Ja (endast release-läge) |
| `check-new-key-coverage` (inline) | En **ny** engelsk nyckel är översatt i varje locale — en `__MISSING__:`-markör avvisas                                                                                                                          | Ja (endast release-läge) |
| `check-key-completeness` (inline) | Varje UI-katalog (och, med `--catalog=cli`, varje CLI-katalog) innehåller exakt samma uppsättning nycklar som dess `en.json`; i `pr`-läge jämförs varje katalog som PR:en ändrade med sig själv vid merge-basen | Ja (båda lägena)         |
| `check-translation-ratio`         | Andelen verkliga översättningar per locale (identisk med engelska / platshållare / saknad lämnas utanför allowlistan) får inte överskrida `config/quality/i18n-translation-baseline.json` + marginal            | Ja (endast release-läge) |

Kräver `fetch-depth: 0` — värdedriftkontrollen jämför `en.json` med merge-basen.

**Två lägen (sedan 2026-11-13).** En feature-PR lägger till eller skriver om nycklar i `en.json` (och
`bin/cli/locales/en.json`) och ändrar ingen annan locale; `check:pr-derived-paths` (jobbet
`pr-test-policy`, familjen `config/quality/derived-paths/translation.json`) gör att en feature-PR
som gör det misslyckas. De andra localerna färdigställs en gång per release av
`release:refresh-derived`, som anropar `syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (lägger till saknade nycklar,
rensar bort borttagna, markerar översättningar av omskriven engelska med `rewrittenSinceRef`, översätter), eller
genom en översättningsvåg. Kontrollerna läser läget från `scripts/check/lib/gateMode.mjs`: i `pr`-läge (feature-PR:er,
`merge_group`, `omni-queue/**`) skriver release-lägeskontrollerna ovan ut `SKIP reason=pr-mode` och avslutas med
0; i `release`-läge (release-PR:en, pushar till `main`, `workflow_dispatch`, lokala körningar) är de strikta som tidigare,
och på release-PR:en får de diffmedvetna kontrollerna `BASE_REF=origin/main`, så att de bedömer varje nyckel som cykeln
lade till eller skrev om. Förhandsgranska feature-PR:ens resultat lokalt med `--mode=pr`.

En PR som fortfarande ändrar locale-kataloger i `pr`-läge (en översättningsvåg, releaseuppdateringen, en
översättningsspecifik korrigering) hoppas inte över: `check-key-completeness` bedömer varje katalog som den ändrade
mot samma katalog vid merge-basen (`scripts/i18n/lib/touched-catalogs.mjs`) och misslyckas om en nyckel som katalogen
förlorade, en nyckel som `en.json` saknar, en verklig översättning som omvandlats till en `__MISSING__:`
-markör eller till den engelska texten, eller ett värde som inte längre interpolerar platshållarna/taggarna i en
engelsk sträng som PR:en inte ändrade. En katalog som är ny i PR:en måste innehålla hela nyckeluppsättningen från `en.json`.
Det täcker, för de kataloger som en PR ändrar, det som ratio- och CLI-paritetskontrollerna skulle se.

Enhetstesterna för locale-paritet (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) följer samma lägen via `tests/_helpers/localeParityMode.ts`: i
`pr`-läge hoppar de över assertioner för nyckelparitet och lämnar platshållarpariteten för nycklar vars engelska
ändrats sedan merge-basen till releaseuppdateringen (alla nycklar när enhetstestjobbets shallow checkout inte kan läsa den).
Den hjälpen är det **enda** godkända villkorliga överhoppet beroende på läge:
`check:test-masking` räknar `.skip(` och `{ skip: true }`, men inte det beräknade
`{ skip: "<reason>" }` som den returnerar, så `tests/unit/locale-parity-mode.test.ts` låser fast listan över
tester som får använda den — att lägga till ett är en granskad ändring av den listan.

#### `check-ui-value-drift` — kontroll av inaktuella översättningar

Fångar den enda i18n-regression som de andra kontrollerna strukturellt inte kan upptäcka: ett engelskt värde
skrivs om och översättningarna som härstammar från den _tidigare_ engelskan blir kvar, så att användare som inte
använder engelska fortsätter att läsa självsäkert formulerad men nu felaktig text.

Detta togs i bruk på riktigt. `oauthModal.googleOAuthWarning` skrevs om när hjälpfunktionen för
Antigravity-inloggning lades till (#5203); **39 av 43 localer** behöll text som sa åt operatörer att
"kopiera hela URL:en och klistra in den nedan" — ett flöde som inte kan slutföras för den leverantören. Det
förblev oupptäckt fram till #8463 eftersom:

- `sync-ui-keys` fyller bara på nycklar som **saknas**, aldrig sådana som är **inaktuella**;
- `check-ui-keys-coverage` räknar förekomsten av nycklar, så en inaktuell översättning räknas som täckt;
- `check-translation-drift` följer dokumentationsspeglarna `docs/i18n/<locale>/**.md` —
  den läser aldrig `src/i18n/messages/*.json`. Den körs i jobbet `docs-sync-strict`: rådgivande på PR:er,
  strikt vid push och nattetid; översättningsvågen uppdaterar speglarna, inte feature-PR:en.

**Diffmedveten, inte baslinjestödd.** Den jämför `en.json` vid merge-basen med
arbetskopian; för varje nyckel vars engelska värde ändrades är alla lokaler som fortfarande
har en orörd översättning inaktuella. Detta **fryser medvetet befintlig skuld** — en diff kan
inte visa vilken äldre engelska en långvarig översättning härrörde från, så kontrollen bedömer
endast det som den aktuella ändringen berör. Alternativet (en hashbaslinje per nyckel) skulle
kosta en genererad fil på cirka 600 kB, tre gånger den största befintliga baslinjen, och
skulle ändras i varje i18n-PR.

Två sätt att uppfylla detta:

1. uppdatera de berörda översättningarna, eller
2. ange dem som `__MISSING__:<new english>` — körningen visar då den korrigerade engelskan
   (`src/i18n/request.ts::deepMergeFallback`, #7258) och nyckeln köas för översättning.

Om strängens **betydelse** ändrades bör du föredra att **byta namn på nyckeln**: en nyckel kan
inte ärva en inaktuell översättning. Det var mönstret som #8463 använde.

```bash
npm run i18n:check-value-drift          # strikt (det som CI kör)
npm run i18n:check-value-drift:warn     # rapportera endast
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Avslutas med 0 och `SKIP reason=base-unresolved` när baskatalogen inte kan läsas (en ytlig
klon utan basreferensen), i likhet med `check-openapi-breaking`. Endast i release-läge:
en feature-PR skriver om engelskan och stannar där; releaseuppdateringen markerar
översättningarna som lämnades kvar
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, samma `findStaleTranslations`).

### Jobb: `i18n`

Fullständig i18n-valideringsmatris (ett jobb per lokal). Hela jobbet är rådgivande.

| Skript                          | Validerar                                  | Blockerande                                                |
| ------------------------------- | ------------------------------------------ | ---------------------------------------------------------- |
| `validate_translation.py quick` | Översättningarnas fullständighet per lokal | **Rådgivande** (`continue-on-error: true` för hela jobbet) |

### Jobb: `pr-test-policy`

Körs endast på pull requests.

| Skript                 | Validerar                                                                                                                                      | Blockerande |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `check:pr-test-policy` | PR:er som ändrar produktionskod i `src/`, `open-sse/`, `electron/` eller `bin/` måste inkludera eller uppdatera tester (Hård regel #8)         | Ja          |
| `check:test-masking`   | Ändrade testfiler minskar inte det totala antalet assert-anrop och lägger inte till tautologier som `assert.ok(true)`                          | Ja          |
| `check:pr-evidence`    | PR-beskrivningen hänvisar till test-/VPS-bevis för ändringen (implementerar hård regel #18 genom att söka i PR-texten — bräckligt, se Backlog) | Ja          |

### Jobb: `test-vitest`

Körs efter `build`. Blockerar merge vid fel.

| Testsvit         | Validerar                                                   | Blockerande                                                                                                          |
| ---------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-server (110 verktyg), autoCombo, cache — vitest-körning | Ja                                                                                                                   |
| `test:vitest:ui` | Tester av UI-komponenter — vitest-körning                   | **Blockerande** — befintliga fel är uttryckligen exkluderade i `vitest.config.ts`; nya fel gör att jobbet misslyckas |

### Jobb: `test-doc-pinned`

Körs på en pull request utan kod som ändrar dokument eller meddelandekataloger
(`code != 'true'` och `docs == 'true'` eller `i18n == 'true'`). Blockerar merge vid fel
(admissionsvillkoret `pr-without-code`, vilket motsvarar jobbets `if`).

En sådan PR hoppar över enhets-, Vitest- och integrationsjobben, men vissa tester läser ett
dokument eller en katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Fram till 2026-11-28 kördes de endast i omni-queue-batchen, där
en docs-PR som förstörde ett av dem gjorde hela batchen röd.

| Skript                                        | Gör                                                                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listar de spårade testfiler som namnger ett ändrat dokument eller en katalog, eller en katalog som innehåller det                           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kör listan med kommandona från `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` och `test:vitest:ui`, hämtade från `package.json` |

De ändrade filerna läses från pull requestens merge-commit, den första föräldern jämförd med
merge-committen (`git diff --name-only --no-renames HEAD^1 HEAD`): det som PR:en ändrar ovanpå
basens spets, med båda sökvägarna vid ett namnbyte. Jobbet namnger ingen event-SHA och hämtar
ingenting, och misslyckas om checkouten inte är en merge med två föräldrar.

Ett test namnger en fil genom en sökvägsliteral, genom en import (relativ eller via aliasen
`@/` och `@omniroute/open-sse/`), eller genom en mall med interpolering, där den statiska
katalogen räknas (`docs/i18n/${locale}/...` namnger `docs/i18n`). En nivå av hjälpfunktioner
följs: en icke-testmodul under `tests/` eller `scripts/` som namnger den ändrade filen binder
varje test som importerar den eller namnger dess sökväg. Urvalet tar det säkra före det osäkra
och kör hellre ett test för mycket. En fil som inte samlar in någon testsvit i detta jobb
(en e2e-specifikation, ett test av ett underpaket) listas i jobbsammanfattningen och körs inte.

Ett tomt urval avslutar jobbet innan någon installation sker. Med kod i diffen hoppar jobbet över: enhets-, Vitest- och integrationsjobben kör alla tester.

Det urvalet kan fortfarande inte hitta följande, och därför körs de fortfarande endast i batchkörningen:

- ett dokument som nås via två eller fler hjälparmoduler (en hjälpare till en hjälpare);
- ett dokument som läses av ett skript som testet startar utan att ange skriptets sökväg som en literal, eller av en modul under `src/` eller `open-sse/` som testet importerar.

### Nightly-arbetsflöden (schemalagda, rådgivande)

Dessa körs enligt ett cron-schema (och `workflow_dispatch`), aldrig för pull requests. Alla är rådgivande.

| Arbetsflöde            | Validerar                                                                                                                                                         | Blockerande    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | fast-check-egenskapstester med ett slumpmässigt seed + högt antal körningar                                                                                       | **Rådgivande** |
| `nightly-resilience`   | gräns för heap-tillväxt, kaosbaserad felinjektion, k6-belastnings- och uthållighetstest                                                                           | **Rådgivande** |
| `nightly-llm-security` | promptfoo-injektionsskydd (blockeringsläge) + garak-sonder (hoppar över utan en provider-hemlighet)                                                               | **Rådgivande** |
| `nightly-schemathesis` | fuzzning av OpenAPI-kontrakt (schemathesis) mot en live OmniRoute med `docs/openapi.yaml` — synliggör specifikationsöverträdelser / ohanterade 500:or (Fas 8 B.4) | **Rådgivande** |
| `nightly-mutation`     | Stryker-resultat för mutationstestning över den snabba enhetskörningen — överlevande mutanter synliggör svaga assertioner                                         | **Rådgivande** |
| `nightly-compat`       | Node-motorkompatibilitetsmatris över de stödda `engines.node`-intervallen                                                                                         | **Rådgivande** |

Prestandabaslinjer (heap, TTFB, byggtid) registreras men används inte som spärr: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Hastighetsfas (2026-08-30 → v4.0 LTS): varje baslinje lossades med 20 %

Ägarbeslut (2026-08-30): fram till v4.0-modulariseringen är frakthastigheten viktigare än att hålla skuldgränsen. Varje** numerisk** ratchet-baslinjen lossades med 20 % i ett kontrollerbart pass, och fasen deklareras i `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Vad förändrades                                                                                                                                                                                           | Där                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lägre-är-bättre räknas × 1,2, högre-är-bättre procentsatser ÷ 1,2 (täckningsgolv 60 behålls, `eslintErrors` förblir 0, `eslintWarnings` 0 → 20 % av det frusna undertryckningsvärdet) | `quality-baseline.json` (`_relax_velocity_2026_08_30` notlistor varje före → efter)                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                          | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, varje `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                      | `file-size-baseline.json`                                                                              |
| per fil / per TS-kod räknas × 1.2                                                                                                                                                                         | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                       | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` blir rådgivande medan `_policy.requireTighten === false`                                                                                                                              | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nattliga `bank-ratchet-shrinks` pauser (det skulle sänka den uppmätta krympningen och ångra takhöjden)                                                                                                    | `.github/workflows/nightly-release-green.yml`                                                          |

Tillåtelselistor (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) är** inte** budgetar och berördes inte. Pass/fail policy grindar (hemligheter, SQL regler, docs/env kontrakt, i18n paritet, enhetstester) är oförändrade — ett rött test är fortfarande ett rött test.

**Verktyg**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — engångsavslappningen (`scripts/quality/relax-baselines.mjs`); vägrar att springa två gånger med samma lapp.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mäter varje numerisk grind som CI gör och skriver ut det återstående utrymmet per grind (`scripts/quality/baseline-headroom.mjs`). Det nattliga `baseline-headroom` jobbet publicerar tabellen i sammanfattningen av arbetsflödet och laddar upp sin JSON/Markdown rapport som `baseline-headroom-<run_id>`, bevarad i 90 dagar. Varningsrader och kritiska rader identifierar grindar inom 10 % av sitt tak eller redan över det. Granska dessa rapporter som den tidiga varningen för budgetar som förbrukas; inspektera den felande portens `_rebaseline_*` anteckningar. Jobbet skapar eller uppdaterar inte längre ett permanent problem; #12149 bevarar den tidigare rapporthistoriken.

**Ny-kodläge (Clean-as-You-Code) — sedan 2026-08-30, endast PR snabbväg**

På `pull_request` händelser skickar `quality.yml` `--base-ref <PR base SHA>` till `check:file-size`, `check:complexity-ratchets` och `check:dead-code`. För `check:complexity-ratchets` och `check:dead-code` jämför grinden HEAD med merge-basen** begränsad till filerna som PR rörde vid** (`scripts/check/newCodeMode.mjs`: sammanslagningsbasen materialiseras i en engångs `git worktree`, ESLint/knip körs där och på HEAD, är antalet per fil olika):

- **blockering** — PR lade till cyclomatic/cognitive överträdelser eller döda exporter i filer som den ändrade (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` i loggen);
- **rådgivande** — den globala summan kontra den frusna baslinjen. Nedärvd drift gör aldrig en oskyldig PR röd; driften fryses på nytt vid frigivningsavstämning och övervakas av utrymmesjobbet.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522): it checks every source and test file in the tree, reads each one's line count at the PR base with `git show`, and fails a file only when it grows past the larger of its baseline ceiling (`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` tillämpar samma regel på sitt enda nummer (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): på PR händelser passerar både `quality.yml` fast-gates och `ci.yml` lint-jobbet PR basen SHA, basbekräftelsen mäts från en `git archive` export, och PR misslyckas endast när dess `open-sse → src` kantantal överstiger den största av `metrics.boundaryOpenSseToSrc` och räkningen på basen. Basavvikelse ovanför taket rapporteras (`base drift herdado`) men rött aldrig en oskyldig PR; push → main håller det absoluta taket, och en olöslig bas SHA faller tillbaka till den med en varning. Vid ett relativt fel listar porten upp till tio importkanter som saknas från basen som `[boundary] new edge: <from> → <to>` före domen och rapporterar hur många den utelämnade. I GitHub Actions producerar varje listad kant också en felanteckning, länkad till importfilen när dess sökväg ryms inom visningsgränsen på 200 tecken och inte innehåller någon äldre `##[` -arbetsflödeskommandomarkör.

En omni-queue-kandidat (en push till `omni-queue/**`, se [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) får samma behandling som en pull-begäran: båda arbetsflödena passerar kandidatbasen (`needs.changes.outputs.candidateBase`) som `--base-ref`, och `check:ts7-diagnostics-ratchet` körs mot den också. För de två nykodsgrindarna är jämförelsebasen att SHA självt, inte den första föräldern till den översta sammanslagningen commit, så varje pull-begäran av batchen bedöms.

`workflow_dispatch` körningar, det släppgröna svepet och det nattliga utrymmet har ingen PR bas och håller den absoluta (globala) jämförelsen. Täckning, dubblering och typtäckning förblir globala för tillfället (deras verktyg producerar inte en differens per fil billigt) — kandidater för samma behandling.

**Stänger fasen vid v4.0 (LTS = stramare än tidigare, inte "back to normal")**

1. På det rena `release/v4.0.0` tipset: `npm run quality:headroom --json` för posten, sedan `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, varje typkontrollgrinds `--update` — varje baslinje sjunker till det uppmätta värdet.
2. Ta bort `_policy` från `quality-baseline.json` (aktivera `--require-tighten` och nattliga banktjänster), återställ `THRESHOLD = 36` (eller högre) i `check-openapi-coverage.mjs`.
3. Dra åt mer än mätt där modulariseringen lönade sig: filstorleken `cap` tillbaka till 1000 (eller 800), täckningsgolv + 5, död export 0 för de modulariserade paketen.

## Ratchet-baslinje (`quality-baseline.json`)

Ratchet-motorn (`scripts/quality/check-quality-ratchet.mjs`) läser `quality-baseline.json`
och jämför den med den nyligen insamlade `quality-metrics.json`. Alla mätvärden som försämras
mer än sitt epsilon-värde gör att bygget misslyckas. I `ci.yml` körs motorn två gånger, på
disjunkta delar av baslinjen: `--only coverage.` i `test-coverage` och `--except coverage.` i
`quality-gate` (se
[Täckningsratcheten körs i `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktuella spårade mätvärden:

| Mätvärde              | Riktning | Betydelse                              |
| --------------------- | -------- | -------------------------------------- |
| `eslintWarnings`      | `down`   | Antalet ESLint-varningar får inte öka  |
| `coverage.statements` | `up`     | Satstäckningen får inte minska         |
| `coverage.lines`      | `up`     | Täckningen av kodrader får inte minska |
| `coverage.functions`  | `up`     | Funktionstäckningen får inte minska    |
| `coverage.branches`   | `up`     | Förgreningstäckningen får inte minska  |

Så här uppdaterar du baslinjen efter en verklig förbättring:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flaggan `--update` skriver de aktuella uppmätta värdena till `quality-baseline.json`.
Att registrera en förbättring är release-/nattarbete, inte arbete för en feature-PR:
`--require-tighten` (Fas 6A.5) gör att en oregistrerad förbättring endast misslyckas i release-läge
(push, schema, release-PR:n och lokala körningar). I en feature-PR (`pr`-grindläge) skrivs
förbättringen ut som information och körningen lyckas; en regression misslyckas i båda lägena.
Under hastighetsfasen är detta rådgivande överallt
(`_policy.requireTighten: false`). Se
[Genererade filer och härledda baslinjer som skrivs vid release](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-ratchet: uppdateringsintervall och manuell utlösare

**Omfattning.** På en pull request (`CODEQL_RATCHET_SCOPE: auto` i `ci.yml` → `quality-gate` och
`quality.yml` → `lint-guard`) bedömer grinden vad PR:n introducerar: de öppna CodeQL-aviseringarna
från PR:ns egen analys (`refs/pull/N/head`, vid den senaste commiten) vars aviseringsnummer inte
är öppet på basgrenen. Den misslyckas endast när PR:n introducerar minst en avisering och
basantalet plus de introducerade aviseringarna överskrider `metrics.codeqlAlerts.value`. Den
väntar i upp till `CODEQL_RATCHET_WAIT_SECONDS` (900 i båda arbetsflödena; `--wait` har företräde),
och frågar efter huvudgrenens analys var 60:e sekund. Ett 5xx-fel försöks igen en gång. Om det
inte finns någon analys, eller om ett annat API-fel inträffar, faller den tillbaka till
releaseomfattningen nedan och anger detta i loggen. När basgrenen redan ligger över taket skriver
PR-omfattningen en `::warning`-annotering ("release over the CodeQL ceiling: N > M") i PR-kontrollen
utan att få PR:n att misslyckas. Återskapa ett PR-resultat lokalt med
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Var releaseomfattningen blockerar.** Releaseomfattningen räknar de öppna aviseringarna på
standardgrenen mot taket. Den blockerar endast pushar till `main`: `ci.yml` och `quality.yml`
körs vid push endast för `main` och `omni-queue/**`, steget har `continue-on-error` för en
omni-queue-kandidat, och Release-Green registrerar det som ett DRIFT-objekt, vilket aldrig
öppnar en base-red. Före `main` blockerar därför en release över taket ingenting: två PR:ar som
vardera lägger till en avisering i en bas på 5 godkänns båda, och releasen når 7 utan någon röd
kontroll, endast med `::warning` på senare PR:ar. Det valfria
`validate-release-green.mjs --codeql-hard` (avstängt som standard; ägarens beslut) gör att ett
uppmätt antal över taket blir HARD, så att det öppnar base-red-ärendet som håller tillbaka
sammanfogningar. En överhoppad mätning förblir DRIFT. Om detta aktiveras i
`nightly-release-green.yml` krävs även `security-events: read` och `GH_TOKEN` på
valideringssteget. Utan dem hoppar ratcheten över och objektet rapporterar "not
measured".

Releaseomfattningen läser **arkivets tillstånd, som uppdateras enligt ett schema — inte per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` rapporterar
`state: configured`, `schedule: weekly`: GitHubs skanning med standardinställningar, inte en
analys vid varje push. Konsekvensen är att releaseomfattningen efter att en PR som **åtgärdar**
aviseringar har sammanfogats fortsätter att läsa det gamla, högre antalet tills nästa schemalagda
skanning körs. Öppna PR:ar bedöms inom PR-omfattningen, så det inaktuella releaseantalet gör
inte längre att de blir röda.

**Manuell uppdatering**: `gh workflow run codeql.yml --ref release/vX.Y.Z` kör analysen igen och
publicerar aviseringarna på nytt inom några minuter. Läs `.github/workflows/codeql.yml`
först — dess sidhuvud förklarar att det endast är `workflow_dispatch` **eftersom det står i
konflikt med GitHubs "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Att återställa utlösare för `push`/`pull_request`/
`schedule` kräver först en **åtgärd från ägaren**: Settings → Code security →
CodeQL: Default → Advanced. Lägg inte till en `schedule:`-utlösare utan att först göra det
bytet — det kommer endast att skapa körningar som misslyckas.

**Strama åt baslinjen efter att antalet minskat** — `node scripts/check/check-codeql-ratchet.mjs
--update` skriver det nya uppmätta antalet till `quality-baseline.json` →
`metrics.codeqlAlerts.value`, så att ratcheten inte i tysthet tillåter en regression tillbaka
upp till det gamla taket. Fungerande exempel (2026-09-02/03): PR #12502 åtgärdade 7 verkliga
aviseringar (13 → 6 uppmätta öppna); PR #12530 stramade åt den frysta baslinjen från 11 → 6 för
att matcha; de återstående 6 avfärdades sedan med en motivering per avisering, ned till 0 öppna.

**Avfärdanden är operatörens beslut (Hård regel #14)** — avfärda aldrig en CodeQL-avisering
utan att skriva den tekniska motiveringen i kommentaren för avfärdandet: `won't fix` för ett
krav i uppströmsprotokollet, `used in tests` för en test-fixtur, `false positive` för en
sanerare som CodeQL inte kan se (föregångare: `docs/security/ERROR_SANITIZATION.md`).

---

## Testomkörningspolicy (WS5.4, v3.8.49)

Omförsök gäller per körmiljö, aldrig som en global standard — ett generellt omförsök förvandlar verkliga regressioner
till osynliga flakiness-problem:

| Körmiljö         | Policy                                                                                                                                | Varför                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` i CI endast, med `trace: on-first-retry`                                                                                 | Webbläsar- och nätverkstiming är genuint icke-deterministisk; ett omförsök med en trace omvandlar ett flakiness-problem till ett diagnostiserbart artefakt |
| Vitest           | INGEN global omförsökspolicy. Ett bevisat flakiness-drabbat test får ett explicit omförsök per test (synligt i diffen, granskas i PR) | Håller karantänlistan i repot, aldrig dold                                                                                                                 |
| node:test (unit) | INGET omförsök, någonsin                                                                                                              | Ett flakiness-drabbat enhetstest är ett fel i testet — åtgärda det, kör inte om det                                                                        |

Målsatta SLO:er när flakiness-telemetrin är på plats (WS5.2/5.3): <1 % flakiness-frekvens per test
(tröskel för "fixa nu"), ≥95 % godkända körningar per pipeline. Branschreferensvärden —
kalibrera mot våra egna mätningar.

## Förskjutning av ratchet-gränser på release-nivå (WS5.5, v3.8.49)

När en ratchet-gräns (filstorlek, komplexitet, eslint-varningar) försämras på den RENA release-spetsen
— det vill säga att KOMBINATIONEN av sammanslagningar försämrade den och att ingen enskild PR återskapar
regressionen på sin egen gren — ligger åtgärden hos **release-ansvarig, en gång, på
release-grenen**: föredra extrahering/refaktorering; ombasera gränsvärdet endast med den dokumenterade
motiveringsposten. Lägg aldrig över kombinationsförskjutning på en bidragsgivares PR och
ombasera aldrig gränsvärdet per PR (det döljer verkliga regressioner). Särskilj orsaken först: återskapa
det röda resultatet mot den rena spetsen i ett worktree för undersökning innan du antar att din PR orsakade det.

## Genererade filer och härledda baslinjer (skrivs vid release)

Plan 2026-11-13 ("härledda tal och texter löses endast vid release"): en feature-PR ändrar
**källan** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, kompetenskatalogen,
katalogen för kostnadsfria nivåer, en ny e2e-specifikation. Den genererar inte om filerna som
beräknas från källan och sparar inte en uppmätt förbättring i en baslinje. Dessa filer skrivs om en
gång, av release-uppdateringen (`release:refresh-derived`) eller av en nightly refresh-PR. Före
detta innehöll varje syskon-PR sin egen regenererade kopia, vilket skapade konflikter med nästa
merge (2026-11-13: 30 av 321 öppna PR:er skrev om `PROVIDER_REFERENCE.md`, 26–28 skrev om
README-diagrammen).

**Skyddet.** `check:pr-derived-paths` (jobbet `pr-test-policy`) underkänner en feature-PR som
ändrar en fil i en familj i `config/quality/derived-paths/`:

| Familj      | Filer                                                                                                                                                                                                                                                               | Skrivs om av                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; de tolv genererade README-SVG:erna; `skills/*/references/**`; `SKILL.md`-filerna som inte har något anpassat block | `release:refresh-derived` (fakta, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                   | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Skrivare (`release/v*`, `chore/derived-*` och `chore/bank-ratchet-*` för baslinjer) är undantagna;
detsamma gäller en PR som endast ändrar en familj plus dess medföljande filer (för `generated`:
generator-skripten, deras tester, indata för agentfärdigheter — `src/shared/constants/agentSkills.ts`,
den handskrivna dokumentationen i `skills/**`, `docs/openapi.yaml` — och `changelog.d/**`), till
exempel en ändring av hero-layouten med dess regenererade SVG, eller en korrigering av färdigheter
vars test läser de regenererade `SKILL.md`-filerna. En `SKILL.md` med ett handskrivet
`<!-- skill:custom-start -->`-block ingår inte i familjen: dess anpassade block förblir redigerbart
intill en feature.

Rensning av föräldralösa filer bedöms inte heller utifrån familjerna: en PR får ta bort
`docs/i18n/<locale>/<doc>` när merge-basen hade den speglingen och `<doc>` inte längre finns i
PR:ens head, och får redigera `.i18n-state.json` endast för att ta bort sådana dokument från
`sources`. Skyddet listar dessa filer under `orphan-cleanup`. Att ta bort speglingen av ett dokument
som fortfarande finns är fortfarande en överträdelse: ingen annan pipeline spårar det tillståndet,
och speglingarna av `llm.txt` och `CHANGELOG.md` har egna skrivare.

**Kontrollerna, per grindläge** (`scripts/check/lib/gateMode.mjs`; hjälpfunktionen
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontroll                                                                      | `release` (push, schema, release-PR, lokal)                          | `pr` (funktions-PR, köbatch)                                                                                                                                                                                          |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                     | varje färdighet måste motsvara generatorns utdata                    | endast de färdigheter vars genererade text (utanför det anpassade blocket) eller `references/` PR:en redigerar; annars `SKIP reason=pr-mode`                                                                          |
| `check:generated-artifacts` (README-SVG:er + e2e-tider; kräver full historik) | varje SVG motsvarar sin generator; varje spec har en tidsåtgångspost | endast de artefakter PR:en redigerar; resten `SKIP reason=pr-mode`; utan diff-bas bedöms varje artefakt (fail-closed)                                                                                                 |
| README SVG-byte-jämförelsetester (`tests/unit/docs/readme-*-svg.test.ts`)     | varje SVG                                                            | endast en SVG som PR:en redigerar, när basen kan lösas; `test-unit`'s grunda PR-checkout saknar bas, så testet hoppar över med `SKIP reason=base-unresolved` och `check:generated-artifacts` ansvarar för jämförelsen |
| fullständighet för e2e-tider (`tests/unit/balance-e2e-shards.test.ts`)        | varje spec har en post                                               | samma regel som för SVG-testerna (en ny spec körs med medianvikten)                                                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                                 | en förbättring som inte har bokförts misslyckas (om inte `_policy`)  | förbättring rapporteras, men orsakar aldrig ett fel; en regression misslyckas fortfarande                                                                                                                             |

Release-läget behåller de utlåtanden, avslutningskoder och meddelanden som dessa kontroller hade före uppdelningen; högst en rad läggs till med det upplösta läget angivet (`[agent-skills-sync] mode=release (auto: local run)`). Testerna hoppar över via node:test:s `{ skip: releaseOnlyUnlessTouched(...) }`-alternativ, som `check:test-masking` listar i ett block som endast rapporteras (det är varken `.skip(` eller `{ skip: true }`, så det räknas inte som ett hårt överhoppande). `check:generated-artifacts` körs där basen kan lösas: jobbet `lint` (`fetch-depth: 0`), direkt efter `check:agent-skills-sync`. Lokalt visar `npm run check:generated-artifacts -- --mode=pr` vad det steget bedömer i en PR. Leverantörs-totalens korskontroll i `check:docs-counts` ("Totalt antal leverantörsreferenser (dokumentation kontra aktiva moduler)") ingår i antalskontrollen och följer den kontrollens egna lägen.

Inte i någon familj, avsiktligt: policyfiler som beslutas av människor (`gate-manifest.json`, allowlistorna, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) och tak som en funktions-PR kan behöva redigera tillsammans med kod (`quality-baseline.json`-mätvärdesposter, baslinjerna för typkontroll/filstorlek/komplexitet, `eslint-suppressions.json` — rensas av ESLint-körningen före commit när en PR åtgärdar en fryst överträdelse). `src/i18n/routeNamespaces.generated.json` är också genererad men förblir i funktions-PR:er: appen importerar den vid körning, så den kan inte vänta på en uppdatering.

## Tillgodoräkning av sänkta ratchet-gränser — riktningen nedåt (#8584)

Ratchet-mekanismen är bara till hälften automatisk, och det är fel hälft. Att **höja** ett tak är en
manuell JSON-redigering som tar tio sekunder och är det snabbaste sättet att låsa upp en röd PR.
Att **sänka** ett tak kräver att någon kör `--update` och committar resultatet — och innan jobbet
`bank-ratchet-shrinks` infördes körde inget arbetsflöde det. Den uppmätta konsekvensen
(2026-07-25): 18 frysta filer låg redan på eller under taket på 800 rader för nya filer, där den värsta
låg på 132× (`src/shared/validation/schemas.ts`, 19 rader med ett tak på 2 523); komplexitetstaket
förflyttades `1794 → 2169` över cirka 37 ombaseringsanteckningar med exakt en
sänkning (−1); och ”skärp via `--update` i nästa cykel” skrevs 31 gånger men följdes
en gång. Ett tak som överlever koden som motiverade det omvandlar i tysthet varje slutförd
uppdelning till ett tillväxtutrymme för nästa person som redigerar filen.

`nightly-release-green.yml` → jobbet **`bank-ratchet-shrinks`** sluter den återkopplingsloopen:

|            |                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| Körs vid   | `schedule` (3×/dag) + `workflow_dispatch` — avsiktligt **inte** `push`                                             |
| Mäter      | den högsta `release/vX.Y.Z`, med samma upplösning och injiceringsskydd som `release-green`                         |
| Skriver    | `check:file-size --update` och `check:complexity-ratchets --update` (båda kan genom sin konstruktion endast sänka) |
| Verifierar | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                           |
| Levererar  | en enda, alltid aktuell PR mot release-grenen — tvångsuppdaterad, aldrig spammad                                   |

Tillgodoräkningen sker satsvis i stället för vid varje push eftersom den inte har några latenskrav (en sänkning
som tillgodoräknas inom 8 timmar är tillräckligt), medan en körning per sammanslagning skulle bygga om PR-grenen upprepade gånger
under sammanslagningskampanjer och kräva en fullständig ESLint-genomgång varje gång. Detekteringen sker fortfarande vid
push (`release-green`); endast tillgodoräkningen sker satsvis.

### Säkerhetsverifieraren

Jobbet skriver obevakat till baslinjerna, så `verify-ratchet-bank.mjs` är det som gör
det acceptabelt. Det jämför trädet efter `--update` med `HEAD` och **avbryter jobbet
innan någon commit finns** — utan att öppna någon PR — om inte varje ändring är någon av följande:

- en numerisk post i `frozen` / `testFrozen` som har **sänkts** eller **tagits bort**
- `complexity-baseline.json` → `count` har **sänkts**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` har **sänkts**

Allt annat misslyckas: att höja ett tal, lägga till en post, ändra `cap`/`testCap` eller
ta bort/skriva om en `_rebaseline_*`-anteckning (dessa anteckningar är revisionsspåret för varför varje
tak finns och lagras i samma `frozen`-objekt som filposterna).
En bot som skulle kunna höja ett tak vore strikt sämre än status quo. Regressionsskydd:
`tests/unit/verify-ratchet-bank.test.ts`.

Jobbet pushar aldrig till `release/*` — en människa slår samman PR:en, så en felaktig mätning
kan inte införas utan granskning.

## Policy för godkännandelista

Varje grind som inte kan misslyckas vid redan existerande överträdelser använder en fryst godkännandelista (t.ex. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Policyn är:

**Åtgärda grundorsaken; använd endast godkännandelistan när överträdelsen redan existerar och inte kan fixas i samma PR.**

När du lägger till en post till en godkännandelista:

1. Inkludera en kommentar med motiveringen.
2. Referera till spårningsproblemet (t.ex. `// #3498 — Phase 2 feature, not yet implemented`).
3. Ta bort posten i samma PR som fixar överträdelsen — ett inaktuellt inlägg som inte längre undertrycker en aktiv överträdelse är i sig en defekt (6A.3 föråldrad verkställighet kommer att misslyckas i porten på en föräldralös godkännandelista när den väl har implementerats).

Do** inte** lägg till godkännandelistor för att få testerna att passera snabbare. En grön grind med en växande godkännandelista är en falsk kvalitetskänsla.

### När en gate misslyckas på din PR

1. **Läs portens utgång noggrant** — det berättar exakt vilken fil eller symbol som bröt mot regeln.
2. **Åtgärda överträdelsen** — de flesta grindar är deterministiska filsystemkontroller som passerar så snart koden är korrekt.
3. **Om överträdelsen redan finns** (dvs du introducerade det inte men porten täcker det nu): lägg till en godkännandelista med en motiveringskommentar och ett spårningsproblem.
4. **Om grinden är en spärrhake** (täckning, ESLint -varningar, dubblering, komplexitet): din ändring gjorde måttet värre. Åtgärda det underliggande problemet, eller kör (sällan) `npm run quality:ratchet -- --update` om ändringen är avsiktlig och den metriska försämringen är acceptabel — men dokumentera varför i PR beskrivningen.
5. **Rådgivande grindar** (`continue-on-error: true`) är informativa — de blockerar inte sammanslagning utan visas i CI -sammanfattningen. Fixa dem ändå.

---

## Lägga till en ny grind

1. Skapa `scripts/check/check-<name>.mjs` (eller `.ts`). Policygrindar avslutas med 0/1.
   Grindar av spärrhaketyp skriver ett mätvärde till `quality-metrics.json` via `collect-metrics.mjs`.
2. Lägg till `"check:<name>": "node scripts/check/check-<name>.mjs"` i `package.json`.
3. Koppla in den i `.github/workflows/ci.yml` under lämpligt jobb
   (policy → `lint` eller `docs-sync-strict`; spärrhake → `quality-gate`).
4. Om den har en tillåtelselista ska du använda `reportStaleEntries()` från
   `scripts/check/lib/allowlist.mjs` så att inaktuella poster identifieras automatiskt.
5. Skriv ett test i `tests/unit/build/` som täcker grindens detekteringslogik.
6. Uppdatera det här dokumentet (lägg till en rad i tabellen för det relevanta jobbet).

---

## Agentverktyg: LSP-i-loopen (valfritt)

Utöver CI-grindarna levereras OmniRoute med en **valfri** `agent-lsp`-grundstruktur
(en `.mcp.json` på projektnivå, fas 7, uppgift 15). Skapa `.mcp.json`
för att exponera en TypeScript-språkserver för kodningsagenter, så att de slår upp symboler/
diagnostik **innan** de skriver kod — ett kompilera-före-påstående-komplement till
`typecheck:core` som eliminerar fel med ”påhittade symboler” vid källan. Den läses avsiktligt
inte in automatiskt (du väljer och verifierar MCP↔LSP-bryggan); en felaktig post loggar endast ett
anslutningsfel och avbryter aldrig sessioner.

---

## Rationaliseringsbacklogg (ROI-granskning — Fas 9 Vågomgång 3)

Denna inventering stämdes av mot `ci.yml` den 2026-06-17 (den tidigare versionen utelämnade
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). En ROI-granskning av den avstämda mängden
identifierade följande rationaliseringskandidater. **Sammanslagningarna är mekaniska CI-ändringar; växlingarna/borttagningarna är policybeslut som överlåts åt operatören.** Inget nedan har tillämpats ännu.

**Också odokumenterade ovan** (vägledande, låg signal): jobbet `docs-lint`
(markdownlint + Vale, hela jobbet har `continue-on-error`) och de fristående
skannerarbetsflödena `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` finns i
`quality-baseline.json` men är inte kopplat till en blockerande ratchet i `ci.yml` — mätvärdet är
för närvarande övergivet.

### Sammanslagning / deduplicering (mekanisk, lägre risk)

Varje kandidat validerades mot det aktiva grindläget den 2026-06-17 (lita-men-verifiera);
flera ”uppenbara” sammanslagningar visade sig dölja teknisk skuld och är **inte** rena ersättare.

- **`check:docs-sync` körs två gånger** — fristående i jobbet `lint` och igen inuti `check:docs-all` (`docs-sync-strict`) samt husky-förkontrollen. ✅ **KLART** — det fristående anropet i `lint` har tagits bort.
- **CVE-skanning** — ❌ **INTE en ren sammanslagning.** `audit:deps` blockerar höga och kritiska rekommendationer (vid körningar som inte är PR-körningar och vid pull requests som ändrar ett beroendemanifest) samt ofullständiga granskningar i alla fem låsfiler. `check:vuln-ratchet` (osv) misslyckas vid en _regression_ jämfört med den incheckade baslinjen och avvisar saknade mätningar när sådana krävs. Behåll båda för att bevara den fasta npm-allvarlighetsgränsen, oberoende kvitton från paketgranskningen och OSV-baslinjekontrollen.

### Undantag för beroenderekommendationer

`config/quality/dependency-audit-exceptions.json` innehåller de rekommendationer som `audit:deps` och
`check:vuln-ratchet` undantar medan en korrigering inte kan landa (`scripts/lib/dependency-audit-exceptions.mjs`).
En post namnger ett paket under en version, de GHSA-id:n den täcker, de dev-föräldrar som tillåts
kräva det, ett `expiresAt`, ett uppföljningsärende och orsaken. En post gäller endast medan:

- varje kopia av paketet under korrigeringen i den låsfilen är `dev: true` och endast krävs av
  de angivna dev-föräldrarna (en produktionssökväg gör att grinden misslyckas);
- rekommendationen är listad och inte kritisk (en ny eller kritisk rekommendation blockerar fortfarande);
- den inte har löpt ut och de senaste utgåvorna i `retireWhenLatest` ännu inte är beroende av den
  korrigerade huvudversionen.

Att lägga till eller förlänga en post är ägarens beslut. Aktuell post: `tar` under 8.0.0 (#21921).

- **Cykeldetektering** — ✅ **KLART** (#15159 G-01/G-02). Den gamla texten här kallade `check:cycles` för grinden ”den gröna, kuraterade” och motiverade att behålla den blockerande eftersom `check:circular-deps` (dpdm) rapporterade 91 cykler. Den gröna statusen var en **falsk grön**: `check:cycles` skannade 5 underkataloger (450 filer), matchade endast statiska `import|export … from` och tappade alla `@/`- och `@omniroute/open-sse/`-specifierare, så den kunde inte se de dynamisk-import + alias-cykler som dominerade repot. Åtgärdat: grinden går nu igenom `src` + `open-sse` (5023 filer), samlar in specifierare från TypeScript-AST:et (så `import("…")` räknas och `typeof import("…")` i typosition inte gör det) och löser tsconfig-`paths`. Den hittar **14** cykler, inte 0. Eftersom 14 befintliga cykler inte kan åtgärdas i en grind-PR är `check:cycles` nu en **ratchet** (`--ratchet`, taket `metrics.cycles.value = 14` i `quality-baseline.json`, `direction: down`) — den blockerar all _regression_ och antalet kan bara minska. CI kör `npm run check:cycles:ratchet`. Nedbränningen följer med **A-01**. `check:circular-deps` (dpdm) förblir vägledande som ett bredare andra utlåtande.
- **Komplexitet** — ✅ **KLART** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): en ESLint-genomgång, räknar efter regel-ID så att cyklomatisk komplexitet + max-antal rader och kognitiva baslinjer förblir oberoende; individuella `check:complexity` / `check:cognitive-complexity` finns kvar för lokal `--update`.
- **`/api`-skydd mot hallucinationer** — ✅ **KLART** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): en FS-inventering av `src/app/api`, openapi-routes + docs-symbols rapporterar fortfarande oberoende; de individuella kontrollerna finns kvar för lokala körningar.
- **`check:node-runtime` körs i 11 jobb** — ⚠️ **låg ROI.** Var och en är en separat runner och kontrollen tar <1 s; den totala besparingen är ~10 s, mot att förlora ett billigt skydd per jobb. Inte värt omarbetningen.
- **`typecheck:noimplicit:core` i CI-lint** — ✅ **borttaget från lint-jobbet** (var vägledande med `continue-on-error`); den blockerande typprofilen är `typecheck:core` + `check:type-coverage`. Det lokala skriptet finns kvar.

### Växla / besluta (operatörens policy)

- `check:openapi-security-tiers` (vägledande) — ❌ **kan INTE växlas rent.** Den avslutas med 0 men varnar för att flera `traffic-inspector`-rutter under `LOCAL_ONLY_API_PREFIXES` saknar annoteringen `x-loopback-only: true`. För att genomdriva detta måste dessa annoteringar först läggas till i `openapi.yaml`.
- `typecheck:noimplicit:core` (vägledande) — har till stor del ersatts av den blockerande `check:type-coverage`-ratcheten. Växla till en ratchet eller ta bort det redundanta andra `tsc`-passet.
- `test:vitest:ui` (nu **blockerande**) — befintliga fel är uttryckligen exkluderade i `vitest.config.ts` med spårningskommentarer för `// #8618`; nya fel gör att jobbet misslyckas.
- `check:secrets` (gitleaks, blockerande ratchet fryst vid 3 dokumenterade falska positiva) — tillåt de 3 för att nå 0 eller nedgradera till vägledande. Överlappar GitHubs inbyggda hemlighetsskanning + `check:public-creds`.
- `check:pr-evidence` (blockerande, söker i PR-brödtext) — hög risk för falska positiva; försvagar tillämpningen av hård regel #18 om den tas bort, så detta är ett verkligt policybeslut.
- `semgrep` (fristående vägledande) — överlappar CodeQL för OWASP-familjerna; koppla dess baslinje till en ratchet eller ta bort den.

## Relaterad dokumentation

- Leveranskedja (härkomst, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — nyckeluppsättning paritetsgrind

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, jobb `i18n-ui-coverage`). Jämför bladnyckeluppsättningen för varje `src/i18n/messages/<locale>.json` med `en.json` och misslyckas på något frånvarande eller extra blad, oavsett när nyckeln lades till. `__MISSING__:` platshållare räknas som närvarande (deras innehåll är förhållandesportens sak). Det är det absoluta komplementet till de två diff-based/percentage grindarna: `check-ui-keys-coverage` upprätthåller en 80 % våning per lokal (43 frånvarande nycklar av ~ 13 000 läser fortfarande 99,7 %) och `check-new-key-coverage` bedömer endast nycklarna som en PR lägger till i `en.json`. En lokal batch genereras från `en.json` för dagen då dess gren klipps och översätts i dagar medan basen fortsätter att lägga till nycklar; batchen PR lägger ingen nyckel själv, så båda syskonen förblev tysta när batch 1 (#13044) fick 43 nycklar kort på nio lokaler och batch 2 (#13660) 10 nycklar kort i åtta (2026-09-15). Fixa en röd med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ett `extra` blad betyder att källan tappade det — `sync-ui-keys` tappar det (`--prune-extra`, standard). `--warn` rapporterar utan att misslyckas. `--catalog=cli` kör samma jämförelse över `bin/cli/locales` (`npm run i18n:check-keys:cli`); båda stegen lever i jobb `i18n-ui-coverage`. Den absoluta kontrollen är endast releaseläge: en funktion PR ser `SKIP reason=pr-mode` och fixen körs i releaseuppdateringen eller en översättningsvåg, aldrig i en funktion PR; en PR som ändrar lokala kataloger har var och en av dem bedömd mot sammanslagningsbasen istället (se "Två lägen" under jobb `i18n-ui-coverage`).

#### `check-new-key-coverage` — ny nyckel i18n gate

Syskon till `check-ui-value-drift`. Att man fångar ett engelskt värde som var** omskriven** medan dess översättningar lämnades kvar; den här fångar en engelsk nyckel som var** lagt till** medan vissa platser aldrig fick det.

`check-ui-keys-coverage` kan inte se den här klassen: den tillämpar ett procentuellt golv per lokalitet, och elva frånvarande nycklar av ~ 13 000 lämnar täckning på 99,9 %. En procentandel per språk kan inte uttrycka "den här funktionen skickas oöversatt" — en hel funktion kan landa i en ny lokal utan text och aldrig flytta numret.

Incidenten den kodar för: Fas 3 av Orchestration Canvas översatte sina elva nycklar över de 42 lokaler som fanns vid den tiden. Timmar senare tog den EU-språkiga batchen (#13044) repan till 51 platser, och de nio nykomlingarna (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) fick dem aldrig. `deepMergeFallback` ersätter engelska för en frånvarande nyckel, så felläget var oöversatt UI snarare än tomt UI — real, och tyst genom konstruktion.

Som sitt syskon det är** diff-medveten** , jämför engelska vid sammanslagningsbasen med arbetsträdet, så redan existerande luckor förblir frusna och porten behövde ingen migrering för att slås på.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** It used to be the documented deferral — the runtime falls back to correct English — until eight feature PRs on 2026-09-16 added 61 keys and stamped the marker into all 65 locales instead of translating: this gate accepted every one, nothing blocked the PRs, and the blocking real-translation ratio gate then failed on the release tip for everybody (pt-BR 3.2 % > 2.5 % + 0.5). A marker is now judged as an absent translation. Release mode only since 2026-11-13: a feature PR sees `SKIP reason=pr-mode`, and on the release PR (`BASE_REF=origin/main`) the gate judges every key the cycle added. Fix a red in the release refresh or a translation wave with `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, or all locales in parallel with `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, refuses to start without the `OMNIROUTE_TRANSLATION_*` env). A key that must stay English (a pinned product/engine/flag name) belongs in `scripts/i18n/untranslatable-keys.json`, never behind a marker. `vi` bans markers outright (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkerad-test grind

En fil i `vitest.config.ts` `exclude` lista är ett test som inte körs, och det ser ut som täckning för den som läser trädet. Sextiotvå filer samlades bakom kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Utgåva #8618 stängdes 2026-08-11 medan listan den spårade växte från 45 poster till 62, var och en av de nya ärvde en kommentar som pekade på en död fråga. När listan slutligen mättes fil för fil (#13204),** 51 av de 62 gick mot det aktuella trädet utan någon källaändring** .

Gaten kräver varje uteslutning som löser sig till en riktig fil för att (a) namnge ett spårningsproblem och (b) visas i `config/quality/vitest-exclusions.json` med dess uppmätta status, så att lägga till en är en granskningsbar skillnad i en dedikerad fil snarare än en rad till i en 60-ingångars array. Den kör inte medvetet om de uteslutna testerna — som kostar ~ 10 minuter och hör hemma i ett periodiskt jobb; inventeringen registrerar när var och en senast mättes.
