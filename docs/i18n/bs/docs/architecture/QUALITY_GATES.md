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

## Inventar kapije i profili izvršenja

### Prijem kandidata

CI i Quality Gates radni tok svaki daje stabilnu presudu: `Gate / CI` i `Gate / Quality`. Njihova verzionirana politika prijema nabraja svaki prethodni posao prema potrebi ili savjetu. Primjenjivi traženi posao mora uspjeti: nedostaje, otkazan, preskočen, na čekanju i nepoznati rezultati ne mogu uspostaviti PASS. Važeća klasifikacija samo za dokumente ili samo za katalog može učiniti traku koda neprimjenjivom; PR bez koda tada duguje `test-doc-pinned` posao (uslov `pr-without-code`); nacrt PR nije prihvaćen kandidat. `hotfix` oznaka ne odustaje od dokaza.

Oba toka rada pokrivaju PRs u main/release grane, potiskuje u `main`, ručno otpremanje i događaje spajanja grupe. Push, dispatch i merge-group pokreću punu selekciju. Guranje na `release/**` ih ne pokreće (2026-10-18): svaka promjena je već pokrenula matricu na svom PR i spojena kombinacija je Release-Green-ov posao (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks i grupe spajanja koriste hostovane trkače za poslove koji inače biraju samo-hostovane runnere; dovoljan hostovani kapacitet se mora provjeriti prije uvođenja.

Običan PR pokreće brzu selekciju. `full-code` trake politike prijema (artefakt paketa, Electron smoke, Bun SQLite, klijenti ekosistema i protokola) pokreću se samo na nacrtu reda za spajanje ili na punom pokretanju: `gh workflow run ci.yml --ref <branch>`. Integracioni paket (`test-integration`, dva šarda) napustio je te trake 28.11.2026 i radi na svakom spremnom kodu PR: dok je radio samo u omni-queue grupi, PR koji je prekinuo integracijski test bio je zelen sam za sebe i crven u grupi.

Pregledač E2E (`test-e2e`, devet fragmenata, uslov `e2e-surface`) ih je ostavio na 2026-11-29 iz istog razloga: #21442 je promijenio modalnu ploču, preskočio E2E na vlastitom CI i nije uspio u specifikaciji u omni-queue grupi. Puno pokretanje ga i dalje pokreće za svaki diff sa kodom koji nije samo za testove. Spreman PR ga pokreće, a `Gate / CI` ga zahtijeva kada diff dodirne E2E površinu; drugi PRs ga preskoči. Površina je jedan izlaz klasifikatora, `e2eSurface` (`touchesE2eSurface()` u `scripts/quality/classify-pr-changes.mjs`), koji čitaju i `if` posla i uvjet prijema. Čita ono što PR mijenja na vrhu osnovnog vrha: fajlovi spajanja urezuju izvođenje koje izvršava, protiv svog prvog roditelja (`scripts/quality/pr-merge-files.mjs`, proslijeđeno sa `--e2e-surface-from`). Ostale zastavice čitaju `base.sha..head.sha`, a na PR iza njegove baze taj diff takođe navodi, obrnuto, šta je baza promijenila od tačke grananja (#21344, 103 urezuje iza: 333 fajla naspram 8). Kada se lista urezivanja spajanja ne može pročitati, `e2eSurface` je `true`. Površina:

- sučelje: domen za promjenu `ui` (`src/app/(dashboard)/**` i `src/shared/components/**`), ostatak `src/app/**` bez `src/app/api/**` i bez rukovatelja ruta (stranice izvan nadzorne ploče, rasporedi, `globals.css`, stranice s greškama) i isporučeni komplet `packages/ui-kit/**`, u svakom slučaju bez njihovih testova i dokumenata;
- unosi kroz koje prolazi svaka stranica: `src/proxy.ts` i `src/server/authz/**` (authz cevovod odlučuje o pristupu svakoj stranici, uključujući i put do `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (nalet `next`, `react` ili `@playwright/test` mijenja aplikaciju ili vlastiti pokretač paketa), `src/i18n/request.ts` i `src/i18n/routeNamespaces.generated.json`, bez njihovih testova i dokumenata;
- vlastiti fajlovi paketa: `tests/e2e/**` bez `*.test.*` datoteka tamo (`ecosystem`, `protocol-clients` i `system-failover` pripadaju drugim poslovima; Playwright-ov `testMatch` je `**/*.spec.ts`, dakle ono što se računa su specifikacije i moduli pored njih koje uvoze), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (pokreće se server Playwright ).

Namjerno izostavljen, tako da takav PR i dalje ispunjava E2E specifikacije prvi u omni-queue grupi:

- samo `package.json` : njegove skripte se često mijenjaju i ne mijenjaju aplikaciju (izbočina ovisnosti također mijenja `package-lock.json`, što se računa);
- `public/**`: statičke datoteke koje server služi takvim kakvi jesu;
- `src/i18n/messages/**`: razlika samo u katalogu nije kod, tako da se build koji E2E posao treba ne izvodi za njega, a val prijevoda pripada izdanju;
- zajedničke kuke i pohranjuju izvan tih staza: nijedan prefiks putanje ih ne ograničava bez grafa uvoza;
- pozadinski kod: `src/app/api/**` i svaki sljedeći rukovalac rute (`route.ts`, `.tsx`, `.js`, `.mjs`) drugdje pod `src/app/**`, kao što su `src/app/a2a/route.ts` i `src/app/healthz/route.ts`. Rukovalac pod `src/app/(dashboard)/**` ostaje u `ui` domeni.

PRs koji duguju devet krhotina prije `Gate / CI` od ovog stanja, osim PRs na površini:

- oslobađanje PR u `main`, nakon što napusti nacrt: njegovo urezivanje spajanja nosi cijeli ciklus;
- sinkronizacija PRs (`main` u sljedeći `release/vX.Y.Z`) čije spajanje donosi datoteku interfejsa ili jedan od gornjih unosa;
- robot PR iz `chore/derived-refresh` kada promijeni `config/quality/e2e-timings.json`.

Svaki JSON račun identifikuje odjavljeni SHA, radni tok i pokušaj. CLI odbija checkout/event SHA neusklađenost. Testovi toka posla vezuju članstvo u politici za `needs` listu posla presude tako da nova ili uklonjena traka ne može tiho nestati. Računi pokrivaju njihov vlastiti tok rada, a ne objavljivanje, implementaciju ili unutrašnje dijelove postojećeg savjetodavnog skenera. Aktiviranje oba imena provjera u pravilima grane je zasebna administrativna promjena; dodavanje ovih poslova samo po sebi ne štiti granu.

### Red za spajanje

> **2026-11-19: Red stapanja za spajanje je povučen** (odluka vlasnika). `.mergify.yml` više ne definira red i odbija naredbe za spajanje koje spajaju ili prepisuju zahtjev za povlačenjem. Izdanja PRs se spajaju ručno pod skupom pravila spremišta "Zahtijevajte zelene kapije na aktivnom izdanju" (`Gate / CI` + `Gate / Quality`) dok se omni-red ne pokrene u živom modu, a nakon toga kroz omni-red ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Rukovanje tijekom posla sa nacrtima za spajanje opisano u nastavku je još uvijek u `ci.yml` i `quality.yml`, ali nijedan skica za spajanje više nije otvoren.

Oznaka `queue` šalje PR u red za spajanje (`.mergify.yml`). Objedinjavanje otvara nacrt PR na `mergify/merge-queue/` grani, CI tamo pokreće punu selekciju, a originalni PR se spaja kada `Gate / CI`, `Gate / Quality` i `Merge integrity (changelog + generated skills)` prođu.

Nakon dequeua, push ne stavlja uvijek u red PR. Komentirajte `@mergifyio queue` na to.

### PR title/body uređuje i ponovno cilja

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` slušaju `pull_request` `edited` događaj, koji GitHub šalje za dvije različite stvari:

- **Osnovna promena** (retarget, kao kod svakog zamrzavanja oslobađanja). Događaj nosi `changes.base`. Pokretanje koristi dijeljenu paralelnu grupu, tako da poništava zastarjelo izvođenje na staroj bazi. Poput `synchronize`, on testira GitHub-ovo probno spajanje PR, ali retarget ne obnavlja uvijek to spajanje: pri zamrzavanju izdanja GitHub zadržava jedan mlađi od 12 sati, a izvođenje ponovo testira staru bazu. `scripts/release/rehome-open-prs.mjs` čeka tih 12 sati, a njegov `--recheck` navodi PRs čiji je CI posljednji put pokrenut na staroj bazi. Pravilo je u `scripts/release/lib/test-merge.mjs`.
- **Uređivanje naslova ili tijela** (`changes.title` ili `changes.body`, ne `changes.base`). Botovi prave nekoliko po zahtjevu za izvlačenje: Mergify upisuje svoj sažetak reda u svoje nacrte, CodeRabbit svoj sažetak, aplikacija Blacksmith svoje podnožje. Takvo izvođenje uzima svoju grupu konkurentnosti (`-metadata-edit-<run_id>`), tako da ne može otkazati stvarno pokretanje na istoj glavi, a svaki posao se preskače, uključujući `Merge integrity`. Trčanje se završava `skipped`.

`edited` događaj koji ne imenuje nijednu promjenu pokreće sve.

Dve provere koje čitaju tekst se ponovo pokreću na naslovu ili izmenama tela, u malom sopstvenom toku rada, `pr-metadata-checks.yml` (proveri `PR metadata checks`): `check-ai-attribution.mjs` na naslovu i telu i `check-pr-evidence.mjs` na telu. Preskače nacrte i zatvorene zahtjeve za povlačenjem. Nijedno pravilo grananja ili red čekanja to ne zahtijevaju, i to ne mijenja presudu `Gate / CI`: zahtjev za povlačenjem koji je tamo crven zbog svog tijela i dalje treba guranje nakon uređivanja.

Preskočeni posao je imenovan po svom neevaluiranom `name:` izrazu, tako da svaki posao čiju provjeru potrošač čita po imenu (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ima naziv izraza. Preskočeni posao pokretanja uređivanja tada nikada ne uzima traženo ime, a provjera pravog pokretanja ostaje najnovija od tog imena za pravila grananja, spajanje i omni-red. Preskočena provjera sa traženim imenom bi se čitala kao proslijeđena pravilima grane i kao neuspješna za spajanje, što je izbacilo #18961 iz reda na jednom (2026-11-04). omni-red ne dozvoljava pokretanju koje je zaključilo `skipped` da zamijeni stvarna pokretanja na toj glavi ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Ugovor je pričvršćen sa `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` i `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Zadržani dokazi u reduktoru prihvata

`scripts/quality/validate-release-acceptance.mjs` smanjuje isporučeni plan i njegove manifeste; ne utvrđuje da plan pokriva kompletan cevovod za oslobađanje. Njegovi izvještaji eksplicitno postavljaju `releaseAcceptance: false`, čak i kada je taj plan `VERIFIED`. `release-acceptance.yml` radni tok još uvijek koristi sjenčane postavke, a ne priznanice o stvarnoj izgradnji, paketu, pokretanju ili promociji.

CLI zahtijeva `--evidence-root` da provjeri zadržane dokaze. Fajlovi se rješavaju kao `<evidence-root>/<artifact_id>/<member>` i heširaju kao SHA-256. PASS zapis bez dokaza, datoteka koja nedostaje ili je promijenjena, nesigurna putanja ili simbolična veza sprječava verifikaciju. Fajlovi koji nedostaju nisu ekvivalentni praznim uspješnim zapisnicima. Postojeće SHA/run/attempt provjere ostaju nezavisne: odgovarajući bajtovi ne mogu spasiti zastarjeli račun. Integritet datoteke nije dokaz autentičnosti izvršenja ili promocije artefakta.

### Statički inventar skeniranja

Versionirani npm-alias inventar i članstvo u statičkom skeniranju žive u `config/quality/gate-manifest.json`. Pokrenite `npm run check:gate-manifest` da potvrdite imena skripti i tačne komande protiv `package.json`; dodavanja, uklanjanja i drift komandi ne uspijevaju i lokalni zakačci i poslovi promjene-klasifikacije u CI. Alias nije posao toka posla, instanca matrice ili testni slučaj: ovi brojevi se ne smiju predstavljati kao zamjenjivi.

Koristite `npm run quality:scan -- --list` ili `npm run quality:scan:fast -- --list` za pregled odabranih alijasa bez njihovog izvršavanja. Runner poziva npm ulaznu tačku, tako da je njegovo vrijeme izvođenja (uključujući Bun gdje je konfigurirano) sačuvano. Manifest bilježi pseudonime izvan tih profila kao zasebno pozvane, a naredbe održavanja su zabranjene u profilima skeniranja samo za čitanje.

Ovi profili pokrivaju samo statičko skeniranje. Oni ne potvrđuju testove proizvoda, pokrivenost, pakovanje, eksterne provjere ili potpuno prihvaćanje od strane kandidata. Prijem toka posla koristi povezane `config/quality/admission-policy.json` i `scripts/quality/admission-verdict.mjs`. Profili posmatrača oslobađanja ostaju odvojeni; nezavisno pregledaju njihove primjenjive čekove i račune. Pune statičke komande promatrača su deklarirane u `config/quality/release-green-static-profile.json`, uključujući `audit:deps`, odabir testa mutacije i provjere prevoda. Učitavač potvrđuje npm komande u odnosu na package.json i modelirane CI/Quality deklaracije; on odbacuje drift umjesto da izvršava shell tokene kao argumente. Potreban SKIP/INCOMPLETE izlaz skenera ne može uspostaviti PASS. Profil bilježi svoja vanjska isključenja i ne zamjenjuje hostovanu pokrivenost, testne matrice, paket ili dokaze o implementaciji. Prozni inventar ispod je referenca, a ne dokaz da je kapija zaista prošla.

Skripte žive pod `scripts/check/` (policy gates) i `scripts/quality/` (ratchet engine). CI izvor istine je `.github/workflows/ci.yml`.

### Otpustite PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` dopunjuje CI na main/release PRs, gura u `main`, šalje i spaja grupe. PRs koristi brze provjere filtrirane putem. Trajno onemogućena duplirana verzija je uklonjena; prave build/package/boot provjere ostaju u CI. Jedinica i vitest rade samo u CI (`Unit Tests (N/16)` i `Vitest`).

| Posao                                            | Obim                                                                                                                                              | Blokiranje               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs i docs-all                                                                                                           | Da                       |
| `Fast Quality Gates`                             | Code PRs; statička provjera nema pokretanja ci.yml posla, zatezanja novog koda, TS7 začepljenja, zaboravljenih testova za srodnike (savjetodavno) | Da                       |
| `Impacted unit tests (TIA shadow)`               | Code PRs; jedinica testira uticaje promene, kao dokaz za #8084 (izvan `Gate / Quality`)                                                           | br                       |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; dnevnik promjena i generirana sinhronizacija vještina                                                                              | Da, uključujući viljuške |

#### Zaboravljeni izvještaj o testovima

`npm run check:forgotten-sibling-tests` radi kao savjetodavni korak za `Fast Quality Gates` i ponovo koristi razrješavač uvoza iza mape probnog utjecaja. Za svaki promijenjeni proizvodni modul, on izvještava o determinističkim `changed module/symbol -> static consumer -> candidate sibling test` lancima kada je test kandidata odsutan iz razlike zahtjeva za povlačenjem. Sažetak Markdowna i JSON rezultat se zadržavaju kao artefakt `forgotten-sibling-tests` toka posla za kalibraciju prije bilo kakvog uvođenja blokiranja.

Ponovni izvoz barela i dinamički uvoz samo su dijagnostika rezolucije; oni nikada ne stvaraju blokirajući nalaz. Recenzirani izuzeci uživo u `config/quality/forgotten-sibling-allowlist.json`. Svaki unos mora imenovati test potrošača i kandidata, dati specifično obrazloženje i povezati GitHub problem ili zahtjev za povlačenjem. Pogrešno oblikovani unosi nisu uspjeli zatvoriti. Izuzeci ne mogu potisnuti obrisani test kandidata ili diff koji dodaje `.skip`/`.todo`; slabljenje tvrdnji i drugo maskiranje ostaju u vlasništvu `check:test-masking` kapije koja nezavisno blokira.

### Posao: `lint`

Pokreće se za promjene koda u prihvaćenom PRs u `main` ili `release/**`. Blokovi se spajaju u slučaju kvara.

| skripta (`npm run ...`)           | Validates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Blokiranje                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Node.js verzija je unutar podržanog raspona                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                           |
| `check:cycles`                    | Cirkularni uvoz u cijelom `src/` + `open-sse/` (zasnovano na AST-u, riješen tsconfig `paths` ). Goli izlazi iz 1 kad god postoji bilo koji ciklus (zatvoren bez greške od #15281) i navodi SCCs. `check:cycles:ratchet` (šta CI pokreće) blokira kada broj premaši `metrics.cycles` plafon u `quality-baseline.json` — trenutno 14, `direction: down`, tako da može samo pasti (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | da (čegrtaljka)                              |
| `check:boundary`                  | `open-sse → src` spajanje: jedinstveni uvoz datoteke u datoteku iz motora u aplikaciju (`scripts/quality/measure-boundary.mjs`; lista rubova je v4 core/module-split remedijacijski zaostatak). Goli = savjetodavni izvještaj (isto kao `quality:boundary`). `check:boundary:ratchet` (ono što CI pokreće, također u `quality.yml` brzim vratima ratchet petlje) blokira kada brojanje premašuje `metrics.boundaryOpenSseToSrc` plafon u `quality-baseline.json` — postavljen na izmjereno 771, `direction: down`; `--update` ga samo snižava; bazni relativni na PRs (`--base-ref`, vidi dolje)                                                                                                                                                                                                                                                                                                                                                        | da (čegrtaljka)                              |
| `check:route-validation:t06`      | Zod šeme prisutne na svim rutama (pravila nivoa 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                           |
| `check:any-budget:t11`            | `@ts-expect-error // any` count ne prelazi budžet (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:provider-consistency`      | Svaki provajder u `providers.ts` ima odgovarajući unos u `providerRegistry.ts` (i obrnuto, unutar liste dozvoljenih)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                           |
| `check:model-lifecycle`           | Tri ručno održavane tabele rutiranja ostaju konzistentne sa prijavljenom snapshotom životnog ciklusa (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne postiže nijedan povučeni ID koji `REGISTRY` može usmjeriti; svaki `BUILT_IN_ALIASES` cilj je prisutan u `REGISTRY` i odsutan je iz snimka penzionisanog ID-a; svaki povučeni ID koji je još uvijek u `REGISTRY` se prosljeđuje ili navodi u `allowedRetiredInCatalog`; i nijedan `DEFAULT_DEGRADATION_MAP` izvor ili cilj se ne pojavljuju povučeni u tom snimku. Ovo ne dokazuje da se model trenutno opslužuje uzvodnim putem uživo. Offline — upoređuje sa `config/quality/model-lifecycle.json`, osvježenim ručno pomoću `npm run quality:refresh-model-lifecycle` (mreža; nije spojeno u CI). `allowedRetiredInCatalog` je sagorevanje: dodajte unos samo sa problemom praćenja.                                                                                                              | Da                                           |
| `check:fetch-targets`             | Svaki `fetch("/api/...")` u `src/` na strani klijenta razrješava se u pravi `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:deps`                      | Svi `npm install` -able depovi preko svakog `package.json` u repo su u `dependency-allowlist.json`; označeni novi otkvačeni ili neuređeni paketi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da                                           |
| `audit:deps`                      | npm revizija svih pet nezavisnih zaključanih datoteka (root, Electron, OpenCode dodaci v1/v2 i provajder). Visoki i kritični savjeti blokiraju zahtjev za povlačenjem koji mijenja `package.json` ili `package-lock.json` tih korijena, i svako pokretanje bez PR-a (noćno Release-Green otvara se osnovno crveno); drugi zahtjevi za povlačenjem dobijaju upozorenje. Pregledani izuzeci koji ističu u `config/quality/dependency-audit-exceptions.json` (dijeljeni sa `check:vuln-ratchet`) mogu pokriti navedene, nekritične savjete paketa samo za programere; pogledajte "Izuzeci savjeta ovisnosti" u nastavku. Revizije koje nedostaju ili nisu uspjele su INCOMPLETE i block. Zadržavaju se hešovi zaključavanja po opsegu i izvještaji.                                                                                                                                                                                                        | Da                                           |
| `check:lockfile`                  | Integritet svakog praćenog `package-lock.json` (root, Electron i OpenCode paketa) — https registra, heševe integriteta, adrese koje odgovaraju nazivu paketa, nema zaobilaženja hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                           |
| `check:licenses`                  | lista dopuštenja SPDX licence za ovisnosti o proizvodnji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                           |
| `check:tracked-artifacts`         | Nema artefakata građenja / učinjenih `node_modules` simboličnih veza (također radi u husky pre-commit; pre-push je namjerno lagan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da                                           |
| `check:ai-attribution`            | Nema prikolice AI/bot `Co-Authored-By` ili podnožja AI-generacije u PR urezivanja, naslova ili tijela — Hard Rule #16 (u `quality.yml` petlji brzih vrata za PR→ `release/**` — čita sadržaj događaja, no `commit-msg` op off PRs — i korak samo za PR `main` `ci.yml` PR→#14436 koautori;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da (kada je primjenjivo)                     |
| `check:vitest-exclusions`         | Svako Vitest izuzimanje imenuje problem praćenja i pojavljuje se u `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:file-size`                 | Izvorni fajlovi (`.ts`/`.tsx` u `src/`, `open-sse/`, `electron/`, `bin/`) ostaju unutar `cap` a test fajlovi (`*.test.ts(x)`) unutar `testCap`; datoteke zamrznute u `file-size-baseline.json` (`frozen` / `testFrozen`) ne smiju prerasti svoju snimljenu veličinu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:error-helper`              | Odgovori na greške u executors/handlers koriste `buildErrorBody()` / `sanitizeErrorMessage()` (tvrdo pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `check:migration-numbering`       | Nazivi datoteka za migraciju: stara serija `001`–`241` je zamrznuta, a novi fajlovi su `YYYYMMDDHHMMSS_<description>.sql`. Protiv PR baze odbija uklonjenu migraciju, preimenovanu bez unosa kompatibilnosti i neuređenu ili uređenu čija se konačna shema ne mijenja. Također se pokreće u husky zakačici prije urezivanja kada urezivanje postavlja datoteku pod `src/lib/db/migrations/` (samo imena, duplikati i zamrznute serije; poređenje s bazom ostaje u CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:public-creds`              | Nema literalnih OAuth `client_id`/`client_secret` ili Firebase web ključeva izvan `publicCreds.ts` (tvrdo pravilo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:db-rules`                  | Nema sirovog SQL izvan `src/lib/db/` modula; nema uvoza barela iz `localDb.ts` (tvrda pravila #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                           |
| `check:known-symbols`             | Izvršioci provajdera, strategije usmjeravanja i prevodioci registrirani u njihovim tablicama otpreme odgovaraju datotekama na disku — bez napuštenih ili nedeklariranih simbola                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                           |
| `check:route-guard-membership`    | Svaka ruta koja pokreće podređeni proces je klasifikovana po `isLocalOnlyPath()` (tvrda pravila #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                           |
| `check:test-discovery`            | Svaki `*.test.ts` / `*.spec.ts` fajl u repo-u prikuplja najmanje jedan test pokretač (ratchet: lista siročadi u `test-discovery-baseline.json` može se samo smanjiti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                           |
| `check:test-tla-order`            | Nijedan `node:test` fajl pod `tests/unit` ne registruje test, pogađa `await` najvišeg nivoa, a zatim registruje više (#18045; ratchet: `test-tla-order-allowlist.json` se može samo smanjiti)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                           |
| `check:agent-skills-sync`         | Generisani artefakti veština agenta odgovaraju njihovom izvornom katalogu (bez pomeranja). Release mode provjerava svaku vještinu; funkcija PR (`pr` mod) provjerava samo vještine čiji generirani tekst uređuje — vidi [Generirane datoteke i izvedene osnovne linije](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da (kada je primjenjivo)                     |
| `check:provider-asset-provenance` | Provajder logos/assets nosi zabilježeni unos porijekla                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `lint:json`                       | JSON konfiguracijske datoteke analiziraju i zadovoljavaju pravila repo linta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                           |
| `typecheck:core`                  | TypeScript kompilacija bez grešaka (samo savjetodavna upozorenja)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `typecheck:noimplicit:core`       | Strogi `noImplicitAny` — usmjeren prema budućnosti; mnogim već postojećim lokacijama za pozive i dalje su potrebne napomene                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Savjetodavno** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` u opsegu do `src/app/(dashboard)/**` (#7033) — `typecheck:core`-ova kurirana lista dozvoljenih datoteka od 27 datoteka ne uključuje nijednu kontrolnu tablu TSX, a `next build` ni nju nikada ne provjerava (`next.config.mjs` postavlja `ignoreBuildErrors: true`), tako da su regresije siročeta identifikatora tamo (#6625/#6909 CI bile nevidljive. Diffs u odnosu na zamrznutu osnovnu liniju brojanja per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, isti obrazac zastarjele primjene kao `check:known-symbols`) — samo NEW greške izvan osnovnog brojanja ne uspijevaju na kapiji; zategnite `--update` kada se popravi već postojeća greška.                                                                                                                                                                                                                                                                   | Da                                           |
| `check:build-typecheck`           | Provjera tipa proizvodnje cijele aplikacije preko `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), površinske `typecheck:core` liste dopuštenih od 27 datoteka i kapije kontrolne ploče ne pokrivaju. Diffs against `config/quality/build-typecheck-baseline.json`; novi ili povećan broj po (datoteci, kodu) ne uspijeva, manji broj traži od vas da zategnete. `--update` odbija dok run sadrži novi ili podignuti par osim ako `--force-regressions` nije proslijeđen, i odbija novo utišani fajl osim ako se ne prođe `--force-nocheck`, tako da su proširenje osnovne linije kako bi se dobilo zeleno i davanje trajne tišine dva odvojena namjerna čina. Goli `--force` je odbijen. Također skenira opseg izgradnje za `@ts-nocheck` protiv `config/quality/ts-nocheck-baseline.json`, jer datoteka koja ga koristi ne prijavljuje nikakvu dijagnostiku i inače bi bila nevidljiva za svaku kapiju. | Da                                           |

#### Dva programa za provjeru tipa odgovaraju različito

`typecheck:core` i `check:build-typecheck` kompajliraju različite programe pod različitim opcijama, i isti fajl može biti čist u jednom i pun grešaka u drugom.

`tsconfig.build.json` postavlja `"strict": false`, tako da je `noImplicitAny` isključen. Osnovna konfiguracija kompajlira odabranu listu dozvoljenih datoteka od 27 datoteka sa strožim opcijama i prati grafikon uvoza svakog unosa, tako da se datoteke koje se nikada ne pojavljuju u programu za pravljenje i dalje tamo provjeravaju.

Posljedica je bitna kada se procjenjuje da li je datoteka otkucana:** nula dijagnostika pod `check:build-typecheck` ne znači nula** . Skidanje `@ts-nocheck` iz 26 fajlova pokazalo je da su 23 od njih čista u programu za pravljenje; šesnaest od njih je isplivalo oko 120 implicitnih – bilo koja greška u strogom. Provjerite oba prije pozivanja datoteke clean.

### Posao: `quality-gate`

Pokreće se nakon `lint` (čita ESLint izvještaj lint posla), paralelno s dijelovima jedinice i `test-coverage`: ne čeka pokrivenost. Blokovi se spajaju u slučaju kvara.

| Skripta                      | Validates                                                                                                                                                                            | Blokiranje                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `quality:collect`            | Emituje `quality-metrics.json` (ESLint warning/error se računa iz izvještaja lint posla, OpenAPI i i18n UI pokrivenost; nema izvještaja o pokrivenosti u ovom poslu)                 | Da (uzvodno od čegrtaljke) |
| `quality:ratchet`            | Svaka metrika u `quality-baseline.json` osim `coverage.*` nije regresirala (`--allow-missing --except coverage.`; ESLint upozorenja ≤ osnovna linija)                                | Da                         |
| `check:duplication`          | Dupliciranje koda (jscpd@4) ne prelazi osnovnu liniju u `quality-baseline.json`                                                                                                      | Da                         |
| `check:complexity`           | Ciklomatska složenost na nivou datoteke ne prelazi ograničenje (jezgro ESLint `complexity` + `max-lines-per-function`)                                                               | Da                         |
| `check:cognitive-complexity` | Kognitivna složenost ratchet (`eslint-plugin-sonarjs`) — odvojeni ESLint prolaz; CI radi obje spojene kao jedan `check:complexity-ratchets` korak                                    | Da                         |
| `check:dead-code`            | Neiskorišteni izvozi / datoteke ratchet (knip) ne regresiraju u odnosu na osnovnu liniju                                                                                             | Da                         |
| `check:compression-budget`   | Budžetski standard kompresije — po motoru donji prag uštede tokena ne smije nazadovati                                                                                               | Da                         |
| `check:type-coverage`        | Ratchet (`type-coverage`) ne regresira; uglavnom obuhvata `typecheck:noimplicit:core`                                                                                                | Da                         |
| `check:codeql-ratchet`       | Broj otvorenih CodeQL upozorenja se ne regresira (čita se putem `gh api`; graciozno preskakanje bez tokena) kadenca — osvježavanja i ručni okidač: pogledajte "CodeQL ratchet" ispod | Da                         |
| `check:type-scale-ratchet`   | Skala tipa kompleta: veličine ispod 12 px i `font-bold` u `src/` samo se spuštaju (`typeScaleSubFloorSizes`, `typeScaleFontBold`); također u zakačici prije urezivanja               | Da                         |

#### Pokrivač za pokrivanje radi u `test-coverage`

`coverage.*` metrike `quality-baseline.json` se ne ocjenjuju u `quality-gate`. Posao `test-coverage` ("Pokrivenost") sam ih ocjenjuje, odmah nakon koraka koji gradi spojeni izvještaj (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` čuva metriku čije ime počinje prefiksom, `--except <prefix>` čuva svaku drugu metriku (`scripts/quality/lib/metric-filter.mjs`). Sa `--only coverage.` kolektor čita sažetak pokrivenosti i ništa drugo: bez ESLint hoda i bez artefakta vlakana, tako da `test-coverage` ne ovisi o `lint`.
- Izvođenje u `test-coverage` je strogo: nema `--allow-missing`, tako da `coverage.*` metrika osnovne linije koju izvještaj ne nosi ne uspijeva u poslu. Filter koji ne odabire osnovnu metriku (greška u kucanju u prefiksu) izlazi iz 2 umjesto da prođe s nultom metrikom.
- Svaka metrika osnovne linije se ocenjuje po tačno jednom od dva posla; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` čita osnovnu liniju i `ci.yml` i ne uspijeva kada se dva dijela preklapaju ili izostavljaju metriku.

Zašto je podjela: `quality-gate` je čekao `test-coverage` samo da bi pročitao sažetak pokrivenosti, što je cijeli posao stavljalo na kraj CI kritične staze, a njegov `--allow-missing` je pretvarao izvještaj o odsustvu pokrivenosti u preskočenu pokrivenost. Deterministički sistemi sada pokreću sve što se dogodi s dijelovima jedinice ili sa poslom pokrivenosti. Regresija pokrivenosti ne uspijeva u `test-coverage` poslu (označite "Pokrivenost"), a ne više "Quality Ratchet".

#### Pokrivenost jedinice: spojeno po komadu

Svaki `test-unit` šard savija vlastitu sirovu pokrivenost V8, a `test-coverage` savija 16 rezultata u izvještaj koji odlučuje. Na svakom događaju (zahtjev za povlačenje, push, kandidat za sve redove, `merge_group`, otprema):

- svaki fragment pokreće paket sa sirovom V8 pokrivenošću, zatvara ga (`prepare-v8-coverage.mjs pack`), savija zapečaćeni artefakt u jedan djelimični agregat (`prepare-v8-coverage.mjs merge-shard`, sa pristupom, verifikacijom i preklopom `prepare` koristi) i postavlja ga kao `coverage-partial-<attempt>-<shard>`. Parcijalni nosi zapečaćeni neobrađeni manifest iz kojeg je presavijen (`pack-manifest.json`, bajt za bajt). Zelena krhotina ne prenosi ništa drugo; crvena krhotina i dalje prenosi svoje neobrađene datoteke kao `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` odabire proizvođača svakog fragmenta pomoću `select-v8-coverage.mjs <receipt> 16 partial` (najnoviji pokušaj šarda, uspješan, s obavljenim koracima za pakovanje, spajanje i učitavanje: pravilo koje su slijedili neobrađeni artefakti, prema vlastitoj politici prijema `v8-shard-partial-provenance-v1`), preuzima tih 16 djelomičnih dijelova prema ID-u artefakta, savija ih (`prepare-v8-coverage.mjs combine`) i izvještava sa gornjim naslovom ratche-a.

Ne uspijeva zatvoren. `combine` zaustavlja posao prije nego što se c8 pokrene kada nedostaje djelomični, ako je u drugom pokušaju, pokretanju ili kandidatu, bio je izmijenjen (njegov upakovani ili sirovi hash), sirovi je artefakt pod imenom dijela, nije onaj koji je odabrala potvrda, spojen je pod drugim root-om za odjavu od ostalih, ili navodi neobrađene unose, bajtove ili izvore kandidata koji se manifestiraju. `prepare` i `merge-shard` odbijaju djelimično pod imenom sirovog artefakta, a svaki očekivani dio mora donijeti instrumentirano pokrivenost. Provjera zapečaćenog manifesta je deklarativno: dokazuje da se djelimično i manifest koji nosi slažu, a ne da je djelimično presavijen iz tih neobrađenih fajlova, pa djelomično krivotvoreni i ponovo zapečaćeni odgovarajućim manifestom prolazi, kao što je prije prošao falsifikovani sirovi artefakt. `tests/unit/build/v8-shard-partials.test.mjs` i `tests/unit/build/v8-partial-selection.test.mjs` zakačiti odbijanja; `tests/unit/build/ci-coverage-per-shard.test.mjs` pričvršćuje tok posla i izvodi njegove korake od kraja do kraja.

Izmjereno na stvarnim testovima (46251359087 i 46277472990): djelomično teži 25–29 MB, gdje je sirovi artefakt krhotine težio 2,6–2,8 GB. Fragment radi 40–70 s duže: `merge-shard` traje 55–90 s, a sirovo učitavanje koje zamjenjuje trajalo je 15–26 s. Najsporiji dio izmjeren sa spajanjem unutra je trajao 27,8 minuta, oko 7 ispod granice `test-unit` od 35 (na svakom događaju). Korak spajanja ima dva gornja granica, tako da obješeno spajanje ne uspijeva u koraku i krhotina i dalje čuva svoje neobrađene datoteke: naredba se izvodi pod `timeout --kill-after=30s 300` unutar ljuske posla, a 6-minutni `timeout-minutes` koraka ostaje kao backstop agenta pokretača. Agentov plafon se nije aktivirao kada je visio dio 3 kandidata b156 (posao 142010779551, otkazan na granici posla 30 minuta kasnije). Njegova hrpa je 2048 MB po V8 izolatu: glavna nit i do 4 verifikacijske niti ostaju unutar 16 GB pokretača, gdje je svaki od 8192 MB dozvoljavao 40 GB. Vrijeme se vraća u `test-coverage`: više ne preuzima neobrađene artefakte (126–259 s; 211 MB djelomičnih umjesto 21,8 GB), više ne oslobađa prvo disk pokretača (52–147 s; hostirani runner je imao 87 GB slobodnih prije nego što je taj korak pokrenut), i više ne izvodi + raport raport + 711–764 s; `combine` je trajalo 26–29 s.

**Jedna promena u brojevima.** Preklapanje po dionici se slaže s punim preklopom svakog sirovog unosa u broju izvršenja pri svakom pomaku svake funkcije (87.079 funkcija u poređenju na tom izvođenju, nijedna s drugačijim brojanjem), i tako dalje naredbe, linije i funkcije, koje su bile identične. Ne slaže se o tome kako su susjedni rasponi ugniježđeni: biblioteka spajanja pridružuje susjedne opsege jednakog broja na svakom koraku, tako da ugniježđenje ovisi o redoslijedu u kojem se uzorci sastaju, a c8 broji jednu granu po rasponu. U tom nizu nabor po komadu izbrojao je 1.360 više pokrivenih grana i ukupno 1.359 grana: 84,86% je postalo 84,93% (+ 0,07 poena). To je jednokratna promjena metode, a ne buka: preuređivanje istih ulaza punog preklopa pomjerilo je broj grananja za najviše 5 u 10.838 na uzorku od 159 neobrađenih datoteka. Poklopac se zbog toga ne pomiče: `coverage.branches` (osnovna linija 65.08, smjer gore) ne uspijeva samo pri padu, a `--require-tighten` je savjetodavna dok je `_policy.requireTighten` `false` (faza brzine). Osnovna linija se ponovo mjeri izdavanjem, nikada ovom promjenom.

**Kako je odlučeno o promeni.** Do prebacivanja, spajanje po dionici je radilo u sjeni na zahtjevima za povlačenjem, pored punog preloma, a `scripts/ci/compare-v8-coverage-shadow.mjs` je upoređivao ova dva (artefakt `coverage-shadow-compare`, čuvan 14 dana). Njegov `acceptable` je također zahtijevao da zbroji grana ostanu unutar izmjerene buke reda (0,05% od reference), koju gornja razlika u gniježđenju premašuje konstrukcijom, tako da je kriterij prekidača `equivalent`: isti ulazi, skripte, funkcije i izvorne mape, isti broj na svakom pomaku, a izjave, linije i funkcije identične. Potpuni preklop (`prepare`, koji `select-v8-coverage.mjs` i dalje služi kada nije navedena vrsta) i poređenje ostaju za lokalnu upotrebu: presavijte iste zapečaćene neobrađene artefakte u oba smjera i uporedite.

**Poznato ograničenje.** Parcijal ne nosi dokaze transformacije, tako da `combine` ne može projicirati raspored jednog dijela izvora na drugi: odbija parcijale spojene pod različitim korijenima preuzimanja unaprijed (`partial-checkout-roots-differ`). Domaćini trkači se odjavljuju pod jednom stazom, tako da se krhotine nikada ne razlikuju. Varijabla spremišta koja šalje probne dijelove zahtjeva za povlačenjem u slotove koji se sami hostuju (isključeno od 2026-10-28) pokreće ih na različitim putevima: uključeno, posao pokrivenosti svakog takvog zahtjeva za povlačenje ne uspijeva s tim odbijanjem sve dok djelomični ne ponesu taj dokaz (`docs/ops/RUNNER_BOX.md`).

Poznato je da jedan slučaj mijenja broj izvršenja: uzorak na razini funkcije (bez detalja bloka) koji nosi broj. V8 prijavljuje funkcije bez detalja bloka samo kada se nikada nisu pokrenule, a nijedna sa brojanjem se nije pojavila u 171 hiljada uzoraka stvarnih funkcija; inkrementalno spajanje bi zadržalo broj prva dva takva uzorka, tako da bi rezultat ovisio o tome koji se uzorci prvi susreću.

### Posao: `quality-extended`

Mješoviti posao, bez `continue-on-error` na razini posla: korak koji prođe `--ratchet` ne uspijeva u poslu na izmjerenoj regresiji u odnosu `quality-baseline.json`. Samo `check:circular-deps` i korak instalacije skenera su savjetodavni (razina koraka `continue-on-error: true`). Vanjski skeneri se instaliraju putem `gh release download`; `check:secrets` samostalno preskače (izlaz 0) kada gitleaks nema, dok `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` ne zatvaraju kada njihovo mjerenje nedostaje.

| Skripta                  | Validates                                                                                                                                                                                                     | Blokiranje                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `check:circular-deps`    | Nema kružnih zavisnosti (dpdm)                                                                                                                                                                                | **Savjetodavno**                                      |
| `check:bundle-size`      | Veličina paketa ne prelazi ograničenje; nemjerljiva veličina također ne uspijeva                                                                                                                              | **Blokiranje sa --ratchet**                           |
| `check:secrets`          | Tajno skeniranje (gitleaks) — preskače ako je binarno odsutno                                                                                                                                                 | **Blokiranje sa --ratchet**                           |
| `check:vuln-ratchet`     | Ranjivosti ovisnosti (osv-skener) ne regresiraju — `--ratchet` ne uspijeva kao INCOMPLETE (izlaz 2) ako se ne izmjeri                                                                                         | **Blokiranje sa --ratchet**                           |
| `check:workflows`        | Radni tok lint (actionlint + zizmor); missing/broken skeneri, nevažeći izvještaji ili nedostajuća bazna linija ne uspijevaju kao INCOMPLETE. Valjani nalazi slijede odabranu strict/advisory/ratchet politiku | Potrebno izvršenje; zizmor blokiranje čegrtaljke u CI |
| `check:openapi-breaking` | Javni API ugovor protiv zakačenih urezivanja događaja (PR baza spajanja, push prije, baza spajanja grupe; scheduled/manual checkout prvi roditelj); potrebno mjerenje nije zatvoreno                          | **Blokiranje sa --ratchet**                           |

#### Pokrivenost tajnog skeniranja i Git historija

`check:secrets` skenira ograničenu listu direktorija (`SECRET_SCAN_DIRS`) plus, u privremenom direktoriju, praćene datoteke u korijenu spremišta. Lista uključuje `tests/` i `docs/`. Privremeni korijenski direktorij drži `node_modules/` i svaki drugi direktorij izvan hodanja, tako da kapija ostaje unutar vremenskog budžeta posla. Regresijski test ne uspijeva kada se jedna od ovih lokacija izbaci iz skeniranja. Poznate lažne vrijednosti u instrumentima za testiranje i primjerima dokumentacije su pojedinačno na listi dozvoljenih u `.gitleaks.toml`, svaka sa svojim razlogom; nova vrijednost se i dalje računa kao nalaz.

Kompletna istorija Gita je** ne** skenirano po rasporedu. CI skeniranje radnog stabla pokriva svaku gorenavedenu lokaciju, a `--staged` skeniranje pre urezivanja pokriva etapne fajlove svakog urezivanja, ali ni jedno ni drugo ne zahteva istorijsku pokrivenost. Ponavljajuća šetnja istorije `gitleaks git` bi ponovo skenirala svaku istorijsku mrlju pri svakom trčenju, bila bi potrebna sopstvena osnova za testne postavke čiji su se putevi promenili od kada su učinjeni, i raste bez granica kako istorija raste; da tekući troškovi nisu prihvaćeni za ovu kapiju. Ako se sumnja na curenje u povijesti, pokrenite `gitleaks git` lokalno prema pogođenom rasponu i rotirajte vjerodajnicu.

### Posao: `docs-sync-strict`

Pokreće se za dokumente ili promjene koda u prihvaćenom PRs u `main` ili `release/**`. Blokovi se spajaju u slučaju kvara. `docs-gates` posao u `quality.yml` također pokreće `check:docs-all` za te promjene.

| Skripta                        | Validates                                                                                                                                                         | Blokiranje                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:docs-all`               | Meta-kapija koja uzastopno pokreće 6 pod-kapija ispod                                                                                                             | Da                               |
| ↳ `check:docs-sync`            | konzistentnost verzije CHANGELOG i OpenAPI, stroga `llm.txt` ogledala kada PR uređuje root, i puna provjera ogledala u načinu oslobađanja                         | Da                               |
| ↳ `check:docs-counts`          | Brojevi u prozi (broj dobavljača, broj migracija, itd.). Dva načina: `pr` na funkciji PRs, `release` na drugim mjestima — pogledajte "Izvedene vrijednosti" ispod | Da                               |
| ↳ `check:env-doc-sync`         | Svaka env var u `.env.example` je dokumentovana u tabeli dokumenata, i obrnuto                                                                                    | Da                               |
| ↳ `check:deprecated-versions`  | Označava verzije eksplicitno pripisane OmniRoute (3.6.x i ranije). Ignoriše datume.                                                                               | Samo sa `--strict`               |
| ↳ `check:doc-links`            | Interne veze za smanjenje vrijednosti u dokumentima rješavaju stvarne datoteke (`[text]`/`(path)` obrazac)                                                        | Da                               |
| ↳ `check:fabricated-docs`      | Rute, env vars, CLI komande, nazivi kukica i putanje datoteka citirani u dokumentima postoje u bazi koda. Tvrda kapija preko `--strict`; soft-fail bez oznake.    | Da (preko `--strict` u CI)       |
| `check:cli-i18n`               | CLI `t()` ključevi postoje u `bin/cli/locales/en.json` (oba načina); pt-BR / zh-CN / zh-TW paritet sa `en.json` samo u načinu oslobađanja                         | Da                               |
| `check:openapi-coverage`       | OpenAPI spec pokriva barem dio stvarnih ruta                                                                                                                      | Da                               |
| `check:openapi-security-tiers` | Napomene na nivou sigurnosti u `openapi.yaml` su u skladu sa `routeGuard.ts` klasifikacijama                                                                      | **Blokiranje (u jednom smjeru)** |
| `check:openapi-routes`         | Svaki put u `openapi.yaml` se pretvara u pravi `route.ts` (anti-halucinacija)                                                                                     | Da                               |
| `check:docs-symbols`           | Svaka `/api/...` referenca u `docs/**/*.md` se razvodi na pravi `route.ts` (anti-halucinacija)                                                                    | Da                               |
| `i18n translation drift`       | `docs/i18n/**` ogledala vs `.i18n-state.json` — savjetovanje o PRs (ogledala se osvježavaju prijevodnim valom), striktno na push i noću                           | **Savjetodavno** na PRs          |

#### Ogledala za prevođenje su izvedene datoteke (PR način u odnosu na način izdavanja)

Talas prijevoda (`docs/i18n-*` / `chore/i18n-*`, uključujući zakazani `i18n-mirror-refresh.yml`) i osvježavanje izdanja prepisuju prevedene ogledale i `.i18n-state.json`. Funkcija PRs koja mijenja korijenski `llm.txt` također urezuje svoje mehaničke kopije. Zrcalne kapije rješavaju svoj način kroz `scripts/check/lib/gateMode.mjs` ovim redoslijedom, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, zatim događaj Akcije. Lokalno se pokreće zadano na `release`.

- `check:docs-sync` pokreće svaku provjeru u načinu otpuštanja. PR mod provjerava package.json/OpenAPI verzije, root CHANGELOG naslove i zamijenjene dokumente. Glavna grana deklarirana kao pisac prijevoda u `config/quality/derived-paths/*.json` striktno izvodi obje provjere ogledala. PR koji uređuje `llm.txt` ili njegove kopije pokreće strogu `llm.txt` provjeru, a PR koji uređuje prevedena CHANGELOG ogledala pokreće strogu CHANGELOG provjeru. Oba posla dokumenta koriste prvi roditelj Actions PR merge urezivanja kao diff bazu. Kada PR promijeni korijen `llm.txt`, pokrenite `node scripts/i18n/sync-llm-mirrors.mjs` i urezujte njegov izlaz s korijenskom promjenom. Za drugi PRs provjera konzistentnosti toleriše naslijeđeni `llm.txt` drift kada svako ogledalo postoji, zadržava svoj `---` separator i nosi ili korijensko tijelo ili tijelo koje dijeli većina ogledala.
- `check:pr-derived-paths` dopušta ove mehaničke kopije uz promjenu korijenskog `llm.txt` kada se predane kopije poklapaju s izlazom uređaja za kopiranje iz osnovnih verzija, uključujući njihova lokalna zaglavlja. Ostali prijevodi slijede postojeća izvedena porodična pravila.
- Zakačivanje pre urezivanja pokreće `check-docs-sync.mjs --mode=pr` jer obično lokalno pokretanje podrazumevano je u režimu oslobađanja, gde bi zastareli ogledalo nasleđeno od baze blokiralo svako sledeće urezivanje dok se ne pokrene talas prevođenja. Isto pravilo se primjenjuje na bilo koju kapiju svjesnu načina rada koju pokreće Husky kuka, pri čemu zakačivanje prolazi `--mode=pr` i pokretanja u načinu oslobađanja daju strogu presudu.
- Jedinični testovi sa sadržajem ogledala (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — način izdavanja potvrđuje svaku lokalizaciju. PR režim potvrđuje samo ogledala koja su aktuelna sa engleskim izvorom prema `.i18n-state.json` (heš cele datoteke ili snimljeni heš odeljka test pinova) i preskače zastarele sa razlogom. `target_hash` provjere porijekla se pokreću za svaki lokalitet u oba načina. Svježina je po `##` plus dio prostora, jedinica `run-translation.mjs` heš; dugačak odeljak (inventar kapije ovog fajla je otprilike polovina) znači da svako uređivanje u njemu ostavlja ta ogledala zastarela, a njihove tvrdnje u PR režimu preskaču do sledećeg talasa. Sidro koje engleski izvor više ne sadrži vraća se na poređenje cijele datoteke.
- `i18n translation drift` — savjetovanje za PRs, striktno na push, noćno i rezanje za otpuštanje, tako da se ustajalo ogledalo ne može isporučiti u izdanju.

`scripts/i18n/sync-llm-mirrors.mjs` (takođe izvezen kao `syncLlmMirrors()`, sa `--dry-run`) prepisuje `llm.txt` ogledala u PR koja mijenja njihov izvor. Osvježavanje izdanja, talas prijevoda i zakazani `i18n-mirror-refresh.yml` također ga pokreću. Planirano osvježavanje otkriva naslijeđeno odstupanje sa suhim pokretanjem i sinhronizira kopije prije `check:docs-all`.

Generira se dvanaest README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ih sve regeneriše). Svaki od njih ima jedinični test za poređenje bajtova (`tests/unit/docs/readme-*-svg.test.ts`, posao `test-unit`) koji ne uspijeva kada je predana datoteka zastarjela u načinu izdavanja; u PR, `check:generated-artifacts` procjenjuje SVG PR uređuje i pomjeranje baze je prepušteno osvježavanju izdanja (pogledajte [Generirane datoteke i izvedene osnovne linije](#generated-files-and-derived-baselines-written-at-release) ) — i `check:docs-counts` čita kanonske brojeve iz svojih `<text>` čvorova — zbog čega korak crtanja zadržava svaki prikazani niz u `<text>` u. Provjera SVG kanonskih brojeva čita datoteke navedene u `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`; tvrdnje o besplatnom zauvijek, unosu u katalog, recurring-pool i faktorima bodovanja također glase `promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Brojevi koje ovi generatori izvode (ukupni provajder, MCP alati, strategije rutiranja, besplatni provajderi zauvek,...) dolaze iz snimka činjenica `docs/reference/derived-facts.json` do `scripts/docs/readmeFacts.mjs`, a ne iz literala, tako da regenerisanje dijagrama na bilo kojoj grani reprodukuje urezani fajl. `free-tier-budget.svg` izvlači svoje redove iz istog snimka (`code.freeTierBudget`, katalog sažima zapise probe činjenica), tako da promjena u `FREE_MODEL_BUDGETS` stiže do kartice pri sljedećem osvježavanju umjesto da CI postane crvena.

### Izvedene vrijednosti: modovi vrata `pr` i `release`

Funkcija PR nikada ne upisuje vrijednost koja ovisi o stanju svoje baze: provajder, migracija, MCP alat i broj strategija, README SVG brojevi, snimak činjenica. Jedan korak ponovo izračunava sve njih, `npm run release:refresh-derived`, pokrenut od strane izdanja i noćnog izvedenog osvježavanja PR. Dakle** između izdanja baza je dizajnom iza živog koda** , a kapija ili test koji bi upoređivao stablo sa živim kodom bi bio crven na svakom PR nakon što je brat i sestra dodao provajdera. Vrata koja procjenjuju izvedene vrijednosti stoga rade u jednom od dva načina, razriješena `scripts/check/lib/gateMode.mjs` (prvi meč pobjeđuje):

1. `--mode=pr|release` na komandnoj liniji;
2. varijabla okruženja `OMNIROUTE_GATE_MODE` (`pr` ili `release`);
3. automatski, iz događaja GitHub Actions: `pull_request` čija glava nije `release/v*`, `merge_group` ili guranje na `omni-queue/**` → `pr`; sve ostalo (push, raspored, otpremanje, izdanje PR `release/v* → main`, bilo koje lokalno pokretanje) → `release`.

Šta `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ne uspijeva u svakom načinu rada:

| Mode      | Ne uspijeva                                                                                                                                                                                                                                                                                                                                                                                                                                 | Potrebne su žive činjenice |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Svaka provjera, stroga jednakost u odnosu na činjenice prikupljene iz stabla (ponašanje koje je kapija uvijek imala): zastarjeli broj, verzija, donji prag ili SVG broj je STRICT drift                                                                                                                                                                                                                                                     | Da                         |
| `pr`      | Samo ono što je promjena učinila, razlikovalo se od PR baze sa istim ekstraktorima zahtjeva: (1) upravljana vrijednost koja nije postojala u bazi za tu provjeru i datoteku ("PR je uredio upravljani broj — vraća liniju u osnovni tekst"); (2) tražena tvrdnja koju je nosila baza i izgubljena glava. Invarijante sadržaja kojima nisu potrebne činjenice rade kao u načinu izdanja; provjere samo za izdavanje su navedene i preskočene | br                         |

Datoteke instrukcija agenta nose** br** izvedeni broj uopće: `AGENTS.md`, `llm.txt` (i njegove `docs/i18n/*/llm.txt` kopije), bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` i svaki `skills/*/SKILL.md` ukazuju na izvor (na primjer `ROUTING_STRATEGY_VALUES` u `src/shared/constants/routingStrategies.ts`) i umjesto toga na `npm run facts`. Invarijanta "Nema izvedenih brojanja (datoteka s instrukcijama agenta...)" ne uspijeva u prebrojavanju (provajderi, migracije, MCP alati i opseg, strategije rutiranja, faktori bodovanja, paketi modova) u oba načina, tako da osvježavanje izdanja nikada ne mora prepisati datoteku instrukcija.

U `pr` modu, grane pisača mogu uređivati upravljane vrijednosti: `chore/derived-*` (noćno osvježavanje PR), `release/v*` i translacijski valovi `docs/i18n-*` i `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Grupe u redu čekanja (`merge_group`, Objedinjavanje nacrta, `omni-queue/**`) se ne ocjenjuju ponovo: oni zbrajaju PRs kapiju koja je već ocijenjena jedan po jedan.

Izlazni kodovi: `0` clean · `1` STRICT drift (ili soft drift sa `--strict`) ili kršenje upravljane vrijednosti · `2` infrastruktura — činjenice koda nisu mogle biti prikupljene (tsx sonda nije uspjela ili je isteklo; vrijeme čekanja je `OMNIROUTE_FACTS_TIMEOUT_MS`, zadano 600000 ms) ili, u CI ne može biti resolved baza PR Izlaz 2 nikada nije odstupanje u dokumentaciji: ponovo pokrenite posao ili popravite okruženje.

Gdje svaki način rada radi:

| Gdje                                                                                                        | Mode                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Značajka PR — `ci.yml` posao `docs-sync-strict`, `quality.yml` korak "Preciznost dokumenata"                | `pr` (automatski); posao prosljeđuje bazu kao `BASE_SHA` i odjavljuje sa `fetch-depth: 2`                                                                                                                    |
| `merge_group`, `omni-queue/**` kandidati, potpuna lista izlaza spojnog vlaka                                | `pr`                                                                                                                                                                                                         |
| Otpustite PR (`release/v* → main`), potisne, planirana i ručna izvođenja                                    | `release`                                                                                                                                                                                                    |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                | HARD stavke rade sa `OMNIROUTE_GATE_MODE=pr` ("da li se baza pokvarila?"); DRIFT stavka `derived-refresh` pokreće `npm run release:refresh-derived -- --check` (strogi pogled, nikada ne otvara bazu-crvenu) |
| Otpuštanje (`/generate-release` faze 0a i 1; ožičenje vještina je zasebna promjena koju je odobrio vlasnik) | `npm run release:refresh-derived` piše izvedene datoteke; vlastite provjere izdanja PR-a zatim se pokreću u `release` modu                                                                                   |
| `nightly-derived-refresh.yml` (dnevno, najviši `release/vX.Y.Z`, preskočeno pod zamrzavanjem oslobađanja)   | `npm run release:refresh-derived -- --profile=nightly`; na diff-u drži ONE PR otvorenim od `chore/derived-refresh`; nikada se ne spaja                                                                       |

Komande iza toga:

- `npm run facts` ispisuje svaki izvedeni broj kao JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` ispisuje jednu vrijednost, `--snapshot` čita urezani snimak umjesto živog stabla. Izlaz 2 kada se činjenice ne mogu prikupiti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ponovo izračunava izvedene datoteke u jednom prolazu, ovim redoslijedom (ID-ovi koraka za `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers` (plan ponovnog pisanja kapije za brojanje primijenjen na dokumente, a zatim prenosi na njihova `docs/i18n/` ogledala), `readme-diagrams`(generisano `SKILL.md` `skills` `e2e-timings` isporučuje `syncE2eTimings`), `ui-keys` (ključevi suvih šljiva `en.json` su ispušteni i, sa `--rewritten-since=<ref>` — zadanim `origin/main` — ponovo stavlja u red engleske vrijednosti prepisane od posljednjeg izdanja; vrijednosti se prevode u istom pokretanju od strane backenda konfigurisanog u okruženju ili u `.env` (`OMNIROUTE_TRANSLATION_*`, samo ti ključevi se čitaju) ili sa Google `__MISSING__` oznakom profila nikada ne upisuje profil za otpuštanje. ne uspije, nightly preskače ključeve, a `--allow-untranslated` ih namjerno upisuje), `llm-mirrors` i `verify-generated` (nakon pisanja, `check:generated-artifacts` i `check:agent-skills-sync` u načinu oslobađanja moraju proći; preskočeni u `--check` i kada ga `--only` izostavi; greška je izlaz 2). Korak `changelog` je opt-in (`--with-changelog`, samo profil za izdavanje). `--profile=nightly` nikada ne dira zahtjev za verziju. Sa `-- --check` ne piše ništa i izlazi iz 1 kada bi se bilo koja datoteka promijenila ili upravljana vrijednost treba ručno uređivanje (navođenje oba); izlaz 2 u slučaju kvara infrastrukture. `--json` ispisuje rezultat kao JSON. Korak `docker-pulls` sabira povlačenje broja `diegosouzapw/omniroute` i `cheaperinference/omniroute` na Docker Hub-u i upisuje formatiranu značku u `docs/badges/docker-pulls.json`. Korak se preskače u `--check`, a osvježavanje se nastavlja s netaknutim bilo kojim postojećim fajlom značke ako zahtjev za Docker Hub ne uspije.
- `docs/reference/derived-facts.json` je snimak činjenica koje je posljednje osvježenje koristilo. Samo refresh to piše. README SVG generatori ga čitaju, a PR-vremenski jedinični testovi upoređuju predane dokumente i generirane datoteke s njim — nikad sa živim kodom. Pojedinačno poređenje paketa uživo je "osvježavanje izdanja zatvara ciklus" u `tests/unit/check-docs-counts-sync.test.ts`: sa živim činjenicama, plan ponovnog pisanja osvježavanja primijenjen u memoriji ne ostavlja STRICT drift koji ne prijavljuje, a ponovno planiranje ništa ne mijenja.

Za lokalno reproduciranje (lokalno pokretanje je zadano na `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez razlučive baze (bez `BASE_SHA`/`BASE_REF`, bez lokalnog `origin/release/v<version>`) lokalno `pr` pokretanje ispisuje upozorenje i preskače diff umjesto da ne uspije.

### Posao: `i18n-ui-coverage`

| Skripta                           | Validates                                                                                                                                                                                                      | Blokiranje                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n pokrivenost ključem je ≥ 65%                                                                                                                                                                           | Da (oba načina)            |
| `check:ui-icu`                    | Svaka poruka svakog UI kataloga kompajlira se sa `IntlMessageFormat`                                                                                                                                           | Da (oba načina)            |
| `check-ui-value-drift` (inline)   | Prepisani engleski** vrijednost** ne ostavlja zastarjeli prijevod iza sebe                                                                                                                                     | Da (samo način otpuštanja) |
| `check-new-key-coverage` (inline) | A** novo** Engleski ključ se prevodi u svakom lokalu — `__MISSING__:` marker je odbijen                                                                                                                        | Da (samo način otpuštanja) |
| `check-key-completeness` (inline) | Svaki UI katalog (i, sa `--catalog=cli`, svaki CLI katalog) nosi tačno skup ključeva svog `en.json`; u `pr` modu, svaki katalog PR se promijenio u odnosu na sebe na bazi spajanja                             | Da (oba načina)            |
| `check-translation-ratio`         | Omjer stvarnog prijevoda po lokalizaciji (identičan na engleskom / rezervirano mjesto / nedostajući listovi izvan liste dopuštenih) ne smije premašiti `config/quality/i18n-translation-baseline.json` + slack | Da (samo način otpuštanja) |

Potreban je `fetch-depth: 0` — kapija pomjeranja vrijednosti diffs `en.json` u odnosu na bazu spajanja.

**Dva načina rada (od 2026-11-13).** Funkcija PR dodaje ili prepisuje ključeve u `en.json` (i `bin/cli/locales/en.json`) i ne dira nijednu drugu lokalizaciju; `check:pr-derived-paths` (posao `pr-test-policy`, familija `config/quality/derived-paths/translation.json`) ne radi funkciju PR koja radi. Ostale lokalizacije se dovršavaju jednom po izdanju pomoću `release:refresh-derived`, koji poziva `syncUiKeys()` u `scripts/i18n/sync-ui-keys.mjs` (dodavanje ključeva koji nedostaju, ispuštanje onih koji su ispušteni, označavanje prijevoda prepisanog engleskog sa `rewrittenSinceRef`, prevođenje), ili pomoću prijevodnog talasa. Kapije čitaju mod iz `scripts/check/lib/gateMode.mjs`: u `pr` modu (funkcija PRs, `merge_group`, `omni-queue/**`) kapije načina oslobađanja iznad ispisuju `SKIP reason=pr-mode` i izlaze 0; u `release` modu (opuštanje PR, gura na `main`, `workflow_dispatch`, lokalno se pokreće) oni su strogi kao i prije, a na izdanju PR oni koji znaju diff dobijaju `BASE_REF=origin/main`, tako da procjenjuju svaki ključ koji je ciklus dodao ili prepisao. Lokalno pregledajte presudu o značajci-PR-u pomoću `--mode=pr`.

PR koji i dalje mijenja kataloge lokalizacije u `pr` modu (val prijevoda, osvježavanje izdanja, ispravak samo za prijevod) se ne preskače: `check-key-completeness` prosuđuje svaki katalog koji je promijenio u odnosu na isti katalog na bazi spajanja (`scripts/i18n/lib/touched-catalogs.mjs`) i ne uspijeva na ključu koji je katalog izgubljen, ključ nedostaje `en.json`, pravi prevod nije pretvoren ili se više pretvara u `__MISSING__:` placeholders/tags na engleskom, engleskog niza PR nije dodirnuo. Katalog nov u PR mora nositi cijeli `en.json` set ključeva. To pokriva, za kataloge koje PR dodiruje, ono što bi vidjeli omjer i CLI-paritetne kapije.

Jedinični testovi pariteta lokalizacije (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) prate iste modove kroz `tests/_helpers/localeParityMode.ts`: u `pr` modu preskaču tvrdnje pariteta ključeva i ostavljaju za oslobađanje osvježavanje pariteta rezerviranog mjesta ključeva čiji se engleski promijenio od baze spajanja (svaki ključ kada zadatak testa jedinica ne može pročitati plitko odjavljivanje). Taj pomagač je** samo** sankcionisani režim-uslovno preskakanje: `check:test-masking` broji `.skip(` i `{ skip: true }`, ali ne i izračunati `{ skip: "<reason>" }` koji vraća, tako da `tests/unit/locale-parity-mode.test.ts` prikačuje listu testova kojima je dozvoljeno da ga koristi — dodavanjem jednog je recenzirana izmena na tu listu.

#### `check-ui-value-drift` — stale-translation gate

Hvata jednu i18n regresiju koju druge kapije strukturno ne mogu vidjeti: engleska vrijednost je prepisana i prijevodi izvedeni iz _prethodnog_ engleskog ostaju iza, tako da korisnici koji nisu engleski nastavljaju čitati samouvjereno napisanu, sada pogrešnu kopiju.

Ovo je stvarno poslano. `oauthModal.googleOAuthWarning` je ponovo napisan kada je Antigravity pomoćnik za prijavu sletio (#5203);** 39 od 43 lokaliteta** zadržao tekst koji govori operaterima da "kopiraju cijeli URL i zalijepe ga ispod" — tok koji se ne može završiti za tog provajdera. Prošlo je nezapaženo do #8463 jer:

- `sync-ui-keys` popunjava samo ključeve koji su** odsutan** , nikad one koje jesu** ustajao** ;
- `check-ui-keys-coverage` broji ključno _prisutnost_, tako da se zastarjeli prijevod smatra pokrivenim;
- `check-translation-drift` prati `docs/i18n/<locale>/**.md` dokumentaciju preslikava — nikad ne čita `src/i18n/messages/*.json`. Radi u zadatku `docs-sync-strict`: savjetodavno na PRs, strogo na push i noću; translacijski val osvježava ogledala, a ne funkcija PR.

**Svjestan razlike, ne baziran na bazi.** On upoređuje `en.json` na bazi spajanja sa radnim stablom; za svaki ključ čija je engleska vrijednost promijenjena, bilo koja lokacija koja još uvijek ima netaknuti prijevod je zastarjela. Ovo namerno** zamrzava već postojeći dug** — a diff ne može otkriti s kojeg starog engleskog je došao dugogodišnji prijevod, tako da kapija prosuđuje samo ono što trenutna promjena dotiče. Alternativa (osnovna linija heširanja po ključu) bi koštala ~ 600 KB generisanu datoteku, 3 × najveću postojeću osnovnu liniju, koja se izbacuje na svaki i18n PR.

Dva načina da se to zadovolji:

1. ažurirati zahvaćene prijevode, ili
2. postavite ih na `__MISSING__:<new english>` — vrijeme izvođenja tada služi ispravljeni engleski (`src/i18n/request.ts::deepMergeFallback`, #7258) i redove ključeva za prijevod.

Ako je niz** značenje** promijenio, preferiram** preimenovanje ključa** : novi ključ ne može naslijediti zastarjeli prijevod. To je obrazac koji se koristio #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izlazi iz 0 sa `SKIP reason=base-unresolved` kada se osnovni katalog ne može pročitati (plitki klon bez osnovne reference), zrcaljenje `check-openapi-breaking`. Samo način izdavanja: funkcija PR prepisuje engleski jezik i tu se zaustavlja; Osvježavanje izdanja označava prijevode koje je ostavilo za sobom (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isto `findStaleTranslations`).

### Posao: `i18n`

Potpuna i18n matrica valjanosti (jedan posao po lokalizaciji). Cijeli posao je savjetodavan.

| Skripta                         | Validates                           | Blokiranje                                                    |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Kompletnost prijevoda po lokalitetu | **Savjetodavno** (`continue-on-error: true` na cijelom poslu) |

### Posao: `pr-test-policy`

Radi samo na zahtjevima za povlačenjem.

| Skripta                | Validates                                                                                                                             | Blokiranje |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs koji mijenja proizvodni kod u `src/`, `open-sse/`, `electron/` ili `bin/` mora uključiti ili ažurirati testove (tvrdo pravilo #8) | Da         |
| `check:test-masking`   | Promijenjene testne datoteke ne smanjuju broj neto tvrdnji niti dodaju `assert.ok(true)` tautologije                                  | Da         |
| `check:pr-evidence`    | PR tijelo citira test/VPS dokaze za promjenu (mehanizuje Hard Rule #18 grepping PR prose — fragile, vidi Backlog)                     | Da         |

### Posao: `test-vitest`

Trči nakon `build`. Blokovi se spajaju u slučaju kvara.

| Suite            | Validates                                    | Blokiranje                                                                                                          |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server, autoCombo, cache — vitest runner | Da                                                                                                                  |
| `test:vitest:ui` | UI komponenta testira — vitest runner        | **Blokiranje** — već postojeći kvarovi su eksplicitno isključeni u `vitest.config.ts`; novi neuspjesi ne uspijevaju |

### Posao: `test-doc-pinned`

Izvodi se na zahtjev za povlačenjem bez koda koji mijenja dokumente ili kataloge poruka (`code != 'true'` i `docs == 'true'` ili `i18n == 'true'`). Blokovi se spajaju u slučaju neuspjeha (uvjet prijema `pr-without-code`, koji odražava `if` posla).

Takav PR preskače poslove jedinice, Vitest i integracije, ali neki testovi čitaju dokument ili katalog kao datoteku (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 2026-11-28 trčali su samo u omni-queue grupi, gdje je dokument PR koji je pokvario jedan pretvorio cijelu grupu u crveno.

| Skripta                                       | Does                                                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navodi praćene testne datoteke koje imenuju promijenjeni dokument ili katalog, ili direktorij koji ih sadrži                           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pokreće tu listu sa komandama `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, čita se iz `package.json` |

Promijenjene datoteke se čitaju iz urezivanja spajanja zahtjeva za povlačenjem, prvi roditelj protiv spajanja (`git diff --name-only --no-renames HEAD^1 HEAD`): ono što PR mijenja na vrhu osnovnog vrha, sa oba puta preimenovanja. Posao ne imenuje događaj SHA i ne dohvaća ništa, i ne uspijeva ako odjava nije spajanje dva roditelja.

Test imenuje datoteku literalom putanje, uvozom (relativnim, ili preko `@/` i `@omniroute/open-sse/` alijasa), ili šablonom sa interpolacijom, čiji se statički direktorij računa (`docs/i18n/${locale}/...` imena `docs/i18n`). Prati se jedan nivo pomoćnika: ne-test modul pod `tests/` ili `scripts/` koji imenuje promijenjenu datoteku pin svaki test koji ga uvozi ili imenuje njegovu putanju. Odabir je pogrešan na strani pokretanja testa. Datoteka koju nijedan paket ovog posla ne prikuplja (e2e specifikacija, test podpaketa) je navedena u sažetku posla i ne izvodi se.

Prazan odabir završava posao prije bilo kakve instalacije. Sa kodom u diff-u posao se preskače: poslovi jedinice, Vitest i integracije pokreću svaki test.

Ono što odabir još uvijek ne može vidjeti, pa se i dalje izvodi samo u paketu:

- dokument do kojeg se dolazi kroz dva ili više pomoćnih modula (pomoćnik pomoćnika);
- dokument koji čita skripta koju test stvara bez imenovanja putanje skripte kao literal, ili modula pod `src/` ili `open-sse/` koji test uvozi.

### Noćni radni tokovi (planirani, savjetodavni)

Ovi se pokreću na cron rasporedu (i `workflow_dispatch`), nikada na PRs. Svi su savjetodavni.

| Workflow               | Validates                                                                                                                                              | Blokiranje       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `nightly-property`     | brza provjera testova svojstava sa nasumičnim početnim + velikim brojem pokretanja                                                                     | **Savjetodavno** |
| `nightly-resilience`   | kapija rasta gomile, haos fault-injection, k6 load/soak                                                                                                | **Savjetodavno** |
| `nightly-llm-security` | promptfoo injection guard (blok mod) sonde + garak (preskočeno bez tajne provajdera)                                                                   | **Savjetodavno** |
| `nightly-schemathesis` | OpenAPI ugovor fuzzing (šemateza) protiv živog OmniRoute koristeći kršenja specifikacije `docs/openapi.yaml` — površina / neobrađene 500s (faza 8 B.4) | **Savjetodavno** |
| `nightly-mutation`     | Strykerov rezultat testiranja mutacija preko brze jedinične trake — preživjeli mutanti na površini slabe tvrdnje                                       | **Savjetodavno** |
| `nightly-compat`       | Matrica kompatibilnosti motora čvorova u podržanim `engines.node` rasponima                                                                            | **Savjetodavno** |

Release-Green (`nightly-release-green.yml`) također pokreće `check:fresh-install-natives` u svojim zakazanim pregledima, nikad na guranje. On rješava naše deklarirane zavisnosti na način na koji to radi `npm install -g omniroute`, bez našeg lockfilea ili `overrides`, i ne preuzima nikakav paket. Izvorni paket koji se rješava u nekoliko verzija je HARD. Naveden je samo izvorni paket noviji od `package-lock.json`. Kada se npm ne riješi, stavka se prijavljuje kao DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` zadržava `ci.yml`, `preview-artifact.yml`, Release-Green i `preflight-build.sh` na paketu koji `npm-publish.yml` isporučuje: iste skripte koje mijenjaju njegov sadržaj, istim redoslijedom, i iste opcije pokretanja. `check:pack-boot` generiše CLI komande za svoj vlastiti paket, a zatim vraća urezane datoteke.

Osnovne linije performansi (heap, TTFB, vrijeme izgradnje) se bilježe, a ne zatvaraju se: vidi [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza brzine (2026-08-30 → v4.0 LTS): svaka osnovna linija olabavljena za 20%

Odluka vlasnika (2026-08-30): do modularizacije v4.0, brzina isporuke je važnija od zadržavanja linije duga. Svaki** numeric** osnovna linija rachet je olabavljena za 20% u jednom prolazu koji se može revidirati, a faza je deklarirana u `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Šta se promenilo                                                                                                                                                                                | Gdje                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — niže je bolje broji × 1,2, procenti viši je bolji ÷ 1,2 (podatak pokrivenosti 60 je zadržan, `eslintErrors` ostaje 0, `eslintWarnings` 0 → 20% zamrznutog broja suzbijanja) | `quality-baseline.json` (`_relax_velocity_2026_08_30` bilješke navodi svaki prije → poslije)           |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, svaka `frozen[*]` / `testFrozen[*]` kapa linije × 1.2                                                                                                                         | `file-size-baseline.json`                                                                              |
| po datoteci / po-TS-kodu broji × 1.2                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` postaje savjetodavna dok `_policy.requireTighten === false`                                                                                                                 | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| noćne `bank-ratchet-shrinks` pauze (to bi nagomilalo izmjereno smanjenje i poništilo prostor za glavu)                                                                                          | `.github/workflows/nightly-release-green.yml`                                                          |

Liste dopuštenja (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) su** ne** budžeta i nisu dirali. vrata politike Pass/fail (tajne, SQL pravila, docs/env ugovor, i18n paritet, jedinični testovi) su nepromijenjena — crveni test je i dalje crveni test.

**Alati**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednokratno opuštanje (`scripts/quality/relax-baselines.mjs`); odbija da se kandiduje dva puta sa istom notom.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mjeri svaku numeričku kapiju na način na koji to radi CI i ispisuje preostali prostor za glavu po kapiji (`scripts/quality/baseline-headroom.mjs`). Noćni `baseline-headroom` posao objavljuje tabelu u sažetku izvođenja toka posla i prenosi svoj JSON/Markdown izvještaj kao `baseline-headroom-<run_id>`, koji se čuva 90 dana. Upozoravajući i kritični redovi identifikuju kapije unutar 10% svoje granice ili već iznad nje. Pregledajte ove izvještaje kao rano upozorenje za budžete koji se troše; pregledajte `_rebaseline_*` bilješke uvredljive kapije. Posao više ne stvara ili ažurira trajni problem; #12149 čuva raniju istoriju izvještaja.

**Način rada novog koda (Clean-as-You-Code) — od 2026-08-30, PR samo brzi put**

Na `pull_request` događajima `quality.yml` prenosi `--base-ref <PR base SHA>` na `check:file-size`, `check:complexity-ratchets` i `check:dead-code`. Za `check:complexity-ratchets` i `check:dead-code` kapija uspoređuje HEAD sa bazom spajanja** ograničeno na datoteke koje je PR dodirnuo** (`scripts/check/newCodeMode.mjs`: baza spajanja je materijalizirana u odbačenom `git worktree`, ESLint/knip se izvodi tamo i na HEAD, brojevi po datoteci se razlikuju):

- **blokiranje** — je PR dodao kršenja cyclomatic/cognitive ili mrtve izvoze u datoteke koje je promijenio (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` u dnevniku);
- **savjetodavni** — globalni ukupni u odnosu na zamrznutu osnovnu liniju. Naslijeđeni drift nikada ne crveni nedužni PR; drift se ponovo zamrzava pri pomirenju oslobađanja i prati ga posao u visini glave.

`check:file-size` koristi osnovnu referencu prema vlastitim uvjetima (`scripts/check/check-file-size.mjs`, #8522): provjerava svaki izvorni i testni fajl u stablu, čita svaki broj redova na PR bazi pomoću `git show`, i ne uspijeva datoteku samo kada preraste njenu osnovnu gornju granicu (`frozen` / `testFrozen` ili `cap` / `testCap` za osnovnu veličinu datoteke). Fajl koji je već lebdio na bazi stoga nikada ne crveni nevini PR.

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

### `check-key-completeness` — paritetna kapija skupa ključeva

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, posao `i18n-ui-coverage`). Uspoređuje skup ključeva lista svakog `src/i18n/messages/<locale>.json` sa `en.json` i ne uspijeva na bilo kojem odsutnom ili dodatnom listu, bez obzira na to kada je ključ dodan. `__MISSING__:` čuvari mjesta se računaju kao prisutni (njihov sadržaj je posao omjera). To je apsolutna dopuna dvije diff-based/percentage kapije: `check-ui-keys-coverage` provodi 80% pod po lokalu (43 odsutna ključa od ~ 13,000 još uvijek čitaju 99,7%), a `check-new-key-coverage` prosuđuje samo ključeve koje PR dodaje u `en.json`. Grupa lokalizacije se generiše iz `en.json`-a dana kada je njegova grana presečena i prevodi se danima dok baza nastavlja da dodaje ključeve; serija PR sama ne dodaje ključ, tako da su oba brata i sestre ostala tiha kada je serija 1 (#13044) imala 43 ključa kratka u devet lokala, a grupa 2 (#13660) 10 ključeva kratko u osam (2026-09-15). Popravi crveno sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` list znači da ga je izvor ispustio — `sync-ui-keys` ga ispušta (`--prune-extra`, default). `--warn` izvješća bez greške. `--catalog=cli` izvodi isto poređenje preko `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka žive u poslu `i18n-ui-coverage`. Apsolutna provjera je samo način izdavanja: funkcija PR vidi `SKIP reason=pr-mode` i popravak se pokreće u osvježavanju izdanja ili prijevodnom talasu, nikada u funkciji PR; PR koji mijenja kataloge lokalizacije ima svaki od njih ocjenjivan u odnosu na bazu spajanja umjesto toga (pogledajte "Dva načina" pod zadatkom `i18n-ui-coverage`).

### `check-new-key-coverage` — novi ključ i18n kapija

Brat `check-ui-value-drift`. Taj hvata englesku vrijednost koja je bila** prepisano** dok su njegovi prijevodi ostali iza; ovaj hvata engleski ključ koji je bio** dodano** dok ga neki lokaliteti nikada nisu primili.

`check-ui-keys-coverage` ne može vidjeti ovu klasu: nameće postotak donjeg praga po lokalu, a jedanaest odsutnih ključeva od ~ 13,000 ostavlja pokrivenost na 99,9%. Procenat po jeziku ne može izraziti "ova karakteristika je isporučena neprevedena" — čitava funkcija može doći na novu lokaciju bez teksta i nikada ne pomjeriti broj.

Incident koji kodira: Faza 3 Orchestration Canvas prevela je svojih jedanaest ključeva na 42 lokala koji su postojali u to vrijeme. Nekoliko sati kasnije, grupa na jeziku EU (#13044) je preuzela repo na 51 lokal, a devet novopridošlih (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ih nikada nije primilo. `deepMergeFallback` zamjenjuje engleski za odsutni ključ, tako da je način kvara bio nepreveden UI umjesto prazan UI — real, i tihi po konstrukciji.

Kao i njegov brat** diff-aware** , upoređujući engleski na bazi spajanja sa radnim stablom, tako da već postojeće praznine ostaju zamrznute i kapiji nije potrebna migracija da bi se uključila.

**`__MISSING__:<english>` marker ga ne zadovoljava (od 2026-09-17).** Nekada je to bilo dokumentirano odlaganje — vrijeme izvođenja se vraća na ispravan engleski — sve dok osam funkcija PRs na 2026-09-16 nije dodalo 61 ključ i utisnulo marker u svih 65 lokala umjesto prevođenja: ova kapija je prihvaćala sve, ništa nije blokiralo PRs, a omjer blokiranja ga real-pt otpuštanja za svaki prijevod nije uspio. 3,2 % > 2,5 % + 0,5). Oznaka se sada ocenjuje kao odsutan prevod. Release mode samo od 2026-11-13: funkcija PR vidi `SKIP reason=pr-mode`, a na oslobađanju PR (`BASE_REF=origin/main`) kapija sudi o svakom ključu dodanog ciklusa. Popravite crveno u osvježavanju izdanja ili prijevodni val sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ili sve lokalizacije paralelno sa `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odvojeno-sigurno, odbija da se pokrene bez `OMNIROUTE_TRANSLATION_*` env). Ključ koji mora ostati engleski (zakačeno product/engine/flag ime) pripada `scripts/i18n/untranslatable-keys.json`, nikada iza markera. `vi` potpuno zabranjuje markere (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — parking-test kapija

Datoteka na `vitest.config.ts`-ovoj `exclude` listi je test koji se ne izvodi i izgleda kao pokrivenost onome ko čita stablo. Šezdeset i dva fajla nakupljena iza komentara `// #8618 — pre-existing failure; remove this exclusion when fixed`. Izdanje #8618 je zatvoreno 11.08.2026, dok je lista koju je pratila porasla sa 45 unosa na 62, a svaki novi je naslijedio komentar koji ukazuje na mrtvo izdanje. Kada je lista konačno izmerena fajl po fajl (#13204),** 51 od 62 prošlo je protiv trenutnog stabla bez promjene izvora** .

Gate zahtijeva svako izuzimanje koje se rješava u stvarnom fajlu da (a) imenuje problem praćenja i (b) da se pojavi u `config/quality/vitest-exclusions.json` sa svojim izmjerenim statusom, tako da je dodavanje jednog diff-a koji se može pregledati u namjenskoj datoteci, a ne još jednog reda u nizu od 60 unosa. Namjerno ne pokreće ponovo isključene testove — koji koštaju ~ 10 minuta i spadaju u periodični posao; inventar bilježi kada je svaki posljednji put izmjeren.
