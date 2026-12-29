# Release Checklist (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Fluss ta' rilaxx issimplifikat li jisfrutta l-ħiliet Claude Code għall-awtomazzjoni.
>
> **Żomm queue/branch ħadra bejn ir-rilaxxi:** ara [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` family + `npm run check:release-green` + `/babysit` + filgħaxija). Running dan perjodikament — u speċjalment** qabel** din il-lista ta' kontroll — tagħmel ir-rilaxx PR jibda aħdar.

## Fil-qosor

```bash
# 1. Żid il-verżjoni + iġġenera CHANGELOG (ħila)
/version-bump-cc patch    # jew minor/major

# 2. Ħaddem il-kontroll tal-kwalità lokalment
npm run check              # lint + testijiet
npm run test:coverage      # kontroll sħiħ tal-kopertura (60/60/60/60)

# 3. Ibni u wettaq test bażiku
npm run build
npm run test:e2e           # fakultattiv iżda rakkomandat

# 4. Iġġenera r-rilaxx (ħila)
/generate-release-cc

# 5. Iddistribwixxi (ħila)
/deploy-vps-both-cc        # jew akamai-cc / local-cc

# 6. Aqbad l-evidenza tar-rilaxx (ħila)
/capture-release-evidences-cc
```

## npm Trusted Publishing (default mill-v3.8.51) — mtella fuq talba, dirett bħala fallback

`npm-publish.yml` tippubblika permezz** npm Trusted Publishing (OIDC)** awtomatikament: ix-xogħol `stage-npm` (ospitat minn github) jiskambja l-id-token ta ' GitHub għal kredenzjali npm ta' ħajja qasira għal dik il-ġirja — ebda token npm ta 'ħajja twila fis-sigrieti tar-repożitorju, l-ebda pront 2FA, provenjenza mehmuża. Dan huwa l-bypass npm sanzjonijiet issa li tokens li skip 2FA qed jiġu rtirati; jirrestawra l-fluss kompletament awtomatiku li l-proġett kellu sa v3.8.48 filwaqt li jżomm il-garanzija WS1.3 (token leaked ma jistax jippubblika waħdu — m'hemm l-ebda token).

**Setup ta' darba (sid):** npmjs.com → package `omniroute` → Settings → _Trusted Publisher_ → GitHub: sid `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (ambjent: xejn). Sakemm dan jeżisti, il-pass awtomatiku jfalli `ENEEDAUTH`: dispaċċ mill-ġdid `publish_mode=staged` (hawn taħt) jew `direct`.

Dispatch `npm-publish.yml` fuq il-kandidat ref ma `dry_run=true` biex tivvalida t-tarball tagħha u tinstalla matrix mingħajr pubblikazzjoni. Is-sommarju tal-ġirja jirreġistra l- SHA-256.

### Pubblikazzjoni fi stadji (fuq talba — `publish_mode=staged`)

Il-fluss tax-xogħol npm-publish m'għadux jippubblika direttament: ibott it-tarball ippakkjat (`check:pack-boot`) u mbagħad imexxi `npm stage publish` — il-bytes eżatti huma pparkjati fuq ir-reġistru,** mhux installatabbli** sakemm is-sid japprova. Il-bieb 2FA tal-bniedem imċaqlaq għal AFTER il-prova, mhux qabel.

**Il-fluss tas-sid wara li l-fluss tax-xogħol isir aħdar:**

1. `npm stage list omniroute` — issib l-istadju id (stampat ukoll fis-sommarju tal-fluss tax-xogħol).
2. Ivverifika l-bytes stadji (rakkomandat): `npm stage download <id>`, imbagħad installa t-tarball imniżżel fi prefiss temp u ibbutjah (`npm run check:pack-boot` awtomat l-istess pakkett → install → boot verdect in CI).
3. `npm stage approve <id>` — the 2FA prompt IS the publish. `npm stage reject <id>` rimi.
4. Netwerk ta' wara l-pubblikazzjoni: il-verifikatur ta' wara l-pubblikazzjoni (WS1.4 tal-pjan v3.8.49) jinstalla l-verżjoni ppubblikata mir-reġistru pubbliku f'kontenitur nadif u jaqbadha.

**Riżerva ta' emerġenza:** `workflow_dispatch` ma `publish_mode=direct` jirrestawra l-legat `npm publish` immedjat (uża biss jekk l-istaging innifsu jaġixxi ħażin; irreġistra għaliex).

**Ebusija ta' darba (sid, npmjs.com):** kkonfigurat il-Pubblikatur Fiduċjarju għal `omniroute` fil-modalità ta 'stadju biss sabiex token ta' ħajja twila leaked ma jistax `npm publish` direttament minn kullimkien — CI jista 'biss stadju; rilaxxi 2FA tas-sid biss.

**Ktieb tal-logħob tal-artifact miksur (mhux mibdul):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` bħala r-rifless default (minuti, riversibbli); `npm unpublish` biss ġewwa t-tieqa 72h/no-dependents u qatt bħala l-ewwel mossa. Docker: qatt ma terġa' tikteb tikketta tal-verżjoni — rollback qed jirripunta `latest` għall-aħħar diġest tajjeb.

**Docker Hub `latest` (meħtieġa fuq kull pubblikazzjoni stabbli SemVer ):** il-fluss tax-xogħol `docker-publish` għandu jittikketta** it-tnejn** `X.Y.Z` u, meta `should-promote-latest.sh` jaqbel dan huwa l-ogħla SemVer stabbli, `:latest` mal-** istess diġestiva** . Wara l-impjieg: Hub `latest` digest huwa ugwali għall-ġdid SemVer digest u `last_updated` imċaqlaq. Tħallix `:latest` fuq build eqdem filwaqt li n-noti tar-rilaxx jitkellmu dwar soluzzjonijiet li jeżistu biss fuq git. Compose quickstarts uża `:latest`; GitOps ghandek ikomplu pinning `X.Y.Z`. Ara [Docker release channels](../guides/DOCKER_GUIDE.md#release-channels) u #10317.

**Repożitorju tal-organizzazzjoni Docker Hub (`cheaperinference/omniroute`):** Docker Hub ma jistax imexxi repożitorju bejn namespaces, għalhekk `diegosouzapw/omniroute` iżomm l-istorja tal-ġibda tiegħu u kull rilaxx, u l-biċċa xogħol `mirror-org-dockerhub` ta ' `docker-publish` tikkopja kull verżjoni rilaxxata (u `:latest` meta promossa) minn `ghcr.io/cheaper-inference/omniroute` għar-repożitorju tal-organizzazzjoni. Jeħtieġ is-sigrieti `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; mingħajrhom ix-xogħol jibqa' aħdar bi twissija "Docker Hub org mirror skipped" u r-reġistri l-oħra jippubblikaw b'mod normali. Biex tippubblika verżjoni rilaxxata hemm aktar tard, run** Azzjonijiet → Mirror Docker image lill- Docker Hub org → Run workflow** `version=X.Y.Z` (u `promote_latest` għall-ogħla verżjoni stabbli): tikkopja l-immaġini eżistenti, l-ebda rebuild. Il-ħarsa ġenerali Docker Hub ta' dak ir-repożitorju hija stabbilita bl-idejn: iż- API li jeditjaha tirrifjuta t-Tokens tal-Aċċess tal-Organizzazzjoni. Paste l-kontenut ta' `deploy/dockerhub/README.md`, l-istess fajl li l-fluss tax-xogħol tal-pubblikazzjoni jibgħat lil `diegosouzapw/omniroute`.

L-istess fluss tax-xogħol tikkopja wkoll kull rilaxx fil-pakkett GHCR `ghcr.io/diegosouzapw/omniroute` -legat sal-2027-06-30, għalhekk l-installazzjonijiet għadhom ippinjati miegħu jibqgħu jaġġornaw; l-indiċi tiegħu jġorr deskrizzjoni "mċaqlaq għal `ghcr.io/cheaper-inference/omniroute`". Jeħtieġ is-sigriet `GHCR_LEGACY_TOKEN` (token ta 'aċċess personali klassiku ta' `diegosouzapw` `write:packages`); mingħajrha dak ix-xogħol skips bi twissija "Legacy GHCR mirror skipped".

### Immaġini kandidat għal rilaxx iffriżat

`docker-publish` skips pushes għal fergħa tar-rilaxx ladarba tieqaf tkun il-fergħa default. Qabel it-tikkettar, mexxi manwalment** immaġni kandidat Docker** bi `ref` issettjat fuq il-fergħa ta' rilaxx iffriżat jew l-impenn sħiħ SHA. Il-fluss tax-xogħol jibni l-immaġni, il-login u l-passkeys tat-test tad-duħħan, u b'mod awtomatiku jżomm l-immaġni bħala artifact ta' tmexxija ta' 3 ijiem mingħajr ma tippubblikaha.

### DigitalOcean immaġni tas-suq

Ladarba l-fluss tax-xogħol jilħaq il-fergħa default, il [-fluss tax-xogħol tal-immaġni DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) jista 'jsegwi suċċess** Ippubblika fuq Docker Hub** run għal tag stabbli. Il-varjabbli tar-repożitorju `DO_MARKETPLACE_AUTO` tiddepatta manwali biss meta ma tkunx issettjata jew `off`. Uża `build` għall-istampa u t-test tad-duħħan HTTPS jew `submit` biex tibgħat ukoll l-istampa ttestjata għal reviżjoni. Il-ġirjiet awtomatiċi skip verżjonijiet b'istampa eżistenti.

Ibgħat manwalment bil-verżjoni tar-rilaxx biex tibni mill-ġdid. Il `submit=false` default builds u smoke-tests; `submit=true` jissottometti wkoll. Iż-żewġ triggers jeħtieġu diġesti tqabbil għat-tikketta tar-rilaxx u `cheaperinference/omniroute:latest`. Ara l- [kit tal-immaġni](../../deploy/digitalocean/README.md) għall-kredenzjali u l-verifika tal-elenkar.

## Korsija Rapida għall-Hotfix (tikketta `hotfix`)

PR bit-tikketta `hotfix` taqbeż il-matriċi tqila tas-CI (E2E b’9 shards, ratchet tal-kopertura,
quality-gate, quality-extended) u żżomm il-kontrolli rapidi u b’sinjal għoli: build,
shards tal-unit tests, integrazzjoni, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
u l-boot-smoke tat-tarball (`check:pack-boot`). Mira: kollox aħdar f’≤15-il minuta minflok ~33 minuta.

**Politika tad-dħul — l-erbgħa kollha meħtieġa (immudellata fuq il-korsiji ta’ emerġenza ta’ Chromium/VS Code/Node):**

1. **Severità**: il-produzzjoni ma taħdimx — artefatt ippubblikat jiġġarraf waqt il-boot /
   soluzzjoni ta’ sigurtà / kull utent tar-rilaxx huwa affettwat. "Importanti" ma jfissirx "ma jaħdimx".
2. **Awtorità**: is-sid tar-repożitorju biss japplika t-tikketta `hotfix`. It-tikketta HIJA
   l-approvazzjoni — qatt m’għandha tiġi applikata mill-istess awtur fuq PR ta’ kampanja.
3. **Evidenza**: il-korp tal-PR jillinkja l-eżekuzzjoni tqila preċedenti li kienet kompletament ħadra (is-suite li
   l-jobs maqbuża kienu jerġgħu jivvalidaw) flimkien mat-test tas-soluzzjoni stess li l-ewwel ifalli u mbagħad jgħaddi.
4. **Ambitu**: cherry-pick biss — is-soluzzjoni minima, l-ebda refactoring, l-ebda tibdil addizzjonali mhux relatat.

Il-wiċċ tal-kopertura/ratchet maqbuż jerġa’ jiġi vvalidat mill-eżekuzzjoni sħiħa li jmiss fuq il-
fergħa tar-rilaxx (release-green kontinwu) — il-korsija taqbeż l-ISTENNIJA, qatt il-validazzjoni.
Diffs ta’ tests biss (il-fajls kollha taħt `tests/`, l-ebda wieħed taħt `tests/e2e/`) jaqbżu l-matriċi E2E
awtomatikament, mingħajr ebda tikketta.

## Lista ta' Kontroll dettaljata

### Pre-rilaxx

- [ ] PRs kollha mmirati għal dan ir-rilaxx huma magħquda ma' `release/vX.Y.0`
- [ ] L-oġġetti kollha Linear/issue miftuħa għal din il-verżjoni huma magħluqa jew imbuttati għall-tragward li jmiss
- [ ] CI aħdar fuq fergħa `release/vX.Y.0`
- [ ] L-ebda markaturi `TODO(release)` fil-kodiċi: `grep -r "TODO(release)" src/ open-sse/`
- [ ] immaġni bażi Docker `runtime-os` aġġornata (bħalissa `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Verżjoni & Changelog

- [ ] Mexxi `/version-bump-cc <patch|minor|major>` (ħila tal-Kodiċi Claude )
  - Ħotob `package.json`, `electron/package.json`
  - Jiġġenera `CHANGELOG.md` minn git commits mill-aħħar tag
  - Aġġornamenti README.md badges
- [ ] Irrevedi CHANGELOG.md manwalment u naddaf il-messaġġi tal-kommit jekk meħtieġ
- [ ] Żgura li l-aħħar sezzjoni tas-semver `CHANGELOG.md` hija ugwali għal verżjoni `package.json`
- [ ] Żomm `## [Unreleased]` bħala l-ewwel sezzjoni changelog għax-xogħol li ġej
- [ ] Aġġornament `docs/openapi.yaml` → `info.version` għandu jkun ugwali għal verżjoni `package.json`

### Kwalità tal-Kodiċi

- [ ] `npm run lint` — 0 żbalji (it-twissijiet huma pre-eżistenti)
- [ ] `npm run typecheck:core` — nadif
- [ ] `npm run typecheck:noimplicit:core` — nadif (strett)
- [ ] `npm run check:cycles:ratchet` — fil-limitu `metrics.cycles` iffriżat (bare `check:cycles` exits 1 fuq kwalunkwe ċiklu, #15281)
- [ ] `npm run check:any-budget:t11` — fil-budget
- [ ] `npm run check:route-validation:t06` — nadif
- [ ] `npm run check:node-runtime` — supported runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; allinjat ma `package.json` `engines`)

### Ittestjar

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 satisfied (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (jekk il-bidliet imissu DB / handlers)
- [ ] `npm run test:combo:matrix` — pass (matriċi tal-istrateġija kombinata: turi d-deċiżjonijiet tal-għażla tat-22 strateġiji pubbliċi tar-rotot kollha b'mod deterministiku; eżegwixxi meta tmiss ir-routing combo, ir-riżoluzzjoni tal-istrateġija, jew il-loġika ta' riżerva)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (duħħan gated real-upstream; jġib snapshot DB li jinqara biss minn VPS `root@192.168.0.15`; jolqot fornituri reali, jiswa krediti; qatt ma jibda CI; taqbeż b'mod nadif mingħajr il-bieb)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 xenarji HTTP kontra s-server `.15` live permezz ta' Node ESM sempliċi; jeħtieġ `ssh root@192.168.0.15`; creates/deletes biss `__live_test__*` combos; jolqot fornituri reali; qatt ma jibda CI)
- [ ] `npm run test:e2e` — pass (UI changes)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A changes)
- [ ] `npm run test:ecosystem` — pass

### Snanar (validati Husky)

Husky hooks jgħixu `.husky/` u jimxu awtomatikament fuq operazzjonijiet git.

- **impenn minn qabel:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** fast deterministic gates — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (attivat 2026-06-13). Teskludi intenzjonalment `test:unit` (bil-mod; kopert mill-impjieg CI `test-unit` ).
  - Mexxi `npm run test:unit` manwalment qabel timbotta fergħat ta 'rilaxx.

Jekk ganċ jonqos: irranġa l-kwistjoni sottostanti, ma tevita `--no-verify`.

### Kommessi Konvenzjonali

Il-kommessi kollha marbuta mar-rilaxx iridu jsegwu l-format `type(scope): subject`.

**Tipi validi:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Ambiti validi:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator` `domain`, `authz`

Breaking changes: żid `BREAKING CHANGE:` footer jew `!` wara l-ambitu (eż. `feat(api)!: drop /v0`).

### Dokumentazzjoni

- [ ] `npm run check:docs-sync` passes (immexxija awtomatikament minn pre-commit)
- [ ] `npm run check:docs-all` tghaddi. Is `check:deprecated-versions` konsultattiv tiegħu jimmarka verżjonijiet attribwiti b'mod espliċitu lil OmniRoute (3.6.x u preċedenti) u jinjora d-dati.
- [ ] `npm run check:env-doc-sync` exits 0 — code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kuntratt huwa intatt
- [ ] `npm run check:doc-links` exits 0 — ebda referenzi interni mkissra ta' markdown wara ristrutturar
- [ ] `docs/architecture/ARCHITECTURE.md` riveduta ghal storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` riveduta ghal env var u drift operattiv
- [ ] Jekk `.env.example` mibdula: `docs/reference/ENVIRONMENT.md` aġġornat
- [ ] Jekk karatteristika ġdida għandha UI: `docs/guides/USER_GUIDE.md` isemmiha
- [ ] Jekk karatteristika ġdida għandha API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` aġġornat
- [ ] Jekk karatteristika ġdida hija modulu: `docs/<MODULE>.md` dedikat teżisti
- [ ] Jekk tkissir bidla: `docs/guides/TROUBLESHOOTING.md` għandha nota ta 'migrazzjoni

### i18n

- [ ] `npm run i18n:check` joħroġ mill-istat tat-traduzzjoni — 0 (`.i18n-state.json`) f'sinkronizzazzjoni mad-dokument tas-sors (l-ebda sorsi drifted fil-modalità stretta; parir tal-modalità ta' twissija huwa aċċettabbli għal touch-ups tad-dok tal-aħħar minuta, iżda għandu jkun 0 qabel it-tikkettar)
- [ ] `npm run i18n:check-ui-coverage` joħroġ 0 — kull lokal UI fi jew 'il fuq mill-art ta' kopertura ta' 80%
- [ ] `npm run i18n:sync-ui:dry` tirrapporta 0 ċwievet nieqsa fis-66 lokalità fil-mira kollha (kull lokalità ħlief is-sors `en` )
- [ ] Jekk is-sors tad-dokumenti bl-Ingliż inbidel, mexxi `npm run i18n:run` (jeħtieġ `OMNIROUTE_TRANSLATION_API_KEY` `.env`) qabel ttikkettar
- [ ] Il-kontribuzzjonijiet tat-traduzzjoni jistgħu jiġu differiti għar-rilaxx li jmiss jekk minuri (track fi CHANGELOG)

### Database Migrazzjonijiet

- [ ] Jekk `src/lib/db/migrations/` għandu fajls ġodda:
  - [ ] Kull migrazzjoni hija idempotenti (`CREATE TABLE IF NOT EXISTS`, eċċ.)
  - [ ] Migrazzjonijiet imgeżwer fi tranżazzjonijiet
  - [ ] Innumerati b'mod korrett (l-ebda vojt fis-sekwenza)
- [ ] Test fuq installazzjoni ġdida: ħassar `~/.omniroute/omniroute.db` u ħaddem `npm run dev`
- [ ] Test fuq installazzjoni eżistenti: backup DB, run migrazzjoni, verifika schema
- [ ] Fajls WAL (`-wal`, `-shm`) jiġu ttrattati b'mod korrett jekk il-migrazzjoni tikteb mill-ġdid it-tabelli

### Katalgu tal-Fornitur (validat biż-Zod)

- [ ] `src/shared/constants/providers.ts` Zod schema validu fil-ħin tat-tagħbija
  - [ ] Il-fornituri kollha għandhom oqsma meħtieġa (`id`, `label`, `kind`, eċċ.)
  - [ ] `freeNote` ipprovdut ghal fornituri bxejn godda
  - [ ] OAuth providers għandhom `oauthConfig` reġistrati `src/lib/oauth/constants/oauth.ts`
- [ ] Jekk fornitur ġdid miżjud: eżekutur korrispondenti fi `open-sse/executors/`
- [ ] Jekk format mhux OpenAI: traduttur `open-sse/translator/`
- [ ] Mudelli reġistrati `open-sse/config/providerRegistry.ts`
- [ ] Unit tests `tests/unit/` jkopru l-klassifikazzjoni u r-rotot tal-fornitur

### Desktop (Electron)

Jekk `electron/` nbidlet:

- [ ] `npm run electron:smoke:packaged` tghaddi
- [ ] Bini ttestjat għal mill-inqas wieħed minn `:win`, `:mac`, `:linux`
- [ ] Ċertifikati tal-iffirmar tal-kodiċi ma skadewx (jekk jiffirmaw)
- [ ] `electron/package.json` verżjoni taqbel ma root `package.json`
- [ ] Aġġorna awtomatikament il-pointer tal-kanal aġġornat jekk joħroġ għal `stable`

### Ibni Layout

Ir-repożitorju juża tliet direttorji ta’ output distinti — qatt ma jħalltuhom:

| Direttorju | Għan                                                        | Tracked?     |
| ---------- | ----------------------------------------------------------- | ------------ |
| `src/`     | Sors tal-applikazzjoni (TypeScript / TSX)                   | Iva          |
| `.build/`  | Ibni intermedji — `next build` output (`distDir`)           | Le (injorat) |
| `dist/`    | Shippable npm bundle — assemblati minn `assembleStandalone` | Le (injorat) |

> **Nota tal-operatur:** id-direttorju remot tal-immaġni VPS jibqa `/usr/lib/node_modules/omniroute/app/`. Biss il** in-repo** build output mċaqlaq (`app/` → `dist/`). L-iskjerament tal-ħiliet rsync `dist/` kontenut fil-remot `app/` dir — ebda tibdil fil-passaġġ VPS meħtieġ.

**Fluss ta' bini wieħed:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Do NOT run `npm run build` segwit minn `npm run build:cli` separat għal deploy — use `npm run build:release` li jagħmel nadif rebuild + sentinel fi kmand wieħed.

### Validazzjoni tal-Artefatt

- [ ] `npm run build:release` jirnexxi u `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, jew residwu lokali ieħor
- [ ] `dist/server.js` tezisti wara bini
- [ ] Duħħan lokali ppakkjat-runtime mhux obbligatorju: `npm run dev:candidate -- validate` wara `npm run dev:candidate -- build` boots it-tarball ippakkjat fuq `DATA_DIR` iżolat u jiċċekkja `/api/health` + `/v1/models` (ara [Kontribuzzjoni Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

### Tagging & Rilaxx

- [ ] Mexxi `/generate-release-cc` (ħila tal-Kodiċi Claude ):
  - Johloq tag `vX.Y.Z`
  - Timbotta tag u fergħa
  - Jiftaħ GitHub Release bil-korp changelog
  - Jwaħħal stallaturi Electron (jekk mibni)
- [ ] Jew manwalment:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Skjerament

Iskjera ħiliet uża l-fluss rsync ħafif — no `npm pack`, no `npm i -g`:

- [ ] Uża ħila ta' skjerament li taqbel mal-mira:
  - `/deploy-vps-local-cc` — lokali VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — -tnejn
- [ ] Qabel l-iskjerament, ikkonferma `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Il-bini għandu jaħdem fejn `node_modules` huwa reali (checkout prinċipali jew `npm ci`'d worktree — NOT a worktree symlinked)
- [ ] Istanza skjerata tat-test tad-duħħan:
  - Iftaħ `/dashboard/health` → check version string taqbel mal-rilaxx
  - Mexxi talba `/v1/chat/completions` kontra fornitur magħruf
  - Ivverifika li `/api/monitoring/health` jirritorna `CLOSED` circuit breakers
  - Ikkonferma MCP transports jirrispondu (`/mcp` HTTP, `/mcp-sse` SSE)

### Wara r-rilaxx

- [ ] Mexxi `/capture-release-evidences-cc` (ħila tal-Kodiċi Claude )
  - Jaqbad WebP screenshots/recordings ta karatteristiċi ġodda
  - Jehmeż biex jirrilaxxa noti / blog post
- [ ] Aġġorna GitHub Diskussjonijiet / Discord b'avviż ta' rilaxx
- [ ] Miftuħ għall-verżjoni li jmiss
- [ ] Jekk kritiku: pin diskussjoni jew post fi `news.json` għal banner in-app

### Radar pubbliku-tnedija gate

It-tħabbira tar-Radar hija intenzjonalment kommessa ma `active: false`. L-attivazzjoni hija bidla separata wara li kull oġġett hawn taħt jiġi evidenzjat:

- [ ] Kollha stacked Radar PRs huma magħquda u r-rilaxx-ponta CI huwa aħdar
- [ ] Uża u kkonferma li l-iskrins tar-radar huma viżibbli awtomatikament u li s-sinkronizzazzjoni tal-għalf tibqa' inattiva sakemm tidħol
- [ ] Duħħan `GET /planos`, `/termos`, `/privacidade`, u `/reembolso` fuq l - host tar - Radar imsemmi
- [ ] Record operator identity/contact/address u reviżjoni legali approvata mis-sid fis-servizz privat
- [ ] Exercise Stripe Checkout u l-webhook iffirmat fil-modalità tat-test biss
- [ ] Eżerċizzju konsenja waħda ta' email transazzjonali kriptat biż sender/domain approvata
- [ ] Ipprova r-restawr tal-backup u ġirja waħda ta' riċerka sorveljata u b'limitu tal-baġit
- [ ] Approva l-politika ta’ reviżjoni BRL/PIX qabel ma taċċetta evidenza ta’ donazzjoni
- [ ] Ippermetti l-Checkout pubbliku biss wara l-gradi preċedenti, imbagħad attiva l- `news.json` ID il-ġdid
- [ ] Ivverifika li l-banner tad-Dar juża kopja lokalizzata u ID ġdida terġa' titfaċċa wara li ID anzjani jiġi mkeċċi

## Test rapidu tas-Servizzi Inkorporati (v3.8.4+)

Qabel tippubblika kwalunkwe rilaxx li jinkludi bidliet fis-servizzi inkorporati, ivverifika:

### Tnedija b’DB ġdida (taqbad kunflitti fil-migrazzjonijiet — miżjuda wara l-hotfix ta’ v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — stenna 10 s għat-tnedija
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` jirritorna `"9router"` (MHUX 404, MHUX 500). Jikkonferma li l-migrazzjoni `071_services.sql` ġiet applikata u r-ringiela inizjali ddaħħlet.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` jirritorna 3 ringieli.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` jirritorna 2 ringieli (jivvalida li `070_webhooks_kind_metadata.sql` ġiet applikata).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` jgħaddi — jipproteġi kontra kunflitti futuri.

### 9Router

- [ ] `POST /api/services/9router/install` jirritorna 200 b’`installedVersion` f’inqas minn 2 minuti
- [ ] `POST /api/services/9router/start` jirritorna 200 u `state: "running"` f’inqas minn 30 s
- [ ] `GET /api/services/9router/status` jirrapporta `health: "healthy"`
- [ ] `POST /v1/chat/completions` b’`"model": "9router/auto/..."` jirritorna 200 (routing minn tarf sa tarf permezz ta’ 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` jirrendi l-UI nattiva ta’ 9Router ġewwa l-proxy (mingħajr iframe dirett ta’ `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` jirritorna `{ keyRotated: true }` u s-servizz jerġa’ jibda mingħajr problemi
- [ ] `POST /api/services/9router/stop` jirritorna 200 u `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` jirritorna fluss SSE b’avveniment `snapshot` li jkun fih linji reċenti
- [ ] L-installazzjoni f’ambjent mingħajr `npm` fil-PATH tirritorna 500 b’messaġġ ta’ żball ċar u faċli biex jinftiehem (mingħajr stack trace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` jirritorna 200 f’inqas minn 2 minuti
- [ ] `POST /api/services/cliproxy/start` jirritorna 200 u `state: "running"` f’inqas minn 30 s
- [ ] `GET /api/services/cliproxy/status` jirrapporta `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` jirritorna 200 u `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` jirritorna fluss SSE

### Rigressjoni tas-sigurtà

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` jirritorna `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` jirritorna `403 LOCAL_ONLY`
- [ ] It-tweġibiet ta’ żball minn `/api/services/*` ma jkunx fihom `err.stack` jew mogħdijiet assoluti ta’ fajls

## Kontrolli għal v3.8.0+

Qabel tippubblika kwalunkwe rilaxx v3.8.x, ivverifika wkoll dawn il-punti:

- [ ] `omniroute --tray` jitnieda fuq macOS (systray2 installat f’`~/.omniroute/runtime/`)
- [ ] `omniroute --tray` jitnieda fuq Linux (jeħtieġ DISPLAY; żball ġestit b’mod xieraq jekk ma jkunx issettjat)
- [ ] `omniroute --tray` jitnieda fuq Windows (PowerShell NotifyIcon, mingħajr binarji addizzjonali)
- [ ] `omniroute config tray enable` joħloq entrata ta’ tnedija awtomatika; disable ineħħiha
- [ ] `npm install -g omniroute@<this-version>` iħaddem postinstall mingħajr ħruġ fatali
- [ ] Il-mogħdija tal-aġġornament iżżomm id-dipendenzi fakultattivi: `omniroute update --apply` u l-aġġornatur awtomatiku
      iħaddmu `npm install -g … --include=optional` sabiex `optionalDependencies` (better-sqlite3,
      keytar, tls-client, u l-munzell SLM ta’ llmlingua: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) jibqgħu preżenti wara aġġornament. Il-livell SLM ultra `modelPath` jeħtieġ ukoll il-
      mudell tinybert, li jitniżżel awtomatikament f’`${DATA_DIR}/models/llmlingua` mal-ewwel użu. Imbagħad postinstall
      (`scripts/build/colocateOptionals.mjs`) iqiegħed flimkien il-closure fakultattiva tal-SLM ġewwa
      `dist/node_modules` sabiex il-worker jirriżolvi istanza WAĦDA ta’ `@huggingface/transformers` ^4.2.0
      — it-trace awtonoma tinkludi biss transformers, mhux l-elementi fakultattivi importati dinamikament,
      għalhekk mingħajr dan il-worker jgħabbi llmlingua-2 kontra t-transformers tar-root
      u l-livell SLM ifalli b’mod sieket u jkompli mingħajr kompressjoni.
- [ ] `omniroute status` jaħdem mingħajr `.env` (mogħdija tat-token tas-CLI, loopback biss)
- [ ] `curl http://localhost:20128/api/shutdown` jirritorna 401 (rotta dejjem protetta)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` jirritorna 401 (protezzjoni tal-loopback)
- [ ] Ir-runtime ta’ SQLite jirriżolvi għal `bundled` mal-ewwel tħaddim (binarju inkluż validu għall-pjattaforma)
- [ ] Ir-runtime ta’ SQLite jaqleb għal `runtime` meta `node_modules/better-sqlite3` jitħassar
- [ ] Il-filtru intelliġenti tal-MCP jikkompressa output reali ta’ `playwright-mcp browser_snapshot` (tnaqqis ta’ ≥50%)
- [ ] L-10 fajls `skills/omniroute*/SKILL.md` kollha jistgħu jiġu aċċessati pubblikament permezz ta’ URL raw ta’ GitHub
- [ ] Il-wizard tal-onboarding juri l-pass tal-preżentazzjoni tal-livelli "Kif Jaħdem" waqt konfigurazzjoni ġdida
- [ ] Il-widget tal-kopertura tal-livelli fid-dashboard prinċipali juri l-għadd ikkonfigurat/attiv

---

## 3.9.0 LTS cut (pprovat fi 3.8.58)

Wara v3.8.59 il-verżjoni li jmiss hija 3.9.0, u l-ponta tagħha ssir żewġ fergħat ta 'ħajja twila: `stable/v3` (il-linja v3 LTS, npm `latest`) u `develop` (v4, bumped to 4.0.0, npm `nightly`). Il-mudell branch/channel, forward-port u t-tikketti huma fi [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; il-pjanta tinsab fiż [ROADMAP](../../ROADMAP.md) (Fażi 3). Il-qatgħa tmur darba; 3.8.58 jippruvaha tarf sa tarf fuq furketta, u 3.8.59 jagħlaq bil- [lista ta 'kontroll GO/NO-GO](./LTS_GO_NO_GO.md).

### Dry-run (qari biss, sikur f'kull ħin)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` ma jesegwixxi xejn: jaqra git u `gh` u jistampa s-sekwenza sħiħa — prekundizzjonijiet (sors jirrisolvi, ir-repożitorju tas-sors għandu storja sħiħa — klonu baxx ma jistax jimbotta `stable/v3`, in-naħa li tirċievi tiċħad il-pakkett fl-ewwel ġenitur imlaqqam, għalhekk maqtugħ minn klonu sħiħ jew `git fetch --unshallow origin` verżjoni preċedenti hija l-ewwel — tikketta `package.json` `release-freeze` issue hija miftuħa, l-ebda kwistjoni `Release branch not green` miftuħa fuq fergħa ta 'rilaxx eżistenti — fergħa li ma teżistix tirrapporta `?` mhux magħruf, qatt aħdar — omni-queue arts ir-rilaxx PRs (G11: `config/merge-queue/config.json` valid, `bases` tagħha jimmaniġġja l-fergħa ta' rilaxx, `mode` `live`, it-tikketta tagħha teżisti d-delizzjoni, u `release/*` -regoli tagħha għadhom jeżistu), `stable/v3` u `develop` għadhom ma jeżistux), iż-żewġ passi tal-fergħat, liema fluss tax-xogħol inattiv jqajjem u kundizzjonijiet `if:` isiru vera (u li jibqgħu gated minn varjabbli repożitorju jew imqabbda mar-repożitorju kanoniku), id-dist-tags mistennija (`latest` → 3.9.0, `next` u `nightly` vojta). Ħruġ `0` = `RESULT: READY`, `1` = prekundizzjoni imblukkar falliet (`✗`), `2` = usage error. `--advisory <id,...>` inaqqas kontroll għal twissija (`!`) mingħajr ma jaħbiha.

Mexxi l-dry-run tal-qatgħa reali waqt li l-iffriżar tar-rilaxx 3.9.0 għadu miftuħ — il-fergħat jinħolqu wara t-tikketta u qabel il-Fażi 12c tneħħi l-iffriżar.

### 3.8.58 prova (furketta biss)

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

Il-bump commit tal-iżvilupp huwa mibni bil-plumbing git (l-ebda siġra tax-xogħol ma tintmiss) u jgħolli l-istess ħames fajls bħala ċiklu-open commit: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` u `docs/openapi.yaml`. Is-sezzjoni `[4.0.0]` CHANGELOG l-mirja i18n tagħha jinfetħu fuq `develop` wara, qabel l-ewwel PR tagħha. L-iscript qatt ma jinbidel npm dist-tags — rehease dawk fuq scratch package.

### PR preview artifact (ibni darba, tippromwovi l-istess bytes)

`.github/workflows/preview-artifact.yml` jibni tarball ta' produzzjoni wieħed minn ras PR u jivvalida dik il-bini eżatt ( slice #8084 (a)). L-istess repożitorju PRs biss; xejn mhu ppubblikat.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Il-ġirja tagħmel `npm ci`, `npm run build:release`, `npm run check:pack-artifact`, tippakkja t-tarball, tmexxi `npm run check:pack-boot` (sigrieti foloz, data effimera dir), terġa' tippakkja u tfalli sakemm id-diġest ma jkunx identiku, imbagħad jirreġistra `artifact-identity.json` (head SHA, base SHA, lockfile ABI, platform, arch, — `scripts/release/artifact-identity.mjs` build policy ) u tiċċertifika t-tarball f'impjieg separat. Il-promozzjoni ta' preview tfisser l-installazzjoni ta' dak it-tarball: qatt ma terġa' tibni mis-sors.

### Il-qatgħa (3.9.0, wara GO)

1. GO recorded in [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` prints `RESULT: READY`.
3. Oħloq il-fergħat fuq `origin` bl-idejn bil-kmandi l-prints dry-run — l-iskrittura tirrifjuta li timbotta għal `origin`. Biex terġa' tuża kommit ta' żvilupp rivedut, agħmel il-prova `--execute` fuq il-ponta 3.9.0 mal-furketta tiegħek l-ewwel; jistampa kemm SHAs, u l-istess commits jistgħu jiġu mbuttati:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Ipproteġi `stable/v3` u `develop` (rulesets + merge queue) qabel ma l-ewwel PR jinżel.
5. Il-flussi tax-xogħol inattivi jinxtegħlu skont l-eżistenza tal-fergħa: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) u `nightly-v4-build.yml` (builds `develop`). Qabel ma tibda taħdem, issettja s-sigriet tar-repożitorju `secrets.FORWARD_PORT_TOKEN` (hekk CI jimxi fuq il-port forward PRs); il-pubblikazzjoni ta' kull filgħaxija tibqa' off sakemm is-sid jistabbilixxi l-varjabbli tar-repożitorju `vars.NIGHTLY_PUBLISH` għal `true` u npm Trusted Publishing jaċċetta `nightly-v4-build.yml`. Ir-riżoluzzjoni tal-kanal hija `scripts/release/dist-tag.mjs`, l-istess resolver juża `npm-publish.yml`.
6. Ivverifika l-kanali: `npm view omniroute dist-tags --json` juri `latest` = 3.9.0 u l-ebda `next` / `nightly` sakemm v4 tippubblika.
7. Rollback, jekk meħtieġ: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` u `npm dist-tag add omniroute@3.8.59 latest`.

---

## Treġġigħ lura

Jekk ir-rilaxx ikollu problema kritika:

1. `gh release edit vX.Y.Z --prerelease` (jimmarkah bħala mhux l-aktar reċenti)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (biss jekk ikun għadu ma ġiex adottat mill-utenti)
3. Jew: soluzzjoni urġenti fuq `release/vX.Y.0` → rilaxx ta' garża `vX.Y.(Z+1)`
4. Ikkomunika immedjatament f'GitHub Discussions u Discord

## Regoli Stretti

- Qatt tikkommetti direttament fuq `main`
- Qatt tuża `git push --force` fuq `main` jew il-fergħat `release/*`
- Qatt taqbeż il-hooks ta' Husky (`--no-verify`)
- Qatt tikkommetti sigrieti, kredenzjali, jew fajls `.env`
- Il-kopertura trid tibqa' ≥60/60/60/60 (dikjarazzjonijiet/linji/funzjonijiet/fergħat)
- Dejjem inkludi jew aġġorna t-testijiet meta tibdel il-kodiċi tal-produzzjoni f'`src/`, `open-sse/`, `electron/`, jew `bin/`

## Verifika Awtomatizzata tas-Sinkronizzazzjoni

Ħaddem il-kontroll tas-sinkronizzazzjoni tad-dokumentazzjoni lokalment qabel tiftaħ PR:

```bash
npm run check:docs-sync
```

CI wkoll iħaddem dan il-kontroll f'`.github/workflows/ci.yml` (kompitu tal-lint).
