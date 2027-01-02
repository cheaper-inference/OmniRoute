# Release Checklist (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Virtaviivainen julkaisuvirta, joka hyödyntää Claude Coden taitoja automatisointiin.
>
> **Pidä queue/branch vihreä julkaisujen välillä:** katso [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` perhe + `npm run check:release-green` + `/babysit` + iltaisin). Running tämä määräajoin — ja erityisesti** ennen** tämä tarkistuslista — tekee julkaisun PR aloituksen vihreäksi.

## Pähkinänkuoressa

```bash
# 1. Päivitä versio + luo CHANGELOG (taito)
/version-bump-cc patch    # tai minor/major

# 2. Suorita laatuportti paikallisesti
npm run check              # linttaus + testit
npm run test:coverage      # täysi kattavuusportti (60/60/60/60)

# 3. Koosta ja suorita savutesti
npm run build
npm run test:e2e           # valinnainen mutta suositeltava

# 4. Luo julkaisu (taito)
/generate-release-cc

# 5. Ota käyttöön (taito)
/deploy-vps-both-cc        # tai akamai-cc / local-cc

# 6. Tallenna julkaisun näyttöaineistot (taito)
/capture-release-evidences-cc
```

## npm Trusted Publishing (oletus versiosta 3.8.51 lähtien) — lavastettu pyynnöstä, suoraan varaosana

`npm-publish.yml` julkaisee** npm Trusted Publishing (OIDC)** oletusarvoisesti: `stage-npm` työ (github-isännöity) vaihtaa GitHub:n id-tunnuksen lyhytaikaiseen npm-valtuutukseen kyseiselle suoritukselle. — ei pitkäaikaista npm-tunnusta arkiston salaisuuksissa, ei 2FA-kehotetta, alkuperä liitetty. Tämä on ohittaa npm-sanktiot nyt, kun tunnukset, jotka ohittavat 2FA:n, poistetaan käytöstä; se palauttaa projektin täysin automaattisen kulun v3.8.48:aan asti säilyttäen samalla WS1.3 -takuun (vuotanut merkki ei voi julkaista yksin — tä ei ole).

**Kertakäyttöinen asennus (omistaja):** npmjs.com →-paketti `omniroute` → Asetukset → _Trusted Publisher_ → GitHub: omistaja `diegosouzapw`, repo `OmniRoute`, työnkulku `npm-publish.yml` (ympäristö: ei mitään). Kunnes se on olemassa, automaattinen vaihe epäonnistuu komennolla `ENEEDAUTH`: lähetä uudelleen komennolla `publish_mode=staged` (alla) tai `direct`.

**Pakollinen ennen jokaista tagia:** lähetä `npm-publish.yml` `dry_run=true` llä viimeisen vahvistuksen yhteydessä. Se rakentaa, pakkaa, käynnistää ja asentaa tarballin julkaisun tavalla, julkaisematta; ajon yhteenveto tallentaa SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Vihreä** tarkoittaa, että `publish` ja jokainen `validate-npm-install`-osuus onnistui ja julkaisutyöt ohitettiin.
- **Punainen** tarkoittaa ei tagia: korjaa julkaisuhaara ja harjoittele uutta päätä.
- Harjoittele uudelleen, kun lähetetty tiedosto on muuttunut harjoituksen jälkeen tai kun se on yli 24 tuntia vanha: `npm install` ratkaisee riippuvuusalueet suorituspäivänä.
- Tunniste menee `main` n sitomiseen. Suorita `git fetch origin main`. Jos `git diff --name-only <rehearsed commit> origin/main` listaa tiedoston, joka lähetetään, harjoittele myös `main` (`--ref main`).

### Vaiheittainen julkaisu (pyynnöstä — `publish_mode=staged`)

npm-publish-työnkulku ei enää julkaise suoraan: se käynnistää pakatun tarballin (`check:pack-boot`) ja suorittaa sitten `npm stage publish` —-toiminnon tarkat tavut, jotka on pysäköity rekisteriin,** ei asennettavissa** kunnes omistaja hyväksyy. Ihmisen 2FA-portti siirtyi AFTER todistetta, ei ennen sitä.

**Omistajan kulku sen jälkeen, kun työnkulku muuttuu vihreäksi:**

1. `npm stage list omniroute` — etsi vaiheen tunnus (tulostettu myös työnkulun yhteenvedossa).
2. Tarkista vaiheittaiset tavut (suositus): `npm stage download <id>`, asenna sitten ladattu tarball tilapäiseen etuliitteeseen ja käynnistä se (`npm run check:pack-boot` automatisoi saman paketin → install → boot verdict CI:ssä).
3. `npm stage approve <id>` — 2FA-kehote IS julkaise. `npm stage reject <id>` heittää pois.
4. Post-publish -verkko: julkaisun jälkeinen todentaja (v3.8.49-suunnitelman WS1.4) asentaa julkaistun version julkisesta rekisteristä puhtaaseen säiliöön ja käynnistää sen.

**Hätävaraus:** `workflow_dispatch` ja `publish_mode=direct` palauttavat vanhan välittömän `npm publish` (käytä vain, jos itse lavastus toimii väärin; kirjoita miksi).

**Kertakovettuminen (omistaja, npmjs.com):** määritä Trusted Publisher `omniroute` :lle vain vaiheessa -tilassa, jotta vuotanut pitkäikäinen tunnus ei voi `npm publish` suoraan mistä tahansa, missä — CI voi vain näyttää; vain omistajan 2FA-julkaisut.

**Rikkoutuneiden esineiden ohjekirja (ennallaan):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` oletusrefleksinä (minuutit, käännettävä); `npm unpublish` vain 72h/no-dependents ikkunan sisällä eikä koskaan ensimmäisenä liikkeenä. Docker: älä koskaan kirjoita versiota uudelleen. —-palautus osoittaa `latest` uudelleen viimeiseen hyvään tiivistelmään.

**Docker Hub `latest` (pakollinen jokaisessa vakaassa SemVer julkaisussa):** `docker-publish` työnkulussa on oltava tunniste** molemmat** `X.Y.Z` ja kun `should-promote-latest.sh` on samaa mieltä, tämä on korkein vakaa SemVer, `:latest`** sama tiivistelmä** . Työn jälkeen: Hub `latest` digest on yhtä suuri kuin uusi SemVer digest ja `last_updated` siirretty. Älä jätä `:latest` ää vanhempaan koontiversioon, kun julkaisutiedot puhuvat vain gitissä olevista korjauksista. Luo pikakäynnistykset käytä `:latest`; GitOps pitäisi jatkaa `X.Y.Z` kiinnittämistä. Katso [Docker-vapautuskanavat](../guides/DOCKER_GUIDE.md#release-channels) ja #10317.

**Docker Hub -organisaation tietovarasto (`cheaperinference/omniroute`):** Docker Hub ei voi siirtää arkistoa nimiavaruuksien välillä, joten `diegosouzapw/omniroute` säilyttää vetohistoriansa ja jokaisen julkaisun, ja `docker-publish` :n `mirror-org-dockerhub`-työ kopioi jokaisen julkaistun version (ja `:latest` ylennyksen yhteydessä) `ghcr.io/cheaper-inference/omniroute` :sta organisaation arkistoon. Se tarvitsee `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` salaisuudet; ilman niitä työ pysyy vihreänä "Docker Hub org -peili ohitettu" -varoituksen kanssa ja muut rekisterit julkaistaan normaalisti. Jos haluat julkaista julkaistun version siellä myöhemmin, suorita** Toiminnot → Peilaa Docker-kuva Docker Hub -organisaatioon → Suorita työnkulku** `version=X.Y.Z` llä (ja `promote_latest` korkeimmalle vakaalle versiolle): se kopioi olemassa olevat kuvat, ei uudelleenrakentamista. Tämän arkiston Docker Hub -yleiskatsaus on asetettu käsin: sitä muokkaava API hylkää organisaation käyttöoikeudet. Liitä `deploy/dockerhub/README.md`:n sisältö, sama tiedosto, jonka julkaisutyönkulku lähettää `diegosouzapw/omniroute`:lle.

Sama työnkulku kopioi myös jokaisen julkaisun vanhaan GHCR pakettiin `ghcr.io/diegosouzapw/omniroute` 30.6.2027 asti, joten siihen edelleen kiinnitetyt asennukset päivittyvät jatkuvasti. sen hakemistossa on "siirretty `ghcr.io/cheaper-inference/omniroute`" -kuvaus. Se tarvitsee `GHCR_LEGACY_TOKEN` salaisuuden (perinteinen henkilökohtainen `diegosouzapw`-pääsytunnus, jossa on `write:packages`); ilman sitä työ ohitetaan "Vanha GHCR peili ohitettu" -varoituksen kanssa.

### Ehdokaskuva jäädytettyyn julkaisuun

`docker-publish` ohittaa työnnät vapautushaaraan, kun se lakkaa olemasta oletushaara. Suorita manuaalisesti ennen merkitsemistä**Docker ehdokaskuva** kun `ref` on asetettu jäädytettyyn julkaisuhaaran tai täysimittaiseen vahvistukseen SHA. Työnkulku rakentaa kuvan, savutestaa sisäänkirjautumisen ja salasanat ja pitää kuvan oletusarvoisesti 3 päivän ajon artefaktina julkaisematta sitä.

### DigitalOcean Marketplace -kuva

Kun työnkulku saavuttaa oletushaaran, [DigitalOcean Marketplace -kuvatyönkulku](../../.github/workflows/digitalocean-marketplace.yml) voi seurata onnistuneesti** Julkaise Docker Hubissa** ajaa vakaata tunnistetta. Arkistomuuttuja `DO_MARKETPLACE_AUTO` käyttää oletusarvoisesti manuaalista lähetystä vain, kun se ei ole asetettu tai `off`. Käytä `build` tilannekuvaa varten ja HTTPS savutesti tai `submit` lähettääksesi myös testatun tilannekuvan tarkistettavaksi. Automaattinen ajaa ohittaa versiot olemassa olevalla tilannekuvalla.

Lähetä manuaalisesti julkaisuversion kanssa uudelleen rakentamista varten. Oletusarvoinen `submit=false` rakentaa ja savutestaa; `submit=true` esittää myös. Molemmat triggerit vaativat vastaavat tiivistelmät julkaisutunnisteelle ja `cheaperinference/omniroute:latest`. Katso [kuvasarjasta](../../deploy/digitalocean/README.md) kirjautumistiedot ja yritystietojen vahvistus.

## Hotfix-pikakaista (tunniste `hotfix`)

Tunnisteella `hotfix` merkitty PR ohittaa raskaan CI-matriisin (9-osainen E2E, kattavuuden kiristys,
quality-gate, quality-extended) ja säilyttää nopeat, luotettavat tarkistukset: koonti,
yksikkötestiosiot, integraatiotestit, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
sekä tarball-paketin käynnistyksen smoke-testin (`check:pack-boot`). Tavoite: vihreä tulos ≤15 minuutissa noin 33 minuutin sijaan.

**Käyttöehdot — kaikkien neljän on täytyttävä (mallina Chromiumin, VS Coden ja Noden hätäkaistat):**

1. **Vakavuus**: tuotanto on rikki — julkaistu artefakti kaatuu käynnistyksessä / kyseessä on
   tietoturvakorjaus / ongelma vaikuttaa julkaisun jokaiseen käyttäjään. ”Tärkeä” ei tarkoita ”rikki”.
2. **Valtuutus**: vain repositorion omistaja lisää `hotfix`-tunnisteen. Tunniste ON
   hyväksyntä — sitä ei koskaan lisätä itse kampanja-PR:ään.
3. **Todisteet**: PR:n kuvaus linkittää edelliseen täysin vihreään raskaaseen ajoon (testikokonaisuuteen,
   jonka ohitetut työt vahvistaisivat uudelleen) sekä korjauksen omaan testiin, joka ensin epäonnistuu ja sitten onnistuu.
4. **Laajuus**: vain cherry-pick — pienin mahdollinen korjaus, ei refaktorointeja eikä oheismuutoksia.

Ohitettu kattavuus-/kiristyspinta vahvistetaan uudelleen release-haaran seuraavassa täydessä ajossa
(jatkuvasti vihreä julkaisu) — kaista ohittaa vain ODOTUKSEN, ei koskaan validointia.
Vain testejä koskevat muutokset (kaikki tiedostot hakemistossa `tests/`, ei yhtään hakemistossa `tests/e2e/`) ohittavat E2E-matriisin
automaattisesti ilman tunnistetta.

## Yksityiskohtainen tarkistuslista

### Ennakkojulkaisu

- [ ] Kaikki tähän julkaisuun kohdistetut PRs on yhdistetty `release/vX.Y.0`:hen
- [ ] Kaikki tämän version avoimet Linear/issue tuotteet suljetaan tai siirretään seuraavaan virstanpylvääseen
- [ ] CI vihreä `release/vX.Y.0` haarassa
- [ ] Ei `TODO(release)`-merkkejä koodissa: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` peruskuva ajan tasalla (tällä hetkellä `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versio ja muutosloki

- [ ] Juokse `/version-bump-cc <patch|minor|major>` (Claude Code taito)
  - Kolhut `package.json`, `electron/package.json`
  - Luo `CHANGELOG.md` uudelleen git-sitoumuksista viimeisen tagin jälkeen
  - Päivitykset README.md-merkit
- [ ] Tarkista CHANGELOG.md manuaalisesti ja puhdista vahvistusviestit tarvittaessa
- [ ] Varmista, että uusin semver-osio `CHANGELOG.md` vastaa `package.json`-versiota
- [ ] Pidä `## [Unreleased]` ensimmäisenä muutoslokin osana tulevaa työtä varten
- [ ] Päivitä `docs/openapi.yaml` → `info.version` on sama kuin `package.json`-versio

### Koodin laatu

- [ ] `npm run lint` — 0 virhettä (varoitukset ovat olemassa)
- [ ] `npm run typecheck:core` — puhdas
- [ ] `npm run typecheck:noimplicit:core` — puhdas (tiukka)
- [ ] `npm run check:cycles:ratchet` — jäätyneessä `metrics.cycles` katossa (paljas `check:cycles` poistuu 1:stä missä tahansa syklissä, #15281)
- [ ] `npm run check:any-budget:t11` — budjetin rajoissa
- [ ] `npm run check:route-validation:t06` — puhdas
- [ ] `npm run check:node-runtime` — tuettu ajonaikainen kerros met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; kohdistettu `package.json` `engines`)

### Testaus

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP palvelin, autoCombo, välimuisti)
- [ ] `npm run test:coverage` — portti 60/60/60/60 tyytyväinen (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (jos muutokset kosketa DB / käsittelijät)
- [ ] `npm run test:combo:matrix` — pass (yhdistelmästrategiamatriisi: todistaa kaikkien 22 julkisen reititysstrategian valintapäätökset deterministisesti; suorita, kun kosketat yhdistelmäreititystä, strategian ratkaisua tai varalogiikkaa)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (aidattu todellinen ylävirran savu; saa vain luku -tilassa olevan DB vedoksen VPS `root@192.168.0.15`:stä; osuu oikeisiin palveluntarjoajiin, maksaa krediittejä; ei koskaan toimi CI ssä; ohittaa puhtaasti ilman porttia)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP-skenaariota live `.15` palvelinta vastaan tavallisen Node ESM kautta; vaatii `ssh root@192.168.0.15`; creates/deletes vain `__live_test__*` komboja; osuu oikeisiin palveluntarjoajiin; ei koskaan toimi CI ssä)
- [ ] `npm run test:e2e` — pass (UI muutokset)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A muutokset)
- [ ] `npm run test:ecosystem` — pass

