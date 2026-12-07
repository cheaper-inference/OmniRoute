# Quality Gates Reference (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ta dokument je avtoritativna referenca za vsa kakovostna preverjanja CI v projektu OmniRoute.
Opisuje vsako preverjanje, kaj preverja, v katerem opravilu CI se izvaja, ali uporablja
referenčno osnovo z ragljo ali pravilnik uspeh/neuspeh ter ali blokira gradnjo ali je zgolj svetovalno.

Za kratek povzetek in pravilnik seznama dovoljenih elementov glejte razdelek »Kakovostna preverjanja in raglje«
v datoteki `AGENTS.md`. Za kritično oceno, razvrstitev zrelosti in od orodij neodvisen
načrt ponovitve istega sistema glejte
[Priročnik za kakovostna preverjanja](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventar vrat in izvedbeni profili

### Sprejem kandidatov

Poteka CI in Quality Gates vsak izdata stabilno presojo: `Gate / CI` in
`Gate / Quality`. Njuna različicno določena politika sprejema našteva vsako
predhodno opravilo kot zahtevano ali svetovalno. Ustrezno zahtevano opravilo mora
uspeti: manjkajoči, preklicani, preskočeni, čakajoči in neznani rezultati ne morejo
vzpostaviti stanja PASS. Veljavna klasifikacija samo dokumentacije ali samo kataloga
lahko povzroči, da kodna veja ni uporabljiva; PR brez kode mora namesto tega izvesti
opravilo `test-doc-pinned` (pogoj `pr-without-code`); osnutek PR ni sprejet kandidat.
Oznaka `hotfix` ne odvezuje od dokazov.

Oba poteka pokrivata PR-je v veje main/release, potiske v `main`, ročni zagon
in dogodke merge-group. Potiski, ročni zagoni in merge-group izvedejo celoten izbor.
Potiski v `release/**` jih ne zaženejo (2026-10-18): vsaka sprememba je matriko že
izvedla v svojem PR-ju, združena kombinacija pa je naloga Release-Green
(`docs/ops/RUNNER_BOX.md` → gostovana veja). Forki in skupine za združevanje uporabljajo
gostovane izvajalce za opravila, ki bi sicer izbrala samostojno gostujoče
izvajalce; pred uvedbo je treba preveriti zadostno zmogljivost gostovanih izvajalcev.

Običajen PR izvede hitri izbor. Veje `full-code` politike sprejema
(artefakt paketa, Electron smoke, Bun SQLite, odjemalci ekosistema in protokola)
se izvedejo samo v osnutku čakalne vrste Mergify ali pri celotnem zagonu:
`gh workflow run ci.yml --ref <branch>`. Integracijski paket (`test-integration`, dve
rezini) je te veje zapustil 2026-11-28 in se izvede pri vsakem pripravljenem PR-ju s kodo:
ko se je izvajal samo v paketu omni-queue, je bil PR, ki je pokvaril integracijski test,
sam zase zelen, v paketu pa rdeč.

Brskalniški E2E (`test-e2e`, devet rezin, pogoj `e2e-surface`) jih je iz istega
razloga zapustil 2026-11-29: #21442 je spremenil modalno okno nadzorne plošče,
preskočil E2E v lastnem CI-ju in povzročil neuspeh specifikacije v paketu omni-queue.
Celoten zagon ga še vedno izvede za vsako razliko s kodo, ki ni samo testna.
Pripravljen PR ga izvede in `Gate / CI` ga zahteva, ko razlika posega v površino E2E;
drugi PR-ji ga preskočijo. Površina je en izhod klasifikatorja, `e2eSurface`
(`touchesE2eSurface()` v `scripts/quality/classify-pr-changes.mjs`), ki ga bereta tako
pogoj opravila `if` kot pogoj sprejema. Bere spremembe PR-ja na vrhu osnovnega vrha:
datoteke potrditve združevanja, ki jo zagon odjavi, v primerjavi z njenim prvim
prednikom (`scripts/quality/pr-merge-files.mjs`, podano z `--e2e-surface-from`). Druge
zastavice berejo `base.sha..head.sha`, pri PR-ju, ki zaostaja za osnovo, pa ta razlika
našteje tudi, v obratni smeri, kaj je osnova spremenila od točke razvejitve
(#21344, 103 potrditev zaostanka: 333 datotek proti 8). Če seznama potrditve združevanja
ni mogoče prebrati, je `e2eSurface` `true`. Površina:

- vmesnik: domena sprememb `ui` (`src/app/(dashboard)/**` in
  `src/shared/components/**`), preostanek `src/app/**` brez `src/app/api/**` in brez
  obdelovalcev poti (strani zunaj nadzorne plošče, postavitve, `globals.css`, strani z
  napakami) ter vključeni komplet `packages/ui-kit/**`, v vsakem primeru brez njihovih
  testov in dokumentov;
- vnosi, skozi katere gre vsaka stran: `src/proxy.ts` in `src/server/authz/**` (cevovod
  authz odloča o dostopu do vsake strani, vključno s potjo do `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (posodobitev `next`, `react` ali
  `@playwright/test` spremeni aplikacijo ali lasten izvajalnik zbirke), `src/i18n/request.ts`
  in `src/i18n/routeNamespaces.generated.json`, brez njihovih testov in dokumentov;
- lastne datoteke zbirke: `tests/e2e/**` brez datotek `*.test.*` v njej (`ecosystem`,
  `protocol-clients` in `system-failover` pripadajo drugim opravilom; Playwrightov
  `testMatch` je `**/*.spec.ts`, zato štejejo specifikacije in moduli ob njih, ki jih
  uvažajo), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` in `scripts/dev/run-next-playwright.mjs` (strežnik,
  ki ga zažene Playwright).

Namerno izpuščeno, zato tak PR še vedno najprej prestane specifikacije E2E v paketu
omni-queue:

- samo `package.json`: njegovi skripti se pogosto spreminjajo in ne spreminjajo aplikacije
  (posodobitev odvisnosti spremeni tudi `package-lock.json`, ki šteje);
- `public/**`: statične datoteke, ki jih strežnik streže takšne, kot so;
- `src/i18n/messages/**`: razlika samo v katalogu ni koda, zato se gradnja, ki jo opravilo
  E2E potrebuje, zanjo ne izvede, prevajalski val pa pripada izdaji;
- skupne kljuke in shrambe zunaj teh poti: brez grafa uvozov jih ne razmejuje nobena
  predpona poti;
- zaledna koda: `src/app/api/**` in vsak obdelovalec poti Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) drugje pod `src/app/**`, na primer
  `src/app/a2a/route.ts` in `src/app/healthz/route.ts`. Obdelovalec pod
  `src/app/(dashboard)/**` ostane v domeni `ui`.

PR-ji, ki morajo pred `Gate / CI` zaradi tega pogoja izvesti devet rezin, poleg
funkcijskih PR-jev na površini:

- PR izdaje v `main`, ko zapusti osnutek: njegova potrditev združevanja vsebuje celoten
  cikel;
- PR-ji za sinhronizacijo nazaj (`main` v naslednji `release/vX.Y.Z`), katerih združitev
  prinese datoteko vmesnika ali enega od zgornjih vnosov;
- robotski PR iz `chore/derived-refresh`, ko spremeni `config/quality/e2e-timings.json`.

Vsak JSON-potrdilo identificira odjavljeno SHA, zagon poteka in poskus.
CLI zavrne neujemanje SHA-ja odjave in dogodka. Testi potekov vežejo članstvo
v politiki na seznam `needs` opravila presoje, tako da nova ali odstranjena veja
ne more tiho izginiti. Potrdila pokrivajo lasten potek, ne objave, namestitve ali
notranjosti obstoječega svetovalnega pregledovalnika. Aktiviranje obeh imen preverjanj
v pravilih vej je ločena skrbniška sprememba; dodajanje teh opravil samo po sebi
ne zaščiti veje.

### Čakalna vrsta za združevanje

> **2026-11-19: čakalna vrsta Mergify za združevanje je ukinjena** (odločitev lastnika). `.mergify.yml` odslej
> ne definira več čakalne vrste in zavrača ukaze Mergify, ki združijo ali prepišejo zahtevo za
> vključitev. Izdajne zahteve za vključitev se ročno združujejo v skladu s pravili repozitorija
> »Require green gates on the active release« (`Gate / CI` + `Gate / Quality`), dokler omni-queue ne
> začne delovati v produkcijskem načinu, nato pa prek omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)).
> Potek dela za osnutke Mergify, opisan spodaj, je še vedno v `ci.yml` in `quality.yml`, vendar se
> osnutek Mergify ne odpre več.

Oznaka `queue` pošlje zahtevo za vključitev v čakalno vrsto Mergify (`.mergify.yml`). Mergify odpre
osnutek zahteve za vključitev v veji `mergify/merge-queue/`, CI tam izvede celoten izbor, izvirna
zahteva za vključitev pa se združi, ko uspejo `Gate / CI`, `Gate / Quality` in
`Merge integrity (changelog + generated skills)`.

Po odstranitvi iz čakalne vrste potiskanje ne uvrsti zahteve za vključitev vedno znova v čakalno vrsto.
Vanjo jo znova uvrstite tako, da komentirate `@mergifyio queue`.

### Urejanje naslova/telesa zahtev za vključitev in preusmeritve

`ci.yml`, `quality.yml` in `api-route-typecheck.yml` poslušajo dogodek `pull_request` `edited`, ki ga
GitHub pošlje za dve različni stvari:

- **Sprememba osnovne veje** (preusmeritev, kot ob vsakem zamrznitvenem obdobju izdaje). Dogodek vsebuje
  `changes.base`. Izvajanje preveri glavo na novi osnovni veji natanko tako kot `synchronize`, v
  skupini sočasnosti v skupni rabi, zato prekliče zastarelo izvajanje na stari osnovni veji.
- **Urejanje naslova ali telesa** (`changes.title` ali `changes.body`, brez `changes.base`). Boti izvedejo
  več takih sprememb za posamezno zahtevo za vključitev: Mergify zapiše povzetek svoje čakalne vrste v
  svoje osnutke, CodeRabbit svoj povzetek, aplikacija Blacksmith svojo nogo. Tako izvajanje uporablja
  lastno skupino sočasnosti (`-metadata-edit-<run_id>`), zato ne more preklicati pravega izvajanja na
  isti glavi, vsa opravila pa so preskočena, vključno z `Merge integrity`. Izvajanje se konča s
  stanjem `skipped`.

Dogodek `edited`, ki ne navede nobene od sprememb, izvede vse.

Preskočeno opravilo se poimenuje z neevalviranim izrazom `name:`, zato ima vsako opravilo, katerega
preverjanje potrošnik bere po imenu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), izrazno ime. Preskočeno opravilo izvajanja urejanja zato nikoli ne
prevzame zahtevanega imena, preverjanje pravega izvajanja pa ostane najnovejše s tem imenom za vejo,
pravila vej, Mergify in omni-queue. Preskočeno preverjanje z zahtevanim imenom bi bilo za pravila vej
prebrano kot uspešno, za Mergify pa kot neuspešno, zaradi česar je Mergify v enem primeru
(2026-11-04) odstranil #18961 iz čakalne vrste. omni-queue ne dovoli, da bi izvajanje, ki se je
končalo s stanjem `skipped`, nadomestilo prava izvajanja na tej glavi
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Pogodbo določata `tests/unit/ci-mergify-candidate.test.mjs` in
`tests/unit/merge-queue/workflows.test.mjs`.

### Ohranjen dokaz v reduktorju sprejema izdaje

`scripts/quality/validate-release-acceptance.mjs` reducira podani načrt in njegove manifeste; ne
ugotavlja, ali načrt zajema celoten cevovod izdaje. Njegova poročila izrecno nastavijo
`releaseAcceptance: false`, tudi kadar je ta načrt `VERIFIED`. Potek dela `release-acceptance.yml` še
vedno uporablja senčne testne pripomočke, ne pa resničnih potrdil o gradnji, pakiranju, zagonu ali
promociji.

CLI za preverjanje ohranjenega dokaza zahteva `--evidence-root`. Datoteke se razrešijo kot
`<evidence-root>/<artifact_id>/<member>` in se zgostijo s SHA-256. Zapis PASS brez dokaza, manjkajoča
ali spremenjena datoteka, nevarna pot ali simbolna povezava preprečijo preverjanje. Manjkajoče
datoteke niso enakovredne praznim dnevnikom uspešnega izvajanja. Obstoječa preverjanja SHA/izvajanja/
poskusa ostanejo neodvisna: ujemajoči se bajti ne morejo rešiti zastarelega potrdila. Celovitost
datoteke ni dokaz pristnosti izvajanja ali promocije artefakta.

### Inventar statičnega pregledovanja

Različni inventar npm-aliasov in pripadnost statičnemu pregledovanju sta v
`config/quality/gate-manifest.json`. Za preverjanje imen skript in natančnih ukazov glede na
`package.json` zaženite `npm run check:gate-manifest`; dodajanje, odstranjevanje in odklon ukazov
povzročijo neuspeh tako lokalnega kavlja kot opravil za razvrščanje sprememb v CI.
Vzdevek ni opravilo poteka dela, primerek matrike ali testni primer: teh števil ni dovoljeno
predstavljati kot medsebojno zamenljivih.

Uporabite `npm run quality:scan -- --list` ali `npm run quality:scan:fast -- --list`, da pregledate
izbrane vzdevke, ne da bi jih izvedli. Izvajalnik prikliče vstopno točko npm, zato se njegovo izvajalno
okolje (vključno z Bun, kjer je konfiguriran) ohrani. Manifest beleži vzdevke zunaj teh profilov kot
ločeno priklicane, vzdrževalni ukazi pa so v profilih pregledovanja samo za branje prepovedani.

Ti profili zajemajo samo statično pregledovanje. Ne potrjujejo testov izdelka, pokritosti, pakiranja,
zunanjih preverjanj ali popolnega sprejema kandidata za izdajo. Sprejem poteka dela uporablja povezani
`config/quality/admission-policy.json` in `scripts/quality/admission-verdict.mjs`. Profili opazovalnika
izdaje ostajajo ločeni; njihova ustrezna preverjanja in potrdila preglejte neodvisno. Celotni statični
ukazi opazovalnika so deklarirani v `config/quality/release-green-static-profile.json`, vključno z
`audit:deps`, izborom mutacijskih testov in preverjanji prevodov. Nalagalnik preverja ukaze npm glede na
package.json ter modelirane deklaracije CI/Quality; odklon zavrne, namesto da bi žetone lupine izvajal
kot argumente. Zahtevani izpis SKIP/INCOMPLETE pregledovalnika ne more vzpostaviti PASS. Profil beleži
svoje zunanje izključitve in ne nadomešča gostovane pokritosti, testnih matrik, dokazov o paketu ali
namestitvi. Spodnji besedilni inventar je referenca, ne dokaz, da se je vrata dejansko izvedla.

Skripte so v `scripts/check/` (vrata pravilnikov) in `scripts/quality/` (mehanizem omejevanja).
Izvor resnice za CI je `.github/workflows/ci.yml`.

### Hitra pot izdajne zahteve za vključitev (`quality.yml`)

