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

## npm ಟ್ರಸ್ಟೆಡ್ ಪಬ್ಲಿಷಿಂಗ್ (v3.8.51 ರಿಂದ ಡೀಫಾಲ್ಟ್) — ವಿನಂತಿಯ ಮೇರೆಗೆ ಪ್ರದರ್ಶಿಸಲಾಗಿದೆ, ನೇರವಾಗಿ ಫಾಲ್ಬ್ಯಾಕ್ ಆಗಿ

`npm-publish.yml` ಮೂಲಕ ಪ್ರಕಟಿಸುತ್ತದೆ** npm ವಿಶ್ವಾಸಾರ್ಹ ಪ್ರಕಾಶನ (OIDC)** ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ: `stage-npm` ಜಾಬ್ (github-ಹೋಸ್ಟ್ ಮಾಡಲಾದ) GitHub ನ ಐಡಿ-ಟೋಕನ್ ಅನ್ನು ಅಲ್ಪಾವಧಿಯ npm ರುಜುವಾತುಗಾಗಿ ರನ್ — ಗಾಗಿ ರೆಪೊಸಿಟರಿ ರಹಸ್ಯಗಳಲ್ಲಿ ದೀರ್ಘಾವಧಿಯ npm ಟೋಕನ್ ಇಲ್ಲ, 2FA ಪ್ರಾಂಪ್ಟ್ ಇಲ್ಲ, ಮೂಲವನ್ನು ಲಗತ್ತಿಸಲಾಗಿದೆ. ಅದು ಬೈಪಾಸ್ npm ನಿರ್ಬಂಧಗಳು ಈಗ 2FA ಅನ್ನು ಬಿಟ್ಟುಬಿಡುವ ಟೋಕನ್ಗಳನ್ನು ನಿವೃತ್ತಗೊಳಿಸಲಾಗುತ್ತಿದೆ; ಇದು WS1.3 ಗ್ಯಾರಂಟಿ (ಸೋರಿಕೆಯಾದ ಟೋಕನ್ ಮಾತ್ರ — ಪ್ರಕಟಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ ಯಾವುದೇ ಟೋಕನ್ ಇಲ್ಲ) ಯೋಜನೆಯು v3.8.48 ವರೆಗಿನ ಸಂಪೂರ್ಣ ಸ್ವಯಂಚಾಲಿತ ಹರಿವನ್ನು ಮರುಸ್ಥಾಪಿಸುತ್ತದೆ.

**ಒಂದು-ಬಾರಿ ಸೆಟಪ್ (ಮಾಲೀಕರು):** npmjs.com → ಪ್ಯಾಕೇಜ್ `omniroute` → ಸೆಟ್ಟಿಂಗ್ಗಳು → _Trusted Publisher_ → GitHub: ಮಾಲೀಕರು `diegosouzapw`, repo `OmniRoute`, ವರ್ಕ್ಫ್ಲೋ `npm-publish.yml` (ಪರಿಸರ: ಯಾವುದೂ ಇಲ್ಲ). ಅದು ಇರುವವರೆಗೆ, ಸ್ವಯಂಚಾಲಿತ ಹಂತವು `ENEEDAUTH` ನೊಂದಿಗೆ ವಿಫಲಗೊಳ್ಳುತ್ತದೆ: `publish_mode=staged` (ಕೆಳಗೆ) ಅಥವಾ `direct` ನೊಂದಿಗೆ ಮರು-ರವಾನೆ ಮಾಡಿ.

ಅದರ ಟಾರ್ಬಾಲ್ ಅನ್ನು ಮೌಲ್ಯೀಕರಿಸಲು ಮತ್ತು ಪ್ರಕಟಿಸದೆಯೇ ಮ್ಯಾಟ್ರಿಕ್ಸ್ ಅನ್ನು ಸ್ಥಾಪಿಸಲು `dry_run=true` ನೊಂದಿಗೆ ಅಭ್ಯರ್ಥಿಯ ref ಅನ್ನು `npm-publish.yml`. ರನ್ ಸಾರಾಂಶವು SHA-256 ಅನ್ನು ದಾಖಲಿಸುತ್ತದೆ.

### ಹಂತಹಂತದ ಪ್ರಕಟಣೆ (ವಿನಂತಿಯ ಮೇರೆಗೆ — `publish_mode=staged`)

npm-publish ವರ್ಕ್ಫ್ಲೋ ಇನ್ನು ಮುಂದೆ ನೇರವಾಗಿ ಪ್ರಕಟಿಸುವುದಿಲ್ಲ: ಇದು ಪ್ಯಾಕ್ ಮಾಡಲಾದ ಟಾರ್ಬಾಲ್ (`check:pack-boot`) ಅನ್ನು ಬೂಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ನಂತರ `npm stage publish` — ರನ್ ಮಾಡುತ್ತದೆ ನಿಖರವಾದ ಬೈಟ್ಗಳನ್ನು ನೋಂದಾವಣೆಯಲ್ಲಿ ನಿಲುಗಡೆ ಮಾಡಲಾಗುತ್ತದೆ,** ಸ್ಥಾಪಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ** ಮಾಲೀಕರು ಅನುಮೋದಿಸುವವರೆಗೆ. ಮಾನವ 2FA ಗೇಟ್ ಪುರಾವೆಯನ್ನು AFTER ಗೆ ಸ್ಥಳಾಂತರಿಸಿದೆ, ಅದರ ಮೊದಲು ಅಲ್ಲ.

**ಕೆಲಸದ ಹರಿವು ಹಸಿರು ಬಣ್ಣಕ್ಕೆ ಹೋದ ನಂತರ ಮಾಲೀಕರ ಹರಿವು:**

1. `npm stage list omniroute` — ಹಂತ ಐಡಿಯನ್ನು ಹುಡುಕಿ (ವರ್ಕ್ಫ್ಲೋ ಸಾರಾಂಶದಲ್ಲಿ ಸಹ ಮುದ್ರಿಸಲಾಗಿದೆ).
2. ಹಂತಹಂತದ ಬೈಟ್ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ (ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ): `npm stage download <id>`, ನಂತರ ಡೌನ್ಲೋಡ್ ಮಾಡಿದ ಟಾರ್ಬಾಲ್ ಅನ್ನು ತಾತ್ಕಾಲಿಕ ಪೂರ್ವಪ್ರತ್ಯಯಕ್ಕೆ ಸ್ಥಾಪಿಸಿ ಮತ್ತು ಅದನ್ನು ಬೂಟ್ ಮಾಡಿ (`npm run check:pack-boot` ಅದೇ ಪ್ಯಾಕ್ ಅನ್ನು ಸ್ವಯಂಚಾಲಿತಗೊಳಿಸುತ್ತದೆ→ ಇನ್ಸ್ಟಾಲ್→ ಬೂಟ್ ತೀರ್ಪು CI ನಲ್ಲಿ ).
3. `npm stage approve <id>` — 2FA ಪ್ರಾಂಪ್ಟ್ IS ಪ್ರಕಟಿಸಿ. `npm stage reject <id>` ತಿರಸ್ಕರಿಸುತ್ತದೆ.
4. ಪೋಸ್ಟ್-ಪಬ್ಲಿಷ್ ನೆಟ್: ಪೋಸ್ಟ್-ಪಬ್ಲಿಶ್ ವೆರಿಫೈಯರ್ (v3.8.49 ಪ್ಲಾನ್ನ WS1.4) ಪ್ರಕಟಿತ ಆವೃತ್ತಿಯನ್ನು ಸಾರ್ವಜನಿಕ ನೋಂದಾವಣೆಯಿಂದ ಕ್ಲೀನ್ ಕಂಟೇನರ್ನಲ್ಲಿ ಸ್ಥಾಪಿಸುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಬೂಟ್ ಮಾಡುತ್ತದೆ.