### Koukut (husky validoitu)

Husky-koukut elävät `.husky/` ja toimivat automaattisesti git-toiminnoissa.

- **ennakkositoumus:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** nopeat deterministiset portit — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivoitu 13.6.2026). Sulkee tarkoituksella pois `test:unit` (hidas; CI `test-unit`-työn kattaa).
  - Suorita `npm run test:unit` manuaalisesti ennen irrotushaarojen työntämistä.

Jos koukku epäonnistuu: korjaa taustalla oleva ongelma, älä ohita `--no-verify`.

### Perinteiset sitoumukset

Kaikkien julkaisuun sidottujen toimitusten on noudatettava `type(scope): subject` muotoa.

**Kelvolliset tyypit:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Kelvolliset laajuudet:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci` `executors` `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `translator`, `domain`

Rikolliset muutokset: lisää `BREAKING CHANGE:` -alatunniste tai `!` laajuuden jälkeen (esim. `feat(api)!: drop /v0`).

### Dokumentaatio

- [ ] `npm run check:docs-sync` -passit (automaattisesti suoritettava ennakkositouttaminen)
- [ ] `npm run check:docs-all` kulkee. Sen neuvoa-antava `check:deprecated-versions` merkitsee versiot, jotka on nimenomaisesti liitetty OmniRoute (3.6.x ja aikaisemmat), ja jättää päivämäärät huomiotta.
- [ ] `npm run check:env-doc-sync` poistuu 0 —-koodi ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env sopimus on ehjä
- [ ] `npm run check:doc-links` irtautuu 0 — ei rikkinäisiä sisäisiä arvostusviittauksia uudelleenjärjestelyn jälkeen
- [ ] `docs/architecture/ARCHITECTURE.md` arvosteli storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` tarkistettu env var:n ja toiminnallisen driftin varalta
- [ ] Jos `.env.example` muuttui: `docs/reference/ENVIRONMENT.md` päivitetty
- [ ] Jos uudessa ominaisuudessa on UI: `docs/guides/USER_GUIDE.md` mainitsee sen
- [ ] Jos uudessa ominaisuudessa on API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` päivitetty
- [ ] Jos uusi ominaisuus on moduuli: omistettu `docs/<MODULE>.md` on olemassa
- [ ] Jos muutos rikkoo: `docs/guides/TROUBLESHOOTING.md` on siirtoilmoitus

