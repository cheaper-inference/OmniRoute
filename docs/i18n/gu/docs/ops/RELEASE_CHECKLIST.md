# Release Checklist (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ઓટોમેશન માટે Claude Code skills નો ઉપયોગ કરતી સુવ્યવસ્થિત રિલીઝ પ્રક્રિયા.
>
> **રિલીઝ વચ્ચે queue/branch ને green રાખો:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) જુઓ
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> આ પ્રક્રિયા સમયાંતરે — અને ખાસ કરીને આ checklist પહેલાં — ચલાવવાથી release PR શરૂઆતથી green રહે છે.

## TL;DR

```bash
# 1. વર્ઝન વધારો + CHANGELOG બનાવો (skill)
/version-bump-cc patch    # અથવા minor/major

# 2. સ્થાનિક રીતે quality gate ચલાવો
npm run check              # lint + tests
npm run test:coverage      # સંપૂર્ણ coverage gate (60/60/60/60)

# 3. Build અને smoke test
npm run build
npm run test:e2e           # વૈકલ્પિક, પરંતુ ભલામણ કરેલ

# 4. Release બનાવો (skill)
/generate-release-cc

# 5. Deploy કરો (skill)
/deploy-vps-both-cc        # અથવા akamai-cc / local-cc

# 6. Release evidences capture કરો (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51થી ડિફૉલ્ટ) — વિનંતી પર staged, fallback તરીકે direct

`npm-publish.yml` ડિફૉલ્ટ રૂપે **npm Trusted Publishing (OIDC)** મારફતે publish કરે છે:
`stage-npm` job (github-hosted) તે run માટે GitHubના id-tokenને ટૂંકા સમય માટેના npm
credentialમાં બદલે છે — repository secretsમાં કોઈ લાંબા સમય માટેનું npm token નહીં, 2FA
prompt નહીં, અને provenance જોડાયેલું. 2FAને ટાળી શકે એવા tokens નિવૃત્ત થઈ રહ્યાં હોવાથી
આ npm sanctionsને bypass કરે છે; સાથે WS1.3ની ખાતરી જાળવીને તે પ્રોજેક્ટ પાસે v3.8.48
સુધી રહેલી સંપૂર્ણ સ્વચાલિત પ્રક્રિયા પુનઃસ્થાપિત કરે છે.

**એક વખતનું setup (owner):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). આ ઉપલબ્ધ ન હોય ત્યાં સુધી automatic step `ENEEDAUTH` સાથે નિષ્ફળ
જાય છે: `publish_mode=staged` (નીચે) અથવા `direct` સાથે ફરી dispatch કરો.

Publish કર્યા વિના તેની tarball અને install matrixને validate કરવા માટે candidate ref પર
`dry_run=true` સાથે `npm-publish.yml` dispatch કરો. Run summaryમાં SHA-256 નોંધાય છે.

### Staged publishing (વિનંતી પર — `publish_mode=staged`)

npm-publish workflow હવે સીધું publish કરતું નથી: તે packed tarball
(`check:pack-boot`) boot કરે છે અને પછી `npm stage publish` ચલાવે છે — ચોક્કસ bytes
registry પર રાખવામાં આવે છે, **owner approve કરે ત્યાં સુધી install કરી શકાતા નથી**.
માનવીય 2FA gate proof પછી ખસેડવામાં આવ્યો છે, પહેલાં નહીં.

**Workflow green થયા પછી ownerની પ્રક્રિયા:**

1. `npm stage list omniroute` — stage id શોધો (તે workflow summaryમાં પણ દર્શાવાય છે).
2. Staged bytes verify કરો (ભલામણ કરેલ): `npm stage download <id>`, પછી downloaded
   tarballને temp prefixમાં install કરીને તેને boot કરો (`npm run check:pack-boot` CIમાં
   pack→install→boot verdictને આપમેળે ચલાવે છે).
3. `npm stage approve <id>` — 2FA prompt જ publish છે. `npm stage reject <id>` તેને discard કરે છે.
4. Publish પછીનું net: post-publish verifier (v3.8.49 planનું WS1.4) public registryમાંથી
   published versionને clean containerમાં install કરીને તેને boot કરે છે.

**કટોકટી fallback:** `publish_mode=direct` સાથે `workflow_dispatch` જૂનું તાત્કાલિક
`npm publish` પુનઃસ્થાપિત કરે છે (stagingમાં જ સમસ્યા હોય ત્યારે જ વાપરો; કારણ નોંધો).

**એક વખતનું hardening (owner, npmjs.com):** `omniroute` માટે Trusted Publisherને
stage-only modeમાં configure કરો, જેથી લીક થયેલું લાંબા સમય માટેનું token ક્યાંયથી
સીધું `npm publish` ન કરી શકે — CI માત્ર stage કરી શકે; માત્ર ownerની 2FA releases કરે.

**Broken-artifact playbook (અપરિવર્તિત):** ડિફૉલ્ટ reflex તરીકે
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` વાપરો (મિનિટોમાં, reversible);
`npm unpublish` માત્ર 72h/no-dependents windowની અંદર અને પ્રથમ પગલા તરીકે ક્યારેય નહીં.
Docker: version tagને ક્યારેય rewrite ન કરો — rollback એટલે `latest`ને છેલ્લી સારી
digest પર repoint કરવું.

