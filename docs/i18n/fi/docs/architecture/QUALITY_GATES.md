# Quality Gates Reference (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Tämä asiakirja on kaikkien OmniRouten CI-laatuporttien ensisijainen viite.
Siinä kuvataan jokainen portti, mitä se validoi, missä CI-työssä se suoritetaan, käyttääkö se
ratchet-vertailutasoa vai hyväksy/hylkää-käytäntöä ja estääkö se koontiversion muodostamisen vai onko se neuvoa-antava.

Lyhyt yhteenveto ja sallittujen kohteiden luettelon käytäntö ovat `AGENTS.md`-tiedoston
"Quality Gates & Ratchets" -osiossa. Saman järjestelmän kriittinen arviointi, kypsyysluokitus ja
työkaluista riippumaton toisintamissuunnitelma ovat
[laatuporttien käsikirjassa](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-luettelo ja suoritusprofiilit

### Ehdokkaiden hyväksyntä

CI- ja Quality Gates -työnkulut tuottavat kumpikin vakaan tuloksen: `Gate / CI` ja
`Gate / Quality`. Niiden versioitu hyväksymiskäytäntö luettelee jokaisen ylemmän tason työn
pakollisena tai ohjeellisena. Sovellettavan pakollisen työn on onnistuttava: puuttuvat,
peruutetut, ohitetut, odottavat ja tuntemattomat tulokset eivät voi vahvistaa PASS-tilaa. Kelvollinen
vain dokumentteja tai vain luetteloa koskeva luokittelu voi tehdä koodikaistasta soveltumattoman;
kooditon PR joutuu sen sijaan suorittamaan `test-doc-pinned`-työn (ehto `pr-without-code`);
luonnos-PR ei ole hyväksytty ehdokas. `hotfix`-tunniste ei vapauta näyttövaatimuksesta.

Molemmat työnkulut kattavat PR:t main-/release-haaroihin, työnnöt haaraan `main`, manuaalisen käynnistyksen
ja merge-group-tapahtumat. Push-, dispatch- ja merge-group-ajot suorittavat täyden valinnan. Työnnöt
haaroihin `release/**` eivät käynnistä niitä (2026-10-18): jokainen muutos suoritti matriisin jo
omassa PR:ssään, ja yhdistetty yhdistelmä kuuluu Release-Greenin tehtäväksi
(`docs/ops/RUNNER_BOX.md` → Hosted-kaista). Forkit ja merge groupit käyttävät hostattuja suorittimia
töissä, jotka muuten valitsisivat itse isännöidyt suorittimet; riittävä hostattu kapasiteetti on
varmistettava ennen käyttöönottoa.

Tavallinen PR suorittaa nopean valinnan. Hyväksymiskäytännön `full-code`-kaistat
(package-artifact, Electron smoke, Bun SQLite, ecosystem ja protocol clients) suoritetaan vain
Mergifyn jonoluonnoksessa tai täydellä ajolla:
`gh workflow run ci.yml --ref <branch>`. Integraatiotestipaketti (`test-integration`, kaksi
sirpaletta) poistui näiltä kaistoilta 2026-11-28 ja suoritetaan jokaisessa valmiissa koodia
muuttavassa PR:ssä: kun se suoritettiin vain omni-queue-erässä, integraatiotestin rikkonut PR oli
itsenäisesti vihreä ja erässä punainen.

Selaimen E2E-testit (`test-e2e`, yhdeksän sirpaletta, ehto `e2e-surface`) poistui niiltä 2026-11-29
samasta syystä: #21442 muutti koontinäytön modaalin, ohitti E2E-testit omassa CI-ajossaan ja epäonnistui
omni-queue-erän testissä. Täysi ajo suorittaa sen edelleen jokaiselle koodia sisältävälle diffille,
joka ei ole vain testejä. Valmis PR suorittaa sen, ja `Gate / CI` edellyttää sitä, kun diff koskettaa
E2E-pintaa; muut PR:t ohittavat sen. Pinta on yhden luokittelijan tulos, `e2eSurface`
(`touchesE2eSurface()` tiedostossa `scripts/quality/classify-pr-changes.mjs`), jota sekä työn
`if`-ehto että hyväksymisehto käyttävät. Se lukee, mitä PR muuttaa peruskärjen päällä: uloskirjautuvan
merge-commitin tiedostot verrattuna sen ensimmäiseen vanhempaan
(`scripts/quality/pr-merge-files.mjs`, välitetään parametrilla `--e2e-surface-from`). Muut liput
lukevat diffiä `base.sha..head.sha`, ja pohjastaan jäljessä olevassa PR:ssä kyseinen diff luettelee
myös käänteisesti sen, mitä pohja muutti haarautumiskohdan jälkeen (#21344, 103 committia jäljessä:
333 tiedostoa verrattuna 8:aan). Kun merge-commitin luetteloa ei voida lukea, `e2eSurface` on
`true`. Pinta:

- käyttöliittymä: `ui`-muutosalue (`src/app/(dashboard)/**` ja
  `src/shared/components/**`), muu `src/app/**` ilman `src/app/api/**`-polkua ja ilman
  reitinkäsittelijöitä (koontinäytön ulkopuoliset sivut, asettelut, `globals.css`, virhesivut) sekä
  vendoroitu työkalupaketti `packages/ui-kit/**`, kaikissa tapauksissa ilman niiden testejä ja
  dokumentteja;
- kaikkien sivujen läpikulkuun käytettävät kohteet: `src/proxy.ts` ja `src/server/authz/**`
  (authz-putki päättää jokaisen sivun käyttöoikeudesta, mukaan lukien `/login`-sivulle johtavan
  reitin), `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`-, `react`- tai
  `@playwright/test`-paketin päivitys muuttaa sovellusta tai testipaketin omaa suorittajaa),
  `src/i18n/request.ts` ja `src/i18n/routeNamespaces.generated.json`, ilman niiden testejä ja
  dokumentteja;
