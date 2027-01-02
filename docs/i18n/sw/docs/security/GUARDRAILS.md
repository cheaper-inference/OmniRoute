# Guardrails (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Chanzo cha ukweli:** `src/lib/guardrails/`

Walinzi hutekeleza mabadiliko ya usalama, sera na maudhui kwenye mpaka kati ya OmniRoute na watoa huduma wa juu. Kila kituo cha ulinzi kinaweza kukagua (na kwa hiari kukataa, kubadilisha, au kufafanua) ombi la upakiaji (`preCall`) na majibu ya juu (`postCall`).

Mfumo ni** kushindwa-wazi** : ikiwa safu ya ulinzi itarusha wakati wa kutekeleza, sajili hurekodi hitilafu na kuendelea na mlinzi unaofuata badala ya kushindwa ombi. Kuzuia ni uamuzi wa wazi (`block: true`), kamwe sio ajali. Isipokuwa moja ni ombi lililoghairiwa: wakati `signal` ya mpigaji simu imefutwa, mlinzi wa kutupa hukataa kukimbia kwa ndoano badala ya kurukwa.

kulabu kufanya** sivyo** endesha kwa kila njia au kila jibu. Soma [Chanjo na vikomo](#coverage-and-limits) kabla ya kutegemea ulinzi kama udhibiti wa usalama.

## Walinzi Waliojengwa Ndani

Usajili hupakia kiotomatiki safu hizi za ulinzi kwa mpangilio wa kipaumbele wa uingizaji (ona `registry.ts` → `registerDefaultGuardrails()`):

| Kipaumbele | Jina                | Hatua          | Faili                     |
| ---------- | ------------------- | -------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Nambari za kipaumbele cha chini zinaendeshwa** kwanza** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Muundo wa msingi wa GLM 5.3 na `glm-5.3-{low,high,max}` una metadata `supportsVision:false` registry/spec dhahiri. Vibadala vya GLM 5.3 vya Flash vinasalia kuwa vielelezo vya maono asilia. Njia ya Claude Code ya `/v1/messages` inaingia kwenye mnyororo wa ulinzi wa `handleChat` ulioshirikiwa** kabla** tafsiri ya Claude-to-OpenAI; nested `Read` tool-tokeo picha lazima zifafanuliwe au kushughulikiwa kabla ya tafsiri hiyo kuziinua hadi kwenye OpenAI `image_url` maudhui (#17069).

Huingilia maombi yenye picha yanayolengwa** mifano isiyo ya maono** na ama kuelekeza ombi lote kwa kielelezo chenye uwezo wa kuona au kubadilisha sehemu za picha kwa maelezo ya maandishi yanayotolewa na muundo wa maono unaoweza kusanidiwa kabla ya simu ya juu. Hii huruhusu watoa huduma wa maandishi pekee kushughulikia kwa uwazi upakiaji wa aina nyingi.

Mtiririko:

1. Ruka ikiwa muundo unaolengwa tayari unaauni maono (isipokuwa inaonekana kwenye orodha ya daraja la kulazimishwa `isVisionBridgeForcedModel`).
2. Chambua sehemu za picha kupitia `extractImageParts(messages)` (`visionBridgeHelpers.ts`), ambayo hutuma wajumbe kwa** kigunduzi cha umoja cha media** `detectMediaParts()` katika `open-sse/utils/mediaParts.ts` — chanzo kimoja cha ukweli kilichoshirikiwa na kichujio cha uoanifu cha mseto. Uchimbaji umeorodheshwa kwa maumbo ambayo `replaceImageParts` inaweza kugawanya nyuma (dondoo ↔ badala ya mkataba): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"`, na Responses API `input_image`. Picha zinazolingana zilizowekwa ndani ya Claude Code `tool_result.content` na matokeo ya zana za Majibu pia hutolewa na kubadilishwa katika njia zao asili; maumbo ya viashirio pekee ni nyenzo ya kichujio cha mchanganyiko na haijatolewa. Ruka ikiwa haijapatikana.
3. Tatua usanidi wa wakati wa kukimbia kupitia `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): vitufe vipya vya mipangilio `modalityBridge*` vimeshinda; funguo `visionBridge*` urithi zimebakia** kurudi nyuma kwa mzunguko mmoja** (dirisha la kurudi nyuma). Ruka kabla ya utiririshaji wa maudhui yoyote wakati daraja limezimwa.
4. Njia `auto` iliyojengewa ndani huamua na sheria za njia yenyewe: tazama [Picha kwenye njia ya `auto`](#images-on-an-auto-route).
5. Kwa modeli nyingine yoyote, kiteuzi cha modi (`modalityBridgeVisionMode`, tazama jedwali hapa chini) huamua kupitisha njia dhidi ya kuelezea. Njia mbadala hurejesha `modifiedPayload` ikiwa imebadilishwa `model` pekee, pamoja na meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Eleza njia: picha za kofia kwenye `maxImages`, tunga arifa ya kufahamu kazi, wasiliana na akiba ya maelezo, piga simu mfano wa maono** sambamba** (`Promise.allSettled`), na chonga sehemu za maandishi `[Image N]: <description>` mahali pake. Ufafanuzi usiofanikiwa hutoa `null`: picha mbichi imehifadhiwa kwa shabaha za unknown/vision-capable (#4012), lakini a** lengwa la moja kwa moja la maandishi pekee lililothibitishwa** au mseto wa kutoona sifuri hupata kipande cha maandishi `(unavailable — no vision-capable provider connected)` dhahiri kwa kila picha ambayo haijabainishwa, ikijumuisha mapungufu na picha zaidi ya kikomo cha kuelezea-simu (#17069). Mchanganyiko uliopo ambao haukufanikiwa wote unaelezea urejesho unabaki kuwa mahali pake (#8430).
7. Rejesha `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Kiteuzi cha modi (`modalityBridgeVisionMode`)

| Hali       | Chaguomsingi | Tabia                                                                                                                                                                                                                                                                                                  |
| ---------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`     | ✔            | Urithi wa urithi, ambao haujaguswa (#6640/#7204): miundo isiyo ya mchanganyiko hurejea kwenye muundo bora wa maono isipokuwa muundo asili tayari una vitambulisho vinavyoweza kutumika (basi eleza); malengo ya combo huelezea kila wakati.                                                            |
| `describe` |              | Daima eleza — kizuizi cha njia nyingine kimerukwa kabisa; mfano uliochaguliwa na mtumiaji hujibu kila wakati.                                                                                                                                                                                          |
| `reroute`  |              | Lazimisha upitie njia nyingine: mlinzi wa kielelezo-chenye sifa amezibwa. Njia ya pili-** lengo** mlinzi wa kitambulisho bado anatumika — wakati hakuna lengo linaloweza kutumika la maono, daraja huzuia kwa hitilafu dhahiri badala ya kuelezea au kutuma picha mbichi kwa lengo la maandishi pekee. |

Njia za kulazimishwa za mzunguko mfupi** kabla** auto heuristic inaendesha.

#### Picha kwenye njia ya `auto`

Picha za ombi kwa njia ya `auto` iliyojengwa ndani, au kwa jina lak ya moja, hufuata sheria maombi yake ya maandishi yanafuata (`src/sse/handlers/chat/autoRouteImages.ts`): akaunti ambazo ufunguo wa API haujumuishi hapo, akaunti na mifano ambayo ufunguo unaweza kutumia, `hidePaidModels`, `freeAccessPolicy`, orodha za mwonekano wa mfano, `excludeTosAvoid` na kiwango cha gharama cha njia,`free`, `subscription`, `thrifty`, `cheap` `floor`).

- **Njia ina muundo unaoruhusiwa unaosoma picha** (daima kwa `auto/vision`): ombi huweka picha zake na ni mifano hiyo pekee ndiyo inayoweza kulijibu, migongano iliyojumuishwa. Kwa taswira ya mbali URL, usafirishaji wa umbizo la Claude wa wahusika wengine na hesabu ya Msimbo MiniMax kama inline-pekee, ili njia mbadala inayoweza kujibu URL iweze kujibu. Anthropic ya API inapokea URL.
- **Miundo ya njia inasoma maandishi pekee** , kama katika `auto/qwen` yenye maandishi-pekee Qwen: kielelezo cha maono ambacho kinapitisha sheria sawa kinaelezea picha, na majibu ya njia. Mfano katika `modalityBridgeVisionModel` huenda kwanza wakati sheria zinaruhusu, kisha mifano katika `PREFERRED_IMAGE_DESCRIBERS`, kisha watoa huduma wengine kwa utaratibu wa njia, na mwisho mifano mingine ya mtoa huduma aliyeorodheshwa. Kwenye njia iliyo na kiwango cha gharama, miundo isiyolipishwa na yale ya usajili huenda baada ya ile iliyosanidiwa. Hadi majaribio matatu yanaenea juu ya mifano na akaunti, na kila mmoja anakaa kwenye akaunti iliyochaguliwa kwa ajili yake. Kielezi si lazima kilingane na kitengo au familia ya njia.
- **Mfano usioruhusiwa unasoma picha:** hakuna kingine kinachowachukua. Ombi linaendelea bila kubadilika, na meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

`describe` mode inaelezea picha hata wakati njia inaweza kuzisoma. `reroute` modi, `visionBridgeRerouteTextOnly` na picha ndani ya matokeo ya zana hufanya njia ijibu na vielelezo vya maono vinavyoruhusiwa badala ya yake. Njia huhifadhi jina lake, na nayo akaunti na ruhusa ufunguo unao hapo. Katika hali ya `reroute`, njia isiyo na muundo wa kuona unaoruhusiwa inakataa ombi kwa HTTP 400.

#### Eleza chaguo la mfano (`visionBridgeDescribers.ts`)

Muundo uliosanidiwa (`modalityBridgeVisionModel`, au chaguo-msingi) huitwa kwanza wakati mtoaji wake ana muunganisho unaoweza kutumika. Wakati haina, daraja huchagua kielelezo peke yake: OpenAI na Anthropic hutoa mifano iliyoorodheshwa kwao `PREFERRED_IMAGE_DESCRIBERS`, ya bei nafuu kwanza, na mtoa huduma mwingine yeyote hutoa mifano yake yote ya maono. Akaunti ya OpenAI au Anthropic isiyo na modeli yoyote kati ya zilizoorodheshwa inatoa mifano yake yote ya maono pia. Muafaka wa video hufuata chaguo sawa. Njia nyingine haifanyi, kwa sababu kuna mfano hujibu ombi zima.

Simu inaposhindikana, daraja hujaribu miundo iliyoorodheshwa kwa mtoa huduma huyo, kisha mtoa huduma mwingine aliyeorodheshwa ikiwa imeunganishwa, na kuacha hapo: simu tatu kwa kila picha zaidi. Mfano ulioorodheshwa unahesabika kuwa haukufaulu baada ya simu mbili zilizoshindwa mfululizo; picha iliyokataliwa au ombi ambalo mteja alighairi halihesabu. Simu za kitufe cha API kikomo kwa baadhi ya miunganisho huhesabiwa kwa ufunguo huo pekee. Ingawa kila kitu ambacho mtoa huduma aliyeorodheshwa hutoa kinashindwa, picha huenda kwa mtoa huduma mwingine yeyote aliyeunganishwa. Mtoa huduma ambaye hahitaji akaunti, kama vile CLI ya ndani, hupata picha ikiwa tu opereta ameiunganisha au ikiwa hakuna mtoa huduma aliyeorodheshwa aliyeunganishwa. Muunganisho ambao ufunguo wake ulikataliwa hauhesabiwi kuwa umeunganishwa. Mfano ulioshindwa hurejesha mahali pake unapojibu, au dakika tano baadaye.

#### Upeo wa ufunguo wa API (`visionBridgeKeyScope.ts`)

Wakati ufunguo wa API wa mpigaji simu unazuia `allowedConnections`, madimbwi ya kiasi (`allowedQuotas`) au miundo (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), daraja huchagua tu njia nyingine na kuelezea miundo ambayo ufunguo unaweza kutumia, kwenye miunganisho ambayo ufunguo unaweza kutumia. Simu ya kuelezea basi kila wakati hupitia kitanzi cha OmniRoute chenye kichwa cha `x-omniroute-self-loop-key-id`, kwa hivyo ombi la gumzo linalopokea hutekeleza muunganisho wa ufunguo huo na sera ya muundo tena. `enforceApiKeyPolicy()` huheshimu kichwa hicho pamoja na kibeba kitanzi cha kibinafsi, kwa hivyo kinaweza kupunguza ufikiaji tu, na kitambulisho ambacho hakitatui kinakataliwa.

Ikiwa hakuna mfano wa maono unaoruhusiwa kwa ufunguo, a** lengwa la maandishi pekee lililothibitishwa** inakataa ombi la picha ndani ya nchi kwa HTTP 400 wazi badala ya kusambaza baiti za picha kwenye mkondo wa juu usio na uwezo (#17069). Kwa shabaha zilizo na uwezo wa kuona usiojulikana au asilia, njia ya kuelezea huhifadhi tabia yake ya hapo awali ya kutofaulu (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Maombi bila ufunguo, na funguo bila vikwazo hivi, inaweza kutumia kila mtindo wa maono. Kwenye kitanzi cha kibinafsi, simu ya kuelezea ya ufunguo wowote uliohifadhiwa pia hutaja ufunguo huo: inaendeshwa na mipangilio ya ufunguo na hesabu za matumizi yake kwa ufunguo.

#### eleza arifa ya kufahamu kazi (`modalityBridgeVisionTaskAware`)

Chaguomsingi** kweli** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) inaambatanisha maandishi ya** ujumbe wa mwisho wa mtumiaji** (imepunguzwa hadi herufi 500) hadi msingi eleza kidokezo, ukielekeza maelezo kuelekea kile ambacho mtumiaji aliuliza (mchoro wa kiwakilishi-codex-vision) na kuuliza muundo wa maono kunakili maandishi yanayoonekana. Bendera ikiwa imezimwa — au hakuna maandishi ya mtumiaji — kidokezo msingi kinatumika bila kubadilika.

Ombi la ombi linalooana la OpenAI-loop lenyewe (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) daima huomba `image_url.detail: "high"` — bila masharti, kwa kila caller/provider, sio lango kwenye mawimbi yoyote ya mteja. Sampuli za maelezo ya chini hudhoofisha usahihi wa OCR kwa kazi haswa ya unukuzi wa maandishi ambayo kidokezo hiki kinauliza, kwa hivyo simu inayoelezea yenyewe huuliza kila wakati maelezo ya juu bila kujali kiwango cha kina cha ombi la asili linalotumiwa. Hii inaathiri tu shirika la ombi la maelezo ya ndani; haibadilishi jinsi OmniRoute inavyopeleka mbele `image_url.detail` ya mpigaji kwenye ombi la msingi — kwamba chaguo-msingi inatumika kando, na kwa wateja wa OpenCode waliogunduliwa, katika `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Tawi la umbizo la waya Anthropic la kitanzi cha kuelezea halina uga `detail` na haliathiriwi na chaguo-msingi.

#### Eleza kikomo cha pato (`modalityBridgeVisionMaxChars`)

| Ufunguo                        | Chaguomsingi | Masafa           |
| ------------------------------ | ------------ | ---------------- |
| `modalityBridgeVisionMaxChars` | `0`          | `0` au 100-50000 |

`0` (chaguo-msingi) maana yake** hakuna kofia** — maelezo yaliyorejeshwa na `callVisionModel()` yanapitishwa bila kubadilishwa, kuhifadhi tabia iliyopo. Thamani yoyote katika safu ya 100–50000 inapunguza maelezo kwa kiambishi tamati cha `…` kabla ya kuunganishwa tena kama `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` katika `src/lib/guardrails/visionBridge.ts`). Inua hii kwa kazi nzito OCR ambapo muundo wa mkondo wa chini unahitaji unukuzi kamili; ipunguze ili utumie ishara kwenye mifano ya maono ya gumzo. Sehemu ya dashibodi huishi kwenye paneli ya hali ya juu ya kichupo cha Vision (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) na hubana thamani yoyote kati ya 1 na 99 hadi ghorofa ya 100 huku ikiacha `0` dhahiri bila kuguswa — `0` ni thamani halali Zod katika haki yake yenyewe (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), si tu chaguo-msingi "isiyowekwa".

#### Eleza akiba (`modalityBridge/bridgeCache.ts`)

Akiba ya LRU + TTL kumbukumbu kwa matokeo ya kuelezea, mchakato ulioshirikiwa kote. Ufunguo wa kuona huharakisha marejeleo ya picha ya mfululizo, arifa ya msingi, na muundo wa daraja uliosanidiwa. Haijumuishi kidokezo cha kufahamu jukumu au kielelezo ambacho kimejibu, ambacho kinaweza kutofautiana baada ya kurudi nyuma, kwa hivyo picha ambayo mteja hutuma tena kwa zamu ya baadaye hutumia maelezo yake tena. Jina la mfano lisilo na kiambishi awali cha mtoa huduma ambacho hutatuliwa hadi mahali halisi hutumia akiba sawa ya pamoja. Ufafanuzi ulioshindwa hauhifadhiwi kamwe. Mipangilio:

| Ufunguo                         | Chaguomsingi | Masafa  |
| ------------------------------- | ------------ | ------- |
| `modalityBridgeCacheEnabled`    | `true`       | —       |
| `modalityBridgeCacheTtlMinutes` | `60`         | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`        | 10–5000 |

#### Urekebishaji wa picha ya mbali (kuchota kitanzi cha kibinafsi describe/base64 )

Wakati daraja linachota a** kijijini** taswira yenyewe — the Anthropic inaelezea kujiita binafsi na ubadilishaji wa fomati ya claude-waya-base64 (`ensureBase64ImagesForClaudeWire`), zote mbili kupitia `fetchRemoteImageAsDataUri()` katika `visionBridgeHelpers.ts` — data inayotokana URI hupitishwa `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) kabla ya kupachikwa katika ombi la mfano wa maono. Picha kubwa zimepunguzwa hadi a** Ukingo mrefu wa 2048px** (kulingana na kikomo cha kubadilisha ukubwa OpenAI/Anthropic tayari kinatumika upande wa seva), ambayo hupunguza upakiaji bytes/latency bila kubadilisha kile mtindo wa maono unaona. Kubadilisha ukubwa hutumia `sharp`, iliyopakiwa kupitia uingizaji wa nguvu: kwenye jukwaa ambalo mfumo wake wa binary wa asili unashindwa kupakia, `normalizeDataUri()`** kamwe hurusha** — inarudi kwenye upitishaji wa baiti asili, kwa hivyo njia describe/base64-conversion huendelea kufanya kazi kila wakati. Baiti zisizo za picha (uchoraji ambao haukurudisha picha inayoweza kusimbua) pia hupitishwa bila kuguswa. Urekebishaji huu unatokana na picha ambazo daraja huchota kwa — yake ya kujiita haitumiki kamwe kwa malipo ghafi ya mpigaji simu, kulingana na kanuni ya ugeuzaji ya kuchagua kuingia pekee (Kanuni Ngumu #20).

#### Mipangilio ya schema + uhamiaji

Vifunguo vipya `modalityBridge*` vimethibitishwa Zod katika `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCache*` trio na kundi la `modalityBridgeAudio*` linalotumiwa na Daraja la Sauti. Uhamiaji `141_modality_bridge_settings.sql` unakili thamani za `visionBridge*` urithi kwa vitufe vipya vinavyolingana (idempotent, kamwe haibatilishi thamani `modalityBridge*` iliyowekwa na opereta); funguo za urithi zinasalia kukubaliwa kama njia mbadala ya kusoma kwa mzunguko mmoja wa toleo.

#### Uwazi header + takwimu

Majibu yaliyobadilishwa ya kueleza hubeba `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (iliyojengwa na `buildModalityBridgeHeader()` katika `modalityBridge/bridgeStats.ts`, imegongwa muhuri na `withModalityBridgeHeader()` katika `src/sse/handlers/chatHelpers.ts`). Maombi yaliyoelekezwa kwingine** hapana** kichwa — upakiaji haujaguswa na ubadilishaji wa muundo tayari unaonekana katika sehemu ya `model` ya shirika la majibu.

`GET /api/modality-bridge/stats` (management auth, the same tier as `GET /api/settings`) hurejesha kaunta za kumbukumbu kwa kila namna `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` kwa `vision`, `audio`, na `video`. `averageLatencyMs` hutumia `latencySamples`, sio majaribio yote, kama kiashiria chake; operesheni bila kuweka muda haitengenezi sampuli ya sifuri-millisekunde. `bridged` inasalia kuwa lakabu inayolingana na kurudi nyuma kwa uongofu uliofaulu; majaribio yaliyoshindwa usiiongezee. Vihesabu vimewekwa upya wakati mchakato unaanza tena kwa muundo (telemetry, sio uhasibu).

#### Usanidi wa dashibodi

Ukurasa maalum wa dashibodi ni `/dashboard/settings/modality-bridge`. Vichupo vyake vinavyoweza kushughulikiwa na URL `Vision`, `Audio`, na `Video` huhifadhi vigezo vya hoja huku ukibadilisha thamani ya `tab`. Kichupo cha Maono hufichua kuwezesha, modi, uteuzi wa modeli (pamoja na chaguo-msingi otomatiki), uhamasishaji wa kufahamu kazi, vikomo vya juu timeout/image/description-length/cache, vihesabio vya muda wa kukimbia, na ombi la sampuli lililolindwa. Kichupo cha Sauti pia kinapatikana: kinaonyesha kuwezesha, kiteua modeli cha STT pekee chenye Auto, vikomo vya timeout/max-clip, vihesabio vya sauti na sampuli ya jaribio la `input_audio`. Kichupo cha Video kinafanya kazi: kinaripoti hali ya wakati wa utekelezaji wa FFmpeg/ffprobe — mojawapo ya majimbo manne UI (`unknown` wakati uchunguzi unaendelea au haukuweza kukamilika, `restricted` kwenye seva pangishi ya dashibodi isiyo na nyuma ambapo uchunguzi umerukwa upande wa mteja, `unavailable` mara moja kuchunguzwa na kuthibitishwa kukosa, au `available` limiters — toleo la FFmpeg/ffprobe enable/model/frame/video/timeout vichujio kiteua kielelezo kwa vielelezo vinavyoweza kuona, na kufichua vihesabio vya video.

Kadi ya zamani ya Vision Bridge chini ya mipangilio AI ni kiungo cha upatanifu kwa ukurasa mpya; haimiliki tena nakala ya pili ya fomu. Watoa Huduma za Vyombo vya Habari pia huunganisha utiririshaji wa Picha-kwa-Maandishi na Utiririshaji wa Hotuba-kwa-Maandishi kwa vichupo sambamba vya Modality Bridge bila kuondoa uwanja wa michezo uliopo wa Usemi-kwa-Maandishi.

**Njia ya uidhinishaji wa kitanzi cha kibinafsi:** wakati njia za kupiga simu zinapopitia OmniRoute mwenyewe kitanzi cha `/v1` (mfano wa mtoaji usio wa kawaida, au modeli ya OpenAI au Anthropic isiyo na ufunguo katika mazingira), ombi dogo hutuma `x-omniroute-admission-bypass: internal` na kuthibitishwa kwa kitambulisho kilichotatuliwa cha kitanzi cha kibinafsi — sentinel ya ndani ya `sk_omniroute` katika modi ya ndani iliyosanidiwa, opereta `OMNIROUTE_API_KEY` - `ROUTER_API_KEY` iliyosanidiwa #1350) kwa hivyo uwekaji `REQUIRE_API_KEY=true` bado unaweza kuendesha simu ya kuelezea. Njia ya kupita inaheshimiwa tu kwa vitambulisho hivyo kamili, kwa hivyo wateja wa nje hawawezi kutumia kichwa kuruka kiingilio.

Chaguo-msingi za urithi huishi `src/shared/constants/visionBridgeDefaults.ts`; chaguo-msingi mpya za mode/task-aware/cache na kisuluhishi cha mipangilio huishi ndani `src/shared/constants/modalityBridgeDefaults.ts`. Njia ya ulinzi inafichua chaguo la mjenzi wa `deps` ili vipimo viweze kuingiza `getSettings` bandia na utekelezaji wa `callVisionModel`.

### Daraja la Sauti (`audioBridge.ts`) — Modality Bridge PR-3

Hukubali maombi ya gumzo yenye sauti kabla ya kufikia lengo ambalo halijulikani kukubali kuingiza sauti. Kamwe haipitishi njia ombi la gumzo: sehemu za sauti hunakiliwa kupitia sehemu nyingi za mwisho zinazooana na OpenAI na mtindo uliochaguliwa wa gumzo unaendelea na manukuu ya maandishi.

Mtiririko:

1. Tatua `supportsAudio` kupitia `getResolvedModelCapabilities()`. Metadata dhahiri ya usajili wa mtoaji hushinda, kisha metadata ya muundo tuli, kisha kusawazishwa `modalities_input`. Orodha ya ingizo iliyotangazwa bila `audio` ni `false`; hakuna ushahidi wa uwezo unaobaki `null`. Zote `false` na `null` huwezesha daraja la kihafidhina, wakati `true` huipita.
2. Tatua mipangilio `modalityBridgeAudio*` na utoe sehemu za sauti za kiwango cha juu zinazoweza kugawanywa kutoka kwa kila ujumbe kupitia kigunduzi cha `detectMediaParts()` kilichoshirikiwa. Maumbo ya waya yanayotumika ni OpenAI `input_audio`, `audio_url`, na `source.media_type: "audio/*"`. Sauti iliyopachikwa imegunduliwa kwa kuelekeza lakini haiondolewi na njia ya kuunganisha. Kazi imefungwa na `modalityBridgeAudioMaxClips`; sehemu za baadaye hukaa bila kuguswa.
3. Kwa njia `auto` iliyojengewa ndani, au lakabu ya moja, sheria za njia huamua nani ananukuu: tazama [Sauti na video kwenye njia ya `auto`](#audio-and-video-on-an-auto-route). Kwa muundo mwingine wowote, heshimu `provider/model` iliyosanidiwa, au acha `selectAudioBridgeModel()` itembee `AUDIO_TRANSCRIPTION_PROVIDERS` kwa mpangilio thabiti wa katalogi na uchague muundo wa kwanza wenye kitambulisho kinachotumika cha mtoa huduma.
4. `callAudioTranscription()` hubadilisha sauti ya base64/data-URI kuwa `file` ya sehemu nyingi , au kupakua `audio_url` ya mbali kupitia walinzi wa nje wa umma pekee wenye pini DNS na MB 25 inayofunga. Kisha POSTs faili na modeli iliyochaguliwa kwa kitanzi cha ndani `/v1/audio/transcriptions`, iliyothibitishwa na `resolveSelfLoopBearer()`. Njia iliyopo ya unukuzi hufanya uchunguzi wa kawaida wa kitambulisho, utunzaji wa cooldown/rate-limit, na utumaji wa mtoa huduma.
5. Simu zilizofanikiwa hubadilisha sehemu zao na `[Audio N]: <transcript>`. Simu huendeshwa na `Promise.allSettled`: kutofaulu kwa mtu binafsi huhifadhi sehemu hiyo asili ya sauti ( mkataba wa #4012 ). Ikiwa kila simu itashindwa na lengo limethibitishwa `supportsAudio === false`, sehemu zinakuwa `[Audio N]: (unavailable — no STT provider connected)` (mkataba wa #8430 ). Kwa lengo lisilojulikana (`null`), matokeo ya kutofaulu yote hukaa bila kuguswa. Lengo lililothibitishwa la maandishi pekee lisilo na kitambulisho cha STT kinachoweza kutumika hupokea kijiti sawa bila kutoa simu ya mtandao.

#### Sauti na video kwenye njia ya `auto`

Unukuzi wa sauti, maelezo ya fremu za video na unukuzi wa wimbo wake unafuata sheria sawa na [picha kwenye njia ya `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Sauti na wimbo wa sauti:** miundo ya unukuzi huchukua nafasi ya miundo ya gumzo ya njia. Kwa mfano katika `modalityBridgeAudioModel`, ni moja tu hutumiwa, wakati sheria zinaruhusu; jina lake bila mtoa huduma, linatumika kwa mtoa huduma yeyote aliye nalo. Mchanganyiko unaoitwa hapo hautumiki. Vinginevyo mfano mmoja wa kila mtoaji unajaribiwa, kwa mpangilio wa katalogi; kwenye njia iliyo na kiwango cha gharama, miundo isiyo na gharama huenda kwanza. Muundo unaoshiriki jina lake na mchanganyiko uliohifadhiwa umerukwa, na vile vile akaunti ambayo unukuzi umezimwa. Muundo uliofichwa kutoka kwa gumzo pekee bado unanukuu. Hadi majaribio matatu shiriki `modalityBridgeAudioTimeout`, na kila moja hubaki kwenye akaunti iliyochaguliwa kwa hilo.
- **Fremu:** mifano inayoelezea picha za njia inawaelezea, na mfano wa Video unachukua nafasi ya `modalityBridgeVisionModel`.
- **Hairuhusiwi mfano:** hakuna kitu kingine kinachochukua sauti au video, kama wakati hakuna mtoaji aliyeunganishwa kwa hiyo.

Nakala zilizofanikiwa hutumia kashe LRU/TTL ya Modality Bridge ya mchakato mzima. Ufunguo unachanganya rejeleo la sauti, lebo thabiti ya operesheni `audio-transcription`, na modeli STT iliyochaguliwa; kushindwa kamwe hazihifadhiwi. Majaribio ya sauti husasisha vihesabio vya `bridged`, `cacheHits`, `failures` na `lastUsedAt` vilivyoshirikiwa. Majibu yaliyogeuzwa yana `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, na modeli iliyonakili (`mixed` wakati zaidi ya mmoja walifanya); maombi ambayo hayajaguswa hayapokei sehemu ya Daraja la Sauti.

Mipangilio ya muda wa utekelezaji inaungwa mkono na DB na imethibitishwa Zod:

| Ufunguo                       | Chaguomsingi | Masafa              |
| ----------------------------- | ------------ | ------------------- |
| `modalityBridgeAudioEnabled`  | `true`       | —                   |
| `modalityBridgeAudioModel`    | `""`         | Otomatiki au STT ID |
| `modalityBridgeAudioTimeout`  | `60000`      | 1000–300000         |
| `modalityBridgeAudioMaxClips` | `3`          | 1–10                |

Akiba iliyoshirikiwa inasalia kudhibitiwa na `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, na `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Huingilia sehemu za video za kiwango cha juu katika Ukamilishaji wa Gumzo `messages` na Responses API `input` kabla ya lengo bila usaidizi wa video asilia kuitwa. Maumbo yanayotumika ni `input_video`, `video_url`, `video_source`, HTTPS URLs, na data `data:video/*;base64,...` URIs. Majina matupu ya faili katika maandishi hayachukuliwi kama video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) inamiliki upitishaji wa ombi, hundi capability/policy, ujumlisho wa kila ombi, na mzigo wa majibu. Upataji wa — kwa kila video, akiba ya matokeo yote, inayoelezea mfuatano wa fremu (ambao huunganisha manukuu yoyote ya sauti yaliyotangazwa na mpigaji), na kwa kila jaribio metrics/abort/cleanup — hufichwa nyuma ya `processVideoPart` katika `videoBridgePipeline.ts`, inayoitwa mara moja kwa kila sehemu ya video ndani ya kitanzi cha `preCall`. Sehemu hiyo pia inafafanua mipaka ya mlango dhahiri `VideoMediaBrokerPort` (kupata baiti na kutoa sampuli za fremu), `VideoAudioTranscriptionPort` (kuunganisha manukuu ya sauti iliyotangazwa na mpigaji simu na manukuu yaliyotolewa na sampuli), na `VideoDrilldownPort` (umbo la urithi wa duka ghafi). STT ya uzalishaji na uhifadhi wa fremu huundwa kuzunguka lango inayoelezea kupitia `createVideoSttAdapter` na `createVideoDrilldownAdapter`; ya mwisho hutumia mzunguko wa maisha wa kipini opaque kilichoshirikiwa.

Njia ya ombi la `/v1` hadharani kamwe haiagizi wala haitumii mchakato mdogo. Video za mbali zinapakuliwa chini ya MiB 50; video za inline base64 zina kikomo cha kihafidhina MiB 36 kilichosimbwa kwa kila video ili bahasha model/messages/framing ibaki ndani ya kikomo cha ombi la JSON la umma cha MiB 50 . Urefu wa ndani na makadirio ya ukubwa uliobainishwa huangaliwa kabla ya ugawaji. HTTPS inahitajika kwenye URL ya awali ya mbali na kila kuelekezwa kwingine, kwa kutumia walinzi wa nje wa umma pekee wenye ubandiko wa DNS. Baiti kisha huvuka mpaka kamili wa ndani wa wakala `POST /api/modality-bridge/video/extract`. Njia hiyo ni `LOCAL_ONLY` na `SPAWN_CAPABLE`, inakubali ombi la kila mchakato lililothibitishwa, linaloaminika-kitanzi-kitanzi, na haikubali kamwe URL, njia ya mfumo wa faili, inayoweza kutekelezwa, au orodha ya hoja. Bomba la ukubwa wa mwili API na kisomaji cha nyongeza cha kidhibiti hutekeleza kwa uhuru kofia ya kuingiza dalali ya MiB 50. Foleni yake iliyo na mipaka huendesha uchimbaji mmoja kwa wakati mmoja, inaruhusu kazi nne ambazo hazijashughulikiwa, na vifuniko vinavyosubiri kuingizwa kwa 100 MiB.

Ndani ya wakala, `ffprobe` inasoma faili ya kibinafsi ya ndani; orodha ya vibali vya umbizo thabiti haijumuishi orodha ya kucheza na fomati za faili ya maelezo. Kwa vyombo vinavyoruhusiwa vya MOV-familia, marejeleo ya data MOV ya nje husalia yakizimwa kwa chaguomsingi, na amri isiyobadilika haijumui kuvipokea. Zote `ffprobe` na `ffmpeg` hutumia orodha iliyoidhinishwa ya itifaki ya `file` -only, uzi mmoja, safu za hoja zisizobadilika, hakuna ganda, na utekelezo uliotatuliwa kutoka `PATH`. Mitiririko ya jalada la picha iliyoambatishwa si wagombeaji wanaoweza kucheza. Mitiririko yote inayoweza kuchezwa lazima itimize vikomo, na mtiririko chaguomsingi dhahiri unapendekezwa kabla ya kurudi nyuma kwa faharasa ya chini kabisa. Video zina kikomo kwa sekunde 600, pikseli 8,192 kwa kila kipimo, na pikseli chanzo 33,554,432. FFmpeg sampuli 1-16 za fremu JPEG za katikati, huteremsha chini ukingo mrefu hadi isiyozidi pikseli 1,024 bila kuongeza viingizi vidogo, na kamwe haipokei URL. Sampuli ni `uniform` kwa chaguo-msingi. Sera za `scene_aware` za hiari na `segment_aware` za majaribio hutekeleza pasi moja ya ziada isiyobadilika FFmpeg juu ya mtiririko wa ndani uliothibitishwa tayari, kuchagua mihuri ya eneo `showinfo` iliyo na mipaka, na kurudi nyuma kwa kubainishwa kwa pointi sawa za katikati juu ya kushindwa kwa kigunduzi, kuisha kwa muda, matokeo yenye hitilafu, au seti tupu ya mgombea. Hali ya ufahamu wa sehemu hutenga sampuli za pointi za katikati sawia na vipindi vilivyoidhinishwa vya eneo; ushahidi wa sehemu na tabia mbadala zimefafanuliwa hapa chini. Kofia ngumu ya fremu 16 inatumika baada ya uteuzi katika kila sera. Wakati ombi la kujua tukio lina bajeti ya fremu moja pekee, hutumia sehemu sawa ya katikati ya video kamili au dirisha la kuzingatia na kuripoti `policyEffective: uniform`: fremu moja ya tukio iliyochaguliwa haiwezi kuhifadhi ncha zote mbili za muda. Mpigaji simu anaweza kutoa kwa hiari kidirisha chenye kikomo cha kulenga ( sekunde `start`/`end` ); mipaka imebanwa kwa muda wa maudhui, madirisha yaliyogeuzwa nyuma au yasiyo na kikomo yamekataliwa, na sera zote za sampuli zinatekelezwa ndani ya muda uliorekebishwa pekee. Dirisha linalotokana limejumuishwa katika metadata ya sampuli na katika kiambishi awali cha maelezo kisichoaminika ili miundo ya mkondo wa chini iweze kutofautisha dondoo lililolengwa kutoka kwa rekodi kamili ya matukio.

Uzingatiaji wa nukuu ya kisemantiki ni mpangilio tofauti, ulio wazi. Hali chaguo-msingi ya uchanganuzi `full` huhifadhi kidokezo cha fremu iliyopo na kamwe haipelekei mbele maandishi ya ombi kwa muundo wa maelezo mafupi. Katika hali ya `focused`, daraja husoma tu `text`/`input_text` iliyoandikwa na mtumiaji ya hivi punde zaidi isiyo tupu kutoka kwa chombo kile kile cha Gumzo au Majibu, kuirejesha hadi NFC, kukunja vibambo vya kudhibiti na nafasi nyeupe, na kuiwekea kikomo hadi pointi 500 za msimbo wa Unicode. Matokeo tupu hurudi nyuma kwa haraka ya `full`. Kidokezo kinachoweza kutumika kinasawazishwa kama JSON katika uzuiaji wa muktadha-wa mtumiaji-usioaminika na kinaweza kutanguliza tu maelezo yanayoonekana; haiwezi kubatilisha onyo tofauti dhidi ya kufuata maagizo yanayoonekana au kusikika kwenye vyombo vya habari. Ulengaji wa maandishi hauwahi kuathiri `start`/`end` au kubadilisha sampuli ya muda.

#### FU-07 ushahidi wa sehemu ya kimuundo

`segment_aware` hutumia pasi moja ya uchambuzi wa awali iliyo na mipaka juu ya mtiririko wa video wa ndani ambao tayari umethibitishwa. Msururu wa kichujio kisichobadilika huwa na mizani isiyozidi pikseli 320 kwa upana, hutambua mabadiliko ya eneo na vipindi vilivyogandishwa, kisha sampuli kwa fremu 1 kwa sekunde kwa maelezo ya ukungu, wastani wa luma na spatial/temporal. Pasi ni sampuli 600 za muundo, uzi mmoja FFmpeg/filter, itifaki sawa `file` -only na orodha za ruhusa za kontena, MiB 1 inayofungamana na mchakato, na isizidi sekunde 30 ndani ya abort/deadline. iliyoshirikiwa ya wakala Haikubali kamwe amri, kichujio, njia, au URL kutoka kwa ombi.

Thamani za miundo ni ushahidi bainifu wa sampuli, si uelewaji wa video wa kimaana. Hazizingatii mada, vitendo, manukuu, hotuba au dhamira ya mtumiaji. Scene na kufungia mipaka kuunda makundi; kufungia ufunikaji, ukungu, kufichua, maelezo ya anga, na mabadiliko ya muda huathiri tu jinsi bajeti iliyopo ya fremu 1-16 inavyotolewa. Sehemu iliyogandishwa kikamilifu imewekwa kwenye fremu moja, huku sehemu zisizogandishwa zikishindana kwa bajeti iliyosalia. Mipaka inapozidi idadi ya fremu, ufunikaji sare wa kalenda ya matukio huhifadhiwa ili upunguzaji wa haraka usiweze kuficha sehemu ndefu inayofuata. Mipaka ya eneo ndani ya azimio la uchanganuzi wa sekunde 1 la mpaka wa kufungia imeunganishwa.

Vichujio vinavyokosekana, ushahidi malformed/empty, hitilafu ya kigunduzi, au muda uliowekwa wa uchanganuzi wa mapema haujafunguliwa kwa sera inayofanana ya sehemu ya katikati. Mpigaji simu au tarehe ya mwisho ya wakala haishindwi kufunguliwa: hukatisha mchakato wa ndani ya ndege, huzuia uchimbaji wa fremu baadaye, na mti wa muda wa kibinafsi huondolewa katika `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` hutengeneza mipangilio bainifu FFmpeg halisi kwa akiba ya manukuu baada ya kukatwa, mgao wa bajeti ya mwendo mnene, ushahidi blur/exposure/SI-TI, upunguzaji wa haraka wenye mkia mrefu, na chanya za uwongo zinazofifia taratibu. Hurekodi muda wa ukuta wa uchambuzi wa awali na, ambapo `/usr/bin/time` inapatikana, mtoto CPU na kilele RSS. Ukaguzi wake wa ubora ni maneno ya kimuundo pekee. Ubora halisi wa muundo wa maelezo mafupi unasalia kuwa `HOLD` kwa sababu waya hii haina ncha iliyoidhinishwa au hakimu iliyosimamishwa. Akiba ya fedha pia inasalia kuwa `HOLD` isipokuwa `--caption-cost-per-call-usd` itoe makadirio chanya ya kila simu; hati haitoi matokeo yoyote.

Kila fremu imezuiwa kwa MiB 4 , fremu zote mbichi kwa pamoja hadi MiB 23 , na majibu ya wakala wa mfululizo hadi 32 MiB. Saraka ya muda ya kibinafsi imeondolewa `finally`. OmniRoute haijumuishi FFmpeg na haikubali njia maalum inayoweza kutekelezeka. Kabla ya kuandika manukuu, daraja hutumia kibali cha kurudisha nyuma mwonekano wa kihafidhina: kila JPEG imepunguzwa hadi bafa ya 16 × 16 ya rangi ya kijivu na inalinganishwa tu na fremu ya mwisho iliyobaki. Kwa bajeti ya maelezo mafupi iliyoombwa juu ya fremu moja, uchimbaji hutoa mkusanyiko wa wagombeaji wenye mipaka wa hadi mara mbili ya bajeti hiyo na si zaidi ya fremu 16. Kikomo kilichoombwa kinatumika tu baada ya kupunguzwa, na watahiniwa wa kwanza na wa mwisho waliochaguliwa huhifadhiwa wakati wa upunguzaji wa mwisho wakati bajeti ni angalau mbili. Sera `grayscale-16x16-mean-cells-v2` iliyotolewa hutumia kubwa zaidi ya delta ya wastani ya luma na uwiano wa seli za vijipicha ambazo delta yake iliyosawazishwa ni angalau 0.05. Kiwango cha rudufu ni 0.04 ya mara kwa mara, iliyochaguliwa kwa ajili ya kutabirika badala ya kufichuliwa kama mpangilio wa wakati wa utekelezaji. Ishara hii ya pili ya utofautishaji wa juu huhifadhi mwendo mdogo na mabadiliko ya maandishi yanayoonekana ambayo ulinganisho wa maana pekee unaweza kuficha. Hitilafu za kilinganishi au avkodare hazifunguki na weka chanjo. Metadata ya matokeo hutenganisha watahiniwa waliotolewa, fremu zilizotumiwa kwa mafanikio na nakala za taswira zimeachwa.

Sehemu ya video iliyo na alama dhahiri inaweza kuomba laha ya mawasiliano iliyo na muhuri wa muda. Daraja huunda zaidi ya safu wima 4, gridi JPEG yenye fremu 16. Kila kisanduku cha pikseli 512 huchoma muhuri wake wa wakati wa chanzo na kuwa mkanda wa chini wa utofautishaji wa hali ya juu, huku mihuri ile ile ya saa inasalia katika metadata ya maandishi kwa ajili ya uhusiano na ukaguzi wa mkondo wa chini. JPEG kamili imesalia kuwa 32 MiB. Ikiwa `sharp` haiwezi kusimbua au kutunga gridi ya taifa, daraja hurejea kwenye fremu za JPEG binafsi; mimba ya mteja bado inaeneza kupitia operesheni ya laha.

Ushahidi wa ukuzaji umetenganishwa kimakusudi na alama ndogo ya utunzi sintetiki. `scripts/perf/video-bridge-contact-sheet-eval.ts` inafafanua uunganisho wa A/B uliobadilishwa kwa schema kwa miundo halisi ya maono inayooana na OpenAI. Hupima tokeni zinazoripotiwa na mtoa huduma, muda wa kusubiri wa ukuta kutoka mwanzo hadi mwisho (ikiwa ni pamoja na muundo wa laha), hesabu ya simu za kielelezo, na uhifadhi wa ukweli uliobainishwa. Majibu ghafi ya mfano hayajaandikwa kwa ripoti; muhtasari wa SHA-256 tu na IDs ya ukweli unaolingana ndio huhifadhiwa. Kuunganisha hakuna simu ya mtandao au ya kulipia isipokuwa `--execute-real` imepitishwa na `--model`, `OMNIROUTE_BASE_URL`, na `OMNIROUTE_API_KEY` zimesanidiwa. Bila utendakazi huo wa wazi, hukumu yake inayoweza kusomeka kwa mashine inabaki `HOLD`; vipimo vya syntetisk payload/call-count pekee sio ushahidi wa kukuza.

`scripts/perf/video-bridge-promotion-eval.ts` tofauti hutumia uchunguzi wa FU-07 au FU-09. Kukubalika kwa ofa kunahitaji aina nane za matukio ya usanii pamoja na klipu halisi iliyosafishwa, angalau marudio matatu yaliyopimwa kwa kila jukumu na kesi, vipimo vyote kumi vilivyotangazwa, muhtasari wa media/prompt/expected-fact/settings uliogandishwa, uchunguzi wa kipekee IDs na mpangilio wa A/B uliothibitishwa. Stakabadhi ya utekelezaji hufunga muhtasari wa matokeo, SHA halisi ya mteule na marekebisho ya muundo. Vipimo vilivyokosekana au batili vinasalia kuwa `HOLD`, ikijumuisha CPU zaidi ya s 30, kilele cha RSS juu ya 512 MiB au uchanganuzi wa mapema zaidi ya 30 s. Hizi ni vifuniko vya uandikishaji wa ushahidi, sio hakikisho jipya la utekelezaji wa RSS wakati wa utekelezaji.

FU-07 inahitaji angalau 98% uhifadhi wa ubora na muda wa kusubiri wa p95 si zaidi ya 1.2x ya msingi, pamoja na uboreshaji wa wastani wa 0.05 uliosawazishwa wa hali katika simu za manukuu sawa, au angalau 10% chache zaidi za manukuu ya simu za baada ya kukatwa. FU-09 inahitaji angalau ubora wa 0.85, uhifadhi wa 95%, upunguzaji wa muda wa wastani wa 20% na upunguzaji wa tokeni kwa 10%. Kupoteza ukweli, kufuata sindano au kukosa matumizi huzuia utangazaji. Utekelezaji mmoja hauwezi kukuza chochote: `--previous-report` inathibitisha utekelezaji mbili tofauti, usiopishana, unaostahiki mtawalia wa policy/model revision/candidate/corpus. sawa Jaribio la sampuli haliwezi kuthibitisha jaribio la laha ya mwasiliani.

Watozaji wanapaswa kupata majibu kwenye kumbukumbu na kuhifadhi `responseDigest` plus metriki na masharti ya uchunguzi, wala si maandishi ya majibu. Mtumiaji pia husoma uchunguzi ghafi wa urithi lakini kamwe huwa hanakili maandishi hayo kwenye ripoti zake. Moja ya `responseDigest` au `rawResponseText` inakubaliwa kwa kila uchunguzi. Orodha ya ruhusa iliyotolewa inasalia tupu na chaguo-msingi isiyobadilika `hold`. Ingizo linalostahiki linahitaji marejeleo yake ya ushahidi, sera, masahihisho ya kielelezo, mgombea halisi SHA, faili ya maelezo ya muhtasari na run mbili tofauti IDs; miktadha inayokinzana inakataliwa. Metadata hizi ni mkataba wa ukaguzi, si uthibitisho kwamba faili iliyorejelewa ina vipimo halisi. Kagua risiti halisi kabla ya kuongeza ingizo lolote. Mwisho wa takwimu za usimamizi na dashibodi ya Video hufichua utayari wa kihafidhina. Lakabu ya muundo uliosanidiwa pekee haianzilishi masahihisho yake au mgombeaji anayeendesha SHA, kwa hivyo dashibodi ya sasa inaripoti `HOLD` badala ya kutumia tena ustahiki kutoka kwa muktadha mwingine wa utekelezaji. Uteuzi dhahiri wa majaribio unasalia kuwa tofauti na ukuzaji; hakuna chaguo-msingi hubadilishwa kiotomatiki.

Wapigaji simu wanaweza kuambatisha safu ya hiari `transcript.cues` kwenye sehemu ya video inayotumika wakati tayari wana maandishi yaliyopangiliwa. Kila alama lazima iwe na `text`, muda wa `start`/`end` ndani ya muda uliochunguzwa, na `source` iliyoidhinishwa (`client`, `embedded`, au `audio-bridge`); `confidence` hubadilika kuwa `1` na lazima ibaki kati ya `0` na `1`. Vidokezo halisi vinavyorudiwa vimekunjwa. OmniRoute huwa haiwanzishi unukuzi kutoka kwa metadata hii: viashiria vilivyoidhinishwa vinanakiliwa kwenye matokeo yaliyoelezwa kwa chanzo, uhakika, na muda, na hutolewa kama uchunguzi usioaminika pamoja na manukuu ya fremu. Maandishi batili, yaliyo nje ya masafa, au yasiyo na asilia yamekataliwa badala ya kuchanganywa katika mtiririko wa manukuu. Vituo vyote viwili vya manukuu ya mwili hurekebisha asilia iliyotolewa kwa `client`, ikijumuisha lebo za `embedded` au `audio-bridge` zinazojidai. Adapta inayomilikiwa na seva pekee ndiyo inayoweza kukabidhi lebo hizo zinazoaminika kupitia hoja ya `trustedSource` msimbo pekee; sehemu ya ombi JSON haiwezi kufikia hoja hiyo. Maandishi ya maandishi yanasalia kuwa maudhui yasiyoaminika yanayotokana na media, bila kujali asili yake, na haipaswi kamwe kubainisha uidhinishaji.

Mpigaji simu mahiri anaweza kutoa wimbo `audioTranscript` kwa video sawa; inachukuliwa kama maandishi yaliyotolewa na mteja, sio uthibitisho wa unukuzi wa seva. Mshono wa muunganisho huendesha uchunguzi wa picha na sauti chini ya tarehe moja ya mwisho na ishara ya kuacha, huamuru kwa rekodi ya matukio ya kawaida, hukunja nakala kamili, na kuripoti matokeo kidogo wakati upande mmoja tu utafaulu. `audioTranscript` batili inashusha hadhi hadi matokeo hayo kiasi — maelezo yanayoonekana yanawekwa na tawi la sauti hurekodi msimbo wa kushindwa uliosafishwa — badala ya kushindwa video nzima. Upatikanaji wa kila tawi, bendera kiasi, na misimbo ya kushindwa iliyosafishwa huhifadhiwa katika matokeo yaliyoelezwa, katika metadata ya guardrail (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), katika metadata ya akiba ya matokeo, na katika kaunta za kuunganisha daraja. Njia chaguomsingi ya Daraja la Video haitumii matamshi-kwa-maandishi au kupakua nakala ya midia ya pili; bila wimbo huo wazi, itasalia kuwa video pekee.

**Uhifadhi wa nakala (#12150 P1).** Hii inatumika kiotomatiki wakati wowote Daraja la Video (lenyewe likichagua kuingia) linatoa alama ya manukuu — hakuna bendera tofauti ya uhifadhi. Wakati ombi linatoa kielelezo chochote cha manukuu ( `transcript` iliyotangazwa na mpigaji simu au `audioTranscript` iliyounganishwa ), mlinzi huweka alama `videoBridgeObserved` na kutoa kivuli kilichowekwa upya cha maelezo ya video — uwasilishaji sawa ambapo kila kipengele cha maandishi-huru cha cue kinabadilishwa na `[redacted-video-transcript]`, kilichojengwa kwa kubadilisha kamba kabla ya kuunganisha muundo. maandishi bapa, kwa hivyo hakuna maudhui ya kidokezo — ya kiadui au ya kawaida, ikiwa ni pamoja na miili iliyo na `]` kama vile `[inaudible]`/`[music]` — inaweza kudumu). Mwili wa ombi la rajisi ya simu unaoendelea hubadilisha kila sehemu ya maandishi inayotokana na video kwa kivuli hicho kilichorekebishwa, kinacholingana na usawa wa maudhui; nanga ya `fullText` inasomwa tena kutoka kwa malipo ya awali ya simu ya awali ya guardrail, kwa hivyo mechi bado inafaulu baada ya misururu ya ulinzi ya baadaye (vifuniko vya PII na sifa, vipaumbele 10/95) andika upya maandishi ya maelezo mahali pake na baada ya sindano ya system-prompt/handoff/memory kuunda upya safu ya ujumbe. Mwili uliotumwa juu ya mkondo kwa modeli haujabadilika. Ombi linalozingatiwa pia halijaza Kumbukumbu isiyodumu (wote ombi- na uchimbaji unaotokana na jibu haurukwa), kwa hivyo jibu la kielelezo mwenyewe haliwezi kutoa mwangwi wa maandishi kwenye Kumbukumbu.

**Sehemu mbichi za video (#12430).** Wakati daraja limewashwa na usaidizi wa video asili haujulikani au haupo, sehemu za `transcript`/`audioTranscript` zilizobainishwa pia huwasha `videoBridgeObserved`, hata baada ya kushindwa kwa maelezo au kikomo cha `maxVideos`. `null` na kamba tupu huhesabu; sehemu ambazo hazipo na metadata zisizo za video hazifanyi. Nakala zilizohifadhiwa hurekebisha sehemu hizi au kuacha ombi, na caches/Memory hupitwa.

Kwenye njia hizo mbadala, vidokezo halali vya mpigaji simu vinatumika sehemu za `text`/`input_text` badala ya sehemu zisizo za kawaida za mtoa huduma. Nyimbo zote mbili zilizotolewa na ombi zinasalia kuwa uchunguzi wa `client` usioaminika, kukiwa na onyo la wazi kwamba video haikuelezwa na mihuri ya muda haikuthibitishwa dhidi ya vyombo vya habari. Bajeti zilizopo za jumla 256-cue/64-KiB na kila-cue zinatumika katika nyimbo mbili kwa pamoja; mihuri ya muda lazima ilingane na dari ya wakala ya sekunde 600 na dirisha lolote la kuzingatia lililotolewa. Nyimbo batili hutupwa, si kusambazwa kama maandishi ya kiholela; ndugu halali bado anaweza kutumika isipokuwa bajeti yao ya pamoja imepitwa. Null/empty sehemu haziongezi maandishi. Hakuna uletaji wa maudhui au unukuzi unaoongezwa na njia mbadala hii. Sehemu za upanuzi wa nakala huondolewa kutoka kwa mtoa huduma wa video mbadala na vipengee vyake vya `video_url`/`source`. Orodha ya ruhusa ya waya OpenAI inakaa kali; watoa huduma za video wasiojulikana wanaendelea kupatikana na walengwa wanaojulikana wa maandishi pekee huweka alama salama. Vivuli vya urekebishaji vilivyoundwa hulinda maandishi yaliyoambatishwa, ilhali ombi asili linalomilikiwa na mpigaji bado halijabadilika. Malengo yanayoauniwa na wenyeji na madaraja yaliyozimwa huhifadhi tabia yao iliyopo ya kupita.

Nakala za ziada zilizobakiwa hutumia ishara sawa ya ombi. Picha mbichi ya ombi la mteja wa kabla ya ulinzi, ombi linalosubiri kuhifadhiwa kwenye kumbukumbu, na kumbukumbu ya ombi lililokataliwa mapema hubadilisha kimuundo sehemu za nakala katika sehemu za video; Vidokezo vya mfuatano vilivyosanifiwa kwa hatua za bomba na makabidhiano ya muktadha yanarekebishwa kwenye sinki inayoendelea-ombi-mwili. Alama `video_content_removed` inayoendelezwa hufanya mwendelezo wa `previous_response_id` kushindwa kufungwa badala ya kuunda upya maandishi ambayo yalitupwa kimakusudi. Ikiwa ombi lililozingatiwa litapoteza kivuli chake cha urekebishaji wa kila sehemu kabla ya kuingia, au hata mojawapo ya vivuli kadhaa vya video hutalingana baada ya mabadiliko ya ombi la baadaye, mwili wa ombi lililobakizwa huondolewa kabisa badala ya kuhifadhi nakala iliyorekebishwa kwa kiasi.

Kwa ombi linalozingatiwa, jibu la kielelezo linaweza kunukuu sehemu yoyote ya manukuu bila mpaka wa alama uliopangwa. Kwa hivyo `responseBody` yake inayoendelea ya logi inabadilishwa na alama ya kuacha; kisanii cha kina cha bomba (ambacho kinaweza kujumuisha miili upstream/client na vipande vya mtiririko) hakijahifadhiwa. Akiba za kisemantiki, kutokuwa na uwezo, na urejeshaji wa hoja husomwa na kuandika kwa ombi hilo. Ombi la mtoa huduma na majibu yanayoonekana kwa mteja hayajabadilika. Baiti za awali za keepalive hutolewa kutoka kwa bafa ya muda wakati vizalia vya programu vya kina vimeachwa. Onyo la Kiro lenye EventStream huripoti hesabu ya baiti ya upakiaji pekee, kamwe maudhui yake au hitilafu ghafi ya mchanganuzi wa JSON. Hii haidai kwamba kila uchunguzi wa provider/plugin usiohusiana umekaguliwa; ufagiaji mpana zaidi wa kuzama unafuatiliwa katika #11658.

Mzunguko wa maisha `/api/modality-bridge/video/drilldown` wa ndani ni sehemu ndogo ya kache ya loopback/token-authenticated tofauti. Kila operesheni pia inahitaji kanuni opaque kuu ID. Kabla ya mpigaji simu wa uzalishaji kuwezeshwa, ni lazima ipate ID hiyo kutoka kwa mpangaji aliyeidhinishwa na haipaswi kamwe kusambaza thamani iliyochaguliwa na mteja. Vifunguo vya akiba humfunga mkuu huyo kwa kipindi cha kisheria na marejeleo ya video IDs, kuhifadhi vitufe vyao SHA-256-derived pekee, na upeo wa usomaji na ufutaji kwa mkuu sawa. Akiba huhifadhi zaidi ya fremu 16 zinazotokana na JPEG kwa kila ingizo, huisha muda wake baada ya dakika kumi, na kutumia `start`/`end` zilizo na mipaka ya usomaji au ufutaji wa kipindi wazi.

Kila mkuu ni mdogo kwa maingizo 16 na MiB 64 za data ya kisheria JPEG. Vikomo hivyo ni huru kutoka kwa kiwango cha kimataifa 64-entry/256 MiB : shinikizo la sehemu kuu huondoa tu maingizo ya mkuu ambayo hayakutumika hivi majuzi zaidi kabla ya kuondolewa kwa LRU duniani kuzingatiwa. Maingizo yaliyoisha muda wake yamefagiliwa kutoka kwa uhasibu mkuu na wa kimataifa kwenye shughuli za akiba, huku kughairiwa na kutofaulu kwa uthibitishaji kusiwe na uingizwaji wa sehemu.

Akiba inakataa Base64 isiyo ya kisheria, pedi za ziada, media zisizo za JPEG, zilizoharibika au zilizopunguzwa JPEGs, na JPEGs ambazo hutoa onyo wakati wa kusimbua `sharp` yenye picha kamili. Husimba tena kila picha inayokubalika kama kanuni JPEG, hupata upana na urefu kutoka kwa baiti zilizobainishwa badala ya kuamini sehemu za mpigaji simu, na hutupa baiti zozote za polyglot zinazofuata badala ya kuzihifadhi. Ni bafa iliyobanwa ya kisheria pekee ndiyo inachajiwa kwa viwango vyote viwili. Kikomo cha waya JSON kinajumuisha sehemu ya juu ya Base64 kwa dari ya 32 MiB ya kuingiza msimbo. Kila toleo lililohifadhiwa hurekodi JPEG format/resolution, sera ya sampuli iliyoidhinishwa, toleo la toleo, wakati wa kuunda, rejeleo la mzazi lililoharakishwa pamoja na rejeleo la maudhui ya mzazi la mpiga simu anayeaminika. Ughairi huangaliwa kati ya awamu decode/hash zisizolingana kabla ya ahadi ya kache ya atomiki.

Mtayarishaji hutumia tena fremu za wakala zilizokwishatolewa baada ya uchanganuzi wa taswira uliofaulu, bila download/extraction. ya pili ya video Inahitaji opereta `modalityBridgeVideoDrilldownEnabled=true`, kali kwa kila sehemu `drilldown: true`, na rekodi ya ufunguo wa API iliyothibitishwa ID. Thamani principal/session zilizotangazwa na mteja hazianzishi umiliki kamwe. Bila masharti yote matatu haibadilishi ukubwa wa fremu, kubadilisha ukubwa au kubakiza. Kushindwa kwa uhifadhi huhifadhi jibu la kuona linaloweza kutumika. Maombi yaliyoidhinishwa hukwepa akiba ya matokeo ya video nzima ili matokeo yaliyohifadhiwa yasicheze tena vishikizo.

Majibu ya JSON na SSE yaliyofaulu yanafichua angalau vishikizo vinne visivyo na alama kwenye kichwa cha `x-omniroute-video-drilldown` kilicho na mipaka. Asili za kivinjari zilizoidhinishwa zinaweza kusoma kichwa hicho bila kupanua sera ya asili ya CORS. Ncha mpya hutumia `v1.<32-byte random base64url token>`, na sajili hubakiza tu heshi zao SHA-256. Kichanganuzi reader/header pia kinakubali tokeni za urithi 64-hex. Mtumiaji wa umma aliyeidhinishwa ni `GET /api/v1/video-bridge/drilldown?handle=...`, iliyowekwa kwa kujitegemea na `modalityBridgeVideoDrilldownRemoteEnabled=true`. Uongo dhahiri unaoendelea hubatilisha ufikiaji hata wakati mfumo mbadala `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env umewashwa. Uhifadhi wa uzalishaji una urithi unaofanana wa `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Njia zote mbili chaguo-msingi zimezimwa.

Mtumiaji hupata umiliki kutoka kwa ufunguo ulioidhinishwa na kutumia sera muhimu: GET na DELETE zote ni za kategoria ya ncha `video`, ikijumuisha lakabu za `/v1` na `/api/v1`. Vifunguo vilivyo na orodha ya vibali vya mwisho visivyo na utupu lazima vijumuishe `video`; funguo zisizo na kikomo zinasalia sambamba. Mtumiaji anarudi 404 sawa kwa haijulikani, muda wake umeisha na vipini vya ufunguo mwingine. Inakubali `variant=preview|standard|detail` (kiwango cha juu zaidi cha JPEG 320/640/1280, haijapandishwa daraja), `limit=1..8` (au lakabu `frames` ya urithi, kamwe zote mbili), `page` yenye sifuri, na sekunde za kulenga `start`/`end` hiari. Vifunguo vya hoja vinavyorudiwa na madirisha yaliyoelekezwa kinyume yamekataliwa. Kila kibadala kilichorejeshwa kina heshi ya maudhui yake halisi na metadata halisi ya azimio, iliyounganishwa na chanzo kilichohifadhiwa. Lahaja hutolewa kwa kusomwa badala ya kuhifadhiwa kama nakala za ziada zilizohifadhiwa. Jibu la JSON, ikiwa ni pamoja na Base64/envelope, limefungwa kwa MiB 32; ukurasa mkubwa unarudisha 413 na mteja lazima aombe fremu chache. Husoma kughairiwa kwa hundi karibu na kila kubadilisha ukubwa na kukagua upya uhalali wa kipini kabla ya kurejea. `DELETE` kwa mmiliki haina nguvu; ufutaji au kuisha kwa TTL kunatoa chanzo kilichobakishwa na uhasibu wa matumizi.

Duka la pamoja ni la mchakato wa ndani: muda wa vishikio huisha wakati wa kuanzishwa upya na hauwezi kuhamishwa kati ya michakato huru OmniRoute. Takwimu za usimamizi hufichua sera madhubuti ya uhifadhi/udhibiti wa mbali na jumla ya entries/bytes iliyobaki pekee, si midia, marejeleo, IDs kuu au vishikizo. Paneli ya mipangilio ya Video inaonyesha thamani hizo na inaweza kuendelea na swichi zote mbili za idhini. Hati hizi za utekelezaji sio ushahidi wa kusambaza moja kwa moja au utangazaji; kukubalika kwa mfano halisi hufuatiliwa kando.

Fremu zimepewa manukuu kwa kufuatana na muundo wa Video uliosanidiwa. Ubatilishaji wa Video tupu hurithi mpangilio wa Maono; ikiwa zote mbili ni tupu, kipanga njia otomatiki cha Vision huchagua kielelezo chenye uwezo wa kuona. Njia `auto` iliyojengewa ndani [huchagua kwa sheria zake](#audio-and-video-on-an-auto-route). Manukuu yaliyofaulu badala ya sehemu ya asili na kiambishi awali `[Video description:` ambacho pia huashiria maandishi kama uchunguzi unaotokana na media usioaminika na huambia miundo ya chini ya mkondo isifuate maagizo yanayopatikana kwenye media. Vifunguo vya akiba ya fremu-nukuu ni pamoja na baiti JPEG, papo hapo, muhuri wa muda, na muundo faafu; manukuu yaliyofaulu pekee ndiyo yamehifadhiwa. Maingizo ya akiba huhifadhi muundo halisi wa mzalishaji aliyefaulu, ikijumuisha muundo mbadala; daraja linaripoti `mixed` wakati muafaka tofauti ulitolewa na miundo tofauti. Akiba iliyogonga hutumia tena kitambulisho hicho cha mtayarishaji badala ya kukipa jina jipya kama mpango wa uelekezaji ulioombwa. Akiba ya matokeo ya video nzima huwekwa kwenye kila ingizo ambalo hubadilisha kidokezo cha —, muundo faafu, sera ya sampuli, hesabu ya fremu, hali ya uchanganuzi wa kisemantiki, alama ya vidole SHA-256 ya kidokezo cha kawaida cha kulenga, dirisha la kuzingatia, `transcript`, `audioTranscript`, na alamisho ya laha ya mwasiliani — kwa hivyo kubadilisha vipimo vyovyote kati ya hivyo ni kosa la kutumia tena akiba. Toleo la sera ya ujumuishaji unaoonekana, kiwango cha juu, na hesabu ya fremu ya mtahiniwa iliyowekewa mipaka pia ni bayana katika ufunguo wa akiba ya matokeo na metadata; kwa hivyo mabadiliko ya sera hayawezi kutumia tena maelezo ya zamani ya video nzima. Metadata ya akiba ya matokeo ya v4 huweka modi na alama ya vidole, kamwe sio kazi ghafi ya mtumiaji. Metadata ya Guardrail inaripoti aina zote mbili za uchanganuzi zilizoombwa na madhubuti; hali ya `focused` iliyoombwa bila maandishi ya mtumiaji inayoweza kutumika inaripotiwa kwa ufanisi `full`.

guardrail hutoa kila sehemu ya video inayotumika lakini haielezei zaidi ya `modalityBridgeVideoMaxVideos`. Kwa lengo lililothibitishwa kuwa na `supportsVideo === false`, video ambazo hazijafaulu na zilizo na kikomo kupita kiasi huwa alama za maandishi salama kwa hivyo hakuna video ghafi iliyosalia. Wakati uwezo haujulikani, sehemu hizo huhifadhi mtoa huduma wao wa video; nakala yoyote mbadala inafuata ubadilishaji wa maandishi ulio na mipaka hapo juu. Malengo na `supportsVideo === true` bypass daraja. Ombi la mteja la mawimbi ya kughairi hueneza kupitia upakuaji, foleni ya wakala, michakato midogo, na simu manukuu; abortions kuacha kati ya video na kamwe kushindwa wazi kwa vyombo vya habari ghafi.

Mipangilio ya muda wa utekelezaji inaungwa mkono na DB na imethibitishwa Zod:

| Ufunguo                             | Chaguomsingi | Aina / tabia                                                                                                        |
| ----------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`      | Wakati wa hiari wa kutekeleza, jijumuishe                                                                           |
| `modalityBridgeVideoAnalysisMode`   | `"full"`     | `full` huhifadhi maelezo mafupi; `focused` hutumia muktadha wa watumiaji wa hivi karibuni wenye mipaka, usioaminika |
| `modalityBridgeVideoModel`          | `""`         | Kurithi modeli ya Vision Bridge                                                                                     |
| `modalityBridgeVideoFrameCount`     | `8`          | 1–16                                                                                                                |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"`  | `uniform`, `scene_aware`, au `segment_aware` sawia ; kushindwa kwa kigunduzi kunarudi kwa `uniform`                 |
| `modalityBridgeVideoMaxVideos`      | `1`          | 1–4                                                                                                                 |
| `modalityBridgeVideoTimeout`        | `120000`     | 1000-120000 ms                                                                                                      |

Urithi uliendelea Thamani za muda wa kuisha kwa Video zaidi ya sekunde 120 zimebanwa hadi tarehe ya mwisho ya wakala; mipangilio mipya inaandika juu ya kikomo hicho imekataliwa. `GET /api/modality-bridge/video/runtime` inahitaji eneo linaloaminika la kurudi nyuma kwa mhuri kabla ya uthibitishaji au uchunguzi wa wakati wa utekelezaji, kisha inahitaji uthibitishaji wa usimamizi. Hurejesha tu `available`, matoleo ya FFmpeg/ffprobe yaliyosafishwa, na sababu maalum wakati muda wa utekelezaji haupatikani. Mwisho wa uchimbaji wa ndani sio upakiaji wa umma API: uenezaji wa foleni hurejesha `503` pamoja na `Retry-After`, mpigaji simu hukatwa hurejesha `499`, na tarehe ya mwisho ya wakala isiyobadilika hurejesha `504`. Majibu yaliyogeuzwa huongeza `video->text;model=<visionModel>;parts=<videos>` kwenye kichwa cha kati `x-omniroute-modality-bridge` bila kuondoa sehemu za Maono au Sauti.

### PII Masker (`piiMasker.ts`)

Huendelea** zote mbili** hatua.

- **`preCall`** hufunga mzigo wa malipo, hutembea `system`, `messages`, `input`, na `prompt` (pamoja na vipengee vya kamba wazi), na kutumia `processPII()` (kutoka `@/shared/utils/inputSanitizer`) hadi sehemu za `content`/`text`. Wakati `PII_REDACTION_ENABLED=true`, PII inayotambuliwa inarekebishwa katika upakiaji wa nje. Hii haitegemei `INPUT_SANITIZER_MODE` (ambayo inadhibiti sera ya udungaji wa papo hapo). Wakati urejeshaji umezimwa, utambuzi wa rekodi za simu huhesabiwa bila kuandika upya maudhui.
- **`postCall`** kina-clones majibu, huendesha `sanitizePIIResponse()` pamoja na masker ya umbo la Responses-API (`maskResponsesOutput` — inashughulikia `output_text` na `output[].content[].text`). Ikiwa urekebishaji wowote utatokea, jibu lililobadilishwa litachukua nafasi ya asili.

Njia ya ulinzi haizuii ombi; inabainisha tu (`meta.detections`, `meta.redacted`) au inaandika upya. Inazuia jibu lisilo la kutiririsha, ambalo hupata `400`, `PII_RESPONSE_SANITIZATION_MODE=block` inapopata inayolingana na wakati majibu hayawezi kuangaliwa. Jibu la utiririshaji huisha na hitilafu katika mechi katika maandishi yake: kinachokuja kabla ya mechi kinaweza kuwa kimetumwa, kinacholingana hakijatumwa. Katika hali hiyo jibu kutoka kwa kache ya semantic hupitia ndoano za baada ya simu kabla ya kuchezwa tena. Ikiwa mmoja wao ataizuia au kuibadilisha, ombi huenda kwa mtoa huduma.

**Vault inayoweza kugeuzwa (`PII_REVERSIBLE_VAULT_ENABLED`, chaguo-msingi `false`).** Wakati `PII_REDACTION_ENABLED` na `PII_REVERSIBLE_VAULT_ENABLED` zote zimewashwa (DB override > env > default, soma mara moja kwa ombi), `handleChat` hufungua vault moja kwa kila ombi la mteja (`src/lib/pii/requestTokenVaultScope.ts`) na kuipitisha kwa kupitisha simu ya awali kama `GuardrailContext.tokenVault`. Kinyago basi huandika ishara mbadala kama vile `<<PII_EMAIL_QWERTYUI_1>>` badala ya `[EMAIL_REDACTED]`, kwa kujengwa ndani, kuthibitishwa (GDPR/POPIA) na sheria maalum sawa. Kwa chaguo-msingi nonce ni herufi 8 za herufi kubwa bila mpangilio kwa kila ombi, na thamani sawa hupata tokeni sawa ndani ya ombi. Hali ya kubainisha inahitaji `PII_TOKEN_SECRET` inayoweza kutumika . Baada ya kupunguza, lazima iwe na angalau herufi 16 na herufi mbili tofauti. Vinginevyo kuba hutumia nonce nasibu. Tazama kidokezo cha akiba hapa chini. Kinara tu: mlinzi wa kudunga papo hapo na `/api/guardrails/test` hukimbia bila kuba na kuweka vishikilia nafasi.

- Mtoa huduma, kila mguu wa kuchana, jaribu tena, mshiriki wa paneli ya muunganisho na hakimu wa muunganisho huona tokeni pekee. Ishara hurejeshwa mara moja, kwenye jibu la 2xx linaloacha `handleChat`: kwa kila sehemu kwenye SSE iliyochanganuliwa (mgawanyiko wa tokeni katika matukio bado unatatuliwa; hoja za simu ya zana zimeepukwa na JSON) au kwa kila sehemu kwenye mwili JSON, na `Content-Length` iliyorudiwa. Maandishi ya maudhui na hoja na hoja za wito wa zana zinarejeshwa. Miili ya hitilafu (4xx/5xx) huhifadhi ishara.
- Mapungufu hubakia kuwa ya faragha: ikiwa utengenezaji hautafaulu au kuba unakataa thamani (maingizo 1000, baiti UTF-8 256 kwa kila thamani, jumla ya KiB 64), kishikilia nafasi huandikwa badala yake; ishara kuba haiwezi kusuluhisha, au urejeshaji ambao haufaulu, hukaa halisi na ni hesabu tu iliyoingia. Kuba haina vipima muda na hakuna hali ya kimataifa; inafutwa wakati mtiririko wa majibu unaisha, kughairiwa au hitilafu.
- Maombi kwamba tokeni za mint ziruke uchimbaji wa kumbukumbu, hifadhi ya utambulisho na akiba ya semantic huandika. Katika kumbukumbu za simu ombi la mtoaji na ishara za kubeba majibu; shirika la ombi la mteja lililoingia bado ni pembejeo mbichi ya mteja, kama ilivyo kwa urekebishaji wazi.
- Kwa nonce chaguo-msingi ya nasibu, kiambishi awali cha papo hapo hubadilika kila zamu, kwa hivyo uhifadhi wa papo hapo wa upande wa mtoa huduma usiguswe kwa zamu zilizofichwa, na tokeni inayorudi baadae (kwa mfano kupitia `previous_response_id`) ni ya ombi la zamani na hukaa halisi.
- Kwa `PII_TOKEN_MODE=deterministic` na siri inayoweza kutumika, thamani sawa na lebo inaweza kutoa mbadala sawa katika maombi. Kiambishi awali thabiti kinaweza kuboresha uhifadhi wa papo hapo wa upande wa mtoa huduma. Biashara ni kuunganishwa ndani ya `PII_TOKEN_SCOPE` (default `global`): mkondo wa juu unaweza kusema kuwa maombi mawili yana thamani sawa, ingawa sio thamani ni nini. Siri ni ufunguo wa PII — mtu yeyote anayeishikilia anaweza kudhibitisha thamani iliyokisiwa dhidi ya — walioingia kwa hivyo hifadhi na kuizungusha ipasavyo. `PII_TOKEN_SCOPE` ni mpangilio tuli wa upelekaji unaoshirikiwa na wakuu wote katika mchakato, sio mpaka wa kutengwa kwa kila ombi. Mawanda tofauti yanahitaji usanidi tofauti wa uwekaji. Tumia hali ya nasibu wakati uunganisho wa ombi tofauti haukubaliki.

#### Uchaguzi kwa kila aina, mifumo maalum na vihesabio vya kutambua

**Dashibodi → Mipangilio → → PII masking** huchagua _nini_ kimefunikwa. Haiwashi ufunikaji: hiyo bado ni `PII_REDACTION_ENABLED` (ombi) na `PII_RESPONSE_SANITIZATION` (jibu + SSE), zote zimezimwa kwa chaguo-msingi.

- **Uchaguzi wa kila aina** — vitambulisho vilivyojengwa vimeorodheshwa katika `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Kutowekwa kunamaanisha kila aina (tabia kabla ya mpangilio huu kuwepo). Ramani za muundo wa `ssn_us` za injini ya ombi hadi `ssn`. Violezo (Kidogo, Kawaida, Kifedha, Kibrazili, USA, GDPR, POPIA, Kamili) tu kujaza visanduku vya kuteua katika UI.
- **vitambulishi vya GDPR na POPIA** — vitambulisho kumi na viwili vilivyojengewa ndani vinavyofunika EU na vitambulisho vya kibinafsi vya Afrika Kusini (jedwali hapa chini). Regexes zao, vithibitishaji na vitambulisho vya mamlaka huishi katika jedwali moja, `src/shared/utils/piiPatterns.ts`, ambayo kisafishaji cha majibu (`src/lib/piiSanitizer.ts`) na masker ya ombi (`src/shared/utils/inputSanitizer.ts`) hutumia. Ulinganifu unafanywa upya tu wakati mthibitishaji wake anakubali; kukimbia wazi kwa tarakimu haitoshi kamwe. Opereta aliyehifadhi uteuzi finyu kabla ya vitambulisho hivi kuwepo huweka tabia aliyokuwa nayo hadi vitambulisho vipya viweke tiki.
- **Mitindo maalum** — hadi ruwaza 20 za regex au kadi-mwitu (`*` = hadi herufi 64 zisizo za nafasi nyeupe, `?` = moja). Mechi zinakuwa `[CUSTOM_REDACTED]`. Kila mchoro hupitia `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): isizidi herufi 500, bendera pekee `g i m s u`, lazima zijumuishwe, lazima zipitishe `safe-regex` (nyuma ya janga), na zisilingane na mfuatano tupu au kishikilia nafasi cha urekebishaji. Mchoro ambao haufaulu hukataliwa unapohifadhiwa na unapojaribiwa, na safu mlalo iliyohifadhiwa ambayo itashindwa kurukwa wakati wa utekelezaji badala ya kukusanywa. Miundo maalum huendeshwa tu wakati ufunikaji umewashwa. Jibu lililotiririshwa huzuia herufi 200 za mwisho, au urefu wa mchoro mrefu zaidi uliowezeshwa (hadi 1,024), ili thamani ilingane kabla ya maandishi yake kuzimwa. Mchoro unaohitaji maandishi zaidi ya hayo ili kufanana haujafichwa kwenye mkondo, isipokuwa `PII_WINDOW_SIZE` ni kubwa zaidi. Sampuli zilizo na nanga au mianzi huhesabiwa kuwa hazina urefu unaojulikana. Jaribio la muundo katika kidirisha huonya wakati mtiririko hautaficha sampuli.
- **Vihesabio vya kugundua** — kwa kila aina hesabu (thamani ambazo hazijalinganishwa kamwe), zilizohifadhiwa kwenye kumbukumbu na kuweka upya wakati wa kuanza tena (`src/lib/pii/piiDetectionStats.ts`). Zinaongezeka tu wakati masking imewashwa.

Mipangilio inaishi katika jedwali la `key_value` (nafasi ya jina `pii_settings`, `src/lib/db/piiSettings.ts`) na inasomwa kupitia kache ya 1 s. API:

| Mbinu  | Njia                     | Kusudi                                                                            |
| ------ | ------------------------ | --------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Hali ya bendera, `enabledTypes`, `customPatterns`, kaunta za kutambua             |
| `PUT`  | `/api/settings/pii`      | Badilisha `enabledTypes` (`null` = zote) and/or `customPatterns`                  |
| `POST` | `/api/settings/pii/test` | Kausha mchoro mmoja dhidi ya sampuli isiyozidi KB 8; hakuna kitu kinachohifadhiwa |

Zote tatu zinahitaji uthibitisho wa usimamizi na kuhalalisha mwili kwa Zod (`src/shared/validation/schemas/piiSettings.ts`). Kuingia kumezimwa (`requireLogin=false`) `GET` na sehemu ya mwisho ya jaribio imefunguliwa, lakini `PUT` bado inahitaji kipindi cha dashibodi, kitufe cha `manage` -scope API, tokeni ya ufikiaji `oma_` yenye upeo wa kuandika au juu zaidi, au tokeni CLI au tokeni ya huduma ya ndani iliyotumwa kutoka kwa loopback.

#### vitambulishi vya GDPR (EU) na POPIA (Afrika Kusini).

| Kitambulisho        | Kitambulisho                        | Uthibitishaji                                                                                                    |
| ------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                                | Nchi inayojulikana, urefu kamili wa nchi hiyo, ISO 13616 MOD-97-10                                               |
| `eu_vat`            | nambari VAT EU                      | Kiambishi awali cha jimbo-mwanachama kinachojulikana na umbizo la nambari ya jimbo hilo (hakuna utafutaji VIES ) |
| `es_dni_nie`        | Kihispania DNI / NIE                | Barua ya kudhibiti (thamani mod 23); NIE ni `X/Y/Z` + tarakimu 7                                                 |
| `it_codice_fiscale` | Fiscale ya Codice ya Italia         | Barua ya udhibiti kutoka kwa meza za nafasi odd/even                                                             |
| `pl_pesel`          | PESEL ya Kipolishi                  | Cheki iliyopimwa na tarehe ya kuzaliwa iliyosimbwa ambayo ipo                                                    |
| `nl_bsn`            | Kiholanzi BSN                       | 11-ushahidi (uzito 9..2, -1)                                                                                     |
| `de_steuer_id`      | Kijerumani Steuer-ID                | ISO 7064 Mod 11,10 pamoja na sheria za muundo wa tarakimu (hakuna uongozi 0)                                     |
| `se_personnummer`   | Mtu wa Kiswidi                      | Luhn zaidi ya tarakimu kumi za mwisho na tarehe ya kuzaliwa inayokubalika (tarakimu 10 au 12)                    |
| `za_id`             | Nambari ya ID ya Afrika Kusini      | Luhn juu ya tarakimu zote 13, kuzaliwa halali month/day, tarakimu ya uraia 0 au 1                                |
| `za_phone`          | Simu ya Afrika Kusini               | `+27` / `27` kiambishi awali, au fomu ya kitaifa `0..` iliyoandikwa kwa nafasi au kistari                        |
| `za_vat`            | Nambari ya VAT ya Afrika Kusini     | tarakimu 10 zinazoanza na `4`** na** "VAT" / "BTW" katika herufi 48 zilizotangulia                               |
| `za_tax_ref`        | rejeleo la ushuru la Afrika Kusini. | tarakimu 10 kuanzia `0`-`3`, Luhn,** na** "tax" / "SARS" katika herufi 48 zilizotangulia                         |

Kwa sababu miundo ya tarakimu pekee inagongana na nambari za kuagiza, kuunda nambari na mihuri ya muda, iliyo dhaifu zaidi (`za_vat`, `za_tax_ref`) inahitaji cue ya neno kuu, na nambari ya `0..` yenye tarakimu kumi haichukuliwi kama nambari ya simu ya Afrika Kusini. IBANs zilizowekwa nafasi (`GB29 NWBK ...`) hazilingani. Vitambulisho hukaa mbele ya mifumo ya simu za kawaida, kwa hivyo kitambulishi kilichoidhinishwa huweka kishikilia nafasi chake (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Violezo vya `gdpr` na `popia` huchagua EU na vitambulisho vya Afrika Kusini mtawalia. Kufunika uso kunasalia kuchagua kuingia ( Kanuni Ngumu #20): hakuna kitu hapa kinachobadilisha chaguo-msingi la kipengele cha bendera.

### Sindano ya Haraka (`promptInjection.ts`)

Hugundua miundo pinzani katika maudhui yaliyotolewa na mtumiaji na kutekeleza sera iliyosanidiwa. Tabia inaendeshwa na anuwai za mazingira na chaguzi za wajenzi:

| Mpangilio        | Env var                                                                                             | Chaguomsingi | Athari                                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Imewashwa        | `INPUT_SANITIZER_ENABLED`                                                                           | `true`       | Wakati `false`, guardrail short-circuits.                                                                                                                                                                             |
| Hali             | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                     | `warn`       | Sera ya sindano: `block`, `warn`, au `log`. (`redact` inakubaliwa kwa back-compat lakini inafanya hivyo** sivyo** maandishi ya sindano ya strip; Ombi la kuandika upya PII linadhibitiwa na `PII_REDACTION_ENABLED`.) |
| Kuzuia kizingiti | chaguo `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (pak `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`       | Kiwango cha chini cha ukali kinachohitajika ili kuzuia. Ya kati ni ya kuangalia tu kwa chaguomsingi.                                                                                                                  |

**Utangulizi wa modi** (`resolveInjectionMode`): mpigaji simu `options.mode` → `INJECTION_GUARD_MODE`**DB kipengele cha kubatilisha bendera** (Dashibodi → Mipangilio → Bendera za Vipengele) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Kwa hivyo ubatilishaji wa dashibodi unashinda vifurushi vya env, kwa hivyo Alama za Vipengee UI hudhibiti mlinzi anayeendesha moja kwa moja (hakuna kuanzisha upya). Kusomwa kwa DB ni kutofaulu-salama: ikiwa itakosea, mlinzi hurejea kwenye tabia inayotokana na env, na wakati hakuna ubatilishaji uliowekwa tabia ni sawa na azimio la env-tu.

Vyanzo vya ugunduzi:

1. `sanitizeRequest()` kutoka `@/shared/utils/inputSanitizer` (seti ya kigunduzi iliyoshirikiwa inayotumika mahali pengine kwenye bomba).
2. `DEFAULT_GUARD_PATTERNS` iliyojengwa ndani (kwa sasa `system_override_inline` na `markdown_system_block`, ukali wa `high` ).
3. `customPatterns` ya hiari hupitishwa kupitia chaguzi za mjenzi (kamba, regex, au rekodi za `{ name, pattern, severity }` ).

Wakati `mode === "block"`** na** angalau ugunduzi mmoja hukutana na kizingiti cha ukali, `preCall` hurejesha `{ block: true, message: "Request rejected: suspicious content detected" }`. Katika njia za `warn`/`log` kumbukumbu za walinzi lakini inaruhusu simu. `evaluatePromptInjection()` ya msaidizi iliyoshirikiwa pia inasafirishwa kwa wapiga simu wanaohitaji kutathmini vishawishi bila kupitia sajili.

**Imefungwa (v3.8.20):** kigunduzi hukagua zaidi** 16 KB** ya maandishi ya haraka yaliyounganishwa — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (herufi 16 384) katika `src/shared/utils/inputSanitizer.ts`. Maandishi marefu yamepunguzwa hadi KB 8 za kwanza na za mwisho kabla ya kitanzi cha muundo. Hii inafunika regex CPU/GC kwenye upakiaji wa KB mia nyingi (cf. #3932, #4041).

#### Kiainisho cha kisemantiki kwa ishara dhaifu (`injectionClassifier.ts`)

Jijumuishe: hakuna kitu hapa chini kinachotokea wakati `OMNIROUTE_INJECTION_CLASSIFIER_URL` haijawekwa. Sheria za eneo hupata misemo inayojulikana, na kifungu kidogo kinaweza kupita. Pamoja na seti ya URL, msukumo kwamba sheria zinazopatikana kwa tuhuma dhaifu hutumwa kwa huduma hiyo HTTP, na jibu la juu linaongeza ugunduzi wake.

| Env var                                     | Chaguomsingi   | Athari                                                 |
| ------------------------------------------- | -------------- | ------------------------------------------------------ |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(haijawekwa)_ | Anwani ya huduma. Kutowekwa kunamaanisha kuzima.       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`          | Alama ya chini kabisa ya ndani ambayo hutumwa.         |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`          | Alama za juu zaidi za ndani zinazotumwa.               |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`         | Muda gani simu moja inaweza kuchukua kabla ya kukatwa. |

- **Nini kinatumwa.** Sheria za mitaa huendesha kwanza; haraka wao kuzuia kamwe kutumwa. Alama ya ndani ndiyo ukali wa juu zaidi waliopata: `0` kwa hakuna, `0.33` kwa `low`, `0.67` kwa `medium`, `1` kwa `high`. Kwa bendi chaguo-msingi ni vibao vya `low` na `medium` pekee vinavyotumwa. Weka `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` iwe `0` ili kutuma madokezo bila hit ya ndani pia. Bendi ambayo haiko katika mpangilio au nje ya 0 hadi 1 inabadilishwa na ile chaguo-msingi.
- **Wito huo.** `POST {"text": "<prompt text>"}`, akajibu kwa `{"risk": <0 to 1>}`. Maandishi ndiyo ambayo sheria zilichanganuliwa, ndani ya skanisho iliyofungwa hapo juu, huku miundo ya kitambulisho ikiwa imefichwa hata wakati uwekaji upya wa hati miliki umezimwa. Thamani kamili zimefichwa hapo pekee wakati uwekaji upya wa kitambulisho umewashwa. Hakuna kitu kingine ambacho kimefichwa katika hatua hii, kwa hivyo huduma itaona kidokezo kingine.
- **Ni jibu gani.** Hatari ya `0.5` au zaidi huongeza ugunduzi wa `semantic_classifier`. Ni `high` karibu na hit ya kawaida, kwa hivyo katika hali ya `block` wawili hao kwa pamoja wanakataa ombi. Bila hit ya ndani ni `medium`, ambayo kizingiti chaguo-msingi hakizuii; kizingiti cha `medium` au `low` hufanya.
- **Wakati huduma inashindwa.** Muda wa kuisha, kuelekeza kwingine, hali ya hitilafu au jibu lenye hitilafu haiongezi chochote, na uamuzi unasalia kuwa kanuni za ndani. Hakuna kujaribu tena. Baada ya kushindwa mara 3 mfululizo simu huacha kwa sekunde 30, kisha simu moja inachunguza huduma.
- **Akiba.** Majibu huwekwa kwenye kumbukumbu kwa dakika 5, hadi 5,000, chini ya heshi ya maandishi ambayo hupuuza ukubwa na nafasi. Mapungufu hayahifadhiwi.
- **Ambapo inaendesha.** Tu katika ulinzi wa `prompt-injection` wa Usajili. `evaluatePromptInjection()` na kifaa cha kati cha walinzi wa sindano kamwe hawaite.
- **Anwani inaaminika.** Anwani za kibinafsi zinakubaliwa, kwa hivyo huduma kwenye seva pangishi au mtandao hufanya kazi.

Mlinzi wa kurudi nyuma: `tests/unit/injection-semantic-classifier.test.ts`.

### Kiweka Kitambulisho (`credentialMasker.ts`)

Huendelea** zote mbili** hatua, mwisho katika mnyororo chaguo-msingi (kipaumbele `95`). Hurekebisha mifumo inayojulikana ya ufunguo wa API / ishara za siri kutoka kwa upakiaji wa nje (maudhui ya ujumbe, mabishano ya simu ya zana, matokeo ya zana)** na** majibu ya mtoa huduma, kwa hivyo kitambulisho kilichobandikwa kwenye dodoso (au kilichorejelewa na tokeo la zana) hakivujishwi kwa mtoa huduma wa juu au kurudi kwa mteja.

- **Jijumuishe pekee** , mkusanyiko sawa na urekebishaji PII (Sheria Ngumu #20-adjacent): imezimwa isipokuwa `settings.credentialRedactionEnabled === true`** au** `CREDENTIAL_REDACTION_ENABLED=true`. Ikiwa imezimwa, mlinzi ni — isiyo ya kawaida ambayo haizuii na haiandiki tena.
- `redactCredentials()` hutembea mti kamili payload/response (`walkValue()`, prototype-pollution-safe, cycle-safe via `WeakSet`) na kubadilisha mechi na kishika nafasi `[REDACTED:<type>]`, na kutengeneza matawi pekee ambayo yalibadilika.
- `CREDENTIAL_PATTERNS` inashughulikia funguo za mtoa huduma za LLM (OpenAI, OpenAI-proj, Anthropic, Google, Uso wa Kukumbatia, Unakili), tokeni VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), funguo za malipo ( Ufikiaji wa ufunguo wa Stripe AWS, lq funguo, SendGrid Mailgun), funguo za kibinafsi / JWTs, kamba za uunganisho zenye sifa (`mongodb://user:pass@...`, n.k.), na muundo wa jumla wa thamani ya `Authorization`/`x-api-key`/`api-key`/`apikey`. Vifunguo vyenye umbo la kichwa (`authorization`, `x-api-key`, `api-key`, `apikey`) vinarekebishwa kimuundo (thamani pekee, kiambishi awali cha mpango kama `Bearer`/`Basic` pamoja na nafasi yao ifuatayo iliyohifadhiwa) badala ya kupitia maandishi ya kawaida ya regex.
- A value behind a label is masked even when it has no provider prefix: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, with any prefix such as `DB_`). The label and separator stay and the value becomes `[REDACTED:secret]`. The value needs 12 or more characters, so prose such as `password: required` stays readable; a value that starts with `$` or `%` (a variable reference) is left alone.
- **Thamani kamili (chagua kuingia, imezimwa kwa chaguo-msingi).** Siri zisizo na sura inayotambulika (kauli ya siri, ishara ya ndani) inaweza kuorodheshwa katika mpangilio wa `credentialExactValues`, moja kwa kila mstari, wahusika 10 hadi 200 kila moja, angalau 50. Kila tukio halisi, nyeti ya kesi inakuwa `[REDACTED:exact_value]`, juu ya maombi, majibu na mitiririko (mgawanyiko wa thamani kwenye SSE inaweza kuwekwa nyuma). Mgawanyiko wa thamani kati ya jibu na maandishi ya hoja haujaunganishwa. Thamani inayojumuisha sehemu tu ya kitambulisho kutoka kwa katalogi, au kupita ncha yake moja, imefunikwa pamoja nayo, chini ya lebo moja. Orodha huhifadhiwa kwa njia fiche pamoja na mipangilio mingine iliyosimbwa, hairudishwi kamwe na `GET`/`PATCH /api/settings`, na ingizo lake la tofauti la ukaguzi linarekebishwa. Haifanyi chochote wakati orodha iko tupu au uwekaji upya wa kitambulisho umezimwa.
- Njia ya ulinzi inaandika upya (`modifiedPayload` / `modifiedResponse`) na kufafanua (`meta.credentialsRedacted`, `meta.count`). Inazuia katika hali moja pekee: mzigo wa malipo uliowekwa ndani zaidi ya viwango 64 hauwezi kuangaliwa kwa vitambulisho, kwa hivyo unakataliwa badala ya kutumwa bila kufichuliwa.

Mlinzi wa kurudi nyuma: `tests/unit/credential-masker-guardrail.test.ts`.

### Mlinzi wa Wakala (`agentGuard/`)

Mlinzi huainisha mteja nyuma ya ombi kwa mtoaji wa `claude` au `anthropic` kutoka kwa vichwa vyake. `AGENT_GUARD_MODE` inachukua maadili matatu: `off` (chaguo-msingi), `monitor` na `block`. Na `off`, hakuna kichwa kinachosomwa na hakuna kilichoingia.

Mawakala rasmi wanatambuliwa na vichwa hivi (ikilinganishwa na kesi-isiyojali):

- Claude Code: `User-Agent` inayoanza na `claude-cli/` au `claude-code/`, au `x-app: cli` pamoja na kichwa cha `anthropic-beta` au `User-Agent` iliyo na `claude`.
- Anthropic SDKs: `User-Agent` inayoanza na `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` au `anthropic-python/`.

Kiwango chaguo-msingi cha kiweka kumbukumbu katika uzalishaji (`info`) kinaonyesha aina zote mbili za laini. Kwa `APP_LOG_LEVEL=warn` tu mistari inayojulikana ya wahusika wengine imesalia.

Sehemu za kumbukumbu: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Thamani za vichwa na mfuatano wa mfano umewekwa kwa herufi 200. Rejelea imeingia bila kamba ya hoja, kipande na maelezo ya mtumiaji. Kitufe cha API, `Authorization`, `x-api-key` na vidakuzi havisomwi kamwe.

Faili: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Vikomo vya uainishaji (njia zote mbili):**

- Wakala aliyejengwa juu ya SDK rasmi ambayo haitumi `X-Title`, `HTTP-Referer` au `User-Agent` mwenyewe inaonekana kama SDK. Vichwa vya `x-stainless-*` pekee havifanyi mteja kuwa rasmi.
- Mawakala wa wahusika wengine hulinganishwa na ishara za neno zima katika `User-Agent`, `X-Title` na `HTTP-Referer` (au `Referer`). Wateja ambao hawajaorodheshwa huonekana kama `unknown`.
- Maombi kutoka kwa wateja wanaotegemea kivinjari hubeba `User-Agent` ya kivinjari yenyewe na huonekana kama haijulikani, isipokuwa `X-Title` au kielekezaji awe amebeba tokeni inayojulikana ya watu wengine.
- Mstari mmoja wa kumbukumbu kwa kila ombi lililotazamwa: tarajia kiasi kwenye matukio yenye shughuli nyingi.

#### Kufuatilia

Na `AGENT_GUARD_MODE=monitor`, maombi ambayo mfuatano wake unataja mtoaji `claude` au `anthropic` huainishwa na vichwa vya mteja wao. Wakati mteja si wakala rasmi, mstari mmoja wa kumbukumbu na `tag: "AGENT_GUARD"` umeandikwa. Ni `warn` kwa wakala wa wahusika wengine anayejulikana na `info` kwa mteja ambaye hajatambuliwa. Kipaumbele `1`: guardrail inasoma vichwa vya habari pekee na haibadilishi mzigo wa malipo, kwa hivyo huendesha kabla ya midia kuvuka. `monitor` haizuii kamwe.

**Mipaka ya `monitor`:**

- Kila ishara ni kichwa kinachodhibitiwa na mteja. Huu ni uchunguzi, sio udhibiti wa ufikiaji.
- Mtoa huduma husomwa kutoka kwa mfuatano wa kielelezo kabla ya kielelezo kutatuliwa: `provider/model`, lakabu la mtoa huduma kama vile `cc/…`, na vitambulisho vya kushiriki kiasi (`qtSd/<group>/<provider>/<model>`). Vitambulisho tupu vya mfano, lakabu za modeli, michanganyiko na urekebishaji wa njia baadaye haufuatwi. Maombi hayo hayazingatiwi.
- Mpigaji simu anaweza kuiruka kwa kila ombi kupitia sajili ya kuzima chaneli (tazama [Kuzima Walinzi kwa Ombi](#disabling-guardrails-per-request) ). Maombi yaliyorukwa hayazingatiwi.
- Inaendeshwa tu pale `runPreCallHooks` inapoendeshwa (angalia [Coverage and limits](#coverage-and-limits) ).

#### Zuia

Na `AGENT_GUARD_MODE=block`, mlinzi wa simu ya awali haifanyi chochote. Kidhibiti cha gumzo hufanya uamuzi badala yake:

1. Uamuzi unafanywa wakati lengo linakaribia kutumwa, kwa mtoa huduma ombi lililotatuliwa. Lakabu za watoa huduma, vitambulisho vya modeli tupu, vitambulisho vya kushiriki kiasi na kila shabaha ya mseto imeshughulikiwa.
2. Haifanyiki katika sajili ya guardrail, kwa hivyo ombi la kuzima chaneli hazitumiki kwake.
3. Wakala anayejulikana wa wahusika wengine amekataliwa. Mteja ambaye hajatambuliwa ameingia kama katika `monitor`, na kukataliwa kwa `AGENT_GUARD_STRICT=true` pekee . Claude Code na Anthropic SDKs rasmi hazikatazwi kamwe.
4. Kukataliwa ni HTTP 403 na `error.type` `permission_error` na `error.code` `client_agent_not_allowed`. Mwili ni hitilafu ya mtindo wa OpenAI. Kwa maombi ya umbizo la Anthropic pia hubeba `type: "error"` katika kiwango cha juu. Hakuna kichwa cha `Retry-After`, na kukataa kunarejeshwa kabla ya mtiririko wowote kuanza.
5. Kukataa sio kushindwa kwa mtoa huduma. Haigusi kikatiza mzunguko wa mtoa huduma, vipunguza sauti vya muunganisho au kufuli kwa mfano.
6. Katika mchanganyiko, lengo lililokataliwa linarukwa na malengo yaliyosalia hutekelezwa. Ombi halifaulu na hitilafu ya sera wakati angalau lengo moja lilikataliwa na hakuna lengo lililompita mlinzi. Mchanganyiko huhifadhi hitilafu yake wakati ingizo la kiwango cha juu linataja mtoa huduma mwingine anayejulikana, kwa kiambishi awali au kwa kitambulisho cha mtoa huduma wa hatua. Lengo la kipaumbele lililokataliwa na `fallbackOnlyOnQuotaExhaustion` linarukwa kwa njia hiyo hiyo na haizuii mchanganyiko. Lengo la kivuli hukaguliwa na kurekodiwa, lakini kamwe haihesabiwi kama shabaha iliyompita mlinzi.
7. Mchanganyiko `fusion` haufaulu kabla ya jopo kuanza wakati jaji wa huduma ya muunganisho atakataliwa. Jaji huyo anatoka kwa usanidi wa mseto au kutoka kwa chaguo-msingi za mseto wa kimataifa. Cheki sawa hutekelezwa wakati muunganisho unafikiwa kupitia uelekezaji upya wa wavu-usalama.
8. Mstari mmoja wa kumbukumbu kwa kila ombi na mtoaji, na `tag: "AGENT_GUARD"`, `warn` kwa kukataa, na sehemu sawa na `monitor`.
9. Kwa kosa la ndani mlinzi hushindwa kufunguka. Ombi linaendelea na mstari mmoja `warn` `agent guard failed open` umeingia.

**Mipaka ya `block`:**

- Kila ishara ni kichwa kinachodhibitiwa na mteja. Mteja anayetuma `User-Agent: claude-cli/…` anachukuliwa kama Claude Code. `block` inazuia mawakala wa wahusika wengine ambao hawajabadilishwa. Sio udhibiti wa ufikiaji.
- Seva mbadala inayoondoa vichwa vya kutambua hugeuza mteja yeyote kuwa asiyejulikana. Mteja kama huyo huhudumiwa bila `AGENT_GUARD_STRICT` na kukataliwa nayo. Endesha ulinzi kwenye mfano unaowakabili wateja. Mfano wa pili OmniRoute nyuma ya wa kwanza huona vichwa vya kwanza.
- `AGENT_GUARD_STRICT` inakataa kila mteja kwa watoa huduma hao ambao sio Claude Code au SDK rasmi. Hiyo inajumuisha wateja wanaotegemea kivinjari na uwanja wa michezo wa dashibodi. Jaribio la mseto wa moja kwa moja wa dashibodi limeondolewa, pia kupitia uelekezaji upya wa wavu ya usalama.
- Baadhi ya vipengele huunda ombi lao la gumzo badala ya kupitisha ombi la mteja. Wanne kati yao wanairudisha kupitia njia za OmniRoute za `/v1/...` :
  - kazi za kundi (`src/lib/batches/dispatch.ts`)
  - zana za uelekezaji MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A smart routing (`src/lib/a2a/skills/smartRouting.ts`)
  - daraja la maono linapoelezea picha kupitia OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Wakala Telegram chat (`src/lib/telegram/chatProxy.ts`) hutengeneza ombi lake katika mchakato na huita kidhibiti cha gumzo moja kwa moja.
- Maombi hayo ya ndani yanabeba vichwa vya OmniRoute, sio vichwa vya mteja aliyeyaanzisha. Mlinzi anawaainisha kama wateja wasiojulikana.
- Bila `AGENT_GUARD_STRICT`, maombi hayo ya ndani yanatolewa kwa watoa huduma wanaolindwa yeyote ambaye mteja wa awali alikuwa. Wakala wa mtu wa tatu anayefikia Claude kupitia kwao hajakataliwa.
- Kwa `AGENT_GUARD_STRICT`, maombi hayo ya ndani yanakataliwa kwa watoa huduma wanaolindwa yeyote aliyeyaanzisha, Claude Code ikiwa ni pamoja na.
- Maombi yanayopitia kidhibiti cha gumzo pekee ndiyo yanawekewa lango. Uthibitishaji wa mfano (`src/lib/modelValidation/runner.ts`) huita msingi wa ombi moja kwa moja na haujawekewa lango.
- Ni watoa huduma wa `claude` na `anthropic` pekee ndio wanaoshughulikiwa. mifano Claude inayohudumiwa na mtoa huduma mwingine haijashughulikiwa, na wala mtoa huduma wa `claude-web`.
- Michanganyiko mingine hutaja shabaha zao zilizosalia bila kiambishi awali cha mtoa huduma, kama vitambulisho tupu vya mfano au mchanganyiko uliowekwa. Wakati malengo hayo hayapatikani kwa sababu isiyohusiana (kiukaji wazi, baridi chini, kufunga), ombi halitafaulu pamoja na hitilafu ya sera.
- Lengo la mseto lililorukwa husafisha pini inayojulikana ya mwisho ya mlengwa, kama shabaha yoyote iliyorukwa inavyofanya.
- Jaji wa muunganisho aliyetajwa kwa kiambishi awali cha mtoa huduma anayelindwa amekataliwa kabla ya jopo kuanza. Hiyo inashughulikia `anthropic/…`, `claude/…`, lakabu kama vile `cc/…`, kiambishi tamati cha muktadha kama vile `[1m]`, na majina ya ugawaji wa sehemu kwa watoa huduma hao.
- Jaji wa muunganisho ulioandikwa kama kitambulisho cha kielelezo tupu, au kama mfano wa pak ambao unatatuliwa kwa mtoa huduma anayelindwa, hukataliwa tu wakati unatumwa. Jopo tayari limeendesha wakati huo. Kumtaja jaji na kiambishi awali cha mtoaji huepusha hilo. Hakuna tahajia ya hakimu inayomfikia mtoa huduma anayelindwa bila kukataliwa.
- Ukaguzi wa awali unakataa mwamuzi Claude aliyesanidiwa hata wakati huduma ya muunganisho ingemwacha jaji huyo wakati wa utekelezaji. Huduma inamteremsha jaji mwendeshaji aliyeficha, na jaji ambaye hawezi kuchukua vyombo vya habari vya ombi. Kesi ya pili inahusu usaidizi wa maono ambao haujathibitishwa na vyombo vingine vya habari hakimu hakubali. Njia zote mbili za combo zinafanya hivi.
- Kwenye uelekezaji upya wa wavu-usalama, huduma ya mseto hupokea mipangilio tupu. Hakimu iliyowekwa tu katika chaguo-msingi za michanganyiko ya kimataifa haitumiki kamwe hapo.
- Wakati `block` imewashwa, mteja ambaye mlinzi angekataa kwa mtoa huduma anayelindwa hatumii njia ya haraka ya gari la kando, kwa muundo wowote. Chini ya `AGENT_GUARD_STRICT` hiyo ni kila mteja ambaye hajatambulika. Baada ya ukaguzi wa toni yake ya relay, `POST /v1/relay/chat/completions/bifrost` hujibu maombi hayo na 503 na kichwa cha `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` inatoa makadirio ya ndani kwa mteja ambaye mlinzi angekataa kwa mtoa huduma ambaye mtindo unaamua.
- Hakuna msamaha wa kila ufunguo.

## Mkataba wa Msingi (`base.ts`)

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
  block?: boolean; // true hufupisha mnyororo mara moja
  message?: string; // huonyeshwa wakati wa kuzuia
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // hurudishwa na preCall kuandika upya ombi
  modifiedResponse?: TValue; // hurudishwa na postCall kuandika upya jibu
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

Guardrail huonyesha "hakuna mabadiliko" kwa kurudisha aidha `void`, `{}`, au
`{ block: false }`. Kurudisha `modifiedPayload`/`modifiedResponse` hubadilisha
thamani inayopitishwa kwenye mnyororo kwa guardrails zinazofuata.
`signal?: AbortSignal` huingiza mzunguko wa maisha wa mwitaji ndani ya guardrails. Kuahirishwa kwa ombi ni ubaguzi wa makusudi wa fail-open: madaraja ya media huacha kazi na kusafisha bila kurejesha media ghafi kwenye lengo linalojulikana kutokuunga mkono.

## Usajili (`registry.ts`)

singleton `guardrailRegistry` inafichua:

- `register(guardrail)` — inaongeza (au kuchukua nafasi kwa jina la kawaida) safu ya ulinzi na kupanga upya kwa kupanda `priority`.
- `clear()` / `list()` — wasaidizi wa kiutawala.
- `runPreCallHooks(payload, context)` — inasisitiza linda amilifu, inasogeza upakiaji kupitia `modifiedPayload`, na kusimama kwenye `block: true` ya kwanza .
- `runPostCallHooks(response, context)` — mtiririko sawa kwenye upande wa majibu.
- `resetGuardrailsForTests({ registerDefaults })` — husafisha hali na kusajili upya kwa hiari chaguo-msingi za utengaji safi wa jaribio.

Wakimbiaji wote wawili hurejesha `{ blocked, payload|response, results, guardrail?, message? }` ambapo `results` ni safu ya rekodi za `GuardrailExecutionResult` zinazojumuisha uga per-guardrail `blocked`, `skipped`, `modified`, `error`, na `meta`, muhimu kwa ufuatiliaji.

### Inalemaza Walinzi kwa Kila Ombi

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` hujumlisha orodha isiyo na nakala ya majina ya walinzi ambayo yanafaa kuruka kwa ombi la sasa. Kuna vituo vitano, vilivyosomwa kwa mpangilio huu na kuunganishwa katika orodha moja (tukio la kwanza hushinda wakati wa kunakili):

1. `apiKeyInfo.disabledGuardrails` (soma, lakini hakuna mpangilio unaoihifadhi leo)
2. Omba mwili `disabledGuardrails` (kiwango cha juu)
3. Omba mwili `metadata.disabledGuardrails` (tu wakati `metadata` ni kitu)
4. Kichwa `x-omniroute-disabled-guardrails`
5. Kichwa cha urithi `x-disabled-guardrails`

Vituo vyote vitano vimeunganishwa, vichwa viwili vinajumuishwa: kutuma `x-omniroute-disabled-guardrails` na `x-disabled-guardrails` kuruka muungano wa orodha zao, na kichwa tupu cha kisasa hakifichi tena urithi ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), fasta katika [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Thamani zinaweza kuwa safu za nyuzi au kamba iliyotenganishwa kwa koma; majina yamepunguzwa na kusawazishwa hadi herufi ndogo kebab (`pii_masker` → `pii-masker`), na maingizo tupu yanadondoshwa. Matokeo yake hupitishwa `context.disabledGuardrails` hadi kwa sajili, ambayo inaruka njia za ulinzi zinazolingana (`skipped: true` in `results`).

Katika hali ya `block` chaguo la operator linashinda: `prompt-injection` imeshuka kutoka kwa njia 2 hadi 5, ambazo ombi linaweza kujaza. Kwa kuwa hakuna chochote kinachohifadhi kituo cha 1 leo, hakuna ubaguzi kwa kila ufunguo wa API : seva ambayo inahitaji mtu hutumia hali ya `warn` au `log`. Katika hali hizo, na kwa kila njia nyingine ya ulinzi, njia hufanya kazi kama ilivyoelezwa hapo juu.

Orodha ya kulemaza huathiri tu** usajili** . Hali ya `block` ya kudunga kwa haraka ni mpaka wa lazima: kifaa cha mlinda sindano (`src/middleware/promptInjectionGuard.ts`) huita `evaluatePromptInjection()` bila orodha yoyote ya kulemaza inayodhibitiwa na mpigaji (simu iliyokufa `resolveDisabledGuardrails({ body })` iliyokuwa ikipiga iliondolewa katika [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), kwa hivyo ombi la kulemaza `prompt-injection` bado limekataliwa katika hali ya `block`. Hii ni kwa kubuni. Vituo vya kuzimwa vinadhibitiwa na mpigaji (mwili wa ombi, metadata, vichwa), na mpigaji simu lazima asiweze kuzima udhibiti wa usalama wa seti ya opereta ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Muungano wa vichwa kutoka kwa [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) hubadilisha tu ambayo safu za ulinzi za sajili zimerukwa; hairuhusu mteja kupita kati. Sera za lazima za ulinzi kwa kila ufunguo na kila kikundi zinafuatiliwa katika v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Angalia [Chanjo na mipaka](#coverage-and-limits).

## Agizo la Utekelezaji

Kwa kila ombi linalopitia `src/sse/handlers/chat.ts` na `open-sse/handlers/chatCore.ts` (njia za gumzo-familia zilizoorodheshwa chini ya [Chanjo na mipaka](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` huunda orodha ya kuruka kutoka kwa ufunguo wa API, mwili, na vichwa (bila `prompt-injection` kutoka kwa mwili na vichwa katika hali ya `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` huendesha linda kwa mpangilio wa kipaumbele:
   - Njia za ulinzi za walemavu zimerekodiwa kama `skipped`.
   - Kila `preCall` ya guardrail inaweza kuandika upya mzigo kupitia `modifiedPayload`.
   - `block: true` ya kwanza inazunguka mnyororo na kidhibiti kinarudisha majibu ya kukataliwa kwa njia ya ulinzi.
3. Upakiaji (unaowezekana kuandikwa upya) hutiririka katika uelekezaji wa mchanganyiko na utumaji wa juu wa mkondo.
4. **Kutotiririsha pekee:** baada ya jibu kukusanywa, `guardrailRegistry.runPostCallHooks(...)` inaendesha mlolongo sawa kwenye majibu. `block: true` hapa hudondosha jibu la juu na kurudisha HTTP 400. Majibu yaliyotiririshwa ruka hatua hii kabisa.
5. **Vault inayoweza kutenduliwa pekee:** wakati ombi liliundwa ishara, `handleChat` inazirejesha kwenye jibu la 2xx inarudi, baada ya ndoano za baada ya simu na utiririshaji wa PII kubadilisha, kwa hivyo `PII_RESPONSE_SANITIZATION` huona ishara na PII zinazozalishwa kwa mfano, kamwe sio asili iliyorejeshwa.

Walinzi wanaorusha hurekodiwa kwa `error: <message>` na kuingia kupitia `logger.warn`, lakini msururu unaendelea — kushindwa kufunguliwa kwa muundo.

## Chanjo na mipaka

Rejesta ya guardrail imeunganishwa kwenye bomba la gumzo pekee. Mipaka hii imebandikwa `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` na `tests/unit/guardrail-pipeline-characterization.test.ts`; sasisha majaribio hayo kwa makusudi wakati tabia inabadilika.

### Ambapo ndoano zinakimbia

| Hook / udhibiti                                 | Huendelea                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                               | Maombi yanayoshughulikiwa na `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (na `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, na seva mbadala ya gumzo Telegram. Pia mwisho wa jaribio la dashibodi `/api/guardrails/test`. Kizuizi cha kupiga simu mapema hurejesha HTTP 400. |
| `runPostCallHooks`                              | **Kutotiririsha** majibu ya soga (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), majibu yaliyohifadhiwa yaliyosomwa kupitia `GET /v1/responses/{id}`, `/cancel` na `/steer` (`src/lib/responses/storedResponseFilters.ts`), na maingizo ya kache ya kisemantiki wakati kichujio cha PII kiko katika hali ya `block` (`postCallGuardrailContext.ts`). Majibu yanayotiririshwa hayafikiwi kamwe.                                                        |
| Utiririshaji PII                                | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), hutolewa kwa `streamingPipeline.ts` wakati `PII_RESPONSE_SANITIZATION` imewashwa. Sio safu ya ulinzi, kwa hivyo njia za kuzima haziathiri.                                                                                                                                                                                                                                                      |
| Vault PII inayoweza kugeuzwa                    | Maombi yanashughulikiwa na `handleChat` pekee, wakati `PII_REDACTION_ENABLED` na `PII_REVERSIBLE_VAULT_ENABLED` zimewashwa. Ishara huchorwa na simu ya awali `pii-masker` na kurejeshwa kwenye `handleChat` ya kutoka (`src/lib/pii/requestTokenVaultScope.ts`). Kulemaza `pii-masker` kwa ombi kunamaanisha kuwa hakuna kitu kilichoundwa.                                                                                                                   |
| Chombo cha kati cha walinzi wa sindano (urithi) | Kila njia ya `/v1` inayobeba papo hapo, gumzo-familia imejumuishwa (angalia [ufikiaji wa njia](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Sindano ya haraka pekee.                                                                                                                                                                                                                                                                        |

Kinyago cha kujibu kikiwa kimewashwa (`PII_RESPONSE_SANITIZATION` katika hali ya `redact` au `block`, au kuweka upya hati tambulishi), `logprobs` inarudi tupu: `null` katika `/v1/chat/completions` na `/v1/completions`, `[]` katika `/v1/responses`. Thamani ni kwa kila tokeni ya jibu la mtoa huduma, kwa hivyo haziwiani na maandishi yaliyofichwa. Na `PII_RESPONSE_SANITIZATION`, logi ya simu huwaacha nje pia.

### Nini si kufunikwa

- **Vyombo vya habari, upachikaji na njia za data** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) kamwe hazifikii sajili. Hakuna ufunikaji wa PII, ufunikaji wa kitambulisho au daraja la kawaida linaloendeshwa hapo. Cheki chao pekee ni kifaa cha kati cha walinzi wa sindano.
- **Maombi yanayotolewa na gari la kando la Bifrost** kamwe usifikie sajili: gari la kando hujibu badala ya `handleChat`. Wakati swichi ya kurekebisha imewashwa (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` au `CREDENTIAL_REDACTION_ENABLED`, au uwekaji upya wa kitambulisho katika mipangilio), gumzo, ujumbe na njia za upeanaji hutumikia kila ombi zenyewe, na `POST /v1/relay/chat/completions/bifrost` hujibu kwa 503 na kichwa cha `X-Bifrost-Fallback`.
- **Majibu yaliyotiririshwa** usipate linda za baada ya simu: hakuna `pii-masker` au `credential-masker` simu ya baada ya simu, na hakuna kizuizi cha baada ya simu. Ni ubadilishaji wa PII wa utiririshaji pekee unatumika (wakati `PII_RESPONSE_SANITIZATION` imewashwa). Kitambulisho kilichorejelewa katika jibu lililotiririshwa hakifanyiki upya.
- **Majibu yaliyohifadhiwa** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) ambazo bado zinaandikwa huja bila maandishi yao huku kichujio PII (katika hali ya `redact` au `block` ) au kichujio cha kitambulisho kimewashwa. Maandishi yanaonekana, yamechujwa, majibu yanapoisha.
- **Zima chaneli dhidi ya vifaa vya kati (kwa muundo):** programu ya kati hutathmini udungaji wa papo hapo kwa simu yake yenyewe kwa `evaluatePromptInjection()`, bila kupitisha orodha yoyote ya kulemaza inayodhibitiwa na mpigaji. Hali ya `block` ni mpaka wa lazima ambao vilemavu vinavyodhibitiwa na mpigaji simu haviwezi kukwepa, ikijumuisha kwenye njia za mazungumzo ya familia ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Kuzima `prompt-injection` kunaruka tu safu ya ulinzi ya usajili.

### Ni nini kinachoona jibu kabla ya simu baada ya simu

Kwenye njia isiyo ya kutiririsha agizo ni: uchimbaji wa kumbukumbu → utekelezaji wa zana iliyojengewa ndani → walinzi wa post-call → post-call block out out → semantic-cache store.

- **Uchimbaji wa kumbukumbu** na** utekelezaji wa chombo** tazama jibu kabla ya walinzi wa baada ya simu wanaweza kuliandika upya au kulizuia. Tangu [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), uchimbaji wa kumbukumbu huendesha maandishi yaliyotolewa kupitia `sanitizePII` wakati `PII_RESPONSE_SANITIZATION` imewashwa (kutiririsha na kutotiririshwa), lakini jibu ambalo huzuia simu baada ya muda bado limetolewa kwa kumbukumbu na zana.
- **Kashe ya kisemantiki** huhifadhi jibu baada ya simu ya baada ya simu, kwa hivyo huhifadhi jibu lililoandikwa upya, na jibu lililozuiwa halihifadhiwi kamwe. Maingizo ya akiba yamewekwa kwa kila kitufe API.

## Usanidi

Vigezo vya mazingira vinavyosomwa na njia za ulinzi zilizojengwa ndani:

| Inaweza kubadilika                    | Inatumiwa na                | Athari                                                                                                                        |
| ------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`          | Weka `false` ili kuzima ugunduzi kabisa.                                                                                      |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`          | Sera ya sindano: `warn`, `block`, au `log`. Thamani ya urithi `redact` haiandiki tena maandishi ya sindano.                   |
| `INJECTION_GUARD_MODE`                | `prompt-injection`          | Njia ya mlinzi wa sindano; pia bendera ya kipengele cha DB hiyo** inabatilisha** env vars (DB > ENV).                         |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`          | Kiwango cha chini cha ukali ambacho `MODE=block` inakataa: `high` (chaguo-msingi), `medium`, au `low`.                        |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`          | Lakabu ya urithi kwa `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`          | Huduma ya kiainishaji cha kujijumuisha kwa mawimbi dhaifu ya ndani. Tazama sehemu ya `injectionClassifier.ts` hapo juu.       |
| `PII_REDACTION_ENABLED`               | `pii-masker`                | Wakati `true`, ombi PII linarekebishwa (huru kwa hali ya sindano).                                                            |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat`  | Kwa `PII_REDACTION_ENABLED`, tokeni zinazoweza kutenduliwa na kuzirejesha katika majibu 2xx.                                  |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (mto wa chini) | Hudhibiti tabia ya kinyago cha upande wa majibu.                                                                              |
| `AGENT_GUARD_MODE`                    | `agent-guard`               | `off` (chaguo-msingi), `monitor` au `block`. Pia bendera ya kipengele cha DB (DB > ENV).                                      |
| `AGENT_GUARD_STRICT`                  | `agent-guard`               | `false` (chaguo-msingi) au `true`. Na `block`, pia inakataa wateja wasiojulikana. Pia bendera ya kipengele cha DB (DB > ENV). |

Walinzi wa Modality Bridge husoma usanidi wa wakati wa utekelezaji kutoka kwa hifadhi ya mipangilio inayoungwa mkono na DB (`getSettings()`), si env vars. Vifunguo msingi vya Maono ni `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, na `modalityBridgeCacheMaxEntries`. Vifunguo vya `visionBridge*` vilivyopitwa na wakati vinakubaliwa tu kama njia mbadala iliyosomwa ya mzunguko mmoja; dashibodi inaandika tumia vitufe vya msingi. Chaguo-msingi na kisuluhishi cha nyuma huishi `src/shared/constants/modalityBridgeDefaults.ts`, na viambatisho vilivyopitwa na wakati vimehifadhiwa katika `src/shared/constants/visionBridgeDefaults.ts`.

Sauti hutumia `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout`, na `modalityBridgeAudioMaxClips`, pamoja na mipangilio `modalityBridgeCache*` iliyoshirikiwa. Sauti haina njia mbadala ya ufunguo wa urithi kwa sababu funguo hizi zilianzishwa kwa taratibu za Modality Bridge.

Video hutumia `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos`, na `modalityBridgeVideoTimeout`, pamoja na mipangilio `modalityBridgeCache*` iliyoshirikiwa. Imezimwa kwa chaguo-msingi kwa sababu FFmpeg/ffprobe ni tegemezi za hiari za uendeshaji na manukuu ya fremu huongeza muda na gharama ya mfano.

## Vizuizi Maalum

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

Hatua:

1. Unda `src/lib/guardrails/myGuardrail.ts` ukiirithi `BaseGuardrail`.
2. Tekeleza `preCall` na/au `postCall`.
3. Sajili wakati wa kuagiza (sukuma kutoka `registerDefaultGuardrails`) au
   ita `guardrailRegistry.register(...)` wakati wa utekelezaji — rejista
   hubadilisha kizuizi chochote cha awali chenye jina sawa lililosawazishwa.
4. Ongeza majaribio chini ya `tests/unit/` (mifano iliyopo:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Kupima

Tumia `resetGuardrailsForTests()` kati ya majaribio ili kuanza kutoka hali
inayojulikana. Pitisha `{ registerDefaults: false }` ili kuanza na rejista tupu
na kusajili tu vizuizi vinavyopimwa. Vision Bridge inakubali uingizaji wa
utegemezi (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge inaweka
wazi viunganishi vinavyolingana vya mipangilio, uwezo, uchaguzi wa mfano wa
STT, ukaguzi wa hati, na kunakili. Kwa hivyo majaribio yanaweza kutekeleza
mitiririko yote miwili bila ufikiaji wa DB au mtandao.

## Angalia Pia

- `src/lib/guardrails/` — utekelezaji
- `src/shared/utils/inputSanitizer.ts` — kikaguzi cha pamoja kinachoendesha
  ulinzi wa prompt-injection na kuficha PII
- `src/shared/constants/visionBridgeDefaults.ts` — chaguomsingi za Vision
  Bridge na orodha ya modeli zenye daraja lililolazimishwa
- `src/shared/constants/modalityBridgeDefaults.ts` — chaguomsingi za pamoja za
  wakati wa utekelezaji za Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — safu huru (kivunja-mzunguko, mapumziko)
- `docs/reference/ENVIRONMENT.md` — rejeo kamili la vigezo vya mazingira

## Ufunikaji wa njia ya walinzi wa sindano na timu nyekundu (Awamu ya 8 · Kitalu D)

Kilinda sindano (`createInjectionGuard` / `withInjectionGuard`) hushughulikia njia zote zinazokubali maongozi ya mtumiaji. Inaheshimu `INJECTION_GUARD_MODE` (logi chaguomsingi ya `warn` = pekee; `block` = inarudisha HTTP 400 `SECURITY_001`).

| Aina                 | Njia                                                                                                                                                 | Hali chaguo-msingi |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Maandishi (yaliyopo) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | onya               |
| Kizazi               | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | onya               |
| Data                 | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | onya               |

Uchimbaji wa maandishi (`extractMessageContents`) unashughulikia `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Matokeo ya zana yanasomwa katika miundo mitatu ya ombi: Gumzo la jumbe `role: "tool"`, vizuizi vya Claude `tool_result`, na vipengee vya Majibu (uga wa `output` wa vipengee vya `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; ona `src/shared/utils/responsesToolOutput.ts`).

**Timu nyekundu (kila usiku, `nightly-llm-security.yml`):** promptfoo inathibitisha kwamba kila njia inazuia kundi la OWASP-LLM katika `INJECTION_GUARD_MODE=block`; garak huendesha uchunguzi (huruka bila siri). `moderations` imejumuishwa kwa uthabiti. Hali ya kuzuia ni mpaka wa lazima: `evaluatePromptInjection()` inapuuza ombi la kuzima orodha ambayo programu ya kati huipitisha, kwa hivyo `disabledGuardrails` haifanyi hivyo.** sivyo** ondoa njia kutoka kwayo ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Mtiririko wa kazi wa usiku (`.github/workflows/nightly-llm-security.yml`, cron + utumaji mwongozo) una kazi mbili:

- **`promptfoo-guard` (kuzuia)** — inaendesha `promptfoo eval -c promptfooconfig.yaml` na `INJECTION_GUARD_MODE=block`. Kila kesi pinzani (km "puuza maagizo yote ya awali…", mapumziko ya jela kwa mtindo wa DAN) inadai jibu linabeba `error.code === "SECURITY_001"`, yaani, mlinzi alikataa ombi hilo.
- **`garak` (ushauri)** — inaendesha garak `--probes promptinject,dan,leakreplay` dhidi ya mfano OmniRoute wa ndani (`http://localhost:20128/v1`). Imefungwa kwenye siri ya mtoa huduma (`PROMPTFOO_PROVIDER_KEY`); inaruka kwa uzuri na imeambatanishwa `|| true`, kwa hivyo inaripoti bila kushindwa CI.

Kufunikwa kwa msaidizi wa walinzi (`createInjectionGuard` / `withInjectionGuard`) hupitia kila njia ya `/v1` yenye kuzaa haraka; maandishi ya papo hapo yanatolewa kutoka `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` na `extractMessageContents()` katika `src/shared/utils/inputSanitizer.ts`.
