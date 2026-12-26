# Compression Engines (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Az OmniRoute tömörítése motorkontraktusokra épül. Egy mód futtathat közvetlenül egy motort
(`caveman` vagy `rtk`), illetve egy determinisztikus, egymásra épülő feldolgozási folyamatot, amely több motort hajt végre sorrendben.

## Módok

| Mód          | Motor útvonala                                                                          | Szándékolt bemenet                                  |
| :----------- | :-------------------------------------------------------------------------------------- | :-------------------------------------------------- |
| `off`        | none                                                                                    | Pontos prompt megőrzés                              |
| `lite`       | Caveman lite segítők                                                                    | Alacsony kockázatú, mindig aktív tisztítás          |
| `standard`   | Caveman                                                                                 | Természetes nyelvi prompt sűrítés                   |
| `aggressive` | Caveman + előzmény/eszköz összefoglalók                                                 | Hosszú csevegési munkamenetek                       |
| `ultra`      | Caveman + metsző segítők                                                                | Kontextuskorlát helyreállítása                      |
| `rtk`        | RTK                                                                                     | Terminál, shell, build, teszt és git kimenet        |
| `omniglyph`  | OmniGlyph                                                                               | Kontextus képként a natív szolgáltatói vezetéken    |
| `stacked`    | Pipeline. Az alapértelmezett kérés `session-dedup -> lite`. Az `rtk -> caveman` opt-in. | Vegyes eszközlogok és próza, maximális megtakarítás |

### OmniGlyph tömörítési profilok

Az `omniglyph` motor (csomag `omniglyph`, 1.4.0+) elfogad egy elnevezett szemantikai profilt, amelyet
globálisan az `omniglyph.profile` beállításon keresztül lehet megadni a tömörítési beállításokban, vagy lépésenként a
stacked pipeline lépéskonfigurációján keresztül:

| Profil        | Határ                                                                                                           |
| :------------ | :-------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Alapértelmezett. A közzétett nyugták által mért irányelv — képrendszer, eszköz dokumentációk és sűrű előzmények |
| `balanced`    | Megőrzi az élő állapotot natívan, védi az utolsó 8 fordulatot, összevonja a régebbi lezárt előzményeket         |
| `coding-safe` | Megőrzi a jogosultságot, az eszközsémákat és az élő eszköz kimenetet natívan, védi az utolsó 12 fordulatot      |
| `passthrough` | Átirányít átalakítás nélkül; a motor kihagyásra kerül                                                           |

A profil egy **plafon, nem padló**: a csomagban található `mergeCompressionProfileOptions`
megtagadja, hogy egy hívó felülírja és újra megnyisson egy veszteséges sávot, amelyet a profil lezárt,
így egy lépésenkénti `preserveSystemPrompt: false` nem tudja újra engedélyezni a rendszer tömörítését `coding-safe` alatt.

Ezen a kódbázison mérve: a `coding-safe` és a `balanced` a `minCompressChars` értékét a
maximumra emeli, és a rendszert, az eszközsémákat és az eszközeredményeket natívan tartja,
így egy olyan munkamenet, amely még nem gyűjtött előzményeket, megáll a `below_min_chars`
értéknél, és a motor semmit sem alakít át. Ezért az alapértelmezett az `aggressive` a
legbiztonságosabb profil helyett.

A csomag a saját modell hatókörét és profilját a környezeti konfigurációjából oldja fel.
Az OmniRoute soha nem delegálja a döntést: az adapter a modellkaput a csomag legszigorúbb
hatóköréhez rögzíti, így a gazdakörnyezet beállításai csak szűkíthetik az engedélyezési
listát, soha nem szélesíthetik azt az OmniRoute által mért nyugtákon túl.

## Motornyilvántartás

A rendszerleíró adatbázis `open-sse/services/compression/engines/registry.ts` ban található. A motorok közös szerződést kötnek:

- `id`: stabil motorazonosító, például `caveman` vagy `rtk`
- `apply(text, config)`: a halmozott folyamatok által használt örökölt végrehajtási útvonal
- `compress(input, config)`: elsődleges végrehajtási útvonal, amely szöveget ad vissza + stats
- `getConfigSchema()`: az érvényes konfiguráció JSON-sémaszerű alakját adja vissza
- `validateConfig(config)`: `{ valid, errors[] }` adja vissza

A regisztráció `registerCompressionEngine(engine)` (vagy haladó esetekben `registerEngine` ) használja, amely meghívja `assertValidEngine()` és `validateConfig(defaultConfig)` az elfogadás előtt. `unregisterCompressionEngine(id)` segítségével távolítsa el a motort futás közben.

`strategySelector.ts` a sűrítés megkezdése előtt regisztrálja a beépített motorokat. Ez lehetővé teszi, hogy az előnézet, a futásidejű tömörítés, a halmozott mód, a tesztek és a jövőbeli motorok ugyanazt a végrehajtási útvonalat használják.

### MCP leírás tömörítése (kapcsolódó)

