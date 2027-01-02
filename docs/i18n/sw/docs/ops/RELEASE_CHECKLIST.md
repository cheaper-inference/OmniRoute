# Release Checklist (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Mtiririko wa toleo uliorahisishwa ambao huongeza ujuzi wa Msimbo Claude kwa otomatiki.
>
> **Weka queue/branch ya kijani kati ya matoleo:** tazama [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` family + `npm run check:release-green` + `/babysit` + usiku). Kuendesha hii mara kwa mara — na haswa** kabla** orodha hii — hufanya toleo PR kuanza kijani.

## Kwa ufupi

```bash
# 1. Ongeza toleo + zalisha CHANGELOG (ujuzi)
/version-bump-cc patch    # au minor/major

# 2. Tekeleza lango la ubora kwenye mashine yako
npm run check              # lint + majaribio
npm run test:coverage      # lango kamili la ufunikaji (60/60/60/60)

# 3. Jenga na ufanye jaribio la msingi
npm run build
npm run test:e2e           # si lazima lakini inapendekezwa

# 4. Zalisha toleo (ujuzi)
/generate-release-cc

# 5. Peleka kwenye mazingira ya uzalishaji (ujuzi)
/deploy-vps-both-cc        # au akamai-cc / local-cc

# 6. Nasa ushahidi wa toleo (ujuzi)
/capture-release-evidences-cc
```

## npm Uchapishaji Unaoaminika (chaguo-msingi tangu v3.8.51) — umewekwa kwa ombi, moja kwa moja kama njia mbadala

`npm-publish.yml` inachapisha kupitia** npm Uchapishaji Unaoaminika (OIDC)** kwa chaguo-msingi: kazi ya `stage-npm` (iliyopangishwa na github) hubadilisha ishara ya kitambulisho cha GitHub kwa kitambulisho cha npm cha muda mfupi kwa ajili hiyo — no tokeni ya npm ya muda mrefu katika hifadhi ya siri, hakuna haraka ya 2FA, asili iliyoambatishwa. Hiyo ni vikwazo vya bypass npm sasa kwamba tokeni zinazoruka 2FA zinarejeshwa; inarejesha mtiririko wa kiotomatiki kabisa ambao mradi ulikuwa nao hadi v3.8.48 huku ukiweka dhamana ya WS1.3 (ishara iliyovuja haiwezi kuchapisha peke yake — hakuna tokeni).

**Usanidi wa mara moja (mmiliki):** npmjs.com → kifurushi `omniroute` → Mipangilio → _Mchapishaji Anayeaminika_ → GitHub: mmiliki `diegosouzapw`, repo `OmniRoute`, mtiririko wa kazi `npm-publish.yml` (mazingira: hakuna). Hadi hiyo ipo, hatua ya kiotomatiki itashindwa na `ENEEDAUTH`: tuma tena na `publish_mode=staged` (chini) au `direct`.

**Inahitajika kabla ya kila lebo:** tuma `npm-publish.yml` na `dry_run=true` kwenye ahadi ya mwisho. Huunda, kupakia, buti na kusakinisha tarball jinsi uchapishaji unavyofanya, bila uchapishaji; muhtasari wa kukimbia unarekodi SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Kijani** ina maana `publish` na kila mguu wa `validate-npm-install` ulifanikiwa na kazi za uchapishaji zilirukwa.
- **Nyekundu** inamaanisha hakuna lebo: rekebisha tawi la kutolewa na ufanyie mazoezi kichwa kipya.
- Fanya mazoezi tena wakati faili iliyosafirishwa ilibadilika tangu mazoezi, au ikiwa imepita zaidi ya saa 24: `npm install` hutatua masafa ya utegemezi siku ambayo inatekelezwa.
- Lebo inaendelea kwa ahadi ya `main`. Endesha `git fetch origin main`. Ikiwa `git diff --name-only <rehearsed commit> origin/main` itaorodhesha faili inayosafirishwa, fanya mazoezi `main` pia (`--ref main`).

### Uchapishaji kwa hatua (kwa ombi — `publish_mode=staged`)

Mtiririko wa kazi wa npm-publish hauchapishi tena moja kwa moja: hupakia tarball (`check:pack-boot`) na kisha kukimbia `npm stage publish` — byte haswa zimeegeshwa kwenye sajili,** haiwezi kusakinishwa** mpaka mmiliki aidhinishe. Lango la 2FA la kibinadamu lilihamia AFTER uthibitisho, sio kabla yake.

**Mtiririko wa mmiliki baada ya mtiririko wa kazi kuwa kijani:**

1. `npm stage list omniroute` — pata kitambulisho cha hatua (pia kimechapishwa katika muhtasari wa mtiririko wa kazi).
2. Thibitisha baiti zilizowekwa kwa hatua (inapendekezwa): `npm stage download <id>`, kisha usakinishe tarball iliyopakuliwa kwenye kiambishi awali cha temp na uiwashe (`npm run check:pack-boot` hubadilisha kifurushi kiotomatiki → install → boot verdict in CI).
3. `npm stage approve <id>` — 2FA haraka IS kuchapisha. `npm stage reject <id>` inatupa.
4. Wavu baada ya kuchapisha: kithibitishaji baada ya uchapishaji (WS1.4 ya mpango wa v3.8.49) husakinisha toleo lililochapishwa kutoka kwa sajili ya umma katika chombo safi na kuliwasha.

**Urejesho wa dharura:** `workflow_dispatch` pamoja na `publish_mode=direct` hurejesha urithi `npm publish` mara moja (tumia tu ikiwa uandaaji unafanya vibaya; rekodi kwa nini).

**Ugumu wa mara moja (mmiliki, npmjs.com):** sanidi Mchapishaji Anayeaminika kwa `omniroute` katika hali ya hatua tu ili ishara iliyovuja ya muda mrefu haiwezi `npm publish` moja kwa moja kutoka popote — CI inaweza tu kupiga hatua; matoleo ya 2FA pekee ya mmiliki.

**Kitabu cha kucheza cha vizalia vilivyovunjwa (hakijabadilika):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` kama reflex chaguo-msingi (dakika, inayoweza kutenduliwa); `npm unpublish` tu ndani ya dirisha 72h/no-dependents na kamwe kama hoja ya kwanza. Docker: usiwahi kuandika upya lebo ya toleo — urudishaji nyuma unaelekeza `latest` kwenye muhtasari mzuri wa mwisho.

**Docker Hub `latest` (inahitajika kwa kila uchapishaji SemVer thabiti):** mtiririko wa kazi `docker-publish` lazima uweke alama** zote mbili** `X.Y.Z` na, `should-promote-latest.sh` inapokubali hii ndiyo SemVer imara zaidi, `:latest` pamoja na** digest sawa** . Baada ya kazi: Hub `latest` digest ni sawa na SemVer digest na `last_updated` kusogezwa. Usiache `:latest` kwenye muundo wa zamani wakati maelezo ya kutolewa yanazungumza juu ya marekebisho ambayo yanapatikana tu kwenye git. Tunga vianzio vya haraka tumia `:latest`; GitOps inapaswa kuendelea kubana `X.Y.Z`. Tazama [njia za kutolewa za Docker](../guides/DOCKER_GUIDE.md#release-channels) na #10317.

**Docker Hub hazina ya shirika (`cheaperinference/omniroute`):** Docker Hub haiwezi kuhamisha hazina kati ya nafasi za majina, kwa hivyo `diegosouzapw/omniroute` huhifadhi historia yake ya kuvuta na kila toleo, na kazi ya `mirror-org-dockerhub` ya nakala za `docker-publish` kila toleo lililotolewa (na `:latest` linapokuzwa) kutoka `ghcr.io/cheaper-inference/omniroute` hadi hazina ya shirika. Inahitaji siri za `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; bila wao kazi inabaki kuwa ya kijani na onyo la "Docker Hub org mirror" na sajili zingine huchapisha kawaida. Ili kuchapisha toleo lililotolewa hapo baadaye, endesha** Vitendo → Vioo Docker picha kwa Docker Hub org → Endesha mtiririko wa kazi** na `version=X.Y.Z` (na `promote_latest` kwa toleo thabiti zaidi): inakili picha zilizopo, hakuna uundaji upya. Muhtasari wa Docker Hub ya hazina hiyo umewekwa kwa mkono: API ambazo huihariri hukataa Ishara za Ufikiaji wa Shirika. Bandika yaliyomo katika `deploy/dockerhub/README.md`, faili sawa na uchapishaji wa kazi hutuma kwa `diegosouzapw/omniroute`.

Mtiririko sawa wa kazi pia hunakili kila toleo kwenye kifurushi cha zamani cha GHCR `ghcr.io/diegosouzapw/omniroute` hadi 2027-06-30, kwa hivyo usakinishaji ambao bado umebandikwa uendelee kusasishwa; faharisi yake hubeba maelezo ya "kuhamishwa hadi `ghcr.io/cheaper-inference/omniroute`". Inahitaji siri `GHCR_LEGACY_TOKEN` (ishara ya kawaida ya ufikiaji wa kibinafsi ya `diegosouzapw` na `write:packages`); bila hiyo kazi hiyo inaruka na onyo la "Legacy GHCR rukaruka" onyo.

### Picha ya mgombea wa toleo lililogandishwa

`docker-publish` skips inasukuma kwa tawi la kutolewa mara inapoacha kuwa tawi chaguo-msingi. Kabla ya kuweka lebo, endesha kwa mikono** picha ya mgombea wa Docker** na `ref` iliyowekwa kwa tawi la kutolewa lililogandishwa au ahadi kamili SHA. Mtiririko wa kazi huunda picha, kuingia kwa majaribio ya moshi na funguo za siri, na kwa chaguo-msingi huweka picha kama vizalia vya programu ya siku 3 bila kuichapisha.

### DigitalOcean picha ya Soko

Mara tu mtiririko wa kazi unapofikia tawi chaguo-msingi, [utiririshaji wa picha wa DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) unaweza kufuata mafanikio** Chapisha kwa Docker Hub** kimbia kwa lebo thabiti. Tofauti ya hazina `DO_MARKETPLACE_AUTO` hubadilika kuwa utumaji mwenyewe wakati tu haijawekwa au `off`. Tumia `build` kwa muhtasari na jaribio la moshi HTTPS au `submit` pia kutuma picha iliyojaribiwa kwa ukaguzi. Kiotomatiki huendesha matoleo ya kuruka na muhtasari uliopo.

Tuma mwenyewe na toleo la toleo ili kuunda upya. `submit=false` chaguo-msingi hujenga na kupima moshi; `submit=true` pia inawasilisha. Vichochezi vyote viwili vinahitaji muhtasari unaolingana wa lebo ya kutolewa na `cheaperinference/omniroute:latest`. Tazama [kifurushi cha picha](../../deploy/digitalocean/README.md) kwa vitambulisho na uthibitishaji wa uorodheshaji.

## Njia ya Haraka ya Hotfix (lebo `hotfix`)

PR yenye lebo `hotfix` huruka matriki nzito ya CI (E2E yenye shard 9, ratchet ya coverage,
quality-gate, quality-extended) na kubakiza milango ya haraka yenye ishara thabiti: build,
shard za unit, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
na jaribio la kuwasha tarball (`check:pack-boot`). Lengo: kufaulu ndani ya ≤15min badala ya ~33min.

**Sera ya kuingia — masharti yote manne yanahitajika (imeundwa kwa kufuata njia za dharura za Chromium/VS Code/Node):**

1. **Ukali**: uzalishaji umeharibika — artifact iliyochapishwa huanguka wakati wa kuwaka /
   marekebisho ya usalama / kila mtumiaji wa toleo ameathirika. "Muhimu" si sawa na "imeharibika".
2. **Mamlaka**: ni mmiliki wa hazina pekee anayeweka lebo `hotfix`. Lebo NDIYO
   idhini — usijipe ruhusa mwenyewe kamwe kwenye PR ya kampeni.
3. **Ushahidi**: maelezo ya PR yana kiungo cha utekelezaji mzito wa awali uliofaulu kikamilifu (suite ambayo
   kazi zilizorukwa zingethibitisha upya) pamoja na jaribio la marekebisho lenyewe lililofeli kisha likafaulu.
4. **Upeo**: cherry-pick pekee — marekebisho ya kiwango cha chini kabisa, bila refactor, wala mabadiliko ya ziada.

Sehemu ya coverage/ratchet iliyorukwa inathibitishwa upya na utekelezaji kamili unaofuata kwenye
tawi la toleo (release-green endelevu) — njia hii huruka KUSUBIRI, kamwe si uthibitishaji.
Diff za majaribio pekee (faili zote chini ya `tests/`, hakuna chini ya `tests/e2e/`) huruka matriki ya E2E
kiotomatiki, bila lebo yoyote.

## Orodha ya Hakiki ya Kina

### Kutolewa mapema

- [ ] PRs zote zinazolengwa kwa toleo hili zimeunganishwa kuwa `release/vX.Y.0`
- [ ] Vipengee vyote Linear/issue vilivyofunguliwa kwa toleo hili vimefungwa au kusukumwa hadi hatua inayofuata
- [ ] CI kijani kwenye tawi la `release/vX.Y.0`
- [ ] Hakuna alama `TODO(release)` katika msimbo: `grep -r "TODO(release)" src/ open-sse/`
- [ ] picha ya msingi ya Docker `runtime-os` imesasishwa (kwa sasa `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Toleo & Changelog

- [ ] Kukimbia `/version-bump-cc <patch|minor|major>` (ujuzi wa Claude Code )
  - Matuta `package.json`, `electron/package.json`
  - Huzalisha tena `CHANGELOG.md` kutoka kwa ahadi za git tangu lebo ya mwisho
  - Inasasisha beji README.md
- [ ] Kagua CHANGELOG.md wewe mwenyewe na safisha jumbe za ahadi ikiwa inahitajika
- [ ] Hakikisha sehemu ya hivi punde ya semver katika `CHANGELOG.md` inalingana na toleo la `package.json`
- [ ] Weka `## [Unreleased]` kama sehemu ya kwanza ya mabadiliko kwa kazi inayokuja
- [ ] Sasisha `docs/openapi.yaml` → `info.version` lazima iwe sawa na toleo la `package.json`

### Ubora wa Kanuni

- [ ] `npm run lint` — makosa 0 (maonyo yapo awali)
- [ ] `npm run typecheck:core` — safi
- [ ] `npm run typecheck:noimplicit:core` — safi (madhubuti)
- [ ] `npm run check:cycles:ratchet` — ndani ya dari `metrics.cycles` iliyoganda ( `check:cycles` tupu inatoka 1 kwa mzunguko wowote, #15281)
- [ ] `npm run check:any-budget:t11` — ndani ya bajeti
- [ ] `npm run check:route-validation:t06` — safi
- [ ] `npm run check:node-runtime` — inayotumika wakati wa kukimbia ilikutana (`>=22.22.2 <23`, `>=24.0.0 <27`, kwa `SUPPORTED_NODE_RANGE` katika `src/shared/utils/nodeRuntimeSupport.ts`; iliyokaa na `package.json` `engines`)

### Kupima

- [ ] `npm run test:unit` — kupita
- [ ] `npm run test:vitest` — kupita ( seva ya MCP, autoCombo, kache)
- [ ] `npm run test:coverage` — lango 60/60/60/60 limeridhika (statements/lines/functions/branches)
- [ ] `npm run test:integration` — kupita (ikiwa mabadiliko gusa DB / vidhibiti)
- [ ] `npm run test:combo:matrix` — pass (matriki ya mkakati wa mchanganyiko: inathibitisha maamuzi yote 22 ya mikakati ya uelekezaji wa umma kwa kubainisha; endesha unapogusa uelekezaji wa mseto, utatuzi wa mkakati, au mantiki mbadala)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (moshi halisi wa juu wa mkondo; vyanzo vya muhtasari wa DB wa kusoma pekee kutoka VPS `root@192.168.0.15`; hugusa watoa huduma halisi, hugharimu mikopo; kamwe haifanyi kazi katika CI; kuruka kwa usafi bila lango)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS moshi wa moja kwa moja: matukio ya HTTP 7 dhidi ya seva `.15` ya moja kwa moja kupitia Node ESM; inahitaji `ssh root@192.168.0.15`; creates/deletes michanganyiko `__live_test__*` pekee; hugonga watoa huduma halisi; haitumiki kamwe katika CI)
- [ ] kupita `npm run test:e2e` — ( mabadiliko UI )
- [ ] kupita `npm run test:protocols:e2e` — ( mabadiliko MCP/A2A )
- [ ] `npm run test:ecosystem` — kupita

### Hooks (Husky imethibitishwa)

ndoano za Husky huishi katika `.husky/` na huendesha kiotomatiki kwenye shughuli za git.

- **jitolea mapema:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **sukuma kabla:** milango ya haraka ya kuamua — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (iliyoamilishwa 2026-06-13). Kwa makusudi haijumuishi `test:unit` (polepole; iliyofunikwa na kazi ya CI `test-unit` ).
  - Endesha `npm run test:unit` mwenyewe kabla ya kusukuma matawi ya kutolewa.

Ikiwa ndoano itashindwa: rekebisha suala la msingi, usipite `--no-verify`.

### Maadili ya Kawaida

Ahadi zote zinazofungamana na toleo lazima zifuate umbizo `type(scope): subject`.

**Aina halali:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Upeo halali:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Mabadiliko yanayovunja: ongeza `BREAKING CHANGE:` footer au `!` baada ya upeo (km `feat(api)!: drop /v0`).

### Nyaraka

- [ ] `npm run check:docs-sync` hupita (inaendeshwa otomatiki na ahadi ya awali)
- [ ] `npm run check:docs-all` hupita. Matoleo yake ya ushauri `check:deprecated-versions` hualamisha yanayohusishwa kwa uwazi na OmniRoute (3.6.x na awali) na hupuuza tarehe.
- [ ] `npm run check:env-doc-sync` inatoka 0 msimbo wa — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env mkataba haujakamilika
- [ ] `npm run check:doc-links` inatoka 0 — hakuna marejeleo ya alama ya ndani yaliyovunjika baada ya kufanyiwa marekebisho
- [ ] `docs/architecture/ARCHITECTURE.md` ilipitiwa upya kwa storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` ilipitiwa upya kwa env var na uendeshaji wa uendeshaji
- [ ] Ikiwa `.env.example` ilibadilika: `docs/reference/ENVIRONMENT.md` imesasishwa
- [ ] Ikiwa kipengele kipya kina UI: `docs/guides/USER_GUIDE.md` inakitaja
- [ ] Ikiwa kipengele kipya kina API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` imesasishwa
- [ ] Ikiwa kipengele kipya ni moduli: `docs/<MODULE>.md` maalum ipo
- [ ] Ikiwa mabadiliko yanavunja: `docs/guides/TROUBLESHOOTING.md` ina noti ya uhamiaji

### i18n

- [ ] `npm run i18n:check` inatoka katika hali 0 ya tafsiri ya — (`.i18n-state.json`) kwa kusawazisha na hati chanzo (hakuna vyanzo vilivyopeperushwa katika hali kali; ushauri wa hali ya onyo unakubalika kwa miguso ya hati ya dakika ya mwisho, lakini inapaswa kuwa 0 kabla ya kuweka lebo)
- [ ] `npm run i18n:check-ui-coverage` inatoka 0 — kila eneo la UI au juu ya sakafu ya 80%
- [ ] `npm run i18n:sync-ui:dry` inaripoti 0 funguo ambazo hazipo katika lugha zote 66 zinazolengwa (kila lugha isipokuwa chanzo cha `en` )
- [ ] Ikiwa hati asili za Kiingereza zilibadilika, endesha `npm run i18n:run` (inahitaji `OMNIROUTE_TRANSLATION_API_KEY` katika `.env`) kabla ya kuweka tagi.
- [ ] Michango ya tafsiri inaweza kuahirishwa hadi toleo lijalo ikiwa ni ndogo (wimbo katika CHANGELOG)

### Uhamiaji wa Hifadhidata

- [ ] Ikiwa `src/lib/db/migrations/` ina faili mpya:
  - [ ] Kila uhamaji hauna uwezo (`CREATE TABLE IF NOT EXISTS`, nk.)
  - [ ] Uhamiaji umefungwa katika shughuli
  - [ ] Imehesabiwa kwa usahihi (hakuna mapengo katika mlolongo)
- [ ] Jaribu kusakinisha upya: futa `~/.omniroute/omniroute.db` na uendeshe `npm run dev`
- [ ] Jaribu kwenye usakinishaji uliopo: chelezo DB, endesha uhamiaji, thibitisha schema
- [ ] WAL faili (`-wal`, `-shm`) zinashughulikiwa kwa usahihi ikiwa uhamiaji huandika upya jedwali

### Katalogi ya Mtoa Huduma (Imeidhinishwa na Zod)

- [ ] `src/shared/constants/providers.ts` Zod schema halali wakati wa kupakia
  - [ ] Watoa huduma wote wana sehemu zinazohitajika (`id`, `label`, `kind`, n.k.)
  - [ ] `freeNote` imetolewa kwa watoa huduma wapya bila malipo
  - [ ] watoa huduma OAuth wamesajiliwa `oauthConfig` katika `src/lib/oauth/constants/oauth.ts`
- [ ] Mtoa huduma mpya akiongezwa: mtekelezaji sambamba katika `open-sse/executors/`
- [ ] Ikiwa umbizo lisilo la OpenAI: mtafsiri katika `open-sse/translator/`
- [ ] Wanamitindo waliosajiliwa katika `open-sse/config/providerRegistry.ts`
- [ ] Majaribio ya kitengo katika uainishaji na uelekezaji wa mtoaji wa `tests/unit/`

### Eneo-kazi (Electron)

Ikiwa `electron/` ilibadilika:

- [ ] `npm run electron:smoke:packaged` hupita
- [ ] Majengo yaliyojaribiwa kwa angalau moja ya `:win`, `:mac`, `:linux`
- [ ] Hati za kusaini msimbo hazijaisha muda wake (ikiwa unasaini)
- [ ] toleo `electron/package.json` linalingana na mzizi `package.json`
- [ ] Sasisha kielekezi kiotomatiki cha kituo ikiwa kinatolewa kwa `stable`

### Muundo wa Kujenga

Hifadhi hutumia saraka tatu tofauti za pato — kamwe hazichanganyiki:

| Orodha    | Kusudi                                                                             | Je, umefuatiliwa?  |
| --------- | ---------------------------------------------------------------------------------- | ------------------ |
| `src/`    | Chanzo cha maombi (TypeScript / TSX)                                               | Ndiyo              |
| `.build/` | Jenga pato la kati — `next build` (`distDir`)                                      | Hapana (imepuuzwa) |
| `dist/`   | Kifungu cha npm — kinachoweza kusafirishwa kilichokusanywa na `assembleStandalone` | Hapana (imepuuzwa) |

> **Ujumbe wa Opereta:** saraka ya picha VPS ya mbali inabaki `/usr/lib/node_modules/omniroute/app/`. Ya pekee** katika-repo** kujenga pato kuhamishwa (`app/` → `dist/`). Ujuzi wa kupeleka rsync `dist/` yaliyomo kwenye `app/` dir — hakuna mabadiliko ya njia VPS yanahitajika.

**Mtiririko wa muundo mmoja:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Fanya NOT endesha `npm run build` ikifuatiwa na `npm run build:cli` tofauti ya kupeleka — tumia `npm run build:release` ambayo hufanya mlinzi safi + katika amri moja.

### Uthibitishaji wa Vizalia

- [ ] `npm run build:release` inafaulu na `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` safi — hakuna `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, au mabaki mengine ya ndani
- [ ] `dist/server.js` ipo baada ya kujenga
- [ ] Moshi wa hiari wa wakati wa uendeshaji uliowekwa kwenye vifurushi: `npm run dev:candidate -- validate` baada ya `npm run dev:candidate -- build` huwasha tarball iliyopakiwa kwenye `DATA_DIR` iliyotengwa na kuangalia `/api/health` + `/v1/models` (angalia [Njia ya Dhahabu ya Mchango](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Kuweka tagi na Kutolewa

- [ ] Kabla ya kuunganisha PR ya kutolewa: kila mguu wa** uthibitishaji wa usakinishaji wa Docker** alifanikiwa kichwani. Kufunga PR hughairi uendeshaji ambao bado umepanga kwenye foleni au unaoendelea
- [ ] Kabla ya lebo: mazoezi `npm-publish.yml` (`dry_run=true`) ni ya kijani kwa ahadi ya kuweka tagi ( [maelezo](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Kwenye kichwa cha PR, kazi za `Lint`, `Build` na `Unit Tests` zilikamilika kama `success`. `Gate / CI` pia hupita ziliporukwa
- [ ] Baada ya kuunganisha, endesha `git fetch origin main` na ulinganishe faili: `git diff --name-only <release PR head> origin/main`. Hakuna matokeo inamaanisha kuwa `main` ina faili sawa na PR. Kabla ya lebo, subiri kila kazi ya `main` run, kwa sababu zingine hukimbia hapo tu, kama vile `Ecosystem E2E` na `Electron Package Smoke`. Isipokuwa ni `Unit Tests`, ambayo tayari imepitishwa kwenye PR, na kazi zinazohitaji: `Coverage`, `SonarQube`, `Gate / CI` na `CI Dashboard`. Soma hizo wakati kukimbia kumalizika. Kazi nyekundu inasimamisha lebo hadi mtu aisome. Pato lolote linamaanisha kungojea kipindi kizima. Vyovyote vile, mazoezi ya npm na usakinishaji wa Docker hapo juu zinahitajika
- [ ] Endesha `/generate-release-cc` ( ustadi wa Claude Code ):
  - Hutengeneza tagi `vX.Y.Z`
  - Inasukuma tagi na tawi
  - Hufungua Toleo GitHub kwa kubadilisha logi
  - Huambatisha visakinishi vya Electron (ikiwa vimejengwa)

Takwimu za kutolewa hutoka kwa tag `CHANGELOG.md`, kwa hivyo angalia jumla yake kabla ya kuweka lebo. Bodi iliyoandaliwa kabla ya upatanisho wa mwisho inaweza kuwa na hesabu zingine. Toa faili zote mbili pamoja** baada ya kuweka tagi** , na usimamishe ikiwa utoaji utashindwa. Leja kamili inaweza kuzidi kikomo cha jumla cha herufi 125,000 cha GitHub, kwa hivyo huenda kwenye kiambatisho na mwili huweka rasimu iliyoratibiwa kwa takwimu zilizotambulishwa.

- [ ] Au kwa mikono:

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

Hoja ya tatu ni rasimu ya Markdown iliyoratibiwa: sasisha madokezo, mambo muhimu na mikopo. Bila hivyo, mwili una takwimu zilizotambulishwa tu na kielekezi kwa kiambatisho.

Tumia saraka mpya ya pato. Rasimu lazima ijumuishe sehemu ya `Release by the numbers` yenye safu mlalo zote mbili za wachangiaji. Ikiwa lebo yake `Entries by type` iliyo karibu iko, lazima ifuatwe na meza yake. Kionyeshi hubadilisha majedwali yaliyotolewa na toleo lililotambulishwa na kuweka vivutio vilivyo karibu; haisomi kamwe orodha ya mabadiliko ya mti-kazi au kurudisha jumla ya wachangiaji. Kagua mwili na kipengee kilichoonyeshwa kabla ya kuchapisha au kusasisha Toleo la GitHub. Usichapishe rasimu ya awali.

### Weka

Ujuzi wa kupeleka tumia mtiririko mwepesi wa rsync — no `npm pack`, hakuna `npm i -g`:

- [ ] Tumia ujuzi wa kutumia unaolingana na lengo:
  - `/deploy-vps-local-cc` — VPS ya ndani (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — zote mbili
- [ ] Kabla ya kupeleka, thibitisha `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Muundo lazima uendeshwe ambapo `node_modules` ni halisi (malipo kuu au `npm ci`'d worktree — NOT mti wa kazi uliolinganishwa)
- [ ] Mfano wa majaribio ya moshi:
  - Fungua mfuatano `/dashboard/health` → wa toleo la kuangalia unalingana na kutolewa
  - Tekeleza ombi la `/v1/chat/completions` dhidi ya mtoa huduma anayejulikana
  - Thibitisha `/api/monitoring/health` inarudisha vivunja mzunguko `CLOSED`
  - Thibitisha jibu la usafirishaji MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Baada ya kutolewa

- [ ] Kabla ya kufungua PR ambayo inarudisha `main` kwenye tawi linalofuata la toleo, endesha sheria ya katalogi ambayo PR itakabili. Iendeshe kwenye tawi la PR mwenyewe (kwenye tawi la kutolewa inachapisha `SKIP`), na `BASE_SHA` imewekwa kwenye ncha ya tawi la kutolewa: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, kisha tena kwa `--catalog=cli`. Fungua PR tayari kwa ukaguzi, sio kama rasimu
- [ ] Kukimbia `/capture-release-evidences-cc` (ujuzi wa Claude Code )
  - Inanasa WebP screenshots/recordings ya vipengele vipya
  - Inaambatisha ili kutoa madokezo / chapisho la blogi
- [ ] Sasisha Majadiliano GitHub / Discord na tangazo la kutolewa
- [ ] Fungua hatua muhimu kwa toleo linalofuata
- [ ] Ikiwa ni muhimu: bandika majadiliano au uchapishe katika `news.json` kwa bango la ndani ya programu

### Lango la uzinduzi wa rada kwa umma

Tangazo la Rada limetolewa kwa makusudi na `active: false`. Uamilisho ni badiliko tofauti baada ya kila kitu hapa chini kuthibitishwa:

- [ ] PRs zote za Rada zilizopangwa zimeunganishwa na ncha CI ya kutolewa ni ya kijani
- [ ] Tekeleza na uthibitishe kuwa skrini za Rada zinaonekana kwa chaguomsingi na usawazishaji wa mipasho hukaa bila kufanya kazi hadi ujijumuishe
- [ ] Moshi `GET /planos`, `/termos`, `/privacidade`, na `/reembolso` kwenye mwenyeji aliyeitwa Rada
- [ ] Rekodi opereta identity/contact/address na ukaguzi wa kisheria ulioidhinishwa na mmiliki katika huduma ya kibinafsi
- [ ] Zoezi la Malipo ya Mistari na kifaa cha wavuti kilichotiwa saini katika hali ya majaribio pekee
- [ ] Zoezi la uwasilishaji wa barua pepe ya malipo iliyosimbwa kwa njia fiche na sender/domain iliyoidhinishwa
- [ ] Thibitisha urejeshaji wa nakala rudufu na utafiti mmoja unaosimamiwa, unaozingatia bajeti
- [ ] Idhinisha sera ya ukaguzi wa BRL/PIX kabla ya kukubali ushahidi wa mchango
- [ ] Washa Malipo ya umma tu baada ya milango iliyotangulia, kisha uwashe ID `news.json`
- [ ] Thibitisha bango la Nyumbani linatumia nakala iliyojanibishwa na ID mpya itatokea tena baada ya ID ya zamani kuondolewa.

## Jaribio la msingi la Huduma Zilizopachikwa (v3.8.4+)

Kabla ya kutoa toleo lolote linalojumuisha mabadiliko ya huduma zilizopachikwa, thibitisha:

### Uanzishaji wa DB mpya (hugundua migongano ya uhamishaji — iliongezwa baada ya marekebisho ya dharura ya v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — subiri sekunde 10 ili mfumo uanze
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` inarudisha `"9router"` (SI 404, SI 500). Inathibitisha kuwa uhamishaji `071_services.sql` ulitekelezwa na safu iliongezwa.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` inarudisha safu 3.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` inarudisha safu 2 (inathibitisha kuwa `070_webhooks_kind_metadata.sql` ulitekelezwa).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` inafaulu — hulinda dhidi ya migongano ya baadaye.

### 9Router

- [ ] `POST /api/services/9router/install` inarudisha 200 ikiwa na `installedVersion` ndani ya chini ya dakika 2
- [ ] `POST /api/services/9router/start` inarudisha 200 na `state: "running"` ndani ya chini ya sekunde 30
- [ ] `GET /api/services/9router/status` inaripoti `health: "healthy"`
- [ ] `POST /v1/chat/completions` ikiwa na `"model": "9router/auto/..."` inarudisha 200 (uelekezaji wa mwanzo hadi mwisho kupitia 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` inaonyesha UI asili ya 9Router ndani ya proksi (bila iframe ya moja kwa moja ya `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` inarudisha `{ keyRotated: true }` na huduma inaanza upya bila matatizo
- [ ] `POST /api/services/9router/stop` inarudisha 200 na `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` inarudisha mtiririko wa SSE wenye tukio la `snapshot` linalojumuisha mistari ya hivi karibuni
- [ ] Usakinishaji katika mazingira yasiyo na `npm` kwenye PATH unarudisha 500 pamoja na ujumbe wa hitilafu unaoeleweka (usio na ufuatiliaji wa rundo)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` inarudisha 200 ndani ya chini ya dakika 2
- [ ] `POST /api/services/cliproxy/start` inarudisha 200 na `state: "running"` ndani ya chini ya sekunde 30
- [ ] `GET /api/services/cliproxy/status` inaripoti `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` inarudisha 200 na `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` inarudisha mtiririko wa SSE

### Urejeshaji nyuma wa kiusalama

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` inarudisha `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` inarudisha `403 LOCAL_ONLY`
- [ ] Majibu ya hitilafu kutoka `/api/services/*` hayana `err.stack` wala njia kamili za faili

## v3.8.0 hundi +

Kabla ya kusafirisha toleo lolote la v3.8.x, thibitisha vipengee hivi vya ziada:

- [ ] `omniroute --tray` buti kwenye macOS (systray2 imewekwa ndani ya `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` buti kwenye Linux (inahitaji DISPLAY; hitilafu nzuri ikiwa haijawekwa)
- [ ] `omniroute --tray` buti kwenye Windows (PowerShell NotifyIcon, hakuna jozi za ziada)
- [ ] `omniroute config tray enable` inaunda kiingilio cha kuanza kiotomatiki; Disable huiondoa
- [ ] `npm install -g omniroute@<this-version>` huendesha kusakinisha bila kutoka kwa njia mbaya
- [ ] Njia ya kusasisha huweka deps za hiari: `omniroute update --apply` na kiboreshaji kiotomatiki huendesha `npm install -g … --include=optional` hivyo `optionalDependencies` (better-sqlite3, keytar, na safu ya llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) kunusurika kwenye sasisho. Kiwango cha juu `modelPath` SLM pia kinahitaji muundo wa tinybert, kupakuliwa kiotomatiki hadi `${DATA_DIR}/models/llmlingua` kwa matumizi ya kwanza. Baada ya kusakinisha (`scripts/build/colocateOptionals.mjs`) kisha inaweka pamoja kufungwa kwa SLM kwa hiari katika `dist/node_modules` ili mfanyakazi asuluhishe SINGLE `@huggingface/transformers` ^4.3.2 mfano — ufuatiliaji unaojitegemea hukusanya vibadilishaji vibadilishaji pekee, si hiari zilizoletwa kwa nguvu, kwa hivyo bila hii mfanyakazi angepakia llmlingua-2 dhidi ya SLM kizito.
- [ ] `omniroute status` inafanya kazi bila `.env` (CLI token njia, loopback tu)
- [ ] `curl http://localhost:20128/api/shutdown` inarudisha 401 (njia iliyolindwa kila wakati)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` inarudisha 401 (mlinzi wa kitanzi)
- [ ] SQLite runtime inatatua kuwa `bundled` inapoendeshwa kwanza (bundled binary halali kwa jukwaa)
- [ ] SQLite runtime inarudi kwa `runtime` `node_modules/better-sqlite3` inapofutwa
- [ ] Kichujio cha Smart MCP kinabana pato halisi la `playwright-mcp browser_snapshot` (≥ 50% kupunguza)
- [ ] Faili zote 10 `skills/omniroute*/SKILL.md` zinaweza kupatikana kwa umma kupitia URL GitHub ghafi
- [ ] Mchawi wa kuabiri huonyesha hatua ya ziara ya "Jinsi Inavyofanya Kazi" kwenye usanidi mpya
- [ ] Wijeti ya chanjo ya kiwango cha dashibodi ya nyumbani inaonyesha hesabu za configured/active

---

## 3.9.0 LTS kata (imekaririwa katika 3.8.58)

Baada ya v3.8.59 toleo linalofuata ni 3.9.0, na ncha yake inakuwa matawi mawili ya muda mrefu: `stable/v3` (mstari wa v3 LTS, npm `latest`) na `develop` (v4, bumped hadi 4.0.0, npm `nightly`). Muundo wa branch/channel, bandari ya mbele na lebo ziko katika [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; mpango upo katika [ROADMAP](../../ROADMAP.md) (Awamu ya 3). Kata inaendesha mara moja; 3.8.58 huifanyia mazoezi mwisho hadi mwisho kwenye uma, na 3.8.59 hufunga kwa [orodha hakiki GO/NO-GO](./LTS_GO_NO_GO.md).

### Dry-run (kusoma-tu, salama wakati wowote)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` haitekelezi chochote: inasoma git na `gh` na kuchapisha mlolongo mzima wa masharti ya — (chanzo hutatuliwa, hazina ya chanzo ina historia kamili — clone isiyo na kina haiwezi kushinikiza `stable/v3`, upande wa kupokea unakataa pakiti kwa mzazi wa kwanza aliyepandikizwa, kwa hivyo kata kutoka kwa clone kamili au `git fetch --unshallow origin` — la awali lipo, `package.json` tag ya kwanza iko, tag ya kwanza iko. Suala la `release-freeze` limefunguliwa, hakuna toleo `Release branch not green` lililo wazi kwenye tawi la toleo lililopo — tawi ambalo halipo linaripoti `?` haijulikani, kamwe foleni ya — ya kijani isiyoweza kuachilia PRs (G11: `config/merge-queue/config.json` halali, `bases` yake inasimamia tawi la kutolewa, `mode` `live`, lebo yake ipo), sheria za `release/*` bado na kulazimisha `stable/v3` `develop` bado haipo), hatua mbili za tawi, ambazo husababisha mtiririko wa kazi tulivu na hali ya `if:` kugeuka kuwa kweli (na ambayo hukaa kwenye lango la kibadilishaji cha hazina au kubandikwa kwenye hazina ya kisheria), tagi za dist zinazotarajiwa (`latest` → 3.9.0, `next` na `nightly` tupu) na urejeshaji. Ondoka `0` = `RESULT: READY`, `1` = sharti la kuzuia halikufaulu (`✗`), `2` = hitilafu ya matumizi. `--advisory <id,...>` inapunguza hundi hadi onyo (`!`) bila kuificha.

Endesha ukataji halisi wakati kigandishi cha 3.9.0 bado kiko wazi — matawi huundwa baada ya lebo na kabla ya Awamu ya 12c kuinua kugandisha.

### 3.8.58 mazoezi (uma pekee)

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

Ahadi ya kuendeleza bump imejengwa na git plumbing (hakuna mti unaofanya kazi unaoguswa) na hugonga faili tano sawa na ahadi ya kufunguliwa kwa mzunguko: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` na `docs/openapi.yaml`. Sehemu ya `[4.0.0]` CHANGELOG na vioo vyake vya i18n hufunguliwa kwenye `develop` baadaye, kabla ya PR yake ya kwanza. Hati haibadilishi npm dist-tags — jizoeze zile zilizo kwenye kifurushi cha mwanzo.

### PR onyesho la kukagua vizalia vya programu (jenga mara moja, tangaza baiti sawa)

`.github/workflows/preview-artifact.yml` huunda tarball moja ya uzalishaji kutoka kwa kichwa cha PR na inadhibitisha muundo huo (#8084 kipande (a)). PRs ya hazina moja pekee; hakuna kinachochapishwa.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Uendeshaji hufanya `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, hupakia tarball, huendesha `npm run check:pack-boot` (siri za uwongo, ephemeral data dir), hupakia tena na kutofaulu isipokuwa mmeng'enyo unafanana, kisha hurekodi `artifact-identity.json` (head SHA, base SHA, lock file ABI, node platform — `scripts/release/artifact-identity.mjs`) na inathibitisha tarball katika kazi tofauti. Kukuza onyesho la kukagua kunamaanisha kusakinisha tarball hiyo: usijenge tena kutoka kwa chanzo.

### Kata (3.9.0, baada ya GO)

1. GO iliyorekodiwa katika [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` huchapa `RESULT: READY`.
3. Unda matawi kwenye `origin` kwa mkono na maagizo dry-run chapa — hati inakataa kusukuma kwa `origin`. Ili kutumia tena ahadi ya usanidi iliyohakikiwa, endesha mazoezi `--execute` kwenye kidokezo cha 3.9.0 dhidi ya uma yako kwanza; inachapisha zote mbili SHAs, na ahadi zile zile zinaweza kusukumwa:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Linda `stable/v3` na `develop` (rulesets + unganisha foleni) kabla ya PR ya kwanza kutua.
5. Mitiririko ya kazi tulivu huwashwa kwa kuwepo kwa tawi: `forward-port.yml` (shinikiza hadi `stable/v3`), `validate-stable-pr.yml` (PRs hadi `stable/v3`) na `nightly-v4-build.yml` (hujenga `develop`). Kabla ya kwenda moja kwa moja, weka siri ya hazina `secrets.FORWARD_PORT_TOKEN` (ili CI iendeshe bandari ya mbele PRs); uchapishaji wa kila usiku husalia hadi mmiliki aweke kigezo cha hazina `vars.NIGHTLY_PUBLISH` hadi `true` na npm Uchapishaji Unaoaminika ukubali `nightly-v4-build.yml`. Azimio la kituo ni `scripts/release/dist-tag.mjs`, kisuluhishi sawa na `npm-publish.yml` hutumia.
6. Thibitisha vituo: `npm view omniroute dist-tags --json` inaonyesha `latest` = 3.9.0 na hakuna `next` / `nightly` hadi v4 itakapochapisha.
7. Kurudisha nyuma, ikiwa inahitajika: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` na `npm dist-tag add omniroute@3.8.59 latest`.

---

## Kurejesha Toleo

Ikiwa toleo lina tatizo kubwa:

1. `gh release edit vX.Y.Z --prerelease` (hulitia alama kuwa si toleo la hivi karibuni)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (ikiwa tu bado halijaanza kutumiwa na watumiaji)
3. Au: fanya hotfix kwenye `release/vX.Y.0` → toleo la kiraka `vX.Y.(Z+1)`
4. Wasiliana mara moja kupitia GitHub Discussions na Discord

## Kanuni Muhimu

- Kamwe usifanye commit moja kwa moja kwenye `main`
- Kamwe usitumie `git push --force` kwenye matawi ya `main` au `release/*`
- Kamwe usiruke hooks za Husky (`--no-verify`)
- Kamwe usifanye commit ya siri, vitambulisho vya ufikiaji, au faili za `.env`
- Coverage lazima ibaki ≥60/60/60/60 (kauli/mistari/faili za kukokotoa/matawi)
- Kila wakati jumuisha au sasisha majaribio unapobadilisha msimbo wa uzalishaji katika `src/`, `open-sse/`, `electron/`, au `bin/`

## Ukaguzi wa Usawazishaji wa Kiotomatiki

Endesha kinga ya usawazishaji wa nyaraka kwenye mazingira yako kabla ya kufungua PR:

```bash
npm run check:docs-sync
```

CI pia huendesha ukaguzi huu katika `.github/workflows/ci.yml` (kazi ya lint).
