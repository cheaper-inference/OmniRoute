# Compression Engines (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute'i tihendus põhineb mootorilepingutel. Režiim võib käitada otse üht mootorit
(`caveman` või `rtk`) või deterministlikku virnastatud konveierit, mis käivitab järjest mitu mootorit.

## Režiimid

| Režiim       | Mootori tee                                                                              | Kavandatud sisend                                       |
| ------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `off`        | puudub                                                                                   | Täpne viiba säilitamine                                 |
| `lite`       | Caveman lite helpers                                                                     | Madala riskiga alati sisse lülitatud puhastus           |
| `standard`   | Caveman                                                                                  | Loomuliku keele viiba tihendamine                       |
| `aggressive` | Caveman + history/tool summarizers                                                       | Pikad vestlusseansid                                    |
| `ultra`      | Caveman + pruning helpers                                                                | Kontekstipiirangu taastamine                            |
| `rtk`        | RTK                                                                                      | Terminali, shelli, ehituse, testimise ja giti väljund   |
| `omniglyph`  | OmniGlyph                                                                                | Kontekst pildina natiivse pakkuja ühenduses             |
| `stacked`    | Torujuhe. Päringu vaikeseade on `session-dedup -> lite`. `rtk -> caveman` on valikuline. | Segatud tööriistalogid ja proosa, maksimaalne kokkuhoid |

### OmniGlyph tihendusprofiilid

`omniglyph` mootor (pakett `omniglyph`, 1.4.0+) aktsepteerib nimega semantilist profiili, mis on määratud
globaalselt `omniglyph.profile` kaudu tihendusseadetes või sammu kohta
virnastatud torujuhtme sammu konfiguratsioonis:

| Profiil       | Piir                                                                                                           |
| ------------- | -------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Vaikimisi. Poliitika, mida avaldatud kviitungid mõõtsid — pildisüsteem, tööriistade dokumendid ja tihe ajalugu |
| `balanced`    | Hoiab elava oleku natiivsena, kaitseb viimased 8 käiku, tihendab vanema suletud ajaloo                         |
| `coding-safe` | Hoiab autoriteedi, tööriistade skeemid ja elava tööriista väljundi natiivsena, kaitseb viimased 12 käiku       |
| `passthrough` | Marsruudib ilma teisendamata; mootor jäetakse vahele                                                           |

Profiil on **lagi, mitte põrand**: paketi `mergeCompressionProfileOptions`
keeldub lubamast kutsujal tühistada kahjumlikku rada, mille profiil sulges, nii et sammupõhine
`preserveSystemPrompt: false` ei saa uuesti lubada süsteemi tihendamist `coding-safe` all.

Selle koodibaasi põhjal mõõdetuna: `coding-safe` ja `balanced` tõstavad `minCompressChars` oma
maksimumini ning hoiavad süsteemi, tööriistade skeemid ja tööriistade tulemused natiivsena,
nii et seanss, mis pole veel ajalugu kogunud, peatub `below_min_chars` juures ja mootor ei teisenda midagi.
Seepärast on vaikimisi `aggressive`, mitte kõige turvalisem profiil.

Pakett lahendab oma mudeli ulatuse ja profiili oma keskkonna konfiguratsioonist.
OmniRoute ei delegeeri kunagi otsust: adapter kinnitab mudeli värava paketi
kõige piiravamale ulatusele, nii et hostkeskkonna seaded saavad lubatud nimekirja
ainult kitsendada, mitte kunagi laiendada seda kaugemale OmniRoute'i mõõdetud kviitungitest.

## Mootori register

Register asub `open-sse/services/compression/engines/registry.ts`. Mootorid paljastavad jagatud lepingu:

- `id`: stabiilne mootori ID, näiteks `caveman` või `rtk`
- `apply(text, config)`: virnastatud torujuhtmete kasutatav pärandkäitetee
- `compress(input, config)`: esmane täitmistee, mis tagastab teksti + statistika
- `getConfigSchema()`: tagastab kehtiva konfiguratsiooni JSON-skeemitaolise kuju
- `validateConfig(config)`: tagastab `{ valid, errors[] }`

Registreerimisel kasutatakse `registerCompressionEngine(engine)` (või täpsemate juhtumite puhul `registerEngine` ), mis kutsub enne nõustumist välja `assertValidEngine()` ja `validateConfig(defaultConfig)`. Mootori tööajal eemaldamiseks kasutage `unregisterCompressionEngine(id)`.

`strategySelector.ts` registreerib sisseehitatud mootorid enne kompressiooni käivitamist. See võimaldab eelvaatel, käitusaja tihendamisel, virnastatud režiimil, testidel ja tulevastel mootoritel kasutada sama täitmisteed.

### MCP kirjelduse tihendamine (seotud)

Eraldi register tihendab MCP tööriista kirjelduse metaandmeid registritasemel — vt `open-sse/mcp-server/descriptionCompressor.ts` ja [MCP-SERVER.md](../frameworks/MCP-SERVER.md). See kasutab Cavemani reegleid uuesti, kuid töötab tööriista metaandmetel, mitte ei taotle kasulikke koormusi.

