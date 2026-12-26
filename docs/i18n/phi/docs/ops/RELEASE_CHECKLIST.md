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

## npm Trusted Publishing (default mula noong v3.8.51) — na itinanghal kapag hiniling, idirekta bilang fallback

Nag-publish ang `npm-publish.yml` sa pamamagitan ng** npm Trusted Publishing (OIDC)** bilang default: ang `stage-npm` job (github-hosted) ay nagpapalitan ng id-token ni GitHub para sa isang panandaliang npm na kredensyal para sa pagpapatakbong iyon — walang pangmatagalang npm token sa mga sikreto ng repositoryo, walang 2FA prompt, kalakip na pinagmulan. Iyan ang bypass npm sanction ngayon na ang mga token na lumalaktaw sa 2FA ay itinitigil na; ibinabalik nito ang ganap na awtomatikong daloy na mayroon ang proyekto hanggang sa v3.8.48 habang pinapanatili ang WS1.3 na garantiya (ang isang leaked token ay hindi maaaring mag-publish nang mag-isa — walang token).

**Isang beses na pag-setup (may-ari):** npmjs.com → package `omniroute` → Mga Setting → _Trusted Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (environment: none). Hanggang sa umiiral iyon, nabigo ang awtomatikong hakbang sa `ENEEDAUTH`: muling ipadala gamit ang `publish_mode=staged` (sa ibaba) o `direct`.

Ipadala `npm-publish.yml` sa ref ng kandidato gamit ang `dry_run=true` upang patunayan ang tarball nito at i-install ang matrix nang hindi na-publish. Itinatala ng run summary ang SHA-256.

### Sted publishing (sa kahilingan — `publish_mode=staged`)

Ang npm-publish workflow ay hindi na direktang nag-publish: ito ay nagbo-boot sa naka-pack na tarball (`check:pack-boot`) at pagkatapos ay nagpapatakbo ng `npm stage publish` — ang eksaktong mga byte ay naka-park sa registry,** hindi mai-install** hanggang sa aprubahan ng may-ari. Ang gate ng 2FA ng tao ay lumipat sa AFTER ang patunay, hindi bago ito.

**Daloy ng may-ari pagkatapos maging berde ang daloy ng trabaho:**

1. `npm stage list omniroute` — hanapin ang stage id (naka-print din sa buod ng daloy ng trabaho).
2. I-verify ang mga itinanghal na byte (inirerekomenda): `npm stage download <id>`, pagkatapos ay i-install ang na-download na tarball sa isang temp prefix at i-boot ito ( ino-automate `npm run check:pack-boot` ang parehong pack → install → boot verdict sa CI).
3. `npm stage approve <id>` — ang 2FA prompt IS ang publish. itinatapon `npm stage reject <id>`.
4. Post-publish net: ini-install ng post-publish verifier (WS1.4 ng v3.8.49 plan) ang na-publish na bersyon mula sa pampublikong registry sa isang malinis na lalagyan at i-boot ito.

**Emergency fallback:** Ipinapanumbalik `workflow_dispatch` na may `publish_mode=direct` ang legacy na agarang `npm publish` (gamitin lamang kung ang pagtatanghal mismo ay hindi kumilos; itala kung bakit).

**Isang beses na pagpapatigas (may-ari, npmjs.com):** i-configure ang Trusted Publisher para sa `omniroute` sa stage-only mode upang ang isang leaked long-lived token ay hindi maaaring direktang `npm publish` mula sa kahit saan — CI ay maaari lamang i-stage; 2FA lang ng may-ari ang naglalabas.

