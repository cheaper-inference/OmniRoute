# Release Checklist (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ස්වයංක්රීයකරණය සඳහා Claude Code skills භාවිත කරන සරල කළ release ප්රවාහය.
>
> **Releases අතර queue/branch එක green ලෙස තබා ගන්න:** [RELEASE_GREEN.md](./RELEASE_GREEN.md)
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> මෙය නියමිත කාලාන්තරවලදී — විශේෂයෙන්ම මෙම checklist එකට **පෙර** — ධාවනය කිරීමෙන් release PR එක ආරම්භයේදීම green වේ.

## TL;DR

```bash
# 1. අනුවාදය වැඩි කර CHANGELOG ජනනය කරන්න (skill)
/version-bump-cc patch    # හෝ minor/major

# 2. ගුණාත්මකතා පරීක්ෂණය locally ධාවනය කරන්න
npm run check              # lint + tests
npm run test:coverage      # සම්පූර්ණ coverage gate (60/60/60/60)

# 3. Build සහ smoke පරීක්ෂණය
npm run build
npm run test:e2e           # විකල්පයකි, නමුත් නිර්දේශිතයි

# 4. Release එක ජනනය කරන්න (skill)
/generate-release-cc

# 5. Deploy කරන්න (skill)
/deploy-vps-both-cc        # හෝ akamai-cc / local-cc

# 6. Release සාක්ෂි එකතු කරන්න (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51 සිට පෙරනිමිය) — ඉල්ලීම මත staged, fallback ලෙස direct

`npm-publish.yml` පෙරනිමියෙන් **npm Trusted Publishing (OIDC)** හරහා publish කරයි:
`stage-npm` job එක (github-hosted) එම ධාවනය සඳහා GitHub හි id-token එක කෙටි කාලීන npm
credential එකකට හුවමාරු කරයි — repository secrets තුළ දිගුකාලීන npm token එකක් නැත,
2FA prompt එකක් නැත, provenance සම්බන්ධ කර ඇත.
2FA මඟහරින tokens දැන් ඉවත් කරමින් පවතින බැවින්, npm sanctions මඟහැරීමට ඇති bypass එක මෙයයි;
WS1.3 guarantee එක පවත්වා ගනිමින් (කාන්දු වූ token එකකට තනිව publish කළ නොහැක — token එකක් නැත),
v3.8.48 දක්වා project එක සතුව තිබූ සම්පූර්ණ ස්වයංක්රීය ප්රවාහය මෙය නැවත ලබා දෙයි.

**එක් වරක් සිදු කළ යුතු setup එක (owner):** npmjs.com → package `omniroute` → Settings →
_Trusted Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). මෙය පවතින තුරු ස්වයංක්රීය පියවර `ENEEDAUTH` සමඟ අසාර්ථක වේ:
`publish_mode=staged` (පහත) හෝ `direct` සමඟ නැවත dispatch කරන්න.

Candidate ref එක මත `dry_run=true` සමඟ `npm-publish.yml` dispatch කර එය publish නොකර
එහි tarball සහ install matrix validate කරන්න. Run summary එකේ SHA-256 වාර්තා වේ.

### Staged publishing (ඉල්ලීම මත — `publish_mode=staged`)

npm-publish workflow එක තවදුරටත් සෘජුව publish නොකරයි: එය packed tarball එක
(`check:pack-boot`) boot කර, පසුව `npm stage publish` ධාවනය කරයි — නිශ්චිත bytes
registry එකේ තැන්පත් කරනු ලැබේ, **owner අනුමත කරන තුරු install කළ නොහැක**. Human 2FA gate එක
proof එකට පෙර නොව, පසුව සිදු වන ලෙස මාරු කර ඇත.

**Workflow එක green වූ පසු Owner flow එක:**

1. `npm stage list omniroute` — stage id එක සොයා ගන්න (එය workflow summary එකෙහිද මුද්රණය වේ).
2. Staged bytes verify කරන්න (නිර්දේශිතයි): `npm stage download <id>` ධාවනය කර, පසුව
   downloaded tarball එක temp prefix එකකට install කර boot කරන්න (`npm run check:pack-boot`
   CI තුළ එම pack→install→boot verdict එක ස්වයංක්රීය කරයි).
3. `npm stage approve <id>` — 2FA prompt එකම publish එක වේ. `npm stage reject <id>` මඟින් එය ඉවතලන්න.
4. Post-publish net: v3.8.49 plan හි WS1.4 වන post-publish verifier එක public registry එකෙන්
   published version එක clean container එකක install කර boot කරයි.

**හදිසි fallback:** `publish_mode=direct` සමඟ `workflow_dispatch` භාවිත කිරීමෙන්
legacy immediate `npm publish` නැවත සක්රීය වේ (staging මඟින්ම ගැටලු ඇති වූ විට පමණක් භාවිත කරන්න;
හේතුව වාර්තා කරන්න).

**එක් වරක් සිදු කළ යුතු hardening එක (owner, npmjs.com):** `omniroute` සඳහා
Trusted Publisher එක stage-only mode එකෙන් configure කරන්න. එවිට කාන්දු වූ දිගුකාලීන token එකකට
කිසිදු ස්ථානයකින් සෘජුව `npm publish` කළ නොහැක — CI හට stage කිරීම පමණක් කළ හැකි අතර,
release කරන්නේ ownerගේ 2FA මඟින් පමණි.

**Broken-artifact playbook (වෙනසක් නැත):** පෙරනිමි ක්ෂණික ප්රතිචාරය ලෙස
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` භාවිත කරන්න (මිනිත්තු කිහිපයක් තුළ,
නැවත හැරවිය හැක); `npm unpublish` භාවිත කළ යුත්තේ 72h/no-dependents window එක තුළ පමණක් වන අතර,
පළමු පියවර ලෙස කිසිවිටෙක භාවිත නොකරන්න. Docker: version tag එකක් කිසිවිටෙක නැවත ලියන්න එපා —
rollback කිරීම යනු `latest` අවසන් වරට හොඳ digest එක වෙත නැවත යොමු කිරීමයි.