**ತುರ್ತು ಹಿನ್ನಡೆ:** `publish_mode=direct` ಜೊತೆಗೆ `workflow_dispatch` ಲೆಗಸಿ ತಕ್ಷಣದ `npm publish` ಮರುಸ್ಥಾಪಿಸುತ್ತದೆ (ಸ್ಟೇಜಿಂಗ್ ಸ್ವತಃ ತಪ್ಪಾಗಿ ವರ್ತಿಸಿದರೆ ಮಾತ್ರ ಬಳಸಿ; ಏಕೆ ಎಂದು ದಾಖಲಿಸಿ).

**ಒಂದು ಬಾರಿ ಗಟ್ಟಿಯಾಗುವುದು (ಮಾಲೀಕ, npmjs.com):** `omniroute` ಗಾಗಿ ವಿಶ್ವಾಸಾರ್ಹ ಪ್ರಕಾಶಕರನ್ನು ಹಂತ-ಮಾತ್ರ ಮೋಡ್ನಲ್ಲಿ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ ಆದ್ದರಿಂದ ಸೋರಿಕೆಯಾದ ದೀರ್ಘಾವಧಿಯ ಟೋಕನ್ ಎಲ್ಲಿಂದಲಾದರೂ ನೇರವಾಗಿ `npm publish` ಸಾಧ್ಯವಿಲ್ಲ — CI ಮಾತ್ರ ಹಂತವನ್ನು ಮಾಡಬಹುದು; ಮಾಲೀಕರ 2FA ಬಿಡುಗಡೆಗಳು ಮಾತ್ರ.

**ಬ್ರೋಕನ್-ಆರ್ಟಿಫ್ಯಾಕ್ಟ್ ಪ್ಲೇಬುಕ್ (ಬದಲಾಗಿಲ್ಲ):** ಡಿಫಾಲ್ಟ್ ರಿಫ್ಲೆಕ್ಸ್ ಆಗಿ `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (ನಿಮಿಷಗಳು, ಹಿಂತಿರುಗಿಸಬಹುದಾದ); `npm unpublish` 72h/no-dependents ವಿಂಡೋದ ಒಳಗೆ ಮಾತ್ರ ಮತ್ತು ಮೊದಲ ನಡೆಯಲ್ಲ. Docker: ಆವೃತ್ತಿ ಟ್ಯಾಗ್ ಅನ್ನು ಎಂದಿಗೂ ಪುನಃ ಬರೆಯಬೇಡಿ — ರೋಲ್ಬ್ಯಾಕ್ `latest` ಕೊನೆಯ ಉತ್ತಮ ಡೈಜೆಸ್ಟ್ಗೆ ಮರುಪಾಯಿಂಟ್ ಮಾಡುತ್ತಿದೆ.

**Docker ಹಬ್ `latest` (ಪ್ರತಿ ಸ್ಥಿರವಾದ SemVer ಪ್ರಕಟಣೆಯಲ್ಲಿ ಅಗತ್ಯವಿದೆ):** `docker-publish` ವರ್ಕ್ಫ್ಲೋ ಅನ್ನು ಟ್ಯಾಗ್ ಮಾಡಬೇಕು** ಎರಡೂ** `X.Y.Z` ಮತ್ತು, `should-promote-latest.sh` ಒಪ್ಪಿದಾಗ ಇದು ಅತ್ಯುನ್ನತ ಸ್ಥಿರವಾದ SemVer, `:latest` ಜೊತೆಗೆ** ಅದೇ ಡೈಜೆಸ್ಟ್** . ಕೆಲಸದ ನಂತರ: Hub `latest` ಡೈಜೆಸ್ಟ್ ಹೊಸ SemVer ಡೈಜೆಸ್ಟ್ ಮತ್ತು `last_updated` ಸರಿಸುವಿಕೆಗೆ ಸಮನಾಗಿರುತ್ತದೆ. `:latest` ಹಳೆಯ ಬಿಲ್ಡ್ನಲ್ಲಿ ಬಿಡಬೇಡಿ, ಆದರೆ ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳು git ನಲ್ಲಿ ಮಾತ್ರ ಇರುವ ಪರಿಹಾರಗಳ ಬಗ್ಗೆ ಮಾತನಾಡುತ್ತವೆ. `:latest` ಬಳಸಿ ಕ್ವಿಕ್ಸ್ಟಾರ್ಟ್ಗಳನ್ನು ರಚಿಸಿ; GitOps `X.Y.Z` ಪಿನ್ ಮಾಡುತ್ತಲೇ ಇರಬೇಕು. [Docker ಬಿಡುಗಡೆ ಚಾನಲ್ಗಳು](../guides/DOCKER_GUIDE.md#release-channels) ಮತ್ತು #10317 ನೋಡಿ.

**Docker ಹಬ್ ಸಂಸ್ಥೆಯ ರೆಪೊಸಿಟರಿ (`cheaperinference/omniroute`):** Docker Hub ನೇಮ್ಸ್ಪೇಸ್ಗಳ ನಡುವೆ ರೆಪೊಸಿಟರಿಯನ್ನು ಸರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ `diegosouzapw/omniroute` ಅದರ ಪುಲ್ ಇತಿಹಾಸ ಮತ್ತು ಪ್ರತಿ ಬಿಡುಗಡೆಯನ್ನು ಇರಿಸುತ್ತದೆ, ಮತ್ತು `docker-publish` ನ `mirror-org-dockerhub` ಕೆಲಸವು ಪ್ರತಿ ಬಿಡುಗಡೆಯಾದ ಆವೃತ್ತಿಯನ್ನು (ಮತ್ತು `:latest` ಅನ್ನು ಪ್ರಚಾರ ಮಾಡಿದಾಗ) `ghcr.io/cheaper-inference/omniroute` ನಿಂದ ಸಂಸ್ಥೆಯ ರೆಪೊಸಿಟರಿಗೆ ನಕಲಿಸುತ್ತದೆ. ಇದಕ್ಕೆ `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ರಹಸ್ಯಗಳು ಅಗತ್ಯವಿದೆ; ಅವರಿಲ್ಲದೆ ಕೆಲಸವು "Docker Hub org ಮಿರರ್ ಸ್ಕಿಪ್ಡ್" ಎಚ್ಚರಿಕೆಯೊಂದಿಗೆ ಹಸಿರಾಗಿರುತ್ತದೆ ಮತ್ತು ಇತರ ನೋಂದಣಿಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಪ್ರಕಟಿಸುತ್ತವೆ. ಬಿಡುಗಡೆಯಾದ ಆವೃತ್ತಿಯನ್ನು ನಂತರ ಪ್ರಕಟಿಸಲು, ರನ್ ಮಾಡಿ** ಕ್ರಿಯೆಗಳು → Docker ಚಿತ್ರವನ್ನು Docker Hub org → ಗೆ ಪ್ರತಿಬಿಂಬಿಸಿ ವರ್ಕ್ಫ್ಲೋ ರನ್ ಮಾಡಿ** `version=X.Y.Z` ಜೊತೆಗೆ (ಮತ್ತು `promote_latest` ಅತ್ಯುನ್ನತ ಸ್ಥಿರ ಆವೃತ್ತಿಗಾಗಿ): ಇದು ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಚಿತ್ರಗಳನ್ನು ನಕಲಿಸುತ್ತದೆ, ಯಾವುದೇ ಮರುನಿರ್ಮಾಣವಿಲ್ಲ. ಆ ರೆಪೊಸಿಟರಿಯ Docker ಹಬ್ ಅವಲೋಕನವನ್ನು ಕೈಯಿಂದ ಹೊಂದಿಸಲಾಗಿದೆ: ಅದನ್ನು ಸಂಪಾದಿಸುವ API ಸಂಸ್ಥೆ ಪ್ರವೇಶ ಟೋಕನ್ಗಳನ್ನು ತಿರಸ್ಕರಿಸುತ್ತದೆ. `deploy/dockerhub/README.md` ನ ವಿಷಯಗಳನ್ನು ಅಂಟಿಸಿ, ಅದೇ ಫೈಲ್ ಅನ್ನು ಪ್ರಕಟಿಸುವ ಕೆಲಸದ ಹರಿವು `diegosouzapw/omniroute` ಗೆ ಕಳುಹಿಸುತ್ತದೆ.

