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

## npm విశ్వసనీయ ప్రచురణ (v3.8.51 నుండి డిఫాల్ట్) — అభ్యర్థనపై ప్రదర్శించబడింది, నేరుగా ఫాల్బ్యాక్ వలె

`npm-publish.yml` ద్వారా ప్రచురిస్తుంది** npm విశ్వసనీయ ప్రచురణ (OIDC)** డిఫాల్ట్గా: `stage-npm` జాబ్ (github-హోస్ట్ చేయబడినది) GitHub యొక్క id-టోకెన్ని స్వల్పకాలిక npm క్రెడెన్షియల్ కోసం మార్పిడి చేస్తుంది ఆ రన్ — రిపోజిటరీ రహస్యాలలో దీర్ఘకాలిక npm టోకెన్ లేదు, 2FA ప్రాంప్ట్ లేదు, ఆధారాలు జోడించబడలేదు. అది ఇప్పుడు 2FAని దాటవేసే టోకెన్లు విరమించబడుతున్న బైపాస్ npm ఆంక్షలు; ఇది WS1.3 గ్యారెంటీని ఉంచుతూ ప్రాజెక్ట్ v3.8.48 వరకు ఉన్న పూర్తి ఆటోమేటిక్ ఫ్లోని పునరుద్ధరిస్తుంది (లీకైన టోకెన్ — మాత్రమే ప్రచురించబడదు టోకెన్ లేదు).

**వన్-టైమ్ సెటప్ (యజమాని):** npmjs.com → ప్యాకేజీ `omniroute` → సెట్టింగ్లు → _Trusted Publisher_ → GitHub: యజమాని `diegosouzapw`, రెపో `OmniRoute`, వర్క్ఫ్లో `npm-publish.yml` (పర్యావరణం: ఏదీ లేదు). అది ఉనికిలో ఉన్నంత వరకు, స్వయంచాలక దశ `ENEEDAUTH` తో విఫలమవుతుంది: `publish_mode=staged` (క్రింద) లేదా `direct` తో మళ్లీ పంపండి.

దాని టార్బాల్ను ధృవీకరించడానికి మరియు ప్రచురించకుండా మ్యాట్రిక్స్ను ఇన్స్టాల్ చేయడానికి `dry_run=true` తో అభ్యర్థి రెఫ్పై `npm-publish.yml` పంపండి. రన్ సారాంశం SHA-256 ని రికార్డ్ చేస్తుంది.

### దశలవారీ ప్రచురణ (అభ్యర్థనపై — `publish_mode=staged`)

npm-publish వర్క్ఫ్లో ఇకపై నేరుగా ప్రచురించబడదు: ఇది ప్యాక్ చేయబడిన టార్బాల్ను (`check:pack-boot`) బూట్ చేస్తుంది మరియు రిజిస్ట్రీలో పార్క్ చేయబడిన ఖచ్చితమైన బైట్లు `npm stage publish` — అమలు చేస్తుంది,** ఇన్స్టాల్ చేయలేము** యజమాని ఆమోదించే వరకు. మానవ 2FA గేట్ రుజువును AFTER కి తరలించబడింది, దాని ముందు కాదు.

**వర్క్ఫ్లో ఆకుపచ్చగా మారిన తర్వాత యజమాని ప్రవాహం:**

1. `npm stage list omniroute` — స్టేజ్ ఐడిని కనుగొనండి (వర్క్ఫ్లో సారాంశంలో కూడా ముద్రించబడింది).
2. దశలవారీ బైట్లను ధృవీకరించండి (సిఫార్సు చేయబడింది): `npm stage download <id>`, ఆపై డౌన్లోడ్ చేసిన టార్బాల్ను టెంప్ ప్రిఫిక్స్లోకి ఇన్స్టాల్ చేసి, దాన్ని బూట్ చేయండి (`npm run check:pack-boot` అదే ప్యాక్→ ఇన్స్టాల్→ బూట్ తీర్పును CI లో ఆటోమేట్ చేస్తుంది).
3. `npm stage approve <id>` — 2FA ప్రాంప్ట్ IS ప్రచురించండి. `npm stage reject <id>` విస్మరిస్తుంది.
4. పోస్ట్-పబ్లిష్ నెట్: పోస్ట్-పబ్లిష్ వెరిఫైయర్ (v3.8.49 ప్లాన్ యొక్క WS1.4) పబ్లిక్ రిజిస్ట్రీ నుండి ప్రచురించబడిన సంస్కరణను శుభ్రమైన కంటైనర్లో ఇన్స్టాల్ చేస్తుంది మరియు దానిని బూట్ చేస్తుంది.

