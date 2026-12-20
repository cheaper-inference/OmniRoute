# Release Checklist (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ఆటోమేషన్ కోసం Claude Code నైపుణ్యాలను ఉపయోగించే సరళీకృత విడుదల ప్రవాహం.
>
> **విడుదలల మధ్య queue/branch ను green గా ఉంచండి:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) చూడండి
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> దీన్ని కాలానుగుణంగా — ముఖ్యంగా ఈ checklist కి **ముందు** — అమలు చేయడం వల్ల release PR green స్థితిలో ప్రారంభమవుతుంది.

## సంక్షిప్తంగా

```bash
# 1. సంస్కరణను పెంచండి + CHANGELOG ను రూపొందించండి (skill)
/version-bump-cc patch    # లేదా minor/major

# 2. నాణ్యత తనిఖీని స్థానికంగా అమలు చేయండి
npm run check              # lint + tests
npm run test:coverage      # పూర్తి coverage gate (60/60/60/60)

# 3. Build & smoke
npm run build
npm run test:e2e           # ఐచ్ఛికం, కానీ సిఫార్సు చేయబడింది

# 4. విడుదలను రూపొందించండి (skill)
/generate-release-cc

# 5. Deploy (skill)
/deploy-vps-both-cc        # లేదా akamai-cc / local-cc

# 6. విడుదల ఆధారాలను సేకరించండి (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51 నుండి డిఫాల్ట్) — అభ్యర్థనపై staged, fallback గా direct

`npm-publish.yml`, డిఫాల్ట్గా **npm Trusted Publishing (OIDC)** ద్వారా ప్రచురిస్తుంది:
`stage-npm` job (github-hosted), ఆ run కోసం GitHub యొక్క id-token ను తక్కువకాలం చెల్లుబాటు అయ్యే npm
credential గా మార్చుతుంది — repository secrets లో దీర్ఘకాలిక npm token ఉండదు, 2FA prompt ఉండదు, provenance జతచేయబడుతుంది.
2FA ను దాటవేసే tokens ఇప్పుడు తొలగించబడుతున్నందున, ఇది npm sanctions కు bypass;
అదే సమయంలో WS1.3 guarantee ను కొనసాగిస్తూ, ప్రాజెక్ట్ v3.8.48 వరకు కలిగి ఉన్న పూర్తిగా ఆటోమేటిక్ flow ను పునరుద్ధరిస్తుంది (లీకైన token ఒక్కటే publish చేయలేడు — token అసలే లేదు).

**ఒక్కసారి చేసే setup (owner):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). ఇది ఏర్పాటయ్యే వరకు, ఆటోమేటిక్ step `ENEEDAUTH` తో విఫలమవుతుంది:
`publish_mode=staged` (క్రింద చూడండి) లేదా `direct` తో మళ్లీ dispatch చేయండి.

Publishing చేయకుండా దాని tarball మరియు install matrix ను validate చేయడానికి candidate ref పై
`dry_run=true` తో `npm-publish.yml` ను dispatch చేయండి. Run summary SHA-256 ను నమోదు చేస్తుంది.

### Staged publishing (అభ్యర్థనపై — `publish_mode=staged`)

npm-publish workflow ఇకపై నేరుగా publish చేయదు: ఇది packed tarball ను
(`check:pack-boot`) boot చేసి, ఆ తర్వాత `npm stage publish` ను అమలు చేస్తుంది — ఖచ్చితమైన bytes registry పై నిల్వ చేయబడతాయి,
**owner approve చేసే వరకు install చేయలేరు**. Human 2FA gate, proof కు ముందు కాకుండా, దాని **తర్వాత**కి మార్చబడింది.

**Workflow green అయిన తర్వాత owner flow:**

1. `npm stage list omniroute` — stage id ను కనుగొనండి (ఇది workflow summary లో కూడా ముద్రించబడుతుంది).
2. Staged bytes ను verify చేయండి (సిఫార్సు చేయబడింది): `npm stage download <id>` అమలు చేసి, తర్వాత
   downloaded tarball ను temp prefix లో install చేసి boot చేయండి (`npm run check:pack-boot` CI లో pack→install→boot verdict ను ఆటోమేట్ చేస్తుంది).
3. `npm stage approve <id>` — 2FA prompt నే publish. `npm stage reject <id>` discard చేస్తుంది.
4. Post-publish net: v3.8.49 plan లోని WS1.4 అయిన post-publish verifier, public registry నుండి
   published version ను clean container లో install చేసి boot చేస్తుంది.

**Emergency fallback:** `workflow_dispatch` తో `publish_mode=direct` ఉపయోగిస్తే legacy immediate `npm publish` పునరుద్ధరించబడుతుంది
(staging లోనే సమస్య ఉన్నప్పుడు మాత్రమే ఉపయోగించండి; కారణాన్ని నమోదు చేయండి).

**ఒక్కసారి చేసే hardening (owner, npmjs.com):** `omniroute` కోసం Trusted Publisher ను
stage-only mode లో configure చేయండి, తద్వారా లీకైన దీర్ఘకాలిక token ఎక్కడి నుంచైనా నేరుగా
`npm publish` చేయలేడు — CI కేవలం stage చేయగలదు; owner యొక్క 2FA మాత్రమే releases చేస్తుంది.

**Broken-artifact playbook (మార్పులేదు):** డిఫాల్ట్ reflex గా
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ఉపయోగించండి
(నిమిషాల్లో పూర్తవుతుంది, తిరిగి మార్చవచ్చు); 72h/no-dependents
window లో మాత్రమే `npm unpublish` ఉపయోగించండి, మొదటి చర్యగా ఎప్పుడూ కాదు. Docker: version tag ను ఎప్పుడూ rewrite చేయవద్దు — rollback అంటే `latest` ను చివరిగా సరిగా ఉన్న digest కు మళ్లీ point చేయడం.

**Docker Hub `latest` (ప్రతి stable SemVer publish లో తప్పనిసరి):** `docker-publish`
workflow **రెండింటినీ** tag చేయాలి: `X.Y.Z` మరియు, `should-promote-latest.sh` ఇది అత్యున్నత stable SemVer అని అంగీకరించినప్పుడు, `:latest`
ను అదే digest తో tag చేయాలి. Job తర్వాత: Hub `latest` digest కొత్త SemVer digest కు సమానంగా ఉండాలి మరియు `last_updated` మారి ఉండాలి. Git లో మాత్రమే ఉన్న fixes గురించి release notes మాట్లాడుతున్నప్పుడు, `:latest` ను పాత build పై ఉంచవద్దు. Compose quickstarts `:latest` ను ఉపయోగిస్తాయి; GitOps `X.Y.Z` ను pin చేస్తూనే ఉండాలి. [Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) మరియు #10317 చూడండి.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub repository ని namespaces మధ్య తరలించలేడు, కాబట్టి `diegosouzapw/omniroute` తన pull history ని అలాగే ఉంచుతుంది మరియు ప్రతి release లో `docker-publish` యొక్క `mirror-org-dockerhub` job, విడుదలైన ప్రతి version ను (మరియు promote చేసినప్పుడు `:latest` ను) `ghcr.io/cheaper-inference/omniroute` నుండి organization repository కి కాపీ చేస్తుంది. దీనికి `DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets అవసరం; అవి లేకపోతే job "Docker Hub org
mirror skipped" warning తో green గా ఉంటుంది మరియు ఇతర registries సాధారణంగా publish అవుతాయి. అక్కడ విడుదలైన version ను తర్వాత publish చేయడానికి, **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** ను `version=X.Y.Z` తో (మరియు అత్యున్నత stable version కోసం `promote_latest` తో) అమలు చేయండి: ఇది existing images ను కాపీ చేస్తుంది, rebuild చేయదు. ఆ repository యొక్క Docker Hub overview ను చేతితో సెట్ చేయాలి:
దాన్ని సవరించే API Organization Access Tokens ను తిరస్కరిస్తుంది.

