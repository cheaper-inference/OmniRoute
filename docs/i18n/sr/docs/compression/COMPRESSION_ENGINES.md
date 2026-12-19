# Compression Engines (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute компресија је изграђена око уговора механизама. Режим може директно да покрене један механизам
(`caveman` или `rtk`) или детерминистички сложени ток који редом извршава више механизама.

## Režimi

| Režim        | Putanja do mehanizma                                                                              | Predviđeni ulaz                                   |
| ------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `off`        | none                                                                                              | Tačno očuvanje upita                              |
| `lite`       | Caveman lite helpers                                                                              | Niskorizično uvek-uključeno čišćenje              |
| `standard`   | Caveman                                                                                           | Kondenzacija upita prirodnog jezika               |
| `aggressive` | Caveman + history/tool summarizers                                                                | Duge sesije ćaskanja                              |
| `ultra`      | Caveman + pruning helpers                                                                         | Oporavak od ograničenja konteksta                 |
| `rtk`        | RTK                                                                                               | Izlaz terminala, shell-a, build-a, test-a i git-a |
| `omniglyph`  | OmniGlyph                                                                                         | Kontekst kao slika na izvornoj provajderskoj žici |
| `stacked`    | Pipeline. Podrazumevana vrednost zahteva je `session-dedup -> lite`. `rtk -> caveman` je opcioni. | Mešani logovi alata i proza, maksimalna ušteda    |

### OmniGlyph profili kompresije

Mehanizam `omniglyph` (paket `omniglyph`, 1.4.0+) prihvata imenovani semantički profil, postavljen globalno putem `omniglyph.profile` u podešavanjima kompresije ili po koraku kroz konfiguraciju koraka složenog pipeline-a:

| Profil        | Granica                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Podrazumevano. Politika koju su merili objavljeni računi — sistem slika, dokumentacija alata i gusta istorija |
| `balanced`    | Čuva živo stanje nativnim, štiti poslednjih 8 okretaja, sažima stariju zatvorenu istoriju                     |
| `coding-safe` | Čuva autoritet, šeme alata i izlaz alata uživo nativnim, štiti poslednjih 12 okretaja                         |
| `passthrough` | Ruta bez transformacije; mehanizam se preskače                                                                |

Profil je **plafon, a ne pod**: `mergeCompressionProfileOptions` u paketu odbija da dozvoli pozivaocu da premosti ponovno otvaranje gubljenja podataka koje je profil zatvorio, tako da `preserveSystemPrompt: false` po koraku ne može ponovo omogućiti kompresiju sistema pod `coding-safe`.

Mereno na ovoj bazi koda: `coding-safe` i `balanced` podižu `minCompressChars` na svoj maksimum i čuvaju sistem, šeme alata i rezultate alata nativnim, tako da sesija koja još nije akumulirala istoriju staje na `below_min_chars` i mehanizam ne transformiše ništa. Zato je podrazumevani profil `aggressive`, a ne najsigurniji.

Paket rešava sopstveni opseg modela i profil iz svoje konfiguracije okruženja. OmniRoute nikada ne delegira odluku: adapter fiksira model gate na najrestriktivniji opseg paketa, tako da podešavanja host okruženja mogu samo suziti listu dozvoljenih, nikada je ne proširiti izvan OmniRoute-ovih izmerenih računa.

## Енгине Регистри

Регистар живи у `open-sse/services/compression/engines/registry.ts`. Мотори откривају заједнички уговор:

- `id`: стабилан ИД мотора као што су `caveman` или `rtk`
- `apply(text, config)`: застарела путања извршења коју користе наслагани цевоводи
- `compress(input, config)`: примарна путања извршавања која враћа текст + статистике
- `getConfigSchema()`: враћа облик важеће конфигурације сличан ЈСОН шеми
- `validateConfig(config)`: враћа `{ valid, errors[] }`

Регистрација користи `registerCompressionEngine(engine)` (или `registerEngine` за напредне случајеве), који позива `assertValidEngine()` и `validateConfig(defaultConfig)` пре прихватања. Користите `unregisterCompressionEngine(id)` да уклоните мотор током рада.

`strategySelector.ts` региструје уграђене моторе пре покретања компресије. Ово омогућава преглед, компресију времена извођења, сложени режим, тестове и будуће машине да користе исту путању извршења.

### MCP компресија описа (повезано)