**Docker Hub `latest` (සෑම stable SemVer publish එකකදීම අනිවාර්යයි):** `docker-publish`
workflow එක `X.Y.Z` සහ, `should-promote-latest.sh` අනුව මෙය ඉහළම stable SemVer එක නම්,
එම digest එකම සහිත `:latest` ද tag කළ යුතුය. Job එකෙන් පසු: Hub `latest` digest එක නව
SemVer digest එකට සමාන විය යුතු අතර `last_updated` ද වෙනස් වී තිබිය යුතුය. Git හි පමණක්
පවතින fixes ගැන release notes සඳහන් කරන අතරතුර `:latest` පැරණි build එකක තබා නොගන්න.
Compose quickstarts `:latest` භාවිත කරයි; GitOps විසින් `X.Y.Z` pin කිරීම දිගටම කළ යුතුය.
[Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) සහ #10317 බලන්න.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub හට
repository එකක් namespaces අතර මාරු කළ නොහැකි බැවින්, `diegosouzapw/omniroute` එහි pull history
සහ සෑම release එකක්ම තබා ගනී. `docker-publish` හි `mirror-org-dockerhub` job එක සෑම
released version එකක්ම (සහ promote කළ විට `:latest` ද) `ghcr.io/cheaper-inference/omniroute`
සිට organization repository වෙත copy කරයි. එයට `DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets අවශ්ය වේ; ඒවා නොමැති විට job එක "Docker Hub org
mirror skipped" warning එකක් සමඟ green තත්ත්වයේ පවතින අතර අනෙකුත් registries සාමාන්ය ලෙස
publish වේ. පසුව එහි released version එකක් publish කිරීමට, **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** ධාවනය කර `version=X.Y.Z` ලබා දෙන්න (සහ ඉහළම stable version එක සඳහා
`promote_latest` ලබා දෙන්න): එය rebuild කිරීමකින් තොරව පවතින images copy කරයි. එම repository හි
Docker Hub overview එක අතින් සකසා ඇත: Organization Access Tokens සංස්කරණය කරන API එක එය ප්රතික්ෂේප කරයි.

එම workflow එක සෑම release එකක්ම legacy GHCR package
`ghcr.io/diegosouzapw/omniroute` වෙතද 2027-06-30 දක්වා copy කරයි. එබැවින් එය වෙත තවමත්
pin කර ඇති installs update වීම දිගටම සිදු වේ; එහි index එකෙහි
"moved to `ghcr.io/cheaper-inference/omniroute`" යන description එක ඇත. එයට
`GHCR_LEGACY_TOKEN` secret එක අවශ්ය වේ (`diegosouzapw` සතු `write:packages` සහිත
classic personal access token එකක්); එය නොමැති විට එම job එක "Legacy GHCR mirror skipped"
warning එකක් සමඟ skip වේ.

## Hotfix වේගවත් මාර්ගය (ලේබලය `hotfix`)

`hotfix` ලේබලය සහිත PR එකක් බර CI matrix එක (9-shard E2E, coverage ratchet,
quality-gate, quality-extended) මඟහරින අතර, වේගවත් සහ ඉහළ සංඥා-ගුණාත්මක gates: build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
සහ tarball boot-smoke (`check:pack-boot`) තබා ගනී. ඉලක්කය: ~33min වෙනුවට ≤15min තුළ
green තත්ත්වයට පැමිණීමයි.

**ඇතුළත් වීමේ ප්රතිපත්තිය — අවශ්ය කරුණු හතරම සපුරාලිය යුතුය (Chromium/VS Code/Node emergency lanes අනුව):**

1. **තීව්රතාව**: production බිඳවැටී ඇත — ප්රකාශිත artifact එකක් boot වීමේදී crash වේ / security fix එකක් අවශ්ය වේ / release එක භාවිත කරන සෑම පරිශීලකයෙකුටම බලපායි. "වැදගත්" යන්න "බිඳවැටී ඇත" යන්න නොවේ.
2. **අධිකාරිය**: repository owner පමණක් `hotfix` ලේබලය යෙදිය යුතුය. ලේබලයම අනුමැතිය වේ — campaign PR එකකදී කිසිවිටෙක self-serve නොකරන්න.
3. **සාක්ෂි**: PR body එක skipped jobs නැවත වලංගු කරන suite එකේ පෙර සම්පූර්ණයෙන්-green heavy run එකට සබැඳියක් සහ fix එකේම failing-then-passing test එකට සබැඳියක් ඇතුළත් කළ යුතුය.
4. **විෂය පථය**: cherry-pick-only — අවම fix එක පමණක්, refactors හෝ ride-alongs නොමැත.

මඟහරින coverage/ratchet surface එක release branch එකේ මීළඟ full run මඟින් නැවත වලංගු කරනු ලැබේ (continuous release-green) — මෙම lane එක WAITING පමණක් මඟහරියි, validation නොවේ.
Tests-only diffs (`tests/` යටතේ ඇති සියලුම files, `tests/e2e/` යටතේ කිසිවක් නොමැත) කිසිදු ලේබලයක් නොමැතිව E2E
matrix එක ස්වයංක්රීයව මඟහරියි.

## සවිස්තරාත්මක පිරික්සුම් ලැයිස්තුව

### Release-යට පෙර

- [ ] මෙම release එක ඉලක්ක කර ඇති සියලුම PRs `release/vX.Y.0` වෙත merge කර ඇත
- [ ] මෙම version එකට අදාළ සියලුම විවෘත Linear/issue අයිතම වසා ඇත හෝ මීළඟ milestone වෙත යොමු කර ඇත
- [ ] `release/vX.Y.0` branch එකේ CI green වේ
- [ ] code තුළ `TODO(release)` markers නොමැත: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker base image යාවත්කාලීන කර ඇත (දැනට `node:24.15.0-trixie-slim`)

### Version සහ Changelog

- [ ] `/version-bump-cc <patch|minor|major>` ධාවනය කරන්න (Claude Code skill)
  - `package.json`, `electron/package.json` bump කරයි
  - අවසන් tag එකෙන් පසු ඇති git commits මඟින් `CHANGELOG.md` නැවත ජනනය කරයි
  - README.md badges යාවත්කාලීන කරයි
- [ ] `CHANGELOG.md` අතින් සමාලෝචනය කර, අවශ්ය නම් commit messages පිරිසිදු කරන්න
- [ ] `CHANGELOG.md` හි නවතම semver section එක `package.json` version එකට සමාන බව තහවුරු කරන්න
- [ ] ඉදිරි වැඩ සඳහා `## [Unreleased]` පළමු changelog section එක ලෙස තබා ගන්න
- [ ] `docs/openapi.yaml` → `info.version` `package.json` version එකට සමාන විය යුතුය