### Täiendavad sisseehitatud mootorid

Lisaks Cavemanile, RTK ja LLMLingua-2 tarnib register mitmeid spetsiaalseid kadudeta / struktuurseid mootoreid (mida kasutavad virnastatud torujuhtmed, mänguväljak ja testid):

| Mootor              | Id               | Mida see teeb                                                                                                                                                                                                          |
| ------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                 | `ccr`            | Content-Compress-Retrieve (H4): asendab suured külgnevad tekstiplokid sisuaadressiga viidetega, nii et repeated/large plokid saadetakse üks kord ja seejärel viidatakse.                                               |
| pearuum             | `headroom`       | SmartCrusher (H3 + N5): homogeensete JSON-massiivi kasulike koormuste kadudeta tabelitihendamine veergukujuliseks `[N rows]` vormiks.                                                                                  |
| ionisaator          | `ionizer`        | Head/middle/tail rea proovivõtt väga suurte homogeensete plokkide jaoks, salvestades elideeritud keskosa CCR sisu adresseeritud viitena.                                                                               |
| session-dedup       | `session-dedup`  | Sisuadresseeritud pöördeülene deduplikatsioon (TokenMizerist inspireeritud): eemaldab sama seansi varasemates pööretes juba nähtud teksti.                                                                             |
| lugemise elutsükkel | `read-lifecycle` | Lubatud, vaikimisi välja lülitatud. Ahendab tööriista lugemise tulemuse lühikeseks stub-ks, kui rangelt hilisem Read/Write puudutab sama rada. Kaotatud ja semantiline: see kirjutab juba varem saadetud sõnumi ümber. |

