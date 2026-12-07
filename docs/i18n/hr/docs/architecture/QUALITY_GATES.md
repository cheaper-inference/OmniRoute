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

## Inventar Gateova i profili izvršavanja

### Prihvat kandidata

Tijekovi rada CI i Quality Gates svaki emitiraju stabilan zaključak: `Gate / CI` i
`Gate / Quality`. Njihova verzionirana pravila prihvata navode svaki uzvodni posao kao obavezan
ili savjetodavan. Primjenjivi obavezni posao mora uspjeti: nedostajući, otkazani, preskočeni,
neriješeni i nepoznati rezultati ne mogu uspostaviti PASS. Valjana klasifikacija samo za
dokumentaciju ili samo za katalog može učiniti kodnu stazu neprimjenjivom;
PR bez koda tada umjesto toga mora izvršiti posao `test-doc-pinned` (uvjet `pr-without-code`);
draft PR nije prihvaćeni kandidat. Oznaka `hotfix` ne ukida obavezu dostavljanja dokaza.

Oba tijeka rada obuhvaćaju PR-ove prema granama main/release, slanja na `main`, ručno pokretanje
i događaje merge-group. Slanje, ručno pokretanje i merge-group izvršavaju puni odabir. Slanja na
`release/**` ne pokreću ih (2026-10-18): svaka je promjena već izvršila matricu na svom PR-u,
a spojena kombinacija posao je za Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forkovi i merge grupe koriste hostane pokretače za poslove koji bi inače odabrali samostalno
hostane pokretače; prije uvođenja mora se provjeriti dovoljan kapacitet hostanih pokretača.

Običan PR izvršava brzi odabir. `full-code` staze pravila prihvata (artefakt paketa, Electron
smoke, Bun SQLite, klijenti ekosustava i protokola) izvršavaju se samo na Mergify queue draftu ili
pri punom pokretanju:
`gh workflow run ci.yml --ref <branch>`. Integracijski paket (`test-integration`, dva
dijela) napustio je te staze 2026-11-28 i izvršava se na svakom spremnom kodnom PR-u: dok se
izvršavao samo u omni-queue paketu, PR koji bi pokvario integracijski test bio bi zelen sam za
sebe, a crven u paketu.

Preglednik E2E (`test-e2e`, devet dijelova, uvjet `e2e-surface`) napustio ih je 2026-11-29 iz
istog razloga: #21442 promijenio je modalni prozor nadzorne ploče, preskočio E2E u vlastitom CI-ju
i pao na specifikaciji u omni-queue paketu. Puno pokretanje i dalje ga izvršava za svaku razliku
s kodom koja nije samo testna. Spremni PR izvršava ga, a `Gate / CI` ga zahtijeva, kada razlika
dotiče E2E površinu; ostali ga PR-ovi preskaču. Površina je jedan izlaz klasifikatora,
`e2eSurface`
(`touchesE2eSurface()` u `scripts/quality/classify-pr-changes.mjs`), koji čitaju i `if` posla i
uvjet prihvata. Čita ono što PR mijenja povrh vrha osnovne grane: datoteke merge commita koje
pokretanje odjavljuje, u odnosu na njegov prvi roditelj
(`scripts/quality/pr-merge-files.mjs`, proslijeđeno s `--e2e-surface-from`). Ostale zastavice čitaju
`base.sha..head.sha`, a na PR-u koji zaostaje za osnovom ta razlika također navodi, obrnutim
redoslijedom, ono što je osnova promijenila od točke grananja (#21344, 103 commita zaostatka:
333 datoteke prema 8). Kada se popis merge commita ne može pročitati, `e2eSurface` je `true`.
Površina obuhvaća:

- sučelje: domenu promjene `ui` (`src/app/(dashboard)/**` i
  `src/shared/components/**`), ostatak od `src/app/**` bez `src/app/api/**` i bez rukovatelja
  ruta (stranice izvan nadzorne ploče, rasporedi, `globals.css`, stranice pogrešaka) te
  dobavljeni komplet `packages/ui-kit/**`, u svakom slučaju bez njihovih testova i
  dokumenata;
