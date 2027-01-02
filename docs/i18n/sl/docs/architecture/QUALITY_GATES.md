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

## Popis in izvedbeni profili vrat

### Sprejem kandidatov

Vsak od delovnih tokov CI in Quality Gates izda stabilno razsodbo: `Gate / CI` in `Gate / Quality`. Njihov pravilnik o sprejemu v različicah našteva vsako predhodno delovno mesto kot zahtevano ali svetovalno. Ustrezno zahtevano opravilo mora uspeti: manjkajoči, preklicani, preskočeni, čakajoči in neznani rezultati ne morejo vzpostaviti PASS. Zaradi veljavne klasifikacije samo za dokumente ali samo za katalog lahko kodni pas postane neuporaben; PR brez kode potem namesto tega dolguje opravilo `test-doc-pinned` (pogoj `pr-without-code`); osnutek PR ni sprejet kandidat. Oznaka `hotfix` ne opusti dokazov.

Oba delovna toka zajemata PRs v veje main/release, potiske v `main`, ročno odpošiljanje in dogodke združevanja skupin. Push, dispatch in merge-group izvaja celotno izbiro. Potiski v `release/**` jih ne zaženejo (2026-10-18): vsaka sprememba je že zagnala matriko na svojem PR in združena kombinacija je naloga Release-Greena (`docs/ops/RUNNER_BOX.md` → Hosted lane). Razcepi in skupine za združevanje uporabljajo gostujoče izvajalce za opravila, ki sicer izbirajo samogostiteljske izvajalce; pred uvedbo je treba preveriti zadostno gostujočo zmogljivost.

Navadna PR izvaja hitro izbiro. Proge `full-code` pravilnika o sprejemanju (artefakt paketa, Electron smoke, Bun SQLite, odjemalci ekosistema in protokola) se izvajajo samo na osnutku čakalne vrste Mergify ali na celotnem zagonu: `gh workflow run ci.yml --ref <branch>`. Integracijski paket (`test-integration`, dva drobca) je zapustil te pasove 2026-11-28 in deluje na vsaki pripravljeni kodi PR: medtem ko se je izvajal le v paketu za vse čakalne vrste, je bil PR, ki je prekinil integracijski preizkus, zelen sam in rdeč v paketu.

Brskalnik E2E (`test-e2e`, devet drobcev, pogoj `e2e-surface`) jih je zapustil 29. 11. 2026 iz istega razloga: #21442 je spremenil način nadzorne plošče, preskočil E2E na lastnem CI in ni opravil specifikacije v paketu omni-queue. Celoten zagon ga še vedno izvaja za vsako razliko s kodo, ki ni samo za preizkuse. Pripravljen PR ga zažene in `Gate / CI` ga zahteva, ko se razlika dotakne površine E2E ; drugi PRs preskočite. Površina je en izhod klasifikatorja, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), ki ga bereta `if` opravila in sprejemni pogoj. Prebere, kaj PR spremeni na vrhu osnovnega nasveta: datoteke združitve potrdijo zagon, preveri glede na svojega prvega nadrejenega (`scripts/quality/pr-merge-files.mjs`, posredovano z `--e2e-surface-from`). Druge zastavice se glasijo `base.sha..head.sha` in na PR za svojo osnovo ta diff prav tako navaja, obrnjeno, kaj je osnova spremenila od točke veje (#21344, 103 potrditve zadaj: 333 datotek proti 8). Ko seznama odobritev združevanja ni mogoče prebrati, je `e2eSurface` `true`. Površina:

- vmesnik: domena za spremembo `ui` (`src/app/(dashboard)/**` in `src/shared/components/**`), preostali del `src/app/**` brez `src/app/api/**` in brez upravljavcev poti (strani zunaj nadzorne plošče, postavitve, `globals.css`, strani z napakami) in prodajni komplet `packages/ui-kit/**`, v vsakem primeru brez svojih testov in dokumentov;
- vnosi, skozi katere gre vsaka stran: `src/proxy.ts` in `src/server/authz/**` (cevovod za preverjanje avtorizacije odloča o dostopu do vsake strani, vključno z potjo do `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (napad `next`, `react` ali `@playwright/test` spremeni aplikacijo ali lastnega izvajalca zbirke), `src/i18n/request.ts` in `src/i18n/routeNamespaces.generated.json`, brez njihovih testov in dokumentov;
- lastne datoteke zbirke: `tests/e2e/**` brez tamkajšnjih datotek `*.test.*` (`ecosystem`, `protocol-clients` in `system-failover` pripadajo drugim opravilom; Playwright-jev `testMatch` je `**/*.spec.ts`, torej štejejo specifikacije in moduli poleg njih, ki jih uvažajo), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` in `scripts/dev/run-next-playwright.mjs` (zažene se strežnik Playwright ).

Namenoma izpuščen, tako da takšna PR še vedno najprej izpolnjuje specifikacije E2E v paketu za vse čakalne vrste:

- sam `package.json` : njegovi skripti se pogosto spreminjajo in ne spremenijo aplikacije (izboklina odvisnosti spremeni tudi `package-lock.json`, kar šteje);
- `public/**`: statične datoteke, ki jih strežnik streže takšne, kot so;
- `src/i18n/messages/**`: razlika samo v katalogu ni koda, zato se graditev, ki jo potrebuje opravilo E2E ne izvaja zanjo, prevodni val pa pripada izdaji;
- skupne kljuke in shranjevanja zunaj teh poti: nobena predpona poti jih ne razmejuje brez uvoznega grafa;
- zaledna koda: `src/app/api/**` in vsak naslednji upravljalnik poti (`route.ts`, `.tsx`, `.js`, `.mjs`) drugje pod `src/app/**`, na primer `src/app/a2a/route.ts` in `src/app/healthz/route.ts`. Upravljavec pod `src/app/(dashboard)/**` ostane v domeni `ui`.

PRs, ki dolguje devet drobcev pred `Gate / CI` od tega pogoja, poleg funkcije PRs na površini:

- izdaja PR v `main`, ko zapusti osnutek: njena združitvena potrditev nosi celoten cikel;
- povratna sinhronizacija PRs (`main` v naslednji `release/vX.Y.Z`), katere združitev prinese vmesniško datoteko ali enega od zgornjih vnosov;
- robot PR iz `chore/derived-refresh`, ko spremeni `config/quality/e2e-timings.json`.

Vsako potrdilo JSON identificira odjavljeni SHA, zagon in poskus delovnega toka. CLI zavrne neujemanje checkout/event SHA. Preizkusi delovnega toka vežejo članstvo v pravilniku na seznam `needs` opravila sodbe, tako da nov ali odstranjen pas ne more tiho izginiti. Potrdila pokrivajo lasten potek dela, ne pa objave, uvajanja ali notranjosti obstoječega svetovalnega skenerja. Aktiviranje obeh imen preverjanja v pravilih veje je ločena administrativna sprememba; dodajanje teh opravil samo po sebi ne ščiti podružnice.

### Združi čakalno vrsto

> **2026-11-19: čakalna vrsta za spajanje Mergify je umaknjena** (odločitev lastnika). `.mergify.yml` ne definira več čakalne vrste in zavrača ukaze Mergify, ki združijo ali prepišejo zahtevo za vleko. Izdaje PRs so združene ročno pod naborom pravil repozitorija »Zahtevaj zelena vrata pri aktivni izdaji« (`Gate / CI` + `Gate / Quality`), dokler se omni-queue ne zažene v načinu v živo, nato pa prek omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Obravnava delovnega toka osnutkov Mergify, opisana spodaj, je še vedno v `ci.yml` in `quality.yml`, vendar se noben osnutek Mergify ne odpre več.

Oznaka `queue` pošlje PR v čakalno vrsto Mergify (`.mergify.yml`). Mergify odpre osnutek PR na veji `mergify/merge-queue/`, CI tam zažene celotno izbiro in izvirni PR se združi, ko `Gate / CI`, `Gate / Quality` in `Merge integrity (changelog + generated skills)` prehajajo.

Po odstranitvi iz čakalne vrste potisni element PR ne postavi vedno znova v čakalno vrsto. Komentirajte `@mergifyio queue` o tem.

### PR title/body ureja in ponovno cilja

`ci.yml`, `quality.yml` in `api-route-typecheck.yml` poslušajo dogodek `pull_request` `edited`, ki ga GitHub pošlje za dve različni stvari:

- **Sprememba baze** (retarget, kot pri vsaki sprostitvi-zamrznitvi). Dogodek nosi `changes.base`. Zagon uporablja skupino sočasnosti v skupni rabi, zato prekliče zastareli zagon na stari osnovi. Tako kot `synchronize` preizkuša GitHub-jevo testno spajanje PR, vendar ponovna tarča tega spajanja ne zgradi vedno znova: pri zamrznitvi ob izdaji GitHub ohrani eno mlajšo od 12 ur, zagon pa znova preizkusi staro osnovo. `scripts/release/rehome-open-prs.mjs` počaka teh 12 ur, njegov `--recheck` pa izpiše PRs katerega CI se je nazadnje izvajal na stari bazi. Pravilo je v `scripts/release/lib/test-merge.mjs`.
- **Urejanje naslova ali telesa** (`changes.title` ali `changes.body`, brez `changes.base`). Boti naredijo več na zahtevo za vleko: Mergify zapiše svoj povzetek čakalne vrste v svoje osnutke, CodeRabbit svoj povzetek, aplikacija Blacksmith pa svojo nogo. Takšen zagon ima lastno sočasno skupino (`-metadata-edit-<run_id>`), tako da ne more preklicati pravega zagona na isti glavi in vsako opravilo je preskočeno, vključno z `Merge integrity`. Tek zaključi `skipped`.

Dogodek `edited`, ki ne imenuje nobene spremembe, poganja vse.

Dve preverjanji, ki prebereta besedilo, se znova izvajata pri urejanju naslova ali telesa v majhnem lastnem delovnem toku, `pr-metadata-checks.yml` (preverite `PR metadata checks`): `check-ai-attribution.mjs` pri naslovu in telesu ter `check-pr-evidence.mjs` pri telesu. Preskoči osnutke in zaprte zahteve za vlečenje. Nobeno pravilo veje ali čakalna vrsta tega ne zahteva in ne spremeni razsodbe `Gate / CI`: zahteva za vleko, ki je tam rdeča zaradi svojega telesa, po urejanju še vedno potrebuje pritisk.

Preskočeno opravilo je poimenovano z njegovim neovrednotenim izrazom `name:`, tako da ima vsako opravilo, katerega preverjanje potrošnik prebere po imenu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`), ime izraza. Preskočeno opravilo izvajanja urejanja nato nikoli ne prevzame zahtevanega imena, preverjanje pravega izvajanja pa ostane najnovejše s tem imenom za pravila veje, Mergify in omni-queue. Preskočeno preverjanje z zahtevanim imenom bi se glasilo kot posredovano pravilom veje in kot neuspešno Mergify, ki je odstranil #18961 iz čakalne vrste na enem (2026-11-04). omni-queue ne dovoli, da zagon, ki je zaključil `skipped` nadomesti dejanske zagone na tej glavi ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Pogodbo pripnejo `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` in `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Zadržani dokazi v sprejemnem reduktorju

`scripts/quality/validate-release-acceptance.mjs` zmanjša predloženi načrt in njegove manifeste; ne dokazuje, da načrt zajema celoten cevovod za sprostitev. Njegova poročila izrecno določajo `releaseAcceptance: false`, tudi če je ta načrt `VERIFIED`. Delovni tok `release-acceptance.yml` še vedno uporablja senčne napeljave, ne pravih potrdil o gradnji, pakiranju, zagonu ali napredovanju.

CLI zahteva, da `--evidence-root` preveri zadržane dokaze. Datoteke so razrešene kot `<evidence-root>/<artifact_id>/<member>` in zgoščene kot SHA-256. Zapis PASS brez dokazov, manjkajoča ali spremenjena datoteka, nevarna pot ali simbolna povezava preprečuje preverjanje. Manjkajoče datoteke niso enakovredne praznim uspešnim dnevnikom. Obstoječa preverjanja SHA/run/attempt ostajajo neodvisna: ujemajoči se bajti ne morejo rešiti zastarelega računa. Celovitost datoteke ni dokaz pristnosti izvajanja ali promocije artefaktov.

### Inventar statičnega skeniranja

Popis vzdevkov npm z različicami in članstvo v statičnem skeniranju sta v živo v `config/quality/gate-manifest.json`. Zaženite `npm run check:gate-manifest`, da preverite imena skriptov in natančne ukaze glede na `package.json`; dodajanja, odstranjevanja in premikanje ukazov ne uspejo tako pri lokalnem kavlju kot pri opravilih spreminjanja klasifikacije v CI. Vzdevek ni opravilo delovnega toka, primerek matrike ali testni primer: ta števila ne smejo biti predstavljena kot zamenljiva.

Uporabite `npm run quality:scan -- --list` ali `npm run quality:scan:fast -- --list` da pregledate izbrane vzdevke, ne da bi jih izvršili. Izvajalec prikliče vstopno točko npm, tako da se njegov čas izvajanja (vključno Bun kjer je konfiguriran) ohrani. Manifest beleži vzdevke zunaj teh profilov kot ločeno klicane, ukazi za vzdrževanje pa so prepovedani v profilih pregledovanja samo za branje.

Ti profili pokrivajo samo statično skeniranje. Ne potrjujejo preskusov izdelkov, pokritosti, embalaže, zunanjih pregledov ali kandidatove popolne izdaje. Sprejem poteka dela uporablja povezana `config/quality/admission-policy.json` in `scripts/quality/admission-verdict.mjs`. Profili opazovalcev izdaje ostanejo ločeni; neodvisno pregledati svoje veljavne čeke in potrdila. Celotni statični ukazi opazovalca so deklarirani v `config/quality/release-green-static-profile.json`, vključno `audit:deps`, izbiro testa mutacije in preverjanja prevoda. Nalagalnik preveri ukaze npm glede na package.json in modelirane deklaracije CI/Quality ; zavrača odmik namesto izvajanja žetonov lupine kot argumentov. Zahtevan izhod SKIP/INCOMPLETE optičnega bralnika ne more vzpostaviti PASS. Profil beleži svoje zunanje izključitve in ne nadomešča gostujoče pokritosti, testnih matrik, paketov ali dokazov o uvedbi. Spodnji popis proze je referenca in ne dokaz, da so vrata dejansko tekla.

Skripti živijo pod `scripts/check/` (policy gates) in `scripts/quality/` (ratchet engine). Vir resnice CI je `.github/workflows/ci.yml`.

### Izdaja hitre poti PR (`quality.yml`)

`.github/workflows/quality.yml` dopolnjuje CI na main/release PRs, potiska v `main`, pošilja in spaja skupine. PRs uporablja hitra preverjanja s filtriranjem poti. Trajno onemogočena podvojena zgradba je bila odstranjena; pravi build/package/boot pregledi ostanejo v CI. Zbirka enot in vitest delujeta samo v CI (`Unit Tests (N/16)` in `Vitest`).

| delo                                             | Področje uporabe                                                                                                                       | Blokiranje              |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs in docs-all                                                                                               | ja                      |
| `Fast Quality Gates`                             | koda PRs; statična preverjanja brez izvajanja opravila ci.yml, zaskoki nove kode, zaskok TS7, pozabljeni sorodniški testi (svetovalno) | ja                      |
| `Impacted unit tests (TIA shadow)`               | koda PRs; enota testira vplive sprememb, kot dokaz za #8084 (zunaj `Gate / Quality`)                                                   | št                      |
| `Merge integrity (changelog + generated skills)` | Neosnutek PRs; dnevnik sprememb in ustvarjena sinhronizacija spretnosti                                                                | Da, vključno z vilicami |

#### Poročilo o testih pozabljenega brata in sestre

`npm run check:forgotten-sibling-tests` deluje kot svetovalni korak za `Fast Quality Gates` in ponovno uporabi razreševalnik uvoza za zemljevidom vpliva preskusa. Za vsak spremenjen produkcijski modul poroča o determinističnih verigah `changed module/symbol -> static consumer -> candidate sibling test`, ko test kandidata ni v razliki zahteve po vleku. Povzetek Markdown in rezultat JSON se ohranita kot artefakt delovnega toka `forgotten-sibling-tests` za kalibracijo pred kakršno koli uvedbo blokiranja.

Ponovni izvozi sodov in dinamični uvozi so samo diagnostika ločljivosti; nikoli ne ustvarijo blokirajoče ugotovitve. Pregledane izjeme so v živo v `config/quality/forgotten-sibling-allowlist.json`. Vsak vnos mora poimenovati test potrošnika in kandidata, navesti posebno utemeljitev in povezati težavo GitHub ali zahtevo za vlečenje. Napačno oblikovani vnosi se ne zaprejo. Izjeme ne morejo zavrniti izbrisanega kandidatnega testa ali razlike, ki dodaja `.skip`/`.todo`; oslabitev trditve in drugo maskiranje ostanejo v lasti neodvisno blokirajočih vrat `check:test-masking`.

### Delovno mesto: `lint`

Zažene se za spremembe kode v sprejetem PRs v `main` ali `release/**`. Bloki se združijo ob napaki.

| Skript (`npm run ...`)            | Potrjuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Blokiranje                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `check:node-runtime`              | Različica Node.js je znotraj podprtega obsega                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ja                                         |
| `check:cycles`                    | Krožni uvozi v celotnem `src/` + `open-sse/` (na osnovi AST, razrešen tsconfig `paths` ). Bare zapusti 1, kadar koli obstaja kakršen koli cikel (neuspešno zaprt od #15281) in navede SCCs. `check:cycles:ratchet` (kaj teče CI ) blokira, ko štetje preseže zgornjo mejo `metrics.cycles` v `quality-baseline.json` — trenutno 14, `direction: down`, tako da lahko le pade (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da (raglja)                                |
| `check:boundary`                  | spajanje `open-sse → src` : edinstveni uvozi med datotekami iz mehanizma v aplikacijo (`scripts/quality/measure-boundary.mjs`; robni seznam je zaostanek popravkov core/module-split v4). Golo svetovalno poročilo = (enako kot `quality:boundary`). `check:boundary:ratchet` (kar teče CI, tudi v zanki z ragljo z hitrimi vrati `quality.yml` ) blokira, ko štetje preseže zgornjo mejo `metrics.boundaryOpenSseToSrc` v `quality-baseline.json` — zasejano pri izmerjenih 771, `direction: down`; `--update` samo zniža; osnovno relativno na PRs (`--base-ref`, glej spodaj)                                                                                                                                                                                                                                                                                                                                                                       | Da (raglja)                                |
| `check:route-validation:t06`      | sheme Zod prisotne na vseh poteh (pravilnik stopnje 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ja                                         |
| `check:any-budget:t11`            | število `@ts-expect-error // any` ne presega proračuna (stopnja 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ja                                         |
| `check:provider-consistency`      | Vsak ponudnik v `providers.ts` ima ustrezen vnos v `providerRegistry.ts` (in obratno, znotraj seznama dovoljenih)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ja                                         |
| `check:model-lifecycle`           | Tri ročno vzdrževane usmerjevalne tabele ostajajo skladne s prijavljenim posnetkom življenjskega cikla (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne zabeleži nobenega odsluženega ID-ja, ki bi ga `REGISTRY` lahko usmerjal; vsak cilj `BUILT_IN_ALIASES` je prisoten v `REGISTRY` in ga ni na posnetku upokojenega ID-ja; vsaka upokojena id, ki je še vedno v `REGISTRY` je posredovana ali navedena v `allowedRetiredInCatalog`; in v tem posnetku noben izvor ali cilj `DEFAULT_DEGRADATION_MAP` ni videti umaknjen. To ne dokazuje, da model trenutno streže v živo navzgor. Offline — se primerja z `config/quality/model-lifecycle.json`, ročno osveženim z `npm run quality:refresh-model-lifecycle` (omrežje; ni povezano z CI). `allowedRetiredInCatalog` je zaskočna raglja: dodajte vnos samo s težavo sledenja.                                                                                                                        | ja                                         |
| `check:fetch-targets`             | Vsak `fetch("/api/...")` v `src/` na strani odjemalca se razreši v pravi `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ja                                         |
| `check:deps`                      | Vsi depi `npm install` -able v vsakem `package.json` v repoju so v `dependency-allowlist.json`; označeni novi odpeti ali pokvarjeni paketi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ja                                         |
| `audit:deps`                      | npm revizija vseh petih neodvisnih zaklepnih datotek (root, Electron, OpenCode vtičniki v1/v2 in ponudnik). Visoki in kritični nasveti blokirajo zahtevo po vleki, ki spremeni `package.json` ali `package-lock.json` teh korenin, in vsak zagon, ki ni PR (nočno Sprostitev-zeleno se odpre osnovno-rdeče); druge zahteve za vlečenje prejmejo opozorilo. Pregledane, poteče izjeme v `config/quality/dependency-audit-exceptions.json` (v skupni rabi z `check:vuln-ratchet`) lahko zajemajo navedene, nekritične nasvete paketa samo za razvijalce; glejte "Svetovalne izjeme glede odvisnosti" spodaj. Manjkajoče ali neuspele revizije so INCOMPLETE in blokirane. Zgoščene vrednosti in poročila zaklepanja na obseg se ohranijo.                                                                                                                                                                                                                | ja                                         |
| `check:lockfile`                  | Celovitost vsakega sledenega `package-lock.json` (root, Electron in paketi OpenCode ) register — https, zgoščene vrednosti celovitosti, naslovi, ki se ujemajo z imenom paketa, brez preglasitev gostitelja                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ja                                         |
| `check:licenses`                  | seznam dovoljenih licenc SPDX za proizvodne odvisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ja                                         |
| `check:tracked-artifacts`         | Brez gradbenih artefaktov/dodeljenih simbolnih povezav `node_modules` (teče tudi v husky vnaprejšnji potrditvi; predhodni pritisk je namenoma lahek — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ja                                         |
| `check:ai-attribution`            | Brez napovednika AI/bot `Co-Authored-By` ali noge generacije AI v PR commits, naslovu ali telesu — Hard Rule #16 (v zanki hitrih vrat `quality.yml` za PR→ `release/**` — prebere obremenitev dogodka, brez izklopa PRs — in korak samo za PR v `ci.yml` lint za PR→ `main`; tudi husky `commit-msg` hook; dovoljeni človeški soavtorji #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da (kadar je primerno)                     |
| `check:vitest-exclusions`         | Vsaka izključitev Vitest poimenuje težavo s sledenjem in se pojavi v `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ja                                         |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` v `src/`, `open-sse/`, `electron/`, `bin/`) ostanejo znotraj `cap`, testne datoteke (`*.test.ts(x)`) pa znotraj `testCap`; datoteke, zamrznjene v `file-size-baseline.json` (`frozen` / `testFrozen`), ne smejo preseči zabeležene velikosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ja                                         |
| `check:error-helper`              | Odgovori na napake v executors/handlers uporabljajo `buildErrorBody()` / `sanitizeErrorMessage()` (trdo pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | ja                                         |
| `check:migration-numbering`       | Imena datotek za selitev: stara serija `001`–`241` je zamrznjena, nove datoteke pa so `YYYYMMDDHHMMSS_<description>.sql`. Glede na osnovo PR zavrne odstranjeno selitev, preimenovano brez vnosa združljivosti in neurejeno ali urejeno, katere končna shema se ne premika. Zažene se tudi v husky pre-commit hook, ko commit pripravi datoteko pod `src/lib/db/migrations/` (samo imena, dvojniki in zamrznjene serije; primerjava z osnovo ostane v CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ja                                         |
| `check:public-creds`              | Brez dobesednih ključev OAuth `client_id`/`client_secret` ali Firebase Web zunaj `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ja                                         |
| `check:db-rules`                  | Brez surovega SQL zunaj modulov `src/lib/db/` ; brez barrel-imports iz `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ja                                         |
| `check:known-symbols`             | Izvajalci ponudnika, strategije usmerjanja in prevajalci, registrirani v njihovih odpremnih tabelah, se ujemajo z datotekami na disku — brez osirotelih ali neprijavljenih simbolov                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ja                                         |
| `check:route-guard-membership`    | Vsaka pot, ki ustvari podrejeni proces, je razvrščena po `isLocalOnlyPath()` (trda pravila #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ja                                         |
| `check:test-discovery`            | Vsako datoteko `*.test.ts` / `*.spec.ts` v repoju zbere vsaj en preskusni izvajalec (ratchet: seznam sirot v `test-discovery-baseline.json` se lahko samo skrči)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ja                                         |
| `check:test-tla-order`            | Nobena datoteka `node:test` pod `tests/unit` ne registrira testa, zadene `await` najvišje ravni, nato registrira več (#18045; ratchet: `test-tla-order-allowlist.json` se lahko samo skrči)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ja                                         |
| `check:agent-skills-sync`         | Ustvarjeni artefakti spretnosti agenta se ujemajo z izvornim katalogom (brez premikanja). Način sprostitve preveri vsako spretnost; funkcija PR (način `pr` ) preverja samo veščine, katerih ustvarjeno besedilo ureja — glejte [Ustvarjene datoteke in izpeljane osnovne črte](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da (kadar je primerno)                     |
| `check:provider-asset-provenance` | Ponudnik logos/assets nosi zabeležen vnos porekla                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ja                                         |
| `lint:json`                       | konfiguracijske datoteke JSON razčlenjujejo in izpolnjujejo pravila repo linta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ja                                         |
| `typecheck:core`                  | prevajanje TypeScript brez napak (samo svetovalna opozorila)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | ja                                         |
| `typecheck:noimplicit:core`       | Stroga `noImplicitAny` — usmerjenost v prihodnost; številna že obstoječa spletna mesta za klice še vedno potrebujejo opombe                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | **Svetovalni** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` obsega `src/app/(dashboard)/**` (#7033) — `typecheck:core`-jev kuriran seznam dovoljenih s 27 datotekami ne vključuje nobene nadzorne plošče TSX in `next build` je tudi nikoli ne preveri (`next.config.mjs` nastavi `ignoreBuildErrors: true`), zato so bile regresije osirotelega identifikatorja tam (#6625/#6909) nevidne za CI. Razlikuje glede na zamrznjeno osnovno linijo števila per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, isti vzorec zastarelega uveljavljanja kot `check:known-symbols`) — le napake NEW ki presegajo osnovno linijo števila, ne uspejo; ratchet navzdol z `--update`, ko je že obstoječa napaka odpravljena.                                                                                                                                                                                                                                                                       | ja                                         |
| `check:build-typecheck`           | Preverjanje vrste produkcije celotne aplikacije prek `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), površinskega seznama dovoljenih 27 datotek `typecheck:core` in vrat nadzorne plošče ne pokrivajo. Razlike proti `config/quality/build-typecheck-baseline.json`; novo ali povišano število na (datoteko, kodo) ne uspe, nižje število vas zahteva, da povečate. `--update` zavrne, medtem ko zagon vsebuje nov ali dvignjen par, razen če je predan `--force-regressions`, in zavrne novo utišano datoteko, razen če je predan `--force-nocheck`, tako da sta razširitev osnovne črte, da postane zelena, in odobritev trajne tišine dve ločeni namerni dejanji. Goli `--force` je zavrnjen. Prav tako skenira obseg gradnje za `@ts-nocheck` proti `config/quality/ts-nocheck-baseline.json`, ker datoteka, ki ga uporablja, ne poroča o nobeni diagnostiki in bi bila sicer nevidna za vsa vrata. | ja                                         |

#### Dva programa za preverjanje tipov odgovarjata različno

`typecheck:core` in `check:build-typecheck` prevajata različna programa pod različnimi možnostmi in ista datoteka je lahko v enem čista, v drugem pa polna napak.

`tsconfig.build.json` nastavi `"strict": false`, zato je `noImplicitAny` izklopljen. Osnovna konfiguracija sestavi izbran seznam dovoljenih 27 datotek s strožjimi možnostmi in sledi grafu uvoza vsakega vnosa, tako da so datoteke, ki se nikoli ne pojavijo v programu za gradnjo, tam še vedno preverjene.

Posledica je pomembna pri presoji, ali je datoteka vtipkana:** zero diagnostika pod `check:build-typecheck` ne pomeni nič** . Odstranjevanje `@ts-nocheck` iz 26 datotek je pokazalo, da jih je 23 čistih v programu za gradnjo; šestnajst od teh je pokazalo približno 120 implicitnih napak v strogem. Preverite oboje, preden datoteko označite za čisto.

### Delovno mesto: `quality-gate`

Zažene se po `lint` (bere poročilo ESLint opravila lint), vzporedno z enotami shard in `test-coverage`: ne čaka na pokritost. Bloki se združijo ob napaki.

| Skripta                      | Potrjuje                                                                                                                                                              | Blokiranje       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `quality:collect`            | Oddaja `quality-metrics.json` (ESLint warning/error šteje iz poročila opravila lint, pokritosti OpenAPI in i18n UI ; v tem opravilu ni poročila o pokritosti)         | Da (pred ragljo) |
| `quality:ratchet`            | Nobena metrika v `quality-baseline.json` razen `coverage.*` ni nazadovala (`--allow-missing --except coverage.`; ESLint opozorila ≤ izhodišče)                        | ja               |
| `check:duplication`          | Podvajanje kode (jscpd@4) ne presega osnovne vrednosti v `quality-baseline.json`                                                                                      | ja               |
| `check:complexity`           | Ciklopmatska kompleksnost na ravni datoteke ne presega zgornje meje (jedro ESLint `complexity` + `max-lines-per-function`)                                            | ja               |
| `check:cognitive-complexity` | Ratchet kognitivne kompleksnosti (`eslint-plugin-sonarjs`) — ločen prehod ESLint ; CI zažene oba združena kot en sam korak `check:complexity-ratchets`                | ja               |
| `check:dead-code`            | Neuporabljeni izvozi/datoteke Ratchet (knip) se ne zmanjšajo glede na osnovno vrednost                                                                                | ja               |
| `check:compression-budget`   | Kompresijska primerjalna vrednost proračuna — na mehanske vrednosti prihranka žetonov ne sme nazadovati                                                               | ja               |
| `check:type-coverage`        | Odstotno tipizirana raglja (`type-coverage`) ne nazaduje; v veliki meri vključuje `typecheck:noimplicit:core`                                                         | ja               |
| `check:codeql-ratchet`       | Odprto število opozoril CodeQL se ne zmanjša (bere prek `gh api`; graceful-skip brez žetona) Kadenca osveževanja — in ročni sprožilec: glejte "CodeQL ratchet" spodaj | ja               |
| `check:type-scale-ratchet`   | Lestvica vrste kompleta: velikosti pod 12 px in `font-bold` v `src/` se samo znižajo (`typeScaleSubFloorSizes`, `typeScaleFontBold`); tudi v kavlju pred potrditvijo  | ja               |

#### Zaskok pokritosti teče v `test-coverage`

Meritve `coverage.*` za `quality-baseline.json` niso ocenjene v `quality-gate`. Opravilo `test-coverage` ("Pokritost") jih presodi samo, takoj po koraku, ki zgradi združeno poročilo (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` hrani metrike, katerih ime se začne s predpono, `--except <prefix>` hrani vse druge metrike (`scripts/quality/lib/metric-filter.mjs`). Z `--only coverage.` zbiralnik prebere povzetek pokritosti in nič drugega: brez prehoda ESLint in brez artefakta vlaken, zato `test-coverage` ni odvisen od `lint`.
- Izvajanje v `test-coverage` je strogo: nima `--allow-missing`, zato metrika `coverage.*` izhodišča, ki je poročilo ne prenaša, ne uspe. Filter, ki ne izbere osnovne metrike (tiskarska napaka v predponi), zapusti 2 namesto prehoda z nič metriko.
- Vsaka metrika izhodišča je ocenjena z natančno enim od obeh opravil; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` prebere osnovno črto in `ci.yml` in ne uspe, ko se dve rezini prekrivata ali izpustita metriko.

Zakaj je prišlo do razdelitve: `quality-gate` je včasih čakala na `test-coverage` samo za branje povzetka pokritosti, kar je celotno opravilo postavilo na konec kritične poti CI, njegov `--allow-missing` pa je poročilo o odsotnosti pokritosti spremenil v preskočeno pokritost. Deterministične raglje zdaj izvajajo vse, kar se zgodi z drobci enote ali s pokritostjo. Regresija pokritosti ne uspe opravilu `test-coverage` (preverite »Pokritost«), ne več »Quality Ratchet«.

#### Pokritost enote: združeno na drobec

Vsak del `test-unit` zloži svojo neobdelano pokritost V8, `test-coverage` pa zloži 16 rezultatov v poročilo, ki odloča. Pri vsakem dogodku (povlečna zahteva, potiskanje, kandidat za vse čakalne vrste, `merge_group`, pošiljanje):

- vsak delček izvaja zbirko s surovo pokritostjo V8, jo zapečati (`prepare-v8-coverage.mjs pack`), zloži zapečateni artefakt v en delni agregat (`prepare-v8-coverage.mjs merge-shard`, s sprejemom, preverjanjem in zgibom, ki ga uporablja `prepare` ) in ga naloži kot `coverage-partial-<attempt>-<shard>`. Del vsebuje zapečateni neobdelani manifest, iz katerega je bil zložen (`pack-manifest.json`, bajt za bajtom). Zeleni drobec ne naloži ničesar drugega; rdeči drobec še vedno nalaga svoje neobdelane datoteke kot `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` izbere proizvajalca vsakega drobca z `select-v8-coverage.mjs <receipt> 16 partial` (najnovejši poskus razdelka, uspešen, z opravljenimi koraki pakiranja, spajanja in nalaganja: pravilo, ki so mu sledili neobdelani artefakti, v skladu z lastno politiko prejemanja `v8-shard-partial-provenance-v1`), prenese teh 16 delčkov glede na ID artefakta, jih zloži (`prepare-v8-coverage.mjs combine`) in upodablja poročilo c8 s pragovi in zaskočko pokritosti zgoraj.

Ne zapre se. `combine` ustavi opravilo, preden se c8 zažene, ko del manjka, je drugega poskusa, zagona ali kandidata, je bil spremenjen (njegov zapakirani ali neobdelani hash), je neobdelani artefakt pod imenom dela, ni tisti, ki ga je izbralo potrdilo, je bil združen pod drugim korenom za preverjanje kot drugi ali navaja neobdelane vnose, bajte ali vire kandidatov, ki niso zapečateni manifest, ki ga nosi. `prepare` in `merge-shard` zavračata delni del pod imenom surovega artefakta in vsak pričakovani drobec mora zagotoviti instrumentalno pokritost. Preverjanje zapečatenega manifesta je deklarativno: dokazuje, da se del in manifest, ki ga nosi, ujemata, ne pa, da je bil del zložen iz teh neobdelanih datotek, tako da del, ponarejen in ponovno zapečaten z ujemajočim se manifestom, velja, kot je bil prej ponarejen neobdelani artefakt. `tests/unit/build/v8-shard-partials.test.mjs` in `tests/unit/build/v8-partial-selection.test.mjs` pripneta zavrnitve; `tests/unit/build/ci-coverage-per-shard.test.mjs` pripne potek dela in izvaja njegove korake od konca do konca.

Izmerjeno na resničnih serijah (46251359087 in 46277472990): del tehta 25–29 MB medtem ko je neobdelani artefakt drobca tehtal 2,6–2,8 GB. Delec deluje 40–70 s dlje: `merge-shard` traja 55–90 s, neobdelano nalaganje, ki ga nadomesti, pa 15–26 s. Najpočasnejši drobec, izmerjen z združitvijo znotraj, je trajal 27,8 minute, približno 7 pod omejitvijo `test-unit` 35 (za vsak dogodek). Korak združevanja ima dve zgornji meji, tako da obešeno združevanje ne uspe korak in delček še vedno hrani neobdelane datoteke: ukaz se izvaja pod `timeout --kill-after=30s 300` znotraj lupine opravila, 6-minutni `timeout-minutes` koraka pa ostane kot zaščita posrednika izvajalca. Sama zgornja meja agenta se ni sprožila, ko je delček 3 kandidata b156 visel (opravilo 142010779551, preklicano ob omejitvi opravila 30 minut kasneje). Njegov kup je 2048 MB na izolat V8: glavna nit in do 4 niti za preverjanje ostanejo znotraj tekačevih 16 GB, kjer je vsaka 8192 MB dovoljevala 40 GB. Čas se vrne v `test-coverage`: ne prenese več neobdelanih artefaktov (126–259 s; 211 MB delnih namesto 21,8 GB), ne sprosti več najprej diska tekača (52–147 s; gostujoči tekalnik je imel pred tem korakom prostih 87 GB ) in ne izvaja več neobdelanega zgibanja, zaradi česar je Merge + report + gate trajal 711–764 s; `combine` je trajalo 26–29 s.

**Ena sprememba številk.** Zgib na drobec se ujema s polnim zgibom vsakega neobdelanega vnosa v številu izvajanj pri vsakem odmiku vsake funkcije (87.079 funkcij v primerjavi v tem zagonu, nobena z drugačnim številom) in tako naprej stavkov, vrstic in funkcij, ki so bile enake. Ne strinja se glede tega, kako so sosednji obsegi ugnezdeni: knjižnica spajanja združuje sosednje obsege enakega števila na vsakem koraku, tako da je gnezdenje odvisno od vrstnega reda, v katerem se vzorci srečajo, in c8 šteje eno vejo na obseg. Pri tem zagonu je zgib na drobec štel 1360 več pokritih vej in skupno 1359 več vej: 84,86 % je postalo 84,93 % (+ 0,07 točke). Gre za enkraten premik metode, ne za šum: preurejanje istih vnosov celotnega pregiba je premaknilo število vej za največ 5 od 10.838 na vzorcu 159 neobdelanih datotek. Ragla pokritosti se zaradi tega ne premakne: `coverage.branches` (osnovna linija 65,08, smer navzgor) ne uspe le pri padcu, `--require-tighten` pa je svetovalna, medtem ko je `_policy.requireTighten` `false` (faza hitrosti). Izhodiščna vrednost se ponovno izmeri z izdajo, nikoli s to spremembo.

**Kako se je odločilo za zamenjavo.** Do preklopa je združevanje na drobce potekalo v senci pri zahtevah za vlečenje, poleg celotnega pregiba, in `scripts/ci/compare-v8-coverage-shadow.mjs` je primerjal oba (artefakt `coverage-shadow-compare`, hranjen 14 dni). Njegov `acceptable` je prav tako zahteval, da vsote vej ostanejo znotraj izmerjenega hrupa naročila (0,05 % referenčnega), ki ga zgornja gnezditvena razlika presega s konstrukcijo, tako da je kriterij stikala `equivalent`: isti vhodi, skripti, funkcije in izvorni zemljevidi, enako število pri vsakem odmiku in izjave, vrstice in funkcije enake. Polni pregib (`prepare`, ki `select-v8-coverage.mjs` še vedno služi, ko ni imenovana nobena vrsta) in primerjava ostaneta za lokalno uporabo: prepognite iste zapečatene neobdelane artefakte v obe smeri in primerjajte.

**Znana meja.** Del ne nosi nobenih dokazov o preoblikovanju, zato `combine` ne more projicirati postavitve vira enega drobca na drugega: zavrača delce, združene pod različnimi koreni za preverjanje vnaprej (`partial-checkout-roots-differ`). Gostujoči tekači se odjavijo pod eno potjo, tako da se drobci tam nikoli ne razlikujejo. Spremenljivka repozitorija, ki pošilja testne drobce zahteve za vlečenje v reže, ki jih sami gostijo (izklopljeno od 28. 10. 2026), jih izvaja po različnih poteh: če je vklopljeno, opravilo pokritosti vsake take zahteve za vlečenje ne uspe s to zavrnitvijo, dokler delci ne prenesejo tega dokaza (`docs/ops/RUNNER_BOX.md`).

Znano je, da en primer spreminja število izvajanj: vzorec na ravni funkcije (brez podrobnosti o bloku), ki nosi štetje. V8 poroča o funkcijah brez podrobnosti bloka le, če se nikoli niso zagnale, in nobena s štetjem se ni pojavila v 171 tisoč dejanskih vzorcih funkcij; inkrementalno združevanje bi ohranilo štetje prvih dveh takih vzorcev, tako da bi bil rezultat odvisen od tega, kateri vzorci se srečajo prvi.

### Delovno mesto: `quality-extended`

Mešano opravilo brez `continue-on-error` na ravni opravila: korak, ki opravi `--ratchet` ne uspe opraviti opravila pri izmerjeni regresiji v primerjavi `quality-baseline.json`. Priporočljiva sta le `check:circular-deps` in korak namestitve optičnega bralnika ( `continue-on-error: true` na ravni koraka). Zunanji skenerji se namestijo prek `gh release download`; `check:secrets` samopreskoči (izhod 0), ko gitleaks ni, medtem ko se `check:vuln-ratchet`, `check:workflows` in `check:openapi-breaking` ne zaprejo, ko manjka njihova meritev.

| Skripta                  | Potrjuje                                                                                                                                                                                                                 | Blokiranje                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| `check:circular-deps`    | Brez krožnih odvisnosti (dpdm)                                                                                                                                                                                           | **Svetovalni**                                  |
| `check:bundle-size`      | Velikost svežnja ne presega zgornje meje; tudi nemerljiva velikost ne uspe                                                                                                                                               | **Blokiranje z --ratchet**                      |
| `check:secrets`          | Skrivno skeniranje (gitleaks) — preskoči, če binarno ni                                                                                                                                                                  | **Blokiranje z --ratchet**                      |
| `check:vuln-ratchet`     | Ranljivosti odvisnosti (osv-skener) se ne poslabšajo — `--ratchet` ne uspe kot INCOMPLETE (izhod 2), če ni izmerjeno                                                                                                     | **Blokiranje z --ratchet**                      |
| `check:workflows`        | Potek dela lint (actionlint + zizmor); missing/broken skenerji, neveljavna poročila ali manjkajoča osnovna linija zaskoka ne uspejo kot INCOMPLETE. Veljavne ugotovitve sledijo izbrani politiki strict/advisory/ratchet | Zahtevana izvedba; zizmor zaskočna blokada v CI |
| `check:openapi-breaking` | Javna pogodba API proti zavezam pripetih dogodkov (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); zahtevana meritev ne zapre                                                     | **Blokiranje z --ratchet**                      |

#### Pokritost tajnega skeniranja in zgodovina Git

`check:secrets` skenira omejeni seznam imenikov (`SECRET_SCAN_DIRS`) in v začasnem imeniku sledene datoteke v korenu skladišča. Seznam vključuje `tests/` in `docs/`. Začasni korenski imenik preprečuje `node_modules/` in vse druge imenike izven sprehoda, tako da vrata ostanejo znotraj časovnega proračuna opravila. Regresijski test ne uspe, ko je ena od teh lokacij izpuščena iz pregleda. Znane ponarejene vrednosti v preskusnih vpeljavah in primerih dokumentacije so v `.gitleaks.toml` posamezno navedene na seznamu dovoljenih, vsaka s svojim razlogom; nova vrednost še vedno šteje kot ugotovitev.

Celotna zgodovina Git je** ne** skenirano po urniku. Skeniranje delovnega drevesa CI pokriva vse zgoraj navedene sledene lokacije, skeniranje `--staged` pred objavo pa pokriva stopnjevane datoteke vsake objave, vendar nobeden ne zahteva zgodovinske pokritosti. Ponavljajoč se sprehod po zgodovini `gitleaks git` bi ponovno pregledal vsako zgodovinsko piko ob vsakem zagonu, potreboval bi lastno osnovo za testne napeljave, katerih poti so se spremenile, odkar so bile izdane, in neomejeno raste z rastjo zgodovine; ta tekoči strošek ni bil sprejet za ta vrata. Če v zgodovini sumite na uhajanje, zaženite `gitleaks git` lokalno za prizadeti obseg in obrnite poverilnico.

### Delovno mesto: `docs-sync-strict`

Zažene se za dokumente ali spremembe kode v sprejetem PRs v `main` ali `release/**`. Bloki se združijo ob napaki. Opravilo `docs-gates` v `quality.yml` izvaja tudi `check:docs-all` za te spremembe.

| Skripta                        | Potrjuje                                                                                                                                                       | Blokiranje                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-vrata, ki vodijo 6 spodnjih pod-vrat zaporedoma                                                                                                           | ja                         |
| ↳ `check:docs-sync`            | doslednost različic CHANGELOG in OpenAPI, stroga zrcaljenja `llm.txt`, ko PR ureja koren, in popolna zrcalna preverjanja v načinu izdaje                       | ja                         |
| ↳ `check:docs-counts`          | Štetje v prozi (štetje ponudnikov, število selitev itd.). Dva načina: `pr` na funkciji PRs, `release` drugje — glejte "Izpeljane vrednosti" spodaj             | ja                         |
| ↳ `check:env-doc-sync`         | Vsaka env var v `.env.example` je dokumentirana v tabeli dokumentov in obratno                                                                                 | ja                         |
| ↳ `check:deprecated-versions`  | Označuje različice, izrecno pripisane OmniRoute (3.6.x in starejše). Ignorira datume.                                                                          | Samo z `--strict`          |
| ↳ `check:doc-links`            | Notranje označevalne povezave v dokumentih razrešijo prave datoteke (obrazec `[text]`/`(path)` )                                                               | ja                         |
| ↳ `check:fabricated-docs`      | Poti, env vars, ukazi CLI, imena kavljev in poti datotek, navedene v dokumentih, obstajajo v kodni bazi. Trda vrata prek `--strict`; mehka napaka brez oznake. | Da (prek `--strict` v CI)  |
| `check:cli-i18n`               | CLI ključi `t()` obstajajo v `bin/cli/locales/en.json` (oba načina); Pariteta pt-BR / zh-CN / zh-TW z `en.json` samo v načinu sproščanja                       | ja                         |
| `check:openapi-coverage`       | specifikacija OpenAPI pokriva vsaj del resničnih poti                                                                                                          | ja                         |
| `check:openapi-security-tiers` | Opombe varnostnih stopenj v `openapi.yaml` so skladne s klasifikacijami `routeGuard.ts`                                                                        | **Blokiranje (enosmerno)** |
| `check:openapi-routes`         | Vsaka pot v `openapi.yaml` se razreši v pravi `route.ts` (proti halucinaciji)                                                                                  | ja                         |
| `check:docs-symbols`           | Vsaka referenca `/api/...` v `docs/**/*.md` se razreši v pravi `route.ts` (proti halucinaciji)                                                                 | ja                         |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — advisory on PRs (mirrors are refreshed by the translation wave), strict on push and nightly                     | **Svetovalni** na PRs      |

#### Zrcalna ogledala prevodov so izpeljane datoteke (način PR proti načinu izdaje)

Prevajalski val (`docs/i18n-*` / `chore/i18n-*`, vključno z načrtovanim `i18n-mirror-refresh.yml`) in osvežitev izdaje prepišeta prevedena zrcala in `.i18n-state.json`. Funkcija PRs, ki spremeni koren `llm.txt` izda tudi svoje mehanske kopije. Zrcalna vrata razrešijo svoj način prek `scripts/check/lib/gateMode.mjs` v tem vrstnem redu, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, nato dogodek dejanj. Lokalno izvaja privzeto `release`.

- `check:docs-sync` izvaja vsako preverjanje v načinu izdaje. način PR preverja različice package.json/OpenAPI, korenske naslove CHANGELOG in nadomeščene dokumente. Glavna veja, ki je v `config/quality/derived-paths/*.json` deklarirana kot pisec prevodov, izvaja oba zrcalna preverjanja strogo. PR, ki ureja `llm.txt` ali njegove kopije, izvaja strogo preverjanje `llm.txt`, PR, ki ureja prevedena zrcalna ogledala CHANGELOG izvaja strogo preverjanje CHANGELOG. Obe opravili dokumentov uporabljata prvega nadrejenega elementa združitve Actions PR kot osnovo razlike. Ko PR spremeni koren `llm.txt`, zaženite `node scripts/i18n/sync-llm-mirrors.mjs` in potrdite njegov izhod s korensko spremembo. Za druge PRs preverjanje skladnosti dopušča podedovano premikanje `llm.txt`, ko obstaja vsako zrcalo, ohrani svoje ločilo `---` in nosi korensko telo ali telo, ki si ga deli večina zrcal.
- `check:pr-derived-paths` dovoljuje te mehanske kopije skupaj s korensko spremembo `llm.txt`, ko se odobrene kopije ujemajo z izhodom kopirnega stroja iz osnovnih različic, vključno z njihovimi glavami področnih nastavitev. Drugi prevodi sledijo obstoječim pravilom izpeljane družine.
- Kavelj pred potrditvijo zažene `check-docs-sync.mjs --mode=pr` ker je navaden lokalni zagon privzeto nastavljen na način sprostitve, kjer bi zastarelo zrcalo, podedovano iz osnove, blokiralo vsako naslednjo potrditev, dokler se ne zažene prevodni val. Enako pravilo velja za katera koli vrata, ki se zavedajo načina, ki jih zažene kavelj Husky, pri čemer kavelj preide `--mode=pr` in teče v načinu sprostitve, ki zagotavljajo strogo razsodbo.
- Preizkusi enot z zrcalno vsebino (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) Način izdaje — uveljavlja vse področne nastavitve. Način PR uveljavlja samo zrcala, ki so aktualna z angleškim virom v skladu z `.i18n-state.json` (zgoščevanje celotne datoteke ali posneto zgoščevanje odseka odseka, ki ga preizkusi), in z razlogom preskoči zastarele. Preverjanja izvora `target_hash` se izvajajo za vsako področno nastavitev v obeh načinih. Svežina je na `##` plus presledek, enota `run-translation.mjs` zgoščena; dolg razdelek (inventar vrat te datoteke je približno polovica tega) pomeni, da kakršno koli urejanje v njem pusti ta zrcala zastarela, njihove trditve v načinu PR pa preskočijo do naslednjega vala. Sidro, ki ga angleški vir ne vsebuje več, se vrne k primerjavi celotne datoteke.
- `i18n translation drift` — svetovanje o PRs, strogo glede push, nightly in the release cut, tako da starega ogledala ni mogoče poslati v izdaji.

`scripts/i18n/sync-llm-mirrors.mjs` (izvožen tudi kot `syncLlmMirrors()`, z `--dry-run`) prepiše zrcala `llm.txt` v PR, ki spremeni njihov izvor. Osvežitev izdaje, prevodni val in načrtovani `i18n-mirror-refresh.yml` ga prav tako izvajajo. Načrtovana osvežitev zazna podedovano premikanje s suhim zagonom in sinhronizira kopije pred `check:docs-all`.

Ustvarjenih je dvanajst README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenerira vse). Vsak ima preizkus enote za primerjavo bajtov (`tests/unit/docs/readme-*-svg.test.ts`, opravilo `test-unit`), ki ne uspe, ko je odobrena datoteka zastarela v načinu izdaje; v PR `check:generated-artifacts` presoja SVG PR ureja in odmik osnove je prepuščen osvežitvi izdaje (glejte [Ustvarjene datoteke in izpeljane osnovne črte](#generated-files-and-derived-baselines-written-at-release) ) — in `check:docs-counts` bereta kanonična števila iz svojih vozlišč `<text>` — zato korak orisa ohranja vsak orisan niz v datoteki kot neviden `<text>`. Preverjanje kanoničnih števil SVG prebere datoteke, navedene v `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` in `tier-flow-light.svg`; trditve o brezplačnem za vedno, vnosu v katalog, ponavljajočem se zbiranju in faktorjih točkovanja se glasijo tudi `promise-pillars.svg`, `free-tier-budget.svg` in `strategies-grid.svg`. Štetje, ki ga pripravijo ti generatorji (skupni znesek ponudnika, orodja MCP, strategije usmerjanja, ponudniki brezplačni za vedno, …) izhaja iz posnetka dejstev `docs/reference/derived-facts.json` do `scripts/docs/readmeFacts.mjs`, ne iz literalov, tako da regeneracija diagrama na kateri koli veji reproducira odobreno datoteko. `free-tier-budget.svg` črpa svoje vrstice iz istega posnetka (`code.freeTierBudget`, kataloški povzetek dejstev, ki ga zabeleži sonda), tako da sprememba `FREE_MODEL_BUDGETS` doseže kartico pri naslednji osvežitvi, namesto da CI obarva rdeče.

### Izpeljane vrednosti: načina vrat `pr` in `release`

Funkcija PR nikoli ne zapiše vrednosti, ki je odvisna od stanja njene baze: ponudnik, migracija, orodje MCP in število strategij, številke README SVG, posnetek dejstev. En korak znova izračuna vse, `npm run release:refresh-derived`, ki ga izvaja izdaja in nočno izpeljano osveževanje PR. torej** med izdajami je osnova zasnovana za kodo v živo** , in vrata ali test, ki je primerjal drevo s kodo v živo, bi bil rdeč na vsakem PR potem ko bi brat ali sestra dodal ponudnika. Vrata, ki presojajo izpeljane vrednosti, torej delujejo v enem od dveh načinov, razrešenih z `scripts/check/lib/gateMode.mjs` (zmaga prve tekme):

1. `--mode=pr|release` v ukazni vrstici;
2. spremenljivka okolja `OMNIROUTE_GATE_MODE` (`pr` ali `release`);
3. samodejno, iz dogodka dejanj GitHub : `pull_request`, katerega glava ni `release/v*`, `merge_group` ali potisni na `omni-queue/**` → `pr`; vse ostalo (push, urnik, odpošiljanje, izdaja PR `release/v* → main`, kateri koli lokalni zagon) → `release`.

Kaj `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ne uspe v vsakem načinu:

| Način     | ne uspe                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Potrebuje živa dejstva |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `release` | Vsako preverjanje, stroga enakost glede na dejstva, zbrana iz drevesa (vedenje, ki so ga vrata vedno imela): zastarelo število, različica, nadstropje pokritosti ali številka SVG je odmik STRICT                                                                                                                                                                                                                                                                 | ja                     |
| `pr`      | Samo tisto, kar je sprememba naredila, se je razlikovalo glede na bazo PR z istimi ekstraktorji zahtevkov: (1) upravljana vrednost, ki ni obstajala v bazi za to preverjanje in datoteko ("PR je uredil upravljano številko — obnovi vrstico v osnovno besedilo"); (2) zahtevana trditev je osnova odnesla in glava izgubljena. Invariante vsebine, ki ne potrebujejo dejstev, delujejo kot v načinu izdaje; preverjanja samo za izdajo so navedena in preskočena | št                     |

Datoteke z navodili agenta prenašajo** št** sploh izpeljano število: `AGENTS.md`, `llm.txt` (in njegove kopije `docs/i18n/*/llm.txt` ), razcep bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` in vsak `skills/*/SKILL.md` kaže na vir (na primer `ROUTING_STRATEGY_VALUES` v `src/shared/constants/routingStrategies.ts`) in namesto tega na `npm run facts`. Invariant »Brez izvedenih štetij (datoteka z navodili agenta …)« ne uspe štetja tam (ponudniki, selitve, orodja in obsegi MCP, strategije usmerjanja, faktorji točkovanja, paketi načinov) v obeh načinih, tako da osvežitvi izdaje nikoli ni treba znova napisati datoteke z navodili.

V načinu `pr` lahko pisalne veje urejajo upravljane vrednosti: `chore/derived-*` (nočno osveževanje PR), `release/v*` in prevodna valova `docs/i18n-*` in `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Paketi čakalnih vrst (`merge_group`, Mergify osnutki, `omni-queue/**`) niso ponovno ocenjeni: seštejejo PRs že ocenjena vrata enega za drugim.

Izhodne kode: `0` čisto · `1` STRICT drift (ali mehki drift z `--strict`) ali kršitev upravljane vrednosti · `2` infrastruktura — dejstev kode ni bilo mogoče zbrati (sonda tsx ni uspela ali je potekla časovna omejitev; časovna omejitev je `OMNIROUTE_FACTS_TIMEOUT_MS`, privzeto 600000 ms) ali v CI baze diff PR ni bilo mogoče razrešiti. Izhod 2 ni nikoli razhajanje v dokumentaciji: znova zaženite opravilo ali popravite okolje.

Kje se izvaja vsak način:

| kje                                                                                                         | Način                                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcija PR — `ci.yml` opravilo `docs-sync-strict`, korak `quality.yml` "Natančnost dokumentov"             | `pr` (avtomatski); opravilo posreduje bazi kot `BASE_SHA` in se odjavi z `fetch-depth: 2`                                                                                                                            |
| `merge_group`, `omni-queue/**` kandidati, celoten seznam vrat za združitveni vlak                           | `pr`                                                                                                                                                                                                                 |
| Sprostitev PR (`release/v* → main`), potiski, načrtovani in ročni zagoni                                    | `release`                                                                                                                                                                                                            |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                | predmeti HARD se izvajajo z `OMNIROUTE_GATE_MODE=pr` ("se je baza zlomila?"); postavka DRIFT `derived-refresh` zažene `npm run release:refresh-derived -- --check` (strog pogled, nikoli ne odpre osnovnega rdečega) |
| Izdaja (`/generate-release` fazi 0a in 1; ožičenje spretnosti je ločena sprememba, ki jo odobri lastnik)    | `npm run release:refresh-derived` zapiše izpeljane datoteke; lastna preverjanja PR izdaje se nato izvajajo v načinu `release`                                                                                        |
| `nightly-derived-refresh.yml` (dnevno, najvišji `release/vX.Y.Z`, preskočeno pod sprostitvijo-zamrznitvijo) | `npm run release:refresh-derived -- --profile=nightly`; na diff ohranja ONE PR odprto iz `chore/derived-refresh`; se nikoli ne združi                                                                                |

Ukazi za njim:

- `npm run facts` natisne vsako izpeljano število kot JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` natisne eno vrednost, `--snapshot` prebere odobreni posnetek namesto živega drevesa. Izhod 2, ko dejstev ni mogoče zbrati.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) znova izračuna izpeljane datoteke v enem prehodu v tem vrstnem redu (id-ji korakov za `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (posnetek), `docker-pulls`, `numbers` (načrt prepisovanja vrat za štetje, uporabljen v dokumentih, nato prenesen v njihova ogledala `docs/i18n/` ), `readme-diagrams`, `skills` (generiran `SKILL.md`), `e2e-timings` (preskočeno do drevesa pošilja `syncE2eTimings`), `ui-keys` (izbriše ključe `en.json` opuščene in z `--rewritten-since=<ref>` — privzeto `origin/main` — ponovno postavi v čakalne vrste angleške vrednosti, prepisane od zadnje izdaje; vrednosti so prevedene v istem zagonu z zaledjem, konfiguriranim v okolju ali v `.env` (`OMNIROUTE_TRANSLATION_*`, berejo se samo ti ključi) ali z motorjem Google. Brez ozadja nikoli ne zapiše označevalcev `__MISSING__` : profil izdaje ne uspe, nočno preskoči tipke, `--allow-untranslated` pa jih namerno zapiše), `llm-mirrors` in `verify-generated` (po pisanju morata `check:generated-artifacts` in `check:agent-skills-sync` v načinu sprostitve prestati; preskočeno v `--check` in ko ga `--only` izpusti; napaka je izhod 2). Korak `changelog` je privolitev (`--with-changelog`, samo profil izdaje). `--profile=nightly` se nikoli ne dotakne zahtevka za različico. Z `-- --check` ne zapiše ničesar in zapusti 1, ko bi se katera koli datoteka spremenila ali je treba upravljano vrednost ročno urediti (navede oboje); izhod 2 ob okvari infrastrukture. `--json` natisne rezultat kot JSON. Korak `docker-pulls` sešteje število potegov `diegosouzapw/omniroute` in `cheaperinference/omniroute` na Docker Hub in zapiše oblikovano značko v `docs/badges/docker-pulls.json`. Korak je v `--check` preskočen in osveževanje se nadaljuje z nedotaknjeno obstoječo datoteko značke, če zahteva Docker Hub ne uspe.
- `docs/reference/derived-facts.json` je posnetek dejstev, uporabljenih pri zadnji osvežitvi. Samo osvežitev ga napiše. Generatorji README SVG ga preberejo, testi enote PR-time pa primerjajo predane dokumente in ustvarjene datoteke z njim — nikoli s kodo v živo. Edina primerjava paketa v živo je "osvežitev izdaje zapre cikel" v `tests/unit/check-docs-counts-sync.test.ts`: z živimi dejstvi načrt prepisa osveževanja, uporabljen v pomnilniku, ne pušča premika STRICT, o katerem ne poroča, in ponovno načrtovanje ne spremeni ničesar.

Za lokalno reprodukcijo (lokalni zagon je privzeto nastavljen na `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Without a resolvable base (no `BASE_SHA`/`BASE_REF`, no local `origin/release/v<version>`) a local `pr` run prints a warning and skips the diff instead of failing.

### Delovno mesto: `i18n-ui-coverage`

| Skripta                              | Potrjuje                                                                                                                                                                                           | Blokiranje                 |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (v vrstici) | pokritost ključa UI i18n je ≥ 65%                                                                                                                                                                  | Da (oba načina)            |
| `check:ui-icu`                       | Vsako sporočilo vsakega kataloga UI se prevede z `IntlMessageFormat`                                                                                                                               | Da (oba načina)            |
| `check-ui-value-drift` (v vrstici)   | Prepisana angleščina** vrednost** za seboj ne pušča zastarelega prevoda                                                                                                                            | Da (samo način sprostitve) |
| `check-new-key-coverage` (v vrstici) | A** novo** Angleški ključ je preveden v vsak jezik — oznaka `__MISSING__:` pa je zavrnjena                                                                                                         | Da (samo način sprostitve) |
| `check-key-completeness` (v vrstici) | Vsak katalog UI (in z `--catalog=cli` vsak katalog CLI ) nosi natanko nabor ključev svojega `en.json`; v načinu `pr` je vsak katalog, ki ga je PR spremenil proti samemu sebi na bazi spajanja     | Da (oba načina)            |
| `check-translation-ratio`            | Razmerje dejanskega prevoda na jezik (identično z angleščino / nadomestni znak / manjkajoči listi zunaj seznama dovoljenih) ne sme preseči `config/quality/i18n-translation-baseline.json` + slack | Da (samo način sprostitve) |

Potrebuje `fetch-depth: 0` — vrata za premik vrednosti diff `en.json` glede na osnovo spajanja.

**Dva načina (od 13.11.2026).** Funkcija PR doda ali prepiše ključe v `en.json` (in `bin/cli/locales/en.json`) in se ne dotika nobene druge področne nastavitve; `check:pr-derived-paths` (opravilo `pr-test-policy`, družina `config/quality/derived-paths/translation.json`) ne deluje z funkcijo PR ki jo. Druge področne nastavitve se dokončajo enkrat na izdajo z `release:refresh-derived`, ki pokliče `syncUiKeys()` v `scripts/i18n/sync-ui-keys.mjs` (dodaj manjkajoče ključe, odstrani izpuščene, označi prevode prepisane angleščine z `rewrittenSinceRef`, prevedi), ali s prevodnim valom. Vrata preberejo način iz `scripts/check/lib/gateMode.mjs`: v načinu `pr` (funkcija PRs, `merge_group`, `omni-queue/**`) vrata načina za sprostitev zgoraj natisnejo `SKIP reason=pr-mode` in zapustijo 0; v načinu `release` (izdaja PR, potiska v `main`, `workflow_dispatch`, lokalno teče) so strogi kot prej, pri izdaji PR pa tisti, ki poznajo diff, dobijo `BASE_REF=origin/main`, tako da presodijo vsak ključ, ki ga je cikel dodal ali prepisal. Lokalno predoglejte razsodbo o funkcijah PR z `--mode=pr`.

PR, ki še vedno spreminja področne kataloge v načinu `pr` (val prevoda, osvežitev izdaje, popravek samo za prevod), ni preskočen: `check-key-completeness` presodi vsak katalog, ki ga je spremenil, glede na isti katalog na bazi združevanja (`scripts/i18n/lib/touched-catalogs.mjs`) in ne uspe na ključu, ki ga je katalog izgubil, ključu `en.json` manjka, pravemu prevodu, spremenjenem v oznako `__MISSING__:` ali v angleško besedilo, ali vrednosti, ki ne interpolira več placeholders/tags angleškega niza se PR ni dotaknil. Nov katalog v PR mora vsebovati celoten nabor ključev `en.json`. To pokriva, za kataloge, ki se jih dotakne PR, kaj bi videli razmerje in paritetna vrata CLI.

Preizkusi enote paritete lokalizacije (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) sledijo istim načinom prek `tests/_helpers/localeParityMode.ts`: v načinu `pr` preskočijo trditve o pariteti ključa in pustijo izdaji osvežiti pariteto nadomestnega mesta ključev, katerih angleščina se je spremenila od združitvene baze (vsak ključ, ko ga plitko preverjanje opravila preizkusa enote ne more prebrati). Ta pomočnik je** samo** pogojni preskok sankcioniranega načina: `check:test-masking` šteje `.skip(` in `{ skip: true }`, ne pa tudi izračunanega `{ skip: "<reason>" }` ki ga vrne, zato `tests/unit/locale-parity-mode.test.ts` pripne seznam testov, ki jih je dovoljeno uporabljati — dodajanje enega je pregledano urejanje tega seznama.

#### `check-ui-value-drift` — stale-translation gate

Ujame eno i18n regresijo, ki je druga vrata strukturno ne vidijo: angleška vrednost je prepisana in prevodi, izpeljani iz _prejšnje_ angleščine, ostanejo zadaj, tako da neangleški uporabniki še naprej berejo samozavestno ubesedeno, zdaj pa napačno kopijo.

To je res poslano. `oauthModal.googleOAuthWarning` je bil prepisan, ko je pristal pomočnik za prijavo Antigravity (#5203);** 39 od 43 krajev** ohranjeno besedilo, ki operaterjem sporoča, naj "kopirajo celoten URL in ga prilepijo spodaj" — tok, ki se ne more dokončati za tega ponudnika. Do #8463 je ostalo neopaženo, ker:

- `sync-ui-keys` zapolni samo ključe, ki so** odsoten** , nikoli takih, ki so** zastarel** ;
- `check-ui-keys-coverage` šteje _prisotnost_ ključa, zato zastarel prevod šteje kot pokrit;
- `check-translation-drift` sledi dokumentaciji `docs/i18n/<locale>/**.md` zrcala — nikoli ne bere `src/i18n/messages/*.json`. Deluje v opravilu `docs-sync-strict`: svetovalno na PRs, strogo na potiskanje in nočno; prevodni val osveži ogledala, ne funkcija PR.

**Zaveda se razlik, ni podprt z osnovno linijo.** Primerja `en.json` na bazi spajanja z delovnim drevesom; za vsak ključ, katerega angleška vrednost se je spremenila, so vse področne nastavitve, ki še vedno vsebujejo nedotaknjen prevod, zastarele. To namerno** zamrzne že obstoječi dolg** — a diff ne more razkriti, iz katere stare angleščine je prišel dolgoletni prevod, zato vrata presojajo le, česa se trenutna sprememba dotakne. Alternativa (osnovna vrednost razpršitve na ključ) bi stala ~ 600 KB generirano datoteko, 3 × največjo obstoječo osnovno linijo, ki se vrti na vsakem i18n PR.

Dva načina za zadovoljitev:

1. posodobiti prizadete prevode ali
2. nastavite jih na `__MISSING__:<new english>` — izvajalno okolje nato postreže popravljeno angleščino (`src/i18n/request.ts::deepMergeFallback`, #7258) in ključne čakalne vrste za prevod.

Če je niz** pomen** spremenjeno, raje** preimenovanje ključa** : nov ključ ne more podedovati zastarelega prevoda. To je uporabljen vzorec #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izhodi 0 z `SKIP reason=base-unresolved`, ko osnovnega kataloga ni mogoče prebrati (plitek klon brez osnovne ref), zrcaljenje `check-openapi-breaking`. Samo način sprostitve: funkcija PR prepiše angleščino in se tam ustavi; osvežitev izdaje označuje prevode, ki jih je pustila za sabo (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isto `findStaleTranslations`).

### Delovno mesto: `i18n`

Popolna validacijska matrika i18n (eno opravilo na jezik). Celotno delo je svetovalno.

| Skripta                         | Potrjuje                   | Blokiranje                                                 |
| ------------------------------- | -------------------------- | ---------------------------------------------------------- |
| `validate_translation.py quick` | Popolnost prevoda na jezik | **Svetovalni** (`continue-on-error: true` na celotno delo) |

### Delovno mesto: `pr-test-policy`

Deluje samo na zahtevo za vleko.

| Skripta                | Potrjuje                                                                                                                                  | Blokiranje |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs, ki spreminja produkcijsko kodo v `src/`, `open-sse/`, `electron/` ali `bin/` mora vključevati ali posodobiti teste (trdo pravilo #8) | ja         |
| `check:test-masking`   | Spremenjene testne datoteke ne zmanjšajo števila neto trditev ali dodajo tavtologij `assert.ok(true)`                                     | ja         |
| `check:pr-evidence`    | telo PR navaja dokaze test/VPS za spremembo (mehanizira Hard Rule #18 z greppingom PR prose — fragile, glejte Backlog)                    | ja         |

### Delovno mesto: `test-vitest`

Teče po `build`. Bloki se združijo ob napaki.

| Apartma          | Potrjuje                                               | Blokiranje                                                                                                    |
| ---------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | strežnik MCP, autoCombo, predpomnilnik — vitest runner | ja                                                                                                            |
| `test:vitest:ui` | testi komponent UI — vitest runner                     | **Blokiranje** — že obstoječe okvare so v `vitest.config.ts` izrecno izključene; novi neuspehi propadejo delo |

### Delovno mesto: `test-doc-pinned`

Zažene se na podlagi zahteve po vleki brez kode, ki spremeni dokumente ali kataloge sporočil (`code != 'true'` in `docs == 'true'` ali `i18n == 'true'`). Bloki se združijo ob napaki (pogoj za sprejem `pr-without-code`, ki odraža `if` opravila).

Takšen PR preskoči opravila enote, Vitest in integracije, vendar nekateri testi preberejo dokument ali katalog kot datoteko (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 2026-11-28 so delovali samo v paketu za vse čakalne vrste, kjer je PR dokumentov, ki je pokvaril enega, obarval celoten paket rdeče.

| Skripta                                       | Ali                                                                                                                               |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navede sledene preskusne datoteke, ki poimenujejo spremenjen dokument ali katalog ali imenik, ki ga vsebuje                       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Zažene ta seznam z ukazi `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` in `test:vitest:ui`, branje iz `package.json` |

Spremenjene datoteke se preberejo iz potrditve spajanja zahteve za vleko, prvi nadrejeni proti spajanju (`git diff --name-only --no-renames HEAD^1 HEAD`): tisto, kar PR spremeni na vrhu osnovne konice, z obema potoma preimenovanja. Opravilo ne poimenuje nobenega dogodka SHA in ne pridobi ničesar ter ne uspe, če preverjanje ni spajanje dveh nadrejenih.

Preizkus poimenuje datoteko z literalom poti, z uvozom (relativnim ali prek vzdevkov `@/` in `@omniroute/open-sse/` ) ali s predlogo z interpolacijo, katere statični imenik šteje (`docs/i18n/${locale}/...` imena `docs/i18n`). Sledi ena raven pomočnikov: nepreizkusni modul pod `tests/` ali `scripts/`, ki poimenuje spremenjeno datoteko, pripne vsak preizkus, ki jo uvozi, ali poimenuje njeno pot. Izbira je napačna na strani izvajanja testa. Datoteka, ki je ne zbira nobena zbirka tega opravila (specifikacija e2e, preizkus podpaketa), je navedena v povzetku opravila in se ne izvaja.

Prazen izbor konča opravilo pred kakršno koli namestitvijo. S kodo v diffu opravilo preskoči: enota, Vitest in integracijska opravila izvajajo vsak preizkus.

Česa izbor še vedno ne more videti in se zato še vedno izvaja samo v paketu:

- dokument, dosežen prek dveh ali več pomožnih modulov (pomočnik pomočnika);
- dokument, ki ga prebere skript, ki ga ustvari test, ne da bi poimenoval pot skripta kot literal, ali modul pod `src/` ali `open-sse/`, ki ga uvozi test.

### Nočni delovni tokovi (načrtovani, svetovalni)

Te delujejo po urniku cron (in `workflow_dispatch`), nikoli po PRs. Vsi so svetovalni.

| Potek dela             | Potrjuje                                                                                                                                                    | Blokiranje     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | testi lastnosti hitrega preverjanja z naključnim začetnim številom +                                                                                        | **Svetovalni** |
| `nightly-resilience`   | heap-growth gate, kaos fault-injection, k6 load/soak                                                                                                        | **Svetovalni** |
| `nightly-llm-security` | promptfoo injection guard (blok način) + garak sonde (preskočeno brez skrivnosti ponudnika)                                                                 | **Svetovalni** |
| `nightly-schemathesis` | OpenAPI pogodba fuzzing (shemateza) proti OmniRoute v živo z uporabo `docs/openapi.yaml` — površin kršitve specifikacij / neobravnavanih 500 s (faza 8 B.4) | **Svetovalni** |
| `nightly-mutation`     | Strykerjev rezultat mutacijskega testiranja nad hitrim pasom enote — preživeli mutanti na površini šibki trdi                                               | **Svetovalni** |
| `nightly-compat`       | Matrika združljivosti motorja vozlišča v podprtih obsegih `engines.node`                                                                                    | **Svetovalni** |

Release-Green (`nightly-release-green.yml`) izvaja tudi `check:fresh-install-natives` v svojih načrtovanih pregledih, nikoli na potiskanje. Razrešuje naše deklarirane odvisnosti tako, kot to počne `npm install -g omniroute`, brez naše datoteke zaklepanja ali `overrides` in ne prenese nobenega paketa. Izvorni paket, ki se razreši na več različic, je HARD. Naveden je samo izvorni paket, novejši od `package-lock.json`. Ko se npm ne razreši, je element sporočen kot DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` ohranja `ci.yml`, `preview-artifact.yml`, Release-Green in `preflight-build.sh` na paketu, ki ga pošilja `npm-publish.yml` : enake skripte, ki spremenijo njegovo vsebino, v istem vrstnem redu in enake možnosti zagona. `check:pack-boot` ustvari ukaze CLI za svoj paket in nato obnovi odobrene datoteke.

Osnovne črte zmogljivosti (kopiča, TTFB, čas gradnje) se zabeležijo, ne preklopijo: glejte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

`check:boundary:ratchet` uporablja isto pravilo za svojo posamezno številko (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pri dogodkih PR hitra vrata `quality.yml` in opravilo `ci.yml` lint prenesejo PR base SHA, osnovna potrditev se meri iz izvoza `git archive`, PR pa ne uspe samo, ko njegovo število robov `open-sse → src` preseže večje od `metrics.boundaryOpenSseToSrc` in števila na osnovi. Premik baze nad zgornjo mejo se poroča (`base drift herdado`) , vendar nikoli ne pordeči nedolžnega PR; push → main ohranja absolutno zgornjo mejo, nerazrešljiva osnova SHA pa se vrne k njej z opozorilom. Ob relativnem neuspehu vrata navede do deset uvoznih robov, ki jih ni v osnovi kot `[boundary] new edge: <from> → <to>` pred razsodbo, in poroča, koliko jih je izpustila. V dejanjih GitHub vsak naveden rob ustvari tudi opombo o napaki, povezano z datoteko za uvoz, ko se njena pot ujema z omejitvijo prikaza 200 znakov in ne vsebuje podedovanega označevalca ukaza poteka dela `##[`.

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

### `check-key-completeness` — paritetna vrata za nabor ključev

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, delo `i18n-ui-coverage`). Primerja nabor listnih ključev vsakega `src/i18n/messages/<locale>.json` z `en.json` in ne uspe na vseh odsotnih ali dodatnih listih, ne glede na to, kdaj je bil ključ dodan. nadomestni elementi `__MISSING__:` štejejo kot prisotni (njihova vsebina je stvar vrat razmerja). Je absolutno dopolnilo dveh vrat diff-based/percentage : `check-ui-keys-coverage` uveljavlja 80-odstotno dno na lokal (43 odsotnih ključev od 13.000 ~ še vedno bere 99,7 %) in `check-new-key-coverage` presoja samo ključe, ki jih PR doda `en.json`. Paket področnih nastavitev je ustvarjen iz `en.json` dneva, ko je bila njegova veja izrezana, in prevaja več dni, medtem ko baza še naprej dodaja ključe; serija PR sama ne doda nobenega ključa, zato sta oba brata in sestra molčala, ko je serija 1 (#13044) imela 43 kratkih ključev v devetih jezikih, serija 2 (#13660) pa 10 ključev v osmih (2026-09-15). Popravite rdečo z `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; list `extra` pomeni, da ga je vir spustil — `sync-ui-keys` ga spusti (`--prune-extra`, privzeto). `--warn` poroča brez napak. `--catalog=cli` izvede isto primerjavo nad `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka živita v službi `i18n-ui-coverage`. Absolutno preverjanje je samo v načinu izdaje: funkcija PR vidi `SKIP reason=pr-mode` in popravek se zažene v osvežitvi izdaje ali prevodnem valu, nikoli v funkciji PR; PR, ki spreminja področne kataloge, ima vsakega od njih namesto tega ocenjeno glede na zbirno osnovo (glejte "Dva načina" pod opravilom `i18n-ui-coverage`).

### `check-new-key-coverage` — nova vrata i18n

Brat `check-ui-value-drift`. Tisti ujame angleško vrednost, ki je bila** prepisan** medtem ko so njegovi prevodi ostali za seboj; ta ujame angleški ključ, ki je bil** dodano** medtem ko ga nekateri lokali nikoli niso prejeli.

`check-ui-keys-coverage` ne more videti tega razreda: uveljavlja odstotek nadstropja na jezik in enajst odsotnih ključev od 13.000 ~ pusti pokritost 99,9 %. Odstotek na jezik ne more izraziti "ta funkcija poslana neprevedena" — celotna funkcija lahko pristane v novem jeziku brez besedila in nikoli ne premakne številke.

Dogodek, ki ga kodira: 3. faza Orchestration Canvas je prevedla svojih enajst ključev v 42 območij, ki so takrat obstajala. Nekaj ur kasneje je paket v jeziku EU (#13044) prenesel repo na 51 krajev, devet novincev (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) pa jih nikoli ni prejelo. `deepMergeFallback` nadomešča angleščino za odsoten ključ, tako da je bil način napake nepreveden UI in ne prazen UI — pravi in tih po konstrukciji.

Kot njegov brat je** diff-aware** , ki primerja angleščino na osnovi spajanja z delovnim drevesom, tako da že obstoječe vrzeli ostanejo zamrznjene in vrata za vklop niso potrebovala nobene selitve.

**Označevalnik `__MISSING__:<english>` ga ne zadovolji (od 17. septembra 2026).** Včasih je bil dokumentiran odlog — izvajalno okolje pade nazaj na pravilen angleški — dokler osem funkcij PRs dne 2026-09-16 ni dodalo 61 ključev in vtisnilo označevalca v vseh 65 področij namesto prevajanja: ta vrata so sprejela vsakega, nič ni blokiralo PRs in vrata za blokiranje realnega prevodnega razmerja so nato odpovedala na nasvetu za izdajo za vse (pt-BR 3,2 % > 2,5 % + 0,5). Oznaka je zdaj ocenjena kot odsoten prevod. Način izdaje samo od 2026-11-13: funkcija PR vidi `SKIP reason=pr-mode`, pri izdaji PR (`BASE_REF=origin/main`) pa vrata presodijo vsak ključ, dodan v ciklu. Popravite rdečo pri osvežitvi izdaje ali val prevoda z `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ali vse področne nastavitve vzporedno z `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, noče zagnati brez `OMNIROUTE_TRANSLATION_*` env). Ključ, ki mora ostati angleški (pripeto ime product/engine/flag ), spada v `scripts/i18n/untranslatable-keys.json`, nikoli za oznako. `vi` dokončno prepoveduje oznake (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkirana testna vrata

Datoteka na seznamu `vitest.config.ts` `exclude` je test, ki se ne izvaja, in je videti kot pokritost tistemu, ki bere drevo. Za komentarjem `// #8618 — pre-existing failure; remove this exclusion when fixed` se je nabralo 62 datotek. Težava #8618 je bila zaprta 2026-08-11, medtem ko se je seznam, ki mu je sledil, povečal s 45 vnosov na 62, pri čemer je vsak nov podedoval komentar, ki kaže na mrtvo težavo. Ko je bil seznam končno izmerjen datoteko za datoteko (#13204),** 51 od 62 je prešlo proti trenutnemu drevesu brez spremembe vira** .

Vrata zahtevajo, da vsaka izključitev, ki se razreši v resnično datoteko, (a) poimenuje težavo s sledenjem in (b) se prikaže v `config/quality/vitest-exclusions.json` z izmerjenim statusom, zato je dodajanje ene pregledljiva razlika v namenski datoteki in ne še ena vrstica v nizu s 60 vnosi. Namerno ne izvaja znova izključenih testov —, ki stanejo ~ 10 minut in sodijo v občasno opravilo; zapisi inventarja, kdaj je bil vsak zadnjič izmerjen.