అదే workflow ప్రతి release ను legacy GHCR package
`ghcr.io/diegosouzapw/omniroute` కు కూడా 2027-06-30 వరకు కాపీ చేస్తుంది, కాబట్టి దానికి pin చేసిన installs అప్డేట్ అవుతూనే ఉంటాయి;
దాని index లో "moved to `ghcr.io/cheaper-inference/omniroute`" description ఉంటుంది. దీనికి
`GHCR_LEGACY_TOKEN` secret అవసరం (`diegosouzapw` యొక్క `write:packages` తో కూడిన
classic personal access token); అది లేకపోతే ఆ job "Legacy GHCR mirror skipped" warning తో skip అవుతుంది.

## హాట్ఫిక్స్ ఫాస్ట్-లేన్ (లేబుల్ `hotfix`)

`hotfix` లేబుల్ ఉన్న PR, భారీ CI మ్యాట్రిక్స్ను (9-షార్డ్ E2E, coverage ratchet,
quality-gate, quality-extended) దాటవేసి, వేగవంతమైన, అధిక-సిగ్నల్ గేట్లను కొనసాగిస్తుంది: build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
మరియు tarball boot-smoke (`check:pack-boot`). లక్ష్యం: సుమారు 33 నిమిషాల బదులుగా ≤15 నిమిషాల్లో green స్థితి.

**ప్రవేశ విధానం — నాలుగూ తప్పనిసరి (Chromium/VS Code/Node అత్యవసర లేన్ల నమూనా ఆధారంగా):**

1. **తీవ్రత**: production పనిచేయడం లేదు — ప్రచురించబడిన artifact boot సమయంలో క్రాష్ అవుతోంది / security fix అవసరం / releaseను ఉపయోగించే ప్రతి వినియోగదారు ప్రభావితమయ్యారు. "ముఖ్యమైనది" అంటే "పనిచేయడం లేదు" కాదు.
2. **అధికారం**: repository owner మాత్రమే `hotfix` లేబుల్ను వర్తింపజేస్తారు. లేబుల్నే ఆమోదంగా పరిగణించాలి — campaign PRపై ఎప్పుడూ స్వయంగా వర్తింపజేయకండి.
3. **ఆధారం**: PR bodyలో, గతంలో పూర్తిగా-greenగా ఉన్న heavy runకు (దాటవేయబడిన jobs మళ్లీ validate చేసే suite) లింక్తో పాటు, fixకు సంబంధించిన స్వంత failing-then-passing testకు లింక్ ఉండాలి.
4. **పరిధి**: cherry-pick-only — కనిష్ట fix మాత్రమే, refactors లేదా తోడు మార్పులు ఉండకూడదు.

దాటవేయబడిన coverage/ratchet surface, release branchలో జరిగే తదుపరి పూర్తి run ద్వారా (continuous release-green) మళ్లీ validate చేయబడుతుంది — ఈ lane WAITINGను మాత్రమే దాటవేస్తుంది, validationను ఎప్పుడూ కాదు.
Tests-only diffs (`tests/` కింద ఉన్న అన్ని files, `tests/e2e/` కింద ఏవీ లేకుండా) ఏ లేబుల్ లేకుండానే E2E మ్యాట్రిక్స్ను స్వయంచాలకంగా దాటవేస్తాయి.

## వివరణాత్మక చెక్లిస్ట్

### Releaseకు ముందు

- [ ] ఈ releaseకు లక్ష్యంగా ఉన్న అన్ని PRలు `release/vX.Y.0`లో merge చేయబడ్డాయి
- [ ] ఈ versionకు సంబంధించిన అన్ని open Linear/issue అంశాలు మూసివేయబడ్డాయి లేదా తదుపరి milestoneకు తరలించబడ్డాయి
- [ ] `release/vX.Y.0` branchపై CI greenగా ఉంది
- [ ] కోడ్లో `TODO(release)` markers లేవు: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker base image తాజాగా ఉంది (ప్రస్తుతం `node:24.15.0-trixie-slim`)

