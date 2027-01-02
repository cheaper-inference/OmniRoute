# Quality Gates Reference (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Wannan takarda ita ce madogara mafi inganci ga dukkan ƙofofin ingancin CI a OmniRoute.
Tana bayyana kowace ƙofa, abin da take tantancewa, aikin CI da take gudana a cikinsa, ko tana amfani da
ma’aunin ratchet ko tsarin wucewa/faɗuwa, da kuma ko tana hana ginin ci gaba ko kuwa shawara ce kawai.

Don taƙaitaccen bayani da tsarin allowlist, duba sashen "Quality Gates & Ratchets"
a cikin `AGENTS.md`. Don nazari mai zurfi, rarrabuwar matakin balaga, da tsarin
maimaitawa wanda bai dogara da takamaiman kayan aiki ba na wannan tsarin, duba
[Jagorar Ƙofofin Inganci](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Ƙofar kaya da bayanan kisa

### Shigar ɗan takara

CI da Ƙofar Ƙofar Ƙofar Ƙofa tana fitar da tabbataccen hukunci: `Gate / CI` da `Gate / Quality`. Manufofin shigar da sigar su ta ƙididdige kowane aiki na sama kamar yadda ake buƙata ko shawara. Dole ne aikin da ake buƙata ya yi nasara: ɓacewa, sokewa, tsallakewa, jiran sakamakon da ba a san shi ba ba zai iya kafa PASS. Ingantacciyar takaddun shaida-kawai ko rarrabuwar kasida-kawai na iya sa layin lamba ba ya aiki; a PR ba tare da lambar ba sannan yana bin aikin `test-doc-pinned` (sharadi `pr-without-code`) maimakon; daftarin PR ba dan takara karbabbe ba ne. Alamar `hotfix` baya barin shaida.

Dukansu ayyukan aiki suna rufe PRs cikin rassan main/release, turawa zuwa `main`, aikawa da hannu da abubuwan haɗin gwiwa. Tura, aikawa da haɗa-ƙungiyar suna gudanar da cikakken zaɓi. Turawa zuwa `release/**` baya fara su (2026-10-18): kowane canji ya riga ya aiwatar da matrix akan PR ɗin sa kuma haɗin haɗakar aikin Sakin-Green (`docs/ops/RUNNER_BOX.md` → Hosted line). Forks da ƙungiyoyi masu haɗaka suna amfani da masu gudu da aka karɓa don ayyukan da in ba haka ba zaɓaɓɓen masu gudu da kansu; Dole ne a tabbatar da isassun ƙarfin da aka karɓa kafin fitowa.

PR na yau da kullun yana gudanar da zaɓe mai sauri. Hanyoyin `full-code` na manufofin shigar (kunshin kayan tarihi, hayakin Electron, Bun SQLite, tsarin muhalli da abokan ciniki) suna gudana ne kawai akan daftarin layin Mergify ko kuma kan cikakken gudu: `gh workflow run ci.yml --ref <branch>`. Gidan haɗin kai (`test-integration`, shards biyu) ya bar waɗannan hanyoyi akan 2026-11-28 kuma yana gudana akan kowane shirye-shiryen lambar PR: yayin da yake gudana kawai a cikin batch na omni-queue batch, wani PR wanda ya karya gwajin haɗin kai ya kasance kore da kansa kuma ja a cikin tsari.

Mai binciken E2E (`test-e2e`, shards tara, yanayin `e2e-surface`) ya bar su a kan 2026-11-29 saboda wannan dalili: #21442 ya canza tsarin dashboard, ya tsallake E2E akan nasa CI kuma ya kasa wani takamaiman bayani a cikin jerin jerin gwano. Cikakkun gudu har yanzu yana gudanar da shi ga kowane bambanci tare da lambar da ba gwaji-kawai ba. PR da aka shirya yana gudanar da shi, kuma `Gate / CI` yana buƙatar shi, lokacin da bambance-bambancen ya taɓa saman E2E ; sauran PRs su tsallake shi. Fitowar filaye ɗaya ce, `e2eSurface` (`touchesE2eSurface()` a cikin `scripts/quality/classify-pr-changes.mjs`), karanta ta duka `if` aikin da yanayin shigar. Yana karanta abin da PR ke canzawa a saman tukwici na tushe: fayilolin haɗin gwiwar suna yin gwajin gudu, akan iyayensa na farko (`scripts/quality/pr-merge-files.mjs`, ya wuce tare da `--e2e-surface-from`). Sauran tutoci suna karanta `base.sha..head.sha`, kuma a kan PR a bayan gindinsa wanda ya bambanta kuma ya lissafa, juyawa, abin da tushe ya canza tun lokacin reshe (#21344, 103 ya aikata a baya: fayilolin 333 akan 8). Lokacin da lissafin haɗin gwiwar ba a iya karantawa ba, `e2eSurface` shine `true`. Falo:

- da ke dubawa: yankin canjin `ui` (`src/app/(dashboard)/**` da `src/shared/components/**`), sauran `src/app/**` ba tare da `src/app/api/**` ba kuma ba tare da masu sarrafa hanya ba (shafukan da ke waje da dashboard, da shimfidu, `globals.css`, shafukan kuskure) da kuma siyar da kit `packages/ui-kit/**`, a kowane hali ba tare da gwaje-gwaje da takardun su ba;
- shigarwar kowane shafi yana tafiya ta hanyar: `src/proxy.ts` da `src/server/authz/**` (bututun authz ya yanke shawarar samun damar shiga kowane shafi, hanyar da za a haɗa da `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (ciwon `next`, `react` ko `@playwright/test` suna canza app ko mai gudu na suite), `src/i18n/request.ts` da `src/i18n/routeNamespaces.generated.json`, ba tare da gwaje-gwaje da takaddun su ba;
- Fayilolin suite: `tests/e2e/**` ba tare da fayilolin `*.test.*` a wurin ba (`ecosystem`, `protocol-clients` da `system-failover` na wasu ayyuka ne; Playwright's `testMatch` shine `**/*.spec.ts`, don haka abin da ake ƙidayawa shine ƙayyadaddun bayanai da kayayyaki da ke gefen su waɗanda suke shigo da su), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` da `scripts/dev/run-next-playwright.mjs` (sabar Playwright ta fara).

An bar shi da gangan, don haka irin wannan PR har yanzu yana saduwa da ƙayyadaddun bayanai E2E a farkon tsari na omni-queue:

- `package.json` kadai: rubutunsa yana canzawa sau da yawa kuma ba sa canza app (ciwon abin dogaro kuma yana canza `package-lock.json`, wanda ke ƙidaya);
- `public/**`: fayilolin da uwar garken ke aiki kamar yadda suke;
- `src/i18n/messages/**`: kasida-kawai diff ba code ba ne, don haka gina aikin E2E ba ya gudana a gare shi, kuma fassarar fassarar tana cikin sakin;
- ƙugiya da aka raba a waje da waɗancan hanyoyin: babu prefix na hanya da ke iyakance su ba tare da jadawali mai shigo da kaya ba;
- lambar baya: `src/app/api/**` da kowane mai kula da hanya ta gaba (`route.ts`, `.tsx`, `.js`, `.mjs`) wani wuri ƙarƙashin `src/app/**`, kamar `src/app/a2a/route.ts` da `src/app/healthz/route.ts`. Mai kulawa a ƙarƙashin `src/app/(dashboard)/**` yana zama a cikin yankin `ui`.

PRs wanda ke bin ɓangarorin tara kafin `Gate / CI` tun wannan yanayin, ban da fasalin PRs a saman:

- sakin PR zuwa `main`, da zarar ya fita daftarin aiki: haɗewarsa yana ɗaukar dukan zagayowar;
- sync-back PRs (`main` a cikin `release/vX.Y.Z` na gaba) wanda haɗuwa ya kawo fayil ɗin dubawa ko ɗaya daga cikin abubuwan da ke sama;
- Robot PR daga `chore/derived-refresh` lokacin da ya canza `config/quality/e2e-timings.json`.

Kowane rasidin JSON yana gano SHA da aka bincika, tafiyar tafiyar aiki da ƙoƙari. CLI ya ƙi rashin daidaiton checkout/event SHA. Gwajin aikin aiki yana ɗaure membobin manufofin zuwa jerin `needs` na aikin hukunci don haka sabon layin ko cirewa ba zai iya ɓacewa cikin shiru ba. Rasidun sun shafi nasu tsarin tafiyar da aikin, ba buguwa ba, turawa, ko abubuwan ciki na na'urar daukar hotan takardu na ba da shawara. Kunna sunayen rajistan biyu a cikin dokokin reshe shine canjin gudanarwa na daban; ƙara waɗannan ayyukan ba shi da kansa ya kare reshe.

### Haɗa jerin gwano

> **2026-11-19: layin Mergify ya yi ritaya** (shawarar mai gida). `.mergify.yml` baya bayyana jerin gwano kuma ya ƙi umarnin Mergify waɗanda ke haɗa ko sake rubuta buƙatun ja. Ana haɗe PRs ta hannu da hannu ƙarƙashin ƙa'idodin ma'ajin "Bukatar kofofin kore akan sakin aiki" (`Gate / CI` + `Gate / Quality`) har sai omni-queue yana gudana cikin yanayin rayuwa, kuma ta hanyar layin-kowane bayan haka ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Gudanar da aikin aikin Mergify da aka kwatanta a ƙasa yana cikin `ci.yml` da `quality.yml`, amma ba a sake buɗe daftarin Mergify ba.

Alamar `queue` tana aika PR zuwa layin Mergify (`.mergify.yml`). Mergify yana buɗe daftarin PR akan reshen `mergify/merge-queue/`, CI yana gudanar da cikakken zaɓi a wurin, kuma asalin PR yana haɗuwa lokacin da `Gate / CI`, `Gate / Quality` da `Merge integrity (changelog + generated skills)` suka wuce.

Bayan dequee, tura ba koyaushe yana neman PR. Yi comment `@mergifyio queue` akai.

### PR title/body gyare-gyare da retargets

`ci.yml`, `quality.yml` da `api-route-typecheck.yml` saurari waki'ar `pull_request` `edited`, wanda GitHub ya aiko da abubuwa guda biyu mabanbanta:

- **Canjin tushe** (retarget, kamar yadda a kowane saki-daskare). Taron yana ɗauke da `changes.base`. Gudun yana amfani da rukunin haɗin gwiwar da aka raba, don haka yana soke tsayayyen gudu akan tsohon tushe. Kamar `synchronize`, yana gwada haɗin gwajin GitHub na PR, amma retarget ba koyaushe yana sake gina wannan haɗuwa ba: a lokacin daskare GitHub yana riƙe ɗan ƙasa da awanni 12, kuma gudu yana sake gwada tsohon tushe. `scripts/release/rehome-open-prs.mjs` yana jira na waɗannan sa'o'i 12, kuma `--recheck` ɗinsa yana lissafin PRs wanda CI na ƙarshe ya gudana akan tsohon tushe. Ka'idar tana cikin `scripts/release/lib/test-merge.mjs`.
- **Gyaran take ko jiki** (`changes.title` or `changes.body`, no `changes.base`). Bots suna yin buƙatun ja da yawa: Mergify yana rubuta taƙaitaccen jerin gwano a cikin tsararrun sa, CodeRabbit taƙaicensa, Blacksmith app na ƙafarsa. Irin wannan gudu yana ɗaukar ƙungiyar haɗin gwiwa (`-metadata-edit-<run_id>`), don haka ba zai iya soke ainihin gudu akan kai ɗaya ba, kuma kowane aiki yana tsallakewa, an haɗa `Merge integrity`. Gudu ya ƙare `skipped`.

Lamarin `edited` wanda sunan ba canji yana gudanar da komai.

Dubawa biyun da suka karanta rubutun suna sake gudana akan take ko gyaran jiki, a cikin ƙaramin aikin nasu, `pr-metadata-checks.yml` (duba `PR metadata checks`): `check-ai-attribution.mjs` akan take da jiki, da `check-pr-evidence.mjs` akan jiki. Yana tsallake zane-zane da buƙatun ja na rufewa. Babu dokar reshe ko jerin gwano da ke buƙatar sa, kuma baya canza hukuncin `Gate / CI`: buƙatun ja da ke ja a can saboda jikinsa har yanzu yana buƙatar turawa bayan gyara.

Aikin da aka tsallake ana kiransa da `name:` wanda ba a kimanta shi ba, don haka kowane aikin da mabukaci ya karanta da suna (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) yana da sunan furci. Aikin da aka tsallake na gudanar da gyara sannan bai taɓa ɗaukar sunan da ake buƙata ba, kuma rajistan gudu na ainihi yana zama sabon sunan wannan sunan don ƙa'idodin reshe, Mergify da omni-queue. Duban da aka tsallake tare da sunan da ake buƙata za a karanta kamar yadda aka wuce ga dokokin reshe kuma kamar yadda aka kasa yin Mergify, wanda ya ƙaddamar da #18961 akan ɗaya (2026-11-04). layi-layi-komai baya barin gudu wanda ya ƙare `skipped` ya maye ainihin gudu akan wannan kan ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). An kulla kwangilar ta hanyar `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` da `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Riƙe shaida a cikin mai rage karɓa

`scripts/quality/validate-release-acceptance.mjs` yana rage tsarin da aka kawowa da bayyanarsa; bai tabbatar da cewa shirin ya shafi cikakken bututun sakin ba. Rahotonta yana saita `releaseAcceptance: false` a sarari , koda lokacin da wannan shirin ya kasance `VERIFIED`. Gudun aikin `release-acceptance.yml` har yanzu yana amfani da kayan gyara inuwa, ba ainihin gini ba, fakiti, taya ko rasidun tallatawa.

CLI yana buƙatar `--evidence-root` don tabbatar da shaidar da aka riƙe. Ana warware fayilolin azaman `<evidence-root>/<artifact_id>/<member>` kuma ana hashed azaman SHA-256. Rikodin PASS ba tare da shaida ba, fayil ɗin da ya ɓace ko canza, hanya mara lafiya ko alamar haɗin gwiwa yana hana tabbatarwa. Fayilolin da suka ɓace ba su yi daidai da ɓangarorin rajistan ayyukan nasara ba. Canjin SHA/run/attempt da ke wanzu sun kasance masu zaman kansu: madaidaitan bytes ba za su iya ceton dattijon rasit ba. Mutuncin fayil ba hujja ba ce ta sahihancin aiwatarwa ko haɓaka kayan tarihi.

### Ingantattun sikanin sikandire

Ƙirar npm-alaas da aka ƙirƙira da zama memba na sikelin-scan suna rayuwa a cikin `config/quality/gate-manifest.json`. Gudun `npm run check:gate-manifest` don inganta sunayen rubutun da ainihin umarni akan `package.json`; kari, cirewa da drift umarni sun gaza duka ƙugiya na gida da ayyukan rarrabuwa a cikin CI. Laƙabi ba aikin gudana ba ne, misali matrix ko shari'ar gwaji: dole ne a gabatar da waɗannan ƙididdiga azaman masu musanyawa.

Yi amfani da `npm run quality:scan -- --list` ko `npm run quality:scan:fast -- --list` don bincika sunayen laƙabi da aka zaɓa ba tare da aiwatar da su ba. Mai gudu yana kiran wurin shigarwa na npm, don haka lokacin aiki (ciki har da Bun inda aka saita) ana kiyaye shi. Bayanin yana yin rikodin laƙabi a wajen waɗannan bayanan martaba kamar yadda aka kira daban, kuma an hana umarnin kulawa a bayanan bayanan karantawa kawai.

Waɗannan bayanan martaba suna rufe siginar tsaye kawai. Ba sa tabbatar da gwajin samfur, ɗaukar hoto, marufi, cak na waje ko cikakken yarda da ɗan takara. Shigar da kwararar aiki yana amfani da haɗin `config/quality/admission-policy.json` da `scripts/quality/admission-verdict.mjs`. Bayanan martaba-mai lura sun kasance daban; duba cak da rasidun da suka dace da kansu. Ana bayyana cikakkun umarnin mai duba a cikin `config/quality/release-green-static-profile.json`, gami da `audit:deps`, zaɓin gwajin maye gurbi da bincikar fassarar. Mai ɗaukar kaya yana tabbatar da umarnin npm akan package.json da ƙirar CI/Quality ; yana ƙin drift maimakon aiwatar da alamun harsashi a matsayin hujja. Fitowar na'urar daukar hotan SKIP/INCOMPLETE ba zai iya kafa PASS. Bayanan martaba yana yin rikodin keɓanta na waje kuma baya maye gurbin ɗaukar hoto, gwajin matrices, fakiti ko shaidar turawa. Ƙididdiga na ƙasidar da ke ƙasa abin tunani ne, ba hujjar cewa kofa ta gudu ba.

Rubutun suna rayuwa ƙarƙashin `scripts/check/` (ƙofofin siyasa) da `scripts/quality/` (injin ratchet). CI tushen gaskiya shine `.github/workflows/ci.yml`.

### Saki hanyar sauri ta PR (`quality.yml`)

`.github/workflows/quality.yml` yana cika CI akan main/release PRs, turawa zuwa `main`, aikawa da haɗa ƙungiyoyi. PRs yi amfani da bincike mai sauri-tace. An cire kwafin ginin da aka kashe na dindindin; cak na ainihin build/package/boot ya kasance a cikin CI. Rukunin suite da vitest suna gudana ne kawai a cikin CI (`Unit Tests (N/16)` da `Vitest`).

| Ayuba                                            | Iyakar                                                                                                                             | Toshewa                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs da docs-duk                                                                                           | Ee                           |
| `Fast Quality Gates`                             | Code PRs; A tsaye yana duba babu aikin ci.yml da yake gudana, sabon-code ratchets, TS7 ratchet, mantuwar gwajin ƴan uwan (shawara) | Ee                           |
| `Impacted unit tests (TIA shadow)`               | Code PRs; naúrar tana gwada tasirin canjin, azaman shaida ga #8084 (a wajen `Gate / Quality`)                                      | A'a                          |
| `Merge integrity (changelog + generated skills)` | Ba daftarin PRs; canje-canje da ƙirƙira haɓaka fasaha                                                                              | Ee, gami da cokali mai yatsu |

#### Rahoton gwajin 'yan uwa da aka manta

`npm run check:forgotten-sibling-tests` yana gudana azaman matakin nasiha na `Fast Quality Gates` kuma yana sake amfani da mai warware shigo da kaya bayan taswirar tasirin gwajin. Ga kowane samfurin samarwa da aka canza, yana bayar da rahoton sarƙoƙi na `changed module/symbol -> static consumer -> candidate sibling test` lokacin da gwajin ɗan takarar ya ɓace daga bambance-bambancen buƙatun ja. Ana adana taƙaitaccen bayanin Markdown da sakamakon JSON azaman kayan aikin `forgotten-sibling-tests` don daidaitawa kafin kowane toshewa.

Sake fitar da ganga da shigo da kaya masu kuzarin gani ne kawai; ba su taɓa haifar da gano abin toshewa ba. Abubuwan da aka bita suna rayuwa a cikin `config/quality/forgotten-sibling-allowlist.json`. Kowane shigarwa dole ne ya ambaci mabukaci da gwajin ɗan takara, bayar da takamaiman dalili, kuma ya danganta batun GitHub ko buƙatar ja. An kasa rufe shigarwar mara kyau. Keɓancewa ba za su iya murkushe gwajin ɗan takara da aka goge ba ko bambancin da ke ƙara `.skip`/`.todo`; tabbatar da rauni da sauran abin rufe fuska sun kasance mallakin ƙofar `check:test-masking` mai zaman kanta.

### Ayuba: `lint`

Yana gudana don canje-canjen lamba a cikin shigar PRs zuwa `main` ko `release/**`. Tubalan sun haɗu akan gazawar.

| Rubutun (`npm run ...`)           | Yana tabbatarwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Toshewa                                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `check:node-runtime`              | sigar Node.js tana cikin kewayon da aka goyan baya                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ee                                     |
| `check:cycles`                    | Ana shigo da madauwari a duk faɗin `src/` + `open-sse/` ( tushen AST, tsconfig `paths` warware). Bare yana fita 1 a duk lokacin da kowane zagayowar ya wanzu (ba a rufe tun #15281) kuma yana lissafin SCCs. `check:cycles:ratchet` (abin da CI ke gudana) yana toshe lokacin da ƙidayar ta zarce silin `metrics.cycles` a `quality-baseline.json` — a halin yanzu 14, `direction: down`, don haka yana iya faɗuwa kawai (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da (rasa)                              |
| `check:boundary`                  | haɗakar `open-sse → src` : keɓaɓɓen shigo da fayil-zuwa-fayil daga injin zuwa cikin app (`scripts/quality/measure-boundary.mjs`; jeri na gefen shine v4 core/module-split remediation backlog). Bare = rahoton shawara (daidai da `quality:boundary`). `check:boundary:ratchet` (abin da CI ke gudana, shima a cikin `quality.yml` fast-gates ratchet loop) toshe lokacin da ƙidayar ta zarce silin `metrics.boundaryOpenSseToSrc` a cikin `quality-baseline.json` — iri a ma'aunin 771, `direction: down`; `--update` yana rage shi kawai; Dangin tushe akan PRs (`--base-ref`, duba ƙasa)                                                                                                                                                                                                                                                                                                                                      | Da (rasa)                              |
| `check:route-validation:t06`      | tsare-tsaren Zod suna kan duk hanyoyin (manufofin Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ee                                     |
| `check:any-budget:t11`            | ƙidaya `@ts-expect-error // any` bai wuce kasafin kuɗi ba (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ee                                     |
| `check:provider-consistency`      | Kowane mai bayarwa a cikin `providers.ts` yana da madaidaicin shigarwa a cikin `providerRegistry.ts` (kuma akasin haka, cikin jerin izini)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ee                                     |
| `check:model-lifecycle`           | Teburan kewayawa da hannu guda uku sun kasance daidai da hoton zagayowar rayuwa da aka duba (#11503): `FITNESS_TABLE` (`taskFitness.ts`) babu alamar id mai ritaya da `REGISTRY` zai iya bi; kowane maƙasudin `BUILT_IN_ALIASES` yana nan a cikin `REGISTRY` kuma baya nan daga hoton-id mai ritaya; duk id mai ritaya har yanzu yana cikin `REGISTRY` ana tura shi ko a jera shi a cikin `allowedRetiredInCatalog`; kuma babu tushen `DEFAULT_DEGRADATION_MAP` ko manufa da ya bayyana ya yi ritaya a wannan hoton. Wannan baya tabbatar da cewa a halin yanzu ana amfani da samfurin ta hanyar kai tsaye. — na kan layi yana kwatanta da `config/quality/model-lifecycle.json`, an wartsake da hannu tare da `npm run quality:refresh-model-lifecycle` (cibiyar sadarwa; ba a haɗa shi cikin CI). `allowedRetiredInCatalog` bera ne mai ƙonawa: ƙara shigarwa kawai tare da batun bin diddigi.                                 | Ee                                     |
| `check:fetch-targets`             | Kowane `fetch("/api/...")` a cikin abokin ciniki-gefen `src/` yana warwarewa zuwa ainihin `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ee                                     |
| `check:deps`                      | Duk `npm install` -able deps a fadin kowane `package.json` a cikin repo suna cikin `dependency-allowlist.json`; sabbin fakitin da ba a lanƙwasa ko gangare masu tuta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ee                                     |
| `audit:deps`                      | npm duba duk fayilolin kulle masu zaman kansu guda biyar (tushen, Electron, OpenCode plugins v1/v2 da mai bayarwa). Shawarwari masu girma da mahimmanci suna toshe buƙatun ja wanda ke canza `package.json` ko `package-lock.json` na waɗannan tushen, da duk wanda ba na PR ba (Sakin-Green na dare yana buɗe tushen-ja); sauran buƙatun ja suna samun gargaɗi. Bita, keɓantawar ƙarewa a cikin `config/quality/dependency-audit-exceptions.json` (an raba tare da `check:vuln-ratchet`) na iya rufe da aka jera, shawarwari marasa mahimmanci na fakitin dev-kawai; duba "Keɓantattun shawarwarin dogaro" a ƙasa. Binciken da ya ɓace ko gazawa shine INCOMPLETE da toshe. Ana ajiye hashes na kulle-kulle-kowane-lokaci da rahotanni.                                                                                                                                                                                         | Ee                                     |
| `check:lockfile`                  | Mutuncin kowane `package-lock.json` da aka sa ido (tushen, Electron da fakitin OpenCode ) — https rajista, hashes na mutunci, adiresoshin da suka dace da sunan fakitin, babu mai masaukin da ya soke.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ee                                     |
| `check:licenses`                  | Jerin izinin lasisi SPDX don abubuwan dogaro da samarwa                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ee                                     |
| `check:tracked-artifacts`         | Babu ginanniyar kayan tarihi / aikata `node_modules` symlinks (kuma yana gudana cikin husky pre-commit; pre-turawa yana da niyya haske — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ee                                     |
| `check:ai-attribution`            | Babu AI/bot `Co-Authored-By` tirela ko ƙafar AI-ƙarni a cikin PR da ke aikatawa, take ko jiki — Hard Rule #16 (a cikin madauki na `quality.yml` fast-gates don PR→ `release/**` — yana karanta nauyin taron, babu-op kashe PRs — da mataki na PR-kawai a cikin `ci.yml` lint don PR→ `main`; kuma an yarda copsky `commit-msg` ; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ee (idan an zartar)                    |
| `check:vitest-exclusions`         | Kowane keɓanta Vitest suna suna batun bin diddigi kuma yana bayyana a cikin `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ee                                     |
| `check:file-size`                 | Fayilolin tushe (`.ts`/`.tsx` a cikin `src/`, `open-sse/`, `electron/`, `bin/`) tsaya a cikin `cap` da fayilolin gwaji (`*.test.ts(x)`) a cikin `testCap`; Fayilolin da aka daskare a cikin `file-size-baseline.json` (`frozen` / `testFrozen`) dole ne su wuce girman da aka yi rikodin su                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ee                                     |
| `check:error-helper`              | Amsoshin kuskure a cikin executors/handlers yi amfani da `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Dokokin #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ee                                     |
| `check:migration-numbering`       | Sunayen fayil ɗin ƙaura: tsohuwar jerin `001`–`241` an daskare kuma sabbin fayiloli sune `YYYYMMDDHHMMSS_<description>.sql`. A kan tushen PR yana kin ƙaura da aka cire, wanda aka sake masa suna ba tare da shigarwar dacewa ba, da mara tsari ko gyara wanda tsarinsa na ƙarshe ba ya tafiya. Hakanan yana gudana a cikin husky pre-commit ƙugiya lokacin aiwatar da matakan fayil a ƙarƙashin `src/lib/db/migrations/` (sunaye, kwafi da daskararrun jerin kawai; kwatanta tare da tushe yana tsayawa a CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                          | Ee                                     |
| `check:public-creds`              | Babu ainihin OAuth `client_id`/`client_secret` ko maɓallan gidan yanar gizo na Firebase a wajen `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ee                                     |
| `check:db-rules`                  | Babu danyen SQL a wajen tsarin `src/lib/db/` ; babu ganga-shigo da ganga daga `localDb.ts` (Hard Dokokin #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ee                                     |
| `check:known-symbols`             | Masu aiwatar da masu ba da izini, dabaru, da masu fassarar da aka yi rajista a cikin tebur ɗin aika su sun dace da fayilolin da ke kan faifai — babu alamomin marayu ko waɗanda ba a bayyana ba.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ee                                     |
| `check:route-guard-membership`    | Duk hanyar da ta haifar da tsarin yaro ana rarraba ta ta `isLocalOnlyPath()` (Hard Dokokin #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ee                                     |
| `check:test-discovery`            | Kowane fayil `*.test.ts` / `*.spec.ts` a cikin repo ana tattara shi ta aƙalla mai gudu ɗaya (ratchet: jerin marayu a cikin `test-discovery-baseline.json` kawai zai iya raguwa)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ee                                     |
| `check:test-tla-order`            | Babu fayil ɗin `node:test` ƙarƙashin `tests/unit` da yayi rijistar gwaji, ya sami babban matakin `await`, sannan yayi ƙarin rijista (#18045; ratchet: `test-tla-order-allowlist.json` zai iya raguwa kawai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ee                                     |
| `check:agent-skills-sync`         | Ƙirƙirar ƙwararrun ƙwararrun sana'o'in kayan tarihi sun dace da kasidar tushen su (babu drift). Yanayin sakin yana duba kowace fasaha; Siffar PR (yanayin `pr` ) yana bincika ƙwarewa kawai waɗanda rubutun da aka ƙirƙira yana gyara — duba [Fayilolin da aka ƙirƙira da tushen tushe.](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ee (idan an zartar)                    |
| `check:provider-asset-provenance` | Mai ba da logos/assets yana ɗauke da shigarwar da aka yi rikodi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ee                                     |
| `lint:json`                       | JSON daidaita fayilolin ɓarna kuma ku gamsar da ƙa'idodin repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ee                                     |
| `typecheck:core`                  | harhada TypeScript ba tare da kurakurai ba ( gargaɗin shawara kawai)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ee                                     |
| `typecheck:noimplicit:core`       | Tsananin `noImplicitAny` — mai kallon gaba; yawancin wuraren kiran da suka rigaya har yanzu suna buƙatar bayanai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Nasiha** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s curated 27-file allowlist baya haɗa da kowane dashboard TSX, kuma `next build` bai taɓa taɓa buga shi ko ɗaya ba (`next.config.mjs` yana saita `ignoreBuildErrors: true`), don haka koma baya ga marayu a can (#6625/#6909) CI ba ya iya gani. Ya bambanta da daskararren ƙidayar ƙidayar per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, tsarin aiwatar da aiki iri ɗaya kamar `check:known-symbols`) — kurakurai NEW kawai fiye da ƙididdige ƙididdiga sun kasa ƙofar; ratchet saukar da `--update` lokacin da aka gyara kuskuren da ya gabata.                                                                                                                                                                                                                                                                                | Ee                                     |
| `check:build-typecheck`           | Nau'in samarwa gabaɗaya aikace-aikacen duba `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), jerin izinin fayil 27 na saman `typecheck:core` da ƙofar dashboard ba sa rufe. Saɓani da `config/quality/build-typecheck-baseline.json`; sabon ko haɓaka kowane-- (fayil, code) ƙidaya ya gaza, ƙaramin ƙidayar yana tambayar ku don ratchet. `--update` ya ƙi yayin da gudu ya ƙunshi sabon ko ɗaga biyu sai dai idan an wuce `--force-regressions`, kuma ya ƙi sabon fayil ɗin shiru sai dai idan an wuce `--force-nocheck`, don haka faɗaɗa tushen don samun kore da ba da shiru na dindindin ayyuka biyu ne na gangan. An ƙi `--force` mara tushe. Hakanan yana duba ikon ginin `@ts-nocheck` akan `config/quality/ts-nocheck-baseline.json`, saboda fayil ɗin da ke amfani da shi yana ba da rahoton wani bincike ko kaɗan kuma in ba haka ba zai kasance ganuwa ga kowace kofa. | Ee                                     |

#### Shirye-shiryen nau'in nau'i biyu suna amsa daban-daban

`typecheck:core` da `check:build-typecheck` suna tattara shirye-shirye daban-daban a ƙarƙashin zaɓuɓɓuka daban-daban, kuma fayil iri ɗaya na iya zama mai tsabta a cikin ɗayan kuma cike da kurakurai a ɗayan.

`tsconfig.build.json` tana saita `"strict": false`, don haka an kashe `noImplicitAny`. Babban saitin yana tattara jerin izinin fayil 27 da aka keɓe tare da zaɓuɓɓuka masu tsauri kuma suna bin kowane jadawali shigo da shi, don haka fayilolin da ba su bayyana a cikin shirin ginin har yanzu ana duba su a can.

Sakamakon yana da mahimmanci yayin yanke hukunci ko an buga fayil:** Sifili diagnostics karkashin `check:build-typecheck` baya nufin sifili** . Cire `@ts-nocheck` daga fayilolin 26 ya nuna 23 daga cikinsu mai tsabta a cikin shirin ginawa; goma sha shida daga cikin wadanda suka bayyana kusan 120 a fakaice-kowane kurakurai a cikin tsauraran. Bincika duka biyun kafin kiran fayil mai tsabta.

### Ayuba: `quality-gate`

Yana gudana bayan `lint` (yana karanta rahoton ESLint na lint job), a layi daya tare da shards da `test-coverage`: baya jiran ɗaukar hoto. Tubalan sun haɗu akan gazawar.

| Rubutun                      | Yana tabbatarwa                                                                                                                                                                           | Toshewa                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | Emits `quality-metrics.json` ( ƙidaya ESLint warning/error daga rahoton aikin lint, OpenAPI da i18n UI ɗaukar hoto; babu rahoton ɗaukar hoto a cikin wannan aikin)                        | Ee (na sama na ratchet) |
| `quality:ratchet`            | Kowane ma'auni a cikin `quality-baseline.json` sai dai `coverage.*` bai koma baya ba (`--allow-missing --except coverage.`; gargadin ESLint ≤ tushe)                                      | Ee                      |
| `check:duplication`          | Kwafin lamba (jscpd@4) baya wuce tushe a cikin `quality-baseline.json`                                                                                                                    | Ee                      |
| `check:complexity`           | Matsalolin cyclomatic matakin-fayil baya wuce iyaka (zuriyar ESLint `complexity` + `max-lines-per-function`)                                                                              | Ee                      |
| `check:cognitive-complexity` | Ƙwararren fahimta ratchet (`eslint-plugin-sonarjs`) — raba ESLint wucewa; CI yana gudanar da duka biyun a hade azaman matakin `check:complexity-ratchets` ɗaya                            | Ee                      |
| `check:dead-code`            | Fitar da fayilolin da ba a yi amfani da su ba (knip) baya komawa baya vs asali                                                                                                            | Ee                      |
| `check:compression-budget`   | Kasafin ma'aunin ma'aunin matsi — kowace injin token token-ajiye benaye dole ne kada su koma baya                                                                                         | Ee                      |
| `check:type-coverage`        | ratchet nau'in kashi (`type-coverage`) baya komawa baya; mafi yawan subsues `typecheck:noimplicit:core`                                                                                   | Ee                      |
| `check:codeql-ratchet`       | Buɗe ƙididdige faɗakarwar CodeQL baya komawa baya ( karanta ta hanyar `gh api`; Tsalle mai kyau ba tare da alama ba) — refresh cadence and manual trigger: duba "CodeQL ratchet" a ƙasa   | Ee                      |
| `check:type-scale-ratchet`   | Ma'aunin nau'in Kit: masu girma a ƙarƙashin 12 px da `font-bold` a cikin `src/` kawai suna sauka (`typeScaleSubFloorSizes`, `typeScaleFontBold`); Hakanan a cikin ƙugiya kafin ƙaddamarwa | Ee                      |

#### Ramin ɗaukar hoto yana gudana a cikin `test-coverage`

Ba a tantance ma'aunin `coverage.*` na `quality-baseline.json` a cikin `quality-gate`. Aikin `test-coverage` ("Rufewa") yana hukunta su da kansa, daidai bayan matakin da ya gina rahoton da aka haɗa (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` tana kiyaye ma'auni wanda sunansa ya fara da prefix, `--except <prefix>` yana kiyaye kowane ma'auni (`scripts/quality/lib/metric-filter.mjs`). Tare da `--only coverage.` mai tarawa yana karanta taƙaitawar ɗaukar hoto kuma ba wani abu ba: babu tafiya ESLint kuma babu lint artifact, don haka `test-coverage` baya dogara ga `lint`.
- Gudun cikin `test-coverage` yana da tsauri: ba shi da `--allow-missing`, don haka ma'aunin `coverage.*` na tushen tushen da rahoton baya ɗauka ya kasa aiki. Tace wacce ba ta zabar ma'aunin tushe (wata rubutu a cikin prefix) ta fita 2 maimakon wucewa tare da sifilin awo.
- Kowane ma'auni na asali ana yin hukunci da ɗaya daga cikin ayyukan biyu; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` tana karanta tushe da `ci.yml` kuma ta kasa lokacin da yanka biyu suka zo juna ko barin ma'auni.

Me yasa aka raba: `quality-gate` ya kasance yana jiran `test-coverage` kawai don karanta taƙaitawar ɗaukar hoto, wanda ya sanya duka aikin a ƙarshen CI hanya mai mahimmanci, kuma `--allow-missing` ɗinsa ya juya rahoton ɗaukar hoto da ba ya nan ya zama ɓarkewar ɗaukar hoto. Ƙididdigar ƙayyadaddun ƙayyadaddun ƙayyadaddun ƙayyadaddun ƙayyadaddun ƙayyadaddun yanzu suna gudanar da duk abin da ya faru da shards na naúrar ko zuwa aikin ɗaukar hoto. Rikicin ɗaukar hoto ya kasa aikin `test-coverage` (duba "Rufewa"), ba "Quality Ratchet".

#### Keɓancewar raka'a: haɗe kowane shard

Kowane `test-unit` shard yana ninka ɗanyen ɗaukar hoto na V8, kuma `test-coverage` yana ninka sakamakon 16 cikin rahoton da ya yanke shawara. A kowane taron (buƙatun ja, turawa, ɗan takara mai jerin gwano, `merge_group`, aikawa):

- kowane shard yana gudanar da babban ɗakin tare da ɗanyen ɗaukar hoto na V8, ya rufe shi (`prepare-v8-coverage.mjs pack`), yana ninke kayan aikin da aka hatimce zuwa juzu'i ɗaya (`prepare-v8-coverage.mjs merge-shard`, tare da shigar, tabbatarwa da ninka `prepare` yana amfani da shi) kuma yana loda shi azaman `coverage-partial-<attempt>-<shard>`. Bangaren yana ɗaukar ɗanyen bayanin da aka hatimi an naɗe shi daga (`pack-manifest.json`, byte don byte). Koren shard ba ya upload wani abu; jajayen shard har yanzu yana loda albarkatun sa kamar `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` tana ɗaukar mai kera kowane shard tare da `select-v8-coverage.mjs <receipt> 16 partial` (ƙarin ƙoƙarin shard na baya-bayan nan, mai nasara, tare da marufi, haɗawa da ɗora matakan da aka yi: ƙa'idar da albarkatun kayan tarihi suka biyo baya, a ƙarƙashin tsarin karbanta `v8-shard-partial-provenance-v1`), zazzage waɗancan ɓangarori 16 ta id ɗin artifact, nannade su (`prepare-v8-coverage.mjs combine`) kuma ya ba da rahoton c8 a sama da ɗaukar hoto.

Ya kasa rufe. `combine` yana dakatar da aikin kafin c8 ya gudana lokacin da wani ɓangare ya ɓace, wani ƙoƙari ne, mai takara ko ɗan takara, an canza shi (cushe ko danyen zanta), ɗanyen kayan tarihi ne a ƙarƙashin sunan wani yanki, ba wanda aka zaɓa ba, an haɗa shi ƙarƙashin wani tushen wurin biya fiye da sauran, ko jihohi albarkatun bayanai, bytes ko tushen ɗan takara ban da abubuwan da aka hatimce shi. `prepare` da `merge-shard` sun ƙi wani ɓangare a ƙarƙashin sunan ɗanyen kayan tarihi, kuma kowane shard da ake tsammani dole ne ya kawo kayan aiki. Takaddun da aka yi akan bayanan da aka hatimi shine shela: yana tabbatar da cewa ɓangaren ɓangaren da bayanan da yake ɗauka sun yarda, ba wai ɓangaren an naɗe shi daga waɗancan ƴan fayilolin ba, don haka wani juzu'in ƙirƙira kuma an sake hatimce shi tare da madaidaicin bayanan ya wuce, kamar yadda ɗanyen kayan tarihi na jabu ya shuɗe a baya. `tests/unit/build/v8-shard-partials.test.mjs` da `tests/unit/build/v8-partial-selection.test.mjs` pin abubuwan ƙi; `tests/unit/build/ci-coverage-per-shard.test.mjs` yana daidaita aikin kuma yana tafiyar da matakansa daga ƙarshe zuwa ƙarshe.

An auna akan ainihin gudu (46251359087 da 46277472990): wani sashi yana auna 25-29 MB inda kayan kayan aikin shard ya auna 2.6-2.8 GB. Shard yana gudanar da tsawon s 40-70: `merge-shard` yana ɗaukar 55-90 s kuma ɗanyen lodawa da ya maye ya ɗauki 15-26 s. Mafi ƙarancin shard ɗin da aka auna tare da haɗuwa a ciki ya ɗauki mintuna 27.8, kusan 7 a ƙarƙashin iyakar `test-unit` na 35 (a kowane lamari). Matakin haɗuwa yana da rufi biyu, don haka haɗin da aka rataye ya kasa matakin kuma har yanzu shard ɗin yana riƙe da albarkatunsa: umarnin yana gudana a ƙarƙashin `timeout --kill-after=30s 300` a cikin harsashi na aikin, kuma `timeout-minutes` na minti 6 na mataki ya zauna a matsayin mai kare mai gudu. Rufin wakili kadai bai ƙone ba lokacin da shard 3 na ɗan takarar b156 ya rataye (aiki 142010779551, an soke shi a iyakar aikin bayan mintuna 30). Tulinsa shine 2048 MB akan kowane V8 keɓe: babban zaren da zaren tabbatarwa har zuwa 4 suna tsayawa a cikin GB 16 na mai gudu, inda 8192 MB kowanne ya ba da izinin 40 GB. Lokaci ya dawo a cikin `test-coverage`: ba ya sake sauke kayan kayan tarihi (126-259 s; 211 MB na partials maimakon 21.8 GB), ba ya sake sakin faifan mai gudu da farko (52-147 s; mai gudu mai masaukin baki yana da 87 GB kyauta kafin wannan mataki ya gudu), kuma ba zai sake yin rahoton + ba + 711-764 s; `combine` ya ɗauki 26-29 s.

**Canji ɗaya a cikin lambobi.** Rukunin-shard ɗin kowane ɗayan ya yarda da cikakken ninki na kowane ɗanyen shigarwa akan ƙidayar aiwatarwa a kowane juzu'i na kowane aiki (ayyukan 87,079 idan aka kwatanta da wannan gudu, babu wanda ke da ƙidayar daban), da sauransu akan kalamai, layi da ayyuka, waɗanda suka kasance iri ɗaya. Ba ya yarda da yadda ake ƙulla jeri na kusa: ɗakin ɗakin karatu yana haɗuwa da jeri na madaidaicin ƙidaya a kowane mataki, don haka gidan ya dogara da tsarin da samfurori suka hadu, kuma c8 yana ƙidaya reshe ɗaya a kowane kewayo. A kan wannan gudu na kowane-shard ninka ƙidaya ƙarin rassa 1,360 da aka rufe da kuma ƙarin rassa 1,359 gabaɗaya: 84.86% ya zama 84.93% (+ 0.07 point). Sauya hanya ce ta lokaci ɗaya, ba hayaniya ba: sake yin odar abubuwan shigar iri ɗaya na cikakken ninki ya motsa ƙidayar reshensa da aƙalla 5 a cikin 10,838 akan samfurin ɗanyen fayiloli 159. Ramin ɗaukar hoto baya motsawa saboda shi: `coverage.branches` (tushe na 65.08, jagora zuwa sama) kawai ya gaza akan digo, kuma `--require-tighten` nasiha ne yayin da `_policy.requireTighten` shine `false` (lokacin gudu). Ana sake auna tushen tushen ta hanyar sakin, ba ta wannan canjin ba.

**Yadda aka yanke shawarar canji.** Har sai lokacin da aka canza, haɗin kowane-shard yana gudana cikin inuwa akan buƙatun ja, kusa da cikakken ninki, kuma `scripts/ci/compare-v8-coverage-shadow.mjs` idan aka kwatanta su biyun ( `coverage-shadow-compare` artifact, kiyaye kwanaki 14). Hakanan `acceptable` ɗinsa yana buƙatar jimlar reshe ya tsaya a cikin amo da aka auna (0.05% na tunani), wanda bambancin gida a sama ya wuce ta gini, don haka ma'auni na sauyawa shine `equivalent`: bayanai iri ɗaya, rubutun, ayyuka da taswirorin tushe, ƙididdige ɗaya a kowane biya, da bayanai, layi da ayyuka iri ɗaya. Cikakken ninki (`prepare`, wanda `select-v8-coverage.mjs` har yanzu yana aiki lokacin da ba a ambaci sunan wani nau'i ba) kuma kwatanta yana tsayawa don amfani na gida: ninka iri ɗaya ɗanyen kayan tarihi da aka hatimce biyu kuma kwatanta.

**Iyakar da aka sani.** Bangaren ba ya ɗauke da shaidar canzawa, don haka `combine` ba zai iya aiwatar da tsarin shard ɗaya na tushen tushen wani ba: yana ƙi juzu'in da aka haɗa ƙarƙashin tushen dubawa daban-daban a gaba (`partial-checkout-roots-differ`). Masu gudu da aka shirya suna duba ƙarƙashin hanya ɗaya, don haka shards a wurin ba su bambanta ba. Matsakaicin ma'ajin da ke aikawa da ɓangarorin gwaji na buƙatun ja zuwa ramukan da aka shirya (kashe tun 2026-10-28) yana gudanar da su ƙarƙashin hanyoyi daban-daban: kunna, aikin ɗaukar hoto na kowane irin wannan buƙatar ja ya gaza tare da wannan ƙin har sai sassan suna ɗaukar wannan shaidar (`docs/ops/RUNNER_BOX.md`).

An san shari'a ɗaya don canza ƙididdiga na kisa: samfurin matakin-aiki (babu dalla-dalla) wanda ke ɗaukar ƙidayar. V8 yana ba da rahoton ayyuka ba tare da toshe daki-daki ba kawai lokacin da ba su taɓa yin gudu ba, kuma babu wanda ke da ƙididdigewa ya bayyana a cikin samfuran ayyuka na gaske dubu 171; haɓakar haɓakawa zai ci gaba da ƙididdige ƙidaya irin waɗannan samfurori guda biyu na farko, don haka sakamakon zai dogara ne akan abin da samfurori suka hadu da farko.

### Ayuba: `quality-extended`

Haɗaɗɗen aiki, ba tare da matakin aiki ba `continue-on-error`: matakin da ya wuce `--ratchet` ya kasa aiki akan ma'auni na koma baya vs `quality-baseline.json`. `check:circular-deps` kawai da matakin shigar na'urar daukar hotan takardu ne shawara (matakin matakin `continue-on-error: true`). Ana shigar da na'urar daukar hotan takardu ta waje ta hanyar `gh release download`; `check:secrets` tsalle-tsalle (fita 0) lokacin da gitleaks ba ya nan, yayin da `check:vuln-ratchet`, `check:workflows` da `check:openapi-breaking` suka kasa rufe lokacin da awonsu ya ɓace.

| Rubutun                  | Yana tabbatarwa                                                                                                                                                                                                                            | Toshewa                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| `check:circular-deps`    | Babu abin dogara da'ira (dpdm)                                                                                                                                                                                                             | **Nasiha**                                                 |
| `check:bundle-size`      | Girman damfara bai wuce hula ba; girman da ba a aunawa ya kasa ma                                                                                                                                                                          | **Toshewa da --ratchet**                                   |
| `check:secrets`          | Binciken sirri (gitleaks) — ya tsallake idan binary ba ya nan                                                                                                                                                                              | **Toshewa da --ratchet**                                   |
| `check:vuln-ratchet`     | Lalacewar dogaro (osv-scanner) baya komawa baya — `--ratchet` ta gaza kamar INCOMPLETE (fita 2) idan ba a auna ba                                                                                                                          | **Toshewa da --ratchet**                                   |
| `check:workflows`        | Ayyukan aiki (actionlint + zizmor); missing/broken na'urar daukar hotan takardu, rahotanni marasa inganci ko ɓataccen tushen ratchet sun kasa kamar INCOMPLETE. Bincike mai inganci yana bin manufofin strict/advisory/ratchet da aka zaɓa | Ana buƙatar aiwatar da kisa; zizmor ratchet blocking in CI |
| `check:openapi-breaking` | Kwangilar API ta jama'a game da abubuwan da aka haɗa (PR merge-base, turawa kafin, tushen ƙungiyar; scheduled/manual wurin biya iyaye na farko); ma'aunin da ake buƙata ya kasa rufe                                                       | **Toshewa da --ratchet**                                   |

#### Siffar binciken sirri da tarihin Git

`check:secrets` yana duba jerin adireshi masu iyaka (`SECRET_SCAN_DIRS`) da, a cikin kundin adireshi na wucin gadi, fayilolin da aka bibiya a tushen ma'ajiya. Jerin ya hada da `tests/` da `docs/`. Tushen tushen tushen wucin gadi yana kiyaye `node_modules/` da kowane kundin adireshi daga tafiya, don haka ƙofar yana tsayawa cikin kasafin lokacin aikin. Gwajin koma baya ya gaza lokacin da aka jefa ɗaya daga cikin waɗannan wuraren daga binciken. Sanann ƙimar karya a cikin na'urorin gwaji da misalan takaddun an ba da izinin jera su daban-daban a cikin `.gitleaks.toml`, kowanne da dalilinsa; sabon darajar har yanzu yana ƙidaya azaman ganowa.

Cikakken tarihin Git shine** ba** leka a kan jadawali. Binciken bishiyar aikin CI ya ƙunshi kowane wuri da aka sa ido a sama kuma binciken da aka riga aka yi `--staged` ya ƙunshi kowane fayil ɗin da aka tsara, amma babu wani da'awar ɗaukar hoto. Tafiya na tarihin `gitleaks git` mai maimaitawa zai sake duba kowane ɓoyayyen tarihi akan kowane gudu, zai buƙaci tushen sa don kayan gwaji waɗanda hanyoyinsu suka canza tun lokacin da aka yi su, kuma suna girma ba tare da iyaka ba yayin da tarihi ke girma; ba a karɓi kuɗin da ake ci gaba da yi na wannan ƙofar ba. Idan ana zargin yabo a cikin tarihi, gudanar da `gitleaks git` cikin gida a kan kewayon da abin ya shafa kuma a juya takardar shaidar.

### Ayuba: `docs-sync-strict`

Yana gudana don canje-canjen takardu ko lambar a cikin shigar PRs zuwa `main` ko `release/**`. Tubalan sun haɗu akan gazawar. Aikin `docs-gates` a cikin `quality.yml` kuma yana gudanar da `check:docs-all` don waɗannan canje-canje.

| Rubutun                        | Yana tabbatarwa                                                                                                                                                                                   | Toshewa                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-gate wanda ke gudanar da ƙananan ƙofofin 6 a ƙasa a jere                                                                                                                                     | Ee                         |
| ↳ `check:docs-sync`            | daidaiton sigar CHANGELOG da OpenAPI, madubin `llm.txt` mai tsauri lokacin da PR ya gyara tushen, da cikakken madubi yana duba yanayin sakin.                                                     | Ee                         |
| ↳ `check:docs-counts`          | Ƙididdiga a cikin litattafai (ƙidaya masu bayarwa, ƙidayar ƙaura, da sauransu). Hanyoyi biyu: `pr` akan fasalin PRs, `release` wani wuri — duba "Dabi'u da aka samo" a ƙasa                       | Ee                         |
| ↳ `check:env-doc-sync`         | Kowane env var a cikin `.env.example` an rubuta shi a cikin tebur na docs, kuma akasin haka                                                                                                       | Ee                         |
| ↳ `check:deprecated-versions`  | Sigar tutoci da aka danganta ga OmniRoute (3.6.x da baya). Yayi watsi da kwanakin.                                                                                                                | Sai da `--strict`          |
| ↳ `check:doc-links`            | Hanyoyin haɗin alamar ciki a cikin docs suna warware fayiloli na ainihi ( siffan `[text]`/`(path)` )                                                                                              | Ee                         |
| ↳ `check:fabricated-docs`      | Hanyoyi, env vars, umarnin CLI, sunayen ƙugiya, da hanyoyin fayil da aka ambata a cikin takaddun suna wanzu a cikin codebase. Ƙofa mai wuya ta hanyar `--strict`; taushi-kasa ba tare da tuta ba. | Ee (via `--strict` in CI)  |
| `check:cli-i18n`               | maɓallan CLI `t()` suna wanzu a cikin `bin/cli/locales/en.json` (duka hanyoyi biyu); pt-BR / zh-CN / zh-TW daidaici tare da `en.json` a cikin yanayin sakin kawai                                 | Ee                         |
| `check:openapi-coverage`       | OpenAPI spec ya ƙunshi aƙalla bene mai ƙima na ainihin hanyoyi                                                                                                                                    | Ee                         |
| `check:openapi-security-tiers` | Bayanan matakin tsaro a cikin `openapi.yaml` sun yi daidai da rabe-raben `routeGuard.ts`                                                                                                          | **Toshewa (hankali ɗaya)** |
| `check:openapi-routes`         | Kowace hanya a cikin `openapi.yaml` tana warwarewa zuwa ainihin `route.ts` (anti-hallucination)                                                                                                   | Ee                         |
| `check:docs-symbols`           | Duk wata magana ta `/api/...` a cikin `docs/**/*.md` tana warwarewa zuwa ainihin `route.ts` (anti-hallucination)                                                                                  | Ee                         |
| `i18n translation drift`       | madubin `docs/i18n/**` vs `.i18n-state.json` — nasiha akan PRs ( madubi suna farfaɗo da motsin fassarar), mai tsananin turawa da dare.                                                            | **Nasiha** ku PRs          |

#### Fayiloli aka samo madubin fassarar (yanayin PR vs yanayin saki)

Kalaman fassarar (`docs/i18n-*` / `chore/i18n-*`, gami da tsararrun `i18n-mirror-refresh.yml`) da sakin sake fasalin madubin da aka fassara da `.i18n-state.json`. Fasalin PRs wanda ke canza tushen `llm.txt` shima yayi kwafin injinsa. Ƙofofin madubi suna warware yanayin su ta hanyar `scripts/check/lib/gateMode.mjs` a cikin wannan tsari, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, sannan taron Ayyuka. Na gida yana gudana tsoho zuwa `release`.

- `check:docs-sync` tana gudanar da kowane rajistan shiga cikin yanayin saki. Yanayin PR yana duba nau'ikan package.json/OpenAPI, tushen CHANGELOG kanun labarai da sauran docs. Babban reshe da aka ayyana a matsayin marubucin fassarar a cikin `config/quality/derived-paths/*.json` yana gudanar da duban madubi sosai. PR mai gyara `llm.txt` ko kwafinsa yana gudanar da madaidaicin rajistan `llm.txt`, kuma PR da ke gyara madubin CHANGELOG da aka fassara yana gudanar da madaidaicin rajistan CHANGELOG. Duk ayyukan biyun suna amfani da iyayen farko na Ayyukan PR haɗin kai a matsayin tushen saɓani. Lokacin da PR ya canza tushen `llm.txt`, gudanar da `node scripts/i18n/sync-llm-mirrors.mjs` kuma aiwatar da fitarwa tare da canjin tushen. Ga sauran PRs binciken daidaito yana jure wa gadon `llm.txt` drift lokacin da kowane madubi ya wanzu, yana kiyaye `---` sa kuma yana ɗaukar ko dai tushen jiki ko jikin mafi yawan madubin.
- `check:pr-derived-paths` yana ba da izinin waɗannan kwafin injina tare da canjin tushen `llm.txt` lokacin da kwafin kwafin ya dace da fitarwar kwafin daga sigar tushe, gami da masu kai na gida. Sauran fassarorin suna bin ka'idodin iyali da aka samo asali.
- Ƙunƙwalwar riga-kafi tana gudanar da `check-docs-sync.mjs --mode=pr` saboda a sarari gudu na cikin gida ya gaza don sakin yanayin, inda madubin da aka gada daga tushe zai toshe duk wani aiki na gaba har sai igiyar fassarar ta gudana. Irin wannan ƙa'idar ta shafi kowace kofa mai sane da yanayin da Husky ƙugiya ke gudana, tare da ƙugiya ta wuce `--mode=pr` da yanayin sakin yana ba da hukunci mai tsauri.
- Gwajin abun cikin madubi (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) yanayin sakin — yana tabbatar da kowane yanki. yanayin PR yana tabbatar da madubin da ke halin yanzu tare da tushen Ingilishi bisa ga `.i18n-state.json` (hash ɗin gabaɗaya, ko sashe da aka rubuta hash na sashin fitilun gwajin) kuma ya tsallake waɗanda suke tare da dalili. Takaddun shaida na `target_hash` yana gudana ga kowane yanki a cikin duka hanyoyin biyu. Freshness shine kowane `##` tare da sashin sarari, naúrar `run-translation.mjs` hashes; wani dogon sashe (kayan ƙofa na wannan fayil kusan rabinsa) yana nufin duk wani gyara da ke cikinsa ya bar waɗancan madubin sun tsaya cik, kuma yanayin yanayin su na PR ya tsallake har zuwa tashi na gaba. Anga tushen Ingilishi baya ƙunshe da shi yana komawa ga kwatancen fayil gabaɗaya.
- `i18n translation drift` — nasiha akan PRs, mai tsananin turawa, da dare da yanke sakin, don haka dattijon madubi ba zai iya aikawa a cikin sakin ba.

`scripts/i18n/sync-llm-mirrors.mjs` (kuma ana fitar dashi azaman `syncLlmMirrors()`, tare da `--dry-run`) yana sake rubuta madubin `llm.txt` a cikin PR wanda ke canza tushen su. Sakin sakin yana wartsake, kalaman fassarar da `i18n-mirror-refresh.yml` da aka tsara suma suna tafiyar da shi. Sabuntawar da aka tsara yana gano faifan gado tare da bushewar gudu kuma yana daidaita kwafi kafin `check:docs-all`.

An samar da SVGs README sha biyu a ƙarƙashin `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` yana sabunta su duka). Kowannensu yana da gwajin kwatankwacin byte (`tests/unit/docs/readme-*-svg.test.ts`, `test-unit` aiki) wanda ya gaza lokacin da fayil ɗin da aka yi ya tsaya a yanayin sakin; a cikin PR, `check:generated-artifacts` yayi hukunci da SVG da gyaran PR kuma faifan tushe an bar shi zuwa sabuntawa (duba [Fayilolin da aka ƙirƙira da abubuwan da aka samo asali](#generated-files-and-derived-baselines-written-at-release) ) — da `check:docs-counts` suna karanta lambobin canonical daga `<text>` nodes — wanda shine dalilin da ya sa matakin bayyanawa ke kiyaye kowane kirtani a cikin fayil azaman `<text>` mara ganuwa. Duban lambobi-lambobin SVG yana karanta fayilolin da aka jera a cikin `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, da `public/images/tier-flow-dark.svg` da `tier-flow-light.svg`; free-har abada, katalogi-shigarwa, maimaituwa-pool da maki-da'awar da'awar kuma karanta `promise-pillars.svg`, `free-tier-budget.svg` da `strategies-grid.svg`. Ƙididdigar waɗannan janareta sun zana (jimlar mai bayarwa, kayan aikin MCP, dabarun zazzagewa, masu ba da kyauta har abada,…) sun fito ne daga hoton gaskiyar `docs/reference/derived-facts.json` ta hanyar `scripts/docs/readmeFacts.mjs`, ba daga zahiri ba, don haka sake ƙirƙira zane akan kowane reshe yana sake haifar da aiwatar da fayil ɗin. `free-tier-budget.svg` yana zana layukansa daga hoto iri ɗaya (`code.freeTierBudget`, ƙasidar taƙaice bayanan bayanan binciken gaskiya), don haka canji zuwa `FREE_MODEL_BUDGETS` ya kai katin a wartsake na gaba maimakon juya CI ja.

### Ƙimar da aka samo: hanyoyin `pr` da `release`

Siffar PR ba ta taɓa rubuta ƙima da ta dogara da yanayin tushenta: mai bayarwa, ƙaura, MCP-kayan aiki da ƙididdiga dabarun, lambobin README SVG, hoton gaskiya. Mataki ɗaya yana ƙididdige su duka, `npm run release:refresh-derived`, ana gudanar da su ta hanyar sakewa da kuma ta hanyar sabunta-refresh PR da dare. Don haka** tsakanin sakewa tushe yana bayan lambar rayuwa ta ƙira** , kuma kofa ko gwajin da aka kwatanta itacen tare da lambar rayuwa zai zama ja akan kowane PR bayan ɗan'uwa ya ƙara mai bayarwa. Ƙofofin da suka yi hukunci da ƙima suna gudana a ɗayan hanyoyi biyu, wanda aka warware ta hanyar `scripts/check/lib/gateMode.mjs` (nasara ta farko):

1. `--mode=pr|release` a kan layin umarni;
2. canjin yanayi `OMNIROUTE_GATE_MODE` (`pr` ko `release`);
3. atomatik, daga taron ayyukan GitHub : `pull_request` wanda kansa ba `release/v*`, `merge_group`, ko turawa zuwa `omni-queue/**` → `pr`; komai (turawa, tsarawa, aikawa, sakin PR `release/v* → main`, kowane gudu na gida) → `release`.

Abin da `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ya gaza a kowane yanayi:

| Yanayin   | Ya kasa                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yana buƙatar gaskiyar rayuwa |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `release` | Kowane rajistan, daidaiton daidaito a kan gaskiyar da aka tattara daga bishiyar (halayyar da ƙofar ke da ita): ƙididdige ƙididdigewa, juzu'i, bene mai ɗaukar hoto ko lambar SVG raɗaɗin STRICT ne.                                                                                                                                                                                                                                               | Ee                           |
| `pr`      | Abin da canjin ya yi kawai, ya bambanta da tushen PR tare da masu fitar da da'awar iri ɗaya: (1) ƙimar sarrafawa wacce ba ta wanzu a cikin tushe na wannan cak da fayil ("PR ya gyara lambar sarrafawa — ya mayar da layin zuwa rubutun tushe"); (2) da'awar da ake buƙata tushen da aka ɗauka kuma kai ya ɓace. Maɓallin abun ciki waɗanda ba su buƙatar gaskiya suna gudana kamar yanayin sakin; an jera cak ɗin saki-kawai kuma an tsallake su | A'a                          |

Fayilolin umarni suna ɗauka** a'a** ƙidaya kwata-kwata: `AGENTS.md`, `llm.txt` (da kwafin `docs/i18n/*/llm.txt` ɗin sa), cokali mai yatsu na bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` da kowane `skills/*/SKILL.md` suna nuni ga tushen (misali `ROUTING_STRATEGY_VALUES` a `src/shared/constants/routingStrategies.ts`) da `npm run facts` maimakon. Maɓallin "Babu ƙididdige ƙididdigewa (fayil ɗin umarni-wakili…)" ya gaza ƙididdigewa a wurin (masu samarwa, ƙaura, kayan aikin MCP da scopes, dabarun kewayawa, abubuwan ƙira, fakitin yanayi) a cikin duka hanyoyin biyu, don haka wartsakewar sakewa ba zai taɓa sake rubuta fayil ɗin umarni ba.

A cikin yanayin `pr` rassan marubuta na iya gyara dabi'un da aka sarrafa: `chore/derived-*` (sadarwar dare PR), `release/v*`, da fassarar fassarar `docs/i18n-*` da `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Batches Queue (`merge_group`, Mergify drafts, `omni-queue/**`) ba a sake yin hukunci: sun tara PRs ƙofar da aka riga an yi hukunci ɗaya bayan ɗaya.

Lambobin fita: `0` mai tsabta · `1` STRICT drift (ko drift mai laushi tare da `--strict`) ko cin zarafi mai ƙima · `2` kayayyakin more rayuwa — ba za a iya tattara bayanan bayanan ba (binciken tsx ya gaza ko ya ƙare; lokacin ƙarewa shine `OMNIROUTE_FACTS_TIMEOUT_MS`, tsoho 600000 ms) ko, a cikin CI, ba za a iya warware tushen PR ba. Fitowa ta 2 ba ta taba zama rarrabuwar kawuna ba: sake gudanar da aikin ko gyara muhalli.

Inda kowane yanayi ke gudana:

| Ina                                                                                               | Yanayin                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fasalin PR — `ci.yml` aiki `docs-sync-strict`, `quality.yml` mataki "daidaicin Docs"              | `pr` (atomatik); aikin ya wuce tushe azaman `BASE_SHA` kuma yana dubawa tare da `fetch-depth: 2`                                                                                                                           |
| `merge_group`, ƴan takarar `omni-queue/**`, cikakken jerin ƙofa na jirgin ƙasa                    | `pr`                                                                                                                                                                                                                       |
| Saki PR (`release/v* → main`), turawa, tsarawa da gudanar da hannu                                | `release`                                                                                                                                                                                                                  |
| Sakin-Green (`scripts/quality/validate-release-green.mjs`)                                        | abubuwan HARD suna gudana tare da `OMNIROUTE_GATE_MODE=pr` ("shin tushe ya karya?"); abun DRIFT `derived-refresh` yana gudanar da `npm run release:refresh-derived -- --check` (madaidaicin kallo, baya buɗe ja mai tushe) |
| Saki (`/generate-release` matakan 0a da 1; fasahar wayoyi daban-daban ne da aka yarda da mai shi) | `npm run release:refresh-derived` ya rubuta fayilolin da aka samo; sakewar PR na kansa cak sai yayi aiki a yanayin `release`                                                                                               |
| `nightly-derived-refresh.yml` (kullum, mafi girma `release/vX.Y.Z`, tsallakewa ƙarƙashin daskare) | `npm run release:refresh-derived -- --profile=nightly`; akan bambance-bambancen yana kiyaye ONE PR a buɗe daga `chore/derived-refresh`; ba ya haɗuwa                                                                       |

Umurnin da ke bayansa:

- `npm run facts` tana buga kowace lambar da aka samu azaman JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` yana buga ƙima ɗaya, `--snapshot` yana karanta ɗaukar hoto maimakon bishiyar mai rai. Fita 2 lokacin da ba za a iya tattara bayanan ba.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) yana ƙididdige fayilolin da aka samo a cikin fasfo ɗaya, a cikin wannan tsari (IDs don `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (hoton hoto), `docker-pulls`, `numbers` (tsarin sake rubutawa ƙofar ƙirga da aka yi amfani da shi a kan takaddun, sannan a ɗauka zuwa ga madubin `docs/i18n/` nasu), `readme-diagrams`, `skills` (general `SKILL.md` `syncE2eTimings`) `ui-keys` `e2e-timings` prunes keys `en.json` dropd and, with `--rewritten-since=<ref>` — default `origin/main` — re-queues English values sake rubutawa tun daga karshe saki; ana fassara dabi'u a cikin guda guda ta hanyar baya da aka saita a cikin mahalli ko a cikin `.env` (`OMNIROUTE_TRANSLATION_*`, waɗannan maɓallan kawai ake karantawa) ko kuma ta hanyar Google marks ba zai kasa rubuta `__MISSING__` martaba ba. ya tsallake maɓallai, kuma `--allow-untranslated` ya rubuta su da gangan), `llm-mirrors` da `verify-generated` (bayan an rubuta, `check:generated-artifacts` da `check:agent-skills-sync` a cikin yanayin saki dole ne su wuce; tsallakewa a cikin `--check` kuma lokacin da `--only` ya fita; gazawar tana fita 2). Matakin `changelog` shine ficewa (`--with-changelog`, bayanin martaba kawai). `--profile=nightly` ba ya taɓa da'awar sigar. Tare da `-- --check` ba ya rubuta komai kuma yana fita 1 lokacin da kowane fayil zai canza ko ƙimar sarrafawa yana buƙatar gyaran hannu (jeri biyu); fita 2 akan gazawar ababen more rayuwa. `--json` yana buga sakamakon a matsayin JSON. Matakin `docker-pulls` yana tara ƙidayar ja na `diegosouzapw/omniroute` da `cheaperinference/omniroute` akan Docker Hub kuma ya rubuta alamar da aka tsara zuwa `docs/badges/docker-pulls.json`. An tsallake matakin a cikin `--check`, kuma sabuntawa yana ci gaba da duk wani fayil ɗin lamba mara kyau idan buƙatar Docker Hub ta gaza.
- `docs/reference/derived-facts.json` shine hoton gaskiyar abin da aka sabunta na ƙarshe da aka yi amfani da shi. Refresh kawai ya rubuta shi. Masu janareta README SVG sun karanta shi, kuma gwaje-gwaje na lokaci na PR sun kwatanta ayyukan da aka yi da kuma ƙirƙirar fayiloli tare da shi — ba tare da lambar rayuwa ba. Kwatancen rayuwa guda ɗaya na suite shine "sakiwar sakin yana rufe zagayowar" a cikin `tests/unit/check-docs-counts-sync.test.ts`: tare da gaskiyar rayuwa, shirin sake rubutawa na refresh da aka yi amfani da shi a cikin ƙwaƙwalwar ajiya ba ya barin STRICT ba ya ba da rahoto, kuma sake tsarawa ba ya canza komai.

Don sake haifuwa a cikin gida (wasu gudu na gida sun gaza zuwa `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Ba tare da tushe mai warwarewa ba (ba `BASE_SHA`/`BASE_REF`, babu `origin/release/v<version>` na gida) `pr` na gida yana buga gargaɗi kuma ya tsallake bambancin maimakon kasawa.

### Ayuba: `i18n-ui-coverage`

| Rubutun                           | Yana tabbatarwa                                                                                                                                                                                                | Toshewa                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n key ɗaukar hoto shine ≥ 65%                                                                                                                                                                            | Ee (hanyoyi biyu)       |
| `check:ui-icu`                    | Kowane saƙo na kowane kundin kundin UI yana haɗa da `IntlMessageFormat`                                                                                                                                        | Ee (hanyoyi biyu)       |
| `check-ui-value-drift` (inline)   | Turanci da aka sake rubuta** daraja** ba ya barin wani tsayayyen fassarar baya                                                                                                                                 | Ee (yanayin saki kawai) |
| `check-new-key-coverage` (inline) | A** sabuwa** Ana fassara maɓalli na Ingilishi a kowane yanki — ana ƙi alamar `__MISSING__:`                                                                                                                    | Ee (yanayin saki kawai) |
| `check-key-completeness` (inline) | Kowane kundin kundin UI (kuma, tare da `--catalog=cli`, kowane kundin CLI ) yana ɗauke da ainihin maɓalli na `en.json` ɗinsa; a cikin yanayin `pr`, kowane katalogin PR ya canza da kansa a gindin haɗin gwiwa | Ee (hanyoyi biyu)       |
| `check-translation-ratio`         | Matsakaicin fassarar gaskiya a kowane yanki (daidai-zuwa-Turanci / mai riƙewa / bacewar ganye a wajen jerin izini) dole ne ya wuce `config/quality/i18n-translation-baseline.json` + slack                     | Ee (yanayin saki kawai) |

Yana buƙatar `fetch-depth: 0` — Ƙofar ɗimbin ƙima ta bambanta `en.json` da tushen haɗin kai.

**Hanyoyi biyu (tun 2026-11-13).** Siffar PR tana ƙara ko sake rubuta maɓalli a cikin `en.json` (da `bin/cli/locales/en.json`) kuma ba ta taɓa wani wuri ba; `check:pr-derived-paths` (aikin `pr-test-policy`, iyali `config/quality/derived-paths/translation.json`) ya gaza siffar PR da ke aikatawa. Sauran wuraren ana kammala sau ɗaya a kowace fitowa ta `release:refresh-derived`, wanda ke kiran `syncUiKeys()` a cikin `scripts/i18n/sync-ui-keys.mjs` (ƙara maɓallan da suka ɓace, datse waɗanda aka jefar, alamar fassarar Turanci da aka sake rubutawa da `rewrittenSinceRef`, fassara), ko ta hanyar fassarar fassarar. Ƙofofin suna karanta yanayin daga `scripts/check/lib/gateMode.mjs`: a yanayin `pr` (fasali PRs, `merge_group`, `omni-queue/**`) Ƙofofin yanayin sakin da ke sama da buga `SKIP reason=pr-mode` kuma fita 0; a yanayin `release` (sakin PR, yana turawa zuwa `main`, `workflow_dispatch`, gudu na gida) suna da tsauri kamar da, kuma akan sakin PR masu sani suna samun `BASE_REF=origin/main`, don haka suna yanke hukunci akan kowane maɓalli da aka ƙara ko sake rubutawa. Samfoti da fasalin-PR hukuncin gida tare da `--mode=pr`.

Ba a tsallake PR wanda har yanzu yana canza kas ɗin gida a yanayin `pr` (gudanar fassarar, wartsakewar saki, gyara fassarar kawai) ba a tsallake shi ba: `check-key-completeness` yana yin hukunci akan kowane katalogin da ya canza tare da kasidar guda ɗaya a gindin haɗin (`scripts/i18n/lib/touched-catalogs.mjs`) kuma ya kasa a kan maɓalli da kas ɗin ya ɓace, maɓalli `en.json` ya rasa, fassarar gaske ta zama madaidaicin rubutu wanda ba ya daɗe da `__MISSING__:`. placeholders/tags na zaren turanci PR bai taba ba. Sabbin kasida a cikin PR dole ne ya ɗauki duk saitin maɓalli `en.json`. Wannan ya ƙunshi, don kasidar da PR ya taɓa, abin da rabo da ƙofofin CLI-parity za su gani.

Gwajin naúrar gida-daidaitacce (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) suna bin hanyoyin iri ɗaya ta hanyar `tests/_helpers/localeParityMode.ts`: a cikin yanayin `pr` suna tsallake ikirari na maɓalli kuma su bar wa a saki suna wartsakar da maɓallan maɓalli waɗanda Ingilishi ya canza tun lokacin haɗin ginin (kowane maɓalli lokacin da aikin gwajin naúrar ba zai iya karantawa ba). Wannan mataimaki shine** kawai** Tsalle-tsalle mai sharaɗi: `check:test-masking` yana ƙirga `.skip(` da `{ skip: true }` amma ba ƙididdige `{ skip: "<reason>" }` da yake dawowa ba, don haka `tests/unit/locale-parity-mode.test.ts` ya sanya jerin gwaje-gwajen da aka ba da izinin amfani da shi — ƙara ɗaya shine gyara da aka bita zuwa waccan jeri.

#### `check-ui-value-drift` — stale-fassara ƙofar

Ya kama koma bayan i18n da sauran ƙofofin ba za su iya gani ba: ana sake rubuta ƙimar Ingilishi kuma fassarorin da aka samo daga _previous_ turanci sun tsaya a baya, don haka masu amfani da Ingilishi ba su ci gaba da karantawa da tabbaci-kalmomi, kwafin yanzu ba daidai ba.

An aika wannan don gaske. An sake rubuta `oauthModal.googleOAuthWarning` lokacin da mai taimakon shiga Antigravity ya sauka (#5203);** 39 daga cikin 43 yankuna** ya ci gaba da gaya wa masu aiki da rubutu su "kwafi cikakken URL su liƙa a ƙasa" — gudana wanda ba zai iya kammalawa ga mai badawa ba. Ba a lura da shi ba har #8463 saboda:

- `sync-ui-keys` kawai yana mayar da makullin da suke** ba ya nan** , ba wanda suke** tsayayye** ;
- `check-ui-keys-coverage` yana ƙirga maɓalli _presence_, don haka dattijon fassarar yana da maki kamar yadda aka rufe;
- `check-translation-drift` yana bin `docs/i18n/<locale>/**.md` takaddun takaddun — ba ya karanta `src/i18n/messages/*.json`. Yana gudana a cikin aiki `docs-sync-strict`: shawara akan PRs, tsananin turawa da dare; kalaman fassarar yana sabunta madubi, ba fasalin PR ba.

**Bambance-bambance, ba mai goyan bayan tushe ba.** Yana kwatanta `en.json` a gindin haɗin kai da itacen aiki; ga kowane maɓalli wanda ƙimar Ingilishi ya canza, kowane yanki har yanzu yana riƙe da fassarar da ba a taɓa taɓawa ba ya daɗe. Wannan da gangan** daskare bashin da ya kasance** — diff ba zai iya bayyana wace tsohuwar turancin da aka daɗe da fassara ta fito ba, don haka ƙofar ta yanke hukunci kawai abin da canjin yanzu ya taɓa. Madadin (maɓallin maɓalli na kowane maɓalli) zai kashe fayil ɗin ~ 600 KB da aka samar, 3 × mafi girman tushen tushen da ake da shi, yana ɓarna akan kowane i18n PR.

Hanyoyi biyu don gamsar da shi:

1. sabunta fassarorin da abin ya shafa, ko
2. saita su zuwa `__MISSING__:<new english>` — lokacin aiki sannan a ba da ingantaccen Ingilishi (`src/i18n/request.ts::deepMergeFallback`, #7258) da maɓallan layukan fassara.

Idan igiyar ta** ma'ana** canza, fi son** canza sunan maɓalli** : sabon maɓalli ba zai iya gadon juzu'in fassarar. Wato tsarin #8463 da aka yi amfani da shi.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Yana fita 0 tare da `SKIP reason=base-unresolved` lokacin da ba za a iya karanta kasidar tushe ba (clone mai zurfi ba tare da ref na tushe ba), yana kwatanta `check-openapi-breaking`. Yanayin sakewa kawai: fasalin PR yana sake rubuta Turanci kuma ya tsaya a can; Sakin sakewar yana nuna alamar fassarar da ya bari a baya (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, `findStaleTranslations` iri ɗaya).

### Ayuba: `i18n`

Cikakken ingantaccen matrix i18n (aiki ɗaya a kowane yanki). Gabaɗayan aikin shawara ne.

| Rubutun                         | Yana tabbatarwa                | Toshewa                                           |
| ------------------------------- | ------------------------------ | ------------------------------------------------- |
| `validate_translation.py quick` | Cikakken fassarar kowane yanki | **Nasiha** (`continue-on-error: true` on all job) |

### Ayuba: `pr-test-policy`

Yana gudana akan buƙatun ja kawai.

| Rubutun                | Yana tabbatarwa                                                                                                                          | Toshewa |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PRs wanda ke canza lambar samarwa a `src/`, `open-sse/`, `electron/`, ko `bin/` dole ne ya haɗa ko sabunta gwaje-gwaje (Hard Dokokin #8) | Ee      |
| `check:test-masking`   | Fayilolin gwaji da aka canza baya rage ƙididdige ƙididdigewa ko ƙara tautologies `assert.ok(true)`                                       | Ee      |
| `check:pr-evidence`    | Jikin PR ya kawo shaidar test/VPS don canji (Mai sarrafa Hard Rule #18 ta hanyar grepping PR prose — mai rauni, duba Backlog)            | Ee      |

### Ayuba: `test-vitest`

Gudu bayan `build`. Tubalan sun haɗu akan gazawar.

| Suite            | Yana tabbatarwa                                   | Toshewa                                                                                                           |
| ---------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | uwar garken MCP, autoCombo, cache — vitest runner | Ee                                                                                                                |
| `test:vitest:ui` | bangaren UI yana gwada — vitest mai gudu          | **Toshewa** — da aka rigaya sun gaza an cire su a fili a cikin `vitest.config.ts`; sababbin gazawar sun kasa aiki |

### Ayuba: `test-doc-pinned`

Yana gudana akan buƙatun ja ba tare da lambar da ke canza takardu ko kundin saƙo ba (`code != 'true'` da `docs == 'true'` ko `i18n == 'true'`). Tubalan suna haɗuwa akan gazawa (yanayin shigar `pr-without-code`, wanda ke kwatanta `if` ɗin aikin).

Irin wannan PR ya tsallake naúrar, Vitest da ayyukan haɗin kai, amma wasu gwaje-gwaje suna karanta takarda ko kasida azaman fayil (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Har zuwa 2026-11-28 suna gudu ne kawai a cikin batch na omni-queue, inda docs PR wanda ya karya daya ya mayar da duka rukunin ja.

| Rubutun                                       | Yayi                                                                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Yana lissafin fayilolin gwajin da aka bibiya waɗanda ke suna daftarin aiki da aka canza ko katalogi, ko kundin adireshi mai ɗauke da shi                |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Yana gudanar da wannan jeri tare da umarnin `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` da `test:vitest:ui`, karanta daga `package.json` |

Ana karanta fayilolin da aka canza daga aikin haɗin gwiwar buƙatun ja, iyaye na farko a kan haɗin (`git diff --name-only --no-renames HEAD^1 HEAD`): abin da PR ke canzawa a saman tushen tushe, tare da hanyoyi biyu na sake suna. Aikin ba wani taron SHA ba kuma bai debo komai ba, kuma ya gaza idan wurin biya ba na mahaifa biyu ba ne.

Gwaji suna ba fayil suna ta hanya ta zahiri, ta hanyar shigo da kaya (dangi, ko ta hanyar laƙabin `@/` da `@omniroute/open-sse/` ), ko ta samfuri tare da tsaka-tsaki, wanda kundin adireshi ya ƙidaya ( sunayen `docs/i18n/${locale}/...` `docs/i18n`). Ana biye da matakin mataimaka ɗaya: tsarin da ba na gwaji ba a ƙarƙashin `tests/` ko `scripts/` wanda ke sanya sunayen fayilolin da aka canza suna kowane gwajin da ya shigo da shi ko suna sunan hanyarsa. Zaɓin ya yi kuskure a gefen gudanar da gwaji. Fayil ɗin da babu ɗayan wannan aikin ya tattara (wani e2e ƙayyadaddun, gwajin ƙaramin fakiti) an jera shi a cikin taƙaitaccen aiki kuma baya gudana.

Zaɓin fanko yana ƙare aikin kafin kowane shigarwa. Tare da lamba a cikin bambancin aikin ya tsallake: naúrar, Vitest da ayyukan haɗin kai suna gudanar da kowane gwaji.

Abin da zaɓin har yanzu ba zai iya gani ba, don haka har yanzu yana gudana kawai a cikin tsari:

- daftarin aiki da aka cimma ta hanyar nau'ikan mataimaka biyu ko fiye (mataimakin mataimaki);
- daftarin aiki da rubutun ya karanta jarrabawar ta haifar ba tare da sanya sunan hanyar rubutun a matsayin zahiri ba, ko kuma ta tsarin da ke ƙarƙashin `src/` ko `open-sse/` wanda gwajin ya shigo da shi.

### Gudun aikin dare (tsara, shawara)

Waɗannan suna gudana akan jadawalin cron ( da `workflow_dispatch`), ba a kan PRs. Duk nasiha ne.

| Gudun aiki             | Yana tabbatarwa                                                                                                                                                | Toshewa    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `nightly-property`     | gwaje-gwajen kaddarorin da sauri-bincike tare da bazuwar iri + babban gudu                                                                                     | **Nasiha** |
| `nightly-resilience`   | Ƙofar girma-girma, hargitsi laifin allura, k6 load/soak                                                                                                        | **Nasiha** |
| `nightly-llm-security` | Mai gadin allura da gaggawa (yanayin toshe) + garak bincike (an tsallake ba tare da sirrin mai bayarwa ba)                                                     | **Nasiha** |
| `nightly-schemathesis` | kwangilar OpenAPI mai ban mamaki (ƙirƙira) akan OmniRoute mai rai ta amfani da `docs/openapi.yaml` — saman fassarorin ketare / 500s marasa kulawa (Fase 8 B.4) | **Nasiha** |
| `nightly-mutation`     | Makin gwajin maye gurbi na Stryker akan makin naúrar sauri — tsirar da mutants saman fage marasa ƙarfi.                                                        | **Nasiha** |
| `nightly-compat`       | Matrix dacewa injin node a cikin jeri na `engines.node` da aka goyan baya                                                                                      | **Nasiha** |

Sakin-Green (`nightly-release-green.yml`) shima yana gudanar da `check:fresh-install-natives` a cikin shirye-shiryen sharewar sa, ba akan turawa ba. Yana warware abubuwan dogaronmu da aka ayyana kamar yadda `npm install -g omniroute` ke yi, ba tare da makullin mu ko `overrides`, kuma ba zazzagewar fakitin ba. Fakitin na asali wanda ya warware zuwa nau'ikan iri da yawa shine HARD. An jera fakitin asali wanda ya fi `package-lock.json` kawai. Lokacin da npm bai warware ba, ana ba da rahoton abun azaman DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` tana kiyaye `ci.yml`, `preview-artifact.yml`, Saki-Green da `preflight-build.sh` akan kunshin da `npm-publish.yml` ke aikawa: rubutun iri ɗaya waɗanda ke canza abun ciki, a cikin tsari iri ɗaya, da zaɓuɓɓukan taya iri ɗaya. `check:pack-boot` yana haifar da umarnin CLI don fakitin nasa sannan ya dawo da ayyukan da aka yi.

Ana yin rikodi na tushen ayyuka (tuni, TTFB, lokacin ginawa), ba gated: duba [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Matsayin saurin gudu (2026-08-30 → v4.0 LTS): kowane tushe an sassauta shi da kashi 20%

Shawarar mai shi (2026-08-30): har zuwa modularization v4.0, saurin jigilar kaya yana da mahimmanci fiye da riƙe layin bashi. Kowanne** lamba** An sassauta tushen ratchet da kashi 20 cikin ɗari a cikin fasfo ɗaya da za a iya tantancewa, kuma an ayyana matakin a cikin `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Me ya canza                                                                                                                                                                                            | Ina                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — ƙananan-ne-mafi kyau ƙidaya × 1.2, mafi girma-shi-mafi kyaun kaso ÷ 1.2 (shafin bene 60 da aka ajiye, `eslintErrors` ya tsaya 0, `eslintWarnings` 0 → 20% na ƙididdige daskararre) | `quality-baseline.json` ( jerin bayanan `_relax_velocity_2026_08_30` kowane kafin → bayan)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kowane `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                  | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code yana ƙidaya × 1.2                                                                                                                                                               | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ta zama nasiha yayin da `_policy.requireTighten === false`                                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` na dare yana tsayawa (zai bankado raguwar da aka auna kuma ya gyara dakin kai)                                                                                                  | `.github/workflows/nightly-release-green.yml`                                                          |

Masu ba da izini (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …).** ba** kasafin kudi kuma ba a taɓa su ba. Ƙofofin manufofin Pass/fail (asiri, dokokin SQL, kwangilar docs/env, i18n daidaito, gwaje-gwaje naúrar) ba su canzawa — gwajin ja har yanzu gwajin ja ne.

**Kayan aiki**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — hutun harbi daya (`scripts/quality/relax-baselines.mjs`); ya ƙi gudu sau biyu tare da rubutu iri ɗaya.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — yana auna kowace kofa na lamba kamar yadda CI yake yi kuma yana buga sauran ɗakin kwana a kowace kofa (`scripts/quality/baseline-headroom.mjs`). Aikin `baseline-headroom` na dare yana buga tebur a cikin taƙaitaccen tafiyar tafiyar aiki kuma yana loda rahoton JSON/Markdown ɗinsa azaman `baseline-headroom-<run_id>`, wanda aka riƙe har tsawon kwanaki 90. Gargadi da layuka masu mahimmanci suna gano ƙofofin cikin kashi 10% na hular su ko kuma sun riga sun wuce ta. Yi bitar waɗannan rahotanni a matsayin gargaɗin farko na kasafin kuɗi da ake cinyewa; duba bayanan `_rebaseline_*` na kofa mai laifi. Aikin baya ƙirƙira ko sabunta batun dindindin; #12149 tana adana tarihin rahoton farko.

**Yanayin sabon-ladi (Tsaftace-as-You-Code) — tun 2026-08-30, PR -hanyar sauri kawai**

Akan abubuwan `pull_request` `quality.yml` yana wuce `--base-ref <PR base SHA>` zuwa `check:file-size`, `check:complexity-ratchets` da `check:dead-code`. Don `check:complexity-ratchets` da `check:dead-code` ƙofar tana kwatanta HEAD da tushen haɗakarwa** iyakance ga fayilolin da PR ya taɓa** (`scripts/check/newCodeMode.mjs`: haɗin ginin yana samuwa a cikin jefar `git worktree`, ESLint/knip gudu a can kuma akan HEAD, ƙididdiga na kowane fayil yana bambanta):

- **tarewa** — da PR ya ƙara cin zarafin cyclomatic/cognitive ko fitarwar da aka mutu a cikin fayilolin da ya canza (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` a cikin log);
- **shawara** — jimlar duniya vs. tushen daskararre. Gado ba ya jan PR mara laifi; drift ɗin yana sake daskarar da shi a sakin sulhu kuma yana kallo ta aikin headroom.

`check:file-size` yana amfani da tushe ref akan sharuɗɗansa (`scripts/check/check-file-size.mjs`, #8522): yana bincika kowane tushe da fayil ɗin gwajin da ke cikin bishiyar, yana karanta ƙididdigar kowane layi a gindin PR tare da `git show`, kuma ya kasa fayil kawai lokacin da ya girma ya wuce mafi girma na rufin tushe (`frozen` / `testFrozen`, ko `cap` / `testCap` ga fayil a waje da tushe.) Fayil ɗin da ya riga ya yawo akan tushe saboda haka baya jan PR mara laifi.

`check:boundary:ratchet` tana aiki da ƙa'ida ɗaya ga lambarsa ɗaya (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): akan abubuwan da suka faru PR duka biyun `quality.yml` fast-gates da `ci.yml` lint job sun wuce PR tushe SHA, ƙaddamar da tushe ana auna shi daga `git archive` fitarwa, kuma PR ya gaza ne kawai lokacin da ƙididdige gefen `open-sse → src` ɗinsa ya wuce mafi girma na `metrics.boundaryOpenSseToSrc` da ƙidaya akan tushe. An ba da rahoton ƙwanƙwasa tushe sama da rufin (`base drift herdado`) amma ba zai taɓa jan PR mara laifi ba; tura → main yana kiyaye rufin kwata-kwata, sai wani gindin da ba SHA warware ba ya fado masa da gargadi. A kan gazawar dangi, ƙofar ta jera har zuwa gefuna shigo da guda goma waɗanda ba su nan daga tushe a matsayin `[boundary] new edge: <from> → <to>` kafin yanke hukunci kuma ya ba da rahoton nawa aka bari. A cikin Ayyukan GitHub, kowane gefen da aka jera shima yana samar da bayanin kuskure, wanda ke da alaƙa da shigo da fayil ɗin lokacin da hanyarsa ta yi daidai da iyakar nunin haruffa 200 kuma ba ta ƙunshi alamar umarni-zurfin aiki na gado `##[` ba.

Dan takara a jerin gwano (turawa zuwa `omni-queue/**`, duba [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) yana samun magani iri ɗaya kamar buƙatun ja: duka ayyukan aiki sun wuce tushen ɗan takara (`needs.changes.outputs.candidateBase`) kamar `--base-ref`, kuma `check:ts7-diagnostics-ratchet` yana adawa da shi shima. Ga sababbin kofofin guda biyu, tushen kwatanta shine SHA da kanta, ba iyaye na farko na babban haɗakarwa ba, don haka duk wani buƙatun ja na tsari ana yanke hukunci.

`workflow_dispatch` yana gudana, share kore-kore da aikin ɗakin kwana na dare ba su da tushe PR kuma suna kiyaye cikakkiyar kwatancen (duniya). Rufewa, kwafi da nau'in ɗaukar hoto suna kasancewa a duniya a yanzu (kayan aikinsu ba sa samar da bambancin kowane fayil da rahusa) ƴan takarar — don jiyya iri ɗaya.

**Rufe lokaci a v4.0 (LTS = mai ƙarfi fiye da da, ba "komawa zuwa al'ada ba")**

1. A kan tsattsauran tip `release/v4.0.0` : `npm run quality:headroom --json` don rikodin, sannan `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, kowane ƙofa ta bugu `--update` — kowane tushe yana faɗuwa zuwa ƙimar da aka auna.
2. Share `_policy` daga `quality-baseline.json` (sake makamai `--require-tighten` da bankin dare), mayar da `THRESHOLD = 36` (ko mafi girma) a cikin `check-openapi-coverage.mjs`.
3. Ƙarfafa fiye da ƙididdigewa inda aka biya kuɗin daidaitawa: girman fayil ɗin `cap` baya zuwa 1000 (ko 800), shimfidar benaye + 5, fitar da matattu 0 don fakitin da aka daidaita.

## Ratchet Baseline (`quality-baseline.json`)

Injin ratchet (`scripts/quality/check-quality-ratchet.mjs`) yana karanta `quality-baseline.json`
kuma yana kwatanta shi da sabon `quality-metrics.json` da aka tattara. Duk wani ma'auni da ya koma baya
fiye da epsilon ɗinsa yana sa ginin ya fadi. A cikin `ci.yml`, injin yana aiki sau biyu, a kan rabe-raben
baseline marasa haɗuwa: `--only coverage.` a cikin `test-coverage` da `--except coverage.` a cikin
`quality-gate` (duba
[The coverage ratchet runs in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Ma'aunan da ake bibiyarsu a yanzu:

| Ma'auni               | Hanya  | Ma'ana                                       |
| --------------------- | ------ | -------------------------------------------- |
| `eslintWarnings`      | `down` | Adadin gargadin ESLint bai kamata ya ƙaru ba |
| `coverage.statements` | `up`   | Coverage na statements bai kamata ya ragu ba |
| `coverage.lines`      | `up`   | Coverage na layuka bai kamata ya ragu ba     |
| `coverage.functions`  | `up`   | Coverage na functions bai kamata ya ragu ba  |
| `coverage.branches`   | `up`   | Coverage na branches bai kamata ya ragu ba   |

Don sabunta baseline bayan ingantawa ta gaske:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flag ɗin `--update` yana rubuta ƙimomin da aka auna a yanzu cikin `quality-baseline.json`.
Ajiye ingantawa aiki ne na fitar da siga/aikin dare, ba na PR na fasali ba: `--require-tighten`
(Fase 6A.5) yana sa ingantawar da ba a ajiye ba ta fadi ne kawai a yanayin fitar da siga (push, jadawali, PR ɗin fitar da siga,
da gudanarwar gida). A cikin PR na fasali (`pr` gate mode), yana nuna ingantawar a matsayin bayani kuma
ya wuce; koma baya yana faduwa a duka yanayin biyu. A lokacin matakin saurin isarwa, shawara ce kawai a ko'ina
(`_policy.requireTighten: false`). Duba
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: tsarin sabuntawa da kunnawa da hannu

**Iyakar aiki.** A kan pull request (`CODEQL_RATCHET_SCOPE: auto` a cikin `ci.yml` → `quality-gate` da
`quality.yml` → `lint-guard`), gate ɗin yana tantance abin da PR ɗin ya ƙara: faɗakarwar CodeQL da ke
buɗe daga binciken PR ɗin kansa (`refs/pull/N/head`, a commit ɗin ƙarshe), waɗanda lambar faɗakarwarsu ba ta buɗe a reshen
tushe ba. Yana faduwa ne kawai lokacin da PR ɗin ya ƙara aƙalla faɗakarwa guda ɗaya kuma adadin tushe tare da
waɗanda aka ƙara ya wuce `metrics.codeqlAlerts.value`. Yana jira har zuwa
`CODEQL_RATCHET_WAIT_SECONDS` (900 a duka workflows; `--wait` yana da fifiko a kansa), yana bincika kowane sakan 60,
don binciken head. Ana sake gwada kuskuren 5xx sau ɗaya. Idan babu bincike, ko kuma aka samu wani kuskuren API, yana
komawa zuwa iyakar fitar da siga da ke ƙasa kuma ya faɗi hakan a log. Lokacin da tushe ya riga ya wuce
iyakar, iyakar PR tana buga bayanin `::warning` ("release over the CodeQL ceiling: N > M")
a kan binciken PR ba tare da sa PR ɗin ya fadi ba. Za a iya maimaita hukuncin PR a gida da
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Inda iyakar fitar da siga ke hana ci gaba.** Iyakar fitar da siga tana ƙirga faɗakarwar da ke buɗe a reshen tsoho
a kan iyakar. Tana hana ci gaba ne kawai a push zuwa `main`: `ci.yml` da `quality.yml` suna aiki a push
kawai don `main` da `omni-queue/**`, matakin yana da `continue-on-error` a kan ɗan takarar omni-queue,
kuma Release-Green yana rubuta shi a matsayin abu na DRIFT, wanda ba ya taɓa buɗe base-red. Don haka kafin `main`,
fitar da siga da ta wuce iyaka ba ta hana komai: PR guda biyu da kowanne ya ƙara faɗakarwa guda ɗaya a tushe mai 5
dukansu suna wucewa, kuma fitar da sigar ta kai 7 ba tare da jan alamar bincike ba, sai dai `::warning` a kan PR na gaba.
Zaɓin `validate-release-green.mjs --codeql-hard` (a kashe ta tsohuwa; shawarar mai shi ce) yana mai da adadin da aka auna
wanda ya wuce iyaka ya zama HARD, ta yadda zai buɗe batun base-red da ke riƙe merges. Ma'aunin da aka tsallake yana zama
DRIFT. Kunna shi a cikin `nightly-release-green.yml` yana kuma buƙatar `security-events: read` da
`GH_TOKEN` a matakin tantancewar. Ba tare da su ba, ratchet yana tsallakewa kuma abin yana ba da rahoton "not
measured".

Iyakar fitar da siga tana karanta **yanayin repo, wanda ake sabuntawa bisa jadawali — ba ga kowane PR ba.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` yana bayar da
`state: configured`, `schedule: weekly`: binciken default-setup na GitHub ne, ba binciken kowane push ba.
Sakamakon haka: bayan PR da ya GYARA faɗakarwa ya yi merge, iyakar fitar da siga tana ci gaba da karanta
tsohon adadi mafi girma har sai binciken da aka tsara na gaba ya gudana. Ana tantance buɗaɗɗun PR a cikin
iyakar PR, don haka tsohon adadin fitar da siga ba ya sake sa su zama ja.

**Sabuntawa da hannu**: `gh workflow run codeql.yml --ref release/vX.Y.Z` yana sake gudanar da
binciken kuma ya sake wallafa faɗakarwa cikin 'yan mintuna. Karanta `.github/workflows/codeql.yml`
da farko — taken fayil ɗin yana bayyana cewa `workflow_dispatch`-only ne **saboda yana karo da
GitHub "default setup"** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Mayar da triggers na `push`/`pull_request`/
`schedule` yana buƙatar **matakin mai shi da farko**: Settings → Code security →
CodeQL: Default → Advanced. Kada ka ƙara trigger na `schedule:` ba tare da wannan sauyin ba — zai
haifar da runs masu faduwa kawai.

**Ƙara tsaurin baseline bayan adadin ya ragu** — `node scripts/check/check-codeql-ratchet.mjs
--update` yana rubuta sabon adadin da aka auna cikin `quality-baseline.json` →
`metrics.codeqlAlerts.value`, don ratchet ɗin kada ya yarda a ɓoye da koma baya zuwa tsohuwar iyaka.
Misalin aiki (2026-09-02/03): PR #12502 ya gyara faɗakarwa 7 na gaske
(13 → 6 da aka auna suna buɗe); PR #12530 ya ƙara tsaurin baseline ɗin da aka daskarar daga 11 → 6 don ya dace;
daga nan aka yi dismiss na 6 da suka rage tare da hujjar kowane faɗakarwa, har suka koma 0 da ke buɗe.

**Dismissals shawarar mai gudanarwa ce (Hard Rule #14)** — kada a taɓa yin dismiss na faɗakarwar CodeQL
ba tare da rubuta hujjar fasaha a cikin sharhin dismissal ba: `won't fix` don buƙatar ƙa'idar upstream,
`used in tests` don fixture na gwaji, `false positive` don sanitizer da CodeQL ba zai iya gani ba
(misali na baya: `docs/security/ERROR_SANITIZATION.md`).

---

## Manufar Maimaita Gwaji (WS5.4, v3.8.49)

Maimaitawa tana kan kowane mai gudanarwa, ba maimaitawa ta gama-gari ba — maimaitawa ta gama-gari tana mayar da ainihin koma-baya
zuwa kurakuran lokaci-lokaci marasa ganuwa:

| Mai gudanarwa    | Manufa                                                                                                                                                                                 | Dalili                                                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` a CI kawai, tare da `trace: on-first-retry`                                                                                                                               | Lokacin mai bincike/yanar gizo ba ya da tabbas da gaske; duk wani maimaitawa tare da trace yana mayar da kuskuren lokaci-lokaci zuwa wani bayanin da za a iya gano dalilinsa |
| Vitest           | BABU maimaitawa ta duniya. Gwajin da aka tabbatar yana da kuskuren lokaci-lokaci yana samun maimaitawa ta musamman a kowane gwaji (a bayyane take a cikin diff, kuma ana duba ta a PR) | Yana kiyaye jerin gwaje-gwajen da aka ware a cikin ma'ajiyar lamba, ba a ɓoye ba                                                                                             |
| node:test (unit) | BABU maimaitawa, har abada                                                                                                                                                             | Gwajin unit mai kuskuren lokaci-lokaci matsala ce a cikin gwajin — gyara shi, kada a sake gudanar da shi kawai                                                               |

Manufofin SLO da ake nufi da zarar bayanan flake sun samu (WS5.2/5.3): ƙasa da <1% na kuskuren lokaci-lokaci a kowane gwaji
("ƙofar "gyara yanzu""), da ≥95% na nasarar wucewa a kowane pipeline. Ƙimomin tunani na masana'antu —
sake daidaita su bisa ma'auninmu na kanmu.

## Kaucewar Ratchet a Matakin Release (WS5.5, v3.8.49)

Lokacin da ratchet (girman fayil, sarƙaƙiya, gargadin eslint) ya koma baya a kan TSANTSAR tip na release
— wato, HAƊIN merges ne ya jawo koma-bayan, kuma babu wani PR guda da zai iya sake haifar da
koma-bayan a branch ɗinsa shi kaɗai — gyaran yana wuyan **release captain, sau ɗaya, a kan
release branch**: a fifita cirewa/refactor; a sake saita baseline ne kawai tare da rubutacciyar
shigar bayanin dalili. Kada a taɓa ɗora kaucewar haɗin kan PR na mai ba da gudummawa, kuma kada a taɓa
sake saita baseline ga kowane PR (hakan yana ɓoye ainihin koma-baya). Da farko a bambance: a sake haifar da
ja a kan tsantsar tip cikin probe worktree kafin a ɗauka cewa PR ɗinka ne ya jawo shi.

## Fayilolin da aka samar da su da ma’aunan tushe da aka samo (ana rubuta su a lokacin fitarwa)

Tsari na 2026-11-13 ("ana warware lambobi da rubutun da aka samo ne kawai a lokacin fitarwa"): PR na fasali yana
canza **tushen** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, kundin ƙwarewa,
kundin matakin kyauta, da sabon ƙayyadaddun e2e. Ba ya sake samar da fayilolin da aka ƙirƙira daga wannan tushen, kuma
ba ya adana wani ingantaccen sakamako da aka auna a cikin ma’aunin tushe. Ana sake rubuta waɗannan fayiloli sau ɗaya,
ta hanyar sabunta fitarwa (`release:refresh-derived`) ko kuma PR na sabuntawar dare. Kafin wannan, kowane PR na ’yan’uwa yana
ƙunshe da nasa kwafin da aka sake samar, wanda ke cin karo da haɗin gaba (2026-11-13: 30 daga cikin 321 buɗaɗɗun
PRs sun sake rubuta `PROVIDER_REFERENCE.md`, 26–28 sun sake rubuta zane-zanen README).

**Mai tsaron.** `check:pr-derived-paths` (aikin `pr-test-policy`) yana sa PR na fasali ya kasa idan ya taɓa
fayil na wani rukuni da ke cikin `config/quality/derived-paths/`:

| Rukuni      | Fayiloli                                                                                                                                                                                                                                                                     | Wanda ke sake rubutawa                                                                                                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; SVG goma sha biyu da aka samar na README; `skills/*/references/**`; fayilolin `SKILL.md` waɗanda ba su da toshe na musamman | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Masu rubutawa (`release/v*`, `chore/derived-*`, da `chore/bank-ratchet-*` don ma’aunan tushe) an keɓe su; haka kuma
PR ɗin da ke canza rukuni guda ɗaya kawai tare da fayilolin da ke tare da shi (don `generated`: rubutun samarwa, gwaje-gwajensu,
abubuwan shigar da agent-skill — `src/shared/constants/agentSkills.ts`, takardun `skills/**` da aka rubuta da hannu,
`docs/openapi.yaml` — da `changelog.d/**`), misali, canjin tsarin hero tare da SVG ɗinsa da aka sake samar, ko gyaran
skills wanda gwajinsa ke karanta fayilolin `SKILL.md` da aka sake samar. `SKILL.md` mai ɗauke da
toshe `<!-- skill:custom-start -->` da aka rubuta da hannu ba ya cikin rukunin: toshe na musamman ɗinsa yana nan
ana iya gyara shi kusa da fasali.

Haka kuma ba a tantance tsaftace marasa iyaka ta rukunan ba: PR na iya share `docs/i18n/<locale>/<doc>`
idan tushen haɗin yana da wannan madubin kuma `<doc>` ba ya wanzu a kan shugaban PR, kuma yana iya gyara
`.i18n-state.json` ne kawai don cire irin waɗannan takardu daga `sources`. Mai tsaron yana jera waɗannan fayiloli a ƙarƙashin
`orphan-cleanup`. Share madubin takardar da har yanzu take wanzu ya kasance keta doka: babu wani bututun aiki da ke bin wannan
yanayi, kuma madubin `llm.txt` da `CHANGELOG.md` suna da nasu masu rubutawa.

**Binciken, bisa ga yanayin kofa** (`scripts/check/lib/gateMode.mjs`; mataimaki
`scripts/check/lib/derivedArtifactScope.mjs`):

| Dubawa                                                                                 | `release` (turawa, jadawali, PR na saki, na gida)                                | `pr` (PR na fasali, rukunin layi)                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                              | kowane skill dole ya yi daidai da abin da generator ya samar                     | skills ɗin da aka samar waɗanda PR ɗin ya gyara ne kawai (a wajen custom block) ko kuma `references/`; in ba haka ba `SKIP reason=pr-mode`                                                                                                 |
| `check:generated-artifacts` (README SVGs + lokutan e2e; yana buƙatar cikakken tarihin) | kowane SVG ya yi daidai da generator ɗinsa; kowane spec yana da shigarwar lokaci | artifacts ɗin da PR ɗin ya gyara ne kawai; sauran su `SKIP reason=pr-mode`; idan babu diff base → ana tantance kowane artifact (fail-closed)                                                                                               |
| Gwaje-gwajen kwatanta byte na README SVG (`tests/unit/docs/readme-*-svg.test.ts`)      | kowane SVG                                                                       | SVG ɗin da PR ɗin ya gyara kawai, idan an warware base; `test-unit`'s shallow PR checkout ba shi da base, saboda haka gwajin yana tsallakewa da `SKIP reason=base-unresolved`, kuma `check:generated-artifacts` ne ke da alhakin kwatancen |
| Cikawar lokutan e2e (`tests/unit/balance-e2e-shards.test.ts`)                          | kowane spec yana da shigarwa                                                     | doka ɗaya da gwaje-gwajen SVG (sabon spec yana gudana da ma'aunin median)                                                                                                                                                                  |
| `check-quality-ratchet.mjs --require-tighten`                                          | ingantawar da ba a saka a banki ba tana faduwa (sai dai `_policy`)               | ana bayar da rahoton ingantawa, ba ta taɓa haifar da faduwa ba; koma baya har yanzu yana haifar da faduwa                                                                                                                                  |

Yanayin release yana riƙe da hukunce-hukunce, lambobin fita da saƙonnin da waɗannan dubawa suke da su kafin rarrabawar; a mafi yawanci ana ƙara layi ɗaya, wanda ke bayyana yanayin da aka warware (`[agent-skills-sync] mode=release (auto: local run)`). Gwaje-gwajen suna tsallakewa ta zaɓin `{ skip: releaseOnlyUnlessTouched(...) }` na node:test, wanda `check:test-masking` ke jera a cikin wani ɓangaren rahoto-kawai (ba `.skip(` ba ne kuma ba `{ skip: true }` ba ne, saboda haka ba a ƙirga shi a matsayin tsallakewa ta tilas). `check:generated-artifacts` yana gudana inda za a iya warware base: a aikin `lint` (`fetch-depth: 0`), nan da nan bayan `check:agent-skills-sync`. A gida, `npm run check:generated-artifacts -- --mode=pr` yana nuna abin da wannan matakin yake tantancewa a kan PR. Binciken daidaiton jimillar masu samarwa na `check:docs-counts` ("Jimillar bayanan mai samarwa (takardu da modules masu aiki)") ɓangare ne na ƙofar ƙidaya kuma yana bin yanayin ƙofar nan na kansa.

Ba a cikin wata ƙungiya ba, da gangan: fayilolin manufofi waɗanda mutane ke yanke shawara a kansu (`gate-manifest.json`, jerin izini, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) da kuma iyakokin da PR na fasali zai iya gyarawa tare da lambar (`quality-baseline.json` shigarwar ma'auni, ginshiƙan typecheck/file-size/complexity, `eslint-suppressions.json` — ana rage su ta aikin ESLint na pre-commit lokacin da PR ya gyara wata laifi da aka daskare). `src/i18n/routeNamespaces.generated.json` ma generated ne, amma yana nan a cikin PRs na fasali: app ɗin yana shigo da shi a lokacin aiki, saboda haka ba zai iya jira sabuntawa ba.

## Adana Raguwar Ratchet — alkiblar ƙasa (#8584)

Ratchet ɗin rabinsa kawai yake aiki ta atomatik, kuma wannan rabin ne mara dacewa. **Ɗaga** cap
gyaran JSON ne da hannu wanda ke ɗaukar daƙiƙa goma, kuma shi ne hanya mafi sauri ta warware toshewar jan PR.
**Rage** cap yana buƙatar wani ya gudanar da `--update` sannan ya commit sakamakon — kuma har sai
job ɗin `bank-ratchet-shrinks` ya fara aiki, babu workflow da ke gudanar da shi. Sakamakon da aka auna
(2026-07-25): frozen files guda 18 sun riga sun kai ko sun gaza cap na layi 800 na sabon fayil, mafi muni
yana da 132× (`src/shared/validation/schemas.ts`, layi 19 suna ɗauke da cap na 2,523); iyakar
sarƙaƙiya ta tashi daga `1794 → 2169` ta cikin bayanan sake saita baseline kusan 37 tare da raguwa
guda ɗaya tak (−1); sannan an rubuta “ƙara tsaurara ta `--update` a zagaye na gaba” sau 31 amma an aiwatar
sau ɗaya. Cap da ya daɗe fiye da lambar da ta jawo kafa shi yana mayar da duk wani kammalallen
rarrabawa a ɓoye zuwa izinin faɗaɗawa ga duk wanda zai gyara fayil ɗin a gaba.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** yana rufe wannan zagayen:

|                 |                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Yana gudana a   | `schedule` (sau 3/rana) + `workflow_dispatch` — da gangan **ba** `push` ba                                                          |
| Yana aunawa     | `release/vX.Y.Z` mafi girma, daidai da resolution + injection guard na `release-green`                                              |
| Yana rubutawa   | `check:file-size --update` da `check:complexity-ratchets --update` (dukansu an gina su don ragewa kawai)                            |
| Yana tabbatarwa | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                            |
| Yana aikawa     | PR guda ɗaya mai kasancewa na zamani koyaushe zuwa release branch — ana force-update ɗinsa, ba a taɓa cika shi da saƙonnin banza ba |

Ana tara aikin adanawa a rukuni maimakon yin sa ga kowane push saboda ba shi da buƙatar ƙarancin jinkiri (idan an adana raguwa
cikin awa 8 babu matsala), alhali gudanarwa ga kowane merge zai sake gina PR branch akai-akai
a lokacin kamfen na merge kuma ya biya cikakken zagayen ESLint kowane lokaci. Ganowa yana ci gaba a kan
push (`release-green`); adanawa kawai ake tarawa rukuni-rukuni.

### Mai tabbatar da aminci

Job ɗin yana rubuta zuwa baselines ba tare da kulawa ba, don haka `verify-ratchet-bank.mjs` ne yake sa
hakan ya zama abin karɓa. Yana yin diff na tree bayan `--update` da `HEAD` sannan ya **dakatar da job
kafin wani commit ya wanzu** — ba tare da buɗe PR ba — sai dai idan kowane canji yana ɗaya daga cikin:

- shigar lamba ta `frozen` / `testFrozen` da aka **rage** ko aka **cire**
- `complexity-baseline.json` → `count` da aka **rage**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` da aka **rage**

Duk wani abu dabam zai gaza: ɗaga lamba, ƙara shigarwa, canza `cap`/`testCap`, ko
share/sake rubuta bayanin `_rebaseline_*` (waɗannan bayanan su ne tarihin binciken dalilin da ya sa kowace
iyaka take wanzu, kuma ana adana su cikin object ɗin `frozen` guda ɗaya da shigarwar fayilolin).
Bot da zai iya ɗaga cap zai fi halin da ake ciki muni ƙwarai. Kariyar koma-baya:
`tests/unit/verify-ratchet-bank.test.ts`.

Job ɗin ba ya taɓa yin push zuwa `release/*` — mutum ne yake merge na PR, don haka mummunan ma’auni
ba zai iya shiga ba tare da an duba shi ba.

## Manufar Lissafin Bada izini

Kowace ƙofa da ba za ta iya yin kasala kan ƙetare da aka rigaya ba tana amfani da daskararre jerin izini (misali, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Manufar ita ce:

**Gyara tushen dalilin; yi amfani da lissafin izini kawai lokacin da cin zarafi ya riga ya kasance kuma ba za a iya gyarawa a cikin PR ɗaya ba.**

Lokacin ƙara shigarwa zuwa lissafin izini:

1. Haɗa sharhi tare da hujja.
2. Duba batun bin diddigin (misali, `// #3498 — Phase 2 feature, not yet implemented`).
3. Cire shigarwar a cikin PR guda ɗaya wanda ke gyara ƙetare — shigarwar da ba ta daina dakatar da cin zarafi ba ita kanta aibi ne (6A.3 stale-confirment will fail the ƙofa kan shigar marayu da zarar an aiwatar da shi).

Yi** ba** ƙara shigarwar lissafin izini don yin gwaje-gwaje su wuce da sauri. Ƙofar kore tare da lissafin izinin girma shine ma'anar inganci na ƙarya.

### Idan wata kofa ta gaza akan PR

1. **Karanta fitarwar ƙofar a hankali** — yana gaya muku ainihin fayil ko alamar da ta keta ka'ida.
2. **Gyara cin zarafi** — mafi yawan ƙofofin bincike ne na tsarin tsarin fayil waɗanda ke wucewa da zarar lambar ta yi daidai.
3. **Idan cin zarafin ya riga ya kasance** (watau, ba ku gabatar da shi ba amma ƙofar yanzu ta rufe ta): ƙara shigarwar lissafin izini tare da bayanin hujja da batun bin diddigi.
4. **Idan kofar bera ce** (shafi, gargadin ESLint, kwafi, rikitarwa): Canjin ku ya sa ma'aunin ya yi muni. Gyara al'amarin, ko (da wuya) gudanar da `npm run quality:ratchet -- --update` idan canjin na ganganci ne kuma lalacewar awo ta kasance karɓuwa — amma rubuta dalilin da yasa a cikin bayanin PR.
5. **Ƙofofin shawarwari** (`continue-on-error: true`) sune — na bayanai ba sa toshe haɗuwa amma suna bayyana a cikin taƙaitaccen CI. Gyara su ko ta yaya.

---

## Ƙara Sabuwar Ƙofa

1. Ƙirƙiri `scripts/check/check-<name>.mjs` (ko `.ts`). Ƙofofin manufofi suna fita da 0/1.
   Ƙofofi irin na ratchet suna fitar da ma'auni zuwa `quality-metrics.json` ta hanyar `collect-metrics.mjs`.
2. Ƙara `"check:<name>": "node scripts/check/check-<name>.mjs"` zuwa `package.json`.
3. Haɗa ta a cikin `.github/workflows/ci.yml` ƙarƙashin aikin da ya dace
   (manufa → `lint` ko `docs-sync-strict`; ratchet → `quality-gate`).
4. Idan tana da allowlist, yi amfani da `reportStaleEntries()` daga
   `scripts/check/lib/allowlist.mjs` domin a gano tsofaffin shigarwa ta atomatik.
5. Rubuta gwaji a cikin `tests/unit/build/` wanda ya ƙunshi dabarar gano ketawar ta ƙofar.
6. Sabunta wannan takarda (ƙara layi zuwa jadawalin aikin da ya dace).

---

## Kayan aikin wakili: LSP-in-the-loop (na zaɓi)

Baya ga ƙofofin CI, OmniRoute yana zuwa da tsarin farawa na **zaɓi** na `agent-lsp`
(`.mcp.json` na matakin aikin, Fase 7 Task 15). Ƙirƙiri `.mcp.json`
don samar wa wakilan rubuta lamba damar amfani da uwar garken harshen TypeScript, domin su tantance alamomi /
binciken kurakurai **kafin** rubuta lamba — abokin `typecheck:core` na tantancewa-kafin-da'awa
wanda ke rage kurakuran "alamar da aka ƙirƙira" tun daga tushe. Da gangan ba a
loda shi ta atomatik (kai ne za ka zaɓa kuma ka tabbatar da gadar MCP↔LSP); gurɓatacciyar shigarwa tana rubuta
kuskuren haɗi ne kawai kuma ba ta taɓa karya zaman aiki ba.

---

## Jerin Ayyukan Daidaitawa (Bitar ROI — Mataki na 9, Zagaye na 3)

An daidaita wannan kundin bisa `ci.yml` a ranar 2026-06-17 (sigar da ta gabata ba ta ƙunshi
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` ba). Bitar ROI na jerin da aka daidaita
ta gano waɗannan abubuwan da za a iya daidaitawa. **Haɗe-haɗen canje-canjen CI ne na inji; juyawa/yarwa yanke-shawarwarin manufa ne da aka tanada wa mai aiki.** Har yanzu ba a aiwatar da wani abu daga cikin waɗannan ba.

**Haka kuma ba a rubuta a sama ba** (shawarwari, sigina mara ƙarfi): aikin `docs-lint`
(markdownlint + Vale, aikin gaba ɗaya `continue-on-error`) da kuma workflows na scanner masu zaman kansu
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` yana cikin
`quality-baseline.json` amma ba a haɗa shi da ratchet mai hana wucewa a `ci.yml` ba — ma'aunin
a halin yanzu ya zama marar alaƙa.

### Haɗawa / cire maimaitawa (na inji, ƙaramin haɗari)

An tabbatar da kowane ɗan takara bisa halin gate na yanzu a ranar 2026-06-17 (amincewa amma tabbatarwa);
wasu haɗe-haɗen da suka yi kama da bayyane sun ɓoye basussuka kuma **ba su dace da haɗawa kai tsaye ba**.

- **`check:docs-sync` yana gudana sau biyu** — shi kaɗai a cikin aikin `lint` sannan kuma a cikin `check:docs-all` (`docs-sync-strict`) da hook ɗin husky pre-commit. ✅ **AN KAMMALA** — an cire kiran shi kaɗai daga `lint`.
- **Binciken CVE** — ❌ **BA haɗawa ce mai tsabta ba.** `audit:deps` yana toshe shawarwarin matsayi mai girma da na mahimmanci (a guduwan da ba na PR ba da kuma a pull request ɗin da ya canza manifest na dogaro) da kuma audits marasa cika a cikin dukkan lockfiles biyar. `check:vuln-ratchet` (osv) yana faduwa idan aka samu _komawa baya_ idan aka kwatanta da baseline da aka shigar, kuma yana ƙin ma'aunai da suka ɓace idan ana buƙatarsu. A riƙe su duka don kiyaye ƙayyadadden matakin tsananin npm, rasitocin audit masu zaman kansu na fakiti, da binciken baseline na OSV.

### Keɓancewar shawarwarin dogaro

`config/quality/dependency-audit-exceptions.json` yana ƙunshe da shawarwarin da `audit:deps` da
`check:vuln-ratchet` suke ware yayin da ba za a iya shigar da gyara ba (`scripts/lib/dependency-audit-exceptions.mjs`).
Shigarwa tana bayyana fakiti guda a ƙasa da wata siga, GHSA ids ɗin da take rufewa, iyayen dev da aka
yarda su buƙace shi, wani `expiresAt`, batun bin diddigi da dalili. Shigarwa tana aiki ne kawai yayin da:

- kowane kwafin fakitin da ke ƙasa da gyara a cikin wannan lockfile yake `dev: true` kuma iyayen dev da aka jera ne kaɗai suke buƙatarsa (hanyar production tana sa gate ya fadi);
- aka jera shawarwarin kuma ba shi da mahimmanci (sabuwar shawara ko mai mahimmanci har yanzu tana toshewa);
- bai ƙare ba, kuma sabbin sigogin da aka fitar a cikin `retireWhenLatest` ba su dogara da babban sigar da aka gyara ba tukuna.

Ƙara ko tsawaita shigarwa shawarar mai shi ce. Shigarwa ta yanzu: `tar` a ƙasa da 8.0.0 (#21921).

- **Gano zagaye** — ✅ **AN KAMMALA** (#15159 G-01/G-02). Tsohon rubutun nan ya kira `check:cycles` gate ɗin “mai kore, wanda aka tsara” kuma ya ba da hujjar a riƙe shi yana toshewa saboda `check:circular-deps` (dpdm) ya bayar da rahoton zagaye 91. Wannan koren ya kasance **koren ƙarya**: `check:cycles` ya duba ƙananan kundin adireshi 5 (fayil 450), ya dace da `import|export … from` na tsaye kaɗai, sannan ya watsar da duk masu ƙayyade `@/` da `@omniroute/open-sse/`, don haka bai iya ganin zagayen dynamic-import + alias da suka fi yawa a ma'ajiyar ba. An gyara: yanzu gate ɗin yana yawo cikin `src` + `open-sse` (fayil 5023), yana tattara masu ƙayyade daga TypeScript AST (don haka `import("…")` yana ƙirga, amma `typeof import("…")` na matsayin type ba ya ƙirguwa), kuma yana warware `paths` na tsconfig. Yana gano zagaye **14**, ba 0 ba. Saboda ba za a iya gyara zagaye 14 da suka riga suka kasance a cikin PR na gate ba, yanzu `check:cycles` ya zama **ratchet** (`--ratchet`, rufin `metrics.cycles.value = 14` a cikin `quality-baseline.json`, `direction: down`) — yana toshe duk wani _komawa baya_ kuma adadin zai iya raguwa kaɗai. CI yana gudanar da `npm run check:cycles:ratchet`. Rage bashin yana tafiya tare da **A-01**. `check:circular-deps` (dpdm) ya kasance shawara ce a matsayin ƙarin ra’ayi mai faɗi.
- **Rikitarwa** — ✅ **AN KAMMALA** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): yawo ESLint guda ɗaya, yana ƙirga bisa ruleId don tushe na cyclomatic+max-lines da na cognitive su kasance masu zaman kansu; `check:complexity` / `check:cognitive-complexity` na mutum ɗaya sun ci gaba da kasancewa don `--update` na gida.
- **`/api` na hana hallucination** — ✅ **AN KAMMALA** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): kundin bayanan FS guda ɗaya na `src/app/api`, openapi-routes + docs-symbols har yanzu suna ba da rahoto daban-daban; na mutum ɗaya sun ci gaba da kasancewa don gudanarwa na gida.
- **`check:node-runtime` yana gudana a cikin ayyuka 11** — ⚠️ **ROI kaɗan.** Kowanne daban ne a runner kuma binciken bai wuce daƙiƙa 1 ba; jimillar tanadi kusan daƙiƙa 10 ne, a kan rasa kariya mai arha ta kowane aiki. Bai cancanci wannan sauyin ba.
- **`typecheck:noimplicit:core` a CI lint** — ✅ **an cire shi daga aikin lint** (shawara ce `continue-on-error`); fuskar type mai toshewa ita ce `typecheck:core` + `check:type-coverage`. An riƙe script na gida.

### Juyawa / yanke shawara (manufar mai aiki)

- `check:openapi-security-tiers` (shawara) — ❌ **Ba za a iya juya shi cikin tsabta ba.** Yana fita da 0 amma yana gargaɗin cewa wasu hanyoyin `traffic-inspector` da ke ƙarƙashin `LOCAL_ONLY_API_PREFIXES` ba su da bayanin `x-loopback-only: true`. Tilasta hakan yana buƙatar fara ƙara waɗannan bayanai a `openapi.yaml`.
- `typecheck:noimplicit:core` (shawara) — blocking `check:type-coverage` ratchet ya mamaye yawancinsa. A juya shi zuwa ratchet ko a yar da wucewar `tsc` ta biyu da ba ta da amfani.
- `test:vitest:ui` (yanzu **mai toshewa**) — an ware gazawoyin da suka riga suka kasance a sarari a cikin `vitest.config.ts` tare da bayanan bibiyar `// #8618`; sabbin gazawoyi za su sa aikin ya fadi.
- `check:secrets` (gitleaks, ratchet mai toshewa da aka daskarar a ƙaryar tabbatattun abubuwa 3) — a saka waɗannan 3 cikin allowlist don kaiwa 0, ko a mayar da shi shawara. Yana maimaita GitHub native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (mai toshewa, yana binciken rubutun jikin PR) — babban haɗarin tabbataccen kuskure; idan aka yar da shi, zai raunana aiwatar da Dokar Tsauri #18, don haka wannan ainihin shawarar manufa ce.
- `semgrep` (shawara mai zaman kanta) — yana maimaita CodeQL ga iyalan OWASP; a haɗa baseline ɗinsa da ratchet ko a yar da shi.

## Takardu masu alaƙa

- Sarkar samarwa (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, aiki `i18n-ui-coverage`). Yana kwatanta saitin maɓallin ganye na kowane `src/i18n/messages/<locale>.json` tare da `en.json` kuma yana kasawa akan kowace ganye ko babu, ko da yaushe aka ƙara maɓallin. Masu sanya `__MISSING__:` suna ƙidaya a halin yanzu (abun ciki shine kasuwancin ƙofar rabo). Shi ne cikakken cikar kofofin diff-based/percentage guda biyu: `check-ui-keys-coverage` yana aiwatar da bene 80 % a kowane yanki (maɓallai 43 da ba su nan a cikin ~ 13,000 har yanzu suna karanta 99.7%) kuma `check-new-key-coverage` yana yin hukunci kawai maɓallan da PR ke ƙarawa zuwa `en.json`. Ana samar da rukunin yanki daga `en.json` na ranar da aka yanke reshensa kuma yana fassara tsawon kwanaki yayin da tushe ya ci gaba da ƙara maɓalli; batch PR bai kara da kanta ba, don haka duk 'yan'uwan suka yi shiru lokacin da batch 1 (#13044) ta sauka gajeriyar makullai 43 a cikin unguwanni tara sannan kuma batch 2 (#13660) gajere 10 a cikin takwas (2026-09-15). Gyara ja tare da `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ganyen `extra` yana nufin tushen jefa shi — `sync-ui-keys` ya sauke shi (`--prune-extra`, tsoho). `--warn` yayi rahoton ba tare da kasawa ba. `--catalog=cli` yana gudanar da kwatance iri ɗaya akan `bin/cli/locales` (`npm run i18n:check-keys:cli`); duka matakai suna rayuwa a cikin aiki `i18n-ui-coverage`. Cikakken rajistan shine yanayin sakin kawai: fasalin PR yana ganin `SKIP reason=pr-mode` kuma gyara yana gudana a cikin wartsakewa na sakewa ko fassarar fassarar, ba a cikin fasalin PR; PR da ke canza kasida ta gida an hukunta kowannen su a kan tushen haɗin gwiwa maimakon (duba "Hanyoyi biyu" ƙarƙashin aikin `i18n-ui-coverage`).

### `check-new-key-coverage` — sabon-key i18n gate

Sibling of `check-ui-value-drift`. Wanda ya kama kimar Ingilishi wanda ya kasance** sake rubutawa** yayin da aka bar tafsirinsa a baya; wannan yana kama wani maɓalli na Ingilishi wanda yake** kara da cewa** yayin da wasu unguwanni ba su samu ba.

`check-ui-keys-coverage` ba zai iya ganin wannan ajin ba: yana aiwatar da kaso na kaso a kowane yanki, kuma maɓallai goma sha ɗaya da ba su nan a cikin ~ 13,000 sun bar ɗaukar hoto a 99.9%. Kashi na kowane harshe ba zai iya bayyana "wannan fasalin da aka aika ba a fassara shi ba" — gabaɗayan fasalin zai iya sauka a cikin sabon wuri ba tare da rubutu ba kuma ba zai taɓa motsa lambar ba.

Lamarin da ta ɓoye: Mataki na 3 na Canvas Orchestration ya fassara maɓallansa goma sha ɗaya a cikin yankuna 42 da suka wanzu a lokacin. Sa'o'i bayan haka rukunin yaren EU (#13044) ya ɗauki repo zuwa yankuna 51, kuma sabbin masu shigowa tara (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ba su taɓa karɓar su ba. `deepMergeFallback` ya musanya Turanci da maɓallin da ba ya nan, don haka yanayin gazawar ba a fassara shi UI maimakon UI — mara komai, kuma shiru ta hanyar gini.

Kamar dan uwansa** rarrabuwa** , kwatanta Turanci a wurin haɗakar da itacen aiki, don haka gibin da aka rigaya ya kasance a daskarewa kuma ƙofar ba ta buƙatar ƙaura don kunnawa.

**Alamar `__MISSING__:<english>` baya gamsar da ita (tun 2026-09-17).** Da ya kasance daftarin deferral — lokacin gudu yana komawa don daidaita — na Ingilishi har sai fasali takwas PRs akan 2026-09-16 sun ƙara maɓallai 61 kuma suka buga alamar a cikin duk yankuna 65 maimakon fassara: wannan ƙofar ta karɓi kowane ɗayan, babu abin da ya toshe PRs, kuma tare da toshe ainihin fassarar jiki ta ƙofa ta kasa ga kowane 3. 2.5% > + ). Yanzu ana yanke hukunci a matsayin fassarar da ba ta nan. Yanayin sakewa kawai tun 2026-11-13: fasalin PR yana ganin `SKIP reason=pr-mode`, kuma akan sakin PR (`BASE_REF=origin/main`) ƙofar yana yin hukunci akan kowane maɓalli da aka ƙara zagayowar. Gyara ja a cikin wartsakewa ko fassarar fassarar tare da `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ko duk wuraren da ke daidai da `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-lafiya, ya ƙi farawa ba tare da `OMNIROUTE_TRANSLATION_*` env ba). Maɓalli wanda dole ne ya tsaya Turanci (sunan product/engine/flag mai liƙa) yana cikin `scripts/i18n/untranslatable-keys.json`, ba zai taɓa bayan alamar ba. `vi` yana hana alamomi kai tsaye (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — fakin-kofar gwaji

Fayil a cikin `vitest.config.ts`'s list `exclude` gwajin ne wanda baya gudu, kuma yana kama da ɗaukar hoto ga duk wanda ya karanta itacen. Fayiloli sittin da biyu sun taru a bayan sharhin `// #8618 — pre-existing failure; remove this exclusion when fixed`. An rufe batun #8618 a ranar 2026-08-11 yayin da jerin da ta bi diddigin ya karu daga shigarwar 45 zuwa 62, kowanne sabo ya gaji sharhin da ke nuni da batun da ya mutu. Lokacin da aka auna lissafin ƙarshe ta fayil (#13204),** 51 daga cikin 62 sun wuce a kan itacen yanzu ba tare da wani canji ba** .

Ƙofar tana buƙatar kowane keɓancewa zuwa fayil na ainihi zuwa (a) suna batun bin diddigi da (b) ya bayyana a cikin `config/quality/vitest-exclusions.json` tare da auna matsayinsa, don haka ƙara ɗaya shine bambance-bambancen da za a iya bita a cikin fayil ɗin da aka keɓe maimakon layi ɗaya a cikin tsararrun shigarwa 60. Ba ya sake gudanar da gwaje-gwajen da aka cire da gangan — wanda ke biyan ~ mintuna 10 kuma yana cikin aikin lokaci-lokaci; lissafin lissafin lokacin da aka auna kowannensu na ƙarshe.
