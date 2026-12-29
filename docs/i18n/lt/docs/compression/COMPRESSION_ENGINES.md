# Compression Engines (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

„OmniRoute“ glaudinimas grindžiamas variklių kontraktais. Režimas gali tiesiogiai vykdyti vieną variklį
(`caveman` arba `rtk`) arba deterministinę sudėtinę grandinę, kuri paeiliui vykdo kelis variklius.

## Režimai

| Režimas      | Variklio kelias                                                                                            | Numatytasis įvestis                                   |
| ------------ | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `off`        | none                                                                                                       | Tikslus raginimo išsaugojimas                         |
| `lite`       | Caveman lite helpers                                                                                       | Mažos rizikos nuolatinis valymas                      |
| `standard`   | Caveman                                                                                                    | Natūralios kalbos raginimo sutraukimas                |
| `aggressive` | Caveman + history/tool summarizers                                                                         | Ilgos pokalbių sesijos                                |
| `ultra`      | Caveman + pruning helpers                                                                                  | Konteksto limito atkūrimas                            |
| `rtk`        | RTK                                                                                                        | Terminalo, shell, kūrimo, testavimo ir git išvestis   |
| `omniglyph`  | OmniGlyph                                                                                                  | Kontekstas kaip vaizdas vietinio teikėjo tinkle       |
| `stacked`    | Pipeline. Numatytasis užklausos nustatymas yra `session-dedup -> lite`. `rtk -> caveman` yra pasirenkamas. | Mišrūs įrankių žurnalai ir proza, maksimalus taupymas |

### OmniGlyph suspaudimo profiliai

`omniglyph` variklis (paketas `omniglyph`, 1.4.0+) priima pavadintą semantinį profilį, nustatytą
globaliai per `omniglyph.profile` suspaudimo nustatymuose arba kiekvienam žingsniui per
sukrauto konvejerio žingsnio konfigūraciją:

| Profilis      | Riba                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Numatytasis. Politika, pagal kurią buvo matuojami paskelbti kvitai – vaizdų sistema, įrankių dokumentai ir tanki istorija |
| `balanced`    | Išlaiko gyvą būseną natyvią, apsaugo paskutinius 8 posūkius, sutraukia senesnę uždarytą istoriją                          |
| `coding-safe` | Išlaiko autoritetą, įrankių schemas ir gyvą įrankio išvestį natyvią, apsaugo paskutinius 12 posūkių                       |
| `passthrough` | Nukreipia be transformavimo; variklis praleidžiamas                                                                       |

Profilis yra **lubos, o ne grindys**: `mergeCompressionProfileOptions` pakete neleidžia
iškvietėjui perrašyti ir iš naujo atidaryti prarandamo kanalo, kurį profilis uždarė, todėl
žingsnis po žingsnio `preserveSystemPrompt: false` negali iš naujo įjungti sistemos
suspaudimo naudojant `coding-safe`.

Išmatuota šioje kodų bazėje: `coding-safe` ir `balanced` padidina `minCompressChars` iki
maksimumo ir išlaiko sistemą, įrankių schemas bei įrankių rezultatus natyvius, todėl
sesija, kuri dar nesukaupė istorijos, sustoja ties `below_min_chars` ir variklis nieko
netransformuoja. Štai kodėl numatytasis yra `aggressive`, o ne saugiausias profilis.

Paketas išsprendžia savo modelio apimtį ir profilį iš savo aplinkos konfigūracijos.
OmniRoute niekada nedeleguoja sprendimo: adapteris priskiria modelio vartus prie paketo
griežčiausios apimties, todėl pagrindinės aplinkos nustatymai gali tik susiaurinti
leidžiamųjų sąrašą, bet niekada jo neišplėsti už OmniRoute išmatuotų kvitų ribų.

## Variklio registras

Registras gyvena `open-sse/services/compression/engines/registry.ts`. Varikliai sudaro bendrą sutartį:

- `id`: stabilus variklio ID, pvz. `caveman` arba `rtk`
- `apply(text, config)`: senas vykdymo kelias, naudojamas sukrautuose vamzdynuose
- `compress(input, config)`: pirminis vykdymo kelias, grąžinantis tekstą + statistika
- `getConfigSchema()`: grąžina į JSON schemą panašią galiojančios konfigūracijos formą
- `validateConfig(config)`: grąžina `{ valid, errors[] }`

Registruojantis naudojamas `registerCompressionEngine(engine)` (arba `registerEngine` išplėstiniams atvejams), kuris iškviečia `assertValidEngine()` ir `validateConfig(defaultConfig)` prieš priimant. Naudokite `unregisterCompressionEngine(id)`, kad pašalintumėte variklį veikimo metu.

`strategySelector.ts` registruoja įmontuotus variklius prieš pradedant suspaudimą. Tai leidžia peržiūrai, vykdymo laiko glaudinimui, sudėtiniam režimui, bandymams ir būsimiems varikliams naudoti tą patį vykdymo kelią.

### MCP aprašymo suspaudimas (susijęs)