ಅದೇ ವರ್ಕ್ಫ್ಲೋ 2027-06-30 ರವರೆಗೆ ಪ್ರತಿ ಬಿಡುಗಡೆಯನ್ನು ಲೆಗಸಿ GHCR ಪ್ಯಾಕೇಜ್ `ghcr.io/diegosouzapw/omniroute` ಗೆ ನಕಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಇನ್ನೂ ಪಿನ್ ಮಾಡಲಾದ ಇನ್ಸ್ಟಾಲ್ಗಳು ನವೀಕರಿಸುತ್ತಲೇ ಇರುತ್ತವೆ; ಅದರ ಸೂಚ್ಯಂಕವು " `ghcr.io/cheaper-inference/omniroute` ಗೆ ಸರಿಸಲಾಗಿದೆ" ವಿವರಣೆಯನ್ನು ಹೊಂದಿದೆ. ಇದಕ್ಕೆ `GHCR_LEGACY_TOKEN` ರಹಸ್ಯದ ಅಗತ್ಯವಿದೆ ( `write:packages` ನೊಂದಿಗೆ `diegosouzapw` ನ ಕ್ಲಾಸಿಕ್ ವೈಯಕ್ತಿಕ ಪ್ರವೇಶ ಟೋಕನ್ ); ಅದಿಲ್ಲದೇ ಕೆಲಸವು "ಲೆಗಸಿ GHCR ಮಿರರ್ ಸ್ಕಿಪ್ಡ್" ಎಚ್ಚರಿಕೆಯೊಂದಿಗೆ ಸ್ಕಿಪ್ ಆಗುತ್ತದೆ.

### ಫ್ರೀಜ್ ಬಿಡುಗಡೆಗಾಗಿ ಅಭ್ಯರ್ಥಿ ಚಿತ್ರ

`docker-publish` ಸ್ಕಿಪ್ಸ್ ಡೀಫಾಲ್ಟ್ ಶಾಖೆಯಾಗಿ ನಿಲ್ಲಿಸಿದ ನಂತರ ಬಿಡುಗಡೆ ಶಾಖೆಗೆ ತಳ್ಳುತ್ತದೆ. ಟ್ಯಾಗ್ ಮಾಡುವ ಮೊದಲು, ಹಸ್ತಚಾಲಿತವಾಗಿ ರನ್ ಮಾಡಿ**Docker ಅಭ್ಯರ್ಥಿ ಚಿತ್ರ** `ref` ಜೊತೆಗೆ ಫ್ರೀಜ್ ರಿಲೀಸ್ ಬ್ರಾಂಚ್ ಅಥವಾ ಫುಲ್ ಕಮಿಟ್ SHA ಗೆ ಹೊಂದಿಸಲಾಗಿದೆ. ವರ್ಕ್ಫ್ಲೋ ಚಿತ್ರವನ್ನು ನಿರ್ಮಿಸುತ್ತದೆ, ಸ್ಮೋಕ್-ಟೆಸ್ಟ್ ಲಾಗಿನ್ ಮತ್ತು ಪಾಸ್ಕೀಗಳು, ಮತ್ತು ಡೀಫಾಲ್ಟ್ ಆಗಿ ಚಿತ್ರವನ್ನು ಪ್ರಕಟಿಸದೆ 3-ದಿನದ ಕಲಾಕೃತಿಯಾಗಿ ಇರಿಸುತ್ತದೆ.

### DigitalOcean ಮಾರುಕಟ್ಟೆಯ ಚಿತ್ರ

ಒಮ್ಮೆ ವರ್ಕ್ಫ್ಲೋ ಡೀಫಾಲ್ಟ್ ಶಾಖೆಯನ್ನು ತಲುಪಿದಾಗ, [DigitalOcean ಮಾರ್ಕೆಟ್ಪ್ಲೇಸ್ ಇಮೇಜ್ ವರ್ಕ್ಫ್ಲೋ](../../.github/workflows/digitalocean-marketplace.yml) ಯಶಸ್ವಿಯಾಗಿ ಅನುಸರಿಸಬಹುದು** Docker ಹಬ್ಗೆ ಪ್ರಕಟಿಸಿ** ಸ್ಥಿರ ಟ್ಯಾಗ್ಗಾಗಿ ರನ್ ಮಾಡಿ. ರೆಪೊಸಿಟರಿ ವೇರಿಯೇಬಲ್ `DO_MARKETPLACE_AUTO` ಡೀಫಾಲ್ಟ್ ಆಗಿ ಹಸ್ತಚಾಲಿತ ರವಾನೆಗೆ ಹೊಂದಿಸದಿದ್ದಾಗ ಮಾತ್ರ ಅಥವಾ `off`. ಸ್ನ್ಯಾಪ್ಶಾಟ್ಗಾಗಿ `build` ಮತ್ತು HTTPS ಹೊಗೆ ಪರೀಕ್ಷೆ ಅಥವಾ `submit` ಬಳಸಿ ಪರೀಕ್ಷಿಸಿದ ಸ್ನ್ಯಾಪ್ಶಾಟ್ ಅನ್ನು ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲು. ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸ್ನ್ಯಾಪ್ಶಾಟ್ನೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತ ರನ್ಗಳು ಆವೃತ್ತಿಗಳನ್ನು ಬಿಟ್ಟುಬಿಡಿ.