### Code Quality

- [ ] `npm run lint` — errors 0 (warnings පෙර සිට පැවති ඒවා වේ)
- [ ] `npm run typecheck:core` — පිරිසිදුයි
- [ ] `npm run typecheck:noimplicit:core` — පිරිසිදුයි (strict)
- [ ] `npm run check:cycles:ratchet` — frozen `metrics.cycles` ceiling තුළ පවතී (bare `check:cycles` ඕනෑම cycle එකකදී 1 exit code එකක් ලබා දෙයි, #15281)
- [ ] `npm run check:any-budget:t11` — budget තුළ පවතී
- [ ] `npm run check:route-validation:t06` — පිරිසිදුයි
- [ ] `npm run check:node-runtime` — සහාය දක්වන runtime floor එක සපුරා ඇත (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` හි `SUPPORTED_NODE_RANGE` අනුව; `package.json` හි `engines` සමඟ aligned)

### Testing

- [ ] `npm run test:unit` — සාර්ථකයි
- [ ] `npm run test:vitest` — සාර්ථකයි (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 සපුරා ඇත (statements/lines/functions/branches)
- [ ] `npm run test:integration` — සාර්ථකයි (වෙනස්කම් DB / handlers වලට බලපාන්නේ නම්)
- [ ] `npm run test:combo:matrix` — සාර්ථකයි (combo strategy matrix: public routing strategies 22කම selection decisions deterministic ලෙස සනාථ කරයි; combo routing, strategy resolution හෝ fallback logic වෙනස් කරන විට ධාවනය කරන්න)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **විකල්ප/අතින්** (gated real-upstream smoke; VPS `root@192.168.0.15` වෙතින් read-only DB snapshot එකක් ලබා ගනී; සැබෑ providers වෙත requests යවයි, credits වැය වේ; කිසිවිටෙක CI තුළ ධාවනය නොවේ; gate නොමැති විට පිරිසිදුව skip වේ)
- [ ] `npm run test:combo:live:vps` — **විකල්ප/අතින්** (Phase-3 VPS live smoke: plain Node ESM හරහා live `.15` server වෙත HTTP scenarios 7ක්; `ssh root@192.168.0.15` අවශ්ය වේ; `__live_test__*` combos පමණක් සාදා මකා දමයි; සැබෑ providers වෙත requests යවයි; කිසිවිටෙක CI තුළ ධාවනය නොවේ)
- [ ] `npm run test:e2e` — සාර්ථකයි (UI වෙනස්කම්)
- [ ] `npm run test:protocols:e2e` — සාර්ථකයි (MCP/A2A වෙනස්කම්)
- [ ] `npm run test:ecosystem` — සාර්ථකයි

### Hooks (Husky මඟින් වලංගු කරන ලදී)

Husky hooks `.husky/` තුළ පවතින අතර git operations මත ස්වයංක්රීයව ධාවනය වේ.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** වේගවත් deterministic gates — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 සක්රිය කරන ලදී). `test:unit` හිතාමතාම ඉවත් කර ඇත (මන්දගාමීයි; CI `test-unit` job එකෙන් ආවරණය වේ).
  - release branches push කිරීමට පෙර `npm run test:unit` අතින් ධාවනය කරන්න.

Hook එකක් අසමත් වුවහොත්: `--no-verify` භාවිතයෙන් මඟ නොහරින්න; යටින් ඇති ගැටලුව නිවැරදි කරන්න.

### Conventional Commits

Release-යට සම්බන්ධ සියලුම commits `type(scope): subject` ආකෘතිය අනුගමනය කළ යුතුය.

**වලංගු types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**වලංගු scopes:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Breaking changes: `BREAKING CHANGE:` footer එකක් හෝ scope එකට පසු `!` එක් කරන්න (උදාහරණයක් ලෙස `feat(api)!: drop /v0`).

### Documentation

- [ ] `npm run check:docs-sync` සාර්ථක වේ (pre-commit මඟින් ස්වයංක්රීයව ධාවනය වේ)
- [ ] `npm run check:docs-all` සාර්ථක වේ. එහි උපදේශාත්මක `check:deprecated-versions` මඟින් OmniRoute වෙත පැහැදිලිව ආරෝපණය කර ඇති අනුවාද (3.6.x සහ ඊට පෙර) සලකුණු කරන අතර දින නොසලකා හරියි.
- [ ] `npm run check:env-doc-sync` 0 තත්ත්වයෙන් අවසන් වේ — code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ගිවිසුම අඛණ්ඩව පවතී
- [ ] `npm run check:doc-links` 0 තත්ත්වයෙන් අවසන් වේ — ප්රතිව්යුහගත කිරීමෙන් පසු අභ්යන්තර markdown යොමු බිඳී නැත
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime drift සඳහා සමාලෝචනය කර ඇත
- [ ] `docs/guides/TROUBLESHOOTING.md` env var සහ මෙහෙයුම් drift සඳහා සමාලෝචනය කර ඇත
- [ ] `.env.example` වෙනස් කර ඇත්නම්: `docs/reference/ENVIRONMENT.md` යාවත්කාලීන කර ඇත
- [ ] නව විශේෂාංගයට UI එකක් තිබේ නම්: `docs/guides/USER_GUIDE.md` හි එය සඳහන් කර ඇත
- [ ] නව විශේෂාංගයට API එකක් තිබේ නම්: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` යාවත්කාලීන කර ඇත
- [ ] නව විශේෂාංගය module එකක් නම්: කැපවූ `docs/<MODULE>.md` ගොනුවක් පවතී
- [ ] breaking change එකක් නම්: `docs/guides/TROUBLESHOOTING.md` හි migration සටහනක් ඇත

### i18n

- [ ] `npm run i18n:check` 0 තත්ත්වයෙන් අවසන් වේ — පරිවර්තන තත්ත්වය (`.i18n-state.json`) මූලාශ්ර docs සමඟ සමකාලීන වේ (strict mode තුළ drift වූ sources නොමැත; අවසන් මොහොතේ doc touch-ups සඳහා warn-mode උපදේශය පිළිගත හැකි නමුත් tagging කිරීමට පෙර එය 0 විය යුතුය)
- [ ] `npm run i18n:check-ui-coverage` 0 තත්ත්වයෙන් අවසන් වේ — සෑම UI locale එකක්ම 80% coverage floor මට්ටමේ හෝ ඊට ඉහළින් පවතී
- [ ] `npm run i18n:sync-ui:dry` මඟින් ඉලක්කගත locales 66ම හරහා missing keys 0ක් වාර්තා කරයි (`en` source හැර සෑම locale එකක්ම)
- [ ] source English docs වෙනස් කර ඇත්නම්, tagging කිරීමට පෙර `npm run i18n:run` ධාවනය කරන්න (`.env` තුළ `OMNIROUTE_TRANSLATION_API_KEY` අවශ්ය වේ)
- [ ] සුළු පරිවර්තන දායකත්වයන් ඊළඟ release එක දක්වා කල් දැමිය හැක (CHANGELOG තුළ සටහන් කරන්න)

### Database Migrations

- [ ] `src/lib/db/migrations/` හි නව ගොනු තිබේ නම්:
  - [ ] සෑම migration එකක්ම idempotent වේ (`CREATE TABLE IF NOT EXISTS`, ආදිය)
  - [ ] Migrations transactions තුළ wrap කර ඇත
  - [ ] නිවැරදිව අංකනය කර ඇත (අනුක්රමයේ හිස්තැන් නොමැත)
- [ ] නැවුම් ස්ථාපනයකදී පරීක්ෂා කරන්න: `~/.omniroute/omniroute.db` මකා `npm run dev` ධාවනය කරන්න
- [ ] පවතින ස්ථාපනයකදී පරීක්ෂා කරන්න: DB backup කර, migration ධාවනය කර, schema සත්යාපනය කරන්න
- [ ] migration එක tables නැවත ලියන්නේ නම් WAL ගොනු (`-wal`, `-shm`) නිවැරදිව හසුරුවයි

### Provider Catalog (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod schema එක load වන අවස්ථාවේදී වලංගු වේ
  - [ ] සියලු providers සඳහා අවශ්ය fields (`id`, `label`, `kind`, ආදිය) ඇත
  - [ ] නව free providers සඳහා `freeNote` ලබා දී ඇත
  - [ ] OAuth providers සඳහා `src/lib/oauth/constants/oauth.ts` තුළ `oauthConfig` ලියාපදිංචි කර ඇත
- [ ] නව provider එකක් එක් කළේ නම්: `open-sse/executors/` තුළ අනුරූප executor එක ඇත
- [ ] OpenAI නොවන format එකක් නම්: `open-sse/translator/` තුළ translator එක ඇත
- [ ] Models `open-sse/config/providerRegistry.ts` තුළ ලියාපදිංචි කර ඇත
- [ ] Provider classification සහ routing ආවරණය කරන unit tests `tests/unit/` තුළ ඇත

### Desktop (Electron)

`electron/` වෙනස් කර ඇත්නම්:

- [ ] `npm run electron:smoke:packaged` සාර්ථක වේ
- [ ] අවම වශයෙන් `:win`, `:mac`, `:linux` අතරින් එකක් සඳහා builds පරීක්ෂා කර ඇත
- [ ] Code signing certs කල් ඉකුත් වී නැත (signing සිදු කරන්නේ නම්)
- [ ] `electron/package.json` version එක root `package.json` සමඟ ගැළපේ
- [ ] `stable` වෙත release කරන්නේ නම් auto-update channel pointer යාවත්කාලීන කර ඇත

### Build Layout

Repository එක වෙනස් output directories තුනක් භාවිත කරයි — කිසිවිටෙක ඒවා එකිනෙක සමඟ පටලවා නොගන්න:

| Directory | Purpose                                                      | Tracked?        |
| --------- | ------------------------------------------------------------ | --------------- |
| `src/`    | Application source (TypeScript / TSX)                        | Yes             |
| `.build/` | Build intermediates — `next build` output (`distDir`)        | No (gitignored) |
| `dist/`   | Shippable npm bundle — `assembleStandalone` මඟින් එකලස් කරයි | No (gitignored) |

> **Operator සටහන:** remote VPS image directory එක තවමත් `/usr/lib/node_modules/omniroute/app/` වේ.
> වෙනස් වී ඇත්තේ **in-repo** build output එක පමණි (`app/` → `dist/`). Deploy skills මඟින්
> `dist/` හි අන්තර්ගතය remote `app/` directory එකට rsync කරයි — VPS path වෙනස්කම් අවශ්ය නොවේ.

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (පිරිසිදු කිරීම)
  └─ next build → .build/next/   (අතරමැදි ප්රතිදාන)
  └─ assembleStandalone          (standalone + static + public + natives → dist/ වෙත පිටපත් කරයි)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deploy සඳහා `npm run build` ධාවනය කර පසුව වෙනම `npm run build:cli` ධාවනය නොකරන්න — එකම විධානයකින් clean rebuild + sentinel සිදු කරන `npm run build:release` භාවිත කරන්න.

### Artifact Validation

- [ ] `npm run build:release` සාර්ථක වන අතර `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` පිරිසිදු වේ — `app.__qa_backup`, `scripts/scratch`, `package-lock.json` හෝ වෙනත් local residue නොමැත
- [ ] build කිරීමෙන් පසු `dist/server.js` පවතී
- [ ] විකල්ප local packaged-runtime smoke: `npm run dev:candidate -- build` කිරීමෙන් පසු `npm run dev:candidate -- validate` ධාවනය කිරීමෙන්, හුදකලා `DATA_DIR` එකක් මත packed tarball boot කර `/api/health` + `/v1/models` පරීක්ෂා කරයි ([Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) බලන්න)

### Tagging & Release

- [ ] `/generate-release-cc` (Claude Code skill) ධාවනය කරන්න:
  - `vX.Y.Z` tag එක සාදයි
  - tag සහ branch push කරයි
  - changelog body සමඟ GitHub Release එකක් විවෘත කරයි
  - Electron installers attach කරයි (build කර ඇත්නම්)
- [ ] නැතහොත් අතින්:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills මඟින් සැහැල්ලු rsync flow එක භාවිත කරයි — `npm pack` නැත, `npm i -g` නැත:

- [ ] ඉලක්කයට ගැළපෙන deploy skill භාවිත කරන්න:
  - `/deploy-vps-local-cc` — දේශීය VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — දෙකම
- [ ] Deploy කිරීමට පෙර, `dist/BUILD_SHA` == `git rev-parse --short HEAD` බව තහවුරු කරන්න
- [ ] `node_modules` සැබෑවට පවතින ස්ථානයක build ධාවනය කළ යුතුය (ප්රධාන checkout හෝ `npm ci` ධාවනය කළ worktree — symlink කළ worktree එකක් නොවේ)
- [ ] Deploy කළ instance එක smoke test කරන්න:
  - `/dashboard/health` විවෘත කර → version string එක release එකට ගැළපෙන බව පරීක්ෂා කරන්න
  - දන්නා provider එකකට `/v1/chat/completions` request එකක් ධාවනය කරන්න
  - `/api/monitoring/health` මඟින් circuit breakers `CLOSED` ලෙස ලබා දෙන බව තහවුරු කරන්න
  - MCP transports ප්රතිචාර දක්වන බව තහවුරු කරන්න (`/mcp` HTTP, `/mcp-sse` SSE)

### Release පසු

- [ ] `/capture-release-evidences-cc` (Claude Code skill) ධාවනය කරන්න
  - නව විශේෂාංගවල WebP screenshots/recordings capture කරයි
  - Release notes / blog post වෙත අමුණයි
- [ ] Release announcement එක සමඟ GitHub Discussions / Discord යාවත්කාලීන කරන්න
- [ ] ඊළඟ version එක සඳහා milestone එකක් විවෘත කරන්න
- [ ] තීරණාත්මක නම්: discussion එක pin කරන්න හෝ යෙදුම තුළ banner එකක් සඳහා `news.json` හි පළ කරන්න

### Radar පොදු-දියත් කිරීමේ gate

Radar announcement එක `active: false` සමඟ හිතාමතාම commit කර ඇත. Activation යනු පහත සෑම අයිතමයකටම සාක්ෂි සපයා අවසන් කළ පසු සිදු කරන වෙනම
වෙනසකි:

- [ ] සියලු stacked Radar PR merge කර ඇති අතර release-tip CI හරිත තත්ත්වයේ පවතී
- [ ] Deploy කර Radar screens පෙරනිමියෙන් දෘශ්යමාන බවත්, opt-in කරන තුරු feed sync අක්රියව පවතින බවත් තහවුරු කරන්න
- [ ] නම් කර ඇති Radar host එකේ `GET /planos`, `/termos`, `/privacidade`, සහ `/reembolso` සඳහා smoke test කරන්න
- [ ] Private service එක තුළ operator identity/contact/address සහ owner-approved legal review වාර්තා කරන්න
- [ ] Test mode පමණක් භාවිත කර Stripe Checkout සහ signed webhook පරීක්ෂා කරන්න
- [ ] අනුමත sender/domain එක භාවිත කර encrypted transactional-email delivery එකක් පරීක්ෂා කරන්න
- [ ] Backup restore එකක් සහ budget-capped research run එකක් අධීක්ෂණය යටතේ සාර්ථකව සිදු කළ බව ඔප්පු කරන්න
- [ ] Donation evidence පිළිගැනීමට පෙර BRL/PIX review policy අනුමත කරන්න
- [ ] ඉහත gates සම්පූර්ණ වූ පසුව පමණක් public Checkout සක්රීය කර, නව `news.json` ID එක activate කරන්න
- [ ] Home banner එක localized copy භාවිත කරන බවත්, පැරණි ID එකක් dismiss කළ පසු නව ID එකක් නැවත දිස්වන බවත් තහවුරු කරන්න

## Embedded Services smoke (v3.8.4+)

Embedded services වෙනස්කම් ඇතුළත් ඕනෑම release එකක් නිකුත් කිරීමට පෙර, පහත දෑ සත්යාපනය කරන්න:

### Fresh-DB boot (migration collisions හඳුනා ගනී — v3.8.4 hotfix එකෙන් පසු එක් කරන ලදී)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — boot වීමට තත්පර 10ක් රැඳී සිටින්න
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` මඟින් `"9router"` ලබා දෙයි (404 නොවේ, 500 නොවේ). `071_services.sql` migration එක යෙදී ඇති බවත් row එක seed කර ඇති බවත් තහවුරු කරයි.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` මඟින් rows 3ක් ලබා දෙයි.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` මඟින් rows 2ක් ලබා දෙයි (`070_webhooks_kind_metadata.sql` යෙදී ඇති බව තහවුරු කරයි).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` සාර්ථක වේ — අනාගත collisions වලින් ආරක්ෂා කරයි.

### 9Router

- [ ] `POST /api/services/9router/install` මිනිත්තු 2කට අඩු කාලයකදී `installedVersion` සමඟ 200 ලබා දෙයි
- [ ] `POST /api/services/9router/start` තත්පර 30කට අඩු කාලයකදී 200 සහ `state: "running"` ලබා දෙයි
- [ ] `GET /api/services/9router/status` මඟින් `health: "healthy"` වාර්තා කරයි
- [ ] `"model": "9router/auto/..."` සමඟ `POST /v1/chat/completions` 200 ලබා දෙයි (9Router හරහා end-to-end routing)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` proxy එක තුළ 9Router native UI render කරයි (සෘජු `127.0.0.1:port` iframe එකක් නොවේ)
- [ ] `POST /api/services/9router/rotate-key` මඟින් `{ keyRotated: true }` ලබා දෙන අතර service එක පිරිසිදුව නැවත ආරම්භ වේ
- [ ] `POST /api/services/9router/stop` 200 සහ `state: "stopped"` ලබා දෙයි
- [ ] `GET /api/services/9router/logs?tail=50` මඟින් මෑත පේළි අඩංගු `snapshot` event එකක් සහිත SSE stream එකක් ලබා දෙයි
- [ ] PATH තුළ `npm` නොමැති environment එකක install කිරීම, මිත්රශීලී (stack trace නොවන) error message එකක් සමඟ 500 ලබා දෙයි

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` මිනිත්තු 2කට අඩු කාලයකදී 200 ලබා දෙයි
- [ ] `POST /api/services/cliproxy/start` තත්පර 30කට අඩු කාලයකදී 200 සහ `state: "running"` ලබා දෙයි
- [ ] `GET /api/services/cliproxy/status` මඟින් `health: "healthy"` වාර්තා කරයි
- [ ] `POST /api/services/cliproxy/stop` 200 සහ `state: "stopped"` ලබා දෙයි
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE stream එකක් ලබා දෙයි

### Security regression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` මඟින් `403 LOCAL_ONLY` ලබා දෙයි
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` මඟින් `403 LOCAL_ONLY` ලබා දෙයි
- [ ] `/api/services/*` වෙතින් ලැබෙන error responses තුළ `err.stack` හෝ absolute file paths අඩංගු නොවේ

## v3.8.0+ checks

ඕනෑම v3.8.x release එකක් නිකුත් කිරීමට පෙර, පහත අමතර අයිතම සත්යාපනය කරන්න:

- [ ] `omniroute --tray` macOS මත boot වේ (`systray2` `~/.omniroute/runtime/` තුළ ස්ථාපනය කර ඇත)
- [ ] `omniroute --tray` Linux මත boot වේ (DISPLAY අවශ්යයි; එය සකසා නොමැති විට graceful error එකක් ලබා දෙයි)
- [ ] `omniroute --tray` Windows මත boot වේ (PowerShell NotifyIcon, අමතර binaries නොමැත)
- [ ] `omniroute config tray enable` autostart entry එකක් සාදයි; disable කිරීමෙන් එය ඉවත් කරයි
- [ ] `npm install -g omniroute@<this-version>` fatal exit එකකින් තොරව postinstall ධාවනය කරයි
- [ ] Update path එක optional deps රඳවා ගනී: `omniroute update --apply` සහ auto-updater
      `npm install -g … --include=optional` ධාවනය කරන බැවින් `optionalDependencies` (`better-sqlite3`,
      `keytar`, `tls-client`, සහ llmlingua SLM stack එක: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) update එකකින් පසුවද පවතී. Ultra `modelPath` SLM tier එකට
      tinybert model එකද අවශ්ය වන අතර, එය පළමු භාවිතයේදී `${DATA_DIR}/models/llmlingua` වෙත
      ස්වයංක්රීයව download වේ. ඉන්පසු postinstall
      (`scripts/build/colocateOptionals.mjs`) මඟින් SLM optional closure එක `dist/node_modules` වෙත
      co-locate කරයි, එවිට worker එක SINGLE `@huggingface/transformers` ^4.2.0
      instance එක resolve කරයි — standalone trace bundles මඟින් transformers පමණක් bundle කරන අතර, dynamically-imported
      optionals bundle නොකරයි. එබැවින් මෙය නොමැති විට worker එක root හි transformers භාවිතයෙන්
      llmlingua-2 load කරන අතර SLM tier එක නිහඬව fail-open වේ.
- [ ] `.env` නොමැති විට `omniroute status` ක්රියා කරයි (CLI token path, loopback only)
- [ ] `curl http://localhost:20128/api/shutdown` මඟින් 401 ලබා දෙයි (සෑම විටම ආරක්ෂිත route එකකි)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` මඟින් 401 ලබා දෙයි (loopback guard)
- [ ] පළමු run එකේදී SQLite runtime එක `bundled` ලෙස resolve වේ (platform එකට වලංගු bundled binary එකකි)
- [ ] `node_modules/better-sqlite3` මකා දැමූ විට SQLite runtime එක `runtime` වෙත fallback වේ
- [ ] Smart MCP filter එක සැබෑ `playwright-mcp browser_snapshot` output compress කරයි (අවම වශයෙන් 50% reduction)
- [ ] `skills/omniroute*/SKILL.md` files 10ම raw GitHub URL හරහා public ලෙස fetch කළ හැක
- [ ] Fresh setup එකකදී Onboarding wizard එක "How It Works" tier tour step එක පෙන්වයි
- [ ] Home dashboard tier coverage widget එක configured/active counts පෙන්වයි

---

## 3.9.0 LTS කප්පාදුව (3.8.58 හි පෙරහුරු කරන ලදී)

v3.8.59 න් පසු ඊළඟ අනුවාදය 3.9.0 වන අතර, එහි tip එක දිගුකාලීන ශාඛා දෙකක් බවට පත්වේ:
`stable/v3` (v3 LTS රේඛාව, npm `latest`) සහ `develop` (v4, 4.0.0 දක්වා වැඩි කර ඇති, npm
`nightly`). ශාඛා/චැනල් ආකෘතිය, forward-port සහ ලේබල
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) හි ඇත; සැලැස්ම [ROADMAP](../../ROADMAP.md) (Phase 3) හි ඇත. කප්පාදුව එක් වරක් ක්රියාත්මක වේ;
3.8.58 එය fork එකක ආරම්භයේ සිට අවසානය දක්වා පෙරහුරු කරන අතර, 3.8.59
[GO/NO-GO checklist](./LTS_GO_NO_GO.md) සමඟ අවසන් වේ.

### වියළි ධාවනය (කියවීමට පමණි, ඕනෑම වේලාවක ආරක්ෂිතයි)

```bash
npm run release:dry-run-lts-cut                       # සැබෑ කප්පාදුව: HEAD වෙතින් 3.9.0, පෙර tag එක v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # මූලාශ්ර commit එක ස්ථිර කරන්න
```

`scripts/release/dry-run-lts-cut.mjs` කිසිවක් ක්රියාත්මක නොකරයි: එය git සහ `gh` කියවා
සම්පූර්ණ අනුක්රමය මුද්රණය කරයි — පූර්ව කොන්දේසි (මූලාශ්රය resolve වේ, මූලාශ්ර repository එකට සම්පූර්ණ ඉතිහාසය ඇත —
shallow clone එකකට `stable/v3` push කළ නොහැක, receiving පැත්ත පළමු grafted parent හිදී pack එක ප්රතික්ෂේප කරයි, එබැවින්
සම්පූර්ණ clone එකකින් කප්පාදු කරන්න හෝ පළමුව `git fetch --unshallow origin` ක්රියාත්මක කරන්න — පෙර
tag එක පවතී, `package.json` යනු ඉලක්ක අනුවාදයයි, `release-freeze` issue එකක් විවෘතව ඇත, පවතින release branch එකක
විවෘත `Release branch not green` issue එකක් නොමැත
— නොපවතින ශාඛාවක් `?` unknown ලෙස වාර්තා කරයි, කිසිවිටෙක green ලෙස නොවේ — omni-queue මඟින් release PR land කරයි (G11: `config/merge-queue/config.json` වලංගුය, එහි
`bases` මඟින් release branch කළමනාකරණය කරයි, `mode` `live` වේ, එහි label එක පවතී), `release/*` ruleset එක මකා දැමීම සහ force-push කිරීම තවමත් අවහිර කරයි, සහ
`stable/v3` සහ `develop` තවමත් නොපවතී), ශාඛා පියවර දෙක, dormant-workflow
triggers සහ `if:` conditions සත්ය වන්නේ කුමන ඒවාද (සහ repository variable එකකින් gated වන හෝ canonical repository එකට
pinned වන කුමන ඒවාද), අපේක්ෂිත dist-tags (`latest` → 3.9.0, `next` සහ
`nightly` හිස්) සහ rollback එක. Exit `0` = `RESULT: READY`, `1` = අවහිර කරන පූර්ව කොන්දේසියක්
අසමත් විය (`✗`), `2` = භාවිත දෝෂයකි. `--advisory <id,...>` මඟින් check එකක් warning (`!`) දක්වා පහත හෙළයි,
නමුත් එය සඟවන්නේ නැත.

3.9.0 release freeze එක තවමත් විවෘතව පවතින අතරතුර සැබෑ කප්පාදුවේ dry-run එක ක්රියාත්මක කරන්න — ශාඛා නිර්මාණය කරන්නේ tag එකෙන් පසුවත් Phase 12c මඟින් freeze එක ඉවත් කිරීමට පෙරත්ය.

### 3.8.58 පෙරහුරුව (fork පමණි)

```bash
# 1. පෙරහුරු පරාමිතීන් සමඟ වත්මන් tip එක මත dry-run ක්රියාත්මක කරන්න
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote එකකට එරෙහිව ක්රියාත්මක කරන්න (origin හෝ canonical
#    repository එක වන URL එකක් සහිත ඕනෑම remote එකක් ප්රතික්ෂේප කෙරේ; සෑම පියවරක්ම terminal හි තහවුරු කිරීමක් ඉල්ලයි)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. fork එකේ dormant workflows පරීක්ෂා කරන්න (dry-run මඟින් canonical-repository
#    pin එකක් වාර්තා කරන ස්ථානවල workflow_dispatch), ඉන්පසු rollback කරන්න
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit එක git plumbing සමඟ ගොඩනඟනු ලැබේ (working tree එකට කිසිදු බලපෑමක් නොකර) සහ cycle-open commit එකක් ලෙස එකම ගොනු පහ වැඩි කරයි: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` සහ `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG කොටස සහ එහි i18n mirrors, එහි පළමු PR එකට පෙර, පසුව `develop` මත විවෘත කෙරේ. script එක කිසිවිටෙක npm dist-tags වෙනස් නොකරයි — ඒවා scratch package එකක පෙරහුරු කරන්න.

### PR පෙරදසුන් artifact (එක් වරක් ගොඩනඟා, එම bytes ම ප්රවර්ධනය කරන්න)

`.github/workflows/preview-artifact.yml` මඟින් PR head එකකින් එක් production tarball එකක් ගොඩනඟා එම නිවැරදි build එක වලංගු කරයි (#8084 slice (a)). එකම repository හි PR පමණි; කිසිවක් publish නොකෙරේ.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # හෝ `preview-artifact` label එක එක් කරන්න
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # පෙරදසුන් ස්ථාපනය
```

ධාවනය `npm ci`, `npm run build:release`, `npm run check:pack-artifact` ක්රියාත්මක කර, tarball එක pack කර,
`npm run check:pack-boot` (ව්යාජ secrets, තාවකාලික data dir) ක්රියාත්මක කර, නැවත pack කර digest එක සමාන නොවේ නම් අසමත් වේ, ඉන්පසු `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) සටහන් කර වෙනම job එකකින් tarball එකට attestation ලබා දෙයි. පෙරදසුනක් ප්රවර්ධනය කිරීම යනු එම tarball එක ස්ථාපනය කිරීමයි: මූලාශ්රයෙන් කිසිවිටෙක නැවත build නොකරන්න.

### කප්පාදුව (3.9.0, GO පසුව)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) හි සටහන් කර ඇත.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` මඟින් `RESULT: READY` මුද්රණය කරයි.
3. dry-run මඟින් මුද්රණය කරන commands භාවිතයෙන් `origin` මත ශාඛා අතින් නිර්මාණය කරන්න —
   script එක `origin` වෙත push කිරීම ප්රතික්ෂේප කරයි. සමාලෝචනය කළ develop commit එකක් නැවත භාවිත කිරීමට, පළමුව ඔබේ fork එකට එරෙහිව 3.9.0 tip මත `--execute` පෙරහුරුව ක්රියාත්මක කරන්න; එය SHA දෙකම මුද්රණය කරයි, එම commits push කළ හැක:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. පළමු PR එක ඇතුළත් වීමට පෙර `stable/v3` සහ `develop` ආරක්ෂා කරන්න (rulesets + merge queue).
5. නිද්රාගත workflows ශාඛාව පැවතීම අනුව සක්රිය වේ: `forward-port.yml` (`stable/v3` වෙත push කිරීමේදී), `validate-stable-pr.yml` (`stable/v3` වෙත ඇති PR සඳහා) සහ `nightly-v4-build.yml` (`develop` build කරයි). Go-live කිරීමට පෙර, repository secret එකක් ලෙස `secrets.FORWARD_PORT_TOKEN` සකසන්න (එවිට forward-port PR සඳහා CI ක්රියාත්මක වේ); nightly ප්රකාශනය, හිමිකරු repository variable එකක් වන `vars.NIGHTLY_PUBLISH` වෙත `true` සකසා `npm` Trusted Publishing විසින් `nightly-v4-build.yml` පිළිගන්නා තෙක් අක්රියව පවතී. Channel resolution සිදු කරන්නේ `scripts/release/dist-tag.mjs` වන අතර, `npm-publish.yml` ද භාවිත කරන්නේ එම resolver එකමය.
6. Channels සත්යාපනය කරන්න: `npm view omniroute dist-tags --json` මඟින් `latest` = 3.9.0 ලෙස පෙන්විය යුතු අතර, v4 ප්රකාශනය වන තෙක් `next` / `nightly` නොතිබිය යුතුය.
7. අවශ්ය නම් rollback කරන්න: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` සහ `npm dist-tag add omniroute@3.8.59 latest`.

---

## ආපසු හැරවීම

නිකුතුවේ තීරණාත්මක ගැටලුවක් තිබේ නම්:

1. `gh release edit vX.Y.Z --prerelease` (එය නවතම නිකුතුව නොවන ලෙස සලකුණු කරයි)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (පරිශීලකයන් විසින් තවමත් භාවිතයට ගෙන නොමැති නම් පමණි)
3. නැතහොත්: `release/vX.Y.0` මත හදිසි නිවැරදි කිරීමක් → පැච් නිකුතුව `vX.Y.(Z+1)`
4. GitHub Discussions සහ Discord හරහා වහාම දැනුම් දෙන්න

## දැඩි නීති

- `main` වෙත කිසිවිටෙක සෘජුව commit නොකරන්න
- `main` හෝ `release/*` ශාඛා වෙත `git push --force` කිසිවිටෙක භාවිත නොකරන්න
- Husky hooks (`--no-verify`) කිසිවිටෙක මඟ නොහරින්න
- රහස්, අක්තපත්ර හෝ `.env` ගොනු කිසිවිටෙක commit නොකරන්න
- Coverage ≥60/60/60/60 (ප්රකාශන/පේළි/ශ්රිත/ශාඛා) ලෙස පවත්වා ගත යුතුය
- `src/`, `open-sse/`, `electron/` හෝ `bin/` තුළ නිෂ්පාදන කේතය වෙනස් කරන විට සෑම විටම පරීක්ෂණ එක් කරන්න හෝ යාවත්කාලීන කරන්න

## ස්වයංක්රීය සමමුහුර්ත පරීක්ෂාව

PR එකක් විවෘත කිරීමට පෙර ලේඛන සමමුහුර්ත ආරක්ෂක පරීක්ෂාව දේශීයව ධාවනය කරන්න:

```bash
npm run check:docs-sync
```

CI විසින්ද මෙම පරීක්ෂාව `.github/workflows/ci.yml` හි (lint කාර්යය තුළ) ධාවනය කරයි.
