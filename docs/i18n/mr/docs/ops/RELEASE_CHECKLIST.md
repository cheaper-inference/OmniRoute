# Release Checklist (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ऑटोमेशनसाठी Claude Code skills चा लाभ घेणारा सुव्यवस्थित रिलीज प्रवाह.
>
> **रिलीजदरम्यान queue/branch हिरवी ठेवा:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) पहा
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> हे नियमितपणे — आणि विशेषतः या checklist पूर्वी — चालवल्याने release PR हिरवी सुरू होते.

## TL;DR

```bash
# 1. आवृत्ती वाढवा + CHANGELOG तयार करा (skill)
/version-bump-cc patch    # किंवा minor/major

# 2. गुणवत्ता तपासणी स्थानिक पातळीवर चालवा
npm run check              # lint + tests
npm run test:coverage      # पूर्ण coverage gate (60/60/60/60)

# 3. Build आणि smoke test
npm run build
npm run test:e2e           # पर्यायी, पण शिफारसीय

# 4. रिलीज तयार करा (skill)
/generate-release-cc

# 5. Deploy करा (skill)
/deploy-vps-both-cc        # किंवा akamai-cc / local-cc

# 6. रिलीजचे पुरावे संकलित करा (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (v3.8.51 पासून डीफॉल्ट) — विनंतीवर staged, पर्याय म्हणून direct

`npm-publish.yml` डीफॉल्टनुसार **npm Trusted Publishing (OIDC)** द्वारे प्रकाशित करते:
`stage-npm` job (github-hosted) त्या रनसाठी GitHub च्या id-token ची अल्पकालीन npm
credential शी देवाणघेवाण करते — repository secrets मध्ये दीर्घकालीन npm token नाही, 2FA prompt नाही आणि provenance जोडलेले असते.
2FA वगळणारे tokens निवृत्त केले जात असल्याने npm sanctions ला बायपास करण्याचा हा मार्ग आहे;
WS1.3 हमी कायम ठेवून हा प्रकल्प v3.8.48 पर्यंत वापरत असलेला पूर्णपणे स्वयंचलित प्रवाह पुनर्स्थापित करतो (लीक झालेला token एकट्याने प्रकाशित करू शकत नाही — tokenच नाही).

**एकदाच करायची सेटअप प्रक्रिया (मालक):** npmjs.com → package `omniroute` → Settings → _Trusted
Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml`
(environment: none). हे अस्तित्वात येईपर्यंत स्वयंचलित step `ENEEDAUTH` ने अयशस्वी होतो:
खालीलप्रमाणे `publish_mode=staged` किंवा `direct` सह पुन्हा dispatch करा.

प्रकाशित न करता त्याची tarball आणि install matrix तपासण्यासाठी candidate ref वर `dry_run=true` सह `npm-publish.yml` dispatch करा. रनच्या summary मध्ये SHA-256 नोंदवला जातो.

### Staged publishing (विनंतीवर — `publish_mode=staged`)

npm-publish workflow आता थेट प्रकाशित करत नाही: ते packed tarball
(`check:pack-boot`) बूट करते आणि त्यानंतर `npm stage publish` चालवते — अचूक bytes
registry वर ठेवले जातात, **मालकाची मंजुरी मिळेपर्यंत install करता येत नाहीत**. मानवी 2FA gate
proof नंतर हलवण्यात आला आहे, त्यापूर्वी नाही.

**Workflow green झाल्यानंतर मालकाचा प्रवाह:**

1. `npm stage list omniroute` — stage id शोधा (तो workflow summary मध्येही छापला जातो).
2. Staged bytes तपासा (शिफारसीय): `npm stage download <id>` चालवा, त्यानंतर डाउनलोड केलेली tarball तात्पुरत्या prefix मध्ये install करून ती boot करा (`npm run check:pack-boot` CI मध्ये pack→install→boot verdict स्वयंचलितपणे याच पद्धतीने चालवते).
3. `npm stage approve <id>` — 2FA prompt हाच publish आहे. `npm stage reject <id>` टाकल्यास तो stage नाकारला जातो.
4. Post-publish net: post-publish verifier (v3.8.49 plan मधील WS1.4) स्वच्छ container मध्ये public registry मधून प्रकाशित आवृत्ती install करून ती boot करतो.

**आपत्कालीन पर्याय:** `publish_mode=direct` सह `workflow_dispatch` केल्यास जुना तात्काळ `npm publish` पुन्हा सुरू होतो (staging मध्येच समस्या असल्यासच वापरा; कारण नोंदवा).

**एकदाच करायची hardening प्रक्रिया (मालक, npmjs.com):** `omniroute` साठी Trusted Publisher
stage-only mode मध्ये configure करा, जेणेकरून लीक झालेला दीर्घकालीन token कुठूनही थेट `npm publish`
करू शकणार नाही — CI केवळ stage करू शकते; फक्त मालकाची 2FA release करते.

**Broken-artifact playbook (अपरिवर्तित):** डीफॉल्ट तात्काळ उपाय म्हणून
`npm deprecate omniroute@<bad> "<reason> — use <fixed>"` वापरा (काही मिनिटांत, पूर्ववत करता येते);
`npm unpublish` फक्त 72h/no-dependents विंडोमध्ये आणि पहिली कृती म्हणून कधीही करू नका. Docker:
आवृत्ती tag कधीही पुन्हा लिहू नका — rollback म्हणजे `latest` ला शेवटच्या चांगल्या digest कडे पुन्हा निर्देशित करणे.