### i18n

- [ ] `npm run i18n:check` poistuu 0:sta —-käännöstilasta (`.i18n-state.json`) synkronoituna lähdedokumenttien kanssa (ei ajautuneita lähteitä tiukassa tilassa; varoitustilan neuvonta hyväksytään viime hetken dokumenttien korjauksissa, mutta sen tulee olla 0 ennen tunnisteen lisäämistä)
- [ ] `npm run i18n:check-ui-coverage` poistuu 0 — jokaisesta UI alueesta 80 %:n peittotasolla tai sen yläpuolella
- [ ] `npm run i18n:sync-ui:dry` ilmoittaa 0 puuttuvasta avaimesta kaikilla 66 kohdealueella (jokainen kieli paitsi `en` lähde)
- [ ] Jos lähde-englanninkielisiä asiakirjoja on muutettu, suorita `npm run i18n:run` (vaatii `OMNIROUTE_TRANSLATION_API_KEY` n `.env` ssä) ennen taggaamista
- [ ] Käännöspanokset voidaan siirtää seuraavaan julkaisuun, jos ne ovat vähäisiä (raita CHANGELOG)

### Tietokantojen siirrot

- [ ] Jos `src/lib/db/migrations/` on uusia tiedostoja:
  - [ ] Jokainen siirto on idempotentti (`CREATE TABLE IF NOT EXISTS` jne.)
  - [ ] Siirrot tapahtumiin käärittyinä
  - [ ] Numeroitu oikein (ei aukkoja järjestyksessä)
