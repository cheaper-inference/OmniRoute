# Compression Engines (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Ang compression ng OmniRoute ay binuo sa paligid ng mga kontrata ng engine. Maaaring direktang magpatakbo ang isang mode ng isang engine
(`caveman` o `rtk`) o ng isang deterministikong stacked pipeline na nagpapatakbo ng maraming engine nang sunod-sunod.

## Mga mode

| Mode         | Daan ng makina                                                                                           | Nilayong input                              |
| ------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `off`        | wala                                                                                                     | Eksaktong maagap na pangangalaga            |
| `lite`       | Caveman lite helpers                                                                                     | Low-risk na laging naka-on na paglilinis    |
| `standard`   | taong maninira sa lungga                                                                                 | Mabilis na condensation ng natural na wika  |
| `aggressive` | Caveman + history/tool summarizers                                                                       | Mahabang chat session                       |
| `ultra`      | Caveman + pruning helpers                                                                                | Context-limit recovery                      |
| `rtk`        | RTK                                                                                                      | Terminal, shell, build, test, at git output |
| `omniglyph`  | OmniGlyph                                                                                                | Context-as-image sa native provider wire    |
| `stacked`    | Naka-configure na pipeline. Ang seeded Standard Savings profile ay gumagamit ng `session-dedup -> lite`. | Pinaghalong tool logs at prose, max savings |

### OmniGlyph compression profile

Ang `omniglyph` engine (package `omniglyph`, 1.4.0 +) ay tumatanggap ng pinangalanang semantic profile, na itinakda sa buong mundo sa pamamagitan ng `omniglyph.profile` sa mga setting ng compression o bawat hakbang sa pamamagitan ng stacked pipeline's step config:

| Profile       | Hangganan                                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Default. Ang patakaran na sinukat ng mga na-publish na resibo ay — images system, tool docs at siksik na kasaysayan        |
| `balanced`    | Pinapanatili ang live na native ng estado, pinoprotektahan ang huling 8 pagliko, ibinabagsak ang mas lumang closed history |
| `coding-safe` | Pinapanatiling native ang awtoridad, mga schema ng tool at live na tool, pinoprotektahan ang huling 12 pagliko             |
| `passthrough` | Mga ruta nang hindi nagbabago; nilaktawan ang makina                                                                       |

Ang profile ay a** kisame, hindi sahig** : `mergeCompressionProfileOptions` sa package ay tumangging hayaan ang isang tumatawag na mag-override na muling buksan ang isang lossy lane na isinara ang profile, kaya ang isang per-step `preserveSystemPrompt: false` ay hindi maaaring muling paganahin ang compression ng system sa ilalim ng `coding-safe`.

Sinusukat sa codebase na ito: itinaas `coding-safe` at `balanced` `minCompressChars` sa maximum nito at panatilihing native ang system, mga schema ng tool, at mga resulta ng tool, kaya ang session na hindi pa nakakaipon ng history ay tumitigil sa `below_min_chars` at ang makina ay walang pagbabago. Kaya naman ang default ay `aggressive` kaysa sa pinakaligtas na profile.

Niresolba ng package ang sarili nitong saklaw ng modelo at profile mula sa configuration ng kapaligiran nito. OmniRoute hindi kailanman nagde-delegate ng desisyon: inilalagay ng adapter ang gate ng modelo sa pinakamahigpit na saklaw ng package, kaya ang mga setting ng kapaligiran ng host ay maaari lamang paliitin ang allowlist, hindi kailanman palawakin ito sa mga sinusukat na resibo ng OmniRoute.

## Rehistro ng Engine

Ang rehistro ay nakatira sa `open-sse/services/compression/engines/registry.ts`. Inilalantad ng mga makina ang isang nakabahaging kontrata:

- `id`: stable engine id gaya ng `caveman` o `rtk`
- `apply(text, config)`: legacy execution path na ginagamit ng mga nakasalansan na pipeline
- `compress(input, config)`: pangunahing execution path na nagbabalik ng text + stats
- `getConfigSchema()`: ibinabalik ang JSON-Schema-like na hugis ng wastong config
- `validateConfig(config)`: nagbabalik `{ valid, errors[] }`

Gumagamit ang pagpaparehistro ng `registerCompressionEngine(engine)` (o `registerEngine` para sa mga advanced na kaso), na tumatawag `assertValidEngine()` at `validateConfig(defaultConfig)` bago tanggapin. Gamitin ang `unregisterCompressionEngine(id)` upang alisin ang isang makina sa runtime.

Inirerehistro ng `strategySelector.ts` ang mga built-in na makina bago tumakbo ang compression. Nagbibigay-daan ito sa preview, runtime compression, stacked mode, mga pagsubok, at mga engine sa hinaharap na gamitin ang parehong execution path.

### MCP paglalarawan compression (kaugnay)