**Docker Hub `latest` (प्रत्येक stable SemVer publish वर आवश्यक):**
`docker-publish` workflow ने **दोन्ही** `X.Y.Z` tag करणे आवश्यक आहे आणि
`should-promote-latest.sh` नुसार ही सर्वाधिक stable SemVer असल्यास, त्याच digest सह `:latest` देखील tag करणे आवश्यक आहे.
Job नंतर: Hub वरील `latest` digest नवीन SemVer digest सारखाच असावा आणि `last_updated` बदललेले असावे.
Release notes मध्ये git वरच अस्तित्वात असलेल्या fixes बद्दल बोलत असताना जुन्या build वर `:latest` ठेवू नका.
Compose quickstarts मध्ये `:latest` वापरले जाते; GitOps ने `X.Y.Z` pin करणे सुरू ठेवावे.
[Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) आणि #10317 पहा.

**Docker Hub organization repository (`cheaperinference/omniroute`):** Docker Hub repository namespaces मध्ये हलवू शकत नाही, त्यामुळे `diegosouzapw/omniroute` त्याचा pull history आणि प्रत्येक release ठेवतो, तसेच `docker-publish` मधील `mirror-org-dockerhub` job प्रत्येक released version (आणि promote केले असल्यास `:latest`) `ghcr.io/cheaper-inference/omniroute` मधून organization repository मध्ये कॉपी करते. यासाठी `DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN` secrets आवश्यक आहेत; ती नसल्यास job "Docker Hub org
mirror skipped" warning सह green राहते आणि इतर registries नेहमीप्रमाणे publish होतात. नंतर released version publish करण्यासाठी **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** चालवा, `version=X.Y.Z` (आणि सर्वोच्च stable version साठी `promote_latest`) सह: यामुळे विद्यमान images कॉपी होतात, rebuild होत नाही. त्या repository चे Docker Hub overview हाताने सेट केलेले आहे:
Organization Access Tokens संपादित करणारी API विनंती नाकारते.

हेच workflow 2027-06-30 पर्यंत प्रत्येक release legacy GHCR package
`ghcr.io/diegosouzapw/omniroute` मध्येही कॉपी करते, त्यामुळे त्यावर pin केलेली installs अपडेट होत राहतात;
त्याच्या index मध्ये "moved to `ghcr.io/cheaper-inference/omniroute`" हे description असते. यासाठी
`GHCR_LEGACY_TOKEN` secret आवश्यक आहे (`diegosouzapw` चा `write:packages` असलेला classic personal access token);
तो नसल्यास job "Legacy GHCR mirror skipped" warning सह skip होतो.

## हॉटफिक्स फास्ट-लेन (लेबल `hotfix`)

`hotfix` लेबल असलेला PR हेवी CI मॅट्रिक्स (9-शार्ड E2E, कव्हरेज रॅचेट,
क्वालिटी-गेट, क्वालिटी-एक्स्टेंडेड) वगळतो आणि जलद, उच्च-सिग्नल गेट्स ठेवतो: बिल्ड,
युनिट शार्ड्स, इंटिग्रेशन, vitest, लिंट/टाइपचेक, docs-sync, `check:pack-artifact`
आणि टारबॉल बूट-स्मोक (`check:pack-boot`). लक्ष्य: सुमारे 33 मिनिटांऐवजी ≤15 मिनिटांत
ग्रीन.

**प्रवेश धोरण — चारही आवश्यक (Chromium/VS Code/Node आपत्कालीन लेन्सवर आधारित):**

1. **गंभीरता**: उत्पादन बिघडलेले आहे — प्रकाशित आर्टिफॅक्ट बूटवर क्रॅश होते / सुरक्षा-दुरुस्ती आहे / रिलीज वापरणाऱ्या प्रत्येक वापरकर्त्यावर परिणाम होतो. "महत्त्वाचे" म्हणजे "बिघडलेले" नव्हे.
2. **अधिकार**: केवळ रिपॉझिटरी मालक `hotfix` लेबल लावतो. हे लेबलच मंजुरी आहे — कॅम्पेन PR वर कधीही स्वतःहून लागू करू नका.
3. **पुरावा**: PR बॉडीमध्ये आधीच्या पूर्णपणे-ग्रीन हेवी रनची लिंक असते (वगळलेली जॉब्स ज्या सूटचे पुन्हा प्रमाणीकरण करतील तो सूट) तसेच या दुरुस्तीच्या स्वतःच्या फेल-नंतर-पास झालेल्या टेस्टची लिंक असते.
4. **व्याप्ती**: केवळ cherry-pick — किमान दुरुस्ती, रिफॅक्टर नाहीत, सोबतची अतिरिक्त कामे नाहीत.

