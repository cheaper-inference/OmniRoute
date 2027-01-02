# 🗜️ Prompt Compression Guide — OmniRoute (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Ang mga matitipid ay nakadepende sa makina at sa karapat-dapat na nilalaman sa bawat kahilingan. Tingnan ang [pangkalahatang-ideya README compression](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Paganahin at i-verify ang compression

1. Bukas** Dashboard → Konteksto → Mga Setting** . Maagap na compression at ang engine switch off ship off. I-on ang prompt compression, pagkatapos ay piliin ang mga engine na gusto mo. Halimbawa, piliin** Output ng Tool ng Mga Tugon** para sa mga suportadong resulta ng tool sa Responses API, o**RTK** para sa maingay na output ng command.
2. Suriin** Epektibong pipeline** para sa kung ano ang gagamitin ng isang ordinaryong kahilingan. Bilang default, ginagamit ng mga ordinaryong kahilingan ang ligtas na plano hanggang sa mag-opt in ang operator. I-on** Payagan ang lossy compression nang walang header ng kliyente** kapag gusto mong tumakbo ang mga naka-configure na lossy na hakbang nang hindi binabago ang bawat kliyente. Maaari mong itakda ang patakarang ito bago mo i-on ang compression. Kapag pinapayagan ang mga lossy na hakbang, maaaring putulin ng Lite ang mga naunang resulta ng tool sa 2,000 character bilang default. Upang i-disable ang pagputol ng Lite, buksan ang pahina ng Lite at i-off** Proactive na putulin ang mahabang resulta ng tool** .
3. Magpadala ng kahilingan na may angkop na nilalaman at suriin** Dashboard → Analytics → Compression** . Ang isang maikling prompt o isang resulta ng tool na pinoprotektahan ng makina ay maaaring walang mai-save kahit na tumatakbo ang makina.** Epektibong pipeline** nagsasabi sa iyo kung aling mga makina ang napili; sinasabi sa iyo ng analytics kung ano ang kanilang na-save. Para sa isang kahilingang HTTP, tinutukoy ng header ng tugon `X-OmniRoute-Compression`, kapag naroroon, ang napiling mode at pinagmulan.