**Docker Hub `latest` (દરેક stable SemVer publish પર આવશ્યક):**
`docker-publish` workflowએ **બંને** `X.Y.Z` અને, જ્યારે
`should-promote-latest.sh` આ સૌથી ઊંચું stable SemVer છે તે સાથે સંમત થાય, ત્યારે `:latest`
ને પણ **એ જ digest** સાથે tag કરવું જોઈએ. Job પછી: Hub `latest` digest નવા SemVer
digest સમાન હોવી જોઈએ અને `last_updated` બદલાયેલું હોવું જોઈએ. Release notesમાં git પર
જ ઉપલબ્ધ fixes વિશે લખાયેલું હોય ત્યારે `:latest`ને જૂના build પર ન રાખો. Compose
quickstarts `:latest` વાપરે છે; GitOpsએ `X.Y.Z` પર pin કરવાનું ચાલુ રાખવું જોઈએ.
[Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) અને #10317 જુઓ.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub
repositoryને namespaces વચ્ચે ખસેડી શકતું નથી, તેથી `diegosouzapw/omniroute` પોતાનો
pull history અને દરેક release જાળવી રાખે છે, અને `docker-publish`નું
`mirror-org-dockerhub` job દરેક released version (અને promote થયેલ હોય ત્યારે `:latest`)
ને `ghcr.io/cheaper-inference/omniroute`માંથી organization repositoryમાં copy કરે છે.
તેને `DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secretsની જરૂર છે; તેમના વિના job "Docker Hub org
mirror skipped" warning સાથે green રહે છે અને અન્ય registries સામાન્ય રીતે publish
થાય છે. ત્યાં પછી released version publish કરવા માટે **Actions → Mirror Docker image to
the Docker Hub org → Run workflow** ચલાવો, જેમાં `version=X.Y.Z` (અને સૌથી ઊંચા stable
version માટે `promote_latest`) આપો: તે existing images copy કરે છે, rebuild નહીં. આ
repositoryનું Docker Hub overview હાથથી set કરેલું છે: તેને edit કરતી API Organization
Access Tokensને reject કરે છે.

આ જ workflow 2027-06-30 સુધી દરેક releaseને legacy GHCR package
`ghcr.io/diegosouzapw/omniroute`માં પણ copy કરે છે, જેથી હજી પણ તેના પર pinned installs
update થતા રહે; તેના indexમાં "moved to `ghcr.io/cheaper-inference/omniroute`"
description છે. તેને `GHCR_LEGACY_TOKEN` secretની જરૂર છે (`diegosouzapw`નું
`write:packages` ધરાવતું classic personal access token); તેના વિના તે "Legacy GHCR
mirror skipped" warning સાથે skip થાય છે.

## હોટફિક્સ ફાસ્ટ-લેન (લેબલ `hotfix`)

`hotfix` લેબલ ધરાવતો PR ભારે CI મેટ્રિક્સ (9-શાર્ડ E2E, કવરેજ રેચેટ,
ક્વોલિટી-ગેટ, ક્વોલિટી-એક્સ્ટેન્ડેડ)ને બાયપાસ કરે છે અને ઝડપી, ઉચ્ચ-સિગ્નલ ગેટ્સ જાળવી રાખે છે: બિલ્ડ,
યુનિટ શાર્ડ્સ, ઇન્ટિગ્રેશન, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
અને ટારબોલ બૂટ-સ્મોક (`check:pack-boot`). લક્ષ્ય: લગભગ 33 મિનિટને બદલે ≤15 મિનિટમાં ગ્રીન.

**એન્ટ્રી પોલિસી — ચારેય આવશ્યક (Chromium/VS Code/Node ઇમર્જન્સી લેનના આધારે):**

1. **તીવ્રતા**: પ્રોડક્શન તૂટેલું છે — પ્રકાશિત આર્ટિફેક્ટ બૂટ વખતે ક્રેશ થાય છે / સુરક્ષા ફિક્સ છે / રિલીઝના દરેક વપરાશકર્તાને અસર થાય છે. "મહત્વપૂર્ણ" એટલે "તૂટેલું" નથી.
2. **સત્તા**: માત્ર રિપોઝિટરીનો માલિક જ `hotfix` લેબલ લાગુ કરે છે. લેબલ જ મંજૂરી છે — કૅમ્પેઇન PR પર ક્યારેય સ્વ-સેવા ન કરવી.
3. **પુરાવો**: PR બોડીમાં અગાઉના સંપૂર્ણ-ગ્રીન ભારે રન (જે સ્કિપ થયેલી જોબ્સ ફરીથી ચકાસત)ની લિંક તેમજ ફિક્સની પોતાની નિષ્ફળ-પછી-સફળ ટેસ્ટની લિંક હોવી જોઈએ.
4. **સ્કોપ**: માત્ર cherry-pick — ન્યૂનતમ ફિક્સ, કોઈ રિફેક્ટર નહીં, કોઈ વધારાના ફેરફારો નહીં.

સ્કિપ થયેલી કવરેજ/રેચેટ સપાટી રિલીઝ બ્રાન્ચ પરના આગામી સંપૂર્ણ રન દ્વારા ફરીથી માન્ય કરવામાં આવે છે
(continuous release-green) — લેન WAITINGને સ્કિપ કરે છે, વૅલિડેશનને નહીં.
માત્ર ટેસ્ટ ધરાવતા ડિફ્સ (બધી ફાઇલો `tests/` હેઠળ અને `tests/e2e/` હેઠળ એકપણ નહીં)
E2E મેટ્રિક્સને આપમેળે સ્કિપ કરે છે, કોઈ લેબલ વિના.

## વિગતવાર ચેકલિસ્ટ

### રિલીઝ પહેલાં

- [ ] આ રિલીઝ માટે લક્ષિત તમામ PRs `release/vX.Y.0`માં મર્જ કરેલા છે
- [ ] આ વર્ઝન માટેની બધી ખુલ્લી Linear/issue આઇટમ્સ બંધ કરવામાં આવી છે અથવા આગામી માઇલસ્ટોન પર ધકેલવામાં આવી છે
- [ ] `release/vX.Y.0` બ્રાન્ચ પર CI ગ્રીન છે
- [ ] કોડમાં કોઈ `TODO(release)` માર્કર નથી: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker બેઝ ઇમેજ અપ-ટુ-ડેટ છે (હાલમાં `node:24.15.0-trixie-slim`)

### વર્ઝન અને ચેન્જલોગ

- [ ] `/version-bump-cc <patch|minor|major>` ચલાવો (Claude Code skill)
  - `package.json`, `electron/package.json`ના વર્ઝન વધારે છે
  - છેલ્લી ટૅગ પછીના git commitsમાંથી `CHANGELOG.md` ફરીથી બનાવે છે
  - README.md બૅજ અપડેટ કરે છે
- [ ] `CHANGELOG.md`ની જાતે સમીક્ષા કરો અને જરૂર હોય તો commit messages સાફ કરો
- [ ] ખાતરી કરો કે `CHANGELOG.md`નો સૌથી નવો semver વિભાગ `package.json`ના વર્ઝન સમાન છે
- [ ] આગામી કામ માટે `## [Unreleased]`ને પ્રથમ ચેન્જલોગ વિભાગ તરીકે જાળવો
- [ ] `docs/openapi.yaml` અપડેટ કરો → `info.version` `package.json`ના વર્ઝન સમાન હોવું જોઈએ

