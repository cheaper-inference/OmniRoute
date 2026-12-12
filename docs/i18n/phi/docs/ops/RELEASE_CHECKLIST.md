# Release Checklist (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Pinadaling daloy ng release na gumagamit ng mga kasanayan ng Claude Code para sa automation.
>
> **Panatilihing green ang pila/sanga sa pagitan ng mga release:** tingnan ang [RELEASE_GREEN.md](./RELEASE_GREEN.md)
> (pamilya ng `/green-prs` + `npm run check:release-green` + `/babysit` + gabi-gabi).
> Ang pana-panahong pagpapatakbo nito — at lalo na **bago ang checklist na ito** — ay nakatutulong para magsimula nang green ang release PR.

## TL;DR

```bash
# 1. I-bump ang bersyon + buuin ang CHANGELOG (skill)
/version-bump-cc patch    # o minor/major

# 2. Patakbuhin nang lokal ang quality gate
npm run check              # lint + mga test
npm run test:coverage      # buong coverage gate (60/60/60/60)

# 3. I-build at i-smoke test
npm run build
npm run test:e2e           # opsyonal ngunit inirerekomenda

# 4. Buuin ang release (skill)
/generate-release-cc

# 5. I-deploy (skill)
/deploy-vps-both-cc        # o akamai-cc / local-cc

# 6. Kunin ang mga ebidensya ng release (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (default mula v3.8.51) — naka-stage kapag hiniling, direct bilang fallback

Ang `npm-publish.yml` ay nagpa-publish sa pamamagitan ng **npm Trusted Publishing (OIDC)** bilang default:
ang `stage-npm` job (github-hosted) ay nagpapalitan ng GitHub id-token para sa isang panandaliang npm
credential para sa run na iyon — walang pangmatagalang npm token sa mga repository secret, walang prompt para sa 2FA, at may kalakip na provenance.
Ito ang bypass sa mga sanction ng npm ngayong inaalis na ang mga token na lumalampas sa 2FA;
ibinabalik nito ang ganap na awtomatikong daloy na mayroon ang proyekto hanggang v3.8.48 habang pinananatili
ang garantiya ng WS1.3 (hindi makakapag-publish nang mag-isa ang isang nakuhang token — walang token).

**Isahang setup (may-ari):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). Hangga't wala pa ito, mabibigo ang awtomatikong hakbang sa `ENEEDAUTH`:
i-dispatch muli gamit ang `publish_mode=staged` (sa ibaba) o `direct`.

I-dispatch ang `npm-publish.yml` sa candidate ref gamit ang `dry_run=true` upang ma-validate ang tarball nito at install matrix nang hindi nagpa-publish. Itinatala ng run summary ang SHA-256.

### Staged publishing (kapag hiniling — `publish_mode=staged`)

Hindi na direktang nagpa-publish ang npm-publish workflow: bina-boot nito ang naka-pack na tarball
(`check:pack-boot`) at pagkatapos ay pinapatakbo ang `npm stage publish` — ang eksaktong bytes ay inilalagay sa
registry, **hindi mai-install** hangga't hindi inaaprubahan ng may-ari. Inilipat ang human 2FA gate
sa PAGKATAPOS ng proof, hindi bago nito.

**Daloy ng may-ari pagkatapos maging green ng workflow:**

1. `npm stage list omniroute` — hanapin ang stage id (nakalimbag din sa workflow summary).
2. I-verify ang naka-stage na bytes (inirerekomenda): `npm stage download <id>`, pagkatapos ay i-install ang
   na-download na tarball sa isang temp prefix at i-boot ito (`npm run check:pack-boot` ang nag-a-automate ng
   parehong pack→install→boot verdict sa CI).
3. `npm stage approve <id>` — ang 2FA prompt AY ang publish. Itinatapon ng `npm stage reject <id>` ang stage.
4. Net pagkatapos ng publish: ini-install ng post-publish verifier (WS1.4 ng v3.8.49 plan) ang
   na-publish na bersyon mula sa public registry sa isang malinis na container at bina-boot ito.

**Emergency fallback:** `workflow_dispatch` na may `publish_mode=direct` ang nagbabalik sa
legacy immediate `npm publish` (gamitin lamang kung hindi gumagana nang maayos ang staging; itala kung bakit).

**Isahang hardening (may-ari, npmjs.com):** i-configure ang Trusted Publisher para sa
`omniroute` sa stage-only mode upang hindi direktang makapag-`npm publish` mula saanman ang isang nakuhang pangmatagalang token — CI ay maaari lamang mag-stage; ang 2FA release lamang ng may-ari ang nagpapalabas nito.

**Playbook para sa sirang artifact (hindi nagbabago):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"`
bilang default na unang hakbang (ilang minuto, naibabalik); `npm unpublish` lamang sa loob ng 72h/no-dependents
window at hindi kailanman bilang unang galaw. Docker: huwag kailanman baguhin ang isang version tag — ang rollback ay
ang pagtuturo muli ng `latest` sa huling gumaganang digest.