**Sirang-artifact na playbook (hindi nabago):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` bilang default na reflex (minuto, nababaligtad); `npm unpublish` lamang sa loob ng 72h/no-dependents window at hindi bilang unang paglipat. Docker: hindi kailanman muling isulat ang isang tag ng bersyon — rollback ay muling itinuturo `latest` sa huling magandang digest.

**Docker Hub `latest` (kinakailangan sa bawat stable SemVer publish):** dapat tag ang `docker-publish` workflow** pareho** `X.Y.Z` at, kapag sumang-ayon ang `should-promote-latest.sh` ito ang pinakamataas na stable SemVer, `:latest` kasama ang** parehong digest** . Pagkatapos ng trabaho: Ang Hub `latest` digest ay katumbas ng bagong SemVer digest at `last_updated` na inilipat. Huwag iwanan `:latest` sa isang mas lumang build habang ang mga tala sa paglabas ay nagsasalita tungkol sa mga pag-aayos na umiiral lamang sa git. Gumawa ng mga quickstart gamit `:latest`; GitOps ay dapat na patuloy na pini-pin ang `X.Y.Z`. Tingnan [ang mga channel ng paglabas Docker](../guides/DOCKER_GUIDE.md#release-channels) at #10317.

**imbakan ng organisasyon Docker Hub (`cheaperinference/omniroute`):** Hindi maaaring ilipat Docker Hub ang isang repository sa pagitan ng mga namespace, kaya pinapanatili `diegosouzapw/omniroute` ang kasaysayan ng paghila nito at ang bawat paglabas, at kinokopya ng `mirror-org-dockerhub` job ng `docker-publish` ang bawat inilabas na bersyon (at `:latest` kapag na-promote) mula sa `ghcr.io/cheaper-inference/omniroute` patungo sa repository ng organisasyon. Kailangan nito ang mga lihim `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; Kung wala ang mga ito, mananatiling berde ang trabaho na may babala na "Docker Hub org mirror skipped" at normal na naglalathala ang iba pang mga registry. Upang mag-publish ng isang inilabas na bersyon doon sa ibang pagkakataon, patakbuhin** Mga aksyon → I-mirror Docker na larawan sa Docker Hub org → Run workflow** na may `version=X.Y.Z` (at `promote_latest` para sa pinakamataas na stable na bersyon): kinokopya nito ang mga umiiral na larawan, walang muling pagtatayo. Ang pangkalahatang-ideya ng Docker Hub ng repository na iyon ay itinakda sa pamamagitan ng kamay: ang API na nag-e-edit nito ay tinatanggihan ang Mga Token ng Access sa Organisasyon. Idikit ang mga nilalaman ng `deploy/dockerhub/README.md`, ang parehong file na ipinapadala ng daloy ng trabaho sa pag - publish sa `diegosouzapw/omniroute`.

Ang parehong daloy ng trabaho ay kinokopya din ang bawat release sa legacy GHCR package `ghcr.io/diegosouzapw/omniroute` hanggang 2027-06-30, kaya ang mga pag-install na naka-pin pa rin dito ay patuloy na nag-a-update; ang index nito ay nagdadala ng paglalarawang "inilipat sa `ghcr.io/cheaper-inference/omniroute`". Kailangan nito ang `GHCR_LEGACY_TOKEN` secret (isang klasikong personal na access token ng `diegosouzapw` na may `write:packages`); kung wala ito, lumalaktaw ang trabaho nang may babala na "Nalaktawan ang legacy GHCR mirror."

### Larawan ng kandidato para sa isang nakapirming release

`docker-publish` ay lumalaktaw sa pag-push sa isang release branch kapag ito ay tumigil sa pagiging default na branch. Bago mag-tag, manual na tumakbo** imahe ng kandidato Docker** na may `ref` na nakatakda sa frozen release branch o ang full commit SHA. Binubuo ng workflow ang larawan, sumusubok sa pag-log in at mga passkey, at bilang default ay pinapanatili ang larawan bilang isang 3-araw na artifact na tumatakbo nang hindi ito ini-publish.

### larawan DigitalOcean Marketplace

Kapag ang daloy ng trabaho ay umabot sa default na sangay, ang [DigitalOcean Marketplace image workflow](../../.github/workflows/digitalocean-marketplace.yml) ay maaaring sumunod sa isang matagumpay** I-publish sa Docker Hub** tumakbo para sa isang matatag na tag. Nagde-default ang repository variable `DO_MARKETPLACE_AUTO` sa manu-manong pagpapadala lamang kapag hindi nakatakda o `off`. Gamitin `build` para sa snapshot at HTTPS smoke test o `submit` para ipadala din ang nasubok na snapshot para sa pagsusuri. Ang mga awtomatikong pagtakbo ay laktawan ang mga bersyon na may umiiral nang snapshot.

Manu-manong ipadala kasama ang bersyon ng paglabas upang muling buuin. Ang default na `submit=false` build at smoke-test; Nagsusumite din ang `submit=true`. Ang parehong mga trigger ay nangangailangan ng pagtutugma ng mga digest para sa release tag at `cheaperinference/omniroute:latest`. Tingnan ang [image kit](../../deploy/digitalocean/README.md) para sa mga kredensyal at pag-verify ng listahan.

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

### Pre-release

- [ ] Lahat ng PRs na naka-target sa release na ito ay pinagsama sa `release/vX.Y.0`
- [ ] Lahat ng bukas na Linear/issue item para sa bersyong ito ay sarado o itinulak sa susunod na milestone
- [ ] CI green sa `release/vX.Y.0` branch
- [ ] Walang mga marker `TODO(release)` sa code: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` base na imahe hanggang sa kasalukuyan (kasalukuyang `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Bersyon at Changelog

