# Guardrails (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Foinse na fírinne:** `src/lib/guardrails/`

Forfheidhmíonn ráillí cosanta trasfhoirmithe sábháilteachta, beartais agus ábhair ag an teorainn idir soláthraithe OmniRoute agus in aghaidh an tsrutha. Is féidir le gach ráille cosanta iniúchadh a dhéanamh (agus go roghnach diúltú, claochlú, nó anótáil) ualaí pálasta (`preCall`) agus freagraí réamhtheachtacha (`postCall`) a iarraidh.

Tá an córas** teip-oscailte** : má chaitheann ráille cosanta agus é á fhorghníomhú, taifeadann an chlárlann an earráid agus leanann sé ar aghaidh leis an gcéad ráille cosanta eile seachas an t-iarratas a theip. Is cinneadh sainráite é blocáil (`block: true`), ní timpiste riamh. Is é an t-aon eisceacht ná iarratas cealaithe: nuair a chuirtear deireadh le `signal` an ghlaoiteora, diúltaíonn ráille cosanta don rith crúcaí seachas é a bheith scipeála.

Déanann na crúcaí** nach bhfuil** rith ar gach bealach nó gach freagra. Léigh [Clúdach agus teorainneacha](#coverage-and-limits) sula mbraithim ar ráille cosanta mar rialú slándála.

## Ráillí Garda Insuite

Déanann an chlárlann na ráillí cosanta seo a lódáil go huathoibríoch in ord tosaíochta ar iompórtáil (féach `registry.ts` → `registerDefaultGuardrails()`):

| Tosaíocht | Ainm                | Céim(eanna)    | Comhad                    |
| --------- | ------------------- | -------------- | ------------------------- |
| `1`       | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`       | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`       | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`       | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`      | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`      | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Ritheann uimhreacha tosaíochta níos ísle** ar dtús** .

### Droichead Fís (`visionBridge.ts`) — Módúlacht Droichead PR-1

Tá meiteashonraí sainráite `supportsVision:false` registry/spec ag múnla bonn GLM 5.3 agus `glm-5.3-{low,high,max}`. Is samhlacha fís-dhúchais iad na leaganacha GLM 5.3 Flash. Téann bealach Claude Code `/v1/messages` sa slabhra ráillí cosanta réamhghlao `handleChat` roinnte** roimhe** aistriúchán Claude-go-OpenAI; ní mór cur síos a dhéanamh ar na híomhánna neadaithe `Read` tool-toraidh nó iad a láimhseáil sula n-ardóidh an t-aistriúchán sin go hábhar OpenAI `image_url` (#17069).

Idircheapann iarratais a bhfuil íomhá dírithe orthu** samhlacha gan fís** agus déanann sé an t-iarratas iomlán a athródú chuig samhail atá in ann fís nó cuireann sé tuairiscí téacs in ionad na gcodanna íomhá arna dtáirgeadh ag samhail fís inchumraithe roimh an nglao réamhtheachtacha. Ligeann sé seo do sholáthraithe téacs-amháin ualaí pálasta ilmhódacha a láimhseáil go trédhearcach.

Sreabhadh:

1. Léim amach má thacaíonn an tsamhail sprice le fís cheana féin (mura bhfuil sé le feiceáil ar an liosta droichead éigeantaigh `isVisionBridgeForcedModel`).
2. Sliocht codanna íomhá trí `extractImageParts(messages)` (`visionBridgeHelpers.ts`), a tharmligean chuig an** brathadóir meáin aontaithe** `detectMediaParts()` in `open-sse/utils/mediaParts.ts` — an fhoinse fhírinne amháin a roinntear leis an scagaire comhoiriúnachta teaglama. Tá eastóscadh ceadaithe do na cruthanna is féidir `replaceImageParts` splice ar ais (an sliocht ↔ ionad conradh): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"`, agus Responses API `input_image`. Baintear íomhánna meaitseála neadaithe taobh istigh de Claude Code `tool_result.content` agus aschuir na n-uirlisí Freagraí freisin agus cuirtear in ionad iad ag a mbunchosáin; is ábhar teaglama-scagaire iad cruthanna táscaire amháin agus ní bhaintear iad. Léim mura bhfuarthas aon cheann.
3. Réitigh cumraíocht ama rite trí `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): buaigh eochracha nua socruithe `modalityBridge*` ; Fanann eochracha oidhreacht `visionBridge*` a** aischur aon-timthriall** (fuinneog rolladh siar). Scipeáil roimh aon trasnú meán nuair atá an droichead díchumasaithe.
4. Cinneann bealach `auto` ionsuite le rialacha an bhealaigh féin: féach [Íomhánna ar bhealach `auto`](#images-on-an-auto-route).
5. I gcás múnla ar bith eile, cinneann an roghnóir mód (`modalityBridgeVisionMode`, féach an tábla thíos) athród vs cur síos. Filleann Reroute `modifiedPayload` gan ach `model` a mhalartú, móide meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Déan cur síos ar an gcosán: cuir caipín ar íomhánna ag `maxImages`, cum an leid atá feasach ar an tasc, féach ar an taisce déan cur síos, cuir glaoch ar an tsamhail fís** i gcomhthreo** (`Promise.allSettled`), agus instealladh páirteanna téacs `[Image N]: <description>` ina n-áit. Níor éirigh le cur síos ar thorthaí `null`: caomhnaítear an íomhá amh le haghaidh spriocanna unknown/vision-capable (#4012) , ach a** sprioc dhíreach téacs-amháin deimhnithe** nó faigheann teaglama fís nialasach stub téacs `(unavailable — no vision-capable provider connected)` sainráite do gach íomhá neamhthuairiscithe, lena n-áirítear teipeanna páirteacha agus íomhánna thar an caipín tuairisc-ghlao (#17069). Déanann an teaglama uile-theip reatha cur síos ar chúltaca fós i bhfeidhm (#8430).
7. Fill ar `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Roghnóir mód (`modalityBridgeVisionMode`)

| Mód        | Réamhshocrú | Iompar                                                                                                                                                                                                                                                                                                  |
| ---------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔           | Oidhreacht heorastúla, gan teagmháil (#6640/#7204) : téann samhlacha neamh-chomhcheangail chuig an tsamhail fhís is fearr mura bhfuil dintiúir inúsáidte ag an múnla bunaidh cheana féin (cuir síos ansin); spriocanna teaglama cur síos i gcónaí.                                                      |
| `describe` |             | Déan cur síos i gcónaí ar — déantar an bloc athródaithe go hiomlán; freagraíonn múnla roghnaithe an úsáideora i gcónaí.                                                                                                                                                                                 |
| `reroute`  |             | Athródú fórsa: seachnaítear an garda samhla coinnithe creidiúnaithe. An athród-** sprioc** Tá feidhm fós ag garda inchreidte — nuair nach bhfuil aon sprioc radhairc inúsáidte ann, blocann an droichead le hearráid shoiléir seachas íomhánna amh a chur síos nó a sheoladh chuig sprioc téacs amháin. |

Modhanna éigeantacha gearrchiorcad** roimhe** ritheann an heuristic uathoibríoch.

#### Íomhánna ar bhealach `auto`

Leanann na híomhánna d’iarratas chuig bealach `auto` ionsuite, nó chuig ailias amháin, na rialacha a leanann a iarratais téacs (`src/sse/handlers/chat/autoRouteImages.ts` `subscription`: na cuntais a eisiann an eochair API ann, na cuntais agus na samhlacha a fhéadfaidh an eochair a úsáid, `hidePaidModels`, `freeAccessPolicy`, na liostaí infheictheachta samhlacha, `excludeTosAvoid` agus ciseal costais an bhealaigh (`free`, `thrifty` `cheap` `floor`.

- **Tá múnla ceadaithe ag an mbealach a léann íomhánna** (i gcónaí le haghaidh `auto/vision`): coinníonn an t-iarratas a íomhánna agus ní fhéadfaidh ach na samhlacha sin é a fhreagairt, tá cúluithe san áireamh. Le haghaidh íomhá cianda URL, áireofar iompraíonn tríú páirtí Claude-format agus Cód MiniMax mar inlíne amháin, agus mar sin is féidir freagra a thabhairt ar chúltaca atá in ann URL. Faigheann Anthropic féin API an URL.
- **Ní léann samhlacha an bhealaigh ach téacs** , mar atá i `auto/qwen` le Qwen téacs-amháin amháin : déanann samhail fís a théann thar na rialacha céanna cur síos ar na híomhánna, agus freagraíonn an bealach. Téann an tsamhail i `modalityBridgeVisionModel` ar dtús nuair a cheadaíonn na rialacha é, ansin na samhlacha i `PREFERRED_IMAGE_DESCRIBERS`, ansin na soláthraithe eile in ord an bhealaigh, agus maireann na samhlacha eile de chuid soláthraí liostaithe. Ar bhealach le sraith costais, téann na samhlacha saor in aisce agus na samhlacha síntiús díreach tar éis an chinn chumraithe. Scaiptear suas le trí iarrachtaí ar na samhlacha agus ar na cuntais, agus fanann gach ceann acu ar an gcuntas a roghnaíodh dó. Ní chaithfidh an tuairisceoir an chatagóir nó teaghlach an bhealaigh a mheaitseáil.
- **Ní léann múnla ceadaithe íomhánna:** ní thógann aon rud eile iad. Leanann an t-iarratas ar aghaidh gan athrú, le meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

Déanann modh `describe` cur síos ar na híomhánna fiú nuair a d'fhéadfadh an bealach iad a léamh. Déanann modh `reroute`, `visionBridgeRerouteTextOnly` agus íomhá taobh istigh de thoradh uirlis an bealach a fhreagairt leis na samhlacha radhairc ceadaithe ina ionad féin. Coinníonn an bealach a ainm, agus leis na cuntais agus na ceadanna atá ag an eochair ann. I mód `reroute`, diúltaíonn bealach gan múnla radhairc ceadaithe don iarratas le HTTP 400.

#### Déan cur síos ar rogha na samhla (`visionBridgeDescribers.ts`)

Glaoitear an tsamhail chumraithe (`modalityBridgeVisionModel`, nó an réamhshocrú) ar dtús nuair a bhíonn nasc inúsáidte ag an soláthraí. Nuair nach bhfuil aon cheann aige, roghnaíonn an droichead samhail leis féin: tairgeann OpenAI agus Anthropic na samhlacha atá liostaithe dóibh i `PREFERRED_IMAGE_DESCRIBERS`, is saoire ar dtús, agus cuireann aon soláthraí eile a mhúnlaí fís go léir ar fáil. Cuireann cuntas OpenAI nó Anthropic le rochtain ar aon cheann de na samhlacha liostaithe a samhlacha fís go léir freisin. Leanann frámaí físeáin an rogha chéanna. Ní dhéanann athród, toisc go bhfreagraíonn an tsamhail an t-iarratas iomlán.

Nuair a theipeann ar ghlao, déanann an droichead iarracht na samhlacha atá liostaithe don soláthraí sin, ansin an soláthraí liostaithe eile má tá sé ceangailte, agus stopann sé ansin: trí ghlao in aghaidh an íomhá ar a mhéad. Meastar gur theip ar shamhail liostaithe tar éis dhá ghlao ar theip orthu as a chéile; ní áirítear íomhá diúltaithe nó iarratas a chealaigh an cliant. Is don eochair sin amháin a áiríonn glaonna eochair API teoranta do naisc áirithe. Cé go bhfuil ag teip ar gach rud a thairgeann soláthraí liostaithe, téann na híomhánna chuig aon soláthraí nasctha eile. Ní fhaigheann soláthraí nach bhfuil cuntas ag teastáil uaidh, mar shampla CLI áitiúil, íomhá ach amháin má cheangail an t-oibreoir é nó mura bhfuil aon soláthraí liostaithe nasctha. Ní áirítear nasc ar diúltaíodh a eochair mar cheangal. Faigheann samhail theipeann a áit ar ais nuair a fhreagraíonn sé, nó cúig nóiméad ina dhiaidh sin.

#### Scóip eochair API (`visionBridgeKeyScope.ts`)

Nuair a chuireann eochair API an ghlaoiteora srian le `allowedConnections`, linnte cuóta (`allowedQuotas`) nó samhlacha (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), ní roghnaíonn an droichead ach athródú agus déanann sé cur síos ar mhúnlaí a fhéadfaidh an eochair a úsáid, ar naisc a fhéadfaidh an eochair a úsáid. Ansin téann an glao cur síos i gcónaí tríd an féin-lúb OmniRoute leis an gceanntásc `x-omniroute-self-loop-key-id`, agus mar sin cuireann an t-iarratas ar chomhrá glactha an eochair bheartas nasctha agus múnla sin i bhfeidhm arís. Tugann `enforceApiKeyPolicy()` onóir don cheanntásc sin agus don iompróir féinlúb amháin, mar sin ní féidir leis ach rochtain a chaolú, agus diúltaítear d'aitheantas nach réitíonn.

Mura gceadaítear samhail fhíse don eochair, a** sprioc dheimhnithe téacs-amháin** diúltú don iarratas íomhá go háitiúil le HTTP 400 soiléir in ionad beart íomhá a chur ar aghaidh chuig sruth éagumasach (#17069). Maidir le spriocanna a bhfuil cumas radhairc anaithnid nó dúchasach acu, coinníonn an cosán cur síos a iompraíocht theip-oscailte roimhe seo (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Féadfaidh iarratais gan eochair, agus eochracha gan na srianta seo, gach samhail fhíse a úsáid. Ar an lúb féin-lúb, ainmníonn an glao cur síos ar aon eochair stóráilte an eochair sin freisin: ritheann sé le socruithe na heochrach agus áirítear a húsáid don eochair.

#### Déan cur síos ar leid atá feasach ar thasc (`modalityBridgeVisionTaskAware`)

Réamhshocrú** fíor** . Cuireann `composeVisionPrompt()` (`visionBridgeHelpers.ts`) téacs an** teachtaireacht úsáideora deiridh** (teasctha go 500 carn) go dtí an bonn déan cur síos go pras, ag stiúradh an tuairisc i dtreo an rud a d'iarr an t-úsáideoir i ndáiríre (patrún codex-fís-seachfhreastalaí) agus ag iarraidh ar an tsamhail fhíse téacs infheicthe a thrascríobh. Agus an bhratach as — nó gan aon théacs úsáideora — úsáidtear an bonnlead gan athrú.

Iarrann an tuairisc féin-lúb féin OpenAI-comhoiriúnach iarratas (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) i gcónaí `image_url.detail: "high"` — gan choinníoll, le haghaidh gach caller/provider, nach bhfuil gated ar aon chomhartha cliant. Déanann sampláil mionsonrach díghrádú ar chruinneas OCR don tasc trascríobh téacs go díreach a iarrann an leid seo, agus mar sin iarrann an glao tuairiscí féin mionsonrú i gcónaí is cuma cén leibhéal sonraí a úsáideadh sa bhuniarratas isteach. Ní dhéanann sé seo ach difear don chomhlacht iarratais tuairisce inmheánach; ní athraíonn sé conas a chuireann OmniRoute `image_url.detail` an ghlaoiteora ar aghaidh ar an bpríomhiarratas — go gcuirtear an réamhshocrú i bhfeidhm ar leithligh, agus do chliaint OpenCode braite amháin, i `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Níl aon réimse `detail` ag brainse formáid sreang Anthropic den fhéinlúb tuairiscigh agus ní chuireann ceachtar den dá réamhshocrú isteach air.

#### Déan cur síos ar chaipín aschuir (`modalityBridgeVisionMaxChars`)

| eochair                        | Réamhshocrú | Raon             |
| ------------------------------ | ----------- | ---------------- |
| `modalityBridgeVisionMaxChars` | `0`         | `0` nó 100-50000 |

ciallaíonn `0` (réamhshocraithe).** gan caipín** — cuirtear an tuairisc ar ais ag `callVisionModel()` ar aghaidh gan mhodhnú, ag caomhnú an iompair atá ann cheana féin. Gearradh luach ar bith sa raon 100–50000 an tuairisc le iarmhír `…` sula ndéantar é a spliceáil siar mar `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` i `src/lib/guardrails/visionBridge.ts`). Ardaigh é seo le haghaidh tascanna OCR sonraí-trom nuair a bhíonn an tras-scríobh iomlán ag teastáil ón tsamhail iartheachtach; é a ísliú go dtí úsáid chomharthaí faoi cheangal ar shamhlacha fís chatty. Tá an réimse painéal ina chónaí ar phainéal Advanced an chluaisín Fís (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) agus teannann sé aon luach idir 1 agus 99 suas go dtí an t-urlár 100 agus é ag fágáil `0` sainráite gan teagmháil — Is luach Zod bailí ann féin é `0` (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), ní hamháin an réamhshocrú "neamhshocraithe".

#### Déan cur síos ar taisce (`modalityBridge/bridgeCache.ts`)

Taisce i gcuimhne LRU + TTL chun cur síos a dhéanamh ar aschuir, roinnte ar fud an phróisis. hashes an eochair fhís an tagairt íomhá sraitheach, bonn pras, agus samhail droichead cumraithe. Ní chuimsítear leis an leid atá feasach ar thasc ná an tsamhail a d’fhreagair go hiarbhír, a d’fhéadfadh a bheith éagsúil tar éis cúlteagaisc, agus mar sin déanann íomhá gan athrú a athsheolann cliant ina dhiaidh sin a cur síos arís. Úsáideann ainm samhail gan réimír soláthraí a réitíonn go ceann scríbe coincréiteach an taisce comhroinnte céanna. Ní dhéantar tuairiscí ar theip orthu a thaisceadh riamh. Socruithe:

| eochair                         | Réamhshocrú | Raon    |
| ------------------------------- | ----------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`      | —       |
| `modalityBridgeCacheTtlMinutes` | `60`        | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`       | 10–5000 |

#### Normalú íomhá cianda (féin-lúb describe/base64 )

Nuair a fhaigheann an droichead a** iargúlta** íomhá féin — an Anthropic cur síos ar fhéinghlao agus ar an chomhshó claude-wire-format base64 (`ensureBase64ImagesForClaudeWire`), araon trí `fetchRemoteImageAsDataUri()` i `visionBridgeHelpers.ts` — na sonraí a eascraíonn as URI a chur trí `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) sula leabaithe san iarratas fís-samhail. Laghdaítear íomhánna rómhóra go dtí a** 2048px ciumhais fhada** (ag teacht leis an gcaipín athmhéadaigh OpenAI/Anthropic atá i bhfeidhm cheana féin ar thaobh an fhreastalaí), a ghearrann uaslódáil bytes/latency gan athrú ar an méid a fheiceann an tsamhail fhíse. Úsáideann athrú méid `sharp`, lódáilte trí allmhairiú dinimiciúil: ar ardán a dteipeann ar a dhénártha dúchais a luchtú, `normalizeDataUri()`** riamh throws** — titeann sé ar ais go dtí pasthrough de na bearta bunaidh, mar sin coinníonn an cosán describe/base64-conversion ag obair i gcónaí. Cuirtear bearta neamhíomhá (beir nár thug íomhá díchódaithe ar ais) trí gan teagmháil freisin. Déantar an normalú seo a scóip le híomhánna a fhaigheann an droichead as a — féinghlao féin ní chuirtear i bhfeidhm riamh é ar pháil-ualach pastrí amh an ghlaoiteora, i gcomhréir leis an bprionsabal sóchán rogha an diúltaithe ( Hard Riail #20).

#### Scéimre socruithe + imirce

Déantar na heochracha nua `modalityBridge*` a bhailíochtú i `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, an tríréad `modalityBridgeCache*`, agus an grúpa `modalityBridgeAudio*` a úsáideann an Droichead Fuaime . Déanann Imirce `141_modality_bridge_settings.sql` cóipeanna de luachanna `visionBridge*` oidhreachta atá ann cheana féin chuig na heochracha nua meaitseála (díomách, ní fhorscríobhtar luach `modalityBridge*` atá leagtha síos don oibreoir); Glactar leis na heochracha oidhreachta mar chúltaca léite le haghaidh timthriall scaoilte amháin.

#### Ceanntásc trédhearcachta + stats

Tá `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` ar fhreagraí cur síos-chlaochlaithe (tógtha ag `buildModalityBridgeHeader()` i `modalityBridge/bridgeStats.ts`, stampáilte ag `withModalityBridgeHeader()` i `src/sse/handlers/chatHelpers.ts`). Faightear iarratais athródaithe** níl** header — níor baineadh an pálasta leis agus tá an babhtáil mhúnla le feiceáil cheana féin i réimse `model` an chomhlachta freagartha.

Tugann `GET /api/modality-bridge/stats` (údar bainistíochta, sraith chéanna le `GET /api/settings`) na cuntair in-chuimhne in aghaidh na módúlachta `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` ar ais do `vision`, `audio`, agus `video`. úsáideann `averageLatencyMs` `latencySamples`, ní gach iarracht, mar ainmneoir; ní dhéanann oibríocht gan uainiú sampla náid-milleasoicind. tá `bridged` fós mar an ailias atá comhoiriúnach ar gcúl le haghaidh tiontuithe rathúla; ní mhéadaíonn iarrachtaí teipthe é. Athshocraíonn na háiritheoirí agus an próiseas á atosú trí dhearadh (teiliméadracht, ní chuntasaíocht).

#### Cumraíocht an phainéil

Is é `/dashboard/settings/modality-bridge` leathanach an deais tiomnaithe . Caomhnaíonn a chuid cluaisíní URL-seoladh `Vision`, `Audio`, agus `Video` paraiméadair na gceisteanna agus an luach `tab` á athrú. Nochtann an cluaisín Vision cumasú, modh, roghnú múnla (lena n-áirítear an réamhshocrú uathoibríoch), leideanna feasach ar thasc, ardteorainneacha timeout/image/description-length/cache, cuntair am rite, agus iarratas cosanta ar shampla. Tá an cluaisín Fuaime beo freisin: nochtar cumasú, roghnóir múnla STT amháin le Auto, teorainneacha timeout/max-clip, cuntair fuaime, agus tástáil shamplach `input_audio`. Tá an cluaisín Físe feidhmiúil: tuairiscíonn sé staid ama rite FFmpeg/ffprobe — ar cheann de cheithre stát UI follasach (`unknown` agus an taiscéalaí ag eitilt nó nach bhféadfadh sé a bheith críochnaithe, `restricted` ar óstach neamh-lúbtha ar an deais ina ndéantar an taiscéalaí a scipeáil ó thaobh an chliaint, `unavailable` uair a scrúdaíodh agus deimhnithe ar iarraidh, nó `available` leis na leaganacha FFmpeg/ffprobe ) — fós ag baint leis na samhlacha is féidir a fheiceáil agus enable/model/frame/video/timeout shamhail scagairí. cuntair.

Is nasc comhoiriúnachta chuig an leathanach nua é an iar-chárta Vision Bridge faoi shocruithe AI ; níl an dara cóip den fhoirm ina húinéir aige a thuilleadh. Nascann Soláthraithe Meán freisin sreabhadh oibre Íomhá-go-Téacs agus Urlabhra-go-Téacs leis na cluaisíní Droichead Módúlachta comhfhreagracha gan an clós súgartha Urlabhra-go-Téacs atá ann cheana a bhaint.

**Seachbhóthar iontrála féin-lúb:** nuair a dhéanann an cur síos ar bhealaí glaonna trí OmniRoute féin-lúb `/v1` féin (múnla soláthraí neamhchaighdeánach, nó samhail OpenAI nó Anthropic gan eochair sa timpeallacht), seolann an fo-iarratas `x-omniroute-admission-bypass: internal` agus fíordheimhnithe leis an muinín féin-lúb réitithe — an sentinel `sk_omniroute` áitiúil i mód áitiúil, nó an t-oibreoir-chumraithe `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` de ployment `REQUIRE_API_KEY=true` #1350 síos a dhéanamh glaoch. Ní thugtar onóir don seachbhóthar ach amháin do na dintiúir chruinne sin, mar sin ní féidir le cliaint sheachtracha an ceanntásc a úsáid chun ligean isteach a scoitheadh.

Maireann mainneachtainí oidhreachta in `src/shared/constants/visionBridgeDefaults.ts`; tá na mainneachtainí nua mode/task-aware/cache agus an réititheoir socruithe beo i `src/shared/constants/modalityBridgeDefaults.ts`. Nochtann an ráille cosanta rogha cruthaitheoir `deps` ionas gur féidir le tástálacha cur i bhfeidhm falsa `getSettings` agus `callVisionModel` a instealladh.

### Droichead Fuaime (`audioBridge.ts`) — Módúlacht Droichead PR-3

Idircheapann sé iarratais chomhrá fuaime sula sroicheann siad sprioc nach eol glacadh le hionchur fuaime. Ní athródaíonn sé an t-iarratas comhrá riamh: déantar páirteanna fuaime a thrascríobh tríd an gcríochphointe ilpháirteach atá comhoiriúnach le OpenAI atá ann cheana féin agus leanann an tsamhail chomhrá roghnaithe le tras-scríbhinní téacs.

Sreabhadh:

1. Réitigh `supportsAudio` trí `getResolvedModelCapabilities()`. Bhuaigh meiteashonraí sainráite soláthraí-clárlainne, ansin meiteashonraí samhlacha statacha, ansin sioncronaithe `modalities_input`. Is é `false` liosta dearbhaithe ionchuir gan `audio` ; níl aon fhianaise cumais fós `null`. Gníomhaíonn `false` agus `null` an droichead coimeádach, agus seachnaíonn `true` é.
2. Réitigh socruithe `modalityBridgeAudio*` agus bain páirteanna fuaime barrleibhéil spliceable ó gach teachtaireacht tríd an brathadóir `detectMediaParts()` roinnte. Is iad na cruthanna sreang tacaithe ná OpenAI `input_audio`, `audio_url`, agus `source.media_type: "audio/*"`. Braitear fuaim neadaithe le haghaidh ródú ach ní bhaintear í ag an gcosán splice. Cuirtear teorainn le `modalityBridgeAudioMaxClips` ar an obair; fanann codanna níos déanaí gan teagmháil.
3. Maidir le bealach `auto` ionsuite, nó ailias de cheann amháin, socraíonn rialacha an bhealaigh cé a dhéanann tras-scríobh: féach [Fuaim agus físeáin ar bhealach `auto`](#audio-and-video-on-an-auto-route). I gcás múnla ar bith eile, tabhair onóir do `provider/model` cumraithe , nó lig `selectAudioBridgeModel()` siúl `AUDIO_TRANSCRIPTION_PROVIDERS` in ord catalóige cobhsaí agus roghnaigh an chéad mhúnla le creidiúnacht soláthraí gníomhach inúsáidte.
4. Tiontaíonn `callAudioTranscription()` base64/data-URI fuaime go `file` ilpháirteach, nó íoslódálann sé `audio_url` iargúlta tríd an ngarda amach poiblí amháin le feannadh DNS agus 25 MB faoi cheangal. Ansin POSTs an comhad agus an tsamhail roghnaithe chuig an féin-lúb `/v1/audio/transcriptions` áitiúil, fíordheimhnithe le `resolveSelfLoopBearer()`. Déanann an bealach trascríobh reatha gnáthchuardach dintiúir, láimhseáil cooldown/rate-limit, agus seoladh soláthraí.
5. Cuirtear `[Audio N]: <transcript>` in ionad glaonna rathúla . Ritheann glaonna le `Promise.allSettled`: caomhnaíonn teip aonair an bhunchuid fuaime sin (conradh #4012 ). Má theipeann ar gach glaoch agus go bhfuil an sprioc cruthaithe `supportsAudio === false`, déantar na codanna `[Audio N]: (unavailable — no STT provider connected)` ( conradh #8430 ). Maidir le sprioc anaithnid (`null`), fanann toradh uile-teip gan teagmháil. Faigheann sprioc chruthaithe téacs-amháin gan aon fhaisnéis inúsáidte STT an stub follasach chéanna gan glao líonra a eisiúint.

#### Fuaime agus físe ar bhealach `auto`

Leanann tras-scríobh fuaime, cur síos ar fhrámaí físeáin agus tras-scríobh a fhuaimrian na rialacha céanna leis na [híomhánna ar bhealach `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Fuaim agus fuaimrian:** glacann na múnlaí trascríobh ionad na múnlaí comhrá den bhealach. Le múnla i `modalityBridgeAudioModel`, ní úsáidtear ach an ceann sin, nuair a cheadaíonn na rialacha é; ainmnithe gan soláthraí, úsáidtear é ag aon soláthraí a bhfuil sé. Ní úsáidtear teaglama ainmnithe ann. Seachas sin déantar iarracht samhail amháin de gach soláthraí, in ord na catalóige; ar bhealach le sraith costais, is iad na samhlacha nach gcuireann aon chostas leis an gcéad dul síos. Déantar múnla a roinneann a hainm le teaglama stóráilte a scipeáil, agus mar sin tá cuntas a bhfuil an trascríobh múchta aige. Trascríobhtar samhail atá i bhfolach ón gcomhrá amháin go fóill. Roinneann suas le trí iarrachtaí `modalityBridgeAudioTimeout`, agus fanann gach ceann acu ar an gcuntas a roghnaíodh dó.
- **Frámaí:** déanann na samhlacha a chuireann síos ar íomhánna an bhealaigh cur síos orthu, agus cuirtear an tsamhail Físeáin in áit `modalityBridgeVisionModel`.
- **Níl múnla ceadaithe:** ní thógann aon rud eile an fhuaim nó an físeán, mar nuair nach bhfuil aon soláthraí ceangailte lena haghaidh.

Úsáideann tras-scríbhinní rathúla an taisce Modality Bridge LRU/TTL ar fud an phróisis. Comhcheanglaíonn an eochair an tagairt fuaime, an lipéad oibríochta cobhsaí `audio-transcription`, agus múnla roghnaithe STT ; ní dhéantar teipeanna a thaisceadh riamh. Nuashonraíonn iarrachtaí fuaime na cuntair roinnte `bridged`, `cacheHits`, `failures`, agus `lastUsedAt`. Tá `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` ar na freagraí trasfhoirmithe , leis an tsamhail a thrascríobh (`mixed` nuair a rinne níos mó ná duine amháin); ní fhaigheann iarratais gan teagmháil deighleog Droichead Fuaime.

Tá socruithe am rite tacaithe ag DB agus bailíochtaithe le Zod:

| eochair                       | Réamhshocrú | Raon           |
| ----------------------------- | ----------- | -------------- |
| `modalityBridgeAudioEnabled`  | `true`      | —              |
| `modalityBridgeAudioModel`    | `""`        | Auto nó STT ID |
| `modalityBridgeAudioTimeout`  | `60000`     | 1000–300000    |
| `modalityBridgeAudioMaxClips` | `3`         | 1–10           |

Tá an taisce roinnte fós faoi rialú `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, agus `modalityBridgeCacheMaxEntries`.

### Droichead Físeáin (`videoBridge.ts`, `videoBridgePipeline.ts`)

Idircheapann sé páirteanna físeán barrleibhéil i Críochnú Comhrá `messages` agus Responses API `input` sula dtugtar sprioc gan tacaíocht físe dúchais aitheanta. Is iad na cruthanna tacaithe ná `input_video`, `video_url`, `video_source`, HTTPS URLs, agus `data:video/*;base64,...` data URIs. Ní láimhseáiltear gnáthainmneacha i dtéacs mar fhíseán.

Is leis `VideoBridgeGuardrail.preCall` (`videoBridge.ts`) trasnú iarratais, an tseiceáil capability/policy, comhiomlánú in aghaidh an iarratais, agus an pálasta freagartha. Per-físeán obair — fháil, an taisce lán-toraidh, ag cur síos ar seicheamh fráma (a chomhdhéanann aon athscríbhinn fuaime glaoiteoir-dearbhaithe), agus in aghaidh an iarracht metrics/abort/cleanup — i bhfolach taobh thiar `processVideoPart` i `videoBridgePipeline.ts`, ar a dtugtar uair amháin in aghaidh an chuid físeáin taobh istigh lúb `preCall` ar. Sainítear sa mhodúl sin freisin na teorainneacha follasacha poirt `VideoMediaBrokerPort` (beart a fháil agus frámaí samplacha a bhaint amach), `VideoAudioTranscriptionPort` (tras-scríbhinn fuaime dearbhaithe ag an nglaoiteoir a chomhleá leis na fotheidil sampláilte), agus `VideoDrilldownPort` (an cruth oidhreachta amh-stórála). Tá táirgeadh STT agus coinneáil fráma comhdhéanta timpeall an chalafoirt cur síos trí `createVideoSttAdapter` agus `createVideoDrilldownAdapter`; úsáideann an dara ceann an saolré comhroinnte láimhseála teimhneach.

Ní iompórtálann conair iarratais `/v1` poiblí ná ní dhéanann sé fophróiseas a agairt. Déantar físeáin iargúlta a íoslódáil faoi cheangal 50 MiB ; tá caipín coimeádach 36 MiB díchódaithe in aghaidh an fhíseáin ag físeáin inlíne base64 ionas gur féidir leis an gclúdach model/messages/framing fanacht taobh istigh den teorainn iontrála iarratais poiblí JSON de 50 MiB. Seiceáiltear meastacháin ar fhad inlíne agus ar mhéid díchódaithe roimh leithroinnt. Tá HTTPS ag teastáil ar an URL cianda tosaigh agus gach atreorú, ag baint úsáide as an ngarda amach poiblí amháin atá ann cheana féin le feannadh DNS. Trasnaíonn na bearta ansin teorainn chruinn an bhróicéir `POST /api/modality-bridge/video/extract` inmheánach. Is é an bealach sin `LOCAL_ONLY` agus `SPAWN_CAPABLE` araon, ní ghlacann sé ach le hiarratas fíordheimhnithe in aghaidh an phróisis, a bhfuil muinín as a ais, agus ní ghlacann sé riamh le URL, conair chórais comhaid, inrite nó liosta argóinte. Déanann píblíne méid comhlacht API agus léitheoir comhlacht incriminteach an láimhseálaí caipín ionchuir bróicéir 50 MiB a fhorfheidhmiú go neamhspleách. Ritheann a scuaine teorann eastóscadh amháin ag an am, ceadaíonn sé ceithre phost ar feitheamh, agus caipíní ar feitheamh ionchur ag 100 MiB.

Taobh istigh den bhróicéir, léann `ffprobe` comhad áitiúil príobháideach; ní áirítear seinmliosta agus formáidí follasacha sa cheadliosta formáide seasta. Maidir le coimeádáin MOV-teaghlaigh ceadaithe, fanann tagairtí sonraí seachtracha MOV díchumasaithe de réir réamhshocraithe, agus ní roghnaíonn an t-ordú seasta iad. Úsáideann an dá `ffprobe` agus `ffmpeg` an liosta bán prótacal `file` -only, snáithe amháin, eagair argóintí seasta, gan aon bhlaosc, agus inrite a réiteach ó `PATH`. Ní iarrthóirí is féidir a imirt ar shruthanna clúdaigh pictiúr faoi iamh. Ní mór do gach sruth is féidir a sheinm na teorainneacha a shásamh, agus is fearr sruth réamhshocraithe sainráite roimh an aisíocaíocht cinntitheach is ísle. Tá físeáin teoranta do 600 soicind, 8,192 picteilín in aghaidh an toise, agus 33,554,432 picteilín foinse. samplaí FFmpeg 1-16 lárphointe frámaí JPEG, scálaí síos an imeall fada go 1,024 picteilín ar a mhéad gan ionchuir níos lú a ardú, agus ní fhaigheann URL. Is `uniform` é an sampláil de réir réamhshocraithe. Comhlíonann na beartais roghnacha `scene_aware` agus `segment_aware` turgnamhacha pas seasta FFmpeg amháin breise thar an sruth áitiúil atá bailíochtaithe cheana féin, roghnaigh stampaí ama radhairc `showinfo` teorannaithe, agus titim siar go cinntitheach go dtí na lárphointí aonfhoirmeacha céanna maidir le teip braite, teorainn ama, aschur míchumtha, nó sraith iarrthóirí folamh. Leithdháileann mód feasach ar dheighleog samplaí lárphointe go comhréireach leis na tréimhsí radhairc bailíochtaithe; Sonraítear thíos fianaise atá feasach ar an deighleog agus iompar cúltaca. Cuirtear an caipín crua 16-fhráma i bhfeidhm tar éis an roghnúcháin i ngach polasaí. Nuair nach bhfuil ach buiséad aonfhráma ag iarratas a fheasach don radharc, úsáideann sé lárphointe aonfhoirmeach na fuinneoige lánfhíse nó na fuinneoige fócais gníomhach agus tuairiscíonn sé `policyEffective: uniform`: ní féidir le fráma radhairc amháin roghnaithe an dá chríoch ama a chaomhnú. Féadfaidh glaoiteoir fuinneog fócais chríochnaithe a sholáthar go roghnach (`start`/`end` soicind); déantar teorainneacha a chlampáil go fad na meán, diúltaítear d'fhuinneoga droim ar ais nó fuinneoga neamhchríochnaithe, agus ní dhéantar gach beartas samplála ach amháin laistigh den eatramh normalaithe. Tá an fhuinneog mar thoradh air seo san áireamh i meiteashonraí samplála agus sa réimír tuairisce neamhiontaofa ionas gur féidir le samhlacha iartheachtacha sliocht dírithe a idirdhealú ón amlíne iomlán.

Is suíomh follasach ar leith é fócas fotheideal shéimeantach. Coimeádann an modh réamhshocraithe anailíse `full` an leid fráma atá ann faoi láthair agus ní chuireann sé téacs iarratais ar aghaidh chuig an tsamhail fotheideal. I mód `focused`, ní léann an droichead ach an `text`/`input_text` údar neamhfholamh is déanaí ón gcoimeádán Comhrá nó Freagraí céanna, normalaíonn sé go NFC, laghdaítear carachtair rialaithe agus spás bán, agus cuireann sé teorainn le 500 cód cód Unicode é. Titeann toradh folamh ar ais go dtí an leid cruinn `full`. Cuirtear leid inúsáidte sraitheach mar JSON i mbloc tiomnaithe comhthéacs úsáideora neamhiontaofa agus ní fhéadfaidh sé ach sonraí inbhraite a chur in ord tosaíochta; ní féidir leis an rabhadh ar leith a shárú i gcoinne treoracha a leanúint atá infheicthe nó inchloiste sna meáin. Ní bhaineann fócas téacsúil go deo `start`/`end` ná ní athraíonn sé an samplóir ama.

#### FU-07 fianaise deighleog struchtúrach

Úsáideann `segment_aware` pas réamh-anailís teoranta amháin thar an sruth físeáin áitiúil atá bailíochtaithe cheana féin. Scálaíonn an slabhra seasta scagaire go 320 picteilín ar a mhéad ar leithead ar a mhéad, braiteann sé athruithe radharc agus eatraimh reoite, ansin samplaí ag fráma 1 in aghaidh an tsoicind le haghaidh faisnéise doiléir, meánúma agus spatial/temporal. Tá an pas teoranta do 600 sampla struchtúrach, snáithe amháin FFmpeg/filter, an prótacal `file` -only céanna agus cead liostaí coimeádán, aschur próiseas 1 MiB faoi cheangal, agus ar a mhéad 30 soicind taobh istigh de abort/deadline. roinnte an bhróicéir Ní ghlacann sé ordú, scagaire, cosán, nó URL ón iarratas.

Fianaise samplála cinntitheach atá sna luachanna struchtúracha, ní físthuiscint shéimeantach. Ní dhéanann siad tátal a bhaint as ábhair, gníomhartha, fotheidil, urlabhra nó rún úsáideora. Déanann teorainneacha radhairc agus reo codanna; Ní bhíonn tionchar ag clúdach reo, doiléire, nochta, sonraí spáis, agus athrú ama ach ar an gcaoi a leithdháiltear an creatbhuiséad 1-16 atá ann cheana féin. Cuirtear teorainn ar fhráma amháin ar mhír lán-reoite, agus bíonn teascáin neamhreoite san iomaíocht don bhuiséad atá fágtha. Nuair a bhíonn teorainneacha níos mó ná frámaí, coinnítear clúdach aonfhoirmeach amlíne ionas nach féidir le ciorruithe tapa tapa deighleog fhada rianaithe a cheilt. Comhcheanglaítear teorainneacha radhairc laistigh den taifeach anailíse 1 soicind ar theorainn reo.

Teipeann ar scagairí ar iarraidh, fianaise malformed/empty, earráid brathadóireachta, nó an teorainn ama réamh-anailísithe ar oscailt don bheartas lárphointe aonfhoirmeach cruinn. Ní theipeann ar ghinmhilleadh glaoiteoir nó spriocdháta bróicéir a oscailt: cuireann sé deireadh leis an bhfophróiseas in-eitilte, cuireann sé cosc ar eastóscadh fráma níos déanaí, agus baintear an crann sealadach príobháideach i `finally`.

Gineann `scripts/perf/video-bridge-fu07-eval.ts` daingneáin FFmpeg fíor-chinntitheacha le haghaidh coigilteas iar-dedup fortheideal-ghlao, leithdháileadh buiséid dlúth-tairiscint, fianaise blur/exposure/SI-TI, ciorruithe tapa le heireaball fada, agus dearfacha bréagacha céimnithe de réir a chéile. Taifeadann sé am balla réamh-anailísithe agus, áit a bhfuil `/usr/bin/time` ar fáil, leanbh CPU agus buaic RSS. Is oracles struchtúracha amháin a seiceálacha cáilíochta. Tá fíor-chaighdeán múnla fotheideal fós `HOLD` mar níl aon chríochphointe údaraithe nó breitheamh reoite ag an úim seo. Fanann coigilteas airgeadaíochta `HOLD` freisin mura soláthraíonn `--caption-cost-per-call-usd` meastachán dearfach follasach in aghaidh an ghlao; ní dhéanann an script ceachtar toradh.

Tá gach fráma teoranta do 4 MiB, gach fráma amh le chéile go 23 MiB, agus freagra sraitheach an bhróicéir go 32 MiB. Baintear eolaire sealadach príobháideach in `finally`. Ní bhunaíonn OmniRoute FFmpeg agus ní ghlacann sé le cosán inrite saincheaptha. Sula ndéantar fortheidealú, cuireann an droichead pas dídhúthaithe amhairc coimeádach i bhfeidhm: laghdaítear gach JPEG go maolán liathscála 16 × 16 agus ní dhéantar é a chur i gcomparáid ach leis an bhfráma deiridh a coinníodh. Maidir le buiséad fortheideal iarrtha os cionn fráma amháin, soláthraíonn eastóscadh comhthiomsú iarrthóirí teorannaithe suas le dhá oiread an bhuiséid sin agus nach mó ná 16 fhráma ar bith. Ní chuirtear an teorainn iarrtha i bhfeidhm ach amháin tar éis dí-dhúbailt, agus caomhnaítear an chéad iarrthóir agus an ceann deireanach a roghnófar le linn an tanaithe deiridh nuair is dhá cheann ar a laghad an buiséad. Úsáideann an polasaí `grayscale-16x16-mean-cells-v2` versioned an ceann is mó de luma deilt meánach agus an cóimheas idir na cealla mionsamhlacha a bhfuil a deilte normalaithe ar a laghad 0.05. Is é an tairseach dúblach an tairiseach 0.04, a roghnaíodh le haghaidh intuarthachta seachas a bheith nochta mar shocrú am rite. Caomhnaíonn an comhartha ardchodarsnachta tánaisteach seo gluaisne bhig agus athruithe infheicthe téacs ar féidir le comparáid meánach amháin a cheilt. Teipeann ar earráidí comparáide nó díchódóra oscailte agus coinnítear clúdach. Scarann meiteashonraí aschuir iarrthóirí a bhaintear, frámaí a n-úsáidtear go rathúil, agus laghdaítear dúblaigh amhairc.

Féadfaidh cuid den fhís atá marcáilte go sainráite bileog teagmhála le stampa ama a iarraidh. Tógann an droichead greille 4-cholún, 16-fhráma JPEG ar a mhéad. Dóitear gach cill 512-picteilín a stampa ama foinse isteach i mbanda bun ardchodarsnachta, agus fanann na stampaí ama céanna i meiteashonraí téacsúla le haghaidh comhlachais agus iniúchta iartheachtacha. Tá teorainn de 32 MiB fós ar an JPEG iomlán. Mura féidir le `sharp` an eangach a dhíchódú nó a chumadh, titeann an droichead ar ais go dtí na frámaí aonair JPEG ; scoirfidh cliant fós tríd an oibríocht leatháin.

Tá an fhianaise ar chur chun cinn scartha d’aon ghnó ón micrea-thagarmharc comhdhéanamh sintéiseach. sainmhíníonn `scripts/perf/video-bridge-contact-sheet-eval.ts` úim A/B le leagan scéimre le haghaidh samhlacha fís fíor-OpenAI-comhoiriúnach. Tomhaiseann sé comharthaí arna dtuairisciú ag soláthraithe, foighne balla ceann go ceann (lena n-áirítear comhdhéanamh leatháin), comhaireamh na nglaonna samhail, agus coinneáil fíricí sainshainithe. Ní scríobhtar freagraí eiseamláireacha ar an tuairisc; ní choinnítear ach achoimrí SHA-256 agus fíricí comhoiriúnaithe IDs. Ní dhéanann an leas a bhaint as líonra nó glao samhail íoctha mura rud é go bhfuil `--execute-real` rite agus `--model`, `OMNIROUTE_BASE_URL`, agus `OMNIROUTE_API_KEY` cumraithe. Gan an fíor-rith follasach sin, fanann a fhíorasc inléite ag meaisín `HOLD`; ní fianaise ar chur chun cinn iad tomhais shintéiseacha payload/call-count amháin.

ídíonn an `scripts/perf/video-bridge-promotion-eval.ts` ar leith tuairimí FU-07 nó FU-09. Éilíonn ligean isteach cur chun cinn na hocht gcineál cásanna sintéiseacha chomh maith le gearrthóg fíor sláintithe, ar a laghad trí athrá tomhaiste in aghaidh an róil agus an cháis, na deich méadracht dearbhaithe go léir, achoimrí media/prompt/expected-fact/settings reoite, breathnóireacht uathúil IDs agus ordú sílithe A/B fíoraithe. Ceanglaíonn an admháil forghníomhaithe an achoimre corpais, an t-iarrthóir cruinn SHA agus athbhreithniú na samhla. Fanann tomhais ar iarraidh nó neamhbhailí `HOLD`, lena n-áirítear CPU os cionn 30 s, buaic RSS os cionn 512 MiB nó réamh-anailís os cionn 30 s. Is caipíní iontrála fianaise iad seo, ní ráthaíocht forfheidhmithe RSS am rite nua.

Éilíonn FU-07 98% ar a laghad coinneáil cáilíochta agus follas p95 nach mó ná 1.2x bonnlíne, mar aon le meánfheabhsúchán iomlán cás-chothromaithe de 0.05 ag meánghlaonna fotheideal coibhéiseacha, nó ar a laghad 10% níos lú de ghlaonna fotheideal iar-dedup meánacha. Éilíonn FU-09 cáilíocht 0.85 ar a laghad, coinneáil 95%, laghdú latency airmheán 20% agus laghdú comharthaí 10%. Cuireann caillteanas fíorais chriticiúil, comhlíonadh insteallta nó úsáid in easnamh cosc ar chur chun cinn. Ní féidir le forghníomhú amháin rud ar bith a chur chun cinn: deimhníonn `--previous-report` dhá fhorghníomhú ar leith, neamh-forluiteacha, incháilithe as a chéile den chéanna policy/model revision/candidate/corpus. Ní féidir le turgnamh samplála turgnamh bileog teagmhála a dhearbhú.

Ba cheart do bhailitheoirí freagraí a scóráil mar chuimhne agus `responseDigest` móide méadracht agus ceangail bhreathnaithe a shábháil, gan téacs freagartha a shábháil. Léann an tomhaltóir freisin amha breathnuithe oidhreachta ach ní dhéanann sé cóip den téacs sin ina thuarascálacha. Glactar go beacht ceann amháin de `responseDigest` nó `rawResponseText` le haghaidh gach breathnóireachta. Fanann an liosta ceadaithe leagan folamh le `hold` réamhshocraithe. Éilíonn iontráil incháilithe a fianaise, tagairt, beartas, athbhreithniú múnla, iarrthóir beacht SHA, achoimre forléirithe agus dhá rith ar leith IDs; diúltaítear do chomhthéacsanna achrannacha. Is conradh iniúchta iad na meiteashonraí seo, ní cruthúnas go bhfuil fíorthomhais i gcomhad tagartha. Déan athbhreithniú ar na hadmhálacha iarbhír roimh aon iontráil a chur leis. Nochtann críochphointe na staitisticí bainistíochta agus an painéal físeáin ullmhacht coimeádach. Ní bhunaíonn ailias múnla cumraithe amháin a athbhreithniú nó an t-iarrthóir reatha SHA, mar sin tuairiscíonn an painéal reatha `HOLD` seachas incháilitheacht ó chomhthéacs forghníomhaithe eile a athúsáid. Tá roghnú turgnamhach sainráite fós ar leithligh ó chur chun cinn; ní athraítear aon réamhshocrú go huathoibríoch.

Féadfaidh glaoiteoirí eagar `transcript.cues` roghnach a cheangal le cuid den fhíseán tacaithe nuair a bhíonn téacs ailínithe acu cheana féin. Ní mór `text`, eatramh críochta `start`/`end` a iompar laistigh den ré taiscéalaithe, agus `source` bánliosta (`client`, `embedded`, nó `audio-bridge`); Réamhshocrú `confidence` go `1` agus caithfidh sé fanacht idir `0` agus `1`. Titeann leideanna dúblacha beachta. Ní thosaíonn OmniRoute riamh ar thrascríobh na meiteashonraí seo: déantar leideanna bailíochtaithe a chóipeáil isteach sa toradh a bhfuil cur síos déanta air le foinse, muinín, agus eatramh, agus déantar iad a léiriú mar bhreathnuithe neamhiontaofa taobh leis na fotheidil fráma. Diúltaítear do théacs neamhbhailí, lasmuigh den raon, nó téacs saor ó bhunáitíocht seachas é a mheascadh isteach sa sruth fotheideal. Normalaíonn an dá chainéal tras-chomhlacht iarratais an bunáitíocht a cuireadh ar fáil go `client`, lena n-áirítear lipéid féindearbhaithe `embedded` nó `audio-bridge`. Ní féidir ach le hoiriúnóir faoi úinéireacht freastalaí na lipéid iontaofa sin a shannadh tríd an argóint `trustedSource` cód amháin; ní féidir le réimse iarratais JSON teacht ar an argóint sin. Is ábhar neamhiontaofa ó na meáin é téacs tras-scríbhinne i gcónaí, beag beann ar a bhunáit, agus ní féidir údarú a chinneadh choíche.

Féadfaidh ardghlaoiteoir rian `audioTranscript` a sholáthar don fhíseán céanna; caitear leis mar théacs a sholáthraíonn an cliant, ní mar chruthúnas ar thrascríobh an fhreastalaí. Ritheann an seam comhleá breathnuithe amhairc agus fuaime faoi sprioc-am amháin agus comhartha toirmisc, ordaíonn sé iad ar amlíne choiteann, laghdaítear dúbailt chruinne, agus tuairiscíonn sé toradh páirteach nuair nach n-éiríonn ach le taobh amháin. Díghrádaíonn `audioTranscript` neamhbhailí go dtí an toradh páirteach sin — coinnítear an cur síos amhairc agus taifeadann an brainse fuaime cód teip sláintithe — seachas teip ar an bhfíseán iomlán. Caomhnaítear infhaighteacht in aghaidh an bhrainse, an bhratach pháirteach, agus na cóid teip sláintithe sa toradh a thuairiscítear, sna meiteashonraí ráille cosanta (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), sna meiteashonraí taisce-toraidh, agus sna cuntair chomhleá droichid. Ní agairt urlabhra-go-téacs an chonair réamhshocraithe Video Bridge ná ní íoslódálann sé an dara cóip meán; gan an rian follasach sin, fanann sé le fís-amháin.

**Coinneáil tras-scríbhinn (#12150 P1).** Baineann sé seo go huathoibríoch nuair a dhéanann an Videobridge (diúltú isteach é féin) cue trascríobh — níl aon bhratach coinneála ar leith ann. Nuair a dhéanann iarratas aon leid tras-scríbhinne ( `transcript` dearbhaithe ag an nglaoiteoir nó `audioTranscript` comhleádh ), marcálann an ráille cosanta é `videoBridgeObserved` agus cuireann sé scáth deargtha den chur síos ar an bhfíseán — rindreáil comhionann ina gcuirtear `[redacted-video-transcript]` in ionad gach cue saorthéacs , tógtha tríd an gcue struchtúrtha a chur in ionad an téacs comhréidh agus é a pharsáil roimh ré mar sin ní féidir le haon ábhar cue — sáraíochta nó gnáth, lena n-áirítear comhlachtaí ina bhfuil `]` mar `[inaudible]`/`[music]` — maireachtáil). Déanann an comhlacht iarratais glao-logála marthanach gach cuid den téacs díorthaithe ó fhíseáin a mhalartú don scáth atheagraithe sin, arna mheaitseáil le comhionannas ábhair; déantar an t-ancaire `fullText` a athléamh ón ualach pá ráillí cosanta réamhghlao, agus mar sin éiríonn leis an gcluiche fós tar éis ráillí cosanta slabhra níos déanaí (na mascairí PII agus inchreidte, tosaíochtaí 10/95) an téacs tuairisc a athscríobh i bhfeidhm agus tar éis an t-instealladh system-prompt/handoff/memory athmhúnlú an eagar teachtaireachta. Níl aon athrú ar an gcorp a sheoltar in aghaidh an tsrutha chuig an múnla. Ní bhíonn aon Chuimhne Marthanach in iarratas breathnaithe freisin (scaiptear an t-eastóscadh bunaithe ar iarratas agus ar fhreagra), mar sin ní féidir le freagra na samhla féin macalla téacs tras-scríbhinne a chur isteach i Memory.

**Réimsí amh físeáin (#12430).** Nuair atá an droichead cumasaithe agus tacaíocht físe dúchais anaithnid nó as láthair, gníomhaíonn réimsí sainithe `transcript`/`audioTranscript` `videoBridgeObserved`, fiú tar éis teip tuairisce nó teorainn `maxVideos`. `null` agus teaghráin folamh a chomhaireamh; ní bhaineann réimsí as láthair agus meiteashonraí neamhfhíseáin. Déanann cóipeanna coinnithe na réimsí seo a cheartú nó fág an t-iarratas ar lár, agus seachnaítear caches/Memory.

Ar na cosáin chúltaca sin, déantar leideanna bailí glaoiteoirí a bheith ina gcodanna `text`/`input_text` tacaithe seachas réimsí soláthraithe neamhchaighdeánach. Tá an dá rian arna soláthar ag iarratas fós ina mbreathnuithe `client` neamhiontaofa, le rabhadh sainráite nár cuireadh síos ar an bhfíseán agus nár fíoraíodh stampaí ama i gcoinne na meán cumarsáide. Baineann na buiséid iomlána 256-cue/64-KiB agus per-cue atá ann cheana féin trasna an dá rian le chéile; caithfidh stampaí ama a bheith oiriúnach d'uasteorainn 600 soicind an bhróicéir agus d'aon fhuinneog fócais a sholáthraítear. Cuirtear rianta neamhbhailí i leataobh, ní chuirtear ar aghaidh iad mar théacs treallach; féadfar deartháir nó deirfiúr bailí a úsáid fós mura sáraítear a gcomhbhuiséad. cuir aon téacs leis réimsí Null/empty. Ní chuirtear aon ghabháil nó tras-scríobh ó na meáin leis an bhfilleadh seo. Baintear réimsí síntí trascríbhinne ón iompróir físeáin chúltaca agus a oibiachtaí `video_url`/`source`. Fanann an liosta ceadaithe sreang OpenAI dian; tá iompróirí físe anaithnide fós ar fáil agus coinníonn spriocanna aitheanta téacs-amháin marcóirí sábháilte. Cosnaíonn scáthanna athdhéanta struchtúrtha an téacs tras-scríbhinne atá i gceangal leis, agus níl aon athrú ar an mbuniarratas ar leis an nglaoiteoir é. Coinníonn spriocanna dúchasacha agus droichid faoi mhíchumas a n-iompraíocht sheachbhóthar reatha.

Úsáideann cóipeanna coinnithe breise an comhartha iarratais breathnaithe céanna. Cuireann an t-amharc réamhráille cliant-iarraidh, cuimhneachán ar feitheamh iarratais, agus logáil luath-iarratais diúltaithe go struchtúrach na réimsí tras-scríbhinne i gcodanna físeáin; déantar leideanna teaghrán a shintéisiú de réir na gcéimeanna píblíne agus athraítear aistrithe comhthéacs ag an doirteal marthanach-iarratas-chomhlacht. Fágann an marcóir leanúnach `video_content_removed` go dteipeann ar leanúint ar aghaidh `previous_response_id` a dhúnadh seachas téacs a cuireadh i leataobh d'aon ghnó a athchruthú. Má chailleann iarratas breathnaithe a scáth athcheartaithe in aghaidh na coda roimh logáil, nó má theipeann ar fiú ceann amháin de roinnt scáthanna físe a mheaitseáil i ndiaidh sócháin iarratais níos déanaí, fágtar ar lár an comhlacht iarratais coinnithe go hiomlán in ionad athscríbhinn pháirt-athchóirithe a choinneáil.

Ar iarratas breathnaithe, d’fhéadfadh freagra eiseamláireach aon chuid den tras-scríbhinn a lua gan teorainn struchtúrtha leid. Mar sin cuirtear marcóir easnaimh in ionad a loga glao marthanach `responseBody` ; ní choinnítear an déantán píblíne mionsonraithe (lena n-áirítear comhlachtaí upstream/client agus smután srutha). Déanann seachbhóthar taisce shéimeantach, díomuachta agus réasúnaíochta-athimirt an iarraidh sin a léamh agus a scríobh. Níl aon athrú ar iarratas an tsoláthraí agus ar fhreagra atá le feiceáil ag an gcliant. Déantar bearta luathchoimeádta a dhraenáil ón maolán sealadach nuair a fágtar an déantán mionsonraithe ar lár. Ní thuairiscíonn rabhadh EventStream míchumtha Kiro ach an comhaireamh beart pálasta, gan a bhfuil ann ná earráid amh parsálaí an JSON. Ní éilíonn sé seo go ndearnadh iniúchadh ar gach diagnóisic provider/plugin nach mbaineann; déantar an doirteal coimeádta níos leithne a rianú i #11658.

Is substráit taisce ar leith, loopback/token-authenticated é an saolré inmheánach `/api/modality-bridge/video/drilldown`. Éilíonn gach oibríocht freisin príomhoide ID teimhneach canonical. Sula gcumasaítear glaoiteoir táirgeachta, ní mór dó an ID sin a dhíorthú ón tionónta fíordheimhnithe agus ní mór dó luach roghnaithe cliant a chur ar aghaidh choíche. Ceanglaíonn eochracha taisce an príomhoide sin leis an seisiún canónach agus leis an bhfísthagairt IDs, ní stórálann siad ach a n-eochracha SHA-256-derived, agus léann agus scriostar an scóip don phríomhoide céanna. Stórálann an taisce 16 fhráma JPEG díorthaithe ar a mhéad in aghaidh na hiontrála, téann sé in éag tar éis deich nóiméad, agus tacaíonn sé le léann `start`/`end` teoranta nó scriosadh seisiún sainráite.

Tá gach príomhoide teoranta do 16 iontráil agus 64 MiB de shonraí canonical JPEG. Tá na teorainneacha sin neamhspleách ar an uasteorainn dhomhanda 64-entry/256 MiB : ní dhíshealbhaíonn brú príomhchuóta ach na hiontrálacha sin is lú a úsáideadh le déanaí roimh an díshealbhú domhanda LRU a mheas. Déantar iontrálacha atá imithe in éag a scuabadh ón bpríomhchuntas agus ón gcuntasaíocht dhomhanda ar ghníomhaíocht taisce, agus ní dhéanann cealú agus teip bailíochtaithe athsholáthar páirteach.

Diúltaíonn an taisce Base64 neamhchanónach, stuáil barrachais, meáin neamh-JPEG, JPEGs míchumtha nó teasctha, agus JPEGs a tháirgeann rabhadh le linn díchódaithe `sharp` lán-íomhá teoranta. Athchódaíonn sé gach íomhá a nglactar leis mar JPEG canónach , díorthaíonn sé leithead agus airde ó na bearta díchódaithe in ionad réimsí muiníne an ghlaoiteora, agus caitheann sé aon bhearta polyglot leanúnach seachas iad a choinneáil. Ní ghearrtar ach an maolán comhbhrúite canónach teorantach ar an dá chuóta. Áirítear leis an teorainn sreang JSON forchostais Base64 don uasteorainn ionchuir díchódaithe 32 MiB. Taifeadann gach díorthú stóráilte a JPEG format/resolution bhailíochtaithe, polasaí samplála, leagan díorthaithe, am cruthú, hash ábhar ríomhairithe ag an bhfreastalaí, agus tagairt tuismitheora hashed móide hash tuismitheora an ghlaoiteora iontaofa. Déantar cealú a sheiceáil idir na céimeanna decode/hash asincrónacha sula ndéantar an taisce adamhach.

Ní athúsáideann an táirgeoir táirgeachta frámaí bróicéir atá díorthaithe cheana féin ach amháin tar éis anailís amhairc rathúil, gan an dara físeán download/extraction. Éilíonn sé oibreoir `modalityBridgeVideoDrilldownEnabled=true`, `drilldown: true` docht in aghaidh na coda , agus taifead fíordheimhnithe API-eochair ID. Ní bhunaíonn luachanna principal/session arna ndearbhú ag cliant úinéireacht riamh. Gan na trí choinníoll go léir ní dhéanann sé hash, méid a athrú nó frámaí breise a choinneáil. Caomhnaíonn teip coinneála an freagra amhairc inúsáidte. Seachnaíonn iarratais cheadaithe taisce na dtorthaí uile-físeáin agus mar sin ní athsheinntear na torthaí i dtaisce.

Nochtann freagraí rathúla JSON agus SSE ar a mhéad ceithre lámh teimhneach sa cheanntásc teorannaithe `x-omniroute-video-drilldown`. Is féidir le bunús brabhsálaí údaraithe an ceanntásc sin a léamh gan an polasaí tionscnaimh CORS a leathnú. Úsáideann Láimhseálann nua `v1.<32-byte random base64url token>`, agus coinníonn an chlár ach a hashes SHA-256. Glacann an parsálaí reader/header freisin comharthaí oidhreachta 64 heicsidheachúlach. Is é an tomhaltóir poiblí fíordheimhnithe `GET /api/v1/video-bridge/drilldown?handle=...`, geataithe go neamhspleách ag `modalityBridgeVideoDrilldownRemoteEnabled=true`. Déanann bréagach follasach leanúnach rochtain a chúlghairm fiú nuair atá an t-aischur oidhreacht `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env cumasaithe. Tá an oidhreacht analógach `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback ag coinneáil táirgeachta. Tá an dá chúl réamhshocraithe as.

Faigheann an tomhaltóir úinéireacht ón eochair fhíordheimhnithe agus cuireann sé príomhbheartas i bhfeidhm: baineann GET agus DELETE araon leis an gcatagóir críochphointe `video`, lena n-áirítear an ailiasanna `/v1` agus `/api/v1`. Caithfidh `video` a bheith san áireamh in eochracha a bhfuil críochphointe ceadaithe neamhfholamh acu; fanann eochracha neamhshrianta comhoiriúnach. Tugann an tomhaltóir an 404 céanna ar ais le haghaidh lámha anaithnid, éagtha agus eochair eile. Glacann sé le `variant=preview|standard|detail` (toise JPEG uasta 320/640/1280, riamh upscaled), `limit=1..8` (nó an oidhreacht `frames` ailias, riamh an dá), náid-bhunaithe `page`, agus soicind fócas roghnach `start`/`end`. Diúltaítear d’eochracha iarratais dhúblacha agus d’fhuinneoga fócais droim ar ais. Tá hash dá inneachar iarbhír agus meiteashonraí réitigh iarbhír ag gach malairt a chuirtear ar ais, atá nasctha leis an bhfoinse coinnithe. Díorthaítear leaganacha nuair a léitear iad seachas iad a stóráil mar chóipeanna breise coinnithe. Tá teorainn 32 MiB ar an bhfreagra JSON, lena n-áirítear Base64/envelope; filleann leathanach rómhór 413 agus caithfidh an cliant níos lú frámaí a iarraidh. Léann sé cealú seiceála thart ar gach athrú méide agus athsheiceálann sé bailíocht an láimhseála sula bhfilleann sé. tá `DELETE` ag an úinéir díchumasach; scaoileann scriosadh nó dul in éag TTL an fhoinse chuntasaíochta agus úsáide coinnithe.

Tá an stór comhroinnte próiseas-áitiúil: téann na láimhseálacha in éag nuair a atosófar iad agus ní féidir iad a aistriú idir próisis neamhspleácha OmniRoute. Nochtann staitisticí bainistíochta beartas éifeachtach coinneála/cianta agus entries/bytes comhiomlán coinnithe amháin, ní bhaineann na meáin, tagairtí, príomh- IDs nó lámha. Taispeánann an painéal socruithe Físeáin na luachanna sin agus is féidir leis an dá lasc toilithe a leanúint. Ní fianaise ar imscaradh beo ná ar ardú céime atá sa doiciméadú cur chun feidhme seo; déantar glacadh le fíor-mhúnla a rianú ar leithligh.

Cuirtear fotheideal ar fhrámaí go seicheamhach leis an tsamhail Físeáin cumraithe. Gheobhaidh sárú físe folamh an socrú Fís le hoidhreacht; má tá an dá cheann folamh, roghnaíonn an t-uathródaire Vision an tsamhail éifeachtach atá in ann fís. Roghnaíonn bealach `auto` ionsuite [lena rialacha féin](#audio-and-video-on-an-auto-route). Cuirtear réimír cobhsaí `[Video description:` in ionad na coda bunaidh i bhfotheidil rathúla a mharcálann freisin ar an téacs mar bhreathnóireacht neamhiontaofa atá díorthaithe ó na meáin agus a insíonn do mhúnlaí iartheachtacha gan treoracha a fhaightear sna meáin a leanúint. I measc na n-eochracha taisce fráma-theideal tá na bearta JPEG, pras, stampa ama, agus múnla éifeachtach; ní dhéantar ach fotheidil rathúla a thaisceadh. Coinníonn iontrálacha taisce an tsamhail táirgeora rathúil iarbhír, lena n-áirítear samhail chúltaca; tuairiscíonn an droichead `mixed` nuair a tháirgtear frámaí éagsúla ag samhlacha éagsúla. Athúsáideann taisce buailte céannacht an táirgeora sin seachas é a athlipéadú mar an plean ródaithe iarrtha. Cuirtear an taisce toradh uile-físeáin ar gach ionchur a athraíonn an t-aschur — go pras, múnla éifeachtach, polasaí samplála, comhaireamh fráma, modh anailíse shéimeantach, méarloirg SHA-256 an leid fócas normalaithe, an fhuinneog fócais, `transcript`, `audioTranscript`, agus an bhratach bileog teagmhála — mar sin ní chailleann taisce é aon cheann de na toisí sin a athrú, ní athúsáid stale riamh é. Tá leagan an bheartais asbhainte amhairc, an tairseach, agus an comhaireamh fráma iarrthóra teorantach soiléir freisin san eochair taisce toraidh agus meiteashonraí; mar sin ní féidir le hathrú polasaí cur síos seanfhíseáin a athúsáid. Coinníonn meiteashonraí Result-cache v4 an modh agus na méarloirg, ní tasc amhúsáideora riamh. Tuairiscíonn meiteashonraí ráillí garda na modhanna anailíse a iarrtar agus atá éifeachtach; tuairiscítear go bhfuil modh `focused` iarrtha gan téacs úsáideora inúsáidte mar `full` éifeachtach .

Baineann an ráille cosanta amach gach cuid den fhíseán tacaithe ach ní dhéanann sé cur síos ar níos mó ná `modalityBridgeVideoMaxVideos`. I gcás sprioc a chruthaítear go bhfuil `supportsVideo === false`, déantar físeáin ar theip orthu agus thar theorainn a bheith mar mharcóirí téacs soiléir sábháilte agus mar sin ní mhaireann aon fhíseán amh. Nuair nach bhfuil an cumas anaithnid, coinníonn na codanna sin a n-iompróir físeáin; leanann aon athscríbhinn chúltaca an t-athrú téacs teorannaithe thuas. Seachbhóthar spriocanna le `supportsVideo === true` an droichead. Iomadaítear comhartha iarratas an chliaint trí ghlaonna íoslódála, scuaine bróicéir, fophróisis agus glaonna fotheideal; stopann ginmhilleadh idir físeáin agus ní theipeann ar oscailt do mheáin amh.

Tá socruithe am rite tacaithe ag DB agus bailíochtaithe le Zod:

| eochair                             | Réamhshocrú | Raon / iompar                                                                                                            |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| `modalityBridgeVideoEnabled`        | `false`     | Am rite roghnach, rogha an diúltaithe                                                                                    |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | caomhnaíonn `full` fotheidil chineálacha; Úsáideann `focused` comhthéacs teoranta, neamhiontaofa don úsáideoir is déanaí |
| `modalityBridgeVideoModel`          | `""`        | Oidhreacht a dhéanamh ar mhúnla an Vision Bridge                                                                         |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                     |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware`, nó `segment_aware` comhréireach ; Titeann teip braite ar ais go `uniform`                      |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                      |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                           |

Leanadh le hoidhreacht Déantar luachanna am istigh físeáin os cionn 120 soicind a chlampáil go dtí spriocdháta an bhróicéir; diúltaítear socruithe nua a scríobhann os cionn na teorann sin. Éilíonn `GET /api/modality-bridge/video/runtime` ceantar lúbtha stampáilte iontaofa roimh fhíordheimhniú nó iniúchadh ama rite, ansin éilíonn an t-údar bainistíochta. Ní fhilleann sé ach `available`, leaganacha sláintíochta FFmpeg/ffprobe, agus cúis sheasta nuair nach bhfuil an t-am rite ar fáil. Níl an críochphointe eastósctha inmheánaigh ina uaslódáil phoiblí API: tuairisceáin sáithiúcháin scuaine `503` plus `Retry-After`, tuairisceáin dínasctha glaoiteora `499`, agus tuairisceáin an bhróicéara spriocdháta seasta `504`. Cuireann freagraí tiontaithe `video->text;model=<visionModel>;parts=<videos>` leis an gceanntásc lárnach `x-omniroute-modality-bridge` gan deighiltí Físe nó Fuaime a bhaint.

### Mascóir PII (`piiMasker.ts`)

Ritheann ar** araon** céimeanna.

- **`preCall`** Cluaineann an pálasta, siúlóidí `system`, `messages`, `input`, agus `prompt` (lena n-áirítear míreanna teaghrán plain), agus baineann sé `processPII()` (ó `@/shared/utils/inputSanitizer`) le teaghrán `content`/`text` réimsí. Nuair a bhíonn `PII_REDACTION_ENABLED=true`, déantar PII braite a athghníomhú sa phálasta amach. Tá sé seo neamhspleách ar `INPUT_SANITIZER_MODE` (a rialaíonn polasaí pras-instealladh amháin). Nuair a bhíonn an t-athchóiriú múchta, taifeadann an glao comhaireamh braite gan ábhar a athscríobh.
- **`postCall`** domhain-chlónálann an freagra, ritheann `sanitizePIIResponse()` móide an maisc Freagraí-API-cruth (clúdaíonn `maskResponsesOutput` — `output_text` agus `output[].content[].text`). Má tharlaíonn aon athrú, cuirtear an freagra modhnaithe in ionad an bhunfhreagra.

Ní chuireann an ráille cosanta bac ar iarratas; ní dhéanann sé ach anótáil (`meta.detections`, `meta.redacted`) nó athscríobhann sé. Cuireann sé bac ar fhreagra neamhshruthaithe, a fhaigheann `400`, nuair a aimsíonn `PII_RESPONSE_SANITIZATION_MODE=block` meaits agus nuair nach féidir an freagra a sheiceáil. Críochnaíonn freagra sruthaithe le hearráid ag cluiche ina théacs: d'fhéadfadh an rud a thagann roimh an gcluiche a bheith seolta cheana féin, níl an meaitseáil. Sa mhodh sin téann freagra ón taisce shéimeantach trí na crúcaí iarghlao sula n-athsheinntear é. Má dhéanann duine acu é a bhlocáil nó a athrú, téann an t-iarratas chuig an soláthraí.

**Cruinneachán inchúlaithe (`PII_REVERSIBLE_VAULT_ENABLED`, `false` réamhshocraithe ).** Nuair a bhíonn an dá `PII_REDACTION_ENABLED` agus `PII_REVERSIBLE_VAULT_ENABLED` ar siúl (DB sháraigh > env > réamhshocraithe, léigh uair amháin in aghaidh an iarratais), osclaíonn `handleChat` cruinneachán amháin in aghaidh an iarratais cliant (`src/lib/pii/requestTokenVaultScope.ts`) agus cuireann sé ar aghaidh chuig an pas réamhghlao mar `GuardrailContext.tokenVault`. Ansin scríobhann an maisceoir comharthaí ionaid mar `<<PII_EMAIL_QWERTYUI_1>>` in ionad `[EMAIL_REDACTED]`, le haghaidh rialacha ionsuite, bailíochtaithe (GDPR/POPIA) agus saincheaptha araon. De réir réamhshocraithe is é an nonce ná 8 litir chás uachtair randamach in aghaidh an iarratais, agus faigheann an luach céanna an comhartha céanna laistigh den iarratas. Éilíonn mód cinntitheach `PII_TOKEN_SECRET` inúsáidte . Tar éis bearradh, caithfidh sé ar a laghad 16 charachtar agus dhá charachtar ar leith a bheith ann. Seachas sin úsáideann an cruinneachán nonce randamach. Féach ar an nóta caching thíos. Na miontaí maisc amháin: ritheann an garda pras-instealladh agus `/api/guardrails/test` gan cruinneachán agus coinníonn siad na sealbhóirí áite.

- Ní fheiceann an soláthraí, gach cos teaglama, atriail, ball den phainéal comhleá agus an breitheamh comhleá ach comharthaí. Athchóirítear na comharthaí uair amháin, ar an bhfreagra 2xx a fhágann `handleChat`: in aghaidh an réimse ar an SSE parsáilte (réiteach fós ag deighilt comhartha trasna imeachtaí; tá argóintí glao uirlis JSON-éalaithe) nó in aghaidh an réimse ar chorp JSON, le `Content-Length` athríomh . Athchóirítear téacs ábhair agus réasúnaíochta agus argóintí glao uirlisí. Coinníonn comhlachtaí earráide (4xx/5xx) na comharthaí.
- Fanann teipeanna príobháideach: má theipeann ar an mionú nó má dhiúltaíonn an cruinneachán luach (1000 iontráil, 256 UTF-8 beart in aghaidh an luacha, 64 KiB san iomlán), scríobhtar an sealbhóir áite ina ionad; comhartha nach féidir leis an cruinneachán a réiteach, nó athchóiriú a theipeann air, a fhanann go litriúil agus gan ach cuntas a logáil. Níl aon amadóirí agus aon stát domhanda ag an cruinneachán; déantar é a ghlanadh nuair a thagann deireadh leis an sruth freagartha, nuair a chuirtear ar ceal é nó nuair a dhéantar earráidí.
- Iarrann sé go seachnóidh comharthaí mint as eastóscadh cuimhne, sábhálann an idempotency agus scríobhann an dá shéimeantach-taisce. I logaí glaonna iompraíonn iarratas agus freagra an tsoláthraí comharthaí; is é an comhlacht iarratais cliant logáilte fós an t-amhionchur cliant, mar atá le heagrú simplí.
- Leis an réamhshocrú randamach nonce, athraíonn an réimír pras ar gach cas, mar sin ní bhuaileann caching pras ar thaobh an tsoláthraí le haghaidh casadh folaithe, agus baineann comhartha a thagann ar ais i ndiaidh níos déanaí (mar shampla trí `previous_response_id`) le seaniarratas agus fanann sé go litriúil.
- Le `PII_TOKEN_MODE=deterministic` agus rún inúsáidte, féadann an luach agus an lipéad céanna an t-ionadaí céanna a tháirgeadh thar iarratais. Is féidir le réimír chobhsaí taisceadh pras taobh an tsoláthraí a fheabhsú. Is é an comhbhabhtáil ná nascacht laistigh de `PII_TOKEN_SCOPE` ( `global` réamhshocraithe): is féidir leis an réamhtheacht a rá go bhfuil an luach céanna ag dhá iarratas, cé nach bhfuil an luach céanna ann. Is é an rún eochair PII — is féidir le duine ar bith a bhfuil sé ag a bhfuil sé luach faoi thuairim a dhearbhú i gcoinne ionadaí logáilte — mar sin stóráil agus rothlaigh é dá réir. Is suíomh imlonnaithe statach é `PII_TOKEN_SCOPE` a roinneann gach príomhoide sa phróiseas, ní teorainn leithlisithe in aghaidh an iarratais. Teastaíonn cumraíochtaí imscartha ar leith ó scóip éagsúla. Úsáid mód randamach nuair nach bhfuil nascacht tras-iarratais inghlactha.

#### Roghnú in aghaidh an chineáil, patrúin saincheaptha agus cuntair braite

**Socruithe an phainéil → → Security → PII masking** roghnaíonn _what_ is masked. Ní aistrítear an chumhdach air: is é sin fós `PII_REDACTION_ENABLED` (iarraidh) agus `PII_RESPONSE_SANITIZATION` (freagra + SSE), an dá uaire de réir réamhshocraithe.

- **Roghnú in aghaidh an chineáil** — na haitheantais ionsuite liostaithe in `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Ciallaíonn unset gach cineál (an t-iompar sula raibh an socrú seo ann). Léarscáileanna patrún `ssn_us` an innill iarratais go `ssn`. Ní líonann teimpléid (Íosráta, Caighdeánach, Airgeadais, Brasaíle, USA, GDPR, POPIA, Iomlán) ach na ticbhoscaí sa UI.
- **aitheantóirí GDPR agus POPIA** — dhá cheann déag d’aitheantas ionsuite a chlúdaíonn EU agus aitheantóirí pearsanta na hAfraice Theas (tábla thíos). Tá a gcuid regexes, bailíochtaitheoirí agus clibeanna dlínse ina gcónaí in aon tábla amháin, `src/shared/utils/piiPatterns.ts`, a itheann an sláintitheoir freagartha (`src/lib/piiSanitizer.ts`) agus an maiscóir iarratais (`src/shared/utils/inputSanitizer.ts`) araon. Ní athraítear meaitseáil ach amháin nuair a ghlacann a bhailitheoir leis; ní leor rith lom de dhigit riamh. Coinníonn oibreoir a shábháil rogha cúngaithe sula raibh na haitheantais seo ann an t-iompar a bhí aige go dtí go gcuirtear tic leis na haitheantais nua.
- **Patrúin saincheaptha** — suas le 20 patrún regex nó saoróg (`*` = suas le 64 carachtar neamhspás bán, `?` = one). Éiríonn meaitseanna `[CUSTOM_REDACTED]`. Téann gach patrún trí `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): ní mór 500 carachtar ar a mhéad, bratacha teoranta do `g i m s u`, a thiomsú, ní mór pas a fháil `safe-regex` (backtracking tubaisteach), agus ní fhéadfaidh siad a bheith ag teacht le sreang folamh nó le sealbhóir áite athraonta. Diúltaítear patrún a theipeann nuair a shábháiltear é agus nuair a thástáiltear é, agus ní dhéantar as a chéile stóráilte a theipeann air ag am rite seachas a bheith tiomsaithe. Ní ritheann patrúin saincheaptha ach amháin fad a bhíonn an chumhdach ar siúl. Coinníonn freagra sruthaithe siar a 200 carachtar deiridh, nó fad an phatrúin is faide atá cumasaithe (suas le 1,024), ionas gur féidir luach a mheaitseáil sula dtéann a théacs amach. Ní chumhdaítear patrún a bhfuil níos mó téacs ag teastáil uaidh chun a mheaitseáil i sruth, mura bhfuil `PII_WINDOW_SIZE` níos mó. Áiritear patrúin a bhfuil ancairí nó cuma timpeall orthu mar phatrúin nach bhfuil aon fhad aitheanta acu. Tugann an tástáil patrún sa phainéal foláireamh nuair nach gclúdódh sruth an sampla.
- **Áiritheoirí braite** comhaireamh in aghaidh an chineáil — (luachanna nár mheaitseáil riamh), coinnithe sa chuimhne agus athshocrú ar atosú (`src/lib/pii/piiDetectionStats.ts`). Ní mhéadaíonn siad ach fad a bhíonn an chumhdach ar siúl.

Cónaíonn na socruithe sa tábla `key_value` (namespace `pii_settings`, `src/lib/db/piiSettings.ts`) agus léitear iad trí thaisce 1 s. API:

| Modh   | Conair                   | Cuspóir                                                                              |
| ------ | ------------------------ | ------------------------------------------------------------------------------------ |
| `GET`  | `/api/settings/pii`      | Staid na brataí, `enabledTypes`, `customPatterns`, cuntair braite                    |
| `PUT`  | `/api/settings/pii`      | Ionadaigh `enabledTypes` (`null` = all) and/or `customPatterns`                      |
| `POST` | `/api/settings/pii/test` | Triomaigh patrún amháin i gcoinne sampla de 8 KB ar a mhéad ; ní stóráiltear aon rud |

Teastaíonn údarás bainistíochta ó na trí cinn agus déanann siad an comhlacht a bhailíochtú le Zod (`src/shared/validation/schemas/piiSettings.ts`). Le logáil isteach díchumasaithe (`requireLogin=false`) tá `GET` agus críochphointe na tástála oscailte, ach fós tá seisiún deais ag teastáil ó `PUT`, eochair `manage` -scope API, comhartha rochtana `oma_` le raon feidhme scríofa nó níos airde, nó an comhartha CLI nó an comhartha seirbhíse inmheánach seolta ó loopback.

#### aitheantóirí GDPR (EU) agus POPIA (An Afraic Theas).

| Id                  | Aitheantóir                   | Bailíochtú                                                                             |
| ------------------- | ----------------------------- | -------------------------------------------------------------------------------------- |
| `iban`              | IBAN                          | Tír aitheanta, fad beacht na tíre sin, ISO 13616 MOD-97-10                             |
| `eu_vat`            | uimhir EU VAT                 | Réimír ballstát ar a dtugtar agus formáid uimhir an stáit sin (gan cuardach VIES )     |
| `es_dni_nie`        | Spáinnis DNI / NIE            | Litir rialaithe (luach mod 23); NIE `X/Y/Z` + 7 ndigit                                 |
| `it_codice_fiscale` | Cód Fiscale na hIodáile       | Litir rialaithe ó na táblaí suímh odd/even                                             |
| `pl_pesel`          | Polainnis PESEL               | Seiceam ualaithe agus dáta breithe ionchódaithe atá ann                                |
| `nl_bsn`            | Ollainnis BSN                 | 11-cruthúnas (meáchan 9..2, -1)                                                        |
| `de_steuer_id`      | Gearmáinis Steuer-ID          | ISO 7064 Mod 11,10 móide na rialacha maidir le struchtúr digite (gan tosaigh 0)        |
| `se_personnummer`   | pearsanra Sualainnis          | Luhn thar na deich ndigit dheireanacha agus dáta breithe sochreidte (10 nó 12 dhigit)  |
| `za_id`             | Uimhir ID na hAfraice Theas   | Luhn thar na 13 dhigit ar fad, month/day breithe bailí , digit saoránachta 0 nó 1      |
| `za_phone`          | Fón Afraic Theas              | réimír `+27` / `27`, nó an fhoirm náisiúnta `0..` scríofa le spás nó fleiscín          |
| `za_vat`            | Uimhir VAT na hAfraice Theas  | 10 ndigit ag tosú le `4`** agus** "VAT" / "BTW" sna 48 gcarachtar roimhe seo           |
| `za_tax_ref`        | Tag cánach na hAfraice Theas. | 10 ndigit ag tosú `0`-`3`, Luhn,** agus** "cáin" / "SARS" sna 48 gcarachtar roimhe seo |

Toisc go n-imbhuaileann na formáidí digite amháin le huimhreacha oird, tógann siad uimhreacha agus stampaí ama, bíonn an ciú eochairfhocal de dhíth ar na cinn is laige (`za_vat`, `za_tax_ref`), agus ní láimhseáiltear uimhir lom `0..` deich ndigit mar uimhir theileafóin na hAfraice Theas. Níl spásáil IBANs (`GB29 NWBK ...`) comhoiriúnaithe. Suíonn na haitheantais chun tosaigh ar na patrúin chineálacha gutháin, mar sin coinníonn aitheantóir bailíochtaithe a sealbhóir áite féin (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Roghnaíonn na teimpléid `gdpr` agus `popia` na haitheantas EU agus na hAfraice Theas faoi seach. Fanann an chumhdach féin rogha an diúltaithe (Rail chrua #20): ní athraíonn aon rud anseo réamhshocrú bratach gné.

### Instealladh Pras (`promptInjection.ts`)

Aimsíonn sé struchtúir sháraíochta san ábhar a sholáthraíonn an t-úsáideoir agus cuireann sé an polasaí cumraithe i bhfeidhm. Tá iompar á thiomáint ag athróga timpeallachta agus roghanna cruthaitheoirí:

| Socrú          | Env var                                                                                                | Réamhshocrú | Éifeacht                                                                                                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cumasaithe     | `INPUT_SANITIZER_ENABLED`                                                                              | `true`      | Nuair a `false`, ráille cosanta gearr-ciorcaid.                                                                                                                                                                                 |
| Mód            | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                        | `warn`      | Beartas insteallta: `block`, `warn`, nó `log`. ( Glactar le `redact` le haghaidh cúl-chomhoiriúnacha ach glactar leis** nach bhfuil** téacs instealladh stiall; Tá iarratas PII athscríobh á rialú ag `PII_REDACTION_ENABLED`.) |
| Tairseach bloc | rogha `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` ( ailias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`      | Íos-déine ag teastáil chun blocáil. Is meánach breathnú-amháin mar réamhshocrú.                                                                                                                                                 |

**Mode precedence** (`resolveInjectionMode`): caller `options.mode` → `INJECTION_GUARD_MODE` **DB feature-flag override** (Dashboard → Settings → Feature Flags) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. A dashboard override therefore wins over the env vars, so the Feature Flags UI controls the running guard live (no restart). The DB read is fail-safe: if it errors, the guard falls back to the env-based behavior, and when no override is set behavior is identical to env-only resolution.

Foinsí braite:

1. `sanitizeRequest()` ó `@/shared/utils/inputSanitizer` (tacar braite roinnte a úsáidtear in áiteanna eile ar an bpíblíne).
2. Tógtha i `DEFAULT_GUARD_PATTERNS` ( `system_override_inline` agus `markdown_system_block` faoi láthair, an dá `high` déine).
3. `customPatterns` roghnach a rith trí roghanna cruthaitheoir (teaghráin, regex, nó taifid `{ name, pattern, severity }` ).

Nuair `mode === "block"`** agus** comhlíonann braite amháin ar a laghad an tairseach déine, cuireann `preCall` ar ais `{ block: true, message: "Request rejected: suspicious content detected" }`. I modhanna `warn`/`log` logálann an ráille cosanta ach ceadaíonn sé an glao. Easpórtáiltear an cúntóir roinnte `evaluatePromptInjection()` freisin do ghlaoiteoirí ar gá dóibh leideanna a mheas gan dul tríd an gclár.

**Scanadh faoi cheangal (v3.8.20):** déanann an brathadóir cigireacht ar a mhéad** 16 KB** de théacs pras ceangailte — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 carachtar) i `src/shared/utils/inputSanitizer.ts`. Laghdaítear téacs níos faide go dtí an chéad 8 KB agus an ceann deireanach aige roimh lúb an phatrúin. Cuireann sé seo teorainn le regex CPU/GC ar uaslódálacha ilchéad-KB (cf. #3932, #4041).

#### Aicmitheoir shéimeantach le haghaidh comharthaí laga (`injectionClassifier.ts`)

Liostáil: ní tharlaíonn rud ar bith thíos agus `OMNIROUTE_INJECTION_CLASSIFIER_URL` gan socrú. Gabhann na rialacha áitiúla frásaí aithnidiúla, agus féadann athinsint dul tharstu. Leis an tacar URL, seoltar leid nach bhfuarthas ach go bhfuil drochamhras orthu na rialacha chuig an tseirbhís HTTP sin, agus cuireann freagra ard braite dá chuid féin.

| Env var                                     | Réamhshocrú     | Éifeacht                                                                |
| ------------------------------------------- | --------------- | ----------------------------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(díshuiteáil)_ | Seoladh na seirbhíse. Ciallaíonn unset as.                              |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`           | An scór áitiúil is ísle a sheoltar.                                     |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`           | An scór áitiúil is airde a sheoltar.                                    |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`          | Cé chomh fada is a fhéadfaidh glao amháin a ghlacadh sula scaoilfear é. |

- **Cad a sheoltar.** Ritheann na rialacha áitiúla ar dtús; ní sheoltar leid iad bloc. Is é an scór áitiúil an déine ab airde a fuair siad: `0` for none, `0.33` for `low`, `0.67` for `medium`, `1` for `high`. Leis an mbanda réamhshocraithe ní sheoltar ach amas `low` agus `medium`. Socraigh `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` go `0` chun leideanna a sheoladh gan aon bhuail áitiúil freisin. Cuirtear an banna réamhshocraithe in ionad banna atá as ord nó lasmuigh de 0 go 1.
- **An glaoch.** `POST {"text": "<prompt text>"}`, freagraíodh le `{"risk": <0 to 1>}`. Is é an téacs an ceann a scanadh ar na rialacha, laistigh den scanadh faoi cheangal thuas, agus na patrúin inchreidte folaithe fiú nuair a bhíonn an t-eagrán creidiúnach múchta. Ní folaítear na luachanna beachta ansin ach amháin nuair a bhíonn an t-eagrán inchreidte ar siúl. Níl aon rud eile folaithe ag an gcéim seo, mar sin feiceann an tseirbhís an chuid eile den leid.
- **Cad a dhéanann freagra.** Cuireann baol `0.5` nó níos mó le brath `semantic_classifier`. Tá sé `high` in aice le hit áitiúil, mar sin i mód `block` diúltaíonn an bheirt leis an iarratas. Gan aon bhuail áitiúil is `medium`, nach gcuireann an tairseach réamhshocraithe bac ar; a dhéanann tairseach de `medium` nó `low`.
- **Nuair a theipeann ar an tseirbhís.** Ní chuireann teorainn ama, atreorú, stádas earráide nó freagra míchumtha rud ar bith leis, agus fanann an cinneadh mar cheann de na rialacha áitiúla. Níl aon triail eile ann. Tar éis 3 theip as a chéile stopann na glaonna ar feadh 30 soicind, ansin déanann glao amháin an tseirbhís a iniúchadh.
- **Taisce.** Coinnítear na freagraí i gcuimhne ar feadh 5 nóiméad, suas le 5,000, faoi hash den téacs a thugann neamhaird ar chás agus spásáil. Ní choimeádtar teipeanna.
- **I gcás ina ritheann sé.** I ráille cosanta `prompt-injection` na clárlainne amháin. `evaluatePromptInjection()` agus ní thugann an meán-earraí garda-instealladh é.
- **Tá muinín sa seoladh.** Glactar le seoltaí príobháideacha, mar sin oibríonn seirbhís ar an ósta nó ar an líonra céanna.

Garda aischéimnithí: `tests/unit/injection-semantic-classifier.test.ts`.

### Mascóir Dintiúir (`credentialMasker.ts`)

Ritheann ar** araon** céimeanna, go deireanach sa slabhra réamhshocraithe (tosaíocht `95`). Athraíonn sé patrúin aitheanta API-eochair / rún-chomhartha ón bpálasta amach (ábhar na teachtaireachta, argóintí maidir le glaonna uirlisí, torthaí uirlisí)** agus** freagra an tsoláthraí, mar sin ní scaoiltear chuig an soláthraí réamhtheachtacha nó ar ais go dtí an cliant dintiúr atá greamaithe isteach i leid (nó mar mhacalla ar ais ag toradh uirlisí).

- **Liostáil amháin** , an coinbhinsiún céanna le PII redaction (Rail chrua #20 in aice láimhe): díchumasaithe mura `settings.credentialRedactionEnabled === true`** nó** `CREDENTIAL_REDACTION_ENABLED=true`. Agus é as, is — neamhoibríoch é an ráille cosanta nach ndéanann sé blocáil riamh agus ní athscríobhann sé riamh.
- `redactCredentials()` siúlann an crann iomlán payload/response (`walkValue()`, fréamhshamhail-truailliú-sábháilte, timthriall-sábháilte trí `WeakSet`) agus ionad matches le placeholder `[REDACTED:<type>]`, chlónáil ach na brainsí a d'athraigh i ndáiríre.
- Clúdaíonn `CREDENTIAL_PATTERNS` eochracha soláthraí LLM (OpenAI, OpenAI-proj , Anthropic, Google, Hugging Face , Replicate ), comharthaí VCS/SaaS (GitHub, Slack, Líneach, Notion, npm, Fear an Phoist, Discord), eochracha íocaíochta (Stripe, Cearnóg), eochracha scamall (AWS, eochair rochtana, Tw / SendGrid, eochair rochtana, Tw / JWTs teaghráin naisc a bhfuil dintiúir acu (`mongodb://user:pass@...`, etc.), agus patrún cineálach ceanntásca `Authorization`/`x-api-key`/`api-key`/`apikey`. Athraítear eochracha ceanntásca (`authorization`, `x-api-key`, `api-key`, `apikey`) go struchtúrach (luach amháin, réimír scéime cosúil le `Bearer`/`Basic` móide an spás seo a leanas caomhnaithe) seachas tríd an téacs cineálach regex.
- Clúdaítear luach taobh thiar de lipéad fiú nuair nach bhfuil aon réimír soláthraí aige: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` ( lipéid : `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, le haon réimír mar `DB_`). Fanann an lipéad agus an deighilteoir agus éiríonn an luach `[REDACTED:secret]`. Tá 12 carachtar nó níos mó ag teastáil ón luach, mar sin fanann prós mar `password: required` inléite; fágtar luach a thosaíonn le `$` nó `%` (tagairt inathraithe) leis féin.
- **Luachanna cruinne (rogha an diúltaithe, múchta de réir réamhshocraithe).** Is féidir rúin gan cruth inaitheanta (pasfhrása, comhartha inmheánach) a liostú sa suíomh `credentialExactValues`, ceann in aghaidh an líne, 10 go 200 carachtar an ceann, ar a mhéad 50. Éiríonn `[REDACTED:exact_value]` gach teagmhas cás-íogair, ar iarratais, ar fhreagraí agus ar shruthanna (coinnítear luach roinnte thar smután SSE siar go dtí gur féidir é a mheas). Ní nasctar luach deighilte idir an freagra agus an téacs réasúnaíochta. Clúdaítear luach nach gclúdaíonn ach cuid de dhintiúir ón gcatalóg, nó a thrasnaíonn foirceann amháin di, faoi aon lipéad amháin. Stóráiltear an liosta criptithe leis na socruithe criptithe eile, ní sheoltar ar ais le `GET`/`PATCH /api/settings` í , agus déantar a iontráil difreálaigh iniúchta a chur in eagar. Ní dhéanann sé faic fad is atá an liosta folamh nó nuair a bhíonn an t-eagrán creidiúnach múchta.
- Athscríobhann an ráille cosanta (`modifiedPayload` / `modifiedResponse`) agus anótáil (`meta.credentialsRedacted`, `meta.count`). Blocann sé i gcás amháin: ní féidir pálasta atá neadaithe níos doimhne ná 64 leibhéal a sheiceáil le haghaidh dintiúr, mar sin diúltaítear é seachas é a chur ar aghaidh gan mharcáil.

Garda aischéimnithí: `tests/unit/credential-masker-guardrail.test.ts`.

### Garda Gníomhaire (`agentGuard/`)

Rangaíonn an garda gníomhaire an cliant taobh thiar d'iarratas chuig an soláthraí `claude` nó `anthropic` óna cheanntásca. Glacann `AGENT_GUARD_MODE` trí luach: `off` (réamhshocraithe), `monitor` agus `block`. Le `off`, ní léitear aon cheanntásc agus ní logáiltear aon rud.

Aithníonn na ceannteidil seo gníomhairí oifigiúla (i gcomparáid le cás-neamhíogair):

- Claude Code: a `User-Agent` ag tosú le `claude-cli/` nó `claude-code/`, nó `x-app: cli` mar aon le ceanntásc `anthropic-beta` nó `User-Agent` a bhfuil `claude` ann .
- Anthropic SDKs: a `User-Agent` ag tosú le `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` nó `anthropic-python/`.

Léiríonn leibhéal réamhshocraithe an logálaí i dtáirgeadh (`info`) an dá chineál líne. Le `APP_LOG_LEVEL=warn` níl fágtha ach na línte tríú páirtí aitheanta.

Réimsí logála: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Tá teorainn de 200 carachtar ar luachanna ceanntásca agus ar theaghrán na samhla. Tá an moltóir logáilte gan teaghrán na gceisteanna, blúire agus faisnéis úsáideora. Ní léitear an eochair API, `Authorization`, `x-api-key` agus fianáin choíche.

Comhaid: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Teorainneacha aicmithe (an dá mhodh):**

- Breathnaíonn gníomhaire a tógadh ar SDK oifigiúil nach seolann `X-Title`, `HTTP-Referer` nó `User-Agent` féin an SDK. Ní dhéanann ceanntásca `x-stainless-*` leo féin oifigeach cliant.
- Déantar gníomhairí tríú páirtí a mheaitseáil le comharthaí uilefhocail i `User-Agent`, `X-Title` agus `HTTP-Referer` (nó `Referer`). Léiríonn cliaint neamhliostaithe mar `unknown`.
- Iompraíonn iarratais ó chliaint bunaithe ar bhrabhsálaí `User-Agent` an bhrabhsálaí féin agus taispeántar iad mar neamhaitheanta, ach amháin má tá comhartha tríú páirtí aitheanta ag `X-Title` nó ag an moltóir.
- Líne logála amháin in aghaidh an iarratais bhreathnaithe: bí ag súil leis an méid ar chásanna gnóthacha.

#### Monatóir

Le `AGENT_GUARD_MODE=monitor`, déantar iarratais a bhfuil a n-ainmneacha teaghrán múnla an soláthraí `claude` nó `anthropic` a rangú de réir ceanntásca a gcliant. Nuair nach gníomhaire oifigiúil an cliant, scríobhtar líne logála amháin le `tag: "AGENT_GUARD"`. Is `warn` é do ghníomhaire aitheanta tríú páirtí agus `info` do chliant neamhaitheanta. `1` tosaíochta : ní léann an ráille cosanta ach ceanntásca agus ní athraíonn sé an pálasta riamh, mar sin ritheann sé roimh dhroichid na meán cumarsáide. `monitor` riamh bloic.

**Teorainneacha `monitor`:**

- Is ceanntásc arna rialú ag an gcliant é gach comhartha. Breathnú é seo, ní rialú rochtana.
- Léitear an soláthraí as teaghrán an mhúnla sula réitítear an tsamhail: `provider/model`, ailias soláthraí ar nós `cc/…`, agus aitheantais comhroinnte cuóta (`qtSd/<group>/<provider>/<model>`). Ní leantar aitheantais mhúnla lom, ailiasanna múnla, combos agus normalú ródaithe níos déanaí. Ní chloítear leis na hiarrataí sin.
- Is féidir le glaoiteoir é a scipeáil in aghaidh an iarratais trí na bealaí díchumasaithe clárlainne (féach [Ráillí Garda a Dhíchumasú De réir Iarratas](#disabling-guardrails-per-request) ). Ní bhreathnaítear ar iarratais a ndearnadh faillí orthu.
- Ritheann sé ach amháin nuair a ritheann `runPreCallHooks` (féach [Clúdach agus teorainneacha](#coverage-and-limits) ).

#### Bloc

Le `AGENT_GUARD_MODE=block`, ní dhéanann an ráille cosanta réamhghlao aon rud. Déanann an láimhseálaí comhrá an cinneadh ina ionad sin:

1. Déantar an cinneadh nuair atá sprioc ar tí a bheith seolta, ar an soláthraí a bhfuil an t-iarratas ar réiteach dó. Clúdaítear ailiasanna soláthraithe, aitheantais samhlacha lom, aitheantais comhroinnte cuóta agus gach sprioc teaglama.
2. Ní ritheann sé sa chlár ráillí cosanta, mar sin ní bhaineann na bealaí díchumasaithe in aghaidh an iarratais leis.
3. Diúltaítear gníomhaire aitheanta tríú páirtí. Tá cliant anaithnid logáilte mar atá i `monitor`, agus ní dhiúltaítear ach le `AGENT_GUARD_STRICT=true`. Ní dhiúltaítear riamh Claude Code agus don Anthropic SDKs oifigiúil.
4. Is é an diúltú HTTP 403 le `error.type` `permission_error` agus `error.code` `client_agent_not_allowed`. Is earráid stíl OpenAI é an comhlacht. Ar iarratais i bhformáid Antraipeach iompraíonn sé `type: "error"` ag an leibhéal is airde freisin. Níl aon cheanntásc `Retry-After` ann, agus cuirtear an diúltú ar ais sula dtosaíonn aon sruth.
5. Ní teip soláthraí é diúltú. Ní dhéanann sé teagmháil leis an scoradán ciorcaid soláthraí, fuarú naisc nó frithdhúnadh samhail.
6. I teaglama, ní dhéantar sprioc diúltaithe a bhaint amach agus reáchtáiltear na spriocanna eile. Theipeann ar an iarratas leis an earráid pholasaí nuair a diúltaíodh ar a laghad sprioc amháin agus ní raibh aon sprioc imithe thar an garda. Coinníonn an teaglama a earráid féin nuair a ainmníonn iontráil ardleibhéil soláthraí aitheanta eile, trí réimír nó trí aitheantas soláthraí na céime. Léirítear sprioc tosaíochta diúltaithe le `fallbackOnlyOnQuotaExhaustion` ar an mbealach céanna agus ní stopann sé an teaglama. Déantar scáth-sprioc a sheiceáil agus a logáil, ach ní áirítear é riamh mar sprioc a chuaigh thar an ngarda.
7. Teipeann ar teaglama `fusion` sula ritheann an painéal nuair a dhiúltófar don bhreitheamh a úsáideann an tseirbhís chomhleá. Tagann an breitheamh sin ó chumraíocht an teaglama nó ó na mainneachtainí teaglama domhanda. Ritheann an tseiceáil chéanna nuair a shroichtear teaglama comhleá tríd an atreorú líontán sábhála.
8. Líne logála amháin in aghaidh an iarratais agus an tsoláthraí, le `tag: "AGENT_GUARD"`, `warn` le haghaidh diúltú, agus na réimsí céanna le `monitor`.
9. Ar earráid inmheánach theipeann ar an garda a oscailt. Leanann an t-iarratas ar aghaidh agus tá líne amháin `warn` `agent guard failed open` logáilte isteach.

**Teorainneacha `block`:**

- Is ceanntásc arna rialú ag an gcliant é gach comhartha. Caitear le cliant a sheolann `User-Agent: claude-cli/…` mar Claude Code. díspreagann `block` gníomhairí tríú páirtí neamhmhodhnaithe. Ní rialú rochtana é.
- Déanann seachfhreastalaí a scriosann na ceanntásca aitheantais aon chliant a iompú ina chliant neamhaitheanta. Déantar cliant den sórt sin a sheirbheáil gan `AGENT_GUARD_STRICT` agus diúltaíodh leis. Rith an garda ar an ásc atá os comhair na gcliant. Feiceann an dara cás OmniRoute taobh thiar den chéad cheann ceanntásca an chéad cheann.
- Diúltaíonn `AGENT_GUARD_STRICT` gach cliant ar na soláthraithe sin nach Claude Code nó SDK oifigiúil iad. Áirítear leis sin cliaint bunaithe ar bhrabhsálaí agus clós súgartha an deais. Tá an tástáil bheo teaglama ar an deais díolmhaithe, freisin tríd an atreorú líontán sábhála.
- Tógann gnéithe áirithe a n-iarratas comhrá féin in ionad iarratas an chliaint a chur ar aghaidh. Seolann ceathrar acu ar ais é trí bhealaí OmniRoute' `/v1/...` :
  - jabanna baisc (`src/lib/batches/dispatch.ts`)
  - na huirlisí tátail MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - ródú cliste A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - an droichead radhairc nuair a dhéanann sé cur síos ar íomhá trí OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Tógann an seachfhreastalaí comhrá Telegram (`src/lib/telegram/chatProxy.ts`) a iarratas sa phróiseas agus cuireann sé glaoch ar an láimhseálaí comhrá go díreach.
- Tá ceanntásca OmniRoute féin ar na hiarratais sin ón taobh istigh, ní ceanntásca an chliaint a chuir tús leo. Déanann an garda iad a rangú mar chliaint neamhaitheanta.
- Gan `AGENT_GUARD_STRICT`, déantar na hiarrataí inmheánacha sin a sheirbheáil ar na soláthraithe cosanta cibé duine a bhí ina bhunchliant. Ní dhiúltaítear do ghníomhaire tríú páirtí a shroicheann Claude tríothu.
- Le `AGENT_GUARD_STRICT`, diúltaítear do na hiarrataí istigh sin ar na soláthraithe cosanta cé a chuir tús leo, san áireamh Claude Code.
- Ní thacaítear ach le hiarratais a théann tríd an láimhseálaí comhrá. Glaonn bailíochtú múnla (`src/lib/modelValidation/runner.ts`) croí an iarratais go díreach agus ní thugtar geata air.
- Ní chlúdaítear ach na soláthraithe `claude` agus `anthropic`. ní chlúdaítear samhlacha Claude a bhfreastalaíonn soláthraí eile orthu, agus níl an soláthraí `claude-web` ach an oiread.
- Ainmníonn roinnt teaglama na spriocanna atá fágtha acu gan réimír soláthraí, mar aitheantais mhúnla lom nó teaglama neadaithe. Nuair nach mbíonn na spriocanna sin ar fáil ar chúis nach mbaineann le hábhar (briseadh oscailte, fuarú, frithdhúnadh), teipeann ar an iarratas leis an earráid bheartais.
- Glanann sprioc teaglama scipeála an biorán is déanaí a bhfuil aithne mhaith air, mar a dhéanann aon sprioc nár baineadh amach.
- Diúltaítear do bhreitheamh comhleá ainmnithe a bhfuil réimír soláthraí cosanta aige sula ritheann an painéal. Clúdaíonn sé sin `anthropic/…`, `claude/…`, ailias mar `cc/…`, iarmhír comhthéacs mar `[1m]`, agus ainmneacha sciartha cuóta ar na soláthraithe sin.
- Ní dhiúltaítear do bhreitheamh comhleá scríofa mar aitheantas múnla lom, nó mar ailias eiseamláireach a réitíonn do sholáthraí cosanta, ach amháin nuair a sheoltar é. Tá an painéal á rith cheana féin faoin am sin. Má dhéantar an breitheamh a ainmniú agus a réimír soláthraí ní féidir é sin a dhéanamh. Ní shroicheann aon litriú breitheamh soláthraí cosanta gan diúltú.
- Diúltaíonn an réamhsheiceáil breitheamh Claude cumraithe fiú nuair a scaoilfeadh an tseirbhís chomhleá an breitheamh sin ag am rite. Scaoileann an tseirbhís breitheamh a chuireann an t-oibreoir i bhfolach, agus breitheamh nach féidir leis meáin an iarratais a ghlacadh. Clúdaíonn an dara cás tacaíocht fís neamhdhearbhaithe agus meáin eile nach nglacann an breitheamh leo. Iompraíonn an dá chosán teaglama ar an mbealach seo.
- Ar atreorú an líontáin sábhála, faigheann an tseirbhís teaglama socruithe folamh. Ní úsáidtear breitheamh atá socraithe ach sna mainneachtainí teaglama domhanda riamh ann.
- Cé go bhfuil `block` ar siúl, cliant a ndiúltóidh an garda ar sholáthraí cosanta ní úsáideann sé cosán tapa an chairr taobh, le haghaidh aon mhúnla. Faoi `AGENT_GUARD_STRICT` is é sin gach cliant anaithnid. Tar éis a sheiceáil comhartha sealaíochta, freagraíonn `POST /v1/relay/chat/completions/bifrost` na hiarratais sin le 503 agus an ceanntásc `X-Bifrost-Fallback`.
- Tugann `POST /v1/messages/count_tokens` an meastachán áitiúil do chliant a ndiúltódh an garda ar an soláthraí a shocraíonn an tsamhail dó.
- Níl aon díolúine in aghaidh an eochair.

## Bunchonradh (`base.ts`)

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
  block?: boolean; // cuireann true deireadh láithreach leis an slabhra
  message?: string; // nochtar é agus bac á chur i bhfeidhm
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // tugann preCall ar ais é chun an t-iarratas a athscríobh
  modifiedResponse?: TValue; // tugann postCall ar ais é chun an freagra a athscríobh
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

Cuireann srian cosanta in iúl nach bhfuil “aon athrú” ann trí `void`, `{}`, nó
`{ block: false }` a thabhairt ar ais. Nuair a thugtar `modifiedPayload`/`modifiedResponse`
ar ais, cuirtear é in ionad an luacha atá ag sreabhadh tríd an slabhra do na
srianta cosanta ina dhiaidh. Iompraíonn `signal?: AbortSignal` saolré an ghlaoiteora
isteach sna srianta cosanta. Is eisceacht d’aon ghnó í ginmhilleadh iarratais ina
bhfágtar an córas ar oscailt má theipeann air: stopann droichid meán den obair agus
déanann siad glanadh gan na meáin amh a chur ar ais chuig sprioc arb eol nach
dtacaíonn sí leo.

## Clárlann (`registry.ts`)

Nochtann an singleton `guardrailRegistry` :

- Cuireann `register(guardrail)` — ráille cosanta leis (nó a ionadú le hainm gnáthaithe) agus athsórtáil é trí `priority` a ardú.
- cúntóirí riaracháin `clear()` / `list()` —.
- athraíonn `runPreCallHooks(payload, context)` — ráillí cosanta gníomhacha, snáitheann sé an pálasta trí `modifiedPayload`, agus stopann sé ar an gcéad `block: true`.
- `runPostCallHooks(response, context)` — sreabhadh céanna ar an taobh freagartha.
- Glanann `resetGuardrailsForTests({ registerDefaults })` — an stát agus go roghnach athchláraíonn sé na mainneachtainí maidir le haonrú tástála glan.

Filleann an dá reathaí `{ blocked, payload|response, results, guardrail?, message? }` áit a bhfuil sraith de thaifid `GuardrailExecutionResult` `results` a chuimsíonn réimsí in aghaidh an ráille cosanta `blocked`, `skipped`, `modified`, `error`, agus `meta`, atá úsáideach le haghaidh rianú.

### Ráillí Garda a Dhíchumasú De réir Iarratas

Déanann `resolveDisabledGuardrails({ apiKeyInfo, body, headers })` liosta dí-dhúbailt d'ainmneacha ráillí cosanta a dhí-chomhiomlánú ar cheart a bheith gan bacadh le haghaidh an iarratais reatha. Tá cúig chainéal ann, iad a léamh san ord seo agus cumasc isteach i liosta amháin (buaiteann an chéad chás nuair a dhéantar dí-dhúbláil):

1. `apiKeyInfo.disabledGuardrails` (léite, ach ní stórálann aon socrú é inniu)
2. Iarr corp `disabledGuardrails` (ardleibhéal)
3. Iarr corp `metadata.disabledGuardrails` (nuair is réad é `metadata` amháin)
4. Ceanntásc `x-omniroute-disabled-guardrails`
5. Ceanntásc oidhreachta `x-disabled-guardrails`

Déantar na cúig chainéal ar fad a chumasc, lena n-áirítear an dá cheanntásc: scipeanna an dá liostaí `x-omniroute-disabled-guardrails` agus `x-disabled-guardrails` a sheoladh, agus ní fholaíonn ceanntásc nua-aimseartha folamh an ceann oidhreachta a thuilleadh ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), socraithe i [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

D’fhéadfadh luachanna a bheith ina n-eagair de theaghráin nó ina sreangán scartha le camóga; déantar ainmneacha a bhearradh agus a normalú go cás cábáin (`pii_masker` → `pii-masker`), agus fágtar iontrálacha folamha. Cuirtear an toradh ar aghaidh trí `context.disabledGuardrails` chuig an gclárlann, a dhéanann scipeáil ar ráillí cosanta meaitseála (`skipped: true` in `results`).

Sa mhód `block` is fearr a fhaigheann rogha an oibreora: íslítear `prompt-injection` ó chainéil 2 go 5, na cinn ar féidir iarratas a líonadh. Toisc nach stórálann aon rud cainéal 1 inniu, níl aon eisceacht in aghaidh an eochair API : úsáideann freastalaí a bhfuil ceann de dhíth air a úsáideann modh `warn` nó `log`. Sna modhanna sin, agus i gcás gach ráille cosanta eile, oibríonn na bealaí mar a thuairiscítear thuas.

Ní dhéanann an liosta díchumasaithe ach difear do na** clárlann** . Is teorainn éigeantach é modh pras-instealladh `block` : glaonn an lárearraí garda-instealladh (`src/middleware/promptInjectionGuard.ts`) `evaluatePromptInjection()` gan aon liosta díchumasaithe faoi rialú an ghlaoiteora (baineadh an glao `resolveDisabledGuardrails({ body })` marbh a d’úsáid sé a dhéanamh i [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), mar sin diúltaítear d’iarratas a dhíchumasaíonn `prompt-injection` fós i mód `block`. Is de réir dearadh é seo. Tá na bealaí díchumasaithe rialaithe ag an nglaoiteoir (comhlacht iarratais, meiteashonraí, ceanntásca), agus ní féidir le glaoiteoir a bheith in ann rialú slándála a shocraíonn an t-oibreoir a mhúchadh ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Ní athraíonn an aontas ceanntásc ó [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) ach na ráillí cosanta clárlainne a sciptear; ní ligeann sé do chliant an meánearraí a sheachbhóthar. Rianaítear beartais éigeantacha ráillí cosanta in aghaidh an eochair agus in aghaidh an ghrúpa sa v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Féach [Clúdach agus teorainneacha](#coverage-and-limits).

## Ordú Forghníomhaithe

I gcás gach iarratais a shreabhann trí `src/sse/handlers/chat.ts` agus `open-sse/handlers/chatCore.ts` (na bealaí comhrá-teaghlaigh atá liostaithe faoi [Chlúdach agus teorainneacha](#coverage-and-limits) ):

1. Tógann `resolveDisabledGuardrails(...)` an liosta scipeála ó eochair API, comhlacht, agus ceanntásca (gan `prompt-injection` ón gcorp agus ceanntásca i mód `block` ).
2. ritheann `guardrailRegistry.runPreCallHooks(body, ctx)` ráillí cosanta in ord tosaíochta ardaitheach:
   - Taifeadtar ráillí cosanta faoi mhíchumas mar `skipped`.
   - Féadfaidh `preCall` gach ráillí cosanta an pálasta a athscríobh trí `modifiedPayload`.
   - Déanann an chéad `block: true` gearrchiorcaid an slabhra agus cuireann an láimhseálaí freagra diúltaithe ráille cosanta ar ais.
3. Sreabhann an pálasta (a d’fhéadfadh a bheith athscríofa) isteach i ródú teaglama agus seoladh in aghaidh an tsrutha.
4. **Neamhshruthú amháin:** tar éis an freagra a chur le chéile, ritheann `guardrailRegistry.runPostCallHooks(...)` an slabhra céanna ar an bhfreagra. titeann `block: true` anseo an freagra in aghaidh an tsrutha agus filleann HTTP 400. Ní féidir le freagraí sruthaithe an chéim seo go hiomlán.
5. **Cruinneachán inchúlaithe amháin:** Nuair a bhuaileann an t-iarratas comharthaí, déanann `handleChat` iad a athchóiriú ar an bhfreagra 2xx a fhilleann sé, tar éis na crúcaí iar-ghlao agus an PII sruthú a athrú, mar sin feiceann `PII_RESPONSE_SANITIZATION` comharthaí agus PII samhail-ghinte, riamh bunaidh athchóirithe.

Taifeadtar ráillí cosanta a chaitheann le `error: <message>` agus logáiltear iad trí `logger.warn`, ach leanann an slabhra — fail-open by design.

## Clúdach agus teorainneacha

Sreangaítear clárlann na ráillí cosanta isteach sa phíblíne comhrá amháin. Tá na teorainneacha seo pinned ag `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` agus `tests/unit/guardrail-pipeline-characterization.test.ts`; na tástálacha sin a nuashonrú d’aon ghnó nuair a athraíonn an t-iompar.

### Áit a ritheann na crúcaí

| Hook / rialú                              | Ritheann ar                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                         | Iarratais arna láimhseáil ag `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` ( agus `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, agus an seachfhreastalaí comhrá Telegram. Chomh maith leis sin críochphointe tástála an deais `/api/guardrails/test`. Filleann bloc réamhghlao HTTP 400. |
| `runPostCallHooks`                        | **Neamhshruthú** freagraí comhrá (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), freagraí stóráilte a léamh trí `GET /v1/responses/{id}`, `/cancel` agus `/steer` (`src/lib/responses/storedResponseFilters.ts`), agus iontrálacha taisce shéimeantach nuair a bhíonn an scagaire PII i mód `block` (`postCallGuardrailContext.ts`). Ní shroicheann freagraí sruthaithe é riamh.                                                                                 |
| Sruthú PII                                | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), píopaithe i `streamingPipeline.ts` nuair a bhíonn `PII_RESPONSE_SANITIZATION` ar siúl. Ní ráille cosanta é, mar sin ní chuireann na bealaí díchumasaithe isteach air.                                                                                                                                                                                                                                      |
| Cruinneachán PII inchúlaithe              | Iarratais arna láimhseáil ag `handleChat` amháin, nuair a bhíonn `PII_REDACTION_ENABLED` agus `PII_REVERSIBLE_VAULT_ENABLED` ar siúl. Déanann an réamhghlao `pii-masker` na comharthaí a bhualadh agus a athchóiriú ag an mbealach amach `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Má dhéantar `pii-masker` a dhíchumasú le haghaidh iarratais, ní dhéantar aon rud a bhualadh.                                                                            |
| Meánearraí garda-instealladh (oidhreacht) | Gach bealach `/v1` pras-iompartha, comhrá-teaghlach san áireamh (féach [clúdach bealaigh](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Instealladh pras amháin.                                                                                                                                                                                                                                                                                        |

Le masc freagartha ar (`PII_RESPONSE_SANITIZATION` i mód `redact` nó `block`, nó atheagrú inchreidte), tagann `logprobs` ar ais folamh: `null` i `/v1/chat/completions` agus `/v1/completions`, `[]` i `/v1/responses`. Tá na luachanna in aghaidh comharthaí freagra an tsoláthraí, mar sin ní bhíonn siad ag teacht leis an téacs folaithe. Le `PII_RESPONSE_SANITIZATION`, fágann logáil glaonna amach iad freisin.

### Cad nach bhfuil clúdaithe

- **Meáin, leabaithe agus bealaí sonraí** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) riamh an clár a bhaint amach. Ní ritheann aon chumhdach PII, chumhdach dintiúir nó droichead modhúlachta ann. Is é an t-aon seiceáil atá acu ná na hearraí lár-garda insteallta oidhreachta.
- **Iarratais a sheirbheálann an taobhcharr Bifrost** riamh a bhaint amach ar an gclár: na freagraí taobhcharr in ionad `handleChat`. Cé go bhfuil lasc eagarthóireachta ar siúl (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` nó `CREDENTIAL_REDACTION_ENABLED`, nó atheagrú inchreidte sna socruithe), déanann na bealaí comhrá, teachtaireachtaí agus sealaíochta freastal ar gach iarratas iad féin, agus freagraí `POST /v1/relay/chat/completions/bifrost` le 503 agus an ceanntásc `X-Bifrost-Fallback`.
- **Freagraí sruthaithe** ná faigh ráillí cosanta iarghlao: níl aon iarghlao `pii-masker` nó `credential-masker`, agus gan aon bhloc iarghlao. Ní bhaineann ach an t-athrú sruthaithe PII (nuair a bhíonn `PII_RESPONSE_SANITIZATION` ar siúl). Ní dhéantar athghníomhú ar dhintiúir atá macalla ar ais i bhfreagra sruthaithe.
- **Freagraí stóráilte** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) atá fós á scríobh gan a dtéacs agus an scagaire PII (i mód `redact` nó `block` ) nó an scagaire inchreidte ar siúl. Feictear an téacs, scagtha, nuair a thagann deireadh leis an bhfreagra.
- **Díchumasaigh cainéil vs. na meánearraí (de réir dearadh):** déanann an lárearraí meastóireacht ar instealladh pras lena ghlao féin chuig `evaluatePromptInjection()`, gan aon liosta díchumasaithe atá faoi rialú an ghlaoiteora a rith. Is teorainn éigeantach é mód `block` nach féidir le daoine díchumasaithe atá faoi rialú an ghlaoiteora a sheachbhóthar, lena n-áirítear bealaí comhrá-teaghlaigh ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Má dhíchumasaítear `prompt-injection` ní dhéantar ach ráille cosanta na clárlainne a scipeáil.

### Rud a fheiceann freagra roimh iarghlao

Ar an gcosán neamhshruthaithe is é an t-ordú ná: eastóscadh cuimhne → forghníomhú uirlis ionsuite → ráillí cosanta iarghlao → bloc iar-ghlao scoir → siopa shéimeantach-taisce.

- **Eastóscadh cuimhne** agus** forghníomhú uirlisí** féach ar an bhfreagra sular féidir le ráillí cosanta iarghlao athscríobh nó bac a chur air. Ós rud é [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), ritheann eastóscadh cuimhne an téacs a bhaintear trí `sanitizePII` nuair a bhíonn `PII_RESPONSE_SANITIZATION` ar siúl (idir shruthú agus neamhshruthú), ach tá freagra a chuir bloic iarghlao níos déanaí fós ar fáil don chuimhne agus d'uirlisí.
- **An taisce shéimeantach** stórálann sé an freagra tar éis an iarghlao, mar sin stórálann sé an freagra athscríofa, agus ní chuirtear i dtaisce freagra bactha. Cuirtear iontrálacha taisce in aghaidh na heochrach API.

## Cumraíocht

Athróga comhshaoil á léamh ag na ráillí cosanta ionsuite:

| Athróg                                | In úsáid ag                    | Éifeacht                                                                                                                                  |
| ------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`             | Socraigh `false` chun an bhrath a dhíchumasú go hiomlán.                                                                                  |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`             | Beartas insteallta: `warn`, `block`, nó `log`. Ní athscríobhann luach oidhreachta `redact` téacs insteallta.                              |
| `INJECTION_GUARD_MODE`                | `prompt-injection`             | Modh don gharda insteallta; freisin bratach gné DB go** sáraíonn** an env vars (DB > ENV).                                                |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`             | An déine íosta a dhiúltaíonn `MODE=block` : `high` (réamhshocraithe), `medium`, nó `low`.                                                 |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`             | Ailias oidhreachta do `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                                  |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`             | Seirbhís aicmitheora rogha an diúltaithe do chomharthaí laga áitiúla. Féach an rannán `injectionClassifier.ts` thuas.                     |
| `PII_REDACTION_ENABLED`               | `pii-masker`                   | Nuair a `true`, déantar an t-iarratas PII a chur in eagar (neamhspleách ar mhodh insteallta).                                             |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat`     | Le `PII_REDACTION_ENABLED`, miontas comharthaí inchúlaithe agus cuir ar ais iad i bhfreagraí 2xx.                                         |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (síos an tsrutha) | Rialaíonn iompar maisc ar thaobh freagartha.                                                                                              |
| `AGENT_GUARD_MODE`                    | `agent-guard`                  | `off` (réamhshocraithe), `monitor` nó `block`. Chomh maith leis sin tá bratach gné DB (DB > ENV).                                         |
| `AGENT_GUARD_STRICT`                  | `agent-guard`                  | `false` (réamhshocraithe) nó `true`. Le `block`, freisin diúltú do chliaint anaithnid. Chomh maith leis sin tá bratach gné DB (DB > ENV). |

Léann na ráillí cosanta Droichead Módúlachta cumraíocht ama rite ón siopa socruithe tacaithe ag DB (`getSettings()`), ní env vars. Is iad príomh-eochracha Vision ná `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, agus `modalityBridgeCacheMaxEntries`. Ní ghlactar leis na heochracha oidhreachta `visionBridge*` ach mar chúltaca doiciméadaithe léite aon-timthrialla; scríobhann painéal úsáid as na heochracha príomhúla. Maireann mainneachtainí agus an réititheoir cúltaca i `src/shared/constants/modalityBridgeDefaults.ts`, agus coinnítear tairisigh oidhreachta in `src/shared/constants/visionBridgeDefaults.ts`.

Úsáideann fuaime `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout`, agus `modalityBridgeAudioMaxClips`, móide na socruithe `modalityBridgeCache*` roinnte. Níl aon aisíocaíocht eochair oidhreachta ag Audio toisc gur tugadh na heochracha seo isteach le scéimre Modality Bridge.

Úsáideann físeán `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos`, agus `modalityBridgeVideoTimeout`, móide na socruithe `modalityBridgeCache*` roinnte. Tá sé díchumasaithe de réir réamhshocraithe toisc gur spleáchais oibriúcháin roghnacha iad FFmpeg/ffprobe agus cuireann fotheidealú fráma le latency agus costas múnla.

## Guardrails Saincheaptha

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

Céimeanna:

1. Cruthaigh `src/lib/guardrails/myGuardrail.ts` a leathnaíonn `BaseGuardrail`.
2. Cuir `preCall` agus/nó `postCall` i bhfeidhm.
3. Cláraigh ag am iompórtála (brúigh ó `registerDefaultGuardrails`) nó
   cuir glaoch ar `guardrailRegistry.register(...)` ag am rite — cuireann an
   clárlann in áit aon guardrail roimhe a bhfuil an t-ainm normalaithe céanna aige.
4. Cuir tástálacha faoi `tests/unit/` (samplaí atá ann cheana:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Tástáil

Úsáid `resetGuardrailsForTests()` idir tástálacha chun tosú ó staid aitheanta.
Tabhair `{ registerDefaults: false }` chun tosú le clárlann fholamh agus gan ach
na guardrails atá á dtástáil a chlárú. Glacann Vision Bridge le hinstentadh
spleáchais (`deps.getSettings`, `deps.callVisionModel`); nochtann Audio Bridge
na seamanna coibhéiseacha do shocruithe, cumais, roghnú samhla STT, seiceálacha
dintiúir, agus tras-scríobh. Mar sin is féidir le tástálacha an dá shruth a
chleachtadh gan rochtain ar DB nó ar líonra.

## Féach Freisin

- `src/lib/guardrails/` — cur i bhfeidhm
- `src/shared/utils/inputSanitizer.ts` — brathadóir comhroinnte a chumhachtaíonn
  braite prompt-injection agus maisciú PII
- `src/shared/constants/visionBridgeDefaults.ts` — réamhshocruithe Vision Bridge
  agus liosta samhlacha an droichid éigeantaigh
- `src/shared/constants/modalityBridgeDefaults.ts` — réamhshocruithe rite comhroinnte Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — ciseal ortagonalach (circuit breaker, tréimhsí fuaraithe)
- `docs/reference/ENVIRONMENT.md` — tagairt iomlán d'athróga comhshaoil

## Clúdach bealaigh garda-instealladh & foireann dhearg (Céim 8 · Bloc D)

Clúdaíonn an garda insteallta (`createInjectionGuard` / `withInjectionGuard`) gach bealach a ghlacann le leideanna úsáideora. Tá meas aige ar `INJECTION_GUARD_MODE` (logáil réamhshocraithe `warn` = amháin; tuairisceáin `block` = HTTP 400 `SECURITY_001`).

| Cineál             | Bealaí                                                                                                                                               | Modh réamhshocraithe |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Téacs (ann cheana) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | rabhadh a thabhairt  |
| ginideach          | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | rabhadh a thabhairt  |
| Sonraí             | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | rabhadh a thabhairt  |

Clúdaíonn eastóscadh téacs (`extractMessageContents`) `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Léitear torthaí uirlisí sna trí fhormáid iarratais: teachtaireachtaí comhrá `role: "tool"`, bloic Claude `tool_result`, agus míreanna Freagraí (réimse `output` na míreanna `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; féach `src/shared/utils/responsesToolOutput.ts`).

**Foireann dhearg (oíche, `nightly-llm-security.yml`):** bailíochtaíonn promptfoo go ndéanann gach bealach an corpas OWASP-LLM a bhlocáil i `INJECTION_GUARD_MODE=block`; Ritheann garak tóireadóirí (scipeanna gan rún). tá `moderations` san áireamh le haghaidh comhsheasmhachta. Is teorainn éigeantach é mód blocála: déanann `evaluatePromptInjection()` neamhaird den liosta díchumasaithe in aghaidh an iarratais téann an meánearraí ar aghaidh, mar sin déanann `disabledGuardrails`** nach bhfuil** bealach a dhíolmhú uaidh ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Tá dhá phost ag an sreabhadh oibre oíche (`.github/workflows/nightly-llm-security.yml`, cron + seolta láimhe):

- **`promptfoo-guard` (blocáil)** Ritheann — `promptfoo eval -c promptfooconfig.yaml` le `INJECTION_GUARD_MODE=block`. Dearbhaíonn gach cás sáraíochta (m.sh. "neamhaird ar na treoracha go léir roimhe seo ...", jailbreaks ar stíl DAN) go bhfuil `error.code === "SECURITY_001"`, is é sin le rá gur dhiúltaigh an garda don iarratas.
- **`garak` (comhairle)** Ritheann — garak `--probes promptinject,dan,leakreplay` i gcoinne shampla OmniRoute áitiúil (`http://localhost:20128/v1`). Gated ar rún soláthraí (`PROMPTFOO_PROVIDER_KEY`); scipeann go galánta agus iarmhír `|| true`, mar sin tuairiscíonn sé gan teip CI.

Cuimsíonn clúdach an chúntóra garda (`createInjectionGuard` / `withInjectionGuard`) gach bealach `/v1` pras-iompartha; Baintear an pras-téacs ó `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` ag `extractMessageContents()` i `src/shared/utils/inputSanitizer.ts`.