- testipaketin omat tiedostot: `tests/e2e/**` ilman siellä olevia `*.test.*`-tiedostoja
  (`ecosystem`, `protocol-clients` ja `system-failover` kuuluvat muille töille; Playwrightin
  `testMatch` on `**/*.spec.ts`, joten mukaan lasketaan speksit ja niiden vieressä olevat moduulit,
  jotka ne tuovat), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` ja `scripts/dev/run-next-playwright.mjs` (palvelin, jonka
  Playwright käynnistää).

Tarkoituksella pois jätetyt muutokset, jotta tällainen PR täyttää E2E-speksit edelleen ensin
omassa omni-queue-erässään:

- pelkkä `package.json`: sen skriptit muuttuvat usein eivätkä muuta sovellusta (riippuvuuden päivitys
  muuttaa myös `package-lock.json`-tiedostoa, joka lasketaan mukaan);
- `public/**`: staattiset tiedostot, jotka palvelin tarjoaa sellaisinaan;
- `src/i18n/messages/**`: vain luetteloa koskeva diff ei ole koodia, joten sen tarvitsemaa
  koontia E2E-työ ei suorita, ja käännösaalto kuuluu julkaisuun;
- jaetut hookit ja tallennukset näiden polkujen ulkopuolella: niitä ei voi rajata millään
  polkuliitteellä ilman tuontikaaviota;
- palvelinkoodi: `src/app/api/**` ja kaikki Next-reitinkäsittelijät
  (`route.ts`, `.tsx`, `.js`, `.mjs`) muualla `src/app/**`-hakemistossa, kuten
  `src/app/a2a/route.ts` ja `src/app/healthz/route.ts`. `src/app/(dashboard)/**`-hakemistossa
  oleva käsittelijä kuuluu edelleen `ui`-alueeseen.

PR:t, joiden on tämän ehdon vuoksi suoritettava yhdeksän sirpaletta ennen `Gate / CI` -tulosta,
pinnan ominaisuus-PR:ien lisäksi:

- julkaisu-PR haaraan `main`, kun se poistuu luonnostilasta: sen merge-commit sisältää koko syklin;
- synkronointi-PR:t (`main` seuraavaan `release/vX.Y.Z`-haaraan), joiden merge tuo käyttöliittymätiedoston
  tai jonkin edellä mainituista kohteista;
- robotin PR haarasta `chore/derived-refresh`, kun se muuttaa tiedostoa
  `config/quality/e2e-timings.json`.

Jokainen JSON-kuitti yksilöi uloskirjautuneen SHA:n, työnkulun ajon ja yrityksen.
CLI hylkää uloskirjautumis-/tapahtuma-SHA:n ristiriidan. Työnkulkujen testit sitovat käytäntöön
kuulumisen tulostyön `needs`-luetteloon, joten uusi tai poistettu kaista ei voi kadota
huomaamatta. Kuitit kattavat oman työnkulkunsa, eivät julkaisua, käyttöönottoa tai olemassa olevan
ohjeellisen skannerin sisäistä toimintaa. Molempien tarkistusnimien aktivointi haarasäännöissä on
erillinen hallinnollinen muutos; näiden töiden lisääminen ei itsessään suojaa haaraa.

### Yhdistämisjono

> **2026-11-19: Mergifyn yhdistämisjono on poistettu käytöstä** (omistajan päätös). `.mergify.yml` ei
> enää määritä jonoa ja hylkää Mergify-komennot, jotka yhdistävät pull requestin tai kirjoittavat sen uudelleen.
> Julkaisu-PR:t yhdistetään käsin repositorion sääntöjoukon "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) mukaisesti, kunnes omni-queue suoritetaan tuotantotilassa, ja
> sen jälkeen omni-queuen kautta ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Alla kuvattu Mergify-luonnosten
> käsittely työnkuluissa on edelleen tiedostoissa `ci.yml` ja `quality.yml`, mutta Mergify-luonnoksia ei enää avata.

`queue`-tunniste lähettää PR:n Mergifyn jonoon (`.mergify.yml`). Mergify avaa luonnos-PR:n
`mergify/merge-queue/`-haarassa, CI suorittaa siellä koko valinnan, ja alkuperäinen PR yhdistetään,
kun `Gate / CI`, `Gate / Quality` ja `Merge integrity (changelog + generated skills)` läpäistään.

Jonosta poistamisen jälkeen push ei aina lisää PR:ää takaisin jonoon. Kommentoi siihen `@mergifyio queue`.

### PR:n otsikon/tekstin muokkaukset ja kohdistukset

`ci.yml`, `quality.yml` ja `api-route-typecheck.yml` kuuntelevat `pull_request`-tapahtuman `edited`
tapahtumaa, jonka GitHub lähettää kahdesta eri syystä:

- **Kohteen muutos** (uudelleenkohdistus, kuten jokaisen julkaisu-umpijakson aikana). Tapahtuma sisältää
  `changes.base`. Suoritus vahvistaa headin uudella kohteellaan täsmälleen kuten `synchronize`-tapahtumassa,
  jaetussa samanaikaisuusryhmässä, joten se peruuttaa vanhaan kohteeseen liittyvän vanhentuneen suorituksen.
- **Otsikon tai tekstin muokkaus** (`changes.title` tai `changes.body`, ei `changes.base`). Botit tekevät
  pull requestia kohden useita tällaisia: Mergify kirjoittaa jononsa yhteenvedon luonnoksiinsa, CodeRabbit
  oman yhteenvetonsa ja Blacksmith-sovellus alatunnisteensa. Tällainen suoritus käyttää omaa
  samanaikaisuusryhmäänsä (`-metadata-edit-<run_id>`), joten se ei voi peruuttaa saman headin oikeaa
  suoritusta, ja jokainen työ ohitetaan, myös `Merge integrity`. Suoritus päättyy tilaan `skipped`.

`edited`-tapahtuma, joka ei ilmoita kumpaakaan muutosta, suorittaa kaiken.

Ohitetun työn nimi muodostetaan sen arvioimattomasta `name:`-lausekkeesta, joten jokaisella työllä,
jonka tarkistuksen kuluttaja lukee nimen perusteella (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), on lausekkeen muodostama nimi.
Muokkaussuorituksen ohitettu työ ei tällöin koskaan saa vaadittua nimeä, ja oikean suorituksen tarkistus
säilyy uusimpana kyseisellä nimellä haaran säännöille, Mergifylle ja omni-queuelle. Vaaditun nimen
omaava ohitettu tarkistus tulkittaisiin haaran sääntöjen kannalta läpäistyksi ja Mergifyn kannalta
epäonnistuneeksi, mikä poisti PR:n #18961 jonosta kerran (2026-11-04).
omni-queue ei salli tilaan `skipped` päättyneen suorituksen syrjäyttää saman headin oikeita suorituksia
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Sopimus on kiinnitetty tiedostoihin `tests/unit/ci-mergify-candidate.test.mjs` ja
`tests/unit/merge-queue/workflows.test.mjs`.

### Säilytetyt todisteet hyväksyntäreducerissa

`scripts/quality/validate-release-acceptance.mjs` supistaa annetun suunnitelman ja sen
manifestit; se ei osoita, että suunnitelma kattaa koko julkaisuprosessin.
Sen raporteissa asetetaan nimenomaisesti `releaseAcceptance: false`, vaikka kyseinen suunnitelma olisi
`VERIFIED`. Työnkulku `release-acceptance.yml` käyttää edelleen varjofixtureja, ei todellisia build-,
paketointi-, käynnistys- tai promootiotositteita.

CLI vaatii `--evidence-root`-argumentin säilytettyjen todisteiden vahvistamiseen. Tiedostot ratkaistaan
muodossa `<evidence-root>/<artifact_id>/<member>` ja niistä lasketaan SHA-256-tiiviste.
PASS-tietue ilman todisteita, puuttuva tai muuttunut tiedosto, vaarallinen polku tai symbolinen linkki
estää vahvistamisen. Puuttuvat tiedostot eivät vastaa tyhjiä onnistuneita lokeja. Olemassa olevat
SHA-/suoritus-/yritystarkistukset pysyvät toisistaan riippumattomina: täsmäävät tavut eivät voi
pelastaa vanhentunutta tositetta. Tiedoston eheys ei todista suorituksen aitoutta tai artefaktin
promootiota.

### Staattisen tarkistuksen inventaario

Versioitu npm-aliasinventaario ja staattisen tarkistuksen jäsenyys sijaitsevat tiedostossa
`config/quality/gate-manifest.json`. Suorita `npm run check:gate-manifest` vahvistaaksesi komennon nimet
ja täsmälliset komennot suhteessa tiedostoon `package.json`; lisäykset, poistot ja komentojen muuttuminen
aiheuttavat virheen sekä paikallisessa hookissa että CI:n muutosten luokittelutöissä.
Alias ei ole työnkulun työ, matriisi-instanssi tai testitapaus: näitä määriä ei saa esittää keskenään
vaihdettavina.

Käytä komentoja `npm run quality:scan -- --list` tai `npm run quality:scan:fast -- --list`
tarkastellaksesi valittuja aliaksia suorittamatta niitä. Suoritin kutsuu npm-aloituskohtaa, joten sen
suoritusaikainen ympäristö (mukaan lukien Bun, jos se on määritetty) säilytetään.
Manifesti kirjaa kyseisten profiilien ulkopuoliset aliakset erikseen kutsuttaviksi, ja
ylläpitokomennot ovat kiellettyjä vain luku -tarkistusprofiileissa.

Nämä profiilit kattavat vain staattisen tarkistuksen. Ne eivät varmista tuotteen testejä,
kattavuutta, paketointia, ulkoisia tarkistuksia tai ehdokkaan täydellistä julkaisuhyväksyntää.
Työnkulkuun hyväksyminen käyttää linkitettyjä tiedostoja `config/quality/admission-policy.json` ja
`scripts/quality/admission-verdict.mjs`. Julkaisun tarkkailijaprofiilit pysyvät erillisinä;
tarkasta niiden soveltuvat tarkistukset ja tositteet erikseen. Täyden tarkkailijan staattiset
komennot määritetään tiedostossa `config/quality/release-green-static-profile.json`, mukaan lukien
`audit:deps`, mutaatiotestien valinta ja käännöstarkistukset. Lataaja vahvistaa npm-komennot
package.json-tiedostoa ja mallinnettuja CI/Quality-määrityksiä vasten; se hylkää muutokset
sen sijaan, että suorittaisi shell-tunnisteita argumentteina. Vaadittu skannerin SKIP/INCOMPLETE-tuloste
ei voi osoittaa PASS-tilaa. Profiili kirjaa ulkoiset poissulkemisensa, eikä se korvaa isännöityä
kattavuutta, testimatriiseja, paketti- tai käyttöönottotodisteita. Alla oleva tekstimuotoinen inventaario
on viite, ei todiste siitä, että gate olisi todella suoritettu.

Skriptit sijaitsevat hakemistoissa `scripts/check/` (käytäntö-gatet) ja `scripts/quality/`
(ratchettimoottori). CI:n totuuden lähde on `.github/workflows/ci.yml`.

### Julkaisu-PR:n nopea polku (`quality.yml`)

`.github/workflows/quality.yml` täydentää `main`/`release`-PR:ien CI:tä, `main`-haaraan tehtäviä pusheja,
dispatch- ja merge group -tapahtumia. PR:t käyttävät polkusuodatettuja nopeita tarkistuksia. Pysyvästi
poistettu käytöstä ollut kaksoisbuild poistettiin; todelliset build-, package- ja boot-tarkistukset säilyvät CI:ssä.
Yksikkötestit ja vitest suoritetaan vain CI:ssä (`Unit Tests (N/16)` ja `Vitest`).

| Työ                                              | Laajuus                                                                                                                                                                  | Estävä                     |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `Docs Gates (fast-path)`                         | Docs/code-PR:t; API-dokumentaation viitteet ja docs-all                                                                                                                  | Kyllä                      |
| `Fast Quality Gates`                             | Code-PR:t; staattiset tarkistukset, joita mikään ci.yml-työ ei suorita, uuden koodin ratchet-tarkistukset, TS7-ratchet-tarkistus, unohtuneet sisartestit (neuvoa-antava) | Kyllä                      |
| `Impacted unit tests (TIA shadow)`               | Code-PR:t; muutoksen vaikutuspiiriin kuuluvat yksikkötestit todisteena numerolle #8084 (`Gate / Quality` -työn ulkopuolella)                                             | Ei                         |
| `Merge integrity (changelog + generated skills)` | Ei-luonnos-PR:t; muutosloki ja generoitujen taitojen synkronointi                                                                                                        | Kyllä, myös fork-haaroissa |

#### Unohtuneiden sisartestien raportti

`npm run check:forgotten-sibling-tests` suoritetaan `Fast Quality Gates` -työn neuvoa-antavana vaiheena, ja se käyttää
testivaikutuskartan taustalla olevaa tuontien selvittäjää uudelleen.
Jokaisesta muuttuneesta tuotantomoduulista se raportoi deterministiset
`changed module/symbol -> static consumer -> candidate sibling test` -ketjut, kun ehdokastesti
puuttuu pull requestin diffistä. Markdown-yhteenveto ja JSON-tulos säilytetään
`forgotten-sibling-tests`-työnkulun artefaktina kalibrointia varten ennen estävän käyttöönoton aloittamista.

Barrel-uudelleenviennit ja dynaamiset tuonnit ovat vain resoluution diagnostiikkaa; ne eivät koskaan luo
estävää havaintoa. Tarkistetut poikkeukset sijaitsevat tiedostossa
`config/quality/forgotten-sibling-allowlist.json`. Jokaisessa merkinnässä on nimettävä kuluttaja ja ehdokastesti,
annettava erityinen perustelu sekä linkitettävä GitHub-ongelma tai pull request. Virheelliset merkinnät
estävät läpimenon. Poikkeuksilla ei voi vaimentaa poistettua ehdokastestiä tai diffiä, joka lisää `.skip`-/`.todo`-merkinnän;
assertioiden heikentäminen ja muu peittely kuuluvat erikseen estävän
`check:test-masking`-portin vastuulle.

### Työ: `lint`

Suoritetaan koodimuutoksille hyväksytyissä PR:issä, jotka kohdistuvat haaraan `main` tai polkuun `release/**`. Epäonnistuminen estää yhdistämisen.

| Skripti (`npm run ...`)           | Vahvistaa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Estävä                                      |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Node.js-versio on tuettujen versioiden alueella                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Kyllä                                       |
| `check:cycles`                    | Kaikkien `src/`- ja `open-sse/`-hakemistojen väliset kehäriippuvuudet (AST-pohjainen, tsconfigin `paths`-määritykset ratkaistu). Pelkkä komento päättyy aina koodiin 1, kun yksikin kehä on olemassa (oletuksena epäonnistuminen muutoksen #15281 jälkeen), ja luettelee SCC:t. `check:cycles:ratchet` (CI:n suorittama komento) estää suorituksen, kun määrä ylittää `quality-baseline.json`-tiedoston `metrics.cycles`-enimmäisarvon — tällä hetkellä 14, `direction: down`, joten arvo voi vain pienentyä (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Kyllä (ratchet)                             |
| `check:boundary`                  | `open-sse → src` -kytkentä: yksilölliset tiedostosta tiedostoon -tuonnit moottorista sovellukseen (`scripts/quality/measure-boundary.mjs`; reunaluettelo on v4:n ytimen/moduulijaon korjausjono). Pelkkä komento tuottaa neuvoa-antavan raportin (sama kuin `quality:boundary`). `check:boundary:ratchet` (CI:n suorittama komento, myös `quality.yml`-tiedoston fast-gates-ratcheting-silmukassa) estää suorituksen, kun määrä ylittää `quality-baseline.json`-tiedoston `metrics.boundaryOpenSseToSrc`-enimmäisarvon — lähtöarvoksi asetettiin mitattu 771, `direction: down`; `--update` voi vain pienentää sitä; PR-pyynnöissä vertailu tehdään perushaaraan (`--base-ref`, katso alta)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Kyllä (ratchet)                             |
| `check:route-validation:t06`      | Zod-skeemat ovat käytettävissä kaikilla reiteillä (tason 6 käytäntö)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Kyllä                                       |
| `check:any-budget:t11`            | `@ts-expect-error // any` -määrä ei ylitä budjettia (Tier 11 -salpa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Kyllä                                       |
| `check:provider-consistency`      | Jokaisella tiedoston `providers.ts` palveluntarjoajalla on vastaava merkintä tiedostossa `providerRegistry.ts` (ja päinvastoin sallittujen luettelon puitteissa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Kyllä                                       |
| `check:model-lifecycle`           | Kolme manuaalisesti ylläpidettävää reititystaulukkoa pysyvät yhdenmukaisina versionhallintaan tallennetun elinkaarivedoksen (#11503) kanssa: `FITNESS_TABLE` (`taskFitness.ts`) ei pisteytä käytöstä poistettua tunnistetta, jonka `REGISTRY` voi reitittää; jokainen `BUILT_IN_ALIASES`-kohde on `REGISTRY`-rekisterissä eikä käytöstä poistettujen tunnisteiden vedoksessa; jokainen `REGISTRY`-rekisterissä edelleen oleva käytöstä poistettu tunniste välitetään eteenpäin tai luetellaan kohteessa `allowedRetiredInCatalog`; eikä yksikään `DEFAULT_DEGRADATION_MAP`-lähde tai -kohde esiinny käytöstä poistettuna kyseisessä vedoksessa. Tämä ei todista, että jokin malli olisi parhaillaan aktiivisen upstream-palvelun tarjoama. Offline — vertaa tiedostoon `config/quality/model-lifecycle.json`, joka päivitetään manuaalisesti komennolla `npm run quality:refresh-model-lifecycle` (verkko; ei ole kytketty CI:hin). `allowedRetiredInCatalog` on käytöstä poistamisen vähentämiseen tarkoitettu asteittainen rajoitin: lisää merkintä vain seurantatehtävän yhteydessä.                                                                                                                                                | Kyllä                                       |
| `check:fetch-targets`             | Jokainen asiakaspuolen `src/`-hakemistossa oleva `fetch("/api/...")` ratkaisee todellisen `route.ts`-tiedoston                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Kyllä                                       |
| `check:deps`                      | Kaikki repositorion kunkin `package.json`-tiedoston kautta `npm install`-asennettavat riippuvuudet ovat tiedostossa `dependency-allowlist.json`; uudet lukitsemattomat tai slopsquatting-paketit merkitään                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Kyllä                                       |
| `audit:deps`                      | Kaikkien viiden erillisen lukitustiedoston (juuri, Electron, OpenCode-laajennukset v1/v2 ja palveluntarjoaja) npm audit. Korkean ja kriittisen vakavuuden ilmoitukset estävät pull requestin, joka muuttaa jonkin näiden juurien `package.json`- tai `package-lock.json`-tiedostoa, sekä jokaisen muun kuin pull request -ajon (öinen Release-Green avaa base-red-tilan); muut pull requestit saavat varoituksen. Tiedostossa `config/quality/dependency-audit-exceptions.json` olevat tarkistetut, vanhenevat poikkeukset (jaetut kohteen `check:vuln-ratchet` kanssa) voivat kattaa luetellut, ei-kriittiset ilmoitukset vain kehityskäyttöön tarkoitetusta paketista; katso kohta ”Riippuvuusilmoitusten poikkeukset” alta. Puuttuvat tai epäonnistuneet auditoinnit ovat PUUTTEELLISIA ja estävät etenemisen. Kunkin rajauksen lukitushajautukset ja raportit säilytetään.                                                                                                                                                                                                                                                                                                                                                         | Kyllä                                       |
| `check:lockfile`                  | `package-lock.json`-eheys — https-rekisteri, eheystiivisteet, ei isännän ohituksia                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Kyllä                                       |
| `check:licenses`                  | SPDX-käyttöoikeuksien sallittujen luettelo tuotantoriippuvuuksille                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Kyllä                                       |
| `check:tracked-artifacts`         | Ei koontiversion artefakteja / commitoituja `node_modules`-symbolisia linkkejä (suoritetaan myös huskyn pre-commit-vaiheessa; pre-push on tarkoituksella kevyt — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Kyllä                                       |
| `check:ai-attribution`            | Ei tekoäly-/botti-`Co-Authored-By`-loppumerkintää tai tekoälyn tuottamaa alatunnistetta PR-commiteissa, otsikossa tai leipätekstissä — kova sääntö #16 (`quality.yml`-tiedoston fast-gates-silmukassa PR→`release/**`-siirtymille — lukee tapahtumahyötykuorman, ei tee mitään PR:ien ulkopuolella — sekä vain PR:ille tarkoitetussa vaiheessa `ci.yml`-tiedoston lintissä PR→`main`-siirtymille; lisäksi huskyn `commit-msg`-koukussa; ihmiskanssakirjoittajat sallitaan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:vitest-exclusions`         | Jokaisessa Vitest-poissulkemisessa nimetään seurantatehtävä, ja se näkyy tiedostossa `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Kyllä                                       |
| `check:file-size`                 | Lähdetiedostot (`.ts`/`.tsx` hakemistoissa `src/`, `open-sse/`, `electron/`, `bin/`) pysyvät `cap`-rajan sisällä ja testitiedostot (`*.test.ts(x)`) `testCap`-rajan sisällä; tiedostot, jotka on jäädytetty tiedostossa `file-size-baseline.json` (`frozen` / `testFrozen`), eivät saa kasvaa niille tallennettua kokoa suuremmiksi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Kyllä                                       |
| `check:error-helper`              | Executorien/käsittelijöiden virhevastauksissa käytetään `buildErrorBody()`- ja `sanitizeErrorMessage()`-funktioita (tiukka sääntö #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Kyllä                                       |
| `check:migration-numbering`       | Migraatiotiedostojen nimet: vanha `001`–`241`-sarja on jäädytetty, ja uusien tiedostojen nimet ovat `YYYYMMDDHHMMSS_<description>.sql`. PR:n perustaan verrattuna tarkistus hylkää poistetun migraation, uudelleennimetyn migraation ilman yhteensopivuusmerkintää sekä väärässä järjestyksessä olevan tai muokatun migraation, jonka lopullinen skeema ei ole yhteensopiva. Tarkistus suoritetaan myös huskyn pre-commit-koukussa, kun commit sisältää tiedoston hakemistosta `src/lib/db/migrations/` (vain nimet, kaksoiskappaleet ja jäädytetty sarja; vertailu perustaan tehdään edelleen CI:ssä — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | Ei kirjaimellisia OAuth-`client_id`-/`client_secret`-arvoja tai Firebase Web -avaimia `publicCreds.ts`-tiedoston ulkopuolella (tiukka sääntö #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Kyllä                                       |
| `check:db-rules`                  | Ei raakaa SQL:ää `src/lib/db/`-moduulien ulkopuolella; ei barrel-tuonteja `localDb.ts`-tiedostosta (tiukat säännöt #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Kyllä                                       |
| `check:known-symbols`             | Dispatch-tauluihin rekisteröidyt palveluntarjoajien executorien, reititysstrategioiden ja kääntäjien symbolit vastaavat levyllä olevia tiedostoja — irrallisia tai ilmoittamattomia symboleja ei ole                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Kyllä                                       |
| `check:route-guard-membership`    | Jokainen aliprocessin käynnistävä reitti luokitellaan `isLocalOnlyPath()`-funktion avulla (tiukat säännöt #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Kyllä                                       |
| `check:test-discovery`            | Jokainen repon `*.test.ts`- ja `*.spec.ts`-tiedosto kerätään vähintään yhden testiajon toimesta (ratchet: `test-discovery-baseline.json`-tiedostossa oleva orpoluettelo voi vain lyhentyä)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Kyllä                                       |
| `check:test-tla-order`            | Mikään `tests/unit`-hakemiston `node:test`-tiedosto ei rekisteröi testiä, suorita ylimmän tason `await`-kutsua ja rekisteröi sen jälkeen lisää testejä (#18045; ratchet: `test-tla-order-allowlist.json` voi vain lyhentyä)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Kyllä                                       |
| `check:agent-skills-sync`         | Luodut agenttitaitojen artefaktit vastaavat niiden lähdeluetteloa (ei poikkeamia). Julkaisutilassa tarkistetaan jokainen taito; ominaisuus-Pull Request (`pr`-tila) tarkistaa vain ne taidot, joiden luotua tekstiä se muokkaa — katso [Luodut tiedostot ja johdetut perustasot](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:provider-asset-provenance` | Palveluntarjoajien logoilla ja resursseilla on kirjattu alkuperätietomerkintä                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `lint:json`                       | JSON-määritystiedostot jäsennetään ja ne täyttävät repon lint-säännöt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `typecheck:core`                  | TypeScript-käännös ilman virheitä (vain huomautukset ovat informatiivisia)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Kyllä                                       |
| `typecheck:noimplicit:core`       | Tiukka `noImplicitAny` — tulevaisuuteen suuntautuva; moniin ennestään olemassa oleviin kutsukohtiin tarvitaan edelleen tyyppimääritykset                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Ohjeellinen** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, joka kohdistuu polkuun `src/app/(dashboard)/**` (#7033) — `typecheck:core`-tarkistuksen kuratoitu 27 tiedoston sallittujen tiedostojen luettelo ei sisällä yhtäkään dashboardin TSX-tiedostoa, eikä `next build` tarkista niiden tyyppejä lainkaan (`next.config.mjs` asettaa asetuksen `ignoreBuildErrors: true`), joten irrallisiin tunnisteisiin liittyvät regressiot siellä (#6625/#6909) jäivät CI:ssä huomaamatta. Vertaa tuloksia jäädytettyyn tiedosto- ja TS-koodikohtaiseen määrälähtötilanteeseen (`config/quality/dashboard-typecheck-baseline.json`, sama vanhentuneen valvonnan malli kuin `check:known-symbols`-tarkistuksessa) — vain lähtötilanteessa määritettyä määrää ylittävät UUDET virheet rikkovat tarkistuksen; pienennä lähtötilannetta komennolla `--update`, kun ennestään olemassa oleva virhe korjataan.                                                                                                                                                                                                                                                                                                                                                                                          | Kyllä                                       |
| `check:build-typecheck`           | Koko sovelluksen tuotantotason tyyppitarkistus `tsconfig.build.json`-tiedoston yli (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), joita `typecheck:core`-tarkistuksen 27 tiedoston sallittujen tiedostojen luettelo ja dashboard-tarkistus eivät kata. Vertaa tuloksia tiedostossa `config/quality/build-typecheck-baseline.json` olevaan lähtötilanteeseen; uusi tai tiedosto- ja koodikohtaisesti kasvanut määrä rikkoo tarkistuksen, pienempi määrä pyytää päivittämään lähtötilannetta. `--update` kieltäytyy toimimasta, jos ajossa on uusi tai kasvanut pari, ellei sille anneta valitsinta `--force-regressions`, ja kieltäytyy myös uudesta vaimennetusta tiedostosta, ellei sille anneta valitsinta `--force-nocheck`, joten lähtötilanteen laajentaminen onnistuneen tuloksen saamiseksi ja pysyvän vaimennuksen myöntäminen ovat kaksi erillistä harkittua toimenpidettä. Pelkkä `--force` hylätään. Tarkistus etsii myös koontiversion piiriin kuuluvista tiedostoista `@ts-nocheck`-merkintää verraten tuloksia tiedostoon `config/quality/ts-nocheck-baseline.json`, koska sitä käyttävä tiedosto ei ilmoita lainkaan diagnostiikkatietoja ja jäisi muuten kaikkien tarkistusten ulkopuolelle. | Kyllä                                       |

#### Kaksi tyyppitarkistusohjelmaa vastaavat eri tavoin

`typecheck:core` ja `check:build-typecheck` kääntävät eri ohjelmat eri asetuksilla, joten
sama tiedosto voi olla toisessa virheetön ja toisessa täynnä virheitä.

`tsconfig.build.json` asettaa asetuksen `"strict": false`, joten `noImplicitAny` ei ole
käytössä. Core-määrityksessä käännetään kuratoitu 27 tiedoston sallittujen tiedostojen
luettelo tiukemmilla asetuksilla ja seurataan kunkin kohteen tuontikaaviota, joten tiedostot,
jotka eivät koskaan esiinny koontiversion ohjelmassa, tarkistetaan silti siellä.

Tällä on merkitystä arvioitaessa, onko tiedosto tyypitetty: **nolla diagnostiikkaa
tarkistuksessa `check:build-typecheck` ei tarkoita nollaa**. Kun 26 tiedostosta poistettiin
`@ts-nocheck`, koontiversion ohjelmassa 23 niistä oli virheettömiä; kuudestatoista näistä
paljastui tiukemmassa ohjelmassa noin 120 implisiittisen any-tyypin virhettä. Tarkista
molemmat, ennen kuin toteat tiedoston virheettömäksi.

### Työ: `quality-gate`

Suoritetaan `lint`-työn jälkeen (se lukee lint-työn ESLint-raportin) rinnakkain
yksikkötestijaksojen ja `test-coverage`-työn kanssa: se ei odota kattavuustuloksia.
Estää yhdistämisen, jos suoritus epäonnistuu.

| Komentosarja                 | Vahvistaa                                                                                                                                                                                           | Estää                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `quality:collect`            | Tuottaa tiedoston `quality-metrics.json` (ESLint-varoitusten ja -virheiden määrät lint-tehtävän raportista, OpenAPI- ja i18n-käyttöliittymän kattavuus; tässä tehtävässä ei ole kattavuusraporttia) | Kyllä (ratchet-toiminnon edeltäjä) |
| `quality:ratchet`            | Mikään `quality-baseline.json`-tiedoston mittari `coverage.*`-mittareita lukuun ottamatta ei ole heikentynyt (`--allow-missing --except coverage.`; ESLint-varoituksia ≤ perustaso)                 | Kyllä                              |
| `check:duplication`          | Koodin päällekkäisyys (jscpd@4) ei ylitä `quality-baseline.json`-tiedoston perustasoa                                                                                                               | Kyllä                              |
| `check:complexity`           | Tiedostotason syklomaattinen kompleksisuus ei ylitä ylärajaa (Eslintin ydinmoduulin `complexity` + `max-lines-per-function`)                                                                        | Kyllä                              |
| `check:cognitive-complexity` | Kognitiivisen kompleksisuuden ratchet (`eslint-plugin-sonarjs`) — erillinen ESLint-ajokerta; CI suorittaa molemmat yhdistettynä yhtenä `check:complexity-ratchets`-vaiheena                         | Kyllä                              |
| `check:dead-code`            | Käyttämättömien vientien ja tiedostojen ratchet (knip) ei heikkene perustasoon nähden                                                                                                               | Kyllä                              |
| `check:compression-budget`   | Pakkausvertailun budjetti — moottorikohtaiset token-säästöjen vähimmäistasot eivät saa heikentyä                                                                                                    | Kyllä                              |
| `check:type-coverage`        | Tyypitetyn koodin prosenttiosuuden ratchet (`type-coverage`) ei heikkene; korvaa suurelta osin `typecheck:noimplicit:core`-tarkistuksen                                                             | Kyllä                              |
| `check:codeql-ratchet`       | Avoimien CodeQL-hälytysten määrä ei heikkene (luetaan `gh api`:n kautta; ohitetaan hallitusti ilman tunnusta) — päivitystiheys ja manuaalinen käynnistys: katso alta kohta ”CodeQL-ratchet”         | Kyllä                              |
| `check:type-scale-ratchet`   | Kitin tyyppiasteikko: alle 12 px:n koot ja `font-bold`-esiintymät vain `src/`-hakemistossa vähenevät (`typeScaleSubFloorSizes`, `typeScaleFontBold`); myös pre-commit-hookissa                      | Kyllä                              |

#### Kattavuuden ratchet suoritetaan tehtävässä `test-coverage`

`quality-baseline.json`-tiedoston `coverage.*`-mittareita ei arvioida tehtävässä `quality-gate`. Tehtävä
`test-coverage` (”Kattavuus”) arvioi ne itse heti yhdistetyn raportin
(`coverage/coverage-summary.json`) muodostavan vaiheen jälkeen:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` säilyttää mittarit, joiden nimi alkaa annetulla etuliitteellä, ja `--except <prefix>`
  säilyttää kaikki muut mittarit (`scripts/quality/lib/metric-filter.mjs`). Kun käytössä on `--only coverage.`
  kerääjä lukee vain kattavuusyhteenvedon eikä mitään muuta: ei ESLint-hakua eikä lint-tulosta, joten `test-coverage` ei riipu tehtävästä `lint`.
- Tehtävän `test-coverage` ajo on tiukka: siinä ei ole `--allow-missing`-valitsinta, joten jos raportti ei sisällä jotakin perustason `coverage.*`-mittaria,
  tehtävä epäonnistuu. Jos suodatin ei valitse yhtään perustason mittaria (etuliitteen kirjoitusvirheen vuoksi), prosessi päättyy koodiin 2 sen sijaan, että se onnistuisi nollalla mittarilla.
- Jokainen perustason mittari arvioidaan täsmälleen yhdessä kahdesta tehtävästä;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lukee perustason ja `ci.yml`-tiedoston
  ja epäonnistuu, jos osiot menevät päällekkäin tai jokin mittari jää niiden ulkopuolelle.

Miksi jako tehtiin: aiemmin `quality-gate` odotti tehtävää `test-coverage` vain lukeakseen kattavuusyhteenvedon,
mikä siirsi koko tehtävän CI:n kriittisen polun loppuun, ja sen `--allow-missing`-valitsin muutti puuttuvan
kattavuusraportin ohitetuksi kattavuuden ratchet-tarkistukseksi. Deterministiset ratchet-tarkistukset
suoritetaan nyt riippumatta siitä, mitä yksikkötestien osiot tai kattavuustehtävä sattuvat tekemään. Kattavuuden
heikkeneminen epäonnistuttaa tehtävän `test-coverage` (tarkistus ”Kattavuus”), ei enää tarkistusta ”Quality Ratchet”.

#### Yksikkötestien kattavuus: yhdistetty osioittain

Jokainen `test-unit`-osio yhdistää oman V8:n raakakattavuutensa, ja `test-coverage` yhdistää 16
tulosta päätöksen tekeväksi raportiksi. Jokaisessa tapahtumassa (pull requestissa, push-tapahtumassa,
omni-queue-ehdokkaassa, `merge_group`-tapahtumassa tai dispatch-tapahtumassa):

- jokainen osio suorittaa testikokoelman V8:n raakakattavuudella, sinetöi sen (`prepare-v8-coverage.mjs pack`),
  yhdistää sinetöidyn artefaktin yhdeksi osittaiseksi aggregaatiksi (`prepare-v8-coverage.mjs merge-shard`,
  käyttäen sisäänottomenettelyä, vahvistusta ja yhdistämistä, joita `prepare` käyttää) ja lataa sen nimellä
  `coverage-partial-<attempt>-<shard>`. Osittainen artefakti sisältää sinetöidyn raakamanifestin, josta se
  yhdistettiin (`pack-manifest.json`, tavu tavulta). Onnistunut osio ei lataa mitään muuta; epäonnistunut osio
  lataa silti raakatiedostonsa nimellä `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` valitsee kunkin osion tuottajan komennolla `select-v8-coverage.mjs <receipt> 16
partial` (osion viimeisin onnistunut suoritus, jonka paketointi-, yhdistämis- ja latausvaiheet on suoritettu:
  sääntö, jota raaka-artefaktit noudattivat, oman vastaanottokäytäntönsä
  `v8-shard-partial-provenance-v1` mukaisesti), lataa nämä 16 osittaista artefaktia artefaktitunnisteen perusteella,
  yhdistää ne (`prepare-v8-coverage.mjs combine`) ja muodostaa c8-raportin yllä mainituilla kynnysarvoilla ja kattavuuden ratchet-tarkistuksella.

Se epäonnistuu suljetusti. `combine` pysäyttää työn ennen c8:n suorittamista, kun osittainen
tulos puuttuu, kuuluu toiseen yritykseen, ajoon tai ehdokkaaseen, sitä on muutettu (sen pakattu
tai raaka tiiviste), se on raaka artefakti osittaisen tuloksen nimellä, se ei ole kuitin
valitsema, se yhdistettiin eri checkout-juuren alla kuin muut tai se ilmoittaa raaka-aineistoja,
tavuja tai ehdokaslähteitä, jotka poikkeavat sen sisältämästä sinetöidystä manifestista.
`prepare` ja `merge-shard` kieltäytyvät osittaisesta tuloksesta raaka artefaktin nimellä, ja
jokaisen odotetun shardin on tuotava instrumentoitua kattavuutta. Sinetöityä manifestia koskeva
tarkistus on deklaratiivinen: se todistaa, että osittainen tulos ja sen sisältämä manifesti
täsmäävät, ei sitä, että osittainen tulos muodostettiin kyseisistä raakatiedostoista. Siksi
osittainen tulos, joka on väärennetty ja sinetöity uudelleen täsmäävän manifestin kanssa,
läpäisee tarkistuksen, kuten väärennetty raaka artefakti läpäisi aiemmin.
`tests/unit/build/v8-shard-partials.test.mjs` ja
`tests/unit/build/v8-partial-selection.test.mjs` lukitsevat nämä estot;
`tests/unit/build/ci-coverage-per-shard.test.mjs` lukitsee työnkulun ja suorittaa sen vaiheet
alusta loppuun.

Todellisissa ajoissa mitattuna (46251359087 ja 46277472990): osittainen tulos vie 25–29 Mt,
kun shardin raaka artefakti vei 2,6–2,8 Gt. Shardin suoritus kestää 40–70 s kauemmin:
`merge-shard` kestää 55–90 s, kun taas sen korvaama raakalataus kesti 15–26 s. Hitaimman
shardin, jonka sisällä yhdistäminen mitattiin, suoritusaika oli 27,8 minuuttia, eli noin
7 minuuttia alle `test-unit`-rajan, joka on 35 minuuttia (jokaisessa tapahtumassa).
Yhdistämisvaiheella on kaksi aikarajaa, joten juuttunut yhdistäminen epäonnistuu vaiheessa ja
shard säilyttää silti raakatiedostonsa: komento suoritetaan työn shellissä komennolla
`timeout --kill-after=30s 300`, ja vaiheen 6 minuutin `timeout-minutes` jää runner-agentin
varmistavaksi takarajaksi. Pelkkä agentin aikaraja ei lauennut, kun ehdokkaan b156 shard 3
juuttui (työ 142010779551, joka peruutettiin työn aikarajassa 30 minuuttia myöhemmin). Sen
kasa on 2048 Mt jokaista V8-eristettä kohti: pääsäie ja enintään 4 tarkistussäiettä pysyvät
runnerin 16 Gt:n sisällä, kun 8192 Mt kutakin kohti olisi sallinut 40 Gt. Aika säästyy
`test-coverage`-vaiheessa: se ei enää lataa raaka artefakteja (126–259 s; 211 Mt osittaisia
tuloksia 21,8 Gt:n sijaan), vapauta ensin runnerin levytilaa (52–147 s; hallinnoidulla
runnerilla oli ennen kyseisen vaiheen suorittamista vapaana 87 Gt) eikä suorita enää raakaa
yhdistämistä, jonka vuoksi yhdistäminen + raportti + portti kesti 711–764 s; `combine` kesti
26–29 s.

**Yksi muutos luvuissa.** Shardikohtainen yhdistäminen vastaa kaikkien raakatulojen täyttä
yhdistämistä suorituskertojen määrässä jokaisessa funktion jokaisessa siirtymäkohdassa
(87 079 funktiota verrattiin kyseisessä ajossa, eikä yhdenkään määrä poikennut), ja sama pätee
lauseisiin, riveihin ja funktioihin, jotka olivat identtiset. Se ei kuitenkaan vastaa sitä,
miten vierekkäiset alueet sisäkkäistyvät: yhdistämiskirjasto liittää jokaisessa vaiheessa
saman määrän sisältävät vierekkäiset alueet yhteen, joten sisäkkäisyys riippuu järjestyksestä,
jossa näytteet kohtaavat, ja c8 laskee yhden haaran aluetta kohti. Kyseisessä ajossa
shardikohtainen yhdistäminen laski 1 360 katettua haaraa enemmän ja yhteensä 1 359 haaraa
enemmän: 84,86 prosentista tuli 84,93 prosenttia (+0,07 prosenttiyksikköä). Kyse on
menetelmän kertaluonteisesta siirtymästä, ei kohinasta: samojen syötteiden järjestyksen
muuttaminen täydessä yhdistämisessä muutti haarojen määrää enintään 5:llä 10 838:sta
159 raakatiedoston otoksessa. Kattavuuden kiristys ei muutu tämän vuoksi:
`coverage.branches` (perustaso 65,08, suunta ylöspäin) epäonnistuu vain pudotuksesta, ja
`--require-tighten` on neuvoa-antava, kun taas `_policy.requireTighten` on `false`
(nopeusvaihe). Julkaisu mittaa perustason uudelleen, ei tämä muutos.

**Miten vaihdosta päätettiin.** Vaihtoon asti shardikohtainen yhdistäminen suoritettiin
vetopyynnöissä varjona täyden yhdistämisen rinnalla, ja
`scripts/ci/compare-v8-coverage-shadow.mjs` vertasi niitä (artefakti
`coverage-shadow-compare`, säilytys 14 päivää). Sen `acceptable` edellytti myös, että
haarojen kokonaismäärät pysyvät mitatun järjestyskohinan sisällä (0,05 % vertailuarvosta).
Edellä kuvattu sisäkkäisyysero ylittää tämän rakenteellisesti, joten vaihdon kriteeri on
`equivalent`: samat syötteet, skriptit, funktiot ja lähdekartat, sama määrä jokaisessa
siirtymäkohdassa sekä identtiset lauseet, rivit ja funktiot. Täysi yhdistäminen
(`prepare`, jota `select-v8-coverage.mjs` käyttää edelleen, kun tyyppiä ei nimetä) ja
vertailu säilyvät paikallista käyttöä varten: yhdistä samat sinetöidyt raakatiedostot
molemmilla tavoilla ja vertaa tuloksia.

**Tunnettu rajoitus.** Osittainen tulos ei sisällä muunnoksen todisteita, joten `combine` ei
voi kuvata lähteen yhden shardin asettelua toisen shardin päälle: se kieltäytyy heti
osittaisista tuloksista, jotka on yhdistetty eri checkout-juurten alla
(`partial-checkout-roots-differ`). Hallinnoidut runnerit tekevät checkoutin yhden polun
alle, joten niiden shardit eivät koskaan poikkea toisistaan. Repositorion muuttuja, joka
ohjaa vetopyynnön testishardit itse ylläpidettyihin paikkoihin (poissa käytöstä 2026-10-28),
suorittaa ne eri polkujen alla: käytössä ollessaan jokaisen tällaisen vetopyynnön Coverage-työ
epäonnistuu kyseisellä estolla, kunnes osittaiset tulokset sisältävät kyseiset todisteet
(`docs/ops/RUNNER_BOX.md`).

Yhden tapauksen tiedetään muuttavan suorituskertojen määriä: funktiotason näyte
(ilman lohkotietoja), joka sisältää määrän. V8 ilmoittaa funktiot ilman lohkotietoja vain,
kun niitä ei ole koskaan suoritettu, eikä 171 tuhannessa todellisessa funktio-otoksessa
esiintynyt yhtäkään, joka olisi sisältänyt määrän. Kasvava yhdistäminen säilyttäisi kahden
ensimmäisen tällaisen näytteen määrän, joten tulos riippuisi siitä, mitkä näytteet kohtaavat
ensin.

### Työ: `quality-extended`

Sekoitettu työ ilman työkohtaisen tason `continue-on-error`-asetusta: vaihe, joka välittää
`--ratchet`-valitsimen, epäonnistuttaa työn, jos mitattu tulos heikkenee tiedostoon
`quality-baseline.json` verrattuna. Vain `check:circular-deps` ja tarkistimen
asennusvaihe ovat neuvoa-antavia (vaihekohtainen `continue-on-error: true`). Ulkoiset
tarkistimet asennetaan komennolla `gh release download`; `check:secrets` ohittaa itsensä
(poistumiskoodi 0), kun gitleaks puuttuu, kun taas `check:vuln-ratchet`, `check:workflows`
ja `check:openapi-breaking` epäonnistuvat suljetusti, jos niiden mittaustulos puuttuu.

| Skripti                  | Vahvistaa                                                                                                                                                                                                                                                     | Estävyys                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:circular-deps`    | Ei kehäriippuvuuksia (dpdm)                                                                                                                                                                                                                                   | **Ohjeellinen**                            |
| `check:bundle-size`      | Bundlen koko ei ylitä ylärajaa; myös mittaamaton koko aiheuttaa virheen                                                                                                                                                                                       | **Estävä `--ratchet`-asetuksella**         |
| `check:secrets`          | Salaisuuksien tarkistus (gitleaks) — ohitetaan, jos binääri puuttuu                                                                                                                                                                                           | **Estävä `--ratchet`-asetuksella**         |
| `check:vuln-ratchet`     | Riippuvuuksien haavoittuvuudet (osv-scanner) eivät heikkene — `--ratchet` aiheuttaa tilan INCOMPLETE (poistumiskoodi 2), jos mittausta ei ole tehty                                                                                                           | **Estävä `--ratchet`-asetuksella**         |
| `check:workflows`        | Workflown linttaus (actionlint + zizmor); puuttuvat tai rikkinäiset tarkistimet, virheelliset raportit tai puuttuva ratchet-vertailukohta aiheuttavat tilan INCOMPLETE. Kelvolliset löydökset noudattavat valittua tiukkaa, ohjeellista tai ratchet-käytäntöä | Suoritettava; zizmor-ratchet estävä CI:ssä |
| `check:openapi-breaking` | Julkinen API-sopimus kiinnitettyjä tapahtumacommitteja vastaan (PR:n merge-base, pushia edeltävä commit, merge-groupin base; ajastettu/manuaalinen checkout käyttää ensimmäistä vanhempaa); pakollinen mittaus epäonnistuu suljetusti                         | **Estävä `--ratchet`-asetuksella**         |

### Työ: `docs-sync-strict`

Suoritetaan dokumentaatio- tai koodimuutoksille, jotka ovat hyväksytyissä PR:issä kohteena `main` tai `release/**`. Estää yhdistämisen virheen sattuessa.
Myös `quality.yml`-tiedoston `docs-gates`-työ suorittaa `check:docs-all`-tarkistuksen näille muutoksille.

| Skripti                        | Vahvistaa                                                                                                                                                                                                     | Estävyys                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `check:docs-all`               | Metatarkistus, joka suorittaa alla olevat 6 alitarkistusta peräkkäin                                                                                                                                          | Kyllä                                 |
| ↳ `check:docs-sync`            | CHANGELOG- ja OpenAPI-versioiden yhdenmukaisuuden, tiukat `llm.txt`-peilit, kun PR muokkaa juuritiedostoa, sekä täydet peilitarkistukset julkaisutilassa                                                      | Kyllä                                 |
| ↳ `check:docs-counts`          | Proosassa olevat määrät (palveluntarjoajien määrä, migraatioiden määrä jne.). Kaksi tilaa: `pr` ominaisuus-PR:issä, `release` muualla — katso kohta ”Johdetut arvot” jäljempänä                               | Kyllä                                 |
| ↳ `check:env-doc-sync`         | Jokainen `.env.example`-tiedoston ympäristömuuttuja on dokumentoitu dokumentaation taulukossa ja päinvastoin                                                                                                  | Kyllä                                 |
| ↳ `check:deprecated-versions`  | Ilmoittaa versiot, jotka on nimenomaisesti liitetty OmniRouteen (3.6.x ja aiemmat). Ohittaa päivämäärät.                                                                                                      | Vain `--strict`-asetuksella           |
| ↳ `check:doc-links`            | Dokumentaation sisäiset markdown-linkit viittaavat olemassa oleviin tiedostoihin (`[text]`/`(path)`-muoto)                                                                                                    | Kyllä                                 |
| ↳ `check:fabricated-docs`      | Dokumentaatiossa mainitut reitit, ympäristömuuttujat, CLI-komennot, hook-nimet ja tiedostopolut ovat olemassa koodikannassa. Tiukka tarkistus `--strict`-asetuksella; ilman lippua epäonnistuminen sallitaan. | Kyllä (`--strict`-asetuksella CI:ssä) |
| `check:cli-i18n`               | CLI:n `t()`-avaimet ovat olemassa tiedostossa `bin/cli/locales/en.json` (molemmissa tiloissa); pt-BR / zh-CN / zh-TW vastaavat `en.json`-tiedostoa vain julkaisutilassa                                       | Kyllä                                 |
| `check:openapi-coverage`       | OpenAPI-määritys kattaa vähintään todellisten reittien ratchetilla määritetyn vähimmäismäärän                                                                                                                 | Kyllä                                 |
| `check:openapi-security-tiers` | Tiedoston `openapi.yaml` suojaustasomerkinnät ovat yhdenmukaisia `routeGuard.ts`-luokitusten kanssa                                                                                                           | **Ohjeellinen**                       |
| `check:openapi-routes`         | Jokainen tiedoston `openapi.yaml` polku viittaa todelliseen `route.ts`-tiedostoon (hallusinaatioiden estäminen)                                                                                               | Kyllä                                 |
| `check:docs-symbols`           | Jokainen `docs/**/*.md`-tiedostojen `/api/...`-viittaus viittaa todelliseen `route.ts`-tiedostoon (hallusinaatioiden estäminen)                                                                               | Kyllä                                 |
| `i18n translation drift`       | `docs/i18n/**`-peilit verrattuna tiedostoon `.i18n-state.json` — ohjeellinen PR:issä (peilit päivitetään käännösaallon yhteydessä), tiukka push-tapahtumissa ja öisin                                         | **Ohjeellinen** PR:issä               |

#### Käännöspeilit ovat johdettuja tiedostoja (PR-tila vs. julkaisutila)

Käännösaalto (`docs/i18n-*` / `chore/i18n-*`, mukaan lukien ajoitettu
`i18n-mirror-refresh.yml`) ja julkaisun päivitys kirjoittavat uudelleen käännetyt peilit ja `.i18n-state.json`-tiedoston.
Ominaisuus-PR:t, jotka muuttavat juuren `llm.txt`-tiedostoa, sisältävät myös sen mekaaniset kopiot. Peilien portit
ratkaisevat tilansa `scripts/check/lib/gateMode.mjs`-tiedoston kautta tässä järjestyksessä: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` ja sitten Actions-tapahtuma. Paikalliset ajot käyttävät oletuksena `release`-tilaa.

- `check:docs-sync` suorittaa kaikki tarkistukset release-tilassa. PR-tila tarkistaa package.json/OpenAPI-
  versiot, juuren CHANGELOG-otsikot ja vanhentuneet dokumentit. `config/quality/derived-paths/*.json`-tiedostossa
  käännöskirjoittajaksi määritetty head-haara suorittaa molemmat peilitarkistukset tiukasti. PR, joka muokkaa
  `llm.txt`-tiedostoa tai sen kopioita, suorittaa tiukan `llm.txt`-tarkistuksen, ja PR, joka muokkaa käännettyjä
  CHANGELOG-peilejä, suorittaa tiukan CHANGELOG-tarkistuksen. Molemmat dokumenttityöt käyttävät Actionsin PR:n
  yhdistämissitoumuksen ensimmäistä vanhempaa diff-pohjana. Kun PR muuttaa juuren `llm.txt`-tiedostoa, suorita
  `node scripts/i18n/sync-llm-mirrors.mjs` ja commitoi sen tulos juurimuutoksen mukana. Muiden PR:ien
  yhdenmukaisuustarkistus sallii perityn `llm.txt`-poikkeaman, kun jokainen peili on olemassa, säilyttää
  `---`-erottimen ja sisältää joko juuren rungon tai rungon, jonka useimmat peilit jakavat.
- `check:pr-derived-paths` sallii nämä mekaaniset kopiot juuren `llm.txt`-muutoksen rinnalla, kun commitoidut
  kopiot vastaavat perusversioista tuotettua kopioijan tulostetta, mukaan lukien niiden kielikohtaiset otsakkeet.
  Muut käännökset noudattavat nykyisiä johdettujen perheiden sääntöjä.
- Esikäsittelykomento suorittaa `check-docs-sync.mjs --mode=pr`, koska tavallinen paikallinen ajo käyttää oletuksena
  release-tilaa, jossa pohjasta peritty vanhentunut peili estäisi kaikki seuraavat commitit, kunnes käännösaalto
  suoritetaan. Sama sääntö koskee kaikkia Husky-hookin suorittamia tilatietoisia portteja: hook välittää
  `--mode=pr`-parametrin, ja release-tilan ajot tuottavat tiukan tuloksen.
- Peilisisällön yksikkötestit (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release-tila varmistaa jokaisen kieliversion. PR-tila varmistaa vain peilit, jotka ovat
  ajan tasalla englanninkielisen lähteen kanssa `.i18n-state.json`-tiedoston mukaan (koko tiedoston tiiviste
  tai testin kiinnittämän osion tallennettu osion tiiviste), ja ohittaa vanhentuneet perustelun kera.
  `target_hash`-alkuperätarkistukset suoritetaan jokaiselle kieliversiolle molemmissa tiloissa. Ajantasaisuus
  määritetään kunkin `## `-osion perusteella, yksikkö `run-translation.mjs` laskee tiivisteet; pitkä osio
  (tämän tiedoston porttiluettelo muodostaa siitä noin puolet) tarkoittaa, että mikä tahansa siinä tehty muutos
  vanhentaa kyseiset peilit, ja niiden PR-tilan varmennukset ohitetaan seuraavaan aaltoon asti. Jos englanninkielinen
  lähde ei enää sisällä ankkuria, käytetään koko tiedoston vertailua.
- `i18n translation drift` — informatiivinen PR:issä, tiukka push-tapahtumissa, öisin ja julkaisun luonnissa,
  jotta vanhentunutta peiliä ei voida toimittaa julkaisuun.

`scripts/i18n/sync-llm-mirrors.mjs` (viedään myös muodossa `syncLlmMirrors()`, parametrilla `--dry-run`)
kirjoittaa `llm.txt`-peilit uudelleen PR:ssä, joka muuttaa niiden lähdettä. Julkaisun päivitys, käännösaalto
ja ajoitettu `i18n-mirror-refresh.yml` suorittavat sen myös. Ajoitettu päivitys havaitsee perityn poikkeaman
kuiva-ajolla ja synkronoi kopiot ennen `check:docs-all`-tarkistusta.

`docs/diagrams/`-hakemiston kaksitoista README-SVG:tä luodaan automaattisesti
(`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` luo ne kaikki uudelleen). Jokaisella on
tavuvertailuun perustuva yksikkötesti (`tests/unit/docs/readme-*-svg.test.ts`, työ `test-unit`), joka epäonnistuu,
kun commitoitu tiedosto on vanhentunut release-tilassa; PR:ssä `check:generated-artifacts` arvioi SVG:n, jota PR
muokkaa, ja pohjan poikkeama jätetään julkaisun päivityksen tehtäväksi (katso [Luodut tiedostot ja julkaisun yhteydessä
kirjoitetut johdetut perustasot](#generated-files-and-derived-baselines-written-at-release)) — ja
`check:docs-counts` lukee kanoniset luvut niiden `<text>`-solmuista — minkä vuoksi ääriviivojen luontivaihe
säilyttää jokaisen ääriviivaksi muutetun merkkijonon tiedostossa näkymättömänä `<text>`-elementtinä. SVG:n
kanonisten lukujen tarkistus lukee tiedostot, jotka on lueteltu muuttujassa
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg` sekä `public/images/tier-flow-dark.svg` ja `tier-flow-light.svg`;
free-forever-, catalog-entry-, recurring-pool- ja scoring-factors-väitteet lukevat lisäksi
`promise-pillars.svg`-, `free-tier-budget.svg`- ja `strategies-grid.svg`-tiedostoja. Näiden
generaattoreiden piirtämät luvut (palveluntarjoajien kokonaismäärä, MCP-työkalut, reititysstrategiat,
free-forever-palveluntarjoajat jne.) tulevat faktatilannekuvasta `docs/reference/derived-facts.json`
tiedoston `scripts/docs/readmeFacts.mjs` kautta, eivät literaaleista, joten kaavion luominen uudelleen
millä tahansa haaralla tuottaa saman kuin commitoidun tiedoston. `free-tier-budget.svg` piirtää rivinsä
samasta tilannekuvasta (`code.freeTierBudget`, faktaluotaimen tallentama katalogin yhteenveto), joten
`FREE_MODEL_BUDGETS`-muutos päätyy korttiin seuraavan päivityksen yhteydessä sen sijaan, että CI muuttuisi
punaiseksi.

### Johdetut arvot: `pr`- ja `release`-porttitilat

Ominaisuus-PR ei koskaan kirjoita arvoa, joka riippuu sen pohjan tilasta: palveluntarjoaja-, migraatio-,
MCP-työkalu- ja strategiamäärät, README-SVG:iden luvut tai faktatilannekuva. Yksi vaihe laskee ne kaikki
uudelleen: `npm run release:refresh-derived`, jonka suorittavat julkaisu ja öinen johdettujen arvojen
päivitys-PR. Siksi **julkaisujen välillä pohja on tarkoituksella jäljessä reaaliaikaisesta koodista**, ja
portti tai testi, joka vertaisi puuta reaaliaikaiseen koodiin, olisi punainen jokaisessa PR:ssä sen jälkeen,
kun sisarhaara on lisännyt palveluntarjoajan. Johdettuja arvoja arvioivat portit suoritetaan siksi toisessa
kahdesta tilasta, jotka ratkaistaan `scripts/check/lib/gateMode.mjs`-tiedoston avulla (ensimmäinen osuma
voittaa):

1. `--mode=pr|release` komentorivillä;
2. `OMNIROUTE_GATE_MODE`-ympäristömuuttuja (`pr` tai `release`);
3. automaattisesti GitHub Actions -tapahtumasta: `pull_request`, jonka head ei ole `release/v*`,
   `merge_group` tai push kohteeseen `omni-queue/**` → `pr`; kaikki muu (push, schedule,
   dispatch, julkaisu-PR `release/v* → main`, mikä tahansa paikallinen suoritus) → `release`.

Mitä `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) epäonnistuessaan ilmoittaa kussakin tilassa:

| Tila      | Epäonnistuu                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Tarvitsee reaaliaikaiset faktat |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `release` | Jokainen tarkistus, tiukka yhtäsuuruus puusta kerättyihin faktoihin nähden (portin aina käyttämä toiminta): vanhentunut lukumäärä, versio, kattavuuden alaraja tai SVG-numero on STRICT-poikkeama                                                                                                                                                                                                                                                                      | Kyllä                           |
| `pr`      | Vain muutoksen aiheuttama, PR:n base-haaraan verrattuna samoilla väitepoimijoilla tarkistettu sisältö: (1) tämän tarkistuksen ja tiedoston hallittu arvo, jota ei ollut basessa ("PR muokkasi hallittua numeroa — palauta rivi basen tekstiksi"); (2) vaadittu väite, joka oli basessa mutta jonka head-haara menetti. Faktoja tarvitsemattomat sisältöinvariantit suoritetaan kuten release-tilassa; vain releaselle tarkoitetut tarkistukset luetellaan ja ohitetaan | Ei                              |

Agentin ohjetiedostot eivät sisällä lainkaan johdettuja lukumääriä: `AGENTS.md`, `llm.txt` (ja sen
`docs/i18n/*/llm.txt`-kopiot), bs:n `AGENTS.md`-haara, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` ja kaikki `skills/*/SKILL.md`-tiedostot
viittaavat lähteeseen (esimerkiksi `ROUTING_STRATEGY_VALUES` tiedostossa
`src/shared/constants/routingStrategies.ts`) ja sen sijaan `npm run facts` -komentoon. Invariantti
"Ei johdettuja lukumääriä (agentin ohjetiedosto …)" epäonnistuu, jos siellä on jokin lukumäärä
(providerit, migraatiot, MCP-työkalut ja scopet, reititysstrategiat, pisteytystekijät, tilapaketit)
molemmissa tiloissa, joten releasen päivitys ei koskaan joudu kirjoittamaan ohjetiedostoa uudelleen.

