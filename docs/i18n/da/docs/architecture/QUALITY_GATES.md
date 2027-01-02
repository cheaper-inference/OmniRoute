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

## Portbeholdning og udførelsesprofiler

### Kandidatoptagelse

CI og Quality Gates-arbejdsgangene udsender hver især en stabil dom: `Gate / CI` og `Gate / Quality`. Deres versionerede optagelsespolitik opregner hvert opstrømsjob efter behov eller rådgivende. Et relevant påkrævet job skal lykkes: manglende, annulleret, sprunget over, afventende og ukendte resultater kan ikke etablere PASS. En gyldig docs-only eller catalog-only klassifikation kan gøre en kodebane uanvendelig; en PR uden kode skylder så `test-doc-pinned` jobbet (betingelse `pr-without-code`) i stedet; et udkast til PR er ikke en accepteret kandidat. Et `hotfix` mærke giver ikke afkald på beviser.

Begge arbejdsgange dækker PRs til main/release grene, push til `main`, manuel afsendelse og merge-group begivenheder. Push, afsend og flet-gruppe køre hele udvalget. Skub til `release/**` starter dem ikke (2026-10-18): hver ændring kørte allerede matrixen på sin PR, og den fusionerede kombination er Release-Greens job (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks og fusionsgrupper bruger hostede løbere til job, der ellers vælger selvhostede løbere; tilstrækkelig hostet kapacitet skal verificeres før udrulning.

En almindelig PR kører det hurtige udvalg. `full-code`-banerne i adgangspolitikken (pakkeartefakt, Electron smoke, Bun SQLite, økosystem- og protokolklienter) kører kun på et Mergify-køudkast eller på en fuld kørsel: `gh workflow run ci.yml --ref <branch>`. Integrationspakken (`test-integration`, to shards) forlod disse baner 2026-11-28 og kører på hver klar kode PR: mens den kun kørte i omni-queue batchen, var en PR, der brød en integrationstest, grøn i sig selv og rød i batchen.

Browser E2E (`test-e2e`, ni shards, condition `e2e-surface`) forlod dem på 2026-11-29 af samme grund: #21442 ændrede en dashboard-modal, sprang over E2E på sin egen CI og fejlede en spec i omni-queue-batchen. En fuld kørsel kører det stadig for hver diff med kode, der ikke kun er test. En klar PR kører det, og `Gate / CI` kræver det, når diffen rører E2E overfladen; andre PRs spring det over. Overfladen er én klassificeringsudgang, `e2eSurface` (`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), aflæst af både jobbets `if` og optagelsesbetingelsen. Den læser, hvad PR ændrer oven på basisspidsen: filerne i fletningen begår kørselstjek ud mod dens første forælder (`scripts/quality/pr-merge-files.mjs`, bestået med `--e2e-surface-from`). De andre flag læser `base.sha..head.sha`, og på en PR bag dens base viser den diff også, omvendt, hvad basen har ændret sig siden forgreningspunktet (#21344, 103 commits bag: 333 filer mod 8). Når flette-commit-listen ikke kan læses, er `e2eSurface` `true`. Overfladen:

- grænsefladen: `ui`-ændringsdomænet (`src/app/(dashboard)/**` og `src/shared/components/**`), resten af `src/app/**` uden `src/app/api/**` og uden rutebehandlerne (siderne uden for dashboardet, layouterne, `globals.css`, fejlsiderne) og det sælgende kit `packages/ui-kit/**`, i hvert tilfælde uden deres tests og dokumenter;
- posterne hver side går igennem: `src/proxy.ts` og `src/server/authz/**` (authz-pipelinen bestemmer adgangen til hver side, vejen til `/login` inkluderet), `next.config.*`, `postcss.config.*`, `package-lock.json` (en bump af `next`, `react` eller `@playwright/test` ændrer appen eller suitens egen runner), `src/i18n/request.ts` og `src/i18n/routeNamespaces.generated.json` uden deres tests og dokumenter;
- suitens egne filer: `tests/e2e/**` uden `*.test.*`-filerne der (`ecosystem`, `protocol-clients` og `system-failover` hører til andre job; Playwright's `testMatch` er `**/*.spec.ts`, så det, der tæller, er specifikationerne og modulerne ved siden af dem, som de importerer), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` og `scripts/dev/run-next-playwright.mjs` (serveren Playwright starter).

Udeladt med vilje, så sådan en PR opfylder stadig E2E specifikationerne først i omni-queue batchen:

- `package.json` alene: dens scripts ændres ofte og ændrer ikke appen (en afhængighedsbump ændrer også `package-lock.json`, som tæller);
- `public/**`: statiske filer serveren tjener som de er;
- `src/i18n/messages/**`: en katalog-kun diff er ikke kode, så den build, som E2E jobbet skal bruge, kører ikke for det, og oversættelsesbølgen hører til udgivelsen;
- delte kroge og lagre uden for disse stier: intet stipræfiks afgrænser dem uden en importgraf;
- backend-kode: `src/app/api/**` og hver næste rutehandler (`route.ts`, `.tsx`, `.js`, `.mjs`) andre steder under `src/app/**`, såsom `src/app/a2a/route.ts` og `src/app/healthz/route.ts`. En handler under `src/app/(dashboard)/**` forbliver i `ui` domænet.

PRs, der skylder de ni shards før `Gate / CI` siden denne betingelse, foruden har PRs på overfladen:

- frigivelsen PR til `main`, når den forlader udkast: dens flette-commit bærer hele cyklussen;
- sync-back PRs (`main` ind i den næste `release/vX.Y.Z`), hvis fletning bringer en grænsefladefil eller en af posterne ovenfor;
- robotten PR fra `chore/derived-refresh`, når den ændrer `config/quality/e2e-timings.json`.

Hver JSON-kvittering identificerer den udtjekkede SHA, arbejdsgang og forsøg. CLI afviser en checkout/event SHA-uoverensstemmelse. Workflow-tests binder politikmedlemskab til domsjobbets `needs` liste, så en ny eller fjernet bane kan ikke stille forsvinde. Kvitteringerne dækker deres egen arbejdsgang, ikke udgivelse, implementering eller det interne i en eksisterende rådgivende scanner. Aktivering af begge kontrolnavne i grenregler er en separat administrativ ændring; tilføjelse af disse job beskytter ikke i sig selv en filial.

### Flet kø

> **2026-11-19: Mergify-fletningskøen er trukket tilbage** (ejers beslutning). `.mergify.yml` definerer ikke længere en kø og afviser Mergify-kommandoer, der flettes eller omskriver en pull-anmodning. Release PRs flettes i hånden under repository-regelsættet "Kræv grønne porte på den aktive udgivelse" (`Gate / CI` + `Gate / Quality`) indtil omni-queue kører i live mode, og gennem omni-queue derefter ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Workflow-håndteringen af Mergify-kladder beskrevet nedenfor er stadig i `ci.yml` og `quality.yml`, men der åbnes ikke mere Mergify-kladder.

`queue` etiketten sender en PR til Mergify-køen (`.mergify.yml`). Mergify åbner et udkast til PR på en `mergify/merge-queue/`-gren, CI kører hele markeringen der, og den originale PR smelter sammen, når `Gate / CI`, `Gate / Quality` og `Merge integrity (changelog + generated skills)` passerer.

Efter en dekø stiller et push ikke altid PR i kø. Kommenter `@mergifyio queue` på det.

### PR title/body redigerer og retargets

`ci.yml`, `quality.yml` og `api-route-typecheck.yml` lytter til `pull_request` `edited`-begivenheden, som GitHub sender efter to forskellige ting:

- **Et grundskifte** (et retarget, som ved enhver frigivelses-frysning). Arrangementet bærer `changes.base`. Kørslen bruger den delte samtidighedsgruppe, så den annullerer den uaktuelle kørsel på den gamle base. Ligesom en `synchronize` tester den GitHub's testfusion af PR, men et retarget genopbygger ikke altid den sammensmeltning: ved frigivelses-frys holder GitHub en yngre end 12 timer, og kørslen tester den gamle base igen. `scripts/release/rehome-open-prs.mjs` venter på de 12 timer, og dens `--recheck` viser den PRs hvis CI sidst kørte på den gamle base. Reglen er i `scripts/release/lib/test-merge.mjs`.
- **En titel eller brødtekstredigering** (`changes.title` eller `changes.body`, ingen `changes.base`). Bots laver flere pr. pull-anmodning: Mergify skriver sin køoversigt i sine udkast, CodeRabbit sin oversigt, Blacksmith-appen sin sidefod. En sådan kørsel tager sin egen samtidighedsgruppe (`-metadata-edit-<run_id>`), så den kan ikke annullere den rigtige kørsel på samme hoved, og hvert job springes over, `Merge integrity` inkluderet. Løbet afsluttes `skipped`.

En `edited`-begivenhed, der navngiver ingen af ændringerne, kører alt.

De to kontroller, der læser teksten, kører igen på en titel eller brødtekst, i en lille egen arbejdsgang, `pr-metadata-checks.yml` (check `PR metadata checks`): `check-ai-attribution.mjs` på titlen og brødteksten og `check-pr-evidence.mjs` på brødteksten. Den springer udkast og lukkede pull-anmodninger over. Ingen grenregel eller kø kræver det, og det ændrer ikke dommen i `Gate / CI`: en pull-anmodning, der er rød der på grund af sin krop, har stadig brug for et skub efter redigeringen.

Et oversprunget job navngives efter dets ikke-evaluerede `name:`-udtryk, så hvert job, hvis check en forbruger læser efter navn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) har et udtryksnavn. Det overspringede job i en redigeringskørsel tager aldrig det påkrævede navn, og den rigtige kørsels kontrol forbliver den nyeste af dette navn for grenreglerne, Mergify og omni-queue. En oversprunget check med det påkrævede navn ville læses som overført til filialreglerne og som mislykkedes til Mergify, som satte #18961 i kø på en (2026-11-04). omni-queue lader ikke en kørsel, der afsluttede `skipped` erstatte de rigtige løb på det hoved ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Kontrakten er fastgjort af `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` og `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Beholdt bevis i acceptreduceren

`scripts/quality/validate-release-acceptance.mjs` reducerer en leveret plan og dens manifester; det fastslår ikke, at planen dækker hele frigivelsesrørledningen. Dens rapporter angiver eksplicit `releaseAcceptance: false`, selv når planen er `VERIFIED`. `release-acceptance.yml` arbejdsgangen bruger stadig skyggearmaturer, ikke rigtige build-, pakke-, boot- eller kampagnekvitteringer.

CLI kræver `--evidence-root` for at verificere bevarede beviser. Filer løses som `<evidence-root>/<artifact_id>/<member>` og hash som SHA-256. En PASS-post uden beviser, en manglende eller ændret fil, en usikker sti eller et symlink forhindrer verifikation. Manglende filer svarer ikke til tomme vellykkede logfiler. Eksisterende SHA/run/attempt-checks forbliver uafhængige: matchende bytes kan ikke redde en forældet kvittering. Filintegritet er ikke bevis for eksekveringsægthed eller artefaktpromovering.

### Statisk scanningsbeholdning

Den versionerede npm-alias opgørelse og statisk scanning medlemskab live i `config/quality/gate-manifest.json`. Kør `npm run check:gate-manifest` for at validere scriptnavne og nøjagtige kommandoer mod `package.json`; tilføjelser, fjernelser og kommandodrift fejler både den lokale hook og ændringsklassifikationsjob i CI. Et alias er ikke et workflowjob, matrixforekomst eller testcase: Disse tællinger må ikke præsenteres som udskiftelige.

Brug `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list` til at inspicere de valgte aliaser uden at udføre dem. Løberen kalder npm-indgangspunktet, så dets kørselstid (inklusive Bun hvor konfigureret) bevares. Manifestet registrerer aliaser uden for disse profiler som separat påkaldt, og vedligeholdelseskommandoer er forbudt i skrivebeskyttede scanningsprofiler.

Disse profiler dækker kun den statiske scanning. De attesterer ikke produkttest, dækning, emballage, eksterne kontroller eller en kandidats fulde accept af frigivelsen. Workflowadgang bruger de sammenkædede `config/quality/admission-policy.json` og `scripts/quality/admission-verdict.mjs`. Frigivelsesobservatørprofiler forbliver adskilte; inspicere deres gældende checks og kvitteringer uafhængigt. Den fulde observatørs statiske kommandoer er deklareret i `config/quality/release-green-static-profile.json`, inklusive `audit:deps`, mutationstestvalg og translationstjek. Indlæseren validerer npm-kommandoer mod package.json og modellerede CI/Quality-erklæringer; den afviser drift i stedet for at udføre shell-tokens som argumenter. Påkrævet scanner SKIP/INCOMPLETE output kan ikke etablere PASS. Profilen registrerer sine eksterne ekskluderinger og erstatter ikke hostet dækning, testmatricer, pakke- eller implementeringsbeviser. Prosaopgørelsen nedenfor er en reference, ikke et bevis på, at en port rent faktisk kørte.

Scripts lever under `scripts/check/` (policy gates) og `scripts/quality/` (ratchet engine). CI kilden til sandhed er `.github/workflows/ci.yml`.

### Slip PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` supplerer CI på main/release PRs, skubber til `main`, sender og fusionerer grupper. PRs bruger stifiltrerede hurtige kontroller. Den permanent deaktiverede dubletversion blev fjernet; de rigtige build/package/boot-checks forbliver i CI. Enhedspakken og vitesten kører kun i CI (`Unit Tests (N/16)` og `Vitest`).

| Job                                              | Omfang                                                                                                                   | Blokering            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs og docs-all                                                                                 | Ja                   |
| `Fast Quality Gates`                             | Kode PRs; de statiske kontroller ingen ci.yml-job kører, ny-kode skralde, TS7 skralde, glemte søskendetests (rådgivende) | Ja                   |
| `Impacted unit tests (TIA shadow)`               | Kode PRs; enheden tester ændringernes indvirkning som bevis for #8084 (uden for `Gate / Quality`)                        | Ingen                |
| `Merge integrity (changelog + generated skills)` | Ikke-udkast PRs; changelog og genereret færdighedssynkronisering                                                         | Ja, inklusive gafler |

#### Glemt søskendetests rapport

`npm run check:forgotten-sibling-tests` kører som et rådgivende trin for `Fast Quality Gates` og genbruger importresolveren bag test-impact map. For hvert ændret produktionsmodul rapporterer det deterministiske `changed module/symbol -> static consumer -> candidate sibling test` kæder, når kandidattesten er fraværende i pull-request diff. Markdown-resuméet og JSON resultatet bevares som `forgotten-sibling-tests`-workflow-artefakten til kalibrering før enhver blokerende udrulning.

Tønde-reeksport og dynamisk import er kun opløsningsdiagnostik; de skaber aldrig et blokerende fund. Anmeldte undtagelser lever i `config/quality/forgotten-sibling-allowlist.json`. Hver post skal navngive forbruger- og kandidattesten, give en specifik begrundelse og linke et GitHub problem eller pull-anmodning. Forkert indgange mislykkedes lukket. Undtagelser kan ikke undertrykke en slettet kandidattest eller en diff, der tilføjer `.skip`/`.todo`; påstandssvækkelse og anden maskering forbliver ejet af den uafhængigt blokerende `check:test-masking` port.

### Job: `lint`

Kører for kodeændringer i tilladt PRs til `main` eller `release/**`. Blokke smelter sammen ved fejl.

| Script (`npm run ...`)            | Validerer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Blokering                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js versionen er inden for det understøttede område                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:cycles`                    | Cirkulær import på tværs af hele `src/` + `open-sse/` (AST-baseret, tsconfig `paths` løst). Bare udgange 1, når der eksisterer en cyklus (fail-closed siden #15281) og viser SCCs. `check:cycles:ratchet` (hvad CI kører) blokerer, når antallet overstiger `metrics.cycles`-loftet i `quality-baseline.json` — i øjeblikket 14, `direction: down`, så det kan kun falde (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja (skralde)                               |
| `check:boundary`                  | `open-sse → src`-kobling: unik fil-til-fil-import fra motoren til appen (`scripts/quality/measure-boundary.mjs`; kantlisten er v4 core/module-split afhjælpningsefterslæbet). Bare =-rådgivningsrapport (samme som `quality:boundary`). `check:boundary:ratchet` (hvad CI kører, også i `quality.yml` fast-gates skraldeløkken) blokerer, når antallet overstiger `metrics.boundaryOpenSseToSrc` loftet i `quality-baseline.json` — seeded ved de målte 771, `direction: down`; `--update` sænker det kun; base-relativ på PRs (`--base-ref`, se nedenfor)                                                                                                                                                                                                                                                                                                                                                                                      | Ja (skralde)                               |
| `check:route-validation:t06`      | Zod skemaer til stede på alle ruter (Tier 6-politik)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:any-budget:t11`            | `@ts-expect-error // any` antallet overstiger ikke budgettet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:provider-consistency`      | Hver udbyder i `providers.ts` har en matchende post i `providerRegistry.ts` (og omvendt inden for tilladelseslisten)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:model-lifecycle`           | De tre håndvedligeholdte routingtabeller forbliver i overensstemmelse med det indtjekkede livscyklus-øjebliksbillede (#11503): `FITNESS_TABLE` (`taskFitness.ts`) scorer ikke noget pensioneret id, som `REGISTRY` kan dirigere; hvert `BUILT_IN_ALIASES` mål er til stede i `REGISTRY` og fraværende fra det pensionerede-id-øjebliksbillede; alle tilbagetrukne id'er, der stadig er i `REGISTRY` videresendes eller vises i `allowedRetiredInCatalog`; og ingen `DEFAULT_DEGRADATION_MAP` kilde eller -mål vises tilbagetrukket i det øjebliksbillede. Dette beviser ikke, at en model i øjeblikket betjenes af en live upstream. Offline — sammenlignes med `config/quality/model-lifecycle.json`, opdateret manuelt med `npm run quality:refresh-model-lifecycle` (netværk; ikke tilsluttet CI). `allowedRetiredInCatalog` er en nedbrændt skralde: Tilføj kun en post med et sporingsproblem.                                             | Ja                                         |
| `check:fetch-targets`             | Hver `fetch("/api/...")` i `src/` på klientsiden løses til en rigtig `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:deps`                      | Alle `npm install` -able deps på tværs af hver `package.json` i repoen er i `dependency-allowlist.json`; nye unpinned eller slopsquatted pakker markeret                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `audit:deps`                      | npm revision af alle fem uafhængige låsefiler (root, Electron, OpenCode plugins v1/v2 og provider). Høje og kritiske meddelelser blokerer en pull-anmodning, der ændrer en `package.json` eller `package-lock.json` af disse rødder, og hver ikke-PR-kørsel (den natlige Release-Green åbner base-rød); andre pull-anmodninger får en advarsel. Gennemgået, udløbende undtagelser i `config/quality/dependency-audit-exceptions.json` (delt med `check:vuln-ratchet`) kan dække anførte, ikke-kritiske meddelelser om en dev-only-pakke; se "Undtagelser vedrørende afhængighedsrådgivning" nedenfor. Manglende eller mislykkede revisioner er INCOMPLETE og blok. Per-scope låsehash og rapporter bevares.                                                                                                                                                                                                                                     | Ja                                         |
| `check:lockfile`                  | Integritet af hver sporet `package-lock.json` (root, Electron og OpenCode-pakkerne) — https-registrering, integritets-hash, adresser, der matcher pakkenavnet, ingen host-tilsidesættelser                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:licenses`                  | SPDX-licenstilladelsesliste for produktionsafhængigheder                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:tracked-artifacts`         | Ingen byggeartefakter/committerede `node_modules` symlinks (kører også i husky pre-commit; pre-push er bevidst let — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `check:ai-attribution`            | Ingen AI/bot `Co-Authored-By` trailer eller AI-generations footer i PR commits, titel eller body — Hard Rule #16 `commit-msg` i `quality.yml` fast `main` gates loop for PR→ `release/**` — læser begivenhedens nyttelast, no-op off PRs — og et PR-kun trin i `ci.yml` PR den menneskelige →; medforfattere tilladt #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja (hvis relevant)                         |
| `check:vitest-exclusions`         | Hver Vitest-ekskludering navngiver et sporingsproblem og vises i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:file-size`                 | Kildefiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) forbliver inden for `cap` og testfiler (`*.test.ts(x)`) inden for `testCap`; filer frosset i `file-size-baseline.json` (`frozen` / `testFrozen`) må ikke vokse forbi deres registrerede størrelse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:error-helper`              | Fejlsvar i executors/handlers bruger `buildErrorBody()` / `sanitizeErrorMessage()` (hård regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `check:migration-numbering`       | Migrationsfilnavne: den gamle `001`–`241`-serie er frosset, og nye filer er `YYYYMMDDHHMMSS_<description>.sql`. Mod PR basen afviser den en fjernet migrering, en omdøbt uden en kompatibilitetspost og en ude af orden eller redigeret, hvis endelige skema ikke pendler. Kører også i husky pre-commit hook, når commit iscenesætter en fil under `src/lib/db/migrations/` (kun navne, dubletter og den frosne serie; sammenligningen med basen forbliver i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:public-creds`              | Ingen bogstavelige OAuth `client_id`/`client_secret` eller Firebase-webnøgler uden for `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:db-rules`                  | Ingen rå SQL uden for `src/lib/db/` moduler; ingen tønde-import fra `localDb.ts` (Hårde regler #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:known-symbols`             | Udbydere, routingstrategier og oversættere, der er registreret i deres afsendelsestabeller, matcher filerne på disken — ingen forældreløse eller ikke-erklærede symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:route-guard-membership`    | Hver rute, der afføder en underordnet proces, er klassificeret efter `isLocalOnlyPath()` (Hårde regler #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:test-discovery`            | Hver `*.test.ts` / `*.spec.ts`-fil i repoen indsamles af mindst én testløber (ratchet: forældreløse liste i `test-discovery-baseline.json` kan kun krympe)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test` fil under `tests/unit` registrerer en test, rammer en `await` på øverste niveau og registrerer derefter mere (#18045; skralde: `test-tla-order-allowlist.json` kan kun krympe)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:agent-skills-sync`         | Genererede agentfærdighedsartefakter matcher deres kildekatalog (ingen drift). Frigivelsestilstand kontrollerer alle færdigheder; en funktion PR (`pr` tilstand) kontrollerer kun de færdigheder, hvis genererede tekst den redigerer — se [Genererede filer og afledte basislinjer](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja (hvis relevant)                         |
| `check:provider-asset-provenance` | Udbyder logos/assets har en registreret herkomstpost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `lint:json`                       | JSON config-filer parser og opfylder repo lint-reglerne                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `typecheck:core`                  | TypeScript-kompilering uden fejl (kun rådgivende advarsler)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `typecheck:noimplicit:core`       | Strenge `noImplicitAny` — fremadskuende; mange allerede eksisterende opkaldswebsteder har stadig brug for annoteringer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | **Rådgivende** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped til `src/app/(dashboard)/**` (#7033) — `typecheck:core` kurerede tilladelsesliste med 27 filer inkluderer ikke noget dashboard TSX, og `next build` typechecker det heller aldrig (`next.config.mjs` sætter `ignoreBuildErrors: true`), så forældreløse identifikator-regressioner der (#6625/#6909) var usynlige for CI. Forskelle i forhold til en fastfrosset per-file/per-TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`, samme forældede håndhævelsesmønster som `check:known-symbols`) — kun NEW fejl ud over den baselined count fejler porten; skralde ned med `--update` når en allerede eksisterende fejl er rettet.                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:build-typecheck`           | Hele-app produktionstype check over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), overfladen `typecheck:core`'s tilladelsesliste med 27 filer og dashboard-porten dækker ikke. Forskelle mod `config/quality/build-typecheck-baseline.json`; en ny eller forhøjet tælling pr. (fil, kode) mislykkes, en lavere tælling beder dig om at skralde. `--update` nægter, mens kørslen indeholder et nyt eller hævet par, medmindre `--force-regressions` er bestået, og nægter en nyligt dæmpet fil, medmindre `--force-nocheck` er bestået, så at udvide basislinjen for at blive grøn og give en permanent stilhed er to separate bevidste handlinger. En bar `--force` afvises. Scanner også build-omfanget for `@ts-nocheck` mod `config/quality/ts-nocheck-baseline.json`, fordi en fil, der bruger det, rapporterer ingen diagnostik overhovedet og ellers ville være usynlig for enhver gate. | Ja                                         |

#### To typecheck-programmer svarer forskelligt

`typecheck:core` og `check:build-typecheck` kompilerer forskellige programmer under forskellige muligheder, og den samme fil kan være ren i den ene og fuld af fejl i den anden.

`tsconfig.build.json` sætter `"strict": false`, så `noImplicitAny` er slået fra. Kernekonfigurationen kompilerer en kureret tilladelsesliste på 27 filer med strengere muligheder og følger hver posts importgraf, så filer, der aldrig vises i byggeprogrammet, bliver stadig tjekket der.

Konsekvensen har betydning, når man skal vurdere, om en fil er maskinskrevet:** nul diagnostik under `check:build-typecheck` betyder ikke nul** . Fjernelse af `@ts-nocheck` fra 26 filer viste 23 af dem rene i byggeprogrammet; 16 af dem dukkede op omkring 120 implicitte fejl i den strenge. Kontroller begge, før du kalder en fil ren.

### Job: `quality-gate`

Kører efter `lint` (den læser fnugjobbets ESLint-rapport), parallelt med unit shards og `test-coverage`: den venter ikke på dækning. Blokke smelter sammen ved fejl.

| Manuskript                   | Validerer                                                                                                                                                              | Blokering                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Udsender `quality-metrics.json` (ESLint warning/error tæller fra fnugjobbets rapport, OpenAPI og i18n UI dækning; ingen dækningsrapport i dette job)                   | Ja (opstrøms for skralde) |
| `quality:ratchet`            | Hver metrik i `quality-baseline.json` undtagen `coverage.*` er ikke gået tilbage (`--allow-missing --except coverage.`; ESLint advarsler ≤ baseline)                   | Ja                        |
| `check:duplication`          | Kodeduplikering (jscpd@4) overstiger ikke baseline i `quality-baseline.json`                                                                                           | Ja                        |
| `check:complexity`           | Cyklomatisk kompleksitet på filniveau overstiger ikke grænsen (kerne ESLint `complexity` + `max-lines-per-function`)                                                   | Ja                        |
| `check:cognitive-complexity` | Kognitiv kompleksitet ratchet (`eslint-plugin-sonarjs`) — separat ESLint pass; CI kører begge flettet som det enkelte `check:complexity-ratchets` trin                 | Ja                        |
| `check:dead-code`            | Ubrugte eksporter / filer ratchet (knip) går ikke tilbage i forhold til baseline                                                                                       | Ja                        |
| `check:compression-budget`   | Kompression benchmark budget — per-motor token-besparelsesgulve må ikke falde tilbage                                                                                  | Ja                        |
| `check:type-coverage`        | Procent-type skralde (`type-coverage`) går ikke tilbage; undertager stort set `typecheck:noimplicit:core`                                                              | Ja                        |
| `check:codeql-ratchet`       | Antal åbne CodeQL alarmer går ikke tilbage (læser via `gh api`; yndefuldt-spring over uden token) —-opdateringskadence og manuel trigger: se "CodeQL ratchet" nedenfor | Ja                        |
| `check:type-scale-ratchet`   | Skala af sættype: størrelser under 12 px og `font-bold` i `src/` går kun ned (`typeScaleSubFloorSizes`, `typeScaleFontBold`); også i pre-commit krogen                 | Ja                        |

#### Dækningsskralden kører i `test-coverage`

`coverage.*` metrikken for `quality-baseline.json` bedømmes ikke i `quality-gate`. `test-coverage`-jobbet ("Dækning") bedømmer dem selv, lige efter det trin, der bygger den flettede rapport (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` beholder de metrics, hvis navn starter med præfikset, `--except <prefix>` beholder hver anden metric (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.` læser samleren dækningsoversigten og intet andet: ingen ESLint walk og ingen fnugartefakt, så `test-coverage` afhænger ikke af `lint`.
- Kørslen i `test-coverage` er streng: den har ingen `--allow-missing`, så en `coverage.*` metrik af basislinjen, som rapporten ikke bærer, fejler jobbet. Et filter, der ikke vælger nogen basislinjemetrik (en skrivefejl i præfikset), afslutter 2 i stedet for at sende med nul metrics.
- Hvert mål i basislinjen bedømmes efter nøjagtigt et af de to job; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` læser basislinjen og `ci.yml` og mislykkes, når de to udsnit overlapper hinanden eller udelader en metrik.

Hvorfor splittet: `quality-gate` plejede at vente på, at `test-coverage` kun læste dækningsoversigten, som satte hele jobbet i slutningen af CI kritiske vej, og dens `--allow-missing` forvandlede en fraværende dækningsrapport til en sprunget dækningsknald. De deterministiske skralder kører nu, hvad der end sker med enhedens skår eller med dækningsjobbet. En dækningsregression mislykkes i `test-coverage` jobbet (tjek "Coverage"), ikke længere "Quality Ratchet".

#### Enhedsdækning: sammenlagt pr. shard

Hvert `test-unit` skår folder sin egen rå V8-dækning, og `test-coverage` folder de 16 resultater ind i rapporten, der bestemmer. På hver begivenhed (en pull-anmodning, et push, en omni-queue-kandidat, `merge_group`, en afsendelse):

- hver shard kører suiten med rå V8-dækning, forsegler den (`prepare-v8-coverage.mjs pack`), folder den forseglede artefakt til ét delvist aggregat (`prepare-v8-coverage.mjs merge-shard`, med optagelsen, verifikationen og den fold `prepare` bruger) og uploader den som `coverage-partial-<attempt>-<shard>`. Den partielle bærer det forseglede rå manifest, det blev foldet fra (`pack-manifest.json`, byte for byte). Et grønt skår uploader intet andet; et rødt skår uploader stadig sine råfiler som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vælger producenten af hvert shard med `select-v8-coverage.mjs <receipt> 16 partial` (det seneste forsøg på shard, vellykket, med dets indpakning, fletning og upload trin udført: reglen, de rå artefakter fulgte, under sin egen kvitteringspolitik `v8-shard-partial-provenance-v1`), downloader disse 16 partialer efter artefakt-id, folder dem (`prepare-v8-coverage.mjs combine`) og render med thret-c8-en.

Det mislykkes lukket. `combine` stopper jobbet, før c8 kører, når en partial mangler, er af et andet forsøg, køre eller kandidat, blev ændret (dens pakket eller rå hash), er en rå artefakt under en partial navn, ikke er en kvitteringen valgte, blev slået sammen under en anden checkout root end de andre, eller angiver råmateriale end candi kilden, der er angivet, af kilden, som er angivet, som er angivet. `prepare` og `merge-shard` afviser en partial under navnet på en rå artefakt, og enhver forventet shard skal bringe instrumenteret dækning. Checken i forhold til det forseglede manifest er deklarativt: det beviser, at partialet og manifestet, det bærer, stemmer overens, ikke at partialet blev foldet fra disse råfiler, så en delvis smedet og forseglet igen med et matchende manifest passerer, som en smedet rå artefakt bestået før. `tests/unit/build/v8-shard-partials.test.mjs` og `tests/unit/build/v8-partial-selection.test.mjs` pin afslag; `tests/unit/build/ci-coverage-per-shard.test.mjs` fastgør arbejdsgangen og kører dens trin fra ende til anden.

Målt på de rigtige løb (46251359087 og 46277472990): en partiel vejer 25-29 MB, hvor den rå artefakt af skåren vejede 2,6-2,8 GB. Et skår løber 40-70 s længere: `merge-shard` tager 55-90 s, og den rå upload, den erstatter, tog 15-26 s. Det langsomste skår, der blev målt med sammenfletningen indeni, tog 27,8 minutter, omkring 7 under `test-unit` grænsen på 35 (ved hver begivenhed). Merge-trinnet har to lofter, så en hængt fletning mislykkes trinnet, og sharden beholder stadig sine råfiler: Kommandoen kører under `timeout --kill-after=30s 300` inde i jobbets skal, og trinnets 6-minutters `timeout-minutes` forbliver som runner-agentens bagstopper. Alene agentens loft brændte ikke, da skår 3 af kandidat b156 hang (job 142010779551, annulleret ved jobgrænsen 30 minutter senere). Dens bunke er 2048 MB pr. V8-isolat: Hovedtråden og op til 4 verifikationstråde forbliver inden for løberens 16 GB, hvor 8192 MB hver tillod 40 GB. Tiden kommer tilbage i `test-coverage`: den downloader ikke længere de rå artefakter (126-259 s; 211 MB af partialer i stedet for 21,8 GB), frigiver ikke længere runner disk først (52-147 s; en hostet løber havde 87 GB ledige, før det trin løb den ), og ikke længere kørte + + gate tage 711–764 s; `combine` tog 26-29 s.

**En ændring i tallene.** Per-shard-foldningen stemmer overens med den fulde foldning af hvert rå input på eksekveringstællingen ved hver forskydning af hver funktion (87.079 funktioner sammenlignet på den kørsel, ingen med et andet antal), og så videre udsagn, linjer og funktioner, som var identiske. Det er ikke enigt om, hvordan tilstødende områder er indlejret: flettebiblioteket forbinder tilstødende områder med samme antal ved hvert trin, så indlejringen afhænger af rækkefølgen, som prøver mødes i, og c8 tæller en gren pr. område. På det løb talte per-shard-folden 1.360 flere dækkede grene og 1.359 flere grene i alt: 84,86% blev 84,93% (+ 0,07 point). Det er et engangsskift af metoden, ikke støj: genbestilling af de samme input fra hele fold flyttede dens grenantal med højst 5 ud af 10.838 på en prøve på 159 råfiler. Dækningspallen bevæger sig ikke på grund af det: `coverage.branches` (basislinje 65.08, retning op) fejler kun ved et fald, og `--require-tighten` er rådgivende, mens `_policy.requireTighten` er `false` (hastighedsfasen). Grundlinjen genmåles af udgivelsen, aldrig ved denne ændring.

**Hvordan skiftet blev besluttet.** Indtil switchen kørte per-shard-fusionen i skygge ved pull-anmodninger, ved siden af den fulde fold, og `scripts/ci/compare-v8-coverage-shadow.mjs` sammenlignede de to (artefakt `coverage-shadow-compare`, opbevaret 14 dage). Dens `acceptable` krævede også, at grentotalerne holdt sig inden for den målte ordensstøj (0,05 % af referencen), som indlejringsforskellen ovenfor overstiger ved konstruktion, så switchens kriterium er `equivalent`: de samme input, scripts, funktioner og kildekort, samme antal ved hver offset, og udsagn, linjer og funktioner identiske. Den fulde fold (`prepare`, som `select-v8-coverage.mjs` stadig tjener, når ingen slags er nævnt) og sammenligningen bliver til lokal brug: fold de samme forseglede rå artefakter begge veje og sammenlign.

**Kendt grænse.** En partial bærer ingen transformationsbeviser, så `combine` kan ikke projicere et skærs layout af en kilde over på en andens: den afviser partialer, der er slået sammen under forskellige kasserødder foran (`partial-checkout-roots-differ`). Hostede løbere tjekker ud under én sti, så skårene der adskiller sig aldrig. Lagervariablen, der sender testskårene af en pull-anmodning til de selv-hostede slots (fra siden 2026-10-28) kører dem under forskellige stier: slået til, dækningsjobbet for hver sådan pull-anmodning mislykkes med dette afslag, indtil partialer bærer dette bevis (`docs/ops/RUNNER_BOX.md`).

Et tilfælde er kendt for at ændre eksekveringstællinger: en prøve på funktionsniveau (ingen blokdetalje), der bærer en optælling. V8 rapporterer kun funktioner uden blokdetaljer, når de aldrig kørte, og ingen med et antal optrådte i 171 tusinde rigtige funktionsprøver; den trinvise sammenfletning vil beholde antallet af de første to sådanne prøver, så resultatet vil afhænge af, hvilke prøver der mødes først.

### Job: `quality-extended`

Blandet job, uden jobniveau `continue-on-error`: et trin, der passerer `--ratchet` mislykkes jobbet på en målt regression vs `quality-baseline.json`. Kun `check:circular-deps` og scannerinstallationstrinnet er vejledende (trin-niveau `continue-on-error: true`). De eksterne scannere installeres via `gh release download`; `check:secrets` springer selv over (afslut 0), når gitleaks er fraværende, mens `check:vuln-ratchet`, `check:workflows` og `check:openapi-breaking` fail closed, når deres måling mangler.

| Manuskript               | Validerer                                                                                                                                                                                                     | Blokering                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Ingen cirkulære afhængigheder (dpdm)                                                                                                                                                                          | **Rådgivende**                                   |
| `check:bundle-size`      | Bundens størrelse overstiger ikke hætten; en umålelig størrelse fejler også                                                                                                                                   | **Blokering med --ratchet**                      |
| `check:secrets`          | Hemmelig scanning (gitleaks) — springer over, hvis binær fraværende                                                                                                                                           | **Blokering med --ratchet**                      |
| `check:vuln-ratchet`     | Afhængighedssårbarheder (osv-scanner) regresserer ikke — `--ratchet` fejler som INCOMPLETE (afslut 2), hvis den ikke måles                                                                                    | **Blokering med --ratchet**                      |
| `check:workflows`        | Workflow lint (actionlint + zizmor); missing/broken-scannere, ugyldige rapporter eller manglende ratchet-baseline fejler som INCOMPLETE. Gyldige resultater følger den valgte strict/advisory/ratchet politik | Udførelse påkrævet; zizmor skraldeblokering i CI |
| `check:openapi-breaking` | Offentlig API kontrakt mod fastgjorte hændelsesforpligtelser (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); påkrævet måling mislykkes lukket                         | **Blokering med --ratchet**                      |

#### Hemmelig scanningsdækning og Git-historie

`check:secrets` scanner listen over afgrænsede biblioteker (`SECRET_SCAN_DIRS`) plus, i en midlertidig mappe, de sporede filer ved lagerroden. Listen inkluderer `tests/` og `docs/`. Den midlertidige rodmappe holder `node_modules/` og hver anden mappe ude af gang, så porten forbliver inden for jobbets tidsbudget. En regressionstest mislykkes, når en af disse placeringer udelades fra scanningen. Kendte falske værdier i testarmaturer og dokumentationseksempler er godkendt individuelt i `.gitleaks.toml`, hver med sin årsag; en ny værdi tæller stadig som et fund.

Den fulde Git-historie er** ikke** scannet efter en tidsplan. CI arbejdstræ-scanningen dækker alle sporede steder ovenfor, og pre-commit `--staged` scanningen dækker hver enkelt commits iscenesatte filer, men ingen af dem gør krav på historisk dækning. En tilbagevendende `gitleaks git` historievandring ville genscanne hver historisk klat på hver løbetur, ville have brug for sin egen baseline for testopstillinger, hvis veje har ændret sig, siden de blev begået, og vokser ubundet, efterhånden som historien vokser; at løbende omkostninger ikke blev accepteret for denne port. Hvis der er mistanke om en lækage i historien, skal du køre `gitleaks git` lokalt mod det berørte område og rotere legitimationsoplysningerne.

### Job: `docs-sync-strict`

Kører for dokumenter eller kodeændringer i optaget PRs til `main` eller `release/**`. Blokke smelter sammen ved fejl. `docs-gates` jobbet i `quality.yml` kører også `check:docs-all` for disse ændringer.

| Manuskript                     | Validerer                                                                                                                                       | Blokering                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-gate, der kører de 6 under-gates nedenfor sekventielt                                                                                      | Ja                         |
| ↳ `check:docs-sync`            | CHANGELOG og OpenAPI versionskonsistens, strenge `llm.txt`-spejle, når PR redigerer roden, og fuld spejltjek i frigivelsestilstand              | Ja                         |
| ↳ `check:docs-counts`          | Tæller i prosa (forsørgertal, migrationstal osv.). To tilstande: `pr` på funktion PRs, `release` andre steder — se "Afledte værdier" nedenfor   | Ja                         |
| ↳ `check:env-doc-sync`         | Hver env var i `.env.example` er dokumenteret i en docs-tabel og omvendt                                                                        | Ja                         |
| ↳ `check:deprecated-versions`  | Flagversioner, der udtrykkeligt tilskrives OmniRoute (3.6.x og tidligere). Ignorerer datoer.                                                    | Kun med `--strict`         |
| ↳ `check:doc-links`            | Interne markdown-links i dokumenter løses til rigtige filer (`[text]`/`(path)`-form)                                                            | Ja                         |
| ↳ `check:fabricated-docs`      | Ruter, env vars, CLI kommandoer, hook-navne og filstier citeret i dokumenter findes i kodebasen. Hård port via `--strict`; soft-fail uden flag. | Ja (via `--strict` i CI)   |
| `check:cli-i18n`               | CLI `t()` nøgler findes i `bin/cli/locales/en.json` (begge tilstande); pt-BR / zh-CN / zh-TW paritet med `en.json` kun i frigivelsestilstand    | Ja                         |
| `check:openapi-coverage`       | OpenAPI spec dækker mindst et skraldet gulv af rigtige ruter                                                                                    | Ja                         |
| `check:openapi-security-tiers` | Sikkerhedsniveauannoteringer i `openapi.yaml` er i overensstemmelse med `routeGuard.ts` klassifikationer                                        | **Blokering (én retning)** |
| `check:openapi-routes`         | Hver sti i `openapi.yaml` forvandles til en rigtig `route.ts` (anti-hallucination)                                                              | Ja                         |
| `check:docs-symbols`           | Hver `/api/...` reference i `docs/**/*.md` løses til en rigtig `route.ts` (anti-hallucination)                                                  | Ja                         |
| `i18n translation drift`       | `docs/i18n/**` spejle vs `.i18n-state.json` — rådgivning på PRs (spejle genopfriskes af oversættelsesbølgen), streng på push og om natten       | **Rådgivende** på PRs      |

#### Oversættelsesspejle er afledte filer (PR-tilstand vs udgivelsestilstand)

Oversættelsesbølgen (`docs/i18n-*` / `chore/i18n-*`, inklusive den planlagte `i18n-mirror-refresh.yml`) og udgivelsesopdateringen omskriver oversatte spejle og `.i18n-state.json`. Funktionen PRs, der ændrer root `llm.txt` begår også dens mekaniske kopier. Spejlportene løser deres tilstand gennem `scripts/check/lib/gateMode.mjs` i denne rækkefølge, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, derefter Actions-hændelsen. Local kører som standard til `release`.

- `check:docs-sync` kører hver kontrol i frigivelsestilstand. PR tilstand kontrollerer package.json/OpenAPI versioner, root CHANGELOG overskrifter og erstattede dokumenter. En hovedgren, der er erklæret som oversættelsesskribent i `config/quality/derived-paths/*.json` kører strengt begge spejltjek. En PR, der redigerer `llm.txt` eller dens kopier, kører den strenge `llm.txt` kontrol, og en PR, der redigerer oversatte CHANGELOG spejle, kører den strenge CHANGELOG kontrol. Begge docs-job bruger den første overordnede af Actions PR-fletningsforpligtelsen som diff-basen. Når en PR ændrer roden `llm.txt`, kør `node scripts/i18n/sync-llm-mirrors.mjs` og commit dens output med root-ændringen. For andre PRs tolererer konsistenskontrollen nedarvet `llm.txt` drift, når hvert spejl eksisterer, beholder sin `---` separator og bærer enten rodlegemet eller kroppen, som de fleste spejle deler.
- `check:pr-derived-paths` tillader disse mekaniske kopier sammen med en root `llm.txt`-ændring, når de forpligtede kopier matcher kopimaskinens output fra basisversionerne, inklusive deres lokalitetsoverskrifter. Andre oversættelser følger de eksisterende afledte familieregler.
- Pre-commit hook kører `check-docs-sync.mjs --mode=pr` fordi en almindelig lokal kørsel som standard indstiller til frigivelsestilstand, hvor et gammelt spejl nedarvet fra basen ville blokere hver efterfølgende commit, indtil translationsbølgen løber. Den samme regel gælder for enhver tilstandsbevidst gate, der køres af en Husky-hook, hvor krogen passerer `--mode=pr` og release-mode-kørsler, der giver den strenge dom.
- Spejl-indhold enhedstest (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) —-udgivelsestilstand hævder hver lokalitet. PR tilstanden hævder kun de spejle, der er aktuelle med den engelske kilde i henhold til `.i18n-state.json` (hele fil-hash, eller den optagede sektions-hash for den sektion, teststifterne) og springer de forældede over med en årsag. `target_hash` herkomstkontrollen kører for hver lokalitet i begge tilstande. Friskhed er pr. `##` plus en mellemrumssektion, enheden `run-translation.mjs` hashes; en lang sektion (gate-beholdningen af denne fil er omkring halvdelen af den) betyder, at enhver redigering i den efterlader disse spejle forældede, og deres PR-mode-påstande springer indtil næste bølge. Et anker, som den engelske kilde ikke længere indeholder, falder tilbage til sammenligningen af hele filen.
- `i18n translation drift` — rådgivende om PRs, streng på push, natlig og frigivelsessnit, så et gammelt spejl kan ikke sendes i en release.

`scripts/i18n/sync-llm-mirrors.mjs` (også eksporteret som `syncLlmMirrors()`, med `--dry-run`) omskriver `llm.txt` spejlene i PR, der ændrer deres kilde. Udgivelsesopdateringen, oversættelsesbølgen og den planlagte `i18n-mirror-refresh.yml` kører den også. Den planlagte opdatering registrerer nedarvet drift med en tørkørsel og synkroniserer kopier før `check:docs-all`.

De tolv README SVGs under `docs/diagrams/` genereres (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenererer dem alle). Hver har en byte-sammenligningsenhedstest (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`), der mislykkes, når den overførte fil er forældet i frigivelsestilstand; i en PR bedømmer `check:generated-artifacts` en SVG PR-redigeringerne, og basens drift overlades til udgivelsesopdateringen (se [Genererede filer og afledte basislinjer](#generated-files-and-derived-baselines-written-at-release) ) — og `check:docs-counts` læser kanoniske tal fra deres `<text>`-noder — hvilket er grunden til, at skitseringstrinnet holder hver skitseret streng i filen som usynlig `<text>`. Kontrollen med SVG kanoniske tal læser filerne angivet i `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` og `tier-flow-light.svg`; påstandene om gratis for evigt, katalogindgang, tilbagevendende pulje og scoringsfaktorer læser også `promise-pillars.svg`, `free-tier-budget.svg` og `strategies-grid.svg`. De tal, som disse generatorer trækker (udbyder i alt, MCP værktøjer, routingstrategier, gratis-for evigt-udbydere, …) kommer fra fakta-øjebliksbilledet `docs/reference/derived-facts.json` til `scripts/docs/readmeFacts.mjs`, ikke fra bogstaver, så regenerering af et diagram på enhver gren reproducerer den forpligtede fil. `free-tier-budget.svg` trækker sine rækker fra det samme øjebliksbillede (`code.freeTierBudget`, katalogresuméet, som faktaproben registrerer), så en ændring til `FREE_MODEL_BUDGETS` når kortet ved næste opdatering i stedet for at blive CI rød.

### Afledte værdier: `pr` og `release`-gatetilstandene

En funktion PR skriver aldrig en værdi, der afhænger af dens bases tilstand: udbyder, migration, MCP-værktøj og strategitællinger, README SVG tallene, fakta-øjebliksbilledet. Et trin genberegner dem alle, `npm run release:refresh-derived`, kørt af udgivelsen og af den natlige afledte opdatering PR. Så** mellem udgivelser er basen bag live-koden ved design** , og en gate eller test, der sammenlignede træet med live-koden, ville være rød på hver PR efter at en søskende tilføjede en udbyder. De porte, der bedømmer afledte værdier, kører derfor i en af to tilstande, løst af `scripts/check/lib/gateMode.mjs` (første kamp vinder):

1. `--mode=pr|release` på kommandolinjen;
2. `OMNIROUTE_GATE_MODE` miljøvariablen (`pr` eller `release`);
3. automatisk, fra GitHub Actions-hændelsen: en `pull_request` hvis hoved ikke er `release/v*`, en `merge_group`, eller et push til `omni-queue/**` → `pr`; alt andet (push, tidsplan, afsendelse, udgivelsen PR `release/v* → main`, enhver lokal kørsel) → `release`.

Hvad `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) fejler i hver tilstand:

| Mode      | Mislykkes                                                                                                                                                                                                                                                                                                                                                                                                                          | Har brug for de levende fakta |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `release` | Hver kontrol, streng lighed i forhold til fakta indsamlet fra træet (den adfærd porten altid havde): et gammelt tal, version, dækningsgulv eller SVG tal er en STRICT drift                                                                                                                                                                                                                                                        | Ja                            |
| `pr`      | Kun det, ændringen gjorde, adskilte sig fra PR basen med de samme kravudtrækkere: (1) en administreret værdi, der ikke fandtes i basen for den check og fil ("PR redigerede et administreret nummer — restore the line to the base text"); (2) et påkrævet krav på basen båret og hovedet tabt. Indholdsinvarianter, der ikke behøver fakta, kører som i frigivelsestilstand; kontroller, der kun frigives, vises og springes over | Ingen                         |

Agent-instruktionsfilerne bærer** ingen** afledt antal overhovedet: `AGENTS.md`, `llm.txt` (og dens `docs/i18n/*/llm.txt` kopier), bs `AGENTS.md` gaffelen, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` og hver `skills/*/SKILL.md` peger på kilden (for eksempel `ROUTING_STRATEGY_VALUES` i `src/shared/constants/routingStrategies.ts`) og til `npm run facts` i stedet for. Den invariante "Ingen afledte tællinger (agent-instruktionsfil ...)" fejler en optælling der (udbydere, migrationer, MCP værktøjer og scopes, routingstrategier, scoringsfaktorer, tilstandspakker) i begge tilstande, så udgivelsesopdateringen behøver aldrig at omskrive en instruktionsfil.

I `pr` tilstand kan forfattergrenene redigere administrerede værdier: `chore/derived-*` (den natlige opdatering PR), `release/v*` og oversættelsesbølgerne `docs/i18n-*` og `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Kø-batches (`merge_group`, Mergify drafts, `omni-queue/**`) bedømmes ikke igen: de summerer PRs den port, der allerede er bedømt én efter én.

Udgangskoder: `0` clean · `1` STRICT drift (eller blød drift med `--strict`) eller en styret værdiovertrædelse PR `2` infrastruktur — kodefakta kunne ikke indsamles (tsx-sonden fejlede eller fik timeout; timeouten er `OMNIROUTE_FACTS_TIMEOUT_MS`, standard 600000 ms) eller, i CI reved diff. En exit 2 er aldrig en dokumentationsdivergens: Kør jobbet igen eller ret miljøet.

Hvor hver tilstand kører:

| Hvor                                                                                                       | Mode                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, `quality.yml` trin "Docs nøjagtighed"                        | `pr` (automatisk); jobbet passerer basen som `BASE_SHA` og tjekker ud med `fetch-depth: 2`                                                                                                         |
| `merge_group`, `omni-queue/**` kandidater, flettetogets fulde gateliste                                    | `pr`                                                                                                                                                                                               |
| Slip PR (`release/v* → main`), push, planlagte og manuelle løb                                             | `release`                                                                                                                                                                                          |
| Udgivelsesgrøn (`scripts/quality/validate-release-green.mjs`)                                              | HARD elementer kører med `OMNIROUTE_GATE_MODE=pr` ("brød basen?"); DRIFT elementet `derived-refresh` kører `npm run release:refresh-derived -- --check` (streng visning, åbner aldrig en base-rød) |
| Frigivelse (`/generate-release` fase 0a og 1; færdighedsledningerne er en separat ejergodkendt ændring)    | `npm run release:refresh-derived` skriver de afledte filer; frigivelsen PR's egne kontroller kører derefter i `release` tilstand                                                                   |
| `nightly-derived-refresh.yml` (dagligt, højeste `release/vX.Y.Z`, sprunget over under frigivelsesfrysning) | `npm run release:refresh-derived -- --profile=nightly`; på en diff holder den ONE PR åben fra `chore/derived-refresh`; smelter aldrig sammen                                                       |

Kommandoerne bag:

- `npm run facts` udskriver hvert afledt tal som JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` udskriver én værdi, `--snapshot` læser det forpligtede øjebliksbillede i stedet for det levende træ. Afslut 2, når fakta ikke kan indsamles.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) genberegner de afledte filer i én omgang, i denne rækkefølge (trin-id'er for `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (øjebliksbilledet), `docker-pulls`, `numbers` (tælleportens omskrivningsplan anvendt på dokumenterne, derefter ført til deres `docs/i18n/` spejle), `readme-diagrams`(genereret, `skills` ), `e2e-timings` (genereret `SKILL.md`), tree ships `syncE2eTimings`), `ui-keys` (beskærer nøglerne `en.json` tabt og, med `--rewritten-since=<ref>` — standard `origin/main` — genkøer engelske værdier omskrevet siden sidste udgivelse; værdierne oversættes i samme kørsel af backend, der er konfigureret i miljøet eller i `.env` (`OMNIROUTE_TRANSLATION_*`, kun disse nøgler læses) eller med Google-markøren, skrives det aldrig ud, eller med `__MISSING__`-markøren udgives det aldrig. profil mislykkes, den natlige springer nøglerne over, og `--allow-untranslated` skriver dem med vilje), `llm-mirrors` og `verify-generated` (efter en skrivning skal `check:generated-artifacts` og `check:agent-skills-sync` i frigivelsestilstand passere; sprunget over i `--check`, og når `--only` udelader det; en fejl er exit 2). `changelog` trinnet er opt-in (`--with-changelog`, kun frigivelsesprofil). `--profile=nightly` berører aldrig et versionskrav. Med `-- --check` skriver den intet og afslutter 1, når en fil ville ændre sig, eller en administreret værdi har brug for en manuel redigering (viser begge dele); afkørsel 2 ved en infrastrukturfejl. `--json` udskriver resultatet som JSON. `docker-pulls` trinnet opsummerer pull-antallet af `diegosouzapw/omniroute` og `cheaperinference/omniroute` på Docker Hub og skriver den formaterede badge til `docs/badges/docker-pulls.json`. Trinet springes over i `--check`, og opdateringen fortsætter med enhver eksisterende badgefil intakt, hvis en Docker Hub-anmodning mislykkes.
- `docs/reference/derived-facts.json` er øjebliksbilledet af fakta, den sidste opdatering brugte. Kun opdateringen skriver det. README SVG generatorerne læser det, og PR-tidsenhedstest sammenligner de forpligtede dokumenter og genererede filer med det — aldrig med live-koden. Suitens single live-sammenligning er "udgivelsesopdateringen lukker cyklussen" i `tests/unit/check-docs-counts-sync.test.ts`: med livefakta, opdateringens omskrivningsplan anvendt i hukommelsen efterlader ingen STRICT drift, den rapporterer ikke, og omplanlægning ændrer intet.

For at reproducere lokalt (en lokal kørsel er som standard `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Uden en opløselig base (ingen `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`) udskriver en lokal `pr`-kørsel en advarsel og springer forskellen over i stedet for at fejle.

### Job: `i18n-ui-coverage`

| Manuskript                        | Validerer                                                                                                                                                                                           | Blokering                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n nøgledækning er ≥ 65 %                                                                                                                                                                      | Ja (begge tilstande)         |
| `check:ui-icu`                    | Hver besked i hvert UI katalog kompileres med `IntlMessageFormat`                                                                                                                                   | Ja (begge tilstande)         |
| `check-ui-value-drift` (inline)   | Et omskrevet engelsk** værdi** efterlader ingen gammel oversættelse                                                                                                                                 | Ja (kun frigivelsestilstand) |
| `check-new-key-coverage` (inline) | EN** ny** Engelsk nøgle oversættes i hver lokalitet — en `__MISSING__:`-markør afvises                                                                                                              | Ja (kun frigivelsestilstand) |
| `check-key-completeness` (inline) | Hvert UI katalog (og med `--catalog=cli`, hvert CLI-katalog) bærer nøjagtigt nøglesættet af dets `en.json`; i `pr` tilstand ændrede hvert katalog PR mod sig selv ved flettebasen                   | Ja (begge tilstande)         |
| `check-translation-ratio`         | Real-oversættelsesforhold pr. lokalitet (identisk-til-engelsk / pladsholder / manglende blade uden for tilladelseslisten) må ikke overstige `config/quality/i18n-translation-baseline.json` + slack | Ja (kun frigivelsestilstand) |

Behøver `fetch-depth: 0` — værdi-drift gate diffs `en.json` mod merge base.

**To tilstande (siden 2026-11-13).** En funktion PR tilføjer eller omskriver nøgler i `en.json` (og `bin/cli/locales/en.json`) og berører ingen anden lokalitet; `check:pr-derived-paths` (job `pr-test-policy`, familie `config/quality/derived-paths/translation.json`) fejler en funktion PR der gør. De andre lokaliteter afsluttes én gang pr. udgivelse af `release:refresh-derived`, som kalder `syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (tilføj manglende nøgler, beskær dem, der er droppet, marker oversættelser af omskrevet engelsk med `rewrittenSinceRef`, oversæt) eller ved en oversættelsesbølge. Portene læser tilstanden fra `scripts/check/lib/gateMode.mjs`: i `pr` tilstand (funktion PRs, `merge_group`, `omni-queue/**`) udskriver release-mode-portene over `SKIP reason=pr-mode` og afslutter 0; i `release` tilstand (udgivelsen PR, skubber til `main`, `workflow_dispatch`, lokale kørsler) er de strenge som før, og på udgivelsen PR får de diff-bevidste `BASE_REF=origin/main`, så de bedømmer hver tast, som cyklussen tilføjede eller omskrev. Forhåndsvis feature-PR-dommen lokalt med `--mode=pr`.

En PR, der stadig ændrer lokalitetskataloger i `pr` tilstand (en oversættelsesbølge, udgivelsesopdateringen, en rettelse til kun oversættelse) springes ikke over: `check-key-completeness` bedømmer hvert katalog, det ændrede, mod det samme katalog ved flettebasen (`scripts/i18n/lib/touched-catalogs.mjs`) og fejler på en nøgle, som kataloget mistede, en nøgle, der mangler, en nøgle `en.json` der mangler, en rigtig oversættelse forvandlet til en `__MISSING__:`-værdi, der ikke længere interpolerer eller ændrer den engelske tekst til en placeholders/tags-markør. en engelsk streng, som PR ikke rørte. Et katalog nyt i PR skal indeholde hele `en.json` nøglesættet. Det dækker, for katalogerne en PR rører, hvad forholdet og CLI-paritets-gates ville se.

Lokale-paritetsenhedstestene (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) følger de samme tilstande gennem `tests/_helpers/localeParityMode.ts`: i `pr` tilstand springer de nøgleparitetspåstande over og overlader til udgivelsen at opdatere pladsholderpariteten for nøgler, hvis engelsk ændrede sig siden flettebasen (hver tast, når enhedstestjobbet ikke kan læse det). Den hjælper er** kun** sanktioneret tilstand-betinget spring: `check:test-masking` tæller `.skip(` og `{ skip: true }`, men ikke den beregnede `{ skip: "<reason>" }` den returnerer, så `tests/unit/locale-parity-mode.test.ts` fastgør listen over tests, der er tilladt at bruge den. — tilføjer en er en gennemgået redigering til den liste.

#### `check-ui-value-drift` — forældet-oversættelsesport

Fanger den ene i18n regression, som de andre porte strukturelt ikke kan se: en engelsk værdi omskrives, og oversættelserne afledt af det _forrige_ engelske bliver tilbage, så ikke-engelske brugere bliver ved med at læse selvsikkert formuleret, nu forkert kopi.

Dette blev sendt for alvor. `oauthModal.googleOAuthWarning` blev omskrevet, da Antigravity login-hjælperen landede (#5203);** 39 af 43 lokaliteter** beholdt tekst, der fortæller operatørerne at "kopiere den fulde URL og indsætte den nedenfor" — et flow, der ikke kan fuldføre for den pågældende udbyder. Det gik ubemærket indtil #8463 fordi:

- `sync-ui-keys` udfylder kun nøgler, der er** fraværende** , aldrig dem der er** forældet** ;
- `check-ui-keys-coverage` tæller nøglen _tilstedeværelse_, så en forældet oversættelse scorer som dækket;
- `check-translation-drift` sporer `docs/i18n/<locale>/**.md`-dokumentationen spejler — den læser aldrig `src/i18n/messages/*.json`. Den kører i job `docs-sync-strict`: rådgivende på PRs, streng på push og natlig; oversættelsesbølgen genopfrisker spejlene, ikke funktionen PR.

**Diff-bevidst, ikke baseline-understøttet.** Den sammenligner `en.json` ved flettebasen med arbejdstræet; for hver nøgle, hvis engelske værdi er ændret, er enhver lokalitet, der stadig har en uberørt oversættelse, forældet. Dette bevidst** indefryser allerede eksisterende gæld** — a diff kan ikke afsløre, hvilket gammelt engelsk en mangeårig oversættelse kom fra, så porten bedømmer kun, hvad den aktuelle ændring berører. Alternativet (en per-nøgle hash-baseline) ville koste en ~ 600 KB-genereret fil, 3 × den største eksisterende baseline, der churning på hver i18n PR.

To måder at tilfredsstille det på:

1. opdatere de berørte oversættelser, eller
2. sæt dem til `__MISSING__:<new english>` — Runtime serverer derefter det korrigerede engelske (`src/i18n/request.ts::deepMergeFallback`, #7258) og nøglekøerne til oversættelse.

Hvis strengen er** mening** ændret, foretrækker** omdøbning af nøglen** : en ny nøgle kan ikke arve en gammel oversættelse. Det er det mønster, #8463 brugte.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Afslutter 0 med `SKIP reason=base-unresolved`, når basiskataloget ikke kan læses (overfladisk klon uden basisreferens), spejler `check-openapi-breaking`. Kun udgivelsestilstand: en funktion PR omskriver det engelske og stopper der; udgivelsesopdateringen markerer de oversættelser, den efterlod (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Job: `i18n`

Fuld i18n-valideringsmatrix (et job pr. lokalitet). Hele jobbet er rådgivende.

| Manuskript                      | Validerer                              | Blokering                                                 |
| ------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| `validate_translation.py quick` | Fuldstændig oversættelse pr. lokalitet | **Rådgivende** (`continue-on-error: true` på hele jobbet) |

### Job: `pr-test-policy`

Kører kun på pull-anmodninger.

| Manuskript             | Validerer                                                                                                                           | Blokering |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PRs, der ændrer produktionskode i `src/`, `open-sse/`, `electron/` eller `bin/` skal inkludere eller opdatere tests (Hård regel #8) | Ja        |
| `check:test-masking`   | Ændrede testfiler reducerer ikke nettoangivelsen eller tilføjer `assert.ok(true)` tautologier                                       | Ja        |
| `check:pr-evidence`    | PR body citerer test/VPS beviser for ændringen (mekaniserer Hard Rule #18 ved at grepping PR prose — fragile, se Backlog)           | Ja        |

### Job: `test-vitest`

Løber efter `build`. Blokke smelter sammen ved fejl.

| Suite            | Validerer                                    | Blokering                                                                                                       |
| ---------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Ja                                                                                                              |
| `test:vitest:ui` | UI komponent tester — vitest runner          | **Blokering** — allerede eksisterende fejl er eksplicit udelukket i `vitest.config.ts`; nye fejl svigter jobbet |

### Job: `test-doc-pinned`

Kører på en pull-anmodning uden kode, der ændrer dokumenter eller meddelelseskataloger (`code != 'true'` og `docs == 'true'` eller `i18n == 'true'`). Blokke smelter sammen ved fejl (adgangsbetingelse `pr-without-code`, som afspejler jobbets `if`).

Sådan en PR springer enheds-, Vitest og integrationsjob over, men nogle test læser et dokument eller et katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Indtil 2026-11-28 kørte de kun i omni-queue batchen, hvor en docs PR, der knækkede en, gjorde hele batchen rød.

| Manuskript                                    | gør                                                                                                                                      |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Viser de sporede testfiler, der navngiver et ændret dokument eller katalog, eller en mappe, der indeholder det                           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kører den liste med kommandoerne `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` og `test:vitest:ui`, læst fra `package.json` |

De ændrede filer læses fra pull-anmodningens merge-commit, første overordnede mod merge (`git diff --name-only --no-renames HEAD^1 HEAD`): hvad PR ændrer oven på basisspidsen, med begge stier til et omdøb. Jobbet navngiver ingen hændelse SHA og henter intet, og det mislykkes, hvis kassen ikke er en to-forælder-fusion.

En test navngiver en fil med en sti-literal, ved en import (relativ eller gennem `@/` og `@omniroute/open-sse/` aliasserne), eller ved en skabelon med interpolation, hvis statiske bibliotek tæller (`docs/i18n/${locale}/...`-navne `docs/i18n`). Et niveau af hjælpere følges: et ikke-testmodul under `tests/` eller `scripts/`, der navngiver den ændrede fil, pins hver test, der importerer den eller navngiver dens sti. Valget fejler ved at køre en test. En fil, som ingen suite af dette job indsamler (en e2e-specifikation, en test af en underpakke) er angivet i joboversigten og køres ikke.

Et tomt valg afslutter jobbet før enhver installation. Med kode i diff'en springer jobbet over: enheds-, Vitest og integrationsjob kører hver test.

Hvad markeringen stadig ikke kan se, og derfor stadig kun kører i batchen:

- et dokument nået gennem to eller flere hjælpermoduler (en hjælper til en hjælper);
- et dokument læst af et script, afføder testen uden at navngive scriptets sti som en bogstavelig, eller af et modul under `src/` eller `open-sse/` som testen importerer.

### Natlige arbejdsgange (planlagt, rådgivende)

Disse kører på et cron-skema (og `workflow_dispatch`), aldrig på PRs. Alle er rådgivende.

| Arbejdsgang            | Validerer                                                                                                                                                  | Blokering      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | hurtig-tjek egenskabstest med et tilfældigt seed + højt antal                                                                                              | **Rådgivende** |
| `nightly-resilience`   | heap-growth gate, kaos fejl-injection, k6 load/soak                                                                                                        | **Rådgivende** |
| `nightly-llm-security` | promptfoo injektionsbeskyttelse (bloktilstand) + garak-sonder (sprunget over uden en udbyderhemmelighed)                                                   | **Rådgivende** |
| `nightly-schemathesis` | OpenAPI kontrakt fuzzing (skematese) mod en live OmniRoute ved hjælp af `docs/openapi.yaml` — overflader spec overtrædelser / uhåndteret 500s (Fase 8 B.4) | **Rådgivende** |
| `nightly-mutation`     | Stryker-mutationstestscore over den hurtige enhedsbane — overlevende mutanter overflade svage hævder                                                       | **Rådgivende** |
| `nightly-compat`       | Nodemotorkompatibilitetsmatrix på tværs af de understøttede `engines.node`-områder                                                                         | **Rådgivende** |

Release-Green (`nightly-release-green.yml`) kører også `check:fresh-install-natives` i sine planlagte sweeps, aldrig på et push. Det løser vores erklærede afhængigheder som `npm install -g omniroute` gør, uden vores låsefil eller `overrides`, og downloader ingen pakke. En indbygget pakke, der løses til flere versioner, er HARD. En indbygget pakke nyere end `package-lock.json` er kun angivet. Når npm ikke løses, rapporteres elementet som DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` beholder `ci.yml`, `preview-artifact.yml`, Release-Green og `preflight-build.sh` på pakken, som `npm-publish.yml` sender: de samme scripts, der ændrer indholdet, i samme rækkefølge og de samme boot-indstillinger. `check:pack-boot` genererer CLI kommandoerne til sin egen pakke og gendanner derefter de forpligtede filer.

Præstationsbasislinjer (heap, TTFB, build-tid) registreres, ikke gated: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

### `check-key-completeness` — nøglesæt paritetsport

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). Sammenligner bladnøglesættet for hver `src/i18n/messages/<locale>.json` med `en.json` og fejler på ethvert fraværende eller ekstra blad, uanset hvornår nøglen blev tilføjet. `__MISSING__:` pladsholdere tæller som tilstede (deres indhold er ratio-portens forretning). Det er det absolutte komplement til de to diff-based/percentage porte: `check-ui-keys-coverage` gennemtvinger en 80 % etage pr. lokalitet (43 fraværende nøgler ud af ~ 13.000 læser stadig 99,7 %), og `check-new-key-coverage` bedømmer kun de nøgler, en PR tilføjer til `en.json`. En lokalitetsbatch genereres fra `en.json` den dag, hvor dens gren skæres og oversættes i dagevis, mens basen bliver ved med at tilføje nøgler; batchen PR tilføjer ingen nøgle selv, så begge søskende forblev stille, da batch 1 (#13044) landede 43 nøgler kort i ni lokaliteter og batch 2 (#13660) 10 nøgler kort i otte (2026-09-15). Ret en rød med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; et `extra`-blad betyder, at kilden droppede det — `sync-ui-keys` dropper det (`--prune-extra`, standard). `--warn` rapporterer uden fejl. `--catalog=cli` kører den samme sammenligning over `bin/cli/locales` (`npm run i18n:check-keys:cli`); begge trin lever i job `i18n-ui-coverage`. Den absolutte kontrol er kun frigivelsestilstand: en funktion PR ser `SKIP reason=pr-mode` og rettelsen kører i udgivelsesopdateringen eller en oversættelsesbølge, aldrig i en funktion PR; en PR, der ændrer lokalitetskataloger, har hver af dem bedømt ud fra flettebasen i stedet (se "To tilstande" under job `i18n-ui-coverage`).

### `check-new-key-coverage` — new-key i18n gate

Søskende til `check-ui-value-drift`. At man fanger en engelsk værdi, der var** omskrevet** mens dens oversættelser blev efterladt; denne fanger en engelsk nøgle, der var** tilføjet** mens nogle lokaliteter aldrig modtog det.

`check-ui-keys-coverage` kan ikke se denne klasse: den håndhæver en procentdel pr. lokalitet, og elleve fraværende nøgler ud af ~ 13.000 efterlader dækning på 99,9 %. En procentdel pr. sprog kan ikke udtrykke "denne funktion er sendt uoversat" — en hel funktion kan lande i en ny lokalitet uden tekst og aldrig flytte nummeret.

Hændelsen den koder: Fase 3 af Orchestration Canvas oversatte sine elleve nøgler på tværs af de 42 lokaliteter, der eksisterede på det tidspunkt. Timer senere tog den EU-sprogede batch (#13044) repoen til 51 lokaliteter, og de ni nytilkomne (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) modtog dem aldrig. `deepMergeFallback` erstatter engelsk med en fraværende nøgle, så fejltilstanden var uoversat UI snarere end blank UI — real, og tavs af konstruktion.

Ligesom sin søskende er det** diff-bevidst** , sammenligner engelsk ved flettebasen med arbejdstræet, så allerede eksisterende huller forbliver frosne, og porten behøvede ingen migrering for at tænde.

**En `__MISSING__:<english>` markør opfylder den ikke (siden 2026-09-17).** Det plejede at være den dokumenterede udskydelse — køretiden falder tilbage til korrekt engelsk — indtil otte funktioner PRs den 2026-09-16 tilføjede 61 nøgler og stemplede markøren ind i alle 65 lokaliteter i stedet for at oversætte: denne gate accepterede hver enkelt, intet blokerede PRs, og den blokerende real-translation ratio gate, og den blokerende real-translation ratio gate, så %f 3, spidsen for udgivelsesforholdet >. 2,5 % + 0,5). En markør bedømmes nu som en fraværende oversættelse. Udgivelsestilstand kun siden 2026-11-13: en funktion PR ser `SKIP reason=pr-mode`, og ved udgivelsen PR (`BASE_REF=origin/main`) bedømmer porten hver tast, cyklussen tilføjet. Ret en rød i udgivelsesopdateringen eller en translationsbølge med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, eller alle lokaliteter parallelt med `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, nægter at starte uden `OMNIROUTE_TRANSLATION_*` env). En nøgle, der skal forblive engelsk (et fastgjort product/engine/flag-navn) hører hjemme i `scripts/i18n/untranslatable-keys.json`, aldrig bag en markør. `vi` forbyder markører direkte (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkeret-test gate

En fil i `vitest.config.ts` `exclude` liste er en test, der ikke kører, og den ligner dækning for den, der læser træet. 62 filer akkumuleret bag kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Udgave #8618 blev lukket den 2026-08-11, mens listen, den sporede, voksede fra 45 poster til 62, hvor hver ny arvede en kommentar, der pegede på et dødt problem. Da listen endelig blev målt fil for fil (#13204),** 51 af de 62 gik imod det nuværende træ uden kildeændring** .

Gaten kræver enhver udelukkelse, der løser sig til en rigtig fil, for at (a) navngive et sporingsproblem og (b) vises i `config/quality/vitest-exclusions.json` med dens målte status, så tilføjelse af en er en revideret forskel i en dedikeret fil i stedet for en linje mere i et 60-indgange array. Det gentager bevidst ikke de udelukkede tests —, der koster ~ 10 minutter og hører til i et periodisk job; lagerregistreringerne, hvornår hver sidst blev målt.
