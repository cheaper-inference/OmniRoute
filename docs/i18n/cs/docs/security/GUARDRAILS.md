# Guardrails (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Zdroj pravdy:** `src/lib/guardrails/`

Ochranné zábradlí prosazuje bezpečnost, politiku a transformace obsahu na hranici mezi OmniRoute a upstream poskytovateli. Každá zábradlí může kontrolovat (a volitelně odmítnout, transformovat nebo anotovat) užitečné zatížení požadavků (`preCall`) a odezvy proti proudu (`postCall`).

Systém je** fail-open** : pokud zábradlí při provádění vyhodí, registr zaznamená chybu a pokračuje s další zábradlí, místo aby požadavek selhal. Blokování je výslovné rozhodnutí (`block: true`), nikdy nehoda. Jedinou výjimkou je přerušený požadavek: když je `signal` volajícího přerušeno, odhazovací zábradlí odmítne běh s hákem místo toho, aby byl přeskočen.

Háčky ano** ne** spustit na každé trase nebo každé reakci. Než se budete spoléhat na zábradlí jako bezpečnostní kontrolu, přečtěte si [Pokrytí a limity](#coverage-and-limits).

## Vestavěné zábradlí

Registr při importu automaticky načte tyto zábradlí v pořadí priority (viz `registry.ts` → `registerDefaultGuardrails()`):

| Přednost | Jméno               | Fáze           | Soubor                    |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`     | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Spustí se čísla s nižší prioritou** první** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Základní model GLM 5.3 a `glm-5.3-{low,high,max}` mají explicitní metadata `supportsVision:false` registry/spec. Varianty GLM 5.3 Flash zůstávají modely pro nativní vidění. Cesta Claude Code `/v1/messages` vstupuje do sdíleného řetězce zábradlí před voláním `handleChat`** před** překlad Claude-to-OpenAI; vnořené obrázky výsledků nástroje `Read` musí být popsány nebo zpracovány předtím, než je překlad zvedne do obsahu OpenAI `image_url` (#17069).

Zachycuje požadavky nesoucí obraz zaměřené na** nevidomé modely** a buď přesměruje celý požadavek na model schopný vidění, nebo nahradí části obrazu textovými popisy vytvořenými konfigurovatelným modelem vidění před voláním proti proudu. To umožňuje poskytovatelům pouze s textem transparentně zpracovávat multimodální užitečné zatížení.

Tok:

1. Přeskočte, pokud cílový model již podporuje vidění (pokud se neobjeví v seznamu nucených mostů `isVisionBridgeForcedModel`).
2. Extrahujte části obrazu pomocí `extractImageParts(messages)` (`visionBridgeHelpers.ts`), který deleguje na** jednotný detektor médií** `detectMediaParts()` v `open-sse/utils/mediaParts.ts` — jediný zdroj pravdy sdílený s kombinovaným filtrem kompatibility. Extrakce je povolena pro tvary `replaceImageParts` které lze zpětně spojit (extrakt ↔ nahrazuje kontrakt): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` a Responses API `input_image`. Odpovídající obrázky vnořené do výstupů nástroje Claude Code `tool_result.content` a Responses jsou také extrahovány a nahrazeny v jejich původních cestách; Tvary pouze pro indikátory jsou kombinovaným filtračním materiálem a nejsou extrahovány. Přeskočte, pokud žádný nebyl nalezen.
3. Vyřešte konfiguraci runtime pomocí `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): nové klíče nastavení `modalityBridge*` win; původní klíče `visionBridge*` zůstávají a** jednocyklový nouzový režim** (okno vrácení). Přeskočit před jakýmkoli průchodem média, když je most deaktivován.
4. Vestavěná trasa `auto` rozhoduje podle pravidel samotné trasy: viz [Obrázky na trase `auto`](#images-on-an-auto-route).
5. U jakéhokoli jiného modelu rozhoduje o přesměrování nebo popisu volič režimu (`modalityBridgeVisionMode`, viz tabulka níže). Přesměrování vrátí `modifiedPayload` pouze s prohozeným `model` plus meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Popište cestu: uzavřete obrázky na `maxImages`, vytvořte výzvu s vědomím úkolu, nahlédněte do mezipaměti popisu, zavolejte model vidění** paralelně** (`Promise.allSettled`) a na jejich místo vložit části textu `[Image N]: <description>`. Selhání popisu poskytuje `null`: nezpracovaný obraz je zachován pro cíle unknown/vision-capable (#4012), ale** potvrzený přímý textový cíl** nebo zero-vision combo získá explicitní textový útržek `(unavailable — no vision-capable provider connected)` pro každý nepopsaný obrázek, včetně částečných chyb a obrázků za limitem description-call (#17069). Stávající nefunkční combo description fallback zůstává na svém místě (#8430).
7. Vraťte `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Volič režimu (`modalityBridgeVisionMode`)

| Režim      | Výchozí | Chování                                                                                                                                                                                                                                                                                              |
| ---------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔       | Starší heuristika, nedotčená (#6640/#7204): nekombinované modely se přesměrují na nejlepší model vidění, pokud původní model již nemá použitelná pověření (pak popište); kombinované cíle vždy popisují.                                                                                             |
| `describe` |         | Vždy popište — že blok přesměrování je úplně přeskočen; vždy odpovídá model zvolený uživatelem.                                                                                                                                                                                                      |
| `reroute`  |         | Vynutit přesměrování: ochrana modelu zachování pověření je vynechána. přesměrování -** cíl** Ochrana pověření stále používá — když neexistuje žádný použitelný cíl vidění, most se zablokuje s jasnou chybou, místo aby popisoval nebo posílal nezpracované obrázky do cíle obsahujícího pouze text. |

Nucené režimy zkrat** před** spustí se automatická heuristika.

#### Obrázky na trase `auto`

Obrázky požadavku na vestavěnou trasu `auto` nebo na alias jednoho se řídí pravidly, kterými se řídí jeho textové požadavky (`src/sse/handlers/chat/autoRouteImages.ts`): účty, které tam klíč API vylučuje, účty a modely, které může klíč použít, `hidePaidModels`, `freeAccessPolicy`, seznamy viditelnosti modelu, `excludeTosAvoid` a nákladová úroveň trasy (`free`, `subscription`, `thrifty`, `cheap` `floor`.

- **Trasa má povolený model, který čte obrázky** (vždy pro `auto/vision`): požadavek si uchovává své obrázky a mohou na něj odpovědět pouze tyto modely, včetně záložních řešení. U vzdáleného obrázku URL se přenosy ve formátu Claude a kód MiniMax třetích stran počítají pouze jako vložené, takže může reagovat záložní řešení s podporou URL. Vlastní Anthropic API přijímá URL.
- **Modely trasy čtou pouze text** , jako v `auto/qwen` s jediným textem Qwen: model vidění, který splňuje stejná pravidla, popisuje obrázky a odpovědi na cestu. Model v `modalityBridgeVisionModel` jde jako první, když to pravidla dovolují, potom modely v `PREFERRED_IMAGE_DESCRIBERS`, poté ostatní poskytovatelé v pořadí trasy a nakonec ostatní modely uvedeného poskytovatele. Na trase s cenovou úrovní jdou bezplatné modely a modely s předplatným hned za nakonfigurovaným. Na modely a účty jsou rozloženy až tři pokusy a každý zůstane na účtu, který si pro něj vyberete. Popisovač nemusí odpovídat kategorii nebo rodině trasy.
- **Žádný povolený model nečte obrázky:** nic jiného je nebere. Požadavek pokračuje beze změny, s meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

režim `describe` popisuje obrázky, i když je trasa dokázala přečíst. Režim `reroute`, `visionBridgeRerouteTextOnly` a obrázek uvnitř výsledku nástroje vytvářejí odpověď na trasu s povolenými modely vidění namísto vlastních. Trasa si zachovává svůj název a spolu s ním i účty a oprávnění, která tam klíč má. V režimu `reroute` trasa bez povoleného modelu vidění odmítne požadavek s HTTP 400.

#### Popište výběr modelu (`visionBridgeDescribers.ts`)

Nakonfigurovaný model (`modalityBridgeVisionModel` nebo výchozí) je volán jako první, když jeho poskytovatel má použitelné připojení. Když žádný nemá, most si vybere model sám: OpenAI a Anthropic nabízejí modely uvedené pro ně v `PREFERRED_IMAGE_DESCRIBERS`, nejdříve od nejlevnějšího a jakýkoli jiný poskytovatel nabízí všechny své modely vidění. Účet OpenAI nebo Anthropic s přístupem k žádnému z uvedených modelů také nabízí všechny své modely vidění. Video snímky následují stejnou volbu. Přesměrování ne, protože tam model odpovídá na celý požadavek.

Když se volání nezdaří, most vyzkouší modely uvedené pro daného poskytovatele a poté druhého uvedeného poskytovatele, pokud je připojen, a zastaví se tam: maximálně tři volání na obrázek. Uvedený model se počítá jako neúspěšný po dvou neúspěšných voláních v řadě; odmítnutý obrázek nebo požadavek, který klient zrušil, se nepočítá. Volání klíče API omezeného na některá spojení se počítají pouze pro tento klíč. Zatímco vše, co uvedený poskytovatel nabízí, selhává, obrázky jdou k jakémukoli jinému připojenému poskytovateli. Poskytovatel, který nepotřebuje žádný účet, jako je místní CLI, získá obraz pouze v případě, že jej připojil operátor nebo pokud není připojen žádný uvedený poskytovatel. Připojení, jehož klíč byl odmítnut, se nepočítá jako připojené. Selhávající model získá své místo zpět, když odpoví, nebo o pět minut později.

#### Rozsah klíče API (`visionBridgeKeyScope.ts`)

Když klíč API volajícího omezuje `allowedConnections`, kvótové fondy (`allowedQuotas`) nebo modely (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), most pouze vybírá přesměrování a popisuje modely, které může klíč použít, u spojení, které může klíč používat. Popisové volání pak vždy prochází samosmyčkou OmniRoute s hlavičkou `x-omniroute-self-loop-key-id`, takže přijímající žádost o chat znovu vynucuje připojení a modelovou politiku tohoto klíče. `enforceApiKeyPolicy()` respektuje tuto hlavičku pouze společně s nositelem vlastní smyčky, takže může pouze zúžit přístup a id, které se nevyřeší, je odmítnuto.

Pokud pro klíč není povolen žádný model vidění, a** potvrzený textový cíl** odmítne žádost o obrázek lokálně s čistým HTTP 400 namísto předávání bajtů obrázku neschopnému upstreamu (#17069). U cílů s neznámou nebo nativní schopností vidění si cesta popisu zachovává své předchozí chování při otevření při selhání (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Požadavky bez klíče a klíče bez těchto omezení mohou používat každý model vidění. Volání popisu libovolného uloženého klíče ve vlastní smyčce také pojmenovává tento klíč: běží s nastavením klíče a jeho použití se počítá pro klíč.

#### Výzva popisu s vědomím úlohy (`modalityBridgeVisionTaskAware`)

Výchozí** věrný** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) připojí text** poslední uživatelská zpráva** (zkráceno na 500 znaků) k základní výzvě popisu, nasměrování popisu k tomu, na co se uživatel skutečně zeptal (vzor codex-vision-proxy) a požádání modelu vidění o přepis viditelného textu. Při vypnutém příznaku — nebo bez uživatelského textu — se základní výzva použije beze změny.

Vlastní požadavek popisující self-loop kompatibilní s OpenAI (`callVisionModelSingle()` v `visionBridgeHelpers.ts`) vždy požaduje `image_url.detail: "high"` — bezpodmínečně, pro každé caller/provider, bez brány na žádný klientský signál. Vzorkování s nízkými detaily snižuje přesnost OCR přesně pro úlohu přepisu textu, kterou tato výzva požaduje, takže samotné volání popisu vždy požaduje vysoké podrobnosti bez ohledu na to, jakou úroveň podrobností použil původní příchozí požadavek. To má vliv pouze na vnitřní tělo požadavku popisu; nemění to, jak OmniRoute předává vlastní `image_url.detail` volajícího na primární požadavek — že výchozí nastavení je aplikováno samostatně a pouze pro detekované klienty OpenCode v `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Větev Anthropic wire-format popisu vlastní smyčky nemá žádné pole `detail` a není ovlivněna žádným výchozím nastavením.

#### Popište omezení výstupu (`modalityBridgeVisionMaxChars`)

| Klíč                           | Výchozí | Rozsah              |
| ------------------------------ | ------- | ------------------- |
| `modalityBridgeVisionMaxChars` | `0`     | `0` nebo 100–50 000 |

`0` (výchozí) znamená** žádná čepice** — popis vrácený `callVisionModel()` je předán beze změn, přičemž se zachová stávající chování. Jakákoli hodnota v rozsahu 100–50 000 zkrátí popis s příponou `…` než se spojí zpět jako `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` v `src/lib/guardrails/visionBridge.ts`). Toto zvyšte u úloh OCR náročných na detaily, kde následný model potřebuje úplný přepis; snižte jej na vázané použití tokenu na modelech chattivého vidění. Pole řídicího panelu žije na panelu Upřesnit na kartě Vision (`modality-bridge-max-chars` v `ModalityBridgeVisionTab.tsx`) a svírá libovolnou hodnotu mezi 1 a 99 až do 100 podlaží, přičemž explicitní `0` zůstává nedotčeno, — `0` je platná hodnota Zod sama o sobě (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), nikoli pouze „nenastavená“ výchozí hodnota.

#### Popis mezipaměti (`modalityBridge/bridgeCache.ts`)

In-memory LRU + TTL cache pro popis výstupů, sdílená v celém procesu. Vision key hashuje serializovanou referenci obrázku, základní výzvu a nakonfigurovaný model mostu. Nezahrnuje výzvu s vědomím úlohy nebo model, který skutečně odpověděl, který se může po nouzovém řešení lišit, takže nezměněný obrázek, který klient znovu odešle později, znovu použije svůj popis. Název modelu bez předpony poskytovatele, který se převádí na konkrétní cíl, používá stejnou sdílenou mezipaměť. Neúspěšné popisy se nikdy neukládají do mezipaměti. Nastavení:

| Klíč                            | Výchozí | Rozsah  |
| ------------------------------- | ------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`  | —       |
| `modalityBridgeCacheTtlMinutes` | `60`    | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`   | 10–5000 |

#### Vzdálená normalizace obrazu (samocyklické načítání describe/base64 )

Když most přivede a** vzdálený** samotný obrázek — Anthropic popisuje samovolné volání a konverzi ve formátu claude-wire base64 (`ensureBase64ImagesForClaudeWire`), obojí přes `fetchRemoteImageAsDataUri()` v `visionBridgeHelpers.ts` — jsou výsledná data URI předána přes `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`), než jsou vložena do požadavku na model vidění. Nadměrné obrázky jsou zmenšeny na a** 2048px dlouhý okraj** (odpovídající omezení velikosti OpenAI/Anthropic již platí na straně serveru), což omezuje upload bytes/latency aniž by se změnilo to, co vidí model vidění. Změna velikosti používá `sharp`, načtený pomocí dynamického importu: na platformě, kde se nedaří načíst její nativní binární soubor, `normalizeDataUri()`** nikdy nehází** — spadne zpět na průchod původních bajtů, takže cesta describe/base64-conversion vždy funguje. Neobrázkové bajty (načtení, které nevrátilo dekódovatelný obrázek) také prochází beze změny. Tato normalizace se vztahuje na obrázky, které most načte pro své vlastní volání — nikdy se nepoužije na nezpracovaný přenosový obsah volajícího, což je v souladu s principem mutace pouze pro opt-in (tvrdé pravidlo #20).

#### Migrace schématu nastavení +

Nové klíče `modalityBridge*` jsou ověřeny Zod v `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, trio `modalityBridgeCache*` a skupina `modalityBridgeAudio*` používaná zvukovým mostem. Migrace `141_modality_bridge_settings.sql` zkopíruje existující starší hodnoty `visionBridge*` do odpovídajících nových klíčů (idempotentní, nikdy nepřepíše hodnotu `modalityBridge*` nastavenou operátorem); starší klíče zůstanou akceptovány jako záložní čtení po dobu jednoho cyklu vydání.

#### Statistiky + hlavičky průhlednosti

Popsat-transformované odpovědi nesou `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (vytvořeno pomocí `buildModalityBridgeHeader()` v `modalityBridge/bridgeStats.ts`, označeno `withModalityBridgeHeader()` v `src/sse/handlers/chatHelpers.ts`). Přesměrované požadavky dostanou** žádný** záhlaví — užitečné zatížení bylo nedotčeno a výměna modelu je již viditelná v poli `model` těla odpovědi.

`GET /api/modality-bridge/stats` (autorizace správy, stejná úroveň jako `GET /api/settings`) vrací čítače `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` pro jednotlivé modality v paměti pro `vision`, `audio` a `video`. `averageLatencyMs` používá jako jmenovatel `latencySamples`, ne všechny pokusy; operace bez časování nevytvoří vzorek nula milisekund. `bridged` zůstává zpětně kompatibilní alias pro úspěšné převody; neúspěšné pokusy jej nezvyšují. Čítače se resetují při restartu procesu podle návrhu (telemetrie, nikoli účtování).

#### Konfigurace palubní desky

Vyhrazená stránka řídicího panelu je `/dashboard/settings/modality-bridge`. Jeho záložky `Vision`, `Audio` a `Video` s adresou URL zachovávají parametry dotazu při přepínání hodnoty `tab`. Karta Vision odhaluje aktivaci, režim, výběr modelu (včetně automatického výchozího nastavení), výzvy s vědomím úlohy, pokročilé limity timeout/image/description-length/cache, čítače doby běhu a hlídaný vzorový požadavek. Karta Audio je také živá: odhaluje aktivaci, výběr modelu pouze STT s funkcí Auto, limity timeout/max-clip, čítače zvuku a test vzorku `input_audio`. Karta Video je funkční: hlásí stav běhového prostředí FFmpeg/ffprobe — jeden ze čtyř explicitních stavů UI (`unknown` když je sonda v letu nebo nemůže dokončit, `restricted` na hostiteli řídicího panelu bez zpětné smyčky, kde je sonda přeskočena na straně klienta, `unavailable` jakmile je sonda prozkoumána a potvrzeno, že chybí, nebo `available` s verzemi FFmpeg/ffprobe ) —, přetrvává limity pro filtrování a výběr modelu enable/model/frame/video/timeout počítadla.

Bývalá karta Vision Bridge v nastavení AI je odkazem kompatibility na novou stránku; již nevlastní druhou kopii formuláře. Poskytovatelé médií také propojují pracovní postupy Image-to-Text a Speech-to-Text s odpovídajícími kartami Modality Bridge, aniž by odstranili stávající hřiště Speech-to-Text.

**Vstupní bypass vlastní smyčky:** když popis směruje hovor přes vlastní smyčku `/v1` OmniRoute(nestandardní model poskytovatele nebo model OpenAI nebo Anthropic bez klíče v prostředí), dílčí požadavek odešle `x-omniroute-admission-bypass: internal` a je autentizován s vyřešeným pověřením vlastní smyčky — místním strážcem `sk_omniroute` v místním režimu nebo operátorem nakonfigurovaným klíčem `ROUTER_API_KEY` `OMNIROUTE_API_KEY` ( `REQUIRE_API_KEY=true` #1350) spustit popis volání. Vynechání je respektováno pouze pro tato přesná pověření, takže externí klienti nemohou použít záhlaví k přeskočení přístupu.

Původní výchozí nastavení žije v `src/shared/constants/visionBridgeDefaults.ts`; nové výchozí hodnoty mode/task-aware/cache a překladač nastavení fungují v `src/shared/constants/modalityBridgeDefaults.ts`. Ochranná zábradlí odhaluje možnost konstruktoru `deps`, takže testy mohou vložit falešné implementace `getSettings` a `callVisionModel`.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Zachycuje požadavky na chat nesoucí zvuk dříve, než dosáhnou cíle, o kterém není známo, že přijímá zvukový vstup. Nikdy nepřesměrovává požadavek na chat: zvukové části jsou přepisovány prostřednictvím stávajícího vícedílného koncového bodu kompatibilního s OpenAI a zvolený model chatu pokračuje s přepisy textu.

Tok:

1. Vyřešte `supportsAudio` až `getResolvedModelCapabilities()`. Vítězí explicitní metadata poskytovatele a registru, poté metadata statického modelu a poté synchronizovaná `modalities_input`. Deklarovaný seznam vstupů bez `audio` je `false`; nezůstává žádný důkaz o způsobilosti `null`. `false` i `null` aktivují konzervativní můstek, zatímco `true` jej obchází.
2. Vyřešte nastavení `modalityBridgeAudio*` a extrahujte spojovatelné zvukové části nejvyšší úrovně z každé zprávy prostřednictvím sdíleného detektoru `detectMediaParts()`. Podporované tvary vodičů jsou OpenAI `input_audio`, `audio_url` a `source.media_type: "audio/*"`. Vnořený zvuk je detekován pro směrování, ale není odstraněn spojovací cestou. Práce je omezena `modalityBridgeAudioMaxClips`; pozdější části zůstávají nedotčeny.
3. U vestavěné trasy `auto` nebo jejího aliasu rozhodují o tom, kdo přepisuje, pravidla trasy: viz [Zvuk a video na trase `auto`](#audio-and-video-on-an-auto-route). U jakéhokoli jiného modelu respektujte nakonfigurované `provider/model` nebo nechte `selectAudioBridgeModel()` projít `AUDIO_TRANSCRIPTION_PROVIDERS` ve stabilním katalogovém pořadí a vyberte první model s použitelným pověřením aktivního poskytovatele.
4. `callAudioTranscription()` převádí zvuk base64/data-URI na vícedílný `file` nebo stahuje vzdálený `audio_url` prostřednictvím pouze veřejného odchozího strážce s připnutím DNS a vazbou 25 MB. Poté POSTs soubor a vybraný model do místní vlastní smyčky `/v1/audio/transcriptions`, ověřené pomocí `resolveSelfLoopBearer()`. Stávající transkripční trasa provádí normální vyhledávání pověření, zpracování cooldown/rate-limit a odeslání poskytovatele.
5. Úspěšné hovory nahrazují své části `[Audio N]: <transcript>`. Volání běží s `Promise.allSettled`: individuální selhání zachová původní zvukovou část (#4012 kontrakt). Pokud každé volání selže a cíl je prokázán `supportsAudio === false`, části se stanou `[Audio N]: (unavailable — no STT provider connected)` (#8430 contract). U neznámého cíle (`null`) zůstane výsledek úplného selhání nedotčen. Osvědčený pouze textový cíl bez použitelného pověření STT obdrží stejný explicitní útržek bez provedení síťového volání.

#### Audio a video na trase `auto`

Přepis zvuku, popis snímků videa a přepis jeho zvukové stopy se řídí stejnými pravidly jako [obrázky na trase `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Zvuk a zvuková stopa:** přepisové modely nahrazují chatové modely trasy. S modelem v `modalityBridgeAudioModel` se používá pouze tento, pokud to pravidla umožňují; pojmenovaný bez poskytovatele, používá se u jakéhokoli poskytovatele, který jej má. Kombinace tam pojmenovaná se nepoužívá. Jinak se zkouší jeden model od každého poskytovatele v pořadí podle katalogu; na trase s cenovou úrovní jsou modely, které nepřidávají žádné náklady, první. Model, který sdílí svůj název s uloženým kombem, je přeskočen, stejně jako účet s vypnutým přepisem. Model skrytý pouze z chatu se stále přepisuje. Až tři pokusy sdílejí `modalityBridgeAudioTimeout` a každý z nich zůstane na zvoleném účtu.
- **Rámy:** modely, které popisují obrázky trasy, je popisují a Video model nahrazuje `modalityBridgeVisionModel`.
- **Žádný povolený model:** nic jiného nepřebírá zvuk ani video, jako když pro to není připojen žádný poskytovatel.

Úspěšné přepisy používají mezipaměť LRU/TTL Modality Bridge pro celý proces. Klávesa kombinuje zvukovou referenci, stabilní označení operace `audio-transcription` a vybraný model STT ; selhání se nikdy neukládají do mezipaměti. Zvukové pokusy aktualizují sdílené čítače `bridged`, `cacheHits`, `failures` a `lastUsedAt`. Transformované odpovědi nesou `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, s modelem, který se přepsal (`mixed` když to udělalo více než jeden); nedotčené požadavky neobdrží segment Audio Bridge.

Nastavení runtime jsou zálohována DB a ověřena Zod:

| Klíč                          | Výchozí | Rozsah           |
| ----------------------------- | ------- | ---------------- |
| `modalityBridgeAudioEnabled`  | `true`  | —                |
| `modalityBridgeAudioModel`    | `""`    | Auto nebo STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000      |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10             |

Sdílená mezipaměť zůstává řízena `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` a `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Zachytí části videa nejvyšší úrovně v Dokončení chatu `messages` a Responses API `input` před voláním cíle bez známé podpory nativního videa. Podporované tvary jsou `input_video`, `video_url`, `video_source`, HTTPS URLs a `data:video/*;base64,...` data URIs. Prosté názvy souborů v textu nejsou považovány za video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) vlastní procházení požadavků, kontrolu capability/policy, agregaci podle požadavků a užitečné zatížení odpovědi. Akvizice — pro práci s videem, mezipaměť celého výsledku, popisující sekvenci snímků (která spojuje jakýkoli zvukový přepis deklarovaný volajícím) a metrics/abort/cleanup — na každý pokus se skrývá za `processVideoPart` v `videoBridgePipeline.ts`, volá se jednou za video část uvnitř smyčky `preCall`. Tento modul také definuje explicitní hranice portu `VideoMediaBrokerPort` (získávání bajtů a extrahování vzorkovaných snímků), `VideoAudioTranscriptionPort` (sloučení zvukového přepisu deklarovaného volajícím se vzorkovanými titulky) a `VideoDrilldownPort` (starší tvar raw-store). Produkční STT a retence rámce jsou složeny kolem popisujícího portu přes `createVideoSttAdapter` a `createVideoDrilldownAdapter`; druhý používá sdílený životní cyklus neprůhledné rukojeti.

The public `/v1` request path never imports or invokes a subprocess. Remote videos are downloaded under a 50 MiB bound; inline base64 videos have a conservative 36 MiB decoded per-video cap so the model/messages/framing envelope can remain inside the public JSON request admission limit of 50 MiB. Inline length and decoded-size estimates are checked before allocation. HTTPS is required on the initial remote URL and every redirect, using the existing public-only outbound guard with DNS pinning. The bytes then cross the exact internal `POST /api/modality-bridge/video/extract` broker boundary. That route is both `LOCAL_ONLY` and `SPAWN_CAPABLE`, accepts only a per-process authenticated, trusted-loopback request, and never accepts a URL, filesystem path, executable, or argument list. The API body-size pipeline and the handler's incremental body reader independently enforce a 50 MiB broker input cap. Its bounded queue runs one extraction at a time, allows four pending jobs, and caps pending input at 100 MiB.

Uvnitř brokera čte `ffprobe` soukromý lokální soubor; pevný formát povolených formátů nezahrnuje formáty playlistů a manifestů. U povolených kontejnerů rodiny MOV zůstávají externí datové odkazy MOV ve výchozím nastavení zakázány a příkaz Fix se k nim nepřihlásí. `ffprobe` i `ffmpeg` používají whitelist protokolu `file` -only, jedno vlákno, pevná pole argumentů, žádný shell a spustitelné soubory vyřešené z `PATH`. Obálky s přiloženými obrázky nejsou kandidáty na přehrávání. Všechny přehrávatelné streamy musí splňovat limity a před deterministickou rezervou s nejnižším indexem je preferován explicitní výchozí stream. Videa jsou omezena na 600 sekund, 8 192 pixelů na rozměr a 33 554 432 zdrojových pixelů. FFmpeg vzorkuje 1–16 snímků středního bodu JPEG, zmenší delší okraj na maximálně 1 024 pixelů bez převzorkování menších vstupů a nikdy nepřijme URL. Vzorkování je standardně `uniform`. Volitelné zásady `scene_aware` a experimental `segment_aware` provádějí jeden další pevný přechod FFmpeg přes již ověřený místní tok, vybírají ohraničená časová razítka scény `showinfo` a deterministicky se vrací ke stejným jednotným středním bodům při selhání detektoru, vypršení časového limitu, chybném výstupu nebo prázdné sadě kandidátů. Režim s ohledem na segmenty přiděluje vzorky středních bodů úměrně ověřeným intervalům scén; důkazy s ohledem na segmenty a nouzové chování jsou podrobně popsány níže. Pevné 16-snímkové omezení se použije po výběru v každé politice. Když má požadavek s ohledem na scénu rozpočet pouze na jeden snímek, použije jednotný střed aktivního okna plného videa nebo zaostření a hlásí `policyEffective: uniform`: jeden vybraný snímek scény nemůže zachovat oba časové konce. Volající může volitelně poskytnout okno s konečným zaměřením (`start`/`end` sekund); hranice jsou uchyceny k trvání média, obrácená nebo neomezená okna jsou odmítnuta a všechny zásady vzorkování se provádějí pouze v rámci normalizovaného intervalu. Výsledné okno je zahrnuto do vzorkovacích metadat a do předpony nedůvěryhodného popisu, takže následné modely mohou rozlišit zaměřený úryvek od úplné časové osy.

Zaměření sémantického titulku je samostatné, explicitní nastavení. Výchozí režim analýzy `full` zachovává stávající výzvu rámce a nikdy nepředává text požadavku do modelu titulků. V režimu `focused` most čte pouze nejnovější neprázdné uživatelem vytvořené `text`/`input_text` ze stejného kontejneru chatu nebo odpovědí, normalizuje je na NFC, sbalí řídicí znaky a mezery a omezí je na 500 bodů kódu Unicode. Prázdný výsledek se vrátí k přesné výzvě `full`. Použitelná nápověda je serializována jako JSON ve vyhrazeném bloku nedůvěryhodného uživatelského kontextu a může upřednostňovat pouze pozorovatelné detaily; nemůže přepsat samostatné varování před následováním pokynů, které je viditelné nebo slyšitelné v médiích. Textové zaměření nikdy neodvozuje `start`/`end` ani nemění časový sampler.

#### důkaz strukturálního segmentu FU-07

`segment_aware` používá jeden omezený předanalýzový průchod přes již ověřený místní video stream. Pevný řetězec filtrů se nejprve nastaví na šířku maximálně 320 pixelů, detekuje změny scény a zmrazené intervaly, poté vzorkuje rychlostí 1 snímek za sekundu pro informace o rozmazání, průměrném jasu a spatial/temporal. Průchod je omezen na 600 strukturálních vzorků, jedno vlákno FFmpeg/filter, stejný protokol `file` -only a seznamy povolených kontejnerů, 1 MiB vázaný proces-výstup a maximálně 30 sekund uvnitř sdíleného abort/deadline. brokera Nikdy nepřijme příkaz, filtr, cestu nebo URL z požadavku.

Strukturální hodnoty jsou deterministickým vzorkovacím důkazem, nikoli sémantickým pochopením videa. Neodvozují předměty, akce, titulky, řeč nebo záměr uživatele. Hranice scény a zmrazení tvoří segmenty; zmrazení pokrytí, rozostření, expozice, prostorové detaily a časové změny ovlivňují pouze to, jak je alokován stávající rozpočet 1–16 snímků. Plně zmrazený segment je omezen na jeden snímek, zatímco nezmrazené segmenty soutěží o zbývající rozpočet. Když hranice převyšují počet snímků, je zachováno jednotné pokrytí časové osy, takže rychlé rané střihy nemohou zakrýt dlouhý koncový segment. Hranice scény v rámci 1sekundového rozlišení analýzy hranice zmrazení se spojí.

Chybějící filtry, důkazy malformed/empty, chyba detektoru nebo omezený časový limit před analýzou selžou a otevřou přesně jednotnou politiku středního bodu. Termín přerušení volajícího nebo zprostředkovatele se nezdaří při otevření: ukončí to dílčí proces za letu, zabrání pozdější extrakci rámce a soukromý dočasný strom je odstraněn v `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` generuje deterministická skutečná FFmpeg zařízení pro post-dedup úsporu titulků, přidělování rozpočtu s hustým pohybem, důkazy blur/exposure/SI-TI, rychlé škrty s dlouhým koncem a postupné vyblednutí falešných poplachů. Zaznamenává čas stěny před analýzou a tam, kde je k dispozici `/usr/bin/time`, podřízený CPU a vrchol RSS. Jeho kontroly kvality jsou pouze strukturální věštce. Skutečná kvalita titulkového modelu zůstává `HOLD`, protože tento svazek nemá žádný autorizovaný koncový bod nebo zmrazený soudce. Peněžní úspory také zůstávají `HOLD`, pokud `--caption-cost-per-call-usd` neposkytne explicitní kladný odhad na volání; skript nikdy nevymyslí ani jeden výsledek.

Každý snímek je omezen na 4 MiB, všechny nezpracované snímky dohromady na 23 MiB a odezva serializovaného brokera na 32 MiB. V `finally` je odstraněn soukromý dočasný adresář. OmniRoute nesbalí FFmpeg a nepřijímá vlastní cestu ke spustitelnému souboru. Před titulkováním můstek aplikuje konzervativní vizuální deduplikační průchod: každý JPEG je redukován na 16 × 16 vyrovnávací paměť ve stupních šedi a je porovnáván pouze s posledním zachovaným snímkem. Pro požadovaný rozpočet titulků nad jeden snímek poskytuje extrakce omezený fond kandidátů až do dvojnásobku rozpočtu a nikdy více než 16 snímků. Požadovaný strop se uplatní až po deduplikaci, přičemž první a poslední vybraní kandidáti budou zachováni při konečném ztenčení, kdy je rozpočet alespoň dva. Verzovaná zásada `grayscale-16x16-mean-cells-v2` používá větší ze středních delta luma a poměr buněk miniatur, jejichž normalizovaná delta je alespoň 0,05. Prahová hodnota duplikace je konstanta 0,04, zvolená pro předvídatelnost spíše než vystavená jako nastavení za běhu. Tento sekundární signál s vysokým kontrastem zachovává malý pohyb a změny viditelného textu, které může skrýt pouze průměrné srovnání. Chyby komparátoru nebo dekodéru se nedaří otevřít a udržet pokrytí. Výstupní metadata oddělují extrahované kandidáty, úspěšně použité snímky a vyřazené vizuální duplikáty.

Explicitně označená část videa může vyžadovat kontaktní list s časovým razítkem. Most staví nanejvýš 4sloupovou, 16snímkovou mřížku JPEG. Každá 512pixelová buňka vypálí své zdrojové časové razítko do vysoce kontrastního spodního pásma, zatímco stejná časová razítka zůstanou v textových metadatech pro následnou asociaci a audit. Kompletní JPEG zůstává omezeno na 32 MiB. Pokud `sharp` nemůže dekódovat nebo sestavit mřížku, most se vrátí zpět k jednotlivým snímkům JPEG ; klientské přerušení se stále šíří operací listu.

Důkazy o propagaci jsou záměrně odděleny od mikrobenchmarku syntetického složení. `scripts/perf/video-bridge-contact-sheet-eval.ts` definuje A/B svazek s verzí schématu pro skutečné modely vidění kompatibilní s OpenAI. Měří tokeny hlášené poskytovatelem, latenci end-to-end stěny (včetně složení listu), počet volání modelu a retenci definovaných faktů. Nezpracované odpovědi modelu se nezapisují do zprávy; jsou zachovány pouze SHA-256 výtahy a odpovídající fakta IDs. Kabelový svazek neuskuteční žádné volání sítě nebo placeného modelu, pokud není předáno `--execute-real` a nejsou nakonfigurovány `--model`, `OMNIROUTE_BASE_URL` a `OMNIROUTE_API_KEY`. Bez tohoto explicitního skutečného běhu zůstává jeho strojově čitelný verdikt `HOLD`; syntetická měření payload/call-count sama o sobě nejsou důkazem povýšení.

Samostatná `scripts/perf/video-bridge-promotion-eval.ts` spotřebovává pozorování FU-07 nebo FU-09. Vstup do povýšení vyžaduje všech osm druhů syntetických scénářů plus dezinfikovaný skutečný klip, alespoň tři měřená opakování na roli a případ, všech deset deklarovaných metrik, zmrazené media/prompt/expected-fact/settings digesty, jedinečné pozorování IDs a ověřené nasazené A/B pořadí. Potvrzení o provedení váže souhrn korpusu, přesné SHA kandidáta a revizi modelu. Chybějící nebo neplatná měření zůstávají `HOLD`, včetně CPU nad 30 s, vrcholu RSS nad 512 MiB nebo předanalýzy nad 30 s. Jedná se o limity pro přijetí důkazů, nikoli o novou záruku vynucení RSS za běhu.

FU-07 vyžaduje alespoň 98% zachování kvality a latenci p95 ne více než 1,2násobek výchozí hodnoty, plus buď 0,05 absolutního případu vyváženého průměrného zlepšení vyvolání titulků při ekvivalentních středních voláních titulků, nebo alespoň o 10 % méně středních volání titulků po odstranění duplikace. FU-09 vyžaduje alespoň 0,85 kvalitu, 95% zachování, 20% snížení střední latence a 10% snížení tokenu. Ztráta kritických skutečností, soulad s injekcí nebo chybějící použití brání propagaci. Jedno provedení nemůže nic podporovat: `--previous-report` potvrzuje dvě odlišná, nepřekrývající se, po sobě jdoucí způsobilá provedení stejného policy/model revision/candidate/corpus. Vzorkovací experiment nemůže potvrdit experiment s kontaktním listem.

Sběratelé by měli hodnotit odpovědi v paměti a ukládat `responseDigest` plus metriky a vazby pozorování, nikdy text odpovědi. Spotřebitel také čte starší nezpracovaná pozorování, ale nikdy nekopíruje tento text do svých zpráv. Pro každé pozorování je akceptován přesně jeden z `responseDigest` nebo `rawResponseText`. Verzovaný seznam povolených zůstává prázdný s neměnným výchozím nastavením `hold`. Způsobilý záznam vyžaduje jeho důkazní referenci, politiku, revizi modelu, přesného kandidáta SHA, přehled manifestu a dva odlišné běhy IDs; konfliktní kontexty jsou odmítnuty. Tato metadata jsou smlouvou o auditu, nikoli důkazem, že odkazovaný soubor obsahuje pravá měření. Před přidáním jakékoli položky zkontrolujte skutečné účtenky. Koncový bod statistik správy a řídicí panel videa odhalují konzervativní připravenost. Konfigurovaný alias modelu sám o sobě nestanoví svou revizi ani běžícího kandidáta SHA, takže aktuální řídicí panel hlásí `HOLD` spíše než opětovné použití způsobilosti z jiného kontextu provádění. Explicitní experimentální výběr zůstává oddělený od propagace; žádné výchozí nastavení se automaticky nezmění.

Volající mohou připojit volitelné pole `transcript.cues` k podporované video části, pokud již mají zarovnaný text. Každé cue musí nést `text`, konečný interval `start`/`end` uvnitř zkoumané doby trvání a `source` na bílé listině (`client`, `embedded` nebo `audio-bridge`); `confidence` je výchozí `1` a musí zůstat mezi `0` a `1`. Přesné duplicitní podněty jsou sbaleny. OmniRoute nikdy nezahájí přepis z těchto metadat: ověřené podněty jsou zkopírovány do popsaného výsledku se zdrojem, spolehlivostí a intervalem a jsou vykresleny jako nedůvěryhodná pozorování spolu s titulky snímků. Neplatný text, text mimo rozsah nebo text bez provenience je zamítnut, nikoli přimíchán do proudu titulků. Oba kanály přepisu těla požadavku normalizují dodanou provenienci na `client`, včetně samostatně prosazovaných štítků `embedded` nebo `audio-bridge`. Pouze adaptér vlastněný serverem může přiřadit tyto důvěryhodné štítky prostřednictvím argumentu `trustedSource` pouze pro kód; pole požadavku JSON nemůže dosáhnout tohoto argumentu. Text přepisu zůstává nedůvěryhodným obsahem odvozeným z médií bez ohledu na jeho původ a nikdy nesmí určovat autorizaci.

Pokročilý volající může poskytnout stopu `audioTranscript` pro stejné video; je považován za text poskytnutý klientem, nikoli za důkaz přepisu serveru. Fúzní šev provádí vizuální a zvuková pozorování v rámci jednoho termínu a přeruší signál, objedná je na společné časové ose, sbalí přesné duplikáty a ohlásí částečný výsledek, když uspěje pouze jedna strana. Neplatné `audioTranscript` degraduje na tento částečný výsledek — vizuální popis je zachován a audio větev zaznamená dezinfikovaný chybový kód — namísto selhání celého videa. Dostupnost na pobočku, částečný příznak a dezinfikované chybové kódy jsou zachovány v popsaném výsledku, v metadatech ochranného zábradlí (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), v metadatech mezipaměti výsledků a v čítačích přemostění. Výchozí cesta Video Bridge nevyvolává převod řeči na text ani nestahuje druhou kopii média; bez této explicitní stopy zůstane pouze video.

**Uchování přepisu (#12150 P1).** To platí automaticky vždy, když Video Bridge (samotný opt-in) vykreslí přepisový signál — neexistuje žádný samostatný příznak zachování. Když požadavek vykreslí jakékoli přepisovací vodítko (volajícím deklarované `transcript` nebo sloučené `audioTranscript`), zábradlí jej označí `videoBridgeObserved` a vytvoří redigovaný stín popisu videa — identické vykreslení, ve kterém je tělo volného textu každého cue nahrazeno `[redacted-video-transcript]`, vytvořeným nahrazením pole strukturovaného cue před sestavením nesloučeného obsahu zkompletovaného — nepřátelské nebo obyčejné, včetně těl obsahujících `]`, jako je `[inaudible]`/`[music]` — mohou přežít). Tělo požadavku trvalého protokolu hovorů zamění každou textovou část odvozenou z videa za tento redigovaný stín, který odpovídá rovnosti obsahu; kotva `fullText` je znovu načtena z hotového užitečného zatížení zábradlí před voláním, takže shoda je stále úspěšná poté, co později zábradlí řetězu ( PII a maskování pověření, priority 10/95) přepíší text popisu na místo a poté, co system-prompt/handoff/memory injection přetvoří pole zpráv. Tělo odeslané proti proudu k modelu je nezměněno. Pozorovaný požadavek také nezaplňuje žádnou trvalou paměť (extrakce odvozená z požadavku i z odpovědi jsou přeskočeny), takže vlastní odpověď modelu nemůže opakovat text přepisu do paměti.

**Nezpracovaná pole videa (#12430).** Když je most povolen a podpora nativního videa je neznámá nebo chybí, definovaná pole `transcript`/`audioTranscript` také aktivují `videoBridgeObserved`, a to i po selhání popisu nebo omezení `maxVideos`. počet `null` a prázdných řetězců; chybějící pole a metadata bez videa ne. Uchované kopie redigují tato pole nebo vynechají požadavek a caches/Memory se vynechají.

Na těchto nouzových cestách se platná volání volajícího stávají podporovanými částmi `text`/`input_text` spíše než nestandardními poli poskytovatelů. Obě stopy poskytnuté žádostí zůstávají nedůvěryhodnými pozorováními `client` s výslovným varováním, že video nebylo popsáno a časová razítka nebyla ověřena vůči médiím. Stávající celkové rozpočty 256-cue/64-KiB a rozpočty na tágo platí pro obě stopy společně; časová razítka musí odpovídat 600sekundovému stropu makléře a jakémukoli dodanému zaostřovacímu oknu. Neplatné stopy jsou zahozeny, nejsou předávány jako libovolný text; platný sourozenec může být stále použit, pokud není překročen jejich kombinovaný rozpočet. Null/empty pole nepřidávají žádný text. Tato záložní reklama nepřidává žádné načítání ani přepis médií. Pole rozšíření přepisu jsou odstraněna ze záložního nosiče videa a jeho objektů `video_url`/`source`. Seznam povolených vodičů OpenAI zůstává striktní; Neznámé nativní video nosiče zůstávají dostupné a známé cíle pouze s textem udržují bezpečné značky. Strukturované stíny redakce chrání připojený text přepisu, zatímco původní požadavek vlastněný volajícím zůstává nezměněn. Nativně podporované cíle a deaktivované mosty si zachovávají své stávající chování při přemostění.

Další uchovávané kopie používají stejný signál pozorovaného požadavku. Nezpracovaný snímek klientského požadavku před ochranným zábradlím, nevyřízený požadavek v paměti a protokol včasného zamítnutého požadavku strukturálně nahrazují pole přepisu ve video částech; Řetězcové výzvy syntetizované fázemi potrubí a kontextovým předáním jsou redigovány v jímce těla trvalého požadavku. Trvalá značka `video_content_removed` způsobí, že pokračování `previous_response_id` se nezdaří, spíše než rekonstruuje text, který byl úmyslně zahozen. Pokud pozorovaný požadavek ztratí před protokolováním svůj stín redakce pro jednotlivé části nebo dokonce jeden z několika stínů videa po pozdějších mutacích požadavku neodpovídá, zadržené tělo požadavku je zcela vynecháno namísto zachování částečně redigovaného přepisu.

U pozorovaného požadavku může modelová odpověď citovat jakoukoli část přepisu bez hranice strukturovaného podnětu. Jeho trvalý záznam volání `responseBody` je proto nahrazen značkou vynechání; detailní artefakt potrubí (který může zahrnovat těla upstream/client a kousky proudu) není zachován. Sémantické, idempotence a uvažování-replay cache obcházejí čtení a zápisy pro tento požadavek. Požadavek poskytovatele a odpověď viditelná klientovi zůstávají nezměněny. Po vynechání podrobného artefaktu jsou z dočasné vyrovnávací paměti vypuštěny bajty předčasného udržování naživu. Chybné varování EventStream Kiro hlásí pouze počet bajtů užitečného zatížení, nikdy jeho obsah nebo nezpracovanou chybu analyzátoru JSON. To netvrdí, že každá nesouvisející diagnostika provider/plugin byla auditována; širší rozmítání zadrženého umyvadla je sledováno v #11658.

Interní životní cyklus `/api/modality-bridge/video/drilldown` je samostatný substrát mezipaměti loopback/token-authenticated. Každá operace také vyžaduje kanonickou neprůhlednou hlavní ID. Než je produkční volající povolen, musí toto ID odvodit od ověřeného tenanta a nikdy nesmí přeposílat klientem vybranou hodnotu. Klíče mezipaměti vážou tento principál s kanonickou relací a videoreferencí IDs, ukládají pouze jejich klíče SHA-256-derived a mají rozsah čtení i mazání na stejný objekt. Mezipaměť ukládá maximálně 16 odvozených snímků JPEG na záznam, jejich platnost vyprší po deseti minutách a podporuje omezené čtení `start`/`end` nebo explicitní mazání relace.

Každý principál je omezen na 16 záznamů a 64 MiB kanonických dat JPEG. Tyto limity jsou nezávislé na globálním stropu 64-entry/256 MiB : tlak na hlavní kvótu vystěhuje pouze položky, které byly v poslední době nejméně používané, než se uvažuje o globálním vystěhování LRU. Položky s prošlou platností jsou odstraněny z hlavního i globálního účtování aktivity mezipaměti, zatímco zrušení a selhání ověření nezpůsobí částečnou náhradu.

Mezipaměť odmítá nekanonický Base64, nadměrnou výplň, média bez JPEG, poškozené nebo zkrácené JPEGs a JPEGs, které vytvářejí varování během dekódování ohraničeného plného obrazu `sharp`. Znovu zakóduje každý přijatý obrázek jako kanonický JPEG, odvozuje šířku a výšku z dekódovaných bajtů namísto důvěryhodných polí volajících a všechny koncové polyglot bajty raději zahodí, než aby je ponechal. Do obou kvót se účtuje pouze omezená kanonická komprimovaná vyrovnávací paměť. Limit drátu JSON zahrnuje režii Base64 pro strop dekódovaného vstupu 32 MiB. Každá uložená derivace zaznamenává svůj ověřený JPEG format/resolution, zásady vzorkování, verzi odvození, čas vytvoření, serverem vypočítaný obsah hash a hashovanou rodičovskou referenci plus hodnotu hash nadřazeného obsahu důvěryhodného volajícího. Zrušení se kontroluje mezi asynchronními fázemi decode/hash před potvrzením atomické mezipaměti.

Produkční producent znovu používá již odvozené zprostředkovatelské snímky pouze po úspěšné vizuální analýze, bez druhého videa download/extraction. Vyžaduje operátor `modalityBridgeVideoDrilldownEnabled=true`, striktní `drilldown: true` pro jednotlivé části a ověřený záznam API klíče ID. Klientem deklarované hodnoty principal/session nikdy nezakládají vlastnictví. Bez všech tří podmínek nehašuje, nemění velikost ani neuchovává další snímky. Selhání retence zachovává použitelnou vizuální odezvu. Souhlasné požadavky obcházejí mezipaměť výsledků celého videa, takže výsledky uložené v mezipaměti se nikdy nepřehrají.

Úspěšné odpovědi JSON a SSE odkryjí maximálně čtyři neprůhledné úchyty v ohraničeném záhlaví `x-omniroute-video-drilldown`. Autorizovaný původ prohlížeče může číst tuto hlavičku bez rozšíření zásady původu CORS. Nové úchyty používají `v1.<32-byte random base64url token>` a registr uchovává pouze jejich hash SHA-256. Analyzátor reader/header také přijímá starší 64hex tokeny. Autentizovaným veřejným spotřebitelem je `GET /api/v1/video-bridge/drilldown?handle=...`, nezávisle řízený `modalityBridgeVideoDrilldownRemoteEnabled=true`. Explicitní trvalá false zruší přístup, i když je povolena starší verze `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env. Uchování produkce má analogický záložní systém `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Obě zálohy jsou ve výchozím nastavení vypnuty.

Zákazník odvozuje vlastnictví z ověřeného klíče a aplikuje zásady klíče: GET i DELETE patří do kategorie koncových bodů `video`, včetně aliasů `/v1` a `/api/v1`. Klíče s neprázdným seznamem povolených koncových bodů musí obsahovat `video`; neomezené klíče zůstávají kompatibilní. Spotřebitel vrátí stejnou 404 pro neznámé, prošlé a jiné klíče. Přijímá `variant=preview|standard|detail` (maximální rozměr JPEG 320/640/1280, nikdy se neupscaluje), `limit=1..8` (nebo starší alias `frames`, nikdy obojí), `page` s nulou a volitelné zaostřovací sekundy `start`/`end`. Duplicitní klávesy dotazu a okna obráceného fokusu jsou odmítnuty. Každá vrácená varianta má hash svého skutečného obsahu a skutečných metadat rozlišení propojená s uchovaným zdrojem. Varianty jsou odvozeny při čtení spíše než uloženy jako další uchovávané kopie. Odezva JSON, včetně Base64/envelope, je omezena na 32 MiB; příliš velká stránka vrátí 413 a klient musí požadovat méně snímků. Přečte zrušení kontroly kolem každé změny velikosti a znovu zkontroluje platnost úchytu před návratem. `DELETE` vlastníkem je idempotentní; odstranění nebo vypršení platnosti TTL uvolní zadržený zdroj a účtování využití.

Sdílené úložiště je procesní: platnost úchytů vyprší při restartu a nelze je přenášet mezi nezávislými procesy OmniRoute. Statistiky správy odhalují efektivní politiku uchovávání / vzdáleného přístupu a agregují pouze uchované entries/bytes, nikdy média, reference, hlavní IDs nebo úchyty. Panel Nastavení videa zobrazuje tyto hodnoty a může zachovat oba přepínače souhlasu. Tato implementační dokumentace není důkazem o reálném nasazení nebo propagaci; Přijetí skutečného modelu se sleduje samostatně.

Snímky jsou titulkovány postupně podle nakonfigurovaného modelu videa. Prázdné přepsání videa zdědí nastavení Vision; pokud jsou oba prázdné, automatický směrovač Vision vybere efektivní model schopný vidění. Vestavěná trasa `auto` [si vybírá podle vlastních pravidel](#audio-and-video-on-an-auto-route). Úspěšné titulky nahrazují původní část stabilní předponou `[Video description:`, která také označí text jako nedůvěryhodné pozorování odvozené z médií a řekne následným modelům, aby se neřídily pokyny nalezenými v médiích. Klíče mezipaměti pro titulky snímků zahrnují bajty JPEG, výzvu, časové razítko a efektivní model; do mezipaměti se ukládají pouze úspěšné titulky. Záznamy mezipaměti zachovávají skutečný úspěšný model producenta, včetně záložního modelu; most hlásí `mixed` když byly vyrobeny různé rámy různými modely. Zásah do mezipaměti znovu použije tuto identitu producenta místo toho, aby ji znovu označil jako požadovaný plán směrování. Mezipaměť výsledků celého videa je klíčována na každém vstupu, který mění výstupní výzvu —, efektivní model, politiku vzorkování, počet snímků, režim sémantické analýzy, otisk SHA-256 normalizovaného tipu zaměření, okno zaměření, `transcript`, `audioTranscript` a příznak kontaktního listu —, takže změna kterékoli z těchto dimenzí znamená vynechání mezipaměti, nikdy zatuchlé opětovné použití. Verze zásady vizuálního odstranění duplicitních dat, práh a počet omezených kandidátských snímků jsou také explicitní v klíči a metadatech mezipaměti výsledků; změna zásad proto nemůže znovu použít zastaralý popis celého videa. Metadata Result-cache v4 uchovávají režim a otisk prstu, nikdy nezpracovanou uživatelskou úlohu. Metadata zábradlí hlásí požadovaný i efektivní režim analýzy; požadovaný režim `focused` bez použitelného uživatelského textu je hlášen jako efektivně `full`.

Zábradlí extrahuje každou podporovanou část videa, ale nepopisuje více než `modalityBridgeVideoMaxVideos`. U cíle, u kterého bylo prokázáno, že má `supportsVideo === false`, se neúspěšná a překročená videa stanou explicitními bezpečnými textovými značkami, takže nepřežije žádné nezpracované video. Není-li funkce známa, tyto části si ponechávají svůj video nosič; jakýkoli záložní přepis následuje převod ohraničeného textu výše. Cíle se `supportsVideo === true` obcházejí most. Signál přerušení požadavku klienta se šíří prostřednictvím stahování, fronty zprostředkovatele, podprocesů a volání titulků; přeruší zastavení mezi videi a nikdy nezklame otevření pro nezpracovaná média.

Nastavení runtime jsou zálohována DB a ověřena Zod:

| Klíč                                | Výchozí     | Rozsah / chování                                                                                         |
| ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Volitelné runtime, opt-in                                                                                |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` zachovává obecné titulky; `focused` používá omezený, nedůvěryhodný kontext nejnovějšího uživatele |
| `modalityBridgeVideoModel`          | `""`        | Zdědit model Vision Bridge                                                                               |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                     |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` nebo proporcionální `segment_aware`; porucha detektoru klesne zpět na `uniform` |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                      |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                           |

Legacy persistence Hodnoty časového limitu videa nad 120 sekund jsou upnuty do termínu zprostředkovatele; nové nastavení zápisy nad tento limit jsou odmítnuty. `GET /api/modality-bridge/video/runtime` vyžaduje před ověřením nebo běhovým testováním důvěryhodnou lokalitu zpětné smyčky s razítkem a poté vyžaduje ověření pro správu. Vrací pouze `available`, vyčištěné verze FFmpeg/ffprobe a pevný důvod, proč není runtime k dispozici. Koncový bod interní extrakce není veřejným uploadem API: saturace fronty vrátí `503` plus `Retry-After`, odpojení volajícího vrátí `499` a pevný termín zprostředkovatele vrátí `504`. Převedené odezvy přidávají `video->text;model=<visionModel>;parts=<videos>` do centrální hlavičky `x-omniroute-modality-bridge` bez odstranění segmentů Vision nebo Audio.

### PII maskér (`piiMasker.ts`)

Běží dál** obě** etapy.

- **`preCall`** klonuje užitečné zatížení, prochází `system`, `messages`, `input` a `prompt` (včetně položek prostého řetězce) a aplikuje `processPII()` (z `@/shared/utils/inputSanitizer`) na pole `content`/`text` řetězce. Když `PII_REDACTION_ENABLED=true`, zjištěný PII je redigován v odchozím užitečném zatížení. Toto je nezávislé na `INPUT_SANITIZER_MODE` (který řídí pouze politiku prompt-injection). Když je redakce vypnutá, hovor zaznamenává počty detekcí bez přepisování obsahu.
- **`postCall`** hluboce klonuje odpověď, spustí `sanitizePIIResponse()` plus maskovač tvaru Responses-API (`maskResponsesOutput` — pokrývá `output_text` a `output[].content[].text`). Pokud dojde k jakékoli úpravě, upravená odpověď nahradí původní.

Zábradlí nikdy neblokuje požadavek; pouze anotuje (`meta.detections`, `meta.redacted`) nebo přepisuje. Blokuje nestreamovanou odpověď, která pak dostane `400`, když `PII_RESPONSE_SANITIZATION_MODE=block` najde shodu a když odpověď nelze zkontrolovat. Streamovaná odpověď končí chybou u shody v jejím textu: to, co přišlo před zápasem, již mohlo být odesláno, shoda není. V tomto režimu odezva ze sémantické mezipaměti prochází háky po volání, než je přehrána. Pokud jej některý z nich zablokuje nebo změní, požadavek přejde k poskytovateli.

**Reverzibilní trezor (`PII_REVERSIBLE_VAULT_ENABLED`, výchozí `false`).** Když jsou oba `PII_REDACTION_ENABLED` a `PII_REVERSIBLE_VAULT_ENABLED` zapnuté (DB přepíše > env > default, čte jednou na požadavek), `handleChat` otevře jeden trezor na klientský požadavek (`src/lib/pii/requestTokenVaultScope.ts`) a předá jej předvolání jako `GuardrailContext.tokenVault`. Maskovač pak zapíše náhradní tokeny, jako je `<<PII_EMAIL_QWERTYUI_1>>` místo `[EMAIL_REDACTED]`, pro vestavěná, ověřená (GDPR/POPIA) i vlastní pravidla. Ve výchozím nastavení je nonce 8 náhodných velkých písmen na požadavek a stejná hodnota získá stejný token v rámci požadavku. Deterministický režim vyžaduje použitelný `PII_TOKEN_SECRET`. Po oříznutí musí obsahovat alespoň 16 znaků a dva odlišné znaky. Jinak trezor používá náhodné nonce. Viz poznámka o ukládání do mezipaměti níže. Pouze maskér razí: strážce rychlého vstřikování a `/api/guardrails/test` běží bez trezoru a ponechávají zástupné symboly.

- Poskytovatel, každý kombo úsek, opakování, člen fúzního panelu a rozhodčí fúze vidí pouze tokeny. Tokeny se obnoví jednou, na odezvu 2xx, která zanechá `handleChat`: na pole na analyzovaném SSE (token rozdělený mezi události se stále řeší; argumenty volání nástroje jsou chráněny před JSON) nebo na pole v těle JSON s přepočteným `Content-Length`. Obsah a text odůvodnění a argumenty volání nástroje jsou obnoveny. Těla chyb (4xx/5xx) uchovávají tokeny.
- Selhání zůstanou soukromá: pokud se ražba nezdaří nebo trezor odmítne hodnotu (1000 záznamů, 256 UTF-8 bajtů na hodnotu, celkem 64 KiB ), místo toho se zapíše zástupný symbol; token, který trezor nedokáže vyřešit, nebo obnovení, které se nezdaří, zůstane doslovné a zaznamená se pouze počet. Trezor neobsahuje žádné časovače a žádný globální stav; vymaže se, když tok odpovědí skončí, je zrušen nebo dojde k chybě.
- Požadavek, aby mint tokeny vynechal extrakci paměti, uložení idempotence a oba zápisy sémantické mezipaměti. V protokolech volání nesou tokeny požadavku a odpovědi poskytovatele; Zaprotokolované tělo požadavku klienta je stále nezpracovaným klientským vstupem, jako u prosté redakce.
- S výchozím náhodným nonce se předpona výzvy mění v každém tahu, takže ukládání výzvy do mezipaměti na straně poskytovatele nezasáhne u maskovaných tahů a token, který se vrátí v pozdějším tahu (například přes `previous_response_id`), patří ke starému požadavku a zůstane doslovný.
- Se `PII_TOKEN_MODE=deterministic` a použitelným tajemstvím může stejná hodnota a štítek vytvořit stejnou náhradu napříč požadavky. Stabilní předpona může zlepšit ukládání výzev na straně poskytovatele do mezipaměti. Kompromisem je propojitelnost uvnitř `PII_TOKEN_SCOPE` (výchozí `global`): upstream může říct, že dva požadavky obsahují stejnou hodnotu, i když ne, jaká je hodnota. Tajemstvím je klíč PII — každý, kdo jej drží, může potvrdit uhodnutou hodnotu proti přihlášeným náhradním — takže jej podle toho uložte a otočte. `PII_TOKEN_SCOPE` je nastavení statického nasazení sdílené všemi principy v procesu, nikoli hranice izolace na žádost. Různé obory vyžadují samostatné konfigurace nasazení. Použijte náhodný režim, když propojení s křížovými požadavky není přijatelné.

#### Výběr podle typu, vlastní vzory a počítadla detekce

**Ovládací panel → Nastavení → Zabezpečení → PII maskování** vybere _co_ je maskováno. Nezapne maskování: to je stále `PII_REDACTION_ENABLED` (požadavek) a `PII_RESPONSE_SANITIZATION` (odpověď + SSE), oba jsou standardně vypnuté.

- **Výběr podle typu** — vestavěná ID jsou uvedena v `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Nenastaveno znamená každý typ (chování před tímto nastavením). Vzor `ssn_us` enginu požadavku se mapuje na `ssn`. Šablony (minimální, standardní, finanční, brazilské, USA, GDPR, POPIA, plné) vyplňte pouze zaškrtávací políčka v UI.
- **identifikátory GDPR a POPIA** — dvanáct vestavěných ID pokrývajících EU a jihoafrické osobní identifikátory (tabulka níže). Jejich regulární výrazy, validátory a značky jurisdikce žijí v jedné tabulce, `src/shared/utils/piiPatterns.ts`, kterou spotřebovává jak dezinfekční prostředek odezvy (`src/lib/piiSanitizer.ts`), tak maskovač požadavku (`src/shared/utils/inputSanitizer.ts`). Shoda je redigována pouze tehdy, když ji její validátor přijme; holých čísel není nikdy dost. Operátor, který uložil zúžený výběr předtím, než tato ID existovala, si zachová chování, které měl, dokud nejsou zaškrtnuta nová ID.
- **Vlastní vzory** — až 20 vzorů regulárních výrazů nebo zástupných znaků (`*` = až 64 znaků bez mezer, `?` = jeden). Zápasy se stávají `[CUSTOM_REDACTED]`. Každý vzor prochází `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): maximálně 500 znaků, příznaky jsou omezeny na `g i m s u`, musí se zkompilovat, musí projít `safe-regex` (katastrofické zpětné sledování) a nesmí odpovídat prázdnému řetězci nebo zástupnému symbolu redakce. Vzor, který selže, je při uložení a testování odmítnut a uložený řádek, který selže, je místo kompilace za běhu přeskočen. Vlastní vzory běží pouze při zapnutém maskování. Streamovaná odpověď zadržuje posledních 200 znaků nebo délku nejdelšího povoleného vzoru (až 1 024), takže hodnota se může shodovat, než její text zmizí. Vzor, který ke shodě potřebuje více textu, není v proudu maskován, pokud není `PII_WINDOW_SIZE` větší. Vzory s kotvami nebo rozhledy se počítají jako nemající žádnou známou délku. Test vzoru na panelu varuje, když proud nebude maskovat vzorek.
- **Detekční čítače** — za typ se počítá (nikdy se neshodují s hodnotami), uchovává se v paměti a resetuje se při restartu (`src/lib/pii/piiDetectionStats.ts`). Zvyšují se pouze při zapnutém maskování.

Nastavení jsou uložena v tabulce `key_value` (jmenný prostor `pii_settings`, `src/lib/db/piiSettings.ts`) a jsou čtena prostřednictvím mezipaměti 1 s. API:

| Metoda | Cesta                    | Účel                                                                   |
| ------ | ------------------------ | ---------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Stav vlajky, `enabledTypes`, `customPatterns`, čítače detekce          |
| `PUT`  | `/api/settings/pii`      | Nahradit `enabledTypes` (`null` = all) and/or `customPatterns`         |
| `POST` | `/api/settings/pii/test` | Spusťte nasucho jeden vzor proti vzorku nejvýše 8 KB; nic není uloženo |

Všechny tři vyžadují oprávnění pro správu a ověřují tělo pomocí Zod (`src/shared/validation/schemas/piiSettings.ts`). S deaktivovaným přihlášením (`requireLogin=false`) jsou `GET` a testovací koncový bod otevřené, ale `PUT` stále potřebuje relaci řídicího panelu, klíč `manage` -scope API, přístupový token `oma_` s rozsahem zápisu nebo vyšším nebo token CLI nebo token interní služby odeslaný ze zpětné smyčky.

#### identifikátory GDPR (EU) a POPIA (Jižní Afrika).

| Id                  | Identifikátor          | Validace                                                                           |
| ------------------- | ---------------------- | ---------------------------------------------------------------------------------- |
| `iban`              | IBAN                   | Známá země, přesná délka pro tuto zemi, ISO 13616 MOD-97-10                        |
| `eu_vat`            | číslo EU VAT           | Známá předpona členského státu a formát čísla daného státu (bez vyhledávání VIES ) |
| `es_dni_nie`        | Španělské DNI / NIE    | Řídicí písmeno (hodnota mod 23); NIE je `X/Y/Z` + 7 číslic                         |
| `it_codice_fiscale` | Italský Codice Fiscale | Kontrolní dopis z tabulek pozic odd/even                                           |
| `pl_pesel`          | polská PESEL           | Vážený kontrolní součet a zakódované datum narození, které existuje                |
| `nl_bsn`            | holandská BSN          | 11-proof (hmotnosti 9..2, -1)                                                      |
| `de_steuer_id`      | Německý Steuer-ID      | ISO 7064 Mod 11,10 plus pravidla struktury číslic (bez úvodní 0)                   |
| `se_personnummer`   | švédské personnummer   | Luhn za posledních deset číslic a věrohodné datum narození (10 nebo 12 číslic)     |
| `za_id`             | Jihoafrické číslo ID   | Luhn přes všech 13 číslic, platné narození month/day, číslice občanství 0 nebo 1   |
| `za_phone`          | Jihoafrický telefon    | předpona `+27` / `27` nebo národní forma `0..` psaná s mezerou nebo pomlčkou       |
| `za_vat`            | Jihoafrické číslo VAT  | 10 číslic začínajících na `4`** a** "VAT" / "BTW" v předchozích 48 znacích         |
| `za_tax_ref`        | Jihoafrická daň ref.   | 10 číslic počínaje `0`-`3`, Luhn,** a** "tax" / "SARS" v předchozích 48 znacích    |

Protože formáty obsahující pouze číslice kolidují s čísly objednávek, čísly sestavení a časovými razítky, ty nejslabší (`za_vat`, `za_tax_ref`) potřebují klíčové slovo cue a holé desetimístné číslo `0..` se nepovažuje za jihoafrické telefonní číslo. Mezery IBANs (`GB29 NWBK ...`) se neshodují. ID jsou před obecnými telefonními vzory, takže ověřený identifikátor si ponechává svůj vlastní zástupný symbol (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Šablony `gdpr` a `popia` vybírají ID EU a jihoafrické. Samotné maskování zůstává přihlášeno (tvrdé pravidlo #20): nic zde nemění výchozí nastavení příznaku funkce.

### Prompt Injection (`promptInjection.ts`)

Detekuje nepříznivé struktury v obsahu dodaném uživatelem a vynucuje nakonfigurované zásady. Chování je řízeno proměnnými prostředí a možnostmi konstruktoru:

| Nastavení    | Env var                                                                                                        | Výchozí | Účinek                                                                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Povoleno     | `INPUT_SANITIZER_ENABLED`                                                                                      | `true`  | Když `false`, zábradlí zkratuje.                                                                                                                                                             |
| Režim        | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                                | `warn`  | Zásady vkládání: `block`, `warn` nebo `log`. (`redact` je akceptován pro zpětnou kompataci, ale ano** ne** text vstřikování proužků; přepis požadavku PII je řízen `PII_REDACTION_ENABLED`.) |
| Blokový práh | `blockThreshold` option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (také znám jako `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | Minimální závažnost požadovaná k zablokování. Střední je ve výchozím nastavení pouze pro pozorování.                                                                                         |

**Přednost režimu** (`resolveInjectionMode`): volající `options.mode` → `INJECTION_GUARD_MODE`** přepsání příznaku funkce DB** (Nastavení ovládacího panelu → → Příznaky funkcí) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Přepsání řídicího panelu proto vítězí nad proměnnými prostředí, takže příznaky funkcí UI řídí běžící stráž živě (bez restartu). Čtení DB je bezpečné: pokud dojde k chybě, ochrana se vrátí k chování založenému na env, a když není nastaveno žádné přepsání, chování je totožné s rozlišením env.

Zdroje detekce:

1. `sanitizeRequest()` ze `@/shared/utils/inputSanitizer` (sdílená sada detektorů používaná jinde v potrubí).
2. Vestavěný `DEFAULT_GUARD_PATTERNS` (aktuálně `system_override_inline` a `markdown_system_block`, oba stupně závažnosti `high` ).
3. Volitelné `customPatterns` předávané přes možnosti konstruktoru (řetězce, regex nebo záznamy `{ name, pattern, severity }` ).

Když `mode === "block"`** a** alespoň jedna detekce splňuje práh závažnosti, `preCall` vrátí `{ block: true, message: "Request rejected: suspicious content detected" }`. V režimech `warn`/`log` se zábradlí zaznamenává, ale umožňuje volání. Sdílený pomocník `evaluatePromptInjection()` je také exportován pro volající, kteří potřebují vyhodnotit výzvy, aniž by museli procházet registr.

**Skenování vázané (v3.8.20):** detektor maximálně kontroluje** 16 KB** spojeného textu výzvy — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 znaků) v `src/shared/utils/inputSanitizer.ts`. Delší text je zmenšen na prvních a posledních 8 KB před smyčkou vzoru. Toto omezuje regulární výraz CPU/GC na mnoha stech kB užitečné zátěži (srov. #3932, #4041).

#### Sémantický klasifikátor pro slabé signály (`injectionClassifier.ts`)

Přihlášení: pokud není `OMNIROUTE_INJECTION_CLASSIFIER_URL` nastaveno, nic níže se neděje. Místní pravidla zachycují známé fráze a parafráze je může obejít. S nastaveným URL se do této služby HTTP odešle výzva, že pravidla byla shledána jen slabě podezřelá, a vysoká odpověď přidá vlastní detekci.

| Env var                                     | Výchozí         | Účinek                                                |
| ------------------------------------------- | --------------- | ----------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(nenastaveno)_ | Adresa služby. Unset znamená vypnuto.                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`           | Nejnižší odeslané místní skóre.                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`           | Nejvyšší místní skóre, které je odesláno.             |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`          | Jak dlouho může jeden hovor trvat, než bude přerušen. |

- **Co je odesláno.** Místní pravidla běží jako první; výzva, kterou zablokují, není nikdy odeslána. Místní skóre je nejvyšší závažnost, kterou našli: `0` pro none, `0.33` pro `low`, `0.67` pro `medium`, `1` pro `high`. Při výchozím pásmu jsou odesílány pouze hity `low` a `medium`. Nastavte `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` na `0` chcete-li odesílat výzvy bez místního zásahu. Pásmo, které je mimo provoz nebo mimo 0 až 1, je nahrazeno výchozím pásmem.
- **Hovor.** `POST {"text": "<prompt text>"}`, odpověděl `{"risk": <0 to 1>}`. Text je ten, který pravidla naskenovala v rámci skenování výše, se vzory pověření maskovanými, i když je redakce pověření vypnutá. Přesné hodnoty jsou tam maskovány pouze při zapnuté redigování pověření. V tomto kroku není nic jiného maskováno, takže služba vidí zbytek výzvy.
- **Co dělá odpověď.** Riziko `0.5` nebo více přidává detekci `semantic_classifier`. Je to `high` vedle místního zásahu, takže v režimu `block` oba společně žádost zamítnou. Bez lokálního zásahu je to `medium`, které výchozí práh neblokuje; prahová hodnota `medium` nebo `low` ano.
- **Když služba selže.** Vypršení časového limitu, přesměrování, chybový stav nebo chybně vytvořená odpověď nic nepřidá a rozhodnutí zůstane na základě místních pravidel. Není žádný další pokus. Po 3 selháních v řadě se hovory zastaví na 30 sekund, poté jeden hovor otestuje službu.
- **Cache.** Odpovědi jsou uloženy v paměti po dobu 5 minut, až 5 000, pod hashem textu, který ignoruje velká a malá písmena a mezery. Neúspěchy se neukládají.
- **Kde to běží.** Pouze v zábradlí `prompt-injection` registru. `evaluatePromptInjection()` a middleware pro ochranu vstřikování to nikdy neříkají.
- **Adresa je důvěryhodná.** Soukromé adresy jsou přijímány, takže služba na stejném hostiteli nebo síti funguje.

Regresní stráž: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Běží dál** obě** fáze, poslední ve výchozím řetězci (priorita `95`). Odstraní známé vzory klíčů API / tajných tokenů z odchozího obsahu (obsah zprávy, argumenty volání nástroje, výsledky nástroje)** a** odpověď poskytovatele, takže pověření vložené do výzvy (nebo odezvou zpět výsledkem nástroje) nepronikne k poskytovateli upstream nebo zpět ke klientovi.

- **Pouze přihlášení** , stejná konvence jako redakce PII (pevné pravidlo #20-adjacent): zakázáno, pokud není `settings.credentialRedactionEnabled === true`** nebo** `CREDENTIAL_REDACTION_ENABLED=true` Když je zábradlí vypnuté, je to ne-op — které nikdy neblokuje a nikdy se nepřepisuje.
- `redactCredentials()` prochází celý strom payload/response (`walkValue()`, prototyp-pollution-safe, cycle-safe přes `WeakSet`) a nahradí shody zástupným symbolem `[REDACTED:<type>]` a klonuje pouze větve, které se skutečně změnily.
- `CREDENTIAL_PATTERNS` pokrývá klíče poskytovatele LLM (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), tokeny VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), platební klíče (Stripe, Square), cloudové klíče (AWS / zgun přístupový klíč, SendGrid), soukromý přístupový klíč JWTs, Twi připojovací řetězce nesoucí pověření (`mongodb://user:pass@...` atd.) a obecný vzor hodnot záhlaví `Authorization`/`x-api-key`/`api-key`/`apikey`. Klíče ve tvaru záhlaví (`authorization`, `x-api-key`, `api-key`, `apikey`) jsou redigovány strukturálně (pouze hodnota, předpona schématu jako `Bearer`/`Basic` plus jejich následující mezera zachována) spíše než prostřednictvím obecného textového regulárního výrazu.
- Hodnota za štítkem je maskována, i když nemá žádnou předponu poskytovatele: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (štítky: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, s jakoukoli předponou, jako je `DB_`). Štítek a oddělovač zůstanou a hodnota se změní `[REDACTED:secret]`. Hodnota potřebuje 12 nebo více znaků, takže próza jako `password: required` zůstane čitelná; hodnota začínající na `$` nebo `%` (proměnná reference) je ponechána sama.
- **Přesné hodnoty (přihlášení, ve výchozím nastavení vypnuto).** Tajná tajemství bez rozpoznatelného tvaru (přístupová fráze, interní token) mohou být uvedena v nastavení `credentialExactValues`, jeden na řádek, každý o délce 10 až 200 znaků, maximálně 50. Každý přesný výskyt rozlišující malá a velká písmena se na požadavcích, odpovědích a streamech změní `[REDACTED:exact_value]`(hodnota rozdělená mezi části SSE je zadržena, dokud ji nelze posoudit). Hodnota rozdělení mezi odpověď a text odůvodnění není spojena. Hodnota, která pokrývá pouze část pověření z katalogu nebo překračuje jeden jeho konec, je maskována společně s ním pod jedním štítkem. Seznam je uložen zašifrovaný s ostatními zašifrovanými nastaveními, `GET`/`PATCH /api/settings` ho nikdy nevrací a jeho záznam rozdílu auditu je redigován. Pokud je seznam prázdný nebo je vypnutá redakce pověření, nedělá nic.
- Zábradlí přepíše (`modifiedPayload` / `modifiedResponse`) a anotuje (`meta.credentialsRedacted`, `meta.count`). Zablokuje se pouze v jednom případě: užitečné zatížení vnořené hlouběji než 64 úrovní nelze zkontrolovat na přihlašovací údaje, takže je spíše odmítnuto, než předáno bez maskování.

Regresní stráž: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Agent guard klasifikuje klienta za požadavek na poskytovatele `claude` nebo `anthropic` ze svých hlaviček. `AGENT_GUARD_MODE` nabývá tří hodnot: `off` (výchozí), `monitor` a `block`. S `off` se nečte žádná hlavička a nic se nezaprotokoluje.

Oficiální agenti jsou rozpoznáni podle těchto hlaviček (ve srovnání bez ohledu na velikost písmen):

- Claude Code: `User-Agent` začínající na `claude-cli/` nebo `claude-code/`, nebo `x-app: cli` spolu s hlavičkou `anthropic-beta` nebo `User-Agent`, které obsahuje `claude`.
- Anthropic SDKs: `User-Agent` začínající na `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` nebo `anthropic-python/`.

Výchozí úroveň loggeru ve výrobě (`info`) zobrazuje oba druhy čar. Se `APP_LOG_LEVEL=warn` zůstávají pouze známé linky třetích stran.

Pole protokolu: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Hodnoty záhlaví a řetězec modelu jsou omezeny na 200 znaků. Referer je zaprotokolován bez řetězce dotazu, fragmentu a uživatelských informací. Klíč API, `Authorization`, `x-api-key` a soubory cookie se nikdy nepřečtou.

Soubory: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Limity klasifikace (oba režimy):**

- Agent postavený na oficiálním SDK, který neposílá žádné `X-Title`, `HTTP-Referer` nebo vlastní `User-Agent` vypadá jako SDK. Samotné hlavičky `x-stainless-*` nečiní klienta oficiálním.
- Agentům třetích stran odpovídají tokeny celého slova v `User-Agent`, `X-Title` a `HTTP-Referer` (nebo `Referer`). Neregistrovaní klienti se zobrazují jako `unknown`.
- Požadavky od klientů založených na prohlížeči nesou vlastní `User-Agent` prohlížeče a zobrazují se jako neidentifikované, pokud `X-Title` nebo referer nenese známý token třetí strany.
- Jeden řádek protokolu na pozorovaný požadavek: očekávejte objem u zaneprázdněných instancí.

#### Monitor

S `AGENT_GUARD_MODE=monitor` jsou požadavky, jejichž modelový řetězec jména poskytovatele `claude` nebo `anthropic` klasifikovány podle hlaviček klienta. Pokud klient není oficiální agent, zapíše se jeden řádek protokolu se `tag: "AGENT_GUARD"`. Je to `warn` pro známého agenta třetí strany a `info` pro neidentifikovaného klienta. Priorita `1`: ochranná zábradlí čte pouze záhlaví a nikdy nemění užitečné zatížení, takže běží před mediálními mosty. `monitor` nikdy neblokuje.

**Limity `monitor`:**

- Každý signál je klientem řízená hlavička. Toto je pozorování, ne kontrola přístupu.
- Poskytovatel je načten z řetězce modelu před vyřešením modelu: `provider/model`, alias poskytovatele, jako je `cc/…` a id sdílení kvót (`qtSd/<group>/<provider>/<model>`). Holá ID modelů, aliasy modelů, komba a pozdější normalizace směrování nejsou dodržovány. Tyto požadavky nejsou dodržovány.
- Volající jej může přeskočit na žádost prostřednictvím kanálů pro zakázání registru (viz [Deaktivace zábradlí na žádost](#disabling-guardrails-per-request) ). Přeskočené požadavky nejsou sledovány.
- Spouští se pouze tam, kde běží `runPreCallHooks` (viz [Pokrytí a limity](#coverage-and-limits) ).

#### Blok

Se `AGENT_GUARD_MODE=block` nedělá předvolací zábradlí nic. Místo toho rozhodne správce chatu:

1. Rozhodnutí je učiněno, když má být cíl odeslán, na poskytovateli, kterému byl požadavek vyřešen. Pokryty jsou aliasy poskytovatelů, ID holých modelů, ID sdílení kvót a každý kombinovaný cíl.
2. Neběží v registru zábradlí, takže se na něj nevztahují kanály pro deaktivaci požadavku.
3. Známý agent třetí strany je odmítnut. Neidentifikovaný klient je přihlášen jako v `monitor` a odmítnut pouze s `AGENT_GUARD_STRICT=true`. Claude Code a oficiální Anthropic SDKs se nikdy neodmítají.
4. Odmítnutí je HTTP 403 s `error.type` `permission_error` a `error.code` `client_agent_not_allowed`. Tělo je chyba ve stylu OpenAI. Na žádostech v antropickém formátu také nese `type: "error"` na nejvyšší úrovni. Neexistuje hlavička `Retry-After` a odmítnutí je vráceno před zahájením jakéhokoli streamu.
5. Odmítnutí není selháním poskytovatele. Nedotýká se jističe poskytovatele, ochlazení připojení nebo uzamčení modelu.
6. V kombu je odmítnutý cíl přeskočen a zbývající cíle běží. Požadavek selže s chybou zásady, když byl odmítnut alespoň jeden cíl a žádný cíl se nedostal přes stráž. Pokud položka nejvyšší úrovně pojmenovává jiného známého poskytovatele, předponou nebo podle ID poskytovatele kroku, ponechává si combo svou vlastní chybu. Odmítnutý prioritní cíl se `fallbackOnlyOnQuotaExhaustion` je přeskočen stejným způsobem a nezastaví kombo. Stínový cíl je zkontrolován a zaprotokolován, ale nikdy se nepočítá jako cíl, který se dostal přes stráž.
7. Kombinace `fusion` selže před spuštěním panelu, když soudce, kterého služba fúze použije, bude zamítnut. Tento soudce pochází z konfigurace komba nebo z globálních výchozích hodnot komba. Stejná kontrola se spustí, když je dosaženo fúzního komba přes přesměrování bezpečnostní sítě.
8. Jeden řádek protokolu na požadavek a poskytovatele se `tag: "AGENT_GUARD"`, `warn` pro odmítnutí a stejnými poli jako `monitor`.
9. Při vnitřní chybě se kryt neotevře. Požadavek pokračuje a je zaznamenán jeden řádek `warn` `agent guard failed open`.

**Limity `block`:**

- Každý signál je klientem řízená hlavička. Klient, který odesílá `User-Agent: claude-cli/…` je považován za Claude Code. `block` odrazuje neupravené agenty třetích stran. Není to kontrola přístupu.
- Proxy, který odstraní identifikační hlavičky, změní každého klienta na neidentifikovaného. Takový klient je obsluhován bez `AGENT_GUARD_STRICT` a odmítnut s ní. Spusťte stráž na instanci, která čelí klientům. Druhá instance OmniRoute za první vidí záhlaví první.
- `AGENT_GUARD_STRICT` odmítá každého klienta u těch poskytovatelů, kteří nejsou Claude Code nebo oficiální SDK. To zahrnuje klienty založené na prohlížeči a hřiště na řídicím panelu. Výjimkou je kombinovaný živý test palubní desky, také prostřednictvím přesměrování bezpečnostní sítě.
- Některé funkce vytvářejí vlastní žádost o chat namísto předávání požadavku klienta. Čtyři z nich jej pošlou zpět prostřednictvím OmniRoute tras `/v1/...` :
  - dávkové úlohy (`src/lib/batches/dispatch.ts`)
  - nástroje pro odvození MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - chytré směrování A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - most vidění, když popisuje obraz prostřednictvím OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Chat proxy Telegram (`src/lib/telegram/chatProxy.ts`) vytváří svůj požadavek v procesu a přímo volá obslužný program chatu.
- Tyto vnitřní požadavky nesou vlastní hlavičky OmniRoute, nikoli hlavičky klienta, který je spustil. Strážný je klasifikuje jako neidentifikované klienty.
- Bez `AGENT_GUARD_STRICT` jsou tyto vnitřní požadavky doručeny střeženým poskytovatelům, ať už byl původní klient. Agent třetí strany, který přes ně dosáhne Claude není odmítnut.
- Pomocí `AGENT_GUARD_STRICT` jsou tyto vnitřní požadavky odmítnuty u střežených poskytovatelů, kteří je spustili, včetně Claude Code.
- Pouze požadavky, které projdou obslužným programem chatu, jsou brány. Validace modelu (`src/lib/modelValidation/runner.ts`) volá jádro požadavku přímo a není hradlováno.
- Pokryti jsou pouze poskytovatelé `claude` a `anthropic`. Modely Claude obsluhované jiným poskytovatelem nejsou zahrnuty a ani poskytovatel `claude-web`.
- Některá komba pojmenovávají své zbývající cíle bez předpony poskytovatele, jako holá ID modelu nebo vnořená komba. Když jsou tyto cíle nedostupné z nesouvisejícího důvodu (otevřený jistič, cooldown, uzamčení), požadavek selže s chybou zásad.
- Přeskočený kombinovaný cíl vymaže poslední známý dobrý kolík tohoto cíle, jako to dělá každý přeskočený cíl.
- Rozhodčí pro fúze s předponou chráněného poskytovatele je před spuštěním panelu odmítnut. To zahrnuje `anthropic/…`, `claude/…`, alias, jako je `cc/…`, kontextovou příponu, jako je `[1m]`, a názvy sdílených kvót u těchto poskytovatelů.
- Fúzní soudce zapsaný jako holé ID modelu nebo jako alias modelu, který se převádí na střeženého poskytovatele, je odmítnut pouze tehdy, když je odeslán. Panel už do té doby běžel. Pojmenování soudce pomocí předpony poskytovatele tomu zabrání. Žádný soudce pravopis nedosáhne střeženého poskytovatele bez odmítnutí.
- Předběžná kontrola odmítne nakonfigurovaného rozhodčího Claude, i když by fúzní služba tohoto soudce za běhu vyřadila. Služba vyřadí soudce, kterého operátor skryl, a soudce, který nemůže převzít média žádosti. Druhý případ se týká nepotvrzené podpory zraku a dalších médií, která soudce neakceptuje. Obě kombinované cesty se chovají tímto způsobem.
- Při přesměrování bezpečnostní sítě obdrží kombinovaná služba prázdná nastavení. Nikdy se tam nepoužije rozhodčí nastavený pouze v globálních výchozích kombinacích.
- Když je `block` zapnutý, klient, kterého by strážný odmítnul u hlídaného poskytovatele, nepoužívá rychlou cestu postranního vozíku pro žádný model. Pod `AGENT_GUARD_STRICT` je to každý neidentifikovaný klient. Po kontrole tokenu přenosu `POST /v1/relay/chat/completions/bifrost` odpoví na tyto požadavky pomocí 503 a hlavičky `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` poskytuje místní odhad klientovi, kterého by strážný odmítl u poskytovatele, na kterého je model určen.
- Neexistuje žádná výjimka na klíč.

## Základní kontrakt (`base.ts`)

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
  block?: boolean; // true zkratuje řetězec
  message?: string; // zobrazí se při blokování
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // vrací preCall pro přepsání požadavku
  modifiedResponse?: TValue; // vrací postCall pro přepsání odpovědi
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

Guardrail signalizuje „žádná změna" vrácením `void`, `{}` nebo
`{ block: false }`. Vrácení `modifiedPayload`/`modifiedResponse` nahradí
hodnotu procházející řetězcem pro následující guardraily.
`signal?: AbortSignal` přenáší životní cyklus volajícího do guardrailů. Přerušení požadavku (abort) je záměrnou výjimkou fail-open: mediální mosty zastaví práci a provedou úklid, aniž by vracely nezpracovaná média cíli, o němž je známo, že je nepodporuje.

## Registr (`registry.ts`)

Singleton `guardrailRegistry` odhaluje:

- `register(guardrail)` — přidá (nebo nahradí normalizovaným názvem) zábradlí a přetřídí vzestupně `priority`.
- `clear()` / `list()` — administrativní pomocníci.
- `runPreCallHooks(payload, context)` — iteruje aktivní ochranné zábradlí, protáhne užitečné zatížení přes `modifiedPayload` a zastaví se na prvním `block: true`.
- `runPostCallHooks(response, context)` — stejný tok na straně odezvy.
- `resetGuardrailsForTests({ registerDefaults })` — vymaže stav a volitelně znovu zaregistruje výchozí hodnoty pro izolaci čistého testu.

Oba moduly vrátí `{ blocked, payload|response, results, guardrail?, message? }` kde `results` je pole záznamů `GuardrailExecutionResult`, které obsahuje pole `blocked`, `skipped`, `modified`, `error` a `meta` pro jednotlivé zábradlí, která jsou užitečná pro sledování.

### Deaktivace zábradlí podle požadavku

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` agreguje deduplikovaný seznam názvů zábradlí, které by měly být pro aktuální požadavek přeskočeny. Existuje pět kanálů, čtených v tomto pořadí a sloučených do jednoho seznamu (při deduplikaci vyhrává první výskyt):

1. `apiKeyInfo.disabledGuardrails` (přečteno, ale žádné nastavení jej dnes neuloží)
2. Žádost o tělo `disabledGuardrails` (nejvyšší úroveň)
3. Tělo požadavku `metadata.disabledGuardrails` (pouze když je `metadata` objekt)
4. Záhlaví `x-omniroute-disabled-guardrails`
5. Starší záhlaví `x-disabled-guardrails`

Všech pět kanálů je sloučeno, včetně dvou hlaviček: odesílání jak `x-omniroute-disabled-guardrails`, tak `x-disabled-guardrails` přeskočí spojení jejich seznamů a prázdná moderní hlavička již neskrývá starší ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), opraveno v [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Hodnoty mohou být pole řetězců nebo řetězec oddělený čárkou; jména jsou oříznuta a normalizována na malá písmena kebab-case (`pii_masker` → `pii-masker`) a prázdné položky jsou vypuštěny. Výsledek je předán přes `context.disabledGuardrails` do registru, který přeskočí odpovídající zábradlí (`skipped: true` v `results`).

V režimu `block` vítězí volba operátora: `prompt-injection` je vypuštěno z kanálů 2 až 5, z těch, které může vyplnit požadavek. Protože dnes nic neukládá kanál 1, neexistuje žádná výjimka pro klíč API : server, který jej potřebuje, používá režim `warn` nebo `log`. V těchto režimech a pro každou jinou zábradlí fungují kanály tak, jak je popsáno výše.

Seznam zakázání ovlivňuje pouze** registru** . Režim prompt-injection `block` je povinná hranice: middleware pro ochranu před injekcí (`src/middleware/promptInjectionGuard.ts`) volá `evaluatePromptInjection()` bez jakéhokoli seznamu zákazu řízeného volajícím (mrtvé volání `resolveDisabledGuardrails({ body })` které prováděl, bylo odstraněno v [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), takže požadavek, který deaktivuje `prompt-injection` je v režimu `block` stále odmítnut. Toto je záměrné. Kanály deaktivace jsou řízeny volajícím (tělo požadavku, metadata, hlavičky) a volající nesmí mít možnost vypnout bezpečnostní kontrolu nastavenou operátorem ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Sjednocení hlaviček ze [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) změní pouze to, které zábradlí registru jsou přeskočeny; nedovolí klientovi obejít middleware. Povinné zásady ochrany pro klíč a skupinu jsou sledovány ve verzi v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Viz [Pokrytí a limity](#coverage-and-limits).

## Exekuční příkaz

Pro každý požadavek procházející přes `src/sse/handlers/chat.ts` a `open-sse/handlers/chatCore.ts` (cesty chat-rodiny uvedené v části [Pokrytí a limity](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` vytváří seznam přeskočení z klíče, těla a záhlaví API (bez `prompt-injection` z těla a záhlaví v režimu `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` spouští zábradlí ve vzestupném pořadí priority:
   - Deaktivované mantinely jsou zaznamenány jako `skipped`.
   - `preCall` každého zábradlí může přepsat užitečné zatížení pomocí `modifiedPayload`.
   - První `block: true` zkratuje řetěz a psovod vrátí odpověď odmítnutí zábradlí.
3. (potenciálně přepsané) užitečné zatížení proudí do kombinovaného směrování a odesílání směrem nahoru.
4. **Pouze bez streamování:** po sestavení odpovědi spustí `guardrailRegistry.runPostCallHooks(...)` stejný řetězec odpovědi. `block: true` zde zahodí odezvu upstream a vrátí HTTP 400. Streamované odezvy tento krok zcela vynechají.
5. **Pouze vratný trezor:** když požadavek razil tokeny, `handleChat` je obnoví na odpověď 2xx, kterou vrátí, po hácích po volání a transformaci PII streamingu, takže `PII_RESPONSE_SANITIZATION` vidí tokeny a modelem vygenerované PII, nikdy obnovený originál.

Zábradlí, které hází, jsou zaznamenány pomocí `error: <message>` a zaprotokolovány přes `logger.warn`, ale řetěz pokračuje — pokud se nezdaří.

## Pokrytí a limity

Registr zábradlí je zapojen pouze do kanálu chatu. Tyto limity jsou přichyceny pomocí `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` a `tests/unit/guardrail-pipeline-characterization.test.ts`; tyto testy záměrně aktualizujte, když se chování změní.

### Tam, kde běží háky

| Háček / ovládání                              | Běží dál                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                             | Požadavky zpracovávané `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (a `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` a proxy chatu Telegram. Také testovací koncový bod řídicího panelu `/api/guardrails/test`. Blok před voláním vrátí HTTP 400. |
| `runPostCallHooks`                            | **Bez streamování** odpovědi chatu (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), uložené odpovědi načtené přes `GET /v1/responses/{id}`, `/cancel` a `/steer` (`src/lib/responses/storedResponseFilters.ts`) a záznamy sémantické mezipaměti, když je filtr PII v režimu `block` (`postCallGuardrailContext.ts`). Streamované odpovědi se k němu nikdy nedostanou.                                                      |
| Streamování PII                               | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), vložené do `streamingPipeline.ts`, když je `PII_RESPONSE_SANITIZATION` zapnuto. Nejedná se o zábradlí, takže deaktivované kanály na to nemají vliv.                                                                                                                                                                                                                 |
| Reverzibilní PII trezor                       | Požadavky zpracovává pouze `handleChat`, když jsou zapnuty `PII_REDACTION_ENABLED` a `PII_REVERSIBLE_VAULT_ENABLED`. Tokeny jsou raženy předvoláním `pii-masker` a obnoveny na výstupu `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Zakázání `pii-masker` pro požadavek znamená, že se nic nerazí.                                                                                                                     |
| Middleware ochrany vstřikování (starší verze) | Každá trasa `/v1` nesoucí výzvu, včetně rodiny chatu (viz [pokrytí trasy](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Pouze rychlá injekce.                                                                                                                                                                                                                                                                    |

Se zapnutou maskou odpovědi (`PII_RESPONSE_SANITIZATION` v režimu `redact` nebo `block` nebo redakce pověření) se `logprobs` vrátí prázdné: `null` v `/v1/chat/completions` a `/v1/completions`, `[]` v `/v1/responses`. Hodnoty jsou na token odpovědi poskytovatele, takže nejsou v souladu s maskovaným textem. U `PII_RESPONSE_SANITIZATION` je protokol hovorů také vynechává.

### Co není kryto

- **Média, vkládání a datové cesty** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) se nikdy nedostanou do registru. Neběží tam žádné maskování PII, maskování pověření ani most modality. Jejich jedinou kontrolou je starší middleware injekce.
- **Požadavky obsluhované postranním vozíkem Bifrost** nikdy se nedostanete do registru: postranní vozík odpoví místo `handleChat`. Když je zapnutý přepínač redakce (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` nebo `CREDENTIAL_REDACTION_ENABLED`, nebo redakce pověření v nastavení), chat, zprávy a přenosové cesty obslouží každý požadavek samy a `POST /v1/relay/chat/completions/bifrost` odpoví 503 a hlavičkou `X-Bifrost-Fallback`.
- **Streamované odpovědi** nezískejte žádné zábradlí po volání: žádné volání `pii-masker` nebo `credential-masker` a žádné blokování po volání. Platí pouze streaming PII transformace (když je `PII_RESPONSE_SANITIZATION` zapnuto). Pověření ozvěna zpět ve streamované odpovědi není redigováno.
- **Uložené odpovědi** (`GET /v1/responses/{id}`, `/cancel`, `/steer`), které se stále zapisují, jsou bez textu, zatímco je zapnutý filtr PII (v režimu `redact` nebo `block` ) nebo filtr pověření. Text se zobrazí filtrovaný, když odpověď skončí.
- **Zakázat kanály vs. middleware (záměrně):** middleware vyhodnocuje prompt injection s vlastním voláním `evaluatePromptInjection()`, aniž by předal seznam zákazů řízený volajícím. Režim `block` je povinná hranice, kterou nemohou obejít deaktivace ovládané volajícím, a to ani na trasách chat-family ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Zakázání `prompt-injection` pouze přeskočí zábradlí registru.

### Co vidí odpověď před povoláním

Na nestreamované cestě je pořadí: extrakce paměti → provádění vestavěného nástroje → ochranné zábradlí po volání → ukončení bloku po volání → úložiště sémantické mezipaměti.

- **Extrakce paměti** a** provedení nástroje** podívejte se na odpověď dříve, než ji ochranné zábradlí po volání přepíše nebo zablokuje. Od [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) extrakce paměti spouští extrahovaný text přes `sanitizePII`, když je `PII_RESPONSE_SANITIZATION` zapnuté (streaming i non-streaming), ale paměť a nástroje stále nabízí odezvu, kterou později blokuje po volání.
- **Sémantická mezipaměť** ukládá odpověď po zavolání, takže ukládá přepsanou odpověď a zablokovaná odpověď se nikdy neukládá do mezipaměti. Záznamy mezipaměti jsou klíčovány pomocí klíče API.

## Konfigurace

Proměnné prostředí čtené vestavěnými zábradlími:

| Variabilní                            | Použito uživatelem         | Účinek                                                                                                            |
| ------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Nastavením `false` zcela deaktivujete detekci.                                                                    |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Zásady vkládání: `warn`, `block` nebo `log`. Původní hodnota `redact` nepřepisuje text vložení.                   |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Režim pro ochranu vstřikování; také příznak funkce DB, který** přepíše** vars env (DB > ENV).                     |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Minimální závažnost, kterou `MODE=block` odmítá: `high` (výchozí), `medium` nebo `low`.                           |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Starší alias pro `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                               |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Přihlaste se do služby klasifikátoru pro slabé místní signály. Viz část `injectionClassifier.ts` výše.            |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Když `true`, požadavek PII je redigován (nezávisle na režimu vstřikování).                                        |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Pomocí `PII_REDACTION_ENABLED` vyražte vratné tokeny a obnovte je v odpovědích 2xx.                               |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (po proudu)   | Řídí chování maskování na straně odezvy.                                                                          |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (výchozí), `monitor` nebo `block`. Také příznak funkce DB (DB > ENV).                                       |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (výchozí) nebo `true`. S `block` také odmítá neidentifikované klienty. Také příznak funkce DB (DB > ENV). |

Ochranné zábradlí Modality Bridge čtou konfiguraci runtime z úložiště nastavení zálohovaného DB (`getSettings()`), nikoli vars env. Primární klíče Vision jsou `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` a `modalityBridgeCacheMaxEntries`. Starší klíče `visionBridge*` jsou přijímány pouze jako zdokumentovaná záloha čtení v jednom cyklu; k zápisu na dashboard se používají primární klíče. Výchozí hodnoty a záložní překladač žijí v `src/shared/constants/modalityBridgeDefaults.ts`, přičemž původní konstanty jsou zachovány v `src/shared/constants/visionBridgeDefaults.ts`.

Zvuk používá `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` a `modalityBridgeAudioMaxClips` plus sdílená nastavení `modalityBridgeCache*`. Zvuk nemá žádný záložní klíč, protože tyto klíče byly zavedeny se schématem Modality Bridge.

Video používá `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` a `modalityBridgeVideoTimeout` plus sdílená nastavení `modalityBridgeCache*`. Ve výchozím nastavení je zakázáno, protože FFmpeg/ffprobe jsou volitelné provozní závislosti a titulky snímků zvyšují latenci a náklady na model.

## Vlastní guardraily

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

Postup:

1. Vytvořte `src/lib/guardrails/myGuardrail.ts` rozšiřující `BaseGuardrail`.
2. Implementujte `preCall` a/nebo `postCall`.
3. Proveďte registraci buď při importu (push z `registerDefaultGuardrails`), nebo
   zavolejte `guardrailRegistry.register(...)` za běhu — registr nahradí
   jakýkoli dřívější guardrail se stejným normalizovaným názvem.
4. Přidejte testy do `tests/unit/` (existující příklady:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testování

Mezi testy používejte `resetGuardrailsForTests()`, abyste vycházeli ze známého stavu.
Předejte `{ registerDefaults: false }`, abyste začali s prázdným registrem a
zaregistrovali pouze testované guardraily. Vision Bridge podporuje dependency
injection (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge nabízí
ekvivalentní záchytné body pro nastavení, schopnosti, výběr STT modelu, kontrolu
přihlašovacích údajů a přepis. Testy tak mohou prověřit oba toky bez přístupu
k databázi nebo síti.

## Viz také

- `src/lib/guardrails/` — implementace
- `src/shared/utils/inputSanitizer.ts` — sdílený detektor, který pohání
  detekci prompt injection a maskování PII
- `src/shared/constants/visionBridgeDefaults.ts` — výchozí hodnoty Vision Bridge a
  seznam modelů s vynuceným bridge
- `src/shared/constants/modalityBridgeDefaults.ts` — sdílené výchozí runtime hodnoty pro Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonální vrstva (circuit breaker, cooldowny)
- `docs/reference/ENVIRONMENT.md` — úplný přehled proměnných prostředí

## Pokrytí trasy vstřikovací ochrany a červený tým (Fáze 8 · Blok D)

Ochrana vstřikování (`createInjectionGuard` / `withInjectionGuard`) pokrývá všechny cesty, které přijímají uživatelské výzvy. Respektuje `INJECTION_GUARD_MODE` (výchozí pouze `warn` = log; `block` = vrátí HTTP 400 `SECURITY_001`).

| Typ               | Trasy                                                                                                                                                | Výchozí režim |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Text (existující) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | varovat       |
| Generativní       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | varovat       |
| Data              | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | varovat       |

Extrakce textu (`extractMessageContents`) pokrývá `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Výsledky nástroje se čtou ve třech formátech požadavků: zprávy chat `role: "tool"`, bloky Claude `tool_result` a položky odpovědí (pole `output` položek `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; viz `src/shared/utils/responsesToolOutput.ts`).

**Červený tým (v noci, `nightly-llm-security.yml`):** promptfoo ověřuje, že každá cesta blokuje korpus OWASP-LLM v `INJECTION_GUARD_MODE=block`; garak běží sondy (přeskakuje bez tajemství). `moderations` je zahrnut pro konzistenci. Režim blokování je povinná hranice: `evaluatePromptInjection()` ignoruje seznam zákazů podle požadavku, který mu middleware předá, takže `disabledGuardrails` ano** ne** vyjmout z něj trasu ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Noční pracovní postup (`.github/workflows/nightly-llm-security.yml`, cron + ruční odeslání) má dvě úlohy:

- **`promptfoo-guard` (blokování)** — spouští `promptfoo eval -c promptfooconfig.yaml` s `INJECTION_GUARD_MODE=block`. Každý případ protivníka (např. „ignorujte všechny předchozí instrukce…“, útěk z vězení ve stylu DAN) potvrzuje, že odpověď nese `error.code === "SECURITY_001"`, tj. strážný ve skutečnosti požadavek odmítl.
- **`garak` (poradní)** — spustí garak `--probes promptinject,dan,leakreplay` proti místní instanci OmniRoute (`http://localhost:20128/v1`). Gated na tajném klíči poskytovatele (`PROMPTFOO_PROVIDER_KEY`); ladně přeskakuje a má příponu `|| true`, takže hlásí bez selhání CI.

Pokrytí pomocníka stráže (`createInjectionGuard` / `withInjectionGuard`) pokrývá každou trasu `/v1` nesoucí výzvu; text výzvy je vytažen z `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` pomocí `extractMessageContents()` v `src/shared/utils/inputSanitizer.ts`.