### કોડ ગુણવત્તા

- [ ] `npm run lint` — 0 ભૂલો (ચેતવણીઓ પહેલેથી અસ્તિત્વમાં હોઈ શકે છે)
- [ ] `npm run typecheck:core` — ક્લીન
- [ ] `npm run typecheck:noimplicit:core` — ક્લીન (કડક)
- [ ] `npm run check:cycles:ratchet` — સ્થિર `metrics.cycles` મર્યાદાની અંદર (સાદું `check:cycles` કોઈપણ cycle પર 1 સાથે બહાર નીકળે છે, #15281)
- [ ] `npm run check:any-budget:t11` — બજેટની અંદર
- [ ] `npm run check:route-validation:t06` — ક્લીન
- [ ] `npm run check:node-runtime` — સપોર્ટેડ runtime floor પૂર્ણ થાય છે (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts`માં `SUPPORTED_NODE_RANGE` મુજબ; `package.json`ના `engines` સાથે સુસંગત)

### ટેસ્ટિંગ

- [ ] `npm run test:unit` — પાસ
- [ ] `npm run test:vitest` — પાસ (MCP સર્વર, autoCombo, cache)
- [ ] `npm run test:coverage` — 60/60/60/60 ગેટ પૂર્ણ (statements/lines/functions/branches)
- [ ] `npm run test:integration` — પાસ (જો ફેરફારો DB / handlersને સ્પર્શે)
- [ ] `npm run test:combo:matrix` — પાસ (combo strategy matrix: તમામ 22 જાહેર routing strategiesના selection decisionsને deterministic રીતે સાબિત કરે છે; combo routing, strategy resolution અથવા fallback logicને સ્પર્શતા ફેરફારો વખતે ચલાવો)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **વૈકલ્પિક/મેન્યુઅલ** (ગેટેડ real-upstream smoke; VPS `root@192.168.0.15`માંથી read-only DB snapshot લે છે; વાસ્તવિક providersને હિટ કરે છે, credits ખર્ચે છે; CIમાં ક્યારેય ચાલતું નથી; ગેટ વિના સ્વચ્છ રીતે સ્કિપ થાય છે)
- [ ] `npm run test:combo:live:vps` — **વૈકલ્પિક/મેન્યુઅલ** (Phase-3 VPS live smoke: plain Node ESM દ્વારા live `.15` સર્વર સામે 7 HTTP scenarios; `ssh root@192.168.0.15` જરૂરી; માત્ર `__live_test__*` combos બનાવે/કાઢે છે; વાસ્તવિક providersને હિટ કરે છે; CIમાં ક્યારેય ચાલતું નથી)
- [ ] `npm run test:e2e` — પાસ (UI ફેરફારો)
- [ ] `npm run test:protocols:e2e` — પાસ (MCP/A2A ફેરફારો)
- [ ] `npm run test:ecosystem` — પાસ

### Hooks (Husky દ્વારા માન્ય)

Husky hooks `.husky/`માં રહે છે અને git operations દરમિયાન આપમેળે ચાલે છે.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** ઝડપી deterministic gates — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13થી સક્રિય). ઇરાદાપૂર્વક `test:unit`ને બાકાત રાખે છે (ધીમું; CIની `test-unit` job દ્વારા આવરી લેવાય છે).
  - release branches push કરતાં પહેલાં `npm run test:unit` મેન્યુઅલી ચલાવો.

જો કોઈ hook નિષ્ફળ જાય: મૂળ સમસ્યા ઠીક કરો, `--no-verify` વડે બાયપાસ ન કરો.

### Conventional Commits

રિલીઝ માટેના તમામ commitsએ `type(scope): subject` ફોર્મેટનું પાલન કરવું આવશ્યક છે.

**માન્ય types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**માન્ય scopes:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Breaking changes: scope પછી `BREAKING CHANGE:` footer અથવા `!` ઉમેરો (ઉદાહરણ તરીકે `feat(api)!: drop /v0`).

### દસ્તાવેજીકરણ

- [ ] `npm run check:docs-sync` પાસ થાય છે (pre-commit દ્વારા આપમેળે ચલાવવામાં આવે છે)
- [ ] `npm run check:docs-all` પાસ થાય છે. તેનું advisory `check:deprecated-versions` OmniRoute ને સ્પષ્ટ રીતે આભારી આવૃત્તિઓ (3.6.x અને તે પહેલાંની)ને ફ્લેગ કરે છે અને તારીખોને અવગણે છે.
- [ ] `npm run check:env-doc-sync` 0 સાથે બહાર નીકળે છે — કોડ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env કરાર અખંડિત છે
- [ ] `npm run check:doc-links` 0 સાથે બહાર નીકળે છે — પુનર્ગઠન પછી કોઈ તૂટેલા આંતરિક markdown સંદર્ભો નથી
- [ ] `docs/architecture/ARCHITECTURE.md` માં storage/runtime drift માટે સમીક્ષા કરવામાં આવી છે
- [ ] `docs/guides/TROUBLESHOOTING.md` માં env var અને operational drift માટે સમીક્ષા કરવામાં આવી છે
- [ ] જો `.env.example` બદલાયું હોય: `docs/reference/ENVIRONMENT.md` અપડેટ કરેલ છે
- [ ] જો નવી સુવિધામાં UI હોય: `docs/guides/USER_GUIDE.md` માં તેનો ઉલ્લેખ છે
- [ ] જો નવી સુવિધામાં API હોય: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` અપડેટ કરેલ છે
- [ ] જો નવી સુવિધા module હોય: સમર્પિત `docs/<MODULE>.md` અસ્તિત્વમાં છે
- [ ] જો breaking change હોય: `docs/guides/TROUBLESHOOTING.md` માં migration note છે

### i18n

- [ ] `npm run i18n:check` 0 સાથે બહાર નીકળે છે — અનુવાદ સ્થિતિ (`.i18n-state.json`) source docs સાથે સમન્વયમાં છે (strict mode માં કોઈ drifted sources નથી; warn-mode advisory છેલ્લી ક્ષણના doc touch-ups માટે સ્વીકાર્ય છે, પરંતુ tagging પહેલાં તે 0 હોવું જોઈએ)
- [ ] `npm run i18n:check-ui-coverage` 0 સાથે બહાર નીકળે છે — દરેક UI locale 80% coverage floor પર અથવા તેનાથી ઉપર છે
- [ ] `npm run i18n:sync-ui:dry` તમામ 66 target localesમાં 0 missing keys દર્શાવે છે (`en` source સિવાય દરેક locale)
- [ ] જો source English docs બદલાયા હોય, તો tagging પહેલાં `npm run i18n:run` ચલાવો (`.env` માં `OMNIROUTE_TRANSLATION_API_KEY` જરૂરી છે)
- [ ] જો અનુવાદ યોગદાન નાનું હોય તો તેને આગામી release સુધી મુલતવી રાખી શકાય છે (CHANGELOG માં નોંધ રાખો)

### Database Migrations

- [ ] જો `src/lib/db/migrations/` માં નવી files હોય:
  - [ ] દરેક migration idempotent છે (`CREATE TABLE IF NOT EXISTS`, વગેરે)
  - [ ] Migrations transactions માં આવરિત છે
  - [ ] યોગ્ય રીતે ક્રમાંકિત છે (sequence માં કોઈ gaps નથી)
- [ ] Fresh install પર પરીક્ષણ કરો: `~/.omniroute/omniroute.db` કાઢી નાખો અને `npm run dev` ચલાવો
- [ ] Existing install પર પરીક્ષણ કરો: DB નો backup લો, migration ચલાવો, schema ચકાસો
- [ ] જો migration tables ને ફરીથી લખે તો WAL files (`-wal`, `-shm`) યોગ્ય રીતે સંભાળવામાં આવે છે

### Provider Catalog (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod schema load સમયે માન્ય છે
  - [ ] બધા providers પાસે જરૂરી fields (`id`, `label`, `kind`, વગેરે) છે
  - [ ] નવા free providers માટે `freeNote` આપવામાં આવ્યું છે
  - [ ] OAuth providers પાસે `src/lib/oauth/constants/oauth.ts` માં `oauthConfig` registered છે
- [ ] જો નવો provider ઉમેરાયો હોય: `open-sse/executors/` માં સંબંધિત executor છે
- [ ] જો format non-OpenAI હોય: `open-sse/translator/` માં translator છે
- [ ] Models `open-sse/config/providerRegistry.ts` માં registered છે
- [ ] Provider classification અને routing આવરી લેતા unit tests `tests/unit/` માં છે

### Desktop (Electron)

જો `electron/` બદલાયું હોય:

- [ ] `npm run electron:smoke:packaged` પાસ થાય છે
- [ ] ઓછામાં ઓછા આમાંથી કોઈ એક માટે builds નું પરીક્ષણ કરવામાં આવ્યું છે: `:win`, `:mac`, `:linux`
- [ ] Code signing certs સમાપ્ત થયેલ નથી (જો signing થતું હોય)
- [ ] `electron/package.json` version root `package.json` સાથે મેળ ખાય છે
- [ ] જો `stable` માટે release કરવામાં આવતું હોય તો auto-update channel pointer અપડેટ કરેલ છે

### Build Layout

Repository ત્રણ અલગ output directories નો ઉપયોગ કરે છે — તેમને ક્યારેય ગૂંચવશો નહીં:

| Directory | હેતુ                                                         | Tracked?        |
| --------- | ------------------------------------------------------------ | --------------- |
| `src/`    | Application source (TypeScript / TSX)                        | Yes             |
| `.build/` | Build intermediates — `next build` output (`distDir`)        | No (gitignored) |
| `dist/`   | Shippable npm bundle — `assembleStandalone` દ્વારા assembled | No (gitignored) |

> **Operator note:** remote VPS image directory હજુ પણ `/usr/lib/node_modules/omniroute/app/` છે.
> માત્ર **in-repo** build output ખસેડવામાં આવ્યું છે (`app/` → `dist/`). Deploy skills
> `dist/` contents ને remote `app/` dir માં rsync કરે છે — VPS path માં કોઈ ફેરફાર જરૂરી નથી.

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deploy માટે `npm run build` પછી અલગથી `npm run build:cli` ચલાવશો નહીં — તેના બદલે `npm run build:release` વાપરો, જે એક જ command માં clean rebuild + sentinel કરે છે.

### Artifact Validation

- [ ] `npm run build:release` સફળ થાય છે અને `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean છે — `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, અથવા અન્ય local residue નથી
- [ ] Build પછી `dist/server.js` અસ્તિત્વમાં છે
- [ ] Optional local packaged-runtime smoke: `npm run dev:candidate -- build` પછી `npm run dev:candidate -- validate`, જે isolated `DATA_DIR` પર packed tarball boot કરે છે અને `/api/health` + `/v1/models` ચકાસે છે ([Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) જુઓ)

### Tagging & Release

- [ ] `/generate-release-cc` (Claude Code skill) ચલાવો:
  - `vX.Y.Z` tag બનાવે છે
  - tag અને branch push કરે છે
  - changelog body સાથે GitHub Release ખોલે છે
  - Electron installers attach કરે છે (જો build કરવામાં આવ્યા હોય)
- [ ] અથવા manually:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills light rsync flow નો ઉપયોગ કરે છે — `npm pack` નહીં, `npm i -g` નહીં:

- [ ] લક્ષ્યને અનુરૂપ deploy skill વાપરો:
  - `/deploy-vps-local-cc` — સ્થાનિક VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — બંને
- [ ] ડિપ્લોય કરતાં પહેલાં ખાતરી કરો કે `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] બિલ્ડ એવી જગ્યાએ ચલાવવો જ્યાં `node_modules` વાસ્તવિક હોય (મુખ્ય checkout અથવા `npm ci` કરેલું worktree — symlink કરેલું worktree **નહીં**)
- [ ] ડિપ્લોય કરેલા instance નું smoke test કરો:
  - `/dashboard/health` ખોલો → version string release સાથે મેળ ખાય છે કે નહીં તે તપાસો
  - જાણીતા provider સામે `/v1/chat/completions` request ચલાવો
  - ખાતરી કરો કે `/api/monitoring/health` `CLOSED` circuit breakers પરત કરે છે
  - MCP transports પ્રતિસાદ આપે છે તેની ખાતરી કરો (`/mcp` HTTP, `/mcp-sse` SSE)

### રિલીઝ પછી

- [ ] `/capture-release-evidences-cc` ચલાવો (Claude Code skill)
  - નવી સુવિધાઓના WebP screenshots/recordings કેપ્ચર કરે છે
  - તેને release notes / blog post સાથે જોડે છે
- [ ] રિલીઝની જાહેરાત સાથે GitHub Discussions / Discord અપડેટ કરો
- [ ] આગલા version માટે milestone ખોલો
- [ ] જો ગંભીર હોય: discussion pin કરો અથવા in-app banner માટે `news.json` માં post કરો

### Radar જાહેર-લોન્ચ ગેટ

Radar જાહેરાતને ઇરાદાપૂર્વક `active: false` સાથે commit કરવામાં આવી છે. નીચેની દરેક બાબતના પુરાવા મળ્યા પછી activation અલગ ફેરફાર તરીકે કરવામાં આવશે:

- [ ] Radar ના તમામ stacked PRs merge થયેલા છે અને release-tip CI green છે
- [ ] ડિપ્લોય કરો અને ખાતરી કરો કે Radar screens મૂળભૂત રીતે દેખાય છે અને opt-in થાય ત્યાં સુધી feed sync idle રહે છે
- [ ] નામિત Radar host પર `GET /planos`, `/termos`, `/privacidade`, અને `/reembolso` નું smoke test કરો
- [ ] private service માં operator ની ઓળખ/સંપર્ક/સરનામું અને owner-approved legal review નોંધો
- [ ] માત્ર test mode માં Stripe Checkout અને signed webhook ચલાવી તપાસો
- [ ] મંજૂર sender/domain સાથે એક encrypted transactional-email delivery ચલાવી તપાસો
- [ ] backup restore અને એક supervised, budget-capped research run સાબિત કરો
- [ ] donation evidence સ્વીકારતાં પહેલાં BRL/PIX review policy મંજૂર કરો
- [ ] અગાઉના gates પૂર્ણ થયા પછી જ public Checkout સક્ષમ કરો, ત્યારબાદ નવું `news.json` ID સક્રિય કરો
- [ ] ખાતરી કરો કે Home banner localized copy વાપરે છે અને જૂનું ID dismiss કર્યા પછી નવું ID ફરી દેખાય છે

## Embedded Services સ્મોક (v3.8.4+)

Embedded servicesમાં ફેરફારો સમાવતી કોઈપણ રિલીઝ મોકલતા પહેલાં, ચકાસો:

### Fresh-DB બૂટ (માઇગ્રેશન અથડામણો પકડે છે — v3.8.4 હોટફિક્સ પછી ઉમેરાયું)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — બૂટ માટે 10 સેકન્ડ રાહ જુઓ
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` પરત કરે છે (404 નહીં, 500 નહીં). આથી ખાતરી થાય છે કે માઇગ્રેશન `071_services.sql` લાગુ થયું છે અને પંક્તિ seed કરવામાં આવી છે.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 પંક્તિઓ પરત કરે છે.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 પંક્તિઓ પરત કરે છે (`070_webhooks_kind_metadata.sql` લાગુ થયાની માન્યતા આપે છે).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` સફળ થાય છે — ભવિષ્યની અથડામણો સામે સુરક્ષા આપે છે.

### 9Router

- [ ] `POST /api/services/9router/install` 2 મિનિટની અંદર `installedVersion` સાથે 200 પરત કરે છે
- [ ] `POST /api/services/9router/start` 30 સેકન્ડની અંદર 200 અને `state: "running"` પરત કરે છે
- [ ] `GET /api/services/9router/status` `health: "healthy"` દર્શાવે છે
- [ ] `"model": "9router/auto/..."` સાથેનું `POST /v1/chat/completions` 200 પરત કરે છે (9Router મારફતે end-to-end રૂટિંગ)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` પ્રોક્સીની અંદર 9Routerનું નેટિવ UI રેન્ડર કરે છે (સીધો `127.0.0.1:port` iframe નહીં)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` પરત કરે છે અને સેવા સ્વચ્છ રીતે પુનઃશરૂ થાય છે
- [ ] `POST /api/services/9router/stop` 200 અને `state: "stopped"` પરત કરે છે
- [ ] `GET /api/services/9router/logs?tail=50` તાજેતરની પંક્તિઓ ધરાવતી `snapshot` ઇવેન્ટ સાથે SSE સ્ટ્રીમ પરત કરે છે
- [ ] `PATH`માં `npm` વિનાના પર્યાવરણમાં ઇન્સ્ટોલ કરવાથી સ્ટેક ટ્રેસ વિનાનો, વપરાશકર્તા-મૈત્રીપૂર્ણ ભૂલ સંદેશ સાથે 500 પરત થાય છે

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 મિનિટની અંદર 200 પરત કરે છે
- [ ] `POST /api/services/cliproxy/start` 30 સેકન્ડની અંદર 200 અને `state: "running"` પરત કરે છે
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` દર્શાવે છે
- [ ] `POST /api/services/cliproxy/stop` 200 અને `state: "stopped"` પરત કરે છે
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE સ્ટ્રીમ પરત કરે છે

### સુરક્ષા રિગ્રેશન

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` પરત કરે છે
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` પરત કરે છે
- [ ] `/api/services/*` તરફથી મળતા ભૂલ પ્રતિસાદોમાં `err.stack` અથવા સંપૂર્ણ ફાઇલ પાથ સમાવિષ્ટ નથી

## v3.8.0+ ચકાસણીઓ

કોઈપણ v3.8.x રિલીઝ મોકલતા પહેલાં, આ વધારાની બાબતો ચકાસો:

- [ ] `omniroute --tray` macOS પર બૂટ થાય છે (`~/.omniroute/runtime/`માં systray2 ઇન્સ્ટોલ કરેલું છે)
- [ ] `omniroute --tray` Linux પર બૂટ થાય છે (DISPLAY જરૂરી છે; સેટ ન હોય ત્યારે સૌમ્ય ભૂલ)
- [ ] `omniroute --tray` Windows પર બૂટ થાય છે (PowerShell NotifyIcon, કોઈ વધારાના બાઇનરી નહીં)
- [ ] `omniroute config tray enable` autostart એન્ટ્રી બનાવે છે; disable તેને દૂર કરે છે
- [ ] `npm install -g omniroute@<this-version>` ઘાતક રીતે બહાર નીકળ્યા વિના postinstall ચલાવે છે
- [ ] અપડેટ પાથ વૈકલ્પિક deps જાળવી રાખે છે: `omniroute update --apply` અને auto-updater
      `npm install -g … --include=optional` ચલાવે છે, જેથી `optionalDependencies` (better-sqlite3,
      keytar, tls-client, અને llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) અપડેટ પછી પણ જળવાઈ રહે. ultra `modelPath` SLM tier માટે
      tinybert model પણ જરૂરી છે, જે પ્રથમ ઉપયોગ વખતે `${DATA_DIR}/models/llmlingua` પર
      આપમેળે ડાઉનલોડ થાય છે. ત્યારબાદ postinstall
      (`scripts/build/colocateOptionals.mjs`) SLM optional closureને
      `dist/node_modules`માં સાથે રાખે છે, જેથી worker `@huggingface/transformers` ^4.2.0
      નો SINGLE instance resolve કરે — standalone trace bundlesમાં માત્ર transformers હોય છે,
      dynamically-imported optionals નહીં; તેથી આ વિના worker rootના transformers સામે
      llmlingua-2 લોડ કરશે અને SLM tier નિઃશબ્દ રીતે fail-open થશે.
- [ ] `.env` વિના `omniroute status` કાર્ય કરે છે (CLI token path, માત્ર loopback)
- [ ] `curl http://localhost:20128/api/shutdown` 401 પરત કરે છે (હંમેશાં સુરક્ષિત route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 પરત કરે છે (loopback guard)
- [ ] પ્રથમ રન વખતે SQLite runtime `bundled` પર resolve થાય છે (bundled binary પ્લેટફોર્મ માટે માન્ય છે)
- [ ] `node_modules/better-sqlite3` કાઢી નાખવામાં આવે ત્યારે SQLite runtime `runtime` પર fallback થાય છે
- [ ] Smart MCP filter વાસ્તવિક `playwright-mcp browser_snapshot` આઉટપુટને સંકુચિત કરે છે (≥50% ઘટાડો)
- [ ] તમામ 10 `skills/omniroute*/SKILL.md` ફાઇલો raw GitHub URL મારફતે જાહેર રીતે fetch કરી શકાય છે
- [ ] નવા સેટઅપ વખતે onboarding wizard "How It Works" tier tour પગલું દર્શાવે છે
- [ ] Home dashboard tier coverage widget configured/active ગણતરીઓ દર્શાવે છે

---

## 3.9.0 LTS કટ (3.8.58 માં રિહર્સલ કરાયેલ)

v3.8.59 પછીનું આગલું વર્ઝન 3.9.0 છે, અને તેનું tip બે લાંબા સમય સુધી જળવાતા બ્રાન્ચમાં ફેરવાય છે:
`stable/v3` (v3 LTS લાઇન, npm `latest`) અને `develop` (v4, જેને 4.0.0 પર બમ્પ કરવામાં આવ્યું છે, npm
`nightly`). બ્રાન્ચ/ચૅનલ મોડેલ, forward-port અને લેબલ્સ
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) માં છે; યોજના [ROADMAP](../../ROADMAP.md) (Phase 3) માં છે. કટ એક જ વાર ચાલે છે;
3.8.58 તેને fork પર શરૂઆતથી અંત સુધી રિહર્સલ કરે છે, અને 3.8.59
[GO/NO-GO checklist](./LTS_GO_NO_GO.md) સાથે પૂર્ણ થાય છે.

### ડ્રાય-રન (ફક્ત વાંચવા માટે, કોઈપણ સમયે સુરક્ષિત)

```bash
npm run release:dry-run-lts-cut                       # વાસ્તવિક કટ: HEAD માંથી 3.9.0, અગાઉનું ટૅગ v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # સ્રોત કમિટને નિશ્ચિત કરો
```

`scripts/release/dry-run-lts-cut.mjs` કંઈપણ ચલાવતું નથી: તે git અને `gh` વાંચે છે અને
આખો ક્રમ પ્રિન્ટ કરે છે — પૂર્વશરતો (સ્રોત resolve થાય છે, સ્રોત રિપોઝિટરીમાં સંપૂર્ણ ઇતિહાસ છે —
shallow clone `stable/v3` push કરી શકતું નથી, receiving side પ્રથમ grafted parent પર pack નકારી દે છે,
તેથી full cloneમાંથી કટ કરો અથવા પહેલાં `git fetch --unshallow origin` ચલાવો — અગાઉનું
tag અસ્તિત્વમાં છે, `package.json` target version છે, `release-freeze` issue ખુલ્લો છે, હાલની release branch પર
કોઈ ખુલ્લી `Release branch not green` issue નથી
— અસ્તિત્વમાં ન હોય તેવી branch `?` unknown દર્શાવે છે, ક્યારેય green નહીં — omni-queue release PRs ને merge કરે છે (G11:
`config/merge-queue/config.json` માન્ય છે, તેના `bases` release branchનું સંચાલન કરે છે,
`mode` `live` છે, તેનું label અસ્તિત્વમાં છે), `release/*` ruleset હજી deletion અને force-pushને અવરોધે છે, અને
`stable/v3` તથા `develop` હજી અસ્તિત્વમાં નથી), બે branch પગલાં, કયા dormant-workflow
triggers અને `if:` conditions true થાય છે (અને કયા repository variable દ્વારા gated રહે છે અથવા canonical repository પર
pinned રહે છે), અપેક્ષિત dist-tags (`latest` → 3.9.0, `next` અને
`nightly` ખાલી) અને rollback. Exit `0` = `RESULT: READY`, `1` = કોઈ blocking precondition
નિષ્ફળ થઈ (`✗`), `2` = usage error. `--advisory <id,...>` કોઈ checkને warning (`!`)માં
downgrade કરે છે, તેને છુપાવ્યા વિના.

3.9.0 release freeze હજી ખુલ્લો હોય ત્યારે વાસ્તવિક cutનો dry-run ચલાવો — branches tag પછી અને Phase 12c દ્વારા
freeze હટાવવામાં આવે તે પહેલાં બનાવવામાં આવે છે.

### 3.8.58 રિહર્સલ (ફક્ત fork પર)

```bash
# 1. રિહર્સલ પરિમાણો સાથે વર્તમાન tip પર dry-run
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote સામે ચલાવો (origin અથવા જેનું URL canonical
#    repository હોય તે કોઈપણ remote નકારવામાં આવે છે; દરેક પગલું terminal પર પુષ્ટિ માંગે છે)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. forkમાં dormant workflows ચલાવો (જ્યાં dry-run canonical-repository pin દર્શાવે ત્યાં workflow_dispatch),
#    પછી rollback કરો
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit git plumbing વડે બનાવવામાં આવે છે (working treeને સ્પર્શ્યા વિના) અને cycle-open commit જેવી જ
આ પાંચ filesમાં bump કરે છે: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` અને `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG section અને તેના i18n mirrors `develop` પર ત્યારબાદ ખોલવામાં આવે છે, તેની પ્રથમ
PR પહેલાં. સ્ક્રિપ્ટ npm dist-tagsમાં ક્યારેય ફેરફાર કરતી નથી — તેનો રિહર્સલ scratch package પર કરો.

### PR preview artifact (એક વાર build કરો, એ જ bytesને promote કરો)

`.github/workflows/preview-artifact.yml` PR headમાંથી એક production tarball build કરે છે અને
એ જ ચોક્કસ buildને validate કરે છે (#8084 slice (a)). ફક્ત same-repository PRs; કંઈપણ publish થતું નથી.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # અથવા `preview-artifact` label ઉમેરો
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Run `npm ci`, `npm run build:release`, `npm run check:pack-artifact` કરે છે, tarball pack કરે છે,
`npm run check:pack-boot` ચલાવે છે (fake secrets, ephemeral data dir), ફરીથી pack કરે છે અને
digest સમાન ન હોય તો નિષ્ફળ જાય છે, ત્યારબાદ `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) રેકોર્ડ કરે છે અને અલગ jobમાં tarballને attest કરે છે. Previewને promote કરવાનો અર્થ
એ tarball install કરવાનો છે: sourceમાંથી ક્યારેય ફરીથી build ન કરો.

### કટ (3.9.0, GO પછી)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) માં રેકોર્ડ કરવામાં આવ્યું.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` પ્રિન્ટ કરે છે.
3. dry-run દ્વારા પ્રિન્ટ કરવામાં આવતી commands વડે `origin` પર branches હાથેથી બનાવો —
   સ્ક્રિપ્ટ `origin` પર push કરવાનો ઇનકાર કરે છે. સમીક્ષા કરાયેલ develop commitનો ફરી ઉપયોગ કરવા માટે,
   પહેલાં તમારા fork સામે 3.9.0 tip પર `--execute` rehearsal ચલાવો; તે બંને SHAs પ્રિન્ટ કરે છે, અને
   એ જ commits push કરી શકાય છે:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. પ્રથમ PR આવે તે પહેલાં `stable/v3` અને `develop`ને સુરક્ષિત કરો (નિયમસેટ + મર્જ કતાર).
5. નિષ્ક્રિય વર્કફ્લો શાખાના અસ્તિત્વથી સક્રિય થાય છે: `forward-port.yml` (`stable/v3` પર push), `validate-stable-pr.yml` (`stable/v3` માટેના PRs) અને `nightly-v4-build.yml` (`develop`ના builds). Go-live પહેલાં, રિપોઝિટરી સિક્રેટ `secrets.FORWARD_PORT_TOKEN` સેટ કરો (જેથી CI forward-port PRs પર ચાલે); માલિક રિપોઝિટરી વેરિએબલ `vars.NIGHTLY_PUBLISH`ને `true` પર સેટ કરે અને npm Trusted Publishing `nightly-v4-build.yml` સ્વીકારે ત્યાં સુધી nightly publishing બંધ રહેશે. ચેનલનું નિર્ધારણ `scripts/release/dist-tag.mjs`માં થાય છે, અને `npm-publish.yml` પણ એ જ resolver વાપરે છે.
6. ચેનલો ચકાસો: `npm view omniroute dist-tags --json`માં `latest` = 3.9.0 દેખાવું જોઈએ અને v4 publish થાય ત્યાં સુધી `next` / `nightly` ન હોવા જોઈએ.
7. જરૂર પડે તો rollback કરો: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   અને `npm dist-tag add omniroute@3.8.59 latest`.

---

## રોલબૅક

જો રિલીઝમાં ગંભીર સમસ્યા હોય:

1. `gh release edit vX.Y.Z --prerelease` (તેને નવીનતમ તરીકે ચિહ્નિત ન કરે)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (માત્ર ત્યારે, જ્યારે વપરાશકર્તાઓએ તેને હજી અપનાવ્યું ન હોય)
3. અથવા: `release/vX.Y.0` પર હોટફિક્સ → પૅચ રિલીઝ `vX.Y.(Z+1)`
4. GitHub Discussions અને Discord પર તરત જ જાણ કરો

## કડક નિયમો

- ક્યારેય પણ સીધા `main` પર કમિટ કરશો નહીં
- ક્યારેય પણ `main` અથવા `release/*` બ્રાન્ચ પર `git push --force` નો ઉપયોગ કરશો નહીં
- ક્યારેય પણ Husky હૂક્સને (`--no-verify`) બાયપાસ કરશો નહીં
- ક્યારેય પણ સિક્રેટ્સ, ઓળખપત્રો અથવા `.env` ફાઇલો કમિટ કરશો નહીં
- કવરેજ ≥60/60/60/60 (સ્ટેટમેન્ટ્સ/લાઇન્સ/ફંક્શન્સ/બ્રાન્ચેસ) જાળવવું આવશ્યક છે
- `src/`, `open-sse/`, `electron/`, અથવા `bin/` માં પ્રોડક્શન કોડ બદલતી વખતે હંમેશાં ટેસ્ટ ઉમેરો અથવા અપડેટ કરો

## ઑટોમેટેડ સિંક તપાસ

PR ખોલતા પહેલાં સ્થાનિક રીતે ડૉક્સ સિંક ગાર્ડ ચલાવો:

```bash
npm run check:docs-sync
```

CI પણ આ તપાસ `.github/workflows/ci.yml` માં (લિન્ટ જોબ) ચલાવે છે.