ಮರುನಿರ್ಮಾಣ ಮಾಡಲು ಬಿಡುಗಡೆ ಆವೃತ್ತಿಯೊಂದಿಗೆ ಹಸ್ತಚಾಲಿತವಾಗಿ ರವಾನಿಸಿ. ಡೀಫಾಲ್ಟ್ `submit=false` ನಿರ್ಮಾಣಗಳು ಮತ್ತು ಹೊಗೆ-ಪರೀಕ್ಷೆಗಳು; `submit=true` ಸಹ ಸಲ್ಲಿಸುತ್ತದೆ. ಬಿಡುಗಡೆ ಟ್ಯಾಗ್ ಮತ್ತು `cheaperinference/omniroute:latest` ಗಾಗಿ ಎರಡೂ ಟ್ರಿಗ್ಗರ್ಗಳಿಗೆ ಹೊಂದಾಣಿಕೆಯ ಡೈಜೆಸ್ಟ್ಗಳ ಅಗತ್ಯವಿದೆ. ರುಜುವಾತುಗಳು ಮತ್ತು ಪಟ್ಟಿ ಪರಿಶೀಲನೆಗಾಗಿ [ಚಿತ್ರದ ಕಿಟ್ ಅನ್ನು](../../deploy/digitalocean/README.md) ನೋಡಿ.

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

## ವಿವರವಾದ ಪರಿಶೀಲನಾಪಟ್ಟಿ

### ಪೂರ್ವ ಬಿಡುಗಡೆ

- [ ] ಈ ಬಿಡುಗಡೆಗೆ ಗುರಿಯಾಗಿರುವ ಎಲ್ಲಾ PRs `release/vX.Y.0` ಗೆ ವಿಲೀನಗೊಳಿಸಲಾಗಿದೆ
- [ ] ಈ ಆವೃತ್ತಿಗಾಗಿ ಎಲ್ಲಾ ತೆರೆದ Linear/issue ಐಟಂಗಳನ್ನು ಮುಚ್ಚಲಾಗಿದೆ ಅಥವಾ ಮುಂದಿನ ಮೈಲಿಗಲ್ಲಿಗೆ ತಳ್ಳಲಾಗಿದೆ
- [ ] `release/vX.Y.0` ಶಾಖೆಯಲ್ಲಿCI ಹಸಿರು
- [ ] ಕೋಡ್ನಲ್ಲಿ ಯಾವುದೇ `TODO(release)` ಗುರುತುಗಳಿಲ್ಲ: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` ಮೂಲ ಚಿತ್ರ ನವೀಕೃತವಾಗಿದೆ (ಪ್ರಸ್ತುತ `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### ಆವೃತ್ತಿ ಮತ್ತು ಚೇಂಜ್ಲಾಗ್

- [ ] `/version-bump-cc <patch|minor|major>` ರನ್ ಮಾಡಿ (Claude ಕೋಡ್ ಕೌಶಲ್ಯ)
  - ಉಬ್ಬುಗಳು `package.json`, `electron/package.json`
  - ಕೊನೆಯ ಟ್ಯಾಗ್ನಿಂದ ಜಿಟ್ ಕಮಿಟ್ಗಳಿಂದ `CHANGELOG.md` ಪುನರುತ್ಪಾದಿಸುತ್ತದೆ
  - README.md ಬ್ಯಾಡ್ಜ್ಗಳನ್ನು ನವೀಕರಿಸುತ್ತದೆ
- [ ] CHANGELOG.md ಹಸ್ತಚಾಲಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದರೆ ಬದ್ಧ ಸಂದೇಶಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ
- [ ] `CHANGELOG.md` ನಲ್ಲಿನ ಇತ್ತೀಚಿನ ಸೆಮ್ವರ್ ವಿಭಾಗವು `package.json` ಆವೃತ್ತಿಗೆ ಸಮನಾಗಿರುತ್ತದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ
- [ ] ಮುಂಬರುವ ಕೆಲಸಕ್ಕಾಗಿ `## [Unreleased]` ಮೊದಲ ಚೇಂಜ್ಲಾಗ್ ವಿಭಾಗವಾಗಿ ಇರಿಸಿ
- [ ] `docs/openapi.yaml` → `info.version` ನವೀಕರಿಸಿ `package.json` ಆವೃತ್ತಿಗೆ ಸಮನಾಗಿರಬೇಕು

### ಕೋಡ್ ಗುಣಮಟ್ಟ

- [ ] `npm run lint` — 0 ದೋಷಗಳು (ಎಚ್ಚರಿಕೆಗಳು ಮೊದಲೇ ಇವೆ)
- [ ] `npm run typecheck:core` — ಕ್ಲೀನ್
- [ ] `npm run typecheck:noimplicit:core` — ಕ್ಲೀನ್ (ಕಟ್ಟುನಿಟ್ಟಾದ)
- [ ] ಹೆಪ್ಪುಗಟ್ಟಿದ `metrics.cycles` ಸೀಲಿಂಗ್ನಲ್ಲಿ`npm run check:cycles:ratchet` — (ಯಾವುದೇ ಚಕ್ರದಲ್ಲಿ ಬೇರ್ `check:cycles` ನಿರ್ಗಮಿಸುತ್ತದೆ 1, #15281)
- [ ] ಬಜೆಟ್ ಒಳಗೆ`npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — ಕ್ಲೀನ್
- [ ] `npm run check:node-runtime` — ಬೆಂಬಲಿತ ರನ್ಟೈಮ್ ಫ್ಲೋರ್ ಮೆಟ್ (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` ನಲ್ಲಿ ಪ್ರತಿ `SUPPORTED_NODE_RANGE` ; `package.json` `engines` ನೊಂದಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ)

### ಪರೀಕ್ಷೆ