**CCR otsimisprotokolli juhis (#8033):** Kui CCR asendab esimest korda päringus ploki ≥ 1, lisab mootor ühe idempotentse `system` -teate (mis juhib `[CCR protocol]` valvurit), õpetades helistajale markerit → tööriista lepingut: mida tähendab `[CCR retrieve hash=<24hex> chars=N]` marker, et räsi tuleb sõna-sõnalt kopeerida (kõik 24 hexb-i põhjust ei leitud" jätab vahele) ja — `[dedup:ref sha=...]` marker tähendab "ajalukku tagasivaatamist", mitte "tööriista kutsumist". Märkus süstitakse** ainult siis, kui helistaja reklaamitud `tools[]` tõestab, et see võib tegelikult jõuda `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — tavaline OpenAI-ga ühilduv helistaja ilma selle tööriistata ei saa kunagi käsku helistada millelegi, mida ta kätte ei saa. Idempotentsust jõustatakse, kui enne süstimist skannitakse sõnumite ajalugu valvuri jaoks, nii et mitme pöörde päringud (mis taasesitavad varasemaid sõnumeid) ei virna märget üks kord pöörde kohta.

### Asjakohasus

`compressToolResults` sammu seadistus on vaikimisi välja lülitatud. Selle kadudeta lubamise tulemuseks on ainult tekstipõhise OpenAI vestluse ja Anthropic tööriista tulemused, mis on vähemalt 1000 tähemärgi pikkused, võrreldes viimase tekstiga kasutajapöördega. See hoiab tulemused märgitud vigadena ja lähtekoodina näiva väljundi puutumata. Tühjad read, märgistuse pealkirjad, tekstisisene kood, piiratud koodiplokid ja read numbrite, teede, URLs, veaprefikside, virnaraamide või `key=value` paaridega jäetakse väljaspool märgieelarvet.

## Koopamees

Koopainimese režiim keskendub normaalse proosa semantilisele kondenseerumisele:

- säilitab piiratud koodiblokid, URLs, JSON, teed ja struktureeritud andmed; piiramata mitmerealine kood on kaitstud ainult siis, kui suurem osa selle ridu näeb välja nagu kood (`caveman.ts:241`)
- eemaldab täiteaine, riskimaandamise, korduva konteksti ja paljusõnalise sidefraasi
- toetab keeleteadlikke failireeglite pakette `open-sse/services/compression/rules/`
- jääb kättesaadavaks pärandrežiimide `standard`, `aggressive` ja `ultra` kaudu

Armatuurlaua pind on `Dashboard -> Context & Cache -> Caveman`.

Caveman ülesvoolu teatab `~75%` vähem väljundmärke, `65%` keskmist väljundsäästu `22-87%` -vahemiku võrdlusalustes ja `~46%` sisendi tihendamise tööriista. OmniRoute kasutab virnastatud prompt/context säästude dokumenteerimisel Cavemani sisendi numbrit; Koopainimese väljundrežiim jääb eraldi reageerimiskäitumise funktsiooniks.

## RTK

RTK režiim keskendub käsu- ja tööriistaväljundile:

- tuvastab väljundklassid, nagu `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go testid, TypeScript/Vite/Webpack järgud, ESLint, npm audit/installs, Docker logid, shell `find`/`grep`, virna jäljed ja üldised logid
- rakendab `open-sse/services/compression/engines/rtk/filters/` sisseehitatud JSON filtreid (loendamiseks käivitage `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` )
- toetab RTK-stiilis deklaratiivset konveieri: ANSI eemaldamine, asendamine, sobitamise väljundi lühis, strip/keep read, reapõhine kärpimine, head/tail/max-line kärpimine ja tühjaks jääv tagasiminek
- toetab usaldusvärseid projektifiltreid `.rtk/filters.json` ja globaalseid filtreid `DATA_DIR/rtk/filters.json` s
- eemaldab ANSI jadad, edenemismüra, korduvad read ja kasutu plaadi
- säilitab rakendatavad tõrked, hoiatused, kokkuvõtted, muudetud failid ja sabakonteksti
- säilitab jooksu tulemuste read (`VET_OK`, `exit code 0`, `SUCCESS`, oma `[rtk:...]` markerid) läbi rea etappide: varem oli kaitstud ainult `error`/`fail` stiilis diagnostika, seega ühele `warning:` reale vastav kaasamisloend kustutas ainsad tõendid selle kohta, et käitamine läbis
- käivitab filtri rea kustutamise etapid (`includePatterns` / `dropPatterns` / `collapsePatterns`) ainult siis, kui käsk on kinnitatud (detektori usaldusväärsus `>= 0.5` või filtri enda käsumuster on sobitatud), sest filtri valik langeb tagasi ka sisu regexidele ja üks sisu tabamus on usaldusväärsuse `0.25`: `cat README.md` tuli tagasi kui kaks `* bullet`, mis vastavad filtrile `git-branch`
- välistab tööriista tulemuse, mis ühendab faili kohta mitu faili (`--- path ---`, `=== path ===`, `<file path=...>`), nii et keskel olevad failid säilitavad oma päise ja sisu, selle asemel, et kaduda ühe terve blobi head/tail lõike taha
- võib valikuliselt säilitada redigeeritud töötlemata väljundi recovery/debugging jaoks autentitud haldusmarsruutide kaudu

Armatuurlaua pind on `Dashboard -> Context & Cache -> RTK`.

Kohandatud filtrite, usalduse, kontrollimise ja töötlemata väljundi taastamise tööandmed on saadaval [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream teatab `60-90%` säästudest käsu-väljundi tihendamiseks. Selle README näide näitab 30-minutilist Claude -koodi seanssi, mis kulgeb `~118,000` märkidelt `~23,900` või `79.7%` salvestatud.

## LLMLingua-2 (semantiline pügamine)

LLMLingua-2 režiim toimib** semantilise märgi pügamine** proosas, kasutades väikest ONNX märgiklassifikaatorit, mis täiendab reeglipõhiseid Cavemani ja RTK mootoreid:

- tihendab proosa ainult süsteemivälistes sõnumites; tarastatud koodiplokke ja muid säilinud konstruktsioone ei muudeta kunagi
- käivitab `@atjsh/llmlingua-2` taustaprogrammi (ONNX `@huggingface/transformers` kaudu ) töölõimes, nii et mudeli järeldus ei blokeeri kunagi päringu sündmuse tsüklit
- on** virnastatav** (`stackPriority` 35): virnastatud konveier töötab pärast struktuurimootoreid (CCR, session-dedup, headroom, Caveman), kuid enne `ultra`, kuna semantiline pügamine on kõige tõhusam juba struktuurselt tihendatud teksti puhul — nt `rtk -> caveman -> llmlingua`
- **tõrkeavaneb mis tahes vea korral** (puuduvad valikulised deps, töötaja kude, mudeli laadimine, järeldus või aegumine) → algtekst tagastatakse muutmata kujul, mitte kunagi viga

Mootori asukoht: `open-sse/services/compression/engines/llmlingua/`. Armatuurlaua pind on `Dashboard -> Context & Cache -> LLMLingua`.

### Mudelid

Vaikimisi mudel on**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, kiire). Suurem täpsus** BERT-baas** mudel (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) on saadaval mootori konfiguratsiooni `model` välja kaudu. `@huggingface/transformers` laadib valitud mudeli esimesel kõnel laisalt alla HuggingFace Hubist `${DATA_DIR}/models/llmlingua` -sse (`modelStore.ts`); `modelPath` konfiguratsiooni alistamine suunab selle hoopis kohalikule koopiale (võrguühenduseta / õhuvahega installid).

### Valikulised sõltuvused ja nõudmisel installimine

Kärbitav LLMLingua käitusaegne sarnaste rakenduste virn on** valikuline** . Kaks pakki deklareeritakse `optionalDependencies` - `package.json` ja neid hoitakse alles** välised** tootmisjärgu järgi (`scripts/build/prepublish.ts` ei koonda neid):

| pakett               | Versioon (pin) | Märkmed                                         |
| -------------------- | -------------- | ----------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`        | Sissepääsupakett; kuulutab teised eakaaslasteks |
| `js-tiktoken`        | `^1.0.20`      | Tokenisaator                                    |

`@huggingface/transformers` on kinnitatud `^4.2.0` -sse (jagatud kohaliku manustamisteega ja jälgitud ka eraldiseisvasse kogumisse); `@atjsh/llmlingua-2@2.0.5` sarnaneb sellel `"^3.5.2 || ^4.0.0"` ga, seega toetatakse nii Transformers.js v3 kui ka v4. Alates versioonist 2.0.4 ei nõua `@atjsh/llmlingua-2` enam `@tensorflow/tfjs`, mis eemaldas SLM pinust suurima üksiku kaastöölise (TensorFlow.js). Ainult kaks ülaltoodud paketti on kärbitavad SLM kaaslased. Tavaline `npm install` (dev) installib valikulise virna automaatselt, kui valikulisi sõltuvusi ei jäeta välja.

**Miks nõudmisel:** npm-i avaldatud pakett, eraldiseisev komplekt ja Docker pildisaadetis** ilma** need depid saledaks jääda. Kui nad puuduvad, siis töötaja sõltuvusvärav ( `@atjsh/llmlingua-2` lahenduse sond `worker.ts`) ebaõnnestub ja mootor** ebaõnnestub-avaneb vaikselt** — LLMLingua valimine muutub no-op (tekst tagastatakse muutmata kujul, viga ei logita). Selle aktiveerimiseks kärbitud keskkonnas installige valikuline virn:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

`@tensorflow/tfjs` eemaldamine (2.0.4 +) kõrvaldab varem domineerinud ~ 800 MB kaasautori — järelejäänud jalajälg on transformers.js + onnxruntime-node käitusajad, pluss TinyBERT mudel (~ 57 MB), mis laaditi alla esmakordsel kasutamisel (mitte np kaudu).

Keskkonna kohta:

- **Arendaja / `npm install`** — installitakse automaatselt, välja arvatud juhul, kui olete läbinud `--omit=optional` (või `--no-optional`). Tegevust pole vaja.
- **Globaalne npm (`npm i -g omniroute`) / eraldiseisev** — käivitage ülaltoodud installikäsk installitud paketi kataloogis või installige uuesti ilma valikulisi deps-i jätmata.
- **Docker** — lisab tuletatud pildikihile installikäskluse; avaldatud pilt on disainilt sale.
- **VPS (PM2)** — installige rakenduse `node_modules`, seejärel taaskäivitage protsess, et töötaja kontrolliks väravat uuesti.
- **Next.js eraldiseisev (`npm run build` → `.build/next/standalone/server.js`)** . Käsk kontrollib natiivseid sõltuvusi, ehitab Next.js ja käivitab seejärel `scripts/build/colocate-standalone.mjs` pärast ehitamise õnnestumist. Kolokatsiooniskript koondab töötaja esbuildiga ja kopeerib selle valikulised sõltuvused eraldiseisvasse puusse, kuna Next.js jälg jätab need välja. Kolokatsioon on idempotentne ja mootor ei avane, kui selle sõltuvused puuduvad.

**Kontrollige, kas see on aktiivne:** kui LLMLingua on valitud, siis pärisproosa tegelikult kahaneb (mootor peatab tõrkeavamise) ja esimene päring käivitab mudeli allalaadimise `${DATA_DIR}/models/llmlingua`-sse. Värav uurib tahtlikult ainult `@atjsh/llmlingua-2` — teised partnerid on ainult ESM-iga ja `require.resolve` viskab neile peale isegi siis, kui — on olemas, nii et töötaja avab ikka tõrgeteta, kui mõni partner on `import()` ajal tõesti puudu.

## Virnastatud konveierid

Virnastatud režiim käitab konveieri etappe järjekorras. Vaikimisi on järjestus järgmine:

```txt
rtk -> caveman
```

Kasutage seda kodeerimisagendi seansside jaoks, kus viip ühendab käsuväljundi inimese või assistendi
proosaga. RTK vähendab esmalt mürarikkaid tööriistaloge, seejärel tihendab Caveman ülejäänud loomulikku keelt.

Konveieri etapid seadistatakse tihendussätetes `stackedPipeline` abil või tihenduskombinatsioonide
kaudu.

Kui mõlemad mootorid vähendavad sama sobivat sisu, siis sääst kumuleerub:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP juurdepääsetavuspuu filter

MCP juurdepääsetavuspuu nutifilter on käivitamisjärgne tihenduskiht, mis töötab MCP
**tööriistatulemustel**, mitte viipadel ega kontekstil. See on suunatud mahukatele juurdepääsetavuspuu ja brauseri
hetktõmmise andmetele, mille tagastavad sellised tööriistad nagu Playwright, computer-use ja brauseri automatiseerimise MCP
serverid.

### Mida see teeb

1. **Müra eemaldamine** — eemaldab tühjad üldised/tekstikirjed (`- generic:`, `- text: ""`)
2. **Naaberelementide koondamine** — kui ≥ `collapseThreshold` (vaikimisi 30) järjestikust rida on struktuurilised
   kordused, koondatakse need esimeseks `collapseKeepHead` (vaikimisi 10) reaks + arvuliseks kokkuvõtteks +
   viimaseks `collapseKeepTail` (vaikimisi 5) reaks
3. **Viidete säilitamine** — Playwrighti/computer-use'i jaoks vajalikud `[ref=eXX]` ankrud jäetakse alati puutumata
4. **Jäik kärpimine** — kui tekst ületab pärast koondamist endiselt `maxTextChars` (vaikimisi 50 000),
   kärbitakse seda navigeerimisvihjega, et agent saaks tööd jätkata

### Mootori asukoht

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← funktsiooni smartFilterText() sisenemispunkt
  collapseRepeated.ts ← naaberelementide koondamise algoritm
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Seadistamine

Seda juhib globaalsetes sätetes `compression.mcpAccessibility` (migratsioon 056). Vaikekonfiguratsioon:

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

Filtrit rakendatakse ainult neile tööriistatulemuste andmetele, mille `type` on `"text"` ja mille pikkus
ületab väärtust `minLengthToProcess`. See ei mõjuta viipade tihendamist ega päringuandmeid.

### Eeldatav sääst

Brauseri hetktõmmiste tööriistatulemuste puhul 60–80%, sõltuvalt lehe keerukusest. Koondamisalgoritmi
keerukus on ridade arvu suhtes O(n) ja see lisab tühise latentsuse.

### Selle filtri võrdlus ülaltoodud tihendusmootoritega

| Aspekt      | Caveman / RTK / virnastatud | MCP juurdepääsetavusfilter             |
| ----------- | --------------------------- | -------------------------------------- |
| Siht        | Päringuviibad / kontekst    | MCP tööriistatulemused                 |
| Käivitaja   | Tihendusrežiimi säte        | `compression.mcpAccessibility.enabled` |
| Ulatus      | Kõik SSE sõnumid            | Ainult tööriistatulemused              |
| Viiteankrud | Ei kohaldu                  | Säilitatakse tingimusteta              |

---

## Kompressioonikombinatsioonid

Tihenduskombod nimetatakse tihendusprofiilideks, mida saab määrata marsruutimiskombodele:

- `compression_combos`: salvestab režiimi, torujuhtme, RTK konfiguratsiooni, keele konfiguratsiooni ja vaikemarkeri
- `compression_combo_assignments`: vastendab tihenduskombo marsruutimise kombinatsiooniks
- käitusaegne integratsioon lahendab määratud tihenduskombo enne üldise kombinatsiooni alistamist
- analüütika hõlmab `compression_combo_id` ja `engine`

Armatuurlaua pind: `Dashboard -> Context & Cache -> Compression Combos`.

## Eeltingimused / operaatori juhend (CCR & session-dedup)

CCR (`ccr`) ja `session-dedup` asendavad või eemaldavad teksti ja jätavad a** marker** taga. See jaotis on operaatori viide kliendi juhtmestiku ühendamiseks, kahe markeri lugemiseks ja väljastatud sisu hankimiseks või diagnoosimiseks. Iga mootori mehaanikat käsitletakse eespool; see on "kuidas ma seda käivitan" kiht.

### Transpordid ja lõpp-punktid

MCP serverisse, mis paljastab CCR tööriistad, pääseb kolmel viisil. Vaikimisi URL baasväärtus on `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transport                              | URL / käsk                              | Märkmed                                                                                                                             |
| -------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Voogesitatav HTTP (klient, soovitatav) | `http://localhost:20128/api/mcp/stream` | Lõpp-punkt, millega praegused MCP kliendid räägivad.                                                                                |
| Pärand SSE singleton                   | `http://localhost:20128/api/mcp/sse`    | Vanem üksiktransport. See** sulgub** voogedastavad seansid; kasutage `streamable-http` kliente `/api/mcp/stream` vastu, mitte seda. |
| stdio                                  | `omniroute --mcp`                       | Protsessi käivitava IDE MCP konfiguratsiooni jaoks. `--dev` lippu pole; `omniroute --mcp` on stdio sisenemispunkt.                  |

### Salvestustasemed (mis püsib taaskäivitamisel üle)

CCR on a** kahetasandiline** pood, mitte ainult mälus:

- **Kuum mälusisene tasand** — ploki kohta 2 MiB, peamise kohta 16 MiB, globaalne 64 MiB. Kirjed on vaikimisi 24 h TTL (maksimaalselt 7 päeva). Täielik MCP mälust otsimine on piiratud 256 KiB; kõik suuremad on endiselt kättesaadavad vahemiku / grep režiimide kaudu.
- **Vastupidav SQLite tasand** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, vaikimisi sisse lülitatud) — toetab mälus olevat taset, nii et plokk jääb ellu pärast LRU väljatõstmist, taaskäivitamist või laadimise maandumist teisele eksemplarile. Rida säilitab ploki TTL, nii et selle TTL möödunud plokk kaob mõlemast astmest.

