# Release Checklist (ಕನ್ನಡ)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ಸ್ವಯಂಚಾಲಿತಗೊಳಿಸಲು Claude Code skills ಬಳಸುವ ಸರಳೀಕೃತ release flow.
>
> **releases ನಡುವೆ queue/branch ಅನ್ನು green ಆಗಿರಿಸಿ:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) ನೋಡಿ
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly). ಇದನ್ನು ನಿಯಮಿತವಾಗಿ — ಮತ್ತು ವಿಶೇಷವಾಗಿ ಈ checklist ಗೆ **ಮುನ್ನ** — ನಡೆಸುವುದರಿಂದ release PR green ಆಗಿ ಆರಂಭವಾಗುತ್ತದೆ.

## TL;DR

```bash
# 1. ಆವೃತ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ + CHANGELOG ರಚಿಸಿ (skill)
/version-bump-cc patch    # ಅಥವಾ minor/major

# 2. ಗುಣಮಟ್ಟದ ಗೇಟ್ ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ನಡೆಸಿ
npm run check              # lint + tests
npm run test:coverage      # ಸಂಪೂರ್ಣ coverage gate (60/60/60/60)

# 3. Build ಮತ್ತು smoke test
npm run build
npm run test:e2e           # ಐಚ್ಛಿಕ ಆದರೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ

# 4. release ರಚಿಸಿ (skill)
/generate-release-cc

# 5. Deploy ಮಾಡಿ (skill)
/deploy-vps-both-cc        # ಅಥವಾ akamai-cc / local-cc

# 6. release evidences ಸಂಗ್ರಹಿಸಿ (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51 ರಿಂದ default) — ವಿನಂತಿಯ ಮೇರೆಗೆ staged, fallback ಆಗಿ direct

`npm-publish.yml` default ಆಗಿ **npm Trusted Publishing (OIDC)** ಮೂಲಕ publish ಮಾಡುತ್ತದೆ: `stage-npm` job (github-hosted), ಆ run ಗಾಗಿ GitHub ನ id-token ಅನ್ನು ಅಲ್ಪಾವಧಿಯ npm credential ಆಗಿ ವಿನಿಮಯ ಮಾಡುತ್ತದೆ — repository secrets ನಲ್ಲಿ ದೀರ್ಘಾವಧಿಯ npm token ಇಲ್ಲ, 2FA prompt ಇಲ್ಲ, provenance ಜೋಡಿಸಲಾಗುತ್ತದೆ.
2FA ಅನ್ನು skip ಮಾಡುವ tokens ಈಗ ನಿವೃತ್ತಿಗೊಳಿಸಲಾಗುತ್ತಿರುವುದರಿಂದ, ಇದು npm sanctions ಗೆ ಇರುವ bypass ಆಗಿದೆ;
WS1.3 guarantee ಅನ್ನು ಉಳಿಸಿಕೊಂಡು, project v3.8.48 ವರೆಗೆ ಹೊಂದಿದ್ದ ಸಂಪೂರ್ಣ ಸ್ವಯಂಚಾಲಿತ flow ಅನ್ನು ಇದು ಮರುಸ್ಥಾಪಿಸುತ್ತದೆ (ಸೋರಿಕೆಯಾದ token ಒಂಟಿಯಾಗಿ publish ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ — token ಇರುವುದೇ ಇಲ್ಲ).

**ಒಮ್ಮೆ ಮಾತ್ರದ setup (owner):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). ಇದು ಸಿದ್ಧವಾಗುವವರೆಗೆ, automatic step `ENEEDAUTH` ಸಹಿತ ವಿಫಲವಾಗುತ್ತದೆ:
`publish_mode=staged` (ಕೆಳಗೆ) ಅಥವಾ `direct` ಬಳಸಿ ಮರು-dispatch ಮಾಡಿ.

Publish ಮಾಡದೆ ಅದರ tarball ಮತ್ತು install matrix ಅನ್ನು validate ಮಾಡಲು candidate ref ನಲ್ಲಿ `dry_run=true` ಜೊತೆಗೆ `npm-publish.yml` ಅನ್ನು dispatch ಮಾಡಿ. Run summary SHA-256 ಅನ್ನು ದಾಖಲಿಸುತ್ತದೆ.

### Staged publishing (ವಿನಂತಿಯ ಮೇರೆಗೆ — `publish_mode=staged`)

npm-publish workflow ಈಗ ನೇರವಾಗಿ publish ಮಾಡುವುದಿಲ್ಲ: ಅದು packed tarball (`check:pack-boot`) ಅನ್ನು boot ಮಾಡಿ, ನಂತರ `npm stage publish` ನಡೆಸುತ್ತದೆ — ನಿಖರ bytes ಅನ್ನು registry ಯಲ್ಲಿ park ಮಾಡಲಾಗುತ್ತದೆ, **owner approve ಮಾಡುವವರೆಗೆ install ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ**. Human 2FA gate proof ನಂತರಕ್ಕೆ ಸರಿಸಲಾಗಿದೆ, ಅದಕ್ಕೂ ಮುನ್ನ ಅಲ್ಲ.

**Workflow green ಆದ ನಂತರ owner flow:**

1. `npm stage list omniroute` — stage id ಅನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ (workflow summary ಯಲ್ಲಿಯೂ ಮುದ್ರಿಸಲಾಗುತ್ತದೆ).
2. Staged bytes ಅನ್ನು ಪರಿಶೀಲಿಸಿ (ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ): `npm stage download <id>` ಚಾಲನೆ ಮಾಡಿ, ನಂತರ download ಮಾಡಿದ tarball ಅನ್ನು temp prefix ಗೆ install ಮಾಡಿ ಮತ್ತು boot ಮಾಡಿ (`npm run check:pack-boot` CI ಯಲ್ಲಿ pack→install→boot verdict ಅನ್ನು ಇದೇ ರೀತಿಯಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತಗೊಳಿಸುತ್ತದೆ).
3. `npm stage approve <id>` — 2FA prompt ನಿಜವಾದ publish ಆಗಿದೆ. `npm stage reject <id>` discard ಮಾಡುತ್ತದೆ.
4. Post-publish net: post-publish verifier (v3.8.49 plan ನ WS1.4), public registry ಯಿಂದ published version ಅನ್ನು clean container ನಲ್ಲಿ install ಮಾಡಿ boot ಮಾಡುತ್ತದೆ.

**ತುರ್ತು fallback:** `workflow_dispatch` ಜೊತೆಗೆ `publish_mode=direct`, ಹಳೆಯ ತಕ್ಷಣದ `npm publish` ಅನ್ನು ಮರುಸ್ಥಾಪಿಸುತ್ತದೆ (staging ತಾನೇ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡದಿದ್ದರೆ ಮಾತ್ರ ಬಳಸಿ; ಕಾರಣವನ್ನು ದಾಖಲಿಸಿ).

**ಒಮ್ಮೆ ಮಾತ್ರದ hardening (owner, npmjs.com):** `omniroute` ಗಾಗಿ Trusted Publisher ಅನ್ನು stage-only mode ನಲ್ಲಿ configure ಮಾಡಿ; ಇದರಿಂದ ಸೋರಿಕೆಯಾದ ದೀರ್ಘಾವಧಿಯ token ಎಲ್ಲಿಂದಲೂ ನೇರವಾಗಿ `npm publish` ಮಾಡಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ — CI ಕೇವಲ stage ಮಾಡಬಹುದು; owner ನ 2FA ಮಾತ್ರ releases ಮಾಡುತ್ತದೆ.

**Broken-artifact playbook (ಬದಲಾವಣೆ ಇಲ್ಲ):** default reflex ಆಗಿ `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` ಬಳಸಿ (ನಿಮಿಷಗಳಲ್ಲಿ, reversible); 72h/no-dependents window ಒಳಗೆ ಮಾತ್ರ `npm unpublish` ಬಳಸಿ ಮತ್ತು ಅದನ್ನು ಎಂದಿಗೂ ಮೊದಲ ಹೆಜ್ಜೆಯನ್ನಾಗಿ ಮಾಡಬೇಡಿ. Docker: version tag ಅನ್ನು ಎಂದಿಗೂ rewrite ಮಾಡಬೇಡಿ — rollback ಎಂದರೆ `latest` ಅನ್ನು ಕೊನೆಯ ಉತ್ತಮ digest ಗೆ repoint ಮಾಡುವುದು.

**Docker Hub `latest` (ಪ್ರತಿ stable SemVer publish ನಲ್ಲಿ ಅಗತ್ಯ):** `docker-publish` workflow `X.Y.Z` ಮತ್ತು, `should-promote-latest.sh` ಇದು ಅತಿ ಹೆಚ್ಚಿನ stable SemVer ಎಂದು ಒಪ್ಪಿದಾಗ, `:latest` ಎರಡನ್ನೂ **ಒಂದೇ digest** ಜೊತೆಗೆ tag ಮಾಡಬೇಕು. Job ನಂತರ: Hub `latest` digest ಹೊಸ SemVer digest ಗೆ ಸಮನಾಗಿರಬೇಕು ಮತ್ತು `last_updated` ಬದಲಾಗಿರಬೇಕು. Release notes ನಲ್ಲಿ git ನಲ್ಲೇ ಇರುವ fixes ಬಗ್ಗೆ ಮಾತನಾಡುತ್ತಿರುವಾಗ `:latest` ಅನ್ನು ಹಳೆಯ build ನಲ್ಲಿ ಉಳಿಸಬೇಡಿ. Compose quickstarts `:latest` ಬಳಸುತ್ತವೆ; GitOps `X.Y.Z` ಗೆ pin ಮಾಡುವುದನ್ನು ಮುಂದುವರಿಸಬೇಕು. ನೋಡಿ [Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) ಮತ್ತು #10317.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub ಒಂದು repository ಅನ್ನು namespaces ನಡುವೆ move ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ `diegosouzapw/omniroute` ತನ್ನ pull history ಮತ್ತು ಪ್ರತಿಯೊಂದು release ಅನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ, ಹಾಗೂ `docker-publish` ನ `mirror-org-dockerhub` job ಪ್ರತಿಯೊಂದು released version ಅನ್ನು (ಮತ್ತು promote ಮಾಡಿದಾಗ `:latest` ಅನ್ನು) `ghcr.io/cheaper-inference/omniroute` ಇಂದ organization repository ಗೆ copy ಮಾಡುತ್ತದೆ. ಇದಕ್ಕೆ `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` secrets ಅಗತ್ಯವಿದೆ; ಅವುಗಳಿಲ್ಲದಿದ್ದರೆ job "Docker Hub org mirror skipped" warning ಜೊತೆಗೆ green ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆ ಮತ್ತು ಇತರ registries ಸಾಮಾನ್ಯವಾಗಿ publish ಆಗುತ್ತವೆ. ಅಲ್ಲಿ released version ಅನ್ನು publish ಮಾಡಲು, **Actions → Mirror Docker image to the Docker Hub org → Run workflow** ಚಾಲನೆ ಮಾಡಿ; `version=X.Y.Z` (ಮತ್ತು ಅತಿ ಹೆಚ್ಚಿನ stable version ಗಾಗಿ `promote_latest`) ನೀಡಿ: ಇದು images ಅನ್ನು ಮರುbuild ಮಾಡದೆ, ಈಗಿರುವ images ಅನ್ನು copy ಮಾಡುತ್ತದೆ. ಆ repository ಯ Docker Hub overview ಅನ್ನು ಕೈಯಾರೆ set ಮಾಡಬೇಕು: Organization Access Tokens ಅನ್ನು edit ಮಾಡುವ API ಯನ್ನು ಅದು ನಿರಾಕರಿಸುತ್ತದೆ.

ಅದೇ workflow 2027-06-30 ರವರೆಗೆ ಪ್ರತಿಯೊಂದು release ಅನ್ನು legacy GHCR package `ghcr.io/diegosouzapw/omniroute` ಗೆ ಸಹ copy ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಅದಕ್ಕೆ pin ಮಾಡಿರುವ installs update ಆಗುತ್ತಲೇ ಇರುತ್ತವೆ; ಅದರ index ನಲ್ಲಿ "moved to `ghcr.io/cheaper-inference/omniroute`" ಎಂಬ description ಇದೆ. ಇದಕ್ಕೆ `GHCR_LEGACY_TOKEN` secret ಅಗತ್ಯವಿದೆ (`diegosouzapw` ನ `write:packages` ಹೊಂದಿರುವ classic personal access token); ಅದು ಇಲ್ಲದಿದ್ದರೆ job "Legacy GHCR mirror skipped" warning ಜೊತೆಗೆ skip ಆಗುತ್ತದೆ.

## ಹಾಟ್ಫಿಕ್ಸ್ ವೇಗದ-ಮಾರ್ಗ (ಲೇಬಲ್ `hotfix`)

`hotfix` ಲೇಬಲ್ ಹೊಂದಿರುವ PR ಭಾರವಾದ CI ಮ್ಯಾಟ್ರಿಕ್ಸ್ (9-ಶಾರ್ಡ್ E2E, coverage ratchet,
quality-gate, quality-extended) ಅನ್ನು ಬಿಟ್ಟು, ವೇಗವಾದ ಮತ್ತು ಹೆಚ್ಚಿನ-ಸಿಗ್ನಲ್ ಗೇಟ್ಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ: build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
ಮತ್ತು tarball boot-smoke (`check:pack-boot`). ಗುರಿ: ಸುಮಾರು 33 ನಿಮಿಷಗಳ ಬದಲಿಗೆ ≤15 ನಿಮಿಷಗಳಲ್ಲಿ ಹಸಿರು ಸ್ಥಿತಿ.

**ಪ್ರವೇಶ ನೀತಿ — ನಾಲ್ಕೂ ಅಗತ್ಯ (Chromium/VS Code/Node ತುರ್ತು ಮಾರ್ಗಗಳ ಮಾದರಿಯಲ್ಲಿ):**

1. **ತೀವ್ರತೆ**: ಉತ್ಪಾದನಾ ವ್ಯವಸ್ಥೆ ಮುರಿದಿದೆ — ಪ್ರಕಟಿತ artifact boot ಸಮಯದಲ್ಲಿ crash ಆಗುತ್ತದೆ / ಭದ್ರತಾ ಪರಿಹಾರ ಅಗತ್ಯವಿದೆ / release ಬಳಸುವ ಪ್ರತಿಯೊಬ್ಬ ಬಳಕೆದಾರರೂ ಪರಿಣಾಮಕ್ಕೊಳಗಾಗಿದ್ದಾರೆ. "ಪ್ರಮುಖ" ಎಂದರೆ "ಮುರಿದಿದೆ" ಎಂದಲ್ಲ.
2. **ಅಧಿಕಾರ**: repository owner ಮಾತ್ರ `hotfix` ಲೇಬಲ್ ಅನ್ವಯಿಸಬಹುದು. ಲೇಬಲ್ವೇ ಅನುಮೋದನೆ — campaign PR ನಲ್ಲಿ ಎಂದಿಗೂ ಸ್ವಯಂ-ಸೇವೆ ಮಾಡಬೇಡಿ.
3. **ಪುರಾವೆ**: PR body ಯಲ್ಲಿ ಹಿಂದಿನ ಸಂಪೂರ್ಣ-ಹಸಿರು heavy run ಗೆ ಲಿಂಕ್ ಇರಬೇಕು (ಬಿಟ್ಟುಹೋಗುವ jobs ಮರು-ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಿರುವ suite), ಜೊತೆಗೆ fix ನ ಸ್ವಂತ ವಿಫಲ-ನಂತರ-ಯಶಸ್ವಿ test ಗೆ ಲಿಂಕ್ ಇರಬೇಕು.
4. **ವ್ಯಾಪ್ತಿ**: cherry-pick-only — ಕನಿಷ್ಠ fix ಮಾತ್ರ, refactors ಇಲ್ಲ, ride-alongs ಇಲ್ಲ.

ಬಿಟ್ಟುಹೋಗಿರುವ coverage/ratchet ಮೇಲ್ಮೈಯನ್ನು release branch ನ ಮುಂದಿನ full run (continuous release-green) ನಲ್ಲಿ ಮರು-ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತದೆ — ಈ ಮಾರ್ಗವು WAITING ಅನ್ನು ಮಾತ್ರ ಬಿಟ್ಟುಹೋಗುತ್ತದೆ, validation ಅನ್ನು ಎಂದಿಗೂ ಅಲ್ಲ.
Tests-only diffs (ಎಲ್ಲಾ files `tests/` ಅಡಿಯಲ್ಲಿ, `tests/e2e/` ಅಡಿಯಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ) ಯಾವುದೇ label ಇಲ್ಲದೆಯೇ E2E matrix ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬಿಟ್ಟುಹೋಗುತ್ತವೆ.

## ವಿವರವಾದ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ

### Release ಗೆ ಮುನ್ನ

- [ ] ಈ release ಗೆ ಗುರಿಯಾಗಿರುವ ಎಲ್ಲಾ PRs `release/vX.Y.0` ಗೆ merge ಆಗಿವೆ
- [ ] ಈ version ಗೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ open Linear/issue items ಮುಚ್ಚಲ್ಪಟ್ಟಿವೆ ಅಥವಾ ಮುಂದಿನ milestone ಗೆ ಮುಂದೂಡಲ್ಪಟ್ಟಿವೆ
- [ ] `release/vX.Y.0` branch ನಲ್ಲಿ CI ಹಸಿರು ಸ್ಥಿತಿಯಲ್ಲಿದೆ
- [ ] code ನಲ್ಲಿ `TODO(release)` markers ಇಲ್ಲ: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker base image ಇತ್ತೀಚಿನದಾಗಿದೆ (ಪ್ರಸ್ತುತ `node:24.15.0-trixie-slim`)

### Version ಮತ್ತು Changelog

- [ ] `/version-bump-cc <patch|minor|major>` ರನ್ ಮಾಡಿ (Claude Code skill)
  - `package.json`, `electron/package.json` ಅನ್ನು bump ಮಾಡುತ್ತದೆ
  - ಕೊನೆಯ tag ನಂತರದ git commits ನಿಂದ `CHANGELOG.md` ಅನ್ನು ಮರು-ಉತ್ಪಾದಿಸುತ್ತದೆ
  - README.md badges ಅನ್ನು ನವೀಕರಿಸುತ್ತದೆ
- [ ] CHANGELOG.md ಅನ್ನು ಕೈಯಾರೆ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ commit messages ಅನ್ನು ಸರಿಪಡಿಸಿ
- [ ] `CHANGELOG.md` ನಲ್ಲಿನ ಇತ್ತೀಚಿನ semver section `package.json` version ಗೆ ಸಮನಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿ
- [ ] ಮುಂದಿನ ಕೆಲಸಕ್ಕಾಗಿ `## [Unreleased]` ಅನ್ನು ಮೊದಲ changelog section ಆಗಿ ಇರಿಸಿ
- [ ] `docs/openapi.yaml` → `info.version` `package.json` version ಗೆ ಸಮನಾಗಿರಬೇಕು