### Version & Changelog

- [ ] `/version-bump-cc <patch|minor|major>` అమలు చేయండి (Claude Code skill)
  - `package.json`, `electron/package.json` versionలను పెంచుతుంది
  - చివరి tag నుంచి ఉన్న git commits ఆధారంగా `CHANGELOG.md`ను మళ్లీ రూపొందిస్తుంది
  - README.md badgesను నవీకరిస్తుంది
- [ ] CHANGELOG.mdను మాన్యువల్గా సమీక్షించి, అవసరమైతే commit messagesను శుభ్రపరచండి
- [ ] `CHANGELOG.md`లోని తాజా semver విభాగం `package.json` versionకు సమానంగా ఉందని నిర్ధారించండి
- [ ] రాబోయే పనుల కోసం `## [Unreleased]`ను మొదటి changelog విభాగంగా ఉంచండి
- [ ] `docs/openapi.yaml` → `info.version` తప్పనిసరిగా `package.json` versionకు సమానంగా ఉండాలి

### Code Quality

- [ ] `npm run lint` — 0 errors (warnings ముందే ఉన్నవే)
- [ ] `npm run typecheck:core` — ఎటువంటి సమస్యలు లేవు
- [ ] `npm run typecheck:noimplicit:core` — ఎటువంటి సమస్యలు లేవు (strict)
- [ ] `npm run check:cycles:ratchet` — frozen `metrics.cycles` ceilingలోపు ఉండాలి (bare `check:cycles` ఏ cycle ఉన్నా 1తో exit అవుతుంది, #15281)
- [ ] `npm run check:any-budget:t11` — budgetలోపు ఉండాలి
- [ ] `npm run check:route-validation:t06` — ఎటువంటి సమస్యలు లేవు
- [ ] `npm run check:node-runtime` — supported runtime floor చేరాలి (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts`లోని `SUPPORTED_NODE_RANGE` ప్రకారం; `package.json`లోని `engines`తో అనుగుణంగా)

### Testing

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 సంతృప్తి చెందాలి (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (మార్పులు DB / handlersను తాకితే)
- [ ] `npm run test:combo:matrix` — pass (combo strategy matrix: అన్ని 22 public routing strategies ఎంపిక నిర్ణయాలను deterministically నిరూపిస్తుంది; combo routing, strategy resolution లేదా fallback logicను మార్చినప్పుడు అమలు చేయండి)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **ఐచ్ఛికం/మాన్యువల్** (gated real-upstream smoke; VPS `root@192.168.0.15` నుంచి read-only DB snapshotను source చేస్తుంది; నిజమైన providersను తాకుతుంది, credits ఖర్చవుతాయి; CIలో ఎప్పుడూ అమలు కాదు; gate లేకపోతే సాఫీగా skip అవుతుంది)
- [ ] `npm run test:combo:live:vps` — **ఐచ్ఛికం/మాన్యువల్** (Phase-3 VPS live smoke: plain Node ESM ద్వారా live `.15` serverపై 7 HTTP scenarios; `ssh root@192.168.0.15` అవసరం; `__live_test__*` combosను మాత్రమే సృష్టించి తొలగిస్తుంది; నిజమైన providersను తాకుతుంది; CIలో ఎప్పుడూ అమలు కాదు)
- [ ] `npm run test:e2e` — pass (UI మార్పులు)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A మార్పులు)
- [ ] `npm run test:ecosystem` — pass

### Hooks (Husky ద్వారా ధృవీకరించబడినవి)

Husky hooks `.husky/`లో ఉంటాయి మరియు git operations సమయంలో స్వయంచాలకంగా అమలవుతాయి.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** వేగవంతమైన deterministic gates — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13న సక్రియం చేయబడింది). ఉద్దేశపూర్వకంగా `test:unit`ను మినహాయిస్తుంది (నెమ్మదిగా ఉంటుంది; CI `test-unit` job ద్వారా కవర్ చేయబడుతుంది).
  - release branchesను push చేయడానికి ముందు `npm run test:unit`ను మాన్యువల్గా అమలు చేయండి.

Hook విఫలమైతే: underlying issueను పరిష్కరించండి, `--no-verify`తో దాటవేయకండి.

### Conventional Commits

Releaseకు సంబంధించిన అన్ని commits `type(scope): subject` formatను అనుసరించాలి.

**చెల్లుబాటు అయ్యే types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**చెల్లుబాటు అయ్యే scopes:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Breaking changes: `BREAKING CHANGE:` footerను జోడించండి లేదా scope తర్వాత `!` ఉంచండి (ఉదా. `feat(api)!: drop /v0`).

### Documentation

- [ ] `npm run check:docs-sync` విజయవంతంగా పూర్తవుతుంది (pre-commit ద్వారా స్వయంచాలకంగా అమలు అవుతుంది)
- [ ] `npm run check:docs-all` విజయవంతంగా పూర్తవుతుంది. దీని సూచనాత్మక `check:deprecated-versions` OmniRouteకు స్పష్టంగా ఆపాదించిన సంచికలను (3.6.x మరియు అంతకంటే పాతవి) గుర్తిస్తుంది, తేదీలను విస్మరిస్తుంది.
- [ ] `npm run check:env-doc-sync` 0తో నిష్క్రమిస్తుంది — కోడ్ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ఒప్పందం సమగ్రంగా ఉంది
- [ ] `npm run check:doc-links` 0తో నిష్క్రమిస్తుంది — పునర్వ్యవస్థీకరణ తర్వాత అంతర్గత markdown సూచనలు విరిగిపోలేదు
- [ ] `docs/architecture/ARCHITECTURE.md` నిల్వ/రన్టైమ్లో వచ్చిన మార్పుల కోసం సమీక్షించబడింది
- [ ] `docs/guides/TROUBLESHOOTING.md` env var మరియు ఆపరేషనల్ మార్పుల కోసం సమీక్షించబడింది
- [ ] `.env.example` మారితే: `docs/reference/ENVIRONMENT.md` నవీకరించబడింది
- [ ] కొత్త ఫీచర్కు UI ఉంటే: `docs/guides/USER_GUIDE.md`లో దాని ప్రస్తావన ఉంది
- [ ] కొత్త ఫీచర్కు API ఉంటే: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` నవీకరించబడ్డాయి
- [ ] కొత్త ఫీచర్ ఒక మాడ్యూల్ అయితే: ప్రత్యేకమైన `docs/<MODULE>.md` ఉంది
- [ ] బ్రేకింగ్ మార్పు అయితే: `docs/guides/TROUBLESHOOTING.md`లో మైగ్రేషన్ గమనిక ఉంది

### i18n

- [ ] `npm run i18n:check` 0తో నిష్క్రమిస్తుంది — అనువాద స్థితి (`.i18n-state.json`) మూల docsతో సమకాలీకరించబడి ఉంది (కఠిన మోడ్లో మార్పు చెందిన మూలాలు లేవు; చివరి నిమిషం doc సవరణలకు warn-mode సూచన ఆమోదయోగ్యం, అయితే ట్యాగ్ చేయడానికి ముందు ఇది 0గా ఉండాలి)
- [ ] `npm run i18n:check-ui-coverage` 0తో నిష్క్రమిస్తుంది — ప్రతి UI locale కనీసం 80% కవరేజ్ స్థాయిలో ఉంది
- [ ] `npm run i18n:sync-ui:dry` మొత్తం 66 లక్ష్య localeలలో 0 మిస్సింగ్ కీలను నివేదిస్తుంది (`en` మూలం మినహా ప్రతి locale)
- [ ] మూల ఇంగ్లీష్ docs మారితే, ట్యాగ్ చేయడానికి ముందు `npm run i18n:run` అమలు చేయండి (`.env`లో `OMNIROUTE_TRANSLATION_API_KEY` అవసరం)
- [ ] అనువాద సహకారాలను చిన్నవైతే తదుపరి విడుదలకు వాయిదా వేయవచ్చు (దీనిని CHANGELOGలో నమోదు చేయండి)

### డేటాబేస్ మైగ్రేషన్లు

- [ ] `src/lib/db/migrations/`లో కొత్త ఫైళ్లు ఉంటే:
  - [ ] ప్రతి మైగ్రేషన్ idempotentగా ఉంది (`CREATE TABLE IF NOT EXISTS`, మొదలైనవి)
  - [ ] మైగ్రేషన్లు transactionsలో చుట్టబడ్డాయి
  - [ ] సరిగ్గా సంఖ్యీకరించబడ్డాయి (క్రమంలో ఖాళీలు లేవు)
- [ ] కొత్త ఇన్స్టాల్పై పరీక్షించండి: `~/.omniroute/omniroute.db`ను తొలగించి `npm run dev` అమలు చేయండి
- [ ] ఉన్న ఇన్స్టాల్పై పరీక్షించండి: DB బ్యాకప్ తీసుకుని, మైగ్రేషన్ అమలు చేసి, schemaను ధృవీకరించండి
- [ ] పట్టికలను తిరిగి రాస్తే WAL ఫైళ్లు (`-wal`, `-shm`) సరిగ్గా నిర్వహించబడుతున్నాయి

### Provider కేటలాగ్ (Zod-ధృవీకరించబడినది)

- [ ] `src/shared/constants/providers.ts` Zod schema లోడ్ సమయంలో చెల్లుబాటు అవుతుంది
  - [ ] అన్ని providersకు అవసరమైన ఫీల్డ్లు ఉన్నాయి (`id`, `label`, `kind`, మొదలైనవి)
  - [ ] కొత్త ఉచిత providers కోసం `freeNote` అందించబడింది
  - [ ] OAuth providersకు `src/lib/oauth/constants/oauth.ts`లో `oauthConfig` నమోదు చేయబడింది
- [ ] కొత్త provider జోడిస్తే: `open-sse/executors/`లో సంబంధిత executor ఉంది
- [ ] OpenAI కాని format అయితే: `open-sse/translator/`లో translator ఉంది
- [ ] `open-sse/config/providerRegistry.ts`లో models నమోదు చేయబడ్డాయి
- [ ] provider classification మరియు routingను `tests/unit/`లోని unit tests కవర్ చేస్తున్నాయి

### డెస్క్టాప్ (Electron)

`electron/` మారితే:

- [ ] `npm run electron:smoke:packaged` విజయవంతంగా పూర్తవుతుంది
- [ ] కనీసం వీటిలో ఒకదానికి builds పరీక్షించబడ్డాయి: `:win`, `:mac`, `:linux`
- [ ] కోడ్ సైనింగ్ సర్టిఫికెట్లు గడువు ముగియలేదు (సైనింగ్ చేస్తే)
- [ ] `electron/package.json` సంచిక root `package.json`తో సరిపోతుంది
- [ ] విడుదల చేస్తే auto-update channel pointer `stable` నవీకరించబడింది

### Build లేఅవుట్

రిపాజిటరీ మూడు ప్రత్యేక output directoriesను ఉపయోగిస్తుంది — వాటిని ఎప్పుడూ కలపకండి:

| Directory | Purpose                                                                  | Tracked?          |
| --------- | ------------------------------------------------------------------------ | ----------------- |
| `src/`    | అప్లికేషన్ source (TypeScript / TSX)                                     | అవును             |
| `.build/` | Build మధ్యంతర ఫైళ్లు — `next build` output (`distDir`)                   | కాదు (gitignored) |
| `dist/`   | పంపిణీ చేయదగిన npm bundle — `assembleStandalone` ద్వారా సమీకరించబడుతుంది | కాదు (gitignored) |

> **ఆపరేటర్ గమనిక:** రిమోట్ VPS image directory ఇప్పటికీ `/usr/lib/node_modules/omniroute/app/`గానే ఉంది.
> ఇన్-రిపో build output మాత్రమే (`app/` → `dist/`) తరలించబడింది. Deploy skills
> `dist/`లోని కంటెంట్ను రిమోట్ `app/` directoryలోకి rsync చేస్తాయి — VPS path మార్పులు అవసరం లేదు.

**ఒకే-build ప్రవాహం:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deploy కోసం `npm run build` తర్వాత ప్రత్యేకంగా `npm run build:cli` అమలు చేయవద్దు — ఒకే ఆదేశంలో clean rebuild + sentinel చేసే `npm run build:release` ఉపయోగించండి.

### Artifact ధృవీకరణ

- [ ] `npm run build:release` విజయవంతంగా పూర్తవుతుంది మరియు `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact`లో ఎలాంటి సమస్యలు లేవు — `app.__qa_backup`, `scripts/scratch`, `package-lock.json` లేదా ఇతర స్థానిక అవశేషాలు లేవు
- [ ] build తర్వాత `dist/server.js` ఉంది
- [ ] ఐచ్ఛిక స్థానిక packaged-runtime smoke: `npm run dev:candidate -- build` తర్వాత `npm run dev:candidate -- validate`, వేరుచేసిన `DATA_DIR`పై packed tarballను boot చేసి `/api/health` + `/v1/models`ను తనిఖీ చేస్తుంది ([Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) చూడండి)

### ట్యాగింగ్ & విడుదల

- [ ] `/generate-release-cc` (Claude Code skill) అమలు చేయండి:
  - `vX.Y.Z` ట్యాగ్ను సృష్టిస్తుంది
  - ట్యాగ్ మరియు branchను push చేస్తుంది
  - changelog bodyతో GitHub Releaseను తెరుస్తుంది
  - Electron installersను జతచేస్తుంది (build చేసి ఉంటే)
- [ ] లేదా మాన్యువల్గా:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills lightweight rsync flowను ఉపయోగిస్తాయి — `npm pack` లేదు, `npm i -g` లేదు:

- [ ] లక్ష్యానికి సరిపోలే deploy skill ఉపయోగించండి:
  - `/deploy-vps-local-cc` — స్థానిక VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — రెండూ
- [ ] Deploy చేయడానికి ముందు, `dist/BUILD_SHA` == `git rev-parse --short HEAD` అని నిర్ధారించండి
- [ ] `node_modules` నిజమైనదిగా ఉన్న చోట build తప్పనిసరిగా అమలు కావాలి (ప్రధాన checkout లేదా `npm ci` చేసిన worktree — symlink చేయబడిన worktree కాదు)
- [ ] Deploy చేసిన instanceను smoke test చేయండి:
  - `/dashboard/health` తెరవండి → version string releaseకు సరిపోతుందో తనిఖీ చేయండి
  - తెలిసిన providerకు `/v1/chat/completions` request పంపండి
  - `/api/monitoring/health` `CLOSED` circuit breakersను తిరిగి ఇస్తుందో నిర్ధారించండి
  - MCP transports స్పందిస్తున్నాయని నిర్ధారించండి (`/mcp` HTTP, `/mcp-sse` SSE)

### విడుదల తర్వాత

- [ ] `/capture-release-evidences-cc` (Claude Code skill) అమలు చేయండి
  - కొత్త ఫీచర్ల WebP screenshots/recordings సేకరిస్తుంది
  - వాటిని release notes / blog postకు జతచేస్తుంది
- [ ] విడుదల ప్రకటనతో GitHub Discussions / Discordను నవీకరించండి
- [ ] తదుపరి version కోసం milestone తెరవండి
- [ ] ముఖ్యమైనదైతే: discussionను pin చేయండి లేదా in-app banner కోసం `news.json`లో పోస్ట్ చేయండి

### Radar పబ్లిక్-లాంచ్ గేట్

Radar announcement ఉద్దేశపూర్వకంగా `active: false`తో commit చేయబడింది. దిగువ ప్రతి అంశానికి ఆధారం నమోదు చేసిన తర్వాత activation ప్రత్యేక మార్పుగా చేయాలి:

- [ ] అన్ని stacked Radar PRలు merge చేయబడి, release-tip CI greenగా ఉంది
- [ ] Deploy చేసి, Radar screens defaultగా కనిపిస్తున్నాయని మరియు opt-in వరకు feed sync idleగా ఉంటుందని నిర్ధారించండి
- [ ] పేరుతో పేర్కొన్న Radar hostపై `GET /planos`, `/termos`, `/privacidade`, మరియు `/reembolso`ను smoke test చేయండి
- [ ] operator identity/contact/address మరియు owner-approved legal reviewను private serviceలో నమోదు చేయండి
- [ ] Stripe Checkout మరియు signed webhookను test modeలో మాత్రమే పరీక్షించండి
- [ ] ఆమోదించబడిన sender/domainతో ఒక encrypted transactional-email deliveryని పరీక్షించండి
- [ ] backup restore మరియు ఒక supervised, budget-capped research runను నిరూపించండి
- [ ] donation evidenceను స్వీకరించే ముందు BRL/PIX review policyకి ఆమోదం పొందండి
- [ ] మునుపటి gates పూర్తైన తర్వాత మాత్రమే public Checkoutను enable చేసి, కొత్త `news.json` IDని activate చేయండి
- [ ] Home banner localized copyని ఉపయోగిస్తుందని మరియు పాత ID dismiss చేసిన తర్వాత కొత్త ID మళ్లీ కనిపిస్తుందని నిర్ధారించండి

## Embedded Services స్మోక్ (v3.8.4+)

Embedded services మార్పులను కలిగి ఉన్న ఏ విడుదలనైనా షిప్ చేయడానికి ముందు, ఈ అంశాలను ధృవీకరించండి:

### కొత్త DB బూట్ (మైగ్రేషన్ ఢీకొనుళ్లను గుర్తిస్తుంది — v3.8.4 హాట్ఫిక్స్ తర్వాత జోడించబడింది)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — బూట్ కోసం 10 సెకన్లు వేచి ఉండండి
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` ను రిటర్న్ చేస్తుంది (404 కాదు, 500 కాదు). మైగ్రేషన్ `071_services.sql` వర్తించిందని + వరుస seed చేయబడిందని నిర్ధారిస్తుంది.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 వరుసలను రిటర్న్ చేస్తుంది.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 వరుసలను రిటర్న్ చేస్తుంది (`070_webhooks_kind_metadata.sql` వర్తించిందని ధృవీకరిస్తుంది).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` విజయవంతంగా పూర్తవుతుంది — భవిష్యత్ ఢీకొనుళ్లకు రక్షణ కల్పిస్తుంది.

### 9Router

- [ ] `POST /api/services/9router/install` 2 నిమిషాల్లోపు `installedVersion` తో 200 ను రిటర్న్ చేస్తుంది
- [ ] `POST /api/services/9router/start` 30 సెకన్లలోపు 200 మరియు `state: "running"` ను రిటర్న్ చేస్తుంది
- [ ] `GET /api/services/9router/status` `health: "healthy"` ను రిపోర్ట్ చేస్తుంది
- [ ] `"model": "9router/auto/..."` తో `POST /v1/chat/completions` 200 ను రిటర్న్ చేస్తుంది (9Router ద్వారా ఎండ్-టు-ఎండ్ రూటింగ్)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` ప్రాక్సీలో 9Router స్థానిక UIని రెండర్ చేస్తుంది (నేరుగా `127.0.0.1:port` iframe కాదు)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` ను రిటర్న్ చేస్తుంది మరియు సర్వీస్ సక్రమంగా పునఃప్రారంభమవుతుంది
- [ ] `POST /api/services/9router/stop` 200 మరియు `state: "stopped"` ను రిటర్న్ చేస్తుంది
- [ ] `GET /api/services/9router/logs?tail=50` ఇటీవలి పంక్తులను కలిగి ఉన్న `snapshot` ఈవెంట్తో SSE స్ట్రీమ్ను రిటర్న్ చేస్తుంది
- [ ] `PATH` లో `npm` లేని వాతావరణంలో ఇన్స్టాల్ చేస్తే, స్నేహపూర్వక (స్టాక్-ట్రేస్ లేని) లోప సందేశంతో 500 ను రిటర్న్ చేస్తుంది

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 నిమిషాల్లోపు 200 ను రిటర్న్ చేస్తుంది
- [ ] `POST /api/services/cliproxy/start` 30 సెకన్లలోపు 200 మరియు `state: "running"` ను రిటర్న్ చేస్తుంది
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` ను రిపోర్ట్ చేస్తుంది
- [ ] `POST /api/services/cliproxy/stop` 200 మరియు `state: "stopped"` ను రిటర్న్ చేస్తుంది
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE స్ట్రీమ్ను రిటర్న్ చేస్తుంది

### భద్రతా రిగ్రెషన్

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` ను రిటర్న్ చేస్తుంది
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` ను రిటర్న్ చేస్తుంది
- [ ] `/api/services/*` నుండి వచ్చే లోప ప్రతిస్పందనల్లో `err.stack` లేదా సంపూర్ణ ఫైల్ పాత్లు ఉండవు

## v3.8.0+ తనిఖీలు

ఏదైనా v3.8.x విడుదలను షిప్ చేయడానికి ముందు, ఈ అదనపు అంశాలను ధృవీకరించండి:

- [ ] `omniroute --tray` macOSలో బూట్ అవుతుంది (`~/.omniroute/runtime/` లో systray2 ఇన్స్టాల్ చేయబడింది)
- [ ] `omniroute --tray` Linuxలో బూట్ అవుతుంది (DISPLAY అవసరం; సెట్ చేయకపోతే సక్రమమైన లోపం)
- [ ] `omniroute --tray` Windowsలో బూట్ అవుతుంది (PowerShell NotifyIcon, అదనపు బైనరీలు అవసరం లేదు)
- [ ] `omniroute config tray enable` ఆటోస్టార్ట్ ఎంట్రీని సృష్టిస్తుంది; disable దాన్ని తొలగిస్తుంది
- [ ] `npm install -g omniroute@<this-version>` fatal exit లేకుండా postinstallను అమలు చేస్తుంది
- [ ] అప్డేట్ మార్గం optional depsను ఉంచుతుంది: `omniroute update --apply` మరియు auto-updater
      `npm install -g … --include=optional` ను అమలు చేస్తాయి, తద్వారా `optionalDependencies` (better-sqlite3,
      keytar, tls-client, మరియు llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) అప్డేట్లోనూ నిలిచి ఉంటాయి. ultra `modelPath` SLM tierకు
      tinybert model కూడా అవసరం; ఇది మొదటిసారి ఉపయోగించినప్పుడు `${DATA_DIR}/models/llmlingua` కు స్వయంచాలకంగా డౌన్లోడ్ అవుతుంది. Postinstall
      (`scripts/build/colocateOptionals.mjs`) తర్వాత SLM optional closureను
      `dist/node_modules` లోకి సహస్థానపరుస్తుంది, తద్వారా worker ఒకే `@huggingface/transformers` ^4.2.0
      instanceను పరిష్కరిస్తుంది — standalone trace bundles transformersను మాత్రమే bundle చేస్తాయి, dynamicగా import చేయబడిన optionalsను కాదు; కాబట్టి ఇది లేకపోతే worker rootలోని transformersకు వ్యతిరేకంగా llmlingua-2ను లోడ్ చేస్తుంది మరియు SLM tier నిశ్శబ్దంగా fail-open అవుతుంది.
- [ ] `.env` లేకపోయినా `omniroute status` పనిచేస్తుంది (CLI token path, loopback మాత్రమే)
- [ ] `curl http://localhost:20128/api/shutdown` 401 ను రిటర్న్ చేస్తుంది (ఎల్లప్పుడూ రక్షించబడిన route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 ను రిటర్న్ చేస్తుంది (loopback guard)
- [ ] మొదటి రన్లో SQLite runtime `bundled` కు resolve అవుతుంది (ప్లాట్ఫారమ్కు చెల్లుబాటు అయ్యే bundled binary)
- [ ] `node_modules/better-sqlite3` తొలగించినప్పుడు SQLite runtime `runtime` కు fallback అవుతుంది
- [ ] Smart MCP filter నిజమైన `playwright-mcp browser_snapshot` outputను కంప్రెస్ చేస్తుంది (≥50% తగ్గింపు)
- [ ] మొత్తం 10 `skills/omniroute*/SKILL.md` ఫైల్లను raw GitHub URL ద్వారా పబ్లిక్గా fetch చేయవచ్చు
- [ ] కొత్త setupలో Onboarding wizard "How It Works" tier tour దశను చూపిస్తుంది
- [ ] Home dashboard tier coverage widget configured/active లెక్కలను చూపిస్తుంది

---

## 3.9.0 LTS కట్ (3.8.58లో రిహార్సల్ చేయబడింది)

v3.8.59 తర్వాతి వెర్షన్ 3.9.0 అవుతుంది, దాని టిప్ రెండు దీర్ఘకాలిక బ్రాంచ్లుగా మారుతుంది:
`stable/v3` (v3 LTS లైన్, npm `latest`) మరియు `develop` (v4, 4.0.0కు పెంచబడుతుంది, npm
`nightly`). బ్రాంచ్/ఛానల్ మోడల్, ఫార్వర్డ్-పోర్ట్ మరియు లేబుళ్లు
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md)లో ఉన్నాయి; ప్రణాళిక [ROADMAP](../../ROADMAP.md)లో
(Phase 3) ఉంది. కట్ ఒక్కసారి మాత్రమే అమలవుతుంది;
3.8.58 ఒక ఫోర్క్పై దీన్ని మొదటి నుండి చివరి వరకు రిహార్సల్ చేస్తుంది, మరియు 3.8.59
[GO/NO-GO checklist](./LTS_GO_NO_GO.md)తో ముగుస్తుంది.

### డ్రై-రన్ (చదవడానికి మాత్రమే, ఎప్పుడైనా సురక్షితం)

```bash
npm run release:dry-run-lts-cut                       # వాస్తవ కట్: HEAD నుంచి 3.9.0, మునుపటి ట్యాగ్ v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # సోర్స్ కమిట్ను స్థిరపరచండి
```

`scripts/release/dry-run-lts-cut.mjs` ఏదీ అమలు చేయదు: ఇది git మరియు `gh`ను చదివి
మొత్తం క్రమాన్ని ప్రింట్ చేస్తుంది — ముందస్తు షరతులు (సోర్స్ పరిష్కరించబడటం, సోర్స్ రిపాజిటరీలో
పూర్తి చరిత్ర ఉండటం — shallow clone ద్వారా `stable/v3`ను push చేయలేరు, graft చేసిన
మొదటి parent వద్ద receiving side packను తిరస్కరిస్తుంది, కాబట్టి పూర్తి clone నుంచి కట్ చేయండి లేదా
ముందుగా `git fetch --unshallow origin` అమలు చేయండి — మునుపటి ట్యాగ్ ఉండటం,
`package.json` లక్ష్య వెర్షన్ కావడం, `release-freeze` issue తెరిచి ఉండటం, ఇప్పటికే ఉన్న release branchపై
తెరిచి ఉన్న `Release branch not green` issue ఏదీ లేకపోవడం
— లేని branch `?` unknownగా నివేదించబడుతుంది, ఎప్పుడూ greenగా కాదు — omni-queue release PRలను
ల్యాండ్ చేయడం (G11: `config/merge-queue/config.json` చెల్లుబాటు కావాలి, దాని
`bases` release branchను నిర్వహించాలి, `mode` `live` కావాలి, దాని లేబుల్ ఉండాలి), `release/*` ruleset
deletion మరియు force-pushను ఇంకా నిరోధించడం, అలాగే
`stable/v3` మరియు `develop` ఇంకా ఉనికిలో లేకపోవడం), రెండు branch దశలు, dormant-workflow
triggers మరియు `if:` conditions ఏవి true అవుతాయో (మరియు ఏవి repository variable ద్వారా
గేటు చేయబడతాయో లేదా canonical repositoryకి పిన్ చేయబడతాయో), ఊహించిన dist-tags (`latest` → 3.9.0,
`next` మరియు `nightly` ఖాళీగా ఉండటం), అలాగే rollback. Exit `0` = `RESULT: READY`,
`1` = నిరోధించే ముందస్తు షరతు విఫలమైంది (`✗`), `2` = వినియోగ లోపం.
`--advisory <id,...>` ఒక checkను హెచ్చరికగా (`!`) తగ్గిస్తుంది, కానీ దాన్ని దాచదు.

3.9.0 release freeze ఇంకా తెరిచి ఉన్నప్పుడే వాస్తవ కట్ యొక్క dry-runను అమలు చేయండి — tag తర్వాత,
Phase 12c freezeను ఎత్తే ముందు branches సృష్టించబడతాయి.

### 3.8.58 రిహార్సల్ (ఫోర్క్లో మాత్రమే)

```bash
# 1. రిహార్సల్ పారామీటర్లతో ప్రస్తుత tipపై dry-run
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remoteకు వ్యతిరేకంగా అమలు చేయండి (origin, లేదా canonical
#    repository URL కలిగిన ఏ remote అయినా తిరస్కరించబడుతుంది; ప్రతి దశ terminalలో నిర్ధారణ అడుగుతుంది)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. ఫోర్క్లో dormant workflowsను అమలు చేసి పరీక్షించండి (dry-run canonical-repository
#    pinను నివేదించిన చోట workflow_dispatch), తర్వాత rollback చేయండి
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit git plumbingతో రూపొందించబడుతుంది (working treeను తాకదు), మరియు cycle-open commitలో
పెంచబడే అదే ఐదు ఫైళ్లను పెంచుతుంది: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` మరియు `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG విభాగం మరియు దాని i18n mirrors తర్వాత `develop`లో తెరవబడతాయి, దాని మొదటి
PRకు ముందు. స్క్రిప్ట్ npm dist-tagsను ఎప్పుడూ మార్చదు — వాటిని scratch packageపై రిహార్సల్ చేయండి.

### PR ప్రివ్యూ ఆర్టిఫాక్ట్ (ఒక్కసారి build చేసి, అదే bytesను promote చేయండి)

`.github/workflows/preview-artifact.yml` ఒక PR head నుంచి ఒక production tarballను build చేసి,
అదే buildను ధృవీకరిస్తుంది (#8084 slice (a)). ఒకే repositoryలోని PRలకు మాత్రమే; ఏదీ publish చేయబడదు.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # లేదా `preview-artifact` labelను జోడించండి
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # ప్రివ్యూ ఇన్స్టాల్
```

Run `npm ci`, `npm run build:release`, `npm run check:pack-artifact`ను అమలు చేసి, tarballను
pack చేస్తుంది, `npm run check:pack-boot`ను అమలు చేస్తుంది (నకిలీ secrets, తాత్కాలిక data dir),
మళ్లీ re-pack చేసి digest ఒకేలా లేకపోతే విఫలమవుతుంది, తర్వాత `artifact-identity.json`ను నమోదు చేస్తుంది
(head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) మరియు ప్రత్యేక jobలో tarballకు attestation ఇస్తుంది. ప్రివ్యూను
promote చేయడం అంటే ఆ tarballను ఇన్స్టాల్ చేయడం: source నుంచి ఎప్పుడూ మళ్లీ build చేయకండి.

### కట్ (3.9.0, GO తర్వాత)

1. GOను [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md)లో నమోదు చేయండి.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY`ను ప్రింట్ చేస్తుంది.
3. dry-run ప్రింట్ చేసే commandsతో `origin`పై branchesను చేతితో సృష్టించండి —
   స్క్రిప్ట్ `origin`కు push చేయడాన్ని తిరస్కరిస్తుంది. సమీక్షించిన develop commitను మళ్లీ ఉపయోగించడానికి,
   ముందుగా మీ ఫోర్క్కు వ్యతిరేకంగా 3.9.0 tipపై `--execute` రిహార్సల్ను అమలు చేయండి; ఇది రెండు SHAలను
   ప్రింట్ చేస్తుంది, అలాగే అదే commitsను push చేయవచ్చు:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. తొలి PR చేరకముందే `stable/v3` మరియు `develop`లను రక్షించండి (రూల్సెట్లు + మెర్జ్ క్యూ).
5. నిష్క్రియంగా ఉన్న వర్క్ఫ్లోలు బ్రాంచ్ ఉనికిని బట్టి సక్రియమవుతాయి: `forward-port.yml` (`stable/v3`కు పుష్), `validate-stable-pr.yml` (`stable/v3`కు PRలు) మరియు `nightly-v4-build.yml`
   (`develop`ను బిల్డ్ చేస్తుంది). గో-లైవ్కు ముందు, రిపాజిటరీ సీక్రెట్గా `secrets.FORWARD_PORT_TOKEN`ను సెట్ చేయండి (దీంతో CI
   ఫార్వర్డ్-పోర్ట్ PRలపై నడుస్తుంది); ఓనర్ రిపాజిటరీ వేరియబుల్ `vars.NIGHTLY_PUBLISH`ను `true`కు సెట్ చేసి, npm Trusted Publishing
   `nightly-v4-build.yml`ను అంగీకరించే వరకు నైట్లీ పబ్లిషింగ్ ఆఫ్లోనే ఉంటుంది. ఛానల్ పరిష్కరణ `scripts/release/dist-tag.mjs`లో ఉంది; `npm-publish.yml` ఉపయోగించేది కూడా ఇదే
   రిజాల్వర్.
6. ఛానళ్లను ధృవీకరించండి: `npm view omniroute dist-tags --json`లో `latest` = 3.9.0గా, v4 పబ్లిష్ అయ్యే వరకు `next` / `nightly` ఏవీ లేకుండా కనిపించాలి.
7. అవసరమైతే రోల్బ్యాక్ చేయండి: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   మరియు `npm dist-tag add omniroute@3.8.59 latest`.

---

## రోల్బ్యాక్

రిలీజ్లో కీలక సమస్య ఉంటే:

1. `gh release edit vX.Y.Z --prerelease` (దీనిని తాజా రిలీజ్గా గుర్తించకుండా చేస్తుంది)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (వినియోగదారులు ఇంకా స్వీకరించకపోతే మాత్రమే)
3. లేదా: `release/vX.Y.0` పై హాట్ఫిక్స్ → ప్యాచ్ రిలీజ్ `vX.Y.(Z+1)`
4. వెంటనే GitHub Discussions మరియు Discordలో సమాచారాన్ని పంచుకోండి

## కఠిన నియమాలు

- `main` కు నేరుగా ఎప్పుడూ commit చేయకండి
- `main` లేదా `release/*` బ్రాంచ్లకు `git push --force` ఎప్పుడూ ఉపయోగించకండి
- Husky hooks ను (`--no-verify`) ఎప్పుడూ దాటవేయకండి
- secrets, credentials లేదా `.env` ఫైళ్లను ఎప్పుడూ commit చేయకండి
- Coverage ≥60/60/60/60 (statements/lines/functions/branches)గా తప్పనిసరిగా ఉండాలి
- `src/`, `open-sse/`, `electron/` లేదా `bin/`లో production code మార్చినప్పుడు ఎల్లప్పుడూ tests ను చేర్చండి లేదా నవీకరించండి

## ఆటోమేటెడ్ సింక్ తనిఖీ

PR తెరవడానికి ముందు docs sync guard ను స్థానికంగా అమలు చేయండి:

```bash
npm run check:docs-sync
```

CI ఈ తనిఖీని `.github/workflows/ci.yml`లో కూడా అమలు చేస్తుంది (lint job).