Kolm kaitset hoiavad vastupidavat tasandit piiratud — a plokk jääb ainult mäluks, kui:

1. blokk on läbi** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. käitusaeg on pilve käitusaeg (kohalikku ketast pole);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Nii et "plokk kadus" ei ole üldine taaskäivituslugu: sub-512 KB plokk kohalikul, mittepilvepõhisel käitusajal peab püsima taaskäivitamisel püsiva tasandi kaudu, kuni selle TTL saab otsa, eeldusel, et selle püsiv kirjutamine õnnestus. See kirjutamine on parim pingutus ja jookseb päringu teelt välja: see katkestatakse, kui 1000 püsivat kirjutust on juba ootel, SQLite -kirjutusviga logitakse (`[ccr] durable persist failed`) ja seda ei proovita uuesti ning krahh enne edasilükatud kirjutamist kaotab ka selle. Selline plokk jääb ainult mäluks ja kaob pärast taaskäivitamist. Muutuja kohta vaadake [Keskkonna viidet](../reference/ENVIRONMENT.md).

### Kaks markerit

| Marker                                | Tähendus                                                                                                                                     | Mida peaks modell tegema                                                                                                                                                                                                         |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Suur plokk salvestati sisuaadressiga.                                                                                                        | Helistage `omniroute_ccr_retrieve` -le** 24-hex hash kopeeritud sõna-sõnalt** et algtekst tagasi saada.                                                                                                                          |
| `[dedup:ref sha=…]`                   | `session-dedup` elided tekst, mis on juba saadetud sama seansi varasemas pöördes. See on an** tahtlik tagasivaade** , mitte kaotus või viga. | Tee** mitte** helistage mis tahes tööriistale ja tehke** mitte** proovige seda "rekonstrueerida". Teksti esimene esinemine on kanooniline koopia; praegust pööret ei kirjutata kunagi ümber, see eemaldatakse hilisemal pöördel. |

