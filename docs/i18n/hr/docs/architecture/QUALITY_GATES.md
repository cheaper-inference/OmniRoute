# Quality Gates Reference (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ovaj je dokument mjerodavna referenca za sve CI kontrole kvalitete u OmniRouteu.
Opisuje svaku kontrolu, što provjerava, u kojem se CI poslu izvodi, koristi li
referentnu osnovu s postupnim pooštravanjem ili pravilo prolaz/pad te blokira li izgradnju ili je savjetodavna.

Za kratak sažetak i pravila popisa dopuštenih stavki pogledajte odjeljak "Kontrole kvalitete i postupna pooštravanja"
u `AGENTS.md`. Za kritičku procjenu, klasifikaciju zrelosti i plan
replikacije istog sustava neovisan o alatima pogledajte
[Priručnik za kontrole kvalitete](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Popis kapija i izvedbeni profili

### Prijem kandidata

Tijek rada CI i Quality Gates emitira stabilnu presudu: `Gate / CI` i `Gate / Quality`. Njihova politika prijema s verzijama nabraja svaki uzvodni posao prema potrebi ili uputama. Primjenjivi traženi posao mora uspjeti: nedostajući, otkazani, preskočeni, na čekanju i nepoznati rezultati ne mogu uspostaviti PASS. Važeća klasifikacija samo za dokumente ili samo za katalog može učiniti kodnu stazu neprimjenjivom; PR bez koda tada duguje `test-doc-pinned` posao (uvjet `pr-without-code`) umjesto toga; nacrt PR nije prihvaćen kandidat. Oznaka `hotfix` ne odriče se dokaza.

Oba tijeka rada pokrivaju grane PRs u main/release, guranja u `main`, ručno slanje i događaje spajanja grupe. Push, dispatch i merge-group pokreću cijeli odabir. Pushovi na `release/**` ih ne pokreću (2026-10-18): svaka promjena već je pokrenula matricu na svom PR, a spojena kombinacija je posao Release-Greena (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forkovi i grupe za spajanje koriste pokretače s hostom za poslove koji inače odabiru pokretače s vlastitim hostom; dovoljan hostirani kapacitet mora se provjeriti prije uvođenja.

Obični PR pokreće brzi odabir. `full-code` trake pravila pristupa (artefakt paketa, Electron dim, Bun SQLite, klijenti ekosustava i protokola) pokreću se samo na nacrtu reda čekanja Mergify ili na punom izvođenju: `gh workflow run ci.yml --ref <branch>`. Integracijski paket (`test-integration`, dva sharda) napustio je te staze 2026-11-28 i radi na svakom spremnom kodu PR: dok se izvodio samo u seriji omni-queuea, PR koji je pokvario integracijski test bio je zelen sam i crven u seriji.

Preglednik E2E (`test-e2e`, devet fragmenata, stanje `e2e-surface`) ostavio ih je 2026-11-29 iz istog razloga: #21442 je promijenio modal nadzorne ploče, preskočio E2E na vlastitom CI i nije ispunio specifikaciju u seriji omni-queue. Potpuni rad i dalje ga pokreće za svaku razliku s kodom koji nije samo za testiranje. Spremni PR ga pokreće, a `Gate / CI` to zahtijeva, kada diff dotakne E2E površinu; drugi PRs preskočiti. Površina je jedan izlaz klasifikatora, `e2eSurface` (`touchesE2eSurface()` u `scripts/quality/classify-pr-changes.mjs`), koji čita i `if` posla i uvjet za prijem. Čita ono što PR mijenja na vrhu osnovnog savjeta: datoteke spajanja predaju se provjeravaju, u odnosu na svog prvog roditelja (`scripts/quality/pr-merge-files.mjs`, proslijeđeno sa `--e2e-surface-from`). Druge zastavice glase `base.sha..head.sha`, a na PR iza svoje baze taj diff također ispisuje, obrnuto, što je baza promijenila od točke grananja (#21344, 103 predaje iza: 333 datoteke naspram 8). Kada se popis obveza spajanja ne može pročitati, `e2eSurface` je `true`. Površina:

- sučelje: domena promjene `ui` (`src/app/(dashboard)/**` i `src/shared/components/**`), ostatak `src/app/**` bez `src/app/api/**` a i bez rukovatelja rutom (stranice izvan nadzorne ploče, rasporedi, `globals.css`, stranice s pogreškama) i komplet `packages/ui-kit/**` dobavljača, u svakom slučaju bez svojih testova i dokumenata;
- unosi kroz koje prolazi svaka stranica: `src/proxy.ts` i `src/server/authz/**` (autohz cjevovod odlučuje o pristupu svakoj stranici, uključujući put do `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (nalet `next`, `react` ili `@playwright/test` mijenja aplikaciju ili vlastiti pokretač paketa), `src/i18n/request.ts` i `src/i18n/routeNamespaces.generated.json`, bez njihovih testova i dokumenata;
- vlastite datoteke paketa: `tests/e2e/**` bez tamošnjih `*.test.*` datoteka (`ecosystem`, `protocol-clients` i `system-failover` pripadaju drugim poslovima; Playwright-ov `testMatch` je `**/*.spec.ts`, pa ono što se računa su specifikacije i moduli uz njih koje uvoze), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (pokreće se poslužitelj Playwright ).

Namjerno izostavljen, tako da takav PR i dalje ispunjava specifikacije E2E prvi u seriji omni-queue:

- sam `package.json` : njegove se skripte često mijenjaju i ne mijenjaju aplikaciju (izbočina ovisnosti također mijenja `package-lock.json`, što se računa);
- `public/**`: statičke datoteke koje poslužitelj služi takvima kakve jesu;
- `src/i18n/messages/**`: diff samo za katalog nije kod, tako da se izrada koju E2E posao treba ne izvodi za njega, a val prijevoda pripada izdanju;
- dijeljene kuke i pohrane izvan tih staza: nijedan prefiks staze ih ne razdvaja bez grafa uvoza;
- pozadinski kod: `src/app/api/**` i svaki sljedeći rukovatelj rutom (`route.ts`, `.tsx`, `.js`, `.mjs`) drugdje pod `src/app/**`, kao što su `src/app/a2a/route.ts` i `src/app/healthz/route.ts`. Rukovatelj pod `src/app/(dashboard)/**` ostaje u `ui` domeni.

PRs koji duguje devet krhotina prije `Gate / CI` od ovog stanja, osim značajke PRs na površini:

- izdanje PR u `main`, nakon što napusti nacrt: njegovo predanje spajanja nosi cijeli ciklus;
- sinkronizacija PRs (`main` u sljedeći `release/vX.Y.Z`) čije spajanje donosi datoteku sučelja ili jedan od gornjih unosa;
- robot PR iz `chore/derived-refresh` kada promijeni `config/quality/e2e-timings.json`.

Svaki JSON račun identificira odjavljeni SHA, radni tijek i pokušaj. CLI odbacuje neusklađenost checkout/event SHA. Testovi tijeka rada povezuju članstvo u politici sa `needs` popisom posla presude tako da nova ili uklonjena traka ne može tiho nestati. Potvrde pokrivaju vlastiti tijek rada, a ne objavljivanje, implementaciju ili unutrašnjost postojećeg savjetodavnog skenera. Aktiviranje oba naziva provjere u pravilima grana je zasebna administrativna promjena; dodavanje ovih poslova samo po sebi ne štiti granu.

### Spajanje reda čekanja

> **2026-11-19: Mergify red čekanja za spajanje je povučen** (odluka vlasnika). `.mergify.yml` više ne definira red i odbija naredbe Mergify koje spajaju ili prepisuju zahtjev za povlačenjem. Izdanja PRs spajaju se ručno pod skupom pravila repozitorija "Zahtijevaj zelena vrata na aktivnom izdanju" (`Gate / CI` + `Gate / Quality`) dok se omni-queue ne pokrene u načinu rada uživo, a nakon toga kroz omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Rukovanje radnim tokom Mergify nacrta opisanih u nastavku i dalje je u `ci.yml` i `quality.yml`, ali nijedan Mergify nacrt se više ne otvara.

Oznaka `queue` šalje PR u Mergify red (`.mergify.yml`). Mergify otvara nacrt PR na `mergify/merge-queue/` grani, CI tamo pokreće puni odabir, a izvorni PR se spaja kada `Gate / CI`, `Gate / Quality` i `Merge integrity (changelog + generated skills)` prođu.

Nakon uklanjanja iz reda čekanja, push ne stavlja uvijek ponovno u red čekanja PR. Komentirajte `@mergifyio queue` o tome.

### PR title/body uređuje i ponovno cilja

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` slušaju `pull_request` `edited` događaj, koji GitHub šalje za dvije različite stvari:

- **Promjena baze** (retarget, kao kod svakog puštanja-zamrzavanja). Događaj nosi `changes.base`. Izvođenje koristi dijeljenu grupu konkurentnosti, tako da poništava zastarjelo izvođenje na staroj bazi. Poput `synchronize`, testira GitHub-ovo testno spajanje PR, ali ponovno ciljanje ne obnavlja uvijek to spajanje: pri izdavanju-zamrzavanja GitHub drži jedan mlađi od 12 sati, a pokretanje ponovno testira staru bazu. `scripts/release/rehome-open-prs.mjs` čeka tih 12 sati, a njegov `--recheck` ispisuje PRs čiji se CI zadnji izvodio na staroj bazi. Pravilo je u `scripts/release/lib/test-merge.mjs`.
- **Uređivanje naslova ili tijela** (`changes.title` ili `changes.body`, ne `changes.base`). Botovi čine nekoliko po zahtjevu za povlačenje: Mergify zapisuje svoj sažetak čekanja u svoje nacrte, CodeRabbit svoj sažetak, aplikacija Blacksmith svoje podnožje. Takvo izvođenje uzima vlastitu grupu paralelnosti (`-metadata-edit-<run_id>`), tako da ne može otkazati pravo izvođenje na istoj glavi, a svaki posao se preskače, uključujući `Merge integrity`. Trčanje završava `skipped`.

`edited` događaj koji ne imenuje nijednu promjenu pokreće sve.

Dvije provjere koje čitaju tekst ponovno se pokreću na uređivanju naslova ili tijela, u malom vlastitom tijeku rada, `pr-metadata-checks.yml` (provjeri `PR metadata checks`): `check-ai-attribution.mjs` na naslovu i tijelu, a `check-pr-evidence.mjs` na tijelu. Preskače skice i zatvorene zahtjeve za povlačenjem. Nijedno pravilo grananja ili red čekanja to ne zahtijeva i ne mijenja presudu `Gate / CI`: zahtjev za povlačenjem koji je tamo crven zbog svog tijela i dalje treba push nakon uređivanja.

Preskočeni posao imenuje se svojim neevaluiranim `name:` izrazom, tako da svaki posao čiju provjeru korisnik čita po imenu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ima naziv izraza. Preskočeni posao pokretanja uređivanja tada nikad ne preuzima traženi naziv, a provjera stvarnog pokretanja ostaje najnoviji s tim imenom za pravila grane, Mergify i omni-queue. Preskočena provjera sa traženim imenom čitala bi se kao proslijeđena pravilima grane i kao neuspješna Mergify, što je deaktiviralo #18961 na jednom (2026-11-04). omni-queue ne dopušta da izvođenje koje je završilo `skipped` zamijeni stvarna izvođenja na toj glavi ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Ugovor je prikvačen `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` i `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Zadržani dokazi u reduktoru prihvata

`scripts/quality/validate-release-acceptance.mjs` smanjuje isporučeni plan i njegove manifeste; ne utvrđuje da plan pokriva cijeli cjevovod ispuštanja. Njegova izvješća eksplicitno postavljaju `releaseAcceptance: false`, čak i kada je taj plan `VERIFIED`. Tijek rada `release-acceptance.yml` još uvijek koristi shadow fixture, a ne stvarne račune za izgradnju, paket, pokretanje ili promociju.

CLI zahtijeva da `--evidence-root` provjeri zadržane dokaze. Datoteke se rješavaju kao `<evidence-root>/<artifact_id>/<member>` i raspršuju kao SHA-256. PASS zapis bez dokaza, datoteka koja nedostaje ili je promijenjena, nesigurna staza ili simbolička veza sprječavaju provjeru. Datoteke koje nedostaju nisu ekvivalent praznim uspješnim zapisima. Postojeće SHA/run/attempt provjere ostaju neovisne: odgovarajući bajtovi ne mogu spasiti ustajali račun. Integritet datoteke nije dokaz autentičnosti izvršenja ili promicanje artefakta.

### Statičko skeniranje inventara

Inventar verzioniranog npm-aliasa i static-scan članstvo živi u `config/quality/gate-manifest.json`. Pokrenite `npm run check:gate-manifest` za provjeru valjanosti imena skripti i točnih naredbi u odnosu na `package.json`; dodavanja, uklanjanja i pomicanje naredbi ne uspijevaju ni lokalni hook ni poslovi promjene klasifikacije u CI. Pseudonim nije posao tijeka rada, instanca matrice ili testni slučaj: ti se brojevi ne smiju predstavljati kao međusobno zamjenjivi.

Koristite `npm run quality:scan -- --list` ili `npm run quality:scan:fast -- --list` za pregled odabranih aliasa bez njihovog izvršavanja. Izvođač poziva npm ulaznu točku, tako da je njegovo vrijeme izvođenja (uključujući Bun ako je konfigurirano) sačuvano. Manifest bilježi pseudonime izvan tih profila kao zasebno pozvane, a naredbe za održavanje zabranjene su u profilima skeniranja samo za čitanje.

Ovi profili pokrivaju samo statičko skeniranje. Oni ne potvrđuju testove proizvoda, pokrivenost, pakiranje, vanjske provjere ili potpuno prihvaćanje kandidata za izdavanje. Prijem tijeka rada koristi povezane `config/quality/admission-policy.json` i `scripts/quality/admission-verdict.mjs`. Profili promatrača izdanja ostaju odvojeni; neovisno pregledati svoje važeće čekove i račune. Statičke naredbe potpunog promatrača deklarirane su u `config/quality/release-green-static-profile.json`, uključujući `audit:deps`, odabir testa mutacije i provjere prijevoda. Učitavač provjerava npm naredbe u odnosu na package.json i modelirane CI/Quality deklaracije; odbija drift umjesto izvršavanja tokena ljuske kao argumenata. Potreban SKIP/INCOMPLETE izlaz skenera ne može uspostaviti PASS. Profil bilježi svoja vanjska isključenja i ne zamjenjuje hostirano pokrivanje, testne matrice, pakete ili dokaze o implementaciji. Prozni inventar u nastavku je referenca, a ne dokaz da su vrata stvarno prošla.

Skripte žive pod `scripts/check/` (policy gates) i `scripts/quality/` (ratchet engine). CI izvor istine je `.github/workflows/ci.yml`.

### Izdanje PR brze staze (`quality.yml`)

`.github/workflows/quality.yml` nadopunjuje CI na main/release PRs, gura u `main`, šalje i spaja grupe. PRs koristi brze provjere filtrirane putem. Uklonjena je trajno onemogućena duplicirana verzija; pravi build/package/boot čekovi ostaju u CI. Paket jedinica i vitest rade samo u CI (`Unit Tests (N/16)` i `Vitest`).

| Posao                                            | Opseg                                                                                                                                 | Blokiranje             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs i docs-all                                                                                               | Da                     |
| `Fast Quality Gates`                             | Kod PRs; statičke provjere bez pokretanja poslova ci.yml, začepke novog koda, začepke TS7, zaboravljeni srodni testovi (savjetodavno) | Da                     |
| `Impacted unit tests (TIA shadow)`               | Kod PRs; jedinica testira utjecaje promjena, kao dokaz za #8084 (izvan `Gate / Quality`)                                              | Ne                     |
| `Merge integrity (changelog + generated skills)` | Nenacrt PRs; zapis promjena i generirana sinkronizacija vještina                                                                      | Da, uključujući vilice |

#### Izvješće o testovima zaboravljenog brata i sestre

`npm run check:forgotten-sibling-tests` radi kao savjetodavni korak za `Fast Quality Gates` i ponovno koristi razrješivač uvoza iza karte utjecaja testa. Za svaki promijenjeni proizvodni modul izvješćuje o determinističkim `changed module/symbol -> static consumer -> candidate sibling test` lancima kada je test kandidata odsutan u razlici zahtjeva za povlačenjem. Sažetak Markdown i JSON rezultat zadržavaju se kao `forgotten-sibling-tests` artefakt tijeka rada za kalibraciju prije bilo kakvog uvođenja blokiranja.

Reeksport bačve i dinamički uvoz samo su dijagnostika rezolucije; nikad ne stvaraju blokirajući nalaz. Pregledani izuzeci uživo u `config/quality/forgotten-sibling-allowlist.json`. Svaki unos mora imenovati potrošača i test kandidata, dati specifično obrazloženje i povezati GitHub problem ili zahtjev za povlačenjem. Neispravni unosi nisu uspjeli zatvoriti. Iznimke ne mogu potisnuti izbrisani test kandidata ili diff koji dodaje `.skip`/`.todo`; slabljenje tvrdnje i drugo maskiranje ostaju u vlasništvu neovisno blokirajućih `check:test-masking` vrata.

### Posao: `lint`

Pokreće se za promjene koda u dopuštenom PRs u `main` ili `release/**`. Blokovi se spajaju u slučaju kvara.

| Skripta (`npm run ...`)           | Provjerava valjanost                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Blokiranje                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Node.js verzija unutar je podržanog raspona                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:cycles`                    | Kružni uvozi preko cijelog `src/` + `open-sse/` (na temelju AST-a, tsconfig `paths` razriješen). Bare izlazi iz 1 kad god postoji bilo koji ciklus (neuspješno zatvoren od #15281) i navodi SCCs. `check:cycles:ratchet` (ono što CI pokreće) blokira kada broj premaši `metrics.cycles` plafon u `quality-baseline.json` — trenutno 14, `direction: down`, tako da može samo pasti (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da (čegrtaljka)                              |
| `check:boundary`                  | `open-sse → src` spajanje: jedinstveni uvozi iz datoteke u datoteku iz motora u aplikaciju (`scripts/quality/measure-boundary.mjs`; rubni popis je v4 core/module-split remediation backlog). Bare = savjetodavno izvješće (isto kao `quality:boundary`). `check:boundary:ratchet` (ono što CI pokreće, također u `quality.yml` brzoj petlji ratchet) blokira kada broj premaši `metrics.boundaryOpenSseToSrc` gornju granicu u `quality-baseline.json` — zasijano na izmjerenih 771, `direction: down`; `--update` samo snižava; baza-relativna na PRs (`--base-ref`, vidi dolje)                                                                                                                                                                                                                                                                                                                                                                              | Da (čegrtaljka)                              |
| `check:route-validation:t06`      | Zod sheme prisutne na svim rutama (pravilo razine 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                           |
| `check:any-budget:t11`            | `@ts-expect-error // any` broj ne premašuje proračun (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:provider-consistency`      | Svaki pružatelj usluga u `providers.ts` ima odgovarajući unos u `providerRegistry.ts` (i obrnuto, unutar liste dopuštenih)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                           |
| `check:model-lifecycle`           | Tri ručno održavane tablice usmjeravanja ostaju u skladu s prijavljenom snimkom životnog ciklusa (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne bilježi povučeni ID koji `REGISTRY` može usmjeriti; svaki `BUILT_IN_ALIASES` cilj prisutan je u `REGISTRY` i odsutan je iz povučene id snimke; svaki povučeni ID koji je još u `REGISTRY` prosljeđuje se ili navodi u `allowedRetiredInCatalog`; i nijedan `DEFAULT_DEGRADATION_MAP` izvor ili cilj se ne pojavljuju povučeni u toj snimci. To ne dokazuje da se model trenutno opslužuje uzvodno uživo. Izvanmrežni — uspoređuje se sa `config/quality/model-lifecycle.json`, ručno osvježen sa `npm run quality:refresh-model-lifecycle` (mreža; nije spojen na CI). `allowedRetiredInCatalog` je burn-down ratchet: dodajte unos samo s problemom praćenja.                                                                                                                                                 | Da                                           |
| `check:fetch-targets`             | Svaki `fetch("/api/...")` u `src/`-u na strani klijenta razrješava pravi `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:deps`                      | Svi `npm install` -able deps u svakom `package.json` u repou su u `dependency-allowlist.json`; označeni novi neprikvačeni ili slopsquatted paketi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `audit:deps`                      | npm revizija svih pet neovisnih zaključanih datoteka (root, Electron, OpenCode dodaci v1/v2 i provider). Visoka i kritična upozorenja blokiraju zahtjev za povlačenjem koji mijenja `package.json` ili `package-lock.json` tih korijena i svako pokretanje koje nije PR (noćno Otpuštanje-zeleno otvara osnovno-crveno); ostali zahtjevi za povlačenjem dobivaju upozorenje. Pregledane iznimke koje ističu u `config/quality/dependency-audit-exceptions.json` (dijele se sa `check:vuln-ratchet`) mogu pokriti navedena, nekritična savjetovanja paketa samo za razvojne programere; vidi "Savjetodavne iznimke ovisnosti" u nastavku. Revizije koje nedostaju ili nisu uspjele su INCOMPLETE i blokirane. Hashevi zaključavanja po opsegu i izvješća se zadržavaju.                                                                                                                                                                                          | Da                                           |
| `check:lockfile`                  | Integritet svakog praćenog `package-lock.json` (root, Electron i OpenCode paketi) — https registar, hashovi integriteta, adrese koje odgovaraju nazivu paketa, nema nadjačavanja hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:licenses`                  | popis dopuštenih licenci SPDX za proizvodne ovisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                           |
| `check:tracked-artifacts`         | Nema artefakata izgradnje / predanih `node_modules` simboličkih veza (također radi u husky pre-commitu; pre-push je namjerno lagan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:ai-attribution`            | Nema AI/bot `Co-Authored-By` najave ili podnožja generiranja umjetne inteligencije u PR obvezama, naslovu ili tijelu — Hard Rule #16 (u `quality.yml` fast-gates petlji za PR→ `release/**` — čita sadržaj događaja, no-op off PRs — i korak samo za PR u `ci.yml` lint za PR→ `main`; također husky `commit-msg` hook; ljudski koautori dopušteni #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da (ako je primjenjivo)                      |
| `check:vitest-exclusions`         | Svako Vitest izuzimanje imenuje problem praćenja i pojavljuje se u `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` u `src/`, `open-sse/`, `electron/`, `bin/`) ostaju unutar `cap`, a testne datoteke (`*.test.ts(x)`) unutar `testCap`; datoteke zamrznute u `file-size-baseline.json` (`frozen` / `testFrozen`) ne smiju porasti preko svoje snimljene veličine                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                           |
| `check:error-helper`              | Odgovori na pogreške u executors/handlers koriste `buildErrorBody()` / `sanitizeErrorMessage()` (tvrdo pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:migration-numbering`       | Imena datoteka za migraciju: stara serija `001`–`241` je zamrznuta, a nove datoteke su `YYYYMMDDHHMMSS_<description>.sql`. U odnosu na bazu PR odbija uklonjenu migraciju, preimenovanu bez unosa kompatibilnosti i onu izvan reda ili uređenu čija se konačna shema ne mijenja. Također se izvodi u husky pre-commit hooku kada commit postavlja datoteku pod `src/lib/db/migrations/` (samo imena, duplikati i zamrznute serije; usporedba s bazom ostaje u CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                           |
| `check:public-creds`              | Nema doslovnog OAuth `client_id`/`client_secret` ili Firebase web ključeva izvan `publicCreds.ts` (tvrdo pravilo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                           |
| `check:db-rules`                  | Nema sirovog SQL izvan `src/lib/db/` modula; nema barrel-imports iz `localDb.ts` (tvrda pravila #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:known-symbols`             | Izvršitelji pružatelja usluga, strategije usmjeravanja i prevoditelji registrirani u njihovim otpremnim tablicama odgovaraju datotekama na disku — bez napuštenih ili nedeklariranih simbola                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                           |
| `check:route-guard-membership`    | Svaka ruta koja stvara podređeni proces klasificira se prema `isLocalOnlyPath()` (tvrda pravila #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da                                           |
| `check:test-discovery`            | Svaku `*.test.ts` / `*.spec.ts` datoteku u repou prikuplja najmanje jedan pokretač testa (ratchet: lista siročadi u `test-discovery-baseline.json` može se samo smanjivati)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:test-tla-order`            | Nijedna `node:test` datoteka pod `tests/unit` ne registrira test, pogađa `await` najviše razine, zatim registrira još (#18045; ratchet: `test-tla-order-allowlist.json` se može samo smanjiti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:agent-skills-sync`         | Generirani artefakti vještina agenta odgovaraju njihovom izvornom katalogu (bez pomaka). Način otpuštanja provjerava svaku vještinu; značajka PR (`pr` mod) provjerava samo vještine čiji generirani tekst uređuje — pogledajte [Generirane datoteke i izvedene osnovne linije](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da (ako je primjenjivo)                      |
| `check:provider-asset-provenance` | Pružatelj logos/assets nosi zabilježeni unos porijekla                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `lint:json`                       | JSON konfiguracijske datoteke analiziraju i zadovoljavaju pravila repo linta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                           |
| `typecheck:core`                  | TypeScript kompilacija bez grešaka (samo savjetodavna upozorenja)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `typecheck:noimplicit:core`       | Strogi `noImplicitAny` — usmjeren prema budućnosti; mnoga već postojeća mjesta poziva još uvijek trebaju bilješke                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Savjetodavno** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` u opsegu `src/app/(dashboard)/**` (#7033) — `typecheck:core`-ov odabrani popis dopuštenih 27 datoteka ne uključuje nijednu kontrolnu ploču TSX, a `next build` ga nikad ne provjerava tipom (`next.config.mjs` postavlja `ignoreBuildErrors: true`), tako da su tamošnje regresije identifikatora siročadi (#6625/#6909) bile nevidljive za CI. Razlikuje se u odnosu na zamrznutu osnovnu liniju broja per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, isti obrazac zastarjele provedbe kao i `check:known-symbols`) — samo greške NEW izvan osnovnog broja ne prolaze vrata; ratchet down sa `--update` kada se ispravi već postojeća pogreška.                                                                                                                                                                                                                                                                               | Da                                           |
| `check:build-typecheck`           | Provjera vrste produkcije cijele aplikacije preko `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), površinskog `typecheck:core`-ovog popisa dopuštenih 27 datoteka i vrata nadzorne ploče ne pokrivaju. Razlike protiv `config/quality/build-typecheck-baseline.json`; novi ili povećani broj po-(datoteci, kodu) ne uspije, niži broj od vas traži da ubrzate. `--update` odbija dok izvođenje sadrži novi ili podignuti par osim ako nije proslijeđen `--force-regressions`, i odbija novoutišanu datoteku osim ako nije proslijeđen `--force-nocheck`, tako da su širenje osnovne linije da postane zelena i odobravanje trajne tišine dva odvojena namjerna čina. Goli `--force` se odbija. Također skenira opseg izgradnje za `@ts-nocheck` u odnosu na `config/quality/ts-nocheck-baseline.json`, jer datoteka koja ga koristi ne prijavljuje nikakvu dijagnostiku i inače bi bila nevidljiva svim vratima. | Da                                           |

#### Dva programa za provjeru tipa odgovaraju različito

`typecheck:core` i `check:build-typecheck` kompiliraju različite programe pod različitim opcijama, a ista datoteka može biti čista u jednom, a puna pogrešaka u drugom.

`tsconfig.build.json` postavlja `"strict": false`, tako da je `noImplicitAny` isključen. Temeljna konfiguracija sastavlja odabrani popis dopuštenih datoteka od 27 datoteka sa strožim opcijama i prati grafikon uvoza svakog unosa, tako da se datoteke koje se nikada ne pojavljuju u programu za izradu i dalje tamo provjeravaju.

Posljedica je važna kada se procjenjuje je li datoteka upisana:** nula dijagnostika pod `check:build-typecheck` ne znači nula** . Skidanje `@ts-nocheck` iz 26 datoteka pokazalo je da su 23 čiste u programu za izgradnju; šesnaest od njih pojavilo se oko 120 implicitnih - bilo kakvih pogrešaka u strogom. Provjerite oboje prije nego što datoteku nazovete čistom.

### Posao: `quality-gate`

Pokreće se nakon `lint` (čita ESLint izvješće lint joba), paralelno s jediničnim shardovima i `test-coverage`: ne čeka pokrivenost. Blokovi se spajaju u slučaju kvara.

| Skripta                      | Provjerava valjanost                                                                                                                                                       | Blokiranje                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Emituje `quality-metrics.json` (ESLint warning/error se računa iz izvješća o poslu za lintu, OpenAPI i i18n UI pokrivenosti; nema izvješća o pokrivenosti u ovom poslu)    | Da (uzvodno od čegrtaljke) |
| `quality:ratchet`            | Nijedna metrika u `quality-baseline.json` osim `coverage.*` nije nazadovala (`--allow-missing --except coverage.`; ESLint upozorenja ≤ osnovna vrijednost)                 | Da                         |
| `check:duplication`          | Dupliciranje koda (jscpd@4) ne prelazi osnovnu vrijednost u `quality-baseline.json`                                                                                        | Da                         |
| `check:complexity`           | Ciklopmatska složenost na razini datoteke ne premašuje ograničenje (core ESLint `complexity` + `max-lines-per-function`)                                                   | Da                         |
| `check:cognitive-complexity` | Ratchet kognitivne složenosti (`eslint-plugin-sonarjs`) — odvojeni ESLint prolaz; CI izvodi oba spojena kao jedan `check:complexity-ratchets` korak                        | Da                         |
| `check:dead-code`            | Neiskorišteni izvozi / datoteke ratchet (knip) ne regresira u odnosu na osnovnu vrijednost                                                                                 | Da                         |
| `check:compression-budget`   | Referentni proračun kompresije — pragovi uštede tokena po motoru ne smiju nazadovati                                                                                       | Da                         |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) ne regresira; velikim dijelom podvodi `typecheck:noimplicit:core`                                                                  | Da                         |
| `check:codeql-ratchet`       | Otvoreni broj upozorenja CodeQL ne regresira (čita putem `gh api`; graceful-skip bez tokena) — kadenca osvježavanja i ručni okidač: pogledajte "CodeQL ratchet" u nastavku | Da                         |
| `check:type-scale-ratchet`   | Ljestvica vrste kompleta: veličine ispod 12 px i `font-bold` u `src/` samo se smanjuju (`typeScaleSubFloorSizes`, `typeScaleFontBold`); također u pre-commit kuku          | Da                         |

#### Ratchet pokrivenosti radi u `test-coverage`

`coverage.*` metrika `quality-baseline.json` se ne ocjenjuje u `quality-gate`. Posao `test-coverage` ("Pokrivenost") sam ih prosuđuje, odmah nakon koraka koji izrađuje spojeno izvješće (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` čuva metriku čije ime počinje prefiksom, `--except <prefix>` čuva svaku drugu metriku (`scripts/quality/lib/metric-filter.mjs`). Uz `--only coverage.` sakupljač čita sažetak pokrivenosti i ništa drugo: nema ESLint hoda niti artefakta dlačica, tako da `test-coverage` ne ovisi o `lint`.
- Izvođenje u `test-coverage` je striktno: nema `--allow-missing`, tako da `coverage.*` metrika osnovne vrijednosti koju izvješće ne nosi ne uspijeva. Filtar koji ne odabere osnovnu metriku (pogreška pri upisu u prefiksu) izlazi 2 umjesto da prođe s nultom metrikom.
- Svaka metrika osnovne linije ocjenjuje se prema točno jednom od dva posla; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` čita osnovnu liniju i `ci.yml` i ne uspijeva kada se dva odsječka preklapaju ili izostave metriku.

Zašto split: `quality-gate` je čekala da `test-coverage` samo pročita sažetak pokrivenosti, što je cijeli posao stavilo na kraj kritičnog puta CI, a njegov `--allow-missing` je izvješće o odsutnoj pokrivenosti pretvorio u preskočenu pokrivenost. Determinističke čegrtaljke sada pokreću sve što se dogodi s krhotinama jedinica ili poslom pokrivenosti. Regresija pokrivenosti ne uspijeva `test-coverage` posao (označite "Pokrivenost"), a ne više "Ratchet kvalitete".

#### Pokrivenost jedinice: spojeno po komadu

Svaki `test-unit` shard presavija svoju neobrađenu V8 pokrivenost, a `test-coverage` savija 16 rezultata u izvješće koje odlučuje. Na svakom događaju (zahtjev za povlačenjem, push, kandidat za sve redove čekanja, `merge_group`, slanje):

- svaki shard pokreće paket sa neobrađenim V8 pokrivanjem, zatvara ga (`prepare-v8-coverage.mjs pack`), presavija zapečaćeni artefakt u jedan djelomični agregat (`prepare-v8-coverage.mjs merge-shard`, s pristupom, verifikacijom i preklapanjem koje koristi `prepare` ) i učitava ga kao `coverage-partial-<attempt>-<shard>`. Dio sadrži zapečaćeni neobrađeni manifest iz kojeg je presavijen (`pack-manifest.json`, bajt po bajt). Zelena krhotina ne učitava ništa drugo; crvena krhotina i dalje učitava svoje raw datoteke kao `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` odabire proizvođača svakog sharda pomoću `select-v8-coverage.mjs <receipt> 16 partial` (posljednji pokušaj sharda, uspješan, s obavljenim koracima pakiranja, spajanja i učitavanja: pravilo koje su slijedili neobrađeni artefakti, prema vlastitoj politici primanja `v8-shard-partial-provenance-v1`), preuzima tih 16 dijelova po ID-u artefakta, presavija ih (`prepare-v8-coverage.mjs combine`) i renderira c8 izvješće s gornjim pragovima i ratchet pokrivenosti.

Ne uspijeva zatvoriti. `combine` zaustavlja posao prije pokretanja c8 kada dio nedostaje, iz drugog je pokušaja, pokretanja ili kandidata, izmijenjen je (njegov upakirani ili neobrađeni hash), neobrađeni je artefakt pod djelomičnim imenom, nije onaj koji je odabrao račun, spojen je pod drugim korijenom provjere od ostalih ili navodi neobrađene ulaze, bajtove ili izvore kandidata koji nisu zapečaćeni manifest koji nosi. `prepare` i `merge-shard` odbijaju djelomično pod imenom sirovog artefakta, a svaki očekivani shard mora donijeti instrumentirano pokriće. Provjera zapečaćenog manifesta je deklarativna: ona dokazuje da se dio i manifest koji nosi slažu, a ne da je dio presavijen iz tih neobrađenih datoteka, tako da djelomično krivotvoren i ponovno zapečaćen s odgovarajućim manifestom prolazi, kao što je ranije prošao krivotvoreni neobrađeni artefakt. `tests/unit/build/v8-shard-partials.test.mjs` i `tests/unit/build/v8-partial-selection.test.mjs` pričvrstiti odbijanja; `tests/unit/build/ci-coverage-per-shard.test.mjs` pričvršćuje tijek rada i izvodi njegove korake od kraja do kraja.

Izmjereno u stvarnim serijama (46251359087 i 46277472990): djelomična težina teži 25–29 MB, dok je sirovi artefakt krhotine težio 2,6–2,8 GB. Shard radi 40-70 s duže: `merge-shard` je potrebno 55-90 s, a neobrađeni prijenos koji zamjenjuje trajao je 15-26 s. Najsporiji shard izmjeren sa spajanjem iznutra trajao je 27,8 minuta, oko 7 ispod `test-unit` ograničenja od 35 (za svaki događaj). Korak spajanja ima dvije gornje granice, tako da prekinuto spajanje ne uspijeva korak i shard i dalje čuva svoje neobrađene datoteke: naredba se izvodi pod `timeout --kill-after=30s 300` unutar ljuske posla, a 6-minutni `timeout-minutes` koraka ostaje kao backstop agenta pokretača. Sam agentov strop nije se aktivirao kada je fragment 3 kandidata b156 visio (posao 142010779551, otkazan na ograničenju posla 30 minuta kasnije). Njegova hrpa je 2048 MB po V8 izolatu: glavna nit i do 4 niti za provjeru ostaju unutar pokretačkih 16 GB, gdje je svaki od 8192 MB dopustio 40 GB. Vrijeme se vraća u `test-coverage`: više ne preuzima sirove artefakte (126–259 s; 211 MB parcijala umjesto 21,8 GB), više ne oslobađa prvo disk trkača (52–147 s; hostirani trkač imao je 87 GB slobodnih prije izvođenja tog koraka) i više ne pokreće raw fold, zbog čega je Merge + report + gate trajao 711–764 s; `combine` je trajao 26–29 s.

**Jedna promjena u brojevima.** Savijanje po krhotinama slaže se s punim savijanjem svakog neobrađenog unosa na broju izvršenja na svakom pomaku svake funkcije (87 079 funkcija uspoređeno u tom izvođenju, nijedna s drugačijim zbrojem), i tako dalje izjavama, redcima i funkcijama, koji su bili identični. Ne slaže se oko toga kako su susjedni rasponi ugniježđeni: biblioteka spajanja spaja susjedne raspone jednakog broja u svakom koraku, tako da ugniježđivanje ovisi o redoslijedu u kojem se uzorci susreću, a c8 broji jednu granu po rasponu. U toj vožnji savijanje po krhotinama brojalo je 1360 više pokrivenih grana i ukupno 1359 grananja više: 84,86% postalo je 84,93% (+ 0,07 bodova). Radi se o jednokratnom pomaku metode, a ne o šumu: promjena redoslijeda istih ulaza punog preklopa pomaknula je broj grana za najviše 5 u 10 838 na uzorku od 159 sirovih datoteka. Ratchet pokrivenosti se zbog toga ne pomiče: `coverage.branches` (osnovna linija 65,08, smjer prema gore) ne uspijeva samo pri padu, a `--require-tighten` je savjetodavna dok je `_policy.requireTighten` `false` (faza brzine). Osnovna vrijednost se ponovno mjeri prema izdanju, nikada prema ovoj promjeni.

**Kako je odlučeno o zamjeni.** Do prebacivanja, spajanje po fragmentima radilo je u sjeni na zahtjevima za povlačenjem, pored punog preklapanja, a `scripts/ci/compare-v8-coverage-shadow.mjs` je to dvoje uspoređivao (artefakt `coverage-shadow-compare`, čuvan 14 dana). Njegov `acceptable` također je zahtijevao da zbrojevi grana ostanu unutar izmjerene buke reda (0,05% reference), koju razlika ugniježđivanja iznad premašuje konstrukcijom, tako da je kriterij prekidača `equivalent`: isti ulazi, skripte, funkcije i mape izvora, isti broj na svakom pomaku, a izjave, linije i funkcije identične. Puno savijanje (`prepare`, koji `select-v8-coverage.mjs` i dalje služi kada nijedna vrsta nije navedena) i usporedba ostaju za lokalnu upotrebu: presavijte iste zapečaćene sirove artefakte u oba smjera i usporedite.

**Poznata granica.** Parcijal ne nosi nikakav dokaz transformacije, tako da `combine` ne može projicirati raspored izvora jednog fragmenta na drugi: on odbija parcijale spojene pod različitim korijenima provjere naprijed (`partial-checkout-roots-differ`). Hostirani trkači odjavljuju se pod jednom stazom, tako da se krhotine nikada ne razlikuju. Varijabla repozitorija koja šalje testne fragmente zahtjeva za povlačenjem u utore s vlastitim hostingom (isključeno od 28. listopada 2026.) pokreće ih različitim putanjama: uključena, posao pokrivenosti svakog takvog zahtjeva za povlačenjem ne uspijeva s tim odbijanjem dok djelomični ne ponesu taj dokaz (`docs/ops/RUNNER_BOX.md`).

Poznato je da jedan slučaj mijenja brojanje izvršenja: uzorak na razini funkcije (bez detalja bloka) koji nosi brojač. V8 izvješćuje o funkcijama bez pojedinosti o bloku samo kada se nikada nisu pokrenule, a niti jedna s brojem nije se pojavila u 171 tisuća stvarnih uzoraka funkcija; inkrementalno spajanje bi zadržalo brojanje prva dva takva uzorka, tako da bi rezultat ovisio o tome koji se uzorci susreću prvi.

### Posao: `quality-extended`

Mješoviti posao, bez `continue-on-error` na razini posla: korak koji prolazi `--ratchet` ne uspijeva posao na izmjerenoj regresiji u odnosu `quality-baseline.json`. Samo `check:circular-deps` i korak instalacije skenera su savjetodavni (razina koraka `continue-on-error: true`). Vanjski skeneri se instaliraju putem `gh release download`; `check:secrets` se samostalno preskače (izlaz 0) kada nema gitleaka, dok se `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` ne zatvaraju kada nedostaje njihovo mjerenje.

| Skripta                  | Provjerava valjanost                                                                                                                                                                                                      | Blokiranje                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Nema kružnih ovisnosti (dpdm)                                                                                                                                                                                             | **Savjetodavno**                                 |
| `check:bundle-size`      | Veličina snopa ne prelazi ograničenje; nemjerljiva veličina također ne uspijeva                                                                                                                                           | **Blokiranje pomoću --ratchet**                  |
| `check:secrets`          | Tajno skeniranje (gitleaks) — preskače ako nema binarnog zapisa                                                                                                                                                           | **Blokiranje pomoću --ratchet**                  |
| `check:vuln-ratchet`     | Ranjive točke ovisnosti (osv-skener) ne regresiraju — `--ratchet` ne uspijeva kao INCOMPLETE (izlaz 2) ako se ne mjeri                                                                                                    | **Blokiranje pomoću --ratchet**                  |
| `check:workflows`        | Workflow lint (actionlint + zizmor); missing/broken skeneri, nevažeći izvještaji ili nedostajuća osnovna linija čegrtaljke ne uspijevaju kao INCOMPLETE. Valjani nalazi slijede odabranu strict/advisory/ratchet politiku | Potrebna izvedba; zizmor ratchet blokiranje u CI |
| `check:openapi-breaking` | Javni API ugovor protiv obvezivanja prikvačenih događaja (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); zahtijevano mjerenje nije zatvoreno                                      | **Blokiranje pomoću --ratchet**                  |

#### Pokrivenost tajnim skeniranjem i Git povijest

`check:secrets` skenira ograničeni popis direktorija (`SECRET_SCAN_DIRS`) plus, u privremenom direktoriju, praćene datoteke u korijenu repozitorija. Popis uključuje `tests/` i `docs/`. Privremeni korijenski direktorij drži `node_modules/` i svaki drugi direktorij izvan hoda, tako da vrata ostaju unutar vremenskog proračuna posla. Regresijski test ne uspijeva kada se jedna od ovih lokacija izbaci iz skeniranja. Poznate lažne vrijednosti u testnim postavkama i primjerima dokumentacije pojedinačno su dopuštene u `.gitleaks.toml`, svaka sa svojim razlogom; nova vrijednost i dalje se računa kao nalaz.

Potpuna Git povijest je** ne** skeniran po rasporedu. Skeniranje radnog stabla CI pokriva sve gornje praćene lokacije, a `--staged` skeniranje prije uvrštavanja pokriva postupne datoteke svakog uvrštavanja, ali niti jedno ne zahtijeva povijesnu pokrivenost. Ponavljajući `gitleaks git` povijesni hod ponovno bi skenirao svaku povijesnu mrlju pri svakom izvođenju, trebao bi vlastitu osnovnu liniju za testne postavke čiji su se putovi promijenili otkako su počinjeni, i raste bez ograničenja kako povijest raste; taj tekući trošak nije prihvaćen za ova vrata. Ako postoji sumnja na curenje u povijesti, pokrenite `gitleaks git` lokalno prema zahvaćenom rasponu i rotirajte vjerodajnicu.

### Posao: `docs-sync-strict`

Pokreće se za dokumente ili promjene koda u dopuštenom PRs u `main` ili `release/**`. Blokovi se spajaju u slučaju kvara. Posao `docs-gates` u `quality.yml` također pokreće `check:docs-all` za te promjene.

| Skripta                        | Provjerava valjanost                                                                                                                                              | Blokiranje                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-vrata koja uzastopno pokreću 6 pod-vrata ispod                                                                                                               | Da                            |
| ↳ `check:docs-sync`            | dosljednost CHANGELOG i OpenAPI verzija, striktna `llm.txt` zrcala kada PR uređuje korijen i pune zrcalne provjere u načinu rada za izdavanje                     | Da                            |
| ↳ `check:docs-counts`          | Brojevi u prozi (brojevi pružatelja, brojanje migracija itd.). Dva načina: `pr` na značajci PRs, `release` drugdje — pogledajte "Izvedene vrijednosti" u nastavku | Da                            |
| ↳ `check:env-doc-sync`         | Svaka env var u `.env.example` je dokumentirana u tablici dokumenata, i obrnuto                                                                                   | Da                            |
| ↳ `check:deprecated-versions`  | Označava verzije eksplicitno pripisane OmniRoute (3.6.x i ranije). Ignorira datume.                                                                               | Samo sa `--strict`            |
| ↳ `check:doc-links`            | Interne veze za označavanje u dokumentima rješavaju stvarne datoteke (`[text]`/`(path)` obrazac)                                                                  | Da                            |
| ↳ `check:fabricated-docs`      | Rute, env vars, CLI naredbe, nazivi poveznica i staze datoteka navedeni u dokumentima postoje u bazi koda. Tvrda vrata preko `--strict`; soft-fail bez oznake.    | Da (putem `--strict` u CI)    |
| `check:cli-i18n`               | CLI `t()` ključevi postoje u `bin/cli/locales/en.json` (oba načina); pt-BR / zh-CN / zh-TW paritet sa `en.json` samo u načinu otpuštanja                          | Da                            |
| `check:openapi-coverage`       | OpenAPI specifikacija pokriva barem niz stvarnih ruta                                                                                                             | Da                            |
| `check:openapi-security-tiers` | Bilješke o sigurnosnoj razini u `openapi.yaml` su u skladu s klasifikacijama `routeGuard.ts`                                                                      | **Blokiranje (jednosmjerno)** |
| `check:openapi-routes`         | Svaki put u `openapi.yaml` rješava do pravog `route.ts` (anti-halucinacija)                                                                                       | Da                            |
| `check:docs-symbols`           | Svaka `/api/...` referenca u `docs/**/*.md` rješava pravi `route.ts` (anti-halucinacije)                                                                          | Da                            |
| `i18n translation drift`       | `docs/i18n/**` ogledala u odnosu `.i18n-state.json` — savjetovanje o PRs (ogledala se osvježavaju valom prijevoda), strogo na push i noću                         | **Savjetodavno** na PRs       |

#### Ogledala prijevoda su izvedene datoteke (PR način rada u odnosu na način izdavanja)

Prijevodni val (`docs/i18n-*` / `chore/i18n-*`, uključujući zakazani `i18n-mirror-refresh.yml`) i osvježavanje izdanja prepisuju prevedena zrcala i `.i18n-state.json`. Značajka PRs koja mijenja korijenski `llm.txt` također predaje svoje mehaničke kopije. Zrcalna vrata rješavaju svoj način rada kroz `scripts/check/lib/gateMode.mjs` ovim redoslijedom, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, zatim događaj Radnje. Lokalno pokreće zadani `release`.

- `check:docs-sync` pokreće svaku provjeru u načinu izdavanja. PR način rada provjerava package.json/OpenAPI verzije, korijenske CHANGELOG naslove i zamijenjene dokumente. Glavna grana deklarirana kao pisac prijevoda u `config/quality/derived-paths/*.json` u striktno izvodi obje zrcalne provjere. PR koji uređuje `llm.txt` ili njegove kopije pokreće strogu `llm.txt` provjeru, a PR koji uređuje prevedena CHANGELOG zrcala pokreće strogu CHANGELOG provjeru. Oba posla dokumenata koriste prvog roditelja spajanja Actions PR kao bazu razlika. Kada PR promijeni korijenski `llm.txt`, pokrenite `node scripts/i18n/sync-llm-mirrors.mjs` i pokrenite njegov izlaz s korijenskom promjenom. Za druge PRs provjera dosljednosti tolerira naslijeđeno `llm.txt` pomicanje kada svako zrcalo postoji, zadržava svoj `---` separator i nosi ili korijensko tijelo ili tijelo koje većina zrcala dijeli.
- `check:pr-derived-paths` dopušta te mehaničke kopije zajedno s korijenskom `llm.txt` promjenom kada predane kopije odgovaraju izlazu kopirnog uređaja iz osnovnih verzija, uključujući njihova zaglavlja lokalizacije. Ostali prijevodi slijede postojeća pravila izvedene obitelji.
- Pre-commit hook pokreće `check-docs-sync.mjs --mode=pr` jer obično lokalno izvođenje prema zadanim postavkama ima način otpuštanja, gdje bi ustajalo zrcaljenje naslijeđeno iz baze blokiralo svako sljedeće predanje dok se ne pokrene val prijevoda. Isto se pravilo primjenjuje na bilo koja vrata svjesna načina rada pokrenuta od strane Husky kuke, pri čemu kuka prolazi `--mode=pr` i izvodi u načinu rada za otpuštanje daju strogu presudu.
- Jedinični testovi zrcalnog sadržaja (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — način izdanja potvrđuje sve lokalne postavke. PR mod potvrđuje samo zrcala koja su aktualna s engleskim izvorom prema `.i18n-state.json` (raspršivanje cijele datoteke ili snimljeno raspršivanje odjeljka odjeljka koji test pini) i preskače zastarjela s razlogom. Provjere `target_hash` porijekla pokreću se za svaku lokalizaciju u oba načina. Svježina je po `##` plus razmak, jedinica `run-translation.mjs` hashira; dugačak odjeljak (inventar vrata ove datoteke je otprilike polovica toga) znači da svako uređivanje u njemu ostavlja ta zrcala ustajalima, a njihove tvrdnje u PR-modu preskaču do sljedećeg vala. Sidro koje engleski izvor više ne sadrži vraća se na usporedbu cijele datoteke.
- `i18n translation drift` — savjetovanje o PRs, striktno za push, nightly i the release cut, tako da se staro ogledalo ne može otpremiti u izdanju.

`scripts/i18n/sync-llm-mirrors.mjs` (također izvezen kao `syncLlmMirrors()`, sa `--dry-run`) prepisuje `llm.txt` zrcala u PR koji mijenja njihov izvor. Osvježavanje izdanja, val prijevoda i zakazani `i18n-mirror-refresh.yml` također ga pokreću. Zakazano osvježavanje otkriva naslijeđeno pomicanje s radom na suho i sinkronizira kopije prije `check:docs-all`.

Generira se dvanaest README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ih sve regenerira). Svaki ima jedinični test usporedbe bajtova (`tests/unit/docs/readme-*-svg.test.ts`, posao `test-unit`) koji ne uspijeva kada je predana datoteka ustajala u načinu izdavanja; u PR, `check:generated-artifacts` procjenjuje SVG PR uređuje, a pomak baze prepušta se osvježavanju izdanja (pogledajte [Generirane datoteke i izvedene osnovne linije](#generated-files-and-derived-baselines-written-at-release) ) — i `check:docs-counts` čitaju kanonske brojeve iz svojih `<text>` čvorova — zbog čega korak ocrtavanja čuva svaki ocrtani niz u datoteci kao nevidljiv `<text>`. Provjera SVG kanonskih brojeva čita datoteke navedene u `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`; tvrdnje o besplatnom zauvijek, unosu u katalog, ponavljajućem skupu i faktorima bodovanja također glase `promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Brojevi koje ovi generatori izvlače (ukupni iznos pružatelja, MCP alati, strategije usmjeravanja, besplatni zauvijek pružatelji, …) dolaze iz snimki činjenica `docs/reference/derived-facts.json` do `scripts/docs/readmeFacts.mjs`, a ne iz literala, tako da ponovno generiranje dijagrama na bilo kojoj grani reproducira predanu datoteku. `free-tier-budget.svg` izvlači svoje retke iz iste snimke (`code.freeTierBudget`, sažetak kataloga činjenica koji bilježi sonda), tako da promjena u `FREE_MODEL_BUDGETS` dolazi na karticu pri sljedećem osvježavanju umjesto da CI postane crvena.

### Izvedene vrijednosti: načini `pr` i `release` vrata

Značajka PR nikada ne zapisuje vrijednost koja ovisi o stanju svoje baze: dobavljač, migracija, MCP-alat i broj strategija, README SVG brojevi, snimka činjenica. Jedan korak ponovno izračunava sve njih, `npm run release:refresh-derived`, pokrenut izdanjem i noćnim izvedenim osvježavanjem PR. Tako** između izdanja baza dizajnom stoji iza živog koda** , a vrata ili test koji uspoređuju stablo sa živim kodom bili bi crveni na svakom PR nakon što bi brat ili sestra dodao davatelja. Vrata koja procjenjuju izvedene vrijednosti stoga rade u jednom od dva načina, razriješena pomoću `scripts/check/lib/gateMode.mjs` (prva utakmica pobjeđuje):

1. `--mode=pr|release` na naredbenom retku;
2. `OMNIROUTE_GATE_MODE` varijabla okruženja (`pr` ili `release`);
3. automatski, iz događaja GitHub Actions: `pull_request` čija glava nije `release/v*`, a `merge_group` ili push to `omni-queue/**` → `pr`; sve ostalo (push, raspored, otprema, izdanje PR `release/v* → main`, svako lokalno pokretanje) → `release`.

Što `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ne uspijeva u svakom načinu rada:

| Način rada | ne uspijeva                                                                                                                                                                                                                                                                                                                                                                                                                                   | Potrebne su žive činjenice |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release`  | Svaka provjera, stroga jednakost u odnosu na činjenice prikupljene iz stabla (ponašanje koje su vrata uvijek imala): ustajali broj, verzija, donja pokrivenost ili SVG broj je STRICT drift                                                                                                                                                                                                                                                   | Da                         |
| `pr`       | Samo ono što je promjena učinila razlikovalo se od PR baze s istim ekstraktorima zahtjeva: (1) upravljana vrijednost koja nije postojala u bazi za tu provjeru i datoteku ("PR je uredio upravljani broj — vrati redak u osnovni tekst"); (2) zahtijevana tvrdnja baza je odnesena, a glava izgubljena. Invarijante sadržaja za koje nisu potrebne činjenice rade kao u načinu izdavanja; provjere samo za izdavanje navedene su i preskočene | Ne                         |

Datoteke s uputama agenta nose** Ne** izvedeni broj uopće: `AGENTS.md`, `llm.txt` (i njegove `docs/i18n/*/llm.txt` kopije), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` i svaki `skills/*/SKILL.md` ukazuje na izvor (na primjer `ROUTING_STRATEGY_VALUES` u `src/shared/constants/routingStrategies.ts`) i umjesto toga na `npm run facts`. Invarijanta "Nema izvedenih brojanja (datoteka s uputama agenta...)" ne uspijeva brojati tamo (pružatelji, migracije, MCP alati i opseg, strategije usmjeravanja, faktori bodovanja, paketi načina) u oba načina, tako da osvježavanje izdanja nikada ne mora ponovno pisati datoteku s uputama.

U `pr` načinu rada ogranci pisaca mogu uređivati upravljane vrijednosti: `chore/derived-*` (noćno osvježavanje PR), `release/v*` i valove prijevoda `docs/i18n-*` i `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Skupine čekanja (`merge_group`, Mergify drafts, `omni-queue/**`) ne procjenjuju se ponovno: zbrajaju PRs vrata koja su već ocijenjena jedan po jedan.

Izlazni kodovi: `0` čisti · `1` STRICT drift (ili meki drift sa `--strict`) ili kršenje upravljane vrijednosti · `2` infrastruktura — činjenice koda nisu se mogle prikupiti (tsx sonda nije uspjela ili je isteklo vrijeme; vrijeme čekanja je `OMNIROUTE_FACTS_TIMEOUT_MS`, zadano 600 000 ms) ili, u CI, PR diff baza nije mogla biti razriješena. Izlaz 2 nikada nije razlika u dokumentaciji: ponovno pokrenite posao ili popravite okruženje.

Gdje radi svaki način:

| Gdje                                                                                                       | Način rada                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Značajka PR — `ci.yml` posao `docs-sync-strict`, `quality.yml` korak "Točnost dokumenata"                  | `pr` (automatski); posao prolazi bazu kao `BASE_SHA` i odjavljuje se sa `fetch-depth: 2`                                                                                                                    |
| `merge_group`, `omni-queue/**` kandidati, potpuni popis ulaza za spojni vlak                               | `pr`                                                                                                                                                                                                        |
| Otpuštanje PR (`release/v* → main`), guranja, planirana i ručna izvođenja                                  | `release`                                                                                                                                                                                                   |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                               | HARD stavke pokrenute sa `OMNIROUTE_GATE_MODE=pr` ("je li se baza slomila?"); DRIFT stavka `derived-refresh` pokreće `npm run release:refresh-derived -- --check` (strogi prikaz, nikad ne otvara base-red) |
| Izdanje (`/generate-release` faze 0a i 1; ožičenje vještina je zasebna promjena koju je odobrio vlasnik)   | `npm run release:refresh-derived` zapisuje izvedene datoteke; vlastite provjere izdanja PR a zatim se izvode u `release` modu                                                                               |
| `nightly-derived-refresh.yml` (dnevno, najviši `release/vX.Y.Z`, preskočeno pod oslobađanjem-zamrzavanjem) | `npm run release:refresh-derived -- --profile=nightly`; na diff-u drži ONE PR otvorenim iz `chore/derived-refresh`; nikad se ne spaja                                                                       |

Naredbe iza toga:

- `npm run facts` ispisuje svaki izvedeni broj kao JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` ispisuje jednu vrijednost, `--snapshot` čita predanu snimku umjesto živog stabla. Izlaz 2 kada se činjenice ne mogu prikupiti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ponovno izračunava izvedene datoteke u jednom prolazu, ovim redoslijedom (ID-ovi koraka za `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snimka), `docker-pulls`, `numbers` (plan prepisivanja ulaza za brojanje primijenjen na dokumente, zatim prenesen na njihova `docs/i18n/` zrcala), `readme-diagrams`, `skills` (generirani `SKILL.md`), `e2e-timings` (preskočeno do stabla isporučuje `syncE2eTimings`), `ui-keys` (orezuje ključeve `en.json` ispuštene i, sa `--rewritten-since=<ref>` — zadanim `origin/main` — ponovno stavlja u red čekanja engleske vrijednosti prepisane od posljednjeg izdanja; vrijednosti se prevode u istom izvođenju pomoću pozadine konfigurirane u okruženju ili u `.env` (`OMNIROUTE_TRANSLATION_*`, čitaju se samo ti ključevi) ili Google motorom. Bez pozadine nikada ne piše `__MISSING__` markere: profil izdanja ne uspije, noćni preskače tipke, a `--allow-untranslated` ih namjerno zapisuje), `llm-mirrors` i `verify-generated` (nakon pisanja, `check:generated-artifacts` i `check:agent-skills-sync` u načinu otpuštanja moraju proći; preskočeno u `--check` i kada ga `--only` izostavi; greška je izlaz 2). Korak `changelog` je uključivanje (`--with-changelog`, samo profil izdanja). `--profile=nightly` nikada ne dira zahtjev za verziju. Sa `-- --check` ne piše ništa i izlazi 1 kada bi se bilo koja datoteka promijenila ili upravljana vrijednost treba ručno urediti (navodi oboje); izlaz 2 na kvar infrastrukture. `--json` ispisuje rezultat kao JSON. Korak `docker-pulls` zbraja brojeve povlačenja `diegosouzapw/omniroute` i `cheaperinference/omniroute` na Docker Hub i piše formatiranu značku u `docs/badges/docker-pulls.json`. Korak se preskače u `--check`, a osvježavanje se nastavlja s netaknutom postojećom datotekom značke ako zahtjev Docker čvorišta ne uspije.
- `docs/reference/derived-facts.json` je snimka činjenica posljednjeg osvježavanja. Samo refresh to piše. Generatori README SVG ga čitaju, a jedinični testovi PR-vremena uspoređuju predane dokumente i generirane datoteke s njim — nikada s živim kodom. Jedinstvena živa usporedba paketa je "osvježavanje izdanja zatvara ciklus" u `tests/unit/check-docs-counts-sync.test.ts`: sa živim činjenicama, plan ponovnog pisanja osvježavanja primijenjen u memoriji ne ostavlja STRICT pomake koje ne prijavljuje, a ponovno planiranje ne mijenja ništa.

Za lokalnu reprodukciju (lokalno izvođenje zadano je `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez razrješive baze (bez `BASE_SHA`/`BASE_REF`, bez lokalnog `origin/release/v<version>`) lokalno pokretanje `pr` ispisuje upozorenje i preskače diff umjesto da ne uspije.

### Posao: `i18n-ui-coverage`

| Skripta                             | Provjerava valjanost                                                                                                                                                                                       | Blokiranje                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (umetnuti) | UI i18n ključna pokrivenost je ≥ 65%                                                                                                                                                                       | Da (oba načina)            |
| `check:ui-icu`                      | Svaka poruka svakog UI kataloga kompilira se sa `IntlMessageFormat`                                                                                                                                        | Da (oba načina)            |
| `check-ui-value-drift` (umetnuti)   | Prepisani engleski** vrijednost** ne ostavlja za sobom ustajali prijevod                                                                                                                                   | Da (samo način otpuštanja) |
| `check-new-key-coverage` (umetnuti) | A** novi** Engleski ključ se prevodi u svakom lokalitetu — a `__MISSING__:` marker se odbija                                                                                                               | Da (samo način otpuštanja) |
| `check-key-completeness` (umetnuti) | Svaki UI katalog (i, sa `--catalog=cli`, svaki CLI katalog) nosi točno skup ključeva svog `en.json`; u `pr` modu, svaki katalog koji je PR promijenio prema sebi u bazi spajanja                           | Da (oba načina)            |
| `check-translation-ratio`           | Omjer stvarnog prijevoda po lokalitetu (identičan engleskom / rezervirano mjesto / nedostajući listovi izvan popisa dopuštenih) ne smije premašiti `config/quality/i18n-translation-baseline.json` + slack | Da (samo način otpuštanja) |

Treba `fetch-depth: 0` — vrata za pomicanje vrijednosti diff `en.json` u odnosu na bazu spajanja.

**Dva načina (od 13.11.2026.).** Značajka PR dodaje ili prepisuje ključeve u `en.json` (i `bin/cli/locales/en.json`) i ne dotiče nijednu drugu lokalizaciju; `check:pr-derived-paths` (posao `pr-test-policy`, obitelj `config/quality/derived-paths/translation.json`) ne radi značajku PR koja radi. Ostale lokalizacije se dovršavaju jednom po izdanju pomoću `release:refresh-derived`, koji poziva `syncUiKeys()` u `scripts/i18n/sync-ui-keys.mjs` (dodavanje ključeva koji nedostaju, uklanjanje ispuštenih, označavanje prijevoda prepisanog engleskog sa `rewrittenSinceRef`, prijevod), ili valom prijevoda. Vrata čitaju način rada iz `scripts/check/lib/gateMode.mjs`: u `pr` načinu rada (značajka PRs, `merge_group`, `omni-queue/**`) vrata načina rada za otpuštanje iznad ispisuju `SKIP reason=pr-mode` i izlaze 0; u `release` modu (izdanje PR, gura na `main`, `workflow_dispatch`, lokalno radi) su strogi kao i prije, a na izdanju PR oni koji su svjesni diff-a dobivaju `BASE_REF=origin/main`, tako da ocjenjuju svaki ključ koji je ciklus dodao ili prepisao. Pregledajte lokalno PR presudu s `--mode=pr`.

PR koji i dalje mijenja lokalne kataloge u `pr` modu (val prijevoda, osvježavanje izdanja, popravak samo za prijevod) se ne preskače: `check-key-completeness` procjenjuje svaki katalog koji je promijenio u odnosu na isti katalog na bazi spajanja (`scripts/i18n/lib/touched-catalogs.mjs`) i ne uspijeva na ključu koji je katalog izgubio, ključu `en.json` nedostaje, stvarnom prijevodu pretvorenom u `__MISSING__:` marker ili u engleski tekst ili vrijednosti koja više ne interpolira placeholders/tags engleskog niza PR nije dodirnuo. Novi katalog u PR mora sadržavati cijeli set `en.json` ključeva. To pokriva, za kataloge koje PR dodiruje, ono što bi omjer i CLI-paritetna vrata vidjeli.

Jedinični testovi pariteta lokalizacije (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) slijede iste načine kroz `tests/_helpers/localeParityMode.ts`: u načinu `pr` preskaču tvrdnje o paritetu ključa i ostavljaju izdanju osvježiti paritet rezerviranog mjesta ključeva čiji se engleski promijenio od baze spajanja (svaki ključ kada ga plitka provjera posla jediničnog testa ne može pročitati). Taj pomagač je** samo** odobreni način uvjetnog preskakanja: `check:test-masking` broji `.skip(` i `{ skip: true }`, ali ne i izračunati `{ skip: "<reason>" }` koji vraća, tako da `tests/unit/locale-parity-mode.test.ts` pričvršćuje popis testova kojima je dopušteno koristiti — dodavanje jednog je pregledano uređivanje na taj popis.

#### `check-ui-value-drift` — stale-translation gate

Hvata jednu i18n regresiju koju druga vrata strukturalno ne mogu vidjeti: engleska vrijednost je prepisana, a prijevodi izvedeni iz _prethodnog_ engleskog ostaju iza, tako da korisnici koji nisu engleski nastavljaju čitati samouvjereno sročenu, sada pogrešnu kopiju.

Ovo je stvarno poslano. `oauthModal.googleOAuthWarning` je ponovno napisan kada je sletio pomoćnik za prijavu Antigravity (#5203);** 39 od 43 mjesta** zadržao tekst koji operaterima govori da "kopiraju cijeli URL i zalijepe ga ispod" — tijek koji se ne može dovršiti za tog pružatelja usluga. Prošlo je nezapaženo do #8463 jer:

- `sync-ui-keys` samo zatrpava ključeve koji su** odsutan** , nikada one koje jesu** mokraća** ;
- `check-ui-keys-coverage` broji _prisutnost_ ključa, tako da se zastarjeli prijevod ocjenjuje kao pokriven;
- `check-translation-drift` prati `docs/i18n/<locale>/**.md` dokumentaciju zrcala — nikad ne čita `src/i18n/messages/*.json`. Radi u poslu `docs-sync-strict`: savjetodavno na PRs, strogo na push i noću; prevoditeljski val osvježava ogledala, a ne značajka PR.

**Svjestan razlike, nije podržan osnovnom linijom.** Uspoređuje `en.json` na bazi spajanja s radnim stablom; za svaki ključ čija se engleska vrijednost promijenila, svaka lokalizacija koja još uvijek sadrži nedirnuti prijevod je zastarjela. Ovo namjerno** zamrzava već postojeći dug** — a diff ne može otkriti s kojeg je starog engleskog došao dugogodišnji prijevod, tako da vrata prosuđuju samo ono što trenutna promjena dotiče. Alternativa (bazna linija raspršivanja po ključu) koštala bi ~ 600 KB generiranu datoteku, 3 × najveću postojeću osnovnu liniju, bućkanje na svakom i18n PR.

Dva načina da ga zadovoljite:

1. ažurirati zahvaćene prijevode, ili
2. postavite ih na `__MISSING__:<new english>` — vrijeme izvođenja zatim poslužuje ispravljeni engleski (`src/i18n/request.ts::deepMergeFallback`, #7258) i redove čekanja za prijevod.

Ako je niz** značenje** promijenio, radije** preimenovanje ključa** : novi ključ ne može naslijediti zastarjeli prijevod. To je obrazac koji se koristi #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izlazi 0 sa `SKIP reason=base-unresolved` kada se osnovni katalog ne može pročitati (plitki klon bez baze ref), zrcaljenje `check-openapi-breaking`. Samo način otpuštanja: značajka PR prepisuje engleski i tu se zaustavlja; osvježenje izdanja označava prijevode koje je ostavilo iza sebe (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isto `findStaleTranslations`).

### Posao: `i18n`

Potpuna i18n validacijska matrica (jedan posao po lokalitetu). Cijeli posao je savjetodavni.

| Skripta                         | Provjerava valjanost                | Blokiranje                                                   |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------ |
| `validate_translation.py quick` | Cjelovitost prijevoda po lokalitetu | **Savjetodavno** (`continue-on-error: true` na cijeli posao) |

### Posao: `pr-test-policy`

Radi samo na zahtjevima za povlačenje.

| Skripta                | Provjerava valjanost                                                                                                                    | Blokiranje |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs koji mijenja proizvodni kod u `src/`, `open-sse/`, `electron/` ili `bin/` mora uključivati ili ažurirati testove (tvrdo pravilo #8) | Da         |
| `check:test-masking`   | Promijenjene testne datoteke ne smanjuju broj neto tvrdnji niti dodaju `assert.ok(true)` tautologije                                    | Da         |
| `check:pr-evidence`    | PR tijelo navodi test/VPS dokaze za promjenu (mehanizira Hard Rule #18 greppingom PR prose — fragile, pogledajte Backlog)               | Da         |

### Posao: `test-vitest`

Trči nakon `build`. Blokovi se spajaju u slučaju kvara.

| Suite            | Provjerava valjanost                                     | Blokiranje                                                                                                         |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | MCP poslužitelj, autoCombo, predmemorija — vitest runner | Da                                                                                                                 |
| `test:vitest:ui` | UI komponente testovi — vitest runner                    | **Blokiranje** — već postojeći kvarovi izričito su isključeni u `vitest.config.ts`; novi neuspjesi propadaju posao |

### Posao: `test-doc-pinned`

Izvodi se na zahtjev za povlačenjem bez koda koji mijenja dokumente ili kataloge poruka (`code != 'true'` i `docs == 'true'` ili `i18n == 'true'`). Blokovi se spajaju u slučaju neuspjeha (uvjet pristupa `pr-without-code`, koji odražava `if` posla).

Takav PR preskače poslove jedinice, Vitest i integracije, ali neki testovi čitaju dokument ili katalog kao datoteku (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 2026-11-28 izvodili su se samo u paketu omni-queuea, gdje je PR dokumenata koji je pokvario jedan cijeli niz pretvorio u crveno.

| Skripta                                       | radi                                                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navodi praćene testne datoteke koje imenuju promijenjeni dokument ili katalog ili direktorij koji ga sadrži                            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pokreće taj popis s naredbama `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, čitanje iz `package.json` |

Promijenjene datoteke se čitaju iz predaje spajanja zahtjeva za povlačenjem, prvi roditelj protiv spajanja (`git diff --name-only --no-renames HEAD^1 HEAD`): ono što PR mijenja na vrhu osnovnog savjeta, s obje staze preimenovanja. Posao ne imenuje nijedan događaj SHA i ne dohvaća ništa, a ne uspijeva ako odjava nije spajanje s dva roditelja.

Test imenuje datoteku literalom staze, uvozom (relativnim, ili preko `@/` i `@omniroute/open-sse/` aliasa) ili predloškom s interpolacijom, čiji se statički direktorij broji (`docs/i18n/${locale}/...` imena `docs/i18n`). Slijedi jedna razina pomoćnika: ne-testni modul pod `tests/` ili `scripts/` koji imenuje promijenjenu datoteku pričvršćuje svaki test koji je uvozi ili imenuje njen put. Odabir griješi na strani izvođenja testa. Datoteka koju niti jedan paket ovog posla ne prikuplja (specifikacija e2e, test potpaketa) navedena je u sažetku posla i nije pokrenuta.

Prazan odabir završava posao prije bilo kakve instalacije. S kodom u diffu posao preskače: jedinica, Vitest i integracijski poslovi pokreću svaki test.

Ono što odabir još uvijek ne može vidjeti, pa se i dalje izvodi samo u paketu:

- dokument do kojeg se dolazi preko dva ili više pomoćnih modula (pomoćnik pomoćnika);
- dokument koji čita skripta koju test pokreće bez imenovanja putanje skripte kao literala ili modula pod `src/` ili `open-sse/` koji test uvozi.

### Noćni tijek rada (planirani, savjetodavni)

Oni rade na cron rasporedu (i `workflow_dispatch`), nikad na PRs. Svi su savjetodavni.

| Tijek rada             | Provjerava valjanost                                                                                                                                          | Blokiranje       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | testovi svojstava brze provjere s nasumičnim početnim + velikim brojem pokretanja                                                                             | **Savjetodavno** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                         | **Savjetodavno** |
| `nightly-llm-security` | promptfoo injection guard (blokiranje) + garak sonde (preskočeno bez tajne pružatelja)                                                                        | **Savjetodavno** |
| `nightly-schemathesis` | OpenAPI ugovorni fuzzing (shemateza) protiv živog OmniRoute koji koristi `docs/openapi.yaml` — površine kršenja specifikacija / neobrađenih 500s (faza 8 B.4) | **Savjetodavno** |
| `nightly-mutation`     | Strykerov rezultat testiranja mutacija preko brze jedinice — preživjeli mutanti površinski slabi tvrdnje                                                      | **Savjetodavno** |
| `nightly-compat`       | Matrica kompatibilnosti motora čvorova u podržanim `engines.node` rasponima                                                                                   | **Savjetodavno** |

Release-Green (`nightly-release-green.yml`) također pokreće `check:fresh-install-natives` u svojim planiranim pretraživanjima, nikad na push. Rješava naše deklarirane ovisnosti na način na koji to radi `npm install -g omniroute`, bez naše datoteke zaključavanja ili `overrides`, i ne preuzima nikakav paket. Izvorni paket koji rješava nekoliko verzija je HARD. Naveden je samo izvorni paket noviji od `package-lock.json`. Kada npm ne riješi, stavka se prijavljuje kao DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` zadržava `ci.yml`, `preview-artifact.yml`, Release-Green i `preflight-build.sh` na paketu koji `npm-publish.yml` isporučuje: iste skripte koje mijenjaju njegov sadržaj, istim redoslijedom, i iste opcije pokretanja. `check:pack-boot` generira CLI naredbe za vlastiti paket i zatim vraća predane datoteke.

Osnovne linije izvedbe (hrpa, TTFB, vrijeme izrade) se bilježe, a ne usmjeravaju: pogledajte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza brzine (2026-08-30 → v4.0 LTS): svaka osnovna linija olabavljena za 20%

Odluka vlasnika (2026-08-30): do modularizacije v4.0, brzina dostave važnija je od zadržavanja duga. Svaki** numerički** osnovna linija zapornice je olabavljena za 20% u jednom prolazu koji se može revidirati, a faza je deklarirana u `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Što se promijenilo                                                                                                                                                                               | Gdje                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — niže-je-bolje broji × 1.2, više-je-bolje postoci ÷ 1.2 (zadržano je podnožje pokrivenosti 60, `eslintErrors` ostaje 0, `eslintWarnings` 0 → 20% broja zamrznutog suzbijanja) | `quality-baseline.json` (`_relax_velocity_2026_08_30` popis bilješki svaki prije → poslije)            |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                 | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, svaki `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                             | `file-size-baseline.json`                                                                              |
| po datoteci / po TS kodu se računa × 1.2                                                                                                                                                         | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                              | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` postaje savjetodavna dok `_policy.requireTighten === false`                                                                                                                  | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| noćna `bank-ratchet-shrinks` pauza (skupio bi izmjereno smanjenje i poništio prostor za glavu)                                                                                                   | `.github/workflows/nightly-release-green.yml`                                                          |

Popisi dopuštenih (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) su** ne** proračune i nisu dirani. vrata politike Pass/fail (tajne, pravila SQL, ugovor docs/env, paritet i18n, jedinični testovi) su nepromijenjeni — crveni test i dalje je crveni test.

**Alati**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednokratno opuštanje (`scripts/quality/relax-baselines.mjs`); odbija dvaput trčati s istom notom.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mjeri svaku numeričku kapiju na način na koji to čini CI i ispisuje preostali prostor za glavu po kapiji (`scripts/quality/baseline-headroom.mjs`). Noćni `baseline-headroom` posao objavljuje tablicu u sažetku izvođenja tijeka rada i učitava svoje JSON/Markdown izvješće kao `baseline-headroom-<run_id>`, zadržava se 90 dana. Upozorenje i kritični redovi identificiraju vrata unutar 10% od njihove granice ili već preko nje. Pregledajte ova izvješća kao rano upozorenje za potrošnju proračuna; pregledati `_rebaseline_*` bilješke vrata koja su prekršila. Posao više ne stvara niti ažurira trajni problem; #12149 čuva raniju povijest izvješća.

**Način novog koda (Clean-as-You-Code) — od 2026-08-30, samo PR brzi put**

Na `pull_request` događajima `quality.yml` prosljeđuje `--base-ref <PR base SHA>` u `check:file-size`, `check:complexity-ratchets` i `check:dead-code`. Za `check:complexity-ratchets` i `check:dead-code` vrata uspoređuju HEAD s bazom spajanja** ograničeno na datoteke koje je PR dotaknuo** (`scripts/check/newCodeMode.mjs`: baza za spajanje materijalizirana je u `git worktree` za bacanje, ESLint/knip se izvodi tamo i na HEAD, brojevi po datotekama se razlikuju):

- **blokiranje** — PR je dodao cyclomatic/cognitive kršenja ili mrtve izvoze u datotekama koje je promijenio (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` u dnevniku);
- **savjetodavni** — globalni ukupni iznos u odnosu na zamrznutu osnovnu liniju. Naslijeđeni drift nikada ne opterećuje nedužni PR; pomak se ponovno zamrzava pri usklađivanju otpuštanja i nadzire zadatak prostora za visinu.

`check:file-size` koristi bazni ref prema vlastitim uvjetima (`scripts/check/check-file-size.mjs`, #8522): provjerava svaku izvornu i testnu datoteku u stablu, čita broj redaka svake od njih na bazi PR pomoću `git show` i ne uspije datoteku samo kada pređe gornju granicu osnovne linije (`frozen` / `testFrozen` ili `cap` / `testCap` za datoteku izvan osnovne linije) i osnovne veličine. Datoteka koja je već lebdjela na bazi stoga nikad ne crveni nevini PR.

`check:boundary:ratchet` primjenjuje isto pravilo na svoj pojedinačni broj (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): na PR događaje i `quality.yml` brza vrata i `ci.yml` lint posao prolaze PR bazu SHA, osnovno predavanje se mjeri iz `git archive` izvoza, a PR ne uspije samo kada njegov `open-sse → src` broj rubova premaši veći od `metrics.boundaryOpenSseToSrc` i broja na bazi. Prijavljuje se osnovno pomicanje iznad stropa (`base drift herdado`) , ali nikad ne prikazuje nevini PR; push → main zadržava apsolutnu gornju granicu, a nerazrješiva baza SHA vraća se na nju uz upozorenje. Kod relativnog neuspjeha, pristupnik ispisuje do deset uvoznih rubova koji su odsutni u bazi kao `[boundary] new edge: <from> → <to>` prije presude i izvješćuje koliko ih je izostavio. U GitHub radnjama, svaki navedeni rub također proizvodi bilješku o pogrešci, povezanu s datotekom za uvoz kada njezina putanja stane unutar ograničenja prikaza od 200 znakova i ne sadrži naslijeđenu oznaku naredbe tijeka rada `##[`.

Kandidat za omni-queue (puskanje na `omni-queue/**`, pogledajte [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) dobiva isti tretman kao zahtjev za povlačenjem: oba tijeka rada prosljeđuju bazu kandidata (`needs.changes.outputs.candidateBase`) kao `--base-ref`, a `check:ts7-diagnostics-ratchet` također radi protiv nje. Za dva vrata s novim kodom baza za usporedbu je sam SHA, a ne prvi roditelj gornjeg predanja spajanja, tako da se procjenjuje svaki zahtjev za povlačenjem serije.

`workflow_dispatch` radi, zeleno brisanje izdanja i noćni posao visine nemaju PR bazu i zadržavaju apsolutnu (globalnu) usporedbu. Pokrivenost, umnožavanje i pokrivenost tipa za sada ostaju globalni (njihovi alati ne proizvode jeftinu razliku po datoteci) — kandidati za isti tretman.

**Zatvaranje faze na v4.0 (LTS = čvršće nego prije, ne "povratak u normalu")**

1. Na čistom `release/v4.0.0` savjetu: `npm run quality:headroom --json` za evidenciju, zatim `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — vrata svake provjere tipa svaka osnovna linija pada na izmjerenu vrijednost.
2. Izbrišite `_policy` iz `quality-baseline.json` (ponovno aktivirajte `--require-tighten` i noćno bankarstvo), vratite `THRESHOLD = 36` (ili viši) u `check-openapi-coverage.mjs`.
3. Zategnite preko mjere gdje se modularizacija isplatila: veličina datoteke `cap` natrag na 1000 (ili 800), podovi pokrivenosti + 5, mrtvi izvozi 0 za modularizirane pakete.

## Osnovna vrijednost ratcheta (`quality-baseline.json`)

Ratcheting engine (`scripts/quality/check-quality-ratchet.mjs`) čita `quality-baseline.json`
i uspoređuje ga sa svježe prikupljenim `quality-metrics.json`. Svaka metrika koja nazaduje
izvan svojeg epsilona uzrokuje neuspjeh izgradnje. U `ci.yml` engine se pokreće dvaput, na
međusobno nepovezanim dijelovima osnovne vrijednosti: `--only coverage.` u `test-coverage` i
`--except coverage.` u `quality-gate` (pogledajte
[Coverage ratchet pokreće se u `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Trenutno praćene metrike:

| Metrika               | Smjer  | Značenje                              |
| --------------------- | ------ | ------------------------------------- |
| `eslintWarnings`      | `down` | Broj ESLint upozorenja ne smije rasti |
| `coverage.statements` | `up`   | Pokrivenost naredbi ne smije padati   |
| `coverage.lines`      | `up`   | Pokrivenost linija ne smije padati    |
| `coverage.functions`  | `up`   | Pokrivenost funkcija ne smije padati  |
| `coverage.branches`   | `up`   | Pokrivenost grana ne smije padati     |

Za ažuriranje osnovne vrijednosti nakon stvarnog poboljšanja:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Zastavica `--update` zapisuje trenutačno izmjerene vrijednosti u `quality-baseline.json`.
Evidentiranje poboljšanja dio je rada na izdanju/noćnog rada, a ne rada na PR-u značajke:
`--require-tighten` (Faza 6A.5) neupisano poboljšanje označava kao neuspjeh samo u načinu rada
izdanja (push, raspored, PR izdanja, lokalna pokretanja). U PR-u značajke (način rada vrata
`pr`) ispisuje poboljšanje kao informaciju i prolazi; regresija uzrokuje neuspjeh u oba načina.
Tijekom faze ubrzanja savjetodavan je svugdje (`_policy.requireTighten: false`). Pogledajte
[Generirane datoteke i izvedene osnovne vrijednosti zapisane pri izdanju](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: učestalost osvježavanja i ručno pokretanje

**Opseg.** Na zahtjevu za povlačenje (`CODEQL_RATCHET_SCOPE: auto` u `ci.yml` → `quality-gate` i
`quality.yml` → `lint-guard`) vrata procjenjuju što PR uvodi: otvorena CodeQL upozorenja iz
vlastite analize PR-a (`refs/pull/N/head`, pri vršnoj predaji) čiji broj upozorenja nije otvoren
na osnovnoj grani. Neuspjeh se događa samo kada PR uvede barem jedno upozorenje i broj na osnovi
uvećan za uvedena upozorenja premaši `metrics.codeqlAlerts.value`. Čeka do
`CODEQL_RATCHET_WAIT_SECONDS` (900 u oba tijeka rada; `--wait` ima prednost pred njim), uz
dohvaćanje svakih 60 s, na analizu vršne predaje. Pogreška 5xx ponavlja se jednom. Ako nema
analize ili se dogodi druga pogreška API-ja, vraća se na opseg izdanja u nastavku i to navodi u
zapisniku. Kada je osnovni broj već iznad ograničenja, opseg PR-a ispisuje napomenu
`::warning` ("release over the CodeQL ceiling: N > M") na provjeri PR-a, bez neuspjeha PR-a.
Presudu PR-a možete lokalno reproducirati naredbom
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Gdje opseg izdanja blokira.** Opseg izdanja uspoređuje otvorena upozorenja zadane grane s
ograničenjem. Blokira samo pushove na `main`: `ci.yml` i `quality.yml` pri pushu se pokreću samo
za `main` i `omni-queue/**`, korak ima `continue-on-error` za kandidata omni-queue, a
Release-Green to bilježi kao stavku DRIFT, koja nikad ne otvara base-red. Dakle, prije `main`,
izdanje iznad ograničenja ništa ne blokira: dva PR-a koja svaki dodaju po jedno upozorenje osnovi
s 5 upozorenja oba prolaze, a izdanje doseže 7 bez crvene provjere, uz samo `::warning` na
kasnijim PR-ovima. Neobavezna opcija
`validate-release-green.mjs --codeql-hard` (zadano isključena; odluka vlasnika) čini izmjereni
broj iznad ograničenja HARD, pa otvara problem base-red koji zadržava spajanja. Preskočeno
mjerenje ostaje DRIFT. Njeno uključivanje u `nightly-release-green.yml` također zahtijeva
`security-events: read` i `GH_TOKEN` u koraku provjere. Bez njih ratchet preskače mjerenje, a
stavka prijavljuje "not measured".

Opseg izdanja čita **stanje repozitorija, osvježeno prema rasporedu — ne za svaki PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` prijavljuje
`state: configured`, `schedule: weekly`: GitHubovo skeniranje putem zadane postavke, a ne
analizu pri svakom pushu. Posljedica: nakon spajanja PR-a koji ISPRAVLJA upozorenja, opseg
izdanja i dalje čita stari, viši broj sve dok se ne pokrene sljedeće planirano skeniranje.
Otvoreni PR-ovi procjenjuju se u opsegu PR-a, pa ih zastarjeli broj izdanja više ne označava
crvenima.

**Ručno osvježavanje**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ponovno pokreće
analizu i ponovno objavljuje upozorenja u roku od nekoliko minuta. Najprije pročitajte
`.github/workflows/codeql.yml` — njegovo zaglavlje objašnjava da je samo za
`workflow_dispatch` **jer je u sukobu s GitHubovom "default setup"** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). Ponovno
uspostavljanje okidača `push`/`pull_request`/`schedule` najprije zahtijeva **radnju vlasnika**:
Settings → Code security → CodeQL: Default → Advanced. Nemojte dodavati okidač `schedule:` bez
tog prebacivanja — to će samo proizvesti neuspješna pokretanja.

**Pooštrite osnovnu vrijednost nakon smanjenja broja** — `node scripts/check/check-codeql-ratchet.mjs
--update` zapisuje novi izmjereni broj u `quality-baseline.json` →
`metrics.codeqlAlerts.value`, tako da ratchet ne dopušta neprimjetno vraćanje regresije na staro
ograničenje. Primjer (2026-09-02/03): PR #12502 ispravio je 7 stvarnih upozorenja
(13 → 6 izmjerenih otvorenih); PR #12530 pooštrio je zamrznutu osnovnu vrijednost s 11 → 6 kako
bi odgovarala; preostalih 6 zatim je odbačeno uz obrazloženje za svako upozorenje, čime je broj
otvorenih smanjen na 0.

**Odbacivanje je odluka operatera (Strogo pravilo #14)** — nikad ne odbacujte CodeQL upozorenje
bez bilježenja tehničkog obrazloženja u komentaru odbacivanja: `won't fix` za zahtjev
uzvodnog protokola, `used in tests` za testnu fiksnu instancu, `false positive` za lažno
pozitivno upozorenje koje CodeQL ne može vidjeti (presedan:
`docs/security/ERROR_SANITIZATION.md`).

---

## Pravila ponavljanja testova (WS5.4, v3.8.49)

Ponavljanje se primjenjuje po pokretaču, nikad globalno — globalno ponavljanje pretvara stvarne regresije
u nevidljive slučajne pogreške:

| Pokretač         | Pravilo                                                                                                                           | Zašto                                                                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` samo u CI-ju, uz `trace: on-first-retry`                                                                             | Vremensko ponašanje preglednika/mreže doista je nedeterminističko; svako ponavljanje s tragom pretvara slučajnu pogrešku u dijagnosticirani artefakt |
| Vitest           | BEZ globalnog ponavljanja. Dokazano nestabilan test dobiva eksplicitno ponavljanje po testu (vidljivo u diffu, pregledano u PR-u) | Popis karantene ostaje u repozitoriju, nikad neproziran                                                                                              |
| node:test (unit) | BEZ ponavljanja, ikad                                                                                                             | Nestabilan jedinični test greška je u testu — popravite ga, nemojte ga ponovno pokretati                                                             |

Ciljni SLO-ovi nakon što telemetrija slučajnih pogrešaka bude dostupna (WS5.2/5.3): <1% stopa slučajnih pogrešaka po testu
(„popravi odmah” prag), ≥95% stopa prolaznosti po cjevovodu. Referentne vrijednosti iz industrije —
ponovno ih kalibrirajte prema vlastitim mjerenjima.

## Odstupanje zapinjača na razini izdanja (WS5.5, v3.8.49)

Kada zapinjač (veličina datoteke, složenost, eslint upozorenja) nazaduje na ČISTOM vrhu izdanja
— tj. KOMBINACIJA spajanja uzrokuje regresiju, a nijedan pojedinačni PR ne reproducira
regresiju na vlastitoj grani — popravak je odgovornost **voditelja izdanja, jednom, na
grani izdanja**: prednost dajte izdvajanju/refaktoriranju; ponovno postavite referentnu vrijednost samo uz dokumentirani
zapis obrazloženja. Nikada ne prebacujte kombinirano odstupanje na PR doprinositelja i nikada
ne postavljajte ponovno referentnu vrijednost za svaki PR (time se skrivaju stvarne regresije). Najprije razlučite uzrok: reproducirajte
neuspjeh na čistom vrhu u probnom radnom stablu prije nego što pretpostavite da ga je uzrokovao vaš PR.

## Generirane datoteke i izvedene osnovne vrijednosti (zapisane pri objavi)

Plan 2026-11-13 („izvedeni brojevi i tekstovi razrješavaju se tek pri objavi“): PR značajke mijenja
**izvor** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog vještina, katalog besplatne razine,
novu e2e specifikaciju. Ne regenerira datoteke izračunate iz tog izvora i ne zapisuje izmjereno poboljšanje u osnovnu
vrijednost. Te se datoteke ponovno zapisuju jednom, osvježavanjem izdanja (`release:refresh-derived`) ili noćnim PR-om za
osvježavanje. Prije toga svaki je povezani PR sadržavao vlastitu regeneriranu kopiju i dolazio u sukob sa sljedećim
spajanjem (2026-11-13: 30 od 321 otvorenog PR-a ponovno je zapisalo `PROVIDER_REFERENCE.md`, a 26–28 ponovno je
zapisalo dijagrame README datoteka).

**Zaštita.** `check:pr-derived-paths` (zadatak `pr-test-policy`) neuspješno završava PR značajke koji dotiče
datoteku iz obitelji u `config/quality/derived-paths/`:

| Obitelj     | Datoteke                                                                                                                                                                                                                                                                  | Ponovno zapisuje                                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvanaest generiranih SVG-ova README datoteke; `skills/*/references/**`; datoteke `SKILL.md` koje nemaju prilagođeni blok | `release:refresh-derived` (činjenice, docker-pulls), `node scripts/release/reach-facts.mjs` (noćno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                         | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                       |

Autori (`release/v*`, `chore/derived-*` i `chore/bank-ratchet-*` za osnovne vrijednosti) izuzeti su; izuzeti su i
PR-ovi koji mijenjaju samo jednu obitelj zajedno s njezinim pratećim datotekama (za `generated`: skripte generatora,
njihovi testovi, ulazi za vještine agenata — `src/shared/constants/agentSkills.ts`, ručno napisani dokumenti u
`skills/**`, `docs/openapi.yaml` — i `changelog.d/**`), primjerice promjena rasporeda heroja s regeneriranim SVG-om
ili ispravak vještine čiji test čita regenerirane datoteke `SKILL.md`. Datoteka `SKILL.md` s ručno napisanim blokom
`<!-- skill:custom-start -->` nije dio obitelji: njezin prilagođeni blok ostaje urediv uz značajku.

Čišćenje siročadi također se ne procjenjuje prema obiteljima: PR može izbrisati
`docs/i18n/<locale>/<doc>` kada je početna točka spajanja sadržavala tu zrcalnu datoteku, a `<doc>` više ne postoji u
glavi PR-a, te može urediti `.i18n-state.json` samo kako bi uklonio takve dokumente iz `sources`. Zaštita navodi te
datoteke pod `orphan-cleanup`. Brisanje zrcalne datoteke dokumenta koji još postoji i dalje je kršenje: nijedan drugi
cjevovod ne prati to stanje, a zrcalne datoteke `llm.txt` i `CHANGELOG.md` imaju vlastite autore.

**Provjere, prema načinu rada pristupnika** (`scripts/check/lib/gateMode.mjs`; pomoćnik
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                                             | `release` (push, schedule, release PR, local)                                                   | `pr` (feature PR, queue batch)                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                                         | svaka vještina mora biti jednaka izlazu generatora                                              | samo vještine čiji generirani tekst (izvan prilagođenog bloka) ili `references/` PR uređuje; inače `SKIP reason=pr-mode`                                                                                                                 |
| `check:generated-artifacts` (README SVG-ovi + e2e mjerenja vremena; potrebna je potpuna povijest) | svaki SVG jednak je rezultatu svojeg generatora; svaka specifikacija ima zapis mjerenja vremena | samo artefakti koje PR uređuje; ostali `SKIP reason=pr-mode`; bez osnovne razlike → svaki se artefakt procjenjuje (siguran neuspjeh)                                                                                                     |
| Testovi usporedbe bajtova README SVG-ova (`tests/unit/docs/readme-*-svg.test.ts`)                 | svaki SVG                                                                                       | samo SVG koji PR uređuje, kada se osnovna verzija može razriješiti; `test-unit`-ova plitka odjava PR-a nema osnovnu verziju, pa se test ondje preskače uz `SKIP reason=base-unresolved`, a `check:generated-artifacts` provodi usporedbu |
| Potpunost e2e mjerenja vremena (`tests/unit/balance-e2e-shards.test.ts`)                          | svaka specifikacija ima zapis                                                                   | isto pravilo kao za SVG testove (nova specifikacija pokreće se sa srednjom težinom)                                                                                                                                                      |
| `check-quality-ratchet.mjs --require-tighten`                                                     | nepoloženo poboljšanje uzrokuje neuspjeh (osim `_policy`)                                       | poboljšanje se prijavljuje, ali nikad ne uzrokuje neuspjeh; regresija i dalje uzrokuje neuspjeh                                                                                                                                          |

Način rada release zadržava zaključke, izlazne kodove i poruke koje su ove provjere imale prije
podjele; dodaje se najviše jedan redak s nazivom razriješenog načina rada (`[agent-skills-sync] mode=release (auto: local run)`).
Testovi se preskaču putem opcije `{ skip: releaseOnlyUnlessTouched(...) }` sustava node:test, koju
`check:test-masking` navodi u bloku samo za izvješćivanje (nije ni `.skip(` ni `{ skip: true }`, pa se
ne računa kao prisilno preskakanje). `check:generated-artifacts` pokreće se ondje gdje se osnovna verzija
može razriješiti: u poslu `lint` (`fetch-depth: 0`), odmah nakon `check:agent-skills-sync`. Lokalno,
`npm run check:generated-artifacts -- --mode=pr` prikazuje što taj korak procjenjuje na PR-u. Unakrsna
provjera ukupnog broja pružatelja u `check:docs-counts` ("Ukupan broj referenci pružatelja (dokumentacija nasuprot živim modulima)") dio je provjere brojeva i slijedi vlastite načine rada te provjere.

Namjerno nisu dio nijedne obitelji: datoteke pravila o kojima odlučuju ljudi (`gate-manifest.json`, popisi dopuštenih,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) i gornje granice koje
feature PR možda mora uređivati zajedno s kodom (unosi metrika u `quality-baseline.json`, osnovne vrijednosti za
provjeru tipova, veličinu datoteka i složenost, `eslint-suppressions.json` — koje pre-commit ESLint pokretanje
uklanja kada PR ispravi zamrznutu povredu). `src/i18n/routeNamespaces.generated.json` također je generiran,
ali ostaje u feature PR-ovima: aplikacija ga uvozi tijekom izvođenja, pa ne može čekati osvježavanje.

## Pohranjivanje smanjenja zapinjača — smjer prema dolje (#8584)

Zapinjač je samo napola automatski, i to pogrešna polovica. **Povećavanje** ograničenja
ručno je uređivanje JSON-a koje traje deset sekundi i najbrži je način deblokiranja neuspješnog PR-a.
**Smanjivanje** zahtijeva da netko pokrene `--update` i zabilježi rezultat — a sve dok
posao `bank-ratchet-shrinks` nije uveden, nijedan tijek rada to nije pokretao. Izmjerena posljedica
(2026-07-25): 18 zamrznutih datoteka već je bilo na ili ispod ograničenja od 800 redaka za nove datoteke, najgora
na 132× (`src/shared/validation/schemas.ts`, 19 redaka uz ograničenje od 2,523); gornja granica
složenosti porasla je `1794 → 2169` kroz ~37 bilješki o ponovnom postavljanju referentne vrijednosti, uz točno jedno
smanjenje (−1); a „pooštri putem `--update` u sljedećem ciklusu” zapisano je 31 put i ispoštovano
jednom. Ograničenje koje nadživi kôd zbog kojeg je uvedeno neprimjetno pretvara svaku dovršenu
dekompoziciju u dopuštenje za rast onome tko sljedeći uređuje datoteku.

`nightly-release-green.yml` → posao **`bank-ratchet-shrinks`** zatvara tu petlju:

|               |                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------- |
| Pokreće se na | `schedule` (3×/dan) + `workflow_dispatch` — namjerno **ne** na `push`                                 |
| Mjeri         | najviši `release/vX.Y.Z`, uz isto razrješavanje + zaštitu od ubrizgavanja kao `release-green`         |
| Zapisuje      | `check:file-size --update` i `check:complexity-ratchets --update` (oba po konstrukciji samo smanjuju) |
| Provjerava    | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                              |
| Isporučuje    | jedan uvijek ažuran PR prema grani izdanja — prisilno ažuriran, bez neželjenog umnažanja              |

Pohranjivanje se obavlja skupno, a ne pri svakom slanju, jer nema zahtjeva za latencijom (smanjenje
pohranjeno unutar 8 h sasvim je prihvatljivo), dok bi pokretanje nakon svakog spajanja opetovano ponovno izgrađivalo granu PR-a
tijekom kampanja spajanja i svaki put plaćalo puni prolaz ESLint-a. Otkrivanje ostaje pri
slanju (`release-green`); samo se pohranjivanje obavlja skupno.

### Sigurnosni provjeravatelj

Posao bez nadzora zapisuje u referentne vrijednosti, stoga `verify-ratchet-bank.mjs` to čini
prihvatljivim. Uspoređuje stablo nakon `--update` s `HEAD` i **prekida posao
prije nego što postoji ikakav commit** — bez otvaranja PR-a — osim ako je svaka promjena jedna od sljedećih:

- brojčani unos `frozen` / `testFrozen` **smanjen** je ili **uklonjen**
- `complexity-baseline.json` → `count` **smanjen** je
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **smanjen** je

Sve ostalo uzrokuje neuspjeh: povećavanje broja, dodavanje unosa, mijenjanje `cap`/`testCap` ili
brisanje/prepisivanje bilješke `_rebaseline_*` (te bilješke čine revizijski trag razloga postojanja svake
gornje granice i pohranjene su unutar istog objekta `frozen` kao i unosi datoteka).
Bot koji bi mogao povećati ograničenje bio bi strogo lošiji od postojećeg stanja. Zaštita od regresije:
`tests/unit/verify-ratchet-bank.test.ts`.

Posao nikada ne šalje promjene u `release/*` — čovjek spaja PR, pa pogrešno mjerenje
ne može biti prihvaćeno bez pregleda.

## Pravila popisa dopuštenih

Svaka vrata koja ne mogu pasti zbog već postojećih kršenja koriste zamrznutu listu dopuštenih (npr. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika je:

**Uklonite glavni uzrok; koristite popis dopuštenih samo kada kršenje već postoji i ne može se popraviti u istom PR.**

Prilikom dodavanja unosa na popis dopuštenih:

1. Uključite komentar s obrazloženjem.
2. Navedite problem praćenja (npr. `// #3498 — Phase 2 feature, not yet implemented`).
3. Uklonite unos u istom PR koji popravlja kršenje — zastarjeli unos koji više ne potiskuje aktivno kršenje je sam po sebi kvar (6A.3 stale-forcement neće uspjeti na vratima na napuštenom unosu popisa dopuštenih nakon implementacije).

učiniti** ne** dodajte unose na listi dopuštenih kako bi testovi prošli brže. Zelena vrata s rastućim popisom dopuštenih lažan su osjećaj kvalitete.

### Kada vrata zakažu na vašem PR

1. **Pažljivo pročitajte izlaz vrata** — govori vam točno koja je datoteka ili simbol prekršio pravilo.
2. **Ispravite kršenje** — većina vrata su determinističke provjere datotečnog sustava koje prolaze čim je kod točan.
3. **Ako je povreda već postojala** (tj. niste ga uveli, ali gate sada pokriva): dodajte unos na listu dopuštenih s komentarom opravdanja i problemom praćenja.
4. **Ako je kapija čegrtaljka** (pokrivenost, ESLint upozorenja, dupliciranje, složenost): vaša je promjena pogoršala metriku. Popravite temeljni problem ili (rijetko) pokrenite `npm run quality:ratchet -- --update` ako je promjena namjerna i degradacija metrike je prihvatljiva — ali dokumentirajte zašto u opisu PR.
5. **Savjetodavna vrata** (`continue-on-error: true`) su informativni — oni ne blokiraju spajanje ali se pojavljuju u CI sažetku. Svejedno ih popravi.

---

## Dodavanje nove kontrole

1. Izradite `scripts/check/check-<name>.mjs` (ili `.ts`). Kontrole pravila završavaju izlaznim kodom 0/1.
   Zaporne kontrole šalju metriku u `quality-metrics.json` putem `collect-metrics.mjs`.
2. Dodajte `"check:<name>": "node scripts/check/check-<name>.mjs"` u `package.json`.
3. Povežite je u `.github/workflows/ci.yml` pod odgovarajućim zadatkom
   (pravilo → `lint` ili `docs-sync-strict`; zaporna kontrola → `quality-gate`).
4. Ako ima popis dopuštenih stavki, primijenite `reportStaleEntries()` iz
   `scripts/check/lib/allowlist.mjs` kako bi se zastarjele stavke automatski otkrile.
5. Napišite test u `tests/unit/build/` koji pokriva logiku otkrivanja kontrole.
6. Ažurirajte ovaj dokument (dodajte redak u tablicu odgovarajućeg zadatka).

---

## Alati za agente: LSP-in-the-loop (opcionalno)

Osim CI kontrola, OmniRoute isporučuje **opcionalnu** osnovu `agent-lsp`
(projektni `.mcp.json`, Faza 7, zadatak 15). Izradite `.mcp.json`
kako biste agentima za programiranje izložili TypeScript jezični poslužitelj, tako da razriješe simbole /
dijagnostiku **prije** pisanja koda — dopunu za `typecheck:core` koja provjerava kompilaciju prije iznošenja tvrdnji
i uklanja pogreške „izmišljenih simbola” na samom izvoru. Namjerno se
ne učitava automatski (vi birate i provjeravate MCP↔LSP most); neispravna stavka samo bilježi
pogrešku povezivanja i nikada ne prekida sesije.

---

## Backlog racionalizacije (ROI pregled — Faza 9 Val 3)

Ovaj je popis usklađen s `ci.yml` 17. 6. 2026. (prethodna verzija nije sadržavala
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). ROI pregled usklađenog skupa
identificirao je sljedeće kandidate za racionalizaciju. **Spajanja su mehaničke CI promjene; promjene i uklanjanja su odluke o pravilima rezervirane za operatora.** Ništa od navedenog još nije primijenjeno.

**Također nedokumentirano iznad** (informativno, slab signal): posao `docs-lint`
(markdownlint + Vale, cijeli posao ima `continue-on-error`) i samostalni tijekovi rada skenera
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` nalazi se u
`quality-baseline.json`, ali nije povezan s blokirajućim pragom u `ci.yml` — metrika je
trenutačno napuštena.

### Spajanje / uklanjanje duplikata (mehanički postupak, manji rizik)

Svaki je kandidat provjeren u odnosu na stanje aktivnih provjera 17. 6. 2026. (vjeruj, ali provjeri);
nekoliko se „očiglednih” spajanja pokazalo prikrivanjem duga i **nisu** čisti dodaci.

- **`check:docs-sync` pokreće se dvaput** — samostalno u poslu `lint`, a zatim ponovno unutar `check:docs-all` (`docs-sync-strict`) i husky pre-commit kuke. ✅ **GOTOVO** — uklonjeno je samostalno pozivanje iz `lint`-a.
- **Skeniranje CVE-ova** — ❌ **NIJE čisto spajanje.** `audit:deps` blokira upozorenja visoke i kritične razine (u pokretanjima koja nisu PR-ovi te u zahtjevima za povlačenje koji mijenjaju manifest ovisnosti) i nepotpune revizije u svih pet lockdatoteka. `check:vuln-ratchet` (osv) ne uspijeva zbog _regresije_ u odnosu na verziju osnove spremljenu u repozitoriju i odbija nedostajuća mjerenja kada su obavezna. Zadržite oba kako biste zadržali fiksni npm prag ozbiljnosti, neovisne potvrde revizije paketa i provjeru osnove OSV-a.

### Iznimke za upozorenja o ovisnostima

`config/quality/dependency-audit-exceptions.json` sadrži upozorenja koja `audit:deps` i
`check:vuln-ratchet` izdvajaju dok se popravak ne može uvesti (`scripts/lib/dependency-audit-exceptions.mjs`).
Stavka navodi jedan paket ispod određene verzije, GHSA ID-ove koje pokriva, razvojne nadređene pakete kojima je dopušteno
zahtijevati ga, `expiresAt`, problem za praćenje i razlog. Stavka se primjenjuje samo dok:

- svaka kopija paketa ispod verzije s popravkom u toj lockdatoteci ima `dev: true` i zahtijevaju je samo navedeni razvojni nadređeni paketi (produkcijska putanja uzrokuje neuspjeh provjere);
- upozorenje je navedeno i nije kritično (novo ili kritično upozorenje i dalje blokira);
- nije istekla, a najnovija izdanja u `retireWhenLatest` još ne ovise o glavnoj verziji koja sadrži popravak.

Dodavanje ili produljivanje stavke odluka je vlasnika. Trenutačna stavka: `tar` ispod 8.0.0 (#21921).

- **Otkrivanje ciklusa** — ✅ **GOTOVO** (#15159 G-01/G-02). Stari tekst ovdje nazivao je `check:cycles` „zelenom, kuriranom” provjerom i opravdavao njezino blokiranje jer je `check:circular-deps` (dpdm) prijavio 91 ciklus. To zeleno stanje bilo je **lažno pozitivno**: `check:cycles` skenirao je 5 poddirektorija (450 datoteka), podudarao samo statičke `import|export … from` i odbacivao svaki specifikator `@/` i `@omniroute/open-sse/`, pa nije mogao vidjeti cikluse dinamičkog uvoza + aliasa koji su prevladavali u repozitoriju. Ispravljeno: provjera sada prolazi kroz `src` + `open-sse` (5023 datoteke), prikuplja specifikatore iz TypeScript AST-a (tako se `import("…")` računa, a `typeof import("…")` na poziciji tipa ne računa) i razrješava `paths` iz tsconfiga. Pronalazi **14** ciklusa, a ne 0. Budući da se 14 postojećih ciklusa ne može popraviti u PR-u za provjeru, `check:cycles` sada je **prag** (`--ratchet`, gornja granica `metrics.cycles.value = 14` u `quality-baseline.json`, `direction: down`) — blokira svaku _regresiju_, a broj se može samo smanjivati. CI pokreće `npm run check:cycles:ratchet`. Smanjenje broja ciklusa provodi se zajedno s **A-01**. `check:circular-deps` (dpdm) ostaje informativno kao šire drugo mišljenje.
- **Složenost** — ✅ **GOTOVO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): jedan ESLint prolaz, brojanje po ruleIdu kako bi ciklomatska složenost + maksimalan broj redaka i kognitivne osnovne vrijednosti ostale neovisne; pojedinačne provjere `check:complexity` / `check:cognitive-complexity` ostaju dostupne za lokalno `--update`.
- **Sprječavanje halucinacija za `/api`** — ✅ **GOTOVO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): jedan FS popis `src/app/api`, openapi-routes + docs-symbols i dalje zasebno prijavljuju rezultate; pojedinačne provjere ostaju za lokalna pokretanja.
- **`check:node-runtime` pokreće se u 11 poslova** — ⚠️ **mali ROI.** Svaki se izvršava u zasebnom pokretaču, a provjera traje manje od 1 s; ukupna je ušteda ~10 s, uz gubitak jeftine zaštite po poslu. Nije vrijedno promjena.
- **`typecheck:noimplicit:core` u CI lint-u** — ✅ **uklonjeno iz posla lint** (bilo je informativno uz `continue-on-error`); blokirajuću površinu tipova čine `typecheck:core` + `check:type-coverage`. Lokalna je skripta zadržana.

### Promijeni / odluči (pravila operatora)

- `check:openapi-security-tiers` (informativno) — ❌ **Nije ga moguće čisto pretvoriti u blokirajuću provjeru.** Izlazi s kodom 0, ali upozorava da nekoliko ruta `traffic-inspector` pod `LOCAL_ONLY_API_PREFIXES` nema oznaku `x-loopback-only: true`. Provođenje zahtijeva prethodno dodavanje tih oznaka u `openapi.yaml`.
- `typecheck:noimplicit:core` (informativno) — uglavnom ga je preuzeo blokirajući prag `check:type-coverage`. Pretvorite ga u prag ili uklonite redundantni drugi prolaz `tsc`-a.
- `test:vitest:ui` (sada **blokirajuće**) — postojeći neuspjesi izričito su isključeni u `vitest.config.ts` komentarima za praćenje `// #8618`; novi neuspjesi ruše posao.
- `check:secrets` (gitleaks, blokirajući prag zamrznut na 3 dokumentirana lažno pozitivna rezultata) — dodajte ta 3 rezultata na popis dopuštenih kako biste došli do 0 ili provjeru prebacite u informativnu. Preklapa se s izvornim GitHub skeniranjem tajni + `check:public-creds`.
- `check:pr-evidence` (blokirajuće, pretražuje tekst PR-a) — visok rizik lažno pozitivnih rezultata; njegovo uklanjanje slabi provođenje Tvrdog pravila #18, stoga je ovo stvarna odluka o pravilima.
- `semgrep` (samostalno, informativno) — preklapa se s CodeQL-om za OWASP obitelji; povežite njegovu osnovu s pragom ili ga uklonite.

## Povezana dokumentacija

- Lanac opskrbe (podrijetlo, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — ključ paritetna vrata

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, posao `i18n-ui-coverage`). Uspoređuje skup lisnih ključeva svakog `src/i18n/messages/<locale>.json` sa `en.json` i ne uspijeva na bilo kojem odsutnom ili dodatnom lišću, bez obzira na to kada je ključ dodan. `__MISSING__:` rezervirana mjesta računaju se kao prisutna (njihov sadržaj je posao vrata omjera). To je apsolutni komplement dvaju diff-based/percentage vrata: `check-ui-keys-coverage` nameće 80% poda po lokalitetu (43 odsutna ključa od ~ 13,000 i dalje čitaju 99,7%) i `check-new-key-coverage` prosuđuje samo ključeve koje PR dodaje `en.json`. Serija lokalizacije se generira iz `en.json`-a dana kada je njena grana izrezana i prevodi danima dok baza nastavlja dodavati ključeve; serija PR sama po sebi ne dodaje ključ, pa su oba brata i sestre šutjela kada je serija 1 (#13044) imala 43 ključa u devet jezika, a serija 2 (#13660) 10 ključeva u osam (2026-09-15). Popravite crveno sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` list znači da ga je izvor ispustio — `sync-ui-keys` ga ispusti (`--prune-extra`, zadano). `--warn` izvještava bez greške. `--catalog=cli` izvodi istu usporedbu preko `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka žive u poslu `i18n-ui-coverage`. Apsolutna provjera je samo način izdanja: značajka PR vidi `SKIP reason=pr-mode` i popravak se pokreće u osvježavanju izdanja ili valu prijevoda, nikada u značajci PR; PR koji mijenja lokalne kataloge umjesto toga svaki od njih prosuđuje prema bazi spajanja (pogledajte "Dva načina" pod poslom `i18n-ui-coverage`).

### `check-new-key-coverage` — vrata s novim ključem i18n

Brat od `check-ui-value-drift`. Taj hvata englesku vrijednost koja je bila** prepisan** dok su njegovi prijevodi zaostali; ovaj hvata engleski ključ koji je bio** dodao** dok ga neki lokali nikad nisu primili.

`check-ui-keys-coverage` ne može vidjeti ovu klasu: nameće postotak poda po lokalitetu, a jedanaest odsutnih ključeva od ~ 13.000 ostavlja pokrivenost na 99,9%. Postotak po jeziku ne može izraziti "ova je značajka isporučena neprevedena" — cijela značajka može sletjeti na novu lokaciju bez teksta i nikada ne pomaknuti broj.

Incident koji kodira: Faza 3 Orchestration Canvas prevela je svojih jedanaest ključeva na 42 jezika koji su postojali u to vrijeme. Nekoliko sati kasnije serija na jeziku EU (#13044) odnijela je repo na 51 lokalitet, a devet pridošlica (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nikada ih nije primilo. `deepMergeFallback` zamjenjuje engleski za odsutnu tipku, tako da je način neuspjeha bio neprevedeni UI a ne prazan UI — pravi, i tihi po konstrukciji.

Kao da je njegov brat** diff-svjestan** , uspoređujući engleski na bazi spajanja s radnim stablom, tako da već postojeće praznine ostaju zamrznute i vratima nije bila potrebna migracija da bi se uključila.

**`__MISSING__:<english>` marker ga ne zadovoljava (od 2026-09-17).** Nekada je to bila dokumentirana odgoda — vrijeme izvođenja vraća se na ispravan engleski — sve dok osam značajki PRs 2026-09-16 nije dodalo 61 ključ i utisnulo oznaku u svih 65 lokaliteta umjesto prevođenja: ova su vrata prihvatila sva, ništa nije blokiralo PRs, a blokirajuća vrata omjera stvarnog prijevoda tada nisu uspjela na savjetu o izdanju za sve (pt-BR 3,2 % > 2,5 % + 0,5). Marker se sada smatra odsutnim prijevodom. Način izdanja samo od 2026-11-13: značajka PR vidi `SKIP reason=pr-mode`, a na izdanju PR (`BASE_REF=origin/main`) vrata prosuđuju svaki ključ koji je ciklus dodao. Popravite crveno u osvježavanju izdanja ili valu prijevoda s `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ili svim lokalizacijama paralelno s `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odvojeno-sigurno, odbija se pokrenuti bez `OMNIROUTE_TRANSLATION_*` env-a). Ključ koji mora ostati engleski (prikvačeno product/engine/flag ime) pripada u `scripts/i18n/untranslatable-keys.json`, nikad iza markera. `vi` potpuno zabranjuje markere (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parkirana ispitna vrata

Datoteka na `vitest.config.ts` `exclude` popisu je test koji se ne izvodi i izgleda kao pokrivenost onome tko čita stablo. Šezdeset i dvije datoteke nakupljene su iza komentara `// #8618 — pre-existing failure; remove this exclusion when fixed`. Problem #8618 zatvoren je 2026-08-11 dok je popis koji je pratio narastao s 45 unosa na 62, a svaki novi nasljeđuje komentar koji ukazuje na mrtvi problem. Kada je popis konačno izmjeren datoteku po datoteku (#13204),** 51 od 62 prošlo je u odnosu na trenutno stablo bez promjene izvora** .

Vrata zahtijevaju da svako isključenje koje se riješi u stvarnu datoteku (a) imenuje problem praćenja i (b) pojavi u `config/quality/vitest-exclusions.json` sa svojim izmjerenim statusom, tako da je dodavanje jednog pregledna razlika u namjenskoj datoteci, a ne još jedan redak u nizu od 60 unosa. Namjerno ne pokreće ponovno isključene testove — koji koštaju ~ 10 minuta i spadaju u povremeni posao; inventar bilježi kada je svaki posljednji put izmjeren.