- [ ] `npm run test:unit` — ಪಾಸ್
- [ ] `npm run test:vitest` — ಪಾಸ್ (MCP ಸರ್ವರ್, autoCombo, ಸಂಗ್ರಹ)
- [ ] `npm run test:coverage` — ಗೇಟ್ 60/60/60/60 ತೃಪ್ತಿಗೊಂಡಿದೆ (statements/lines/functions/branches)
- [ ] `npm run test:integration` — ಪಾಸ್ (ಬದಲಾವಣೆಗಳು DB / ಹ್ಯಾಂಡ್ಲರ್ಗಳನ್ನು ಸ್ಪರ್ಶಿಸಿದರೆ)
- [ ] `npm run test:combo:matrix` — ಪಾಸ್ (ಕಾಂಬೋ ಸ್ಟ್ರಾಟಜಿ ಮ್ಯಾಟ್ರಿಕ್ಸ್: ಎಲ್ಲಾ 22 ಸಾರ್ವಜನಿಕ ರೂಟಿಂಗ್ ತಂತ್ರಗಳ ಆಯ್ಕೆ ನಿರ್ಧಾರಗಳನ್ನು ನಿರ್ಣಾಯಕವಾಗಿ ಸಾಬೀತುಪಡಿಸುತ್ತದೆ; ಕಾಂಬೊ ರೂಟಿಂಗ್, ಸ್ಟ್ರಾಟಜಿ ರೆಸಲ್ಯೂಶನ್ ಅಥವಾ ಫಾಲ್ಬ್ಯಾಕ್ ಲಾಜಿಕ್ ಅನ್ನು ಸ್ಪರ್ಶಿಸುವಾಗ ರನ್ ಮಾಡಿ)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (ಗೇಟೆಡ್ ರಿಯಲ್-ಅಪ್ಸ್ಟ್ರೀಮ್ ಹೊಗೆ; VPS `root@192.168.0.15` ನಿಂದ ಓದಲು-ಮಾತ್ರ DB ಸ್ನ್ಯಾಪ್ಶಾಟ್ ಮೂಲಗಳು; ನಿಜವಾದ ಪೂರೈಕೆದಾರರನ್ನು ಹಿಟ್ ಮಾಡುತ್ತದೆ, ಕ್ರೆಡಿಟ್ಗಳನ್ನು ನೀಡುತ್ತದೆ; CI ನಲ್ಲಿ ಎಂದಿಗೂ ಓಡುವುದಿಲ್ಲ; ಗೇಟ್ ಇಲ್ಲದೆ ಸ್ವಚ್ಛವಾಗಿ ಬಿಟ್ಟುಬಿಡುತ್ತದೆ)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS ಲೈವ್ ಸ್ಮೋಕ್: ಸರಳ ನೋಡ್ ESM ಮೂಲಕ ಲೈವ್ `.15` ಸರ್ವರ್ ವಿರುದ್ಧ 7 HTTP ಸನ್ನಿವೇಶಗಳು; `ssh root@192.168.0.15` ಅಗತ್ಯವಿದೆ; creates/deletes ಮಾತ್ರ `__live_test__*` ಕಾಂಬೊಗಳು; ಹಿಟ್ಸ್ ನಿಜವಾದ ಪೂರೈಕೆದಾರರು; ಎಂದಿಗೂ CI ನಲ್ಲಿ ರನ್ ಆಗುವುದಿಲ್ಲ)
- [ ] `npm run test:e2e` — ಪಾಸ್ (UI ಬದಲಾವಣೆಗಳು)
- [ ] `npm run test:protocols:e2e` — ಪಾಸ್ (MCP/A2A ಬದಲಾವಣೆಗಳು)
- [ ] `npm run test:ecosystem` — ಪಾಸ್

### ಹುಕ್ಸ್ (ಹಸ್ಕಿ ಮೌಲ್ಯೀಕರಿಸಲಾಗಿದೆ)

ಹಸ್ಕಿ ಕೊಕ್ಕೆಗಳು `.husky/` ನಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ ಮತ್ತು git ಕಾರ್ಯಾಚರಣೆಗಳಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರನ್ ಆಗುತ್ತವೆ.

- **ಪೂರ್ವ ಬದ್ಧತೆ:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **ಪೂರ್ವ ತಳ್ಳುವಿಕೆ:** ವೇಗದ ನಿರ್ಣಾಯಕ ಗೇಟ್ಗಳು — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ). ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ `test:unit` ಹೊರತುಪಡಿಸುತ್ತದೆ (ನಿಧಾನ; CI `test-unit` ಜಾಬ್ನಿಂದ ಆವರಿಸಲ್ಪಟ್ಟಿದೆ).
  - ಬಿಡುಗಡೆ ಶಾಖೆಗಳನ್ನು ತಳ್ಳುವ ಮೊದಲು `npm run test:unit` ಹಸ್ತಚಾಲಿತವಾಗಿ ರನ್ ಮಾಡಿ.

ಹುಕ್ ವಿಫಲವಾದರೆ: ಆಧಾರವಾಗಿರುವ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ, `--no-verify` ನೊಂದಿಗೆ ಬೈಪಾಸ್ ಮಾಡಬೇಡಿ .

### ಸಾಂಪ್ರದಾಯಿಕ ಕಮಿಟ್ಗಳು

ಎಲ್ಲಾ ಬಿಡುಗಡೆ-ಬೌಂಡ್ ಕಮಿಟ್ಗಳು `type(scope): subject` ಸ್ವರೂಪವನ್ನು ಅನುಸರಿಸಬೇಕು.

**ಮಾನ್ಯ ವಿಧಗಳು:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**ಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಳು:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `cloud-agent`, `guardrails`, `compression` `translator` `auto-combo`, `resilience`, `providers`, `executors` `skills` `domain`

ಬ್ರೇಕಿಂಗ್ ಬದಲಾವಣೆಗಳು: ಸ್ಕೋಪ್ ನಂತರ `BREAKING CHANGE:` ಅಡಿಟಿಪ್ಪಣಿ ಅಥವಾ `!` ಸೇರಿಸಿ (ಉದಾ `feat(api)!: drop /v0`).

### ದಾಖಲೀಕರಣ

