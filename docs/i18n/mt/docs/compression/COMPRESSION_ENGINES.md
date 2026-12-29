# Compression Engines (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Il-kompressjoni ta’ OmniRoute hija mibnija madwar kuntratti tal-magni. Modalità tista’ tħaddem magna waħda direttament
(`caveman` jew `rtk`) jew pipeline deterministiku f’saffi li jeżegwixxi diversi magni wara xulxin.

## Modi

| Mod          | Mogħdija tal-magna                                                                         | Input maħsub                                           |
| ------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `off`        | xejn                                                                                       | Preservazzjoni eżatta tal-prompt                       |
| `lite`       | Għajnuniet lite ta' Caveman                                                                | Tindif b'riskju baxx dejjem attiv                      |
| `standard`   | Caveman                                                                                    | Kondensazzjoni tal-prompt b'lingwaġġ naturali          |
| `aggressive` | Caveman + sommarizzaturi tal-istorja/għodod                                                | Sessjonijiet twal ta' chat                             |
| `ultra`      | Caveman + għajnuniet għat-tqaxxir                                                          | Irkupru tal-limitu tal-kuntest                         |
| `rtk`        | RTK                                                                                        | Output tat-terminal, shell, build, test, u git         |
| `omniglyph`  | OmniGlyph                                                                                  | Kuntest bħala immaġni fuq il-wajer tal-fornitur nattiv |
| `stacked`    | Pipeline. Id-default tat-talba huwa `session-dedup -> lite`. `rtk -> caveman` huwa opt-in. | Logs ta' għodod imħallta u proża, iffrankar massimu    |

### Profili ta' kompressjoni OmniGlyph

Il-magna `omniglyph` (pakkett `omniglyph`, 1.4.0+) taċċetta profil semantiku bl-isem, issettjat
globalment permezz ta' `omniglyph.profile` fis-settings tal-kompressjoni jew għal kull pass permezz tal-
konfigurazzjoni tal-pass tal-pipeline stacked:

| Profil        | Limitu                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Default. Il-politika li l-irċevuti ppubblikati kejlu — sistema ta' immaġini, dokumenti ta' għodod u storja densa |
| `balanced`    | Iżomm l-istat ħaj nattiv, jipproteġi l-aħħar 8 dawriet, jikkollassa storja magħluqa aktar antika                 |
| `coding-safe` | Iżomm l-awtorità, l-iskemi tal-għodod u l-output tal-għodod ħajjin nattivi, jipproteġi l-aħħar 12-il dawra       |
| `passthrough` | Jirrotta mingħajr ma jittrasforma; il-magna tinqabeż                                                             |

Il-profil huwa **saqaf, mhux art**: `mergeCompressionProfileOptions` fil-pakkett
jirrifjuta li jħalli min isejjaħ jissupera jerġa' jiftaħ korsija b'telf li l-profil għalaq, għalhekk `preserveSystemPrompt: false` għal kull pass
ma jistax jerġa' jattiva l-kompressjoni tas-sistema taħt `coding-safe`.

Imkejjel fuq din il-codebase: `coding-safe` u `balanced` jgħollu `minCompressChars` għall-
massimu tiegħu u jżommu s-sistema, l-iskemi tal-għodod u r-riżultati tal-għodod nattivi, għalhekk sessjoni li għadha ma
akkumulatx storja tieqaf f'`below_min_chars` u l-magna ma tittrasforma xejn. Dan
huwa għalhekk li d-default huwa `aggressive` aktar milli l-aktar profil sikur.

Il-pakkett isolvi l-ambitu tal-mudell u l-profil tiegħu stess mill-konfigurazzjoni tal-ambjent tiegħu.
OmniRoute qatt ma jiddelega d-deċiżjoni: l-adapter jiffissa l-bieb tal-mudell għall-aktar
ambitu restrittiv tal-pakkett, għalhekk is-settings tal-ambjent ospitanti jistgħu biss iddejqu l-allowlist, qatt ma
jwessgħuha lil hinn mill-irċevuti mkejla ta' OmniRoute.

## Reġistru tal-Magna

Ir-registru joqghod `open-sse/services/compression/engines/registry.ts`. Magni jesponu kuntratt kondiviż:

- `id`: id tal-magna stabbli bħal `caveman` jew `rtk`
- `apply(text, config)`: mogħdija tal-eżekuzzjoni tal-wirt użata minn pipelines stacked
- `compress(input, config)`: mogħdija ta' eżekuzzjoni primarja li tirritorna t-test + stats
- `getConfigSchema()`: jirritorna l-forma bħal JSON-Schema tal-konfigurazzjoni valida
- `validateConfig(config)`: jirritorna `{ valid, errors[] }`

Ir-reġistrazzjoni tuża `registerCompressionEngine(engine)` (jew `registerEngine` għal każijiet avvanzati), li ssejjaħ `assertValidEngine()` u `validateConfig(defaultConfig)` qabel taċċetta. Uża `unregisterCompressionEngine(id)` biex tneħħi magna waqt ir-runtime.

`strategySelector.ts` jirreġistra l-magni built-in qabel il-kompressjoni runs. Dan jippermetti preview, kompressjoni runtime, mod f'munzelli, testijiet, u magni futuri jużaw l-istess mogħdija ta 'eżekuzzjoni.

### MCP deskrizzjoni kompressjoni (relatata)