**ఎమర్జెన్సీ ఫాల్బ్యాక్:** `publish_mode=direct` తో `workflow_dispatch` లెగసీ తక్షణ `npm publish` ని పునరుద్ధరిస్తుంది (స్టేజింగ్ తప్పుగా ప్రవర్తిస్తే మాత్రమే ఉపయోగించండి; ఎందుకు రికార్డ్ చేయండి).

**వన్-టైమ్ గట్టిపడటం (యజమాని, npmjs.com):** స్టేజ్-ఓన్లీ మోడ్లో `omniroute` కోసం విశ్వసనీయ ప్రచురణకర్తను కాన్ఫిగర్ చేయండి, తద్వారా లీక్ అయిన లాంగ్-లైవ్ టోకెన్ నేరుగా ఎక్కడి నుండైనా `npm publish` కాదు — CI స్టేజ్ మాత్రమే చేయగలదు; యజమాని యొక్క 2FA విడుదలలు మాత్రమే.

**బ్రోకెన్-ఆర్టిఫాక్ట్ ప్లేబుక్ (మారలేదు):** డిఫాల్ట్ రిఫ్లెక్స్గా `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (నిమిషాలు, రివర్సిబుల్); `npm unpublish` 72h/no-dependents విండో లోపల మాత్రమే మరియు మొదటి కదలికగా ఎప్పుడూ లేదు. Docker: సంస్కరణ ట్యాగ్ను ఎప్పుడూ తిరిగి వ్రాయవద్దు — రోల్బ్యాక్ చివరి మంచి డైజెస్ట్కు `latest` రీపాయింట్ చేస్తోంది.

**Docker Hub `latest` (ప్రతి స్థిరమైన SemVer ప్రచురణపై అవసరం):** `docker-publish` వర్క్ఫ్లో తప్పనిసరిగా ట్యాగ్ చేయాలి** రెండూ** `X.Y.Z` మరియు, `should-promote-latest.sh` అంగీకరించినప్పుడు ఇది అత్యధిక స్థిరమైన SemVer, `:latest` తో** అదే డైజెస్ట్** . ఉద్యోగం తర్వాత: Hub `latest` డైజెస్ట్ కొత్త SemVer డైజెస్ట్ మరియు `last_updated` తరలించబడింది. `:latest` పాత బిల్డ్లో ఉంచవద్దు, అయితే విడుదల గమనికలు gitలో మాత్రమే ఉన్న పరిష్కారాల గురించి మాట్లాడతాయి. క్విక్స్టార్ట్లను కంపోజ్ చేయండి `:latest`; GitOps `X.Y.Z` ని పిన్ చేస్తూనే ఉండాలి. [Docker విడుదల ఛానెల్లు](../guides/DOCKER_GUIDE.md#release-channels) మరియు #10317 చూడండి.

**Docker హబ్ ఆర్గనైజేషన్ రిపోజిటరీ (`cheaperinference/omniroute`):** Docker Hub నేమ్స్పేస్ల మధ్య రిపోజిటరీని తరలించదు, కాబట్టి `diegosouzapw/omniroute` దాని పుల్ హిస్టరీని మరియు ప్రతి రిలీజ్ని ఉంచుతుంది మరియు `docker-publish` యొక్క `mirror-org-dockerhub` జాబ్ విడుదలైన ప్రతి వెర్షన్ను (మరియు `:latest` ప్రమోట్ చేసినప్పుడు) `ghcr.io/cheaper-inference/omniroute` నుండి సంస్థ రిపోజిటరీకి కాపీ చేస్తుంది. దీనికి `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` రహస్యాలు అవసరం; అవి లేకుండా "Docker Hub org మిర్రర్ స్కిప్డ్" హెచ్చరికతో ఉద్యోగం ఆకుపచ్చగా ఉంటుంది మరియు ఇతర రిజిస్ట్రీలు సాధారణంగా ప్రచురించబడతాయి. విడుదలైన సంస్కరణను అక్కడ తర్వాత ప్రచురించడానికి, అమలు చేయండి** చర్యలు → Docker చిత్రాన్ని Docker Hub org → రన్ వర్క్ఫ్లోకు ప్రతిబింబిస్తాయి** `version=X.Y.Z` తో (మరియు అత్యధిక స్థిరమైన సంస్కరణ కోసం `promote_latest` ): ఇది ఇప్పటికే ఉన్న చిత్రాలను కాపీ చేస్తుంది, పునర్నిర్మాణం లేదు. ఆ రిపోజిటరీ యొక్క Docker హబ్ అవలోకనం చేతితో సెట్ చేయబడింది: దీన్ని సవరించే API సంస్థ యాక్సెస్ టోకెన్లను తిరస్కరిస్తుంది. `deploy/dockerhub/README.md` యొక్క కంటెంట్లను అతికించండి, అదే ఫైల్ పబ్లిష్ వర్క్ఫ్లో `diegosouzapw/omniroute` కు పంపుతుంది.

అదే వర్క్ఫ్లో ప్రతి విడుదలను 2027-06-30 వరకు లెగసీ GHCR ప్యాకేజీ `ghcr.io/diegosouzapw/omniroute` కి కాపీ చేస్తుంది, కాబట్టి ఇన్స్టాల్లు ఇప్పటికీ దానికి పిన్ చేసినవి అప్డేట్ అవుతూ ఉంటాయి; దాని సూచిక " `ghcr.io/cheaper-inference/omniroute` కి తరలించబడింది" వివరణను కలిగి ఉంటుంది. దీనికి `GHCR_LEGACY_TOKEN` రహస్యం అవసరం ( `write:packages` తో `diegosouzapw` యొక్క క్లాసిక్ వ్యక్తిగత యాక్సెస్ టోకెన్ ); అది లేకుండా "లెగసీ GHCR మిర్రర్ స్కిప్డ్" హెచ్చరికతో జాబ్ స్కిప్ అవుతుంది.

### స్తంభింపచేసిన విడుదల కోసం అభ్యర్థి చిత్రం

`docker-publish` స్కిప్స్ డిఫాల్ట్ బ్రాంచ్గా ఆగిపోయిన తర్వాత విడుదల శాఖకు నెట్టబడుతుంది. ట్యాగ్ చేయడానికి ముందు, మాన్యువల్గా అమలు చేయండి**Docker అభ్యర్థి చిత్రం** `ref` తో స్తంభింపచేసిన విడుదల శాఖకు లేదా పూర్తి కమిట్ SHA కి సెట్ చేయబడింది. వర్క్ఫ్లో చిత్రం, స్మోక్-టెస్ట్ లాగిన్ మరియు పాస్కీలను నిర్మిస్తుంది మరియు డిఫాల్ట్గా చిత్రాన్ని ప్రచురించకుండానే 3-రోజుల రన్ ఆర్టిఫ్యాక్ట్గా ఉంచుతుంది.

### DigitalOcean మార్కెట్ప్లేస్ చిత్రం

వర్క్ఫ్లో డిఫాల్ట్ బ్రాంచ్కి చేరుకున్న తర్వాత, [DigitalOcean మార్కెట్ప్లేస్ ఇమేజ్ వర్క్ఫ్లో](../../.github/workflows/digitalocean-marketplace.yml) విజయవంతంగా అనుసరించవచ్చు** Docker హబ్లో ప్రచురించండి** స్థిరమైన ట్యాగ్ కోసం అమలు చేయండి. రిపోజిటరీ వేరియబుల్ `DO_MARKETPLACE_AUTO` సెట్ చేయని లేదా `off` ఉన్నప్పుడు మాత్రమే మాన్యువల్ డిస్పాచ్కి డిఫాల్ట్ అవుతుంది. స్నాప్షాట్ మరియు HTTPS పొగ పరీక్ష కోసం `build` ఉపయోగించండి లేదా పరీక్షించిన స్నాప్షాట్ను సమీక్ష కోసం పంపడానికి `submit` ఉపయోగించండి. ఇప్పటికే ఉన్న స్నాప్షాట్తో స్వయంచాలక పరుగులు సంస్కరణలను దాటవేయండి.

పునర్నిర్మించడానికి విడుదల సంస్కరణతో మాన్యువల్గా పంపండి. డిఫాల్ట్ `submit=false` బిల్డ్లు మరియు పొగ-పరీక్షలు; `submit=true` కూడా సమర్పిస్తుంది. రెండు ట్రిగ్గర్లకు విడుదల ట్యాగ్ మరియు `cheaperinference/omniroute:latest` కోసం సరిపోలే డైజెస్ట్లు అవసరం. ఆధారాలు మరియు జాబితా ధృవీకరణ కోసం [చిత్ర కిట్ని](../../deploy/digitalocean/README.md) చూడండి.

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

### ప్రీ-రిలీజ్

- [ ] ఈ విడుదలకు లక్ష్యంగా ఉన్న అన్ని PRs `release/vX.Y.0` కి విలీనం చేయబడ్డాయి
- [ ] ఈ సంస్కరణ కోసం అన్ని ఓపెన్ Linear/issue అంశాలు మూసివేయబడ్డాయి లేదా తదుపరి మైలురాయికి నెట్టబడ్డాయి
- [ ] `release/vX.Y.0` శాఖలోCI ఆకుపచ్చ
- [ ] కోడ్లో `TODO(release)` గుర్తులు లేవు: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` బేస్ చిత్రం తాజాగా ఉంది (ప్రస్తుతం `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### వెర్షన్ & చేంజ్లాగ్

- [ ] `/version-bump-cc <patch|minor|major>` (Claude కోడ్ నైపుణ్యం)ని అమలు చేయండి
  - బంప్స్ `package.json`, `electron/package.json`
  - చివరి ట్యాగ్ నుండి git కమిట్ల నుండి `CHANGELOG.md` పునరుత్పత్తి చేస్తుంది
  - README.md బ్యాడ్జ్లను అప్డేట్ చేస్తుంది
- [ ] CHANGELOG.md మాన్యువల్గా సమీక్షించండి మరియు అవసరమైతే కమిట్ మెసేజ్లను క్లీన్ అప్ చేయండి
- [ ] `CHANGELOG.md` లోని తాజా సెమ్వర్ విభాగం `package.json` వెర్షన్కు సమానం అని నిర్ధారించుకోండి
- [ ] రాబోయే పని కోసం `## [Unreleased]` మొదటి చేంజ్లాగ్ విభాగంగా ఉంచండి
- [ ] నవీకరణ `docs/openapi.yaml` → `info.version` తప్పనిసరిగా `package.json` సంస్కరణకు సమానం

### కోడ్ నాణ్యత

- [ ] `npm run lint` — 0 లోపాలు (హెచ్చరికలు ముందే ఉన్నాయి)
- [ ] `npm run typecheck:core` — శుభ్రంగా
- [ ] `npm run typecheck:noimplicit:core` — క్లీన్ (స్ట్రిక్ట్)
- [ ] ఘనీభవించిన `metrics.cycles` సీలింగ్లో`npm run check:cycles:ratchet` — (బేర్ `check:cycles` ఏదైనా చక్రంలో 1 నుండి నిష్క్రమిస్తుంది, #15281)
- [ ] బడ్జెట్లో`npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — శుభ్రంగా
- [ ] `npm run check:node-runtime` — మద్దతు ఉన్న రన్టైమ్ ఫ్లోర్ మెట్ (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` లో `SUPPORTED_NODE_RANGE` కి; `package.json` `engines` తో సమలేఖనం చేయబడింది)

### పరీక్షిస్తోంది

- [ ] `npm run test:unit` — పాస్
- [ ] `npm run test:vitest` — పాస్ (MCP సర్వర్, autoCombo, కాష్)
- [ ] `npm run test:coverage` — గేట్ 60/60/60/60 సంతృప్తి చెందింది (statements/lines/functions/branches)
- [ ] `npm run test:integration` — పాస్ (మార్పులు DB / హ్యాండ్లర్లను తాకినట్లయితే)
- [ ] `npm run test:combo:matrix` — పాస్ (కాంబో స్ట్రాటజీ మ్యాట్రిక్స్: మొత్తం 22 పబ్లిక్ రూటింగ్ స్ట్రాటజీల ఎంపిక నిర్ణయాలను నిర్ణయాత్మకంగా రుజువు చేస్తుంది; కాంబో రూటింగ్, స్ట్రాటజీ రిజల్యూషన్ లేదా ఫాల్బ్యాక్ లాజిక్ను తాకినప్పుడు అమలు చేయండి)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (గేటెడ్ రియల్-అప్స్ట్రీమ్ స్మోక్; VPS `root@192.168.0.15` నుండి రీడ్-ఓన్లీ DB స్నాప్షాట్ సోర్స్; రియల్ ప్రొవైడర్లను హిట్ చేస్తుంది, ఖర్చుల క్రెడిట్లు; CI లో ఎప్పుడూ నడవదు; గేట్ లేకుండా శుభ్రంగా దాటవేస్తుంది)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS లైవ్ స్మోక్: సాదా నోడ్ ESM ద్వారా లైవ్ `.15` సర్వర్కు వ్యతిరేకంగా 7 HTTP దృశ్యాలు; `ssh root@192.168.0.15` అవసరం; creates/deletes మాత్రమే `__live_test__*` కాంబోలు; నిజమైన ప్రొవైడర్లను తాకుతుంది; CI లో ఎప్పుడూ రన్ అవ్వదు)
- [ ] `npm run test:e2e` — పాస్ (UI మార్పులు)
- [ ] `npm run test:protocols:e2e` — పాస్ (MCP/A2A మార్పులు)
- [ ] `npm run test:ecosystem` — పాస్