`pr`-tilassa kirjoittajahaara voi muokata hallittuja arvoja: `chore/derived-*` (öinen
päivitys-PR), `release/v*` sekä käännösaallot `docs/i18n-*` ja `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Jonoprosesseja (`merge_group`, Mergify-luonnokset,
`omni-queue/**`) ei arvioida uudelleen: niissä yhdistetään PR:t, jotka portti on jo arvioinut
yksitellen.

Palautuskoodit: `0` puhdas · `1` STRICT-poikkeama (tai `--strict`-valitsimella pehmeä poikkeama) tai
hallittujen arvojen rikkomus · `2` infrastruktuuri — koodifaktoja ei voitu kerätä (tsx-luotain
epäonnistui tai aikakatkaistiin; aikakatkaisu on `OMNIROUTE_FACTS_TIMEOUT_MS`, oletusarvo 600000 ms)
tai PR:n diff-baseta ei voitu ratkaista CI:ssä. Palautuskoodi 2 ei koskaan tarkoita dokumentaation
poikkeamaa: suorita työ uudelleen tai korjaa ympäristö.

Missä kukin tila suoritetaan:

| Missä                                                                                                  | Tila                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ominaisuus-PR — `ci.yml`-työ `docs-sync-strict`, `quality.yml`-vaihe "Docs accuracy"                   | `pr` (automaattinen); työ välittää perustan muodossa `BASE_SHA` ja tekee checkoutin arvolla `fetch-depth: 2`                                                                                                                       |
| `merge_group`, `omni-queue/**`-ehdokkaat, yhdistämisjunan koko porttiluettelo                          | `pr`                                                                                                                                                                                                                               |
| Julkaisu-PR (`release/v* → main`), pushit, ajastetut ja manuaaliset ajot                               | `release`                                                                                                                                                                                                                          |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                           | HARD-kohteet suoritetaan arvolla `OMNIROUTE_GATE_MODE=pr` ("rikkoiko kanta tämän?"); DRIFT-kohde `derived-refresh` suorittaa komennon `npm run release:refresh-derived -- --check` (tiukka näkymä, ei koskaan avaa base-red-tilaa) |
| Release (`/generate-release`-vaiheet 0a ja 1; taidon kytkentä on erillinen omistajan hyväksymä muutos) | `npm run release:refresh-derived` kirjoittaa johdetut tiedostot; julkaisu-PR:n omat tarkistukset suoritetaan sen jälkeen `release`-tilassa                                                                                         |
| `nightly-derived-refresh.yml` (päivittäin, korkein `release/vX.Y.Z`, ohitetaan release-freezen aikana) | `npm run release:refresh-derived -- --profile=nightly`; muutosten ilmetessä se pitää yhden PR:n avoinna haarasta `chore/derived-refresh`; ei koskaan yhdistä sitä                                                                  |

Sen taustalla olevat komennot:

- `npm run facts` tulostaa jokaisen johdetun luvun JSON-muodossa (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` tulostaa yhden arvon, `--snapshot` lukee commitoidun tilannevedoksen elävän puun sijaan. Palautuskoodi on 2, kun tietoja ei voida kerätä.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) laskee johdetut
  tiedostot uudelleen yhdellä suorituksella tässä järjestyksessä (`--only=`-asetuksen vaiheiden tunnisteet): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (tilannevedos), `docker-pulls`, `numbers`
  (määräportin uudelleenkirjoitussuunnitelma sovellettuna dokumentaatioon ja sen jälkeen vietyinä dokumentaation
  `docs/i18n/`-peileihin), `readme-diagrams`, `skills` (luotu `SKILL.md`), `e2e-timings` (ohitetaan, kunnes puu
  sisältää `syncE2eTimings`-toiminnon), `ui-keys` (poistaa avaimet, jotka `en.json` pudotti, ja asetuksella
  `--rewritten-since=<ref>` — oletuksena `origin/main` — lisää uudelleen jonoon englanninkieliset arvot, jotka on
  kirjoitettu uudelleen viimeisimmän julkaisun jälkeen; arvot käännetään samalla suorituksella ympäristössä tai
  `.env`-tiedostossa määritetyllä taustapalvelulla (`OMNIROUTE_TRANSLATION_*`, vain nämä avaimet luetaan) tai
  Google-moottorilla. Ilman taustapalvelua se ei koskaan kirjoita `__MISSING__`-merkintöjä: release-profiili
  epäonnistuu, nightly ohittaa avaimet ja `--allow-untranslated` kirjoittaa ne tarkoituksella), `llm-mirrors`
  ja `verify-generated` (kirjoituksen jälkeen `check:generated-artifacts`- ja `check:agent-skills-sync`-tarkistusten
  on läpäistävä release-tilassa; ohitetaan asetuksella `--check` ja kun `--only` jättää sen pois; virhe
  palauttaa koodin 2). `changelog`-vaihe otetaan käyttöön erikseen (`--with-changelog`, vain release-profiilissa). `--profile=nightly`
  ei koskaan muuta versioväittämää. Asetuksella `-- --check` se ei kirjoita mitään ja palauttaa koodin 1,
  kun jokin tiedosto muuttuisi tai hallinnoitu arvo vaatisi manuaalisen muokkauksen (molemmat luetellaan);
  infrastruktuurivirhe palauttaa koodin 2. `--json` tulostaa tuloksen JSON-muodossa. `docker-pulls`-vaihe laskee
  `diegosouzapw/omniroute`- ja `cheaperinference/omniroute`-kuvien latausmäärät Docker Hubissa ja kirjoittaa
  muotoillun tunnuksen tiedostoon `docs/badges/docker-pulls.json`. Vaihe ohitetaan asetuksella `--check`, ja
  päivitys jatkuu olemassa oleva tunnistetiedosto ennallaan, jos Docker Hub -pyyntö epäonnistuu.
- `docs/reference/derived-facts.json` on viimeisimmän päivityksen käyttämien tietojen tilannevedos. Vain
  päivitys kirjoittaa siihen. README SVG -generaattorit lukevat sitä, ja PR-aikaiset yksikkötestit vertaavat
  commitoitua dokumentaatiota ja luotuja tiedostoja siihen — eivät elävään koodiin. Testijoukon ainoa elävä
  vertailu on "julkaisupäivitys sulkee kierroksen" tiedostossa
  `tests/unit/check-docs-counts-sync.test.ts`: elävien tietojen avulla muistiin sovellettu päivityksen
  uudelleenkirjoitussuunnitelma ei jätä raportoimatta mitään STRICT-poikkeamaa, ja uudelleensuunnittelu ei muuta mitään.

Toista paikallisesti (paikallinen ajo käyttää oletusarvoisesti `release`-tilaa):

```bash
npm run check:docs-counts                                       # release: tiukka, elävät tiedot
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # se, minkä perusteella ominaisuus-PR arvioidaan
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # se, mitä julkaisu kirjoittaisi uudelleen
```

Jos ratkaistavaa perustaa ei ole (ei `BASE_SHA`-/`BASE_REF`-arvoa eikä paikallista
`origin/release/v<version>`-haaraa), paikallinen
`pr`-ajo tulostaa varoituksen ja ohittaa eron tarkistamisen epäonnistumisen sijaan.

### Työ: `i18n-ui-coverage`

| Komentosarja                      | Vahvistaa                                                                                                                                                                                                                                            | Estävä                       |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `check-ui-keys-coverage` (inline) | Käyttöliittymän i18n-avainten kattavuus on ≥ 65 %                                                                                                                                                                                                    | Kyllä (molemmat tilat)       |
| `check:ui-icu`                    | Jokainen jokaisen käyttöliittymäluettelon viesti kääntyy `IntlMessageFormat`-muotoon                                                                                                                                                                 | Kyllä (molemmat tilat)       |
| `check-ui-value-drift` (inline)   | Uudelleenkirjoitettu englanninkielinen **arvo** ei jätä jälkeensä vanhentunutta käännöstä                                                                                                                                                            | Kyllä (vain release-tilassa) |
| `check-new-key-coverage` (inline) | **Uusi** englanninkielinen avain on käännetty jokaiselle kielialueelle — `__MISSING__:`-merkintä hylätään                                                                                                                                            | Kyllä (vain release-tilassa) |
| `check-key-completeness` (inline) | Jokainen käyttöliittymäluettelo (ja `--catalog=cli`-valitsimella jokainen CLI-luettelo) sisältää täsmälleen `en.json`-tiedoston avainjoukon; `pr`-tilassa jokainen PR:n muuttama luettelo tarkistetaan merge-basessa olevaan vastaavaan luetteloon   | Kyllä (molemmat tilat)       |
| `check-translation-ratio`         | Kielialuekohtainen oikeiden käännösten suhde (englannin kanssa identtiset / paikkamerkki- / puuttuvat merkkijonot sallittujen poikkeusten ulkopuolella) ei saa ylittää tiedoston `config/quality/i18n-translation-baseline.json` arvoa + joustovaraa | Kyllä (vain release-tilassa) |

Vaatii asetuksen `fetch-depth: 0` — arvojen muuttumisen tarkistus vertaa `en.json`-tiedostoa merge-basessa olevaan versioon.

**Kaksi tilaa (13.11.2026 alkaen).** Ominaisuus-PR lisää tai kirjoittaa uudelleen avaimia tiedostoissa `en.json` (ja
`bin/cli/locales/en.json`) eikä koske mihinkään muuhun kielialueeseen; `check:pr-derived-paths` (työ `pr-test-policy`,
perhe `config/quality/derived-paths/translation.json`) epäonnistuu, jos ominaisuus-PR tekee näin. Muut kielialueet
saatetaan ajan tasalle kerran julkaisua kohden komennolla `release:refresh-derived`, joka kutsuu funktiota
`syncUiKeys()` tiedostossa `scripts/i18n/sync-ui-keys.mjs` (lisää puuttuvat avaimet, poistaa pudotetut avaimet, merkitsee
uudelleenkirjoitettujen englanninkielisten tekstien käännökset `rewrittenSinceRef`-merkinnällä ja kääntää ne), tai
käännösaallon avulla. Tarkistukset lukevat tilan tiedostosta `scripts/check/lib/gateMode.mjs`: `pr`-tilassa (ominaisuus-PR:t,
`merge_group`, `omni-queue/**`) yllä mainitut release-tilan tarkistukset tulostavat `SKIP reason=pr-mode` ja päättyvät
paluuarvoon 0; `release`-tilassa (julkaisu-PR, `main`-haaraan tehdyt pushit, `workflow_dispatch`, paikalliset ajot) ne
ovat edelleen tiukkoja, ja julkaisu-PR:ssä diff-tietoiset tarkistukset saavat arvon `BASE_REF=origin/main`, jolloin ne
arvioivat kaikki syklin lisäämät tai uudelleenkirjoittamat avaimet. Ominaisuus-PR:n tuloksen voi esikatsella paikallisesti
asetuksella `--mode=pr`.

PR:ää, joka muuttaa edelleen kielialueluetteloita `pr`-tilassa (käännösaalto, julkaisun päivitys tai pelkkä käännöskorjaus),
ei ohiteta: `check-key-completeness` arvioi jokaisen muutetun luettelon suhteessa saman luettelon merge-basessa olevaan
versioon (`scripts/i18n/lib/touched-catalogs.mjs`) ja epäonnistuu, jos luettelosta puuttuu avain, jota `en.json` ei sisällä,
oikea käännös muuttuu `__MISSING__:`-merkinnäksi tai englanninkieliseksi tekstiksi tai arvo ei enää käsittele
englanninkielisen merkkijonon paikkamerkkejä/tageja, joita PR ei muuttanut. PR:ssä uusi luettelo sisältää koko `en.json`-tiedoston
avainjoukon. Tämä kattaa niiden PR:n muuttamien luetteloiden osalta sen, mitä suhde- ja CLI-vastaavuustarkistukset näkisivät.

Kielialueiden vastaavuuden yksikkötestit (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) noudattavat samoja tiloja tiedoston `tests/_helpers/localeParityMode.ts` kautta: `pr`-tilassa
ne ohittavat avainvastaavuuden väitteet ja jättävät julkaisupäivityksen vastuulle niiden avainten paikkamerkkien vastaavuuden,
joiden englanninkielinen teksti muuttui merge-basesta lähtien (kaikki avaimet, jos yksikkötestityön matala kloonaus ei pysty
lukemaan sitä). Tämä apufunktio on **ainoa** sallittu tilariippuvainen ohitus:
`check:test-masking` laskee `.skip(`-kutsut ja `{ skip: true }` -rakenteet, mutta ei sen palauttamaa laskettua rakennetta
`{ skip: "<reason>" }`, joten `tests/unit/locale-parity-mode.test.ts` vahvistaa luettelon testeistä, jotka saavat käyttää sitä —
yhden lisääminen on luetteloon tehtävä tarkistettu muutos.

#### `check-ui-value-drift` — vanhentuneiden käännösten tarkistus

Havaitsee yhden i18n-regression, jota muut tarkistukset eivät rakenteellisesti pysty näkemään: englanninkielinen arvo
kirjoitetaan uudelleen ja aiemmasta englanninkielisestä tekstistä johdetut käännökset jäävät ennalleen, jolloin
muunkieliset käyttäjät näkevät edelleen vakuuttavasti muotoiltua mutta nyt virheellistä tekstiä.

Tämä otettiin oikeasti käyttöön. `oauthModal.googleOAuthWarning` kirjoitettiin uudelleen, kun Antigravityn
kirjautumisapuohjelma otettiin käyttöön (#5203); **39 kaikkiaan 43 kielialueesta** säilytti tekstin, jossa käyttäjiä kehotettiin
"kopioimaan koko URL-osoite ja liittämään se tähän" — toimintoon, jota kyseinen palveluntarjoaja ei pysty suorittamaan. Tämä
jäi huomaamatta tapaukseen #8463 asti, koska:

- `sync-ui-keys` täydentää vain **puuttuvia** avaimia, ei koskaan vanhentuneita;
- `check-ui-keys-coverage` laskee avaimen _olemassaolon_, joten vanhentunut käännös katsotaan kattavuudeksi;
- `check-translation-drift` seuraa dokumentaation peilejä polussa `docs/i18n/<locale>/**.md` —
  se ei koskaan lue tiedostoja `src/i18n/messages/*.json`. Se suoritetaan työssä `docs-sync-strict`: PR:issä ohjeellisena,
  pushien ja yöajojen yhteydessä tiukkana; käännösaalto päivittää peilit, ei ominaisuus-PR:ää.

**Diff-tietoinen, ei baselineen perustuva.** Se vertaa merge-basessa olevaa `en.json`-tiedostoa
työpuuhun; jokaisen muuttuneen englanninkielisen arvon kohdalla lokalisaatio, jossa on edelleen
muuttumaton käännös, on vanhentunut. Tämä **jäädyttää aiemmin olemassa olevan velan** tarkoituksella —
diffistä ei voi selvittää, mistä vanhasta englanninkielisestä tekstistä pitkään käytössä ollut käännös
on peräisin, joten tarkistus arvioi vain nykyisen muutoksen koskemia kohtia. Vaihtoehto (avainkohtainen
hash-baseline) tuottaisi noin 600 kt:n kokoisen generoidun tiedoston, joka olisi kolme kertaa suurin
olemassa oleva baseline ja muuttuisi jokaisen i18n-PR:n yhteydessä.

Sen voi täyttää kahdella tavalla:

1. päivitä kyseiset käännökset tai
2. aseta niiden arvoksi `__MISSING__:<new english>` — runtime tarjoaa tällöin korjatun englanninkielisen
   tekstin (`src/i18n/request.ts::deepMergeFallback`, #7258), ja avain lisätään käännösjonoon.

Jos merkkijonon **merkitys** muuttui, suosi **avaimen uudelleennimeämistä**: uusi avain ei voi periä
vanhentunutta käännöstä. Tätä mallia käytettiin tapauksessa #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Poistuu koodilla 0 ja tulostaa `SKIP reason=base-unresolved`, kun base-katalogia ei voi lukea
(shallow clone ilman base-refiä), samalla tavoin kuin `check-openapi-breaking`. Vain release-tilassa:
feature-PR kirjoittaa englanninkielisen tekstin uusiksi ja lopettaa siihen; release-päivitys merkitsee
sen jälkeensä jättämät käännökset (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`,
sama `findStaleTranslations`).

### Job: `i18n`

Täysi i18n-validointimatriisi (yksi job lokalisaatiota kohden). Koko job on ohjeellinen.

| Skripti                         | Vahvistaa                                      | Estää yhdistämisen                                       |
| ------------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | Käännösten kattavuuden lokalisaatiokohtaisesti | **Ohjeellinen** (`continue-on-error: true` koko jobissa) |

### Job: `pr-test-policy`

Suoritetaan vain pull requesteille.

| Skripti                | Vahvistaa                                                                                                                                                       | Estää yhdistämisen |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `check:pr-test-policy` | PR:ien, jotka muuttavat tuotantokoodia hakemistoissa `src/`, `open-sse/`, `electron/` tai `bin/`, on sisällettävä testejä tai päivitettävä niitä (Hard Rule #8) | Kyllä              |
| `check:test-masking`   | Muutetut testitiedostot eivät vähennä assertien nettomäärää eivätkä lisää `assert.ok(true)` -tautologioita                                                      | Kyllä              |
| `check:pr-evidence`    | PR:n kuvauksessa viitataan muutoksen testi-/VPS-näyttöön (toteuttaa Hard Rule #18:n etsimällä PR-tekstistä — hauras, katso Backlog)                             | Kyllä              |

### Job: `test-vitest`

Suoritetaan `build`-jobin jälkeen. Epäonnistuminen estää yhdistämisen.

| Testikokonaisuus | Vahvistaa                                                               | Estää yhdistämisen                                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-palvelimen (110 työkalua), autoCombon ja välimuistin — vitest-ajuri | Kyllä                                                                                                                                                                |
| `test:vitest:ui` | UI-komponenttien testit — vitest-ajuri                                  | **Estää yhdistämisen** — aiemmin olemassa olevat epäonnistumiset on nimenomaisesti rajattu pois tiedostossa `vitest.config.ts`; uudet epäonnistumiset kaatavat jobin |

### Job: `test-doc-pinned`

Suoritetaan pull requestille, joka ei sisällä dokumentteja tai viestikatalogeja muuttavaa koodia
(`code != 'true'` ja `docs == 'true'` tai `i18n == 'true'`). Epäonnistuminen estää yhdistämisen
(ehto `pr-without-code`, joka vastaa jobin `if`-ehtoa).

Tällainen PR ohittaa yksikkö-, Vitest- ja integraatiojobit, mutta jotkin testit lukevat dokumentin tai
katalogin tiedostona (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 asti ne suoritettiin vain omni-queue-eräajossa, jossa yhden
rikkoneen docs-PR:n vuoksi koko erä muuttui punaiseksi.

| Skripti                                       | Tekee                                                                                                                                                             |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listaa seurantaan kuuluvat testitiedostot, joissa nimetään muuttunut dokumentti tai katalogi tai hakemisto, joka sisältää sen                                     |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Suorittaa kyseisen listan `test:unit:ci:shard`-, `test:integration:ci`-, `test:vitest`- ja `test:vitest:ui`-komennoilla, jotka luetaan tiedostosta `package.json` |

Muutetut tiedostot luetaan pull requestin merge-commitista, ensimmäistä vanhempaa verraten mergeen
(`git diff --name-only --no-renames HEAD^1 HEAD`): mitä PR muuttaa basen kärjen päällä, uudelleennimeämisen
molemmat polut mukaan lukien. Job ei nimeä tapahtuman SHA:ta eikä hae mitään, ja se epäonnistuu, jos
checkout ei ole kahden vanhemman merge.

Testi nimeää tiedoston polkuliteraalilla, importilla (suhteellisella tai aliasien `@/` ja
`@omniroute/open-sse/` kautta) tai interpoloinnin sisältävällä templatella, jonka staattinen hakemisto
lasketaan mukaan (`docs/i18n/${locale}/...` nimeää `docs/i18n`). Yksi auttajataso seurataan:
`tests/`- tai `scripts/`-hakemistossa oleva ei-testimoduuli, joka nimeää muuttuneen tiedoston, kiinnittää
jokaisen sitä importoivan testin tai sen polun nimeävän testin. Valinta tehdään mieluummin liian laajana
kuin liian suppeana. Tiedosto, josta mikään tämän jobin testisarja ei kerää testejä (e2e-määrittely tai
alipaketin testi), listataan jobin yhteenvedossa eikä sitä suoriteta.

Tyhjä valinta päättää työn ennen yhtäkään asennusta. Kun diffissä on koodia, työ ohitetaan: yksikkötesti-, Vitest- ja integraatioajot suorittavat kaikki testit.

Mitä valinta ei edelleenkään pysty näkemään ja mikä suoritetaan siksi edelleen vain eräajossa:

- dokumentti, joka saavutetaan kahden tai useamman apumoduulin kautta (apuohjelman apuohjelma);
- dokumentti, jonka testin käynnistämä skripti lukee nimeämättä skriptin polkua literaalina, tai jonka `src/`- tai `open-sse/`-hakemiston moduuli lukee ja jonka testi tuo sisään.

### Yöaikaiset työnkulut (ajastettu, neuvoa-antava)

Nämä suoritetaan cron-ajastuksella (ja `workflow_dispatch`-tapahtumalla), eivät koskaan PR:issä. Kaikki ovat neuvoa-antavia.

| Työnkulku              | Vahvistaa                                                                                                                                                                                              | Estävyys          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `nightly-property`     | fast-check-ominaisuustestit satunnaisella siemenellä ja suurella suorituskertojen määrällä                                                                                                             | **Neuvoa-antava** |
| `nightly-resilience`   | keon kasvun raja, kaaosvikojen injektointi sekä k6-kuormitus- ja kestotesti                                                                                                                            | **Neuvoa-antava** |
| `nightly-llm-security` | promptfoo-injektiosuoja (estotila) ja garak-luotaukset (ohitetaan ilman palveluntarjoajan salaista avainta)                                                                                            | **Neuvoa-antava** |
| `nightly-schemathesis` | OpenAPI-sopimuksen fuzz-testaus (schemathesis) käynnissä olevaa OmniRoutea vasten käyttäen tiedostoa `docs/openapi.yaml` — tuo esiin määritysrikkomukset / käsittelemättömät 500-virheet (Vaihe 8 B.4) | **Neuvoa-antava** |
| `nightly-mutation`     | Stryker-mutaatiotestauksen pistemäärä nopeassa yksikkötestiväylässä — eloon jäävät mutantit tuovat esiin heikot assertit                                                                               | **Neuvoa-antava** |
| `nightly-compat`       | Node-moottorin yhteensopivuusmatriisi tuettujen `engines.node`-alueiden välillä                                                                                                                        | **Neuvoa-antava** |

Suorituskyvyn lähtötasot (keko, TTFB, koontiaika) tallennetaan, mutta niitä ei käytetä portinvartijoina: katso [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Nopeusvaihe (2026-08-30 → v4.0 LTS): jokaista perustasoa väljennettiin 20 %

Omistajan päätös (2026-08-30): v4.0:n modulaaristamiseen asti toimitusnopeus on tärkeämpää
kuin velkarajan pitäminen. Jokaista **numeerista** porrastusperustaa väljennettiin 20 % yhdellä
auditoitavalla kertaa, ja vaihe ilmoitetaan tiedostossa `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Mitä muuttui                                                                                                                                                                                                                        | Missä                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — pienempi on parempi -määrät ×1.2, suurempi on parempi -prosenttiosuudet ÷1.2 (kattavuuden alaraja 60 säilytettiin, `eslintErrors` pysyy arvossa 0, `eslintWarnings` 0 → 20 % jäädytetystä suppression-määrästä) | `quality-baseline.json` (`_relax_velocity_2026_08_30`-merkintä sisältää kaikki ennen → jälkeen -arvot) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                    | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, jokainen `frozen[*]`- / `testFrozen[*]`-rivin raja ×1.2                                                                                                                                                           | `file-size-baseline.json`                                                                              |
| tiedostokohtaiset / TS-koodikohtaiset määrät ×1.2                                                                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                 | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` muuttuu ohjeelliseksi, kun `_policy.requireTighten === false`                                                                                                                                                   | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| öinen `bank-ratchet-shrinks`-ajo keskeytetään (se tallettaisi mitatun pienennyksen ja kumoaisi pelivaran)                                                                                                                           | `.github/workflows/nightly-release-green.yml`                                                          |

Sallittujen luetteloita (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,
…) **ei** käsitellä budjetteina, eikä niitä muutettu. Hyväksy/hylkää-käytännön portit (salaisuudet, SQL-säännöt,
dokumentaatio-/ympäristösopimus, i18n-pariteetti, yksikkötestit) ovat ennallaan — punainen testi on edelleen punainen testi.

**Työkalut**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — kertaluonteinen
  väljennys (`scripts/quality/relax-baselines.mjs`); kieltäytyy suorittamasta ajoa uudelleen samalla merkinnällä.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` —
  mittaa jokaisen numeerisen portin CI:n tapaan ja tulostaa kunkin portin jäljellä olevan pelivaran
  (`scripts/quality/baseline-headroom.mjs`). Öinen `baseline-headroom`-työ julkaisee taulukon työnkulun ajon
  yhteenvedossa ja lataa JSON-/Markdown-raporttinsa nimellä `baseline-headroom-<run_id>`, ja niitä säilytetään
  90 päivän ajan. Varoitus- ja kriittiset rivit osoittavat portit, jotka ovat 10 %:n sisällä rajastaan tai
  jo ylittävät sen. Tarkastele näitä raportteja varhaisena varoituksena budjettien kulumisesta; tarkista
  ongelmallisen portin `_rebaseline_*`-merkinnät. Työ ei enää luo tai päivitä pysyvää issuea; #12149 säilyttää
  aiemman raporttihistorian.

**Uuden koodin tila (Clean-as-You-Code) — 2026-08-30 alkaen, vain PR:n pikapolku**

`pull_request`-tapahtumissa `quality.yml` välittää `--base-ref <PR base SHA>` komennoille
`check:file-size`, `check:complexity-ratchets` ja `check:dead-code`. Komentojen
`check:complexity-ratchets` ja `check:dead-code` osalta portti vertaa HEADia merge-baseen,
**rajoitettuna PR:n muuttamiin tiedostoihin** (`scripts/check/newCodeMode.mjs`: merge-base
materialisoidaan väliaikaiseen `git worktree`-hakemistoon, ESLint/knip suoritetaan siellä ja HEADissa,
ja tiedostokohtaiset määrät erotetaan):

- **estävä** — PR lisäsi syklomaattisia/kognitiivisia rikkomuksia tai kuolleita vientiobjekteja muuttamiinsa tiedostoihin
  (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` lokissa);
- **ohjeellinen** — globaali kokonaismäärä verrattuna jäädytettyyn perustasoon. Peritty ajautuminen ei koskaan
  merkitse viatonta PR:ää punaiseksi; ajautuminen jäädytetään uudelleen julkaisun täsmäytyksessä ja sitä seurataan
  headroom-työllä.

`check:file-size` käyttää perusviittausta omilla ehdoillaan (`scripts/check/check-file-size.mjs`, #8522):
se tarkistaa kaikki lähde- ja testitiedostot puussa, lukee kunkin rivimäärän PR:n perustasolla komennolla
`git show` ja epäonnistuu tiedoston kohdalla vain, jos se kasvaa suuremmaksi kuin sen perustason yläraja
(`frozen` / `testFrozen` tai `cap` / `testCap` perustason ulkopuoliselle tiedostolle) ja perustason koko.
Perustasolla jo ajautunut tiedosto ei siksi koskaan merkitse viatonta PR:ää punaiseksi.

`check:boundary:ratchet` soveltaa samaa sääntöä yhteen lukuunsa
(`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR-tapahtumissa sekä
`quality.yml`-työnkulun nopeat tarkistukset että `ci.yml`-työnkulun lint-työ välittävät PR:n
perus-SHA:n, peruscommit mitataan `git archive` -viennistä, ja PR epäonnistuu vain, kun sen
`open-sse → src` -reunojen määrä ylittää suuremman arvoista `metrics.boundaryOpenSseToSrc`
ja perustan reunamäärästä. Perustan ylärajan ylittävä poikkeama ilmoitetaan
(`base drift herdado`), mutta viatonta PR:ää ei koskaan merkitä epäonnistuneeksi; push →
main säilyttää absoluuttisen ylärajan, ja ratkaisemattoman perus-SHA:n tapauksessa käytetään
varoituksen kera sitä.

Omni-jonon ehdokas (push kohteeseen `omni-queue/**`, katso
[OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)) käsitellään samalla tavalla kuin pull request:
molemmat työnkulut välittävät ehdokkaan perustan
(`needs.changes.outputs.candidateBase`) parametrina `--base-ref`, ja
`check:ts7-diagnostics-ratchet` suoritetaan myös sitä vasten. Kahden uuden koodin portin
vertailuperustana käytetään kyseistä SHA:ta itsessään, ei ylimmän merge-commitin ensimmäistä
parenttia, joten jokainen erän pull request arvioidaan.

`workflow_dispatch`-ajot, release-green-tarkistus ja öinen headroom-työ eivät käytä PR:n
perustaa, vaan säilyttävät absoluuttisen (globaalin) vertailun. Kattavuus, duplikaatio ja
tyyppikattavuus pysyvät toistaiseksi globaaleina (niiden työkalut eivät tuota tiedostokohtaista
diffiä edullisesti) — ehdokkaita samaan käsittelyyn.

**Vaiheen sulkeminen versiossa v4.0 (LTS = aiempaa tiukempi, ei ”paluu normaaliin”)**

1. Puhtaassa `release/v4.0.0`-kärjessä: `npm run quality:headroom --json` tietueeksi, sitten
   `npm run quality:ratchet -- --update`, `check:file-size --update`,
   `check:complexity-ratchets --update`, `check:dead-code --update`, kunkin tyyppitarkistusportin
   `--update` — jokainen perustaso laskee mitattuun arvoon.
2. Poista `_policy` tiedostosta `quality-baseline.json` (aktivoi uudelleen `--require-tighten` ja öisen
   pankituksen), palauta `THRESHOLD = 36` (tai suurempi) tiedostossa `check-openapi-coverage.mjs`.
3. Tiukenna mitattua tasoa edelleen siellä, missä modulaaristaminen tuotti hyötyä: tiedostokoon
   `cap` takaisin arvoon 1000 (tai 800), kattavuuden alarajat +5, moduloitujen pakettien
   kuolleet viennit arvoon 0.

## Ratchet-perustaso (`quality-baseline.json`)

Ratchet-moottori (`scripts/quality/check-quality-ratchet.mjs`) lukee tiedoston `quality-baseline.json`
ja vertaa sitä juuri kerättyyn tiedostoon `quality-metrics.json`. Mikä tahansa epsilon-arvon
ylittävässä määrin heikentyvä mittari epäonnistuttaa koontiversion. Tiedostossa `ci.yml` moottori
suoritetaan kahdesti perustason erillisillä osilla: `--only coverage.` kohdassa `test-coverage` ja
`--except coverage.` kohdassa `quality-gate` (katso
[Coverage-ratchet suoritetaan kohdassa `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Tällä hetkellä seurattavat mittarit:

| Mittari               | Suunta | Merkitys                               |
| --------------------- | ------ | -------------------------------------- |
| `eslintWarnings`      | `down` | ESLint-varoitusten määrä ei saa kasvaa |
| `coverage.statements` | `up`   | Lausekattavuus ei saa laskea           |
| `coverage.lines`      | `up`   | Rivikattavuus ei saa laskea            |
| `coverage.functions`  | `up`   | Funktiokattavuus ei saa laskea         |
| `coverage.branches`   | `up`   | Haarakattavuus ei saa laskea           |

Perustason päivittäminen aidon parannuksen jälkeen:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Valitsin `--update` kirjoittaa mitatut nykyarvot tiedostoon `quality-baseline.json`.
Parannuksen kirjaaminen on julkaisu-/yöajotyötä, ei ominaisuus-PR:n työtä: `--require-tighten`
(Fase 6A.5) epäonnistuttaa kirjaamattoman parannuksen vain julkaisutavassa (push, ajoitus,
julkaisu-PR ja paikalliset ajot). Ominaisuus-PR:ssä (`pr`-porttitila) se tulostaa parannuksen
tietona ja onnistuu; regressio epäonnistuu molemmissa tiloissa. Nopeusvaiheen aikana se on
kaikkialla ohjeellinen (`_policy.requireTighten: false`). Katso
[Luodut tiedostot ja johdetut perustasot, jotka kirjoitetaan julkaisun yhteydessä](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-ratchet: päivitystiheys ja manuaalinen käynnistys

**Laajuus.** Pull requestin yhteydessä (`CODEQL_RATCHET_SCOPE: auto` tiedoston `ci.yml` → `quality-gate` ja
tiedoston `quality.yml` → `lint-guard` kohdalla) portti arvioi, mitä PR lisää: PR:n oman analyysin avoimet
CodeQL-hälytykset (`refs/pull/N/head`, HEAD-commitissa), joiden hälytysnumero ei ole avoinna
perushaarassa. Se epäonnistuu vain, kun PR lisää vähintään yhden hälytyksen ja perushaaran määrä
sekä lisätyt hälytykset ylittävät `metrics.codeqlAlerts.value`-arvon. Se odottaa HEADin analyysiä
enintään ajan `CODEQL_RATCHET_WAIT_SECONDS` verran (900 molemmissa työnkuluissa;
`--wait` ohittaa sen) ja tekee kyselyn 60 sekunnin välein. 5xx-virhe yritetään uudelleen kerran.
Jos analyysiä ei ole tai tapahtuu jokin muu API-virhe, se käyttää alla kuvattua julkaisulaajuutta
ja ilmoittaa siitä lokissa. Kun perushaara on jo rajan yläpuolella, PR-laajuus tulostaa
`::warning`-merkinnän ("release over the CodeQL ceiling: N > M") PR-tarkistukseen mutta ei
epäonnistuta PR:ää. PR:n tuloksen voi toistaa paikallisesti komennolla
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Missä julkaisulaajuus estää.** Julkaisulaajuus vertaa oletushaaran avoimien hälytysten määrää
raja-arvoon. Se estää vain `main`-haaraan tehdyissä pusheissa: `ci.yml` ja `quality.yml`
suoritetaan push-tapahtumassa vain haaroille `main` ja `omni-queue/**`, vaihe käyttää
`continue-on-error`-asetusta omni-queue-ehdokkaalla, ja Release-Green kirjaa sen DRIFT-kohteeksi,
joka ei koskaan avaa base-red-tilaa. Siksi ennen `main`-haaraa julkaisun rajan ylitys ei estä
mitään: kaksi PR:ää, jotka kumpikin lisäävät yhden hälytyksen perustasoon 5, onnistuvat molemmat,
ja julkaisu saavuttaa arvon 7 ilman punaista tarkistusta; myöhemmissä PR:issä näkyy vain
`::warning`. Valinnainen `validate-release-green.mjs --codeql-hard` (oletusarvoisesti pois
käytöstä; omistaja päättää) tekee rajan ylittävästä mitatusta määrästä HARD-tilan, jolloin se
avaa base-red-ongelman, joka estää yhdistämiset. Ohitettu mittaus pysyy DRIFT-tilassa. Sen
käyttöönotto tiedostossa `nightly-release-green.yml` edellyttää lisäksi oikeutta
`security-events: read` ja muuttujaa `GH_TOKEN` validointivaiheessa. Ilman niitä ratchet ohittaa
mittauksen ja kohteen ilmoituksena on "not measured".

Julkaisulaajuus lukee **säilön tilan, joka päivitetään aikataulun mukaan — ei PR-kohtaisesti.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ilmoittaa
`state: configured`, `schedule: weekly`: kyseessä on GitHubin oletusasetusten mukainen
skannaus, ei joka push-tapahtumassa tehtävä analyysi. Seurauksena on, että alertteja
KORJAAVAN PR:n yhdistämisen jälkeen julkaisulaajuus lukee edelleen vanhaa, suurempaa määrää,
kunnes seuraava ajoitettu skannaus suoritetaan. Avoimet PR:t arvioidaan PR-laajuudessa, joten
vanhentunut julkaisumäärä ei enää muuta niitä punaisiksi.

**Manuaalinen päivitys**: `gh workflow run codeql.yml --ref release/vX.Y.Z` suorittaa
analyysin uudelleen ja julkaisee hälytykset uudelleen muutamassa minuutissa. Lue ensin
`.github/workflows/codeql.yml` — sen otsakkeessa selitetään, että se on vain
`workflow_dispatch`-käytössä, **koska se on ristiriidassa GitHubin "default setup" -asetuksen
kanssa** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
`push`-/`pull_request`-/`schedule`-laukaisinten palauttaminen edellyttää ensin **omistajan
toimenpidettä**: Settings → Code security → CodeQL: Default → Advanced. Älä lisää
`schedule:`-laukaisinta ilman tätä vaihtoa — se tuottaa vain epäonnistuvia ajoja.

**Tiukenna perustaso määrän pienennyttyä** — `node scripts/check/check-codeql-ratchet.mjs
--update` kirjoittaa uuden mitatun määrän tiedostoon `quality-baseline.json` →
`metrics.codeqlAlerts.value`, jotta ratchet ei hiljaisesti salli regressiota takaisin vanhaan
raja-arvoon. Esimerkki (2026-09-02/03): PR #12502 korjasi 7 todellista hälytystä
(mitattujen avoimien hälytysten määrä 13 → 6); PR #12530 tiukensi jäädytetyn perustason
arvosta 11 arvoon 6 vastaamaan tätä; jäljelle jääneet 6 hälytystä hylättiin tämän jälkeen
hälytyskohtaisilla perusteluilla, jolloin avoimia jäi 0.

**Hälytysten hylkäämisestä päättää ylläpitäjä (Hard Rule #14)** — älä koskaan hylkää CodeQL-hälytystä
tallentamatta teknistä perustelua hylkäyskommenttiin: `won't fix` upstream-protokollan vaatimukselle,
`used in tests` testivakioille, `false positive` puhdistimelle, jota CodeQL ei pysty havaitsemaan
(ennakkotapaus: `docs/security/ERROR_SANITIZATION.md`).

## Testien uudelleenyritysperiaate (WS5.4, v3.8.49)

Uudelleenyritys koskee jokaista suorittajaa erikseen, ei koskaan maailmanlaajuisena oletuksena — yleinen uudelleenyritys muuttaa todelliset regressiot
näkymättömiksi satunnaisiksi virheiksi:

| Suorittaja       | Käytäntö                                                                                                                                                                          | Syy                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` vain CI:ssä, yhdessä asetuksen `trace: on-first-retry` kanssa                                                                                                        | Selaimen/verkon ajoitus on aidosti epädeterminististä; uudelleenyritys jäljityksen kanssa muuttaa satunnaisen virheen diagnosoitavaksi artefaktiksi |
| Vitest           | Ei maailmanlaajuista uudelleenyritystä. Todistetusti satunnaisesti virheilevä testi saa eksplisiittisen testikohtaisen uudelleenyrityksen (näkyy diffissä ja tarkistetaan PR:ssä) | Karanteenilista säilyy repositoriossa eikä koskaan ole läpinäkymätön                                                                                |
| node:test (unit) | Ei uudelleenyrityksiä koskaan                                                                                                                                                     | Satunnaisesti virheilevä yksikkötesti on testiinsä liittyvä virhe — korjaa se, älä aja sitä uudelleen                                               |

Tavoitellut SLO-arvot, kun satunnaisten virheiden telemetria on käytettävissä (WS5.2/5.3): <1 % satunnaisten virheiden osuus testiä kohden
("korjaa nyt" -kynnys), ≥95 % läpäisyaste putkea kohden. Alan viitearvot —
kalibroi ne omien mittaustemme perusteella.

## Julkaisutason räikän poikkeama (WS5.5, v3.8.49)

Kun räikkä (tiedostokoko, monimutkaisuus, eslint-varoitukset) taantuu PUHTAAN julkaisun
kärjessä — eli yhdistämisten YHDISTELMÄ aiheutti taantuman eikä yksikään PR yksinään toista
taantumaa omassa haarassaan — korjaus kuuluu **julkaisuvastaavalle, kerran,
julkaisuhaarassa**: suosi erottamista/refaktorointia; määritä perustaso uudelleen vain dokumentoidun
perustelumerkinnän kanssa. Älä koskaan siirrä yhdistelmäpoikkeamaa osallistujan PR:ään äläkä koskaan
määritä perustasoa uudelleen PR-kohtaisesti (se piilottaa todelliset regressiot). Tee ensin ero:
toista virhe puhdasta kärkeä vasten erillisessä worktree-työpuussa, ennen kuin oletat PR:si aiheuttaneen sen.

## Julkaisun yhteydessä kirjoitettavat generoidut tiedostot ja johdetut vertailuarvot

Suunnitelma 2026-11-13 (”johdetut numerot ja tekstit ratkaistaan vasta julkaisun yhteydessä”): ominaisuus-PR muuttaa
**lähdettä** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, taitoluetteloa,
ilmaistason luetteloa ja uutta e2e-määritystä. Se ei generoi tästä lähteestä laskettuja tiedostoja uudelleen
eikä kirjaa mitattua parannusta vertailuarvoon. Nämä tiedostot kirjoitetaan uudelleen kerran julkaisuvirkistyksellä
(`release:refresh-derived`) tai öisellä virkistys-PR:llä. Aiemmin jokainen rinnakkainen
PR sisälsi oman uudelleengeneroidun kopionsa, joka joutui ristiriitaan seuraavan yhdistämisen yhteydessä (2026-11-13:
30 avointa PR:ää 321:stä kirjoitti `PROVIDER_REFERENCE.md`:n uudelleen, 26–28 kirjoitti README-kaaviot uudelleen).

**Vartija.** `check:pr-derived-paths` (työ `pr-test-policy`) epäonnistuu ominaisuus-PR:ssä, joka koskee
tiedostoa, joka kuuluu hakemiston `config/quality/derived-paths/` perheeseen:

| Perhe       | Tiedostot                                                                                                                                                                                                                                                               | Uudelleenkirjoittaja                                                                                                                                                                   |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; kaksitoista generoitua README SVG:tä; `skills/*/references/**`; `SKILL.md`-tiedostot, joissa ei ole mukautettua lohkoa | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (öisin), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                       | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

Kirjoittajat (`release/v*`, `chore/derived-*` ja vertailuarvojen tapauksessa `chore/bank-ratchet-*`) on vapautettu tästä
säännöstä. Samoin on PR, joka muuttaa vain yhtä perhettä ja sen oheistiedostoja (perheelle `generated`: generaattoriskriptit,
niiden testit, agenttitaitojen syötteet — `src/shared/constants/agentSkills.ts`, käsin kirjoitetut `skills/**`-dokumentit,
`docs/openapi.yaml` — sekä `changelog.d/**`), esimerkiksi hero-asettelun muutos yhdessä uudelleengeneroidun SVG:n kanssa
tai taitojen korjaus, jonka testi lukee uudelleengeneroidut `SKILL.md`-tiedostot. `SKILL.md`, jossa on
käsin kirjoitettu `<!-- skill:custom-start -->` -lohko, ei kuulu perheeseen: sen mukautettua lohkoa voi edelleen
muokata ominaisuuden vieressä.

Orpojen puhdistusta ei myöskään arvioida perheiden perusteella: PR voi poistaa tiedoston
`docs/i18n/<locale>/<doc>`, kun yhdistämiskannassa oli kyseinen peilaus ja `<doc>`-tiedostoa ei enää ole PR:n
lopputilassa, ja se voi muokata `.i18n-state.json`-tiedostoa vain poistaakseen tällaiset dokumentit `sources`-luettelosta.
Vartija luettelee nämä tiedostot kohdassa `orphan-cleanup`. Sellaisen dokumentin peilauksen poistaminen, joka on
edelleen olemassa, on edelleen rikkomus: mikään muu putki ei seuraa tätä tilaa, ja `llm.txt`- ja `CHANGELOG.md`-peilauksilla
on omat kirjoittajansa.

**Tarkistukset porttitilan mukaan** (`scripts/check/lib/gateMode.mjs`; apuohjelma
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                            | `pr` (feature PR, queue batch)                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | jokaisen taidon on vastattava generaattorin tulostetta                                   | vain taidot, joiden generoimaa tekstiä (mukautetun lohkon ulkopuolella) tai `references/`-hakemistoa PR muokkaa; muussa tapauksessa `SKIP reason=pr-mode`                                                                                 |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | jokaisen SVG:n on vastattava generaattoria; jokaisella speksillä on oltava ajoitustietue | vain PR:n muokkaamat artefaktit; muut `SKIP reason=pr-mode`; ilman vertailupohjaa → jokainen artefakti arvioidaan (fail-closed)                                                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | jokainen SVG                                                                             | vain PR:n muokkaama SVG, kun pohja voidaan ratkaista; `test-unit`-testin pinnallisella PR-checkoutilla ei ole pohjaa, joten testi ohitetaan siellä syyllä `SKIP reason=base-unresolved` ja `check:generated-artifacts` vastaa vertailusta |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | jokaisella speksillä on oltava tietue                                                    | sama sääntö kuin SVG-testeillä (uusi speksi suoritetaan mediaanipainolla)                                                                                                                                                                 |
| `check-quality-ratchet.mjs --require-tighten`                               | pankittamaton parannus epäonnistuu (ellei kyseessä ole `_policy`)                        | parannus raportoidaan, mutta se ei koskaan aiheuta epäonnistumista; regressio aiheuttaa edelleen epäonnistumisen                                                                                                                          |

Julkaisutila säilyttää näiden tarkistusten ennen jakoa käyttämät tulokset, poistumiskoodit ja viestit; enintään
yksi rivi lisätään, ja siinä nimetään ratkaistu tila (`[agent-skills-sync] mode=release (auto: local run)`).
Testit ohitetaan node:testin `{ skip: releaseOnlyUnlessTouched(...) }`-valinnalla, jonka
`check:test-masking` luettelee vain raportointiin tarkoitetussa lohkossa (se ei ole `.skip(` eikä `{ skip: true }`, joten
sitä ei lasketa kovaksi ohitukseksi). `check:generated-artifacts` suoritetaan, kun pohja voidaan ratkaista: työssä
`lint` (`fetch-depth: 0`), heti `check:agent-skills-sync`-tarkistuksen jälkeen. Paikallisesti
`npm run check:generated-artifacts -- --mode=pr` näyttää, mitä tämä vaihe arvioi PR:ssä. `check:docs-counts`-tarkistuksen
tarjoajien kokonaismäärien ristiintarkistus ("Provider reference total (doc vs live modules)") kuuluu
määrälaskentaporttiin ja noudattaa kyseisen portin omia tiloja.

Ei tarkoituksella kuulu mihinkään ryhmään: ihmisten päättämät käytäntötiedostot
(`gate-manifest.json`, sallittujen luettelot,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) sekä raja-arvot, joita
feature PR saattaa joutua muokkaamaan yhdessä koodin kanssa (`quality-baseline.json`-mittarimerkinnät,
typecheck-, tiedostokoko- ja monimutkaisuusperustat, `eslint-suppressions.json` — joita pre-commit
ESLint-ajon aikana karsitaan, kun PR korjaa jäädytetyn rikkomuksen). `src/i18n/routeNamespaces.generated.json` on myös
generoitu, mutta se säilyy feature PR:issä: sovellus tuo sen ajonaikaisesti, joten se ei voi odottaa päivitystä.

## Räikkärajojen pienennysten tallettaminen — alaspäin suuntautuva liike (#8584)

Räikkä on vain puoliksi automaattinen, ja juuri väärältä puolelta. Ylärajan **nostaminen** on
manuaalinen JSON-muokkaus, joka kestää kymmenen sekuntia ja on nopein tapa vapauttaa virhetilassa oleva PR.
Ylärajan **laskeminen** edellyttää, että joku suorittaa komennon `--update` ja commitoi tuloksen — ja ennen kuin
`bank-ratchet-shrinks`-työ otettiin käyttöön, mikään työnkulku ei tehnyt sitä. Mitattu seuraus
(2026-07-25): 18 jäädytettyä tiedostoa oli jo uusien tiedostojen 800 rivin ylärajan tasolla tai sen alapuolella, pahin
132-kertaisesti (`src/shared/validation/schemas.ts`, 19 rivillä 2 523:n yläraja);
monimutkaisuuden yläraja nousi `1794 → 2169` noin 37 perustason uudelleenmääritysmerkinnän aikana ja laski tasan kerran
(−1); ja ”tiukenna komennolla `--update` seuraavalla kierroksella” kirjoitettiin 31 kertaa mutta toteutettiin
kerran. Yläraja, joka säilyy sen oikeuttaneen koodin jälkeen, muuttaa huomaamatta jokaisen valmiin
pilkkomisen kasvunvaraksi sille, joka muokkaa tiedostoa seuraavaksi.

`nightly-release-green.yml` → työ **`bank-ratchet-shrinks`** sulkee tämän silmukan:

|           |                                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------------------ |
| Suoritus  | `schedule` (3×/päivä) + `workflow_dispatch` — tarkoituksella **ei** `push`                                   |
| Mittaus   | korkein `release/vX.Y.Z`, sama ratkaisu- ja injektiosuoja kuin `release-green`                               |
| Kirjoitus | `check:file-size --update` ja `check:complexity-ratchets --update` (molemmat rakenteeltaan vain pienentäviä) |
| Varmistus | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                     |
| Toimitus  | yksi aina ajan tasalla oleva PR julkaisuhaaraa vasten — pakkopäivitetään, ei koskaan roskapostiteta          |

Tallettaminen tehdään erissä eikä jokaisen pushin yhteydessä, koska sille ei ole viivevaatimusta (8 tunnin
kuluessa talletettu pienennys riittää), kun taas yhdistämiskohtainen suoritus rakentaisi PR-haaran toistuvasti
uudelleen yhdistämiskampanjoiden aikana ja maksaisi täydestä ESLint-läpikäynnistä joka kerta. Havaitseminen tapahtuu edelleen
pushin yhteydessä (`release-green`); vain tallettaminen tehdään erissä.

### Turvallisuuden varmistin

Työ kirjoittaa perustasoihin ilman valvontaa, joten `verify-ratchet-bank.mjs` tekee
tästä hyväksyttävää. Se vertaa komennon `--update` jälkeistä puuta `HEAD`:iin ja **keskeyttää työn
ennen minkään commitin luomista** — avaamatta PR:ää — ellei jokainen muutos ole jokin seuraavista:

- numeerisen `frozen`- / `testFrozen`-merkinnän **laskeminen** tai **poistaminen**
- `complexity-baseline.json` → `count` **laskettu**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **laskettu**

Kaikki muu epäonnistuu: luvun nostaminen, merkinnän lisääminen, `cap`/`testCap`-arvon muuttaminen tai
`_rebaseline_*`-merkinnän poistaminen/uudelleenkirjoittaminen (nämä merkinnät ovat tarkastusketju sille, miksi kukin
yläraja on olemassa, ja ne tallennetaan samaan `frozen`-objektiin kuin tiedostomerkinnät).
Botti, joka voisi nostaa ylärajaa, olisi ehdottomasti nykytilannetta huonompi. Regressiosuoja:
`tests/unit/verify-ratchet-bank.test.ts`.

Työ ei koskaan pushaa haaraan `release/*` — ihminen yhdistää PR:n, joten virheellinen mittaus
ei voi päätyä mukaan ilman tarkastusta.

## Sallitun luettelon käytäntö

Jokainen tarkistus, joka ei voi epäonnistua aiemmin esiintyneiden rikkomusten vuoksi, käyttää jäädytettyä sallittua luetteloa
(esim. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Käytäntö on seuraava:

**Korjaa perimmäinen syy; käytä sallittua luetteloa vain, kun rikkomus on peräisin aiemmasta
tilanteesta eikä sitä voida korjata samassa PR:ssä.**

Kun lisäät merkinnän sallittuun luetteloon:

1. Lisää kommentti, joka sisältää perustelun.
2. Viittaa seurantatehtävään (esim. `// #3498 — Phase 2 feature, not yet implemented`).
3. Poista merkintä samassa PR:ssä, jossa rikkomus korjataan — vanhentunut merkintä, joka ei enää
   estä aktiivista rikkomusta, on itsessään virhe (6A.3:n vanhentuneiden merkintöjen tarkistus
   epäonnistuu toteutuksen jälkeen tarkistuksessa orpona olevan sallittuun luetteloon jääneen merkinnän vuoksi).

Älä lisää merkintöjä sallittuun luetteloon saadaksesi testit läpäistyä nopeammin. Vihreä tarkistus kasvavan sallittujen luettelon kanssa antaa väärän
laadun tunteen.

### Kun tarkistus epäonnistuu PR:ssäsi

1. **Lue tarkistuksen tuloste huolellisesti** — se kertoo täsmälleen, mikä tiedosto tai symboli rikkoi
   sääntöä.
2. **Korjaa rikkomus** — useimmat tarkistukset ovat deterministisiä tiedostojärjestelmän tarkistuksia, jotka läpäistään heti,
   kun koodi on oikein.
3. **Jos rikkomus on peräisin aiemmasta tilanteesta** (et siis aiheuttanut sitä, mutta tarkistus kattaa sen nyt): lisää sallittuun luetteloon merkintä, jossa on perustelukommentti ja seurantatehtävä.
4. **Jos kyseessä on asteittain kiristyvä tarkistus** (kattavuus, ESLint-varoitukset, päällekkäisyys, monimutkaisuus):
   muutoksesi heikensi mittaria. Korjaa taustalla oleva ongelma tai (harvoin) suorita
   `npm run quality:ratchet -- --update`, jos muutos on tarkoituksellinen ja mittarin heikkeneminen hyväksyttävää — mutta dokumentoi syy PR-kuvaukseen.
5. **Ohjeelliset tarkistukset** (`continue-on-error: true`) ovat tiedoksi — ne eivät estä
   yhdistämistä, mutta näkyvät CI-yhteenvedossa. Korjaa ne silti.

---

## Uuden tarkistuksen lisääminen

1. Luo `scripts/check/check-<name>.mjs` (tai `.ts`). Käytäntötarkistukset palauttavat lopetuskoodin 0/1.
   Räikkätyyppiset tarkistukset kirjoittavat mittarin tiedostoon `quality-metrics.json` komentosarjan `collect-metrics.mjs` kautta.
2. Lisää `"check:<name>": "node scripts/check/check-<name>.mjs"` tiedostoon `package.json`.
3. Kytke se tiedostossa `.github/workflows/ci.yml` asianmukaiseen työhön
   (käytäntö → `lint` tai `docs-sync-strict`; räikkä → `quality-gate`).
4. Jos sillä on sallittujen poikkeusten luettelo, käytä funktiota `reportStaleEntries()` tiedostosta
   `scripts/check/lib/allowlist.mjs`, jotta vanhentuneet merkinnät havaitaan automaattisesti.
5. Kirjoita hakemistoon `tests/unit/build/` testi, joka kattaa tarkistuksen tunnistuslogiikan.
6. Päivitä tämä asiakirja (lisää rivi asianmukaiseen työtaulukkoon).

---

## Agenttityökalut: LSP osana työnkulkua (valinnainen)

CI-tarkistusten lisäksi OmniRoute sisältää **valinnaisen** `agent-lsp`-rungon
(projektitason `.mcp.json`, vaihe 7, tehtävä 15). Luo `.mcp.json`
ja tuo TypeScript-kielipalvelin ohjelmointiagenttien saataville, jotta ne selvittävät symbolit /
diagnostiikan **ennen** koodin kirjoittamista — se täydentää `typecheck:core`-tarkistusta kääntämällä ennen väitteiden esittämistä
ja vähentää ”keksittyjen symbolien” virheitä niiden alkulähteellä. Sitä ei tarkoituksella
ladata automaattisesti (valitset ja varmennat MCP↔LSP-sillan itse); virheellinen merkintä kirjaa vain
yhteysvirheen lokiin eikä koskaan riko istuntoja.

---

## Rationalisointijono (ROI-arvio — vaihe 9, aalto 3)

Tämä luettelo täsmäytettiin tiedostoa `ci.yml` vasten 17.6.2026 (aiemmasta versiosta puuttuivat
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet` ja `check:pr-evidence`). Täsmäytetyn joukon ROI-arviossa
tunnistettiin seuraavat rationalisointiehdokkaat. **Yhdistämiset ovat mekaanisia CI-muutoksia; vaihdot ja poistot ovat käyttäjälle varattuja linjapäätöksiä.** Mitään alla olevista ei ole vielä otettu käyttöön.

**Myös edellä dokumentoimatta** (ohjeellinen, vähäinen signaali): `docs-lint`-työ
(markdownlint + Vale, koko työ `continue-on-error`) sekä erilliset tarkistustyönkulut
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` on tiedostossa
`quality-baseline.json`, mutta sitä ei ole kytketty estävään ratchetiin tiedostossa `ci.yml` — mittari
on tällä hetkellä irrallinen.

### Yhdistäminen / duplikaattien poistaminen (mekaaninen, pienempi riski)

Jokainen ehdokas validoitiin aktiivista gate-tilaa vasten 17.6.2026 (luota mutta varmista);
useat ”ilmeiset” yhdistämiset paljastuivat velkaa peittäviksi, eivätkä ole **suoraan käyttöön otettavia**.

- **`check:docs-sync` suoritetaan kahdesti** — erillisenä `lint`-työssä ja uudelleen `check:docs-all`-työn (`docs-sync-strict`) sisällä sekä husky-esikäsittelykomennossa. ✅ **TEHTY** — erillinen `lint`-kutsu poistettu.
- **CVE-tarkistus** — ❌ **EI ole siististi yhdistettävissä.** `audit:deps` estää vakavat ja kriittiset huomautukset (muilla kuin PR-suorituksilla sekä pull requesteilla, joissa muutetaan riippuvuusmanifesteja) sekä puutteelliset tarkistukset kaikissa viidessä lukitustiedostossa. `check:vuln-ratchet` (osv) epäonnistuu tarkistettuun baselineen verrattuna havaitusta _regressiosta_ ja hylkää puuttuvat mittaukset, kun niitä edellytetään. Pidä molemmat, jotta kiinteä npm-vakavuuskynnys, erilliset pakettitarkistusten kuitit ja OSV-baselinetarkistus säilyvät.

### Riippuvuuksien huomautusten poikkeukset

`config/quality/dependency-audit-exceptions.json` sisältää huomautukset, jotka `audit:deps` ja
`check:vuln-ratchet` jättävät sivuun, kun korjausta ei voida vielä ottaa käyttöön
(`scripts/lib/dependency-audit-exceptions.mjs`).
Tietue nimeää yhden paketin alle tietyn version, sen kattamat GHSA-tunnisteet, kehitysaikaiset
isäntäpaketit, jotka saavat vaatia sitä, kentän `expiresAt`, seurantavian sekä perustelun. Tietue
on voimassa vain, kun:

- kyseisen lukitustiedoston jokainen korjausversiota vanhempi paketin kopio on `dev: true` ja sitä vaativat vain luetellut kehitysaikaiset isäntäpaketit (tuotantopolku aiheuttaa gaten epäonnistumisen);
- huomautus on lueteltu eikä ole kriittinen (uusi tai kriittinen huomautus estää edelleen);
- se ei ole vanhentunut eivätkä `retireWhenLatest`-kohdan uusimmat julkaisut vielä riipu
  korjatusta pääversiosta.

Tietueen lisääminen tai laajentaminen on omistajan päätös. Nykyinen tietue: `tar` alle 8.0.0 (#21921).

- **Syklien tunnistus** — ✅ **TEHTY** (#15159 G-01/G-02). Vanha teksti kutsui tässä `check:cycles`-tarkistusta ”vihreäksi, kuratoiduksi” gateksi ja perusteli sen pitämistä estävänä, koska `check:circular-deps` (dpdm) raportoi 91 sykliä. Tuo vihreä oli **virheellinen**: `check:cycles` tarkisti 5 alihakemistoa (450 tiedostoa), tunnisti vain staattiset `import|export … from` -lausekkeet ja pudotti kaikki `@/`- ja `@omniroute/open-sse/`-spesifikaattorit, joten se ei voinut havaita repositorion dynaamisen tuonnin ja aliasten muodostamia syklejä. Korjattu: gate käy nyt läpi `src`- ja `open-sse`-hakemistot (5023 tiedostoa), kerää spesifikaattorit TypeScript-AST:stä (joten `import("…")` lasketaan mukaan, mutta tyyppisijainnin `typeof import("…")` ei) ja ratkaisee tsconfigin `paths`-määritykset. Se löytää **14** sykliä, ei nollaa. Koska 14 aiemmin ollutta sykliä ei voida korjata gate-PR:ssä, `check:cycles` on nyt **ratchet** (`--ratchet`, yläraja `metrics.cycles.value = 14` tiedostossa `quality-baseline.json`, `direction: down`) — se estää kaikki _regressiot_, ja määrä voi vain pienentyä. CI suorittaa komennon `npm run check:cycles:ratchet`. Vähentäminen etenee **A-01**-kohdan yhteydessä. `check:circular-deps` (dpdm) säilyy ohjeellisena toisena mielipiteenä.
- **Monimutkaisuus** — ✅ **TEHTY** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): yksi ESLint-kierros, laskenta ruleId-tunnisteen mukaan, jotta syklomaattisen monimutkaisuuden ja enimmäisrivimäärän sekä kognitiivisen baseline-tason perustasot pysyvät erillisinä; yksittäiset `check:complexity`- ja `check:cognitive-complexity`-tarkistukset säilyvät paikallista `--update`-päivitystä varten.
- **`/api`-hallusinaation esto** — ✅ **TEHTY** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): yksi `src/app/api`-hakemiston FS-inventaario, openapi-reitit ja docs-symbolit raportoivat edelleen itsenäisesti; yksittäiset tarkistukset säilyvät paikallisia ajoja varten.
- **`check:node-runtime` suoritetaan 11 työssä** — ⚠️ **vähäinen ROI.** Jokainen suoritetaan erillisellä runnerilla ja tarkistus kestää alle sekunnin; kokonaissäästö on noin 10 sekuntia, mutta samalla menetetään halpa työkohtainen suojaus. Muutoksesta ei ole riittävästi hyötyä.
- **`typecheck:noimplicit:core` CI:n lintissä** — ✅ **poistettu lint-työstä** (oli ohjeellinen `continue-on-error`); estävä tyyppipinta on `typecheck:core` + `check:type-coverage`. Paikallinen skripti säilytetty.

### Vaihda / päätä (käyttäjän linjaus)

- `check:openapi-security-tiers` (ohjeellinen) — ❌ **Ei voida vaihtaa siististi.** Se päättyy koodiin 0, mutta varoittaa, että useilta `traffic-inspector`-reiteiltä `LOCAL_ONLY_API_PREFIXES`-määrityksen alla puuttuu `x-loopback-only: true` -annotaatio. Sen pakottaminen edellyttää ensin näiden annotaatioiden lisäämistä tiedostoon `openapi.yaml`.
- `typecheck:noimplicit:core` (ohjeellinen) — estävä `check:type-coverage`-ratchet kattaa sen suurelta osin. Vaihda se ratchetiin tai poista tarpeeton toinen `tsc`-ajo.
- `test:vitest:ui` (nyt **estävä**) — aiemmin ilmenneet virheet on nimenomaisesti rajattu pois tiedostossa `vitest.config.ts` käyttäen seurantakommentteja `// #8618`; uudet virheet epäonnistuttavat työn.
- `check:secrets` (gitleaks, estävä ratchet, joka on jäädytetty kolmeen dokumentoituun väärään positiiviseen) — salli nämä kolme, jotta määrä saadaan nollaan, tai muuta tarkistus ohjeelliseksi. Päällekkäinen GitHubin natiivin salaisuuksien tarkistuksen + `check:public-creds` kanssa.
- `check:pr-evidence` (estävä, hakee PR-tekstistä sanoja) — suuri väärien positiivisten riski; sen poistaminen heikentää Hard Rule #18:n toimeenpanoa, joten tämä on todellinen linjapäätös.
- `semgrep` (erillinen ohjeellinen tarkistus) — päällekkäinen CodeQL:n kanssa OWASP-perheiden osalta; kytke sen baseline ratchetiin tai poista se.

## Aiheeseen liittyvä dokumentaatio

- Toimitusketju (alkuperä, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — avainjoukon vastaavuusportti

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, työ `i18n-ui-coverage`).
Vertaa kaikkien `src/i18n/messages/<locale>.json`-tiedostojen lehtiavainten joukkoa tiedostoon
`en.json` ja epäonnistuu, jos yksikin lehti puuttuu tai ylimääräinen lehti löytyy riippumatta siitä,
milloin avain lisättiin. `__MISSING__:`-paikanvaraajat lasketaan olemassa oleviksi (niiden sisältö
kuuluu suhdeportin vastuulle). Se on diff-pohjaisten/prosenttipohjaisten porttien ehdoton
vastakohta: `check-ui-keys-coverage` valvoo 80 %:n vähimmäistasoa kieltä kohden (43 puuttuvaa
avainta noin 13 000:sta tarkoittaa edelleen 99,7 %:n kattavuutta), ja `check-new-key-coverage`
arvioi vain avaimet, jotka PR lisää tiedostoon `en.json`. Lokeraattierä luodaan sen päivän
`en.json`-tiedostosta, jolloin haara luodaan, ja käännöksiä tehdään päivien ajan samalla kun
pohjaan lisätään uusia avaimia; erän PR ei itse lisää avaimia, joten kumpikaan sisarporteista ei
reagoinut, kun erä 1 (#13044) saapui yhdeksään lokeroon 43 avainta lyhyenä ja erä 2 (#13660)
kahdeksaan lokeroon 10 avainta lyhyenä (2026-09-15). Korjaa punaisena näkyvä tarkistus komennolla
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; `extra`-lehti tarkoittaa,
että lähdekoodista se on poistettu — `sync-ui-keys` poistaa sen (`--prune-extra`, oletusarvo).
`--warn` raportoi ilman epäonnistumista.
`--catalog=cli` suorittaa saman vertailun hakemistossa `bin/cli/locales` (`npm run i18n:check-keys:cli`);
molemmat vaiheet ovat työssä `i18n-ui-coverage`. Absoluuttinen tarkistus suoritetaan vain
julkaisutilassa: ominaisuus-PR näkee ilmoituksen `SKIP reason=pr-mode`, ja korjaus suoritetaan
julkaisun päivityksessä tai käännösaallossa, ei koskaan ominaisuus-PR:ssä; PR, joka muuttaa
lokeraattikatalogeja, arvioidaan sen sijaan merge-kantaa vasten (katso työn
`i18n-ui-coverage` kohdasta ”Kaksi tilaa”).

#### `check-new-key-coverage` — uusien avainten i18n-portti

`check-ui-value-drift`-portin sisar. Se havaitsee englanninkielisen arvon, joka **kirjoitettiin
uudelleen**, vaikka sen käännökset jätettiin ennalleen; tämä havaitsee englanninkielisen avaimen,
joka **lisättiin**, vaikka jotkin lokaatit eivät koskaan saaneet sitä.

`check-ui-keys-coverage` ei näe tätä tapausta: se valvoo kielikohtaista prosentuaalista
vähimmäistasoa, ja yksitoista puuttuvaa avainta noin 13 000 lehtiavaimesta pitää kattavuuden
99,9 prosentissa. Kielikohtainen prosentti ei pysty ilmaisemaan, että ”tämä ominaisuus julkaistiin
kääntämättömänä” — kokonainen ominaisuus voi saapua uuteen lokaaliin ilman tekstiä, eikä luku
koskaan muutu.

Sen koodaama tapaus: Orchestration Canvasin vaiheen 3 yksitoista avainta käännettiin tuolloin
olemassa olleisiin 42 lokaliin. Tunteja myöhemmin EU-kielten erä (#13044) kasvatti repositorion
51 lokaaliin, eivätkä yhdeksän uutta (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) koskaan
saaneet näitä avaimia. `deepMergeFallback` korvaa puuttuvan avaimen englanninkielisellä, joten
virhetilanteena oli tyhjän käyttöliittymän sijaan kääntämätön käyttöliittymä — todellinen ja
rakenteensa vuoksi hiljainen.

Sisarporttinsa tavoin tämä on **diff-tietoinen**: se vertaa englanninkielistä sisältöä
merge-kannassa työpuuhun, joten ennestään olemassa olevat puutteet jäädytetään eikä portin
käyttöönotto vaatinut migraatiota.

**`__MISSING__:<english>`-merkintä ei täytä sitä (17.9.2026 alkaen).** Aiemmin se oli
dokumentoitu lykkäys — ajonaikainen toiminta palautuu oikeaan englanninkieliseen tekstiin —
kunnes kahdeksan ominaisuus-PR:ää 16.9.2026 lisäsi 61 avainta ja sijoitti merkinnän kaikkiin
65 lokaaliin kääntämisen sijaan: tämä portti hyväksyi jokaisen, mikään ei estänyt PR:iä, ja
käännösten todellista osuutta valvova estävä suhdeportti epäonnistui sitten julkaisun
tilannevedoksessa kaikkien kohdalla (pt-BR 3,2 % > 2,5 % + 0,5). Merkintä arvioidaan nyt
puuttuvaksi käännökseksi. Vain julkaisutilassa 13.11.2026 alkaen: ominaisuus-PR näkee
`SKIP reason=pr-mode`, ja julkaisu-PR:ssä (`BASE_REF=origin/main`) portti arvioi kaikki avaimet,
jotka sykli lisäsi. Korjaa punaisena näkyvä tarkistus julkaisun päivityksessä tai käännösaallossa
komennolla `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`
tai kaikki lokaatit rinnakkain komennolla `npm run i18n:translate-new-keys`
(`scripts/i18n/translate-new-keys.sh`, irrotetun tilan turvallinen, kieltäytyy käynnistymästä ilman
`OMNIROUTE_TRANSLATION_*`-ympäristöä). Avain, jonka on pysyttävä englanninkielisenä
(kiinnitetty tuote-/moottori-/lippunimi), kuuluu tiedostoon
`scripts/i18n/untranslatable-keys.json`, ei koskaan merkinnän taakse. `vi` kieltää merkinnät
kokonaan (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — pysäytettyjen testien portti

`vitest.config.ts`-tiedoston `exclude`-luettelossa oleva tiedosto on testi, jota ei suoriteta, ja
se näyttää kattavuudelta puun lukijalle. Kommentin
`// #8618 — pre-existing failure; remove this exclusion when fixed` taakse kertyi 62 tiedostoa.
Issue #8618 suljettiin 11.8.2026, vaikka sen seuraama luettelo kasvoi 45 merkinnästä 62:een,
ja jokainen uusi merkintä peri kommentin, joka viittasi vanhentuneeseen issueen. Kun luettelo
lopulta mitattiin tiedosto tiedostolta (#13204), **51 näistä 62:sta läpäisi nykyistä puuta vasten
ilman lähdekoodimuutosta**.

Portti edellyttää, että jokainen poissulku, joka viittaa todelliseen tiedostoon, (a) nimeää
seuranta-issuen ja (b) esiintyy tiedostossa `config/quality/vitest-exclusions.json` mitatun
tilansa kanssa, jotta sen lisääminen on tarkistettavissa oleva diff omassa tiedostossaan eikä
yksi rivi lisää 60 merkinnän taulukkoon. Se ei tarkoituksella suorita poissuljettuja testejä
uudelleen — siihen kuluu noin 10 minuuttia ja se kuuluu määräajoin suoritettavaan työhön;
luetteloon tallennetaan, milloin kukin testi viimeksi mitattiin.