`[dedup:ref]` tagasivaade on tahtlik protokolliline otsus. — puudub saatmiseelne rekonstrueerimine. Käsitlege seda kui "see täpne tekst oli juba varem sellel seansil väljas".

### Kliendi eeldused

- **Võti (stdio):** stdio-helistajal puudub päringupõhine identiteet, mistõttu see autentib `OMNIROUTE_API_KEY` (seatud MCP serveri `env`). Ilma selleta on helistaja anonüümne ja käsundiandjat vajavad tööriistad võivad halveneda.
- **`tools[]` on süstimise eeltingimus.** Sisestatakse CCR retrieve-protocol käsk (#8033).** ainult** kui päringu reklaamitud `tools[]` tõestab, et klient võib tegelikult jõuda `omniroute_ccr_retrieve`. Vaste on lõpuosa vaste, mida piirab eraldaja (`__`, `.`, `/`, `:`) — ei ole kunagi tühi alamstring — nii et nimeruumiga nimi, näiteks `mcp__gateway__omniroute_ccr_retrieve` läheb arvesse. Puuduv või mittevastav `tools[]` tähendab, et käsku _ei_ sisestata.
- **`codemode:false` (OpenCode kliendid).** OpenCode kasutab vaikimisi koodirežiimi, mis reklaamib mudelile ja mudelile ainult oma tööriistu** ei tee seda** pane MCP tööriistad algsesse `tools[]` loendisse. Määrake MCP serveri sisestuses `codemode: false`, et `omniroute_ccr_*` tööriistu reklaamitaks. See on a** klient** seade, mitte OmniRoute. OpenCode annab tööriistale nimeks `<server>_<tool>`, nii et server nimega `omniroute` paljastab `omniroute_omniroute_ccr_retrieve`; `_` on üks sobitatud eraldajatest, seega sisestatakse CCR käsk selle nime alla, kui päring sisaldab CCR -markerit.
- **Direktorid.** Salvestus ja otsimine on isoleeritud autentitud printsiparaadi ( API võtme kohta). Võti näeb ainult oma plokke.

### Kasutusalad tööriista kohta

Piiravuse jõustamine on kitsa ulatusega HTTP/SSE helistajate jaoks alati sisse lülitatud. `omniroute_` CCR tööriistad nõuavad:

| Tööriist                 | Ulatus              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Puuduv ulatus tagastab an**MCP tööriista vea tulemus** (`isError: true`, mitte HTTP 403 — `403 LOCAL_ONLY` on eraldi loopback marsruudivalve autentimine): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimaalne kaugvõti võib sisaldada `mcp:connect` (volitab `/api/mcp/` -i ainult lokaalset väljalõike) pluss spetsiifilise read/write ulatuse, mida see vajab.

### Kliendimaatriks

| Klient            | Transport                                     | Konfiguratsioon kasutamiseks                                                                                                                                                                                                                     | `tools[]` reklaamitud? (→ CCR juhis sisestatud)                                                                                                                                         |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude kood       | striimitav-http                               | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                | Jah — MCP-võimeline; süstitud.                                                                                                                                                          |
| Cursor / Cline    | `stdio`** või** `streamable-http`             | stdio: `omniroute --mcp` koos `OMNIROUTE_API_KEY` ga `env`; või kaug- MCP -sisend, mis osutab `http://localhost:20128/api/mcp/stream` (vt [häälestusjuhendit → MCP kliendi konfiguratsioon](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Jah — reklaamib `omniroute_ccr_*` tööriistu.                                                                                                                                            |
| OpenCode          | striimitav-http                               | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream` pluss `codemode: false`                                                                                                                                                 | Tööriistad, mida reklaamitakse ainult `codemode: false` ga; seejärel süstitakse, pannes nimeks `omniroute_omniroute_ccr_retrieve` (vt [Kliendi eeltingimused](#client-prerequisites) ). |
| OpenAI-ga ühilduv | OpenAI-ga ühilduv HTTP (vestluse lõpetamised) | standardse vestluse lõpetamise klient OpenAI-ga ühilduva lõpp-punkti vastu                                                                                                                                                                       | **Mitte kunagi** — tavalisel OpenAI-ga ühilduval helistajal ei öelda kunagi tööriistale helistamiseks ja juhiseid ei sisestata.                                                         |

### Otsimise piirangud ja lehekülgede arv

MCP tööriista tekstitulemused lõigatakse ümber `mcpAccessibility.maxTextChars` (vaikimisi `50000`). Ploki `full` allalaadimise piiriks on 256 KiB —** ei ole piiramatut täielikku allalaadimist** . Kui ploki `chars=N` on suur, lehitsege see, mitte ei tõmba kogu asja:

- Rusikareegel:**`chars > 40000` → kasutage `mode`** , mitte kunagi paljast täis.
- `mode:"grep"` — regex `pattern` sobitatud ridade kaupa, kuni 1000 sobivat rida (`unique: true` drops kordub), odavaim "leia üks vajalik rida".
- `mode:"lines"` — 1-indeksiga joonvahemik; vajab nii `start` kui ka `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` read.
- `mode:"stats"` — rida, tähemärki ja baite loetakse ilma kehata.

Kasutage `mode:"lines"` koos `start`/`end`, et kõndida lehekülgede kaupa pika ploki kaupa, mitte kogu asja korraga taotleda.

### Tööriistade nimetamine

Tootmistööriist kannab praegu nime `omniroute_ccr_retrieve` (eesliide `omniroute_` on dateeritud lahendus serveriüleste nimede kokkupõrgetele). Tööriista puhtamat piiritletud järelliidet ja parandust MCP JSON tulemuste kärbitud keskmist stringi jälgitakse ülesvoolu järelmeetmetena; sellel lehel dokumenteeritakse ainult praegune tarnitud käitumine.

### Seansi elutsükkel

Voogesitatavad HTTP-seansid on tühikäigul ja server võtab need ära; jõudeoleku aken on seatud `OMNIROUTE_MCP_SESSION_IDLE_MS` (vaikimisi 5 minutit; viidatud nime järgi, mitte kodeeritud väärtus, nii et see leht ei triivi, kui see muutub). Tühiseansi sümptomiks on HTTP 404 koos `Unknown Mcp-Session-Id` — Abinõu on seansi taasühendamine või taaskäivitamine,** mitte** klahvi pööramiseks, ulatuse muutmiseks või tööriista ümbernimetamiseks.

## API-liides

| Marsruut                               | Eesmärk                                                               |
| -------------------------------------- | --------------------------------------------------------------------- |
| `/api/settings/compression`            | Üldised tihendussätted (sisaldab `mcpAccessibility` konfiguratsiooni) |
| `/api/compression/preview`             | Mis tahes tihendusrežiimi eelvaade                                    |
| `/api/compression/language-packs`      | Saadaolevate Cavemani keelepakettide loend                            |
| `/api/context/caveman/config`          | Cavemani sätete alias                                                 |
| `/api/context/rtk/config`              | RTK vaikeväärtused ja sätted                                          |
| `/api/context/rtk/filters`             | RTK filtrite kataloog                                                 |
| `/api/context/rtk/test`                | RTK eelvaate-/testimislõpp-punkt                                      |
| `/api/context/rtk/raw-output/[id]`     | Autenditud ja redigeeritud toorväljundi taastamine                    |
| `/api/context/combos`                  | Tihenduskombode CRUD                                                  |
| `/api/context/combos/[id]/assignments` | Marsruutimiskombode määrangute CRUD                                   |
| `/api/context/analytics`               | Tihendusanalüütika alias                                              |

Haldusmarsruudid nõuavad halduse autentimist või API-võtme poliitikakontrolle.

## MCP tööriistad

Tihendus pakub viit MCP tööriista:

| Tööriist                            | Ulatus              | Eesmärk                                   |
| ----------------------------------- | ------------------- | ----------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Sätted, analüütika, vahemälu statistika   |
| `omniroute_compression_configure`   | `write:compression` | Üldiste sätete värskendamine              |
| `omniroute_set_compression_engine`  | `write:compression` | Režiimi ja valikulise konveieri määramine |
| `omniroute_list_compression_combos` | `read:compression`  | Tihenduskombode loend                     |
| `omniroute_compression_combo_stats` | `read:compression`  | Kombo-/mootorianalüütika lugemine         |

## Ulatus ja välistused

**Manuseid ei tihendata kunagi.** `open-sse/handlers/embeddings.ts` ei kutsu kunagi ühtegi
tihendusmootorit — päringu- ja vastusekehad edastatakse täitjale otse ning muutmata kujul.
Praegu on see struktuurne omadus (manustel ja vestluse lõpetamistel on eraldiseisvad töötlejad),
mitte käitusaegne kontroll, kuid see tähendab, et probleemi #8034 vektorite moonutamise murel
puudub manuste teel avalduspind.

**Mudelipõhine/lõpp-punktipõhine välistusfilter (#8034).** Vestluse lõpetamiste puhul saab operaator
määrata mudeli ID-d / `provider/model` sihtmärgid, mida ei tohi kunagi tihendada — see on kaitsemeede,
mis on kasulik juhul, kui tihendus ühendatakse hiljem manustega külgnevale teele lähemale, ning
üldiselt kasulik iga mudeli puhul, mille jaoks on oluline viiba täpne bait-baidi-vastu kuju
(deterministlikud hindamised, vahemälutundlikud prefiksid jne).

- Sätete väli: `exclusions?: string[]` üldises tihenduskonfiguratsioonis
  (`GET`/`PUT /api/settings/compression`), mis talletatakse olemasoleva `key_value` tihenduse
  nimeruumi (`src/lib/db/compression.ts`) kaudu — uut tabelit ei lisata.
- Töölaua vahekaart: **Töölaud → Tihendus → Välistused**
  (`/dashboard/compression/exclusions`).
- Mustri süntaks: `*` on ainus metamärk. Kõik muud regulaaravaldise metamärgid mustris
  varjestatakse enne sobitamist, seega vastab `gpt-5.6` ainult literaalsele stringile, mitte kunagi
  väärtusele `gpt-5x6` (ReDoS-kindel, piiratud, ilma pesastatud kvantorita). Mustrid sobitatakse
  tõstutundetult nii palja mudeli ID kui ka `provider/model` liitväärtusega — `gpt-5-6`,
  `openai/gpt-5-6` ja `openai/*` kõik toimivad ning `*` üksi välistab iga mudeli.
- Sobitamine: `isCompressionExcluded()` / `normalizeCompressionExclusions()` failis
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` kontrollib välistatud sihtmärki
  kohe pärast tihendussätete lahendamist, **enne mis tahes mootori käivitamist**, ning käsitleb
  vastet täpselt nii, nagu tihendus oleks üldiselt keelatud — päringu keha on tõendatavalt
  bait-baidi-vastu identne. Vahelejätmine salvestatakse analüütikas nähtavuse tagamiseks funktsiooniga
  `writeCompressionSkip(..., "excluded")`.
- Vaikeväärtus (tühi/puuduv loend): identne versioonile #8034 eelnenud käitumisega — midagi ei välistata.

## Teadaolevad piirangud

- **LLMLingua-2 (SLM) nõuab samasse asukohta paigutatud valikulisi sõltuvusi.** Töötaja töötab
  produktsioonijärgus ainult siis, kui `@atjsh/llmlingua-2` ja selle kaassõltuvused on paigutatud
  asukohta `dist/node_modules` (vt `scripts/build/colocateOptionals.mjs`, #4286). Ilma nendeta
  jätkab mootor tõrke korral tööd algse tekstiga (tagastab algse teksti). Töötaja lahendamine ei
  sõltu enam väärtusest `import.meta.url` (see ei tööta autonoomses komplektis) — lähtepunktina
  kasutatakse käitusaegset töökataloogi / väärtust `argv[1]`.
- **Cavemani keelepaketid `de` / `fr` / `ja` on osalised.** Need sisaldavad `context` +
  `filler` + `structural` reegleid, kuid mitte `dedup` / `ultra` pakette, mistõttu pole
  `ultra` intensiivsus nende keelte puhul tugevam kui `full` (need kasutavad ainult oma
  reegleid — vaikimisi ei võeta kasutusele ingliskeelseid `dedup`/`ultra` reegleid, mis
  moonutaksid võõrkeelset teksti). `en` / `es` / `id` / `pt-BR` on täielikud. Osaliste
  pakettide täiendused failidega `dedup.json` + `ultra.json` on teretulnud.
- **Virnastatud telemeetria loetleb ainult tihendamist rakendanud mootorid.** Virnastatud
  konveieri etapp, mille mootor käivitus, kuid saavutas 0 % säästu, tagastab `stats:null`
  ega ilmu seetõttu jaotises `engineBreakdown` — seda ei saa eristada vahele jäetud etapist.
  Erinevuse „käivitus, 0 %“ ja „jäeti vahele“ tuvastamine nõuaks jaotusmudeli muutmist ning
  on edasi lükatud.

## Valideerimine

Selle piirkonna fookusväravad on järgmised:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