### హుక్స్ (హస్కీ ధృవీకరించబడింది)

హస్కీ హుక్స్ `.husky/` లో నివసిస్తాయి మరియు git కార్యకలాపాలలో స్వయంచాలకంగా అమలు అవుతాయి.

- **ముందస్తు కట్టుబడి:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **ముందస్తు పుష్:** ఫాస్ట్ డిటర్మినిస్టిక్ గేట్లు — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (2026-06-13 యాక్టివేట్ చేయబడింది). ఉద్దేశపూర్వకంగా `test:unit` మినహాయిస్తుంది (నెమ్మదిగా; CI `test-unit` జాబ్ ద్వారా కవర్ చేయబడింది).
  - విడుదల శాఖలను నెట్టడానికి ముందు `npm run test:unit` మానవీయంగా అమలు చేయండి.

హుక్ విఫలమైతే: అంతర్లీన సమస్యను పరిష్కరించండి, `--no-verify` తో బైపాస్ చేయవద్దు .

### సంప్రదాయ కమిట్లు

అన్ని విడుదల-బౌండ్ కమిట్లు తప్పనిసరిగా `type(scope): subject` ఆకృతిని అనుసరించాలి.

**చెల్లుబాటు అయ్యే రకాలు:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**చెల్లుబాటు అయ్యే పరిధులు:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `cloud-agent`, `guardrails`, `compression` `translator` `auto-combo`, `resilience`, `providers`, `executors` `skills` `domain`