Reġistru separat jikkompressa l-metadata tad-deskrizzjoni tal-għodda MCP fil-livell tar-reġistru — ara `open-sse/mcp-server/descriptionCompressor.ts` u [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Terġa' tuża r-regoli ta' Caveman iżda topera fuq metadejta tal-għodda, mhux titlob payloads.

### Magni built-in addizzjonali

Lil hinn minn Caveman, RTK, u LLMLingua-2, ir-reġistru jibgħat diversi magni speċjalizzati mingħajr telf / strutturali (użati minn pajpijiet f'munzelli, il-bitħa, u testijiet):

| Magna                | Id               | X'tagħmel                                                                                                                                                                                                          |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CCR                  | `ccr`            | Content-Compress-Retrieve (H4): jissostitwixxi blokki kbar ta' test kontigwi b'referenzi indirizzati għall-kontenut, għalhekk il-blokki repeated/large jintbagħtu darba u jiġu referenzjati minn hemm 'il quddiem. |
| spazju għar-ras      | `headroom`       | SmartCrusher (H3 + N5): kompattazzjoni tabulari mingħajr telf ta' payloads ta' firxa JSON omoġenja f'forma `[N rows]` kolonni.                                                                                     |
| jonizzatur           | `ionizer`        | Teħid ta' kampjuni ta' ringiela Head/middle/tail għal blokki omoġenji kbar ħafna, li jaħżnu n-nofs elidju bħala referenza indirizzata għall-kontenut CCR.                                                          |
| sessjoni-dedup       | `session-dedup`  | Deduplication cross-turn indirizzata mill-kontenut (ispirata minn TokenMizer): test elides li diġà deher f'dawriet preċedenti tal-istess sessjoni.                                                                 |
| aqra-ċiklu tal-ħajja | `read-lifecycle` | Opt-in, default off. Ikkollassa għodda-riżultat Aqra għal stub qasir ladarba Read/Write strettament aktar tard tmiss l-istess triq. Lossy u semantiku: jikteb mill-ġdid messaġġ dawra aktar kmieni diġà mibgħuta.  |

**CCR retrieve-protocol instruction (#8033):** l-ewwel darba CCR jissostitwixxi ≥ 1 blokk f'talba, il-magna tipprependi messaġġ `system` wieħed, idempotent (li jwassal mas-sentinel `[CCR protocol]` ) li jgħallem lil min iċempel il-markatur → tool contract: xi tfisser markatur `[CCR retrieve hash=<24hex> chars=N]`, li l-hash irid jiġi kkupjat verbatim (l-24 karattru hex- — ma jkunux ikkupjati ) misjuba" miss), u li markatur `[dedup:ref sha=...]` ifisser "ħares lura fl-istorja", mhux "sejħa l-għodda". In-nota hija injettata** biss meta l `tools[]` reklamat ta' min iċempel juri li fil-fatt jista' jilħaq `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — sejjieħ sempliċi kompatibbli ma' OpenAI mingħajr dik l-għodda qatt ma jirċievi struzzjoni biex isejjaħ xi ħaġa li ma jistax jilħaq. L-idempotenza hija infurzata billi tiskennja l-istorja tal-messaġġi għas-sentinella qabel ma tinjetta, għalhekk talbiet b'ħafna dawra (li jerġgħu jirreaġixxu messaġġi minn qabel) ma jġorrux in-nota darba kull dawra.

### Rilevanza

L-issettjar tal-pass `compressToolResults` huwa mitfi awtomatikament. Dan l-opt-in lossy jiskorja OpenAI chat biss u għodda Anthropic riżultati ta 'mill-inqas 1,000 karattru kontra l-aħħar utent dawran bit-test. Iżomm ir-riżultati mmarkati bħala żbalji u output li jidher qisu kodiċi tas-sors intatt. Linji vojta, intestaturi Markdown, kodiċi inline, blokki tal-kodiċi magħluqa, u linji b'numri, mogħdijiet, URLs, prefissi ta 'żball, frejms ta' munzell, jew pari `key=value` jinżammu barra l-baġit tal-karattri.

## Caveman

Il-mod Caveman jiffoka fuq il-kondensazzjoni semantika tal-proża normali:

- tippreserva l-blokki tal-kodiċi magħluqa, URLs, JSON, mogħdijiet, u data strutturata; kodiċi b'ħafna linji mhux magħluq huwa protett biss meta maġġoranza qawwija tal-linji tiegħu jidhru qishom kodiċi (`caveman.ts:241`)
- ineħħi l-mili, il-hedging, il-kuntest ripetut, u l-frażi konnettiv verbose
- jappoġġja pakketti ta' regoli ta' fajls konxji tal-lingwa `open-sse/services/compression/rules/`
- jibqa' disponibbli permezz tal-modi `standard`, `aggressive`, u `ultra` tal-legat

Il-wiċċ tad-dashboard huwa `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream jirrapporta `~75%` inqas tokens tal-output, iffrankar medju tal-output `65%` f'benchmarks b'firxa `22-87%`, u għodda ta 'kompressjoni ta' input `~46%`. OmniRoute juża n-numru tal-input-side Caveman meta jiddokumenta tfaddil prompt/context f'munzelli; Il-mod ta 'output ta' Caveman jibqa' karatteristika separata ta 'rispons-imġieba.

## RTK

Il-mod RTK jiffoka fuq il-kmand u l-output tal-għodda:

- jiskopri klassijiet ta' output bħal `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go tests, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stack traces, u zkuk ġeneriċi
- japplika l-filtri JSON mibni minn `open-sse/services/compression/engines/rtk/filters/` (run `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` għall-għadd)
- jappoġġja l-pipeline dikjarattiv tal-istil RTK: ANSI tqaxxir, sostituzzjoni, short-circuit ta 'output ta' match, linji strip/keep, truncation għal kull linja, truncation head/tail/max-line, u fallback fuq vojt
- jappoġġa filtri tal-proġetti trust-gated `.rtk/filters.json` u filtri globali `DATA_DIR/rtk/filters.json`
- strixxi ANSI sekwenzi, storbju progress, linji ripetuti, u boilerplate mhux utli
- jippreserva fallimenti azzjonabbli, twissijiet, sommarji, fajls mibdula, u kuntest ta 'denb
- tippreserva l-linji tar-riżultat tal-ġirja (`VET_OK`, `exit code 0`, `SUCCESS`, il-markaturi `[rtk:...]` tagħha stess) permezz tal-istadji tal-linja: dijanjostiċi tal-istil `error`/`fail` biss kienu protetti qabel, għalhekk lista tal-inklużjoni li qablet linja `warning:` waħda ħassar l-unika evidenza li l-ġirja għaddiet
- imexxi l-istadji tat-tħassir tal-linja ta' filtru (`includePatterns` / `dropPatterns` / `collapsePatterns`) biss meta l-kmand ikun ikkonfermat (detector confidence `>= 0.5`, jew il-mudell tal-kmand tal-filtru stess imqabbel), minħabba li l-għażla tal-filtru taqa' wkoll lura għal regexes tal-kontenut u hit wieħed tal-kontenut huwa kunfidenza `0.25`: `cat README.md` li kienu ġejjin lura l-filtru żewġ linji li kienu ġejjin `git-branch` `* bullet`
- jevita riżultat ta' għodda li jgħaqqad diversi fajls għal kull fajl (`--- path ---`, `=== path ===`, `<file path=...>`), sabiex il-fajls fin-nofs iżommu l-header u l-kontenut tagħhom minflok ma jisparixxu wara qatgħa head/tail waħda sħiħa.
- jista' b'mod fakultattiv iżomm l-output mhux maħdum redat għal recovery/debugging permezz ta' rotot ta' ġestjoni awtentikati

Il-wiċċ tad-dashboard huwa `Dashboard -> Context & Cache -> RTK`.

Dettalji operattivi għal filtri tad-dwana, fiduċja, verifika, u rkupru ta 'output mhux maħdum ħajjin [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream jirrapporta tfaddil `60-90%` għall-kompressjoni tal-kmand-output. L-eżempju README tiegħu juri sessjoni tal-Kodiċi Claude ta’ 30 minuta li tmur minn tokens `~118,000` għal `~23,900`, jew `79.7%` salvati.

## LLMLingua-2 (Żbir Semantiku)

LLMLingua-2 mode twettaq** żbir token semantiku** fuq proża bl-użu ta' klassifikatur ta' token ONNX żgħir, li jikkumplimenta l-magni Caveman u RTK ibbażati fuq ir-regoli:

- tikkompressa proża f'messaġġi mhux tas-sistema biss; blokki tal-kodiċi magħluqa u kostruzzjonijiet ippreservati oħra qatt ma jinbidlu
- imexxi l-backend `@atjsh/llmlingua-2` (ONNX permezz `@huggingface/transformers`) f'ħajt tal-ħaddiem, għalhekk l-inferenza tal-mudell qatt ma timblokka l-linja tal-avveniment tat-talba
- huwa** li jista' jiġi stivat** (`stackPriority` 35): f'pipeline stacked jimxi wara l-magni strutturali (CCR, session-dedup, headroom, Caveman) iżda qabel `ultra`, peress li ż-żbir semantiku huwa l-aktar effettiv fuq test diġà kompressat strutturalment — eż. `rtk -> caveman -> llmlingua`
- **fail-fetaħ fuq kwalunkwe żball** (nieqsin deps fakultattivi, spawn tal-ħaddiema, tagħbija tal-mudell, inferenza, jew timeout) → it-test oriġinali jintbagħat mhux mibdul, qatt żball

Post tal-magna: `open-sse/services/compression/engines/llmlingua/`. Il-wiċċ tad-daxxbord huwa `Dashboard -> Context & Cache -> LLMLingua`.

### Mudelli

Il-mudell default huwa**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, fast). Preċiżjoni ogħla** BERT-bażi** mudell (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) huwa disponibbli permezz tal-konfigurazzjoni tal-magna `model` field. `@huggingface/transformers` jniżżel il-mudell magħżul bil-għażż mill- HuggingFace Hub `${DATA_DIR}/models/llmlingua` fl-ewwel sejħa (`modelStore.ts`); a `modelPath` konfig override tippontaha lejn kopja lokali minflok (offline / air-gapped installs).

### Dipendenzi fakultattivi u installazzjoni fuq talba

Il-munzell tal-pari runtime LLMLingua prunable huwa** fakultattiv** . Żewġ pakketti huma ddikjarati bħala `optionalDependencies` `package.json` u miżmuma** esterni** mill-bini tal-produzzjoni (`scripts/build/prepublish.ts` ma jgħaqqadhomx):

| Pakkett              | Verżjoni (pin) | Noti                                                   |
| -------------------- | -------------- | ------------------------------------------------------ |
| `@atjsh/llmlingua-2` | `2.0.5`        | Pakkett tad-dħul; jiddikjara lill-oħrajn bħala sħabhom |
| `js-tiktoken`        | `^1.0.20`      | Tokenizer                                              |

`@huggingface/transformers` huwa ippinjat `^4.2.0` (kondiviż mal-mogħdija tal-inkorporazzjonijiet lokali u traċċat ukoll fil-pakkett waħdu); `@atjsh/llmlingua-2@2.0.5` peers fuqha `"^3.5.2 || ^4.0.0"`, għalhekk kemm Transformers.js v3 kif ukoll v4 huma appoġġjati. Minn 2.0.4, `@atjsh/llmlingua-2` m'għadux jeħtieġ `@tensorflow/tfjs`, li neħħa l-akbar kontributur wieħed (TensorFlow.js) mill-munzell SLM. Iż-żewġ pakketti ta' hawn fuq biss huma peers SLM prunable. `npm install` standard (dev) jinstalla l-munzell fakultattiv awtomatikament sakemm ma jitħallewx barra dipendenzi fakultattivi.

**Għaliex on-demand:** il-pakkett ippubblikat mill-npm, il-pakkett waħdu, u l-vapur tal-immaġni Docker** mingħajr** dawn deps biex jibqgħu SLIM. Meta jkunu assenti, il-bieb tad-dipendenza tal-ħaddiem (sonda `@atjsh/llmlingua-2` resolve `worker.ts`) ifalli u l-magna** fail-jiftaħ skiet** — li jagħżel LLMLingua isir no-op (it-test lura mhux mibdul, l-ebda żball illoggjat). Biex tattivah f'ambjent imnaddaf, installa l-munzell fakultattiv:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

It-tneħħija `@tensorflow/tfjs` (2.0.4 +) telimina l-kontributur ~ 800 MB li qabel kien dominanti — il-footprint li jifdal huwa l-runtimes transformers.js + onnxruntime-node, flimkien mal-mudell TinyBERT (~ 57 MB) imniżżel fl-ewwel użu (not).

Għal kull ambjent:

- **Dev / `npm install`** — installat awtomatikament sakemm ma tkunx għaddiet `--omit=optional` (jew `--no-optional`). Ebda azzjoni meħtieġa.
- **Global npm (`npm i -g omniroute`) / standalone** — ħaddem il-kmand tal-installazzjoni hawn fuq ġewwa d-direttorju tal-pakketti installati, jew installa mill-ġdid mingħajr ma tħalli barra d-deps fakultattivi.
- **Docker** — żid il-kmand tal-installazzjoni f'saff tal-immaġni derivati; l-immaġni ppubblikata vapuri SLIM bid-disinn.
- **VPS (PM2)** — install fis `node_modules` tal-app, imbagħad erġa ibda l-proċess sabiex il-ħaddiem jerġa 'jisonda l-gate.
- **Next.js standalone (`npm run build` → `.build/next/standalone/server.js`)** . Il-kmand jiċċekkja d-dipendenzi indiġeni, jibni Next.js, imbagħad imexxi `scripts/build/colocate-standalone.mjs` wara li l-bini jirnexxi. L-iskrittura tal-kolokazzjoni jgħaqqad lill-ħaddiem ma 'esbuild u tikkopja d-dipendenzi fakultattivi tiegħu fis-siġra waħedha minħabba li t-traċċa Next.js tħallihom barra. Il-kolokazzjoni hija idempotenti, u l-magna tonqos tiftaħ meta d-dipendenzi tagħha jkunu assenti.

**Ivverifika li hija attiva:** LLMLingua magħżula, proża reali fil-fatt tiċkien (il-magna tieqaf milli tiftaħ), u l-ewwel talba tixpruna t-tniżżil tal-mudell `${DATA_DIR}/models/llmlingua`. Il-bieb intenzjonalment sondi biss `@atjsh/llmlingua-2` — il-pari l-oħra huma ESM-biss u `require.resolve` jitfa fuqhom anke meta preżenti — sabiex il-ħaddiem xorta fail-ftuħ jekk xi peer ikun ġenwinament nieqes fil-ħin `import()`.

## Pipelines F’munzell

Il-modalità f’munzell tħaddem il-passi tal-pipeline f’ordni. Il-konfigurazzjoni predefinita hija:

```txt
rtk -> caveman
```

Uża din għal sessjonijiet ta’ aġenti tal-kodifikazzjoni fejn prompt jgħaqqad l-output tal-kmandi ma’ proża umana jew tal-assistent. RTK l-ewwel inaqqas il-logs storbjużi tal-għodod, imbagħad Caveman jikkompressa l-lingwa naturali li jkun fadal.

Il-passi tal-pipeline jiġu kkonfigurati permezz ta’ `stackedPipeline` fis-settings tal-kompressjoni jew permezz ta’ kombinazzjonijiet tal-kompressjoni.

Meta ż-żewġ magni jnaqqsu l-istess payload eliġibbli, l-iffrankar jakkumula:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Filtru tas-Siġra tal-Aċċessibbiltà MCP

Il-filtru intelliġenti tas-siġra tal-aċċessibbiltà MCP huwa saff ta’ kompressjoni wara l-eżekuzzjoni li jitħaddem fuq ir-**riżultati tal-għodod** MCP, mhux fuq prompts jew kuntest. Huwa mmirat lejn il-payloads dettaljati tas-siġra tal-aċċessibbiltà u tal-istampi tal-istat tal-browser li jintbagħtu lura minn għodod bħal Playwright, computer-use, u servers MCP għall-awtomatizzazzjoni tal-browser.

### X’jagħmel

1. **Tneħħija tal-istorbju** — ineħħi entrati ġeneriċi/tat-test vojta (`- generic:`, `- text: ""`)
2. **Kollass tal-elementi aħwa** — meta ≥ `collapseThreshold` (30 b’mod predefinit) linja konsekuttiva jkunu ripetizzjonijiet strutturali, jiġborhom fl-ewwel `collapseKeepHead` (10 b’mod predefinit) linji + sommarju tal-għadd + l-aħħar `collapseKeepTail` (5 b’mod predefinit) linji
3. **Preservazzjoni tar-referenzi** — l-ankri `[ref=eXX]` meħtieġa minn Playwright/computer-use qatt ma jintmessu
4. **Tronkament strett** — jekk it-test wara l-kollass xorta jaqbeż `maxTextChars` (50,000 b’mod predefinit), jitqassar b’ħjiel għan-navigazzjoni sabiex l-aġent ikun jista’ jkompli jaħdem

### Post tal-magna

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← punt tad-dħul ta’ smartFilterText()
  collapseRepeated.ts ← algoritmu tal-kollass tal-elementi aħwa
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfigurazzjoni

Ikkontrollata minn `compression.mcpAccessibility` fis-settings globali (migrazzjoni 056). Konfigurazzjoni predefinita:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Il-filtru jiġi applikat biss għal payloads tar-riżultati tal-għodod li t-`type` tagħhom huwa `"text"` u li t-tul tagħhom jaqbeż `minLengthToProcess`. Ma jaffettwax il-kompressjoni tal-prompt jew il-payloads tat-talbiet.

### Iffrankar mistenni

60–80% fuq ir-riżultati tal-għodod tal-istampi tal-istat tal-browser, skont il-kumplessità tal-paġna. L-algoritmu tal-kollass huwa O(n) skont l-għadd ta’ linji u jżid latenza negliġibbli.

### Dan il-filtru mqabbel mal-magni tal-kompressjoni ta’ hawn fuq

| Aspett              | Caveman / RTK / F’munzell             | Filtru tal-aċċessibbiltà MCP           |
| ------------------- | ------------------------------------- | -------------------------------------- |
| Mira                | Prompts / kuntest tat-talba           | Riżultati tal-għodod MCP               |
| Skattar             | Setting tal-modalità tal-kompressjoni | `compression.mcpAccessibility.enabled` |
| Ambitu              | Il-messaġġi SSE kollha                | Ir-riżultati tal-għodod biss           |
| Ankri tar-referenzi | Mhux applikabbli                      | Ippreservati mingħajr kundizzjonijiet  |

---

## Kombinazzjonijiet ta' Kompressjoni

Il-kombinazzjonijiet ta' kompressjoni huma profili ta' kompressjoni msemmija li jistgħu jiġu assenjati lil kombinazzjonijiet tar-routing:

- `compression_combos`: jaħżen il-modalità, il-pipeline, il-konfigurazzjoni RTK, il-konfigurazzjoni tal-lingwa, u l-markatur predefinit
- `compression_combo_assignments`: jimmappja kombinazzjoni ta' kompressjoni ma' kombinazzjoni tar-routing
- l-integrazzjoni waqt l-eżekuzzjoni tirriżolvi kombinazzjoni ta' kompressjoni assenjata qabel is-sovrastruzzjonijiet ġeneriċi tal-kombinazzjoni
- l-analitika tinkludi `compression_combo_id` u `engine`

Post fid-dashboard: `Dashboard -> Context & Cache -> Compression Combos`.

## Prerekwiżiti / gwida għall-operatur (CCR & session-dedup)

CCR (`ccr`) u `session-dedup` jissostitwixxu jew elide test u jħallu a** markatur** wara. Din it-taqsima hija r-referenza tal-operatur għall-wajers ta 'klijent, il-qari taż-żewġ markaturi, u l-irkupru jew id-dijanjosi tal-kontenut elided. Mekkaniċi ta 'kull magna huma koperti hawn fuq; dan huwa s-saff "kif nista' nmexxiha".

### Trasporti u endpoints

Is-server MCP li jesponi l-għodod CCR jista 'jintlaħaq tliet modi. Il-bażi default URL hija `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Trasport                               | URL / kmand                             | Noti                                                                                                                                    |
| -------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP Streamable (klijent, rakkomandat) | `http://localhost:20128/api/mcp/stream` | L-endpoint attwali MCP klijenti jitkellmu miegħu.                                                                                       |
| Legacy SSE singleton                   | `http://localhost:20128/api/mcp/sse`    | Trasport singleton anzjani. Huwa** jagħlaq** sessjonijiet streamable; uża `streamable-http` clients kontra `/api/mcp/stream`, mhux dan. |
| stdio                                  | `omniroute --mcp`                       | Għal IDE MCP config li tbid il-proċess. M'hemm l-ebda bandiera `--dev` ; `omniroute --mcp` huwa l-punt tad-dħul stdio.                  |

### Saffi tal-ħażna (dak li jibqa' ħaj minn bidu mill-ġdid)

CCR hija a** żewġ saffi** maħżen, mhux fil-memorja biss:

- **Saff sħun fil-memorja** — per-block cap 2 MiB, per-principal 16 MiB, global 64 MiB. L-iskrizzjonijiet default għal 24 h TTL (massimu 7 ijiem). L-irkupru sħiħ MCP mill-memorja huwa limitat għal 256 KiB; xi ħaġa akbar għadha tintlaħaq permezz tal-modi ranged / grep.
- **Saff SQLite durabbli** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, on by default) — jappoġġa l-livell fil-memorja sabiex blokka tibqa 'ħajja żgumbrament LRU, restart, jew irkuprar inżul f'istanza oħra. Ir-ringiela żżomm iż- TTL tal-blokk , għalhekk blokk li jgħaddi TTL tiegħu jkun marret miż-żewġ saffi.

Tliet gwardji jżommu s-saff dejjiemi marbut — blokka tibqa' memorja biss meta:

1. il-blokk spiċċa** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. ir-runtime huwa sħaba runtime (l-ebda disk lokali);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Allura "il-blokk sparixxa" mhix storja ta' bidu mill-ġdid kutra: blokka sub-512 KB fuq runtime lokali, mhux sħaba tibqa' ħaj mill-bidu mill-ġdid permezz tal-livell durabbli sakemm jintemm TTL tagħha, sakemm il-kitba durabbli tagħha tirnexxi. Dik il-kitba hija l-aħjar sforz u tmur barra mill-mogħdija tat-talba: titneħħa filwaqt li 1,000 kitba durabbli huma diġà pendenti, żball ta 'kitba SQLite jiġi illoggjat (`[ccr] durable persist failed`) u mhux ippruvat mill-ġdid, u ħabta qabel ma l-kitba differita taħdem titlifha wkoll. Tali blokk jibqa 'memorja biss u huwa marret wara restart. Ara [referenza għall-Ambjent](../reference/ENVIRONMENT.md) għall-varjabbli.

### Iż-żewġ markaturi

| Marker                                | Tifsira                                                                                                                                           | X'għandu jagħmel il-mudell                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Blokk kbir kien maħżun kontenut indirizzat.                                                                                                       | Ċempel `omniroute_ccr_retrieve` mal-** 24-hex hash ikkupjat verbatim** biex tikseb it-test oriġinali lura.                                                                                                      |
| `[dedup:ref sha=…]`                   | `session-dedup` elided test diġà mibgħut f'dawra aktar kmieni tal-istess sessjoni. Din hija an** ħarsa intenzjonata lura** , mhux telf jew żball. | Do** le** sejħa kwalunkwe għodda u tagħmel** le** ipprova "jibni mill-ġdid". L-ewwel okkorrenza tat-test hija l-kopja kanonika; id-dawra attwali qatt ma tinkiteb mill-ġdid, hija deduppata f'dawra aktar tard. |

Il-ħarsa `[dedup:ref]` lura hija deċiżjoni deliberata ta' protokoll — m'hemm l-ebda rikostruzzjoni minn qabel. Ittrattaha bħala "dan it-test eżatt kien diġà fuq il-wajer aktar kmieni f'din is-sessjoni."

### Prerekwiżiti tal-klijenti

- **Ċavetta (stdio):** min iċempel stdio ma jġorr l-ebda identità għal kull talba, għalhekk jawtentika `OMNIROUTE_API_KEY` (settjat fil- `env` tas-server MCP ). Mingħajrha min iċempel huwa anonimu u għodod li jeħtieġu prinċipali jistgħu jiddegradaw.
- **`tools[]` hija l-prekundizzjoni tal-injezzjoni.** L-istruzzjoni CCR retrieve-protocol (#8033) hija injettata** biss** meta l- `tools[]` reklamat tat-talba jipprova li l-klijent jista 'attwalment jilħaq `omniroute_ccr_retrieve`. It-taqbila hija taqbila ta' segment ta' wara mdawra b'separatur (`__`, `.`, `/`, `:`) — qatt ma substring vojta — għalhekk isem spazjat bl-isem bħal `mcp__gateway__omniroute_ccr_retrieve` għadu jgħodd. `tools[]` assenti jew li ma jaqbilx ifisser li l-istruzzjoni hija _mhux_ injettata, bid-disinn.
- **`codemode:false` ( klijenti OpenCode ).** OpenCode default għall-Modalità tal-Kodiċi, li tirreklama biss l-għodod indiġeni tagħha lill-mudell u** ma** poġġi għodod MCP fuq il-lista nattiva `tools[]`. Issettja `codemode: false` fuq id-dħul tas-server MCP sabiex l-għodod `omniroute_ccr_*` jiġu reklamati. Din hija a** klijent** setting, mhux OmniRoute wahda. OpenCode issemmi għodda `<server>_<tool>`, għalhekk server imsejjaħ `omniroute` jesponi `omniroute_omniroute_ccr_retrieve`; `_` huwa wieħed mis-separaturi mqabbla, għalhekk l-istruzzjoni CCR tiġi injettata taħt dak l-isem meta talba ġġorr markatur CCR.
- **Prinċipali.** Il-ħażna u l-irkupru huma iżolati għal kull prinċipal awtentikat (għal kull ċavetta API ). Ċavetta tara l-blokki tagħha stess biss.

### Ambiti għal kull għodda

L-infurzar tal-ambitu huwa dejjem mixgħul għal min iċempel HTTP/SSE b'ambitu dejjaq. L-għodod CCR `omniroute_` jeħtieġu:

| Għodda                   | Ambitu              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Ambitu nieqes jirritorna an**MCP tool error result** (`isError: true`, mhux HTTP 403 — iż- `403 LOCAL_ONLY` hija l-awth separata tal-loopback route-guard): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Ċavetta remota minima tista 'żżomm `mcp:connect` (jawtorizza l- `/api/mcp/` local-only carve-out) flimkien mal-ambitu read/write speċifiku li teħtieġ.

### Matriċi tal-klijenti

| Klijent                | Trasport                                        | Konfigurazzjoni biex tuża                                                                                                                                                                                                                               | `tools[]` reklamata? (struzzjoni → CCR injettata)                                                                                                                |
| ---------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code            | streamable-http                                 | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                       | Iva — MCP-kapaci; injettat.                                                                                                                                      |
| Cursor / Cline         | `stdio`** jew** `streamable-http`               | stdio: `omniroute --mcp` with `OMNIROUTE_API_KEY` in `env`; jew daħla MCP remota li tipponta lejn `http://localhost:20128/api/mcp/stream` (ara [Gwida ta' Setup → MCP Konfigurazzjoni tal-Klijent](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Iva — jirreklama l-għodda `omniroute_ccr_*`.                                                                                                                     |
| OpenCode               | streamable-http                                 | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, flimkien ma `codemode: false`                                                                                                                                                 | Għodod reklamati biss bi `codemode: false`; imbagħad injettat, isem `omniroute_omniroute_ccr_retrieve` (ara [Prerekwiżiti tal-Klijent](#client-prerequisites) ). |
| Kompatibbli ma' OpenAI | HTTP kompatibbli mal-OpenAI (kompleti taċ-chat) | klijent standard ta 'chat-completions kontra l-endpoint kompatibbli ma' OpenAI                                                                                                                                                                          | **Qatt** — sejjieħ sempliċi kompatibbli mal-OpenAI qatt ma jingħad li jsejjaħ l-għodda, u l-istruzzjoni ma tiġix injettata.                                      |

### Limiti ta' rkupru u paġinazzjoni

Ir-riżultati tat-test tal-għodda MCP huma maqtugħin madwar `mcpAccessibility.maxTextChars` (default `50000`). A `full` retrieve ta 'blokk huwa limitat għal 256 KiB —** m'hemm l-ebda irkupru sħiħ bla limitu** . Meta `chars=N` ta' blokka tkun kbira, iċċempjaha minflok ma tiġbed il-ħaġa sħiħa:

- Regola ġenerali:**`chars > 40000` → uża `mode`** , qatt ma vojta sħiħa.
- `mode:"grep"` — regex `pattern` imqabbla linja b'linja, sa 1,000 linja li jaqblu (`unique: true` drops repeats), l-irħas għal "sib il-linja waħda li għandi bżonn."
- `mode:"lines"` — ta' linja 1-indiċi; jeħtieġ kemm `start` kif ukoll `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` lines.
- `mode:"stats"` — linja, karattru, u l-għadd tal-byte mingħajr il-korp.

Uża `mode:"lines"` ma `start`/`end` biex timxi blokka twila fil-paġni aktar milli titlob il-ħaġa sħiħa f'daqqa.

### Ismijiet tal-għodda

L-għodda tal-irkuprar bħalissa hija msejħa `omniroute_ccr_retrieve` (il-prefiss `omniroute_` huwa soluzzjoni datata għall-ħabtiet tal-ismijiet bejn is-server). Isem ta' għodda b'suffiss limitat aktar nadif u soluzzjoni għal riżultati MCP JSON maqtugħin f'nofs is-sekwenza huma ssorveljati bħala segwitu upstream; din il-paġna tiddokumenta l-imġieba kurrenti, mibgħuta biss.

### Ċiklu tal-ħajja tas-sessjoni

Sessjonijiet Streamable-HTTP idle out u s-server jaħsadhom; it-tieqa idle hija ssettjata minn `OMNIROUTE_MCP_SESSION_IDLE_MS` (default 5 minuti; referenzjat bl-isem, mhux valur hardcoded, sabiex din il-paġna ma tgħaddix meta tinbidel). Is-sintomu ta' sessjoni idle-reaped huwa HTTP 404 `Unknown Mcp-Session-Id` — ir-rimedju huwa li terġa' tgħaqqad jew terġa' tibda s-sessjoni,** le** biex iddawwar ċavetta, tibdel ambitu, jew tibdel isem għodda.

## Interfaċċa tal-API

| Rotta                                  | Għan                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------- |
| `/api/settings/compression`            | Settings globali tal-kompressjoni (jinkludu l-konfigurazzjoni `mcpAccessibility`) |
| `/api/compression/preview`             | Previżjoni ta' kwalunkwe modalità ta' kompressjoni                                |
| `/api/compression/language-packs`      | Elenka l-pakketti lingwistiċi Caveman disponibbli                                 |
| `/api/context/caveman/config`          | Alias għas-settings ta' Caveman                                                   |
| `/api/context/rtk/config`              | Valuri predefiniti u settings ta' RTK                                             |
| `/api/context/rtk/filters`             | Katalgu tal-filtri RTK                                                            |
| `/api/context/rtk/test`                | Endpoint ta' previżjoni/test ta' RTK                                              |
| `/api/context/rtk/raw-output/[id]`     | Irkupru awtentikat ta' output mhux ipproċessat u redatt                           |
| `/api/context/combos`                  | CRUD tal-kombinazzjonijiet ta' kompressjoni                                       |
| `/api/context/combos/[id]/assignments` | CRUD tal-assenjazzjonijiet tal-kombinazzjonijiet tar-routing                      |
| `/api/context/analytics`               | Alias għall-analitika tal-kompressjoni                                            |

Ir-rotot ta' ġestjoni jeħtieġu awtentikazzjoni ta' ġestjoni jew kontrolli tal-politika taċ-ċavetta tal-API.

## Għodod MCP

Il-kompressjoni tesponi ħames għodod MCP:

| Għodda                              | Ambitu              | Għan                                        |
| ----------------------------------- | ------------------- | ------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Settings, analitika, statistika tal-cache   |
| `omniroute_compression_configure`   | `write:compression` | Aġġorna s-settings globali                  |
| `omniroute_set_compression_engine`  | `write:compression` | Issettja l-modalità u pipeline fakultattiv  |
| `omniroute_list_compression_combos` | `read:compression`  | Elenka l-kombinazzjonijiet ta' kompressjoni |
| `omniroute_compression_combo_stats` | `read:compression`  | Aqra l-analitika tal-kombinazzjoni/engine   |

## Ambitu u esklużjonijiet

**L-embeddings qatt ma jiġu kkompressati.** `open-sse/handlers/embeddings.ts` qatt ma jsejjaħ
xi engine tal-kompressjoni — il-bodies tat-talba/tweġiba jgħaddu direttament lill-eżekutur
mingħajr ma jinbidlu. Bħalissa dan huwa strutturali (l-embeddings u l-kompletamenti taċ-chat
għandhom handlers separati), mhux kontroll waqt l-eżekuzzjoni, iżda jfisser li t-tħassib dwar
id-distorsjoni tal-vetturi f'#8034 ma għandu ebda wiċċ ta' esponiment fil-mogħdija
tal-embeddings.

**Filtru ta' esklużjoni għal kull mudell/endpoint (#8034).** Għall-kompletamenti taċ-chat,
operatur jista' jispeċifika ids ta' mudelli / miri `provider/model` li qatt ma għandhom jiġu
kkompressati — miżura ta' protezzjoni utli jekk il-kompressjoni xi darba tiġi integrata eqreb
lejn mogħdija biswit l-embeddings, u ġeneralment utli għal kwalunkwe mudell li għalih huwa
importanti li l-prompt jibqa' eżatt byte b'byte (evalwazzjonijiet deterministiċi, prefissi
sensittivi għall-cache, eċċ.).

- Qasam tas-settings: `exclusions?: string[]` fil-konfigurazzjoni globali tal-kompressjoni
  (`GET`/`PUT /api/settings/compression`), ippersistit permezz tan-namespace eżistenti
  `key_value` tal-kompressjoni (`src/lib/db/compression.ts`) — l-ebda tabella ġdida.
- Tab fid-dashboard: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Sintassi tal-pattern: `*` huwa l-uniku wildcard. Kull metakarattru regex ieħor f'pattern
  jiġi escaped qabel it-tqabbil, għalhekk `gpt-5.6` jaqbel biss mas-sekwenza litterali, u qatt
  ma' `gpt-5x6` (sikur kontra ReDoS, limitat, mingħajr kwantifikaturi nested). Il-patterns
  jitqabblu mingħajr distinzjoni bejn ittri kbar u żgħar kemm mal-id tal-mudell waħdu kif
  ukoll mal-kompost `provider/model` — `gpt-5-6`, `openai/gpt-5-6`, u `openai/*` kollha
  jaħdmu, u `*` waħdu jeskludi kull mudell.
- Tqabbil: `isCompressionExcluded()` / `normalizeCompressionExclusions()` f'
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` jiċċekkja l-mira eskluża
  eżatt wara li jirriżolvi s-settings tal-kompressjoni, **qabel ma jitħaddem kwalunkwe
  engine**, u jittratta tqabbil eżatt bħal meta l-kompressjoni tkun diżattivata globalment
  — jista' jiġi pprovat li l-body tat-talba huwa identiku byte b'byte. Il-qbiż jiġi rreġistrat
  permezz ta' `writeCompressionSkip(..., "excluded")` għall-viżibbiltà fl-analitika.
- Valur predefinit (lista vojta/assenti): identiku għall-imġiba ta' qabel #8034 — xejn ma
  jiġi eskluż.

## Limitazzjonijiet magħrufa

- **LLMLingua-2 (SLM) jeħtieġ dipendenzi fakultattivi fl-istess post.** Il-worker jaħdem biss f’build
  tal-produzzjoni meta `@atjsh/llmlingua-2` + il-peer dependencies tiegħu jitqiegħdu flimkien
  f’`dist/node_modules` (ara `scripts/build/colocateOptionals.mjs`, #4286). Mingħajrhom,
  l-engine jopera b’mod fail-open (jirritorna t-test oriġinali). Ir-resolution tal-worker ma
  għadhiex tiddependi fuq `import.meta.url` (dan jieqaf jaħdem fil-bundle standalone) — minflok
  tkun ankrata mas-cwd tar-runtime / `argv[1]`.
- **Il-pakketti lingwistiċi Caveman `de` / `fr` / `ja` huma parzjali.** Dawn jinkludu regoli
  `context` + `filler` + `structural`, iżda ma għandhomx pakketti `dedup` / `ultra`, għalhekk
  l-intensità `ultra` mhijiex aktar qawwija minn `full` għal dawk il-lingwi (jużaw biss ir-regoli
  tagħhom stess — ma hemm ebda fallback sieket għar-regoli Ingliżi `dedup`/`ultra`, li
  jħarbtu test f’lingwi oħra). `en` / `es` / `id` / `pt-BR` huma kompluti. Kontribuzzjonijiet
  ta’ `dedup.json` + `ultra.json` għall-pakketti parzjali huma milqugħa.
- **It-telemetrija f’munzelli telenka biss l-engines li kkompressaw.** Pass f’pipeline f’munzelli
  li l-engine tiegħu tħaddem iżda pproduċa ffrankar ta’ 0 % jirritorna `stats:null` u għalhekk
  ma jidhirx f’`engineBreakdown` — u ma jistax jintgħaraf minn pass li nqabeż. Biex issir
  distinzjoni bejn “tħaddem, 0 %” u “nqabeż” tkun meħtieġa bidla fil-mudell tal-breakdown,
  u din ġiet posposta.

## Validazzjoni

Il-gradi ffukati għal din iż-żona huma:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