Засебан регистар компримује метаподатке описа MCP алата на нивоу регистра — погледајте `open-sse/mcp-server/descriptionCompressor.ts` и [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Поново користи правила Цавемана, али ради на метаподацима алата, а не захтева корисним оптерећењем.

### Додатни уграђени мотори

Поред Цавемана, RTK и LLMLingua-2, регистар испоручује неколико специјализованих механизама без губитака/структурних мотора (који се користе за наслагане цевоводе, игралиште и тестове):

| Мотор                 | Ид               | Шта ради                                                                                                                                                                                                 |
| --------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR                   | `ccr`            | Цонтент-Цомпресс-Ретриеве (Х4): замењује велике узастопне блокове текста са референцама адресираним на садржај, тако да repeated/large блокови шаљу једном и након тога се референцирају.                |
| простор за главу      | `headroom`       | SmartCrusher (Х3 + Н5): табеларно сажимање хомогеног ЈСОН низа корисних оптерећења без губитака у колонаран `[N rows]` облик.                                                                            |
| јонизатор             | `ionizer`        | Узорковање Head/middle/tail реда за веома велике хомогене блокове, чувајући елидирану средину као CCR референцу адресирану на садржај.                                                                   |
| сессион-дедуп         | `session-dedup`  | Унакрсна дедупликација усмерена на садржај (инспирисана ТокенМизером): избацује текст који је већ виђен у ранијим редовима исте сесије.                                                                  |
| животни циклус читања | `read-lifecycle` | Омогући, подразумевано искључено. Сажима резултат алата за читање у кратку заглавље када стриктно каснији Read/Write додирне исту путању. Губитак и семантички: преписује поруку која је раније послата. |

**CCR инструкција протокола за преузимање (#8033):** први пут када CCR замени ≥ 1 блок у захтеву, машина додаје једну, идемпотентну `system` поруку (која води са `[CCR protocol]` сентинелом) подучавајући позиваоца уговору → алата за маркер: шта значи `[CCR retrieve hash=<24hex> chars=N]` маркер, да се хеш мора дословно копирати (сва 24 хексадецимална знака који су — погрешно пронађени) и вероватно није пронађено "зки погрешно" `[dedup:ref sha=...]` маркер значи „погледати уназад у историју“, а не „позвати алатку“. Напомена је убризгана** само када оглашени `tools[]` позиваоца докаже да заиста може доћи до `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` у `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — обичан ОпенАИ компатибилан позивалац без тог алата никада не добија инструкцију да позове нешто што не може да досегне. Идемпотенција се спроводи скенирањем историје порука за стражара пре убризгавања, тако да захтеви за више окрета (који понављају претходне поруке) не слажу белешку једном по потезу.

### Релевантност

Поставка корака `compressToolResults` је подразумевано искључена. Ово прихватање са губитком даје резултате OpenAI цхат-а и Anthropic алата само за текстуалне резултате од најмање 1000 знакова у односу на најновије корисничко обраћање са текстом. Одржава резултате означене као грешке и излаз који изгледа као изворни код нетакнут. Празни редови, Маркдовн наслови, инлине код, ограђени блокови кода и линије са бројевима, путањама, URLs, префиксима грешака, оквирима стека или `key=value` паровима задржавају се изван буџета карактера.

## Цавеман

Режим Цавеман се фокусира на семантичку кондензацију нормалне прозе:

- чува ограђене блокове кода, URLs, JSON, путање и структуриране податке; неограђени вишелинијски код је заштићен само када велика већина његових редова изгледа као код (`caveman.ts:241`)
- уклања допуну, хеџинг, поновљени контекст и опширно везивно фразирање
- подржава пакете правила датотека који су свесни језика у `open-sse/services/compression/rules/`
- остаје доступан кроз старе `standard`, `aggressive` и `ultra` режиме

Површина инструмент табле је `Dashboard -> Context & Cache -> Caveman`.

Цавеман упстреам пријављује `~75%` мање излазних токена, `65%` просечне уштеде излаза у мерилима са `22-87%` опсегом и `~46%` алат за компресију улаза. OmniRoute користи број на улазној страни Цавемана када документује наслагане prompt/context уштеде; Режим излаза Цавеман остаје засебна карактеристика понашања одговора.

## RTK

RTK режим се фокусира на излаз команди и алата:

- детектује излазне класе као што су `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go тестови, TypeScript/Vite/Webpack буилдс, ESLint, нпм audit/installs, Docker евиденције, схелл `find`/`grep`, трагови стека и генерички дневники
- примењује уграђене JSON филтере из `open-sse/services/compression/engines/rtk/filters/` -а (покрените `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` за бројање)
- подржава декларативни цевовод у РТК стилу: ANSI одстрањивање, замена, кратки спој у складу са излазом, strip/keep линије, скраћивање по реду, head/tail/max-line скраћивање и резервни режим на празно
- подржава филтере пројеката са ограниченим поверењем у `.rtk/filters.json` и глобалне филтере у `DATA_DIR/rtk/filters.json`
- уклања ANSI секвенце, шум напретка, понављане линије и бескорисни шаблон
- чува грешке које се могу предузети, упозорења, резимее, промењене датотеке и контекст репа
- чува линије исхода покретања (`VET_OK`, `exit code 0`, `SUCCESS`, сопствене `[rtk:...]` маркере) кроз фазе линија: раније је била заштићена само дијагностика стила `error`/`fail`, тако да је листа укључивања која се подудара са једном `warning:` линијом избрисала једини доказ да је трчање прошло
- покреће фазе брисања редова филтера (`includePatterns` / `dropPatterns` / `collapsePatterns`) само када је команда потврђена (поузданост детектора `>= 0.5`, или одговарајући образац команде филтера), јер се избор филтера такође враћа на редовне изразе садржаја и један погодак садржаја је поверење `0.25`: `cat README.md` се враћа јер се два `* bullet` филтера поклапају са `git-branch` линијом
- избацује резултат алата који спаја неколико датотека по датотеци (`--- path ---`, `=== path ===`, `<file path=...>`), тако да датотеке у средини задржавају своје заглавље и садржај уместо да нестају иза једног head/tail пресека целог блоб-а
- може опционо задржати редиговани необрађени излаз за recovery/debugging кроз аутентификоване руте управљања

Површина инструмент табле је `Dashboard -> Context & Cache -> RTK`.

Оперативни детаљи за прилагођене филтере, поверење, верификацију и опоравак сировог излаза живе у [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK упстреам извештава `60-90%` уштеди за компресију командног излаза. Његов README пример показује 30-минутну сесију Claude кода која иде од `~118,000` токена до `~23,900`, или `79.7%` сачуваног.

## LLMLingua-2 (семантичко орезивање)

LLMLingua-2 режим обавља** семантичко орезивање лексема** о прози користећи мали класификатор ONNX токена, који допуњује Цавеман и RTK моторе засноване на правилима:

- компримује прозу само у несистемске поруке; ограђени блокови кода и други сачувани конструкти се никада не мењају
- покреће `@atjsh/llmlingua-2` позадину (ONNX преко `@huggingface/transformers`) у радничкој нити, тако да закључивање модела никада не блокира петљу догађаја захтева
- је** стацкабле** (`stackPriority` 35): у наслаганом цевоводу ради после структурних машина (CCR, сессион-дедуп, хеадроом, Цавеман ) али пре `ultra`, пошто је семантичко одсецање најефикасније на већ структурно компримованом тексту — нпр. `rtk -> caveman -> llmlingua`
- **неуспешно отварање на било којој грешци** (недостају опциони деп-и, раднички мријет, оптерећење модела, закључак или временско ограничење) → оригинални текст се враћа непромијењен, никада грешка

Локација мотора: `open-sse/services/compression/engines/llmlingua/`. Површина инструмент табле је `Dashboard -> Context & Cache -> LLMLingua`.

### Модели

Подразумевани модел је**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, брзо). Већа тачност** БЕРТ-база** модел (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) је доступан преко поља за конфигурацију мотора `model`. `@huggingface/transformers` преузима изабрани модел из HuggingFace Хуб-а у `${DATA_DIR}/models/llmlingua` при првом позиву (`modelStore.ts`); `modelPath` конфигурација је уместо тога усмерена на локалну копију (инсталације ван мреже / са ваздушним размаком).

### Опционе зависности и инсталација на захтев

LLMLingua рунтиме равноправни стек који се може смањити је** опционо** . Два пакета се декларишу као `optionalDependencies` у `package.json` и чувају** спољашњи** према производној верзији (`scripts/build/prepublish.ts` их не повезује):

| Пакет                | Верзија (пин) | Напомене                                    |
| -------------------- | ------------- | ------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`       | Ентри пацкаге; остале проглашава за вршњаке |
| `js-tiktoken`        | `^1.0.20`     | Токенизер                                   |

`@huggingface/transformers` је закачен на `^4.2.0` (дели се са локалном путањом за уграђивање и такође се прати у самостални пакет); `@atjsh/llmlingua-2@2.0.5` пеер на њему помоћу `"^3.5.2 || ^4.0.0"`, тако да су подржани и Transformers.js в3 и в4. Од 2.0.4, `@atjsh/llmlingua-2` више не захтева `@tensorflow/tfjs`, чиме је уклоњен највећи појединачни допринос (TensorFlow.js) из SLM стека. Само два горња пакета су SLM пеер који се може орезати. Стандардни `npm install` (дев) аутоматски инсталира опциони стек осим ако су опционе зависности изостављене.

**Зашто на захтев:** пакет који је објавио нпм, самостални пакет и зка имаге Docker** без** ове депс да остану витки. Када су одсутни, радничка капија зависности ( `@atjsh/llmlingua-2` сонда за решавање у `worker.ts`) отказује и мотор** неуспех отвара тихо** — одабиром LLMLingua постаје не-оп (текст се враћа непромењен, грешка се не бележи). Да бисте га активирали у ограниченом окружењу, инсталирајте опциони стек:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

Уклањање `@tensorflow/tfjs` (2.0.4 +) елиминише претходно доминантног ~ 800 MB сарадника — преостали отисак је transformers.js + оннкрунтиме-ноде рунтимес, плус TinyBERT модел (~ 57 MB) преузет при првој употреби (не преко нпм).

По окружењу:

- **Дев / `npm install`** — се инсталира аутоматски осим ако нисте положили `--omit=optional` (или `--no-optional`). Није потребна акција.
- **Глобални нпм (`npm i -g omniroute`) / самосталан** — покрените горњу наредбу за инсталацију унутар инсталираног директорија пакета или поново инсталирајте без изостављања опционих депс-ова.
- **Docker** — додајте команду за инсталацију у слој изведене слике; објављена слика је танка по дизајну.
- **VPS (PM2)** — инсталирајте у `node_modules` апликације, а затим поново покрените процес како би радник поново испитао капију.
- **Next.js самостална (`npm run build` → `.build/next/standalone/server.js`)** . Команда проверава изворне зависности, гради Next.js, а затим покреће `scripts/build/colocate-standalone.mjs` након што градња успе. Скрипта за колокацију повезује радника са есбуилд-ом и копира његове опционе зависности у самостално стабло јер их Next.js праћење изоставља. Колокација је идемпотентна, а мотор се не отвара када су његове зависности одсутне.

**Проверите да ли је активан:** са одабраним LLMLingua, права проза се заправо смањује (мотор престаје да се отвара при квару), а први захтев покреће преузимање модела у `${DATA_DIR}/models/llmlingua`. Гејт намерно испитује само `@atjsh/llmlingua-2` — остали равноправни вршњаци су само за ЕСМ и `require.resolve` их баца чак и када је присутан —, тако да се радник и даље не отвара ако било који пеер стварно недостаје у `import()` време.

## Наслагани цевоводи

Наслагани режим извршава кораке цевовода редом. Подразумевани редослед је:

```txt
rtk -> caveman
```

Користите ово за сесије агента за кодирање у којима упит комбинује излаз команде са текстом који је написао човек или асистент. RTK прво смањује опширне евиденције алата, а затим Caveman компресује преостали природни језик.

Кораци цевовода конфигуришу се помоћу `stackedPipeline` у подешавањима компресије или путем комбинација компресије.

Када оба механизма смањују исти одговарајући садржај, уштеде се комбинују:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP филтер стабла приступачности

MCP паметни филтер стабла приступачности представља слој компресије након извршавања који се примењује на MCP **резултате алата**, а не на упите или контекст. Намењен је опширним садржајима стабла приступачности и снимцима прегледача које враћају алати као што су Playwright, computer-use и MCP сервери за аутоматизацију прегледача.

### Шта ради

1. **Уклањање шума** — уклања празне опште/текстуалне ставке (`- generic:`, `- text: ""`)
2. **Сажимање суседних ставки** — када постоји ≥ `collapseThreshold` (подразумевано 30) узастопних редова са структурним понављањима, сажима их на првих `collapseKeepHead` (подразумевано 10) редова + сажетак броја + последњих `collapseKeepTail` (подразумевано 5) редова
3. **Очување референци** — `[ref=eXX]` сидра која захтевају Playwright/computer-use никада се не мењају
4. **Принудно скраћивање** — ако текст након сажимања и даље премашује `maxTextChars` (подразумевано 50.000), скраћује га уз навигациони савет како би агент могао да настави са радом

### Локација механизма

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← улазна тачка smartFilterText()
  collapseRepeated.ts ← алгоритам сажимања суседних ставки
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Конфигурација

Контролише се помоћу `compression.mcpAccessibility` у глобалним подешавањима (миграција 056). Подразумевана конфигурација:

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

Филтер се примењује само на садржаје резултата алата чији је `type` једнак `"text"` и чија дужина премашује `minLengthToProcess`. Не утиче на компресију упита нити на садржаје захтева.

### Очекиване уштеде

60–80% за резултате алата који садрже снимке прегледача, у зависности од сложености странице. Алгоритам сажимања има сложеност O(n) у односу на број редова и додаје занемарљиво кашњење.

### Овај филтер у односу на горенаведене механизме компресије

| Аспект           | Caveman / RTK / наслагани режим | MCP филтер приступачности              |
| ---------------- | ------------------------------- | -------------------------------------- |
| Циљ              | Упити захтева / контекст        | MCP резултати алата                    |
| Окидач           | Подешавање режима компресије    | `compression.mcpAccessibility.enabled` |
| Опсег            | Све SSE поруке                  | Само резултати алата                   |
| Референтна сидра | Није применљиво                 | Безусловно се чувају                   |

---

## Комбинације компресије

Комбинације компресије су именовани профили компресије који се могу доделити комбинацијама рутирања:

- `compression_combos`: чува режим, цевовод, RTK конфигурацију, језичку конфигурацију и ознаку подразумеване вредности
- `compression_combo_assignments`: мапира комбинацију компресије на комбинацију рутирања
- интеграција током извршавања разрешава додељену комбинацију компресије пре генеричких замена за комбинације
- аналитика укључује `compression_combo_id` и `engine`

Локација на контролној табли: `Dashboard -> Context & Cache -> Compression Combos`.

## Предуслови / водич за оператера (CCR & сессион-дедуп)

CCR (`ccr`) и `session-dedup` замењују или бришу текст и остављају а** маркер** иза. Овај одељак је референца за оператера за повезивање клијента, читање два маркера и преузимање или дијагностиковање садржаја који је избрисан. Механика сваког мотора је покривена горе; ово је слој "како да га покренем".

### Транспорт и крајње тачке

MCP сервера који излаже CCR алате може се доћи на три начина. Подразумевана база URL је `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Транспорт                                 | URL / команда                           | Напомене                                                                                                                                   |
| ----------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Стреамабле HTTP (клијент, препоручује се) | `http://localhost:20128/api/mcp/stream` | Крајња тачка са којом тренутно разговарају MCP клијенти.                                                                                   |
| Легаци SSE синглетон                      | `http://localhost:20128/api/mcp/sse`    | Старији синглетон транспорт. То** затвара** стреамабле сессионс; користите `streamable-http` клијенте против `/api/mcp/stream`, а не овог. |
| стдио                                     | `omniroute --mcp`                       | За конфигурацију IDE MCP која покреће процес. Не постоји `--dev` застава; `omniroute --mcp` је стдио улазна тачка.                         |

### Нивои складиштења (оно што преживи након поновног покретања)

CCR је а** двостепени** продавница, не само у меморији:

- **Врући ниво у меморији** — по блоку цап 2 MiB, по принципалу 16 MiB, глобално 64 MiB. Уноси су подразумевани на 24 х TTL (максимално 7 дана). Потпуно MCP преузимање из меморије ограничено је на 256 KiB; све веће је и даље доступно преко рангираних / греп режима.
- **Издржљив SQLite ниво** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, подразумевано укључено) — подржава ниво у меморији тако да блок преживи LRU избацивање, поновно покретање или преузимање на другој инстанци. Ред задржава TTL блока, тако да блок иза његовог TTL нестаје са оба нивоа.

Три штитника држе издржљиви ниво ограниченим — блок остаје само у меморији када:

1. блок је завршен** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. време извођења је време рада у облаку (без локалног диска);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Дакле, „блок је нестао“ није потпуна прича о поновном покретању: sub-512 KB блок на локалном, не-цлоуд времену извођења преживљава поновно покретање преко трајног нивоа све док његов TTL не понестане, под условом да је његово трајно уписивање успело. То уписивање је најбољи напор и побегне од путање захтева: одбацује се док је 1.000 трајних уписа већ на чекању, грешка писања SQLite се евидентира (`[ccr] durable persist failed`) и не покушава се поново, а пад пре него што се одложено уписивање покрене такође губи. Такав блок остаје само у меморији и нестаје након поновног покретања. Погледајте [Референца за окружење](../reference/ENVIRONMENT.md) за променљиву.

### Два маркера

| Маркер                                | Значење                                                                                                                                          | Шта модел треба да уради                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Велики блок је ускладиштен са адресом садржаја.                                                                                                  | Позови `omniroute_ccr_retrieve` са** 24-хексадецимални хеш копиран дословно** да добијете оригинални текст назад.                                                                                             |
| `[dedup:ref sha=…]`                   | `session-dedup` је уклоњен текст који је већ послат у ранијем делу исте сесије. Ово је ан** намерно освртање уназад** , а не губитак или грешка. | Уради** не** позовите било који алат и урадите** не** покушајте да га „реконструишете”. Прво појављивање текста је канонска копија; тренутни ред се никада не преписује, већ се дедупира у каснијем скретању. |

`[dedup:ref]` лоок-бацк је намерна одлука протокола — нема реконструкције пре слања. Третирајте то као да је „овај тачан текст већ био на жици раније у овој сесији“.

### Предуслови за клијенте

- **Кључ (стдио):** стдио позивалац не носи идентитет по захтеву, тако да се аутентификује помоћу `OMNIROUTE_API_KEY` (подешеног у `env` серверу MCP ). Без тога позивалац је анониман и алати који захтевају принципал могу да деградирају.
- **`tools[]` је предуслов за ињекцију.** Убризгава се CCR инструкција протокола преузимања (#8033).** само** када оглашени `tools[]` захтева докаже да клијент заиста може да дође до `omniroute_ccr_retrieve`. Подударање је подударање задњег сегмента ограничено сепаратором (`__`, `.`, `/`, `:`) — никада није голи подниз — тако да име у простору између имена као што је `mcp__gateway__omniroute_ccr_retrieve` и даље рачуна. Одсутан или неподударан `tools[]` значи да инструкција _није_ убризгана, по дизајну.
- **`codemode:false` (OpenCode клијенти).** OpenCode подразумевано користи Цоде Моде, који моделу и рекламира само своје изворне алате** не** ставите MCP алате на изворну `tools[]` листу. Поставите `codemode: false` на унос MCP сервера тако да се `omniroute_ccr_*` алати оглашавају. Ово је а** клијент** подешавање, а не OmniRoute. OpenCode именује алатку `<server>_<tool>`, тако да сервер назван `omniroute` излаже `omniroute_omniroute_ccr_retrieve`; `_` је један од подударних сепаратора, тако да се CCR инструкција убацује под тим именом када захтев носи CCR маркер.
- **Директори.** Складиштење и преузимање су изоловани према ауторизованом принципалу (по API кључу). Кључ види само своје блокове.

### Опсег по алату

Спровођење опсега је увек укључено за HTTP/SSE позиваоце уског опсега. `omniroute_` CCR алати захтевају:

| Алат                     | Обим                |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Опсег који недостаје враћа ан** резултат грешке алата MCP** (`isError: true`, није HTTP 403 — `403 LOCAL_ONLY` је одвојена петља за заштиту руте аутх): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Минимални даљински кључ може да држи `mcp:connect` (овлашћује `/api/mcp/` локално издвајање) плус специфичан read/write опсег који му је потребан.

### Матрица клијента

| Клијент             | Транспорт                                       | Конфигурација за коришћење                                                                                                                                                                                                                               | `tools[]` се рекламирао? (→ CCR инструкција убризгана)                                                                                                                           |
| ------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Цоде         | стреамабле-хттп                                 | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                        | Да — МЦП-способан; убризган.                                                                                                                                                     |
| Cursor / Cline      | `stdio`** или** `streamable-http`               | стдио: `omniroute --mcp` са `OMNIROUTE_API_KEY` у `env`; или удаљени MCP улаз који показује на `http://localhost:20128/api/mcp/stream` (погледајте [Водич за подешавање → MCP Цлиент Цонфигуратион](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Да — рекламира `omniroute_ccr_*` алате.                                                                                                                                          |
| OpenCode            | стреамабле-хттп                                 | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, плус `codemode: false`                                                                                                                                                         | Алати који се оглашавају само са `codemode: false`; затим убризгава, именујући `omniroute_omniroute_ccr_retrieve` (погледајте [Предуслови за клијенте](#client-prerequisites) ). |
| ОпенАИ-компатибилан | HTTP компатибилан са ОпенАИ (завршетак ћаскања) | стандардни клијент за завршавање ћаскања у односу на крајњу тачку компатибилну са ОпенАИ                                                                                                                                                                 | **Никада** — обичном ОпенАИ-компатибилном позиваоцу никада није речено да позове алатку, а инструкција се не убризгава.                                                          |

### Ограничења преузимања и пагинација

Резултати текста алата MCP су исечени око `mcpAccessibility.maxTextChars` (подразумевано `50000`). `full` преузимање блока је ограничено на 256 KiB —** нема неограниченог потпуног преузимања** . Када је `chars=N` блока велик, поставите га на страницу уместо да повлачите целу ствар:

- Основно правило:**`chars > 40000` → користите `mode`** , никад пуна.
- `mode:"grep"` — регек `pattern` усклађени ред по ред, до 1000 одговарајућих линија (`unique: true` испушта понављања), најјефтиније за „пронађи једну линију која ми је потребна“.
- `mode:"lines"` — опсег линија са 1 индексом; треба и `start` и `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` линије.
- `mode:"stats"` — број редова, карактера и бајтова без тела.

Користите `mode:"lines"` са `start`/`end` да прошетате дугачким блоком страница уместо да захтевате целу ствар одједном.

### Именовање алата

Алат за преузимање се тренутно зове `omniroute_ccr_retrieve` (префикс `omniroute_` је датирано заобилазно решење за колизије имена међу серверима). Чишће име алатке са ограниченим суфиксом и исправка за MCP JSON резултате скраћене у средини низа се прате као узводно праћење; ова страница документује само тренутно, испоручено понашање.

### Животни циклус сесије

Стреамабле-ХТТП сесије не раде и сервер их користи; прозор мировања поставља `OMNIROUTE_MCP_SESSION_IDLE_MS` (подразумевано 5 минута; референцира се именом, а не чврсто кодираном вредношћу, тако да се ова страница не помера када се промени). Симптом неактивне сесије је HTTP 404 са `Unknown Mcp-Session-Id` — лек је да се поново повежете или поново покренете сесију,** не** да ротирате тастер, промените опсег или преименујете алатку.

## Површина API-ја

| Рута                                   | Намена                                                                     |
| -------------------------------------- | -------------------------------------------------------------------------- |
| `/api/settings/compression`            | Глобална подешавања компресије (укључује `mcpAccessibility` конфигурацију) |
| `/api/compression/preview`             | Преглед било ког режима компресије                                         |
| `/api/compression/language-packs`      | Листа доступних Caveman језичких пакета                                    |
| `/api/context/caveman/config`          | Алијас за Caveman подешавања                                               |
| `/api/context/rtk/config`              | RTK подразумеване вредности и подешавања                                   |
| `/api/context/rtk/filters`             | Каталог RTK филтера                                                        |
| `/api/context/rtk/test`                | RTK крајња тачка за преглед/тестирање                                      |
| `/api/context/rtk/raw-output/[id]`     | Аутентификовани опоравак редигованог сировог излаза                        |
| `/api/context/combos`                  | CRUD за комбинације компресије                                             |
| `/api/context/combos/[id]/assignments` | CRUD за доделе комбинација рутирања                                        |
| `/api/context/analytics`               | Алијас за аналитику компресије                                             |

Руте за управљање захтевају аутентификацију за управљање или провере смерница за API кључеве.

## MCP алати

Компресија пружа пет MCP алата:

| Алат                                | Опсег               | Намена                                  |
| ----------------------------------- | ------------------- | --------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Подешавања, аналитика, статистика кеша  |
| `omniroute_compression_configure`   | `write:compression` | Ажурирање глобалних подешавања          |
| `omniroute_set_compression_engine`  | `write:compression` | Постављање режима и опционог цевовода   |
| `omniroute_list_compression_combos` | `read:compression`  | Листа комбинација компресије            |
| `omniroute_compression_combo_stats` | `read:compression`  | Читање аналитике комбинација/механизама |

## Опсег и изузеци

**Уграђивања се никада не компресују.** `open-sse/handlers/embeddings.ts` никада не позива ниједан
механизам компресије — тела захтева/одговора прослеђују се директно извршиоцу без измена.
То је тренутно структурно својство (уграђивања и довршавања ћаскања имају раздвојене обрађиваче), а не
провера током извршавања, али то значи да ризик од изобличења вектора из #8034 нема површину изложености
на путањи уграђивања.

**Филтер изузетака по моделу/крајњој тачки (#8034).** За довршавања ћаскања, оператер може да наведе
ID-ове модела / `provider/model` циљеве који се никада не смеју компресовати — заштитна мера корисна ако
компресија касније буде повезана ближе путањи сродној уграђивањима, а уопштено је корисна
за сваки модел код ког је битан упит потпуно идентичан бајт по бајт (детерминистичке евалуације, префикси
осетљиви на кеш итд.).

- Поље подешавања: `exclusions?: string[]` у глобалној конфигурацији компресије
  (`GET`/`PUT /api/settings/compression`), трајно сачувано преко постојећег `key_value` простора имена за компресију
  (`src/lib/db/compression.ts`) — без нове табеле.
- Картица контролне табле: **Контролна табла → Компресија → Изузеци**
  (`/dashboard/compression/exclusions`).
- Синтакса шаблона: `*` је једини џокер. Сваки други метакарактер регуларног израза у шаблону
  маскира се пре упаривања, па `gpt-5.6` одговара само дословној ниски, а никада `gpt-5x6`
  (безбедно од ReDoS напада, ограничено, без угнежђених квантификатора). Шаблони се упарују без обзира на величину слова
  и са самим ID-ом модела и са сложеним обликом `provider/model` — `gpt-5-6`, `openai/gpt-5-6`
  и `openai/*` сви функционишу, док самостално `*` изузима сваки модел.
- Упаривање: `isCompressionExcluded()` / `normalizeCompressionExclusions()` у
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` проверава изузети циљ
  одмах након разрешавања подешавања компресије, **пре покретања било ког механизма**, и третира подударање
  потпуно исто као да је компресија глобално онемогућена — доказиво је да је тело захтева
  идентично бајт по бајт. Прескакање се бележи преко `writeCompressionSkip(..., "excluded")` ради
  видљивости у аналитици.
- Подразумевано (празна/одсутна листа): идентично понашању пре #8034 — ништа није изузето.

## Позната ограничења

- **LLMLingua-2 (SLM) захтева да опционе зависности буду на истој локацији.** Worker се у
  продукционом издању покреће само када су `@atjsh/llmlingua-2` и peer зависности смештени у
  `dist/node_modules` (погледајте `scripts/build/colocateOptionals.mjs`, #4286). Без њих,
  engine наставља рад без компресије (враћа оригинални текст). Разрешавање worker-а више не зависи од
  `import.meta.url` (не функционише у самосталном bundle-у) — ослања се на runtime
  cwd / `argv[1]`.
- **Caveman језички пакети `de` / `fr` / `ja` су делимични.** Испоручују `context` +
  `filler` + `structural` правила, али не и `dedup` / `ultra` пакете, па интензитет `ultra`
  није јачи од `full` за те језике (користе искључиво сопствена правила — нема
  неприметног враћања на енглеска `dedup`/`ultra` правила, која би унаказила страни текст).
  `en` / `es` / `id` / `pt-BR` су потпуни. Доприноси у виду `dedup.json` + `ultra.json`
  датотека за делимичне пакете су добродошли.
- **Телеметрија сложеног pipeline-а наводи само engine-е који су извршили компресију.** Корак сложеног pipeline-а чији је
  engine покренут, али је остварио уштеду од 0 %, враћа `stats:null` и зато се не појављује у
  `engineBreakdown` — не може се разликовати од прескоченог корака. Разликовање
  „покренут, 0 %“ од „прескочен“ захтевало би измену модела прегледа и одложено је.

## Валидација

Фокусиране капије за ову област су:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