బ్రేకింగ్ మార్పులు: స్కోప్ తర్వాత `BREAKING CHANGE:` ఫుటర్ లేదా `!` జోడించండి (ఉదా `feat(api)!: drop /v0`).

### డాక్యుమెంటేషన్

- [ ] `npm run check:docs-sync` పాస్లు (ప్రీ-కమిట్ ద్వారా ఆటో-రన్)
- [ ] `npm run check:docs-all` పాస్లు. దీని సలహా `check:deprecated-versions` ఫ్లాగ్ వెర్షన్లను OmniRoute (3.6.x మరియు అంతకు ముందు)కి స్పష్టంగా ఆపాదిస్తుంది మరియు తేదీలను విస్మరిస్తుంది.
- [ ] `npm run check:env-doc-sync` నిష్క్రమణ 0 — కోడ్ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env ఒప్పందం చెక్కుచెదరకుండా ఉంది
- [ ] `npm run check:doc-links` 0 — నుండి నిష్క్రమిస్తుంది పునర్నిర్మాణం తర్వాత విచ్ఛిన్నమైన అంతర్గత మార్క్డౌన్ సూచనలు లేవు
- [ ] storage/runtime డ్రిఫ్ట్ కోసం`docs/architecture/ARCHITECTURE.md` సమీక్షించబడింది
- [ ] `docs/guides/TROUBLESHOOTING.md` env var మరియు కార్యాచరణ డ్రిఫ్ట్ కోసం సమీక్షించబడింది
- [ ] `.env.example` మారినట్లయితే: `docs/reference/ENVIRONMENT.md` నవీకరించబడింది
- [ ] కొత్త ఫీచర్లో UI ఉంటే : `docs/guides/USER_GUIDE.md` దానిని ప్రస్తావిస్తుంది
- [ ] కొత్త ఫీచర్ API కలిగి ఉంటే : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` నవీకరించబడింది
- [ ] కొత్త ఫీచర్ మాడ్యూల్ అయితే: అంకితమైన `docs/<MODULE>.md` ఉంది
- [ ] మార్పును విచ్ఛిన్నం చేస్తే: `docs/guides/TROUBLESHOOTING.md` మైగ్రేషన్ నోట్ ఉంది

### i18n

- [ ] సోర్స్ డాక్స్తో సింక్లో`npm run i18n:check` 0 — అనువాద స్థితి (`.i18n-state.json`) నుండి నిష్క్రమిస్తుంది (కఠినమైన మోడ్లో డ్రిఫ్టెడ్ సోర్స్లు లేవు; చివరి నిమిషంలో డాక్ టచ్-అప్ల కోసం వార్న్-మోడ్ అడ్వైజరీ ఆమోదయోగ్యమైనది, అయితే ట్యాగ్ చేయడానికి ముందు 0 ఉండాలి)
- [ ] `npm run i18n:check-ui-coverage` 0 — ప్రతి UI లొకేల్ నుండి 80% కవరేజ్ ఫ్లోర్లో లేదా అంతకంటే ఎక్కువ నుండి నిష్క్రమిస్తుంది
- [ ] `npm run i18n:sync-ui:dry` మొత్తం 66 లక్ష్య లొకేల్లలో 0 మిస్సింగ్ కీలను నివేదించింది ( `en` మూలం మినహా ప్రతి లొకేల్)
- [ ] మూలాధార ఆంగ్ల డాక్స్ మారినట్లయితే, ట్యాగ్ చేయడానికి ముందు `npm run i18n:run` ( `.env` లో `OMNIROUTE_TRANSLATION_API_KEY` అవసరం)ని అమలు చేయండి
- [ ] అనువాద రచనలు చిన్నవి అయితే ( CHANGELOG లో ట్రాక్) తదుపరి విడుదలకు వాయిదా వేయబడతాయి

### డేటాబేస్ వలసలు

- [ ] `src/lib/db/migrations/` కొత్త ఫైల్లను కలిగి ఉంటే:
  - [ ] ప్రతి మైగ్రేషన్ ఐడెంపోటెంట్ (`CREATE TABLE IF NOT EXISTS`, మొదలైనవి)
  - [ ] లావాదేవీలలో చుట్టబడిన వలసలు
  - [ ] సరిగ్గా నంబర్ చేయబడింది (క్రమంలో ఖాళీలు లేవు)
- [ ] తాజా ఇన్స్టాల్పై పరీక్షించండి: `~/.omniroute/omniroute.db` తొలగించి, `npm run dev` అమలు చేయండి
- [ ] ఇప్పటికే ఉన్న ఇన్స్టాల్పై పరీక్షించండి: బ్యాకప్ DB, రన్ మైగ్రేషన్, స్కీమాను ధృవీకరించండి
- [ ] మైగ్రేషన్ పట్టికలను తిరిగి వ్రాస్తేWAL ఫైల్లు (`-wal`, `-shm`) సరిగ్గా నిర్వహించబడతాయి

### ప్రొవైడర్ కేటలాగ్ (Zod-ధృవీకరించబడింది)

- [ ] `src/shared/constants/providers.ts` Zod స్కీమా లోడ్ సమయంలో చెల్లుతుంది
  - [ ] అందరు ప్రొవైడర్లు అవసరమైన ఫీల్డ్లను కలిగి ఉన్నారు (`id`, `label`, `kind`, మొదలైనవి)
  - [ ] కొత్త ఉచిత ప్రొవైడర్ల కోసం`freeNote` అందించబడింది
  - [ ] OAuth ప్రొవైడర్లు `src/lib/oauth/constants/oauth.ts` లో `oauthConfig` నమోదు చేసుకున్నారు
- [ ] కొత్త ప్రొవైడర్ జోడించబడితే: `open-sse/executors/` లో సంబంధిత ఎగ్జిక్యూటర్
- [ ] నాన్-OpenAI ఫార్మాట్ అయితే: `open-sse/translator/` లో అనువాదకుడు
- [ ] `open-sse/config/providerRegistry.ts` లో నమోదు చేయబడిన నమూనాలు
- [ ] `tests/unit/` కవర్ ప్రొవైడర్ వర్గీకరణ మరియు రూటింగ్లో యూనిట్ పరీక్షలు

### డెస్క్టాప్ (Electron)

`electron/` మారినట్లయితే:

- [ ] `npm run electron:smoke:packaged` పాస్లు
- [ ] బిల్డ్లు కనీసం `:win`, `:mac`, `:linux` లలో ఒకదాని కోసం పరీక్షించబడ్డాయి
- [ ] కోడ్ సంతకం ధృవపత్రాల గడువు ముగియలేదు (సంతకం చేస్తే)
- [ ] `electron/package.json` వెర్షన్ రూట్ `package.json` తో సరిపోతుంది
- [ ] `stable` కి విడుదల చేస్తే ఆటో-అప్డేట్ ఛానెల్ పాయింటర్ నవీకరించబడుతుంది

### లేఅవుట్ని నిర్మించండి

రిపోజిటరీ మూడు విభిన్న అవుట్పుట్ డైరెక్టరీలను ఉపయోగిస్తుంది — వాటిని ఎప్పుడూ కలపదు:

| డైరెక్టరీ | ప్రయోజనం                                                                  | ట్రాక్ చేసారా?         |
| --------- | ------------------------------------------------------------------------- | ---------------------- |
| `src/`    | అప్లికేషన్ మూలం (TypeScript / TSX)                                        | అవును                  |
| `.build/` | మధ్యవర్తుల — `next build` అవుట్పుట్ (`distDir`) బిల్డ్ చేయండి             | లేదు (విస్మరించబడినవి) |
| `dist/`   | రవాణా చేయదగిన npm బండిల్ — `assembleStandalone` ద్వారా అసెంబుల్ చేయబడింది | లేదు (విస్మరించబడినవి) |

> **ఆపరేటర్ గమనిక:** రిమోట్ VPS ఇమేజ్ డైరెక్టరీ `/usr/lib/node_modules/omniroute/app/` మిగిలిపోయింది. మాత్రమే** ఇన్-రెపో** బిల్డ్ అవుట్పుట్ తరలించబడింది (`app/` → `dist/`). రిమోట్ `app/` dir — లోకి `dist/` విషయాలను rsync చేసే నైపుణ్యాలు VPS పాత్ మార్పులు అవసరం లేదు.

**సింగిల్-బిల్డ్ ఫ్లో:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

ఒక కమాండ్లో + సెంటినెల్ను క్లీన్ రీబిల్డ్ చేసే — యూజ్ `npm run build:release` కోసం ప్రత్యేక `npm run build:cli` తర్వాత NOT రన్ `npm run build` చేయండి.

### ఆర్టిఫాక్ట్ ధ్రువీకరణ

- [ ] `npm run build:release` విజయవంతమైంది మరియు `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` క్లీన్ — నో `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, లేదా ఇతర స్థానిక అవశేషాలు
- [ ] బిల్డ్ తర్వాత `dist/server.js` ఉంది
- [ ] ఐచ్ఛిక స్థానిక ప్యాకేజ్డ్-రన్టైమ్ పొగ: `npm run dev:candidate -- validate` తర్వాత `npm run dev:candidate -- build` ప్యాక్ చేయబడిన టార్బాల్ను వివిక్త `DATA_DIR` పై బూట్ చేస్తుంది మరియు `/api/health` + `/v1/models` తనిఖీ చేస్తుంది ( [కంట్రిబ్యూషన్ గోల్డెన్ పాత్](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) చూడండి)

