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

## Gate-inventar og kjøringsprofiler

### Kandidatopptak

CI- og Quality Gates-arbeidsflytene avgir hver en stabil vurdering: `Gate / CI` og
`Gate / Quality`. Den versjonerte opptakspolicyen angir alle oppstrømsjobber som
påkrevd eller rådgivende. En relevant påkrevd jobb må lykkes: manglende,
kansellerte, hoppede over, ventende og ukjente resultater kan ikke etablere PASS. En gyldig
klassifisering som bare gjelder dokumentasjon eller katalog, kan gjøre en kodelinje uaktuell;
en PR uten kode må i stedet kjøre jobben `test-doc-pinned` (betingelse `pr-without-code`);
en draft-PR er ikke en godkjent kandidat. En `hotfix`-etikett fritar ikke fra dokumentasjon.

Begge arbeidsflytene dekker PR-er inn i main-/release-grener, pushes til `main`, manuell kjøring
og merge-group-hendelser. Push, dispatch og merge-group kjører hele utvalget. Pusher til
`release/**` starter dem ikke (2026-10-18): hver endring kjørte allerede matrisen på
PR-en sin, og den sammenslåtte kombinasjonen er Release-Greens oppgave
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Forker og merge-grupper bruker hosted-kjørere for
jobber som ellers velger self-hosted-kjørere; tilstrekkelig kapasitet på hosted-kjørere må
verifiseres før utrulling.

En vanlig PR kjører det raske utvalget. `full-code`-linjene i opptakspolicyen
(package artifact, Electron smoke, Bun SQLite, ecosystem og protocol clients) kjøres bare
på en Mergify-køutkast-PR eller ved en full kjøring:
`gh workflow run ci.yml --ref <branch>`. Integrasjonspakken (`test-integration`, to shards)
forlot disse linjene 2026-11-28 og kjører på hver klar kode-PR: mens den bare kjørte i
omni-queue-batchen, var en PR som brøt en integrasjonstest grønn alene og rød i batchen.

Browser E2E (`test-e2e`, ni shards, betingelse `e2e-surface`) forlot dem 2026-11-29 av
samme grunn: #21442 endret en dashboard-modal, hoppet over E2E i sin egen CI og feilet en
spesifikasjon i omni-queue-batchen. En full kjøring kjører den fortsatt for alle differanser
med kode som ikke bare inneholder tester. En klar PR kjører den, og `Gate / CI` krever den,
når differansen berører E2E-overflaten; andre PR-er hopper over den. Overflaten er ett
klassifiseringsresultat, `e2eSurface`
(`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), lest av både jobbens
`if` og opptaksbetingelsen. Den leser det PR-en endrer oppå basetippen: filene i merge-commit-en
som kjøringen sjekker ut, mot den første forelderen
(`scripts/quality/pr-merge-files.mjs`, sendt inn med `--e2e-surface-from`). De andre flaggene leser
`base.sha..head.sha`, og på en PR som ligger etter basen, viser den differansen også, i omvendt
rekkefølge, det basen endret siden forgreningspunktet (#21344, 103 commits etter: 333 filer mot 8).
Når listen over merge-commit-en ikke kan leses, er `e2eSurface` `true`. Overflaten:

- grensesnittet: endringsdomenet `ui` (`src/app/(dashboard)/**` og
  `src/shared/components/**`), resten av `src/app/**` uten `src/app/api/**` og uten
  route-handlerne (sidene utenfor dashboardet, layoutene, `globals.css`, feilsidene) og
  det leverandørstyrte kitet `packages/ui-kit/**`, i hvert tilfelle uten testene og
  dokumentene deres;
- oppføringene alle sider går gjennom: `src/proxy.ts` og `src/server/authz/**` (authz-
  pipelinen avgjør tilgang til alle sider, inkludert veien til `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (en oppgradering av `next`, `react` eller
  `@playwright/test` endrer appen eller testpakken sin egen kjører), `src/i18n/request.ts`
  og `src/i18n/routeNamespaces.generated.json`, uten testene og dokumentene deres;
- testpakkens egne filer: `tests/e2e/**` uten `*.test.*`-filene der (`ecosystem`,
  `protocol-clients` og `system-failover` tilhører andre jobber; Playwrights `testMatch` er
  `**/*.spec.ts`, så det som teller, er spesifikasjonene og modulene ved siden av dem som de
  importerer), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` og `scripts/dev/run-next-playwright.mjs` (serveren
  Playwright starter).

Utelatt med hensikt, slik at en slik PR fortsatt oppfyller E2E-spesifikasjonene først i
omni-queue-batchen:

- `package.json` alene: skriptene endres ofte og endrer ikke appen (en avhengighetsoppgradering
  endrer også `package-lock.json`, som teller);
- `public/**`: statiske filer serveren leverer som de er;
- `src/i18n/messages/**`: en katalog-only-differanse er ikke kode, så bygget E2E-jobben trenger,
  kjører ikke for den, og oversettelsesbølgen tilhører releasen;
- delte hooks og stores utenfor disse stiene: ingen sti-prefiks avgrenser dem uten en importgraf;
- backend-kode: `src/app/api/**` og alle Next route-handlere
  (`route.ts`, `.tsx`, `.js`, `.mjs`) andre steder under `src/app/**`, som
  `src/app/a2a/route.ts` og `src/app/healthz/route.ts`. En handler under `src/app/(dashboard)/**`
  forblir i `ui`-domenet.

PR-er som må kjøre de ni shardene før `Gate / CI` på grunn av denne betingelsen, i tillegg til
funksjons-PR-er på overflaten:

- release-PR-en til `main`, så snart den ikke lenger er en draft: merge-commit-en inneholder
  hele syklusen;
- synkroniserings-PR-ene (`main` inn i den neste `release/vX.Y.Z`) der merge-operasjonen tar med
  en grensesnittfil eller en av oppføringene ovenfor;
- robot-PR-en fra `chore/derived-refresh` når den endrer `config/quality/e2e-timings.json`.

Hver JSON-kvittering identifiserer SHA-en som ble sjekket ut, arbeidsflytkjøringen og forsøket.
CLI-et avviser et avvik mellom checkout- og hendelses-SHA. Arbeidsflyttester binder
policymedlemskap til vurderingsjobbens `needs`-liste, slik at en ny eller fjernet linje ikke
kan forsvinne ubemerket. Kvitteringene dekker sin egen arbeidsflyt, ikke publisering,
utrulling eller internlogikken i en eksisterende rådgivende skanner. Aktivering av begge
kontrollnavnene i grenreglene er en separat administrativ endring; å legge til disse jobbene
beskytter ikke en gren i seg selv.

### Merge-køen

> **2026-11-19: Mergify-sammenslåingskøen er avviklet** (eierens beslutning). `.mergify.yml` definerer
> ikke lenger en kø og avviser Mergify-kommandoene som slår sammen eller omskriver en pull request.
> Release-PR-er slås sammen manuelt i henhold til repository-regelsettet "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) frem til omni-queue kjører i live-modus, og gjennom
> omni-queue etter det ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Workflow-håndteringen av Mergify-utkastene
> som er beskrevet nedenfor, finnes fortsatt i `ci.yml` og `quality.yml`, men det opprettes ikke lenger
> noe Mergify-utkast.

Etiketten `queue` sender en PR til Mergify-køen (`.mergify.yml`). Mergify oppretter en utkast-PR på
en `mergify/merge-queue/`-gren, CI kjører hele utvalget der, og den opprinnelige PR-en slås sammen
når `Gate / CI`, `Gate / Quality` og `Merge integrity (changelog + generated skills)` består.

Etter en dequeue legges PR-en ikke alltid tilbake i køen ved en push. Kommenter `@mergifyio queue` på den.

### Redigering av PR-tittel/-brødtekst og endring av mål

`ci.yml`, `quality.yml` og `api-route-typecheck.yml` lytter etter `pull_request`-hendelsen `edited`,
som GitHub sender for to forskjellige ting:

- **En baseendring** (et målbytte, slik det skjer ved hver releasefrys). Hendelsen inneholder
  `changes.base`. Kjøringen validerer head-en på den nye basen, nøyaktig som ved en `synchronize`,
  i den delte samtidighetsgruppen, slik at den foreldede kjøringen på den gamle basen avbrytes.
- **En tittel- eller brødtekstredigering** (`changes.title` eller `changes.body`, uten `changes.base`).
  Boter utfører flere slike per pull request: Mergify skriver køsammendraget sitt inn i utkastene,
  CodeRabbit skriver sammendraget sitt, og Blacksmith-appen skriver bunnteksten sin. En slik kjøring
  bruker sin egen samtidighetsgruppe (`-metadata-edit-<run_id>`), slik at den ikke kan avbryte den
  faktiske kjøringen på samme head, og alle jobber hoppes over, inkludert `Merge integrity`. Kjøringen
  avsluttes med statusen `skipped`.

En `edited`-hendelse som ikke angir noen av endringene, kjører alt.

En jobb som hoppes over, navngis av det ikke-evaluer­te `name:`-uttrykket sitt, slik at hver jobb hvis
kontroll en forbruker leser etter navn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), har et uttrykksbasert navn. Den oversprungne jobben i en redigeringskjøring
får dermed aldri det påkrevde navnet, og den faktiske kjøringens kontroll forblir den nyeste med dette navnet
for grenen, branch-reglene, Mergify og omni-queue. En kontroll som hoppes over, med det påkrevde navnet,
ville blitt lest som bestått av branch-reglene og som mislykket av Mergify, noe som sendte #18961 ut av køen
én gang (2026-11-04). omni-queue lar ikke en kjøring som ble avsluttet med statusen `skipped`, erstatte de
faktiske kjøringene på den samme head-en
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). Kontrakten er
fastsatt av `tests/unit/ci-mergify-candidate.test.mjs` og
`tests/unit/merge-queue/workflows.test.mjs`.