- [ ] Testaa uusi asennus: poista `~/.omniroute/omniroute.db` ja suorita `npm run dev`
- [ ] Testaa olemassa olevaa asennusta: varmuuskopioi DB, suorita siirto, tarkista skeema
- [ ] WAL tiedostot (`-wal`, `-shm`) käsitellään oikein , jos siirto kirjoittaa taulukoita uudelleen

### Palveluntarjoajaluettelo (Zod-validoitu)

- [ ] `src/shared/constants/providers.ts` Zod-skeema on voimassa lataushetkellä
  - [ ] Kaikilla palveluntarjoajilla on pakolliset kentät (`id`, `label`, `kind` jne.)
  - [ ] `freeNote` tarjotaan uusille ilmaisille palveluntarjoajille
  - [ ] OAuth palveluntarjoajilla on `oauthConfig` rekisteröity `src/lib/oauth/constants/oauth.ts`
- [ ] Jos uusi toimittaja lisätty: vastaava toteuttaja `open-sse/executors/`:ssa
- [ ] Jos muu kuin OpenAI-muoto: `open-sse/translator/`-kääntäjä
- [ ] `open-sse/config/providerRegistry.ts` rekisteröidyt mallit
- [ ] Yksikkötestit `tests/unit/` kattavat palveluntarjoajien luokituksen ja reitityksen

### pöytäkone (Electron)

Jos `electron/` muuttui:

- [ ] `npm run electron:smoke:packaged` kulkee
- [ ] Rakenne on testattu vähintään yhdelle seuraavista: `:win`, `:mac`, `:linux`
- [ ] Koodin allekirjoitussertifikaatit eivät ole vanhentuneet (jos allekirjoitetaan)
- [ ] `electron/package.json` versio vastaa juuri `package.json`
- [ ] Automaattisen päivityksen kanavan osoitin päivitetään, jos se vapautetaan `stable`