### ట్యాగింగ్ & విడుదల

- [ ] `/generate-release-cc` (Claude కోడ్ నైపుణ్యం)ని అమలు చేయండి:
  - `vX.Y.Z` ట్యాగ్ని సృష్టిస్తుంది
  - ట్యాగ్ మరియు శాఖను నెట్టివేస్తుంది
  - చేంజ్లాగ్ బాడీతో GitHub విడుదలను తెరుస్తుంది
  - Electron ఇన్స్టాలర్లను జత చేస్తుంది (నిర్మించినట్లయితే)
- [ ] లేదా మానవీయంగా:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### మోహరించు

లైట్ rsync ఫ్లో — no `npm pack`, no `npm i -g` ని ఉపయోగించడం నైపుణ్యాలను అమలు చేయండి:

- [ ] లక్ష్యానికి సరిపోయే విస్తరణ నైపుణ్యాన్ని ఉపయోగించండి:
  - `/deploy-vps-local-cc` — స్థానిక VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — అకామై VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — రెండూ
- [ ] అమలు చేయడానికి ముందు, `dist/BUILD_SHA` == `git rev-parse --short HEAD` నిర్ధారించండి
- [ ] బిల్డ్ తప్పనిసరిగా `node_modules` ఉన్న చోట అమలు చేయాలి (ప్రధాన చెక్అవుట్ లేదా `npm ci`'d వర్క్ట్రీ — NOT ఒక సిమ్లింక్డ్ వర్క్ట్రీ)
- [ ] పొగ పరీక్ష అమలు చేయబడిన ఉదాహరణ:
  - `/dashboard/health` → చెక్ వెర్షన్ స్ట్రింగ్ మ్యాచ్ల విడుదలను తెరవండి
  - తెలిసిన ప్రొవైడర్కు వ్యతిరేకంగా `/v1/chat/completions` అభ్యర్థనను అమలు చేయండి
  - `/api/monitoring/health` రిటర్న్స్ `CLOSED` సర్క్యూట్ బ్రేకర్లను ధృవీకరించండి
  - MCP రవాణా ప్రతిస్పందనను నిర్ధారించండి (`/mcp` HTTP, `/mcp-sse` SSE)

### పోస్ట్-రిలీజ్

- [ ] `/capture-release-evidences-cc` (Claude కోడ్ నైపుణ్యం)ని అమలు చేయండి
  - కొత్త ఫీచర్ల WebP screenshots/recordings ని క్యాప్చర్ చేస్తుంది
  - విడుదల గమనికలు / బ్లాగ్ పోస్ట్కు జోడించబడింది
- [ ] విడుదల ప్రకటనతో GitHub చర్చలు / Discord ని నవీకరించండి
- [ ] తదుపరి సంస్కరణ కోసం మైలురాయిని తెరవండి
- [ ] క్లిష్టమైనది అయితే: ఇన్-యాప్ బ్యానర్ కోసం పిన్ చర్చ లేదా `news.json` లో పోస్ట్ చేయండి

### రాడార్ పబ్లిక్-లాంచ్ గేట్

రాడార్ ప్రకటన ఉద్దేశపూర్వకంగా `active: false` తో కట్టుబడి ఉంది. దిగువన ఉన్న ప్రతి అంశం రుజువు చేయబడిన తర్వాత యాక్టివేషన్ అనేది ప్రత్యేక మార్పు:

- [ ] అన్ని పేర్చబడిన రాడార్ PRs విలీనం చేయబడ్డాయి మరియు విడుదల-చిట్కా CI ఆకుపచ్చగా ఉంటుంది
- [ ] డిఫాల్ట్గా రాడార్ స్క్రీన్లు కనిపిస్తాయని మరియు ఫీడ్ సమకాలీకరణ ప్రారంభించే వరకు నిష్క్రియంగా ఉంటుందని నిర్ధారించండి మరియు నిర్ధారించండి
- [ ] పేరున్న రాడార్ హోస్ట్లో `GET /planos`, `/termos`, `/privacidade` మరియు `/reembolso` స్మోక్ చేయండి
- [ ] ప్రైవేట్ సేవలో రికార్డ్ ఆపరేటర్ identity/contact/address మరియు యజమాని-ఆమోదించిన చట్టపరమైన సమీక్ష
- [ ] పరీక్ష మోడ్లో మాత్రమే గీత చెక్అవుట్ మరియు సంతకం చేసిన వెబ్హుక్ని వ్యాయామం చేయండి
- [ ] ఆమోదించబడిన sender/domain తో ఒక ఎన్క్రిప్టెడ్ లావాదేవీ-ఇమెయిల్ డెలివరీని వ్యాయామం చేయండి
- [ ] బ్యాకప్ పునరుద్ధరణ మరియు ఒక పర్యవేక్షించబడిన, బడ్జెట్-క్యాప్డ్ పరిశోధనను నిరూపించండి
- [ ] విరాళం సాక్ష్యాలను అంగీకరించే ముందు BRL/PIX సమీక్ష విధానాన్ని ఆమోదించండి
- [ ] మునుపటి గేట్ల తర్వాత మాత్రమే పబ్లిక్ చెక్అవుట్ను ప్రారంభించండి, ఆపై కొత్త `news.json` ID సక్రియం చేయండి
- [ ] హోమ్ బ్యానర్ స్థానికీకరించిన కాపీని ఉపయోగిస్తుందని ధృవీకరించండి మరియు పాత ID తీసివేయబడిన తర్వాత కొత్త ID మళ్లీ కనిపిస్తుంది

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