- [ ] `npm run check:docs-sync` ಪಾಸ್ಗಳು (ಪೂರ್ವ-ಬದ್ಧತೆಯಿಂದ ಸ್ವಯಂ-ಚಾಲನೆ)
- [ ] `npm run check:docs-all` ಹಾದುಹೋಗುತ್ತದೆ. ಅದರ ಸಲಹಾ `check:deprecated-versions` ಫ್ಲ್ಯಾಗ್ಗಳ ಆವೃತ್ತಿಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ OmniRoute ಗೆ (3.6.x ಮತ್ತು ಹಿಂದಿನದು) ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುತ್ತದೆ.
- [ ] `npm run check:env-doc-sync` ನಿರ್ಗಮಿಸುತ್ತದೆ 0 — ಕೋಡ್ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ಒಪ್ಪಂದವು ಹಾಗೇ ಇದೆ
- [ ] `npm run check:doc-links` ನಿರ್ಗಮಿಸುತ್ತದೆ 0 — ಪುನರ್ರಚನೆಯ ನಂತರ ಮುರಿದ ಆಂತರಿಕ ಮಾರ್ಕ್ಡೌನ್ ಉಲ್ಲೇಖಗಳಿಲ್ಲ
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime ಡ್ರಿಫ್ಟ್ಗಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ
- [ ] `docs/guides/TROUBLESHOOTING.md` env var ಮತ್ತು ಕಾರ್ಯಾಚರಣೆಯ ಡ್ರಿಫ್ಟ್ಗಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ
- [ ] `.env.example` ಬದಲಾದರೆ: `docs/reference/ENVIRONMENT.md` ನವೀಕರಿಸಲಾಗಿದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು UI ಹೊಂದಿದ್ದರೆ : `docs/guides/USER_GUIDE.md` ಅದನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು API ಹೊಂದಿದ್ದರೆ : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` ನವೀಕರಿಸಲಾಗಿದೆ
- [ ] ಹೊಸ ವೈಶಿಷ್ಟ್ಯವು ಮಾಡ್ಯೂಲ್ ಆಗಿದ್ದರೆ: ಮೀಸಲಾದ `docs/<MODULE>.md` ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ
- [ ] ಬದಲಾವಣೆಯನ್ನು ಮುರಿದರೆ: `docs/guides/TROUBLESHOOTING.md` ವಲಸೆ ಟಿಪ್ಪಣಿಯನ್ನು ಹೊಂದಿದೆ

### i18n

- [ ] ಮೂಲ ಡಾಕ್ಸ್ನೊಂದಿಗೆ ಸಿಂಕ್ನಲ್ಲಿ`npm run i18n:check` 0 — ಅನುವಾದ ಸ್ಥಿತಿ (`.i18n-state.json`) ನಿಂದ ನಿರ್ಗಮಿಸುತ್ತದೆ (ಕಟ್ಟುನಿಟ್ಟಾದ ಮೋಡ್ನಲ್ಲಿ ಯಾವುದೇ ಡ್ರಿಫ್ಟ್ ಮೂಲಗಳಿಲ್ಲ; ಕೊನೆಯ ನಿಮಿಷದ ಡಾಕ್ ಟಚ್-ಅಪ್ಗಳಿಗೆ ಎಚ್ಚರಿಕೆ-ಮೋಡ್ ಸಲಹೆಯು ಸ್ವೀಕಾರಾರ್ಹವಾಗಿದೆ, ಆದರೆ ಟ್ಯಾಗ್ ಮಾಡುವ ಮೊದಲು 0 ಆಗಿರಬೇಕು)
- [ ] `npm run i18n:check-ui-coverage` 0 — ಪ್ರತಿ UI ಲೊಕೇಲ್ನಿಂದ 80% ಕವರೇಜ್ ಫ್ಲೋರ್ನಲ್ಲಿ ಅಥವಾ ಮೇಲಿನಿಂದ ನಿರ್ಗಮಿಸುತ್ತದೆ
- [ ] `npm run i18n:sync-ui:dry` ಎಲ್ಲಾ 66 ಟಾರ್ಗೆಟ್ ಲೊಕೇಲ್ಗಳಲ್ಲಿ 0 ಕಾಣೆಯಾದ ಕೀಗಳನ್ನು ವರದಿ ಮಾಡುತ್ತದೆ ( `en` ಮೂಲವನ್ನು ಹೊರತುಪಡಿಸಿ ಪ್ರತಿ ಲೊಕೇಲ್)
- [ ] ಮೂಲ ಇಂಗ್ಲೀಷ್ ಡಾಕ್ಸ್ ಬದಲಾದರೆ, ಟ್ಯಾಗ್ ಮಾಡುವ ಮೊದಲು `npm run i18n:run` ( `.env` ನಲ್ಲಿ `OMNIROUTE_TRANSLATION_API_KEY` ಅಗತ್ಯವಿದೆ) ರನ್ ಮಾಡಿ
- [ ] ಚಿಕ್ಕದಾಗಿದ್ದರೆ ( CHANGELOG ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್) ಅನುವಾದ ಕೊಡುಗೆಗಳನ್ನು ಮುಂದಿನ ಬಿಡುಗಡೆಗೆ ಮುಂದೂಡಬಹುದು

### ಡೇಟಾಬೇಸ್ ವಲಸೆಗಳು

- [ ] `src/lib/db/migrations/` ಹೊಸ ಫೈಲ್ಗಳನ್ನು ಹೊಂದಿದ್ದರೆ:
  - [ ] ಪ್ರತಿ ವಲಸೆಯು ಐಡೆಮ್ಪೋಟೆಂಟ್ ಆಗಿದೆ (`CREATE TABLE IF NOT EXISTS`, ಇತ್ಯಾದಿ)
  - [ ] ವಹಿವಾಟುಗಳಲ್ಲಿ ಸುತ್ತುವ ವಲಸೆಗಳು
  - [ ] ಸರಿಯಾಗಿ ಸಂಖ್ಯೆ ಮಾಡಲಾಗಿದೆ (ಅನುಕ್ರಮದಲ್ಲಿ ಯಾವುದೇ ಅಂತರವಿಲ್ಲ)
- [ ] ಹೊಸ ಸ್ಥಾಪನೆಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: `~/.omniroute/omniroute.db` ಅಳಿಸಿ ಮತ್ತು `npm run dev` ರನ್ ಮಾಡಿ
- [ ] ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಇನ್ಸ್ಟಾಲ್ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: ಬ್ಯಾಕಪ್ DB, ರನ್ ವಲಸೆ, ಸ್ಕೀಮಾವನ್ನು ಪರಿಶೀಲಿಸಿ
- [ ] WAL ಫೈಲ್ಗಳು (`-wal`, `-shm`) ವಲಸೆಯು ಕೋಷ್ಟಕಗಳನ್ನು ಪುನಃ ಬರೆಯುತ್ತಿದ್ದರೆ ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ

### ಪೂರೈಕೆದಾರರ ಕ್ಯಾಟಲಾಗ್ (ಜೋಡ್-ಮೌಲ್ಯೀಕರಿಸಲಾಗಿದೆ)

- [ ] `src/shared/constants/providers.ts` Zod ಸ್ಕೀಮಾ ಲೋಡ್ ಸಮಯದಲ್ಲಿ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ
  - [ ] ಎಲ್ಲಾ ಪೂರೈಕೆದಾರರು ಅಗತ್ಯವಿರುವ ಕ್ಷೇತ್ರಗಳನ್ನು ಹೊಂದಿದ್ದಾರೆ (`id`, `label`, `kind`, ಇತ್ಯಾದಿ.)
  - [ ] ಹೊಸ ಉಚಿತ ಪೂರೈಕೆದಾರರಿಗೆ`freeNote` ಒದಗಿಸಲಾಗಿದೆ
  - [ ] OAuth ಪೂರೈಕೆದಾರರು `oauthConfig` `src/lib/oauth/constants/oauth.ts` ನಲ್ಲಿ ನೋಂದಾಯಿಸಿದ್ದಾರೆ
- [ ] ಹೊಸ ಪೂರೈಕೆದಾರರನ್ನು ಸೇರಿಸಿದರೆ: `open-sse/executors/` ನಲ್ಲಿ ಅನುಗುಣವಾದ ಎಕ್ಸಿಕ್ಯೂಟರ್
- [ ] ಓಪನ್ ಎಐ ಫಾರ್ಮ್ಯಾಟ್ ಅಲ್ಲದಿದ್ದಲ್ಲಿ: `open-sse/translator/` ನಲ್ಲಿ ಅನುವಾದಕ
- [ ] `open-sse/config/providerRegistry.ts` ನಲ್ಲಿ ನೋಂದಾಯಿಸಲಾದ ಮಾದರಿಗಳು
- [ ] `tests/unit/` ಕವರ್ ಪೂರೈಕೆದಾರ ವರ್ಗೀಕರಣ ಮತ್ತು ರೂಟಿಂಗ್ನಲ್ಲಿ ಘಟಕ ಪರೀಕ್ಷೆಗಳು

### ಡೆಸ್ಕ್ಟಾಪ್ (Electron)

`electron/` ಬದಲಾದರೆ:

- [ ] `npm run electron:smoke:packaged` ಹಾದುಹೋಗುತ್ತದೆ
- [ ] `:win`, `:mac`, `:linux` ಗಳಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದಕ್ಕೆ ಬಿಲ್ಡ್ಗಳನ್ನು ಪರೀಕ್ಷಿಸಲಾಗಿದೆ
- [ ] ಕೋಡ್ ಸಹಿ ಪ್ರಮಾಣಪತ್ರಗಳ ಅವಧಿ ಮುಗಿದಿಲ್ಲ (ಸಹಿ ಮಾಡಿದರೆ)
- [ ] `electron/package.json` ಆವೃತ್ತಿಯು ರೂಟ್ `package.json` ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ
- [ ] `stable` ಗೆ ಬಿಡುಗಡೆ ಮಾಡಿದರೆ ಸ್ವಯಂ-ಅಪ್ಡೇಟ್ ಚಾನಲ್ ಪಾಯಿಂಟರ್ ಅನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ

### ಲೇಔಟ್ ನಿರ್ಮಿಸಿ

ರೆಪೊಸಿಟರಿಯು ಮೂರು ವಿಭಿನ್ನ ಔಟ್ಪುಟ್ ಡೈರೆಕ್ಟರಿಗಳನ್ನು ಬಳಸುತ್ತದೆ — ಅವುಗಳನ್ನು ಎಂದಿಗೂ ಮಿಶ್ರಣ ಮಾಡುವುದಿಲ್ಲ:

| ಡೈರೆಕ್ಟರಿ | ಉದ್ದೇಶ                                                         | ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆಯೇ?   |
| --------- | -------------------------------------------------------------- | ----------------------- |
| `src/`    | ಅಪ್ಲಿಕೇಶನ್ ಮೂಲ (TypeScript / TSX)                              | ಹೌದು                    |
| `.build/` | ಮಧ್ಯವರ್ತಿಗಳನ್ನು ನಿರ್ಮಿಸಿ — `next build` ಔಟ್ಪುಟ್ (`distDir`)    | ಇಲ್ಲ (ನಿರ್ಲಕ್ಷಿಸಲಾಗಿದೆ) |
| `dist/`   | ರವಾನಿಸಬಹುದಾದ npm ಬಂಡಲ್ — `assembleStandalone` ಮೂಲಕ ಜೋಡಿಸಲಾಗಿದೆ | ಇಲ್ಲ (ನಿರ್ಲಕ್ಷಿಸಲಾಗಿದೆ) |

> **ಆಪರೇಟರ್ ಟಿಪ್ಪಣಿ:** ರಿಮೋಟ್ VPS ಇಮೇಜ್ ಡೈರೆಕ್ಟರಿಯು `/usr/lib/node_modules/omniroute/app/` ಆಗಿ ಉಳಿದಿದೆ. ಕೇವಲ ದಿ** ಇನ್-ರೆಪೋ** ಬಿಲ್ಡ್ ಔಟ್ಪುಟ್ ಸರಿಸಲಾಗಿದೆ (`app/` → `dist/`). ಕೌಶಲ್ಯಗಳನ್ನು rsync `dist/` ವಿಷಯಗಳನ್ನು ರಿಮೋಟ್ `app/` dir — ಗೆ ನಿಯೋಜಿಸಲು ಯಾವುದೇ VPS ಮಾರ್ಗ ಬದಲಾವಣೆಗಳ ಅಗತ್ಯವಿಲ್ಲ.

**ಏಕ-ನಿರ್ಮಾಣ ಹರಿವು:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT ರನ್ `npm run build` ಮಾಡಿ ನಂತರ — ಬಳಕೆ `npm run build:release` ನಿಯೋಜಿಸಲು ಪ್ರತ್ಯೇಕ `npm run build:cli` ಮಾಡಿ ಅದು ಒಂದು ಆಜ್ಞೆಯಲ್ಲಿ + ಸೆಂಟಿನೆಲ್ ಅನ್ನು ಕ್ಲೀನ್ ರೀಬಿಲ್ಡ್ ಮಾಡುತ್ತದೆ.

### ಆರ್ಟಿಫ್ಯಾಕ್ಟ್ ಮೌಲ್ಯೀಕರಣ

- [ ] `npm run build:release` ಯಶಸ್ವಿಯಾಗುತ್ತದೆ ಮತ್ತು `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` ಕ್ಲೀನ್ — ಇಲ್ಲ `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, ಅಥವಾ ಇತರ ಸ್ಥಳೀಯ ಶೇಷ
- [ ] ನಿರ್ಮಿಸಿದ ನಂತರ `dist/server.js` ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ
- [ ] ಐಚ್ಛಿಕ ಸ್ಥಳೀಯ ಪ್ಯಾಕೇಜ್ಡ್-ರನ್ಟೈಮ್ ಹೊಗೆ: `npm run dev:candidate -- validate` ನಂತರ `npm run dev:candidate -- build` ಪ್ಯಾಕ್ ಮಾಡಲಾದ ಟಾರ್ಬಾಲ್ ಅನ್ನು ಪ್ರತ್ಯೇಕವಾದ `DATA_DIR` ನಲ್ಲಿ ಬೂಟ್ ಮಾಡುತ್ತದೆ ಮತ್ತು `/api/health` + `/v1/models` ಪರಿಶೀಲಿಸುತ್ತದೆ ( [ಕಾಂಟ್ರಿಬ್ಯೂಷನ್ ಗೋಲ್ಡನ್ ಪಾತ್](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) ನೋಡಿ)

