# Quality Gates Reference (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dette dokument er den autoritative reference for alle CI-kvalitetskontroller i OmniRoute.
Det beskriver hver kontrol, hvad den validerer, hvilket CI-job den kører i, om den bruger
en ratchet-baseline eller en bestået/ikke bestået-politik, og om den blokerer buildet eller kun er vejledende.

Se afsnittet "Kvalitetskontroller og ratchets"
i `AGENTS.md` for at få en kort oversigt og politikken for tilladelseslisten. Se
[Playbook for kvalitetskontroller](../ops/QUALITY_GATE_PLAYBOOK.md) for den kritiske vurdering, modenhedsklassificering og værktøjsuafhængige
plan til replikering af det samme system.

---

## Gate-inventar og eksekveringsprofiler

### Kandidatoptagelse

CI- og Quality Gates-workflowsene udsender hver en stabil afgørelse: `Gate / CI` og
`Gate / Quality`. Deres versionsstyrede optagelsespolitik opregner hvert upstream-job
som påkrævet eller vejledende. Et relevant påkrævet job skal lykkes: manglende,
annullerede, sprunget over, afventende og ukendte resultater kan ikke etablere PASS. En gyldig
docs-only- eller catalog-only-klassifikation kan gøre en kodelane irrelevant;
en PR uden kode skal i stedet have `test-doc-pinned`-jobbet (betingelsen `pr-without-code`);
en draft-PR er ikke en accepteret kandidat. En `hotfix`-etiket fritager ikke for evidens.

