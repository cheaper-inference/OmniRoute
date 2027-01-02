# Release Checklist (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Poenostavljen tok izdaje, ki izkorišča spretnosti kode Claude za avtomatizacijo.
>
> **Naj bo queue/branch zelena med izdajami:** glejte [RELEASE_GREEN.md](./RELEASE_GREEN.md) ( družina `/green-prs` + `npm run check:release-green` + `/babysit` + vsak večer). Občasno izvajanje tega — in še posebej** prej** ta kontrolni seznam — poskrbi, da se izdaja PR začne zeleno.

## Na kratko

```bash
# 1. Povečajte različico in ustvarite CHANGELOG (veščina)
/version-bump-cc patch    # ali minor/major

# 2. Lokalno izvedite preverjanje kakovosti
npm run check              # lint + preizkusi
npm run test:coverage      # celovito preverjanje pokritosti (60/60/60/60)

# 3. Izdelajte in izvedite osnovni preizkus
npm run build
npm run test:e2e           # izbirno, vendar priporočeno

# 4. Ustvarite izdajo (veščina)
/generate-release-cc

# 5. Namestite (veščina)
/deploy-vps-both-cc        # ali akamai-cc / local-cc

# 6. Zajemite dokazila o izdaji (veščina)
/capture-release-evidences-cc
```

## npm Trusted Publishing (privzeto od v3.8.51) — uprizorjeno na zahtevo, neposredno kot rezerva

`npm-publish.yml` objavlja prek** npm Trusted Publishing (OIDC)** privzeto: opravilo `stage-npm` (gostuje github) zamenja id-žeton GitHub za kratkotrajno poverilnico npm za ta zagon — brez dolgoživega žetona npm v skrivnostih skladišča, brez poziva 2FA, priložen izvor. To so obhodne sankcije npm zdaj, ko se žetoni, ki preskočijo 2FA, umikajo; obnovi popolnoma samodejni tok, ki ga je imel projekt do v3.8.48, hkrati pa ohranja garancijo WS1.3 (žetona, ki je ušel, ni mogoče objaviti sam — žetona ni).

**Enkratna nastavitev (lastnik):** npmjs.com → paket `omniroute` → nastavitve → _Trusted Publisher_ → GitHub: lastnik `diegosouzapw`, repo `OmniRoute`, potek dela `npm-publish.yml` (okolje: brez). Dokler to ne obstaja, samodejni korak ne uspe z `ENEEDAUTH`: ponovno pošiljanje z `publish_mode=staged` (spodaj) ali `direct`.

**Obvezno pred vsako oznako:** odpremi `npm-publish.yml` z `dry_run=true` pri zadnji potrditvi. Zgradi, zapakira, zažene in namesti arhivsko datoteko na način, kot to počne public, brez objave; povzetek izvajanja beleži SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **zelena** pomeni, da sta `publish` in vsaka noga `validate-npm-install` uspela, opravila objave pa so bila preskočena.
- **Rdeča** pomeni brez oznake: popravite sprostitveno vejo in ponovite novo glavo.
- Ponovno vadite, ko se poslana datoteka od vaje spremeni ali ko je stara več kot 24 ur: `npm install` razreši obsege odvisnosti na dan, ko se izvaja.
- Oznaka gre ob potrditvi `main`. Zaženite `git fetch origin main`. Če `git diff --name-only <rehearsed commit> origin/main` navede datoteko, ki se pošlje, ponovite tudi `main` (`--ref main`).

### Postopno objavljanje (na zahtevo — `publish_mode=staged`)

Potek dela npm-publish ne objavlja več neposredno: zažene zapakirano arhivsko datoteko (`check:pack-boot`) in nato zažene `npm stage publish` — natančni bajti so parkirani v registru,** ni mogoče namestiti** dokler lastnik ne odobri. Človeška vrata 2FA so se premaknila na AFTER dokaz, ne pred njim.

**Tok lastnika, potem ko potek dela postane zelen:**

1. `npm stage list omniroute` — poiščite ID stopnje (natisnjen tudi v povzetku poteka dela).
2. Preverite stopnjevane bajte (priporočeno): `npm stage download <id>`, nato namestite preneseno datoteko tarball v začasno predpono in jo zaženite (`npm run check:pack-boot` avtomatizira isti paket → namestite → boot verdict v CI).
3. `npm stage approve <id>` — poziv 2FA IS objava. `npm stage reject <id>` zavrže.
4. Mreža po objavi: preveritelj po objavi (WS1.4 načrta v3.8.49) namesti objavljeno različico iz javnega registra v čisti vsebnik in jo zažene.

**Nadomestna pomoč v sili:** `workflow_dispatch` z `publish_mode=direct` obnovi podedovani takojšnji `npm publish` (uporabite samo, če se uprizoritev ne obnaša slabo; zabeležite zakaj).