वगळलेली कव्हरेज/रॅचेट पृष्ठभाग रिलीज ब्रँचवरील पुढील पूर्ण रनद्वारे पुन्हा प्रमाणीकरण केले जाते
(सततचे release-green) — लेन WAITING वगळतो, प्रमाणीकरण कधीही नाही.
केवळ टेस्ट्समधील बदल (सर्व फाइल्स `tests/` अंतर्गत, `tests/e2e/` अंतर्गत एकही नाही) E2E
मॅट्रिक्स आपोआप वगळतात, कोणत्याही लेबलशिवाय.

## तपशीलवार चेकलिस्ट

### रिलीजपूर्व

- [ ] या रिलीजसाठी लक्ष्यित सर्व PR `release/vX.Y.0` मध्ये मर्ज केले आहेत
- [ ] या आवृत्तीसाठीचे सर्व खुले Linear/issue आयटम बंद केले आहेत किंवा पुढील माइलस्टोनवर ढकलले आहेत
- [ ] `release/vX.Y.0` ब्रँचवर CI ग्रीन आहे
- [ ] कोडमध्ये `TODO(release)` मार्कर नाहीत: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker बेस इमेज अद्ययावत आहे (सध्या `node:24.15.0-trixie-slim`)

### आवृत्ती आणि चेंजलॉग

- [ ] `/version-bump-cc <patch|minor|major>` चालवा (Claude Code skill)
  - `package.json`, `electron/package.json` ची आवृत्ती वाढवते
  - शेवटच्या टॅगपासूनच्या git कमिट्समधून `CHANGELOG.md` पुन्हा तयार करते
  - README.md बॅज अद्ययावत करते
- [ ] `CHANGELOG.md` चे स्वतः पुनरावलोकन करा आणि आवश्यक असल्यास कमिट संदेश स्वच्छ करा
- [ ] `CHANGELOG.md` मधील नवीनतम semver विभाग `package.json` आवृत्तीइतकाच आहे याची खात्री करा
- [ ] आगामी कामासाठी `## [Unreleased]` हा पहिला चेंजलॉग विभाग ठेवा
- [ ] `docs/openapi.yaml` → `info.version` ही `package.json` आवृत्तीइतकीच असली पाहिजे

### कोड गुणवत्ता