Egy külön beállításjegyzék tömöríti MCP eszközleíró metaadatokat — rendszerleíró adatbázis szintjén, lásd `open-sse/mcp-server/descriptionCompressor.ts` és [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Újra felhasználja a Caveman-szabályokat, de az eszközök metaadatai alapján működik, nem pedig a hasznos terheket kéri.

### További beépített motorok

A Caveman, RTK és LLMLingua-2 mellett a nyilvántartó több speciális veszteségmentes / szerkezeti motort szállít (halmozott csővezetékekhez, játszótérhez és tesztekhez):

| Motor               | Id               | Mit csinál                                                                                                                                                                                                                           |
| ------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CCR                 | `ccr`            | Content-Compress-Retrieve (H4): a nagy összefüggő szövegblokkokat tartalom-címzett hivatkozásokra cseréli, így repeated/large blokkokat egyszer küldi el, majd hivatkozik rájuk.                                                     |
| fejtér              | `headroom`       | SmartCrusher (H3 + N5): homogén JSON-tömb hasznos terhek veszteségmentes táblázatos tömörítése oszlopos `[N rows]` formába.                                                                                                          |
| ionizáló            | `ionizer`        | Head/middle/tail sor mintavételezés nagyon nagy homogén blokkokhoz, az elided közepét CCR tartalom-címzett referenciaként tárolva.                                                                                                   |
| session-dedup       | `session-dedup`  | Tartalomközpontú körök közötti deduplikáció (TokenMizer által inspirált): kiküszöböli a munkamenet korábbi fordulóiban már látott szöveget.                                                                                          |
| olvasási életciklus | `read-lifecycle` | Feliratkozás, alapértelmezés szerint ki. Összecsukja az olvasási eszköz eredményét egy rövid csonkba, ha egy szigorúan későbbi Read/Write ugyanazt az utat érinti. Veszteséges és szemantikus: átírja a korábban elküldött üzenetet. |

**CCR retrieve-protocol utasítás (#8033):** Amikor először CCR lecseréli ≥ 1 blokkot egy kérésben, a motor egyetlen, idempotens `system` üzenetet fűz (a `[CCR protocol]` őrzővel vezet), amely megtanítja a hívónak a jelölőt → tool kontraktus: mit jelent a `[CCR retrieve hash=<24hex> chars=N]` marker, hogy a hash-t szó szerint kell másolni (mind a 24 hexa zárolás oka valószínűleg nem található" hiányzik), és a — `[dedup:ref sha=...]` azt jelenti, hogy "nézz vissza a történelembe", nem pedig "hívd a szerszámot". A jegyzet be van fecskendezve** csak akkor, ha a hívó által hirdetett `tools[]` bizonyítja, hogy valóban elérheti `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — egy egyszerű OpenAI-kompatibilis hívó az eszköz nélkül soha nem kap utasítást arra, hogy olyat hívjon meg, amit nem tud elérni. Az idempotenciát úgy kényszerítik ki, hogy a beadás előtt átvizsgálják az üzenetelőzményeket az őrszem után, így a többfordulós kérések (amelyek a korábbi üzeneteket játsszák le) nem halmozzák fel körönként egyszer a jegyzetet.

### Relevancia

A `compressToolResults` lépés beállítása alapértelmezés szerint ki van kapcsolva. Ez a veszteséges feliratkozás a csak szöveges OpenAI csevegés és Anthropic eszköz legalább 1000 karakteres eredményeit a legutóbbi, szöveges felhasználói körhöz képest. A hibaként megjelölt eredményeket és a forráskódnak tűnő kimenetet érintetlenül hagyja. Az üres sorok, a Markdown címsorok, a soron belüli kódok, az elkerített kódblokkok és a számokat, útvonalakat, URLs, hibaelőtagokat, veremkereteket vagy `key=value` párokat tartalmazó sorok a karakter-költségvetésen kívül maradnak.

## Barlanglakó ősember

A Caveman mód a normál próza szemantikai sűrítésére összpontosít:

- megőrzi az elkerített kódblokkokat, URLs, JSON, útvonalakat és strukturált adatokat; a bekerítetlen többsoros kód csak akkor védett, ha sorainak túlnyomó többsége kódnak (`caveman.ts:241`) hasonlít
- eltávolítja a kitöltést, a fedezetet, az ismétlődő kontextust és a bőbeszédű összekötő kifejezéseket
- támogatja a nyelvtudatos fájlszabálycsomagokat a `open-sse/services/compression/rules/`
- elérhető marad a régi `standard`, `aggressive` és `ultra` módokon keresztül

A műszerfal felülete `Dashboard -> Context & Cache -> Caveman`.

A Caveman upstream `~75%` kevesebb kimeneti tokenről, `65%` átlagos kimeneti megtakarításról számol be a `22-87%` tartománnyal rendelkező benchmarkokban és egy `~46%` bemenet-tömörítő eszközről. OmniRoute a Caveman bemeneti oldali számát használja a halmozott prompt/context megtakarítások dokumentálásakor; A Caveman kimeneti mód külön válasz-viselkedési funkció marad.

## RTK

RTK mód a parancs- és eszközkimenetre összpontosít:

- olyan kimeneti osztályokat észlel, mint `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go tesztek, TypeScript/Vite/Webpack buildek, ESLint, npm audit/installs, Docker naplók, shell `find`/`grep`, veremnyomok és általános naplók
- alkalmazza a `open-sse/services/compression/engines/rtk/filters/` beépített JSON szűrőit (futtassa `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` a számláláshoz)
- támogatja az RTK-stílusú deklaratív folyamatot: ANSI lehúzás, csere, egyeztető kimenet rövidzárlat, strip/keep sorok, soronkénti csonkítás, head/tail/max-line csonkítás és on-empty tartalék
- Támogatja a bizalmi projektszűrőket `.rtk/filters.json` ban és a globális szűrőket `DATA_DIR/rtk/filters.json` ben
- ANSI szekvenciák, folyamatzaj, ismétlődő sorok és nem hasznos kazánok kivágása
- megőrzi a végrehajtható hibákat, a figyelmeztetéseket, az összefoglalókat, a módosított fájlokat és a kontextust
- megőrzi a futás eredménysorait (`VET_OK`, `exit code 0`, `SUCCESS`, saját `[rtk:...]` jelölői) a sorszakaszokon keresztül: korábban csak `error`/`fail` stílusú diagnosztika volt védve, így az egy `warning:` sornak megfelelő beillesztési lista törölte az egyetlen bizonyítékot, hogy a futás sikeres volt
- csak akkor futja le a szűrő sortörlési szakaszait (`includePatterns` / `dropPatterns` / `collapsePatterns`), ha a parancsot megerősítették (detektor konfidencia `>= 0.5`, vagy a szűrő saját parancsmintája megegyezik), mert a szűrő kiválasztása szintén visszaesik a tartalom regexeire, és egy tartalomlekérés a bizalmi `0.25`: `cat README.md` visszatért, mint a két `* bullet` `git-branch` megfelelő sor
- kiiktat egy olyan eszközeredményt, amely fájlonként több fájlt is összefűz (`--- path ---`, `=== path ===`, `<file path=...>`), így a középen lévő fájlok megtartják fejlécüket és tartalmukat ahelyett, hogy eltűnnének egy egész blob head/tail vágás mögé.
- opcionálisan megőrizheti a redaktált nyers kimenetet recovery/debugging számára hitelesített felügyeleti útvonalakon keresztül

A műszerfal felülete `Dashboard -> Context & Cache -> RTK`.

Az egyéni szűrők, a bizalom, az ellenőrzés és a nyers kimenet helyreállításának működési részletei [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md) ban.

RTK upstream `60-90%` megtakarításokat jelent a parancs-kimeneti tömörítéshez. A README példája egy 30 perces Claude Code munkamenetet mutat be, amely `~118,000` tokentől `~23,900`-ig vagy `79.7%` elmentettig megy.

## LLMLingua-2 (szemantikus metszés)

LLMLingua-2 mód teljesít** szemantikus token metszés** prózában egy kis ONNX token osztályozóval, amely kiegészíti a szabályalapú Caveman és RTK motorokat:

- csak a nem rendszerüzenetekben tömöríti a prózát; a bekerített kódblokkok és más megőrzött konstrukciók soha nem változnak meg
- a `@atjsh/llmlingua-2` háttérprogramot (ONNX via `@huggingface/transformers`) egy worker szálban futtatja, így a modellkövetkeztetés soha nem blokkolja a kérés eseményhurkot
- van** egymásra rakható** (`stackPriority` 35): halmozott csővezetékben a szerkezeti motorok (CCR, session-dedup, headroom, Caveman) után fut, de `ultra` előtt, mivel a szemantikai metszés a már szerkezetileg tömörített szövegeknél a leghatékonyabb — pl `rtk -> caveman -> llmlingua`
- **hiba megnyílik bármilyen hiba esetén** (hiányzik az opcionális deps, a worker spawn, a modell betöltése, a következtetés vagy az időtúllépés) → az eredeti szöveg változatlan formában kerül visszaadásra, soha nem hiba

Motor helye: `open-sse/services/compression/engines/llmlingua/`. A műszerfal felülete `Dashboard -> Context & Cache -> LLMLingua`.

### Modellek

Az alapértelmezett modell a**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, gyors). Nagyobb pontosságú** BERT-bázis** modell (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) a motorkonfiguráció `model` mezőn keresztül érhető el. `@huggingface/transformers` lustán letölti a kiválasztott modellt a HuggingFace Hubból `${DATA_DIR}/models/llmlingua` -ba az első híváskor (`modelStore.ts`); a `modelPath` konfiguráció felülírása inkább egy helyi másolatra irányítja (offline / légrés telepítések).

### Opcionális függőségek és igény szerinti telepítés

A kivágható LLMLingua futásidejű peer verem az** választható** . Két csomagot `optionalDependencies` nek nyilvánítanak `package.json` ben, és megőrzik** külső** a termelési build alapján (`scripts/build/prepublish.ts` nem köti össze őket):

| Csomag               | Verzió (pin) | Megjegyzések                                        |
| -------------------- | ------------ | --------------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`      | Belépőcsomag; a többieket egyenrangúnak nyilvánítja |
| `js-tiktoken`        | `^1.0.20`    | Tokenizátor                                         |

`@huggingface/transformers` rögzítve van `^4.2.0` -ben (megosztva a helyi beágyazási útvonallal, és az önálló kötegbe is be van nyomva); `@atjsh/llmlingua-2@2.0.5` `"^3.5.2 || ^4.0.0"`-vel párosul, így Transformers.js v3 és v4 is támogatott. A 2.0.4 óta `@atjsh/llmlingua-2` már nincs szüksége `@tensorflow/tfjs`, ami eltávolította a legnagyobb egyetlen közreműködőt (TensorFlow.js) a SLM veremből. Csak a fenti két csomag metszhető SLM társ. A szabványos `npm install` (dev) automatikusan telepíti az opcionális veremet, hacsak nem hagyja ki az opcionális függőségeket.

**Miért igény szerint:** az npm által kiadott csomag, az önálló csomag és a Docker képszállító** nélkül** ezek a depek, hogy karcsúak maradjanak. Ha nincsenek jelen, a dolgozó függőségi kapuja (a `@atjsh/llmlingua-2` feloldó szonda `worker.ts` ben) meghibásodik, és a motor** hangtalanul megnyílik** — LLMLingua kiválasztása no-op lesz (a szöveg változatlan formában jelenik meg, nincs hibanaplózás). A levágott környezetben történő aktiváláshoz telepítse az opcionális köteget:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

A `@tensorflow/tfjs` eltávolítás (2.0.4 +) kiküszöböli a korábban domináns ~ 800 MB közreműködőt — a fennmaradó lábnyom a transformers.js + onnxruntime-node runtimes, plusz a TinyBERT modell (~ 57 MB) az első használatkor letöltött (nem npm-n keresztül).

Környezetenként:

- **Fejlesztő / `npm install`** — automatikusan települ, hacsak nem teljesítette `--omit=optional` (vagy `--no-optional`). Nincs szükség intézkedésre.
- **Globális npm (`npm i -g omniroute`) / önálló** — futtassa a fenti install parancsot a telepített csomagok könyvtárában, vagy telepítse újra az opcionális deps kihagyása nélkül.
- **Docker** — hozzáadja az install parancsot egy származtatott képréteghez; a közzétett kép kialakítása vékony.
- **VPS (PM2)** — telepítse az alkalmazás `node_modules` fájljába, majd indítsa újra a folyamatot, hogy a dolgozó újra megvizsgálja a kaput.
- **Next.js önálló (`npm run build` → `.build/next/standalone/server.js`)** . A parancs ellenőrzi a natív függőségeket, összeállítja Next.js, majd `scripts/build/colocate-standalone.mjs` futtatja, miután a felépítés sikeres volt. A helymegosztási parancsfájl kötegeli a dolgozót az esbuild-del, és az opcionális függőségeit az önálló fába másolja, mert a Next.js nyomkövetés kihagyja azokat. A helymegosztás idempotens, és a motor meghibásodik, ha a függőségei hiányoznak.

**Ellenőrizze, hogy aktív-e:** LLMLingua kiválasztása esetén a valódi próza valójában összezsugorodik (a motor leállítja a hibanyitást), és az első kérés elindítja a modell letöltését `${DATA_DIR}/models/llmlingua` be. A kapu szándékosan csak `@atjsh/llmlingua-2` — vizsgálja, a többi peer csak ESM-et használ, és `require.resolve` még akkor is dob rájuk, ha — jelen van, így a dolgozó továbbra is megszakad, ha valamelyik társ valóban hiányzik a `import()` időpontban.

## Egymásra épülő feldolgozási láncok

Az egymásra épülő mód sorrendben futtatja a feldolgozási lánc lépéseit. Az alapértelmezett sorrend:

```txt
rtk -> caveman
```

Ezt olyan kódolóügynök-munkamenetekhez használja, amelyekben egy prompt a parancskimenetet emberi vagy asszisztensi prózával kombinálja. Az RTK először csökkenti a zajos eszköznaplók méretét, majd a Caveman tömöríti a fennmaradó természetes nyelvű szöveget.

A feldolgozási lánc lépései a tömörítési beállítások `stackedPipeline` mezőjével vagy tömörítési kombinációkon keresztül konfigurálhatók.

Amikor mindkét motor ugyanazt a megfelelő adattartalmat csökkenti, a megtakarítások összeadódnak:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP akadálymentességi fa szűrője

Az MCP akadálymentességi fájának intelligens szűrője egy végrehajtás utáni tömörítési réteg, amely az MCP **eszközeredményein** fut, nem pedig a promptokon vagy a kontextuson. Az olyan eszközök által visszaadott, részletes akadálymentességifa- és böngészőpillanatkép-adattartalmakat célozza, mint a Playwright, a computer-use és a böngészőautomatizálási MCP-kiszolgálók.

### Mit csinál?

1. **Zaj eltávolítása** — eltávolítja az üres általános/szöveges bejegyzéseket (`- generic:`, `- text: ""`)
2. **Testvérelemek összevonása** — ha ≥ `collapseThreshold` (alapértelmezés szerint 30) egymást követő sor szerkezetileg ismétlődik, összevonja őket az első `collapseKeepHead` (alapértelmezés szerint 10) sorra, egy darabszám-összesítésre és az utolsó `collapseKeepTail` (alapértelmezés szerint 5) sorra
3. **Hivatkozások megőrzése** — a Playwright/computer-use működéséhez szükséges `[ref=eXX]` horgonyokat soha nem módosítja
4. **Kényszerített csonkolás** — ha az összevonás utáni szöveg továbbra is meghaladja a `maxTextChars` értékét (alapértelmezés szerint 50 000), navigációs útmutatással csonkolja, hogy az ügynök folytathassa a munkát

### A motor helye

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← a smartFilterText() belépési pontja
  collapseRepeated.ts ← testvérelemek összevonási algoritmusa
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiguráció

A globális beállítások `compression.mcpAccessibility` mezője vezérli (056-os migráció). Alapértelmezett konfiguráció:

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

A szűrő csak azokra az eszközeredmény-adattartalmakra alkalmazandó, amelyek `type` értéke `"text"`, és amelyek hossza meghaladja a `minLengthToProcess` értékét. Nem érinti a promptok tömörítését vagy a kérések adattartalmait.

### Várható megtakarítás

60–80% a böngészőpillanatkép-eszközeredményeken, az oldal összetettségétől függően. Az összevonási algoritmus komplexitása a sorok számát tekintve O(n), és elhanyagolható késleltetést okoz.

### A szűrő és a fenti tömörítési motorok összehasonlítása

| Szempont              | Caveman / RTK / Stacked   | MCP akadálymentességi szűrő            |
| --------------------- | ------------------------- | -------------------------------------- |
| Cél                   | Kéréspromptok / kontextus | MCP-eszközeredmények                   |
| Aktiválás             | Tömörítési mód beállítása | `compression.mcpAccessibility.enabled` |
| Hatókör               | Minden SSE-üzenet         | Csak eszközeredmények                  |
| Hivatkozási horgonyok | N/A                       | Feltétel nélkül megőrizve              |

---

## Tömörítési kombinációk

A tömörítési kombinációk elnevezett tömörítési profilok, amelyek útválasztási kombinációkhoz rendelhetők:

- `compression_combos`: tárolja a módot, a folyamatot, az RTK-konfigurációt, a nyelvi konfigurációt és az alapértelmezett jelölőt
- `compression_combo_assignments`: egy tömörítési kombinációt rendel hozzá egy útválasztási kombinációhoz
- a futásidejű integráció az általános kombinációs felülbírálások előtt feloldja a hozzárendelt tömörítési kombinációt
- az analitika tartalmazza a `compression_combo_id` és az `engine` mezőket

Irányítópult-felület: `Dashboard -> Context & Cache -> Compression Combos`.

## Előfeltételek / kezelői útmutató (CCR & session-dedup)

CCR (`ccr`) és `session-dedup` lecseréli vagy megszünteti a szöveget, és hagyja a a** jelző** mögött. Ez a szakasz a kezelői referencia a kliens bekötéséhez, a két jelölő leolvasásához és az elidézett tartalom lekéréséhez vagy diagnosztizálásához. Az egyes motorok mechanikáját fentebb tárgyaltuk; ez a "hogyan futtassam" réteg.

### Szállítások és végpontok

A CCR eszközöket megjelenítő MCP szervert háromféleképpen lehet elérni. Az alapértelmezett URL alapérték a `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Szállítás                            | URL / parancs                           | Megjegyzések                                                                                                                                    |
| ------------------------------------ | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Streamálható HTTP (kliens, ajánlott) | `http://localhost:20128/api/mcp/stream` | A végpont, amellyel a jelenlegi MCP ügyfelek beszélnek.                                                                                         |
| Legacy SSE singleton                 | `http://localhost:20128/api/mcp/sse`    | Régebbi egyszemélyes szállítás. Azt** bezár** streamelhető munkamenetek; `streamable-http` klienseket használj `/api/mcp/stream` ellen, ne ezt. |
| stdio                                | `omniroute --mcp`                       | IDE MCP konfigurációhoz, amely elindítja a folyamatot. Nincs `--dev` zászló; A `omniroute --mcp` az stdio belépési pontja.                      |

### Tárolási szintek (ami túléli az újraindítást)

CCR egy** kétszintű** bolt, nem csak a memóriában:

- **Forró memóriaszint** — blokkonkénti sapka 2 MiB, főként 16 MiB, globális 64 MiB. A bejegyzések alapértelmezett értéke 24 órás TTL (maximum 7 nap). A memóriából való teljes MCP lehívás korlátja 256 KiB; minden nagyobb még mindig elérhető a ranged / grep módokon keresztül.
- **Tartós SQLite szint** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, alapértelmezés szerint be van kapcsolva) — támogatja a memórián belüli réteget, így a blokk túléli LRU kilakoltatást, újraindítást vagy egy másik példányon történő visszakeresést. A sor megtartja a blokk TTL, így a TTL előtti blokk mindkét szintről eltűnik.

Három védőburkolat tartja a tartós réteget behatárolva — egy blokk csak a memóriában marad, ha:

1. vége a blokknak** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. a futási környezet felhő futási környezet (nincs helyi lemez);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Tehát az „eltűnt blokk” nem egy általános újraindítási történet: a sub-512 KB blokk egy helyi, nem felhőalapú futási környezetben túléli az újraindítást a tartós rétegen keresztül, amíg TTL ki nem fogy, feltéve, hogy a tartós írása sikerült. Ez az írás a legjobb erőfeszítés, és lefut a kérési útvonalról: eldobják, miközben 1000 tartós írás már függőben van, a SQLite írási hiba naplózásra kerül (`[ccr] durable persist failed`), és nem próbálkozik újra, és a késleltetett írási futás előtti összeomlás is elveszíti azt. Egy ilyen blokk csak memória marad, és újraindítás után eltűnik. Lásd [a környezeti hivatkozást](../reference/ENVIRONMENT.md) a változóhoz.

### A két jelző

| Jelző                                 | Jelentése                                                                                                                                                                | Mit kell tennie a modellnek                                                                                                                                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Egy nagy blokkot tartalom-címzetten tároltak.                                                                                                                            | Hívja `omniroute_ccr_retrieve` a** 24 hexadecimális hash szó szerint másolva** hogy visszakapja az eredeti szöveget.                                                                                          |
| `[dedup:ref sha=…]`                   | `session-dedup` elided szöveg, amelyet már elküldtek ugyanannak a munkamenetnek egy korábbi fordulójában. Ez egy** szándékos visszatekintés** , nem veszteség vagy hiba. | Tedd** nem** hívjon bármilyen eszközt és tegye** nem** próbálja meg "rekonstruálni". A szöveg első előfordulása a kanonikus másolat; az aktuális kört soha nem írják át, hanem egy későbbi körben dedupálják. |

A `[dedup:ref]` visszatekintés egy szándékos protokoll döntés. — nincs küldés előtti rekonstrukció. Kezelje úgy, hogy "ez a szöveg már korábban is megjelent ebben a munkamenetben".

### Ügyfél előfeltételei

- **Kulcs (stdio):** az stdio hívó nem hordoz kérésenkénti identitást, ezért `OMNIROUTE_API_KEY` hitelesít (a MCP szerver `env` van beállítva). Enélkül a hívó névtelen, és az igazgatót igénylő eszközök leromolhatnak.
- **`tools[]` a befecskendezés előfeltétele.** A CCR retrieve-protocol utasítás (#8033) be van fecskendezve** csak** amikor a kérés hirdetett `tools[]` bizonyítja, hogy az ügyfél valóban elérheti `omniroute_ccr_retrieve`. Az egyezés egy zárószegmenses egyezés, amelyet elválasztó (`__`, `.`, `/`, `:`) határol. — soha nem csupasz — részkarakterlánc, így a névteres név, például `mcp__gateway__omniroute_ccr_retrieve` továbbra is számít. A hiányzó vagy nem egyező `tools[]` azt jelenti, hogy az utasítás _nincs_ befecskendezve.
- **`codemode:false` (OpenCode ügyfelek).** OpenCode alapértelmezett kódmódja, amely csak a natív eszközeit hirdeti a modellnek és** nem** tegye MCP eszközöket a natív `tools[]` listára. Állítsa be `codemode: false` a MCP szerverbejegyzésben, hogy a `omniroute_ccr_*` eszközök megjelenjenek. Ez a** ügyfél** beállítás, nem egy OmniRoute. OpenCode elnevez egy eszközt `<server>_<tool>`, így a `omniroute` nevű szerver felfedi `omniroute_omniroute_ccr_retrieve`; `_` az illesztett elválasztók egyike, így a CCR utasítás ezen a néven kerül beinjektálásra, ha egy kérés CCR jelölőt tartalmaz.
- **igazgatók.** A tárolás és a visszakeresés hitelesített főként ( API kulcsonként) elkülönítve történik. Egy kulcs csak a saját blokkjait látja.

### Hatókör szerszámonként

A hatókör érvényesítése mindig be van kapcsolva a szűk hatókörű HTTP/SSE hívóknál. A `omniroute_` CCR eszközök a következőket igénylik:

| Eszköz                   | Hatály              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

A hiányzó hatókör egy**MCP szerszámhiba eredménye** (`isError: true`, nem egy HTTP 403 — a `403 LOCAL_ONLY` a külön visszacsatolásos útvonalőrző hitelesítés): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Egy minimális távoli kulcsban tárolható `mcp:connect` (engedélyezi a `/api/mcp/` csak helyi kivágást), valamint a szükséges read/write hatókör.

### Kliens mátrix

| Ügyfél              | Szállítás                                      | Konfig a használathoz                                                                                                                                                                                                                                     | `tools[]` hirdetett? (→ CCR utasítás beadva)                                                                                                            |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude kód          | streamelhető-http                              | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                         | Igen — MCP-képes; befecskendezve.                                                                                                                       |
| Cursor / Cline      | `stdio`** vagy** `streamable-http`             | stdio: `omniroute --mcp` `OMNIROUTE_API_KEY` a `env`; vagy egy távoli MCP -bejegyzés, amely `http://localhost:20128/api/mcp/stream` re mutat (lásd: [Telepítési útmutató → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Igen — reklámozza a `omniroute_ccr_*` eszközöket.                                                                                                       |
| OpenCode            | streamelhető-http                              | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plusz `codemode: false`                                                                                                                                                         | Csak `codemode: false` hirdetett eszközök; majd beadja `omniroute_omniroute_ccr_retrieve` nevet (lásd: [Ügyfél előfeltételei](#client-prerequisites) ). |
| OpenAI kompatibilis | OpenAI-kompatibilis HTTP (csevegés befejezése) | szabványos csevegés-kiegészítő kliens az OpenAI-kompatibilis végponttal szemben                                                                                                                                                                           | **Soha** — egy sima OpenAI-kompatibilis hívónak soha nem mondják, hogy hívja az eszközt, és az utasítást sem adják be.                                  |

### Visszakeresési korlátok és oldalszámozás

MCP eszköz szöveges eredményei `mcpAccessibility.maxTextChars` körül vannak vágva (alapértelmezett `50000`). Egy blokk `full` lekérésének felső határa 256 KiB —** nincs korlátlan teljes visszakeresés** . Ha egy blokk `chars=N` nagy, lapozd át ahelyett, hogy az egészet kihúznád:

- Ökölszabály:**`chars > 40000` → használj `mode`** , soha egy csupasz tele.
- `mode:"grep"` — regex `pattern` soronként egyeztetve, legfeljebb 1000 egyező sor (`unique: true` drops ismétlődik), a legolcsóbb a "találja meg azt a sort, amelyre szükségem van".
- `mode:"lines"` — egy 1 indexű vonaltartomány; `start` és `end` is kell.
- `mode:"head"` / `mode:"tail"` — first/last `n` sorok.
- `mode:"stats"` — sorok, karakterek és bájtok a törzs nélkül számítanak.

Használja `mode:"lines"` `start`/`end` -vel, hogy hosszú blokkot haladjon végig az oldalakon, ahelyett, hogy egyszerre kérné le az egészet.

### Eszköz elnevezés

A visszakereső eszköz neve jelenleg `omniroute_ccr_retrieve` (a `omniroute_` előtag a kiszolgálók közötti névütközések dátumozott megoldása). Egy tisztább korlátos utótagú eszköznév és egy javítás MCP JSON eredmények csonkolt középső karakterláncához a rendszer felfelé irányuló követésként követi nyomon; ez az oldal csak az aktuális, szállított viselkedést dokumentálja.

### A munkamenet életciklusa

A streamelhető HTTP-munkamenetek tétlenül működnek, és a szerver lekéri őket; az üresjárati ablakot `OMNIROUTE_MCP_SESSION_IDLE_MS` állítja be (alapértelmezett 5 perc; névre hivatkozva, nem kódolt érték, így ez az oldal nem sodródik, ha változik). A tétlenül learatott munkamenet tünete egy HTTP 404 `Unknown Mcp-Session-Id` — -vel, a megoldás a munkamenet újracsatlakozása vagy újraindítása,** nem** kulcs forgatásához, hatókör módosításához vagy eszköz átnevezéséhez.

## API-felület

| Útvonal                                | Cél                                                                               |
| -------------------------------------- | --------------------------------------------------------------------------------- |
| `/api/settings/compression`            | Globális tömörítési beállítások (a `mcpAccessibility` konfigurációt is beleértve) |
| `/api/compression/preview`             | Bármely tömörítési mód előnézete                                                  |
| `/api/compression/language-packs`      | Az elérhető Caveman nyelvi csomagok listázása                                     |
| `/api/context/caveman/config`          | A Caveman-beállítások álneve                                                      |
| `/api/context/rtk/config`              | RTK-alapértékek és -beállítások                                                   |
| `/api/context/rtk/filters`             | RTK-szűrőkatalógus                                                                |
| `/api/context/rtk/test`                | RTK-előnézeti/tesztelési végpont                                                  |
| `/api/context/rtk/raw-output/[id]`     | Hitelesített, kitakart nyers kimenet helyreállítása                               |
| `/api/context/combos`                  | Tömörítési kombinációk CRUD-műveletei                                             |
| `/api/context/combos/[id]/assignments` | Útválasztásikombináció-hozzárendelések CRUD-műveletei                             |
| `/api/context/analytics`               | A tömörítési analitika álneve                                                     |

A kezelési útvonalak kezelői hitelesítést vagy API-kulcsra vonatkozó házirend-ellenőrzéseket igényelnek.

## MCP-eszközök

A tömörítés öt MCP-eszközt tesz elérhetővé:

| Eszköz                              | Hatókör             | Cél                                              |
| ----------------------------------- | ------------------- | ------------------------------------------------ |
| `omniroute_compression_status`      | `read:compression`  | Beállítások, analitika, gyorsítótár-statisztikák |
| `omniroute_compression_configure`   | `write:compression` | Globális beállítások frissítése                  |
| `omniroute_set_compression_engine`  | `write:compression` | Mód és opcionális folyamat beállítása            |
| `omniroute_list_compression_combos` | `read:compression`  | Tömörítési kombinációk listázása                 |
| `omniroute_compression_combo_stats` | `read:compression`  | Kombináció- és motoranalitika lekérése           |

## Hatókör és kizárások

**A beágyazások soha nincsenek tömörítve.** Az `open-sse/handlers/embeddings.ts` soha nem hív meg
tömörítési motort — a kérés és a válasz törzse módosítás nélkül, közvetlenül a végrehajtóhoz kerül.
Ez jelenleg strukturális sajátosság (a beágyazások és a csevegési kiegészítések különálló kezelőket használnak), nem pedig
futásidejű ellenőrzés, de ez azt jelenti, hogy a #8034-ben felvetett vektortorzítási aggály számára nincs kitettségi felület
a beágyazási útvonalon.

**Modellenkénti/végpontonkénti kizárási szűrő (#8034).** Csevegési kiegészítések esetén az operátor megadhat
olyan modellazonosítókat / `provider/model` célokat, amelyeket soha nem szabad tömöríteni — ez egy hasznos védőkorlát arra az esetre,
ha a tömörítés később egy beágyazásokhoz közelebbi útvonalba lenne bekötve, és általánosságban is hasznos
minden olyan modellnél, amelynél fontos a prompt bájtról bájtra pontos egyezése (determinisztikus kiértékelések, gyorsítótár-érzékeny
előtagok stb.).

- Beállítási mező: `exclusions?: string[]` a globális tömörítési konfigurációban
  (`GET`/`PUT /api/settings/compression`), amely a meglévő `key_value` tömörítési
  névtéren (`src/lib/db/compression.ts`) keresztül maradandóan tárolódik — nincs új tábla.
- Irányítópultlap: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Mintaszintaxis: a `*` az egyetlen helyettesítő karakter. A mintában szereplő összes többi reguláriskifejezés-meta-karakter
  illesztés előtt escape-elésre kerül, így a `gpt-5.6` csak a literális karakterláncra illeszkedik, a `gpt-5x6` karakterláncra
  soha (ReDoS-biztos, korlátozott, beágyazott kvantorok nélkül). A minták kis- és nagybetűktől függetlenül illeszkednek
  mind a puszta modellazonosítóra, mind a `provider/model` összetett értékre — a `gpt-5-6`, az `openai/gpt-5-6`
  és az `openai/*` egyaránt működik, a `*` önmagában pedig minden modellt kizár.
- Illesztés: `isCompressionExcluded()` / `normalizeCompressionExclusions()` az
  `open-sse/services/compression/exclusions.ts` fájlban. A `chatCore.ts` közvetlenül
  a tömörítési beállítások feloldása után, **bármely motor futása előtt** ellenőrzi a kizárt célt, és az egyezést
  pontosan úgy kezeli, mintha a tömörítés globálisan le lenne tiltva — a kérés törzse bizonyíthatóan
  bájtról bájtra azonos marad. A kihagyást a `writeCompressionSkip(..., "excluded")` rögzíti,
  hogy látható legyen az analitikában.
- Alapértelmezés (üres/hiányzó lista): megegyezik a #8034 előtti viselkedéssel — semmi sincs kizárva.

## Ismert korlátozások

- **Az LLMLingua-2 (SLM) egy helyre telepített opcionális függőségeket igényel.** A worker éles buildben csak akkor fut, ha az `@atjsh/llmlingua-2` és társfüggőségei egy helyre kerülnek a `dist/node_modules` könyvtárban (lásd: `scripts/build/colocateOptionals.mjs`, #4286). Ezek nélkül a motor nyitott hibakezelést alkalmaz (az eredeti szöveget adja vissza). A worker feloldása már nem függ az `import.meta.url` értékétől (ez az önálló bundle-ben leáll) — helyette a futásidejű cwd / `argv[1]` szolgál kiindulási pontként.
- **A Caveman `de` / `fr` / `ja` nyelvi csomagjai részlegesek.** Tartalmaznak `context` + `filler` + `structural` szabályokat, de `dedup` / `ultra` csomagokat nem, ezért ezeknél a nyelveknél az `ultra` intenzitás nem erősebb a `full` intenzitásnál (kizárólag a saját szabályaikat használják — nincs észrevétlen visszaállás az angol `dedup`/`ultra` szabályokra, amelyek tönkretennék az idegen nyelvű szöveget). Az `en` / `es` / `id` / `pt-BR` csomagok teljesek. A részleges csomagokhoz szívesen fogadunk `dedup.json` + `ultra.json` hozzájárulásokat.
- **A többlépcsős telemetria csak a tömörítést végző motorokat sorolja fel.** Ha egy többlépcsős feldolgozási folyamat egyik lépésében a motor lefutott, de 0 %-os megtakarítást ért el, akkor `stats:null` értéket ad vissza, így nem jelenik meg az `engineBreakdown` listában — ezért nem különböztethető meg egy kihagyott lépéstől. A „lefutott, 0 %” és a „kihagyva” esetek megkülönböztetése az összesítési modell módosítását igényelné, ezért ezt későbbre halasztottuk.

## Érvényesítés

Ennek a területnek a fókuszált kapui a következők:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
