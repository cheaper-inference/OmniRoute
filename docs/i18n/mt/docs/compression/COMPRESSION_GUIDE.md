# 🗜️ Prompt Compression Guide — OmniRoute (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Iffranka awtomatikament 15-95% fuq il-kuntest eliġibbli. Għal ħarsa ġenerali ta' malajr, ara t-[taqsima dwar il-Kompressjoni fir-README](../README.md#%EF%B8%8F-prompt-compression--save-15-95-eligible-tokens-automatically).

## Ħarsa Ġenerali

OmniRoute jimplimenta pipeline modulari għall-kompressjoni tal-prompt li jitħaddem **b'mod proattiv** qabel ma t-talbiet jaslu għand il-fornituri upstream. Dan ifisser li l-iffrankar tat-tokens iseħħ b'mod trasparenti — m'hemm bżonn l-ebda bidla fil-fluss tax-xogħol tiegħek.

```
Talba tal-Klijent
  → Selettur tal-Istrateġija tal-Kompressjoni
    → Hemm override tal-combo? → Uża l-issettjar tal-combo
    → Intlaħaq il-limitu tal-attivazzjoni awtomatika? → Uża l-modalità awtomatika
    → Hemm modalità predefinita? → Uża l-issettjar globali
    → Off? → Aqbeż il-kompressjoni
  → Modalità tal-Kompressjoni Magħżula
    → Off: L-ebda kompressjoni
    → Lite: Tindif sikur tal-ispazji/ifformattjar (~15%)
    → Standard: Tneħħija ta' kliem żejjed bi stil Caveman (~30%)
    → Aggressive: Tixjiħ tal-istorja + sommarizzazzjoni (~50%)
    → Ultra: Żbir euristiku + tnaqqis tal-blokok tal-kodiċi (~75%)
    → RTK: Iffiltrar konxju mill-kmandi tal-output tat-terminal/għodod (firxa upstream ta' 60-90%)
    → Stacked: Pipeline ordnat b'diversi magni, ġeneralment RTK imbagħad Caveman (firxa eliġibbli ta' 78-95%)
  → Talba Kkompressata → Fornitur
```

---

## Modi ta’ Kompressjoni

### Mitfi

Ma tiġi applikata l-ebda kompressjoni. Il-messaġġi kollha jgħaddu mingħajr tibdil.

### Modalità Lite (~15% iffrankar, latenza <1ms)

L-aktar modalità sigura — tindif tal-ifformattjar. It-tqassir tar-riżultati tal-għodod tagħha jikkawża telf ta’ dejta, għalhekk il-mogħdija awtomatika
(l-ebda `allow-lossy`, `engine:lite` jew għażla espliċita ta’ kombinazzjoni msemmija) tuża Lite b’
`compressToolResults: false`: ir-riżultati preċedenti tal-għodod jaslu għand il-fornitur mingħajr tibdil.

| Teknika                  | Deskrizzjoni                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Tgħaqqad linji vojta konsekuttivi u spazji fit-tarf                                                     |
| `dedupSystemPrompt`      | Tneħħi messaġġi tas-sistema duplikati                                                                   |
| `compressToolResults`    | Tqassar riżultati preċedenti tal-għodod sal-limitu ta’ Lite (b’telf: biss b’għażla espliċita mit-talba) |
| `removeRedundantContent` | Tneħħi istruzzjonijiet ripetuti                                                                         |
| `replaceImageUrls`       | Tqassar dejta tal-immaġnijiet kodifikata f’URI ta’ data base64                                          |

**L-aħjar għal:** Użu kontinwu, flussi tax-xogħol kritiċi għas-sigurtà.

### Modalità Standard (~30% iffrankar)

