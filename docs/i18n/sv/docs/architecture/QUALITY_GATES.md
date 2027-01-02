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

## Gateinventering och utförandeprofiler

### Kandidatantagning

CI och Quality Gates-arbetsflödena avger vart och ett stabilt omdöme: `Gate / CI` och `Gate / Quality`. Deras versionerade antagningspolicy räknar upp varje uppströmsjobb efter behov eller rådgivande. Ett tillämpligt obligatoriskt jobb måste lyckas: saknade, avbrutna, överhoppade, väntande och okända resultat kan inte fastställa PASS. En giltig klassificering av endast dokument eller endast katalog kan göra en kodfil otillämplig; en PR utan kod är då skyldig `test-doc-pinned` jobbet (villkor `pr-without-code`) istället; ett utkast till PR är inte en antagen kandidat. En `hotfix` etikett avsäger sig inte bevis.

Båda arbetsflödena täcker PRs in i main/release grenar, push till `main`, manuell sändning och merge-group-händelser. Push, dispatch och merge-group kör hela urvalet. Pushar till `release/**` startar inte dem (2026-10-18): varje ändring har redan kört matrisen på sin PR och den sammanslagna kombinationen är Release-Greens jobb (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks och merge-grupper använder värdar för löpare för jobb som annars väljer självvärdar löpare; tillräcklig värdkapacitet måste verifieras innan lansering.

En vanlig PR kör det snabba urvalet. `full-code`-banorna i tillträdespolicyn (paketartefakt, Electron smoke, Bun SQLite, ekosystem- och protokollklienter) körs endast på ett Mergify-köutkast eller på en fullständig körning: `gh workflow run ci.yml --ref <branch>`. Integrationssviten (`test-integration`, två skärvor) lämnade dessa banor 2026-11-28 och körs på varje redo kod PR: medan den bara kördes i omni-queue batch, var en PR som bröt ett integrationstest grön på egen hand och röd i batchen.

Webbläsaren E2E (`test-e2e`, nio shards, condition `e2e-surface`) lämnade dem 2026-11-29 av samma anledning: #21442 ändrade en instrumentpanelsmodal, hoppade över E2E på sin egen CI och misslyckades med en spec i omni-queue batch. En fullständig körning kör den fortfarande för varje diff med kod som inte bara är testbar. En färdig PR kör den, och `Gate / CI` kräver den, när diffen rör vid E2E ytan; andra PRs hoppa över det. Ytan är en klassificeringsutgång, `e2eSurface` (`touchesE2eSurface()` i `scripts/quality/classify-pr-changes.mjs`), avläst av både jobbets `if` och antagningsvillkoret. Den läser vad PR ändrar ovanpå bastipset: filerna i sammanslagningen begår körningen checkar ut, mot dess första förälder (`scripts/quality/pr-merge-files.mjs`, godkänd med `--e2e-surface-from`). De andra flaggorna läser `base.sha..head.sha`, och på en PR bakom dess bas listar den diff också, omvänt, vad basen ändrats sedan förgreningspunkten (#21344, 103 commits bakom: 333 filer mot 8). När sammanslagningens commits lista inte kan läsas är `e2eSurface` `true`. Ytan:

- gränssnittet: `ui`-ändringsdomänen (`src/app/(dashboard)/**` och `src/shared/components/**`), resten av `src/app/**` utan `src/app/api/**` och utan rutthanterare (sidorna utanför instrumentpanelen, layouterna, `globals.css`, felsidorna) och det levererade kitet `packages/ui-kit/**`, i varje fall utan deras tester och dokument;
- posterna som varje sida går igenom: `src/proxy.ts` och `src/server/authz/**` (authz-pipelinen bestämmer åtkomst till varje sida, vägen till `/login` ingår), `next.config.*`, `postcss.config.*`, `package-lock.json` (en bula av `next`, `react` eller `@playwright/test` ändrar appen eller svitens egen löpare), `src/i18n/request.ts` och `src/i18n/routeNamespaces.generated.json`, utan deras tester och dokument;
- svitens egna filer: `tests/e2e/**` utan `*.test.*`-filerna där (`ecosystem`, `protocol-clients` och `system-failover` tillhör andra jobb; Playwright `testMatch` är `**/*.spec.ts`, så det som räknas är specs och modulerna bredvid dem som de importerar), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` och `scripts/dev/run-next-playwright.mjs` (servern Playwright startar).

Utelämnad med avsikt, så en sådan PR uppfyller fortfarande E2E specifikationerna först i omni-queue-batchen:

- `package.json` enbart: dess skript ändras ofta och ändrar inte appen (en beroendeförändring ändrar också `package-lock.json`, vilket räknas);
- `public/**`: statiska filer som servern betjänar som de är;
- `src/i18n/messages/**`: en diff endast för katalog är inte kod, så byggandet som E2E jobbet behöver körs inte för det, och översättningsvågen tillhör releasen;
- delade krokar och lagrar utanför dessa vägar: inget sökvägsprefix avgränsar dem utan en importgraf;
- backend-kod: `src/app/api/**` och varje nästa rutthanterare (`route.ts`, `.tsx`, `.js`, `.mjs`) någon annanstans under `src/app/**`, såsom `src/app/a2a/route.ts` och `src/app/healthz/route.ts`. En hanterare under `src/app/(dashboard)/**` stannar i `ui` domänen.

PRs som är skyldig de nio skärvorna före `Gate / CI` eftersom detta tillstånd, förutom att ha PRs på ytan:

- släppet PR till `main`, när det lämnar utkast: dess sammanslagnings-commit bär hela cykeln;
- sync-back PRs (`main` in i nästa `release/vX.Y.Z`) vars sammanslagning ger en gränssnittsfil eller en av posterna ovan;
- roboten PR från `chore/derived-refresh` när den ändrar `config/quality/e2e-timings.json`.

Varje JSON kvitto identifierar utcheckad SHA, arbetsflödeskörning och försök. CLI n avvisar en checkout/event SHA felmatchning. Arbetsflödestester binder policymedlemskap till domsjobbets `needs` lista så att en ny eller borttagen fil inte kan försvinna tyst. Kvittona täcker deras eget arbetsflöde, inte publicering, distribution eller interna delar av en befintlig rådgivande skanner. Att aktivera båda kontrollnamnen i grenregler är en separat administrativ ändring; Att lägga till dessa jobb skyddar inte i sig en gren.

### Slå samman kö

> **2026-11-19: Mergify-sammanslagningskön har tagits bort** (ägarens beslut). `.mergify.yml` definierar inte längre en kö och vägrar Mergify-kommandona som sammanfogar eller skriver om en pull-begäran. Release PRs slås samman för hand under repository-regeluppsättningen "Kräv gröna grindar på den aktiva releasen" (`Gate / CI` + `Gate / Quality`) tills omni-queue körs i live-läge, och genom omni-queue efter det ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Arbetsflödeshanteringen av Mergify-utkast som beskrivs nedan är fortfarande i `ci.yml` och `quality.yml`, men inget Mergify-utkast öppnas längre.

`queue` etiketten skickar en PR till Mergify-kön (`.mergify.yml`). Mergify öppnar ett utkast till PR på en `mergify/merge-queue/`-gren, CI kör hela markeringen där, och den ursprungliga PR smälter samman när `Gate / CI`, `Gate / Quality` och `Merge integrity (changelog + generated skills)` passerar.

Efter en dequeue, en push inte alltid återköa PR. Kommentera `@mergifyio queue` på det.

### PR title/body redigerar och riktar om

`ci.yml`, `quality.yml` och `api-route-typecheck.yml` lyssnar på `pull_request` `edited` händelsen, som GitHub skickar för två olika saker:

- **Ett basbyte** (ett ommål, som vid varje frisättningsfrysning). Händelsen bär `changes.base`. Körningen använder den delade samtidighetsgruppen, så den avbryter den inaktuella körningen på den gamla basen. Precis som en `synchronize` testar den GitHub:s testsammanfogning av PR, men en retarget återskapar inte alltid den sammanslagningen: vid en release-freeze håller GitHub en yngre än 12 timmar, och körningen testar den gamla basen igen. `scripts/release/rehome-open-prs.mjs` väntar på dessa 12 timmar, och dess `--recheck` listar PRs vars CI senast körde på den gamla basen. Regeln är i `scripts/release/lib/test-merge.mjs`.
- **En titel- eller brödtextredigering** (`changes.title` eller `changes.body`, ingen `changes.base`). Bots gör flera per pull-begäran: Mergify skriver sin kösammanfattning i sina utkast, CodeRabbit sin sammanfattning, Blacksmith-appen sin sidfot. En sådan körning tar sin egen samtidighetsgrupp (`-metadata-edit-<run_id>`), så den kan inte avbryta den riktiga körningen på samma huvud, och varje jobb hoppas över, `Merge integrity` inkluderat. Löpningen avslutas `skipped`.

En `edited` händelse som inte namnger någon av förändringarna kör allt.

De två kontrollerna som läser texten körs igen på en titel eller brödtext, i ett litet eget arbetsflöde, `pr-metadata-checks.yml` (kontrollera `PR metadata checks`): `check-ai-attribution.mjs` på titeln och brödtexten och `check-pr-evidence.mjs` på brödtexten. Den hoppar över utkast och stängda pull-förfrågningar. Ingen grenregel eller kö kräver det, och det ändrar inte domen för `Gate / CI`: en pull-begäran som är röd där på grund av sin kropp behöver fortfarande en push efter redigeringen.

Ett överhoppat jobb namnges av dess oevaluerade `name:` uttryck, så varje jobb vars check en konsument läser efter namn (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) har ett uttrycksnamn. Det överhoppade jobbet av en redigeringskörning tar sedan aldrig det önskade namnet, och den riktiga körningens kontroll förblir den senaste av det namnet för grenreglerna, Mergify och omni-queue. En överhoppad kontroll med det erforderliga namnet skulle läsas som passerat till grenreglerna och som misslyckats till Mergify, vilket ställde ut #18961 på en (2026-11-04). omni-queue låter inte en körning som avslutade `skipped` ersätta de riktiga körningarna på det huvudet ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Kontraktet fästs av `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` och `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Bevarade bevis i acceptansreduceraren

`scripts/quality/validate-release-acceptance.mjs` reducerar en tillhandahållen plan och dess manifestationer; det fastställs inte att planen täcker hela utsläppsledningen. Dess rapporter anger uttryckligen `releaseAcceptance: false`, även när den planen är `VERIFIED`. `release-acceptance.yml` arbetsflödet använder fortfarande skuggfixturer, inte riktiga bygg-, paket-, start- eller kampanjkvitton.

CLI kräver `--evidence-root` för att verifiera bevarade bevis. Filer löses upp som `<evidence-root>/<artifact_id>/<member>` och hashas som SHA-256. En PASS-post utan bevis, en saknad eller ändrad fil, en osäker sökväg eller en symbolisk länk förhindrar verifiering. Saknade filer motsvarar inte tomma lyckade loggar. Befintliga SHA/run/attempt kontroller förblir oberoende: matchande byte kan inte rädda ett inaktuellt kvitto. Filintegritet är inte bevis på verkställighetsäkthet eller artefaktreklam.

### Inventering av statisk skanning

Den versionerade npm-alias-inventeringen och static-scan-medlemskapet finns i `config/quality/gate-manifest.json`. Kör `npm run check:gate-manifest` för att validera skriptnamn och exakta kommandon mot `package.json`; tillägg, borttagningar och kommandodrift misslyckas med både den lokala kroken och ändringsklassificeringsjobben i CI. Ett alias är inte ett arbetsflödesjobb, matrisinstans eller testfall: dessa räkningar får inte presenteras som utbytbara.

Använd `npm run quality:scan -- --list` eller `npm run quality:scan:fast -- --list` för att inspektera de valda aliasen utan att köra dem. Löparen anropar npm-ingångspunkten, så dess körtid (inklusive Bun där den är konfigurerad) bevaras. Manifestposternas alias utanför dessa profiler som anropas separat, och underhållskommandon är förbjudna i skrivskyddade skanningsprofiler.

Dessa profiler täcker endast den statiska skanningen. De certifierar inte produkttester, täckning, förpackning, externa kontroller eller en kandidats fullständiga releaseacceptans. Arbetsflödesantagning använder de länkade `config/quality/admission-policy.json` och `scripts/quality/admission-verdict.mjs`. Release-observatörsprofiler förblir separata; inspektera deras tillämpliga kontroller och kvitton oberoende. Den fullständiga observatörens statiska kommandon deklareras i `config/quality/release-green-static-profile.json`, inklusive `audit:deps`, val av mutationstest och translationskontroller. Laddaren validerar npm-kommandon mot package.json och modellerade CI/Quality-deklarationer; den avvisar drift istället för att exekvera skal-tokens som argument. Nödvändig skanner SKIP/INCOMPLETE-utgång kan inte upprätta PASS. Profilen registrerar sina externa uteslutningar och ersätter inte värddäckning, testmatriser, paket eller distributionsbevis. Prosainventeringen nedan är en referens, inte ett bevis på att en grind faktiskt gick.

Skript lever under `scripts/check/` (policy grindar) och `scripts/quality/` (spärrmotor). CI källan till sanning är `.github/workflows/ci.yml`.

### Släpp PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` kompletterar CI på main/release PRs, pushar till `main`, skickar och sammanfogar grupper. PRs använder sökvägsfiltrerade snabbkontroller. Den permanent inaktiverade dubblettversionen togs bort. de riktiga build/package/boot-checkarna förblir i CI. Enhetssviten och vitest körs endast i CI (`Unit Tests (N/16)` och `Vitest`).

| Jobb                                             | Omfattning                                                                                                        | Blockering            |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | --------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs och docs-all                                                                         | Ja                    |
| `Fast Quality Gates`                             | Kod PRs; de statiska kontrollerna inga ci.yml jobb körs, nykodsspärr, TS7 spärr, glömda syskontester (rådgivande) | Ja                    |
| `Impacted unit tests (TIA shadow)`               | Kod PRs; enheten testar förändringens effekter, som bevis för #8084 (utanför `Gate / Quality`)                    | Inga                  |
| `Merge integrity (changelog + generated skills)` | Icke-utkast PRs; changelog och genererad färdighetssynkronisering                                                 | Ja, inklusive gafflar |

#### Glömda syskonprovsrapport

`npm run check:forgotten-sibling-tests` körs som ett rådgivande steg för `Fast Quality Gates` och återanvänder importresolvern bakom testeffektkartan. För varje ändrad produktionsmodul rapporterar den deterministiska `changed module/symbol -> static consumer -> candidate sibling test` kedjor när kandidattestet saknas i pull-request diff. Markdown-sammanfattningen och JSON resultatet behålls som `forgotten-sibling-tests` arbetsflödesartefakten för kalibrering innan någon blockerande utrullning.

Återexport av fat och dynamisk import är endast upplösningsdiagnostik; de skapar aldrig ett blockerande fynd. Recenserade undantag live i `config/quality/forgotten-sibling-allowlist.json`. Varje post måste namnge konsument- och kandidattestet, ge en specifik motivering och länka en GitHub-fråga eller pull-begäran. Felaktiga poster stängs inte. Undantag kan inte undertrycka ett borttaget kandidattest eller en skillnad som lägger till `.skip`/`.todo`; påståendeförsvagning och annan maskering förblir ägd av den oberoende blockerande `check:test-masking` porten.

### Jobb: `lint`

Körs för kodändringar i tillåten PRs till `main` eller `release/**`. Block slås samman vid misslyckande.

| Skript (`npm run ...`)            | Validerar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Blockering                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Node.js versionen är inom det intervall som stöds                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `check:cycles`                    | Cirkulär import över hela `src/` + `open-sse/` (AST-baserad, tsconfig `paths` löst). Bare exit 1 när någon cykel existerar (fail-closed sedan #15281) och listar SCCs. `check:cycles:ratchet` (vad CI körs) blockerar när antalet överskrider `metrics.cycles` taket i `quality-baseline.json` — för närvarande 14, `direction: down`, så det kan bara falla (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja (spärr)                                 |
| `check:boundary`                  | `open-sse → src`-koppling: unik fil-till-fil-import från motorn till appen (`scripts/quality/measure-boundary.mjs`; kantlistan är v4 core/module-split saneringseftersläpningen). Bare = rådgivande rapport (samma som `quality:boundary`). `check:boundary:ratchet` (vad CI körs, även i `quality.yml` fast-gate-spärrslingan) blockerar när räkningen överstiger `metrics.boundaryOpenSseToSrc` taket i `quality-baseline.json` — seeded vid den uppmätta 771, `direction: down`; `--update` bara sänker den; basrelativ på PRs (`--base-ref`, se nedan)                                                                                                                                                                                                                                                                                                                                                                                            | Ja (spärr)                                 |
| `check:route-validation:t06`      | Zod scheman finns på alla rutter (nivå 6-policy)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:any-budget:t11`            | Antalet `@ts-expect-error // any` överstiger inte budget (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:provider-consistency`      | Varje leverantör i `providers.ts` har en matchande post i `providerRegistry.ts` (och vice versa, inom godkännandelistan)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:model-lifecycle`           | De tre handhållna routingtabellerna förblir överensstämmande med den incheckade livscykelöversikten (#11503): `FITNESS_TABLE` (`taskFitness.ts`) får inget pensionerat id som `REGISTRY` kan dirigera; varje `BUILT_IN_ALIASES` mål finns i `REGISTRY` och frånvarande från ögonblicksbilden med pensionerat id; varje pensionerat ID som fortfarande finns i `REGISTRY` vidarebefordras eller listas i `allowedRetiredInCatalog`; och ingen `DEFAULT_DEGRADATION_MAP` källa eller -mål tycks vara tillbakadragen i den ögonblicksbilden. Detta bevisar inte att en modell för närvarande betjänas av en live upstream. Offline — jämförs med `config/quality/model-lifecycle.json`, uppdaterad för hand med `npm run quality:refresh-model-lifecycle` (nätverk; inte kopplat till CI). `allowedRetiredInCatalog` är en burn-down ratchet: lägg till en post endast med ett spårningsproblem.                                                         | Ja                                         |
| `check:fetch-targets`             | Varje `fetch("/api/...")` i `src/` på klientsidan löser sig till en riktig `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:deps`                      | Alla `npm install` -able deps över varje `package.json` i repan är i `dependency-allowlist.json`; nya upplåsta eller slopsquattade paket flaggade                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja                                         |
| `audit:deps`                      | npm granskning av alla fem oberoende låsfiler (root, Electron, OpenCode plugins v1/v2 och provider). Höga och kritiska råd blockerar en pull-begäran som ändrar en `package.json` eller `package-lock.json` av dessa rötter, och varje icke-PR-körning (den nattliga Release-Green öppnar basröd); andra pull-förfrågningar får en varning. Granskade, utgående undantag i `config/quality/dependency-audit-exceptions.json` (delas med `check:vuln-ratchet`) kan täcka listade, icke-kritiska råd om ett dev-only-paket; se "Undantag för rådgivning om beroende" nedan. Saknade eller misslyckade granskningar är INCOMPLETE och block. Per-scope låshaschar och rapporter behålls.                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:lockfile`                  | Integritet för varje spårad `package-lock.json` (root, Electron och OpenCode-paketen) — https-registret, integritetshashar, adresser som matchar paketnamnet, inga värdöverstyrningar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:licenses`                  | SPDX licenstillståndslista för produktionsberoende                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:tracked-artifacts`         | Inga byggartefakter / committerade `node_modules` symlänkar (kör även i husky pre-commit; pre-push är avsiktligt lätt — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                         |
| `check:ai-attribution`            | Ingen AI/bot `Co-Authored-By` trailer eller AI-generation sidfot i PR commits, titel eller body — Hard Rule #16 `commit-msg` i `quality.yml` fast-gates `main` loopen för PR→ `release/**` — läser händelsens nyttolast, no-op off PRs — och ett PR-endast steg i `ci.yml` lint PR den mänskliga →; medförfattare tillåtna #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ja (i tillämpliga fall)                    |
| `check:vitest-exclusions`         | Varje Vitest uteslutning namnger ett spårningsproblem och visas i `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ja                                         |
| `check:file-size`                 | Källfiler (`.ts`/`.tsx` i `src/`, `open-sse/`, `electron/`, `bin/`) stannar inom `cap` och testfiler (`*.test.ts(x)`) inom `testCap`; filer frysta i `file-size-baseline.json` (`frozen` / `testFrozen`) får inte växa förbi sin registrerade storlek                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ja                                         |
| `check:error-helper`              | Felsvar i executors/handlers använder `buildErrorBody()` / `sanitizeErrorMessage()` (hård regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                         |
| `check:migration-numbering`       | Migreringsfilnamn: den gamla `001`–`241` serien är frusen och nya filer är `YYYYMMDDHHMMSS_<description>.sql`. Mot PR basen avvisar den en borttagen migrering, en omdöpt utan en kompatibilitetspost och en ur funktion eller redigerad vars slutliga schema inte pendlar. Körs också i husky pre-commit-kroken när commiten arrangerar en fil under `src/lib/db/migrations/` (endast namn, dubbletter och den frusna serien; jämförelsen med basen förblir i CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                         |
| `check:public-creds`              | Inga bokstavliga OAuth `client_id`/`client_secret` eller Firebase webbnycklar utanför `publicCreds.ts` (Hård regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `check:db-rules`                  | Inga råa SQL utanför `src/lib/db/` moduler; ingen fat-import från `localDb.ts` (hårda regler #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                         |
| `check:known-symbols`             | Leverantörs exekutorer, routingstrategier och översättare som är registrerade i deras leveranstabeller matchar filerna på disken — inga föräldralösa eller odeklarerade symboler                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja                                         |
| `check:route-guard-membership`    | Varje rutt som skapar en underordnad process klassificeras av `isLocalOnlyPath()` (hårda regler #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                         |
| `check:test-discovery`            | Varje `*.test.ts` / `*.spec.ts`-fil i repet samlas in av minst en testlöpare (ratchet: föräldralös lista i `test-discovery-baseline.json` kan bara krympa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:test-tla-order`            | Ingen `node:test` fil under `tests/unit` registrerar ett test, träffar en `await` på toppnivå och registrerar sedan mer (#18045; ratchet: `test-tla-order-allowlist.json` kan bara krympa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                         |
| `check:agent-skills-sync`         | Genererade artefakter för agentfärdigheter matchar deras källkatalog (ingen drift). Släppläge kontrollerar alla färdigheter; en funktion PR (`pr` läge) kontrollerar endast de färdigheter vars genererade text den redigerar — se [Genererade filer och härledda baslinjer](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja (i tillämpliga fall)                    |
| `check:provider-asset-provenance` | Leverantör logos/assets har en registrerad härkomstpost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ja                                         |
| `lint:json`                       | JSON config-filer tolkar och uppfyller repo lint-reglerna                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                         |
| `typecheck:core`                  | TypeScript-kompilering utan fel (endast rådgivande varningar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                         |
| `typecheck:noimplicit:core`       | Strikt `noImplicitAny` — framåtblickande; många redan existerande samtalsajter behöver fortfarande anteckningar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Rådgivande** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core` kurerade 27-filers godkännandelista inkluderar inte någon instrumentpanel TSX, och `next build` typkontrollerar den aldrig heller (`next.config.mjs` anger `ignoreBuildErrors: true`), så föräldralösa identifieringsregressioner där (#6625/#6909) var osynliga för CI. Skillnader mot en frusen per-file/per-TS-code räknings baslinje (`config/quality/dashboard-typecheck-baseline.json`, samma inaktuella upprätthållande mönster som `check:known-symbols`) — endast NEW fel utöver det baslinjevärde misslyckas med grinden; spärra ner med `--update` när ett redan existerande fel är åtgärdat.                                                                                                                                                                                                                                                                          | Ja                                         |
| `check:build-typecheck`           | Kontroll av helappsproduktionstyp över `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), ytan `typecheck:core` 27-filers godkännandelista och instrumentbrädans gate täcker inte. Diffs mot `config/quality/build-typecheck-baseline.json`; ett nytt eller höjt antal per (fil, kod) misslyckas, ett lägre antal ber dig att ratchet. `--update` vägrar medan körningen innehåller ett nytt eller höjt par såvida inte `--force-regressions` har passerats, och vägrar en nyligen tystad fil såvida inte `--force-nocheck` passeras, så att bredda baslinjen för att bli grön och att ge en permanent tystnad är två separata avsiktliga handlingar. En bar `--force` avvisas. Skannar också av byggomfattningen för `@ts-nocheck` mot `config/quality/ts-nocheck-baseline.json`, eftersom en fil som använder den inte rapporterar någon diagnostik alls och annars skulle vara osynlig för varje gate. | Ja                                         |

#### Två typkontrollprogram svarar olika

`typecheck:core` och `check:build-typecheck` kompilerar olika program under olika alternativ, och samma fil kan vara ren i den ena och full av fel i den andra.

`tsconfig.build.json` ställer in `"strict": false`, så `noImplicitAny` är avstängd. Kärnkonfigurationen kompilerar en kurerad 27-filers godkännandelista med strängare alternativ och följer varje posts importgraf, så filer som aldrig visas i byggprogrammet kontrolleras fortfarande där.

Konsekvensen har betydelse när man bedömer om en fil är maskinskriven:** noll diagnostik under `check:build-typecheck` betyder inte noll** . Att ta bort `@ts-nocheck` från 26 filer visade att 23 av dem var rena i byggprogrammet; 16 av dessa dök upp cirka 120 implicita fel i den strikta. Kontrollera båda innan du kallar en fil ren.

### Jobb: `quality-gate`

Körs efter `lint` (den läser luddjobbets ESLint-rapport), parallellt med enhetens skärvor och `test-coverage`: den väntar inte på täckning. Block slås samman vid misslyckande.

| Manus                        | Validerar                                                                                                                                                             | Blockering                |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Avger `quality-metrics.json` (ESLint warning/error räknas från luddjobbets rapport, OpenAPI och i18n UI-täckning; ingen täckningsrapport i det här jobbet)            | Ja (uppströms spärrhaken) |
| `quality:ratchet`            | Varje måttenhet i `quality-baseline.json` utom `coverage.*` har inte gått tillbaka (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)                 | Ja                        |
| `check:duplication`          | Kodduplicering (jscpd@4) överskrider inte baslinjen i `quality-baseline.json`                                                                                         | Ja                        |
| `check:complexity`           | Cyklomatisk komplexitet på filnivå överstiger inte taket (kärna ESLint `complexity` + `max-lines-per-function`)                                                       | Ja                        |
| `check:cognitive-complexity` | Kognitiv komplexitet ratchet (`eslint-plugin-sonarjs`) — separat ESLint pass; CI körs båda sammanslagna som det enda `check:complexity-ratchets` steget               | Ja                        |
| `check:dead-code`            | Oanvända exporter / filer ratchet (knip) går inte tillbaka mot baslinjen                                                                                              | Ja                        |
| `check:compression-budget`   | Kompression benchmark budget — per-motor token-besparingsgolv får inte gå tillbaka                                                                                    | Ja                        |
| `check:type-coverage`        | Procenttypad spärr (`type-coverage`) går inte tillbaka; subsumerar till stor del `typecheck:noimplicit:core`                                                          | Ja                        |
| `check:codeql-ratchet`       | Antalet öppna CodeQL varningar går inte tillbaka (läser via `gh api`; graciöst hoppa över utan token) — refresh kadens och manuell trigger: se "CodeQL ratchet" nedan | Ja                        |
| `check:type-scale-ratchet`   | Skala av kittyp: storlekar under 12 px och `font-bold` i `src/` går bara ner (`typeScaleSubFloorSizes`, `typeScaleFontBold`); även i pre-commit-kroken                | Ja                        |

#### Täckningsspärren går i `test-coverage`

`coverage.*` måtten för `quality-baseline.json` bedöms inte i `quality-gate`. `test-coverage`-jobbet ("Täckning") bedömer dem själv, direkt efter steget som bygger den sammanslagna rapporten (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` behåller måtten vars namn börjar med prefixet, `--except <prefix>` behåller varannan måttenhet (`scripts/quality/lib/metric-filter.mjs`). Med `--only coverage.` läser samlaren täckningssammanfattningen och inget annat: ingen ESLint walk och ingen luddartefakt, så `test-coverage` är inte beroende av `lint`.
- Körningen i `test-coverage` är strikt: den har ingen `--allow-missing`, så ett `coverage.*`-mått för baslinjen som rapporten inte innehåller misslyckas med jobbet. Ett filter som inte väljer något baslinjemått (ett stavfel i prefixet) avslutar 2 istället för att passera med noll mätvärden.
- Varje mätvärde i baslinjen bedöms av exakt ett av de två jobben; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` läser baslinjen och `ci.yml` och misslyckas när de två segmenten överlappar varandra eller utelämnar ett mått.

Varför splittringen: `quality-gate` brukade vänta på att `test-coverage` bara läste täckningssammanfattningen, vilket satte hela jobbet i slutet av den kritiska vägen CI, och dess `--allow-missing` förvandlade en frånvarande täckningsrapport till en överhoppad täckningsspärr. De deterministiska spärrarna kör nu vad som än händer med enhetens skärvor eller med täckningsjobbet. En täckningsregression misslyckas med `test-coverage`-jobbet (markera "Coverage"), inte längre "Quality Ratchet".

#### Enhetstäckning: sammanslagna per skärva

Varje `test-unit` skärva viker sin egen råa V8-täckning, och `test-coverage` viker de 16 resultaten i rapporten som avgör. På varje evenemang (en pull-begäran, en push, en omni-queue-kandidat, `merge_group`, en dispatch):

- varje skärva kör sviten med obearbetad V8-täckning, förseglar den (`prepare-v8-coverage.mjs pack`), viker den förseglade artefakten till ett partiellt aggregat (`prepare-v8-coverage.mjs merge-shard`, med erkännandet, verifieringen och veckningen `prepare` använder) och laddar upp den som `coverage-partial-<attempt>-<shard>`. Den partiella bär det förseglade råmanifestet som det veks från (`pack-manifest.json`, byte för byte). En grön skärva laddar inte upp något annat; en röd skärva laddar fortfarande upp sina råfiler som `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` väljer producenten av varje skärva med `select-v8-coverage.mjs <receipt> 16 partial` (det senaste försöket av skärvan, framgångsrikt, med sina paketerings-, sammanfognings- och uppladdningssteg gjorda: regeln som de råa artefakterna följde, enligt sin egen kvittopolicy `v8-shard-partial-provenance-v1`), laddar ner dessa 16 partier med artefakt-id, viker dem (`prepare-v8-coverage.mjs combine`) och renderar tröskeln c8 och renderar tröskeln ovan.

Det misslyckas stängt. `combine` stoppar jobbet innan c8 körs när en partiell saknas, är av ett annat försök, körning eller kandidat, har ändrats (dess packad eller rå hash), är en rå artefakt under en partiells namn, inte är en som kvittot valde, slogs samman under en annan kassarot än de andra, eller anger andra råmaterial än kan källan inmatas, av källan. `prepare` och `merge-shard` vägrar en partiell under namnet på en rå artefakt, och varje förväntad skärva måste ge instrumenterad täckning. Kontrollen mot det förseglade manifestet är deklarativt: det bevisar att partialen och manifestet som den bär överensstämmer, inte att partialen veks från dessa råfiler, så en partiell smidd och förseglad igen med ett matchande manifest passerar, som en förfalskad råartefakt passerade tidigare. `tests/unit/build/v8-shard-partials.test.mjs` och `tests/unit/build/v8-partial-selection.test.mjs` stifta avslag; `tests/unit/build/ci-coverage-per-shard.test.mjs` fäster arbetsflödet och kör dess steg från början till slut.

Mätt på de riktiga körningarna (46251359087 och 46277472990): en partiell väger 25–29 MB där skärvans råa artefakt vägde 2,6–2,8 GB. En skärva löper 40–70 s längre: `merge-shard` tar 55–90 s och den råa uppladdningen som den ersätter tog 15–26 s. Den långsammaste skärpan som uppmättes med sammanslagningen inuti tog 27,8 minuter, cirka 7 under `test-unit` gränsen på 35 (vid varje event). Merge-steget har två tak, så en hängd merge misslyckas med steget och skärvan behåller fortfarande sina råfiler: kommandot körs under `timeout --kill-after=30s 300` inuti jobbets skal, och stegets 6-minuters `timeout-minutes` stannar som löparagentens backstop. Enbart agentens tak avbröts inte när skärva 3 av kandidat b156 hängde (jobb 142010779551, avbröts vid jobbgränsen 30 minuter senare). Dess hög är 2048 MB per V8-isolat: huvudtråden och upp till 4 verifieringstrådar stannar inom löparens 16 GB, där 8192 MB vardera tillät 40 GB. Tiden kommer tillbaka i `test-coverage`: den laddar inte längre ner de råa artefakterna (126–259 s; 211 MB av partialer istället för 21,8 GB), frigör inte längre löpardisken först (52–147 s; en värdad löpare hade 87 GB lediga innan det steget körde den ) och inte längre körde zq q, vilket gjorde att Merge + + gate ta 711–764 s; `combine` tog 26–29 s.

**En förändring i siffrorna.** Per-shard-vikningen stämmer överens med den fullständiga veckningen av varje rå indata på exekveringsantalet vid varje offset av varje funktion (87 079 funktioner jämfört med den körningen, ingen med olika räkning), och så vidare uttalanden, linjer och funktioner, som var identiska. Det stämmer inte överens om hur intilliggande intervall kapslas: sammanslagningsbiblioteket sammanfogar angränsande intervall med lika antal vid varje steg, så kapslingen beror på i vilken ordning sampel möts, och c8 räknar en gren per intervall. På den körningen räknade vecket per skärva 1 360 fler täckta grenar och 1 359 fler grenar totalt: 84,86 % blev 84,93 % (+ 0,07 poäng). Det är en engångsförskjutning av metoden, inte brus: om du ändrar ordning på samma ingångar i hela vecket flyttades dess grenantal med högst 5 av 10 838 på ett urval av 159 råfiler. Täckningsspärren rör sig inte på grund av det: `coverage.branches` (baslinje 65.08, riktning uppåt) misslyckas bara vid ett fall, och `--require-tighten` är rådgivande medan `_policy.requireTighten` är `false` (hastighetsfasen). Baslinjen mäts om av releasen, aldrig genom denna förändring.

**Hur bytet beslutades.** Fram till switchen körde sammanslagningen av per-shard i skuggan vid pull-förfrågningar, bredvid hela vecket, och `scripts/ci/compare-v8-coverage-shadow.mjs` jämförde de två (artefakt `coverage-shadow-compare`, bevarad 14 dagar). Dess `acceptable` krävde också att grensummorna skulle hålla sig inom det uppmätta ordningsbruset (0,05 % av referensen), vilket kapslingsskillnaden ovan överstiger genom konstruktion, så kriteriet för switchen är `equivalent`: samma ingångar, skript, funktioner och källkartor, samma antal vid varje offset, och uttalanden, linjer och funktioner identiska. Helvikningen (`prepare`, som `select-v8-coverage.mjs` fortfarande fungerar när ingen typ nämns) och jämförelsen stannar för lokalt bruk: vik samma förseglade råa artefakter åt båda hållen och jämför.

**Känd gräns.** En partiell bär inga transformationsbevis, så `combine` kan inte projicera en skärvs layout av en källa på en annans: den vägrar partialer sammanslagna under olika kassarötter i förväg (`partial-checkout-roots-differ`). Hosted löpare checkar ut under en stig, så skärvor där skiljer sig aldrig. Lagringsvariabeln som skickar testbitarna för en pull-begäran till de självvärdade slotsen (av sedan 2026-10-28) kör dem under olika vägar: aktiverat, täckningsjobbet för varje sådan pull-begäran misslyckas med det avslaget tills partierna bär det beviset (`docs/ops/RUNNER_BOX.md`).

Ett fall är känt för att ändra exekveringsantal: ett sampel på funktionsnivå (ingen blockdetalj) som bär en räkning. V8 rapporterar funktioner utan blockdetaljer endast när de aldrig har körts, och ingen med ett antal förekom i 171 tusen verkliga funktionsprov; den inkrementella sammanslagningen skulle behålla antalet av de två första sådana proverna, så resultatet skulle bero på vilka prover som möts först.

### Jobb: `quality-extended`

Blandat jobb, utan jobbnivå `continue-on-error`: ett steg som passerar `--ratchet` misslyckas med jobbet på en uppmätt regression vs `quality-baseline.json`. Endast `check:circular-deps` och skannerinstallationssteget är rådgivande (stegnivå `continue-on-error: true`). De externa skannrarna installeras via `gh release download`; `check:secrets` självhoppar över (utgång 0) när gitleaks saknas, medan `check:vuln-ratchet`, `check:workflows` och `check:openapi-breaking` misslyckas stängd när deras mätning saknas.

| Manus                    | Validerar                                                                                                                                                                                                   | Blockering                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:circular-deps`    | Inga cirkulära beroenden (dpdm)                                                                                                                                                                             | **Rådgivande**                               |
| `check:bundle-size`      | Buntstorleken överstiger inte locket; en omätbar storlek misslyckas också                                                                                                                                   | **Blockering med --ratchet**                 |
| `check:secrets`          | Hemlig skanning (gitleaks) — hoppar över om binär saknas                                                                                                                                                    | **Blockering med --ratchet**                 |
| `check:vuln-ratchet`     | Beroendesårbarheter (osv-scanner) regresserar inte — `--ratchet` misslyckas som INCOMPLETE (utgång 2) om den inte mäts                                                                                      | **Blockering med --ratchet**                 |
| `check:workflows`        | Workflow lint (actionlint + zizmor); missing/broken skannrar, ogiltiga rapporter eller saknad ratchet-baslinje misslyckas som INCOMPLETE. Giltiga resultat följer den valda strict/advisory/ratchet policyn | Utförande krävs; zizmor spärrblockering i CI |
| `check:openapi-breaking` | Offentligt API kontrakt mot pinnade händelseförpliktelser (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); nödvändig mätning misslyckas stängd                       | **Blockering med --ratchet**                 |

#### Hemlig skanningstäckning och Git-historik

`check:secrets` skannar den avgränsade kataloglistan (`SECRET_SCAN_DIRS`) plus, i en temporär katalog, de spårade filerna i arkivets rot. Listan inkluderar `tests/` och `docs/`. Den tillfälliga rotkatalogen håller `node_modules/` och varannan katalog borta från promenaden, så porten förblir inom jobbets tidsbudget. Ett regressionstest misslyckas när en av dessa platser tas bort från skanningen. Kända falska värden i testfixturer och dokumentationsexempel är godkända individuellt i `.gitleaks.toml`, var och en med sin orsak; ett nytt värde räknas fortfarande som ett fynd.

Den fullständiga Git-historien är** inte** skannas enligt ett schema. CI-arbetsträdsavsökningen täcker varje spårad plats ovan och `--staged`-skanningen före commit täcker varje commits iscensatta filer, men ingen av dem gör anspråk på historisk täckning. En återkommande `gitleaks git` historievandring skulle skanna om varje historisk blob på varje löpning, skulle behöva sin egen baslinje för testfixturer vars vägar har förändrats sedan de begicks, och växer obundet när historien växer; att löpande kostnad inte accepterades för denna port. Om en läcka misstänks i historien, kör `gitleaks git` lokalt mot det berörda området och rotera autentiseringsuppgifterna.

### Jobb: `docs-sync-strict`

Körs för dokument eller kodändringar i admitted PRs till `main` eller `release/**`. Block slås samman vid misslyckande. `docs-gates` jobbet i `quality.yml` kör också `check:docs-all` för dessa ändringar.

| Manus                          | Validerar                                                                                                                                             | Blockering                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check:docs-all`               | Meta-gate som kör de 6 undergrindarna nedan sekventiellt                                                                                              | Ja                           |
| ↳ `check:docs-sync`            | CHANGELOG och OpenAPI version konsistens, strikt `llm.txt` speglar när PR redigerar roten, och full spegelkontroll i release läge                     | Ja                           |
| ↳ `check:docs-counts`          | Räknar i prosa (antal försörjare, migrationsräkning, etc.). Två lägen: `pr` på funktion PRs, `release` någon annanstans — se "Härledda värden" nedan  | Ja                           |
| ↳ `check:env-doc-sync`         | Varje env var i `.env.example` dokumenteras i en dokumenttabell och vice versa                                                                        | Ja                           |
| ↳ `check:deprecated-versions`  | Flaggar versioner som uttryckligen tillskrivs OmniRoute (3.6.x och tidigare). Ignorerar datum.                                                        | Bara med `--strict`          |
| ↳ `check:doc-links`            | Interna markdown-länkar i dokument löser sig till riktiga filer (`[text]`/`(path)`-form)                                                              | Ja                           |
| ↳ `check:fabricated-docs`      | Rutter, env vars, CLI-kommandon, hook-namn och filsökvägar som citeras i dokument finns i kodbasen. Hård grind via `--strict`; soft-fail utan flagga. | Ja (via `--strict` i CI)     |
| `check:cli-i18n`               | CLI `t()` nycklar finns i `bin/cli/locales/en.json` (båda lägena); pt-BR / zh-CN / zh-TW paritet med `en.json` endast i frigöringsläge                | Ja                           |
| `check:openapi-coverage`       | OpenAPI spec täcker åtminstone ett spärrat golv av riktiga rutter                                                                                     | Ja                           |
| `check:openapi-security-tiers` | Säkerhetsnivåkommentarer i `openapi.yaml` överensstämmer med `routeGuard.ts` klassificeringar                                                         | **Blockering (en riktning)** |
| `check:openapi-routes`         | Varje väg i `openapi.yaml` löser sig till en riktig `route.ts` (anti-hallucination)                                                                   | Ja                           |
| `check:docs-symbols`           | Varje `/api/...`-referens i `docs/**/*.md` löser sig till en riktig `route.ts` (anti-hallucination)                                                   | Ja                           |
| `i18n translation drift`       | `docs/i18n/**` speglar vs `.i18n-state.json` — rådgivande på PRs (speglar uppdateras av översättningsvågen), strikt på push och nattlig               | **Rådgivande** på PRs        |

#### Översättningsspeglar är härledda filer (PR-läge vs release-läge)

Översättningsvågen (`docs/i18n-*` / `chore/i18n-*`, inklusive den schemalagda `i18n-mirror-refresh.yml`) och utgåvan refresh skriver om översatta speglar och `.i18n-state.json`. Funktionen PRs som ändrar roten `llm.txt` begår också dess mekaniska kopior. Spegelgrindarna löser sitt läge genom `scripts/check/lib/gateMode.mjs` i denna ordning, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, sedan Actions-händelsen. Local körs som standard till `release`.

- `check:docs-sync` kör varje kontroll i releaseläge. PR läget kontrollerar package.json/OpenAPI-versioner, CHANGELOG rotrubriker och ersatta dokument. En huvudgren som deklarerats som en översättningsskribent i `config/quality/derived-paths/*.json` kör båda spegelkontrollerna strikt. En PR som redigerar `llm.txt` eller dess kopior kör den strikta `llm.txt` kontrollen, och en PR som redigerar översatta CHANGELOG speglar kör den strikta CHANGELOG kontrollen. Båda docs-jobben använder den första överordnade för Actions PR merge-commit som diff-bas. När en PR ändrar roten `llm.txt`, kör `node scripts/i18n/sync-llm-mirrors.mjs` och commit dess utdata med rotändringen. För andra PRs tolererar konsistenskontrollen ärvd `llm.txt` drift när varje spegel existerar, behåller sin `---` separator och bär antingen rotkroppen eller kroppen som de flesta speglar delar.
- `check:pr-derived-paths` tillåter dessa mekaniska kopior tillsammans med en rot `llm.txt`-ändring när de bekräftade kopiorna matchar kopiatorns utdata från basversionerna, inklusive deras lokala rubriker. Andra översättningar följer de befintliga härledda familjereglerna.
- Pre-commit-kroken körs `check-docs-sync.mjs --mode=pr` eftersom en vanlig lokal körning som standard går till release-läge, där en gammal spegel som ärvts från basen skulle blockera varje efterföljande commit tills översättningsvågen körs. Samma regel gäller för alla lägesmedvetna grindar som körs av en Husky-hook, där hooken passerar `--mode=pr` och release-mode-körningar som ger den strikta domen.
- Enhetstest av spegelinnehåll (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — release-läge hävdar varje lokalitet. PR läget hävdar endast speglarna som är aktuella med den engelska källan enligt `.i18n-state.json` (helfils-hash, eller den inspelade sektionshashen för sektionen teststiften) och hoppar över de inaktuella med en anledning. `target_hash` härkomstkontroller körs för varje språk i båda lägena. Färskhet är per `##` plus en mellanslagssektion, enheten `run-translation.mjs` hash; en lång sektion (gateinventeringen av den här filen är ungefär hälften av den) betyder att varje redigering i den lämnar dessa speglar inaktuella, och deras PR-mode-påståenden hoppar över till nästa våg. Ett ankare som den engelska källan inte längre innehåller faller tillbaka till helfilsjämförelsen.
- `i18n translation drift` — rådgivande om PRs, strikt på push, nattlig och release cut, så en gammal spegel kan inte skickas i en release.

`scripts/i18n/sync-llm-mirrors.mjs` (även exporterad som `syncLlmMirrors()`, med `--dry-run`) skriver om `llm.txt` speglarna i PR som ändrar deras källa. Utgivningsuppdateringen, översättningsvågen och den schemalagda `i18n-mirror-refresh.yml` kör den också. Den schemalagda uppdateringen upptäcker ärvd drift med en torrkörning och synkroniserar kopior före `check:docs-all`.

De tolv README SVGs under `docs/diagrams/` genereras (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenererar dem alla). Var och en har ett byte-jämföra enhetstest (`tests/unit/docs/readme-*-svg.test.ts`, jobb `test-unit`) som misslyckas när den committerade filen är inaktuell i releaseläge; i en PR, bedömer `check:generated-artifacts` en SVG PR-redigeringarna och basens drift lämnas till releaseuppdateringen (se [Genererade filer och härledda baslinjer](#generated-files-and-derived-baselines-written-at-release) ) — och `check:docs-counts` läser kanoniska tal från sina `<text>` noder — vilket är anledningen till att kontursteget håller varje konturerad sträng i filen som osynlig `<text>`. Kontrollen av SVG kanoniska nummer läser filerna listade i `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` och `tier-flow-light.svg`; påståendena gratis-för evigt, kataloginträde, återkommande pool och poängfaktorer läser också `promise-pillars.svg`, `free-tier-budget.svg` och `strategies-grid.svg`. Antalet dessa generatorer drar (provider totalt, MCP verktyg, routingstrategier, gratis-för evigt-leverantörer, …) kommer från faktaöversikten `docs/reference/derived-facts.json` till `scripts/docs/readmeFacts.mjs`, inte från bokstavliga ord, så att regenerera ett diagram på vilken gren som helst reproducerar den engagerade filen. `free-tier-budget.svg` drar sina rader från samma ögonblicksbild (`code.freeTierBudget`, katalogsammanfattningen som faktaproben registrerar), så en ändring till `FREE_MODEL_BUDGETS` når kortet vid nästa uppdatering istället för att bli rött CI.

### Härledda värden: grindlägena `pr` och `release`

En funktion PR skriver aldrig ett värde som beror på tillståndet för dess bas: leverantör, migration, MCP-verktyg och strategiräkningar, README SVG talen, faktaöversikten. Ett steg räknar om alla, `npm run release:refresh-derived`, som körs av releasen och av den nattliga härledda uppdateringen PR. Så** mellan utgåvorna ligger basen bakom livekoden genom design** , och en grind eller test som jämförde trädet med livekoden skulle vara rött på varje PR efter att ett syskon lagt till en leverantör. Grindarna som bedömer härledda värden körs därför i ett av två lägen, lösta av `scripts/check/lib/gateMode.mjs` (första matchen vinner):

1. `--mode=pr|release` på kommandoraden;
2. miljövariabeln `OMNIROUTE_GATE_MODE` (`pr` eller `release`);
3. automatisk, från händelsen GitHub Actions: en `pull_request` vars huvud inte är `release/v*`, en `merge_group`, eller en push till `omni-queue/**` → `pr`; allt annat (push, schema, sändning, releasen PR `release/v* → main`, vilken lokal körning som helst) → `release`.

Vad `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) misslyckas med i varje läge:

| Läge      | Misslyckas                                                                                                                                                                                                                                                                                                                                                                                                                      | Behöver levande fakta |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Varje kontroll, strikt jämställdhet mot fakta som samlats in från trädet (det beteende grinden alltid hade): en inaktuell räkning, version, täckningsgolv eller SVG nummer är en STRICT drift                                                                                                                                                                                                                                   | Ja                    |
| `pr`      | Endast vad ändringen gjorde, skilde sig mot PR basen med samma anspråksextraktorer: (1) ett hanterat värde som inte fanns i basen för den checken och filen ("PR edited a managed number — restore the line to the base text"); (2) ett obligatoriskt krav som basen bar och huvudet förlorat. Innehållsinvarianter som inte behöver några fakta körs som i releaseläge; kontroller som endast frisläpps listas och hoppas över | Inga                  |

Agent-instruktionsfilerna bär** inga** härledd räkning alls: `AGENTS.md`, `llm.txt` (och dess `docs/i18n/*/llm.txt` kopior), bs `AGENTS.md` gaffeln, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` och varje `skills/*/SKILL.md` pekar på källan (till exempel `ROUTING_STRATEGY_VALUES` i `src/shared/constants/routingStrategies.ts`) och till `npm run facts` istället. Den invarianta "Inga härledda räkningar (agent-instruktionsfil ...)" misslyckas med en räkning där (leverantörer, migrationer, MCP verktyg och scopes, routingstrategier, poängfaktorer, lägespaket) i båda lägena, så releaseuppdateringen behöver aldrig skriva om en instruktionsfil.

I `pr` läget kan skrivargrenarna redigera hanterade värden: `chore/derived-*` (den nattliga uppdateringen PR), `release/v*` och översättningsvågorna `docs/i18n-*` och `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Köpartier (`merge_group`, Mergify drafts, `omni-queue/**`) bedöms inte igen: de summerar PRs grinden som redan bedömts en efter en.

Utgångskoder: `0` clean · `1` STRICT drift (eller mjuk drift med `--strict`) eller en överträdelse av hanterat värde · `2` infrastruktur — kodfakta kunde inte samlas in (tsx-sonden misslyckades eller tog timeout; timeouten är `OMNIROUTE_FACTS_TIMEOUT_MS`, standard 600000 PR CI diff. En utgång 2 är aldrig en dokumentationsavvikelse: kör om jobbet eller fixa miljön.

Där varje läge körs:

| Där                                                                                                        | Läge                                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funktion PR — `ci.yml` jobb `docs-sync-strict`, `quality.yml` steg "Docs noggrannhet"                      | `pr` (automatisk); jobbet skickar basen som `BASE_SHA` och checkar ut med `fetch-depth: 2`                                                                                             |
| `merge_group`, `omni-queue/**` kandidater, sammanslagningstågets fullständiga portlista                    | `pr`                                                                                                                                                                                   |
| Släpp PR (`release/v* → main`), push, schemalagda och manuella körningar                                   | `release`                                                                                                                                                                              |
| Release-Grön (`scripts/quality/validate-release-green.mjs`)                                                | HARD objekt körs med `OMNIROUTE_GATE_MODE=pr` ("bröt basen?"); DRIFT objektet `derived-refresh` kör `npm run release:refresh-derived -- --check` (strikt vy, öppnar aldrig en bas-röd) |
| Släpp (`/generate-release` faser 0a och 1; färdighetskabeln är en separat ägargodkänd förändring)          | `npm run release:refresh-derived` skriver de härledda filerna; releasen PR egna kontroller körs sedan i `release` läge                                                                 |
| `nightly-derived-refresh.yml` (dagligen, högsta `release/vX.Y.Z`, hoppade över under frisättningsfrysning) | `npm run release:refresh-derived -- --profile=nightly`; på en diff håller den ONE PR öppen från `chore/derived-refresh`; smälter aldrig samman                                         |

Kommandona bakom:

- `npm run facts` skriver ut alla härledda tal som JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` skriver ut ett värde, `--snapshot` läser den överlämnade ögonblicksbilden istället för det levande trädet. Avsluta 2 när fakta inte kan samlas in.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) beräknar om de härledda filerna i en omgång, i denna ordning (steg-id för `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (ögonblicksbilden), `docker-pulls`, `numbers` (räkneportens omskrivningsplan tillämpas på dokumenten, sedan bärs till deras `docs/i18n/` speglar), `readme-diagrams`(genererade den `skills` `SKILL.md`), tree ships `syncE2eTimings`), `e2e-timings` (beskär nycklar `ui-keys` `en.json` och, med `--rewritten-since=<ref>` — standard `origin/main` — återköer engelska värden omskrivna sedan den senaste utgåvan; värdena översätts i samma körning av backend som konfigurerats i miljön eller i `.env` (`OMNIROUTE_TRANSLATION_*`, endast dessa nycklar läses) eller med Google `__MISSING__` markören läses aldrig ut en backend-motor. profilen misslyckas, nightly hoppar över nycklarna och `--allow-untranslated` skriver dem med avsikt), `llm-mirrors` och `verify-generated` (efter en skrivning måste `check:generated-artifacts` och `check:agent-skills-sync` i release-läge passera; hoppade över i `--check` och när `--only` utelämnar det; ett misslyckande är utgång 2). `changelog` steget är opt-in (`--with-changelog`, endast releaseprofil). `--profile=nightly` rör aldrig ett versionsanspråk. Med `-- --check` skriver den ingenting och avslutar 1 när någon fil skulle ändras eller ett hanterat värde behöver en manuell redigering (visar båda); utgång 2 vid ett infrastrukturfel. `--json` skriver ut resultatet som JSON. `docker-pulls` steget summerar pull-räkningarna för `diegosouzapw/omniroute` och `cheaperinference/omniroute` på Docker Hub och skriver det formaterade märket till `docs/badges/docker-pulls.json`. Steget hoppas över i `--check`, och uppdateringen fortsätter med alla befintliga märkesfiler intakta om en Docker Hub-begäran misslyckas.
- `docs/reference/derived-facts.json` är ögonblicksbilden av fakta den senaste uppdateringen använde. Bara uppdateringen skriver det. README SVG generatorerna läser det, och PR-tidsenhetstester jämför de engagerade dokumenten och genererade filerna med den — aldrig med livekoden. Svitens singellivsjämförelse är "releaseuppdateringen stänger cykeln" i `tests/unit/check-docs-counts-sync.test.ts`: med livefakta, uppdateringens omskrivningsplan tillämpad i minnet lämnar ingen STRICT drift som den inte rapporterar, och omplanering förändrar ingenting.

För att reproducera lokalt (en lokal körning är som standard `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Utan en lösbar bas (ingen `BASE_SHA`/`BASE_REF`, ingen lokal `origin/release/v<version>`) skriver en lokal `pr` körning ut en varning och hoppar över skillnaden istället för att misslyckas.

### Jobb: `i18n-ui-coverage`

| Manus                             | Validerar                                                                                                                                                                                               | Blockering            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n-nyckeltäckningen är ≥ 65 %                                                                                                                                                                      | Ja (båda lägena)      |
| `check:ui-icu`                    | Varje meddelande i varje UI-katalog kompileras med `IntlMessageFormat`                                                                                                                                  | Ja (båda lägena)      |
| `check-ui-value-drift` (inline)   | En omskriven engelska** värde** lämnar ingen inaktuell översättning efter sig                                                                                                                           | Ja (endast släppläge) |
| `check-new-key-coverage` (inline) | A** ny** Engelsk nyckel översätts i varje språk — en `__MISSING__:`-markör avvisas                                                                                                                      | Ja (endast släppläge) |
| `check-key-completeness` (inline) | Varje UI katalog (och, med `--catalog=cli`, varje CLI-katalog) har exakt nyckeluppsättningen av sin `en.json`; i `pr` läge ändrade varje katalog PR mot sig själv vid sammanslagningsbasen              | Ja (båda lägena)      |
| `check-translation-ratio`         | Verkligt översättningsförhållande per språk (identiskt med engelska / platshållare / saknade blad utanför godkännandelistan) får inte överstiga `config/quality/i18n-translation-baseline.json` + slack | Ja (endast släppläge) |

Behöver `fetch-depth: 0` — värdedriftsgrinden diffar `en.json` mot sammanslagningsbasen.

**Två lägen (sedan 2026-11-13).** En funktion PR lägger till eller skriver om nycklar i `en.json` (och `bin/cli/locales/en.json`) och berör ingen annan lokal; `check:pr-derived-paths` (jobb `pr-test-policy`, familj `config/quality/derived-paths/translation.json`) misslyckas med en funktion PR som gör det. De andra språkinställningarna slutförs en gång per release av `release:refresh-derived`, som anropar `syncUiKeys()` i `scripts/i18n/sync-ui-keys.mjs` (lägg till saknade nycklar, beskära borttagna, markera översättningar av omskriven engelska med `rewrittenSinceRef`, translate), eller av en översättningsvåg. Grindarna läser läget från `scripts/check/lib/gateMode.mjs`: i `pr` läge (funktion PRs, `merge_group`, `omni-queue/**`) skrivs utsläppslägesgrindarna ovanför `SKIP reason=pr-mode` och avslutar 0; i `release` läget (släppen PR, pushar till `main`, `workflow_dispatch`, lokala körningar) är de strikta som tidigare, och på releasen PR får de diff-medvetna `BASE_REF=origin/main`, så de bedömer varje tangent som cykeln lagt till eller skrivit om. Förhandsgranska feature-PR-domen lokalt med `--mode=pr`.

En PR som fortfarande ändrar lokala kataloger i `pr` läge (en översättningsvåg, uppdateringen av releasen, en endast översättningsfix) hoppas inte över: `check-key-completeness` bedömer varje katalog som den ändrade mot samma katalog vid sammanslagningsbasen (`scripts/i18n/lib/touched-catalogs.mjs`) och misslyckas på en nyckel som katalogen förlorade, en nyckel `en.json` saknar, en riktig översättning förvandlas till ett värde för `__MISSING__:` - placeholders/tags eller en engelsk sträng som PR inte rörde. En ny katalog i PR måste innehålla hela `en.json` nyckeluppsättningen. Det täcker, för katalogerna en PR beröring, vad förhållandet och CLI-paritetsgrindarna skulle se.

Plats-paritetsenhetstesten (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) följer samma lägen genom `tests/_helpers/localeParityMode.ts`: i `pr`-läge hoppar de över nyckelparitetspåståenden och lämnar till releasen uppdatering av platshållarpariteten för nycklar vars engelska ändrades sedan sammanslagningsbasen (varje tangent när enhetstestjobbet inte kan läsa den). Den hjälparen är** endast** sanktionerat läge-villkorligt hoppa över: `check:test-masking` räknar `.skip(` och `{ skip: true }` men inte den beräknade `{ skip: "<reason>" }` den returnerar, så `tests/unit/locale-parity-mode.test.ts` fäster listan med tester som får använda den — att lägga till en är en granskad redigering till den listan.

#### `check-ui-value-drift` — inaktuell översättningsport

Fångar den ena i18n-regression som de andra grindarna strukturellt inte kan se: ett engelskt värde skrivs om och översättningarna som härrör från den _föregående_ engelskan stannar kvar, så icke-engelska användare fortsätter att läsa säkert formulerad, nu fel kopia.

Detta skickades på riktigt. `oauthModal.googleOAuthWarning` skrevs om när Antigravity-inloggningshjälpen landade (#5203);** 39 av 43 platser** höll text som säger åt operatörerna att "kopiera hela URL och klistra in den nedan" — ett flöde som inte kan slutföras för den leverantören. Det gick obemärkt förrän #8463 eftersom:

- `sync-ui-keys` återfyller bara nycklar som är** frånvarande** , aldrig sådana som är det** unken** ;
- `check-ui-keys-coverage` räknar nyckeln _närvaro_, så en inaktuell översättning räknas som täckt;
- `check-translation-drift` spårar `docs/i18n/<locale>/**.md`-dokumentationen speglar — den läser aldrig `src/i18n/messages/*.json`. Den körs i jobb `docs-sync-strict`: rådgivande om PRs, strikt på push och nattlig; översättningsvågen uppdaterar speglarna, inte funktionen PR.

**Diff-medveten, inte baseline-backad.** Den jämför `en.json` vid sammanslagningsbasen med arbetsträdet; för varje nyckel vars engelska värde ändras, är alla språk som fortfarande har en orörd översättning inaktuella. Detta medvetet** fryser redan existerande skuld** — a diff kan inte avslöja vilken gammal engelska en mångårig översättning kom från, så porten bedömer bara vad den aktuella förändringen berör. Alternativet (en per nyckel-hash-baslinje) skulle kosta en ~ 600 KB-genererad fil, 3 × den största befintliga baslinjen, churning på varje i18n PR.

Två sätt att tillfredsställa det:

1. uppdatera de berörda översättningarna, eller
2. ställ in dem på `__MISSING__:<new english>` — körtiden serverar sedan den korrigerade engelskan (`src/i18n/request.ts::deepMergeFallback`, #7258) och nyckelköerna för översättning.

Om strängen är** menande** ändrat, föredrar** byter namn på nyckeln** : en ny nyckel kan inte ärva en inaktuell översättning. Det är mönstret #8463 använde.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Avslutar 0 med `SKIP reason=base-unresolved` när baskatalogen inte kan läsas (grund klon utan basreferens), speglar `check-openapi-breaking`. Endast releaseläge: en funktion PR skriver om engelskan och stannar där; releaseuppdateringen markerar översättningarna den lämnade efter sig (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Jobb: `i18n`

Fullständig i18n-valideringsmatris (ett jobb per plats). Hela jobbet är rådgivande.

| Manus                           | Validerar                             | Blockering                                                |
| ------------------------------- | ------------------------------------- | --------------------------------------------------------- |
| `validate_translation.py quick` | Översättningsfullständighet per plats | **Rådgivande** (`continue-on-error: true` på hela jobbet) |

### Jobb: `pr-test-policy`

Körs endast på pull-förfrågningar.

| Manus                  | Validerar                                                                                                                            | Blockering |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `check:pr-test-policy` | PRs som ändrar produktionskod i `src/`, `open-sse/`, `electron/` eller `bin/` måste inkludera eller uppdatera tester (Hård regel #8) | Ja         |
| `check:test-masking`   | Ändrade testfiler minskar inte antalet nettoansökningar eller lägger till `assert.ok(true)` tautologier                              | Ja         |
| `check:pr-evidence`    | PR body citerar test/VPS bevis för förändringen (mekaniserar Hard Rule #18 genom att greppa PR prose — fragile, se Backlog)          | Ja         |

### Jobb: `test-vitest`

Springer efter `build`. Block slås samman vid misslyckande.

| Svit             | Validerar                                    | Blockering                                                                                                                             |
| ---------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Ja                                                                                                                                     |
| `test:vitest:ui` | UI komponent testar — vitest runner          | **Blockering** — redan existerande misslyckanden exkluderas uttryckligen i `vitest.config.ts`; nya misslyckanden misslyckas med jobbet |

### Jobb: `test-doc-pinned`

Körs på en pull-begäran utan kod som ändrar dokument eller meddelandekataloger (`code != 'true'` och `docs == 'true'` eller `i18n == 'true'`). Block sammanfogas vid misslyckande (tillträdesvillkor `pr-without-code`, som speglar jobbets `if`).

En sådan PR hoppar över enhets-, Vitest och integrationsjobben, men vissa test läser ett dokument eller en katalog som en fil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Fram till 2026-11-28 körde de bara i omni-queue batch, där en docs PR som bröt en gjorde hela batchen röd.

| Manus                                         | gör det                                                                                                                                |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listar spårade testfiler som namnger ett ändrat dokument eller katalog, eller en katalog som innehåller det                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Kör den listan med kommandona `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` och `test:vitest:ui`, läs från `package.json` |

De ändrade filerna läses från pull-begäran's merge commit, första förälder mot merge (`git diff --name-only --no-renames HEAD^1 HEAD`): vad PR ändrar ovanpå basspetsen, med båda sökvägarna för ett bytenamn. Jobbet namnger ingen händelse SHA och hämtar ingenting, och det misslyckas om utcheckningen inte är en tvåförälders sammanslagning.

Ett test namnger en fil med en sökväg, genom en import (relativ eller genom `@/` och `@omniroute/open-sse/`-aliasen), eller med en mall med interpolation, vars statiska katalog räknas (`docs/i18n/${locale}/...` namn `docs/i18n`). En nivå av hjälpare följs: en icke-testmodul under `tests/` eller `scripts/` som namnger den ändrade filen pinnar varje test som importerar den eller namnger dess sökväg. Valet är fel på sidan av att köra ett test. En fil som ingen svit av det här jobbet samlar in (en e2e-specifikation, ett test av ett underpaket) listas i jobbsammanfattningen och körs inte.

Ett tomt urval avslutar jobbet före någon installation. Med kod i skillnaden hoppar jobbet över: enheten, Vitest och integrationsjobb kör varje test.

Vad urvalet fortfarande inte kan se, och så fortfarande körs bara i batchen:

- ett dokument som nås via två eller flera hjälpmoduler (en hjälpare till en hjälpare);
- ett dokument som läses av ett skript som testet skapar utan att namnge skriptets sökväg som en bokstavlig, eller av en modul under `src/` eller `open-sse/` som testet importerar.

### Nattliga arbetsflöden (schemalagda, rådgivande)

Dessa körs på ett cron-schema (och `workflow_dispatch`), aldrig på PRs. Alla är rådgivande.

| Arbetsflöde            | Validerar                                                                                                                                     | Blockering     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | snabbkontroll av egenskapstester med ett slumpmässigt seed + högt antal körningar                                                             | **Rådgivande** |
| `nightly-resilience`   | heap-growth gate, kaos fel-injektion, k6 load/soak                                                                                            | **Rådgivande** |
| `nightly-llm-security` | promptfoo injektionsskydd (blockläge) + garak-sonder (hoppade över utan en leverantörshemlighet)                                              | **Rådgivande** |
| `nightly-schemathesis` | OpenAPI contract fuzzing (schemathesis) mot en live OmniRoute med `docs/openapi.yaml` — ytor spec överträdelser / ohanterade 500s (Fas 8 B.4) | **Rådgivande** |
| `nightly-mutation`     | Stryker mutationstestresultat över den snabba enhetsfilen — överlevande mutanter ytsvaga hävdar                                               | **Rådgivande** |
| `nightly-compat`       | Nodmotorkompatibilitetsmatris över de stödda `engines.node` intervallen                                                                       | **Rådgivande** |

Release-Green (`nightly-release-green.yml`) kör också `check:fresh-install-natives` i sina schemalagda svep, aldrig på en push. Det löser våra deklarerade beroenden på det sätt som `npm install -g omniroute` gör, utan vår låsfil eller `overrides`, och laddar ner inget paket. Ett inbyggt paket som löser sig till flera versioner är HARD. Ett inbyggt paket nyare än `package-lock.json` listas bara. När npm inte löser sig rapporteras objektet som DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` behåller `ci.yml`, `preview-artifact.yml`, Release-Green och `preflight-build.sh` på paketet som `npm-publish.yml` skickar: samma skript som ändrar dess innehåll, i samma ordning, och samma startalternativ. `check:pack-boot` genererar CLI kommandona för sitt eget paket och återställer sedan de committerade filerna.

Prestandabaslinjer (hög, TTFB, byggtid) registreras, inte gated: se [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

### `check-key-completeness` — nyckeluppsättning paritetsgrind

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, jobb `i18n-ui-coverage`). Jämför bladnyckeluppsättningen för varje `src/i18n/messages/<locale>.json` med `en.json` och misslyckas på något frånvarande eller extra blad, oavsett när nyckeln lades till. `__MISSING__:` platshållare räknas som närvarande (deras innehåll är förhållandesportens sak). Det är det absoluta komplementet till de två diff-based/percentage grindarna: `check-ui-keys-coverage` upprätthåller en 80 % våning per lokal (43 frånvarande nycklar av ~ 13 000 läser fortfarande 99,7 %) och `check-new-key-coverage` bedömer endast nycklarna som en PR lägger till i `en.json`. En lokal batch genereras från `en.json` för dagen då dess gren klipps och översätts i dagar medan basen fortsätter att lägga till nycklar; batchen PR lägger ingen nyckel själv, så båda syskonen förblev tysta när batch 1 (#13044) fick 43 nycklar kort på nio lokaler och batch 2 (#13660) 10 nycklar kort i åtta (2026-09-15). Fixa en röd med `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ett `extra` blad betyder att källan tappade det — `sync-ui-keys` tappar det (`--prune-extra`, standard). `--warn` rapporterar utan att misslyckas. `--catalog=cli` kör samma jämförelse över `bin/cli/locales` (`npm run i18n:check-keys:cli`); båda stegen lever i jobb `i18n-ui-coverage`. Den absoluta kontrollen är endast releaseläge: en funktion PR ser `SKIP reason=pr-mode` och fixen körs i releaseuppdateringen eller en översättningsvåg, aldrig i en funktion PR; en PR som ändrar lokala kataloger har var och en av dem bedömd mot sammanslagningsbasen istället (se "Två lägen" under jobb `i18n-ui-coverage`).

### `check-new-key-coverage` — ny nyckel i18n gate

Syskon till `check-ui-value-drift`. Att man fångar ett engelskt värde som var** omskriven** medan dess översättningar lämnades kvar; den här fångar en engelsk nyckel som var** lagt till** medan vissa platser aldrig fick det.

`check-ui-keys-coverage` kan inte se den här klassen: den tillämpar ett procentuellt golv per lokalitet, och elva frånvarande nycklar av ~ 13 000 lämnar täckning på 99,9 %. En procentandel per språk kan inte uttrycka "den här funktionen skickas oöversatt" — en hel funktion kan landa i en ny lokal utan text och aldrig flytta numret.

Incidenten den kodar för: Fas 3 av Orchestration Canvas översatte sina elva nycklar över de 42 lokaler som fanns vid den tiden. Timmar senare tog den EU-språkiga batchen (#13044) repan till 51 platser, och de nio nykomlingarna (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) fick dem aldrig. `deepMergeFallback` ersätter engelska för en frånvarande nyckel, så felläget var oöversatt UI snarare än tomt UI — real, och tyst genom konstruktion.

Som sitt syskon det är** diff-medveten** , jämför engelska vid sammanslagningsbasen med arbetsträdet, så redan existerande luckor förblir frusna och porten behövde ingen migrering för att slås på.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** It used to be the documented deferral — the runtime falls back to correct English — until eight feature PRs on 2026-09-16 added 61 keys and stamped the marker into all 65 locales instead of translating: this gate accepted every one, nothing blocked the PRs, and the blocking real-translation ratio gate then failed on the release tip for everybody (pt-BR 3.2 % > 2.5 % + 0.5). A marker is now judged as an absent translation. Release mode only since 2026-11-13: a feature PR sees `SKIP reason=pr-mode`, and on the release PR (`BASE_REF=origin/main`) the gate judges every key the cycle added. Fix a red in the release refresh or a translation wave with `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, or all locales in parallel with `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, refuses to start without the `OMNIROUTE_TRANSLATION_*` env). A key that must stay English (a pinned product/engine/flag name) belongs in `scripts/i18n/untranslatable-keys.json`, never behind a marker. `vi` bans markers outright (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkerad-test grind

En fil i `vitest.config.ts` `exclude` lista är ett test som inte körs, och det ser ut som täckning för den som läser trädet. Sextiotvå filer samlades bakom kommentaren `// #8618 — pre-existing failure; remove this exclusion when fixed`. Utgåva #8618 stängdes 2026-08-11 medan listan den spårade växte från 45 poster till 62, var och en av de nya ärvde en kommentar som pekade på en död fråga. När listan slutligen mättes fil för fil (#13204),** 51 av de 62 gick mot det aktuella trädet utan någon källaändring** .

Gaten kräver varje uteslutning som löser sig till en riktig fil för att (a) namnge ett spårningsproblem och (b) visas i `config/quality/vitest-exclusions.json` med dess uppmätta status, så att lägga till en är en granskningsbar skillnad i en dedikerad fil snarare än en rad till i en 60-ingångars array. Den kör inte medvetet om de uteslutna testerna — som kostar ~ 10 minuter och hör hemma i ett periodiskt jobb; inventeringen registrerar när var och en senast mättes.
