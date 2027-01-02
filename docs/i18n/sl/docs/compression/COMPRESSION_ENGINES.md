# Compression Engines (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Stiskanje v OmniRoute temelji na pogodbah pogonov. Način lahko neposredno izvaja en pogon
(`caveman` ali `rtk`) ali determinističen skladovni cevovod, ki zaporedoma izvaja več pogonov.

## Načini

| Način        | Pot motorja                                                                                    | Predviden vnos                                      |
| ------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `off`        | nič                                                                                            | Natančno hitro ohranjanje                           |
| `lite`       | Caveman lite pomočniki                                                                         | Redno čiščenje z nizkim tveganjem                   |
| `standard`   | Jamski človek                                                                                  | Hitra kondenzacija naravnega jezika                 |
| `aggressive` | Caveman + history/tool povzetki                                                                | Dolgi pogovori                                      |
| `ultra`      | Caveman + pomočniki pri obrezovanju                                                            | Obnovitev z omejitvijo konteksta                    |
| `rtk`        | RTK                                                                                            | Izhod terminala, lupine, gradnje, testiranja in git |
| `omniglyph`  | OmniGlyph                                                                                      | Kontekst kot slika na žici izvornega ponudnika      |
| `stacked`    | Konfiguriran cevovod. Posejani standardni varčevalni profil uporablja `session-dedup -> lite`. | Mešani dnevniki orodja in proza, največji prihranki |

### kompresijski profili OmniGlyph

Mehanizem `omniglyph` (paket `omniglyph`, 1.4.0 +) sprejme imenovan semantični profil, nastavljen globalno prek `omniglyph.profile` v nastavitvah stiskanja ali na korak skozi konfiguracijo korakov zloženega cevovoda:

| Profil        | Meja                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `aggressive`  | Privzeto. Politika objavljenih prejemkov meri sistem — slike, dokumente orodij in gosto zgodovino |
| `balanced`    | Ohranja izvorno stanje v živo, ščiti zadnjih 8 obratov, zruši starejšo zaprto zgodovino           |
| `coding-safe` | Ohranja pooblastila, sheme orodij in izhod orodja v živo, ščiti zadnjih 12 obratov                |
| `passthrough` | Poti brez preoblikovanja; motor je preskočen                                                      |

Profil je a** strop, ne tla** : `mergeCompressionProfileOptions` v paketu ne dovoli klicatelju, da preglasi ponovno odpiranje traku z izgubami, profil zaprt, tako da `preserveSystemPrompt: false` na korak ne more znova omogočiti stiskanja sistema pod `coding-safe`.

Izmerjeno na tej kodni bazi: `coding-safe` in `balanced` zvišata `minCompressChars` na najvišjo vrednost in ohranjata sistem, sheme orodij in rezultate orodij izvorne, tako da se seja, ki še ni nabrala zgodovine, ustavi pri `below_min_chars` in motor ne spremeni ničesar. Zato je privzeti profil `aggressive` in ne najvarnejši profil.

Paket razreši lasten obseg modela in profil iz konfiguracije okolja. OmniRoute nikoli ne prenese odločitve: adapter pripne vrata modela na najbolj restriktivni obseg paketa, tako da lahko nastavitve gostiteljskega okolja le zožijo seznam dovoljenih, nikoli pa ga ne razširijo mimo izmerjenih prejemkov OmniRoute.

## Register motorjev

Register živi v `open-sse/services/compression/engines/registry.ts`. Motorji razkrivajo skupno pogodbo:

- `id`: ID stabilnega motorja, kot je `caveman` ali `rtk`
- `apply(text, config)`: podedovana izvršilna pot, ki jo uporabljajo zloženi cevovodi
- `compress(input, config)`: primarna izvršilna pot, ki vrne besedilo + stats
- `getConfigSchema()`: vrne obliko veljavne konfiguracije, podobno shemi JSON
- `validateConfig(config)`: vrne `{ valid, errors[] }`

Registracija uporablja `registerCompressionEngine(engine)` (ali `registerEngine` za napredne primere), ki pred sprejemom pokliče `assertValidEngine()` in `validateConfig(defaultConfig)`. Uporabite `unregisterCompressionEngine(id)` za odstranitev motorja med izvajanjem.

`strategySelector.ts` registrira vgrajene motorje pred zagonom stiskanja. To omogoča predogled, stiskanje med izvajanjem, način skladov, teste in prihodnje motorje, ki uporabljajo isto pot izvajanja.

### stiskanje opisa MCP (povezano)