- ulaze kroz koje prolazi svaka stranica: `src/proxy.ts` i `src/server/authz/**` (autz
  cjevovod odlučuje o pristupu svakoj stranici, uključujući put do `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (nadogradnja `next`, `react` ili `@playwright/test`
  mijenja aplikaciju ili vlastiti pokretač paketa), `src/i18n/request.ts` i
  `src/i18n/routeNamespaces.generated.json`, bez njihovih testova i dokumenata;
- vlastite datoteke paketa: `tests/e2e/**` bez datoteka `*.test.*` u njemu (`ecosystem`,
  `protocol-clients` i `system-failover` pripadaju drugim poslovima; Playwrightov `testMatch` je
  `**/*.spec.ts`, pa se računaju specifikacije i moduli uz njih koje one uvoze),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (poslužitelj koji
  Playwright pokreće).

Namjerno izostavljeno, kako bi takav PR i dalje prvo zadovoljio E2E specifikacije u omni-queue
paketu:

- samo `package.json`: njegove se skripte često mijenjaju i ne mijenjaju aplikaciju (nadogradnja
  ovisnosti također mijenja `package-lock.json`, koji se računa);
- `public/**`: statičke datoteke koje poslužitelj poslužuje onakvima kakve jesu;
- `src/i18n/messages/**`: razlika samo u katalogu nije kod, pa se izgradnja koja je E2E poslu
  potrebna ne pokreće za nju, a val prijevoda pripada izdanju;
- dijeljene kuke i spremišta izvan tih putanja: nijedan prefiks putanje ne omeđuje ih bez grafa
  uvoza;
- pozadinski kod: `src/app/api/**` i svaki rukovatelj Nextove rute
  (`route.ts`, `.tsx`, `.js`, `.mjs`) drugdje pod `src/app/**`, poput `src/app/a2a/route.ts`
  i `src/app/healthz/route.ts`. Rukovatelj pod `src/app/(dashboard)/**` ostaje u domeni
  `ui`.

PR-ovi koji zbog ovog uvjeta moraju izvršiti devet dijelova prije `Gate / CI`, osim PR-ova
značajki na površini:

- PR izdanja prema `main`, čim prestane biti draft: njegov merge commit nosi cijeli ciklus;
- PR-ovi za povratnu sinkronizaciju (`main` u sljedeći `release/vX.Y.Z`) čiji merge donosi
  datoteku sučelja ili jedan od prethodno navedenih unosa;
- robotski PR iz `chore/derived-refresh` kada mijenja `config/quality/e2e-timings.json`.

Svaka JSON potvrda identificira odjavljeni SHA, pokretanje tijeka rada i pokušaj.
CLI odbija nepodudaranje SHA-a odjave i događaja. Testovi tijeka rada vežu pripadnost pravilima
uz popis `needs` posla zaključka kako nova ili uklonjena staza ne bi mogla nečujno nestati.
Potvrde obuhvaćaju vlastiti tijek rada, a ne objavljivanje, implementaciju ili interne detalje
postojećeg savjetodavnog skenera. Aktiviranje oba naziva provjera u pravilima grane zasebna je
administrativna promjena; dodavanje ovih poslova samo po sebi ne štiti granu.

### Red čekanja za spajanje

> **2026-11-19: Mergify red čekanja za spajanje je povučen** (odluka vlasnika). `.mergify.yml` više
> ne definira red čekanja i odbija Mergify naredbe koje spajaju ili prepisuju zahtjev za
> povlačenje. Zahtjevi za povlačenje izdanja ručno se spajaju prema pravilima repozitorija
> "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) dok omni-queue ne
> počne raditi u stvarnom načinu, a nakon toga putem omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)).
> Obrada Mergify nacrta u tijekovima rada opisana u nastavku i dalje se nalazi u `ci.yml` i
> `quality.yml`, ali se Mergify nacrt više ne otvara.

Oznaka `queue` šalje zahtjev za povlačenje u Mergify red čekanja (`.mergify.yml`). Mergify otvara
nacrt zahtjeva za povlačenje na grani `mergify/merge-queue/`, CI tamo pokreće potpuni odabir, a
izvorni zahtjev za povlačenje spaja se kada prođu `Gate / CI`, `Gate / Quality` i
`Merge integrity (changelog + generated skills)`.

Nakon uklanjanja iz reda čekanja, slanje promjene ne stavlja uvijek zahtjev za povlačenje ponovno u
red. Na njemu napišite komentar `@mergifyio queue`.

### Uređivanja naslova/sadržaja zahtjeva za povlačenje i promjene cilja

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` osluškuju događaj `pull_request` `edited`,
koji GitHub šalje za dvije različite stvari:

- **Promjena osnovne grane** (preusmjeravanje, kao pri svakom zamrzavanju izdanja). Događaj sadrži
  `changes.base`. Pokretanje provjerava glavu na novoj osnovnoj grani točno kao `synchronize`, u
  dijeljenoj grupi istodobnosti, pa otkazuje zastarjelo pokretanje na staroj osnovnoj grani.
- **Uređivanje naslova ili sadržaja** (`changes.title` ili `changes.body`, bez `changes.base`).
  Botovi ih izvode nekoliko puta po zahtjevu za povlačenje: Mergify zapisuje sažetak reda u svoje
  nacrte, CodeRabbit svoj sažetak, a aplikacija Blacksmith svoje podnožje. Takvo pokretanje dobiva
  vlastitu grupu istodobnosti (`-metadata-edit-<run_id>`), pa ne može otkazati stvarno pokretanje
  na istom vrhu, a svaki se posao preskače, uključujući `Merge integrity`. Pokretanje završava
  statusom `skipped`.

Događaj `edited` koji ne navodi nijednu promjenu pokreće sve.

Preskočeni posao imenovan je svojim neprocijenjenim izrazom `name:`, pa svaki posao čiju provjeru
potrošač čita prema imenu (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ima izraz za ime.
Preskočeni posao pokretanja uređivanja tada nikad ne dobiva potrebno ime, a provjera stvarnog
pokretanja ostaje najnovija s tim imenom za pravila grane, Mergify i omni-queue. Preskočena
provjera s potrebnim imenom pravilima grane izgledala bi kao uspješna, a Mergifyju kao neuspješna,
što je na jednom pokretanju (2026-11-04) uklonilo #18961 iz reda čekanja. omni-queue ne dopušta da
pokretanje sa završnim statusom `skipped` nadjača stvarna pokretanja na tom vrhu
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Ugovor je fiksiran testovima `tests/unit/ci-mergify-candidate.test.mjs` i
`tests/unit/merge-queue/workflows.test.mjs`.

### Zadržani dokazi u reduktoru prihvaćanja

`scripts/quality/validate-release-acceptance.mjs` reducira dostavljeni plan i njegove manifeste;
ne utvrđuje da plan obuhvaća potpuni cjevovod izdanja. Njegova izvješća izričito postavljaju
`releaseAcceptance: false`, čak i kada je taj plan `VERIFIED`. Tijek rada
`release-acceptance.yml` i dalje upotrebljava pomoćne testne ulaze, a ne stvarne potvrde
izgradnje, pakiranja, pokretanja ili promocije.

CLI zahtijeva `--evidence-root` za provjeru zadržanih dokaza. Datoteke se razrješavaju kao
`<evidence-root>/<artifact_id>/<member>` i sažimaju pomoću SHA-256. Zapis PASS bez dokaza,
datoteka koja nedostaje ili je promijenjena, nesigurna putanja ili simbolička poveznica
onemogućuju provjeru. Datoteke koje nedostaju nisu ekvivalentne praznim zapisnicima uspješnog
izvršavanja. Postojeće provjere SHA/run/attempt ostaju neovisne: podudarni bajtovi ne mogu
nadoknaditi zastarjelu potvrdu. Integritet datoteke nije dokaz autentičnosti izvršavanja ni
promocije artefakta.

### Inventar statičkog skeniranja

Verzionirani npm-alias inventar i pripadnost statičkom skeniranju nalaze se u
`config/quality/gate-manifest.json`. Pokrenite `npm run check:gate-manifest` kako biste provjerili
nazive skripti i točne naredbe u odnosu na `package.json`; dodavanja, uklanjanja i odstupanja
naredbi uzrokuju neuspjeh lokalne kuke i poslova klasifikacije promjena u CI-ju. Alias nije posao
tijeka rada, instanca matrice ni testni slučaj: ti se brojevi ne smiju prikazivati kao međusobno
zamjenjivi.

Upotrijebite `npm run quality:scan -- --list` ili `npm run quality:scan:fast -- --list`
kako biste pregledali odabrane aliase bez njihova izvršavanja. Pokretač poziva npm ulaznu točku,
pa je njegovo vrijeme izvođenja (uključujući Bun gdje je konfiguriran) očuvano. Manifest bilježi
aliase izvan tih profila kao zasebno pozvane, a naredbe održavanja zabranjene su u profilima
skeniranja samo za čitanje.

Ovi profili obuhvaćaju samo statičko skeniranje. Ne potvrđuju testove proizvoda, pokrivenost,
pakiranje, vanjske provjere ni potpuno prihvaćanje izdanja kandidata. Prijem tijeka rada
upotrebljava povezani `config/quality/admission-policy.json` i
`scripts/quality/admission-verdict.mjs`. Profili promatrača izdanja ostaju odvojeni; zasebno
pregledajte njihove primjenjive provjere i potvrde. Potpune statičke naredbe promatrača
deklarirane su u `config/quality/release-green-static-profile.json`, uključujući `audit:deps`,
odabir mutacijskih testova i provjere prijevoda. Učitavač provjerava npm naredbe u odnosu na
package.json i modelirane deklaracije CI/Quality; odbacuje odstupanja umjesto da tokene ljuske
izvršava kao argumente. Obavezni izlaz skenera SKIP/INCOMPLETE ne može utvrditi PASS. Profil
bilježi svoja vanjska izuzeća i ne zamjenjuje hostanu pokrivenost, matrice testova, dokaze o
paketu ni dokaze o implementaciji. Inventar u nastavku referenca je, a ne dokaz da je neka
kontrolna točka stvarno pokrenuta.

Skripte se nalaze u `scripts/check/` (kontrole pravila) i `scripts/quality/` (mehanizam za
postupno pooštravanje). Izvor istine za CI nalazi se u `.github/workflows/ci.yml`.

### Brzi put zahtjeva za povlačenje izdanja (`quality.yml`)

`.github/workflows/quality.yml` nadopunjuje CI na PR-ovima prema main/release granama, pri slanju promjena na `main`,
dispečiranju i grupama za spajanje. PR-ovi koriste brze provjere filtrirane prema putanji. Trajno
onemogućena duplicirana izgradnja uklonjena je; stvarne provjere izgradnje/pakiranja/pokretanja ostaju u CI-ju.
Skup testova jedinica i vitest pokreću se samo u CI-ju (`Unit Tests (N/16)` i `Vitest`).

| Posao                                            | Opseg                                                                                                                                                                 | Blokira                 |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | PR-ovi dokumentacije/koda; reference API dokumentacije i docs-all                                                                                                     | Da                      |
| `Fast Quality Gates`                             | PR-ovi koda; statičke provjere koje ne pokreće nijedan posao u ci.yml, ograničenja za novi kod, ograničenje TS7, zaboravljeni testovi susjednih modula (informativno) | Da                      |
| `Impacted unit tests (TIA shadow)`               | PR-ovi koda; testovi jedinica na koje promjena utječe, kao dokaz za #8084 (izvan `Gate / Quality`)                                                                    | Ne                      |
| `Merge integrity (changelog + generated skills)` | PR-ovi koji nisu u skici; sinkronizacija changeloga i generiranih vještina                                                                                            | Da, uključujući forkove |

#### Izvještaj o zaboravljenim testovima susjednih modula

`npm run check:forgotten-sibling-tests` pokreće se kao informativni korak posla `Fast Quality Gates` i ponovno koristi
razrješivač importa koji stoji iza mape utjecaja testova.
Za svaki promijenjeni produkcijski modul izvještava o determinističkim lancima
`changed module/symbol -> static consumer -> candidate sibling test` kada kandidat
testa nedostaje u diffu zahtjeva za povlačenje. Sažetak u Markdownu i rezultat u JSON-u zadržavaju se kao
artefakt tijeka rada `forgotten-sibling-tests` radi kalibracije prije bilo kakvog uvođenja blokiranja.

Ponovni izvozi iz bačvi i dinamički importi služe samo kao dijagnostika razrješavanja; nikada ne stvaraju
nalaz koji blokira. Pregledane iznimke nalaze se u
`config/quality/forgotten-sibling-allowlist.json`. Svaki unos mora navesti potrošača i kandidata
testa, dati konkretno obrazloženje i poveznicu na GitHub problem ili zahtjev za povlačenje. Neispravno oblikovani unosi ne prolaze provjeru. Iznimke ne mogu potisnuti obrisani kandidat
testa ni diff koji dodaje `.skip`/`.todo`;
slabljenje tvrdnji i drugo prikrivanje ostaju u nadležnosti neovisno blokirajućeg
gataka `check:test-masking`.

### Posao: `lint`

Pokreće se za promjene koda u prihvaćenim PR-ovima prema `main` ili `release/**`. Blokira spajanje u slučaju neuspjeha.

| Skripta (`npm run ...`)           | Provjerava                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Blokira                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Verzija Node.js nalazi se unutar podržanog raspona                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                           |
| `check:cycles`                    | Cikličke uvoze kroz cijele `src/` + `open-sse/` (temeljeno na AST-u, razriješeni `paths` iz tsconfiga). Samostalno završava s kodom 1 kad god postoji bilo kakav ciklus (zatvoreno neuspješno od #15281) i navodi SCC-ove. `check:cycles:ratchet` (ono što CI pokreće) blokira kada broj premaši gornju granicu `metrics.cycles` u `quality-baseline.json` — trenutačno 14, `direction: down`, pa se može samo smanjivati (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da (ratchet)                                 |
| `check:boundary`                  | Povezanost `open-sse → src`: jedinstveni uvozi datoteka-u-datoteku iz mehanizma u aplikaciju (`scripts/quality/measure-boundary.mjs`; popis rubova predstavlja zaostatak sanacije za razdvajanje jezgre/modula v4). Samostalno generira savjetodavno izvješće (isto kao `quality:boundary`). `check:boundary:ratchet` (ono što CI pokreće, također u petlji ratcheta brzih provjera `quality.yml`) blokira kada broj premaši gornju granicu `metrics.boundaryOpenSseToSrc` u `quality-baseline.json` — početno postavljeno na izmjerenih 771, `direction: down`; `--update` ga samo smanjuje; relativno prema osnovi na zahtjevima za povlačenje (`--base-ref`, vidi u nastavku)                                                                                                                                                                                                                                                                                                                                              | Da (ratchet)                                 |
| `check:route-validation:t06`      | Zod sheme prisutne su na svim rutama (pravilo razine 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `check:any-budget:t11`            | Broj `@ts-expect-error // any` ne premašuje proračun (Tier 11 katraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Da                                           |
| `check:provider-consistency`      | Svaki pružatelj u `providers.ts` ima odgovarajući unos u `providerRegistry.ts` (i obrnuto, unutar popisa dopuštenih)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:model-lifecycle`           | Tri ručno održavane tablice usmjeravanja ostaju usklađene s prijavljenom snimkom životnog ciklusa (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ne dodjeljuje bodove nijednom povučenom identifikatoru koji `REGISTRY` može usmjeriti; svaki cilj u `BUILT_IN_ALIASES` prisutan je u `REGISTRY` i nije prisutan u snimci povučenih identifikatora; svaki povučeni identifikator koji je još uvijek u `REGISTRY` prosljeđuje se dalje ili je naveden u `allowedRetiredInCatalog`; te se nijedan izvor ili cilj u `DEFAULT_DEGRADATION_MAP` ne pojavljuje kao povučen u toj snimci. Ovo ne dokazuje da model trenutačno poslužuje aktivni uzvodni sustav. Izvanmrežno — uspoređuje se s datotekom `config/quality/model-lifecycle.json`, koja se ručno osvježava naredbom `npm run quality:refresh-model-lifecycle` (mreža; nije povezana s CI-jem). `allowedRetiredInCatalog` je mehanizam postupnog smanjivanja: unos dodajte samo uz poveznicu na zadatak za praćenje.                                                        | Da                                           |
| `check:fetch-targets`             | Svaki `fetch("/api/...")` u klijentskoj strani `src/` razrješava se na stvarni `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                           |
| `check:deps`                      | Sve ovisnosti koje se mogu instalirati naredbom `npm install` u svim datotekama `package.json` u repozitoriju nalaze se u `dependency-allowlist.json`; označavaju se novi paketi bez fiksirane verzije ili paketi slični legitimnim paketima                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `audit:deps`                      | npm audit svih pet neovisnih datoteka zaključavanja (korijenska, Electron, OpenCode dodaci v1/v2 i pružatelj). Upozorenja visoke i kritične razine blokiraju zahtjev za povlačenje koji mijenja datoteku `package.json` ili `package-lock.json` tih korijena, kao i svako pokretanje koje nije zahtjev za povlačenje (noćno izdanje Release-Green otvara osnovu s crvenim statusom); ostali zahtjevi za povlačenje dobivaju upozorenje. Pregledane iznimke s rokom isteka u `config/quality/dependency-audit-exceptions.json` (dijeljene s `check:vuln-ratchet`) mogu obuhvatiti navedena upozorenja koja nisu kritična i odnose se na paket koji se koristi samo za razvoj; pogledajte odjeljak „Iznimke za upozorenja o ovisnostima” u nastavku. Revizije koje nedostaju ili nisu uspjele smatraju se NEPOTPUNIMA i blokiraju postupak. Raspršene vrijednosti zaključavanja i izvješća po opsegu se zadržavaju.                                                                                                             | Da                                           |
| `check:lockfile`                  | Integritet datoteke `package-lock.json` — HTTPS registar, hashovi integriteta, bez nadjačavanja hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                           |
| `check:licenses`                  | Popis dopuštenih SPDX licenci za produkcijske ovisnosti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `check:tracked-artifacts`         | Nema artefakata izgradnje / simboličkih poveznica na predane `node_modules` (također se pokreće u husky pre-commitu; pre-push je namjerno lagan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                           |
| `check:ai-attribution`            | Nema AI/bot `Co-Authored-By` završne oznake ni podnožja o generiranju pomoću AI-ja u PR commitima, naslovu ili tijelu — Strogo pravilo #16 (u petlji fast-gates datoteke `quality.yml` za PR→`release/**` — čita sadržaj događaja, ne radi izvan PR-ova — i korak samo za PR-ove u provjeri lint datoteke `ci.yml` za PR→`main`; također i husky `commit-msg` kuka; ljudski suautori su dopušteni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:vitest-exclusions`         | Svako Vitest izuzimanje navodi problem za praćenje i pojavljuje se u `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                           |
| `check:file-size`                 | Izvorne datoteke (`.ts`/`.tsx` u `src/`, `open-sse/`, `electron/`, `bin/`) ostaju unutar `cap`, a testne datoteke (`*.test.ts(x)`) unutar `testCap`; datoteke zamrznute u `file-size-baseline.json` (`frozen` / `testFrozen`) ne smiju narasti iznad svoje zabilježene veličine                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                           |
| `check:error-helper`              | Odgovori na pogreške u izvršiteljima/obrađivačima koriste `buildErrorBody()` / `sanitizeErrorMessage()` (Strogo pravilo #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Da                                           |
| `check:migration-numbering`       | Nazivi migracijskih datoteka: stari niz `001`–`241` je zamrznut, a nove datoteke su `YYYYMMDDHHMMSS_<description>.sql`. U odnosu na osnovu PR-a odbija uklonjenu migraciju, preimenovanu migraciju bez unosa kompatibilnosti te migraciju izvan redoslijeda ili uređenu migraciju čija se konačna shema ne komutira. Također se pokreće u husky pre-commit hooku kada commit uključuje datoteku pod `src/lib/db/migrations/` (samo nazivi, duplikati i zamrznuti niz; usporedba s osnovom ostaje u CI-ju — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:public-creds`              | Nema doslovnih OAuth `client_id`/`client_secret` ni Firebase web-ključeva izvan `publicCreds.ts` (Strogo pravilo #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                           |
| `check:db-rules`                  | Nema neobrađenog SQL-a izvan modula `src/lib/db/`; nema uvoza barrel-modula iz `localDb.ts` (Stroga pravila #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                           |
| `check:known-symbols`             | Izvršitelji pružatelja, strategije usmjeravanja i prevoditelji registrirani u svojim tablicama za slanje odgovaraju datotekama na disku — nema napuštenih ni neregistriranih simbola                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                           |
| `check:route-guard-membership`    | Svaka ruta koja pokreće podređeni proces klasificirana je pomoću `isLocalOnlyPath()` (Stroga pravila #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                           |
| `check:test-discovery`            | Svaka datoteka `*.test.ts` / `*.spec.ts` u repozitoriju prikuplja se putem barem jednog pokretača testova (ratchet: popis usamljenih datoteka u `test-discovery-baseline.json` može se samo smanjivati)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `check:test-tla-order`            | Nijedna datoteka `node:test` unutar `tests/unit` ne registrira test, doseže `await` na najvišoj razini, a zatim registrira dodatne testove (#18045; ratchet: `test-tla-order-allowlist.json` može se samo smanjivati)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                           |
| `check:agent-skills-sync`         | Generirani artefakti agent-skills podudaraju se s izvornim katalogom (bez odstupanja). Način rada izdanja provjerava svaku vještinu; PR značajke (način rada `pr`) provjerava samo vještine čiji generirani tekst mijenja — pogledajte [Generirane datoteke i izvedene osnovne vrijednosti](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Logotipi/imovina pružatelja imaju zabilježen unos o podrijetlu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `lint:json`                       | JSON konfiguracijske datoteke mogu se parsirati i zadovoljavaju pravila lintiranja repozitorija                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `typecheck:core`                  | Kompilacija TypeScripta bez pogrešaka (upozorenja su samo informativna)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                           |
| `typecheck:noimplicit:core`       | Strogi `noImplicitAny` — usmjereno prema budućnosti; mnogim postojećim pozivnim mjestima još uvijek trebaju anotacije                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **Savjetodavno** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ograničen na `src/app/(dashboard)/**` (#7033) — odabrani popis od 27 datoteka za `typecheck:core` ne uključuje nijedan dashboard TSX, a `next build` također nikad ne provjerava tipove (`next.config.mjs` postavlja `ignoreBuildErrors: true`), pa su regresije s izoliranim identifikatorima tamo (#6625/#6909) bile nevidljive CI-ju. Uspoređuje razlike s nepromjenjivom osnovom broja po datoteci/TS-kodu (`config/quality/dashboard-typecheck-baseline.json`, isti obrazac zastarjele provedbe kao `check:known-symbols`) — samo NOVA upozorenja iznad osnovnog broja ruše provjeru; smanjite osnovu pomoću `--update` kada se postojeća pogreška ispravi.                                                                                                                                                                                                                                                                                                                                                        | Da                                           |
| `check:build-typecheck`           | Provjera tipova proizvodne aplikacije u cijelosti nad `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), koju ne pokrivaju površina od 27 datoteka dopuštenog popisa `typecheck:core` ni provjera dashboarda. Uspoređuje razlike s `config/quality/build-typecheck-baseline.json`; nova ili povećana količina po paru (datoteka, kod) ruši provjeru, a manja količina traži od vas smanjenje osnove. `--update` odbija raditi dok pokretanje sadrži novi ili povećani par, osim ako se ne proslijedi `--force-regressions`, i odbija novoutihnutu datoteku osim ako se ne proslijedi `--force-nocheck`, pa su proširivanje osnove radi dobivanja uspješnog rezultata i dodjela trajne šutnje dva odvojena namjerna postupka. Samostalni `--force` se odbija. Također pretražuje opseg izgradnje za `@ts-nocheck` prema `config/quality/ts-nocheck-baseline.json`, jer datoteka koja ga upotrebljava uopće ne prijavljuje dijagnostiku i inače bi bila nevidljiva svim provjerama. | Da                                           |

#### Dva programa za provjeru tipova daju različite odgovore

`typecheck:core` i `check:build-typecheck` kompajliraju različite programe s različitim
opcijama, a ista datoteka u jednom može biti bez pogrešaka, dok je u drugom puna
pogrešaka.

`tsconfig.build.json` postavlja `"strict": false`, pa je `noImplicitAny` isključen. Konfiguracija jezgre kompajlira odabrani popis od 27 datoteka sa strožim opcijama i prati graf uvoza svakog unosa, pa se tamo provjeravaju i datoteke koje se nikad ne pojavljuju u programu izgradnje.

Posljedica je važna pri procjeni je li datoteka tipizirana: **nula dijagnostika
pod `check:build-typecheck` ne znači nula pogrešaka**. Uklanjanjem `@ts-nocheck` iz 26
datoteka pokazalo se da ih je 23 čisto u programu izgradnje; njih šesnaest
prijavilo je oko 120 pogrešaka implicitnog tipa any u strožem programu. Provjerite
oboje prije nego što datoteku proglasite čistom.

### Posao: `quality-gate`

Pokreće se nakon `lint` (čita ESLint izvješće posla lint), paralelno s dijelovima jediničnih testova i
`test-coverage`: ne čeka završetak pokrivenosti. Blokira spajanje ako ne uspije.

| Skripta                      | Provjerava                                                                                                                                                                                    | Blokira                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `quality:collect`            | Emitira `quality-metrics.json` (broj upozorenja/pogrešaka ESLinta iz izvješća lint-posla, pokrivenost OpenAPI-ja i i18n korisničkog sučelja; u ovom poslu nema izvješća o pokrivenosti)       | Da (uzvodno od ratcheta) |
| `quality:ratchet`            | Nijedna metrika u `quality-baseline.json`, osim `coverage.*`, nije regresirala (`--allow-missing --except coverage.`; broj ESLint upozorenja ≤ osnovne vrijednosti)                           | Da                       |
| `check:duplication`          | Dupliciranje koda (jscpd@4) ne prelazi osnovnu vrijednost u `quality-baseline.json`                                                                                                           | Da                       |
| `check:complexity`           | Ciklomatska složenost na razini datoteke ne prelazi ograničenje (jezgreni ESLint `complexity` + `max-lines-per-function`)                                                                     | Da                       |
| `check:cognitive-complexity` | Ratchet kognitivne složenosti (`eslint-plugin-sonarjs`) — zasebna ESLint provjera; CI obje provjere izvršava objedinjene kao jedan korak `check:complexity-ratchets`                          | Da                       |
| `check:dead-code`            | Ratchet neiskorištenih izvoza/datoteka (knip) ne regresira u odnosu na osnovnu vrijednost                                                                                                     | Da                       |
| `check:compression-budget`   | Budžet referentne vrijednosti kompresije — minimalne uštede tokena po mehanizmu ne smiju regresirati                                                                                          | Da                       |
| `check:type-coverage`        | Ratchet postotka tipiziranog koda (`type-coverage`) ne regresira; uglavnom obuhvaća `typecheck:noimplicit:core`                                                                               | Da                       |
| `check:codeql-ratchet`       | Broj otvorenih upozorenja CodeQL-a ne regresira (čita putem `gh api`; bez tokena se preskače bez greške) — učestalost osvježavanja i ručno pokretanje: pogledajte „CodeQL ratchet” u nastavku | Da                       |
| `check:type-scale-ratchet`   | Ljestvica tipova Kit-a: veličine manje od 12 px i `font-bold` u `src/` samo se smanjuju (`typeScaleSubFloorSizes`, `typeScaleFontBold`); također u pre-commit hooku                           | Da                       |

#### Ratchet pokrivenosti izvršava se u `test-coverage`

Metrike `coverage.*` iz `quality-baseline.json` ne procjenjuju se u `quality-gate`. Posao
`test-coverage` („Pokrivenost”) procjenjuje ih samostalno, odmah nakon koraka koji izrađuje objedinjeno
izvješće (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` zadržava metrike čiji naziv počinje prefiksom, a `--except <prefix>`
  zadržava svaku drugu metriku (`scripts/quality/lib/metric-filter.mjs`). Uz `--only coverage.`
  kolektor čita sažetak pokrivenosti i ništa drugo: nema prolaska kroz ESLint niti lint artefakta, pa `test-coverage` ne ovisi o `lint`.
- Pokretanje u `test-coverage` strogo je: nema `--allow-missing`, pa metrika `coverage.*` iz
  osnovne vrijednosti koju izvješće ne sadrži uzrokuje neuspjeh posla. Filtar koji ne odabere nijednu osnovnu metriku (pogreška u prefiksu) završava s kodom 2 umjesto da prođe s nula metrika.
- Svaka metrika osnovne vrijednosti procjenjuje se točno u jednom od ta dva posla;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` čita osnovnu vrijednost i `ci.yml` te
  ne uspijeva kada se dva isječka preklapaju ili izostave neku metriku.

Zašto je podjela uvedena: `quality-gate` ranije je čekao samo `test-coverage` kako bi pročitao sažetak
pokrivenosti, čime je cijeli posao dospio na kraj kritičnog puta CI-ja, a njegov `--allow-missing`
pretvarao je nedostajuće izvješće o pokrivenosti u preskočeni ratchet pokrivenosti. Deterministički ratcheti
sada se izvršavaju bez obzira na to što se događa s jedinicama testova ili poslom pokrivenosti. Regresija
pokrivenosti uzrokuje neuspjeh posla `test-coverage` (provjera „Pokrivenost”), a više ne „Quality Ratchet”.

#### Pokrivenost jedinica: objedinjena po isječku

Svaki isječak `test-unit` objedinjuje vlastitu neobrađenu V8 pokrivenost, a `test-coverage` objedinjuje 16
rezultata u izvješće koje donosi odluku. Pri svakom događaju (zahtjev za povlačenje, push, kandidat
omni-queuea, `merge_group`, otprema):

- svaki isječak pokreće paket testova s neobrađenom V8 pokrivenošću, zatvara ga (`prepare-v8-coverage.mjs pack`),
  objedinjuje zatvoreni artefakt u jedan djelomični skup (`prepare-v8-coverage.mjs merge-shard`,
  uz prijem, provjeru i objedinjavanje koje koristi `prepare`) te ga otprema kao
  `coverage-partial-<attempt>-<shard>`. Djelomični skup sadrži zatvoreni neobrađeni manifest iz kojeg je objedinjen
  (`pack-manifest.json`, bajt po bajt). Uspješni isječak ne otprema ništa drugo; neuspješni isječak
  i dalje otprema svoje neobrađene datoteke kao `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` odabire proizvođača svakog isječka pomoću `select-v8-coverage.mjs <receipt> 16
partial` (najnoviji pokušaj isječka, uspješan, s dovršenim koracima pakiranja, objedinjavanja i otpreme:
  pravilo prema kojem su slijedili neobrađeni artefakti, pod vlastitom politikom potvrde
  `v8-shard-partial-provenance-v1`), preuzima tih 16 djelomičnih skupova prema ID-u artefakta, objedinjuje ih
  (`prepare-v8-coverage.mjs combine`) i izrađuje izvješće c8 s pragovima i prethodno navedenim ratchetom pokrivenosti.

Prekida uz odbijanje. `combine` zaustavlja posao prije pokretanja c8 ako parcijalni artefakt nedostaje, pripada drugom pokušaju, izvođenju ili kandidatu, ako je izmijenjen (njegov pakirani ili sirovi hash), ako je sirovi artefakt pod imenom parcijalnog artefakta, ako nije onaj koji je odabrala potvrda, ako je spojen pod drugim korijenom odjave nego ostali ili ako navodi sirove ulaze, bajtove ili izvore kandidata koji se razlikuju od zapečaćenog manifesta koji nosi. `prepare` i `merge-shard` odbijaju parcijalni artefakt pod imenom sirovog artefakta, a svaki očekivani shard mora donijeti instrumentiranu pokrivenost. Provjera zapečaćenog manifesta deklarativna je: dokazuje da se parcijalni artefakt i manifest koji on nosi podudaraju, a ne da je parcijalni artefakt sastavljen iz tih sirovih datoteka, pa krivotvoreni parcijalni artefakt koji je ponovno zapečaćen odgovarajućim manifestom prolazi, kao što je i krivotvoreni sirovi artefakt ranije prolazio. `tests/unit/build/v8-shard-partials.test.mjs` i
`tests/unit/build/v8-partial-selection.test.mjs` fiksiraju odbijanja;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fiksira tijek rada i izvršava njegove korake od početka do kraja.

Izmjereno na stvarnim izvođenjima (46251359087 i 46277472990): parcijalni artefakt zauzima 25–29 MB, dok je sirovi artefakt sharda zauzimao 2,6–2,8 GB. Shard traje 40–70 s dulje: `merge-shard` traje 55–90 s, a prijenos sirovih podataka koji zamjenjuje trajao je 15–26 s. Najsporiji izmjereni shard, s uključenim spajanjem, trajao je 27,8 minuta, oko 7 minuta manje od ograničenja od 35 minuta za `test-unit` (pri svakom događaju). Korak spajanja ima dva ograničenja, pa zaglavljeno spajanje ne uspijeva u koraku, a shard i dalje zadržava svoje sirove datoteke: naredba se izvršava pod `timeout --kill-after=30s 300` unutar ljuske posla, a ograničenje koraka od 6 minuta, `timeout-minutes`, ostaje zaštita agenta izvođenja. Samo ograničenje agenta nije se aktiviralo kada je shard 3 kandidata b156 zapeo (posao 142010779551, otkazan 30 minuta kasnije zbog ograničenja posla). Njegova memorija iznosi 2048 MB po V8 izolatu: glavna dretva i do 4 dretve za provjeru ostaju unutar 16 GB izvođača, dok je 8192 MB po dretvi dopuštalo ukupno 40 GB. Vrijeme se vraća u `test-coverage`: više ne preuzima sirove artefakte (126–259 s; 211 MB parcijalnih artefakata umjesto 21,8 GB), više najprije ne oslobađa prostor na disku izvođača (52–147 s; hostani izvođač imao je 87 GB slobodnog prostora prije izvođenja tog koraka) i više ne izvršava spajanje sirovih podataka, zbog kojega su spajanje, izvješće i provjera zajedno trajali 711–764 s; `combine` je trajao 26–29 s.

**Jedna promjena u brojkama.** Spajanje po shardovima podudara se s potpunim spajanjem svih sirovih ulaza u broju izvršavanja na svakom pomaku svake funkcije (na tom je izvođenju uspoređeno 87.079 funkcija, nijedna s drukčijim brojem), kao i za naredbe, retke i funkcije, koji su bili identični. Ne podudara se u načinu ugnježđivanja susjednih raspona: biblioteka za spajanje u svakom koraku spaja susjedne raspone jednakog broja, pa ugnježđivanje ovisi o redoslijedu kojim se uzorci susreću, a c8 broji jednu granu po rasponu. Na tom je izvođenju spajanje po shardovima prebrojilo 1.360 više pokrivenih grana i ukupno 1.359 više grana: 84,86% postalo je 84,93% (+0,07 boda). To je jednokratni pomak metode, a ne šum: promjena redoslijeda istih ulaza potpunog spajanja pomaknula je broj grana za najviše 5 od 10.838 na uzorku od 159 sirovih datoteka. Pokrivenosni prag ne pomiče se zbog toga: `coverage.branches` (osnovna vrijednost 65,08, smjer prema gore) ne uspijeva samo pri padu, a `--require-tighten` je savjetodavan dok je `_policy.requireTighten` `false` (faza brzine). Osnovnu vrijednost ponovno mjeri izdanje, a ne ova promjena.

**Kako je odlučeno o prebacivanju.** Do prebacivanja se spajanje po shardovima izvršavalo u sjeni na zahtjevima za povlačenje, usporedno s potpunim spajanjem, a `scripts/ci/compare-v8-coverage-shadow.mjs` uspoređivao je ta dva rezultata (artefakt `coverage-shadow-compare`, čuva se 14 dana). Njegov uvjet `acceptable` također je zahtijevao da ukupni brojevi grana ostanu unutar izmjerenog šuma redoslijeda (0,05% referentne vrijednosti), što razlika u ugnježđivanju iznad po konstrukciji premašuje, pa je kriterij prebacivanja `equivalent`: isti ulazi, skripte, funkcije i izvorne mape, isti broj na svakom pomaku te identične naredbe, retci i funkcije. Potpuno spajanje (`prepare`, koje `select-v8-coverage.mjs` i dalje poslužuje kada vrsta nije navedena) i usporedba ostaju dostupni za lokalnu upotrebu: spojite iste zapečaćene sirove artefakte na oba načina i usporedite ih.

**Poznato ograničenje.** Parcijalni artefakt ne nosi dokaze o transformaciji, pa `combine` ne može preslikati raspored izvornog koda jednog sharda na drugi: unaprijed odbija parcijalne artefakte spojene pod različitim korijenima odjave (`partial-checkout-roots-differ`). Hostani izvođači odjavljuju kod pod jednom putanjom, pa se shardovi tamo nikad ne razlikuju. Varijabla repozitorija koja testne shardove zahtjeva za povlačenje šalje na samostalno hostane utore (isključena od 2026-10-28.) pokreće ih pod različitim putanjama: kada je uključena, posao Coverage svakog takvog zahtjeva za povlačenje ne uspijeva zbog tog odbijanja sve dok parcijalni artefakti ne budu nosili te dokaze (`docs/ops/RUNNER_BOX.md`).

Poznat je jedan slučaj koji mijenja brojeve izvršavanja: uzorak na razini funkcije (bez pojedinosti o blokovima) koji nosi broj. V8 prijavljuje funkcije bez pojedinosti o blokovima samo kada se nikad nisu izvršile, a u 171 tisući stvarnih uzoraka funkcija nije se pojavio nijedan s brojem; inkrementalno spajanje zadržalo bi broj prvih dvaju takvih uzoraka, pa bi rezultat ovisio o tome koji se uzorci prvi susretnu.

### Posao: `quality-extended`

Miješani posao, bez `continue-on-error` na razini posla: korak koji prosljeđuje `--ratchet` ruši posao pri izmjerenoj regresiji u odnosu na `quality-baseline.json`. Samo su `check:circular-deps` i korak instalacije skenera savjetodavni (`continue-on-error: true` na razini koraka). Vanjski se skeneri instaliraju putem `gh release download`; `check:secrets` sam se preskače (izlaz 0) kada gitleaks nije prisutan, dok `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` prekidaju uz odbijanje kada njihovo mjerenje nedostaje.

| Skripta                  | Provjerava                                                                                                                                                                                                                                                 | Blokiranje                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `check:circular-deps`    | Nema kružnih ovisnosti (dpdm)                                                                                                                                                                                                                              | **Savjetodavno**                                     |
| `check:bundle-size`      | Veličina paketa ne premašuje ograničenje; nemjerljiva veličina također uzrokuje neuspjeh                                                                                                                                                                   | **Blokiranje uz --ratchet**                          |
| `check:secrets`          | Skeniranje tajni (gitleaks) — preskače se ako binarna datoteka nije prisutna                                                                                                                                                                               | **Blokiranje uz --ratchet**                          |
| `check:vuln-ratchet`     | Ranjivosti ovisnosti (osv-scanner) ne pogoršavaju se — `--ratchet` uzrokuje neuspjeh sa statusom INCOMPLETE (izlaz 2) ako mjerenje nije provedeno                                                                                                          | **Blokiranje uz --ratchet**                          |
| `check:workflows`        | Lintanje tijekova rada (actionlint + zizmor); nedostajući/neispravni skeneri, nevažeća izvješća ili nedostajuća početna vrijednost ratcheta uzrokuju neuspjeh sa statusom INCOMPLETE. Valjani nalazi slijede odabranu strogu/savjetodavnu/ratchet politiku | Obavezno izvršavanje; zizmor ratchet blokira u CI-ju |
| `check:openapi-breaking` | Javni API ugovor u odnosu na zaključane commitove događaja (merge-base PR-a, prethodni push, baza merge-grupe; kod zakazanog/ručnog checkouta prvi roditelj); obavezno mjerenje neuspješno završava                                                        | **Blokiranje uz --ratchet**                          |

### Posao: `docs-sync-strict`

Pokreće se za promjene dokumentacije ili koda u prihvaćenim PR-ovima prema `main` ili `release/**`. Neuspjeh blokira spajanje.  
Posao `docs-gates` u `quality.yml` također pokreće `check:docs-all` za te promjene.

| Skripta                        | Provjerava                                                                                                                                                                                     | Blokiranje                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Metaprovjera koja uzastopno pokreće 6 podprovjera u nastavku                                                                                                                                   | Da                            |
| ↳ `check:docs-sync`            | Usklađenost verzija CHANGELOG-a i OpenAPI-ja, stroge zrcalne datoteke `llm.txt` kada PR uređuje korijen te potpune provjere zrcalnih datoteka u načinu izdanja                                 | Da                            |
| ↳ `check:docs-counts`          | Brojevi u proznom tekstu (broj pružatelja, broj migracija itd.). Dva načina: `pr` na funkcionalnim PR-ovima, `release` drugdje — pogledajte „Izvedene vrijednosti” u nastavku                  | Da                            |
| ↳ `check:env-doc-sync`         | Svaka varijabla okruženja u `.env.example` dokumentirana je u tablici dokumentacije i obrnuto                                                                                                  | Da                            |
| ↳ `check:deprecated-versions`  | Označava verzije izričito pripisane alatu OmniRoute (3.6.x i starije). Zanemaruje datume.                                                                                                      | Samo uz `--strict`            |
| ↳ `check:doc-links`            | Interne Markdown poveznice u dokumentaciji vode do stvarnih datoteka (oblik ` [text]`/`(path)` )                                                                                               | Da                            |
| ↳ `check:fabricated-docs`      | Rute, varijable okruženja, CLI naredbe, nazivi hookova i putanje datoteka navedeni u dokumentaciji postoje u bazi koda. Stroga provjera putem `--strict`; bez zastavice neuspjeh je nezavisan. | Da (putem `--strict` u CI-ju) |
| `check:cli-i18n`               | Ključevi CLI-ja `t()` postoje u `bin/cli/locales/en.json` (oba načina); usklađenost pt-BR / zh-CN / zh-TW s `en.json` samo u načinu izdanja                                                    | Da                            |
| `check:openapi-coverage`       | OpenAPI specifikacija obuhvaća barem prag stvarnih ruta definiran ratchetom                                                                                                                    | Da                            |
| `check:openapi-security-tiers` | Oznake sigurnosnih razina u `openapi.yaml` usklađene su s klasifikacijama u `routeGuard.ts`                                                                                                    | **Savjetodavno**              |
| `check:openapi-routes`         | Svaka putanja u `openapi.yaml` razrješava se u stvarni `route.ts` (zaštita od halucinacija)                                                                                                    | Da                            |
| `check:docs-symbols`           | Svaka referenca `/api/...` u `docs/**/*.md` razrješava se u stvarni `route.ts` (zaštita od halucinacija)                                                                                       | Da                            |
| `i18n translation drift`       | Zrcalne datoteke u `docs/i18n/**` u odnosu na `.i18n-state.json` — savjetodavno na PR-ovima (zrcalne datoteke osvježavaju se valom prevođenja), strogo pri pushu i noću                        | **Savjetodavno** na PR-ovima  |

#### Zrcalne datoteke prijevoda izvedene su datoteke (način PR-a u odnosu na način izdanja)

Prijevodni val (`docs/i18n-*` / `chore/i18n-*`, uključujući zakazani
`i18n-mirror-refresh.yml`) i osvježavanje izdanja ponovno zapisuju prevedene zrcalne kopije i `.i18n-state.json`.
PR-ovi značajki koji mijenjaju korijenski `llm.txt` također predaju njegove mehaničke kopije. Ulazi za zrcalne kopije
način rada određuju putem `scripts/check/lib/gateMode.mjs` ovim redoslijedom: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, zatim događaj Actionsa. Lokalna pokretanja zadano koriste `release`.

- `check:docs-sync` pokreće svaku provjeru u načinu rada release. Način PR provjerava verzije u package.json/OpenAPI-ju,
  naslove korijenskog CHANGELOG-a i zamijenjenu dokumentaciju. Grana zaglavlja deklarirana kao prevoditeljska grana u `config/quality/derived-paths/*.json` pokreće obje provjere zrcalnih kopija u strogom načinu. PR koji uređuje
  `llm.txt` ili njegove kopije pokreće strogu provjeru `llm.txt`, a PR koji uređuje prevedene zrcalne kopije CHANGELOG-a pokreće strogu provjeru CHANGELOG-a. Oba posla dokumentacije koriste prvog roditelja Actionsovog PR merge commita kao osnovu razlike. Kada PR mijenja korijenski `llm.txt`, pokrenite
  `node scripts/i18n/sync-llm-mirrors.mjs` i predajte njegov izlaz zajedno s promjenom korijenske datoteke. Za ostale
  PR-ove provjera konzistentnosti tolerira naslijeđeno odstupanje `llm.txt` kada svako zrcalo postoji,
  zadržava svoj razdjelnik `---` i sadrži ili tijelo korijenske datoteke ili tijelo koje dijeli većina zrcalnih kopija.
- `check:pr-derived-paths` dopušta ove mehaničke kopije uz promjenu korijenskog `llm.txt` kada se predane kopije podudaraju s izlazom kopiratelja iz osnovnih verzija, uključujući njihova zaglavlja lokalizacije. Ostali prijevodi slijede postojeća pravila izvedenih obitelji.
- Pre-commit kuka pokreće `check-docs-sync.mjs --mode=pr` jer obično lokalno pokretanje zadano koristi
  način rada release, u kojem bi zastarjelo zrcalo naslijeđeno iz osnove blokiralo svaki sljedeći commit
  sve dok se ne pokrene prijevodni val. Isto pravilo vrijedi za svaki ulaz svjestan načina rada koji pokreće Husky
  kuka, pri čemu kuka prosljeđuje `--mode=pr`, a pokretanja u načinu release daju strogu procjenu.
- Jedinični testovi sadržaja zrcalnih kopija (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — način rada release provjerava svaku lokalizaciju. Način rada PR provjerava samo zrcalne kopije koje su
  aktualne u odnosu na engleski izvor prema `.i18n-state.json` (hash cijele datoteke ili zabilježeni
  hash odjeljka koji test usidruje) te preskače zastarjele uz navođenje razloga. Provjere podrijetla `target_hash` pokreću se za svaku lokalizaciju u oba načina. Aktualnost je po odjeljku `## `,
  jedinični `run-translation.mjs` izračunava hash; dugačak odjeljak (popis ulaza ovog dokumenta zauzima
  otprilike polovicu dokumenta) znači da svaka izmjena u njemu ta zrcala čini zastarjelima, a njihove se tvrdnje u načinu PR preskaču do sljedećeg vala. Sidro koje engleski izvor više ne sadrži vraća se na usporedbu cijele datoteke.
- `i18n translation drift` — informativan na PR-ovima, strog pri slanju, noću i pri izdavanju nove verzije, tako da zastarjelo zrcalo ne može završiti u izdanju.

`scripts/i18n/sync-llm-mirrors.mjs` (također izvezen kao `syncLlmMirrors()`, s opcijom `--dry-run`)
ponovno zapisuje zrcalne kopije `llm.txt` u PR-u koji mijenja njihov izvor. Osvježavanje izdanja, prijevodni val i zakazani `i18n-mirror-refresh.yml` također ga pokreću. Zakazano osvježavanje otkriva naslijeđeno odstupanje probnim pokretanjem i sinkronizira kopije prije `check:docs-all`.

Dvanaest README SVG-ova u `docs/diagrams/` generira se automatski (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ponovno ih generira sve). Svaki ima jedinični test usporedbe bajtova
(`tests/unit/docs/readme-*-svg.test.ts`, posao `test-unit`) koji pada kada je predana datoteka
zastarjela u načinu rada release; u PR-u `check:generated-artifacts` procjenjuje SVG koji PR uređuje, a odstupanje osnove prepušta se osvježavanju izdanja (pogledajte [Generirane datoteke i izvedene osnove zapisane pri izdanju](#generated-files-and-derived-baselines-written-at-release)) — a `check:docs-counts` čita kanonske brojeve iz njihovih čvorova `<text>` — zbog čega korak pretvaranja u obrise zadržava svaki iscrtani niz u datoteci kao nevidljivi `<text>`. Provjera kanonskih brojeva SVG-a čita datoteke navedene u
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, kao i `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`;
tvrdnje free-forever, catalog-entry, recurring-pool i scoring-factors također čitaju
`promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Brojevi koje ti
generatori iscrtavaju (ukupan broj pružatelja, MCP alata, strategija usmjeravanja, pružatelja s trajno besplatnom ponudom …) dolaze iz snimke činjenica `docs/reference/derived-facts.json` putem `scripts/docs/readmeFacts.mjs`,
a ne iz literala, pa ponovno generiranje dijagrama na bilo kojoj grani reproducira predanu datoteku.
`free-tier-budget.svg` iscrtava svoje retke iz iste snimke (`code.freeTierBudget`, sažetak kataloga koji bilježi ispitivanje činjenica), pa promjena `FREE_MODEL_BUDGETS` dospijeva na karticu pri sljedećem osvježavanju umjesto da CI postane crven.

### Izvedene vrijednosti: načini rada ulaza `pr` i `release`

PR značajke nikada ne zapisuje vrijednost koja ovisi o stanju svoje osnove: brojeve pružatelja,
migracija, MCP alata i strategija, brojeve u README SVG-ovima ni snimku činjenica. Jedan korak ponovno izračunava sve
njih, `npm run release:refresh-derived`, a pokreću ga izdanje i noćni PR za osvježavanje izvedenih podataka. Stoga je **između izdanja osnova namjerno iza aktivnog koda**, a ulaz ili test koji uspoređuje stablo s aktivnim kodom bio bi crven na svakom PR-u nakon što je susjedni PR dodao pružatelja. Ulazi koji procjenjuju izvedene vrijednosti stoga se pokreću u jednom od dva načina rada,
koje određuje `scripts/check/lib/gateMode.mjs` (pobjeđuje prvo podudaranje):

1. `--mode=pr|release` u naredbenom retku;
2. varijabla okruženja `OMNIROUTE_GATE_MODE` (`pr` ili `release`);
3. automatski, iz događaja GitHub Actions: `pull_request` čiji `head` nije `release/v*`,
   `merge_group` ili slanje promjena na `omni-queue/**` → `pr`; sve ostalo (push, schedule,
   dispatch, PR izdanja `release/v* → main`, bilo koje lokalno pokretanje) → `release`.

Što `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) označava kao neuspjeh u svakom načinu:

| Način     | Ne prolazi                                                                                                                                                                                                                                                                                                                                                                                                                                          | Zahtijeva aktualne činjenice |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `release` | Svaka provjera, uz strogu jednakost s činjenicama prikupljenima iz stabla (ponašanje koje je provjera uvijek imala): zastarjeli broj, verzija, donja granica pokrivenosti ili broj u SVG-u predstavlja STROGO odstupanje                                                                                                                                                                                                                            | Da                           |
| `pr`      | Samo ono što je promjena učinila, uspoređeno s bazom PR-a pomoću istih ekstraktora tvrdnji: (1) upravljana vrijednost koja nije postojala u bazi za tu provjeru i datoteku („PR je uredio upravljani broj — vratite redak na tekst iz baze“); (2) obavezna tvrdnja koju je baza sadržavala, a čelo je izgubilo. Invarijante sadržaja koje ne trebaju činjenice pokreću se kao u načinu izdanja; provjere ograničene na izdanje navode se i preskaču | Ne                           |

Datoteke s uputama za agente ne sadrže nijedan izvedeni broj: `AGENTS.md`, `llm.txt` (i njegove
kopije `docs/i18n/*/llm.txt`), bs-ov izvod `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` i svaki `skills/*/SKILL.md`
upućuju na izvor (na primjer `ROUTING_STRATEGY_VALUES` u `src/shared/constants/routingStrategies.ts`)
i umjesto toga na `npm run facts`. Invarijanta „Nema izvedenih brojeva (datoteka s uputama za agenta …)“
označava broj u tim datotekama kao neispravan (pružatelji, migracije, MCP alati i opsezi,
strategije usmjeravanja, čimbenici bodovanja, paketi načina rada) u oba načina, pa osvježavanje izdanja
nikada ne mora prepisivati datoteku s uputama.

U načinu `pr` grane autora mogu uređivati upravljane vrijednosti: `chore/derived-*` (noćno osvježavanje
PR-a), `release/v*` te valovi prevođenja `docs/i18n-*` i `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Skupne stavke reda (`merge_group`, Mergifyjevi nacrti,
`omni-queue/**`) ne provjeravaju se ponovno: one zbrajaju PR-ove koje je provjera već procijenila
pojedinačno.

Izlazni kodovi: `0` čisto · `1` STROGO odstupanje (ili blago odstupanje s opcijom `--strict`) ili
kršenje upravljane vrijednosti · `2` infrastruktura — činjenice koda nije bilo moguće prikupiti
sonda tsx nije uspjela ili je isteklo njezino vrijeme; vremensko ograničenje je
`OMNIROUTE_FACTS_TIMEOUT_MS`, zadano 600000 ms) ili se u CI-ju nije mogla razriješiti baza razlike
PR-a. Izlaz 2 nikada ne predstavlja odstupanje dokumentacije: ponovno pokrenite posao ili popravite
okruženje.

Gdje se svaki način pokreće:

| Gdje                                                                                                         | Način                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR značajke — posao `ci.yml` `docs-sync-strict`, korak "Docs accuracy" u `quality.yml`                       | `pr` (automatski); posao prosljeđuje bazu kao `BASE_SHA` i dohvaća je s `fetch-depth: 2`                                                                                                                               |
| `merge_group`, kandidati `omni-queue/**`, potpuni popis provjera merge vlaka                                 | `pr`                                                                                                                                                                                                                   |
| Release PR (`release/v* → main`), push događaji, zakazana i ručna pokretanja                                 | `release`                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                 | Stavke HARD pokreću se s `OMNIROUTE_GATE_MODE=pr` ("je li baza uzrokovala kvar?"); stavka DRIFT `derived-refresh` pokreće `npm run release:refresh-derived -- --check` (strogi prikaz, nikad ne otvara bazu s greškom) |
| Release (`/generate-release`, faze 0a i 1; povezivanje vještine zasebna je promjena koju je odobrio vlasnik) | `npm run release:refresh-derived` zapisuje izvedene datoteke; vlastite provjere release PR-a zatim se pokreću u načinu `release`                                                                                       |
| `nightly-derived-refresh.yml` (svakodnevno, najviši `release/vX.Y.Z`, preskače se tijekom release-freeze)    | `npm run release:refresh-derived -- --profile=nightly`; ako postoji razlika, održava OTVORENIM JEDAN PR iz `chore/derived-refresh`; nikad ga ne spaja                                                                  |

Naredbe koje stoje iza toga:

- `npm run facts` ispisuje svaki izvedeni broj kao JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ispisuje jednu vrijednost, a `--snapshot` čita predanu snimku umjesto
  aktivnog stabla. Izlaz 2 kada se činjenice ne mogu prikupiti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ponovno izračunava izvedene
  datoteke u jednom prolazu, ovim redoslijedom (ID-ovi koraka za `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snimka), `docker-pulls`, `numbers`
  (plan prepisivanja iz provjere brojeva primijenjen na dokumentaciju, a zatim prenesen u njezine
  zrcalne kopije u `docs/i18n/`), `readme-diagrams`, `skills` (generirani `SKILL.md`), `e2e-timings` (preskače se dok stablo
  ne isporuči `syncE2eTimings`), `ui-keys` (uklanja ključeve koje je `en.json` izbacio i s
  `--rewritten-since=<ref>` — zadano `origin/main` — ponovno stavlja u red engleske vrijednosti
  prepisane od posljednjeg izdanja; vrijednosti se prevode u istom pokretanju pomoću pozadinskog sustava
  konfiguriranog u okruženju ili u `.env` (`OMNIROUTE_TRANSLATION_*`, čitaju se samo ti ključevi) ili
  pomoću Googleova mehanizma. Bez pozadinskog sustava nikad ne zapisuje oznake `__MISSING__`: release profil
  ne prolazi, nightly preskače ključeve, a `--allow-untranslated` ih namjerno zapisuje), `llm-mirrors` i `verify-generated` (nakon zapisivanja, `check:generated-artifacts`
  i `check:agent-skills-sync` u načinu release moraju proći; preskaču se u `--check` i kada ih
  `--only` izostavi; neuspjeh je izlaz 2). Korak
  `changelog` uključuje se neobavezno (`--with-changelog`, samo release profil). `--profile=nightly`
  nikad ne mijenja tvrdnju o verziji. S `-- --check` ne zapisuje ništa i izlazi s 1 kada bi se
  neka datoteka promijenila ili kada upravljanom vrijednošću treba ručno uređivanje (navodeći oboje);
  izlaz 2 označava infrastrukturni neuspjeh. `--json` ispisuje rezultat kao JSON. Korak `docker-pulls`
  zbraja broj povlačenja za `diegosouzapw/omniroute` i `cheaperinference/omniroute` na Docker Hubu i zapisuje
  formatiranu značku u `docs/badges/docker-pulls.json`. Korak se preskače u `--check`, a
  osvježavanje se nastavlja s postojećom datotekom značke ako Docker Hub zahtjev ne uspije.
- `docs/reference/derived-facts.json` snimka je činjenica koju je upotrijebilo posljednje osvježavanje. Samo
  osvježavanje je zapisuje. Generatorima SVG-a README-a ona služi za čitanje, a jedinični testovi u PR-u
  uspoređuju predanu dokumentaciju i generirane datoteke s njom — nikad s aktivnim kodom. Jedina usporedba
  aktivnog stanja u skupu testova jest "osvježavanje izdanja zatvara ciklus" u
  `tests/unit/check-docs-counts-sync.test.ts`: s aktivnim činjenicama, plan prepisivanja osvježavanja
  primijenjen u memoriji ne ostavlja nikakvo STRICT odstupanje koje ne prijavi, a ponovno planiranje ništa ne mijenja.

Za lokalnu reprodukciju (lokalno pokretanje zadano je na `release`):

```bash
npm run check:docs-counts                                       # release: strogo, aktivne činjenice
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ono na temelju čega se procjenjuje PR značajke
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ono što bi release prepisao
```

Bez razrješive baze (nema `BASE_SHA`/`BASE_REF`, nema lokalnog `origin/release/v<version>`) lokalno
pokretanje `pr` ispisuje upozorenje i preskače razliku umjesto da ne uspije.

### Posao: `i18n-ui-coverage`

| Skripta                             | Provjerava                                                                                                                                                                                                                 | Blokira                 |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (ugrađena) | Pokrivenost UI i18n ključevima je ≥ 65 %                                                                                                                                                                                   | Da (oba načina)         |
| `check:ui-icu`                      | Svaka se poruka svakog UI kataloga kompilira pomoću `IntlMessageFormat`                                                                                                                                                    | Da (oba načina)         |
| `check-ui-value-drift` (ugrađena)   | Prepisana engleska **vrijednost** ne ostavlja zastarjeli prijevod                                                                                                                                                          | Da (samo način izdanja) |
| `check-new-key-coverage` (ugrađena) | **Novi** engleski ključ preveden je na svakoj lokalizaciji — oznaka `__MISSING__:` se odbija                                                                                                                               | Da (samo način izdanja) |
| `check-key-completeness` (ugrađena) | Svaki UI katalog (i, s `--catalog=cli`, svaki CLI katalog) sadrži točno skup ključeva svojeg `en.json`; u načinu `pr`, svaki katalog koji je PR promijenio uspoređuje se sa samim sobom na bazi spajanja                   | Da (oba načina)         |
| `check-translation-ratio`           | Omjer stvarnih prijevoda po lokalizaciji (identično engleskom / rezervirano mjesto / nedostajuće ostaje izvan popisa dopuštenih) ne smije premašiti `config/quality/i18n-translation-baseline.json` + dopušteno odstupanje | Da (samo način izdanja) |

Potrebno je `fetch-depth: 0` — provjera odstupanja vrijednosti uspoređuje `en.json` s bazom spajanja.

**Dva načina (od 2026-11-13).** Feature PR dodaje ili prepisuje ključeve u `en.json` (i
`bin/cli/locales/en.json`) te ne mijenja nijednu drugu lokalizaciju; `check:pr-derived-paths` (posao
`pr-test-policy`, obitelj `config/quality/derived-paths/translation.json`) neuspješan je za feature PR
koji to učini. Ostale se lokalizacije dovršavaju jednom po izdanju pomoću `release:refresh-derived`, koji poziva
`syncUiKeys()` u `scripts/i18n/sync-ui-keys.mjs` (dodaje ključeve koji nedostaju, uklanja izbačene, označava
prijevode prepisanog engleskog s `rewrittenSinceRef`, prevodi), ili pomoću vala prijevoda.
Provjere čitaju način iz `scripts/check/lib/gateMode.mjs`: u načinu `pr` (feature PR-ovi,
`merge_group`, `omni-queue/**`) gore navedene provjere za način izdanja ispisuju `SKIP reason=pr-mode` i završavaju
s 0; u načinu `release` (PR izdanja, push-evi na `main`, `workflow_dispatch`, lokalna pokretanja) stroge su kao i prije,
a na PR-u izdanja provjere koje ovise o razlikama dobivaju `BASE_REF=origin/main`, pa procjenjuju svaki ključ
koji je ciklus dodao ili prepisao. Lokalnu procjenu feature PR-a možete pregledati pomoću
`--mode=pr`.

PR koji i dalje mijenja kataloge lokalizacija u načinu `pr` (val prijevoda, osvježavanje izdanja,
ispravak samo prijevoda) ne preskače se: `check-key-completeness` procjenjuje svaki katalog koji je promijenio
u odnosu na isti katalog na bazi spajanja (`scripts/i18n/lib/touched-catalogs.mjs`) i pada ako je katalog izgubio ključ,
ako `en.json` nema ključ, ako se stvarni prijevod pretvorio u oznaku `__MISSING__:`
ili u engleski tekst, ili ako vrijednost više ne interpolira rezervirana mjesta/oznake engleskog niza
koji PR nije dirao. Katalog nov u PR-u mora sadržavati cijeli skup ključeva iz `en.json`.
To pokriva, za kataloge koje PR mijenja, ono što bi vidjele provjere omjera i podudarnosti CLI-ja.

Jedinični testovi podudarnosti lokalizacija (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) prate iste načine kroz `tests/_helpers/localeParityMode.ts`: u
načinu `pr` preskaču tvrdnje o podudarnosti ključeva, a osvježavanju izdanja prepuštaju podudarnost rezerviranih mjesta
za ključeve čiji se engleski promijenio od baze spajanja (svaki ključ kada plitko preuzimanje posla jediničnog testa
ne može pročitati bazu). Taj je pomoćni program **jedini** odobreni uvjetni preskok ovisan o načinu:
`check:test-masking` broji `.skip(` i `{ skip: true }`, ali ne i izračunati
`{ skip: "<reason>" }` koji vraća, pa `tests/unit/locale-parity-mode.test.ts` utvrđuje popis
testova kojima je dopuštena njegova upotreba — dodavanje novog testa na taj popis izmjena je koja se pregledava.

#### `check-ui-value-drift` — provjera zastarjelih prijevoda

Otkriva jedinu regresiju i18n-a koju druge provjere strukturno ne mogu uočiti: engleska vrijednost
se prepiše, a prijevodi izvedeni iz _prethodnog_ engleskog ostanu nepromijenjeni, pa
korisnici koji ne koriste engleski i dalje čitaju uvjerljivo sročen, ali sada netočan tekst.

Ovo je doista uvedeno. `oauthModal.googleOAuthWarning` prepisan je kada je uveden pomoćnik za
prijavu Antigravity (#5203); **39 od 43 lokalizacije** zadržalo je tekst koji operaterima govori da
„kopiraju cijeli URL i zalijepe ga ovdje” — postupak koji se za tog pružatelja ne može dovršiti. Ostalo je
neotkriveno do #8463 jer:

- `sync-ui-keys` dopunjuje samo ključeve koji **nedostaju**, nikada one koji su **zastarjeli**;
- `check-ui-keys-coverage` broji _prisutnost_ ključa, pa se zastarjeli prijevod smatra pokrivenim;
- `check-translation-drift` prati dokumentacijske zrcalne datoteke `docs/i18n/<locale>/**.md` —
  nikada ne čita `src/i18n/messages/*.json`. Pokreće se u poslu `docs-sync-strict`: savjetodavno na PR-ovima,
  strogo pri pushu i noćno; val prijevoda osvježava zrcalne datoteke, a ne feature PR.

**Svjesno o razlikama, bez oslanjanja na osnovnu verziju.** Uspoređuje `en.json` u odnosu na zajedničku bazu s radnim stablom; za svaki ključ čija se engleska vrijednost promijenila lokalizacija koja još uvijek sadrži netaknut prijevod smatra se zastarjelom. Time se namjerno **zamrzava postojeći dug** — razlika ne može otkriti iz kojeg je starog engleskog teksta nastao dugotrajni prijevod, pa provjera prosuđuje samo ono što trenutačna promjena dotiče. Alternativa (osnovna verzija s hashom po ključu) zahtijevala bi generiranu datoteku veličine oko 600 KB, trostruko veću od najveće postojeće osnovne verzije, koja bi se mijenjala pri svakom i18n PR-u.

Postoje dva načina da se to zadovolji:

1. ažurirajte zahvaćene prijevode ili
2. postavite ih na `__MISSING__:<new english>` — runtime tada poslužuje ispravljeni engleski tekst
   (`src/i18n/request.ts::deepMergeFallback`, #7258), a ključ se stavlja u red čekanja za prijevod.

Ako se promijenilo **značenje** stringa, prednost dajte **preimenovanju ključa**: novi ključ ne može naslijediti zastarjeli prijevod. To je obrazac koji je upotrijebio #8463.

```bash
npm run i18n:check-value-drift          # strogo (ono što pokreće CI)
npm run i18n:check-value-drift:warn     # samo izvješće
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Izlazi s kodom 0 uz `SKIP reason=base-unresolved` kada se osnovni katalog ne može pročitati (plitki
klon bez osnovne reference), oponašajući `check-openapi-breaking`. Samo način izdanja: PR značajke
prepisuje engleski tekst i tu staje; osvježavanje izdanja označava prijevode koje je ostavio
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, isti `findStaleTranslations`).

### Posao: `i18n`

Potpuna matrica provjere i18n-a (jedan posao po lokalizaciji). Cijeli posao je savjetodavan.

| Skripta                         | Provjerava                          | Blokira                                                      |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------ |
| `validate_translation.py quick` | Potpunost prijevoda po lokalizaciji | **Savjetodavno** (`continue-on-error: true` za cijeli posao) |

### Posao: `pr-test-policy`

Pokreće se samo za pull requestove.

| Skripta                | Provjerava                                                                                                                                 | Blokira |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `check:pr-test-policy` | PR-ovi koji mijenjaju produkcijski kod u `src/`, `open-sse/`, `electron/` ili `bin/` moraju uključivati ili ažurirati testove (Pravilo #8) | Da      |
| `check:test-masking`   | Promijenjene testne datoteke ne smanjuju ukupni broj asercija niti dodaju tautologije `assert.ok(true)`                                    | Da      |
| `check:pr-evidence`    | Tijelo PR-a navodi dokaze iz testova/VPS-a za promjenu (mehanizira Pravilo #18 pretraživanjem teksta PR-a — krhko, vidi Backlog)           | Da      |

### Posao: `test-vitest`

Pokreće se nakon `build`. Neuspjeh blokira spajanje.

| Paket            | Provjerava                                                           | Blokira                                                                                                               |
| ---------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP poslužitelj (110 alata), autoCombo, predmemoriju — vitest runner | Da                                                                                                                    |
| `test:vitest:ui` | Testove UI komponenti — vitest runner                                | **Blokira** — postojeći neuspjesi izričito su isključeni u `vitest.config.ts`; novi neuspjesi uzrokuju neuspjeh posla |

### Posao: `test-doc-pinned`

Pokreće se za pull request bez koda koji mijenja dokumente ili kataloge poruka
(`code != 'true'` i `docs == 'true'` ili `i18n == 'true'`). Blokira spajanje u slučaju neuspjeha
(ulazni uvjet `pr-without-code`, koji odgovara uvjetu `if` tog posla).

Takav PR preskače poslove za jedinične testove, Vitest i integraciju, ali neki testovi čitaju dokument ili
katalog kao datoteku (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 2026-11-28 pokretali su se samo u paketu omni-queue, gdje je
docs PR koji bi pokvario jedan od njih zacrnio cijeli paket.

| Skripta                                       | Funkcija                                                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Navodi praćene testne datoteke koje imenuju promijenjeni dokument ili katalog, ili direktorij koji ga sadrži                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pokreće taj popis naredbama iz `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, preuzetima iz `package.json` |

Promijenjene datoteke čitaju se iz merge commita pull requesta, u odnosu na prvog roditelja prema
mergeu (`git diff --name-only --no-renames HEAD^1 HEAD`): ono što PR mijenja povrh osnovnog
vrha, s obje putanje preimenovanja. Posao ne imenuje SHA događaja i ništa ne dohvaća, a ne uspijeva
ako checkout nije merge s dva roditelja.

Test imenuje datoteku doslovnom putanjom, importom (relativnim ili putem aliasa `@/` i
`@omniroute/open-sse/`) ili predloškom s interpolacijom, čiji se statički direktorij računa
(`docs/i18n/${locale}/...` imenuje `docs/i18n`). Slijedi se jedna razina pomoćnih modula: netestni
modul unutar `tests/` ili `scripts/` koji imenuje promijenjenu datoteku veže svaki test koji ga
importira ili imenuje njegovu putanju. Odabir griješi na strani pokretanja testa. Datoteka za koju
nijedan paket ovog posla ne prikuplja testove (e2e specifikacija, test podpaketa) navodi se u sažetku
posla i ne pokreće.

Prazan odabir završava posao prije bilo kakve instalacije. Kada u diffu postoji kôd, posao preskače: jedinični, Vitest i integracijski poslovi pokreću svaki test.

Ono što odabir još uvijek ne može uočiti i stoga se i dalje pokreće samo u skupnom izvođenju:

- dokument do kojeg se dolazi kroz dva ili više pomoćnih modula (pomoćni modul pomoćnog modula);
- dokument koji čita skripta koju test pokreće bez navođenja putanje skripte kao literala ili modul unutar `src/` ili `open-sse/` koji test uvozi.

### Noćni tijekovi rada (planirani, informativni)

Oni se pokreću prema cron rasporedu (i putem `workflow_dispatch`), nikad na PR-ovima. Svi su informativni.

| Tijek rada             | Provjerava                                                                                                                                                            | Blokira          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | testove svojstava fast-check s nasumičnim početnim vrijednostima + velikim brojem pokretanja                                                                          | **Informativno** |
| `nightly-resilience`   | prag rasta hrpe, ubrizgavanje kaotičnih grešaka, k6 opterećenje/trajanje                                                                                              | **Informativno** |
| `nightly-llm-security` | zaštitu od prompt-injekcije promptfoo (način blokiranja) + sonde garak (preskače se bez tajne pružatelja)                                                             | **Informativno** |
| `nightly-schemathesis` | fuzzing OpenAPI ugovora (schemathesis) prema aktivnom OmniRouteu koristeći `docs/openapi.yaml` — otkriva kršenja specifikacije / neobrađene pogreške 500 (Faza 8 B.4) | **Informativno** |
| `nightly-mutation`     | rezultat mutacijskog testiranja Strykera u brzoj jediničnoj stazi — preživjeli mutanti otkrivaju slabe tvrdnje                                                        | **Informativno** |
| `nightly-compat`       | matricu kompatibilnosti Node enginea u podržanim rasponima `engines.node`                                                                                             | **Informativno** |

Osnovne vrijednosti performansi (hrpa, TTFB, vrijeme izgradnje) bilježe se, ali ne predstavljaju uvjet za prolaz: pogledajte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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
- **savjetodavni** — globalni ukupni iznos u odnosu na zamrznutu osnovnu liniju. Naslijeđeno zanošenje nikad ne zaslužuje nevini PR; pomak se ponovno zamrzava pri usklađivanju otpuštanja i nadzire zadatak prostora za visinu.

`check:file-size` koristi osnovnu ref prema vlastitim uvjetima (`scripts/check/check-file-size.mjs`, #8522): provjerava svaku izvornu i testnu datoteku u stablu, čita broj redaka svake od njih u PR bazi sa `git show` i greši datoteku samo kada pređe gornju granicu osnovne linije (`frozen` / `testFrozen` ili `cap` / `testCap` za datoteku izvan osnovne linije) i njezine osnovne veličine. Datoteka koja je već lebdjela na bazi stoga nikad ne crveni nevini PR.

`check:boundary:ratchet` primjenjuje isto pravilo na svoj pojedinačni broj (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): na PR događaje i `quality.yml` brza vrata i `ci.yml` lint posao prolaze PR bazu SHA, osnovno predavanje se mjeri iz `git archive` izvoza, a PR ne uspije samo kada njegov `open-sse → src` broj rubova premaši veći od `metrics.boundaryOpenSseToSrc` i broja na bazi. Prijavljuje se osnovno pomicanje iznad stropa (`base drift herdado`) , ali nikad ne prikazuje nevini PR; push → main zadržava apsolutnu gornju granicu, a nerazrješiva baza SHA vraća se na nju uz upozorenje. Kod relativnog neuspjeha, pristupnik ispisuje do deset uvoznih rubova koji su odsutni u bazi kao `[boundary] new edge: <from> → <to>` prije presude i izvješćuje koliko ih je izostavio. U GitHub radnjama, svaki navedeni rub također proizvodi bilješku o pogrešci, povezanu s datotekom za uvoz kada njezina putanja stane unutar ograničenja prikaza od 200 znakova i ne sadrži naslijeđenu oznaku naredbe tijeka rada `##[`.

Kandidat za omni-queue (puskanje na `omni-queue/**`, pogledajte [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) dobiva isti tretman kao zahtjev za povlačenjem: oba tijeka rada prosljeđuju bazu kandidata (`needs.changes.outputs.candidateBase`) kao `--base-ref`, a `check:ts7-diagnostics-ratchet` također radi protiv nje. Za dva vrata s novim kodom baza za usporedbu je sam SHA, a ne prvi roditelj gornjeg predanja spajanja, tako da se procjenjuje svaki zahtjev za povlačenjem serije.

`workflow_dispatch` radi, puštanje-zeleno čišćenje i noćni posao visine nemaju PR bazu i zadržavaju apsolutnu (globalnu) usporedbu. Pokrivenost, umnožavanje i pokrivenost tipa za sada ostaju globalni (njihovi alati ne proizvode jeftinu razliku po datoteci) — kandidati za isti tretman.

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

#### `check-key-completeness` — ključ paritetna vrata

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, posao `i18n-ui-coverage`). Uspoređuje skup lisnih ključeva svakog `src/i18n/messages/<locale>.json` sa `en.json` i ne uspijeva na bilo kojem odsutnom ili dodatnom lišću, bez obzira kada je ključ dodan. `__MISSING__:` rezervirana mjesta računaju se kao prisutna (njihov sadržaj je posao vrata omjera). To je apsolutni komplement dvaju diff-based/percentage vrata: `check-ui-keys-coverage` nameće 80% poda po lokalitetu (43 odsutna ključa od ~ 13,000 i dalje čitaju 99,7%) i `check-new-key-coverage` prosuđuje samo ključeve koje PR dodaje `en.json`. Serija lokalizacije generira se iz `en.json` -a dana kada je njena grana izrezana i prevodi danima dok baza nastavlja dodavati ključeve; serija PR sama po sebi ne dodaje ključ, tako da su oba brata i sestre šutjela kada je serija 1 (#13044) imala 43 ključa u devet jezika, a serija 2 (#13660) 10 ključeva u osam (2026-09-15). Popravite crveno sa `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra` list znači da ga je izvor ispustio — `sync-ui-keys` ga ispusti (`--prune-extra`, zadano). `--warn` izvještava bez greške. `--catalog=cli` izvodi istu usporedbu preko `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba koraka žive u poslu `i18n-ui-coverage`. Apsolutna provjera je samo način izdanja: značajka PR vidi `SKIP reason=pr-mode` i popravak se pokreće u osvježavanju izdanja ili valu prijevoda, nikada u značajci PR; PR koji mijenja lokalne kataloge umjesto toga svaki od njih prosuđuje prema bazi spajanja (pogledajte "Dva načina" pod poslom `i18n-ui-coverage`).

#### `check-new-key-coverage` — i18n vrata s novim ključem

Brat od `check-ui-value-drift`. Taj hvata englesku vrijednost koja je bila** prepisan** dok su njegovi prijevodi zaostali; ovaj hvata engleski ključ koji je bio** dodao** dok ga neki lokali nikad nisu primili.

`check-ui-keys-coverage` ne može vidjeti ovu klasu: nameće postotak poda po lokalitetu, a jedanaest odsutnih ključeva od ~ 13.000 ostavlja pokrivenost na 99,9%. Postotak po jeziku ne može izraziti "ova je značajka isporučena neprevedena" — cijela značajka može sletjeti na novu lokaciju bez teksta i nikada ne pomaknuti broj.

Incident koji kodira: Faza 3 Orchestration Canvas prevela je svojih jedanaest ključeva na 42 jezika koji su postojali u to vrijeme. Nekoliko sati kasnije serija na jeziku EU (#13044) odnijela je repo na 51 lokalitet, a devet pridošlica (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nikada ih nije primilo. `deepMergeFallback` zamjenjuje engleski za odsutnu tipku, tako da je način neuspjeha bio neprevedeni UI a ne prazan UI — pravi, i tihi po konstrukciji.

Kao da je njegov brat** diff-svjestan** , uspoređujući engleski na bazi spajanja s radnim stablom, tako da već postojeće praznine ostaju zamrznute i vratima nije bila potrebna migracija da bi se uključila.

**`__MISSING__:<english>` marker ga ne zadovoljava (od 2026-09-17).** Nekada je to bila dokumentirana odgoda — vrijeme izvođenja vraća se na ispravan engleski — sve dok osam značajki PRs 2026-09-16 nije dodalo 61 ključ i utisnulo oznaku u svih 65 lokaliteta umjesto prevođenja: ova su vrata prihvatila sva, ništa nije blokiralo PRs, a blokirajuća vrata omjera stvarnog prijevoda tada nisu uspjela na savjetu o izdanju za sve (pt-BR 3,2 % > 2,5 % + 0,5). Oznaka se sada smatra odsutnim prijevodom. Način izdanja samo od 2026-11-13: značajka PR vidi `SKIP reason=pr-mode`, a na izdanju PR (`BASE_REF=origin/main`) vrata prosuđuju svaki ključ koji je ciklus dodao. Popravite crveno u osvježavanju izdanja ili valu prijevoda s `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ili svim lokalizacijama paralelno s `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, odvojeno-sigurno, odbija se pokrenuti bez `OMNIROUTE_TRANSLATION_*` env-a). Ključ koji mora ostati engleski (prikvačeno product/engine/flag ime) pripada u `scripts/i18n/untranslatable-keys.json`, nikad iza markera. `vi` potpuno zabranjuje markere (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parkirana ispitna vrata

Datoteka na `vitest.config.ts` `exclude` popisu je test koji se ne izvodi i izgleda kao pokrivenost onome tko čita stablo. Šezdeset i dvije datoteke nakupljene su iza komentara `// #8618 — pre-existing failure; remove this exclusion when fixed`. Problem #8618 zatvoren je 2026-08-11 dok je popis koji je pratio narastao s 45 unosa na 62, a svaki novi nasljeđuje komentar koji ukazuje na mrtvi problem. Kada je popis konačno izmjeren datoteku po datoteku (#13204),** 51 od 62 prošlo je u odnosu na trenutno stablo bez promjene izvora** .

Vrata zahtijevaju da svako isključenje koje se riješi u stvarnu datoteku (a) imenuje problem praćenja i (b) pojavi u `config/quality/vitest-exclusions.json` sa svojim izmjerenim statusom, tako da je dodavanje jednog pregledna razlika u namjenskoj datoteci, a ne još jedan redak u nizu od 60 unosa. Namjerno ne pokreće ponovno isključene testove — koji koštaju ~ 10 minuta i spadaju u povremeni posao; inventar bilježi kada je svaki posljednji put izmjeren.