### Rakenna asettelu

Arkisto käyttää kolmea erillistä tuloshakemistoa — koskaan sekoita niitä:

| Hakemisto | Tarkoitus                                                      | Seurattu?             |
| --------- | -------------------------------------------------------------- | --------------------- |
| `src/`    | Sovelluslähde (TypeScript / TSX)                               | Kyllä                 |
| `.build/` | Rakenna välituotteet — `next build` -lähtö (`distDir`)         | Ei (huomioon jätetty) |
| `dist/`   | Toimitettava npm-nippu — jonka on koonnut `assembleStandalone` | Ei (huomioon jätetty) |

> **Käyttäjän huomautus:** kauko- VPS-kuvahakemisto säilyy `/usr/lib/node_modules/omniroute/app/`. Vain** repossa** koontilähtö siirretty (`app/` → `dist/`). Käyttöönottotaidot rsync `dist/` sisällön etä- `app/` dir — ei vaadi VPS polun muutoksia.

**Yhden rakennuksen virtaus:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Suorita NOT `npm run build` ja sen jälkeen erillinen `npm run build:cli` — käyttöönottoa varten. Käytä `npm run build:release`, joka tekee puhtaan + sentinelin uudelleenrakentamisen yhdessä komennossa.

### Artefaktin validointi

