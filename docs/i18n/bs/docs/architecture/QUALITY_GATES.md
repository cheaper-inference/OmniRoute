# Quality Gates Reference (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

# Referenca za Quality Gates

Ovaj dokument je mjerodavna referenca za sve CI quality gates u OmniRoute-u.
Opisuje svaku kapiju, šta ona validira, u kojem CI poslu se izvršava, da li koristi
ratchet osnovicu ili politiku prolaza/pada (pass/fail), te da li blokira build ili je samo savjetodavna.

Za kratak sažetak i politiku liste dozvoljenih (allowlist), pogledajte odjeljak „Quality Gates & Ratchets”
u `AGENTS.md`. Za kritičku procjenu, klasifikaciju zrelosti i plan replikacije
istog sistema nezavisan od alata, pogledajte
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventar gate-ova i profili izvršavanja

### Prijem kandidata

CI i Quality Gates workflow-i svaki emituju stabilnu presudu: `Gate / CI` i
`Gate / Quality`. Njihova verzionisana politika prijema navodi svaki uzvodni posao kao obavezan ili savjetodavan. Primjenjivi obavezni posao mora uspjeti: rezultati koji nedostaju, koji su otkazani, preskočeni, na čekanju ili nepoznati ne mogu uspostaviti PASS. Valjana klasifikacija samo za dokumentaciju ili samo za katalog može učiniti kodnu traku neprimjenjivom;
PR bez koda tada umjesto toga mora izvršiti posao `test-doc-pinned` (uslov `pr-without-code`);
draft PR nije prihvaćen kandidat. Oznaka `hotfix` ne oslobađa od dokaza.