**Enkratno utrjevanje (lastnik, npmjs.com):** konfigurirajte zaupanja vrednega založnika za `omniroute` v samostopenjskem načinu, tako da dolgoživega žetona, ki je ušel, ne more `npm publish` neposredno od koder koli — CI lahko samo stopnjuje; samo lastnikove izdaje 2FA.

**Priročnik z zlomljenimi artefakti (nespremenjen):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kot privzeti refleks (minute, reverzibilen); `npm unpublish` samo znotraj okna 72h/no-dependents in nikoli kot prva poteza. Docker: nikoli ne prepišite oznake različice — rollback ponovno kaže `latest` na zadnji dober izvleček.

**Docker Hub `latest` (potreben pri vsaki stabilni objavi SemVer ):** potek dela `docker-publish` mora označiti** oboje** `X.Y.Z` in ko se `should-promote-latest.sh` strinja, je to najvišja stabilna SemVer, `:latest` z** isti digest** . Po opravilu: Hub `latest` digest je enak novemu SemVer digestu in `last_updated` premaknjen. Ne pustite `:latest` na starejši gradnji, medtem ko opombe ob izdaji govorijo o popravkih, ki obstajajo samo na git-u. Hitri začetki za sestavljanje uporabite `:latest`; GitOps bi moral še naprej pripenjati `X.Y.Z`. Oglejte si [kanale za izdajo Docker](../guides/DOCKER_GUIDE.md#release-channels) in #10317.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub cannot move a repository between namespaces, so `diegosouzapw/omniroute` keeps its pull history and every release, and the `mirror-org-dockerhub` job of `docker-publish` copies each released version (and `:latest` when promoted) from `ghcr.io/cheaper-inference/omniroute` to the organization repository. It needs the `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` secrets; without them the job stays green with a "Docker Hub org mirror skipped" warning and the other registries publish normally. To publish a released version there later, run **Actions → Mirror Docker image to the Docker Hub org → Run workflow** with `version=X.Y.Z` (and `promote_latest` for the highest stable version): it copies the existing images, no rebuild. That repository's Docker Hub overview is set by hand: the API that edits it rejects Organization Access Tokens. Paste the contents of `deploy/dockerhub/README.md`, the same file the publish workflow sends to `diegosouzapw/omniroute`.

Isti potek dela tudi kopira vsako izdajo v podedovani paket GHCR `ghcr.io/diegosouzapw/omniroute` do 30. junija 2027, tako da se namestitve, ki so še vedno pripete nanj, posodabljajo; njegov indeks nosi opis "premaknjeno v `ghcr.io/cheaper-inference/omniroute`". Potrebuje skrivnost `GHCR_LEGACY_TOKEN` (klasičen žeton osebnega dostopa `diegosouzapw` z `write:packages`); brez njega to opravilo preskoči z opozorilom "Legacy GHCR mirror skipped".

### Slika kandidata za zamrznjeno izdajo

`docker-publish` preskoči potiske v izdajno vejo, ko ta preneha biti privzeta veja. Pred označevanjem zaženite ročno** slika kandidata Docker** z `ref` nastavljenim na vejo zamrznjene izdaje ali polno potrditev SHA. Delovni tok zgradi sliko, preizkusi prijavo in gesla ter privzeto ohrani sliko kot artefakt 3-dnevnega delovanja, ne da bi jo objavil.

### Slika tržnice DigitalOcean

Ko potek dela doseže privzeto vejo, lahko [potek dela slike DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) sledi uspešnemu** Objavi v Docker Hub** teči za stabilno oznako. Spremenljivka skladišča `DO_MARKETPLACE_AUTO` je privzeto nastavljena na ročno odpošiljanje samo, če ni nastavljena ali `off`. Uporabite `build` za posnetek in preizkus dima HTTPS ali `submit`, da pošljete tudi preizkušeni posnetek v pregled. Samodejni zagoni preskočijo različice z obstoječim posnetkom.

Ročno odpošljite z izdajo različice za vnovično izdelavo. Privzete gradnje `submit=false` in dimni testi; `submit=true` tudi predloži. Oba sprožilca zahtevata ujemajoče se izvlečke za oznako izdaje in `cheaperinference/omniroute:latest`. Oglejte si [komplet slik](../../deploy/digitalocean/README.md) za poverilnice in preverjanje seznama.

## Hitra pot za nujne popravke (oznaka `hotfix`)

PR z oznako `hotfix` preskoči obsežno matriko CI (9-delni E2E, preverjanje pokritosti,
quality-gate, quality-extended) in ohrani hitra preverjanja z visoko signalno vrednostjo: gradnjo,
dele enotskih testov, integracijske teste, vitest, lint/preverjanje tipov, docs-sync, `check:pack-artifact`
in zagonski preizkus tarballa (`check:pack-boot`). Cilj: uspešen rezultat v ≤15 min namesto v ~33 min.

**Pravila za vstop — zahtevani so vsi štirje pogoji (po vzoru nujnih poti Chromium/VS Code/Node):**

1. **Resnost**: produkcija je okvarjena — objavljeni artefakt se ob zagonu sesuje /
   varnostni popravek / prizadet je vsak uporabnik izdaje. »Pomembno« ne pomeni »okvarjeno«.
2. **Pooblastilo**: oznako `hotfix` lahko doda samo lastnik repozitorija. Oznaka JE
   odobritev — na kampanjskem PR-ju je nikoli ne dodajajte sami.
3. **Dokazila**: telo PR-ja vsebuje povezavo do prejšnjega v celoti uspešnega obsežnega izvajanja (zbirke,
   ki bi jo preskočena opravila ponovno preverila) ter testa samega popravka, ki je najprej spodletel in nato uspel.
4. **Obseg**: izključno cherry-pick — minimalni popravek, brez refaktoriranja in brez spremljevalnih sprememb.

Preskočena površina pokritosti/preverjanja pragov se ponovno preveri ob naslednjem polnem izvajanju na
veji izdaje (neprekinjeno uspešno stanje izdaje) — ta pot preskoči ČAKANJE, nikoli pa preverjanja.
Spremembe, ki zadevajo samo teste (vse datoteke pod `tests/`, nobena pod `tests/e2e/`), samodejno
preskočijo matriko E2E brez kakršne koli oznake.

## Podroben kontrolni seznam

### Predizdaja

- [ ] Vsi PRs namenjeni tej izdaji, so združeni z `release/vX.Y.0`
- [ ] Vsi odprti elementi Linear/issue za to različico so zaprti ali potisnjeni na naslednji mejnik
- [ ] CI zelena na veji `release/vX.Y.0`
- [ ] V kodi ni oznak `TODO(release)` : `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` osnovna slika posodobljena (trenutno `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Različica in dnevnik sprememb

- [ ] Run `/version-bump-cc <patch|minor|major>` (spretnost Claude Code )
  - Izbokline `package.json`, `electron/package.json`
  - Znova ustvari `CHANGELOG.md` iz potrditev git od zadnje oznake
  - Posodablja značke README.md
- [ ] Ročno preglejte CHANGELOG.md in po potrebi počistite sporočila o objavi
- [ ] Zagotovite, da je najnovejši razdelek semver v `CHANGELOG.md` enak različici `package.json`
- [ ] Ohranite `## [Unreleased]` kot prvi razdelek dnevnika sprememb za prihajajoče delo
- [ ] Posodobitev `docs/openapi.yaml` → `info.version` mora biti enaka različici `package.json`

### Kakovost kode

- [ ] napake `npm run lint` — 0 (opozorila že obstajajo)
- [ ] `npm run typecheck:core` — čisto
- [ ] `npm run typecheck:noimplicit:core` — čisto (strogo)
- [ ] `npm run check:cycles:ratchet` — znotraj zamrznjenega stropa `metrics.cycles` (goli `check:cycles` izstopi 1 v katerem koli ciklu, #15281)
- [ ] `npm run check:any-budget:t11` — znotraj proračuna
- [ ] `npm run check:route-validation:t06` — čisto
- [ ] `npm run check:node-runtime` — podprto spodnjo mejo izvajalnega časa (`>=22.22.2 <23`, `>=24.0.0 <27`, na `SUPPORTED_NODE_RANGE` v `src/shared/utils/nodeRuntimeSupport.ts`; poravnano z `package.json` `engines`)

### Testiranje

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (strežnik MCP, autoCombo, predpomnilnik)
- [ ] `npm run test:coverage` — vrata 60/60/60/60 zadovoljen (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (če se spremembe dotaknejo DB / handlers)
- [ ] `npm run test:combo:matrix` — prehod (matrika kombinirane strategije: deterministično dokaže odločitve o izbiri vseh 22 strategij javnega usmerjanja; zažene se ob dotiku kombiniranega usmerjanja, resolucije strategije ali nadomestne logike)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (zaprt realni navzgor dim; izvira posnetek DB samo za branje iz VPS `root@192.168.0.15`; zadene prave ponudnike, stane kredite; nikoli ne teče v CI; čisto preskoči brez vrat)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scenarijev HTTP proti strežniku `.15` v živo prek navadnega vozlišča ESM; zahteva `ssh root@192.168.0.15`; creates/deletes samo kombinacije `__live_test__*` ; zadene prave ponudnike; nikoli ne deluje v CI)
- [ ] `npm run test:e2e` — pass (UI spremembe)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A spremembe)
- [ ] `npm run test:ecosystem` — pass

### Trnki (preverjeno Husky)

Husky kljuke živijo v `.husky/` in se samodejno izvajajo pri operacijah git.

- **vnaprej zavezati:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **predhodni pritisk:** hitra deterministična vrata — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktivirana 2026-06-13). Namenoma izključuje `test:unit` (počasen; pokriva opravilo CI `test-unit` ).
  - Zaženite `npm run test:unit` ročno, preden potisnete sprostitvene veje.

Če kavelj ne uspe: odpravite osnovno težavo, ne obidite z `--no-verify`.

### Konvencionalne zaveze

Vse objave, vezane na izdajo, morajo slediti formatu `type(scope): subject`.

**Veljavne vrste:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Veljavni obsegi:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Ključne spremembe: dodajte nogo `BREAKING CHANGE:` ali `!` za obseg (npr. `feat(api)!: drop /v0`).

### Dokumentacija

- [ ] `npm run check:docs-sync` prehaja (samodejni zagon s predhodno potrditvijo)
- [ ] `npm run check:docs-all` prehaja. Njegov svetovalni `check:deprecated-versions` označuje različice, ki so izrecno pripisane OmniRoute (3.6.x in starejši), in ignorira datume.
- [ ] `npm run check:env-doc-sync` izhodi 0 koda — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env pogodba je nedotaknjena
- [ ] `npm run check:doc-links` izhodi 0 — brez pokvarjenih notranjih referenc znižanja po prestrukturiranju
- [ ] `docs/architecture/ARCHITECTURE.md` pregledan za storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` pregledan za env var in operativni premik
- [ ] Če se je `.env.example` spremenil: `docs/reference/ENVIRONMENT.md` posodobljen
- [ ] Če ima nova funkcija UI: `docs/guides/USER_GUIDE.md` jo omenja
- [ ] Če ima nova funkcija API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`
- [ ] Če je nova funkcija modul: namenski `docs/<MODULE>.md` obstaja
- [ ] Če se sprememba pokvari: `docs/guides/TROUBLESHOOTING.md` ima opombo o selitvi

### i18n

- [ ] `npm run i18n:check` zapusti stanje prevoda 0 — (`.i18n-state.json`) sinhronizirano z izvornimi dokumenti (v strogem načinu ni spremenjenih virov; opozorilo o načinu opozorila je sprejemljivo za popravke dokumentov v zadnjem trenutku, vendar bi moralo biti 0 pred označevanjem)
- [ ] `npm run i18n:check-ui-coverage` zapusti 0 — vsake področne nastavitve UI na ali nad pragom 80 % pokritosti
- [ ] `npm run i18n:sync-ui:dry` poroča o 0 manjkajočih ključih v vseh 66 ciljnih področnih nastavitvah (vseh področnih nastavitvah razen vira `en` )
- [ ] Če so se izvirni angleški dokumenti spremenili, zaženite `npm run i18n:run` (zahteva `OMNIROUTE_TRANSLATION_API_KEY` v `.env`) pred označevanjem
- [ ] Prevajalske prispevke je mogoče preložiti na naslednjo izdajo, če so manjši (sled v CHANGELOG)

### Migracije baz podatkov

- [ ] Če ima `src/lib/db/migrations/` nove datoteke:
  - [ ] Vsaka selitev je idempotentna (`CREATE TABLE IF NOT EXISTS` itd.)
  - [ ] Migracije zavite v transakcije
  - [ ] Pravilno oštevilčeno (brez vrzeli v zaporedju)
- [ ] Preizkusite novo namestitev: izbrišite `~/.omniroute/omniroute.db` in zaženite `npm run dev`
- [ ] Preizkusite obstoječo namestitev: varnostno kopirajte DB, zaženite selitev, preverite shemo
- [ ] datoteke WAL (`-wal`, `-shm`) se pravilno obravnavajo, če selitev prepiše tabele

### Katalog ponudnika (potrjeno z Zodom)

- [ ] `src/shared/constants/providers.ts` Zod veljavna ob času nalaganja
  - [ ] Vsi ponudniki imajo obvezna polja (`id`, `label`, `kind` itd.)
  - [ ] `freeNote` za nove brezplačne ponudnike
  - [ ] Ponudniki OAuth imajo `oauthConfig` registriran v `src/lib/oauth/constants/oauth.ts`
- [ ] Če je dodan nov ponudnik: ustrezni izvajalec v `open-sse/executors/`
- [ ] Če format ni OpenAI: prevajalnik v `open-sse/translator/`
- [ ] Modeli, registrirani v `open-sse/config/providerRegistry.ts`
- [ ] Preizkusi enot v `tests/unit/` zajemajo klasifikacijo in usmerjanje ponudnikov

### Namizje (Electron)

Če `electron/` spremeni:

- [ ] `npm run electron:smoke:packaged` prehaja
- [ ] Graditve preizkušene za vsaj enega od `:win`, `:mac`, `:linux`
- [ ] Potrdila za podpisovanje kode niso potekla (če podpisujejo)
- [ ] različica `electron/package.json` se ujema s korenom `package.json`
- [ ] Kazalec kanala za samodejno posodabljanje je posodobljen, če se sprosti v `stable`

### Postavitev zgradbe

Repozitorij uporablja tri različne izhodne imenike — jih nikoli ne mešajte:

| Imenik    | Namen                                                                     | Sledite?        |
| --------- | ------------------------------------------------------------------------- | --------------- |
| `src/`    | Vir aplikacije (TypeScript / TSX)                                         | ja              |
| `.build/` | Zgradite vmesne izdelke — `next build` (`distDir`)                        | Ne (ignorirano) |
| `dist/`   | Paket npm z možnostjo pošiljanja — ki ga je sestavil `assembleStandalone` | Ne (ignorirano) |

> **Opomba operaterja:** oddaljeni imenik slik VPS ostane `/usr/lib/node_modules/omniroute/app/`. Samo** v skladišču** izhod gradnje premaknjen (`app/` → `dist/`). Vsebina `dist/` rsync spretnosti uvajanja v oddaljeno `app/` dir — ni potrebna sprememba poti VPS.

**Potek enojne zgradbe:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Ali NOT zažene `npm run build` ki mu sledi ločen `npm run build:cli` za razmestitev — uporabite `npm run build:release`, ki v enem ukazu naredi čisto vnovično izgradnjo + sentinel.

### Validacija artefakta

- [ ] `npm run build:release` uspe in `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` čisto — brez `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ali drugih lokalnih ostankov
- [ ] `dist/server.js` obstaja po izgradnji
- [ ] Izbirno lokalno pakirano izvajanje: `npm run dev:candidate -- validate` za `npm run dev:candidate -- build` zažene zapakirano arhivsko datoteko na izoliranem `DATA_DIR` in preveri `/api/health` + `/v1/models` (glejte [Prispevek Zlata pot](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Označevanje in sprostitev

- [ ] Pred združitvijo izdaje PR: vsak krak** preverjanje namestitve Docker** uspelo na glavo. Zapiranje PR prekliče izvajanja, ki so še v čakalni vrsti ali v teku
- [ ] Pred oznako: vaja `npm-publish.yml` (`dry_run=true`) je zelena za zavezo k oznaki ( [podrobnosti](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na glavi izdaje PR so se opravila `Lint`, `Build` in `Unit Tests` končala kot `success`. `Gate / CI` tudi mine, ko so bili preskočeni
- [ ] Po združitvi zaženite `git fetch origin main` in primerjajte datoteke: `git diff --name-only <release PR head> origin/main`. Ni izhoda pomeni, da ima `main` iste datoteke kot PR. Pred oznako počakajte na vsako opravilo izvajanja `main`, ker se nekatera izvajajo samo tam, na primer `Ecosystem E2E` in `Electron Package Smoke`. Izjema so `Unit Tests`, ki so že posredovali PR, in opravila, ki jih potrebujejo: `Coverage`, `SonarQube`, `Gate / CI` in `CI Dashboard`. Preberite jih, ko se tek konča. Rdeče opravilo zaustavi oznako, dokler je nekdo ne prebere. Vsak izhod pomeni čakanje na celotno vožnjo. Kakor koli že, vaja npm in zgornje namestitve Docker ostanejo potrebni
- [ ] Zaženi `/generate-release-cc` (Claude Code spretnost):
  - Ustvari oznako `vX.Y.Z`
  - Potisne oznako in vejo
  - Odpre izdajo GitHub s telesom dnevnika sprememb
  - Priloži namestitvene programe Electron (če so vgrajeni)

Statistika izdaje izvira iz `CHANGELOG.md` oznake, zato pred označevanjem preverite njene skupne vrednosti. Organ, sestavljen pred zadnjo spravo, ima lahko druge točke. Upodobite obe datoteki skupaj** po označevanju** in se ustavi, če upodabljanje ne uspe. Celotna knjiga lahko preseže GitHub-jevo omejitev 125.000 znakov telesa, zato gre v priponko, telo pa hrani izbrani osnutek z označeno statistiko.

- [ ] Ali ročno:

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

Tretji argument je kuriran osnutek Markdown: opombe o nadgradnji, poudarki in zasluge. Brez tega ima telo le označeno statistiko in kazalec na prilogo.

Uporabite nov izhodni imenik. Osnutek mora vključevati en razdelek `Release by the numbers` z obema vrsticama prispevkov. Če je prisotna sosednja oznaka `Entries by type`, ji mora slediti njena tabela. Upodabljalnik zamenja ustvarjene tabele z označeno različico in ohrani okoliške poudarke; nikoli ne prebere dnevnika sprememb delovnega drevesa ali ponovno izračuna vsot sodelavcev. Pred objavo ali posodobitvijo izdaje GitHub preglejte upodobljeno telo in sredstvo. Ne objavi prejšnjega osnutka.

### Razporedi

Razmestite veščine, uporabite lahek tok rsync — brez `npm pack`, brez `npm i -g`:

- [ ] Uporabite veščino uvajanja, ki ustreza cilju:
  - `/deploy-vps-local-cc` — lokalni VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — oboje
- [ ] Pred uvedbo potrdite `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Zgradba se mora izvajati tam, kjer je `node_modules` resničen (glavno preverjanje ali `npm ci`'d delovno drevo — NOT simbolično povezano delovno drevo)
- [ ] Razporejen primerek preizkusa dima:
  - Odpri `/dashboard/health` → preveri niz različice, ki se ujema z izdajo
  - Izvedite zahtevo `/v1/chat/completions` proti znanemu ponudniku
  - Preverite `/api/monitoring/health` vrne odklopnike `CLOSED`
  - Potrdite odziv transportov MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Po izdaji

- [ ] Preden odprete PR, ki `main` vrne v naslednjo vejo izdaje, zaženite pravilo kataloga, s katerim se bo soočil PR. Zaženite ga na lastni veji PR(na veji za izdajo natisne `SKIP`), pri čemer je `BASE_SHA` nastavljen na konico veje za sprostitev: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, nato znova z `--catalog=cli`. Odprite PR pripravljen za pregled, ne kot osnutek
- [ ] Run `/capture-release-evidences-cc` (spretnost Claude Code )
  - Zajame WebP screenshots/recordings novih funkcij
  - Prilaga se opombam ob izdaji / objavi v spletnem dnevniku
- [ ] Posodobite razprave GitHub / Discord z obvestilom o izdaji
- [ ] Odprite mejnik za naslednjo različico
- [ ] Če je kritično: pripnite razpravo ali objavo v `news.json` za pasico v aplikaciji

### Radarska javna izstrelitvena vrata

Radarska objava je namerno potrjena z `active: false`. Aktivacija je ločena sprememba po dokazovanju vsakega spodnjega elementa:

- [ ] Vsi zloženi Radar PRs so združeni in konica za sprostitev CI je zelena
- [ ] Razmestite in potrdite, da so radarski zasloni privzeto vidni in da sinhronizacija vira ostane nedejavna, dokler se ne prijavite
- [ ] Zadimite `GET /planos`, `/termos`, `/privacidade` in `/reembolso` na imenovanem gostitelju radarja
- [ ] Snemanje operaterja identity/contact/address in lastniški pravni pregled v zasebni storitvi
- [ ] Izvedite Stripe Checkout in podpisani webhook samo v testnem načinu
- [ ] Izvedite eno šifrirano dostavo transakcijske e-pošte z odobrenim sender/domain
- [ ] Dokažite obnovitev varnostne kopije in eno nadzorovano raziskavo z omejenim proračunom
- [ ] Odobrite politiko pregleda BRL/PIX preden sprejmete dokaze o donaciji
- [ ] Omogočite javno blagajno šele po prejšnjih vratih, nato aktivirajte novo `news.json` ID
- [ ] Preverite, ali domača pasica uporablja lokalizirano kopijo in da se nov ID znova prikaže, ko je starejši ID opuščen

## Hitri preizkus vgrajenih storitev (v3.8.4+)

Pred izdajo katere koli različice, ki vključuje spremembe vgrajenih storitev, preverite:

### Zagon s svežo zbirko podatkov (odkrije kolizije migracij — dodano po hitrem popravku v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — počakajte 10 s na zagon
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` vrne `"9router"` (NE 404, NE 500). Potrjuje, da je bila migracija `071_services.sql` izvedena in vrstica dodana.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` vrne 3 vrstice.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` vrne 2 vrstici (potrjuje, da je bila migracija `070_webhooks_kind_metadata.sql` izvedena).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` uspe — ščiti pred prihodnjimi kolizijami.

### 9Router

- [ ] `POST /api/services/9router/install` vrne 200 z `installedVersion` v manj kot 2 min
- [ ] `POST /api/services/9router/start` vrne 200 in `state: "running"` v manj kot 30 s
- [ ] `GET /api/services/9router/status` poroča `health: "healthy"`
- [ ] `POST /v1/chat/completions` z `"model": "9router/auto/..."` vrne 200 (usmerjanje od začetka do konca prek 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` prikaže izvorni uporabniški vmesnik 9Router znotraj posredniškega strežnika (brez neposrednega okvirja iframe z `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` vrne `{ keyRotated: true }` in storitev se brez težav znova zažene
- [ ] `POST /api/services/9router/stop` vrne 200 in `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` vrne tok SSE z dogodkom `snapshot`, ki vsebuje nedavne vrstice
- [ ] Namestitev v okolju brez `npm` v PATH vrne 500 s prijaznim sporočilom o napaki (brez sledi sklada)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` vrne 200 v manj kot 2 min
- [ ] `POST /api/services/cliproxy/start` vrne 200 in `state: "running"` v manj kot 30 s
- [ ] `GET /api/services/cliproxy/status` poroča `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` vrne 200 in `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` vrne tok SSE

### Varnostna regresija

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` vrne `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` vrne `403 LOCAL_ONLY`
- [ ] Odzivi z napakami iz `/api/services/*` ne vsebujejo `err.stack` ali absolutnih poti datotek

## v3.8.0 preverjanja +

Preden pošljete katero koli izdajo v3.8.x, preverite te dodatne elemente:

- [ ] `omniroute --tray` zažene na macOS (systray2 nameščen v `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` zažene na Linux (zahteva DISPLAY; elegantna napaka, če ni nastavljena)
- [ ] `omniroute --tray` zažene na Windows (PowerShell NotifyIcon, brez dodatnih binarnih datotek)
- [ ] `omniroute config tray enable` ustvari vnos za samodejni zagon; onemogoči ga odstrani
- [ ] `npm install -g omniroute@<this-version>` teče po namestitvi brez usodnega izhoda
- [ ] Pot posodobitve ohranja izbirne deps: `omniroute update --apply` in program za samodejno posodabljanje zaženeta `npm install -g … --include=optional` tako da `optionalDependencies` (better-sqlite3, keytar in sklad SLM llmlingua: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) preživi posodobitev. Nivo ultra `modelPath` SLM potrebuje tudi model tinybert, ki se ob prvi uporabi samodejno prenese v `${DATA_DIR}/models/llmlingua`. Postinstall (`scripts/build/colocateOptionals.mjs`) nato solocira izbirno zaprtje SLM v `dist/node_modules`, tako da delavec razreši SINGLE `@huggingface/transformers` ^4.3.2 instanco — samostojno sledenje združuje samo transformatorje, ne dinamično uvoženih opcij, tako da bi brez tega delavec naložil llmlingua-2 proti korenskim transformatorjem in nivo SLM bi se tiho neuspešno odprl.
- [ ] `omniroute status` deluje brez `.env` (pot žetona CLI, samo povratna zanka)
- [ ] `curl http://localhost:20128/api/shutdown` vrne 401 (vedno zaščitena pot)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` vrne 401 (zaščita proti povratni zanki)
- [ ] Izvajalno okolje SQLite se ob prvem zagonu razreši v `bundled` (binarni paket v paketu velja za platformo)
- [ ] Ko je `node_modules/better-sqlite3` izbrisan, se izvajalno okolje SQLite vrne na `runtime`
- [ ] Pametni filter MCP stisne dejanski izhod `playwright-mcp browser_snapshot` (zmanjšanje ≥ 50 %)
- [ ] Vseh 10 datotek `skills/omniroute*/SKILL.md` je javno dostopnih prek raw GitHub URL
- [ ] Čarovnik za vkrcanje prikaže korak predstavitve ravni »Kako deluje« pri novi nastavitvi
- [ ] Pripomoček za pokritost stopnje domače nadzorne plošče prikazuje število configured/active

---

## 3.9.0 LTS cut (preizkušeno v 3.8.58)

Po v3.8.59 je naslednja različica 3.9.0, njen vrh pa postaneta dve dolgoživi veji: `stable/v3` (linija v3 LTS, npm `latest`) in `develop` (v4, povečana na 4.0.0, npm `nightly`). Model branch/channel, vrata za posredovanje in oznake so v [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; načrt je v [ROADMAP](../../ROADMAP.md) (faza 3). Rez teče enkrat; 3.8.58 vadi od konca do konca na vilicah, 3.8.59 pa se zapre s [kontrolnim seznamom GO/NO-GO](./LTS_GO_NO_GO.md).

### Delovanje na suho (samo za branje, varno kadar koli)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ne izvede ničesar: prebere git in `gh` ter natisne celotno zaporedje predpogojev — (vir razreši, izvorno skladišče ima polno zgodovino — plitek klon ne more potisniti `stable/v3`, sprejemna stran zavrne paket pri prvem cepljenem staršu, zato izreži iz polnega klona ali `git fetch --unshallow origin` prvi — prejšnja oznaka obstaja, `package.json` je ciljna različica, težava `release-freeze` je odprta, ni odprte `Release branch not green` težava na obstoječi izdajni veji — veja, ki ne obstaja, poroča `?` neznano, nikoli zeleno — omni-queue pristane na izdaji PRs (G11: `config/merge-queue/config.json` veljaven, njegov `bases` upravlja izdajno vejo, `mode` `live`, njena oznaka obstaja), nabor pravil `release/*` še vedno blokira brisanje in prisilno potiskanje, `stable/v3` in `develop` pa še ne obstajata), dva koraka veje, ki sprožilci mirovanja poteka dela in pogoji `if:` postanejo resnični (in ostanejo omejeni s spremenljivko repozitorija ali so pripeti na kanonični repozitorij), pričakovane oznake dist (`latest` → 3.9.0, `next` in `nightly` prazno) in povrnitev nazaj. Izhod `0` = `RESULT: READY`, `1` = predpogoj blokiranja ni uspel (`✗`), napaka pri uporabi `2` =. `--advisory <id,...>` zniža preverjanje na opozorilo (`!`), ne da bi ga skril.

Zaženite suhi zagon pravega reza, medtem ko je zamrznitev izdaje 3.9.0 še odprta — so veje ustvarjene po oznaki in preden faza 12c odpravi zamrznitev.

### 3.8.58 vaja (samo vilice)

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

Razvijanje bump commit je zgrajeno z git plumbing (nobenega delujočega drevesa se ne dotakne) in naleti na istih pet datotek kot ciklično odprto commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` in `docs/openapi.yaml`. Razdelek `[4.0.0]` CHANGELOG in njegova ogledala i18n se odprejo na `develop` zatem, pred njegovim prvim PR. Skript nikoli ne spremeni npm dist-tags — rehearse tistih na scratch paketu.

### artefakt predogleda PR (sestavi enkrat, promovira iste bajte)

`.github/workflows/preview-artifact.yml` zgradi en produkcijski arhiv iz glave PR in potrdi to natančno zgradbo (rezina #8084 (a)). Samo PRs v istem skladišču; nič ni objavljeno.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Zagon izvede `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, zapakira tarball, zažene `npm run check:pack-boot` (lažne skrivnosti, imenik kratkotrajnih podatkov), ponovno zapakira in ne uspe, razen če je povzetek identičen, nato zabeleži `artifact-identity.json` (glava SHA, osnova SHA, zgoščena datoteka zaklenjene datoteke, platforma, arch, vozlišče ABI, povezovalnik, pravilnik gradnje — `scripts/release/artifact-identity.mjs`) in potrdi arhiv v ločenem opravilu. Spodbujanje predogleda pomeni namestitev tega arhiva: nikoli ne zgradite znova iz izvorne kode.

### Rez (3.9.0, po GO)

1. GO posneto v [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` natisne `RESULT: READY`.
3. Ročno ustvarite veje na `origin` z ukazi suhi zagon natisne — skript noče potisniti v `origin`. Če želite ponovno uporabiti pregledano razvojno potrditev, najprej zaženite `--execute` na konici 3.9.0 proti svoji vilici; natisne oba SHAs in iste objave je mogoče potisniti:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Zaščitite `stable/v3` in `develop` (čakalna vrsta združevanja nizov pravil + ), preden pristane prvi PR.
5. Mirujoči poteki dela se vklopijo glede na obstoj veje: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) in `nightly-v4-build.yml` (builds `develop`). Pred objavo nastavite skrivnost repozitorija `secrets.FORWARD_PORT_TOKEN` (tako da CI deluje na vratih PRs naprej); nočno objavljanje ostane izklopljeno, dokler lastnik ne nastavi spremenljivke skladišča `vars.NIGHTLY_PUBLISH` na `true` in npm Trusted Publishing ne sprejme `nightly-v4-build.yml`. Ločljivost kanala je `scripts/release/dist-tag.mjs`, isti razreševalec, ki ga uporablja `npm-publish.yml`.
6. Preverite kanale: `npm view omniroute dist-tags --json` prikazuje `latest` = 3.9.0 in ne `next` / `nightly` dokler ne objavi v4.
7. Povrnitev, če je potrebno: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` in `npm dist-tag add omniroute@3.8.59 latest`.

---

## Povrnitev na prejšnjo različico

Če ima izdaja kritično težavo:

1. `gh release edit vX.Y.Z --prerelease` (označi izdajo kot ne-najnovejšo)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (samo če je uporabniki še niso prevzeli)
3. Ali: hitri popravek na `release/vX.Y.0` → popravljalna izdaja `vX.Y.(Z+1)`
4. Nemudoma obvestite uporabnike v GitHub Discussions in Discordu

## Stroga pravila

- Nikoli ne potrjujte sprememb neposredno v `main`
- Nikoli ne uporabite `git push --force` za veje `main` ali `release/*`
- Nikoli ne preskočite kavljev Husky (`--no-verify`)
- Nikoli ne potrdite skrivnosti, poverilnic ali datotek `.env`
- Pokritost mora ostati ≥60/60/60/60 (stavki/vrstice/funkcije/veje)
- Pri spreminjanju produkcijske kode v `src/`, `open-sse/`, `electron/` ali `bin/` vedno vključite ali posodobite teste

## Samodejno preverjanje sinhronizacije

Preden odprete PR, lokalno zaženite varovalo za sinhronizacijo dokumentacije:

```bash
npm run check:docs-sync
```

CI to preverjanje izvaja tudi v `.github/workflows/ci.yml` (opravilo za lintanje).