- [ ] `npm run build:release` onnistuu ja `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — ei `app.__qa_backup`, `scripts/scratch`, `package-lock.json` tai muita paikallisia jäämiä
- [ ] `dist/server.js` on olemassa rakentamisen jälkeen
- [ ] Valinnainen paikallinen paketoitu ajonaikainen savu: `npm run dev:candidate -- validate` sen jälkeen, kun `npm run dev:candidate -- build` käynnistää pakatun tarballin eristetylle `DATA_DIR` lle ja tarkistaa `/api/health` + `/v1/models` (katso [Kultainen polku](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) ).

<a id="tagging--release"></a>

### Merkintä ja julkaisu

- [ ] Ennen yhdistämistä julkaisu PR: jokainen jalka**Docker-asennuksen vahvistus** onnistui päälaelleen. PR n sulkeminen peruuttaa ajot, jotka se on edelleen jonossa tai käynnissä
- [ ] Ennen tunnistetta: `npm-publish.yml`-harjoitus (`dry_run=true`) on vihreä merkinnälle sitoutumiselle ( [yksityiskohdat](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Julkaisussa PR:n päässä `Lint`, `Build` ja `Unit Tests` työt päättyivät `success`:ksi. `Gate / CI` menee myös ohi, kun ne ohitettiin
- [ ] Suorita yhdistämisen jälkeen `git fetch origin main` ja vertaa tiedostoja: `git diff --name-only <release PR head> origin/main`. Ei tulostetta tarkoittaa, että `main` on samat tiedostot kuin PR. Odota ennen tunnistetta jokaista `main` ajon työtä, koska jotkut toimivat vain siellä, kuten `Ecosystem E2E` ja `Electron Package Smoke`. Poikkeuksena ovat `Unit Tests`, joka on jo siirtänyt PR, ja niitä tarvitsevat työt: `Coverage`, `SonarQube`, `Gate / CI` ja `CI Dashboard`. Lue ne, kun juoksu päättyy. Punainen työ pysäyttää tunnisteen, kunnes joku lukee sen. Mikä tahansa tulos tarkoittaa koko ajon odottamista. Joka tapauksessa npm-harjoitus ja yllä olevat Docker-asennukset ovat pakollisia
- [ ] Suorita `/generate-release-cc` (Claude Code taito):
  - Luo tunnisteen `vX.Y.Z`
  - Työntää tagia ja haaraa
  - Avaa GitHub julkaisun muutoslokin rungolla
  - Kiinnittää Electron-asentimet (jos rakennettu)

Julkaisutilastot tulevat tunnisteen `CHANGELOG.md`, joten tarkista sen kokonaismäärät ennen merkitsemistä. Ennen viimeistä sovintoa laaditulla elimellä voi olla muitakin arvoja. Renderöi molemmat tiedostot yhdessä** merkinnän jälkeen** ja lopeta, jos renderöinti epäonnistuu. Täysi reskontra voi ylittää GitHub:n 125 000 merkin rungon rajan, joten se menee liitteeseen ja runko säilyttää kuratoidun luonnoksen merkityillä tilastoilla.

- [ ] Tai manuaalisesti:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Kolmas argumentti on kuratoitu Markdown-luonnos: päivitysmuistiinpanot, kohokohdat ja hyvitykset. Ilman sitä rungossa on vain merkityt tilastot ja osoitin liitteeseen.

Käytä uutta tulostushakemistoa. Luonnoksessa on oltava yksi `Release by the numbers` osio, jossa on molemmat kirjoittajarivit. Jos sen vieressä on `Entries by type` -tarra, sen jälkeen on oltava sen taulukko. Renderöijä korvaa luodut taulukot tunnisteversiolla ja säilyttää ympäröivät korostukset; se ei koskaan lue työpuun muutoslokia tai laske uudelleen osallistujien kokonaismäärää. Tarkista renderöity runko ja sisältö ennen GitHub julkaisun julkaisemista tai päivittämistä. Älä julkaise aikaisempaa luonnosta.

### Ota käyttöön

Ota käyttöön taidot käyttämällä kevyttä rsync-virtausta — no `npm pack`, no `npm i -g`:

- [ ] Käytä tavoitetta vastaavaa käyttöönottotaitoa:
  - `/deploy-vps-local-cc` — paikallinen VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — molemmat
- [ ] Vahvista `dist/BUILD_SHA` == `git rev-parse --short HEAD` ennen käyttöönottoa
- [ ] Koonnoksen on suoritettava siellä, missä `node_modules` on todellinen (pääkassa tai `npm ci`'d -työpuu — NOT symbolinen työpuu)
- [ ] Savutestin käyttöön otettu esiintymä:
  - Avaa `/dashboard/health` → tarkista versiomerkkijono, joka vastaa julkaisua
  - Suorita `/v1/chat/completions` pyyntö tunnettua palveluntarjoajaa vastaan
  - Varmista, että `/api/monitoring/health` palauttaa `CLOSED`-katkaisijat
  - Vahvista, että MCP-kuljetukset vastaavat (`/mcp` HTTP, `/mcp-sse` SSE)

### Julkaisun jälkeinen

- [ ] Ennen kuin avaat PR, joka tuo `main` takaisin seuraavaan julkaisuhaaran, suorita PR kohtaama luettelosääntö. Suorita se PR:n omalla haaralla (julkaisuhaaralla se tulostaa `SKIP`), `BASE_SHA` asetettuna vapautushaaran kärkeen: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, sitten taas `--catalog=cli`. Avaa PR valmis tarkistettavaksi, älä luonnoksena
- [ ] Juokse `/capture-release-evidences-cc` (Claude Code taito)
  - Tallentaa WebP screenshots/recordings uusia ominaisuuksia
  - Liitteet julkaisumuistiinpanoihin / blogikirjoitukseen
- [ ] Päivitä GitHub Discussions / Discord julkaisuilmoituksella
- [ ] Avaa virstanpylväs seuraavaa versiota varten
- [ ] Jos kriittinen: kiinnitä keskustelu tai viesti `news.json` sovelluksen sisäiseen banneriin

### Tutkan julkinen laukaisuportti

Tutka-ilmoitus on tarkoituksella sitoutunut `active: false`. Aktivointi on erillinen muutos sen jälkeen, kun jokainen alla oleva kohta on todistettu:

- [ ] Kaikki pinottu Radar PRs on yhdistetty ja vapautuskärjen CI on vihreä
- [ ] Ota käyttöön ja varmista, että tutkanäytöt ovat oletuksena näkyvissä ja että syötteiden synkronointi pysyy käyttämättömänä, kunnes otat käyttöön
- [ ] Smoke `GET /planos`, `/termos`, `/privacidade` ja `/reembolso` nimetyllä tutka-isännällä
- [ ] Levyoperaattori identity/contact/address ja omistajan hyväksymä oikeudellinen tarkistus yksityisessä palvelussa
- [ ] Harjoitus Stripe Checkout ja allekirjoitettu webhook vain testitilassa
- [ ] Käytä yhtä salattua tapahtumasähköpostin toimitusta hyväksytyllä sender/domain
- [ ] Todista varmuuskopion palautus ja yksi valvottu, budjetilla rajoitettu tutkimusajo
- [ ] Hyväksy BRL/PIX-arviointikäytäntö ennen lahjoitustodistusten hyväksymistä
- [ ] Ota julkinen Checkout käyttöön vain edeltävien porttien jälkeen ja aktivoi sitten uusi `news.json` ID
- [ ] Varmista, että Home-banneri käyttää lokalisoitua kopiota ja uusi ID tulee uudelleen näkyviin, kun vanhempi ID on hylätty

## Upotettujen palveluiden savutesti (v3.8.4+)

Ennen minkään upotettujen palveluiden muutoksia sisältävän julkaisun toimittamista varmista:

### Käynnistys tuoreella tietokannalla (havaitsee migraatioiden törmäykset — lisätty v3.8.4-korjausjulkaisun jälkeen)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — odota käynnistymistä 10 s
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` palauttaa `"9router"` (EI 404, EI 500). Vahvistaa, että migraatio `071_services.sql` suoritettiin ja rivi alustettiin.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` palauttaa 3 riviä.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` palauttaa 2 riviä (vahvistaa, että `070_webhooks_kind_metadata.sql` suoritettiin).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` läpäisee testit — suojaa tulevilta törmäyksiltä.

### 9Router

- [ ] `POST /api/services/9router/install` palauttaa 200 ja `installedVersion`-arvon alle 2 minuutissa
- [ ] `POST /api/services/9router/start` palauttaa 200 ja `state: "running"` alle 30 sekunnissa
- [ ] `GET /api/services/9router/status` ilmoittaa `health: "healthy"`
- [ ] `POST /v1/chat/completions`, jossa on `"model": "9router/auto/..."`, palauttaa 200 (reititys päästä päähän 9Routerin kautta)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` hahmontaa 9Routerin oman käyttöliittymän välityspalvelimen sisällä (ei suoraa `127.0.0.1:port`-iframea)
- [ ] `POST /api/services/9router/rotate-key` palauttaa `{ keyRotated: true }` ja palvelu käynnistyy uudelleen ongelmitta
- [ ] `POST /api/services/9router/stop` palauttaa 200 ja `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` palauttaa SSE-virran, jonka `snapshot`-tapahtuma sisältää viimeaikaisia rivejä
- [ ] Asennus ympäristössä, jonka PATH-muuttujassa ei ole `npm`-komentoa, palauttaa 500 ja käyttäjäystävällisen virheviestin (ei pinon jäljitystä)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` palauttaa 200 alle 2 minuutissa
- [ ] `POST /api/services/cliproxy/start` palauttaa 200 ja `state: "running"` alle 30 sekunnissa
- [ ] `GET /api/services/cliproxy/status` ilmoittaa `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` palauttaa 200 ja `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` palauttaa SSE-virran

### Tietoturvan regressiotestaus

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` palauttaa `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` palauttaa `403 LOCAL_ONLY`
- [ ] Polun `/api/services/*` virhevastaukset eivät sisällä `err.stack`-arvoa tai absoluuttisia tiedostopolkuja