Oba workflow-a pokrivaju PR-ove prema main/release granama, push događaje na
`main`, ručno pokretanje i merge-group događaje. Push, dispatch i merge-group pokreću puni odabir. Push-evi na `release/**` ih ne pokreću (2026-10-18): svaka promjena je već pokrenula matricu na svom PR-u, a spojena kombinacija je posao Release-Green-a (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Fork-ovi i merge grupe koriste hostovane runnere za poslove koji bi inače birali self-hosted
runnere; dovoljan kapacitet hostovanih runnera mora biti provjeren prije uvođenja.

Obični PR pokreće brzi odabir. `full-code` trake politike prijema
(package artifact, Electron smoke, Bun SQLite, ecosystem i protocol clients) pokreću se samo na Mergify queue draft-u ili pri punom pokretanju:
`gh workflow run ci.yml --ref <branch>`. Integracioni skup (`test-integration`, dvije
trake) napustio je te trake 2026-11-28 i pokreće se na svakom spremnom kodnom PR-u: dok se
pokretao samo u omni-queue batch-u, PR koji je pokvario integracioni test bio je zelen sam za sebe, a crven u batch-u.

Browser E2E (`test-e2e`, devet traka, uslov `e2e-surface`) napustio ih je 2026-11-29 iz
istog razloga: #21442 je promijenio modal nadzorne ploče, preskočio E2E u vlastitom CI-ju i oborio specifikaciju u omni-queue batch-u. Puno pokretanje ga i dalje pokreće za svaku razliku s kodom koja nije samo testna.
Spremni PR ga pokreće, a `Gate / CI` ga zahtijeva, kada razlika dodiruje E2E površinu; drugi
PR-ovi ga preskaču. Površina je jedan izlaz klasifikatora, `e2eSurface`
(`touchesE2eSurface()` u `scripts/quality/classify-pr-changes.mjs`), koji čitaju i `if` posla
i uslov prijema. Čita ono što PR mijenja povrh vrha osnovne grane: datoteke merge commita koji
run odjavljuje, u odnosu na njegovog prvog roditelja
(`scripts/quality/pr-merge-files.mjs`, proslijeđen uz `--e2e-surface-from`). Druge zastavice čitaju
`base.sha..head.sha`, a na PR-u koji zaostaje za osnovom ta razlika takođe navodi, obrnutim
redoslijedom, ono što je osnova promijenila od tačke grananja (#21344, 103 commita iza:
333 datoteke prema 8). Kada se lista merge commita ne može pročitati, `e2eSurface` je `true`. Površina:

- interfejs: domen promjene `ui` (`src/app/(dashboard)/**` i
  `src/shared/components/**`), ostatak od `src/app/**` bez `src/app/api/**` i bez
  route handlera (stranice izvan nadzorne ploče, layout-i, `globals.css`, stranice greške) i
  vendored kit `packages/ui-kit/**`, u svakom slučaju bez njihovih testova i
  dokumenata;
- ulazi kroz koje prolazi svaka stranica: `src/proxy.ts` i `src/server/authz/**` (authz
  pipeline odlučuje o pristupu svakoj stranici, uključujući put do `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (promjena verzije `next`, `react` ili `@playwright/test`
  mijenja aplikaciju ili vlastiti runner skupa), `src/i18n/request.ts` i
  `src/i18n/routeNamespaces.generated.json`, bez njihovih testova i dokumenata;
- vlastite datoteke skupa: `tests/e2e/**` bez datoteka `*.test.*` u njemu (`ecosystem`,
  `protocol-clients` i `system-failover` pripadaju drugim poslovima; Playwright-ov
  `testMatch` je `**/*.spec.ts`, pa se računaju specifikacije i moduli pored njih koje one
  uvoze), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (server koji
  Playwright pokreće).

Namjerno izostavljeno, kako bi takav PR i dalje prvo ispunio E2E specifikacije u omni-queue batch-u:

- samo `package.json`: njegove skripte se često mijenjaju i ne mijenjaju aplikaciju (promjena
  zavisnosti takođe mijenja `package-lock.json`, što se računa);
- `public/**`: statičke datoteke koje server poslužuje onakve kakve jesu;
- `src/i18n/messages/**`: razlika samo u katalogu nije kod, pa se build koji E2E posao zahtijeva
  ne pokreće za nju, a talas prevođenja pripada izdanju;
- dijeljeni hook-ovi i store-ovi izvan tih putanja: nijedan prefiks putanje ih ne razgraničava
  bez grafa uvoza;
- backend kod: `src/app/api/**` i svaki Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) drugdje pod `src/app/**`, kao što su `src/app/a2a/route.ts`
  i `src/app/healthz/route.ts`. Handler pod `src/app/(dashboard)/**` ostaje u domenu `ui`.

PR-ovi koji od ove promjene nadalje moraju imati devet traka prije `Gate / CI`, pored PR-ova funkcionalnosti na površini:

- release PR prema `main`, čim izađe iz drafta: njegov merge commit nosi cijeli ciklus;
- sync-back PR-ovi (`main` u sljedeći `release/vX.Y.Z`) čije spajanje donosi datoteku interfejsa
  ili jedan od gore navedenih unosa;
- robotski PR iz `chore/derived-refresh` kada mijenja `config/quality/e2e-timings.json`.

Svaki JSON zapis identifikuje odjavljeni SHA, pokretanje workflow-a i pokušaj.
CLI odbija neusklađenost checkout/event SHA vrijednosti. Testovi workflow-a povezuju članstvo u politici
sa listom `needs` posla presude, tako da nova ili uklonjena traka ne može tiho nestati.
Zapisi pokrivaju vlastiti workflow, a ne objavljivanje, isporuku ili interne detalje
postojećeg savjetodavnog skenera. Aktiviranje oba imena provjera u pravilima grane zasebna je
administrativna promjena; dodavanje ovih poslova samo po sebi ne štiti granu.

### Red čekanja za spajanje

> **2026-11-19: Mergify red čekanja za spajanje je povučen** (odluka vlasnika). `.mergify.yml` više ne definiše red čekanja i odbija Mergify naredbe koje spajaju ili prepravljaju pull request.
> Release PR-ovi se ručno spajaju prema pravilima repozitorija "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) dok omni-queue ne počne raditi u produkcijskom načinu, a nakon toga putem omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Obrada Mergify nacrta u workflowima opisana u nastavku i dalje se nalazi u `ci.yml` i `quality.yml`, ali se Mergify nacrt više ne otvara.

Oznaka `queue` šalje PR u Mergify red čekanja (`.mergify.yml`). Mergify otvara nacrt PR-a na grani
`mergify/merge-queue/`, CI tamo pokreće potpunu selekciju, a originalni PR se spaja
kada prođu `Gate / CI`, `Gate / Quality` i `Merge integrity (changelog + generated skills)`.

Nakon uklanjanja iz reda čekanja, slanje izmjene ne vraća uvijek PR u red čekanja. Komentarišite `@mergifyio queue` na njemu.

### Izmjene naslova/sadržaja PR-a i promjene cilja

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` slušaju `pull_request` događaj `edited`,
koji GitHub šalje za dvije različite stvari:

- **Promjena osnove** (promjena cilja, kao pri svakom zamrzavanju izdanja). Događaj sadrži
  `changes.base`. Pokretanje provjerava head na novoj osnovi potpuno isto kao `synchronize`, u
  dijeljenoj grupi istovremenosti, pa otkazuje zastarjelo pokretanje na staroj osnovi.
- **Izmjena naslova ili sadržaja** (`changes.title` ili `changes.body`, bez `changes.base`). Botovi ih prave
  nekoliko po pull requestu: Mergify upisuje sažetak svog reda čekanja u svoje nacrte, CodeRabbit svoj
  sažetak, a aplikacija Blacksmith svoje podnožje. Takvo pokretanje dobija vlastitu grupu istovremenosti
  (`-metadata-edit-<run_id>`), pa ne može otkazati stvarno pokretanje na istom headu, a svaki
  job se preskače, uključujući `Merge integrity`. Pokretanje završava kao `skipped`.

Događaj `edited` koji ne navodi nijednu promjenu pokreće sve.

Preskočeni job dobija naziv prema svojoj neizračunatoj `name:` izrazi, pa svaki job čiju provjeru
potrošač čita prema nazivu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) ima izraz u nazivu. Preskočeni job pokretanja izmjene tada
nikada ne dobija traženi naziv, a provjera stvarnog pokretanja ostaje najnovija s tim nazivom za
pravila grane, Mergify i omni-queue. Preskočena provjera s traženim nazivom pravilima grane bi se
prikazala kao uspješna, a Mergifyju kao neuspješna, što je uklonilo #18961 iz reda čekanja jednom prilikom (2026-11-04).
omni-queue ne dopušta da pokretanje koje je završilo kao `skipped` nadjača stvarna pokretanja
na tom headu ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Ugovor je fiksiran testovima `tests/unit/ci-mergify-candidate.test.mjs` i
`tests/unit/merge-queue/workflows.test.mjs`.

### Zadržani dokazi u reduktoru prihvatanja

`scripts/quality/validate-release-acceptance.mjs` redukuje dostavljeni plan i njegove
manifeste; ne utvrđuje da plan obuhvata kompletan cjevovod izdanja.
Njegovi izvještaji izričito postavljaju `releaseAcceptance: false`, čak i kada je taj plan
`VERIFIED`. Workflow `release-acceptance.yml` i dalje koristi testne uređaje iz sjene, a ne
stvarne potvrde izgradnje, paketa, pokretanja ili promocije.

CLI zahtijeva `--evidence-root` za provjeru zadržanih dokaza. Datoteke se razrješavaju kao `<evidence-root>/<artifact_id>/<member>` i heširaju kao SHA-256. Zapis PASS bez dokaza, datoteka koja nedostaje ili je izmijenjena, nesigurna putanja ili simbolička veza sprečavaju provjeru. Datoteke koje nedostaju nisu ekvivalentne praznim uspješnim zapisima. Postojeće provjere SHA/run/attempt ostaju nezavisne: podudarni bajtovi ne mogu spasiti zastarjelu potvrdu. Integritet datoteke nije dokaz autentičnosti izvršavanja ili promocije artefakta.

### Inventar statičkog skeniranja

Inventar npm-alijasa pod verzionisanjem i članstvo u statičkom skeniranju nalaze se u
`config/quality/gate-manifest.json`. Pokrenite `npm run check:gate-manifest` da provjerite nazive skripti i tačne naredbe u odnosu na `package.json`; dodavanja, uklanjanja i odstupanja naredbi obaraju i lokalni hook i jobove klasifikacije promjena u CI-ju.
Alijas nije workflow job, instanca matrice niti testni slučaj: ovi brojevi
ne smiju se predstavljati kao međusobno zamjenjivi.

Koristite `npm run quality:scan -- --list` ili `npm run quality:scan:fast -- --list`
da pregledate odabrane alijase bez njihovog izvršavanja. Pokretač poziva npm ulaznu tačku, pa je njegovo vrijeme izvršavanja (uključujući Bun gdje je konfigurisan) očuvano.
Manifest bilježi alijase izvan tih profila kao zasebno pozvane, a naredbe održavanja su zabranjene u profilima skeniranja samo za čitanje.

Ovi profili pokrivaju samo statičko skeniranje. Oni ne potvrđuju testove proizvoda,
pokrivenost, pakovanje, vanjske provjere niti potpuno prihvatanje izdanja kandidata.
Prijem u workflow koristi povezani `config/quality/admission-policy.json` i
`scripts/quality/admission-verdict.mjs`. Profili posmatrača izdanja ostaju odvojeni;
pregledajte njihove primjenjive provjere i potvrde nezavisno. Potpune statičke naredbe posmatrača deklarisane su u `config/quality/release-green-static-profile.json`, uključujući
`audit:deps`, odabir mutation-testova i provjere prevoda. Učitavač provjerava npm naredbe u odnosu na package.json i modelirane CI/Quality deklaracije; odbacuje odstupanja umjesto da izvršava tokene ljuske kao argumente. Zahtijevani izlaz skenera SKIP/INCOMPLETE ne može utvrditi PASS. Profil bilježi svoja vanjska isključenja i ne zamjenjuje hostovanu pokrivenost, testne matrice, dokaze o paketu ili isporuci. Inventar u nastavku je referenca, a ne dokaz da je neka provjera zaista pokrenuta.

Skripte se nalaze u `scripts/check/` (pravila politike) i `scripts/quality/` (engines za ratchet).
Izvor istine za CI je `.github/workflows/ci.yml`.

### Brzi put za release PR (`quality.yml`)

`.github/workflows/quality.yml` dopunjuje CI na PR-ovima za `main`/`release`, slanju promjena i merge grupama. PR-ovi koriste brze provjere filtrirane prema putanji. Trajno onemogućena duplikatna izgradnja je uklonjena; stvarne provjere izgradnje/pakovanja/pokretanja ostaju u CI-ju. Jedinični testovi i Vitest pokreću se samo u CI-ju (`Unit Tests (N/16)` i `Vitest`).

| Job                                              | Scope                                                                                                                                                                  | Blocking                |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | PR-ovi za dokumentaciju/kod; reference API dokumentacije i docs-all                                                                                                    | Da                      |
| `Fast Quality Gates`                             | PR-ovi za kod; statičke provjere koje ne pokreće nijedan posao iz ci.yml, ograničenja za novi kod, TS7 ograničenje, zaboravljeni testovi srodnih modula (informativno) | Da                      |
| `Impacted unit tests (TIA shadow)`               | PR-ovi za kod; jedinični testovi na koje promjena utiče, kao dokaz za #8084 (izvan `Gate / Quality`)                                                                   | Ne                      |
| `Merge integrity (changelog + generated skills)` | PR-ovi koji nisu skice; dnevnik promjena i sinhronizacija generisanih vještina                                                                                         | Da, uključujući forkove |

#### Izvještaj o zaboravljenim testovima srodnih modula

`npm run check:forgotten-sibling-tests` pokreće se kao informativni korak posla `Fast Quality Gates` i ponovo koristi
resolver importa koji stoji iza mape uticaja testova.
Za svaki promijenjeni produkcijski modul izvještava o determinističkim lancima
`changed module/symbol -> static consumer -> candidate sibling test` kada kandidat
testa nije prisutan u diffu zahtjeva za povlačenje. Markdown sažetak i JSON rezultat čuvaju se kao
artefakt radnog toka `forgotten-sibling-tests` radi kalibracije prije bilo kakvog uvođenja blokiranja.

Ponovni izvoz iz barrel modula i dinamički importi služe samo kao dijagnostika rezolucije; nikada ne stvaraju
nalaz koji blokira. Pregledani izuzeci nalaze se u
`config/quality/forgotten-sibling-allowlist.json`. Svaki unos mora imenovati potrošača i kandidata
testa, navesti konkretno obrazloženje i sadržavati vezu ka GitHub problemu ili zahtjevu za povlačenje. Neispravni unosi dovode do neuspjeha bez dopuštanja prolaza. Izuzeci ne mogu potisnuti obrisani test kandidata niti diff koji dodaje `.skip`/`.todo`;
slabljenje tvrdnji i drugo prikrivanje ostaju u nadležnosti nezavisno blokirajuće provjere
`check:test-masking`.

### Posao: `lint`

Pokreće se za promjene koda u prihvaćenim PR-ovima prema `main` ili `release/**`. Blokira spajanje u slučaju neuspjeha.

| Script (`npm run ...`)            | Validates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Blocking                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Verzija Node.js je unutar podržanog raspona                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:cycles`                    | Cirkularni uvozi kroz sav `src/` + `open-sse/` (zasnovano na AST-u, `paths` u tsconfig-u su razriješene). Goli izlaz završava s kodom 1 kad god postoji bilo koji ciklus (sigurno blokiranje od #15281) i navodi SCC-ove. `check:cycles:ratchet` (ono što CI pokreće) blokira kada broj premaši ograničenje `metrics.cycles` u datoteci `quality-baseline.json` — trenutno 14, `direction: down`, tako da se može samo smanjivati (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da (ratchet)                                 |
| `check:boundary`                  | Povezanost `open-sse → src`: jedinstveni uvozi datoteka-u-datoteku iz mašine u aplikaciju (`scripts/quality/measure-boundary.mjs`; lista veza predstavlja zaostatak za otklanjanje problema u vezi s razdvajanjem jezgre/modula v4). Goli izlaz je savjetodavni izvještaj (isto kao `quality:boundary`). `check:boundary:ratchet` (ono što CI pokreće, također u petlji ratcheta brzih provjera u datoteci `quality.yml`) blokira kada broj premaši ograničenje `metrics.boundaryOpenSseToSrc` u datoteci `quality-baseline.json` — postavljeno na izmjerenih 771, `direction: down`; `--update` ga samo smanjuje; relativno u odnosu na osnovu na PR-ovima (`--base-ref`, pogledajte ispod)                                                                                                                                                                                                                                                                                                                            | Da (ratchet)                                 |
| `check:route-validation:t06`      | Zod sheme su prisutne na svim rutama (pravilo nivoa 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:any-budget:t11`            | Broj stavki `@ts-expect-error // any` ne premašuje budžet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:provider-consistency`      | Svaki pružalac u `providers.ts` ima odgovarajući unos u `providerRegistry.ts` (i obrnuto, unutar liste dozvoljenih)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:model-lifecycle`           | Tri ručno održavane tabele usmjeravanja ostaju usklađene sa prijavljenim snimkom životnog ciklusa (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne dodjeljuje bodove nijednom povučenom ID-u koji `REGISTRY` može usmjeriti; svaki cilj u `BUILT_IN_ALIASES` prisutan je u `REGISTRY` i nije prisutan u snimku povučenih ID-ova; svaki povučeni ID koji je još u `REGISTRY` prosljeđuje se ili je naveden u `allowedRetiredInCatalog`; a nijedan izvor ni cilj mape `DEFAULT_DEGRADATION_MAP` nije označen kao povučen u tom snimku. Ovo ne dokazuje da model trenutno poslužuje aktivni upstream. Radi van mreže — poredi sa `config/quality/model-lifecycle.json`, koji se ručno osvježava pomoću `npm run quality:refresh-model-lifecycle` (mreža; nije povezan sa CI-jem). `allowedRetiredInCatalog` je mehanizam za postepeno smanjivanje broja stavki: unos dodajte samo uz prateći issue.                                                                                                                         | Da                                           |
| `check:fetch-targets`             | Svaki `fetch("/api/...")` u klijentskom `src/` razrješava se na stvarni `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                           |
| `check:deps`                      | Sve zavisnosti koje se mogu instalirati pomoću `npm install` kroz svaki `package.json` u repozitoriju nalaze se u `dependency-allowlist.json`; označavaju se novi paketi bez fiksirane verzije ili lažno preimenovani paketi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                           |
| `audit:deps`                      | npm audit svih pet nezavisnih datoteka zaključavanja (korijenska, Electron, OpenCode dodaci v1/v2 i provider). Upozorenja visokog i kritičnog nivoa blokiraju zahtjev za povlačenje koji mijenja `package.json` ili `package-lock.json` tih korijena, kao i svako pokretanje koje nije zahtjev za povlačenje (noćno izdanje Release-Green otvara osnovu označenu crvenom bojom); ostali zahtjevi za povlačenje dobijaju upozorenje. Pregledani izuzeci sa rokom važenja u `config/quality/dependency-audit-exceptions.json` (dijele se sa `check:vuln-ratchet`) mogu obuhvatiti navedena upozorenja koja nisu kritična, a odnose se na paket koji se koristi samo za razvoj; pogledajte odjeljak „Izuzeci za upozorenja o zavisnostima“ u nastavku. Auditi koji nedostaju ili nisu uspješni smatraju se NEPOTPUNIM i blokiraju proces. Sažeci hash vrijednosti zaključavanja i izvještaji po opsegu se čuvaju.                                                                                                          | Da                                           |
| `check:lockfile`                  | Integritet datoteke `package-lock.json` — HTTPS registar, hash-evi integriteta, bez nadjačavanja hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:licenses`                  | SPDX lista dozvoljenih licenci za produkcijske zavisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `check:tracked-artifacts`         | Nema artefakata izgradnje / commitovanih simboličkih veza `node_modules` (također se pokreće u husky pre-commit; pre-push je namjerno minimalan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                           |
| `check:ai-attribution`            | Nema AI/bot `Co-Authored-By` završne oznake niti podnožja generisanog pomoću AI-ja u commitima, naslovu ili tijelu PR-a — Tvrdo pravilo #16 (u petlji fast-gates u `quality.yml` za PR→`release/**` — čita korisni teret događaja, ne radi izvan PR-ova — i korak ograničen samo na PR-ove u lint-u `ci.yml` za PR→`main`; također hook husky `commit-msg`; ljudski koautori su dozvoljeni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:vitest-exclusions`         | Svako Vitest izuzimanje navodi issue za praćenje i pojavljuje se u `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` u `src/`, `open-sse/`, `electron/`, `bin/`) ostaju unutar `cap`, a testne datoteke (`*.test.ts(x)`) unutar `testCap`; datoteke zamrznute u `file-size-baseline.json` (`frozen` / `testFrozen`) ne smiju narasti iznad zabilježene veličine                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `check:error-helper`              | Odgovori na greške u executorima/handlerima koriste `buildErrorBody()` / `sanitizeErrorMessage()` (Čvrsto pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:migration-numbering`       | Nazivi datoteka migracija: stara serija `001`–`241` je zamrznuta, a nove datoteke su `YYYYMMDDHHMMSS_<description>.sql`. U odnosu na osnovu PR-a odbija uklonjenu migraciju, preimenovanu migraciju bez unosa kompatibilnosti te migraciju van redoslijeda ili izmijenjenu migraciju čija konačna shema nije komutativna. Također se pokreće u husky pre-commit hooku kada commit priprema datoteku unutar `src/lib/db/migrations/` (samo nazivi, duplikati i zamrznuta serija; poređenje s osnovom i dalje se obavlja u CI-ju — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:public-creds`              | Nema doslovnih OAuth `client_id`/`client_secret` ni Firebase web-ključeva izvan `publicCreds.ts` (Čvrsto pravilo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                           |
| `check:db-rules`                  | Nema sirovog SQL-a izvan modula `src/lib/db/`; nema barrel-importa iz `localDb.ts` (Čvrsta pravila #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `check:known-symbols`             | Provider executori, strategije rutiranja i prevodioci registrovani u svojim dispatch tabelama odgovaraju datotekama na disku — nema napuštenih ni neprijavljenih simbola                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                           |
| `check:route-guard-membership`    | Svaka ruta koja pokreće podređeni proces klasificirana je pomoću `isLocalOnlyPath()` (Čvrsta pravila #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                           |
| `check:test-discovery`            | Svaka datoteka `*.test.ts` / `*.spec.ts` u repozitoriju prikuplja se pomoću najmanje jednog pokretača testova (mehanizam ratchet: lista napuštenih datoteka u `test-discovery-baseline.json` može se samo smanjivati)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                           |
| `check:test-tla-order`            | Nijedna `node:test` datoteka unutar `tests/unit` ne registruje test, doseže `await` na najvišem nivou, a zatim registruje dodatne testove (#18045; mehanizam ratchet: `test-tla-order-allowlist.json` može se samo smanjivati)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:agent-skills-sync`         | Generisani artefakti vještina agenata podudaraju se s izvornim katalogom (nema odstupanja). Režim izdanja provjerava svaku vještinu; PR funkcionalnosti (`pr` mode) provjerava samo vještine čiji generisani tekst mijenja — pogledajte [Generisane datoteke i izvedene osnovne linije](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | Logotipi/resursi pružalaca usluga imaju zabilježen unos o porijeklu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `lint:json`                       | JSON konfiguracijske datoteke se mogu parsirati i zadovoljavaju pravila lintovanja repozitorija                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | TypeScript kompilacija bez grešaka (upozorenja su samo informativna)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                           |
| `typecheck:noimplicit:core`       | Strogi `noImplicitAny` — usmjereno ka budućnosti; mnogi postojeći pozivi i dalje zahtijevaju anotacije                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **Savjetodavno** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ograničen na `src/app/(dashboard)/**` (#7033) — kurirana lista od 27 datoteka za `typecheck:core` ne uključuje nijedan dashboard TSX, a `next build` takođe nikada ne provjerava tipove (`next.config.mjs` postavlja `ignoreBuildErrors: true`), pa su regresije s napuštenim identifikatorima tamo (#6625/#6909) bile nevidljive CI-ju. Razlike se porede sa zamrznutom osnovnom vrijednošću broja po datoteci/TS-kodu (`config/quality/dashboard-typecheck-baseline.json`, isti obrazac zastarjele provedbe kao kod `check:known-symbols`) — samo NOVЕ greške iznad osnovnog broja obaraju provjeru; smanjite broj pomoću `--update` kada se postojeća greška ispravi.                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:build-typecheck`           | Provjera tipova produkcije cijele aplikacije nad `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), koju ne obuhvataju površina od 27 datoteka `typecheck:core` niti provjera dashboarda. Razlike se porede sa `config/quality/build-typecheck-baseline.json`; novi ili povećani broj po paru (datoteka, kod) obara provjeru, a manji broj traži da ga smanjite. `--update` odbija rad dok izvršavanje sadrži novi ili povećani par, osim ako nije proslijeđen `--force-regressions`, i odbija novoutihlu datoteku osim ako nije proslijeđen `--force-nocheck`, tako da su proširivanje osnovne vrijednosti radi dobijanja uspješnog rezultata i dodjeljivanje trajne tišine dvije odvojene, namjerne radnje. Samostalni `--force` se odbija. Takođe skenira opseg izgradnje u potrazi za `@ts-nocheck` u odnosu na `config/quality/ts-nocheck-baseline.json`, jer datoteka koja ga koristi ne prijavljuje nikakvu dijagnostiku i inače bi bila nevidljiva svakoj provjeri. | Da                                           |

#### Dva programa za provjeru tipova daju različite odgovore

`typecheck:core` i `check:build-typecheck` kompajliraju različite programe pod različitim
opcijama, a ista datoteka može biti čista u jednom i puna grešaka u drugom.

`tsconfig.build.json` postavlja `"strict": false`, tako da je `noImplicitAny` isključen. Osnovna
konfiguracija kompajlira kuriranu listu od 27 datoteka sa strožijim opcijama i prati graf uvoza
svakog unosa, pa se i datoteke koje se nikada ne pojavljuju u programu izgradnje tamo i dalje
provjeravaju.

Posljedica je važna kada procjenjujete da li je datoteka tipizirana: **nula dijagnostika
pod `check:build-typecheck` ne znači nulu**. Uklanjanje `@ts-nocheck` iz 26
datoteka pokazalo je da je njih 23 čisto u programu izgradnje; šesnaest od njih
otkrilo je oko 120 grešaka implicitnog tipa `any` u strožijem programu. Provjerite
oba prije nego što datoteku proglasite čistom.

### Posao: `quality-gate`

Pokreće se nakon `lint` (čita ESLint izvještaj posla lint), paralelno sa segmentima jediničnih testova i
`test-coverage`: ne čeka završetak pokrivenosti. Blokira spajanje ako ne uspije.

| Skripta                      | Provjerava                                                                                                                                                                                        | Blokira                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Emituje `quality-metrics.json` (broj upozorenja/grešaka ESLint-a iz izvještaja lint zadatka, pokrivenost OpenAPI-ja i i18n korisničkog interfejsa; u ovom zadatku nema izvještaja o pokrivenosti) | Da (uzvodno od ratchet-a) |
| `quality:ratchet`            | Nijedna metrika u `quality-baseline.json`, osim `coverage.*`, nije nazadovala (`--allow-missing --except coverage.`; broj ESLint upozorenja ≤ osnovne vrijednosti)                                | Da                        |
| `check:duplication`          | Dupliciranje koda (jscpd@4) ne prelazi osnovnu vrijednost u `quality-baseline.json`                                                                                                               | Da                        |
| `check:complexity`           | Ciklomatska složenost na nivou datoteke ne prelazi ograničenje (osnovni ESLint `complexity` + `max-lines-per-function`)                                                                           | Da                        |
| `check:cognitive-complexity` | Ratchet kognitivne složenosti (`eslint-plugin-sonarjs`) — zaseban ESLint prolaz; CI pokreće oba objedinjena kao jedan korak `check:complexity-ratchets`                                           | Da                        |
| `check:dead-code`            | Ratchet neiskorištenih izvozâ / datoteka (knip) ne nazaduje u odnosu na osnovnu vrijednost                                                                                                        | Da                        |
| `check:compression-budget`   | Budžet referentne vrijednosti kompresije — minimalne uštede tokena po mehanizmu ne smiju nazadovati                                                                                               | Da                        |
| `check:type-coverage`        | Ratchet procenta tipiziranog koda (`type-coverage`) ne nazaduje; uglavnom obuhvata `typecheck:noimplicit:core`                                                                                    | Da                        |
| `check:codeql-ratchet`       | Broj otvorenih CodeQL upozorenja ne nazaduje (čita putem `gh api`; preskače bez greške bez tokena) — učestalost osvježavanja i ručno pokretanje: pogledajte „CodeQL ratchet“ ispod                | Da                        |
| `check:type-scale-ratchet`   | Skala tipova kompleta: veličine ispod 12 px i `font-bold` u direktoriju `src/` samo se smanjuju (`typeScaleSubFloorSizes`, `typeScaleFontBold`); također u pre-commit hooku                       | Da                        |

#### Ratchet pokrivenosti se pokreće u `test-coverage`

Metrike `coverage.*` iz `quality-baseline.json` ne procjenjuju se u `quality-gate`. Zadatak
`test-coverage` („Coverage“) ih procjenjuje sam, odmah nakon koraka koji izrađuje objedinjeni
izvještaj (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` zadržava metrike čiji naziv počinje datim prefiksom, a `--except <prefix>`
  zadržava svaku drugu metriku (`scripts/quality/lib/metric-filter.mjs`). Sa `--only coverage.`
  kolektor čita sažetak pokrivenosti i ništa drugo: nema obilaska ESLint-a niti lint artefakta, pa
  `test-coverage` ne zavisi od `lint`.
- Pokretanje u `test-coverage` je strogo: nema `--allow-missing`, pa metrika `coverage.*` iz
  osnovne vrijednosti koju izvještaj ne sadrži uzrokuje neuspjeh zadatka. Filter koji ne odabere
  nijednu metriku osnovne vrijednosti (greška u prefiksu) završava s kodom 2 umjesto da prođe sa
  nula metrika.
- Svaka metrika osnovne vrijednosti procjenjuje se tačno u jednom od dva zadatka;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` čita osnovnu vrijednost i `ci.yml` te
  ne uspijeva kada se dva podskupa preklapaju ili izostave neku metriku.

Zašto je podjela uvedena: `quality-gate` je ranije čekao samo `test-coverage` da bi pročitao sažetak
pokrivenosti, što je cijeli zadatak stavljalo na kraj kritičnog puta CI-ja, a njegov `--allow-missing`
pretvarao je nedostajući izvještaj o pokrivenosti u preskočeni ratchet pokrivenosti. Deterministički
ratcheti se sada pokreću bez obzira na to šta se dešava u isječcima testova jedinica ili u zadatku
pokrivenosti. Regresija pokrivenosti uzrokuje neuspjeh zadatka `test-coverage` (provjera
„Coverage“), a više ne „Quality Ratchet“.

#### Pokrivenost jedinica: objedinjena po isječku

Svaki isječak `test-unit` objedinjuje vlastitu neobrađenu V8 pokrivenost, a `test-coverage` objedinjuje 16
rezultata u izvještaj koji donosi odluku. Pri svakom događaju (zahtjev za povlačenje, push, kandidat
omni-queue, `merge_group`, dispatch):

- svaki isječak pokreće paket testova s neobrađenom V8 pokrivenošću, zatvara ga (`prepare-v8-coverage.mjs pack`),
  objedinjuje zatvoreni artefakt u jedan djelimični zbir (`prepare-v8-coverage.mjs merge-shard`,
  uz prijem, verifikaciju i objedinjavanje koje koristi `prepare`) te ga otprema kao
  `coverage-partial-<attempt>-<shard>`. Djelimični zbir sadrži zatvoreni manifest sirovih podataka iz kojeg je
  objedinjen (`pack-manifest.json`, bajt po bajt). Uspješan isječak ne otprema ništa drugo; neuspješan
  isječak i dalje otprema svoje sirove datoteke kao `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` bira proizvođača svakog isječka pomoću `select-v8-coverage.mjs <receipt> 16
partial` (najnoviji pokušaj isječka, uspješan, s dovršenim koracima pakovanja, objedinjavanja i otpremanja:
  pravilo koje su slijedili sirovi artefakti, u okviru vlastite politike prijema
  `v8-shard-partial-provenance-v1`), preuzima tih 16 djelimičnih rezultata prema ID-u artefakta, objedinjuje ih
  (`prepare-v8-coverage.mjs combine`) i generiše c8 izvještaj s pragovima i prethodno navedenim ratchetom pokrivenosti.

Ne nastavlja uz neuspjeh. `combine` zaustavlja posao prije pokretanja c8 kada parcijalni artefakt nedostaje, pripada drugom pokušaju, pokretanju ili kandidatu, kada je izmijenjen (njegov zapakovani ili sirovi hash), kada je sirovi artefakt pod imenom parcijalnog artefakta, kada nije onaj koji je odabrao račun, kada je spojen pod drugim korijenom checkouta od ostalih ili kada navodi sirove ulaze, bajtove ili izvore kandidata koji nisu zapečaćeni manifest koji nosi. `prepare` i `merge-shard` odbijaju parcijalni artefakt pod imenom sirovog artefakta, a svaki očekivani shard mora sadržavati instrumentiranu pokrivenost. Provjera zapečaćenog manifesta je deklarativna: dokazuje da se parcijalni artefakt i manifest koji nosi podudaraju, a ne da je parcijalni artefakt sastavljen iz tih sirovih datoteka, pa krivotvoreni parcijalni artefakt koji je ponovo zapečaćen podudarnim manifestom prolazi, kao što je sirovi artefakt ranije prolazio. `tests/unit/build/v8-shard-partials.test.mjs` i
`tests/unit/build/v8-partial-selection.test.mjs` utvrđuju ova odbijanja;
`tests/unit/build/ci-coverage-per-shard.test.mjs` utvrđuje tok rada i izvršava njegove korake od početka do kraja.

Izmjereno na stvarnim pokretanjima (46251359087 i 46277472990): parcijalni artefakt zauzima 25–29 MB, dok je sirovi artefakt shard-a zauzimao 2.6–2.8 GB. Shard traje 40–70 s duže: `merge-shard` traje
55–90 s, a sirovo otpremanje koje zamjenjuje trajalo je 15–26 s. Najsporiji shard, s uključenim spajanjem, trajao je 27.8 minuta, približno 7 minuta manje od ograničenja od 35 minuta za `test-unit` (na svakom događaju). Korak spajanja ima dva ograničenja, pa se zbog zaglavljenog spajanja korak prekida, a shard i dalje zadržava svoje sirove datoteke: naredba se izvršava uz `timeout --kill-after=30s 300` unutar ljuske posla, a `timeout-minutes` od 6 minuta za korak ostaje zaštita izvršnog agenta. Samo ograničenje agenta nije se aktiviralo kada je shard 3 kandidata b156 zaglavio (posao 142010779551, otkazan 30 minuta kasnije na ograničenju posla). Njegova gomila iznosi 2048 MB po V8 izolatu: glavna nit i do 4 niti za provjeru ostaju unutar 16 GB izvršnog okruženja, dok je 8192 MB po izolatu omogućavalo ukupno 40 GB. Vrijeme se vraća u `test-coverage`: on više ne preuzima sirove artefakte (126–259 s; 211 MB parcijalnih artefakata umjesto 21.8 GB), više prvo ne oslobađa prostor na disku izvršnog okruženja (52–147 s; hostovani izvršni agent imao je 87 GB slobodno prije pokretanja tog koraka) i više ne izvršava spajanje sirovih podataka, zbog kojeg su Spajanje + izvještaj + provjera trajali 711–764 s; `combine` je trajao 26–29 s.

**Jedna promjena u brojkama.** Spajanje po shardovima slaže se s potpunim spajanjem svakog sirovog ulaza u broju izvršavanja na svakom pomaku svake funkcije (87,079 funkcija upoređeno u tom pokretanju, nijedna s različitim brojem), kao i u pogledu naredbi, linija i funkcija, koje su bile identične. Ne slaže se u načinu ugniježđivanja susjednih opsega: biblioteka za spajanje spaja susjedne opsege s jednakim brojem u svakom koraku, pa ugniježđivanje zavisi od redoslijeda kojim se uzorci susreću, a c8 broji jednu granu po opsegu. U tom pokretanju spajanje po shardovima izbrojalo je 1,360 više pokrivenih grana i ukupno 1,359 više grana: 84.86% postalo je 84.93% (+0.07 poena). To je jednokratna promjena metode, a ne šum: promjena redoslijeda istih ulaza potpunog spajanja pomjerila je broj grana za najviše 5 od 10,838 na uzorku od 159 sirovih datoteka. Prag pokrivenosti ne pomjera se zbog toga: `coverage.branches` (osnovica 65.08, smjer naviše) pada samo pri smanjenju, a `--require-tighten` je savjetodavan dok je `_policy.requireTighten` `false` (faza brzine). Osnovicu ponovo mjeri izdanje, a ne ova promjena.

**Kako je odlučeno o prebacivanju.** Do prebacivanja se spajanje po shardovima izvršavalo u pozadini na zahtjevima za povlačenje, pored potpunog spajanja, a `scripts/ci/compare-v8-coverage-shadow.mjs` upoređivao je ta dva rezultata (artefakt `coverage-shadow-compare`, čuvan 14 dana). Njegov uslov `acceptable` također je zahtijevao da ukupni brojevi grana ostanu unutar izmjerenog šuma redoslijeda (0.05% referentne vrijednosti), što razlika u ugniježđivanju iznad po konstrukciji premašuje, pa je kriterij prebacivanja `equivalent`: isti ulazi, skripte, funkcije i izvorne mape, isti broj na svakom pomaku te identične naredbe, linije i funkcije. Potpuno spajanje
(`prepare`, koje `select-v8-coverage.mjs` i dalje koristi kada vrsta nije navedena) i poređenje ostaju dostupni za lokalnu upotrebu: spojite iste zapečaćene sirove artefakte na oba načina i uporedite rezultate.

**Poznato ograničenje.** Parcijalni artefakt ne nosi dokaze o transformaciji, pa `combine` ne može projektovati raspored izvornog koda jednog sharda na drugi: unaprijed odbija parcijalne artefakte spojene pod različitim korijenima checkouta (`partial-checkout-roots-differ`). Hostovani izvršni agenti rade checkout pod jednom putanjom, pa se shardovi tamo nikada ne razlikuju. Varijabla repozitorija koja testne shardove zahtjeva za povlačenje šalje na samostalno hostovane slotove (isključena od 2026-10-28) pokreće ih pod različitim putanjama: kada je uključena, posao Coverage svakog takvog zahtjeva za povlačenje ne uspijeva zbog tog odbijanja, sve dok parcijalni artefakti ne budu nosili te dokaze (`docs/ops/RUNNER_BOX.md`).

Poznat je jedan slučaj koji mijenja brojeve izvršavanja: uzorak na nivou funkcije (bez detalja bloka) koji nosi broj. V8 prijavljuje funkcije bez detalja bloka samo kada se nikada nisu izvršile, a u 171 hiljadi stvarnih uzoraka funkcija nije se pojavio nijedan s brojem; inkrementalno spajanje zadržalo bi broj prva dva takva uzorka, pa bi rezultat zavisio od toga koji se uzorci prvi susretnu.

### Posao: `quality-extended`

Mješoviti posao, bez `continue-on-error` na nivou posla: korak koji prosljeđuje `--ratchet` obara posao pri izmjerenoj regresiji u odnosu na `quality-baseline.json`. Samo `check:circular-deps` i korak instalacije skenera su savjetodavni (`continue-on-error: true` na nivou koraka). Vanjski skeneri se instaliraju pomoću `gh release download`; `check:secrets` sam se preskače (izlaz 0) kada gitleaks nije prisutan, dok `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` prekidaju uz neuspjeh kada njihovo mjerenje nedostaje.

| Script                   | Validira                                                                                                                                                                                                                                               | Blokiranje                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `check:circular-deps`    | Nema kružnih zavisnosti (dpdm)                                                                                                                                                                                                                         | **Savjetodavno**                                     |
| `check:bundle-size`      | Veličina paketa ne prelazi ograničenje; nemjerljiva veličina također uzrokuje neuspjeh                                                                                                                                                                 | **Blokirajuće uz --ratchet**                         |
| `check:secrets`          | Skeniranje tajni (gitleaks) — preskače se ako binarna datoteka nije prisutna                                                                                                                                                                           | **Blokirajuće uz --ratchet**                         |
| `check:vuln-ratchet`     | Ranjivosti zavisnosti (osv-scanner) ne pogoršavaju se — `--ratchet` uzrokuje neuspjeh kao INCOMPLETE (izlaz 2) ako mjerenje nije obavljeno                                                                                                             | **Blokirajuće uz --ratchet**                         |
| `check:workflows`        | Provjera sintakse workflowa (actionlint + zizmor); nedostajući/neispravni skeneri, nevažeći izvještaji ili nedostajuća početna osnova za ratchet uzrokuju neuspjeh kao INCOMPLETE. Važeći nalazi slijede odabranu strogu/savjetodavnu/ratchet politiku | Potrebno izvršavanje; zizmor ratchet blokira u CI-ju |
| `check:openapi-breaking` | Javni API ugovor u odnosu na zaključane event commitove (osnovni commit spajanja PR-a, prethodni commit pri slanju, osnova merge-groupa; kod zakazanog/ručnog checkouta prvi roditelj); obavezno mjerenje neuspješno završava provjeru                 | **Blokirajuće uz --ratchet**                         |

### Zadatak: `docs-sync-strict`

Pokreće se za izmjene dokumentacije ili koda u prihvaćenim PR-ovima prema `main` ili `release/**`. Blokira spajanje u slučaju neuspjeha.  
Zadatak `docs-gates` u datoteci `quality.yml` također pokreće `check:docs-all` za te izmjene.

| Skripta                        | Validira                                                                                                                                                                                        | Blokiranje                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-provjera koja sekvencijalno pokreće 6 potprovjera navedenih u nastavku                                                                                                                     | Da                            |
| ↳ `check:docs-sync`            | Usklađenost verzija CHANGELOG-a i OpenAPI-ja, stroga `llm.txt` ogledala kada PR mijenja korijen i potpune provjere ogledala u režimu izdanja                                                    | Da                            |
| ↳ `check:docs-counts`          | Brojevi u proznom tekstu (broj pružalaca, broj migracija itd.). Dva režima: `pr` na funkcionalnim PR-ovima, `release` u svim ostalim slučajevima — pogledajte „Izvedene vrijednosti“ u nastavku | Da                            |
| ↳ `check:env-doc-sync`         | Svaka env varijabla u `.env.example` dokumentovana je u tabeli dokumentacije i obrnuto                                                                                                          | Da                            |
| ↳ `check:deprecated-versions`  | Označava verzije izričito pripisane alatu OmniRoute (3.6.x i ranije). Zanemaruje datume.                                                                                                        | Samo uz `--strict`            |
| ↳ `check:doc-links`            | Interne markdown veze u dokumentaciji vode do stvarnih datoteka (`[text]`/`(path)` oblik)                                                                                                       | Da                            |
| ↳ `check:fabricated-docs`      | Putanje, env varijable, CLI naredbe, nazivi hookova i putanje datoteka navedeni u dokumentaciji postoje u bazi koda. Stroga provjera putem `--strict`; bez zastavice se greška ublažava.        | Da (putem `--strict` u CI-ju) |
| `check:cli-i18n`               | CLI `t()` ključevi postoje u `bin/cli/locales/en.json` (oba režima); paritet pt-BR / zh-CN / zh-TW sa `en.json` samo u režimu izdanja                                                           | Da                            |
| `check:openapi-coverage`       | OpenAPI specifikacija obuhvata najmanje utvrđeni prag stvarnih ruta                                                                                                                             | Da                            |
| `check:openapi-security-tiers` | Oznake sigurnosnih nivoa u `openapi.yaml` usklađene su s klasifikacijama u `routeGuard.ts`                                                                                                      | **Savjetodavno**              |
| `check:openapi-routes`         | Svaka putanja u `openapi.yaml` razrješava se na stvarni `route.ts` (zaštita od halucinacija)                                                                                                    | Da                            |
| `check:docs-symbols`           | Svaka `/api/...` referenca u `docs/**/*.md` razrješava se na stvarni `route.ts` (zaštita od halucinacija)                                                                                       | Da                            |
| `i18n translation drift`       | Ogledala `docs/i18n/**` u odnosu na `.i18n-state.json` — savjetodavno na PR-ovima (ogledala se osvježavaju talasom prevođenja), strogo pri slanju i noću                                        | **Savjetodavno** na PR-ovima  |

#### Ogledala prijevoda su izvedene datoteke (režim PR-a u odnosu na režim izdanja)

Talas prevođenja (`docs/i18n-*` / `chore/i18n-*`, uključujući zakazani
`i18n-mirror-refresh.yml`) i osvježavanje izdanja ponovo upisuju prevedene mirrore i `.i18n-state.json`.
PR-ovi funkcionalnosti koji mijenjaju korijenski `llm.txt` također predaju njegove mehaničke kopije. Provjere mirrora
način rada određuju kroz `scripts/check/lib/gateMode.mjs` ovim redoslijedom: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, a zatim događaj u Actionsu. Lokalna pokretanja podrazumijevano koriste `release`.

- `check:docs-sync` pokreće svaku provjeru u načinu rada za izdanje. PR način rada provjerava verzije u package.json/OpenAPI,
  naslove korijenskog CHANGELOG-a i zamijenjenu dokumentaciju. Grana zaglavlja deklarisana kao prevodilac u
  `config/quality/derived-paths/*.json` pokreće obje provjere mirrora u strogom načinu rada. PR koji mijenja
  `llm.txt` ili njegove kopije pokreće strogu provjeru `llm.txt`, a PR koji mijenja prevedene mirrore CHANGELOG-a pokreće strogu
  provjeru CHANGELOG-a. Oba posla dokumentacije koriste prvog roditelja merge commita PR-a u Actionsu kao osnovu za razliku.
  Kada PR mijenja korijenski `llm.txt`, pokrenite
  `node scripts/i18n/sync-llm-mirrors.mjs` i predajte njegov izlaz zajedno s korijenskom izmjenom. Za ostale
  PR-ove provjera konzistentnosti toleriše naslijeđeno odstupanje `llm.txt` kada svaki mirror postoji,
  zadržava svoj separator `---` i sadrži ili tijelo iz korijena ili tijelo koje većina mirrora dijeli.
- `check:pr-derived-paths` dozvoljava ove mehaničke kopije uz izmjenu korijenskog `llm.txt` kada se predane kopije podudaraju
  s izlazom kopirnika iz osnovnih verzija, uključujući njihova zaglavlja lokalizacije. Ostali prijevodi slijede postojeća pravila
  za izvedene porodice.
- Hook za pre-commit pokreće `check-docs-sync.mjs --mode=pr` jer obično lokalno pokretanje podrazumijevano koristi
  način rada za izdanje, u kojem bi zastarjeli mirror naslijeđen iz osnove blokirao svako naredno predavanje
  sve dok se ne pokrene talas prevođenja. Isto pravilo važi za svaku provjeru koja podržava načine rada i koju pokreće Husky
  hook, pri čemu hook prosljeđuje `--mode=pr`, a pokretanja u načinu rada za izdanje daju strogu procjenu.
- Jedinični testovi sadržaja mirrora (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — način rada za izdanje provjerava svaku lokalizaciju. PR način rada provjerava samo mirrore koji su
  ažurni u odnosu na izvor na engleskom prema `.i18n-state.json` (hash cijele datoteke ili zabilježeni
  hash odjeljka koji test fiksira) i preskače zastarjele uz obrazloženje. Provjere porijekla `target_hash` pokreću se
  za svaku lokalizaciju u oba načina rada. Svježina se određuje po odjeljku `## `,
  a jedinični `run-translation.mjs` izračunava hash; dugačak odjeljak (inventar provjera u ovoj datoteci čini otprilike polovinu)
  znači da svaka izmjena u njemu ostavlja te mirrore zastarjelima, a njihove tvrdnje u PR načinu rada se preskaču
  do sljedećeg talasa. Sidro koje izvor na engleskom više ne sadrži vraća se na poređenje cijele datoteke.
- `i18n translation drift` — informativno na PR-ovima, strogo pri slanju, noću i pri izdanju, tako da
  zastarjeli mirror ne može biti uključen u izdanje.

`scripts/i18n/sync-llm-mirrors.mjs` (također izvezen kao `syncLlmMirrors()`, uz `--dry-run`)
ponovo upisuje mirrore `llm.txt` u PR-u koji mijenja njihov izvor. Osvježavanje izdanja, talas prevođenja i zakazani
`i18n-mirror-refresh.yml` također ga pokreću. Zakazano osvježavanje otkriva naslijeđeno odstupanje probnim pokretanjem
i sinhronizuje kopije prije `check:docs-all`.

Dvanaest SVG-ova za README u direktoriju `docs/diagrams/` generiše se automatski (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ponovo generiše sve). Svaki ima jedinični test poređenja bajtova
(`tests/unit/docs/readme-*-svg.test.ts`, posao `test-unit`) koji pada kada je predana datoteka zastarjela
u načinu rada za izdanje; u PR-u, `check:generated-artifacts` procjenjuje SVG koji PR mijenja, a odstupanje osnove prepušta
osvježavanju izdanja (pogledajte [Generisane datoteke i izvedene osnove zapisane pri izdanju](#generated-files-and-derived-baselines-written-at-release)) — a `check:docs-counts` čita kanonske brojeve iz njihovih `<text>` čvorova — zbog čega
korak za pretvaranje u konture zadržava svaki tekst pretvoren u konture u datoteci kao nevidljivi `<text>`. Provjera kanonskih brojeva SVG-ova čita datoteke navedene u
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, kao i `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`;
tvrdnje o besplatno-zauvijek, stavci kataloga, ponavljajućem fondu i faktorima bodovanja također čitaju
`promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Brojevi koje
ovi generatori crtaju (ukupan broj pružalaca, MCP alata, strategija rutiranja, pružalaca s besplatnim pristupom zauvijek, …) dolaze
iz snimka činjenica `docs/reference/derived-facts.json` putem `scripts/docs/readmeFacts.mjs`,
a ne iz literala, pa ponovna generacija dijagrama na bilo kojoj grani reprodukuje predanu datoteku.
`free-tier-budget.svg` crta svoje redove iz istog snimka (`code.freeTierBudget`, sažetak kataloga koji bilježi
ispitivač činjenica), pa izmjena `FREE_MODEL_BUDGETS` dospijeva na karticu pri sljedećem osvježavanju umjesto da CI postane crven.

### Izvedene vrijednosti: načini rada provjera `pr` i `release`

PR funkcionalnosti nikada ne upisuje vrijednost koja zavisi od stanja svoje osnove: broja pružalaca, migracija,
MCP alata i strategija, brojeva README SVG-ova, snimka činjenica. Jedan korak ponovo izračunava sve
njih, `npm run release:refresh-derived`, koji pokreću izdanje i noćni PR za osvježavanje izvedenih vrijednosti.
Zato je **između izdanja osnova namjerno iza aktivnog koda**, a provjera ili test koji bi poređivao stablo s aktivnim kodom
bio bi crven na svakom PR-u nakon što je druga grana dodala pružaoca. Provjere koje procjenjuju izvedene vrijednosti zato rade
u jednom od dva načina rada, određenih kroz `scripts/check/lib/gateMode.mjs` (prvo podudaranje pobjeđuje):

1. `--mode=pr|release` u komandnoj liniji;
2. varijabla okruženja `OMNIROUTE_GATE_MODE` (`pr` ili `release`);
3. automatski, na osnovu GitHub Actions događaja: `pull_request` čiji head nije `release/v*`,
   `merge_group` ili push na `omni-queue/**` → `pr`; sve ostalo (push, schedule,
   dispatch, PR za izdanje `release/v* → main`, bilo koje lokalno pokretanje) → `release`.

Šta `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) označava kao grešku u svakom režimu:

| Režim     | Greške                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Zahtijeva aktuelne činjenice |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `release` | Svaka provjera, stroga jednakost s činjenicama prikupljenim iz stabla (ponašanje koje je provjera uvijek imala): zastarjeli broj, verzija, prag pokrivenosti ili broj u SVG-u predstavlja STRICT odstupanje                                                                                                                                                                                                                                                          | Da                           |
| `pr`      | Samo ono što je promjena uradila, upoređeno s osnovom PR-a pomoću istih ekstraktora tvrdnji: (1) upravljana vrijednost koja nije postojala u osnovi za tu provjeru i datoteku („PR je izmijenio upravljani broj — vratite red na tekst iz osnove“); (2) obavezna tvrdnja koju je osnova sadržavala, a head izgubio. Invarijante sadržaja koje ne zahtijevaju činjenice pokreću se kao u režimu release; provjere koje se odnose samo na izdanje navode se i preskaču | Ne                           |

Datoteke s uputama za agente ne sadrže nijedan izvedeni broj: `AGENTS.md`, `llm.txt` (i njegove
kopije `docs/i18n/*/llm.txt`), bs ogranak `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` i svaka `skills/*/SKILL.md` upućuju na
izvor (na primjer `ROUTING_STRATEGY_VALUES` u `src/shared/constants/routingStrategies.ts`) i na
`npm run facts`. Invarijanta „Nema izvedenih brojeva (datoteka s uputama za agente …)“ označava broj
u tim datotekama kao grešku (provajderi, migracije, MCP alati i opsezi, strategije rutiranja,
faktori bodovanja, paketi režima) u oba režima, tako da osvježavanje izdanja nikada ne mora
prepisivati datoteku s uputama.

U režimu `pr` grane koje vrše upis mogu uređivati upravljane vrijednosti: `chore/derived-*`
(noćno osvježavanje PR-a), `release/v*` i talasi prevođenja `docs/i18n-*` i `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Paketi iz reda (`merge_group`, Mergify nacrti,
`omni-queue/**`) ne provjeravaju se ponovo: oni objedinjuju PR-ove koje je provjera već procijenila
pojedinačno.

Izlazni kodovi: `0` čisto · `1` STRICT odstupanje (ili blago odstupanje uz `--strict`) ili
kršenje upravljane vrijednosti · `2` infrastruktura — činjenice koda nije bilo moguće prikupiti
(tsx sonda nije uspjela ili je isteklo vrijeme; vremensko ograničenje je
`OMNIROUTE_FACTS_TIMEOUT_MS`, podrazumijevano 600000 ms) ili, u CI-ju, osnovu razlike PR-a nije
bilo moguće razriješiti. Izlazni kod 2 nikada ne predstavlja odstupanje dokumentacije: ponovo
pokrenite posao ili popravite okruženje.

Gdje se svaki režim pokreće:

| Gdje                                                                                                        | Način                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "Docs accuracy"                            | `pr` (automatski); job prosljeđuje osnovu kao `BASE_SHA` i izvršava checkout sa `fetch-depth: 2`                                                                                                                                                |
| `merge_group`, kandidati `omni-queue/**`, kompletna lista provjera merge traina                             | `pr`                                                                                                                                                                                                                                            |
| Release PR (`release/v* → main`), push događaji, zakazana i ručna pokretanja                                | `release`                                                                                                                                                                                                                                       |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                | HARD stavke se pokreću sa `OMNIROUTE_GATE_MODE=pr` ("da li je osnova uzrokovala problem?"); DRIFT stavka `derived-refresh` pokreće `npm run release:refresh-derived -- --check` (strogi prikaz, nikad ne otvara osnovu označenu kao neispravnu) |
| Release (`/generate-release` faze 0a i 1; povezivanje vještine je zasebna promjena koju je odobrio vlasnik) | `npm run release:refresh-derived` zapisuje izvedene datoteke; vlastite provjere release PR-a zatim se pokreću u načinu `release`                                                                                                                |
| `nightly-derived-refresh.yml` (dnevno, najviši `release/vX.Y.Z`, preskače se tokom zamrzavanja izdanja)     | `npm run release:refresh-derived -- --profile=nightly`; ako postoji razlika, ostavlja OTVOREN JEDAN PR iz `chore/derived-refresh`; nikad ga ne spaja                                                                                            |

Komande koje stoje iza toga:

- `npm run facts` ispisuje svaki izvedeni broj kao JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ispisuje jednu vrijednost, a `--snapshot` čita predani snimak umjesto
  aktivnog stabla. Izlaz 2 kada se činjenice ne mogu prikupiti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ponovo izračunava izvedene
  datoteke u jednom prolazu, ovim redoslijedom (ID-ovi koraka za `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snimak), `docker-pulls`, `numbers`
  (plan prepisivanja kontrolne provjere brojeva primijenjen na dokumentaciju, a zatim prenesen u njihove
  `docs/i18n/` preslike), `readme-diagrams`, `skills` (generisani `SKILL.md`), `e2e-timings` (preskače se dok stablo
  ne isporuči `syncE2eTimings`), `ui-keys` (uklanja ključeve koje je `en.json` ispustio i, sa
  `--rewritten-since=<ref>` — podrazumijevano `origin/main` — ponovo stavlja u red engleske vrijednosti
  prepisane od posljednjeg izdanja; vrijednosti se prevode u istom pokretanju pomoću pozadinskog sistema
  konfigurisanog u okruženju ili u `.env` (`OMNIROUTE_TRANSLATION_*`, čitaju se samo ti ključevi) ili pomoću
  Googleovog mehanizma. Bez pozadinskog sistema nikad ne zapisuje oznake `__MISSING__`: release profil
  ne uspijeva, noćno pokretanje preskače ključeve, a `--allow-untranslated` ih namjerno zapisuje), `llm-mirrors` i
  `verify-generated` (nakon zapisivanja, `check:generated-artifacts`
  i `check:agent-skills-sync` u načinu release moraju proći; preskaču se u `--check` i kada ih `--only`
  izostavi; neuspjeh je izlaz 2). Korak `changelog` je opcionalan (`--with-changelog`, samo release profil). `--profile=nightly`
  nikad ne mijenja tvrdnju o verziji. Sa `-- --check` ne zapisuje ništa i izlazi sa 1 kada bi se bilo koja datoteka
  promijenila ili kada upravljana vrijednost zahtijeva ručnu izmjenu (navodeći oboje); izlaz 2 označava
  infrastrukturni neuspjeh. `--json` ispisuje rezultat kao JSON. Korak `docker-pulls` sabira broj preuzimanja
  za `diegosouzapw/omniroute` i `cheaperinference/omniroute` na Docker Hubu i zapisuje formatiranu značku u
  `docs/badges/docker-pulls.json`. Korak se preskače u `--check`, a osvježavanje se nastavlja sa postojećom
  datotekom značke ako Docker Hub zahtjev ne uspije.
- `docs/reference/derived-facts.json` je snimak činjenica koje je koristilo posljednje osvježavanje. Samo
  osvježavanje ga zapisuje. README SVG generatori ga čitaju, a jedinični testovi u vrijeme PR-a upoređuju
  predanu dokumentaciju i generisane datoteke s njim — nikad s aktivnim kodom. Jedino poređenje aktivnog
  koda u skupu je "osvježavanje izdanja zatvara ciklus" u
  `tests/unit/check-docs-counts-sync.test.ts`: s aktivnim činjenicama, plan prepisivanja osvježavanja
  primijenjen u memoriji ne ostavlja nijedno STRICT odstupanje koje nije prijavljeno, a ponovno planiranje
  ne mijenja ništa.

Za lokalnu reprodukciju (lokalno pokretanje podrazumijevano koristi `release`):

```bash
npm run check:docs-counts                                       # release: strogo, aktivne činjenice
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ono prema čemu se procjenjuje feature PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ono što bi release prepisao
```

Bez razrješive osnove (bez `BASE_SHA`/`BASE_REF`, bez lokalnog `origin/release/v<version>`) lokalno
`pr` pokretanje ispisuje upozorenje i preskače razliku umjesto da ne uspije.

### Job: `i18n-ui-coverage`

| Skripta                           | Validira                                                                                                                                                                                                | Blokira                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | Pokrivenost UI i18n ključeva je ≥ 65%                                                                                                                                                                   | Da (u oba načina)          |
| `check:ui-icu`                    | Svaka poruka svakog UI kataloga kompajlira se pomoću `IntlMessageFormat`                                                                                                                                | Da (u oba načina)          |
| `check-ui-value-drift` (inline)   | Prepisana engleska **vrijednost** ne ostavlja za sobom zastarjeli prijevod                                                                                                                              | Da (samo u release načinu) |
| `check-new-key-coverage` (inline) | **Novi** engleski ključ preveden je na svakom lokalitetu — oznaka `__MISSING__:` se odbija                                                                                                              | Da (samo u release načinu) |
| `check-key-completeness` (inline) | Svaki UI katalog (i, sa `--catalog=cli`, svaki CLI katalog) sadrži tačno skup ključeva svog `en.json`; u načinu `pr`, svaki katalog koji je PR izmijenio poredi se sa samim sobom na osnovu merge baze  | Da (u oba načina)          |
| `check-translation-ratio`         | Omjer stvarnih prijevoda po lokalitetu (identičan engleskom / placeholder / nedostajući sadržaj izvan liste izuzetaka) ne smije premašiti `config/quality/i18n-translation-baseline.json` + toleranciju | Da (samo u release načinu) |

Zahtijeva `fetch-depth: 0` — kontrola odstupanja vrijednosti poredi `en.json` sa merge bazom.

**Dva načina (od 2026-11-13).** Feature PR dodaje ili prepisuje ključeve u `en.json` (i
`bin/cli/locales/en.json`) i ne mijenja nijedan drugi lokalitet; `check:pr-derived-paths` (posao
`pr-test-policy`, porodica `config/quality/derived-paths/translation.json`) obara feature PR koji
to uradi. Ostali lokaliteti se dovršavaju jednom po izdanju pomoću `release:refresh-derived`, koji poziva
`syncUiKeys()` u `scripts/i18n/sync-ui-keys.mjs` (dodaje ključeve koji nedostaju, uklanja izbačene, označava
prijevode prepisanog engleskog sa `rewrittenSinceRef`, prevodi), ili putem prevodilačkog talasa.
Kontrole čitaju način iz `scripts/check/lib/gateMode.mjs`: u načinu `pr` (feature PR-ovi,
`merge_group`, `omni-queue/**`) gore navedene kontrole za release način ispisuju `SKIP reason=pr-mode` i završavaju s
kodom 0; u načinu `release` (release PR, push-evi na `main`, `workflow_dispatch`, lokalna pokretanja) stroge su kao
i ranije, a na release PR-u kontrole koje uzimaju u obzir razlike dobijaju `BASE_REF=origin/main`, pa
procjenjuju svaki ključ koji je ciklus dodao ili prepisao. Lokalnu procjenu feature PR-a možete pregledati pomoću
`--mode=pr`.

PR koji i dalje mijenja kataloge lokaliteta u načinu `pr` (prevodilački talas, osvježavanje izdanja,
ispravka samo prijevoda) ne preskače se: `check-key-completeness` procjenjuje svaki katalog koji je izmijenio
u odnosu na isti katalog na merge bazi (`scripts/i18n/lib/touched-catalogs.mjs`) i obara PR zbog
ključa koji je katalog izgubio, ključa koji `en.json` nema, stvarnog prijevoda koji je pretvoren u oznaku
`__MISSING__:` ili u engleski tekst, ili vrijednosti koja više ne interpolira placeholder-e/oznake engleskog
niza koji PR nije dirao. Katalog nov u PR-u mora sadržavati cijeli skup ključeva iz `en.json`.
To pokriva, za kataloge koje PR mijenja, ono što bi vidjele kontrole omjera i CLI pariteta.

Jedinični testovi pariteta lokaliteta (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) prate iste načine kroz `tests/_helpers/localeParityMode.ts`: u
načinu `pr` preskaču provjere pariteta ključeva i osvježavanju izdanja prepuštaju paritet placeholder-a
ključeva čiji je engleski promijenjen od merge baze (svaki ključ kada plitki checkout posla jediničnih testova
ne može da je pročita). Taj pomoćni modul je **jedini** odobreni uslovni preskok po načinu:
`check:test-masking` broji `.skip(` i `{ skip: true }`, ali ne i izračunati
`{ skip: "<reason>" }` koji vraća, pa `tests/unit/locale-parity-mode.test.ts` utvrđuje spisak
testova kojima je dozvoljeno da ga koriste — dodavanje novog je izmjena tog spiska koja podliježe pregledu.

#### `check-ui-value-drift` — kontrola zastarjelih prijevoda

Otkriva jedinu i18n regresiju koju druge kontrole strukturno ne mogu vidjeti: engleska vrijednost
se prepiše, a prijevodi izvedeni iz _prethodnog_ engleskog ostanu nepromijenjeni, pa
korisnici koji ne koriste engleski nastavljaju čitati samouvjereno sročen, ali sada pogrešan tekst.

Ova funkcionalnost je stvarno objavljena. `oauthModal.googleOAuthWarning` je prepisan kada je dodat Antigravity
pomoćnik za prijavu (#5203); **39 od 43 lokaliteta** zadržalo je tekst koji operaterima govori da „kopiraju
cijeli URL i zalijepe ga ispod“ — tok koji se za tog pružaoca ne može dovršiti. To je
ostalo neprimijećeno do #8463 jer:

- `sync-ui-keys` dopunjava samo ključeve koji **nedostaju**, nikada one koji su **zastarjeli**;
- `check-ui-keys-coverage` broji prisutnost ključa, pa zastarjeli prijevod računa kao pokriven;
- `check-translation-drift` prati dokumentacijska ogledala `docs/i18n/<locale>/**.md` —
  nikada ne čita `src/i18n/messages/*.json`. Pokreće se u poslu `docs-sync-strict`: savjetodavno na PR-ovima,
  strogo pri push-u i noćnom pokretanju; prevodilački talas osvježava ogledala, a ne feature PR.

**Svjesno razlika, ne zasnovano na osnovnoj verziji.** Upoređuje `en.json` u odnosu na
osnovu spajanja sa radnim stablom; za svaki ključ čija se engleska vrijednost promijenila,
svaki lokalitet koji još uvijek sadrži netaknut prijevod smatra se zastarjelim. Ovo namjerno
**zamrzava postojeći dug** — razlika ne može otkriti iz kojeg je starog engleskog teksta
dugogodišnji prijevod potekao, pa provjera procjenjuje samo ono što trenutna izmjena
dodiruje. Alternativa (osnovna vrijednost heša po ključu) koštala bi generisanu datoteku od
oko 600 KB, što je 3× više od najveće postojeće osnovne datoteke, a mijenjala bi se pri
svakom i18n PR-u.

Dva načina da se ovo zadovolji:

1. ažurirati pogođene prijevode, ili
2. postaviti ih na `__MISSING__:<new english>` — runtime tada isporučuje ispravljeni engleski
   (`src/i18n/request.ts::deepMergeFallback`, #7258), a ključ se stavlja u red za prijevod.

Ako se **značenje** stringa promijenilo, prednost dajte **preimenovanju ključa**: novi ključ
ne može naslijediti zastarjeli prijevod. To je obrazac koji je korišten u #8463.

```bash
npm run i18n:check-value-drift          # strogo (ono što CI pokreće)
npm run i18n:check-value-drift:warn     # samo izvještaj
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izlazi s kodom 0 uz `SKIP reason=base-unresolved` kada se osnovni katalog ne može pročitati
(plitki klon bez osnovne reference), po uzoru na `check-openapi-breaking`. Samo u režimu
izdanja: feature PR prepisuje engleski tekst i tu se zaustavlja; osvježavanje izdanja
označava prijevode koje je ostavio iza sebe
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isti
`findStaleTranslations`).

### Posao: `i18n`

Potpuna matrica i18n provjera (jedan posao po lokalitetu). Cijeli posao je savjetodavan.

| Skripta                         | Provjerava                        | Blokira                                                       |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Potpunost prijevoda po lokalitetu | **Savjetodavno** (`continue-on-error: true` na cijelom poslu) |

### Posao: `pr-test-policy`

Pokreće se samo na zahtjevima za povlačenje.

| Skripta                | Provjerava                                                                                                                                      | Blokira |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PR-ovi koji mijenjaju produkcijski kod u `src/`, `open-sse/`, `electron/` ili `bin/` moraju uključiti ili ažurirati testove (Strogo pravilo #8) | Da      |
| `check:test-masking`   | Izmijenjene testne datoteke ne smiju smanjiti neto broj asercija niti dodati tautologije `assert.ok(true)`                                      | Da      |
| `check:pr-evidence`    | Tijelo PR-a navodi dokaze iz testova/VPS-a za izmjenu (mehanizuje Strogo pravilo #18 pretraživanjem teksta PR-a — krhko, vidi Zaostatke)        | Da      |

### Posao: `test-vitest`

Pokreće se nakon `build`. Blokira spajanje ako ne uspije.

| Paket            | Provjerava                                             | Blokira                                                                                                     |
| ---------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 alata), autoCombo, keš — vitest runner | Da                                                                                                          |
| `test:vitest:ui` | Testovi UI komponenti — vitest runner                  | **Blokira** — postojeći neuspjesi izričito su isključeni u `vitest.config.ts`; novi neuspjesi obaraju posao |

### Posao: `test-doc-pinned`

Pokreće se na zahtjevu za povlačenje bez koda koji mijenja dokumente ili kataloge poruka
(`code != 'true'` i `docs == 'true'` ili `i18n == 'true'`). Blokira spajanje ako ne uspije
(uslov prijema `pr-without-code`, koji odražava `if` uslov posla).

Takav PR preskače jedinične, Vitest i integracijske poslove, ali neki testovi čitaju dokument
ili katalog kao datoteku (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 2026-11-28 pokretali su se samo u paketu omni-queue, gdje je
docs PR koji bi pokvario jedan od njih cijeli paket označio kao neuspješan.

| Skripta                                       | Radi                                                                                                                                     |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navodi praćene testne datoteke koje imenuju izmijenjeni dokument ili katalog, odnosno direktorij koji ga sadrži                          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pokreće tu listu naredbama iz `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, preuzetim iz `package.json` |

Izmijenjene datoteke čitaju se iz merge commita zahtjeva za povlačenje, u odnosu na prvog
roditelja prema mergeu (`git diff --name-only --no-renames HEAD^1 HEAD`): ono što PR mijenja
povrh osnovnog vrha, pri čemu se uključuju obje putanje preimenovanja. Posao ne imenuje SHA
događaja i ne dohvaća ništa, a ne uspijeva ako checkout nije spajanje s dva roditelja.

Test imenuje datoteku literalanom putanjom, importom (relativnim ili kroz aliase
`@/` i `@omniroute/open-sse/`) ili predloškom s interpolacijom, čiji se statički direktorij
uzima u obzir (`docs/i18n/${locale}/...` imenuje `docs/i18n`). Prati se jedan nivo pomoćnih
modula: netestni modul unutar `tests/` ili `scripts/` koji imenuje izmijenjenu datoteku
vezuje svaki test koji ga importuje ili imenuje njegovu putanju. Odabir je namjerno sklon
pokretanju testa. Datoteka koju ne prikuplja nijedan paket ovog posla (e2e specifikacija,
test podpaketa) navodi se u sažetku posla i ne pokreće.

Prazan odabir završava posao prije bilo kakve instalacije. Ako u razlici postoji kôd, posao preskače: poslovi za jedinice, Vitest i integraciju pokreću svaki test.

Ono što odabir još uvijek ne može vidjeti i zato se i dalje pokreće samo u grupi:

- dokument do kojeg se dolazi kroz dva ili više pomoćnih modula (pomoćni modul pomoćnog modula);
- dokument koji čita skripta koju test pokreće bez navođenja putanje skripte kao literala, ili modul unutar `src/` ili `open-sse/` koji test uvozi.

### Noćni tokovi rada (zakazani, savjetodavni)

Oni se pokreću prema cron rasporedu (i putem `workflow_dispatch`), nikada na PR-ovima. Svi su savjetodavni.

| Tok rada               | Provjerava                                                                                                                                                                      | Blokiranje       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | testove svojstava fast-check s nasumičnim početnim brojem + velikim brojem pokretanja                                                                                           | **Savjetodavno** |
| `nightly-resilience`   | provjeru rasta memorije heap-a, ubrizgavanje haotičnih grešaka, k6 opterećenje/izdržljivost                                                                                     | **Savjetodavno** |
| `nightly-llm-security` | zaštitu od promptfoo ubrizgavanja (način blokiranja) + garak probe (preskače se bez tajne provajdera)                                                                           | **Savjetodavno** |
| `nightly-schemathesis` | fuzz testiranje OpenAPI ugovora (schemathesis) protiv pokrenutog OmniRoute-a koristeći `docs/openapi.yaml` — otkriva kršenja specifikacije / neobrađene greške 500 (Faza 8 B.4) | **Savjetodavno** |
| `nightly-mutation`     | rezultat Stryker mutacijskog testiranja kroz brzu putanju jedinica — preživjeli mutanti otkrivaju slabe provjere tvrdnji                                                        | **Savjetodavno** |
| `nightly-compat`       | matricu kompatibilnosti Node engine-a kroz podržane raspone `engines.node`                                                                                                      | **Savjetodavno** |

Osnovne vrijednosti performansi (heap, TTFB, vrijeme izgradnje) se bilježe, ali ne predstavljaju uslov: pogledajte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza brzine (2026-08-30 → v4.0 LTS): svaka osnovna linija olabavljena za 20%

Odluka vlasnika (2026-08-30): do modularizacije v4.0, brzina isporuke je važnija od zadržavanja linije duga. Svaki** numeric** osnovna linija rachet je olabavljena za 20% u jednom prolazu koji se može revidirati, a faza je deklarirana u `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Šta se promenilo                                                                                                                                                                               | Gdje                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — niži-je-bolji broji × 1,2, veći-je-bolji procenti ÷ 1,2 (podatak pokrivenosti 60 zadržan, `eslintErrors` ostaje 0, `eslintWarnings` 0 → 20% zamrznutog broja potiskivanja) | `quality-baseline.json` (`_relax_velocity_2026_08_30` bilješke navodi svaki prije → poslije)           |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                               | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, svaka `frozen[*]` / `testFrozen[*]` kapa linije × 1.2                                                                                                                        | `file-size-baseline.json`                                                                              |
| po datoteci / po-TS-kodu broji × 1.2                                                                                                                                                           | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                            | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` postaje savjetodavna dok `_policy.requireTighten === false`                                                                                                                | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| noćne `bank-ratchet-shrinks` pauze (to bi nagomilalo izmjereno smanjenje i poništilo prostor za glavu)                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

Liste dopuštenja (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) su** ne** budžeta i nisu dirali. vrata politike Pass/fail (tajne, SQL pravila, docs/env ugovor, i18n paritet, jedinični testovi) su nepromijenjena — crveni test je i dalje crveni test.

**Alati**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednokratno opuštanje (`scripts/quality/relax-baselines.mjs`); odbija da se kandiduje dva puta sa istom notom.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mjeri svaku numeričku kapiju na način na koji to radi CI i ispisuje preostali prostor za glavu po kapiji (`scripts/quality/baseline-headroom.mjs`). Noćni `baseline-headroom` posao objavljuje tabelu u sažetku izvođenja toka posla i prenosi svoj JSON/Markdown izvještaj kao `baseline-headroom-<run_id>`, koji se čuva 90 dana. Upozoravajući i kritični redovi identifikuju kapije unutar 10% svoje granice ili već iznad nje. Pregledajte ove izvještaje kao rano upozorenje za budžete koji se troše; pregledajte `_rebaseline_*` bilješke uvredljive kapije. Posao više ne stvara ili ažurira trajni problem; #12149 čuva raniju istoriju izvještaja.

**Način rada novog koda (Clean-as-You-Code) — od 2026-08-30, PR samo brzi put**

Na `pull_request` događajima `quality.yml` prenosi `--base-ref <PR base SHA>` na `check:file-size`, `check:complexity-ratchets` i `check:dead-code`. Za `check:complexity-ratchets` i `check:dead-code` kapija uspoređuje HEAD sa bazom spajanja** ograničeno na datoteke koje je PR dodirnuo** (`scripts/check/newCodeMode.mjs`: baza spajanja je materijalizirana u odbačenom `git worktree`, ESLint/knip se izvodi tamo i na HEAD, brojevi po datoteci se razlikuju):

- **blokiranje** — je PR dodao kršenja cyclomatic/cognitive ili mrtve izvoze u datoteke koje je promijenio (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` u dnevniku);
- **savjetodavni** — globalni ukupni u odnosu na zamrznutu osnovnu liniju. Naslijeđeni drift nikada ne crveni nedužni PR; drift se ponovo zamrzava pri pomirenju oslobađanja i prati ga posao u visini glave.

`check:file-size` uses the base ref on its own terms (`scripts/check/check-file-size.mjs`, #8522): it checks every source and test file in the tree, reads each one's line count at the PR base with `git show`, and fails a file only when it grows past the larger of its baseline ceiling (`frozen` / `testFrozen`, or `cap` / `testCap` for a file outside the baseline) and its base size. A file that already drifted on the base therefore never reds an innocent PR.

`check:boundary:ratchet` primjenjuje isto pravilo na svoj pojedinačni broj (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): na PR događajima i `quality.yml` brza vrata i `ci.yml` lint posao prolaze PR bazu SHA, osnovno urezivanje se mjeri iz `git archive` izvoza, a PR ne uspijeva samo kada njegov `open-sse → src` broj rubova prelazi veći od `metrics.boundaryOpenSseToSrc` i broja na bazi. Pomeranje baze iznad plafona je prijavljeno (`base drift herdado`), ali nikada ne crveni nevini PR; push → main zadržava apsolutni plafon, a nerazrješiva baza SHA se vraća na njega uz upozorenje. U slučaju relativnog kvara, kapija navodi do deset uvoznih rubova koji su odsutni iz baze kao `[boundary] new edge: <from> → <to>` prije presude i prijavljuje koliko ih je izostavljeno. U GitHub akcijama, svaka navedena ivica također proizvodi napomenu o grešci, povezanu s datotekom za uvoz kada se njena putanja uklapa u ograničenje prikaza od 200 znakova i ne sadrži naslijeđeni marker naredbe `##[` toka posla.

Kandidat za omni-red (potisak na `omni-queue/**`, pogledajte [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) dobija isti tretman kao i zahtjev za povlačenjem: oba toka posla prosljeđuju bazu kandidata (`needs.changes.outputs.candidateBase`) kao `--base-ref`, a `check:ts7-diagnostics-ratchet` se također pokreće protiv nje. Za dve kapije novog koda osnova za poređenje je da sam SHA, a ne prvi roditelj vrhunskog urezivanja spajanja, tako da se ocenjuje svaki zahtev za povlačenje grupe.

`workflow_dispatch` radi, puštanje zelenog sweep-a i noćni headroom posao nemaju PR bazu i zadržavaju apsolutnu (globalnu) usporedbu. Pokrivenost, dupliciranje i pokrivenost tipa za sada ostaju globalni (njihovi alati ne proizvode jeftinu razliku po fajlu) — kandidati za isti tretman.

**Zatvaranje faze na v4.0 (LTS = čvršće nego prije, a ne "vratak u normalu")**

1. Na čistom `release/v4.0.0` savjetu: `npm run quality:headroom --json` za zapis, zatim `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — svake kapije za provjeru tipa svaka osnovna linija pada na izmjerenu vrijednost.
2. Izbrišite `_policy` iz `quality-baseline.json` (ponovno aktivirajte `--require-tighten` i noćno bankarstvo), vratite `THRESHOLD = 36` (ili noviji) u `check-openapi-coverage.mjs`.
3. Zategnite preko mereno gde se modularizacija isplatila: veličina datoteke `cap` se vraća na 1000 (ili 800), spratovi pokrivenosti + 5, mrtvi izvozi 0 za modularizovane pakete.

## Ratchet osnovna vrijednost (`quality-baseline.json`)

Ratchet engine (`scripts/quality/check-quality-ratchet.mjs`) čita `quality-baseline.json`
i upoređuje ga sa upravo prikupljenim `quality-metrics.json`. Svaka metrika koja nazaduje
izvan svog epsilon-a obara build. U `ci.yml` engine se pokreće dva puta, nad disjunktnim podskupovima
osnovne vrijednosti: `--only coverage.` u `test-coverage` i `--except coverage.` u `quality-gate` (pogledajte
[Ratchet pokrivenosti se pokreće u `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Trenutno praćene metrike:

| Metrika               | Smjer  | Značenje                              |
| --------------------- | ------ | ------------------------------------- |
| `eslintWarnings`      | `down` | Broj ESLint upozorenja ne smije rasti |
| `coverage.statements` | `up`   | Pokrivenost naredbi ne smije opasti   |
| `coverage.lines`      | `up`   | Pokrivenost linija ne smije opasti    |
| `coverage.functions`  | `up`   | Pokrivenost funkcija ne smije opasti  |
| `coverage.branches`   | `up`   | Pokrivenost grana ne smije opasti     |

Za ažuriranje osnovne vrijednosti nakon stvarnog poboljšanja:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Zastavica `--update` upisuje trenutno izmjerene vrijednosti u `quality-baseline.json`.
Evidentiranje poboljšanja dio je release/noćnog rada, a ne rada na feature PR-u:
`--require-tighten` (Faza 6A.5) obara neevidentirano poboljšanje samo u release režimu (push, raspored, release PR,
lokalna pokretanja). U feature PR-u (`pr` režim provjere) ispisuje poboljšanje kao informaciju i
prolazi; regresija obara provjeru u oba režima. Tokom faze ubrzanja ovo je samo informativno svuda
(`_policy.requireTighten: false`). Pogledajte
[Generisane datoteke i izvedene osnovne vrijednosti zapisane pri release-u](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: učestalost osvježavanja i ručni okidač

**Obuhvat.** Na pull requestu (`CODEQL_RATCHET_SCOPE: auto` u `ci.yml` → `quality-gate` i
`quality.yml` → `lint-guard`) provjera procjenjuje ono što PR uvodi: otvorena CodeQL upozorenja iz
vlastite analize PR-a (`refs/pull/N/head`, pri završnom commitu) čiji broj upozorenja nije otvoren na
osnovnoj grani. Provjera pada samo kada PR uvede najmanje jedno upozorenje, a broj na osnovnoj grani
uvećan za uvedena upozorenja premašuje `metrics.codeqlAlerts.value`. Čeka najviše
`CODEQL_RATCHET_WAIT_SECONDS` (900 u oba workflowa; `--wait` ima prednost nad njim), uz provjeru svakih 60 s,
na analizu završnog commita. Greška 5xx ponavlja se jednom. Ako nema analize ili se dogodi druga API greška,
vraća se na release obuhvat u nastavku i to navodi u dnevniku. Kada je osnovna grana već iznad
ograničenja, PR obuhvat ispisuje `::warning` napomenu ("release over the CodeQL ceiling: N > M")
u provjeri PR-a bez obaranja PR-a. Lokalnu presudu za PR možete ponoviti pomoću
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Gdje release obuhvat blokira.** Release obuhvat broji otvorena upozorenja zadane grane
u odnosu na ograničenje. Blokira samo push-eve na `main`: `ci.yml` i `quality.yml` pokreću se pri pushu
samo za `main` i `omni-queue/**`, korak ima `continue-on-error` za kandidata omni-queue,
a Release-Green ga evidentira kao stavku DRIFT, koja nikada ne otvara base-red. Zato prije `main` release
iznad ograničenja ništa ne blokira: dva PR-a koji svaki dodaje jedno upozorenje na osnovu sa 5 upozorenja
oba prolaze, a release doseže 7 bez crvene provjere, uz samo `::warning` na kasnijim PR-ovima.
Opcija `validate-release-green.mjs --codeql-hard` (podrazumijevano isključena; odluka vlasnika)
čini izmjereni broj iznad ograničenja HARD, pa otvara base-red problem koji zadržava mergeove.
Preskočeno mjerenje ostaje DRIFT. Njeno uključivanje u `nightly-release-green.yml` takođe zahtijeva
`security-events: read` i `GH_TOKEN` u koraku validacije. Bez njih ratchet preskače provjeru, a stavka prijavljuje
"not measured".

Release obuhvat čita **stanje repozitorija, osvježeno prema rasporedu — ne po PR-u.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` prijavljuje
`state: configured`, `schedule: weekly`: GitHubovo skeniranje iz podrazumijevanog podešavanja, a ne analiza
pri svakom pushu. Posljedica: nakon mergea PR-a koji ISPRAVLJA upozorenja, release obuhvat nastavlja čitati
stari, viši broj sve dok se ne pokrene sljedeće skeniranje prema rasporedu. Otvoreni PR-ovi procjenjuju se u PR
obuhvatu, pa ih zastarjeli broj iz releasea više ne označava kao crvene.

**Ručno osvježavanje**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ponovo pokreće
analizu i objavljuje upozorenja u roku od nekoliko minuta. Prvo pročitajte `.github/workflows/codeql.yml`
— njegovo zaglavlje objašnjava da je ograničeno samo na **`workflow_dispatch` jer je u sukobu sa
GitHubovim "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Vraćanje okidača `push`/`pull_request`/
`schedule` prvo zahtijeva **radnju vlasnika**: Settings → Code security →
CodeQL: Default → Advanced. Ne dodajite okidač `schedule:` bez tog prebacivanja —
to će samo proizvoditi neuspješna pokretanja.

**Poostravajte osnovnu vrijednost nakon pada broja** — `node scripts/check/check-codeql-ratchet.mjs
--update` upisuje novi izmjereni broj u `quality-baseline.json` →
`metrics.codeqlAlerts.value`, tako da ratchet ne dopušta neprimijećenu regresiju nazad
na staro ograničenje. Primjer iz prakse (2026-09-02/03): PR #12502 ispravio je 7 stvarnih upozorenja
(13 → 6 izmjerenih otvorenih); PR #12530 pooštrio je zamrznutu osnovnu vrijednost sa 11 → 6 kako bi se podudarala;
preostalih 6 zatim je odbačeno uz obrazloženje za svako upozorenje, čime je broj otvorenih smanjen na 0.

**Odbacivanje upozorenja je odluka operatera (Strogo pravilo #14)** — nikada ne odbacujte CodeQL upozorenje
bez bilježenja tehničkog obrazloženja u komentaru odbacivanja: `won't fix` za zahtjev uzvodnog protokola,
`used in tests` za testnu fixture, `false positive` za sanitizer koji CodeQL ne može vidjeti (presedan:
`docs/security/ERROR_SANITIZATION.md`).

---

## Pravila ponovnog pokretanja testova (WS5.4, v3.8.49)

Ponovno pokretanje je po pokretaču, nikad globalno za sve — globalno ponovno pokretanje pretvara stvarne regresije
u nevidljive nestabilnosti:

| Pokretač         | Pravila                                                                                                                                          | Zašto                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` samo u CI-ju, uz `trace: on-first-retry`                                                                                            | Vrijeme izvršavanja preglednika/mreže zaista je nedeterminističko; svako ponovno pokretanje s praćenjem pretvara nestabilnost u dijagnosticirani artefakt |
| Vitest           | BEZ globalnog ponovnog pokretanja. Dokazano nestabilan test dobija eksplicitno ponovno pokretanje po testu (vidljivo u diffu, pregledano u PR-u) | Lista izolovanih testova ostaje u repozitoriju, nikad nije netransparentna                                                                                |
| node:test (unit) | BEZ ponovnog pokretanja, ikad                                                                                                                    | Nestabilan jedinični test je greška u testu — popravite ga, nemojte ga ponovo pokretati                                                                   |

Ciljni SLO-ovi kada telemetrija nestabilnosti bude dostupna (WS5.2/5.3): <1% stopa nestabilnosti po testu
(prag „popravi odmah“), ≥95% stopa prolaznosti po cjevovodu. Referentne vrijednosti iz industrije —
ponovo ih kalibrišite na osnovu naših vlastitih mjerenja.

## Odstupanje mehanizma kontrole (Ratchet Drift) na nivou izdanja (WS5.5, v3.8.49)

Kada mehanizam kontrole (veličina datoteke, složenost, eslint upozorenja) regresira na ČISTOM vrhu izdanja (release tip) — tj. KOMBINACIJA spajanja (merges) ga je dovela do regresije, a nijedan pojedinačni PR ne reproducira regresiju na svojoj grani — popravka pripada kapetanu izdanja (release captain), jednom, na grani izdanja: preferirajte ekstrakciju/refaktorisanje; ponovno baziranje (rebaseline) vršite samo uz dokumentovani unos opravdanja. Nikada ne gurajte kombinovano odstupanje na PR saradnika, i nikada ne vršite ponovno baziranje po PR-u (to skriva stvarne regresije). Prvo napravite razliku: reproducirajte crveno stanje (red) u odnosu na čisti vrh u probnom radnom stablu (probe worktree) prije nego što pretpostavite da ga je vaš PR uzrokovao.

## Generisane datoteke i izvedene osnovne vrijednosti (zapisane pri objavi)

Plan za 2026-11-13. („izvedeni brojevi i tekstovi razrješavaju se samo pri objavi“): PR funkcionalnosti mijenja
**izvor** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog vještina,
katalog besplatnog nivoa, novu e2e specifikaciju. Ne regeneriše datoteke izračunate iz tog izvora
i ne upisuje izmjereno poboljšanje u osnovnu vrijednost. Te datoteke se prepisuju jednom, osvježavanjem
objave (`release:refresh-derived`) ili noćnim PR-om za osvježavanje. Prije ovoga, svaki PR
za funkcionalnost sadržavao je vlastitu regenerisanu kopiju i dolazilo je do konflikta sa sljedećim spajanjem (2026-11-13: 30 od 321 otvorenog
PR-a prepisalo je `PROVIDER_REFERENCE.md`, a 26–28 ih je prepisalo dijagrame u README datotekama).

**Zaštita.** `check:pr-derived-paths` (posao `pr-test-policy`) obara PR funkcionalnosti koji mijenja
datoteku iz porodice u `config/quality/derived-paths/`:

| Porodica    | Datoteke                                                                                                                                                                                                                                                         | Prepisuje                                                                                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dvanaest generisanih README SVG-ova; `skills/*/references/**`; datoteke `SKILL.md` koje nemaju prilagođeni blok | `release:refresh-derived` (činjenice, docker-pulls), `node scripts/release/reach-facts.mjs` (noćno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                       |

Pisci (`release/v*`, `chore/derived-*` i `chore/bank-ratchet-*` za osnovne vrijednosti) izuzeti su; isto važi
i za PR koji mijenja samo jednu porodicu i njene prateće datoteke (za `generated`: skripte generatora,
njihove testove, ulaze za agent-vještine — `src/shared/constants/agentSkills.ts`, ručno pisanu dokumentaciju u `skills/**`,
`docs/openapi.yaml` — i `changelog.d/**`), npr. promjenu rasporeda heroja zajedno s njegovim regenerisanim SVG-om,
ili ispravku vještina čiji test čita regenerisane datoteke `SKILL.md`. Datoteka `SKILL.md` s
ručno pisanim blokom `<!-- skill:custom-start -->` nije dio porodice: njen prilagođeni blok ostaje
urediv pored funkcionalnosti.

Čišćenje siročadi takođe se ne procjenjuje prema porodicama: PR može obrisati `docs/i18n/<locale>/<doc>`
kada je osnovica za spajanje sadržavala tu presliku, a `<doc>` više ne postoji u glavi PR-a, i može uređivati
`.i18n-state.json` samo radi uklanjanja takvih dokumenata iz `sources`. Zaštita navodi te datoteke pod
`orphan-cleanup`. Brisanje preslike dokumenta koji još uvijek postoji i dalje predstavlja kršenje: nijedan drugi
cjevovod ne prati to stanje, a preslike `llm.txt` i `CHANGELOG.md` imaju vlastite pisce.

**Provjere, prema načinu rada kapije** (`scripts/check/lib/gateMode.mjs`; pomoćnik
`scripts/check/lib/derivedArtifactScope.mjs`):

| Provjera                                                                             | `release` (push, raspored, release PR, lokalno)                                  | `pr` (feature PR, queue batch)                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                            | svaka vještina mora biti jednaka izlazu generatora                               | samo vještine čiji generisani tekst (izvan prilagođenog bloka) ili `references/` PR mijenja; u suprotnom `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README SVG-ovi + e2e vremena; zahtijeva punu historiju) | svaki SVG jednak je izlazu svog generatora; svaka specifikacija ima unos vremena | samo artefakti koje PR mijenja; ostali `SKIP reason=pr-mode`; bez baze razlika → svaki artefakt se procjenjuje (sigurni neuspjeh)                                                                                 |
| Testovi poređenja bajtova README SVG-ova (`tests/unit/docs/readme-*-svg.test.ts`)    | svaki SVG                                                                        | samo SVG koji PR mijenja, kada se baza može razriješiti; `test-unit`-ov plitki PR checkout nema bazu, pa se test tamo preskače uz `SKIP reason=base-unresolved`, a `check:generated-artifacts` preuzima poređenje |
| Potpunost e2e vremena (`tests/unit/balance-e2e-shards.test.ts`)                      | svaka specifikacija ima unos                                                     | isto pravilo kao za SVG testove (nova specifikacija pokreće se s medijanskom težinom)                                                                                                                             |
| `check-quality-ratchet.mjs --require-tighten`                                        | neevidentirano poboljšanje uzrokuje neuspjeh (osim `_policy`)                    | poboljšanje se prijavljuje, ali nikad ne uzrokuje neuspjeh; regresija i dalje uzrokuje neuspjeh                                                                                                                   |

Način rada `release` zadržava procjene, izlazne kodove i poruke koje su ove provjere imale prije podjele; dodaje se najviše jedan red koji navodi razriješeni način rada (`[agent-skills-sync] mode=release (auto: local run)`). Testovi se preskaču putem opcije `{ skip: releaseOnlyUnlessTouched(...) }` za node:test, koju `check:test-masking` navodi u bloku samo za izvještaj (to nije ni `.skip(` ni `{ skip: true }`, pa se ne računa kao strogo preskakanje). `check:generated-artifacts` se pokreće tamo gdje se baza može razriješiti: u poslu `lint` (`fetch-depth: 0`), odmah nakon `check:agent-skills-sync`. Lokalno, `npm run check:generated-artifacts -- --mode=pr` prikazuje šta taj korak procjenjuje na PR-u. Unakrsna provjera ukupnog broja providera u `check:docs-counts` („Ukupan broj referenci providera (dokumentacija naspram aktivnih modula)“) dio je provjere brojeva i prati vlastite načine rada te provjere.

Namjerno nisu dio nijedne porodice: policy datoteke o kojima odlučuju ljudi (`gate-manifest.json`, liste dozvola, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) i gornje granice koje feature PR možda mora uređivati zajedno s kodom (unosi metrika u `quality-baseline.json`, osnovne vrijednosti za provjeru tipova, veličinu datoteka i složenost, `eslint-suppressions.json` — koje se uklanjaju pokretanjem pre-commit ESLint-a kada PR ispravi zamrznutu povredu). `src/i18n/routeNamespaces.generated.json` je također generisan, ali ostaje u feature PR-ovima: aplikacija ga uvozi tokom izvršavanja, pa ne može čekati osvježavanje.

## Grupisanje smanjenja mehanizma kontrole (Banking Ratchet Shrinks) — smjer prema dolje (#8584)

Mehanizam kontrole je samo napola automatski, i to je pogrešna polovina. **Povećanje** ograničenja (cap) je ručna JSON izmjena koja traje deset sekundi i najbrži je način za deblokadu crvenog PR-a. **Smanjenje** zahtijeva da neko pokrene `--update` i commituje rezultat — i sve dok posao `bank-ratchet-shrinks` nije implementiran, nijedan radni tok ga nije pokretao. Izmjerena posljedica (2026-07-25): 18 zamrznutih datoteka već na ili ispod ograničenja od 800 linija za nove datoteke, najgora na 132× (`src/shared/validation/schemas.ts`, 19 linija koje nose ograničenje od 2,523); gornja granica složenosti se pomjerila `1794 → 2169` kroz ~37 bilješki o ponovnom baziranju sa tačno jednim smanjenjem (−1); i "zategni putem `--update` u sljedećem ciklusu" napisano 31 put, a ispoštovano jednom. Ograničenje koje nadživi kod koji ga je zaslužio tiho pretvara svaku završenu dekompoziciju u dozvolu za rast za bilo koga ko sljedeći uređuje datoteku.

`nightly-release-green.yml` → posao **`bank-ratchet-shrinks`** zatvara tu petlju:

|               |                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Pokreće se na | `schedule` (3×/dnevno) + `workflow_dispatch` — namjerno **NE** na `push`                                     |
| Mjeri         | najviši `release/vX.Y.Z`, ista rezolucija + zaštita od injekcije kao `release-green`                         |
| Piše          | `check:file-size --update` i `check:complexity-ratchets --update` (oba su samo za smanjenje po konstrukciji) |
| Verifikuje    | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                     |
| Isporučuje    | jedan uvijek aktuelan PR u odnosu na granu izdanja — prisilno ažuriran, nikada spaman                        |

Grupisanje (Banking) se koristi umjesto rada po push-u jer nema zahtjeva za latencijom (smanjenje bankirano unutar 8h je u redu), dok bi pokretanje po spajanju (per-merge) ponovo gradilo PR granu tokom kampanja spajanja i plaćalo puni ESLint prolaz svaki put. Detekcija ostaje na push-u (`release-green`); samo se grupisanje (banking) vrši serijski.

### Sigurnosni verifikator

Posao piše u osnovne vrijednosti (baselines) bez nadzora, pa je `verify-ratchet-bank.mjs` ono što to čini prihvatljivim. On upoređuje (diffs) stablo nakon `--update` sa `HEAD` i **prekida posao prije nego što postoji bilo kakav commit** — ne otvarajući PR — osim ako je svaka promjena jedna od:

- numerički unos `frozen` / `testFrozen` **smanjen** ili **uklonjen**
- `complexity-baseline.json` → `count` **smanjen**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **smanjen**

Sve ostalo ne uspijeva: povećanje broja, dodavanje unosa, promjena `cap`/`testCap`, ili brisanje/prepisivanje `_rebaseline_*` bilješke (te bilješke su revizijski trag zašto svaka gornja granica postoji i pohranjene su unutar istog `frozen` objekta kao i unosi datoteka). Bot koji bi mogao povećati ograničenje bio bi strogo gori od statusa quo. Regresijska zaštita: `tests/unit/verify-ratchet-bank.test.ts`.

Posao nikada ne gura (push) na `release/*` — čovjek spaja PR, tako da loše mjerenje ne može dospjeti bez pregleda.

## Politika liste dozvoljenih

Svaka kapija koja ne može propasti na već postojećim kršenjima koristi zamrznutu listu dopuštenja (npr. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politika je:

**Popravite osnovni uzrok; koristite listu dozvoljenih samo kada je kršenje već postojeće i ne može se popraviti u istom PR.**

Prilikom dodavanja unosa na listu dozvoljenih:

1. Uključite komentar uz obrazloženje.
2. Navedite problem praćenja (npr. `// #3498 — Phase 2 feature, not yet implemented`).
3. Uklonite unos u istom PR u koji popravlja kršenje — Zastarjeli unos koji više ne potiskuje aktivnu povredu je sam po sebi nedostatak (6A.3 zastarjela primjena će propasti kapiju na napuštenom unosu liste dopuštenja nakon implementacije).

Uradi** ne** dodajte unose na listi dozvoljenih da bi testovi prošli brže. Zelena kapija sa rastućom listom dozvoljenih je lažni osjećaj kvalitete.

### Kada kapija pokvari tvoj PR

1. **Pažljivo pročitajte izlaz kapije** — vam govori tačno koji fajl ili simbol je prekršio pravilo.
2. **Ispravite prekršaj** — većina kapija su determinističke provjere sistema datoteka koje prolaze čim je kod ispravan.
3. **Ako je kršenje već postojeće** (tj. niste ga uveli, ali ga kapija sada pokriva): dodajte unos na listi dozvoljenih sa komentarom opravdanja i problemom praćenja.
4. **Ako je kapija čegrtaljka** (pokrivenost, ESLint upozorenja, dupliciranje, složenost): vaša promjena je pogoršala metriku. Popravite osnovni problem ili (rijetko) pokrenite `npm run quality:ratchet -- --update` ako je promjena namjerna i degradacija metrike je prihvatljiva — ali dokumentirajte zašto u opisu PR.
5. **Savjetodavne kapije** (`continue-on-error: true`) su informativni — oni ne blokiraju spajanje već se pojavljuju u CI sažetku. Svejedno ih popravi.

---

## Dodavanje nove kapije

1. Kreirajte `scripts/check/check-<name>.mjs` (ili `.ts`). Kapije politike izlaze sa 0/1.
   Kapije tipa ratchet emituju metriku u `quality-metrics.json` putem `collect-metrics.mjs`.
2. Dodajte `"check:<name>": "node scripts/check/check-<name>.mjs"` u `package.json`.
3. Povežite je u `.github/workflows/ci.yml` pod odgovarajućim poslom
   (policy → `lint` ili `docs-sync-strict`; ratchet → `quality-gate`).
4. Ako ima listu dozvoljenih, primijenite `reportStaleEntries()` iz
   `scripts/check/lib/allowlist.mjs` tako da se zastarjeli unosi automatski detektuju.
5. Napišite test u `tests/unit/build/` koji pokriva logiku detekcije kapije.
6. Ažurirajte ovaj dokument (dodajte red u relevantnu tabelu poslova).

---

## Alati za agente: LSP-u-petlji (opciono)

Pored CI kapija, OmniRoute isporučuje **opcionu** `agent-lsp` skelu
(projektnu datoteku `.mcp.json`, Faza 7 Zadatak 15). Kreirajte `.mcp.json`
da izložite TypeScript jezički server agentima za kodiranje, tako da oni razriješe simbole /
dijagnostiku **prije** pisanja koda — pratilac "kompajliraj-prije-zahtjeva" za
`typecheck:core` koji siječe greške "izmišljenih simbola" u korijenu. Namjerno
nije automatski učitan (vi birate i verifikujete MCP↔LSP most); neispravan unos samo bilježi grešku konekcije i nikada ne prekida sesije.

---

## Zaostatak za racionalizaciju (ROI pregled — Faza 9 Talas 3)

Ovaj inventar je usklađen sa `ci.yml` 2026-06-17. (Prethodna verzija nije sadržavala
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). ROI pregled usklađenog skupa
identifikovao je sljedeće kandidate za racionalizaciju. **Spajanja su mehaničke CI
promjene; prebacivanja/uklanjanja su odluke o politici rezervisane za operatora.** Ništa
od navedenog još nije primijenjeno.

**Također nedokumentovani iznad** (savjetodavni, slab signal): posao `docs-lint`
(markdownlint + Vale, cijeli posao ima `continue-on-error`) i samostalni tokovi rada skenera
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` nalazi se u
`quality-baseline.json`, ali nije povezan s blokirajućim ratchetom u `ci.yml` — metrika je
trenutno napuštena.

### Spajanje / uklanjanje duplikata (mehaničko, manji rizik)

Svaki kandidat je provjeren u odnosu na stanje aktivnih gateova 2026-06-17 (vjeruj, ali
provjeri); ispostavilo se da nekoliko „očiglednih“ spajanja skriva dug i **nisu** čista
zamjenska rješenja.

- **`check:docs-sync` se pokreće dvaput** — samostalno u poslu `lint` i ponovo unutar `check:docs-all` (`docs-sync-strict`) i husky pre-commit hooka. ✅ **ZAVRŠENO** — samostalno pozivanje iz `lint` uklonjeno.
- **Skeniranje CVE-ova** — ❌ **NIJE čisto spajanje.** `audit:deps` blokira savjete visoke i kritične ozbiljnosti (u pokretanjima koja nisu PR i u zahtjevima za spajanje koji mijenjaju manifest zavisnosti) te nepotpune revizije u svih pet lockfileova. `check:vuln-ratchet` (osv) pada zbog _regresije_ u odnosu na prijavljenu osnovnu vrijednost i odbija nedostajuća mjerenja kada su potrebna. Zadržati oba kako bi se očuvali fiksni npm prag ozbiljnosti, nezavisne potvrde revizije paketa i provjera OSV osnovne vrijednosti.

### Izuzeci savjeta o zavisnostima

`config/quality/dependency-audit-exceptions.json` sadrži savjete koje `audit:deps` i
`check:vuln-ratchet` izuzimaju dok se ispravka ne može primijeniti (`scripts/lib/dependency-audit-exceptions.mjs`).
Stavka navodi jedan paket ispod jedne verzije, GHSA ID-ove koje pokriva, razvojne nadređene
pakete kojima je dozvoljeno da ga zahtijevaju, `expiresAt`, issue za praćenje i razlog. Stavka
se primjenjuje samo dok:

- svaka kopija paketa ispod ispravke u tom lockfileu ima `dev: true` i zahtijevaju je samo
  navedeni razvojni nadređeni paketi (produkcijska putanja uzrokuje pad gatea);
- savjet je naveden i nije kritičan (novi ili kritični savjet i dalje blokira);
- nije istekao i najnovija izdanja u `retireWhenLatest` još ne zavise od ispravljene glavne verzije.

Dodavanje ili produžavanje stavke odluka je vlasnika. Trenutna stavka: `tar` ispod 8.0.0 (#21921).

- **Otkrivanje ciklusa** — ✅ **ZAVRŠENO** (#15159 G-01/G-02). Stari tekst ovdje je nazivao `check:cycles` „zelenim, kuriranim“ gateom i opravdavao njegovo zadržavanje kao blokirajućeg jer je `check:circular-deps` (dpdm) prijavio 91 ciklus. Ta zelenost bila je **lažno pozitivna**: `check:cycles` je skenirao 5 poddirektorija (450 datoteka), prepoznavao samo statičke `import|export … from` i izostavljao svaki `@/` i `@omniroute/open-sse/` specifikator, pa nije mogao vidjeti cikluse dinamičkog importa + aliasa koji su dominirali repozitorijem. Ispravljeno: gate sada prolazi kroz `src` + `open-sse` (5023 datoteke), prikuplja specifikatore iz TypeScript AST-a (tako da se `import("…")` računa, a `typeof import("…")` na poziciji tipa ne računa) i razrješava tsconfig `paths`. Pronalazi **14** ciklusa, a ne 0. Budući da se 14 postojećih ciklusa ne može popraviti u PR-u za gate, `check:cycles` je sada **ratchet** (`--ratchet`, plafon `metrics.cycles.value = 14` u `quality-baseline.json`, `direction: down`) — blokira svaku _regresiju_ i broj može samo opadati. CI pokreće `npm run check:cycles:ratchet`. Smanjenje broja ciklusa prati **A-01**. `check:circular-deps` (dpdm) ostaje savjetodavno kao šire drugo mišljenje.
- **Složenost** — ✅ **ZAVRŠENO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): jedan ESLint prolaz, brojanje po ruleId-u tako da ciklomatske i max-lines osnovne vrijednosti ostanu nezavisne; pojedinačni `check:complexity` / `check:cognitive-complexity` ostaju za lokalni `--update`.
- **`/api` zaštita od halucinacija** — ✅ **ZAVRŠENO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): jedan FS inventar `src/app/api`, openapi-routes + docs-symbols i dalje izvještavaju nezavisno; pojedinačne provjere ostaju za lokalna pokretanja.
- **`check:node-runtime` se pokreće u 11 poslova** — ⚠️ **nizak ROI.** Svaki koristi zaseban runner, a provjera traje <1 s; ukupna ušteda je ~10 s, uz gubitak jeftine zaštite po poslu. Nije vrijedno promjene.
- **`typecheck:noimplicit:core` u CI lint** — ✅ **uklonjeno iz posla lint** (bilo je savjetodavno uz `continue-on-error`); blokirajuća površina tipova je `typecheck:core` + `check:type-coverage`. Lokalna skripta je zadržana.

### Prebaciti / odlučiti (politika operatora)

- `check:openapi-security-tiers` (savjetodavno) — ❌ **Ne može se čisto prebaciti.** Izlazi s kodom 0, ali upozorava da nekoliko `traffic-inspector` ruta pod `LOCAL_ONLY_API_PREFIXES` nema anotaciju `x-loopback-only: true`. Za provođenje je potrebno prvo dodati te anotacije u `openapi.yaml`.
- `typecheck:noimplicit:core` (savjetodavno) — uglavnom ga je preuzeo blokirajući `check:type-coverage` ratchet. Prebaciti na ratchet ili ukloniti redundantni drugi prolaz `tsc`.
- `test:vitest:ui` (sada **blokirajuće**) — postojeći padovi su izričito izuzeti u `vitest.config.ts` komentarima za praćenje `// #8618`; novi padovi obaraju posao.
- `check:secrets` (gitleaks, blokirajući ratchet zamrznut na 3 dokumentovana lažno pozitivna rezultata) — staviti 3 rezultata na allowlist kako bi se došlo do 0 ili prebaciti u savjetodavno. Preklapa se s izvornim GitHub skeniranjem tajni + `check:public-creds`.
- `check:pr-evidence` (blokirajuće, pretražuje tekst PR tijela) — visok rizik lažno pozitivnih rezultata; ukidanje slabi provođenje Tvrdog pravila #18, pa je ovo stvarna odluka o politici.
- `semgrep` (samostalno savjetodavno) — preklapa se s CodeQL-om za OWASP porodice; povezati njegovu osnovnu vrijednost s ratchetom ili ga ukloniti.

## Povezana dokumentacija

- Lanac snabdijevanja (provenijencija, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — paritetna kapija skupa ključeva

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, posao `i18n-ui-coverage`). Uspoređuje skup ključeva lista svakog `src/i18n/messages/<locale>.json` sa `en.json` i ne uspijeva na bilo kojem odsutnom ili dodatnom listu, bez obzira na to kada je ključ dodan. `__MISSING__:` čuvari mjesta se računaju kao prisutni (njihov sadržaj je posao omjera). To je apsolutna dopuna dvije diff-based/percentage kapije: `check-ui-keys-coverage` provodi 80% pod po lokalu (43 odsutna ključa od ~ 13,000 još uvijek čitaju 99,7%), a `check-new-key-coverage` prosuđuje samo ključeve koje PR dodaje u `en.json`. Grupa lokalizacije se generiše iz `en.json` -a dana kada je njegova grana presečena i prevodi se danima dok baza nastavlja da dodaje ključeve; serija PR sama ne dodaje ključ, tako da su oba brata i sestre ostala tiha kada je serija 1 (#13044) imala 43 ključa kratka u devet lokala, a grupa 2 (#13660) 10 ključeva kratko u osam (2026-09-15). Popravi crveno sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` list znači da ga je izvor ispustio — `sync-ui-keys` ga ispusti (`--prune-extra`, default). `--warn` izvješća bez greške. `--catalog=cli` izvodi isto poređenje preko `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka žive u poslu `i18n-ui-coverage`. Apsolutna provjera je samo način izdavanja: funkcija PR vidi `SKIP reason=pr-mode` i popravka se pokreće u osvježavanju izdanja ili prijevodnom talasu, nikad u funkciji PR; PR koji mijenja kataloge lokalizacije ima svaki od njih ocjenjivan u odnosu na bazu spajanja umjesto toga (pogledajte "Dva načina" pod zadatkom `i18n-ui-coverage`).

#### `check-new-key-coverage` — novi ključ i18n kapija

Brat `check-ui-value-drift`. Taj hvata englesku vrijednost koja je bila** prepisano** dok su njegovi prijevodi ostali iza; ovaj hvata engleski ključ koji je bio** dodano** dok ga neki lokaliteti nikada nisu primili.

`check-ui-keys-coverage` ne može vidjeti ovu klasu: nameće postotak donjeg praga po lokalu, a jedanaest odsutnih ključeva od ~ 13,000 ostavlja pokrivenost na 99,9%. Procenat po jeziku ne može izraziti "ova karakteristika je isporučena neprevedena" — čitava funkcija može doći na novu lokaciju bez teksta i nikada ne pomjeriti broj.

Incident koji kodira: Faza 3 Orchestration Canvas prevela je svojih jedanaest ključeva na 42 lokala koji su postojali u to vrijeme. Nekoliko sati kasnije, grupa na jeziku EU (#13044) je preuzela repo na 51 lokal, a devet novopridošlih (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ih nikada nije primilo. `deepMergeFallback` zamjenjuje engleski za odsutni ključ, tako da je način kvara bio nepreveden UI umjesto prazan UI — real, i tihi po konstrukciji.

Kao i njegov brat** diff-aware** , upoređujući engleski na bazi spajanja sa radnim stablom, tako da već postojeće praznine ostaju zamrznute i kapiji nije potrebna migracija da bi se uključila.

**`__MISSING__:<english>` marker ga ne zadovoljava (od 2026-09-17).** Nekada je to bilo dokumentirano odlaganje — vrijeme izvođenja se vraća na ispravan engleski — sve dok osam funkcija PRs na 2026-09-16 nije dodalo 61 ključ i utisnulo marker u svih 65 lokala umjesto prevođenja: ova kapija je prihvaćala sve, ništa nije blokiralo PRs, a omjer blokiranja ga real-pt otpuštanja za svaki prijevod nije uspio. 3,2 % > 2,5 % + 0,5). Oznaka se sada ocenjuje kao odsutan prevod. Release mode samo od 2026-11-13: funkcija PR vidi `SKIP reason=pr-mode`, a na oslobađanju PR (`BASE_REF=origin/main`) kapija sudi o svakom ključu dodanog ciklusa. Popravite crveno u osvježavanju izdanja ili prijevodni val sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ili sve lokalizacije paralelno sa `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odvojeno-siguran, odbija da se pokrene bez `OMNIROUTE_TRANSLATION_*` env). Ključ koji mora ostati engleski (zakačeno product/engine/flag ime) pripada `scripts/i18n/untranslatable-keys.json`, nikada iza markera. `vi` potpuno zabranjuje markere (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parking-test kapija

Datoteka na `vitest.config.ts`-ovoj `exclude` listi je test koji se ne izvodi i izgleda kao pokrivenost onome ko čita stablo. Šezdeset i dva fajla nakupljena iza komentara `// #8618 — pre-existing failure; remove this exclusion when fixed`. Izdanje #8618 je zatvoreno 11.08.2026, dok je lista koju je pratila porasla sa 45 unosa na 62, a svaki novi je naslijedio komentar koji ukazuje na mrtvo izdanje. Kada je lista konačno izmerena fajl po fajl (#13204),** 51 od 62 prošlo je protiv trenutnog stabla bez promjene izvora** .

Gate zahtijeva svako izuzimanje koje se rješava u stvarnom fajlu da (a) imenuje problem praćenja i (b) da se pojavi u `config/quality/vitest-exclusions.json` sa svojim izmjerenim statusom, tako da je dodavanje jednog diff-a koji se može pregledati u namjenskoj datoteci, a ne još jednog reda u nizu od 60 unosa. Namjerno ne pokreće ponovo isključene testove — koji koštaju ~ 10 minuta i spadaju u periodični posao; inventar bilježi kada je svaki posljednji izmjeren.