### Bevarte bevis i akseptreduksjonen

`scripts/quality/validate-release-acceptance.mjs` reduserer en oppgitt plan og manifestene dens; den
fastslår ikke at planen dekker hele release-pipelinen. Rapportene setter eksplisitt
`releaseAcceptance: false`, selv når planen er `VERIFIED`. Workflow-en `release-acceptance.yml` bruker
fortsatt skygge-fixtures, ikke reelle kvitteringer for bygging, pakking, oppstart eller promotering.

CLI-et krever `--evidence-root` for å verifisere bevarte bevis. Filer løses som
`<evidence-root>/<artifact_id>/<member>` og hashes som SHA-256. En PASS-post uten bevis, en manglende
eller endret fil, en usikker sti eller en symbolsk lenke hindrer verifisering. Manglende filer er ikke
ekvivalente med tomme, vellykkede logger. Eksisterende SHA-/kjørings-/forsøkssjekker forblir uavhengige:
matchende byte kan ikke redde en foreldet kvittering. Filintegritet er ikke bevis på autentisiteten til
kjøringen eller promoteringen av artefakten.

### Inventar for statisk skanning

Det versjonerte npm-aliasinventaret og medlemskapet i den statiske skanningen ligger i
`config/quality/gate-manifest.json`. Kjør `npm run check:gate-manifest` for å validere skriptnavn og
eksakte kommandoer mot `package.json`; tillegg, fjerninger og kommandoendringer får både den lokale
hooken og jobbene for endringsklassifisering i CI til å feile. Et alias er ikke en workflow-jobb,
en matriseinstans eller en testtilfelle: Disse antallene må ikke presenteres som utskiftbare.

Bruk `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list`
for å inspisere de valgte aliasene uten å kjøre dem. Kjøreren starter npm-inngangspunktet, så
kjøretidsmiljøet dens (inkludert Bun der det er konfigurert) bevares. Manifestet registrerer aliaser
utenfor disse profilene som separat påkalte, og vedlikeholdskommandoer er forbudt i skrivebeskyttede
skanneprofiler.

Disse profilene dekker bare den statiske skanningen. De sertifiserer ikke produkttester, dekning,
pakking, eksterne kontroller eller en kandidats fullstendige release-aksept. Workflow-opptak bruker
den tilknyttede `config/quality/admission-policy.json` og `scripts/quality/admission-verdict.mjs`.
Release-observatørprofiler forblir separate; inspiser deres gjeldende kontroller og kvitteringer
uavhengig. Den fullstendige observatørens statiske kommandoer er deklarert i
`config/quality/release-green-static-profile.json`, inkludert `audit:deps`, utvalg for mutasjonstesting
og oversettelseskontroller. Lasteren validerer npm-kommandoer mot package.json og modellerte
CI/Quality-deklarasjoner; den avviser endringer i stedet for å utføre shell-token som argumenter.
Påkrevd SKIP-/INCOMPLETE-utdata fra skanneren kan ikke etablere PASS. Profilen registrerer sine
eksterne utelatelser og erstatter ikke driftet dekning, testmatriser, pakke- eller distribusjonsbevis.
Inventaret i teksten nedenfor er en referanse, ikke et bevis på at en kontroll faktisk kjørte.

Skript ligger under `scripts/check/` (policyporter) og `scripts/quality/` (ratchet-motor).
CI-autoriteten er `.github/workflows/ci.yml`.

### Hurtigspor for release-PR (`quality.yml`)

`.github/workflows/quality.yml` supplerer CI på PR-er til main/release,
push-er til `main`, dispatch og merge-grupper. PR-er bruker raske kontroller filtrert
etter sti. Det permanent deaktiverte duplikatbygget er fjernet; de faktiske kontrollene
for bygging/pakking/oppstart forblir i CI. Enhetstestpakken og vitest kjøres bare i CI
(`Unit Tests (N/16)` og `Vitest`).

| Job                                              | Omfang                                                                                                                                     | Blokkerende                 |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `Docs Gates (fast-path)`                         | Dokumentasjons-/kode-PR-er; API-dokumentasjonsreferanser og docs-all                                                                       | Ja                          |
| `Fast Quality Gates`                             | Kode-PR-er; de statiske kontrollene som ingen ci.yml-jobb kjører, ratcheter for ny kode, TS7-ratchet, glemte søskentester (kun veiledende) | Ja                          |
| `Impacted unit tests (TIA shadow)`               | Kode-PR-er; enhetstestene endringen påvirker, som dokumentasjon for #8084 (utenfor `Gate / Quality`)                                       | Nei                         |
| `Merge integrity (changelog + generated skills)` | Ikke-kladdede PR-er; endringslogg og synkronisering av genererte ferdigheter                                                               | Ja, inkludert forgreininger |

#### Rapport over glemte søskentester

`npm run check:forgotten-sibling-tests` kjører som et veiledende trinn i `Fast Quality Gates` og gjenbruker
importløsningen bak testenes påvirkningskart.
For hver endrede produksjonsmodul rapporterer den deterministiske
`changed module/symbol -> static consumer -> candidate sibling test`-kjeder når kandidat-
testen mangler i pull request-diffen. Markdown-sammendraget og JSON-resultatet beholdes som
arbeidsflytartefakten `forgotten-sibling-tests` for kalibrering før eventuell blokkerende utrulling.

Eksporteringer på tønnenivå og dynamiske importer er kun oppløsningsdiagnostikk; de oppretter aldri
et blokkerende funn. Gjennomgåtte unntak ligger i
`config/quality/forgotten-sibling-allowlist.json`. Hver oppføring må navngi konsumenten og kandidat-
testen, gi en spesifikk begrunnelse og lenke til en GitHub-sak eller pull request. Feilformaterte
oppføringer fører til avslag. Unntak kan ikke undertrykke en slettet kandidat-test eller en diff
som legger til `.skip`/`.todo`; svekkelse av påstander og annen maskering håndteres fortsatt av den
uavhengig blokkerende kontrollen `check:test-masking`.

### Jobb: `lint`

Kjører for kodeendringer i godkjente PR-er til `main` eller `release/**`. Blokkerer fletting ved feil.