### Code Quality

- [ ] `npm run lint` — 0 errors (warnings ಈಗಾಗಲೇ ಇದ್ದವು)
- [ ] `npm run typecheck:core` — clean
- [ ] `npm run typecheck:noimplicit:core` — clean (strict)
- [ ] `npm run check:cycles:ratchet` — frozen `metrics.cycles` ceiling ಒಳಗೆ (bare `check:cycles` ಯಾವುದೇ cycle ಇದ್ದರೂ 1 ಅನ್ನು exit ಮಾಡುತ್ತದೆ, #15281)
- [ ] `npm run check:any-budget:t11` — budget ಒಳಗೆ
- [ ] `npm run check:route-validation:t06` — clean
- [ ] `npm run check:node-runtime` — ಬೆಂಬಲಿತ runtime floor ಪೂರೈಸಲಾಗಿದೆ (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` ನಲ್ಲಿರುವ `SUPPORTED_NODE_RANGE` ಪ್ರಕಾರ; `package.json` `engines` ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ)

### Testing

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 ಪೂರೈಸಲಾಗಿದೆ (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (ಬದಲಾವಣೆಗಳು DB / handlers ಅನ್ನು ಸ್ಪರ್ಶಿಸಿದರೆ)
- [ ] `npm run test:combo:matrix` — pass (combo strategy matrix: ಎಲ್ಲಾ 22 public routing strategies ನ selection decisions ಅನ್ನು deterministic ಆಗಿ ಸಾಬೀತುಪಡಿಸುತ್ತದೆ; combo routing, strategy resolution, ಅಥವಾ fallback logic ಅನ್ನು ಸ್ಪರ್ಶಿಸಿದಾಗ ರನ್ ಮಾಡಿ)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **ಐಚ್ಛಿಕ/ಕೈಪಿಡಿ** (gated real-upstream smoke; VPS `root@192.168.0.15` ನಿಂದ read-only DB snapshot ಅನ್ನು source ಮಾಡುತ್ತದೆ; ನೈಜ providers ಅನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ, credits ವೆಚ್ಚವಾಗುತ್ತವೆ; CI ಯಲ್ಲಿ ಎಂದಿಗೂ ರನ್ ಆಗುವುದಿಲ್ಲ; gate ಇಲ್ಲದೆ cleanly skip ಆಗುತ್ತದೆ)
- [ ] `npm run test:combo:live:vps` — **ಐಚ್ಛಿಕ/ಕೈಪಿಡಿ** (Phase-3 VPS live smoke: plain Node ESM ಮೂಲಕ live `.15` server ವಿರುದ್ಧ 7 HTTP scenarios; `ssh root@192.168.0.15` ಅಗತ್ಯವಿದೆ; ಕೇವಲ `__live_test__*` combos ಅನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ/ಅಳಿಸುತ್ತದೆ; ನೈಜ providers ಅನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ; CI ಯಲ್ಲಿ ಎಂದಿಗೂ ರನ್ ಆಗುವುದಿಲ್ಲ)
- [ ] `npm run test:e2e` — pass (UI ಬದಲಾವಣೆಗಳು)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A ಬದಲಾವಣೆಗಳು)
- [ ] `npm run test:ecosystem` — pass

### Hooks (Husky ಮೌಲ್ಯೀಕರಿಸಿದವು)

Husky hooks `.husky/` ನಲ್ಲಿ ಇರುತ್ತವೆ ಮತ್ತು git operations ಸಮಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರನ್ ಆಗುತ್ತವೆ.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** ವೇಗವಾದ deterministic gates — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 ರಂದು ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ). ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ `test:unit` ಅನ್ನು ಹೊರಗಿಡುತ್ತದೆ (ನಿಧಾನ; CI `test-unit` job ಮೂಲಕ ಒಳಗೊಂಡಿದೆ).
  - release branches ಗೆ push ಮಾಡುವ ಮೊದಲು `npm run test:unit` ಅನ್ನು ಕೈಯಾರೆ ರನ್ ಮಾಡಿ.

ಯಾವುದೇ hook ವಿಫಲವಾದರೆ: ಮೂಲ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ, `--no-verify` ಬಳಸಿ bypass ಮಾಡಬೇಡಿ.

### Conventional Commits

Release ಗೆ ಬದ್ಧವಾಗಿರುವ ಎಲ್ಲಾ commits ಗಳು `type(scope): subject` format ಅನ್ನು ಅನುಸರಿಸಬೇಕು.

**ಮಾನ್ಯ types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**ಮಾನ್ಯ scopes:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Breaking changes: `BREAKING CHANGE:` footer ಸೇರಿಸಿ ಅಥವಾ scope ನಂತರ `!` ಸೇರಿಸಿ (ಉದಾ. `feat(api)!: drop /v0`).

### Documentation

- [ ] `npm run check:docs-sync` ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ (pre-commit ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಚಾಲನೆಯಾಗುತ್ತದೆ)
- [ ] `npm run check:docs-all` ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ. ಇದರ ಸಲಹಾತ್ಮಕ `check:deprecated-versions` ಪರಿಶೀಲನೆಯು OmniRouteಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಸಂಬಂಧಿಸಿದ ಆವೃತ್ತಿಗಳನ್ನು (3.6.x ಮತ್ತು ಅದಕ್ಕಿಂತ ಹಿಂದಿನವು) ಗುರುತಿಸುತ್ತದೆ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುತ್ತದೆ.
- [ ] `npm run check:env-doc-sync` 0 ಸ್ಥಿತಿಯೊಂದಿಗೆ ನಿರ್ಗಮಿಸುತ್ತದೆ — ಕೋಡ್ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ಒಪ್ಪಂದ ಅಖಂಡವಾಗಿದೆ
- [ ] `npm run check:doc-links` 0 ಸ್ಥಿತಿಯೊಂದಿಗೆ ನಿರ್ಗಮಿಸುತ್ತದೆ — ಪುನರ್ರಚನೆಯ ನಂತರ ಯಾವುದೇ ಮುರಿದ ಆಂತರಿಕ markdown ಉಲ್ಲೇಖಗಳಿಲ್ಲ
- [ ] `docs/architecture/ARCHITECTURE.md` ಅನ್ನು storage/runtime ವ್ಯತ್ಯಾಸಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ
- [ ] `docs/guides/TROUBLESHOOTING.md` ಅನ್ನು env var ಮತ್ತು ಕಾರ್ಯಾಚರಣಾ ವ್ಯತ್ಯಾಸಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ
- [ ] `.env.example` ಬದಲಾಗಿದ್ದರೆ: `docs/reference/ENVIRONMENT.md` ಅನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು UI ಹೊಂದಿದ್ದರೆ: `docs/guides/USER_GUIDE.md` ನಲ್ಲಿ ಅದರ ಉಲ್ಲೇಖವಿದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು API ಹೊಂದಿದ್ದರೆ: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` ನವೀಕರಿಸಲಾಗಿದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು module ಆಗಿದ್ದರೆ: ಮೀಸಲಾದ `docs/<MODULE>.md` ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ
- [ ] breaking change ಆಗಿದ್ದರೆ: `docs/guides/TROUBLESHOOTING.md` ನಲ್ಲಿ migration ಟಿಪ್ಪಣಿ ಇದೆ

### i18n

- [ ] `npm run i18n:check` 0 ಸ್ಥಿತಿಯೊಂದಿಗೆ ನಿರ್ಗಮಿಸುತ್ತದೆ — ಅನುವಾದ ಸ್ಥಿತಿ (`.i18n-state.json`) ಮೂಲ docsಗಳೊಂದಿಗೆ ಸಮಕಾಲಿಕವಾಗಿದೆ (strict modeನಲ್ಲಿ drift ಆದ ಮೂಲಗಳಿಲ್ಲ; ಕೊನೆಯ ಕ್ಷಣದ doc touch-upಗಳಿಗೆ warn-mode ಸಲಹೆ ಸ್ವೀಕಾರಾರ್ಹ, ಆದರೆ tagging ಮಾಡುವ ಮೊದಲು ಇದು 0 ಆಗಿರಬೇಕು)
- [ ] `npm run i18n:check-ui-coverage` 0 ಸ್ಥಿತಿಯೊಂದಿಗೆ ನಿರ್ಗಮಿಸುತ್ತದೆ — ಪ್ರತಿಯೊಂದು UI locale ಕನಿಷ್ಠ 80% coverage ಮಿತಿಯಲ್ಲಿದೆ ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲಿರುತ್ತದೆ
- [ ] `npm run i18n:sync-ui:dry` ಎಲ್ಲಾ 66 ಗುರಿ localeಗಳಲ್ಲಿ 0 missing keys ವರದಿ ಮಾಡುತ್ತದೆ (`en` ಮೂಲವನ್ನು ಹೊರತುಪಡಿಸಿ ಪ್ರತಿಯೊಂದು locale)
- [ ] ಮೂಲ English docs ಬದಲಾಗಿದ್ದರೆ, tagging ಮಾಡುವ ಮೊದಲು `npm run i18n:run` ಅನ್ನು ಚಾಲನೆ ಮಾಡಿ (`.env` ನಲ್ಲಿ `OMNIROUTE_TRANSLATION_API_KEY` ಅಗತ್ಯವಿದೆ)
- [ ] ಅನುವಾದ ಕೊಡುಗೆಗಳನ್ನು minor ಆಗಿದ್ದರೆ ಮುಂದಿನ releaseವರೆಗೆ ಮುಂದೂಡಬಹುದು (CHANGELOG ನಲ್ಲಿ ದಾಖಲಿಸಿ)

### Database Migrations

- [ ] `src/lib/db/migrations/` ನಲ್ಲಿ ಹೊಸ files ಇದ್ದರೆ:
  - [ ] ಪ್ರತಿಯೊಂದು migration idempotent ಆಗಿದೆ (`CREATE TABLE IF NOT EXISTS`, ಇತ್ಯಾದಿ)
  - [ ] Migrations ಅನ್ನು transactions ಒಳಗೆ ಸುತ್ತುವರಿಯಲಾಗಿದೆ
  - [ ] ಸರಿಯಾಗಿ ಸಂಖ್ಯೀಕರಿಸಲಾಗಿದೆ (sequenceನಲ್ಲಿ ಯಾವುದೇ gaps ಇಲ್ಲ)
- [ ] ಹೊಸ installನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: `~/.omniroute/omniroute.db` ಅಳಿಸಿ `npm run dev` ಅನ್ನು ಚಾಲನೆ ಮಾಡಿ
- [ ] ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ installನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: DB backup ತೆಗೆದುಕೊಂಡು, migration ಚಾಲನೆ ಮಾಡಿ, schema ಪರಿಶೀಲಿಸಿ
- [ ] migration tables ಅನ್ನು ಮರುಬರೆಯುತ್ತಿದ್ದರೆ WAL files (`-wal`, `-shm`) ಅನ್ನು ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸಲಾಗಿದೆ

### Provider Catalog (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod schema load ಸಮಯದಲ್ಲಿ ಮಾನ್ಯವಾಗಿದೆ
  - [ ] ಎಲ್ಲಾ providers ಅಗತ್ಯ fields (`id`, `label`, `kind`, ಇತ್ಯಾದಿ) ಹೊಂದಿವೆ
  - [ ] ಹೊಸ free providersಗಾಗಿ `freeNote` ಒದಗಿಸಲಾಗಿದೆ
  - [ ] OAuth providersಗಾಗಿ `src/lib/oauth/constants/oauth.ts` ನಲ್ಲಿ `oauthConfig` ನೋಂದಾಯಿಸಲಾಗಿದೆ
- [ ] ಹೊಸ provider ಸೇರಿಸಿದ್ದರೆ: `open-sse/executors/` ನಲ್ಲಿ ಅನುಗುಣವಾದ executor ಇದೆ
- [ ] non-OpenAI format ಆಗಿದ್ದರೆ: `open-sse/translator/` ನಲ್ಲಿ translator ಇದೆ
- [ ] Models ಅನ್ನು `open-sse/config/providerRegistry.ts` ನಲ್ಲಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ
- [ ] provider classification ಮತ್ತು routing ಅನ್ನು `tests/unit/` ನಲ್ಲಿನ unit tests ಒಳಗೊಂಡಿವೆ

### Desktop (Electron)

`electron/` ಬದಲಾಗಿದ್ದರೆ:

- [ ] `npm run electron:smoke:packaged` ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ
- [ ] ಕನಿಷ್ಠ ಒಂದಾದರೂ `:win`, `:mac`, `:linux` ಗಾಗಿ builds ಪರೀಕ್ಷಿಸಲಾಗಿದೆ
- [ ] Code signing certs ಅವಧಿ ಮೀರಿಲ್ಲ (signing ಮಾಡುತ್ತಿದ್ದರೆ)
- [ ] `electron/package.json` ಆವೃತ್ತಿಯು root `package.json` ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ
- [ ] `stable` ಗೆ release ಮಾಡುತ್ತಿದ್ದರೆ auto-update channel pointer ನವೀಕರಿಸಲಾಗಿದೆ

### Build Layout

Repository ಮೂರು ವಿಭಿನ್ನ output directories ಬಳಸುತ್ತದೆ — ಅವುಗಳನ್ನು ಎಂದಿಗೂ ಗೊಂದಲಗೊಳಿಸಬೇಡಿ:

| Directory | Purpose                                                        | Tracked?          |
| --------- | -------------------------------------------------------------- | ----------------- |
| `src/`    | Application source (TypeScript / TSX)                          | ಹೌದು              |
| `.build/` | Build intermediates — `next build` output (`distDir`)          | ಇಲ್ಲ (gitignored) |
| `dist/`   | Shippable npm bundle — `assembleStandalone` ಮೂಲಕ ಸಂಯೋಜಿಸಲಾಗಿದೆ | ಇಲ್ಲ (gitignored) |

> **Operator note:** remote VPS image directory ಇನ್ನೂ `/usr/lib/node_modules/omniroute/app/` ಆಗಿಯೇ ಉಳಿದಿದೆ.
> ಕೇವಲ **in-repo** build output ಬದಲಾಗಿದೆ (`app/` → `dist/`). deploy skills
> `dist/` contents ಅನ್ನು remote `app/` dirಗೆ rsync ಮಾಡುತ್ತವೆ — VPS pathನಲ್ಲಿ ಯಾವುದೇ ಬದಲಾವಣೆ ಅಗತ್ಯವಿಲ್ಲ.

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deployಗಾಗಿ `npm run build` ನಂತರ ಪ್ರತ್ಯೇಕವಾಗಿ `npm run build:cli` ಅನ್ನು ಚಾಲನೆ ಮಾಡಬೇಡಿ — ಒಂದೇ commandನಲ್ಲಿ clean rebuild + sentinel ಮಾಡುವ `npm run build:release` ಬಳಸಿ.

### Artifact Validation

- [ ] `npm run build:release` ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — ಯಾವುದೇ `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, ಅಥವಾ ಇತರ local residue ಇಲ್ಲ
- [ ] build ನಂತರ `dist/server.js` ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ
- [ ] ಐಚ್ಛಿಕ local packaged-runtime smoke: `npm run dev:candidate -- build` ನಂತರ `npm run dev:candidate -- validate` ಅನ್ನು ಚಾಲನೆ ಮಾಡಿದಾಗ, ಪ್ರತ್ಯೇಕಿತ `DATA_DIR` ನಲ್ಲಿ packed tarball boot ಆಗುತ್ತದೆ ಮತ್ತು `/api/health` + `/v1/models` ಪರಿಶೀಲಿಸುತ್ತದೆ ([Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) ನೋಡಿ)

### Tagging & Release

- [ ] `/generate-release-cc` (Claude Code skill) ಅನ್ನು ಚಾಲನೆ ಮಾಡಿ:
  - `vX.Y.Z` tag ರಚಿಸುತ್ತದೆ
  - tag ಮತ್ತು branch push ಮಾಡುತ್ತದೆ
  - changelog body ಯೊಂದಿಗೆ GitHub Release ತೆರೆಯುತ್ತದೆ
  - Electron installers (build ಮಾಡಿದ್ದರೆ) ಅನ್ನು attach ಮಾಡುತ್ತದೆ
- [ ] ಅಥವಾ manually:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills light rsync flow ಬಳಸುತ್ತವೆ — `npm pack` ಇಲ್ಲ, `npm i -g` ಇಲ್ಲ:

- [ ] ಗುರಿಗೆ ಹೊಂದುವ deploy skill ಬಳಸಿ:
  - `/deploy-vps-local-cc` — ಸ್ಥಳೀಯ VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ಎರಡೂ
- [ ] Deploy ಮಾಡುವ ಮೊದಲು, `dist/BUILD_SHA` == `git rev-parse --short HEAD` ಎಂಬುದನ್ನು ದೃಢೀಕರಿಸಿ
- [ ] `node_modules` ನೈಜವಾಗಿರುವ ಸ್ಥಳದಲ್ಲೇ build ನಡೆಯಬೇಕು (ಮುಖ್ಯ checkout ಅಥವಾ `npm ci` ಮಾಡಿದ worktree — symlink ಮಾಡಲಾದ worktree ಅಲ್ಲ)
- [ ] Deploy ಮಾಡಿದ instance ನ smoke test ನಡೆಸಿ:
  - `/dashboard/health` ತೆರೆಯಿರಿ → version string release ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆಯೇ ಪರಿಶೀಲಿಸಿ
  - ತಿಳಿದಿರುವ provider ವಿರುದ್ಧ `/v1/chat/completions` request ರನ್ ಮಾಡಿ
  - `/api/monitoring/health` `CLOSED` circuit breakers ಹಿಂತಿರುಗಿಸುತ್ತದೆಯೇ ಪರಿಶೀಲಿಸಿ
  - MCP transports ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆಯೇ ದೃಢೀಕರಿಸಿ (`/mcp` HTTP, `/mcp-sse` SSE)

### Release ನಂತರ

- [ ] `/capture-release-evidences-cc` (Claude Code skill) ರನ್ ಮಾಡಿ
  - ಹೊಸ ವೈಶಿಷ್ಟ್ಯಗಳ WebP screenshots/recordings ಸೆರೆಹಿಡಿಯುತ್ತದೆ
  - Release notes / blog post ಗೆ ಲಗತ್ತಿಸುತ್ತದೆ
- [ ] Release announcement ಜೊತೆಗೆ GitHub Discussions / Discord ಅನ್ನು ನವೀಕರಿಸಿ
- [ ] ಮುಂದಿನ version ಗಾಗಿ milestone ತೆರೆಯಿರಿ
- [ ] Critical ಆಗಿದ್ದರೆ: discussion ಅನ್ನು pin ಮಾಡಿ ಅಥವಾ in-app banner ಗಾಗಿ `news.json` ನಲ್ಲಿ post ಮಾಡಿ

### Radar public-launch gate

Radar announcement ಅನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ `active: false` ಜೊತೆ commit ಮಾಡಲಾಗಿದೆ. ಕೆಳಗಿನ ಪ್ರತಿಯೊಂದು ಅಂಶಕ್ಕೂ ಸಾಕ್ಷ್ಯ ದಾಖಲಿಸಿದ ನಂತರ activation ಪ್ರತ್ಯೇಕ
change ಆಗಿರುತ್ತದೆ:

- [ ] ಎಲ್ಲಾ stacked Radar PRs merge ಆಗಿವೆ ಮತ್ತು release-tip CI green ಆಗಿದೆ
- [ ] Deploy ಮಾಡಿ, Radar screens default ಆಗಿ ಗೋಚರಿಸುತ್ತಿವೆ ಮತ್ತು opt-in ಮಾಡುವವರೆಗೆ feed sync idle ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆಯೇ ದೃಢೀಕರಿಸಿ
- [ ] ಹೆಸರಿಸಲಾದ Radar host ನಲ್ಲಿ `GET /planos`, `/termos`, `/privacidade`, ಮತ್ತು `/reembolso` ಅನ್ನು smoke test ಮಾಡಿ
- [ ] Operator identity/contact/address ಮತ್ತು owner-approved legal review ಅನ್ನು private service ನಲ್ಲಿ ದಾಖಲಿಸಿ
- [ ] Test mode ನಲ್ಲಿ ಮಾತ್ರ Stripe Checkout ಮತ್ತು signed webhook ಅನ್ನು exercise ಮಾಡಿ
- [ ] ಅನುಮೋದಿತ sender/domain ಬಳಸಿ ಒಂದು encrypted transactional-email delivery ಅನ್ನು exercise ಮಾಡಿ
- [ ] Backup restore ಮತ್ತು ಒಂದು supervised, budget-capped research run ಅನ್ನು ಸಾಬೀತುಪಡಿಸಿ
- [ ] Donation evidence ಸ್ವೀಕರಿಸುವ ಮೊದಲು BRL/PIX review policy ಅನ್ನು ಅನುಮೋದಿಸಿ
- [ ] ಹಿಂದಿನ gates ಪೂರ್ಣಗೊಂಡ ನಂತರವೇ public Checkout ಅನ್ನು enable ಮಾಡಿ, ನಂತರ ಹೊಸ `news.json` ID ಅನ್ನು activate ಮಾಡಿ
- [ ] Home banner localized copy ಬಳಸುತ್ತದೆಯೇ ಮತ್ತು ಹಳೆಯ ID dismiss ಮಾಡಿದ ನಂತರ ಹೊಸ ID ಮರುಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆಯೇ ಪರಿಶೀಲಿಸಿ

## ಎಂಬೆಡೆಡ್ ಸೇವೆಗಳ ಸ್ಮೋಕ್ (v3.8.4+)

ಎಂಬೆಡೆಡ್ ಸೇವೆಗಳ ಬದಲಾವಣೆಗಳನ್ನು ಒಳಗೊಂಡ ಯಾವುದೇ ಬಿಡುಗಡೆ ಮಾಡುವ ಮೊದಲು, ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ:

### ಹೊಸ DB ಬೂಟ್ (ಮೈಗ್ರೇಶನ್ ಘರ್ಷಣೆಗಳನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ — v3.8.4 ಹಾಟ್ಫಿಕ್ಸ್ ನಂತರ ಸೇರಿಸಲಾಗಿದೆ)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — ಬೂಟ್ಗಾಗಿ 10 ಸೆಕೆಂಡ್ ಕಾಯಿರಿ
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (404 ಅಲ್ಲ, 500 ಅಲ್ಲ). ಮೈಗ್ರೇಶನ್ `071_services.sql` ಅನ್ವಯಿಸಲಾಗಿದೆ + ಸಾಲು seed ಮಾಡಲಾಗಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 ಸಾಲುಗಳನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 ಸಾಲುಗಳನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (`070_webhooks_kind_metadata.sql` ಅನ್ವಯಿಸಲಾಗಿದೆ ಎಂಬುದನ್ನು ಮಾನ್ಯಗೊಳಿಸುತ್ತದೆ).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ — ಭವಿಷ್ಯದ ಘರ್ಷಣೆಗಳ ವಿರುದ್ಧ ರಕ್ಷಿಸುತ್ತದೆ.

### 9Router

- [ ] `POST /api/services/9router/install` 2 ನಿಮಿಷಗಳೊಳಗೆ `installedVersion` ಜೊತೆಗೆ 200 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `POST /api/services/9router/start` 30 ಸೆಕೆಂಡ್ಗಳೊಳಗೆ 200 ಮತ್ತು `state: "running"` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `GET /api/services/9router/status` `health: "healthy"` ಅನ್ನು ವರದಿ ಮಾಡುತ್ತದೆ
- [ ] `"model": "9router/auto/..."` ಜೊತೆಗೆ `POST /v1/chat/completions` 200 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (9Router ಮೂಲಕ end-to-end routing)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` ಪ್ರಾಕ್ಸಿಯೊಳಗೆ 9Router native UI ಅನ್ನು ರೆಂಡರ್ ಮಾಡುತ್ತದೆ (ನೇರ `127.0.0.1:port` iframe ಇಲ್ಲ)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ ಮತ್ತು ಸೇವೆ ಸ್ವಚ್ಛವಾಗಿ ಮರುಪ್ರಾರಂಭಗೊಳ್ಳುತ್ತದೆ
- [ ] `POST /api/services/9router/stop` 200 ಮತ್ತು `state: "stopped"` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `GET /api/services/9router/logs?tail=50` ಇತ್ತೀಚಿನ ಸಾಲುಗಳನ್ನು ಒಳಗೊಂಡ `snapshot` ಈವೆಂಟ್ನೊಂದಿಗೆ SSE ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] PATH ನಲ್ಲಿ `npm` ಇಲ್ಲದ ಪರಿಸರದಲ್ಲಿ ಇನ್ಸ್ಟಾಲ್ ಮಾಡಿದಾಗ ಸ್ನೇಹಪರ (stack trace ರಹಿತ) ದೋಷ ಸಂದೇಶದೊಂದಿಗೆ 500 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 ನಿಮಿಷಗಳೊಳಗೆ 200 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `POST /api/services/cliproxy/start` 30 ಸೆಕೆಂಡ್ಗಳೊಳಗೆ 200 ಮತ್ತು `state: "running"` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` ಅನ್ನು ವರದಿ ಮಾಡುತ್ತದೆ
- [ ] `POST /api/services/cliproxy/stop` 200 ಮತ್ತು `state: "stopped"` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ

### ಭದ್ರತಾ ರಿಗ್ರೆಶನ್

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- [ ] `/api/services/*` ನಿಂದ ಬರುವ ದೋಷ ಪ್ರತಿಕ್ರಿಯೆಗಳಲ್ಲಿ `err.stack` ಅಥವಾ ಸಂಪೂರ್ಣ ಫೈಲ್ ಪಥಗಳು ಇರಬಾರದು

## v3.8.0+ ಪರಿಶೀಲನೆಗಳು

ಯಾವುದೇ v3.8.x ಬಿಡುಗಡೆ ಮಾಡುವ ಮೊದಲು, ಈ ಹೆಚ್ಚುವರಿ ಅಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ:

- [ ] `omniroute --tray` macOS ನಲ್ಲಿ ಬೂಟ್ ಆಗುತ್ತದೆ (`~/.omniroute/runtime/` ಗೆ systray2 ಇನ್ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ)
- [ ] `omniroute --tray` Linux ನಲ್ಲಿ ಬೂಟ್ ಆಗುತ್ತದೆ (DISPLAY ಅಗತ್ಯವಿದೆ; সেট್ ಮಾಡದಿದ್ದರೆ ಸೌಮ್ಯ ದೋಷ)
- [ ] `omniroute --tray` Windows ನಲ್ಲಿ ಬೂಟ್ ಆಗುತ್ತದೆ (PowerShell NotifyIcon, ಹೆಚ್ಚುವರಿ ಬೈನರಿಗಳಿಲ್ಲ)
- [ ] `omniroute config tray enable` autostart ಎಂಟ್ರಿಯನ್ನು ರಚಿಸುತ್ತದೆ; disable ಅದನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ
- [ ] `npm install -g omniroute@<this-version>` fatal exit ಇಲ್ಲದೆ postinstall ಅನ್ನು ನಡೆಸುತ್ತದೆ
- [ ] Update path optional deps ಅನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ: `omniroute update --apply` ಮತ್ತು auto-updater
      `npm install -g … --include=optional` ಅನ್ನು ನಡೆಸುತ್ತವೆ, ಆದ್ದರಿಂದ `optionalDependencies` (better-sqlite3,
      keytar, tls-client, ಮತ್ತು llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) update ನಂತರವೂ ಉಳಿಯುತ್ತವೆ. ultra `modelPath` SLM tier ಗೆ
      tinybert model ಕೂಡ ಅಗತ್ಯವಿದೆ; ಇದನ್ನು ಮೊದಲ ಬಳಕೆಯಲ್ಲಿ `${DATA_DIR}/models/llmlingua` ಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಡೌನ್ಲೋಡ್ ಮಾಡಲಾಗುತ್ತದೆ. Postinstall
      (`scripts/build/colocateOptionals.mjs`) ನಂತರ SLM optional closure ಅನ್ನು
      `dist/node_modules` ಗೆ ಸಹ-ಸ್ಥಾಪಿಸುತ್ತದೆ, ಇದರಿಂದ worker ಒಂದೇ `@huggingface/transformers` ^4.2.0
      instance ಅನ್ನು resolve ಮಾಡುತ್ತದೆ — standalone trace bundles transformers ಅನ್ನು ಮಾತ್ರ bundle ಮಾಡುತ್ತವೆ, dynamically-imported
      optionals ಅನ್ನು ಅಲ್ಲ; ಆದ್ದರಿಂದ ಇದು ಇಲ್ಲದಿದ್ದರೆ worker root ನ transformers ವಿರುದ್ಧ llmlingua-2 ಅನ್ನು ಲೋಡ್ ಮಾಡುತ್ತದೆ
      ಮತ್ತು SLM tier ಮೌನವಾಗಿ fail-open ಆಗುತ್ತದೆ.
- [ ] `.env` ಇಲ್ಲದಿದ್ದರೂ `omniroute status` ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ (CLI token path, loopback ಮಾತ್ರ)
- [ ] `curl http://localhost:20128/api/shutdown` 401 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (ಯಾವಾಗಲೂ-ರಕ್ಷಿತ route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ (loopback guard)
- [ ] ಮೊದಲ run ನಲ್ಲಿ SQLite runtime `bundled` ಗೆ resolve ಆಗುತ್ತದೆ (platform ಗಾಗಿ bundled binary ಮಾನ್ಯವಾಗಿದೆ)
- [ ] `node_modules/better-sqlite3` ಅಳಿಸಿದಾಗ SQLite runtime `runtime` ಗೆ fallback ಆಗುತ್ತದೆ
- [ ] Smart MCP filter ನಿಜವಾದ `playwright-mcp browser_snapshot` output ಅನ್ನು compress ಮಾಡುತ್ತದೆ (≥50% reduction)
- [ ] ಎಲ್ಲಾ 10 `skills/omniroute*/SKILL.md` ಫೈಲ್ಗಳನ್ನು raw GitHub URL ಮೂಲಕ ಸಾರ್ವಜನಿಕವಾಗಿ fetch ಮಾಡಬಹುದು
- [ ] ಹೊಸ setup ನಲ್ಲಿ Onboarding wizard "How It Works" tier tour ಹಂತವನ್ನು ತೋರಿಸುತ್ತದೆ
- [ ] Home dashboard tier coverage widget configured/active counts ಅನ್ನು ತೋರಿಸುತ್ತದೆ

---

## 3.9.0 LTS ಕಟ್ (3.8.58 ರಲ್ಲಿ ಅಭ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ)

v3.8.59 ನಂತರದ ಮುಂದಿನ ಆವೃತ್ತಿ 3.9.0 ಆಗಿರುತ್ತದೆ, ಮತ್ತು ಅದರ ಟಿಪ್ ಎರಡು ದೀರ್ಘಕಾಲಿಕ ಬ್ರಾಂಚ್ಗಳಾಗಿ ಪರಿಣಮಿಸುತ್ತದೆ:
`stable/v3` (v3 LTS ಲೈನ್, npm `latest`) ಮತ್ತು `develop` (v4, 4.0.0 ಗೆ ಹೆಚ್ಚಿಸಲಾಗುತ್ತದೆ, npm
`nightly`). ಬ್ರಾಂಚ್/ಚಾನೆಲ್ ಮಾದರಿ, ಫಾರ್ವರ್ಡ್-ಪೋರ್ಟ್ ಮತ್ತು ಲೇಬಲ್ಗಳು
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ನಲ್ಲಿ ಇವೆ; ಯೋಜನೆಯು [ROADMAP](../../ROADMAP.md) ನಲ್ಲಿ
(ಹಂತ 3) ಇದೆ. ಕಟ್ ಒಮ್ಮೆ ಮಾತ್ರ ನಡೆಯುತ್ತದೆ;
3.8.58 ಇದನ್ನು ಫೋರ್ಕ್ನಲ್ಲಿ ಆರಂಭದಿಂದ ಅಂತ್ಯದವರೆಗೆ ಅಭ್ಯಾಸಗೊಳಿಸುತ್ತದೆ, ಮತ್ತು 3.8.59
[GO/NO-GO ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯೊಂದಿಗೆ](./LTS_GO_NO_GO.md) ಮುಕ್ತಾಯಗೊಳ್ಳುತ್ತದೆ.

### ಡ್ರೈ-ರನ್ (ಓದಲು ಮಾತ್ರ, ಯಾವಾಗ ಬೇಕಾದರೂ ಸುರಕ್ಷಿತ)

```bash
npm run release:dry-run-lts-cut                       # ನಿಜವಾದ ಕಟ್: HEAD ನಿಂದ 3.9.0, ಹಿಂದಿನ ಟ್ಯಾಗ್ v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # ಮೂಲ ಕಮಿಟ್ ಅನ್ನು ನಿಗದಿಪಡಿಸಿ
```

`scripts/release/dry-run-lts-cut.mjs` ಯಾವುದನ್ನೂ ಕಾರ್ಯಗತಗೊಳಿಸುವುದಿಲ್ಲ: ಇದು git ಮತ್ತು
`gh` ಅನ್ನು ಓದಿ ಸಂಪೂರ್ಣ ಕ್ರಮವನ್ನು ಮುದ್ರಿಸುತ್ತದೆ — ಪೂರ್ವಶರತ್ತುಗಳು (ಮೂಲವು ಪರಿಹರಿಸುತ್ತದೆ, ಮೂಲ
ರೆಪೊಸಿಟರಿಯು ಸಂಪೂರ್ಣ ಇತಿಹಾಸವನ್ನು ಹೊಂದಿದೆ —
shallow clone `stable/v3` ಅನ್ನು push ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ, ಸ್ವೀಕರಿಸುವ ಬದಿಯು ಮೊದಲ grafted
parent ನಲ್ಲೇ pack ಅನ್ನು ತಿರಸ್ಕರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಂಪೂರ್ಣ clone ನಿಂದ ಕಟ್ ಮಾಡಿ ಅಥವಾ ಮೊದಲು
`git fetch --unshallow origin` ಚಲಾಯಿಸಿ — ಹಿಂದಿನ
ಟ್ಯಾಗ್ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ, `package.json` ಗುರಿ ಆವೃತ್ತಿಯಾಗಿದೆ, `release-freeze` issue ತೆರೆದಿದೆ, ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ release branch ನಲ್ಲಿ
ತೆರೆದ `Release branch not green` issue ಇಲ್ಲ —
ಅಸ್ತಿತ್ವದಲ್ಲಿರದ ಬ್ರಾಂಚ್ `?` unknown ಎಂದು ವರದಿ ಮಾಡುತ್ತದೆ, ಎಂದಿಗೂ
green ಅಲ್ಲ — omni-queue release PRಗಳನ್ನು ಲ್ಯಾಂಡ್ ಮಾಡುತ್ತದೆ (G11: `config/merge-queue/config.json` ಮಾನ್ಯವಾಗಿದೆ, ಅದರ
`bases` release branch ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತವೆ, `mode` `live` ಆಗಿದೆ, ಅದರ ಲೇಬಲ್ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ), `release/*` ruleset
ಅಳಿಸುವಿಕೆ ಮತ್ತು force-push ಅನ್ನು ಇನ್ನೂ ತಡೆಯುತ್ತದೆ, ಮತ್ತು
`stable/v3` ಹಾಗೂ `develop` ಇನ್ನೂ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ), ಎರಡು ಬ್ರಾಂಚ್ ಹಂತಗಳು, ಯಾವ dormant-workflow
ಟ್ರಿಗರ್ಗಳು ಮತ್ತು `if:` ಷರತ್ತುಗಳು ಸತ್ಯವಾಗುತ್ತವೆ (ಮತ್ತು ಯಾವವು repository variable ನಿಂದ
ಗೇಟೆಡ್ ಆಗಿ ಉಳಿಯುತ್ತವೆ ಅಥವಾ canonical repository ಗೆ ಪಿನ್ ಆಗಿರುತ್ತವೆ), ನಿರೀಕ್ಷಿತ dist-tags (`latest` → 3.9.0,
`next` ಮತ್ತು `nightly` ಖಾಲಿ) ಮತ್ತು rollback. Exit `0` = `RESULT: READY`, `1` = ನಿರ್ಬಂಧಿಸುವ ಪೂರ್ವಶರತ್ತು
ವಿಫಲವಾಗಿದೆ (`✗`), `2` = ಬಳಕೆಯ ದೋಷ. `--advisory <id,...>` ಒಂದು ಪರಿಶೀಲನೆಯನ್ನು ಎಚ್ಚರಿಕೆಗೆ (`!`)
ಕಡಿಮೆಗೊಳಿಸುತ್ತದೆ, ಆದರೆ ಅದನ್ನು ಮರೆಮಾಡುವುದಿಲ್ಲ.

3.9.0 release freeze ಇನ್ನೂ ತೆರೆದಿರುವಾಗ ನಿಜವಾದ ಕಟ್ನ dry-run ಅನ್ನು ಚಲಾಯಿಸಿ — ಟ್ಯಾಗ್ ನಂತರ ಮತ್ತು Phase 12c
freeze ಅನ್ನು ತೆರವುಗೊಳಿಸುವ ಮೊದಲು ಬ್ರಾಂಚ್ಗಳನ್ನು ರಚಿಸಲಾಗುತ್ತದೆ.

### 3.8.58 ಅಭ್ಯಾಸ (ಫೋರ್ಕ್ನಲ್ಲಿ ಮಾತ್ರ)

```bash
# 1. ಅಭ್ಯಾಸದ ನಿಯತಾಂಕಗಳೊಂದಿಗೆ ಪ್ರಸ್ತುತ ಟಿಪ್ನಲ್ಲಿ ಡ್ರೈ-ರನ್ ಮಾಡಿ
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote ವಿರುದ್ಧ ಕಾರ್ಯಗತಗೊಳಿಸಿ (origin, ಅಥವಾ URL canonical
#    repository ಆಗಿರುವ ಯಾವುದೇ remote ಅನ್ನು ನಿರಾಕರಿಸಲಾಗುತ್ತದೆ; ಪ್ರತಿಯೊಂದು ಹಂತವೂ terminal ನಲ್ಲಿ ದೃಢೀಕರಣ ಕೇಳುತ್ತದೆ)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. ಫೋರ್ಕ್ನಲ್ಲಿ dormant workflows ಅನ್ನು ಅಭ್ಯಾಸಗೊಳಿಸಿ (dry-run canonical-repository
#    pin ಅನ್ನು ವರದಿ ಮಾಡುವಲ್ಲಿ workflow_dispatch), ನಂತರ rollback ಮಾಡಿ
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit ಅನ್ನು git plumbing ಬಳಸಿ ನಿರ್ಮಿಸಲಾಗುತ್ತದೆ (working tree ಅನ್ನು ಮುಟ್ಟದೆ) ಮತ್ತು cycle-open commit ನಂತೆ
ಅದೇ ಐದು ಫೈಲ್ಗಳನ್ನು bump ಮಾಡುತ್ತದೆ: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` ಮತ್ತು `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG ವಿಭಾಗ ಮತ್ತು ಅದರ i18n mirrorಗಳನ್ನು ನಂತರ `develop` ನಲ್ಲಿ ತೆರೆಯಲಾಗುತ್ತದೆ, ಅದರ ಮೊದಲ
PR ಕ್ಕಿಂತ ಮೊದಲು. ಸ್ಕ್ರಿಪ್ಟ್ npm dist-tags ಅನ್ನು ಎಂದಿಗೂ ಬದಲಾಯಿಸುವುದಿಲ್ಲ — ಅವುಗಳನ್ನು scratch packageನಲ್ಲಿ ಅಭ್ಯಾಸಗೊಳಿಸಿ.

### PR ಪೂರ್ವವೀಕ್ಷಣೆ artifact (ಒಮ್ಮೆ build ಮಾಡಿ, ಅದೇ bytes ಅನ್ನು promote ಮಾಡಿ)

`.github/workflows/preview-artifact.yml` ಒಂದು PR head ನಿಂದ ಒಂದು production tarball ಅನ್ನು build ಮಾಡಿ
ನಿಖರವಾದ ಅದೇ build ಅನ್ನು validate ಮಾಡುತ್ತದೆ (#8084 slice (a)). ಅದೇ repository ಯ PRಗಳಿಗೆ ಮಾತ್ರ; ಯಾವುದನ್ನೂ publish ಮಾಡಲಾಗುವುದಿಲ್ಲ.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # ಅಥವಾ `preview-artifact` label ಸೇರಿಸಿ
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # ಪೂರ್ವವೀಕ್ಷಣೆ install
```

run `npm ci`, `npm run build:release`, `npm run check:pack-artifact` ಅನ್ನು ಚಲಾಯಿಸಿ, tarball ಅನ್ನು pack ಮಾಡುತ್ತದೆ,
`npm run check:pack-boot` (ನಕಲಿ secrets, ತಾತ್ಕಾಲಿಕ data dir) ಅನ್ನು ಚಲಾಯಿಸುತ್ತದೆ, ಮರು-packs ಮಾಡಿ
digest ಒಂದೇ ಆಗಿರದಿದ್ದರೆ ವಿಫಲಗೊಳ್ಳುತ್ತದೆ, ನಂತರ `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) ಅನ್ನು ದಾಖಲಿಸಿ, ಮತ್ತು ಪ್ರತ್ಯೇಕ job ನಲ್ಲಿ tarball ಗೆ attest ಮಾಡುತ್ತದೆ. Preview ಅನ್ನು promote ಮಾಡುವುದೆಂದರೆ
ಆ tarball ಅನ್ನು install ಮಾಡುವುದೇ: source ನಿಂದ ಎಂದಿಗೂ ಮರು-build ಮಾಡಬೇಡಿ.

### ಕಟ್ (3.9.0, GO ನಂತರ)

1. GO ಅನ್ನು [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) ನಲ್ಲಿ ದಾಖಲಿಸಲಾಗಿದೆ.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` ಅನ್ನು ಮುದ್ರಿಸುತ್ತದೆ.
3. dry-run ಮುದ್ರಿಸುವ commands ಬಳಸಿ `origin` ನಲ್ಲಿ ಕೈಯಾರೆ ಬ್ರಾಂಚ್ಗಳನ್ನು ರಚಿಸಿ —
   ಸ್ಕ್ರಿಪ್ಟ್ `origin` ಗೆ push ಮಾಡಲು ನಿರಾಕರಿಸುತ್ತದೆ. ಪರಿಶೀಲಿಸಲಾದ develop commit ಅನ್ನು ಮರುಬಳಕೆ ಮಾಡಲು,
   ಮೊದಲು ನಿಮ್ಮ fork ವಿರುದ್ಧ 3.9.0 tip ನಲ್ಲಿ `--execute` rehearsal ಅನ್ನು ಚಲಾಯಿಸಿ; ಅದು ಎರಡೂ SHAs ಅನ್ನು ಮುದ್ರಿಸುತ್ತದೆ,
   ಮತ್ತು ಅದೇ commits ಅನ್ನು push ಮಾಡಬಹುದು:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. ಮೊದಲ PR ಬರುವ ಮೊದಲು `stable/v3` ಮತ್ತು `develop` ಅನ್ನು ರಕ್ಷಿಸಿ (ನಿಯಮಸಂಚಯಗಳು + ವಿಲೀನ ಸರತಿ).
5. ನಿಷ್ಕ್ರಿಯ ವರ್ಕ್ಫ್ಲೋಗಳು ಶಾಖೆಯ ಅಸ್ತಿತ್ವದ ಆಧಾರದ ಮೇಲೆ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತವೆ: `forward-port.yml` (`stable/v3` ಗೆ push), `validate-stable-pr.yml` (`stable/v3` ಗೆ PRಗಳು) ಮತ್ತು `nightly-v4-build.yml`
   (`develop` ಅನ್ನು build ಮಾಡುತ್ತದೆ). Go-live ಮೊದಲು, ರೆಪೊಸಿಟರಿ ಸೀಕ್ರೆಟ್ `secrets.FORWARD_PORT_TOKEN` ಅನ್ನು ಹೊಂದಿಸಿ (ಇದರಿಂದ
   forward-port PRಗಳ ಮೇಲೆ CI ನಡೆಯುತ್ತದೆ); ಮಾಲೀಕರು ರೆಪೊಸಿಟರಿ ವೇರಿಯಬಲ್ `vars.NIGHTLY_PUBLISH` ಅನ್ನು `true` ಗೆ ಹೊಂದಿಸುವವರೆಗೆ ಮತ್ತು npm Trusted Publishing `nightly-v4-build.yml` ಅನ್ನು ಅಂಗೀಕರಿಸುವವರೆಗೆ nightly publishing
   ಆಫ್ ಆಗಿಯೇ ಇರುತ್ತದೆ. ಚಾನೆಲ್ ಪರಿಹಾರಕವು `scripts/release/dist-tag.mjs` ಆಗಿದ್ದು, `npm-publish.yml` ಬಳಸುವ ಅದೇ
   ಪರಿಹಾರಕವಾಗಿದೆ.
6. ಚಾನೆಲ್ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ: `npm view omniroute dist-tags --json` ನಲ್ಲಿ `latest` = 3.9.0 ಎಂದು ಮತ್ತು v4 ಪ್ರಕಟವಾಗುವವರೆಗೆ `next` / `nightly` ಇಲ್ಲ ಎಂದು ತೋರಿಸಬೇಕು.
7. ಅಗತ್ಯವಿದ್ದರೆ ರೋಲ್ಬ್ಯಾಕ್ ಮಾಡಿ: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   ಮತ್ತು `npm dist-tag add omniroute@3.8.59 latest`.

---

## ರೋಲ್ಬ್ಯಾಕ್

ರಿಲೀಸ್ನಲ್ಲಿ ಗಂಭೀರ ಸಮಸ್ಯೆ ಇದ್ದರೆ:

1. `gh release edit vX.Y.Z --prerelease` (ಇದನ್ನು ಇತ್ತೀಚಿನ ರಿಲೀಸ್ ಅಲ್ಲವೆಂದು ಗುರುತಿಸುತ್ತದೆ)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (ಇದನ್ನು ಬಳಕೆದಾರರು ಇನ್ನೂ ಅಳವಡಿಸಿಕೊಳ್ಳದಿದ್ದರೆ ಮಾತ್ರ)
3. ಅಥವಾ: `release/vX.Y.0` ನಲ್ಲಿ ಹಾಟ್ಫಿಕ್ಸ್ ಮಾಡಿ → ಪ್ಯಾಚ್ ರಿಲೀಸ್ `vX.Y.(Z+1)`
4. ತಕ್ಷಣವೇ GitHub Discussions ಮತ್ತು Discord ನಲ್ಲಿ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಿ

## ಕಠಿಣ ನಿಯಮಗಳು

- `main` ಗೆ ಎಂದಿಗೂ ನೇರವಾಗಿ ಕಮಿಟ್ ಮಾಡಬೇಡಿ
- `main` ಅಥವಾ `release/*` ಬ್ರಾಂಚ್ಗಳಿಗೆ `git push --force` ಎಂದಿಗೂ ಬಳಸಬೇಡಿ
- Husky ಹೂಕ್ಸ್ಗಳನ್ನು ಎಂದಿಗೂ ಸ್ಕಿಪ್ ಮಾಡಬೇಡಿ (`--no-verify`)
- ಸೀಕ್ರೆಟ್ಗಳು, ಕ್ರೆಡೆನ್ಶಿಯಲ್ಗಳು ಅಥವಾ `.env` ಫೈಲ್ಗಳನ್ನು ಎಂದಿಗೂ ಕಮಿಟ್ ಮಾಡಬೇಡಿ
- ಕವರೇಜ್ ≥60/60/60/60 (ಸ್ಟೇಟ್ಮೆಂಟ್ಗಳು/ಲೈನ್ಗಳು/ಫಂಕ್ಷನ್ಗಳು/ಬ್ರಾಂಚ್ಗಳು) ಆಗಿಯೇ ಇರಬೇಕು
- `src/`, `open-sse/`, `electron/` ಅಥವಾ `bin/` ನಲ್ಲಿ ಪ್ರೊಡಕ್ಷನ್ ಕೋಡ್ ಬದಲಾಯಿಸುವಾಗ ಯಾವಾಗಲೂ ಟೆಸ್ಟ್ಗಳನ್ನು ಸೇರಿಸಿ ಅಥವಾ ನವೀಕರಿಸಿ

## ಸ್ವಯಂಚಾಲಿತ ಸಿಂಕ್ ಪರಿಶೀಲನೆ

PR ತೆರೆಯುವ ಮೊದಲು ಡಾಕ್ಸ್ ಸಿಂಕ್ ಗಾರ್ಡ್ ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ರನ್ ಮಾಡಿ:

```bash
npm run check:docs-sync
```

CI ಕೂಡಾ ಈ ಪರಿಶೀಲನೆಯನ್ನು `.github/workflows/ci.yml` ನಲ್ಲಿ (ಲಿಂಟ್ ಜಾಬ್) ರನ್ ಮಾಡುತ್ತದೆ.
