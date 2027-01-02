# Quality Gates Reference (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dette dokumentet er den autoritative referansen for alle CI-kvalitetsporter i OmniRoute.
Det beskriver hver port, hva den validerer, hvilken CI-jobb den kjører i, om den bruker
en ratchet-baseline eller en bestått/ikke bestått-policy, og om den blokkerer bygget eller kun er rådgivende.

For et kort sammendrag og policyen for tillatelseslisten, se delen "Quality Gates & Ratchets"
i `AGENTS.md`. For den kritiske vurderingen, modenhetsklassifiseringen og den verktøyagnostiske
replikeringsplanen for det samme systemet, se
[Håndbok for kvalitetsporter](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Portbeholdning og utførelsesprofiler

### Kandidatopptak

Arbeidsflytene CI og Quality Gates avgir hver sin stabile dom: `Gate / CI` og `Gate / Quality`. Deres versjonerte opptakspolicy oppregner hver oppstrømsjobb etter behov eller rådgivende. En aktuell påkrevd jobb må lykkes: manglende, kansellert, hoppet over, ventende og ukjente resultater kan ikke etablere PASS. En gyldig klassifisering kun for dokumenter eller kun katalog kan gjøre en kodefelt ubrukelig; en PR uten kode skylder da `test-doc-pinned` jobben (betingelse `pr-without-code`) i stedet; et utkast til PR er ikke en akseptert kandidat. En `hotfix` etikett gir ikke avkall på bevis.

Begge arbeidsflytene dekker PRs til main/release grener, push til `main`, manuell sending og sammenslåingsgruppehendelser. Push, send og merge-group kjører hele utvalget. Pusher til `release/**` starter dem ikke (2026-10-18): hver endring har allerede kjørt matrisen på PR, og den sammenslåtte kombinasjonen er Release-Greens jobb (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks og sammenslåingsgrupper bruker vertsbaserte løpere for jobber som ellers velger selvvertsbaserte løpere; tilstrekkelig vertskapasitet må verifiseres før utrulling.

En vanlig PR kjører det raske utvalget. `full-code`-banene til opptakspolicyen (pakkeartefakt, Electron smoke, Bun SQLite, økosystem- og protokollklienter) kjører bare på et Mergify-køutkast eller på en full kjøring: `gh workflow run ci.yml --ref <branch>`. Integrasjonspakken (`test-integration`, to shards) forlot disse banene 2026-11-28 og kjører på hver klar kode PR: mens den bare kjørte i omni-queue batch, var en PR som brøt en integrasjonstest grønn alene og rød i batchen.

Nettleseren E2E (`test-e2e`, ni shards, condition `e2e-surface`) forlot dem 2026-11-29 av samme grunn: #21442 endret en dashbordmodal, hoppet over E2E på sin egen CI og feilet en spesifikasjon i omni-queue batch. En full kjøring kjører den fortsatt for hver diff med kode som ikke bare er tester. En klar PR kjører den, og `Gate / CI` krever det, når diffen berører E2E overflaten; andre PRs hoppe over det. Overflaten er én klassifiseringsutgang, `e2eSurface` (`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), lest av både jobbens `if` og opptaksbetingelsen. Den leser hva PR endrer på toppen av basisspissen: filene til sammenslåingen begår kjøringen sjekker ut, mot dens første overordnede (`scripts/quality/pr-merge-files.mjs`, bestått med `--e2e-surface-from`). De andre flaggene leser `base.sha..head.sha`, og på en PR bak basen viser den diff også, reversert, hva basen endret seg siden forgreningspunktet (#21344, 103 commits bak: 333 filer mot 8). Når merge commits liste ikke kan leses, er `e2eSurface` `true`. Overflaten:

- grensesnittet: `ui`-endringsdomenet (`src/app/(dashboard)/**` og `src/shared/components/**`), resten av `src/app/**` uten `src/app/api/**` og uten rutebehandlerne (sidene utenfor dashbordet, layoutene, `globals.css`, feilsidene) og det leverte settet `packages/ui-kit/**`, i hvert tilfelle uten deres tester og dokumenter;
- oppføringene hver side går gjennom: `src/proxy.ts` og `src/server/authz/**` (authz-pipelinen bestemmer tilgang til hver side, veien til `/login` inkludert), `next.config.*`, `postcss.config.*`, `package-lock.json` (en bump av `next`, `react` eller `@playwright/test` endrer appen eller suitens egen runner), `src/i18n/request.ts` og `src/i18n/routeNamespaces.generated.json`, uten deres tester og dokumenter;
- suitens egne filer: `tests/e2e/**` uten `*.test.*`-filene der (`ecosystem`, `protocol-clients` og `system-failover` tilhører andre jobber; Playwright `testMatch` er `**/*.spec.ts`, så det som teller er spesifikasjonene og modulene ved siden av dem som de importerer), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` og `scripts/dev/run-next-playwright.mjs` (serveren Playwright starter).

Utelatt med vilje, så en slik PR oppfyller fortsatt E2E spesifikasjonene først i omni-queue batch:

- `package.json` alene: skriptene endres ofte og endrer ikke appen (en avhengighetsbump endrer også `package-lock.json`, som teller);
- `public/**`: statiske filer serveren tjener som de er;
- `src/i18n/messages/**`: en katalog-diff er ikke kode, så bygget som E2E jobben trenger kjører ikke for det, og oversettelsesbølgen tilhører utgivelsen;
- delte kroker og lagre utenfor disse banene: ingen baneprefiks avgrenser dem uten en importgraf;
- backend-kode: `src/app/api/**` og hver neste rutebehandler (`route.ts`, `.tsx`, `.js`, `.mjs`) andre steder under `src/app/**`, for eksempel `src/app/a2a/route.ts` og `src/app/healthz/route.ts`. En behandler under `src/app/(dashboard)/**` forblir i `ui` domenet.

PRs som skylder de ni skårene før `Gate / CI` siden denne tilstanden, i tillegg har PRs på overflaten:

- utgivelsen PR til `main`, når den forlater utkastet: dens merge commit bærer hele syklusen;
- sync-back PRs (`main` inn i neste `release/vX.Y.Z`) hvis sammenslåing gir en grensesnittfil eller en av oppføringene ovenfor;
- roboten PR fra `chore/derived-refresh` når den endrer `config/quality/e2e-timings.json`.

Hver JSON-kvittering identifiserer utsjekket SHA, arbeidsflytkjøring og forsøk. CLI avviser en checkout/event SHA mismatch. Arbeidsflyttester binder policymedlemskap til domsjobbens `needs` liste, slik at en ny eller fjernet bane ikke kan forsvinne stille. Kvitteringene dekker deres egen arbeidsflyt, ikke publisering, distribusjon eller interndelen av en eksisterende rådgivende skanner. Aktivering av begge sjekknavnene i grenreglene er en separat administrativ endring; å legge til disse jobbene beskytter ikke i seg selv en gren.

### Slå sammen kø

> **2026-11-19: Mergify-flettingskøen er trukket tilbake** (eiers vedtak). `.mergify.yml` definerer ikke lenger en kø og nekter Mergify-kommandoene som slår sammen eller omskriver en pull-forespørsel. Release PRs blir slått sammen for hånd under depotregelsettet "Krev grønne porter på den aktive utgivelsen" (`Gate / CI` + `Gate / Quality`) til omni-kø kjører i live-modus, og gjennom omni-kø etter det ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Arbeidsflythåndteringen av Mergify-utkast beskrevet nedenfor er fortsatt i `ci.yml` og `quality.yml`, men ingen Mergify-utkast åpnes lenger.

`queue` etiketten sender en PR til Mergify-køen (`.mergify.yml`). Mergify åpner et utkast til PR på en `mergify/merge-queue/`-gren, CI kjører hele utvalget der, og den originale PR smelter sammen når `Gate / CI`, `Gate / Quality` og `Merge integrity (changelog + generated skills)` passerer.

Etter en dekø vil ikke et push alltid sette PR i kø. Kommenter `@mergifyio queue` på det.

### PR title/body redigerer og retargets

`ci.yml`, `quality.yml` og `api-route-typecheck.yml` lytter til `pull_request` `edited`-hendelsen, som GitHub sender for to forskjellige ting:

- **Et grunnskifte** (et retarget, som ved hver utgivelsesfrysing). Arrangementet bærer `changes.base`. Kjøringen bruker den delte samtidighetsgruppen, så den kansellerer den gamle kjøringen på den gamle basen. Som en `synchronize`, tester den GitHub sin testsammenslåing av PR, men et retarget gjenoppbygger ikke alltid den sammenslåingen: ved utgivelsesfrys holder GitHub en yngre enn 12 timer, og kjøringen tester den gamle basen på nytt. `scripts/release/rehome-open-prs.mjs` venter på disse 12 timene, og dens `--recheck` viser PRs hvis CI sist kjørte på den gamle basen. Regelen er i `scripts/release/lib/test-merge.mjs`.
- **En tittel eller brødtekstredigering** (`changes.title` eller `changes.body`, ingen `changes.base`). Bots gjør flere per pull-forespørsel: Mergify skriver køsammendraget i utkastene sine, CodeRabbit sammendraget, Blacksmith-appen sin bunntekst. En slik kjøring tar sin egen samtidighetsgruppe (`-metadata-edit-<run_id>`), så den kan ikke avbryte den virkelige kjøringen på samme hode, og hver jobb blir hoppet over, `Merge integrity` inkludert. Løpet avsluttes `skipped`.

En `edited`-hendelse som ikke gir navn til noen av endringene, kjører alt.

De to sjekkene som leser teksten kjører igjen på en tittel eller brødtekst, i en liten egen arbeidsflyt, `pr-metadata-checks.yml` (sjekk `PR metadata checks`): `check-ai-attribution.mjs` på tittelen og brødteksten, og `check-pr-evidence.mjs` på brødteksten. Den hopper over utkast og lukkede pull-forespørsler. Ingen grenregel eller kø krever det, og det endrer ikke dommen til `Gate / CI`: en pull-forespørsel som er rød der på grunn av kroppen trenger fortsatt et push etter redigeringen.

En hoppet jobb er navngitt av dets ikke-evaluerte `name:`-uttrykk, så hver jobb hvis sjekk en forbruker leser etter navn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) har et uttrykksnavn. Den hoppede jobben til en redigeringskjøring tar aldri det nødvendige navnet, og den virkelige kjøringens sjekk forblir den nyeste av det navnet for grenreglene, Mergify og omni-queue. En hoppet over sjekk med det påkrevde navnet vil leses som overført til grenreglene og som mislyktes i Mergify, som satte #18961 i kø på en (2026-11-04). omni-queue lar ikke en kjøring som konkluderte med `skipped` erstatte de virkelige kjøringene på det hodet ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Kontrakten er festet av `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` og `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Beholdt bevis i akseptreduseringen

`scripts/quality/validate-release-acceptance.mjs` reduserer en levert plan og dens manifester; det fastslås ikke at planen dekker hele utslippsrørledningen. Rapportene angir eksplisitt `releaseAcceptance: false`, selv når planen er `VERIFIED`. `release-acceptance.yml` arbeidsflyten bruker fortsatt skyggearmaturer, ikke ekte bygge-, pakke-, oppstarts- eller kampanjekvitteringer.

CLI krever `--evidence-root` for å bekrefte beholdt bevis. Filer løses som `<evidence-root>/<artifact_id>/<member>` og hashes som SHA-256. En PASS-post uten bevis, en manglende eller endret fil, en usikker sti eller en symbolkobling forhindrer verifisering. Manglende filer tilsvarer ikke tomme vellykkede logger. Eksisterende SHA/run/attempt sjekker forblir uavhengige: samsvarende byte kan ikke redde en gammel kvittering. Filintegritet er ikke bevis på eksekveringsautentisitet eller artefaktpromotering.

### Inventar for statisk skanning

Den versjonerte npm-alias-beholdningen og statisk skanningsmedlemskap lever i `config/quality/gate-manifest.json`. Kjør `npm run check:gate-manifest` for å validere skriptnavn og eksakte kommandoer mot `package.json`; tillegg, fjerninger og kommandodrift feiler både den lokale kroken og endringsklassifiseringsjobbene i CI. Et alias er ikke en arbeidsflytjobb, matriseforekomst eller testtilfelle: disse tellingene må ikke presenteres som utskiftbare.

Bruk `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list` for å inspisere de valgte aliasene uten å kjøre dem. Løperen påkaller npm-inngangspunktet, slik at kjøretiden (inkludert Bun der den er konfigurert) bevares. Manifestet registrerer aliaser utenfor disse profilene som separat påkalt, og vedlikeholdskommandoer er forbudt i skrivebeskyttede skanneprofiler.

Disse profilene dekker kun den statiske skanningen. De sertifiserer ikke produkttester, dekning, emballasje, eksterne kontroller eller en kandidats fulle utgivelsesgodkjennelse. Arbeidsflytopptak bruker de koblede `config/quality/admission-policy.json` og `scripts/quality/admission-verdict.mjs`. Utgivelsesobservatørprofiler forblir separate; inspisere gjeldende sjekker og kvitteringer uavhengig. Den fullstendige observatørens statiske kommandoer er deklarert i `config/quality/release-green-static-profile.json`, inkludert `audit:deps`, mutasjonstestvalg og translasjonssjekker. Lasteren validerer npm-kommandoer mot package.json og modellerte CI/Quality-deklarasjoner; den avviser drift i stedet for å utføre shell-tokens som argumenter. Nødvendig skanner SKIP/INCOMPLETE utgang kan ikke etablere PASS. Profilen registrerer eksterne ekskluderinger og erstatter ikke vertsbasert dekning, testmatriser, pakke- eller distribusjonsbevis. Prosainventaret nedenfor er en referanse, ikke et bevis på at en port faktisk gikk.

Skript lever under `scripts/check/` (policy porter) og `scripts/quality/` (ratchet engine). CI kilden til sannhet er `.github/workflows/ci.yml`.

### Slipp PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` utfyller CI på main/release PRs, skyver til `main`, sender ut og slår sammen grupper. PRs bruker banefiltrerte hurtigsjekker. Det permanent deaktiverte duplikatbygget ble fjernet. de ekte build/package/boot-sjekkene forblir i CI. Enhetspakken og vitest kjører bare i CI (`Unit Tests (N/16)` og `Vitest`).

| Jobb                                             | Omfang                                                                                                                        | Blokkering           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs og docs-all                                                                                      | Ja                   |
| `Fast Quality Gates`                             | Kode PRs; de statiske sjekkene ingen ci.yml jobber kjører, skralle med ny kode, TS7 skralle, glemte søskentester (rådgivende) | Ja                   |
| `Impacted unit tests (TIA shadow)`               | Kode PRs; enheten tester endringseffektene, som bevis for #8084 (utenfor `Gate / Quality`)                                    | Ingen                |
| `Merge integrity (changelog + generated skills)` | Ikke-utkast PRs; endringslogg og generert ferdighetssynkronisering                                                            | Ja, inkludert gafler |

#### Glemt søskenprøverapport

`npm run check:forgotten-sibling-tests` kjører som et rådgivende trinn for `Fast Quality Gates` og gjenbruker importløseren bak test-effektkartet. For hver endret produksjonsmodul rapporterer den deterministiske `changed module/symbol -> static consumer -> candidate sibling test` kjeder når kandidattesten er fraværende fra pull-request diff. Markdown-sammendraget og JSON resultatet beholdes som `forgotten-sibling-tests` arbeidsflytartefakten for kalibrering før blokkerende utrulling.

Reeksport av fat og dynamisk import er kun oppløsningsdiagnostikk; de skaper aldri et blokkerende funn. Anmeldte unntak lever i `config/quality/forgotten-sibling-allowlist.json`. Hver oppføring må navngi forbruker- og kandidattesten, gi en spesifikk begrunnelse og koble en GitHub problemstilling eller pull-forespørsel. Feilaktige oppføringer er ikke lukket. Unntak kan ikke undertrykke en slettet kandidattest eller en diff som legger til `.skip`/`.todo`; påstandssvekkelse og annen maskering forblir eid av den uavhengig blokkerende `check:test-masking` porten.

### Jobb: `lint`

Kjører for kodeendringer i tillatt PRs til `main` eller `release/**`. Blokker smelter sammen ved feil.

| Skript (`npm run ...`)            | Validerer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Blokkering                                 |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js-versjonen er innenfor det støttede området                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:cycles`                    | Sirkulær import over hele `src/` + `open-sse/` (AST-basert, tsconfig `paths` løst). Bare utganger 1 når en syklus eksisterer (fail-closed siden #15281) og viser SCCs. `check:cycles:ratchet` (hva CI kjører) blokkerer når antallet overstiger `metrics.cycles`-taket i `quality-baseline.json` — for øyeblikket 14, `direction: down`, så det kan bare falle (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja (skralle)                               |
| `check:boundary`                  | `open-sse → src`-kobling: unik fil-til-fil-import fra motoren til appen (`scripts/quality/measure-boundary.mjs`; kantlisten er v4 core/module-split utbedringsetterslepet). Bare = rådgivende rapport (samme som `quality:boundary`). `check:boundary:ratchet` (hva CI kjører, også i `quality.yml` fast-gates ratchet loop) blokkerer når tellingen overstiger `metrics.boundaryOpenSseToSrc` taket i `quality-baseline.json` — seedet ved målte 771, `direction: down`; `--update` bare senker den; base-relativ på PRs (`--base-ref`, se nedenfor)                                                                                                                                                                                                                                                                                                                                                                              | Ja (skralle)                               |
| `check:route-validation:t06`      | Zod skjemaer til stede på alle ruter (Tier 6-policy)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:any-budget:t11`            | `@ts-expect-error // any` antallet overskrider ikke budsjettet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:provider-consistency`      | Hver leverandør i `providers.ts` har en matchende oppføring i `providerRegistry.ts` (og omvendt, innenfor tillatelseslisten)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:model-lifecycle`           | De tre håndholdte rutetabellene forblir konsistente med det innsjekkede livssyklus-øyeblikksbildet (#11503): `FITNESS_TABLE` (`taskFitness.ts`) scorer ingen pensjonert id som `REGISTRY` kan rute; hvert `BUILT_IN_ALIASES` mål er tilstede i `REGISTRY` og fraværende fra øyeblikksbildet med pensjonert ID; hver pensjonert id fortsatt i `REGISTRY` videresendes eller oppført i `allowedRetiredInCatalog`; og ingen `DEFAULT_DEGRADATION_MAP` kilde eller -mål ser ut til å være trukket tilbake i det øyeblikksbildet. Dette beviser ikke at en modell for øyeblikket betjenes av en direkte oppstrøms. Frakoblet — sammenlignes med `config/quality/model-lifecycle.json`, oppdatert for hånd med `npm run quality:refresh-model-lifecycle` (nettverk; ikke koblet til CI). `allowedRetiredInCatalog` er en nedbrent skralle: legg til en oppføring bare med et sporingsproblem.                                            | Ja                                         |
| `check:fetch-targets`             | Hver `fetch("/api/...")` i klientsiden `src/` løses til en ekte `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:deps`                      | Alle `npm install` -able deps over hver `package.json` i repoen er i `dependency-allowlist.json`; nye unpinned eller slopsquatted pakker flagget                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `audit:deps`                      | npm revisjon av alle fem uavhengige låsefiler (root, Electron, OpenCode plugins v1/v2 og leverandør). Høye og kritiske råd blokkerer en pull-forespørsel som endrer en `package.json` eller `package-lock.json` av disse røttene, og hver ikke-PR-kjøring (den nattlige Release-Green åpner base-rød); andre pull-forespørsler får en advarsel. Gjennomgått, utløpende unntak i `config/quality/dependency-audit-exceptions.json` (delt med `check:vuln-ratchet`) kan dekke oppførte, ikke-kritiske råd for en dev-only-pakke; se "Unntak for avhengighetsrådgivning" nedenfor. Manglende eller mislykkede revisjoner er INCOMPLETE og blokk. Per-scope låsehasher og rapporter beholdes.                                                                                                                                                                                                                                          | Ja                                         |
| `check:lockfile`                  | Integritet for hver sporede `package-lock.json` (root, Electron og OpenCode-pakkene) — https-register, integritets-hasher, adresser som samsvarer med pakkenavnet, ingen vertsoverstyringer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:licenses`                  | SPDX-lisensgodkjenningsliste for produksjonsavhengigheter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:tracked-artifacts`         | Ingen byggeartefakter / committerte `node_modules` symlinks (kjører også i husky pre-commit; pre-push er med vilje lett — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:ai-attribution`            | Ingen AI/bot `Co-Authored-By` trailer eller AI-generasjons bunntekst i PR commits, tittel eller body — Hard Rule #16 `commit-msg` i `quality.yml` fast-gates `main` løkken for PR→ `release/**` — leser hendelsesnyttelasten, no-op off PRs — og et PR-bare trinn i `ci.yml` PR den menneskelige →; medforfattere #14436;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja (når aktuelt)                           |
| `check:vitest-exclusions`         | Hver Vitest-ekskludering navngir et sporingsproblem og vises i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:file-size`                 | Kildefiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) holder seg innenfor `cap` og testfiler (`*.test.ts(x)`) innenfor `testCap`; filer frosset i `file-size-baseline.json` (`frozen` / `testFrozen`) må ikke vokse forbi den registrerte størrelsen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:error-helper`              | Feilsvar i executors/handlers bruker `buildErrorBody()` / `sanitizeErrorMessage()` (hard regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:migration-numbering`       | Migreringsfilnavn: den gamle `001`–`241` serien er frosset og nye filer er `YYYYMMDDHHMMSS_<description>.sql`. Mot PR basen avviser den en fjernet migrering, en omdøpt uten kompatibilitetsoppføring, og en i uorden eller redigert en hvis endelige skjema ikke pendler. Kjører også i husky-pre-commit-kroken når commit-en scener en fil under `src/lib/db/migrations/` (kun navn, duplikater og frosne serier; sammenligningen med basen forblir i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:public-creds`              | Ingen bokstavelige OAuth `client_id`/`client_secret` eller Firebase Web-nøkler utenfor `publicCreds.ts` (hard regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:db-rules`                  | Ingen rå SQL utenfor `src/lib/db/` moduler; ingen fat-import fra `localDb.ts` (harde regler #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:known-symbols`             | Leverandørutøvere, rutingstrategier og oversettere registrert i ekspedisjonstabellene deres samsvarer med filene på disken — ingen foreldreløse eller uerklærte symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:route-guard-membership`    | Hver rute som skaper en barneprosess er klassifisert etter `isLocalOnlyPath()` (harde regler #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:test-discovery`            | Hver `*.test.ts` / `*.spec.ts`-fil i repoen samles inn av minst én testløper (ratchet: foreldreløse liste i `test-discovery-baseline.json` kan bare krympe)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test` fil under `tests/unit` registrerer en test, treffer en `await` på toppnivå, og registrerer deretter mer (#18045; ratchet: `test-tla-order-allowlist.json` kan bare krympe)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:agent-skills-sync`         | Genererte artefakter med agentferdigheter samsvarer med kildekatalogen deres (ingen drift). Frigjøringsmodus sjekker alle ferdigheter; en funksjon PR (`pr` modus) sjekker kun ferdighetene hvis genererte tekst den redigerer — se [genererte filer og avledede grunnlinjer](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja (når aktuelt)                           |
| `check:provider-asset-provenance` | Leverandøren logos/assets har en registrert herkomstoppføring                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `lint:json`                       | JSON config-filer analyserer og tilfredsstiller repo lint-reglene                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `typecheck:core`                  | TypeScript-kompilering uten feil (kun rådgivende advarsler)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `typecheck:noimplicit:core`       | Strenge `noImplicitAny` — fremtidsrettet; mange eksisterende samtalesider trenger fortsatt merknader                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Rådgivende** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core` kuraterte 27-filer tillatelsesliste inkluderer ikke noen dashboard TSX, og `next build` typesjekker den heller aldri (`next.config.mjs` setter `ignoreBuildErrors: true`), så foreldreløse identifikatorregresjoner der (#6625/#6909) var usynlige for CI. Forskjeller mot en frossen per-file/per-TS-code telling baseline (`config/quality/dashboard-typecheck-baseline.json`, samme foreldede håndhevingsmønster som `check:known-symbols`) — bare NEW feil utover den baselinede tellingen mislykkes i porten; ratched ned med `--update` når en forhåndseksisterende feil er fikset.                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:build-typecheck`           | Produksjonstype for hele apper over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), overflaten `typecheck:core` 27-filer godkjenningsliste og dashbordporten dekker ikke. Forskjeller mot `config/quality/build-typecheck-baseline.json`; en ny eller hevet per-(fil, kode) telling mislykkes, en lavere telling ber deg om å ratchet. `--update` nekter mens kjøringen inneholder et nytt eller hevet par med mindre `--force-regressions` er bestått, og nekter en nylig stanset fil med mindre `--force-nocheck` er bestått, så å utvide grunnlinjen for å bli grønn og gi en permanent stillhet er to separate bevisste handlinger. En bar `--force` avvises. Skanner også byggeomfanget for `@ts-nocheck` mot `config/quality/ts-nocheck-baseline.json`, fordi en fil som bruker det rapporterer ingen diagnostikk i det hele tatt og ellers ville være usynlig for hver gate. | Ja                                         |

#### To typesjekk-programmer svarer forskjellig

`typecheck:core` og `check:build-typecheck` kompilerer forskjellige programmer under forskjellige alternativer, og den samme filen kan være ren i den ene og full av feil i den andre.

`tsconfig.build.json` setter `"strict": false`, så `noImplicitAny` er av. Kjernekonfigurasjonen kompilerer en kurert 27-filers godkjenningsliste med strengere alternativer og følger hver oppførings importgraf, så filer som aldri vises i byggeprogrammet blir fortsatt sjekket der.

Konsekvensen er viktig når man skal vurdere om en fil er skrevet:** null diagnostikk under `check:build-typecheck` betyr ikke null** . Fjerning av `@ts-nocheck` fra 26 filer viste at 23 av dem var rene i byggeprogrammet; seksten av dem dukket opp rundt 120 implisitte feil i den strenge. Sjekk begge før du kaller en fil ren.

### Jobb: `quality-gate`

Kjører etter `lint` (den leser lojobbens ESLint-rapport), parallelt med enhetens shards og `test-coverage`: den venter ikke på dekning. Blokker smelter sammen ved feil.

| Manus                        | Validerer                                                                                                                                                        | Blokkering                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Sender ut `quality-metrics.json` (ESLint warning/error teller fra lojobbens rapport, OpenAPI og i18n UI dekning; ingen dekningsrapport i denne jobben)           | Ja (oppstrøms for skralle) |
| `quality:ratchet`            | Hver metrikk i `quality-baseline.json` unntatt `coverage.*` har ikke regressert (`--allow-missing --except coverage.`; ESLint advarsler ≤ grunnlinje)            | Ja                         |
| `check:duplication`          | Kodeduplisering (jscpd@4) overskrider ikke baseline i `quality-baseline.json`                                                                                    | Ja                         |
| `check:complexity`           | Syklomatisk kompleksitet på filnivå overskrider ikke grensen (kjerne ESLint `complexity` + `max-lines-per-function`)                                             | Ja                         |
| `check:cognitive-complexity` | Kognitiv kompleksitet skralle (`eslint-plugin-sonarjs`) — separat ESLint pass; CI kjører begge sammenslått som enkelt `check:complexity-ratchets` trinn          | Ja                         |
| `check:dead-code`            | Ubrukte eksporter / filer ratchet (knip) regresserer ikke vs grunnlinje                                                                                          | Ja                         |
| `check:compression-budget`   | Komprimeringsreferansebudsjett — per-motor token-sparegulv må ikke gå tilbake                                                                                    | Ja                         |
| `check:type-coverage`        | Prosentskreven skralle (`type-coverage`) går ikke tilbake; subsumerer i stor grad `typecheck:noimplicit:core`                                                    | Ja                         |
| `check:codeql-ratchet`       | Antall åpne CodeQL-varsler regresserer ikke (leser via `gh api`; grasiøst-hopp uten token) —-oppdateringskadens og manuell utløser: se "CodeQL ratchet" nedenfor | Ja                         |
| `check:type-scale-ratchet`   | Skala for setttype: størrelser under 12 px og `font-bold` i `src/` går bare ned (`typeScaleSubFloorSizes`, `typeScaleFontBold`); også i pre-commit-kroken        | Ja                         |

#### Dekningskrallen går i `test-coverage`

`coverage.*`-beregningene til `quality-baseline.json` blir ikke bedømt i `quality-gate`. `test-coverage`-jobben ("Dekning") bedømmer dem selv, rett etter trinnet som bygger den sammenslåtte rapporten (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` beholder metrikkene hvis navn starter med prefikset, `--except <prefix>` beholder annenhver metrikk (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.` leser samleren dekningssammendraget og ingenting annet: ingen ESLint walk og ingen lo-artefakt, så `test-coverage` er ikke avhengig av `lint`.
- Kjøringen i `test-coverage` er streng: den har ingen `--allow-missing`, så en `coverage.*`-beregning av grunnlinjen som rapporten ikke inneholder, mislykkes i jobben. Et filter som ikke velger noen grunnlinjeberegning (en skrivefeil i prefikset) avslutter 2 i stedet for å sende med null beregninger.
- Hver beregning av grunnlinjen bedømmes av nøyaktig én av de to jobbene; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` leser grunnlinjen og `ci.yml` og mislykkes når de to skivene overlapper hverandre eller utelater en metrikk.

Hvorfor splittelsen: `quality-gate` pleide å vente på `test-coverage` bare for å lese dekningssammendraget, som satte hele jobben på slutten av den kritiske veien CI, og `--allow-missing`-en forvandlet en fraværende dekningsrapport til en hoppet dekningsskalle. De deterministiske skrallene kjører nå hva som enn skjer med enhetsskårene eller med dekningsjobben. En dekningsregresjon mislykkes i `test-coverage` jobben (sjekk "Dekning"), ikke lenger "Quality Ratchet".

#### Enhetsdekning: slått sammen per shard

Hvert `test-unit` skår bretter sin egen rå V8-dekning, og `test-coverage` bretter de 16 resultatene inn i rapporten som avgjør. På hvert arrangement (en pull-forespørsel, en push, en omni-queue-kandidat, `merge_group`, en utsendelse):

- hvert shard kjører suiten med rå V8-dekning, forsegler den (`prepare-v8-coverage.mjs pack`), bretter den forseglede artefakten til ett delvis aggregat (`prepare-v8-coverage.mjs merge-shard`, med innrømmelsen, verifiseringen og folden `prepare` bruker) og laster den opp som `coverage-partial-<attempt>-<shard>`. Delen bærer det forseglede råmanifestet det ble foldet fra (`pack-manifest.json`, byte for byte). Et grønt skår laster ikke opp noe annet; et rødt skår laster fortsatt opp sine råfiler som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` velger produsenten av hvert shard med `select-v8-coverage.mjs <receipt> 16 partial` (det siste forsøket på shard, vellykket, med pakking, sammenslåing og opplastingstrinn utført: regelen de rå artefaktene fulgte, under sin egen kvitteringspolicy `v8-shard-partial-provenance-v1`), laster ned de 16 partiene etter artefakt-ID, bretter dem (`prepare-v8-coverage.mjs combine`) og rapporterer med thretch-en over c8.

Den mislykkes lukket. `combine` stopper jobben før c8 kjører når en del mangler, er av et annet forsøk, kjører eller kandidat, ble endret (den pakkede eller rå hash), er en rå artefakt under en dels navn, ikke er en kvitteringen valgte, ble slått sammen under en annen utsjekkingsrot enn de andre, eller oppgir andre råmaterialer enn det kan angis fra kilden, av kilden som er levert av bilen. `prepare` og `merge-shard` nekter en partiell under navnet på en rå artefakt, og hvert forventet shard må gi instrumentert dekning. Kontrollen mot det forseglede manifestet er deklarativt: det beviser at deldelen og manifestet den bærer stemmer overens, ikke at deldelen ble brettet fra disse råfilene, så en delvis smidd og forseglet igjen med et matchende manifest passerer, som en forfalsket råartefakt bestått tidligere. `tests/unit/build/v8-shard-partials.test.mjs` og `tests/unit/build/v8-partial-selection.test.mjs` pin avslag; `tests/unit/build/ci-coverage-per-shard.test.mjs` fester arbeidsflyten og kjører trinnene ende til ende.

Målt på de virkelige løpene (46251359087 og 46277472990): en partiell veier 25–29 MB der råartefakten til skåren veide 2,6–2,8 GB. En shard varer 40–70 s lenger: `merge-shard` tar 55–90 s og råopplastingen den erstatter tok 15–26 s. Den tregeste skjæren målt med sammenslåingen inne tok 27,8 minutter, omtrent 7 under `test-unit` grensen på 35 (på hver hendelse). Sammenslåingstrinnet har to tak, så en hengt sammenslåing mislykkes i trinnet og sharden beholder fortsatt sine råfiler: Kommandoen kjører under `timeout --kill-after=30s 300` inne i jobbens skall, og trinnets 6-minutters `timeout-minutes` forblir som løperagentens bakstopp. Agentens tak alene brant ikke da skjær 3 av kandidat b156 hang (jobb 142010779551, kansellert ved jobbgrensen 30 minutter senere). Dens haug er 2048 MB per V8-isolat: hovedtråden og opptil 4 verifiseringstråder forblir innenfor løperens 16 GB, hvor 8192 MB hver tillot 40 GB. Tiden kommer tilbake i `test-coverage`: den laster ikke lenger ned råartefaktene (126–259 s; 211 MB med partialer i stedet for 21,8 GB), frigjør ikke lenger løperdisken først (52–147 s; en vertsbasert løper hadde 87 GB ledig før det trinnet løp den ), og løp ikke lenger + gate ta + s; `combine` tok 26–29 s.

**En endring i tallene.** Per-shard-folden stemmer overens med den fulle folden av hver rå inndata på utførelsesantallet ved hver forskyvning av hver funksjon (87 079 funksjoner sammenlignet på den kjøringen, ingen med et annet antall), og så videre utsagn, linjer og funksjoner, som var identiske. Det er ikke enig i hvordan tilstøtende områder er nestet: flettebiblioteket føyer sammen tilstøtende områder med likt antall på hvert trinn, så nesteingen avhenger av rekkefølgen prøvene møtes i, og c8 teller en gren per område. På det løpet telte per-shard-folden 1360 flere dekkede grener og 1359 flere grener totalt: 84,86% ble 84,93% (+ 0,07 poeng). Det er et engangsskifte av metoden, ikke støy: omorganisering av de samme inngangene for hele folden flyttet grenantallet med maksimalt 5 av 10 838 på et utvalg av 159 råfiler. Dekningssperren beveger seg ikke på grunn av det: `coverage.branches` (grunnlinje 65.08, retning opp) svikter bare ved et fall, og `--require-tighten` er rådgivende mens `_policy.requireTighten` er `false` (hastighetsfasen). Grunnlinjen måles på nytt ved utgivelsen, aldri ved denne endringen.

**Hvordan byttet ble bestemt.** Inntil bryteren løp per-shard-sammenslåingen i skyggen på pull-forespørsler, ved siden av hele folden, og `scripts/ci/compare-v8-coverage-shadow.mjs` sammenlignet de to (artefakt `coverage-shadow-compare`, beholdt 14 dager). Dens `acceptable` krevde også at grentotalene holdt seg innenfor den målte rekkefølgestøyen (0,05 % av referansen), som nestedifferansen ovenfor overskrider ved konstruksjon, så kriteriet for bryteren er `equivalent`: samme innganger, skript, funksjoner og kildekart, samme antall ved hver forskyvning, og utsagn, linjer og funksjoner identiske. Full fold (`prepare`, som `select-v8-coverage.mjs` fortsatt tjener når ingen type er navngitt) og sammenligningen for lokal bruk: brett de samme forseglede råartefaktene begge veier og sammenlign.

**Kjent grense.** En partiell bærer ingen transformasjonsbevis, så `combine` kan ikke projisere en shards layout av en kilde på en annens: den nekter partialer slått sammen under forskjellige kassarøtter foran (`partial-checkout-roots-differ`). Hosted løpere sjekker ut under én sti, så skår der skiller seg aldri. Lagringsvariabelen som sender testskårene av en pull-forespørsel til de selvvertsbaserte sporene (av siden 2026-10-28) kjører dem under forskjellige baner: slått på, dekningsjobben for hver slik pull-forespørsel mislykkes med det avslaget inntil partialer bærer det beviset (`docs/ops/RUNNER_BOX.md`).

Ett tilfelle er kjent for å endre utførelsestall: en prøve på funksjonsnivå (ingen blokkdetalj) som har en telling. V8 rapporterer funksjoner uten blokkdetaljer bare når de aldri kjørte, og ingen med en telling dukket opp i 171 tusen ekte funksjonsprøver; den inkrementelle sammenslåingen vil beholde antallet av de to første slike prøvene, så resultatet vil avhenge av hvilke prøver som møtes først.

### Jobb: `quality-extended`

Blandet jobb, uten jobbnivå `continue-on-error`: et trinn som passerer `--ratchet` mislykkes jobben på en målt regresjon vs `quality-baseline.json`. Bare `check:circular-deps` og skannerinstallasjonstrinnet er rådgivende (trinnnivå `continue-on-error: true`). De eksterne skannerne installeres via `gh release download`; `check:secrets` hopper over (avslutt 0) når gitleaks er fraværende, mens `check:vuln-ratchet`, `check:workflows` og `check:openapi-breaking` fail closed når målingen mangler.

| Manus                    | Validerer                                                                                                                                                                                                      | Blokkering                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:circular-deps`    | Ingen sirkulære avhengigheter (dpdm)                                                                                                                                                                           | **Rådgivende**                                  |
| `check:bundle-size`      | Buntstørrelsen overstiger ikke hetten; en umålelig størrelse mislykkes også                                                                                                                                    | **Blokkering med --ratchet**                    |
| `check:secrets`          | Hemmelig skanning (gitleaks) — hopper over hvis binær fraværende                                                                                                                                               | **Blokkering med --ratchet**                    |
| `check:vuln-ratchet`     | Avhengighetssårbarheter (osv-skanner) regresserer ikke — `--ratchet` mislykkes som INCOMPLETE (avslutt 2) hvis den ikke måles                                                                                  | **Blokkering med --ratchet**                    |
| `check:workflows`        | Arbeidsflyt-lo (actionlint + zizmor); missing/broken-skannere, ugyldige rapporter eller manglende ratchet-grunnlinje mislykkes som INCOMPLETE. Gyldige funn følger den valgte strict/advisory/ratchet policyen | Utførelse kreves; zizmor skralleblokkering i CI |
| `check:openapi-breaking` | Offentlig API kontrakt mot festede hendelsesforpliktelser (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); nødvendig måling mislykkes lukket                            | **Blokkering med --ratchet**                    |

#### Hemmelig skanningsdekning og Git-historie

`check:secrets` skanner den avgrensede kataloglisten (`SECRET_SCAN_DIRS`) pluss, i en midlertidig katalog, de sporede filene ved depotroten. Listen inkluderer `tests/` og `docs/`. Den midlertidige rotkatalogen holder `node_modules/` og annenhver katalog ute av gangen, slik at porten holder seg innenfor jobbens tidsbudsjett. En regresjonstest mislykkes når en av disse stedene utelates fra skanningen. Kjente falske verdier i testarmaturer og dokumentasjonseksempler er godkjent individuelt i `.gitleaks.toml`, hver med sin grunn; en ny verdi teller fortsatt som et funn.

Hele Git-historien er** ikke** skannet etter en tidsplan. CI-arbeidstreskanningen dekker alle sporede steder ovenfor, og pre-commit `--staged` skanningen dekker hver commits iscenesatte filer, men ingen av dem krever historisk dekning. En tilbakevendende `gitleaks git` historievandring ville rescanne hver historisk blob på hvert løp, ville trenge sin egen baseline for testarmaturer hvis veier har endret seg siden de ble forpliktet, og vokser ubundet ettersom historien vokser; at løpende kostnad ikke ble akseptert for denne porten. Hvis det er mistanke om en lekkasje i historien, kjør `gitleaks git` lokalt mot det berørte området og roter legitimasjonen.

### Jobb: `docs-sync-strict`

Kjører for dokumenter eller kodeendringer i tillatt PRs til `main` eller `release/**`. Blokker smelter sammen ved feil. `docs-gates` jobben i `quality.yml` kjører også `check:docs-all` for disse endringene.

| Manus                          | Validerer                                                                                                                                            | Blokkering                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | Meta-gate som kjører de 6 underportene under sekvensielt                                                                                             | Ja                          |
| ↳ `check:docs-sync`            | CHANGELOG og OpenAPI versjonskonsistens, strenge `llm.txt`-speil når PR redigerer roten, og full speilkontroll i utgivelsesmodus                     | Ja                          |
| ↳ `check:docs-counts`          | Teller i prosa (tilbyderantall, migrasjonstelling osv.). To moduser: `pr` på funksjonen PRs, `release` andre steder — se "Avledede verdier" nedenfor | Ja                          |
| ↳ `check:env-doc-sync`         | Hver env var i `.env.example` er dokumentert i en dokumenttabell, og omvendt                                                                         | Ja                          |
| ↳ `check:deprecated-versions`  | Flagger versjoner eksplisitt tilskrevet OmniRoute (3.6.x og tidligere). Ignorerer datoer.                                                            | Bare med `--strict`         |
| ↳ `check:doc-links`            | Interne markdown-lenker i dokumenter løses til ekte filer (`[text]`/`(path)`-skjema)                                                                 | Ja                          |
| ↳ `check:fabricated-docs`      | Ruter, env vars, CLI kommandoer, kroknavn og filstier sitert i dokumenter finnes i kodebasen. Hard gate via `--strict`; soft-fail uten flagg.        | Ja (via `--strict` i CI)    |
| `check:cli-i18n`               | CLI `t()` nøkler finnes i `bin/cli/locales/en.json` (begge moduser); pt-BR / zh-CN / zh-TW paritet med `en.json` kun i utløsermodus                  | Ja                          |
| `check:openapi-coverage`       | OpenAPI-spesifikasjonen dekker minst et skraldegulv av ekte ruter                                                                                    | Ja                          |
| `check:openapi-security-tiers` | Sikkerhetsnivåkommentarer i `openapi.yaml` er i samsvar med `routeGuard.ts`-klassifiseringer                                                         | **Blokkering (én retning)** |
| `check:openapi-routes`         | Hver sti i `openapi.yaml` løses til en ekte `route.ts` (anti-hallusinasjon)                                                                          | Ja                          |
| `check:docs-symbols`           | Hver `/api/...`-referanse i `docs/**/*.md` løses til en ekte `route.ts` (anti-hallusinasjon)                                                         | Ja                          |
| `i18n translation drift`       | `docs/i18n/**` speil vs `.i18n-state.json` — rådgivende på PRs (speil oppdateres av oversettelsesbølgen), streng på push og nattlig                  | **Rådgivende** på PRs       |

#### Oversettelsesspeil er avledede filer (PR-modus vs utgivelsesmodus)

Oversettelsesbølgen (`docs/i18n-*` / `chore/i18n-*`, inkludert den planlagte `i18n-mirror-refresh.yml`) og utgivelsesoppdateringen omskriver oversatte speil og `.i18n-state.json`. Funksjonen PRs som endrer roten `llm.txt` begår også sine mekaniske kopier. Speilportene løser sin modus gjennom `scripts/check/lib/gateMode.mjs` i denne rekkefølgen, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, deretter Actions-hendelsen. Local kjører standard til `release`.

- `check:docs-sync` kjører hver sjekk i utgivelsesmodus. PR modus sjekker package.json/OpenAPI-versjoner, root CHANGELOG overskrifter og erstattede dokumenter. En hovedgren som er erklært som oversettelsesforfatter i `config/quality/derived-paths/*.json` kjører begge speilkontrollene strengt. En PR som redigerer `llm.txt` eller dens kopier kjører den strenge `llm.txt` kontrollen, og en PR som redigerer oversatte CHANGELOG-speil kjører den strenge CHANGELOG kontrollen. Begge docs-jobbene bruker den første overordnede av Actions PR merge-commit som diff-base. Når en PR endrer roten `llm.txt`, kjør `node scripts/i18n/sync-llm-mirrors.mjs` og commit utgangen med rotendringen. For andre PRs tolererer konsistenskontrollen nedarvet `llm.txt` drift når hvert speil eksisterer, beholder sin `---` separator og bærer enten rotkroppen eller kroppen de fleste speil deler.
- `check:pr-derived-paths` tillater disse mekaniske kopiene sammen med en rot `llm.txt`-endring når de forpliktede kopiene samsvarer med kopimaskinens utdata fra basisversjonene, inkludert deres lokalitetsoverskrifter. Andre oversettelser følger de eksisterende avledede familiereglene.
- Pre-commit-kroken kjører `check-docs-sync.mjs --mode=pr` fordi en vanlig lokal kjøring som standard er frigjøringsmodus, der et gammelt speil arvet fra basen vil blokkere hver påfølgende commit til oversettelsesbølgen kjører. Den samme regelen gjelder for enhver modus-bevisst gate drevet av en Husky-hook, med kroken som passerer `--mode=pr` og slippmodus-kjøringer som gir den strenge dommen.
- Speilinnholdsenhetstester (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) —-utgivelsesmodus hevder alle lokaliteter. PR modus hevder bare speilene som er aktuelle med den engelske kilden i henhold til `.i18n-state.json` (helfil-hash, eller den registrerte seksjons-hashen til seksjonen testpinnene) og hopper over de foreldede med en grunn. `target_hash` herkomstsjekker kjøres for hver lokalitet i begge modusene. Friskhet er per `##` pluss en mellomromsseksjon, enheten `run-translation.mjs` hashes; en lang seksjon (gatebeholdningen til denne filen er omtrent halvparten av den) betyr at enhver redigering i den etterlater disse speilene foreldede, og deres PR-modus påstander hopper til neste bølge. Et anker som den engelske kilden ikke lenger inneholder, faller tilbake til sammenligningen av hele filen.
- `i18n translation drift` — rådgivende på PRs, streng på push, nattlig og utgivelsesskjæringen, så et gammelt speil kan ikke sendes i en utgivelse.

`scripts/i18n/sync-llm-mirrors.mjs` (også eksportert som `syncLlmMirrors()`, med `--dry-run`) skriver om `llm.txt` speilene i PR som endrer kilden. Utgivelsesoppdateringen, oversettelsesbølgen og den planlagte `i18n-mirror-refresh.yml` kjører den også. Den planlagte oppdateringen oppdager arvet drift med en tørrkjøring og synkroniserer kopier før `check:docs-all`.

De tolv README SVGs under `docs/diagrams/` genereres (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenererer dem alle). Hver har en byte-sammenligningsenhetstest (`tests/unit/docs/readme-*-svg.test.ts`, jobb `test-unit`) som mislykkes når den forpliktede filen er gammel i utgivelsesmodus; i en PR dømmer `check:generated-artifacts` en SVG PR-redigeringene og basens drift overlates til utgivelsesoppdateringen (se [Genererte filer og avledede grunnlinjer](#generated-files-and-derived-baselines-written-at-release) ) — og `check:docs-counts` leser kanoniske tall fra deres `<text>`-noder — og det er grunnen til at skisseringstrinnet holder hver skisserte streng i filen som usynlig `<text>`. SVG kanoniske tall-sjekken leser filene oppført i `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, pluss `public/images/tier-flow-dark.svg` og `tier-flow-light.svg`; påstandene om gratis-for alltid, katalogoppføring, gjentakende pulje og scoringsfaktorer leser også `promise-pillars.svg`, `free-tier-budget.svg` og `strategies-grid.svg`. Tallene disse generatorene trekker (leverandørtotal, MCP verktøy, rutingstrategier, gratis-for alltid-leverandører, ...) kommer fra faktabildet `docs/reference/derived-facts.json` til `scripts/docs/readmeFacts.mjs`, ikke fra bokstaver, så regenerering av et diagram på en hvilken som helst gren reproduserer den forpliktede filen. `free-tier-budget.svg` trekker sine rader fra det samme øyeblikksbildet (`code.freeTierBudget`, katalogoppsummeringen fakta-proben registrerer), så en endring til `FREE_MODEL_BUDGETS` når kortet ved neste oppdatering i stedet for å bli CI rød.

### Avledede verdier: `pr` og `release`-portmodusene

En funksjon PR skriver aldri en verdi som avhenger av tilstanden til basen: leverandør, migrering, MCP-verktøy og strategitellinger, README SVG tallene, faktabildet. Ett trinn beregner alle på nytt, `npm run release:refresh-derived`, drevet av utgivelsen og av den nattlige avledede oppdateringen PR. Så** mellom utgivelsene er basen bak live-koden** , og en gate eller test som sammenlignet treet med live-koden vil være rød på hver PR etter at et søsken har lagt til en leverandør. Portene som dømmer avledede verdier kjører derfor i en av to moduser, løst av `scripts/check/lib/gateMode.mjs` (første kamp vinner):

1. `--mode=pr|release` på kommandolinjen;
2. `OMNIROUTE_GATE_MODE` miljøvariabelen (`pr` eller `release`);
3. automatisk, fra GitHub Actions-hendelsen: en `pull_request` hvis hode ikke er `release/v*`, en `merge_group`, eller en push til `omni-queue/**` → `pr`; alt annet (push, tidsplan, utsendelse, utgivelsen PR `release/v* → main`, enhver lokal kjøring) → `release`.

Hva `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) feiler i hver modus:

| Modus     | Mislykkes                                                                                                                                                                                                                                                                                                                                                                                                 | Trenger levende fakta |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Hver sjekk, streng likhet med fakta samlet fra treet (oppførselen porten alltid hadde): en gammel telling, versjon, dekningsgulv eller SVG nummer er en STRICT drift                                                                                                                                                                                                                                      | Ja                    |
| `pr`      | Bare hva endringen gjorde, avviket fra PR basen med de samme kravuttrekkerne: (1) en administrert verdi som ikke fantes i basen for den sjekken og filen ("PR edited a managed number — restore the line to the base text"); (2) et påkrevd krav basen bar og hodet mistet. Innholdsinvarianter som ikke trenger fakta, kjører som i utgivelsesmodus; Bare utgivelseskontroller er oppført og hoppet over | Ingen                 |

Agent-instruksjonsfilene har** ingen** avledet antall i det hele tatt: `AGENTS.md`, `llm.txt` (og dens `docs/i18n/*/llm.txt` kopier), bs `AGENTS.md` gaffelen, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` og hver `skills/*/SKILL.md` peker til kilden (for eksempel `ROUTING_STRATEGY_VALUES` i `src/shared/constants/routingStrategies.ts`) og til `npm run facts` i stedet. Den invariante "Ingen avledede tellinger (agent-instruksjonsfil ...)" feiler en telling der (leverandører, migreringer, MCP verktøy og omfang, rutingstrategier, poengfaktorer, moduspakker) i begge modusene, så utgivelsesoppdateringen trenger aldri å skrive om en instruksjonsfil.

I `pr` modus kan forfattergrenene redigere administrerte verdier: `chore/derived-*` (den nattlige oppdateringen PR), `release/v*` og oversettelsesbølgene `docs/i18n-*` og `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Købatcher (`merge_group`, Mergify drafts, `omni-queue/**`) blir ikke dømt igjen: de summerer PRs porten som allerede er dømt én etter én.

Utgangskoder: `0` clean · `1` STRICT drift (eller myk drift med `--strict`) eller et brudd på administrerte verdier · `2` infrastruktur — kodefakta kunne ikke samles inn (tsx-sonden mislyktes eller ble tidsavbrutt; tidsavbruddet er `OMNIROUTE_FACTS_TIMEOUT_MS`, standard PR CI diff. En utgang 2 er aldri en dokumentasjonsavvik: kjør jobben på nytt eller fiks miljøet.

Hvor hver modus kjører:

| Hvor                                                                                                  | Modus                                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funksjon PR — `ci.yml` jobb `docs-sync-strict`, `quality.yml` trinn "Docs nøyaktighet"                | `pr` (automatisk); jobben passerer basen som `BASE_SHA` og sjekker ut med `fetch-depth: 2`                                                                                                          |
| `merge_group`, `omni-queue/**` kandidater, fusjonstogets fulle portliste                              | `pr`                                                                                                                                                                                                |
| Slipp PR (`release/v* → main`), push, planlagte og manuelle kjøringer                                 | `release`                                                                                                                                                                                           |
| Utgivelsesgrønn (`scripts/quality/validate-release-green.mjs`)                                        | HARD elementer kjører med `OMNIROUTE_GATE_MODE=pr` ("brøt basen?"); DRIFT elementet `derived-refresh` kjører `npm run release:refresh-derived -- --check` (streng visning, åpner aldri en base-rød) |
| Frigjøring (`/generate-release` fase 0a og 1; ferdighetsledningen er en separat eiergodkjent endring) | `npm run release:refresh-derived` skriver de avledede filene; utgivelsen PR egne sjekker kjører deretter i `release`-modus                                                                          |
| `nightly-derived-refresh.yml` (daglig, høyeste `release/vX.Y.Z`, hoppet over under utgivelsesfrys)    | `npm run release:refresh-derived -- --profile=nightly`; på en diff holder den ONE PR åpen fra `chore/derived-refresh`; slår seg aldri sammen                                                        |

Kommandoene bak:

- `npm run facts` skriver ut hvert avledet tall som JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` skriver ut én verdi, `--snapshot` leser det forpliktede øyeblikksbildet i stedet for det levende treet. Avslutt 2 når fakta ikke kan samles inn.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) beregner de avledede filene på nytt i én omgang, i denne rekkefølgen (trinn-IDer for `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (øyeblikksbildet), `docker-pulls`, `numbers` (telleportens omskrivingsplan brukt på dokumentene, deretter ført til deres `docs/i18n/` speil), `readme-diagrams`(generert `SKILL.md` `skills`, tree ships `syncE2eTimings`), `e2e-timings` (svisker nøklene `ui-keys` `en.json` og, med `--rewritten-since=<ref>` — standard `origin/main` — re-køer engelske verdier skrevet om siden siste utgivelse; verdiene er oversatt i samme kjøring av backend konfigurert i miljøet eller i `.env` (`OMNIROUTE_TRANSLATION_*`, bare disse nøklene leses) eller med Google `verify-generated` `__MISSING__` `llm-mirrors` `--allow-untranslated` skriving må `check:generated-artifacts` og `check:agent-skills-sync` i frigjøringsmodus passere; hoppet over i `--check` og når `--only` utelater det; en feil er exit 2). `changelog` trinnet er opt-in (`--with-changelog`, kun utgivelsesprofil). `--profile=nightly` berører aldri et versjonskrav. Med `-- --check` skriver den ingenting og avslutter 1 når en fil vil endres eller en administrert verdi trenger en manuell redigering (viser begge); utgang 2 ved en infrastruktursvikt. `--json` skriver ut resultatet som JSON. `docker-pulls` trinnet summerer pull-tellingene til `diegosouzapw/omniroute` og `cheaperinference/omniroute` på Docker Hub og skriver det formaterte merket til `docs/badges/docker-pulls.json`. Trinnet hoppes over i `--check`, og oppdateringen fortsetter med alle eksisterende merkefiler intakt hvis en Docker Hub-forespørsel mislykkes.
- `docs/reference/derived-facts.json` er øyeblikksbildet av fakta den siste oppdateringen brukte. Bare oppdateringen skriver det. README SVG generatorene leser den, og PR-tidsenhetstester sammenligner de forpliktede dokumentene og genererte filene med den — aldri med live-koden. Suitens singel-live-sammenligning er "utgivelsesoppdateringen lukker syklusen" i `tests/unit/check-docs-counts-sync.test.ts`: med live-fakta, etterlater oppdateringens omskrivingsplan brukt i minnet ingen STRICT drift den ikke rapporterer, og re-planlegging endrer ingenting.

For å reprodusere lokalt (en lokal kjøring er som standard `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Uten en oppløselig base (ingen `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`) skriver en lokal `pr`-kjøring ut en advarsel og hopper over diff i stedet for å mislykkes.

### Jobb: `i18n-ui-coverage`

| Manus                             | Validerer                                                                                                                                                                                            | Blokkering             |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n nøkkeldekning er ≥ 65 %                                                                                                                                                                      | Ja (begge moduser)     |
| `check:ui-icu`                    | Hver melding i hver UI-katalog kompileres med `IntlMessageFormat`                                                                                                                                    | Ja (begge moduser)     |
| `check-ui-value-drift` (inline)   | En omskrevet engelsk** verdi** etterlater ingen gammel oversettelse                                                                                                                                  | Ja (bare utløsermodus) |
| `check-new-key-coverage` (inline) | EN** ny** Engelsk nøkkel oversettes i hver lokalitet — en `__MISSING__:`-markør blir avvist                                                                                                          | Ja (bare utløsermodus) |
| `check-key-completeness` (inline) | Hver UI katalog (og med `--catalog=cli`, hver CLI-katalog) har nøyaktig nøkkelsettet til `en.json`; i `pr` modus endret hver katalog PR mot seg selv ved flettebasen                                 | Ja (begge moduser)     |
| `check-translation-ratio`         | Real-oversettelsesforhold per lokalitet (identisk-til-engelsk / plassholder / manglende blader utenfor godkjenningslisten) må ikke overstige `config/quality/i18n-translation-baseline.json` + slakk | Ja (bare utløsermodus) |

Trenger `fetch-depth: 0` — verdidriftporten differer `en.json` mot flettebasen.

**To moduser (siden 2026-11-13).** En funksjon PR legger til eller omskriver nøkler i `en.json` (og `bin/cli/locales/en.json`) og berører ingen annen lokalitet; `check:pr-derived-paths` (jobb `pr-test-policy`, familie `config/quality/derived-paths/translation.json`) feiler en funksjon PR som gjør det. De andre lokalitetene fullføres én gang per utgivelse av `release:refresh-derived`, som kaller `syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (legg til manglende nøkler, beskjær dem som er slettet, merk oversettelser av omskrevet engelsk med `rewrittenSinceRef`, oversett), eller ved en oversettelsesbølge. Portene leser modusen fra `scripts/check/lib/gateMode.mjs`: i `pr` modus (funksjon PRs, `merge_group`, `omni-queue/**`) skriver utløsningsmodusportene over `SKIP reason=pr-mode` og går ut av 0; i `release` modus (utgivelsen PR, pusher til `main`, `workflow_dispatch`, lokale kjøringer) er de strenge som før, og på utgivelsen PR får de diff-bevisste `BASE_REF=origin/main`, så de bedømmer hver tast syklusen har lagt til eller omskrevet. Forhåndsvis feature-PR-dommen lokalt med `--mode=pr`.

En PR som fortsatt endrer lokale kataloger i `pr` modus (en oversettelsesbølge, utgivelsesoppdateringen, en rettelse som kun er oversettelse) blir ikke hoppet over: `check-key-completeness` bedømmer hver katalog den endret mot den samme katalogen ved sammenslåingsbasen (`scripts/i18n/lib/touched-catalogs.mjs`) og feiler på en nøkkel som katalogen mistet, en nøkkel `en.json` mangler, en ekte oversettelse blir til en `__MISSING__:`-verdi som ikke lenger interpolerer eller endrer til en placeholders/tags markør. en engelsk streng som PR ikke rørte. En ny katalog i PR må inneholde hele `en.json`-nøkkelsettet. Det dekker, for katalogene en PR berører, hva forholdet og CLI-paritetsportene ville se.

Lokale-paritetsenhetstestene (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) følger de samme modusene gjennom `tests/_helpers/localeParityMode.ts`: i `pr` modus hopper de over nøkkelparitetspåstander og overlater til utgivelsen å oppdatere plassholderpariteten til nøkler hvis engelsk endret siden sammenslåingsbasen (hver tast når enhetstestjobben ikke kan lese den). Den hjelperen er** bare** sanksjonert modus-betinget hopp: `check:test-masking` teller `.skip(` og `{ skip: true }`, men ikke den beregnede `{ skip: "<reason>" }` den returnerer, så `tests/unit/locale-parity-mode.test.ts` fester listen over tester som er tillatt å bruke den — legger til en er en gjennomgått redigering til den listen.

#### `check-ui-value-drift` — foreldet-oversettelsesport

Fanger den ene i18n-regresjonen som de andre portene strukturelt ikke kan se: en engelsk verdi skrives om og oversettelsene avledet fra den _forrige_ engelsken blir igjen, så ikke-engelske brukere fortsetter å lese selvsikkert formulert, nå feil kopi.

Dette ble sendt på ekte. `oauthModal.googleOAuthWarning` ble skrevet om da Antigravity-påloggingshjelperen landet (#5203);** 39 av 43 lokaliteter** holdt tekst som forteller operatørene om å "kopiere hele URL og lime den inn under" — en flyt som ikke kan fullføres for den leverandøren. Det gikk ubemerket frem til #8463 fordi:

- `sync-ui-keys` fyller bare nøkler som er** fraværende** , aldri de som er det** foreldet** ;
- `check-ui-keys-coverage` teller nøkkelen _tilstedeværelse_, så en foreldet oversettelse scorer som dekket;
- `check-translation-drift` sporer `docs/i18n/<locale>/**.md`-dokumentasjonen speiler — den leser aldri `src/i18n/messages/*.json`. Den kjører i jobb `docs-sync-strict`: rådgivende på PRs, streng på push og nattlig; oversettelsesbølgen oppdaterer speilene, ikke funksjonen PR.

**Diff-bevisst, ikke baseline-støttet.** Den sammenligner `en.json` ved flettebasen med arbeidstreet; for hver nøkkel hvis engelske verdi er endret, er enhver lokalitet som fortsatt har en uberørt oversettelse foreldet. Dette med vilje** fryser eksisterende gjeld** — a diff kan ikke avsløre hvilken gammel engelsk en langvarig oversettelse kom fra, så porten bedømmer bare hva den nåværende endringen berører. Alternativet (en per-nøkkel-hash-grunnlinje) vil koste en ~ 600 KB-generert fil, 3 × den største eksisterende grunnlinjen, som churning på hver i18n PR.

To måter å tilfredsstille det på:

1. oppdatere de berørte oversettelsene, eller
2. sett dem til `__MISSING__:<new english>` — kjøretiden serverer deretter den korrigerte engelsken (`src/i18n/request.ts::deepMergeFallback`, #7258) og nøkkelkøene for oversettelse.

Hvis strengen er** betydning** endret, foretrekker** gi nytt navn til nøkkelen** : en ny nøkkel kan ikke arve en gammel oversettelse. Det er mønsteret #8463 brukte.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Avslutter 0 med `SKIP reason=base-unresolved` når basiskatalogen ikke kan leses (grunn klone uten baseref), speiler `check-openapi-breaking`. Bare utgivelsesmodus: en funksjon PR omskriver engelsken og stopper der; utgivelsesoppdateringen markerer oversettelsene den etterlot seg (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Jobb: `i18n`

Full i18n-valideringsmatrise (én jobb per lokalitet). Hele jobben er rådgivende.

| Manus                           | Validerer                              | Blokkering                                                |
| ------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| `validate_translation.py quick` | Fullstendig oversettelse per lokalitet | **Rådgivende** (`continue-on-error: true` på hele jobben) |

### Jobb: `pr-test-policy`

Kjører kun på pull-forespørsler.

| Manus                  | Validerer                                                                                                                          | Blokkering |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs som endrer produksjonskode i `src/`, `open-sse/`, `electron/` eller `bin/` må inkludere eller oppdatere tester (hard regel #8) | Ja         |
| `check:test-masking`   | Endrede testfiler reduserer ikke netto påstandsantallet eller legger til `assert.ok(true)` tautologier                             | Ja         |
| `check:pr-evidence`    | PR body siterer test/VPS bevis for endringen (mekaniserer Hard Rule #18 ved å grepping PR prose — fragile, se Backlog)             | Ja         |

### Jobb: `test-vitest`

Løper etter `build`. Blokker smelter sammen ved feil.

| Suite            | Validerer                                    | Blokkering                                                                                                |
| ---------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Ja                                                                                                        |
| `test:vitest:ui` | UI komponent tester — vitest runner          | **Blokkering** — eksisterende feil er eksplisitt ekskludert i `vitest.config.ts`; nye feil svikter jobben |

### Jobb: `test-doc-pinned`

Kjører på en pull-forespørsel uten kode som endrer dokumenter eller meldingskataloger (`code != 'true'` og `docs == 'true'` eller `i18n == 'true'`). Blokker smelter sammen ved feil (adgangsbetingelse `pr-without-code`, som gjenspeiler jobbens `if`).

En slik PR hopper over enhets-, Vitest og integrasjonsjobbene, men noen tester leser et dokument eller en katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Fram til 2026-11-28 kjørte de bare i omni-kø-batchen, der en docs PR som brøt en gjorde hele batchen rød.

| Manus                                         | gjør det                                                                                                                                  |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Viser de sporede testfilene som navngir et endret dokument eller katalog, eller en katalog som inneholder det                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kjører den listen med kommandoene `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` og `test:vitest:ui`, lest fra `package.json` |

De endrede filene leses fra pull requestens merge commit, første overordnede mot merge (`git diff --name-only --no-renames HEAD^1 HEAD`): hva PR endrer på toppen av basisspissen, med begge banene til et nytt navn. Jobben navngir ingen hendelse SHA og henter ingenting, og den mislykkes hvis kassen ikke er en to-foreldre sammenslåing.

En test navngir en fil med en baneliteral, ved en import (relativ eller gjennom `@/` og `@omniroute/open-sse/` aliasene), eller ved en mal med interpolasjon, hvis statiske katalog teller (`docs/i18n/${locale}/...`-navn `docs/i18n`). Ett nivå av hjelpere følges: en ikke-testmodul under `tests/` eller `scripts/` som navngir den endrede filen pinner hver test som importerer den eller navngir banen. Valget feiler på siden av å kjøre en test. En fil ingen pakke med denne jobben samler inn (en e2e-spesifikasjon, en test av en underpakke) er oppført i jobbsammendraget og kjøres ikke.

Et tomt valg avslutter jobben før installasjon. Med kode i diff-en hopper jobben over: enhets-, Vitest og integrasjonsjobbene kjører hver test.

Det utvalget fortsatt ikke kan se, og derfor kjører bare i batchen:

- et dokument nås gjennom to eller flere hjelpemoduler (en hjelper til en hjelper);
- et dokument lest av et skript testen gyter uten å navngi skriptets bane som en bokstavelig, eller av en modul under `src/` eller `open-sse/` som testen importerer.

### Nattlige arbeidsflyter (planlagt, rådgivende)

Disse kjører på en cron-plan (og `workflow_dispatch`), aldri på PRs. Alle er rådgivende.

| Arbeidsflyt            | Validerer                                                                                                                                                  | Blokkering     |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | rask sjekk egenskapstester med et tilfeldig frø + høyt antall                                                                                              | **Rådgivende** |
| `nightly-resilience`   | haugvekstport, kaosfeilinjeksjon, k6 load/soak                                                                                                             | **Rådgivende** |
| `nightly-llm-security` | promptfoo injeksjonsvakt (blokkeringsmodus) + garak-sonder (hoppet over uten en leverandørhemmelighet)                                                     | **Rådgivende** |
| `nightly-schemathesis` | OpenAPI kontrakt fuzzing (skjematese) mot en live OmniRoute ved bruk av `docs/openapi.yaml` — overflater spesifikasjonsbrudd / uhåndtert 500s (Fase 8 B.4) | **Rådgivende** |
| `nightly-mutation`     | Stryker mutasjonstesting score over den raske enhetsbanen — overlevende mutanter overflate svake påstander                                                 | **Rådgivende** |
| `nightly-compat`       | Nodemotorkompatibilitetsmatrise på tvers av de støttede `engines.node` områdene                                                                            | **Rådgivende** |

Release-Green (`nightly-release-green.yml`) kjører også `check:fresh-install-natives` i sine planlagte sveip, aldri på et push. Det løser våre erklærte avhengigheter slik `npm install -g omniroute` gjør, uten vår låsefil eller `overrides`, og laster ikke ned noen pakke. En innebygd pakke som løses til flere versjoner er HARD. En innebygd pakke nyere enn `package-lock.json` er bare oppført. Når npm ikke løser seg, rapporteres elementet som DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` beholder `ci.yml`, `preview-artifact.yml`, Release-Green og `preflight-build.sh` på pakken som `npm-publish.yml` sender: de samme skriptene som endrer innholdet, i samme rekkefølge, og de samme oppstartsalternativene. `check:pack-boot` genererer CLI-kommandoene for sin egen pakke og gjenoppretter deretter de forpliktede filene.

Ytelsesgrunnlinjer (heap, TTFB, byggetid) registreres, ikke gated: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Hastighetsfase (2026-08-30 → v4.0 LTS): hver grunnlinje løsnet med 20 %

Eieravgjørelse (2026-08-30): frem til v4.0-modulariseringen er frakthastigheten viktigere enn å holde gjeldslinjen. Hver eneste** numerisk** Ratchet-grunnlinjen ble løsnet med 20 % i ett kontrollerbart pass, og fasen er deklarert i `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Hva endret seg                                                                                                                                                                              | Hvor                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lavere-er-bedre teller × 1,2, høyere-er-bedre prosenter ÷ 1,2 (dekningsgulv 60 beholdes, `eslintErrors` forblir 0, `eslintWarnings` 0 → 20 % av frossen undertrykkelse) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note lister hver før → etter)                    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, hver `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                         | `file-size-baseline.json`                                                                              |
| per-fil / per-TS-kode teller × 1.2                                                                                                                                                          | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` blir rådgivende mens `_policy.requireTighten === false`                                                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nattlige `bank-ratchet-shrinks` -pauser (det ville banke den målte krympingen og oppheve takhøyden)                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

Tillatelseslister (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, ...) er** ikke** budsjetter og ble ikke rørt. Pass/fail policy-porter (hemmeligheter, SQL -regler, docs/env kontrakt, i18n-paritet, enhetstester) er uendret — en rød test er fortsatt en rød test.

**Verktøy**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — en-skuddsavslapning (`scripts/quality/relax-baselines.mjs`); nekter å løpe to ganger med samme lapp.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — måler hver numerisk port slik CI gjør og skriver ut gjenværende takhøyde per port (`scripts/quality/baseline-headroom.mjs`). Den nattlige `baseline-headroom` jobben publiserer tabellen i sammendraget av arbeidsflytkjøringen og laster opp JSON/Markdown rapporten som `baseline-headroom-<run_id>`, beholdes i 90 dager. Advarsels- og kritiske rader identifiserer porter innenfor 10 % av taket eller allerede over det. Gjennomgå disse rapportene som den tidlige advarselen for budsjetter som blir brukt; inspiser den fornærmende portens `_rebaseline_*` notater. Jobben oppretter eller oppdaterer ikke lenger et permanent problem; #12149 bevarer den tidligere rapporthistorikken.

**Ny kodemodus (Clean-as-You-Code) — siden 2026-08-30, kun PR hurtigsti**

På `pull_request` -hendelser sender `quality.yml` `--base-ref <PR base SHA>` til `check:file-size`, `check:complexity-ratchets` og `check:dead-code`. For `check:complexity-ratchets` og `check:dead-code` sammenligner porten HEAD med flettebasen** begrenset til filene PR berørte** (`scripts/check/newCodeMode.mjs`: sammenslåingsbasen materialiseres i en engangs `git worktree`, ESLint/knip kjøres der og på HEAD, er antallet per fil forskjellig):

- **blokkering** — PR til cyclomatic/cognitive -brudd eller døde eksporter i filer den endret (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` i loggen);
- **rådgivende** — den globale totalen vs. den frosne grunnlinjen. Nedarvet drift røds aldri en uskyldig PR; driften fryses på nytt ved utgivelsesavstemming og overvåkes av takhøydejobben.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522): it checks every source and test file in the tree, reads each one's line count at the PR base with `git show`, and fails a file only when it grows past the larger of its baseline ceiling (`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` bruker den samme regelen for enkelttallet (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): på PR hendelser passerer både `quality.yml` fast-gates og `ci.yml` lint-jobben PR basen SHA, base-commit måles fra en `git archive` eksport, og PR mislykkes bare når `open-sse → src` kanttellingen overstiger den største av `metrics.boundaryOpenSseToSrc` og tellingen på basen. Basedrift over taket er rapportert (`base drift herdado`), men rødt aldri en uskyldig PR; push → main beholder det absolutte taket, og en uløselig base SHA faller tilbake til den med en advarsel. Ved en relativ feil, viser porten opptil ti importkanter som er fraværende fra basen som `[boundary] new edge: <from> → <to>` før dommen og rapporterer hvor mange den har utelatt. I GitHub Actions produserer hver listet kant også en feilanmerkning, koblet til importfilen når banen passer innenfor visningsgrensen på 200 tegn og ikke inneholder noen eldre `##[` arbeidsflyt-kommandomarkør.

En omni-queue-kandidat (et push til `omni-queue/**`, se [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) får samme behandling som en pull-forespørsel: begge arbeidsflytene passerer kandidatbasen (`needs.changes.outputs.candidateBase`) som `--base-ref`, og `check:ts7-diagnostics-ratchet` kjører mot den også. For de to nye kodeportene er sammenligningsgrunnlaget at SHA i seg selv, ikke den første overordnede til toppflettingen, forplikter seg, så hver pull-forespørsel i partiet blir bedømt.

`workflow_dispatch` kjører, det utgivelsesgrønne sveipet og den nattlige takhøydejobben har ingen PR base og holder den absolutte (globale) sammenligningen. Dekning, duplisering og typedekning forblir globale for nå (verktøyene deres produserer ikke en billig forskjell per fil) — kandidater for samme behandling.

**Lukker fasen ved v4.0 (LTS = strammere enn før, ikke "tilbake til normal")**

1. På det rene `release/v4.0.0` tipset: `npm run quality:headroom --json` for posten, deretter `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, hver typesjekkports `--update` — hver grunnlinje faller til den målte verdien.
2. Slett `_policy` fra `quality-baseline.json` (tilkople `--require-tighten` og nattbanken), gjenopprett `THRESHOLD = 36` (eller høyere) i `check-openapi-coverage.mjs`.
3. Stram mer enn målt der modulariseringen lønnet seg: filstørrelse `cap` tilbake til 1000 (eller 800), dekningsgulv + 5, død eksport 0 for de modulariserte pakkene.

## Ratchet-baseline (`quality-baseline.json`)

Ratchet-motoren (`scripts/quality/check-quality-ratchet.mjs`) leser `quality-baseline.json`
og sammenligner den med den nylig innsamlede `quality-metrics.json`. Alle metrikker som går
tilbake utover epsilon-verdien, får bygget til å feile. I `ci.yml` kjøres motoren to ganger, på
disjunkte deler av baseline-filen: `--only coverage.` i `test-coverage` og `--except coverage.` i
`quality-gate` (se
[Coverage-ratcheten kjører i `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Gjeldende sporede metrikker:

| Metric                | Direction | Meaning                               |
| --------------------- | --------- | ------------------------------------- |
| `eslintWarnings`      | `down`    | Antallet ESLint-advarsler må ikke øke |
| `coverage.statements` | `up`      | Setningsdekningen må ikke reduseres   |
| `coverage.lines`      | `up`      | Linjedekningen må ikke reduseres      |
| `coverage.functions`  | `up`      | Funksjonsdekningen må ikke reduseres  |
| `coverage.branches`   | `up`      | Grenedekningen må ikke reduseres      |

Slik oppdaterer du baseline etter en reell forbedring:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flagget `--update` skriver de gjeldende målte verdiene til `quality-baseline.json`.
Å registrere en forbedring er release-/nattlig arbeid, ikke arbeid for en feature-PR:
`--require-tighten` (Fase 6A.5) slår bare fast en forbedring som ikke er registrert, i release-modus
(push, schedule, release-PR-en og lokale kjøringer). I en feature-PR (`pr`-gate-modus) skriver den
forbedringen som informasjon og godkjenner; en regresjon feiler i begge moduser. I velocity-fasen
er den veiledende overalt (`_policy.requireTighten: false`). Se
[Genererte filer og avledede baseliner skrevet ved release](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-ratchet: oppdateringsfrekvens og manuell utløsning

**Omfang.** I en pull request (`CODEQL_RATCHET_SCOPE: auto` i `ci.yml` → `quality-gate` og
`quality.yml` → `lint-guard`) vurderer gaten det PR-en introduserer: åpne CodeQL-varsler fra
PR-ens egen analyse (`refs/pull/N/head`, ved head-commiten) der varselnummeret ikke er åpent på
base-branchen. Den feiler bare når PR-en introduserer minst ett varsel og antallet på basen pluss
de introduserte varslene overskrider `metrics.codeqlAlerts.value`. Den venter i opptil
`CODEQL_RATCHET_WAIT_SECONDS` (900 i begge arbeidsflytene; `--wait` har forrang over denne), og
spør hvert 60. sekund etter head-analysen. En 5xx-feil prøves på nytt én gang. Uten en analyse,
eller ved en annen API-feil, faller den tilbake til release-omfanget nedenfor og sier fra om dette
i loggen. Når basen allerede er over grensen, skriver PR-omfanget en `::warning`-merknad
("release over the CodeQL ceiling: N > M") på PR-sjekken uten å feile PR-en. Gjenskap en
PR-vurdering lokalt med
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Hvor release-omfanget blokkerer.** Release-omfanget teller de åpne varslene på
standardbranchen opp mot grensen. Det blokkerer bare ved push til `main`: `ci.yml` og
`quality.yml` kjører ved push bare for `main` og `omni-queue/**`, steget har
`continue-on-error` for en omni-queue-kandidat, og Release-Green registrerer det som et DRIFT-
element, som aldri åpner en base-red. Før `main` blokkerer derfor en release over grensen
ingenting: to PR-er som hver legger til ett varsel på en base med 5, godkjennes begge, og
releasen når 7 uten en rød sjekk, bare med `::warning` på senere PR-er. Den valgfrie
`validate-release-green.mjs --codeql-hard` (av som standard; eierens beslutning) gjør et målt
antall over grensen HARD, slik at den åpner base-red-saken som holder tilbake merges. En hoppet
over måling forblir DRIFT. Hvis den aktiveres i `nightly-release-green.yml`, trenger den også
`security-events: read` og `GH_TOKEN` på valideringssteget. Uten dette hopper ratcheten over, og
elementet rapporterer "not measured".

Release-omfanget leser **repo-tilstand, oppdatert etter en tidsplan — ikke per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` rapporterer
`state: configured`, `schedule: weekly`: GitHub-skanningen for default-setup, ikke en analyse
per push. Konsekvensen er at release-omfanget etter at en PR som **fikser** varsler, er merget,
fortsetter å lese det gamle, høyere antallet frem til neste planlagte skanning kjøres. Åpne PR-er
vurderes i PR-omfanget, så det utdaterte release-antallet gjør dem ikke lenger røde.

**Manuell oppdatering**: `gh workflow run codeql.yml --ref release/vX.Y.Z` kjører analysen på nytt
og publiserer varsler på nytt i løpet av minutter. Les `.github/workflows/codeql.yml`
først — toppteksten forklarer at den bare er `workflow_dispatch`-basert **fordi den er i
konflikt med GitHubs "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Å gjenopprette `push`-/`pull_request`-/
`schedule`-utløsere krever først en **handling fra eieren**: Settings → Code security →
CodeQL: Default → Advanced. Ikke legg til en `schedule:`-utløser uten denne endringen — den vil
bare produsere kjøringer som feiler.

**Stram inn baselinen etter at antallet synker** — `node scripts/check/check-codeql-ratchet.mjs
--update` skriver det nye målte antallet til `quality-baseline.json` →
`metrics.codeqlAlerts.value`, slik at ratcheten ikke i stillhet tillater en regresjon tilbake
til den gamle grensen. Eksempel (2026-09-02/03): PR #12502 fikset 7 reelle varsler
(13 → 6 målte åpne); PR #12530 strammet inn den fryste baselinen fra 11 → 6 for å samsvare;
de gjenværende 6 ble deretter avvist med en begrunnelse per varsel, ned til 0 åpne.

**Avvisninger er operatørens beslutning (Hard Rule #14)** — avvis aldri et CodeQL-varsel
uten å registrere den tekniske begrunnelsen i avvisningskommentaren: `won't fix` for et krav
fra en oppstrømsprotokoll, `used in tests` for en test-fixture, `false positive`
for en sanitizer som CodeQL ikke kan se (presedens: `docs/security/ERROR_SANITIZATION.md`).

---

## Policy for nye testforsøk (WS5.4, v3.8.49)

Nye forsøk gjelder per runner, aldri som en global standard — globale nye forsøk gjør reelle regresjoner
til usynlige flakiness-problemer:

| Runner           | Policy                                                                                                                              | Hvorfor                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` i CI kun, med `trace: on-first-retry`                                                                                  | Timing i nettleser og nettverk er genuint ikke-deterministisk; et nytt forsøk med en trace gjør en flake til et diagnostiserbart artefakt |
| Vitest           | INGEN globalt nytt forsøk. En dokumentert flakiness-test får et eksplisitt nytt forsøk per test (synlig i diffen, gjennomgått i PR) | Holder karantenelisten i repositoriet, aldri ugjennomsiktig                                                                               |
| node:test (unit) | INGEN nye forsøk, noensinne                                                                                                         | En flakiness-test på enhetstesten er en feil i testen — fiks den, ikke kjør den på nytt                                                   |

Mål-SLO-er når flakiness-telemetrien er på plass (WS5.2/5.3): <1 % flakiness-rate per test
(terskel for «fiks nå»), ≥95 % bestått-rate per pipeline. Referanseverdier fra bransjen —
kalibrer på nytt mot våre egne målinger.

## Ratchet-avvik på utgivelsesnivå (WS5.5, v3.8.49)

Når en ratchet (filstørrelse, kompleksitet, eslint-advarsler) regresserer på den RENE utgivelsestuppen
— det vil si at KOMBINASJONEN av sammenslåinger førte til regresjonen, og ingen enkelt PR gjenskaper
regresjonen på sin egen gren — tilhører rettingen **utgivelsesansvarlig, én gang, på
utgivelsesgrenen**: foretrekk utskilling/refaktorering; oppdater bare referansenivået med den dokumenterte
begrunnelsesoppføringen. Skyv aldri kombinasjonsavvik over på en bidragsyters PR, og oppdater aldri
referansenivået per PR (det skjuler reelle regresjoner). Skill først mellom årsakene: gjenskap
feilen mot den rene tuppen i et test-worktree før du antar at PR-en din forårsaket den.

## Genererte filer og avledede grunnlinjer (skrevet ved utgivelse)

Plan 2026-11-13 («avledede tall og tekster løses bare ved utgivelse»): En funksjons-PR endrer
**kilden** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, ferdighetskatalogen,
katalogen for gratisnivået og en ny e2e-spesifikasjon. Den genererer ikke filene som beregnes fra
denne kilden på nytt, og den legger ikke en målt forbedring inn i en grunnlinje. Disse filene
skrives om én gang, av oppdateringen ved utgivelse (`release:refresh-derived`) eller av en nattlig
oppdaterings-PR. Før dette hadde hver søsken-PR sin egen genererte kopi, som kom i konflikt med
den neste sammenslåingen (2026-11-13: 30 av 321 åpne PR-er skrev om `PROVIDER_REFERENCE.md`, og
26–28 skrev om README-diagrammene).

**Kontrollen.** `check:pr-derived-paths` (jobben `pr-test-policy`) feiler en funksjons-PR som endrer
en fil i en familie i `config/quality/derived-paths/`:

| Familie     | Filer                                                                                                                                                                                                                                                             | Skrives om av                                                                                                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; de tolv genererte README-SVG-ene; `skills/*/references/**`; `SKILL.md`-filene som ikke har en egendefinert blokk | `release:refresh-derived` (fakta, docker-pulls), `node scripts/release/reach-facts.mjs` (nattlig), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Skriveprosesser (`release/v*`, `chore/derived-*` og `chore/bank-ratchet-*` for grunnlinjer) er
unntatt; det samme gjelder en PR som bare endrer én familie sammen med tilhørende følgefiler (for
`generated`: genereringsskriptene, testene deres, inndataene til agentferdighetene —
`src/shared/constants/agentSkills.ts`, de håndskrevne `skills/**`-dokumentene,
`docs/openapi.yaml` — og `changelog.d/**`), for eksempel en endring av helteoppsettet med sin
regenererte SVG, eller en ferdighetsretting der testen leser de regenererte `SKILL.md`-filene. En
`SKILL.md` med en håndskrevet `<!-- skill:custom-start -->`-blokk tilhører ikke familien:
den egendefinerte blokken forblir redigerbar ved siden av en funksjon.

Opprydding av foreldreløse filer vurderes heller ikke etter familiene: En PR kan slette
`docs/i18n/<locale>/<doc>` når sammenslåingsbasen hadde dette speilet og `<doc>` ikke lenger
finnes i PR-ens hode, og kan redigere `.i18n-state.json` bare for å fjerne slike dokumenter fra
`sources`. Kontrollen lister disse filene under `orphan-cleanup`. Sletting av speilet til et
dokument som fortsatt finnes, er fortsatt et brudd: Ingen annen pipeline sporer denne tilstanden,
og speilene for `llm.txt` og `CHANGELOG.md` har egne skriveprosesser.

**Kontrollene, per portmodus** (`scripts/check/lib/gateMode.mjs`; hjelpen
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontroll                                                                                | `release` (push, tidsplan, release-PR, lokal)                                           | `pr` (funksjons-PR, købatch)                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                               | alle skills må være lik generatorens resultat                                           | bare skills der den genererte teksten (utenfor den egendefinerte blokken) eller `references/` endres av PR-en; ellers `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README-SVG-er + e2e-tidsmålinger; krever full historikk)   | alle SVG-er må være lik generatorens resultat; alle spesifikasjoner må ha en tidsmåling | bare artefaktene PR-en endrer; resten `SKIP reason=pr-mode`; ingen diff-base → alle artefakter vurderes (feil ved manglende grunnlag)                                                                                          |
| Tester for byte-sammenligning av README-SVG-er (`tests/unit/docs/readme-*-svg.test.ts`) | alle SVG-er                                                                             | bare en SVG PR-en endrer, når basen kan løses; `test-unit` sin grunne PR-checkout har ingen base, så testen hoppes over der med `SKIP reason=base-unresolved`, og `check:generated-artifacts` har ansvaret for sammenligningen |
| Kompletthet for e2e-tidsmålinger (`tests/unit/balance-e2e-shards.test.ts`)              | alle spesifikasjoner må ha en oppføring                                                 | samme regel som for SVG-testene (en ny spesifikasjon kjører med medianvekten)                                                                                                                                                  |
| `check-quality-ratchet.mjs --require-tighten`                                           | en forbedring som ikke er bokført, feiler (med mindre `_policy`)                        | forbedringen rapporteres, men gir aldri feil; en regresjon feiler fortsatt                                                                                                                                                     |

Release-modus beholder vurderingene, avslutningskodene og meldingene disse kontrollene hadde før oppdelingen; det legges høyst til én linje som angir den løste modusen (`[agent-skills-sync] mode=release (auto: local run)`).
Testene hoppes over via node:test sitt `{ skip: releaseOnlyUnlessTouched(...) }`-alternativ, som
`check:test-masking` viser i en rapportblokk (det er verken `.skip(` eller `{ skip: true }`, så det
regnes ikke som et hardt hopp over). `check:generated-artifacts` kjører der basen kan løses: jobben
`lint` (`fetch-depth: 0`), rett etter `check:agent-skills-sync`. Lokalt viser
`npm run check:generated-artifacts -- --mode=pr` hva dette trinnet vurderer på en PR. Kryssjekken av
leverandørtotalen i `check:docs-counts` ("Provider reference total (doc vs live modules)") er en del av
opptellingskontrollen og følger kontrollens egne moduser.

Ikke en del av en familie, med hensikt: policyfiler som avgjøres av mennesker (`gate-manifest.json`, tillatelseslistene,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) og grenser som en
funksjons-PR kan måtte redigere sammen med kode (`quality-baseline.json`-metrikkinføringer, baselineverdiene for
typekontroll/filstørrelse/kompleksitet, `eslint-suppressions.json` — ryddes av pre-commit-kjøringen av
ESLint når en PR retter et fastfrosset brudd). `src/i18n/routeNamespaces.generated.json` er også
generert, men forblir i funksjons-PR-er: appen importerer den ved kjøring, så den kan ikke vente på en oppdatering.

## Lagring av ratchet-reduksjoner — den nedadgående retningen (#8584)

Ratchet-mekanismen er bare halvautomatisk, og det er feil halvdel. Å **heve** en grense er en
manuell JSON-redigering som tar ti sekunder, og er den raskeste måten å oppheve blokkeringen av en PR med feil.
Å **senke** en grense krever at noen kjører `--update` og committer resultatet — og før
jobben `bank-ratchet-shrinks` kom på plass, var det ingen arbeidsflyt som gjorde dette. Den målte konsekvensen
(2026-07-25): 18 fryste filer lå allerede på eller under grensen på 800 linjer for nye filer, den verste
på 132× (`src/shared/validation/schemas.ts`, 19 linjer med en grense på 2 523); det
øvre kompleksitetstaket steg `1794 → 2169` gjennom ~37 merknader om oppdatering av referansenivået, med nøyaktig én
reduksjon (−1); og «stram inn via `--update` i neste syklus» ble skrevet 31 ganger og fulgt opp
én gang. En grense som overlever koden som ga grunnlag for den, gjør i stillhet hver fullførte
oppdeling om til vekstrom for den neste som redigerer filen.

`nightly-release-green.yml` → jobben **`bank-ratchet-shrinks`** lukker denne sløyfen:

|             |                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| Kjører ved  | `schedule` (3×/dag) + `workflow_dispatch` — bevisst **ikke** `push`                                              |
| Måler       | den høyeste `release/vX.Y.Z`, med samme oppløsning og injeksjonsvern som `release-green`                         |
| Skriver     | `check:file-size --update` og `check:complexity-ratchets --update` (begge kan konstruksjonsmessig bare redusere) |
| Verifiserer | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Leverer     | én alltid oppdatert PR mot utgivelsesgrenen — tvangsoppdatert, aldri spammet                                     |

Lagring gjøres satsvis i stedet for ved hver push fordi den ikke har noe latenskrav (en reduksjon
lagret innen 8 timer er godt nok), mens en kjøring per sammenslåing ville bygget PR-grenen på nytt gjentatte ganger
under sammenslåingskampanjer og betalt kostnaden for en full ESLint-gjennomgang hver gang. Deteksjon skjer fortsatt ved
push (`release-green`); bare lagringen gjøres satsvis.

### Sikkerhetsverifikatoren

Jobben skriver til referansenivåene uten tilsyn, så `verify-ratchet-bank.mjs` er det som gjør
dette akseptabelt. Den sammenligner treet etter `--update` med `HEAD` og **avbryter jobben
før noen commit finnes** — uten å åpne noen PR — med mindre hver endring er én av følgende:

- en numerisk `frozen`- / `testFrozen`-oppføring som er **senket** eller **fjernet**
- `complexity-baseline.json` → `count` er **senket**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` er **senket**

Alt annet feiler: å heve et tall, legge til en oppføring, endre `cap`/`testCap` eller
slette/omskrive en `_rebaseline_*`-merknad (disse merknadene er revisjonssporet som forklarer hvorfor hvert
tak finnes, og lagres i det samme `frozen`-objektet som filoppføringene).
En bot som kunne heve en grense, ville vært klart verre enn status quo. Regresjonsvern:
`tests/unit/verify-ratchet-bank.test.ts`.

Jobben pusher aldri til `release/*` — et menneske slår sammen PR-en, slik at en feilaktig måling
ikke kan bli lagt inn uten gjennomgang.

## Tillatelseslistepolicy

Hver gate som ikke kan svikte på forhåndseksisterende brudd bruker en fryst godkjenningsliste (f.eks. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politikken er:

**Rett opp grunnårsaken; bruk tillatelseslisten bare når bruddet allerede eksisterer og ikke kan fikses i samme PR.**

Når du legger til en oppføring på en godkjenningsliste:

1. Legg ved en kommentar med begrunnelsen.
2. Referer til sporingsproblemet (f.eks. `// #3498 — Phase 2 feature, not yet implemented`).
3. Fjern oppføringen i samme PR som fikser bruddet — en foreldet oppføring som ikke lenger undertrykker et aktivt brudd er i seg selv en defekt (6A.3 stale-enforcement vil svikte porten på en foreldreløs tillatelsesliste-post når den er implementert).

Gjøre** ikke** legg til godkjenningslisteoppføringer for å få tester til å bestå raskere. En grønn port med en voksende tillatelsesliste er en falsk kvalitetsfølelse.

### Når en port svikter på din PR

1. **Les portutgangen nøye** — det forteller deg nøyaktig hvilken fil eller symbol som brøt regelen.
2. **Rett opp bruddet** — de fleste porter er deterministiske filsystemsjekker som passerer så snart koden er riktig.
3. **Hvis bruddet er eksisterende** (dvs. du introduserte det ikke, men porten dekker det nå): legg til en godkjenningsliste med en begrunnelseskommentar og et sporingsproblem.
4. **Hvis porten er en skralle** (dekning, ESLint -advarsler, duplisering, kompleksitet): endringen din gjorde metrikken verre. Løs det underliggende problemet, eller kjør (sjelden) `npm run quality:ratchet -- --update` hvis endringen er tilsiktet og den metriske degraderingen er akseptabel — men dokumenter hvorfor i PR -beskrivelsen.
5. **Rådgivende porter** (`continue-on-error: true`) er informative — de blokkerer ikke sammenslåing, men vises i CI sammendraget. Fiks dem uansett.

---

## Legge til en ny port

1. Opprett `scripts/check/check-<name>.mjs` (eller `.ts`). Policyporter avsluttes med 0/1.
   Porter av skralletypen sender en måleverdi til `quality-metrics.json` via `collect-metrics.mjs`.
2. Legg til `"check:<name>": "node scripts/check/check-<name>.mjs"` i `package.json`.
3. Koble den til i `.github/workflows/ci.yml` under riktig jobb
   (policy → `lint` eller `docs-sync-strict`; skralle → `quality-gate`).
4. Hvis den har en tillatelsesliste, bruk `reportStaleEntries()` fra
   `scripts/check/lib/allowlist.mjs` slik at foreldede oppføringer oppdages automatisk.
5. Skriv en test i `tests/unit/build/` som dekker portens deteksjonslogikk.
6. Oppdater dette dokumentet (legg til en rad i den relevante jobbtabellen).

---

## Agentverktøy: LSP-in-the-loop (valgfritt)

I tillegg til CI-portene leveres OmniRoute med et **valgfritt** `agent-lsp`-rammeverk
(en `.mcp.json` på prosjektnivå, fase 7, oppgave 15). Opprett `.mcp.json`
for å eksponere en TypeScript-språkserver for kodeagenter, slik at de løser symboler /
diagnostikk **før** de skriver kode — et «kompiler før du hevder»-supplement til
`typecheck:core` som stopper feil med «oppdiktede symboler» ved kilden. Det lastes med vilje
ikke inn automatisk (du velger og verifiserer MCP↔LSP-broen); en ødelagt oppføring logger bare en
tilkoblingsfeil og avbryter aldri økter.

---

## Rationaliseringsetterslep (ROI-gjennomgang — Fase 9 Bølge 3)

Denne oversikten ble avstemt mot `ci.yml` 2026-06-17 (den forrige versjonen utelot
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). En ROI-gjennomgang av det avstemte
settet identifiserte følgende kandidater for rasjonalisering. **Sammenslåingene er
mekaniske CI-endringer; aktiveringene/deaktiveringene og fjerningene er
policybeslutninger som er forbeholdt operatøren.** Ingenting nedenfor er tatt i bruk ennå.

**Også udokumentert ovenfor** (veiledende, lavt signal): `docs-lint`-jobben
(markdownlint + Vale, hele jobben med `continue-on-error`) og de frittstående
skannerarbeidsflytene `semgrep.yml` / `codeql.yml` / `scorecard.yml`.
`semgrepFindings: 0` finnes i `quality-baseline.json`, men er ikke koblet til en
blokkerende terskelkontroll i `ci.yml` — måltallet er for øyeblikket foreldreløst.

### Sammenslåing / deduplisering (mekanisk, lavere risiko)

Hver kandidat ble validert mot den aktive tilstanden for kontrollene 2026-06-17
(stol på, men verifiser); flere «åpenbare» sammenslåinger viste seg å skjule gjeld
og er **ikke** rene innstikkbare løsninger.

- **`check:docs-sync` kjører to ganger** — frittstående i `lint`-jobben og igjen inne i `check:docs-all` (`docs-sync-strict`) og husky pre-commit-hooken. ✅ **FERDIG** — den frittstående `lint`-kallingen er fjernet.
- **CVE-skanning** — ❌ **IKKE en ren sammenslåing.** `audit:deps` blokkerer alvorlige og kritiske råd (ved kjøringer som ikke er PR-er, og ved pull requests som endrer et avhengighetsmanifest) samt ufullstendige revisjoner på tvers av alle fem låsefiler. `check:vuln-ratchet` (osv) feiler ved en _regresjon_ sammenlignet med den innsjekkede grunnlinjen og avviser manglende målinger når det kreves. Behold begge for å opprettholde den faste npm-alvorlighetsterskelen, uavhengige revisjonskvitteringer for pakker og OSV-grunnlinjekontrollen.

### Unntak for avhengighetsadvarsler

`config/quality/dependency-audit-exceptions.json` inneholder advarslene som
`audit:deps` og `check:vuln-ratchet` setter til side mens en rettelse ikke kan
leveres (`scripts/lib/dependency-audit-exceptions.mjs`).
En oppføring angir én pakke under én versjon, GHSA-ID-ene den dekker, utviklingsforeldrene
som har tillatelse til å kreve den, en `expiresAt`, en oppfølgingssak og årsaken. En
oppføring gjelder bare så lenge:

- alle kopier av pakken under rettelsen i den låsefilen er `dev: true` og bare kreves av de oppførte utviklingsforeldrene (en produksjonssti får kontrollen til å feile);
- advarselen er oppført og ikke kritisk (en ny eller kritisk advarsel blokkerer fortsatt);
- den ikke er utløpt, og de nyeste utgivelsene i `retireWhenLatest` ennå ikke avhenger av den rettede hovedversjonen.

Det er eierens beslutning å legge til eller forlenge en oppføring. Gjeldende
oppføring: `tar` under 8.0.0 (#21921).

- **Syklusdeteksjon** — ✅ **FERDIG** (#15159 G-01/G-02). Den gamle teksten her kalte `check:cycles` den «grønne, kuraterte» kontrollen og begrunnet at den burde beholdes som blokkerende fordi `check:circular-deps` (dpdm) rapporterte 91 sykluser. Det grønne resultatet var et **falskt grønt resultat**: `check:cycles` skannet 5 underkataloger (450 filer), fant bare statiske `import|export … from` og utelot alle `@/`- og `@omniroute/open-sse/`-spesifikatorer, så den kunne ikke se syklusene med dynamisk import og alias som dominerte repositoriet. Rettet: kontrollen går nå gjennom `src` + `open-sse` (5023 filer), samler spesifikatorer fra TypeScript-AST-en (slik at `import("…")` telles, mens `typeof import("…")` i typeposisjon ikke gjør det), og løser `paths` i tsconfig. Den finner **14** sykluser, ikke 0. Siden 14 eksisterende sykluser ikke kan rettes i en kontroll-PR, er `check:cycles` nå en **terskelkontroll** (`--ratchet`, tak `metrics.cycles.value = 14` i `quality-baseline.json`, `direction: down`) — den blokkerer enhver _regresjon_, og antallet kan bare gå ned. CI kjører `npm run check:cycles:ratchet`. Nedbrenningen følger **A-01**. `check:circular-deps` (dpdm) forblir veiledende som en bredere alternativ vurdering.
- **Kompleksitet** — ✅ **FERDIG** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): én ESLint-gjennomgang teller per ruleId, slik at syklomatisk kompleksitet + maksimalt antall linjer og kognitive grunnlinjer forblir uavhengige; individuelle `check:complexity` / `check:cognitive-complexity` beholdes for lokale `--update`.
- **`/api`-beskyttelse mot hallusinasjoner** — ✅ **FERDIG** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): én FS-inventarliste over `src/app/api`, openapi-ruter + dokumentsymboler rapporteres fortsatt uavhengig; de individuelle kontrollene beholdes for lokale kjøringer.
- **`check:node-runtime` kjører i 11 jobber** — ⚠️ **lav ROI.** Hver av dem er en separat kjører, og kontrollen tar under ett sekund; total besparelse er omtrent 10 sekunder, mot å miste en rimelig kontroll per jobb. Ikke verdt omarbeidingen.
- **`typecheck:noimplicit:core` i CI-lint** — ✅ **fjernet fra lint-jobben** (var veiledende med `continue-on-error`); den blokkerende typestrukturen er `typecheck:core` + `check:type-coverage`. Det lokale skriptet er beholdt.

### Aktiver / avgjør (operatørens policy)

- `check:openapi-security-tiers` (veiledende) — ❌ **kan IKKE aktiveres på en ren måte.** Den avslutter med 0, men advarer om at flere `traffic-inspector`-ruter under `LOCAL_ONLY_API_PREFIXES` mangler annoteringen `x-loopback-only: true`. Håndheving krever at disse annoteringene først legges til i `openapi.yaml`.
- `typecheck:noimplicit:core` (veiledende) — er i stor grad dekket av den blokkerende `check:type-coverage`-terskelkontrollen. Gjør den om til en terskelkontroll eller fjern den redundante andre `tsc`-gjennomgangen.
- `test:vitest:ui` (nå **blokkerende**) — eksisterende feil er uttrykkelig ekskludert i `vitest.config.ts` med `// #8618`-kommentarer for oppfølging; nye feil får jobben til å feile.
- `check:secrets` (gitleaks, blokkerende terskelkontroll fryst ved 3 dokumenterte falske positiver) — tillat de 3 for å nå 0, eller nedgrader til veiledende. Overlapper med GitHubs innebygde hemmelighetsskanning + `check:public-creds`.
- `check:pr-evidence` (blokkerende, søker etter tekst i PR-teksten) — høy risiko for falske positiver; svekker håndhevingen av hard regel #18 dersom den fjernes, så dette er et reelt policyvalg.
- `semgrep` (frittstående veiledende) — overlapper med CodeQL for OWASP-familiene; koble grunnlinjen til en terskelkontroll eller fjern den.

## Relatert dokumentasjon

- Forsyningskjede (herkomst, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — nøkkelsett paritetsport

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, jobb `i18n-ui-coverage`). Sammenligner bladnøkkelsettet til hver `src/i18n/messages/<locale>.json` med `en.json` og feiler på ethvert fraværende eller ekstra blad, uavhengig av når nøkkelen ble lagt til. `__MISSING__:` plassholdere teller som tilstede (deres innhold er forholdsportens virksomhet). Det er det absolutte komplementet til de to diff-based/percentage portene: `check-ui-keys-coverage` håndhever en 80 % etasje per lokalitet (43 fraværende nøkler av ~ 13 000 leser fortsatt 99,7 %) og `check-new-key-coverage` bedømmer bare nøklene en PR legger til `en.json`. En lokal batch genereres fra `en.json` den dagen grenen kuttes og oversettes i flere dager mens basen fortsetter å legge til nøkler; batchen PR legger ikke til noen nøkkel selv, så begge søsknene holdt seg stille da batch 1 (#13044) fikk 43 nøkler kort i ni lokaliteter og batch 2 (#13660) 10 nøkler kort i åtte (2026-09-15). Fiks en rød med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; et `extra`-blad betyr at kilden droppet det — `sync-ui-keys` slipper det (`--prune-extra`, standard). `--warn` rapporterer uten feil. `--catalog=cli` kjører den samme sammenligningen over `bin/cli/locales` (`npm run i18n:check-keys:cli`); begge trinnene lever i jobb `i18n-ui-coverage`. Den absolutte kontrollen er kun utgivelsesmodus: en funksjon PR ser `SKIP reason=pr-mode` og rettelsen kjører i utgivelsesoppdateringen eller en oversettelsesbølge, aldri i en funksjon PR; en PR som endrer lokale kataloger har hver av dem bedømt mot flettebasen i stedet (se "To moduser" under jobb `i18n-ui-coverage`).

### `check-new-key-coverage` — ny nøkkel i18n gate

Søsken til `check-ui-value-drift`. At man fanger en engelsk verdi som var** omskrevet** mens oversettelsene ble etterlatt; denne fanger en engelsk nøkkel som var** lagt til** mens noen steder aldri mottok det.

`check-ui-keys-coverage` kan ikke se denne klassen: den håndhever en prosentverdi per lokalitet, og elleve fraværende nøkler av ~ 13 000 gir dekning på 99,9 %. En prosentandel per språk kan ikke uttrykke "denne funksjonen sendes uoversatt" — en hel funksjon kan lande i en ny lokalitet uten tekst og aldri flytte nummeret.

Hendelsen den koder for: Fase 3 av Orchestration Canvas oversatte sine elleve nøkler på tvers av de 42 lokalitetene som eksisterte på den tiden. Timer senere tok den EU-språklige gruppen (#13044) repoen til 51 lokaliteter, og de ni nykommerne (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) mottok dem aldri. `deepMergeFallback` erstatter engelsk med en fraværende nøkkel, så feilmodusen var uoversatt UI i stedet for blank UI — ekte, og lydløs av konstruksjon.

Som søsken det er** diff-bevisst** , sammenligner engelsk ved sammenslåingsbasen med arbeidstreet, så eksisterende hull forblir frosne og porten trengte ingen migrering for å slå på.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** It used to be the documented deferral — the runtime falls back to correct English — until eight feature PRs on 2026-09-16 added 61 keys and stamped the marker into all 65 locales instead of translating: this gate accepted every one, nothing blocked the PRs, and the blocking real-translation ratio gate then failed on the release tip for everybody (pt-BR 3.2 % > 2.5 % + 0.5). A marker is now judged as an absent translation. Release mode only since 2026-11-13: a feature PR sees `SKIP reason=pr-mode`, and on the release PR (`BASE_REF=origin/main`) the gate judges every key the cycle added. Fix a red in the release refresh or a translation wave with `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, or all locales in parallel with `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, refuses to start without the `OMNIROUTE_TRANSLATION_*` env). A key that must stay English (a pinned product/engine/flag name) belongs in `scripts/i18n/untranslatable-keys.json`, never behind a marker. `vi` bans markers outright (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkert-testport

En fil i `vitest.config.ts` `exclude` liste er en test som ikke kjører, og den ser ut som dekning for den som leser treet. Seksti-to filer samlet seg bak kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Utgave #8618 ble stengt 2026-08-11 mens listen den sporet vokste fra 45 oppføringer til 62, hver av dem arvet en kommentar som pekte på en død sak. Da listen endelig ble målt fil for fil (#13204),** 51 av de 62 gikk mot det nåværende treet uten kildeendring** .

Porten krever at hver ekskludering som løses til en ekte fil for å (a) navngi et sporingsproblem og (b) vises i `config/quality/vitest-exclusions.json` med dens målte status, så å legge til en er en gjennomgåbar diff i en dedikert fil i stedet for en linje til i en 60-oppføringsarray. Den kjører med vilje ikke de ekskluderte testene — som koster ~ 10 minutter og hører hjemme i en periodisk jobb; lagerregistreringene når hver sist ble målt.