**Pag-upgrade mula sa 3.8.56:** Ang pagpapalabas na iyon ay nangangailangan ng [pag-override ng kliyente](#per-request-override) para sa mga nawawalang hakbang kahit na naka-on ang kanilang mga switch. Sa 3.8.57 ang dashboard opt-in ay naka-off bilang default, kaya ang mga kasalukuyang pag-install na may compression at lossy engine na napili na ay patuloy na gumagamit ng ligtas na plano para sa mga ordinaryong kahilingan pagkatapos mag-upgrade hanggang sa lumiko ang isang operator** Payagan ang lossy compression nang walang header ng kliyente** sa. Ang mga site na nag-iiwan ng compression ay hindi naaapektuhan.

## Pangkalahatang-ideya

inilalapat OmniRoute ang napiling prompt compression pipeline** dati** pagpapadala ng mga kahilingan upstream.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Mga Mode ng Compression

### Naka-off

Walang inilapat na compression. Ang lahat ng mga mensahe ay dumadaan nang hindi nagbabago.

### Lite Mode (~ 15% na matitipid, < 1ms latency)

Ginagawa ng Lite ang paglilinis ng pag-format at maaaring putulin ang mga naunang resulta ng tool kapag naka-enable ang `compressToolResults`. Ang ligtas na plano ay nagpapatakbo ng Lite gamit ang `compressToolResults: false` at pinapanatili ang natatanging tool na output ng verbatim.

| Pamamaraan               | Paglalarawan                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Pagsamahin ang magkasunod na blangkong linya at trailing space                                 |
| `dedupSystemPrompt`      | Alisin ang mga duplicate na mensahe ng system                                                  |
| `compressToolResults`    | Putulin ang mga naunang resulta ng tool sa Lite cap kapag pinapayagan ang mga lossy na hakbang |
| `removeRedundantContent` | I-strip ang mga paulit-ulit na tagubilin                                                       |
| `replaceImageUrls`       | Paikliin ang base64 image data URIs                                                            |

**Pinakamahusay para sa:** Palaging naka-on, mga workflow na kritikal sa kaligtasan.

### Standard Mode (~ 30% na matitipid)

Inspirasyon ng [Caveman](https://github.com/JuliusBrussee/caveman) — ay nag-aalis ng mga salitang tagapuno at verbose phrasing habang pinapanatili ang kahulugan:

- Tinatanggal ang mga salitang tagapuno ("pakiusap", "talaga", "talaga")
- Pinagsasama-sama ang mga pandiwang parirala ("upang" → "sa", "bilang resulta ng" → "dahil")
- Nagtatanggal ng magalang na pag-frame ("Iniisip ko kung kaya mo...", "Pwede bang...")
- Nagpapanatili ng mga salita ng pag-aalinlangan ("marahil", "Sa tingin ko iyan"), dahil ang pagputol sa mga ito ay nagsasaad ng hula bilang isang katotohanan
- 30 + regex na panuntunan ay nakatutok para sa mga coding prompt

**Pinakamahusay para sa:** Mga pang-araw-araw na daloy ng trabaho sa pag-coding, mga team na may kamalayan sa gastos.

### Aggressive Mode (~ 50% na matitipid)

Smart history management para sa mahabang session:

- **Pagtanda ng Mensahe** — ang mga mas lumang mensahe ay unti-unting na-compress
- **Compression ng Resulta ng Tool** — long tool na mga output ay pinutol o natanggal (first/last lines, match-line filtering, JSON key compaction)
- **Mga Structural Integrity Guard** Tinitiyak — na mananatiling pare-pareho ang mga pares `tool_use` + `tool_result`
- **Context Window Awareness** Nirerespeto — ang mga limitasyon ng token sa bawat modelo

**Pinakamahusay para sa:** Pinahabang mga sesyon ng pag-debug, malalaking codebase.

### Ultra Mode ( 75%~ matitipid)

Pinakamataas na compression para sa token-critical na mga sitwasyon:

- **Heuristic Pruning** — score-based token pruning ng prosa
- **Pagpapanatili ng Istruktura** Ang mga bloke ng code na nabakuran ng —, inline na code, URLs at mga identifier ay nilagyan ng lapida at muling tinahi ng verbatim, hindi kailanman pinuputol
- **Opsyonal na tier SLM** — isang maliit na lokal na modelo ay maaaring pinuhin ang prune kapag na-configure
- Independent sa Aggressive mode: hindi ito nagpapatakbo ng message aging, tool-result compression o fallback summarizer (tanging SLM-tier failure lang ang makakapagruta ng fallback pass sa agresibo)

**Pinakamahusay para sa:** Kapag paulit-ulit mong naabot ang mga limitasyon sa konteksto.

### RTK Mode (60-90% upstream range)

RTK mode ay na-optimize para sa mga verbose tool na output na lumalabas sa mga session ng coding-agent:

- Nakakakita ng command/output class gaya ng `git status`, `git diff`, `git log`, test runners, TypeScript/Vite/Webpack build, ESLint/Biome/Prettier, npm audit/installs, Docker logs, infra output, at generic na shell output
- Naglalapat ng mga JSON filter pack mula sa `open-sse/services/compression/engines/rtk/filters/`
- Nag-i-import ng mga filter ng RTK TOML schema v1 mula sa mga project o global `filters.toml` file, na may inline-test validation at trust-gating para sa mga project file
- Nagpapadala ng 56 na built-in na filter na may mga inline na verify na sample
- Inaalis ang mga ANSI control sequence, progress bar, paulit-ulit na linya, at ingay na hindi naaaksyunan
- Pinapanatili ang mga pagkabigo, mga error, mga babala, mga binagong file, mga buod, at ang buntot ng mahabang output
- Sinusuportahan ang trust-gated project filter, global filter, at opsyonal na redacted raw-output recovery

**Pinakamahusay para sa:** Mga session ng ahente na may mga transcript ng shell, build, test, git, grep, at file-output.

### Stacked Mode (78-95% kwalipikadong saklaw)

Ang stacked mode ay nagpapatakbo ng maraming engine sa pagkakasunud-sunod. Ang built-in** Karaniwang Pagtitipid** Nagsisimula ang profile sa `session-dedup → lite`. Ang isang halimbawang stack para sa maingay na output ng tool at verbose prose ay:

```txt
RTK -> Caveman
```

Pinapanatili ng order na iyon terminal/tool output compact muna, pagkatapos ay inilalapat ang Caveman semantic condensation sa natitirang natural-language prompt. Ang mga stacked pipeline ay maaaring i-configure sa buong mundo o sa pamamagitan ng compression combos na nakatalaga sa mga routing combo.

**Pinakamahusay para sa:** Pinaghalong konteksto na may malalaking log ng tool at mga tagubilin ng tao o mga buod ng katulong.

---

## Upstream Savings Math

OmniRoute ay nagdodokumento ng compression savings mula sa dalawang pinagmumulan: upstream project benchmarks at sariling engine composition ng OmniRoute.

| Pinagmulan               | Upstream README number na ginamit dito                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| taong maninira sa lungga | `~75%` mas kaunting output token, `65%` benchmark average na matitipid sa output, `22-87%` range, at `~46%` input compression tool |
| RTK                      | `60-90%` command-output savings; sample na session ng mga `~118,000 -> ~23,900` token, o `79.7%` na na-save (`~80%`)               |

Para sa magkakapatong na mga tool/context payload, ang halimbawa ng RTK at Caveman ay nagsasalansan ng mga makina:

```txt
RTK -> Caveman
```

Ang pinagsamang pagtitipid ay multiplicative, hindi additive:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Nalalapat `78-95%` number na iyon kapag parehong maaaring bawasan ng RTK at Caveman ang parehong input/context payload. Hiwalay ang mode ng output ng tugon ng Caveman: kapag pinagana, gamitin ang sariling matitipid na output ng Caveman (`65%` average, `~75%` headline, `22-87%` range). Ang kabuuang matitipid sa pagsingil ay nakadepende sa iyong prompt/output mix.

### Ang ibig sabihin talaga ng "kwalipikado".

Totoo ang 15-95% na hanay ng headline, ngunit nalalapat lang ito sa** kalabisan o verbose** nilalaman — paulit-ulit na mga linya ng error, isang build log na nag-spam ng parehong babala, isang napakalaking `grep` /file-read dump. ginagawa nito** hindi** ibig sabihin, ang bawat kahilingan ay nakakatipid nang malaki.

Na-verify nang empirikal (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): ang isang `stacked` (RTK + Caveman) ay tumatakbo laban sa isang Anthropic-shape `tool_result` block na naglalaman ng 300 magkatulad na linya ng error na ginawa** 95.93% token savings / 96.26% character savings** — nang husto sa ina-advertise na hanay. Ngunit ang parehong pipeline ay tumatakbo laban sa normal, hindi paulit-ulit na output ng tool (isang malinis na listahan ng tugma `grep`, isang maikling file na nabasa, ordinaryong text ng pakikipag-usap) nang tama** malapit sa zero na ipon** , dahil walang paulit-ulit na aalisin at `validateCompression()` (`validation.ts`) ay tumangging magpadala ng muling pagsulat na mag-drop o magbabago ng mga bloke ng code, URLs, mga heading, bersyon, o ALL-CAPS na mga constant identifier.

Ito ay inaasahan, ligtas na pag-uugali, hindi isang bug: ang isang coding session na karamihan sa mga reads/greps clean file ay makakakita ng katamtamang kabuuang matitipid kahit na ganap na naka-enable ang compression, habang ang isang session na tumama sa isang bagsak na loop o isang chatty linter ay makikita ang buong hanay ng 78-95% sa trapikong iyon. Huwag gumamit ng mababang pinagsama-samang porsyento ng pagtitipid ng isang session dahil mali ang pagkaka-configure ng compression ng ebidensya — tingnan kung ang pinagbabatayan na output ng tool ay talagang kalabisan muna.

---

## Biswalisasyon ng Pagtitipid sa Token

```
Walang compression: 47K token ang ipinadala sa LLM
May Lite:           40K token ang ipinadala          (15% ang natipid — ligtas, palaging naka-on)
May Standard:       33K token ang ipinadala          (30% ang natipid — mga panuntunang caveman-speak)
May Aggressive:     24K token ang ipinadala          (50% ang natipid — aging + summarization)
May Ultra:          12K token ang ipinadala          (75% ang natipid — heuristic pruning)
May RTK:            19K-5K token ang ipinadala       (60-90% ang natipid sa command/tool output)
May Stacked:        10K-2.5K token ang ipinadala     (78-95% na saklaw para sa eligible na RTK+Caveman)
```

---

## Configuration

### Dashboard

Bukas** Konteksto** sa dashboard:

- **taong maninira sa lungga** pagpili ng — mode, mga language pack, preview, at mga pandaigdigang default
- **RTK** — command-filter preview, RTK safety settings, at filter catalog
- **Combos ng Compression** — na pinangalanang mga pipeline ng engine na nakatalaga sa mga routing combo
- **Mga setting** — master switch, pagpili ng engine, lossy compression opt-in, at auto-trigger threshold

### Per-Combo Override

Sa** Dashboard → Konteksto → Compression Combos** , magtalaga ng compression combo sa isang routing combo:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Nagbibigay-daan ito sa iyong gumamit ng stacked compression sa mga free/coding provider habang pinapanatili ang lite mode sa mga bayad na subscription.

Ang pagtatalagang "Per-Combo Override" na ito ay ibang kontrol sa** routing-combo compression mode** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — tinatanggap din ng schema ng field `rtk`, `stacked` at `omniglyph`) — na override ay hindi pumipili ng pinangalanang compression-combo pipeline; itinatakda lang nito ang field `compressionMode` na kinonsulta ni `resolveCompressionPlan`. Maaari itong itakda alinman sa combo card (`Dashboard → Combos`) o, dahil #6760, bawat routing combo sa listahan ng "Italaga sa pagruruta" sa `Dashboard → Context & Cache → Compression Combos`, sa tabi mismo ng checkbox ng pipeline-assignment na nakadokumento sa itaas. Ang parehong mga ibabaw ay nagpapatuloy sa parehong `PUT /api/combos/{id}` endpoint.

### Pag-override sa bawat kahilingan

Alisin `x-omniroute-compression` na gamitin ang na-configure na plano, na may mga nawawalang hakbang na nilaktawan maliban kung nag-opt in ang operator. Ipadala ang header upang i-override ang plano para sa isang HTTP na kahilingan, o sa Codex Responses WebSocket handshake upang itakda ang override para sa bawat pag-on sa koneksyong iyon. Nalalapat pa rin ang global at per-key off switch; hindi mai-on muli ng isang header ang compression. Nililimitahan ng isang key na may tahasang listahan ng engine ang mga engine na magagamit ng kahilingan.

| Halaga        | Epekto                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `off`         | Walang compression para sa kahilingang ito.                                                                                     |
| `default`     | Ang panel-derived Default na profile (binalewala ang aktibong profile). Nawawala ang mga makina.                                |
| `safe`        | Gamitin ang na-configure na plano na inalis ang mga lossy na hakbang.                                                           |
| `allow-lossy` | Panatilihin ang operator plan ng kahilingang ito, kabilang ang mga buod, mga filter ng kaugnayan, at muling pagsulat ng istilo. |
| `engine:<id>` | Isang engine kapag pinagana, hal `engine:rtk`. Ito ang per-request na opt-in para sa engine na iyon.                            |
| `<combo>`     | Isang pinangalanang combo, itinugma sa pangalan (case-insensitive) muna, pagkatapos ay sa pamamagitan ng id.                    |

Halimbawa, pinipili `x-omniroute-compression: engine:codex-responses` ang pinagana** Output ng Tool ng Mga Tugon** makina. Pinapanatili `x-omniroute-compression: allow-lossy` ang naka-configure na plano. Ang mga pangalan ng bare mode gaya ng `standard` ay hindi mga tagapili maliban kung ang isang naka-save na profile ng compression ay may ganoong pangalan. Binabalewala ang mga hindi nakikilalang halaga, kaya sinusunod ng kahilingan ang naka-configure na patakaran.

Kapag na-downgrade ang isang lossy Default, auto-trigger, o routing override, pinapanatili OmniRoute ang mga kinikilalang lossless na hakbang mula sa naka-configure na stacked pipeline sa pagkakasunud-sunod. Bumabalik lamang ito sa `session-dedup → lite` kapag walang naka-configure na lossless na hakbang ang nananatili.

Ang panel ng Mga Setting** Epektibong pipeline** ipinapakita ng preview ang plano para sa mga ordinaryong kahilingan at, kung naka-configure, isang hiwalay na plano para sa mga kahilingang nakakatugon sa threshold ng auto-trigger.

Ang inilapat na plano ay ini-echo pabalik sa `X-OmniRoute-Compression: <mode>; source=<source>` response header, kung saan `<source>` ay isa sa `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default`, o `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Ano ang Pinoprotektahan

**Palaging pinapanatili** ng compression engine ang:

- ✅ Mga code block (fenced at inline)
- ✅ Mga URL at file path
- ✅ Mga JSON structure at structured data
- ✅ Mga identifier at protektadong technical token
- ✅ Mga mathematical expression
- ✅ Mga depinisyon ng tool/function call
- ✅ Mga system prompt (sa lite mode)

Nire-redact ng RTK raw-output recovery ang mga karaniwang API key, bearer token, Slack token, AWS access key,
password, token, at secret bago i-persist ang anumang bagay.

---

## Mga Istatistika ng Compression

Ang bawat na-compress na request ay may kasamang mga istatistika sa mga server log:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Roadmap ng mga Yugto

| Yugto    | Mga Mode                                                                                                                                                  | Katayuan    |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Yugto 1  | Off, Lite                                                                                                                                                 | ✅ Inilabas |
| Yugto 2  | Standard, Aggressive, Ultra                                                                                                                               | ✅ Inilabas |
| Yugto 3  | RTK, Stacked, Compression Combos                                                                                                                          | ✅ Inilabas |
| Yugto 4  | Output Styles, SLM-tier Ultra, eval harness                                                                                                               | ✅ Inilabas |
| Yugto 4C | Adaptive context-budget ("dial") — compute engine + API (`contextBudget` sa `PUT /api/settings/compression`) + mga kontrol sa mode/patakaran ng dashboard | ✅ Inilabas |

---

## Mga Pagkilala

Ang mga panuntunan sa compression ng Standard mode ay hango sa **[Caveman](https://github.com/JuliusBrussee/caveman)** ni **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — ang sumikat na proyektong "why use many token when few token do trick." Iniulat ng Caveman ang `~75%` na mas kaunting output token, `65%` na average na pagtitipid sa output sa benchmark, `22-87%` na saklaw ng output, at isang `~46%` na tool para sa input compression.

Ang RTK mode ay hango sa **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** ng **[RTK AI](https://github.com/rtk-ai)** — ang high-performance na proyekto sa compression ng command output para sa terminal, build, test, git, at pag-filter ng tool output. Iniulat ng RTK ang `60-90%` na pagtitipid, kung saan makikita sa sample session ng README nito na `~80%` ang natipid.

---

## Advanced na Compression System

Higit pa sa 7 mode na inilarawan sa itaas (tinatanggap din ng source ang mga `codex-responses` at `omniglyph` mode, na hindi sinasaklaw ng gabay na ito), ang mga seksyon sa ibaba ay sumasaklaw sa mga feature na gumagana sa loob o sa tabi ng mga mode na iyon: Ang Tool Result Compression at Progressive Aging ay mga hakbang 1 at 2 ng agresibong engine (Aggressive mode at isang `aggressive` step ng stacked na pipeline), ang Stacked Pichegrade na mode na tumatakbo, ang Stacked Pichegrade na pagpapatakbo ng Compression. `aggressive` at `ultra` to `standard` para sa mga provider ng pag-cache habang naka-on ang compression, at ang Caveman Output Mode at Output Styles ay mga opt-in system-prompt na mga tagubilin, bilang default, na humuhubog sa output ng modelo sa halip na i-compress ang kahilingan.

### Cache-Aware Compression

Suporta ng ilang provider (tulad ng Anthropic na may prompt na pag-cache).** agarang pag-cache** , na nagbibigay-daan sa kanila na i-cache ang mga bahagi ng prompt upang mabawasan ang mga gastos at latency. Kapag pinagana ang caching, maaari talaga ang agresibong compression** nasaktan** performance dahil binabago nito ang mga naka-cache na token, na nagpapawalang-bisa sa cache.

Ang `cachingAware.ts` module ay nilulutas ito sa pamamagitan ng** pag-detect ng konteksto ng pag-cache** at** pagsasaayos ng diskarte sa compression** naaayon.

#### Paano ito gumagana

1. **I-detect ang konteksto ng pag-cache** — Ini-scan ang katawan ng kahilingan para sa mga marker `cache_control`
2. **Kilalanin ang mga provider ng caching** — Sinusuri kung sinusuportahan ng target na provider ang pag-cache
3. **Ayusin ang diskarte** Dina-downgrade — `aggressive`/`ultra` sa `standard` para sa mga provider ng caching
4. **Laktawan ang prompt ng system** — System prompt ay karaniwang naka-cache, kaya huwag i-compress ang mga ito

Ang katulong sa diskarte ay nagbabalik din ng isang `deterministicOnly` flag, ngunit ang tagabuo ng plano ay gumagamit lamang ng diskarte — wala sa ibaba ng agos na nagbabasa ng bandila ngayon.

#### Halimbawa ng code

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Kailan gagamitin

Cache-aware compression ay** laging naka-on** — walang kinakailangang configuration. Nagsisimula ito sa tuwing naka-on ang compression at sinusuportahan ng target na provider ang prompt caching (Anthropic, OpenAI, atbp.); Ang mga tahasang marker `cache_control` ay hindi kinakailangan — isang provider ng caching lamang ang nagti-trigger ng pag-downgrade, at ang mga marker lamang ay hindi kailanman nagagawa (ang pag-detect ng marker ay nagbibigay ng cache telemetry, hindi ang desisyon ng diskarte).

Binibilang OpenRouter bilang provider ng caching para lang sa mga modelong `anthropic/*` : pinapanatili ng mga kahilingan ang mga `cache_control` breakpoint na ipinadala ng kliyente (4 ang pinakamarami) at pinoprotektahan ng guard ang prefix, habang ang bawat iba pang pamilya OpenRouter (`openai/`, `google/`, `qwen/`, …) ay nananatiling nahuhubad at hindi nababantayan.

#### Katatagan ng prefix (rolling breakpoints)

Ang isang provider ay tumutugma sa isang naka-cache na prefix ayon sa nilalaman, hindi sa kung saan matatagpuan ang breakpoint — ngunit ang breakpoint ay nagpapasya kung aling prefix ang naka-cache** sa lahat** . Kapag ginagalaw ng isang kliyente ang breakpoint nito sa bawat pagliko ( minarkahan Claude Code ang pangalawa-sa-huling mensahe), ang isang pagbabagong kumikilos nang iba sa isang minarkahang bloke ay bubuo ng katawan na ang mga unang mensahe ay nagbabago habang umuusad ang marker. Ang provider ay tumutugma lamang hanggang sa huling breakpoint na tumutugma pa rin — kadalasan ang system prompt — at muling sinisingil ang lahat pagkatapos nito.

Ang compression samakatuwid ay kailangang manatili a** purong pag-andar ng nilalaman** : `cache_control` ay metadata na dinadala sa pamamagitan ng hindi nagalaw, hindi kailanman isang dahilan upang laktawan ang isang block. Ang panuntunang iyon ay nagbubuklod sa bawat-message engine; `session-dedup` (naipadala na ang nilalaman sa session na ito), `read-lifecycle` (pagkatapos lamang mahawakan ng read/write ang parehong landas) at ang progresibong pagtanda (layo ng pagliko) ay hindi mga function ng mensahe lamang, kaya naman ang mga id na iyon ay nasa labas ng deterministikong memo whitelist (`open-sse/services/compression/resultMemo.ts:59`). Kino-compress `open-sse/services/compression/engines/rtk/index.ts` ang isang minarkahang `tool_result` na eksakto tulad ng isang hindi namarkahan para sa kadahilanang ito (regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), at ang live zone (`liveZone.ts`) ay nagpapatupad ng parehong panuntunan sa isang antas sa pamamagitan ng muling paggamit ng frozen, byte-stable na prefix at pag-overlay lamang ng mga marker ng kasalukuyang kahilingan.

### Progresibong Pagtanda

Ang mga mahabang pag-uusap ay nag-iipon ng maraming pagliko ng mensahe, ngunit ang mga mas lumang mga pagliko ay nagiging hindi gaanong nauugnay. Ang `progressiveAging.ts` module** pinapababa ang mga mensahe ayon sa distansya ng pagliko** (sinukat ang distansya mula sa dulo ng pag-uusap). Gamit ang mga naipadalang default (`verbatim: 2, light: 2, moderate: 3`):

- **Huling 2 pagliko (distansya ≤ 2)** : Pinananatiling verbatim
- **Distansya 3** : Caveman compression (pagtanggal ng filler)
- **Distansya 4 +** : Mga mensahe ng Assistant na buod; nabawasan ang mga mensahe ng user sa kanilang unang linya, na nilimitahan sa 120 character; ibang papel na hindi ginagalaw. Ang mga prompt ng system, mga mensaheng nasa edad na at ang pinakabagong mensahe ng user ay palaging pinananatiling verbatim anuman ang distansya. Walang direktang na-drop, at ang `light` band ay hindi maabot sa mga naipadalang default (`light` equals `verbatim`).

#### Halimbawa ng code

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Kailan gagamitin

Ang progresibong pagtanda ay** laging naka-on** para sa `aggressive` mode — ito ay hakbang 2 ng `compressAggressive()`. Hindi ito pinapatakbo ng ultra mode. Ito ay partikular na epektibo para sa:

- Matagal nang coding session
- Mga pag-uusap sa maraming araw
- Mga ahenteng daloy ng trabaho na may maraming tawag sa tool

### Mode ng Output ng Caveman

Nagdaragdag ang mode ng output ng Caveman** agarang mga tagubilin ng system** na humihingi sa mismong modelo ng maikling output — ang `lite` level ay humihingi ng maigsi na mga sagot na nagpapanatili ng buong pangungusap, hinihiling ito ng `full` na "tumugon nang maikli tulad ng matalinong caveman", at `ultra` ay humihingi ng telegraphic na output; ang mga tagubilin ay humihiling lamang, hindi nila ito magagarantiya. Natatanggap ng mga kahilingan ang mga ito sa pamamagitan ng `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): niresolba muna `open-sse/handlers/chatCore.ts` ang pagpili gamit ang back-compat shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), na, habang walang laman `outputStyles`, nagmamapa ng naka-enable na `cavemanOutputMode` sa `terse-prose` output style sa `cavemanOutputMode.intensity` (tingnan ang Back-compat sa ibaba); ginagamit ang isang walang laman na seleksyon `outputStyles`, at walang epekto `cavemanOutputMode.enabled` at `intensity`, habang nalalapat pa rin `autoClarity` toggle nito. Hawak `outputMode.ts` ang mga teksto ng pagtuturo (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), ang bypass ng nilalaman at ang placement helper na ginagamit ng iniksyon; ang sarili nitong `applyCavemanOutputMode()` injector ay walang production caller.

#### Paano ito gumagana

Hindi sinisiksik ng mode na ito ang input. Nagdaragdag ito ng instruction block sa system prompt (tingnan ang Paano gumagana ang injection sa ibaba), at anumang input compression mode na pinili para sa kahilingan ay tatakbo pa rin pagkatapos, sa katawan na nagdadala ngayon ng block. Sa unahan ng clause ng shared boundaries kung saan nagtatapos ang bawat antas, ang English na antas `full` ay mababasa:

> "Tumugon nang maikli tulad ng matalinong caveman. Mag-drop ng mga artikulo (a/an/the), filler (just/really/basically/actually/simply), pleasantries, hedging. Fragment OK. Maiikling kasingkahulugan (malaki hindi malawak, ayusin hindi ipatupad). Panatilihing eksakto ang lahat ng teknikal na sangkap, code, error, URLs, mga identifier."

Ito ay partikular na gumagana para sa:

- Pagbuo ng code (terser output = mas kaunting mga token)
- Mabilis na Q&A (hindi na kailangan ng mga detalyadong paliwanag)
- Batch processing (maximize throughput)

#### Kailan gagamitin

Caveman output mode ay** mag-opt-in** . Kapag naka-on ang compression (`enabled: true`, ang master toggle sa page ng Mga Setting ng Compression), i-on ito gamit ang `cavemanOutputMode.enabled`; Pinipili `intensity` `lite`, `full` o `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Isang compression combo's** Output Mode** toggle (`outputMode`, level in `outputModeIntensity`) ay nagtatakda ng parehong switch para sa mga kahilingan kung saan nalalapat ang combo, at isinusulat ito ng `omniroute_set_compression_engine` MCP tool sa pamamagitan ng boolean `outputMode` argument nito. Ang isang walang laman na seleksyon `outputStyles` ay nangunguna sa switch na ito. Sa dashboard, pinapagana ang** Terse prosa** ang estilo ng output ay nag-inject ng parehong bloke (tingnan ang Mga Estilo ng Output sa ibaba).

### Mga Estilo ng Output (catalog)

Caveman output mode sa itaas ay ang** legacy na single-style na landas** . Ang Phase 4 ay nag-generalize nito sa isang catalog ng mga composable na istilo ng output: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Ang bawat istilo ay isang sistema-prompt na pagtuturo na humihiling sa mismong modelo ng mas murang output; ang mga estilo ay maaaring paganahin nang magkasama at ini-inject sa catalog order.

| Estilo                            | `id`            | Ano ang ginagawa nito                                                                                                                                                                                                                                                                                                                        | Mga wika ng pagtuturo                         |
| --------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Terse prosa                       | `terse-prose`   | Ihulog filler/articles/hedging; panatilihing eksakto ang teknikal na sangkap. Parehong text sa legacy caveman output mode (na-reference, hindi muling na-type).                                                                                                                                                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mas kaunting code                 | `less-code`     | YAGNI ladder: pinakamaliit na pagbabago sa trabaho, walang hindi hiniling na abstraction.                                                                                                                                                                                                                                                    | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Nakapusod (tamad na senior dev)   | `ponytail`      | "Ang pinakamagandang code ay ang code na hindi kailanman nakasulat": muling gamitin > rewrite, ugat sanhi ng sintomas >, pinakamaikling working diff.                                                                                                                                                                                        | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mayroon akong ADHD (action-first) | `i-have-adhd`   | Aksyon muna (command/path/snippet bago tuluyan), may bilang na may hangganan na mga hakbang, ONE kongkreto susunod na hakbang, walang preamble/recap/closers. Hinango mula sa [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                                                             | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filter                | `antislop-ui`   | Ang bawat visual na pamamaraan ay dapat pumasa sa isang pagsubok sa layunin (hierarchy, pagkakakilanlan, pagiging madaling mabasa); walang default gradients/glass/glow, naka-cap na palette, walang mga layout ng template. Ang parehong mga estilo ng antislop ay nagdaragdag ng hangganan na walang-patay na kontrol / walang gawa-claim. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop copy at human filter     | `antislop-copy` | Partikular na kopya (walang em dash, generic CTAs, buzzwords, chatbot closers, imbentong katotohanan) kasama ang mga panuntunan ng mga tao: WCAG AA contrast, nakikitang focus, abot ng keyboard, empty/loading/error states, mobile reflow.                                                                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                  | `terse-cjk`     | `full`/`ultra` sagot sa Classical Chinese (文言); `lite` ay humihingi lamang ng mga maikling sagot nang walang mga function na salita, kaaya-aya o pagpapaganda.                                                                                                                                                                             | zh (locale-gated, tingnan sa ibaba)           |

Ang bawat istilo ay nagpapadala ng tatlong antas ng intensity — `lite`, `full`, `ultra` — at ang bawat antas ay nagtatapos sa shared boundaries clause (`SHARED_BOUNDARIES` sa `outputMode.ts`), na nagpapanatili ng mga bloke ng code, path ng file, command, error at URLs na eksakto. Ang mga teksto sa antas ng `terse-prose` at `terse-cjk` ay nagdaragdag ng mga identifier sa listahang iyon.

`terse-cjk` ay locale-gated sa `zh` sa dalawang lugar. Ang pahina ng Mga Setting ng Compression ay naglilista lamang ng hilera nito kapag ang dashboard na UI na wika ay Chinese (`zh-CN` o `zh-TW`), at ini-inject lang ito ng `applyOutputStyles()` kapag ang nalutas na wika ng kahilingan (tingnan ang Pagpili ng wika sa ibaba) ay `zh`. Ang pagtatago sa row ay hindi nag-clear ng isang naka-save `terse-cjk` na seleksyon: ang mga setting API ay tumatanggap ng anumang style id, at ang pag-save ng iba pang mga estilo sa page ay nagpapanatili nito. Sa oras ng kahilingan, ang `applyOutputStyles()` language check ay ang tanging locale gate.

#### Paano gumagana ang iniksyon

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) ay nireresolba ang pagpili laban sa catalog (ang mga hindi kilalang mga id at mga lokal na hindi tugmang mga estilo ay ibinabagsak, hindi kailanman isang error; ang isang seleksyon na nalutas sa walang istilo ay nag-iiwan sa katawan na hindi nagbabago, nilaktawan bilang `no_styles`), pinagsasama-sama ang mga napiling tagubilin sa pagkakasunud-sunod ng catalog, idinadagdag ang sugnay ng mga hangganan** minsan** (kasama ang sugnay na pangkaligtasan, `SAFETY_BOUNDARIES` o pagsasalin nito, kapag `less-code` o `ponytail` ang napili), at sinimulan ang block na may isang solong idempotency marker (`[OmniRoute Output Styles]`), kaya ang muling pag-apply ay isang no-op. Kapag ang nalutas na wika (tingnan ang Pagpili ng wika sa ibaba) ay may pagsasalin, ang naisalokal na pagtuturo ay ini-inject sa halip na Ingles.

Ang pagsusuri ng idempotency ay tumatakbo bago ang pag-bypass ng nilalaman. Kung lumilitaw na ang `[OmniRoute Output Styles]` marker sa top-level `system` field, isang system message na may string content, o ang Responses `instructions` field para sa kaukulang format ng kahilingan, ang katawan ay hindi nababago bilang `already_applied`. Ang** Auto-Clarity Bypass** toggle (`cavemanOutputMode.autoClarity`, naka-on bilang default) sinusuri ang text ng user ng tao para sa seguridad, hindi maibabalik na aksyon, paglilinaw o mga keyword na sensitibo sa pagkakasunud-sunod. Nilalaktawan nito ang mga tugon ng katulong, output ng tool, at ginagamit ang mga segment `<system-reminder>` sa loob ng text ng user. Ang orihinal na text ng paalala ay umaabot pa rin sa modelo. Bilang default, ang pinakabagong teksto ng tao ang nagpapasya sa bawat pagliko. Kapag naka-on `cavemanOutputMode.cacheStableDecision` (naka-off bilang default; itakda ito sa pamamagitan ng `PUT /api/settings/compression`), isang kahilingan na ang target ay sumusuporta sa prompt na pag-cache o na may dalang cache marker ay nagbibigay-daan sa unang prompt ng tao na magtakda ng pagpipilian para sa pag-uusap. Mamaya, mag-prompt ang text pagkatapos ay panatilihin ang parehong prefix ng system at ang kasalukuyang mga hangganan ng kaligtasan ng istilo. Ang pag-off sa Auto-Clarity ay lumalaktaw sa pagsusuri ng keyword. Nilaktawan pa rin ng mga kahilingang nagdadala ng media ang style injection para mapanatili ang multimodal grounding.

Kapag hinayaan ng bypass na lumipat sa mga mensahe, ginagamit `placeSystemInstruction()` ang unang tumutugmang lokasyon:

1. Isang nangungunang mensahe ng system na may nilalamang string: ang bloke ay idinagdag pagkatapos ng teksto nito.
2. Ang top-level `system` field: ang block ay idinagdag pagkatapos ng text ng isang string, o idinagdag bilang bagong text block sa isang content-block array.
3. Ang unang mas huling mensahe ng system na may nilalamang string: ang bloke ay idinagdag pagkatapos ng teksto nito.
4. Isang naka-cache na kahilingan Claude Messages na walang system prompt, na may `cacheStableDecision` na pinagana: pinapanatili ng bagong top-level `system` field ang block sa prefix.
5. Isang naka-cache na kahilingan sa Mga Pagkumpleto ng Chat nang walang system prompt, na may `cacheStableDecision` na naka-enable: pinapanatili ng isang nangungunang mensahe ng system ang block sa parehong posisyon.
6. Kung hindi, magdagdag ng mensahe ng trailing system. Pinangangasiwaan ito ng pagsasalin Claude ayon sa patakaran sa pagliko ng sistema ng ruta.

Para sa katawan ng Mga Tugon, sinusuri ng Auto-Clarity ang `input` string o ang user ng tao ay lumiliko sa isang `input` array. Ang block ay nakadugtong sa `instructions` string, o nagiging `instructions` kung ang katawan ay nagdadala `input` at walang `instructions` string. Ang katawan na walang string `instructions` field o string o array `input` ay hindi nababago at nilaktawan bilang `no_messages`.

#### Paano paganahin

Sa dashboard:** Konteksto ng Compression → Mga Setting ng Compression** (`/dashboard/context/settings`), seksyon ng Mga istilo ng output: isang hilera bawat istilo na may on/off toggle at isang tagapili ng antas. Ang mga istilo ay nag-inject habang naka-on ang mismong compression (master toggle ng page, `enabled`). Ang** Auto-Clarity Bypass** toggle ay nasa** taong maninira sa lungga** pahina (`/dashboard/context/caveman`), sa nito** Output Mode** card. Sa programmatically, ang compression config ay nagpatuloy sa pagpili bilang:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: habang walang laman `outputStyles`, ang legacy na setting `cavemanOutputMode.enabled` ay nagmamapa sa `terse-prose` at `cavemanOutputMode.intensity`. Magsisimula ang block sa `[OmniRoute Output Styles]` marker, kung saan isinulat ng legacy `applyCavemanOutputMode()` injector `[OmniRoute Caveman Output Mode]`. Sa ibaba ng marker, tumutugma ang text sa legacy na iniksyon sa en, pt-BR, es, de, fr, it, ru, id at vi; sa ja at zh nagdadala ito ng isang dagdag na espasyo bago ang sugnay ng mga hangganan. `terse-prose` ay isinasalin sa pt-BR, es, de, fr, it, ru, zh, ja, id at vi, kaya ang isang kahilingan na ang nalutas na wika ay `hu` ay nakakakuha ng English na text kung saan ginamit ng legacy injector ang Hungarian nito.

Output-style na pagpili ng wika (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): na may `languageConfig.enabled` on, `autoDetect` samples human user text mula sa `messages` o Responses `input` at pinapatakbo ang language detector ng Caveman engine (`detectCompressionLanguage()`). Binabasa nito ang pinakabagong prompt ng user na nagdadala ng text, o ang una sa isang kahilingan sa cache kapag naka-on ang `cavemanOutputMode.cacheStableDecision`. Ang detektor ay nagbabalik ng `zh` para sa teksto na may mga Han character at walang kana; kung hindi, ibinabalik nito ang alinman sa `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` at `id` ang may pinakamaraming tugmang hint, at `en` kapag walang tumutugma — na text na hindi nito maiuuri ay makakakuha ng English, hindi kailanman `defaultLanguage`, at `vi` na teksto ay hindi kailanman nade-detect kahit na `vi` ang mga istilo. Kapag walang text ng tao ng user ang kahilingan, o naka-off ang `autoDetect`, nalalapat ang `defaultLanguage`, pagkatapos ay English. Kapag naka-off `languageConfig.enabled`, ang wika ay English — maliban kung may compression combo na nalalapat sa kahilingan (isang combo na itinalaga sa routing combo ng kahilingan, o ang default na compression combo chatCore ay bumabalik sa para sa built-in na stacked pipeline): ang paglalapat ng combo ay magpapabukas `languageConfig.enabled` para sa kahilingang iyon at nagtatakda ng `defaultLanguage` mula sa combo na value ng pa, kung ang combo ay naka-save. kung hindi man ay ang unang pack ng combo, na nagde-default sa `en`), habang nalalapat pa rin ang naka-save na `autoDetect` (naka-on bilang default). Pinipili ng Caveman input engine ang rule-pack na wika nito sa ibang paraan — bawat bahagi ng text at, nang naka-off ang auto-detect, naka-gate sa `enabledPacks`.

Ang style × language matrix ay naka-pin ng `tests/unit/compression/output-styles-i18n-matrix.test.ts`: bawat istilo ng catalog ay nangangailangan ng entry sa `BASELINE_LANGUAGES` ng pagsubok; ang isang istilong hindi locale-gated ay dapat magpadala ng isang pt-BR na pagsasalin (ang locale-gated `terse-cjk` ay hindi kasama sa panuntunang ito) maliban kung ito ay nakalista sa `KNOWN_ENGLISH_ONLY`, na maaaring magkaroon lamang ng mga istilo na walang mga pagsasalin sa lahat — isang nakalistang istilo na mayroong anumang pagsasalin ay hindi nabigo sa pagsubok; at ang isang istilo ay nabigo sa pagsubok kapag nawalan ito ng isang wika na nakalista sa `BASELINE_LANGUAGES` entry nito. Upang magdagdag ng istilo, tingnan [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Compression ng Resulta ng Tool

`compressToolResult()` sa `open-sse/services/compression/toolResultCompressor.ts` ay nag-compress ng tool-resulta ng text gamit ang** 5 diskarte** . Sinusubukan nito ang mga ito sa ganitong pagkakasunud-sunod, at ang unang naka-enable na diskarte na ang tseke ay tumutugma sa nilalaman ang magpapasya sa resulta:

1. **`fileContent`**: content of 3 or more lines in which at least one line, ignoring leading indentation, starts with `import`, `export`, `function`, `class`, `const`, `let`, `var` or `return` (the keyword plus a space), or with `if`, `for` or `while` followed by `(` or a space followed by `(`, keeps its first 20 and last 5 lines, with the elided middle marked.
2. **`grepSearch`** : nilalaman na may hindi bababa sa isang linya ng form na `<path>:<digits>:`, kung saan ang teksto bago ang unang colon ay walang whitespace, pinapanatili lamang ang mga linyang iyon, hindi hihigit sa 30, na sinusundan ng isang bilang ng anumang karagdagang mga tugma at ang listahan ng mga katugmang file; ang bawat isa pang linya ay bumaba. Ang isang ganoong linya ay sapat na upang ma-trigger ang diskarte, kaya ang isang log line na nagsisimula sa isang timestamp gaya ng `12:30:45` ay binibilang din.
3. **`shellOutput`** : output na naglalaman ng ANSI CSI sequence (`ESC[` pagkatapos ay mga digit o semicolon pagkatapos ay isang titik, tulad ng sa mga color code) o isang `$` na sinusundan ng whitespace saanman sa text ay nawawala ang mga sequence na iyon (ang iba pang mga escape, gaya ng `ESC[?25l` o isang OSC window-title sequence, ay pinapanatili) at pinapanatili ang huling 50 linya nito, na may magkakasunod na linya. Dahil ang pagsusuring ito ay tumatakbo bago `json` at `errorMessage`, JSON o error na output na naglalaman ng ganoong `$` ay hindi makakarating sa kanila habang naka-on `shellOutput`.
4. **`json`** : ang isang JSON payload na higit sa 2,000 character na nagsisimula sa `{` o `[` (pagkatapos ng opsyonal na whitespace) at mga pag-parse ay nabubuod: isang array ng higit sa 7 item ang nagpapanatili ng una nitong 5 at huling 2 item at ang kabuuang bilang nito, at ang isang object ay nagpapanatili ng unang 20 key nito, na ang bawat nested object o array value ay pinapalitan ng isang `{…N keys}` na marking, N ang haba ng placeholder ay (para sa `_remaining_<N>_keys` marking) ang mga key ay bumaba sa unang 20. Ang mga halaga ng scaler ay kinokopya nang buo, kaya ang isang bagay na may 20 key o mas kaunti na walang mga nested na halaga ay muling indented — ang isang pinaliit ay nakakakuha ng mga character at nananatiling hindi nagbabago.
5. **`errorMessage`** : output na naglalaman ng, kahit saan at sa anumang letter case, `error:`, `error` (ang salitang sinusundan ng isang puwang, tulad ng sa `no error found`), `[error]`, `exception:`, `exception` na sinusundan ng isang puwang, `[exception]` o `traceback` ay nagpapanatili sa unang linya nito, ang susunod na 10 linya at ang huling 3, na may `… [N frames elided] …` marker sa lugar ng mga linya sa pagitan nila. Ang marker ay lilitaw lamang kapag higit sa 13 linya ang sumusunod sa unang linya, kaya ang error na output ng 14 na linya o mas kaunti ay hindi pinaikli (sa 12 o 13 linya ang huling 3 paulit-ulit na linya ay napanatili na).

Pagkatapos ng isang diskarte na tumutugma, kahit isa na walang nai-save, ang mga susunod na diskarte ay hindi sinubukan. Kapag ang diskarte sa pagtutugma ay walang na-save na mga tinantyang token (haba ÷ 4, naka-round up) — halimbawa isang code-like na file na may 25 linya o mas kaunti, o isang JSON array na mahigit sa 2,000 character na may 7 item o mas kaunting — pinapanatili ng agresibong engine ang orihinal na resulta ng tool: parehong tumatawag (`compressAggressive()` at `compressAnthropicToolResultBlock()`) habang pinapanatili ang orihinal na 0 o `saved`, habang ang orihinal ay `compressToolResult()` output ng diskarte. Ang hakbang sa resulta ng tool ay hindi ang huling salita: ang fallback summarizer ng engine ay maaari pa ring paikliin ang isang `tool` o `function` na mensahe na mas mahaba sa 8,192 character (`maxTokensPerMessage`, 2,048, beses 4).

#### Kailan gagamitin

Ang compression ng resulta ng tool ay hakbang 1 ng agresibong makina (`compressAggressive()` sa `open-sse/services/compression/aggressive.ts`), kaya tumatakbo ito sa Aggressive mode at sa isang `aggressive` na hakbang ng isang stacked pipeline. Kino-compress nito ang OpenAI-shape `tool` at `function` na mga mensahe at ang teksto sa loob Anthropic `tool_result` blocks. Ang bawat diskarte ay may sariling switch sa ilalim ng `aggressive.toolStrategies`, lahat ay naka-on bilang default. Sa dashboard, ang mga switch ay nasa pahina ng Caveman** Advanced** tingnan habang naka-on ang compression at ang default na mode ay Aggressive.

### Nakasalansan na Pipeline

Tumatakbo ang stacked mode** maramihang mga makina sa pagkakasunud-sunod** — karaniwang RTK muna (60-90% savings sa tool output), pagkatapos Caveman sa natitirang teksto (~ 46% input savings). Binubuo, iyon ay ang** 78-95% kwalipikadong saklaw** (tingnan ang Upstream Savings Math sa itaas): `1 - (1 - 0.60..0.90) × (1 - 0.46)` average ≈ 89%.

#### Paano ito gumagana

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Kailan gagamitin

Gamitin ang stacked mode para sa:

- Mga workflow na mabigat sa tool (agent coding, pananaliksik)
- Pagproseso ng batch na sensitibo sa gastos
- Kapag kailangan mo ng maximum na pagtitipid ng token

Ang mga stacked pipeline ay na-configure sa pamamagitan ng global `stackedPipeline` compression setting, o sa pamamagitan ng isang pinangalanang compression combo na itinalaga sa isang routing combo (tingnan ang Per-Combo Override sa itaas) — hindi sa pamamagitan ng isang auto-combo `modePack` (ang field na iyon ay muling nagtitimbang ng auto-combo na seleksyon ng modelo, at `stacked` ay hindi isang valid na pangalan ng pack).

---

## Mga Override ng Compression sa Bawat Combo

Maaari mong i-override ang pandaigdigang compression mode **sa bawat combo** upang mas pinong maiangkop ang gawi
para sa iba't ibang gamit:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Kapaki-pakinabang ito para sa:

- **Mga coding combo**: Gamitin ang `aggressive` mode para sa mahahabang session
- **Mga combo para sa mabilisang tanong at sagot**: Gamitin ang `lite` mode para sa mabilis na mga tugon
- **Mga combo na maraming ginagamit na tool**: Gamitin ang `stacked` mode para sa pinakamalaking pagtitipid
- **Mga production combo**: huwag paganahin ang override para sa mga caching provider — awtomatikong ibinababa ng palaging naka-enable
  na cache-aware na pagsasaayos ang `aggressive`/`ultra` sa `standard`
  (walang mapipiling `cache-aware` mode)

---

## Tingnan Din

- [Configuration ng Environment](../reference/ENVIRONMENT.md) — Mga environment variable para sa compression
- [Gabay sa Arkitektura](../architecture/ARCHITECTURE.md) — Mga internal na detalye ng compression pipeline
- [Gabay ng Gumagamit](../guides/USER_GUIDE.md) — Pagsisimula sa compression
- [RTK Compression](./RTK_COMPRESSION.md) — Mga RTK filter, trust model, verify gate, at pag-recover ng raw output
- [Mga Compression Engine](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, mga API, MCP, at dashboard
- [Format ng Mga Panuntunan sa Compression](./COMPRESSION_RULES_FORMAT.md) — Format ng JSON rule-pack
- [Mga Language Pack para sa Compression](./COMPRESSION_LANGUAGE_PACKS.md) — Mga panuntunan ng Caveman na partikular sa wika