## v3.8.0 + tarkistaa

Ennen kuin lähetät minkä tahansa v3.8.x-julkaisun, tarkista nämä lisäkohdat:

- [ ] `omniroute --tray` käynnistyy macOS ssä (systray2 asennettuna `~/.omniroute/runtime/`:hen)
- [ ] `omniroute --tray` käynnistyy Linux ssä (vaatii DISPLAY; hieno virhe, jos sitä ei ole asetettu)
- [ ] `omniroute --tray` saappaat Windows ssä (PowerShell NotifyIcon, ei ylimääräisiä binaareja)
- [ ] `omniroute config tray enable` luo automaattisen käynnistyksen merkinnän; Poista käytöstä poistaa sen
- [ ] `npm install -g omniroute@<this-version>` suorittaa asennuksen jälkeen ilman kohtalokasta poistumista
- [ ] Päivityspolku pitää valinnaiset deps:t: `omniroute update --apply` ja automaattinen päivitysohjelma suorittavat `npm install -g … --include=optional`, joten `optionalDependencies` (better-sqlite3, keytar ja llmlingua SLM-pino: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) selviävät päivityksestä. Ultra `modelPath` SLM-taso tarvitsee myös Tinybert-mallin, joka ladataan automaattisesti `${DATA_DIR}/models/llmlingua` ensimmäisellä käyttökerralla. Postinstall (`scripts/build/colocateOptionals.mjs`) paikantaa sitten valinnaisen SLM-sulkemisen `dist/node_modules` ään, jotta työntekijä ratkaisee SINGLE `@huggingface/transformers` ^4.3.2 -esiintymän — itsenäinen jäljitys niputtaa vain muuntajia, ei dynaamisesti tuotuja valinnaisia, joten ilman tätä työntekijä lataa llmlingua-2 SLM tie
- [ ] `omniroute status` toimii ilman `.env` (CLI-merkkipolku, vain silmukka)
- [ ] `curl http://localhost:20128/api/shutdown` palauttaa 401 (aina suojattu reitti)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` palauttaa 401 (loopback-suoja)
- [ ] SQLite-ajoaika muuttuu `bundled` :ksi ensimmäisellä kerralla (paketti binaari, joka on voimassa alustalle)
- [ ] SQLite ajoaika laskee takaisin `runtime` ksi, kun `node_modules/better-sqlite3` poistetaan
- [ ] Älykäs MCP suodatin pakkaa todellisen `playwright-mcp browser_snapshot` -lähdön (≥ 50 % alennus)
- [ ] Kaikki 10 `skills/omniroute*/SKILL.md`-tiedostoa ovat julkisesti haettavissa raaka GitHub URL kautta
- [ ] Ohjattu käyttöönottotoiminto näyttää How It Works -tasokierroksen vaiheen uudessa asennuksessa
- [ ] Etusivun kojelaudan kattavuuswidget näyttää configured/active-määrät

---

## 3.9.0 LTS-leikkaus (harjoitettu 3.8.58)

V3.8.59:n jälkeen seuraava versio on 3.9.0, ja sen kärjestä tulee kaksi pitkäikäistä haaraa: `stable/v3` (v3 LTS-linja, npm `latest`) ja `develop` (v4, 4.0.0, npm `nightly`). branch/channel malli, eteenpäin suuntautuva portti ja tarrat ovat muodossa [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; suunnitelma on [ROADMAP](../../ROADMAP.md) :ssa (vaihe 3). Leikkaus suoritetaan kerran; 3.8.58 harjoittelee sen päästä päähän haarukalla ja 3.8.59 päättää [GO/NO-GO tarkistuslistalla](./LTS_GO_NO_GO.md).

### Kuivakäynti (vain luku, turvallinen milloin tahansa)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ei suorita mitään: se lukee git ja `gh` ja tulostaa koko sekvenssin —-ehdot (lähde ratkaisee, lähdearkistolla on täysi historia — matala klooni ei voi työntää `stable/v3`, vastaanottava puoli hylkää paketin ensimmäisellä siirretyllä vanhemmalla, joten leikataan aiemmasta kloonista tai `git fetch --unshallow origin` on olemassa ensin — versio ongelma on avoin, ei avointa `release-freeze`-ongelmaa olemassa olevassa julkaisuhaarassa `Release branch not green` haara — jota ei ole olemassa `package.json` ilmoittaa `?` tuntematon, ei koskaan vihreä — omni-queue laskeutuu julkaisuun PRs (G11: `config/merge-queue/config.json` valid, sen `bases` hallitsee julkaisuhaaraa, `mode` `live`, sen nimiö on olemassa ja `release/*`-pushs anddeleet edelleen). `stable/v3` ei ole vielä olemassa), kaksi haaravaihetta, jotka lepotilan työnkulun laukaisevat ja `develop` `if:` ehdot muuttuvat todeksi (ja jotka pysyvät arkistomuuttujan porteilla tai kiinnitettyinä kanoniseen arkistoon), odotetut dist-tagit (`latest` → 3.9.0, `next` ja `nightly` tyhjä) ja palautus. Poistu `0` = `RESULT: READY`, `1` = a estoehto epäonnistui (`✗`), `2` = käyttövirhe. `--advisory <id,...>` alentaa shekin varoitukseksi (`!`) piilottamatta sitä.

Suorita todellisen leikkauksen kuivaajo, kun 3.9.0:n vapautusjäädytys on vielä auki — oksat luodaan tagin jälkeen ja ennen kuin vaihe 12c nostaa jäädytyksen.

### 3.8.58 harjoitus (vain haarukka)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Kehitysbump commit on rakennettu git-putkistolla (työpuuhun ei kosketa) ja se tekee samat viisi tiedostoa kuin cycl-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` ja `docs/openapi.yaml`. `[4.0.0]` CHANGELOG-osio ja sen i18n-peilit avataan `develop` ssa jälkeenpäin, ennen sen ensimmäistä PR. Käsikirjoitus ei koskaan muutu npm dist-tags — harjoittelee niitä scratch-paketissa.

### PR preview artefakti (koonti kerran, mainosta samoja tavuja)

`.github/workflows/preview-artifact.yml` rakentaa yhden tuotantotarballin PR-päästä ja vahvistaa sen tarkan koontiversion (#8084 slice (a)). Vain saman arkiston PRs ; mitään ei julkaista.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Ajo suorittaa `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakkaa tarballin, suorittaa `npm run check:pack-boot` (väärennössalaisuudet, lyhytaikainen datakansio), pakkaa uudelleen ja epäonnistuu, ellei tiivistelmä ole identtinen, sitten tallentaa `artifact-identity.json` (head SHA, base SHA, ABI, lockfi arch, rakentaa käytäntö — `scripts/release/artifact-identity.mjs`) ja todistaa tarballin erillisessä työssä. Esikatselun edistäminen tarkoittaa kyseisen tarballin asentamista: älä koskaan rakenna uudelleen lähteestä.

### Leikkaus (3.9.0, GO jälkeen)

1. GO tallennettu muodossa [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` tulostaa `RESULT: READY`.
3. Luo `origin` haarat käsin komennoilla kuiva-ajo tulostaa — komentosarja kieltäytyy työntämästä tiedostoon `origin`. Jos haluat käyttää tarkistettua kehityssitoumusta uudelleen, suorita `--execute`-harjoitus 3.9.0-kärjellä ensin haarukkaa vasten; se tulostaa molemmat SHAs ja samat commits voidaan työntää:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Suojaa `stable/v3` ja `develop` (sääntöjoukot + yhdistämisjono) ennen kuin ensimmäinen PR laskeutuu.
5. Lepotilassa olevat työnkulut kytkeytyvät päälle haaran olemassaolon mukaan: `forward-port.yml` (työnä `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) ja `nightly-v4-build.yml` (rakenna `develop`). Aseta `secrets.FORWARD_PORT_TOKEN` tietovaraston salaisuus ennen käyttöönottoa (joten CI toimii eteenpäin suunnatussa portissa PRs); iltajulkaisu pysyy pois päältä, kunnes omistaja asettaa arkistomuuttujan `vars.NIGHTLY_PUBLISH` arvoksi `true` ja npm Trusted Publishing hyväksyy `nightly-v4-build.yml`. Kanavan resoluutio on `scripts/release/dist-tag.mjs`, jota `npm-publish.yml` käyttää.
6. Tarkista kanavat: `npm view omniroute dist-tags --json` näyttää `latest` = 3.9.0 ja ei `next` / `nightly` ennen kuin v4 julkaistaan.
7. Palautus tarvittaessa: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` ja `npm dist-tag add omniroute@3.8.59 latest`.

---

## Palautus

Jos julkaisussa on kriittinen ongelma:

1. `gh release edit vX.Y.Z --prerelease` (merkitsee, ettei julkaisu ole uusin)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (vain jos käyttäjät eivät ole vielä ottaneet sitä käyttöön)
3. Tai: hotfix-haara `release/vX.Y.0`-haarasta → korjausjulkaisu `vX.Y.(Z+1)`
4. Tiedota asiasta välittömästi GitHub Discussionsissa ja Discordissa

## Ehdottomat säännöt

- Älä koskaan tee commitia suoraan `main`-haaraan
- Älä koskaan käytä `git push --force` -komentoa `main`- tai `release/*`-haaroihin
- Älä koskaan ohita Husky-koukkuja (`--no-verify`)
- Älä koskaan commitoi salaisuuksia, tunnistetietoja tai `.env`-tiedostoja
- Kattavuuden on pysyttävä tasolla ≥60/60/60/60 (lauseet/rivit/funktiot/haarat)
- Lisää tai päivitä testit aina, kun muutat tuotantokoodia hakemistoissa `src/`, `open-sse/`, `electron/` tai `bin/`

## Automaattinen synkronointitarkistus

Suorita dokumentaation synkronoinnin varmistus paikallisesti ennen PR:n avaamista:

```bash
npm run check:docs-sync
```

Myös CI suorittaa tämän tarkistuksen tiedostossa `.github/workflows/ci.yml` (lint-työ).
