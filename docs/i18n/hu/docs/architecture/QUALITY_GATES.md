# Quality Gates Reference (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ez a dokumentum az OmniRoute összes CI-minőségi kapujának mérvadó referenciája.
Ismerteti az egyes kapukat, az általuk ellenőrzött szempontokat, azt, hogy melyik CI-feladatban futnak, hogy
küszöbérték-alapvonalat vagy megfelelt/nem felelt meg szabályt használnak-e, valamint hogy blokkolják-e a buildet, vagy csak tájékoztató jellegűek.

Rövid összefoglalóért és az engedélyezési lista szabályzatáért lásd az „Quality Gates & Ratchets” szakaszt
az `AGENTS.md` fájlban. Ugyanezen rendszer kritikai értékelését, érettségi besorolását és eszközfüggetlen
replikációs tervét lásd a
[Minőségi kapuk kézikönyvében](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-leltár és végrehajtási profilok

### Jelöltek felvétele

A CI és a Quality Gates munkafolyamatok egyaránt stabil eredményt adnak: `Gate / CI` és
`Gate / Quality`. A verziózott felvételi szabályzat minden upstream feladatot kötelezőként
vagy tájékoztató jellegűként sorol fel. Egy alkalmazandó kötelező feladatnak sikeresen le
kell futnia: a hiányzó, megszakított, kihagyott, függőben lévő és ismeretlen eredmények nem
alapozhatnak meg PASS állapotot. Érvényes, csak dokumentációt vagy csak katalógust érintő
besorolás alkalmazhatatlanná tehet egy kódsávot; egy kódot nem tartalmazó PR-nak ehelyett a
`test-doc-pinned` feladatot kell teljesítenie (`pr-without-code` feltétel); egy vázlatos PR
nem elfogadott jelölt. A `hotfix` címke nem mentesít a bizonyítékok alól.

Mindkét munkafolyamat a main/release ágakra irányuló PR-eket, a `main` ágra történő
pushokat, a kézi indítást és a merge-group eseményeket fedi le. A push, a diszpécselés és
a merge-group a teljes kiválasztást futtatja. A `release/**` ágra történő pushok nem indítják
el őket (2026-10-18): minden módosítás már lefutott a mátrixon a saját PR-ján, az egyesített
kombináció pedig a Release-Green feladata (`docs/ops/RUNNER_BOX.md` → Hosted lane).
A forkok és a merge groupok hosztolt futtatókat használnak azokhoz a feladatokhoz, amelyek
egyébként saját üzemeltetésű futtatókat választanának; a bevezetés előtt ellenőrizni kell
a megfelelő hosztolt kapacitás rendelkezésre állását.

Egy szokásos PR a gyors kiválasztást futtatja. A felvételi szabályzat `full-code` sávjai
(csomag-artefaktum, Electron smoke, Bun SQLite, ökoszisztéma- és protokollkliensek) csak
Mergify várólistavázlaton vagy teljes futtatáskor futnak:
`gh workflow run ci.yml --ref <branch>`. Az integrációs csomag (`test-integration`, két
szegmens) 2026-11-28-án kikerült ezekből a sávokból, és minden kódot tartalmazó, kész PR-en
lefut: amíg csak az omni-queue kötegben futott, egy integrációs tesztet elrontó PR önmagában
zöld, a kötegben pedig piros volt.

A böngészős E2E (`test-e2e`, kilenc szegmens, `e2e-surface` feltétel) ugyanezen okból
2026-11-29-én került ki belőlük: a #21442 megváltoztatott egy irányítópulti modális ablakot,
a saját CI-ján kihagyta az E2E-t, és az omni-queue kötegben megbuktatott egy specifikációt.
A teljes futtatás továbbra is lefuttatja minden olyan, kódot tartalmazó eltérésre, amely nem
csak teszteket érint. Egy kész PR lefuttatja, és a `Gate / CI` megköveteli, ha az eltérés
érinti az E2E-felületet; a többi PR kihagyja. A felület egyetlen osztályozókimenet,
az `e2eSurface` (`touchesE2eSurface()` a `scripts/quality/classify-pr-changes.mjs`
fájlban), amelyet mind a feladat `if` feltétele, mind a felvételi feltétel beolvas. Azt
olvassa ki, hogy a PR mit módosít az alaptipp tetején: a futtatás által kijelentkeztetett
merge commit fájljait az első szülőjéhez viszonyítva
(`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` kapcsolóval átadva). A többi
jelző a `base.sha..head.sha` tartományt olvassa, és egy, az alapjához képest lemaradt PR
esetében ez a különbség fordított sorrendben azt is felsorolja, amit az alap az elágazási
pont óta módosított (#21344, 103 committel lemaradva: 333 fájl 8-cal szemben). Ha a merge
commit listája nem olvasható, az `e2eSurface` értéke `true`. A felület:

- az interfész: az `ui` módosítási tartomány (`src/app/(dashboard)/**` és
  `src/shared/components/**`), a `src/app/**` fennmaradó része a `src/app/api/**` és az
  útvonalkezelők nélkül (az irányítópulton kívüli oldalak, az elrendezések, a `globals.css`,
  a hibaoldalak), valamint a szállított `packages/ui-kit/**`; minden esetben a tesztek és
  dokumentumok nélkül;
- a minden oldal által érintett bejegyzések: `src/proxy.ts` és `src/server/authz/**`
  (az authz-folyamat minden oldalhoz eldönti a hozzáférést, beleértve a `/login` felé vezető
  utat is), `next.config.*`, `postcss.config.*`, `package-lock.json` (a `next`, a `react`
  vagy a `@playwright/test` frissítése megváltoztatja az alkalmazást vagy a csomag saját
  futtatóját), `src/i18n/request.ts` és `src/i18n/routeNamespaces.generated.json`, a
  tesztek és dokumentumok nélkül;
- a csomag saját fájljai: `tests/e2e/**`, az ott található `*.test.*` fájlok nélkül
  (az `ecosystem`, a `protocol-clients` és a `system-failover` más feladatokhoz tartozik;
  a Playwright `testMatch` értéke `**/*.spec.ts`, ezért a specifikációk és az általuk
  importált, mellettük lévő modulok számítanak), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` és
  `scripts/dev/run-next-playwright.mjs` (a szerver, amelyet a Playwright elindít).

Szándékosan kimaradnak, hogy az ilyen PR-ok továbbra is először az omni-queue kötegben
teljesítsék az E2E-specifikációkat:

- önmagában a `package.json`: a szkriptjei gyakran változnak, és nem módosítják az
  alkalmazást (egy függőségfrissítés a `package-lock.json` fájlt is módosítja, ami számít);
- `public/**`: statikus fájlok, amelyeket a szerver változatlanul szolgál ki;
- `src/i18n/messages/**`: a csak katalógust érintő eltérés nem kód, ezért az E2E-feladat által
  igényelt build nem fut le rá, a fordítási hullám pedig a kiadáshoz tartozik;
- a megadott útvonalakon kívüli megosztott hookok és tárolók: importgráf nélkül egyetlen
  útvonal-előtag sem határolja el őket;
- backendkód: `src/app/api/**` és minden Next útvonalkezelő
  (`route.ts`, `.tsx`, `.js`, `.mjs`) a `src/app/**` egyéb részeiben, például
  `src/app/a2a/route.ts` és `src/app/healthz/route.ts`. A
  `src/app/(dashboard)/**` alatti kezelő továbbra is az `ui` tartományba tartozik.

Azok a PR-ok, amelyeknek a `Gate / CI` előtt le kell futtatniuk a kilenc szegmenst e feltétel
miatt, a felületen lévő funkció-PR-okon kívül:

- a `main` ágra irányuló kiadási PR, amint kikerül a vázlat állapotból: a merge commitja a
  teljes ciklust tartalmazza;
- a szinkronizáló PR-ok (`main` a következő `release/vX.Y.Z` ágba), amelyeknek az egyesítése
  egy interfészfájlt vagy a fenti bejegyzések egyikét hozza;
- a `chore/derived-refresh` ágból származó robot-PR, amikor módosítja a
  `config/quality/e2e-timings.json` fájlt.

Minden JSON-bizonylat azonosítja a kijelentkeztetett SHA-t, a munkafolyamat-futtatást és a
próbálkozást. A CLI elutasítja a checkout-/esemény-SHA eltérését. A munkafolyamat tesztjei a
szabályzati tagságot az eredményfeladat `needs` listájához kötik, így egy új vagy eltávolított
sáv nem tűnhet el csendben. A bizonylatok a saját munkafolyamatukat fedik le, nem a
közzétételt, a telepítést vagy egy meglévő tájékoztató szkenner belső működését. Mindkét
ellenőrzési név aktiválása az ágak szabályaiban külön adminisztratív módosítás; e feladatok
hozzáadása önmagában nem védi az ágat.

### Egyesítési várólista

> **2026-11-19: a Mergify merge queue megszűnt** (tulajdonosi döntés). A `.mergify.yml` többé
> nem definiál queue-t, és elutasítja a pull requestet összevonó vagy átíró Mergify-parancsokat.
> A kiadási PR-eket kézzel vonjuk össze a „Require green gates on the active release”
> tárházi szabálykészlet alatt (`Gate / CI` + `Gate / Quality`), amíg az omni-queue éles módban
> nem fut, ezt követően pedig az omni-queue-n keresztül ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)).
> A lent ismertetett, Mergify-piszkozatokat kezelő munkafolyamat továbbra is megtalálható a
> `ci.yml` és a `quality.yml` fájlban, de többé nem nyílik Mergify-piszkozat.

A `queue` címke elküld egy PR-t a Mergify queue-jába (`.mergify.yml`). A Mergify piszkozat PR-t
nyit egy `mergify/merge-queue/` ágon, ott a CI lefuttatja a teljes kiválasztást, az eredeti PR
pedig akkor kerül összevonásra, amikor a `Gate / CI`, a `Gate / Quality` és a
`Merge integrity (changelog + generated skills)` sikeres.

Dequeue után egy push nem mindig helyezi vissza a PR-t a queue-ba. Kommenteld rá:
`@mergifyio queue`.

### PR-cím-/törzsszöveg-módosítások és újracélzások

A `ci.yml`, a `quality.yml` és az `api-route-typecheck.yml` a `pull_request` `edited`
eseményére figyel, amelyet a GitHub két különböző dolog esetén küld:

- **Alapág módosítása** (újracélzás, ahogy minden kiadás-fagyasztáskor). Az esemény tartalmazza a
  `changes.base` értéket. A futtatás az új alapon ellenőrzi a headet, pontosan úgy, mint egy
  `synchronize` esetén, a megosztott konkurenciacsoportban, így megszakítja a régi alapon futó,
  elavult futtatást.
- **Cím- vagy törzsszöveg-módosítás** (`changes.title` vagy `changes.body`, `changes.base`
  nélkül). A botok pull requestenként több ilyet is végrehajtanak: a Mergify a queue
  összefoglalóját írja a piszkozataiba, a CodeRabbit a saját összefoglalóját, a Blacksmith
  alkalmazás pedig a láblécét. Az ilyen futtatás saját konkurenciacsoportot kap
  (`-metadata-edit-<run_id>`), így nem tudja megszakítani ugyanazon a headen futó valódi
  futtatást, és minden job ki van hagyva, beleértve a `Merge integrity` jobot is. A futtatás
  eredménye `skipped`.

Az az `edited` esemény, amely egyik módosítást sem nevezi meg, mindent lefuttat.

A kihagyott job neve a ki nem értékelt `name:` kifejezésből származik, ezért minden olyan jobnak,
amelynek ellenőrzését egy fogyasztó név alapján olvassa (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), kifejezésalapú neve
van. Egy szerkesztési futtatás kihagyott jobja így soha nem veszi fel a szükséges nevet, és a
valódi futtatás ellenőrzése marad a legújabb ezen a néven az ág szabályai, a Mergify és az
omni-queue számára. A szükséges nevű kihagyott ellenőrzést az ág szabályai sikeresnek, a
Mergify pedig sikertelennek olvasná, ami miatt a Mergify egy esetben dequeue-olta a #18961-et
(2026-11-04). Az omni-queue nem engedi, hogy egy `skipped` eredménnyel zárult futtatás felülírja
az adott headen lévő valódi futtatásokat
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
A szerződést a `tests/unit/ci-mergify-candidate.test.mjs` és a
`tests/unit/merge-queue/workflows.test.mjs` rögzíti.

### Megőrzött bizonyítékok az elfogadási reduktorban

A `scripts/quality/validate-release-acceptance.mjs` egy megadott tervet és annak
manifesztumait redukálja; nem állapítja meg, hogy a terv lefedi-e a teljes kiadási folyamatot.
A jelentései kifejezetten `releaseAcceptance: false` értéket állítanak be akkor is, ha a terv
`VERIFIED`. A `release-acceptance.yml` munkafolyamat továbbra is árnyék-fixture-öket használ,
nem valódi build-, csomagolási, indítási vagy promóciós igazolásokat.

A CLI az `--evidence-root` kapcsolót igényli a megőrzött bizonyítékok ellenőrzéséhez. A fájlok
feloldása `<evidence-root>/<artifact_id>/<member>` formában történik, majd SHA-256-tal
kerülnek hash-elésre. Bizonyíték nélküli PASS-rekord, hiányzó vagy módosított fájl, nem
biztonságos útvonal vagy szimbolikus hivatkozás megakadályozza az ellenőrzést. A hiányzó fájlok
nem egyenértékűek az üres, sikeres naplókkal. A meglévő SHA-/futtatás-/kísérlet-ellenőrzések
továbbra is függetlenek: az egyező bájtok nem menthetnek meg egy elavult igazolást. A fájl
integritása nem bizonyítja a végrehajtás hitelességét vagy az artifact promócióját.

### Statikus vizsgálati leltár

A verziókezelt npm-alias-leltár és a statikus vizsgálat tagsága a
`config/quality/gate-manifest.json` fájlban található. Futtasd a
`npm run check:gate-manifest` parancsot a szkriptnevek és a `package.json` fájllal szembeni
pontos parancsok ellenőrzéséhez; a hozzáadások, eltávolítások és a parancsok eltérése mind a
helyi hookot, mind a CI módosítás-osztályozási jobjait sikertelenné teszi. Egy alias nem
munkafolyamat-job, mátrixpéldány vagy teszteset: ezeket a számokat nem szabad egymással
felcserélhetőként bemutatni.

A kiválasztott aliasok végrehajtás nélküli megtekintéséhez használd a
`npm run quality:scan -- --list` vagy a `npm run quality:scan:fast -- --list` parancsot. A
futtató az npm belépési pontját hívja meg, így megmarad annak futtatókörnyezete (beleértve a
Bunt is, ahol konfigurálva van). A manifeszt az ezeken a profilokon kívüli aliasokat külön
meghívottként rögzíti, a karbantartási parancsok pedig tiltottak az írásvédett vizsgálati
profilokban.

Ezek a profilok csak a statikus vizsgálatra terjednek ki. Nem tanúsítják a termékteszteket, a
lefedettséget, a csomagolást, a külső ellenőrzéseket vagy egy jelölt teljes kiadási elfogadását.
A munkafolyamatok engedélyezése a kapcsolódó `config/quality/admission-policy.json` és a
`scripts/quality/admission-verdict.mjs` használatával történik. A kiadásmegfigyelő-profilok
különállók; az alkalmazható ellenőrzéseiket és igazolásaikat egymástól függetlenül kell
megvizsgálni. A teljes megfigyelő statikus parancsait a
`config/quality/release-green-static-profile.json` deklarálja, beleértve az `audit:deps`
parancsot, a mutációs tesztek kiválasztását és a fordítási ellenőrzéseket. A betöltő a
`package.json` alapján ellenőrzi az npm-parancsokat, valamint a CI/Quality modellezett
deklarációit; eltérés esetén elutasítja azokat, ahelyett hogy shell-tokeneket hajtana végre
argumentumként. A szükséges scanner által kiadott SKIP/INCOMPLETE kimenet nem állapíthat meg
PASS eredményt. A profil rögzíti a külső kizárásait, és nem helyettesíti a hosztolt
lefedettséget, a tesztmátrixokat, a csomag- vagy telepítési bizonyítékokat. Az alábbi szöveges
leltár referencia, nem bizonyíték arra, hogy egy gate ténylegesen lefutott.

A szkriptek a `scripts/check/` (szabályzati gate-ek) és a `scripts/quality/` (ratchet-motor)
alatt találhatók. A CI forrásigazsága a `.github/workflows/ci.yml`.

### Kiadási PR gyorsútvonal (`quality.yml`)

`.github/workflows/quality.yml` kiegészíti a CI-t a main/release PR-ek, a `main` ágra irányuló
pushok, a dispatch és az egyesítési csoportok esetében. A PR-ek útvonal alapján szűrt gyors
ellenőrzéseket használnak. A véglegesen letiltott duplikált build eltávolításra került; a
valódi build-, csomagolási- és rendszerindítási ellenőrzések továbbra is a CI-ban maradnak.
Az egységtesztcsomag és a vitest csak a CI-ban fut (`Unit Tests (N/16)` és `Vitest`).

| Feladat                                          | Hatókör                                                                                                                                                    | Blokkoló               |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `Docs Gates (fast-path)`                         | Dokumentációs-/kód PR-ek; API-dokumentációs hivatkozások és docs-all                                                                                       | Igen                   |
| `Fast Quality Gates`                             | Kód PR-ek; a ci.yml által nem futtatott statikus ellenőrzések, új kódra vonatkozó ratchetek, TS7-ratchet, elfelejtett testvértesztek (tájékoztató jellegű) | Igen                   |
| `Impacted unit tests (TIA shadow)`               | Kód PR-ek; a módosítás által érintett egységtesztek, a #8084 bizonyítékaként (a `Gate / Quality` hatókörén kívül)                                          | Nem                    |
| `Merge integrity (changelog + generated skills)` | Nem piszkozat PR-ek; változásnapló és generált skill-szinkronizálás                                                                                        | Igen, forkok esetén is |

#### Az elfelejtett testvértesztek jelentése

A `npm run check:forgotten-sibling-tests` a `Fast Quality Gates` egyik tájékoztató jellegű
lépéseként fut, és újra felhasználja a tesztek hatáselemzési térképe mögött álló
importfeloldót.
Minden módosított éles modulhoz determinisztikus
`changed module/symbol -> static consumer -> candidate sibling test` láncokat jelent, amikor a jelölt
teszt hiányzik a pull request diffjéből. A Markdown-összefoglaló és a JSON-eredmény a
`forgotten-sibling-tests` workflow-artefaktumaként megmarad a blokkoló bevezetés előtti
kalibráláshoz.

A barrel-újrakiexportálások és a dinamikus importok csak feloldási diagnosztikát jelentenek;
soha nem hoznak létre blokkoló megállapítást. Az átnézett kivételek a
`config/quality/forgotten-sibling-allowlist.json` fájlban találhatók. Minden bejegyzésnek meg kell neveznie
a fogyasztót és a jelölt tesztet, konkrét indoklást kell adnia, valamint egy GitHub-issue-ra vagy
pull requestre kell hivatkoznia. A hibás formátumú bejegyzések biztonságos alapértelmezéssel
sikert okoznak. A kivételek nem tilthatják le a törölt jelölt tesztet, illetve azt a diffet,
amely `.skip`/`.todo` elemet ad hozzá; az állítások gyengítését és az egyéb elfedéseket továbbra is
a külön blokkoló `check:test-masking` gate kezeli.

### Feladat: `lint`

Kódmódosításokat tartalmazó, a `main` vagy `release/**` ágra engedélyezett PR-ek esetén fut.
Sikertelenség esetén blokkolja az egyesítést.

| Parancsfájl (`npm run ...`)       | Ellenőrzések                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Blokkoló                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| `check:node-runtime`              | A Node.js-verzió a támogatott tartományon belül van                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Igen                                                |
| `check:cycles`                    | Körkörös importálások az összes `src/` + `open-sse/` könyvtárban (AST-alapú, a tsconfig `paths` feloldásával). A puszta futtatás mindig 1-es kóddal lép ki, ha bármilyen ciklus létezik (a #15281 óta fail-closed), és felsorolja az SCC-ket. A `check:cycles:ratchet` (ezt futtatja a CI) blokkol, ha a darabszám meghaladja a `quality-baseline.json` fájlban található `metrics.cycles` küszöbértéket — jelenleg 14, `direction: down`, ezért csak csökkenhet (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Igen (ratchet)                                      |
| `check:boundary`                  | `open-sse → src` csatolás: az engine-ből az alkalmazásba irányuló egyedi fájl-fájl importálások (`scripts/quality/measure-boundary.mjs`; az él-lista a v4 core/module-split helyreállítási teendőlistája). A puszta futtatás tájékoztató jelentést készít (ugyanaz, mint a `quality:boundary`). A `check:boundary:ratchet` (ezt futtatja a CI, és a `quality.yml` gyors kapuinak ratchet ciklusában is szerepel) blokkol, ha a darabszám meghaladja a `quality-baseline.json` fájlban található `metrics.boundaryOpenSseToSrc` küszöbértéket — a mért 771 értékkel lett inicializálva, `direction: down`; a `--update` csak csökkentheti; PR-ek esetén az alaphoz viszonyítva (`--base-ref`, lásd alább)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Igen (ratchet)                                      |
| `check:route-validation:t06`      | A Zod-sémák minden útvonalon jelen vannak (6. szintű szabályzat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Igen                                                |
| `check:any-budget:t11`            | Az `@ts-expect-error // any` darabszáma nem haladja meg a keretet (11. szintű catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Igen                                                |
| `check:provider-consistency`      | A `providers.ts` minden szolgáltatójához tartozik megfelelő bejegyzés a `providerRegistry.ts` fájlban (és fordítva, az engedélyezési listán belül)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Igen                                                |
| `check:model-lifecycle`           | A három kézzel karbantartott útválasztási tábla konzisztens marad a verziókövetésbe bekerült életciklus-pillanatképpel (#11503): a `FITNESS_TABLE` (`taskFitness.ts`) nem pontoz olyan visszavont azonosítót, amelyet a `REGISTRY` képes útválasztani; minden `BUILT_IN_ALIASES` cél megtalálható a `REGISTRY` táblában, és hiányzik a visszavont azonosítók pillanatképéből; minden, a `REGISTRY` táblában még szereplő visszavont azonosító továbbításra kerül, vagy szerepel az `allowedRetiredInCatalog` listában; továbbá a `DEFAULT_DEGRADATION_MAP` egyetlen forrása vagy célja sem szerepel visszavontként ebben a pillanatképben. Ez nem bizonyítja, hogy egy modellt jelenleg egy aktív upstream szolgáltatja ki. Offline módú — összehasonlítást végez a `config/quality/model-lifecycle.json` fájllal, amelyet kézzel frissít a `npm run quality:refresh-model-lifecycle` parancs (hálózat szükséges; nincs bekötve a CI-ba). Az `allowedRetiredInCatalog` egy fokozatos csökkentést kikényszerítő ratchet: csak nyomonkövetési feladattal együtt adj hozzá bejegyzést.                                                                                                                                                                                      | Igen                                                |
| `check:fetch-targets`             | A kliensoldali `src/` könyvtárban lévő minden `fetch("/api/...")` egy valódi `route.ts` fájlra oldódik fel                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Igen                                                |
| `check:deps`                      | A tároló minden `package.json` fájljában szereplő, `npm install` paranccsal telepíthető összes függőség megtalálható a `dependency-allowlist.json` fájlban; az új, verzióhoz nem kötött vagy slopsquattinggal létrehozott csomagok jelölve vannak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Igen                                                |
| `audit:deps`                      | Az npm audit mind az öt független zárolási fájlt ellenőrzi (gyökér, Electron, OpenCode 1-es/2-es verziójú bővítmények és szolgáltató). A magas és kritikus súlyosságú biztonsági tanácsok blokkolják a lekéréses kérelmet, ha az érinti ezen gyökerek valamelyikének `package.json` vagy `package-lock.json` fájlját, valamint minden nem PR-futtatást (az éjszakai Release-Green base-red állapotot nyit meg); a többi lekéréses kérelem figyelmeztetést kap. A `config/quality/dependency-audit-exceptions.json` fájlban szereplő, felülvizsgált és lejáró kivételek (megosztva a `check:vuln-ratchet` ellenőrzéssel) lefedhetik a fejlesztéskor használt csomagok felsorolt, nem kritikus tanácsait; lásd alább a „Függőségi biztonsági tanácsokra vonatkozó kivételek” című részt. A hiányzó vagy sikertelen auditok INCOMPLETE állapotúak és blokkolják a folyamatot. A hatókörönkénti zárolási hash-eket és jelentéseket megőrizzük.                                                                                                                                                                                                                                                                                                                               | Igen                                                |
| `check:lockfile`                  | A `package-lock.json` integritása — HTTPS-regisztrációs adatbázis, integritási kivonatok, gazdagép-felülírások nélkül                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Igen                                                |
| `check:licenses`                  | SPDX-licencengedélyezési lista éles függőségekhez                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Igen                                                |
| `check:tracked-artifacts`         | Nincsenek buildelési artefaktumok / véglegesített `node_modules`-szimbolikus hivatkozások (a husky pre-commit során is lefut; a pre-push szándékosan korlátozott — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Igen                                                |
| `check:ai-attribution`            | Nincs AI-/bot-eredetű `Co-Authored-By` záradék vagy AI-generálási lábléc a PR véglegesítéseiben, címében vagy törzsében — Szigorú szabály #16 (a `quality.yml` gyorsellenőrzési ciklusában a PR→`release/**` esetén — az esemény hasznos adatait olvassa, PR-eken kívül nem végez műveletet —, valamint a `ci.yml` lintelésében egy kizárólag PR-ekre vonatkozó lépésként a PR→`main` esetén; továbbá a husky `commit-msg` hookban; emberi társszerzők engedélyezettek; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:vitest-exclusions`         | Minden Vitest-kizárás megnevez egy követési problémát, és szerepel a `config/quality/vitest-exclusions.json` fájlban (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Igen                                                |
| `check:file-size`                 | A forrásfájlok (`.ts`/`.tsx` a `src/`, `open-sse/`, `electron/`, `bin/` könyvtárakban) a `cap` értékén belül maradnak, a tesztfájlok (`*.test.ts(x)`) pedig a `testCap` értékén belül; a `file-size-baseline.json` fájlban rögzített (`frozen` / `testFrozen`) fájlok mérete nem nőhet a rögzített méret fölé                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Igen                                                |
| `check:error-helper`              | Az executors/handlers egységekben az error response-ok a `buildErrorBody()` / `sanitizeErrorMessage()` függvényeket használják (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Igen                                                |
| `check:migration-numbering`       | A migrációs fájlok neve: a régi `001`–`241` sorozat rögzített, az új fájlok pedig `YYYYMMDDHHMMSS_<description>.sql` formátumúak. A PR alapjához képest elutasítja a törölt migrációt, a kompatibilitási bejegyzés nélküli átnevezést, valamint a nem megfelelő sorrendű vagy módosított migrációt, amelynek végső sémája nem kommutál. A husky pre-commit hookban is lefut, amikor a commit egy fájlt készít elő a `src/lib/db/migrations/` alatt (csak a neveket, a duplikációkat és a rögzített sorozatot ellenőrzi; az alappal való összehasonlítás továbbra is a CI feladata — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:public-creds`              | A `publicCreds.ts` fájlon kívül nem lehetnek szó szerinti OAuth `client_id`/`client_secret` értékek vagy Firebase Web-kulcsok (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Igen                                                |
| `check:db-rules`                  | A `src/lib/db/` modulokon kívül nem lehet nyers SQL; a `localDb.ts` fájlból nem lehet barrel-importokat használni (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Igen                                                |
| `check:known-symbols`             | A diszpécsertáblákban regisztrált szolgáltatói végrehajtók, útválasztási stratégiák és fordítók megfelelnek a lemezen található fájloknak — nincsenek árva vagy nem deklarált szimbólumok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Igen                                                |
| `check:route-guard-membership`    | Minden olyan útvonalat, amely gyermekfolyamatot indít, az `isLocalOnlyPath()` alapján kell osztályozni (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Igen                                                |
| `check:test-discovery`            | A repóban található minden `*.test.ts` / `*.spec.ts` fájlt legalább egy tesztfuttató összegyűjt (ratchet: a `test-discovery-baseline.json` árva fájljainak listája csak rövidülhet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Igen                                                |
| `check:test-tla-order`            | A `tests/unit` alatt egyetlen `node:test` fájl sem regisztrál tesztet, ér el egy felső szintű `await` kifejezést, majd regisztrál további teszteket (#18045; ratchet: a `test-tla-order-allowlist.json` csak rövidülhet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Igen                                                |
| `check:agent-skills-sync`         | A generált agent-skills-összetevők megfelelnek a forráskatalógusnak (nincs eltérés). A kiadási mód minden skillt ellenőriz; egy funkció PR-je (`pr` mód) csak azokat a skilleket ellenőrzi, amelyek generált szövegét módosítja — lásd: [Generált fájlok és származtatott alapvonalak](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | A szolgáltatói logókhoz/eszközökhöz rögzített eredetinformációs bejegyzés tartozik                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | A JSON-konfigurációs fájlok feldolgozhatók, és megfelelnek a repó lintelési szabályainak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `typecheck:core`                  | TypeScript-fordítás hibák nélkül (csak tájékoztató jellegű figyelmeztetések)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Igen                                                |
| `typecheck:noimplicit:core`       | Szigorú `noImplicitAny` — előretekintő; sok korábban meglévő hívási helyhez még annotációkra van szükség                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Tájékoztató jellegű** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | A `tsc` hatóköre az `src/app/(dashboard)/**` könyvtárra korlátozódik (#7033) — a `typecheck:core` válogatott, 27 fájlból álló engedélyezési listája nem tartalmaz egyetlen dashboard TSX-fájlt sem, és a `next build` sem végez típusellenőrzést (`next.config.mjs` a `ignoreBuildErrors: true` beállítást adja meg), ezért az árván maradt azonosítókhoz kapcsolódó regressziók (#6625/#6909) láthatatlanok maradtak a CI számára. A rendszer összeveti az eredményeket a fájlonkénti és TS-kódonkénti darabszám fagyasztott alapszintjével (`config/quality/dashboard-typecheck-baseline.json`, ugyanazzal az elavult állapotot kikényszerítő mintával, mint a `check:known-symbols` esetében) — csak az alapszinthez képest megjelenő ÚJ hibák miatt hiúsul meg az ellenőrzés; a szám `--update` kapcsolóval csökkenthető, amikor egy korábban meglévő hiba javításra került.                                                                                                                                                                                                                                                                                                                                                                                         | Igen                                                |
| `check:build-typecheck`           | A teljes alkalmazás éles környezethez tartozó típusellenőrzése a `tsconfig.build.json` fájlon keresztül (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), amelyre a `typecheck:core` 27 fájlból álló engedélyezési listája és a dashboard-ellenőrzés nem terjed ki. Az eredményt összeveti a `config/quality/build-typecheck-baseline.json` fájllal; új vagy megemelkedett fájlonkénti, illetve kódonkénti darabszám esetén az ellenőrzés meghiúsul, alacsonyabb darabszám esetén pedig a rendszer kéri az alapszint csökkentését. Az `--update` kapcsoló megtagadja a frissítést, ha a futtatás új vagy megemelkedett párost tartalmaz, kivéve, ha átadták a `--force-regressions` kapcsolót, és megtagadja az újonnan elnémított fájlt is, kivéve, ha átadták a `--force-nocheck` kapcsolót; így az alapszint bővítése a sikeres futtatás érdekében és egy végleges elnémítás engedélyezése két különálló, tudatos művelet. A puszta `--force` kapcsolót a rendszer elutasítja. Emellett a build hatókörében ellenőrzi az `@ts-nocheck` használatát a `config/quality/ts-nocheck-baseline.json` alapján, mivel az ezt használó fájl egyáltalán nem jelent diagnosztikai üzeneteket, és egyébként láthatatlan maradna minden ellenőrzés számára. | Igen                                                |

#### A két típusellenőrzési program eltérő válaszokat ad

A `typecheck:core` és a `check:build-typecheck` különböző programokat fordít eltérő
beállításokkal, ezért ugyanaz a fájl az egyikben hibamentes, a másikban pedig tele lehet
hibákkal.

A `tsconfig.build.json` a `"strict": false` beállítást adja meg, ezért a
`noImplicitAny` ki van kapcsolva. A core konfiguráció szigorúbb beállításokkal fordítja
a válogatott, 27 fájlból álló engedélyezési listát, és követi az egyes bejegyzések
importgráfját, így azokat a fájlokat is ellenőrzi, amelyek soha nem jelennek meg a build
programjában.

Ennek fontos következménye van annak megítélésekor, hogy egy fájl típusosan rendben van-e:
a **nulla diagnosztikai üzenet a `check:build-typecheck` alatt nem jelenti azt, hogy nulla**.
Az `@ts-nocheck` eltávolítása 26 fájlból azt mutatta, hogy közülük 23 hibamentes a build
programjában; ezek közül tizenhatban körülbelül 120 implicit-any hiba jelent meg a
szigorú programban. Mielőtt egy fájlt hibamentesnek nyilvánítana, ellenőrizze mindkettőt.

### Feladat: `quality-gate`

A `lint` után fut (beolvassa a lint-feladat ESLint-jelentését), a unit-tesztelési részekkel és
a `test-coverage` feladattal párhuzamosan: nem várja meg a lefedettségvizsgálatot. Hiba esetén
blokkolja az összeolvasztást.

| Script                       | Érvényesít                                                                                                                                                                                                          | Blokkoló                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `quality:collect`            | Kibocsátja a `quality-metrics.json` fájlt (az ESLint figyelmeztetéseinek/hibáinak száma a lint-feladat jelentéséből, OpenAPI- és i18n-felületi lefedettség; ebben a feladatban nincs lefedettségi jelentés)         | Igen (a ratchet előfeltétele) |
| `quality:ratchet`            | A `quality-baseline.json` minden, a `coverage.*` kivételével értéke nem romlott (`--allow-missing --except coverage.`; az ESLint-figyelmeztetések száma ≤ az alapérték)                                             | Igen                          |
| `check:duplication`          | A kódduplikáció (jscpd@4) nem haladja meg a `quality-baseline.json` alapértékét                                                                                                                                     | Igen                          |
| `check:complexity`           | A fájlszintű ciklomatikus komplexitás nem haladja meg a korlátot (a core ESLint `complexity` szabálya + `max-lines-per-function`)                                                                                   | Igen                          |
| `check:cognitive-complexity` | A kognitív komplexitás ratchetje (`eslint-plugin-sonarjs`) — külön ESLint-futtatás; a CI mindkettőt egyetlen `check:complexity-ratchets` lépésként egyesítve futtatja                                               | Igen                          |
| `check:dead-code`            | A nem használt exportok/fájlok ratchetje (knip) nem romlik az alapértékhez képest                                                                                                                                   | Igen                          |
| `check:compression-budget`   | Tömörítési benchmark-költségkeret — motoronként a tokenmegtakarítási minimumok nem romolhatnak                                                                                                                      | Igen                          |
| `check:type-coverage`        | A típussal ellátottság százalékos ratchetje (`type-coverage`) nem romlik; nagyrészt magában foglalja a `typecheck:noimplicit:core` ellenőrzést                                                                      | Igen                          |
| `check:codeql-ratchet`       | A nyitott CodeQL-riasztások száma nem romlik (a lekérdezés a `gh api` használatával történik; token nélkül szabályosan kihagyja) — a frissítési ütemezést és a kézi indítást lásd alább, a „CodeQL ratchet” részben | Igen                          |
| `check:type-scale-ratchet`   | Kit-típusméretezés: a 12 px alatti méretek és a `font-bold` értéke az `src/` alatt csak csökkenhet (`typeScaleSubFloorSizes`, `typeScaleFontBold`); az előzetes commit-hookban is érvényesül                        | Igen                          |

#### A lefedettségi ratchet a `test-coverage` feladatban fut

A `quality-baseline.json` `coverage.*` metrikáit a `quality-gate` nem értékeli. A
`test-coverage` feladat („Lefedettség”) maga értékeli őket, közvetlenül az egyesített jelentést
(`coverage/coverage-summary.json`) létrehozó lépés után:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- A `--only <prefix>` a prefixszel kezdődő nevű metrikákat tartja meg, az `--except <prefix>`
  minden más metrikát tart meg (`scripts/quality/lib/metric-filter.mjs`). A `--only coverage.`
  használatakor a gyűjtő csak a lefedettségi összesítőt olvassa be, semmi mást: nincs ESLint-bejárás
  és nincs lint-artefaktum, így a `test-coverage` nem függ a `lint` feladattól.
- A `test-coverage` feladatban futó ellenőrzés szigorú: nincs benne `--allow-missing`, ezért ha a
  jelentés nem tartalmazza az alapérték valamely `coverage.*` metrikáját, a feladat meghiúsul. Ha egy
  szűrő egyetlen alapérték-metrikát sem választ ki (például elgépelés van a prefixben), a folyamat
  2-es kóddal lép ki ahelyett, hogy nulla metrikával sikeres lenne.
- Az alapérték minden metrikáját pontosan a két feladat egyike értékeli;
  a `tests/unit/build/quality-ratchet-coverage-split.test.mjs` beolvassa az alapértéket és a `ci.yml`
  fájlt, majd meghiúsul, ha a két szelet átfed, vagy egy metrika kimarad.

Miért lett felosztva: a `quality-gate` korábban a `test-coverage` befejezésére várt, hogy csak a
lefedettségi összesítőt olvassa be, így a teljes feladat a CI kritikus útvonalának végére került, az
`--allow-missing` pedig a hiányzó lefedettségi jelentést kihagyott lefedettségi ratchetté alakította.
A determinisztikus ratchetek most azt futtatják, ami éppen történik az egységteszt-shardokban vagy a
lefedettségi feladatban. A lefedettség romlása a `test-coverage` feladatot („Lefedettség” ellenőrzés)
hiúsítja meg, nem többé a „Minőségi ratchet” feladatot.

#### Egységteszt-lefedettség: shardonként egyesítve

Minden `test-unit` shard egyesíti a saját nyers V8-lefedettségét, a `test-coverage` pedig a 16
eredményt egyesíti abba a jelentésbe, amely alapján a döntés megszületik. Minden eseménykor (pull
request, push, omni-queue-jelölt, `merge_group`, dispatch):

- minden shard nyers V8-lefedettséggel futtatja a tesztcsomagot, lezárja azt (`prepare-v8-coverage.mjs pack`),
  a lezárt artefaktumot egy részleges összesítésbe egyesíti (`prepare-v8-coverage.mjs merge-shard`,
  az átvétellel, az ellenőrzéssel és az egyesítéssel, amelyet a `prepare` használ), majd
  `coverage-partial-<attempt>-<shard>` néven feltölti. A részleges artefaktum tartalmazza a forrásául
  szolgáló lezárt nyers manifesztet (`pack-manifest.json`, bájtról bájtra). A sikeres shard nem tölt
  fel mást; a sikertelen shard továbbra is feltölti a nyers fájljait
  `failed-unit-coverage-<attempt>-<shard>` néven;
- a `test-coverage` a `select-v8-coverage.mjs <receipt> 16 partial` paranccsal választja ki minden
  shard előállítóját (a shard legutóbbi, sikeres kísérletét, amelynél a csomagolási, egyesítési és
  feltöltési lépések is befejeződtek: ezt a nyers artefaktumok által követett szabályt a saját
  `v8-shard-partial-provenance-v1` átvételi szabályzata határozza meg), letölti ezt a 16 részleges
  artefaktumot artefaktumazonosító alapján, egyesíti őket (`prepare-v8-coverage.mjs combine`), majd
  a küszöbértékekkel és a fenti lefedettségi ratchettel létrehozza a c8-jelentést.

Zártan hibázik. A `combine` leállítja a feladatot, mielőtt a c8 elindulna, ha egy partial hiányzik, másik próbálkozáshoz, futtatáshoz vagy candidate-hez tartozik, módosították (a csomagolt vagy nyers hash-e megváltozott), egy partial nevét viselő nyers artefaktum, nem az, amelyet a nyugta kiválasztott, a többitől eltérő checkout-gyökér alatt lett egyesítve, vagy a hordozott lezárt jegyzéktől eltérő nyers bemeneteket, bájtokat vagy candidate-forrásokat állít. A `prepare` és a `merge-shard` elutasítja a nyers artefaktum nevét viselő partialt, és minden várt shardnak instrumentált lefedettséget kell hoznia. A lezárt jegyzékkel végzett ellenőrzés deklaratív: azt bizonyítja, hogy a partial és az általa hordozott jegyzék megegyezik, nem pedig azt, hogy a partial ezekből a nyers fájlokból készült, így egy olyan partial, amelyet meghamisítottak, majd egyező jegyzékkel ismét lezártak, átmegy az ellenőrzésen, ahogy korábban egy meghamisított nyers artefaktum is átment. A `tests/unit/build/v8-shard-partials.test.mjs` és a
`tests/unit/build/v8-partial-selection.test.mjs` rögzíti az elutasításokat;
a `tests/unit/build/ci-coverage-per-shard.test.mjs` rögzíti a munkafolyamatot, és végponttól végpontig futtatja a lépéseit.

A valódi futtatásokon mérve (46251359087 és 46277472990): egy partial 25–29 MB, míg a shard nyers
artefaktuma 2,6–2,8 GB volt. Egy shard 40–70 másodperccel tovább fut: a `merge-shard` 55–90 másodpercet vesz igénybe, az általa kiváltott nyers feltöltés pedig 15–26 másodpercig tartott. A leglassabb, beágyazott egyesítéssel mért shard 27,8 percig futott, ami körülbelül 7 perccel kevesebb a `test-unit` minden eseményre érvényes, 35 perces korlátjánál. Az egyesítési lépésnek két időkorlátja van, így egy beragadt egyesítés meghiúsítja a lépést, a shard pedig továbbra is megőrzi a nyers fájljait: a parancs a feladat shelljén belül a `timeout --kill-after=30s 300` alatt fut, a lépés 6 perces `timeout-minutes` értéke pedig megmarad a futtatóügynök biztonsági tartalékának. Önmagában az ügynök korlátja nem lépett életbe, amikor a b156 candidate 3. shardja beragadt (142010779551 feladat, 30 perccel később, a feladat korlátjánál törölve). A heap mérete V8-izolátumonként 2048 MB: a fő szál és legfeljebb 4 ellenőrzőszál a futtató 16 GB-ján belül marad, miközben az egyenként engedélyezett 8192 MB összesen 40 GB-ot jelentett. Az idő a `test-coverage` során térül meg: ez már nem tölti le a nyers artefaktumokat (126–259 másodperc; 21,8 GB helyett 211 MB partial), nem szabadítja fel előzetesen a futtató lemezét (52–147 másodperc; egy hosztolt futtatón 87 GB szabad hely volt a lépés indulása előtt), és nem hajtja végre a nyers egyesítést, amelynél az egyesítés + jelentés + kapu 711–764 másodpercig tartott; a `combine` 26–29 másodpercig futott.

**Egy változás a számokban.** A shardonkénti egyesítés minden nyers bemenet teljes egyesítésével megegyezik a végrehajtásszámban minden függvény minden eltolásánál (azon a futtatáson 87 079 függvényt hasonlítottak össze, és egyiknél sem volt eltérő szám), és ugyanez igaz az utasításokra, sorokra és függvényekre is, amelyek azonosak voltak. Abban viszont nem egyezik meg, hogyan ágyazódnak egymásba a szomszédos tartományok: az egyesítési könyvtár minden lépésben összevonja az azonos számú szomszédos tartományokat, ezért a beágyazás attól a sorrendtől függ, amelyben a minták találkoznak, a c8 pedig tartományonként egy ágat számol. Azon a futtatáson a shardonkénti egyesítés 1360-nal több lefedett ágat, összesen pedig 1359-cel több ágat számolt: a 84,86% 84,93% lett (+0,07 százalékpont). Ez a módszer egyszeri eltolódása, nem zaj: ugyanazon bemenetek teljes egyesítésének átrendezése egy 159 nyers fájlból álló mintán legfeljebb 5-tel változtatta meg az ágak számát a 10 838-ból. A lefedettségi ratchet emiatt nem mozdul el: a `coverage.branches` (65,08-as alappont, felfelé mutató irány) csak csökkenéskor hibázik, a `--require-tighten` tájékoztató jellegű, miközben `_policy.requireTighten` értéke `false` (a sebességi szakasz). Az alappontot a kiadás újraméri, nem ez a változás.

**Hogyan született a váltásról szóló döntés.** A váltásig a shardonkénti egyesítés árnyékban futott a pull requestekben, a teljes egyesítés mellett, és a `scripts/ci/compare-v8-coverage-shadow.mjs` hasonlította össze a kettőt (`coverage-shadow-compare` artefaktum, 14 napos megőrzéssel). Az `acceptable` feltétele az is volt, hogy az ágak összesített száma a mért sorrendi zajon (a referencia 0,05%-án) belül maradjon, amit a fenti beágyazási különbség szükségszerűen meghalad, ezért a váltás kritériuma az `equivalent`: azonos bemenetek, szkriptek, függvények és forrástérképek, azonos szám minden eltolásnál, valamint azonos utasítások, sorok és függvények. A teljes egyesítés
(`prepare`, amelyet a `select-v8-coverage.mjs` továbbra is kiszolgál, ha nincs megadva kind) és az összehasonlítás helyi használatra megmarad: ugyanazokat a lezárt nyers artefaktumokat mindkét módon egyesíti, majd összehasonlítja.

**Ismert korlát.** Egy partial nem hordoz transzformációs bizonyítékot, ezért a `combine` nem tudja az egyik shard forrásra vonatkozó elrendezését a másikéra vetíteni: eleve elutasítja a különböző checkout-gyökerek alatt egyesített partialokat (`partial-checkout-roots-differ`). A hosztolt futtatók egyetlen útvonal alatt végzik a checkoutot, ezért az ottani shardok soha nem különböznek. Az a repository-változó, amely egy pull request teszt-shardjait a saját üzemeltetésű slotokhoz küldi (2026-10-28 óta ki van kapcsolva), különböző útvonalak alatt futtatja azokat: bekapcsolva minden ilyen pull request Coverage feladata meghiúsul ezzel az elutasítással, amíg a partialok nem hordozzák ezt a bizonyítékot (`docs/ops/RUNNER_BOX.md`).

Egy eset ismerten megváltoztatja a végrehajtásszámokat: egy függvényszintű minta (blokk részletei nélkül), amely számot hordoz. A V8 csak akkor jelent blokk részletei nélküli függvényeket, ha azok soha nem futottak le, és 171 ezer valódi függvénymintában egyetlen számmal rendelkező sem jelent meg; az inkrementális egyesítés megtartaná az első két ilyen minta számát, így az eredmény attól függne, mely minták találkoznak először.

### Feladat: `quality-extended`

Vegyes feladat, feladatszintű `continue-on-error` nélkül: egy olyan lépés, amely átadja a `--ratchet` értéket, meghiúsítja a feladatot, ha mért regressziót talál a `quality-baseline.json` fájlhoz képest. Csak a `check:circular-deps` és a scanner telepítési lépése tanácsadó jellegű (lépésszintű `continue-on-error: true`). A külső scannerek telepítése a `gh release download` használatával történik; a `check:secrets` önmagát kihagyja (0-s kilépési kóddal), ha a gitleaks hiányzik, míg a `check:vuln-ratchet`, a `check:workflows` és a `check:openapi-breaking` zártan hibázik, ha hiányzik a mérésük.

| Script                   | Ellenőrzi                                                                                                                                                                                                                                                                  | Blokkoló                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `check:circular-deps`    | Nincsenek körkörös függőségek (dpdm)                                                                                                                                                                                                                                       | **Tájékoztató jellegű**                              |
| `check:bundle-size`      | A csomag mérete nem haladja meg a korlátot; a nem mérhető méret szintén hibát okoz                                                                                                                                                                                         | **Blokkoló a --ratchet használatával**               |
| `check:secrets`          | Titkok keresése (gitleaks) — kihagyja, ha a bináris nem érhető el                                                                                                                                                                                                          | **Blokkoló a --ratchet használatával**               |
| `check:vuln-ratchet`     | A függőségek sérülékenységei (osv-scanner) nem romlanak — a `--ratchet` mérés hiányában INCOMPLETE állapotú hibát jelez (2-es kilépési kód)                                                                                                                                | **Blokkoló a --ratchet használatával**               |
| `check:workflows`        | Munkafolyamatok lintelése (actionlint + zizmor); a hiányzó vagy hibás vizsgálók, az érvénytelen jelentések vagy a hiányzó ratchet-alapvonal INCOMPLETE állapotú hibát okoznak. Az érvényes találatok a kiválasztott szigorú/tájékoztató jellegű/ratchet-házirendet követik | Futtatása kötelező; a zizmor ratchet CI-ben blokkoló |
| `check:openapi-breaking` | A nyilvános API-szerződés ellenőrzése a rögzített esemény-commitokkal szemben (PR merge-base, push előtti állapot, merge-group alap; ütemezett/kézi futtatáskor az első szülő checkoutja); a kötelező mérés sikertelen, ha nem állapítható meg                             | **Blokkoló a --ratchet használatával**               |

### Feladat: `docs-sync-strict`

A `main` vagy `release/**` ágra bekerült PR-ek dokumentációs vagy kódmódosításai esetén fut le. Sikertelenség esetén blokkolja az egyesítést.  
A `quality.yml` fájlban található `docs-gates` feladat szintén lefuttatja a `check:docs-all` ellenőrzést ezekre a módosításokra.

| Szkript                        | Ellenőrzi                                                                                                                                                                                                       | Blokkoló                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `check:docs-all`               | Meta-ellenőrzés, amely egymás után lefuttatja az alábbi 6 al-ellenőrzést                                                                                                                                        | Igen                                   |
| ↳ `check:docs-sync`            | A CHANGELOG és az OpenAPI-verzió konzisztenciáját, a szigorú `llm.txt` tükrözéseket, ha a PR a gyökeret módosítja, valamint a teljes tükörellenőrzéseket kiadási módban                                         | Igen                                   |
| ↳ `check:docs-counts`          | A prózában szereplő darabszámokat (szolgáltatók száma, migrációk száma stb.). Két módja van: `pr` a funkció-PR-ekben, `release` egyéb esetekben — lásd alább a „Származtatott értékek” című részt               | Igen                                   |
| ↳ `check:env-doc-sync`         | A `.env.example` minden környezeti változója szerepel egy dokumentációs táblázatban, és fordítva                                                                                                                | Igen                                   |
| ↳ `check:deprecated-versions`  | Az OmniRoute-hoz kifejezetten hozzárendelt verziókat jelzi (3.6.x és korábbiak). A dátumokat figyelmen kívül hagyja.                                                                                            | Csak `--strict` esetén                 |
| ↳ `check:doc-links`            | A dokumentáció belső Markdown-hivatkozásai valódi fájlokra mutatnak (`[text]`/`(path)` formátum)                                                                                                                | Igen                                   |
| ↳ `check:fabricated-docs`      | A dokumentációban hivatkozott útvonalak, környezeti változók, CLI-parancsok, hooknevek és fájlútvonalak léteznek a kódbázisban. A `--strict` kapcsolóval kemény ellenőrzés; a kapcsoló nélkül lágy hibát jelez. | Igen (CI-ben a `--strict` kapcsolóval) |
| `check:cli-i18n`               | A CLI `t()` kulcsai léteznek a `bin/cli/locales/en.json` fájlban (mindkét módban); a pt-BR / zh-CN / zh-TW egyezése az `en.json` fájllal csak kiadási módban                                                    | Igen                                   |
| `check:openapi-coverage`       | Az OpenAPI-specifikáció a valódi útvonalak legalább a ratchet által meghatározott alsó küszöbét lefedi                                                                                                          | Igen                                   |
| `check:openapi-security-tiers` | Az `openapi.yaml` biztonsági szintjeire vonatkozó annotációk konzisztensek a `routeGuard.ts` besorolásaival                                                                                                     | **Tájékoztató jellegű**                |
| `check:openapi-routes`         | Az `openapi.yaml` minden útvonala valódi `route.ts` fájlra oldódik fel (hallucinációk elleni védelem)                                                                                                           | Igen                                   |
| `check:docs-symbols`           | A `docs/**/*.md` minden `/api/...` hivatkozása valódi `route.ts` fájlra oldódik fel (hallucinációk elleni védelem)                                                                                              | Igen                                   |
| `i18n translation drift`       | A `docs/i18n/**` tükrözései a `.i18n-state.json` fájlhoz képest — PR-ekben tájékoztató jellegű (a tükrözéseket a fordítási hullám frissíti), push esetén és éjszakai futtatáskor szigorú                        | **PR-ekben tájékoztató jellegű**       |

#### A fordítási tükrözések származtatott fájlok (PR-mód és kiadási mód)

A fordítási hullám (`docs/i18n-*` / `chore/i18n-*`, beleértve az ütemezett
`i18n-mirror-refresh.yml` fájlt is) és a kiadási frissítés újraírja a lefordított tükröket és a `.i18n-state.json` fájlt.
A gyökérszintű `llm.txt` fájlt módosító funkció-PR-ek a mechanikusan előállított másolatait is
beküldik. A tükörkapuk a módjukat a `scripts/check/lib/gateMode.mjs` fájlon keresztül, ebben a sorrendben
oldják fel: `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, majd az Actions-esemény. A helyi futtatások alapértelmezett módja a `release`.

- A `check:docs-sync` minden ellenőrzést release módban futtat. A PR mód a package.json/OpenAPI
  verziókat, a gyökérszintű CHANGELOG címsorait és a felülírt dokumentumokat ellenőrzi. Ha a
  `config/quality/derived-paths/*.json` fájlban egy head-ág fordítási íróként van deklarálva,
  mindkét tükörellenőrzést szigorúan futtatja. Az `llm.txt` fájlt vagy annak másolatait módosító
  PR futtatja a szigorú `llm.txt`-ellenőrzést, a lefordított CHANGELOG-tükröket módosító PR pedig
  a szigorú CHANGELOG-ellenőrzést. Mindkét dokumentációs feladat az Actions PR merge commitjának
  első szülőjét használja diff-alapként. Amikor egy PR módosítja a gyökérszintű `llm.txt` fájlt,
  futtasd a `node scripts/i18n/sync-llm-mirrors.mjs` parancsot, és a kimenetét a gyökérszintű
  módosítással együtt commitold. A többi PR esetében a konzisztencia-ellenőrzés eltűri az
  örökölt `llm.txt`-eltérést, ha minden tükör létezik, megtartja a `---` elválasztót, és vagy a
  gyökérszintű törzset, vagy a legtöbb tükörben közös törzset tartalmazza.
- A `check:pr-derived-paths` engedélyezi ezeket a mechanikus másolatokat a gyökérszintű `llm.txt`
  módosítása mellett, ha a commitolt másolatok megegyeznek az alapverziókból előállított másoló
  kimenetével, beleértve a területi beállítások fejléceit is. A többi fordításra a meglévő
  származtatottcsalád-szabályok vonatkoznak.
- A pre-commit hook a `check-docs-sync.mjs --mode=pr` parancsot futtatja, mert egy egyszerű helyi
  futtatás alapértelmezés szerint release módban működik, ahol az alapból örökölt elavult tükör
  minden további commitot blokkolna a fordítási hullám futásáig. Ugyanez a szabály érvényes a
  Husky hook által futtatott minden módérzékeny kapura is: a hook `--mode=pr` kapcsolót ad át,
  a release módú futtatások pedig a szigorú eredményt szolgáltatják.
- A tükörtartalomra vonatkozó egységtesztek (`tests/_helpers/mirrorFreshness.ts`:
  `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`,
  `cli-env-quality-docs-mirrors`, `docs/*-locales`) — release módban minden területi beállítást
  ellenőriznek. PR módban csak azokat a tükröket ellenőrzik, amelyek a `.i18n-state.json` szerint
  aktuálisak az angol forrással (a teljes fájl hash-e, vagy a teszt által rögzített szakasz
  rögzített szakasz-hash-e alapján), az elavultakat pedig indoklással kihagyják. A
  `target_hash` eredetiség-ellenőrzései mindkét módban minden területi beállításra lefutnak. A
  frissesség szakaszonként értendő a `## ` fejlécek szerint, az egységhez tartozó
  `run-translation.mjs` pedig hash-t számít; egy hosszú szakasz (ennek a fájlnak a kapulistája
  körülbelül a felét teszi ki) azt jelenti, hogy a benne végzett bármely módosítás elavulttá teszi
  ezeket a tükröket, és a PR módú ellenőrzéseik a következő hullámig kihagyják őket. Ha egy
  horgony már nem szerepel az angol forrásban, a rendszer a teljes fájl összehasonlítására tér át.
- Az `i18n translation drift` — PR-ekben tájékoztató jellegű, push, éjszakai és kiadási vágási
  futtatások során szigorú, így elavult tükör nem kerülhet kiadásba.

A `scripts/i18n/sync-llm-mirrors.mjs` (amely `syncLlmMirrors()` néven is exportálható, és támogatja a
`--dry-run` kapcsolót) újraírja az `llm.txt` tükröket abban a PR-ben, amely módosítja a forrásukat.
A kiadási frissítés, a fordítási hullám és az ütemezett `i18n-mirror-refresh.yml` is futtatja.
Az ütemezett frissítés száraz futtatással észleli az örökölt eltérést, majd a
`check:docs-all` előtt szinkronizálja a másolatokat.

A `docs/diagrams/` alatti tizenkét README SVG generált fájl
(`scripts/docs/gen-readme-<name>.mjs`; az `npm run docs:readme-diagrams` mindegyiket újragenerálja).
Mindegyikhez tartozik egy bájtonkénti összehasonlítást végző egységteszt
(`tests/unit/docs/readme-*-svg.test.ts`, `test-unit` feladat), amely release módban meghiúsul,
ha a commitolt fájl elavult; PR-ben a `check:generated-artifacts` a PR által módosított SVG-t
bírálja el, az alap ág eltérését pedig a kiadási frissítésre hagyja (lásd:
[Generált fájlok és kiadáskor írt származtatott alapvonalak](#generated-files-and-derived-baselines-written-at-release)) — a `check:docs-counts` pedig a kanonikus számokat a `<text>` csomópontjaikból olvassa — ezért a körvonalazási lépés minden körvonalazott karakterláncot láthatatlan `<text>` elemként tart meg a fájlban. Az SVG kanonikus számokat ellenőrző vizsgálata az
`SVG_DIAGRAM_FILES` fájlban felsorolt fájlokat olvassa
(`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, továbbá `public/images/tier-flow-dark.svg` és
`tier-flow-light.svg`; a free-forever, catalog-entry, recurring-pool és scoring-factors állítások
a `promise-pillars.svg`, `free-tier-budget.svg` és `strategies-grid.svg` fájlokat is olvassák. Az
ezen generátorok által kirajzolt számok (szolgáltatók száma, MCP-eszközök, routingstratégiák,
free-forever szolgáltatók stb.) a tények pillanatképéből, a
`scripts/docs/readmeFacts.mjs` közvetítésével a `docs/reference/derived-facts.json` fájlból
származnak, nem literálokból, így egy diagram újragenerálása bármely ágon reprodukálja a commitolt
fájlt. A `free-tier-budget.svg` sorait szintén ugyanebből a pillanatképből rajzolja
(`code.freeTierBudget`, a tényvizsgálat által rögzített katalógus-összegzés), ezért a
`FREE_MODEL_BUDGETS` módosítása a következő frissítéskor eljut a kártyára, ahelyett hogy a CI
pirosra váltana.

### Származtatott értékek: a `pr` és `release` kapumódok

Egy funkció-PR soha nem ír olyan értéket, amely az alap ág állapotától függ: a szolgáltatók,
migrációk, MCP-eszközök és stratégiák száma, a README SVG-k számai, valamint a tények
pillanatképe. Egyetlen lépés újraszámítja mindegyiket, az `npm run release:refresh-derived`,
amelyet a kiadás és az éjszakai származtatottfrissítés-PR futtat. Ezért **a kiadások között az alap
ág szándékosan le van maradva az élő kódhoz képest**, és egy olyan kapu vagy teszt, amely a fát az
élő kóddal hasonlítaná össze, minden olyan PR-en piros lenne, amely egy testvér-PR szolgáltatót
adott hozzá. A származtatott értékeket elbíráló kapuk ezért a
`scripts/check/lib/gateMode.mjs` által feloldott két mód egyikében futnak (az első találat nyer):

1. `--mode=pr|release` a parancssorban;
2. az `OMNIROUTE_GATE_MODE` környezeti változó (`pr` vagy `release`);
3. automatikusan, a GitHub Actions eseményből: egy olyan `pull_request`, amelynek head ága nem `release/v*`,
   egy `merge_group`, vagy egy `omni-queue/**` ágra történő push → `pr`; minden más (push, schedule,
   dispatch, a `release/v* → main` kiadási PR, bármely helyi futtatás) → `release`.

Mit jelez hibaként a `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) az egyes módokban:

| Mód       | Hibát jelez                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Az aktuális tények szükségesek |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| `release` | Minden ellenőrzés, szigorú egyezés a fából összegyűjtött tényekkel (a kapu mindig is így működött): az elavult szám, verzió, lefedettségi küszöbérték vagy SVG-szám STRICT eltérés                                                                                                                                                                                                                                                                                                                                                               | Igen                           |
| `pr`      | Csak azt, amit a módosítás végzett, a PR alapjához képest összehasonlítva, ugyanazokkal az állításkinyerőkkel: (1) egy kezelt érték, amely az alapban nem létezett az adott ellenőrzéshez és fájlhoz („A PR módosított egy kezelt számot — állítsd vissza a sort az alap szövegére”); (2) egy kötelező állítás, amelyet az alap tartalmazott, de a head elveszített. Az aktuális tényeket nem igénylő tartalmi invariánsok ugyanúgy futnak, mint `release` módban; a csak kiadásra vonatkozó ellenőrzések fel vannak sorolva és ki vannak hagyva | Nem                            |

Az ügynökutasítás-fájlok egyáltalán nem tartalmaznak származtatott számot: az `AGENTS.md`, az `llm.txt` (és annak
`docs/i18n/*/llm.txt` másolatai), a bs `AGENTS.md`-elágazás, az `open-sse/services/AGENTS.md`,
a `src/shared/constants/agentSkills.ts`, a `skills/README.md` és minden `skills/*/SKILL.md` a forrásra (például a
`src/shared/constants/routingStrategies.ts` fájlban található `ROUTING_STRATEGY_VALUES` értékre), valamint az
`npm run facts` parancsra hivatkozik. A „Ne legyenek származtatott számok (ügynökutasítás-fájl …)” invariáns mindkét módban hibát jelez az ilyen fájlokban található szám esetén (szolgáltatók, migrációk, MCP-eszközök és hatókörök, útválasztási stratégiák, pontozási tényezők, módcsomagok), így a kiadási frissítésnek soha nem kell átírnia egy utasításfájlt.

`pr` módban az írási ágak módosíthatják a kezelt értékeket: `chore/derived-*` (az éjszakai frissítési PR),
`release/v*`, valamint a fordítási hullámok `docs/i18n-*` és `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). A várakozási sor kötegeit (`merge_group`, Mergify-vázlatok,
`omni-queue/**`) nem ellenőrizzük újra: olyan PR-okat összesítenek, amelyeket a kapu már egyenként ellenőrzött.

Kilépési kódok: `0` tiszta · `1` STRICT eltérés (vagy `--strict` kapcsolóval engedélyezett eltérés), illetve kezeltérték-sértés · `2` infrastruktúra — a kódból nem sikerült összegyűjteni a tényeket (az tsx-próba sikertelen volt vagy időtúllépés történt; az időkorlátot az `OMNIROUTE_FACTS_TIMEOUT_MS` határozza meg, alapértelmezés szerint 600000 ms), vagy CI-ben nem sikerült feloldani a PR diff-alapját. A 2-es kilépési kód soha nem dokumentációs eltérés: futtasd újra a feladatot, vagy javítsd a környezetet.

Hol fut az egyes módokban:

| Hol                                                                                                            | Mód                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Feature PR — `ci.yml` job `docs-sync-strict`, `quality.yml` lépés: "Docs accuracy"                             | `pr` (automatikus); a job az alapot `BASE_SHA` értékeként adja át, és `fetch-depth: 2` beállítással checkoutolja                                                                                                                           |
| `merge_group`, `omni-queue/**` jelöltek, a merge train teljes kapulistája                                      | `pr`                                                                                                                                                                                                                                       |
| Release PR (`release/v* → main`), pushok, ütemezett és manuális futtatások                                     | `release`                                                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                   | A HARD elemek `OMNIROUTE_GATE_MODE=pr` beállítással futnak ("megtörte az alapot?"); a DRIFT elem, a `derived-refresh`, a `npm run release:refresh-derived -- --check` parancsot futtatja (szigorú nézet, soha nem nyit base-red állapotot) |
| Release (`/generate-release` 0a. és 1. fázisa; a skill bekötése külön, tulajdonos által jóváhagyott módosítás) | A `npm run release:refresh-derived` írja a származtatott fájlokat; a release PR saját ellenőrzései ezután `release` módban futnak                                                                                                          |
| `nightly-derived-refresh.yml` (naponta, a legmagasabb `release/vX.Y.Z`, release-freeze alatt kihagyva)         | `npm run release:refresh-derived -- --profile=nightly`; eltérés esetén egyetlen nyitott PR-t tart fenn a `chore/derived-refresh` ágról; soha nem mergel                                                                                    |

A mögötte álló parancsok:

- A `npm run facts` minden származtatott számot JSON-ként ír ki (`scripts/release/facts.mjs`).
  A `--key=code.mcpTools` egyetlen értéket ír ki, a `--snapshot` pedig az éles fa helyett a commitolt pillanatképet olvassa be. 2-es kilépési kódot ad vissza, ha a tények nem gyűjthetők be.
- A `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) egyetlen menetben, a következő sorrendben számítja újra a származtatott
  fájlokat (a `--only=` lépésazonosítói): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (a pillanatkép), `docker-pulls`, `numbers`
  (a counts kapu újraírási terve alkalmazva a dokumentációra, majd továbbvezetve azok `docs/i18n/`
  tükörfájljaira), `readme-diagrams`, `skills` (generált `SKILL.md`), `e2e-timings` (kihagyva addig, amíg a fa
  nem tartalmazza a `syncE2eTimings` elemet), `ui-keys` (eltávolítja az `en.json` által elhagyott kulcsokat, és a
  `--rewritten-since=<ref>` beállítással — alapértelmezés szerint `origin/main` — újra sorba állítja a legutóbbi
  kiadás óta átírt angol értékeket; az értékeket ugyanebben a futásban fordítja a környezetben vagy a `.env` fájlban
  konfigurált backend (`OMNIROUTE_TRANSLATION_*`, csak ezeket a kulcsokat olvassa), illetve a Google-motor. Backend
  nélkül soha nem ír `__MISSING__` jelölőket: a release profil meghiúsul, az éjszakai futás kihagyja a kulcsokat,
  a `--allow-untranslated` pedig szándékosan kiírja őket), `llm-mirrors` és `verify-generated` (írás után a
  `check:generated-artifacts` és a `check:agent-skills-sync` ellenőrzéseknek release módban sikeresnek kell lenniük;
  `--check` esetén és akkor, ha a `--only` kihagyja, kimarad; hiba esetén 2-es kilépési kód). A
  `changelog` lépés opt-in (`--with-changelog`, csak release profil esetén). A `--profile=nightly`
  soha nem módosít verzióra vonatkozó állítást. A `-- --check` beállítással nem ír semmit, és 1-es kilépési kódot ad,
  ha bármely fájl módosulna, vagy ha egy kezelt érték manuális szerkesztést igényel (mindkettőt felsorolja); 2-es
  kilépési kódot ad infrastruktúrahiba esetén. A `--json` az eredményt JSON-ként írja ki. A `docker-pulls` lépés
  összegzi a `diegosouzapw/omniroute` és a `cheaperinference/omniroute` Docker Hubon elért letöltésszámait, és a
  formázott jelvényt a `docs/badges/docker-pulls.json` fájlba írja. A lépés `--check` esetén kimarad, és a
  frissítés változatlanul folytatódik a meglévő jelvényfájllal, ha egy Docker Hub-kérés sikertelen.
- A `docs/reference/derived-facts.json` a legutóbbi frissítés által használt tények pillanatképe. Csak
  a frissítés írja. A README SVG-generátorai ezt olvassák, a PR-időben futó egységtesztek pedig az
  ebből származó commitolt dokumentációt és generált fájlokat hasonlítják össze — soha nem az éles kóddal.
  A csomag egyetlen éles összehasonlítása a „a release-frissítés lezárja a ciklust” a
  `tests/unit/check-docs-counts-sync.test.ts` fájlban: az éles tényekkel a frissítés memóriában alkalmazott
  újraírási terve nem hagy olyan STRICT eltérést, amelyet nem jelent, az újratervezés pedig nem módosít semmit.

Helyi reprodukáláshoz (a helyi futtatás alapértelmezés szerint `release` módot használ):

```bash
npm run check:docs-counts                                       # release: szigorú, éles tények
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ezt ítélik meg egy feature PR esetén
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ezt írná újra a release
```

Feloldható alap nélkül (nincs `BASE_SHA`/`BASE_REF`, és nincs helyi `origin/release/v<version>`) egy helyi
`pr` futtatás figyelmeztetést ír ki, és a meghiúsulás helyett kihagyja az eltérés vizsgálatát.

### Job: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                                                  | Blocking                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `check-ui-keys-coverage` (inline) | A UI i18n-kulcsok lefedettsége ≥ 65%                                                                                                                                                                                                       | Igen (mindkét módban)      |
| `check:ui-icu`                    | Minden UI-katalógus minden üzenete lefordítható az `IntlMessageFormat` segítségével                                                                                                                                                        | Igen (mindkét módban)      |
| `check-ui-value-drift` (inline)   | Egy átírt angol **érték** nem hagy maga után elavult fordítást                                                                                                                                                                             | Igen (csak kiadási módban) |
| `check-new-key-coverage` (inline) | Egy **új** angol kulcs minden területi beállításnál le van fordítva — a `__MISSING__:` jelölőt elutasítja                                                                                                                                  | Igen (csak kiadási módban) |
| `check-key-completeness` (inline) | Minden UI-katalógus (és `--catalog=cli` esetén minden CLI-katalógus) pontosan az `en.json` kulcskészletét tartalmazza; `pr` módban minden katalógus önmagához képest a merge base-en                                                       | Igen (mindkét módban)      |
| `check-translation-ratio`         | Területi beállításonként a valódi fordítások aránya (az angollal azonos / helyőrzőt tartalmazó / hiányzó, az engedélyezési listán kívüli elemek) nem haladhatja meg a `config/quality/i18n-translation-baseline.json` + tűréshatár értékét | Igen (csak kiadási módban) |

`fetch-depth: 0` szükséges — az értékeltérés-ellenőrzés az `en.json` fájlt a merge base-hez képest hasonlítja össze.

**Két mód (2026-11-13 óta).** Egy feature PR kulcsokat ad hozzá vagy ír át az `en.json` fájlban (valamint a
`bin/cli/locales/en.json` fájlban), és egyetlen másik területi beállítást sem módosít; a
`check:pr-derived-paths` (a `pr-test-policy` job, a `config/quality/derived-paths/translation.json` család)
meghiúsítja az ezt megtevő feature PR-t. A többi területi beállítás frissítése kiadásonként egyszer történik a
`release:refresh-derived` segítségével, amely meghívja a `syncUiKeys()` függvényt a
`scripts/i18n/sync-ui-keys.mjs` fájlban (hiányzó kulcsok hozzáadása, törölt kulcsok eltávolítása, az átírt angol
szövegek fordításainak `rewrittenSinceRef` jelölése, fordítás), vagy egy fordítási hullám keretében.
Az ellenőrzések a módot a `scripts/check/lib/gateMode.mjs` fájlból olvassák ki: `pr` módban (feature PR-ek,
`merge_group`, `omni-queue/**`) a fent említett kiadási módú ellenőrzések kiírják a `SKIP reason=pr-mode` üzenetet,
majd 0-s kódot adnak vissza; `release` módban (a kiadási PR, a `main` ágra küldött pushok,
`workflow_dispatch`, helyi futtatások) a korábbiakhoz hasonlóan szigorúak, a kiadási PR-en pedig a különbségérzékeny
ellenőrzésekhez `BASE_REF=origin/main` tartozik, így minden, a ciklusban hozzáadott vagy átírt kulcsot elbírálnak.
A feature PR eredményének előnézete helyben a `--mode=pr` kapcsolóval tekinthető meg.

Egy olyan PR, amely `pr` módban továbbra is módosít területi beállításokat tartalmazó katalógusokat (fordítási hullám,
kiadási frissítés, csak fordítást érintő javítás), nem kerül kihagyásra: a `check-key-completeness` minden módosított
katalógust a merge base-en található ugyanazon katalógushoz viszonyítva bírál el
(`scripts/i18n/lib/touched-catalogs.mjs`), és meghiúsul, ha a katalógus elveszített egy kulcsot, az `en.json` nem
tartalmaz egy kulcsot, egy valódi fordítás `__MISSING__:` jelölővé vagy angol szöveggé változott, vagy egy olyan
érték már nem interpolálja egy, a PR által nem érintett angol szöveg helyőrzőit/címkéit. A PR-ban újonnan létrehozott
katalógusnak a teljes `en.json` kulcskészletét tartalmaznia kell. Ez lefedi a PR által módosított katalógusok esetén
azt, amit az arány- és a CLI-paritási ellenőrzések látnának.

A területi beállítások paritásának egységtesztjei (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) ugyanazokat a módokat követik a `tests/_helpers/localeParityMode.ts` segítségével:
`pr` módban kihagyják a kulcsparitásra vonatkozó állításokat, és a kiadási frissítésre hagyják az olyan kulcsok
helyőrző-paritását, amelyek angol szövege megváltozott a merge base óta (minden kulcsét, ha az egységtesztelési job
sekély klónja nem tudja azt kiolvasni). Ez a segédfüggvény az **egyetlen** engedélyezett, módfüggő kihagyás:
a `check:test-masking` a `.skip(` és a `{ skip: true }` előfordulásait számolja, de az általa visszaadott
számított `{ skip: "<reason>" }` értéket nem, ezért a `tests/unit/locale-parity-mode.test.ts` rögzíti az ezt használni
engedélyezett tesztek listáját — egy új elem hozzáadása a lista felülvizsgált módosítása.

#### `check-ui-value-drift` — elavult fordítások ellenőrzése

Az egyetlen olyan i18n-regressziót észleli, amelyet a többi ellenőrzés szerkezetileg nem képes felismerni: egy angol értéket
átírnak, a korábbi angol szövegből származtatott fordítások pedig elavultak maradnak, így a nem angol nyelvű felhasználók
továbbra is magabiztos hangvételű, de immár hibás szöveget olvasnak.

Ez ténylegesen élesben került bevezetésre. Az `oauthModal.googleOAuthWarning` szövegét átírták, amikor bekerült az
Antigravity bejelentkezési segédje (#5203); **43 területi beállításból 39** továbbra is azt közölte a kezelőkkel, hogy
„másolja ki a teljes URL-t, és illessze be alább” — ez a folyamat ennél a szolgáltatónál nem hajtható végre. Ez a
#8463-ig észrevétlen maradt, mert:

- a `sync-ui-keys` csak a **hiányzó** kulcsokat pótolja, az **elavultakat** soha;
- a `check-ui-keys-coverage` a kulcs _jelenlétét_ számolja, ezért egy elavult fordítás lefedettnek számít;
- a `check-translation-drift` a `docs/i18n/<locale>/**.md` dokumentációs tükröket követi —
  soha nem olvassa az `src/i18n/messages/*.json` fájlokat. A `docs-sync-strict` jobban fut: PR-eken tájékoztató jellegű,
  push és nightly futtatáskor szigorú; a fordítási hullám a tükröket frissíti, nem a feature PR-t.

**Difftudatos, nem baseline-alapú.** Az egyesítési bázisnál lévő `en.json` fájlt hasonlítja össze a
munkafával; minden olyan kulcs esetén, amelynek angol értéke megváltozott, az a locale, amely még
érintetlen fordítást tartalmaz, elavult. Ez szándékosan **befagyasztja a korábban meglévő tartozást** — egy
diffből nem derülhet ki, hogy egy régi fordítás melyik korábbi angol szövegből származott, ezért az ellenőrzés
csak azt vizsgálja, amit az aktuális módosítás érint. Az alternatíva (kulcsonkénti hash-alapú baseline) egy
körülbelül 600 KB-os generált fájl árán lenne megvalósítható, amely a legnagyobb meglévő baseline méretének
háromszorosa, és minden i18n PR során változna.

Kétféleképpen teljesíthető:

1. frissítsd az érintett fordításokat, vagy
2. állítsd őket `__MISSING__:<new english>` értékre — a futtatókörnyezet ekkor a javított angol szöveget szolgálja ki
   (`src/i18n/request.ts::deepMergeFallback`, #7258), a kulcs pedig fordításra váróként lesz sorba állítva.

Ha a szöveg **jelentése** megváltozott, inkább **nevezd át a kulcsot**: egy új kulcs nem örökölhet elavult
fordítást. Ezt a mintát használta a #8463.

```bash
npm run i18n:check-value-drift          # szigorú (ezt futtatja a CI)
npm run i18n:check-value-drift:warn     # csak jelentés
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

A folyamat 0-val lép ki, és `SKIP reason=base-unresolved` értéket ad vissza, amikor az alap-katalógus nem olvasható
(az alap-referencia nélküli sekély klón esetén), a `check-openapi-breaking` működését követve. Csak kiadási módban:
egy feature PR átírja az angol szöveget, majd megáll; a kiadás frissítése megjelöli az utána hátrahagyott fordításokat
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, ugyanazt a `findStaleTranslations` függvényt
használva).

### Feladat: `i18n`

Teljes i18n-validációs mátrix (locale-onként egy feladat). A teljes feladat csak tájékoztató jellegű.

| Szkript                         | Ellenőrzés                          | Blokkoló                                                       |
| ------------------------------- | ----------------------------------- | -------------------------------------------------------------- |
| `validate_translation.py quick` | A fordítás teljessége locale-onként | **Tájékoztató** (`continue-on-error: true` a teljes feladaton) |

### Feladat: `pr-test-policy`

Csak pull requestek esetén fut.

| Szkript                | Ellenőrzés                                                                                                                                                                      | Blokkoló |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | Azoknak a PR-eknek, amelyek éles kódot módosítanak a `src/`, `open-sse/`, `electron/` vagy `bin/` könyvtárban, teszteket is tartalmazniuk vagy frissíteniük kell (Hard Rule #8) | Igen     |
| `check:test-masking`   | A módosított tesztfájlok nem csökkentik az assertelések nettó számát, és nem adnak hozzá `assert.ok(true)` tautológiákat                                                        | Igen     |
| `check:pr-evidence`    | A PR leírása tesztelési/VPS-bizonyítékot hivatkozik a módosításhoz (a Hard Rule #18 szabályt a PR szövegének grepelésével valósítja meg — törékeny, lásd a Backlogot)           | Igen     |

### Feladat: `test-vitest`

A `build` után fut. Sikertelenség esetén blokkolja az egyesítést.

| Tesztcsomag      | Ellenőrzés                                                        | Blokkoló                                                                                                                                |
| ---------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-szerver (110 eszköz), autoCombo, gyorsítótár — vitest-futtató | Igen                                                                                                                                    |
| `test:vitest:ui` | UI-komponensek tesztjei — vitest-futtató                          | **Blokkoló** — a korábban meglévő hibák kifejezetten ki vannak zárva a `vitest.config.ts` fájlban; az új hibák meghiúsítják a feladatot |

### Feladat: `test-doc-pinned`

Olyan pull request esetén fut, amely nem tartalmaz kódot, hanem dokumentumokat vagy üzenetkatalógusokat módosít
(`code != 'true'` és `docs == 'true'` vagy `i18n == 'true'`). Sikertelenség esetén blokkolja az egyesítést
(a `pr-without-code` felvételi feltétel tükrözi a feladat `if` feltételét).

Az ilyen PR kihagyja az egység-, Vitest- és integrációs feladatokat, egyes tesztek azonban fájlként olvasnak be
egy dokumentumot vagy katalógust (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28-ig ezek csak az omni-queue kötegben futottak, ahol egy hibát okozó
docs PR az egész köteget pirosra állította.

| Szkript                                       | Művelet                                                                                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Felsorolja azokat a követett tesztfájlokat, amelyek egy módosított dokumentum vagy katalógus nevét, illetve az azt tartalmazó könyvtárat említik    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | A listát a `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` és `test:vitest:ui` parancsaival futtatja, a `package.json` fájlból beolvasva |

A módosított fájlokat a pull request egyesítési commitjából olvassa be, az első szülőt hasonlítva az egyesítéshez
(`git diff --name-only --no-renames HEAD^1 HEAD`): azt, amit a PR az alap legfrissebb állapotához képest módosít,
az átnevezés mindkét útvonalával együtt. A feladat nem nevezi meg az esemény SHA-ját, és nem tölt le semmit;
sikertelen, ha a checkout nem két szülővel rendelkező egyesítési commit.

Egy teszt fájlt nevezhet meg útvonalliterállal, importtal (relatív módon vagy a `@/` és
`@omniroute/open-sse/` aliasokon keresztül), illetve interpolációt tartalmazó template-tel, amelynek statikus
könyvtárrésze számít (`docs/i18n/${locale}/...` a `docs/i18n` könyvtárat nevezi meg). A segédprogramok egy szintjét
követi: egy `tests/` vagy `scripts/` alatti, nem tesztmodul, amely megnevezi a módosított fájlt, rögzít minden olyan
tesztet, amely importálja vagy az útvonalát megnevezi. A kiválasztás inkább túl sok teszt futtatása felé téved.
Azokat a fájlokat, amelyeket a feladat egyik tesztcsomagja sem gyűjt össze (például egy e2e-specifikációt vagy
egy alcsomag tesztjét), a feladat összefoglalója felsorolja, de nem futtatja.

Az üres kijelölés minden telepítés előtt befejezi a feladatot. Ha a diff kódot tartalmaz, a feladat kihagyja: az
egységteszt-, Vitest- és integrációs feladatok minden tesztet lefuttatnak.

A kijelölés továbbra sem látja a következőket, ezért ezek továbbra is csak a kötegelt futásban futnak:

- egy dokumentumot, amelyet két vagy több segédmodulon keresztül érnek el (egy segédmodul segédmodulján keresztül);
- egy dokumentumot, amelyet egy teszt által elindított szkript olvas be anélkül, hogy a teszt a szkript elérési útját literálként megadná,
  vagy egy olyan modult, amelyet a teszt a `src/` vagy az `open-sse/` alatt importál.

### Éjszakai munkafolyamatok (ütemezett, tájékoztató jellegű)

Ezek cron-ütemezés szerint (és `workflow_dispatch` esetén) futnak, PR-okon soha. Mindegyik tájékoztató jellegű.

| Munkafolyamat          | Ellenőrzés                                                                                                                                                                                  | Blokkoló        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | fast-check tulajdonságtesztek véletlenszerű seed értékkel + magas futásszámmal                                                                                                              | **Tájékoztató** |
| `nightly-resilience`   | heap-növekedési kapu, kaotikus hibabefecskendezés, k6 terheléses/tartóssági teszt                                                                                                           | **Tájékoztató** |
| `nightly-llm-security` | promptfoo befecskendezés elleni védelem (blokkoló mód) + garak próbák (provider secret nélkül kihagyva)                                                                                     | **Tájékoztató** |
| `nightly-schemathesis` | OpenAPI-szerződés fuzz tesztelése (schemathesis) egy élő OmniRoute-tal a `docs/openapi.yaml` használatával — felfedi a specifikáció megsértéseit / nem kezelt 500-as hibákat (8. fázis B.4) | **Tájékoztató** |
| `nightly-mutation`     | Stryker mutációtesztelési pontszám a gyors egységteszt-sávon — a túlélő mutánsok gyenge ellenőrzéseket jeleznek                                                                             | **Tájékoztató** |
| `nightly-compat`       | Node motor-kompatibilitási mátrix a támogatott `engines.node` tartományok között                                                                                                            | **Tájékoztató** |

A teljesítmény-alapértékeket (heap, TTFB, buildelési idő) rögzítjük, de nem használjuk kapuként: lásd: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Sebességi fázis (2026-08-30 → v4.0 LTS): minden alapérték 20%-kal lazítva

Tulajdonosi döntés (2026-08-30): a v4.0 modularizálásáig a szállítási sebesség fontosabb
az adósságszint tartásánál. Minden **numerikus** ratchet-alapértéket egyetlen,
auditálható lépésben 20%-kal lazítottunk, a fázist pedig a
`config/quality/quality-baseline.json` fájl deklarálja:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Mi változott                                                                                                                                                                                                                                                        | Hol                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `metrics.*.value` — az alacsonyabb érték a jobb típusú számok ×1.2, a magasabb érték a jobb típusú százalékok ÷1.2 (a 60-as lefedettségi alsó korlát megmaradt, az `eslintErrors` továbbra is 0, az `eslintWarnings` pedig a befagyasztott elnyomásszám 20%-a lett) | `quality-baseline.json` (az `_relax_velocity_2026_08_30` megjegyzés minden előtte → utána értéket felsorol) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                                                    | `complexity-baseline.json`, `duplication-baseline.json`                                                     |
| `cap`, `testCap`, valamint minden `frozen[*]` / `testFrozen[*]` sorlimit ×1.2                                                                                                                                                                                       | `file-size-baseline.json`                                                                                   |
| Fájlonkénti / TS-kódonkénti számok ×1.2                                                                                                                                                                                                                             | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json`      |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                                                 | `scripts/check/check-openapi-coverage.mjs`                                                                  |
| A `--require-tighten` tanácsadó jellegűvé válik, amikor az `_policy.requireTighten === false`                                                                                                                                                                       | `scripts/quality/check-quality-ratchet.mjs`                                                                 |
| Az éjszakai `bank-ratchet-shrinks` szünetel (a mért csökkenést bankolná, és megszüntetné a rendelkezésre álló tartalékot)                                                                                                                                           | `.github/workflows/nightly-release-green.yml`                                                               |

Az engedélyezési listák (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **nem** költségkeretek, és nem módosítottuk őket. A sikeres/sikertelen szabályzat kapui (titkok, SQL-szabályok,
dokumentációs/környezeti szerződés, i18n-paritás, egységtesztek) változatlanok — egy sikertelen teszt továbbra is sikertelen teszt.

**Eszközök**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — az
  egyszeri lazítás (`scripts/quality/relax-baselines.mjs`); azonos megjegyzéssel másodszor nem futtatható.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  minden numerikus kaput a CI működésével megegyezően mér, és kapunként kiírja a fennmaradó tartalékot
  (`scripts/quality/baseline-headroom.mjs`). Az éjszakai `baseline-headroom` feladat közzéteszi
  a táblázatot a munkafolyamat futásának összefoglalójában, JSON/Markdown jelentését pedig
  `baseline-headroom-<run_id>` néven feltölti, 90 napos megőrzéssel. A figyelmeztető és kritikus sorok
  azokat a kapukat jelölik, amelyek a korlátjuk 10%-án belül vannak, vagy már túllépték azt. Tekintse át
  ezeket a jelentéseket a költségkeretek felhasználására vonatkozó korai figyelmeztetésként; vizsgálja meg
  a problémás kapu `_rebaseline_*` megjegyzéseit. A feladat többé nem hoz létre és nem frissít állandó
  issue-t; a #12149 megőrzi a korábbi jelentések előzményeit.

**Új kód mód (Clean-as-You-Code) — 2026-08-30 óta, csak PR-gyorsútvonalon**

`pull_request` események esetén a `quality.yml` átadja a `--base-ref <PR base SHA>` paramétert a
`check:file-size`, `check:complexity-ratchets` és `check:dead-code` számára. A `check:complexity-ratchets` és
a `check:dead-code` esetében a kapu a HEAD állapotát a merge-base állapottal hasonlítja össze, **a PR által
érintett fájlokra korlátozva** (`scripts/check/newCodeMode.mjs`: a merge-base egy eldobható
`git worktree` könyvtárban materializálódik, az ESLint/knip ott és a HEAD-en is lefut, majd a fájlonkénti
számokat összeveti):

- **blokkoló** — a PR ciklomatikus/kognitív szabálysértéseket vagy halott exportokat adott hozzá az általa módosított fájlokban
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` a naplóban);
- **tanácsadó** — a globális összesítés a befagyasztott alapértékhez képest. Az örökölt eltérés soha nem tesz pirossá
  egy vétlen PR-t; az eltérést a kiadási egyeztetés során újra befagyasztjuk, és a headroom-feladat figyeli.

A `check:file-size` a saját szabályai szerint használja az alaprefet (`scripts/check/check-file-size.mjs`, #8522):
a fában minden forrás- és tesztfájlt ellenőriz, mindegyik sorainak számát a PR alapállapotánál a
`git show` paranccsal olvassa ki, és csak akkor jelez hibát egy fájlnál, ha az a nagyobbik értéket meghaladóan
nő: az alapérték szerinti felső korlátját (`frozen` / `testFrozen`, illetve `cap` / `testCap` az alapértékben
nem szereplő fájl esetén), valamint az alapállapot szerinti méretét. Ezért egy olyan fájl, amely az alapállapotban
már eltért, soha nem tesz pirossá egy vétlen PR-t.

`check:boundary:ratchet` ugyanazt a szabályt alkalmazza az egyetlen számra is
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR-események esetén mind a
`quality.yml` gyorskapui, mind a `ci.yml` lintfeladata átadja a PR alap SHA-ját, az alap
commit mérése egy `git archive` exportból történik, és a PR csak akkor bukik el, ha az
`open-sse → src` élszám meghaladja a `metrics.boundaryOpenSseToSrc` és az alapon mért érték
közül a nagyobbat. A felső korlát feletti alapeltérés jelentve lesz (`base drift herdado`),
de egy ártatlan PR-t soha nem jelöl hibásnak; a push → main megtartja az abszolút korlátot,
a feloldhatatlan alap SHA pedig figyelmeztetéssel erre áll vissza.

Egy omni-queue-jelölt (egy push az `omni-queue/**` ágra, lásd:
[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)) ugyanilyen elbírálásban részesül, mint egy pull request:
mindkét munkafolyamat átadja a jelölt alapját (`needs.changes.outputs.candidateBase`)
`--base-ref` értékként, és a `check:ts7-diagnostics-ratchet` is ezen fut le. A két új kódot
ellenőrző kapu esetén az összehasonlítás alapja maga ez az SHA, nem pedig a legfelső merge
commit első szülője, így a köteg minden pull requestje elbírálásra kerül.

A `workflow_dispatch` futtatásai, a release-green ellenőrzés és az éjszakai headroom-feladat
nem rendelkezik PR-alappal, ezért megtartják az abszolút (globális) összehasonlítást. A
lefedettség, a duplikáció és a típuslefedettség egyelőre globális marad (eszközeik nem
állítanak elő olcsón fájlonkénti diffet) — ezek lehetnek a következő, ugyanilyen kezelésre
jelöltek.

**A fázis lezárása v4.0-nál (az LTS = szigorúbb a korábbinál, nem „vissza a normálishoz”)**

1. A tiszta `release/v4.0.0` csúcson: a rekord kedvéért futtasd a
   `npm run quality:headroom --json` parancsot, majd a
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update` parancsokat, valamint
   minden típusellenőrzési kapu `--update` opcióját — minden alapérték a mért értékre csökken.
2. Töröld a `_policy` elemet a `quality-baseline.json` fájlból (ezzel újra aktiválódik a
   `--require-tighten` és az éjszakai bankolás), majd állítsd vissza a
   `THRESHOLD = 36` értéket (vagy magasabbra) a `check-openapi-coverage.mjs` fájlban.
3. A modularizálás eredményeinek megfelelően szigoríts a mért értékeken túl is: a fájlméret
   `cap` értéke ismét legyen 1000 (vagy 800), a lefedettségi minimumok nőjenek +5-tel, a
   modularizált csomagok esetében pedig a holt exportok száma legyen 0.

## Ratchet-alap (`quality-baseline.json`)

A ratchetmotor (`scripts/quality/check-quality-ratchet.mjs`) beolvassa a `quality-baseline.json` fájlt,
és összehasonlítja a frissen összegyűjtött `quality-metrics.json` fájllal. Bármely metrika, amely az
epsilonértékén túl romlik, meghiúsítja a buildet. A `ci.yml` fájlban a motor kétszer fut le, az alap
egymást nem átfedő szeletein: `--only coverage.` a `test-coverage` lépésben, illetve
`--except coverage.` a `quality-gate` lépésben (lásd:
[A lefedettségi ratchet a `test-coverage` lépésben fut](#the-coverage-ratchet-runs-in-test-coverage)).

Jelenleg követett metrikák:

| Metrika               | Irány  | Jelentés                                   |
| --------------------- | ------ | ------------------------------------------ |
| `eslintWarnings`      | `down` | Az ESLint-figyelmeztetések száma nem nőhet |
| `coverage.statements` | `up`   | Az utasításlefedettség nem csökkenhet      |
| `coverage.lines`      | `up`   | A sorlefedettség nem csökkenhet            |
| `coverage.functions`  | `up`   | A függvénylefedettség nem csökkenhet       |
| `coverage.branches`   | `up`   | Az áglefedettség nem csökkenhet            |

Valódi javulás után az alap frissítéséhez:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

A `--update` jelző az aktuálisan mért értékeket a `quality-baseline.json` fájlba írja.
Egy javulás rögzítése kiadási/éjszakai munka, nem pedig egy funkciót megvalósító PR feladata:
a `--require-tighten` (6A.5. fázis) csak kiadási módban (push, ütemezés, a kiadási PR,
helyi futtatások) hiúsítja meg a nem rögzített javulást. Egy funkciót megvalósító PR-ben
(`pr` kapumód) információként jeleníti meg a javulást, és sikeres marad; a visszalépés
mindkét módban hibát okoz. A sebességfázis alatt mindenhol csak tájékoztató jellegű
(`_policy.requireTighten: false`). Lásd:
[Generált fájlok és származtatott alapok](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-ratchet: frissítési ütemezés és manuális aktiválás

**Hatókör.** Egy pull request esetén (`CODEQL_RATCHET_SCOPE: auto` a `ci.yml` → `quality-gate`,
valamint a `quality.yml` → `lint-guard` fájlban) a kapu azt vizsgálja, amit a PR bevezet:
a PR saját elemzésének nyitott CodeQL-riasztásait (`refs/pull/N/head`, a HEAD commitnál),
amelyek riasztási száma nem nyitott meg az alapágon. Csak akkor hiúsul meg, ha a PR legalább
egy riasztást vezet be, és az alapszám, valamint a bevezetett riasztások összege meghaladja a
`metrics.codeqlAlerts.value` értékét. A fejág elemzésére legfeljebb
`CODEQL_RATCHET_WAIT_SECONDS` ideig vár (mindkét munkafolyamatban 900; a `--wait` felülírja),
60 másodpercenként lekérdezve azt. Az 5xx hibát egyszer újrapróbálja. Elemzés hiányában vagy
más API-hiba esetén az alábbi kiadási hatókörre vált, és ezt jelzi a naplóban. Ha az alapág
már meghaladja a plafont, a PR-hatókör egy `::warning` megjegyzést ("release over the CodeQL ceiling: N > M")
jelenít meg a PR-ellenőrzésben, de nem hiúsítja meg a PR-t. PR-eredmény helyi reprodukálásához:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Ahol a kiadási hatókör blokkol.** A kiadási hatókör az alapág nyitott riasztásait számolja
a plafonhoz viszonyítva. Csak a `main` ágra irányuló pushok esetén blokkol: a `ci.yml` és
a `quality.yml` push esetén csak a `main` és az `omni-queue/**` ágakon fut, az adott lépés
`continue-on-error` értékű egy omni-queue-jelölt esetén, a Release-Green pedig DRIFT-elemként
rögzíti, amely soha nem nyit base-red állapotot. Ezért a `main` előtt a plafont meghaladó
kiadás semmit nem blokkol: két PR, amelyek egyenként egy riasztást adnak egy 5-ös alapszinthez,
mindkettő sikeres lesz, és a kiadás 7-es értékkel, piros ellenőrzés nélkül, csak a későbbi PR-eken
megjelenő `::warning` megjegyzéssel folytatódik. Az opcionálisan bekapcsolható
`validate-release-green.mjs --codeql-hard` (alapértelmezés szerint ki van kapcsolva; a
tulajdonos döntése) a plafont meghaladó mért értéket HARD állapotúvá teszi, így megnyitja a
base-red problémát, amely visszatartja az egyesítéseket. A kihagyott mérés DRIFT állapotban
marad. A bekapcsolásához a `nightly-release-green.yml` fájlban a validálási lépéshez
`security-events: read` és `GH_TOKEN` is szükséges. Ezek nélkül a ratchet kihagyja a mérést,
és az elem „not measured” állapotot jelez.

A kiadási hatókör a **tároló állapotát olvassa, ütemezés szerint frissítve — nem PR-enként.**
A `gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ezt jelenti:
`state: configured`, `schedule: weekly`: ez a GitHub alapértelmezett beállítású vizsgálata,
nem pedig pushonként végzett elemzés. Következmény: miután egy riasztásokat JAVÍTÓ PR
egyesül, a kiadási hatókör továbbra is a régi, magasabb számot olvassa a következő ütemezett
vizsgálat lefutásáig. A nyitott PR-eket a PR-hatókör értékeli, így az elavult kiadási szám
már nem állítja őket piros állapotba.

**Manuális frissítés**: a `gh workflow run codeql.yml --ref release/vX.Y.Z` újra lefuttatja
az elemzést, és perceken belül újra közzéteszi a riasztásokat. Először olvasd el a
`.github/workflows/codeql.yml` fájlt — a fejléc elmagyarázza, hogy az csak
`workflow_dispatch` eseményre reagál, **mert ütközik a GitHub „default setup” beállításával**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
A `push`/`pull_request`/`schedule` eseményindítók visszaállításához előbb **tulajdonosi
művelet szükséges**: Settings → Code security → CodeQL: Default → Advanced. Ne adj hozzá
`schedule:` eseményindítót ennek a kapcsolónak az aktiválása nélkül — csak sikertelen
futtatásokat fog eredményezni.

**Szigorítsd az alapot a szám csökkenése után** — a
`node scripts/check/check-codeql-ratchet.mjs --update` az új mért számot a
`quality-baseline.json` → `metrics.codeqlAlerts.value` mezőjébe írja, így a ratchet nem
engedélyezi csendben a visszaromlást a régi plafonig. Működő példa (2026-09-02/03):
a #12502 PR 7 valódi riasztást javított (13 → 6 mért nyitott riasztás); a #12530 PR a
rögzített alapot 11 → 6 értékre szigorította az egyezés érdekében; a fennmaradó 6 riasztást
ezután riasztásonkénti indoklással elutasították, így 0 nyitott maradt.

**Az elutasításokról az operátor dönt (Hard Rule #14)** — soha ne utasíts el CodeQL-riasztást
anélkül, hogy az elutasítás megjegyzésében rögzítenéd a technikai indoklást: `won't fix` egy
upstream protokollkövetelmény esetén, `used in tests` teszt fixture esetén, `false positive`
pedig olyan szanitizáló esetén, amelyet a CodeQL nem képes felismerni (példa:
`docs/security/ERROR_SANITIZATION.md`).

---

## Teszt-újrapróbálkozási szabályzat (WS5.4, v3.8.49)

Az újrapróbálkozás futtatónként történik, soha nem globális, mindenre érvényes szabályként — az általános újrapróbálkozás a valódi regressziókat
láthatatlan flake-ekké alakítja:

| Futtató          | Szabály                                                                                                                                                  | Indok                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI-ban csak `retries: 2`, `trace: on-first-retry` beállítással                                                                                           | A böngésző- és hálózati időzítés valóban nem determinisztikus; a trace-szel kiegészített újrapróbálkozás minden flake-et diagnosztizálható artefaktummá alakít |
| Vitest           | NINCS globális újrapróbálkozás. Egy bizonyítottan flake-elő teszt explicit, tesztenkénti újrapróbálkozást kap (a diffben látható, PR-ban felülvizsgálva) | A karanténlista a repóban marad, soha nem válik átláthatatlanná                                                                                                |
| node:test (unit) | SOHA nincs újrapróbálkozás                                                                                                                               | A flake-elő unit teszt hiba a tesztben — javítsd, ne futtasd újra                                                                                              |

A célul kitűzött SLO-k, amint a flake-telemetria elérhetővé válik (WS5.2/5.3): tesztenként <1%-os flake-arány
(„azonnal javítandó” küszöb), pipeline-onként ≥95%-os sikerességi arány. Iparági referenciaértékek —
kalibráld újra őket a saját méréseink alapján.

## Kiadásszintű racsni-eltérés (WS5.5, v3.8.49)

Amikor egy racsni (fájlméret, komplexitás, eslint-figyelmeztetések) visszalépést mutat a TISZTA kiadási
csúcson — vagyis az összeolvasztások KOMBINÁCIÓJA okozta a visszalépést, és azt egyetlen PR sem reprodukálja
a saját ágán —, a javítás **egyszeri alkalommal, a kiadási ágon a kiadásfelelős feladata**: előnyben részesítendő a kiemelés/refaktorálás; új alapérték csak dokumentált
indoklási bejegyzéssel állítható be. A kombinációs eltérést soha ne hárítsd egy közreműködő PR-jére, és soha ne
állíts be új alapértéket PR-enként (ez elrejti a valódi regressziókat). Először különítsd el az okot: reprodukáld a
hibát a tiszta csúcson egy vizsgálati worktree-ben, mielőtt azt feltételeznéd, hogy a te PR-ed okozta.

## Generált fájlok és származtatott alapértékek (kiadáskor készülnek)

Terv 2026-11-13-ra („a származtatott számok és szövegek csak kiadáskor kerülnek feloldásra”): egy funkciót megvalósító PR módosítja a
**forrást** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, a készségkatalógust, az ingyenes csomag katalógusát és egy új e2e-specifikációt. Nem generálja újra az ebből a forrásból számított fájlokat, és nem rögzít mért javulást egy alapértékben. Ezeket egyszer, a kiadás frissítése (`release:refresh-derived`) vagy egy éjszakai frissítési PR írja át. Ezt megelőzően minden testvér-PR a saját újragenerált példányát tartalmazta, ami összeütközött a következő egyesítéssel (2026-11-13: a 321 nyitott PR közül 30 újraírta a `PROVIDER_REFERENCE.md` fájlt, 26–28 pedig a README-diagramokat).

**A védelem.** A `check:pr-derived-paths` (a `pr-test-policy` feladat) meghiúsítja azt a funkciót megvalósító PR-t, amely a `config/quality/derived-paths/` valamelyik családjába tartozó fájlt érint:

| Család      | Fájlok                                                                                                                                                                                                                                                        | Újraírja                                                                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; a tizenkét generált README SVG; `skills/*/references/**`; az egyéni blokkot nem tartalmazó `SKILL.md` fájlok | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                             | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Az írók (`release/v*`, `chore/derived-*` és az alapértékek esetén `chore/bank-ratchet-*`) kivételek; ugyanígy kivétel az a PR is, amely csak az egyik családot és annak kísérőit módosítja (a `generated` esetén: a generátorszkripteket, azok tesztjeit, az ügynökkészség bemeneteit — `src/shared/constants/agentSkills.ts`, a kézzel írt `skills/**` dokumentációt, `docs/openapi.yaml` — és a `changelog.d/**` fájlokat), például egy hősszekció-elrendezés módosítása az újragenerált SVG-vel együtt, vagy egy készség javítása, amelynek tesztje az újragenerált `SKILL.md` fájlokat olvassa. Az a `SKILL.md`, amely kézzel írt `<!-- skill:custom-start -->` blokkot tartalmaz, nem tartozik a családba: az egyéni blokk továbbra is szerkeszthető a funkció mellett.

Az árván maradt fájlok tisztítását sem a családok alapján bírálják el: egy PR törölheti a `docs/i18n/<locale>/<doc>` fájlt, ha az egyesítési alapban az adott tükör létezett, a `<doc>` pedig már nem létezik a PR fejében; továbbá a `.i18n-state.json` fájl csak úgy módosítható, hogy az ilyen dokumentumokat eltávolítsa a `sources` listából. A védelem ezeket a fájlokat az `orphan-cleanup` alatt sorolja fel. Egy továbbra is létező dokumentum tükrének törlése továbbra is szabálysértés: ezt az állapotot más folyamat nem követi nyomon, az `llm.txt` és a `CHANGELOG.md` tükrözéseinek pedig saját íróik vannak.

**Az ellenőrzések kapumódonként** (`scripts/check/lib/gateMode.mjs`; segéd:
`scripts/check/lib/derivedArtifactScope.mjs`):

| Ellenőrzés                                                                             | `release` (push, ütemezés, release PR, helyi futtatás)                                                     | `pr` (funkciós PR, kötegelt sorfeldolgozás)                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                              | minden skillnek egyeznie kell a generátor kimenetével                                                      | csak azok a skillek, amelyek generált szövegét (az egyéni blokkon kívül) vagy a `references/` könyvtárát módosítja a PR; egyébként `SKIP reason=pr-mode`                                                                                         |
| `check:generated-artifacts` (README SVG-k + e2e-időzítések; teljes előzmény szükséges) | minden SVG-nek egyeznie kell a generátor kimenetével; minden spechez kell tartoznia időzítési bejegyzésnek | csak a PR által módosított artifactok; a többi esetén `SKIP reason=pr-mode`; diff-alap nélkül → minden artifact elbírálásra kerül (hibára záró)                                                                                                  |
| README SVG bájtösszehasonlító tesztek (`tests/unit/docs/readme-*-svg.test.ts`)         | minden SVG                                                                                                 | csak a PR által módosított SVG, ha az alap feloldható; a `test-unit` sekély PR-checkoutjában nincs alap, ezért a teszt ott `SKIP reason=base-unresolved` értékkel kihagyásra kerül, és az összehasonlításért a `check:generated-artifacts` felel |
| e2e-időzítések teljessége (`tests/unit/balance-e2e-shards.test.ts`)                    | minden spechez kell tartoznia bejegyzésnek                                                                 | ugyanaz a szabály, mint az SVG-teszteknél (egy új spec medián súllyal fut)                                                                                                                                                                       |
| `check-quality-ratchet.mjs --require-tighten`                                          | a bankba nem helyezett javulás hibát jelez (kivéve `_policy`)                                              | a javulás jelentésre kerül, de soha nem okoz hibát; a regresszió továbbra is hibát jelez                                                                                                                                                         |

A release mód megtartja az ellenőrzések felosztás előtti ítéleteit, kilépési kódjait és üzeneteit;
legfeljebb egy sor kerül hozzáadásra, amely megnevezi a feloldott módot (`[agent-skills-sync] mode=release (auto: local run)`).
A tesztek a node:test `{ skip: releaseOnlyUnlessTouched(...) }` beállításán keresztül kerülnek kihagyásra,
amelyet a `check:test-masking` csak jelentési célú blokkban listáz (ez sem `.skip(`, sem `{ skip: true }`,
ezért nem számít kemény kihagyásnak). A `check:generated-artifacts` ott fut, ahol az alap feloldható:
a `lint` feladatban (`fetch-depth: 0`), közvetlenül a `check:agent-skills-sync` után. Helyileg a
`npm run check:generated-artifacts -- --mode=pr` megmutatja, hogy ez a lépés mit bírál el egy PR-ben. A
`check:docs-counts` szolgáltatói összesítésének ellenőrzése („Szolgáltatói hivatkozások összesen (dokumentáció és élő modulok között)”)
a számlálási kapu része, és ennek a kapunak a saját módjait követi.

Szándékosan nem tartoznak családba: emberek által meghatározott szabályzati fájlok
(`gate-manifest.json`, az engedélyezési listák, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`),
valamint azok a korlátok, amelyeket egy funkciós PR-nek a kóddal együtt kell esetleg módosítania
(`quality-baseline.json` metrikabejegyzései, a typecheck-, fájlméret- és komplexitási alapértékek,
`eslint-suppressions.json` — a pre-commit ESLint-futtatás megtisztítja, amikor egy PR egy rögzített szabálysértést javít).
A `src/i18n/routeNamespaces.generated.json` szintén generált, de a funkciós PR-ekben marad: az alkalmazás futásidőben importálja,
ezért nem várhat egy frissítésre.

## A racsnik csökkenéseinek elkönyvelése — a lefelé mutató irány (#8584)

A racsni csak félig automatikus, ráadásul éppen a rossz fele az. Egy felső korlát **emelése** kézi
JSON-szerkesztés, amely tíz másodpercet vesz igénybe, és ez a leggyorsabb módja egy hibás PR blokkolásának feloldására.
Egy korlát **csökkentéséhez** valakinek futtatnia kell a `--update` kapcsolót, és commitolnia kell az eredményt — a
`bank-ratchet-shrinks` feladat bevezetéséig pedig ezt egyetlen munkafolyamat sem futtatta. A mért következmény
(2026-07-25): 18 befagyasztott fájl már elérte vagy alulmúlta az új fájlokra vonatkozó 800 soros korlátot, a legrosszabb
132-szeres eltéréssel (`src/shared/validation/schemas.ts`, 19 sorhoz 2,523-as korlát tartozik); a
komplexitási plafon `1794 → 2169` értékre nőtt ~37 új alapértékről szóló megjegyzés során, pontosan egyetlen
csökkenéssel (−1); a „szigorítás `--update` használatával a következő ciklusban” szöveget pedig 31-szer írták le, és
egyszer tartották be. Egy korlát, amely túléli az azt indokolttá tevő kódot, észrevétlenül növekedési keretté alakít
minden befejezett felbontást annak számára, aki legközelebb szerkeszti a fájlt.

A `nightly-release-green.yml` → **`bank-ratchet-shrinks`** feladat lezárja ezt a hurkot:

|            |                                                                                                                        |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| Futás      | `schedule` (naponta 3×) + `workflow_dispatch` — szándékosan **nem** `push`                                             |
| Mérés      | a legmagasabb `release/vX.Y.Z`, ugyanazzal a feloldási + injektálási védelemmel, mint a `release-green`                |
| Írás       | `check:file-size --update` és `check:complexity-ratchets --update` (felépítésükből adódóan mindkettő csak csökkenthet) |
| Ellenőrzés | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                               |
| Szállítás  | egyetlen, mindig naprakész PR a kiadási ágra — kényszerítetten frissítve, kéretlen PR-ek halmozása nélkül              |

Az elkönyvelés kötegelve, nem pedig minden push alkalmával történik, mert nincs késleltetési követelménye (a 8 órán
belül elkönyvelt csökkenés megfelelő), míg egy összeolvasztásonkénti futtatás az összeolvasztási kampányok során
ismételten újraépítené a PR-ágat, és minden alkalommal egy teljes ESLint-vizsgálat költségével járna. Az észlelés továbbra is
push esetén történik (`release-green`); csak az elkönyvelés kötegelt.

### A biztonsági ellenőrző

A feladat felügyelet nélkül írja az alapértékeket, ezért a `verify-ratchet-bank.mjs` teszi ezt
elfogadhatóvá. Összehasonlítja a `--update` utáni fát a `HEAD` állapotával, és **még bármilyen commit létrejötte
előtt megszakítja a feladatot** — így nem nyit PR-t —, hacsak nem minden módosítás az alábbiak egyike:

- egy `frozen` / `testFrozen` numerikus bejegyzés **csökkentése** vagy **eltávolítása**
- `complexity-baseline.json` → `count` **csökkentése**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **csökkentése**

Minden más hibát eredményez: egy szám növelése, bejegyzés hozzáadása, a `cap`/`testCap` módosítása vagy
egy `_rebaseline_*` megjegyzés törlése/átírása (ezek a megjegyzések képezik az egyes plafonok indoklásának
auditnaplóját, és ugyanabban a `frozen` objektumban találhatók, mint a fájlbejegyzések).
Egy korlát emelésére képes bot egyértelműen rosszabb lenne a jelenlegi helyzetnél. Regresszióvédelmi teszt:
`tests/unit/verify-ratchet-bank.test.ts`.

A feladat soha nem végez push műveletet a `release/*` ágakra — a PR-t ember olvasztja össze, így egy hibás mérés
nem kerülhet be felülvizsgálat nélkül.

## Engedélyezési lista szabályzata

Minden olyan ellenőrzés, amely meglévő szabálysértések miatt nem tud meghiúsulni, rögzített engedélyezési listát használ
(például: `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). A szabályzat:

**Javítsd a gyökérokot; az engedélyezési listát csak akkor használd, ha a szabálysértés már korábban is fennállt, és
ugyanabban a PR-ban nem javítható.**

Amikor bejegyzést adsz hozzá egy engedélyezési listához:

1. Adj hozzá egy, az indoklást tartalmazó megjegyzést.
2. Hivatkozz a követést végző issue-ra (például: `// #3498 — Phase 2 feature, not yet implemented`).
3. Távolítsd el a bejegyzést ugyanabban a PR-ban, amelyben kijavítod a szabálysértést — egy elavult bejegyzés, amely már nem
   tilt le aktív szabálysértést, önmagában is hiba (a 6A.3 stale-enforcement a megvalósítása után egy árva engedélyezésilista-bejegyzés
   miatt meghiúsítja az ellenőrzést).

**Ne adj hozzá engedélyezésilista-bejegyzéseket azért, hogy a tesztek gyorsabban sikeresek legyenek.** A növekvő engedélyezési listával rendelkező sikeres ellenőrzés a minőség hamis érzetét kelti.

### Amikor egy ellenőrzés meghiúsul a PR-odban

1. **Olvasd el figyelmesen az ellenőrzés kimenetét** — pontosan megadja, melyik fájl vagy szimbólum sértette meg a szabályt.
2. **Javítsd ki a szabálysértést** — a legtöbb ellenőrzés determinisztikus fájlrendszer-ellenőrzés, amely azonnal sikeres lesz, amint a kód helyes.
3. **Ha a szabálysértés már korábban is fennállt** (vagyis nem te vezetted be, de az ellenőrzés most már lefedi): adj hozzá egy engedélyezésilista-bejegyzést indoklást tartalmazó megjegyzéssel és egy követést végző issue-ra mutató hivatkozással.
4. **Ha az ellenőrzés egy szigorító ellenőrzés** (lefedettség, ESLint-figyelmeztetések, duplikáció, komplexitás):
   a módosításod rontotta a mérőszámot. Javítsd az alapul szolgáló problémát, vagy (ritka esetben) futtasd a
   `npm run quality:ratchet -- --update` parancsot, ha a módosítás szándékos, és a mérőszám romlása elfogadható — de dokumentáld, miért, a PR leírásában.
5. **A tanácsadó ellenőrzések** (`continue-on-error: true`) tájékoztató jellegűek — nem akadályozzák az egyesítést,
   de megjelennek a CI összegzésében. Ettől függetlenül javítsd ki őket.

---

## Új kapu hozzáadása

1. Hozd létre a `scripts/check/check-<name>.mjs` (vagy `.ts`) fájlt. A szabályzati kapuk 0/1 kilépési kóddal lépnek ki.
   A racsnis jellegű kapuk a `collect-metrics.mjs` segítségével mérőszámot írnak a `quality-metrics.json` fájlba.
2. Add hozzá a `"check:<name>": "node scripts/check/check-<name>.mjs"` bejegyzést a `package.json` fájlhoz.
3. Kösd be a `.github/workflows/ci.yml` megfelelő feladatába
   (szabályzat → `lint` vagy `docs-sync-strict`; racsni → `quality-gate`).
4. Ha rendelkezik engedélyezési listával, alkalmazd rá a `reportStaleEntries()` függvényt a
   `scripts/check/lib/allowlist.mjs` fájlból, hogy az elavult bejegyzések automatikusan észlelhetők legyenek.
5. Írj egy tesztet a `tests/unit/build/` könyvtárban, amely lefedi a kapu észlelési logikáját.
6. Frissítsd ezt a dokumentumot (adj hozzá egy sort a megfelelő feladattáblázathoz).

---

## Ügynökeszközök: LSP a munkafolyamatban (választható)

A CI-kapuk mellett az OmniRoute egy **választható** `agent-lsp` vázat is biztosít
(egy projektszintű `.mcp.json`, Fase 7 15. feladat). Hozd létre a `.mcp.json` fájlt,
hogy TypeScript nyelvi kiszolgálót tegyél elérhetővé a kódoló ügynökök számára, így azok a szimbólumokat /
diagnosztikát **a kód megírása előtt** feloldhatják — ez a `typecheck:core` „fordítás az állítás előtt” elvű kiegészítője,
amely már a forrásnál csökkenti a „kitalált szimbólumokból” eredő hibákat. Szándékosan
nem töltődik be automatikusan (te választod ki és ellenőrzöd az MCP↔LSP hidat); egy hibás bejegyzés csak
kapcsolódási hibát naplóz, és soha nem szakítja meg a munkameneteket.

---

## Racionalizálási backlog (ROI-felülvizsgálat — 9. fázis, 3. hullám)

Ezt a leltárt 2026-06-17-én egyeztettük a következővel: `ci.yml` (az előző verzióból hiányzott
az `audit:deps`, a `check:tracked-artifacts`, a `check:lockfile`, a `check:licenses`,
a `check:dead-code`, a `check:cognitive-complexity`, a `check:type-coverage`,
a `check:codeql-ratchet` és a `check:pr-evidence`). Az egyeztetett halmaz ROI-felülvizsgálata
az alábbi racionalizálási jelölteket azonosította. **Az összevonások mechanikus CI-módosítások; a
váltások/elhagyások az üzemeltetőnek fenntartott szabályzatdöntések.** Az alábbiak közül még
semmi nincs alkalmazva.

**A fentieken kívül dokumentálatlan** (tájékoztató jellegű, alacsony jel-zaj arányú): a
`docs-lint` feladat (markdownlint + Vale, a teljes feladatban `continue-on-error`) és az önálló
szkenner-munkafolyamatok: `semgrep.yml` / `codeql.yml` / `scorecard.yml`. A `semgrepFindings: 0`
szerepel a `quality-baseline.json` fájlban, de nincs blokkoló ratchethez kapcsolva a `ci.yml`-ben —
a metrika jelenleg árva.

### Összevonás / deduplikáció (mechanikus, kisebb kockázat)

Minden jelöltet 2026-06-17-én ellenőriztünk az éles kapuállapottal szemben (bizalom, de ellenőrzés);
több „nyilvánvaló” összevonásról kiderült, hogy technikai adósságot rejt, ezért ezek **nem tiszta
cserék**.

- **A `check:docs-sync` kétszer fut** — önállóan a `lint` feladatban, majd ismét a `check:docs-all` részeként (`docs-sync-strict`) és a husky pre-commit hookban. ✅ **KÉSZ** — az önálló `lint`-meghívás eltávolítva.
- **CVE-szkennelés** — ❌ **NEM tiszta összevonás.** Az `audit:deps` blokkolja a magas és kritikus súlyosságú tanácsokat (nem PR-futtatásokon, valamint azokon a pull requesteken, amelyek függőségi jegyzékfájlt módosítanak), továbbá a hiányos auditokat mind az öt lockfile esetében. A `check:vuln-ratchet` (osv) meghiúsul a commitolt alapértékhez viszonyított _regresszió_ esetén, és szükség esetén elutasítja a hiányzó méréseket. Mindkettőt meg kell tartani a rögzített npm-súlyossági küszöb, a független csomagaudit-bizonylatok és az OSV-alapérték ellenőrzésének megőrzéséhez.

### Függőségi tanácsadási kivételek

A `config/quality/dependency-audit-exceptions.json` tartalmazza azokat a tanácsokat, amelyeket az
`audit:deps` és a `check:vuln-ratchet` félretesz, amíg a javítás nem telepíthető
(`scripts/lib/dependency-audit-exceptions.mjs`).
Egy bejegyzés egy adott verzió alatti csomagot, az általa lefedett GHSA-azonosítókat, az azt
igényelni engedélyezett fejlesztési szülőket, egy `expiresAt` értéket, egy követési hibajegyet és
az indokot nevezi meg. Egy bejegyzés csak addig érvényes, amíg:

- az adott lockfile-ban a javítást tartalmazó verzió alatti csomag minden példánya `dev: true`, és csak a felsorolt fejlesztési szülők igénylik (egy éles útvonal a kapu sikertelenségét okozza);
- a tanács szerepel a listán és nem kritikus (egy új vagy kritikus tanács továbbra is blokkol);
- még nem járt le, és a `retireWhenLatest` alatt felsorolt legújabb kiadások még nem függnek a javított főverziótól.

Egy bejegyzés hozzáadása vagy meghosszabbítása a tulajdonos döntése. Jelenlegi bejegyzés: `tar` 8.0.0 alatti verziói (#21921).

- **Ciklusészlelés** — ✅ **KÉSZ** (#15159 G-01/G-02). A korábbi szöveg itt a `check:cycles` ellenőrzést „zöld, kurált” kapunak nevezte, és azt indokolta, hogy blokkolóként maradjon meg, mivel a `check:circular-deps` (dpdm) 91 ciklust jelentett. Ez a zöld állapot **hamis zöld volt**: a `check:cycles` 5 alkönyvtárat (450 fájlt) vizsgált, csak a statikus `import|export … from` mintára illeszkedett, és minden `@/` és `@omniroute/open-sse/` specifikációt eldobott, így nem láthatta a repozitóriumot uraló dinamikus import- és aliasciklusokat. Javítva: a kapu most az `src` + `open-sse` útvonalat járja be (5023 fájl), a TypeScript AST-ből gyűjti a specifikációkat (így az `import("…")` beleszámít, a típuspozícióban lévő `typeof import("…")` viszont nem), és feloldja a tsconfig `paths` értékeit. 0 helyett **14** ciklust talál. Mivel 14 előzetesen létező ciklus nem javítható egy kapu-PR-ben, a `check:cycles` most egy **ratchet** (`--ratchet`, a `quality-baseline.json` fájlban a `metrics.cycles.value = 14` felső korlátjával, `direction: down`) — minden _regressziót_ blokkol, és a szám csak csökkenhet. A CI a `npm run check:cycles:ratchet` parancsot futtatja. A leépítés az **A-01** feladattal együtt halad. A `check:circular-deps` (dpdm) megmarad tájékoztató jellegű, szélesebb körű második véleményként.
- **Komplexitás** — ✅ **KÉSZ** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): egyetlen ESLint-bejárás, szabályazonosítónkénti számlálással, így a ciklomatikus és a maximális sorszámú, valamint a kognitív alapértékek egymástól függetlenek maradnak; az egyes `check:complexity` / `check:cognitive-complexity` ellenőrzések megmaradnak a helyi `--update` futtatásokhoz.
- **`/api` hallucinációellenes ellenőrzés** — ✅ **KÉSZ** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): egyetlen FS-leltár az `src/app/api` útvonalról, az openapi-routes és a docs-symbols továbbra is függetlenül jelentenek; az egyes ellenőrzések megmaradnak a helyi futtatásokhoz.
- **A `check:node-runtime` 11 feladatban fut** — ⚠️ **alacsony ROI.** Mindegyik külön futtatót használ, az ellenőrzés pedig <1 s; a teljes megtakarítás ~10 s, cserébe elveszítenénk az olcsó feladatonkénti védelmet. A vele járó változtatás nem éri meg.
- **`typecheck:noimplicit:core` a CI lintben** — ✅ **eltávolítva a lint feladatból** (korábban tájékoztató jellegű `continue-on-error` volt); a blokkoló típusfelületet a `typecheck:core` + `check:type-coverage` adja. A helyi szkript megmaradt.

### Váltás / döntés (üzemeltetői szabályzat)

- `check:openapi-security-tiers` (tájékoztató jellegű) — ❌ **Nem váltható át tisztán.** 0 értékkel lép ki, de figyelmeztet arra, hogy több `traffic-inspector` útvonal a `LOCAL_ONLY_API_PREFIXES` alatt nem rendelkezik `x-loopback-only: true` annotációval. A kikényszerítéshez előbb hozzá kell adni ezeket az annotációkat az `openapi.yaml` fájlhoz.
- `typecheck:noimplicit:core` (tájékoztató jellegű) — nagyrészt kiváltja a blokkoló `check:type-coverage` ratchet. Váltsuk ratchetre, vagy hagyjuk el a redundáns második `tsc`-futtatást.
- `test:vitest:ui` (most **blokkoló**) — az előzetesen meglévő hibák explicit módon ki vannak zárva a `vitest.config.ts` fájlban található `// #8618` követési megjegyzésekkel; az új hibák meghiúsítják a feladatot.
- `check:secrets` (gitleaks, 3 dokumentált hamis pozitív találatnál befagyasztott blokkoló ratchet) — engedélyezzük a 3 találatot, hogy elérjük a 0 értéket, vagy minősítsük vissza tájékoztató jellegűre. Átfedésben van a GitHub natív titokszkennelésével és a `check:public-creds` ellenőrzéssel.
- `check:pr-evidence` (blokkoló, a PR-törzs prózájában keres) — magas a hamis pozitív találatok kockázata; az elhagyása gyengíti a Hard Rule #18 kikényszerítését, ezért ez valódi szabályzatdöntés.
- `semgrep` (önálló, tájékoztató jellegű) — átfedésben van a CodeQL-lel az OWASP-családok tekintetében; kapcsoljuk az alapértékét egy ratchet-hez, vagy hagyjuk el.

## Kapcsolódó dokumentáció

- Ellátásilánc (proveniencia, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — kulcskészlet-paritást ellenőrző kapu

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, `i18n-ui-coverage` feladat).
Összehasonlítja minden `src/i18n/messages/<locale>.json` levélszintű kulcskészletét az
`en.json` fájléval, és hibával leáll minden hiányzó vagy többletlevél esetén, függetlenül attól,
mikor került be a kulcs. A `__MISSING__:` helyőrzők jelenlévőnek számítanak (tartalmuk a
hányadoskapu hatáskörébe tartozik). Ez a két különbségalapú/százalékos kapu abszolút
kiegészítője: a `check-ui-keys-coverage` területi beállításonként 80 %-os alsó korlátot
érvényesít (43 hiányzó kulcs körülbelül 13 000-ből még mindig 99,7 %), a
`check-new-key-coverage` pedig csak azokat a kulcsokat értékeli, amelyeket egy PR az
`en.json` fájlhoz hozzáad. Egy területi beállítási köteg a branch létrehozásának napján érvényes
`en.json` fájlból készül, és napokig fordítják, miközben az alap továbbra is új kulcsokat kap; a
köteg PR-ja maga nem ad hozzá kulcsot, ezért mindkét testvérkapu néma maradt, amikor az 1. köteg
(#13044) kilenc területi beállításban 43 kulccsal hiányosan érkezett, a 2. köteg (#13660) pedig
nyolcban 10 kulccsal volt hiányos (2026-09-15). A piros jelzés javítása:
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; egy `extra` levél
azt jelenti, hogy a forrásból kiesett — a `sync-ui-keys` eltávolítja (`--prune-extra`, az
alapértelmezett). A `--warn` hibajelzés nélkül jelent.
A `--catalog=cli` ugyanazt az összehasonlítást futtatja a `bin/cli/locales` könyvtáron
(`npm run i18n:check-keys:cli`); mindkét lépés az `i18n-ui-coverage` feladatban található. Az
abszolút ellenőrzés csak kiadási módban fut: egy funkciós PR a `SKIP reason=pr-mode` értéket
látja, a javítás pedig a kiadási frissítésben vagy egy fordítási hullámban fut, soha nem egy
funkciós PR-ban; egy, területi beállítások katalógusait módosító PR esetén mindegyiket a
merge base-hez képest értékeli a rendszer (lásd a „Két mód” részt az `i18n-ui-coverage`
feladat alatt).

#### `check-new-key-coverage` — új kulcsokat ellenőrző i18n-kapu

A `check-ui-value-drift` testvérkapuja. Az az angol értéket észleli, amelyet **átírtak**,
miközben a fordításai változatlanok maradtak; ez az angol kulcsot észleli, amelyet
**hozzáadtak**, miközben egyes területi beállítások soha nem kapták meg.

A `check-ui-keys-coverage` ezt az esetet nem látja: területi beállításonként százalékos alsó
korlátot érvényesít, és tizenegy hiányzó kulcs körülbelül 13 000 levélből 99,9 %-os lefedettséget
jelent. Nyelvenként egy százalékos érték nem tudja kifejezni azt, hogy „ez a funkció fordítás
nélkül került kiadásra” — egy teljes funkció szöveg nélkül jelenhet meg egy új területi
beállításban, és a szám soha nem változik.

Az általa kódolt incidens: az Orchestration Canvas 3. fázisa lefordította tizenegy kulcsát az
akkor létező 42 területi beállításhoz. Órákkal később az EU-nyelvek kötege (#13044) 51-re növelte
a tárház területi beállításainak számát, és a kilenc újonnan érkező (`el`, `et`, `ga`, `hr`,
`lt`, `lv`, `mt`, `sl`, `sr`) soha nem kapta meg ezeket. A `deepMergeFallback` angolra vált egy
hiányzó kulcs esetén, ezért a hibamód nem üres, hanem le nem fordított felület volt — valódi és
konstrukciójából adódóan csendes.

Testvérkapujához hasonlóan ez is **különbségtudatos**: az egyesítési alapnál lévő angolt
összehasonlítja a munkafával, így a korábban meglévő hiányosságok változatlanok maradnak, és a
kapu bekapcsolásához nem volt szükség migrációra.

**A `__MISSING__:<english>` jelölő nem elégíti ki (2026-09-17 óta).** Korábban ez volt a
dokumentált halasztás — a futtatókörnyezet a helyes angol szövegre vált vissza —, amíg
2026-09-16-án nyolc funkciós PR 61 kulcsot nem adott hozzá, és nem helyezte el a jelölőt mind a
65 területi beállításban fordítás helyett: ez a kapu mindegyiket elfogadta, semmi nem blokkolta
a PR-okat, majd a valódi fordításokat blokkoló hányadoskapu a kiadási csúcson mindenkinél
hibázott (pt-BR 3,2 % > 2,5 % + 0,5). A jelölőt most hiányzó fordításként értékeli a rendszer.
Csak kiadási módban, 2026-11-13 óta: egy funkciós PR a `SKIP reason=pr-mode` értéket látja, a
kiadási PR-ban (`BASE_REF=origin/main`) pedig a kapu a ciklusban hozzáadott minden kulcsot
értékeli. A piros jelzés javítása a kiadási frissítésben vagy egy fordítási hullámban:
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, vagy
az összes területi beállítás párhuzamosan a `npm run i18n:translate-new-keys` paranccsal
(`scripts/i18n/translate-new-keys.sh`, leválasztásbiztos, és nem indul el az
`OMNIROUTE_TRANSLATION_*` környezeti változók nélkül). Egy kulcs, amelynek angolul kell
maradnia (rögzített termék-, motor- vagy kapcsolónév), a
`scripts/i18n/untranslatable-keys.json` fájlba tartozik, soha nem jelölő mögé.
A `vi` szigorúan tiltja a jelölőket (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — félretett teszteket ellenőrző kapu

A `vitest.config.ts` `exclude` listájában szereplő fájl olyan teszt, amely nem fut le, és a
forrásfát olvasók számára lefedettségnek tűnik. Hatvankét fájl gyűlt össze a
`// #8618 — pre-existing failure; remove this exclusion when fixed` megjegyzés mögött. A
#8618-as issue-t 2026-08-11-én lezárták, miközben az általa követett lista 45 bejegyzésről
62-re nőtt, és mindegyik új elem egy megszűnt issue-ra mutató megjegyzést örökölt. Amikor a
listát végül fájlonként megmérték (#13204), a 62-ből **51 az aktuális fával szemben, forráskód-
módosítás nélkül sikeresen lefutott**.

A kapu megköveteli, hogy minden valódi fájlra feloldódó kizárás (a) nevezzen meg egy követési
issue-t, és (b) szerepeljen a `config/quality/vitest-exclusions.json` fájlban a mért
állapotával együtt, így egy új elem hozzáadása áttekinthető különbség egy erre kijelölt fájlban,
nem pedig egy újabb sor egy 60 elemű tömbben. Szándékosan nem futtatja újra a kizárt teszteket —
ez körülbelül 10 percet vesz igénybe, és egy időszakos feladatba tartozik; a leltár rögzíti,
mikor történt mindegyik legutóbbi mérése.
