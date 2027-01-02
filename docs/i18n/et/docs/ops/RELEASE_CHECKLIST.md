# Release Checklist (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Sujuv väljalaskevoog, mis kasutab Claude Code oskusi automatiseerimiseks.
>
> **Hoidke queue/branch väljaannete vahel rohelisena:** vt [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` perekond + `npm run check:release-green` + `/babysit` + igaõhtune). Running see perioodiliselt — ja eriti** enne** see kontrollnimekiri — muudab väljalaske PR alguse roheliseks.

## Lühidalt

```bash
# 1. Suurendage versiooni ja genereerige CHANGELOG (oskus)
/version-bump-cc patch    # või minor/major

# 2. Käitage kvaliteedikontrolli lokaalselt
npm run check              # lintimine + testid
npm run test:coverage      # täielik katvuskontroll (60/60/60/60)

# 3. Koostage ja tehke suitsutest
npm run build
npm run test:e2e           # valikuline, kuid soovitatav

# 4. Genereerige väljalase (oskus)
/generate-release-cc

# 5. Juurutage (oskus)
/deploy-vps-both-cc        # või akamai-cc / local-cc

# 6. Jäädvustage väljalaske tõendid (oskus)
/capture-release-evidences-cc
```

## npm Trusted Publishing (vaikimisi alates versioonist 3.8.51) — lavastatud nõudmisel, otse tagavarana

`npm-publish.yml` avaldab läbi** npm Trusted Publishing (OIDC)** vaikimisi: `stage-npm` töö (github-hostitud) vahetab GitHub ID-märgi selle käigu lühiajalise npm-mandaadi vastu. — hoidlas ei ole pikaealist npm-luba, 2FA viipa puudub, päritolu on lisatud. See on ümbersõit npm-sanktsioonidest nüüd, mil 2FA vahele jätvad märgid eemaldatakse; see taastab täisautomaatse voo, mis projektil oli kuni v3.8.48-ni, säilitades samal ajal WS1.3 garantii (lekkinud tunnus ei saa üksi avaldada — pole luba).

**Ühekordne seadistamine (omanik):** npmjs.com → pakett `omniroute` → Seaded → _Usaldusväärne väljaandja_ → GitHub: omanik `diegosouzapw`, repo `OmniRoute`, töövoog `npm-publish.yml` (keskkond: puudub). Kuni see pole olemas, nurjub automaatne samm `ENEEDAUTH`: uuesti saatmine `publish_mode=staged` (allpool) või `direct` abil.

**Nõutav enne iga silti:** saatke `npm-publish.yml` koos `dry_run=true` lõplikul kinnitamisel. See ehitab, pakendab, käivitab ja installib tarballi nii, nagu avaldab, ilma avaldamata; käitamise kokkuvõte salvestab SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Roheline** tähendab `publish` ja iga `validate-npm-install` jalg õnnestus ja kirjastamistööd jäeti vahele.
- **Punane** tähendab sildi puudumist: paranda vabastusharu ja harjuta uut pead.
- Proovige uuesti, kui saadetud faili on pärast proovi muudetud või kui see on rohkem kui 24 tundi vana: `npm install` lahendab sõltuvusvahemikud selle käitamise päeval.
- Silt läheb `main` sissekandmisele. Käivitage `git fetch origin main`. Kui `git diff --name-only <rehearsed commit> origin/main` loetleb tarnitava faili, proovige ka `main` (`--ref main`).

### Järkjärguline avaldamine (soovi korral — `publish_mode=staged`)

Töövoog npm-publish ei avalda enam otse: see käivitab pakitud tarballi (`check:pack-boot`) ja seejärel käivitab `npm stage publish` — täpselt registrisse pargitud baidid,** pole paigaldatav** kuni omanik selle heaks kiidab. Inimese 2FA värav liikus tõendi AFTER le, mitte enne seda.

**Omaniku voog pärast töövoo roheliseks muutumist:**

1. `npm stage list omniroute` — leida etapi ID (trükis ka töövoo kokkuvõttes).
2. Kontrollige etapiviisilisi baite (soovitatav): `npm stage download <id>`, seejärel installige allalaaditud tarball ajutisse prefiksi ja käivitage see (`npm run check:pack-boot` automatiseerib sama paketi → installib → alglaadimisotsuse CI).
3. `npm stage approve <id>` — 2FA viip IS avaldamine. `npm stage reject <id>` viskab ära.
4. Avaldamisjärgne võrk: avaldamisjärgne kontrollija (v3.8.49 plaani WS1.4) installib avalikust registrist avaldatud versiooni puhtasse konteinerisse ja käivitab selle.

**Hädaolukorra tagavara:** `workflow_dispatch` koos `publish_mode=direct` taastab pärand vahetu `npm publish` (kasutage ainult siis, kui lavastus ise käitub valesti; kirjutage üles, miks).

**Ühekordne kõvenemine (omanik, npmjs.com):** konfigureerige usaldusväärne väljaandja `omniroute` jaoks ainult etapirežiimis, nii et lekkinud pikaealine luba ei saaks `npm publish` otse kõikjalt, kus — CI saab ainult lavastada; ainult omaniku 2FA väljalasked.

**Katkise artefakti mänguraamat (muutmata):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` vaikerefleksina (minutid, pööratav); `npm unpublish` ainult 72h/no-dependents akna sees ja mitte kunagi esimese liigutusena. Docker: ärge kunagi kirjutage versioonisilti ümber. — tagasipööramine suunab `latest` ümber viimasele heale kokkuvõttele.

**Docker Hub `latest` (nõutav iga stabiilse SemVer avaldamise korral):** `docker-publish` töövoog peab märgistama** mõlemad** `X.Y.Z` ja kui `should-promote-latest.sh` nõustub, on see kõrgeim stabiilne SemVer, `:latest` koos** sama kokkuvõte** . Pärast tööd: jaoturi `latest` kokkuvõte võrdub uue SemVer kokkuvõttega ja `last_updated` teisaldamine. Ärge jätke `:latest` vanemale järgule, kui väljalaskemärkmed räägivad parandustest, mis eksisteerivad ainult gitis. Koostamise kiirkäivituste kasutamine `:latest`; GitOps peaks jätkama `X.Y.Z` kinnitamist. Vaadake [Docker vabastuskanaleid](../guides/DOCKER_GUIDE.md#release-channels) ja #10317.

**Docker Hubi organisatsiooni hoidla (`cheaperinference/omniroute`):** Docker Hub ei saa hoidlat nimeruumide vahel teisaldada, seega säilitab `diegosouzapw/omniroute` oma tõmbamisajaloo ja iga väljalaske ning `mirror-org-dockerhub` töö `docker-publish` kopeerib iga välja antud versiooni (ja `:latest` kui seda edendatakse) `ghcr.io/cheaper-inference/omniroute`-st organisatsiooni hoidlasse. See vajab `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` saladusi; ilma nendeta jääb töö roheliseks koos hoiatusega "Docker Hub org peegel jäeti vahele" ja teised registrid avaldavad tavapäraselt. Välja antud versiooni seal hiljem avaldamiseks käivitage** Toimingud → Peegelda Docker kujutis Docker Hubi org-i → Käivitage töövoog** `version=X.Y.Z` (ja `promote_latest` kõrgeima stabiilse versiooni jaoks): see kopeerib olemasolevad pildid, ilma ümberehituseta. Selle hoidla Docker Hubi ülevaade on käsitsi määratud: seda redigeeriv API lükkab tagasi organisatsiooni juurdepääsulubad. Kleepige faili `deploy/dockerhub/README.md` sisu, sama fail, mille avaldamise töövoog saadab `diegosouzapw/omniroute`.

Sama töövoog kopeerib ka kõik väljaanded GHCR pärandpaketti `ghcr.io/diegosouzapw/omniroute` kuni 2027-06-30, nii et selle külge kinnitatud installid värskendatakse pidevalt; selle indeks kannab kirjeldust "teisaldatud `ghcr.io/cheaper-inference/omniroute` sse". See vajab `GHCR_LEGACY_TOKEN` saladust (klassikaline `diegosouzapw` isiklik juurdepääsuluba koos `write:packages`); ilma selleta jääb töö vahele hoiatusega "Pärandi GHCR peegel jäeti vahele".

### Külmutatud väljaande kandidaatpilt

`docker-publish` jätab tõuked vabastusharule, kui see ei ole enam vaikeharu. Enne märgistamist käivitage käsitsi**Docker kandidaadi pilt** kui `ref` on seatud külmutatud vabastamise harule või täielikule kinnitamisele SHA. Töövoog loob pildi, testib sisselogimist ja paroolisid ning hoiab pilti vaikimisi 3-päevase käitamise artefaktina ilma seda avaldamata.

### DigitalOcean Marketplace'i pilt

Kui töövoog jõuab vaikeharuni, võib [DigitalOcean Marketplace'i pildi töövoog](../../.github/workflows/digitalocean-marketplace.yml) edukalt toimida** Avalda Docker Hubis** jooksma stabiilse sildi järele. Hoidla muutuja `DO_MARKETPLACE_AUTO` kasutab vaikimisi käsitsi saatmist ainult siis, kui see on määramata või `off`. Kasutage `build` hetktõmmise jaoks ja HTTPS suitsutesti või `submit`, et saata ka testitud hetktõmmis ülevaatamiseks. Automaatne käivitab olemasoleva hetktõmmisega versioonid vahele.

Saatke uuesti koos väljalaskeversiooniga käsitsi. Vaikimisi `submit=false` ehitab ja suitsetab; `submit=true` esitab samuti. Mõlemad päästikud nõuavad väljalaskemärgendi ja `cheaperinference/omniroute:latest` kokkuvõtteid. Mandaate ja kirje kinnitamiseks vaadake [pildikomplekti](../../deploy/digitalocean/README.md).

## Kiirparanduse kiirrada (silt `hotfix`)

Sildiga `hotfix` PR jätab vahele mahuka CI-maatriksi (9-killuline E2E, katvuse
rangemaks muutmise kontroll, kvaliteedivärav, laiendatud kvaliteedikontroll) ning säilitab kiired ja suure signaaliväärtusega kontrollid: kompileerimine,
ühiktestide killud, integratsioonitestid, vitest, lintimine/tüübikontroll, dokumentatsiooni sünkroonimine, `check:pack-artifact`
ja tarball-paketi käivitumise suitsutest (`check:pack-boot`). Eesmärk: roheline tulemus ≤15 minutiga, mitte ~33 minutiga.

**Sisenemisreeglid — kõik neli on kohustuslikud (kujundatud Chromiumi/VS Code'i/Node'i hädaolukorra radade eeskujul):**

1. **Tõsidusaste**: produktsioon ei tööta — avaldatud artefakt jookseb käivitamisel kokku /
   turvaparandus / mõjutatud on kõik väljalaske kasutajad. „Oluline” ei tähenda „katki”.
2. **Volitus**: silti `hotfix` rakendab ainult repositooriumi omanik. Silt ON
   heakskiit — kampaania-PR-is ei tohi seda kunagi ise rakendada.
3. **Tõendid**: PR-i kirjeldus viitab eelmisele täielikult rohelisele mahukale käitusele (testikomplektile, mida
   vahele jäetud tööd uuesti valideeriksid) ning paranduse enda esmalt ebaõnnestunud ja seejärel õnnestunud testile.
4. **Ulatus**: ainult cherry-pick — minimaalne parandus, ilma refaktoreerimise ja kaasapandud kõrvalmuudatusteta.

Vahele jäetud katvuse/rangemaks muutmise kontrollpind valideeritakse uuesti järgmise täieliku käitusega
väljalaskeharus (pidev väljalaske rohelisus) — rada jätab vahele OOTAMISE, mitte valideerimise.
Ainult teste sisaldavad muudatused (kõik failid kataloogis `tests/`, mitte ükski kataloogis `tests/e2e/`) jätavad E2E-
maatriksi automaatselt vahele ilma ühegi sildita.

## Üksikasjalik kontrollnimekiri

### Eelväljalase

- [ ] Kõik sellele versioonile suunatud PRs on liidetud `release/vX.Y.0`-ga
- [ ] Kõik selle versiooni avatud Linear/issue üksused suletakse või lükatakse järgmise verstapostini
- [ ] CI roheline `release/vX.Y.0` oksal
- [ ] Koodis pole `TODO(release)` markereid: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` põhipilt ajakohane (praegu `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versioon ja muudatuste logi

- [ ] Joosta `/version-bump-cc <patch|minor|major>` (Claude Code oskus)
  - Muhke `package.json`, `electron/package.json`
  - Taastab `CHANGELOG.md` alates viimasest märgendist tehtud git-test
  - Värskendab README.md märke
- [ ] Vaadake CHANGELOG.md käsitsi üle ja vajadusel puhastage sissekandesõnumid
- [ ] Veenduge, et `CHANGELOG.md` uusim semveri jaotis oleks võrdne `package.json` versiooniga
- [ ] Hoidke `## [Unreleased]` eelseisva töö jaoks esimese muudatuste logi jaotisena
- [ ] Värskenda `docs/openapi.yaml` → `info.version` peab võrduma `package.json` versiooniga

### Koodi kvaliteet

- [ ] `npm run lint` — 0 viga (hoiatused on juba olemas)
- [ ] `npm run typecheck:core` — puhas
- [ ] `npm run typecheck:noimplicit:core` — puhas (range)
- [ ] `npm run check:cycles:ratchet` — külmunud `metrics.cycles` lae sees (paljas `check:cycles` väljub 1 iga tsükli korral, #15281)
- [ ] `npm run check:any-budget:t11` — eelarve piires
- [ ] `npm run check:route-validation:t06` — puhas
- [ ] `npm run check:node-runtime` — toetatud käitusaja põrand (`>=22.22.2 <23`, `>=24.0.0 <27`, `SUPPORTED_NODE_RANGE` kohta `src/shared/utils/nodeRuntimeSupport.ts`; joondatud `package.json` `engines`)

### Testimine

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pääse (MCP server, autoCombo, vahemälu)
- [ ] `npm run test:coverage` — värav 60/60/60/60 rahul (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (muutuste korral puudutage DB / käitlejaid)
- [ ] `npm run test:combo:matrix` — pass (kombineeritud strateegiamaatriks: tõestab deterministlikult kõigi 22 avaliku marsruutimisstrateegia valikuotsuseid; käivitatakse kombineeritud marsruutimise, strateegia lahenduse või varuloogika puudutamisel)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (väravaga reaalne-ülesvoolu suitsu; hankib kirjutuskaitstud DB-hetktõmmise VPS `root@192.168.0.15` st; tabab tõelisi pakkujaid, maksab krediiti; ei tööta kunagi CI; jätab ilma väravata vahele puhtalt)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP stsenaariumit reaalajas `.15` serveri vastu tavalise sõlme ESM kaudu; nõuab `ssh root@192.168.0.15`; creates/deletes ainult `__live_test__*` kombinatsioonid; tabab tõelisi pakkujaid; ei tööta kunagi CI is)
- [ ] `npm run test:e2e` — pass (UI muutub)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A muutub)
- [ ] `npm run test:ecosystem` — pass

### Konksud (Husky kinnitatud)

Husky konksud elavad `.husky/` ja töötavad automaatselt git-operatsioonidel.

- **eelkohustus:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **eeltõuge:** kiired deterministlikud väravad — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktiveeritud 2026-06-13). Välistab tahtlikult `test:unit` (aeglane; kaetud CI `test-unit` tööga).
  - Enne vabastusharude lükkamist käivitage `npm run test:unit` käsitsi.

Kui konks ebaõnnestub: parandage selle aluseks olev probleem, ärge minge mööda klahviga `--no-verify`.

### Tavalised kohustused

Kõik väljalaskega seotud kohustused peavad järgima `type(scope): subject` vormingut.

**Kehtivad tüübid:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Kehtivad ulatused:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers` `executors`, `translator`, `domain`

Katketavad muudatused: lisage ulatuse järele `BREAKING CHANGE:` jalus või `!` (nt `feat(api)!: drop /v0`).

### Dokumentatsioon

- [ ] `npm run check:docs-sync` pääseb (automaatne käivitamine eelkinnitusega)
- [ ] `npm run check:docs-all` läheb mööda. Selle nõuandev `check:deprecated-versions` märgib versioonid, mis on otseselt omistatud OmniRoute (3.6.x ja varasemad), ja ignoreerib kuupäevi.
- [ ] `npm run check:env-doc-sync` väljub 0 — kood ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env leping on puutumata
- [ ] `npm run check:doc-links` väljub 0-st — pärast ümberkorraldamist puuduvad katkised sisemised allahindlusviited
- [ ] `docs/architecture/ARCHITECTURE.md` on hinnatud storage/runtime drift jaoks
- [ ] `docs/guides/TROUBLESHOOTING.md` on üle vaadatud env vari ja tööhäirete suhtes
- [ ] Kui `.env.example` on muutunud: `docs/reference/ENVIRONMENT.md` on värskendatud
- [ ] Kui uuel funktsioonil on UI: `docs/guides/USER_GUIDE.md` mainib seda
- [ ] Kui uuel funktsioonil on API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` on värskendatud
- [ ] Kui uus funktsioon on moodul: spetsiaalne `docs/<MODULE>.md` on olemas
- [ ] Kui muudatus rikub: `docs/guides/TROUBLESHOOTING.md` on migratsioonimärge

### i18n

- [ ] `npm run i18n:check` väljub 0 — tõlkeolekust (`.i18n-state.json`) sünkroonis lähtedokumentidega (ranges režiimis triivivaid allikaid pole; hoiatusrežiimi nõuanne on vastuvõetav dokumentide viimase hetke paranduste puhul, kuid enne märgistamist peaks see olema 0)
- [ ] `npm run i18n:check-ui-coverage` väljub 0 — igast UI lokaadist 80% leviala taseme juures või sellest kõrgemal
- [ ] `npm run i18n:sync-ui:dry` teatab 0 puuduvast võtmest kõigis 66 sihtlokaadis (igas lokaadis, välja arvatud `en` allikas)
- [ ] Kui ingliskeelsete dokumentide lähteteksti on muudetud, käivitage enne märgistamist `npm run i18n:run` (nõuab `OMNIROUTE_TRANSLATION_API_KEY`-d `.env`)
- [ ] Tõlkepanuste saab edasi lükata järgmisele väljalasele, kui see on alaealine (lugu CHANGELOG keeles)

### Andmebaasi migratsioonid

- [ ] Kui `src/lib/db/migrations/` on uusi faile:
  - [ ] Iga migratsioon on idempotentne (`CREATE TABLE IF NOT EXISTS` jne)
  - [ ] Tehingutesse mähitud migratsioonid
  - [ ] Nummerdatud õigesti (järjekorras pole lünki)
- [ ] Testige värske installiga: kustutage `~/.omniroute/omniroute.db` ja käivitage `npm run dev`
- [ ] Testige olemasolevat installi: varundage DB, käivitage migratsioon, kontrollige skeemi
- [ ] WAL faile (`-wal`, `-shm`) käsitletakse õigesti , kui migratsioon kirjutab tabelid ümber

### Pakkujate kataloog (Zod-valideeritud)

- [ ] `src/shared/constants/providers.ts` Zod skeem kehtib laadimise ajal
  - [ ] Kõigil pakkujatel on kohustuslikud väljad (`id`, `label`, `kind` jne)
  - [ ] `freeNote` on ette nähtud uutele tasuta pakkujatele
  - [ ] OAuth pakkujatel on `oauthConfig` registreeritud `src/lib/oauth/constants/oauth.ts`
- [ ] Kui on lisatud uus pakkuja: vastav täitja `open-sse/executors/`
- [ ] Kui mitte-OpenAI-vorming: tõlkija `open-sse/translator/` keeles
- [ ] `open-sse/config/providerRegistry.ts` registreeritud mudelid
- [ ] `tests/unit/` ühikutestid hõlmavad pakkujate klassifikatsiooni ja marsruutimist

### Lauaarvuti (Electron)

Kui `electron/` muutus:

- [ ] `npm run electron:smoke:packaged` läheb mööda
- [ ] Järjendeid on testitud vähemalt ühe `:win`, `:mac`, `:linux` jaoks
- [ ] Koodi allkirjastamise sertifikaadid ei ole aegunud (kui allkirjastate)
- [ ] `electron/package.json` versioon vastab juur- `package.json`
- [ ] Kanali automaatse värskendamise kursorit värskendatakse `stable`-le vabastamisel

### Ehitamise paigutus

Hoidla kasutab kolme erinevat väljundkataloogi — kunagi segage neid:

| Kataloog  | Eesmärk                                                            | Jälgitud?          |
| --------- | ------------------------------------------------------------------ | ------------------ |
| `src/`    | Rakenduse allikas (TypeScript / TSX)                               | Jah                |
| `.build/` | Ehitage vaheühendite — `next build` väljund (`distDir`)            | Ei (ignoreerimata) |
| `dist/`   | Tarnitav npm komplekt — mille on kokku pannud `assembleStandalone` | Ei (ignoreerimata) |

> **Operaator märkus:** VPS kaugpildikataloog jääb `/usr/lib/node_modules/omniroute/app/`. Ainult** repos** ehitusväljund teisaldatud (`app/` → `dist/`). Oskuste juurutamine rsync `dist/` sisu kaug- `app/` dir — ei nõua VPS tee muudatusi.

**Ühe konstruktsiooniga voog:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Kas NOT käivitada `npm run build` millele järgneb eraldi `npm run build:cli` — juurutamiseks, kasutada `npm run build:release`, mis teeb ühe käsuga puhta + sentineli ümberehitamise.

### Artefaktide kinnitamine

- [ ] `npm run build:release` õnnestub ja `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` puhas — ei sisalda `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ega muid kohalikke jääke
- [ ] `dist/server.js` on pärast ehitamist olemas
- [ ] Valikuline kohalik pakitud käitusaegne suitsu: `npm run dev:candidate -- validate` pärast seda, kui `npm run dev:candidate -- build` käivitab pakitud tarballi isoleeritud `DATA_DIR` ja kontrollib `/api/health` + `/v1/models` (vt [kaastööd Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Sildistamine ja vabastamine

- [ ] Enne väljalaske ühendamist PR: iga jalg**Docker installi valideerimine** õnnestus peaga. PR sulgemine tühistab veel järjekorras olevad või pooleli olevad käigud
- [ ] Enne silti: `npm-publish.yml` proov (`dry_run=true`) on märgistamise kohustuse ( [üksikasjad](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) ) jaoks roheline
- [ ] Väljalaske PR peal lõpetasid `Lint`, `Build` ja `Unit Tests` tööd `success`. `Gate / CI` läheb ka mööda, kui need vahele jäeti
- [ ] Pärast ühendamist käivitage `git fetch origin main` ja võrrelge faile: `git diff --name-only <release PR head> origin/main`. Väljundi puudumine tähendab, et `main` on samad failid mis PR. Enne märgendit oodake iga `main`-käivituse tööd, sest mõned töötavad ainult seal, näiteks `Ecosystem E2E` ja `Electron Package Smoke`. Erandiks on `Unit Tests`, mis on juba PR edasi andnud, ja neid vajavad tööd: `Coverage`, `SonarQube`, `Gate / CI` ja `CI Dashboard`. Lugege neid, kui jooks lõpeb. Punane töö peatab sildi seni, kuni keegi seda loeb. Iga väljund tähendab kogu jooksu ootamist. Mõlemal juhul jäävad npm proov ja ülaltoodud Docker installid püsima
- [ ] Käivita `/generate-release-cc` (Claude Code oskus):
  - Loob sildi `vX.Y.Z`
  - Lükkab silti ja oksa
  - Avab GitHub Release koos muudatuste logi kehaga
  - Kinnitab Electron paigaldajad (kui on ehitatud)

Väljalaske statistika pärineb sildi `CHANGELOG.md`, seega kontrollige enne sildi lisamist selle kogusummat. Enne viimast lepitamist koostatud organil võib olla ka muid kaalutlusi. Renderdage mõlemad failid koos** pärast märgistamist** ja peatage, kui renderdamine ebaõnnestub. Täielik pearaamat võib ületada GitHub 125 000 tähemärgilist kehapiirangut, nii et see lisatakse manusesse ja sisu säilitab kureeritud mustandi koos märgistatud statistikaga.

- [ ] Või käsitsi:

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

Kolmas argument on kureeritud Markdowni mustand: täiendamise märkmed, esiletõstmised ja tiitrid. Ilma selleta on kehal ainult sildistatud statistika ja kursor manusele.

Kasutage värsket väljundkataloogi. Mustand peab sisaldama ühte `Release by the numbers`-jaotist mõlema panustajareaga. Kui selle kõrval on silt `Entries by type`, peab sellele järgnema selle tabel. Renderdaja asendab loodud tabelid sildistatud versiooniga ja jätab ümbritsevad esiletõstmised alles; see ei loe kunagi tööpuu muudatuste logi ega arvuta uuesti kaastööliste kogusummasid. Enne GitHub-väljaande avaldamist või värskendamist kontrollige renderdatud keha ja vara. Ärge avaldage varasemat mustandit.

### Kasutusele võtta

Oskuste juurutamiseks kasutage kerget rsync-voogu — no `npm pack`, no `npm i -g`:

- [ ] Kasutage sihtmärgile vastavat juurutamisoskust:
  - `/deploy-vps-local-cc` — kohalik VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — mõlemad
- [ ] Enne juurutamist kinnitage `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Järk peab töötama seal, kus `node_modules` on tõeline (peamine kassa või `npm ci`'d tööpuu — NOT sümlingitud tööpuu)
- [ ] Suitsutesti juurutatud eksemplar:
  - Avage `/dashboard/health` → kontrollige versiooni string, mis vastab väljalaskele
  - Käivitage `/v1/chat/completions` päring tuntud pakkuja vastu
  - Veenduge, `/api/monitoring/health` tagastab `CLOSED` kaitselülitid
  - Kinnitage MCP transportide reageerimine (`/mcp` HTTP, `/mcp-sse` SSE)

### Väljalaskejärgne

- [ ] Enne PR avamist, mis toob `main` tagasi järgmisse väljalaskeharusse, käivitage kataloogi reegel, millega PR kokku puutub. Käivitage see PR enda harus (väljalaskeharus prindib see `SKIP`), kusjuures `BASE_SHA` on seatud vabastusharu tippu: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, seejärel uuesti `--catalog=cli`. Avage PR ülevaatamiseks valmis, mitte mustandina
- [ ] Joosta `/capture-release-evidences-cc` (Claude Code oskus)
  - Jäädvustab WebP screenshots/recordings uusi funktsioone
  - Lisab väljalaskemärkmetele / ajaveebi postitusele
- [ ] Värskendage GitHub arutelusid / Discord koos väljalaskeatega
- [ ] Ava verstapost järgmise versiooni jaoks
- [ ] Kui kriitiline: rakendusesisese bänneri jaoks kinnitage arutelu või postitus `news.json`

### Radari avalik värav

Radari teade on `active: false` tahtlikult toime pandud. Aktiveerimine on eraldi muudatus pärast iga alloleva üksuse tõendamist:

- [ ] Kõik virnastatud Radar PRs on ühendatud ja vabastusotsik CI on roheline
- [ ] Juurutage ja kinnitage, et Radari ekraanid on vaikimisi nähtavad ja voo sünkroonimine jääb kuni lubamiseni jõude
- [ ] Suitsetage `GET /planos`, `/termos`, `/privacidade` ja `/reembolso` nimega radarihostis
- [ ] Plaadioperaator identity/contact/address ja omaniku poolt heaks kiidetud juriidiline ülevaade erateenuses
- [ ] Harjutus Stripe Checkout ja allkirjastatud veebihaak ainult testrežiimis
- [ ] Kasutage üht krüpteeritud tehingu-meiliedastust heakskiidetud sender/domain ga
- [ ] Tõestage varukoopia taastamine ja üks järelevalvega piiratud eelarvega uurimistöö
- [ ] Enne annetustõendite vastuvõtmist kinnitage BRL/PIX ülevaatuseeskirjad
- [ ] Lubage avalik kassa ainult pärast eelnevaid väravaid, seejärel aktiveerige uus `news.json` ID
- [ ] Veenduge, et kodubänner kasutaks lokaliseeritud koopiat ja uus ID ilmub uuesti pärast vanema ID loobumist

## Manustatud teenuste suitsutest (v3.8.4+)

Enne manustatud teenuste muudatusi sisaldava versiooni väljalaskmist kontrollige järgmist:

### Käivitamine värske andmebaasiga (tuvastab migratsioonide konfliktid — lisatud pärast v3.8.4 kiirparandust)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — oodake käivitumist 10 s
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` tagastab `"9router"` (MITTE 404 ega 500). Kinnitab, et migratsioon `071_services.sql` rakendati ja rida lisati.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` tagastab 3 rida.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` tagastab 2 rida (kinnitab, et `070_webhooks_kind_metadata.sql` rakendati).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` läbib testi — kaitseb tulevaste konfliktide eest.

### 9Router

- [ ] `POST /api/services/9router/install` tagastab vähem kui 2 minutiga vastuse 200 koos väljaga `installedVersion`
- [ ] `POST /api/services/9router/start` tagastab vähem kui 30 sekundiga vastuse 200 ja `state: "running"`
- [ ] `GET /api/services/9router/status` teatab `health: "healthy"`
- [ ] `POST /v1/chat/completions` koos väärtusega `"model": "9router/auto/..."` tagastab vastuse 200 (täielik marsruutimine läbi 9Routeri)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` renderdab puhverserveris 9Routeri oma kasutajaliidese (ilma otsese `127.0.0.1:port` iframe'ita)
- [ ] `POST /api/services/9router/rotate-key` tagastab `{ keyRotated: true }` ja teenus taaskäivitub probleemideta
- [ ] `POST /api/services/9router/stop` tagastab vastuse 200 ja `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` tagastab SSE-voo, mille `snapshot`-sündmus sisaldab hiljutisi ridu
- [ ] Installimine keskkonnas, kus `npm` puudub PATH-ist, tagastab vastuse 500 koos kasutajasõbraliku veateatega (ilma pinujälituseta)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` tagastab vähem kui 2 minutiga vastuse 200
- [ ] `POST /api/services/cliproxy/start` tagastab vähem kui 30 sekundiga vastuse 200 ja `state: "running"`
- [ ] `GET /api/services/cliproxy/status` teatab `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` tagastab vastuse 200 ja `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` tagastab SSE-voo

### Turberegressioon

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` tagastab `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` tagastab `403 LOCAL_ONLY`
- [ ] `/api/services/*` veavastused ei sisalda `err.stack`-i ega absoluutseid failiteid

## v3.8.0 + kontrollib

Enne mis tahes v3.8.x versiooni saatmist kontrollige neid täiendavaid üksusi.

- [ ] `omniroute --tray` käivitub macOS (systray2 installitud `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` käivitub Linux (vajab DISPLAY; kui pole määratud, on graatsiline viga)
- [ ] `omniroute --tray` saapad Windows (PowerShell NotifyIcon, ilma täiendavate binaarfailideta)
- [ ] `omniroute config tray enable` loob automaatse käivitamise kirje; keelamine eemaldab selle
- [ ] `npm install -g omniroute@<this-version>` töötab installijärgselt ilma surmava väljumiseta
- [ ] Värskendustee hoiab valikulised dep-d: `omniroute update --apply` ja automaatvärskendusseade käitavad `npm install -g … --include=optional` nii et `optionalDependencies` (better-sqlite3, keytar ja llmlingua SLM pinu: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) jäävad värskenduse üle. Ultra `modelPath` SLM tasand vajab ka Tinyberti mudelit, mis laaditakse esmakordsel kasutamisel automaatselt alla `${DATA_DIR}/models/llmlingua`. Installijärgne (`scripts/build/colocateOptionals.mjs`) määrab seejärel SLM valikulise sulgemise kaasasukohaks `dist/node_modules` nii et töötaja lahendab SINGLE `@huggingface/transformers` ^4.3.2 eksemplari — iseseisev jälg koondab ainult trafod, mitte dünaamiliselt imporditud valikulised, nii et ilma selleta laadiks töötaja llmlingua-2 ja tiendaks SLM root's-penqso trafod.
- [ ] `omniroute status` töötab ilma `.env` (CLI märgi tee, ainult loopback)
- [ ] `curl http://localhost:20128/api/shutdown` tagastab 401 (alati kaitstud marsruut)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` tagastab 401 (tagasisilmuskaitse)
- [ ] SQLite käitusaeg lahendatakse esimesel käivitamisel `bundled` (paketiga kahendfail, mis kehtib platvormi jaoks)
- [ ] SQLite käitusaeg langeb tagasi `runtime`, kui `node_modules/better-sqlite3` kustutatakse
- [ ] Nutikas MCP filter tihendab tegelikku `playwright-mcp browser_snapshot` väljundit (≥ 50% vähenemine)
- [ ] Kõik 10 `skills/omniroute*/SKILL.md`-faili on avalikult laaditavad töötlemata GitHub URL kaudu
- [ ] Sisselülitusviisard näitab uuel seadistamisel astme tutvustuse etappi „Kuidas see töötab”.
- [ ] Kodu armatuurlaua tasandi katvuse vidin näitab configured/active arvu

---

## 3.9.0 LTS lõige (harjutatud 3.8.58)

Pärast v3.8.59 on järgmine versioon 3.9.0 ja selle tipust saab kaks pikaealist haru: `stable/v3` (v3 LTS rida, npm `latest`) ja `develop` (v4, 4.0.0, npm `nightly`). branch/channel mudel, edasi-port ja sildid on formaadis [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plaan on [ROADMAP](../../ROADMAP.md) (3. faas). Lõige jookseb üks kord; 3.8.58 harjutab seda otsast lõpuni kahvlil ja 3.8.59 lõpetab [GO/NO-GO kontrollnimekirjaga](./LTS_GO_NO_GO.md).

### Kuivtöö (kirjutuskaitstud, ohutu igal ajal)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ei käivita midagi: loeb git ja `gh` ning prindib kogu jada — eeltingimused (allikas lahendab, allikahoidlal on täielik ajalugu — madal kloon ei saa `stable/v3` lükata, vastuvõttev pool lükkab paki tagasi esimese poogitud vanema juures, nii et lõigatakse eelmisest kloonist või `git fetch --unshallow origin` on esimene —, sihtmärk on olemas `package.json` probleem on avatud, pole avatud `release-freeze` probleem olemasolevas väljalaskeharus `Release branch not green` haru — mida pole olemas, teatab `?` tundmatu, mitte kunagi roheline — omni-queue toob välja väljalaske PRs (G11: `config/merge-queue/config.json` kehtib, selle `bases` haldab väljalaskeharu, `mode` `live`, selle silt on olemas ja `release/*`-puss ja kustutamise reeglid on endiselt blokeeritud) `stable/v3` - `develop` pole veel olemas), kaks haruetappi, mis seisva töövoo päästikud ja `if:` tingimused muutuvad tõeseks (ja mis jäävad hoidla muutujaga piiratuks või kanoonilise hoidla külge kinnitatud), eeldatavad dist-sildid (`latest` → 3.9.0, `next` ja `nightly` tühi) ja tagasipööramine. Välju `0` = `RESULT: READY`, `1` = blokeerimise eeltingimus ebaõnnestus (`✗`), `2` = kasutusviga. `--advisory <id,...>` alandab tšeki hoiatuseks (`!`) seda varjamata.

Käivitage tõeline lõikamine kuivalt, kuni 3.9.0 vabastuskülm on veel avatud — oksad luuakse pärast silti ja enne, kui faas 12c külmutamise tühistab.

### 3.8.58 proov (ainult kahvel)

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

Arendamise tõkestus on üles ehitatud git torustikuga (tööpuud pole puudutatud) ja tõrjub samad viis faili nagu tsükliliselt avatud tagatis: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` ja `docs/openapi.yaml`. Sektsioon `[4.0.0]` CHANGELOG ja selle i18n peeglid avatakse `develop` hiljem, enne selle esimest PR. Skript ei muutu kunagi npm dist-tags — harjutab neid, mis on kriimustatud pakendil.

### PR eelvaate artefakt (ehitage üks kord, reklaamige samu baite)

`.github/workflows/preview-artifact.yml` koostab PR-peast ühe tootmistarkvara ja kinnitab selle täpse ehituse (#8084 slice (a)). Ainult sama hoidla PRs ; midagi ei avaldata.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Käivitamine teeb `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakib tarballi, käivitab `npm run check:pack-boot` (võltssaladused, lühiajalised andmekataloog), pakib uuesti ja ebaõnnestub, kui kokkuvõte pole identne, seejärel salvestab `artifact-identity.json` (head SHA, base SHA, no bundzq, arch, ABI, lockfile koostada poliitika — `scripts/release/artifact-identity.mjs`) ja atesteerib tarballi eraldi töös. Eelvaate reklaamimine tähendab selle tarballi installimist: ärge kunagi allikast uuesti üles ehitage.

### Lõige (3.9.0, pärast GO)

1. GO salvestatud failis [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` prindib `RESULT: READY`.
3. Looge `origin` harud käsitsi, kasutades käske kuivkäivitus prindib — skript keeldub `origin`-le surumast. Ülevaadatud arenduskohustuse taaskasutamiseks käivitage esmalt `--execute` proovi 3.9.0 otsas; see prindib mõlemad SHAs ja samad sissekanded saab lükata:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Kaitske `stable/v3` ja `develop` (reeglistiku + ühendamisjärjekord) enne esimese PR maandumist.
5. Seisvad töövood lülituvad sisse haru olemasolu järgi: `forward-port.yml` (tõuke `stable/v3`-le), `validate-stable-pr.yml` (PRs-le `stable/v3`) ja `nightly-v4-build.yml` (ehitab `develop`). Enne reaalajas käivitamist määrake `secrets.FORWARD_PORT_TOKEN` hoidla saladus (nii et CI töötab edasi-pordis PRs); igaõhtune avaldamine jääb välja, kuni omanik määrab hoidla muutuja `vars.NIGHTLY_PUBLISH` väärtuseks `true` ja npm Trusted Publishing aktsepteerib `nightly-v4-build.yml`. Kanali eraldusvõime on `scripts/release/dist-tag.mjs`, sama lahendaja `npm-publish.yml`.
6. Kontrollige kanaleid: `npm view omniroute dist-tags --json` näitab `latest` = 3.9.0 ja `next` / `nightly` pole kuni v4 avaldamiseni.
7. Vajadusel tagasipööramine: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` ja `npm dist-tag add omniroute@3.8.59 latest`.

---

## Tagasipööramine

Kui väljalaskel esineb kriitiline probleem:

1. `gh release edit vX.Y.Z --prerelease` (märgib selle mitte uusimaks)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (ainult juhul, kui kasutajad pole seda veel kasutusele võtnud)
3. Või: kiirparandus harus `release/vX.Y.0` → paikväljalase `vX.Y.(Z+1)`
4. Teavitage sellest kohe GitHub Discussionsis ja Discordis

## Ranged reeglid

- Ärge kunagi tehke commiti otse harusse `main`
- Ärge kunagi kasutage käsku `git push --force` harus `main` ega `release/*` harudes
- Ärge kunagi jätke Husky hook'e vahele (`--no-verify`)
- Ärge kunagi lisage commiti saladusi, autentimisandmeid ega `.env`-faile
- Testikate peab püsima tasemel ≥60/60/60/60 (laused/read/funktsioonid/harud)
- Kui muudate tootmiskoodi kataloogides `src/`, `open-sse/`, `electron/` või `bin/`, lisage või uuendage alati teste

## Automaatne sünkroonimiskontroll

Käivitage enne PR-i avamist dokumentatsiooni sünkroonimise kontroll kohalikult:

```bash
npm run check:docs-sync
```

CI käivitab selle kontrolli ka failis `.github/workflows/ci.yml` (lintimistöö).
