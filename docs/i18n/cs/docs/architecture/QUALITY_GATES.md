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

## Inventář brány a profily provádění

### Přijetí kandidáta

Pracovní postupy CI a Quality Gates vydávají stabilní verdikt: `Gate / CI` a `Gate / Quality`. Jejich verzovaná politika přijímání vyjmenovává každou upstreamovou práci podle požadavků nebo doporučení. Příslušná požadovaná úloha musí být úspěšná: chybějící, zrušené, přeskočené, čekající a neznámé výsledky nemohou stanovit PASS. Platná klasifikace pouze pro dokumenty nebo pouze pro katalog může způsobit, že kódový pruh nebude použitelný; PR bez kódu pak místo toho dluží úlohu `test-doc-pinned` (podmínka `pr-without-code`); návrh PR není přijatým kandidátem. Označení `hotfix` se nezříká důkazů.

Oba pracovní postupy pokrývají PRs do větví main/release, push to `main`, ruční odesílání a události slučovací skupiny. Push, dispatch a merge-group spustí celý výběr. Zatlačení na `release/**` je nespustí (2026-10-18): každá změna již spustila matici na svém PR a sloučená kombinace je úkolem Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Rozvětvení a slučovací skupiny používají hostované běžce pro úlohy, které jinak vybírají samoobslužné běžce; před zavedením je nutné ověřit dostatečnou hostovanou kapacitu.

Rychlý výběr spustí běžná PR. Pruhy `full-code` politiky přístupu (artefakt balíčku, kouř Electron, Bun SQLite, klienti ekosystému a protokolu) běží pouze na konceptu fronty Mergify nebo na úplném spuštění: `gh workflow run ci.yml --ref <branch>`. Integrační sada (`test-integration`, dva fragmenty) opustila tyto pruhy dne 28. 11. 2026 a běží na každém připraveném kódu PR: zatímco běžela pouze v dávce vše fronty, PR, která prolomila test integrace, byla sama o sobě zelená a v dávce červená.

Prohlížeč E2E (`test-e2e`, devět fragmentů, podmínka `e2e-surface`) je opustil 29. 11. 2026 ze stejného důvodu: #21442 změnil modal řídicího panelu, přeskočil E2E na vlastním CI a selhal specifikaci v dávce vše fronty. Úplný běh stále běží pro každý rozdíl s kódem, který není pouze pro testy. Připravený PR to spustí a `Gate / CI` to vyžaduje, když se rozdíl dotkne povrchu E2E ; ostatní PRs přeskočte. Povrch je jeden výstup klasifikátoru, `e2eSurface` (`touchesE2eSurface()` v `scripts/quality/classify-pr-changes.mjs`), čtený jak `if` úlohy, tak podmínkou přijetí. Přečte, co se změní PR nad základním tipem: soubory slučovacího odevzdání, které běh zkontroluje, proti svému prvnímu rodiči (`scripts/quality/pr-merge-files.mjs`, předáno s `--e2e-surface-from`). Ostatní příznaky čtou `base.sha..head.sha`, a na PR za jeho bází, která diff také uvádí, obráceně, co se báze změnila od bodu větvení (#21344, 103 potvrzení za: 333 souborů proti 8). Když nelze přečíst seznam sloučení, `e2eSurface` je `true`. povrch:

- rozhraní: doména změny `ui` (`src/app/(dashboard)/**` a `src/shared/components/**`), zbytek `src/app/**` bez `src/app/api/**` a bez obslužných rutin tras (stránky mimo řídicí panel, rozvržení, `globals.css`, chybové stránky) a dodávaná sada `packages/ui-kit/**`, v každém případě bez jejich testů a dokumentů;
- záznamy, kterými prochází každá stránka: `src/proxy.ts` a `src/server/authz/**` (potrubí autorizace rozhoduje o přístupu ke každé stránce, včetně cesty k `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (náraz `next`, `react` nebo `@playwright/test` změní aplikaci nebo vlastní běžec sady), `src/i18n/request.ts` a `src/i18n/routeNamespaces.generated.json`, bez jejich testů a dokumentů;
- vlastní soubory sady: `tests/e2e/**` bez souborů `*.test.*` (`ecosystem`, `protocol-clients` a `system-failover` patří k jiným úlohám; Playwright `testMatch` je `**/*.spec.ts`, takže důležité jsou specifikace a moduly vedle nich, které importují), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` a `scripts/dev/run-next-playwright.mjs` (spustí se server Playwright ).

Záměrně vynecháno, takže takový PR stále splňuje specifikace E2E jako první v dávce omni-queue:

- samotný `package.json` : jeho skripty se často mění a nemění aplikaci (náraz závislosti také mění `package-lock.json`, což se počítá);
- `public/**`: statické soubory, které server slouží tak, jak jsou;
- `src/i18n/messages/**`: rozdíl pouze v katalogu není kód, takže sestavení, které potřebuje úloha E2E pro něj neběží a vlna překladu patří k vydání;
- sdílené háčky a úložiště mimo tyto cesty: žádná předpona cesty je nevymezuje bez grafu importu;
- backendový kód: `src/app/api/**` a každý obslužný program další cesty (`route.ts`, `.tsx`, `.js`, `.mjs`) jinde pod `src/app/**`, jako jsou `src/app/a2a/route.ts` a `src/app/healthz/route.ts`. Obslužná rutina pod `src/app/(dashboard)/**` zůstává v doméně `ui`.

PRs, které dluží devět úlomků před `Gate / CI` od tohoto stavu, kromě rysu PRs na povrchu:

- vydání PR na `main`, jakmile opustí koncept: jeho slučovací commit nese celý cyklus;
- zpětná synchronizace PRs (`main` do dalšího `release/vX.Y.Z`), jejíž sloučení přináší soubor rozhraní nebo jednu z výše uvedených položek;
- robot PR z `chore/derived-refresh`, když se změní `config/quality/e2e-timings.json`.

Každá účtenka JSON identifikuje odhlášenou SHA, běh pracovního postupu a pokus. CLI odmítne nesoulad checkout/event SHA. Testy pracovního postupu vážou členství v zásadě k seznamu `needs` úlohy verdiktu, takže nový nebo odstraněný pruh nemůže tiše zmizet. Potvrzení pokrývá jejich vlastní pracovní postup, nikoli publikaci, nasazení nebo vnitřní součásti stávajícího poradenského skeneru. Aktivace obou kontrolních jmen v pravidlech pobočky je samostatnou administrativní změnou; přidání těchto úloh samo o sobě nechrání pobočku.

### Sloučit frontu

> **2026-11-19: fronta sloučení Mergify je vyřazena** (rozhodnutí vlastníka). `.mergify.yml` již nedefinuje frontu a odmítá příkazy Mergify, které slučují nebo přepisují požadavek na stažení. Vydání PRs jsou sloučena ručně pod sadou pravidel úložiště "Vyžadovat zelené brány u aktivního vydání" (`Gate / CI` + `Gate / Quality`), dokud omni-queue běží v živém režimu, a poté prostřednictvím omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Pracovní postup zpracování konceptů Mergify popsané níže je stále v `ci.yml` a `quality.yml`, ale žádný koncept Mergify již není otevřen.

Štítek `queue` odešle PR do fronty Mergify (`.mergify.yml`). Mergify otevře koncept PR ve větvi `mergify/merge-queue/`, CI tam spustí úplný výběr a původní PR se sloučí, když projdou `Gate / CI`, `Gate / Quality` a `Merge integrity (changelog + generated skills)`.

Po vyřazení z fronty ne vždy push znovu zařadí PR. Komentář `@mergifyio queue` k tomu.

### PR title/body úpravy a retargets

`ci.yml`, `quality.yml` a `api-route-typecheck.yml` poslouchají událost `pull_request` `edited`, kterou GitHub posílá pro dvě různé věci:

- **Změna základny** (retarget, jako při každém uvolnění-zmrazení). Akce nese `changes.base`. Běh používá sdílenou skupinu souběžnosti, takže ruší zastaralý běh na staré bázi. Podobně jako `synchronize` testuje GitHub testovací začlenění PR, ale retarget toto sloučení ne vždy znovu sestaví: při zmrazení vydání GitHub udržuje jeden mladší než 12 hodin a běh znovu testuje starou základnu. `scripts/release/rehome-open-prs.mjs` čeká těchto 12 hodin a jeho `--recheck` uvádí PRs jehož CI naposledy běželo na staré základně. Pravidlo je v `scripts/release/lib/test-merge.mjs`.
- **Úprava názvu nebo těla** (`changes.title` nebo `changes.body`, žádné `changes.base`). Boti jich udělají několik na žádost o stažení: Mergify zapíše svůj souhrn fronty do svých konceptů, CodeRabbit své shrnutí, aplikace Blacksmith do zápatí. Takový běh má svou vlastní skupinu souběžnosti (`-metadata-edit-<run_id>`), takže nemůže zrušit skutečný běh na stejné hlavě a každá úloha je přeskočena, včetně `Merge integrity`. Běh končí `skipped`.

Událost `edited`, která nepojmenuje ani změnu, spustí vše.

Dvě kontroly, které přečtou text, se znovu spustí při úpravě nadpisu nebo těla, v malém vlastním pracovním postupu, `pr-metadata-checks.yml` (kontrola `PR metadata checks`): `check-ai-attribution.mjs` na nadpisu a těle a `check-pr-evidence.mjs` na těle. Přeskočí koncepty a uzavřené žádosti o stažení. Nevyžaduje to žádné pravidlo větve ani fronta a nemění to verdikt `Gate / CI`: požadavek na stažení, který je kvůli svému tělu červený, stále potřebuje po úpravě push.

Vynechaná úloha je pojmenována podle svého nevyhodnoceného výrazu `name:`, takže každá úloha, jejíž kontrolu spotřebitel čte jménem (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`), má název výrazu. Vynechaná úloha běhu úprav pak nikdy nezíská požadovaný název a kontrola skutečného běhu zůstane nejnovější z tohoto názvu pro pravidla větvení, Mergify a omni-queue. Přeskočená kontrola s požadovaným názvem by se četla jako předaná pravidlům větve a jako neúspěšná při Mergify, což vyřadilo #18961 z fronty na jednom (2026-11-04). omni-queue nedovolí, aby běh, který uzavřel `skipped` nahradil skutečný běh na této hlavě ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Smlouva je připnuta pomocí `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` a `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Uchovaný důkaz v akceptačním reduktoru

`scripts/quality/validate-release-acceptance.mjs` redukuje dodaný plán a jeho manifesty; nestanoví, že plán pokrývá celý proces uvolňování. Jeho zprávy explicitně nastavují `releaseAcceptance: false`, i když je tento plán `VERIFIED`. Pracovní postup `release-acceptance.yml` stále používá stínová zařízení, nikoli skutečné potvrzení o sestavení, balíčku, zavedení nebo propagaci.

CLI vyžaduje `--evidence-root` k ověření uchovávaných důkazů. Soubory jsou řešeny jako `<evidence-root>/<artifact_id>/<member>` a hashovány jako SHA-256. Ověření brání záznam PASS bez důkazů, chybějící nebo změněný soubor, nebezpečná cesta nebo symbolický odkaz. Chybějící soubory nejsou ekvivalentní prázdným úspěšným protokolům. Stávající kontroly SHA/run/attempt zůstávají nezávislé: odpovídající bajty nemohou zachránit zastaralou účtenku. Integrita souboru není důkazem pravosti provedení nebo propagace artefaktu.

### Statické skenování inventáře

Verzovaný inventář npm-alias a členství ve statickém skenování fungují v `config/quality/gate-manifest.json`. Spusťte `npm run check:gate-manifest` pro ověření názvů skriptů a přesných příkazů proti `package.json`; přidání, odebrání a posun příkazů selžou jak u lokálního zavěšení, tak u úloh klasifikace změn v CI. Alias není úloha pracovního postupu, instance matice nebo testovací případ: tyto počty nesmí být prezentovány jako zaměnitelné.

Použijte `npm run quality:scan -- --list` nebo `npm run quality:scan:fast -- --list` ke kontrole vybraných aliasů bez jejich provedení. Runtime vyvolá vstupní bod npm, takže jeho runtime (včetně Bun pokud je nakonfigurováno) je zachováno. Manifest zaznamenává aliasy mimo tyto profily, které jsou vyvolány samostatně, a příkazy údržby jsou v profilech skenování pouze pro čtení zakázány.

Tyto profily pokrývají pouze statické skenování. Necertifikují testy produktů, pokrytí, balení, externí kontroly ani úplné přijetí kandidáta na vydání. Přijetí pracovního postupu používá propojené `config/quality/admission-policy.json` a `scripts/quality/admission-verdict.mjs`. Profily pozorovatele uvolnění zůstávají oddělené; nezávisle kontrolovat jejich příslušné šeky a účtenky. Úplné statické příkazy pozorovatele jsou deklarovány v `config/quality/release-green-static-profile.json`, včetně `audit:deps`, výběru testu mutace a kontroly překladu. Zavaděč ověřuje příkazy npm proti package.json a modelovaným deklaracím CI/Quality ; odmítá drift místo provádění tokenů shellu jako argumentů. Požadovaný výstup SKIP/INCOMPLETE skeneru nemůže navázat PASS. Profil zaznamenává svá externí vyloučení a nenahrazuje hostované pokrytí, testovací matrice, balíčky nebo důkazy o nasazení. Níže uvedený inventář prózy je odkazem, nikoli důkazem, že brána skutečně běžela.

Skripty fungují pod `scripts/check/` (brány zásad) a `scripts/quality/` (řehtací motor). Zdrojem pravdy CI je `.github/workflows/ci.yml`.

### Uvolněte rychlou cestu PR (`quality.yml`)

`.github/workflows/quality.yml` doplňuje CI na main/release PRs, vkládá do `main`, odesílá a spojuje skupiny. PRs používá rychlé kontroly filtrované cestou. Trvale deaktivované duplicitní sestavení bylo odstraněno; skutečné kontroly build/package/boot zůstávají v CI. Jednotková sada a vitest běží pouze v CI (`Unit Tests (N/16)` a `Vitest`).

| Práce                                            | Rozsah                                                                                                             | Blokování          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API dokumenty refs a docs-all                                                                       | Ano                |
| `Fast Quality Gates`                             | Code PRs; the static checks no ci.yml job runs, new-code ratchets, TS7 ratchet, forgotten sibling tests (advisory) | Ano                |
| `Impacted unit tests (TIA shadow)`               | Kód PRs; jednotka testuje dopady změny jako důkaz pro #8084 (mimo `Gate / Quality`)                                | Žádný              |
| `Merge integrity (changelog + generated skills)` | Nenávrh PRs; changelog a generovaná synchronizace dovedností                                                       | Ano, včetně vidlic |

#### Zpráva o testech zapomenutého sourozence

`npm run check:forgotten-sibling-tests` běží jako poradní krok `Fast Quality Gates` a znovu používá překladač importu za mapou dopadu testu. Pro každý změněný produkční modul hlásí deterministické řetězce `changed module/symbol -> static consumer -> candidate sibling test` když kandidátský test chybí v rozdílu požadavku na stažení. Souhrn Markdown a výsledek JSON jsou zachovány jako artefakt pracovního postupu `forgotten-sibling-tests` pro kalibraci před zavedením blokování.

Reexporty sudů a dynamické importy jsou pouze diagnostikou rozlišení; nikdy nevytvářejí blokující nález. Zkontrolované výjimky jsou k dispozici v `config/quality/forgotten-sibling-allowlist.json`. Každý záznam musí pojmenovat test spotřebitele a kandidáta, uvést konkrétní zdůvodnění a propojit problém GitHub nebo požadavek na stažení. Poškozené položky se nepodařilo uzavřít. Výjimky nemohou potlačit smazaný test kandidáta nebo rozdíl, který přidává `.skip`/`.todo`; oslabení asercí a další maskování zůstávají ve vlastnictví nezávisle blokující brány `check:test-masking`.

### Práce: `lint`

Spustí změny kódu v přijatých PRs na `main` nebo `release/**`. Při selhání se bloky spojí.

| skript (`npm run ...`)            | Ověřuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Blokování                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | verze Node.js je v podporovaném rozsahu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ano                                     |
| `check:cycles`                    | Kruhové importy napříč všemi `src/` + `open-sse/` (založené na AST, vyřešeno pomocí tsconfig `paths` ). Bare ukončí 1, kdykoli existuje jakýkoli cyklus (selhání uzavřeno od #15281) a vypíše SCCs. `check:cycles:ratchet` (co běží CI ) blokuje, když počet překročí strop `metrics.cycles` v `quality-baseline.json` — aktuálně 14, `direction: down`, takže může pouze klesnout (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ano (ráčna)                             |
| `check:boundary`                  | spojení `open-sse → src` : jedinečné importy mezi soubory z enginu do aplikace (`scripts/quality/measure-boundary.mjs`; seznam okrajů je nevyřízená náprava v4 core/module-split ). Holá poradní zpráva = (stejná jako `quality:boundary`). `check:boundary:ratchet` (co běží CI, také v rohatkové smyčce `quality.yml` rychlých bran) blokuje, když počet překročí strop `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — nasazeno na naměřených 771, `direction: down`; `--update` jej pouze snižuje; základně relativní na PRs (`--base-ref`, viz níže)                                                                                                                                                                                                                                                                                                                                                      | Ano (ráčna)                             |
| `check:route-validation:t06`      | schémata Zod přítomná na všech trasách (zásady úrovně 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ano                                     |
| `check:any-budget:t11`            | počet `@ts-expect-error // any` nepřesahuje rozpočet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ano                                     |
| `check:provider-consistency`      | Každý poskytovatel v `providers.ts` má odpovídající záznam v `providerRegistry.ts` (a naopak v seznamu povolených)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ano                                     |
| `check:model-lifecycle`           | Tři ručně spravované směrovací tabulky zůstávají konzistentní se zaznamenaným snímkem životního cyklu (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nemá žádné vyřazené id, které může `REGISTRY` směrovat; každý cíl `BUILT_IN_ALIASES` je přítomen v `REGISTRY` a chybí ve snímku vyřazeného id; každé vyřazené ID stále v `REGISTRY` je předáno nebo uvedeno v `allowedRetiredInCatalog`; a žádný zdroj nebo cíl `DEFAULT_DEGRADATION_MAP` se v tomto snímku neobjeví jako vyřazený. To nedokazuje, že model je v současné době obsluhován živě proti proudu. Offline — se porovnává se `config/quality/model-lifecycle.json`, ručně obnovený pomocí `npm run quality:refresh-model-lifecycle` (síť; není zapojeno do CI). `allowedRetiredInCatalog` je spálená ráčna: přidejte položku pouze s problémem se sledováním.                                                                                                | Ano                                     |
| `check:fetch-targets`             | Každé `fetch("/api/...")` v `src/` na straně klienta se převede na skutečné `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ano                                     |
| `check:deps`                      | Všechna deps `npm install` -able napříč každým `package.json` v repo jsou v `dependency-allowlist.json`; nové nepřipnuté nebo squatované balíčky označené příznakem                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ano                                     |
| `audit:deps`                      | npm audit všech pěti nezávislých lockfiles (root, Electron, OpenCode pluginy v1/v2 a poskytovatel). Vysoká a kritická upozornění blokují požadavek na stažení, který změní `package.json` nebo `package-lock.json` těchto kořenů, a každé spuštění bez PR (noční Release-Green se otevře základní červenou); ostatní žádosti o stažení dostanou varování. Zkontrolované výjimky v `config/quality/dependency-audit-exceptions.json`, jejichž platnost končí, (sdílené s `check:vuln-ratchet`) mohou pokrýt uvedená, nekritická upozornění balíčku pouze pro vývojáře; viz „Výjimky pro poradenství v oblasti závislostí“ níže. Chybějící nebo neúspěšné audity jsou INCOMPLETE a block. Hodnoty hash a sestavy uzamčení podle rozsahu jsou zachovány.                                                                                                                                                                     | Ano                                     |
| `check:lockfile`                  | Integrita všech sledovaných balíčků `package-lock.json` (root, Electron a OpenCode ) registr https —, hodnoty hash integrity, adresy, které odpovídají názvu balíčku, žádné přepisy hostitele                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ano                                     |
| `check:licenses`                  | SPDX licenční seznam povolených pro produkční závislosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ano                                     |
| `check:tracked-artifacts`         | Žádné artefakty sestavení / potvrzené symbolické odkazy `node_modules` (také běží v husky pre-commit; pre-push je záměrně lehký — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ano                                     |
| `check:ai-attribution`            | Žádná upoutávka AI/bot `Co-Authored-By` nebo zápatí generace AI v commitech PR, názvu nebo těle — Hard Rule #16 (ve smyčce rychlých bran `quality.yml` pro PR→ `release/**` — čte užitečné zatížení události, PRs — bez možnosti vypnutí a krok pouze pro PR v `ci.yml` lint pro PR→ `main` také `commit-msg` co; #14436 povoleno;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ano (pokud je to možné)                 |
| `check:vitest-exclusions`         | Každé vyloučení Vitest pojmenuje problém se sledováním a zobrazí se v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ano                                     |
| `check:file-size`                 | Zdrojové soubory (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) zůstávají v `cap` a testovací soubory (`*.test.ts(x)`) v `testCap`; soubory zmrazené v `file-size-baseline.json` (`frozen` / `testFrozen`) nesmí přesáhnout svou zaznamenanou velikost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ano                                     |
| `check:error-helper`              | Chybové reakce v executors/handlers používají `buildErrorBody()` / `sanitizeErrorMessage()` (pevné pravidlo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ano                                     |
| `check:migration-numbering`       | Názvy migračních souborů: stará řada `001`–`241` je zmrazena a nové soubory jsou `YYYYMMDDHHMMSS_<description>.sql`. Oproti základu PR odmítá odstraněnou migraci, přejmenovanou migraci bez záznamu o kompatibilitě a mimo provoz nebo upravenou migraci, jejíž konečné schéma nedochází. Spouští se také v husky pre-commit hook, když odevzdání uvádí soubor pod `src/lib/db/migrations/` (pouze jména, duplikáty a zmrazené série; porovnání se základnou zůstává v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ano                                     |
| `check:public-creds`              | Žádné doslovné OAuth `client_id`/`client_secret` nebo webové klíče Firebase mimo `publicCreds.ts` (pevné pravidlo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ano                                     |
| `check:db-rules`                  | Žádné surové SQL mimo `src/lib/db/` moduly; žádné importy sudů z `localDb.ts` (tvrdá pravidla #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ano                                     |
| `check:known-symbols`             | Exekutoři poskytovatelů, strategie směrování a překladatelé registrovaní v jejich dispečerských tabulkách odpovídají souborům na disku — žádné osiřelé nebo nedeklarované symboly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ano                                     |
| `check:route-guard-membership`    | Každá cesta, která vytvoří podřízený proces, je klasifikována pomocí `isLocalOnlyPath()` (tvrdá pravidla #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ano                                     |
| `check:test-discovery`            | Každý soubor `*.test.ts` / `*.spec.ts` v úložišti shromažďuje alespoň jeden testovací běžec (ratchet: seznam sirotků v `test-discovery-baseline.json` se může pouze zmenšit)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ano                                     |
| `check:test-tla-order`            | Žádný soubor `node:test` pod `tests/unit` nezaregistruje test, zasáhne `await` nejvyšší úrovně a poté zaregistruje další (#18045; ratchet: `test-tla-order-allowlist.json` se může pouze zmenšit)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ano                                     |
| `check:agent-skills-sync`         | Generované artefakty schopností agentů odpovídají jejich zdrojovému katalogu (žádný posun). Režim uvolnění prověří každou dovednost; funkce PR (režim `pr` ) kontroluje pouze dovednosti, jejichž vygenerovaný text upravuje — viz [Generované soubory a odvozené základní linie](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ano (pokud je to možné)                 |
| `check:provider-asset-provenance` | Poskytovatel logos/assets nese zaznamenaný záznam o původu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ano                                     |
| `lint:json`                       | Konfigurační soubory JSON analyzují a splňují pravidla repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ano                                     |
| `typecheck:core`                  | kompilace TypeScript bez chyb (pouze informativní upozornění)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ano                                     |
| `typecheck:noimplicit:core`       | Přísné `noImplicitAny` — hledící do budoucnosti; mnoho již existujících stránek pro volání stále potřebuje poznámky                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Poradní** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` v rozsahu `src/app/(dashboard)/**` (#7033) — Seznam povolených 27 souborů spravovaný `typecheck:core` neobsahuje žádný řídicí panel TSX a `next build` jej také nikdy nekontroluje typu (`next.config.mjs` nastavuje `ignoreBuildErrors: true`), takže regrese osiřelých identifikátorů tam (#6625/#6909) byly pro CI neviditelné. Rozdíly proti zamrzlé základní linii počtu per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, stejný vzor zastaralého vynucení jako `check:known-symbols`) — pouze chyby NEW za základní linií selžou; snížit pomocí `--update`, když je opravena již existující chyba.                                                                                                                                                                                                                                                                                   | Ano                                     |
| `check:build-typecheck`           | Kontrola produkčního typu celé aplikace přes `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), seznam povolených souborů `typecheck:core` s 27 soubory a brána palubní desky nepokrývají. Rozdíly proti `config/quality/build-typecheck-baseline.json`; nový nebo zvýšený počet za (soubor, kód) selže, nižší počet vás požádá o ratchetování. `--update` odmítne, když běh obsahuje nový nebo zvýšený pár, pokud není předán `--force-regressions`, a odmítne nově umlčený soubor, pokud není předán `--force-nocheck`, takže rozšíření základní linie na zelenou a udělení trvalého ticha jsou dva samostatné záměrné činy. Holý `--force` je odmítnut. Také prohledá rozsah sestavení pro `@ts-nocheck` proti `config/quality/ts-nocheck-baseline.json`, protože soubor, který jej používá, nehlásí vůbec žádnou diagnostiku a jinak by byl pro každou bránu neviditelný. | Ano                                     |

#### Dva programy pro kontrolu typu odpovídají odlišně

`typecheck:core` a `check:build-typecheck` kompilují různé programy pod různými možnostmi a stejný soubor může být v jednom čistý a v druhém plný chyb.

`tsconfig.build.json` nastavuje `"strict": false`, takže `noImplicitAny` je vypnuto. Základní konfigurace zkompiluje upravený seznam povolených souborů s 27 soubory s přísnějšími možnostmi a sleduje graf importu každé položky, takže soubory, které se nikdy neobjeví v sestavení programu, jsou tam stále kontrolovány.

Důsledek je důležitý při posuzování, zda je soubor napsán:** nulová diagnostika pod `check:build-typecheck` neznamená nulu** . Odstranění `@ts-nocheck` z 26 souborů ukázalo, že 23 z nich je v sestavení programu čisté; šestnáct z nich se objevilo kolem 120 implicitních – žádné chyby v přísném. Před voláním souboru clean zkontrolujte obojí.

### Práce: `quality-gate`

Spouští se po `lint` (čte zprávu ESLint úlohy lint), paralelně se shardy jednotky a `test-coverage`: nečeká na pokrytí. Při selhání se bloky spojí.

| Skript                       | Ověřuje                                                                                                                                                       | Blokování         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `quality:collect`            | Vysílá `quality-metrics.json` (ESLint warning/error se počítá ze zprávy úlohy lint, pokrytí OpenAPI a i18n UI ; žádná zpráva o pokrytí v této úloze)          | Ano (před ráčnou) |
| `quality:ratchet`            | Každá metrika v `quality-baseline.json` kromě `coverage.*` se nevrátila (`--allow-missing --except coverage.`; varování ESLint ≤ základní linie)              | Ano               |
| `check:duplication`          | Duplikace kódu (jscpd@4) nepřesahuje základní hodnotu v `quality-baseline.json`                                                                               | Ano               |
| `check:complexity`           | Cyklomatická složitost na úrovni souboru nepřesahuje limit (core ESLint `complexity` + `max-lines-per-function`)                                              | Ano               |
| `check:cognitive-complexity` | Kognitivní složitost ráčna (`eslint-plugin-sonarjs`) — samostatný ESLint průchod; CI spouští oba sloučené jako jediný krok `check:complexity-ratchets`        | Ano               |
| `check:dead-code`            | Nepoužité exporty/soubory ráčna (knip) neregresuje oproti základní linii                                                                                      | Ano               |
| `check:compression-budget`   | Srovnávací limit komprese rozpočet — na tokeny pro úsporu tokenů nesmí klesnout                                                                               | Ano               |
| `check:type-coverage`        | Ráčna s procentuálním typem (`type-coverage`) se nevrací; z velké části zahrnuje `typecheck:noimplicit:core`                                                  | Ano               |
| `check:codeql-ratchet`       | Počet otevřených výstrah CodeQL se nevrací (čte se přes `gh api`; graceful-skip bez tokenu) kadence obnovování — a ruční spouštění: viz „CodeQL ratchet“ níže | Ano               |
| `check:type-scale-ratchet`   | Měřítko typu sady: velikosti pod 12 px a `font-bold` v `src/` jdou pouze dolů (`typeScaleSubFloorSizes`, `typeScaleFontBold`); také v háku před závazkem      | Ano               |

#### Ráčna pokrytí běží v `test-coverage`

Metriky `coverage.*` `quality-baseline.json` nejsou posuzovány v `quality-gate`. Úloha `test-coverage` („Pokrytí“) je posuzuje sama, hned po kroku, který vytváří sloučenou sestavu (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` uchovává metriky, jejichž název začíná prefixem, `--except <prefix>` uchovává všechny ostatní metriky (`scripts/quality/lib/metric-filter.mjs`). Se `--only coverage.` sběratel čte souhrn pokrytí a nic jiného: žádný ESLint walk a žádný lint artefakt, takže `test-coverage` nezávisí na `lint`.
- Spuštění v `test-coverage` je striktní: nemá žádné `--allow-missing`, takže metrika `coverage.*` základní linie, kterou sestava neobsahuje, selže. Filtr, který nevybere žádnou základní metriku (překlep v předponě), ukončí 2 namísto předání s nulovými metrikami.
- Každá metrika základní linie je posuzována přesně podle jedné ze dvou úloh; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` přečte základní linii a `ci.yml` a selže, když se dva řezy překrývají nebo vynechají metriku.

Proč došlo k rozdělení: `quality-gate` dříve čekala na `test-coverage`, jen aby si přečetla souhrn pokrytí, čímž se celá úloha dostala na konec kritické cesty CI a její `--allow-missing` změnilo chybějící zprávu o pokrytí na vynechanou západku pokrytí. Deterministické ráčny nyní spouštějí, co se stane s úlomky jednotky nebo s úlohou pokrytí. Regrese pokrytí selže v `test-coverage` (zkontrolujte "Pokrytí"), již ne "Quality Ratchet".

#### Pokrytí jednotky: sloučené na střep

Každý úlomek `test-unit` složí své vlastní hrubé pokrytí V8 a `test-coverage` složí 16 výsledků do zprávy, která rozhoduje. Při každé události (žádost o stažení, odeslání, kandidát na omni-queue, `merge_group`, odeslání):

- každý úlomek spouští sadu s nezpracovaným pokrytím V8, zapečetí ji (`prepare-v8-coverage.mjs pack`), složí zapečetěný artefakt do jednoho dílčího agregátu (`prepare-v8-coverage.mjs merge-shard`, s přijetím, ověřením a přeložením, `prepare` používá) a nahraje ho jako `coverage-partial-<attempt>-<shard>`. Část nese zapečetěný nezpracovaný manifest, ze kterého byla složena (`pack-manifest.json`, byte za byte). Zelený úlomek nenahrává nic jiného; červený úlomek stále nahrává své nezpracované soubory jako `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` vybere výrobce každého úlomku pomocí `select-v8-coverage.mjs <receipt> 16 partial` (poslední pokus o úlomek, úspěšný, s jeho zabalením, sloučením a nahráním proveden: pravidlo, kterým se surové artefakty řídily, podle vlastní zásady příjmu `v8-shard-partial-provenance-v1`), stáhne těchto 16 dílčích částí podle id artefaktu, přeloží je (`prepare-v8-coverage.mjs combine`) a vykreslí zprávu c8 s prahovými hodnotami a pokrytím.

Nedaří se zavřít. `combine` zastaví úlohu před spuštěním c8, když část chybí, je z jiného pokusu, běhu nebo kandidáta, byla změněna (její sbalený nebo nezpracovaný hash), je nezpracovaným artefaktem pod názvem části, není to ten, který si vybrala účtenka, byla sloučena pod jiný kořen pokladny než ostatní nebo uvádí nezpracované vstupy, bajty nebo kandidátské zdroje jiné než zapečetěný manifest, který nese. `prepare` a `merge-shard` odmítají částečné pod jménem surového artefaktu a každý očekávaný úlomek musí přinést instrumentální pokrytí. Kontrola proti zapečetěnému manifestu je deklarativní: dokazuje, že částečný a manifest, který nese, souhlasí, nikoli že částečný byl složen z těchto nezpracovaných souborů, takže částečný padělek a znovu zapečetěný s odpovídajícím manifestem projde, jako předtím prošel padělaný surový artefakt. `tests/unit/build/v8-shard-partials.test.mjs` a `tests/unit/build/v8-partial-selection.test.mjs` připojí odmítnutí; `tests/unit/build/ci-coverage-per-shard.test.mjs` připíná pracovní postup a provádí jeho kroky od začátku do konce.

Měřeno na skutečných úsecích (46251359087 a 46277472990): část váží 25–29 MB, kdežto surový artefakt střepu vážil 2,6–2,8 GB. Shard běží o 40–70 s déle: `merge-shard` trvá 55–90 s a nezpracované nahrávání, které nahrazuje, trvalo 15–26 s. Nejpomalejší úlomek měřený se sloučením uvnitř trval 27,8 minut, přibližně 7 pod limitem `test-unit` 35 (u každé události). Krok sloučení má dva stropy, takže zavěšené sloučení krok selže a fragment si stále uchovává své nezpracované soubory: příkaz běží pod `timeout --kill-after=30s 300` uvnitř shellu úlohy a 6minutový `timeout-minutes` kroku zůstává jako backstop agenta runner. Samotný strop agenta se nespustil, když visel úlomek 3 kandidáta b156 (úloha 142010779551, zrušena při limitu úlohy o 30 minut později). Jeho halda je 2048 MB na izolát V8: hlavní vlákno a až 4 ověřovací vlákna zůstávají uvnitř runnerových 16 GB, kde 8192 MB každé umožnilo 40 GB. Čas se vrací v `test-coverage`: již nestahuje surové artefakty (126–259 s; 211 MB částečných částí místo 21,8 GB), již neuvolňuje disk běžce jako první (52–147 s; hostovaný běžec měl před spuštěním tohoto kroku hlášení volných + GB ) a již nespouští bránu + fold, 711–764 s; `combine` trvalo 26–29 s.

**Jedna změna v číslech.** Složení na fragment souhlasí s úplným složením každého nezpracovaného vstupu na počtu provedení při každém posunu každé funkce (87 079 funkcí ve srovnání v tomto běhu, žádná s jiným počtem) a tak na příkazech, řádcích a funkcích, které byly identické. Nesouhlasí s tím, jak jsou sousední rozsahy vnořeny: slučovací knihovna spojuje sousední rozsahy stejného počtu v každém kroku, takže vnoření závisí na pořadí, ve kterém se vzorky setkávají, a c8 počítá jednu větev na rozsah. V tomto běhu fold na střep počítal o 1 360 více krytých větví a 1 359 dalších větví celkem: 84,86 % se stalo 84,93 % (+ 0,07 bodu). Jde o jednorázový posun metody, nikoli o šum: přeuspořádání stejných vstupů úplného skládání posunulo počet větví nejvýše o 5 z 10 838 na vzorku 159 nezpracovaných souborů. Rohatka pokrytí se kvůli tomu nepohybuje: `coverage.branches` (základní čára 65,08, směr nahoru) selže pouze při poklesu a `--require-tighten` je poradní, zatímco `_policy.requireTighten` je `false` (fáze rychlosti). Základní čára se přeměřuje uvolněním, nikdy touto změnou.

**Jak bylo rozhodnuto o výměně.** Dokud nedošlo k přepnutí, sloučení podle fragmentů probíhalo ve stínu na žádostech o stažení vedle úplného záhybu a `scripts/ci/compare-v8-coverage-shadow.mjs` tyto dva porovnával (artefakt `coverage-shadow-compare`, uchovávaný 14 dní). Jeho `acceptable` také vyžadovalo, aby součty větví zůstaly v mezích šumu naměřeného řádu (0,05 % reference), který výše uvedený rozdíl vnoření konstrukcí překračuje, takže kritériem přepínače je `equivalent`: stejné vstupy, skripty, funkce a zdrojové mapy, stejný počet při každém offsetu a příkazy, řádky a funkce identické. Úplné složení (`prepare`, které `select-v8-coverage.mjs` stále slouží, když není pojmenován žádný druh) a srovnání zůstávají pro místní použití: složte stejné zapečetěné surové artefakty oběma způsoby a porovnejte.

**Známý limit.** Částečná část nenese žádné důkazy o transformaci, takže `combine` nemůže promítnout rozvržení jednoho útržku zdroje na jiné: odmítá částice sloučené vpředu pod různými kořeny pokladny (`partial-checkout-roots-differ`). Hostovaní běžci se odhlašují pod jednou cestou, takže úlomky se tam nikdy neliší. Proměnná úložiště, která odesílá testovací fragmenty požadavku na stažení do slotů s vlastním hostitelem (vypnuto od 28. 10. 2026), je spouští pod různými cestami: zapnutá, úloha Pokrytí každého takového požadavku na stažení selže s tímto odmítnutím, dokud částečky nenesou tento důkaz (`docs/ops/RUNNER_BOX.md`).

Je znám jeden případ, který mění počty provedení: vzorek na úrovni funkce (bez podrobností o bloku), který nese počet. V8 hlásí funkce bez detailů bloku pouze tehdy, když se nikdy nespustily, a žádná s počtem se neobjevila ve 171 tisících reálných vzorků funkcí; inkrementální sloučení by zachovalo počet prvních dvou takových vzorků, takže výsledek by závisel na tom, které vzorky se setkají jako první.

### Práce: `quality-extended`

Smíšená úloha bez `continue-on-error` na úrovni úlohy: krok, který projde `--ratchet` selže při měřené regresi vs `quality-baseline.json`. Pouze `check:circular-deps` a krok instalace skeneru jsou poradní (kroková úroveň `continue-on-error: true`). Externí skenery se instalují přes `gh release download`; `check:secrets` samopřeskakuje (výstup 0), když chybí gitleak, zatímco `check:vuln-ratchet`, `check:workflows` a `check:openapi-breaking` selžou, když jejich měření chybí.

| Skript                   | Ověřuje                                                                                                                                                                                                    | Blokování                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `check:circular-deps`    | Žádné kruhové závislosti (dpdm)                                                                                                                                                                            | **Poradní**                                       |
| `check:bundle-size`      | Velikost svazku nepřesahuje čepici; selže i neměřitelná velikost                                                                                                                                           | **Blokování pomocí --ratchet**                    |
| `check:secrets`          | Tajné skenování (gitleaks) — přeskočí, pokud binární chybí                                                                                                                                                 | **Blokování pomocí --ratchet**                    |
| `check:vuln-ratchet`     | Chyby zabezpečení (osv-scanner) neregresují — `--ratchet` selže jako INCOMPLETE (výstup 2), pokud nejsou změřeny                                                                                           | **Blokování pomocí --ratchet**                    |
| `check:workflows`        | Workflow lint (actionlint + zizmor); skenery missing/broken, neplatná hlášení nebo chybějící základní linie ráčny selžou jako INCOMPLETE. Platná zjištění se řídí vybranou zásadou strict/advisory/ratchet | Vyžadováno provedení; blokování ráčny zizmor v CI |
| `check:openapi-breaking` | Veřejná smlouva API proti potvrzením připnutých událostí (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); požadované měření se nezdaří uzavřeno                     | **Blokování pomocí --ratchet**                    |

#### Pokrytí tajného skenování a historie Git

`check:secrets` prohledá omezený seznam adresářů (`SECRET_SCAN_DIRS`) plus v dočasném adresáři sledované soubory v kořenovém adresáři úložiště. Seznam obsahuje `tests/` a `docs/`. Dočasný kořenový adresář udržuje `node_modules/` a všechny ostatní adresáře mimo provoz, takže brána zůstává v rámci časového rozpočtu úlohy. Regresní test se nezdaří, když je jedno z těchto umístění vyřazeno z kontroly. Známé falešné hodnoty v testovacích přípravcích a příkladech dokumentace jsou uvedeny jednotlivě v `.gitleaks.toml`, každá se svým důvodem; nová hodnota se stále počítá jako nález.

Úplná historie Git je** ne** skenováno podle plánu. Skenování pracovního stromu CI pokrývá všechna výše uvedená sledovaná umístění a skenování `--staged` před potvrzením pokrývá připravené soubory každého odevzdání, ale ani jeden z nich netvrdí historické pokrytí. Opakující se procházka historií `gitleaks git` by znovu prohledala každý historický blob při každém běhu, potřebovala by svou vlastní základní linii pro testovací přípravky, jejichž cesty se od doby, kdy byly spáchány, změnily, a neomezeně roste s tím, jak roste historie; že průběžné náklady nebyly u této brány akceptovány. Pokud je v historii podezření na únik, spusťte `gitleaks git` lokálně proti postiženému rozsahu a otočte pověření.

### Práce: `docs-sync-strict`

Spustí pro změny dokumentů nebo kódu v přijatých PRs na `main` nebo `release/**`. Při selhání se bloky spojí. Úloha `docs-gates` v `quality.yml` také spustí `check:docs-all` pro tyto změny.

| Skript                         | Ověřuje                                                                                                                                                            | Blokování                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `check:docs-all`               | Metabrána, která postupně spouští 6 dílčích bran níže                                                                                                              | Ano                        |
| ↳ `check:docs-sync`            | Konzistence verzí CHANGELOG a OpenAPI, přísné zrcadlení `llm.txt`, když PR upravuje kořen, a úplné kontroly zrcadlení v režimu vydání                              | Ano                        |
| ↳ `check:docs-counts`          | Počty v próze (počet poskytovatelů, počet migrací atd.). Dva režimy: `pr` na funkci PRs, `release` jinde — viz „Odvozené hodnoty“ níže                             | Ano                        |
| ↳ `check:env-doc-sync`         | Každý env var v `.env.example` je dokumentován v tabulce dokumentů a naopak                                                                                        | Ano                        |
| ↳ `check:deprecated-versions`  | Verze příznaků výslovně přiřazené OmniRoute (3.6.xa starší). Ignoruje data.                                                                                        | Pouze se `--strict`        |
| ↳ `check:doc-links`            | Interní odkazy na snížení v dokumentech se převedou na skutečné soubory (forma `[text]`/`(path)` )                                                                 | Ano                        |
| ↳ `check:fabricated-docs`      | V kódové základně existují trasy, env vars, příkazy CLI, názvy háčků a cesty k souborům citované v dokumentech. Tvrdá brána přes `--strict`; soft-fail bez vlajky. | Ano (přes `--strict` v CI) |
| `check:cli-i18n`               | Klávesy CLI `t()` existují v `bin/cli/locales/en.json` (oba režimy); Parita pt-BR / zh-CN / zh-TW s `en.json` pouze v režimu uvolnění                              | Ano                        |
| `check:openapi-coverage`       | Specifikace OpenAPI pokrývá alespoň ratchetovou podlahu skutečných cest                                                                                            | Ano                        |
| `check:openapi-security-tiers` | Anotace úrovně zabezpečení v `openapi.yaml` jsou konzistentní s klasifikacemi `routeGuard.ts`                                                                      | **Blokování (jeden směr)** |
| `check:openapi-routes`         | Každá cesta v `openapi.yaml` se mění na skutečný `route.ts` (anti-halucinace)                                                                                      | Ano                        |
| `check:docs-symbols`           | Každý odkaz `/api/...` v `docs/**/*.md` se převede na skutečný `route.ts` (anti-halucinace)                                                                        | Ano                        |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — poradenství na PRs (zrcadla jsou osvěžena vlnou překladu), striktní na push a nightly                               | **Poradní** na PRs         |

#### Překladová zrcadla jsou odvozené soubory (režim PR vs režim uvolnění)

Vlna překladu (`docs/i18n-*` / `chore/i18n-*`, včetně plánovaného `i18n-mirror-refresh.yml`) a obnova vydání přepisují přeložená zrcadla a `.i18n-state.json`. Funkce PRs, která mění kořen `llm.txt` také odevzdává své mechanické kopie. Zrcadlové brány vyhodnotí svůj režim prostřednictvím `scripts/check/lib/gateMode.mjs` v tomto pořadí, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, poté události Actions. Místní běhy jsou výchozí na `release`.

- `check:docs-sync` spustí každou kontrolu v režimu uvolnění. Režim PR kontroluje verze package.json/OpenAPI, kořenová záhlaví CHANGELOG a nahrazené dokumenty. Hlavní větev deklarovaná jako autor překladu v `config/quality/derived-paths/*.json` spouští obě kontroly zrcadlení přísně. PR, který upravuje `llm.txt` nebo jeho kopie, spouští přísnou kontrolu `llm.txt` a PR, který upravuje přeložená zrcadla CHANGELOG spouští přísnou kontrolu CHANGELOG. Obě úlohy dokumentů používají prvního rodiče sloučení Actions PR jako základ rozdílů. Když PR změní kořenový `llm.txt`, spusťte `node scripts/i18n/sync-llm-mirrors.mjs` a potvrďte jeho výstup se změnou kořenového adresáře. Pro ostatní PRs kontrola konzistence toleruje zděděný drift `llm.txt`, když existuje každé zrcadlo, zachovává svůj oddělovač `---` a nese buď kořenové tělo, nebo tělo, které sdílí většina zrcadel.
- `check:pr-derived-paths` povoluje tyto mechanické kopie spolu s kořenovou změnou `llm.txt`, když potvrzené kopie odpovídají výstupu kopírky ze základních verzí, včetně jejich záhlaví národního prostředí. Ostatní překlady se řídí stávajícími pravidly odvozené rodiny.
- Hák před potvrzením spouští `check-docs-sync.mjs --mode=pr` protože prosté místní spuštění je ve výchozím nastavení v režimu uvolnění, kde by zastaralé zrcadlo zděděné ze základny zablokovalo každé následující potvrzení, dokud neproběhne vlna překladu. Stejné pravidlo platí pro jakoukoli bránu s ohledem na režim spuštěnou hákem Husky, přičemž hák prochází `--mode=pr` a běhy v režimu uvolnění poskytují přísný verdikt.
- Testy zrcadlených jednotek obsahu (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) režim vydání — potvrzuje každé národní prostředí. Režim PR uplatňuje pouze zrcadla, která jsou aktuální s anglickým zdrojem podle `.i18n-state.json` (celý soubor nebo hash zaznamenané sekce testovacích kolíků) a zastaralá s uvedením důvodu přeskakuje. Kontroly původu `target_hash` se spouští pro každé národní prostředí v obou režimech. Čerstvost je za `##` plus prostorová sekce, jednotka `run-translation.mjs` hashuje; dlouhá sekce (soubor brány tohoto souboru je přibližně poloviční) znamená, že jakákoliv úprava v něm zanechá tato zrcadla zastaralá a jejich tvrzení v režimu PR přeskakují do další vlny. Kotva, kterou anglický zdroj již neobsahuje, spadá zpět do srovnání celého souboru.
- `i18n translation drift` — upozornění na PRs, přísné na push, nightly a release cut, takže zastaralé zrcadlo nemůže být odesláno ve verzi.

`scripts/i18n/sync-llm-mirrors.mjs` (také exportované jako `syncLlmMirrors()`, se `--dry-run`) přepisuje zrcadla `llm.txt` v PR, která mění jejich zdroj. Aktualizace vydání, vlna překladu a naplánované `i18n-mirror-refresh.yml` jej také spustí. Naplánované obnovení detekuje zděděný posun pomocí suchého běhu a synchronizuje kopie před `check:docs-all`.

Vygeneruje se dvanáct README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` je všechny regeneruje). Každý z nich má test jednotky porovnáním bajtů (`tests/unit/docs/readme-*-svg.test.ts`, úloha `test-unit`), který selže, když je potvrzený soubor zastaralý v režimu uvolnění; v PR, `check:generated-artifacts` posuzuje a SVG úpravy PR a posun základny je ponechán na aktualizaci vydání (viz [Generované soubory a odvozené základní linie](#generated-files-and-derived-baselines-written-at-release) ) — a `check:docs-counts` čte kanonická čísla z jejich uzlů `<text>` — což je důvod, proč krok obrysu udržuje každý načrtnutý řetězec v souboru jako neviditelný `<text>`. Kontrola kanonických čísel SVG čte soubory uvedené v `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` a `tier-flow-light.svg`; tvrzení o volném navždy, o vstupu do katalogu, o opakujícím se fondu a o faktorech bodování také zní `promise-pillars.svg`, `free-tier-budget.svg` a `strategies-grid.svg`. Počty, které tyto generátory čerpají (celkový počet poskytovatelů, nástroje MCP, strategie směrování, poskytovatelé navěky zdarma, …) pocházejí ze snímku faktů `docs/reference/derived-facts.json` až po `scripts/docs/readmeFacts.mjs`, nikoli z literálů, takže při regeneraci diagramu na libovolné větvi se reprodukuje potvrzený soubor. `free-tier-budget.svg` kreslí své řádky ze stejného snímku (`code.freeTierBudget`, katalogový souhrn záznamů sondy faktů), takže změna na `FREE_MODEL_BUDGETS` se dostane na kartu při příštím obnovení, místo aby CI zčervenala.

### Odvozené hodnoty: režimy brány `pr` a `release`

Funkce PR nikdy nezapisuje hodnotu, která závisí na stavu její základny: poskytovatel, migrace, počet nástrojů MCP a strategie, čísla README SVG, snímek faktů. Jeden krok přepočítá všechny z nich, `npm run release:refresh-derived`, spuštěné vydáním a nočním odvozeným-refresh PR. Tak** mezi vydáními je základna za živým kódem podle návrhu** a brána nebo test, který porovnával strom s živým kódem, by byl červený na každém PR poté, co sourozenec přidal poskytovatele. Brány, které posuzují odvozené hodnoty, proto běží v jednom ze dvou režimů, vyřešených pomocí `scripts/check/lib/gateMode.mjs` (první zápas vyhrává):

1. `--mode=pr|release` na příkazovém řádku;
2. proměnná prostředí `OMNIROUTE_GATE_MODE` (`pr` nebo `release`);
3. automaticky z události GitHub Actions: `pull_request`, jehož hlava není `release/v*`, `merge_group`, nebo push to `omni-queue/**` → `pr`; vše ostatní (push, plán, odeslání, vydání PR `release/v* → main`, jakékoli místní spuštění) → `release`.

Co `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) selže v každém režimu:

| Režim     | Selže                                                                                                                                                                                                                                                                                                                                                                                                                                          | Potřebuje živá fakta |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `release` | Každá kontrola, přísná rovnost s fakty shromážděnými ze stromu (chování brány vždy): zastaralý počet, verze, hranice pokrytí nebo číslo SVG je posun STRICT                                                                                                                                                                                                                                                                                    | Ano                  |
| `pr`      | Pouze to, co změna provedla, se porovnalo se základem PR se stejnými extraktory nároků: (1) spravovaná hodnota, která v základu pro tuto kontrolu a soubor neexistovala („PR upravilo spravované číslo — obnoví řádek na základní text“); (2) požadovaná reklamace, kterou základna nesla a hlavu ztratila. Invarianty obsahu, které nepotřebují žádná fakta, běží jako v režimu vydání; kontroly pouze pro uvolnění jsou uvedeny a přeskočeny | Žádný                |

Soubory s instrukcemi agenta nesou** žádný** odvozený počet vůbec: `AGENTS.md`, `llm.txt` (a jeho kopie `docs/i18n/*/llm.txt` ), větve bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` a každé `skills/*/SKILL.md` ukazují na zdroj (například `ROUTING_STRATEGY_VALUES` v `src/shared/constants/routingStrategies.ts`) a místo toho na `npm run facts`. Invariant „Žádné odvozené počty (soubor instrukcí agenta …)“ selže v počítání (poskytovatelé, migrace, nástroje a rozsahy MCP, strategie směrování, faktory skórování, balíčky režimů), takže aktualizace vydání nikdy nemusí přepisovat soubor instrukce.

V režimu `pr` mohou větve zapisovače upravovat spravované hodnoty: `chore/derived-*` (noční obnovování PR), `release/v*` a vlny překladu `docs/i18n-*` a `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Dávky fronty (`merge_group`, Mergify drafts, `omni-queue/**`) se znovu neposuzují: sčítají PRs již vyhodnocenou bránu jednu po druhé.

Výstupní kódy: `0` clean · `1` STRICT drift (nebo měkký drift s `--strict`) nebo porušení spravované hodnoty · `2` infrastruktura — fakta o kódu nemohla být shromážděna (sonda tsx selhala nebo vypršel časový limit; časový limit je `OMNIROUTE_FACTS_TIMEOUT_MS`, výchozí 600 000 ms nelze vyřešit) nebo, v CI, rozdíl PR. Ukončení 2 nikdy není odchylkou v dokumentaci: spusťte úlohu znovu nebo opravte prostředí.

Kde běží každý režim:

| Kde                                                                                                      | Režim                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkce PR — `ci.yml` úloha `docs-sync-strict`, `quality.yml` krok "Přesnost dokumentů"                   | `pr` (automatické); úloha předá základ jako `BASE_SHA` a odhlásí se pomocí `fetch-depth: 2`                                                                                                                   |
| `merge_group`, `omni-queue/**` kandidáti, úplný seznam bran sloučeného vlaku                             | `pr`                                                                                                                                                                                                          |
| Uvolněte PR (`release/v* → main`), push, plánované a manuální spuštění                                   | `release`                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                             | položky HARD běží s `OMNIROUTE_GATE_MODE=pr` ("rozbil se základ?"); položka DRIFT `derived-refresh` spouští `npm run release:refresh-derived -- --check` (přísné zobrazení, nikdy neotevře základní červenou) |
| Uvolnění (`/generate-release` fáze 0a a 1; zapojení dovedností je samostatná změna schválená vlastníkem) | `npm run release:refresh-derived` zapisuje odvozené soubory; vlastní kontroly vydání PR pak běží v režimu `release`                                                                                           |
| `nightly-derived-refresh.yml` (denně, nejvyšší `release/vX.Y.Z`, přeskočeno při zmrazení vydání)         | `npm run release:refresh-derived -- --profile=nightly`; na rozdílu udržuje ONE PR otevřené od `chore/derived-refresh`; nikdy nesloučí                                                                         |

Příkazy za tím:

- `npm run facts` vypíše každé odvozené číslo jako JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` vypíše jednu hodnotu, `--snapshot` čte potvrzený snímek místo živého stromu. Ukončete 2, když fakta nelze shromáždit.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recomputes the derived files in one pass, in this order (step ids for `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (the snapshot), `docker-pulls`, `numbers` (the counts gate's rewrite plan applied to the docs, then carried to their `docs/i18n/` mirrors), `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (skipped until the tree ships `syncE2eTimings`), `ui-keys` (prunes keys `en.json` dropped and, with `--rewritten-since=<ref>` — default `origin/main` — re-queues English values rewritten since the last release; the values are translated in the same run by the backend configured in the environment or in `.env` (`OMNIROUTE_TRANSLATION_*`, only those keys are read) or by the Google engine. Without a backend it never writes `__MISSING__` markers: the release profile fails, the nightly skips the keys, and `--allow-untranslated` writes them on purpose), `llm-mirrors` and `verify-generated` (after a write, `check:generated-artifacts` and `check:agent-skills-sync` in release mode must pass; skipped in `--check` and when `--only` leaves it out; a failure is exit 2). The `changelog` step is opt-in (`--with-changelog`, release profile only). `--profile=nightly` never touches a version claim. With `-- --check` it writes nothing and exits 1 when any file would change or a managed value needs a manual edit (listing both); exit 2 on an infrastructure failure. `--json` prints the result as JSON. The `docker-pulls` step sums the pull counts of `diegosouzapw/omniroute` and `cheaperinference/omniroute` on Docker Hub and writes the formatted badge to `docs/badges/docker-pulls.json`. The step is skipped in `--check`, and the refresh continues with any existing badge file intact if a Docker Hub request fails.
- `docs/reference/derived-facts.json` je snímek faktů, které bylo použito při posledním obnovení. Zapisuje to pouze refresh. Generátory README SVG to čtou a testy jednotek PR-time porovnávají potvrzené dokumenty a vygenerované soubory s ním — nikdy s živým kódem. Jediným živým srovnáním sady je "aktualizace vydání uzavírá cyklus" v `tests/unit/check-docs-counts-sync.test.ts`: s aktuálními fakty plán přepisu aktualizace aplikovaný v paměti nezanechává žádný posun STRICT, který nehlásí, a přeplánování nic nemění.

Chcete-li reprodukovat lokálně (výchozí místní spuštění je `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez řešitelného základu (žádné `BASE_SHA`/`BASE_REF`, žádné místní `origin/release/v<version>`) místní běh `pr` vypíše varování a přeskočí rozdíl místo selhání.

### Práce: `i18n-ui-coverage`

| Skript                            | Ověřuje                                                                                                                                                                                                               | Blokování                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | Klíčové pokrytí UI i18n je ≥ 65 %                                                                                                                                                                                     | Ano (oba režimy)           |
| `check:ui-icu`                    | Každá zpráva každého katalogu UI se zkompiluje pomocí `IntlMessageFormat`                                                                                                                                             | Ano (oba režimy)           |
| `check-ui-value-drift` (inline)   | Přepsaná angličtina** hodnota** nezanechává za sebou žádný zastaralý překlad                                                                                                                                          | Ano (pouze režim uvolnění) |
| `check-new-key-coverage` (inline) | A** nový** Anglický klíč je přeložen v každém národním prostředí — a značka `__MISSING__:` je odmítnuta                                                                                                               | Ano (pouze režim uvolnění) |
| `check-key-completeness` (inline) | Každý katalog UI (a u `--catalog=cli` každý katalog CLI ) nese přesně klíčovou sadu svého `en.json`; v režimu `pr` se každý katalog PR měnil proti sobě na základně sloučení                                          | Ano (oba režimy)           |
| `check-translation-ratio`         | Poměr skutečného překladu na národní prostředí (identický s angličtinou / zástupný symbol / chybějící listy mimo seznam povolených) nesmí překročit `config/quality/i18n-translation-baseline.json` + volnou kapacitu | Ano (pouze režim uvolnění) |

Potřebuje `fetch-depth: 0` — brána posunu hodnoty se liší `en.json` proti slučovací základně.

**Dva režimy (od 2026-11-13).** Funkce PR přidává nebo přepisuje klíče v `en.json` (a `bin/cli/locales/en.json`) a nedotýká se žádné jiné lokality; `check:pr-derived-paths` (job `pr-test-policy`, rodina `config/quality/derived-paths/translation.json`) selhává u funkce PR která ano. Ostatní lokality jsou dokončeny jednou za vydání pomocí `release:refresh-derived`, které volá `syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (přidání chybějících klíčů, odstranění vynechaných klíčů, označení překladů přepsané angličtiny pomocí `rewrittenSinceRef`, přeložení) nebo vlny překladu. Brány přečtou režim z `scripts/check/lib/gateMode.mjs`: v režimu `pr` (funkce PRs, `merge_group`, `omni-queue/**`) brány režimu uvolnění nad tisknou `SKIP reason=pr-mode` a ukončí 0; v režimu `release` (vydání PR, tlačí na `main`, `workflow_dispatch`, místní běhy) jsou přísní jako dříve a při vydání PR ti, kteří si uvědomují rozdíl, dostanou `BASE_REF=origin/main`, takže posuzují každou klávesu, kterou cyklus přidal nebo přepsal. Prohlédněte si verdikt feature-PR lokálně pomocí `--mode=pr`.

PR, která stále mění katalogy národního prostředí v režimu `pr` (vlna překladu, aktualizace vydání, oprava pouze překladu), není přeskočena: `check-key-completeness` posuzuje každý katalog, který se změnil, se stejným katalogem na slučovací bázi (`scripts/i18n/lib/touched-catalogs.mjs` PR a selže na klíči, který katalog ztratil, klíč `en.json` chybí, skutečný překlad se změnil na značku `__MISSING__:` nebo do anglického textu, který již neinterpoluje hodnotu placeholders/tags, nebo se nezdaří dotknout se. Nový katalog v PR musí obsahovat celou sadu klíčů `en.json`. To pokrývá, pro katalogy, kterých se PR dotkne, to, co uvidí brány poměru a parity CLI.

Testy jednotek národní parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) se řídí stejnými režimy až do `tests/_helpers/localeParityMode.ts`: v režimu `pr` přeskakují výrazy parity klíčů a ponechávají aktualizaci zástupného symbolu parity klíčů, jejichž angličtina se od základny sloučení změnila (každý klíč, když ho nemůže přečíst mělká pokladna úlohy testu jednotek). Tím pomocníkem je** pouze** podmíněné přeskočení schváleného režimu: `check:test-masking` počítá `.skip(` a `{ skip: true }`, ale ne vypočtené `{ skip: "<reason>" }` které vrací, takže `tests/unit/locale-parity-mode.test.ts` připíná seznam testů, které jej mohou používat — přidání jednoho je zkontrolovanou úpravou tohoto seznamu.

#### `check-ui-value-drift` — zatuchlá-překladová brána

Zachycuje jednu regresi i18n, kterou ostatní brány strukturálně nevidí: anglická hodnota je přepsána a překlady odvozené z _předchozí_ angličtiny zůstávají pozadu, takže neangličtí uživatelé stále čtou sebevědomě formulovanou, nyní chybnou kopii.

Toto bylo skutečně odesláno. `oauthModal.googleOAuthWarning` bylo přepsáno, když přistál pomocník pro přihlášení Antigravity (#5203);** 39 ze 43 lokalit** stále text, který operátorům říká, aby „zkopírovali celý URL a vložili jej níže“ — tok, který pro daného poskytovatele nelze dokončit. Až do #8463 to zůstalo bez povšimnutí, protože:

- `sync-ui-keys` vyplní pouze klíče, které jsou** nepřítomný** , nikdy ty, které jsou** zatuchlý** ;
- `check-ui-keys-coverage` počítá klíč _prezence_, takže zastaralý překlad je hodnocen jako pokrytý;
- `check-translation-drift` sleduje dokumentaci `docs/i18n/<locale>/**.md` zrcadlí — nikdy nečte `src/i18n/messages/*.json`. Běží v jobu `docs-sync-strict`: poradní na PRs, striktní na push a noční; vlna překladu obnovuje zrcadla, nikoli prvek PR.

**Rozlišující, nepodporované základní linií.** Porovnává `en.json` na slučovací bázi s pracovním stromem; pro každý klíč, jehož anglická hodnota se změnila, je jakékoli národní prostředí, které stále obsahuje nedotčený překlad, zastaralé. Tohle schválně** zmrazí již existující dluh** — a diff nemůže odhalit, ze které staré angličtiny pochází dlouholetý překlad, takže brána posuzuje pouze to, čeho se aktuální změna dotýká. Alternativa (základní hodnota hash na klíč) by stála soubor vygenerovaný ~ 600 KB, což je 3 × největší existující základna, která by se střídala s každým i18n PR.

Dva způsoby, jak to uspokojit:

1. aktualizovat dotčené překlady, popř
2. nastavte je na `__MISSING__:<new english>` — běhové prostředí pak obsluhuje opravenou angličtinu (`src/i18n/request.ts::deepMergeFallback`, #7258) a klíčové fronty k překladu.

Pokud je řetězec** význam** změněno, preferovat** přejmenování klíče** : nový klíč nemůže zdědit zastaralý překlad. To je použitý vzor #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Ukončí 0 s `SKIP reason=base-unresolved`, když nelze přečíst základní katalog (mělký klon bez základního ref), zrcadlení `check-openapi-breaking`. Pouze režim uvolnění: funkce PR přepíše angličtinu a zastaví se tam; aktualizace vydání označí překlady, které po sobě zanechala (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, same `findStaleTranslations`).

### Práce: `i18n`

Plná ověřovací matice i18n (jedna úloha na národní prostředí). Celá práce je poradenská.

| Skript                          | Ověřuje                                    | Blokování                                              |
| ------------------------------- | ------------------------------------------ | ------------------------------------------------------ |
| `validate_translation.py quick` | Úplnost překladu podle národního prostředí | **Poradní** (`continue-on-error: true` na celou práci) |

### Práce: `pr-test-policy`

Spouští se pouze na žádostech o stažení.

| Skript                 | Ověřuje                                                                                                                                 | Blokování |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PRs, které mění produkční kód v `src/`, `open-sse/`, `electron/` nebo `bin/` musí zahrnovat nebo aktualizovat testy (Tvrdé pravidlo #8) | Ano       |
| `check:test-masking`   | Změněné testovací soubory nesnižují počet čistých aktiv ani nepřidávají tautologie `assert.ok(true)`                                    | Ano       |
| `check:pr-evidence`    | PR body cituje test/VPS důkazy pro změnu (mechanizuje Hard Rule #18 greppingem PR prose — fragile, viz Backlog)                         | Ano       |

### Práce: `test-vitest`

Běží po `build`. Při selhání se bloky spojí.

| Suite            | Ověřuje                                      | Blokování                                                                                                   |
| ---------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Ano                                                                                                         |
| `test:vitest:ui` | UI komponenty testy — vitest runner          | **Blokování** — již existující selhání jsou v `vitest.config.ts` výslovně vyloučena; nová selhání selhávají |

### Práce: `test-doc-pinned`

Spouští se na vyžádání bez kódu, který mění dokumenty nebo katalogy zpráv (`code != 'true'` a `docs == 'true'` nebo `i18n == 'true'`). Bloky se při selhání sloučí (podmínka přijetí `pr-without-code`, která zrcadlí `if` úlohy).

Takový PR přeskočí jednotky, Vitest a integrační úlohy, ale některé testy čtou dokument nebo katalog jako soubor (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 2026-11-28 běžely pouze v dávce omni-queue, kde dokument PR, který zlomil jednu, zbarvil celou dávku do červena.

| Skript                                        | ano                                                                                                                                     |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Zobrazí seznam sledovaných testovacích souborů, které pojmenovávají změněný dokument nebo katalog nebo adresář, který je obsahuje       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Spustí tento seznam pomocí příkazů `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` a `test:vitest:ui`, číst z `package.json` |

Změněné soubory jsou čteny ze sloučení žádosti o stažení, první rodič proti sloučení (`git diff --name-only --no-renames HEAD^1 HEAD`): co změní PR nad základním tipem, s oběma cestami přejmenování. Úloha nepojmenuje žádnou událost SHA a nenačte nic a selže, pokud checkout není sloučení dvou rodičů.

Test pojmenuje soubor podle literálu cesty, podle importu (relativního nebo prostřednictvím aliasů `@/` a `@omniroute/open-sse/` ) nebo podle šablony s interpolací, jejíž statický adresář se počítá (`docs/i18n/${locale}/...` names `docs/i18n`). Následuje jedna úroveň pomocníků: netestovací modul pod `tests/` nebo `scripts/`, který pojmenuje změněný soubor, připojí každý test, který jej importuje, nebo pojmenuje jeho cestu. Výběr chybuje na straně spuštění testu. Soubor, který žádná sada této úlohy neshromažďuje (specifikace e2e, test dílčího balíčku), je uveden v souhrnu úlohy a nespustí se.

Prázdný výběr ukončí úlohu před jakoukoli instalací. S kódem v rozdílu úloha přeskočí: úlohy jednotky, Vitest a integrace provedou každý test.

Co výběr stále nevidí, a proto stále běží pouze v dávce:

- dokument získaný přes dva nebo více pomocných modulů (pomocník pomocníka);
- dokument čtený skriptem, který test vytvoří, aniž by cestu skriptu pojmenoval jako literál, nebo modulem pod `src/` nebo `open-sse/`, který test importuje.

### Noční pracovní postupy (plánované, poradenské)

Ty běží podle plánu cron (a `workflow_dispatch`), nikdy ne na PRs. Všechny jsou poradní.

| Pracovní postup        | Ověřuje                                                                                                                                                 | Blokování   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | rychlé testy vlastností s náhodným počátečním počtem + vysokým počtem běhů                                                                              | **Poradní** |
| `nightly-resilience`   | brána růstu haldy, vstřikování chaosu, k6 load/soak                                                                                                     | **Poradní** |
| `nightly-llm-security` | promptfoo ochrana vstřikování (režim blokování) sondy + garak (přeskočeno bez tajemství poskytovatele)                                                  | **Poradní** |
| `nightly-schemathesis` | OpenAPI kontrakt fuzzing (schemathesis) proti živému OmniRoute pomocí `docs/openapi.yaml` — povrchů porušení specifikace / neošetřené 500s (fáze 8 B.4) | **Poradní** |
| `nightly-mutation`     | Skóre testování strykerových mutací na rychlé jednotkové dráze — přežívajících mutantů povrch slabá tvrzení                                             | **Poradní** |
| `nightly-compat`       | Matice kompatibility uzlového modulu napříč podporovanými rozsahy `engines.node`                                                                        | **Poradní** |

Release-Green (`nightly-release-green.yml`) také spouští `check:fresh-install-natives` ve svých plánovaných cyklech, nikdy na nátlak. Řeší naše deklarované závislosti jako `npm install -g omniroute`, bez našeho lockfile nebo `overrides` a nestahuje žádný balíček. Nativní balíček, který se rozlišuje na několik verzí, je HARD. Je uveden pouze nativní balíček novější než `package-lock.json`. Když se npm nevyřeší, položka je hlášena jako DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` ponechává `ci.yml`, `preview-artifact.yml`, Release-Green a `preflight-build.sh` v balíčku, který `npm-publish.yml` dodává: stejné skripty, které mění jeho obsah, ve stejném pořadí a stejné možnosti spouštění. `check:pack-boot` vygeneruje příkazy CLI pro svůj vlastní balíček a poté obnoví potvrzené soubory.

Základní linie výkonu (hromada, TTFB, doba sestavení) se zaznamenávají, nejsou hradlovány: viz [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

### `check-key-completeness` — klíč-set paritní brána

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, práce `i18n-ui-coverage`). Porovná sadu klíčů listu každého `src/i18n/messages/<locale>.json` se `en.json` a selže na jakémkoli chybějícím nebo extra listu, bez ohledu na to, kdy byl klíč přidán. Zástupné symboly `__MISSING__:` se počítají jako přítomné (jejich obsah je záležitostí brány poměru). Je absolutním doplňkem dvou bran diff-based/percentage : `check-ui-keys-coverage` vynucuje 80% nejnižší hodnotu na lokalitu (43 chybějících klíčů z 13 000 ~ je stále 99,7 %) a `check-new-key-coverage` posuzuje pouze klíče, které PR přidává do `en.json`. Dávka národního prostředí je generována ze `en.json` dne, kdy byla větev přerušena, a překládá se několik dní, zatímco základna neustále přidává klíče; dávka PR sama nepřidává žádný klíč, takže oba sourozenci zůstali zticha, když dávka 1 (#13044) přistála o 43 klíčů v devíti lokalitách a dávka 2 (#13660) o 10 klíčů v osmi (2026-09-15). Opravte červenou pomocí `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` znamená, že jej zdroj zahodil — `sync-ui-keys` jej zahodil (`--prune-extra`, výchozí nastavení). `--warn` hlásí bez selhání. `--catalog=cli` spustí stejné srovnání přes `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroky žijí v práci `i18n-ui-coverage`. Absolutní kontrolou je pouze režim vydání: funkce PR vidí `SKIP reason=pr-mode` a oprava se spustí v aktualizaci vydání nebo vlně překladu, nikdy ve funkci PR; PR, který mění katalogy lokalit, má každý z nich místo toho posuzován podle slučovací báze (viz "Dva režimy" pod úlohou `i18n-ui-coverage`).

### `check-new-key-coverage` — brána nového klíče i18n

Sourozenec `check-ui-value-drift`. Ten zachycuje anglickou hodnotu, která byla** přepsáno** zatímco jeho překlady zůstaly pozadu; tenhle zachytí anglický klíč, který byl** přidáno** zatímco některé lokality jej nikdy neobdržely.

`check-ui-keys-coverage` tuto třídu nevidí: vynucuje si procentuální minimum na národní prostředí a jedenáct chybějících klíčů z 13 000 ~ ponechává pokrytí na 99,9 %. Procento na jazyk nemůže vyjádřit „tato funkce byla odeslána nepřeložená“ — celá funkce může přistát v novém národním prostředí bez textu a číslo se nikdy nepohne.

Incident, který kóduje: 3. fáze Orchestration Canvas přeložila svých jedenáct klíčů přes 42 lokalit, které v té době existovaly. O několik hodin později dávka v jazyce EU (#13044) přenesla repo do 51 lokalit a devět nově příchozích (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) je nikdy neobdrželo. `deepMergeFallback` nahrazuje angličtinu za chybějící klíč, takže režim selhání byl nepřeložený UI spíše než prázdný UI — skutečný a tichý svou konstrukcí.

Stejně jako jeho sourozenec** uvědomující si rozdíl** , porovnává angličtinu na slučovací základně s pracovním stromem, takže již existující mezery zůstávají zmrazené a brána nepotřebovala žádnou migraci, aby se zapnula.

**Značka `__MISSING__:<english>` to nesplňuje (od 2026-09-17).** Kdysi to bylo zdokumentované odložení — běhové prostředí se vrátí do správného anglického — dokud osm funkcí PRs 16. 9. 2026 nepřidalo 61 klíčů a orazítkovalo značku do všech 65 lokalit místo překladu: tato brána přijala každé, nic neblokovalo PRs a blokovací poměr reálného překladu pak selhal na 2pt.5 % BR tip pro všechny > + 0,5). Značka je nyní posuzována jako chybějící překlad. Režim uvolnění pouze od 13. 11. 2026: funkce PR vidí `SKIP reason=pr-mode` a při uvolnění PR (`BASE_REF=origin/main`) brána posuzuje každou klávesu přidanou v cyklu. Opravte červenou v aktualizaci vydání nebo vlnu překladu pomocí `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` nebo všech lokalit paralelně s `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odděleně-bezpečné, odmítá spustit bez `OMNIROUTE_TRANSLATION_*` env). Klíč, který musí zůstat anglický (připnutý název product/engine/flag ), patří do `scripts/i18n/untranslatable-keys.json`, nikdy za značku. `vi` přímo zakazuje značky (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — zaparkovaná testovací brána

Soubor v seznamu `exclude` `vitest.config.ts` je test, který se nespustí a vypadá jako pokrytí pro toho, kdo čte strom. Za komentářem `// #8618 — pre-existing failure; remove this exclusion when fixed` se nashromáždilo 62 souborů. Vydání #8618 bylo uzavřeno 2026-08-11, zatímco seznam, který sledoval, se rozrostl ze 45 záznamů na 62, přičemž každý nový zdědil komentář ukazující na mrtvý problém. Když byl seznam konečně změřen soubor po souboru (#13204),** 51 z 62 prošlo proti aktuálnímu stromu bez změny zdroje** .

Brána vyžaduje každé vyloučení, které se převede na skutečný soubor, aby (a) pojmenovalo problém se sledováním a (b) se objevilo v `config/quality/vitest-exclusions.json` s jeho naměřeným stavem, takže přidání jednoho je kontrolovatelným rozdílem ve vyhrazeném souboru spíše než o jeden další řádek v poli s 60 položkami. Záměrně znovu nespouští vyloučené testy —, které stojí ~ 10 minut a patří do pravidelné úlohy; inventarizační záznamy, kdy byl každý z nich naposledy měřen.