### ಟ್ಯಾಗಿಂಗ್ ಮತ್ತು ಬಿಡುಗಡೆ

- [ ] `/generate-release-cc` ರನ್ ಮಾಡಿ (Claude ಕೋಡ್ ಕೌಶಲ್ಯ):
  - ಟ್ಯಾಗ್ `vX.Y.Z` ಅನ್ನು ರಚಿಸುತ್ತದೆ
  - ಟ್ಯಾಗ್ ಮತ್ತು ಶಾಖೆಯನ್ನು ತಳ್ಳುತ್ತದೆ
  - ಚೇಂಜ್ಲಾಗ್ ದೇಹದೊಂದಿಗೆ GitHub ಬಿಡುಗಡೆಯನ್ನು ತೆರೆಯುತ್ತದೆ
  - Electron ಸ್ಥಾಪಕಗಳನ್ನು ಲಗತ್ತಿಸುತ್ತದೆ (ನಿರ್ಮಿಸಿದರೆ)
- [ ] ಅಥವಾ ಹಸ್ತಚಾಲಿತವಾಗಿ:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### ನಿಯೋಜಿಸಿ

ಕೌಶಲ್ಯಗಳನ್ನು ನಿಯೋಜಿಸಿ ಬೆಳಕಿನ rsync ಹರಿವನ್ನು ಬಳಸಿ — no `npm pack`, no `npm i -g`:

- [ ] ಗುರಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ನಿಯೋಜನೆ ಕೌಶಲ್ಯವನ್ನು ಬಳಸಿ:
  - `/deploy-vps-local-cc` — ಸ್ಥಳೀಯ VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ಎರಡೂ