| Skript (`npm run ...`)            | Validerer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Blokkerende                                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js-versjonen er innenfor det støttede området                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:cycles`                    | Sirkulære importer på tvers av all `src/` + `open-sse/` (AST-basert, `paths` i tsconfig er løst). Direkte kjøring avsluttes med kode 1 når en syklus finnes (fail-closed siden #15281) og viser SCC-ene. `check:cycles:ratchet` (det CI kjører) blokkerer når antallet overskrider `metrics.cycles`-grensen i `quality-baseline.json` — for øyeblikket 14, `direction: down`, så den kan bare reduseres (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja (ratchet)                               |
| `check:boundary`                  | Kobling fra `open-sse → src`: unike importer fra fil til fil fra motoren til appen (`scripts/quality/measure-boundary.mjs`; kantlisten er restanselisten for v4-kjernens/moduloppdelingens utbedring). Direkte kjøring = rådgivende rapport (samme som `quality:boundary`). `check:boundary:ratchet` (det CI kjører, også i ratchet-løkken for hurtigporter i `quality.yml`) blokkerer når antallet overskrider `metrics.boundaryOpenSseToSrc`-grensen i `quality-baseline.json` — satt til den målte verdien 771, `direction: down`; `--update` senker den bare; baserelativ på PR-er (`--base-ref`, se nedenfor)                                                                                                                                                                                                                                                                                                                                                                                   | Ja (ratchet)                               |
| `check:route-validation:t06`      | Zod-skjemaer finnes på alle ruter (policy for nivå 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:any-budget:t11`            | Antallet `@ts-expect-error // any` overskrider ikke budsjettet (Tier 11-sperre)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:provider-consistency`      | Hver leverandør i `providers.ts` har en samsvarende oppføring i `providerRegistry.ts` (og omvendt, innenfor tillatelseslisten)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                         |
| `check:model-lifecycle`           | De tre manuelt vedlikeholdte rutingtabellene forblir konsistente med det innsjekkede livssyklusbildeet (#11503): `FITNESS_TABLE` (`taskFitness.ts`) gir ingen poeng til en utfaset id som `REGISTRY` kan rute; hvert mål i `BUILT_IN_ALIASES` finnes i `REGISTRY` og mangler i bildet over utfasede id-er; hver utfaset id som fortsatt finnes i `REGISTRY`, videresendes eller er oppført i `allowedRetiredInCatalog`; og ingen kilde eller mål i `DEFAULT_DEGRADATION_MAP` er oppført som utfaset i dette bildet. Dette beviser ikke at en modell for øyeblikket leveres av en aktiv oppstrømsleverandør. Frakoblet — sammenligner med `config/quality/model-lifecycle.json`, som oppdateres manuelt med `npm run quality:refresh-model-lifecycle` (nettverk; ikke koblet til CI). `allowedRetiredInCatalog` er en nedbyggingsmekanisme: legg bare til en oppføring med en sporingssak.                                                                                                            | Ja                                         |
| `check:fetch-targets`             | Hver `fetch("/api/...")` på klientsiden i `src/` løses til en ekte `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:deps`                      | Alle avhengigheter som kan installeres med `npm install` på tvers av alle `package.json` i repoet finnes i `dependency-allowlist.json`; nye upinnede eller slopsquattede pakker flagges                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `audit:deps`                      | npm-revisjon av alle fem uavhengige låsefiler (rotprosjektet, Electron, OpenCode-plugin-modulene v1/v2 og leverandøren). Rådgivninger med høy og kritisk alvorlighetsgrad blokkerer en pull request som endrer en `package.json` eller `package-lock.json` for disse røttene, samt alle kjøringer som ikke er pull requests (den nattlige Release-Green åpner base-red); andre pull requests får en advarsel. Gjennomgåtte, tidsbegrensede unntak i `config/quality/dependency-audit-exceptions.json` (delt med `check:vuln-ratchet`) kan dekke oppførte, ikke-kritiske rådgivninger for en pakke som bare brukes under utvikling; se «Unntak for avhengighetsadvarsler» nedenfor. Manglende eller mislykkede revisjoner er INCOMPLETE og blokkerer. Hashverdier for låsefiler og rapporter per omfang beholdes.                                                                                                                                                                                     | Ja                                         |
| `check:lockfile`                  | Integriteten til `package-lock.json` — HTTPS-register, integritetshasher, ingen verts-overstyringer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:licenses`                  | SPDX-lisensliste over tillatte lisenser for produksjonsavhengigheter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:tracked-artifacts`         | Ingen byggeartefakter / innsendte `node_modules`-symlenker (kjører også i husky pre-commit; pre-push er med hensikt begrenset — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:ai-attribution`            | Ingen AI-/bot-trailer med `Co-Authored-By` eller AI-genereringsbunntekst i PR-commits, tittel eller brødtekst — hard regel #16 (i `quality.yml`-sløyfen for raske porter for PR→`release/**` — leser hendelsesnyttelasten, gjør ingenting utenfor PR-er — og et PR-spesifikt trinn i `ci.yml` lint for PR→`main`; også husky `commit-msg`-hooken; menneskelige medforfattere er tillatt; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:vitest-exclusions`         | Hver Vitest-ekskludering oppgir en sporingssak og finnes i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:file-size`                 | Kildefiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) holder seg innenfor `cap`, og testfiler (`*.test.ts(x)`) innenfor `testCap`; filer som er fryst i `file-size-baseline.json` (`frozen` / `testFrozen`) må ikke vokse utover den registrerte størrelsen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:error-helper`              | Feilsvar i executorer/handlere bruker `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:migration-numbering`       | Navn på migreringsfiler: den gamle serien `001`–`241` er fryst, og nye filer er `YYYYMMDDHHMMSS_<description>.sql`. Mot PR-basisen avviser den en fjernet migrering, en omdøpt migrering uten en kompatibilitetsoppføring, samt en migrering i feil rekkefølge eller en redigert migrering der det endelige skjemaet ikke er kommutativt. Den kjøres også i husky pre-commit-hooken når commiten legger til en fil under `src/lib/db/migrations/` (bare navn, duplikater og den fryste serien; sammenligningen med basisen forblir i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | Ingen bokstavelige OAuth-`client_id`/`client_secret` eller Firebase Web-nøkler utenfor `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:db-rules`                  | Ingen rå SQL utenfor moduler i `src/lib/db/`; ingen barrel-importer fra `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:known-symbols`             | Provider-executorer, rutingsstrategier og oversettere som er registrert i dispatch-tabellene, samsvarer med filene på disken — ingen foreldreløse eller udeklarerte symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `check:route-guard-membership`    | Hver rute som starter en underordnet prosess, klassifiseres av `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:test-discovery`            | Hver `*.test.ts`- og `*.spec.ts`-fil i repositoriet samles inn av minst én testrunner (terskelregel: listen over foreldreløse filer i `test-discovery-baseline.json` kan bare bli kortere)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test`-fil under `tests/unit` registrerer en test, treffer en top-level `await` og registrerer deretter flere (#18045; terskelregel: `test-tla-order-allowlist.json` kan bare bli kortere)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ja                                         |
| `check:agent-skills-sync`         | Genererte agentferdighetsartefakter samsvarer med kildekatalogen (ingen avvik). Utgivelsesmodus kontrollerer alle ferdigheter; en feature-PR (`pr`-modus) kontrollerer bare ferdighetene som den genererte teksten redigerer — se [Genererte filer og avledede grunnlinjer](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:provider-asset-provenance` | Leverandørlogoer/-ressurser har en registrert opprinnelsesoppføring                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `lint:json`                       | JSON-konfigurasjonsfiler kan parses og oppfyller reglene for linting av repositoriet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `typecheck:core`                  | TypeScript-kompilering uten feil (kun veiledende advarsler)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                         |
| `typecheck:noimplicit:core`       | Streng `noImplicitAny` — fremtidsrettet; mange eksisterende kallesteder trenger fortsatt annotasjoner                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **Rådgivende** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` begrenset til `src/app/(dashboard)/**` (#7033) — `typecheck:core` sitt kuraterte tillatte sett på 27 filer inkluderer ingen dashboard-TSX-filer, og `next build` typesjekker dem heller aldri (`next.config.mjs` setter `ignoreBuildErrors: true`), så regresjoner med foreldreløse identifikatorer der (#6625/#6909) var usynlige for CI. Sammenligner endringer med en fastfrosset baseline for antall per fil/TS-kode (`config/quality/dashboard-typecheck-baseline.json`, samme mønster for foreldet håndheving som `check:known-symbols`) — bare NYE feil utover antallet i baselinen gjør at kontrollen feiler; reduser med `--update` når en eksisterende feil er rettet.                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:build-typecheck`           | Typesjekk av hele produksjonsappen over `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), som de 27 filene i `typecheck:core` sitt tillatte sett og dashboard-kontrollen ikke dekker. Sammenligner endringer med `config/quality/build-typecheck-baseline.json`; et nytt eller økt antall per (fil, kode) fører til feil, mens et lavere antall ber deg redusere. `--update` avvises når kjøringen inneholder et nytt eller økt par, med mindre `--force-regressions` er sendt inn, og avvises for en nylig stilnet fil med mindre `--force-nocheck` er sendt inn, slik at det å utvide baselinen for å få grønt resultat og det å gi et permanent unntak er to separate, bevisste handlinger. En ren `--force` avvises. Skanner også byggomfanget etter `@ts-nocheck` mot `config/quality/ts-nocheck-baseline.json`, fordi en fil som bruker dette ikke rapporterer noen diagnostikk i det hele tatt og ellers ville vært usynlig for alle kontroller. | Ja                                         |

#### To typesjekkprogrammer gir ulike svar

`typecheck:core` og `check:build-typecheck` kompilerer forskjellige programmer med ulike
alternativer, og den samme filen kan være feilfri i det ene og full av feil i det andre.

`tsconfig.build.json` setter `"strict": false`, så `noImplicitAny` er deaktivert. Core-
konfigurasjonen kompilerer et kuratert tillatt sett på 27 filer med strengere alternativer
og følger importgrafen til hver oppføring, slik at filer som aldri forekommer i
byggeprogrammet, likevel blir kontrollert der.

Konsekvensen er viktig når du vurderer om en fil er typesatt: **null diagnostikk
under `check:build-typecheck` betyr ikke null**. Da `@ts-nocheck` ble fjernet fra 26
filer, viste 23 av dem seg å være feilfrie i byggeprogrammet; seksten av disse avdekket
omtrent 120 `implicit-any`-feil i det strenge programmet. Kontroller begge før du
kaller en fil feilfri.

### Jobb: `quality-gate`

Kjører etter `lint` (den leser ESLint-rapporten fra lint-jobben), parallelt med enhetstest-
shardene og `test-coverage`: den venter ikke på dekning. Blokkerer fletting ved feil.

| Skript                       | Validerer                                                                                                                                                                                    | Blokkerende                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Genererer `quality-metrics.json` (antall ESLint-advarsler/-feil fra lint-jobbens rapport, OpenAPI- og i18n UI-dekning; ingen dekningsrapport i denne jobben)                                 | Ja (oppstrøms for ratchet) |
| `quality:ratchet`            | Hver metrikk i `quality-baseline.json` bortsett fra `coverage.*` har ikke gått tilbake (`--allow-missing --except coverage.`; ESLint-advarsler ≤ baseline)                                   | Ja                         |
| `check:duplication`          | Kodeduplisering (jscpd@4) overskrider ikke baseline i `quality-baseline.json`                                                                                                                | Ja                         |
| `check:complexity`           | Syklomatisk kompleksitet på filnivå overskrider ikke grensen (kjerne-ESLint `complexity` + `max-lines-per-function`)                                                                         | Ja                         |
| `check:cognitive-complexity` | Ratchet for kognitiv kompleksitet (`eslint-plugin-sonarjs`) — separat ESLint-kjøring; CI kjører begge samlet som ett enkelt `check:complexity-ratchets`-trinn                                | Ja                         |
| `check:dead-code`            | Ratchet for ubrukte eksporter/filer (knip) går ikke tilbake sammenlignet med baseline                                                                                                        | Ja                         |
| `check:compression-budget`   | Budsjett for komprimeringsreferanse — gulv for tokenbesparelser per motor går ikke tilbake                                                                                                   | Ja                         |
| `check:type-coverage`        | Ratchet for prosentandel typet kode (`type-coverage`) går ikke tilbake; dekker i stor grad `typecheck:noimplicit:core`                                                                       | Ja                         |
| `check:codeql-ratchet`       | Antall åpne CodeQL-varsler går ikke tilbake (leses via `gh api`; hopper over på en kontrollert måte uten token) — se «CodeQL-ratchet» nedenfor for oppdateringsfrekvens og manuell utløsning | Ja                         |
| `check:type-scale-ratchet`   | Kit-typeskala: størrelser under 12 px og `font-bold` i `src/` reduseres bare (`typeScaleSubFloorSizes`, `typeScaleFontBold`); også i pre-commit-hooken                                       | Ja                         |

#### Ratchet for dekning kjører i `test-coverage`

`coverage.*`-metrikkene i `quality-baseline.json` vurderes ikke i `quality-gate`. Jobben
`test-coverage` («Coverage») vurderer dem selv, rett etter trinnet som bygger den sammenslåtte
rapporten (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` beholder metrikkene hvis navn starter med prefikset, mens `--except <prefix>`
  beholder alle andre metrikkverdier (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.`
  leser innsamleren bare dekningssammendraget og ingenting annet: ingen ESLint-gjennomgang og ingen
  lint-artefakt, så `test-coverage` avhenger ikke av `lint`.
- Kjøringen i `test-coverage` er streng: den har ingen `--allow-missing`, så en `coverage.*`-metrikk i
  baseline som rapporten ikke inneholder, får jobben til å mislykkes. Et filter som ikke velger noen baseline-metrikk
  (en skrivefeil i prefikset), avsluttes med 2 i stedet for å bestå med null metrikkverdier.
- Hver metrikk i baseline vurderes av nøyaktig én av de to jobbene;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` leser baseline og `ci.yml` og
  mislykkes når de to delmengdene overlapper eller utelater en metrikk.

Hvorfor oppdelingen: `quality-gate` ventet tidligere på `test-coverage` bare for å lese
dekningssammendraget, noe som plasserte hele jobben sist i CI-kritikkstien, og `--allow-missing`
gjorde at en manglende dekningsrapport førte til at ratchet for dekning ble hoppet over. De deterministiske ratchet-kontrollene
kjører nå uavhengig av hva som skjer i enhetstest-shardene eller i dekningsjobben. En regresjon i dekningen får
jobben `test-coverage` til å mislykkes (se «Coverage»), ikke lenger «Quality Ratchet».

#### Enhetsdekning: slått sammen per shard

Hver `test-unit`-shard samler sin egen rå V8-dekning, og `test-coverage` samler de 16
resultatene i rapporten som avgjør utfallet. Ved hver hendelse (en pull request, en push, en omni-queue-
kandidat, `merge_group`, en dispatch):

- hver shard kjører testpakken med rå V8-dekning, forsegler den (`prepare-v8-coverage.mjs pack`),
  samler det forseglede artefaktet i ett delvis aggregat (`prepare-v8-coverage.mjs merge-shard`,
  med opptaket, verifiseringen og samlingen som `prepare` bruker) og laster det opp som
  `coverage-partial-<attempt>-<shard>`. Delresultatet inneholder det forseglede råmanifestet det ble samlet fra
  (`pack-manifest.json`, byte for byte). En grønn shard laster ikke opp noe annet; en rød shard
  laster fortsatt opp råfilene sine som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` velger produsenten for hver shard med `select-v8-coverage.mjs <receipt> 16
partial` (den nyeste kjøringen av sharden, vellykket, med pakkerings-, samlings- og opplastningstrinnene fullført:
  regelen som råartefaktene fulgte, under sin egen kvitteringspolicy
  `v8-shard-partial-provenance-v1`), laster ned disse 16 delresultatene etter artefakt-ID, samler dem
  (`prepare-v8-coverage.mjs combine`) og gjengir c8-rapporten med tersklene og
  ratchet-kontrollen for dekning ovenfor.

Den feiler lukket. `combine` stopper jobben før c8 kjører når en partial mangler, tilhører et annet
forsøk, en annen kjøring eller kandidat, er endret (den pakkede hashen eller råhashen), er en
råartefakt under navnet til en partial, ikke er en av dem kvitteringen valgte, ble slått sammen
under en annen utsjekkingsrot enn de andre, eller oppgir råinndata, byte eller kandidatkilder
som ikke er de samme som i det forseglede manifestet den inneholder. `prepare` og `merge-shard`
avviser en partial under navnet til en råartefakt, og hver forventede shard må ta med
instrumentert dekning. Kontrollen mot det forseglede manifestet er deklarativ: den beviser at
partialen og manifestet den inneholder, samsvarer, ikke at partialen ble foldet fra disse
råfilene, så en partial som er forfalsket og forseglet på nytt med et samsvarende manifest,
består, slik en forfalsket råartefakt gjorde tidligere. `tests/unit/build/v8-shard-partials.test.mjs` og
`tests/unit/build/v8-partial-selection.test.mjs` fastslår avvisningene;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fastslår arbeidsflyten og kjører trinnene fra ende til ende.

Målt på de faktiske kjøringene (46251359087 og 46277472990): En partial har en størrelse på
25–29 MB, mens råartefakten for sharden var på 2,6–2,8 GB. En shard kjører 40–70 sekunder
lenger: `merge-shard` tar 55–90 sekunder, mens råopplastingen den erstattet tok 15–26 sekunder.
Den tregeste sharden som ble målt med flettingen inkludert, tok 27,8 minutter, omtrent 7 under
grensen på 35 minutter for `test-unit` (ved enhver hendelse). Flettetrinnet har to grenser, så
en flette som henger, feiler trinnet, og sharden beholder fortsatt råfilene sine: kommandoen
kjører under `timeout --kill-after=30s 300` i jobbens shell, og trinnets
`timeout-minutes` på 6 minutter forblir runner-agentens sikkerhetsnett. Agentens grense alene
ble ikke utløst da shard 3 for kandidat b156 hang (jobb 142010779551, avbrutt ved jobbgrensen
30 minutter senere). Heap-minnet er 2048 MB per V8-isolat: hovedtråden og opptil 4
verifiseringstråder holder seg innenfor runnerens 16 GB, der 8192 MB per tråd tillot 40 GB.
Tiden hentes tilbake i `test-coverage`: den laster ikke lenger ned råartefaktene
(126–259 sekunder; 211 MB med partialer i stedet for 21,8 GB), frigjør ikke lenger runnerens
diskplass først (52–147 sekunder; en driftet runner hadde 87 GB ledig før trinnet kjørte), og
kjører ikke lenger den rå foldingen, som gjorde at Merge + report + gate tok 711–764 sekunder;
`combine` tok 26–29 sekunder.

**Én endring i tallene.** Foldingen per shard samsvarer med den fullstendige foldingen av alle
råinndata på kjøringstallet ved hvert offset for hver funksjon (87 079 funksjoner sammenlignet
i den kjøringen, ingen med et annet tall), og det samme gjelder setninger, linjer og funksjoner,
som var identiske. Den samsvarer ikke når det gjelder hvordan tilstøtende områder nestes:
flettebiblioteket slår sammen tilstøtende områder med samme tall ved hvert trinn, så
nestingen avhenger av rekkefølgen prøvene møter hverandre i, og c8 teller én gren per område.
I den kjøringen talte foldingen per shard 1 360 flere dekkede grener og 1 359 flere grener
totalt: 84,86 % ble 84,93 % (+0,07 prosentpoeng). Dette er en engangsforskyvning av metoden,
ikke støy: omorganisering av de samme inndataene i den fullstendige foldingen endret
grentallet med høyst 5 av 10 838 i et utvalg på 159 råfiler. Dekningsratchet flytter seg ikke
på grunn av dette: `coverage.branches` (baseline 65.08, retning opp) feiler bare ved en
nedgang, og `--require-tighten` er veiledende mens `_policy.requireTighten` er `false`
(hastighetsfasen). Baseline måles på nytt av utgivelsen, aldri av denne endringen.

**Slik ble byttet avgjort.** Frem til byttet kjørte flettingen per shard i skygge på
pull-forespørsler, ved siden av den fullstendige foldingen, og
`scripts/ci/compare-v8-coverage-shadow.mjs` sammenlignet de to
(artefakten `coverage-shadow-compare`, beholdt i 14 dager). `acceptable` krevde også at
grentotalene skulle holde seg innenfor den målte ordrestøyen (0,05 % av referansen), noe
nestingsforskjellen ovenfor overskrider etter sin konstruksjon, så kriteriet for byttet er
`equivalent`: de samme inndataene, skriptene, funksjonene og kildekartene, det samme tallet
ved hvert offset, og identiske setninger, linjer og funksjoner. Den fullstendige foldingen
(`prepare`, som `select-v8-coverage.mjs` fortsatt bruker når ingen type er angitt) og
sammenligningen beholdes til lokal bruk: fold de samme forseglede råartefaktene på begge måter
og sammenlign.

**Kjent begrensning.** En partial inneholder ingen transformasjonsbevis, så `combine` kan ikke
projisere én shards oppsett av en kilde til en annen: den avviser partialer som er slått sammen
under forskjellige utsjekkingsrøtter på forhånd (`partial-checkout-roots-differ`). Driftede
runnyere sjekker ut under én bane, så shardene der er aldri forskjellige. Depotvariabelen som
sender testshardene for en pull-forespørsel til de selvhostede plassene (av siden 2026-10-28),
kjører dem under forskjellige baner: Når den er aktivert, feiler Coverage-jobben for hver slik
pull-forespørsel med denne avvisningen inntil partialer inneholder dette beviset
(`docs/ops/RUNNER_BOX.md`).

Ett tilfelle er kjent for å endre kjøringstallene: et funksjonsnivåutvalg (uten blokkinformasjon)
som inneholder et tall. V8 rapporterer funksjoner uten blokkinformasjon bare når de aldri kjørte,
og ingen med et tall dukket opp i 171 tusen faktiske funksjonsutvalg; den inkrementelle
foldingen ville beholdt tallet fra de to første slike utvalgene, så resultatet ville avhenge av
hvilke utvalg som møter hverandre først.

### Jobb: `quality-extended`

Blandet jobb, uten `continue-on-error` på jobbnivå: Et trinn som sender `--ratchet`, feiler
jobben ved en målt regresjon mot `quality-baseline.json`. Bare `check:circular-deps` og
installasjonstrinnet for skanneren er veiledende (`continue-on-error: true` på trinnnivå).
De eksterne skannerne installeres via `gh release download`; `check:secrets` hopper selv over
(seg selv med exit 0) når gitleaks mangler, mens `check:vuln-ratchet`, `check:workflows` og
`check:openapi-breaking` feiler lukket når målingen mangler.

| Script                   | Validerer                                                                                                                                                                                                         | Blokkerer                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Ingen sirkulære avhengigheter (dpdm)                                                                                                                                                                              | **Kun veiledende**                               |
| `check:bundle-size`      | Bundle-størrelsen overskrider ikke grensen; en størrelse som ikke kan måles, fører også til feil                                                                                                                  | **Blokkerende med --ratchet**                    |
| `check:secrets`          | Skanning etter hemmeligheter (gitleaks) — hoppes over hvis binærfilen mangler                                                                                                                                     | **Blokkerende med --ratchet**                    |
| `check:vuln-ratchet`     | Sårbarheter i avhengigheter (osv-scanner) forverres ikke — `--ratchet` mislykkes som INCOMPLETE (exit 2) hvis de ikke er målt                                                                                     | **Blokkerende med --ratchet**                    |
| `check:workflows`        | Workflow-lint (actionlint + zizmor); manglende eller ødelagte skannere, ugyldige rapporter eller manglende ratchet-baseline fører til INCOMPLETE. Gyldige funn følger den valgte strict/advisory/ratchet-policyen | Påkrevd kjøring; zizmor ratchet blokkerende i CI |
| `check:openapi-breaking` | Offentlig API-kontrakt mot fastlåste event-commits (PR merge-base, push før, merge-group base; planlagt/manuell utsjekking av første forelder); påkrevd måling feiler lukket                                      | **Blokkerende med --ratchet**                    |

### Jobb: `docs-sync-strict`

Kjører for dokumentasjons- eller kodeendringer i godkjente PR-er til `main` eller `release/**`. Blokkerer fletting ved feil.
Jobben `docs-gates` i `quality.yml` kjører også `check:docs-all` for disse endringene.

| Script                         | Validerer                                                                                                                                                          | Blokkerer                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `check:docs-all`               | Meta-gate som kjører de 6 underliggende gate-ene sekvensielt                                                                                                       | Ja                          |
| ↳ `check:docs-sync`            | Konsistens mellom CHANGELOG og OpenAPI-versjon, strenge `llm.txt`-speil når PR-en redigerer roten, og fullstendige speilkontroller i release-modus                 | Ja                          |
| ↳ `check:docs-counts`          | Antall i prosa (antall leverandører, antall migreringer osv.). To moduser: `pr` på funksjons-PR-er, `release` ellers — se «Avledede verdier» nedenfor              | Ja                          |
| ↳ `check:env-doc-sync`         | Hver miljøvariabel i `.env.example` er dokumentert i en dokumentasjonstabell, og omvendt                                                                           | Ja                          |
| ↳ `check:deprecated-versions`  | Flagger versjoner som eksplisitt tilskrives OmniRoute (3.6.x og tidligere). Ignorerer datoer.                                                                      | Bare med `--strict`         |
| ↳ `check:doc-links`            | Interne markdown-lenker i dokumentasjonen peker til faktiske filer (`[text]`/`(path)`-format)                                                                      | Ja                          |
| ↳ `check:fabricated-docs`      | Ruter, miljøvariabler, CLI-kommandoer, hook-navn og filbaner som er angitt i dokumentasjonen, finnes i kodebasen. Hard gate via `--strict`; myk feil uten flagget. | Ja (via `--strict` i CI)    |
| `check:cli-i18n`               | CLI-ens `t()`-nøkler finnes i `bin/cli/locales/en.json` (begge moduser); samsvar mellom pt-BR / zh-CN / zh-TW og `en.json` bare i release-modus                    | Ja                          |
| `check:openapi-coverage`       | OpenAPI-spesifikasjonen dekker minst en ratchet-baseline av faktiske ruter                                                                                         | Ja                          |
| `check:openapi-security-tiers` | Sikkerhetsnivå-annotasjoner i `openapi.yaml` er konsistente med klassifiseringene i `routeGuard.ts`                                                                | **Kun veiledende**          |
| `check:openapi-routes`         | Hver sti i `openapi.yaml` peker til en faktisk `route.ts` (beskyttelse mot hallusinasjoner)                                                                        | Ja                          |
| `check:docs-symbols`           | Hver `/api/...`-referanse i `docs/**/*.md` peker til en faktisk `route.ts` (beskyttelse mot hallusinasjoner)                                                       | Ja                          |
| `i18n translation drift`       | Speil under `docs/i18n/**` mot `.i18n-state.json` — kun veiledende på PR-er (speilene oppdateres av oversettelsesbølgen), strengt ved push og hver natt            | **Kun veiledende** på PR-er |

#### Oversettelsesspeil er avledede filer (PR-modus kontra release-modus)

Oversettelsesbølgen (`docs/i18n-*` / `chore/i18n-*`, inkludert den planlagte
`i18n-mirror-refresh.yml`) og release-oppdateringen skriver om oversatte speil og `.i18n-state.json`.
Feature-PR-er som endrer roten `llm.txt`, inkluderer også de mekaniske kopiene. Speilkontrollene
finner modusen sin gjennom `scripts/check/lib/gateMode.mjs` i denne rekkefølgen: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, og deretter Actions-hendelsen. Lokale kjøringer bruker `release` som standard.

- `check:docs-sync` kjører alle kontroller i release-modus. PR-modus kontrollerer package.json/OpenAPI-
  versjoner, overskrifter i roten CHANGELOG og erstattede dokumenter. En head-branch som er erklært
  som oversettelsesskribent i `config/quality/derived-paths/*.json`, kjører begge speilkontrollene strengt.
  En PR som redigerer `llm.txt` eller kopiene, kjører den strenge `llm.txt`-kontrollen, og en PR som
  redigerer oversatte CHANGELOG-speil, kjører den strenge CHANGELOG-kontrollen. Begge dokumentjobbene
  bruker den første forelderen til Actions-PR-ens merge-commit som diff-baseline. Når en PR endrer roten
  `llm.txt`, kjør `node scripts/i18n/sync-llm-mirrors.mjs` og commit resultatet sammen med rotendringen.
  For andre PR-er tolererer konsistenskontrollen arvet `llm.txt`-avvik når hvert speil finnes, beholder
  `---`-skilletegnet og inneholder enten rotteksten eller teksten de fleste speilene deler.
- `check:pr-derived-paths` tillater disse mekaniske kopiene sammen med en endring av roten `llm.txt`
  når de innsendte kopiene samsvarer med kopieringsprogrammets resultat fra baseversjonene, inkludert
  deres locale-overskrifter. Andre oversettelser følger de eksisterende reglene for avledede familier.
- Pre-commit-hooken kjører `check-docs-sync.mjs --mode=pr` fordi en vanlig lokal kjøring bruker
  release-modus som standard, der et foreldet speil arvet fra basen ville blokkert alle påfølgende
  commits frem til oversettelsesbølgen kjører. Den samme regelen gjelder for alle modusbevisste
  kontrollporter som kjøres av en Husky-hook, der hooken sender `--mode=pr` og kjøringer i release-modus
  gir den strenge avgjørelsen.
- Enhetstester for speilinnhold (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release-modus krever alle lokaler. PR-modus krever bare speilene som er
  oppdaterte i forhold til den engelske kilden ifølge `.i18n-state.json` (hash for hele filen eller
  den registrerte seksjonshashen for seksjonen testen fester seg til), og hopper over de foreldede
  med en begrunnelse. `target_hash`-provenienskontrollene kjører for alle lokaler i begge moduser.
  Ferskhet gjelder per `## `-seksjon, enheten `run-translation.mjs` hasher; en lang seksjon
  (kontrollinventaret i denne filen utgjør omtrent halvparten av den) betyr at enhver endring i den
  gjør disse speilene foreldede, og påstandene deres i PR-modus hoppes over frem til neste bølge.
  Et anker som den engelske kilden ikke lenger inneholder, faller tilbake til sammenligning av hele filen.
- `i18n translation drift` — veiledende på PR-er, streng ved push, nattlig og ved release-kuttet,
  slik at et foreldet speil ikke kan følge med i en release.

`scripts/i18n/sync-llm-mirrors.mjs` (også eksportert som `syncLlmMirrors()`, med `--dry-run`)
skriver om `llm.txt`-speilene i PR-en som endrer kilden deres. Release-oppdateringen,
oversettelsesbølgen og den planlagte `i18n-mirror-refresh.yml` kjører den også. Den planlagte
oppdateringen oppdager arvet avvik med en tørrkjøring og synkroniserer kopiene før `check:docs-all`.

De tolv README-SVG-ene under `docs/diagrams/` genereres (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` genererer alle på nytt). Hver har en enhetstest for byte-sammenligning
(`tests/unit/docs/readme-*-svg.test.ts`, jobben `test-unit`) som feiler når den innsendte filen er
foreldet i release-modus; i en PR avgjør `check:generated-artifacts` over en SVG som PR-en redigerer,
mens avvik i basen overlates til release-oppdateringen (se [Genererte filer og avledede baselines skrevet ved release](#generated-files-and-derived-baselines-written-at-release)) — og `check:docs-counts` leser kanoniske tall fra `<text>`-nodene — derfor beholder
omriss-steget alle omrissede strenger i filen som usynlig `<text>`. Kontrollen av SVG-enes kanoniske
tall leser filene som er oppført i `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`):
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, samt `public/images/tier-flow-dark.svg` og `tier-flow-light.svg`;
påstandene om free-forever, katalogoppføring, tilbakevendende pool og scoringsfaktorer leser også
`promise-pillars.svg`, `free-tier-budget.svg` og `strategies-grid.svg`. Tallene disse generatorene
tegner (totalt antall leverandører, MCP-verktøy, rutingstrategier, free-forever-leverandører, …)
kommer fra fakta-snapshotet `docs/reference/derived-facts.json` gjennom
`scripts/docs/readmeFacts.mjs`, ikke fra literaler, slik at generering av et diagram på enhver branch
gjenskaper den innsendte filen. `free-tier-budget.svg` tegner radene sine fra det samme snapshotet
(`code.freeTierBudget`, katalogoppsummeringen som fakta-proben registrerer), slik at en endring i
`FREE_MODEL_BUDGETS` når kortet ved neste oppdatering i stedet for å gjøre CI rød.

### Avledede verdier: gate-modusene `pr` og `release`

En feature-PR skriver aldri en verdi som avhenger av tilstanden til basen: leverandør-, migrerings-,
MCP-verktøy- og strategitall, README-SVG-tallene eller fakta-snapshotet. Ett trinn beregner alle
disse på nytt, `npm run release:refresh-derived`, kjørt av release-prosessen og den nattlige
PR-en for oppdatering av avledede verdier. Så **mellom releaser ligger basen med vilje etter den aktive
koden**, og en kontroll eller test som sammenlignet treet med den aktive koden, ville vært rød på
hver PR etter at en søsken-PR la til en leverandør. Kontrollene som vurderer avledede verdier, kjører
derfor i én av to moduser, bestemt av `scripts/check/lib/gateMode.mjs` (første treff vinner):

1. `--mode=pr|release` på kommandolinjen;
2. miljøvariabelen `OMNIROUTE_GATE_MODE` (`pr` eller `release`);
3. automatisk, fra GitHub Actions-hendelsen: en `pull_request` der head ikke er `release/v*`,
   en `merge_group` eller en push til `omni-queue/**` → `pr`; alt annet (push, schedule,
   dispatch, release-PR-en `release/v* → main` og enhver lokal kjøring) → `release`.

Hva `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) feiler på i hver modus:

| Modus     | Feiler                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Trenger fakta fra kjøringen |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `release` | Alle kontroller, med streng likhet mot faktaene som samles inn fra treet (atferden porten alltid har hatt): et utdatert antall, en versjon, en dekningsgrense eller et SVG-tall er et STRICT-avvik                                                                                                                                                                                                                                                                      | Ja                          |
| `pr`      | Bare det endringen gjorde, sammenlignet med PR-basisen med de samme påstandsuttrekkerne: (1) en administrert verdi som ikke fantes i basisen for den kontrollen og filen («PR-en redigerte et administrert tall — gjenopprett linjen til teksten i basisen»); (2) en påkrevd påstand som basisen inneholdt, men som head mistet. Innholdsinvarianter som ikke trenger fakta, kjøres som i release-modus; kontroller som bare gjelder release, listes opp og hoppes over | Nei                         |

Agent-instruksjonsfilene inneholder ingen avledede antall: `AGENTS.md`, `llm.txt` (og kopiene
i `docs/i18n/*/llm.txt`), bs-forgreningen av `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` og alle `skills/*/SKILL.md` peker til
kilden (for eksempel `ROUTING_STRATEGY_VALUES` i `src/shared/constants/routingStrategies.ts`) og
til `npm run facts` i stedet. Invarianten «Ingen avledede antall (agent-instruksjonsfil …)» feiler
på et antall der (leverandører, migreringer, MCP-verktøy og scopes, rutingstrategier,
poengsettingsfaktorer og moduspakker) i begge modi, slik at release-oppdateringen aldri trenger å
skrive om en instruksjonsfil.

I `pr`-modus kan grener som skriver, redigere administrerte verdier: `chore/derived-*` (den
nattlige oppdaterings-PR-en), `release/v*` og oversettelsesbølgene `docs/i18n-*` og
`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Kø-batcher (`merge_group`, Mergify-utkast,
`omni-queue/**`) vurderes ikke på nytt: de summerer PR-er som porten allerede har vurdert én og én.

Avslutningskoder: `0` ryddig · `1` STRICT-avvik (eller mykt avvik med `--strict`) eller brudd på en
administrert verdi · `2` infrastruktur — kodefaktaene kunne ikke samles inn (`tsx`-testen mislyktes
eller fikk tidsavbrudd; tidsavbruddet er `OMNIROUTE_FACTS_TIMEOUT_MS`, standard 600000 ms), eller
PR-diffbasisen kunne ikke løses i CI. En avslutningskode 2 er aldri et avvik i dokumentasjonen:
kjør jobben på nytt eller rett opp miljøet.

Hvor hver modus kjøres:

| Hvor                                                                                                       | Modus                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature-PR — `ci.yml`-jobben `docs-sync-strict`, trinnet «Docs accuracy» i `quality.yml`                   | `pr` (automatisk); jobben sender basen som `BASE_SHA` og sjekker ut med `fetch-depth: 2`                                                                                                                   |
| `merge_group`, `omni-queue/**`-kandidater, merge-togets fullstendige portliste                             | `pr`                                                                                                                                                                                                       |
| Release-PR (`release/v* → main`), push-er, planlagte og manuelle kjøringer                                 | `release`                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                               | HARD-elementer kjører med `OMNIROUTE_GATE_MODE=pr` («brøt basen sammen?»); DRIFT-elementet `derived-refresh` kjører `npm run release:refresh-derived -- --check` (streng visning, åpner aldri en base-rød) |
| Release (`/generate-release`-fasene 0a og 1; ferdighetskoblingen er en separat endring godkjent av eieren) | `npm run release:refresh-derived` skriver de avledede filene; release-PR-ens egne kontroller kjører deretter i `release`-modus                                                                             |
| `nightly-derived-refresh.yml` (daglig, høyeste `release/vX.Y.Z`, hoppes over under release-frys)           | `npm run release:refresh-derived -- --profile=nightly`; ved en differanse holder den ÉN PR åpen fra `chore/derived-refresh`; slår aldri sammen                                                             |

Kommandoene bak dette:

- `npm run facts` skriver ut hvert avledede tall som JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` skriver ut én verdi, `--snapshot` leser det innsendte øyeblikksbildet i stedet for
  det aktive treet. Avslutter med 2 når faktaene ikke kan samles inn.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) beregner de avledede
  filene på nytt i én gjennomgang, i denne rekkefølgen (trinn-ID-er for `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (øyeblikksbildet), `docker-pulls`, `numbers`
  (omskrivingsplanen for antallskontrollen brukt på dokumentasjonen, deretter videreført til deres
  `docs/i18n/`-speil), `readme-diagrams`, `skills` (generert `SKILL.md`), `e2e-timings` (hoppes over til treet
  inneholder `syncE2eTimings`), `ui-keys` (fjerner nøkler som `en.json` har fjernet, og med
  `--rewritten-since=<ref>` — standard er `origin/main` — legger engelske verdier som er skrevet om siden
  forrige release, i kø igjen; verdiene oversettes i samme kjøring av backend-motoren som er konfigurert i
  miljøet eller i `.env` (`OMNIROUTE_TRANSLATION_*`, bare disse nøklene leses), eller av Google-motoren.
  Uten en backend skriver den aldri `__MISSING__`-markører: release-profilen mislykkes, nattkjøringen hopper
  over nøklene, og `--allow-untranslated` skriver dem med hensikt), `llm-mirrors` og `verify-generated` (etter en
  skriving må `check:generated-artifacts` og `check:agent-skills-sync` i release-modus bestå; hoppes over i
  `--check` og når `--only` utelater det; en feil gir avslutningskode 2). `changelog`-trinnet er valgfritt
  (`--with-changelog`, bare release-profilen). `--profile=nightly` endrer aldri et versjonskrav. Med `-- --check`
  skriver den ingenting og avslutter med 1 når en fil ville blitt endret eller en administrert verdi trenger
  manuell redigering (begge listes); avslutter med 2 ved en infrastrukturfeil. `--json` skriver ut resultatet
  som JSON. `docker-pulls`-trinnet summerer antall pull-er for `diegosouzapw/omniroute` og
  `cheaperinference/omniroute` på Docker Hub og skriver det formaterte merket til
  `docs/badges/docker-pulls.json`. Trinnet hoppes over i `--check`, og oppdateringen fortsetter med en
  eventuell eksisterende merkefil intakt hvis en forespørsel til Docker Hub mislykkes.
- `docs/reference/derived-facts.json` er øyeblikksbildet av faktaene som den siste oppdateringen brukte. Bare
  oppdateringen skriver til den. README SVG-generatorene leser den, og enhetstestene ved PR sammenligner
  de innsendte dokumentene og de genererte filene med den — aldri med den aktive koden. Testpakken har én
  eneste aktiv sammenligning: «release-oppdateringen lukker syklusen» i
  `tests/unit/check-docs-counts-sync.test.ts`: med de aktive faktaene etterlater oppdateringens omskrivingsplan
  brukt i minnet ingen STRICT-avvik som den ikke rapporterer, og ny planlegging endrer ingenting.

Slik gjenskaper du dette lokalt (en lokal kjøring bruker `release` som standard):

```bash
npm run check:docs-counts                                       # release: strict, aktive fakta
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # det en feature-PR vurderes etter
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # det releasen ville skrevet om
```

Uten en base som kan løses (ingen `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`) skriver en lokal
`pr`-kjøring ut en advarsel og hopper over differansen i stedet for å mislykkes.

### Jobb: `i18n-ui-coverage`

| Skript                            | Validerer                                                                                                                                                                                                          | Blokkerende            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `check-ui-keys-coverage` (inline) | Dekning av UI-i18n-nøkler er ≥ 65 %                                                                                                                                                                                | Ja (begge moduser)     |
| `check:ui-icu`                    | Hver melding i hver UI-katalog kompilerer med `IntlMessageFormat`                                                                                                                                                  | Ja (begge moduser)     |
| `check-ui-value-drift` (inline)   | En omskrevet engelsk **verdi** etterlater ingen foreldet oversettelse                                                                                                                                              | Ja (kun release-modus) |
| `check-new-key-coverage` (inline) | En **ny** engelsk nøkkel er oversatt i alle lokaliteter — en `__MISSING__:`-markør avvises                                                                                                                         | Ja (kun release-modus) |
| `check-key-completeness` (inline) | Hver UI-katalog (og, med `--catalog=cli`, hver CLI-katalog) inneholder nøyaktig nøkkelsettet fra `en.json`; i `pr`-modus kontrolleres hver katalog PR-en endret mot seg selv ved merge-basen                       | Ja (begge moduser)     |
| `check-translation-ratio`         | Forholdet mellom reelle oversettelser per lokalitet (identisk med engelsk / plassholder / manglende, utenfor tillatelseslisten) må ikke overstige `config/quality/i18n-translation-baseline.json` + slingringsmonn | Ja (kun release-modus) |

Krever `fetch-depth: 0` — verdiendringskontrollen sammenligner `en.json` med merge-basen.

**To moduser (siden 2026-11-13).** En funksjons-PR legger til eller skriver om nøkler i `en.json` (og
`bin/cli/locales/en.json`) og berører ingen andre lokaliteter; `check:pr-derived-paths` (jobben
`pr-test-policy`, familien `config/quality/derived-paths/translation.json`) feiler en funksjons-PR som
gjør det. De andre lokalitetene fullføres én gang per release av `release:refresh-derived`, som kaller
`syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (legger til manglende nøkler, fjerner utgåtte nøkler,
merker oversettelser av omskrevet engelsk med `rewrittenSinceRef`, oversetter), eller av en
oversettelsesrunde. Kontrollene leser modusen fra `scripts/check/lib/gateMode.mjs`: i `pr`-modus
(funksjons-PR-er, `merge_group`, `omni-queue/**`) skriver kontrollene som bare gjelder release-modus
ovenfor ut `SKIP reason=pr-mode` og avslutter med 0; i `release`-modus (release-PR-en, push til `main`,
`workflow_dispatch`, lokale kjøringer) er de strenge som før, og på release-PR-en får de
diff-bevisste kontrollene `BASE_REF=origin/main`, slik at de vurderer hver nøkkel syklusen la til eller
skrev om. Forhåndsvis vurderingen av funksjons-PR-en lokalt med `--mode=pr`.

En PR som fortsatt endrer lokalkataloger i `pr`-modus (en oversettelsesrunde, release-oppdateringen, en
oversettelse-spesifikk rettelse) hoppes ikke over: `check-key-completeness` vurderer hver katalog den
endret mot den samme katalogen ved merge-basen (`scripts/i18n/lib/touched-catalogs.mjs`) og feiler ved
en nøkkel katalogen mistet, en nøkkel `en.json` mangler, en reell oversettelse som er blitt til en
`__MISSING__:`-markør eller til den engelske teksten, eller en verdi som ikke lenger interpolerer
plassholderne/etikettene fra en engelsk streng PR-en ikke berørte. En katalog som er ny i PR-en, må
inneholde hele nøkkelsettet fra `en.json`. Dette dekker, for katalogene en PR berører, det ratio- og
CLI-paritetskontrollene ville sett.

Enhetstestene for lokalitetsparitet (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) følger de samme modusene gjennom `tests/_helpers/localeParityMode.ts`: i
`pr`-modus hopper de over påstander om nøkkelparitet og overlater til release-oppdateringen
plassholderpariteten for nøkler der engelsk er endret siden merge-basen (alle nøkler når
enhetstestjobben har en grunn checkout som ikke kan lese den). Denne hjelperen er det **eneste**
godkjente modusbetingede hoppet over:
`check:test-masking` teller `.skip(` og `{ skip: true }`, men ikke den beregnede
`{ skip: "<reason>" }` den returnerer, så `tests/unit/locale-parity-mode.test.ts` låser listen over
tester som har tillatelse til å bruke den — å legge til en er en gjennomgått endring i den listen.

#### `check-ui-value-drift` — kontroll for foreldede oversettelser

Fanger opp den ene i18n-regresjonen de andre kontrollene strukturelt ikke kan se: En engelsk verdi
skrives om, og oversettelsene som ble avledet fra den _forrige_ engelske teksten blir stående, slik at
ikke-engelskspråklige brukere fortsatt leser selvsikkert formulert, men nå feilaktig tekst.

Dette ble tatt i bruk på ordentlig. `oauthModal.googleOAuthWarning` ble skrevet om da
Antigravity-påloggingshjelperen ble introdusert (#5203); **39 av 43 lokaliteter** beholdt tekst som
ba operatører om å «kopiere hele URL-en og lime den inn nedenfor» — en flyt som ikke kan fullføres for
den leverandøren. Det forble uoppdaget frem til #8463 fordi:

- `sync-ui-keys` fyller bare på nøkler som er **fraværende**, aldri nøkler som er **foreldede**;
- `check-ui-keys-coverage` teller tilstedeværelse av nøkler, så en foreldet oversettelse gir uttelling som dekket;
- `check-translation-drift` følger dokumentasjonsspeilene `docs/i18n/<locale>/**.md` —
  den leser aldri `src/i18n/messages/*.json`. Den kjører i jobben `docs-sync-strict`: rådgivende på PR-er,
  streng ved push og nattlig; oversettelsesrunden oppdaterer speilene, ikke funksjons-PR-en.

**Diff-bevisst, ikke baseline-basert.** Den sammenligner `en.json` ved merge-basispunktet med
arbeidstreet; for hver nøkkel der den engelske verdien er endret, er alle lokaler som fortsatt
har en urørt oversettelse, utdaterte. Dette **fryser eksisterende gjeld** med hensikt — en diff
kan ikke avsløre hvilken gammel engelsk tekst en langvarig oversettelse stammer fra, så
kontrollen vurderer bare det den aktuelle endringen berører. Alternativet (en hash-baseline
per nøkkel) ville kostet en generert fil på rundt 600 KB, 3× den største eksisterende
baselinen, og blitt endret i hver i18n-PR.

To måter å oppfylle dette på:

1. oppdater de berørte oversettelsene, eller
2. sett dem til `__MISSING__:<new english>` — runtime-miljøet leverer da den korrigerte engelske teksten
   (`src/i18n/request.ts::deepMergeFallback`, #7258), og nøkkelen legges i kø for oversettelse.

Hvis tekstens **betydning** er endret, bør du heller **gi nøkkelen nytt navn**: En ny nøkkel kan
ikke arve en utdatert oversettelse. Det var mønsteret #8463 brukte.

```bash
npm run i18n:check-value-drift          # streng (det CI kjører)
npm run i18n:check-value-drift:warn     # rapporter bare
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Avslutter med 0 og `SKIP reason=base-unresolved` når basekatalogen ikke kan leses (shallow
clone uten basereferansen), på samme måte som `check-openapi-breaking`. Kun release-modus:
En feature-PR skriver om den engelske teksten og stopper der; release-oppdateringen markerer
oversettelsene den lot stå igjen
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, samme `findStaleTranslations`).

### Jobb: `i18n`

Fullstendig i18n-valideringsmatrise (én jobb per locale). Hele jobben er veiledende.

| Skript                          | Validerer                              | Blokkerende                                                |
| ------------------------------- | -------------------------------------- | ---------------------------------------------------------- |
| `validate_translation.py quick` | Oversettelsesfullstendighet per locale | **Veiledende** (`continue-on-error: true` for hele jobben) |

### Jobb: `pr-test-policy`

Kjøres bare på pull requests.

| Skript                 | Validerer                                                                                                                             | Blokkerende |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `check:pr-test-policy` | PR-er som endrer produksjonskode i `src/`, `open-sse/`, `electron/` eller `bin/`, må inkludere eller oppdatere tester (Hard Rule #8)  | Ja          |
| `check:test-masking`   | Endrede testfiler reduserer ikke det totale antallet `assert` eller legger til tautologier som `assert.ok(true)`                      | Ja          |
| `check:pr-evidence`    | PR-teksten viser til test-/VPS-dokumentasjon for endringen (implementerer Hard Rule #18 ved å søke i PR-teksten — skjørt, se Backlog) | Ja          |

### Jobb: `test-vitest`

Kjøres etter `build`. Blokkerer merge ved feil.

| Suite            | Validerer                                                  | Blokkerende                                                                                                        |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | MCP-server (110 verktøy), autoCombo, cache — vitest-runner | Ja                                                                                                                 |
| `test:vitest:ui` | UI-komponenttester — vitest-runner                         | **Blokkerende** — eksisterende feil er uttrykkelig ekskludert i `vitest.config.ts`; nye feil gjør at jobben feiler |

### Jobb: `test-doc-pinned`

Kjøres på en pull request uten kode som endrer dokumenter eller meldingskataloger
(`code != 'true'` og `docs == 'true'` eller `i18n == 'true'`). Blokkerer merge ved feil
(inkluderingsbetingelsen `pr-without-code`, som gjenspeiler jobbens `if`).

En slik PR hopper over unit-, Vitest- og integrasjonsjobbene, men enkelte tester leser et dokument eller en
katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Fram til 2026-11-28 kjørte de bare i omni-queue-batchjobben, der en
docs-PR som ødela én av dem, gjorde hele batchjobben rød.

| Skript                                        | Gjør                                                                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lister de sporede testfilene som navngir et endret dokument eller en endret katalog, eller en katalog som inneholder det                  |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kjører listen med kommandoene fra `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` og `test:vitest:ui`, lest fra `package.json` |

De endrede filene leses fra pull requestens merge-commit, med første forelder mot
merge-committen (`git diff --name-only --no-renames HEAD^1 HEAD`): det PR-en endrer oppå
basetippen, med begge stiene ved en omdøping. Jobben navngir ingen event-SHA og henter
ingenting, og den feiler hvis utsjekkingen ikke er en merge med to foreldre.

En test navngir en fil med en bokstavelig sti, via en import (relativ eller gjennom aliasene
`@/` og `@omniroute/open-sse/`), eller med en mal med interpolasjon, der den statiske katalogen
teller (`docs/i18n/${locale}/...` navngir `docs/i18n`). Ett nivå med hjelpefunksjoner følges:
en ikke-testmodul under `tests/` eller `scripts/` som navngir den endrede filen, låser alle
tester som importerer den eller navngir stien til den. Utvalget prioriterer å kjøre en test
fremfor å la være. En fil som ingen av jobbens suiter samler inn (en e2e-spesifikasjon eller
en test av en underpakke), listes i jobbsammendraget og kjøres ikke.

Et tomt utvalg avslutter jobben før noen installasjon. Når det finnes kode i diffen, hopper jobben over: enhets-, Vitest- og integrasjonsjobbene kjører alle testene.

Dette kan utvalget fortsatt ikke se, og kjøres derfor fortsatt bare i batchen:

- et dokument som nås gjennom to eller flere hjelpemoduler (en hjelpemodul til en hjelpemodul);
- et dokument som leses av et skript testen starter uten å angi skriptets sti som en literal, eller av en modul under `src/` eller `open-sse/` som testen importerer.

### Nattlige arbeidsflyter (planlagte, veiledende)

Disse kjøres etter en cron-plan (og `workflow_dispatch`), aldri på PR-er. Alle er veiledende.

| Arbeidsflyt            | Validerer                                                                                                                                                       | Blokkerende    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | fast-check-egenskapstester med et tilfeldig seed + høyt antall kjøringer                                                                                        | **Veiledende** |
| `nightly-resilience`   | heap-vekstport, kaos-feilinjisering, k6-belastning/utholdenhetstest                                                                                             | **Veiledende** |
| `nightly-llm-security` | promptfoo-injeksjonsvakt (blokkeringsmodus) + garak-prober (hoppes over uten en leverandørhemmelighet)                                                          | **Veiledende** |
| `nightly-schemathesis` | OpenAPI-kontraktfuzzing (schemathesis) mot en aktiv OmniRoute ved bruk av `docs/openapi.yaml` — avdekker spesifikasjonsbrudd / uhåndterte 500-feil (Fase 8 B.4) | **Veiledende** |
| `nightly-mutation`     | Stryker-mutasjonstestingsresultat over den raske enhetsbanen — mutanter som overlever, avdekker svake påstander                                                 | **Veiledende** |
| `nightly-compat`       | Node-motorens kompatibilitetsmatrise på tvers av de støttede `engines.node`-intervallene                                                                        | **Veiledende** |

Ytelsesbaseliner (heap, TTFB, byggetid) registreres, men fungerer ikke som porter: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

#### `check-key-completeness` — nøkkelsett paritetsport

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, jobb `i18n-ui-coverage`). Sammenligner bladnøkkelsettet til hver `src/i18n/messages/<locale>.json` med `en.json` og feiler på ethvert fraværende eller ekstra blad, uavhengig av når nøkkelen ble lagt til. `__MISSING__:` plassholdere teller som tilstede (deres innhold er forholdsportens virksomhet). Det er det absolutte komplementet til de to diff-based/percentage portene: `check-ui-keys-coverage` håndhever en 80 % etasje per lokalitet (43 fraværende nøkler av ~ 13 000 leser fortsatt 99,7 %) og `check-new-key-coverage` bedømmer bare nøklene en PR legger til `en.json`. En lokal batch genereres fra `en.json` den dagen grenen kuttes og oversettes i flere dager mens basen fortsetter å legge til nøkler; batchen PR legger ikke til noen nøkkel selv, så begge søsknene holdt seg stille da batch 1 (#13044) fikk 43 nøkler kort i ni lokaliteter og batch 2 (#13660) 10 nøkler kort i åtte (2026-09-15). Fiks en rød med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; et `extra` -blad betyr at kilden droppet det — `sync-ui-keys` slipper det (`--prune-extra`, standard). `--warn` rapporterer uten feil. `--catalog=cli` kjører den samme sammenligningen over `bin/cli/locales` (`npm run i18n:check-keys:cli`); begge trinnene lever i jobb `i18n-ui-coverage`. Den absolutte kontrollen er kun utgivelsesmodus: en funksjon PR ser `SKIP reason=pr-mode` og rettelsen kjører i utgivelsesoppdateringen eller en oversettelsesbølge, aldri i en funksjon PR; en PR som endrer lokale kataloger har hver av dem bedømt mot flettebasen i stedet (se "To moduser" under jobb `i18n-ui-coverage`).

#### `check-new-key-coverage` — ny nøkkel i18n gate

Søsken til `check-ui-value-drift`. At man fanger en engelsk verdi som var** omskrevet** mens oversettelsene ble etterlatt; denne fanger en engelsk nøkkel som var** lagt til** mens noen steder aldri mottok det.

`check-ui-keys-coverage` kan ikke se denne klassen: den håndhever en prosentverdi per lokalitet, og elleve fraværende nøkler av ~ 13 000 gir dekning på 99,9 %. En prosentandel per språk kan ikke uttrykke "denne funksjonen sendes uoversatt" — en hel funksjon kan lande i en ny lokalitet uten tekst og aldri flytte nummeret.

Hendelsen den koder for: Fase 3 av Orchestration Canvas oversatte sine elleve nøkler på tvers av de 42 lokalitetene som eksisterte på den tiden. Timer senere tok den EU-språklige gruppen (#13044) repoen til 51 lokaliteter, og de ni nykommerne (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) mottok dem aldri. `deepMergeFallback` erstatter engelsk med en fraværende nøkkel, så feilmodusen var uoversatt UI i stedet for blank UI — ekte, og lydløs av konstruksjon.

Som søsken det er** diff-bevisst** , sammenligner engelsk ved sammenslåingsbasen med arbeidstreet, så eksisterende hull forblir frosne og porten trengte ingen migrering for å slå på.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** It used to be the documented deferral — the runtime falls back to correct English — until eight feature PRs on 2026-09-16 added 61 keys and stamped the marker into all 65 locales instead of translating: this gate accepted every one, nothing blocked the PRs, and the blocking real-translation ratio gate then failed on the release tip for everybody (pt-BR 3.2 % > 2.5 % + 0.5). A marker is now judged as an absent translation. Release mode only since 2026-11-13: a feature PR sees `SKIP reason=pr-mode`, and on the release PR (`BASE_REF=origin/main`) the gate judges every key the cycle added. Fix a red in the release refresh or a translation wave with `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, or all locales in parallel with `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, refuses to start without the `OMNIROUTE_TRANSLATION_*` env). A key that must stay English (a pinned product/engine/flag name) belongs in `scripts/i18n/untranslatable-keys.json`, never behind a marker. `vi` bans markers outright (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkert-testport

En fil i `vitest.config.ts` `exclude` liste er en test som ikke kjører, og den ser ut som dekning for den som leser treet. Seksti-to filer samlet seg bak kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Utgave #8618 ble stengt 2026-08-11 mens listen den sporet vokste fra 45 oppføringer til 62, hver av dem arvet en kommentar som pekte på en død sak. Da listen endelig ble målt fil for fil (#13204),** 51 av de 62 gikk mot det nåværende treet uten kildeendring** .

Porten krever at hver ekskludering som løses til en ekte fil for å (a) navngi et sporingsproblem og (b) vises i `config/quality/vitest-exclusions.json` med dens målte status, så å legge til en er en gjennomgåbar diff i en dedikert fil i stedet for en linje til i en 60-oppføringsarray. Den kjører med vilje ikke de ekskluderte testene — som koster ~ 10 minutter og hører hjemme i en periodisk jobb; lagerregistreringene når hver sist ble målt.