**Docker Hub `latest` (kinakailangan sa bawat stable SemVer publish):** dapat i-tag ng
`docker-publish` workflow ang **parehong** `X.Y.Z` at, kapag sumang-ayon ang
`should-promote-latest.sh` na ito ang pinakamataas na stable SemVer, ang `:latest`
gamit ang **parehong digest**. Pagkatapos ng job: ang `latest` digest sa Hub ay katumbas ng bagong
SemVer digest at gumalaw ang `last_updated`. Huwag iwan ang `:latest` sa mas lumang
build habang ang release notes ay nagsasalita tungkol sa mga pag-aayos na nasa git lamang.
Gumagamit ang Compose quickstarts ng `:latest`; dapat patuloy na mag-pin ang GitOps sa `X.Y.Z`.
Tingnan ang [Mga Docker release channel](../guides/DOCKER_GUIDE.md#release-channels) at #10317.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Hindi maaaring
ilipat ng Docker Hub ang isang repository sa pagitan ng mga namespace, kaya pinananatili ng
`diegosouzapw/omniroute` ang pull history nito at bawat release, at kinokopya ng
`mirror-org-dockerhub` job ng `docker-publish` ang bawat inilabas na bersyon (at ang `:latest` kapag na-promote) mula sa
`ghcr.io/cheaper-inference/omniroute` papunta sa organization repository. Kailangan nito ang
`DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets; kung wala ang mga ito, mananatiling green ang job na may babalang
"Docker Hub org mirror skipped" at normal na magpa-publish ang ibang registry. Para mag-publish ng inilabas na bersyon doon sa kalaunan, patakbuhin ang **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** gamit ang `version=X.Y.Z` (at `promote_latest` para sa pinakamataas na stable na bersyon):
kinokopya nito ang mga kasalukuyang image, walang rebuild. Manu-manong itinatakda ang Docker Hub overview ng repository na iyon:
tinatanggihan ng API na nag-e-edit nito ang Organization Access Tokens.

Kinokopya rin ng parehong workflow ang bawat release sa legacy GHCR package
`ghcr.io/diegosouzapw/omniroute` hanggang 2027-06-30, kaya patuloy na mag-a-update ang mga install na naka-pin pa rito;
may description ang index nito na "moved to `ghcr.io/cheaper-inference/omniroute`". Kailangan nito ang
`GHCR_LEGACY_TOKEN` secret (isang classic personal access token ng `diegosouzapw` na may
`write:packages`); kung wala ito, lalaktawan ng job ang gawain na may babalang "Legacy GHCR mirror skipped".

## Mabilisang Daan para sa Hotfix (label na `hotfix`)

Nilalaktawan ng PR na may label na `hotfix` ang mabigat na CI matrix (9-shard E2E, coverage ratchet,
quality-gate, quality-extended) at pinananatili ang mabilis at mapagkakatiwalaang mga gate: build,
mga unit shard, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
at tarball boot-smoke (`check:pack-boot`). Target: pumasa sa loob ng ≤15min sa halip na ~33min.

**Patakaran sa pagpasok — kinakailangan ang lahat ng apat (batay sa mga emergency lane ng Chromium/VS Code/Node):**

1. **Kalubhaan**: sira ang production — nagka-crash sa pag-boot ang isang nailathalang artifact / isang
   pag-aayos sa seguridad / apektado ang bawat user ng release. Ang "Mahalaga" ay hindi nangangahulugang "sira".
2. **Awtoridad**: tanging ang may-ari ng repository ang maaaring maglapat ng label na `hotfix`. Ang label MISMO
   ang pag-apruba — hindi kailanman self-service sa isang campaign PR.
3. **Ebidensya**: nagli-link ang body ng PR sa nakaraang ganap na pumasa na heavy run (ang suite na
   muling ibe-verify sana ng mga nilaktawang job), kasama ang sariling test ng pag-aayos na unang bumagsak at pagkatapos ay pumasa.
4. **Saklaw**: cherry-pick lamang — ang pinakamaliit na pag-aayos, walang refactor, walang kasabay na ibang pagbabago.

Muling bina-validate ng susunod na full run sa release branch ang nilaktawang coverage/ratchet surface
(continuous release-green) — PAGHIHINTAY lamang ang nilalaktawan ng lane, hindi validation.
Awtomatikong nilalaktawan ng mga tests-only diff (lahat ng file ay nasa ilalim ng `tests/`, walang nasa ilalim ng `tests/e2e/`) ang E2E
matrix, nang walang anumang label.

## Detalyadong Checklist

### Bago ang Pag-release

- [ ] Na-merge na ang lahat ng PR na nakalaan para sa release na ito sa `release/vX.Y.0`
- [ ] Sarado na o nailipat na sa susunod na milestone ang lahat ng bukas na item sa Linear/issue para sa bersyong ito
- [ ] Green ang CI sa branch na `release/vX.Y.0`
- [ ] Walang marker na `TODO(release)` sa code: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Napapanahon ang Docker base image (kasalukuyang `node:24.15.0-trixie-slim`)

### Bersyon at Changelog

- [ ] Patakbuhin ang `/version-bump-cc <patch|minor|major>` (kasanayan sa Claude Code)
  - Ina-update ang `package.json`, `electron/package.json`
  - Muling binubuo ang `CHANGELOG.md` mula sa mga git commit mula sa huling tag
  - Ina-update ang mga badge sa README.md
- [ ] Manu-manong suriin ang CHANGELOG.md at ayusin ang mga mensahe ng commit kung kinakailangan
- [ ] Tiyaking ang pinakabagong seksyon ng semver sa `CHANGELOG.md` ay katumbas ng bersyon sa `package.json`
- [ ] Panatilihing unang seksyon ng changelog ang `## [Unreleased]` para sa mga paparating na gawain
- [ ] I-update ang `docs/openapi.yaml` → dapat katumbas ng bersyon sa `package.json` ang `info.version`

### Kalidad ng Code

- [ ] `npm run lint` — 0 error (umiiral na ang mga babala)
- [ ] `npm run typecheck:core` — walang error
- [ ] `npm run typecheck:noimplicit:core` — walang error (mahigpit)
- [ ] `npm run check:cycles:ratchet` — nasa loob ng nakapirming ceiling ng `metrics.cycles` (ang payak na `check:cycles` ay lumalabas na may 1 sa anumang cycle, #15281)
- [ ] `npm run check:any-budget:t11` — nasa loob ng budget
- [ ] `npm run check:route-validation:t06` — walang error
- [ ] `npm run check:node-runtime` — natutugunan ang sinusuportahang minimum na runtime (`>=22.22.2 <23`, `>=24.0.0 <27`, ayon sa `SUPPORTED_NODE_RANGE` sa `src/shared/utils/nodeRuntimeSupport.ts`; nakaayon sa `engines` ng `package.json`)

### Pagsubok

- [ ] `npm run test:unit` — pumasa
- [ ] `npm run test:vitest` — pumasa (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — natugunan ang gate na 60/60/60/60 (mga pahayag/linya/function/sanga)
- [ ] `npm run test:integration` — pumasa (kung may mga pagbabagong tumatama sa DB / handlers)
- [ ] `npm run test:combo:matrix` — pumasa (matrix ng estratehiya ng combo: deterministikong pinatutunayan ang mga desisyon sa pagpili ng lahat ng 22 pampublikong routing strategy; patakbuhin kapag may binabago sa combo routing, paglutas ng strategy, o fallback logic)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **opsyonal/manwal** (smoke test na gumagamit ng aktuwal na upstream at may gate; kumukuha ng read-only DB snapshot mula sa VPS `root@192.168.0.15`; kumokonekta sa mga aktuwal na provider, kumokonsumo ng credits; hindi kailanman tumatakbo sa CI; maayos na lumalaktaw kapag walang gate)
- [ ] `npm run test:combo:live:vps` — **opsyonal/manwal** (Phase-3 VPS live smoke: 7 HTTP scenario laban sa aktuwal na `.15` server gamit ang plain Node ESM; nangangailangan ng `ssh root@192.168.0.15`; lumilikha/nagtatanggal lamang ng mga combo na `__live_test__*`; kumokonekta sa mga aktuwal na provider; hindi kailanman tumatakbo sa CI)
- [ ] `npm run test:e2e` — pumasa (mga pagbabago sa UI)
- [ ] `npm run test:protocols:e2e` — pumasa (mga pagbabago sa MCP/A2A)
- [ ] `npm run test:ecosystem` — pumasa

### Mga Hook (Na-validate ang Husky)

Nasa `.husky/` ang mga Husky hook at awtomatikong tumatakbo sa mga operasyon ng git.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** mabilis at deterministikong mga gate — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (na-activate noong 2026-06-13). Sadyang hindi kasama ang `test:unit` (mabagal; saklaw ng CI `test-unit` job).
  - Manu-manong patakbuhin ang `npm run test:unit` bago mag-push ng mga branch ng release.

Kung mabigo ang isang hook: ayusin ang pinagmulan ng problema, huwag itong laktawan gamit ang `--no-verify`.

### Conventional Commits

Dapat sundin ng lahat ng commit na nakalaan para sa release ang format na `type(scope): subject`.

**Mga wastong type:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Mga wastong scope:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Mga breaking change: magdagdag ng footer na `BREAKING CHANGE:` o ng `!` pagkatapos ng scope (halimbawa, `feat(api)!: drop /v0`).

### Dokumentasyon

- [ ] Pumapasa ang `npm run check:docs-sync` (awtomatikong pinapatakbo ng pre-commit)
- [ ] Pumapasa ang `npm run check:docs-all`. Ang advisory na `check:deprecated-versions` nito ay nagfa-flag ng mga bersyong tahasang iniuugnay sa OmniRoute (3.6.x at mas luma) at hindi isinasaalang-alang ang mga petsa.
- [ ] Lumalabas na 0 ang `npm run check:env-doc-sync` — buo ang kontrata ng env sa pagitan ng code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md`
- [ ] Lumalabas na 0 ang `npm run check:doc-links` — walang sirang internal markdown reference pagkatapos ng restructuring
- [ ] Nasuri ang `docs/architecture/ARCHITECTURE.md` para sa paglihis sa storage/runtime
- [ ] Nasuri ang `docs/guides/TROUBLESHOOTING.md` para sa paglihis sa env var at mga operasyonal na detalye
- [ ] Kung binago ang `.env.example`: na-update ang `docs/reference/ENVIRONMENT.md`
- [ ] Kung may bagong feature na may UI: binabanggit ito ng `docs/guides/USER_GUIDE.md`
- [ ] Kung may bagong feature na may API: na-update ang `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml`
- [ ] Kung ang bagong feature ay isang module: may nakalaang `docs/<MODULE>.md`
- [ ] Kung may breaking change: may tala para sa migration sa `docs/guides/TROUBLESHOOTING.md`

### i18n

- [ ] Lumalabas na 0 ang `npm run i18n:check` — naka-sync ang estado ng pagsasalin (`.i18n-state.json`) sa mga source document (walang source na may drift sa strict mode; katanggap-tanggap ang advisory ng warn-mode para sa mga huling minutong pag-edit ng dokumento, ngunit dapat 0 ito bago mag-tag)
- [ ] Lumalabas na 0 ang `npm run i18n:check-ui-coverage` — nasa o higit sa 80% coverage floor ang bawat UI locale
- [ ] Nag-uulat ang `npm run i18n:sync-ui:dry` ng 0 nawawalang key sa lahat ng 66 target locale (bawat locale maliban sa source na `en`)
- [ ] Kung binago ang mga source English doc, patakbuhin ang `npm run i18n:run` (nangangailangan ng `OMNIROUTE_TRANSLATION_API_KEY` sa `.env`) bago mag-tag
- [ ] Maaaring ipagpaliban sa susunod na release ang mga ambag sa pagsasalin kung maliit lamang (subaybayan sa CHANGELOG)

### Mga Database Migration

- [ ] Kung may mga bagong file sa `src/lib/db/migrations/`:
  - [ ] Idempotent ang bawat migration (`CREATE TABLE IF NOT EXISTS`, atbp.)
  - [ ] Nakabalot ang mga migration sa mga transaction
  - [ ] Tama ang pagkakanumero (walang nawawalang numero sa sequence)
- [ ] Subukan sa bagong install: i-delete ang `~/.omniroute/omniroute.db` at patakbuhin ang `npm run dev`
- [ ] Subukan sa kasalukuyang install: gumawa ng backup ng DB, patakbuhin ang migration, at i-verify ang schema
- [ ] Pangasiwaan nang tama ang mga WAL file (`-wal`, `-shm`) kung nire-rewrite ng migration ang mga table

### Catalog ng Provider (Bine-validate gamit ang Zod)

- [ ] Valid ang Zod schema ng `src/shared/constants/providers.ts` sa oras ng pag-load
  - [ ] May mga kinakailangang field ang lahat ng provider (`id`, `label`, `kind`, atbp.)
  - [ ] May ibinigay na `freeNote` para sa mga bagong libreng provider
  - [ ] May nakarehistrong `oauthConfig` sa `src/lib/oauth/constants/oauth.ts` ang mga OAuth provider
- [ ] Kung may idinagdag na bagong provider: may katumbas na executor sa `open-sse/executors/`
- [ ] Kung hindi OpenAI ang format: may translator sa `open-sse/translator/`
- [ ] Nakarehistro ang mga model sa `open-sse/config/providerRegistry.ts`
- [ ] May mga unit test sa `tests/unit/` na sumasaklaw sa classification at routing ng provider

### Desktop (Electron)

Kung may binago sa `electron/`:

- [ ] Matagumpay na pumapasa ang `npm run electron:smoke:packaged`
- [ ] Nasubukan ang build para sa kahit isa sa `:win`, `:mac`, `:linux`
- [ ] Hindi expired ang mga code signing cert (kung nagsa-sign)
- [ ] Tugma ang bersyon ng `electron/package.json` sa root na `package.json`
- [ ] Na-update ang pointer ng auto-update channel kung magre-release sa `stable`

### Layout ng Build

Gumagamit ang repository ng tatlong magkakaibang output directory — huwag kailanman pagpalitin ang mga ito:

| Directory | Layunin                                                        | Sinusubaybayan?    |
| --------- | -------------------------------------------------------------- | ------------------ |
| `src/`    | Source ng application (TypeScript / TSX)                       | Oo                 |
| `.build/` | Mga intermediate ng build — output ng `next build` (`distDir`) | Hindi (gitignored) |
| `dist/`   | Naihahatid na npm bundle — binubuo ng `assembleStandalone`     | Hindi (gitignored) |

> **Tala para sa operator:** nananatiling `/usr/lib/node_modules/omniroute/app/` ang directory ng remote VPS image.
> Ang **output ng build sa loob ng repository** lamang ang inilipat (`app/` → `dist/`). I-rsync ng mga deploy skill
> ang mga nilalaman ng `dist/` papunta sa remote na `app/` dir — walang kinakailangang pagbabago sa VPS path.

**Daloy ng single-build:**

```
npm run build:release
  └─ rm -rf .build dist          (paglilinis)
  └─ next build → .build/next/   (mga intermediate)
  └─ assembleStandalone          (kinokopya ang standalone + static + public + natives → dist/)
  └─ isinusulat ang dist/BUILD_SHA       (HEAD sentinel)
```

HUWAG patakbuhin ang `npm run build` na sinusundan ng hiwalay na `npm run build:cli` para sa deploy — gamitin ang `npm run build:release` na nagsasagawa ng malinis na rebuild + sentinel sa isang command.

### Pag-validate ng Artifact

- [ ] Matagumpay na tumatakbo ang `npm run build:release` at ang `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Malinis ang `npm run check:pack-artifact` — walang `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, o iba pang lokal na residue
- [ ] May `dist/server.js` pagkatapos ng build
- [ ] Opsyonal na lokal na smoke test ng packaged-runtime: ang `npm run dev:candidate -- validate` pagkatapos ng `npm run dev:candidate -- build` ay nagbo-boot ng naka-pack na tarball sa isang nakahiwalay na `DATA_DIR` at sinusuri ang `/api/health` + `/v1/models` (tingnan ang [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop))

### Pagta-tag at Pagre-release

- [ ] Patakbuhin ang `/generate-release-cc` (Claude Code skill):
  - Gumagawa ng tag na `vX.Y.Z`
  - Iini-push ang tag at branch
  - Nagbubukas ng GitHub Release na may changelog body
  - Nag-a-attach ng mga Electron installer (kung na-build)
- [ ] O gawin nang mano-mano:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Gumagamit ang mga deploy skill ng magaan na daloy ng rsync — walang `npm pack`, walang `npm i -g`:

- [ ] Gamitin ang deploy skill na tumutugma sa target:
  - `/deploy-vps-local-cc` — lokal na VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — pareho
- [ ] Bago mag-deploy, kumpirmahing ang `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Dapat tumakbo ang build kung saan tunay ang `node_modules` (main checkout o worktree na napa-`npm ci` — HINDI symlinked na worktree)
- [ ] Smoke test ng na-deploy na instance:
  - Buksan ang `/dashboard/health` → tingnan kung tugma ang version string sa release
  - Magpatakbo ng `/v1/chat/completions` request laban sa isang kilalang provider
  - I-verify na nagbabalik ang `/api/monitoring/health` ng mga circuit breaker na `CLOSED`
  - Kumpirmahing tumutugon ang mga MCP transport (`/mcp` HTTP, `/mcp-sse` SSE)

### Pagkatapos ng Release

- [ ] Patakbuhin ang `/capture-release-evidences-cc` (Claude Code skill)
  - Kumukuha ng mga WebP screenshot/recording ng mga bagong feature
  - Ina-attach sa release notes / blog post
- [ ] I-update ang GitHub Discussions / Discord gamit ang anunsyo ng release
- [ ] Magbukas ng milestone para sa susunod na bersyon
- [ ] Kung kritikal: i-pin ang discussion o mag-post sa `news.json` para sa in-app banner

### Gate ng Pampublikong Launch ng Radar

Sadyang naka-commit ang anunsyo ng Radar na may `active: false`. Hiwalay na pagbabago ang activation
matapos maitala ang ebidensya para sa bawat item sa ibaba:

- [ ] Na-merge ang lahat ng naka-stack na Radar PR at berde ang CI ng release-tip
- [ ] Mag-deploy at kumpirmahing nakikita bilang default ang mga screen ng Radar at nananatiling idle ang feed sync hanggang sa mag-opt in
- [ ] Isagawa ang smoke test ng `GET /planos`, `/termos`, `/privacidade`, at `/reembolso` sa pinangalanang Radar host
- [ ] Itala ang identidad/contact/address ng operator at ang legal review na inaprubahan ng owner sa pribadong service
- [ ] Isagawa ang Stripe Checkout at ang signed webhook sa test mode lamang
- [ ] Isagawa ang isang naka-encrypt na transactional-email delivery gamit ang inaprubahang sender/domain
- [ ] Patunayan ang pag-restore ng backup at isang pinangangasiwaang research run na may limitasyon sa budget
- [ ] Aprubahan ang BRL/PIX review policy bago tumanggap ng ebidensya ng donation
- [ ] Paganahin ang pampublikong Checkout lamang pagkatapos ng mga naunang gate, pagkatapos ay i-activate ang bagong `news.json` ID
- [ ] I-verify na gumagamit ang Home banner ng localized na copy at muling lumilitaw ang bagong ID matapos i-dismiss ang mas lumang ID

## Smoke test ng Embedded Services (v3.8.4+)

Bago maglabas ng anumang release na may kasamang mga pagbabago sa embedded services, tiyaking:

### Pag-boot gamit ang sariwang DB (nakakahuli ng mga banggaan sa migration — idinagdag pagkatapos ng v3.8.4 hotfix)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — maghintay nang 10 s para sa pag-boot
- [ ] Ang `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` ay nagbabalik ng `"9router"` (HINDI 404, HINDI 500). Kinukumpirmang nailapat ang migration na `071_services.sql` at na-seed ang row.
- [ ] Ang `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` ay nagbabalik ng 3 row.
- [ ] Ang `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` ay nagbabalik ng 2 row (pinatutunayang nailapat ang `070_webhooks_kind_metadata.sql`).
- [ ] Pumapasa ang `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` — panangga laban sa mga banggaan sa hinaharap.

### 9Router

- [ ] Ang `POST /api/services/9router/install` ay nagbabalik ng 200 na may `installedVersion` sa loob ng wala pang 2 min
- [ ] Ang `POST /api/services/9router/start` ay nagbabalik ng 200 at `state: "running"` sa loob ng wala pang 30 s
- [ ] Iniuulat ng `GET /api/services/9router/status` ang `health: "healthy"`
- [ ] Ang `POST /v1/chat/completions` na may `"model": "9router/auto/..."` ay nagbabalik ng 200 (end-to-end na pagruruta sa pamamagitan ng 9Router)
- [ ] Nire-render ng `GET /dashboard/providers/services/9router/embed/dashboard` ang native UI ng 9Router sa loob ng proxy (walang direktang `127.0.0.1:port` iframe)
- [ ] Ang `POST /api/services/9router/rotate-key` ay nagbabalik ng `{ keyRotated: true }` at maayos na nagre-restart ang serbisyo
- [ ] Ang `POST /api/services/9router/stop` ay nagbabalik ng 200 at `state: "stopped"`
- [ ] Ang `GET /api/services/9router/logs?tail=50` ay nagbabalik ng SSE stream na may `snapshot` event na naglalaman ng mga kamakailang linya
- [ ] Ang pag-install sa environment na walang `npm` sa PATH ay nagbabalik ng 500 na may madaling maunawaang mensahe ng error (hindi stack trace)

### CLIProxyAPI

- [ ] Ang `POST /api/services/cliproxy/install` ay nagbabalik ng 200 sa loob ng wala pang 2 min
- [ ] Ang `POST /api/services/cliproxy/start` ay nagbabalik ng 200 at `state: "running"` sa loob ng wala pang 30 s
- [ ] Iniuulat ng `GET /api/services/cliproxy/status` ang `health: "healthy"`
- [ ] Ang `POST /api/services/cliproxy/stop` ay nagbabalik ng 200 at `state: "stopped"`
- [ ] Ang `GET /api/services/cliproxy/logs?tail=50` ay nagbabalik ng SSE stream

### Regression sa seguridad

- [ ] Ang `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` ay nagbabalik ng `403 LOCAL_ONLY`
- [ ] Ang `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` ay nagbabalik ng `403 LOCAL_ONLY`
- [ ] Ang mga error response mula sa `/api/services/*` ay hindi naglalaman ng `err.stack` o mga absolute file path

## Mga pagsusuri para sa v3.8.0+

Bago maglabas ng anumang v3.8.x release, tiyakin din ang mga sumusunod:

- [ ] Nagbo-boot ang `omniroute --tray` sa macOS (naka-install ang systray2 sa `~/.omniroute/runtime/`)
- [ ] Nagbo-boot ang `omniroute --tray` sa Linux (nangangailangan ng DISPLAY; maayos na error kung hindi ito nakatakda)
- [ ] Nagbo-boot ang `omniroute --tray` sa Windows (PowerShell NotifyIcon, walang karagdagang binary)
- [ ] Gumagawa ang `omniroute config tray enable` ng autostart entry; inaalis ito ng disable
- [ ] Pinapatakbo ng `npm install -g omniroute@<this-version>` ang postinstall nang walang fatal exit
- [ ] Napananatili ng landas ng pag-update ang mga opsyonal na dependency: Pinapatakbo ng `omniroute update --apply` at ng auto-updater ang
      `npm install -g … --include=optional` upang manatili pagkatapos ng update ang `optionalDependencies` (better-sqlite3,
      keytar, tls-client, at ang llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`). Kailangan din ng ultra `modelPath` SLM tier ang
      tinybert model, na awtomatikong dina-download sa `${DATA_DIR}/models/llmlingua` sa unang paggamit. Pagkatapos, inilalagay ng postinstall
      (`scripts/build/colocateOptionals.mjs`) sa iisang lokasyon ang opsyonal na closure ng SLM sa
      `dist/node_modules` upang gumamit ang worker ng IISANG instance ng `@huggingface/transformers` ^4.2.0
      — transformers lamang ang isinasama ng standalone trace, hindi ang mga dynamically-imported
      na opsyonal, kaya kung wala ito, ilo-load ng worker ang llmlingua-2 laban sa transformers ng root
      at tahimik na magfa-fail-open ang SLM tier.
- [ ] Gumagana ang `omniroute status` nang walang `.env` (landas ng CLI token, loopback lamang)
- [ ] Ang `curl http://localhost:20128/api/shutdown` ay nagbabalik ng 401 (rutang palaging protektado)
- [ ] Ang `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` ay nagbabalik ng 401 (loopback guard)
- [ ] Nagre-resolve ang SQLite runtime sa `bundled` sa unang pagpapatakbo (wasto ang bundled binary para sa platform)
- [ ] Bumabalik ang SQLite runtime sa `runtime` kapag tinanggal ang `node_modules/better-sqlite3`
- [ ] Kino-compress ng Smart MCP filter ang aktuwal na output ng `playwright-mcp browser_snapshot` (≥50% na pagbawas)
- [ ] Pampublikong nakukuha ang lahat ng 10 `skills/omniroute*/SKILL.md` file sa pamamagitan ng raw GitHub URL
- [ ] Ipinapakita ng onboarding wizard ang hakbang sa tier tour na "Paano Ito Gumagana" sa sariwang setup
- [ ] Ipinapakita ng tier coverage widget ng home dashboard ang mga bilang ng naka-configure/aktibo

---

## 3.9.0 LTS cut (isinagawa bilang rehearsal sa 3.8.58)

Pagkatapos ng v3.8.59, ang susunod na bersyon ay 3.9.0, at ang tip nito ay magiging dalawang
pangmatagalang branch:
`stable/v3` (ang linya ng v3 LTS, npm `latest`) at `develop` (v4, itataas sa 4.0.0, npm
`nightly`). Ang modelo ng branch/channel, forward-port at mga label ay nasa
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md); ang plano ay nasa [ROADMAP](../../ROADMAP.md) (Phase 3). Isasagawa ang cut nang isang beses;
isasagawa ng 3.8.58 ang rehearsal nito mula simula hanggang dulo sa isang fork, at magsasara ang 3.8.59
kasama ang [GO/NO-GO checklist](./LTS_GO_NO_GO.md).

### Dry-run (read-only, ligtas anumang oras)

```bash
npm run release:dry-run-lts-cut                       # ang aktuwal na cut: 3.9.0 mula sa HEAD, dating tag na v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # itakda ang source commit
```

Ang `scripts/release/dry-run-lts-cut.mjs` ay walang isinasagawa: binabasa nito ang git at `gh` at
ini-print ang buong sequence — mga precondition (nare-resolve ang source, may buong history ang source repository —
hindi maaaring mag-push ng `stable/v3` ang shallow clone, tinatanggihan ng receiving side ang pack sa unang
grafted parent, kaya magsagawa ng cut mula sa full clone o patakbuhin muna ang `git fetch --unshallow origin` — umiiral ang dating
tag, ang `package.json` ay ang target na bersyon, may bukas na `release-freeze` issue, walang bukas na
`Release branch not green` issue
sa isang umiiral na release branch — ang branch na hindi umiiral ay mag-uulat ng `?` unknown, hindi kailanman
green — inilalapag ng omni-queue ang mga release PR (G11: valid ang `config/merge-queue/config.json`, ang
`bases` nito ang namamahala sa release branch, `mode` ay `live`, umiiral ang label nito), patuloy na bina-block ng
`release/*` ruleset ang deletion at force-push, at hindi pa umiiral ang
`stable/v3` at `develop`), ang dalawang hakbang ng branch, kung aling mga trigger ng dormant-workflow
at mga kondisyon na `if:` ang nagiging true (at kung alin ang nananatiling naka-gate ng repository variable o
naka-pin sa canonical repository), ang inaasahang dist-tag (`latest` → 3.9.0, walang laman ang `next` at
`nightly`) at ang rollback. Ang exit `0` = `RESULT: READY`, `1` = may nabigong blocking precondition
(`✗`), `2` = error sa paggamit. Ang `--advisory <id,...>` ay nagda-downgrade ng isang check bilang warning (`!`)
nang hindi ito itinatago.

Patakbuhin ang dry-run ng aktuwal na cut habang bukas pa ang 3.9.0 release freeze — ginagawa ang mga branch
pagkatapos ng tag at bago alisin ng Phase 12c ang freeze.

### 3.8.58 rehearsal (fork lamang)

```bash
# 1. Dry-run sa kasalukuyang tip gamit ang mga parameter ng rehearsal
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Isagawa laban sa isang FORK remote (tinatanggihan ang origin, o anumang remote na ang URL ay canonical
#    repository; bawat hakbang ay humihingi ng kumpirmasyon sa terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Isagawa ang mga dormant workflow sa fork (workflow_dispatch kung nag-uulat ang dry-run ng canonical-repository
#    pin), pagkatapos ay mag-rollback
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Binubuo ang develop bump commit gamit ang git plumbing (walang binabago sa working tree) at tinaasan nito
ang parehong limang file gaya ng cycle-open commit: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` at `docs/openapi.yaml`. Binubuksan ang seksyong `[4.0.0]`
ng CHANGELOG at ang mga i18n mirror nito sa `develop` pagkatapos nito, bago ang unang
PR nito. Hindi kailanman binabago ng script ang mga npm dist-tag — magsagawa ng rehearsal para sa mga iyon sa isang
scratch package.

### PR preview artifact (isang beses i-build, i-promote ang parehong bytes)

Ang `.github/workflows/preview-artifact.yml` ay bumubuo ng isang production tarball mula sa PR head at
bine-validate ang eksaktong build na iyon (#8084 slice (a)). Mga PR mula sa parehong repository lamang; walang pini-publish.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # o idagdag ang `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview installation
```

Isinasagawa ng run ang `npm ci`, `npm run build:release`, `npm run check:pack-artifact`, bina-balot ang
tarball, pinapatakbo ang `npm run check:pack-boot` (pekeng secrets, ephemeral data dir), muling bina-balot at
nabibigo maliban kung magkapareho ang digest, pagkatapos ay itinatala ang `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) at ina-attest ang tarball sa hiwalay na job. Ang pagpo-promote ng
preview ay nangangahulugang pag-install ng tarball na iyon: huwag kailanman mag-rebuild mula sa source.

### Ang cut (3.9.0, pagkatapos ng GO)

1. Naitala ang GO sa [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. Ini-print ng `npm run release:dry-run-lts-cut -- --from v3.9.0` ang `RESULT: READY`.
3. Gawin nang mano-mano sa `origin` ang mga branch gamit ang mga command na ini-print ng dry-run — tumatanggi ang
   script na mag-push sa `origin`. Para gamitin muli ang isang nasuring develop commit, patakbuhin muna ang
   `--execute` rehearsal sa tip ng 3.9.0 laban sa iyong fork; ini-print nito ang parehong SHA, at maaaring
   i-push ang parehong mga commit:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Protektahan ang `stable/v3` at `develop` (mga ruleset + merge queue) bago magkaroon ng unang PR.
5. Awtomatikong nag-a-activate ang mga dormant workflow kapag umiiral na ang branch: `forward-port.yml` (push sa
   `stable/v3`), `validate-stable-pr.yml` (mga PR papunta sa `stable/v3`) at `nightly-v4-build.yml`
   (mga build ng `develop`). Bago ang go-live, itakda ang repository secret na `secrets.FORWARD_PORT_TOKEN` (upang
   tumakbo ang CI sa mga forward-port PR); mananatiling naka-off ang nightly publishing hanggang itakda ng owner ang repository
   variable na `vars.NIGHTLY_PUBLISH` sa `true` at tanggapin ng npm Trusted Publishing ang `nightly-v4-build.yml`. Ang channel
   resolution ay nasa `scripts/release/dist-tag.mjs`, ang parehong resolver na ginagamit ng `npm-publish.yml`.
6. I-verify ang mga channel: Ipinapakita ng `npm view omniroute dist-tags --json` na ang `latest` = 3.9.0 at walang
   `next` / `nightly` hanggang sa mag-publish ang v4.
7. Kung kinakailangan ang rollback: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   at `npm dist-tag add omniroute@3.8.59 latest`.

---

## Pag-rollback

Kung may kritikal na isyu ang release:

1. `gh release edit vX.Y.Z --prerelease` (minamarkahan bilang hindi pinakabago)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (kung hindi pa ito ginagamit ng mga user)
3. O: hotfix sa `release/vX.Y.0` → patch release na `vX.Y.(Z+1)`
4. Makipag-ugnayan kaagad sa GitHub Discussions at Discord

## Mahihigpit na Panuntunan

- Huwag kailanman direktang mag-commit sa `main`
- Huwag kailanman gumamit ng `git push --force` sa `main` o sa mga branch na `release/*`
- Huwag kailanman laktawan ang mga Husky hook (`--no-verify`)
- Huwag kailanman mag-commit ng mga secret, credential, o `.env` file
- Dapat manatiling ≥60/60/60/60 ang coverage (mga statement/linya/function/branch)
- Palaging magsama o mag-update ng mga test kapag binabago ang production code sa `src/`, `open-sse/`, `electron/`, o `bin/`

## Awtomatikong Pagsusuri sa Pag-sync

Patakbuhin nang lokal ang docs sync guard bago magbukas ng PR:

```bash
npm run check:docs-sync
```

Pinapatakbo rin ng CI ang pagsusuring ito sa `.github/workflows/ci.yml` (lint job).