Ločen register stisne metapodatke opisa orodja MCP na ravni registra — glejte `open-sse/mcp-server/descriptionCompressor.ts` in [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Ponovno uporablja pravila Caveman, vendar deluje na podlagi metapodatkov orodij, ne pa na podlagi uporabnih obremenitev.

### Dodatno vgrajeni motorji

Poleg Cavemana, RTK in LLMLingua-2 register pošilja več specializiranih brezizgubnih/strukturnih motorjev (ki jih uporabljajo zloženi cevovodi, igrišča in testi):

| Motor                    | Id               | Kaj počne                                                                                                                                                                                                       |
| ------------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                      | `ccr`            | Content-Compress-Retrieve (H4): nadomešča velike sosednje bloke besedila s sklici, naslovljenimi na vsebino, tako da so bloki repeated/large poslani enkrat in nato nanje navedeni.                             |
| prostor za glavo         | `headroom`       | SmartCrusher (H3 + N5): tabelarično zbijanje brez izgub homogenih koristnih obremenitev polja JSON v stolpično obliko `[N rows]`.                                                                               |
| ionizator                | `ionizer`        | vzorčenje vrstic Head/middle/tail za zelo velike homogene bloke, shranjevanje izključene sredine kot vsebinsko naslovljene reference CCR.                                                                       |
| session-decup            | `session-dedup`  | Vsebinsko naslovljena medobratna deduplikacija (po navdihu TokenMizer): odstrani besedilo, ki je bilo že vidno v prejšnjih obratih iste seje.                                                                   |
| življenjski cikel branja | `read-lifecycle` | Vključeno, privzeto izklopljeno. Strni rezultat orodja za branje na kratko škrbino, ko se striktno poznejši Read/Write dotakne iste poti. Izgubljeno in semantično: prepiše sporočilo, ki je bilo prej poslano. |

**navodilo protokola za pridobivanje CCR (#8033):** ko stiskanje pusti oznako v zahtevi, v sporočilu ali znotraj Claude `tool_result`, cevovod doda eno samo idempotentno sistemsko opombo (na čelu z `[CCR protocol]` sentinel). Telo Claude Messages ga dobi na koncu polja `system` najvišje ravni; druga telesa dobijo vodilno sporočilo `system`. Prvi marker v pogovoru torej spremeni začetek poziva in stane en zgrešen predpomnilnik poziva. Opomba klicatelja pouči o pogodbi z orodjem marker → : kaj pomeni marker `[CCR retrieve hash=<24hex> chars=N]`, da je treba zgoščeno vrednost dobesedno kopirati (vseh 24 hex znakov — napačno kopiranih zgoščenih vrednosti je verjeten vzrok za zgrešene oznake »blok ni najden«) in da oznaka `[dedup:ref sha=...]` pomeni »pogled nazaj v zgodovino«, ne »poklic orodja«. Beležka je vbrizgana** šele ko oglaševani `tools[]` klicatelja dokaže, da lahko dejansko doseže `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — navaden klicatelj, združljiv z OpenAI, brez tega orodja nikoli ne prejme navodil za klic nečesa, česar ne more doseči. Idempotenca se uveljavlja s pregledovanjem zgodovine sporočil za stražarja pred vbrizgavanjem, tako da zahteve za večkratno obračanje (ki ponovno predvajajo prejšnja sporočila) ne zložijo beležke enkrat na potezo.

### Ustreznost

Nastavitev koraka `compressToolResults` je privzeto izklopljena. Ta možnost privolitve z izgubo doseže samo besedilne rezultate klepeta OpenAI in orodja Anthropic z najmanj 1000 znaki v primerjavi z zadnjim obračanjem uporabnika z besedilom. Ohranja rezultate, označene kot napake, in izpis, ki je videti kot izvorna koda, nedotaknjen. Prazne vrstice, naslovi Markdown, vgrajena koda, ograjeni kodni bloki in vrstice s številkami, potmi, URLs, predponami napak, okvirji sklada ali pari `key=value` se ohranijo zunaj proračuna znakov.

## Jamski človek

Način Caveman se osredotoča na semantično kondenzacijo običajne proze:

- ohranja ograjene kodne bloke, URLs, JSON, poti in strukturirane podatke; neograjena večvrstična koda je zaščitena le, če je velika večina njenih vrstic videti kot koda (`caveman.ts:241`)
- odstrani polnilo, vljudno uokvirjanje, ponovljen kontekst in besedno povezovalno fraziranje
- obdrži dvomljive besede ("verjetno", "mislim, da") in pusti besede takoj za zanikanjem pri miru, razen členkov in okrajšav
- podpira pakete pravil za datoteke z upoštevanjem jezika v `open-sse/services/compression/rules/`
- ostaja na voljo prek podedovanih načinov `standard`, `aggressive` in `ultra`

Površina armaturne plošče je `Dashboard -> Context & Cache -> Caveman`.

Caveman navzgor poroča `~75%` manj izhodnih žetonih, povprečnih prihrankih izhoda `65%` v merilih uspešnosti z razponom `22-87%` in z orodjem za stiskanje vnosa `~46%`. OmniRoute pri dokumentiranju zloženih prihrankov prompt/context uporablja številko na strani vnosa Caveman; Izhodni način Caveman ostaja ločena funkcija odzivnega vedenja.

## RTK

način RTK se osredotoča na izpis ukazov in orodij:

- zazna izhodne razrede, kot so `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, testi Cargo/Go, zgradbe TypeScript/Vite/Webpack, ESLint, npm audit/installs, dnevniki Docker, shell `find`/`grep`, sledi sklada in generični dnevniki
- uporablja vgrajene filtre JSON iz `open-sse/services/compression/engines/rtk/filters/` (zaženite `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` za štetje)
- podpira deklarativni cevovod v slogu RTK: odstranjevanje ANSI, zamenjava, kratek stik pri ujemanju izhoda, linije strip/keep, obrezovanje na vrstico, obrezovanje head/tail/max-line in nadomestni izhod na prazno
- podpira projektne filtre z zaupanjem v `.rtk/filters.json` in globalne filtre v `DATA_DIR/rtk/filters.json`
- črta zaporedja ANSI, šum napredka, ponavljajoče se vrstice in neuporaben predlog
- ohranja dejavne napake, opozorila, povzetke, spremenjene datoteke in zadnji kontekst
- ohranja vrstice rezultatov izvajanja (`VET_OK`, `exit code 0`, `SUCCESS`, lastni označevalci `[rtk:...]` ) skozi stopnje vrstice: prej je bila zaščitena samo diagnostika sloga `error`/`fail`, tako da je vključeni seznam, ki se ujema z eno vrstico `warning:` izbrisal edini dokaz, da je postopek uspel
- zažene stopnje brisanja vrstic filtra (`includePatterns` / `dropPatterns` / `collapsePatterns`) samo, ko je ukaz potrjen (zaupanje detektorja `>= 0.5` ali lastni vzorec ukaza filtra se ujema), ker se izbira filtra prav tako vrne k regularnim izrazom vsebine in en zadetek vsebine je zaupanje `0.25`: `cat README.md` se je vračal kot dve vrstici `* bullet`, ki sta se ujemali s filtrom `git-branch`
- elides rezultat orodja, ki združuje več datotek na datoteko (`--- path ---`, `=== path ===`, `<file path=...>`), tako da datoteke na sredini ohranijo svojo glavo in vsebino, namesto da izginejo za enim celotnim izrezom head/tail
- lahko po izbiri obdrži redigirane neobdelane izhodne podatke za recovery/debugging prek potrjenih upravljalnih poti

Površina armaturne plošče je `Dashboard -> Context & Cache -> RTK`.

Operativne podrobnosti za filtre po meri, zaupanje, preverjanje in obnovitev surovega izhoda so v živo v [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK navzgor poroča o prihrankih `60-90%` za stiskanje izhodnih ukazov. Njegov primer README prikazuje 30-minutno sejo kode Claude ki poteka od žetonov `~118,000` do `~23,900` ali `79.7%` saved.

## LLMLingua-2 (semantično obrezovanje)

način LLMLingua-2 deluje** pomenski žeton obrezovanje** o prozi z uporabo majhnega klasifikatorja žetonov ONNX, ki dopolnjuje motorja Caveman in RTK, ki temeljita na pravilih:

- stisne prozo samo v nesistemskih sporočilih; ograjeni kodni bloki in drugi ohranjeni konstrukti niso nikoli spremenjeni
- zažene zaledje `@atjsh/llmlingua-2` (ONNX prek `@huggingface/transformers`) v delovni niti, tako da sklepanje modela nikoli ne blokira zanke dogodka zahteve
- je** zložljiv** (`stackPriority` 35): v zloženem cevovodu teče za strukturnimi motorji (CCR, session-dedup, headroom, Caveman), vendar pred `ultra`, saj je semantično obrezovanje najučinkovitejše pri že strukturno stisnjenem besedilu — npr. `rtk -> caveman -> llmlingua`
- **fail-odpre se ob kakršni koli napaki** (manjkajo izbirni deps, ustvarjanje delavca, nalaganje modela, sklepanje ali časovna omejitev) → izvirno besedilo je vrnjeno nespremenjeno, nikoli napaka

Lokacija motorja: `open-sse/services/compression/engines/llmlingua/`. Površina armaturne plošče je `Dashboard -> Context & Cache -> LLMLingua`.

### Modeli

Privzeti model je**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, hitro). Večja natančnost** BERT-osnova** model (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) je na voljo prek polja `model` konfiguracije motorja. `@huggingface/transformers` ob prvem klicu leno prenese izbrani model iz zvezdišča HuggingFace v `${DATA_DIR}/models/llmlingua` (`modelStore.ts`); preglasitev konfiguracije `modelPath` namesto tega usmeri na lokalno kopijo (namestitve brez povezave/z zračno vrzeljo).

### Izbirne odvisnosti in namestitev na zahtevo

Izvajalni sklad LLMLingua je** izbirno** . Trije paketi so deklarirani kot `optionalDependencies` v `package.json` in ohranjeni** zunanji** glede na proizvodno zgradbo (`scripts/build/prepublish.ts` jih ne združuje):

| Paket                       | Različica | Opombe                                    |
| --------------------------- | --------- | ----------------------------------------- |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Vstopni paket; druge razglasi za vrstnike |
| `@huggingface/transformers` | `^4.3.2`  | Naloži in zažene model ONNX               |
| `js-tiktoken`               | `^1.0.20` | Tokenizer                                 |

`@huggingface/transformers` je v skupni rabi z lokalno potjo vdelave in se tudi sledi v samostojni sveženj. `@atjsh/llmlingua-2@3.0.0` je enak z `^4.2.0`, tako da ne podpira več Transformers.js v3. Od 2.0.4 `@atjsh/llmlingua-2` ne potrebuje več `@tensorflow/tfjs`, ki je odstranil največjega posameznega prispevajočega (TensorFlow.js) iz sklada SLM. Standardni `npm install` (dev) samodejno namesti izbirni sklad, razen če so izbirne odvisnosti izpuščene.

**Od kod prihajajo:** objavljena slika Docker vključuje te pakete. Paket npm jih ne vsebuje: npm jih namesti poleg OmniRoute, razen če so izbirne odvisnosti izpuščene. Samostojna zgradba jih kopira iz korenskega `node_modules`, ko so tam nameščeni.

Ko so odsotni, delavčeva vrata odvisnosti (sonda razrešitve `@atjsh/llmlingua-2` v `worker.ts`) odpovejo in motor** fail-odpre tiho** — izbira LLMLingua postane brez operacije (besedilo vrnjeno nespremenjeno, napaka ni zabeležena). Če ga želite aktivirati v skrajšanem okolju, namestite izbirni sklad:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

Odstranitev `@tensorflow/tfjs` (2.0.4 +) odpravi prej prevladujočega ~ 800 MB prispevka — preostali odtis pa je izvajalni čas vozlišča transformers.js + onnxruntime in model TinyBERT (~ 57 MB), prenesen ob prvi uporabi (ne prek npm).

Po okolju:

- **Dev / `npm install`** — nameščen samodejno, razen če ste posredovali `--omit=optional` (ali `--no-optional`). Ukrepanje ni potrebno.
- **Globalni npm install / samostojni** — zaženite zgornji ukaz za namestitev v imeniku nameščenega paketa ali znova namestite, ne da bi izpustili izbirne deps.
- **Docker** — objavljena slika vključuje pakete, tako da ni ničesar za namestitev. Model se ob prvi uporabi še vedno prenese iz središča HuggingFace, razen če `modelPath` kaže na lokalno kopijo.
- **VPS (PM2)** — namestite v `node_modules` aplikacije, nato znova zaženite postopek, tako da delavec ponovno preizkusi vrata.
- **Next.js samostojno (`npm run build` → `.build/next/standalone/server.js`)** . Ukaz preveri izvorne odvisnosti, zgradi Next.js in nato zažene `scripts/build/colocate-standalone.mjs` po uspehu gradnje. Skript kolokacije poveže delavca z esbuild in kopira njegove neobvezne odvisnosti v samostojno drevo, ker jih sled Next.js izpusti. Kolokacija je idempotentna in motor se ne odpre, če ni njegovih odvisnosti.

**Verify it is active:** with LLMLingua selected, real prose actually shrinks (the engine stops fail-opening), and the first request triggers the model download into `${DATA_DIR}/models/llmlingua`. The gate intentionally probes only `@atjsh/llmlingua-2` — the other peers are ESM-only and `require.resolve` throws on them even when present — so the worker still fail-opens if any peer is genuinely missing at `import()` time.

## Zloženi cevovodi

Zloženi način izvaja primerne korake v cevovodnem vrstnem redu. Posejani** Standardni prihranki** profil uporablja `session-dedup -> lite`. Koraki z izgubo zahtevajo [preglasitev zahteve ali privolitev na nadzorni plošči](COMPRESSION_GUIDE.md#per-request-override). Za hrupne dnevnike, pomešane z besedno prozo, je primer sklada:

```txt
rtk -> caveman
```

Uporabite to za seje agenta za kodiranje, kjer poziv združuje izhod ukaza s prozo človeka ali pomočnika. RTK najprej zmanjša hrupne dnevnike orodij, nato pa Caveman stisne preostali naravni jezik.

Koraki cevovoda so konfigurirani z `stackedPipeline` v nastavitvah stiskanja ali prek kombinacij stiskanja.

Ko oba motorja zmanjšata enako upravičeno nosilnost, se prihranek poveča:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Filter drevesa dostopnosti MCP

Pametni filter drevesa dostopnosti MCP je sloj stiskanja po izvedbi, ki se izvaja na **rezultatih orodij** MCP, ne pa na pozivih ali kontekstu. Namenjen je obsežnim koristnim vsebinam dreves dostopnosti in posnetkov brskalnika, ki jih vračajo orodja, kot so Playwright, computer-use in strežniki MCP za avtomatizacijo brskalnika.

### Kaj počne

1. **Odstranjevanje šuma** — odstrani prazne splošne/besedilne vnose (`- generic:`, `- text: ""`)
2. **Strnjevanje sorodnih elementov** — ko je ≥ `collapseThreshold` (privzeto 30) zaporednih vrstic strukturnih ponovitev, jih strne v prvih `collapseKeepHead` (privzeto 10) vrstic + povzetek števila + zadnjih `collapseKeepTail` (privzeto 5) vrstic
3. **Ohranjanje sklicev** — sidra `[ref=eXX]`, ki jih zahtevata Playwright/computer-use, ostanejo vedno nedotaknjena
4. **Trdo krajšanje** — če besedilo po strnjevanju še vedno presega `maxTextChars` (privzeto 50,000), ga skrajša in doda namig za krmarjenje, da lahko agent nadaljuje delo

### Lokacija mehanizma

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← vstopna točka smartFilterText()
  collapseRepeated.ts ← algoritem strnjevanja sorodnih elementov
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiguracija

Nadzira jo `compression.mcpAccessibility` v globalnih nastavitvah (migracija 056). Privzeta konfiguracija:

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

Filter se uporabi samo za koristne vsebine rezultatov orodij, katerih `type` je `"text"` in katerih dolžina presega `minLengthToProcess`. Ne vpliva na stiskanje pozivov ali koristne vsebine zahtev.

### Pričakovani prihranki

60–80 % pri rezultatih orodij za posnetke brskalnika, odvisno od kompleksnosti strani. Časovna zahtevnost algoritma strnjevanja je O(n) glede na število vrstic, zakasnitev pa je zanemarljiva.

### Ta filter v primerjavi z zgornjimi mehanizmi stiskanja

| Vidik         | Caveman / RTK / Stacked     | Filter dostopnosti MCP                 |
| ------------- | --------------------------- | -------------------------------------- |
| Cilj          | Pozivi zahtev / kontekst    | Rezultati orodij MCP                   |
| Sprožilec     | Nastavitev načina stiskanja | `compression.mcpAccessibility.enabled` |
| Obseg         | Vsa sporočila SSE           | Samo rezultati orodij                  |
| Sidra sklicev | Ni relevantno               | Brezpogojno ohranjena                  |

---

## Kombinacije stiskanja

Kombinacije stiskanja so poimenovani profili stiskanja, ki jih je mogoče dodeliti kombinacijam usmerjanja:

- `compression_combos`: hrani način, cevovod, konfiguracijo RTK, jezikovno konfiguracijo in oznako privzete vrednosti
- `compression_combo_assignments`: preslika kombinacijo stiskanja v kombinacijo usmerjanja
- integracija med izvajanjem razreši dodeljeno kombinacijo stiskanja pred splošnimi preglasitvami kombinacij
- analitika vključuje `compression_combo_id` in `engine`

Mesto na nadzorni plošči: `Dashboard -> Context & Cache -> Compression Combos`.

## Predpogoji/vodnik za operaterja (CCR & session-dedup)

CCR (`ccr`) in `session-dedup` nadomestita ali izbrišeta besedilo in pustita a** marker** zadaj. Ta razdelek je operaterjeva referenca za ožičenje odjemalca, branje dveh označevalcev in pridobivanje ali diagnosticiranje izključene vsebine. Mehanika vsakega motorja je zajeta zgoraj; to je sloj "kako ga zaženem".

### Prevozi in končne točke

Do strežnika MCP, ki razkriva orodja CCR lahko pridete na tri načine. Privzeta osnova URL je `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transport                              | URL / ukaz                              | Opombe                                                                                                                       |
| -------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Pretočna HTTP (odjemalec, priporočeno) | `http://localhost:20128/api/mcp/stream` | Končna točka, s katero se pogovarjajo trenutni odjemalci MCP.                                                                |
| Zapuščina SSE singleton                | `http://localhost:20128/api/mcp/sse`    | Starejši enojni prevoz. to** zapira** pretočne seje; uporabite odjemalce `streamable-http` proti `/api/mcp/stream`, ne tega. |
| stdio                                  | `omniroute --mcp`                       | Za konfiguracijo IDE MCP, ki sproži postopek. Zastavice `--dev` ni; `omniroute --mcp` je vstopna točka stdio.                |

### Stopnje shranjevanja (kaj preživi ponovni zagon)

CCR je a** dvonivojski** shranjevanje, ne samo v pomnilniku:

- **Vroča raven v pomnilniku** — na blok zgornja meja 2 MiB, na glavnico 16 MiB, globalno 64 MiB. Vnosi so privzeto 24-urni TTL (največ 7 dni). Polno pridobivanje MCP iz pomnilnika je omejeno na 256 KiB; vse, kar je večje, je še vedno dosegljivo prek načinov ranged/grep.
- **Vzdržljiva stopnja SQLite** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, privzeto vklopljeno) — podpira raven v pomnilniku, tako da blok preživi izgon LRU, ponovni zagon ali pridobitev, ki pristane na drugi instanci. Vrstica ohranja TTL bloka, tako da blok mimo njegovega TTL izgine iz obeh ravni.

Trije stražarji ohranjajo vzdržljivo raven omejeno — blok ostane samo pomnilnik, ko:

1. bloka je konec** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. izvajalno okolje je izvajalno okolje v oblaku (brez lokalnega diska);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Torej "blok je izginil" ni vsesplošna zgodba o ponovnem zagonu: blok sub-512 KB v lokalnem izvajalnem okolju, ki ni v oblaku, preživi ponovni zagon prek vzdržljive ravni, dokler se njegov TTL ne izprazni, če je njegovo trajno pisanje uspelo. To pisanje je najboljša naloga in teče s poti zahteve: opusti se, medtem ko je 1000 trajnih zapisov že na čakanju, napaka pri pisanju SQLite se zabeleži (`[ccr] durable persist failed`) in se ne poskusi znova, zrušitev pred zagonom odloženega pisanja pa tudi izgubi. Takšen blok ostane samo v pomnilniku in po vnovičnem zagonu izgine. Glejte [Referenca okolja](../reference/ENVIRONMENT.md) za spremenljivko.

### Dva markerja

| Marker                                | Pomen                                                                                                                                        | Kaj mora narediti model                                                                                                                                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Velik blok je bil shranjen z vsebinskim naslovom.                                                                                            | Pokličite `omniroute_ccr_retrieve` z** 24-hex hash dobesedno kopiran** da dobite nazaj izvirno besedilo.                                                                                                               |
| `[dedup:ref sha=…]`                   | `session-dedup` izbrisano besedilo, ki je bilo že poslano v prejšnji vrsti iste seje. To je** nameren pogled nazaj** , ne izguba ali napaka. | naredi** ne** pokličite katero koli orodje in naredite** ne** poskusite ga "rekonstruirati". Prvo pojavljanje besedila je kanonični izvod; trenutni zavoj ni nikoli prepisan, ampak je odstranjen na kasnejšem zavoju. |

Pogled nazaj `[dedup:ref]` je premišljena protokolarna odločitev — rekonstrukcije pred pošiljanjem ni. Obravnavajte ga kot "natančno to besedilo je bilo že na žici prej v tej seji."

### Predpogoji za stranko

- **Ključ (stdio):** klicatelj stdio nima identitete na zahtevo, zato se overi z `OMNIROUTE_API_KEY` (nastavljeno v `env` strežnika MCP ). Brez tega je klicatelj anonimen in orodja, ki zahtevajo principala, se lahko poslabšajo.
- **`tools[]` je predpogoj za injiciranje.** Vstavljeno je navodilo protokola za pridobivanje CCR (#8033).** samo** ko oglaševani `tools[]` zahteve dokaže, da lahko stranka dejansko doseže `omniroute_ccr_retrieve`. Ujemanje je ujemanje končnega segmenta, omejeno z ločilom (`__`, `.`, `/`, `:`) — nikoli goli podniz — tako da ime v imenskem prostoru, kot je `mcp__gateway__omniroute_ccr_retrieve` še vedno šteje. Odsoten ali neujemajoč se `tools[]` pomeni, da navodilo _ni_ vstavljeno po zasnovi.
- **`codemode:false` (OpenCode odjemalci).** OpenCode je privzeto nastavljen na Code Mode, ki modelu in** ne** postavite orodja MCP na izvorni seznam `tools[]`. Nastavite `codemode: false` na vnosu strežnika MCP, tako da bodo orodja `omniroute_ccr_*` oglaševana. To je a** stranka** nastavitev, ne OmniRoute. OpenCode poimenuje orodje `<server>_<tool>`, tako da strežnik z imenom `omniroute` izpostavi `omniroute_omniroute_ccr_retrieve`; `_` je eden od ujemajočih se ločil, zato je navodilo CCR vstavljeno pod tem imenom, ko zahteva nosi oznako CCR.
- **Ravnatelji.** Shranjevanje in iskanje sta izolirana na overjenega principala (na ključ API ). Ključ vidi samo svoje bloke.

### Obseg na orodje

Uveljavljanje obsega je vedno vklopljeno za klicatelje HTTP/SSE z ozkim obsegom. Orodja `omniroute_` CCR zahtevajo:

| Orodje                   | Področje uporabe    |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Manjkajoči obseg vrne** rezultat napake orodja MCP** (`isError: true`, ne HTTP 403 — `403 LOCAL_ONLY` je ločena avt za zaščito poti s povratno zanko): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimalni oddaljeni ključ lahko vsebuje `mcp:connect` (pooblašča lokalno izločitev `/api/mcp/` ) in poseben obseg read/write ki ga potrebuje.

### Matrica odjemalca

| Stranka            | Transport                                    | Konfiguracija za uporabo                                                                                                                                                                                                                           | `tools[]` oglašuje? (vstavljeno navodilo → CCR )                                                                                                                 |
| ------------------ | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| koda Claude        | streamable-http                              | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                  | Da — MCP zmožen; vbrizgal.                                                                                                                                       |
| Cursor / Cline     | `stdio`** oz** `streamable-http`             | stdio: `omniroute --mcp` z `OMNIROUTE_API_KEY` v `env`; ali oddaljeni vnos MCP ki kaže na `http://localhost:20128/api/mcp/stream` (glejte [Navodila za namestitev → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Da — oglašuje orodja `omniroute_ccr_*`.                                                                                                                          |
| OpenCode           | streamable-http                              | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream` plus `codemode: false`                                                                                                                                                    | Orodja, oglaševana samo z `codemode: false`; nato vbrizga, poimenuje `omniroute_omniroute_ccr_retrieve` (glejte [Predpogoji odjemalca](#client-prerequisites) ). |
| Združljiv z OpenAI | HTTP, združljiv z OpenAI (zaključki klepeta) | standardni odjemalec za dokončanje klepeta proti končni točki, združljivi z OpenAI                                                                                                                                                                 | **Nikoli** — navadnemu klicatelju, ki je združljiv z OpenAI, ni nikoli rečeno, naj pokliče orodje, in navodilo ni vstavljeno.                                    |

### Omejitve iskanja in številčenje strani

besedilni rezultati orodja MCP so obrezani okoli `mcpAccessibility.maxTextChars` (privzeto `50000`). Pridobivanje `full` bloka je omejeno na 256 KiB —** neomejenega popolnega pridobivanja ni** . Ko je `chars=N` bloka velik, ga postranite, namesto da povlečete celotno stvar:

- Osnovno pravilo:**`chars > 40000` → uporabite `mode`** , nikoli golo polno.
- `mode:"grep"` — regex `pattern` ujema se vrstica za vrstico, do 1000 ujemajočih se vrstic (`unique: true` spusti ponovitve), najceneje za "najdi eno vrstico, ki jo potrebujem."
- `mode:"lines"` — vrstic z 1 indeksom; potrebuje tako `start` kot `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` črte.
- `mode:"stats"` — število vrstic, znakov in bajtov brez telesa.

Uporabite `mode:"lines"` z `start`/`end`, da se sprehodite po dolgem bloku strani, namesto da zahtevate vse naenkrat.

### Poimenovanje orodja

Orodje za pridobivanje se trenutno imenuje `omniroute_ccr_retrieve` (predpona `omniroute_` je zastarela rešitev za trke imen med strežniki). Čisteje ime orodja z omejeno pripono in popravek za rezultate MCP JSON okrnjene na sredini niza, se sledita kot nadaljnja dejanja navzgor; ta stran dokumentira samo trenutno obnašanje pri pošiljanju.

### Življenjski cikel seje

Streamable-HTTP seje ne delujejo in strežnik jih izkoristi; okno nedejavnosti nastavi `OMNIROUTE_MCP_SESSION_IDLE_MS` (privzeto 5 minut; nanj se sklicuje ime, ne trdo kodirana vrednost, tako da se ta stran ne premika, ko se spremeni). Simptom idle-reaped seje je HTTP 404 z `Unknown Mcp-Session-Id` — rešitev je ponovna povezava ali ponovni zagon seje,** ne** za vrtenje ključa, spreminjanje obsega ali preimenovanje orodja.

## Površina API-ja

| Pot                                    | Namen                                                                      |
| -------------------------------------- | -------------------------------------------------------------------------- |
| `/api/settings/compression`            | Globalne nastavitve stiskanja (vključuje konfiguracijo `mcpAccessibility`) |
| `/api/compression/preview`             | Predogled katerega koli načina stiskanja                                   |
| `/api/compression/language-packs`      | Seznam razpoložljivih jezikovnih paketov Caveman                           |
| `/api/context/caveman/config`          | Vzdevek nastavitev Caveman                                                 |
| `/api/context/rtk/config`              | Privzete vrednosti in nastavitve RTK                                       |
| `/api/context/rtk/filters`             | Katalog filtrov RTK                                                        |
| `/api/context/rtk/test`                | Končna točka za predogled/preizkus RTK                                     |
| `/api/context/rtk/raw-output/[id]`     | Overjeno obnovitev redigiranega neobdelanega izhoda                        |
| `/api/context/combos`                  | CRUD kombinacij stiskanja                                                  |
| `/api/context/combos/[id]/assignments` | CRUD dodelitev kombinacij usmerjanja                                       |
| `/api/context/analytics`               | Vzdevek analitike stiskanja                                                |

Poti za upravljanje zahtevajo overjanje za upravljanje ali preverjanje pravilnika ključa API.

## Orodja MCP

Stiskanje ponuja pet orodij MCP:

| Orodje                              | Obseg               | Namen                                            |
| ----------------------------------- | ------------------- | ------------------------------------------------ |
| `omniroute_compression_status`      | `read:compression`  | Nastavitve, analitika, statistika predpomnilnika |
| `omniroute_compression_configure`   | `write:compression` | Posodobitev globalnih nastavitev                 |
| `omniroute_set_compression_engine`  | `write:compression` | Nastavitev načina in izbirnega cevovoda          |
| `omniroute_list_compression_combos` | `read:compression`  | Seznam kombinacij stiskanja                      |
| `omniroute_compression_combo_stats` | `read:compression`  | Branje analitike kombinacij/mehanizmov           |

## Obseg in izključitve

**Vdelave niso nikoli stisnjene.** `open-sse/handlers/embeddings.ts` nikoli ne pokliče nobenega
mehanizma za stiskanje — telesi zahteve in odgovora gresta neposredno do izvajalnika brez sprememb.
To je trenutno strukturno (vdelave in dokončanja klepeta imajo ločene obdelovalnike), ne gre za
preverjanje med izvajanjem, vendar to pomeni, da pomislek glede popačenja vektorjev iz #8034 nima
nobene izpostavljene površine na poti vdelav.

**Filter izključitev glede na model/končno točko (#8034).** Pri dokončanjih klepeta lahko upravljavec navede
ID-je modelov/cilje `provider/model`, ki ne smejo biti nikoli stisnjeni — zaščitni ukrep, uporaben, če
bo stiskanje pozneje kdaj povezano bližje poti, ki meji na vdelave, in na splošno uporaben
za vsak model, pri katerem je pomemben poziv, ki je do bajta povsem nespremenjen (deterministična vrednotenja, na
predpomnilnik občutljive predpone itd.).

- Polje nastavitev: `exclusions?: string[]` v globalni konfiguraciji stiskanja
  (`GET`/`PUT /api/settings/compression`), shranjeno prek obstoječega imenskega prostora stiskanja `key_value`
  (`src/lib/db/compression.ts`) — brez nove tabele.
- Zavihek nadzorne plošče: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Sintaksa vzorca: `*` je edini nadomestni znak. Vsak drug metaznak regularnega izraza v vzorcu je
  pred ujemanjem ubežan, zato se `gpt-5.6` ujema samo z dobesednim nizom, nikoli z `gpt-5x6`
  (varno pred ReDoS, omejeno, brez ugnezdenih kvantifikatorjev). Vzorci se brez razlikovanja med velikimi in malimi črkami ujemajo
  tako z golim ID-jem modela kot s sestavljenim nizom `provider/model` — `gpt-5-6`, `openai/gpt-5-6`
  in `openai/*` vsi delujejo, `*` sam pa izključi vsak model.
- Ujemanje: `isCompressionExcluded()` / `normalizeCompressionExclusions()` v
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` preveri izključeni cilj
  takoj po razrešitvi nastavitev stiskanja, **pred zagonom katerega koli mehanizma**, in ujemanje
  obravnava natanko tako, kot če bi bilo stiskanje globalno onemogočeno — telo zahteve je dokazljivo
  bajt za bajtom enako. Preskok se zabeleži prek `writeCompressionSkip(..., "excluded")` za
  vidnost v analitiki.
- Privzeto (prazen/manjkajoč seznam): enako vedenju pred #8034 — nič ni izključeno.

## Znane omejitve

- **LLMLingua-2 (SLM) zahteva kolocirane izbirne odvisnosti.** Delovni proces se v
  produkcijski gradnji zažene samo, če so `@atjsh/llmlingua-2` in enakovredne odvisnosti kolocirane v
  `dist/node_modules` (glejte `scripts/build/colocateOptionals.mjs`, #4286). Brez njih
  mehanizem ob napaki vrne izvirno besedilo. Razreševanje delovnega procesa ni več odvisno od
  `import.meta.url` (ta v samostojnem svežnju preneha delovati) — opira se na izvajalni
  cwd / `argv[1]`.
- **Jezikovni paketi Caveman `de` / `fr` / `ja` so delni.** Vključujejo pravila `context` +
  `filler` + `structural`, vendar ne paketov `dedup` / `ultra`, zato intenzivnost `ultra`
  pri teh jezikih ni močnejša od `full` (uporabljajo samo lastna pravila — ni
  tihega nadomestnega preklopa na angleška pravila `dedup`/`ultra`, ki bi popačila tujejezično besedilo).
  Paketi `en` / `es` / `id` / `pt-BR` so popolni. Prispevki datotek `dedup.json` + `ultra.json`
  za delne pakete so dobrodošli.
- **Telemetrija zloženega cevovoda navaja samo mehanizme, ki so izvedli stiskanje.** Korak zloženega cevovoda,
  katerega mehanizem se je izvedel, vendar je dosegel 0 % prihranka, vrne `stats:null`, zato ni prikazan v
  `engineBreakdown` — ni ga mogoče razlikovati od preskočenega koraka. Razlikovanje med
  »izvedeno, 0 %« in »preskočeno« bi zahtevalo spremembo modela razčlenitve in je odloženo.

## Validacija

Osredotočena vrata za to območje so:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