Begge workflows dækker PR'er ind i main/release-grene, pushes til `main`, manuel dispatch
og merge-group-hændelser. Push, dispatch og merge-group kører det fulde udvalg. Pushes til
`release/**` starter dem ikke (2026-10-18): hver ændring har allerede kørt matrixen på sin PR,
og den sammenlagte kombination er Release-Greens opgave (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forks og merge groups bruger hosted runners til jobs, der ellers vælger self-hosted
runners; tilstrækkelig hosted-kapacitet skal verificeres før udrulning.

En almindelig PR kører det hurtige udvalg. `full-code`-lanerne i optagelsespolitikken
(package artifact, Electron smoke, Bun SQLite, ecosystem og protocol clients) kører kun
på en Mergify queue-draft eller ved en fuld kørsel:
`gh workflow run ci.yml --ref <branch>`. Integrationspakken (`test-integration`, to
shards) forlod disse laner den 2026-11-28 og kører på enhver klar kode-PR: mens den kun kørte i
omni-queue-batchen, var en PR, der ødelagde en integrationstest, grøn alene og rød i batchen.

Browser E2E (`test-e2e`, ni shards, betingelsen `e2e-surface`) forlod dem den 2026-11-29 af
samme grund: #21442 ændrede en dashboard-modal, sprang E2E over i sin egen CI og fejlede en
spec i omni-queue-batchen. En fuld kørsel kører den stadig for enhver diff med kode, som ikke
kun indeholder tests. En klar PR kører den, og `Gate / CI` kræver den, når diffen berører
E2E-overfladen; andre PR'er springer den over. Overfladen er ét klassifikatorresultat,
`e2eSurface`
(`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), som læses af både jobbets
`if` og optagelsesbetingelsen. Den læser det, PR'en ændrer oven på basens tip: filerne i den
merge commit, som kørslen checker ud, sammenholdt med dens første parent
(`scripts/quality/pr-merge-files.mjs`, videregivet med `--e2e-surface-from`). De andre flag læser
`base.sha..head.sha`, og på en PR, der er bagefter sin base, oplister den diff også, omvendt, det,
basen ændrede siden forgreningspunktet (#21344, 103 commits bagefter: 333 filer mod 8). Når
merge commit-listen ikke kan læses, er `e2eSurface` `true`. Overfladen:

- interfacet: ændringsdomænet `ui` (`src/app/(dashboard)/**` og
  `src/shared/components/**`), resten af `src/app/**` uden `src/app/api/**` og uden
  route handlers (siderne uden for dashboardet, layouts, `globals.css`, fejlsiderne) og det
  medfølgende kit `packages/ui-kit/**`, i hvert tilfælde uden deres tests og
  dokumenter;
- indgangene, som hver side går igennem: `src/proxy.ts` og `src/server/authz/**` (authz-
  pipelinen afgør adgang til hver side, inklusive vejen til `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (en opgradering af `next`, `react` eller
  `@playwright/test` ændrer appen eller testpakkens egen runner), `src/i18n/request.ts` og
  `src/i18n/routeNamespaces.generated.json`, uden deres tests og dokumenter;
- selve pakkens filer: `tests/e2e/**` uden `*.test.*`-filerne dér (`ecosystem`,
  `protocol-clients` og `system-failover` hører til andre jobs; Playwrights `testMatch` er
  `**/*.spec.ts`, så det, der tæller, er specs og modulerne ved siden af dem, som de importerer),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` og `scripts/dev/run-next-playwright.mjs` (serveren,
  som Playwright starter).

Udeladt med vilje, så en sådan PR stadig opfylder E2E-specifikationerne først i omni-queue-batchen:

- `package.json` alene: dets scripts ændres ofte og ændrer ikke appen (en dependency-opgradering
  ændrer også `package-lock.json`, som tæller);
- `public/**`: statiske filer, som serveren leverer, som de er;
- `src/i18n/messages/**`: en catalog-only-diff er ikke kode, så det build, E2E-jobbet har brug
  for, kører ikke for den, og oversættelsesbølgen hører til i releasen;
- delte hooks og stores uden for disse stier: ingen sti-præfiks afgrænser dem uden en importgraf;
- backend-kode: `src/app/api/**` og alle Next route handlers
  (`route.ts`, `.tsx`, `.js`, `.mjs`) andre steder under `src/app/**`, såsom `src/app/a2a/route.ts`
  og `src/app/healthz/route.ts`. En handler under `src/app/(dashboard)/**` forbliver i
  `ui`-domænet.

PR'er, der skal have de ni shards før `Gate / CI` på grund af denne betingelse, ud over feature-PR'er på
overfladen:

- release-PR'en til `main`, når den forlader draft: dens merge commit indeholder hele cyklussen;
- sync-back-PR'erne (`main` ind i den næste `release/vX.Y.Z`), hvis merge bringer en interface-
  fil eller en af posterne ovenfor med sig;
- robot-PR'en fra `chore/derived-refresh`, når den ændrer `config/quality/e2e-timings.json`.

Hver JSON-kvittering identificerer den checkede SHA, workflow-kørslen og forsøget.
CLI'en afviser et mismatch mellem checkout-/hændelses-SHA. Workflow-tests binder politikmedlemskab
til afgørelsesjobbets `needs`-liste, så en ny eller fjernet lane ikke lydløst kan forsvinde.
Kvitteringerne dækker deres egen workflow, ikke publicering, deployment eller internt i
en eksisterende rådgivende scanner. Aktivering af begge checknavne i brancheregler er en
separat administrativ ændring; tilføjelse af disse jobs beskytter ikke i sig selv en branch.

### Merge queue

> **2026-11-19: Mergify-mergekøen er udfaset** (ejerens beslutning). `.mergify.yml` definerer
> ikke længere en kø og afviser Mergify-kommandoerne, der merger eller omskriver en pull request.
> Release-PR'er merges manuelt under repository-regelsættet "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`), indtil omni-queue kører i live-tilstand, og derefter
> via omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Workflow-håndteringen af Mergify-kladder,
> der er beskrevet nedenfor, findes stadig i `ci.yml` og `quality.yml`, men der åbnes ikke længere
> nogen Mergify-kladde.

Labelen `queue` sender en PR til Mergify-køen (`.mergify.yml`). Mergify åbner en kladde-PR på en
`mergify/merge-queue/`-gren, CI kører hele udvælgelsen dér, og den oprindelige PR merges,
når `Gate / CI`, `Gate / Quality` og `Merge integrity (changelog + generated skills)` består.

Efter en dequeue sættes PR'en ikke altid i kø igen ved et push. Kommentér `@mergifyio queue` på den.

### Redigering af PR-titel/-brødtekst og ændring af mål

`ci.yml`, `quality.yml` og `api-route-typecheck.yml` lytter efter hændelsen `edited` på
`pull_request`, som GitHub sender for to forskellige ting:

- **En baseændring** (en ændring af mål, som ved hver release-frysning). Hændelsen indeholder
  `changes.base`. Kørslen validerer head på den nye base præcis som en `synchronize` i den
  delte samtidighedsgruppe, så den annullerer den forældede kørsel på den gamle base.
- **En redigering af titel eller brødtekst** (`changes.title` eller `changes.body`, ingen
  `changes.base`). Bots foretager flere pr. pull request: Mergify skriver sit køresumé i sine
  kladder, CodeRabbit sit resumé, og Blacksmith-appen sin footer. En sådan kørsel får sin egen
  samtidighedsgruppe (`-metadata-edit-<run_id>`), så den ikke kan annullere den rigtige kørsel
  på samme head, og alle jobs springes over, inklusive `Merge integrity`. Kørslen afsluttes med
  status `skipped`.

En `edited`-hændelse, der ikke angiver nogen af ændringerne, kører alt.

Et sprunget job navngives med dets ikke-evaluerede `name:`-udtryk, så hvert job, hvis check en
forbruger læser efter navn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), har et udtryksbaseret navn. Det sprungne job i en
redigeringskørsel får derfor aldrig det krævede navn, og den rigtige kørsels check forbliver den
nyeste med dette navn for grenen, branch-reglerne, Mergify og omni-queue. Et sprunget check med
det krævede navn ville blive læst som bestået af branch-reglerne og som fejlet af Mergify, hvilket
tog #18961 ud af køen én gang (2026-11-04). omni-queue lader ikke en kørsel, der afsluttede med
status `skipped`, afløse de rigtige kørsler på den pågældende head
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Kontrakten er fastlåst af `tests/unit/ci-mergify-candidate.test.mjs` og
`tests/unit/merge-queue/workflows.test.mjs`.

### Bevaret dokumentation i acceptance-reduceren

`scripts/quality/validate-release-acceptance.mjs` reducerer en leveret plan og dens manifestfiler;
den fastslår ikke, at planen dækker den komplette release-pipeline. Dens rapporter angiver
udtrykkeligt `releaseAcceptance: false`, selv når planen er `VERIFIED`. Workflowet
`release-acceptance.yml` bruger stadig skyggefixtures, ikke ægte build-, package-, boot- eller
promotion-kvitteringer.

CLI'en kræver `--evidence-root` for at verificere bevaret dokumentation. Filer løses som
`<evidence-root>/<artifact_id>/<member>` og hashes med SHA-256. En PASS-post uden dokumentation,
en manglende eller ændret fil, en usikker sti eller et symlink forhindrer verificering. Manglende
filer svarer ikke til tomme, vellykkede logfiler. Eksisterende SHA-/run-/attempt-kontroller forbliver
uafhængige: Matchende bytes kan ikke redde en forældet kvittering. Filintegritet er ikke bevis på
ægthed af eksekveringen eller artifact-promotion.

### Inventar over statiske scanninger

Det versionsstyrede npm-alias-inventar og medlemskabet af den statiske scanning findes i
`config/quality/gate-manifest.json`. Kør `npm run check:gate-manifest` for at validere scriptnavne
og nøjagtige kommandoer mod `package.json`; tilføjelser, fjernelser og kommandoafvigelser får både
den lokale hook og ændringsklassifikationsjobs i CI til at fejle. Et alias er ikke et workflow-job,
en matrixinstans eller en testcase: Disse antal må ikke fremstilles som indbyrdes udskiftelige.

Brug `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list`
for at inspicere de valgte aliaser uden at køre dem. Runneren kalder npm-entrypointet, så dets
runtime (herunder Bun, hvor det er konfigureret) bevares. Manifestet registrerer aliaser uden for
disse profiler som separat kaldte, og vedligeholdelseskommandoer er forbudt i skrivebeskyttede
scanningsprofiler.

Disse profiler dækker kun den statiske scanning. De certificerer ikke produkttests, dækning,
pakning, eksterne kontroller eller en kandidats fulde release-acceptance. Workflow-adgang bruger
den tilknyttede `config/quality/admission-policy.json` og `scripts/quality/admission-verdict.mjs`.
Release-observatørprofiler forbliver separate; inspicér deres relevante kontroller og kvitteringer
uafhængigt. Den fulde observatørs statiske kommandoer er erklæret i
`config/quality/release-green-static-profile.json`, herunder `audit:deps`, mutation-testudvælgelse
og oversættelseskontroller. Loaderen validerer npm-kommandoer mod package.json og modellerede
CI-/Quality-deklarationer; den afviser afvigelser i stedet for at udføre shell-tokens som argumenter.
Påkrævet SKIP-/INCOMPLETE-output fra scanneren kan ikke etablere PASS. Profilen registrerer sine
eksterne udelukkelser og erstatter ikke hosted coverage, testmatricer, package- eller
deployment-dokumentation. Prosa-inventaret nedenfor er en reference, ikke et bevis på, at en gate
faktisk blev kørt.

Scripts findes under `scripts/check/` (policy-gates) og `scripts/quality/` (ratchet-motor).
CI's kilde til sandheden er `.github/workflows/ci.yml`.

### Hurtigspor for release-PR'er (`quality.yml`)

`.github/workflows/quality.yml` supplerer CI på main/release-PR'er, pushes til `main`,
dispatch- og merge-grupper. PR'er bruger sti-filtrerede hurtige tjek. Den permanent
deaktiverede duplikerede build blev fjernet; de egentlige build-, pakke- og
opstartstjek forbliver i CI.
Enhedstestsuiten og vitest kører kun i CI (`Unit Tests (N/16)` og `Vitest`).

| Job                                              | Omfang                                                                                                                         | Blokerende          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `Docs Gates (fast-path)`                         | Docs-/kode-PR'er; API-dokumentationsreferencer og docs-all                                                                     | Ja                  |
| `Fast Quality Gates`                             | Kode-PR'er; de statiske tjek, som ingen ci.yml-job kører, ratchets for ny kode, TS7-ratchet, glemte søskendetests (vejledende) | Ja                  |
| `Impacted unit tests (TIA shadow)`               | Kode-PR'er; de enhedstests, som ændringen påvirker, som evidens for #8084 (uden for `Gate / Quality`)                          | Nej                 |
| `Merge integrity (changelog + generated skills)` | Ikke-kladde-PR'er; changelog og synkronisering af genererede skills                                                            | Ja, inklusive forks |

#### Rapport over glemte søskendetests

`npm run check:forgotten-sibling-tests` kører som et vejledende trin i `Fast Quality Gates` og genbruger
importresolveren bag testpåvirkningskortet.
For hvert ændret produktionsmodul rapporterer den deterministiske
`changed module/symbol -> static consumer -> candidate sibling test`-kæder, når kandidat-
testen mangler i pull request-diffet. Markdown-opsummeringen og JSON-resultatet bevares som
workflow-artefakten `forgotten-sibling-tests` til kalibrering, før en eventuel blokerende udrulning.

Barrel-re-eksporter og dynamiske imports er kun opløsningsdiagnostik; de opretter aldrig en
blokerende fundering. Gennemgåede undtagelser findes i
`config/quality/forgotten-sibling-allowlist.json`. Hver post skal angive forbrugeren og kandidat-
testen, give en specifik begrundelse og linke til en GitHub-issue eller pull request. Forkert
formaterede poster fejler lukket. Undtagelser kan ikke undertrykke en slettet kandidat-
test eller et diff, der tilføjer `.skip`/`.todo`;
svækkelse af assertions og anden maskering håndteres fortsat af den uafhængigt blokerende
`check:test-masking`-gate.

### Job: `lint`

Kører ved kodeændringer i godkendte PR'er til `main` eller `release/**`. Blokerer merge ved fejl.

| Script (`npm run ...`)            | Validerer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Blokerende                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js-versionen ligger inden for det understøttede interval                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:cycles`                    | Cirkulære importer på tværs af hele `src/` + `open-sse/` (AST-baseret, tsconfig `paths` løst). Den almindelige kørsel afsluttes med status 1, når der findes en cyklus (fail-closed siden #15281), og viser SCC'erne. `check:cycles:ratchet` (det, CI kører) blokerer, når antallet overstiger loftet for `metrics.cycles` i `quality-baseline.json` — aktuelt 14, `direction: down`, så det kun kan falde (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja (ratchet)                               |
| `check:boundary`                  | Kobling fra `open-sse → src`: entydige fil-til-fil-importer fra motoren til appen (`scripts/quality/measure-boundary.mjs`; kantlisten er backloggen for afhjælpning af v4-kerne-/modulopdelingen). Den almindelige kørsel viser en vejledende rapport (det samme som `quality:boundary`). `check:boundary:ratchet` (det, CI kører, også i `quality.yml`-løkken med ratchet for hurtige gates) blokerer, når antallet overstiger loftet for `metrics.boundaryOpenSseToSrc` i `quality-baseline.json` — initialiseret med den målte værdi 771, `direction: down`; `--update` sænker det kun; basisrelativt på PR'er (`--base-ref`, se nedenfor)                                                                                                                                                                                                                                                                                                                                                                                                        | Ja (ratchet)                               |
| `check:route-validation:t06`      | Zod-skemaer findes på alle ruter (politik for niveau 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:any-budget:t11`            | Antallet af `@ts-expect-error // any` overskrider ikke budgettet (Tier 11-katraka)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:provider-consistency`      | Hver provider i `providers.ts` har en tilsvarende post i `providerRegistry.ts` (og omvendt, inden for allowlisten)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:model-lifecycle`           | De tre manuelt vedligeholdte routingtabeller forbliver konsistente med det indtjekkede lifecycle-snapshot (#11503): `FITNESS_TABLE` (`taskFitness.ts`) scorer ikke et udfaset id, som `REGISTRY` kan route; alle `BUILT_IN_ALIASES`-mål findes i `REGISTRY` og mangler i snapshot'et over udfasede id'er; alle udfasede id'er, der stadig findes i `REGISTRY`, videresendes eller er angivet i `allowedRetiredInCatalog`; og ingen kilde eller mål i `DEFAULT_DEGRADATION_MAP` er markeret som udfaset i det snapshot. Dette beviser ikke, at en model aktuelt leveres af en aktiv upstream. Offline — sammenligner med `config/quality/model-lifecycle.json`, som opdateres manuelt med `npm run quality:refresh-model-lifecycle` (netværk; ikke forbundet til CI). `allowedRetiredInCatalog` er en nedbringelsesratchet: tilføj kun en post sammen med en tracking-issue.                                                                                                                                                                          | Ja                                         |
| `check:fetch-targets`             | Alle `fetch("/api/...")` i klientsidens `src/` løses til en reel `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:deps`                      | Alle afhængigheder, der kan installeres med `npm install`, på tværs af alle `package.json`-filer i repositoriet findes i `dependency-allowlist.json`; nye ikke-fastlåste eller slopsquattede pakker markeres                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `audit:deps`                      | npm audit af alle fem uafhængige lockfiler (rod, Electron, OpenCode-plugins v1/v2 og provider). Høje og kritiske advisories blokerer en pull request, der ændrer en `package.json` eller `package-lock.json` for disse rødder, samt alle kørsler, der ikke er PR'er (den natlige Release-Green åbner base-red); andre pull requests modtager en advarsel. Gennemgåede undtagelser med udløb i `config/quality/dependency-audit-exceptions.json` (delt med `check:vuln-ratchet`) kan dække angivne, ikke-kritiske advisories for en pakke, der kun bruges under udvikling; se "Undtagelser for afhængighedsadvisories" nedenfor. Manglende eller mislykkede audits er INCOMPLETE og blokerer. Lock-hashes og rapporter pr. scope bevares.                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `check:lockfile`                  | Integriteten af `package-lock.json` — https-register, integritetshashes, ingen værtsoverskrivninger                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:licenses`                  | SPDX-licensliste over tilladte licenser for produktionsafhængigheder                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:tracked-artifacts`         | Ingen buildartefakter / committede `node_modules`-symbolske links (kører også i husky pre-commit; pre-push er med vilje begrænset — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:ai-attribution`            | Ingen AI-/bot-`Co-Authored-By`-footer eller AI-genereringsfooter i PR-commits, titel eller brødtekst — Hård regel #16 (i `quality.yml`-loopet for hurtige gates for PR→`release/**` — læser eventnyttelasten, gør ingenting uden for PR'er — og et PR-eksklusivt trin i `ci.yml`-lint for PR→`main`; også husky-`commit-msg`-hooket; menneskelige medforfattere er tilladt; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:vitest-exclusions`         | Hver Vitest-eksklusion angiver en tracking-issue og findes i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:file-size`                 | Kildefiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) holder sig inden for `cap`, og testfiler (`*.test.ts(x)`) inden for `testCap`; filer, der er fastfrosset i `file-size-baseline.json` (`frozen` / `testFrozen`), må ikke vokse ud over deres registrerede størrelse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:error-helper`              | Fejlsvar i executorer/handlere bruger `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:migration-numbering`       | Navne på migrationsfiler: Den gamle serie `001`–`241` er fastfrosset, og nye filer er `YYYYMMDDHHMMSS_<description>.sql`. Målt mod PR-basisen afviser den en fjernet migration, en omdøbt migration uden en kompatibilitetsindgang samt en migration, der er ude af rækkefølge eller redigeret, så det endelige skema ikke kommuterer. Kører også i husky pre-commit-hooken, når committet indeholder en fil under `src/lib/db/migrations/` (kun navne, dubletter og den fastfrosne serie; sammenligningen med basen forbliver i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | Ingen bogstavelige OAuth `client_id`/`client_secret`- eller Firebase Web-nøgler uden for `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:db-rules`                  | Ingen rå SQL uden for modulerne i `src/lib/db/`; ingen barrel-imports fra `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:known-symbols`             | Provider-executorer, routingstrategier og oversættere, der er registreret i deres dispatch-tabeller, stemmer overens med filerne på disken — ingen forældreløse eller ikke-erklærede symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:route-guard-membership`    | Hver route, der starter en underproces, klassificeres af `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:test-discovery`            | Alle `*.test.ts`- / `*.spec.ts`-filer i repoet indsamles af mindst én testrunner (ratchet: forældreløs-listen i `test-discovery-baseline.json` kan kun blive kortere)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test`-fil under `tests/unit` registrerer en test, rammer en top-level `await` og registrerer derefter flere (#18045; ratchet: `test-tla-order-allowlist.json` kan kun blive kortere)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `check:agent-skills-sync`         | Genererede agent-skills-artefakter stemmer overens med deres kild katalog (ingen afvigelser). Release-tilstand kontrollerer alle skills; en feature-PR (`pr`-tilstand) kontrollerer kun de skills, hvis genererede tekst den redigerer — se [Genererede filer og afledte baselines](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:provider-asset-provenance` | Provider-logoer/-aktiver har en registreret oprindelsespost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `lint:json`                       | JSON-konfigurationsfiler kan parses og overholder repoets lint-regler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `typecheck:core`                  | TypeScript-kompilering uden fejl (kun vejledende advarsler)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `typecheck:noimplicit:core`       | Streng `noImplicitAny` — fremadskuende; mange eksisterende kaldesteder mangler stadig annoteringer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **Vejledende** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` afgrænset til `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s kuraterede allowlist med 27 filer omfatter ingen dashboard-TSX-filer, og `next build` typekontrollerer dem heller aldrig (`next.config.mjs` angiver `ignoreBuildErrors: true`), så regressioner med forældreløse identifikatorer dér (#6625/#6909) var usynlige for CI. Sammenligner med en fastfrosset baseline for antal pr. fil og TypeScript-kode (`config/quality/dashboard-typecheck-baseline.json`, samme mønster med håndhævelse af forældelse som `check:known-symbols`) — kun NYE fejl ud over antallet i baselinen får gaten til at fejle; reducer antallet med `--update`, når en eksisterende fejl er rettet.                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:build-typecheck`           | Typekontrol af hele appen i produktion over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), som overfladen dækket af `typecheck:core`'s allowlist med 27 filer og dashboard-gaten ikke omfatter. Sammenligner med `config/quality/build-typecheck-baseline.json`; et nyt eller forhøjet antal pr. (fil, kode) får kontrollen til at fejle, mens et lavere antal beder dig om at reducere baselinen. `--update` afvises, når kørslen indeholder et nyt eller forhøjet par, medmindre `--force-regressions` er angivet, og afvises også for en fil, der netop er blevet tavs, medmindre `--force-nocheck` er angivet, så det at udvide baselinen for at få en grøn kørsel og det at give en permanent undertrykkelse er to separate bevidste handlinger. En bar `--force` afvises. Scanner også build-omfanget efter `@ts-nocheck` i forhold til `config/quality/ts-nocheck-baseline.json`, fordi en fil, der bruger det, slet ikke rapporterer diagnostik og ellers ville være usynlig for alle gates. | Ja                                         |

#### To typekontrolprogrammer giver forskellige svar

`typecheck:core` og `check:build-typecheck` kompilerer forskellige programmer med forskellige
indstillinger, og den samme fil kan være fejlfri i det ene og fuld af fejl i det andet.

`tsconfig.build.json` angiver `"strict": false`, så `noImplicitAny` er deaktiveret. Core-
konfigurationen kompilerer en kurateret allowlist med 27 filer med strengere indstillinger og
følger hver fils importgraf, så filer, der aldrig optræder i build-programmet, stadig
kontrolleres dér.

Konsekvensen er vigtig, når det skal vurderes, om en fil er typekontrolleret: **nul diagnostik
under `check:build-typecheck` betyder ikke nul fejl**. Da `@ts-nocheck` blev fjernet fra 26
filer, viste 23 af dem sig at være fejlfri i build-programmet; seksten af disse viste omkring
120 implicitte `any`-fejl i det strenge program. Kontrollér begge, før en fil erklæres fejlfri.

### Job: `quality-gate`

Kører efter `lint` (det læser lint-jobbets ESLint-rapport), parallelt med enhedstest-shardene og
`test-coverage`: det venter ikke på coverage. Blokerer merge ved fejl.

| Script                       | Validerer                                                                                                                                                                       | Blokerende                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Udsender `quality-metrics.json` (ESLint-advarsels-/fejloptællinger fra lint-jobbets rapport, OpenAPI- og i18n-UI-dækning; ingen dækningsrapport i dette job)                    | Ja (opstrøms for ratchet) |
| `quality:ratchet`            | Hver metrik i `quality-baseline.json` undtagen `coverage.*` er ikke forringet (`--allow-missing --except coverage.`; ESLint-advarsler ≤ baseline)                               | Ja                        |
| `check:duplication`          | Kodeduplikering (jscpd@4) overstiger ikke baseline i `quality-baseline.json`                                                                                                    | Ja                        |
| `check:complexity`           | Cyklomatisk kompleksitet på filniveau overstiger ikke grænsen (core ESLint `complexity` + `max-lines-per-function`)                                                             | Ja                        |
| `check:cognitive-complexity` | Ratchet for kognitiv kompleksitet (`eslint-plugin-sonarjs`) — separat ESLint-kørsel; CI kører begge samlet som det enkelte trin `check:complexity-ratchets`                     | Ja                        |
| `check:dead-code`            | Ratchet for ubrugte eksporter/filer (knip) forringes ikke i forhold til baseline                                                                                                | Ja                        |
| `check:compression-budget`   | Budget for komprimeringsbenchmark — besparelsesgulve for tokens pr. motor må ikke forringes                                                                                     | Ja                        |
| `check:type-coverage`        | Ratchet for procentuel typeangivelse (`type-coverage`) forringes ikke; dækker i vid udstrækning `typecheck:noimplicit:core`                                                     | Ja                        |
| `check:codeql-ratchet`       | Antallet af åbne CodeQL-advarsler forringes ikke (læses via `gh api`; springes elegant over uden token) — opdateringsfrekvens og manuel udløsning: se "CodeQL-ratchet" nedenfor | Ja                        |
| `check:type-scale-ratchet`   | Kit-typeskala: størrelser under 12 px og `font-bold` i `src/` reduceres kun (`typeScaleSubFloorSizes`, `typeScaleFontBold`); også i pre-commit-hooken                           | Ja                        |

#### Dækningsratchet kører i `test-coverage`

Metrikkerne `coverage.*` i `quality-baseline.json` evalueres ikke i `quality-gate`. Jobbet
`test-coverage` ("Dækning") evaluerer dem selv, umiddelbart efter trinnet, der bygger den samlede
rapport (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` beholder de metrikker, hvis navn begynder med præfikset, mens `--except <prefix>`
  beholder alle andre metrikker (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.`
  læser indsamleren kun dækningsoversigten og intet andet: ingen ESLint-gennemgang og ingen lint-
  artefakt, så `test-coverage` ikke afhænger af `lint`.
- Kørselen i `test-coverage` er streng: den har ingen `--allow-missing`, så en `coverage.*`-metrik fra
  baselinen, som rapporten ikke indeholder, får jobbet til at fejle. Et filter, der ikke vælger nogen
  baseline-metrik (en slåfejl i præfikset), afsluttes med 2 i stedet for at bestå med nul metrikker.
- Hver metrik i baselinen evalueres af præcis ét af de to job;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` læser baselinen og `ci.yml` og
  fejler, når de to udsnit overlapper eller udelader en metrik.

Hvorfor opdelingen: `quality-gate` plejede at vente på `test-coverage` kun for at læse
dækningsoversigten, hvilket placerede hele jobbet sidst i CI's kritiske sti, og dets `--allow-missing`
forvandlede en manglende dækningsrapport til en sprunget dækningsratchet. De deterministiske ratchets
kører nu uanset, hvad der sker i unit-shards eller i dækningsjobbet. En dækningsforringelse får jobbet
`test-coverage` ("Dækning") til at fejle, ikke længere "Kvalitetsratchet".

#### Unit-dækning: samlet pr. shard

Hver `test-unit`-shard sammenlægger sin egen rå V8-dækning, og `test-coverage` sammenlægger de 16
resultater i den rapport, der træffer afgørelsen. Ved enhver hændelse (en pull request, et push, en
omni-queue-kandidat, `merge_group`, en dispatch):

- hver shard kører pakken med rå V8-dækning, forsegler den (`prepare-v8-coverage.mjs pack`),
  sammenlægger det forseglede artefakt i én delvis samlet mængde (`prepare-v8-coverage.mjs merge-shard`,
  med den godkendelse, verifikation og sammenlægning, som `prepare` bruger) og uploader den som
  `coverage-partial-<attempt>-<shard>`. Den delvise mængde indeholder det forseglede rå manifest, den
  blev sammenlagt fra (`pack-manifest.json`, byte for byte). En vellykket shard uploader ikke andet;
  en mislykket shard uploader stadig sine rå filer som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vælger producenten af hver shard med `select-v8-coverage.mjs <receipt> 16
partial` (den seneste kørsel af sharden, vellykket, med pakke-, sammenlægnings- og uploadtrin
  gennemført: reglen, som de rå artefakter fulgte, under sin egen kvitteringspolitik
  `v8-shard-partial-provenance-v1`), downloader de 16 delvise mængder efter artefakt-id, sammenlægger
  dem (`prepare-v8-coverage.mjs combine`) og gengiver c8-rapporten med tærsklerne og
  dækningsratchetten ovenfor.

Den fejler lukket. `combine` stopper jobbet, før c8 kører, når en partial mangler, er fra et andet
forsøg, en anden kørsel eller kandidat, er ændret (dens pakkede eller rå hash), er et råt artefakt
under en partials navn, ikke er en af dem, som kvitteringen valgte, blev flettet under en anden
checkout-rod end de øvrige, eller angiver rå input, bytes eller kandidatkilder, der ikke er dem i
det forseglede manifest, den indeholder. `prepare` og `merge-shard` afviser en partial under navnet
på et råt artefakt, og hver forventet shard skal medbringe instrumenteret dækning. Kontrolllen mod
det forseglede manifest er deklarativ: den beviser, at partialen og det manifest, den indeholder,
stemmer overens, ikke at partialen blev flettet fra de rå filer, så en partial, der er forfalsket og
forseglet igen med et matchende manifest, består, ligesom et forfalsket råt artefakt gjorde før.
`tests/unit/build/v8-shard-partials.test.mjs` og
`tests/unit/build/v8-partial-selection.test.mjs` fastlåser afvisningerne;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fastlåser arbejdsgangen og kører dens trin fra ende
til anden.

Målt på de faktiske kørsler (46251359087 og 46277472990): En partial fylder 25–29 MB, hvor shardens
rå artefakt fyldte 2,6–2,8 GB. En shard kører 40–70 s længere: `merge-shard` tager
55–90 s, og den rå upload, den erstattede, tog 15–26 s. Den langsomste shard, målt med flettet
inkluderet, tog 27,8 minutter, cirka 7 under `test-unit`-grænsen på 35 (ved hver hændelse).
Fletningstrinnet har to grænser, så en fastlåst fletning fejler trinnet, og sharden stadig beholder
sine rå filer: kommandoen kører under `timeout --kill-after=30s 300` i jobbets shell, og trinnets
`timeout-minutes` på 6 minutter forbliver runner-agentens sikkerhedsnet. Agentens grænse alene blev
ikke udløst, da shard 3 for kandidat b156 hang (job 142010779551, annulleret ved jobgrænsen 30
minutter senere). Dens heap er 2048 MB pr. V8-isolat: hovedtråden og op til 4
verifikationstråde holder sig inden for runnerens 16 GB, hvor 8192 MB hver tillod 40 GB. Tiden
vindes tilbage i `test-coverage`: Den downloader ikke længere de rå artefakter
(126–259 s; 211 MB partials i stedet for 21,8 GB), frigiver ikke længere runnerens diskplads først
(52–147 s; en hostet runner havde 87 GB fri, før trinnet kørte), og kører ikke længere den rå
fletning, som fik Merge + report + gate til at tage 711–764 s; `combine` tog 26–29 s.

**Én ændring i tallene.** Fletningen pr. shard stemmer overens med den fulde fletning af hvert råt
input for eksekveringstællingen ved hver offset i hver funktion (87.079 funktioner sammenlignet i
den kørsel, ingen med en anden tælling), og det samme gælder statements, linjer og funktioner, som
var identiske. Den stemmer ikke overens med, hvordan tilstødende intervaller indlejres:
Flettebiblioteket sammenføjer tilstødende intervaller med samme tælling ved hvert trin, så
indlejringen afhænger af den rækkefølge, hvori samples mødes, og c8 tæller én gren pr. interval.
I den kørsel talte fletningen pr. shard 1.360 flere dækkede grene og 1.359 flere grene i alt:
84.86% blev til 84.93% (+0.07 point). Det er en engangsforskydning af metoden, ikke støj:
Omarrangering af de samme input i den fulde fletning ændrede dens grenantal med højst 5 ud af
10.838 i et udsnit på 159 rå filer. Dækningsratcheten flytter sig ikke på grund af dette:
`coverage.branches` (baseline 65.08, retning op) fejler kun ved et fald, og
`--require-tighten` er vejledende, mens `_policy.requireTighten` er `false`
(hastighedsfasen). Baselinen måles igen af releasen, aldrig af denne ændring.

**Sådan blev skiftet besluttet.** Indtil skiftet kørte fletningen pr. shard i skyggetilstand på
pull requests, ved siden af den fulde fletning, og `scripts/ci/compare-v8-coverage-shadow.mjs`
sammenlignede de to (artefakt `coverage-shadow-compare`, opbevaret i 14 dage). Dens `acceptable`
krævede også, at grenantallene holdt sig inden for den målte rækkefølgestøj (0,05% af referencen),
hvilket forskellen i indlejring ovenfor overskrider pr. konstruktion, så kriteriet for skiftet er
`equivalent`: de samme input, scripts, funktioner og source maps, den samme tælling ved hver offset
samt identiske statements, linjer og funktioner. Den fulde fletning
(`prepare`, som `select-v8-coverage.mjs` stadig leverer, når ingen type er angivet) og
sammenligningen bliver til lokal brug: Flet de samme forseglede rå artefakter på begge måder, og
sammenlign.

**Kendt begrænsning.** En partial indeholder ingen evidens for transformering, så `combine` kan ikke
projicere én shards layout af en kilde over på en anden: Den afviser på forhånd partials, der er
flettet under forskellige checkout-rødder (`partial-checkout-roots-differ`). Hostede runners
checker ud under én sti, så shards dér adskiller sig aldrig. Repository-variablen, der sender en
pull requests test-shards til de selvhostede slots (deaktiveret siden 2026-10-28), kører dem under
forskellige stier: Hvis den aktiveres, fejler Coverage-jobbet for hver sådan pull request med denne
afvisning, indtil partials indeholder denne evidens (`docs/ops/RUNNER_BOX.md`).

Ét tilfælde er kendt for at ændre eksekveringstællinger: en funktion-level sample (uden
blokdetaljer), der indeholder en tælling. V8 rapporterer kun funktioner uden blokdetaljer, når de
aldrig blev kørt, og ingen med en tælling optrådte i 171 tusind faktiske funktionssamples; den
inkrementelle fletning ville beholde tællingen fra de første to sådanne samples, så resultatet ville
afhænge af, hvilke samples der mødes først.

### Job: `quality-extended`

Blandet job uden `continue-on-error` på jobniveau: Et trin, der sender `--ratchet`, får jobbet til
at fejle ved en målt regression i forhold til `quality-baseline.json`. Kun `check:circular-deps`
og scannerens installationstrin er vejledende (trin-niveauet `continue-on-error: true`). De
eksterne scannere installeres via `gh release download`; `check:secrets` springer selv over (exit
0), når gitleaks mangler, mens `check:vuln-ratchet`, `check:workflows` og
`check:openapi-breaking` fejler lukket, når deres måling mangler.

| Script                   | Validerer                                                                                                                                                                                                           | Blokerende                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:circular-deps`    | Ingen cirkulære afhængigheder (dpdm)                                                                                                                                                                                | **Vejledende**                                |
| `check:bundle-size`      | Bundle-størrelsen overskrider ikke grænsen; en størrelse, der ikke kan måles, medfører også fejl                                                                                                                    | **Blokerende med --ratchet**                  |
| `check:secrets`          | Scanning efter hemmeligheder (gitleaks) — springes over, hvis den binære fil mangler                                                                                                                                | **Blokerende med --ratchet**                  |
| `check:vuln-ratchet`     | Afhængighedssårbarheder (osv-scanner) forværres ikke — `--ratchet` fejler som INCOMPLETE (afslutningskode 2), hvis der ikke er foretaget måling                                                                     | **Blokerende med --ratchet**                  |
| `check:workflows`        | Workflow-lint (actionlint + zizmor); manglende eller defekte scannere, ugyldige rapporter eller manglende ratchet-baseline fejler som INCOMPLETE. Gyldige fund følger den valgte strikse/vejledende/ratchet-politik | Kørsel påkrævet; zizmor ratchet blokerer i CI |
| `check:openapi-breaking` | Offentlig API-kontrakt mod fastlåste event-commits (PR-merge-base, push før, merge-group-base; planlagt/manuel checkout af den første forælder); påkrævet måling fejler lukket                                      | **Blokerende med --ratchet**                  |

### Job: `docs-sync-strict`

Kører for dokumentations- eller kodeændringer i godkendte PR'er til `main` eller `release/**`. Blokerer mergning ved fejl.
Jobbet `docs-gates` i `quality.yml` kører også `check:docs-all` for disse ændringer.

| Script                         | Validerer                                                                                                                                                           | Blokerende               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check:docs-all`               | Meta-gate, der kører de 6 under-gates nedenfor sekventielt                                                                                                          | Ja                       |
| ↳ `check:docs-sync`            | Konsistens mellem CHANGELOG og OpenAPI-versionen, strikse `llm.txt`-spejle, når PR'en redigerer roden, samt fulde spejlkontroller i release-tilstand                | Ja                       |
| ↳ `check:docs-counts`          | Antal i prosaen (antal udbydere, antal migreringer osv.). To tilstande: `pr` på feature-PR'er, `release` andre steder — se "Afledte værdier" nedenfor               | Ja                       |
| ↳ `check:env-doc-sync`         | Hver miljøvariabel i `.env.example` er dokumenteret i en dokumentationstabel og omvendt                                                                             | Ja                       |
| ↳ `check:deprecated-versions`  | Marker versioner, der udtrykkeligt tilskrives OmniRoute (3.6.x og tidligere). Ignorerer datoer.                                                                     | Kun med `--strict`       |
| ↳ `check:doc-links`            | Interne markdown-links i dokumentationen peger på eksisterende filer (`[text]`/`(path)`-format)                                                                     | Ja                       |
| ↳ `check:fabricated-docs`      | Routes, miljøvariabler, CLI-kommandoer, hook-navne og filstier, der citeres i dokumentationen, findes i kodebasen. Hård gate via `--strict`; soft-fail uden flaget. | Ja (via `--strict` i CI) |
| `check:cli-i18n`               | CLI-`t()`-nøgler findes i `bin/cli/locales/en.json` (begge tilstande); paritet mellem pt-BR / zh-CN / zh-TW og `en.json` kun i release-tilstand                     | Ja                       |
| `check:openapi-coverage`       | OpenAPI-specifikationen dækker mindst et ratchet-fastsat minimum af reelle routes                                                                                   | Ja                       |
| `check:openapi-security-tiers` | Sikkerhedsniveau-annoteringer i `openapi.yaml` er konsistente med klassifikationerne i `routeGuard.ts`                                                              | **Vejledende**           |
| `check:openapi-routes`         | Hver sti i `openapi.yaml` peger på en reel `route.ts` (beskyttelse mod hallucinationer)                                                                             | Ja                       |
| `check:docs-symbols`           | Hver `/api/...`-reference i `docs/**/*.md` peger på en reel `route.ts` (beskyttelse mod hallucinationer)                                                            | Ja                       |
| `i18n translation drift`       | Spejle i `docs/i18n/**` sammenholdt med `.i18n-state.json` — vejledende på PR'er (spejlene opdateres af oversættelsesbølgen), striks ved push og natligt            | **Vejledende** på PR'er  |

#### Oversættelsesspejle er afledte filer (PR-tilstand kontra release-tilstand)

Oversættelsesbølgen (`docs/i18n-*` / `chore/i18n-*`, inklusive den planlagte
`i18n-mirror-refresh.yml`) og release-opdateringen omskriver oversatte spejle og `.i18n-state.json`.
Feature-PR'er, der ændrer rodens `llm.txt`, committer også dens mekaniske kopier. Spejlkontrollerne
finder deres tilstand via `scripts/check/lib/gateMode.mjs` i denne rækkefølge: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` og derefter Actions-hændelsen. Lokale kørsler bruger som standard `release`.

- `check:docs-sync` kører alle kontroller i release-tilstand. PR-tilstand kontrollerer package.json/OpenAPI
  versioner, overskrifter i rodens CHANGELOG og forældede dokumenter. En head-branch, der er erklæret
  som oversættelsesskribent i `config/quality/derived-paths/*.json`, kører begge spejlkontroller strengt.
  En PR, der redigerer `llm.txt` eller dens kopier, kører den strenge `llm.txt`-kontrol, og en PR, der
  redigerer oversatte CHANGELOG-spejle, kører den strenge CHANGELOG-kontrol. Begge dokumentjob bruger
  den første parent til Actions-PR'ens merge-commit som diff-base. Når en PR ændrer rodens `llm.txt`, skal
  du køre `node scripts/i18n/sync-llm-mirrors.mjs` og committe outputtet sammen med rodændringen. For andre
  PR'er tolererer konsistenskontrollen nedarvet `llm.txt`-afvigelse, når hvert spejl findes, bevarer sin
  `---`-separator og indeholder enten rodens brødtekst eller den brødtekst, som de fleste spejle deler.
- `check:pr-derived-paths` tillader disse mekaniske kopier sammen med en ændring af rodens `llm.txt`, når
  de committede kopier matcher copierens output fra baseversionerne, inklusive deres locale-overskrifter.
  Andre oversættelser følger de eksisterende regler for afledte familier.
- Pre-commit-hooken kører `check-docs-sync.mjs --mode=pr`, fordi en almindelig lokal kørsel som standard
  bruger release-tilstand, hvor et forældet spejl, der er nedarvet fra basen, ville blokere alle efterfølgende
  commits, indtil oversættelsesbølgen kører. Den samme regel gælder for enhver tilstandsbevidst gate, der
  køres af en Husky-hook, hvor hooken sender `--mode=pr`, og kørsler i release-tilstand leverer den strenge
  afgørelse.
- Unit-tests for spejlindhold (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release-tilstand kræver alle locales. PR-tilstand kræver kun de spejle, der er
  aktuelle i forhold til den engelske kilde ifølge `.i18n-state.json` (hash af hele filen eller den
  registrerede sektionshash for den sektion, testen fastlåser), og springer de forældede over med en
  begrundelse. Provenienskontrollerne for `target_hash` kører for alle locales i begge tilstande. Aktualitet
  gælder pr. `## `-sektion, som unit'en `run-translation.mjs` hasher; en lang sektion (gate-inventaret i
  denne fil udgør omkring halvdelen af den) betyder, at enhver redigering i den gør disse spejle forældede,
  og deres PR-tilstandsassertions springes over indtil den næste bølge. Et anker, som den engelske kilde
  ikke længere indeholder, falder tilbage til sammenligning af hele filen.
- `i18n translation drift` — rådgivende på PR'er, streng ved push, om natten og ved release-cut, så et
  forældet spejl ikke kan komme med i en release.

`scripts/i18n/sync-llm-mirrors.mjs` (også eksporteret som `syncLlmMirrors()`, med `--dry-run`)
omskriver `llm.txt`-spejlene i den PR, der ændrer deres kilde. Release-opdateringen, oversættelsesbølgen
og den planlagte `i18n-mirror-refresh.yml` kører det også. Den planlagte opdatering registrerer nedarvet
afvigelse med en dry run og synkroniserer kopierne før `check:docs-all`.

De tolv README-SVG'er under `docs/diagrams/` genereres (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` genererer dem alle igen). Hver har en unit-test, der sammenligner bytes
(`tests/unit/docs/readme-*-svg.test.ts`, jobbet `test-unit`), og som fejler, når den committede fil er
forældet i release-tilstand; i en PR afgør `check:generated-artifacts`, om en SVG, som PR'en redigerer,
er korrekt, mens basens afvigelse overlades til release-opdateringen (se [Genererede filer og afledte
baselines skrevet ved release](#generated-files-and-derived-baselines-written-at-release)) — og
`check:docs-counts` læser de kanoniske tal fra deres `<text>`-noder — hvilket er grunden til, at
konturtrinnet beholder alle konturerede strenge i filen som usynlig `<text>`. SVG-kontrollen af kanoniske
tal læser filerne i `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`):
`docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`,
`cli-terminal.svg`, `tier-cascade.svg`, samt `public/images/tier-flow-dark.svg` og
`tier-flow-light.svg`; påstandene om free-forever, katalogposter, tilbagevendende puljer og
scoringsfaktorer læser også `promise-pillars.svg`, `free-tier-budget.svg` og `strategies-grid.svg`.
De tal, som disse generatorer tegner (samlet antal udbydere, MCP-værktøjer, routingstrategier,
free-forever-udbydere, …), kommer fra facts-snapshot'et `docs/reference/derived-facts.json` via
`scripts/docs/readmeFacts.mjs`, ikke fra litteraler, så en regenerering af et diagram på enhver branch
genskaber den committede fil. `free-tier-budget.svg` tegner sine rækker fra det samme snapshot
(`code.freeTierBudget`, katalogoversigten, som facts-proben registrerer), så en ændring af
`FREE_MODEL_BUDGETS` når kortet ved den næste opdatering i stedet for at gøre CI rød.

### Afledte værdier: gate-tilstandene `pr` og `release`

En feature-PR skriver aldrig en værdi, der afhænger af basens tilstand: antal udbydere, migreringer,
MCP-værktøjer og strategier, README-SVG-tallene eller facts-snapshot'et. Ét trin genberegner dem alle,
`npm run release:refresh-derived`, som køres af release-processen og af den natlige PR til opdatering af
afledte værdier. Derfor er **basen med vilje bagefter den aktive kode mellem releases**, og en gate eller
test, der sammenlignede træet med den aktive kode, ville være rød på enhver PR, efter at en søsterbranch
havde tilføjet en udbyder. De gates, der bedømmer afledte værdier, kører derfor i en af to tilstande,
som findes via `scripts/check/lib/gateMode.mjs` (første match vinder):

1. `--mode=pr|release` på kommandolinjen;
2. miljøvariablen `OMNIROUTE_GATE_MODE` (`pr` eller `release`);
3. automatisk ud fra GitHub Actions-hændelsen: en `pull_request`, hvis head ikke er `release/v*`,
   en `merge_group` eller et push til `omni-queue/**` → `pr`; alt andet (push, schedule,
   dispatch, release-PR'en `release/v* → main` og enhver lokal kørsel) → `release`.

Hvad `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) fejler på i hver tilstand:

| Tilstand  | Fejler                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Kræver de aktuelle fakta |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | Alle kontroller, med streng lighed med de fakta, der er indsamlet fra træet (den adfærd, gate altid har haft): et forældet antal, en version, en minimumsgrænse for dækning eller et SVG-tal er en STRICT-afvigelse                                                                                                                                                                                                                                                             | Ja                       |
| `pr`      | Kun det, ændringen gjorde, sammenlignet med PR-basisen ved hjælp af de samme claim-udtrækkere: (1) en administreret værdi, der ikke fandtes i basen for den pågældende kontrol og fil ("PR'en redigerede et administreret tal — gendan linjen til basisteksten"); (2) et påkrævet claim, som basen indeholdt, men som head mistede. Indholds-invarianter, der ikke kræver fakta, køres som i release-tilstanden; kontroller, der kun gælder for release, vises og springes over | Nej                      |

Agentinstruktionsfilerne indeholder slet ingen afledte antal: `AGENTS.md`, `llm.txt` (og dets
`docs/i18n/*/llm.txt`-kopier), bs-`AGENTS.md`-forgreningen,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` og alle `skills/*/SKILL.md` peger i stedet på kilden (for eksempel
`ROUTING_STRATEGY_VALUES` i `src/shared/constants/routingStrategies.ts`) og på
`npm run facts`. Invarianten "No derived counts (agent-instruction file …)" fejler på et antal
dér (udbydere, migreringer, MCP-værktøjer og scopes, routingstrategier, scoringsfaktorer,
mode packs) i begge tilstande, så release-opdateringen aldrig behøver at omskrive en instruktionsfil.

I `pr`-tilstanden må writer-grenene redigere administrerede værdier: `chore/derived-*` (den
natlige opdaterings-PR), `release/v*` samt oversættelsesbølgerne `docs/i18n-*` og `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Købatcher (`merge_group`, Mergify-drafts,
`omni-queue/**`) vurderes ikke igen: De samler PR'er, som gaten allerede har vurderet én for én.

Afslutningskoder: `0` ren · `1` STRICT-afvigelse (eller soft-afvigelse med `--strict`) eller en
overtrædelse af en administreret værdi · `2` infrastruktur — kodefaktaene kunne ikke indsamles
`tsx`-proben mislykkedes eller fik timeout; timeouten er `OMNIROUTE_FACTS_TIMEOUT_MS`, standarden
er 600000 ms) eller, i CI, kunne PR-diffens base ikke løses. En afslutningskode 2 er aldrig en
dokumentationsafvigelse: kør jobbet igen, eller ret miljøet.

Hvor hver tilstand køres:

| Hvor                                                                                                    | Tilstand                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature-PR — `ci.yml`-jobbet `docs-sync-strict`, trinnet "Dokumentationsnøjagtighed" i `quality.yml`    | `pr` (automatisk); jobbet sender basen som `BASE_SHA` og checker ud med `fetch-depth: 2`                                                                                                                  |
| `merge_group`, `omni-queue/**`-kandidater, merge-togets fulde portliste                                 | `pr`                                                                                                                                                                                                      |
| Release-PR (`release/v* → main`), pushes, planlagte og manuelle kørsler                                 | `release`                                                                                                                                                                                                 |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                            | HARD-elementer kører med `OMNIROUTE_GATE_MODE=pr` ("brød basen sammen?"); DRIFT-elementet `derived-refresh` kører `npm run release:refresh-derived -- --check` (streng visning, åbner aldrig en base-red) |
| Release (`/generate-release`-faserne 0a og 1; skill-koblingen er en separat ændring godkendt af ejeren) | `npm run release:refresh-derived` skriver de afledte filer; release-PR'ens egne kontroller kører derefter i `release`-tilstand                                                                            |
| `nightly-derived-refresh.yml` (dagligt, højeste `release/vX.Y.Z`, springes over under `release-freeze`) | `npm run release:refresh-derived -- --profile=nightly`; ved en forskel holder den ÉN PR åben fra `chore/derived-refresh`; merger aldrig                                                                   |

Kommandoerne bag det:

- `npm run facts` udskriver hvert afledt tal som JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` udskriver én værdi, `--snapshot` læser det committede snapshot i stedet for
  det aktive træ. Afslutter med 2, når faktaene ikke kan indsamles.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) genberegner de afledte
  filer i én gennemkørsel, i denne rækkefølge (trin-id'er til `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot'et), `docker-pulls`, `numbers`
  (counts-gatens omskrivningsplan anvendt på dokumentationen og derefter videreført til deres
  `docs/i18n/`-spejle), `readme-diagrams`, `skills` (genereret `SKILL.md`), `e2e-timings` (springes over, indtil træet
  indeholder `syncE2eTimings`), `ui-keys` (fjerner nøgler, som `en.json` har fjernet, og med
  `--rewritten-since=<ref>` — som standard `origin/main` — sætter engelske værdier, der er omskrevet siden
  den seneste release, i kø igen; værdierne oversættes i samme kørsel af den backend, der er konfigureret
  i miljøet eller i `.env` (`OMNIROUTE_TRANSLATION_*`, kun disse nøgler læses), eller af
  Google-motoren. Uden en backend skriver den aldrig `__MISSING__`-markører: release-profilen
  fejler, nightly springer nøglerne over, og `--allow-untranslated` skriver dem med vilje), `llm-mirrors` og `verify-generated` (efter en skrivning skal `check:generated-artifacts`
  og `check:agent-skills-sync` bestå i release-tilstand; springes over i `--check` og når `--only`
  udelader det; en fejl giver afslutningskode 2). Trinnet
  `changelog` er tilvalg (`--with-changelog`, kun release-profilen). `--profile=nightly`
  ændrer aldrig et versionskrav. Med `-- --check` skriver den intet og afslutter med 1, når en fil
  ville blive ændret, eller en administreret værdi kræver manuel redigering (begge dele vises);
  afslutter med 2 ved en infrastrukturfejl. `--json` udskriver resultatet som JSON. Trinnet `docker-pulls`
  summerer pull-antallet for `diegosouzapw/omniroute` og `cheaperinference/omniroute` på Docker Hub
  og skriver det formaterede badge til `docs/badges/docker-pulls.json`. Trinnet springes over i
  `--check`, og opdateringen fortsætter med den eksisterende badge-fil intakt, hvis en Docker Hub-forespørgsel fejler.
- `docs/reference/derived-facts.json` er snapshot'et af de fakta, som den seneste opdatering brugte. Kun
  opdateringen skriver til den. README SVG-generatorerne læser den, og unit-tests på PR-tidspunktet
  sammenligner de committede dokumenter og genererede filer med den — aldrig med den aktive kode.
  Suitens eneste aktive sammenligning er "release-opdateringen lukker cyklussen" i
  `tests/unit/check-docs-counts-sync.test.ts`: med de aktive fakta efterlader opdateringens omskrivningsplan,
  anvendt i hukommelsen, ingen STRICT-afvigelse, som den ikke rapporterer, og en ny planlægning ændrer intet.

Sådan reproduceres det lokalt (en lokal kørsel bruger som standard `release`):

```bash
npm run check:docs-counts                                       # release: streng, aktive fakta
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # det, en feature-PR vurderes på
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # det, releasen ville omskrive
```

Uden en basis, der kan opløses (ingen `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`), udskriver en lokal
`pr`-kørsel en advarsel og springer forskellen over i stedet for at fejle.

### Job: `i18n-ui-coverage`

| Script                            | Validerer                                                                                                                                                                                                            | Blokerende                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check-ui-keys-coverage` (inline) | Dækningen af UI-i18n-nøgler er ≥ 65 %                                                                                                                                                                                | Ja (begge tilstande)        |
| `check:ui-icu`                    | Hver meddelelse i hvert UI-katalog kompilerer med `IntlMessageFormat`                                                                                                                                                | Ja (begge tilstande)        |
| `check-ui-value-drift` (inline)   | En omskrevet engelsk **værdi** efterlader ingen forældet oversættelse                                                                                                                                                | Ja (kun udgivelsestilstand) |
| `check-new-key-coverage` (inline) | En **ny** engelsk nøgle er oversat i hvert locale — en `__MISSING__:`-markør afvises                                                                                                                                 | Ja (kun udgivelsestilstand) |
| `check-key-completeness` (inline) | Hvert UI-katalog (og, med `--catalog=cli`, hvert CLI-katalog) indeholder præcis det samme nøglesæt som dets `en.json`; i `pr`-tilstand kontrolleres hvert katalog, som PR'en ændrede, mod sig selv ved merge-basisen | Ja (begge tilstande)        |
| `check-translation-ratio`         | Forholdet af reelle oversættelser pr. locale (identisk med engelsk / pladsholder / manglende, uden for tilladelseslisten) må ikke overstige `config/quality/i18n-translation-baseline.json` + spillerum              | Ja (kun udgivelsestilstand) |

Kræver `fetch-depth: 0` — værdiforskelskontrollen sammenligner `en.json` med merge-basisen.

**To tilstande (siden 2026-11-13).** En feature-PR tilføjer eller omskriver nøgler i `en.json` (og
`bin/cli/locales/en.json`) og ændrer ingen andre locales; `check:pr-derived-paths` (jobbet
`pr-test-policy`, familien `config/quality/derived-paths/translation.json`) fejler for en feature-PR, der
gør det. De øvrige locales færdiggøres én gang pr. udgivelse af `release:refresh-derived`, som kalder
`syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (tilføjer manglende nøgler, fjerner slettede, markerer
oversættelser af omskrevet engelsk med `rewrittenSinceRef`, oversætter), eller af en oversættelsesrunde.
Kontrollerne læser tilstanden fra `scripts/check/lib/gateMode.mjs`: I `pr`-tilstand (feature-PR'er,
`merge_group`, `omni-queue/**`) udskriver kontrollerne for udgivelsestilstanden ovenfor
`SKIP reason=pr-mode` og afslutter med 0; i `release`-tilstand (udgivelses-PR'en, pushes til `main`,
`workflow_dispatch`, lokale kørsler) er de strikse som før, og på udgivelses-PR'en får de
forskelsbevidste kontroller `BASE_REF=origin/main`, så de bedømmer hver nøgle, som cyklussen tilføjede
eller omskrev. Forhåndsvis afgørelsen for feature-PR'en lokalt med
`--mode=pr`.

En PR, der stadig ændrer lokalkataloger i `pr`-tilstand (en oversættelsesrunde, opdateringen af
udgivelsen, en oversættelsesrettelse), springes ikke over: `check-key-completeness` kontrollerer hvert
katalog, den ændrede, mod det samme katalog ved merge-basisen (`scripts/i18n/lib/touched-catalogs.mjs`)
og fejler, hvis kataloget har mistet en nøgle, hvis `en.json` mangler en nøgle, hvis en reel oversættelse
er blevet til en `__MISSING__:`-markør eller til den engelske tekst, eller hvis en værdi ikke længere
interpolerer pladsholderne eller tagsene fra en engelsk streng, som PR'en ikke ændrede. Et katalog, der
er nyt i PR'en, skal indeholde hele nøglesættet fra `en.json`. Det dækker for de kataloger, en PR ændrer,
det som forholds- og CLI-paritetskontrollerne ville se.

Enhedstestene for locale-paritet (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) følger de samme tilstande via `tests/_helpers/localeParityMode.ts`: I
`pr`-tilstand springer de påstande om nøgleparitet over og overlader det til opdateringen af
udgivelsen at kontrollere pladsholderpariteten for nøgler, hvis engelske tekst blev ændret siden
merge-basisen (hver nøgle, når enhedstestjobbets overfladiske checkout ikke kan læse den).
Denne hjælper er den **eneste** godkendte tilstandsafhængige spring-over-funktion:
`check:test-masking` tæller `.skip(` og `{ skip: true }`, men ikke den beregnede
`{ skip: "<reason>" }`, som den returnerer, så `tests/unit/locale-parity-mode.test.ts` fastlåser listen over
tests, der må bruge den — det kræver en gennemgået ændring af listen at tilføje en.

#### `check-ui-value-drift` — kontrol af forældede oversættelser

Fanger den ene i18n-regression, som de øvrige kontroller strukturelt ikke kan se: En engelsk værdi
omskrives, og oversættelserne, der er afledt af den _tidligere_ engelske tekst, bliver stående, så
ikke-engelsksprogede brugere fortsat læser selvsikkert formuleret, men nu forkert tekst.

Dette blev faktisk lanceret. `oauthModal.googleOAuthWarning` blev omskrevet, da Antigravity-loginhjælperen
blev tilføjet (#5203); **39 af 43 locales** beholdt tekst, der fortalte operatører at "kopiere hele URL'en
og indsætte den nedenfor" — et flow, der ikke kan gennemføres for denne udbyder. Det blev ikke opdaget
før #8463, fordi:

- `sync-ui-keys` udfylder kun nøgler, der **mangler**, aldrig nøgler, der er **forældede**;
- `check-ui-keys-coverage` tæller, om nøglen _findes_, så en forældet oversættelse tæller som dækket;
- `check-translation-drift` følger dokumentationsspejlene `docs/i18n/<locale>/**.md` —
  den læser aldrig `src/i18n/messages/*.json`. Den kører i jobbet `docs-sync-strict`: vejledende på PR'er,
  strikt ved push og natligt; oversættelsesrunden opdaterer spejlene, ikke feature-PR'en.

**Diff-bevidst, ikke baseline-baseret.** Den sammenligner `en.json` ved merge-basen med
arbejdstræet; for hver nøgle, hvis engelske værdi er ændret, er enhver lokalitet, der stadig
indeholder en uberørt oversættelse, forældet. Dette **fastfryser eksisterende gæld** med vilje — en
diff kan ikke afsløre, hvilken gammel engelsk tekst en langvarig oversættelse stammer fra, så
kontrollen vurderer kun det, som den aktuelle ændring berører. Alternativet (en hash-baseline pr.
nøgle) ville koste en genereret fil på ~600 KB, 3× den største eksisterende baseline, og medføre
ændringer ved hver i18n-PR.

To måder at opfylde dette på:

1. opdatér de berørte oversættelser, eller
2. sæt dem til `__MISSING__:<new english>` — runtime-miljøet viser derefter den korrigerede engelske tekst
   (`src/i18n/request.ts::deepMergeFallback`, #7258), og nøglen sættes i kø til oversættelse.

Hvis tekstens **betydning** er ændret, bør du foretrække at **omdøbe nøglen**: En ny nøgle kan ikke
arve en forældet oversættelse. Det var mønsteret i #8463.

```bash
npm run i18n:check-value-drift          # streng (det, CI kører)
npm run i18n:check-value-drift:warn     # rapportér kun
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Afsluttes med 0 og `SKIP reason=base-unresolved`, når baseline-kataloget ikke kan læses (shallow
clone uden baseline-referencen), i lighed med `check-openapi-breaking`. Kun release-tilstand:
En feature-PR omskriver den engelske tekst og stopper der; release-opdateringen markerer de
oversættelser, den efterlod
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, samme `findStaleTranslations`).

### Job: `i18n`

Fuld i18n-valideringsmatrix (ét job pr. lokalitet). Hele jobbet er vejledende.

| Script                          | Validerer                                 | Blokerende                                                |
| ------------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| `validate_translation.py quick` | Oversættelsesfuldstændighed pr. lokalitet | **Vejledende** (`continue-on-error: true` på hele jobbet) |

### Job: `pr-test-policy`

Kører kun på pull requests.

| Script                 | Validerer                                                                                                                                      | Blokerende |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PR'er, der ændrer produktionskode i `src/`, `open-sse/`, `electron/` eller `bin/`, skal inkludere eller opdatere tests (Hård regel #8)         | Ja         |
| `check:test-masking`   | Ændrede testfiler reducerer ikke det samlede antal assertions eller tilføjer tautologier med `assert.ok(true)`                                 | Ja         |
| `check:pr-evidence`    | PR-teksten henviser til test-/VPS-dokumentation for ændringen (implementerer Hård regel #18 ved at søge i PR-teksten — skrøbeligt, se Backlog) | Ja         |

### Job: `test-vitest`

Kører efter `build`. Blokerer merge ved fejl.

| Suite            | Validerer                                                    | Blokerende                                                                                                           |
| ---------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-server (110 værktøjer), autoCombo, cache — vitest-runner | Ja                                                                                                                   |
| `test:vitest:ui` | UI-komponenttests — vitest-runner                            | **Blokerende** — eksisterende fejl er eksplicit udelukket i `vitest.config.ts`; nye fejl får jobbet til at mislykkes |

### Job: `test-doc-pinned`

Kører på en pull request uden kode, der ændrer dokumenter eller beskedkataloger
(`code != 'true'` og `docs == 'true'` eller `i18n == 'true'`). Blokerer merge ved fejl
(adgangsbetingelsen `pr-without-code`, som svarer til jobbets `if`).

En sådan PR springer unit-, Vitest- og integrationsjob over, men nogle tests læser et dokument eller
et katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Indtil 2026-11-28 kørte de kun i omni-queue-batchjobbet, hvor en
docs-PR, der ødelagde én af dem, gjorde hele batchjobbet rødt.

| Script                                        | Gør                                                                                                                                       |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Viser de sporede testfiler, der nævner et ændret dokument eller katalog, eller en mappe, der indeholder det                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kører listen med kommandoerne fra `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` og `test:vitest:ui`, læst fra `package.json` |

De ændrede filer læses fra pull requestens merge-commit, den første forælder sammenlignet med
merge-committen (`git diff --name-only --no-renames HEAD^1 HEAD`): det, PR'en ændrer oven på
baseline-tip'et, med begge stier ved en omdøbning. Jobbet navngiver ingen event-SHA og henter
ingenting, og det fejler, hvis checkout ikke er et merge med to forældre.

En test navngiver en fil via en bogstavelig sti, via et import (relativt eller gennem aliaserne
`@/` og `@omniroute/open-sse/`) eller via en skabelon med interpolation, hvis statiske mappe
medregnes (`docs/i18n/${locale}/...` navngiver `docs/i18n`). Der følges ét niveau af hjælpere:
Et ikke-testmodul under `tests/` eller `scripts/`, der navngiver den ændrede fil, fastlåser alle
tests, der importerer det eller navngiver dets sti. Udvælgelsen er konservativ og foretrækker at
køre en test. En fil, som ingen suite i dette job opsamler (en e2e-specifikation eller en test af
en underpakke), vises i joboversigten og køres ikke.

Et tomt udvalg afslutter jobbet, før nogen installation finder sted. Når der er kode i diffen, springer jobbet over: unit-, Vitest- og integrationsjobbene kører alle tests.

Det, udvalget stadig ikke kan se, og som derfor stadig kun køres i batchen:

- et dokument, der nås gennem to eller flere hjælpemoduler (en hjælper til en hjælper);
- et dokument, der læses af et script, som testen starter uden at angive scriptets sti som en literal, eller af et modul under `src/` eller `open-sse/`, som testen importerer.

### Natlige workflows (planlagte, rådgivende)

Disse køres efter en cron-plan (og med `workflow_dispatch`), aldrig på PR'er. Alle er rådgivende.

| Workflow               | Validerer                                                                                                                                                                  | Blokerende     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | fast-check-egenskabstests med et tilfældigt seed + et højt antal kørsler                                                                                                   | **Rådgivende** |
| `nightly-resilience`   | heap-vækst-gate, chaos-fejlinjektion, k6-belastning/-soak                                                                                                                  | **Rådgivende** |
| `nightly-llm-security` | promptfoo-injektionsbeskyttelse (blokeringstilstand) + garak-prober (springes over uden en provider-hemmelighed)                                                           | **Rådgivende** |
| `nightly-schemathesis` | OpenAPI-kontrakt-fuzzing (schemathesis) mod en aktiv OmniRoute ved hjælp af `docs/openapi.yaml` — afdækker specifikationsovertrædelser / ubehandlede 500-fejl (Fase 8 B.4) | **Rådgivende** |
| `nightly-mutation`     | Stryker-mutationstestscore for det hurtige unit-spor — overlevende mutanter afdækker svage assertions                                                                      | **Rådgivende** |
| `nightly-compat`       | Node-motorens kompatibilitetsmatrix på tværs af de understøttede `engines.node`-intervaller                                                                                | **Rådgivende** |

Performance-baselines (heap, TTFB, buildtid) registreres, men bruges ikke som gate: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Hastighedsfase (2026-08-30 → v4.0 LTS): hver basislinje løsnet med 20 %

Ejerbeslutning (2026-08-30): Indtil v4.0-modulariseringen betyder forsendelseshastighed mere end at holde gældsgrænsen. Hver** numerisk** skraldebaselinien blev løsnet med 20 % i én auditerbar gennemgang, og fasen er deklareret i `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Hvad ændrede sig                                                                                                                                                                                      | Hvor                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lavere-er-bedre tæller × 1,2, højere-er-bedre procenter ÷ 1,2 (dækningsgulv 60 bevares, `eslintErrors` forbliver 0, `eslintWarnings` 0 → 20 % af det frosne undertrykkelsesantal) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note lister hver før → efter)                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                      | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, hver `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                   | `file-size-baseline.json`                                                                              |
| per-fil / per-TS-kode tæller × 1.2                                                                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                   | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` bliver rådgivende, mens `_policy.requireTighten === false`                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| natlige `bank-ratchet-shrinks` -pauser (det ville banke den målte shrink og fortryde frihøjden)                                                                                                       | `.github/workflows/nightly-release-green.yml`                                                          |

Tilladelseslister (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) er** ikke** budgetter og blev ikke rørt. Pass/fail policy gates (hemmeligheder, SQL regler, docs/env kontrakt, i18n paritet, enhedstests) er uændrede — en rød test er stadig en rød test.

**Værktøj**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — one-shot afslapning (`scripts/quality/relax-baselines.mjs`); nægter at køre to gange med den samme seddel.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — måler hver numerisk gate, som CI gør, og udskriver den resterende frihøjde pr. gate (`scripts/quality/baseline-headroom.mjs`). Det natlige `baseline-headroom` job udgiver tabellen i workflow-kørselsoversigten og uploader sin JSON/Markdown rapport som `baseline-headroom-<run_id>`, gemt i 90 dage. Advarsels- og kritiske rækker identificerer porte inden for 10 % af deres loft eller allerede over den. Gennemgå disse rapporter som den tidlige advarsel for budgetter, der bliver brugt; inspicere den fornærmende ports `_rebaseline_*` noter. Jobbet opretter eller opdaterer ikke længere et permanent problem; #12149 bevarer den tidligere rapporthistorik.

**Ny kodetilstand (Clean-as-You-Code) — siden 2026-08-30, kun PR hurtigsti**

Ved `pull_request` -begivenheder sender `quality.yml` `--base-ref <PR base SHA>` til `check:file-size`, `check:complexity-ratchets` og `check:dead-code`. For `check:complexity-ratchets` og `check:dead-code` sammenligner porten HEAD med merge-basen** begrænset til de filer, som PR rørte ved** (`scripts/check/newCodeMode.mjs`: sammenfletningsbasen materialiseres i en `git worktree`, der kan bortskaffes, ESLint/knip køres der, og på HEAD er antallet af fil pr. fil anderledes):

- **blokering** — PR tilføjede cyclomatic/cognitive -overtrædelser eller døde eksporter i filer, den ændrede (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` i loggen);
- **rådgivende** — den globale total vs. den frosne basislinje. Nedarvet drift gør aldrig en uskyldig PR rød; driften fryses igen ved frigivelsesafstemning og overvåges af frihøjdejobbet.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522): it checks every source and test file in the tree, reads each one's line count at the PR base with `git show`, and fails a file only when it grows past the larger of its baseline ceiling (`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` anvender den samme regel for dets enkelte tal (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): på PR begivenheder passerer både `quality.yml` fast-gates og `ci.yml` lint-jobbet PR basen SHA, base-commit måles fra en `git archive` eksport, og PR fejler kun, når dens `open-sse → src` kantantal overstiger den største af `metrics.boundaryOpenSseToSrc` og tællingen på basen. Basedrift over loftet er rapporteret (`base drift herdado`), men rødt aldrig en uskyldig PR; push → main holder det absolutte loft, og en uopløselig base SHA falder tilbage til den med en advarsel. Ved en relativ fejl viser porten op til ti importkanter, der er fraværende fra basen, som `[boundary] new edge: <from> → <to>` før dommen og rapporterer, hvor mange den udeladte. I GitHub handlinger producerer hver anført kant også en fejlanmærkning, der er knyttet til importfilen, når dens sti passer inden for visningsgrænsen på 200 tegn og ikke indeholder nogen ældre `##[` workflow-kommandomarkør.

En omni-queue-kandidat (et push til `omni-queue/**`, se [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) får samme behandling som en pull-anmodning: begge arbejdsgange passerer kandidatbasen (`needs.changes.outputs.candidateBase`) som `--base-ref`, og `check:ts7-diagnostics-ratchet` kører også imod den. For de to new-code gates er sammenligningsgrundlaget, at SHA selv, ikke den første forælder af top merge commit, så hver pull-anmodning i batchen bedømmes.

`workflow_dispatch` kører, det frigivelsesgrønne sweep og det natlige headroom job har ingen PR base og holder den absolutte (globale) sammenligning. Dækning, duplikering og typedækning forbliver globale indtil videre (deres værktøjer producerer ikke en per-fil diff billigt) — kandidater til den samme behandling.

**Lukker fasen ved v4.0 (LTS = strammere end før, ikke "tilbage til normal")**

1. På det rene `release/v4.0.0` tip: `npm run quality:headroom --json` for the record, derefter `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, hver typecheck-gates `--update` — falder hver basislinje til den målte værdi.
2. Slet `_policy` fra `quality-baseline.json` (tilslut `--require-tighten` og den natlige bankfunktion), gendan `THRESHOLD = 36` (eller højere) i `check-openapi-coverage.mjs`.
3. Stram ud over målt, hvor modulariseringen gav pote: filstørrelse `cap` tilbage til 1000 (eller 800), dækningsgulve + 5, død eksport 0 for de modulariserede pakker.

## Ratchet-baseline (`quality-baseline.json`)

Ratchet-motoren (`scripts/quality/check-quality-ratchet.mjs`) læser `quality-baseline.json`
og sammenligner den med den netop indsamlede `quality-metrics.json`. Enhver metrik, der forringes
ud over dens epsilon, får buildet til at fejle. I `ci.yml` kører motoren to gange på adskilte udsnit af
baseline: `--only coverage.` i `test-coverage` og `--except coverage.` i `quality-gate` (se
[Coverage-ratchet kører i `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktuelt sporede metrikker:

| Metrik                | Retning | Betydning                                  |
| --------------------- | ------- | ------------------------------------------ |
| `eslintWarnings`      | `down`  | Antallet af ESLint-advarsler må ikke vokse |
| `coverage.statements` | `up`    | Statement-dækningen må ikke falde          |
| `coverage.lines`      | `up`    | Linjedækningen må ikke falde               |
| `coverage.functions`  | `up`    | Funktionsdækningen må ikke falde           |
| `coverage.branches`   | `up`    | Branch-dækningen må ikke falde             |

Sådan opdateres baseline efter en reel forbedring:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flaget `--update` skriver de aktuelt målte værdier til `quality-baseline.json`.
At indarbejde en forbedring er release-/nightly-arbejde, ikke arbejde for en feature-PR:
`--require-tighten` (Fase 6A.5) får kun en ikke-indarbejdet forbedring til at fejle i release-tilstand
(push, schedule, release-PR'en, lokale kørsler). I en feature-PR (`pr`-gate-tilstand) udskriver den
forbedringen som information og består; en forringelse fejler i begge tilstande. Under
velocity-fasen er den vejledende overalt (`_policy.requireTighten: false`). Se
[Genererede filer og afledte baselines skrevet ved release](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-ratchet: opdateringsfrekvens og manuel udløsning

**Omfang.** På en pull request (`CODEQL_RATCHET_SCOPE: auto` i `ci.yml` → `quality-gate` og
`quality.yml` → `lint-guard`) vurderer gaten, hvad PR'en introducerer: de åbne CodeQL-advarsler fra
PR'ens egen analyse (`refs/pull/N/head` ved head-committen), hvis advarselsnummer ikke er åbent på
base-branchen. Den fejler kun, når PR'en introducerer mindst én advarsel, og antallet på basen plus
de introducerede advarsler overskrider `metrics.codeqlAlerts.value`. Den venter i op til
`CODEQL_RATCHET_WAIT_SECONDS` (900 i begge workflows; `--wait` har forrang), mens den forespørger
hver 60. sekund efter head'ens analyse. En 5xx-fejl forsøges igen én gang. Hvis der ikke findes en
analyse, eller der opstår en anden API-fejl, falder den tilbage til release-omfanget nedenfor og
siger dette i loggen. Når basen allerede ligger over loftet, udskriver PR-omfanget en
`::warning`-annotation ("release over the CodeQL ceiling: N > M") på PR-checket uden at få PR'en
til at fejle. Genskab en PR-vurdering lokalt med
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Hvor release-omfanget blokerer.** Release-omfanget tæller de åbne advarsler på default-branchen
mod loftet. Det blokerer kun ved push til `main`: `ci.yml` og `quality.yml` kører ved push
kun for `main` og `omni-queue/**`, trinnet er `continue-on-error` for en omni-queue-kandidat,
og Release-Green registrerer det som et DRIFT-element, der aldrig åbner en base-red. Før `main`
blokerer en release over loftet derfor ingenting: to PR'er, der hver tilføjer én advarsel til en
base på 5, består begge, og releasen når 7 uden et rødt check, kun med `::warning` på senere PR'er.
Det valgfrie `validate-release-green.mjs --codeql-hard` (deaktiveret som standard; ejerens valg)
gør et målt antal over loftet til HARD, så det åbner base-red-sagen, der holder merges tilbage.
En måling, der springes over, forbliver DRIFT. Hvis det aktiveres i `nightly-release-green.yml`,
kræver det også `security-events: read` og `GH_TOKEN` på valideringstrinnet. Uden disse springer
ratchet over, og elementet rapporterer "not measured".

Release-omfanget læser **repositoryets tilstand, opdateret efter en tidsplan — ikke pr. PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` rapporterer
`state: configured`, `schedule: weekly`: GitHubs default-setup-scanning, ikke en analyse pr. push.
Konsekvensen er, at release-omfanget efter en PR, der **RETTER** advarsler, fortsat læser det gamle,
højere antal, indtil den næste planlagte scanning kører. Åbne PR'er vurderes i PR-omfanget, så det
forældede release-antal gør dem ikke længere røde.

**Manuel opdatering**: `gh workflow run codeql.yml --ref release/vX.Y.Z` kører analysen igen og
udgiver advarslerne på ny inden for få minutter. Læs `.github/workflows/codeql.yml`
først — dens header forklarer, at den kun er `workflow_dispatch`-baseret **fordi den er i konflikt med
GitHubs "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Gendannelse af `push`-/`pull_request`-/
`schedule`-triggere kræver først **en handling fra ejeren**: Settings → Code security →
CodeQL: Default → Advanced. Tilføj ikke en `schedule:`-trigger uden denne ændring — den
vil kun resultere i fejlslagne kørsler.

**Stram baseline efter at antallet er faldet** — `node scripts/check/check-codeql-ratchet.mjs
--update` skriver det nye målte antal til `quality-baseline.json` →
`metrics.codeqlAlerts.value`, så ratchet ikke stiltiende tillader en forringelse tilbage
til det gamle loft. Gennemarbejdet eksempel (2026-09-02/03): PR #12502 rettede 7 reelle advarsler
(13 → 6 målte åbne); PR #12530 strammede den fastfrosne baseline fra 11 → 6 for at matche; de
resterende 6 blev derefter afvist med en begrundelse pr. advarsel, så antallet af åbne advarsler
blev 0.

**Afvisninger er operatørens valg (Hard Rule #14)** — afvis aldrig en CodeQL-advarsel
uden at registrere den tekniske begrundelse i afvisningskommentaren: `won't fix` for et krav fra
en upstream-protokol, `used in tests` for en test-fixture, `false positive`
for en sanitizer, som CodeQL ikke kan se (fortilfælde: `docs/security/ERROR_SANITIZATION.md`).

---

## Testgenforsøgspolitik (WS5.4, v3.8.49)

Genforsøg gælder pr. runner, aldrig som en global standard — en standardiseret genforsøgspolitik omdanner reelle regressioner
til usynlige flakiness:

| Runner           | Politik                                                                                                                              | Hvorfor                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` i CI kun, med `trace: on-first-retry`                                                                                   | Timing i browser og netværk er reelt ikke-deterministisk; ethvert genforsøg med et trace konverterer et flakiness-tilfælde til et diagnosticerbart artefakt |
| Vitest           | INGEN globale genforsøg. En dokumenteret flakiness-ramt test får et eksplicit genforsøg pr. test (synligt i diffen, gennemgået i PR) | Holder karantænelisten i repositoriet, aldrig ugennemsigtig                                                                                                 |
| node:test (unit) | INGEN genforsøg, nogensinde                                                                                                          | En flaky enhedstest er en fejl i testen — ret den, kør den ikke igen                                                                                        |

Målsætninger for SLO'er, når flakiness-telemetri er på plads (WS5.2/5.3): <1 % flakiness-rate pr. test
("ret nu"-tærskel), ≥95 % beståelsesrate pr. pipeline. Branchemæssige referenceværdier —
kalibrér dem i forhold til vores egne målinger.

## Afvigelse i ratchet på release-niveau (WS5.5, v3.8.49)

Når en ratchet (filstørrelse, kompleksitet, eslint-advarsler) regresserer på det RENE release-
tip — dvs. at KOMBINATIONEN af merges forårsagede regressionen, og ingen enkelt PR kan reproducere
regressionen på sin egen branch — tilhører rettelsen **release-ansvarlige, én gang, på
release-branchen**: Foretræk udtrækning/refaktorering; nulstil kun baseline med den dokumenterede
begrundelse. Skub aldrig en kombinationsafvigelse over på en bidragyders PR, og nulstil aldrig
baseline pr. PR (det skjuler reelle regressioner). Skeln først: Reproducer den røde status
mod det rene tip i et probe-worktree, før du antager, at din PR forårsagede den.

## Genererede filer og afledte baselines (skrevet ved release)

Plan 2026-11-13 ("afledte tal og tekster løses først ved release"): En feature-PR ændrer
**kilden** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, skill-kataloget,
free-tier-kataloget og en ny e2e-specifikation. Den regenererer ikke de filer, der beregnes ud fra
denne kilde, og den indarbejder ikke en målt forbedring i en baseline. Disse filer omskrives én gang
af release-opdateringen (`release:refresh-derived`) eller af en nightly-opdaterings-PR. Før dette
medførte hver søster-PR sin egen regenererede kopi, som kom i konflikt med den næste merge
(2026-11-13: 30 af 321 åbne PR'er omskrev `PROVIDER_REFERENCE.md`, og 26–28 omskrev
README-diagrammerne).

**Guard'en.** `check:pr-derived-paths` (job `pr-test-policy`) fejler en feature-PR, der ændrer en
fil fra en familie i `config/quality/derived-paths/`:

| Familie     | Filer                                                                                                                                                                                                                                                           | Omskrevet af                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; de tolv genererede README-SVG'er; `skills/*/references/**`; `SKILL.md`-filerne, der ikke har en tilpasset blok | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                               | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Skrivejob (`release/v*`, `chore/derived-*` og `chore/bank-ratchet-*` for baselines) er undtaget; det samme gælder
en PR, der kun ændrer én familie samt dens ledsagende filer (for `generated`: generator-scripts,
deres tests, agent-skill-inputs — `src/shared/constants/agentSkills.ts`, de håndskrevne `skills/**`
-dokumenter, `docs/openapi.yaml` — og `changelog.d/**`), f.eks. en ændring af hero-layoutet sammen
med dens regenererede SVG eller en rettelse af skills, hvis test læser de regenererede `SKILL.md`
-filer. En `SKILL.md` med en håndskrevet `<!-- skill:custom-start -->`-blok er ikke en del af familien: Dens
tilpassede blok forbliver redigerbar ved siden af en feature.

Oprydning af forældreløse filer vurderes heller ikke efter familierne: En PR må slette
`docs/i18n/<locale>/<doc>`, når merge-basen havde dette spejl, og `<doc>` ikke længere findes i
PR'ens head, og må kun redigere `.i18n-state.json` for at fjerne sådanne dokumenter fra `sources`.
Guard'en viser disse filer under `orphan-cleanup`. Sletning af spejlet for et dokument, der stadig
findes, er fortsat en overtrædelse: Ingen anden pipeline holder styr på denne tilstand, og spejlene
for `llm.txt` og `CHANGELOG.md` har deres egne skrivejob.

**Kontrollerne pr. gate-tilstand** (`scripts/check/lib/gateMode.mjs`; hjælperen
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontrol                                                                              | `release` (push, tidsplan, release-PR, lokalt)                                        | `pr` (feature-PR, købatch)                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                            | alle skills skal være lig med generatorens output                                     | kun de skills, hvis genererede tekst (uden for den brugerdefinerede blok) eller `references/` PR'en redigerer; ellers `SKIP reason=pr-mode`                                                                                       |
| `check:generated-artifacts` (README SVG'er + e2e-tidsmålinger; kræver fuld historik) | alle SVG'er skal være lig med generatorens output; alle specs skal have en tidsmåling | kun de artefakter, PR'en redigerer; resten `SKIP reason=pr-mode`; ingen diff-base → alle artefakter vurderes (fail-closed)                                                                                                        |
| Byte-sammenligningstests for README-SVG'er (`tests/unit/docs/readme-*-svg.test.ts`)  | alle SVG'er                                                                           | kun en SVG, som PR'en redigerer, når basen kan opløses; `test-unit`'s overfladiske PR-checkout har ingen base, så testen springer over med `SKIP reason=base-unresolved`, og `check:generated-artifacts` står for sammenligningen |
| Fuldstændighed af e2e-tidsmålinger (`tests/unit/balance-e2e-shards.test.ts`)         | alle specs skal have en post                                                          | samme regel som for SVG-testene (en ny spec kører med medianvægten)                                                                                                                                                               |
| `check-quality-ratchet.mjs --require-tighten`                                        | en forbedring, der ikke er banket, fejler (medmindre `_policy`)                       | forbedring rapporteres, men fejler aldrig; en regression fejler stadig                                                                                                                                                            |

Release-tilstanden bevarer de afgørelser, exitkoder og meddelelser, som disse kontroller havde før
opdelingen; der tilføjes højst én linje, som angiver den opløste tilstand (`[agent-skills-sync] mode=release (auto: local run)`).
Testene springer over via node:test's `{ skip: releaseOnlyUnlessTouched(...) }`-indstilling, som
`check:test-masking` viser i en rapport-only-blok (det er hverken `.skip(` eller `{ skip: true }`, så det
tæller ikke som et hårdt skip). `check:generated-artifacts` kører, når basen kan opløses: i jobbet
`lint` (`fetch-depth: 0`), umiddelbart efter `check:agent-skills-sync`. Lokalt
viser `npm run check:generated-artifacts -- --mode=pr`, hvad dette trin vurderer på en PR. Leverandørens
krydskontrol i `check:docs-counts` ("Samlet antal providerreferencer (dokumentation vs. aktive moduler)") er en del af
counts-gaten og følger denne gates egne tilstande.

Ikke en del af en familie, med vilje: politikfiler, som besluttes af mennesker (`gate-manifest.json`, tilladelseslisterne,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), samt grænser, som en
feature-PR muligvis skal redigere sammen med kode (`quality-baseline.json`-metrikposter,
typecheck-/filstørrelses-/kompleksitetsbaselines, `eslint-suppressions.json` — beskæres af pre-commit
ESLint-kørslen, når en PR løser en fastfrosset overtrædelse). `src/i18n/routeNamespaces.generated.json` er også
genereret, men forbliver i feature-PR'er: appen importerer den ved kørsel, så den kan ikke vente på en opdatering.

## Lagring af ratchet-reduktioner — den nedadgående retning (#8584)

Ratchet-mekanismen er kun halvt automatisk, og det er den forkerte halvdel. At **hæve** en grænse er en
manuel JSON-redigering, der tager ti sekunder og er den hurtigste måde at frigøre en rød PR på.
At **sænke** en grænse kræver, at nogen kører `--update` og committer resultatet — og indtil
jobbet `bank-ratchet-shrinks` blev tilføjet, var der intet workflow, der gjorde det. Den målte konsekvens
(2026-07-25): 18 fastlåste filer var allerede på eller under grænsen på 800 linjer for nye filer, den værste
på 132× (`src/shared/validation/schemas.ts`, 19 linjer med en grænse på 2.523); kompleksitetsloftet steg
`1794 → 2169` på tværs af ~37 noter om nulstilling af baseline med præcis én
reduktion (−1); og "stram via `--update` i næste cyklus" blev skrevet 31 gange og efterlevet
én gang. En grænse, der overlever den kode, som gav anledning til den, forvandler lydløst enhver fuldført
opdeling til en vækstmargen for den næste, der redigerer filen.

`nightly-release-green.yml` → jobbet **`bank-ratchet-shrinks`** lukker den løkke:

|             |                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| Kører ved   | `schedule` (3×/dag) + `workflow_dispatch` — bevidst **ikke** `push`                                              |
| Måler       | den højeste `release/vX.Y.Z`, samme opløsning + injektionsværn som `release-green`                               |
| Skriver     | `check:file-size --update` og `check:complexity-ratchets --update` (begge kan konstruktionsmæssigt kun reducere) |
| Verificerer | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Leverer     | én altid opdateret PR mod release-branchen — tvangsopdateret, aldrig spammet                                     |

Lagringen foretages i batches frem for ved hvert push, fordi den ikke har noget krav til latenstid (en reduktion,
der lagres inden for 8 timer, er fint), mens en kørsel pr. merge gentagne gange ville genopbygge PR-branchen
under merge-kampagner og betale prisen for en fuld ESLint-gennemgang hver gang. Registrering sker fortsat ved
push (`release-green`); kun lagringen udføres i batches.

### Sikkerhedsverifikatoren

Jobbet skriver til baselines uden opsyn, så `verify-ratchet-bank.mjs` er det, der gør
det acceptabelt. Det sammenligner træet efter `--update` med `HEAD` og **afbryder jobbet,
før der findes et commit** — uden at åbne en PR — medmindre hver ændring er én af følgende:

- en numerisk `frozen`- / `testFrozen`-post, der er **sænket** eller **fjernet**
- `complexity-baseline.json` → `count` **sænket**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **sænket**

Alt andet fejler: at hæve et tal, tilføje en post, ændre `cap`/`testCap` eller
slette/omskrive en `_rebaseline_*`-note (disse noter udgør revisionssporet for, hvorfor hvert
loft findes, og gemmes i det samme `frozen`-objekt som filposterne).
En bot, der kunne hæve en grænse, ville være markant værre end status quo. Værn mod regression:
`tests/unit/verify-ratchet-bank.test.ts`.

Jobbet pusher aldrig til `release/*` — et menneske merger PR'en, så en forkert måling
ikke kan lande uden gennemgang.

## Tilladelseslistepolitik

Hver gate, der ikke kan fejle ved allerede eksisterende overtrædelser, bruger en fastfrosset tilladelsesliste (f.eks. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politikken er:

**Løs årsagen; brug kun tilladelseslisten, når overtrædelsen allerede eksisterer og ikke kan rettes i samme PR.**

Når du tilføjer en post til en tilladelsesliste:

1. Inkluder en kommentar med begrundelsen.
2. Henvis til sporingsproblemet (f.eks. `// #3498 — Phase 2 feature, not yet implemented`).
3. Fjern posten i den samme PR, der retter overtrædelsen. — en forældet post, der ikke længere undertrykker en aktiv overtrædelse, er i sig selv en defekt (6A.3 forældet håndhævelse vil svigte porten på en forældreløs tilladelsesliste, når den er implementeret).

Gør** ikke** tilføje tilladelseslisteposter for at få testene til at bestå hurtigere. En grøn port med en voksende tilladelsesliste er en falsk følelse af kvalitet.

### Når en gate fejler på din PR

1. **Læs portens udgang omhyggeligt** — det fortæller dig præcis, hvilken fil eller symbol der overtrådte reglen.
2. **Ret overtrædelsen** — de fleste porte er deterministiske filsystemtjek, der passerer, så snart koden er korrekt.
3. **Hvis overtrædelsen er eksisterende** (dvs. du introducerede det ikke, men porten dækker det nu): Tilføj en tilladelsesliste med en begrundelseskommentar og et sporingsproblem.
4. **Hvis lågen er en skralde** (dækning, ESLint -advarsler, duplikering, kompleksitet): din ændring gjorde metrikken værre. Løs det underliggende problem, eller kør (sjældent) `npm run quality:ratchet -- --update` hvis ændringen er bevidst, og den metriske forringelse er acceptabel — men dokumentér hvorfor i PR beskrivelsen.
5. **Rådgivende porte** (`continue-on-error: true`) er informative —, de blokerer ikke fletning, men vises i CI oversigten. Reparer dem alligevel.

---

## Tilføjelse af en ny gate

1. Opret `scripts/check/check-<name>.mjs` (eller `.ts`). Politik-gates afsluttes med 0/1.
   Gates af skraldemekanismetypen skriver en måling til `quality-metrics.json` via `collect-metrics.mjs`.
2. Føj `"check:<name>": "node scripts/check/check-<name>.mjs"` til `package.json`.
3. Integrér den i `.github/workflows/ci.yml` under det relevante job
   (politik → `lint` eller `docs-sync-strict`; skraldemekanisme → `quality-gate`).
4. Hvis den har en tilladelsesliste, skal du anvende `reportStaleEntries()` fra
   `scripts/check/lib/allowlist.mjs`, så forældede poster registreres automatisk.
5. Skriv en test i `tests/unit/build/`, der dækker gatens detektionslogik.
6. Opdater dette dokument (tilføj en række i den relevante jobtabel).

---

## Agentværktøjer: LSP-in-the-loop (tilvalg)

Ud over CI-gatene leveres OmniRoute med et **valgfrit** `agent-lsp`-grundskelet
(en `.mcp.json` på projektniveau, Fase 7 Opgave 15). Opret `.mcp.json`
for at gøre en TypeScript-sprogserver tilgængelig for kodeagenter, så de kan finde symboler /
diagnostik **før** de skriver kode — et kompilér-før-påstand-supplement til
`typecheck:core`, der stopper fejl med "opfundne symboler" ved kilden. Det indlæses med vilje
ikke automatisk (du vælger og verificerer MCP↔LSP-broen); en defekt post logger kun en
forbindelsesfejl og afbryder aldrig sessioner.

---

## Rationaliseringsbacklog (ROI-gennemgang — Fase 9 Bølge 3)

Denne opgørelse blev afstemt mod `ci.yml` den 2026-06-17 (den tidligere version manglede
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). En ROI-gennemgang af det afstemte sæt
identificerede følgende rationaliseringskandidater. **Sammenlægningerne er mekaniske CI-
ændringer; skift/fjernelser er politikbeslutninger, der er forbeholdt operatøren.** Intet
nedenfor er anvendt endnu.

**Også udokumenteret ovenfor** (vejledende, lav signalværdi): jobbet `docs-lint`
(markdownlint + Vale, hele jobbet `continue-on-error`) og de selvstændige scanner-workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` findes i
`quality-baseline.json`, men er ikke koblet til en blokerende ratchet i `ci.yml` — målingen
er i øjeblikket forældreløs.

### Sammenlægning / deduplikering (mekanisk, lavere risiko)

Hver kandidat blev valideret mod den aktive gate-tilstand den 2026-06-17 (tillid, men
verificér); flere "åbenlyse" sammenlægninger viste sig at skjule gæld og er **ikke** rene
drop-in-løsninger.

- **`check:docs-sync` kører to gange** — selvstændigt i `lint`-jobbet og igen inde i `check:docs-all` (`docs-sync-strict`) samt husky pre-commit-hooket. ✅ **UDFØRT** — den selvstændige `lint`-kørsel er fjernet.
- **CVE-scanning** — ❌ **IKKE en ren sammenlægning.** `audit:deps` blokerer advisories med høj og kritisk alvorlighed (ved kørsler, der ikke er PR'er, og ved pull requests, der ændrer et afhængighedsmanifest) samt ufuldstændige audits på tværs af alle fem lockfiler. `check:vuln-ratchet` (osv) fejler ved en _regression_ i forhold til den indcheckede baseline og afviser manglende målinger, når de kræves. Behold begge for at bevare den faste npm-alvorlighedsgrænse, uafhængige auditkvitteringer for pakker og OSV-baselinekontrollen.

### Undtagelser for afhængighedsadvisories

`config/quality/dependency-audit-exceptions.json` indeholder de advisories, som `audit:deps` og
`check:vuln-ratchet` tilsidesætter, mens en rettelse ikke kan lande (`scripts/lib/dependency-audit-exceptions.mjs`).
En post angiver én pakke under én version, de GHSA-id'er, den dækker, de dev-forældre, der må
kræve den, en `expiresAt`, en tracking-issue og årsagen. En post gælder kun, så længe:

- alle kopier af pakken under rettelsen i den pågældende lockfil er `dev: true` og kun kræves af
  de angivne dev-forældre (en produktionssti får gaten til at fejle);
- advisoret er angivet og ikke kritisk (et nyt eller kritisk advisory blokerer stadig);
- det ikke er udløbet, og de seneste udgivelser i `retireWhenLatest` endnu ikke afhænger af den
  rettede major-version.

Tilføjelse eller forlængelse af en post er ejerens beslutning. Aktuel post: `tar` under 8.0.0 (#21921).

- **Cyklusdetektering** — ✅ **UDFØRT** (#15159 G-01/G-02). Den gamle tekst her kaldte `check:cycles` den "grønne, kuraterede" gate og begrundede, at den skulle forblive blokerende, fordi `check:circular-deps` (dpdm) rapporterede 91 cyklusser. Den grønne status var en **falsk grøn**: `check:cycles` scannede 5 undermapper (450 filer), matchede kun statiske `import|export … from` og bortfiltrerede alle `@/`- og `@omniroute/open-sse/`-specifikatorer, så den kunne ikke se de dynamiske import- og aliascyklusser, der dominerede repositoriet. Rettet: gaten gennemgår nu `src` + `open-sse` (5023 filer), indsamler specifikatorer fra TypeScript-AST'en (så `import("…")` tæller, mens `typeof import("…")` i typeposition ikke gør), og resolver tsconfig `paths`. Den finder **14** cyklusser, ikke 0. Da 14 eksisterende cyklusser ikke kan rettes i en gate-PR, er `check:cycles` nu en **ratchet** (`--ratchet`, loft `metrics.cycles.value = 14` i `quality-baseline.json`, `direction: down`) — den blokerer enhver _regression_, og antallet kan kun falde. CI kører `npm run check:cycles:ratchet`. Nedbringelsen følger med **A-01**. `check:circular-deps` (dpdm) forbliver vejledende som en bredere second opinion.
- **Kompleksitet** — ✅ **UDFØRT** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): én ESLint-gennemgang, optælling efter ruleId, så cyklomatisk kompleksitet+max-lines og kognitive baselines forbliver uafhængige; individuelle `check:complexity` / `check:cognitive-complexity` bevares til lokal `--update`.
- **`/api`-beskyttelse mod hallucinationer** — ✅ **UDFØRT** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): én FS-opgørelse over `src/app/api`, openapi-routes + docs-symbols rapporterer stadig uafhængigt; de individuelle checks bevares til lokale kørsler.
- **`check:node-runtime` kører i 11 jobs** — ⚠️ **lav ROI.** Hvert job er en separat runner, og checket tager <1s; den samlede besparelse er ~10s, mens man mister en billig guard pr. job. Ikke besværet værd.
- **`typecheck:noimplicit:core` på CI lint** — ✅ **fjernet fra lint-jobbet** (var vejledende `continue-on-error`); den blokerende typesurface er `typecheck:core` + `check:type-coverage`. Det lokale script er bevaret.

### Skift / beslutning (operatørpolitik)

- `check:openapi-security-tiers` (vejledende) — ❌ **kan ikke skiftes rent.** Det afslutter med 0, men advarer om, at flere `traffic-inspector`-ruter under `LOCAL_ONLY_API_PREFIXES` mangler annoteringen `x-loopback-only: true`. Håndhævelse kræver først, at disse annoteringer tilføjes til `openapi.yaml`.
- `typecheck:noimplicit:core` (vejledende) — er i vid udstrækning overflødiggjort af den blokerende `check:type-coverage`-ratchet. Skift til en ratchet, eller fjern den redundante anden `tsc`-gennemgang.
- `test:vitest:ui` (nu **blokerende**) — eksisterende fejl er eksplicit udelukket i `vitest.config.ts` med tracking-kommentarer som `// #8618`; nye fejl får jobbet til at fejle.
- `check:secrets` (gitleaks, blokerende ratchet fastfrosset ved 3 dokumenterede falske positiver) — tillad de 3 for at nå 0, eller nedgrader til vejledende. Overlapper GitHubs native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (blokerende, søger i PR-tekstens prosa) — høj risiko for falske positiver; svækker håndhævelsen af Hard Rule #18, hvis det fjernes, så dette er et reelt politikvalg.
- `semgrep` (selvstændigt vejledende) — overlapper CodeQL for OWASP-familierne; forbind dens baseline til en ratchet, eller fjern den.

## Relateret dokumentation

- Forsyningskæde (herkomst, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — nøglesæt paritetsport

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). Sammenligner bladnøglesættet for hver `src/i18n/messages/<locale>.json` med `en.json` og fejler på ethvert fraværende eller ekstra blad, uanset hvornår nøglen blev tilføjet. `__MISSING__:` pladsholdere tæller som tilstede (deres indhold er ratio-portens forretning). Det er det absolutte komplement til de to diff-based/percentage porte: `check-ui-keys-coverage` gennemtvinger en 80 % etage pr. lokalitet (43 fraværende nøgler ud af ~ 13.000 læser stadig 99,7 %), og `check-new-key-coverage` bedømmer kun de nøgler, en PR tilføjer til `en.json`. En lokalitetsbatch genereres fra `en.json` den dag, hvor dens gren skæres og oversættes i dagevis, mens basen bliver ved med at tilføje nøgler; batchen PR tilføjer ingen nøgle selv, så begge søskende forblev stille, da batch 1 (#13044) landede 43 nøgler kort i ni lokaliteter og batch 2 (#13660) 10 nøgler kort i otte (2026-09-15). Ret en rød med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; et `extra` -blad betyder, at kilden droppede det — `sync-ui-keys` dropper det (`--prune-extra`, standard). `--warn` rapporterer uden fejl. `--catalog=cli` kører den samme sammenligning over `bin/cli/locales` (`npm run i18n:check-keys:cli`); begge trin lever i job `i18n-ui-coverage`. Den absolutte kontrol er kun frigivelsestilstand: en funktion PR ser `SKIP reason=pr-mode` og rettelsen kører i udgivelsesopdateringen eller en oversættelsesbølge, aldrig i en funktion PR; en PR, der ændrer lokalitetskataloger, har hver af dem bedømt ud fra flettebasen i stedet (se "To tilstande" under job `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n gate

Søskende til `check-ui-value-drift`. At man fanger en engelsk værdi, der var** omskrevet** mens dens oversættelser blev efterladt; denne fanger en engelsk nøgle, der var** tilføjet** mens nogle lokaliteter aldrig modtog det.

`check-ui-keys-coverage` kan ikke se denne klasse: den håndhæver en procentdel pr. lokalitet, og elleve fraværende nøgler ud af ~ 13.000 efterlader dækning på 99,9 %. En procentdel pr. sprog kan ikke udtrykke "denne funktion er sendt uoversat" — en hel funktion kan lande i en ny lokalitet uden tekst og aldrig flytte nummeret.

Hændelsen den koder: Fase 3 af Orchestration Canvas oversatte sine elleve nøgler på tværs af de 42 lokaliteter, der eksisterede på det tidspunkt. Timer senere tog den EU-sprogede batch (#13044) repoen til 51 lokaliteter, og de ni nytilkomne (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) modtog dem aldrig. `deepMergeFallback` erstatter engelsk med en fraværende nøgle, så fejltilstanden var uoversat UI snarere end blank UI — real, og tavs af konstruktion.

Ligesom sin søskende er det** diff-bevidst** , sammenligner engelsk ved flettebasen med arbejdstræet, så allerede eksisterende huller forbliver frosne, og porten behøvede ingen migrering for at tænde.

**En `__MISSING__:<english>` markør opfylder den ikke (siden 2026-09-17).** Det plejede at være den dokumenterede udskydelse — køretiden falder tilbage til korrekt engelsk — indtil otte funktioner PRs den 2026-09-16 tilføjede 61 nøgler og stemplede markøren ind i alle 65 lokaliteter i stedet for at oversætte: denne gate accepterede hver enkelt, intet blokerede PRs, og den blokerende real-translation ratio gate, og den blokerende real-translation ratio gate, så %f 3, spidsen for udgivelsesforholdet >. 2,5 % + 0,5). En markør bedømmes nu som en fraværende oversættelse. Udgivelsestilstand kun siden 2026-11-13: en funktion PR ser `SKIP reason=pr-mode`, og ved udgivelsen PR (`BASE_REF=origin/main`) bedømmer porten hver tast, cyklussen tilføjet. Ret en rød i udgivelsesopdateringen eller en translationsbølge med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, eller alle lokaliteter parallelt med `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, nægter at starte uden `OMNIROUTE_TRANSLATION_*` env). En nøgle, der skal forblive engelsk (et fastgjort product/engine/flag -navn) hører hjemme i `scripts/i18n/untranslatable-keys.json`, aldrig bag en markør. `vi` forbyder markører direkte (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkeret-test gate

En fil i `vitest.config.ts` `exclude` liste er en test, der ikke kører, og den ligner dækning for den, der læser træet. 62 filer akkumuleret bag kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Udgave #8618 blev lukket den 2026-08-11, mens listen, den sporede, voksede fra 45 poster til 62, hvor hver ny arvede en kommentar, der pegede på et dødt problem. Da listen endelig blev målt fil for fil (#13204),** 51 af de 62 gik imod det nuværende træ uden kildeændring** .

Gaten kræver enhver udelukkelse, der løser sig til en rigtig fil, for at (a) navngive et sporingsproblem og (b) vises i `config/quality/vitest-exclusions.json` med dens målte status, så tilføjelse af en er en revideret forskel i en dedikeret fil i stedet for en linje mere i et 60-indgange array. Det gentager bevidst ikke de udelukkede tests —, der koster ~ 10 minutter og hører til i et periodisk job; lagerregistreringerne, hvornår hver sidst blev målt.
