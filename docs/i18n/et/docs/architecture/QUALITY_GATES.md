# Quality Gates Reference (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

See dokument on kõigi OmniRoute’i CI kvaliteediväravate autoriteetne viide.
See kirjeldab iga väravat, mida see valideerib, millises CI töös see käivitatakse, kas see kasutab
ratchet-lähtejoont või läbitud/läbikukutud poliitikat ning kas see blokeerib järgu või on nõuandev.

Lühikokkuvõtte ja lubatud loendi poliitika leiate faili `AGENTS.md` jaotisest „Quality Gates & Ratchets“.
Sama süsteemi kriitilise hinnangu, küpsusklassifikatsiooni ja tööriistast sõltumatu
replikatsiooniplaani leiate dokumendist
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate'i inventar ja täitmisprofiilid

### Kandidaadi vastuvõtt

CI ja Quality Gates'i töövood väljastavad kumbki stabiilse otsuse: `Gate / CI` ja
`Gate / Quality`. Nende versioonitud vastuvõtupoliitika loetleb iga ülesvoolu töö
nõutuna või soovituslikuna. Kohaldatav nõutud töö peab õnnestuma: puuduvad,
tühistatud, vahele jäetud, ootel ja tundmatud tulemused ei saa kehtestada olekut PASS.
Kehtiv ainult dokumentatsiooni või ainult kataloogi puudutav klassifikatsioon võib muuta
koodiraja mittekohaldatavaks; koodita PR peab selle asemel täitma töö
`test-doc-pinned` (tingimus `pr-without-code`); draft-PR ei ole vastuvõetav kandidaat.
`hotfix`-silt ei vabasta tõendite esitamisest.

Mõlemad töövood hõlmavad PR-e, mis suunduvad main/release-harudesse, `main`-i tehtavaid
tõukeid, käsitsi käivitamist ja merge-group sündmusi. Push, dispatch ja merge-group
käivitavad täieliku valiku. `release/**`-i tehtavad tõuked ei käivita neid (2026-10-18):
iga muudatus läbis maatriksi juba oma PR-is ning ühendatud kombinatsiooni eest vastutab
Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forkid ja merge group'id
kasutavad tööde jaoks hostitud jooksutajaid, mis muidu valiksid isemajutatud
jooksutajad; enne kasutuselevõttu tuleb kontrollida piisavat hostitud mahtu.

Tavaline PR käivitab kiire valiku. Vastuvõtupoliitika `full-code`-rajad
(paketiartefakt, Electroni suitsutest, Bun SQLite, ökosüsteemi- ja protokollikliendid)
käivituvad ainult Mergify järjekorra draft-ina või täieliku käivituse korral:
`gh workflow run ci.yml --ref <branch>`. Integratsioonikomplekt (`test-integration`, kaks
shardi) eemaldati nendest radadest 2026-11-28 ja käivitub igal valmis koodiga PR-il:
ajal, mil see käivitus ainult omni-queue'i partiis, oli integratsioonitesti rikkunud PR
üksinda roheline ja partiis punane.