Ang isang hiwalay na registry ay nag-compress ng MCP tool ng paglalarawan ng metadata sa registry-level — tingnan `open-sse/mcp-server/descriptionCompressor.ts` at [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Ginagamit nitong muli ang mga panuntunan ng Caveman ngunit gumagana sa tool metadata, hindi humihiling ng mga payload.

### Mga karagdagang built-in na makina

Higit pa sa Caveman, RTK, at LLMLingua-2, nagpapadala ang registry ng ilang espesyal na lossless / structural engine (ginagamit ng mga stacked pipeline, playground, at mga pagsubok):

| makina         | Id               | Ano ang ginagawa nito                                                                                                                                                                                                                                                      |
| -------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR            | `ccr`            | Content-Compress-Retrieve (H4): pinapalitan ang malalaking magkakadikit na text block ng mga content-addressed reference, kaya ang mga repeated/large block ay ipinapadala nang isang beses at isinangguni pagkatapos.                                                     |
| headroom       | `headroom`       | SmartCrusher (H3 + N5): lossless tabular compaction ng homogenous JSON-array payloads sa isang columnar `[N rows]` form.                                                                                                                                                   |
| ionizer        | `ionizer`        | Head/middle/tail row sampling para sa napakalaking homogenous na mga bloke, na iniimbak ang elided middle bilang isang CCR content-addressed reference.                                                                                                                    |
| session-dedup  | `session-dedup`  | Cross-turn deduplication na naka-address sa content (TokenMizer-inspired): tinatanggal ang text na nakita na sa mga naunang pagliko ng parehong session.                                                                                                                   |
| read-lifecycle | `read-lifecycle` | Mag-opt-in, naka-off ang default. Kino-collapse ang isang Read tool-resulta sa isang maikling stub sa sandaling ang isang mahigpit na mamaya Read/Write pindutin ang parehong landas. Lossy at semantic: nagre-rewrite ito ng mensahe sa mas naunang turn na naipadala na. |

**pagtuturo ng CCR retrieve-protocol (#8033):** kapag ang compression ay nag-iiwan ng marker sa isang kahilingan, sa isang mensahe o sa loob ng isang Claude `tool_result`, ang pipeline ay nagdaragdag ng isang solong, idempotent system note (nangunguna sa `[CCR protocol]` sentinel). Nakukuha ito ng Claude Messages body sa dulo ng top-level `system` na field; ang ibang mga katawan ay nakakakuha ng isang nangungunang `system` na mensahe. Ang unang marker sa isang pag-uusap samakatuwid ay nagbabago sa simula ng prompt at nagkakahalaga ng isang prompt-cache miss. Itinuturo ng tala sa tumatawag ang marker → tool contract: kung ano ang ibig sabihin ng `[CCR retrieve hash=<24hex> chars=N]` marker, na ang hash ay dapat kopyahin sa verbatim (lahat ng 24 na hex na character — maling nakopya na mga hash ay ang malamang na sanhi ng "block not found" miss), at ang `[dedup:ref sha=...]` marker ay nangangahulugang "tumingin sa kasaysayan", hindi "tawagan ang tool". Ang tala ay tinuturok** kapag napatunayan lamang ng ina-advertise na `tools[]` ng tumatawag na maaari talaga itong maabot `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — isang simpleng OpenAI-compatible na tumatawag na walang tool na iyon ay hindi kailanman nakakatanggap ng tagubilin na tumawag sa isang bagay na hindi nito maabot. Ang Idempotency ay ipinapatupad sa pamamagitan ng pag-scan sa history ng mensahe para sa sentinel bago mag-inject, kaya ang mga kahilingang multi-turn (na nagre-replay ng mga naunang mensahe) ay hindi nagsasalansan ng tala nang isang beses bawat pagliko.

### Kaugnayan

Naka-off ang setting `compressToolResults` step bilang default. Ang lossy opt-in na ito ay nakakakuha ng text-only OpenAI chat at Anthropic tool na mga resulta ng hindi bababa sa 1,000 character laban sa pinakabagong turn ng user gamit ang text. Pinapanatili nitong minarkahan ang mga resulta bilang mga error at output na mukhang buo ang source code. Ang mga blangkong linya, Markdown heading, inline na code, nabakuran na mga bloke ng code, at mga linyang may mga numero, path, URLs, mga prefix ng error, stack frame, o mga pares `key=value` ay pinananatili sa labas ng badyet ng character.

## taong maninira sa lungga

Ang mode ng Caveman ay nakatuon sa semantic condensation ng normal na prosa:

- pinapanatili ang nabakuran na mga bloke ng code, URLs, JSON, mga landas, at nakabalangkas na data; pinoprotektahan lamang ang unfenced multi-line code kapag ang karamihan sa mga linya nito ay mukhang code (`caveman.ts:241`)
- nag-aalis ng filler, magalang na pag-frame, paulit-ulit na konteksto, at verbose connective phrasing
- nagpapanatili ng mga salita ng pag-aalinlangan ("marahil", "sa palagay ko") at iniiwan ang mga salita pagkatapos ng isang negasyon, maliban sa mga artikulo at pagdadaglat
- sumusuporta sa language-aware na mga file rule pack sa `open-sse/services/compression/rules/`
- nananatiling available sa pamamagitan ng legacy `standard`, `aggressive`, at `ultra` mode

Ang ibabaw ng dashboard ay `Dashboard -> Context & Cache -> Caveman`.

Nag-uulat ang Caveman upstream ng `~75%` mas kaunting mga output token, `65%` average na matitipid sa output sa mga benchmark na may hanay ng `22-87%`, at isang `~46%` input-compression tool. Ginagamit ng OmniRoute ang numero sa gilid ng input ng Caveman kapag nagdodokumento ng mga nakasalansan na matitipid prompt/context ; Ang mode ng output ng Caveman ay nananatiling isang hiwalay na tampok na pag-uugali sa pagtugon.

## RTK

Nakatuon ang RTK mode sa command at tool na output:

- nakakakita ng mga klase ng output gaya ng `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go tests, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stack traces, at generic logs
- inilalapat ang built-in na mga filter JSON mula sa `open-sse/services/compression/engines/rtk/filters/` (patakbuhin `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` para sa bilang)
- sumusuporta sa RTK-style declarative pipeline: ANSI stripping, replace, match-output short-circuit, strip/keep lines, per-line truncation, head/tail/max-line truncation, at on-empty fallback
- Sinusuportahan ang trust-gated na mga filter ng proyekto sa `.rtk/filters.json` at mga pandaigdigang filter sa `DATA_DIR/rtk/filters.json`
- tinatanggal ang mga pagkakasunud-sunod ANSI, umuusad na ingay, paulit-ulit na linya, at hindi nakakatulong na boilerplate
- pinapanatili ang mga naaaksyunan na pagkabigo, mga babala, mga buod, mga binagong file, at konteksto ng buntot
- pinapanatili ang mga linya ng kinalabasan ng run (`VET_OK`, `exit code 0`, `SUCCESS`, sarili nitong mga `[rtk:...]` marker) sa pamamagitan ng mga yugto ng linya: ang mga diagnostic ng istilong `error`/`fail` lang ang naprotektahan noon, kaya ang isang listahang kasama na tumugma sa isang linya `warning:` ay nagtanggal ng tanging ebidensya na pumasa ang pagtakbo
- nagpapatakbo ng mga yugto ng pagtanggal ng linya ng filter (`includePatterns` / `dropPatterns` / `collapsePatterns`) kapag nakumpirma lang ang command (detector confidence `>= 0.5`, o tumugma ang sariling command pattern ng filter), dahil bumabalik din ang pagpili ng filter sa mga regexe ng content at ang isang hit ng content ay confidence `0.25`: babalik `cat README.md` bilang dalawang linya `* bullet` na tumugma sa `git-branch` filter
- tinatanggal ang resulta ng tool na nagsasama-sama ng ilang file sa bawat file (`--- path ---`, `=== path ===`, `<file path=...>`), kaya ang mga file sa gitna ay pinapanatili ang kanilang header at content sa halip na mawala sa likod ng isang whole-blob head/tail cut
- maaaring opsyonal na mapanatili ang na-redact na raw na output para sa recovery/debugging sa pamamagitan ng mga na-authenticate na ruta ng pamamahala

Ang ibabaw ng dashboard ay `Dashboard -> Context & Cache -> RTK`.

Mga detalye ng pagpapatakbo para sa mga custom na filter, tiwala, pag-verify, at pagbawi ng raw-output nang live sa [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream ay nag-uulat ng `60-90%` savings para sa command-output compression. README halimbawa nito ay nagpapakita ng 30 minutong Claude Code session na mula `~118,000` token hanggang `~23,900`, o `79.7%` na na-save.

## LLMLingua-2 (Semantic Pruning)

gumaganap LLMLingua-2 mode** semantic token pruning** sa prosa gamit ang isang maliit ONNX token classifier, na umaakma sa mga engine na nakabatay sa panuntunan na Caveman at RTK :

- nag-compress ng prosa sa mga mensaheng hindi sistema lamang; Ang mga nabakuran na bloke ng code at iba pang napanatili na mga konstruksyon ay hindi kailanman binabago
- pinapatakbo ang `@atjsh/llmlingua-2` backend (ONNX sa pamamagitan ng `@huggingface/transformers`) sa isang thread ng manggagawa, kaya hindi kailanman hinaharangan ng inference ng modelo ang loop ng kaganapan ng kahilingan
- ay** nasasalansan** (`stackPriority` 35): sa isang stacked pipeline ito ay tumatakbo pagkatapos ng structural engines (CCR, session-dedup, headroom, Caveman) ngunit bago ang `ultra`, dahil ang semantic pruning ay pinakaepektibo sa naka-structurally-compressed na text — hal `rtk -> caveman -> llmlingua`
- **mabibigo-bubukas sa anumang error** (nawawalang opsyonal na deps, worker spawn, model load, inference, o timeout) → ang orihinal na text ay ibinalik nang hindi nabago, hindi kailanman isang error

Lokasyon ng makina: `open-sse/services/compression/engines/llmlingua/`. Ang ibabaw ng dashboard ay `Dashboard -> Context & Cache -> LLMLingua`.

### Mga modelo

Ang default na modelo ay**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, mabilis). Isang mas mataas na katumpakan** BERT-base** modelo (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) ay available sa pamamagitan ng engine config `model` field. Tamad na dina-download ng `@huggingface/transformers` ang napiling modelo mula sa HuggingFace Hub papunta sa `${DATA_DIR}/models/llmlingua` sa unang tawag (`modelStore.ts`); itinuturo ito ng isang `modelPath` config override sa isang lokal na kopya sa halip (offline / air-gapped na mga pag-install).

### Mga opsyonal na dependency at on-demand na pag-install

Ang LLMLingua runtime stack ay** opsyonal** . Tatlong pakete ay idineklara bilang `optionalDependencies` sa `package.json` at pinananatili** panlabas** sa pamamagitan ng pagbuo ng produksyon ( hindi ibinu-bundle ng `scripts/build/prepublish.ts` ang mga ito):

| Package                     | Bersyon   | Mga Tala                                                |
| --------------------------- | --------- | ------------------------------------------------------- |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Entry package; ipinapahayag ang iba bilang mga kapantay |
| `@huggingface/transformers` | `^4.3.2`  | Naglo-load at nagpapatakbo ng ONNX model                |
| `js-tiktoken`               | `^1.0.20` | Tokenizer                                               |

`@huggingface/transformers` ay ibinabahagi sa lokal na landas ng mga pag-embed at natunton din sa standalone na bundle. sinasabayan ito ng `@atjsh/llmlingua-2@3.0.0` gamit ang `^4.2.0`, kaya hindi na nito sinusuportahan Transformers.js v3. Mula noong 2.0.4, hindi na nangangailangan ang `@atjsh/llmlingua-2` `@tensorflow/tfjs`, na nag-alis ng pinakamalaking nag-iisang contributor (TensorFlow.js) mula sa SLM stack. Awtomatikong ini-install ng karaniwang `npm install` (dev) ang opsyonal na stack maliban kung aalisin ang mga opsyonal na dependency.

**Saan sila nanggaling:** kasama sa nai-publish na Docker na larawan ang mga paketeng ito. Hindi dinadala ng npm package ang mga ito sa loob: ini-install ng npm ang mga ito sa tabi ng OmniRoute, maliban kung ang mga opsyonal na dependency ay tinanggal. Ang isang standalone build ay kinokopya ang mga ito mula sa root `node_modules` kapag sila ay naka-install doon.

Kapag wala sila, nabigo ang gate ng dependency ng manggagawa (isang `@atjsh/llmlingua-2` solve probe sa `worker.ts`) at ang makina** mabibigo-nagbubukas ng tahimik** Ang pagpili ng — LLMLingua ay nagiging isang no-op (ang teksto ay ibinalik nang hindi nabago, walang error na naka-log). Upang i-activate ito sa isang pruned environment, i-install ang opsyonal na stack:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

Ang `@tensorflow/tfjs` removal (2.0.4 +) ay nag-aalis ng dating nangingibabaw ~ 800 MB contributor — ang natitirang footprint ay ang transformers.js + onnxruntime-node runtime, kasama ang TinyBERT model (~ 57 MB) na na-download sa unang paggamit (hindi sa pamamagitan ng npm).

Bawat kapaligiran:

- **Dev / `npm install`** Awtomatikong naka-install — maliban kung naipasa mo `--omit=optional` (o `--no-optional`). Walang kinakailangang aksyon.
- **Global npm install / standalone** — patakbuhin ang install command sa itaas sa loob ng naka-install na direktoryo ng package, o muling i-install nang hindi inaalis ang mga opsyonal na deps.
- **Docker** — ang nai-publish na imahe ay kasama ang mga pakete, kaya walang mai-install. Dina-download pa rin ang modelo mula sa HuggingFace Hub sa unang paggamit, maliban kung `modelPath` ay tumuturo sa isang lokal na kopya.
- **VPS (PM2)** — i-install sa `node_modules` ng app, pagkatapos ay i-restart ang proseso upang muling suriin ng manggagawa ang gate.
- **Next.js standalone (`npm run build` → `.build/next/standalone/server.js`)** . Sinusuri ng command ang mga native na dependencies, bubuo ng Next.js, pagkatapos ay nagpapatakbo ng `scripts/build/colocate-standalone.mjs` pagkatapos magtagumpay ang build. Bini-bundle ng colocation script ang manggagawa ng esbuild at kinokopya ang mga opsyonal na dependencies nito sa standalone tree dahil inaalis sila ng Next.js trace. Idempotent ang colocation, at nabigo ang makina kapag wala ang mga dependency nito.

**I-verify na ito ay aktibo:** kapag pinili LLMLingua, talagang lumiliit ang tunay na prose (hihinto ang makina sa pagbukas ng pagkabigo), at ang unang kahilingan ay nagti-trigger ng pag-download ng modelo sa `${DATA_DIR}/models/llmlingua`. Ang gate ay sadyang probe lamang `@atjsh/llmlingua-2` — ang iba pang mga kapantay ay ESM-only at `require.resolve` throws sa kanila kahit na naroroon — kaya ang manggagawa pa rin mabibigo-bubuksan kung ang anumang mga kapantay ay tunay na nawawala sa `import()` oras.

## Mga nakasalansan na Pipeline

Ang stacked mode ay nagpapatakbo ng mga karapat-dapat na hakbang sa pipeline order. Ang seeded** Karaniwang Pagtitipid** gumagamit ng `session-dedup -> lite` ang profile. Ang mga nawawalang hakbang ay nangangailangan ng [pag-override ng kahilingan o ang dashboard opt-in](COMPRESSION_GUIDE.md#per-request-override). Para sa maingay na mga log na may halong verbose prose, ang isang halimbawang stack ay:

```txt
rtk -> caveman
```

Gamitin ito para sa mga session ng coding-agent kung saan pinagsasama ng prompt ang output ng command sa human o assistant prose. Binabawasan muna RTK ang maingay na mga log ng tool, pagkatapos ay i-compress ng Caveman ang natitirang natural na wika.

Ang mga hakbang sa pipeline ay na-configure gamit ang `stackedPipeline` sa mga setting ng compression o sa pamamagitan ng mga combo ng compression.

Kapag binawasan ng parehong engine ang parehong karapat-dapat na kargamento, savings compound:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Filter ng Accessibility Tree ng MCP

Ang smart filter ng accessibility tree ng MCP ay isang post-execution compression layer na tumatakbo sa mga **resulta ng tool** ng MCP, hindi sa mga prompt o context. Tina-target nito ang mahahabang payload ng accessibility tree at browser snapshot na ibinabalik ng mga tool tulad ng Playwright, computer-use, at mga MCP server para sa browser automation.

### Ang ginagawa nito

1. **Pag-aalis ng ingay** — inaalis ang mga walang-lamang generic/text entry (`- generic:`, `- text: ""`)
2. **Pag-collapse ng magkakasunod na item** — kapag ang ≥ `collapseThreshold` (default na 30) magkakasunod na linya ay mga pag-uulit ng estruktura, kino-collapse ang mga ito sa unang `collapseKeepHead` (default na 10) linya + buod ng bilang + huling `collapseKeepTail` (default na 5) linya
3. **Pagpapanatili ng ref** — hindi kailanman binabago ang mga anchor na `[ref=eXX]` na kailangan ng Playwright/computer-use
4. **Mahigpit na truncation** — kung lumalampas pa rin sa `maxTextChars` (default na 50,000) ang text pagkatapos ng pag-collapse, tina-truncate ito nang may pahiwatig sa navigation upang makapagpatuloy sa paggawa ang agent

### Lokasyon ng engine

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← entry point ng smartFilterText()
  collapseRepeated.ts ← algorithm ng pag-collapse ng magkakasunod na item
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Configuration

Kinokontrol ng `compression.mcpAccessibility` sa mga global setting (migration 056). Default na config:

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

Inilalapat lamang ang filter sa mga payload ng resulta ng tool na ang `type` ay `"text"` at ang haba ay lumalampas sa `minLengthToProcess`. Hindi nito naaapektuhan ang prompt compression o mga request payload.

### Inaasahang matitipid

60–80% sa mga resulta ng browser snapshot tool, depende sa pagiging kumplikado ng page. Ang collapse algorithm ay O(n) batay sa bilang ng linya at nagdaragdag lamang ng napakaliit na latency.

### Ang filter na ito kumpara sa mga compression engine sa itaas

| Aspeto         | Caveman / RTK / Stacked      | Filter ng accessibility ng MCP         |
| -------------- | ---------------------------- | -------------------------------------- |
| Target         | Mga request prompt / context | Mga resulta ng MCP tool                |
| Trigger        | Setting ng compression mode  | `compression.mcpAccessibility.enabled` |
| Saklaw         | Lahat ng SSE message         | Mga resulta lamang ng tool             |
| Mga ref anchor | N/A                          | Palaging pinapanatili                  |

---

## Mga Combo ng Kompresyon

Ang mga combo ng kompresyon ay mga pinangalanang profile ng kompresyon na maaaring italaga sa mga combo ng pagruruta:

- `compression_combos`: nag-iimbak ng mode, pipeline, configuration ng RTK, configuration ng wika, at pananda ng default
- `compression_combo_assignments`: nagmamapa ng combo ng kompresyon sa isang combo ng pagruruta
- nilulutas muna ng integrasyon sa runtime ang nakatalagang combo ng kompresyon bago ang mga pangkalahatang override ng combo
- kasama sa analytics ang `compression_combo_id` at `engine`

Lokasyon sa Dashboard: `Dashboard -> Context & Cache -> Compression Combos`.

## Mga kinakailangan / gabay ng operator (CCR at session-dedup)

CCR (`ccr`) at `session-dedup` palitan o tanggalin ang text at mag-iwan ng a** pananda** sa likod. Ang seksyong ito ay ang sanggunian ng operator para sa pag-wire ng isang kliyente, pagbabasa ng dalawang marker, at pagkuha o pag-diagnose ng elided na nilalaman. Ang mga mekanika ng bawat makina ay sakop sa itaas; ito ang layer na "paano ko ito papatakbuhin".

### Mga transportasyon at endpoint

Ang MCP server na naglalantad sa mga tool CCR ay maaaring maabot sa tatlong paraan. Ang default na base URL ay `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transportasyon                                | URL / utos                              | Mga Tala                                                                                                                                                     |
| --------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Streamable na HTTP (kliyente, inirerekomenda) | `http://localhost:20128/api/mcp/stream` | Ang endpoint na kasalukuyang kinakausap ng mga kliyente MCP.                                                                                                 |
| Legacy SSE singleton                          | `http://localhost:20128/api/mcp/sse`    | Mas lumang singleton na transportasyon. Ito** nagsasara** streamable session; gumamit ng mga `streamable-http` client laban sa `/api/mcp/stream`, hindi ito. |
| stdio                                         | `omniroute --mcp`                       | Para sa IDE MCP config na nagpapalabas ng proseso. Walang `--dev` flag; `omniroute --mcp` ay ang stdio entry point.                                          |

### Mga tier ng storage (kung ano ang makakaligtas sa pag-restart)

CCR ay a** dalawang baitang** tindahan, hindi sa memorya-lamang:

- **Mainit na in-memory tier** — per-block cap 2 MiB, per-principal 16 MiB, global 64 MiB. Default ang mga entry sa isang 24 h TTL (maximum na 7 araw). Ang buong MCP retrieval mula sa memorya ay nililimitahan sa 256 KiB; anumang mas malaki ay maaabot pa rin sa pamamagitan ng ranged / grep mode.
- **Matibay na tier SQLite** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, naka-on bilang default) ibina-back — ang in-memory na tier upang ang isang bloke ay makaligtas LRU eviction, isang restart, o isang retrieve landing sa ibang pagkakataon. Pinapanatili ng row ang TTL ng bloke, kaya ang isang bloke na lampas sa TTL nito ay nawala mula sa magkabilang tier.

Pinapanatili ng tatlong guwardiya ang matibay na tier bounded — a block ay nananatiling memory-only kapag:

1. tapos na ang block** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. ang runtime ay isang cloud runtime (walang lokal na disk);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Kaya't ang "naglaho ang block" ay hindi isang blanket restart story: ang isang sub-512 KB block sa isang lokal, non-cloud na runtime ay nakaligtas sa pag-restart sa pamamagitan ng matibay na tier hanggang sa maubos ang TTL nito, basta't nagtagumpay ang matibay na pagsulat nito. Ang pagsulat na iyon ay pinakamahusay na pagsisikap at tumatakbo sa landas ng kahilingan: ito ay ibinabagsak habang ang 1,000 matibay na pagsusulat ay nakabinbin na, ang isang SQLite write error ay naka-log (`[ccr] durable persist failed`) at hindi na muling sinubukan, at isang pag-crash bago ang ipinagpaliban na pagsusulat ay mawawala rin nito. Ang nasabing block ay nananatiling memory-only at mawawala pagkatapos ng pag-restart. Tingnan [ang sanggunian sa kapaligiran](../reference/ENVIRONMENT.md) para sa variable.

### Ang dalawang marker

| Marker                                | Ibig sabihin                                                                                                                                                  | Ano ang dapat gawin ng modelo                                                                                                                                                                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Isang malaking bloke ang nakaimbak na naka-address sa nilalaman.                                                                                              | Tawagan `omniroute_ccr_retrieve` gamit ang** 24-hex hash na kinopya ng verbatim** upang maibalik ang orihinal na teksto.                                                                                                                            |
| `[dedup:ref sha=…]`                   | `session-dedup` elided text na naipadala na sa naunang turn ng parehong session. Ito ay isang** sinadyang pagbabalik tanaw** , hindi pagkawala o pagkakamali. | Gawin** hindi** tumawag sa anumang tool at gawin** hindi** subukang "muling buuin" ito. Ang unang paglitaw ng teksto ay ang kanonikal na kopya; ang kasalukuyang pagliko ay hindi kailanman muling isinulat, ito ay nababawas sa ibang pagkakataon. |

Ang `[dedup:ref]` look-back ay isang sadyang desisyon sa protocol — walang pre-send na muling pagtatayo. Tratuhin ito bilang "nasa wire na ang eksaktong text na ito sa unang bahagi ng session na ito."

### Mga kinakailangan ng kliyente

- **Susi (stdio):** ang isang stdio caller ay walang dalang pagkakakilanlan sa bawat kahilingan, kaya ito ay nagpapatotoo gamit ang `OMNIROUTE_API_KEY` (nakatakda sa MCP server ng `env`). Kung wala ito ang tumatawag ay hindi nagpapakilala at ang mga tool na nangangailangan ng isang punong-guro ay maaaring bumaba.
- **`tools[]` ay ang iniksyon precondition.** Ang CCR retrieve-protocol instruction (#8033) ay ini-inject** lamang** kapag napatunayan ng ina-advertise `tools[]` ng kahilingan na talagang maabot ng kliyente ang `omniroute_ccr_retrieve`. Ang tugma ay isang trailing-segment na tugma na nililimitahan ng isang separator (`__`, `.`, `/`, `:`) — hindi kailanman isang bare substring — kaya ang namespaced na pangalan gaya ng `mcp__gateway__omniroute_ccr_retrieve` ay binibilang pa rin. Ang isang absent o hindi tumutugmang `tools[]` ay nangangahulugan na ang pagtuturo ay _hindi_ iniksyon, ayon sa disenyo.
- **`codemode:false` (mga kliyente OpenCode ).** Nagde-default OpenCode sa Code Mode, na nag-a-advertise lamang ng mga native na tool nito sa modelo at** hindi** ilagay ang MCP tools sa native `tools[]` list. Itakda ang `codemode: false` sa MCP server entry para mai-advertise ang `omniroute_ccr_*` tools. Ito ay isang** kliyente** setting, hindi isang OmniRoute. pinangalanan OpenCode ang isang tool `<server>_<tool>`, kaya inilalantad ng server na tinatawag na `omniroute` `omniroute_omniroute_ccr_retrieve`; `_` ay isa sa mga katugmang separator, kaya ang pagtuturo CCR ay ini-inject sa ilalim ng pangalang iyon kapag ang isang kahilingan ay may CCR marker.
- **Mga principal.** Ang storage at retrieval ay nakahiwalay sa bawat authenticated na principal (bawat API key). Nakikita lamang ng isang susi ang sarili nitong mga bloke.

### Saklaw ng bawat tool

Palaging naka-on ang pagpapatupad ng saklaw para sa mga tumatawag HTTP/SSE na may makitid na saklaw. Ang `omniroute_` CCR tool ay nangangailangan ng:

| Tool                     | Saklaw              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Ang isang nawawalang saklaw ay nagbabalik ng isang** resulta ng error MCP tool** (`isError: true`, hindi isang HTTP 403 — ang `403 LOCAL_ONLY` ay ang hiwalay na loopback route-guard auth): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Ang isang minimal na remote key ay maaaring humawak ng `mcp:connect` (nagpapahintulutan ang `/api/mcp/` local-only carve-out) kasama ang partikular na saklaw read/write na kailangan nito.

### Matrix ng kliyente

| Kliyente          | Transportasyon                                   | Config na gagamitin                                                                                                                                                                                                                                             | nag-advertise `tools[]` ? (→ CCR na pagtuturo ay na-injected)                                                                                                                                           |
| ----------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code       | streamable-http                                  | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                               | Oo — MCP-capable; tinurok.                                                                                                                                                                              |
| Cursor / Cline    | `stdio`** o** `streamable-http`                  | stdio: `omniroute --mcp` na may `OMNIROUTE_API_KEY` sa `env`; o isang remote MCP entry na tumuturo sa `http://localhost:20128/api/mcp/stream` (tingnan [ang Gabay sa Pag-setup → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Oo — i-advertise ang `omniroute_ccr_*` tools.                                                                                                                                                           |
| OpenCode          | streamable-http                                  | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, kasama ang `codemode: false`                                                                                                                                                          | Mga tool na ina-advertise lamang gamit ang `codemode: false`; pagkatapos ay iniksyon, pinangalanan ang `omniroute_omniroute_ccr_retrieve` (tingnan [ang Client prerequisites](#client-prerequisites) ). |
| OpenAI-compatible | OpenAI-compatible HTTP (mga pagkumpleto ng chat) | karaniwang kliyente ng pagkumpleto ng chat laban sa endpoint na katugma sa OpenAI                                                                                                                                                                               | **Hindi kailanman** — isang simpleng OpenAI-compatible na tumatawag ay hindi kailanman sinabihan na tawagan ang tool, at ang pagtuturo ay hindi ini-inject.                                             |

### Mga limitasyon sa pagkuha at pagination

Ang mga resulta ng teksto MCP tool ay pinuputol sa paligid ng `mcpAccessibility.maxTextChars` (default `50000`). Ang `full` na pagkuha ng isang block ay nililimitahan sa 256 KiB —** walang unbounded full retrieve** . Kapag malaki ang `chars=N` ng isang bloke, pahina ito sa halip na hilahin ang buong bagay:

- Panuntunan ng hinlalaki:**`chars > 40000` → gumamit ng `mode`** , hindi kailanman isang hubad na puno.
- `mode:"grep"` — regex `pattern` na tumugma sa bawat linya, hanggang sa 1,000 tugmang linya (`unique: true` drops repeats), pinakamurang para sa "hanapin ang isang linya na kailangan ko."
- `mode:"lines"` — isang 1-index na hanay ng linya; nangangailangan ng parehong `start` at `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` na mga linya.
- `mode:"stats"` — line, character, at byte na mga bilang nang walang body.

Gamitin `mode:"lines"` na may `start`/`end` upang maglakad ng mahabang bloke sa mga pahina sa halip na hilingin ang kabuuan nang sabay-sabay.

### Pangalan ng tool

Ang retrieve tool ay kasalukuyang pinangalanang `omniroute_ccr_retrieve` (ang `omniroute_` prefix ay isang may petsang workaround para sa cross-server name collisions). Ang isang mas malinis na bounded-suffix na pangalan ng tool at isang pag-aayos para sa MCP JSON na mga resulta na pinutol sa kalagitnaan ng string ay sinusubaybayan bilang upstream follow-up; ang pahinang ito ay nagdodokumento ng kasalukuyang, ipinadalang gawi lamang.

### Siklo ng buhay ng session

Idle out ang mga streamable-HTTP session at inaani sila ng server; ang idle window ay itinakda ng `OMNIROUTE_MCP_SESSION_IDLE_MS` (default na 5 minuto; tinutukoy ng pangalan, hindi isang hardcoded na halaga, kaya hindi naaanod ang page na ito kapag nagbago ito). Ang sintomas ng isang idle-reaped session ay isang HTTP 404 na may `Unknown Mcp-Session-Id` — ang remedyo ay upang muling kumonekta o i-restart ang session,** hindi** upang i-rotate ang isang key, baguhin ang isang saklaw, o palitan ang pangalan ng isang tool.

## Saklaw ng API

| Ruta                                   | Layunin                                                                                  |
| -------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/api/settings/compression`            | Mga pandaigdigang setting ng kompresyon (kasama ang configuration ng `mcpAccessibility`) |
| `/api/compression/preview`             | I-preview ang anumang mode ng kompresyon                                                 |
| `/api/compression/language-packs`      | Ilista ang mga available na language pack ng Caveman                                     |
| `/api/context/caveman/config`          | Alias ng mga setting ng Caveman                                                          |
| `/api/context/rtk/config`              | Mga default at setting ng RTK                                                            |
| `/api/context/rtk/filters`             | Catalog ng filter ng RTK                                                                 |
| `/api/context/rtk/test`                | Endpoint para sa preview/pagsubok ng RTK                                                 |
| `/api/context/rtk/raw-output/[id]`     | Awtorisadong pagbawi ng na-redact na raw output                                          |
| `/api/context/combos`                  | CRUD ng combo ng kompresyon                                                              |
| `/api/context/combos/[id]/assignments` | CRUD ng pagtatalaga ng combo ng pagruruta                                                |
| `/api/context/analytics`               | Alias ng analytics ng kompresyon                                                         |

Nangangailangan ang mga ruta ng pamamahala ng authentication sa pamamahala o mga pagsusuri sa patakaran ng API key.

## Mga Tool ng MCP

Naglalantad ang kompresyon ng limang tool ng MCP:

| Tool                                | Saklaw              | Layunin                                         |
| ----------------------------------- | ------------------- | ----------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Mga setting, analytics, at estadistika ng cache |
| `omniroute_compression_configure`   | `write:compression` | I-update ang mga pandaigdigang setting          |
| `omniroute_set_compression_engine`  | `write:compression` | Itakda ang mode at opsyonal na pipeline         |
| `omniroute_list_compression_combos` | `read:compression`  | Ilista ang mga combo ng kompresyon              |
| `omniroute_compression_combo_stats` | `read:compression`  | Basahin ang analytics ng combo/engine           |

## Saklaw at mga pagbubukod

**Hindi kailanman kino-compress ang mga embedding.** Hindi kailanman tumatawag ang `open-sse/handlers/embeddings.ts` sa anumang
engine ng kompresyon — dumidiretso sa executor ang mga body ng request/response nang hindi binabago.
Sa kasalukuyan, istruktural ito (magkahiwalay na handler ang mga embedding at chat completion), hindi isang
pagsusuri sa runtime, ngunit nangangahulugan itong walang puntong maaaring maapektuhan ang alalahanin tungkol
sa pagbaluktot ng vector sa #8034 sa path ng mga embedding.

**Filter ng pagbubukod ayon sa model/endpoint (#8034).** Para sa mga chat completion, maaaring tukuyin ng operator ang
mga model ID / target na `provider/model` na hindi kailanman dapat i-compress — isang proteksiyong kapaki-pakinabang kung
ikokonekta ang kompresyon nang mas malapit sa isang path na katabi ng mga embedding sa hinaharap, at kapaki-pakinabang din
sa pangkalahatan para sa anumang model na nangangailangan ng eksaktong byte-for-byte na prompt (mga deterministikong eval,
mga prefix na sensitibo sa cache, atbp.).

- Field ng setting: `exclusions?: string[]` sa pandaigdigang configuration ng kompresyon
  (`GET`/`PUT /api/settings/compression`), na ipinapanatili sa pamamagitan ng umiiral na namespace ng kompresyon na `key_value`
  (`src/lib/db/compression.ts`) — walang bagong table.
- Tab sa Dashboard: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Syntax ng pattern: `*` lamang ang wildcard. Ang bawat iba pang regex metacharacter sa isang pattern ay
  ine-escape bago ang pagtutugma, kaya ang `gpt-5.6` ay tumutugma lamang sa literal na string at hindi kailanman sa `gpt-5x6`
  (ligtas laban sa ReDoS, may hangganan, at walang magkakapatong na quantifier). Hindi sensitibo sa laki o liit ng titik ang pagtutugma ng mga pattern
  laban sa parehong payak na model ID at composite na `provider/model` — gumagana lahat ang `gpt-5-6`, `openai/gpt-5-6`,
  at `openai/*`, at ibinubukod ng `*` lamang ang bawat model.
- Pagtutugma: `isCompressionExcluded()` / `normalizeCompressionExclusions()` sa
  `open-sse/services/compression/exclusions.ts`. Sinusuri ng `chatCore.ts` ang ibinukod na target
  kaagad pagkatapos lutasin ang mga setting ng kompresyon, **bago tumakbo ang anumang engine**, at itinuturing ang isang pagtutugma
  na eksaktong katulad ng pandaigdigang pag-disable sa kompresyon — mapatutunayang
  magkapareho sa bawat byte ang body ng request. Itinatala ang paglaktaw sa pamamagitan ng `writeCompressionSkip(..., "excluded")` para sa
  visibility sa analytics.
- Default (walang laman/walang listahan): katulad ng gawi bago ang #8034 — walang ibinubukod.

## Mga kilalang limitasyon

- **Nangangailangan ang LLMLingua-2 (SLM) ng magkakasamang nakalagay na mga opsyonal na dependency.** Tumatakbo lamang ang worker sa isang
  production build kapag ang `@atjsh/llmlingua-2` + mga peer nito ay magkakasamang inilagay sa
  `dist/node_modules` (tingnan ang `scripts/build/colocateOptionals.mjs`, #4286). Kung wala ang mga ito,
  nagfa-fail-open ang engine (ibinabalik ang orihinal na teksto). Hindi na nakadepende ang pag-resolve ng worker sa
  `import.meta.url` (hindi ito gumagana sa standalone bundle) — nakabatay ito sa runtime
  cwd / `argv[1]`.
- **Bahagya lamang ang mga language pack na `de` / `fr` / `ja` ng Caveman.** Naglalaman ang mga ito ng mga panuntunang `context` +
  `filler` + `structural` ngunit walang mga pack na `dedup` / `ultra`, kaya ang intensity na `ultra` ay
  hindi mas malakas kaysa sa `full` para sa mga wikang iyon (sarili lamang nilang mga panuntunan ang ginagamit nila — walang
  tahimik na fallback sa mga panuntunang `dedup`/`ultra` ng English, na maaaring sumira sa tekstong nasa ibang wika).
  Kumpleto ang `en` / `es` / `id` / `pt-BR`. Malugod na tinatanggap ang mga kontribusyon ng `dedup.json` + `ultra.json`
  para sa mga bahagyang kumpletong pack.
- **Inililista lamang ng stacked telemetry ang mga engine na nakapag-compress.** Ang isang hakbang sa stacked pipeline na
  tumakbo ang engine ngunit nakagawa ng 0 % na pagtitipid ay nagbabalik ng `stats:null` at samakatuwid ay hindi lumalabas sa
  `engineBreakdown` — hindi ito maipagkaiba sa isang hakbang na nilaktawan. Ang pagkilala sa pagitan ng
  "tumakbo, 0 %" at "nilaktawan" ay mangangailangan ng pagbabago sa breakdown model at ipinagpaliban muna.

## Pagpapatunay

Ang mga nakatutok na gate para sa lugar na ito ay:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
