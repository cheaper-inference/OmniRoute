# Quality Gates Reference (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Tento dokument je autoritativním zdrojem informací o všech kontrolních branách kvality CI v OmniRoute.
Popisuje každou bránu, co ověřuje, ve které úloze CI se spouští, zda používá
referenční hodnotu s ráčnovým mechanismem, nebo zásadu úspěch/neúspěch, a zda sestavení blokuje, nebo má pouze informativní charakter.

Stručné shrnutí a zásady seznamu povolených výjimek naleznete v části „Quality Gates & Ratchets“
v souboru `AGENTS.md`. Kritické posouzení, klasifikaci vyspělosti a plán replikace
stejného systému nezávislý na konkrétních nástrojích naleznete v dokumentu
[Průvodce kontrolními branami kvality](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventář bran a profily spuštění

### Přijetí kandidáta

Workflowy CI a Quality Gates vydávají každý stabilní verdikt: `Gate / CI` a
`Gate / Quality`. Jejich verzovaná zásada přijetí uvádí každou nadřazenou úlohu jako
povinnou nebo poradní. Použitelná povinná úloha musí uspět: chybějící,
zrušené, přeskočené, čekající a neznámé výsledky nemohou potvrdit PASS. Platná
klasifikace pouze dokumentačních nebo pouze katalogových změn může způsobit, že se
kódová větev nepoužije; PR bez kódu pak místo toho vyžaduje úlohu
`test-doc-pinned` (podmínka `pr-without-code`); draft PR není přijatým kandidátem.
Štítek `hotfix` nepromíjí chybějící důkazy.

Oba workflowy pokrývají PR do větví main/release, push do `main`, ruční spuštění
a události merge-group. Push, dispatch a merge-group spouštějí úplný výběr.
Push do `release/**` je nespouští (2026-10-18): každá změna již prošla maticí ve
svém PR a sloučená kombinace je úkolem Release-Green (`docs/ops/RUNNER_BOX.md` → Hostovaná
větev). Forky a merge groups používají hostované runnery pro úlohy, které by jinak
vybíraly self-hosted runnery; před uvedením do provozu je nutné ověřit dostatečnou
kapacitu hostovaných runnerů.

Běžné PR spouští rychlý výběr. Větve `full-code` zásady přijetí (balíček artefaktu,
smoke test Electronu, Bun SQLite, ekosystém a protokoloví klienti) se spouštějí pouze
na draftu fronty Mergify nebo při úplném spuštění:
`gh workflow run ci.yml --ref <branch>`. Integrační sada (`test-integration`, dvě
části) tyto větve opustila 2026-11-28 a spouští se při každém připraveném PR s kódem:
zatímco běžela pouze v dávce omni-queue, PR, které rozbilo integrační test, bylo
samostatně zelené a v dávce červené.

Browser E2E (`test-e2e`, devět částí, podmínka `e2e-surface`) je opustilo 2026-11-29 ze
stejného důvodu: #21442 změnilo modální okno dashboardu, jeho vlastní CI E2E přeskočilo
a v dávce omni-queue selhala specifikace. Úplné spuštění je stále spouští pro každý
diff s kódem, který není pouze testovací. Připravené PR je spouští a
`Gate / CI` je vyžaduje, pokud se diff dotýká povrchu E2E; ostatní PR je přeskočí.
Povrch je jediným výstupem klasifikátoru, `e2eSurface`
(`touchesE2eSurface()` v `scripts/quality/classify-pr-changes.mjs`), který čtou jak
`if` dané úlohy, tak podmínka přijetí. Čte, co PR mění nad tipem základní větve:
soubory merge commitu, který run kontroluje, vůči jeho prvnímu rodiči
(`scripts/quality/pr-merge-files.mjs`, předanému s `--e2e-surface-from`). Ostatní příznaky
čtou `base.sha..head.sha` a na PR zaostávajícím za základní větví tento diff také uvádí,
obráceně, co základní větev změnila od bodu rozvětvení (#21344, 103 commitů pozadu:
333 souborů oproti 8). Pokud seznam merge commitu nelze načíst, `e2eSurface` je `true`.
Povrch:

- rozhraní: doména změn `ui` (`src/app/(dashboard)/**` a
  `src/shared/components/**`), zbytek `src/app/**` bez `src/app/api/**` a bez
  obsluh rout (stránky mimo dashboard, layouty, `globals.css`, chybové stránky) a
  dodávaný kit `packages/ui-kit/**`, v každém případě bez jejich testů a
  dokumentů;
- vstupy, kterými prochází každá stránka: `src/proxy.ts` a `src/server/authz/**` (pipeline
  authz rozhoduje o přístupu ke každé stránce, včetně cesty na `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (aktualizace `next`, `react` nebo
  `@playwright/test` mění aplikaci nebo vlastní runner sady), `src/i18n/request.ts` a
  `src/i18n/routeNamespaces.generated.json`, bez jejich testů a dokumentů;
- vlastní soubory sady: `tests/e2e/**` bez souborů `*.test.*` v této cestě (`ecosystem`,
  `protocol-clients` a `system-failover` patří jiným úlohám; `testMatch` Playwrightu je
  `**/*.spec.ts`, takže se započítávají specifikace a moduly vedle nich, které importují),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` a `scripts/dev/run-next-playwright.mjs` (server,
  který Playwright spouští).

Záměrně vynecháno, aby takové PR stále splnilo specifikace E2E nejprve v dávce
omni-queue:

- samotný `package.json`: jeho skripty se často mění a nemění aplikaci (aktualizace
  závislosti mění také `package-lock.json`, který se započítává);
- `public/**`: statické soubory, které server poskytuje beze změny;
- `src/i18n/messages/**`: diff pouze katalogu není kód, takže se pro něj nespouští
  sestavení potřebné úlohou E2E a překladová vlna patří do vydání;
- sdílené hooky a stores mimo tyto cesty: bez grafu importů žádný prefix cesty
  nevymezuje jejich rozsah;
- backendový kód: `src/app/api/**` a každý handler Next rout
  (`route.ts`, `.tsx`, `.js`, `.mjs`) kdekoli jinde pod `src/app/**`, například
  `src/app/a2a/route.ts` a `src/app/healthz/route.ts`. Handler pod
  `src/app/(dashboard)/**` zůstává v doméně `ui`.

PR, která od této podmínky před `Gate / CI` vyžadují devět částí, kromě feature PR na
daném povrchu:

- release PR do `main`, jakmile přestane být draftem: jeho merge commit obsahuje celý
  cyklus;
- synchronizační PR (`main` do následující `release/vX.Y.Z`), jejichž merge přináší
  soubor rozhraní nebo jeden z výše uvedených vstupů;
- robotické PR z `chore/derived-refresh`, pokud mění `config/quality/e2e-timings.json`.

Každé potvrzení JSON identifikuje kontrolovaný SHA, běh workflow a pokus.
CLI odmítne nesoulad SHA checkoutu a události. Testy workflow vážou členství v zásadě
na seznam `needs` úlohy s verdiktem, takže nová nebo odstraněná větev nemůže
tiše zmizet. Potvrzení pokrývají vlastní workflow, nikoli publikování, nasazení ani
interní fungování existujícího poradního skeneru. Aktivace obou názvů kontrol ve
větvových pravidlech je samostatná administrativní změna; přidání těchto úloh samo o
sobě větev nechrání.

### Fronta sloučení

> **2026-11-19: fronta Mergify merge queue byla vyřazena** (rozhodnutí vlastníka). `.mergify.yml` již
> nedefinuje frontu a odmítá příkazy Mergify, které slučují nebo přepisují pull request.
> Release PR se slučují ručně podle rulesetu repozitáře „Require green gates on the active
> release“ (`Gate / CI` + `Gate / Quality`), dokud omni-queue nepoběží v živém režimu, a poté
> prostřednictvím omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Zpracování konceptů Mergify
> ve workflow popsané níže je stále v `ci.yml` a `quality.yml`, ale žádný koncept Mergify se již
> neotevírá.

Štítek `queue` odešle PR do fronty Mergify (`.mergify.yml`). Mergify otevře koncept PR na
větvi `mergify/merge-queue/`, CI na ní spustí úplný výběr a původní PR se sloučí,
když projdou `Gate / CI`, `Gate / Quality` a `Merge integrity (changelog + generated skills)`.

Po odebrání z fronty opětovné odeslání PR po pushi neproběhne vždy. Napište k němu komentář
`@mergifyio queue`.

### Úpravy názvu/těla PR a změny cíle

`ci.yml`, `quality.yml` a `api-route-typecheck.yml` naslouchají události `pull_request` `edited`,
kterou GitHub odesílá pro dvě různé věci:

- **Změna base** (změna cíle, jako při každém zmrazení release). Událost obsahuje
  `changes.base`. Spuštění ověří head na jeho novém base přesně jako při `synchronize`,
  ve sdílené souběžné skupině, takže zruší zastaralé spuštění na starém base.
- **Úprava názvu nebo těla** (`changes.title` nebo `changes.body`, bez `changes.base`). Boti provádějí
  několik takových úprav na jeden pull request: Mergify zapisuje souhrn fronty do svých konceptů,
  CodeRabbit svůj souhrn a aplikace Blacksmith svou patičku. Takové spuštění používá vlastní
  souběžnou skupinu (`-metadata-edit-<run_id>`), takže nemůže zrušit skutečné spuštění na stejném
  head a každá úloha se přeskočí, včetně `Merge integrity`. Spuštění skončí stavem
  `skipped`.

Událost `edited`, která neuvádí žádnou z těchto změn, spustí vše.

Přeskočená úloha je pojmenována nevyhodnoceným výrazem `name:`, takže každá úloha, jejíž kontrolu
spotřebitel čte podle názvu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), má výrazový název. Přeskočená úloha spuštění po úpravě pak nikdy
nepřevezme požadovaný název a kontrola skutečného spuštění zůstane pro pravidla větve, Mergify
a omni-queue nejnovější s tímto názvem. Přeskočená kontrola s požadovaným názvem by se pro
pravidla větve četla jako úspěšná a pro Mergify jako neúspěšná, což v jednom případě odebralo
z fronty #18961 (2026-11-04). omni-queue nedovolí, aby spuštění, které skončilo stavem `skipped`,
nahradilo skutečná spuštění na tomto head
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Tento kontrakt je ukotven v `tests/unit/ci-mergify-candidate.test.mjs` a
`tests/unit/merge-queue/workflows.test.mjs`.

### Uchované důkazy v reduktoru akceptace

`scripts/quality/validate-release-acceptance.mjs` redukuje dodaný plán a jeho manifesty;
nezjišťuje, zda plán pokrývá kompletní release pipeline.
Jeho reporty výslovně nastavují `releaseAcceptance: false`, i když je daný plán
`VERIFIED`. Workflow `release-acceptance.yml` stále používá stínové fixture, nikoli skutečné
účtenky sestavení, balíčku, spuštění nebo propagace.

CLI vyžaduje `--evidence-root` k ověření uchovaných důkazů. Soubory se vyhodnocují jako
`<evidence-root>/<artifact_id>/<member>` a hashují pomocí SHA-256. Záznam PASS bez důkazu,
chybějící nebo změněný soubor, nebezpečná cesta nebo symbolický odkaz zabrání ověření.
Chybějící soubory nejsou ekvivalentem prázdných úspěšných logů. Stávající kontroly SHA/run/attempt
zůstávají nezávislé: shodné bajty nemohou zachránit zastaralou účtenku. Integrita souboru není
důkazem autenticity provedení ani propagace artefaktu.

### Inventář statické kontroly

Verzovaný inventář npm aliasů a členství ve statické kontrole se nachází v
`config/quality/gate-manifest.json`. Spuštěním `npm run check:gate-manifest` ověříte názvy
skriptů a přesné příkazy oproti `package.json`; přidání, odebrání i odchylka příkazu způsobí
selhání lokálního hooku i úloh klasifikace změn v CI.
Alias není úloha workflow, instance matice ani testovací případ: tyto počty
nesmějí být prezentovány jako vzájemně zaměnitelné.

Pomocí `npm run quality:scan -- --list` nebo `npm run quality:scan:fast -- --list`
si můžete prohlédnout vybrané aliasy bez jejich spuštění. Runner vyvolává npm entrypoint,
takže jeho runtime (včetně Bun, pokud je nakonfigurován) zůstává zachován.
Manifest zaznamenává aliasy mimo tyto profily jako samostatně vyvolávané
a údržbové příkazy jsou v profilech skenování pouze pro čtení zakázány.

Tyto profily pokrývají pouze statickou kontrolu. Nepotvrzují produktové testy,
pokrytí, balení, externí kontroly ani úplnou release akceptaci kandidáta.
Přijetí workflow používá propojené `config/quality/admission-policy.json` a
`scripts/quality/admission-verdict.mjs`. Profily release-observer zůstávají oddělené;
příslušné kontroly a účtenky zkoumejte samostatně. Úplné statické příkazy observeru jsou
deklarovány v `config/quality/release-green-static-profile.json`, včetně
`audit:deps`, výběru mutation testů a kontrol překladů. Loader ověřuje npm příkazy vůči package.json
a modelovaným deklaracím CI/Quality; odmítá odchylky, místo aby spouštěl tokeny shellu jako
argumenty. Požadovaný výstup SKIP/INCOMPLETE skeneru nemůže potvrdit PASS. Profil zaznamenává
svá externí vyloučení a nenahrazuje hostované pokrytí, testovací matice, důkazy o balíčku
ani o nasazení. Níže uvedený textový inventář je reference, nikoli důkaz, že se gate skutečně
spustil.

Skripty se nacházejí pod `scripts/check/` (policy gates) a `scripts/quality/` (ratchet engine).
Zdroj pravdy CI je `.github/workflows/ci.yml`.

### Zrychlená cesta release PR (`quality.yml`)

`.github/workflows/quality.yml` doplňuje CI pro PR do větví main/release, push do `main`,
ruční spuštění a skupiny slučování. PR používají rychlé kontroly filtrované podle cest. Trvale
zakázané duplicitní sestavení bylo odstraněno; skutečné kontroly sestavení/balení/spuštění zůstávají
v CI. Sada jednotkových testů a vitest se spouštějí pouze v CI (`Unit Tests (N/16)` a `Vitest`).

| Úloha                                            | Rozsah                                                                                                                                         | Blokující         |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `Docs Gates (fast-path)`                         | PR s dokumentací/kódem; odkazy na API dokumentaci a docs-all                                                                                   | Ano               |
| `Fast Quality Gates`                             | PR s kódem; statické kontroly, které nespouští žádná úloha ci.yml, nové ratchety kódu, ratchet TS7, zapomenuté testy sourozenců (informativní) | Ano               |
| `Impacted unit tests (TIA shadow)`               | PR s kódem; jednotkové testy ovlivněné změnou jako podklad pro #8084 (mimo `Gate / Quality`)                                                   | Ne                |
| `Merge integrity (changelog + generated skills)` | PR, která nejsou koncepty; changelog a synchronizace generovaných dovedností                                                                   | Ano, včetně forků |

#### Report zapomenutých testů sourozenců

`npm run check:forgotten-sibling-tests` se spouští jako informativní krok úlohy `Fast Quality Gates` a znovu
používá resolver importů, který stojí za mapou dopadu testů.
Pro každý změněný produkční modul hlásí deterministické řetězce
`changed module/symbol -> static consumer -> candidate sibling test`, pokud kandidátní
test chybí v diffu pull requestu. Souhrn Markdownu a výsledek JSON se uchovávají jako
artefakt workflow `forgotten-sibling-tests` pro kalibraci před případným zavedením blokování.

Sudé re-exporty a dynamické importy slouží pouze jako diagnostika rozlišení; nikdy nevytvářejí
blokující nález. Zkontrolované výjimky jsou uvedeny v
`config/quality/forgotten-sibling-allowlist.json`. Každá položka musí uvádět konzumenta a kandidátní
test, obsahovat konkrétní odůvodnění a odkazovat na issue nebo pull request na GitHubu. Chybně
formátované položky způsobí bezpečné selhání. Výjimky nemohou potlačit smazaný kandidátní test ani diff,
který přidává `.skip`/`.todo`; oslabování asercí a další maskování nadále řeší samostatně blokující
brána `check:test-masking`.

### Úloha: `lint`

Spouští se při změnách kódu v přijatých PR do `main` nebo `release/**`. Při selhání blokuje sloučení.

| Skript (`npm run ...`)            | Ověřuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Blokující                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Verze Node.js je v podporovaném rozsahu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ano                                        |
| `check:cycles`                    | Cyklické importy napříč celými `src/` + `open-sse/` (založené na AST, cesty `paths` v tsconfig jsou vyřešeny). Samostatné spuštění skončí kódem 1, kdykoli existuje jakýkoli cyklus (fail-closed od #15281), a vypíše SCC. `check:cycles:ratchet` (spouští CI) zablokuje běh, pokud počet překročí limit `metrics.cycles` v `quality-baseline.json` — aktuálně 14, `direction: down`, takže může pouze klesat (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ano (ratchet)                              |
| `check:boundary`                  | Vazba `open-sse → src`: jedinečné importy mezi soubory z enginu do aplikace (`scripts/quality/measure-boundary.mjs`; seznam hran představuje backlog nápravných opatření pro rozdělení jádra/modulů v4). Samostatné spuštění = poradenský report (stejně jako `quality:boundary`). `check:boundary:ratchet` (spouští CI, také ve smyčce ratchetu rychlých bran `quality.yml`) zablokuje běh, pokud počet překročí limit `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — nastavený na naměřenou hodnotu 771, `direction: down`; `--update` jej pouze snižuje; na PR je relativní vůči základní revizi (`--base-ref`, viz níže)                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ano (ratchet)                              |
| `check:route-validation:t06`      | Schémata Zod jsou přítomna na všech routách (zásady úrovně 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ano                                        |
| `check:any-budget:t11`            | Počet `@ts-expect-error // any` nepřekračuje rozpočet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ano                                        |
| `check:provider-consistency`      | Každý provider v `providers.ts` má odpovídající položku v `providerRegistry.ts` (a naopak, v rámci seznamu povolených položek)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ano                                        |
| `check:model-lifecycle`           | Tři ručně udržované směrovací tabulky zůstávají konzistentní s kontrolním snímkem životního cyklu (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nepřiděluje skóre žádnému vyřazenému id, které může `REGISTRY` směrovat; každý cíl v `BUILT_IN_ALIASES` je přítomen v `REGISTRY` a chybí ve snímku vyřazených id; každé vyřazené id, které je stále v `REGISTRY`, je přesměrováno nebo uvedeno v `allowedRetiredInCatalog`; a žádný zdroj ani cíl v `DEFAULT_DEGRADATION_MAP` se v tomto snímku neobjevuje jako vyřazený. To nedokazuje, že je model aktuálně obsluhován aktivním upstreamem. Offline — porovnává s `config/quality/model-lifecycle.json`, který se ručně aktualizuje pomocí `npm run quality:refresh-model-lifecycle` (síť; není zapojeno do CI). `allowedRetiredInCatalog` je postupně zpřísňovaný seznam: položku přidejte pouze s evidovaným issue.                                                                                                                                                                                                             | Ano                                        |
| `check:fetch-targets`             | Každé `fetch("/api/...")` v klientské části `src/` odkazuje na skutečný `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ano                                        |
| `check:deps`                      | Všechny závislosti, které lze nainstalovat pomocí `npm install`, napříč všemi soubory `package.json` v repozitáři jsou uvedeny v `dependency-allowlist.json`; nové nepřipnuté nebo slopsquattingové balíčky jsou označeny                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ano                                        |
| `audit:deps`                      | Audit npm všech pěti nezávislých lockfile (kořenový, Electron, pluginy OpenCode v1/v2 a provider). Upozornění s vysokou a kritickou závažností zablokují pull request, který mění soubor `package.json` nebo `package-lock.json` některého z těchto kořenů, a každý běh mimo pull request (noční Release-Green otevře base-red); ostatní pull requesty obdrží varování. Kontrolované výjimky s expirací v `config/quality/dependency-audit-exceptions.json` (sdílené s `check:vuln-ratchet`) mohou pokrýt uvedená nekritická upozornění balíčku používaného pouze pro vývoj; viz níže „Výjimky pro upozornění závislostí“. Chybějící nebo neúspěšné audity mají stav INCOMPLETE a blokují. Haše lockfile a reporty pro jednotlivé rozsahy jsou uchovávány.                                                                                                                                                                                                                                                                                                                         | Ano                                        |
| `check:lockfile`                  | Integrita souboru `package-lock.json` — registr HTTPS, hashy integrity, žádná přepsání hostitele                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ano                                        |
| `check:licenses`                  | Seznam povolených licencí SPDX pro produkční závislosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ano                                        |
| `check:tracked-artifacts`         | Žádné artefakty sestavení / zapsané symbolické odkazy `node_modules` (spouští se také v husky pre-commit; pre-push je záměrně odlehčený — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ano                                        |
| `check:ai-attribution`            | Žádný dovětek `Co-Authored-By` od AI/bota ani zápatí o generování AI v commitech PR, názvu nebo těle — pevné pravidlo #16 (ve smyčce rychlých kontrol v `quality.yml` pro PR→`release/**` — čte datovou část události, mimo PR se neprovádí — a jako krok pouze pro PR v lintování `ci.yml` pro PR→`main`; také v hooku husky `commit-msg`; lidští spoluautoři jsou povoleni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:vitest-exclusions`         | Každé vyloučení Vitest uvádí sledovací issue a objevuje se v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ano                                        |
| `check:file-size`                 | Zdrojové soubory (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) zůstávají v mezích `cap` a testovací soubory (`*.test.ts(x)`) v mezích `testCap`; soubory zmrazené v `file-size-baseline.json` (`frozen` / `testFrozen`) se nesmějí zvětšit nad zaznamenanou velikost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ano                                        |
| `check:error-helper`              | Chybové odpovědi v exekutorech/obslužných rutinách používají `buildErrorBody()` / `sanitizeErrorMessage()` (Pevné pravidlo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ano                                        |
| `check:migration-numbering`       | Názvy migračních souborů: stará řada `001`–`241` je zmrazená a nové soubory mají formát `YYYYMMDDHHMMSS_<description>.sql`. Vůči základu PR odmítá odstraněnou migraci, přejmenovanou migraci bez záznamu kompatibility a migraci mimo pořadí nebo upravenou migraci, jejíž výsledné schéma není komutativní. Spouští se také v háku husky pre-commit, pokud commit přidává do stagingu soubor pod `src/lib/db/migrations/` (kontrolují se pouze názvy, duplicity a zmrazená řada; porovnání se základem zůstává v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | Žádné literálové OAuth `client_id`/`client_secret` ani webové klíče Firebase mimo `publicCreds.ts` (Pevné pravidlo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ano                                        |
| `check:db-rules`                  | Žádný surový SQL kód mimo moduly v `src/lib/db/`; žádné barrel-importy z `localDb.ts` (Pevná pravidla #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ano                                        |
| `check:known-symbols`             | Exekutory poskytovatelů, strategie směrování a překladače registrované v jejich dispečerských tabulkách odpovídají souborům na disku — žádné osiřelé ani nedeclarované symboly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ano                                        |
| `check:route-guard-membership`    | Každá trasa, která spouští podřízený proces, je klasifikována pomocí `isLocalOnlyPath()` (Pevná pravidla #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ano                                        |
| `check:test-discovery`            | Každý soubor `*.test.ts` / `*.spec.ts` v repozitáři je shromážděn alespoň jedním testovacím runnerem (ratchet: seznam osiřelých souborů v `test-discovery-baseline.json` se může pouze zkracovat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ano                                        |
| `check:test-tla-order`            | Žádný soubor `node:test` v adresáři `tests/unit` nezaregistruje test, nenarazí na `await` nejvyšší úrovně a poté nezaregistruje další testy (#18045; ratchet: `test-tla-order-allowlist.json` se může pouze zkracovat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ano                                        |
| `check:agent-skills-sync`         | Generované artefakty agent-skills odpovídají zdrojovému katalogu (bez odchylek). Režim vydání kontroluje každou dovednost; PR s funkcí (režim `pr`) kontroluje pouze dovednosti, jejichž generovaný text upravuje — viz [Generované soubory a odvozené baseline](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Loga a assety poskytovatelů mají zaznamenaný původ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `lint:json`                       | Konfigurační soubory JSON lze analyzovat a splňují pravidla lintování repozitáře                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | Kompilace TypeScriptu bez chyb (upozornění jsou pouze informativní)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ano                                        |
| `typecheck:noimplicit:core`       | Striktní `noImplicitAny` — výhledově zaměřené; mnoho již existujících míst volání stále potřebuje anotace                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | **Informační** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` omezené na `src/app/(dashboard)/**` (#7033) — kurátorovaný seznam povolených 27 souborů v `typecheck:core` neobsahuje žádné dashboardové TSX soubory a `next build` jejich typy také nikdy nekontroluje (`next.config.mjs` nastavuje `ignoreBuildErrors: true`), takže regrese osiřelých identifikátorů (#6625/#6909) zůstávaly v CI neodhaleny. Porovnává rozdíly oproti zmrazené základní hodnotě počtů podle jednotlivých souborů a TS kódů (`config/quality/dashboard-typecheck-baseline.json`, stejný vzor vynucování zastaralosti jako u `check:known-symbols`) — kontrolu selžou pouze NOVÉ chyby nad počet uvedený v základní hodnotě; při opravě již existující chyby snižte základní hodnotu pomocí `--update`.                                                                                                                                                                                                                                                                                                                                                    | Ano                                        |
| `check:build-typecheck`           | Kontrola typů celé aplikace v produkčním režimu nad `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), kterou nepokrývá povrch seznamu povolených 27 souborů v `typecheck:core` ani kontrola dashboardu. Porovnává rozdíly oproti `config/quality/build-typecheck-baseline.json`; nový nebo zvýšený počet podle dvojice (soubor, kód) způsobí selhání, nižší počet vás vyzve ke snížení základní hodnoty. `--update` odmítne pokračovat, pokud běh obsahuje novou nebo zvýšenou dvojici, dokud není předán `--force-regressions`, a odmítne nově umlčený soubor, dokud není předán `--force-nocheck`, takže rozšíření základní hodnoty za účelem dosažení úspěšného výsledku a udělení trvalého umlčení jsou dvě samostatné záměrné akce. Samostatný `--force` je odmítnut. Kontrola také prohledává rozsah sestavení kvůli `@ts-nocheck` oproti `config/quality/ts-nocheck-baseline.json`, protože soubor, který jej používá, nevykazuje vůbec žádné diagnostické zprávy a jinak by byl pro všechny kontrolní mechanismy neviditelný. | Ano                                        |

#### Dva programy kontroly typů poskytují odlišné výsledky

`typecheck:core` a `check:build-typecheck` kompilují odlišné programy s odlišnými
možnostmi a stejný soubor může být v jednom bez chyb a v druhém jich může obsahovat
mnoho.

`tsconfig.build.json` nastavuje `"strict": false`, takže `noImplicitAny` je vypnuté.
Konfigurace core kompiluje kurátorovaný seznam povolených 27 souborů s přísnějšími
možnostmi a sleduje graf importů každé položky, takže soubory, které se v programu
sestavení nikdy neobjeví, jsou tam přesto kontrolovány.

Důsledek je důležitý při posuzování, zda je soubor typovaný: **nula diagnostických zpráv
pod `check:build-typecheck` neznamená nulu**. Odstranění `@ts-nocheck` z 26
souborů ukázalo, že 23 z nich je v programu sestavení bez chyb; šestnáct z nich však
v přísnějším programu odhalilo přibližně 120 chyb implicitního typu any. Než soubor
označíte za bezchybný, zkontrolujte oba.

### Úloha: `quality-gate`

Spouští se po `lint` (čte report ESLintu z úlohy lint), paralelně s dílčími úlohami unit testů a
`test-coverage`: na pokrytí nečeká. Při selhání blokuje sloučení.

| Script                       | Ověřuje                                                                                                                                                                             | Blokující                |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `quality:collect`            | Vydává `quality-metrics.json` (počty varování/chyb ESLintu ze sestavy lintovací úlohy, pokrytí OpenAPI a i18n UI; v této úloze se nevytváří report pokrytí)                         | Ano (předchází ratchetu) |
| `quality:ratchet`            | Žádná metrika v `quality-baseline.json` kromě `coverage.*` se nezhoršila (`--allow-missing --except coverage.`; počet varování ESLintu ≤ baseline)                                  | Ano                      |
| `check:duplication`          | Duplicitní kód (jscpd@4) nepřekračuje baseline v `quality-baseline.json`                                                                                                            | Ano                      |
| `check:complexity`           | Cyklická složitost na úrovni souboru nepřekračuje limit (základní ESLint `complexity` + `max-lines-per-function`)                                                                   | Ano                      |
| `check:cognitive-complexity` | Ratchet kognitivní složitosti (`eslint-plugin-sonarjs`) — samostatný průchod ESLintem; CI spouští oba sloučené jako jediný krok `check:complexity-ratchets`                         | Ano                      |
| `check:dead-code`            | Ratchet nepoužitých exportů / souborů (knip) se oproti baseline nezhoršil                                                                                                           | Ano                      |
| `check:compression-budget`   | Rozpočet benchmarku komprese — minimální úspory tokenů pro jednotlivé enginy se nesmí zhoršit                                                                                       | Ano                      |
| `check:type-coverage`        | Ratchet procentuálního pokrytí typy (`type-coverage`) se nezhoršil; do značné míry zahrnuje `typecheck:noimplicit:core`                                                             | Ano                      |
| `check:codeql-ratchet`       | Počet otevřených upozornění CodeQL se nezhoršil (čte přes `gh api`; bez tokenu se korektně přeskočí) — frekvenci aktualizací a ruční spuštění najdete níže v části „CodeQL ratchet“ | Ano                      |
| `check:type-scale-ratchet`   | Typová škála Kitu: velikosti pod 12 px a `font-bold` pouze v `src/` se mohou jen zmenšovat (`typeScaleSubFloorSizes`, `typeScaleFontBold`); také v pre-commit hooku                 | Ano                      |

#### Ratchet pokrytí se spouští v `test-coverage`

Metriky `coverage.*` v `quality-baseline.json` se v `quality-gate` neposuzují. Úloha
`test-coverage` („Coverage“) je posuzuje sama, hned po kroku, který sestaví sloučený
report (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ponechá metriky, jejichž název začíná danou předponou, `--except <prefix>`
  ponechá všechny ostatní metriky (`scripts/quality/lib/metric-filter.mjs`). S `--only coverage.`
  kolektor čte souhrn pokrytí a nic dalšího: žádný průchod ESLintem ani lintovací artefakt, takže
  `test-coverage` nezávisí na `lint`.
- Spuštění v `test-coverage` je striktní: nemá `--allow-missing`, takže pokud report neobsahuje
  metriku `coverage.*` z baseline, úloha selže. Filtr, který nevybere žádnou metriku baseline
  (překlep v předponě), skončí s kódem 2 namísto úspěšného průchodu s nulovým počtem metrik.
- Každá metrika baseline se posuzuje přesně v jedné ze dvou úloh;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` načte baseline a `ci.yml` a
  selže, pokud se oba výřezy překrývají nebo některou metriku vynechávají.

Proč je rozdělení nutné: `quality-gate` dříve čekala na `test-coverage` pouze kvůli načtení
souhrnu pokrytí, což celou úlohu umístilo na konec kritické cesty CI, a její `--allow-missing`
změnilo chybějící report pokrytí na přeskočený ratchet pokrytí. Deterministické ratchety se
nyní spouštějí bez ohledu na to, co se stane v jednotkových shardech nebo v úloze pokrytí.
Regrese pokrytí způsobí selhání úlohy `test-coverage` (kontrola „Coverage“), nikoli už
„Quality Ratchet“.

#### Pokrytí jednotek: sloučené podle shardu

Každý shard `test-unit` zpracuje vlastní nezpracované pokrytí V8 a `test-coverage` sloučí všech
16 výsledků do reportu, podle kterého se rozhoduje. Při každé události (pull request, push,
kandidát omni-queue, `merge_group`, dispatch):

- každý shard spustí sadu s nezpracovaným pokrytím V8, uzavře je (`prepare-v8-coverage.mjs pack`),
  sloučí uzavřený artefakt do jednoho dílčího agregátu (`prepare-v8-coverage.mjs merge-shard`,
  s přijetím, ověřením a sloučením, které používá `prepare`) a nahraje jej jako
  `coverage-partial-<attempt>-<shard>`. Dílčí artefakt obsahuje uzavřený nezpracovaný manifest,
  ze kterého byl vytvořen (`pack-manifest.json`, bajt po bajtu). Úspěšný shard nenahraje nic
  dalšího; neúspěšný shard přesto nahraje své nezpracované soubory jako
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vybere producenta každého shardu pomocí `select-v8-coverage.mjs <receipt> 16
partial` (nejnovější pokus daného shardu, úspěšný, s dokončenými kroky zabalení, sloučení
  a nahrání: pravidlo, podle kterého se řídily nezpracované artefakty, v rámci vlastní zásady
  evidence `v8-shard-partial-provenance-v1`), stáhne těchto 16 dílčích artefaktů podle ID
  artefaktu, sloučí je (`prepare-v8-coverage.mjs combine`) a vykreslí report c8 s prahy
  a výše uvedeným ratchetem pokrytí.

Selhává bezpečně. `combine` zastaví úlohu před spuštěním c8, když některá partial chybí, pochází z jiného
pokusu, běhu nebo kandidáta, byla změněna (její zabalený nebo surový hash), jde o surový artefakt pod
názvem partial, není jednou z těch, které vybral receipt, byla sloučena pod jiným kořenem checkoutu než
ostatní nebo uvádí surové vstupy, bajty či zdroje kandidáta jiné než zapečetěný manifest, který nese.
`prepare` a `merge-shard` odmítají partial pod názvem surového artefaktu a každý očekávaný shard musí
přinést instrumentované pokrytí. Kontrola vůči zapečetěnému manifestu je deklarativní: dokazuje, že partial
a manifest, který nese, se shodují, nikoli že partial vznikla složením z těchto surových souborů, takže
partial zfalšovaná a znovu zapečetěná s odpovídajícím manifestem projde stejně, jako dříve prošel
zfalšovaný surový artefakt. `tests/unit/build/v8-shard-partials.test.mjs` a
`tests/unit/build/v8-partial-selection.test.mjs` zachycují tato odmítnutí;
`tests/unit/build/ci-coverage-per-shard.test.mjs` zachycuje workflow a spouští jeho kroky od začátku do konce.

Naměřeno při skutečných bězích (46251359087 a 46277472990): partial má 25–29 MB, zatímco surový
artefakt shardu měl 2,6–2,8 GB. Shard běží o 40–70 s déle: `merge-shard` trvá
55–90 s a nahrání surových dat, které nahrazuje, trvalo 15–26 s. Nejpomalejší shard naměřený
se sloučením uvnitř trval 27,8 minuty, tedy přibližně o 7 méně než limit 35 minut pro `test-unit`
(při každé události). Krok sloučení má dva limity, takže zavěšené sloučení způsobí selhání kroku
a shard si přesto ponechá své surové soubory: příkaz běží pod `timeout --kill-after=30s 300`
uvnitř shellu úlohy a 6minutový `timeout-minutes` tohoto kroku zůstává záložní pojistkou agenta
runneru. Samotný limit agenta se neuplatnil, když se shard 3 kandidáta b156 zavěsil (úloha
142010779551, zrušená o 30 minut později při dosažení limitu úlohy). Jeho halda má 2048 MB na
každý izolát V8: hlavní vlákno a až 4 ověřovací vlákna zůstávají uvnitř 16 GB runneru, zatímco
8192 MB pro každý z nich by vyžadovalo 40 GB. Čas se vrací v `test-coverage`: už nestahuje surové artefakty
(126–259 s; 211 MB partials namísto 21,8 GB), už nejprve neuvolňuje místo na disku runneru (52–147 s;
hostovaný runner měl před spuštěním tohoto kroku 87 GB volného místa) a už nespouští surové
sloučení, kvůli kterému sloučení + report + brána trvaly 711–764 s; `combine` trvalo 26–29 s.

**Jedna změna v číslech.** Sloučení po shardech souhlasí s úplným sloučením všech surových vstupů
v počtu provedení na každém offsetu každé funkce (v tomto běhu bylo porovnáno 87 079 funkcí,
žádná neměla jiný počet), a stejně tak u příkazů, řádků a funkcí, které byly totožné.
Neshoduje se však v tom, jak jsou vnořeny sousední rozsahy: knihovna pro sloučení spojuje sousední
rozsahy se stejným počtem v každém kroku, takže vnoření závisí na pořadí, v němž se vzorky setkají,
a c8 započítává jednu větev na rozsah. V tomto běhu sloučení po shardech napočítalo o 1 360 více
pokrytých větví a celkem o 1 359 více větví: 84,86 % se změnilo na 84,93 % (+0,07 bodu). Jde
o jednorázový posun metody, nikoli o šum: změna pořadí stejných vstupů úplného sloučení změnila
počet větví nejvýše o 5 z 10 838 na vzorku 159 surových souborů. Coverage ratchet se kvůli tomu
neposouvá: `coverage.branches` (základ 65,08, směr nahoru) selže pouze při poklesu a
`--require-tighten` je pouze informativní, zatímco `_policy.requireTighten` je `false` (fáze
velocity). Základ se znovu měří při vydání, nikdy ne touto změnou.

**Jak bylo o přepnutí rozhodnuto.** Do přepnutí běželo sloučení po shardech ve stínovém režimu
na pull requestech vedle úplného sloučení a `scripts/ci/compare-v8-coverage-shadow.mjs` je
porovnával (artefakt `coverage-shadow-compare`, uchovávaný 14 dní). Jeho `acceptable` také
vyžadovalo, aby celkové počty větví zůstaly v rámci naměřeného šumu pořadí (0,05 % referenční
hodnoty), což výše uvedený rozdíl ve vnoření z principu překračuje, takže kritériem přepnutí je
`equivalent`: stejné vstupy, skripty, funkce a zdrojové mapy, stejný počet na každém offsetu
a totožné příkazy, řádky a funkce. Úplné sloučení
(`prepare`, které `select-v8-coverage.mjs` stále poskytuje, pokud není pojmenován žádný druh)
a porovnání zůstávají pro místní použití: sloučit stejné zapečetěné surové artefakty oběma způsoby
a porovnat je.

**Známé omezení.** Partial nenese žádné informace o transformaci, takže `combine` nemůže promítnout
uspořádání zdroje z jednoho shardu do jiného: partialy sloučené pod různými kořeny checkoutu odmítne
hned na začátku (`partial-checkout-roots-differ`). Hostované runnery provádějí checkout pod jednou
cestou, takže se shardy v jejich případě nikdy neliší. Proměnná repozitáře, která posílá testovací
shardy pull requestu na sloty self-hosted (vypnutá od 2026-10-28), je spouští pod různými cestami:
po zapnutí selže úloha Coverage každého takového pull requestu s tímto odmítnutím, dokud partialy
neponesou tyto informace (`docs/ops/RUNNER_BOX.md`).

Je znám jeden případ, který mění počty provedení: vzorek na úrovni funkce (bez podrobností bloků),
který nese počet. V8 uvádí funkce bez podrobností bloků pouze tehdy, když se nikdy nespustily,
a v 171 tisících skutečných vzorků funkcí se neobjevil žádný vzorek s počtem; inkrementální
sloučení by zachovalo počet prvních dvou takových vzorků, takže výsledek by závisel na tom,
které vzorky se setkají jako první.

### Úloha: `quality-extended`

Smíšená úloha bez `continue-on-error` na úrovni úlohy: krok, který předává `--ratchet`, selže
s úlohou při naměřené regresi vůči `quality-baseline.json`. Pouze `check:circular-deps` a krok
instalace scanneru jsou informativní (`continue-on-error: true` na úrovni kroku). Externí scannery
se instalují pomocí `gh release download`; `check:secrets` se samo přeskočí (exit 0), když
gitleaks chybí, zatímco `check:vuln-ratchet`, `check:workflows` a `check:openapi-breaking` selžou
bezpečným způsobem, pokud jejich měření chybí.

| Skript                   | Ověřuje                                                                                                                                                                                                                | Blokování                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Žádné cyklické závislosti (dpdm)                                                                                                                                                                                       | **Pouze informativní**                           |
| `check:bundle-size`      | Velikost bundlu nepřekračuje limit; selže také neměřitelná velikost                                                                                                                                                    | **Blokování s --ratchet**                        |
| `check:secrets`          | Skenování tajných údajů (gitleaks) — přeskočí se, pokud binární soubor chybí                                                                                                                                           | **Blokování s --ratchet**                        |
| `check:vuln-ratchet`     | Zranitelnosti závislostí (osv-scanner se nezhoršují — `--ratchet` selže se stavem INCOMPLETE (kód ukončení 2), pokud nebyly změřeny                                                                                    | **Blokování s --ratchet**                        |
| `check:workflows`        | Lint workflow (actionlint + zizmor); chybějící nebo nefunkční skenery, neplatné reporty či chybějící výchozí stav ratchetu selžou se stavem INCOMPLETE. Platné nálezy se řídí vybranou zásadou strict/advisory/ratchet | Vyžadováno spuštění; ratchet zizmor blokuje v CI |
| `check:openapi-breaking` | Veřejný kontrakt API vůči připnutým revizím událostí (merge-base PR, předchozí stav při pushi, základ merge-group; při plánovaném/manuálním checkoutu první rodič); povinné měření při chybě selže                     | **Blokování s --ratchet**                        |

### Úloha: `docs-sync-strict`

Spouští se pro změny dokumentace nebo kódu v přijatých PR do `main` nebo `release/**`. Při selhání blokuje sloučení.
Úloha `docs-gates` v `quality.yml` pro tyto změny také spouští `check:docs-all`.

| Skript                         | Ověřuje                                                                                                                                                                                        | Blokování                   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | Meta-brána, která sekvenčně spouští níže uvedených 6 dílčích bran                                                                                                                              | Ano                         |
| ↳ `check:docs-sync`            | Konzistenci verzí CHANGELOG a OpenAPI, striktní zrcadla `llm.txt`, pokud PR upravuje kořenový soubor, a úplné kontroly zrcadel v režimu release                                                | Ano                         |
| ↳ `check:docs-counts`          | Počty v textu (počet poskytovatelů, počet migrací atd.). Dva režimy: `pr` ve feature PR a `release` jinde — viz níže „Odvozené hodnoty“                                                        | Ano                         |
| ↳ `check:env-doc-sync`         | Každá proměnná prostředí v `.env.example` je zdokumentována v tabulce dokumentace a naopak                                                                                                     | Ano                         |
| ↳ `check:deprecated-versions`  | Označuje verze explicitně přiřazené k OmniRoute (3.6.x a starší). Ignoruje data.                                                                                                               | Pouze s `--strict`          |
| ↳ `check:doc-links`            | Interní odkazy na Markdown v dokumentaci vedou na skutečné soubory (ve formátu `[text]`/`(path)`)                                                                                              | Ano                         |
| ↳ `check:fabricated-docs`      | Cesty, proměnné prostředí, příkazy CLI, názvy hooků a cesty k souborům uvedené v dokumentaci existují v kódové základně. S `--strict` jde o tvrdou bránu; bez příznaku selhání pouze upozorní. | Ano (přes `--strict` v CI)  |
| `check:cli-i18n`               | Klíče `t()` v CLI existují v `bin/cli/locales/en.json` (v obou režimech); shoda pt-BR / zh-CN / zh-TW s `en.json` pouze v režimu release                                                       | Ano                         |
| `check:openapi-coverage`       | Specifikace OpenAPI pokrývá alespoň ratchetem stanovenou minimální úroveň skutečných tras                                                                                                      | Ano                         |
| `check:openapi-security-tiers` | Anotace bezpečnostních úrovní v `openapi.yaml` jsou konzistentní s klasifikacemi v `routeGuard.ts`                                                                                             | **Pouze informativní**      |
| `check:openapi-routes`         | Každá cesta v `openapi.yaml` odkazuje na skutečný `route.ts` (ochrana proti halucinacím)                                                                                                       | Ano                         |
| `check:docs-symbols`           | Každý odkaz `/api/...` v `docs/**/*.md` odkazuje na skutečný `route.ts` (ochrana proti halucinacím)                                                                                            | Ano                         |
| `i18n translation drift`       | Zrcadla `docs/i18n/**` oproti `.i18n-state.json` — v PR pouze informativní (zrcadla se aktualizují překladovou vlnou), striktní při pushi a v nočním běhu                                      | **Pouze informativní** v PR |

#### Překladová zrcadla jsou odvozené soubory (režim PR vs. režim release)

Překladová vlna (`docs/i18n-*` / `chore/i18n-*`, včetně plánovaného
`i18n-mirror-refresh.yml`) a obnovení vydání přepisují přeložená zrcadla a `.i18n-state.json`.
PR s funkcemi, které mění kořenový `llm.txt`, také potvrzují jeho mechanické kopie. Brány zrcadel
určují svůj režim prostřednictvím `scripts/check/lib/gateMode.mjs` v tomto pořadí:
`--mode=pr|release`, `OMNIROUTE_GATE_MODE` a poté událost Actions. Lokální spuštění ve výchozím
nastavení používá `release`.

- `check:docs-sync` spouští všechny kontroly v režimu vydání. Režim PR kontroluje verze v package.json/OpenAPI,
  nadpisy kořenového CHANGELOGu a nahrazenou dokumentaci. Větev HEAD deklarovaná jako překladatelský
  zapisovatel v `config/quality/derived-paths/*.json` spouští obě kontroly zrcadel striktně. PR,
  které upravuje `llm.txt` nebo jeho kopie, spouští striktní kontrolu `llm.txt`; PR, které upravuje přeložená
  zrcadla CHANGELOGu, spouští striktní kontrolu CHANGELOGu. Obě úlohy dokumentace používají jako základ
  rozdílu prvního rodiče slučovacího commitu PR v Actions. Když PR mění kořenový `llm.txt`, spusťte
  `node scripts/i18n/sync-llm-mirrors.mjs` a jeho výstup potvrďte společně se změnou kořene. U ostatních
  PR kontrola konzistence toleruje zděděný nesoulad `llm.txt`, pokud existuje každé zrcadlo,
  zachovává svůj oddělovač `---` a obsahuje buď tělo z kořene, nebo tělo společné většině zrcadel.
- `check:pr-derived-paths` povoluje tyto mechanické kopie společně se změnou kořenového `llm.txt`,
  pokud potvrzené kopie odpovídají výstupu kopírovače ze základních verzí včetně jejich locale
  hlaviček. Ostatní překlady se řídí stávajícími pravidly odvozených skupin.
- Hook před potvrzením spouští `check-docs-sync.mjs --mode=pr`, protože běžné lokální spuštění
  ve výchozím nastavení používá režim vydání, v němž by zastaralé zrcadlo zděděné ze základu zablokovalo
  každý další commit, dokud neproběhne překladová vlna. Stejné pravidlo platí pro jakoukoli bránu
  zohledňující režim, kterou spouští hook Husky; hook předává `--mode=pr` a spuštění v režimu vydání
  poskytuje striktní výsledek.
- Jednotkové testy obsahu zrcadel (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — režim vydání ověřuje každé locale. Režim PR ověřuje pouze zrcadla, která jsou
  aktuální vůči anglickému zdroji podle `.i18n-state.json` (hash celého souboru nebo zaznamenaný
  hash oddílu, na který test odkazuje), a zastaralá zrcadla přeskočí s uvedením důvodu. Kontroly
  původu `target_hash` se v obou režimech spouštějí pro každé locale. Aktuálnost se určuje pro každý
  oddíl `## `; jednotka `run-translation.mjs` provádí hashování. Dlouhý oddíl (inventář bran v tomto
  souboru tvoří přibližně jeho polovinu) znamená, že jakákoli jeho úprava zanechá tato zrcadla
  zastaralá a jejich tvrzení v režimu PR se přeskočí až do další vlny. Pokud zdrojový anglický text
  již kotvu neobsahuje, použije se porovnání celého souboru.
- `i18n translation drift` — v PR má pouze informativní charakter, při pushi, v nočním běhu
  a při odříznutí vydání je striktní, takže zastaralé zrcadlo nemůže být zahrnuto do vydání.

`scripts/i18n/sync-llm-mirrors.mjs` (exportovaný také jako `syncLlmMirrors()`, s volbou `--dry-run`)
přepisuje zrcadla `llm.txt` v PR, které mění jejich zdroj. Obnovení vydání, překladová vlna
a plánované `i18n-mirror-refresh.yml` jej také spouštějí. Plánované obnovení pomocí zkušebního
spuštění odhaluje zděděný nesoulad a synchronizuje kopie před `check:docs-all`.

Dvanáct README SVG souborů v `docs/diagrams/` je generováno (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` je všechny znovu vygeneruje). Každý má jednotkový test porovnávající
bajty (`tests/unit/docs/readme-*-svg.test.ts`, úloha `test-unit`), který v režimu vydání selže,
když je potvrzený soubor zastaralý; v PR posuzuje `check:generated-artifacts` SVG, které PR upravuje,
zatímco nesoulad v základu se ponechává obnovení vydání (viz [Generované soubory a odvozené základy zapsané při vydání](#generated-files-and-derived-baselines-written-at-release)) — a `check:docs-counts` čte kanonická čísla z jejich uzlů `<text>` — proto krok obrysů ponechává každý obrysovaný řetězec v souboru jako neviditelný `<text>`. Kontrola kanonických čísel SVG čte soubory uvedené v
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, dále `public/images/tier-flow-dark.svg` a `tier-flow-light.svg`;
tvrzení free-forever, catalog-entry, recurring-pool a scoring-factors také čtou
`promise-pillars.svg`, `free-tier-budget.svg` a `strategies-grid.svg`. Počty, které tyto
generátory vykreslují (celkový počet poskytovatelů, nástroje MCP, strategie směrování, poskytovatelé
free-forever, …), pocházejí ze snapshotu faktů `docs/reference/derived-facts.json` prostřednictvím
`scripts/docs/readmeFacts.mjs`, nikoli z literálů, takže opětovné vygenerování diagramu na libovolné
větvi reprodukuje potvrzený soubor. `free-tier-budget.svg` vykresluje své řádky ze stejného snapshotu
(`code.freeTierBudget`, souhrn katalogu zaznamenaný sondou faktů), takže změna `FREE_MODEL_BUDGETS`
se do karty promítne při příštím obnovení, místo aby způsobila červený CI.

### Odvozené hodnoty: režimy bran `pr` a `release`

PR s funkcí nikdy nezapisuje hodnotu závislou na stavu svého základu: počty poskytovatelů, migrací,
nástrojů MCP a strategií, čísla README SVG ani snapshot faktů. Jeden krok všechny znovu vypočítá,
`npm run release:refresh-derived`; tento krok spouští vydání a noční PR s obnovením odvozených hodnot.
Proto **základ je mezi vydáními záměrně pozadu za živým kódem** a brána nebo test, který by porovnával
strom se živým kódem, by byl po přidání poskytovatele sesterskou větví červený v každém PR. Brány,
které posuzují odvozené hodnoty, proto běží v jednom ze dvou režimů určených pomocí
`scripts/check/lib/gateMode.mjs` (vyhrává první shoda):

1. `--mode=pr|release` na příkazovém řádku;
2. proměnná prostředí `OMNIROUTE_GATE_MODE` (`pr` nebo `release`);
3. automaticky podle události GitHub Actions: `pull_request`, jehož větev head není `release/v*`,
   `merge_group` nebo push do `omni-queue/**` → `pr`; vše ostatní (push, schedule,
   dispatch, release PR `release/v* → main`, jakékoli místní spuštění) → `release`.

Při čem `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) v jednotlivých režimech selže:

| Režim     | Selhává                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Vyžaduje aktuální fakta |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `release` | Každá kontrola, s přesnou shodou oproti faktům shromážděným ze stromu (chování, které tento gate vždy měl): zastaralý počet, verze, minimální pokrytí nebo číslo v SVG představují STRICT odchylku                                                                                                                                                                                                                                                                     | Ano                     |
| `pr`      | Pouze to, co změna provedla, porovnané se základnou PR pomocí stejných extraktorů tvrzení: (1) spravovaná hodnota, která v základně pro danou kontrolu a soubor neexistovala („PR upravil spravované číslo — obnovte řádek na text ze základny“); (2) povinné tvrzení, které základna obsahovala a head odstranil. Obsahové invarianty, které nepotřebují žádná fakta, se spouštějí stejně jako v režimu release; kontroly pouze pro release jsou uvedeny a přeskočeny | Ne                      |

Soubory s pokyny pro agenty neobsahují žádné odvozené počty: `AGENTS.md`, `llm.txt` (a jeho
kopie `docs/i18n/*/llm.txt`), odvozená větev `AGENTS.md` pro bs, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` a každý soubor `skills/*/SKILL.md`
odkazují místo toho na zdroj (například `ROUTING_STRATEGY_VALUES` v
`src/shared/constants/routingStrategies.ts`) a na `npm run facts`. Invariant „Žádné odvozené počty (soubor s pokyny pro agenta …)“ selže při výskytu počtu
(poskytovatelů, migrací, nástrojů a oborů MCP, směrovacích strategií, faktorů hodnocení,
balíčků režimů) v obou režimech, takže aktualizace pro release nikdy nemusí přepisovat soubor s pokyny.

V režimu `pr` mohou větve zapisující hodnoty upravovat spravované hodnoty: `chore/derived-*`
(noční PR s aktualizací), `release/v*` a překladové vlny `docs/i18n-*` a `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Dávky fronty (`merge_group`, koncepty Mergify,
`omni-queue/**`) se znovu neposuzují: sčítají PR, která gate již posoudil jednotlivě.

Návratové kódy: `0` bez problémů · `1` STRICT odchylka (nebo měkká odchylka s `--strict`) či
porušení spravované hodnoty · `2` infrastruktura — fakta kódu se nepodařilo shromáždit (sonda
tsx selhala nebo vypršel její časový limit; časový limit je `OMNIROUTE_FACTS_TIMEOUT_MS`, výchozí
hodnota 600000 ms) nebo v CI nelze vyřešit základnu rozdílu PR. Návratový kód 2 nikdy neznamená
odchylku dokumentace: spusťte úlohu znovu nebo opravte prostředí.

Kde se jednotlivé režimy spouštějí:

| Kde                                                                                                  | Režim                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, krok `quality.yml` „Docs accuracy“                     | `pr` (automaticky); úloha předává základ jako `BASE_SHA` a provádí checkout s `fetch-depth: 2`                                                                                                                |
| `merge_group`, kandidáti `omni-queue/**`, úplný seznam bran merge trainu                             | `pr`                                                                                                                                                                                                          |
| Release PR (`release/v* → main`), pushnutí, plánovaná a ruční spuštění                               | `release`                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                         | Položky HARD se spouštějí s `OMNIROUTE_GATE_MODE=pr` („rozbil základ?“); položka DRIFT `derived-refresh` spouští `npm run release:refresh-derived -- --check` (striktní pohled, nikdy neotevře stav base-red) |
| Release (`/generate-release`, fáze 0a a 1; zapojení skillu je samostatná změna schválená vlastníkem) | `npm run release:refresh-derived` zapisuje odvozené soubory; vlastní kontroly release PR se poté spouštějí v režimu `release`                                                                                 |
| `nightly-derived-refresh.yml` (denně, nejvyšší `release/vX.Y.Z`, přeskočeno během release-freeze)    | `npm run release:refresh-derived -- --profile=nightly`; při rozdílu ponechá otevřený JEDEN PR z `chore/derived-refresh`; nikdy jej nesloučí                                                                   |

Příkazy, které se za tím skrývají:

- `npm run facts` vypíše každé odvozené číslo jako JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` vypíše jednu hodnotu, `--snapshot` načte zapsaný snapshot namísto
  aktuálního stromu. Vrací kód 2, pokud fakta nelze shromáždit.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) přepočítá odvozené
  soubory v jednom průchodu, v tomto pořadí (ID kroků pro `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (plán přepisu brány počtů aplikovaný na dokumentaci a následně přenesený do jejích zrcadel
  v `docs/i18n/`), `readme-diagrams`, `skills` (vygenerovaný `SKILL.md`), `e2e-timings` (přeskočeno,
  dokud strom nebude obsahovat `syncE2eTimings`), `ui-keys` (odstraňuje klíče odstraněné z `en.json`
  a s `--rewritten-since=<ref>` — výchozí hodnota `origin/main` — znovu zařazuje anglické hodnoty
  přepsané od posledního vydání; hodnoty jsou přeloženy ve stejném průchodu backendem nastaveným
  v prostředí nebo v `.env` (`OMNIROUTE_TRANSLATION_*`, čtou se pouze tyto klíče), případně
  enginem Google. Bez backendu nikdy nezapisuje značky `__MISSING__`: profil release selže,
  nightly klíče přeskočí a `--allow-untranslated` je zapíše záměrně), `llm-mirrors` a
  `verify-generated` (po zápisu musí v režimu release projít `check:generated-artifacts`
  a `check:agent-skills-sync`; v `--check` a pokud je `--only` vynechá, se přeskočí;
  při selhání se vrací kód 2). Krok `changelog` je volitelný (`--with-changelog`, pouze profil
  release). `--profile=nightly` se nikdy nedotkne údaje o verzi. S `-- --check` se nic nezapisuje
  a příkaz vrací kód 1, pokud by se změnil některý soubor nebo pokud hodnota spravovaná nástrojem
  vyžaduje ruční úpravu (uvede obojí); při selhání infrastruktury vrací kód 2. `--json` vypíše
  výsledek jako JSON. Krok `docker-pulls` sečte počty stažení `diegosouzapw/omniroute` a
  `cheaperinference/omniroute` na Docker Hubu a zapíše naformátovaný odznak do
  `docs/badges/docker-pulls.json`. Krok se v `--check` přeskočí a při selhání požadavku na
  Docker Hub bude aktualizace pokračovat s nedotčeným existujícím souborem odznaku.
- `docs/reference/derived-facts.json` je snapshot faktů použitých při poslední aktualizaci.
  Zapisuje do něj pouze aktualizace. Generátory SVG pro README jej čtou a jednotkové testy
  při PR porovnávají zapsanou dokumentaci a vygenerované soubory s ním — nikdy s aktuálním kódem.
  Jediné živé porovnání sady je „aktualizace release uzavírá cyklus“ v
  `tests/unit/check-docs-counts-sync.test.ts`: s aktuálními fakty plán přepisu aktualizace
  aplikovaný v paměti nezanechá žádný STRICT nesoulad, který by neoznámil, a při novém plánování
  se nic nezmění.

Pro lokální reprodukci (lokální spuštění ve výchozím nastavení používá `release`):

```bash
npm run check:docs-counts                                       # release: striktní kontrola, aktuální fakta
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # podle čeho se posuzuje feature PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # co by release přepsal
```

Bez rozlišitelného základu (bez `BASE_SHA`/`BASE_REF` a bez lokálního
`origin/release/v<version>`) lokální spuštění `pr` vypíše varování a přeskočí rozdíl
namísto toho, aby selhalo.

### Úloha: `i18n-ui-coverage`

| Skript                            | Ověřuje                                                                                                                                                                                                        | Blokuje                   |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (inline) | Pokrytí klíčů UI i18n je ≥ 65 %                                                                                                                                                                                | Ano (oba režimy)          |
| `check:ui-icu`                    | Každá zpráva každého katalogu UI se zkompiluje pomocí `IntlMessageFormat`                                                                                                                                      | Ano (oba režimy)          |
| `check-ui-value-drift` (inline)   | Po přepsání anglické **hodnoty** nezůstane žádný zastaralý překlad                                                                                                                                             | Ano (pouze release režim) |
| `check-new-key-coverage` (inline) | **Nový** anglický klíč je přeložen v každém locale — značka `__MISSING__:` je odmítnuta                                                                                                                        | Ano (pouze release režim) |
| `check-key-completeness` (inline) | Každý katalog UI (a s `--catalog=cli` každý katalog CLI) obsahuje přesně sadu klíčů svého `en.json`; v režimu `pr` každý katalog, který PR změnil, se porovnává se stavem na merge base                        | Ano (oba režimy)          |
| `check-translation-ratio`         | Poměr skutečných překladů pro jednotlivá locale (identické s angličtinou / placeholder / chybějící položky mimo seznam povolených) nesmí překročit `config/quality/i18n-translation-baseline.json` + toleranci | Ano (pouze release režim) |

Vyžaduje `fetch-depth: 0` — kontrola rozdílu hodnot porovnává `en.json` s merge base.

**Dva režimy (od 2026-11-13).** Feature PR přidává nebo přepisuje klíče v `en.json` (a
`bin/cli/locales/en.json`) a neupravuje žádné jiné locale; `check:pr-derived-paths` (job
`pr-test-policy`, rodina `config/quality/derived-paths/translation.json`) selže, pokud to feature PR
udělá. Ostatní locale se doplní jednou za release pomocí `release:refresh-derived`, který volá
`syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (přidá chybějící klíče, odstraní vypuštěné,
označí překlady přepsané angličtiny pomocí `rewrittenSinceRef`, přeloží), nebo pomocí překladatelské
vlny. Kontroly načítají režim ze souboru `scripts/check/lib/gateMode.mjs`: v režimu `pr` (feature PR,
`merge_group`, `omni-queue/**`) výše uvedené kontroly pro release režim vypíšou `SKIP reason=pr-mode` a
skončí s kódem 0; v režimu `release` (release PR, push do `main`, `workflow_dispatch`, lokální běhy)
jsou stejně přísné jako dříve a v release PR dostávají kontroly zohledňující rozdíly
`BASE_REF=origin/main`, takže posuzují každý klíč, který cyklus přidal nebo přepsal. Verdikt feature PR
si můžete lokálně zobrazit pomocí `--mode=pr`.

PR, které v režimu `pr` stále mění katalogy locale (překladatelská vlna, obnovení release,
oprava pouze překladu), se nepřeskočí: `check-key-completeness` posuzuje každý změněný katalog
vůči stejnému katalogu na merge base (`scripts/i18n/lib/touched-catalogs.mjs`) a selže, pokud katalog
ztratil klíč, který `en.json` neobsahuje, skutečný překlad se změnil na značku `__MISSING__:`
nebo na anglický text, případně hodnota již neinterpoluje placeholdery či tagy anglického řetězce,
který PR nezměnilo. Nový katalog v PR musí obsahovat celou sadu klíčů z `en.json`. Tím je pro
katalogy, kterých se PR dotkne, pokryto to, co by kontrolovaly kontroly poměru a shody CLI.

Jednotkové testy shody locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) používají stejné režimy prostřednictvím
`tests/_helpers/localeParityMode.ts`: v režimu `pr` přeskočí ověřování shody klíčů a ponechají
na obnovení release kontrolu shody placeholderů u klíčů, jejichž angličtina se od merge base změnila
(u všech klíčů, pokud mělký checkout úlohy jednotkových testů k merge base nemá přístup). Tento
helper je **jediné** schválené podmíněné přeskočení podle režimu:
`check:test-masking` počítá `.skip(` a `{ skip: true }`, nikoli však vypočtenou hodnotu
`{ skip: "<reason>" }`, kterou vrací, takže `tests/unit/locale-parity-mode.test.ts` pevně určuje seznam
testů, které jej smějí používat — přidání dalšího testu je upravením tohoto seznamu, které podléhá
revizi.

#### `check-ui-value-drift` — kontrola zastaralých překladů

Odhaluje jedinou regresi i18n, kterou ostatní kontroly strukturálně nedokážou zachytit: anglická
hodnota se přepíše, ale překlady odvozené z _předchozí_ angličtiny zůstanou beze změny, takže
uživatelé v jiných jazycích dál čtou přesvědčivě formulovaný, nyní nesprávný text.

Tato kontrola byla skutečně nasazena. `oauthModal.googleOAuthWarning` byl přepsán při zavedení
pomocníka pro přihlášení Antigravity (#5203); **39 ze 43 locale** ponechalo text, který operátorům
říkal, aby „zkopírovali celou URL a vložili ji níže“ — postup, který u tohoto poskytovatele nelze
dokončit. Zůstalo to bez povšimnutí až do #8463, protože:

- `sync-ui-keys` doplňuje pouze klíče, které **chybí**, nikdy klíče, které jsou **zastaralé**;
- `check-ui-keys-coverage` počítá přítomnost klíče, takže zastaralý překlad považuje za pokrytý;
- `check-translation-drift` sleduje dokumentační zrcadla `docs/i18n/<locale>/**.md` —
  nikdy nečte `src/i18n/messages/*.json`. Spouští se v jobu `docs-sync-strict`: na PR je pouze
  informativní, při pushi a v nočních bězích je přísná; překladatelská vlna aktualizuje zrcadla,
  nikoli feature PR.

**Sleduje rozdíly, nikoli baseline.** Porovnává `en.json` na merge base s
pracovním stromem; u každého klíče, jehož anglická hodnota se změnila, je překlad v každém
locale, který zůstal nedotčený, zastaralý. Tím se záměrně **zmrazuje předchozí dluh** —
z rozdílu nelze zjistit, ze které staré angličtiny dlouhodobý překlad pocházel, takže kontrola
posuzuje pouze to, čeho se dotýká aktuální změna. Alternativa (baseline s hashem pro každý klíč)
by stála přibližně 600 KB generovaného souboru, tedy 3× více než největší existující baseline,
a měnila by se při každém i18n PR.

Lze to splnit dvěma způsoby:

1. aktualizovat dotčené překlady, nebo
2. nastavit je na `__MISSING__:<new english>` — runtime pak poskytne opravenou angličtinu
   (`src/i18n/request.ts::deepMergeFallback`, #7258) a klíč zařadí do fronty k překladu.

Pokud se změnil **význam** řetězce, upřednostněte **přejmenování klíče**: nový klíč nemůže
převzít zastaralý překlad. Tento postup použil #8463.

```bash
npm run i18n:check-value-drift          # přísná kontrola (spouští ji CI)
npm run i18n:check-value-drift:warn     # pouze výpis
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Při nemožnosti načíst základní katalog (mělký klon bez base ref) končí s kódem 0 a
`SKIP reason=base-unresolved`, stejně jako `check-openapi-breaking`. Pouze v release režimu:
feature PR přepíše angličtinu a tím skončí; obnovení v rámci release označí překlady, které po
sobě zanechalo
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, stejná funkce
`findStaleTranslations`).

### Úloha: `i18n`

Kompletní matice validace i18n (jedna úloha pro každé locale). Celá úloha je pouze informativní.

| Skript                          | Ověřuje                           | Blokující                                                          |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------ |
| `validate_translation.py quick` | Úplnost překladu pro každé locale | **Pouze informativní** (`continue-on-error: true` pro celou úlohu) |

### Úloha: `pr-test-policy`

Spouští se pouze pro pull requesty.

| Skript                 | Ověřuje                                                                                                                                       | Blokující |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PR, které mění produkční kód v `src/`, `open-sse/`, `electron/` nebo `bin/`, musí obsahovat nové nebo aktualizované testy (tvrdé pravidlo #8) | Ano       |
| `check:test-masking`   | Změněné testovací soubory nesnižují celkový počet asercí ani nepřidávají tautologie `assert.ok(true)`                                         | Ano       |
| `check:pr-evidence`    | Tělo PR uvádí důkazy z testů/VPS pro danou změnu (mechanizuje tvrdé pravidlo #18 vyhledáváním v textu PR — křehké, viz backlog)               | Ano       |

### Úloha: `test-vitest`

Spouští se po `build`. Při selhání blokuje sloučení.

| Sada             | Ověřuje                                                     | Blokující                                                                                                        |
| ---------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 nástrojů), autoCombo, cache — runner vitest | Ano                                                                                                              |
| `test:vitest:ui` | Testy komponent UI — runner vitest                          | **Blokující** — předchozí selhání jsou výslovně vyloučena v `vitest.config.ts`; nová selhání úlohu ukončí chybou |

### Úloha: `test-doc-pinned`

Spouští se pro pull request bez kódu, který mění dokumenty nebo katalogy zpráv
(`code != 'true'` a `docs == 'true'` nebo `i18n == 'true'`). Při selhání blokuje sloučení
(vstupní podmínka `pr-without-code`, která odpovídá podmínce `if` této úlohy).

Takový PR přeskočí unit, Vitest a integrační úlohy, ale některé testy čtou dokument nebo
katalog jako soubor (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 28. 11. 2026 se spouštěly pouze v dávce omni-queue, kde PR
s dokumentací, který jeden z nich rozbil, způsobil označení celé dávky jako neúspěšné.

| Skript                                        | Funkce                                                                                                                                         |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Vypíše sledované testovací soubory, které uvádějí změněný dokument nebo katalog, případně adresář, který jej obsahuje                          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Spustí tento seznam pomocí příkazů z `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` a `test:vitest:ui`, načtených z `package.json` |

Změněné soubory se načítají z merge commitu pull requestu: první rodič proti merge
(`git diff --name-only --no-renames HEAD^1 HEAD`), tedy to, co PR mění nad tipem základní
větve, včetně obou cest při přejmenování. Úloha nepojmenovává žádný event SHA ani nic
nestahuje a selže, pokud checkout není merge se dvěma rodiči.

Test pojmenuje soubor pomocí literálu cesty, importu (relativního nebo přes aliasy `@/` a
`@omniroute/open-sse/`) nebo šablony s interpolací, u níž se započítává statický adresář
(`docs/i18n/${locale}/...` tedy označuje `docs/i18n`). Sleduje se jedna úroveň pomocných
modulů: netestovací modul pod `tests/` nebo `scripts/`, který pojmenuje změněný soubor,
připne každý test, který jej importuje nebo uvádí jeho cestu. Výběr raději spustí test navíc.
Soubor, který neshromáždí žádná sada této úlohy (e2e specifikace nebo test podsouboru), se
uvede v souhrnu úlohy, ale nespustí se.

Prázdný výběr ukončí úlohu před jakoukoli instalací. Pokud jsou v diffu změny kódu, úloha se přeskočí:  
jednotkové, Vitest a integrační úlohy spouštějí každý test.

Co výběr stále nedokáže rozpoznat, a proto se stále spouští pouze v dávce:

- dokument dosažený přes dva nebo více pomocných modulů (pomocník pomocníka);
- dokument načtený skriptem, který test spouští bez uvedení cesty ke skriptu jako literálu,
  nebo modulem v `src/` či `open-sse/`, který test importuje.

### Noční workflow (plánované, nezávazné)

Tyto workflow se spouštějí podle plánu cron (a pomocí `workflow_dispatch`), nikdy ne při PR. Všechna jsou nezávazná.

| Workflow               | Ověřuje                                                                                                                                                           | Blokování     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | testy vlastností fast-check s náhodným seedem + vysokým počtem spuštění                                                                                           | **Nezávazné** |
| `nightly-resilience`   | kontrolu růstu haldy, chaos injekci chyb, zátěžové testy a testy dlouhodobé zátěže pomocí k6                                                                      | **Nezávazné** |
| `nightly-llm-security` | ochranu před injekcí promptfoo (blokovací režim) + sondy garak (přeskočeno bez tajného klíče poskytovatele)                                                       | **Nezávazné** |
| `nightly-schemathesis` | fuzzování kontraktu OpenAPI (schemathesis) vůči běžícímu OmniRoute pomocí `docs/openapi.yaml` — odhaluje porušení specifikace / neošetřené chyby 500 (Fáze 8 B.4) | **Nezávazné** |
| `nightly-mutation`     | skóre mutačního testování v rychlé jednotkové větvi — přeživší mutanti odhalují slabá tvrzení                                                                     | **Nezávazné** |
| `nightly-compat`       | matici kompatibility enginu Node napříč podporovanými rozsahy `engines.node`                                                                                      | **Nezávazné** |

Výkonnostní základní hodnoty (halda, TTFB, doba sestavení) se zaznamenávají, ale nejsou blokující: viz [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fáze rychlosti (2026-08-30 → v4.0 LTS): každá základní linie se uvolnila o 20 %

Rozhodnutí vlastníka (2026-08-30): až do modularizace v4.0 záleží na rychlosti přepravy více než na udržení dluhové hranice. Každý** číselné** základní linie ráčny byla uvolněna o 20 % při jednom auditovatelném průchodu a fáze je deklarována v `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Co se změnilo                                                                                                                                                                                          | Kde                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — nižší-je-lepší počty × 1,2, vyšší-je-lepší procenta ÷ 1,2 (minimální hranice pokrytí 60 zachována, `eslintErrors` zůstane 0, `eslintWarnings` 0 → 20 % počtu zmrazených potlačení) | `quality-baseline.json` (`_relax_velocity_2026_08_30` seznam poznámek vždy před → po)                  |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, každý `frozen[*]` / `testFrozen[*]` řádek cap × 1.2                                                                                                                                  | `file-size-baseline.json`                                                                              |
| počet na soubor / na kód TS × 1.2                                                                                                                                                                      | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` se stává poradním, zatímco `_policy.requireTighten === false`                                                                                                                      | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| noční pauzy `bank-ratchet-shrinks` (to by naklonilo měřené smrštění a vrátilo by světlou výšku)                                                                                                        | `.github/workflows/nightly-release-green.yml`                                                          |

Seznamy povolených (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) jsou** ne** rozpočtů a nebyly dotčeny. Brány politiky Pass/fail (tajemství, pravidla SQL, smlouva docs/env, parita i18n, testy jednotek) se nezměnily — červený test je stále červený test.

**Nástroje**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednorázová relaxace (`scripts/quality/relax-baselines.mjs`); odmítne běžet dvakrát se stejnou poznámkou.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — změří každé numerické hradlo stejně jako CI a vypíše zbývající světlou výšku na bránu (`scripts/quality/baseline-headroom.mjs`). Noční úloha `baseline-headroom` publikuje tabulku v souhrnu běhu pracovního postupu a nahraje svou sestavu JSON/Markdown jako `baseline-headroom-<run_id>`, uchovanou po dobu 90 dnů. Varovné a kritické řádky identifikují brány do 10 % od jejich horní hranice nebo již přes ni. Prohlédněte si tyto zprávy jako včasné varování před vyčerpáním rozpočtů; prohlédněte si poznámky `_rebaseline_*` provinivší se brány. Úloha již nevytváří ani neaktualizuje trvalý problém; #12149 zachovává dřívější historii sestav.

**Režim nového kódu (Clean-as-You-Code) — od 30. 8. 2026, pouze rychlá cesta PR**

Při událostech `pull_request` `quality.yml` přechází `--base-ref <PR base SHA>` na `check:file-size`, `check:complexity-ratchets` a `check:dead-code`. Pro `check:complexity-ratchets` a `check:dead-code` brána porovnává HEAD se slučovací bází** omezeno na soubory, kterých se PR dotkl** (`scripts/check/newCodeMode.mjs`: slučovací základna je zhmotněna v jednorázovém `git worktree`, tam běží ESLint/knip a na HEAD se počty na soubor liší):

- **blokování** — PR přidal porušení cyclomatic/cognitive nebo mrtvý export v souborech, které změnil (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` v protokolu);
- **poradní** — globální součet vs. zmrazená základní čára. Zděděný drift nikdy nezčervená nevinný PR; drift je znovu zmražen při odsouhlasení uvolnění a sledován pracovním prostorem.

`check:file-size` používá základní referenci na základě svých vlastních podmínek (`scripts/check/check-file-size.mjs`, #8522): kontroluje každý zdrojový a testovací soubor ve stromu, přečte počet řádků každého z nich na základně PR pomocí `git show` a soubor selže pouze tehdy, když překročí větší ze svého základního stropu (`frozen` / `testFrozen` nebo `cap` / `testCap` ) a jeho velikost je mimo základní linii. Soubor, který se již unesl na základně, proto nikdy nezčervená nevinné PR.

`check:boundary:ratchet` aplikuje stejné pravidlo na své jediné číslo (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): u událostí PR jak rychlá brána `quality.yml`, tak úloha `ci.yml` lint předají PR base SHA, základní potvrzení je měřeno z exportu `git archive` a PR selže pouze tehdy, když počet jeho hran `open-sse → src` překročí větší z `metrics.boundaryOpenSseToSrc` a počet na základně. Posun základny nad stropem je hlášen (`base drift herdado`), ale nikdy nezčervená nevinný PR; push → main udržuje absolutní strop a neřešitelný základní SHA se k němu vrátí s varováním. Při relativním selhání brána vypíše až deset hran importu, které v základu chybí, jako `[boundary] new edge: <from> → <to>` před verdiktem a oznámí, kolik jich vynechala. V akcích GitHub každá uvedená hrana také vytváří chybovou anotaci spojenou s importovaným souborem, když se jeho cesta vejde do limitu zobrazení 200 znaků a neobsahuje žádnou starší značku příkazu pracovního postupu `##[`.

Kandidát na omni-queue (posunutí do `omni-queue/**`, viz [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) má stejné zacházení jako požadavek na stažení: oba pracovní postupy předají kandidátskou základnu (`needs.changes.outputs.candidateBase`) jako `--base-ref` a `check:ts7-diagnostics-ratchet` běží také proti němu. Pro dvě brány nového kódu je základem porovnání samotný SHA, nikoli první rodič nejvyššího začlenění, takže je posuzován každý požadavek na stažení dávky.

`workflow_dispatch` běží, release-green sweep a noční práce s rezervou nemají základ PR a udržují absolutní (globální) srovnání. Pokrytí, duplikace a typové pokrytí zatím zůstávají globální (jejich nástroje nevytvářejí levně rozdíl na soubor) kandidáty — na stejnou léčbu.

**Uzavření fáze ve verzi 4.0 (LTS = těsnější než předtím, ne „návrat k normálu“)**

1. Na čistém tipu `release/v4.0.0` : `npm run quality:headroom --json` pro záznam, poté `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — každé základní linie klesá na naměřenou hodnotu.
2. Odstraňte `_policy` ze `quality-baseline.json` (znovu vyzbrojte `--require-tighten` a noční bankovnictví), obnovte `THRESHOLD = 36` (nebo vyšší) v `check-openapi-coverage.mjs`.
3. Tam, kde se modularizace vyplatila, zpřísněte nad míru: velikost souboru `cap` zpět na 1000 (nebo 800), úrovně pokrytí + 5, mrtvý export 0 pro modularizované balíčky.

## Základna ratchetu (`quality-baseline.json`)

Ratcheting engine (`scripts/quality/check-quality-ratchet.mjs`) načítá `quality-baseline.json`
a porovnává jej s čerstvě shromážděným souborem `quality-metrics.json`. Jakákoli metrika, která se
zhorší nad svou epsilon, způsobí selhání sestavení. V `ci.yml` se engine spouští dvakrát, nad
navzájem disjunktními částmi základny: `--only coverage.` v `test-coverage` a `--except coverage.`
v `quality-gate` (viz
[Čítač pokrytí se spouští v `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktuálně sledované metriky:

| Metrika               | Směr   | Význam                            |
| --------------------- | ------ | --------------------------------- |
| `eslintWarnings`      | `down` | Počet varování ESLintu nesmí růst |
| `coverage.statements` | `up`   | Pokrytí příkazů nesmí klesnout    |
| `coverage.lines`      | `up`   | Pokrytí řádků nesmí klesnout      |
| `coverage.functions`  | `up`   | Pokrytí funkcí nesmí klesnout     |
| `coverage.branches`   | `up`   | Pokrytí větví nesmí klesnout      |

Pro aktualizaci základny po skutečném zlepšení:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Příznak `--update` zapíše aktuálně naměřené hodnoty do `quality-baseline.json`.
Započítání zlepšení je práce pro release/nightly, nikoli pro feature PR: `--require-tighten`
(Fáze 6A.5) selže při nezapočítaném zlepšení pouze v release režimu (push, schedule, release PR,
lokální spuštění). Ve feature PR (režim brány `pr`) zlepšení vypíše jako informaci a
projde; regrese selže v obou režimech. Během fáze velocity je všude pouze informativní
(`_policy.requireTighten: false`). Viz
[Generované soubory a odvozené základny zapisované při release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: frekvence aktualizace a ruční spuštění

**Rozsah.** U pull requestu (`CODEQL_RATCHET_SCOPE: auto` v `ci.yml` → `quality-gate` a
`quality.yml` → `lint-guard`) brána posuzuje, co PR zavádí: otevřená upozornění CodeQL z vlastní
analýzy PR (`refs/pull/N/head`, při commitu HEAD), jejichž číslo upozornění není otevřené ve
větvi base. Selže pouze tehdy, když PR zavede alespoň jedno upozornění a počet upozornění v base
plus nově zavedená upozornění překročí `metrics.codeqlAlerts.value`. Na analýzu HEAD čeká až
`CODEQL_RATCHET_WAIT_SECONDS` (v obou workflow 900; `--wait` má přednost), přičemž dotazování
probíhá každých 60 s. Chyba 5xx se jednou zopakuje. Pokud analýza neexistuje nebo nastane jiná
chyba API, vrátí se k níže uvedenému release rozsahu a tuto skutečnost uvede v logu. Pokud je
base již nad limitem, rozsah PR vypíše na kontrole PR anotaci `::warning` („release over the CodeQL ceiling: N > M“), aniž by PR selhalo. Verdikt PR lze lokálně zopakovat pomocí
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kde release rozsah blokuje.** Release rozsah počítá otevřená upozornění výchozí větve
vůči limitu. Blokuje pouze push do `main`: `ci.yml` a `quality.yml` se při pushi spouštějí
jen pro `main` a `omni-queue/**`, krok má pro kandidáta omni-queue nastaveno
`continue-on-error` a Release-Green jej zaznamená jako položku DRIFT, která nikdy neotevře
base-red. Před větví `main` tedy překročení limitu releasu nic neblokuje: dvě PR, z nichž každé
přidá jedno upozornění do base s hodnotou 5, obě projdou a release dosáhne hodnoty 7 bez
červené kontroly, pouze s `::warning` u pozdějších PR. Volitelný
`validate-release-green.mjs --codeql-hard` (ve výchozím nastavení vypnutý; záleží na rozhodnutí
vlastníka) označí naměřený počet nad limitem jako HARD, čímž otevře problém base-red, který
zablokuje slučování. Přeskočené měření zůstává DRIFT. Jeho zapnutí v
`nightly-release-green.yml` také vyžaduje `security-events: read` a `GH_TOKEN` v ověřovacím
kroku. Bez nich ratchet měření přeskočí a položka ohlásí „not measured“.

Release rozsah čte **stav repozitáře, aktualizovaný podle plánu — nikoli pro každé PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` hlásí
`state: configured`, `schedule: weekly`: skenování GitHubu pomocí default-setup, nikoli analýzu
při každém pushi. Důsledek: po sloučení PR, které OPRAVÍ upozornění, release rozsah stále čte
starší, vyšší počet, dokud se nespustí další plánovaný sken. Otevřená PR se posuzují v rozsahu
PR, takže zastaralý počet releasu již nezpůsobí jejich red.

**Ruční aktualizace**: `gh workflow run codeql.yml --ref release/vX.Y.Z` znovu spustí
analýzu a během několika minut znovu publikuje upozornění. Nejprve si přečtěte
`.github/workflows/codeql.yml` — jeho hlavička vysvětluje, že je pouze
`workflow_dispatch` **protože je v konfliktu s „default setup“ GitHubu**
(`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Obnovení triggerů `push`/`pull_request`/
`schedule` vyžaduje **nejprve zásah vlastníka**: Settings → Code security →
CodeQL: Default → Advanced. Bez tohoto přepnutí nepřidávejte trigger `schedule:` — vedlo by to
pouze k neúspěšným běhům.

**Po poklesu počtu zpřísněte základnu** — `node scripts/check/check-codeql-ratchet.mjs
--update` zapíše nový naměřený počet do `quality-baseline.json` →
`metrics.codeqlAlerts.value`, takže ratchet nebude tiše povolovat regresi zpět ke starému
limitu. Praktický příklad (2026-09-02/03): PR #12502 opravilo 7 skutečných upozornění
(13 → 6 naměřených otevřených); PR #12530 zpřísnilo zmrazenou základnu z 11 → 6, aby
odpovídala; zbývajících 6 bylo následně zamítnuto s odůvodněním u každého upozornění až na
0 otevřených.

**O zamítnutích rozhoduje operátor (Hard Rule #14)** — nikdy nezamítejte upozornění
CodeQL bez zaznamenání technického odůvodnění v komentáři k zamítnutí: `won't fix` pro
požadavek upstreamového protokolu, `used in tests` pro testovací přípravek, `false positive`
pro falešně pozitivní nález způsobený sanitizérem, který CodeQL nedokáže rozpoznat (precedens:
`docs/security/ERROR_SANITIZATION.md`).

---

## Zásady opakování testů (WS5.4, v3.8.49)

Opakování se řídí jednotlivými testovacími běžci, nikdy nejde o globální pravidlo — globální opakování by skutečné regrese proměnilo v neviditelné náhodné chyby:

| Běžec            | Zásada                                                                                                                                   | Proč                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` pouze v CI, s `trace: on-first-retry`                                                                                       | Načasování prohlížeče/sítě je skutečně nedeterministické; jakékoli opakování se stopou promění náhodnou chybu v diagnostikovatelný artefakt |
| Vitest           | ŽÁDNÉ globální opakování. Prokazatelně nestabilní test dostane explicitní opakování pro daný test (viditelné v diffu, kontrolované v PR) | Seznam karantén zůstává v repozitáři, nikdy není neprůhledný                                                                                |
| node:test (unit) | ŽÁDNÉ opakování, nikdy                                                                                                                   | Nestabilní unit test je chyba v testu — opravte ho, nespouštějte ho znovu naslepo                                                           |

Cílové SLO po zavedení telemetrie náhodných chyb (WS5.2/5.3): <1% míra náhodných chyb na test
(prahová hodnota pro okamžitou opravu), ≥95% úspěšnost na pipeline. Referenční hodnoty z oboru —
znovu je kalibrujte podle vlastních měření.

## Posun západky na úrovni releasu (WS5.5, v3.8.49)

Když dojde k regresi západky (velikost souboru, složitost, varování eslint) na ČISTÉM vrcholu
releasu — tj. regresi způsobila KOMBINACE mergů a žádný jednotlivý PR ji nereprodukuje
ve své vlastní větvi — náprava náleží **kapitánovi releasu, jednorázově, ve větvi
releasu**: upřednostněte extrakci/refaktoring; novou základní hodnotu nastavte pouze se
zdokumentovaným odůvodněním. Nikdy nepřenášejte kombinovaný posun na PR přispěvatele
a nikdy nenastavujte novou základní hodnotu pro jednotlivé PR (tím by se skryly skutečné regrese).
Nejprve rozlište příčinu: před předpokladem, že ji způsobil váš PR, reprodukujte červený
stav proti čistému vrcholu v průzkumném worktree.

## Generované soubory a odvozené baseline (zapisované při vydání)

Plán 2026-11-13 („odvozená čísla a texty se vyhodnocují až při vydání“): PR s funkcí mění
**zdroj** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog dovedností,
katalog bezplatné úrovně, novou e2e specifikaci. Negeneruje znovu soubory vypočítávané z tohoto
zdroje a nezapisuje naměřené zlepšení do baseline. Tyto soubory se přepisují jednou, pomocí
obnovení vydání (`release:refresh-derived`) nebo nočního refresh PR. Předtím každé sesterské
PR obsahovalo vlastní regenerovanou kopii a dostávalo se do konfliktu s následujícím mergem
(2026-11-13: 30 z 321 otevřených PR přepisovalo `PROVIDER_REFERENCE.md`, 26–28 přepisovalo
diagramy v README).

**Kontrola.** `check:pr-derived-paths` (úloha `pr-test-policy`) selže u PR s funkcí, které se dotkne
souboru ze skupiny v `config/quality/derived-paths/`:

| Skupina     | Soubory                                                                                                                                                                                                                                                     | Přepisováno pomocí                                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvanáct generovaných SVG v README; `skills/*/references/**`; soubory `SKILL.md`, které nemají vlastní blok | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                           | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Autoři (`release/v*`, `chore/derived-*` a pro baseline `chore/bank-ratchet-*`) jsou z kontroly
vyjmuti; stejně tak PR, které mění pouze jednu skupinu a její související soubory (pro
`generated`: generující skripty, jejich testy, vstupy agentních dovedností — `src/shared/constants/agentSkills.ts`,
ručně psanou dokumentaci v `skills/**`, `docs/openapi.yaml` — a `changelog.d/**`), například
změnu rozvržení hero sekce s jejími regenerovanými SVG nebo opravu dovedností, jejíž test čte
regenerované soubory `SKILL.md`. Soubor `SKILL.md` s ručně psaným blokem
`<!-- skill:custom-start -->` do této skupiny nepatří: jeho vlastní blok zůstává upravitelný
společně s funkcí.

Úklid osiřelých souborů se také neposuzuje podle skupin: PR může odstranit
`docs/i18n/<locale>/<doc>`, pokud výchozí stav při merge obsahoval toto zrcadlo a `<doc>` již
v hlavě PR neexistuje, a může upravit `.i18n-state.json` pouze za účelem odstranění takových
dokumentů ze `sources`. Kontrola uvádí tyto soubory pod položkou `orphan-cleanup`. Odstranění
zrcadla dokumentu, který stále existuje, zůstává porušením: žádný jiný pipeline tento stav
nesleduje a zrcadla `llm.txt` a `CHANGELOG.md` mají vlastní autory.

**Kontroly podle režimu brány** (`scripts/check/lib/gateMode.mjs`; pomocník
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontrola                                                                          | `release` (push, plán, release PR, lokálně)                        | `pr` (feature PR, queue batch)                                                                                                                                                                                     |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                         | každá dovednost se musí rovnat výstupu generátoru                  | pouze dovednosti, jejichž vygenerovaný text (mimo vlastní blok) nebo `references/` PR upravuje; jinak `SKIP reason=pr-mode`                                                                                        |
| `check:generated-artifacts` (README SVG + časování e2e; vyžaduje úplnou historii) | každý SVG odpovídá svému generátoru; každý spec má záznam časování | pouze artefakty, které PR upravuje; u ostatních `SKIP reason=pr-mode`; bez základu rozdílů → každý artefakt je posouzen (fail-closed)                                                                              |
| Testy porovnání bajtů SVG v README (`tests/unit/docs/readme-*-svg.test.ts`)       | každý SVG                                                          | pouze SVG, který PR upravuje, pokud se podaří vyřešit základ; `test-unit` má povrchní checkout PR bez základu, takže test přeskočí s `SKIP reason=base-unresolved` a porovnání provede `check:generated-artifacts` |
| Úplnost časování e2e (`tests/unit/balance-e2e-shards.test.ts`)                    | každý spec má záznam                                               | stejné pravidlo jako u testů SVG (nový spec se spustí s mediánovou váhou)                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                                     | nezaknihované zlepšení skončí chybou (mimo `_policy`)              | zlepšení se nahlásí, nikdy však nevede k chybě; regrese stále skončí chybou                                                                                                                                        |

Režim release zachovává verdikty, návratové kódy a zprávy, které tyto kontroly měly před rozdělením; přidán je nanejvýš
jeden řádek s názvem vyřešeného režimu (`[agent-skills-sync] mode=release (auto: local run)`).
Testy se přeskočí pomocí volby `{ skip: releaseOnlyUnlessTouched(...) }` node:test, kterou
`check:test-masking` uvádí v bloku pouze pro reportování (nejde ani o `.skip(`, ani o `{ skip: true }`, takže
se nepočítá jako tvrdý skip). `check:generated-artifacts` se spouští tam, kde lze vyřešit základ: v úloze
`lint` (`fetch-depth: 0`), hned po `check:agent-skills-sync`. Lokálně
`npm run check:generated-artifacts -- --mode=pr` zobrazí, co tento krok v PR posuzuje. Křížová kontrola
celkového počtu providerů v `check:docs-counts` („Provider reference total (doc vs live modules)“) je součástí
brány počtů a řídí se vlastními režimy této brány.

Záměrně nejsou součástí žádné skupiny: soubory zásad, o kterých rozhodují lidé (`gate-manifest.json`, seznamy povolených,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), a limity, které
feature PR může upravovat společně s kódem (`quality-baseline.json` – položky metrik, základní hodnoty
pro typecheck/velikost souborů/komplexitu, `eslint-suppressions.json` — ořezávané během pre-commit
spuštění ESLint, když PR opraví zmrazené porušení). `src/i18n/routeNamespaces.generated.json` je také
vygenerovaný, ale ve feature PR zůstává: aplikace jej importuje za běhu, takže nemůže čekat na obnovení.

## Ukládání snížení západek — směr dolů (#8584)

Západka je automatická pouze napůl, a navíc jde o nesprávnou polovinu. **Zvýšení** limitu je
ruční úprava JSON, která trvá deset sekund a představuje nejrychlejší způsob, jak odblokovat
červený PR. **Snížení** vyžaduje, aby někdo spustil `--update` a výsledek commitnul — a dokud
nebyla nasazena úloha `bank-ratchet-shrinks`, žádný workflow ji nespouštěl. Naměřený důsledek
(2026-07-25): 18 zmrazených souborů již bylo na úrovni limitu 800 řádků pro nové soubory nebo pod ní,
přičemž nejhorší případ dosahoval 132× (`src/shared/validation/schemas.ts`, 19 řádků s limitem 2,523);
strop složitosti se v průběhu přibližně 37 poznámek o změně základní hodnoty posunul
z `1794 → 2169`, přičemž nastalo právě jedno snížení (−1); a text „zpřísnit pomocí `--update`
v příštím cyklu“ byl zapsán 31krát a dodržen jednou. Limit, který přetrvá kód, jenž byl
důvodem jeho vzniku, tiše mění každý dokončený rozklad na rezervu pro růst pro kohokoli,
kdo soubor upraví jako další.

`nightly-release-green.yml` → úloha **`bank-ratchet-shrinks`** tuto smyčku uzavírá:

|                |                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------- |
| Spouští se při | `schedule` (3×/den) + `workflow_dispatch` — záměrně **nikoli** při `push`                                        |
| Měří           | nejvyšší `release/vX.Y.Z`, se stejným rozlišením a ochranou proti vložení jako `release-green`                   |
| Zapisuje       | `check:file-size --update` a `check:complexity-ratchets --update` (obojí svou konstrukcí umožňuje pouze snížení) |
| Ověřuje        | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Dodává         | jeden vždy aktuální PR proti větvi releasu — aktualizovaný vynuceně, nikdy nevytvářený opakovaně                 |

Ukládání se provádí dávkově, nikoli při každém pushi, protože nemá žádné požadavky na latenci
(uložení snížení do 8 hodin je v pořádku), zatímco spuštění při každém mergi by během slučovacích
kampaní opakovaně sestavovalo větev PR a pokaždé platilo za úplný průchod ESLintem. Detekce
zůstává navázána na push (`release-green`); dávkově probíhá pouze ukládání.

### Bezpečnostní ověřovač

Úloha zapisuje do základních hodnot bez dozoru, takže přijatelnost tohoto postupu zajišťuje
`verify-ratchet-bank.mjs`. Porovná strom po provedení `--update` se stavem `HEAD` a **ukončí úlohu
předtím, než existuje jakýkoli commit** — bez otevření PR — pokud každá změna není jednou z následujících:

- číselná položka `frozen` / `testFrozen` byla **snížena** nebo **odebrána**
- `complexity-baseline.json` → `count` bylo **sníženo**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` bylo **sníženo**

Cokoli jiného selže: zvýšení čísla, přidání položky, změna `cap`/`testCap` nebo
odstranění/přepsání poznámky `_rebaseline_*` (tyto poznámky tvoří auditní stopu vysvětlující,
proč každý strop existuje, a jsou uloženy uvnitř stejného objektu `frozen` jako položky souborů).
Bot, který by mohl zvýšit limit, by byl jednoznačně horší než současný stav. Ochrana proti regresi:
`tests/unit/verify-ratchet-bank.test.ts`.

Úloha nikdy neprovádí push do `release/*` — PR merguje člověk, takže nesprávné měření
nemůže být začleněno bez kontroly.

## Zásady seznamu povolených

Každá brána, která nemůže selhat na již existujících porušeních, používá zmrazený seznam povolených (např. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Zásadou je:

**Opravte hlavní příčinu; použijte seznam povolených pouze v případě, že porušení již existuje a nelze jej opravit ve stejném PR.**

Při přidávání záznamu do seznamu povolených:

1. Přidejte komentář s odůvodněním.
2. Uveďte problém se sledováním (např. `// #3498 — Phase 2 feature, not yet implemented`).
3. Odstraňte záznam ve stejném PR, který opravuje porušení — zastaralý záznam, který již nepotlačuje aktivní porušení, je sám o sobě vadou (po implementaci zastaralého vynucení 6A.3 selže brána na osiřelém seznamu povolených položek).

Dělat** ne** přidejte položky seznamu povolených, aby testy prošly rychleji. Zelená brána s rostoucím seznamem povolených je falešným pocitem kvality.

### Když na vašem PR selže brána

1. **Pozorně si přečtěte výstup brány** — vám přesně řekne, který soubor nebo symbol porušil pravidlo.
2. **Opravte porušení** — většina bran jsou deterministické kontroly souborového systému, které projdou, jakmile je kód správný.
3. **Pokud porušení již existuje** (tj. nezavedli jste to, ale brána to nyní pokrývá): přidejte položku seznamu povolených s komentářem odůvodnění a problémem se sledováním.
4. **Pokud je brána ráčna** (pokrytí, varování ESLint, duplikace, složitost): vaše změna metriku zhoršila. Opravte základní problém nebo (zřídka) spusťte `npm run quality:ratchet -- --update` pokud je změna záměrná a snížení metriky je přijatelné — ale v popisu PR zdokumentujte proč.
5. **Poradní brány** (`continue-on-error: true`) jsou informační —, neblokují sloučení, ale objevují se v souhrnu CI. Každopádně je opravte.

---

## Přidání nové kontroly

1. Vytvořte `scripts/check/check-<name>.mjs` (nebo `.ts`). Kontroly zásad končí s kódem 0/1.
   Západkové kontroly zapisují metriku do `quality-metrics.json` prostřednictvím `collect-metrics.mjs`.
2. Přidejte `"check:<name>": "node scripts/check/check-<name>.mjs"` do `package.json`.
3. Zapojte ji v `.github/workflows/ci.yml` do příslušné úlohy
   (zásady → `lint` nebo `docs-sync-strict`; západka → `quality-gate`).
4. Pokud používá seznam povolených výjimek, aplikujte `reportStaleEntries()` z
   `scripts/check/lib/allowlist.mjs`, aby byly zastaralé položky automaticky detekovány.
5. Napište test v `tests/unit/build/`, který pokryje detekční logiku kontroly.
6. Aktualizujte tento dokument (přidejte řádek do tabulky příslušné úlohy).

---

## Nástroje pro agenty: LSP-in-the-loop (volitelné)

Kromě kontrol CI obsahuje OmniRoute **volitelnou** kostru `agent-lsp`
(soubor `.mcp.json` na úrovni projektu, Fáze 7, Úloha 15). Vytvořením `.mcp.json`
zpřístupníte programovacím agentům jazykový server TypeScript, aby dokázali vyhledat symboly /
diagnostiku **před** zápisem kódu — jde o doplněk ke `typecheck:core` založený na principu „nejprve zkompilovat, potom tvrdit“,
který omezuje chyby způsobené „vymyšlenými symboly“ přímo u zdroje. Záměrně se
nenačítá automaticky (most MCP↔LSP si vybíráte a ověřujete sami); nefunkční položka pouze zaznamená
chybu připojení a nikdy nenaruší relace.

---

## Backlog racionalizace (revize ROI — Fáze 9, vlna 3)

Tento inventář byl porovnán s `ci.yml` dne 2026-06-17 (předchozí verze opomíjela
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Revize ROI porovnané sady
identifikovala následující kandidáty racionalizace. **Sloučení jsou mechanické změny CI;
přepnutí/vyřazení jsou rozhodnutí o zásadách vyhrazená operátorovi.** Níže se zatím
nic neaplikuje.

**Výše rovněž nezdokumentováno** (doplňkové, s nízkou vypovídací hodnotou): úloha
`docs-lint` (markdownlint + Vale, celá úloha `continue-on-error`) a samostatné pracovní
postupy skenerů `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` je v
`quality-baseline.json`, ale v `ci.yml` není napojeno na blokující ratchet — metrika je
v současnosti osiřelá.

### Sloučení / deduplikace (mechanické, s nižším rizikem)

Každý kandidát byl 2026-06-17 ověřen oproti aktuálnímu stavu bran (důvěřuj, ale ověř);
u několika „zřejmých“ sloučení se ukázalo, že skrývají technický dluh, a nejde o
**bezproblémové náhrady**.

- **`check:docs-sync` se spouští dvakrát** — samostatně v úloze `lint` a znovu uvnitř `check:docs-all` (`docs-sync-strict`) a hooku husky pre-commit. ✅ **HOTOVO** — samostatné vyvolání v `lint` bylo odstraněno.
- **Skenování CVE** — ❌ **NEJDE o čisté sloučení.** `audit:deps` blokuje závažná a kritická upozornění (při bězích mimo PR a u pull requestů, které mění manifest závislostí) a neúplné audity napříč všemi pěti zamykacími soubory. `check:vuln-ratchet` (osv) selže při _regresi_ oproti verzi uložené v baseline a v případě potřeby odmítá chybějící měření. Ponechte obojí, abyste zachovali pevný práh závažnosti npm, nezávislé doklady o auditu balíčků a kontrolu baseline OSV.

### Výjimky pro upozornění na závislosti

`config/quality/dependency-audit-exceptions.json` obsahuje upozornění, která
`audit:deps` a `check:vuln-ratchet` dočasně vynechávají, dokud nelze doručit opravu (`scripts/lib/dependency-audit-exceptions.mjs`).
Položka uvádí jeden balíček pod určitou verzí, ID GHSA, na která se vztahuje, vývojové
nadřazené balíčky, které jej smějí vyžadovat, `expiresAt`, sledovací issue a důvod. Položka
platí pouze tehdy, když:

- každá kopie balíčku pod opravnou verzí v daném zamykacím souboru má `dev: true` a je vyžadována pouze uvedenými vývojovými nadřazenými balíčky (produkční cesta způsobí selhání brány);
- upozornění je uvedeno a není kritické (nové nebo kritické upozornění stále blokuje);
- nevypršela a nejnovější vydání v `retireWhenLatest` zatím nezávisí na opravené hlavní verzi.

Přidání nebo prodloužení položky je rozhodnutím vlastníka. Aktuální položka: `tar` pod
8.0.0 (#21921).

- **Detekce cyklů** — ✅ **HOTOVO** (#15159 G-01/G-02). Původní text zde označoval `check:cycles` jako „zelenou, kurátorovanou“ bránu a zdůvodňoval její ponechání jako blokující, protože `check:circular-deps` (dpdm) hlásil 91 cyklů. Tato zelená byla **falešně pozitivní**: `check:cycles` prohledával 5 podadresářů (450 souborů), rozpoznával pouze statické `import|export … from` a zahazoval všechny specifikátory `@/` a `@omniroute/open-sse/`, takže neviděl cykly dynamických importů + aliasů, které v repozitáři převažovaly. Opraveno: brána nyní prochází `src` + `open-sse` (5023 souborů), shromažďuje specifikátory z AST TypeScriptu (takže `import("…")` se započítává, zatímco `typeof import("…")` v typové pozici nikoli) a rozlišuje `paths` v tsconfig. Nachází **14** cyklů, nikoli 0. Protože 14 předem existujících cyklů nelze opravit v PR brány, `check:cycles` je nyní **ratchet** (`--ratchet`, limit `metrics.cycles.value = 14` v `quality-baseline.json`, `direction: down`) — blokuje jakoukoli _regresi_ a počet může pouze klesat. CI spouští `npm run check:cycles:ratchet`. Snižování počtu probíhá v rámci **A-01**. `check:circular-deps` (dpdm) zůstává doplňkovým druhým názorem.
- **Komplexita** — ✅ **HOTOVO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): jeden průchod ESLintem, počítání podle ruleId, takže baseline cyklomatické složitosti + max-lines a kognitivní baseline zůstávají nezávislé; jednotlivé `check:complexity` / `check:cognitive-complexity` zůstávají pro lokální `--update`.
- **Prevence halucinací `/api`** — ✅ **HOTOVO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): jeden inventář FS v `src/app/api`, openapi-routes + docs-symbols stále podávají hlášení nezávisle; jednotlivé kontroly zůstávají pro lokální běhy.
- **`check:node-runtime` se spouští v 11 úlohách** — ⚠️ **nízká návratnost.** Každá je samostatný runner a kontrola trvá <1 s; celková úspora je přibližně 10 s, což je vykoupeno ztrátou levné ochrany v každé úloze. Změna nestojí za související zásahy.
- **`typecheck:noimplicit:core` v CI lint** — ✅ **odstraněno z úlohy lint** (bylo doplňkové s `continue-on-error`); blokující povrch typů tvoří `typecheck:core` + `check:type-coverage`. Lokální skript zůstává zachován.

### Přepnout / rozhodnout (zásady operátora)

- `check:openapi-security-tiers` (doplňková) — ❌ **nelze čistě přepnout.** Končí s kódem 0, ale varuje, že několika routám `traffic-inspector` pod `LOCAL_ONLY_API_PREFIXES` chybí anotace `x-loopback-only: true`. Vynucení vyžaduje nejprve přidat tyto anotace do `openapi.yaml`.
- `typecheck:noimplicit:core` (doplňková) — z velké části ji nahrazuje blokující ratchet `check:type-coverage`. Přepněte ji na ratchet, nebo odstraňte redundantní druhý průchod `tsc`.
- `test:vitest:ui` (nyní **blokující**) — předem existující selhání jsou výslovně vyloučena v `vitest.config.ts` pomocí sledovacích komentářů `// #8618`; nová selhání způsobí neúspěch úlohy.
- `check:secrets` (gitleaks, blokující ratchet zmrazený na 3 zdokumentovaných falešně pozitivních nálezech) — přidejte 3 položky na seznam povolených, abyste dosáhli 0, nebo kontrolu převeďte na doplňkovou. Překrývá se s nativním skenováním tajných údajů GitHubu + `check:public-creds`.
- `check:pr-evidence` (blokující, prohledává text PR) — vysoké riziko falešně pozitivních nálezů; její odstranění oslabí vynucování Hard Rule #18, takže jde o skutečné rozhodnutí o zásadách.
- `semgrep` (samostatná doplňková kontrola) — překrývá se s CodeQL u rodin OWASP; napojte její baseline na ratchet, nebo ji odstraňte.

## Související dokumentace

- Dodavatelský řetězec (provenience, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — klíč-set paritní brána

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, práce `i18n-ui-coverage`). Porovná sadu klíčů listu každého `src/i18n/messages/<locale>.json` se `en.json` a selže na jakémkoli chybějícím nebo extra listu, bez ohledu na to, kdy byl klíč přidán. Zástupné symboly `__MISSING__:` se počítají jako přítomné (jejich obsah je záležitostí brány poměru). Je absolutním doplňkem dvou bran diff-based/percentage : `check-ui-keys-coverage` vynucuje 80% nejnižší hodnotu na lokalitu (43 chybějících klíčů z 13 000 ~ je stále 99,7 %) a `check-new-key-coverage` posuzuje pouze klíče, které PR přidává do `en.json`. Dávka národního prostředí je generována ze `en.json` dne, kdy byla větev přerušena, a překládá se několik dní, zatímco základna neustále přidává klíče; dávka PR sama nepřidává žádný klíč, takže oba sourozenci zůstali zticha, když dávka 1 (#13044) přistála o 43 klíčů v devíti lokalitách a dávka 2 (#13660) o 10 klíčů v osmi (2026-09-15). Opravte červenou pomocí `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` znamená, že jej zdroj zahodil — `sync-ui-keys` jej zahodil (`--prune-extra`, výchozí nastavení). `--warn` hlásí bez selhání. `--catalog=cli` spustí stejné porovnání přes `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroky žijí v práci `i18n-ui-coverage`. Absolutní kontrolou je pouze režim vydání: funkce PR vidí `SKIP reason=pr-mode` a oprava se spustí v aktualizaci vydání nebo vlně překladu, nikdy ve funkci PR; PR, který mění katalogy lokalit, má každý z nich místo toho posuzován podle slučovací báze (viz "Dva režimy" pod úlohou `i18n-ui-coverage`).

#### `check-new-key-coverage` — brána nového klíče i18n

Sourozenec `check-ui-value-drift`. Ten zachycuje anglickou hodnotu, která byla** přepsáno** zatímco jeho překlady zůstaly pozadu; tenhle zachytí anglický klíč, který byl** přidáno** zatímco některé lokality jej nikdy neobdržely.

`check-ui-keys-coverage` tuto třídu nevidí: vynucuje si procentuální minimum na národní prostředí a jedenáct chybějících klíčů z 13 000 ~ ponechává pokrytí na 99,9 %. Procento na jazyk nemůže vyjádřit „tato funkce byla odeslána nepřeložená“ — celá funkce může přistát v novém národním prostředí bez textu a číslo se nikdy nepohne.

Incident, který kóduje: 3. fáze Orchestration Canvas přeložila svých jedenáct klíčů přes 42 lokalit, které v té době existovaly. O několik hodin později dávka v jazyce EU (#13044) přenesla repo do 51 lokalit a devět nově příchozích (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) je nikdy neobdrželo. `deepMergeFallback` nahrazuje angličtinu za chybějící klíč, takže režim selhání byl nepřeložený UI spíše než prázdný UI — skutečný a tichý svou konstrukcí.

Stejně jako jeho sourozenec** uvědomující si rozdíl** , porovnává angličtinu na slučovací základně s pracovním stromem, takže již existující mezery zůstávají zmrazené a brána nepotřebovala žádnou migraci, aby se zapnula.

**Značka `__MISSING__:<english>` to nesplňuje (od 2026-09-17).** Kdysi to bylo zdokumentované odložení — běhové prostředí se vrátí do správného anglického — dokud osm funkcí PRs 16. 9. 2026 nepřidalo 61 klíčů a orazítkovalo značku do všech 65 lokalit místo překladu: tato brána přijala každé, nic neblokovalo PRs a blokovací poměr reálného překladu pak selhal na 2pt.5 % BR tip pro všechny > + 0,5). Značka je nyní posuzována jako chybějící překlad. Režim uvolnění pouze od 13. 11. 2026: funkce PR vidí `SKIP reason=pr-mode` a při uvolnění PR (`BASE_REF=origin/main`) brána posuzuje každou klávesu přidanou v cyklu. Opravte červenou v aktualizaci vydání nebo vlnu překladu pomocí `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` nebo všech lokalit paralelně s `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odděleně-bezpečné, odmítá spustit bez `OMNIROUTE_TRANSLATION_*` env). Klíč, který musí zůstat anglický (připnutý název product/engine/flag ), patří do `scripts/i18n/untranslatable-keys.json`, nikdy za značku. `vi` přímo zakazuje značky (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — zaparkovaná testovací brána

Soubor v seznamu `exclude` `vitest.config.ts` je test, který se nespustí a vypadá jako pokrytí pro toho, kdo čte strom. Za komentářem `// #8618 — pre-existing failure; remove this exclusion when fixed` se nashromáždilo 62 souborů. Vydání #8618 bylo uzavřeno 2026-08-11, zatímco seznam, který sledoval, se rozrostl ze 45 záznamů na 62, přičemž každý nový zdědil komentář ukazující na mrtvý problém. Když byl seznam konečně změřen soubor po souboru (#13204),** 51 z 62 prošlo proti aktuálnímu stromu bez změny zdroje** .

Brána vyžaduje každé vyloučení, které se převede na skutečný soubor, aby (a) pojmenovalo problém se sledováním a (b) se objevilo v `config/quality/vitest-exclusions.json` s jeho naměřeným stavem, takže přidání jednoho je kontrolovatelným rozdílem ve vyhrazeném souboru spíše než o jeden další řádek v poli s 60 položkami. Záměrně znovu nespouští vyloučené testy —, které stojí ~ 10 minut a patří do pravidelné úlohy; inventarizační záznamy, kdy byl každý z nich naposledy měřen.