`.github/workflows/quality.yml` dopolnjuje CI pri PR-jih za `main`/`release`, potiskih v `main`,
ročnem sprožanju in skupinah za združevanje. PR-ji uporabljajo hitra preverjanja, filtrirana po poteh.
Odstranjena je bila trajno onemogočena podvojena gradnja; resnična preverjanja gradnje/paketiranja/zagona ostajajo v CI.
Zbirka enotnih testov in Vitest se izvajata samo v CI (`Unit Tests (N/16)` in `Vitest`).

| Job                                              | Scope                                                                                                                                                     | Blocking                     |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `Docs Gates (fast-path)`                         | PR-ji dokumentacije/kode; sklici dokumentacije API-ja in docs-all                                                                                         | Da                           |
| `Fast Quality Gates`                             | PR-ji kode; statična preverjanja, ki jih ne izvaja nobeno opravilo v ci.yml, omejitve za novo kodo, omejitev TS7, pozabljeni sorodni testi (informativno) | Da                           |
| `Impacted unit tests (TIA shadow)`               | PR-ji kode; enotni testi, na katere sprememba vpliva, kot dokaz za #8084 (zunaj `Gate / Quality`)                                                         | Ne                           |
| `Merge integrity (changelog + generated skills)` | PR-ji, ki niso osnutki; dnevnik sprememb in sinhronizacija ustvarjenih veščin                                                                             | Da, vključno z vejami forkov |

#### Poročilo o pozabljenih sorodnih testih

`npm run check:forgotten-sibling-tests` se izvaja kot informativni korak opravila `Fast Quality Gates` in ponovno uporablja
razreševalnik uvozov, ki stoji za zemljevidom vpliva testov.
Za vsak spremenjeni produkcijski modul poroča o determinističnih verigah
`changed module/symbol -> static consumer -> candidate sibling test`, kadar kandidatni
test ni v razliki pull requesta. Povzetek Markdown in rezultat JSON se ohranita kot
artefakt poteka dela `forgotten-sibling-tests` za umerjanje pred morebitno uvedbo blokiranja.

Ponovni izvozi iz sodov in dinamični uvozi so samo diagnostika razreševanja; nikoli ne ustvarijo
blokirajoče ugotovitve. Pregledane izjeme so v
`config/quality/forgotten-sibling-allowlist.json`. Vsak vnos mora poimenovati porabnika in kandidatni
test, navesti konkreten razlog ter vključevati povezavo do težave ali pull requesta v GitHubu. Nepravilno oblikovani vnosi povzročijo neuspeh z varnim privzetim vedenjem. Izjeme ne morejo skriti izbrisanega kandidatnega testa ali razlike, ki doda `.skip`/`.todo`;
oslabljevanje trditev in drugo prikrivanje ostajata v pristojnosti neodvisno blokirajočega
preverjanja `check:test-masking`.

### Opravilo: `lint`

Izvaja se pri spremembah kode v vključenih PR-jih za `main` ali `release/**`. Ob neuspehu prepreči združitev.

