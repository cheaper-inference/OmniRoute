# Quality Gates Reference (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dan id-dokument huwa r-referenza awtorevoli għall-gates kollha tal-kwalità tas-CI f’OmniRoute.
Jiddeskrivi kull gate, x’jivvalida, f’liema job tas-CI jitħaddem, jekk jużax
linja bażi ratchet jew politika ta’ suċċess/falliment, u jekk jimblokkax il-build jew huwiex konsultattiv.

Għal sommarju qasir u l-politika tal-allowlist, ara t-taqsima "Quality Gates & Ratchets"
f’`AGENTS.md`. Għall-valutazzjoni kritika, il-klassifikazzjoni tal-maturità, u l-pjan
ta’ replikazzjoni indipendenti mill-għodda tal-istess sistema, ara l-
[Manwal tal-Gates tal-Kwalità](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventarju tal-gates u profili tal-eżekuzzjoni

### Aċċettazzjoni tal-kandidati

Il-workflows ta’ CI u Quality Gates kull wieħed joħroġ verdett stabbli: `Gate / CI` u
`Gate / Quality`. Il-politika tal-aċċettazzjoni verżjonata telenka kull upstream job
bħala meħtieġ jew konsultattiv. Job meħtieġ applikabbli jrid jirnexxi: riżultati neqsin,
kkanċellati, maqbuża, pendenti u mhux magħrufa ma jistgħux jistabbilixxu PASS. Klassifikazzjoni
valida ta’ docs-only jew catalog-only tista’ tagħmel code lane mhux applikabbli;
PR mingħajr code imbagħad irid il-job `test-doc-pinned` (kundizzjoni `pr-without-code`) minfloku;
draft PR mhuwiex kandidat aċċettat. Label `hotfix` ma teħlisx mill-evidenza.

Iż-żewġ workflows ikopru PRs lejn il-fergħat main/release, pushes lejn `main`, dispatch manwali
u avvenimenti ta’ merge-group. Push, dispatch u merge-group iħaddmu l-għażla sħiħa. Pushes lejn
`release/**` ma jibdewhomx (2026-10-18): kull bidla tkun diġà ħaddmet il-matriċi fuq il-PR tagħha
u l-kombinazzjoni magħquda hija xogħol Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forks u merge groups jużaw hosted runners għal jobs li inkella jagħżlu self-hosted
runners; il-kapaċità hosted suffiċjenti trid tiġi vverifikata qabel it-tnedija.

PR ordinarju jħaddem l-għażla veloċi. Il-lanes `full-code` tal-politika tal-aċċettazzjoni
(package artifact, Electron smoke, Bun SQLite, ecosystem u protocol clients) jitħaddmu biss
fuq Mergify queue draft jew fuq run sħiħa:
`gh workflow run ci.yml --ref <branch>`. Is-suite tal-integrazzjoni (`test-integration`, żewġ
shards) ħalliet dawk il-lanes fil-2026-11-28 u titħaddem fuq kull code PR lest: waqt li kienet
titħaddem biss fil-batch tal-omni-queue, PR li kisser integration test kien green waħdu u red
fil-batch.

Browser E2E (`test-e2e`, disa’ shards, kundizzjoni `e2e-surface`) ħalliehom fil-2026-11-29 għall-
istess raġuni: #21442 biddel modal tad-dashboard, qabeż l-E2E fuq is-CI tiegħu stess u falla spec
fil-batch tal-omni-queue. Run sħiħa xorta tħaddmu għal kull diff b’code li mhuwiex tests-only.
PR lest iħaddmu, u `Gate / CI` jeħtieġu, meta d-diff imiss l-E2E surface; PRs oħra jaqbżuh.
Is-surface hija output wieħed tal-classifier, `e2eSurface`
(`touchesE2eSurface()` f’`scripts/quality/classify-pr-changes.mjs`), moqri kemm mill-`if` tal-job
kif ukoll mill-kundizzjoni tal-aċċettazzjoni. Taqra dak li jibdel il-PR fuq il-base tip: il-fajls
tal-merge commit li r-run tagħmel checkout tiegħu, kontra l-ewwel parent tiegħu
(`scripts/quality/pr-merge-files.mjs`, mgħoddi b’`--e2e-surface-from`). Il-flags l-oħra jaqraw
`base.sha..head.sha`, u fuq PR li jinsab lura mill-base dak id-diff jelenka wkoll, bil-maqlub, dak li
bidel il-base minn mindu nqasam il-branch (#21344, 103 commits lura: 333 fajl kontra 8). Meta
l-lista tal-merge commit ma tkunx tista’ tinqara, `e2eSurface` tkun `true`. Is-surface:

- l-interface: id-dominju tal-bidla `ui` (`src/app/(dashboard)/**` u
  `src/shared/components/**`), il-bqija ta’ `src/app/**` mingħajr `src/app/api/**` u mingħajr
  ir-route handlers (il-paġni barra mid-dashboard, il-layouts, `globals.css`, il-paġni tal-iżbalji)
  u l-kit vendored `packages/ui-kit/**`, f’kull każ mingħajr it-testijiet u d-dokumenti tagħhom;
- l-entrati li tgħaddi minnhom kull paġna: `src/proxy.ts` u `src/server/authz/**` (il-pipeline
  tal-authz jiddeċiedi l-aċċess għal kull paġna, inkluż it-triq lejn `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (żieda ta’ `next`, `react` jew `@playwright/test`
  tibdel l-app jew ir-runner tas-suite stess), `src/i18n/request.ts` u
  `src/i18n/routeNamespaces.generated.json`, mingħajr it-testijiet u d-dokumenti tagħhom;
- il-fajls tas-suite stess: `tests/e2e/**` mingħajr il-fajls `*.test.*` hemmhekk (`ecosystem`,
  `protocol-clients` u `system-failover` jappartjenu għal jobs oħra; `testMatch` ta’ Playwright huwa
  `**/*.spec.ts`, għalhekk jgħoddu l-ispecs u l-moduli maġenbhom li jimportaw),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` u `scripts/dev/run-next-playwright.mjs` (is-server li jibda
  Playwright).

Imħollija barra apposta, sabiex PR bħal dan xorta jissodisfa l-ispecs tal-E2E l-ewwel fil-batch
tal-omni-queue:

- `package.json` waħdu: l-iskripts tiegħu jinbidlu spiss u ma jbiddlux l-app (dependency bump
  jibdel ukoll `package-lock.json`, li jgħodd);
- `public/**`: fajls statiċi li s-server iservi kif inhuma;
- `src/i18n/messages/**`: diff catalog-only mhuwiex code, għalhekk il-build li jeħtieġ il-job tal-E2E
  ma jitħaddimx għalih, u l-mewġa tat-traduzzjoni tappartjeni għar-release;
- shared hooks u stores barra minn dawk il-mogħdijiet: l-ebda path prefix ma jiddelimitahom mingħajr
  import graph;
- backend code: `src/app/api/**` u kull Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) x’imkien ieħor taħt `src/app/**`, bħal `src/app/a2a/route.ts`
  u `src/app/healthz/route.ts`. Handler taħt `src/app/(dashboard)/**` jibqa’ fid-dominju `ui`.

PRs li għandhom id-disa’ shards qabel `Gate / CI` minħabba din il-kundizzjoni, minbarra feature PRs
fuq is-surface:

- ir-release PR lejn `main`, hekk kif joħroġ mid-draft: il-merge commit tiegħu jġorr iċ-ċiklu kollu;
- is-sync-back PRs (`main` fil-`release/vX.Y.Z` li jmiss) li l-merge tagħhom iġib fajl tal-interface
  jew waħda mill-entrati ta’ hawn fuq;
- ir-robot PR minn `chore/derived-refresh` meta jibdel `config/quality/e2e-timings.json`.

Kull JSON receipt jidentifika l-SHA checkoutjat, il-workflow run u l-attentat.
Is-CLI tirrifjuta mismatch bejn checkout/event SHA. It-testijiet tal-workflow jorbtu
s-sħubija fil-politika mal-lista `needs` tal-verdict job sabiex lane ġdida jew imneħħija ma tkunx
tista’ tisparixxi bil-moħbi. Ir-receipts ikopru l-workflow tagħhom stess, mhux il-pubblikazzjoni,
id-deployment jew l-intern ta’ advisory scanner eżistenti. L-attivazzjoni taż-żewġ ismijiet tat-test
fir-regoli tal-branch hija bidla amministrattiva separata; iż-żieda ta’ dawn il-jobs waħedha ma
tipproteġix branch.

### Kju tal-merge

> **2026-11-19: il-merge queue ta’ Mergify ġiet irtirata** (deċiżjoni tas-sid). `.mergify.yml` mhux
> aktar tiddefinixxi queue u tirrifjuta l-kmandi ta’ Mergify li jagħmlu merge jew jiktbu mill-ġdid pull request.
> Il-release PRs isiru merge manwalment skont ir-regoli tar-repożitorju "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) sakemm omni-queue taħdem fil-modalità live, u permezz ta’
> omni-queue minn hemm ’il quddiem ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). L-immaniġġjar tal-workflow tal-abbozzi
> ta’ Mergify deskritt hawn taħt għadu f’`ci.yml` u `quality.yml`, iżda m’għadux jinfetaħ abbozz ta’ Mergify.

It-tikketta `queue` tibgħat PR lejn il-queue ta’ Mergify (`.mergify.yml`). Mergify tiftaħ PR abbozz fuq
fergħa `mergify/merge-queue/`, CI tħaddem l-għażla sħiħa hemmhekk, u l-PR oriġinali jsir merge
meta jgħaddu `Gate / CI`, `Gate / Quality` u `Merge integrity (changelog + generated skills)`.

Wara dequeue, push mhux dejjem ipoġġi l-PR fil-queue mill-ġdid. Ikkummenta `@mergifyio queue` fuqu.

### Editjar tat-titlu/tal-kontenut tal-PRs u retargets

`ci.yml`, `quality.yml` u `api-route-typecheck.yml` jisimgħu l-event `pull_request` `edited`,
li GitHub jibgħat għal żewġ affarijiet differenti:

- **Bidla fil-base** (retarget, bħal f’kull release-freeze). L-event iġorr
  `changes.base`. Ir-run jivvalida l-head fuq il-base l-ġdida eżattament bħal `synchronize`, fil-
  grupp ta’ concurrency kondiviż, u għalhekk jikkanċella r-run skadut fuq il-base l-antika.
- **Editjar tat-titlu jew tal-kontenut** (`changes.title` jew `changes.body`, mingħajr `changes.base`). Il-bots jagħmlu
  diversi għal kull pull request: Mergify tikteb is-sommarju tal-queue tagħha fl-abbozzi tagħha, CodeRabbit tikteb is-
  sommarju tagħha, u l-app Blacksmith tikteb il-footer tagħha. Run bħal dan jieħu l-grupp ta’ concurrency tiegħu stess
  (`-metadata-edit-<run_id>`), u għalhekk ma jistax jikkanċella r-run reali fuq l-istess head, u kull job jinqabeż, inkluż
  `Merge integrity`. Ir-run jispiċċa bi `skipped`.

Event `edited` li ma jsemmi l-ebda bidla jħaddem kollox.

Job li jinqabeż jingħata isem mill-espressjoni `name:` tiegħu mhux evalwata, għalhekk kull job li l-check tiegħu
jinqara mill-konsumatur bl-isem (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) għandu isem espressjoni. Il-job maqbuż ta’ run ta’ editjar imbagħad
qatt ma jieħu l-isem meħtieġ, u l-check tar-run reali jibqa’ l-aktar ġdid b’dak l-isem għall-branch rules,
Mergify u omni-queue. Check maqbuż bl-isem meħtieġ jinqara bħala passed mill-branch rules u bħala failed minn
Mergify, u dan neħħa #18961 mill-queue f’okkażjoni waħda (2026-11-04).
omni-queue ma tippermettix li run li spiċċa bi `skipped` jieħu post ir-runs reali
fuq dak il-head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Il-kuntratt huwa ffissat minn `tests/unit/ci-mergify-candidate.test.mjs` u
`tests/unit/merge-queue/workflows.test.mjs`.

### Evidenza miżmuma fir-reducer tal-aċċettazzjoni

`scripts/quality/validate-release-acceptance.mjs` inaqqas plan ipprovdut u l-manifests tiegħu; ma jistabbilixxix li
l-plan ikopri l-pipeline sħiħa tar-release. Ir-rapporti tiegħu jistabbilixxu b’mod espliċitu
`releaseAcceptance: false`, anke meta dak il-plan ikun `VERIFIED`. Il-workflow `release-acceptance.yml` għadu
juża shadow fixtures, mhux receipts reali tal-build, tal-package, tal-boot jew tal-promotion.

Is-CLI teħtieġ `--evidence-root` biex tivverifika evidenza miżmuma. Il-fajls jiġu solvuti bħala
`<evidence-root>/<artifact_id>/<member>` u jiġu hashjati bħala SHA-256. Rekord PASS mingħajr evidenza,
fajl nieqes jew mibdul, path mhux sikur jew symlink jipprevjeni l-verifika. Fajls nieqsa mhumiex ekwivalenti
għal logs vojta ta’ suċċess. Il-kontrolli eżistenti ta’ SHA/run/attempt jibqgħu indipendenti: bytes li jaqblu
ma jistgħux isalvaw receipt skadut. L-integrità tal-fajl mhijiex prova tal-awtentiċità tal-eżekuzzjoni jew
tal-promozzjoni tal-artifact.

### Inventarju tal-iscan statiku

L-inventarju versioned tal-aliases ta’ npm u s-sħubija fl-iscan statiku jinsabu f’
`config/quality/gate-manifest.json`. Ħaddem `npm run check:gate-manifest` biex tivvalida l-ismijiet tal-
iskripts u l-kmandi eżatti kontra `package.json`; żidiet, tneħħijiet u tibdil fil-kmandi jfallu kemm il-hook
lokali kif ukoll il-jobs tal-klassifikazzjoni tal-bidliet f’CI. Alias mhuwiex workflow job, istanza ta’ matrix jew
test case: dawn l-għaddijiet m’għandhomx jiġu ppreżentati bħala interkambjabbli.

Uża `npm run quality:scan -- --list` jew `npm run quality:scan:fast -- --list`
biex tispezzjona l-aliases magħżula mingħajr ma tesegwihom. Ir-runner isejjaħ l-entrypoint ta’ npm, għalhekk ir-runtime
tiegħu (inkluż Bun fejn ikun ikkonfigurat) jinżamm.
Il-manifest jirreġistra l-aliases barra minn dawk il-profili bħala invokati separatament, u
l-kmandi ta’ manutenzjoni huma pprojbiti fil-profili tal-iscan li jinqraw biss.

Dawn il-profili jkopru biss l-iscan statiku. Ma jiċċertifikawx testijiet tal-prodott,
coverage, packaging, checks esterni jew l-aċċettazzjoni sħiħa ta’ release ta’ kandidat.
L-ammissjoni tal-workflow tuża l-`config/quality/admission-policy.json` marbut u
`scripts/quality/admission-verdict.mjs`. Il-profili tar-release-observer jibqgħu separati;
ispezzjona l-checks u r-receipts applikabbli tagħhom b’mod indipendenti. Il-kmandi statiċi tal-observer sħiħ huma
ddikjarati f’`config/quality/release-green-static-profile.json`, inklużi
`audit:deps`, l-għażla tal-mutation-test u l-checks tat-traduzzjoni. Il-loader jivvalida l-kmandi ta’ npm kontra
package.json u d-dikjarazzjonijiet immudellati ta’ CI/Quality; jirrifjuta d-drift minflok ma jeżegwixxi tokens
tal-shell bħala argumenti. Output SKIP/INCOMPLETE meħtieġ mill-iskaner ma jistax jistabbilixxi PASS.
Il-profil jirreġistra l-esklużjonijiet esterni tiegħu u ma jissostitwixxix coverage ospitat, test matrices,
evidenza tal-package jew tad-deployment. L-inventarju fil-proża hawn taħt huwa referenza, mhux prova li gate
fil-fatt tħaddem.

L-iskripts jinsabu taħt `scripts/check/` (policy gates) u `scripts/quality/` (ratchet engine).
Is-sors tal-verità ta’ CI huwa `.github/workflows/ci.yml`.

### Fast-path tal-Release PR (`quality.yml`)

`.github/workflows/quality.yml` jikkumplimenta s- CI fuq PRs ta’ main/release, pushes lejn `main`,
dispatch u merge groups. Il-PRs jużaw verifiki veloċi ffiltrati skont il-paths. Il-build duplikat
diżattivat b’mod permanenti tneħħa; il-verifiki reali tal-build/package/boot jibqgħu fis-CI.
Is-suite tal-unitajiet u vitest jaħdmu biss fis-CI (`Unit Tests (N/16)` u `Vitest`).

| Job                                              | Scope                                                                                                                                          | Blocking           |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | PRs tad-dokumentazzjoni/kodiċi; referenzi tad-dokumentazzjoni tal-API u docs-all                                                               | Iva                |
| `Fast Quality Gates`                             | PRs tal-kodiċi; il-verifiki statiċi li ma jmexxi l-ebda job ta’ ci.yml, new-code ratchets, TS7 ratchet, testijiet ta’ aħwa minsija (ta’ parir) | Iva                |
| `Impacted unit tests (TIA shadow)`               | PRs tal-kodiċi; it-testijiet tal-unitajiet affettwati mill-bidla, bħala evidenza għal #8084 (barra minn `Gate / Quality`)                      | Le                 |
| `Merge integrity (changelog + generated skills)` | PRs mhux draft; sinkronizzazzjoni tal-changelog u tal-ħiliet iġġenerati                                                                        | Iva, inklużi forks |

#### Rapport dwar testijiet ta’ aħwa minsija

`npm run check:forgotten-sibling-tests` jaħdem bħala pass ta’ parir ta’ `Fast Quality Gates` u juża mill-ġdid
l-import resolver li jinsab wara l-mappa tal-impatt tat-testijiet.
Għal kull production module mibdul, jirrapporta ktajjen deterministiċi
`changed module/symbol -> static consumer -> candidate sibling test` meta t-test kandidat
ma jkunx preżenti fid-diff tal-pull request. Is-sommarju Markdown u r-riżultat JSON jinżammu bħala
l-artifact tal-workflow `forgotten-sibling-tests` għall-kalibrazzjoni qabel kwalunkwe introduzzjoni ta’ blocking.

Il-barrel re-exports u d-dynamic imports huma biss dijanjostiċi tar-riżoluzzjoni; qatt ma joħolqu
sejba li timblokka. L-eċċezzjonijiet riveduti jinsabu f’
`config/quality/forgotten-sibling-allowlist.json`. Kull entrata trid issemmi l-consumer u t-test kandidat,
tagħti raġunament speċifiku, u tgħaqqad ma’ issue jew pull request fuq GitHub. L-entrati b’format ħażin
jagħmlu l-verifika tfalli b’mod magħluq. L-eċċezzjonijiet ma jistgħux irażżnu test kandidat imħassar jew diff
li jżid `.skip`/`.todo`; it-tnaqqis tal-asserzjonijiet u masking ieħor jibqgħu taħt ir-responsabbiltà tal-gate
`check:test-masking`, li jimblokka b’mod indipendenti.

### Job: `lint`

Jaħdem għall-bidliet fil-kodiċi fi PRs ammessi lejn `main` jew `release/**`. Jipprevjeni l-merge meta jfalli.

| Skript (`npm run ...`)            | Jivvalida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Imblukkar                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Il-verżjoni ta' Node.js tinsab fil-medda appoġġata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Iva                                          |
| `check:cycles`                    | Importazzjonijiet ċirkolari fil-`src/` + `open-sse/` kollha (ibbażati fuq AST, bil-`paths` ta' tsconfig riżolti). L-eżekuzzjoni bare toħroġ b'1 kull meta jeżisti kwalunkwe ċiklu (fail-closed minn #15281) u telenka l-SCCs. `check:cycles:ratchet` (dak li jħaddem CI) jimblokka meta l-għadd jaqbeż il-limitu `metrics.cycles` f'`quality-baseline.json` — bħalissa 14, `direction: down`, għalhekk jista' jonqos biss (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Iva (ratchet)                                |
| `check:boundary`                  | L-akkoppjament `open-sse → src`: importazzjonijiet uniċi minn fajl għal fajl mill-engine lejn l-app (`scripts/quality/measure-boundary.mjs`; il-lista tal-edges hija l-backlog tar-rimedjazzjoni tal-qsim tal-core/module tal-v4). L-eżekuzzjoni bare tipprovdi rapport konsultattiv (l-istess bħal `quality:boundary`). `check:boundary:ratchet` (dak li jħaddem CI, inkluż fil-loop tar-ratchet tal-fast-gates ta' `quality.yml`) jimblokka meta l-għadd jaqbeż il-limitu `metrics.boundaryOpenSseToSrc` f'`quality-baseline.json` — inizjalizzat għal 771, imkejjel, `direction: down`; `--update` inaqqsu biss; relattiv għall-base fuq il-PRs (`--base-ref`, ara hawn taħt)                                                                                                                                                                                                                                                                                                                                                | Iva (ratchet)                                |
| `check:route-validation:t06`      | Skemi Zod preżenti fuq ir-rotot kollha (il-politika tat-Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Iva                                          |
| `check:any-budget:t11`            | L-għadd ta’ `@ts-expect-error // any` ma jaqbiżx il-baġit (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Iva                                          |
| `check:provider-consistency`      | Kull provider f’`providers.ts` għandu entrata korrispondenti f’`providerRegistry.ts` (u viċi versa, fi ħdan l-allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Iva                                          |
| `check:model-lifecycle`           | It-tliet tabelli tar-routing miżmuma manwalment jibqgħu konsistenti mal-istampa tal-lifecycle rreġistrata fir-repo (#11503): `FITNESS_TABLE` (`taskFitness.ts`) ma jagħtix punteġġ lil ebda ID irtirat li `REGISTRY` jista’ jidderieġi; kull mira ta’ `BUILT_IN_ALIASES` hija preżenti f’`REGISTRY` u assenti mill-istampa tal-IDs irtirati; kull ID irtirat li għadu f’`REGISTRY` jintbagħat ’il quddiem jew ikun elenkat f’`allowedRetiredInCatalog`; u l-ebda sors jew mira ta’ `DEFAULT_DEGRADATION_MAP` ma jidher irtirat f’dik l-istampa. Dan ma jippruvax li mudell bħalissa qed jiġi servut minn upstream attiv. Offline — iqabbel ma’ `config/quality/model-lifecycle.json`, li jiġi aġġornat manwalment permezz ta’ `npm run quality:refresh-model-lifecycle` (netwerk; mhux imqabbad maċ-CI). `allowedRetiredInCatalog` huwa ratchet għat-tnaqqis tal-problemi: żid entrata biss flimkien ma’ issue ta’ traċċar.                                                                                                     | Iva                                          |
| `check:fetch-targets`             | Kull `fetch("/api/...")` f’`src/` fuq in-naħa tal-klijent jirriżolvi għal `route.ts` reali                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Iva                                          |
| `check:deps`                      | Id-dipendenzi kollha li jistgħu jiġu installati permezz ta’ `npm install` fil-`package.json` kollha tar-repo jinsabu f’`dependency-allowlist.json`; pakketti ġodda mingħajr pinning jew slopsquatted jiġu mmarkati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Iva                                          |
| `audit:deps`                      | npm audit tal-ħames lockfiles indipendenti kollha (root, Electron, plugins ta’ OpenCode v1/v2 u provider). Avviżi ta’ severità għolja u kritika jimblukkaw pull request li jbiddel `package.json` jew `package-lock.json` ta’ dawk l-għeruq, kif ukoll kull run li ma tkunx PR (ir-Release-Green ta’ kull lejl jiftaħ base-red); pull requests oħra jirċievu twissija. Eċċezzjonijiet riveduti u b’data ta’ skadenza f’`config/quality/dependency-audit-exceptions.json` (maqsuma ma’ `check:vuln-ratchet`) jistgħu jkopru avviżi elenkati u mhux kritiċi ta’ pakkett li jintuża biss għall-iżvilupp; ara “Eċċezzjonijiet għall-avviżi tad-dipendenzi” hawn taħt. Audits neqsin jew falluti huma INCOMPLETE u jimblukkaw. Il-hashes tal-lock u r-rapporti skont l-ambitu jinżammu.                                                                                                                                                                                                                                              | Iva                                          |
| `check:lockfile`                  | Integrità ta’ `package-lock.json` — reġistru https, hashes tal-integrità, l-ebda override tal-host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Iva                                          |
| `check:licenses`                  | Lista ta’ liċenzji SPDX permessi għad-dipendenzi tal-produzzjoni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Iva                                          |
| `check:tracked-artifacts`         | L-ebda artifact tal-build / symlinks ta’ `node_modules` ikkommettjati (jitħaddem ukoll f’husky pre-commit; pre-push huwa intenzjonalment ħafif — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Iva                                          |
| `check:ai-attribution`            | L-ebda trailer `Co-Authored-By` ta’ AI/bot jew footer ta’ ġenerazzjoni bl-AI fil-commits, fit-titlu jew fil-kontenut tal-PR — Regola Iebsa #16 (fil-loop fast-gates ta’ `quality.yml` għal PR→`release/**` — jaqra l-payload tal-avveniment, ma jagħmel xejn barra mill-PRs — u pass limitat għall-PRs f’lint ta’ `ci.yml` għal PR→`main`; kif ukoll fil-hook `commit-msg` ta’ husky; ko-awturi umani permessi; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:vitest-exclusions`         | Kull esklużjoni ta’ Vitest issemmi issue ta’ traċċar u tidher f’`config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Iva                                          |
| `check:file-size`                 | Il-fajls tas-sors (`.ts`/`.tsx` f’`src/`, `open-sse/`, `electron/`, `bin/`) jibqgħu fil-limitu ta’ `cap` u l-fajls tat-test (`*.test.ts(x)`) fil-limitu ta’ `testCap`; il-fajls iffriżati f’`file-size-baseline.json` (`frozen` / `testFrozen`) m’għandhomx jikbru lil hinn mid-daqs irreġistrat tagħhom                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Iva                                          |
| `check:error-helper`              | It-tweġibiet ta’ żball fl-eżekuturi/handlers jużaw `buildErrorBody()` / `sanitizeErrorMessage()` (Regola Stretta #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Iva                                          |
| `check:migration-numbering`       | Ismijiet tal-fajls tal-migrazzjonijiet: is-serje l-antika `001`–`241` hija ffriżata u l-fajls il-ġodda huma `YYYYMMDDHHMMSS_<description>.sql`. Meta mqabbel mal-bażi tal-PR, jirrifjuta migrazzjoni mneħħija, waħda msemmija mill-ġdid mingħajr entrata ta’ kompatibbiltà, u waħda barra mill-ordni jew editjata li l-iskema finali tagħha ma tkunx kommutattiva. Jitħaddem ukoll fil-hook husky ta’ pre-commit meta l-commit jinkludi fajl taħt `src/lib/db/migrations/` (ismijiet, duplikati u s-serje ffriżata biss; it-tqabbil mal-bażi jibqa’ f’CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:public-creds`              | L-ebda `client_id`/`client_secret` litterali ta’ OAuth jew ċwievet Web ta’ Firebase barra minn `publicCreds.ts` (Regola Stretta #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Iva                                          |
| `check:db-rules`                  | L-ebda SQL mhux ipproċessat barra mill-moduli ta’ `src/lib/db/`; l-ebda importazzjonijiet barrel minn `localDb.ts` (Regoli Stretti #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Iva                                          |
| `check:known-symbols`             | L-eżekuturi tal-provider, l-istrateġiji tar-routing u t-tradutturi rreġistrati fit-tabelli tad-dispatch tagħhom jaqblu mal-fajls fuq id-diska — l-ebda simbolu orfni jew mhux iddikjarat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Iva                                          |
| `check:route-guard-membership`    | Kull rotta li tniedi proċess sussidjarju hija kklassifikata minn `isLocalOnlyPath()` (Regoli Stretti #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Iva                                          |
| `check:test-discovery`            | Kull fajl `*.test.ts` / `*.spec.ts` fir-repo jinġabar minn tal-inqas test runner wieħed (ratchet: il-lista ta’ fajls orfni f’`test-discovery-baseline.json` tista’ tonqos biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Iva                                          |
| `check:test-tla-order`            | L-ebda fajl `node:test` taħt `tests/unit` ma jirreġistra test, jilħaq `await` fil-livell ta’ fuq, u mbagħad jirreġistra aktar (#18045; ratchet: `test-tla-order-allowlist.json` tista’ tonqos biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Iva                                          |
| `check:agent-skills-sync`         | L-artifatti ġġenerati tal-agent-skills jaqblu mal-katalgu tas-sors tagħhom (l-ebda diverġenza). Il-mod tar-rilaxx jiċċekkja kull skill; PR ta’ karatteristika (mod `pr`) jiċċekkja biss il-ħiliet li t-test ġġenerat tagħhom jiġi editjat — ara [Fajls iġġenerati u bażijiet derivati](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:provider-asset-provenance` | Il-logos/assets tal-provider għandhom entrata rreġistrata tal-provenjenza                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | Il-fajls tal-konfigurazzjoni JSON jiġu analizzati u jissodisfaw ir-regoli tal-lint tar-repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `typecheck:core`                  | Kumpilazzjoni ta’ TypeScript mingħajr żbalji (twissijiet konsultattivi biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Iva                                          |
| `typecheck:noimplicit:core`       | `noImplicitAny` strett — maħsub għall-ġejjieni; ħafna call sites eżistenti minn qabel għad għandhom bżonn annotazzjonijiet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **Konsultattiv** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitat għal `src/app/(dashboard)/**` (#7033) — l-allowlist ikkurata ta’ 27 fajl ta’ `typecheck:core` ma tinkludi l-ebda dashboard TSX, u `next build` qatt ma jwettaq type-checking fuqu lanqas (`next.config.mjs` jistabbilixxi `ignoreBuildErrors: true`), għalhekk rigressjonijiet ta’ identifikaturi orfni hemmhekk (#6625/#6909) ma kinux jidhru fis-CI. Jagħmel differenzi kontra baseline ffriżat għal kull fajl/kodiċi TS (`config/quality/dashboard-typecheck-baseline.json`, bl-istess mudell ta’ infurzar skadut bħal `check:known-symbols`) — żbalji ĠODDA biss lil hinn mill-għadd fil-baseline ifallu l-gate; naqqas il-livell b’`--update` meta jiġi rranġat żball eżistenti minn qabel.                                                                                                                                                                                                                                                                                                                  | Iva                                          |
| `check:build-typecheck`           | Type check tal-produzzjoni tal-app kollha fuq `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), li ma jiġix kopert mill-allowlist ta’ 27 fajl ta’ `typecheck:core` u lanqas mill-gate tad-dashboard. Jagħmel differenzi kontra `config/quality/build-typecheck-baseline.json`; għadd ġdid jew ogħla għal kull par (fajl, kodiċi) ifalli, filwaqt li għadd aktar baxx jitolbok tnaqqas il-livell. `--update` jirrifjuta meta r-run ikun fih par ġdid jew ogħla sakemm ma jingħatax `--force-regressions`, u jirrifjuta fajl li jkun għadu kif ġie sieket sakemm ma jingħatax `--force-nocheck`, għalhekk it-twessigħ tal-baseline biex tikseb riżultat aħdar u l-għoti ta’ silenzju permanenti huma żewġ azzjonijiet intenzjonati separati. `--force` waħdu jiġi rrifjutat. Jiskannja wkoll l-ambitu tal-build għal `@ts-nocheck` kontra `config/quality/ts-nocheck-baseline.json`, għax fajl li jużah ma jirrapporta l-ebda dijanjostika u inkella jkun inviżibbli għal kull gate. | Iva                                          |

#### Żewġ programmi ta’ typecheck jagħtu tweġibiet differenti

`typecheck:core` u `check:build-typecheck` jikkompilaw programmi differenti taħt għażliet
differenti, u l-istess fajl jista’ jkun nadif f’wieħed u mimli żbalji fl-ieħor.

`tsconfig.build.json` jistabbilixxi `"strict": false`, għalhekk `noImplicitAny` huwa mitfi. Il-konfigurazzjoni
tal-core tikkompila allowlist ikkurata ta’ 27 fajl b’għażliet aktar stretti u ssegwi l-grafu tal-importazzjonijiet
ta’ kull entrata, għalhekk fajls li qatt ma jidhru fil-programm tal-build xorta jiġu ċċekkjati hemmhekk.

Il-konsegwenza hija importanti meta tiġġudika jekk fajl huwiex typed: **zero dijanjostiċi
taħt `check:build-typecheck` ma jfissirx żero**. It-tneħħija ta’ `@ts-nocheck` minn 26
fajl uriet li 23 minnhom kienu nodfa fil-programm tal-build; sittax minn dawn żvelaw madwar
120 żball ta’ implicit-any f’dak strett. Iċċekkja t-tnejn qabel tgħid li fajl huwa nadif.

### Job: `quality-gate`

Jibda wara `lint` (jaqra r-rapport ESLint tal-job), b’mod parallel mal-frammenti tal-unit tests u
`test-coverage`: ma jistennewx il-coverage. Jimblokka l-merge meta jfalli.

| Script                       | Jivvalida                                                                                                                                                                                                         | Imblukkar                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Jiġġenera `quality-metrics.json` (għadd ta’ twissijiet/żbalji ta’ ESLint mir-rapport tal-proċess lint, kopertura tal-UI ta’ OpenAPI u i18n; l-ebda rapport ta’ kopertura f’dan il-proċess)                        | Iva (upstream ta’ ratchet) |
| `quality:ratchet`            | Kull metrika f’`quality-baseline.json` minbarra `coverage.*` ma marritx lura (`--allow-missing --except coverage.`; it-twissijiet ta’ ESLint ≤ baseline)                                                          | Iva                        |
| `check:duplication`          | Id-duplikazzjoni tal-kodiċi (jscpd@4) ma taqbiżx il-baseline f’`quality-baseline.json`                                                                                                                            | Iva                        |
| `check:complexity`           | Il-kumplessità ċiklomattika fil-livell tal-fajl ma taqbiżx il-limitu (il-`complexity` tal-qalba ta’ ESLint + `max-lines-per-function`)                                                                            | Iva                        |
| `check:cognitive-complexity` | Ratchet tal-kumplessità konjittiva (`eslint-plugin-sonarjs`) — pass separat ta’ ESLint; CI jħaddem it-tnejn magħqudin bħala l-pass uniku `check:complexity-ratchets`                                              | Iva                        |
| `check:dead-code`            | Ir-ratchet tal-esports/fajls mhux użati (knip) ma jmurx lura meta mqabbel mal-baseline                                                                                                                            | Iva                        |
| `check:compression-budget`   | Baġit tal-benchmark tal-kompressjoni — il-livelli minimi tal-iffrankar tat-tokens għal kull engine ma għandhomx imorru lura                                                                                       | Iva                        |
| `check:type-coverage`        | Ir-ratchet tal-perċentwal tat-tipi (`type-coverage`) ma jmurx lura; fil-biċċa l-kbira jinkludi `typecheck:noimplicit:core`                                                                                        | Iva                        |
| `check:codeql-ratchet`       | L-għadd ta’ twissijiet miftuħa ta’ CodeQL ma jmurx lura (jinqara permezz ta’ `gh api`; jinqabeż b’mod sikur mingħajr token) — għall-frekwenza tal-aġġornament u l-trigger manwali: ara “CodeQL ratchet” hawn taħt | Iva                        |
| `check:type-scale-ratchet`   | Skala tat-tipi tal-Kit: id-daqsijiet taħt 12 px u `font-bold` f’`src/` biss jonqsu (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ukoll fil-hook ta’ pre-commit                                                 | Iva                        |

#### Ir-ratchet tal-kopertura jaħdem f’`test-coverage`

Il-metriċi `coverage.*` ta’ `quality-baseline.json` ma jiġux iġġudikati f’`quality-gate`. Il-proċess
`test-coverage` (“Coverage”) jiġġudikahom hu stess, eżatt wara l-pass li jibni r-rapport magħqud
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` iżomm il-metriċi li isimhom jibda bil-prefix, filwaqt li `--except <prefix>`
  iżomm kull metrika oħra (`scripts/quality/lib/metric-filter.mjs`). B’`--only coverage.`
  il-ġabra taqra s-sommarju tal-kopertura u xejn iktar: l-ebda mixja ta’ ESLint u l-ebda artefatt
  ta’ lint, għalhekk `test-coverage` ma jiddependix minn `lint`.
- It-tħaddim f’`test-coverage` huwa strett: m’għandux `--allow-missing`, għalhekk metrika `coverage.*` tal-baseline
  li r-rapport ma jġorrx tfalli l-proċess. Filtru li jagħżel l-ebda metrika tal-baseline
  (żball fit-tip tal-prefix) joħroġ 2 minflok jgħaddi b’żero metriċi.
- Kull metrika tal-baseline tiġi ġġudikata minn eżatt wieħed miż-żewġ proċessi;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` jaqra l-baseline u `ci.yml` u
  ifalli meta ż-żewġ partijiet jikkoinċidu jew iħallu metrika barra.

Għaliex il-qsim: `quality-gate` qabel kien jistenna `test-coverage` biss biex jaqra s-sommarju
tal-kopertura, u dan poġġa l-proċess kollu fl-aħħar tal-mogħdija kritika taċ-CI; il-`--allow-missing`
tiegħu biddel rapport tal-kopertura nieqes f’rata ta’ kopertura maqbuża. Ir-ratchets deterministiċi
issa jaħdmu skont dak li jiġri fil-frammenti tal-unit tests jew fil-proċess tal-kopertura. Regressjoni
fil-kopertura tfalli l-proċess `test-coverage` (il-kontroll “Coverage”), u mhux iktar “Quality Ratchet”.

#### Kopertura tal-unit tests: magħquda għal kull shard

Kull shard ta’ `test-unit` jgħaqqad il-kopertura V8 mhux ipproċessata tiegħu stess, u `test-coverage` jgħaqqad is-16-il
riżultat fir-rapport li jiddeċiedi. F’kull avveniment (pull request, push, kandidat ta’ omni-queue,
`merge_group`, dispatch):

- kull shard iħaddem is-suite b’kopertura V8 mhux ipproċessata, jissiġillaha (`prepare-v8-coverage.mjs pack`),
  jgħaqqad l-artefatt issiġillat f’agregat parzjali wieħed (`prepare-v8-coverage.mjs merge-shard`,
  bl-ammissjoni, il-verifika u l-fold li juża `prepare`) u jtellgħu bħala
  `coverage-partial-<attempt>-<shard>`. Il-parzjali jġorr il-manifest mhux ipproċessat issiġillat li minnu
  ġie ffurmat (`pack-manifest.json`, byte għal byte). Shard aħdar ma jtella’ xejn iktar; shard aħmar
  xorta jtella’ l-fajls mhux ipproċessati tiegħu bħala `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` jagħżel il-produttur ta’ kull shard permezz ta’ `select-v8-coverage.mjs <receipt> 16
partial` (l-aħħar tentattiv tax-shard, b’suċċess, bil-passi tal-ippakkjar, l-għaqda u t-tlugħ kompluti:
  ir-regola li segwew l-artefatti mhux ipproċessati, skont il-politika ta’ riċevuta tiegħu stess
  `v8-shard-partial-provenance-v1`), iniżżel dawn is-16-il parzjali skont l-ID tal-artefatt, jgħaqqadhom
  (`prepare-v8-coverage.mjs combine`) u jirrendi r-rapport c8 bil-limiti u bir-ratchet tal-kopertura ta’ hawn fuq.

Ifalli b’mod magħluq. `combine` iwaqqaf ix-xogħol qabel ma jaħdem c8 meta partial ikun nieqes, ikun ta’ tentattiv, run jew kandidat ieħor, ikun ġie mibdul (il-hash ippakkjat jew dak mhux maħdum tiegħu), ikun artefatt mhux maħdum taħt isem ta’ partial, ma jkunx wieħed magħżul mir-riċevuta, ikun ġie magħqud taħt għerq ta’ checkout differenti minn tal-oħrajn, jew jiddikjara inputs mhux maħduma, bytes jew sorsi tal-kandidat differenti mill-manifest issiġillat li jġorr. `prepare` u `merge-shard` jirrifjutaw partial taħt isem ta’ artefatt mhux maħdum, u kull shard mistenni jrid iġib coverage instrumentata. Il-verifika kontra l-manifest issiġillat hija dikjarattiva: tipprova li l-partial u l-manifest li jġorr jaqblu, mhux li l-partial inħadem minn dawk il-fajls mhux maħduma, għalhekk partial iffalsifikat u ssiġillat mill-ġdid b’manifest li jaqbel jgħaddi, bħalma għadda qabel artefatt mhux maħdum iffalsifikat. `tests/unit/build/v8-shard-partials.test.mjs` u
`tests/unit/build/v8-partial-selection.test.mjs` jiffissaw ir-rifjuti;
`tests/unit/build/ci-coverage-per-shard.test.mjs` jiffissa l-workflow u jħaddem il-passi tiegħu minn tarf sa tarf.

Imkejjel fuq ir-runs reali (46251359087 u 46277472990): partial jiżen 25–29 MB, filwaqt li l-artefatt mhux maħdum tax-shard kien jiżen 2.6–2.8 GB. Shard jieħu 40–70 s aktar: `merge-shard` jieħu 55–90 s u t-tlugħ mhux maħdum li jieħu postu kien jieħu 15–26 s. L-aktar shard bil-mod imkejjel bil-merge inkluż ħa 27.8 minuta, madwar 7 inqas mil-limitu ta’ `test-unit` ta’ 35 (f’kull event). Il-pass tal-merge għandu żewġ limiti massimi, għalhekk merge imwaħħal ifalli l-pass u x-shard xorta jżomm il-fajls mhux maħduma tiegħu: il-kmand jaħdem taħt `timeout --kill-after=30s 300` ġewwa l-shell tax-xogħol, u `timeout-minutes` ta’ 6 minuti tal-pass jibqa’ l-backstop tal-aġent tar-runner. Il-limitu tal-aġent waħdu ma nqalax meta shard 3 tal-kandidat b156 baqa’ mdendel (job 142010779551, ikkanċellat fil-limitu tax-xogħol 30 minuta wara). Il-heap tiegħu huwa 2048 MB għal kull iżolat ta’ V8: il-thread prinċipali u sa 4 threads ta’ verifika jibqgħu ġewwa s-16 GB tar-runner, fejn 8192 MB kull wieħed kienu jippermettu 40 GB. Il-ħin jerġa’ jinkiseb f’`test-coverage`: ma jibqax iniżżel l-artefatti mhux maħduma (126–259 s; 211 MB ta’ partials minflok 21.8 GB), ma jibqax jeħles id-diska tar-runner l-ewwel (52–147 s; runner ospitat kellu 87 GB ħielsa qabel ma ħadem dak il-pass), u ma jibqax jagħmel il-fold mhux maħdum, li kien jagħmel Merge + report + gate jieħdu 711–764 s; `combine` ħa 26–29 s.

**Bidla waħda fin-numri.** Il-fold għal kull shard jaqbel mal-fold sħiħ ta’ kull input mhux maħdum fuq l-għadd tal-eżekuzzjonijiet f’kull offset ta’ kull funzjoni (qabblu 87,079 funzjoni f’dik ir-run, u l-ebda waħda ma kellha għadd differenti), u l-istess fuq statements, lines u functions, li kienu identiċi. Ma jaqbilx fuq kif il-firxiet biswit xulxin jiġu nnewwsa: il-librerija tal-merge tgħaqqad firxiet biswit xulxin b’għadd ugwali f’kull pass, għalhekk in-newwsa tiddependi mill-ordni li fiha jaslu l-kampjuni, u c8 jgħodd branch wieħed għal kull firxa. F’dik ir-run il-fold għal kull shard għadd 1,360 branch koperti aktar u 1,359 branch aktar b’mod totali: 84.86% saru 84.93% (+0.07 point). Hija bidla ta’ darba fil-metodu, mhux storbju: l-ordni mill-ġdid tal-istess inputs tal-fold sħiħ ċaqlaq l-għadd tal-branches b’massimu ta’ 5 f’10,838 fuq kampjun ta’ 159 fajl mhux maħdum. Ir-ratchet tal-coverage ma jiċċaqlaqx minħabba dan: `coverage.branches` (baseline 65.08, direzzjoni ’l fuq) ifalli biss fuq tnaqqis, u `--require-tighten` huwa konsultattiv waqt li `_policy.requireTighten` huwa `false` (il-fażi tal-velocity). Il-baseline jerġa’ jitkejjel mir-release, qatt minn din il-bidla.

**Kif ġie deċiż is-switch.** Sa qabel is-switch, il-merge għal kull shard kien jaħdem shadow fuq pull requests, maġenb il-fold sħiħ, u `scripts/ci/compare-v8-coverage-shadow.mjs` kien iqabbel it-tnejn (artefatt `coverage-shadow-compare`, miżmum għal 14-il jum). `acceptable` tiegħu kien jeħtieġ ukoll li t-totali tal-branches jibqgħu fil-limitu tal-istorbju mkejjel tal-ordni (0.05% tar-referenza), li d-differenza fin-newwsa msemmija hawn fuq taqbeż b’mod inerenti, għalhekk il-kriterju tas-switch huwa `equivalent`: l-istess inputs, scripts, functions u source maps, l-istess għadd f’kull offset, u statements, lines u functions identiċi. Il-fold sħiħ
(`prepare`, li `select-v8-coverage.mjs` għadu jservi meta ma jingħata l-ebda tip) u t-tqabbil jibqgħu għall-użu lokali: agħmel fold tal-istess artefatti mhux maħduma ssiġillati biż-żewġ modi u qabbel.

**Limitu magħruf.** Partial ma jġorr l-ebda evidenza tat-trasformazzjoni, għalhekk `combine` ma jistax jipproġetta t-tqassim ta’ shard wieħed ta’ sors fuq ieħor: jirrifjuta minn qabel partials magħqudin taħt għeruq ta’ checkout differenti (`partial-checkout-roots-differ`). Runners ospitati jagħmlu checkout taħt path wieħed, għalhekk ix-shards hemmhekk qatt ma jkunu differenti. Il-varjabbli tar-repository li tibgħat ix-shards tat-test ta’ pull request lejn is-slots self-hosted (mitfija minn 2026-10-28) tħaddimhom taħt paths differenti: meta tinxtegħel, ix-xogħol Coverage ta’ kull pull request bħal dan ifalli b’dak ir-rifjut sakemm il-partials iġorru dik l-evidenza (`docs/ops/RUNNER_BOX.md`).

Każ wieħed huwa magħruf li jibdel l-għadd tal-eżekuzzjonijiet: kampjun fil-livell tal-funzjoni (mingħajr dettall tal-blokka) li jġorr għadd. V8 jirrapporta functions mingħajr dettall tal-blokka biss meta qatt ma ħadmu, u l-ebda waħda b’għadd ma dehret f’171 elf kampjun reali ta’ functions; il-merge inkrementali jżomm l-għadd tal-ewwel żewġ kampjuni bħal dawn, għalhekk ir-riżultat jiddependi minn liema kampjuni jiltaqgħu l-ewwel.

### Job: `quality-extended`

Job imħallat, mingħajr `continue-on-error` fil-livell tal-job: pass li jgħaddi `--ratchet` ifalli l-job fuq rigressjoni mkejla kontra `quality-baseline.json`. `check:circular-deps` biss u l-pass tal-installazzjoni tal-iskaner huma konsultattivi (`continue-on-error: true` fil-livell tal-pass). L-iskaners esterni jiġu installati permezz ta’ `gh release download`; `check:secrets` jaqbeż lilu nnifsu (exit 0) meta gitleaks ma jkunx preżenti, filwaqt li `check:vuln-ratchet`, `check:workflows` u `check:openapi-breaking` ifallu b’mod magħluq meta l-kejl tagħhom ikun nieqes.

| Skript                   | Jivvalida                                                                                                                                                                                                                 | Imblukkar                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `check:circular-deps`    | L-ebda dipendenza ċirkolari (dpdm)                                                                                                                                                                                        | **Konsultattiv**                                          |
| `check:bundle-size`      | Id-daqs tal-bundle ma jaqbiżx il-limitu; daqs li ma jistax jitkejjel iwassal ukoll għal falliment                                                                                                                         | **Imblukkar b'--ratchet**                                 |
| `check:secrets`          | Skannjar ta' sigrieti (gitleaks) — jinqabeż jekk il-binarju ma jkunx preżenti                                                                                                                                             | **Imblukkar b'--ratchet**                                 |
| `check:vuln-ratchet`     | Il-vulnerabbiltajiet tad-dipendenzi (osv-scanner) ma jmorrux lura — `--ratchet` ifalli bħala INCOMPLETE (exit 2) jekk ma jkunux ġew imkejla                                                                               | **Imblukkar b'--ratchet**                                 |
| `check:workflows`        | Lint tal-workflows (actionlint + zizmor); skanners neqsin/mkissrin, rapporti invalidi jew baseline ta' ratchet nieqes ifallu bħala INCOMPLETE. Ir-riżultati validi jsegwu l-politika magħżula ta' strict/advisory/ratchet | Eżekuzzjoni meħtieġa; imblukkar ta' zizmor ratchet fis-CI |
| `check:openapi-breaking` | Kuntratt tal-API pubblika kontra commits tal-avvenimenti mwaħħla (merge-base tal-PR, push qabel, bażi tal-merge-group; checkout skedat/manwali tal-ewwel parent); kejl meħtieġ ifalli b'mod magħluq                       | **Imblukkar b'--ratchet**                                 |

### Job: `docs-sync-strict`

Jitħaddem għal bidliet fid-dokumentazzjoni jew fil-kodiċi fi PRs ammessi lejn `main` jew `release/**`. Jimblokka l-merge meta jfalli.  
Il-job `docs-gates` f'`quality.yml` iħaddem ukoll `check:docs-all` għal dawn il-bidliet.

| Skript                         | Jivvalida                                                                                                                                                                                                   | Imblukkar                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `check:docs-all`               | Meta-gate li jħaddem is-6 sub-gates hawn taħt b'mod sekwenzjali                                                                                                                                             | Iva                                 |
| ↳ `check:docs-sync`            | Il-konsistenza tal-verżjoni ta' CHANGELOG u OpenAPI, mirja stretti ta' `llm.txt` meta l-PR jeditja l-għerq, u kontrolli sħaħ tal-mirja fil-modalità ta' release                                             | Iva                                 |
| ↳ `check:docs-counts`          | Għadd fil-proża (għadd ta' providers, għadd ta' migrazzjonijiet, eċċ.). Żewġ modi: `pr` fuq PRs ta' karatteristiċi, `release` x'imkien ieħor — ara "Valuri derivati" hawn taħt                              | Iva                                 |
| ↳ `check:env-doc-sync`         | Kull varjabbli tal-ambjent f'`.env.example` hija dokumentata f'tabella tad-dokumentazzjoni, u viċi versa                                                                                                    | Iva                                 |
| ↳ `check:deprecated-versions`  | Jindika verżjonijiet attribwiti b'mod espliċitu lil OmniRoute (3.6.x u qabel). Jinjora d-dati.                                                                                                              | Biss b'`--strict`                   |
| ↳ `check:doc-links`            | Il-links interni tal-markdown fid-dokumentazzjoni jwasslu għal fajls reali (forma `[text]`/`(path)`)                                                                                                        | Iva                                 |
| ↳ `check:fabricated-docs`      | Rotot, varjabbli tal-ambjent, kmandi CLI, ismijiet ta' hooks, u paths tal-fajls imsemmija fid-dokumentazzjoni jeżistu fil-codebase. Gate iebes permezz ta' `--strict`; ifalli b'mod artab mingħajr il-flag. | Iva (permezz ta' `--strict` fis-CI) |
| `check:cli-i18n`               | Iċ-ċwievet `t()` tal-CLI jeżistu f'`bin/cli/locales/en.json` (iż-żewġ modi); il-parità ta' pt-BR / zh-CN / zh-TW ma' `en.json` fil-modalità ta' release biss                                                | Iva                                 |
| `check:openapi-coverage`       | L-ispeċifikazzjoni OpenAPI tkopri mill-inqas limitu minimu ratcheted ta' rotot reali                                                                                                                        | Iva                                 |
| `check:openapi-security-tiers` | L-annotazzjonijiet tal-livelli tas-sigurtà f'`openapi.yaml` huma konsistenti mal-klassifikazzjonijiet ta' `routeGuard.ts`                                                                                   | **Konsultattiv**                    |
| `check:openapi-routes`         | Kull path f'`openapi.yaml` iwassal għal `route.ts` reali (kontra l-alluċinazzjonijiet)                                                                                                                      | Iva                                 |
| `check:docs-symbols`           | Kull referenza `/api/...` f'`docs/**/*.md` twassal għal `route.ts` reali (kontra l-alluċinazzjonijiet)                                                                                                      | Iva                                 |
| `i18n translation drift`       | Il-mirja ta' `docs/i18n/**` kontra `.i18n-state.json` — konsultattiv fuq il-PRs (il-mirja jiġu aġġornati mill-mewġa tat-traduzzjoni), strett fuq push u kull lejl                                           | **Konsultattiv** fuq il-PRs         |

#### Il-mirja tat-traduzzjoni huma fajls derivati (modalità PR kontra modalità release)

Il-mewġa tat-traduzzjoni (`docs/i18n-*` / `chore/i18n-*`, inkluż
`i18n-mirror-refresh.yml` skedat) u t-tiġdid tar-rilaxx jerġgħu jiktbu l-mirja tradotti u `.i18n-state.json`.
PRs tal-karatteristiċi li jbiddlu l-għerq `llm.txt` jikkommettu wkoll il-kopji mekkaniċi tiegħu. Il-gates tal-mirja
isolvu l-mod tagħhom permezz ta’ `scripts/check/lib/gateMode.mjs` f’din l-ordni: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, imbagħad l-avveniment ta’ Actions. It-tħaddim lokali juża `release` bħala default.

- `check:docs-sync` iħaddem kull kontroll fil-mod ta’ rilaxx. Il-mod PR jikkontrolla l-verżjonijiet ta’ package.json/OpenAPI,
  l-intestaturi tal-għerq CHANGELOG u d-dokumenti sostitwiti. Fergħa head iddikjarata bħala kittieb tat-traduzzjonijiet f’`config/quality/derived-paths/*.json` tħaddem iż-żewġ kontrolli tal-mirja b’mod strett. PR li jeditja
  `llm.txt` jew il-kopji tiegħu jħaddem il-kontroll strett ta’ `llm.txt`, u PR li jeditja l-mirja tradotti ta’ CHANGELOG
  jħaddem il-kontroll strett ta’ CHANGELOG. Iż-żewġ jobs tad-dokumenti jużaw l-ewwel parent tal-merge commit tal-PR ta’ Actions
  bħala l-bażi tad-diff. Meta PR jibdel l-għerq `llm.txt`, ħaddem
  `node scripts/i18n/sync-llm-mirrors.mjs` u kkommetta l-output tiegħu flimkien mal-bidla tal-għerq. Għal PRs oħra,
  il-kontroll tal-konsistenza jittollera drift ereditat ta’ `llm.txt` meta kull mera teżisti,
  iżomm is-separatur `---` tiegħu u jkun fih jew il-korp tal-għerq jew il-korp komuni għall-biċċa l-kbira tal-mirja.
- `check:pr-derived-paths` jippermetti dawn il-kopji mekkaniċi flimkien ma’ bidla fl-għerq `llm.txt` meta l-kopji kkommettati jaqblu mal-output tal-kopjatur mill-verżjonijiet bażi, inklużi l-intestaturi tal-lokal. Traduzzjonijiet oħra jsegwu r-regoli eżistenti tal-familji derivati.
- Il-hook ta’ pre-commit iħaddem `check-docs-sync.mjs --mode=pr` minħabba li tħaddim lokali sempliċi juża l-mod ta’ rilaxx bħala default, fejn mera skaduta ereditata mill-bażi timblokka kull commit sussegwenti sakemm titħaddem il-mewġa tat-traduzzjoni. L-istess regola tapplika għal kwalunkwe gate konxju tal-mod imħaddem minn hook ta’ Husky, bil-hook jgħaddi `--mode=pr` u t-tħaddim fil-mod ta’ rilaxx jipprovdi l-verdetti stretti.
- Testijiet unità tal-kontenut tal-mirja (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — il-mod ta’ rilaxx jivverifika kull lokal. Il-mod PR jivverifika biss il-mirja li huma
  kurrenti mas-sors bl-Ingliż skont `.i18n-state.json` (hash tal-fajl kollu, jew il-hash irreġistrat
  tas-sezzjoni li tittestja t-test) u jaqbeż dawk skaduti b’raġuni. Il-kontrolli tal-provenjenza ta’ `target_hash` jitħaddmu
  għal kull lokal fiż-żewġ modi. Il-freskezza hija għal kull sezzjoni `## `,
  l-unità `run-translation.mjs` tikkalkula l-hash; sezzjoni twila (l-inventarju tal-gates ta’ dan il-fajl
  huwa madwar nofsu) tfisser li kwalunkwe editjar fiha jħalli dawk il-mirja skaduti, u l-asserzjonijiet tagħhom fil-mod PR jinqabżu
  sal-mewġa li jmiss. Anchor li s-sors bl-Ingliż ma jibqax fih jerġa’ lura għat-tqabbil tal-fajl kollu.
- `i18n translation drift` — konsultattiv fuq il-PRs, strett fuq push, kull lejl u fil-qtugħ tar-rilaxx, sabiex
  mera skaduta ma tkunx tista’ tiġi rilaxxata.

`scripts/i18n/sync-llm-mirrors.mjs` (esportat ukoll bħala `syncLlmMirrors()`, b’`--dry-run`)
jerġa’ jikteb il-mirja ta’ `llm.txt` fil-PR li jibdel is-sors tagħhom. It-tiġdid tar-rilaxx, il-mewġa tat-traduzzjoni u l-`i18n-mirror-refresh.yml` skedat iħaddmuh ukoll. It-tiġdid skedat jidentifika d-drift ereditat permezz ta’ dry run u jissinkronizza l-kopji qabel `check:docs-all`.

It-tnax-il SVG tal-README taħt `docs/diagrams/` huma ġġenerati (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` jerġa’ jiġġenera kollha). Kull wieħed għandu test unità ta’ tqabbil byte b’byte
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) li jfalli meta l-fajl kkommettAT ikun skadut fil-mod ta’ rilaxx; fi PR,
`check:generated-artifacts` jevalwa SVG li l-PR jeditja u d-drift tal-bażi jitħalla għat-tiġdid tar-rilaxx (ara [Fajls ġġenerati u bażijiet derivati miktuba fir-rilaxx](#generated-files-and-derived-baselines-written-at-release)) — u `check:docs-counts` jaqra n-numri kanoniċi min-nodi `<text>` tagħhom — u għalhekk il-pass tal-outlining iżomm kull string outline f’test bħala `<text>` inviżibbli fil-fajl. Il-kontroll tan-numri kanoniċi tal-SVG jaqra l-fajls elenkati f’`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, flimkien ma’ `public/images/tier-flow-dark.svg` u `tier-flow-light.svg`; it-talbiet ta’
free-forever, catalog-entry, recurring-pool u scoring-factors jaqraw ukoll
`promise-pillars.svg`, `free-tier-budget.svg` u `strategies-grid.svg`. L-għadd li dawn
il-ġeneraturi jpinġu (it-total tal-fornituri, l-għodod MCP, l-istrateġiji ta’ routing, il-fornituri free-forever, …) jiġi
mill-istampa tal-fatti `docs/reference/derived-facts.json` permezz ta’ `scripts/docs/readmeFacts.mjs`,
mhux minn literals, għalhekk il-ġenerazzjoni mill-ġdid ta’ dijagramma fuq kwalunkwe fergħa tirriproduċi l-fajl kkommettAT.
`free-tier-budget.svg` ipinġi r-ringieli tiegħu mill-istess stampa (`code.freeTierBudget`, is-sommarju tal-katalgu li jirreġistra l-probe tal-fatti), għalhekk bidla f’`FREE_MODEL_BUDGETS` tasal fuq il-card fit-tiġdid li jmiss minflok ma tħammar CI.

### Valuri derivati: il-modi tal-gate `pr` u `release`

PR ta’ karatteristika qatt ma jikteb valur li jiddependi mill-istat tal-bażi: l-għadd tal-fornituri, tal-migrazzjonijiet,
tal-għodod MCP u tal-istrateġiji, in-numri tal-SVG tal-README, u l-istampa tal-fatti. Pass wieħed jerġa’ jikkalkulahom kollha,
`npm run release:refresh-derived`, imħaddem mir-rilaxx u mill-PR ta’ tiġdid derivat ta’ kull lejl. Għalhekk **bejn ir-rilaxxi l-bażi tkun lura mill-kodiċi ħaj apposta**, u gate jew test li jqabbel is-siġra mal-kodiċi ħaj jispiċċa aħmar fuq kull PR wara li sibling ikun żied fornitur. Il-gates li jiġġudikaw il-valuri derivati għalhekk jitħaddmu f’wieħed minn żewġ modi,
solvuti minn `scripts/check/lib/gateMode.mjs` (l-ewwel qbil jirbaħ):

1. `--mode=pr|release` fuq il-linja tal-kmand;
2. il-varjabbli tal-ambjent `OMNIROUTE_GATE_MODE` (`pr` jew `release`);
3. awtomatikament, mill-avveniment ta’ GitHub Actions: `pull_request` li l-head tiegħu mhuwiex
   `release/v*`, `merge_group`, jew push lejn `omni-queue/**` → `pr`; kull ħaġa oħra (push, schedule,
   dispatch, il-PR tar-rilaxx `release/v* → main`, kwalunkwe tħaddim lokali) → `release`.

X’jonqos `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) f’kull modalità:

| Modalità  | Jonqos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Jeħtieġ il-fatti attwali |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `release` | Kull verifika, b’ugwaljanza stretta mal-fatti miġbura mis-siġra (l-imġiba li l-gate dejjem kellu): għadd, verżjoni, limitu minimu tal-kopertura jew numru SVG skadut huwa drift STRICT                                                                                                                                                                                                                                                                                                           | Iva                      |
| `pr`      | Jitqies biss dak li għamlet il-bidla, imqabbel mal-bażi tal-PR bl-istess estratturi tal-pretensjonijiet: (1) valur amministrat li ma kienx jeżisti fil-bażi għal dik il-verifika u dak il-fajl ("Il-PR editjat numru amministrat — irrestawra l-linja għat-test tal-bażi"); (2) pretensjoni meħtieġa li l-bażi kellha u li ntilef fil-head. L-invarjanti tal-kontenut li ma jeħtieġu l-ebda fatt jitħaddmu bħal fil-modalità release; il-verifiki esklussivi għar-rilaxx jiġu elenkati u maqbuża | Le                       |

Il-fajls tal-istruzzjonijiet tal-aġent ma fihom l-ebda għadd derivat: `AGENTS.md`, `llm.txt` (u l-kopji
tagħha `docs/i18n/*/llm.txt`), il-fork bs ta’ `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` u kull `skills/*/SKILL.md` jirreferu għas-sors
(pereżempju `ROUTING_STRATEGY_VALUES` f’`src/shared/constants/routingStrategies.ts`) u għal `npm run facts`
minflok. L-invarjanti "No derived counts (agent-instruction file …)" jonqos għadd hemmhekk (providers, migrazzjonijiet, għodod u scopes tal-MCP, strateġiji tar-routing, fatturi tal-punteġġ, pakketti tal-modalitajiet)
fiż-żewġ modalitajiet, għalhekk ir-refresh tar-rilaxx qatt ma jkollu jikteb mill-ġdid fajl tal-istruzzjonijiet.

Fil-modalità `pr`, il-fergħat tal-kittieba jistgħu jeditjaw valuri amministrati: `chore/derived-*` (il-PR
tar-refresh ta’ kull lejl), `release/v*`, u l-mewġiet tat-traduzzjoni `docs/i18n-*` u
`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Il-lottijiet tal-kju (`merge_group`, abbozzi
ta’ Mergify, `omni-queue/**`) ma jiġux iġġudikati mill-ġdid: huma jiġbru l-PRs li l-gate diġà ġġudika waħda waħda.

Kodiċijiet tal-ħruġ: `0` nadif · `1` drift STRICT (jew drift soft b’`--strict`) jew ksur ta’ valur
amministrat · `2` infrastruttura — il-fatti tal-kodiċi ma setgħux jinġabru (is-sonda tsx falliet jew
qabżet il-limitu taż-żmien; il-limitu taż-żmien huwa `OMNIROUTE_FACTS_TIMEOUT_MS`, b’mod awtomatiku 600000 ms) jew, fis-CI, il-bażi tad-diff tal-PR ma setgħetx tiġi solvuta. Ħruġ 2 qatt ma huwa diverġenza fid-dokumentazzjoni: erġa’ ħaddem il-job jew irranġa l-ambjent.

Fejn taħdem kull modalità:

| Fejn                                                                                                        | Modalità                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR tal-karatteristika — `ci.yml` job `docs-sync-strict`, pass "Docs accuracy" f’`quality.yml`               | `pr` (awtomatika); il-job jgħaddi l-bażi bħala `BASE_SHA` u jagħmel checkout b’`fetch-depth: 2`                                                                                                                       |
| Kandidati `merge_group`, `omni-queue/**`, u l-lista sħiħa tal-gates tal-merge train                         | `pr`                                                                                                                                                                                                                  |
| PR tar-rilaxx (`release/v* → main`), pushes, runs skedati u runs manwali                                    | `release`                                                                                                                                                                                                             |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                | L-oġġetti HARD jitħaddmu b’`OMNIROUTE_GATE_MODE=pr` ("il-bażi kkawżat il-ksur?"); l-oġġett DRIFT `derived-refresh` jitħaddem b’`npm run release:refresh-derived -- --check` (veduta stretta, qatt ma jiftaħ base-red) |
| Release (fażijiet 0a u 1 ta’ `/generate-release`; il-wiring tal-ħila huwa bidla separata approvata mis-sid) | `npm run release:refresh-derived` jikteb il-fajls derivati; il-kontrolli proprji tal-PR tar-rilaxx imbagħad jitħaddmu fil-modalità `release`                                                                          |
| `nightly-derived-refresh.yml` (kuljum, l-ogħla `release/vX.Y.Z`, jinqabeż waqt release-freeze)              | `npm run release:refresh-derived -- --profile=nightly`; meta jkun hemm differenza jżomm PR WIEĦED miftuħ minn `chore/derived-refresh`; qatt ma jagħmel merge                                                          |

Il-kmandi li hemm warajh:

- `npm run facts` jistampa kull numru derivat bħala JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` jistampa valur wieħed, filwaqt li `--snapshot` jaqra l-istampa commitjata minflok is-siġra live. Jirritorna 2 meta l-fatti ma jkunux jistgħu jinġabru.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) jerġa’ jikkalkula l-fajls derivati f’pass wieħed, f’din l-ordni (l-IDs tal-passi għal `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (l-istampa), `docker-pulls`, `numbers`
  (il-pjan ta’ kitba mill-ġdid tal-gate tal-għadd applikat għad-dokumentazzjoni, u mbagħad trasferit għall-mirrors tagħhom f’`docs/i18n/`),
  `readme-diagrams`, `skills` (`SKILL.md` iġġenerat), `e2e-timings` (jinqabeż sakemm is-siġra jkollha
  `syncE2eTimings`), `ui-keys` (ineħħi ċ-ċwievet li tneħħew minn `en.json` u, b’`--rewritten-since=<ref>` — b’mod awtomatiku `origin/main` — jerġa’ jpoġġi fil-kju l-valuri bl-Ingliż li nkiteb mill-ġdid mill-aħħar rilaxx; il-valuri jiġu tradotti fl-istess run mill-backend ikkonfigurat fl-ambjent jew f’`.env` (`OMNIROUTE_TRANSLATION_*`, jinqraw biss dawk iċ-ċwievet) jew mill-magna ta’ Google. Mingħajr backend ma jikteb qatt markers `__MISSING__`: il-profil tar-rilaxx ifalli, il-nightly jaqbeż iċ-ċwievet, u `--allow-untranslated` jiktebhom apposta), `llm-mirrors` u `verify-generated` (wara kitba, `check:generated-artifacts`
  u `check:agent-skills-sync` fil-modalità tar-rilaxx iridu jgħaddu; jinqabżu f’`--check` u meta `--only`
  iħallih barra; falliment jirritorna 2). Il-pass `changelog` huwa opt-in (`--with-changelog`, għall-profil tar-rilaxx biss). `--profile=nightly`
  qatt ma jibdel pretensjoni ta’ verżjoni. B’`-- --check` ma jikteb xejn u jirritorna 1 meta xi fajl
  jinbidel jew meta valur amministrat ikun jeħtieġ editjar manwali (jelenka t-tnejn); jirritorna 2 meta jkun hemm falliment fl-infrastruttura. `--json` jistampa r-riżultat bħala JSON. Il-pass `docker-pulls` jiġbor l-għadd ta’ pulls ta’ `diegosouzapw/omniroute` u `cheaperinference/omniroute` fuq Docker Hub u jikteb il-badge ifformattjat f’`docs/badges/docker-pulls.json`. Il-pass jinqabeż f’`--check`, u l-aġġornament ikompli bil-fajl tal-badge eżistenti intatt jekk tfalli talba lil Docker Hub.
- `docs/reference/derived-facts.json` hija l-istampa tal-fatti li ntużat fl-aħħar aġġornament. L-aġġornament biss jiktebha. Il-ġeneraturi tal-SVG tar-README jaqrawha, u t-testijiet unit tal-PR iqabblu d-dokumentazzjoni commitjata u l-fajls iġġenerati magħha — qatt mal-kodiċi live. L-uniku tqabbil live tas-suite huwa "l-aġġornament tar-rilaxx jagħlaq iċ-ċiklu" f’`tests/unit/check-docs-counts-sync.test.ts`: bil-fatti live, il-pjan tal-kitba mill-ġdid tal-aġġornament applikat fil-memorja ma jħalli l-ebda drift STRICT li ma jirrapportahx, u l-ippjanar mill-ġdid ma jbiddel xejn.

Biex tirriproduċih lokalment (run lokali juża `release` b’mod awtomatiku):

```bash
npm run check:docs-counts                                       # rilaxx: strett, fatti live
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # fuq xiex jiġi ġġudikat PR tal-karatteristika
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # x’kien jikteb mill-ġdid ir-rilaxx
```

Mingħajr bażi li tista’ tiġi solvuta (l-ebda `BASE_SHA`/`BASE_REF`, u l-ebda `origin/release/v<version>` lokali), run lokali ta’ `pr` jistampa twissija u jaqbeż id-differenza minflok ma jfalli.

### Job: `i18n-ui-coverage`

| Skript                            | Tivvalida                                                                                                                                                                                                     | Imblukkar                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check-ui-keys-coverage` (inline) | Il-kopertura taċ-ċwievet tal-UI i18n hija ≥ 65%                                                                                                                                                               | Iva (iż-żewġ modi)                 |
| `check:ui-icu`                    | Kull messaġġ ta’ kull katalogu tal-UI jikkompila b’`IntlMessageFormat`                                                                                                                                        | Iva (iż-żewġ modi)                 |
| `check-ui-value-drift` (inline)   | **Valur** Ingliż miktub mill-ġdid ma jħalli l-ebda traduzzjoni skaduta warajh                                                                                                                                 | Iva (fil-modalità tar-rilaxx biss) |
| `check-new-key-coverage` (inline) | Ċavetta Ingliża **ġdida** hija tradotta f’kull locale — marka `__MISSING__:` tiġi rrifjutata                                                                                                                  | Iva (fil-modalità tar-rilaxx biss) |
| `check-key-completeness` (inline) | Kull katalogu tal-UI (u, b’`--catalog=cli`, kull katalogu CLI) fih eżattament is-sett taċ-ċwievet ta’ `en.json`; fil-modalità `pr`, kull katalogu li nbidel mill-PR jiġi mqabbel miegħu nnifsu fil-merge base | Iva (iż-żewġ modi)                 |
| `check-translation-ratio`         | Il-proporzjon ta’ traduzzjoni reali għal kull locale (identiku għall-Ingliż / placeholder / nieqes barra mill-allowlist) ma jistax jaqbeż `config/quality/i18n-translation-baseline.json` + slack             | Iva (fil-modalità tar-rilaxx biss) |

Jeħtieġ `fetch-depth: 0` — il-gate tad-differenzi fil-valuri jqabbel `en.json` mal-merge base.

**Żewġ modi (minn 2026-11-13).** PR ta’ funzjonalità jżid jew jikteb mill-ġdid iċ-ċwievet f’`en.json` (u
`bin/cli/locales/en.json`) u ma jmiss l-ebda locale ieħor; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) ifalli PR ta’ funzjonalità li
jagħmel dan. Il-locales l-oħra jitlestew darba għal kull rilaxx minn `release:refresh-derived`, li jsejjaħ
`syncUiKeys()` f’`scripts/i18n/sync-ui-keys.mjs` (iżid ċwievet nieqsa, ineħħi dawk imneħħija, jimmarka
traduzzjonijiet ta’ Ingliż miktub mill-ġdid b’`rewrittenSinceRef`, jittraduċi), jew permezz ta’ mewġa ta’
traduzzjoni. Il-gates jaqraw il-modalità minn `scripts/check/lib/gateMode.mjs`: fil-modalità `pr` (PRs ta’
funzjonalità, `merge_group`, `omni-queue/**`) il-gates tal-modalità tar-rilaxx imsemmija hawn fuq jistampaw
`SKIP reason=pr-mode` u joħorġu b’0; fil-modalità `release` (il-PR tar-rilaxx, pushes lejn `main`,
`workflow_dispatch`, eżekuzzjonijiet lokali) huma stretti bħal qabel, u fuq il-PR tar-rilaxx dawk konxji
mid-differenzi jingħataw `BASE_REF=origin/main`, u għalhekk jiġġudikaw kull ċavetta li ċ-ċiklu żied jew
kiteb mill-ġdid. Ipprevedi r-riżultat tal-PR ta’ funzjonalità lokalment b’`--mode=pr`.

PR li xorta jibdel katalogi tal-locales fil-modalità `pr` (mewġa ta’ traduzzjoni, ir-riffriskar tar-rilaxx,
soluzzjoni li taffettwa biss it-traduzzjoni) ma jiġix maqbuż: `check-key-completeness` jiġġudika kull katalogu
li nbidel kontra l-istess katalogu fil-merge base (`scripts/i18n/lib/touched-catalogs.mjs`) u jfalli jekk
katalogu tilef ċavetta, jekk `en.json` ma jkunx fih ċavetta, jekk traduzzjoni reali tinbidel f’marka
`__MISSING__:` jew fit-test Ingliż, jew jekk valur ma jibqax jinterpolja l-placeholders/tags ta’ string
Ingliża li l-PR ma messx. Katalogu ġdid fil-PR għandu jġorr is-sett sħiħ taċ-ċwievet ta’ `en.json`. Dan
ikopri, għall-katalogi li PR imiss, dak li jaraw il-gates tal-proporzjon u tal-parità CLI.

It-testijiet unitajiet tal-parità tal-locales (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) isegwu l-istess modi permezz ta’ `tests/_helpers/localeParityMode.ts`: fil-modalità
`pr` jaqbżu l-asserzjonijiet tal-parità taċ-ċwievet u jħallu għar-riffriskar tar-rilaxx il-parità tal-placeholders
taċ-ċwievet li l-Ingliż tagħhom inbidel mill-merge base (kull ċavetta meta l-checkout shallow tal-job tat-testijiet
unitajiet ma jkunx jista’ jaqrah). Dak il-helper huwa l-**unika** skip kondizzjonali skont il-modalità li huwa
ssanzjonat: `check:test-masking` jgħodd `.skip(` u `{ skip: true }` iżda mhux il-`{ skip: "<reason>" }`
ikkalkulat li jirritorna, għalhekk `tests/unit/locale-parity-mode.test.ts` jiffissa l-lista tat-testijiet
permessi jużawh — iż-żieda ta’ wieħed hija edit riveduta għal dik il-lista.

#### `check-ui-value-drift` — gate għal traduzzjonijiet skaduti

Jaqbad ir-rigressjoni waħda tal-i18n li l-gates l-oħra ma jistgħux jaraw strutturalment: valur Ingliż jinkiteb
mill-ġdid u t-traduzzjonijiet derivati mill-Ingliż _preċedenti_ jibqgħu lura, u b’hekk l-utenti mhux Ingliżi
jkomplu jaqraw test miktub b’kunfidenza iżda li issa huwa żbaljat.

Dan ġie rilaxxat tassew. `oauthModal.googleOAuthWarning` inkiteb mill-ġdid meta daħal il-helper tal-login ta’
Antigravity (#5203); **39 minn 43 locale** żammew test li jgħid lill-operaturi biex "jikkopjaw il-URL sħiħ
u jwaħħluh hawn taħt" — fluss li ma jistax jitlesta għal dak il-provider. Dan ma ġiex innutat qabel #8463
għaliex:

- `sync-ui-keys` jimla biss ċwievet li huma **assenti**, qatt dawk li huma **skaduti**;
- `check-ui-keys-coverage` jgħodd il-**preżenza** taċ-ċavetta, għalhekk traduzzjoni skaduta titqies koperta;
- `check-translation-drift` isegwi l-mirja tad-dokumentazzjoni `docs/i18n/<locale>/**.md` —
  qatt ma jaqra `src/i18n/messages/*.json`. Jitħaddem fil-job `docs-sync-strict`: konsultattiv fuq PRs,
  strett fuq push u kull lejl; il-mewġa tat-traduzzjoni taġġorna l-mirja, mhux il-PR tal-funzjonalità.

**Konxju tad-differenzi, mhux ibbażat fuq baseline.** Huwa jqabbel `en.json` fil-merge base mas-siġra tax-xogħol; għal kull key li l-valur Ingliż tagħha nbidel, kwalunkwe locale li għad għandha traduzzjoni mhux mittiefsa hija skaduta. Dan intenzjonalment **jiffriża d-dejn pre-eżistenti** — differenza ma tistax turi minn liema Ingliż qadim oriġinat traduzzjoni li ilha teżisti, għalhekk il-gate jiġġudika biss dak li tmiss il-bidla kurrenti. L-alternattiva (baseline ta’ hash għal kull key) kienet tiswa fajl iġġenerat ta’ madwar 600 KB, tliet darbiet l-akbar baseline eżistenti, u kienet tinbidel ma’ kull PR tal-i18n.

Żewġ modi kif tissodisfah:

1. aġġorna t-traduzzjonijiet affettwati, jew
2. issettjahom għal `__MISSING__:<new english>` — ir-runtime mbagħad iservi l-Ingliż ikkoreġut
   (`src/i18n/request.ts::deepMergeFallback`, #7258) u l-key titqiegħed fil-kju għat-traduzzjoni.

Jekk inbidel **it-tifsira** tas-sekwenza, ippreferi **semmi mill-ġdid il-key**: key ġdida ma tistax tiret traduzzjoni skaduta. Dan huwa l-mudell użat minn #8463.

```bash
npm run i18n:check-value-drift          # strett (dak li jħaddem CI)
npm run i18n:check-value-drift:warn     # rapport biss
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Joħroġ b’0 b’`SKIP reason=base-unresolved` meta l-katalgu bażi ma jkunx jista’ jinqara (clone shallow mingħajr ir-referenza bażi), b’imitazzjoni ta’ `check-openapi-breaking`. Il-modalità tar-release biss: feature PR jikteb mill-ġdid l-Ingliż u jieqaf hemm; ir-refresh tar-release jimmarka t-traduzzjonijiet li ħalla warajh
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, l-istess `findStaleTranslations`).

### Job: `i18n`

Matriċi sħiħa ta’ validazzjoni tal-i18n (job wieħed għal kull locale). Il-job kollu huwa konsultattiv.

| Script                          | Jivvalida                                    | Jimblokka                                                     |
| ------------------------------- | -------------------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Kompletezza tat-traduzzjoni għal kull locale | **Konsultattiv** (`continue-on-error: true` fuq il-job kollu) |

### Job: `pr-test-policy`

Jitħaddem fuq pull requests biss.

| Script                 | Jivvalida                                                                                                                                             | Jimblokka |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PRs li jbiddlu kodiċi tal-produzzjoni f’`src/`, `open-sse/`, `electron/`, jew `bin/` għandhom jinkludu jew jaġġornaw it-testijiet (Regola Iebsa #8)   | Iva       |
| `check:test-masking`   | Il-fajls tat-test mibdula ma jnaqqsux l-għadd nett ta’ assert u ma jżidux tautoloġiji `assert.ok(true)`                                               | Iva       |
| `check:pr-evidence`    | Il-korp tal-PR jirreferi għal evidenza ta’ test/VPS għall-bidla (jimmaniġġja r-Regola Iebsa #18 billi jfittex fil-proża tal-PR — fraġli, ara Backlog) | Iva       |

### Job: `test-vitest`

Jitħaddem wara `build`. Jimblokka l-merge jekk ifalli.

| Suite            | Jivvalida                                                 | Jimblokka                                                                                                                    |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Server MCP (110 għodda), autoCombo, cache — vitest runner | Iva                                                                                                                          |
| `test:vitest:ui` | Testijiet tal-komponenti tal-UI — vitest runner           | **Jimblokka** — il-fallimenti pre-eżistenti huma esklużi b’mod espliċitu f’`vitest.config.ts`; fallimenti ġodda jfallu l-job |

### Job: `test-doc-pinned`

Jitħaddem fuq pull request mingħajr kodiċi li jbiddel dokumenti jew katalgi tal-messaġġi
(`code != 'true'` u `docs == 'true'` jew `i18n == 'true'`). Jimblokka l-merge jekk ifalli
(kundizzjoni ta’ ammissjoni `pr-without-code`, li tirrifletti l-`if` tal-job).

PR bħal dan jaqbeż il-jobs tal-unit, Vitest u l-integrazzjoni, iżda xi testijiet jaqraw dokument jew
katalgu bħala fajl (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Sa 2026-11-28 kienu jitħaddmu biss fil-batch tal-omni-queue, fejn
PR tad-dokumenti li kiser wieħed minnhom kien jagħmel il-batch kollu aħmar.

| Script                                        | X’jagħmel                                                                                                                                      |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Jelenka l-fajls tat-test tracked li jsemmu dokument jew katalgu mibdul, jew direttorju li fih                                                  |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Jħaddem dik il-lista bil-kmandi ta’ `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` u `test:vitest:ui`, moqrija minn `package.json` |

Il-fajls mibdula jinqraw mill-merge commit tal-pull request, l-ewwel parent kontra l-merge
(`git diff --name-only --no-renames HEAD^1 HEAD`): dak li jibdel il-PR fuq it-tip tal-base,
biż-żewġ paths ta’ rename. Il-job ma jsemmi l-ebda SHA tal-event u ma jagħmel l-ebda fetch, u jfalli
jekk il-checkout ma jkunx merge b’żewġ parents.

Test isemmi fajl permezz ta’ literal ta’ path, permezz ta’ import (relattiv, jew permezz tal-aliases
`@/` u `@omniroute/open-sse/`), jew permezz ta’ template b’interpolazzjoni, li d-direttorju statiku
tiegħu jingħadd (`docs/i18n/${locale}/...` isemmi `docs/i18n`). Jiġi segwit livell wieħed ta’ helpers:
modulu mhux tat-test taħt `tests/` jew `scripts/` li jsemmi l-fajl mibdul jippinna kull test li jimportah
jew isemmi l-path tiegħu. L-għażla tippreferi li tħaddem test. Fajl li ma jinġabar mill-ebda suite ta’ dan il-job
(e2e spec, test ta’ sub-package) jiġi elenkat fis-sommarju tal-job u ma jitħaddimx.

Għażla vojta ttemm il-job qabel kwalunkwe installazzjoni. Meta jkun hemm kodiċi fid-diff, il-job jaqbeż: il-jobs tal-unità, ta' Vitest u tal-integrazzjoni jeżegwixxu kull test.

Dak li l-għażla għadha ma tistax tara, u għalhekk għadu jitħaddem biss fil-batch:

- dokument aċċessat permezz ta' żewġ moduli helper jew aktar (helper ta' helper);
- dokument moqri minn script li t-test iniedi mingħajr ma jsemmi l-path tal-iskript bħala literal, jew minn modulu taħt `src/` jew `open-sse/` li t-test jimporta.

### Workflows ta' billejl (skedati, konsultattivi)

Dawn jitħaddmu skont skeda cron (u `workflow_dispatch`), qatt fuq PRs. Kollha huma konsultattivi.

| Workflow               | Jivvalida                                                                                                                                                                  | Imblukkar        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | testijiet ta' proprjetajiet ta' fast-check b'seed każwali + għadd għoli ta' eżekuzzjonijiet                                                                                | **Konsultattiv** |
| `nightly-resilience`   | kontroll tat-tkabbir tal-heap, injizzjoni kaotika ta' ħsarat, testijiet tat-tagħbija/soak ta' k6                                                                           | **Konsultattiv** |
| `nightly-llm-security` | protezzjoni kontra l-injezzjoni ta' promptfoo (modalità ta' mblukkar) + probes ta' garak (jinqabeż mingħajr sigriet tal-fornitur)                                          | **Konsultattiv** |
| `nightly-schemathesis` | fuzzing tal-kuntratt OpenAPI (schemathesis) kontra OmniRoute attiv bl-użu ta' `docs/openapi.yaml` — jikxef ksur tal-ispeċifikazzjoni / 500s mhux immaniġġjati (Fażi 8 B.4) | **Konsultattiv** |
| `nightly-mutation`     | punteġġ tal-mutation testing ta' Stryker fuq il-lane veloċi tal-unit tests — mutanti li jibqgħu jikxfu asserzjonijiet dgħajfa                                              | **Konsultattiv** |
| `nightly-compat`       | matriċi ta' kompatibbiltà tal-engine ta' Node fil-firxiet appoġġjati ta' `engines.node`                                                                                    | **Konsultattiv** |

Il-linji bażi tal-prestazzjoni (heap, TTFB, ħin tal-build) jiġu rreġistrati, mhux ikkontrollati: ara [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fażi tal-veloċità (2026-08-30 → v4.0 LTS): kull linja bażi maħlula b'20%

Deċiżjoni tas-sid (2026-08-30): sal-modularizzazzjoni v4.0, il-veloċità tat-tbaħħir hija importanti aktar milli żżomm il-linja tad-dejn. Kull** numeriku** Il-linja bażi tar-ratchet ġiet maħlula b'20% f'pass wieħed verifikabbli, u l-fażi hija ddikjarata `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Dak li nbidel                                                                                                                                                                                               | Fejn                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — għadd baxx huwa aħjar × 1.2, perċentwali ogħla huwa aħjar ÷ 1.2 (l-art ta' kopertura 60 miżmuma, `eslintErrors` jibqa' 0, `eslintWarnings` 0 → 20% tal-għadd ta' soppressjoni ffriżata) | `quality-baseline.json` (listi ta' noti `_relax_velocity_2026_08_30` kull qabel → wara)                |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kull `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                         | `file-size-baseline.json`                                                                              |
| għal kull fajl / għal kull kodiċi TS għadd × 1.2                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ssir konsultattiva filwaqt li `_policy.requireTighten === false`                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` ta' filgħaxija tieqaf (jagħmel il-bank tal-shrink imkejjel u jneħħu l-headroom)                                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

Listi permessi (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) huma** le** baġits u ma ġewx mimsus. Il-gradi tal-politika Pass/fail (sigrieti, regoli SQL, kuntratt docs/env, parità i18n, testijiet tal-unità) mhumiex mibdula — test aħmar għadu test aħmar.

**Għodda**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ir-rilassament one-shot (`scripts/quality/relax-baselines.mjs`); jirrifjuta li jiddekorri darbtejn bl-istess nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ikejjel kull bieb numeriku kif jagħmel CI u jistampa l-ispazju għar-ras li jifdal għal kull bieb (`scripts/quality/baseline-headroom.mjs`). Ix-xogħol `baseline-headroom` ta' kull filgħaxija jippubblika t-tabella fis-sommarju tal-ġirja tal-fluss tax-xogħol u jtella' r-rapport JSON/Markdown tiegħu bħala `baseline-headroom-<run_id>`, miżmuma għal 90 jum. Ir-ringieli ta 'twissija u kritiċi jidentifikaw xtiebi f'10% tal-limitu tagħhom jew diġà fuqu. Irrevedi dawn ir-rapporti bħala t-twissija bikrija għall-baġits li qed jiġu kkunsmati; jispezzjona n-noti `_rebaseline_*` tal-bieb li joffendi. L-impjieg ma jibqax joħloq jew jaġġorna kwistjoni permanenti; #12149 jippreserva l-istorja tar-rapport preċedenti.

**Mod ta' kodiċi ġdid (Clean-as-You-Code) — mill-2026-08-30, PR fast-path biss**

Fuq avvenimenti `pull_request` `quality.yml` jgħaddi `--base-ref <PR base SHA>` għal `check:file-size`, `check:complexity-ratchets` u `check:dead-code`. Għal `check:complexity-ratchets` u `check:dead-code` il-bieb iqabbel HEAD mal-merge-base** ristrett għall-fajls li l PR mimsus** (`scripts/check/newCodeMode.mjs`: il-merge-base hija mmaterjalizzata fi `git worktree` throwaway , ESLint/knip run hemm u fuq HEAD, l-għadd għal kull fajl huma differenti):

- **imblukkar** — l- PR miżjud vjolazzjonijiet cyclomatic/cognitive jew esportazzjonijiet mejta fil-fajls li nbidlet (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` fil-log);
- **konsultattiv** — it-total globali vs il-linja bażi ffriżata. Inherited drift qatt reds an innocent PR; id-drift jiġi ffriżat mill-ġdid fir-rikonċiljazzjoni tar-rilaxx u jarah mill-impjieg headroom.

`check:file-size` juża r-rif bażi fuq it-termini tiegħu stess (`scripts/check/check-file-size.mjs`, #8522): jiċċekkja kull sors u fajl tat-test fis-siġra, jaqra l-għadd tal-linji ta 'kull wieħed fil-bażi PR `git show`, u jfalli fajl biss meta jikber wara l-akbar tal-limitu massimu tal-linja bażi tiegħu (`frozen` / `testFrozen`, jew `cap`, jew il-linja bażi tiegħu għal aq `testCap`. Fajl li diġà drifted fuq il-bażi għalhekk qatt ma ħamru PR innoċenti.

`check:boundary:ratchet` tapplika l-istess regola għan-numru uniku tagħha (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): fuq avvenimenti PR kemm `quality.yml` fast-gates kif ukoll ix-xogħol lint `ci.yml` jgħaddu l-bażi PR SHA, il-commit bażi jitkejjel minn esportazzjoni `git archive`, u PR jonqos biss meta `open-sse → src` edge għadd tiegħu jaqbeż l-akbar u l-għadd tal-bażi `metrics.boundaryOpenSseToSrc`. Id-drift tal-bażi 'l fuq mis-saqaf huwa rrappurtat (`base drift herdado`) iżda qatt ma ħamra PR innoċenti; push → main iżomm il-limitu assolut, u bażi mhux solvabbli SHA jaqa lura għaliha bi twissija. Fuq falliment relattiv, il-bieb jelenka sa għaxar truf tal-importazzjoni li huma assenti mill-bażi bħala `[boundary] new edge: <from> → <to>` qabel il-verdett u jirrapporta kemm ħalla barra. F'Azzjonijiet GitHub, kull tarf elenkat jipproduċi wkoll annotazzjoni ta 'żball, marbuta mal-fajl li jimporta meta l-passaġġ tiegħu taqbel fil-limitu tal-wiri ta' 200 karattru u ma fih l-ebda markatur tal-kmand tal-fluss tax-xogħol `##[` legacy.

Kandidat omni-queue (a push to `omni-queue/**`, ara [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) jieħu l-istess trattament bħal pull request: iż-żewġ flussi tax-xogħol jgħaddu l-bażi tal-kandidati (`needs.changes.outputs.candidateBase`) bħala `--base-ref`, u `check:ts7-diagnostics-ratchet` tmur kontriha wkoll. Għaż-żewġ xtiebi ta 'kodiċi ġdid il-bażi tat-tqabbil hija li SHA innifsu, mhux l-ewwel ġenitur tal-top merge commit, għalhekk kull talba tal-ġibda tal-lott tiġi ġġudikata.

`workflow_dispatch` runs, ir-rilaxx-green sweep u l-impjieg headroom ta 'filgħaxija m'għandhom l-ebda bażi PR u jżommu l-paragun assolut (globali). Kopertura, duplikazzjoni u kopertura tat-tip jibqgħu globali għal issa (l-għodod tagħhom ma jipproduċux diff għal kull fajl bl-irħis) — kandidati għall-istess trattament.

**L-għeluq tal-fażi f'v4.0 (LTS = aktar strett minn qabel, mhux "lura għan-normal")**

1. Fuq il-ponta `release/v4.0.0` pura: `npm run quality:headroom --json` għar-rekord, imbagħad `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, kull typecheck gate's `--update` — kull linja bażi tinżel għall-valur imkejjel.
2. Ħassar `_policy` minn `quality-baseline.json` (re-arms `--require-tighten` and the nightly banking), restawr `THRESHOLD = 36` (jew ogħla) fi `check-openapi-coverage.mjs`.
3. Issikka lil hinn mill-kejl fejn il-modularizzazzjoni ħallset: `cap` tad-daqs tal-fajl lura għal 1000 (jew 800), artijiet ta 'kopertura + 5, esportazzjonijiet mejta 0 għall-pakketti modularizzati.

## Linja bażi tar-ratchet (`quality-baseline.json`)

Il-magna tar-ratchet (`scripts/quality/check-quality-ratchet.mjs`) taqra `quality-baseline.json`
u tqabbilha ma' `quality-metrics.json` miġbur frisk. Kwalunkwe metrika li tmur għall-agħar
aktar mill-epsilon tagħha tfalli l-build. F'`ci.yml` il-magna titħaddem darbtejn, fuq porzjonijiet
disġunti tal-linja bażi: `--only coverage.` f'`test-coverage` u `--except coverage.` f'`quality-gate` (ara
[Ir-ratchet tal-coverage jitħaddem f'`test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metriki attwalment traċċati:

| Metrika               | Direzzjoni | Tifsira                                             |
| --------------------- | ---------- | --------------------------------------------------- |
| `eslintWarnings`      | `down`     | In-numru ta' twissijiet ta' ESLint ma jistax jikber |
| `coverage.statements` | `up`       | Il-coverage tal-istatements ma jistax jonqos        |
| `coverage.lines`      | `up`       | Il-coverage tal-linji ma jistax jonqos              |
| `coverage.functions`  | `up`       | Il-coverage tal-funzjonijiet ma jistax jonqos       |
| `coverage.branches`   | `up`       | Il-coverage tal-fergħat ma jistax jonqos            |

Biex taġġorna l-linja bażi wara titjib ġenwin:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Il-flag `--update` jikteb il-valuri mkejla attwali f'`quality-baseline.json`.
Li jiġi rreġistrat titjib huwa xogħol ta' release/nightly, mhux ta' PR ta' feature:
`--require-tighten` (Fażi 6A.5) ifalli titjib mhux irreġistrat biss fil-modalità ta' release (push, skeda, il-PR ta' release,
runs lokali). F'PR ta' feature (modalità ta' gate `pr`) jistampa t-titjib bħala informazzjoni u
jgħaddi; regressjoni tfalli fiż-żewġ modalitajiet. Matul il-fażi tal-veloċità huwa konsultattiv kullimkien
(`_policy.requireTighten: false`). Ara
[Fajls iġġenerati u linji bażi derivati miktuba fir-release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet ta' CodeQL: frekwenza tal-aġġornament u trigger manwali

**Ambitu.** Fuq pull request (`CODEQL_RATCHET_SCOPE: auto` f'`ci.yml` → `quality-gate` u
`quality.yml` → `lint-guard`) il-gate jevalwa dak li jintroduċi l-PR: it-twissijiet miftuħa ta' CodeQL tal-analiżi
tal-PR stess (`refs/pull/N/head`, fil-commit head) li n-numru tat-twissija tagħhom mhuwiex miftuħ fil-fergħa bażi. Dan ifalli biss meta l-PR jintroduċi mill-inqas twissija waħda u l-għadd tal-bażi flimkien ma' dawk introdotti jgħaddi minn `metrics.codeqlAlerts.value`. Jistenna sa
`CODEQL_RATCHET_WAIT_SECONDS` (900 fiż-żewġ workflows; `--wait` għandu prijorità fuqu), u jagħmel polling kull 60 sekonda,
għall-analiżi tal-head. Żball 5xx jerġa' jiġi ppruvat darba. Mingħajr analiżi, jew bi żball ieħor tal-API, jaqa' lura għall-ambitu ta' release hawn taħt u jgħid hekk fil-log. Meta l-bażi tkun diġà 'l fuq mil-limitu, l-ambitu tal-PR jistampa annotazzjoni `::warning` ("release over the CodeQL ceiling: N > M")
fuq il-kontroll tal-PR mingħajr ma jfalli l-PR. Irreproduċi verdett ta' PR lokalment b'
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Fejn jimblokka l-ambitu ta' release.** L-ambitu ta' release jgħodd it-twissijiet miftuħa tal-fergħa default
kontra l-limitu. Jimblokka biss fuq pushes lejn `main`: `ci.yml` u `quality.yml` jitħaddmu fuq push
biss għal `main` u `omni-queue/**`, il-pass huwa `continue-on-error` fuq kandidat ta' omni-queue,
u Release-Green jirreġistrah bħala oġġett DRIFT, li qatt ma jiftaħ base-red. Għalhekk qabel `main`, release
li jaqbeż il-limitu ma jimblokka xejn: żewġ PRs li kull wieħed iżid twissija waħda ma' bażi ta' 5 jgħaddu,
u r-release jilħaq 7 mingħajr kontroll aħmar, biss bil-`::warning` fuq PRs aktar tard. L-għażla volontarja
`validate-release-green.mjs --codeql-hard` (mitfija b'mod awtomatiku; deċiżjoni tas-sid) tagħmel għadd imkejjel
li jaqbeż il-limitu HARD, u għalhekk tiftaħ il-kwistjoni base-red li żżomm l-merges. Kejl maqbuż jibqa' DRIFT.
Li tixgħelha f'`nightly-release-green.yml` jeħtieġ ukoll `security-events: read` u
`GH_TOKEN` fuq il-pass ta' validazzjoni. Mingħajrhom ir-ratchet jinqabeż u l-oġġett jirrapporta "not
measured".

L-ambitu ta' release jaqra **l-istat tar-repo, aġġornat skont skeda — mhux għal kull PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` jirrapporta
`state: configured`, `schedule: weekly`: skan tal-default-setup ta' GitHub, mhux analiżi għal kull push.
Konsegwenza: wara li jingħaqad PR li jirranġa t-twissijiet, l-ambitu ta' release jibqa' jaqra l-għadd l-antik u ogħla
sakemm jitħaddem l-iskan skedat li jmiss. Il-PRs miftuħa jiġu evalwati fl-ambitu tal-PR, għalhekk l-għadd skadut ta' release ma jagħmilhomx ħomor aktar.

**Aġġornament manwali**: `gh workflow run codeql.yml --ref release/vX.Y.Z` jerġa' jħaddem l-
analiżi u jerġa' jippubblika t-twissijiet fi ftit minuti. Aqra `.github/workflows/codeql.yml`
l-ewwel — il-header tiegħu jispjega li huwa `workflow_dispatch`-only **għax jikkonflitti ma'
"setup default" ta' GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Ir-restawr tat-triggers `push`/`pull_request`/
`schedule` jeħtieġ **azzjoni tas-sid l-ewwel**: Settings → Code security →
CodeQL: Default → Advanced. Żidx trigger `schedule:` mingħajr dik il-bidla — dan
joħloq biss runs li jfallu.

**Issikka l-linja bażi wara li jonqos l-għadd** — `node scripts/check/check-codeql-ratchet.mjs
--update` jikteb l-għadd imkejjel il-ġdid f'`quality-baseline.json` →
`metrics.codeqlAlerts.value`, sabiex ir-ratchet ma jippermettix b'mod sieket regressjoni lura
għal-limitu l-antik. Eżempju maħdum (2026-09-02/03): PR #12502 irranġa 7 twissijiet reali
(13 → 6 miftuħa mkejla); PR #12530 issikka l-linja bażi ffriżata minn 11 → 6 biex taqbel; is-6
li kien fadal imbagħad ġew miċħuda b'ġustifikazzjoni għal kull twissija sa 0 miftuħa.

**Iċ-ċaħdiet huma deċiżjoni tal-operatur (Regola Iebsa #14)** — qatt tiċħad twissija ta' CodeQL
mingħajr ma tirreġistra l-ġustifikazzjoni teknika fil-kumment taċ-ċaħda: `won't fix` għal
rekwiżit ta' protokoll upstream, `used in tests` għal fixture tat-test, `false positive`
għal sanitizer li CodeQL ma jistax jara (preċedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Politika tal-Ipprovar mill-Ġdid tat-Testijiet (WS5.4, v3.8.49)

L-ipprovar mill-ġdid isir għal kull runner, u qatt bħala politika ġenerali globali — politika ġenerali ta’ pprovar mill-ġdid tittrasforma regressjonijiet reali f’fallimenti intermittenti inviżibbli:

| Runner           | Politika                                                                                                                                                              | Għaliex                                                                                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` f’CI biss, b’`trace: on-first-retry`                                                                                                                     | Il-ħin tal-browser/network huwa ġenwinament nondeterministiku; kwalunkwe pprovar mill-ġdid bi trace jittrasforma falliment intermittenti f’artefatt li jista’ jiġi djanjostikat |
| Vitest           | L-EBDA pprovar mill-ġdid globali. Test ippruvat li jfalli b’mod intermittenti jikseb pprovar mill-ġdid espliċitu għal kull test (viżibbli fid-diff, u rivedut fil-PR) | Iżomm il-lista ta’ kwarantina fir-repożitorju, u qatt opaka                                                                                                                     |
| node:test (unit) | L-EBDA pprovar mill-ġdid, qatt                                                                                                                                        | Test unitarju li jfalli b’mod intermittenti huwa bug fit-test — irranġah, terġax tħaddmu mill-ġdid                                                                              |

L-SLOs fil-mira ladarba t-telemetrija tal-fallimenti intermittenti tkun disponibbli (WS5.2/5.3): rata ta’ fallimenti intermittenti ta’ <1% għal kull test
(limitu ta’ “irranġah issa”), rata ta’ suċċess ta’ ≥95% għal kull pipeline. Valuri ta’ referenza tal-industrija —
ikkalibrahom mill-ġdid skont il-kejl tagħna stess.

## Devjazzjoni tar-Ratchet fil-Livell tar-Release (WS5.5, v3.8.49)

Meta ratchet (daqs tal-fajl, kumplessità, twissijiet tal-eslint) jirrigressa fit-tip PUR tar-release
— jiġifieri l-KOMBINAZZJONI tal-merges ikkawżat ir-rigressjoni, u l-ebda PR waħdu ma jirriproduċi
r-rigressjoni fuq il-branch tiegħu stess — ir-responsabbiltà għat-tiswija hija tal-**kaptan tar-release, darba biss, fuq
il-branch tar-release**: ippreferi estrazzjoni/refactor; erġa' stabbilixxi l-baseline biss b'entrata ta'
ġustifikazzjoni ddokumentata. Qatt titfa' devjazzjoni kkawżata mill-kombinazzjoni fuq PR ta' kontributur, u qatt
terġa' tistabbilixxi l-baseline għal kull PR (dan jaħbi rigressjonijiet reali). L-ewwel iddistingwi: irriproduċi
l-istatus aħmar fuq it-tip pur f'worktree ta' prova qabel tassumi li l-PR tiegħek ikkawżah.

## Fajls i linji bażi derivati (miktuba fir-rilaxx)

Pjan 2026-11-13 ("in-numri u t-testi derivati jiġu solvuti biss fir-rilaxx"): PR ta' funzjonalità jibdel
is-**sors** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, il-katalgu tal-ħiliet, il-katalgu tal-livell b'xejn, u speċifikazzjoni e2e ġdida. Ma jiġġenerax mill-ġdid il-fajls ikkalkulati minn dak is-sors, u ma jdaħħalx titjib imkejjel f'linja bażi. Dawk il-fajls jinkitbu mill-ġdid darba, mill-aġġornament tar-rilaxx (`release:refresh-derived`) jew minn PR ta' aġġornament ta' kull lejl. Qabel dan, kull PR aħwa kien iġorr il-kopja tiegħu ġġenerata mill-ġdid u kien jidħol f'kunflitt mal-merge li jmiss (2026-11-13: 30 minn 321 PR miftuħa kitbu mill-ġdid `PROVIDER_REFERENCE.md`, u 26–28 kitbu mill-ġdid id-dijagrammi tar-README).

**Il-kontroll.** `check:pr-derived-paths` (job `pr-test-policy`) ifalli PR ta' funzjonalità li jmiss fajl ta' familja f'`config/quality/derived-paths/`:

| Familja     | Fajls                                                                                                                                                                                                                                                                     | Miktuba mill-ġdid minn                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; it-tnax-il SVG iġġenerati tar-README; `skills/*/references/**`; il-fajls `SKILL.md` li m'għandhomx blokka personalizzata | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (bil-lejl), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                         | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Il-kittieba (`release/v*`, `chore/derived-*`, u `chore/bank-ratchet-*` għal-linji bażi) huma eżentati; hekk ukoll PR li jibdel familja waħda biss flimkien mal-kumpanji tagħha (għal `generated`: l-iskripts tal-ġeneratur, it-testijiet tagħhom, l-inputs tal-ħiliet tal-aġent — `src/shared/constants/agentSkills.ts`, id-dokumentazzjoni miktuba bl-idejn f'`skills/**`, `docs/openapi.yaml` — u `changelog.d/**`), pereżempju bidla fit-tqassim tal-eroj flimkien mal-SVG tagħha ġġenerata mill-ġdid, jew soluzzjoni għall-ħiliet li t-test tagħha jaqra l-fajls `SKILL.md` iġġenerati mill-ġdid. `SKILL.md` bi blokka `<!-- skill:custom-start -->` miktuba bl-idejn mhuwiex fil-familja: il-blokka personalizzata tiegħu tibqa' editabbli ħdejn funzjonalità.

It-tindif tal-orfni lanqas ma jiġi vvalutat mill-familji: PR jista' jħassar `docs/i18n/<locale>/<doc>` meta l-bażi tal-merge kellha dik il-mera u `<doc>` ma għadux jeżisti fil-head tal-PR, u jista' jeditja `.i18n-state.json` biss biex ineħħi dawn id-dokumenti minn `sources`. Il-kontroll jelenka dawk il-fajls taħt `orphan-cleanup`. It-tħassir tal-mera ta' dokument li għadu jeżisti jibqa' ksur: l-ebda pipeline oħra ma ssegwi dak l-istat, u l-mirja ta' `llm.txt` u `CHANGELOG.md` għandhom il-kittieba tagħhom.

**Il-kontrolli, skont il-modalità tal-gate** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                   | `pr` (feature PR, queue batch)                                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | kull ħila trid tkun ugwali għall-output tal-ġeneratur                                           | il-ħiliet biss li t-test iġġenerat tagħhom (barra mill-blokka personalizzata) jew `references/` jiġu editjati mill-PR; inkella `SKIP reason=pr-mode`                                                                                        |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | kull SVG għandu jkun ugwali għall-ġeneratur tiegħu; kull spec għandu jkollu entrata tat-timings | biss l-artifacts li l-PR jeditja; il-bqija `SKIP reason=pr-mode`; mingħajr bażi tad-diff → kull artifact jiġi ġġudikat (fail-closed)                                                                                                        |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | kull SVG                                                                                        | SVG biss li l-PR jeditja, meta l-bażi tiġi solvuta; il-checkout superfiċjali tal-PR ta' `test-unit` m'għandux bażi, għalhekk hemmhekk it-test jaqbeż b'`SKIP reason=base-unresolved` u `check:generated-artifacts` jieħu f'idejh il-paragun |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | kull spec għandu jkollu entrata                                                                 | l-istess regola bħat-testijiet tal-SVG (spec ġdid jitħaddem bil-piż medjan)                                                                                                                                                                 |
| `check-quality-ratchet.mjs --require-tighten`                               | titjib mhux irreġistrat ifalli (sakemm ma jkunx `_policy`)                                      | it-titjib jiġi rrappurtat, qatt ma jikkawża falliment; rigressjoni xorta tikkawża falliment                                                                                                                                                 |

Il-modalità Release iżżomm il-verdetti, il-kodiċijiet tal-ħruġ u l-messaġġi li dawn il-checks kellhom qabel il-qsim; tiżdied l-iktar linja waħda, li ssemmi l-modalità solvuta (`[agent-skills-sync] mode=release (auto: local run)`).  
It-testijiet jaqbżu permezz tal-għażla `{ skip: releaseOnlyUnlessTouched(...) }` ta' node:test, li `check:test-masking` jelenka fi blokka ta' rapport biss (la hija `.skip(` u lanqas `{ skip: true }`, għalhekk ma tgħoddx bħala skip iebes). `check:generated-artifacts` jitħaddem fejn il-bażi tista' tiġi solvuta: fil-job `lint` (`fetch-depth: 0`), immedjatament wara `check:agent-skills-sync`. Lokalment, `npm run check:generated-artifacts -- --mode=pr` juri x'jiġġudika dak il-pass fuq PR. Il-kontroll inkroċjat tat-total tal-fornituri ta' `check:docs-counts` ("Provider reference total (doc vs live modules)") jagħmel parti mill-gate tal-għadd u jsegwi l-modi tiegħu stess.

Mhux f'familja, apposta: fajls tal-politika deċiżi min-nies (`gate-manifest.json`, il-listi ta' permessi, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) u limiti massimi li PR ta' karatteristika jista' jkollu jeditja flimkien mal-kodiċi (`quality-baseline.json` metric entries, il-baselines tat-typecheck/daqs tal-fajls/komplessità, `eslint-suppressions.json` — imnaqqsa mit-tħaddim ta' ESLint tal-pre-commit meta PR jirranġa ksur iffriżat). `src/i18n/routeNamespaces.generated.json` huwa wkoll iġġenerat iżda jibqa' fil-PRs tal-karatteristiċi: l-app timportah waqt ir-runtime, għalhekk ma jistax jistenna refresh.

## Kif Jiġu Bankjati t-Tnaqqisiet tar-Ratchet — id-direzzjoni 'l isfel (#8584)

Ir-ratchet huwa awtomatiku biss bin-nofs, u huwa n-nofs il-ħażin. **Li tgħolli** limitu huwa
editjar manwali tal-JSON li jieħu għaxar sekondi u huwa l-aktar mod veloċi biex tiżblokka PR aħmar.
**Li tbaxxi** limitu jeħtieġ li xi ħadd iħaddem `--update` u jagħmel commit tar-riżultat — u sakemm
daħal il-job `bank-ratchet-shrinks`, l-ebda workflow ma kien iħaddmu. Il-konsegwenza mkejla
(2026-07-25): 18-il fajl iffriżat diġà kienu fil-limitu l-ġdid ta' 800 linja għal kull fajl jew taħtu, bl-agħar wieħed
f'132× (`src/shared/validation/schemas.ts`, 19-il linja b'limitu ta' 2,523); il-limitu massimu
tal-kumplessità mexa `1794 → 2169` tul ~37 nota ta' stabbiliment mill-ġdid tal-baseline b'tnaqqis wieħed eżatt
(−1); u "issikka permezz ta' `--update` fiċ-ċiklu li jmiss" inkiteb 31 darba u ġie rrispettat
darba. Limitu li jibqa' jeżisti wara l-kodiċi li ġġustifikah jikkonverti fis-skiet kull
dekompożizzjoni kompluta f'konċessjoni għat-tkabbir għal min imiss li jeditja l-fajl.

`nightly-release-green.yml` → il-job **`bank-ratchet-shrinks`** jagħlaq dak iċ-ċiklu:

|             |                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| Jaħdem fuq  | `schedule` (3×/jum) + `workflow_dispatch` — deliberatament **mhux** `push`                                          |
| Ikejjel     | l-ogħla `release/vX.Y.Z`, bl-istess riżoluzzjoni + protezzjoni kontra l-injezzjoni bħal `release-green`             |
| Jikteb      | `check:file-size --update` u `check:complexity-ratchets --update` (it-tnejn inaqqsu biss minħabba d-disinn tagħhom) |
| Jivverifika | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                            |
| Jibgħat     | PR wieħed dejjem aġġornat kontra l-branch tar-release — aġġornat bil-forza, qatt ripetut bħala spam                 |

L-ibbankjar isir f'lottijiet minflok ma' kull push għax m'għandu l-ebda rekwiżit ta' latenza (tnaqqis
ibbankjat fi żmien 8 sigħat huwa aċċettabbli), filwaqt li eżekuzzjoni għal kull merge terġa' tibni l-branch tal-PR ripetutament
waqt kampanji ta' merge u tħallas għal passaġġ sħiħ tal-ESLint kull darba. Id-detezzjoni tibqa' ssir fuq
push (`release-green`); l-ibbankjar biss isir f'lottijiet.

### Il-verifikatur tas-sigurtà

Il-job jikteb fil-baselines mingħajr superviżjoni, għalhekk `verify-ratchet-bank.mjs` huwa dak li jagħmel
dan aċċettabbli. Huwa jqabbel id-differenzi tas-siġra wara `--update` ma' `HEAD` u **jwaqqaf il-job
qabel ma jeżisti kwalunkwe commit** — mingħajr ma jiftaħ PR — sakemm kull bidla ma tkunx waħda minn dawn:

- entrata numerika `frozen` / `testFrozen` **imnaqqsa** jew **imneħħija**
- `complexity-baseline.json` → `count` **imnaqqas**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **imnaqqas**

Kull ħaġa oħra tfalli: li tgħolli numru, iżżid entrata, tibdel `cap`/`testCap`, jew
tħassar/tikteb mill-ġdid nota `_rebaseline_*` (dawk in-noti huma r-rekord tal-awditjar ta' għaliex jeżisti kull
limitu massimu u huma maħżuna fl-istess oġġett `frozen` bħall-entrati tal-fajls).
Bot li jista' jgħolli limitu jkun strettament agħar mill-istatus quo. Protezzjoni kontra r-rigressjoni:
`tests/unit/verify-ratchet-bank.test.ts`.

Il-job qatt ma jagħmel push lejn `release/*` — bniedem jagħmel merge tal-PR, għalhekk kejl ħażin
ma jistax jidħol mingħajr rieżami.

## Politika tal-lista ta' permessi

Kull bieb li ma jistax ifalli fuq vjolazzjonijiet pre-eżistenti juża lista ta' permess iffriżata (eż., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Il-politika hija:

**Waħħal il-kawża ewlenija; uża l-lista ta' permessi biss meta l-vjolazzjoni tkun teżisti minn qabel u ma tistax tiġi ffissata fl-istess PR.**

Meta żżid dħul għal lista ta' permessi:

1. Inkludi kumment mal-ġustifikazzjoni.
2. Irreferi għall-kwistjoni tat-traċċar (eż., `// #3498 — Phase 2 feature, not yet implemented`).
3. Neħħi l-iskrizzjoni fl-istess PR li tiffissa l-ksur — dħul qadim li ma jibqax trażżan vjolazzjoni attiva hija nnifisha difett (6A.3 stale-enforcement se tfalli l-gate fuq dħul orfni fil-lista ta' permessi ladarba jiġi implimentat).

Do** le** żid entrati tal-lista ta' permessi biex it-testijiet jgħaddu aktar malajr. Xatba aħdar b'lista ta 'permessi li qed tikber hija sens falz ta' kwalità.

### Meta gate jonqos fuq PR tieghek

1. **Aqra bir-reqqa l-output tal-bieb** — jgħidlek eżattament liema fajl jew simbolu kiser ir-regola.
2. **Waħħal il-ksur** — l-biċċa l-kbira tal-gradi huma kontrolli tas-sistema tal-fajls deterministiċi li jgħaddu hekk kif il-kodiċi huwa korrett.
3. **Jekk il-ksur ikun pre-eżistenti** (jiġifieri, ma daħħalhiex imma l-bieb issa jkopriha): żid entrata tal-lista ta' permessi b'kumment ta' ġustifikazzjoni u kwistjoni ta' traċċar.
4. **Jekk il-bieb huwa ratchet** (kopertura, twissijiet ESLint, duplikazzjoni, kumplessità): il-bidla tiegħek għamlet il-metrika agħar. Waħħal il-kwistjoni sottostanti, jew (rari) ħaddem `npm run quality:ratchet -- --update` jekk il-bidla hija intenzjonata u d-degradazzjoni metrika hija aċċettabbli — iżda ddokumenta għaliex fid-deskrizzjoni PR.
5. **Xtiebi ta' konsulenza** (`continue-on-error: true`) huma informattivi — ma jimblukkawx merge imma jidhru fis-sommarju CI. Waħħalhom xorta waħda.

---

## Żieda ta' Gate Ġdid

1. Oħloq `scripts/check/check-<name>.mjs` (jew `.ts`). Il-gates tal-politika joħorġu b'0/1.
   Gates tat-tip ratchet joħorġu metrika lejn `quality-metrics.json` permezz ta' `collect-metrics.mjs`.
2. Żid `"check:<name>": "node scripts/check/check-<name>.mjs"` ma' `package.json`.
3. Qabbdu f'`.github/workflows/ci.yml` taħt il-job xieraq
   (politika → `lint` jew `docs-sync-strict`; ratchet → `quality-gate`).
4. Jekk ikollu lista ta' permessi, applika `reportStaleEntries()` minn
   `scripts/check/lib/allowlist.mjs` sabiex l-entrati skaduti jiġu identifikati awtomatikament.
5. Ikteb test f'`tests/unit/build/` li jkopri l-loġika ta' identifikazzjoni tal-gate.
6. Aġġorna dan id-dokument (żid ringiela mat-tabella tal-job rilevanti).

---

## Għodod għall-aġenti: LSP-in-the-loop (opt-in)

Lil hinn mill-gates tas-CI, OmniRoute jipprovdi scaffold **opt-in** `agent-lsp`
(`.mcp.json` fil-livell tal-proġett, Fażi 7 Kompitu 15). Oħloq `.mcp.json`
biex tesponi server tal-lingwa TypeScript lill-aġenti tal-ipprogrammar, sabiex isolvu s-simboli /
id-dijanjostiċi **qabel** jiktbu l-code — għodda komplementari ta' kompilazzjoni qabel dikjarazzjoni għal
`typecheck:core` li tnaqqas l-iżbalji ta' "simboli vvintati" mis-sors tagħhom. Intenzjonalment
ma jitgħabbiex awtomatikament (int tagħżel u tivverifika l-bridge MCP↔LSP); entrata difettuża tirreġistra biss
żball ta' konnessjoni u qatt ma tinterrompi s-sessjonijiet.

---

## Backlog tar-Razzjonalizzazzjoni (reviżjoni ROI — Fażi 9 Mewġa 3)

Dan l-inventarju ġie rikonċiljat ma’ `ci.yml` fis-2026-06-17 (il-verżjoni preċedenti ma kinitx tinkludi
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Reviżjoni ROI tas-sett rikonċiljat
identifikat il-kandidati għar-razzjonalizzazzjoni li ġejjin. **L-għaqdiet huma bidliet mekkaniċi fis-CI; it-tibdiliet/l-abbanduni huma deċiżjonijiet ta’ politika riżervati għall-operatur.** S’issa ma ġie applikat xejn minn hawn taħt.

**Mhux dokumentati wkoll hawn fuq** (konsultattivi, b’sinjal dgħajjef): ix-xogħol `docs-lint`
(markdownlint + Vale, ix-xogħol kollu `continue-on-error`) u l-flussi tax-xogħol standalone tal-iskanners
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` jinsab fi
`quality-baseline.json` iżda mhuwiex ikkonnettjat ma’ ratchet li jimblokka f’`ci.yml` — il-metrika bħalissa hija orfni.

### Għaqda / deduplikazzjoni (mekkanika, riskju aktar baxx)

Kull kandidat ġie vvalidat mal-istat attiv tal-gates fis-2026-06-17 (afda iżda vverifika);
diversi għaqdiet “ovvji” irriżultaw li kienu jaħbu dejn u **mhumiex inserimenti diretti nodfa**.

- **`check:docs-sync` jaħdem darbtejn** — standalone fix-xogħol `lint` u għal darb’oħra ġewwa `check:docs-all` (`docs-sync-strict`) u l-hook pre-commit ta’ husky. ✅ **LLEST** — tneħħiet l-invokazzjoni standalone ta’ `lint`.
- **L-iskannjar tas-CVE** — ❌ **MHUX għaqda nadifa.** `audit:deps` jimblokka avviżi ta’ severità għolja u kritika (fuq runs mhux PR u fuq pull requests li jbiddlu manifest tad-dipendenza) u awditi mhux kompluti fil-ħames lockfiles kollha. `check:vuln-ratchet` (osv) ifalli fuq _rigressjoni_ meta mqabbel mal-baseline check-in u jirrifjuta kejl nieqes meta meħtieġ. Żomm it-tnejn biex jinżamm il-limitu fiss tas-severità ta’ npm, irċevuti indipendenti tal-awditjar tal-pakketti, u l-kontroll tal-baseline ta’ OSV.

### Eċċezzjonijiet għall-avviżi tad-dipendenzi

`config/quality/dependency-audit-exceptions.json` fih l-avviżi li `audit:deps` u
`check:vuln-ratchet` iwarrbu sakemm ma tistax tidħol soluzzjoni (`scripts/lib/dependency-audit-exceptions.mjs`).
Entrata ssemmi pakkett taħt verżjoni waħda, l-IDs GHSA li tkopri, il-ġenituri dev
permessi li jeħtieġuh, `expiresAt`, issue ta’ traċċar u r-raġuni. Entrata tapplika biss meta:

- kull kopja tal-pakkett taħt is-soluzzjoni f’dak il-lockfile tkun `dev: true` u meħtieġa biss mill-ġenituri dev elenkati (mogħdija ta’ produzzjoni tikkawża li l-gate tfalli);
- l-avviż ikun elenkat u mhux kritiku (avviż ġdid jew kritiku xorta jimblokka);
- ma jkunx skada, u r-rilaxxi l-aktar reċenti f’`retireWhenLatest` għadhom ma jiddependux fuq il-major fiss.

Iż-żieda jew l-estensjoni ta’ entrata hija deċiżjoni tas-sid. Entrata kurrenti: `tar` taħt 8.0.0 (#21921).

- **Sejbien taċ-ċikli** — ✅ **LLEST** (#15159 G-01/G-02). It-test l-antik hawnhekk kien isejjaħ lil `check:cycles` il-gate “aħdar u kkurat” u jiġġustifika li jinżamm jimblokka minħabba li `check:circular-deps` (dpdm) kien jirrapporta 91 ċiklu. Dak l-aħdar kien **aħdar falz**: `check:cycles` skannja 5 subdirettorji (450 fajl), qabad biss `import|export … from` statiċi, u neħħa kull speċifikatur `@/` u `@omniroute/open-sse/`, għalhekk ma setax jara ċ-ċikli ta’ import dinamiku + alias li kienu jiddominaw ir-repo. Irranġat: il-gate issa jimxi fuq `src` + `open-sse` (5023 fajl), jiġbor l-ispeċifikaturi mill-AST ta’ TypeScript (għalhekk `import("…")` jgħodd u `typeof import("…")` fil-pożizzjoni tat-tip ma jgħoddx), u jsolvi `paths` ta’ tsconfig. Isib **14** ċiklu, mhux 0. Peress li 14-il ċiklu eżistenti minn qabel ma jistgħux jiġu rranġati f’PR tal-gate, `check:cycles` issa huwa **ratchet** (`--ratchet`, limitu `metrics.cycles.value = 14` f’`quality-baseline.json`, `direction: down`) — jimblokka kwalunkwe _rigressjoni_ u l-għadd jista’ jonqos biss. Is-CI iħaddem `npm run check:cycles:ratchet`. It-tnaqqis gradwali jimxi ma’ **A-01**. `check:circular-deps` (dpdm) jibqa’ konsultattiv bħala t-tieni opinjoni usa’.
- **Il-kumplessità** — ✅ **LLEST** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): mixja waħda ta’ ESLint, tgħodd skont ruleId sabiex il-baselines ċiklomatiku + max-lines u konjittivi jibqgħu indipendenti; `check:complexity` / `check:cognitive-complexity` individwali jibqgħu għal `--update` lokali.
- **Kontra l-alluċinazzjoni ta’ `/api`** — ✅ **LLEST** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): inventarju FS wieħed ta’ `src/app/api`, openapi-routes + docs-symbols għadhom jirrapportaw b’mod indipendenti; l-individwi jibqgħu għal runs lokali.
- **`check:node-runtime` jaħdem fi 11-il xogħol** — ⚠️ **ROI baxx.** Kull wieħed juża runner separat u l-kontroll jieħu <1s; l-iffrankar totali huwa ta’ madwar 10s, bi telf ta’ guard irħis għal kull xogħol. Mhuwiex ta’ min jagħmel dan it-tibdil kollu.
- **`typecheck:noimplicit:core` fuq il-lint tas-CI** — ✅ **tneħħa mix-xogħol lint** (kien konsultattiv `continue-on-error`); il-wiċċ tat-tip li jimblokka huwa `typecheck:core` + `check:type-coverage`. L-iskript lokali nżamm.

### Aqleb / iddeċiedi (politika tal-operatur)

- `check:openapi-security-tiers` (konsultattiv) — ❌ **Ma jistax jinqaleb b’mod nadif.** Joħroġ 0 iżda jwissi li diversi rotot `traffic-inspector` taħt `LOCAL_ONLY_API_PREFIXES` m’għandhomx l-annotazzjoni `x-loopback-only: true`. L-infurzar tiegħu jeħtieġ li l-ewwel jiżdiedu dawk l-annotazzjonijiet ma’ `openapi.yaml`.
- `typecheck:noimplicit:core` (konsultattiv) — fil-biċċa l-kbira huwa assorbit mir-ratchet li jimblokka `check:type-coverage`. Aqilbu għal ratchet jew neħħi t-tieni pass redundanti ta’ `tsc`.
- `test:vitest:ui` (issa **jimblokka**) — il-fallimenti eżistenti minn qabel huma esklużi b’mod espliċitu f’`vitest.config.ts` b’kummenti ta’ traċċar `// #8618`; fallimenti ġodda jfallu x-xogħol.
- `check:secrets` (gitleaks, ratchet li jimblokka ffriżat fuq 3 pożittivi foloz dokumentati) — ħalli l-allowlist tat-3 tilħaq 0, jew iddegradah għal konsultattiv. Jikkoinċidi ma’ secret-scanning nattiv ta’ GitHub + `check:public-creds`.
- `check:pr-evidence` (jimblokka, ifittex fil-proża tal-korp tal-PR) — riskju għoli ta’ pożittivi foloz; jekk jitneħħa jdgħajjef l-infurzar ta’ Hard Rule #18, għalhekk din hija deċiżjoni ġenwina ta’ politika.
- `semgrep` (standalone konsultattiv) — jikkoinċidi ma’ CodeQL għall-familji OWASP; ikkonnettja l-baseline tiegħu ma’ ratchet jew neħħih.

## Dokumentazzjoni Relatata

- Supply-chain (provenjenza, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). Iqabbel is-sett taċ-ċavetta tal-weraq ta 'kull `src/i18n/messages/<locale>.json` ma `en.json` u jfalli fuq kwalunkwe werqa assenti jew żejda, irrispettivament minn meta ġiet miżjuda ċ-ċavetta. `__MISSING__:` placeholders jgħoddu bħala preżenti (il-kontenut tagħhom huwa n-negozju tal-bieb tal-proporzjon). Hija l-kompliment assolut taż-żewġ gradi diff-based/percentage : `check-ui-keys-coverage` jinforza art ta' 80 % għal kull lokal (43 ċwievet assenti minn ~ 13,000 għadhom jinqraw 99.7 %) u `check-new-key-coverage` jiġġudika biss iċ-ċwievet li PR iżid maż `en.json`. Lott tal-lokal huwa ġġenerat mill- `en.json` tal-ġurnata li tinqata' l-fergħa tagħha u tittraduċi għal jiem filwaqt li l-bażi tibqa 'żżid iċ-ċwievet; il-lott PR ma jżid l-ebda ċavetta innifsu, għalhekk iż-żewġ aħwa baqgħu siekta meta l-lott 1 (#13044) niżel 43 ċwievet qasir f’disa’ lokali u l-lott 2 (#13660) 10 ċwievet qasir fi tmienja (2026-09-15). Waħħal aħmar bi `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; werqa `extra` tfisser li s-sors niżelha — `sync-ui-keys` qatraha (`--prune-extra`, id-default). `--warn` rapporti bla ma jonqsu. `--catalog=cli` imexxi l-istess paragun fuq `bin/cli/locales` (`npm run i18n:check-keys:cli`); iż-żewġ passi jgħixu fl-impjieg `i18n-ui-coverage`. Il-verifika assoluta hija l-modalità tar-rilaxx biss: karatteristika PR tara `SKIP reason=pr-mode` u l-iffissar taħdem fl-aġġornament tar-rilaxx jew mewġa ta 'traduzzjoni, qatt f'karatteristika PR; PR li jibdel il-katalgi tal-lokal għandu kull wieħed minnhom iġġudikat kontra l-bażi tal-għaqda minflok (ara "Żewġ modi" taħt xogħol `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n gate

Aħwa `check-ui-value-drift`. Dak jaqbad valur Ingliż li kien** miktuba mill-ġdid** filwaqt li t-traduzzjonijiet tagħha tħallew lura; dan jaqbad ċavetta Ingliża li kienet** miżjud** filwaqt li xi lokali qatt ma rċevewh.

`check-ui-keys-coverage` ma tistax tara din il-klassi: tinforza perċentwal ta' livell għal kull lokal, u ħdax-il ċavetta assenti minn ~ 13,000 iħalli kopertura f'99.9%. Persentaġġ għal kull lingwa ma jistax jesprimi "din il-karatteristika mibgħuta mhux tradotta" — karatteristika sħiħa tista' tinżel f'lokal ġdid mingħajr test u qatt ma tmexxi n-numru.

L-inċident li jikkodifika: Il-Fażi 3 tal-Orchestration Canvas ittraduċiet il-ħdax-il ċavetta tagħha fit-42 lokalità li kienu jeżistu dak iż-żmien. Sigħat wara l-lott tal-lingwa tal-UE (#13044) ħa r-repo għal 51 lokal, u d-disa’ ġodda (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) qatt ma rċevewhom. `deepMergeFallback` jissostitwixxi l-Ingliż għal ċavetta assenti, għalhekk il-modalità tal-falliment kienet UI mhux tradotta aktar milli UI — vojta reali, u siekta mill-kostruzzjoni.

Bħal aħwa huwa** diff-konxju** , billi tqabbel l-Ingliż fil-bażi tal-għaqda kontra s-siġra tax-xogħol, għalhekk lakuni pre-eżistenti jibqgħu ffriżati u l-bieb ma kellu bżonn l-ebda migrazzjoni biex jinxtegħel.

**Marker `__MISSING__:<english>` ma jissodisfahx (mill-2026-09-17).** Kien ikun id-differiment dokumentat — ir-runtime jaqa' lura biex jikkoreġi — bl-Ingliż sakemm tmien karatteristika PRs fuq 2026-09-16 żiedu 61 ċavetta u ttimbraw il-markatur fil-65 lokalitajiet kollha minflok ma jittraduċi: dan il-bieb aċċetta kull wieħed, xejn mblokka l- PRs, u l-imblukkar gate r-translation imbagħad fallew il-proporzjoni 3.2 % > 2.5 % + 0.5). Marker issa huwa ġġudikat bħala traduzzjoni assenti. Mod ta 'rilaxx biss mill-2026-11-13: karatteristika PR tara `SKIP reason=pr-mode`, u fuq ir-rilaxx PR (`BASE_REF=origin/main`) il-bieb jiġġudika kull ċavetta li ċ-ċiklu miżjud. Waħħal aħmar fl-aġġornament tar-rilaxx jew mewġa ta 'traduzzjoni ma' `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, jew il-lokalijiet kollha b'mod parallel ma ' `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, jirrifjuta li jibda mingħajr l- `OMNIROUTE_TRANSLATION_*` env). Ċavetta li trid tibqa' bl-Ingliż (isem product/engine/flag ippinjat) tappartjeni `scripts/i18n/untranslatable-keys.json`, qatt wara markatur. `vi` jipprojbixxi l-markers għal kollox (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parked-test gate

Fajl fil-lista `exclude` ta' `vitest.config.ts` huwa test li ma jaħdimx, u qisu kopertura għal min jaqra s-siġra. Tnejn u sittin fajl akkumulaw wara l-kumment `// #8618 — pre-existing failure; remove this exclusion when fixed`. Il-ħarġa #8618 ingħalqet fl-2026-08-11 filwaqt li l-lista li segwiet kibret minn 45 entrata għal 62, kull waħda ġdida wiret kumment li jindika kwistjoni mejta. Meta l-lista kienet finalment imkejla fajl b'fajl (#13204),** 51 mit-62 għaddew kontra s-siġra attwali mingħajr ebda bidla fis-sors** .

Il-bieb jeħtieġ kull esklużjoni li tissolva għal fajl reali biex (a) issemmi kwistjoni ta 'traċċar u (b) tidher `config/quality/vitest-exclusions.json` bl-istatus imkejjel tagħha, għalhekk iż-żieda ta' waħda hija diff revedibbli f'fajl iddedikat aktar milli linja waħda aktar f'firxa ta '60 dħul. Deliberatament ma jerġax iwettaq it-testijiet esklużi — li jiswa ~ 10 minuti u jappartjeni għal xogħol perjodiku; l-inventarju jirreġistra meta kull wieħed tkejjel l-aħħar.