Ispirata minn [Caveman](https://github.com/JuliusBrussee/caveman) — tneħħi kliem ta’ mili u formulazzjonijiet verbose filwaqt li żżomm it-tifsira:

- Tneħħi kliem ta’ mili ("please", "I think", "basically", "actually")
- Tikkondensa formulazzjonijiet verbose ("in order to" → "to", "as a result of" → "because")
- Tneħħi l-espressjonijiet ta’ korteżija li jtaffu t-ton ("Would you mind...", "If you could possibly...")
- Aktar minn 30 regola regex imfassla għall-prompts tal-kodifikazzjoni

**L-aħjar għal:** Flussi tax-xogħol ta’ kuljum għall-kodifikazzjoni, timijiet konxji mill-ispejjeż.

### Modalità Aggressiva (~50% iffrankar)

Ġestjoni intelliġenti tal-istorja għal sessjonijiet twal:

- **Tixjiħ tal-Messaġġi** — messaġġi aktar antiki jiġu kkompressati progressivament
- **Kompressjoni tar-Riżultati tal-Għodod** — outputs twal tal-għodod jiġu mqassra jew imħollija barra (l-ewwel/l-aħħar linji,
  filtrazzjoni skont il-linji li jaqblu, kompattazzjoni taċ-ċwievet JSON)
- **Gwardji tal-Integrità Strutturali** — jiżguraw li l-pari `tool_use` + `tool_result` jibqgħu konsistenti
- **Għarfien tat-Tieqa tal-Kuntest** — jirrispetta l-limiti tat-tokens għal kull mudell

**L-aħjar għal:** Sessjonijiet estiżi ta’ debugging, bażijiet ta’ kodiċi kbar.

### Modalità Ultra (~75% iffrankar)

Kompressjoni massima għal xenarji fejn it-tokens huma kritiċi:

- **Tnaqqis Heuristiku** — tnaqqis tat-tokens tal-proża bbażat fuq il-punteġġ
- **Preservazzjoni tal-Istruttura** — blokok tal-kodiċi mdawra b’fences, kodiċi inline, URLs u identifikaturi jiġu mmarkati u mqiegħda lura verbatim, qatt ma jitnaqqsu
- **Livell SLM Fakultattiv** — mudell lokali żgħir jista’ jirfina t-tnaqqis meta jiġi kkonfigurat
- Indipendenti mill-modalità Aggressiva: ma jwettaqx tixjiħ tal-messaġġi, kompressjoni tar-riżultati tal-għodod jew is-summarizer ta’ riżerva (falliment biss tal-livell SLM jista’ jgħaddi pass ta’ riżerva permezz ta’ Aggressive)

**L-aħjar għal:** Meta tilħaq il-limiti tal-kuntest ripetutament.

### Modalità RTK (firxa upstream ta’ 60-90%)

Il-modalità RTK hija ottimizzata għall-outputs verbose tal-għodod li jidhru f’sessjonijiet b’aġenti tal-kodifikazzjoni:

- Tidentifika klassijiet ta’ kmandi/outputs bħal `git status`, `git diff`, `git log`, runners tat-testijiet,
  builds ta’ TypeScript/Vite/Webpack, ESLint/Biome/Prettier, verifiki/installazzjonijiet ta’ npm, logs ta’ Docker, outputs tal-infrastruttura, u outputs ġeneriċi tal-shell
- Tapplika pakketti ta’ filtri JSON minn `open-sse/services/compression/engines/rtk/filters/`
- Timporta filtri tal-iskema TOML v1 ta’ RTK minn fajls `filters.toml` tal-proġett jew globali, b’validazzjoni ta’ testijiet inline u kontroll tal-fiduċja għall-fajls tal-proġett
- Jiġi b’56 filtru integrat b’kampjuni ta’ verifika inline
- Tneħħi sekwenzi ta’ kontroll ANSI, bars tal-progress, linji ripetuti, u storbju mhux azzjonabbli
- Iżomm il-fallimenti, l-iżbalji, it-twissijiet, il-fajls mibdula, is-sommarji, u t-tarf tal-output twil
- Jappoġġja filtri tal-proġett ikkontrollati mill-fiduċja, filtri globali, u rkupru fakultattiv tal-output mhux ipproċessat redatt

**L-aħjar għal:** Sessjonijiet ta’ aġenti b’transkrizzjonijiet ta’ shell, build, test, git, grep, u output tal-fajls.

### Modalità Stacked (firxa eliġibbli ta’ 78-95%)

Il-modalità Stacked tħaddem diversi magni ta’ kompressjoni f’ordni deterministika. Il-pipeline awtomatiku huwa:

```txt
RTK -> Caveman
```

Din l-ordni żżomm l-output tat-terminal/għodod kompatt l-ewwel, u mbagħad tapplika l-kondensazzjoni semantika ta’ Caveman għall-prompt lingwistiku li jifdal.
Il-pipelines Stacked jistgħu jiġu kkonfigurati globalment jew permezz ta’ kombinazzjonijiet ta’ kompressjoni assenjati għal kombinazzjonijiet ta’ routing.

**L-aħjar għal:** Kuntest imħallat b’logs kbar tal-għodod flimkien ma’ struzzjonijiet tal-bniedem jew sommarji tal-assistent.

## Il-Matematika tal-Iffrankar Upstream

OmniRoute jiddokumenta l-iffrankar mill-kompressjoni minn żewġ sorsi: benchmarks ta’ proġetti upstream u
l-kompożizzjoni tal-magni ta’ OmniRoute stess.

| Sors    | Numru mir-README upstream użat hawnhekk                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caveman | `~75%` inqas tokens tal-output, iffrankar medju tal-output ta’ `65%` fil-benchmarks, medda ta’ `22-87%`, u għodda ta’ kompressjoni tal-input ta’ `~46%` |
| RTK     | Iffrankar ta’ `60-90%` fuq l-output tal-kmandi; sessjoni ta’ eżempju ta’ `~118,000 -> ~23,900` tokens, jew iffrankar ta’ `79.7%` (`~80%`)               |

Għal payloads ta’ għodod/kuntest li jikkoinċidu, il-kombinazzjoni default ta’ OmniRoute tpoġġi l-magni f’sekwenza:

```txt
RTK -> Caveman
```

L-iffrankar ikkombinat huwa multiplikattiv, mhux addittiv:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Dak in-numru ta’ `78-95%` japplika meta kemm RTK kif ukoll Caveman jistgħu jnaqqsu l-istess payload tal-input/kuntest.
Il-modalità tal-output tar-rispons ta’ Caveman hija separata: meta tkun attivata, uża l-iffrankar tal-output ta’ Caveman stess (`65%`
bħala medja, `~75%` bħala ċ-ċifra ewlenija, medda ta’ `22-87%`). L-iffrankar totali fuq il-kontijiet jiddependi mit-taħlita tal-prompts/output tiegħek.

### Xi tfisser tassew "eliġibbli"

Il-medda ewlenija ta’ 15-95% hija reali, iżda tapplika biss għal kontenut **redundanti jew proliss** — linji
ta’ żbalji ripetuti, log tal-build li jirrepeti l-istess twissija bla waqfien, dump eċċessiv minn `grep`/qari ta’ fajl. Dan
**ma jfissirx** li kull talba tiffranka daqshekk.

Ivverifikat b’mod empiriku (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): eżekuzzjoni
`stacked` (RTK + Caveman) fuq blokka `tool_result` fil-format ta’ Anthropic li fiha 300 linja
identika ta’ żball ipproduċiet **iffrankar ta’ 95.93% fit-tokens / iffrankar ta’ 96.26% fil-karattri** — eżatt fil-medda
reklamata. Iżda meta l-istess pipeline jitħaddem fuq output normali u mhux redundanti tal-għodod (lista nadifa ta’ riżultati minn `grep`,
qari qasir ta’ fajl, test konversazzjonali ordinarju), jipproduċi b’mod korrett **iffrankar qrib iż-żero**, għaliex
ma jkun hemm xejn ripetittiv x’jitneħħa u `validateCompression()` (`validation.ts`) jirrifjuta li jibgħat
kitba mill-ġdid li tneħħi jew tibdel blokok tal-kodiċi, URLs, intestaturi, verżjonijiet, jew identifikaturi ta’ kostanti bl-ITTRI KBAR KOLLHA.

Din hija mġiba mistennija u sigura, mhux bug: sessjoni ta’ kodifikazzjoni li fil-biċċa l-kbira taqra/tfittex b’`grep` f’fajls nodfa se
tara ffrankar totali modest anki bil-kompressjoni attivata bis-sħiħ, filwaqt li sessjoni li tiltaqa’ ma’ loop li qed ifalli
jew linter proliss se tara l-medda sħiħa ta’ 78-95% fuq dak it-traffiku. Tużax il-perċentwal baxx
ta’ ffrankar aggregat ta’ sessjoni waħda bħala evidenza li l-kompressjoni hija kkonfigurata ħażin — l-ewwel iċċekkja jekk
l-output sottostanti tal-għodda kienx tassew redundanti.

---

## Viżwalizzazzjoni tal-Iffrankar tat-Tokens

```
Mingħajr kompressjoni: 47K tokens mibgħuta lil-LLM
B’Lite:                 40K tokens mibgħuta          (15% iffrankati — sigur, dejjem attiv)
Bi Standard:            33K tokens mibgħuta          (30% iffrankati — regoli tal-lingwaġġ Caveman)
B’Aggressive:           24K tokens mibgħuta          (50% iffrankati — antikwazzjoni + sommarizzazzjoni)
B’Ultra:                12K tokens mibgħuta          (75% iffrankati — żbir euristiku)
B’RTK:                  19K-5K tokens mibgħuta       (60-90% iffrankati fuq l-output tal-kmandi/għodod)
Bi Stacked:             10K-2.5K tokens mibgħuta     (medda eliġibbli ta’ 78-95% għal RTK+Caveman)
```

---

## Konfigurazzjoni

### Dashboard

Naviga lejn `Dashboard → Context & Cache`:

- **Caveman** — għażla tal-modalità, pakketti tal-lingwi, preview, u defaults globali
- **RTK** — preview tal-filtru tal-kmandi, settings tas-sigurtà ta’ RTK, u katalogu tal-filtri
- **Compression Combos** — pipelines tal-magni msemmija assenjati lil combos tar-routing
- **Auto-Trigger Threshold** — jattiva l-kompressjoni awtomatikament meta l-għadd tat-tokens jaqbeż il-limitu

### Override għal kull Combo

F’`Dashboard → Context & Cache → Compression Combos`, assenja combo tal-kompressjoni lil
combo tar-routing:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Dan jippermettilek tuża kompressjoni magħquda mal-providers b’xejn/tal-coding waqt li żżomm il-modalità
lite fuq abbonamenti mħallsa.

Din l-assenjazzjoni ta’ "Per-Combo Override" hija kontroll differenti mill-override tal-**routing-combo compression
mode** (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — l-iskema tal-field taċċetta wkoll
`rtk`, `stacked` u `omniglyph`) — dak l-override ma jagħżilx pipeline tal-compression-combo msemmi; sempliċement
jissettja l-field `compressionMode` li jiġi kkonsultat minn
`resolveCompressionPlan`. Jista’ jiġi ssettjat jew fuq il-combo card (`Dashboard → Combos`) jew, minn
#6760 ’il quddiem, għal kull combo tar-routing fil-lista "Assign to routing" fuq
`Dashboard → Context & Cache → Compression Combos`, eżatt ħdejn il-checkbox tal-assenjazzjoni tal-pipeline
ddokumentat hawn fuq. Iż-żewġ interfaces jippersistu permezz tal-istess endpoint
`PUT /api/combos/{id}`.

### Override għal kull talba

Ibgħat il-header tat-talba `x-omniroute-compression` biex tissostitwixxi l-pjan tal-kompressjoni għal talba waħda.
Għandu l-ogħla preċedenza — jegħleb l-override tal-combo tar-routing, il-profil attiv,
l-auto-trigger, u l-Default tal-panel. Valuri mhux magħrufa jiġu injorati (it-talba qatt ma tiġi rrifjutata) u
l-iswiċċ globali ewlieni xorta jikkontrolla kollox: meta l-kompressjoni tkun mitfija globalment, il-header ma jistax
jixgħelha. Valuri:

| Value         | Effect                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `off`         | L-ebda kompressjoni għal din it-talba.                                                                             |
| `default`     | Il-profil Default derivat mill-panel (jinjora l-profil attiv). Magni lossy jitħallew mitfija.                      |
| `safe`        | L-istess bħal meta l-header jitħalla barra.                                                                        |
| `allow-lossy` | Iżomm il-pjan tal-operatur għal din it-talba, inklużi s-sommarji, il-filtri tar-rilevanza, u r-rewrites tal-istil. |
| `engine:<id>` | Magna waħda meta tkun attivata, pereżempju `engine:rtk`. Dan huwa l-opt-in għal kull talba għal dik il-magna.      |
| `<combo>`     | Combo msemmi, imqabbel l-ewwel bl-isem (mingħajr distinzjoni bejn kapitali u żgħar), imbagħad bl-id.               |

Mingħajr `allow-lossy`, `engine:<id>`, jew combo msemmi, magni lossy ma jiġux applikati. Meta Default
lossy, auto-trigger, jew override tar-routing jiġi degradat, OmniRoute iżomm il-passi lossless rikonoxxuti
mill-pipeline stacked ikkonfigurat fl-ordni kkonfigurat. Jirrikorri għal
`session-dedup → lite` biss meta l-ebda pass lossless ikkonfigurat ma jibqa’ validu.

Il-preview **Effective pipeline** tal-panel Settings juri l-pjan ordinarju maħżun. Meta
auto-trigger ikun jista’ jaħdem, l-istess preview juri wkoll il-pipeline effettiv kundizzjonali tiegħu sabiex
ir-riżoluzzjoni tar-runtime tal-panel u dik mingħajr header jibqgħu allinjati.

Il-pjan applikat jintbagħat lura fil-header tar-rispons
`X-OmniRoute-Compression: <mode>; source=<source>`, fejn `<source>` huwa wieħed minn
`request-header`, `routing-override`, `active-profile`,
`auto-trigger`, `default`, jew `off`.

### API

```bash
# Ikseb is-settings tal-kompressjoni
curl http://localhost:20128/api/settings/compression

# Aġġorna s-settings tal-kompressjoni
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"defaultMode":"stacked","autoTriggerMode":"stacked","autoTriggerTokens":32000}'

# Uri preview ta’ payload speċifiku ta’ RTK/stacked
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# Elenka l-pakketti tal-filtri ta’ RTK
curl http://localhost:20128/api/context/rtk/filters

# Ittestja RTK direttament b’metadata fakultattiva tal-kmand
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## X'Jiġi Protett

Il-magna tal-kompressjoni **dejjem tippreserva:**

- ✅ Blokki tal-kodiċi (delimitati u inline)
- ✅ URLs u mogħdijiet tal-fajls
- ✅ Strutturi JSON u data strutturata
- ✅ Identifikaturi u tokens tekniċi protetti
- ✅ Espressjonijiet matematiċi
- ✅ Definizzjonijiet ta' sejħiet ta' għodod/funzjonijiet
- ✅ Prompts tas-sistema (fil-modalità lite)

L-irkupru tal-output mhux ipproċessat ta' RTK jaħbi ċwievet API komuni, bearer tokens, tokens ta' Slack, ċwievet ta' aċċess AWS,
passwords, tokens, u sigrieti qabel ma jiġi ppersistit xi ħaġa.

---

## Statistika tal-Kompressjoni

Kull talba kkompressata tinkludi statistika fil-logs tas-server:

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

## Pjan Direzzjonali tal-Fażijiet

| Fażi    | Modalitajiet                                                                                                                                                             | Status       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| Fażi 1  | Off, Lite                                                                                                                                                                | ✅ Rilaxxata |
| Fażi 2  | Standard, Aggressive, Ultra                                                                                                                                              | ✅ Rilaxxata |
| Fażi 3  | RTK, Stacked, Compression Combos                                                                                                                                         | ✅ Rilaxxata |
| Fażi 4  | Output Styles, SLM-tier Ultra, qafas ta' evalwazzjoni                                                                                                                    | ✅ Rilaxxata |
| Fażi 4C | Baġit tal-kuntest adattiv ("dial") — magna tal-komputazzjoni + API (`contextBudget` fuq `PUT /api/settings/compression`) + kontrolli tal-modalità/politika fid-dashboard | ✅ Rilaxxata |

---

## Ringrazzjamenti

Ir-regoli tal-kompressjoni tal-modalità Standard huma ispirati minn **[Caveman](https://github.com/JuliusBrussee/caveman)** ta' **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — il-proġett virali "għaliex tuża ħafna tokens meta ftit tokens jagħmlu x-xogħol". Caveman jirrapporta `~75%` inqas tokens tal-output, iffrankar medju ta' `65%` fl-output tal-benchmarks, firxa ta' output ta' `22-87%`, u għodda ta' kompressjoni tal-input ta' `~46%`.

Il-modalità RTK hija ispirata minn **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** ta' **[RTK AI](https://github.com/rtk-ai)** — il-proġett ta' prestazzjoni għolja għall-kompressjoni tal-output tal-kmandi għat-terminal, builds, tests, git, u l-iffiltrar tal-output tal-għodod. RTK jirrapporta ffrankar ta' `60-90%`, bis-sessjoni ta' eżempju fir-README tiegħu turi ffrankar ta' `~80%`.

---

## Sistemi Avvanzati ta' Kompressjoni

Lil hinn mis-7 modi deskritti hawn fuq (is-sors jaċċetta wkoll il-modi `codex-responses` u
`omniglyph`, li din il-gwida ma tkoprix), it-taqsimiet ta' hawn taħt ikopru karatteristiċi
li jaħdmu ġewwa jew flimkien ma' dawk il-modi: Tool Result Compression u Progressive Aging
huma l-passi 1 u 2 tal-magna aggressiva (il-modalità Aggressive u pass `aggressive` ta'
pipeline f'munzelli), l-Istacked Pipeline huwa l-mod kif taħdem il-modalità Stacked,
Cache-Aware Compression tbaxxi `aggressive` u `ultra` għal `standard` għall-fornituri tal-
caching waqt li l-kompressjoni tkun mixgħula, u Caveman Output Mode u Output Styles huma
struzzjonijiet tas-system prompt li jridu jiġu attivati, mitfija b'mod awtomatiku, li jsawru
l-output tal-mudell minflok jikkompressaw it-talba.

### Kompressjoni Konxja mill-Cache

Xi fornituri (bħal Anthropic bil-prompt caching) jappoġġjaw **prompt caching**,
li jippermettilhom jaħżnu partijiet mill-prompt biex inaqqsu l-ispejjeż u l-latency. Meta
l-caching ikun attivat, kompressjoni aggressiva tista' fil-fatt **tagħmel il-prestazzjoni
agħar** għax tibdel it-tokens fil-cache, u b'hekk tinvalida l-cache.

Il-modulu `cachingAware.ts` isolvi dan billi **jidentifika l-kuntest tal-caching** u
**jaġġusta l-istrateġija tal-kompressjoni** skont dan.

#### Kif jaħdem

1. **Jidentifika l-kuntest tal-caching** — Jiskennja l-body tat-talba għal markers `cache_control`
2. **Jidentifika l-fornituri tal-caching** — Jiċċekkja jekk il-fornitur fil-mira jappoġġjax il-caching
3. **Jaġġusta l-istrateġija** — Ibaxxi `aggressive`/`ultra` għal `standard` għall-fornituri tal-caching
4. **Jaqbeż is-system prompt** — Is-system prompts normalment ikunu fil-cache, għalhekk ma tikkompressahomx

Il-helper tal-istrateġija jirritorna wkoll flag `deterministicOnly`, iżda l-plan builder
jikkonsma biss l-istrateġija — bħalissa xejn downstream ma jaqra l-flag.

#### Eżempju ta' kodiċi

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Marker tal-cache
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Meta għandek tużaha

Il-kompressjoni konxja mill-cache hija **dejjem mixgħula** — m'hemmx bżonn ta'
konfigurazzjoni. Taħdem kull meta l-kompressjoni tkun mixgħula u l-fornitur fil-mira
jappoġġja l-prompt caching (Anthropic, OpenAI, eċċ.); markers `cache_control` espliċiti
mhumiex meħtieġa — fornitur tal-caching waħdu jattiva t-tnaqqis, u l-markers waħedhom qatt ma
jagħmlu dan (l-identifikazzjoni tal-markers tintuża għat-telemetrija tal-cache, mhux għad-
deċiżjoni tal-istrateġija).

OpenRouter jgħodd bħala fornitur tal-caching biss għall-mudelli `anthropic/*`: it-talbiet
ta' Claude Code iżommu l-breakpoints tagħhom `cache_control` (massimu ta' 4) u l-guard
jipproteġi l-prefiss, filwaqt li kull familja oħra ta' OpenRouter (`openai/`, `google/`,
`qwen/`, …) tibqa' stripped u mingħajr guard.

#### Stabbiltà tal-prefiss (rolling breakpoints)

Fornitur jaqbel ma' prefiss cached skond il-kontenut, mhux skond fejn il-punt ta' waqfien ipoġġi — iżda l-punt ta' waqfien jiddeċiedi liema prefiss jiġi cache** fil-livelli kollha** . Meta klijent iċċaqlaq il-punt ta 'waqfien tiegħu kull dawra (il-Kodiċi Claude jimmarka t-tieni għall-aħħar messaġġ), trasformazzjoni li ġġib ruħha b'mod differenti fuq blokka mmarkata tipproduċi korp li l-messaġġi bikrija tiegħu jinbidlu hekk kif il-markatur javvanza. Il-fornitur imbagħad jaqbel biss sa l-aħħar breakpoint li għadu jaqbel ma — normalment is-sistema tħeġġeġ — u terġa 'tikkont kollox wara.

Il-kompressjoni għalhekk trid tibqa' a** funzjoni pura tal-kontenut** : `cache_control` hija metadata li tinġarr mhux mittiefsa, qatt raġuni biex taqbeż blokk. Dik ir-regola torbot il-magni għal kull messaġġ; `session-dedup` (kontenut diġà mibgħut din is-sessjoni), `read-lifecycle` (biss wara li read/write aktar tard imiss l-istess triq) u tixjiħ progressiv (distanza tad-dawran) mhumiex funzjonijiet tal-messaġġ biss, u huwa għalhekk li dawk ids huma barra l-whitelist deterministiku tal-memo (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` jikkompressa `tool_result` immarkat eżattament bħal wieħed mhux immarkat għal din ir-raġuni (rigressjoni: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), u ż-żona live (`liveZone.ts`) tinforza l-istess regola livell wieħed 'il fuq billi tuża mill-ġdid prefiss iffriżat, byte-stabbli u tispiċċa biss il-markaturi tat-talba kurrenti.

### Tixjiħ Progressiv

Konversazzjonijiet twal jakkumulaw ħafna turns ta' messaġġi, iżda t-turns aktar qodma jsiru
inqas rilevanti. Il-modulu `progressiveAging.ts` **jiddegrada l-messaġġi skont id-distanza
tat-turn** (id-distanza titkejjel mit-tmiem tal-konversazzjoni). Bid-defaults fornuti
(`verbatim: 2, light: 2, moderate: 3`):

- **L-aħħar 2 turns (distanza ≤ 2)**: Jinżammu verbatim
- **Distanza 3**: Kompressjoni Caveman (it-tneħħija tal-kliem żejjed)
- **Distanza 4+**: Il-messaġġi tal-assistent jiġu miġbura fil-qosor; il-messaġġi tal-utent
  jitnaqqsu għall-ewwel linja tagħhom, b'massimu ta' 120 karattru; ir-rwoli l-oħra ma
  jintmessux. Is-system prompts, il-messaġġi li diġà ġew imkabbra u l-aħħar messaġġ tal-utent
  dejjem jinżammu verbatim irrispettivament mid-distanza. Xejn ma jitneħħa għal kollox, u
  il-medda `light` ma tintlaħaqx bid-defaults fornuti (`light` huwa daqs `verbatim`).

#### Eżempju ta' kodiċi

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 turns oħra ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // l-aħħar 3 turns: verbatim
  light: 8, // distanza <= 8: kompressjoni ħafifa
  moderate: 20, // distanza <= 20: kompressjoni caveman
  fullSummary: 5, // meħtieġ mit-tip, iżda ma jinqara mill-kodiċi tal-medda
  // distanza > 20: miġbur fil-qosor (assistant) / tinżamm l-ewwel linja (user)
});

// saved = in-numru ta' tokens iffrankati
```

#### Meta għandek tużaha

It-tixjiħ progressiv huwa **dejjem mixgħul** għall-modalità `aggressive` — huwa l-pass 2
ta' `compressAggressive()`. Il-modalità Ultra ma tħaddmux. Huwa partikolarment effettiv
għal:

- Sessjonijiet ta' programmar li jdumu fit-tul
- Konversazzjonijiet ta' diversi jiem
- Flussi tax-xogħol aġentiċi b'ħafna sejħiet ta' għodod

### Modalità tal-Output Caveman

Il-modalità tal-output Caveman iżżid **struzzjonijiet tas-system prompt** li jitolbu lill-
mudell innifsu output konċiż — il-livell `lite` jitlob tweġibiet konċiżi li jżommu sentenzi
sħaħ, `full` jitolbu "jirrispondi b'mod qasir bħal caveman intelliġenti", u `ultra` jitlob
output telegrafiku; l-istruzzjonijiet jitolbu biss, u ma jistgħux jiggarantixxuh. It-talbiet
jirċevuhom permezz ta' `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`):
`open-sse/handlers/chatCore.ts` l-ewwel isolvi l-għażla permezz tal-back-compat shim
(`resolveOutputStyleSelection()` f'
`open-sse/services/compression/outputStyles/backCompat.ts`), li, sakemm
`outputStyles` ikun vojt, jimmappa `cavemanOutputMode` attivat għall-output style
`terse-prose` fl-`cavemanOutputMode.intensity` tiegħu (ara Back-compat hawn taħt); għażla
mhux vojta ta' `outputStyles` tintuża kif inhi, u `cavemanOutputMode.enabled` u
`intensity` imbagħad ma jkollhom l-ebda effett, filwaqt li t-toggle `autoClarity` tiegħu
xorta japplika. `outputMode.ts` iżomm it-testi tal-istruzzjonijiet
(`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), il-bypass tal-kontenut u l-helper tal-pożizzjonament
li juża l-injezzjoni; l-injector tiegħu stess `applyCavemanOutputMode()` m'għandu l-ebda
sejjieħ fil-produzzjoni.

#### Kif jaħdem

Din il-modalità ma tikkompressax l-input. Hija żżid blokku ta’ istruzzjonijiet mal-prompt tas-sistema
(ara Kif taħdem l-injezzjoni hawn taħt), u kwalunkwe modalità ta’ kompressjoni tal-input magħżula għat-talba
xorta titħaddem wara, fuq il-korp li issa jġorr il-blokk. Qabel il-klawżola tal-konfini kondiviżi li tintemm biha kull livell,
il-livell Ingliż `full` jaqra:

> "Wieġeb b’mod qasir bħal bniedem tal-għerien intelliġenti. Neħħi l-artikli (a/an/the), il-kliem żejjed (just/really/basically/actually/simply), il-kortesiji u l-espressjonijiet ta’ inċertezza. Frammenti huma tajbin. Uża sinonimi qosra (big mhux extensive, fix mhux implement). Żomm is-sustanza teknika kollha, il-kodiċi, l-iżbalji, il-URLs u l-identifikaturi eżatti."

Dan jaħdem b’mod partikolarment tajjeb għal:

- Ġenerazzjoni tal-kodiċi (output iqsar = inqas tokens)
- Mistoqsijiet u tweġibiet ta’ malajr (m’hemmx bżonn ta’ spjegazzjonijiet elaborati)
- Ipproċessar f’lottijiet (massimizza l-throughput)

#### Meta tużaha

Il-modalità tal-output caveman hija **opt-in**. Bil-kompressjoni mixgħula (`enabled: true`, it-toggle
ewlieni fil-paġna Compression Settings), ixgħelha b’`cavemanOutputMode.enabled`; `intensity`
tagħżel `lite`, `full` jew `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

It-toggle **Output Mode** ta’ kombinazzjoni ta’ kompressjoni (`outputMode`, il-livell f’`outputModeIntensity`)
jistabbilixxi l-istess swiċċ għat-talbiet li tapplika għalihom dik il-kombinazzjoni, u l-għodda MCP
`omniroute_set_compression_engine` tiktbu permezz tal-argument boolean `outputMode`. Għażla mhux vojta ta’ `outputStyles`
tieħu preċedenza fuq dan is-swiċċ. Fid-dashboard, l-attivazzjoni tal-istil tal-output **Terse prose** tinjetta l-istess blokku (ara Output
Styles hawn taħt).

### Output Styles (katalgu)

Il-modalità tal-output caveman ta’ hawn fuq hija l-**mogħdija legacy ta’ stil wieħed**. Il-Fażi 4 ġeneralizzatha
f’katalgu ta’ stili tal-output kompożabbli: `OUTPUT_STYLE_CATALOG` f’
`open-sse/services/compression/outputStyles/catalog.ts`. Kull stil huwa istruzzjoni fil-prompt tas-sistema
li titlob lill-mudell innifsu għal output irħas; l-istili jistgħu jiġu attivati flimkien u jiġu injettati fl-ordni tal-katalgu.

| Stil                                        | `id`            | X’jagħmel                                                                                                                                                                                                                                                              | Lingwi tal-istruzzjonijiet                    |
| ------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Proża qasira                                | `terse-prose`   | Neħħi l-kliem żejjed/l-artikli/l-espressjonijiet ta’ inċertezza; żomm is-sustanza teknika eżatta. L-istess test bħall-modalità legacy tal-output caveman (irreferenzjat, mhux miktub mill-ġdid).                                                                       | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Inqas kodiċi                                | `less-code`     | Sellum YAGNI: l-iżgħar bidla li taħdem, mingħajr astrazzjonijiet mhux mitluba.                                                                                                                                                                                         | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ponytail (żviluppatur anzjan għażżien)      | `ponytail`      | "L-aħjar kodiċi huwa l-kodiċi li qatt ma nkiteb": uża mill-ġdid > ikteb mill-ġdid, il-kawża ewlenija > is-sintomu, l-iqsar diff li jaħdem.                                                                                                                             | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Għandi l-ADHD (azzjoni l-ewwel)             | `i-have-adhd`   | L-azzjoni l-ewwel (kmand/mogħdija/snippet qabel il-proża), passi numerati u limitati, PASS WIEĦED konkret li jmiss, mingħajr preambolu/riassunt/konklużjonijiet. Adattat minn [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                       | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtru tal-UI antislop                      | `antislop-ui`   | Kull teknika viżiva trid tgħaddi minn test tal-iskop (ġerarkija, identità, leġġibbiltà); l-ebda gradients/glass/glow default, paletta limitata, l-ebda tqassim ta’ mudell. Iż-żewġ stili antislop iżidu konfini kontra kontrolli mejta u pretensjonijiet iffabbrikati. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtru antislop għall-kopja u għall-bniedem | `antislop-copy` | Kopja speċifika (l-ebda em dash, CTAs ġeneriċi, buzzwords, konklużjonijiet ta’ chatbot jew fatti ivvintati) flimkien ma’ regoli għan-nies: kuntrast WCAG AA, focus viżibbli, aċċess bit-tastiera, stati vojta/tagħbija/żball, u reflow fuq il-mobile.                  | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| CJK qasir (文言)                            | `terse-cjk`     | Tweġiba `full`/`ultra` biċ-Ċiniż Klassiku (文言); `lite` jitlob biss tweġibiet qosra mingħajr kliem funzjonali, kortesiji jew tiżjin.                                                                                                                                  | zh (ristrett għal-locale, ara hawn taħt)      |

Kull stil jiġi bi tliet livelli ta’ intensità — `lite`, `full`, `ultra` — u kull livell
jispiċċa bil-klawżola tal-konfini kondiviżi (`SHARED_BOUNDARIES` f’`outputMode.ts`), li
żżomm il-blokki tal-kodiċi, il-mogħdijiet tal-fajls, il-kmandi, l-iżbalji u l-URLs eżatti.
It-testi tal-livelli `terse-prose` u `terse-cjk` iżidu l-identifikaturi ma’ dik il-lista.

`terse-cjk` huwa ristrett għal-locale `zh` f’żewġ postijiet. Il-paġna Compression Settings turi
r-ringiela tiegħu biss meta l-lingwa tal-UI tad-dashboard tkun Ċiniża (`zh-CN` jew `zh-TW`), u
`applyOutputStyles()` tinjettah biss meta l-lingwa riżolta tat-talba (ara L-għażla tal-lingwa hawn taħt) tkun `zh`. Il-ħabi tar-ringiela ma jneħħix għażla `terse-cjk` issejvjata:
l-API tas-settings taċċetta kwalunkwe stil id, u l-issejvjar ta’ stili oħra fil-paġna jżommu. Fil-ħin tat-talba,
il-kontroll tal-lingwa ta’ `applyOutputStyles()` huwa l-uniku kontroll tal-locale.

#### Kif taħdem l-injezzjoni

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) jirriżolvi
l-għażla mal-katalgu (ids mhux magħrufa u stili li ma jaqblux mal-locale
jitneħħew, u qatt ma jitqiesu bħala żball; għażla li ma tirriżolvi għall-ebda stil tħalli l-korp
mhux mibdul, u tinqabeż bħala `no_styles`), jikkonkatenja l-istruzzjonijiet magħżula skont l-ordni
tal-katalgu,
iżid il-klawżola tal-limiti **darba biss** (flimkien mal-klawżola tas-sikurezza, `SAFETY_BOUNDARIES` jew it-
traduzzjoni tagħha, meta jintgħażel `less-code` jew `ponytail`), u jibda l-blokka b'
markatur wieħed tal-idempotenza (`[OmniRoute Output Styles]`), biex b'hekk applikazzjoni mill-ġdid ma tagħmel xejn. Meta
l-lingwa riżolta (ara l-Għażla tal-lingwa hawn taħt) ikollha traduzzjoni, tiddaħħal l-
istruzzjoni lokalizzata minflok dik bl-Ingliż.

Il-kontroll tal-idempotenza jibda qabel il-bypass tal-kontenut. Jekk il-markatur `[OmniRoute Output Styles]` diġà jidher fil-qasam `system` tal-ogħla livell, messaġġ tas-sistema b'kontenut ta' string, jew il-qasam Rispons `instructions` għall-format ta' talba korrispondenti, il-korp jitħalla mhux mibdul bħala `already_applied`. Il-** Bypass ta' Ċarezza Awtomatika** toggle (`cavemanOutputMode.autoClarity`, on by default) jiċċekkja t-test tal-utent uman għas-sigurtà, azzjoni irriversibbli, kjarifika jew kliem prinċipali sensittivi għall-ordni. Taqbeż it-tweġibiet tal-assistent, l-output tal-għodda, u s-segmenti `<system-reminder>` tal-arness fit-test tal-utent. It-test oriġinali tat-tfakkira għadu jilħaq il-mudell. B'mod awtomatiku l-aħħar test uman jiddeċiedi fuq kull dawra. `cavemanOutputMode.cacheStableDecision` mixgħul (off awtomatikament; issettjah permezz ta `PUT /api/settings/compression`), talba li l-mira tagħha tappoġġja l-caching fil-pront jew li ġġorr markatur tal-cache tħalli lill-ewwel pront uman jistabbilixxi l-għażla għall-konversazzjoni. Test aktar tard iħeġġeġ imbagħad żomm l-istess prefiss tas-sistema u l-konfini tas-sigurtà eżistenti tal-istil. It-tifi ta' Ċarezza Awtomatika taqbeż il-kontroll tal-keyword. It-talbiet li jġorru l-midja għadhom jaqbżu l-injezzjoni tal-istil biex jippreservaw l-ert multimodali.

Meta l-bypass iħalli dawra b'messaġġi, `placeSystemInstruction()` juża l-ewwel post li jaqbel:

1. Messaġġ tas-sistema fil-bidu b'kontenut ta' string: il-blokka tiżdied wara t-test tiegħu.
2. Il-field `system` tal-ogħla livell: il-blokka tiżdied wara t-test ta' string, jew
   tiżdied bħala blokka ta' test ġdida ma' array ta' blokok tal-kontenut.
3. L-ewwel messaġġ tas-sistema sussegwenti b'kontenut ta' string: il-blokka tiżdied wara t-
   test tiegħu.
4. Talba ta' Messaġġi Claude cacheable mingħajr pront tas-sistema, `cacheStableDecision` attivat: il-qasam ġdid `system` tal-ogħla livell iżomm il-blokk fil-prefiss.
5. Talba ta' Tlestija ta' Chat li tista' tintlaħaq fil-cache mingħajr pront tas-sistema, bi `cacheStableDecision` attivat: messaġġ ewlieni tas-sistema jżomm il-blokk fl-istess pożizzjoni.
6. Inkella ehmeż messaġġ tas-sistema ta' wara. Claude translation jimmaniġġaha skont il-politika ta' dawran tas-sistema tar-rotta.

Għal korp Responses, Auto-Clarity jiċċekkja l-istring `input` jew l-utent uman idawwar f'firxa `input`. Il-blokka hija mehmuża mal-sekwenza `instructions`, jew issir `instructions` jekk il-korp iġorr `input` u m'għandux spag `instructions`. Korp la string `instructions` field u lanqas string jew array `input` jitħalla mhux mibdul u maqbuż bħala `no_messages`.

#### Kif tattivah

Fid-dashboard: **Kuntest tal-Kompressjoni → Settings tal-Kompressjoni**
(`/dashboard/context/settings`), fit-taqsima tal-istili tal-output: ringiela waħda għal kull stil b'toggle mixgħul/mitfi
u selettur tal-livell. L-istili jiddaħħlu waqt li l-kompressjoni nnifisha tkun mixgħula (it-toggle
ewlieni tal-paġna, `enabled`). It-toggle **Qbiż Awtomatiku għall-Kjarezza** jinsab fil-paġna **Caveman**
(`/dashboard/context/caveman`), fil-card **Modalità tal-Output** tagħha. B'mod programmatiku, il-
konfigurazzjoni tal-kompressjoni tippersisti l-għażla bħala:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Kompatibbiltà b'lura: waqt li `outputStyles` ikun vojt, is-setting legat `cavemanOutputMode.enabled`
jiġi mmappjat għal `terse-prose` f'`cavemanOutputMode.intensity`. Imbagħad il-blokka tibda
bil-markatur `[OmniRoute Output Styles]`, filwaqt li l-injettur legat `applyCavemanOutputMode()`
kien idaħħal `[OmniRoute Caveman Output Mode]`. Taħt il-markatur, it-test jaqbel mal-
inseriment legat f'en, pt-BR, es, de, fr, it, ru, id u vi; f'ja u zh fih
spazju żejjed wieħed qabel il-klawżola tal-limiti. `terse-prose` jiġi tradott għal pt-BR, es, de,
fr, it, ru, zh, ja, id u vi, għalhekk talba li l-lingwa riżolta tagħha tkun `hu` tirċievi t-
test bl-Ingliż fejn l-injettur legat kien juża dak bl-Ungeriż.

Għażla tal-lingwa stil output (`resolveOutputStyleLanguage()` `outputStyles/apply.ts`): bi `languageConfig.enabled` mixgħul, `autoDetect` jieħu kampjuni tat-test tal-utent uman minn `messages` jew Responses `input` u jħaddem id-ditekter tal-lingwa tal-magna Caveman (`detectCompressionLanguage()`). Taqra l-aħħar utent li jġorr it-test fil-pront, jew l-ewwel wieħed fuq talba cacheable meta `cavemanOutputMode.cacheStableDecision` ikun mixgħul. Id-ditekter jirritorna `zh` għal test b'karattri Han u l-ebda kana; inkella jirritorna liema minn `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` u `id` għandu l-aktar ħjiel taqbila, u `en` meta l-ebda jaqbel — test li ma jistax jikklassifika gets English, qatt `defaultLanguage` l-istil huwa `vi` qatt misjub `vi`. Meta t-talba ma jkollha l-ebda test tal-utent uman, jew `autoDetect` off, japplika `defaultLanguage`, imbagħad bl-Ingliż. `languageConfig.enabled` off, il-lingwa hija l-Ingliż — sakemm ma tapplikax combo ta' kompressjoni għat-talba (combo assenjat lill-combo tar-routing tar-rikjesta, jew il-combo ta' kompressjoni default chatCore jaqa' lura għal għall-pipeline stacked inkorporat): l-applikazzjoni ta' combo tixgħel `languageConfig.enabled` għal dik it-talba u tistabbilixxi `defaultLanguage` mill-combo tal-lingwa jekk tkun il-valur tal-combo. pakketti, inkella l-ewwel pakkett tal-combo, li default `en`), filwaqt li l `autoDetect` issejvjat (on awtomatikament) għadu japplika. Il-magna tal-input Caveman tagħżel il-lingwa tal-pakkett tar-regoli tagħha b'mod differenti — għal kull parti tat-test u, bl-awto-detect mitfi, gated fuq `enabledPacks`.

Il-matriċi tal-istili × lingwi hija ddefinita minn
`tests/unit/compression/output-styles-i18n-matrix.test.ts`: kull stil tal-katalgu jeħtieġ
entrata f'`BASELINE_LANGUAGES` tat-test; stil li mhuwiex ikkontrollat mil-locale għandu jkollu
traduzzjoni pt-BR (l-`terse-cjk`, li huwa kkontrollat mil-locale, huwa eżentat minn din ir-regola) sakemm ma jkunx
elenkat f'`KNOWN_ENGLISH_ONLY`, li jista' jkun fih biss stili mingħajr traduzzjonijiet
xejn — stil elenkat li għandu kwalunkwe traduzzjoni jikkawża li t-test ifalli; u stil ifalli t-test meta
jitlef lingwa li l-entrata tiegħu f'`BASELINE_LANGUAGES` telenka. Biex iżżid stil, ara
[EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Kompressjoni tar-Riżultati tal-Għodod

`compressToolResult()` f'`open-sse/services/compression/toolResultCompressor.ts`
jikkompressa t-test tar-riżultati tal-għodod b'**5 strateġiji**. Jipprova dawn fl-ordni, u l-ewwel strateġija attivata li l-kontroll tagħha taqbel mal-kontenut tiddetermina r-riżultat:

1. **`fileContent`**: kontenut ta' 3 linji jew aktar li fih mill-inqas linja waħda li, mingħajr
   ma jingħadd l-ispazju inizjali, tibda b'`import `, `export `, `function `, `class `,
   `const `, `let `, `var ` jew `return ` (il-kelma prinċipali flimkien ma' spazju), jew b'`if`,
   `for` jew `while` segwiti minn `(` jew ` (`; iżomm l-ewwel 20 u l-aħħar 5 linji tiegħu, u
   jimmarka l-parti mneħħija tan-nofs.
2. **`grepSearch`**: kontenut b'mill-inqas linja waħda tal-forma `<path>:<digits>:`,
   fejn it-test qabel l-ewwel kolon ma fih l-ebda spazju vojt, iżomm biss dawk il-linji,
   sa massimu ta' 30, segwiti minn għadd ta' kwalunkwe qbil addizzjonali u l-lista tal-fajls
   li nqabblu; kull linja oħra titneħħa. Linja waħda bħal din hija biżżejjed biex tiskatta
   l-istrateġija, għalhekk linja ta' log li tibda b'timbru taż-żmien bħal `12:30:45` tgħodd ukoll.
3. **`shellOutput`**: output li fih sekwenza ANSI CSI (`ESC[` segwita minn ċifri jew
   punti u virgoli u mbagħad ittra, bħal fil-kodiċijiet tal-kulur) jew `$` segwit minn spazju vojt
   kullimkien fit-test jitneħħewlu dawk is-sekwenzi (escape oħra, bħal `ESC[?25l` jew sekwenza
   OSC tat-titlu tat-tieqa, jinżammu) u jżomm l-aħħar 50 linja tiegħu, filwaqt li linji ripetuti
   konsekuttivi jingħaqdu. Peress li dan il-kontroll isir qabel `json` u `errorMessage`,
   output JSON jew ta' żball li fih tali `$` qatt ma jasal għalihom waqt li `shellOutput` ikun mixgħul.
4. **`json`**: payload JSON ta' aktar minn 2,000 karattru li jibda b'`{` jew `[` (wara spazju vojt
   fakultattiv) u li jiġi analizzat jiġi miġbur fil-qosor: array b'aktar minn 7 oġġetti jżomm
   l-ewwel 5 u l-aħħar 2 oġġetti tiegħu u l-għadd totali tiegħu, filwaqt li oġġett iżomm l-ewwel 20
   ċavetta tiegħu, u kull valur ta' oġġett jew array imbejjet jiġi sostitwit b'placeholder
   `{…N keys}` (għal array, N huwa t-tul tiegħu) u markatur `_remaining_<N>_keys` li jgħodd iċ-ċwievet
   imneħħija wara l-ewwel 20. Il-valuri skalari jiġu kkupjati sħaħ, għalhekk oġġett b'20 ċavetta
   jew inqas mingħajr valuri mbejta jiġi biss ifformattjat mill-ġdid — wieħed minifikat jikseb
   karattri u jibqa' ma jinbidilx.
5. **`errorMessage`**: output li fih, kullimkien u bi kwalunkwe kombinazzjoni ta' ittri, `error:`,
   `error ` (il-kelma segwita minn spazju, bħal f'`no error found`), `[error]`,
   `exception:`, `exception `, `[exception]` jew `traceback` iżomm l-ewwel linja tiegħu,
   l-10 linji ta' wara u l-aħħar 3, b'markatur `… [N frames elided] …` f'post il-linji ta' bejniethom.
   Il-markatur jidher biss meta jkun hemm aktar minn 13-il linja wara l-ewwel linja, għalhekk output
   ta' żball b'14-il linja jew inqas ma jitqassarx (bi 12 jew 13-il linja l-aħħar 3 linji diġà miżmuma
   jerġgħu jidhru).

Wara li taqbel strateġija, anki waħda li ma tiffranka xejn, l-istrateġiji ta' wara ma jiġux ippruvati.
Meta l-istrateġija li taqbel ma tiffranka l-ebda token stmat (tul ÷ 4, imqarreb 'il fuq) —
pereżempju fajl li jidher qisu kodiċi b'25 linja jew inqas, jew array JSON ta' aktar minn 2,000
karattru b'7 oġġetti jew inqas — il-magna aggressiva żżomm ir-riżultat oriġinali tal-għodda:
iż-żewġ callers (`compressAggressive()` u `compressAnthropicToolResultBlock()`)
iżommu l-oriġinal meta `saved` ikun 0 jew inqas, filwaqt li `compressToolResult()` innifsu xorta
jirritorna l-output ta' dik l-istrateġija. Il-pass tar-riżultat tal-għodda mhuwiex l-aħħar kelma:
is-summarizer ta' fallback tal-magna xorta jista' jqassar messaġġ `tool` jew `function` itwal minn
8,192 karattru (`maxTokensPerMessage`, 2,048, immultiplikat b'4).

#### Meta tużah

Il-kompressjoni tar-riżultati tal-għodod hija l-pass 1 tal-magna aggressiva (`compressAggressive()` f'`open-sse/services/compression/aggressive.ts`), għalhekk taħdem fil-modalità Aggressive u f'pass `aggressive` ta' pipeline b'saffi. Tikkompressa messaġġi OpenAI-shape `tool` u `function` u t-test ġewwa blokok Anthropic `tool_result`. Kull strateġija għandha swiċċ tagħha taħt `aggressive.toolStrategies`, kollha attivati b'mod awtomatiku. Fid-dashboard, is-swiċċijiet jinsabu fil-paġna Caveman, fil-veduta **Advanced**, waqt li l-kompressjoni tkun mixgħula u l-modalità awtomatika tkun Aggressive.

### Pipeline b'Saffi

Il-modalità b'saffi tħaddem **magni multipli f'sekwenza** — normalment RTK l-ewwel
(60-90% iffrankar fuq l-output tal-għodod), imbagħad Caveman fuq it-test li jifdal (madwar 46%
iffrankar tal-input). Flimkien, dan jagħti **firxa eliġibbli ta' 78-95%** (ara l-Matematika tal-Iffrankar Upstream
hawn fuq): `1 - (1 - 0.60..0.90) × (1 - 0.46)` tagħti medja ta' ≈89%.

#### Kif taħdem

```
Input (1000 tokens)
  → RTK (filtru konxju mill-kmandi) → 200 tokens
    → Caveman (tneħħija tal-mili) → 108 tokens
  → Output (108 tokens, ~89% iffrankar)
```

#### Meta tużah

Uża l-modalità b'saffi għal:

- Flussi tax-xogħol tqal fl-għodod (kodifikazzjoni aġentika, riċerka)
- Ipproċessar ta' lottijiet sensittiv għall-ispiża
- Meta teħtieġ l-akbar iffrankar possibbli fit-tokens

Pipelines b'saffi jiġu kkonfigurati permezz tas-setting globali tal-kompressjoni `stackedPipeline`,
jew permezz ta' kombinazzjoni ta' kompressjoni msemmija assenjata lil kombinazzjoni ta' routing (ara
Per-Combo Override hawn fuq) — mhux permezz ta' `modePack` ta' kombinazzjoni awtomatika (dak il-qasam
jerġa' jiżen biss l-għażla tal-mudell tal-kombinazzjoni awtomatika, u `stacked` mhuwiex isem validu ta' pack).

---

## Sostituzzjonijiet tal-Kombinazzjoni għall-Kompressjoni

Tista’ tissostitwixxi l-modalità globali tal-kompressjoni **għal kull kombinazzjoni** biex tirfina l-imġiba
għal każijiet ta’ użu differenti:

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

Dan huwa utli għal:

- **Kombinazzjonijiet għall-ipprogrammar**: Uża l-modalità `aggressive` għal sessjonijiet twal
- **Kombinazzjonijiet ta’ mistoqsijiet u tweġibiet ta’ malajr**: Uża l-modalità `lite` għal tweġibiet veloċi
- **Kombinazzjonijiet b’użu intensiv tal-għodod**: Uża l-modalità `stacked` għall-iffrankar massimu
- **Kombinazzjonijiet għall-produzzjoni**: ħalli s-sostituzzjoni diżattivata għall-fornituri li jużaw il-cache — l-aġġustament
  konxju tal-cache li jkun dejjem attiv ibaxxi `aggressive`/`ultra` għal `standard` awtomatikament
  (ma hemm l-ebda modalità `cache-aware` li tista’ tintgħażel)

---

## Ara Wkoll

- [Konfigurazzjoni tal-Ambjent](../reference/ENVIRONMENT.md) — Varjabbli tal-ambjent tal-kompressjoni
- [Gwida tal-Arkitettura](../architecture/ARCHITECTURE.md) — Dettalji interni tal-pipeline tal-kompressjoni
- [Gwida għall-Utent](../guides/USER_GUIDE.md) — Kif tibda tuża l-kompressjoni
- [Kompressjoni RTK](./RTK_COMPRESSION.md) — Filtri RTK, mudell ta’ fiduċja, portal ta’ verifika, irkupru tal-output mhux ipproċessat
- [Magni tal-Kompressjoni](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, APIs, MCP, dashboard
- [Format tar-Regoli tal-Kompressjoni](./COMPRESSION_RULES_FORMAT.md) — Format tal-pakkett ta’ regoli JSON
- [Pakketti Lingwistiċi tal-Kompressjoni](./COMPRESSION_LANGUAGE_PACKS.md) — Regoli Caveman speċifiċi għal-lingwa