| Skript (`npm run ...`)            | Preverja                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Blokira                                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | Različica Node.js je znotraj podprtega obsega                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                         |
| `check:cycles`                    | Ciklične uvoze v celotnem `src/` + `open-sse/` (na osnovi AST-ja, razrešene poti `tsconfig` `paths`). Samostojen zagon vrne izhodno kodo 1, kadar obstaja katerikoli cikel (fail-closed od #15281), in izpiše SCC-je. `check:cycles:ratchet` (kar izvaja CI) blokira, ko število preseže omejitev `metrics.cycles` v `quality-baseline.json` — trenutno 14, `direction: down`, zato se lahko le zmanjša (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da (ratchet)                               |
| `check:boundary`                  | Povezavo `open-sse → src`: enolične uvoze iz datoteke v datoteko iz mehanizma v aplikacijo (`scripts/quality/measure-boundary.mjs`; seznam povezav je zaostanek odpravljanja težav v4 core/module-split). Samostojen zagon ustvari informativno poročilo (enako kot `quality:boundary`). `check:boundary:ratchet` (kar izvaja CI, prav tako v zanki ratchet za hitre prehode `quality.yml`) blokira, ko število preseže omejitev `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — začetno nastavljeno na izmerjenih 771, `direction: down`; `--update` jo samo znižuje; na zahtevkih PR je relativna glede na osnovo (`--base-ref`, glejte spodaj)                                                                                                                                                                                                                                                                                                                                                                                       | Da (ratchet)                               |
| `check:route-validation:t06`      | Prisotnost shem Zod na vseh poteh (pravilnik ravni 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da                                         |
| `check:any-budget:t11`            | Število `@ts-expect-error // any` ne presega proračuna (zapornica ravni 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da                                         |
| `check:provider-consistency`      | Vsak ponudnik v `providers.ts` ima ustrezen vnos v `providerRegistry.ts` (in obratno, znotraj dovoljenega seznama)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                         |
| `check:model-lifecycle`           | Tri ročno vzdrževane usmerjevalne tabele ostajajo skladne s preverjenim posnetkom življenjskega cikla (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne točkuje nobenega umaknjenega identifikatorja, ki ga lahko usmeri `REGISTRY`; vsak cilj v `BUILT_IN_ALIASES` je prisoten v `REGISTRY` in odsoten iz posnetka umaknjenih identifikatorjev; vsak umaknjeni identifikator, ki je še vedno v `REGISTRY`, je posredovan naprej ali naveden v `allowedRetiredInCatalog`; in noben vir ali cilj v `DEFAULT_DEGRADATION_MAP` se v tem posnetku ne pojavi kot umaknjen. To ne dokazuje, da model trenutno streže aktiven nadrejeni sistem. Brez povezave – primerja se z `config/quality/model-lifecycle.json`, ki se ročno osveži z `npm run quality:refresh-model-lifecycle` (omrežje; ni vključen v CI). `allowedRetiredInCatalog` je mehanizem za postopno odpravljanje: vnos dodajte samo skupaj z zadevo za sledenje.                                                                                                                            | Da                                         |
| `check:fetch-targets`             | Vsak `fetch("/api/...")` v odjemalskem `src/` se razreši v dejanski `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                         |
| `check:deps`                      | Vse odvisnosti, ki jih je mogoče namestiti z `npm install`, v vseh datotekah `package.json` v repozitoriju so navedene v `dependency-allowlist.json`; novi nenavadno poimenovani ali slopsquatted paketi so označeni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                         |
| `audit:deps`                      | npm audit vseh petih neodvisnih zaklenjenih datotek (koren, Electron, vtičniki OpenCode v1/v2 in ponudnik). Opozorila visoke in kritične ravni blokirajo zahtevo za vključitev sprememb, ki spreminja datoteko `package.json` ali `package-lock.json` enega od teh korenov, ter vsak zagon, ki ni zahteva za vključitev (nočna različica Release-Green odpre osnovno različico z napakami); druge zahteve za vključitev prejmejo opozorilo. Pregledane izjeme z rokom veljavnosti v `config/quality/dependency-audit-exceptions.json` (v skupni rabi s `check:vuln-ratchet`) lahko zajemajo navedena, nekritična opozorila razvojnega paketa; glejte »Izjeme pri opozorilih odvisnosti« spodaj. Manjkajoče ali neuspešne revizije imajo status NEPOPOLNO in blokirajo postopek. Zgoščene vrednosti zaklenjenih datotek in poročila po obsegih se hranijo.                                                                                                                                                                                          | Da                                         |
| `check:lockfile`                  | Integriteta datoteke `package-lock.json` — register https, zgoščevalne vrednosti integritete, brez preglasitev gostitelja                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                         |
| `check:licenses`                  | Seznam dovoljenih licenc SPDX za produkcijske odvisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                         |
| `check:tracked-artifacts`         | Brez artefaktov gradnje / predanih simbolnih povezav `node_modules` (izvede se tudi v husky `pre-commit`; `pre-push` je namenoma omejen — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                         |
| `check:ai-attribution`            | Brez zaključne vrstice `Co-Authored-By` AI-ja/bota ali noge z navedbo ustvarjanja z AI v potrditvah PR-ja, naslovu ali telesu — strogo pravilo #16 (v zanki hitrih preverjanj `quality.yml` za PR→`release/**` — prebere vsebino dogodka, zunaj PR-jev ne izvede ničesar — in v koraku, namenjenem samo PR-jem, v preverjanju lint `ci.yml` za PR→`main`; tudi v kavlju husky `commit-msg`; človeški soavtorji so dovoljeni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:vitest-exclusions`         | Vsaka izključitev Vitesta navaja sledilno težavo in se pojavlja v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                         |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) ostanejo znotraj `cap`, testne datoteke (`*.test.ts(x)`) pa znotraj `testCap`; datoteke, zamrznjene v `file-size-baseline.json` (`frozen` / `testFrozen`), se ne smejo povečati čez svojo zabeleženo velikost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                         |
| `check:error-helper`              | Odzivi z napakami v izvajalnikih/obdelovalnikih uporabljajo `buildErrorBody()` / `sanitizeErrorMessage()` (strogo pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                         |
| `check:migration-numbering`       | Imena migracijskih datotek: stara serija `001`–`241` je zamrznjena, nove datoteke pa so `YYYYMMDDHHMMSS_<description>.sql`. Glede na osnovo PR zavrne odstranjeno migracijo, preimenovano migracijo brez vnosa združljivosti ter migracijo izven vrstnega reda ali urejeno migracijo, katere končna shema ni komutativna. Zažene se tudi v kavlju husky pre-commit, ko commit pripravi datoteko iz `src/lib/db/migrations/` (preverijo se samo imena, dvojniki in zamrznjena serija; primerjava z osnovo ostane v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:public-creds`              | Brez dobesednih poverilnic OAuth `client_id`/`client_secret` ali javnih ključev Firebase zunaj `publicCreds.ts` (strogo pravilo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                         |
| `check:db-rules`                  | Brez neobdelanega SQL zunaj modulov v `src/lib/db/`; brez uvozov iz `localDb.ts` prek zbirnih modulov (strogi pravili #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                         |
| `check:known-symbols`             | Izvajalniki ponudnikov, strategije usmerjanja in prevajalniki, registrirani v svojih tabelah odpreme, se ujemajo z datotekami na disku — brez osirotelih ali neprijavljenih simbolov                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                         |
| `check:route-guard-membership`    | Vsaka pot, ki ustvari podrejeni proces, je razvrščena z `isLocalOnlyPath()` (strogi pravili #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                         |
| `check:test-discovery`            | Vsako datoteko `*.test.ts` / `*.spec.ts` v repozitoriju zbere vsaj en izvajalnik testov (mehanizem ratchet: seznam osirotelih datotek v `test-discovery-baseline.json` se lahko samo skrajša)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                         |
| `check:test-tla-order`            | Nobena datoteka `node:test` v mapi `tests/unit` ne registrira testa, doseže vrhnjega `await` in nato registrira dodatnih testov (#18045; mehanizem ratchet: `test-tla-order-allowlist.json` se lahko samo skrajša)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                         |
| `check:agent-skills-sync`         | Ustvarjeni artefakti veščin agentov se ujemajo z izvornim katalogom (brez odstopanj). Način izdaje preveri vsako veščino; funkcijski PR (način `pr`) preveri samo veščine, katerih ustvarjeno besedilo je bilo urejeno — glejte [Ustvarjene datoteke in izpeljane osnovne vrstice](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | Logotipi/sredstva ponudnikov imajo zabeležen vnos o izvoru                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `lint:json`                       | Datoteke konfiguracije JSON je mogoče razčleniti in izpolnjujejo pravila lintiranja repozitorija                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | Prevajanje TypeScripta brez napak (opozorila so zgolj informativna)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                         |
| `typecheck:noimplicit:core`       | Strogi `noImplicitAny` — usmerjeno v prihodnost; številna že obstoječa mesta klicev še vedno potrebujejo opombe tipov                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **Svetovalno** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, omejen na `src/app/(dashboard)/**` (#7033) — kurirani seznam dovoljenih 27 datotek za `typecheck:core` ne vključuje nobene datoteke dashboard TSX, `next build` pa preverjanja tipov prav tako nikoli ne izvede (`next.config.mjs` nastavi `ignoreBuildErrors: true`), zato so regresije osirotelih identifikatorjev tam (#6625/#6909) ostale neopažene v CI. Razlike se primerjajo z zamrznjeno osnovo števila napak za posamezne datoteke/kode TS (`config/quality/dashboard-typecheck-baseline.json`, enak vzorec zastarelega uveljavljanja kot pri `check:known-symbols`) — prehod ne uspe samo pri NOVIH napakah nad številom v osnovi; število zmanjšajte z `--update`, ko je že obstoječa napaka odpravljena.                                                                                                                                                                                                                                                                                                                        | Da                                         |
| `check:build-typecheck`           | Preverjanje tipov produkcijske različice celotne aplikacije nad `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), ki ga površina 27-datotečnega seznama dovoljenih datotek za `typecheck:core` in prehod za dashboard ne pokrivata. Razlike se primerjajo z `config/quality/build-typecheck-baseline.json`; novo ali povečano število za posamezni par (datoteka, koda) povzroči neuspeh, manjše število pa zahteva njegovo postopno zmanjšanje. `--update` se zavrne, če izvajanje vsebuje nov ali povečan par, razen če je podan `--force-regressions`, prav tako pa se zavrne na novo utišana datoteka, razen če je podan `--force-nocheck`, zato sta razširitev osnove za uspešen rezultat in podelitev trajne tišine dve ločeni namerni dejanji. Samostojni `--force` je zavrnjen. Obseg gradnje se preveri tudi za `@ts-nocheck` glede na `config/quality/ts-nocheck-baseline.json`, saj datoteka, ki ga uporablja, ne poroča prav nobene diagnostike in bi bila sicer nevidna vsakemu prehodu. | Da                                         |

#### Dva programa za preverjanje tipov dajeta različne odgovore

`typecheck:core` in `check:build-typecheck` prevajata različna programa z različnimi
možnostmi, zato je lahko ista datoteka v enem brez napak, v drugem pa polna napak.

`tsconfig.build.json` nastavi `"strict": false`, zato je `noImplicitAny` izklopljen. Osnovna
konfiguracija prevede kurirani seznam dovoljenih 27 datotek s strožjimi možnostmi in sledi
uvoznemu grafu vsakega vnosa, zato se tam preverijo tudi datoteke, ki se v programu gradnje
nikoli ne pojavijo.

Posledica je pomembna pri presoji, ali je datoteka tipizirana: **nič diagnostik
pri `check:build-typecheck` ne pomeni nič**. Ko smo iz 26 datotek odstranili
`@ts-nocheck`, se je 23 od njih v programu gradnje izkazalo za čistih; pri šestnajstih
od teh se je v strožjem programu pojavilo približno 120 napak implicitnega tipa any.
Preden datoteko označite kot čisto, preverite oboje.

### Opravilo: `quality-gate`

Zažene se po `lint` (bere poročilo ESLint iz opravila lint), vzporedno z delci
enotnih testov in `test-coverage`: na pokritost ne čaka. Ob neuspehu prepreči združitev.

| Skript                       | Preverja                                                                                                                                                                               | Blokira                         |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `quality:collect`            | Ustvari `quality-metrics.json` (število opozoril in napak ESLint iz poročila opravila lint, pokritost OpenAPI in uporabniškega vmesnika i18n; v tem opravilu ni poročila o pokritosti) | Da (predhodno opravilu ratchet) |
| `quality:ratchet`            | Nobena metrika v `quality-baseline.json`, razen `coverage.*`, se ni poslabšala (`--allow-missing --except coverage.`; opozorila ESLint ≤ osnovna vrednost)                             | Da                              |
| `check:duplication`          | Podvajanje kode (jscpd@4) ne presega osnovne vrednosti v `quality-baseline.json`                                                                                                       | Da                              |
| `check:complexity`           | Ciklomatična kompleksnost na ravni datotek ne presega omejitve (jedrni ESLint `complexity` + `max-lines-per-function`)                                                                 | Da                              |
| `check:cognitive-complexity` | Ratchet kognitivne kompleksnosti (`eslint-plugin-sonarjs`) — ločeno izvajanje ESLint; CI obe preverjanji združi v en sam korak `check:complexity-ratchets`                             | Da                              |
| `check:dead-code`            | Ratchet neuporabljenih izvozov/datotek (knip) se glede na osnovno vrednost ne poslabša                                                                                                 | Da                              |
| `check:compression-budget`   | Proračun merila stiskanja — minimalni prihranki žetonov za posamezne pogone se ne smejo poslabšati                                                                                     | Da                              |
| `check:type-coverage`        | Ratchet odstotka tipiziranosti (`type-coverage`) se ne poslabša; v veliki meri vključuje `typecheck:noimplicit:core`                                                                   | Da                              |
| `check:codeql-ratchet`       | Število odprtih opozoril CodeQL se ne poslabša (bere prek `gh api`; brez žetona se varno preskoči) — pogostost osveževanja in ročni sprožilec: glejte spodaj »Ratchet CodeQL«          | Da                              |
| `check:type-scale-ratchet`   | Lestvica tipov Kita: velikosti pod 12 px in `font-bold` v `src/` se lahko samo zmanjšujejo (`typeScaleSubFloorSizes`, `typeScaleFontBold`); tudi v kavlju pre-commit                   | Da                              |

#### Ratchet pokritosti se izvaja v `test-coverage`

Metrike `coverage.*` datoteke `quality-baseline.json` se ne ocenjujejo v `quality-gate`. Opravilo
`test-coverage` (»Pokritost«) jih oceni samo, takoj po koraku, ki zgradi združeno
poročilo (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` obdrži metrike, katerih ime se začne s predpono, `--except <prefix>`
  obdrži vse druge metrike (`scripts/quality/lib/metric-filter.mjs`). Z `--only coverage.`
  zbiralnik prebere povzetek pokritosti in ničesar drugega: brez sprehoda ESLint in brez artefakta
  lint, zato `test-coverage` ni odvisen od `lint`.
- Izvajanje v `test-coverage` je strogo: nima `--allow-missing`, zato manjkajoča metrika
  `coverage.*` osnovne vrednosti, ki je poročilo ne vsebuje, povzroči neuspeh opravila. Filter, ki
  ne izbere nobene osnovne metrike (napačen zapis predpone), se konča s kodo 2 namesto z uspehom
  in nič metrikami.
- Vsaka metrika osnovne vrednosti se oceni v natanko enem od obeh opravil;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` prebere osnovno vrednost in `ci.yml` ter
  ne uspe, ko se rezini prekrivata ali ko je katera metrika izpuščena.

Zakaj delitev: `quality-gate` je prej čakal na `test-coverage` samo zato, da je prebral povzetek
pokritosti, zaradi česar je bilo celotno opravilo na koncu kritične poti CI, njegov `--allow-missing`
pa je manjkajoče poročilo o pokritosti spremenil v preskočen ratchet pokritosti. Deterministični ratcheti
se zdaj izvajajo ne glede na to, kaj se zgodi v drobcih enotnih testov ali v opravilu pokritosti.
Regresija pokritosti povzroči neuspeh opravila `test-coverage` (preverite »Pokritost«), ne več
»Ratchet kakovosti«.

#### Pokritost enotnih testov: združena po drobcih

Vsak drobec `test-unit` združi lastno surovo pokritost V8, `test-coverage` pa združi vseh 16
rezultatov v poročilo, na podlagi katerega se odloča. Ob vsakem dogodku (zahteva za
vključitev, potisna operacija, kandidat omni-queue, `merge_group`, odprema):

- vsak drobec izvede zbirko z uporabo surove pokritosti V8, jo zapečati (`prepare-v8-coverage.mjs pack`),
  zapečateni artefakt združi v en delni agregat (`prepare-v8-coverage.mjs merge-shard`,
  z uporabo sprejema, preverjanja in združevanja, ki jih uporablja `prepare`) ter ga naloži kot
  `coverage-partial-<attempt>-<shard>`. Delni artefakt vsebuje zapečaten surovi manifest, iz katerega
  je bil združen (`pack-manifest.json`, bajt za bajtom). Uspešen drobec ne naloži ničesar drugega;
  neuspešen drobec še vedno naloži svoje surove datoteke kot `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` izbere ustvarjalca vsakega drobca z `select-v8-coverage.mjs <receipt> 16
partial` (najnovejši poskus drobca, uspešen, z dokončanimi koraki pakiranja, združevanja in nalaganja:
  pravilo, ki so mu sledili surovi artefakti, v okviru njegove lastne politike potrdil
  `v8-shard-partial-provenance-v1`), prenese teh 16 delnih artefaktov po ID-ju artefakta, jih združi
  (`prepare-v8-coverage.mjs combine`) in izriše poročilo c8 s pragovi ter zgornjim ratchetom pokritosti.

Neuspeh privzeto zavrne dejanje. `combine` ustavi opravilo, preden se zažene c8, kadar delni artefakt manjka, pripada drugemu poskusu, izvajanju ali kandidatu, je bil spremenjen (njegova zapakirana ali surova zgoščena vrednost), je surovi artefakt pod imenom delnega artefakta, ni eden od tistih, ki jih je izbralo potrdilo, je bil združen pod drugim korenom odjave kot drugi ali navaja surove vhode, bajte oziroma vire kandidata, ki niso tisti iz zapečatenega manifesta, ki ga vsebuje. `prepare` in `merge-shard` zavrneta delni artefakt pod imenom surovega artefakta, vsaka pričakovana rezina pa mora vsebovati instrumentirano pokritost. Preverjanje zoper zapečateni manifest je deklarativno: dokazuje, da se delni artefakt in manifest, ki ga vsebuje, ujemata, ne pa tudi, da je bil delni artefakt sestavljen iz teh surovih datotek, zato ponarejeni delni artefakt, ki je bil znova zapečaten z ujemajočim se manifestom, prestane preverjanje, tako kot je prej prestal ponarejeni surovi artefakt. `tests/unit/build/v8-shard-partials.test.mjs` in
`tests/unit/build/v8-partial-selection.test.mjs` določata zavrnitve;
`tests/unit/build/ci-coverage-per-shard.test.mjs` določa potek dela in njegova opravila izvede od začetka do konca.

Izmerjeno pri resničnih izvajanjih (46251359087 in 46277472990): delni artefakt zavzame 25–29 MB, medtem ko je surovi artefakt rezine zavzel 2,6–2,8 GB. Izvajanje rezine je 40–70 s daljše: `merge-shard` traja 55–90 s, surovi prenos, ki ga nadomešča, pa je trajal 15–26 s. Najpočasnejša izmerjena rezina, vključno z združevanjem, je trajala 27,8 minute, približno 7 minut manj od omejitve 35 minut za `test-unit` (pri vsakem dogodku). Korak združevanja ima dve omejitvi, zato obtičalo združevanje povzroči neuspeh koraka, rezina pa še vedno ohrani svoje surove datoteke: ukaz se v lupini opravila izvaja pod `timeout --kill-after=30s 300`, 6-minutni `timeout-minutes` koraka pa ostaja varovalna omejitev izvajalnega agenta. Sama omejitev agenta se ni sprožila, ko je rezina 3 kandidata b156 obtičala (opravilo 142010779551, preklicano 30 minut pozneje ob omejitvi opravila). Njegov pomnilnik je 2048 MB na izolat V8: glavna nit in do 4 niti za preverjanje ostanejo znotraj 16 GB izvajalnika, pri katerem je 8192 MB za vsako nit omogočalo 40 GB. Čas se povrne v `test-coverage`: ta ne prenaša več surovih artefaktov (126–259 s; 211 MB delnih artefaktov namesto 21,8 GB), ne sprošča več prostora na disku izvajalnika vnaprej (52–147 s; gostujoči izvajalnik je imel pred zagonom tega koraka na voljo 87 GB) in ne izvaja več združevanja surovih podatkov, zaradi katerega so združevanje, poročilo in preverjanje skupaj trajali 711–764 s; `combine` je trajal 26–29 s.

**Ena sprememba v številkah.** Združevanje po rezinah se pri številu izvedb na vsakem odmiku vsake funkcije ujema s celotnim združevanjem vseh surovih vhodov (v tem izvajanju je bilo primerjanih 87.079 funkcij, pri nobeni se število ni razlikovalo), enako pa velja za stavke, vrstice in funkcije, ki so bili enaki. Ne ujema se pri tem, kako so gnezdeni sosednji obsegi: knjižnica za združevanje pri vsakem koraku združi sosednje obsege z enakim številom, zato je gnezdenje odvisno od vrstnega reda, v katerem se vzorci srečajo, c8 pa šteje eno vejo na obseg. V tem izvajanju je združevanje po rezinah preštelo 1.360 več pokritih vej in 1.359 več vej skupaj: 84,86 % je postalo 84,93 % (+0,07 odstotne točke). To je enkratni premik metode, ne šum: preurejanje istih vhodov celotnega združevanja je pri vzorcu 159 surovih datotek število vej spremenilo za največ 5 od 10.838. Mehanizem coverage ratchet se zaradi tega ne premakne: `coverage.branches` (osnova 65,08, smer navzgor) odpove le ob padcu, `--require-tighten` pa je svetovalen, medtem ko je `_policy.requireTighten` `false` (faza hitrosti). Osnovo znova izmeri izdaja, nikoli ta sprememba.

**Kako je bila sprejeta odločitev o preklopu.** Do preklopa je združevanje po rezinah na zahtevah pull requestov potekalo v senci poleg celotnega združevanja, skript `scripts/ci/compare-v8-coverage-shadow.mjs` pa je primerjal oba načina (artefakt `coverage-shadow-compare`, hranjen 14 dni). Njegov pogoj `acceptable` je zahteval tudi, da skupno število vej ostane znotraj izmerjenega šuma vrstnega reda (0,05 % referenčne vrednosti), kar zgornja razlika v gnezdenju že po konstrukciji presega, zato je merilo za preklop `equivalent`: isti vhodi, skripti, funkcije in izvorni zemljevidi, enako število pri vsakem odmiku ter enaki stavki, vrstice in funkcije. Celotno združevanje
(`prepare`, ki ga `select-v8-coverage.mjs` še vedno uporablja, kadar vrsta ni navedena) in primerjava ostajata na voljo za lokalno uporabo: iste zapečatene surove artefakte združite na oba načina in ju primerjajte.

**Znana omejitev.** Delni artefakt ne vsebuje dokazov o transformaciji, zato `combine` ne more preslikati razporeditve vira ene rezine na drugo: vnaprej zavrne delne artefakte, združene pod različnimi koreni odjave (`partial-checkout-roots-differ`). Gostujoči izvajalniki se odjavijo pod eno potjo, zato se rezine tam nikoli ne razlikujejo. Spremenljivka repozitorija, ki testne rezine pull requesta pošlje na samogostujoča mesta (izklopljena od 2026-10-28), jih izvaja pod različnimi potmi: če je vklopljena, opravilo Coverage pri vsakem takem pull requestu odpove s to zavrnitvijo, dokler delni artefakti ne bodo vsebovali teh dokazov (`docs/ops/RUNNER_BOX.md`).

Znano je, da se število izvedb spremeni v enem primeru: vzorec na ravni funkcije (brez podrobnosti blokov), ki vsebuje število. V8 poroča funkcije brez podrobnosti blokov le, kadar se niso nikoli izvedle, v 171 tisoč resničnih vzorcih funkcij pa se ni pojavil noben vzorec s številom; inkrementalno združevanje bi ohranilo število prvih dveh takih vzorcev, zato bi bil rezultat odvisen od tega, kateri vzorci se srečajo prvi.

### Opravilo: `quality-extended`

Mešano opravilo brez `continue-on-error` na ravni opravila: korak, ki posreduje `--ratchet`, povzroči neuspeh opravila ob izmerjeni regresiji glede na `quality-baseline.json`. Svetovalna sta le `check:circular-deps` in korak za namestitev pregledovalnika (`continue-on-error: true` na ravni koraka). Zunanji pregledovalniki se namestijo prek `gh release download`; `check:secrets` se ob odsotnosti gitleaks sam preskoči (izhod 0), medtem ko `check:vuln-ratchet`, `check:workflows` in `check:openapi-breaking` ob manjkajoči meritvi privzeto zavrnejo dejanje.

| Skript                   | Preverja                                                                                                                                                                                                                                                 | Blokiranje                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `check:circular-deps`    | Brez krožnih odvisnosti (dpdm)                                                                                                                                                                                                                           | **Svetovalno**                                 |
| `check:bundle-size`      | Velikost svežnja ne presega omejitve; tudi nemerljiva velikost povzroči neuspeh                                                                                                                                                                          | **Blokira z --ratchet**                        |
| `check:secrets`          | Iskanje skrivnosti (gitleaks) — preskoči, če dvojiška datoteka ni prisotna                                                                                                                                                                               | **Blokira z --ratchet**                        |
| `check:vuln-ratchet`     | Ranljivosti odvisnosti (osv-scanner) se ne poslabšajo — `--ratchet` vrne INCOMPLETE (izhod 2), če meritev ni bila izvedena                                                                                                                               | **Blokira z --ratchet**                        |
| `check:workflows`        | Preverjanje delovnih tokov (actionlint + zizmor); manjkajoči ali nedelujoči pregledovalniki, neveljavna poročila ali manjkajoča osnovna vrednost za ratchet povzročijo INCOMPLETE. Veljavne najdbe upoštevajo izbrano politiko strict/svetovalno/ratchet | Zahtevana izvedba; zizmor ratchet blokira v CI |
| `check:openapi-breaking` | Javni API-kontrakt glede na pripete revizije dogodkov (osnova združitve PR-ja, stanje pred potiskom, osnova skupine za združevanje; pri načrtovanem/ročnem prevzemu prva nadrejena revizija); zahtevana meritev ob neuspehu zavrne preverjanje           | **Blokira z --ratchet**                        |

### Opravilo: `docs-sync-strict`

Za spremembe dokumentacije ali kode v sprejetih PR-jih v `main` ali `release/**`. Ob neuspehu blokira združitev.
Opravilo `docs-gates` v `quality.yml` za te spremembe prav tako zažene `check:docs-all`.

| Skript                         | Preverja                                                                                                                                                                                      | Blokiranje                |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check:docs-all`               | Metaprehod, ki zaporedno zažene spodnjih 6 podprehodov                                                                                                                                        | Da                        |
| ↳ `check:docs-sync`            | Skladnost različic CHANGELOG in OpenAPI, stroga zrcala `llm.txt`, ko PR ureja koren, ter popolna preverjanja zrcal v načinu izdaje                                                            | Da                        |
| ↳ `check:docs-counts`          | Števila v besedilu (število ponudnikov, število migracij itd.). Dva načina: `pr` za funkcionalne PR-je, `release` drugje — glejte »Izpeljane vrednosti« spodaj                                | Da                        |
| ↳ `check:env-doc-sync`         | Vsaka spremenljivka okolja v `.env.example` je dokumentirana v tabeli dokumentacije in obratno                                                                                                | Da                        |
| ↳ `check:deprecated-versions`  | Označi različice, izrecno pripisane projektu OmniRoute (3.6.x in starejše). Datume prezre.                                                                                                    | Samo z `--strict`         |
| ↳ `check:doc-links`            | Notranje povezave Markdown v dokumentaciji vodijo do obstoječih datotek (oblika `[text]`/`(path)`)                                                                                            | Da                        |
| ↳ `check:fabricated-docs`      | Poti, spremenljivke okolja, ukazi CLI, imena kavljev in poti datotek, navedeni v dokumentaciji, obstajajo v zbirki kode. Strogo preverjanje prek `--strict`; brez zastavice je neuspeh mehak. | Da (prek `--strict` v CI) |
| `check:cli-i18n`               | Ključi CLI `t()` obstajajo v `bin/cli/locales/en.json` (v obeh načinih); ujemanje pt-BR / zh-CN / zh-TW z `en.json` samo v načinu izdaje                                                      | Da                        |
| `check:openapi-coverage`       | Specifikacija OpenAPI pokriva vsaj ratchetiran prag dejanskih poti                                                                                                                            | Da                        |
| `check:openapi-security-tiers` | Opombe varnostnih ravni v `openapi.yaml` so skladne s klasifikacijami v `routeGuard.ts`                                                                                                       | **Svetovalno**            |
| `check:openapi-routes`         | Vsaka pot v `openapi.yaml` se razreši v dejanski `route.ts` (preprečevanje halucinacij)                                                                                                       | Da                        |
| `check:docs-symbols`           | Vsak sklic `/api/...` v `docs/**/*.md` se razreši v dejanski `route.ts` (preprečevanje halucinacij)                                                                                           | Da                        |
| `i18n translation drift`       | Zrcala `docs/i18n/**` glede na `.i18n-state.json` — svetovalno v PR-jih (zrcala se osvežijo s prevajalskim valom), strogo pri potisku in ponoči                                               | **Svetovalno** v PR-jih   |

#### Prevajalska zrcala so izpeljane datoteke (način PR in način izdaje)

Prevodni val (`docs/i18n-*` / `chore/i18n-*`, vključno z načrtovanim
`i18n-mirror-refresh.yml`) in osvežitev izdaje prepišeta prevedene zrcalne kopije in `.i18n-state.json`.
Funkcionalni PR-ji, ki spreminjajo korenski `llm.txt`, prav tako vključijo njegove mehanske kopije. Vrata zrcalni kopij
svoj način določijo prek `scripts/check/lib/gateMode.mjs` v tem vrstnem redu: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, nato dogodek Actions. Lokalni zagoni privzeto uporabljajo `release`.

- `check:docs-sync` izvede vsa preverjanja v načinu izdaje. Način PR preverja različice v package.json/OpenAPI,
  naslove korenskega CHANGELOG-a in nadomeščeno dokumentacijo. Veja HEAD, ki je v
  `config/quality/derived-paths/*.json` navedena kot prevajalski pisec, strogo izvede obe preverjanji zrcalnih kopij. PR,
  ki ureja `llm.txt` ali njegove kopije, izvede strogo preverjanje `llm.txt`, PR, ki ureja prevedene zrcalne kopije CHANGELOG-a,
  pa strogo preverjanje CHANGELOG-a. Obe opravili dokumentacije uporabita prvega nadrejenega commita Actions PR
  merge kot osnovo razlik. Ko PR spremeni korenski `llm.txt`, zaženite
  `node scripts/i18n/sync-llm-mirrors.mjs` in njegov izhod vključite v commit skupaj s korensko spremembo. Pri drugih
  PR-jih preverjanje skladnosti dopušča podedovani odmik `llm.txt`, kadar obstaja vsaka zrcalna kopija,
  ohranja svoj ločilo `---` in vsebuje bodisi telo korenske različice bodisi telo, ki si ga deli večina zrcalnih kopij.
- `check:pr-derived-paths` dovoljuje te mehanske kopije ob spremembi korenskega `llm.txt`, kadar se vključene kopije ujemajo
  z izhodom kopirnega postopka iz osnovnih različic, vključno z glavami njihovih jezikovnih različic.
  Za druge prevode veljajo obstoječa pravila izpeljanih družin.
- Kavelj pred commitom izvede `check-docs-sync.mjs --mode=pr`, ker navaden lokalni zagon privzeto uporablja
  način izdaje, v katerem bi zastarela zrcalna kopija, podedovana iz osnove, blokirala vsak nadaljnji commit
  do izvedbe prevodnega vala. Isto pravilo velja za vsa preverjanja, ki jih upravlja način in jih zažene kavelj Husky,
  pri čemer kavelj posreduje `--mode=pr`, zagoni v načinu izdaje pa zagotovijo strogo presojo.
- Enotni testi vsebine zrcalnih kopij (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — način izdaje preveri vsak jezik. Način PR preveri samo zrcalne kopije, ki so
  glede na angleški vir aktualne v skladu z `.i18n-state.json` (razpršitev celotne datoteke ali zabeležena
  razpršitev odseka, na katerega se test pripne), zastarele pa preskoči z razlogom. Preverjanja izvora
  `target_hash` se v obeh načinih izvajajo za vsak jezik. Aktualnost je določena za vsak odsek `## `,
  enota `run-translation.mjs` izračuna razpršitev; dolg odsek (inventar vrat v tej datoteki predstavlja
  približno polovico datoteke) pomeni, da vsaka njegova sprememba povzroči zastarelost teh zrcalnih kopij,
  njihova preverjanja v načinu PR pa se preskočijo do naslednjega vala. Sidro, ki ga angleški vir ne vsebuje več,
  se vrne na primerjavo celotne datoteke.
- `i18n translation drift` — svetovalno v PR-jih, strogo ob potisku, ponoči in pri pripravi izdaje, tako da
  zastarela zrcalna kopija ne more biti vključena v izdajo.

`scripts/i18n/sync-llm-mirrors.mjs` (izvožen tudi kot `syncLlmMirrors()`, z možnostjo `--dry-run`)
prepiše zrcalne kopije `llm.txt` v PR-ju, ki spreminja njihov vir. Osvežitev izdaje, prevodni val in načrtovani
`i18n-mirror-refresh.yml` ga prav tako zaženejo. Načrtovana osvežitev zazna podedovani odmik s suhim zagonom
in sinhronizira kopije pred `check:docs-all`.

Dvanajst datotek README SVG v `docs/diagrams/` je ustvarjenih (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` jih ustvari znova vse). Vsaka ima enotni test primerjave bajtov
(`tests/unit/docs/readme-*-svg.test.ts`, opravilo `test-unit`), ki v načinu izdaje spodleti, ko je vključena datoteka zastarela;
v PR-ju `check:generated-artifacts` presodi SVG, ki ga PR ureja, odmik osnove pa prepusti osvežitvi izdaje (glejte
[Ustvarjene datoteke in izpeljane osnove, zapisane ob izdaji](#generated-files-and-derived-baselines-written-at-release)) — `check:docs-counts` pa bere kanonična števila iz njihovih vozlišč `<text>` — zato
korak izrisovanja ohrani vsak izrisani niz v datoteki kot neviden `<text>`. Preverjanje kanoničnih števil SVG bere datoteke,
navedene v `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, ter `public/images/tier-flow-dark.svg` in `tier-flow-light.svg`;
trditve free-forever, catalog-entry, recurring-pool in scoring-factors prav tako berejo
`promise-pillars.svg`, `free-tier-budget.svg` in `strategies-grid.svg`. Števila, ki jih
ti generatorji izrišejo (skupno število ponudnikov, orodij MCP, strategij usmerjanja, ponudnikov free-forever …), izhajajo
iz posnetka dejstev `docs/reference/derived-facts.json` prek `scripts/docs/readmeFacts.mjs`,
ne iz literalov, zato ustvarjanje diagrama v kateri koli veji poustvari vključeno datoteko.
`free-tier-budget.svg` izriše svoje vrstice iz istega posnetka (`code.freeTierBudget`, povzetek kataloga,
ki ga zabeleži preverjanje dejstev), zato sprememba `FREE_MODEL_BUDGETS` doseže kartico ob naslednji osvežitvi,
namesto da bi CI postal rdeč.

### Izpeljane vrednosti: načina vrat `pr` in `release`

Funkcionalni PR nikoli ne zapiše vrednosti, ki so odvisne od stanja svoje osnove: števila ponudnikov, migracij,
orodij MCP in strategij, števil README SVG, posnetka dejstev. En korak vse te vrednosti ponovno izračuna,
`npm run release:refresh-derived`, ki ga zaženeta izdaja in nočni PR za osvežitev izpeljanih vrednosti. Zato je **med izdajami
osnova namenoma za dejansko kodo zaostala**, preverjanje ali test, ki bi drevo primerjal z dejansko kodo, pa bi bilo rdeče
pri vsakem PR-ju, potem ko bi sorodni PR dodal ponudnika. Vrata, ki presojajo izpeljane vrednosti, se zato izvajajo
v enem od dveh načinov, določenih v `scripts/check/lib/gateMode.mjs` (uporabi se prvo ujemanje):

1. `--mode=pr|release` v ukazni vrstici;
2. okoljska spremenljivka `OMNIROUTE_GATE_MODE` (`pr` ali `release`);
3. samodejno, iz dogodka GitHub Actions: `pull_request`, katerega izvorna veja ni `release/v*`,
   `merge_group` ali potisk veje v `omni-queue/**` → `pr`; vse drugo (push, schedule,
   dispatch, izdani PR `release/v* → main`, vsak lokalni zagon) → `release`.

Kaj `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) označi kot napako v posameznem načinu:

| Način     | Napake                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Potrebuje dejstva v živo |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | Vsako preverjanje, strogo ujemanje z dejstvi, zbranimi iz drevesa (vedenje, ki ga je prehod vedno imel): zastarel števec, različica, prag pokritosti ali številka SVG je STROGO odstopanje                                                                                                                                                                                                                                                                                              | Da                       |
| `pr`      | Samo tisto, kar je spremenila sprememba, primerjano z osnovo PR-ja z istimi ekstraktorji zahtevkov: (1) upravljana vrednost, ki za to preverjanje in datoteko v osnovi ni obstajala (»PR je uredil upravljano številko — vrstico obnovite v besedilo iz osnove«); (2) obvezni zahtevek, ki ga je osnova vsebovala, glava pa izgubila. Vsebinske invariance, ki ne potrebujejo dejstev, se izvajajo kot v načinu izdaje; preverjanja, značilna samo za izdajo, so navedena in preskočena | Ne                       |

Datoteke z navodili za agente ne vsebujejo nobenih izpeljanih števcev: `AGENTS.md`, `llm.txt` (in njegove
kopije `docs/i18n/*/llm.txt`), veja bs `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` in vsaka `skills/*/SKILL.md`
kažejo na izvor (na primer `ROUTING_STRATEGY_VALUES` v `src/shared/constants/routingStrategies.ts`) in
namesto tega na `npm run facts`. Invarianta »Brez izpeljanih števcev (datoteka z navodili za agenta …)«
v obeh načinih označi števec (ponudniki, migracije, orodja in obsegi MCP, strategije usmerjanja,
dejavniki točkovanja, paketi načinov), zato osveževanje izdaje nikoli ne bo treba prepisati datoteke z navodili.

V načinu `pr` lahko veje, ki pišejo, urejajo upravljane vrednosti: `chore/derived-*` (nočni PR za
osveževanje), `release/v*` ter prevajalski valovi `docs/i18n-*` in `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Paketne čakalne vrste (`merge_group`, osnutki Mergify,
`omni-queue/**`) se ne presojajo znova: seštevajo PR-je, ki jih je prehod že presodil posamično.

Izhodne kode: `0` čisto · `1` STROGO odstopanje (ali mehko odstopanje z `--strict`) ali kršitev
upravljane vrednosti · `2` infrastruktura — dejstev kode ni bilo mogoče zbrati (sonda tsx je spodletela
ali je potekla; časovna omejitev je `OMNIROUTE_FACTS_TIMEOUT_MS`, privzeto 600000 ms) ali v CI osnovne
razlike PR-ja ni bilo mogoče razrešiti. Izhodna koda 2 nikoli ne pomeni odstopanja dokumentacije:
znova zaženite opravilo ali popravite okolje.

Kje se izvaja posamezen način:

| Kje                                                                                                              | Način                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcijski PR — opravilo `ci.yml` `docs-sync-strict`, korak "Docs accuracy" v `quality.yml`                      | `pr` (samodejno); opravilo posreduje osnovo kot `BASE_SHA` in izvede checkout z `fetch-depth: 2`                                                                                                                                |
| Kandidati `merge_group`, `omni-queue/**`, celoten seznam vrat za merge train                                     | `pr`                                                                                                                                                                                                                            |
| Izdajni PR (`release/v* → main`), potiski, načrtovani in ročni zagoni                                            | `release`                                                                                                                                                                                                                       |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                     | Elementi HARD se zaženejo z `OMNIROUTE_GATE_MODE=pr` ("ali je težavo povzročila osnova?"); element DRIFT `derived-refresh` zažene `npm run release:refresh-derived -- --check` (strogi pogled, nikoli ne odpre stanja base-red) |
| Izdaja (`/generate-release`, fazi 0a in 1; povezovanje veščine je ločena sprememba, ki jo mora odobriti lastnik) | `npm run release:refresh-derived` zapiše izpeljane datoteke; lastna preverjanja izdajnega PR-ja se nato zaženejo v načinu `release`                                                                                             |
| `nightly-derived-refresh.yml` (dnevno, najvišji `release/vX.Y.Z`, preskočeno med zamrznitvijo izdaje)            | `npm run release:refresh-derived -- --profile=nightly`; ob razliki pusti odprt EN PR iz `chore/derived-refresh`; nikoli ga ne združi                                                                                            |

Ukazi v ozadju:

- `npm run facts` izpiše vsako izpeljano številko kot JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` izpiše eno vrednost, `--snapshot` pa prebere shranjeni posnetek namesto
  živega drevesa. Vrne izhodno kodo 2, če dejstev ni mogoče zbrati.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) v enem prehodu znova izračuna izpeljane
  datoteke v tem vrstnem redu (ID-ji korakov za `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (posnetek), `docker-pulls`, `numbers`
  (načrt prepisovanja vrat za štetje, uporabljen za dokumentacijo in nato prenesen v njena
  zrcala `docs/i18n/`), `readme-diagrams`, `skills` (ustvarjeni `SKILL.md`), `e2e-timings` (preskočeno, dokler drevo
  ne bo vsebovalo `syncE2eTimings`), `ui-keys` (odstrani ključe, ki jih je `en.json` izpustil, in z
  `--rewritten-since=<ref>` — privzeto `origin/main` — znova uvrsti angleške vrednosti, prepisane od
  zadnje izdaje; vrednosti se v istem zagonu prevedejo z zaledjem, konfiguriranim v okolju ali v `.env`
  (berejo se samo ti ključi: `OMNIROUTE_TRANSLATION_*`), ali z Googlovim pogonom. Brez zaledja nikoli ne zapiše oznak
  `__MISSING__`: profil izdaje spodleti, nočni zagon preskoči ključe, `--allow-untranslated` pa jih
  namerno zapiše), `llm-mirrors` in `verify-generated` (po pisanju morata
  `check:generated-artifacts` in `check:agent-skills-sync` v načinu izdaje prestati; preskočeno pri `--check` in ko
  `--only` ta korak izpusti; napaka pomeni izhodno kodo 2). Korak
  `changelog` je izbiren (`--with-changelog`, samo profil izdaje). `--profile=nightly`
  se nikoli ne dotakne trditve o različici. Z `-- --check` ne zapiše ničesar in vrne 1, kadar bi se katera koli datoteka
  spremenila ali kadar je treba upravljano vrednost ročno urediti (izpiše oboje); pri infrastrukturni napaki
  vrne 2. `--json` izpiše rezultat kot JSON. Korak `docker-pulls` sešteje število potegov
  za `diegosouzapw/omniroute` in `cheaperinference/omniroute` na Docker Hubu ter zapiše oblikovano značko v
  `docs/badges/docker-pulls.json`. Korak je preskočen pri `--check`, osveževanje pa se nadaljuje z obstoječo
  datoteko značke, če zahteva na Docker Hub spodleti.
- `docs/reference/derived-facts.json` je posnetek dejstev, ki jih je uporabilo zadnje osveževanje. Vanj piše samo
  osveževanje. Generatorji SVG-ja za README ga berejo, testi enot ob času PR-ja pa primerjajo shranjeno dokumentacijo in ustvarjene
  datoteke z njim — nikoli z živo kodo. Edina primerjava z živim stanjem v zbirki je »osveževanje izdaje zapre cikel« v
  `tests/unit/check-docs-counts-sync.test.ts`: z živimi dejstvi načrt prepisovanja osveževanja,
  uporabljen v pomnilniku, ne pušča nobenega strogega odklona STRICT, ki ga ne bi prijavil, ponovno načrtovanje pa ničesar ne spremeni.

Za lokalno ponovitev (lokalni zagon privzeto uporablja `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Brez razrešljive osnove (brez `BASE_SHA`/`BASE_REF`, brez lokalnega `origin/release/v<version>`) lokalni
zagon `pr` izpiše opozorilo in preskoči razliko, namesto da bi spodletel.

### Opravilo: `i18n-ui-coverage`

| Skript                               | Preverja                                                                                                                                                                                                                                   | Blokiranje             |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `check-ui-keys-coverage` (v vrstici) | Pokritost ključev uporabniškega vmesnika i18n je ≥ 65 %                                                                                                                                                                                    | Da (oba načina)        |
| `check:ui-icu`                       | Vsako sporočilo vsakega kataloga uporabniškega vmesnika se prevede z `IntlMessageFormat`                                                                                                                                                   | Da (oba načina)        |
| `check-ui-value-drift` (v vrstici)   | Prepisana angleška **vrednost** ne pusti za seboj zastarelega prevoda                                                                                                                                                                      | Da (samo način izdaje) |
| `check-new-key-coverage` (v vrstici) | **Nov** angleški ključ je preveden v vsak jezik — oznaka `__MISSING__:` je zavrnjena                                                                                                                                                       | Da (samo način izdaje) |
| `check-key-completeness` (v vrstici) | Vsak katalog uporabniškega vmesnika (in z `--catalog=cli` vsak katalog CLI) vsebuje natanko množico ključev svojega `en.json`; v načinu `pr` se vsak katalog, ki ga je PR spremenil, primerja s samim seboj v osnovni reviziji združevanja | Da (oba načina)        |
| `check-translation-ratio`            | Razmerje dejanskih prevodov na jezik (elementi, enaki angleščini / nadomestni elementi / manjkajoči elementi zunaj seznama dovoljenih) ne sme preseči `config/quality/i18n-translation-baseline.json` + dovoljenega odstopanja             | Da (samo način izdaje) |

Potrebuje `fetch-depth: 0` — preverjanje zastarelih vrednosti primerja `en.json` z osnovno revizijo združevanja.

**Dva načina (od 2026-11-13).** Funkcijski PR doda ali prepiše ključe v `en.json` (in
`bin/cli/locales/en.json`) ter se ne dotakne nobenega drugega jezika; `check:pr-derived-paths` (posel
`pr-test-policy`, družina `config/quality/derived-paths/translation.json`) pri funkcijskem PR-ju, ki to
stori, odpove. Drugi jeziki se dokončajo enkrat na izdajo s `release:refresh-derived`, ki pokliče
`syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (doda manjkajoče ključe, odstrani opuščene, označi
prevode prepisane angleščine z `rewrittenSinceRef`, prevede), ali s prevajalskim valom.
Preverjanja preberejo način iz `scripts/check/lib/gateMode.mjs`: v načinu `pr` (funkcijski PR-ji,
`merge_group`, `omni-queue/**`) zgornja preverjanja načina izdaje izpišejo `SKIP reason=pr-mode` in končajo
z izhodno kodo 0; v načinu `release` (PR za izdajo, potiski v `main`, `workflow_dispatch`, lokalni zagoni)
so enako stroga kot prej, pri PR-ju za izdajo pa preverjanja, ki upoštevajo razlike, prejmejo
`BASE_REF=origin/main`, zato presodijo vsak ključ, ki ga je cikel dodal ali prepisal. Razsodbo
funkcijskega PR-ja si lahko lokalno ogledate z `--mode=pr`.

PR, ki v načinu `pr` še vedno spreminja kataloge jezikov (prevajalski val, osvežitev izdaje,
popravek, omejen na prevode), ni preskočen: `check-key-completeness` vsak spremenjeni katalog
primerja z istim katalogom v osnovni reviziji združevanja (`scripts/i18n/lib/touched-catalogs.mjs`) in
odpove pri ključu, ki ga je katalog izgubil, ključu, ki ga `en.json` nima, pravem prevodu, spremenjenem
v oznako `__MISSING__:` ali v angleško besedilo, oziroma pri vrednosti, ki ne interpolira več
nadomestnih elementov/oznak angleškega niza, ki ga PR ni spremenil. Katalog, nov v PR-ju, mora
vsebovati celotno množico ključev `en.json`. To za kataloge, ki se jih PR dotakne, pokriva to, kar
bi videla preverjanji razmerja in paritete CLI.

Enotni testi paritete jezikov (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) sledijo istim načinom prek `tests/_helpers/localeParityMode.ts`: v
načinu `pr` preskočijo trditve o pariteti ključev, osvežitvi izdaje pa prepustijo pariteto
nadomestnih elementov ključev, katerih angleščina se je spremenila od osnovne revizije združevanja
(vsakega ključa, kadar plitva kopija opravila enotnih testov tega ne more prebrati). Ta pomočnik je
**edini** odobreni pogojni preskok glede na način:
`check:test-masking` šteje `.skip(` in `{ skip: true }`, ne pa izračunanega
`{ skip: "<reason>" }`, ki ga vrne, zato `tests/unit/locale-parity-mode.test.ts` določa seznam
testov, ki ga smejo uporabljati — dodajanje novega je sprememba tega seznama, ki zahteva pregled.

#### `check-ui-value-drift` — preverjanje zastarelih prevodov

Zazna regresijo i18n, ki je druga strukturna preverjanja ne morejo zaznati: angleška vrednost
se prepiše, prevodi, izpeljani iz _prejšnje_ angleščine, pa ostanejo nespremenjeni, zato
neangleški uporabniki še naprej berejo samozavestno oblikovano, zdaj napačno besedilo.

To je bilo dejansko uvedeno. `oauthModal.googleOAuthWarning` je bil prepisan, ko je bila dodana
pomoč za prijavo Antigravity (#5203); **39 od 43 jezikov** je ohranilo besedilo, ki je operaterjem
govorilo, naj »kopirajo celoten URL in ga prilepijo spodaj« — potek, ki ga za tega ponudnika ni
mogoče dokončati. To je ostalo neopaženo do #8463, ker:

- `sync-ui-keys` zapolni le ključe, ki **manjkajo**, nikoli pa tistih, ki so **zastareli**;
- `check-ui-keys-coverage` šteje prisotnost ključa, zato se zastarel prevod šteje kot pokrit;
- `check-translation-drift` sledi dokumentacijskim zrcalom `docs/i18n/<locale>/**.md` —
  nikoli ne bere datotek `src/i18n/messages/*.json`. Izvaja se v poslu `docs-sync-strict`: na PR-jih
  svetovalno, ob potisku in ponoči strogo; prevajalski val osveži zrcala, ne funkcijskega PR-ja.

**Zaznava razlik, brez podpore osnovni različici.** Primerja `en.json` v osnovi združevanja z
delovnim drevesom; za vsak ključ, katerega angleška vrednost se je spremenila, je vsak jezik,
ki še vedno vsebuje nespremenjen prevod, zastarel. S tem namerno **zamrzne obstoječi dolg** —
razlika ne more razkriti, iz katere stare angleške različice izvira dolgotrajni prevod, zato
preverjanje ocenjuje samo to, česar se dotika trenutna sprememba. Alternativa (osnovna
različica z zgoščenimi vrednostmi za vsak ključ) bi zahtevala ~600 KB veliko ustvarjeno
datoteko, kar je 3× več od največje obstoječe osnovne različice, in bi se spreminjala pri
vsakem i18n PR-ju.

To lahko izpolnite na dva načina:

1. posodobite zadevne prevode ali
2. nastavite njihove vrednosti na `__MISSING__:<new english>` — izvajalno okolje nato uporabi
   popravljeno angleščino (`src/i18n/request.ts::deepMergeFallback`, #7258), ključ pa se uvrsti
   v čakalno vrsto za prevajanje.

Če se je **pomen** niza spremenil, raje **preimenujte ključ**: nov ključ ne more podedovati
zastarelega prevoda. To je vzorec, uporabljen v #8463.

```bash
npm run i18n:check-value-drift          # strogo (izvaja CI)
npm run i18n:check-value-drift:warn     # samo poročanje
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Konča se z izhodno kodo 0 in `SKIP reason=base-unresolved`, kadar osnovnega kataloga ni mogoče
prebrati (plitvi klon brez osnovne reference), kar posnema `check-openapi-breaking`. Samo v
načinu izdaje: funkcionalni PR prepiše angleščino in se pri tem ustavi; osvežitev izdaje označi
prevode, ki jih je pustil za seboj
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, ista
`findStaleTranslations`).

### Opravilo: `i18n`

Celotna matrika preverjanja i18n (eno opravilo na jezik). Celotno opravilo je svetovalne narave.

| Skript                          | Preverja                             | Blokira                                                        |
| ------------------------------- | ------------------------------------ | -------------------------------------------------------------- |
| `validate_translation.py quick` | Popolnost prevoda za posamezni jezik | **Svetovalno** (`continue-on-error: true` za celotno opravilo) |

### Opravilo: `pr-test-policy`

Izvaja se samo za zahtevke za združitev.

| Skript                 | Preverja                                                                                                                                         | Blokira |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `check:pr-test-policy` | PR-ji, ki spreminjajo produkcijsko kodo v `src/`, `open-sse/`, `electron/` ali `bin/`, morajo vključevati ali posodobiti teste (Trdo pravilo #8) | Da      |
| `check:test-masking`   | Spremenjene testne datoteke ne zmanjšajo neto števila preverjanj `assert` in ne dodajajo tavtologij `assert.ok(true)`                            | Da      |
| `check:pr-evidence`    | Telo PR-ja navaja dokaze iz testov/VPS za spremembo (izvaja Trdo pravilo #18 z iskanjem po besedilu PR-ja — krhko, glejte zaostanke)             | Da      |

### Opravilo: `test-vitest`

Izvaja se po `build`. Ob neuspehu blokira združitev.

| Zbirka           | Preverja                                                                | Blokira                                                                                                            |
| ---------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | Strežnik MCP (110 orodij), autoCombo, predpomnilnik — izvajalnik vitest | Da                                                                                                                 |
| `test:vitest:ui` | Testi komponent uporabniškega vmesnika — izvajalnik vitest              | **Blokira** — obstoječe napake so izrecno izključene v `vitest.config.ts`; nove napake povzročijo neuspeh opravila |

### Opravilo: `test-doc-pinned`

Izvaja se za zahtevek za združitev brez kode, ki spreminja dokumente ali kataloge sporočil
(`code != 'true'` in `docs == 'true'` ali `i18n == 'true'`). Ob neuspehu blokira združitev
(pogoj za vključitev `pr-without-code`, ki posnema `if`-pogoj opravila).

Tak PR preskoči opravila za enote, Vitest in integracijo, vendar nekateri testi berejo dokument
ali katalog kot datoteko (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 2026-11-28 so se izvajali samo v paketu omni-queue, kjer je
dokumentacijski PR, ki je pokvaril enega od njih, obarval rdeč celoten paket.

| Skript                                        | Namen                                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Izpiše sledene testne datoteke, ki navajajo spremenjeni dokument ali katalog oziroma imenik, ki ga vsebuje                                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Ta seznam zažene z ukazi opravil `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` in `test:vitest:ui`, prebranimi iz `package.json` |

Spremenjene datoteke se preberejo iz merge commita zahtevka za združitev, pri čemer se primerja
prvi nadrejeni commit z merge commitom (`git diff --name-only --no-renames HEAD^1 HEAD`):
torej to, kar PR spremeni na vrhu osnovne različice, z obema potema pri preimenovanju. Opravilo
ne poimenuje SHA dogodka in ne pridobi ničesar; ne uspe, če checkout ni združitev z dvema
nadrejenima commitoma.

Test poimenuje datoteko z dobesedno potjo, z uvozom (relativnim ali prek vzdevkov `@/` in
`@omniroute/open-sse/`) ali s predlogo z interpolacijo, pri kateri se upošteva statični imenik
(`docs/i18n/${locale}/...` poimenuje `docs/i18n`). Sledi se eni ravni pomočnikov: netestni
modul pod `tests/` ali `scripts/`, ki navaja spremenjeno datoteko, pripne vsak test, ki ga
uvozi ali navaja njegovo pot. Izbira se raje nagiba k temu, da test zažene. Datoteka, ki je
nobena zbirka tega opravila ne zbere (specifikacija e2e, test podpaketa), je navedena v povzetku
opravila in se ne zažene.

Prazen izbor konča opravilo, še preden se izvede katera koli namestitev. Če so v razliki spremembe kode, opravilo preskoči: opravila za enotno testiranje, Vitest in integracijsko testiranje zaženejo vse teste.

Česa izbor še vedno ne more zaznati in se zato še vedno zažene samo v paketnem opravilu:

- dokumenta, do katerega se dostopa prek dveh ali več pomožnih modulov (pomočnika pomočnika);
- dokumenta, ki ga prebere skript, ki ga test zažene, ne da bi pot do skripta navedel kot literal, ali modul pod `src/` ali `open-sse/`, ki ga test uvozi.

### Nočni poteki dela (načrtovani, informativni)

Ti se zaženejo po urniku cron (in z `workflow_dispatch`), nikoli ob zahtevah za vključitev. Vsi so informativni.

| Potek dela             | Preverja                                                                                                                                                                  | Blokiranje       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | preizkuse lastnosti fast-check z naključnim semenom in velikim številom zagonov                                                                                           | **Informativno** |
| `nightly-resilience`   | preverjanje rasti kopice, vbrizgavanje napak chaos ter obremenitveno/preizkusno testiranje k6                                                                             | **Informativno** |
| `nightly-llm-security` | zaščito pred vbrizgavanjem promptfoo (način blokiranja) in sonde garak (preskočeno brez skrivnosti ponudnika)                                                             | **Informativno** |
| `nightly-schemathesis` | fuzzing pogodbe OpenAPI (schemathesis) proti delujočemu OmniRoute z uporabo `docs/openapi.yaml` — izpostavi kršitve specifikacije / neobravnavane napake 500 (Faza 8 B.4) | **Informativno** |
| `nightly-mutation`     | rezultat mutacijskega testiranja Stryker v hitrem pasu enotnih testov — preživeli mutanti razkrijejo šibke trditve                                                        | **Informativno** |
| `nightly-compat`       | matriko združljivosti pogona Node v vseh podprtih obsegih `engines.node`                                                                                                  | **Informativno** |

Osnovne vrednosti zmogljivosti (kopica, TTFB, čas gradnje) se zabeležijo, vendar ne omejujejo prehoda: glejte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza hitrosti (2026-08-30 → v4.0 LTS): vsaka osnovna linija je zrahljana za 20 %

Odločitev lastnika (2026-08-30): do modularizacije v4.0 je hitrost pošiljanja pomembnejša od držanja dolga. vsak** številčno** osnovna linija zaskoka je bila zrahljana za 20 % v enem prehodu, ki ga je mogoče preizkušati, in faza je navedena v `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Kaj se je spremenilo                                                                                                                                                                               | kje                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — nižje je boljše šteje × 1.2, višji je boljši odstotek ÷ 1.2 (spodnja pokritost 60 ohranjena, `eslintErrors` ostane 0, `eslintWarnings` 0 → 20 % števila zamrznjenih zatiranja) | `quality-baseline.json` (`_relax_velocity_2026_08_30` seznam opomb vsak pred → za)                     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                   | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, vsak `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                | `file-size-baseline.json`                                                                              |
| na datoteko / na kodo TS šteje × 1.2                                                                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` postane svetovalni, medtem ko `_policy.requireTighten === false`                                                                                                               | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nočni `bank-ratchet-shrinks` začasno ustavi (shranil bi izmerjeno krčenje in razveljavil višino prostora)                                                                                          | `.github/workflows/nightly-release-green.yml`                                                          |

Seznami dovoljenih (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) so** ne** proračunov in se jih niso dotaknili. vrata pravilnika Pass/fail (skrivnosti, pravila SQL, pogodba docs/env, pariteta i18n, testi enot) so nespremenjena — rdeči test je še vedno rdeči test.

**Orodje**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — enkratna sprostitev (`scripts/quality/relax-baselines.mjs`); noče dvakrat kandidirati z isto noto.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — meri vsaka številčna vrata na način, kot to počne CI, in natisne preostalo višino prostora na vrata (`scripts/quality/baseline-headroom.mjs`). Nočno opravilo `baseline-headroom` objavi tabelo v povzetku poteka dela in naloži svoje poročilo JSON/Markdown kot `baseline-headroom-<run_id>`, ki se hrani 90 dni. Opozorilne in kritične vrstice označujejo vrata znotraj 10 % njihove zgornje meje ali že čez njo. Preglejte ta poročila kot zgodnje opozorilo za porabo proračunov; preglejte opombe `_rebaseline_*` vrat, ki kršijo. Opravilo ne ustvarja več ali posodablja trajne težave; #12149 ohrani prejšnjo zgodovino poročil.

**Način nove kode (Clean-as-You-Code) — od 30. avgusta 2026, samo hitra pot PR**

Pri dogodkih `pull_request` `quality.yml` posreduje `--base-ref <PR base SHA>` v `check:file-size`, `check:complexity-ratchets` in `check:dead-code`. Za `check:complexity-ratchets` in `check:dead-code` vrata primerjajo HEAD z združitveno osnovo** omejeno na datoteke, ki se jih je PR dotaknil** (`scripts/check/newCodeMode.mjs`: združitvena osnova je materializirana v `git worktree` za vrnitev, ESLint/knip se izvaja tam in na HEAD se število posameznih datotek razlikuje):

- **blokiranje** — je PR dodal kršitve cyclomatic/cognitive ali mrtve izvoze v datoteke, ki jih je spremenil (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` v dnevniku);
- **svetovalni** — globalna vsota v primerjavi z zamrznjeno osnovno linijo. Podedovano zanašanje nikoli ne pordeči nedolžnega PR; premik se ponovno zamrzne ob uskladitvi sprostitve in opazuje opravilo višine.

`check:file-size` uporablja osnovni ref pod lastnimi pogoji (`scripts/check/check-file-size.mjs`, #8522): preveri vsako izvorno in preskusno datoteko v drevesu, prebere število vrstic vsake na osnovi PR z `git show` in ne uspe datoteki le, ko preseže večjo zgornjo mejo osnovne linije (`frozen` / `testFrozen` ali `cap` / `testCap` za datoteko zunaj osnovne črte) in njene osnovne velikosti. Datoteka, ki je že odnesla na podlago, zato nikoli ne pordeči nedolžnega PR.

`check:boundary:ratchet` uporablja isto pravilo za svojo posamezno številko (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pri dogodkih PR hitra vrata `quality.yml` in opravilo `ci.yml` lint prenesejo PR base SHA, osnovna potrditev se meri iz izvoza `git archive`, PR pa ne uspe le, ko njegovo število robov `open-sse → src` preseže večje od `metrics.boundaryOpenSseToSrc` in števila na osnovi. Premik baze nad zgornjo mejo se poroča (`base drift herdado`), vendar nikoli ne pordeči nedolžnega PR; push → main ohranja absolutno zgornjo mejo, nerazrešljiva osnova SHA pa se vrne k njej z opozorilom. Ob relativnem neuspehu vrata navede do deset uvoznih robov, ki jih ni v osnovi kot `[boundary] new edge: <from> → <to>` pred razsodbo, in poroča, koliko jih je izpustila. V dejanjih GitHub vsak naveden rob ustvari tudi opombo o napaki, povezano z datoteko za uvoz, ko se njena pot ujema z omejitvijo prikaza 200 znakov in ne vsebuje podedovanega označevalca ukaza poteka dela `##[`.

Kandidat za več čakalnih vrst (potisk na `omni-queue/**`, glejte [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) je deležen enake obravnave kot zahteva za vlečenje: oba delovna toka posredujeta bazo kandidatov (`needs.changes.outputs.candidateBase`) kot `--base-ref`, `check:ts7-diagnostics-ratchet` pa deluje tudi proti njej. Za dve vrati z novo kodo je osnova za primerjavo sam SHA, ne prvi nadrejeni potrditev zgornjega združevanja, tako da se presoja vsaka zahteva za vlečenje paketa.

`workflow_dispatch` teče, sprostitveno zeleno brisanje in nočno opravilo višine nimata osnove PR in ohranjata absolutno (globalno) primerjavo. Pokritost, podvajanje in pokritost tipov zaenkrat ostajajo globalni (njihova orodja ne proizvajajo cenenih razlik na datoteko) — kandidati za enako obravnavo.

**Zapiranje faze pri v4.0 (LTS = strožje kot prej, ne "nazaj na normalno")**

1. Glede čistega nasveta `release/v4.0.0` : `npm run quality:headroom --json` za zapis, nato `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — vsakih vrat za preverjanje tipa, vsaka osnovna črta pade na izmerjeno vrednost.
2. Izbrišite `_policy` iz `quality-baseline.json` (ponovno vklopite `--require-tighten` in nočno bančništvo), obnovite `THRESHOLD = 36` (ali višje) v `check-openapi-coverage.mjs`.
3. Zategnite čez mero, kjer se je modularizacija izplačala: velikost datoteke `cap` nazaj na 1000 (ali 800), tla pokritosti + 5, mrtvi izvozi 0 za modularizirane pakete.

## Osnovna vrednost ratcheta (`quality-baseline.json`)

Mehanizem ratcheta (`scripts/quality/check-quality-ratchet.mjs`) prebere `quality-baseline.json`
in ga primerja s sveže zbranim `quality-metrics.json`. Vsaka metrika, ki se poslabša
bolj od svoje epsilonske vrednosti, povzroči neuspeh gradnje. V `ci.yml` se mehanizem zažene
dvakrat, na ločenih izsekih osnovne vrednosti: `--only coverage.` v `test-coverage` in
`--except coverage.` v `quality-gate` (glejte
[Ratchet pokritosti se izvaja v `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Trenutno sledene metrike:

| Metrika               | Smer   | Pomen                                 |
| --------------------- | ------ | ------------------------------------- |
| `eslintWarnings`      | `down` | Število opozoril ESLint ne sme rasti  |
| `coverage.statements` | `up`   | Pokritost stavkov se ne sme zmanjšati |
| `coverage.lines`      | `up`   | Pokritost vrstic se ne sme zmanjšati  |
| `coverage.functions`  | `up`   | Pokritost funkcij se ne sme zmanjšati |
| `coverage.branches`   | `up`   | Pokritost vej se ne sme zmanjšati     |

Posodobitev osnovne vrednosti po dejanskem izboljšanju:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Zastavica `--update` zapiše trenutno izmerjene vrednosti v `quality-baseline.json`.
Beleženje izboljšave je delo za izdajo/nočno izvajanje, ne za funkcionalni PR:
`--require-tighten` (Faza 6A.5) označi izboljšanje, ki ni bilo zabeleženo, kot neuspeh samo v
načinu izdaje (push, schedule, izdaja PR, lokalna izvajanja). V funkcionalnem PR-ju (način vrat
`pr`) izboljšanje izpiše kot informacijo in uspešno zaključi izvajanje; regresija povzroči
neuspeh v obeh načinih. Med fazo hitrosti je povsod samo svetovalna
(`_policy.requireTighten: false`). Glejte
[Ustvarjene datoteke in izpeljane osnovne vrednosti, zapisane ob izdaji](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: pogostost osveževanja in ročni sprožilec

**Obseg.** Pri zahtevku za združitev (`CODEQL_RATCHET_SCOPE: auto` v `ci.yml` → `quality-gate` in
`quality.yml` → `lint-guard`) vrata ocenjujejo, kaj uvaja PR: odprta opozorila CodeQL iz
lastne analize PR-ja (`refs/pull/N/head`, pri potrditvi HEAD), katerih številka opozorila ni
odprta v osnovni veji. Neuspeh nastopi samo, ko PR uvede vsaj eno opozorilo in število opozoril
v osnovi skupaj z uvedenimi opozorili preseže `metrics.codeqlAlerts.value`. Za analizo veje
HEAD čaka do `CODEQL_RATCHET_WAIT_SECONDS` (900 v obeh delovnih tokovih; `--wait` ima prednost
pred njim) in preverja vsakih 60 s. Napaka 5xx se enkrat ponovi. Če analize ni ali pride do
druge napake API-ja, se vrne na spodnji obseg izdaje in to zapiše v dnevnik. Ko je osnovno
število že nad omejitvijo, obseg PR-ja na preverjanju PR-ja izpiše opombo `::warning`
("release over the CodeQL ceiling: N > M"), ne da bi PR označil kot neuspešen. Sodbo PR-ja
lahko lokalno ponovite z ukazom
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kje obseg izdaje blokira.** Obseg izdaje šteje odprta opozorila privzete veje glede na omejitev.
Blokira samo pri potiskih v `main`: `ci.yml` in `quality.yml` se pri potisku izvajata samo za
`main` in `omni-queue/**`, korak ima pri kandidatu omni-queue nastavitev
`continue-on-error`, Release-Green pa ga zabeleži kot element DRIFT, ki nikoli ne odpre
stanja base-red. Zato pred `main` izdaja nad omejitvijo ničesar ne blokira: dva PR-ja, ki vsak
dodajata eno opozorilo osnovi s 5 opozorili, oba uspešno opravita preverjanje, izdaja pa doseže
7 brez rdečega preverjanja, le z opombo `::warning` pri poznejših PR-jih. Izbirna možnost
`validate-release-green.mjs --codeql-hard` (privzeto izklopljena; odvisna od odločitve lastnika)
pomeni, da je izmerjeno število nad omejitvijo HARD, zato odpre osnovno-rdeč problem, ki zadrži
združevanja. Preskočeno merjenje ostane DRIFT. Če jo vklopite v `nightly-release-green.yml`,
sta pri koraku preverjanja potrebna tudi `security-events: read` in `GH_TOKEN`. Brez njiju
ratchet preskoči preverjanje, element pa poroča "not measured".

Obseg izdaje bere **stanje repozitorija, osveženo po urniku — ne za vsak PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` poroča
`state: configured`, `schedule: weekly`: to je pregled GitHubove privzete nastavitve, ne analiza
za vsak potisk. Posledica: po združitvi PR-ja, ki ODPRAVI opozorila, obseg izdaje še naprej bere
staro, višje število, dokler se ne izvede naslednji načrtovani pregled. Odprti PR-ji se ocenjujejo
v obsegu PR-ja, zato jih zastarelo število izdaje ne označi več kot rdeče.

**Ročno osveževanje**: `gh workflow run codeql.yml --ref release/vX.Y.Z` znova zažene
analizo in v nekaj minutah znova objavi opozorila. Najprej preberite `.github/workflows/codeql.yml`
— glava pojasnjuje, da je ta delovni tok samo `workflow_dispatch` **ker je v konfliktu z
GitHubovo »privzeto nastavitvijo«** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Ponovna vzpostavitev sprožilcev `push`/`pull_request`/
`schedule` zahteva **predhodno dejanje lastnika**: Settings → Code security →
CodeQL: Default → Advanced. Ne dodajajte sprožilca `schedule:` brez tega preklopa — povzročil bo
samo neuspešne izvedbe.

**Zaostritev osnovne vrednosti po zmanjšanju števila** — `node scripts/check/check-codeql-ratchet.mjs
--update` zapiše novo izmerjeno število v `quality-baseline.json` →
`metrics.codeqlAlerts.value`, tako da ratchet tiho ne dovoli ponovne regresije na staro omejitev.
Delovni primer (2026-09-02/03): PR #12502 je odpravil 7 dejanskih opozoril
(13 → 6 izmerjenih odprtih); PR #12530 je za ujemanje zaostril zamrznjeno osnovno vrednost
z 11 → 6; preostalih 6 je bilo nato z utemeljitvijo za vsako opozorilo zavrnjenih, tako da je
ostalo 0 odprtih.

**Zavrnitve so odločitev upravljavca (Trdo pravilo #14)** — opozorila CodeQL nikoli ne
zavrnite, ne da bi v komentarju zavrnitve zabeležili tehnično utemeljitev:
`won't fix` za zahtevo protokola navzgor, `used in tests` za testno pripravo,
`false positive` za lažno pozitivno zaznavo, ki je CodeQL ne more zaznati
(ustrezen primer: `docs/security/ERROR_SANITIZATION.md`).

---

## Pravilnik ponavljanja testov (WS5.4, v3.8.49)

Ponavljanje je določeno za posamezen izvajalnik in nikoli ni globalno — splošno ponavljanje spremeni resnične regresije
v nevidne naključne napake:

| Izvajalnik       | Pravilnik                                                                                                                                      | Zakaj                                                                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` samo v CI, z `trace: on-first-retry`                                                                                              | Časovna usklajenost brskalnika/omrežja je resnično nedeterministična; vsak ponovni zagon s sledjo spremeni naključno napako v diagnostični artefakt |
| Vitest           | BREZ globalnega ponavljanja. Preizkušen test z naključnimi napakami dobi izrecno ponavljanje na ravni testa (vidno v razliki, pregledano v PR) | Seznam karanten ostane v repozitoriju in nikoli ni nepregleden                                                                                      |
| node:test (unit) | BREZ ponavljanja, nikoli                                                                                                                       | Naključna napaka pri testu enote je napaka v testu — odpravite jo, ne zaganjajte ga znova                                                           |

Ciljni SLO-ji, ko bo telemetrija naključnih napak vzpostavljena (WS5.2/5.3): <1 % naključnih napak na test
(prag »odpravite takoj«), ≥95 % uspešnost izvajanja na cevovod. Referenčne vrednosti iz panoge —
ponovno jih umerite glede na lastne meritve.

## Odklon raglje na ravni izdaje (WS5.5, v3.8.49)

Ko raglja (velikost datoteke, kompleksnost, opozorila eslint) nazaduje na ČISTEM vrhu izdaje
— tj. nazadovanje je povzročila KOMBINACIJA združitev in ga noben posamezen PR ne poustvari
na svoji veji — je za popravek **enkratno odgovoren vodja izdaje, in sicer na veji
izdaje**: prednost dajte izločitvi/refaktoriranju; izhodiščno vrednost na novo določite samo z dokumentiranim
vnosom utemeljitve. Kombinacijskega odklona nikoli ne prelagajte na PR sodelujočega in nikoli
ne določajte nove izhodiščne vrednosti za vsak PR posebej (to skrije resnične regresije). Najprej razločite vzrok: rdeče stanje poustvarite
na čistem vrhu v preizkusnem delovnem drevesu, preden domnevate, da ga je povzročil vaš PR.

## Ustvarjene datoteke in izpeljane osnovne vrednosti (zapisane ob izdaji)

Načrt 2026-11-13 (»izpeljane številke in besedila se razrešijo šele ob izdaji«): PR funkcije spremeni
**vir** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog veščin, katalog brezplačne
ravni in novo specifikacijo e2e. Datotek, izračunanih iz tega vira, ne ustvari znova in v osnovno vrednost
ne zabeleži izmerjenega izboljšanja. Te datoteke se enkrat prepišejo z osvežitvijo izdaje
(`release:refresh-derived`) ali z nočnim PR za osvežitev. Pred tem je vsak sorodni
PR vseboval lastno ponovno ustvarjeno kopijo, ki je bila v konfliktu z naslednjo združitvijo (2026-11-13: 30 od 321 odprtih
PR-jev je ponovno zapisalo `PROVIDER_REFERENCE.md`, 26–28 pa jih je ponovno zapisalo diagrame v README-jih).

**Zaščita.** `check:pr-derived-paths` (opravilo `pr-test-policy`) prekine PR funkcije, ki spremeni
datoteko iz družine v `config/quality/derived-paths/`:

| Družina     | Datoteke                                                                                                                                                                                                                                                     | Ponovno zapisuje                                                                                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvanajst ustvarjenih SVG-jev README; `skills/*/references/**`; datoteke `SKILL.md`, ki nimajo bloka po meri | `release:refresh-derived` (dejstva, docker-pulls), `node scripts/release/reach-facts.mjs` (nočno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Avtorji (`release/v*`, `chore/derived-*` in `chore/bank-ratchet-*` za osnovne vrednosti) so izvzeti; prav tako
PR, ki spremeni samo eno družino in njene spremljevalne datoteke (za `generated`: skripte generatorjev, njihove
teste, vhode za veščine agenta — `src/shared/constants/agentSkills.ts`, ročno napisano dokumentacijo v `skills/**`,
`docs/openapi.yaml` — in `changelog.d/**`), npr. spremembo razporeditve glavnega elementa skupaj z na novo
ustvarjenim SVG-jem ali popravek veščin, katerega test bere na novo ustvarjene datoteke `SKILL.md`. Datoteka `SKILL.md` z
ročno napisanim blokom `<!-- skill:custom-start -->` ni del družine: njen blok po meri je mogoče urejati ob funkciji.

Čiščenje osirotelih datotek se prav tako ne presoja po družinah: PR lahko izbriše
`docs/i18n/<locale>/<doc>`, če je osnovna različica za združitev vsebovala to zrcalo in `<doc>` v glavi PR-ja
ne obstaja več, ter lahko uredi `.i18n-state.json` samo tako, da take dokumente odstrani iz `sources`. Zaščita
te datoteke navaja pod `orphan-cleanup`. Brisanje zrcala dokumenta, ki še vedno obstaja, ostaja kršitev: noben drug
cevovod ne sledi temu stanju, zrcali `llm.txt` in `CHANGELOG.md` pa imata lastne avtorje.

**Preverjanja po načinu vrat** (`scripts/check/lib/gateMode.mjs`; pomočnik
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                        | `pr` (feature PR, queue batch)                                                                                                                                                                                                |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | vsaka veščina se mora ujemati z izhodom generatorja                                                  | samo veščine, katerih ustvarjeno besedilo (zunaj bloka po meri) ali `references/` ureja PR; sicer `SKIP reason=pr-mode`                                                                                                       |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | vsak SVG se mora ujemati s svojim generatorjem; vsaka specifikacija mora imeti vnos časovnih meritev | samo artefakti, ki jih ureja PR; za preostale `SKIP reason=pr-mode`; brez osnovne različice se presodi vsak artefakt (privzeto zavrnjeno)                                                                                     |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | vsak SVG                                                                                             | samo SVG, ki ga ureja PR, ko je osnovna različica razrešljiva; plitvi izpis PR v `test-unit` nima osnovne različice, zato test tam preskoči z `SKIP reason=base-unresolved`, primerjavo pa izvede `check:generated-artifacts` |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | vsaka specifikacija mora imeti vnos                                                                  | enako pravilo kot pri testih SVG (nova specifikacija se zažene s srednjo težo)                                                                                                                                                |
| `check-quality-ratchet.mjs --require-tighten`                               | izboljšava, ki ni vpisana v banko, ne uspe (razen `_policy`)                                         | izboljšava se prijavi, vendar nikoli ne povzroči neuspeha; regresija še vedno povzroči neuspeh                                                                                                                                |

Način izdaje ohranja rezultate, izhodne kode in sporočila, ki so jih ta preverjanja imela pred
razdelitvijo; doda se največ ena vrstica z navedbo razrešenega načina (`[agent-skills-sync] mode=release (auto: local run)`).
Testi se preskočijo prek možnosti `{ skip: releaseOnlyUnlessTouched(...) }` v node:test, ki jo
`check:test-masking` navede v bloku samo za poročanje (ne gre za `.skip(` niti za `{ skip: true }`, zato
ne šteje kot trdi preskok). `check:generated-artifacts` se zažene tam, kjer je osnovna različica razrešljiva: v opravilu
`lint` (`fetch-depth: 0`), takoj za `check:agent-skills-sync`. Lokalno
`npm run check:generated-artifacts -- --mode=pr` prikaže, kaj to preverjanje presoja v PR-ju. Navzkrižno
preverjanje skupnega števila ponudnikov v `check:docs-counts` ("Provider reference total (doc vs live modules)") je del
preverjanja števcev in sledi lastnim načinom tega preverjanja.

Namenoma niso del nobene družine: datoteke pravilnikov, o katerih odločajo ljudje
(`gate-manifest.json`, seznami dovoljenj,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), ter zgornje meje, ki jih
mora funkcionalni PR morda urejati skupaj s kodo (`quality-baseline.json` vnosi meritev,
osnovne vrednosti preverjanja tipov, velikosti datotek in kompleksnosti, `eslint-suppressions.json` — odstranjene z zagonom
predhodne obveznosti ESLint, ko PR odpravi zamrznjeno kršitev). `src/i18n/routeNamespaces.generated.json` je prav tako
ustvarjena datoteka, vendar ostane v funkcionalnih PR-jih: aplikacija jo uvozi med izvajanjem, zato ne more čakati na osvežitev.

## Shranjevanje zmanjšanj raglje — smer navzdol (#8584)

Raglja je avtomatizirana le napol, in sicer napačna polovica. **Zvišanje** omejitve je
ročno urejanje JSON-a, ki traja deset sekund in je najhitrejši način za odblokiranje rdečega PR-ja.
**Znižanje** zahteva, da nekdo zažene `--update` in potrdi rezultat — dokler
ni bilo uvedeno opravilo `bank-ratchet-shrinks`, tega ni izvajal noben potek dela. Izmerjena posledica
(2026-07-25): 18 zamrznjenih datotek je bilo že na meji 800 vrstic za nove datoteke ali pod njo, najslabša
pa pri 132× (`src/shared/validation/schemas.ts`, 19 vrstic z omejitvijo 2.523); zgornja meja
kompleksnosti se je prek približno 37 opomb o ponovni določitvi izhodišča premaknila z `1794 → 2169`, pri čemer je bilo natanko eno
zmanjšanje (−1); zapis »zaostri z `--update` v naslednjem ciklu« pa se je pojavil 31-krat in bil upoštevan
enkrat. Omejitev, ki preživi kodo, zaradi katere je nastala, vsako dokončano
razgradnjo potiho spremeni v dovoljenje za rast za naslednjo osebo, ki ureja datoteko.

`nightly-release-green.yml` → opravilo **`bank-ratchet-shrinks`** sklene to zanko:

|              |                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| Izvaja se ob | `schedule` (3×/dan) + `workflow_dispatch` — namenoma **ne** ob `push`                                               |
| Meri         | najvišjo vejo `release/vX.Y.Z`, z enakim razreševanjem in zaščito pred vbrizgavanjem kot `release-green`            |
| Zapiše       | `check:file-size --update` in `check:complexity-ratchets --update` (oba sta po zasnovi namenjena samo zmanjševanju) |
| Preveri      | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                            |
| Dostavi      | en vedno posodobljen PR za vejo izdaje — prisilno posodobljen, nikoli podvojen                                      |

Shranjevanje poteka paketno in ne ob vsakem potisku, ker zanj ni zahteve glede zakasnitve (zmanjšanje,
shranjeno v 8 urah, je sprejemljivo), medtem ko bi izvajanje ob vsaki združitvi med kampanjami združevanja
vedno znova gradilo vejo PR-ja in vsakič zahtevalo celoten pregled ESLint. Zaznavanje ostaja vezano na
potisk (`release-green`); paketno je le shranjevanje.

### Varnostni preverjevalnik

Opravilo nenadzorovano zapisuje v izhodiščne vrednosti, zato sprejemljivost tega zagotavlja `verify-ratchet-bank.mjs`.
Primerja drevo po `--update` z `HEAD` in **prekine opravilo,
še preden obstaja kakršna koli potrditev** — ne da bi odprlo PR — razen če je vsaka sprememba ena od naslednjih:

- številski vnos `frozen` / `testFrozen`, ki je **znižan** ali **odstranjen**
- `complexity-baseline.json` → `count` je **znižan**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` je **znižan**

Vse drugo povzroči neuspeh: zvišanje števila, dodajanje vnosa, spreminjanje `cap`/`testCap` ali
brisanje/prepisovanje opombe `_rebaseline_*` (te opombe so revizijska sled razlogov za obstoj posamezne
zgornje meje in so shranjene znotraj istega objekta `frozen` kot vnosi datotek).
Bot, ki bi lahko zvišal omejitev, bi bil nedvomno slabši od obstoječega stanja. Varovalo pred regresijo:
`tests/unit/verify-ratchet-bank.test.ts`.

Opravilo nikoli ne potiska v `release/*` — PR združi človek, zato napačna meritev
ne more pristati brez pregleda.

## Pravilnik o seznamu dovoljenih

Vsaka vrata, ki ne morejo odpovedati zaradi že obstoječih kršitev, uporabljajo zamrznjen seznam dovoljenih (npr. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika je:

**Odpravite glavni vzrok; uporabite seznam dovoljenih le, če je kršitev že prisotna in je ni mogoče popraviti v istem PR.**

Ko dodate vnos na seznam dovoljenih:

1. Vključite komentar z utemeljitvijo.
2. Navedite težavo s sledenjem (npr. `// #3498 — Phase 2 feature, not yet implemented`).
3. Odstranite vnos v istem PR, ki odpravlja kršitev — Zastarel vnos, ki ne zavira več aktivne kršitve, je sam po sebi napaka (zastarela uveljavitev 6A.3 ne bo prenesla vrat na osirotelem vnosu na seznam dovoljenih, ko bo enkrat implementirana).

naredi** ne** dodajte vnose na seznam dovoljenih, da bodo testi potekali hitreje. Zelena vrata z naraščajočim seznamom dovoljenih so napačen občutek kakovosti.

### Ko vrata na vašem PR odpovejo

1. **Pazljivo preberite izpis vrat** — vam natančno pove, katera datoteka ali simbol je kršil pravilo.
2. **Odpravite kršitev** — večina vrat je determinističnih pregledov datotečnega sistema, ki prestanejo takoj, ko je koda pravilna.
3. **Če je kršitev že prisotna** (tj. niste ga uvedli, vendar ga vrata zdaj pokrivajo): dodajte vnos na seznam dovoljenih z utemeljitvenim komentarjem in težavo s sledenjem.
4. **Če so vrata zaskočna** (pokritost, opozorila ESLint, podvajanje, kompleksnost): vaša sprememba je poslabšala meritev. Odpravite osnovno težavo ali (redko) zaženite `npm run quality:ratchet -- --update`, če je sprememba namerna in je poslabšanje metrike sprejemljivo — vendar dokumentirajte, zakaj v opisu PR.
5. **Svetovalna vrata** (`continue-on-error: true`) so informativni — ne blokirajo spajanja, ampak se pojavijo v povzetku CI. Vseeno jih popravi.

---

## Dodajanje novega preverjanja

1. Ustvarite `scripts/check/check-<name>.mjs` (ali `.ts`). Preverjanja pravilnikov se končajo s kodo 0/1.
   Preverjanja vrste omejevalnik prek `collect-metrics.mjs` zapišejo metriko v `quality-metrics.json`.
2. Dodajte `"check:<name>": "node scripts/check/check-<name>.mjs"` v `package.json`.
3. Povežite ga v `.github/workflows/ci.yml` pod ustreznim opravilom
   (pravilnik → `lint` ali `docs-sync-strict`; omejevalnik → `quality-gate`).
4. Če uporablja seznam dovoljenih izjem, uporabite `reportStaleEntries()` iz
   `scripts/check/lib/allowlist.mjs`, da se zastareli vnosi samodejno zaznajo.
5. V `tests/unit/build/` napišite test, ki pokriva logiko zaznavanja preverjanja.
6. Posodobite ta dokument (dodajte vrstico v tabelo ustreznega opravila).

---

## Orodja za agente: LSP v zanki (izbirno)

Poleg preverjanj CI OmniRoute vključuje **izbirno** ogrodje `agent-lsp`
(datoteka `.mcp.json` na ravni projekta, Faza 7, naloga 15). Ustvarite `.mcp.json`,
da programerskim agentom omogočite dostop do jezikovnega strežnika TypeScript, tako da razrešijo simbole /
diagnostiko **pred** pisanjem kode — kot dopolnilo preverjanju `typecheck:core` po načelu prevajanja pred zatrjevanjem,
ki napake zaradi »izmišljenih simbolov« odpravlja pri viru. Namenoma se ne naloži
samodejno (most MCP↔LSP izberete in preverite sami); nedelujoč vnos zgolj zabeleži
napako povezave in nikoli ne prekine sej.

---

## Zaostanek racionalizacije (pregled ROI — Faza 9, val 3)

Ta inventar je bil usklajen z `ci.yml` dne 2026-06-17 (prejšnja različica ni vključevala
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Pregled ROI usklajenega nabora je
opredelil naslednje kandidate za racionalizacijo. **Združitve so mehanske spremembe CI; preklopi/odstranitve so odločitve glede pravil, pridržane upravljavcu.** Zaenkrat ni uporabljeno nič od spodaj navedenega.

**Zgoraj je nedokumentirano tudi** (svetovalno, z malo signala): opravilo `docs-lint`
(markdownlint + Vale, celotno opravilo `continue-on-error`) ter samostojni poteki skenerjev
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` je v
`quality-baseline.json`, vendar ni povezano z blokirajočim pragom v `ci.yml` — metrika je
trenutno osirotela.

### Združevanje / odstranjevanje podvajanja (mehansko, manjše tveganje)

Vsak kandidat je bil preverjen glede na stanje aktivnih vrat dne 2026-06-17 (zaupaj, a preveri);
pri več »očitnih« združitvah se je izkazalo, da skrivajo dolg, zato **niso čiste zamenjave**.

- **`check:docs-sync` se izvaja dvakrat** — samostojno v opravilu `lint` in znova znotraj `check:docs-all` (`docs-sync-strict`) ter kavlja husky pre-commit. ✅ **KONČANO** — samostojni klic v `lint` odstranjen.
- **Skeniranje CVE** — ❌ **NI čista združitev.** `audit:deps` blokira svetovanja z visoko in kritično stopnjo (pri zagonih, ki niso PR, ter pri zahtevkih pull request, ki spreminjajo manifest odvisnosti) in nepopolne revizije v vseh petih datotekah lock. `check:vuln-ratchet` (osv) odpove ob _regresiji_ glede na različico, vključeno v repozitorij, in zavrne manjkajoče meritve, kadar so zahtevane. Ohranimo oboje, da obdržimo nespremenljiv prag resnosti npm, neodvisna potrdila o reviziji paketov in preverjanje osnovne različice OSV.

### Izjeme svetovanj glede odvisnosti

`config/quality/dependency-audit-exceptions.json` vsebuje svetovanja, ki jih `audit:deps` in
`check:vuln-ratchet` izločita, dokler popravka ni mogoče vključiti (`scripts/lib/dependency-audit-exceptions.mjs`).
Vnos poimenuje en paket pod eno različico, ID-je GHSA, ki jih pokriva, razvojne nadrejene pakete, ki ga smejo
zahtevati, `expiresAt`, sledilno težavo in razlog. Vnos velja samo, dokler:

- je vsaka kopija paketa pod različico s popravkom v tej datoteki lock `dev: true` in jo zahtevajo samo
  navedeni razvojni nadrejeni paketi (produkcijska pot povzroči neuspeh vrat);
- je svetovanje navedeno in ni kritično (novo ali kritično svetovanje še vedno blokira);
- ni potekel in najnovejše izdaje v `retireWhenLatest` še niso odvisne od popravljenega glavnega izida.

Dodajanje ali podaljšanje vnosa je odločitev lastnika. Trenutni vnos: `tar` pod 8.0.0 (#21921).

- **Zaznavanje ciklov** — ✅ **KONČANO** (#15159 G-01/G-02). Staro besedilo je tukaj `check:cycles` imenovalo »zeleno, kurirano« preverjanje in upravičevalo njegovo blokirajoče ohranjanje, ker je `check:circular-deps` (dpdm) poročal o 91 ciklih. Ta zelena barva je bila **lažno pozitivna**: `check:cycles` je pregledal 5 podimenikov (450 datotek), prepoznal samo statične `import|export … from` in izločil vsak specifikator `@/` in `@omniroute/open-sse/`, zato ni mogel zaznati ciklov z dinamičnimi uvozi in vzdevki, ki so prevladovali v repozitoriju. Popravljeno: vrata zdaj prehodijo `src` + `open-sse` (5023 datotek), zbirajo specifikatorje iz drevesa TypeScript AST (zato `import("…")` šteje, položaj tipa `typeof import("…")` pa ne) in razrešujejo `paths` iz tsconfig. Najdejo **14** ciklov, ne 0. Ker 14 predobstoječih ciklov ni mogoče odpraviti v PR za vrata, je `check:cycles` zdaj **prag** (`--ratchet`, zgornja meja `metrics.cycles.value = 14` v `quality-baseline.json`, `direction: down`) — blokira vsako _regresijo_ in število lahko samo upada. CI izvaja `npm run check:cycles:ratchet`. Zmanjševanje obsega poteka skupaj z **A-01**. `check:circular-deps` (dpdm) ostaja svetovalno kot širše drugo mnenje.
- **Kompleksnost** — ✅ **KONČANO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): en prehod ESLint, štetje po ruleId, tako da osnovni vrednosti ciklomatske kompleksnosti in največjega števila vrstic ter kognitivne kompleksnosti ostaneta neodvisni; posamezni `check:complexity` / `check:cognitive-complexity` ostajata za lokalno `--update`.
- **Preprečevanje halucinacij za `/api`** — ✅ **KONČANO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): en inventar FS za `src/app/api`, openapi-routes + docs-symbols še vedno poročata neodvisno; posamezni preverjanji ostajata za lokalne zagone.
- **`check:node-runtime` se izvaja v 11 opravilih** — ⚠️ **majhen ROI.** Vsako je ločen izvajalnik, preverjanje pa traja manj kot 1 sekundo; skupni prihranek je približno 10 sekund, v zameno za izgubo poceni varovala za posamezno opravilo. Ni vredno sprememb.
- **`typecheck:noimplicit:core` pri CI lint** — ✅ **odstranjeno iz opravila lint** (bilo je svetovalno `continue-on-error`); blokirajočo površino tipov zagotavljata `typecheck:core` + `check:type-coverage`. Lokalni skript ostaja.

### Preklopi / odločitev (pravila upravljavca)

- `check:openapi-security-tiers` (svetovalno) — ❌ **Ni ga mogoče čisto preklopiti.** Konča se z 0, vendar opozori, da več poti `traffic-inspector` pod `LOCAL_ONLY_API_PREFIXES` nima opombe `x-loopback-only: true`. Uveljavitev zahteva, da se te opombe najprej dodajo v `openapi.yaml`.
- `typecheck:noimplicit:core` (svetovalno) — v veliki meri ga nadomešča blokirajoči prag `check:type-coverage`. Preklopite ga na prag ali odstranite odvečni drugi prehod `tsc`.
- `test:vitest:ui` (zdaj **blokirajoče**) — predobstoječe napake so izrecno izključene v `vitest.config.ts` s komentarji za sledenje `// #8618`; nove napake povzročijo neuspeh opravila.
- `check:secrets` (gitleaks, blokirajoči prag, zamrznjen pri 3 dokumentiranih lažno pozitivnih zadetkih) — dodajte 3 na seznam dovoljenih, da dosežete 0, ali znižajte preverjanje na svetovalno. Prekriva se z izvornim GitHubovim skeniranjem skrivnosti + `check:public-creds`.
- `check:pr-evidence` (blokirajoče, išče besedilo v telesu PR) — veliko tveganje lažno pozitivnih zadetkov; če ga odstranimo, se uveljavljanje Hard Rule #18 oslabi, zato je to resnična odločitev glede pravil.
- `semgrep` (samostojno svetovalno) — prekriva CodeQL za družine OWASP; njegovo osnovno različico povežite s pragom ali ga odstranite.

## Povezana dokumentacija

- Dobavna veriga (izvor, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — paritetna vrata za nabor ključev

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, delo `i18n-ui-coverage`). Primerja nabor listnih ključev vsakega `src/i18n/messages/<locale>.json` z `en.json` in ne uspe na vseh odsotnih ali dodatnih listih, ne glede na to, kdaj je bil ključ dodan. nadomestni elementi `__MISSING__:` štejejo kot prisotni (njihova vsebina je stvar vrat razmerja). Je absolutno dopolnilo dveh vrat diff-based/percentage : `check-ui-keys-coverage` uveljavlja 80-odstotno dno na lokal (43 odsotnih ključev od 13.000 ~ še vedno bere 99,7 %) in `check-new-key-coverage` presoja samo ključe, ki jih PR doda `en.json`. Paket področnih nastavitev je ustvarjen iz `en.json` dneva, ko je bila njegova veja izrezana, in prevaja več dni, medtem ko baza še naprej dodaja ključe; serija PR sama ne doda nobenega ključa, zato sta oba brata in sestra molčala, ko je serija 1 (#13044) imela 43 kratkih ključev v devetih jezikih, serija 2 (#13660) pa 10 ključev v osmih (2026-09-15). Popravite rdečo z `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` pomeni, da ga je vir spustil — `sync-ui-keys` ga spusti (`--prune-extra`, privzeto). `--warn` poroča brez napak. `--catalog=cli` izvede isto primerjavo nad `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka živita v službi `i18n-ui-coverage`. Absolutno preverjanje je samo v načinu izdaje: funkcija PR vidi `SKIP reason=pr-mode` in popravek se zažene v osvežitvi izdaje ali prevodnem valu, nikoli v funkciji PR; PR, ki spreminja področne kataloge, ima vsakega od njih namesto tega ocenjeno glede na zbirno osnovo (glejte "Dva načina" pod opravilom `i18n-ui-coverage`).

#### `check-new-key-coverage` — nova vrata i18n

Brat `check-ui-value-drift`. Tisti ujame angleško vrednost, ki je bila** prepisan** medtem ko so njegovi prevodi ostali za seboj; ta ujame angleški ključ, ki je bil** dodano** medtem ko ga nekateri lokali nikoli niso prejeli.

`check-ui-keys-coverage` ne more videti tega razreda: uveljavlja odstotek nadstropja na jezik in enajst odsotnih ključev od 13.000 ~ pusti pokritost 99,9 %. Odstotek na jezik ne more izraziti "ta funkcija poslana neprevedena" — celotna funkcija lahko pristane v novem jeziku brez besedila in nikoli ne premakne številke.

Dogodek, ki ga kodira: 3. faza Orchestration Canvas je prevedla svojih enajst ključev v 42 območij, ki so takrat obstajala. Nekaj ur kasneje je paket v jeziku EU (#13044) prenesel repo na 51 krajev, devet novincev (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) pa jih nikoli ni prejelo. `deepMergeFallback` nadomešča angleščino za odsoten ključ, tako da je bil način napake nepreveden UI in ne prazen UI — pravi in tih po konstrukciji.

Kot njegov brat je** diff-aware** , ki primerja angleščino na osnovi spajanja z delovnim drevesom, tako da že obstoječe vrzeli ostanejo zamrznjene in vrata za vklop niso potrebovala nobene selitve.

**Označevalnik `__MISSING__:<english>` ga ne zadovolji (od 17. septembra 2026).** Včasih je bil dokumentiran odlog — izvajalno okolje pade nazaj na pravilen angleški — dokler osem funkcij PRs dne 2026-09-16 ni dodalo 61 ključev in vtisnilo označevalca v vseh 65 področij namesto prevajanja: ta vrata so sprejela vsakega, nič ni blokiralo PRs in vrata za blokiranje realnega prevodnega razmerja so nato odpovedala na nasvetu za izdajo za vse (pt-BR 3,2 % > 2,5 % + 0,5). Oznaka je zdaj ocenjena kot odsoten prevod. Način izdaje samo od 2026-11-13: funkcija PR vidi `SKIP reason=pr-mode`, pri izdaji PR (`BASE_REF=origin/main`) pa vrata presodijo vsak ključ, dodan v ciklu. Popravite rdečo pri osvežitvi izdaje ali val prevoda z `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ali vse področne nastavitve vzporedno z `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, noče zagnati brez `OMNIROUTE_TRANSLATION_*` env). Ključ, ki mora ostati angleški (pripeto ime product/engine/flag ), spada v `scripts/i18n/untranslatable-keys.json`, nikoli za oznako. `vi` dokončno prepoveduje oznake (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkirana testna vrata

Datoteka na seznamu `vitest.config.ts` `exclude` je test, ki se ne izvaja, in je videti kot pokritost tistemu, ki bere drevo. Za komentarjem `// #8618 — pre-existing failure; remove this exclusion when fixed` se je nabralo 62 datotek. Težava #8618 je bila zaprta 2026-08-11, medtem ko se je seznam, ki mu je sledil, povečal s 45 vnosov na 62, pri čemer je vsak nov podedoval komentar, ki kaže na mrtvo težavo. Ko je bil seznam končno izmerjen datoteko za datoteko (#13204),** 51 od 62 je prešlo proti trenutnemu drevesu brez spremembe vira** .

Vrata zahtevajo, da vsaka izključitev, ki se razreši v resnično datoteko, (a) poimenuje težavo s sledenjem in (b) se prikaže v `config/quality/vitest-exclusions.json` z izmerjenim statusom, zato je dodajanje ene pregledljiva razlika v namenski datoteki in ne še ena vrstica v nizu s 60 vnosi. Namerno ne izvaja znova izključenih testov —, ki stanejo ~ 10 minut in sodijo v občasno opravilo; zapisi inventarja, kdaj je bil vsak zadnjič izmerjen.