Brauseri E2E (`test-e2e`, üheksa shardi, tingimus `e2e-surface`) eemaldati nendest
2026-11-29 samal põhjusel: #21442 muutis juhtpaneeli modaali, jättis E2E enda CI-s
vahele ja rikkus omni-queue'i partiis ühe spetsifikatsiooni. Täielik käivitus käivitab
selle endiselt iga diffi puhul, milles on koodi ja mis ei ole ainult testide muudatus.
Valmis PR käivitab selle ning `Gate / CI` nõuab seda siis, kui diff puudutab E2E
pinda; teised PR-id jätavad selle vahele. Pind on ühe klassifikaatori väljund,
`e2eSurface` (`touchesE2eSurface()` failis `scripts/quality/classify-pr-changes.mjs`),
mida loevad nii töö `if` kui ka vastuvõtutingimus. See loeb, mida PR muudab baasi tipu
peal: väljakontrollitava merge commit'i failid võrrelduna selle esimese vanemaga
(`scripts/quality/pr-merge-files.mjs`, edastatud parameetriga `--e2e-surface-from`).
Teised lipud loevad vahemikku `base.sha..head.sha` ning PR-i puhul, mis on oma baasist
maha jäänud, loetleb see diff tagurpidi ka selle, mida baas harupunktist alates muutis
(#21344, 103 commit'i taga: 333 faili 8 vastu). Kui merge commit'i loendit ei saa lugeda,
on `e2eSurface` väärtus `true`. Pind hõlmab järgmist:

- liides: `ui`-muudatuste domeen (`src/app/(dashboard)/**` ja
  `src/shared/components/**`), ülejäänud `src/app/**`, välja arvatud `src/app/api/**`
  ja marsruudikäsitlejad (juhtpaneelist väljaspool olevad lehed, paigutused,
  `globals.css`, vealehed), ning tarnitud kit `packages/ui-kit/**`; igal juhul ilma
  nende testide ja dokumentideta;
- kirjed, mida iga leht läbib: `src/proxy.ts` ja `src/server/authz/**` (authz-konveier
  otsustab juurdepääsu igale lehele, sealhulgas `/login`-i viivale teele),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` või
  `@playwright/test`-i uuendamine muudab rakendust või komplekti enda jooksutajat),
  `src/i18n/request.ts` ja `src/i18n/routeNamespaces.generated.json`, ilma nende testide
  ja dokumentideta;
- komplekti enda failid: `tests/e2e/**`, välja arvatud seal olevad `*.test.*`-failid
  (`ecosystem`, `protocol-clients` ja `system-failover` kuuluvad teistele töödele;
  Playwrighti `testMatch` on `**/*.spec.ts`, seega loevad spetsifikatsioonid ja nende
  kõrval olevad moodulid, mida need impordivad), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` ja
  `scripts/dev/run-next-playwright.mjs` (server, mille Playwright käivitab).

Tahtlikult välja jäetud, et selline PR täidaks E2E spetsifikatsioonid esmalt
omni-queue'i partiis:

- ainult `package.json`: selle skriptid muutuvad sageli ega muuda rakendust (sõltuvuse
  uuendamine muudab ka `package-lock.json`-i, mis loeb);
- `public/**`: staatilised failid, mida server esitab muutmata kujul;
- `src/i18n/messages/**`: ainult kataloogi puudutav diff ei ole kood, mistõttu selle jaoks
  vajalik E2E-töö ehitust ei käivita, ning tõlkevoor kuulub väljalaskele;
- jagatud hook'id ja store'id väljaspool neid teid: ilma impordigraafita ei piiritle neid
  ükski teeprefiks;
- taustaprogrammi kood: `src/app/api/**` ja kõik Nexti marsruudikäsitlejad
  (`route.ts`, `.tsx`, `.js`, `.mjs`) mujal `src/app/**` all, näiteks
  `src/app/a2a/route.ts` ja `src/app/healthz/route.ts`. `src/app/(dashboard)/**` all olev
  käsitleja jääb `ui`-domeeni.

PR-id, mis peavad selle tingimuse tõttu enne `Gate / CI`-d läbima üheksa shardi, lisaks
pinda puudutavatele funktsiooni-PR-idele:

- `main`-i väljalaske-PR, niipea kui see draft-olekust väljub: selle merge commit kannab
  kogu tsüklit;
- sünkroniseerimis-PR-id (`main` järgmisse `release/vX.Y.Z`-i), mille merge toob kaasa
  liidese faili või ühe eespool nimetatud kirjetest;
- robot-PR harust `chore/derived-refresh`, kui see muudab faili
  `config/quality/e2e-timings.json`.

Iga JSON-kinnitus tuvastab väljakontrollitud SHA, töövoo käivituse ja katse.
CLI lükkab checkout'i/sündmuse SHA mittevastavuse tagasi. Töövoo testid seovad
poliitikasse kuulumise otsusetöö `needs`-loendiga, nii et uus või eemaldatud rada ei
saaks vaikselt kaduda. Kinnitused hõlmavad nende enda töövoogu, mitte avaldamist,
juurutamist ega olemasoleva soovitusliku skanneri sisemust. Mõlema kontrollnime
aktiveerimine harureeglites on eraldi haldusmuudatus; nende tööde lisamine ei kaitse
haru iseenesest.

### Ühendamisjärjekord

> **2026-11-19: Mergify liitmisjärjekord on kasutusest kõrvaldatud** (omaniku otsus). `.mergify.yml` ei
> määratle enam järjekorda ega aktsepteeri Mergify käske, mis liidavad või kirjutavad pull requesti ümber.
> Väljalaske-PR-id liidetakse käsitsi hoidla reeglistiku „Require green gates on the active
> release” (`Gate / CI` + `Gate / Quality`) alusel, kuni omni-queue töötab aktiivses režiimis, ning pärast seda
> omni-queue kaudu ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Allpool kirjeldatud Mergify mustandite töötlemine
> töövoogudes on endiselt failides `ci.yml` ja `quality.yml`, kuid Mergify mustandeid enam ei avata.

Silt `queue` saadab PR-i Mergify järjekorda (`.mergify.yml`). Mergify avab mustand-PR-i
harus `mergify/merge-queue/`, CI käivitab seal täieliku valiku ning algne PR liidetakse,
kui `Gate / CI`, `Gate / Quality` ja `Merge integrity (changelog + generated skills)` läbivad.

Pärast järjekorrast eemaldamist ei lisa push PR-i alati järjekorda tagasi. Kommenteeri sellele
`@mergifyio queue`.

### PR-i pealkirja/keha muudatused ja sihtmärgi muutmised

`ci.yml`, `quality.yml` ja `api-route-typecheck.yml` kuulavad `pull_request` sündmuse `edited`
varianti, mille GitHub saadab kahe eri asja puhul:

- **Baasi muutus** (sihtmärgi muutmine, nagu iga väljalaske külmutamise ajal). Sündmus sisaldab
  `changes.base`. Käivitus valideerib päist uuel baasil täpselt nagu `synchronize` puhul,
  jagatud konkurentsirühmas, nii et see tühistab vana baasi aegunud käivituse.
- **Pealkirja või keha muutmine** (`changes.title` või `changes.body`, ilma `changes.base`-ita). Robotid teevad
  iga pull requesti kohta mitu sellist muudatust: Mergify kirjutab oma järjekorra kokkuvõtte mustanditesse,
  CodeRabbit oma kokkuvõtte ja Blacksmithi rakendus oma jaluse. Selline käivitus võtab endale eraldi
  konkurentsirühma (`-metadata-edit-<run_id>`), mistõttu see ei saa samal päisel tegelikku käivitust
  tühistada, ning kõik tööd, sealhulgas `Merge integrity`, jäetakse vahele. Käivitus lõpeb olekuga
  `skipped`.

`edited` sündmus, mis ei nimeta kumbagi muudatust, käivitab kõik.

Vahele jäetud töö nimi saadakse selle hindamata `name:`-avaldisest, mistõttu igal tööl, mille kontrolli
tarbija nime järgi loeb (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), on avaldisel põhinev nimi. Muudatuskäivituse vahele jäetud töö ei
saa siis kunagi nõutud nime ning tegeliku käivituse kontroll jääb harureeglite, Mergify ja omni-queue
jaoks selle haru uusimaks sama nimega kontrolliks. Nõutud nimega vahele jäetud kontrolli loeksid
harureeglid läbituks ja Mergify läbikukkunuks; selle tõttu eemaldas Mergify ühel juhul (2026-11-04)
järjekorrast #18961. omni-queue ei lase `skipped`-ina lõppenud käivitusel selle päise tegelikke
käivitusi asendada ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Lepingut kinnitavad `tests/unit/ci-mergify-candidate.test.mjs` ja
`tests/unit/merge-queue/workflows.test.mjs`.

### Säilitatud tõendid vastuvõtureduktoris

`scripts/quality/validate-release-acceptance.mjs` redutseerib etteantud plaani ja selle
manifestid; see ei tuvasta, et plaan hõlmaks kogu väljalaskekonveierit.
Selle aruanded määravad sõnaselgelt väärtuseks `releaseAcceptance: false`, isegi kui plaan on
`VERIFIED`. Töövoog `release-acceptance.yml` kasutab endiselt varitestreid, mitte tegeliku
ehitamise, pakendamise, käivitamise või promotamise kviitungeid.

CLI nõuab säilitatud tõendite kontrollimiseks `--evidence-root`-i. Failid lahendatakse kujule
`<evidence-root>/<artifact_id>/<member>` ja räsitakse SHA-256-ga. Tõendita PASS-kirje,
puuduv või muutunud fail, ebaturvaline tee või sümboolne link takistab kontrollimist.
Puuduvad failid ei ole võrdsed tühjade õnnestunud logidega. Olemasolevad SHA-/käivituse-/
katsekorraga seotud kontrollid jäävad sõltumatuks: sobivad baidid ei saa aegunud kviitungit
kehtivaks muuta. Faili terviklus ei tõenda täitmise autentsust ega artefakti promotamist.

### Staatilise skannimise loend

Versioonitud npm-aliaste loend ja staatilise skannimise liikmelisus asuvad failis
`config/quality/gate-manifest.json`. Käivita `npm run check:gate-manifest`, et valideerida
skriptinimesid ja täpseid käske `package.json`-i suhtes; lisamised, eemaldamised ja
käsudrift nurjavad nii kohaliku konksu kui ka CI muudatusklassifikatsiooni tööd.
Alias ei ole töövoo töö, maatriksi eksemplar ega testjuhtum: neid arve ei tohi esitada
omavahel asendatavatena.

Kasuta `npm run quality:scan -- --list` või `npm run quality:scan:fast -- --list`,
et kontrollida valitud aliaseid neid käivitamata. Käivitaja kutsub npm-i sisenemispunkti,
seega säilitatakse selle käituskeskkond (sealhulgas konfigureeritud Bun).
Manifest märgib väljaspool neid profiile olevad aliased eraldi käivitatavateks ning
hoolduskäsud on kirjutuskaitstud skannimisprofiilides keelatud.

Need profiilid hõlmavad ainult staatilist skannimist. Need ei tõenda toote teste,
katvust, pakendamist, väliseid kontrolle ega kandidaadi täielikku väljalaske vastuvõttu.
Töövoogu lubamist juhivad lingitud `config/quality/admission-policy.json` ja
`scripts/quality/admission-verdict.mjs`. Väljalaskevaatluse profiilid jäävad eraldi;
kontrolli nende kohaldatavaid kontrolle ja kviitungeid sõltumatult. Täieliku vaatleja
staatilised käsud on deklareeritud failis `config/quality/release-green-static-profile.json`,
sealhulgas `audit:deps`, mutatsioonitestide valik ja tõlkekontrollid. Laadija valideerib npm-i
käsud `package.json`-i suhtes ja modelleeritud CI/Quality deklaratsioonide põhjal; see lükkab
drifti tagasi, selle asemel et täita shelli märke argumentidena. Nõutud skanneri SKIP/INCOMPLETE
väljund ei saa tõendada PASS-i. Profiil registreerib oma välised välistused ega asenda hostitud
katvust, testimaatrikseid, paketi- ega juurutustõendeid. Allolev proosaloend on viide, mitte tõend,
et värav tegelikult käivitati.

Skriptid asuvad kataloogides `scripts/check/` (poliitikaväravad) ja `scripts/quality/` (ratšeti mootor).
CI tõeallikas on `.github/workflows/ci.yml`.

### Väljalaske-PR-i kiirtee (`quality.yml`)

`.github/workflows/quality.yml` täiendab CI-d põhi-/väljalaske-PR-ide, `main`-harusse
lükkamiste, käsitsi käivitamise ja liitmisrühmade puhul. PR-id kasutavad teepõhise filtriga
kiirkontrolle. Püsivalt keelatud dubleeriv kooste eemaldati; tegelikud koostamise, pakendamise ja
käivitamise kontrollid jäävad CI-sse. Üksustestide komplekt ja vitest käitatakse ainult CI-s
(`Unit Tests (N/16)` ja `Vitest`).

| Töö                                              | Ulatus                                                                                                                                       | Blokeeriv             |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `Docs Gates (fast-path)`                         | Dokumentatsiooni-/koodi-PR-id; API dokumentatsiooni viited ja docs-all                                                                       | Jah                   |
| `Fast Quality Gates`                             | Koodi-PR-id; staatilised kontrollid, mida ükski ci.yml-i töö ei käita, uue koodi piirangud, TS7 piirang, unustatud sõsartestid (soovituslik) | Jah                   |
| `Impacted unit tests (TIA shadow)`               | Koodi-PR-id; muudatusest mõjutatud üksustestid tõendusmaterjalina #8084 jaoks (väljaspool `Gate / Quality`)                                  | Ei                    |
| `Merge integrity (changelog + generated skills)` | Pooleliolevaks märkimata PR-id; muudatuste logi ja genereeritud oskuste sünkroonimine                                                        | Jah, sealhulgas harud |

#### Unustatud sõsartestide aruanne

`npm run check:forgotten-sibling-tests` käitatakse töö `Fast Quality Gates` soovitusliku etapina ja see
taaskasutab testide mõjukaardi aluseks olevat impordilahendajat.
Iga muudetud tootmismooduli kohta esitab see deterministlikud
`changed module/symbol -> static consumer -> candidate sibling test` ahelad, kui kandidaat-
test puudub tõmbetaotluse muudatuste hulgast. Markdowni kokkuvõte ja JSON-tulemus säilitatakse
töövoo artefaktina `forgotten-sibling-tests`, et neid saaks enne blokeeriva kasutuselevõtu alustamist
kalibreerida.

Koondmoodulite reeksport ja dünaamilised impordid on ainult lahendamisdiagnostika; need ei tekita
kunagi blokeerivat leidu. Üle vaadatud erandid asuvad failis
`config/quality/forgotten-sibling-allowlist.json`. Iga kirje peab nimetama tarbija ja kandidaat-
testi, esitama konkreetse põhjenduse ning viitama GitHubi probleemile või tõmbetaotlusele. Vigased
kirjed põhjustavad kontrolli nurjumise. Erandid ei saa varjata kustutatud kandidaat-testi ega
muudatust, mis lisab `.skip`/`.todo`; väidete nõrgendamise ja muu varjamise eest vastutab jätkuvalt
eraldi blokeeriv kontroll `check:test-masking`.

### Töö: `lint`

Käivitatakse koodimuudatuste korral tingimustele vastavates PR-ides harusse `main` või `release/**`.
Nurjumise korral blokeerib liitmise.

| Skript (`npm run ...`)            | Valideerib                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Blokeeriv                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Node.js-i versioon jääb toetatud vahemikku                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Jah                                         |
| `check:cycles`                    | Kõikide `src/` + `open-sse/` ringimpordid (AST-põhised, tsconfigi `paths` lahendatud). Bare lõpetab olekuga 1 alati, kui leidub mõni tsükkel (alates #15281 suletud tõrke korral), ja loetleb SCC-d. `check:cycles:ratchet` (mida CI käivitab) blokeerib, kui arv ületab `quality-baseline.json`-is oleva `metrics.cycles` ülempiiri — praegu 14, `direction: down`, seega saab see ainult väheneda (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Jah (ratchet)                               |
| `check:boundary`                  | `open-sse → src` sõltuvus: mootori unikaalsed failidevahelised impordid rakendusse (`scripts/quality/measure-boundary.mjs`; servade loend on v4 tuuma/mooduliteks jagamise paranduste mahajäämus). Bare = soovituslik aruanne (sama mis `quality:boundary`). `check:boundary:ratchet` (mida CI käivitab ja mis on samuti `quality.yml` kiirete väravate ratchet-tsüklis) blokeerib, kui arv ületab `quality-baseline.json`-is oleva `metrics.boundaryOpenSseToSrc` ülempiiri — algväärtuseks mõõdetud 771, `direction: down`; `--update` saab seda ainult vähendada; PR-ide puhul baasi suhtes (`--base-ref`, vt allpool)                                                                                                                                                                                                                                                                                                                                                                                                                 | Jah (ratchet)                               |
| `check:route-validation:t06`      | Zodi skeemid on olemas kõigil marsruutidel (6. taseme poliitika)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Jah                                         |
| `check:any-budget:t11`            | `@ts-expect-error // any` arv ei ületa eelarvet (11. taseme pöördvärav)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Jah                                         |
| `check:provider-consistency`      | Igal failis `providers.ts` oleval pakkujal on failis `providerRegistry.ts` vastav kirje (ja vastupidi, lubatud loendi piires)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Jah                                         |
| `check:model-lifecycle`           | Kolm käsitsi hallatavat marsruutimistabelit jäävad sissekontrollitud olelustõmmisega (#11503) kooskõlla: `FITNESS_TABLE` (`taskFitness.ts`) ei anna punktisummat ühelegi aegunud ID-le, mida `REGISTRY` saab marsruutida; iga `BUILT_IN_ALIASES` sihtmärk on olemas `REGISTRY`-s ja puudub aegunud ID-de tõmmisest; iga aegunud ID, mis on endiselt `REGISTRY`-s, edastatakse edasi või on loetletud jaotises `allowedRetiredInCatalog`; ning ükski `DEFAULT_DEGRADATION_MAP`-i lähte- ega sihtmärk ei ole selles tõmmises aegunud. See ei tõesta, et mudelit teenindab praegu aktiivne ülesvoolu teenus. Võrguta — võrdleb faili `config/quality/model-lifecycle.json`, mida värskendatakse käsitsi käsuga `npm run quality:refresh-model-lifecycle` (vajab võrku; CI-sse pole ühendatud). `allowedRetiredInCatalog` on aegunud kirjete vähendamise järkjärguline piirang: lisage kirje ainult koos jälgimisülesandega.                                                                                                                  | Jah                                         |
| `check:fetch-targets`             | Iga kliendipoolses `src/`-is olev `fetch("/api/...")` lahendub tegelikuks `route.ts`-iks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Jah                                         |
| `check:deps`                      | Kõik hoidlas kõigis `package.json`-ides olevad `npm install`-iga installitavad sõltuvused on failis `dependency-allowlist.json`; uued versioonipiiranguta või slopsquatted-paketid märgistatakse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Jah                                         |
| `audit:deps`                      | Kõigi viie sõltumatu lukufaili (juur, Electron, OpenCode'i v1/v2 pistikprogrammid ja pakkuja) npm-audit. Kõrge ja kriitilise raskusastmega teatised blokeerivad tõmbetaotluse, mis muudab nende juurte faili `package.json` või `package-lock.json`, ning iga PR-iga mitteseotud käituse (igaõhtune Release-Green avab base-red-i); teised tõmbetaotlused saavad hoiatuse. Failis `config/quality/dependency-audit-exceptions.json` olevad läbivaadatud ja aeguvad erandid (jagatud kontrolliga `check:vuln-ratchet`) võivad katta loetletud mittekriitilise raskusastmega teatisi ainult arendussõltuvuse puhul; vt allpool jaotist „Sõltuvuste teatiste erandid”. Puuduvad või nurjunud auditid on LÕPETAMATA ja blokeerivad. Ulatuspõhiseid lukuräsi ja aruandeid säilitatakse.                                                                                                                                                                                                                                                        | Jah                                         |
| `check:lockfile`                  | `package-lock.json` terviklikkus — HTTPS-i register, tervikluse räsi väärtused, hosti alistamiste puudumine                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Jah                                         |
| `check:licenses`                  | SPDX-litsentside lubatud loend tootmissõltuvuste jaoks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Jah                                         |
| `check:tracked-artifacts`         | Koosteartefaktid ja sissekannatud `node_modules`-i sümbollingid puuduvad (käivitatakse ka husky pre-commit-käigus; pre-push on teadlikult minimaalne — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Jah                                         |
| `check:ai-attribution`            | PR-i commit'ides, pealkirjas ega sisus puudub AI-/boti `Co-Authored-By`-järg või AI-genereerimise jalus — range reegel #16 (`quality.yml` kiirete väravate tsüklis PR→`release/**` jaoks — loeb sündmuse kasulikku koormust, PR-iväliselt ei tee midagi — ning PR-i-põhise sammuna `ci.yml`-i lintimises PR→`main` jaoks; samuti husky `commit-msg`-konks; inimautorid on lubatud; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | Iga Vitesti välistus nimetab jälgimisülesannet ja esineb failis `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Jah                                         |
| `check:file-size`                 | Lähtefailid (`.ts`/`.tsx` kataloogides `src/`, `open-sse/`, `electron/`, `bin/`) jäävad `cap` piiresse ja testifailid (`*.test.ts(x)`) `testCap` piiresse; failid, mis on failis `file-size-baseline.json` külmutatud (`frozen` / `testFrozen`), ei tohi kasvada üle neis registreeritud suuruse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Jah                                         |
| `check:error-helper`              | Käivitite/ohjurite veavastustes kasutatakse `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Jah                                         |
| `check:migration-numbering`       | Migratsioonifailide nimed: vana seeria `001`–`241` on külmutatud ja uued failid on kujul `YYYYMMDDHHMMSS_<description>.sql`. PR-i baasiga võrreldes lükkab see tagasi eemaldatud migratsiooni, ümbernimetatud migratsiooni ilma ühilduvuskirjeta ning vales järjekorras või muudetud migratsiooni, mille lõplik skeem ei ole kommutatiivne. See käivitub ka husky commit-eelses hook'is, kui commit sisaldab asukohas `src/lib/db/migrations/` olevat faili (ainult nimed, duplikaadid ja külmutatud seeria; võrdlus baasiga jääb CI-sse — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | Väljaspool faili `publicCreds.ts` ei tohi olla sõnasõnalisi OAuth-i `client_id`/`client_secret` väärtusi ega Firebase Webi võtmeid (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Jah                                         |
| `check:db-rules`                  | Väljaspool mooduleid `src/lib/db/` ei tohi olla toor-SQL-i; `localDb.ts`-ist ei tohi teha barrel-import'e (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Jah                                         |
| `check:known-symbols`             | Dispatch-tabelitesse registreeritud pakkujate käivitid, marsruutimisstrateegiad ja tõlgid vastavad kettal olevatele failidele — orb- ega deklareerimata sümboleid ei ole                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Jah                                         |
| `check:route-guard-membership`    | Iga marsruut, mis käivitab alamprotsessi, klassifitseeritakse funktsiooni `isLocalOnlyPath()` abil (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Jah                                         |
| `check:test-discovery`            | Kõik hoidlas olevad `*.test.ts` / `*.spec.ts` failid kogub vähemalt üks testikäivitaja (piirang: loend `test-discovery-baseline.json`-is võib ainult kahaneda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Jah                                         |
| `check:test-tla-order`            | Ükski `tests/unit` all olev `node:test`-fail ei registreeri testi, jõua tipptaseme `await`-ini ja registreeri seejärel rohkem teste (#18045; piirang: `test-tla-order-allowlist.json` võib ainult kahaneda)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Jah                                         |
| `check:agent-skills-sync`         | Genereeritud agent-skillsi artefaktid vastavad nende lähtekataloogile (erinevusi pole). Väljastusrežiim kontrollib kõiki oskusi; funktsiooni PR (`pr`-režiim) kontrollib ainult neid oskusi, mille genereeritud teksti see muudab — vt [Genereeritud failid ja tuletatud baasjooned](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:provider-asset-provenance` | Teenusepakkujate logodel/varadel on registreeritud päritolukirje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `lint:json`                       | JSON-i konfiguratsioonifailid parsitakse ja vastavad hoidla lintimisreeglitele                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | TypeScripti kompileerimine vigadeta (ainult informatiivsed hoiatused)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Jah                                         |
| `typecheck:noimplicit:core`       | Range `noImplicitAny` — tulevikku vaatav; paljud olemasolevad kutsed vajavad endiselt annotatsioone                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Soovituslik** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, mis on piiritletud teega `src/app/(dashboard)/**` (#7033) — `typecheck:core`-i kureeritud 27 faili lubatud loend ei hõlma ühtegi dashboardi TSX-faili ning `next build` ei kontrolli samuti kunagi nende tüüpe (`next.config.mjs` määrab `ignoreBuildErrors: true`), mistõttu jäid seal esinevad isoleeritud identifikaatorite regressioonid (#6625/#6909) CI-s nähtamatuks. Võrdleb tulemusi faili- ja TS-koodi-põhise külmutatud loendiga (`config/quality/dashboard-typecheck-baseline.json`, sama aegunud jõustamise muster nagu `check:known-symbols` puhul) — ainult baasloendis oleva arvu suhtes lisandunud vead põhjustavad värava ebaõnnestumise; vähendage loendit käsuga `--update`, kui olemasolev viga on parandatud.                                                                                                                                                                                                                                                                                                | Jah                                         |
| `check:build-typecheck`           | Kogu rakenduse tootmise tüübigkontroll `tsconfig.build.json` kaudu (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), mida `typecheck:core`-i 27 faili ulatus ja dashboardi värav ei kata. Võrdleb tulemusi failikoodi-põhise loendiga `config/quality/build-typecheck-baseline.json`; uus või suurenenud (faili, koodi) arv põhjustab ebaõnnestumise, väiksem arv palub teil loendit vähendada. `--update` keeldub töötamast, kui käitamine sisaldab uut või suurenenud paari, välja arvatud juhul, kui edastatakse `--force-regressions`, ning keeldub ka äsja vaigistatud failist, välja arvatud juhul, kui edastatakse `--force-nocheck`; seega on baasloendi laiendamine rohelise tulemuse saamiseks ja püsiva vaikimise andmine kaks eraldi teadlikku tegevust. Paljas `--force` lükatakse tagasi. Lisaks otsib ehituse ulatuses `@ts-nocheck` kasutusi loendi `config/quality/ts-nocheck-baseline.json` suhtes, sest seda kasutav fail ei anna üldse diagnostikat ja jääks muidu igale väravale nähtamatuks. | Jah                                         |

#### Kaks tüübigkontrolli programmi annavad erineva vastuse

`typecheck:core` ja `check:build-typecheck` kompileerivad erinevaid programme erinevate
suvanditega ning sama fail võib ühes olla puhas ja teises vigu täis.

`tsconfig.build.json` määrab `"strict": false`, seega on `noImplicitAny` välja lülitatud. Core'i
konfiguratsioon kompileerib rangemate suvanditega kureeritud 27 faili lubatud loendi ja järgib
iga kirje impordigraafi, mistõttu kontrollitakse seal ka faile, mida ehitusprogramm ei sisalda.

See tagajärg on oluline faili tüübistatuse hindamisel: **null diagnostikat
käsu `check:build-typecheck` all ei tähenda nulli**. Kui 26 failist eemaldati
`@ts-nocheck`, olid neist 23 ehitusprogrammis puhtad; neist kuueteistkümnes ilmnes rangemas
programmis umbes 120 implicit-any viga. Enne faili puhtaks tunnistamist kontrollige mõlemat.

### Töö: `quality-gate`

Käivitub pärast `lint`-i (see loeb linti töö ESLint-i aruannet), paralleelselt üksuste jaotiste ja
`test-coverage`-iga: see ei oota katvustulemusi. Tõrke korral blokeerib liitmise.

| Skript                       | Valideerib                                                                                                                                                                                              | Blokeeriv                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | Genereerib `quality-metrics.json`-i (linditöö aruandest pärit ESLinti hoiatuste/vigade arvud, OpenAPI ja i18n kasutajaliidese katvus; selles töös katvusaruannet ei ole)                                | Jah (ratchet'ist ülesvoolu) |
| `quality:ratchet`            | Iga `quality-baseline.json`-is olev mõõdik, välja arvatud `coverage.*`, ei ole halvenenud (`--allow-missing --except coverage.`; ESLinti hoiatuste arv ≤ lähteväärtus)                                  | Jah                         |
| `check:duplication`          | Koodi dubleerimine (jscpd@4) ei ületa `quality-baseline.json`-is olevat lähteväärtust                                                                                                                   | Jah                         |
| `check:complexity`           | Failitaseme tsüklomaatiline keerukus ei ületa ülempiiri (ESLinti tuumareegel `complexity` + `max-lines-per-function`)                                                                                   | Jah                         |
| `check:cognitive-complexity` | Kognitiivse keerukuse ratchet (`eslint-plugin-sonarjs`) — eraldi ESLinti läbimine; CI käivitab mõlemad ühendatuna ühe `check:complexity-ratchets` sammuna                                               | Jah                         |
| `check:dead-code`            | Kasutamata ekspordid/failid — ratchet (knip) ei halvene lähteväärtusega võrreldes                                                                                                                       | Jah                         |
| `check:compression-budget`   | Tihendamise võrdlustesti eelarve — mootoripõhised tokenite säästu alampiirid ei tohi halveneda                                                                                                          | Jah                         |
| `check:type-coverage`        | Tüübitud protsendi ratchet (`type-coverage`) ei halvene; hõlmab suures osas `typecheck:noimplicit:core`                                                                                                 | Jah                         |
| `check:codeql-ratchet`       | Avatud CodeQL-i hoiatuste arv ei halvene (loetakse `gh api` kaudu; tokenita jäetakse kontroll sujuvalt vahele) — värskendamise sagedust ja käsitsi käivitamist vaata allpool jaotisest "CodeQL ratchet" | Jah                         |
| `check:type-scale-ratchet`   | Kiti tüübiskaala: ainult `src/`-is olevad alla 12 px suurused ja `font-bold` võivad väheneda (`typeScaleSubFloorSizes`, `typeScaleFontBold`); samuti pre-commit-hook'is                                 | Jah                         |

#### Katvuse ratchet käivitub `test-coverage`-is

`quality-baseline.json`-i `coverage.*`-mõõdikuid `quality-gate`-is ei hinnata. Töö
`test-coverage` ("Coverage") hindab neid ise kohe pärast ühendatud aruande
(`coverage/coverage-summary.json`) koostamise sammu:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` jätab alles mõõdikud, mille nimi algab eesliitega, `--except <prefix>`
  jätab alles kõik muud mõõdikud (`scripts/quality/lib/metric-filter.mjs`). Koos `--only coverage.`
  loeb koguja ainult katvuse kokkuvõtet ega midagi muud: ESLinti läbimist ja lindi artefakti ei toimu,
  seega ei sõltu `test-coverage` tööst `lint`.
- `test-coverage`-is käivitamine on range: `--allow-missing` puudub, seega põhjustab lähteväärtuses
  oleva `coverage.*`-mõõdiku puudumine aruandest töö ebaõnnestumise. Filter, mis ei vali ühtegi lähteväärtuse
  mõõdikut (eesliite kirjaviga), lõpetab olekuga 2, selle asemel et läbida nulli mõõdikuga.
- Iga lähteväärtuse mõõdikut hindab täpselt üks kahest tööst;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` loeb lähteväärtust ja faili `ci.yml` ning
  ebaõnnestub, kui kaks alamhulka kattuvad või jätavad mõne mõõdiku välja.

Miks jaotus: `quality-gate` pidi varem ootama tööd `test-coverage` ainult selleks, et lugeda katvuse
kokkuvõtet, mis paigutas kogu töö CI kriitilise tee lõppu, ning selle `--allow-missing`
muutis puuduva katvusaruande katvuse ratchet'i vahelejätmiseks. Deterministlikud ratchet'id
käivituvad nüüd sõltumata sellest, mis juhtub ühiktestide shard'ides või katvustöös. Katvuse
halvenemine põhjustab töö `test-coverage` ("Coverage") ebaõnnestumise, mitte enam töö
"Quality Ratchet" ebaõnnestumise.

#### Ühiktestide katvus: shard'ide kaupa ühendatud

Iga `test-unit`-i shard koondab oma töötlemata V8 katvuse ning `test-coverage` koondab 16
tulemust otsustavasse aruandesse. Iga sündmuse korral (tõmbetaotlus, push, omni-queue'i
kandidaat, `merge_group`, dispatch):

- iga shard käivitab testikomplekti töötlemata V8 katvusega, sulgeb selle (`prepare-v8-coverage.mjs pack`),
  koondab suletud artefakti üheks osaliseks koondiks (`prepare-v8-coverage.mjs merge-shard`,
  kasutades vastuvõtmist, verifitseerimist ja koondamist, mida `prepare` kasutab) ning laadib selle üles
  nimega `coverage-partial-<attempt>-<shard>`. Osaline koond sisaldab suletud töötlemata manifesti, millest
  see koondati (`pack-manifest.json`, bait-baidilt). Õnnestunud shard ei laadi üles midagi muud;
  ebaõnnestunud shard laadib oma töötlemata failid endiselt üles kui `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` valib iga shard'i tootja käsuga `select-v8-coverage.mjs <receipt> 16
partial` (shard'i viimane katse, mis õnnestus ning mille pakendamise, ühendamise ja üleslaadimise
  sammud on lõpetatud: reegel, mida töötlemata artefaktid järgisid, oma vastuvõtupoliitika
  `v8-shard-partial-provenance-v1` alusel), laadib need 16 osalist koondit artefakti ID järgi alla,
  koondab need (`prepare-v8-coverage.mjs combine`) ning renderdab c8 aruande koos ülaltoodud lävendite
  ja katvuse ratchet'iga.

See rakendab tõrke korral keelamist. `combine` peatab töö enne c8 käivitumist, kui partial puudub, pärineb teisest katsest, käivitusest või kandidaadist, seda on muudetud (selle pakitud või toorhash), see on partiali nime all olev toorartefakt, seda ei valinud kviitung, see ühendati teise checkout-juure all kui ülejäänud või see deklareerib toorsisendeid, baite või kandidaadi allikaid, mis erinevad kaasas olevast pitseeritud manifestist. `prepare` ja `merge-shard` keelduvad partialist toorartefakti nime all ning iga eeldatav shard peab kaasa tooma instrumenteeritud katvuse. Pitseeritud manifesti kontroll on deklaratiivne: see tõendab, et partial ja sellega kaasas olev manifest langevad kokku, mitte seda, et partial moodustati nendest toorfailidest, seega läheb läbi ka partial, mis võltsiti ja pitseeriti uuesti sobiva manifestiga, nagu varem läks läbi võltsitud toorartefakt. `tests/unit/build/v8-shard-partials.test.mjs` ja
`tests/unit/build/v8-partial-selection.test.mjs` fikseerivad keeldumised;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fikseerib töövoo ja käivitab selle samme algusest lõpuni.

Päris käivitustel mõõdetuna (46251359087 ja 46277472990): partiali maht on 25–29 MB, samal ajal kui shard'i toorartefakt oli 2,6–2,8 GB. Shard töötab 40–70 s kauem: `merge-shard` võtab 55–90 s ja selle asendatud toorüleslaadimine võttis 15–26 s. Kõige aeglasem shard, mille sees ühendamine toimus, kestis 27,8 minutit, umbes 7 minutit vähem kui `test-unit` piirang 35 (iga sündmuse korral). Ühendamise sammul on kaks ajalimiiti, seega peatab hangunud ühendamine sammu ja shard säilitab endiselt oma toorfailid: käsk töötab töö shellis käsu `timeout --kill-after=30s 300` all ning sammu 6-minutiline `timeout-minutes` jääb runneri agendi tagavarapiiranguks. Ainult agendi piirang ei rakendunud, kui kandidaadi b156 shard 3 hangus (töö 142010779551, tühistati tööpiirangu tõttu 30 minutit hiljem). Selle kuhjapiirang on 2048 MB iga V8 isolaadi kohta: peamine lõim ja kuni 4 kontroll-lõime jäävad runneri 16 GB sisse, samal ajal kui 8192 MB igaühe kohta võimaldas kokku 40 GB. Aeg saadakse tagasi töös `test-coverage`: see ei laadi enam toorartefakte alla (126–259 s; partiale 211 MB 21,8 GB asemel), ei vabasta enam esmalt runneri ketast (52–147 s; hostitud runneril oli enne selle sammu käivitumist vaba 87 GB) ega tee enam toorühendamist, mille tõttu võtsid Merge + report + gate aega 711–764 s; `combine` võttis 26–29 s.

**Üks muutus arvudes.** Shardi-põhine ühendamine langeb iga toorsisendi täieliku ühendamisega kokku iga funktsiooni iga nihke täitmiste arvu osas (selle käivituse korral võrreldi 87 079 funktsiooni ja ühelgi polnud erinevat arvu), samuti olid laused, read ja funktsioonid identsed. See ei lange kokku sellega, kuidas kõrvutised vahemikud pesastatakse: ühendamisteek ühendab igal sammul võrdse arvuga kõrvutised vahemikud, seega sõltub pesastus proovide kohtumise järjekorrast ning c8 loendab iga vahemiku kohta ühe haru. Selle käivituse korral loendas shardi-põhine ühendamine 1 360 kaetud haru rohkem ja harusid kokku 1 359 rohkem: 84,86%-st sai 84,93% (+0,07 punkti). See on meetodi ühekordne nihe, mitte müra: samade sisendite järjestuse muutmine täielikus ühendamises muutis 159 toorfailist koosneva valimi korral harusid maksimaalselt 5 võrra 10 838-st. Katvuse ratchet ei liigu selle tõttu: `coverage.branches` (baas 65,08, suund üles) ebaõnnestub ainult languse korral ning `--require-tighten` on soovituslik, samal ajal kui `_policy.requireTighten` on `false` (kiirusefaas). Baasi mõõdab väljalase uuesti, mitte see muudatus.

**Kuidas üleminek otsustati.** Kuni üleminekuni töötas shardi-põhine ühendamine tõmbetaotlustel varirežiimis täieliku ühendamise kõrval ning `scripts/ci/compare-v8-coverage-shadow.mjs` võrdles neid (artefakt `coverage-shadow-compare`, säilitati 14 päeva). Selle `acceptable` nõudis samuti, et harusid kokku jääks mõõdetud järjestusmüra piiridesse (0,05% võrdlusväärtusest), mida eespool kirjeldatud pesastuserinevus konstruktsiooni tõttu ületab, seega on ülemineku kriteerium `equivalent`: samad sisendid, skriptid, funktsioonid ja lähtekaardid, sama arv iga nihke korral ning identsed laused, read ja funktsioonid. Täielik ühendamine
(`prepare`, mida `select-v8-coverage.mjs` endiselt kasutab, kui liiki pole nimetatud) ja võrdlus jäävad kohalikuks kasutuseks: ühenda samad pitseeritud toorartefaktid mõlemal viisil ja võrdle.

**Teadaolev piirang.** Partial ei sisalda teisenduse tõendeid, seega ei saa `combine` projitseerida ühe shardi lähtefaili paigutust teisele: see keeldub kohe partialidest, mis ühendati erinevate checkout-juurte all (`partial-checkout-roots-differ`). Hostitud runnerid teevad checkout' ühe tee alla, seega seal olevad shardid ei erine. Hoidla muutuja, mis saadab tõmbetaotluse testishardid isemajutatud pesadesse (välja lülitatud alates 2026-10-28), käivitab need erinevate teede all: sisselülitatuna ebaõnnestub iga sellise tõmbetaotluse Coverage-töö selle keeldumisega, kuni partialid hakkavad neid tõendeid sisaldama (`docs/ops/RUNNER_BOX.md`).

On teada üks juhtum, mis muudab täitmiste arvu: funktsioonitaseme näidis (ploki üksikasjad puuduvad), mis sisaldab arvu. V8 annab funktsioonid ilma ploki üksikasjadeta teada ainult siis, kui neid kunagi ei käivitatud, ning 171 tuhande päris funktsiooninäidise hulgas ei ilmunud ühtegi arvuga näidist; järkjärguline ühendamine säilitaks kahe esimese sellise näidise arvu, seega sõltuks tulemus sellest, millised näidised esimesena kohtuvad.

### Töö: `quality-extended`

Segatöö, millel puudub töö taseme `continue-on-error`: samm, mis edastab `--ratchet`, ebaõnnestub töö, kui võrreldes failiga `quality-baseline.json` tuvastatakse mõõdetud regressioon. Ainult `check:circular-deps` ja skanneri installisamm on soovituslikud (sammu taseme `continue-on-error: true`). Välised skannerid installitakse käsu `gh release download` kaudu; `check:secrets` jätab enda vahele (väljumiskood 0), kui gitleaks puudub, samal ajal kui `check:vuln-ratchet`, `check:workflows` ja `check:openapi-breaking` rakendavad mõõtmise puudumisel tõrke korral keelamist.

| Script                   | Validates                                                                                                                                                                                                                                              | Blocking                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `check:circular-deps`    | Ringliiduvused puuduvad (dpdm)                                                                                                                                                                                                                         | **Soovituslik**                                          |
| `check:bundle-size`      | Paketi suurus ei ületa piirangut; ka mõõtmatu suurus põhjustab tõrke                                                                                                                                                                                   | **Blokeeriv koos lipuga --ratchet**                      |
| `check:secrets`          | Saladuste skannimine (gitleaks) — jätab vahele, kui binaarfail puudub                                                                                                                                                                                  | **Blokeeriv koos lipuga --ratchet**                      |
| `check:vuln-ratchet`     | Sõltuvuste haavatavused (osv-scanner) ei halvene — `--ratchet` ebaõnnestub olekuga INCOMPLETE (väljumiskood 2), kui mõõtmist ei tehtud                                                                                                                 | **Blokeeriv koos lipuga --ratchet**                      |
| `check:workflows`        | Töövoo lintimine (actionlint + zizmor); puuduvad või rikkis skannerid, kehtetud aruanded või puuduv ratchet-alus põhjustavad oleku INCOMPLETE. Kehtivad leiud järgivad valitud range/soovituslikku/ratchet-poliitikat                                  | Käivitamine on nõutav; zizmori ratchet on CI-s blokeeriv |
| `check:openapi-breaking` | Avaliku API lepingu kontroll kinnitatud sündmuste commit'ide suhtes (PR-i merge-base, push'i eelnev commit, merge-group'i alus; ajastatud/käsitsi käivitamisel checkout'i esimene vanem); nõutud mõõtmise puudumine põhjustab turvalise ebaõnnestumise | **Blokeeriv koos lipuga --ratchet**                      |

### Töö: `docs-sync-strict`

Käivitub dokumentatsiooni- või koodimuudatuste korral lubatud PR-ides harusse `main` või `release/**`. Tõrke korral blokeerib ühendamise.  
`quality.yml`-i töö `docs-gates` käivitab nende muudatuste korral samuti `check:docs-all`.

| Script                         | Validates                                                                                                                                                                                                 | Blocking                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Metavärav, mis käivitab allolevad 6 alamväravat järjestikku                                                                                                                                               | Jah                           |
| ↳ `check:docs-sync`            | CHANGELOG-i ja OpenAPI versioonide kooskõla, ranged `llm.txt` peeglid, kui PR muudab juurt, ning täielikud peeglikontrollid väljalaskerežiimis                                                            | Jah                           |
| ↳ `check:docs-counts`          | Tekstis esitatud loendused (pakkujate arv, migratsioonide arv jne). Kaks režiimi: `pr` funktsiooniharudes, `release` mujal — vt allpool jaotist „Tuletatud väärtused“                                     | Jah                           |
| ↳ `check:env-doc-sync`         | Iga `.env.example`-is olev keskkonnamuutuja on dokumenteeritud dokumentatsiooni tabelis ja vastupidi                                                                                                      | Jah                           |
| ↳ `check:deprecated-versions`  | Tähistab versioonid, mis on selgesõnaliselt OmnileRoute'ile omistatud (3.6.x ja varasemad). Eirab kuupäevi.                                                                                               | Ainult koos lipuga `--strict` |
| ↳ `check:doc-links`            | Dokumentatsiooni sisemised Markdowni lingid viitavad olemasolevatele failidele (`[text]`/`(path)` kujul)                                                                                                  | Jah                           |
| ↳ `check:fabricated-docs`      | Dokumentatsioonis viidatud marsruudid, keskkonnamuutujad, CLI-käsud, hook'ide nimed ja failiteed on koodibaasis olemas. Lipuga `--strict` on kontroll range; ilma liputa lubatakse pehmet ebaõnnestumist. | Jah (CI-s `--strict` kaudu)   |
| `check:cli-i18n`               | CLI `t()` võtmed on failis `bin/cli/locales/en.json` olemas (mõlemas režiimis); pt-BR / zh-CN / zh-TW kooskõla failiga `en.json` ainult väljalaskerežiimis                                                | Jah                           |
| `check:openapi-coverage`       | OpenAPI spetsifikatsioon katab vähemalt tegelike marsruutide ratchet'i alampiiri                                                                                                                          | Jah                           |
| `check:openapi-security-tiers` | Failis `openapi.yaml` olevad turvataseme märkused on kooskõlas failis `routeGuard.ts` määratud klassifikatsioonidega                                                                                      | **Soovituslik**               |
| `check:openapi-routes`         | Iga tee failis `openapi.yaml` viitab tegelikule failile `route.ts` (hallutsinatsioonivastane kontroll)                                                                                                    | Jah                           |
| `check:docs-symbols`           | Iga `/api/...` viide failides `docs/**/*.md` viitab tegelikule failile `route.ts` (hallutsinatsioonivastane kontroll)                                                                                     | Jah                           |
| `i18n translation drift`       | `docs/i18n/**` peeglid võrrelduna failiga `.i18n-state.json` — PR-ides soovituslik (peegleid värskendatakse tõlkelaine käigus), push'i ja öise käivituse korral range                                     | **PR-ides soovituslik**       |

#### Tõlkepeeglid on tuletatud failid (PR-režiim vs väljalaskerežiim)

Tõlkevoor (`docs/i18n-*` / `chore/i18n-*`, sealhulgas ajastatud
`i18n-mirror-refresh.yml`) ja väljalaske värskendus kirjutavad tõlgitud peeglid ja faili `.i18n-state.json` ümber.
Funktsiooni-PR-id, mis muudavad juurfaili `llm.txt`, salvestavad samuti selle mehaanilised koopiad. Peegliväravad
lahendavad oma režiimi `scripts/check/lib/gateMode.mjs` kaudu selles järjekorras: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, seejärel Actionsi sündmus. Kohalikud käivitused kasutavad vaikimisi `release`-režiimi.

- `check:docs-sync` käivitab kõik kontrollid väljalaskerežiimis. PR-režiim kontrollib package.json/OpenAPI
  versioone, juure CHANGELOG-i pealkirju ja asendatud dokumente. Haru, mis on `config/quality/derived-paths/*.json`
  failis tõlke kirjutajana määratud, käivitab mõlemad peeglikontrollid rangelt. PR, mis muudab faili
  `llm.txt` või selle koopiaid, käivitab range `llm.txt`-kontrolli, ning PR, mis muudab tõlgitud CHANGELOG-i
  peegleid, käivitab range CHANGELOG-i kontrolli. Mõlemad dokumentide tööülesanded kasutavad Actionsi PR-i
  merge-commit'i esimest vanemat diff-i baasina. Kui PR muudab juurfaili `llm.txt`, käivita
  `node scripts/i18n/sync-llm-mirrors.mjs` ja salvesta selle väljund koos juurmuudatusega. Teiste
  PR-ide puhul lubab kooskõlakontroll päritud `llm.txt`-i erinevust, kui kõik peeglid on olemas,
  säilitavad oma `---` eraldaja ning sisaldavad kas juure sisu või sisu, mida enamik peegleid jagab.
- `check:pr-derived-paths` lubab need mehaanilised koopiad koos juurfaili `llm.txt` muudatusega, kui
  salvestatud koopiad vastavad baasversioonidest kopeerija väljundile, sealhulgas nende lokaadi päistele.
  Teised tõlked järgivad olemasolevaid tuletatud perekonna reegleid.
- Eel-kommiti konks käivitab `check-docs-sync.mjs --mode=pr`, sest tavaline kohalik käivitus kasutab vaikimisi
  väljalaskerežiimi, milles baasilt päritud aegunud peegel blokeeriks kõik järgmised kommid kuni tõlkevooru
  käivitumiseni. Sama reegel kehtib kõigile Husky konksu käivitatud režiimiteadlikele väravatele: konks edastab
  `--mode=pr` ja väljalaskerežiimis käivitused annavad range otsuse.
- Peegli sisu ühiktestid (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — väljalaskerežiim kontrollib iga lokaati. PR-režiim kontrollib ainult peegleid, mis on
  `.i18n-state.json` järgi ingliskeelse lähtetekstiga ajakohased (kogu faili räsi või selle jaotise salvestatud
  jaotiseräsi, mille test fikseerib), ning jätab aegunud peeglid koos põhjusega vahele. `target_hash` päritolu
  kontrollid käivituvad mõlemas režiimis iga lokaadi puhul. Värskus on `## ` jaotise põhine ning ühik
  `run-translation.mjs` arvutab räsid; pikk jaotis (selle faili väravate loend moodustab sellest umbes poole)
  tähendab, et iga selle muutmine jätab need peeglid aegunuks ja PR-režiimi kontrollid jätavad need järgmise
  vooruni vahele. Ankur, mida ingliskeelne lähtetekst enam ei sisalda, langeb tagasi kogu faili võrdlusele.
- `i18n translation drift` — PR-ides soovituslik, push-i, öise käivituse ja väljalaske lõikamise korral range,
  et aegunud peegel ei saaks väljalaskesse jõuda.

`scripts/i18n/sync-llm-mirrors.mjs` (eksporditud ka kui `syncLlmMirrors()`, koos lipuga `--dry-run`)
kirjutab `llm.txt`-i peeglid ümber PR-is, mis muudab nende lähteteksti. Ka väljalaske värskendus,
tõlkevoor ja ajastatud `i18n-mirror-refresh.yml` käivitavad selle. Ajastatud värskendus tuvastab päritud
erinevuse kuiva käivitusega ja sünkroonib koopiad enne `check:docs-all`-i.

Kaksteist README SVG-d kataloogis `docs/diagrams/` on genereeritud (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` genereerib need kõik uuesti). Igal neist on baitide võrdluse ühiktest
(`tests/unit/docs/readme-*-svg.test.ts`, töö `test-unit`), mis väljalaskerežiimis ebaõnnestub, kui
salvestatud fail on aegunud; PR-is hindab `check:generated-artifacts` SVG-d, mida PR muudab, ning baasi
erinevus jäetakse väljalaske värskenduse lahendada (vt [Genereeritud failid ja väljalaskes kirjutatud tuletatud baasjooned](#generated-files-and-derived-baselines-written-at-release)) — ja `check:docs-counts` loeb kanoonilised numbrid nende
`<text>`-sõlmedest — mistõttu kontuurimise samm jätab iga kontuuritud stringi failis nähtamatu `<text>`-ina.
SVG kanooniliste numbrite kontroll loeb faile, mis on loetletud muutujas
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, lisaks `public/images/tier-flow-dark.svg` ja `tier-flow-light.svg`;
väited tasuta igaveseks, kataloogikirje, korduva kogumi ja hindamistegurite kohta loevad samuti faile
`promise-pillars.svg`, `free-tier-budget.svg` ja `strategies-grid.svg`. Nende
genereeritavate diagrammide joonistatavad loendurid (pakkujate koguarv, MCP tööriistad,
marsruutimisstrateegiad, igavesti tasuta pakkujad jne) pärinevad faktide hetktõmmisest
`docs/reference/derived-facts.json` mooduli `scripts/docs/readmeFacts.mjs` kaudu, mitte literaalidest,
seega diagrammi uuesti genereerimine mis tahes harus taastoodab salvestatud faili.
`free-tier-budget.svg` joonistab oma read samast hetktõmmisest (`code.freeTierBudget`, faktikontrolli
salvestatud kataloogi kokkuvõte), mistõttu muudatus `FREE_MODEL_BUDGETS` jõuab järgmise värskendusega
kaardile, selle asemel et CI punaseks muuta.

### Tuletatud väärtused: `pr` ja `release` väravarežiimid

Funktsiooni-PR ei kirjuta kunagi väärtust, mis sõltub baasi olekust: pakkujate, migratsioonide,
MCP-tööriistade ja strateegiate loendurid, README SVG-de numbrid ega faktide hetktõmmis. Üks samm
arvutab need kõik uuesti: `npm run release:refresh-derived`, mida käivitavad väljalase ja öine
tuletatud väärtuste värskendus-PR. Seega **on baas väljalasete vahel kavakohaselt aktiivsest koodist
maas** ning värav või test, mis võrdleks puud, aktiivse koodiga, muutuks punaseks igas PR-is pärast
seda, kui sõsar-PR lisas pakkuja. Tuletatud väärtusi hindavad väravad töötavad seetõttu ühes kahest
režiimist, mille lahendab `scripts/check/lib/gateMode.mjs` (esimene vaste võidab):

1. käsureal `--mode=pr|release`;
2. keskkonnamuutuja `OMNIROUTE_GATE_MODE` (`pr` või `release`);
3. automaatselt GitHub Actionsi sündmuse põhjal: `pull_request`, mille head ei ole `release/v*`,
   `merge_group` või tõuge harusse `omni-queue/**` → `pr`; kõik muu (tõuge, ajakava,
   dispatch, väljalaske-PR `release/v* → main`, mis tahes kohalik käivitus) → `release`.

Mille korral `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) kummaski režiimis ebaõnnestub:

| Režiim    | Ebaõnnestub                                                                                                                                                                                                                                                                                                                                                                                                                                 | Vajab jooksvaid fakte |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Iga kontroll, range võrdsus puust kogutud faktidega (väravakontrolli senine käitumine): aegunud loendus, versioon, katvuse alampiir või SVG-number on STRICT-hälve                                                                                                                                                                                                                                                                          | Jah                   |
| `pr`      | Ainult muudatusest tulenev, võrrelduna PR-i baasiga ja kasutades samu väiteekstraktoreid: (1) hallatav väärtus, mida baasis selle kontrolli ja faili puhul ei olnud ("PR muutis hallatavat numbrit — taasta rida baasi tekstile"); (2) nõutav väide, mis oli baasis olemas, kuid puudub head'is. Fakte mittevajavad sisuinvariandid töötavad nagu väljalaskerežiimis; ainult väljalaskele mõeldud kontrollid loetletakse ja jäetakse vahele | Ei                    |

Agendi juhiste failid ei sisalda üldse tuletatud loendusi: `AGENTS.md`, `llm.txt` (ja selle
`docs/i18n/*/llm.txt` koopiad), bs-i `AGENTS.md` fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` ja kõik `skills/*/SKILL.md` viitavad lähteallikale (näiteks
`ROUTING_STRATEGY_VALUES` failis `src/shared/constants/routingStrategies.ts`) ning käsule
`npm run facts`. Invariant "No derived counts (agent-instruction file …)" ebaõnnestub kummaski
režiimis seal leitud loenduse korral (pakkujad, migratsioonid, MCP-tööriistad ja skoobid,
marsruutimisstrateegiad, hindamistegurid, režiimipaketid), mistõttu väljalaske värskendus ei pea
kunagi juhiste faili ümber kirjutama.

`pr`-režiimis võivad kirjutajaharud hallatavaid väärtusi muuta: `chore/derived-*` (öine
värskendus-PR), `release/v*` ning tõlkelained `docs/i18n-*` ja `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Järjekorrapartiisid (`merge_group`, Mergify mustandid,
`omni-queue/**`) uuesti ei hinnata: need liidavad PR-id, mida värav kontrollis juba ükshaaval.

Väljumiskoodid: `0` puhas · `1` STRICT-hälve (või pehme hälve koos lipuga `--strict`) või hallatava
väärtuse rikkumine · `2` taristu — koodifakte ei õnnestunud koguda (tsx-sond ebaõnnestus või
aegus; ajalõppu määrab `OMNIROUTE_FACTS_TIMEOUT_MS`, vaikeväärtus 600000 ms) või CI-s ei
õnnestunud PR-i diffi baasi lahendada. Väljumiskood 2 ei tähenda kunagi dokumentatsiooni lahknevust:
käivitage töö uuesti või parandage keskkond.

Kus kumbki režiim töötab:

| Kus                                                                                                      | Režiim                                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funktsiooni PR — `ci.yml` töö `docs-sync-strict`, `quality.yml` samm „Docs accuracy“                     | `pr` (automaatne); töö edastab baasi väärtusena `BASE_SHA` ja kontrollib välja parameetriga `fetch-depth: 2`                                                                                                                       |
| `merge_group`, `omni-queue/**` kandidaadid, ühendamisrongi täielik kontrollide loend                     | `pr`                                                                                                                                                                                                                               |
| Väljalaske PR (`release/v* → main`), tõuked, ajastatud ja käsitsi käivitused                             | `release`                                                                                                                                                                                                                          |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                             | HARD-üksused käitatakse väärtusega `OMNIROUTE_GATE_MODE=pr` („kas baas põhjustas probleemi?“); DRIFT-üksus `derived-refresh` käivitab `npm run release:refresh-derived -- --check` (range vaade, ei ava kunagi baasipunast olekut) |
| Release (`/generate-release` etapid 0a ja 1; oskuse ühendamine on eraldi omaniku heakskiidetud muudatus) | `npm run release:refresh-derived` kirjutab tuletatud failid; väljalaske PR-i enda kontrollid käitatakse seejärel `release`-režiimis                                                                                                |
| `nightly-derived-refresh.yml` (iga päev, kõrgeim `release/vX.Y.Z`, release-freeze'i ajal vahele jäetud)  | `npm run release:refresh-derived -- --profile=nightly`; erinevuse korral jätab alles ÜHE avatud PR-i harust `chore/derived-refresh`; ei ühenda seda kunagi                                                                         |

Selle taga olevad käsud:

- `npm run facts` kuvab iga tuletatud arvu JSON-vormingus (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` kuvab ühe väärtuse, `--snapshot` loeb kinnitatud hetktõmmist aktiivse puu asemel. Kui fakte ei saa koguda, väljub käsuga 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) arvutab tuletatud failid ühe läbimisega uuesti järgmises järjekorras (sammu ID-d `--only=` jaoks): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (hetktõmmis), `docker-pulls`, `numbers`
  (loenduste kontrolli ümberkirjutusplaan rakendatakse dokumentatsioonile ja kantakse seejärel nende `docs/i18n/` peegeldistesse),
  `readme-diagrams`, `skills` (genereeritud `SKILL.md`), `e2e-timings` (jäetakse vahele, kuni puu sisaldab funktsiooni
  `syncE2eTimings`), `ui-keys` (eemaldab võtmed, mille `en.json` on välja jätnud, ning koos
  `--rewritten-since=<ref>` — vaikeväärtus `origin/main` — lisab uuesti ingliskeelsed väärtused, mis kirjutati ümber pärast viimast väljalaset; väärtused tõlgitakse samas käivituses keskkonnas või `.env`-is konfigureeritud taustsüsteemi abil (`OMNIROUTE_TRANSLATION_*`, loetakse ainult neid võtmeid) või Google'i mootori abil. Taustsüsteemi puudumisel ei kirjuta see kunagi `__MISSING__` markereid: väljalaskeprofiil ebaõnnestub, öine käivitus jätab võtmed vahele ja `--allow-untranslated` kirjutab need meelega), `llm-mirrors` ja `verify-generated` (pärast kirjutamist peavad `check:generated-artifacts`
  ja `check:agent-skills-sync` release-režiimis läbima; `--check` korral ja siis, kui `--only`
  jätab selle välja, jäetakse see vahele; tõrke korral on väljumiskood 2). Samm
  `changelog` on lubatud valikuliselt (`--with-changelog`, ainult release-profiilis). `--profile=nightly`
  ei puuduta kunagi versiooniväidet. Koos `-- --check`-iga ei kirjutata midagi ning väljutakse koodiga 1, kui mõni fail muutuks või hallatav väärtus vajaks käsitsi muutmist (loetletakse mõlemad); taristu tõrke korral on väljumiskood 2. `--json` kuvab tulemuse JSON-vormingus. Samm `docker-pulls` liidab
  Docker Hubis olevate `diegosouzapw/omniroute` ja `cheaperinference/omniroute` tõmbamiste arvud ning kirjutab
  vormindatud märgise faili `docs/badges/docker-pulls.json`. `--check` korral jäetakse samm vahele ja
  värskendamine jätkub olemasoleva märgisefailiga muutmata kujul, kui Docker Hubi päring ebaõnnestub.
- `docs/reference/derived-facts.json` on viimati kasutatud faktide värskenduse hetktõmmis. Seda kirjutab ainult värskendus. README SVG-generaatorid loevad seda ja PR-i ajal võrdlevad ühiktestid kinnitatud dokumentatsiooni ning genereeritud faile sellega — mitte aktiivse koodiga. Komplekti ainus aktiivse koodi võrdlus on „väljalaske värskendus sulgeb tsükli“ failis
  `tests/unit/check-docs-counts-sync.test.ts`: aktiivsete faktide korral ei jäta mälus rakendatud värskenduse ümberkirjutusplaan alles ühtegi teatamata STRICT-hälvet ning uus planeerimine ei muuda midagi.

Kohalikuks taasesitamiseks (kohalik käivitus kasutab vaikimisi `release`-režiimi):

```bash
npm run check:docs-counts                                       # release: range, aktiivsed faktid
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # mille alusel funktsiooni PR-i hinnatakse
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # mida väljalase ümber kirjutaks
```

Ilma lahendatava baasita (puudub `BASE_SHA`/`BASE_REF` ja kohalik `origin/release/v<version>`) kuvab kohalik
`pr`-käivitus hoiatuse ja jätab erinevuse kontrollimata, selle asemel et ebaõnnestuda.

### Töö: `i18n-ui-coverage`

| Skript                            | Valideerib                                                                                                                                                                                                | Blokeeriv                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n-võtmete katvus on ≥ 65%                                                                                                                                                                           | Jah (mõlemas režiimis)        |
| `check:ui-icu`                    | Iga UI kataloogi iga sõnum kompileerub `IntlMessageFormat` abil                                                                                                                                           | Jah (mõlemas režiimis)        |
| `check-ui-value-drift` (inline)   | Ümberkirjutatud ingliskeelne **väärtus** ei jäta maha aegunud tõlget                                                                                                                                      | Jah (ainult release-režiimis) |
| `check-new-key-coverage` (inline) | **Uus** ingliskeelne võti on tõlgitud igas lokaadis — marker `__MISSING__:` lükatakse tagasi                                                                                                              | Jah (ainult release-režiimis) |
| `check-key-completeness` (inline) | Iga UI kataloog (ja `--catalog=cli` korral iga CLI kataloog) sisaldab täpselt oma `en.json`-i võtmekomplekti; `pr`-režiimis võrreldakse iga PR-i muudetud kataloogi merge base'i sama kataloogiga         | Jah (mõlemas režiimis)        |
| `check-translation-ratio`         | Lokaadipõhine tegeliku tõlke suhe (ingliskeelsega identne / kohatäide / puuduv väärtus väljaspool lubatud loendit) ei tohi ületada faili `config/quality/i18n-translation-baseline.json` väärtust + lõtku | Jah (ainult release-režiimis) |

Vajab `fetch-depth: 0` — väärtuste aegumise kontroll võrdleb faili `en.json` merge base'iga.

**Kaks režiimi (alates 2026-11-13).** Funktsiooni-PR lisab või kirjutab võtmeid ümber failis `en.json` (ja
`bin/cli/locales/en.json`) ega puuduta ühtegi muud lokaati; `check:pr-derived-paths` (töö
`pr-test-policy`, perekond `config/quality/derived-paths/translation.json`) nurjab funktsiooni-PR-i, mis
seda teeb. Muud lokaadid viiakse lõpule kord väljalaske kohta `release:refresh-derived` abil, mis kutsub
failis `scripts/i18n/sync-ui-keys.mjs` funktsiooni `syncUiKeys()` (lisab puuduvad võtmed, kärbib eemaldatud võtmed,
märgib ümberkirjutatud ingliskeelsete väärtuste tõlked `rewrittenSinceRef` abil ja tõlgib need), või
tõlkelainena. Kontrollid loevad režiimi failist `scripts/check/lib/gateMode.mjs`: `pr`-režiimis (funktsiooni-PR-id,
`merge_group`, `omni-queue/**`) prindivad ülaltoodud release-režiimi kontrollid `SKIP reason=pr-mode` ja lõpetavad
töö olekuga 0; `release`-režiimis (väljalaske-PR, tõuked harusse `main`, `workflow_dispatch`, kohalikud käivitused)
on need endiselt ranged ning väljalaske-PR-il saavad diffiteadlikud kontrollid väärtuse `BASE_REF=origin/main`, et
hinnata iga tsükli jooksul lisatud või ümberkirjutatud võtit. Funktsiooni-PR-i otsust saab kohapeal eelvaadata
argumendiga `--mode=pr`.

PR-i, mis muudab `pr`-režiimis endiselt lokaadikatalooge (tõlkelaine, väljalaske värskendus, ainult tõlget puudutav parandus),
ei jäeta vahele: `check-key-completeness` hindab iga muudetud kataloogi selle sama kataloogi suhtes merge base'is
(`scripts/i18n/lib/touched-catalogs.mjs`) ning nurjub, kui kataloogist on kadunud võti, mida `en.json`-is pole,
tegelik tõlge on muutunud markeriks `__MISSING__:` või ingliskeelseks tekstiks või väärtus ei interpoleeri enam
ingliskeelse stringi kohatäiteid/märgendeid, mida PR ei puudutanud. PR-is uus kataloog peab sisaldama kogu `en.json`-i
võtmekomplekti. See katab puudutatud kataloogide puhul selle, mida näeksid suhte- ja CLI-pariteedi kontrollid.

Lokaadipariteedi üksusetestid (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) järgivad samu režiime faili `tests/_helpers/localeParityMode.ts` kaudu: `pr`-režiimis
jätavad need võtmepariteedi väited vahele ja jätavad väljalaske värskendusele nende võtmete kohatäitepariteedi,
mille ingliskeelset väärtust muudeti pärast merge base'i (kõik võtmed juhul, kui üksusetestide töö madala sügavusega
checkout ei suuda seda lugeda). See abifunktsioon on **ainus** lubatud režiimist sõltuv vahelejätmine:
`check:test-masking` loendab `.skip(` ja `{ skip: true }`, kuid mitte selle tagastatavat arvutatud väärtust
`{ skip: "<reason>" }`, seega fikseerib `tests/unit/locale-parity-mode.test.ts` loendi testidest, millel on lubatud
seda kasutada — ühe lisamine sellesse loendisse on läbivaadatud muudatus.

#### `check-ui-value-drift` — aegunud tõlgete kontroll

Tabab ühe i18n-regressiooni, mida teised kontrollid ei suuda struktuurselt märgata: ingliskeelne väärtus kirjutatakse
ümber, kuid eelmisest ingliskeelsest väärtusest tuletatud tõlked jäävad muutmata, mistõttu mitte-ingliskeelsed
kasutajad loevad edasi enesekindlalt sõnastatud, kuid nüüdseks valesti olevat teksti.

See võeti päriselt kasutusele. `oauthModal.googleOAuthWarning` kirjutati ümber, kui Antigravity
sisselogimisabiline lisandus (#5203); **39 lokaati 43-st** jätsid alles teksti, mis palus kasutajatel „kopeerida
täielik URL ja kleepida see allpool” — voog, mida selle teenusepakkuja puhul ei ole võimalik lõpule viia. See
jäi märkamatuks kuni probleemini #8463, sest:

- `sync-ui-keys` täidab tagantjärele ainult võtmeid, mis on **puudu**, mitte aegunud võtmeid;
- `check-ui-keys-coverage` loendab võtme _olemasolu_, seega läheb aegunud tõlge arvesse kaetud võtmena;
- `check-translation-drift` jälgib dokumentatsiooni peegleid `docs/i18n/<locale>/**.md` —
  see ei loe faile `src/i18n/messages/*.json`. See käivitatakse töös `docs-sync-strict`: PR-idel nõuandvana,
  tõukamisel ja öises käivituses rangelt; tõlkelaine värskendab peegleid, mitte funktsiooni-PR-i.

**Erinevusteadlik, mitte baasjoonele tuginev.** See võrdleb ühendamisbaasi faili `en.json`
tööpuuga; iga võtme puhul, mille ingliskeelne väärtus muutus, on iga lokaat, mis sisaldab endiselt
muutmata tõlget, aegunud. See **külmutab teadlikult olemasoleva võla** — erinevusest
ei saa tuvastada, millisest vanast ingliskeelsest tekstist pärineb kaua olemas olnud tõlge, mistõttu kontroll
hindab ainult seda, mida praegune muudatus puudutab. Alternatiiv (võtmepõhine räsi baasjoon) nõuaks
umbes 600 KB suurust genereeritud faili, mis on 3× suurem kui suurim olemasolev baasjoon ja muutuks iga i18n-i PR-iga.

Selle kontrolli läbimiseks on kaks võimalust:

1. värskendada mõjutatud tõlkeid või
2. määrata nende väärtuseks `__MISSING__:<new english>` — käitussüsteem väljastab seejärel parandatud ingliskeelse teksti
   (`src/i18n/request.ts::deepMergeFallback`, #7258) ja võti lisatakse tõlkejärjekorda.

Kui stringi **tähendus** muutus, eelista **võtme ümbernimetamist**: uus võti ei saa
pärida aegunud tõlget. Seda mustrit kasutati muudatuses #8463.

```bash
npm run i18n:check-value-drift          # range (seda käitab CI)
npm run i18n:check-value-drift:warn     # ainult aruanne
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Lõpetab koodiga 0 ja väljundiga `SKIP reason=base-unresolved`, kui baaskataloogi ei saa lugeda (pindmine
kloon ilma baasviiteta), järgides kontrolli `check-openapi-breaking` käitumist. Ainult väljalaskerežiimis: funktsionaalsuse PR
kirjutab ingliskeelse teksti ümber ja piirdub sellega; väljalaske värskendus märgistab maha jäänud tõlked
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, sama `findStaleTranslations`).

### Töö: `i18n`

Täielik i18n-i valideerimismaatriks (üks töö lokaadi kohta). Kogu töö on soovituslik.

| Skript                          | Valideerib                      | Blokeerimine                                          |
| ------------------------------- | ------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | Tõlke täielikkust lokaadi kohta | **Soovituslik** (`continue-on-error: true` kogu tööl) |

### Töö: `pr-test-policy`

Käivitatakse ainult tõmbetaotluste puhul.

| Skript                 | Valideerib                                                                                                                                                 | Blokeerimine |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `check:pr-test-policy` | PR-id, mis muudavad tootmiskoodi kaustades `src/`, `open-sse/`, `electron/` või `bin/`, peavad lisama või värskendama teste (range reegel #8)              | Jah          |
| `check:test-masking`   | Muudetud testifailid ei vähenda väidete netoarvu ega lisa tautoloogiaid `assert.ok(true)`                                                                  | Jah          |
| `check:pr-evidence`    | PR-i kirjeldus viitab muudatuse testi-/VPS-tõenditele (automatiseerib range reegli #18, otsides PR-i tekstist vasteid — habras, vt tegemata tööde loendit) | Jah          |

### Töö: `test-vitest`

Käivitatakse pärast tööd `build`. Tõrke korral blokeerib ühendamise.

| Komplekt         | Valideerib                                                        | Blokeerimine                                                                                                      |
| ---------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-server (110 tööriista), autoCombo, vahemälu — Vitesti käitaja | Jah                                                                                                               |
| `test:vitest:ui` | Kasutajaliidese komponentide testid — Vitesti käitaja             | **Blokeeriv** — olemasolevad tõrked on failis `vitest.config.ts` sõnaselgelt välistatud; uued tõrked nurjavad töö |

### Töö: `test-doc-pinned`

Käivitatakse tõmbetaotluse puhul, mis ei sisalda koodi, kuid muudab dokumente või sõnumikatalooge
(`code != 'true'` ja `docs == 'true'` või `i18n == 'true'`). Tõrke korral blokeerib ühendamise
(vastuvõtutingimus `pr-without-code`, mis peegeldab töö tingimust `if`).

Selline PR jätab ühiktestide, Vitesti ja integratsioonitestide tööd vahele, kuid mõned testid loevad dokumenti või
kataloogi failina (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Kuni 2026-11-28 käitati neid ainult omni-queue-paketis, kus neist ühe
rikkunud dokumentatsiooni-PR muutis kogu paketi punaseks.

| Skript                                        | Tegevus                                                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Loetleb jälgitavad testifailid, mis nimetavad muudetud dokumenti või kataloogi või neid sisaldavat kataloogi                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Käitab seda loendit failist `package.json` loetud käskudega `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` ja `test:vitest:ui` |

Muudetud failid loetakse tõmbetaotluse ühendamiskommitist, võrreldes esimest vanemat
ühendamisega (`git diff --name-only --no-renames HEAD^1 HEAD`): see näitab, mida PR muudab baasharu
tipu suhtes, koos ümbernimetamise mõlema teega. Töö ei nimeta ühtegi sündmuse SHA-d ega hangi midagi ning nurjub,
kui väljavõte ei ole kahe vanemaga ühendamiskommit.

Test nimetab faili teeliteraali, impordi (suhtelise või aliase `@/` või
`@omniroute/open-sse/` kaudu) või interpolatsiooniga malli abil, mille staatiline kataloog
läheb arvesse (`docs/i18n/${locale}/...` nimetab kataloogi `docs/i18n`). Järgitakse ühe taseme jagu abimooduleid:
kataloogis `tests/` või `scripts/` asuv testiväline moodul, mis nimetab muudetud faili, seob iga testi, mis
selle impordib või nimetab selle teed. Valik eelistab kahtluse korral testi käivitamist. Fail, mida ükski
selle töö testikomplekt ei kogu (e2e-spetsifikatsioon või alampaketi test), loetletakse töö kokkuvõttes
ja seda ei käitata.

Tühi valik lõpetab töö enne mis tahes installimist. Kui diff sisaldab koodi, jäetakse töö vahele: unit-, Vitest- ja integratsioonitööd käivitavad kõik testid.

Mida valik endiselt näha ei suuda ja mis seetõttu käivitatakse endiselt ainult pakktöös:

- dokument, milleni jõutakse kahe või enama abimooduli kaudu (abimooduli abimoodul);
- dokument, mida loeb testiga käivitatud skript, ilma et skripti teed nimetataks literaalina, või moodul kaustas `src/` või `open-sse/`, mille test impordib.

### Öised töövood (ajakava alusel, nõuandvad)

Need käivituvad cron-ajakava alusel (ja `workflow_dispatch` kaudu), mitte kunagi PR-ide korral. Kõik need on nõuandvad.

| Töövoog                | Valideerib                                                                                                                                                                             | Blokeeriv    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | fast-check-i omadustestid juhusliku seemne ja suure käivituste arvuga                                                                                                                  | **Nõuandev** |
| `nightly-resilience`   | kuhjuva kuhjamälu piirang, kaose tõrjesüst ja k6 koormus-/kestvustest                                                                                                                  | **Nõuandev** |
| `nightly-llm-security` | promptfoo süstikaitse (blokeeriv režiim) + garak-i sondid (jäetakse teenusepakkuja saladuseta vahele)                                                                                  | **Nõuandev** |
| `nightly-schemathesis` | OpenAPI lepingu fuzzimine (schemathesis) töötava OmniRoute'i vastu, kasutades faili `docs/openapi.yaml` — toob esile spetsifikatsiooni rikkumised / käsitlemata 500 vead (etapp 8 B.4) | **Nõuandev** |
| `nightly-mutation`     | Strykeri mutatsioonitestimise skoor kiirete unit-testide rajal — ellujäävad mutandid toovad esile nõrgad kontrollväited                                                                | **Nõuandev** |
| `nightly-compat`       | Node'i mootori ühilduvusmaatriks toetatud `engines.node`-i vahemike lõikes                                                                                                             | **Nõuandev** |

Jõudluse baastasemed (kuhjamälu, TTFB, järgu koostamise aeg) salvestatakse, kuid nende alusel ei blokeerita: vt [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Velocity-faas (2026-08-30 → v4.0 LTS): iga baastaset leevendati 20%

Omaniku otsus (2026-08-30): kuni v4.0 modulariseerimiseni on väljalaske kiirus olulisem
kui võlataseme hoidmine. Iga **numbriline** lävend lähtestati auditeeritavas ühekordses
etapis 20% võrra leebemaks ning faas on deklareeritud failis `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Muudatus                                                                                                                                                                                                                                    | Asukoht                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — mida väiksem, seda parem loend korrutati 1,2-ga, mida suurem, seda parem protsent jagati 1,2-ga (katvuse alampiir 60 säilitati, `eslintErrors` jääb väärtusele 0, `eslintWarnings` 0 → fikseeritud summutuste arvu 20%) | `quality-baseline.json` (märkus `_relax_velocity_2026_08_30` loetleb kõik enne → pärast väärtused)     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, iga `frozen[*]` / `testFrozen[*]` rea lävend korrutati 1,2-ga                                                                                                                                                             | `file-size-baseline.json`                                                                              |
| faili- / TS-koodi-põhised loendid korrutati 1,2-ga                                                                                                                                                                                          | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` muutub soovituslikuks, kui `_policy.requireTighten === false`                                                                                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| igaöine `bank-ratchet-shrinks` peatub (see talletaks mõõdetud vähenemise ja tühistaks varuruumi)                                                                                                                                            | `.github/workflows/nightly-release-green.yml`                                                          |

Lubatud loendid (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **ei ole** eelarved ja neid ei muudetud. Läbimise/ebaõnnestumise poliitikaväravad (saladused, SQL-reeglid,
dokumentatsiooni/keskkonna leping, i18n-i võrdsus, ühiktestid) on muutmata — ebaõnnestunud test on endiselt ebaõnnestunud test.

**Tööriistad**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ühekordne
  leevendus (`scripts/quality/relax-baselines.mjs`); keeldub sama märkmega teist korda käivitumast.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  mõõdab iga numbrilist väravat CI-ga samal viisil ja kuvab iga värava allesjäänud varuruumi
  (`scripts/quality/baseline-headroom.mjs`). Igaöine `baseline-headroom` töö avaldab
  tabeli töövoo käivituse kokkuvõttes ning laadib oma JSON-i/Markdowni aruande üles nimega
  `baseline-headroom-<run_id>`, säilitades seda 90 päeva. Hoiatus- ja kriitilised read tuvastavad
  väravad, mis on oma ülempiirist 10% kaugusel või juba seda ületavad. Vaadake need aruanded üle kui
  varajane hoiatus eelarvete kulutamise kohta; uurige rikkuva värava `_rebaseline_*` märkmeid. Töö ei
  loo ega uuenda enam püsivat probleemi; #12149 säilitab varasemate aruannete ajaloo.

**Uue koodi režiim (Clean-as-You-Code) — alates 2026-08-30, ainult PR-i kiirtee**

`pull_request` sündmuste korral edastab `quality.yml` lipu `--base-ref <PR base SHA>` kontrollidele
`check:file-size`, `check:complexity-ratchets` ja `check:dead-code`. Kontrollide `check:complexity-ratchets` ja
`check:dead-code` puhul võrdleb värav HEAD-i ühises lähtepunktis oleva versiooniga, **piiratuna PR-i muudetud failidele**
(`scripts/check/newCodeMode.mjs`: ühine lähtepunkt materialiseeritakse ajutises
`git worktree`-is, ESLint/knip käivitatakse seal ja HEAD-is ning failipõhised loendid võrreldakse):

- **blokeeriv** — PR lisas muudetud failidesse tsüklomaatilisi/kognitiivseid rikkumisi või surnud eksporti
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` logis);
- **soovituslik** — globaalne kogus võrreldes fikseeritud baasjoonega. Päritud kõrvalekalle ei muuda
  süütut PR-i kunagi punaseks; kõrvalekalle fikseeritakse väljalaske kooskõlastamisel uuesti ning seda jälgib varuruumi töö.

`check:file-size` kasutab baasviidet oma tingimustel (`scripts/check/check-file-size.mjs`, #8522):
see kontrollib puus iga lähte- ja testifaili, loeb iga faili ridade arvu PR-i baasis käsuga `git show`
ning ebaõnnestub faili puhul ainult siis, kui see kasvab suuremaks oma baasjoone ülemmäärast
(`frozen` / `testFrozen` või `cap` / `testCap` baasjoonest välja jääva faili korral) ja baasversiooni
suurusest suurema väärtuseni. Seega ei muuda fail, milles baasversioonis oli kõrvalekalle, süütut PR-i
kunagi punaseks.

`check:boundary:ratchet` rakendab sama reeglit oma ainsale arvule
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR-sündmuste korral edastavad nii
`quality.yml` kiirkontrollid kui ka `ci.yml` lint-töö PR-i baas-SHA, baas-commit mõõdetakse
`git archive`-ekspordist ning PR ebaõnnestub ainult siis, kui selle
`open-sse → src` servade arv ületab väärtustest `metrics.boundaryOpenSseToSrc` ja baasil loendatud arvust suuremat. Baasi ülempiiri ületav kõrvalekalle teatatakse (`base drift herdado`), kuid süütut PR-i ei märgita kunagi ebaõnnestunuks; `push → main` säilitab absoluutse ülempiiri ning lahendamatu baas-SHA korral kasutatakse hoiatusega seda ülempiiri.

Omni-järjekorra kandidaat (push harusse `omni-queue/**`, vt [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))
saab sama käsitluse nagu pull request: mõlemad töövood edastavad kandidaadi baasi
(`needs.changes.outputs.candidateBase`) argumendina `--base-ref` ning `check:ts7-diagnostics-ratchet` käivitatakse
samuti selle vastu. Kahe uue koodi kontrolli puhul on võrdlusbaas see SHA ise, mitte ülemise
merge-commiti esimene vanem, seega hinnatakse iga paketi pull request’i.

`workflow_dispatch`-käivitustel, release’i rohelise oleku kontrollil ja öisel varuruumi-tööl puudub PR-i baas
ning need kasutavad absoluutset (globaalset) võrdlust. Katvus, dubleerimine ja tüübikatvus jäävad praegu globaalseks
(nende tööriistad ei loo failipõhist diff’i odavalt) — kandidaadid sama käsitluse jaoks.

**Etapi lõpetamine versioonis v4.0 (LTS = varasemast rangem, mitte „tagasi normaalsusse“)**

1. Puhtal `release/v4.0.0` tipil: `npm run quality:headroom --json` dokumenteerimiseks, seejärel
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, iga typecheck-kontrolli
   `--update` — iga baasjoon langeb mõõdetud väärtuseni.
2. Kustuta `quality-baseline.json`-ist `_policy` (aktiveerib uuesti `--require-tighten`-i ja öise
   pangastamise), taasta `THRESHOLD = 36` (või suurem) failis `check-openapi-coverage.mjs`.
3. Muuda piirangud mõõdetust rangemaks seal, kus modulariseerimine end ära tasus: faili suuruse `cap` tagasi väärtusele 1000
   (või 800), katvuse alampiirid +5, modulariseeritud pakettide surnud ekspordid väärtusele 0.

## Ratcheti lähtebaas (`quality-baseline.json`)

Ratcheti mootor (`scripts/quality/check-quality-ratchet.mjs`) loeb faili `quality-baseline.json`
ja võrdleb seda värskelt kogutud failiga `quality-metrics.json`. Iga mõõdik, mis halveneb
rohkem kui selle epsilon, põhjustab järgu nurjumise. Failis `ci.yml` käitatakse mootorit kaks korda
lähtebaasi eraldiseisvatel osadel: `--only coverage.` töös `test-coverage` ja `--except coverage.`
töös `quality-gate` (vt
[Katvuse ratchet töötab töös `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Praegu jälgitavad mõõdikud:

| Mõõdik                | Suund  | Tähendus                                |
| --------------------- | ------ | --------------------------------------- |
| `eslintWarnings`      | `down` | ESLinti hoiatuste arv ei tohi suureneda |
| `coverage.statements` | `up`   | Lausete katvus ei tohi väheneda         |
| `coverage.lines`      | `up`   | Ridade katvus ei tohi väheneda          |
| `coverage.functions`  | `up`   | Funktsioonide katvus ei tohi väheneda   |
| `coverage.branches`   | `up`   | Harude katvus ei tohi väheneda          |

Lähtebaasi uuendamiseks pärast tegelikku paranemist:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Lipp `--update` kirjutab praegused mõõdetud väärtused faili `quality-baseline.json`.
Paranemise talletamine on väljalaske-/öötöö, mitte funktsionaalsuse PR-i ülesanne: `--require-tighten`
(Faas 6A.5) põhjustab talletamata paranemise korral nurjumise ainult väljalaskerežiimis (push, schedule,
väljalaske-PR, kohalikud käitused). Funktsionaalsuse PR-is (`pr` kontrollrežiim) kuvatakse paranemine
teabena ja kontroll läbitakse; halvenemine põhjustab nurjumise mõlemas režiimis. Kiiruse faasis on see
kõikjal üksnes soovituslik (`_policy.requireTighten: false`). Vt
[Genereeritud failid ja tuletatud lähtebaasid](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-i ratchet: värskendamissagedus ja käsitsi käivitamine

**Ulatus.** Tõmbetaotluse korral (`CODEQL_RATCHET_SCOPE: auto` failis `ci.yml` → `quality-gate` ja
`quality.yml` → `lint-guard`) hindab kontroll seda, mida PR lisab: PR-i enda analüüsi
(`refs/pull/N/head`, tipukommimis) avatud CodeQL-i hoiatusi, mille hoiatuse number ei ole
baasharus avatud. Kontroll nurjub ainult siis, kui PR lisab vähemalt ühe hoiatuse ning baasharu
hoiatuste arv koos lisatud hoiatustega ületab väärtuse `metrics.codeqlAlerts.value`. See ootab
tipu analüüsi kuni `CODEQL_RATCHET_WAIT_SECONDS` sekundit (mõlemas töövoos 900; `--wait` on sellest
ülimuslik), küsitledes iga 60 sekundi järel. 5xx-vastuse korral proovitakse üks kord uuesti. Kui
analüüsi pole või esineb mõni muu API viga, kasutatakse allpool kirjeldatud väljalaske ulatust ja
sellest antakse logis teada. Kui baasharu on juba üle ülempiiri, kuvab PR-i ulatus PR-i kontrollis
PR-i nurjumist põhjustamata `::warning` annotatsiooni ("release over the CodeQL ceiling: N > M").
PR-i otsuse kohalikuks reprodutseerimiseks kasutage käsku
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kus väljalaske ulatus blokeerib.** Väljalaske ulatus võrdleb vaikeharu avatud hoiatuste arvu
ülempiiriga. See blokeerib ainult harusse `main` tehtavate push'ide korral: `ci.yml` ja `quality.yml`
käivituvad push'i korral ainult harude `main` ja `omni-queue/**` jaoks, samm kasutab omni-queue
kandidaadi korral seadet `continue-on-error` ning Release-Green salvestab selle DRIFT-üksusena, mis
ei ava kunagi base-red-olekut. Seega ei blokeeri üle ülempiiri olev väljalase enne harusse `main`
jõudmist midagi: kaks PR-i, millest kumbki lisab ühe hoiatuse 5 hoiatusega baasharule, läbivad mõlemad
kontrolli ning väljalase jõuab 7 hoiatuseni ilma nurjunud kontrollita; hilisemates PR-ides kuvatakse
ainult `::warning`. Valikuline `validate-release-green.mjs --codeql-hard` (vaikimisi väljas; omaniku
otsustada) muudab üle ülempiiri oleva mõõdetud arvu HARD-olekuks, avades seega liitmisi peatava
base-red-probleemi. Vahele jäetud mõõtmine jääb DRIFT-olekusse. Selle sisselülitamine failis
`nightly-release-green.yml` nõuab valideerimissammus ka õigust `security-events: read` ja muutujat
`GH_TOKEN`. Ilma nendeta jäetakse ratchet vahele ja üksus teatab "not measured".

Väljalaske ulatus loeb **hoidla olekut, mida värskendatakse ajakava alusel, mitte iga PR-i korral.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` tagastab
`state: configured`, `schedule: weekly`: see on GitHubi vaikeseadistuse skannimine, mitte iga push'i
analüüs. Tagajärg: pärast hoiatusi PARANDAVA PR-i liitmist loeb väljalaske ulatus endiselt vana,
suuremat arvu, kuni käivitatakse järgmine ajastatud skannimine. Avatud PR-e hinnatakse PR-i
ulatuses, mistõttu aegunud väljalaskearv ei muuda nende kontrolli enam nurjunuks.

**Käsitsi värskendamine**: `gh workflow run codeql.yml --ref release/vX.Y.Z` käivitab
analüüsi uuesti ja avaldab hoiatused mõne minuti jooksul uuesti. Lugege esmalt faili
`.github/workflows/codeql.yml` — selle päis selgitab, et see toetab ainult käivitust
`workflow_dispatch`, **sest see on vastuolus GitHubi „vaikeseadistusega“**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Päästikute `push`/`pull_request`/`schedule` taastamine nõuab esmalt **omaniku toimingut**:
Settings → Code security → CodeQL: Default → Advanced. Ärge lisage päästikut `schedule:` ilma
selle lülituseta — see tekitab ainult nurjuvaid käitusi.

**Kitsendage lähtebaasi pärast arvu vähenemist** — `node scripts/check/check-codeql-ratchet.mjs
--update` kirjutab uue mõõdetud arvu faili `quality-baseline.json` →
`metrics.codeqlAlerts.value`, et ratchet ei lubaks märkamatult halvenemist tagasi vana ülempiirini.
Praktiline näide (2026-09-02/03): PR #12502 parandas 7 tegelikku hoiatust
(13 → 6 mõõdetud avatud hoiatust); PR #12530 kitsendas fikseeritud lähtebaasi 11 → 6, et see vastaks
tulemusele; ülejäänud 6 hoiatust märgiti seejärel iga hoiatuse kohta esitatud põhjendusega eiratuks,
vähendades avatud hoiatuste arvu nullini.

**Eiramised on operaatori otsus (range reegel #14)** — ärge märkige CodeQL-i hoiatust kunagi
eiratud hoiatuseks ilma tehnilist põhjendust eiramiskommentaari lisamata: `won't fix`
ülesvooluprotokolli nõude korral, `used in tests` testifikstuuri korral, `false positive`
puhastusmehhanismi korral, mida CodeQL ei suuda tuvastada (pretsedent:
`docs/security/ERROR_SANITIZATION.md`).

---

## Testi korduspoliitika (WS5.4, v3.8.49)

Korduskäivitus kehtib iga käitaja kohta eraldi, mitte üldise reeglina — üldine korduskäivitus muudab tegelikud regressioonid
nähtamatuteks juhuslikeks tõrgeteks:

| Käitaja          | Poliitika                                                                                                                                                  | Miks                                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` ainult CI-s koos valikuga `trace: on-first-retry`                                                                                             | Brauseri/võrgu ajastus on tõepoolest mittedeterministlik; jäljega korduskäivitus muudab juhusliku tõrke diagnoositavaks artefaktiks |
| Vitest           | ÜLEMAAILMSET korduskäivitust EI OLE. Tõestatult juhuslikult tõrkuv test saab selgesõnalise testipõhise korduskäivituse (diffis nähtav, PR-is üle vaadatud) | Hoidla testide karantiiniloend jääb alles ega muutu läbipaistmatuks                                                                 |
| node:test (unit) | MITTE KUNAGI korduskäivitust                                                                                                                               | Juhuslikult tõrkuv ühiktest on testi viga — paranda see, ära käivita seda lihtsalt uuesti                                           |

Pärast juhuslike tõrgete telemeetria lisamist (WS5.2/5.3) seatavad SLO-d: tõrgete osakaal testi kohta <1%
(„paranda kohe“ lävi), läbimise määr konveieri kohta ≥95%. Valdkonna võrdlusväärtused —
kalibreerige need meie enda mõõtmiste põhjal ümber.

## Väljalasketaseme põrkmehhanismi nihe (WS5.5, v3.8.49)

Kui põrkmehhanism (faili suurus, keerukus, eslint-i hoiatused) halveneb PUHTA väljalaskeharu
tipus — st ühendamiste KOMBINATSIOON põhjustas regressiooni ja ükski PR eraldi ei taasesita
regressiooni oma harus — vastutab paranduse eest **üks kord väljalaskeharus väljalaskejuht**:
eelistada eraldamist/refaktoreerimist; lähtetaseme uuendamine on lubatud ainult koos dokumenteeritud
põhjenduskirjega. Ära kunagi lükka kombinatsioonist tulenevat nihet kaastöötaja PR-i kanda ega
uuenda lähtetaset iga PR-i kohta (see peidab tegelikud regressioonid). Esmalt erista põhjus:
taasesita ebaõnnestumine puhta tipu põhjal prooviks loodud worktree-s, enne kui eeldad, et selle põhjustas sinu PR.

## Genereeritud failid ja tuletatud baastasemed (kirjutatakse väljalaskmisel)

Plaan 2026-11-13 („tuletatud numbrid ja tekstid lahendatakse ainult väljalaskmisel”): funktsiooni PR muudab
**lähteandmeid** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, oskuste kataloogi,
tasuta taseme kataloogi ja uue e2e spetsifikatsiooni. See ei genereeri nendest lähteandmetest arvutatud faile uuesti
ega kanna mõõdetud täiustust baastasemesse. Need failid kirjutatakse ühe korra ümber väljalaske värskenduse
(`release:refresh-derived`) või öise värskendus-PR-i käigus. Enne seda sisaldas iga sõsar-PR omaenda
uuesti genereeritud koopiat ja läks järgmise ühendamisega konflikti (2026-11-13: 321 avatud
PR-ist 30 kirjutasid `PROVIDER_REFERENCE.md` ümber, 26–28 kirjutasid README-diagrammid ümber).

**Kontroll.** `check:pr-derived-paths` (töös `pr-test-policy`) ebaõnnestub funktsiooni-PR-i puhul, mis muudab
faili perekonnast `config/quality/derived-paths/`:

| Perekond    | Failid                                                                                                                                                                                                                                                            | Kirjutaja                                                                                                                                                                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; kaksteist genereeritud README SVG-d; `skills/*/references/**`; `SKILL.md`-failid, millel puudub kohandatud plokk | `release:refresh-derived` (faktid, docker-pulls), `node scripts/release/reach-facts.mjs` (öine), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

Kirjutajad (`release/v*`, `chore/derived-*` ja baastasemete puhul `chore/bank-ratchet-*`) on vabastatud; samuti
on vabastatud PR, mis muudab ainult üht perekonda koos selle kaasnevate failidega (perekonna `generated` puhul:
genereerimisskriptid, nende testid, agent-oskuste sisendid — `src/shared/constants/agentSkills.ts`, käsitsi kirjutatud
`skills/**`-dokumendid, `docs/openapi.yaml` — ja `changelog.d/**`), näiteks hero-paigutuse muudatus koos selle
uuesti genereeritud SVG-ga või oskuste parandus, mille test loeb uuesti genereeritud `SKILL.md`-faile. Käsitsi kirjutatud
plokiga `<!-- skill:custom-start -->` `SKILL.md` ei kuulu sellesse perekonda: selle kohandatud plokk jääb funktsiooni
kõrvale muudetavaks.

Orbude puhastamist ei hinnata samuti perekondade alusel: PR võib kustutada `docs/i18n/<locale>/<doc>`, kui
ühendamise lähtepunktis oli see peegel olemas ja `<doc>` ei eksisteeri enam PR-i sihis, ning võib muuta
`.i18n-state.json`-i ainult selliste dokumentide `sources`-ist eemaldamiseks. Kontroll loetleb need failid
jaotises `orphan-cleanup`. Veel olemasoleva dokumendi peegli kustutamine jääb rikkumiseks: ükski muu
konveier ei jälgi seda olekut ning peeglitel `llm.txt` ja `CHANGELOG.md` on oma kirjutajad.

**Kontrollid väravarežiimi kohta** (`scripts/check/lib/gateMode.mjs`; abifail
`scripts/check/lib/derivedArtifactScope.mjs`):

| Kontroll                                                                       | `release` (push, ajakava, väljalaske PR, kohalik)                               | `pr` (funktsiooni PR, järjekorra pakett)                                                                                                                                                                                               |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                      | iga oskus peab vastama generaatori väljundile                                   | ainult need oskused, mille genereeritud teksti (kohandatud plokist väljaspool) või `references/` PR muudab; muul juhul `SKIP reason=pr-mode`                                                                                           |
| `check:generated-artifacts` (README SVG-d + e2e ajad; vajab täielikku ajalugu) | iga SVG peab vastama generaatorile; igal spetsifikatsioonil peab olema ajakirje | ainult need artefaktid, mida PR muudab; ülejäänud `SKIP reason=pr-mode`; diff-aluse puudumisel → hinnatakse iga artefakti (vaikimisi ebaõnnestumine)                                                                                   |
| README SVG baitide võrdluse testid (`tests/unit/docs/readme-*-svg.test.ts`)    | iga SVG                                                                         | ainult SVG, mida PR muudab, kui alus lahendub; `test-unit`i pinnapealsel PR checkout'il alus puudub, seega test jätab kontrolli vahele põhjusega `SKIP reason=base-unresolved` ning `check:generated-artifacts` vastutab võrdluse eest |
| e2e ajastuste täielikkus (`tests/unit/balance-e2e-shards.test.ts`)             | igal spetsifikatsioonil peab olema kirje                                        | sama reegel mis SVG-testidel (uus spetsifikatsioon käivitatakse mediaankaaluga)                                                                                                                                                        |
| `check-quality-ratchet.mjs --require-tighten`                                  | pangastamata parendus ebaõnnestub (välja arvatud `_policy`)                     | parendusest teatatakse, kuid see ei põhjusta kunagi ebaõnnestumist; regressioon põhjustab endiselt ebaõnnestumise                                                                                                                      |

Väljalaskerežiim säilitab nende kontrollide enne jaotamist kehtinud hinnangud,
väljumiskoodid ja teated; kõige rohkem lisatakse üks rida, mis nimetab lahendatud režiimi
(`[agent-skills-sync] mode=release (auto: local run)`). Testid jätavad kontrolli vahele node:testi
`{ skip: releaseOnlyUnlessTouched(...) }` suvandi kaudu, mille `check:test-masking` loetleb ainult
aruandlusplokis (see ei ole `.skip(` ega `{ skip: true }`, seega ei loeta seda rangeks
vahelejätmiseks). `check:generated-artifacts` käivitatakse seal, kus alus on lahendatav: töös
`lint` (`fetch-depth: 0`), kohe pärast `check:agent-skills-sync`i. Kohalikult näitab
`npm run check:generated-artifacts -- --mode=pr`, mida see samm PR-is hindab. `check:docs-counts`i
pakkujate koguarvu ristkontroll ("Provider reference total (doc vs live modules)") on loenduste
värava osa ja järgib selle värava enda režiime.

Meelega ei kuulu ühtegi perekonda: inimeste otsustatud poliitikafailid (`gate-manifest.json`, lubatud
loendid, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) ning
laed, mida funktsiooni PR võib olla sunnitud koos koodiga muutma (`quality-baseline.json`i
mõõdikukirjed, tüübi kontrolli/failisuuruse/keerukuse baastasemed, `eslint-suppressions.json` —
eeltõstmise ESLinti käitamine kärbib seda, kui PR parandab külmutatud rikkumise). Ka
`src/i18n/routeNamespaces.generated.json` on genereeritud, kuid jääb funktsiooni PR-idesse: rakendus
impordib selle käitusajal, seega ei saa see värskendust oodata.

## Põrkmehhanismi piirmäärade langetamise talletamine — allapoole liikumine (#8584)

Põrkmehhanism on ainult pooleldi automaatne ja automatiseeritud on vale pool. Piirmäära
**tõstmine** on käsitsi tehtav JSON-i muudatus, mis võtab kümme sekundit ja on kiireim viis
ebaõnnestunud PR-i blokeeringust vabastamiseks. Piirmäära **langetamiseks** peab keegi käivitama
`--update` ja tulemuse commit'ima — ning kuni töö `bank-ratchet-shrinks` lisamiseni ei käivitanud
seda ükski töövoog. Mõõdetud tagajärg (2026-07-25): 18 fikseeritud faili olid juba uute failide
800-realise piirmäära juures või sellest allpool, halvim neist 132× (`src/shared/validation/schemas.ts`,
19 rida, kuid piirmäär 2,523); keerukuse ülempiir liikus umbes 37 lähtetaseme uuendamise märkme jooksul
`1794 → 2169`, kusjuures toimus täpselt üks langus (−1); ning „kitsenda järgmises tsüklis käsuga
`--update`” kirjutati 31 korda ja järgiti ühe korra. Piirmäär, mis püsib kauem kui selle tinginud
kood, muudab iga lõpetatud osadeks jaotamise vaikimisi kasvuruumiks järgmisele faili muutjale.

`nightly-release-green.yml` → töö **`bank-ratchet-shrinks`** sulgeb selle tsükli:

|            |                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- |
| Käivitub   | `schedule` (3× päevas) + `workflow_dispatch` — teadlikult **mitte** `push`                                                 |
| Mõõdab     | kõrgeimat `release/vX.Y.Z`, kasutades sama resolutsiooni ja sisestuskaitset nagu `release-green`                           |
| Kirjutab   | `check:file-size --update` ja `check:complexity-ratchets --update` (mõlemad saavad konstruktsiooni järgi ainult vähendada) |
| Kontrollib | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                   |
| Tarnib     | ühe alati ajakohase PR-i väljalaskeharu vastu — sunduuendatakse, rämpsu ei tekitata                                        |

Talletamine toimub paketi kaupa, mitte iga push'i järel, sest sellel pole latentsusnõuet
(8 tunni jooksul talletatud langus on piisav), samas kui iga ühendamise järel käivitamine
ehitaks ühendamiskampaaniate ajal PR-i haru korduvalt ümber ja teeks iga kord täieliku ESLint-i
läbivaatuse. Tuvastamine jääb push'i peale (`release-green`); ainult talletamine toimub paketi kaupa.

### Ohutuse kontrollija

Töö kirjutab lähtetasemeid järelevalveta, mistõttu muudab selle vastuvõetavaks
`verify-ratchet-bank.mjs`. See võrdleb `--update`-järgset puud `HEAD`-iga ja **katkestab töö
enne ühegi commit'i loomist** — PR-i avamata — kui iga muudatus ei ole üks järgmistest:

- `frozen` / `testFrozen` numbriline kirje on **langetatud** või **eemaldatud**
- `complexity-baseline.json` → `count` on **langetatud**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` on **langetatud**

Kõik muu ebaõnnestub: arvu tõstmine, kirje lisamine, `cap`/`testCap` muutmine või
`_rebaseline_*` märkme kustutamine/ümberkirjutamine (need märkmed on auditijälg selle kohta,
miks iga ülempiir eksisteerib, ning neid hoitakse failikirjetega samas objektis `frozen`).
Robot, mis võiks piirmäära tõsta, oleks praegusest olukorrast selgelt halvem. Regressioonikaitse:
`tests/unit/verify-ratchet-bank.test.ts`.

Töö ei tee kunagi push'i harusse `release/*` — PR-i ühendab inimene, seega ei saa vigane mõõtmine
ilma ülevaatuseta harusse jõuda.

## Lubatud loendi poliitika

Iga kontroll, mis ei saa varasemast olemasolevate rikkumiste tõttu ebaõnnestuda, kasutab fikseeritud lubatud loendit
(nt `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Poliitika on järgmine:

**Parandage algpõhjus; kasutage lubatud loendit ainult juhul, kui rikkumine on varasemast olemas ja
seda ei saa samas PR-is parandada.**

Kui lisate lubatud loendisse kirje:

1. Lisage koos põhjendusega kommentaar.
2. Viidake jälgitavale ülesandele (nt `// #3498 — Phase 2 feature, not yet implemented`).
3. Eemaldage kirje samas PR-is, millega rikkumine parandatakse — aegunud kirje, mis enam
   aktiivset rikkumist ei varja, on ise defekt (6A.3 aegunud jõustamine
   põhjustab pärast rakendamist orbunud lubatud loendi kirje tõttu kontrolli
   ebaõnnestumise).

**Ärge lisage lubatud loendi kirjeid selleks, et testid kiiremini läbiksid.** Roheline kontroll koos kasvava
lubatud loendiga loob petliku kvaliteeditunde.

### Kui kontroll teie PR-is ebaõnnestub

1. **Lugege kontrolli väljund hoolikalt läbi** — see näitab täpselt, milline fail või sümbol reeglit rikkus.
2. **Parandage rikkumine** — enamik kontrolle on deterministlikud failisüsteemi kontrollid, mis läbivad kohe, kui kood on korrektne.
3. **Kui rikkumine on varasemast olemas** (st teie seda ei tekitanud, kuid kontroll hõlmab seda nüüd): lisage põhjendava kommentaari ja jälgitava ülesandega lubatud loendi kirje.
4. **Kui tegemist on ratchet-kontrolliga** (katvus, ESLinti hoiatused, dubleerimine, keerukus):
   teie muudatus halvendas mõõdikut. Parandage aluseks olev probleem või (harvadel juhtudel) käivitage
   `npm run quality:ratchet -- --update`, kui muudatus on tahtlik ja mõõdiku halvenemine vastuvõetav — kuid dokumenteerige PR-i kirjelduses, miks seda tehti.
5. **Teavitavad kontrollid** (`continue-on-error: true`) on informatiivsed — need ei blokeeri
   liitmist, kuid kuvatakse CI kokkuvõttes. Parandage need siiski.

---

## Uue kontrollvärava lisamine

1. Looge `scripts/check/check-<name>.mjs` (või `.ts`). Poliitika kontrollväravad lõpetavad koodiga 0/1.
   Põrkmehhanismi tüüpi kontrollväravad väljastavad mõõdiku faili `quality-metrics.json` skripti `collect-metrics.mjs` kaudu.
2. Lisage `"check:<name>": "node scripts/check/check-<name>.mjs"` faili `package.json`.
3. Ühendage see failis `.github/workflows/ci.yml` sobiva töö alla
   (poliitika → `lint` või `docs-sync-strict`; põrkmehhanism → `quality-gate`).
4. Kui sellel on lubatud loend, rakendage `reportStaleEntries()` failist
   `scripts/check/lib/allowlist.mjs`, et aegunud kirjed tuvastataks automaatselt.
5. Kirjutage kausta `tests/unit/build/` test, mis katab kontrollvärava tuvastamisloogika.
6. Uuendage seda dokumenti (lisage vastava töö tabelisse rida).

---

## Agendi tööriistad: LSP tsüklis (valikuline)

Lisaks CI kontrollväravatele sisaldab OmniRoute **valikulist** `agent-lsp` alustaristut
(projektitaseme `.mcp.json`, 7. faasi ülesanne 15). Looge `.mcp.json`,
et teha TypeScripti keeleserver programmeerimisagentidele kättesaadavaks, võimaldades neil lahendada sümbolid /
diagnostika **enne** koodi kirjutamist — see on kompileeri-enne-väidet kaaslane käsule
`typecheck:core`, mis vähendab „väljamõeldud sümbolite” vigu juba nende tekkekohas. Seda ei laadita tahtlikult
automaatselt (MCP↔LSP silla valite ja kontrollite teie); vigane kirje logib ainult
ühendusvea ega katkesta kunagi seansse.

---

## Ratsionaliseerimise mahajäämus (ROI ülevaade — Fase 9 Onda 3)

See loend kooskõlastati failiga `ci.yml` kuupäeval 2026-06-17 (eelmisest versioonist puudusid
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Kooskõlastatud komplekti ROI ülevaates
tuvastati järgmised ratsionaliseerimise kandidaadid. **Ühendamised on mehaanilised CI
muudatused; ümberlülitamised/eemaldamised on operaatorile jäetud poliitikaotsused.** Allpool
kirjeldatut pole veel rakendatud.

**Samuti on eespool dokumenteerimata** (soovituslik, väikese signaaliga): töö `docs-lint`
(markdownlint + Vale, kogu töö `continue-on-error`) ning eraldiseisvad skannerite töövood
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` on failis
`quality-baseline.json`, kuid seda ei ole failis `ci.yml` ühendatud blokeeriva läviväärtuse kontrolliga —
mõõdik on praegu orvuks jäänud.

### Ühendamine / duplikaatide kõrvaldamine (mehaaniline, väiksema riskiga)

Iga kandidaati valideeriti aktiivse värava oleku suhtes kuupäeval 2026-06-17 (usalda, kuid kontrolli);
mitme „ilmse” ühendamise puhul tuli välja varjatud tehniline võlg ning need **ei ole puhtad
otseasendused**.

- **`check:docs-sync` käivitatakse kaks korda** — iseseisvalt töös `lint` ning uuesti `check:docs-all` sees (`docs-sync-strict`) ja husky eelkinnituse konksus. ✅ **VALMIS** — iseseisev kutse töös `lint` eemaldati.
- **CVE-skannimine** — ❌ **EI OLE puhas ühendamine.** `audit:deps` blokeerib kõrge ja kriitilise raskusastmega teavitused (mitte-PR-käivitustel ning tõmbetaotlustel, mis muudavad sõltuvuste manifesti) ning puudulikud auditid kõigis viies lukufailis. `check:vuln-ratchet` (osv) ebaõnnestub registreeritud alusväärtusega võrreldes toimunud _regressiooni_ korral ja lükkab nõutavate mõõtmiste puudumise tagasi. Mõlemad tuleb alles hoida, et säilitada fikseeritud npm-i raskusastme lävi, sõltumatud pakettide auditi tõendid ja OSV alusväärtuse kontroll.

### Sõltuvuste nõuannete erandid

`config/quality/dependency-audit-exceptions.json` sisaldab nõuandeid, mille `audit:deps` ja
`check:vuln-ratchet` jätavad kõrvale seni, kuni parandust ei saa sisse viia (`scripts/lib/dependency-audit-exceptions.mjs`).
Kirje nimetab ühe paketi, mille versioon on allpool määratud versiooni, hõlmatavad GHSA ID-d, seda
nõuda lubatud arendussõltuvuste vanemad, välja `expiresAt`, jälgimisprobleemi ja põhjuse. Kirje kehtib ainult seni, kuni:

- kõik selle lukufaili paketikoopiad, mille versioon on parandusest madalam, on `dev: true` ja neid nõuavad ainult loetletud arendussõltuvuste vanemad (tootmistee põhjustab värava ebaõnnestumise);
- nõuanne on loetletud ega ole kriitiline (uus või kriitiline nõuanne blokeerib endiselt);
- see pole aegunud ning `retireWhenLatest` viimased väljalasked ei sõltu veel parandatud põhiversioonist.

Kirje lisamine või pikendamine on omaniku otsus. Praegune kirje: `tar` alla 8.0.0 (#21921).

- **Tsüklite tuvastamine** — ✅ **VALMIS** (#15159 G-01/G-02). Vana tekst siin nimetas `check:cycles`-i „roheliseks, kureeritud” väravaks ja põhjendas selle blokeerivana hoidmist, sest `check:circular-deps` (dpdm) teatas 91 tsüklist. See roheline olek oli **valeroheline**: `check:cycles` skannis 5 alamkataloogi (450 faili), leidis ainult staatilised `import|export … from` vormid ja jättis kõrvale kõik `@/` ning `@omniroute/open-sse/` spetsifikaatorid, mistõttu ei näinud see repositooriumis domineerinud dünaamilise impordi + aliase tsükleid. Parandus: värav läbib nüüd `src` + `open-sse` (5023 faili), kogub spetsifikaatorid TypeScripti AST-ist (seega `import("…")` läheb arvesse, kuid tüübi-positsioonil olev `typeof import("…")` mitte) ja lahendab tsconfig-i `paths`-id. See leiab **14** tsüklit, mitte 0. Kuna 14 olemasolevat tsüklit ei saa värava PR-is parandada, on `check:cycles` nüüd **läviväärtuse kontroll** (`--ratchet`, ülempiir `metrics.cycles.value = 14` failis `quality-baseline.json`, `direction: down`) — see blokeerib iga _regressiooni_ ja arv saab ainult väheneda. CI käivitab `npm run check:cycles:ratchet`. Vähendamine toimub koos **A-01**-ga. `check:circular-deps` (dpdm) jääb laiemaks teiseks arvamuseks ja soovituslikuks.
- **Keerukus** — ✅ **VALMIS** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): üks ESLinti läbikäik, loendamine `ruleId`-i järgi, et tsüklomaatilise keerukuse + maksimaalse reaarvu ja kognitiivse baasväärtused jääksid sõltumatuks; individuaalsed `check:complexity` / `check:cognitive-complexity` jäävad kohalikuks `--update`-i kasutuseks.
- **`/api` hallutsinatsioonivastane kontroll** — ✅ **VALMIS** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): üks failisüsteemi inventuur kataloogist `src/app/api`, openapi-routes + docs-symbols annavad endiselt eraldi tulemused; individuaalsed kontrollid jäävad kohalikeks käivitusteks.
- **`check:node-runtime` käivitatakse 11 töös** — ⚠️ **väike ROI.** Igaüks kasutab eraldi käivitajat ja kontroll kestab alla 1 sekundi; koguvõit on umbes 10 sekundit, kuid kaotsi läheb odav tööpõhine kaitse. Muudatuste tegemine pole seda väärt.
- **`typecheck:noimplicit:core` CI lint-is** — ✅ **eemaldatud tööst `lint`** (oli soovituslik `continue-on-error`); blokeeriv tüübipind on `typecheck:core` + `check:type-coverage`. Kohalik skript säilitati.

### Ümberlülitamine / otsustamine (operaatori poliitika)

- `check:openapi-security-tiers` (soovituslik) — ❌ **Seda ei saa puhtalt ümber lülitada.** See lõpetab koodiga 0, kuid hoiatab, et mitmel `traffic-inspector`-i marsruudil `LOCAL_ONLY_API_PREFIXES` all puudub annotatsioon `x-loopback-only: true`. Selle jõustamiseks tuleb esmalt lisada need annotatsioonid faili `openapi.yaml`.
- `typecheck:noimplicit:core` (soovituslik) — blokeeriv `check:type-coverage`-i läviväärtuse kontroll katab selle suures osas. Lülitada läviväärtuse kontrolliks või eemaldada üleliigne teine `tsc` läbikäik.
- `test:vitest:ui` (nüüd **blokeeriv**) — olemasolevad tõrked on failis `vitest.config.ts` selgesõnaliselt välistatud koos jälgimiskommentaaridega `// #8618`; uued tõrked põhjustavad töö ebaõnnestumise.
- `check:secrets` (gitleaks, blokeeriv läviväärtuse kontroll, mis on külmutatud 3 dokumenteeritud valepositiivse vaste juures) — lisada need 3 lubatud loendisse, et jõuda nullini, või muuta kontroll soovituslikuks. Kattub GitHubi loomuliku saladuste skannimise + `check:public-creds`-iga.
- `check:pr-evidence` (blokeeriv, otsib PR-i keha tekstist mustreid) — suur valepositiivsete tulemuste risk; eemaldamise korral nõrgeneks Hard Rule #18 jõustamine, seega on see tõeline poliitikaotsus.
- `semgrep` (eraldiseisev soovituslik) — kattub OWASP-i perekondade puhul CodeQL-iga; ühendada selle alusväärtus läviväärtuse kontrolliga või eemaldada.

## Seotud dokumentatsioon

- Tarneahel (päritolu, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — võtmekogumi võrdsuse värav

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, töö `i18n-ui-coverage`).
Võrdleb iga `src/i18n/messages/<locale>.json` lehtvõtmete kogumit failiga `en.json` ja ebaõnnestub
iga puuduva või üleliigse lehtvõtme korral, sõltumata võtme lisamise ajast. `__MISSING__:` kohatäited
loetakse olemasolevateks (nende sisu on suhtarvuvärava äriline vastutus). See on kahe
erinevuspõhise/protsendipõhise värava absoluutne täiendus: `check-ui-keys-coverage` jõustab iga
lokaliseerimise puhul 80% alampiiri (43 puuduvat võtit ligikaudu 13 000 hulgast tähendab endiselt
99,7%) ja `check-new-key-coverage` hindab ainult võtmeid, mille PR lisab faili `en.json`. Lokalisatsiooni
partii luuakse selle päeva `en.json` põhjal, mil haru luuakse, ning tõlgitakse päevi, samal ajal kui
baas jätkab võtmete lisamist; partii PR ise võtmeid ei lisa, seega jäid mõlemad sõsarkontrollid
vaikseks, kui partii 1 (#13044) jõudis üheksas lokaliseerimises kohale 43 võtme võrra puudulikuna ja
partii 2 (#13660) kaheksas 10 võtme võrra puudulikuna (2026-09-15). Paranda punane tulemus käsuga
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra`-leht tähendab,
et lähtefail eemaldas selle — `sync-ui-keys` eemaldab selle (`--prune-extra`, vaikimisi). `--warn`
annab teada ilma ebaõnnestumata.
`--catalog=cli` käivitab sama võrdluse kataloogis `bin/cli/locales` (`npm run i18n:check-keys:cli`);
mõlemad sammud asuvad töös `i18n-ui-coverage`. Absoluutne kontroll töötab ainult väljalaskerežiimis:
funktsiooniharus näeb PR `SKIP reason=pr-mode` ja parandus käivitatakse väljalaske värskenduses
või tõlkelaine ajal, mitte funktsiooni-PR-is; PR-i puhul, mis muudab lokaliseerimiskatalooge,
hinnatakse iga kataloogi selle asemel ühinemise aluse suhtes (vt töö `i18n-ui-coverage` jaotist
„Kaks režiimi“).

#### `check-new-key-coverage` — uute võtmete i18n-värav

`check-ui-value-drift`-i sõsarkontroll. See tuvastab ingliskeelse väärtuse, mis **kirjutati ümber**,
samal ajal kui selle tõlked jäid muutmata; see tuvastab ingliskeelse võtme, mis **lisati**, samal ajal
kui mõni lokaliseerimine seda kunagi ei saanud.

`check-ui-keys-coverage` ei näe seda juhtumit: see jõustab lokaliseerimise kohta protsendipõhist
alampiiri ning üksteist puuduvat võtit ligikaudu 13 000 lehtvõtme hulgast jätab katvuseks 99,9%.
Keelepõhine protsent ei suuda väljendada olukorda „see funktsioon tarniti tõlkimata“ — terve
funktsioon võib jõuda uude lokaliseerimisse ilma tekstita ja number ei muutu kunagi.

Sündmus, mida see kontroll modelleerib: Orchestration Canvase 3. faas tõlkis oma üksteist võtit
tol ajal olemas olnud 42 lokaliseerimisse. Mõni tund hiljem viis EL-i keelte partii (#13044) hoidla
51 lokaliseerimiseni ning üheksa uut (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ei saanud
neid kunagi. `deepMergeFallback` asendab puuduva võtme ingliskeelsega, seega oli rikkevormiks
tõlkimata kasutajaliides, mitte tühi kasutajaliides — tõeline ja olemuslikult vaikne.

Nagu sõsarkontroll, on ka see **erinevusteadlik**, võrreldes ingliskeelset faili ühinemise aluses
tööpuiduga, nii et olemasolevad puudujäägid jäävad muutmata ja värava sisselülitamiseks polnud
migratsiooni vaja.

**`__MISSING__:<english>` marker ei rahulda seda alates 2026-09-17.** Varem oli see dokumenteeritud
edasilükkamisviis — käitusaeg langeb tagasi korrektsele ingliskeelsele tekstile — kuni kaheksa
funktsiooni-PR-i lisasid 2026-09-16 61 võtit ja märkisid need kõigis 65 lokaliseerimises markeri abil
tõlkimise asemel: see värav aktsepteeris kõik võtmed, miski ei blokeerinud PR-e, ning blokeeriv
tegeliku tõlke suhtarvuvärav ebaõnnestus seejärel väljalaske sihis kõigi jaoks (`pt-BR` 3,2% > 2,5%

- 0,5). Markerit hinnatakse nüüd puuduva tõlkena. Ainult väljalaskerežiimis alates 2026-11-13:
  funktsiooni-PR näeb `SKIP reason=pr-mode` ning väljalaske-PR-is (`BASE_REF=origin/main`) hindab
  värav kõiki võtmeid, mille tsükkel lisas. Paranda punane tulemus väljalaske värskenduses või
  tõlkelaine ajal käsuga `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`
  või paralleelselt kõigis lokaliseerimistes käsuga `npm run i18n:translate-new-keys`
  (`scripts/i18n/translate-new-keys.sh`, eraldatud käivituseks ohutu, keeldub käivitumast ilma
  `OMNIROUTE_TRANSLATION_*` keskkonnata). Võti, mis peab jääma ingliskeelseks (fikseeritud toote-,
  mootori- või lipunimi), kuulub faili `scripts/i18n/untranslatable-keys.json`, mitte kunagi markeri
  taha. `vi` keelab markerid täielikult (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — pargitud testi värav

Fail `vitest.config.ts`-i `exclude`-loendis on test, mida ei käivitata, ja see näeb puu lugejale
välja nagu katvus. Kommentaari
`// #8618 — pre-existing failure; remove this exclusion when fixed` taha kogunes 62 faili. Probleem
#8618 suleti 2026-08-11, samal ajal kui selle jälgitav loend kasvas 45 kirjelt 62-le, kusjuures iga
uus kirje päris surnud probleemile viitava kommentaari. Kui loend lõpuks faili kaupa mõõdeti
(#13204), läbisid **51 faili 62-st praeguse puu korral ilma lähtekoodi muutmata**.

Värav nõuab, et iga välistus, mis lahendub tegelikuks failiks, (a) nimetaks jälgitava probleemi ja
(b) esineks failis `config/quality/vitest-exclusions.json` koos mõõdetud olekuga, nii et ühe lisamine
on ülevaadatav erinevus spetsiaalses failis, mitte järjekordne rida 60-kirjelises massiivis. See ei
käivita välistatud teste tahtlikult uuesti — selleks kulub ligikaudu 10 minutit ja see kuulub
perioodilisse töösse; inventar salvestab, millal iga testi viimati mõõdeti.