Atskiras registras suglaudina MCP įrankio aprašo metaduomenis registro lygiu — žr. `open-sse/mcp-server/descriptionCompressor.ts` ir [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Jis pakartotinai naudoja „Caveman“ taisykles, bet naudoja įrankio metaduomenis, o ne prašo naudingų krovinių.

### Papildomi įmontuoti varikliai

Be „Caveman“, RTK ir LLMLingua-2, registre pateikiami keli specializuoti be nuostolių / struktūriniai varikliai (naudojami vamzdynuose, žaidimų aikštelėje ir bandymuose):

| Variklis                 | Id               | Ką tai daro                                                                                                                                                                                                                 |
| ------------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                      | `ccr`            | Turinio suspaudimas ir gavimas (H4): pakeičia didelius gretimus teksto blokus į turinį adresuotomis nuorodomis, todėl repeated/large blokai siunčiami vieną kartą, o vėliau nurodomi.                                       |
| aukštis                  | `headroom`       | SmartCrusher (H3 + N5): vienarūšių JSON masyvo naudingųjų apkrovų lentelinis sutankinimas be nuostolių į stulpelinę `[N rows]` formą.                                                                                       |
| jonizatorius             | `ionizer`        | Head/middle/tail eilučių mėginių ėmimas labai dideliems vienarūšiams blokams, išsaugant eliduotą vidurį kaip CCR turinį adresuotą nuorodą.                                                                                  |
| session-dedup            | `session-dedup`  | Su turiniu susijęs kryžminio posūkio dubliavimo panaikinimas (įkvėptas „TokenMizer“): panaikina tekstą, jau matytą ankstesniuose tos pačios sesijos posūkiuose.                                                             |
| skaitymo gyvavimo ciklas | `read-lifecycle` | Pasirinkimas, numatytasis išjungtas. Sutraukia skaitymo įrankio rezultatą į trumpą stuburo dalį, kai griežtai vėliau Read/Write paliečia tą patį kelią. Praradimas ir semantinis: perrašo pranešimą, jau išsiųstą anksčiau. |

**CCR atkūrimo protokolo instrukcija (#8033):** Kai pirmą kartą CCR užklausoje pakeičia ≥ 1 bloką, variklis pateikia vieną idempotentinį `system` pranešimą (pirmaujantis `[CCR protocol]` sentinel), mokydamas skambinantįjį žymeklį → įrankį susitarti: ką reiškia `[CCR retrieve hash=<24hex> chars=N]` žymeklis, kad maiša turi būti nukopijuota pažodžiui (visi 24 hex lock yra klaidingi simboliai) — nerasta“ praleidžia), o `[dedup:ref sha=...]` žymeklis reiškia „pažvelgti atgal į istoriją“, o ne „iškviesti įrankį“. Užrašas suleidžiamas** tik tada, kai skambinančiojo reklamuojamas `tools[]` įrodo, kad jis iš tikrųjų gali pasiekti `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — paprastas su OpenAI suderinamas skambintuvas be šio įrankio niekada negauna nurodymo paskambinti tam, ko jis negali pasiekti. Idempotencija užtikrinama nuskaitant sargybinio pranešimų istoriją prieš įvedant, todėl kelių posūkių užklausos (kurios atkuria ankstesnius pranešimus) nededa raštelio vieną kartą per ėjimą.

### Aktualumas

`compressToolResults` žingsnio nustatymas išjungtas pagal numatytuosius nustatymus. Šis nuostolingas pasirinkimas suteikia tik teksto OpenAI pokalbių ir Anthropic įrankio rezultatus mažiausiai 1 000 simbolių, palyginti su paskutiniu naudotojo posūkiu su tekstu. Rezultatai pažymėti kaip klaidos ir išvestis, kuri atrodo kaip šaltinio kodas, nepažeista. Tuščios eilutės, žymėjimo antraštės, eilutinis kodas, atskirti kodų blokai ir eilutės su skaičiais, keliais, URLs, klaidų priešdėliais, krūvos rėmeliais arba `key=value` poromis išlaikomi už simbolių biudžeto ribų.

## Urvinis žmogus

Urvinio žmogaus režimas orientuotas į normalios prozos semantinį kondensavimą:

- išsaugo aptvertus kodų blokus, URLs, JSON, kelius ir struktūrinius duomenis; neaptvertas kelių eilučių kodas yra apsaugotas tik tada, kai didžioji dalis jo eilučių atrodo kaip kodas (`caveman.ts:241`)
- pašalina užpildą, apsidraudimą, pasikartojantį kontekstą ir daugžodžias jungiamąsias frazes
- palaiko kalbos žinią failų taisyklių paketus `open-sse/services/compression/rules/`
- išlieka pasiekiamas naudojant senus `standard`, `aggressive` ir `ultra` režimus

Prietaisų skydelio paviršius yra `Dashboard -> Context & Cache -> Caveman`.

Caveman prieš srovę praneša apie `~75%` mažiau išvesties žetonų, `65%` vidutinį išvesties sutaupymą `22-87%` diapazone ir `~46%` įvesties glaudinimo įrankį. OmniRoute naudoja „Caveman“ įvesties numerį, kai dokumentuoja sukauptas prompt/context santaupas; Urvinio žmogaus išvesties režimas išlieka atskira atsako elgesio funkcija.

## RTK

RTK režimas sutelktas į komandų ir įrankių išvestį:

- aptinka išvesties klases, tokias kaip `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go testai, TypeScript/Vite/Webpack versijos, ESLint, npm audit/installs, Docker žurnalai, apvalkalas `find`/`grep`, dėklo pėdsakai ir bendrieji žurnalai
- taiko įtaisytuosius JSON filtrus iš `open-sse/services/compression/engines/rtk/filters/` (paleiskite `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` skaičiavimui)
- palaiko RTK stiliaus deklaratyvųjį konvejerį: ANSI pašalinimas, keitimas, suderinimo išvesties trumpasis jungimas, strip/keep eilutės, eilutės sutrumpinimas, head/tail/max-line sutrumpinimas ir tuščias atsarginis
- palaiko patikimus projektų filtrus `.rtk/filters.json` ir pasaulinius filtrus `DATA_DIR/rtk/filters.json`
- pašalinamos ANSI sekos, progreso triukšmas, pasikartojančios eilutės ir nenaudinga generacija
- išsaugo veiksmingus gedimus, įspėjimus, santraukas, pakeistus failus ir uodegos kontekstą
- išsaugo vykdymo rezultatų eilutes (`VET_OK`, `exit code 0`, `SUCCESS`, savo `[rtk:...]` žymeklius) per eilutės etapus: anksčiau buvo apsaugota tik `error`/`fail` stiliaus diagnostika, todėl įtraukimo sąrašas, kuris atitiko vieną `warning:` eilutę, ištrynė vienintelį įrodymą, kad vykdymas buvo sėkmingas.
- paleidžia filtro eilutės trynimo etapus (`includePatterns` / `dropPatterns` / `collapsePatterns`) tik tada, kai komanda patvirtinama (detektoriaus patikimumas `>= 0.5` arba atitiko paties filtro komandų šabloną), nes filtro pasirinkimas taip pat grįžta į turinio reguliariąsias išraiškas ir vienas turinio įvykis yra pasitikėjimo `0.25`: `cat README.md` grįžo kaip dvi eilutės, kurios atitiko `* bullet` filtrą `git-branch`
- pašalina įrankio rezultatą, kuris sujungia kelis failus viename faile (`--- path ---`, `=== path ===`, `<file path=...>`), todėl viduryje esantys failai išlaiko savo antraštę ir turinį, o ne išnyksta už vieno viso blob head/tail iškirpimo
- gali pasirinktinai išsaugoti redaguotą neapdorotą recovery/debugging išvestį naudodamas autentiškus valdymo maršrutus

Prietaisų skydelio paviršius yra `Dashboard -> Context & Cache -> RTK`.

Eksploatacinė informacija apie tinkintus filtrus, pasitikėjimą, patikrinimą ir neapdorotos išvesties atkūrimą veikia [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK prieš srovę praneša apie `60-90%` sutaupymus komandų išvesties glaudinimui. Jo README pavyzdyje parodyta 30 minučių Claude kodo sesija, pereinanti nuo `~118,000` žetonų iki `~23,900` arba `79.7%` išsaugoto.

## LLMLingua-2 (semantinis genėjimas)

LLMLingua-2 režimas veikia** semantinis žetonų genėjimas** apie prozą, naudojant mažą ONNX žetonų klasifikatorių, papildantį taisyklėmis pagrįstus Caveman ir RTK variklius:

- suspaudžia prozą tik nesisteminiuose pranešimuose; aptverti kodų blokai ir kitos išsaugotos konstrukcijos niekada nekeičiamos
- paleidžia `@atjsh/llmlingua-2` backend (ONNX per `@huggingface/transformers`) darbuotojo gijoje, todėl modelio išvada niekada neužblokuoja užklausos įvykio ciklo
- yra** galima sukrauti** (`stackPriority` 35): sukrautame konvejeryje jis veikia po struktūrinių variklių (CCR, session-dedup, headroom, Caveman), bet prieš `ultra`, nes semantinis genėjimas yra efektyviausias jau struktūriškai suglaudintam tekstui — pvz `rtk -> caveman -> llmlingua`
- **nesėkmingai atsidaro esant bet kokiai klaidai** (trūksta pasirenkamų deps, darbuotojo atsiradimo, modelio įkėlimo, išvados arba skirtojo laiko) → originalus tekstas grąžinamas nepakeistas, niekada nėra klaida

Variklio vieta: `open-sse/services/compression/engines/llmlingua/`. Prietaisų skydelio paviršius yra `Dashboard -> Context & Cache -> LLMLingua`.

### Modeliai

Numatytasis modelis yra**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, greitas ). Didesnis tikslumas** BERT bazė** modelis (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) pasiekiamas variklio konfigūracijos `model` lauke. `@huggingface/transformers` tingiai atsisiunčia pasirinktą modelį iš HuggingFace Hub į `${DATA_DIR}/models/llmlingua` pirmojo skambučio metu (`modelStore.ts`); `modelPath` konfigūracijos nepaisymas nukreipia jį į vietinę kopiją (diegimai neprisijungus / su oro tarpais).

### Pasirenkamos priklausomybės ir diegimas pagal pareikalavimą

Apkarpomas LLMLingua vykdymo laiko lygiavertis dėklas yra** neprivaloma** . Dvi pakuotės `optionalDependencies` deklaruojamos kaip `package.json` ir saugomos** išorės** pagal gamybos versiją (`scripts/build/prepublish.ts` jų nesujungia):

| Paketas              | Versija (smeigtukas) | Pastabos                                    |
| -------------------- | -------------------- | ------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`              | Įėjimo paketas; kitus skelbia bendraamžiais |
| `js-tiktoken`        | `^1.0.20`            | Tokenizatorius                              |

`@huggingface/transformers` prisegtas prie `^4.2.0` (bendrinamas su vietiniu įterpimo keliu ir taip pat atsekamas į atskirą rinkinį); `@atjsh/llmlingua-2@2.0.5` bendradarbiauja su `"^3.5.2 || ^4.0.0"`, todėl palaikomi ir Transformers.js v3, ir v4. Nuo 2.0.4 versijos `@atjsh/llmlingua-2` nebereikalauja `@tensorflow/tfjs`, todėl iš SLM krūvos buvo pašalintas didžiausias bendraautoris (TensorFlow.js). Tik du aukščiau pateikti paketai yra genėti SLM. Standartinis `npm install` (dev) pasirenkamą krūvą įdiegia automatiškai, nebent būtų praleistos pasirenkamos priklausomybės.

**Kodėl pagal pareikalavimą:** npm paskelbtas paketas, atskiras paketas ir Docker vaizdo siuntimas** be** šie deps išlikti liekni. Kai jų nėra, sugenda darbuotojo priklausomybės vartai ( `@atjsh/llmlingua-2` sprendimo zondas `worker.ts`) ir variklis** nesėkmingai atsidaro tyliai** — pasirinkus LLMLingua tampa ne-oper (tekstas grąžinamas nepakeistas, klaida neužregistruota). Norėdami suaktyvinti jį apkarpytoje aplinkoje, įdiekite pasirenkamą krūvą:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

Pašalinus `@tensorflow/tfjs` (2.0.4 +), pašalinamas anksčiau dominavęs ~ 800 MB bendradarbis — likęs pėdsakas yra transformers.js + onnxruntime-node vykdymo laikas ir TinyBERT modelis (~ 57 MB), atsisiųstas pirmą kartą naudojant (ne per npm).

Pagal aplinką:

- **Kūrėjas / `npm install`** — įdiegiamas automatiškai, nebent išlaikėte `--omit=optional` (arba `--no-optional`). Nereikia jokių veiksmų.
- **Visuotinis npm (`npm i -g omniroute`) / atskiras** — paleiskite aukščiau esančią diegimo komandą įdiegtų paketų kataloge arba įdiekite iš naujo, nepraleisdami pasirenkamų deps.
- **Docker** — pridėkite diegimo komandą išvestiniame vaizdo sluoksnyje; paskelbtas vaizdas yra plonas pagal dizainą.
- **VPS (PM2)** — įdiekite į programos `node_modules`, tada paleiskite procesą iš naujo, kad darbuotojas iš naujo patikrintų vartus.
- **Next.js atskiras (`npm run build` → `.build/next/standalone/server.js`)** . Komanda patikrina savąsias priklausomybes, sukuria Next.js, tada paleidžia `scripts/build/colocate-standalone.mjs` kai kūrimas sėkmingas. Kolokacijos scenarijus sujungia darbuotoją su esbuild ir nukopijuoja jo pasirenkamas priklausomybes į atskirą medį, nes Next.js pėdsakas jų praleidžia. Kolokacija yra idempotenta, o variklis atsidaro, kai nėra jo priklausomybių.

**Patikrinkite, ar jis aktyvus:** Pasirinkus LLMLingua, tikroji proza iš tikrųjų susitraukia (variklis nustoja atsidaryti), o pirmoji užklausa suaktyvina modelio atsisiuntimą į `${DATA_DIR}/models/llmlingua`. Vartai tyčia tikrina tik `@atjsh/llmlingua-2` — kiti bendraamžiai yra tik ESM ir `require.resolve` meta juos net tada, kai yra — todėl darbuotojas vis tiek atsidaro nesėkmingai, jei `import()` metu kurio nors bendraamžio tikrai trūksta.

## Sudėtinės grandinės

Sudėtiniu režimu grandinės veiksmai vykdomi iš eilės. Numatytoji seka:

```txt
rtk -> caveman
```

Naudokite ją programavimo agento seansams, kuriuose užklausa sujungia komandų išvestį su žmogaus ar asistento tekstu. RTK pirmiausia sumažina perteklinius įrankių žurnalus, tada Caveman suglaudina likusią natūralią kalbą.

Grandinės veiksmai konfigūruojami naudojant `stackedPipeline` glaudinimo nuostatose arba per glaudinimo derinius.

Kai abu moduliai sumažina tą patį tinkamą turinį, sutaupymas sumuojasi:

```txt
combined = 1 - (1 - RTK sutaupymas) * (1 - Caveman įvesties sutaupymas)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP prieinamumo medžio filtras

MCP prieinamumo medžio išmanusis filtras yra po vykdymo veikiantis glaudinimo sluoksnis, taikomas MCP **įrankių rezultatams**, o ne užklausoms ar kontekstui. Jis skirtas išsamiam prieinamumo medžių ir naršyklės momentinių kopijų turiniui, kurį grąžina tokie įrankiai kaip Playwright, kompiuterio valdymo ir naršyklės automatizavimo MCP serveriai.

### Ką jis atlieka

1. **Triukšmo šalinimas** — pašalina tuščius bendruosius ar tekstinius įrašus (`- generic:`, `- text: ""`)
2. **Gretimų elementų sutraukimas** — kai ≥ `collapseThreshold` (numatytoji reikšmė 30) iš eilės einančių eilučių yra struktūriniai pasikartojimai, jos sutraukiamos paliekant pirmąsias `collapseKeepHead` (numatytoji reikšmė 10) eilučių + kiekio suvestinę + paskutines `collapseKeepTail` (numatytoji reikšmė 5) eilutes
3. **Nuorodų išsaugojimas** — Playwright ir kompiuterio valdymui būtini `[ref=eXX]` inkarai niekada nekeičiami
4. **Griežtas sutrumpinimas** — jei po sutraukimo tekstas vis dar viršija `maxTextChars` (numatytoji reikšmė 50 000), jis sutrumpinamas pridedant naršymo užuominą, kad agentas galėtų tęsti darbą

### Modulio vieta

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() pradžios taškas
  collapseRepeated.ts ← gretimų elementų sutraukimo algoritmas
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfigūracija

Valdoma naudojant `compression.mcpAccessibility` visuotinėse nuostatose (migracija 056). Numatytoji konfigūracija:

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

Filtras taikomas tik tiems įrankių rezultatų duomenims, kurių `type` yra `"text"` ir kurių ilgis viršija `minLengthToProcess`. Jis neturi įtakos užklausų glaudinimui ar užklausų duomenims.

### Tikėtinas sutaupymas

Naršyklės momentinių kopijų įrankių rezultatų apimtis sumažėja 60–80 %, priklausomai nuo puslapio sudėtingumo. Sutraukimo algoritmo sudėtingumas pagal eilučių skaičių yra O(n), todėl jis beveik nepadidina delsos.

### Šio filtro ir pirmiau aprašytų glaudinimo modulių palyginimas

| Aspektas        | Caveman / RTK / Stacked    | MCP prieinamumo filtras                |
| --------------- | -------------------------- | -------------------------------------- |
| Tikslas         | Užklausos / kontekstas     | MCP įrankių rezultatai                 |
| Suaktyvinimas   | Glaudinimo režimo nuostata | `compression.mcpAccessibility.enabled` |
| Taikymo sritis  | Visi SSE pranešimai        | Tik įrankių rezultatai                 |
| Nuorodų inkarai | Netaikoma                  | Visada išsaugomi                       |

---

## Glaudinimo deriniai

Glaudinimo deriniai – tai pavadinti glaudinimo profiliai, kuriuos galima priskirti maršruto parinkimo deriniams:

- `compression_combos`: saugo režimą, konvejerį, RTK konfigūraciją, kalbos konfigūraciją ir numatytojo pasirinkimo žymą
- `compression_combo_assignments`: susieja glaudinimo derinį su maršruto parinkimo deriniu
- vykdymo aplinkos integracija pirmiausia nustato priskirtą glaudinimo derinį, o tik tada taiko bendrąsias derinių perrašas
- analizėje pateikiami `compression_combo_id` ir `engine`

Valdymo skydelio vieta: `Dashboard -> Context & Cache -> Compression Combos`.

## Būtinosios sąlygos / operatoriaus vadovas (CCR ir seansų deduplikavimas)

CCR (`ccr`) ir `session-dedup` pakeičia arba pašalina tekstą ir palieka **žymę**. Šiame skyriuje pateikiama operatoriaus informacija, kaip prijungti klientą, perskaityti dvi žymes ir gauti arba diagnozuoti pašalintą turinį. Kiekvieno variklio veikimo principai aprašyti pirmiau; čia paaiškinama, „kaip tai paleisti“.

### Transportai ir galiniai punktai

MCP serverį, kuris suteikia prieigą prie CCR įrankių, galima pasiekti trimis būdais. Numatytoji bazinė URL reikšmė yra `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transportas                               | URL / komanda                           | Pastabos                                                                                                                               |
| ----------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Srautinis HTTP (klientui, rekomenduojama) | `http://localhost:20128/api/mcp/stream` | Galinis punktas, su kuriuo šiuo metu susisiekia MCP klientai.                                                                          |
| Senasis SSE singleton                     | `http://localhost:20128/api/mcp/sse`    | Senesnis singleton transportas. Jis **uždaro** srautinius seansus; naudokite `streamable-http` klientus su `/api/mcp/stream`, o ne šį. |
| stdio                                     | `omniroute --mcp`                       | Skirta IDE MCP konfigūracijai, kuri paleidžia procesą. Nėra `--dev` vėliavėlės; `omniroute --mcp` yra stdio įvesties taškas.           |

### Saugyklos lygiai (kas išlieka paleidus iš naujo)

CCR yra **dviejų lygių** saugykla, o ne tik atmintyje esanti saugykla:

- **Karštasis atminties lygis** — vieno bloko riba yra 2 MiB, vieno pagrindinio subjekto — 16 MiB, visuotinė — 64 MiB. Įrašų TTL pagal numatytuosius nustatymus yra 24 h (daugiausia 7 dienos). Visam MCP gavimui iš atminties taikoma 256 KiB riba; vis tiek didesnius blokus galima pasiekti naudojant diapazonų / grep režimus.
- **Patvarus SQLite lygis** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, įjungtas pagal numatytuosius nustatymus) — palaiko atminties lygį, todėl blokas išlieka pašalinus jį iš LRU, paleidus sistemą iš naujo arba gavimui patekus į kitą egzempliorių. Eilutėje išsaugomas bloko TTL, todėl blokas, kurio TTL baigėsi, pašalinamas iš abiejų lygių.

Trys apsaugos mechanizmai riboja patvarų lygį — blokas lieka tik atmintyje, kai:

1. blokas yra didesnis nei **512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. vykdymo aplinka yra debesijos aplinka (nėra vietinio disko);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Taigi teiginys „blokas dingo“ ne visada reiškia, kad sistema buvo paleista iš naujo: mažesnis nei 512 KB blokas vietinėje, ne debesijos vykdymo aplinkoje išlieka paleidus sistemą iš naujo per patvarų lygį, kol baigiasi jo TTL, jei jo patvarus įrašymas buvo sėkmingas. Šis įrašymas atliekamas geriausiomis pastangomis ir ne užklausos apdorojimo kelyje: jis atmetamas, kai jau laukiama 1 000 patvarių įrašymų, užregistruojama SQLite rašymo klaida (`[ccr] durable persist failed`), tačiau pakartotinis bandymas neatliekamas; be to, dėl gedimo prieš atliekant atidėtą įrašymą jis taip pat prarandamas. Toks blokas lieka tik atmintyje ir paleidus sistemą iš naujo dingsta. Kintamąjį rasite [Aplinkos nuorodoje](../reference/ENVIRONMENT.md).

### Dvi žymės

| Žymė                                  | Reikšmė                                                                                                                                                       | Ką turėtų daryti modelis                                                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Didelis blokas buvo išsaugotas pagal turinio adresą.                                                                                                          | Iškvieskite `omniroute_ccr_retrieve`, naudodami **pažodžiui nukopijuotą 24 šešioliktainių simbolių maišą**, kad gautumėte pradinį tekstą.                                                 |
| `[dedup:ref sha=…]`                   | `session-dedup` pašalino tekstą, kuris jau buvo išsiųstas ankstesniame to paties seanso cikle. Tai yra **tyčinis grįžimas atgal**, o ne praradimas ar klaida. | **Nekvieskite jokio įrankio** ir nebandykite jo „atkurti“. Pirmasis teksto pasirodymas yra kanoninė kopija; dabartinis ciklas niekada neperrašomas, jis deduplikuojamas vėlesniame cikle. |

Grįžimas naudojant `[dedup:ref]` yra sąmoningas protokolo sprendimas — išankstinis atkūrimas prieš siunčiant nevykdomas. Vertinkite tai kaip pranešimą „šis tikslus tekstas jau anksčiau buvo perduotas šio seanso metu“.

### Būtinosios kliento sąlygos

- **Raktas (stdio):** stdio kviečiantysis neturi kiekvienos užklausos tapatybės, todėl autentifikuojamas naudojant `OMNIROUTE_API_KEY` (nustatytą MCP serverio `env`). Be jo kviečiantysis yra anoniminis, todėl įrankiai, kuriems reikalingas principialas, gali veikti ribotai.
- **`tools[]` yra injekcijos sąlyga.** CCR retrieve-protocol instrukcija (#8033) įterpiama **tik** tada, kai užklausos nurodytas `tools[]` įrodo, kad klientas iš tikrųjų gali pasiekti `omniroute_ccr_retrieve`. Atitiktis tikrinama pagal galinį segmento pavadinimą, apribotą skirtuku (`__`, `.`, `/`, `:`) — niekada neieškoma paprastos poeilutės — todėl vardų sritį turintis pavadinimas, pvz., `mcp__gateway__omniroute_ccr_retrieve`, taip pat laikomas atitinkančiu. Jei `tools[]` nėra arba jis neatitinka, instrukcija _neįterpiama_ — taip numatyta pagal paskirtį.
- **`codemode:false` („OpenCode“ klientai).** „OpenCode“ pagal numatytuosius nustatymus naudoja „Code Mode“, kuris modeliui pateikia tik savo vietinius įrankius ir **neįtraukia** MCP įrankių į vietinį `tools[]` sąrašą. MCP serverio įraše nustatykite `codemode: false`, kad būtų pateikti `omniroute_ccr_*` įrankiai. Tai yra **kliento**, o ne „OmniRoute“ nuostata. „OpenCode“ įrankį pavadina `<server>_<tool>`, todėl serveris, pavadintas `omniroute`, pateikia `omniroute_omniroute_ccr_retrieve`; `_` yra vienas iš atpažįstamų skirtukų, todėl CCR instrukcija įterpiama naudojant šį pavadinimą, kai užklausoje yra CCR žymeklis.
- **Principialai.** Saugykla ir gavimas izoliuojami pagal autentifikuotą principialą (pagal API raktą). Raktas mato tik savo blokus.

### Įrankių sritys

Srities vykdymas visada įjungtas siauros srities HTTP/SSE kviečiantiesiems. `omniroute_` CCR įrankiams reikalinga:

| Įrankis                  | Sritis              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Jei srities nėra, grąžinamas **MCP įrankio klaidos rezultatas** (`isError: true`, o ne HTTP 403 — `403 LOCAL_ONLY` yra atskira autentifikavimo apsauga, taikoma tik vietinio ciklo maršrutui): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimalus nuotolinis raktas gali turėti `mcp:connect` (autorizuoja `/api/mcp/` tik vietiniam naudojimui skirtą išimtį) ir konkrečią reikalingą skaitymo / rašymo sritį.

### Klientų matrica

| Klientas              | Transportas                                     | Naudotina konfigūracija                                                                                                                                                                                                                       | Ar pateikiamas `tools[]`? (→ įterpiama CCR instrukcija)                                                                                                                   |
| --------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code           | `streamable-http`                               | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                             | Taip — suderinamas su MCP; įterpiama.                                                                                                                                     |
| Cursor / Cline        | `stdio` **arba** `streamable-http`              | stdio: `omniroute --mcp` su `OMNIROUTE_API_KEY` `env`; arba nuotolinis MCP įrašas, nurodantis `http://localhost:20128/api/mcp/stream` (žr. [Sąrankos vadovas → MCP kliento konfigūracija](../guides/SETUP_GUIDE.md#mcp-client-configuration)) | Taip — pateikite `omniroute_ccr_*` įrankius.                                                                                                                              |
| OpenCode              | `streamable-http`                               | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, taip pat `codemode: false`                                                                                                                                          | Įrankiai pateikiami tik su `codemode: false`; tada instrukcija įterpiama pavadinimu `omniroute_omniroute_ccr_retrieve` (žr. [Kliento prielaidos](#client-prerequisites)). |
| Suderinamas su OpenAI | Su OpenAI suderinamas HTTP (pokalbių užbaigtys) | standartinis pokalbių užbaigčių klientas, naudojantis su OpenAI suderinamą galinį punktą                                                                                                                                                      | **Niekada** — paprastam su OpenAI suderinamam kviečiančiajam niekada nenurodoma kviesti įrankio, todėl instrukcija neįterpiama.                                           |

### Gavimo apribojimai ir puslapiavimas

MCP įrankių tekstiniai rezultatai apkarpomi ties `mcpAccessibility.maxTextChars` (numatytoji reikšmė — `50000`). Visas `full` bloko gavimas apribotas iki 256 KiB — **neriboto `full` gavimo nėra**. Kai bloko `chars=N` reikšmė didelė, vietoj viso jo gavimo naudokite puslapiavimą:

- Bendra taisyklė: **`chars > 40000` → naudokite `mode`**, niekada nenaudokite paprasto `full` gavimo.
- `mode:"grep"` — regex `pattern` taikomas eilutėms po vieną, grąžinama iki 1 000 atitinkančių eilučių (`unique: true` pašalina pasikartojimus); tai pigiausias būdas, kai reikia „rasti vieną reikalingą eilutę“.
- `mode:"lines"` — eilučių intervalas, kurio indeksavimas pradedamas nuo 1; reikia ir `start`, ir `end`.
- `mode:"head"` / `mode:"tail"` — pirmosios / paskutinės `n` eilučių.
- `mode:"stats"` — eilučių, simbolių ir baitų skaičius be turinio.

Naudokite `mode:"lines"` su `start` / `end`, kad ilgą bloką pereitumėte puslapiais, o ne prašytumėte viso jo iš karto.

### Įrankių pavadinimai

Retrieve įrankis šiuo metu vadinamas `omniroute_ccr_retrieve` (`omniroute_` priešdėlis yra pasenęs būdas išvengti vardų kolizijų tarp serverių). Švaresnis įrankio pavadinimas su apriboto ilgio galūne ir MCP JSON rezultatų sutrumpinimo viduryje eilutės pataisa yra stebimi kaip tolesni upstream darbai; šiame puslapyje dokumentuojama tik dabartinė, išleista elgsena.

### Sesijos gyvavimo ciklas

„Streamable-HTTP“ sesijos pasibaigia dėl neveikimo, o serveris jas pašalina; neaktyvumo laikotarpį nustato `OMNIROUTE_MCP_SESSION_IDLE_MS` (numatytoji reikšmė – 5 minutės; ji nurodoma pagal pavadinimą, o ne kaip užkoduota reikšmė, todėl šis puslapis nepasens pasikeitus reikšmei). Neveikimo pašalintos sesijos požymis yra HTTP 404 su `Unknown Mcp-Session-Id` — sprendimas yra prisijungti iš naujo arba paleisti sesiją iš naujo, **o ne** pakeisti raktą, pakeisti sritį ar pervadinti įrankį.

## API sąsaja

| Maršrutas                              | Paskirtis                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| `/api/settings/compression`            | Visuotiniai glaudinimo nustatymai (įskaitant `mcpAccessibility` konfigūraciją) |
| `/api/compression/preview`             | Bet kurio glaudinimo režimo peržiūra                                           |
| `/api/compression/language-packs`      | Galimų Caveman kalbos paketų sąrašas                                           |
| `/api/context/caveman/config`          | Caveman nustatymų alternatyvusis vardas                                        |
| `/api/context/rtk/config`              | RTK numatytosios reikšmės ir nustatymai                                        |
| `/api/context/rtk/filters`             | RTK filtrų katalogas                                                           |
| `/api/context/rtk/test`                | RTK peržiūros / testavimo galinis taškas                                       |
| `/api/context/rtk/raw-output/[id]`     | Autentifikuotas užmaskuotos neapdorotos išvesties atkūrimas                    |
| `/api/context/combos`                  | Glaudinimo derinių CRUD                                                        |
| `/api/context/combos/[id]/assignments` | Priskyrimų maršruto parinkimo deriniams CRUD                                   |
| `/api/context/analytics`               | Alternatyvusis glaudinimo analizės vardas                                      |

Valdymo maršrutams reikalingas valdymo autentifikavimas arba API rakto politikos patikros.

## MCP įrankiai

Glaudinimo funkcija pateikia penkis MCP įrankius:

| Įrankis                             | Aprėptis            | Paskirtis                                   |
| ----------------------------------- | ------------------- | ------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Nustatymai, analizė ir podėlio statistika   |
| `omniroute_compression_configure`   | `write:compression` | Visuotinių nustatymų atnaujinimas           |
| `omniroute_set_compression_engine`  | `write:compression` | Režimo ir pasirenkamo konvejerio nustatymas |
| `omniroute_list_compression_combos` | `read:compression`  | Glaudinimo derinių sąrašas                  |
| `omniroute_compression_combo_stats` | `read:compression`  | Derinių / variklių analizės nuskaitymas     |

## Aprėptis ir išimtys

**Įterpiniai niekada neglaudinami.** `open-sse/handlers/embeddings.ts` niekada nekviečia jokio
glaudinimo variklio – užklausos / atsakymo turiniai perduodami vykdytojui nepakeisti.
Šiuo metu tai užtikrinama struktūriškai (įterpinius ir pokalbių užbaigimus apdoroja atskiros
tvarkyklės), o ne vykdymo aplinkos patikra, tačiau tai reiškia, kad #8034 nurodyta vektorių
iškraipymo problema neturi jokio poveikio paviršiaus įterpinių kelyje.

**Atskiram modeliui / galiniam taškui taikomas išimčių filtras (#8034).** Pokalbių užbaigimų
atveju operatorius gali nurodyti modelių ID / `provider/model` paskirties vietas, kurios
niekada neturi būti glaudinamos – ši apsaugos priemonė naudinga, jei ateityje glaudinimas
būtų prijungtas arčiau su įterpiniais susijusio kelio, ir apskritai naudinga bet kuriam
modeliui, kuriam svarbi tiksli, baitas po baito nekintanti užklausa (deterministiniai
vertinimai, podėliui jautrūs prefiksai ir t. t.).

- Nustatymų laukas: `exclusions?: string[]` visuotinėje glaudinimo konfigūracijoje
  (`GET`/`PUT /api/settings/compression`), išsaugomas naudojant esamą `key_value` glaudinimo
  vardų sritį (`src/lib/db/compression.ts`) – naujos lentelės nereikia.
- Valdymo skydelio kortelė: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Šablonų sintaksė: `*` yra vienintelis pakaitos simbolis. Visi kiti reguliariųjų išraiškų
  metasimboliai šablone prieš atitikties tikrinimą yra apsaugomi, todėl `gpt-5.6` atitinka
  tik pažodinę eilutę, o ne `gpt-5x6` (atsparu ReDoS, apribota, nėra įdėtųjų kvantifikatorių).
  Šablonų atitiktis, neatsižvelgiant į raidžių registrą, tikrinama ir pagal vien modelio ID,
  ir pagal sudėtinę `provider/model` reikšmę – `gpt-5-6`, `openai/gpt-5-6` ir `openai/*`
  veikia, o vien `*` pašalina iš glaudinimo visus modelius.
- Atitikties nustatymas: `isCompressionExcluded()` / `normalizeCompressionExclusions()`
  faile `open-sse/services/compression/exclusions.ts`. `chatCore.ts` patikrina, ar paskirties
  vieta neįtraukta į išimtis, iškart po glaudinimo nustatymų nustatymo, **dar prieš paleidžiant
  bet kurį variklį**, ir atitiktį traktuoja lygiai taip pat, kaip visuotinai išjungtą
  glaudinimą – įrodyta, kad užklausos turinys išlieka identiškas baitų lygmeniu. Praleidimas
  užregistruojamas naudojant `writeCompressionSkip(..., "excluded")`, kad būtų matomas
  analizėje.
- Numatytoji reikšmė (tuščias sąrašas arba jo nėra): veikimas identiškas buvusiam iki #8034 –
  niekas neįtraukiama į išimtis.

## Žinomi apribojimai

- **LLMLingua-2 (SLM) reikia kartu įdiegtų pasirenkamųjų priklausomybių.** Vykdymo procesas produkcinėje versijoje veikia tik tada, kai `@atjsh/llmlingua-2` ir susijusios priklausomybės yra kartu įdiegtos į `dist/node_modules` (žr. `scripts/build/colocateOptionals.mjs`, #4286). Be jų variklis saugiai grąžina pradinį tekstą. Vykdymo proceso nustatymas nebepriklauso nuo `import.meta.url` (atskirame pakete jis neveikia) — kaip atskaitos tašką jis naudoja vykdymo aplinkos cwd / `argv[1]`.
- **Caveman kalbų paketai `de` / `fr` / `ja` yra daliniai.** Juose pateikiamos `context` + `filler` + `structural` taisyklės, tačiau nėra `dedup` / `ultra` paketų, todėl toms kalboms `ultra` intensyvumas nėra stipresnis už `full` (naudojamos tik jų pačių taisyklės — nėra nebylaus atsarginio perėjimo prie angliškų `dedup`/`ultra` taisyklių, kurios sugadintų tekstą užsienio kalba). `en` / `es` / `id` / `pt-BR` paketai yra išsamūs. Laukiami `dedup.json` + `ultra.json` papildymai daliniams paketams.
- **Sudėtinės telemetrijos duomenyse pateikiami tik glaudinimą atlikę varikliai.** Sudėtinio konvejerio veiksmas, kurio variklis buvo paleistas, bet nesutaupė vietos (0 %), grąžina `stats:null`, todėl nėra rodomas `engineBreakdown` — jo neįmanoma atskirti nuo praleisto veiksmo. Norint atskirti „paleista, 0 %“ nuo „praleista“, reikėtų pakeisti išskaidymo modelį, todėl tai atidedama.

## Patvirtinimas

Šios srities vartai yra šie:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