- [ ] ನಿಯೋಜಿಸುವ ಮೊದಲು, `dist/BUILD_SHA` == `git rev-parse --short HEAD` ಅನ್ನು ದೃಢೀಕರಿಸಿ
- [ ] `node_modules` ನೈಜವಾಗಿರುವಲ್ಲಿ ಬಿಲ್ಡ್ ರನ್ ಆಗಬೇಕು (ಮುಖ್ಯ ಚೆಕ್ಔಟ್ ಅಥವಾ `npm ci`'d ವರ್ಕ್ಟ್ರೀ — NOT ಸಿಮ್ಲಿಂಕ್ಡ್ ವರ್ಕ್ಟ್ರೀ)
- [ ] ಸ್ಮೋಕ್ ಟೆಸ್ಟ್ ನಿಯೋಜಿತ ನಿದರ್ಶನ:
  - `/dashboard/health` → ಚೆಕ್ ಆವೃತ್ತಿಯ ಸ್ಟ್ರಿಂಗ್ ಹೊಂದಾಣಿಕೆಗಳ ಬಿಡುಗಡೆಯನ್ನು ತೆರೆಯಿರಿ
  - ತಿಳಿದಿರುವ ಪೂರೈಕೆದಾರರ ವಿರುದ್ಧ `/v1/chat/completions` ವಿನಂತಿಯನ್ನು ರನ್ ಮಾಡಿ
  - `/api/monitoring/health` ಹಿಂದಿರುಗಿಸುತ್ತದೆ `CLOSED` ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ
  - MCP ಸಾಗಣೆಯ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದೃಢೀಕರಿಸಿ (`/mcp` HTTP, `/mcp-sse` SSE)

### ಬಿಡುಗಡೆಯ ನಂತರ

- [ ] `/capture-release-evidences-cc` ರನ್ ಮಾಡಿ (Claude ಕೋಡ್ ಕೌಶಲ್ಯ)
  - ಹೊಸ ವೈಶಿಷ್ಟ್ಯಗಳ WebP screenshots/recordings ಸೆರೆಹಿಡಿಯುತ್ತದೆ
  - ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳು / ಬ್ಲಾಗ್ ಪೋಸ್ಟ್ಗೆ ಲಗತ್ತಿಸುತ್ತದೆ
- [ ] ಬಿಡುಗಡೆಯ ಪ್ರಕಟಣೆಯೊಂದಿಗೆ GitHub ಚರ್ಚೆಗಳು / Discord ಅನ್ನು ನವೀಕರಿಸಿ
- [ ] ಮುಂದಿನ ಆವೃತ್ತಿಗೆ ಮೈಲಿಗಲ್ಲು ತೆರೆಯಿರಿ
- [ ] ನಿರ್ಣಾಯಕವಾಗಿದ್ದರೆ: ಅಪ್ಲಿಕೇಶನ್ನಲ್ಲಿನ ಬ್ಯಾನರ್ಗಾಗಿ ಪಿನ್ ಚರ್ಚೆ ಅಥವಾ `news.json` ನಲ್ಲಿ ಪೋಸ್ಟ್ ಮಾಡಿ

### ರಾಡಾರ್ ಸಾರ್ವಜನಿಕ-ಉಡಾವಣಾ ಗೇಟ್

ರಾಡಾರ್ ಪ್ರಕಟಣೆಯು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ `active: false` ಯೊಂದಿಗೆ ಬದ್ಧವಾಗಿದೆ. ಕೆಳಗಿನ ಪ್ರತಿಯೊಂದು ಐಟಂ ಸಾಕ್ಷಿಯಾದ ನಂತರ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆಯು ಪ್ರತ್ಯೇಕ ಬದಲಾವಣೆಯಾಗಿದೆ:

- [ ] ಎಲ್ಲಾ ಜೋಡಿಸಲಾದ ರಾಡಾರ್ PRs ವಿಲೀನಗೊಂಡಿದೆ ಮತ್ತು ಬಿಡುಗಡೆ-ತುದಿ CI ಹಸಿರು
- [ ] ಡೀಫಾಲ್ಟ್ ಆಗಿ ರಾಡಾರ್ ಪರದೆಗಳು ಗೋಚರಿಸುತ್ತವೆ ಎಂಬುದನ್ನು ನಿಯೋಜಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ ಮತ್ತು ಆಯ್ಕೆ ಮಾಡುವವರೆಗೆ ಫೀಡ್ ಸಿಂಕ್ ನಿಷ್ಕ್ರಿಯವಾಗಿರುತ್ತದೆ
- [ ] ಹೆಸರಿಸಲಾದ ರಾಡಾರ್ ಹೋಸ್ಟ್ನಲ್ಲಿ ಸ್ಮೋಕ್ `GET /planos`, `/termos`, `/privacidade`, ಮತ್ತು `/reembolso`
- [ ] ಖಾಸಗಿ ಸೇವೆಯಲ್ಲಿ ರೆಕಾರ್ಡ್ ಆಪರೇಟರ್ identity/contact/address ಮತ್ತು ಮಾಲೀಕರು-ಅನುಮೋದಿತ ಕಾನೂನು ಪರಿಶೀಲನೆ
- [ ] ಸ್ಟ್ರೈಪ್ ಚೆಕ್ಔಟ್ ಮತ್ತು ಸಹಿ ಮಾಡಿದ ವೆಬ್ಹೂಕ್ ಅನ್ನು ಪರೀಕ್ಷಾ ಮೋಡ್ನಲ್ಲಿ ಮಾತ್ರ ವ್ಯಾಯಾಮ ಮಾಡಿ
- [ ] ಅನುಮೋದಿತ sender/domain ನೊಂದಿಗೆ ಒಂದು ಎನ್ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ವಹಿವಾಟು-ಇಮೇಲ್ ವಿತರಣೆಯನ್ನು ವ್ಯಾಯಾಮ ಮಾಡಿ
- [ ] ಬ್ಯಾಕಪ್ ಮರುಸ್ಥಾಪನೆ ಮತ್ತು ಒಂದು ಮೇಲ್ವಿಚಾರಣೆಯ, ಬಜೆಟ್-ಕ್ಯಾಪ್ಡ್ ಸಂಶೋಧನೆ ರನ್ ಅನ್ನು ಸಾಬೀತುಪಡಿಸಿ
- [ ] ದೇಣಿಗೆ ಸಾಕ್ಷ್ಯವನ್ನು ಸ್ವೀಕರಿಸುವ ಮೊದಲು BRL/PIX ವಿಮರ್ಶೆ ನೀತಿಯನ್ನು ಅನುಮೋದಿಸಿ
- [ ] ಹಿಂದಿನ ಗೇಟ್ಗಳ ನಂತರ ಮಾತ್ರ ಸಾರ್ವಜನಿಕ ಚೆಕ್ಔಟ್ ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ, ನಂತರ ಹೊಸ `news.json` ID ಸಕ್ರಿಯಗೊಳಿಸಿ
- [ ] ಹೋಮ್ ಬ್ಯಾನರ್ ಸ್ಥಳೀಯ ನಕಲನ್ನು ಬಳಸುತ್ತದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಹಳೆಯ ID ವಜಾಗೊಳಿಸಿದ ನಂತರ ಹೊಸ ID ಮತ್ತೆ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ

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