- [ ] Patakbuhin ang `/version-bump-cc <patch|minor|major>` ( kasanayan sa Claude Code)
  - Bumps `package.json`, `electron/package.json`
  - Binubuo muli `CHANGELOG.md` mula sa git commit mula noong huling tag
  - Mga update README.md badge
- [ ] Manu-manong suriin ang CHANGELOG.md at linisin ang mga commit message kung kinakailangan
- [ ] Tiyaking ang pinakabagong seksyon ng semver sa `CHANGELOG.md` ay katumbas ng `package.json` na bersyon
- [ ] Panatilihin `## [Unreleased]` bilang unang seksyon ng changelog para sa paparating na trabaho
- [ ] Ang pag-update `docs/openapi.yaml` → `info.version` ay dapat na katumbas ng `package.json` na bersyon

### Kalidad ng Code

- [ ] `npm run lint` — 0 na mga error (ang mga babala ay dati nang umiiral)
- [ ] `npm run typecheck:core` — malinis
- [ ] `npm run typecheck:noimplicit:core` — malinis (mahigpit)
- [ ] `npm run check:cycles:ratchet` — sa loob ng nakapirming `metrics.cycles` ceiling (bare `check:cycles` exit 1 sa anumang cycle, #15281)
- [ ] `npm run check:any-budget:t11` — pasok sa budget
- [ ] `npm run check:route-validation:t06` — malinis
- [ ] `npm run check:node-runtime` — supported runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` sa `src/shared/utils/nodeRuntimeSupport.ts`; nakahanay sa `package.json` `engines`)

### Pagsubok

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 nasiyahan (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (kung ang mga pagbabago ay pindutin DB / handler)
- [ ] `npm run test:combo:matrix` — pass (combo strategy matrix: nagpapatunay sa lahat ng 22 pampublikong routing strategies' mga desisyon sa pagpili nang deterministiko; tumakbo kapag hinahawakan ang combo routing, strategy resolution, o fallback logic)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (Gated real-upstream smoke; source ng read-only DB snapshot mula VPS `root@192.168.0.15`; tumama sa mga tunay na provider, nagkakahalaga ng mga credit; hindi kailanman tumatakbo sa CI; lumalaktaw nang malinis nang wala ang gate)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 HTTP na sitwasyon laban sa live `.15` server sa pamamagitan ng plain Node ESM; nangangailangan ng `ssh root@192.168.0.15`; creates/deletes lang `__live_test__*` combo; tumama sa mga tunay na provider; hindi kailanman tumatakbo sa CI)
- [ ] `npm run test:e2e` — pass ( mga pagbabago UI )
- [ ] `npm run test:protocols:e2e` — pass ( mga pagbabago MCP/A2A )
- [ ] `npm run test:ecosystem` — pass

### Hooks (na-validate si Husky)

Ang mga husky hook ay nakatira sa `.husky/` at awtomatikong tumatakbo sa git operations.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** mabilis na deterministic na mga gate — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (na-activate 2026-06-13). Sinasadyang hindi kasama ang `test:unit` (mabagal; sakop ng CI `test-unit` na trabaho).
  - Patakbuhin ang `npm run test:unit` nang manu-mano bago itulak ang mga sanga ng paglabas.

Kung nabigo ang isang hook: ayusin ang pinagbabatayan na isyu, huwag i-bypass gamit ang `--no-verify`.

### Mga Kombensiyonal na Pangako

Ang lahat ng release-bound commit ay dapat sumunod `type(scope): subject` format.

**Mga wastong uri:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Mga wastong saklaw:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Mga pagbabago sa paglabag: magdagdag ng `BREAKING CHANGE:` footer o `!` pagkatapos ng saklaw (hal. `feat(api)!: drop /v0`).

### Dokumentasyon

- [ ] `npm run check:docs-sync` pass (auto-run ng pre-commit)
- [ ] pumasa `npm run check:docs-all`. Ang advisory `check:deprecated-versions` nito ay nagba-flag ng mga bersyon na tahasang iniuugnay sa OmniRoute (3.6.x at mas maaga) at binabalewala ang mga petsa.
- [ ] `npm run check:env-doc-sync` exits 0 — code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrata ay buo
- [ ] `npm run check:doc-links` exits 0 — walang sirang internal markdown reference pagkatapos ng restructuring
- [ ] Ni-review ni `docs/architecture/ARCHITECTURE.md` para sa storage/runtime drift
- [ ] Sinuri ng `docs/guides/TROUBLESHOOTING.md` para sa env var at operational drift
- [ ] Kung nagbago `.env.example` : na-update `docs/reference/ENVIRONMENT.md`
- [ ] Kung ang bagong feature ay may UI: binanggit ito ng `docs/guides/USER_GUIDE.md`
- [ ] Kung may API ang bagong feature : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` na-update
- [ ] Kung ang bagong feature ay isang module: umiiral ang dedikadong `docs/<MODULE>.md`
- [ ] Kung lumalabag sa pagbabago: `docs/guides/TROUBLESHOOTING.md` ay may tala sa paglilipat

### i18n

- [ ] `npm run i18n:check` ay lumalabas sa 0 — na estado ng pagsasalin (`.i18n-state.json`) na naka-sync sa mga source docs (walang drifted source sa mahigpit na mode; ang babala sa mode na advisory ay katanggap-tanggap para sa mga huling-minutong doc touch-up, ngunit dapat ay 0 bago mag-tag)
- [ ] `npm run i18n:check-ui-coverage` ay lumalabas sa 0 — bawat UI locale sa o sa itaas ng 80% coverage floor
- [ ] Nag-uulat ang `npm run i18n:sync-ui:dry` ng 0 nawawalang key sa lahat ng 66 na target na lokal (bawat lokal maliban sa pinagmulan `en` )
- [ ] Kung nagbago ang pinagmulang English docs, patakbuhin `npm run i18n:run` (nangangailangan ng `OMNIROUTE_TRANSLATION_API_KEY` sa `.env`) bago mag-tag
- [ ] Maaaring ipagpaliban ang mga kontribusyon sa pagsasalin sa susunod na release kung minor (track sa CHANGELOG)

### Mga Migrasyon ng Database

- [ ] Kung may mga bagong file `src/lib/db/migrations/` :
  - [ ] Ang bawat paglipat ay idempotent (`CREATE TABLE IF NOT EXISTS`, atbp.)
  - [ ] Mga migrasyon na nakabalot sa mga transaksyon
  - [ ] Naka-numero nang tama (walang mga puwang sa pagkakasunud-sunod)
- [ ] Subukan ang bagong pag-install: tanggalin `~/.omniroute/omniroute.db` at patakbuhin `npm run dev`
- [ ] Pagsubok sa kasalukuyang pag-install: backup DB, patakbuhin ang migration, i-verify ang schema
- [ ] Ang mga WAL file (`-wal`, `-shm`) ay pinangangasiwaan nang tama kung muling isusulat ng migration ang mga talahanayan

### Catalog ng Provider (Zod-validated)

- [ ] valid `src/shared/constants/providers.ts` Zod schema sa oras ng pag-load
  - [ ] Lahat ng provider ay may mga kinakailangang field (`id`, `label`, `kind`, atbp.)
  - [ ] `freeNote` ay ibinigay para sa mga bagong libreng provider
  - [ ] Ang mga tagapagbigay ng OAuth ay may nakarehistrong `oauthConfig` sa `src/lib/oauth/constants/oauth.ts`
- [ ] Kung idinagdag ang bagong provider: kaukulang tagapagpatupad sa `open-sse/executors/`
- [ ] Kung hindi OpenAI na format: tagasalin sa `open-sse/translator/`
- [ ] Mga modelong nakarehistro sa `open-sse/config/providerRegistry.ts`
- [ ] Mga pagsubok sa unit sa `tests/unit/` cover provider classification at routing

### Desktop (Electron)

Kung nagbago `electron/` :

- [ ] pumasa `npm run electron:smoke:packaged`
- [ ] Nasubok ang mga build para sa hindi bababa sa isa sa `:win`, `:mac`, `:linux`
- [ ] Ang mga sertipiko ng pag-sign ng code ay hindi nag-expire (kung pumirma)
- [ ] Ang bersyon `electron/package.json` ay tumutugma sa root `package.json`
- [ ] Awtomatikong i-update ang pointer ng channel kung ilalabas sa `stable`

### Bumuo ng Layout

Gumagamit ang repositoryo ng tatlong natatanging mga direktoryo ng output — hindi kailanman pinaghalo ang mga ito:

| Direktoryo | Layunin                                                        | Sinusubaybayan?  |
| ---------- | -------------------------------------------------------------- | ---------------- |
| `src/`     | Pinagmulan ng application (TypeScript / TSX)                   | Oo               |
| `.build/`  | Bumuo ng mga intermediate — `next build` output (`distDir`)    | Hindi (giignore) |
| `dist/`    | Naipapadalang npm bundle na — na binuo ng `assembleStandalone` | Hindi (giignore) |

> **Tala ng operator:** ang malayuang direktoryo ng imahe VPS ay nananatiling `/usr/lib/node_modules/omniroute/app/`. Tanging ang** in-repo** inilipat ang output ng build (`app/` → `dist/`). Ang mga kasanayan sa pag-deploy ay rsync ng mga nilalaman `dist/` sa remote na `app/` dir — walang kinakailangang pagbabago sa landas VPS.

**Daloy ng single-build:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Gawin NOT run `npm run build` na sinusundan ng isang hiwalay `npm run build:cli` para sa pag-deploy — gamit `npm run build:release` na gumagawa ng malinis na muling pagbuo + sentinel sa isang utos.

### Pagpapatunay ng Artifact

- [ ] nagtagumpay `npm run build:release` at `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — walang `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, o iba pang lokal na nalalabi
- [ ] Umiiral `dist/server.js` pagkatapos ng build
- [ ] Opsyonal na lokal na naka-package-runtime na usok: `npm run dev:candidate -- validate` pagkatapos i-boot ng `npm run dev:candidate -- build` ang naka-pack na tarball sa isang nakahiwalay na `DATA_DIR` at sinusuri `/api/health` + `/v1/models` (tingnan [ang Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

### Pag-tag at Paglabas

- [ ] Patakbuhin ang `/generate-release-cc` ( kasanayan sa Claude Code):
  - Lumilikha ng tag `vX.Y.Z`
  - Push tag at branch
  - Binubuksan ang GitHub Release na may changelog body
  - Nag-attach ng mga installer Electron (kung binuo)
- [ ] O mano-mano:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### I-deploy

Gamitin ang mga kasanayan sa pag-deploy ng magaan na rsync flow — no `npm pack`, walang `npm i -g`:

- [ ] Gumamit ng kasanayan sa pag-deploy na tumutugma sa target:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — pareho
- [ ] Bago i-deploy, kumpirmahin `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Dapat tumakbo ang Build kung saan totoo ang `node_modules` (pangunahing checkout o `npm ci`'d worktree — NOT isang naka-symlink na worktree)
- [ ] Instance na na-deploy ang smoke test:
  - Buksan ang `/dashboard/health` → suriin ang bersyon ng string na tumutugma sa paglabas
  - Magpatakbo ng kahilingan sa `/v1/chat/completions` laban sa isang kilalang provider
  - I-verify na ibinabalik `/api/monitoring/health` ang mga `CLOSED` circuit breaker
  - Kumpirmahin ang pagtugon MCP transports (`/mcp` HTTP, `/mcp-sse` SSE)

### Post-release

- [ ] Patakbuhin ang `/capture-release-evidences-cc` ( kasanayan sa Claude Code)
  - Kinukuha ang WebP screenshots/recordings ng mga bagong feature
  - Naka-attach sa release ng mga tala / blog post
- [ ] I-update GitHub Discussions / Discord na may anunsyo ng release
- [ ] Buksan ang milestone para sa susunod na bersyon
- [ ] Kung kritikal: i-pin ang talakayan o i-post sa `news.json` para sa in-app na banner

### Radar public-launch gate

Ang anunsyo ng Radar ay sadyang ginawa sa `active: false`. Ang pag-activate ay isang hiwalay na pagbabago pagkatapos mapatunayan ang bawat item sa ibaba:

- [ ] Ang lahat ng nakasalansan na Radar PRs ay pinagsama at ang release-tip CI ay berde
- [ ] I-deploy at kumpirmahin na ang mga screen ng Radar ay nakikita bilang default at ang pag-sync ng feed ay mananatiling idle hanggang sa mag-opt in
- [ ] Usok `GET /planos`, `/termos`, `/privacidade`, at `/reembolso` sa pinangalanang Radar host
- [ ] Record operator identity/contact/address at legal na pagsusuri na inaprubahan ng may-ari sa pribadong serbisyo
- [ ] Mag-ehersisyo ang Stripe Checkout at ang nilagdaang webhook sa test mode lang
- [ ] Mag-ehersisyo ng isang naka-encrypt na transactional-email na paghahatid gamit ang naaprubahang sender/domain
- [ ] Patunayan ang backup na pagpapanumbalik at isang pinangangasiwaang, limitadong badyet na pagtakbo ng pananaliksik
- [ ] Aprubahan ang patakaran sa pagsusuri BRL/PIX bago tumanggap ng ebidensya ng donasyon
- [ ] Paganahin ang pampublikong Checkout pagkatapos lamang ng mga naunang gate, pagkatapos ay i-activate ang bagong `news.json` ID
- [ ] I-verify na ang Home banner ay gumagamit ng naka-localize na kopya at isang bagong ID ang lilitaw pagkatapos i-dismiss ang isang mas lumang ID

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