- [ ] `npm run lint` — 0 त्रुटी (इशारे आधीपासून अस्तित्वात असलेले आहेत)
- [ ] `npm run typecheck:core` — स्वच्छ
- [ ] `npm run typecheck:noimplicit:core` — स्वच्छ (कठोर)
- [ ] `npm run check:cycles:ratchet` — गोठवलेल्या `metrics.cycles` कमाल मर्यादेत (साधा `check:cycles` कोणतेही सायकल आढळल्यास 1 ने बाहेर पडतो, #15281)
- [ ] `npm run check:any-budget:t11` — बजेटच्या मर्यादेत
- [ ] `npm run check:route-validation:t06` — स्वच्छ
- [ ] `npm run check:node-runtime` — समर्थित रनटाइमची किमान आवृत्ती पूर्ण (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` मधील `SUPPORTED_NODE_RANGE` नुसार; `package.json` मधील `engines` शी सुसंगत)

### टेस्टिंग

- [ ] `npm run test:unit` — पास
- [ ] `npm run test:vitest` — पास (MCP सर्व्हर, autoCombo, कॅशे)
- [ ] `npm run test:coverage` — 60/60/60/60 गेट पूर्ण (स्टेटमेंट्स/लाइन्स/फंक्शन्स/ब्रँचेस)
- [ ] `npm run test:integration` — पास (बदलांचा DB / हँडलर्सवर परिणाम असल्यास)
- [ ] `npm run test:combo:matrix` — पास (कॉम्बो स्ट्रॅटेजी मॅट्रिक्स: सर्व 22 सार्वजनिक रूटिंग स्ट्रॅटेजींचे निवड-निर्णय निर्धारपूर्वक सिद्ध करते; कॉम्बो रूटिंग, स्ट्रॅटेजी रिझोल्यूशन किंवा फॉलबॅक लॉजिकमध्ये बदल करताना चालवा)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **ऐच्छिक/मॅन्युअल** (गेट केलेला वास्तविक-अपस्ट्रीम स्मोक; VPS `root@192.168.0.15` वरून केवळ-वाचनीय DB स्नॅपशॉट घेतो; वास्तविक प्रोव्हायडर्सना हिट करतो, क्रेडिट्स खर्च होतात; CI मध्ये कधीही चालत नाही; गेटशिवाय स्वच्छपणे स्किप होतो)
- [ ] `npm run test:combo:live:vps` — **ऐच्छिक/मॅन्युअल** (फेज-3 VPS लाइव्ह स्मोक: साध्या Node ESM द्वारे लाइव्ह `.15` सर्व्हरविरुद्ध 7 HTTP परिस्थिती; `ssh root@192.168.0.15` आवश्यक; केवळ `__live_test__*` कॉम्बोज तयार/डिलीट करतो; वास्तविक प्रोव्हायडर्सना हिट करतो; CI मध्ये कधीही चालत नाही)
- [ ] `npm run test:e2e` — पास (UI बदल)
- [ ] `npm run test:protocols:e2e` — पास (MCP/A2A बदल)
- [ ] `npm run test:ecosystem` — पास

### हुक्स (Husky द्वारे प्रमाणीकरण)

Husky हुक्स `.husky/` मध्ये असतात आणि git ऑपरेशन्सदरम्यान आपोआप चालतात.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** जलद निर्धारपूर्वक गेट्स — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 रोजी सक्रिय केले). `test:unit` जाणूनबुजून वगळले आहे (धीमे; CI मधील `test-unit` जॉबद्वारे समाविष्ट).
  - रिलीज ब्रँच पुश करण्यापूर्वी `npm run test:unit` मॅन्युअली चालवा.

हुक अयशस्वी झाल्यास: मूळ समस्या दुरुस्त करा, `--no-verify` वापरून बायपास करू नका.

### Conventional Commits

रिलीजसाठी असलेल्या सर्व कमिट्सनी `type(scope): subject` स्वरूपाचे पालन केले पाहिजे.

**वैध प्रकार:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**वैध स्कोप्स:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

ब्रेकिंग बदल: `BREAKING CHANGE:` फुटर जोडा किंवा स्कोपनंतर `!` जोडा (उदा. `feat(api)!: drop /v0`).

### दस्तऐवजीकरण

- [ ] `npm run check:docs-sync` यशस्वी होते (pre-commit द्वारे स्वयंचलितपणे चालवले जाते)
- [ ] `npm run check:docs-all` यशस्वी होते. त्याचा सल्लागार `check:deprecated-versions` OmniRoute शी स्पष्टपणे संबंधित आवृत्त्यांना (3.6.x आणि त्यापूर्वीच्या) ध्वजांकित करतो आणि तारखांकडे दुर्लक्ष करतो.
- [ ] `npm run check:env-doc-sync` 0 स्थितीसह बाहेर पडते — कोड ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env करार अखंड आहे
- [ ] `npm run check:doc-links` 0 स्थितीसह बाहेर पडते — पुनर्रचनेनंतर कोणतेही तुटलेले अंतर्गत markdown संदर्भ नाहीत
- [ ] `docs/architecture/ARCHITECTURE.md` मधील storage/runtime drift चे पुनरावलोकन केले आहे
- [ ] `docs/guides/TROUBLESHOOTING.md` मधील env var आणि operational drift चे पुनरावलोकन केले आहे
- [ ] `.env.example` मध्ये बदल असल्यास: `docs/reference/ENVIRONMENT.md` अद्यतनित केले आहे
- [ ] नवीन वैशिष्ट्यात UI असल्यास: `docs/guides/USER_GUIDE.md` मध्ये त्याचा उल्लेख आहे
- [ ] नवीन वैशिष्ट्यात API असल्यास: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` अद्यतनित केले आहेत
- [ ] नवीन वैशिष्ट्य module असल्यास: समर्पित `docs/<MODULE>.md` अस्तित्वात आहे
- [ ] breaking change असल्यास: `docs/guides/TROUBLESHOOTING.md` मध्ये migration note आहे

### i18n

- [ ] `npm run i18n:check` 0 स्थितीसह बाहेर पडते — भाषांतर स्थिती (`.i18n-state.json`) स्रोत दस्तऐवजांशी समक्रमित आहे (strict mode मध्ये drifted sources नाहीत; warn-mode सल्ला म्हणून शेवटच्या क्षणी केलेल्या दस्तऐवज अद्यतनांसाठी स्वीकार्य आहे, परंतु tagging करण्यापूर्वी 0 असावे)
- [ ] `npm run i18n:check-ui-coverage` 0 स्थितीसह बाहेर पडते — प्रत्येक UI locale 80% coverage floor वर किंवा त्यापेक्षा जास्त आहे
- [ ] `npm run i18n:sync-ui:dry` सर्व 66 लक्ष्य locales मध्ये 0 गहाळ keys दाखवते (`en` स्रोत वगळता प्रत्येक locale)
- [ ] स्रोत English docs मध्ये बदल असल्यास, tagging करण्यापूर्वी `npm run i18n:run` चालवा (`.env` मध्ये `OMNIROUTE_TRANSLATION_API_KEY` आवश्यक)
- [ ] भाषांतरातील योगदान minor असल्यास पुढील release पर्यंत पुढे ढकलता येते (CHANGELOG मध्ये नोंद ठेवा)

### Database Migrations

- [ ] `src/lib/db/migrations/` मध्ये नवीन files असल्यास:
  - [ ] प्रत्येक migration idempotent आहे (`CREATE TABLE IF NOT EXISTS`, इत्यादी)
  - [ ] Migrations transactions मध्ये गुंडाळलेल्या आहेत
  - [ ] योग्य क्रमांक दिले आहेत (sequence मध्ये gaps नाहीत)
- [ ] नवीन install वर चाचणी करा: `~/.omniroute/omniroute.db` हटवा आणि `npm run dev` चालवा
- [ ] विद्यमान install वर चाचणी करा: DB चा backup घ्या, migration चालवा आणि schema पडताळा
- [ ] WAL files (`-wal`, `-shm`) migration ने tables पुन्हा लिहिल्यास योग्यरीत्या हाताळल्या जातात

### Provider Catalog (Zod-validated)

- [ ] `src/shared/constants/providers.ts` Zod schema load वेळी वैध आहे
  - [ ] सर्व providers मध्ये आवश्यक fields (`id`, `label`, `kind`, इत्यादी) आहेत
  - [ ] नवीन free providers साठी `freeNote` दिले आहे
  - [ ] OAuth providers साठी `src/lib/oauth/constants/oauth.ts` मध्ये `oauthConfig` नोंदणीकृत आहे
- [ ] नवीन provider जोडल्यास: `open-sse/executors/` मध्ये संबंधित executor आहे
- [ ] non-OpenAI format असल्यास: `open-sse/translator/` मध्ये translator आहे
- [ ] Models `open-sse/config/providerRegistry.ts` मध्ये नोंदणीकृत आहेत
- [ ] `tests/unit/` मधील unit tests provider classification आणि routing कव्हर करतात

### Desktop (Electron)

`electron/` मध्ये बदल असल्यास:

- [ ] `npm run electron:smoke:packaged` यशस्वी होते
- [ ] किमान यापैकी एका `:win`, `:mac`, `:linux` साठी builds ची चाचणी केली आहे
- [ ] Code signing certs कालबाह्य झालेली नाहीत (signing असल्यास)
- [ ] `electron/package.json` आवृत्ती root `package.json` शी जुळते
- [ ] `stable` ला release करत असल्यास auto-update channel pointer अद्यतनित केला आहे

### Build Layout

Repository तीन स्वतंत्र output directories वापरते — त्यांची कधीही गल्लत करू नका:

| Directory | Purpose                                                  | Tracked?        |
| --------- | -------------------------------------------------------- | --------------- |
| `src/`    | Application source (TypeScript / TSX)                    | Yes             |
| `.build/` | Build intermediates — `next build` output (`distDir`)    | No (gitignored) |
| `dist/`   | Shippable npm bundle — assembled by `assembleStandalone` | No (gitignored) |

> **Operator note:** remote VPS image directory अद्याप `/usr/lib/node_modules/omniroute/app/` आहे.
> फक्त **in-repo** build output हलवण्यात आले (`app/` → `dist/`). Deploy skills
> `dist/` मधील contents remote `app/` dir मध्ये rsync करतात — VPS path मध्ये बदल आवश्यक नाहीत.

**Single-build flow:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Deploy साठी `npm run build` चालवून त्यानंतर स्वतंत्रपणे `npm run build:cli` चालवू नका — एका command मध्ये clean rebuild + sentinel करणारे `npm run build:release` वापरा.

### Artifact Validation

- [ ] `npm run build:release` यशस्वी होते आणि `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` स्वच्छ आहे — `app.__qa_backup`, `scripts/scratch`, `package-lock.json` किंवा इतर local residue नाही
- [ ] build नंतर `dist/server.js` अस्तित्वात आहे
- [ ] पर्यायी local packaged-runtime smoke: `npm run dev:candidate -- build` नंतर `npm run dev:candidate -- validate` चालवल्यास isolated `DATA_DIR` वर packed tarball boot होते आणि `/api/health` + `/v1/models` तपासले जातात ([Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) पहा)

### Tagging & Release

- [ ] `/generate-release-cc` (Claude Code skill) चालवा:
  - `vX.Y.Z` tag तयार करते
  - tag आणि branch push करते
  - changelog body सह GitHub Release उघडते
  - Electron installers जोडते (build केले असल्यास)
- [ ] किंवा स्वहस्ते:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Deploy skills light rsync flow वापरतात — `npm pack` नाही, `npm i -g` नाही:

- [ ] लक्ष्याशी जुळणारे deploy skill वापरा:
  - `/deploy-vps-local-cc` — स्थानिक VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — दोन्ही
- [ ] Deploy करण्यापूर्वी `dist/BUILD_SHA` == `git rev-parse --short HEAD` याची पुष्टी करा
- [ ] `node_modules` वास्तविक असलेल्या ठिकाणी build चालला पाहिजे (मुख्य checkout किंवा `npm ci` केलेले worktree — symlink केलेले worktree **नाही**)
- [ ] Deploy केलेल्या instance ची smoke test करा:
  - `/dashboard/health` उघडा → आवृत्तीची स्ट्रिंग release शी जुळते का ते तपासा
  - ज्ञात provider विरुद्ध `/v1/chat/completions` request चालवा
  - `/api/monitoring/health` `CLOSED` circuit breakers परत करते याची पडताळणी करा
  - MCP transports प्रतिसाद देतात याची पुष्टी करा (`/mcp` HTTP, `/mcp-sse` SSE)

### Release नंतर

- [ ] `/capture-release-evidences-cc` (Claude Code skill) चालवा
  - नवीन वैशिष्ट्यांचे WebP screenshots/recordings कॅप्चर करते
  - Release notes / blog post ला जोडते
- [ ] Release announcement सह GitHub Discussions / Discord अपडेट करा
- [ ] पुढील आवृत्तीसाठी milestone उघडा
- [ ] गंभीर असल्यास: discussion pin करा किंवा in-app banner साठी `news.json` मध्ये पोस्ट करा

### Radar सार्वजनिक-launch gate

Radar announcement जाणीवपूर्वक `active: false` सह commit केलेली आहे. खालील प्रत्येक बाबीचा पुरावा मिळाल्यानंतर activation हा स्वतंत्र बदल आहे:

- [ ] सर्व stacked Radar PRs merge झाले आहेत आणि release-tip CI हिरवा आहे
- [ ] Deploy करा आणि Radar screens default ने दृश्यमान आहेत तसेच opt-in होईपर्यंत feed sync निष्क्रिय राहते याची पुष्टी करा
- [ ] निर्दिष्ट Radar host वर `GET /planos`, `/termos`, `/privacidade`, आणि `/reembolso` ची smoke test करा
- [ ] private service मध्ये operator identity/contact/address आणि owner-approved legal review नोंदवा
- [ ] Stripe Checkout आणि signed webhook फक्त test mode मध्ये चालवून पाहा
- [ ] मंजूर sender/domain वापरून एक encrypted transactional-email delivery चालवून पाहा
- [ ] backup restore आणि budget-capped supervised research run सिद्ध करा
- [ ] donation evidence स्वीकारण्यापूर्वी BRL/PIX review policy मंजूर करा
- [ ] वरील gates पूर्ण झाल्यानंतरच public Checkout सक्षम करा, त्यानंतर नवीन `news.json` ID सक्रिय करा
- [ ] Home banner localized copy वापरतो आणि जुना ID dismiss केल्यानंतर नवीन ID पुन्हा दिसतो याची पडताळणी करा

## एम्बेडेड सेवा स्मोक चाचणी (v3.8.4+)

एम्बेडेड सेवांमध्ये बदल समाविष्ट असलेले कोणतेही रिलीज शिप करण्यापूर्वी, पुढील तपासा:

### नवीन DB बूट (मायग्रेशन संघर्ष शोधतो — v3.8.4 हॉटफिक्सनंतर जोडले)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — बूटसाठी 10 सेकंद प्रतीक्षा करा
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` परत करते (404 नाही, 500 नाही). मायग्रेशन `071_services.sql` लागू झाले असून row seed झाली आहे याची खात्री करते.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 rows परत करते.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 rows परत करते (`070_webhooks_kind_metadata.sql` लागू झाले असल्याची पडताळणी करते).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` यशस्वी होते — भविष्यातील संघर्षांपासून संरक्षण करते.

### 9Router

- [ ] `POST /api/services/9router/install` 2 मिनिटांच्या आत `installedVersion` सह 200 परत करते
- [ ] `POST /api/services/9router/start` 30 सेकंदांच्या आत 200 आणि `state: "running"` परत करते
- [ ] `GET /api/services/9router/status` `health: "healthy"` दर्शवते
- [ ] `"model": "9router/auto/..."` सह `POST /v1/chat/completions` 200 परत करते (9Router द्वारे एंड-टू-एंड रूटिंग)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` प्रॉक्सीच्या आत 9Router चे नेटिव्ह UI रेंडर करते (थेट `127.0.0.1:port` iframe नाही)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` परत करते आणि सेवा स्वच्छपणे रीस्टार्ट होते
- [ ] `POST /api/services/9router/stop` 200 आणि `state: "stopped"` परत करते
- [ ] `GET /api/services/9router/logs?tail=50` अलीकडील ओळी असलेला `snapshot` इव्हेंट समाविष्ट करणारा SSE प्रवाह परत करते
- [ ] `npm` PATH मध्ये नसलेल्या वातावरणात इंस्टॉल केल्यास, स्टॅक ट्रेस नसलेला मैत्रीपूर्ण त्रुटी संदेश आणि 500 परत मिळतो

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 मिनिटांच्या आत 200 परत करते
- [ ] `POST /api/services/cliproxy/start` 30 सेकंदांच्या आत 200 आणि `state: "running"` परत करते
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` दर्शवते
- [ ] `POST /api/services/cliproxy/stop` 200 आणि `state: "stopped"` परत करते
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE प्रवाह परत करते

### सुरक्षा प्रतिगमन

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` परत करते
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` परत करते
- [ ] `/api/services/*` कडून मिळणाऱ्या त्रुटी प्रतिसादांमध्ये `err.stack` किंवा absolute file paths नसतात

## v3.8.0+ तपासण्या

कोणतेही v3.8.x रिलीज शिप करण्यापूर्वी, पुढील अतिरिक्त बाबी तपासा:

- [ ] `omniroute --tray` macOS वर बूट होते (`~/.omniroute/runtime/` मध्ये systray2 इंस्टॉल केलेले)
- [ ] `omniroute --tray` Linux वर बूट होते (DISPLAY आवश्यक; सेट केलेले नसल्यास सुयोग्य त्रुटी)
- [ ] `omniroute --tray` Windows वर बूट होते (PowerShell NotifyIcon, अतिरिक्त binaries नाहीत)
- [ ] `omniroute config tray enable` ऑटोस्टार्ट एंट्री तयार करते; disable ती काढून टाकते
- [ ] `npm install -g omniroute@<this-version>` fatal exit शिवाय postinstall चालवते
- [ ] अपडेट मार्ग optional deps कायम ठेवतो: `omniroute update --apply` आणि auto-updater
      `npm install -g … --include=optional` चालवतात, त्यामुळे `optionalDependencies` (better-sqlite3,
      keytar, tls-client, आणि llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) अपडेटदरम्यान टिकून राहतात. ultra `modelPath` SLM tier ला
      tinybert model देखील आवश्यक आहे; तो पहिल्यांदा वापरल्यावर `${DATA_DIR}/models/llmlingua` येथे
      आपोआप डाउनलोड केला जातो. त्यानंतर postinstall
      (`scripts/build/colocateOptionals.mjs`) SLM optional closure ला `dist/node_modules` मध्ये
      सह-स्थित करते, जेणेकरून worker एकच `@huggingface/transformers` ^4.2.0
      instance resolve करेल — standalone trace bundles मध्ये केवळ transformers असते, dynamically-imported
      optionals नसतात; त्यामुळे हे न केल्यास worker root च्या transformers विरुद्ध llmlingua-2 लोड करेल
      आणि SLM tier शांतपणे fail-open होईल.
- [ ] `.env` शिवाय `omniroute status` कार्य करते (CLI token path, फक्त loopback)
- [ ] `curl http://localhost:20128/api/shutdown` 401 परत करते (नेहमी संरक्षित route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 परत करते (loopback guard)
- [ ] पहिल्या रनवेळी SQLite runtime `bundled` वर resolve होते (bundled binary प्लॅटफॉर्मसाठी वैध)
- [ ] `node_modules/better-sqlite3` हटवल्यावर SQLite runtime `runtime` वर fallback होते
- [ ] Smart MCP filter वास्तविक `playwright-mcp browser_snapshot` output compress करते (≥50% reduction)
- [ ] सर्व 10 `skills/omniroute*/SKILL.md` files raw GitHub URL द्वारे सार्वजनिकरीत्या fetch करता येतात
- [ ] नवीन सेटअपवर onboarding wizard मध्ये "How It Works" tier tour step दिसते
- [ ] Home dashboard tier coverage widget मध्ये configured/active counts दिसतात

---

## 3.9.0 LTS कट (3.8.58 मध्ये सराव केलेला)

v3.8.59 नंतरची पुढील आवृत्ती 3.9.0 आहे आणि तिचा शीर्ष commit दोन दीर्घकाळ टिकणाऱ्या शाखांमध्ये रूपांतरित होतो:
`stable/v3` (v3 LTS लाइन, npm `latest`) आणि `develop` (v4, 4.0.0 वर bump केलेले, npm
`nightly`). शाखा/चॅनेल मॉडेल, forward-port आणि लेबले
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) मध्ये आहेत; आराखडा [ROADMAP](../../ROADMAP.md) (Phase 3) मध्ये आहे. कट एकदाच केला जातो;
3.8.58 मध्ये fork वर सुरुवातीपासून शेवटपर्यंत त्याचा सराव केला जातो आणि 3.8.59 मध्ये
[GO/NO-GO checklist](./LTS_GO_NO_GO.md) सह तो पूर्ण केला जातो.

### Dry-run (फक्त वाचन, कधीही सुरक्षित)

```bash
npm run release:dry-run-lts-cut                       # वास्तविक कट: HEAD मधून 3.9.0, मागील tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # स्रोत commit निश्चित करा
```

`scripts/release/dry-run-lts-cut.mjs` काहीही execute करत नाही: ते git आणि `gh` वाचते आणि
संपूर्ण क्रम छापते — पूर्वअटी (स्रोत resolve होतो, स्रोत repository मध्ये पूर्ण इतिहास आहे —
shallow clone `stable/v3` push करू शकत नाही, receiving side पहिल्या grafted parent वर pack नाकारते,
म्हणून full clone मधून कट करा किंवा आधी `git fetch --unshallow origin` चालवा — मागील
tag अस्तित्वात आहे, `package.json` ही target आवृत्ती आहे, `release-freeze` issue उघडे आहे,
विद्यमान release branch वरील कोणतेही उघडे `Release branch not green` issue नाही
— अस्तित्वात नसलेली branch `?` unknown दाखवते, कधीही green नाही — omni-queue release PRs merge करते
(G11: `config/merge-queue/config.json` वैध आहे, त्यातील `bases` release branch व्यवस्थापित करतात,
`mode` `live` आहे, तिचे label अस्तित्वात आहे), `release/*` ruleset अजूनही deletion आणि
force-push ला प्रतिबंध करते, आणि
`stable/v3` व `develop` अद्याप अस्तित्वात नाहीत), दोन branch steps, कोणते dormant-workflow
triggers आणि `if:` conditions true होतात (आणि कोणते repository variable द्वारे gated राहतात किंवा
canonical repository वर pinned असतात), अपेक्षित dist-tags (`latest` → 3.9.0, `next` आणि
`nightly` रिकामे) आणि rollback. Exit `0` = `RESULT: READY`, `1` = blocking precondition
अयशस्वी झाली (`✗`), `2` = usage error. `--advisory <id,...>` एखादी तपासणी warning (`!`) मध्ये
downgrade करते, मात्र ती लपवत नाही.

3.9.0 चे release freeze अजून उघडे असताना वास्तविक कटचा dry-run चालवा — tag नंतर आणि Phase 12c
freeze उठवण्यापूर्वी branches तयार केल्या जातात.

### 3.8.58 rehearsal (फक्त fork)

```bash
# 1. rehearsal parameters सह सध्याच्या tip वर Dry-run
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote विरुद्ध execute करा (origin किंवा canonical
#    repository चा URL असलेले कोणतेही remote नाकारले जाते; प्रत्येक step terminal वर confirmation विचारतो)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. fork मधील dormant workflows वापरून पाहा (dry-run मध्ये canonical-repository pin
#    असल्याचे आढळल्यास workflow_dispatch), त्यानंतर rollback करा
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit git plumbing वापरून तयार केला जातो (working tree ला स्पर्श केला जात नाही) आणि
cycle-open commit प्रमाणे त्याच पाच files मध्ये bump करतो: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` आणि `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG section आणि त्याचे i18n mirrors नंतर `develop` वर उघडले जातात, त्याच्या पहिल्या
PR पूर्वी. Script npm dist-tags मध्ये कधीही बदल करत नाही — त्यांचा scratch package वर सराव करा.

### PR preview artifact (एकदा build करा, तेच bytes promote करा)

`.github/workflows/preview-artifact.yml` PR head मधून एक production tarball build करते आणि
तोच अचूक build validate करते (#8084 slice (a)). फक्त same-repository PRs; काहीही प्रकाशित केले जात नाही.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # किंवा `preview-artifact` label जोडा
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Run `npm ci`, `npm run build:release`, `npm run check:pack-artifact` चालवते, tarball pack करते,
`npm run check:pack-boot` चालवते (fake secrets, ephemeral data dir), पुन्हा pack करते आणि
digest एकसारखा नसल्यास fail होते; त्यानंतर `artifact-identity.json` नोंदवते (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) आणि स्वतंत्र job मध्ये tarball attestation करते. Preview
promote करणे म्हणजे तो tarball install करणे: source मधून पुन्हा build कधीही करू नका.

### कट (3.9.0, GO नंतर)

1. GO ची नोंद [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) मध्ये केली आहे.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` छापते.
3. Dry-run मध्ये छापलेल्या commands वापरून `origin` वर branches हाताने तयार करा —
   script `origin` वर push करण्यास नकार देते. Reviewed develop commit पुन्हा वापरण्यासाठी,
   आधी तुमच्या fork विरुद्ध 3.9.0 tip वर `--execute` rehearsal चालवा; ते दोन्ही SHAs छापते,
   आणि तेच commits push करता येतात:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. पहिला PR येण्यापूर्वी `stable/v3` आणि `develop` सुरक्षित करा (नियमसंच + मर्ज रांग).
5. निष्क्रिय वर्कफ्लोज शाखेच्या अस्तित्वानुसार सक्रिय होतात: `forward-port.yml` (`stable/v3` वर push), `validate-stable-pr.yml` (`stable/v3` कडे असलेले PRs) आणि `nightly-v4-build.yml` (`develop` बिल्ड करते). Go-live पूर्वी, रिपॉझिटरी सिक्रेट `secrets.FORWARD_PORT_TOKEN` सेट करा (जेणेकरून forward-port PRs वर CI चालेल); मालकाने रिपॉझिटरी व्हेरिएबल `vars.NIGHTLY_PUBLISH` हे `true` वर सेट करेपर्यंत आणि npm Trusted Publishing ने `nightly-v4-build.yml` स्वीकारेपर्यंत nightly प्रकाशन बंद राहील. चॅनेलचे निराकरण `scripts/release/dist-tag.mjs` मध्ये आहे; `npm-publish.yml` हेच निराकरण वापरते.
6. चॅनेल्सची पडताळणी करा: `npm view omniroute dist-tags --json` मध्ये `latest` = 3.9.0 दिसले पाहिजे आणि v4 प्रकाशित होईपर्यंत `next` / `nightly` दिसू नयेत.
7. आवश्यक असल्यास रोलबॅक करा: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   आणि `npm dist-tag add omniroute@3.8.59 latest`.

---

## रोलबॅक

रिलीजमध्ये गंभीर समस्या असल्यास:

1. `gh release edit vX.Y.Z --prerelease` (रिलीजला नवीनतम म्हणून चिन्हांकित केले जाणार नाही)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (वापरकर्त्यांनी अद्याप स्वीकारलेले नसल्यासच)
3. किंवा: `release/vX.Y.0` वर हॉटफिक्स → पॅच रिलीज `vX.Y.(Z+1)`
4. GitHub Discussions आणि Discord वर त्वरित माहिती द्या

## कठोर नियम

- `main` वर कधीही थेट कमिट करू नका
- `main` किंवा `release/*` शाखांवर `git push --force` कधीही वापरू नका
- Husky हुक कधीही वगळू नका (`--no-verify`)
- सिक्रेट्स, क्रेडेन्शियल्स किंवा `.env` फाइल्स कधीही कमिट करू नका
- कव्हरेज ≥60/60/60/60 (स्टेटमेंट्स/लाईन्स/फंक्शन्स/ब्रँचेस) कायम राखले पाहिजे
- `src/`, `open-sse/`, `electron/` किंवा `bin/` मधील उत्पादन कोड बदलताना नेहमी चाचण्या समाविष्ट करा किंवा अद्ययावत करा

## स्वयंचलित सिंक तपासणी

PR उघडण्यापूर्वी स्थानिक पातळीवर दस्तऐवज सिंक गार्ड चालवा:

```bash
npm run check:docs-sync
```

CI ही तपासणी `.github/workflows/ci.yml` मध्ये (लिंट जॉब) चालवते.
