# Guardrails (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Zdroj pravdy:** `src/lib/guardrails/`

Ochranné zábradlia presadzujú bezpečnosť, politiku a transformáciu obsahu na hranici medzi OmniRoute a upstream poskytovateľmi. Každá ochranná zábradlia môže kontrolovať (a voliteľne odmietnuť, transformovať alebo anotovať) užitočné zaťaženie požiadaviek (`preCall`) a odozvy proti prúdu (`postCall`).

Systém je** pri poruche otvorené** : ak zábradlie vyhodí počas vykonávania, register zaznamená chybu a pokračuje s ďalšou zábradlím namiesto zlyhania požiadavky. Blokovanie je výslovné rozhodnutie (`block: true`), nikdy nie nehoda. Jedinou výnimkou je prerušená požiadavka: keď je volajúci `signal` prerušený, hádzacia zábradlia odmietne beh s hákom namiesto toho, aby bola preskočená.

Háčiky áno** nie** spustiť na každej trase alebo každej reakcii. Skôr než sa spoľahnete na zábradlie ako na bezpečnostnú kontrolu, prečítajte si [Pokrytie a limity](#coverage-and-limits).

## Vstavané zábradlia

Register automaticky načíta tieto zábradlia v poradí podľa priority pri importe (pozri `registry.ts` → `registerDefaultGuardrails()`):

| Priorita | Meno                | Etapa(y)       | Súbor                     |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`     | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Spustia sa čísla s nižšou prioritou** najprv** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Základný model GLM 5.3 a `glm-5.3-{low,high,max}` majú explicitné metadáta `supportsVision:false` registry/spec. Varianty GLM 5.3 Flash zostávajú modelmi natívneho videnia. Trasa Claude Code `/v1/messages` vstupuje do zdieľanej reťaze zábradlia pred výzvou `handleChat`** predtým** preklad Claude-to-OpenAI; vnorené obrázky výsledkov nástroja `Read` musia byť popísané alebo spracované skôr, ako ich preklad pozdvihne na obsah OpenAI `image_url` (#17069).

Zachytáva požiadavky s obrazom zamerané na** nevidiacich modelov** a buď presmeruje celú požiadavku na model schopný videnia, alebo nahradí časti obrazu textovými popismi vytvorenými konfigurovateľným modelom videnia pred volaním smerom hore. To umožňuje poskytovateľom, ktorí poskytujú iba textové informácie, transparentne spracovávať multimodálne užitočné zaťaženie.

Prietok:

1. Preskočte, ak cieľový model už podporuje videnie (pokiaľ sa neobjaví v zozname nútených mostov `isVisionBridgeForcedModel`).
2. Extrahujte časti obrazu pomocou `extractImageParts(messages)` (`visionBridgeHelpers.ts`), ktorý deleguje na** jednotný detektor médií** `detectMediaParts()` v `open-sse/utils/mediaParts.ts` — jediný zdroj pravdy zdieľaný s kombinovaným filtrom kompatibility. Extrakcia je povolená pre tvary, `replaceImageParts` môžu spájať späť (výťažok ↔ nahrádza zmluvu): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` a Responses API `input_image`. Zodpovedajúce obrázky vnorené do výstupov nástroja Claude Code `tool_result.content` a Responses sú tiež extrahované a nahradené v ich pôvodných cestách; Tvary len s indikátorom sú kombinovaným filtračným materiálom a nie sú extrahované. Preskočte, ak sa nič nenašlo.
3. Vyriešte konfiguráciu runtime cez `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): nové kľúče nastavení `modalityBridge*` vyhrávajú; staré kľúče `visionBridge*` zostávajú a** jednocyklový núdzový režim** (okno návratu). Preskočiť pred akýmkoľvek prechodom média, keď je most zakázaný.
4. Zabudovaná trasa `auto` rozhoduje podľa pravidiel samotnej trasy: pozri [Obrázky na trase `auto`](#images-on-an-auto-route).
5. Pre každý iný model rozhoduje o zmene trasy v porovnaní s popisom volič režimu (`modalityBridgeVisionMode`, pozri tabuľku nižšie). Presmerovanie vráti `modifiedPayload` iba s vymeneným `model` plus meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Opíšte cestu: uzavrite obrázky na `maxImages`, vytvorte výzvu s vedomím úlohy, pozrite si vyrovnávaciu pamäť popisu, zavolajte model videnia** paralelne** (`Promise.allSettled`) a na ich miesto vložte časti textu `[Image N]: <description>`. Neúspešný popis poskytuje `null`: nespracovaný obrázok sa zachová pre ciele unknown/vision-capable (#4012), ale** potvrdený priamy textový cieľ** alebo nulové videnie combo dostane explicitný textový útržok `(unavailable — no vision-capable provider connected)` pre každý nepopísaný obrázok, vrátane čiastočných zlyhaní a obrázkov za hranicou popisu (#17069). Existujúce nezlyhané kombo popísať núdzový režim zostáva na svojom mieste (#8430).
7. Vráti `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Volič režimu (`modalityBridgeVisionMode`)

| Režim      | Predvolené | Správanie                                                                                                                                                                                                                                                                                                            |
| ---------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔          | Starší heuristický, nedotknutý (#6640/#7204): nekombinované modely sa presmerujú na najlepší model videnia, pokiaľ pôvodný model už nemá použiteľné poverenia (potom popíšte); kombo ciele vždy opisujú.                                                                                                             |
| `describe` |            | Vždy popíšte — blok presmerovania sa úplne preskočí; vždy odpovie užívateľom zvolený model.                                                                                                                                                                                                                          |
| `reroute`  |            | Vynútiť presmerovanie: Obíde sa strážca modelu udržiavania poverenia. Presmerovanie -** cieľ** Ochrana poverení stále aplikuje — keď neexistuje žiadny použiteľný cieľ videnia, most sa zablokuje s jasnou chybou, namiesto toho, aby popisoval alebo odosielal nespracované obrázky do cieľa obsahujúceho iba text. |

Vynútené režimy skrat** predtým** spustí sa automatická heuristika.

#### Obrázky na trase `auto`

Obrázky požiadavky na vstavanú trasu `auto` alebo na alias jednej z nich sa riadia pravidlami, ktorými sa riadia jej textové požiadavky (`src/sse/handlers/chat/autoRouteImages.ts`): účty, ktoré tam kľúč API vylučuje, účty a modely, ktoré môže kľúč použiť, `hidePaidModels`, `freeAccessPolicy`, zoznamy viditeľnosti modelu, `excludeTosAvoid` a nákladová úroveň trasy (`free`, `subscription`, `thrifty`, `cheap` `floor`.

- **Trasa má povolený model, ktorý číta obrázky** (vždy pre `auto/vision`): žiadosť si ponecháva svoje obrázky a môžu na ňu odpovedať iba tieto modely, vrátane záložných riešení. V prípade vzdialeného obrázka URL sa prenosy vo formáte Claude a kód MiniMax od tretích strán počítajú len ako vložené, takže môže odpovedať záložný kód s podporou adresy URL. Vlastné Anthropic API prijíma URL.
- **Modely trasy čítajú iba text** , ako v `auto/qwen` s jediným textom Qwen: model videnia, ktorý spĺňa rovnaké pravidlá, popisuje obrázky a odpovede na cestu. Model v `modalityBridgeVisionModel` ide ako prvý, keď to pravidlá povoľujú, potom modely v `PREFERRED_IMAGE_DESCRIBERS`, potom ostatní poskytovatelia v poradí trasy a nakoniec ostatné modely uvedeného poskytovateľa. Na trase s cenovou úrovňou idú bezplatné modely a modely s predplatným hneď po nakonfigurovanom. Na modeloch a účtoch sú rozložené až tri pokusy, pričom každý zostane na účte, ktorý si preň vyberiete. Popisovač nemusí zodpovedať kategórii alebo rodine trasy.
- **Žiadny povolený model nečíta obrázky:** nič iné im neberie. Požiadavka pokračuje nezmenená, s meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

režim `describe` popisuje obrázky, aj keď ich trasa dokáže prečítať. Režim `reroute`, `visionBridgeRerouteTextOnly` a obrázok vo výsledku nástroja vytvárajú odpoveď na trasu s povolenými modelmi videnia namiesto svojich vlastných. Trasa si ponechá svoj názov a spolu s ním aj účty a oprávnenia, ktoré tam kľúč má. V režime `reroute` trasa bez povoleného modelu videnia odmietne požiadavku s HTTP 400.

#### Opíšte výber modelu (`visionBridgeDescribers.ts`)

Nakonfigurovaný model (`modalityBridgeVisionModel` alebo predvolený) sa volá prvý, keď má jeho poskytovateľ použiteľné pripojenie. Keď most nemá žiadny, vyberie si model sám: OpenAI a Anthropic ponúkajú modely uvedené pre ne v `PREFERRED_IMAGE_DESCRIBERS`, najskôr od najlacnejších a akýkoľvek iný poskytovateľ ponúka všetky svoje modely videnia. Účet OpenAI alebo Anthropic s prístupom k žiadnemu z uvedených modelov tiež ponúka všetky svoje modely videnia. Snímky videa sledujú rovnaký výber. Presmerovanie nie, pretože tam model odpovie na celú požiadavku.

Keď hovor zlyhá, most vyskúša modely uvedené pre daného poskytovateľa, potom druhého uvedeného poskytovateľa, ak je pripojený, a zastaví sa tam: maximálne tri hovory na obrázok. Uvedený model sa počíta ako neúspešný po dvoch neúspešných volaniach za sebou; odmietnutý obraz alebo žiadosť, ktorú klient zrušil, sa nepočíta. Volania kľúča API obmedzené na niektoré spojenia sa počítajú iba pre tento kľúč. Zatiaľ čo všetko, čo ponúka uvedený poskytovateľ, zlyháva, obrázky idú akémukoľvek inému pripojenému poskytovateľovi. Poskytovateľ, ktorý nepotrebuje žiadny účet, ako napríklad miestny CLI, získa obrázok iba vtedy, ak ho pripojil operátor alebo ak nie je pripojený žiadny uvedený poskytovateľ. Spojenie, ktorého kľúč bol odmietnutý, sa nepočíta ako pripojené. Zlyhaný model dostane svoje miesto späť, keď odpovie, alebo o päť minút neskôr.

#### Rozsah kľúča API (`visionBridgeKeyScope.ts`)

Keď kláves API volajúceho obmedzuje `allowedConnections`, kvóty (`allowedQuotas`) alebo modely (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), most vyberie iba presmerovanie a popíše modely, ktoré môže kľúč použiť, pri spojeniach, ktoré môže kľúč použiť. Opis hovoru potom vždy prechádza cez vlastnú slučku OmniRoute s hlavičkou `x-omniroute-self-loop-key-id`, takže prijímajúca žiadosť o rozhovor znova vynúti pripojenie a modelovú politiku tohto kľúča. `enforceApiKeyPolicy()` rešpektuje túto hlavičku iba spolu s nositeľom vlastnej slučky, takže môže iba zúžiť prístup a id, ktoré sa nevyrieši, je odmietnuté.

Ak pre kľúč nie je povolený žiadny model zraku, a** potvrdený textový cieľ** odmietne požiadavku na obrázok lokálne s čistým HTTP 400 namiesto preposielania bajtov obrázka neschopnému upstreamu (#17069). Pre ciele s neznámou alebo natívnou schopnosťou videnia si dráha popisu zachováva svoje predchádzajúce správanie pri otvorení zlyhania (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Požiadavky bez kľúča a kľúče bez týchto obmedzení môžu používať každý model videnia. Vo vlastnej slučke volanie popisu ľubovoľného uloženého kľúča tiež pomenúva tento kľúč: beží s nastaveniami kľúča a jeho použitie sa počíta pre kľúč.

#### Výzva na opis s ohľadom na úlohu (`modalityBridgeVisionTaskAware`)

Predvolené** pravda** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) pripája text súboru** posledná správa používateľa** (skrátené na 500 znakov) do základnej výzvy na opis, smerujúc popis k tomu, čo sa používateľ skutočne pýtal (vzor codex-vision-proxy) a žiadajúci model videnia, aby prepísal viditeľný text. Pri vypnutom príznaku — alebo bez používateľského textu — sa základná výzva použije nezmenená.

Vlastná požiadavka kompatibilná s OpenAI v popise self-loop (`callVisionModelSingle()` v `visionBridgeHelpers.ts`) vždy vyžaduje `image_url.detail: "high"` — bezpodmienečne, pre každé caller/provider, bez brány na žiadny klientsky signál. Vzorkovanie s nízkymi detailmi znižuje presnosť OCR presne pre úlohu prepisu textu, ktorú táto výzva požaduje, takže samotné volanie popisu vždy vyžaduje vysoké podrobnosti bez ohľadu na to, akú úroveň podrobností použila pôvodná prichádzajúca požiadavka. Toto má vplyv len na interné telo požiadavky popisu; nemení to, ako OmniRoute prepošle vlastné `image_url.detail` volajúceho na primárnu požiadavku — že predvolená hodnota sa použije samostatne a iba pre zistených klientov OpenCode v `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Vetva formátu drôtu Anthropic popisu vlastnej slučky nemá žiadne pole `detail` a nie je ovplyvnená ani jedným predvoleným nastavením.

#### Opíšte výstupný limit (`modalityBridgeVisionMaxChars`)

| kľúč                           | Predvolené | Rozsah                 |
| ------------------------------ | ---------- | ---------------------- |
| `modalityBridgeVisionMaxChars` | `0`        | `0` alebo 100 – 50 000 |

`0` (predvolené) znamená** bez čiapky** — popis vrátený `callVisionModel()` prechádza nezmenený, pričom sa zachová existujúce správanie. Akákoľvek hodnota v rozsahu 100–50 000 skráti popis s príponou `…` predtým, ako sa spojí späť ako `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` v `src/lib/guardrails/visionBridge.ts`). Zvýšte to pri úlohách OCR náročných na detaily, kde následný model potrebuje úplný prepis; znížte ho na viazané používanie tokenov na modeloch s chatrným videním. Pole ovládacieho panela žije na paneli Rozšírené na karte Vízia (`modality-bridge-max-chars` v `ModalityBridgeVisionTab.tsx`) a upína akúkoľvek hodnotu medzi 1 a 99 až po 100 poschodí, pričom explicitné `0` ponecháva nedotknuté — `0` je platná hodnota Zod sama osebe (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), nie iba „nenastavená“ predvolená hodnota.

#### Popis cache (`modalityBridge/bridgeCache.ts`)

In-memory LRU + TTL cache pre popis výstupov, zdieľané v rámci celého procesu. Vision key hashuje serializovanú referenciu obrázka, základnú výzvu a nakonfigurovaný model mosta. Neobsahuje výzvu so zreteľom na úlohu ani model, ktorý skutočne odpovedal, ktorý sa môže po núdzovom riešení líšiť, takže nezmenený obrázok, ktorý klient znova odošle neskôr, znova použije svoj popis. Názov modelu bez predpony poskytovateľa, ktorý sa priraďuje ku konkrétnemu cieľu, používa rovnakú zdieľanú vyrovnávaciu pamäť. Neúspešné popisy sa nikdy neukladajú do vyrovnávacej pamäte. Nastavenia:

| kľúč                            | Predvolené | Rozsah  |
| ------------------------------- | ---------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`     | —       |
| `modalityBridgeCacheTtlMinutes` | `60`       | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`      | 10–5000 |

#### Vzdialená normalizácia obrazu (samocyklické načítanie describe/base64 )

Keď sa most dostane a** diaľkový** samotný obrázok — Anthropic popisuje samovolnú konverziu a konverziu vo formáte claude-wire base64 (`ensureBase64ImagesForClaudeWire`), obe cez `fetchRemoteImageAsDataUri()` v `visionBridgeHelpers.ts` — sa výsledné dáta URI prenesú cez `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) predtým, ako sa vložia do požiadavky na model videnia. Príliš veľké obrázky sú zmenšené na a** 2048px dlhý okraj** (zhodujúce sa s limitom pre zmenu veľkosti OpenAI/Anthropic už aplikovaným na strane servera), čím sa zníži veľkosť uploadu bytes/latency bez zmeny toho, čo vidí model videnia. Zmena veľkosti používa `sharp`, načítaný prostredníctvom dynamického importu: na platforme, kde sa nepodarí načítať jeho natívny binárny súbor, `normalizeDataUri()`** nikdy nehádže** — sa vráti späť na prechod pôvodných bajtov, takže cesta describe/base64-conversion vždy funguje. Neobrazové bajty (načítanie, ktoré nevrátilo dekódovateľný obrázok) tiež prechádzajú nedotknuté. Táto normalizácia sa vzťahuje na obrázky, ktoré most načíta pre svoje vlastné volanie — nikdy sa nepoužije na nespracovaný prenosový obsah volajúceho, čo je v súlade s princípom mutácie iba pri prihlásení (Hard Rule #20).

#### Migrácia schémy nastavení +

Nové kľúče `modalityBridge*` sú overené Zod v `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCache*` trio a skupina `modalityBridgeAudio*` používaná zvukovým mostíkom. Migrácia `141_modality_bridge_settings.sql` skopíruje existujúce pôvodné hodnoty `visionBridge*` do zodpovedajúcich nových kľúčov (idempotentné, nikdy neprepíše hodnotu `modalityBridge*` nastavenú operátorom); staršie kľúče zostanú akceptované ako núdzové čítanie počas jedného cyklu vydania.

#### Štatistiky + hlavičky transparentnosti

Popíšte transformované odpovede nesú `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (vytvorené pomocou `buildModalityBridgeHeader()` v `modalityBridge/bridgeStats.ts`, označené `withModalityBridgeHeader()` v `src/sse/handlers/chatHelpers.ts`). Presmerované žiadosti dostanú** č** hlavička — užitočné zaťaženie bolo nedotknuté a výmena modelu je už viditeľná v poli `model` tela odpovede.

`GET /api/modality-bridge/stats` (autorizácia správy, rovnaká úroveň ako `GET /api/settings`) vracia počítadlá jednotlivých modalít v pamäti `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` pre `vision`, `audio` a `video`. `averageLatencyMs` používa ako menovateľ `latencySamples`, nie všetky pokusy; operácia bez časovania nevytvorí vzorku s nulovou milisekundou. `bridged` zostáva spätne kompatibilným aliasom pre úspešné konverzie; neúspešné pokusy ho nezvyšujú. Počítadlá sa resetujú pri reštarte procesu podľa návrhu (telemetria, nie účtovníctvo).

#### Konfigurácia palubnej dosky

Vyhradená stránka dashboardu je `/dashboard/settings/modality-bridge`. Jeho karty `Vision`, `Audio` a `Video` s adresou URL zachovávajú parametre dopytu pri prepínaní hodnoty `tab`. Karta Vision odhaľuje aktiváciu, režim, výber modelu (vrátane automatického predvoleného nastavenia), výzvy na základe úloh, rozšírené limity timeout/image/description-length/cache, počítadlá spustenia a požiadavku na chránenú vzorku. Karta Zvuk je tiež živá: odhaľuje aktiváciu, výber modelu iba STT s automatickým nastavením, limity timeout/max-clip, počítadlá zvuku a test vzorky `input_audio`. Karta Video je funkčná: hlási stav FFmpeg/ffprobe runtime — jeden zo štyroch explicitných stavov UI (`unknown` keď je sonda v lete alebo sa nemôže dokončiť, `restricted` na hostiteľskom paneli bez slučky, kde je sonda preskočená na strane klienta, `unavailable` po otestovaní a potvrdení chýba, alebo `available` s verziami FFmpeg/ffprobe ) —, pretrvávajú limity pre výber modelu videnia a enable/model/frame/video/timeout počítadlá.

Bývalá karta Vision Bridge v nastaveniach AI je odkazom kompatibility na novú stránku; už nevlastní druhú kópiu formulára. Poskytovatelia médií tiež prepájajú pracovné toky medzi obrazom a textom a prevodom reči na text s príslušnými kartami Modality Bridge bez odstránenia existujúceho ihriska prevodu reči na text.

**Samoslučkový vstupný bypass:** keď popísané smerovanie hovorov cez vlastnú slučku `/v1` OmniRoute(neštandardný model poskytovateľa alebo model OpenAI alebo Anthropic bez kľúča v prostredí), čiastková požiadavka odošle `x-omniroute-admission-bypass: internal` a overí sa pomocou vyriešeného poverenia vlastnej slučky — miestneho strážcu `sk_omniroute` v lokálnom režime, alebo môže operátorom nakonfigurovať kľúč `ROUTER_API_KEY` `OMNIROUTE_API_KEY` ( `REQUIRE_API_KEY=true` #1350) spustiť popisný hovor. Vynechanie je povolené iba pre tieto presné poverenia, takže externí klienti nemôžu použiť hlavičku na preskočenie vstupu.

Staršie predvolené nastavenia žijú v `src/shared/constants/visionBridgeDefaults.ts`; nové predvolené hodnoty mode/task-aware/cache a prekladač nastavení fungujú v `src/shared/constants/modalityBridgeDefaults.ts`. Ochranná zábradlia odhaľuje možnosť konštruktora `deps`, takže testy môžu vložiť falošné implementácie `getSettings` a `callVisionModel`.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Zachytáva zvukové žiadosti o rozhovor skôr, ako dosiahnu cieľ, o ktorom nie je známe, že akceptuje zvukový vstup. Nikdy nepresmeruje požiadavku na rozhovor: zvukové časti sa prepisujú cez existujúci koncový bod s viacerými časťami kompatibilný s OpenAI a vybraný model rozhovoru pokračuje s prepismi textu.

Prietok:

1. Vyriešte `supportsAudio` cez `getResolvedModelCapabilities()`. Vyhrávajú explicitné metadáta poskytovateľa a registra, potom metadáta statického modelu a potom synchronizované `modalities_input`. Deklarovaný zoznam vstupov bez `audio` je `false`; nezostáva žiadny dôkaz o spôsobilosti `null`. `false` aj `null` aktivujú konzervatívny most, zatiaľ čo `true` ho obchádza.
2. Vyriešte nastavenia `modalityBridgeAudio*` a extrahujte spájateľné audio časti najvyššej úrovne z každej správy prostredníctvom zdieľaného detektora `detectMediaParts()`. Podporované tvary drôtov sú OpenAI `input_audio`, `audio_url` a `source.media_type: "audio/*"`. Vnorený zvuk je detekovaný na smerovanie, ale nie je odstránený spojovacou cestou. Práca je obmedzená `modalityBridgeAudioMaxClips`; neskoršie časti zostanú nedotknuté.
3. V prípade vstavanej trasy `auto` alebo jej aliasu o tom, kto prepisuje, rozhodujú pravidlá trasy: pozrite si [časť Zvuk a video na trase `auto`](#audio-and-video-on-an-auto-route). Pre akýkoľvek iný model rešpektujte nakonfigurované `provider/model` alebo nechajte `selectAudioBridgeModel()` prejsť `AUDIO_TRANSCRIPTION_PROVIDERS` v stabilnom poradí katalógu a vyberte prvý model s použiteľným poverením aktívneho poskytovateľa.
4. `callAudioTranscription()` konvertuje zvuk base64/data-URI na viaczložkový `file` alebo stiahne vzdialené `audio_url` prostredníctvom iba verejného odchádzajúceho strážcu s pripnutím DNS a viazaním 25 MB. Potom POSTs súbor a vybraný model do lokálnej vlastnej slučky `/v1/audio/transcriptions`, autentifikovanej pomocou `resolveSelfLoopBearer()`. Existujúca trasa prepisu vykonáva normálne vyhľadávanie poverení, spracovanie cooldown/rate-limit a odoslanie poskytovateľa.
5. Úspešné hovory nahradia ich časti `[Audio N]: <transcript>`. Hovory prebiehajú so `Promise.allSettled`: individuálne zlyhanie zachová pôvodnú zvukovú časť (#4012 zmluva). Ak každé volanie zlyhá a cieľ sa potvrdí `supportsAudio === false`, časti sa stanú `[Audio N]: (unavailable — no STT provider connected)` (#8430 kontrakt). V prípade neznámeho cieľa (`null`) zostane výsledok úplného zlyhania nedotknutý. Osvedčený textový cieľ bez použiteľného poverenia STT dostane rovnaký explicitný výpis bez uskutočnenia sieťového volania.

#### Audio a video na trase `auto`

Prepis zvuku, popis snímok videa a prepis jeho zvukovej stopy sa riadia rovnakými pravidlami ako [obrázky na trase `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Zvuk a zvuková stopa:** prepisové modely nahradia chatové modely trasy. S modelom v `modalityBridgeAudioModel` sa používa iba tento model, ak to pravidlá umožňujú; pomenovaný bez poskytovateľa, používa sa u každého poskytovateľa, ktorý ho má. Kombinácia tam pomenovaná sa nepoužíva. V opačnom prípade sa skúša jeden model od každého poskytovateľa v poradí podľa katalógu; na trase s cenovou úrovňou sú modely, ktoré nepridávajú žiadne náklady, prvé. Model, ktorý zdieľa svoje meno s uloženým combom, je preskočený, rovnako ako účet s vypnutým prepisom. Model skrytý iba z chatu sa stále prepisuje. Až tri pokusy zdieľajú `modalityBridgeAudioTimeout` a každý zostane na účte, ktorý bol preň zvolený.
- **Rámy:** modely, ktoré popisujú obrázky trasy, ich opisujú a Video model nahrádza `modalityBridgeVisionModel`.
- **Žiadny povolený model:** nič iné nepreberá zvuk alebo video, ako keď nie je pripojený žiadny poskytovateľ.

Úspešné prepisy používajú vyrovnávaciu pamäť Modality Bridge LRU/TTL pre celý proces. Kláves kombinuje zvukovú referenciu, stabilné označenie prevádzky `audio-transcription` a vybraný model STT ; zlyhania sa nikdy neukladajú do vyrovnávacej pamäte. Zvukové pokusy aktualizujú zdieľané počítadlá `bridged`, `cacheHits`, `failures` a `lastUsedAt`. Transformované odpovede nesú `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` s modelom, ktorý sa transkriboval (`mixed` keď to urobil viac ako jeden); nedotknuté požiadavky nedostanú segment Audio Bridge.

Nastavenia runtime sú zálohované DB a overené Zod:

| kľúč                          | Predvolené | Rozsah            |
| ----------------------------- | ---------- | ----------------- |
| `modalityBridgeAudioEnabled`  | `true`     | —                 |
| `modalityBridgeAudioModel`    | `""`       | Auto alebo STT ID |
| `modalityBridgeAudioTimeout`  | `60000`    | 1000–300000       |
| `modalityBridgeAudioMaxClips` | `3`        | 1–10              |

Zdieľaná vyrovnávacia pamäť zostáva riadená `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` a `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Zachytí časti videa najvyššej úrovne v rámci dokončenia rozhovoru `messages` a Responses API `input` pred volaním cieľa bez známej podpory natívneho videa. Podporované tvary sú `input_video`, `video_url`, `video_source`, HTTPS URLs a `data:video/*;base64,...` data URIs. Obyčajné názvy súborov v texte sa nepovažujú za video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) vlastní prechod požiadaviek, kontrolu capability/policy, agregáciu podľa požiadavky a užitočné zaťaženie odpovede. Akvizícia — pre prácu s videom, vyrovnávacia pamäť celého výsledku, ktorá popisuje sekvenciu snímok (ktorá spája akýkoľvek zvukový prepis deklarovaný volajúcim) a metrics/abort/cleanup — pre každý pokus je skryté za `processVideoPart` v `videoBridgePipeline.ts`, volá sa raz za video časť v slučke `preCall`. Tento modul tiež definuje explicitné hranice portu `VideoMediaBrokerPort` (získavanie bajtov a extrahovanie vzorkovaných snímok), `VideoAudioTranscriptionPort` (spájanie zvukového prepisu deklarovaného volajúcim so vzorkovanými titulkami) a `VideoDrilldownPort` (starý tvar surového obchodu). Produkčné STT a retencia rámca sú zložené okolo popisujúceho portu cez `createVideoSttAdapter` a `createVideoDrilldownAdapter`; druhý používa životný cyklus zdieľanej nepriehľadnej rukoväte.

Cesta verejnej požiadavky `/v1` nikdy neimportuje ani nevyvolá podproces. Vzdialené videá sa sťahujú pod hranicou 50 MiB ; inline base64 videá majú konzervatívny 36 MiB dekódovaný limit na video, takže obálka model/messages/framing môže zostať v rámci verejného limitu na prijatie žiadosti JSON 50 MiB. Pred pridelením sa kontroluje dĺžka riadku a odhady dekódovanej veľkosti. HTTPS sa vyžaduje na úvodnom vzdialenom URL a každom presmerovaní pomocou existujúceho iba verejného odchádzajúceho strážcu s pripnutím DNS. Bajty potom prekročia presnú internú hranicu makléra `POST /api/modality-bridge/video/extract`. Touto cestou je `LOCAL_ONLY` aj `SPAWN_CAPABLE`, akceptuje iba požiadavku overenú pre daný proces, dôveryhodnú spätnú väzbu a nikdy neakceptuje URL, cestu k súborovému systému, spustiteľný súbor alebo zoznam argumentov. Potrubie veľkosti tela API a prírastková čítačka tela obsluhy nezávisle presadzujú vstupný limit 50 MiB makléra. Jeho ohraničený front spúšťa jednu extrakciu naraz, umožňuje štyri čakajúce úlohy a obmedzuje čakajúci vstup na 100 MiB.

Vo vnútri brokera číta `ffprobe` súkromný lokálny súbor; zoznam povolených v pevnom formáte nezahŕňa formáty zoznamov skladieb a manifestov. Pre povolené kontajnery rodiny MOV zostávajú externé odkazy na údaje MOV predvolene vypnuté a príkaz Fix sa k nim neprihlasuje. `ffprobe` aj `ffmpeg` používajú whitelist protokolu `file` -only, jedno vlákno, pevné polia argumentov, žiadny shell a spustiteľné súbory vyriešené z `PATH`. Streamy s priloženými obrázkami nie sú kandidátmi na prehrávanie. Všetky prehrávateľné toky musia spĺňať limity a pred deterministickým záložným tokom s najnižším indexom sa uprednostňuje explicitný predvolený tok. Videá sú obmedzené na 600 sekúnd, 8 192 pixelov na rozmer a 33 554 432 zdrojových pixelov. FFmpeg navzorkuje 1–16 snímok JPEG v strede, zmenší dlhý okraj na maximálne 1 024 pixelov bez prevzorkovania menších vstupov a nikdy neprijme URL. Vzorkovanie je predvolene `uniform`. Voliteľné politiky `scene_aware` a experimental `segment_aware` vykonajú jeden ďalší pevný prechod FFmpeg cez už overený lokálny tok, vyberú ohraničené časové značky `showinfo` scény a deterministicky sa vrátia späť k rovnakým jednotným stredovým bodom pri poruche detektora, časovom limite, chybnom výstupe alebo prázdnej množine kandidátov. Segment-aware režim prideľuje vzorky stredného bodu proporcionálne k overeným intervalom scén; dôkaz o segmente a núdzové správanie sú podrobne uvedené nižšie. Pevná 16-snímková čiapočka sa aplikuje po výbere v každej politike. Keď má požiadavka s ohľadom na scénu rozpočet iba na jednu snímku, používa jednotný stred aktívneho okna s plným videom alebo zaostrením a hlási `policyEffective: uniform`: jedna vybraná snímka scény nemôže zachovať oba časové konce. Volajúci môže voliteľne poskytnúť okno s konečným zameraním (`start`/`end` sekúnd); Hranice sú upevnené na trvanie média, obrátené alebo neobmedzené okná sú odmietnuté a všetky politiky vzorkovania sa vykonávajú iba v rámci normalizovaného intervalu. Výsledné okno je zahrnuté do vzorkovacích metadát a do nedôveryhodného predponu popisu, takže následné modely môžu rozlíšiť zameraný úryvok od celej časovej osi.

Zameranie sémantických titulkov je samostatné, explicitné nastavenie. Predvolený režim analýzy `full` zachováva existujúcu výzvu rámca a nikdy neposiela text požiadavky do modelu titulkov. V režime `focused` most načíta iba posledné neprázdne `text`/`input_text` vytvorené používateľom z rovnakého kontajnera chatu alebo odpovedí, normalizuje ho na NFC, zbalí riadiace znaky a medzery a obmedzí ho na 500 bodov kódu Unicode. Prázdny výsledok sa vráti späť na presnú výzvu `full`. Použiteľná nápoveda je serializovaná ako JSON vo vyhradenom bloku nedôveryhodného používateľského kontextu a môže uprednostňovať iba pozorovateľné detaily; nemôže prepísať samostatné varovanie pred dodržiavaním pokynov, ktoré je viditeľné alebo počuteľné v médiách. Textové zameranie nikdy nevyvodzuje `start`/`end` ani nemení časový vzorkovač.

#### FU-07 štrukturálne segmentové dôkazy

`segment_aware` používa jeden ohraničený prechod predbežnej analýzy cez už overený lokálny tok videa. Pevný reťazec filtrov sa najprv zmení na šírku maximálne 320 pixelov, detekuje zmeny scény a zmrazené intervaly, potom vzorkuje rýchlosťou 1 snímka za sekundu pre rozmazanie, priemernú luma a informácie spatial/temporal. Prechod je obmedzený na 600 štrukturálnych vzoriek, jedno vlákno FFmpeg/filter, rovnaký protokol `file` -only a zoznamy povolených kontajnerov, 1 viazanosť procesu a výstupu na výstup MiB a maximálne 30 sekúnd v zdieľanom abort/deadline. makléra Nikdy neprijme príkaz, filter, cestu alebo URL z požiadavky.

Štrukturálne hodnoty sú deterministickým vzorkovacím dôkazom, nie sémantickým pochopením videa. Neodvodzujú predmety, akcie, titulky, reč ani zámer používateľa. Hranice scény a zmrazenia tvoria segmenty; zmrazenie pokrytia, rozmazania, expozície, priestorových detailov a časových zmien ovplyvňujú len to, ako sa pridelí existujúci rozpočet na 1–16 snímok. Úplne zmrazený segment je obmedzený na jednu snímku, zatiaľ čo nezmrazené segmenty súťažia o zostávajúci rozpočet. Keď hranice prevyšujú počet snímok, zachová sa jednotné pokrytie časovej osi, takže rýchle skoré strihy nemôžu zakryť dlhý segment. Hranice scény v rámci 1-sekundového rozlíšenia analýzy hranice zmrazenia sa spájajú.

Chýbajúce filtre, dôkazy malformed/empty, chyba detektora alebo ohraničený časový limit pred analýzou zlyhajú a neotvárajú presne jednotnú politiku stredného bodu. Otvorenie termínu zrušenia volajúceho alebo sprostredkovateľa sa nepodarí: ukončí sa počas letu podproces, zabráni neskoršej extrakcii rámca a súkromný dočasný strom sa odstráni v `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` generuje deterministické skutočné zariadenia FFmpeg pre post-odstránené úspory titulkov, rozdeľovanie rozpočtu s hustým pohybom, dôkazy blur/exposure/SI-TI, rýchle škrty s dlhým chvostom a postupné vyblednutie falošných poplachov. Zaznamenáva čas steny pred analýzou a tam, kde je k dispozícii `/usr/bin/time`, dieťa CPU a vrchol RSS. Jeho kontroly kvality sú len štrukturálne veštby. Skutočná kvalita modelu titulkov zostáva `HOLD` pretože tento zväzok nemá žiadny autorizovaný koncový bod alebo zmrazený sudca. Peňažné úspory tiež zostávajú `HOLD` pokiaľ `--caption-cost-per-call-usd` neposkytne explicitný kladný odhad na volanie; scenár nikdy nevyrobí ani jeden výsledok.

Každý rámec je obmedzený na 4 MiB, všetky nespracované snímky spolu na 23 MiB a odozva serializovaného makléra na 32 MiB. Súkromný dočasný adresár je odstránený v `finally`. OmniRoute nezdružuje FFmpeg a neakceptuje vlastnú cestu k spustiteľnému súboru. Pred titulkom použije most konzervatívny vizuálny deduplikačný prechod: každé JPEG sa zredukuje na vyrovnávaciu pamäť 16 × 16 odtieňov sivej a porovná sa iba s poslednou zachovanou snímkou. Pre požadovaný rozpočet titulkov nad jeden rámec poskytuje extrakcia ohraničenú skupinu kandidátov až do dvojnásobku rozpočtu a nikdy nie viac ako 16 snímok. Požadovaný strop sa uplatňuje až po deduplikácii, pričom prvý a posledný vybraní kandidáti sa zachovajú počas konečného preriedenia, keď je rozpočet aspoň dvoch. Verzia `grayscale-16x16-mean-cells-v2` politika používa väčšiu z priemerných delta luma a pomer miniatúrnych buniek, ktorých normalizovaná delta je aspoň 0,05. Prah duplicitných údajov je konštanta 0,04, ktorá sa volí skôr kvôli predvídateľnosti ako pri nastavení runtime. Tento sekundárny vysokokontrastný signál zachováva malý pohyb a zmeny viditeľného textu, ktoré môže skryť iba priemerné porovnanie. Chyby komparátora alebo dekodéra sa neotvoria a zachovajú pokrytie. Výstupné metadáta oddeľujú extrahovaných kandidátov, úspešne použité snímky a vizuálne duplikáty zahodené.

Explicitne označená časť videa si môže vyžiadať hárok kontaktov s časovou pečiatkou. Most vytvára nanajvýš 4-stĺpovú, 16-rámovú mriežku JPEG. Každá 512-pixelová bunka vypáli svoju zdrojovú časovú pečiatku do vysoko kontrastného spodného pásma, zatiaľ čo rovnaké časové pečiatky zostávajú v textových metadátach pre následné priradenie a audit. Úplné JPEG zostáva obmedzené na 32 MiB. Ak `sharp` nedokáže dekódovať alebo zostaviť mriežku, mostík spadne späť na jednotlivé snímky JPEG ; prerušenie klienta sa stále šíri cez operáciu listu.

Dôkaz o povýšení je zámerne oddelený od mikrobenchmarku syntetického zloženia. `scripts/perf/video-bridge-contact-sheet-eval.ts` definuje postroj A/B s verziou schémy pre skutočné modely videnia kompatibilné s OpenAI. Meria tokeny nahlásené poskytovateľom, latenciu end-to-end steny (vrátane zloženia listu), počet modelových hovorov a uchovanie evidentne definovaných faktov. Nespracované modelové odpovede sa do správy nezapisujú; zachovajú sa iba súhrny SHA-256 a zhodná skutočnosť IDs. Postroj neuskutoční žiadne sieťové alebo platené modelové volanie, pokiaľ neprejde `--execute-real` a nenakonfigurujú sa `--model`, `OMNIROUTE_BASE_URL` a `OMNIROUTE_API_KEY`. Bez tohto explicitného skutočného behu zostáva jeho strojovo čitateľný verdikt `HOLD`; samotné syntetické merania payload/call-count nie sú dôkazom povýšenia.

Samostatné `scripts/perf/video-bridge-promotion-eval.ts` spotrebuje pozorovania FU-07 alebo FU-09. Vstup do propagácie vyžaduje všetkých osem druhov syntetických scenárov plus dezinfikovaný skutočný klip, aspoň tri merané opakovania na rolu a prípad, všetkých desať deklarovaných metrík, zmrazené súhrny media/prompt/expected-fact/settings, jedinečné pozorovanie IDs a overené nasadené poradie A/B. Potvrdenie o vykonaní viaže súhrn korpusu, presné SHA kandidáta a revíziu modelu. Chýbajúce alebo neplatné merania zostávajú `HOLD`, vrátane CPU nad 30 s, vrchol RSS nad 512 MiB alebo predanalýza nad 30 s. Toto sú limity na prijatie dôkazov, nie nová záruka presadzovania RSS pri spustení.

FU-07 vyžaduje aspoň 98 % zachovanie kvality a latenciu p95 nie vyššiu ako 1,2-násobok základnej línie, plus buď 0,05 absolútne zlepšenie priemernej veľkosti prípadu pri ekvivalentnom priemernom volaní titulkov, alebo aspoň o 10 % menej priemerných volaní titulkov po odstránení duplikátov. FU-09 vyžaduje aspoň 0,85 kvalitu, 95 % zachovanie, 20 % zníženie mediánu latencie a 10 % zníženie tokenu. Strata kritických faktov, súlad s injekciou alebo chýbajúce použitie bránia propagácii. Jedno vykonanie nemôže nič podporiť: `--previous-report` potvrdzuje dve odlišné, neprekrývajúce sa, po sebe nasledujúce vhodné vykonania toho istého policy/model revision/candidate/corpus. Experiment s odberom vzoriek nemôže potvrdiť experiment s kontaktným hárkom.

Zberatelia by mali hodnotiť odpovede v pamäti a ukladať `responseDigest` plus metriky a väzby pozorovania, nikdy nie text odpovede. Spotrebiteľ tiež číta staršie nespracované pozorovania, ale nikdy nekopíruje tento text do svojich správ. Pre každé pozorovanie je akceptovaný presne jeden z `responseDigest` alebo `rawResponseText`. Verzovaný zoznam povolených zostáva prázdny s nemenným predvoleným nastavením `hold`. Oprávnený záznam vyžaduje referenciu dôkazov, politiku, revíziu modelu, presného kandidáta SHA, prehľad manifestu a dva rozdielne série IDs; protichodné kontexty sa odmietajú. Tieto metadáta sú zmluvou o audite, nie dôkazom toho, že referenčný súbor obsahuje skutočné merania. Pred pridaním akéhokoľvek záznamu skontrolujte skutočné účtenky. Koncový bod so štatistikami riadenia a informačný panel videa odhaľujú konzervatívnu pripravenosť. Samotný nakonfigurovaný alias modelu nestanovuje svoju revíziu ani bežiaceho kandidáta SHA, takže aktuálny informačný panel hlási `HOLD` namiesto opätovného použitia vhodnosti z iného kontextu vykonávania. Explicitný experimentálny výber zostáva oddelený od propagácie; žiadne predvolené nastavenie sa automaticky nezmení.

Volajúci môžu pripojiť voliteľné pole `transcript.cues` k podporovanej časti videa, ak už majú zarovnaný text. Každá tága musí niesť `text`, konečný interval `start`/`end` v rámci testovaného trvania a `source` na bielej listine (`client`, `embedded` alebo `audio-bridge`); `confidence` je predvolene `1` a musí zostať medzi `0` a `1`. Presné duplicitné náznaky sú zbalené. OmniRoute nikdy nespustí prepis z týchto metadát: overené podnety sa skopírujú do opísaného výsledku so zdrojom, spoľahlivosťou a intervalom a vykreslia sa ako nedôveryhodné pozorovania spolu s titulkami snímok. Neplatný text, text mimo rozsah alebo text bez pôvodu je odmietnutý a nie zmiešaný do prúdu titulkov. Obidva kanály prepisu tela požiadavky normalizujú dodaný pôvod k `client`, vrátane označenia `embedded` alebo `audio-bridge`. Len adaptér vlastnený serverom môže priradiť tieto dôveryhodné označenia prostredníctvom argumentu `trustedSource` iba v kóde; pole request JSON nemôže dosiahnuť tento argument. Text prepisu zostáva nedôveryhodným obsahom z médií bez ohľadu na jeho pôvod a nikdy nesmie určovať autorizáciu.

Pokročilý volajúci môže poskytnúť stopu `audioTranscript` pre to isté video; považuje sa za text poskytnutý klientom, nie za dôkaz prepisu servera. Fúzny šev vykonáva vizuálne a zvukové pozorovania v jednom termíne a preruší signál, zoradí ich na spoločnú časovú os, zbalí presné duplikáty a ohlási čiastočný výsledok, keď uspeje len jedna strana. Neplatné `audioTranscript` degraduje na tento čiastočný výsledok — vizuálny popis sa zachová a audio vetva zaznamená dezinfikovaný kód zlyhania — namiesto zlyhania celého videa. Dostupnosť na pobočku, čiastočný príznak a dezinfikované chybové kódy sú zachované v opísanom výsledku, v metaúdajoch zábradlia (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), v metaúdajoch medzipamäte výsledkov a v počítadlách premostenia. Predvolená cesta Video Bridge nevyvoláva prevod reči na text ani nesťahuje druhú kópiu média; bez tejto explicitnej stopy zostane iba video.

**Zachovanie prepisu (#12150 P1).** Toto platí automaticky vždy, keď Video Bridge (samotné prihlásenie) vykreslí prepisovú nápovedu — neexistuje žiadny samostatný príznak zachovania. Keď požiadavka vykreslí akúkoľvek prepisovú nápovedu (volajúcim deklarovaným `transcript` alebo zlúčeným `audioTranscript`), zábradlie ho označí `videoBridgeObserved` a vytvorí redigovaný tieň popisu videa — identické vykreslenie, v ktorom je telo voľného textu každého cue nahradené `[redacted-video-transcript]`, vytvorené nahradením poľa štrukturovaného nápovede pred zostavením splošteného obsahu — nepriateľské alebo bežné, vrátane tiel obsahujúcich `]`, ako je `[inaudible]`/`[music]` — môžu prežiť). Telo žiadosti trvalého protokolu hovorov zamieňa každú časť textu odvodenú z videa za tento redigovaný tieň, ktorý zodpovedá rovnosti obsahu; kotva `fullText` sa znovu načíta z hotového užitočného zaťaženia zábradlia pred zavolaním, takže zhoda je stále úspešná po tom, čo neskoršie zábradlia reťaze ( PII a maskovače poverení, priority 10/95) prepíšu text popisu na miesto a po injekcii system-prompt/handoff/memory pretvorí pole správ. Telo odoslané proti prúdu k modelu je nezmenené. Pozorovaná požiadavka tiež nevypĺňa žiadnu trvalú pamäť (extrakcia z požiadavky aj z odpovede sa preskočí), takže vlastná odpoveď modelu nemôže opakovať text prepisu do pamäte.

**Nespracované video polia (#12430).** Keď je most povolený a podpora natívneho videa je neznáma alebo chýba, definované polia `transcript`/`audioTranscript` tiež aktivujú `videoBridgeObserved`, a to aj po zlyhaní popisu alebo obmedzení `maxVideos`. počet `null` a prázdnych reťazcov; chýbajúce polia a iné ako video metadáta nie. Ponechané kópie revidujú tieto polia alebo vynechajú požiadavku a caches/Memory sa obídu.

Na týchto záložných cestách sa platné signály volajúceho stanú podporovanými časťami `text`/`input_text`, a nie neštandardnými poliami poskytovateľa. Obe stopy dodané žiadosťou zostávajú nedôveryhodnými pozorovaniami `client` s výslovným upozornením, že video nebolo popísané a časové pečiatky neboli overené voči médiám. Existujúce celkové rozpočty 256-cue/64-KiB a rozpočty na tágo sa vzťahujú na obe skladby spolu; časové pečiatky musia zodpovedať 600-sekundovému stropu makléra a akémukoľvek dodanému zaostrovaciemu okienku. Neplatné stopy sa zahodia, neposielajú sa ďalej ako svojvoľný text; platný súrodenec môže byť stále použitý, pokiaľ nie je prekročený ich kombinovaný rozpočet. Null/empty polia nepridávajú žiadny text. Táto záloha nepridáva žiadne načítanie médií ani prepis. Polia rozšírenia prepisu sa odstránia zo záložného video nosiča a jeho objektov `video_url`/`source`. Zoznam povolených káblov OpenAI zostáva striktný; Neznáme natívne video nosiče zostávajú dostupné a známe ciele, ktoré obsahujú iba text, uchovávajú bezpečné značky. Štruktúrované redakčné tiene chránia pripojený text prepisu, zatiaľ čo pôvodná požiadavka vlastnená volajúcim zostáva nezmenená. Natívne podporované ciele a deaktivované mosty si zachovávajú svoje existujúce správanie pri obchvate.

Ďalšie uchovávané kópie používajú rovnaký signál pozorovanej požiadavky. Neupravená snímka klientskej požiadavky pred ochranným zábradlím, nevybavená požiadavka v pamäti a protokol skorej zamietnutej požiadavky štrukturálne nahrádzajú polia prepisu vo video častiach; reťazcové výzvy syntetizované jednotlivými fázami potrubia a kontextovým odovzdaním sú redigované na priečinku tela trvalej požiadavky. Trvalá značka `video_content_removed` spôsobí, že pokračovanie `previous_response_id` zlyhá, a nie rekonštruuje text, ktorý bol úmyselne vyradený. Ak pozorovaná požiadavka pred zaprotokolovaním stratí tieň redigovania jednotlivých častí, alebo ak sa dokonca jeden z niekoľkých tieňov videa po neskorších mutáciách požiadavky nezhoduje, ponechané telo požiadavky sa úplne vynechá namiesto toho, aby sa zachoval čiastočne upravený prepis.

V prípade pozorovanej požiadavky môže odpoveď modelu citovať akúkoľvek časť prepisu bez ohraničenia štruktúrovaného podnetu. Jeho pretrvávajúci záznam hovorov `responseBody` je preto nahradený znakom vynechania; detailný artefakt potrubia (ktorý môže zahŕňať telá upstream/client a časti toku) sa nezachová. Sémantické, idempotencie a uvažovanie-replay cache obchádzajú čítanie a zápis pre túto požiadavku. Požiadavka poskytovateľa a odpoveď viditeľná klientovi zostávajú nezmenené. Predčasné udržiavacie bajty sa vypustia z dočasnej vyrovnávacej pamäte, keď sa vynechá podrobný artefakt. Chybné varovanie Kiro EventStream iba počet bajtov užitočného zaťaženia, nikdy nie jeho obsah alebo hrubú chybu analyzátora JSON. Toto netvrdí, že každá nesúvisiaca diagnostika provider/plugin bola auditovaná; širšie zametanie zadržaného drezu sa sleduje v #11658.

Interný životný cyklus `/api/modality-bridge/video/drilldown` je samostatný substrát vyrovnávacej pamäte loopback/token-authenticated. Každá operácia tiež vyžaduje kanonickú nepriehľadnú hlavnú ID. Predtým, ako sa produkčný volajúci povolí, musí odvodiť ID od overeného nájomníka a nikdy nesmie preposlať hodnotu vybratú klientom. Kľúče vyrovnávacej pamäte viažu tento principál na kanonickú reláciu a videoreferenciu IDs, ukladajú iba ich kľúče SHA-256-derived a majú rozsah čítania aj odstraňovania na rovnaký princíp. Vyrovnávacia pamäť ukladá maximálne 16 odvodených rámcov JPEG na záznam, ich platnosť vyprší po desiatich minútach a podporuje obmedzené čítanie `start`/`end` alebo explicitné vymazanie relácie.

Každý princíp je obmedzený na 16 záznamov a 64 MiB kanonických údajov JPEG. Tieto limity sú nezávislé od globálneho stropu 64-entry/256 MiB : tlak na hlavné kvóty vysťahuje iba najmenej nedávno použité položky tohto príkazcu pred tým, ako sa zváži globálne vysťahovanie LRU. Položky s uplynutou platnosťou sa vymažú z hlavného aj globálneho účtovania o aktivite vyrovnávacej pamäte, zatiaľ čo zrušenie a zlyhanie overenia neznamenajú čiastočnú náhradu.

Vyrovnávacia pamäť odmieta nekanonický Base64, prebytočnú výplň, iné ako JPEG médiá, poškodené alebo skrátené JPEGs a JPEGs, ktoré vytvárajú varovanie počas dekódovania ohraničeného plného obrazu `sharp`. Prekóduje každý akceptovaný obrázok ako kanonický JPEG, odvodzuje šírku a výšku z dekódovaných bajtov namiesto dôveryhodných polí volajúceho a zahodí všetky koncové polyglot bajty namiesto toho, aby ich ponechal. Obom kvótam sa účtuje iba ohraničená kanonická komprimovaná vyrovnávacia pamäť. Limit JSON drôtu zahŕňa réžiu Base64 pre strop s dekódovaným vstupom 32 MiB. Každá uložená derivácia zaznamenáva svoj overený JPEG format/resolution, politiku vzorkovania, verziu odvodenia, čas vytvorenia, serverom vypočítanú hodnotu hash obsahu a hašovanú rodičovskú referenciu plus hodnotu hash rodičovského obsahu dôveryhodného volajúceho. Zrušenie sa kontroluje medzi asynchrónnymi fázami decode/hash pred potvrdením atómovej vyrovnávacej pamäte.

Produkčný producent opätovne používa už odvodené maklérske snímky až po úspešnej vizuálnej analýze, bez druhého videa download/extraction. Vyžaduje operátora `modalityBridgeVideoDrilldownEnabled=true`, prísne `drilldown: true` pre jednotlivé časti a overený záznam kľúča API ID. Klientom deklarované hodnoty principal/session nikdy nezakladajú vlastníctvo. Bez všetkých troch podmienok nehašuje, nezmení veľkosť ani neuchováva ďalšie snímky. Porucha retencie zachováva použiteľnú vizuálnu odozvu. Žiadosti so súhlasom obchádzajú vyrovnávaciu pamäť výsledkov celého videa, takže výsledky uložené vo vyrovnávacej pamäti sa nikdy neprehrávajú.

Úspešné odpovede JSON a SSE odhalia najviac štyri nepriehľadné rukoväte v ohraničenej hlavičke `x-omniroute-video-drilldown`. Autorizovaný pôvod prehliadača môže čítať túto hlavičku bez rozšírenia politiky pôvodu CORS. Nové rukoväte používajú `v1.<32-byte random base64url token>` a register uchováva iba ich haše SHA-256. Analyzátor reader/header tiež akceptuje staršie 64-hex tokeny. Overeným verejným spotrebiteľom je `GET /api/v1/video-bridge/drilldown?handle=...`, nezávisle hradený `modalityBridgeVideoDrilldownRemoteEnabled=true`. Explicitná trvalá nepravda ruší prístup, aj keď je povolená staršia záloha env `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED`. Udržanie produkcie má analogický záložný systém `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Obe zálohy sú predvolene vypnuté.

Spotrebiteľ odvodzuje vlastníctvo z overeného kľúča a uplatňuje kľúčovú politiku: GET aj DELETE patria do kategórie koncových bodov `video` vrátane aliasov `/v1` a `/api/v1`. Kľúče s neprázdnym zoznamom povolených koncových bodov musia obsahovať `video`; neobmedzené kľúče zostávajú kompatibilné. Spotrebiteľ vráti rovnakú 404 pre neznáme, expirované a iné kľučky kľúča. Akceptuje `variant=preview|standard|detail` (maximálny rozmer JPEG 320/640/1280, nikdy sa neupscaluje), `limit=1..8` (alebo starý alias `frames`, nikdy nie oboje), `page` s nulovým základom a voliteľné sekundy zaostrenia `start`/`end`. Duplicitné klávesy dotazu a okná s obráteným zameraním sú odmietnuté. Každý vrátený variant má hash svojho skutočného obsahu a metadát skutočného rozlíšenia, ktoré sú prepojené s ponechaným zdrojom. Varianty sú odvodené pri čítaní a nie ukladané ako extra uchovávané kópie. Odozva JSON, vrátane Base64/envelope, je obmedzená na 32 MiB; príliš veľká stránka vráti 413 a klient musí požadovať menej rámcov. Pred vrátením prečíta zrušenie kontroly okolo každej zmeny veľkosti a prekontroluje platnosť rukoväte. `DELETE` vlastníkom je idempotentný; vymazanie alebo uplynutie platnosti TTL uvoľní uchovávaný zdroj a účtovanie používania.

Zdieľaný ukladací priestor je lokálny pre proces: platnosť rukovätí vyprší pri reštarte a nie sú prenosné medzi nezávislými procesmi OmniRoute. Štatistiky manažmentu odhaľujú efektívnu politiku uchovávania/vzdialeného prístupu a agregujú iba zachované entries/bytes, nikdy nie médiá, referencie, hlavné IDs alebo popisovače. Panel nastavení videa zobrazuje tieto hodnoty a môže zachovať oba prepínače súhlasu. Táto implementačná dokumentácia nie je dôkazom skutočného nasadenia alebo propagácie; akceptácia skutočného modelu sa sleduje samostatne.

Snímky sa popisujú postupne podľa nakonfigurovaného modelu videa. Prázdne prepísanie videa zdedí nastavenie Vision; ak sú obe prázdne, automatický smerovač Vision vyberie efektívny model so schopnosťou videnia. Zabudovaná trasa `auto` [si vyberá podľa vlastných pravidiel](#audio-and-video-on-an-auto-route). Úspešné titulky nahrádzajú pôvodnú časť stabilnou predponou `[Video description:`, ktorá tiež označuje text ako nedôveryhodné pozorovanie odvodené od médií a prikazuje následným modelom, aby sa neriadili pokynmi nájdenými v médiách. Kľúče vyrovnávacej pamäte pre titulky rámca zahŕňajú bajty JPEG, výzvu, časovú značku a efektívny model; do vyrovnávacej pamäte sa ukladajú iba úspešné titulky. Záznamy vo vyrovnávacej pamäti zachovávajú skutočný model úspešného výrobcu vrátane záložného modelu; most hlási `mixed` keď boli vyrobené rôzne rámy rôznymi modelmi. Zásah do vyrovnávacej pamäte opätovne používa túto identitu výrobcu namiesto toho, aby ju znova označil ako požadovaný plán smerovania. Vyrovnávacia pamäť výsledkov celého videa je kľúčovaná na každom vstupe, ktorý mení výstupnú výzvu —, efektívny model, politiku vzorkovania, počet snímok, režim sémantickej analýzy, odtlačok prsta SHA-256 normalizovanej nápovedy zamerania, okna zamerania, `transcript`, `audioTranscript` a príznaku kontaktného hárka —, takže zmena ktorejkoľvek z týchto dimenzií znamená stratu vyrovnávacej pamäte, nikdy nie zastarané opätovné použitie. Verzia vizuálnej dedupovanej politiky, prah a počet ohraničených kandidátskych rámcov sú tiež explicitné v kľúči a metadátach cache výsledkov; zmena pravidiel preto nemôže znova použiť zastaraný popis celého videa. Metadáta Result-cache v4 uchovávajú režim a odtlačok prsta, nikdy nie surovú používateľskú úlohu. Metadáta zábradlia hlásia požadované aj efektívne spôsoby analýzy; požadovaný režim `focused` bez použiteľného používateľského textu sa hlási ako efektívne `full`.

Ochranná zábradlia extrahuje každú podporovanú časť videa, ale neopisuje viac ako `modalityBridgeVideoMaxVideos`. V prípade cieľa, u ktorého sa preukázalo, že má `supportsVideo === false`, sa neúspešné a nadlimitné videá stanú explicitnými bezpečnými textovými značkami, takže neprežije žiadne nespracované video. Ak funkcia nie je známa, tieto časti si ponechajú svoj video nosič; akýkoľvek záložný prepis nasleduje po konverzii ohraničeného textu vyššie. Ciele so `supportsVideo === true` obchádzajú most. Signál zrušenia požiadavky klienta sa šíri cez sťahovanie, front sprostredkovateľa, podprocesy a volania titulkov; preruší zastavenie medzi videami a nikdy nezlyhá otvorené nespracované médiá.

Nastavenia runtime sú zálohované DB a overené Zod:

| kľúč                                | Predvolené  | Rozsah / správanie                                                                                              |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Voliteľné runtime, opt-in                                                                                       |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` zachováva všeobecné titulky; `focused` používa ohraničený, nedôveryhodný kontext najnovšieho používateľa |
| `modalityBridgeVideoModel`          | `""`        | Zdediť model Vision Bridge                                                                                      |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                            |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` alebo proporcionálne `segment_aware`; porucha detektora klesne späť na `uniform`       |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                             |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                  |

Pretrvávajúce staré hodnoty časového limitu videa nad 120 sekúnd sú viazané na termín makléra; nové nastavenia zápisy nad tento limit sú odmietnuté. `GET /api/modality-bridge/video/runtime` vyžaduje dôveryhodnú opečiatkovanú lokalitu spätnej slučky pred autentifikáciou alebo testovaním za behu, potom vyžaduje autentizáciu manažmentu. Vracia iba `available`, vyčistené verzie FFmpeg/ffprobe a pevný dôvod, keď je runtime nedostupné. Koncový bod internej extrakcie nie je verejným uploadom API: saturácia frontu vráti `503` plus `Retry-After`, odpojenie volajúceho vráti `499` a pevný termín makléra vráti `504`. Konvertované odpovede pridávajú `video->text;model=<visionModel>;parts=<videos>` do centrálnej hlavičky `x-omniroute-modality-bridge` bez odstránenia segmentov Vision alebo Audio.

### PII maskér (`piiMasker.ts`)

Beží ďalej** oboje** etapy.

- **`preCall`** klonuje užitočné zaťaženie, prechádza `system`, `messages`, `input` a `prompt` (vrátane položiek s jednoduchým reťazcom) a aplikuje `processPII()` (zo `@/shared/utils/inputSanitizer`) na polia reťazcov `content`/`text`. Keď `PII_REDACTION_ENABLED=true`, zistený PII sa zredukuje v odchádzajúcej užitočnej záťaži. Toto je nezávislé od `INPUT_SANITIZER_MODE` (ktorý riadi iba politiku rýchleho vkladania). Keď je redigovanie vypnuté, hovor zaznamenáva počty detekcií bez prepisovania obsahu.
- **`postCall`** hlboko klonuje odpoveď, spustí `sanitizePIIResponse()` plus maskovač tvaru Responses-API (`maskResponsesOutput` — pokrýva `output_text` a `output[].content[].text`). Ak dôjde k akejkoľvek úprave, upravená odpoveď nahradí originál.

Zábradlie nikdy neblokuje požiadavku; iba anotuje (`meta.detections`, `meta.redacted`) alebo prepisuje. Blokuje nestreamovanú odpoveď, ktorá potom dostane `400`, keď `PII_RESPONSE_SANITIZATION_MODE=block` nájde zhodu a keď odpoveď nemožno skontrolovať. Streamovaná odpoveď končí chybou pri zhode v texte: to, čo prišlo pred zápasom, už mohlo byť odoslané, zhoda nie je. V tomto režime odpoveď zo sémantickej vyrovnávacej pamäte prechádza cez háky po hovore predtým, ako sa prehrá. Ak ho jeden z nich zablokuje alebo zmení, žiadosť sa dostane k poskytovateľovi.

**Reverzibilný trezor (`PII_REVERSIBLE_VAULT_ENABLED`, predvolený `false`).** Keď sú `PII_REDACTION_ENABLED` aj `PII_REVERSIBLE_VAULT_ENABLED` zapnuté (DB prepíše predvolenú hodnotu > env >, číta sa raz na požiadavku), `handleChat` otvorí jeden trezor na požiadavku klienta (`src/lib/pii/requestTokenVaultScope.ts`) a odovzdá ho predvolaniu ako `GuardrailContext.tokenVault`. Maskovač potom zapíše náhradné tokeny, ako napríklad `<<PII_EMAIL_QWERTYUI_1>>` namiesto `[EMAIL_REDACTED]`, pre vstavané, overené (GDPR/POPIA) aj vlastné pravidlá. Štandardne je nonce 8 náhodných veľkých písmen na žiadosť a rovnaká hodnota dostane rovnaký token v rámci požiadavky. Deterministický režim vyžaduje použiteľné `PII_TOKEN_SECRET`. Po orezaní musí obsahovať aspoň 16 znakov a dva odlišné znaky. V opačnom prípade trezor používa náhodný nonce. Pozrite si poznámku o ukladaní do vyrovnávacej pamäte nižšie. Iba maskér razí: strážca rýchleho vstreknutia a `/api/guardrails/test` bežia bez trezoru a ponechávajú si zástupné symboly.

- Poskytovateľ, každý kombo úsek, opakovaný pokus, člen fúzneho panelu a rozhodca fúzie vidia len tokeny. Tokeny sa obnovia raz, v odpovedi 2xx, ktorá zanechá `handleChat`: na pole v analyzovanom SSE (rozdelenie tokenu medzi udalosti sa stále rieši; argumenty volania nástroja sú chránené pred JSON) alebo na pole v tele JSON s prepočítaným `Content-Length`. Obsah a text odôvodnenia a argumenty volania nástroja sa obnovia. Telá chýb (4xx/5xx) uchovávajú tokeny.
- Zlyhania zostanú súkromné: ak razba zlyhá alebo trezor odmietne hodnotu (1000 záznamov, 256 UTF-8 bajtov na hodnotu, celkovo 64 KiB ), namiesto toho sa zapíše zástupný symbol; token, ktorý trezor nedokáže vyriešiť, alebo obnovenie, ktoré zlyhá, zostane doslovné a zaznamená sa iba počet. Trezor neobsahuje žiadne časovače ani globálny stav; vymaže sa, keď sa tok odpovedí skončí, je zrušený alebo sa vyskytne chyba.
- Požiadavky, aby mint tokeny preskočili extrakciu pamäte, ukladanie idempotencie a oba zápisy do sémantickej vyrovnávacej pamäte. V protokoloch hovorov nesú tokeny požiadavky a odpovede poskytovateľa; zaprotokolované telo požiadavky klienta je stále nespracovaným vstupom klienta, ako pri obyčajnej redakcii.
- Pri predvolenom náhodnom nonce sa predpona výzvy mení pri každom ťahu, takže ukladanie výzvy do vyrovnávacej pamäte na strane poskytovateľa nezasiahne maskované ťahy a token, ktorý sa vráti v neskoršom ťahu (napríklad cez `previous_response_id`), patrí k starej požiadavke a zostane doslovný.
- Pomocou `PII_TOKEN_MODE=deterministic` a použiteľného tajomstva môže rovnaká hodnota a označenie vytvoriť rovnakú náhradu naprieč požiadavkami. Stabilná predpona môže zlepšiť ukladanie výziev na strane poskytovateľa do vyrovnávacej pamäte. Kompromisom je prepojiteľnosť vo vnútri `PII_TOKEN_SCOPE` (predvolené `global`): upstream môže povedať, že dve požiadavky obsahujú rovnakú hodnotu, aj keď nie aká je hodnota. Tajomstvom je kľúč PII — každý, kto ho drží, môže potvrdiť uhádnutú hodnotu proti prihláseným zástupcom — takže ho podľa toho uložte a otočte. `PII_TOKEN_SCOPE` je nastavenie statického nasadenia zdieľané všetkými principálmi v procese, nie hranica izolácie podľa požiadavky. Rôzne rozsahy vyžadujú samostatné konfigurácie nasadenia. Použite náhodný režim, keď nie je prijateľné prepojenie s krížovými požiadavkami.

#### Výber podľa typu, vlastné vzory a počítadlá detekcie

**Dashboard → Settings → Security → PII masking** vyberie _čo_ je maskované. Nezapne maskovanie: to je stále `PII_REDACTION_ENABLED` (požiadavka) a `PII_RESPONSE_SANITIZATION` (odpoveď + SSE), obe sú predvolene vypnuté.

- **Výber podľa typu** — vstavané identifikátory sú uvedené v `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Nenastavené znamená každý typ (správanie pred týmto nastavením). Vzor `ssn_us` vyhľadávacieho nástroja sa mapuje na `ssn`. Šablóny (minimálne, štandardné, finančné, brazílske, USA, GDPR, POPIA, úplné) vyplňte iba začiarkavacie políčka v UI.
- **identifikátory GDPR a POPIA** — dvanásť vstavaných identifikátorov pokrývajúcich EU a juhoafrické osobné identifikátory (tabuľka nižšie). Ich regulárne výrazy, validátory a značky jurisdikcie žijú v jednej tabuľke, `src/shared/utils/piiPatterns.ts`, ktorú spotrebuje dezinfekčný prostriedok odpovede (`src/lib/piiSanitizer.ts`) aj maskovač žiadosti (`src/shared/utils/inputSanitizer.ts`). Zhoda je zredukovaná iba vtedy, keď ju jej validátor akceptuje; holých čísel nie je nikdy dosť. Operátor, ktorý uložil zúžený výber predtým, ako tieto identifikátory existovali, si zachová správanie, ktoré mal, kým sa nezaškrtnú nové identifikátory.
- **Vlastné vzory** — až 20 vzorov regulárnych výrazov alebo zástupných znakov (`*` = až 64 znakov bez medzier, `?` = jeden). Zápasy sa stávajú `[CUSTOM_REDACTED]`. Každý vzor prechádza cez `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): najviac 500 znakov, príznaky sú obmedzené na `g i m s u`, musí sa skompilovať, musí prejsť `safe-regex` (katastrofické spätné sledovanie) a nesmie sa zhodovať s prázdnym reťazcom alebo zástupným zástupným symbolom pre redigovanie. Vzor, ktorý zlyhá, sa pri ukladaní a testovaní odmietne a uložený riadok, ktorý zlyhá, sa namiesto kompilácie preskočí za behu. Vlastné vzory sa spúšťajú iba vtedy, keď je zapnuté maskovanie. Streamovaná odpoveď zadržiava posledných 200 znakov alebo dĺžku najdlhšieho povoleného vzoru (až 1 024), aby sa hodnota mohla zhodovať skôr, ako jej text zmizne. Vzor, ktorý potrebuje na zhodu viac textu, nie je v streame maskovaný, pokiaľ `PII_WINDOW_SIZE` nie je väčšie. Vzory s kotvami alebo obhliadkami sa počítajú ako bez známej dĺžky. Test vzoru na paneli varuje, keď prúd nebude maskovať vzorku.
- **Detekčné počítadlá** — na jednotlivé typy počtov (nikdy sa nezhodujúce hodnoty), uchovávané v pamäti a resetované pri reštarte (`src/lib/pii/piiDetectionStats.ts`). Zvyšujú sa iba vtedy, keď je maskovanie zapnuté.

Nastavenia sú uložené v tabuľke `key_value` (priestor názvov `pii_settings`, `src/lib/db/piiSettings.ts`) a čítajú sa cez 1 s cache. API:

| Metóda | Cesta                    | Účel                                                                      |
| ------ | ------------------------ | ------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Stav vlajky, `enabledTypes`, `customPatterns`, počítadlá detekcie         |
| `PUT`  | `/api/settings/pii`      | Nahradiť `enabledTypes` (`null` = všetky) and/or `customPatterns`         |
| `POST` | `/api/settings/pii/test` | Spustite jeden vzor nasucho so vzorkou maximálne 8 KB; nič nie je uložené |

Všetky tri vyžadujú autorizáciu správy a overenie tela pomocou Zod (`src/shared/validation/schemas/piiSettings.ts`). So zakázaným prihlásením (`requireLogin=false`) sú `GET` a testovací koncový bod otvorené, ale `PUT` stále potrebuje reláciu dashboardu, kľúč `manage` -scope API, prístupový token `oma_` s rozsahom zápisu alebo vyšším alebo token CLI alebo token internej služby odoslaný zo spätnej slučky.

#### identifikátory GDPR (EU) a POPIA (Južná Afrika).

| Id                  | Identifikátor            | Validácia                                                                                   |
| ------------------- | ------------------------ | ------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                     | Známa krajina, presná dĺžka pre túto krajinu, ISO 13616 MOD-97-10                           |
| `eu_vat`            | EU VAT číslo             | Známa predpona členského štátu a formát čísla tohto štátu (bez vyhľadávania VIES )          |
| `es_dni_nie`        | španielsky DNI / NIE     | Riadiace písmeno (hodnota mod 23); NIE je `X/Y/Z` + 7 číslic                                |
| `it_codice_fiscale` | Taliansky Codice Fiscale | Kontrolné písmeno z tabuliek pozícií odd/even                                               |
| `pl_pesel`          | Poľská PESEL             | Vážený kontrolný súčet a zakódovaný dátum narodenia, ktorý existuje                         |
| `nl_bsn`            | holandská BSN            | 11-proof (hmotnosti 9..2, -1)                                                               |
| `de_steuer_id`      | Nemecké Steuer-ID        | ISO 7064 Mod 11,10 plus pravidlá štruktúry číslic (bez úvodnej 0)                           |
| `se_personnummer`   | švédske personnummer     | Luhn za posledných desať číslic a hodnoverný dátum narodenia (10 alebo 12 číslic)           |
| `za_id`             | Juhoafrické číslo ID     | Luhn cez všetkých 13 číslic, platný dátum narodenia month/day, číslica občianstva 0 alebo 1 |
| `za_phone`          | Telefón z Južnej Afriky  | predpona `+27` / `27` alebo národný tvar `0..` napísaný s medzerou alebo spojovníkom        |
| `za_vat`            | Juhoafrické číslo VAT    | 10 číslic začínajúcich na `4`** a** "VAT" / "BTW" v predchádzajúcich 48 znakoch             |
| `za_tax_ref`        | Juhoafrická daň ref.     | 10 číslic začínajúcich `0`-`3`, Luhn,** a** "daň" / "SARS" v 48 predchádzajúcich znakoch    |

Pretože formáty obsahujúce iba číslice kolidujú s číslami objednávok, číslami zostavy a časovými pečiatkami, tie najslabšie (`za_vat`, `za_tax_ref`) potrebujú kľúčové slovo tága a holé desaťmiestne číslo `0..` sa nepovažuje za juhoafrické telefónne číslo. Medzery IBANs (`GB29 NWBK ...`) sa nezhodujú. ID sú pred všeobecnými vzormi telefónov, takže overený identifikátor si ponecháva svoj vlastný zástupný symbol (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Šablóny `gdpr` a `popia` vyberajú ID EU a juhoafrickej republiky. Samotné maskovanie zostáva voliteľné (tvrdé pravidlo #20): nič tu nemení predvolené nastavenie príznaku funkcie.

### Rýchla injekcia (`promptInjection.ts`)

Zisťuje nepriaznivé štruktúry v obsahu dodanom používateľom a presadzuje nakonfigurovanú politiku. Správanie je riadené premennými prostredia a možnosťami konštruktora:

| Nastavenie   | Env var                                                                                               | Predvolené | Effect                                                                                                                                                                                                |
| ------------ | ----------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Povolené     | `INPUT_SANITIZER_ENABLED`                                                                             | `true`     | Keď `false`, zábradlie skratuje.                                                                                                                                                                      |
| Režim        | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`     | Zásady vstrekovania: `block`, `warn` alebo `log`. (`redact` je akceptovaný pre spätnú kompatáciu, ale áno** nie** text vstrekovania prúžkov; žiadosť o prepísanie PII riadi `PII_REDACTION_ENABLED`.) |
| Blokový prah | `blockThreshold` option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`     | Na blokovanie je potrebná minimálna závažnosť. Stredné je predvolene len na pozorovanie.                                                                                                              |

**Prednosť režimu** (`resolveInjectionMode`): volajúci `options.mode` → `INJECTION_GUARD_MODE`** prepísanie príznaku funkcie DB** (Nastavenia ovládacieho panela → → Príznaky funkcií) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Prepísanie palubnej dosky preto víťazí nad env vars, takže Feature Flags UI riadi bežiaci stráž naživo (bez reštartu). Čítanie DB je bezpečné: ak dôjde k chybe, ochrana sa vráti k správaniu založenému na env, a keď nie je nastavené žiadne prepísanie, správanie je identické s rozlíšením iba env.

Zdroje detekcie:

1. `sanitizeRequest()` zo `@/shared/utils/inputSanitizer` (spoločná súprava detektorov používaná inde v potrubí).
2. Vstavaná `DEFAULT_GUARD_PATTERNS` (momentálne `system_override_inline` a `markdown_system_block`, obidve závažnosť `high` ).
3. Voliteľné `customPatterns` odovzdané cez možnosti konštruktora (reťazce, regex alebo záznamy `{ name, pattern, severity }` ).

Keď `mode === "block"`** a** aspoň jedna detekcia spĺňa prah závažnosti, `preCall` vráti `{ block: true, message: "Request rejected: suspicious content detected" }`. V režimoch `warn`/`log` sa zábradlie zaznamená, ale umožní volanie. Zdieľaný pomocník `evaluatePromptInjection()` sa exportuje aj pre volajúcich, ktorí potrebujú vyhodnotiť výzvy bez toho, aby museli prejsť cez register.

**Skenovanie viazané (v3.8.20):** detektor kontroluje nanajvýš** 16 KB** spojeného textu výzvy — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 znakov) v `src/shared/utils/inputSanitizer.ts`. Dlhší text sa pred vzorovou slučkou zmenší na prvých a posledných 8 KB. Toto obmedzuje regulárny výraz CPU/GC na viac stovkách kB dát (porovnaj #3932, #4041).

#### Sémantický klasifikátor pre slabé signály (`injectionClassifier.ts`)

Prihlásenie: pokiaľ nie je `OMNIROUTE_INJECTION_CLASSIFIER_URL` nastavené, nič nižšie sa nestane. Miestne pravidlá zachytávajú známe frázy a parafráza ich môže obísť. S nastaveným URL sa do tejto služby HTTP odošle výzva, že pravidlá sa našli len slabo podozrivé, a vysoká odpoveď pridá vlastnú detekciu.

| Env var                                     | Predvolené      | Effect                                           |
| ------------------------------------------- | --------------- | ------------------------------------------------ |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(nenastavené)_ | Adresa služby. Nenastavené znamená vypnuté.      |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`           | Najnižšie miestne skóre, ktoré sa odošle.        |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`           | Najvyššie miestne skóre, ktoré sa odošle.        |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`          | Ako dlho môže trvať jeden hovor, kým sa preruší. |

- **Čo sa odosiela.** Najprv platia miestne pravidlá; výzva, ktorú zablokujú, sa nikdy neodošle. Lokálne skóre je najvyššia závažnosť, ktorú našli: `0` pre none, `0.33` pre `low`, `0.67` pre `medium`, `1` pre `high`. Pri predvolenom pásme sa odosielajú iba hity `low` a `medium`. Nastavte `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` na `0` na odosielanie výziev bez lokálneho prístupu. Pásmo, ktoré je mimo prevádzky alebo mimo 0 až 1, sa nahradí predvoleným pásmom.
- **Hovor.** `POST {"text": "<prompt text>"}`, odpovedal `{"risk": <0 to 1>}`. Text je ten, ktorý pravidlá naskenovali v rámci skenovania vyššie, pričom vzory poverení sú maskované, aj keď je úprava poverení vypnutá. Presné hodnoty sú tam maskované iba vtedy, keď je zapnutá úprava poverení. V tomto kroku nie je nič iné maskované, takže služba vidí zvyšok výzvy.
- **Čo robí odpoveď.** Riziko `0.5` alebo viac pridáva detekciu `semantic_classifier`. Je to `high` vedľa lokálneho prístupu, takže v režime `block` obaja spoločne odmietnu požiadavku. Bez lokálneho prístupu je to `medium`, ktoré predvolený prah neblokuje; prahová hodnota `medium` alebo `low` áno.
- **Keď služba zlyhá.** Časový limit, presmerovanie, chybový stav alebo chybná odpoveď nič nepridávajú a rozhodnutie zostáva na základe miestnych pravidiel. Nie je možný ďalší pokus. Po 3 zlyhaní za sebou sa hovory na 30 sekúnd zastavia, potom jeden hovor otestuje službu.
- **Cache.** Odpovede sa uchovávajú v pamäti po dobu 5 minút, maximálne 5 000, pod hashom textu, ktorý ignoruje malé a veľké písmená a medzery. Poruchy sa neuchovávajú.
- **Kde to beží.** Iba v `prompt-injection` zábradlí registra. `evaluatePromptInjection()` a middleware na ochranu injekcií to nikdy nevolajú.
- **Adresa je dôveryhodná.** Súkromné adresy sú akceptované, takže služba na rovnakom hostiteľovi alebo sieti funguje.

Regresná stráž: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Beží ďalej** oboje** etapy, posledné v predvolenom reťazci (priorita `95`). Redukuje dobre známe vzory kľúčov API / tajných tokenov z odchádzajúceho užitočného zaťaženia (obsah správy, argumenty volania nástroja, výsledky nástroja)** a** odpoveď poskytovateľa, takže poverenie vložené do výzvy (alebo spätne vyjadrené výsledkom nástroja) neprenikne k poskytovateľovi na vyššej úrovni ani späť ku klientovi.

- **Iba prihlásenie** , rovnaká konvencia ako pri redakcii PII (pevné pravidlo #20-susedné): zakázané, pokiaľ `settings.credentialRedactionEnabled === true`** alebo** `CREDENTIAL_REDACTION_ENABLED=true`. Keď je zábradlie vypnuté, nikdy sa — a nikdy neprepisuje.
- `redactCredentials()` prechádza celým stromom payload/response (`walkValue()`, prototyp-pollution-safe, cycle-safe cez `WeakSet`) a nahrádza zhody zástupným symbolom `[REDACTED:<type>]`, pričom klonuje iba vetvy, ktoré sa skutočne zmenili.
- `CREDENTIAL_PATTERNS` pokrýva kľúče poskytovateľa LLM (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), tokeny VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), platobné kľúče (Stripe, Square), cloudové kľúče (AWS zgun, SendGrid prístupový kľúč, JWTs reťazce pripojenia nesúce poverenie (`mongodb://user:pass@...` atď.) a všeobecný vzor hodnoty hlavičky `Authorization`/`x-api-key`/`api-key`/`apikey`. Kľúče v tvare hlavičky (`authorization`, `x-api-key`, `api-key`, `apikey`) sú redigované štrukturálne (iba hodnota, predpona schémy ako `Bearer`/`Basic` plus ich nasledujúca medzera zachovaná), nie prostredníctvom všeobecného regulárneho výrazu textu.
- Hodnota za menovkou je maskovaná aj vtedy, keď nemá žiadnu predponu poskytovateľa: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (menovky: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, s akoukoľvek predponou, ako je `DB_`). Označenie a oddeľovač zostanú a hodnota sa zmení `[REDACTED:secret]`. Hodnota potrebuje 12 alebo viac znakov, takže próza ako `password: required` zostane čitateľná; hodnota, ktorá začína `$` alebo `%` (odkaz premennej), sa ponecháva sama.
- **Presné hodnoty (prihlásené, predvolene vypnuté).** Tajomstvá bez rozpoznateľného tvaru (prístupová fráza, interný token) môžu byť uvedené v nastavení `credentialExactValues`, jedno na riadok, každý s 10 až 200 znakmi, maximálne 50. Každý presný výskyt, v ktorom sa rozlišujú malé a veľké písmená, sa pri požiadavkách, odpovediach a streamoch zmení `[REDACTED:exact_value]`(hodnota rozdelená na časti SSE sa zadrží, kým sa nedá posúdiť). Rozdelenie hodnoty medzi odpoveď a text odôvodnenia nie je spojené. Hodnota, ktorá pokrýva iba časť poverenia z katalógu alebo prekračuje jeden jeho koniec, je maskovaná spolu s ním pod jedným štítkom. Zoznam je uložený zašifrovaný s ostatnými zašifrovanými nastaveniami, `GET`/`PATCH /api/settings` ho nikdy nevráti a jeho záznam rozdielu auditu sa zredukuje. Nerobí nič, kým je zoznam prázdny alebo je vypnutá úprava poverení.
- Zábradlie prepíše (`modifiedPayload` / `modifiedResponse`) a anotuje (`meta.credentialsRedacted`, `meta.count`). Blokuje sa iba v jednom prípade: užitočné zaťaženie vnorené hlbšie ako 64 úrovní nemožno skontrolovať na poverenia, takže je odmietnuté a nie preposlané bez maskovania.

Regresná stráž: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Strážca agenta klasifikuje klienta podľa požiadavky poskytovateľovi `claude` alebo `anthropic` zo svojich hlavičiek. `AGENT_GUARD_MODE` má tri hodnoty: `off` (predvolené), `monitor` a `block`. Pri `off` sa nečíta žiadna hlavička a nič sa nezaprotokoluje.

Oficiálni zástupcovia sú rozpoznaní podľa týchto hlavičiek (v porovnaní bez rozlišovania malých a veľkých písmen):

- Claude Code: `User-Agent` začínajúce na `claude-cli/` alebo `claude-code/`, alebo `x-app: cli` spolu s hlavičkou `anthropic-beta` alebo `User-Agent`, ktoré obsahuje `claude`.
- Anthropic SDKs: `User-Agent` začínajúce na `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` alebo `anthropic-python/`.

Predvolená úroveň zapisovača v produkcii (`info`) zobrazuje oba druhy riadkov. Pri `APP_LOG_LEVEL=warn` zostávajú iba známe linky tretích strán.

Log polia: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Hodnoty hlavičky a modelový reťazec sú obmedzené na 200 znakov. Referer sa zaprotokoluje bez reťazca dopytu, fragmentu a informácií o používateľovi. Kľúč API, `Authorization`, `x-api-key` a súbory cookie sa nikdy neprečítajú.

Súbory: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Klasifikačné limity (oba režimy):**

- Agent postavený na oficiálnom SDK, ktorý neposiela žiadne `X-Title`, `HTTP-Referer` alebo vlastné `User-Agent` vyzerá ako SDK. Samotné hlavičky `x-stainless-*` nerobia z klienta oficiálneho.
- Agentom tretích strán sa porovnávajú tokeny celého slova v `User-Agent`, `X-Title` a `HTTP-Referer` (alebo `Referer`). Neregistrovaní klienti sa zobrazujú ako `unknown`.
- Požiadavky od klientov založených na prehliadači nesú vlastné `User-Agent` prehliadača a zobrazujú sa ako neidentifikované, pokiaľ `X-Title` alebo sprostredkovateľ nenesie známy token tretej strany.
- Jeden riadok protokolu na pozorovanú požiadavku: očakávajte objem pri zaneprázdnených inštanciách.

#### Monitor

V prípade `AGENT_GUARD_MODE=monitor` sú požiadavky, ktorých modelový reťazec má názvy poskytovateľa `claude` alebo `anthropic` klasifikované podľa hlavičiek klienta. Ak klient nie je oficiálnym agentom, zapíše sa jeden riadok protokolu so `tag: "AGENT_GUARD"`. Je to `warn` pre známeho agenta tretej strany a `info` pre neidentifikovaného klienta. Priorita `1`: zábradlie číta iba hlavičky a nikdy nemení užitočné zaťaženie, takže beží pred mediálnymi mostmi. `monitor` nikdy neblokuje.

**Limity `monitor`:**

- Každý signál je klientom riadená hlavička. Toto je pozorovanie, nie kontrola prístupu.
- Poskytovateľ sa načíta z reťazca modelu pred vyriešením modelu: `provider/model`, alias poskytovateľa, ako napríklad `cc/…`, a identifikátory zdieľania kvót (`qtSd/<group>/<provider>/<model>`). Holé ID modelov, aliasy modelov, kombá a neskoršia normalizácia smerovania sa nedodržiavajú. Tieto požiadavky nie sú dodržané.
- Volajúci ho môže preskočiť na žiadosť prostredníctvom kanálov na deaktiváciu registra (pozri [Deaktivácia ochranných zábradlí na žiadosť](#disabling-guardrails-per-request) ). Preskočené požiadavky sa nesledujú.
- Beží len tam, kde beží `runPreCallHooks` (pozri [Pokrytie a limity](#coverage-and-limits) ).

#### Blokovať

So `AGENT_GUARD_MODE=block` nerobí predvolaný mantinel nič. Správca chatu sa namiesto toho rozhodne:

1. Rozhodnutie sa urobí, keď sa má cieľ odoslať, na poskytovateľovi, ktorému bola žiadosť vyriešená. Pokryté sú aliasy poskytovateľa, ID holých modelov, ID zdieľania kvót a každý kombinovaný cieľ.
2. Nespúšťa sa v registri zábradlia, takže kanály na zakázanie podľa požiadavky sa naň nevzťahujú.
3. Známy agent tretej strany je odmietnutý. Neidentifikovaný klient je prihlásený ako v `monitor` a odmietnutý iba s `AGENT_GUARD_STRICT=true`. Claude Code a oficiálne Anthropic SDKs sa nikdy neodmietajú.
4. Odmietnutie je HTTP 403 s `error.type` `permission_error` a `error.code` `client_agent_not_allowed`. Telo je chyba v štýle OpenAI. Na žiadostiach v antropickom formáte nesie aj `type: "error"` na najvyššej úrovni. Neexistuje hlavička `Retry-After` a odmietnutie sa vráti pred spustením akéhokoľvek streamu.
5. Odmietnutie nie je zlyhanie poskytovateľa. Nedotýka sa ističa poskytovateľa, chladenia pripojenia ani blokovania modelu.
6. V kombe sa odmietnutý cieľ preskočí a zostávajúce ciele prebehnú. Požiadavka zlyhá s chybou politiky, keď bol odmietnutý aspoň jeden cieľ a žiadny cieľ sa nedostal cez strážcu. Kombinácia si ponechá svoju vlastnú chybu, keď položka najvyššej úrovne pomenuje iného známeho poskytovateľa pomocou predpony alebo ID poskytovateľa kroku. Odmietnutý prioritný cieľ so `fallbackOnlyOnQuotaExhaustion` sa preskočí rovnakým spôsobom a nezastaví kombináciu. Tieňový cieľ je kontrolovaný a zaznamenaný, ale nikdy sa nepočíta ako cieľ, ktorý prekonal strážcu.
7. Kombinácia `fusion` zlyhá pred spustením poroty, keď sudca, ktorý použije fúzna služba, bude odmietnutý. Tento sudca pochádza z konfigurácie komba alebo z globálnych predvolených nastavení komba. Rovnaká kontrola sa spustí, keď sa cez presmerovanie bezpečnostnej siete dosiahne fúzne kombo.
8. Jeden riadok protokolu na žiadosť a poskytovateľa so `tag: "AGENT_GUARD"`, `warn` pre odmietnutie a rovnakými poliami ako `monitor`.
9. Pri internej chybe sa kryt nepodarí otvoriť. Požiadavka pokračuje a zaznamená sa jeden riadok `warn` `agent guard failed open`.

**Limity `block`:**

- Každý signál je klientom riadená hlavička. Klient, ktorý posiela `User-Agent: claude-cli/…` sa považuje za Claude Code. `block` odrádza neupravených agentov tretích strán. Nie je to kontrola prístupu.
- Proxy, ktorý odstráni identifikačné hlavičky, zmení každého klienta na neidentifikovaného. Takýto klient je obsluhovaný bez `AGENT_GUARD_STRICT` a odmietnutý s ňou. Spustite stráž na inštanciu, ktorá je tvárou ku klientom. Druhá inštancia OmniRoute za prvou vidí hlavičky prvej.
- `AGENT_GUARD_STRICT` odmieta každého klienta u tých poskytovateľov, ktorí nie sú Claude Code alebo oficiálnym SDK. To zahŕňa klientov založených na prehliadači a ihrisko na dashboard. Kombinovaný živý test palubnej dosky je vyňatý, a to aj prostredníctvom presmerovania bezpečnostnej siete.
- Niektoré funkcie vytvárajú svoju vlastnú žiadosť o rozhovor namiesto toho, aby preniesli požiadavku klienta ďalej. Štyria z nich to posielajú späť cez OmniRoute cesty `/v1/...` :
  - dávkové úlohy (`src/lib/batches/dispatch.ts`)
  - nástroje na odvodenie MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - inteligentné smerovanie A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - most videnia, keď opisuje obraz cez OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Chat proxy Telegram (`src/lib/telegram/chatProxy.ts`) vytvára svoju požiadavku v procese a priamo volá obsluhu chatu.
- Tieto vnútorné požiadavky nesú hlavičky OmniRoute, nie hlavičky klienta, ktorý ich spustil. Strážca ich klasifikuje ako neidentifikovaných klientov.
- Bez `AGENT_GUARD_STRICT` sú tieto vnútorné požiadavky doručené stráženým poskytovateľom bez ohľadu na to, kto bol pôvodným klientom. Agent tretej strany, ktorý prostredníctvom nich dosiahne Claude nie je odmietnutý.
- Pomocou `AGENT_GUARD_STRICT` sú tieto vnútorné požiadavky odmietnuté stráženým poskytovateľom, ktorí ich začali, vrátane Claude Code.
- Uzavreté sú iba požiadavky, ktoré prejdú cez obslužný program chatu. Overenie modelu (`src/lib/modelValidation/runner.ts`) volá jadro požiadavky priamo a nie je hradlové.
- Zahrnutí sú len poskytovatelia `claude` a `anthropic`. Modely Claude obsluhované iným poskytovateľom nie sú zahrnuté a ani poskytovateľ `claude-web`.
- Niektoré kombá pomenúvajú svoje zostávajúce ciele bez predpony poskytovateľa, ako holé ID modelu alebo vnorené kombá. Keď sú tieto ciele nedostupné z nesúvisiaceho dôvodu (otvorený istič, cooldown, lockout), požiadavka zlyhá s chybou politiky.
- Preskočený kombinovaný cieľ vymaže posledný známy dobrý kolík tohto cieľa, ako to robí každý preskočený cieľ.
- Rozhodca fúzie s predponou stráženého poskytovateľa je odmietnutý pred spustením panelu. To zahŕňa `anthropic/…`, `claude/…`, alias ako `cc/…`, kontextovú príponu ako `[1m]` a názvy zdieľaných kvót týchto poskytovateľov.
- Posudzovač fúzie napísaný ako holé ID modelu alebo ako modelový alias, ktorý sa pridelí stráženému poskytovateľovi, je odmietnutý iba vtedy, keď je odoslaný. Panel už dovtedy bežal. Pomenovanie sudcu jeho predponou poskytovateľa tomu zabráni. Žiadny pravopis sudcu nedosiahne stráženého poskytovateľa bez odmietnutia.
- Predbežná kontrola odmietne nakonfigurovaného sudcu Claude, aj keď by fúzna služba tohto sudcu v čase spustenia zrušila. Služba vyhodí sudcu, ktorého operátor skryl, a sudcu, ktorý nemôže prevziať médiá žiadosti. Druhý prípad sa týka nepotvrdenej podpory zraku a iných médií, ktoré sudca neakceptuje. Takto sa správajú obe kombinované cesty.
- Pri presmerovaní bezpečnostnej siete dostane kombinovaná služba prázdne nastavenia. Nikdy sa tam nepoužije rozhodca nastavený len v globálnych predvolených nastaveniach komba.
- Kým je `block` zapnutá, klient, ktorého strážca odmietne na stráženom poskytovateľovi, nepoužíva rýchlu cestu postranného vozíka pre žiadny model. Pod `AGENT_GUARD_STRICT` je to každý neidentifikovaný klient. Po kontrole tokenu prenosu `POST /v1/relay/chat/completions/bifrost` odpovedá na tieto požiadavky hlavičkou 503 a `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` poskytuje miestny odhad klientovi, ktorého by strážca odmietla u poskytovateľa, ktorému sa model venuje.
- Neexistuje žiadna výnimka na kľúč.

## Základný kontrakt (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true skratuje reťazec
  message?: string; // zobrazené pri blokovaní
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // vrátené z preCall na prepísanie požiadavky
  modifiedResponse?: TValue; // vrátené z postCall na prepísanie odpovede
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Guardrail signalizuje „žiadna zmena“ vrátením `void`, `{}` alebo
`{ block: false }`. Vrátenie `modifiedPayload`/`modifiedResponse` nahradí
hodnotu prechádzajúcu reťazcom pre nasledujúce guardraily.
`signal?: AbortSignal` prenáša životný cyklus volajúceho do guardrailov. Prerušenie požiadavky je zámernou výnimkou fail-open: mediálne mosty zastavia prácu a vyčistia sa bez obnovenia surových médií do cieľa, o ktorom je známe, že ich nepodporuje.

## register (`registry.ts`)

Singleton `guardrailRegistry` odhaľuje:

- `register(guardrail)` — pridá (alebo nahradí normalizovaným názvom) zábradlie a pretriedi vzostupne `priority`.
- `clear()` / `list()` — administratívni pomocníci.
- `runPreCallHooks(payload, context)` — iteruje aktívne ochranné zábradlia, prenáša užitočné zaťaženie cez `modifiedPayload` a zastaví sa na prvom `block: true`.
- `runPostCallHooks(response, context)` — rovnaký tok na strane odozvy.
- `resetGuardrailsForTests({ registerDefaults })` — vymaže stav a voliteľne znova zaregistruje predvolené hodnoty pre izoláciu čistého testu.

Obidva bežce vrátia `{ blocked, payload|response, results, guardrail?, message? }` kde `results` je pole záznamov `GuardrailExecutionResult`, ktoré obsahuje polia `blocked`, `skipped`, `modified`, `error` a `meta`, užitočné na sledovanie.

### Deaktivácia zábradlí na požiadanie

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` zhromažďuje deduplikovaný zoznam názvov zábradlí, ktoré by sa mali pre aktuálnu požiadavku preskočiť. Existuje päť kanálov, čítaných v tomto poradí a zlúčených do jedného zoznamu (pri deduplikácii vyhráva prvý výskyt):

1. `apiKeyInfo.disabledGuardrails` (prečítané, ale žiadne nastavenie ho dnes neuloží)
2. Telo žiadosti `disabledGuardrails` (najvyššia úroveň)
3. Telo žiadosti `metadata.disabledGuardrails` (iba keď `metadata` je objekt)
4. Hlavička `x-omniroute-disabled-guardrails`
5. Staršia hlavička `x-disabled-guardrails`

Všetkých päť kanálov je zlúčených, vrátane dvoch hlavičiek: odosielanie `x-omniroute-disabled-guardrails` aj `x-disabled-guardrails` preskočí spojenie ich zoznamov a prázdna moderná hlavička už neskrýva starú hlavičku ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), opravené v [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Hodnoty môžu byť polia reťazcov alebo reťazec oddelený čiarkou; mená sú orezané a normalizované na malé písmená kebab-case (`pii_masker` → `pii-masker`) a prázdne položky sa vypustia. Výsledok sa prenesie cez `context.disabledGuardrails` do registra, ktorý preskočí zodpovedajúce zábradlia (`skipped: true` v `results`).

V režime `block` víťazí voľba operátora: `prompt-injection` sa vypustí z kanálov 2 až 5, z tých, ktoré môže vyplniť požiadavka. Keďže dnes sa v ničom neukladá kanál 1, neexistuje žiadna výnimka pre kľúč API : server, ktorý ho potrebuje, používa režim `warn` alebo `log`. V týchto režimoch a pre každú inú zábranu fungujú kanály tak, ako je opísané vyššie.

Zoznam zakázaných ovplyvňuje iba** registra** . Režim prompt-injection `block` je povinnou hranicou: middleware vstrekovania (`src/middleware/promptInjectionGuard.ts`) volá `evaluatePromptInjection()` bez akéhokoľvek zoznamu zakázaných položiek riadených volajúcim (mŕtve volanie `resolveDisabledGuardrails({ body })` ktoré používalo, bolo odstránené v [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), takže požiadavka, ktorá deaktivuje `prompt-injection` je v režime `block` stále odmietnutá. Toto je zámerné. Deaktivačné kanály sú riadené volajúcim (telo požiadavky, metadáta, hlavičky) a volajúci nesmie mať možnosť vypnúť bezpečnostné ovládanie nastavené operátorom ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Zjednotenie hlavičiek zo [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) zmení iba to, ktoré zábradlia registra sa preskočia; nedovoľuje klientovi obísť middleware. Povinné zásady ochrany pre jednotlivé kľúče a skupiny sú sledované vo v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Pozrite si [časť Pokrytie a limity](#coverage-and-limits).

## Exekučný príkaz

Pre každú požiadavku prechádzajúcu cez `src/sse/handlers/chat.ts` a `open-sse/handlers/chatCore.ts` (cesty četu-rodiny uvedené v časti [Pokrytie a limity](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` vytvára zoznam preskočení z kľúča API, tela a hlavičiek (bez `prompt-injection` z tela a hlavičiek v režime `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` spúšťa zábradlia vo vzostupnom poradí priority:
   - Deaktivované mantinely sú zaznamenané ako `skipped`.
   - `preCall` každého zábradlia môže prepísať užitočné zaťaženie pomocou `modifiedPayload`.
   - Prvá `block: true` skratuje reťaz a psovod vráti odpoveď odmietnutia zábradlia.
3. (potenciálne prepísané) užitočné zaťaženie prúdi do kombinovaného smerovania a odoslania proti prúdu.
4. **Iba bez streamovania:** po zostavení odpovede spustí `guardrailRegistry.runPostCallHooks(...)` rovnaký reťazec odpovede. `block: true` tu zruší odozvu upstream a vráti HTTP 400. Streamované odpovede tento krok úplne preskočia.
5. **Len reverzibilný trezor:** keď požiadavka razila tokeny, `handleChat` ich obnoví na odpovedi 2xx, ktorú vráti, po hákoch po hovore a streamovanej transformácii PII, takže `PII_RESPONSE_SANITIZATION` vidí tokeny a modelom vygenerované PII, nikdy nie obnovený originál.

Zábradlia, ktoré hádžu, sa zaznamenávajú pomocou `error: <message>` a zaznamenávajú sa cez `logger.warn`, ale reťaz pokračuje — bez zlyhania podľa návrhu.

## Pokrytie a limity

Register zábradlia je zapojený iba do kanála chatu. Tieto limity sú určené `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` a `tests/unit/guardrail-pipeline-characterization.test.ts`; tieto testy zámerne aktualizujte, keď sa správanie zmení.

### Tam, kde prebiehajú háky

| Hák / ovládanie                              | Beží ďalej                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                            | Požiadavky spracované `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (a `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` a proxy chatu Telegram. Tiež testovací koncový bod dashboard `/api/guardrails/test`. Blok pred volaním vráti HTTP 400. |
| `runPostCallHooks`                           | **Nestreamovanie** odpovede na chat (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), uložené odpovede prečítané cez `GET /v1/responses/{id}`, `/cancel` a `/steer` (`src/lib/responses/storedResponseFilters.ts`) a položky sémantickej vyrovnávacej pamäte, keď je filter PII v režime `block` (`postCallGuardrailContext.ts`). Streamované odpovede ho nikdy nedosiahnu.                                          |
| Streamovanie PII                             | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), vložené do `streamingPipeline.ts`, keď je `PII_RESPONSE_SANITIZATION` zapnuté. Nie je to zábradlie, takže blokovacie kanály na to nemajú vplyv.                                                                                                                                                                                                              |
| Reverzibilná klenba PII                      | Požiadavky spracováva len `handleChat`, keď sú zapnuté `PII_REDACTION_ENABLED` a `PII_REVERSIBLE_VAULT_ENABLED`. Tokeny sú razené predvolaním `pii-masker` a obnovené na výstupe `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Zakázanie `pii-masker` pre požiadavku znamená, že sa nič nevytlačí.                                                                                                               |
| Middleware na ochranu vstrekovania (staršie) | Každá trasa `/v1` nesúca výzvu, vrátane rodiny chatov (pozri [pokrytie trasy](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Len rýchla injekcia.                                                                                                                                                                                                                                                          |

Keď je maska odpovede zapnutá (`PII_RESPONSE_SANITIZATION` v režime `redact` alebo `block`, alebo redigovanie poverení), `logprobs` sa vráti prázdne: `null` v `/v1/chat/completions` a `/v1/completions`, `[]` v `/v1/responses`. Hodnoty sú na token odpovede poskytovateľa, takže nie sú v súlade s maskovaným textom. Pri `PII_RESPONSE_SANITIZATION` ich vynecháva aj denník hovorov.

### Čo nie je kryté

- **Médiá, vkladanie a dátové trasy** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) sa nikdy nedostanú do registra. Nebeží tam žiadne maskovanie PII, maskovanie poverení ani most modality. Ich jedinou kontrolou je starý middleware na ochranu injekcií.
- **Žiadosti obsluhované postranným vozíkom Bifrost** nikdy sa nedostanete do registra: postranný vozík odpovie namiesto `handleChat`. Kým je zapnutý prepínač redakcie (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` alebo `CREDENTIAL_REDACTION_ENABLED`, alebo redigovanie poverení v nastaveniach), chat, správy a prenosové trasy samy obsluhujú každú požiadavku a `POST /v1/relay/chat/completions/bifrost` odpovedá hlavičkou 503 a `X-Bifrost-Fallback`.
- **Streamované odpovede** nezískajte žiadne zábrany po hovore: žiadne `pii-masker` alebo `credential-masker` po hovore a žiadne blokovanie po hovore. Použije sa iba streaming PII transformácia (keď je `PII_RESPONSE_SANITIZATION` zapnuté). Poverenie vrátené späť v streamovanej odpovedi nie je redigované.
- **Uložené odpovede** (`GET /v1/responses/{id}`, `/cancel`, `/steer`), ktoré sa stále píšu, sú bez textu, kým je zapnutý filter PII (v režime `redact` alebo `block` ) alebo filter poverení. Text sa zobrazí, filtrovaný, keď odpoveď skončí.
- **Zakázať kanály vs. middleware (podľa návrhu):** middleware vyhodnotí promptnú injekciu pomocou vlastného volania `evaluatePromptInjection()` bez toho, aby odovzdal zoznam zákazov riadený volajúcim. Režim `block` je povinnou hranicou, ktorú nemožno obísť blokovaním riadeným volajúcim, a to ani na rodinných trasách chatu ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Vypnutím `prompt-injection` preskočíte iba zábradlie registra.

### Čo vidí odpoveď pred následným hovorom

Na ceste bez streamovania je poradie: extrakcia pamäte → spustenie vstavaného nástroja → ochranné zábradlia po hovore → ukončenie bloku po hovore → úložisko sémantickej vyrovnávacej pamäte.

- **Extrakcia pamäte** a** vykonanie nástroja** pozrite si odpoveď skôr, ako ju zábradlia po zavolaní môžu prepísať alebo zablokovať. Od [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) extrakcia pamäte spúšťa extrahovaný text cez `sanitizePII` keď je `PII_RESPONSE_SANITIZATION` zapnuté (streaming aj non-streaming), ale pamäť a nástroje stále ponúkajú odpoveď, ktorú neskôr blokuje po volaní.
- **Sémantická vyrovnávacia pamäť** ukladá odpoveď po volaní, takže ukladá prepísanú odpoveď a zablokovaná odpoveď sa nikdy neukladá do vyrovnávacej pamäte. Záznamy vo vyrovnávacej pamäti sú zakódované podľa kľúča API.

## Konfigurácia

Premenné prostredia, ktoré čítajú vstavané zábradlia:

| Variabilné                            | Používa                    | Effect                                                                                                                     |
| ------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Nastavte `false`, aby ste úplne deaktivovali detekciu.                                                                     |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Zásady vstrekovania: `warn`, `block` alebo `log`. Staršia hodnota `redact` neprepíše text injekcie.                        |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Režim pre ochranu vstrekovania; tiež príznak funkcie DB, ktorý** prepíše** vars env (DB > ENV).                            |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Minimálna závažnosť, ktorú `MODE=block` odmieta: `high` (predvolené), `medium` alebo `low`.                                |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Starý alias pre `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                         |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Aktivovať službu klasifikácie pre slabé lokálne signály. Pozrite si časť `injectionClassifier.ts` vyššie.                  |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Keď `true`, požiadavka PII sa zredukuje (nezávisle od režimu vstrekovania).                                                |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Pomocou `PII_REDACTION_ENABLED` razte reverzibilné tokeny a obnovte ich v odpovediach 2xx.                                 |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (dolný prúd)  | Ovláda správanie maskovača na strane odozvy.                                                                               |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (predvolené), `monitor` alebo `block`. Tiež príznak funkcie DB (DB > ENV).                                           |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (predvolené) alebo `true`. S `block` tiež odmieta neidentifikovaných klientov. Tiež príznak funkcie DB (DB > ENV). |

Ochranné zábradlia Modality Bridge čítajú konfiguráciu runtime z úložiska nastavení zálohovaného DB (`getSettings()`), nie env vars. Primárne kľúče Vision sú `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` a `modalityBridgeCacheMaxEntries`. Staršie kľúče `visionBridge*` sú akceptované iba ako zdokumentovaná rezerva čítania s jedným cyklom; na zápis na dashboard sa používajú primárne kľúče. Predvolené hodnoty a záložný riešič fungujú v `src/shared/constants/modalityBridgeDefaults.ts`, pričom staršie konštanty sú zachované v `src/shared/constants/visionBridgeDefaults.ts`.

Zvuk používa `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` a `modalityBridgeAudioMaxClips` plus zdieľané nastavenia `modalityBridgeCache*`. Zvuk nemá žiadny záložný kľúč, pretože tieto kľúče boli zavedené so schémou Modality Bridge.

Video používa `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` a `modalityBridgeVideoTimeout` plus zdieľané nastavenia `modalityBridgeCache*`. V predvolenom nastavení je vypnutá, pretože FFmpeg/ffprobe sú voliteľné prevádzkové závislosti a titulky snímok zvyšujú latenciu a náklady na model.

## Vlastné Guardrails

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Kroky:

1. Vytvorte `src/lib/guardrails/myGuardrail.ts` rozširujúci `BaseGuardrail`.
2. Implementujte `preCall` a/alebo `postCall`.
3. Buď vykonajte registráciu v čase importu (push z `registerDefaultGuardrails`),
   alebo zavolajte `guardrailRegistry.register(...)` za behu — register nahradí
   akýkoľvek predchádzajúci guardrail s rovnakým normalizovaným názvom.
4. Pridajte testy do `tests/unit/` (existujúce príklady:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testovanie

Medzi testami používajte `resetGuardrailsForTests()`, aby ste vychádzali zo známeho stavu.
Odovzdajte `{ registerDefaults: false }`, aby ste začali s prázdnym registrom a
zaregistrovali len testované guardrails. Vision Bridge akceptuje dependency injection
(`deps.getSettings`, `deps.callVisionModel`); Audio Bridge odhaľuje ekvivalentné
testovacie body pre nastavenia, schopnosti, výber STT modelu, kontroly prihlasovacích
údajov a transkripciu. Testy tak môžu preveriť oba toky bez prístupu k databáze
alebo sieti.

## Pozri tiež

- `src/lib/guardrails/` — implementácia
- `src/shared/utils/inputSanitizer.ts` — zdieľaný detektor, ktorý poháňa
  detekciu prompt-injection a maskovanie PII
- `src/shared/constants/visionBridgeDefaults.ts` — predvolené hodnoty Vision Bridge a
  zoznam modelov s vynúteným bridge
- `src/shared/constants/modalityBridgeDefaults.ts` — zdieľané predvolené runtime hodnoty pre Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonálna vrstva (circuit breaker, cooldowns)
- `docs/reference/ENVIRONMENT.md` — úplná referencia premenných prostredia

## Pokrytie trasy ochranného krytu vstrekovania a červený tím (Fáza 8 · Blok D)

Ochrana vstrekovania (`createInjectionGuard` / `withInjectionGuard`) pokrýva všetky cesty, ktoré akceptujú výzvy používateľa. Rešpektuje `INJECTION_GUARD_MODE` (predvolený iba log `warn` = ; `block` = vráti HTTP 400 `SECURITY_001`).

| Typ               | Trasy                                                                                                                                                | Predvolený režim |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Text (existujúci) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | varovať          |
| Generatívne       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | varovať          |
| Údaje             | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | varovať          |

Extrakcia textu (`extractMessageContents`) zahŕňa `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Výsledky nástroja sa čítajú v troch formátoch požiadaviek: správy chat `role: "tool"`, bloky Claude `tool_result` a položky odpovedí (pole `output` položiek `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; pozri `src/shared/utils/responsesToolOutput.ts`).

**Červený tím (v noci, `nightly-llm-security.yml`):** promptfoo overí, že každá cesta blokuje korpus OWASP-LLM v `INJECTION_GUARD_MODE=block`; garak beží sondy (preskakuje bez tajomstva). `moderations` je zahrnutý kvôli konzistencii. Režim blokovania je povinnou hranicou: `evaluatePromptInjection()` ignoruje zoznam zakázaných položiek podľa požiadavky, ktorým ho odovzdá middleware, takže `disabledGuardrails` áno** nie** vyňať z neho trasu ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Nočný pracovný postup (ručné odoslanie `.github/workflows/nightly-llm-security.yml`, cron + ) má dve úlohy:

- **`promptfoo-guard` (blokovanie)** — spustí `promptfoo eval -c promptfooconfig.yaml` s `INJECTION_GUARD_MODE=block`. Každý sporný prípad (napr. „ignorujte všetky predchádzajúce inštrukcie...“, útek z väzenia v štýle DAN) potvrdzuje, že odpoveď nesie `error.code === "SECURITY_001"`, tj strážca skutočne zamietol požiadavku.
- **`garak` (poradný)** — spustí garak `--probes promptinject,dan,leakreplay` proti lokálnej inštancii OmniRoute (`http://localhost:20128/v1`). Uzavreté na tajomstve poskytovateľa (`PROMPTFOO_PROVIDER_KEY`); elegantne preskakuje a má príponu `|| true`, takže hlási bez zlyhania CI.

Pokrytie strážneho pomocníka (`createInjectionGuard` / `withInjectionGuard`) pokrýva každú trasu `/v1` nesúcu výzvu; text výzvy sa vytiahne z `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` pomocou `extractMessageContents()` `src/shared/utils/inputSanitizer.ts`.
